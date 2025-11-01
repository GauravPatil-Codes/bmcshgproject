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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

interface User {
  id: string;
  email: string;
  created_at: string;
  roles: UserRole[];
}

export const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { roles: currentUserRoles, isAdmin } = useUserRole();
  const { toast } = useToast();

  // Get assignable roles based on current user's role
  const getAssignableRoles = (): UserRole[] => {
    if (isAdmin()) {
      return ['ADMIN', 'PROJECT_MANAGER', 'CITY_NODAL_OFFICER', 'WARD_COORDINATOR', 'CRP', 'ALF_PRESIDENT', 'SHG_PRESIDENT', 'MEMBER'];
    }
    if (currentUserRoles.includes('PROJECT_MANAGER')) {
      return ['WARD_COORDINATOR', 'CRP'];
    }
    if (currentUserRoles.includes('WARD_COORDINATOR')) {
      return ['CRP'];
    }
    return [];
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

      setUsers(Array.from(usersMap.values()));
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

      fetchUsers();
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

      fetchUsers();
    } catch (error) {
      console.error('Error removing role:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to remove role",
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

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Email / Phone</TableHead>
            <TableHead>Current Roles</TableHead>
            <TableHead>Assign Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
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
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
