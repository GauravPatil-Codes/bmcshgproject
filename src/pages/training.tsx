import { useQuery } from "@tanstack/react-query";
import { GraduationCap, Award, Users, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KPICard } from "@/components/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Define the TrainingSession type locally
interface TrainingSession {
  id: string;
  trainingType: string;
  trainingName: string;
  batchNumber?: string;
  startDate?: string;
  endDate?: string;
  trainerId?: string;
  venue?: string;
  capacity?: number;
  participantsEnrolled?: number;
  participantsCompleted?: number;
  certificationIssued?: number;
  feedbackScore?: string;
  curriculum?: string;
  materials?: string;
  cost?: string;
  status?: string;
  createdAt: string;
}

// Dummy data
const dummyTrainingSessions: TrainingSession[] = [
  {
    id: "1",
    trainingType: "FINANCIAL_LITERACY",
    trainingName: "Basic Financial Management",
    batchNumber: "FL-2024-001",
    startDate: "2024-01-15",
    endDate: "2024-01-20",
    participantsEnrolled: 45,
    participantsCompleted: 42,
    certificationIssued: 40,
    status: "COMPLETED",
    createdAt: "2024-01-10"
  },
  {
    id: "2",
    trainingType: "DIGITAL_LITERACY",
    trainingName: "Digital Skills for Business",
    batchNumber: "DL-2024-001",
    startDate: "2024-02-01",
    endDate: "2024-02-05",
    participantsEnrolled: 38,
    participantsCompleted: 35,
    certificationIssued: 34,
    status: "COMPLETED",
    createdAt: "2024-01-25"
  },
  {
    id: "3",
    trainingType: "ENTREPRENEURSHIP",
    trainingName: "Small Business Development",
    batchNumber: "ENT-2024-001",
    startDate: "2024-02-10",
    endDate: "2024-02-15",
    participantsEnrolled: 52,
    participantsCompleted: 48,
    certificationIssued: 45,
    status: "COMPLETED",
    createdAt: "2024-02-01"
  },
  {
    id: "4",
    trainingType: "SKILL_DEVELOPMENT",
    trainingName: "Handicraft Production Training",
    batchNumber: "SD-2024-001",
    startDate: "2024-03-01",
    endDate: "2024-03-10",
    participantsEnrolled: 28,
    participantsCompleted: 25,
    certificationIssued: 24,
    status: "IN_PROGRESS",
    createdAt: "2024-02-20"
  },
  {
    id: "5",
    trainingType: "LEADERSHIP",
    trainingName: "SHG Leadership Development",
    batchNumber: "LD-2024-001",
    startDate: "2024-03-15",
    endDate: "2024-03-17",
    participantsEnrolled: 35,
    participantsCompleted: 0,
    certificationIssued: 0,
    status: "SCHEDULED",
    createdAt: "2024-03-01"
  },
  {
    id: "6",
    trainingType: "FINANCIAL_LITERACY",
    trainingName: "Advanced Financial Planning",
    batchNumber: "FL-2024-002",
    startDate: "2024-03-20",
    endDate: "2024-03-25",
    participantsEnrolled: 40,
    participantsCompleted: 0,
    certificationIssued: 0,
    status: "SCHEDULED",
    createdAt: "2024-03-05"
  }
];

export default function TrainingPage() {
  // Use dummy data directly instead of API call
  const { data: sessions, isLoading } = useQuery<TrainingSession[]>({
    queryKey: ["/api/training"],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return dummyTrainingSessions;
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 md:ml-64">
            <div className="container py-8">
              <div className="space-y-6">
                <Skeleton className="h-8 w-64" />
                <div className="grid gap-4 md:grid-cols-4">
                  {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-32" />
                  ))}
                </div>
                <Skeleton className="h-96" />
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const trainingList = sessions || [];
  const totalParticipants = trainingList.reduce((sum, s) => sum + (s.participantsEnrolled || 0), 0);
  const totalCompleted = trainingList.reduce((sum, s) => sum + (s.participantsCompleted || 0), 0);
  const totalCertified = trainingList.reduce((sum, s) => sum + (s.certificationIssued || 0), 0);
  const completionRate = totalParticipants > 0 ? Math.round((totalCompleted / totalParticipants) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold tracking-tight" data-testid="text-training-title">
                  Training & Capacity Building
                </h1>
                <p className="text-muted-foreground mt-1">
                  Track training sessions, participant progress, and skill development programs
                </p>
              </div>

              {/* Training KPIs */}
              <div className="grid gap-4 md:grid-cols-4">
                <KPICard
                  title="Total Sessions"
                  value={trainingList.length}
                  subtitle="Scheduled and completed"
                  icon={GraduationCap}
                  testId="card-total-sessions"
                />
                <KPICard
                  title="Total Participants"
                  value={totalParticipants.toLocaleString()}
                  subtitle="Enrolled across all sessions"
                  icon={Users}
                  testId="card-total-participants"
                />
                <KPICard
                  title="Completion Rate"
                  value={`${completionRate}%`}
                  subtitle={`${totalCompleted} completed`}
                  icon={TrendingUp}
                  trend={{ value: 12, isPositive: true }}
                  testId="card-completion-rate"
                />
                <KPICard
                  title="Certifications Issued"
                  value={totalCertified.toLocaleString()}
                  subtitle="Across all programs"
                  icon={Award}
                  testId="card-certifications"
                />
              </div>

              {/* Training Sessions Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Training Sessions</CardTitle>
                  <CardDescription>Overview of all training programs and their status</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Training Name</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Batch</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead>Enrolled</TableHead>
                          <TableHead>Completed</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {trainingList.map((session) => (
                          <TableRow key={session.id} className="hover-elevate" data-testid={`row-training-${session.id}`}>
                            <TableCell className="font-medium">{session.trainingName}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{session.trainingType}</Badge>
                            </TableCell>
                            <TableCell className="font-mono text-sm">{session.batchNumber || "--"}</TableCell>
                            <TableCell className="text-sm">
                              {session.startDate && session.endDate
                                ? `${new Date(session.startDate).toLocaleDateString()} - ${new Date(session.endDate).toLocaleDateString()}`
                                : "--"}
                            </TableCell>
                            <TableCell className="font-mono">{session.participantsEnrolled || 0}</TableCell>
                            <TableCell className="font-mono">{session.participantsCompleted || 0}</TableCell>
                            <TableCell>
                              <Badge variant={
                                session.status === "COMPLETED" ? "default" :
                                session.status === "IN_PROGRESS" ? "secondary" :
                                "outline"
                              }>
                                {session.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm" data-testid={`button-view-training-${session.id}`}>
                                View Details
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}