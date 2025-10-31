import { 
  Users, 
  Building2, 
  TrendingUp, 
  Calendar, 
  FileText, 
  Award 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const actions = [
  {
    icon: Users,
    label: "Add SHG",
    description: "Register new Self Help Group",
    color: "text-primary",
    path: "/shgs",
  },
  {
    icon: Building2,
    label: "Federation",
    description: "Manage ALF/CLF",
    color: "text-secondary",
    path: "/federations",
  },
  {
    icon: TrendingUp,
    label: "Analytics",
    description: "View detailed reports",
    color: "text-accent",
    path: "/analytics",
  },
  {
    icon: Calendar,
    label: "Training",
    description: "Schedule sessions",
    color: "text-warning",
    path: "/training",
  },
  {
    icon: FileText,
    label: "Reports",
    description: "Generate documents",
    color: "text-success",
    path: "/reports",
  },
  {
    icon: Award,
    label: "Compliance",
    description: "Track Panchasutra",
    color: "text-primary-light",
    path: "/compliance",
  },
];

export const QuickActions = () => {
  const navigate = useNavigate();

  const handleAction = (path: string) => {
    navigate(path);
  };

  return (
    <Card className="p-6">
      <h3 className="mb-6 text-lg font-semibold">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant="outline"
            onClick={() => handleAction(action.path)}
            className="group h-auto flex-col items-start gap-2 p-4 text-left transition-smooth hover:border-primary hover:shadow-md cursor-pointer"
          >
            <action.icon className={`h-5 w-5 ${action.color} transition-smooth group-hover:scale-110`} />
            <div>
              <p className="font-medium">{action.label}</p>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </div>
          </Button>
        ))}
      </div>
    </Card>
  );
};
