import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type UserRole = 
  | 'ADMIN' 
  | 'PROJECT_MANAGER' 
  | 'WARD_COORDINATOR' 
  | 'CRP' 
  | 'CITY_NODAL_OFFICER'
  | 'ALF_PRESIDENT'
  | 'SHG_PRESIDENT'
  | 'MEMBER';

export const useUserRole = () => {
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserRoles = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          setRoles([]);
          setLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id);

        if (error) {
          console.error('Error fetching user roles:', error);
          setRoles([]);
        } else {
          setRoles(data?.map(r => r.role as UserRole) || []);
        }
      } catch (error) {
        console.error('Error in fetchUserRoles:', error);
        setRoles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUserRoles();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      fetchUserRoles();
    });

    return () => subscription.unsubscribe();
  }, []);

  const hasRole = (role: UserRole) => roles.includes(role);
  
  const isAdmin = () => hasRole('ADMIN');
  
  const isStaff = () => 
    hasRole('ADMIN') || 
    hasRole('PROJECT_MANAGER') || 
    hasRole('WARD_COORDINATOR') || 
    hasRole('CRP') ||
    hasRole('CITY_NODAL_OFFICER');
  
  const isMember = () => hasRole('MEMBER') && !isStaff();

  return { 
    roles, 
    loading, 
    hasRole, 
    isAdmin, 
    isStaff, 
    isMember 
  };
};
