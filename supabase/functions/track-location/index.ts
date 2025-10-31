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

    // First check if user has the appropriate role
    const { data: roleData } = await supabaseClient
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .in('role', ['CRP', 'WARD_COORDINATOR'])
      .single()

    if (!roleData) {
      return new Response(
        JSON.stringify({ error: 'User does not have CRP or WARD_COORDINATOR role' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get user profile for name and zone info
    const { data: profileData } = await supabaseClient
      .from('profiles')
      .select('full_name, mobile_number, zone_assigned, ward_assigned')
      .eq('id', user.id)
      .single()

    const userName = profileData?.full_name || user.email?.split('@')[0] || 'Unknown'
    const zone = profileData?.zone_assigned || 'Zone 1'
    const ward = profileData?.ward_assigned || null
    const mobileNumber = profileData?.mobile_number || null

    if (roleData.role === 'CRP') {
      // Check if CRP location entry exists
      const { data: crpData } = await supabaseClient
        .from('crp_locations')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle()

      if (!crpData) {
        // Create initial CRP location entry
        console.log(`Creating initial CRP location entry for user ${user.id}`)
        const { error: insertError } = await supabaseClient
          .from('crp_locations')
          .insert({
            user_id: user.id,
            name: userName,
            mobile_number: mobileNumber,
            zone: zone,
            ward: ward,
            current_location: locationPoint,
            status: status || 'ACTIVE',
            daily_visits: 0,
          })

        if (insertError) {
          console.error('Error creating CRP location entry:', insertError)
          throw insertError
        }

        return new Response(
          JSON.stringify({ 
            success: true, 
            message: 'CRP location entry created and location updated',
            location: { latitude, longitude }
          }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Update existing CRP location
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

    if (roleData.role === 'WARD_COORDINATOR') {
      // Check if Ward Head location entry exists
      const { data: wardData } = await supabaseClient
        .from('ward_head_locations')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle()

      if (!wardData) {
        // Create initial ward head location entry with current location as office
        console.log(`Creating initial Ward Head location entry for user ${user.id}`)
        const { error: insertError } = await supabaseClient
          .from('ward_head_locations')
          .insert({
            user_id: user.id,
            name: userName,
            contact_number: mobileNumber,
            email: user.email || '',
            zone: zone,
            ward_number: ward || '1',
            office_location: locationPoint,
          })

        if (insertError) {
          console.error('Error creating Ward Head location entry:', insertError)
          throw insertError
        }

        return new Response(
          JSON.stringify({ 
            success: true, 
            message: 'Ward Head location entry created',
            location: { latitude, longitude }
          }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }

      // Ward heads have fixed office locations, log the tracking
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
      JSON.stringify({ error: 'Invalid role configuration' }),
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
