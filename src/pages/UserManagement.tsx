import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserList } from "@/components/users/UserList";
import { useUserRole } from "@/hooks/useUserRole";
import { Loader2, Users, Shield, UserCog, Award } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

const UserManagement = () => {
  const { isAdmin, hasRole, loading } = useUserRole();
  const navigate = useNavigate();
  const [userStats, setUserStats] = useState({
    total: 0,
    admins: 0,
    staff: 0,
    members: 0
  });

  useEffect(() => {
    if (!loading && !isAdmin() && !hasRole('PROJECT_MANAGER')) {
      navigate("/dashboard");
    }
  }, [loading, isAdmin, hasRole, navigate]);

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const { data: profiles } = await supabase
          .from('profiles')
          .select('id');
        
        const { data: roles } = await supabase
          .from('user_roles')
          .select('role');

        const adminCount = roles?.filter(r => r.role === 'ADMIN').length || 0;
        const staffCount = roles?.filter(r => 
          ['PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP', 'CITY_NODAL_OFFICER'].includes(r.role)
        ).length || 0;
        const memberCount = roles?.filter(r => r.role === 'MEMBER').length || 0;

        setUserStats({
          total: profiles?.length || 0,
          admins: adminCount,
          staff: staffCount,
          members: memberCount
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    if (!loading && (isAdmin() || hasRole('PROJECT_MANAGER'))) {
      fetchUserStats();
    }
  }, [loading, isAdmin, hasRole]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin() && !hasRole('PROJECT_MANAGER')) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar />
      <main className="md:ml-64 pt-16">
        <div className="container py-8">
          {/* Hero Section */}
          <div className="mb-8 rounded-xl gradient-hero p-8 text-white shadow-primary">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-bold md:text-4xl">
                  User Management
                </h1>
                <p className="mt-2 text-lg text-white/90">
                  Manage user roles and permissions
                </p>
              </div>
              <div className="flex flex-col gap-2 text-right">
                <div className="text-sm text-white/80">Total Users</div>
                <div className="text-4xl font-bold">{userStats.total}</div>
                <div className="text-sm text-white/80">Active Accounts</div>
              </div>
            </div>
          </div>

          {/* User Stats */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Users"
              value={userStats.total.toString()}
              subtitle="All Accounts"
              icon={Users}
              variant="default"
            />
            <StatsCard
              title="Administrators"
              value={userStats.admins.toString()}
              subtitle="Admin Access"
              icon={Shield}
              variant="warning"
            />
            <StatsCard
              title="Staff Members"
              value={userStats.staff.toString()}
              subtitle="Project Team"
              icon={UserCog}
              variant="accent"
            />
            <StatsCard
              title="SHG Members"
              value={userStats.members.toString()}
              subtitle="Community Users"
              icon={Award}
              variant="success"
            />
          </div>

          {/* User List */}
          <UserList />
        </div>
      </main>
    </div>
  );
};

export default UserManagement;
