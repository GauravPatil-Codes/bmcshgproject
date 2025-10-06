import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    positive: boolean;
  };
  variant?: "default" | "success" | "warning" | "accent";
}

export const StatsCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend,
  variant = "default" 
}: StatsCardProps) => {
  const variantStyles = {
    default: "from-primary to-primary-light",
    success: "from-success to-emerald-500",
    warning: "from-warning to-orange-500",
    accent: "from-secondary to-secondary-light",
  };

  return (
    <Card className="group relative overflow-hidden transition-smooth hover:shadow-lg">
      <div className={`absolute inset-0 bg-gradient-to-br ${variantStyles[variant]} opacity-5 group-hover:opacity-10 transition-smooth`} />
      
      <div className="relative p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight">{value}</h3>
            {subtitle && (
              <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            )}
            {trend && (
              <div className="mt-2 flex items-center gap-1">
                <span className={`text-sm font-medium ${trend.positive ? "text-success" : "text-destructive"}`}>
                  {trend.positive ? "↑" : "↓"} {Math.abs(trend.value)}%
                </span>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </div>
            )}
          </div>
          <div className={`rounded-lg bg-gradient-to-br ${variantStyles[variant]} p-3`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>
    </Card>
  );
};
