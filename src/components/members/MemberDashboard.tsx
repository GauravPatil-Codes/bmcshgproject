/* eslint-disable @typescript-eslint/no-explicit-any */
// MemberDashboard.tsx
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UserPlus } from "lucide-react";
import { MemberForm } from "./MemberForm";
import { MemberList } from "./MemberList";

// In-memory storage for demo purposes (replace with actual database in production)
const membersStorage: any[] = [];

export const MemberDashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [members, setMembers] = useState<any[]>(membersStorage);
  const [shgId] = useState("demo-shg-id"); // In real app, this would come from context or props

  const handleAddMember = () => {
    setEditingMemberId(null);
    setIsModalOpen(true);
  };

  const handleEditMember = (memberId: string) => {
    setEditingMemberId(memberId);
    setIsModalOpen(true);
  };

  const handleSuccess = () => {
    setIsModalOpen(false);
    setEditingMemberId(null);
    // Refresh members list (in real app, this would be a database query)
    setMembers([...membersStorage]);
  };

  const handleFormSubmit = async (data: any) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (editingMemberId) {
      // Update existing member
      const index = membersStorage.findIndex(member => member.id === editingMemberId);
      if (index !== -1) {
        membersStorage[index] = { ...membersStorage[index], ...data, id: editingMemberId };
      }
    } else {
      // Add new member
      const newMember = {
        ...data,
        id: Date.now().toString(), // Simple ID generation for demo
        created_at: new Date().toISOString(),
        shg_id: shgId,
      };
      membersStorage.push(newMember);
    }
    
    handleSuccess();
  };

  return (
    <div className="p-1 space-y-1">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Member Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your Self Help Group members
          </p>
        </div>
        <Button onClick={handleAddMember} className="gap-2">
          <UserPlus className="h-4 w-4" />
          Add SHG Member
        </Button>
      </div>

      {/* <Card> */}
        <CardHeader>
          {/* <CardTitle>SHG Members</CardTitle> */}
          {/* <CardDescription>
            View and manage all members of your Self Help Group
          </CardDescription> */}
        </CardHeader>
        <CardContent>
          <MemberList 
            onEdit={handleEditMember}
            onAdd={handleAddMember}
          />
        </CardContent>
      {/* </Card> */}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingMemberId ? "Edit Member" : "Add New Member"}
            </DialogTitle>
          </DialogHeader>
          <MemberForm
            shgId={shgId}
            memberId={editingMemberId}
            onSuccess={handleSuccess}
            onSubmit={handleFormSubmit} // Added prop to handle form submission
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};