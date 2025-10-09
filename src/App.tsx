import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { MemberDashboard } from "@/components/members/MemberDashboard";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SHGManagement from "./pages/SHGManagement";
import Federation from "./pages/federations";
import NotFound from "./pages/NotFound";
import Marketplace from "./pages/marketplace";
import Training from "./pages/training";
import Reports from "./pages/reports";
import Settings from "./pages/settings";
import Members from "./pages/Member";
import Compliance from "./pages/Compliance";
import Library from "./pages/Library";
import Analytics from "./pages/Analytics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/nmmcshgdashboard">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
          <Route path="/shgs" element={<ProtectedRoute><SHGManagement /></ProtectedRoute>} />
          <Route path="/shgmembers" element={<ProtectedRoute><Members /></ProtectedRoute>} />
          <Route path="/members" element={<ProtectedRoute><MemberDashboard /></ProtectedRoute>} />

           <Route path="/federations" element={<Federation />} />
           <Route path="/market" element={<Marketplace />} />
           <Route path="/training" element={<Training />} />
           <Route path="/reports" element={<Reports />} />
           <Route path="/settings" element={<Settings />} />
           <Route path="/compliance" element={<Compliance />} />
           <Route path="/library" element={<Library />} />
           <Route path="/analytics" element={<Analytics />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
