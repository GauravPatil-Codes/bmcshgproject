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
} from "lucide-react";
import { cn } from "@/lib/utils";
const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "SHG Management", href: "/shgs", icon: Users },
  { name: "Members Dashboard", href: "/members", icon: UserPlus2 },
  { name: "Federations", href: "/federations", icon: Building2 },
  { name: "Training", href: "/training", icon: Calendar },
  { name: "Market Access", href: "/market", icon: ShoppingBag },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Compliance", href: "/compliance", icon: Award },
  { name: "Library", href: "/library", icon: BookOpen },
  { name: "Analytics", href: "/analytics", icon: TrendingUp },
  { name: "Field Staff", href: "/fieldstaff", icon: MapPin },
  { name: "Mobile Tracker", href: "/tracker", icon: Navigation },
  { name: "Settings", href: "/settings", icon: Settings },
];

export const Sidebar = () => {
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
