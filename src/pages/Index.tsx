import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { useUserRole } from "@/hooks/useUserRole";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";

const Index = () => {
  const { isMember, loading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && isMember()) {
      // Redirect MEMBER role users to training page as default
      navigate("/training");
    }
  }, [loading, isMember, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  // Show dashboard only for staff roles
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <Dashboard />
        </main>
      </div>
    </div>
  );
};

export default Index;
