import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUserRole, UserRole } from "@/hooks/useUserRole";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { UserForm } from "./UserForm";
import { Trash2, Plus, Search, Filter, Users } from "lucide-react";

interface User {
  id: string;
  email: string;
  created_at: string;
  roles: UserRole[];
}

export const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole | "ALL">("ALL");
  const { roles: currentUserRoles, isAdmin } = useUserRole();
  const { toast } = useToast();

  // Get assignable roles based on current user's role
  const getAssignableRoles = (): UserRole[] => {
    if (isAdmin()) {
      return ['ADMIN', 'PROJECT_MANAGER', 'CITY_NODAL_OFFICER', 'WARD_COORDINATOR', 'CRP', 'ALF_PRESIDENT', 'SHG_PRESIDENT', 'MEMBER'];
    }
    if (currentUserRoles.includes('PROJECT_MANAGER')) {
      return ['PROJECT_MANAGER', 'CITY_NODAL_OFFICER', 'WARD_COORDINATOR', 'CRP', 'ALF_PRESIDENT', 'SHG_PRESIDENT', 'MEMBER'];
    }
    return [];
  };

  // Check if user can delete a specific user
  const canDeleteUser = (user: User): boolean => {
    if (isAdmin()) return true;
    if (currentUserRoles.includes('PROJECT_MANAGER')) {
      return !user.roles.includes('ADMIN');
    }
    return false;
  };

  const fetchUsers = async () => {
    try {
      // Fetch all users from profiles
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, full_name, mobile_number');

      if (profilesError) throw profilesError;

      // Fetch user roles
      const { data: rolesData, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, role');

      if (rolesError) throw rolesError;

      // Combine data
      const usersMap = new Map<string, User>();
      
      profilesData?.forEach(profile => {
        usersMap.set(profile.id, {
          id: profile.id,
          email: profile.mobile_number || profile.full_name || profile.id.substring(0, 8),
          created_at: new Date().toISOString(),
          roles: []
        });
      });

      // Add roles to users
      rolesData?.forEach(roleEntry => {
        const user = usersMap.get(roleEntry.user_id);
        if (user) {
          user.roles.push(roleEntry.role as UserRole);
        }
      });

      const usersList = Array.from(usersMap.values());
      setUsers(usersList);
      setFilteredUsers(usersList);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch users",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users based on search and role
  useEffect(() => {
    let filtered = users;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(user => 
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by role
    if (selectedRole !== "ALL") {
      filtered = filtered.filter(user => 
        user.roles.includes(selectedRole)
      );
    }

    setFilteredUsers(filtered);
  }, [searchQuery, selectedRole, users]);

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    try {
      const user = users.find(u => u.id === userId);
      if (!user) return;

      // Check if role already exists
      const hasRole = user.roles.includes(newRole);

      if (hasRole) {
        toast({
          title: "Info",
          description: "User already has this role",
        });
        return;
      }

      // Add new role
      const { error } = await supabase
        .from('user_roles')
        .insert({ user_id: userId, role: newRole });

      if (error) throw error;

      toast({
        title: "Success",
        description: `Role ${newRole} assigned successfully`,
      });

      await fetchUsers();
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update role. You may not have permission to assign this role.",
      });
    }
  };

  const handleRemoveRole = async (userId: string, roleToRemove: UserRole) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId)
        .eq('role', roleToRemove);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Role ${roleToRemove} removed successfully`,
      });

      await fetchUsers();
    } catch (error) {
      console.error('Error removing role:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to remove role",
      });
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      // Check if user is trying to delete an admin (only admins can delete admins)
      const userToDeleteObj = users.find(u => u.id === userId);
      if (userToDeleteObj?.roles.includes('ADMIN') && !isAdmin()) {
        toast({
          variant: "destructive",
          title: "Permission Denied",
          description: "Only admins can delete admin users",
        });
        return;
      }

      // Delete user roles first
      const { error: rolesError } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId);

      if (rolesError) throw rolesError;

      // Delete profile
      const { error: profileError } = await supabase
        .from('profiles')
        .delete()
        .eq('id', userId);

      if (profileError) throw profileError;

      toast({
        title: "Success",
        description: "User deleted successfully",
      });

      setUserToDelete(null);
      await fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete user",
      });
    }
  };

  const assignableRoles = getAssignableRoles();

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (assignableRoles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          You don't have permission to manage user roles
        </p>
      </div>
    );
  }

  const allRoles: Array<UserRole | "ALL"> = [
    "ALL",
    "ADMIN",
    "PROJECT_MANAGER",
    "WARD_COORDINATOR",
    "CRP",
    "CITY_NODAL_OFFICER",
    "ALF_PRESIDENT",
    "SHG_PRESIDENT",
    "MEMBER"
  ];

  return (
    <>
      <Card>
        <CardHeader className="bg-gradient-to-br from-primary to-primary-light">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6 text-white" />
              <div>
                <CardTitle className="text-white">User Directory</CardTitle>
                <p className="text-sm text-white/80 mt-1">
                  Manage user accounts and role assignments
                </p>
              </div>
            </div>
            {(isAdmin() || currentUserRoles.includes('PROJECT_MANAGER')) && (
              <Button onClick={() => setShowCreateDialog(true)} variant="secondary">
                <Plus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search and Filter Section */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by email or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 items-center">
              <Filter className="text-muted-foreground h-4 w-4" />
              <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole | "ALL")}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  {allRoles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role === "ALL" ? "All Roles" : role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Users Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email / Phone</TableHead>
                  <TableHead>Current Roles</TableHead>
                  <TableHead>Assign Role</TableHead>
                  {(isAdmin() || currentUserRoles.includes('PROJECT_MANAGER')) && <TableHead>Actions</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={(isAdmin() || currentUserRoles.includes('PROJECT_MANAGER')) ? 4 : 3} className="text-center py-8 text-muted-foreground">
                      No users found. {searchQuery || selectedRole !== "ALL" ? "Try adjusting your search or filter." : "Create a user to get started."}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.email}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-2">
                  {user.roles.length > 0 ? (
                    user.roles.map((role) => (
                      <Badge
                        key={role}
                        variant="secondary"
                        className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => handleRemoveRole(user.id, role)}
                        title="Click to remove role"
                      >
                        {role}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted-foreground text-sm">No roles assigned</span>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <Select onValueChange={(value) => handleRoleChange(user.id, value as UserRole)}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Assign role..." />
                  </SelectTrigger>
                  <SelectContent>
                    {assignableRoles.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
              {(isAdmin() || currentUserRoles.includes('PROJECT_MANAGER')) && (
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setUserToDelete(user.id)}
                    className="text-destructive hover:text-destructive"
                    disabled={!canDeleteUser(user)}
                    title={!canDeleteUser(user) ? "You don't have permission to delete this user" : "Delete user"}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New User</DialogTitle>
          </DialogHeader>
          <UserForm
            onSuccess={async () => {
              setShowCreateDialog(false);
              await fetchUsers();
            }}
            onCancel={() => setShowCreateDialog(false)}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!userToDelete} onOpenChange={() => setUserToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the user and all their data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => userToDelete && handleDeleteUser(userToDelete)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
