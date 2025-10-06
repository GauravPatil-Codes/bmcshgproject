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

const actions = [
  {
    icon: Users,
    label: "Add SHG",
    description: "Register new Self Help Group",
    color: "text-primary",
  },
  {
    icon: Building2,
    label: "Federation",
    description: "Manage ALF/CLF",
    color: "text-secondary",
  },
  {
    icon: TrendingUp,
    label: "Analytics",
    description: "View detailed reports",
    color: "text-accent",
  },
  {
    icon: Calendar,
    label: "Training",
    description: "Schedule sessions",
    color: "text-warning",
  },
  {
    icon: FileText,
    label: "Reports",
    description: "Generate documents",
    color: "text-success",
  },
  {
    icon: Award,
    label: "Compliance",
    description: "Track Panchasutra",
    color: "text-primary-light",
  },
];

export const QuickActions = () => {
  return (
    <Card className="p-6">
      <h3 className="mb-6 text-lg font-semibold">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant="outline"
            className="group h-auto flex-col items-start gap-2 p-4 text-left transition-smooth hover:border-primary hover:shadow-md"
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
