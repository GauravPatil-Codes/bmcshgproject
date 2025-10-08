import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { SHGList } from "@/components/shg/SHGList";
import { SHGForm } from "@/components/shg/SHGForm";
import { SHGDetailView } from "@/components/shg/SHGDetailView";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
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
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-3xl font-bold">SHG Management</h1>
                    <p className="text-muted-foreground mt-1">
                      Manage Self-Help Groups across all zones and wards
                    </p>
                  </div>
                  <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add New SHG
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
                <SHGList onEdit={handleEdit} onView={handleView} onAddNew={function (): void {
                    throw new Error("Function not implemented.");
                  } } />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default SHGManagement;
