import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { SHGList } from "@/components/shg/SHGList";
import { SHGForm } from "@/components/shg/SHGForm";
import { SHGDetailView } from "@/components/shg/SHGDetailView";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MemberDashboard } from "@/components/members/MemberDashboard";

const Members = () => {
  

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="conatainer mx-auto p-4 pt-6">
          <MemberDashboard/>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Members;
