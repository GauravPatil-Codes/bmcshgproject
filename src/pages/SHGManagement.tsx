import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { SHGList } from "@/components/shg/SHGList";
import { SHGForm } from "@/components/shg/SHGForm";
import { SHGDetailView } from "@/components/shg/SHGDetailView";
import { Button } from "@/components/ui/button";
import { Plus, Building2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const SHGManagement = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSHG, setEditingSHG] = useState<string | null>(null);
  const [selectedSHG, setSelectedSHG] = useState<string | null>(null);

  const handleEdit = (shgId: string) => {
    setEditingSHG(shgId);
    setIsFormOpen(true);
  };

  const handleView = (shgId: string) => {
    setSelectedSHG(shgId);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingSHG(null);
  };

  const handleBackToList = () => {
    setSelectedSHG(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            {selectedSHG ? (
              <SHGDetailView
                shgId={selectedSHG}
                onBack={handleBackToList}
                onEdit={() => handleEdit(selectedSHG)}
              />
            ) : (
              <>
                {/* Hero Section */}
                <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Building2 className="h-10 w-10" />
                      <div>
                        <h1 className="text-3xl font-bold md:text-4xl">
                          SHG Management
                        </h1>
                        <p className="text-white/90 text-lg mt-1">
                          Manage Self Help Groups, members, and performance tracking
                        </p>
                      </div>
                    </div>
                    <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-accent hover:bg-accent/90">
                          <Plus className="mr-2 h-4 w-4" />
                          Add SHG
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>
                            {editingSHG ? "Edit SHG" : "Add New SHG"}
                          </DialogTitle>
                        </DialogHeader>
                        <SHGForm 
                          shgId={editingSHG} 
                          onSuccess={handleFormClose}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
                <SHGList onEdit={handleEdit} onView={handleView} />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default SHGManagement;
