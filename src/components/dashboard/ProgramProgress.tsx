import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ProgramItem {
  name: string;
  progress: number;
  target: number;
  achieved: number;
  color: string;
}

const programs: ProgramItem[] = [
  {
    name: "Active SHGs",
    progress: 75,
    target: 6700,
    achieved: 5025,
    color: "bg-primary",
  },
  {
    name: "ALFs Functional",
    progress: 90,
    target: 50,
    achieved: 45,
    color: "bg-secondary",
  },
  {
    name: "Training Completed",
    progress: 60,
    target: 100,
    achieved: 60,
    color: "bg-accent",
  },
  {
    name: "Bank Linkage",
    progress: 80,
    target: 5000,
    achieved: 4000,
    color: "bg-success",
  },
];

export const ProgramProgress = () => {
  return (
    <Card className="p-6">
      <h3 className="mb-6 text-lg font-semibold">Program Progress</h3>
      <div className="space-y-6">
        {programs.map((program) => (
          <div key={program.name}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium">{program.name}</span>
              <span className="text-muted-foreground">
                {program.achieved.toLocaleString()} / {program.target.toLocaleString()}
              </span>
            </div>
            <div className="relative">
              <Progress value={program.progress} className="h-2" />
              <div 
                className={`absolute top-0 h-2 rounded-full ${program.color} transition-all`}
                style={{ width: `${program.progress}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{program.progress}% Complete</p>
          </div>
        ))}
      </div>
    </Card>
  );
};
