import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { SHGList } from "@/components/shg/SHGList";
import { SHGForm } from "@/components/shg/SHGForm";
import { SHGDetailView } from "@/components/shg/SHGDetailView";
import { Button } from "@/components/ui/button";
import { Plus, Users } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MemberDashboard } from "@/components/members/MemberDashboard";

const Members = () => {
  

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            {/* Hero Section */}
            <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
              <div className="flex items-center gap-3">
                <Users className="h-10 w-10" />
                <div>
                  <h1 className="text-3xl font-bold md:text-4xl">
                    Member Management
                  </h1>
                  <p className="text-white/90 text-lg mt-1">
                    Comprehensive member information and performance tracking
                  </p>
                </div>
              </div>
            </div>
            <MemberDashboard/>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Members;
