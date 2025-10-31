import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.58.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface LocationUpdate {
  latitude: number
  longitude: number
  status?: 'OFFLINE' | 'ACTIVE' | 'ON_FIELD'
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    )

    // Get the authenticated user
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser()
    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const body: LocationUpdate = await req.json()
    const { latitude, longitude, status } = body

    if (!latitude || !longitude) {
      return new Response(
        JSON.stringify({ error: 'Latitude and longitude are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    console.log(`Location update from user ${user.id}: ${latitude}, ${longitude}`)

    const locationPoint = `POINT(${longitude} ${latitude})`

    // Check if user is a CRP
    const { data: crpData } = await supabaseClient
      .from('crp_locations')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (crpData) {
      // Update CRP location
      const updateData: any = {
        current_location: locationPoint,
        last_updated: new Date().toISOString(),
      }
      
      if (status) {
        updateData.status = status
      }

      const { error: updateError } = await supabaseClient
        .from('crp_locations')
        .update(updateData)
        .eq('user_id', user.id)

      if (updateError) {
        console.error('Error updating CRP location:', updateError)
        throw updateError
      }

      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'CRP location updated',
          location: { latitude, longitude }
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Check if user is a Ward Head
    const { data: wardData } = await supabaseClient
      .from('ward_head_locations')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (wardData) {
      // Ward heads have fixed office locations, but we can track their current position separately
      // For now, we'll just log it
      console.log(`Ward Head ${user.id} location logged: ${latitude}, ${longitude}`)
      
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Ward Head location logged',
          location: { latitude, longitude }
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'User is not a CRP or Ward Head' }),
      { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error in track-location function:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
