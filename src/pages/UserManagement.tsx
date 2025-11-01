import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { UserList } from "@/components/users/UserList";
import { useUserRole } from "@/hooks/useUserRole";
import { Loader2 } from "lucide-react";

const UserManagement = () => {
  const { isAdmin, hasRole, loading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin() && !hasRole('PROJECT_MANAGER')) {
      navigate("/dashboard");
    }
  }, [loading, isAdmin, hasRole, navigate]);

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
        <div className="container mx-auto p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">User Management</h1>
            <p className="text-muted-foreground mt-2">
              Manage user roles and permissions
            </p>
          </div>
          <UserList />
        </div>
      </main>
    </div>
  );
};

export default UserManagement;
