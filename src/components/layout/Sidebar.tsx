import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  TrendingUp,
  Calendar,
  FileText,
  Settings,
  Award,
  ShoppingBag,
  BookOpen,
  MapPin,
  Navigation,
  UserPlus2,
  UserCog,
  Sparkles,
  Briefcase,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUserRole } from "@/hooks/useUserRole";

const allNavigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP', 'CITY_NODAL_OFFICER'] },
  { name: "SHG Management", href: "/shgs", icon: Users, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP'] },
  { name: "Members Dashboard", href: "/members", icon: UserPlus2, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP'] },
  { name: "Self Employment", href: "/self-employment", icon: Briefcase, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP'] },
  { name: "Street Vendors", href: "/street-vendors", icon: Store, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP'] },
  { name: "Federations", href: "/federations", icon: Building2, roles: ['ADMIN', 'PROJECT_MANAGER', 'CITY_NODAL_OFFICER'] },
  { name: "Training", href: "/training", icon: Calendar, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP', 'MEMBER'] },
  { name: "Market Access", href: "/market", icon: ShoppingBag, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP'] },
  { name: "Reports", href: "/reports", icon: FileText, roles: ['ADMIN', 'PROJECT_MANAGER'] },
  { name: "Compliance", href: "/compliance", icon: Award, roles: ['ADMIN', 'PROJECT_MANAGER'] },
  { name: "Library", href: "/library", icon: BookOpen, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP', 'MEMBER'] },
  { name: "Analytics", href: "/analytics", icon: TrendingUp, roles: ['ADMIN', 'PROJECT_MANAGER'] },
  { name: "AI Assistant", href: "/ai-assistant", icon: Sparkles, roles: ['ADMIN', 'PROJECT_MANAGER'] },
  { name: "Field Staff", href: "/fieldstaff", icon: MapPin, roles: ['ADMIN', 'PROJECT_MANAGER'] },
  { name: "Mobile Tracker", href: "/tracker", icon: Navigation, roles: ['ADMIN', 'PROJECT_MANAGER'] },
  { name: "User Management", href: "/users", icon: UserCog, roles: ['ADMIN', 'PROJECT_MANAGER'] },
  { name: "Settings", href: "/settings", icon: Settings, roles: ['ADMIN', 'PROJECT_MANAGER', 'WARD_COORDINATOR', 'CRP', 'MEMBER'] },
];

export const Sidebar = () => {
  const { roles, loading } = useUserRole();

  // Filter navigation based on user roles
  const navigation = allNavigation.filter(item => 
    item.roles.some(role => roles.includes(role as any))
  );

  if (loading) {
    return (
      <aside className="fixed left-0 top-16 z-40 hidden h-[calc(100vh-4rem)] w-64 border-r bg-card md:block">
        <div className="flex h-full items-center justify-center">
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="fixed left-0 top-16 z-40 hidden h-[calc(100vh-4rem)] w-64 border-r bg-card md:block">
      <div className="flex h-full flex-col gap-2 overflow-y-auto p-4">
        <nav className="space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-smooth",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )
              }
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};
