import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { GraduationCap, Award, Users, TrendingUp, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KPICard } from "@/components/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { supabase } from "@/integrations/supabase/client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatsCard } from "@/components/dashboard/StatsCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TrainingForm } from "@/components/training/TrainingForm";
import { useToast } from "@/hooks/use-toast";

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
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch from Supabase with fallback to dummy data
  const { data: sessions, isLoading } = useQuery<TrainingSession[]>({
    queryKey: ["training_sessions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("training_sessions").select("*");
      if (error || !data || data.length === 0) {
        return dummyTrainingSessions;
      }
      return data.map((session: any) => ({
        id: session.id,
        trainingType: session.training_type,
        trainingName: session.training_name,
        batchNumber: session.batch_number,
        startDate: session.start_date,
        endDate: session.end_date,
        participantsEnrolled: session.participants_enrolled,
        participantsCompleted: session.participants_completed,
        certificationIssued: session.participants_completed,
        status: session.participants_completed === session.participants_enrolled ? "COMPLETED" : 
                session.participants_completed > 0 ? "IN_PROGRESS" : "SCHEDULED",
        createdAt: session.created_at
      }));
    }
  });

  // Mutation to create training session
  const createTrainingMutation = useMutation({
    mutationFn: async (data: any) => {
      const { error } = await supabase.from("training_sessions").insert([
        {
          training_name: data.training_name,
          training_type: data.training_type,
          batch_number: data.batch_number,
          start_date: data.start_date.toISOString().split('T')[0],
          end_date: data.end_date.toISOString().split('T')[0],
          trainer_name: data.trainer_name,
          venue: data.venue,
          capacity: data.capacity,
          cost: data.cost,
          participants_enrolled: 0,
          participants_completed: 0,
          certification_issued: data.certification_available,
        },
      ]);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["training_sessions"] });
      toast({
        title: "Success",
        description: "Training session created successfully",
      });
      setIsCreateDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create training session",
        variant: "destructive",
      });
    },
  });

  const handleCreateTraining = async (data: any) => {
    await createTrainingMutation.mutateAsync(data);
  };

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
          {/* Hero Section */}
          <div className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary text-white py-12 px-6 mb-8 overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNiA2LTIuNjg2IDYtNi0yLjY4Ni02LTYtNnptMC0xOGMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNiA2LTIuNjg2IDYtNi0yLjY4Ni02LTYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-10"></div>
            <div className="relative max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-4xl font-bold tracking-tight mb-2 flex items-center gap-3" data-testid="text-training-title">
                    <GraduationCap className="h-10 w-10" />
                    Training & Capacity Building
                  </h1>
                  <p className="text-white/90 text-lg max-w-2xl">
                    Track training sessions, participant progress, and skill development programs
                  </p>
                </div>
                <Button 
                  onClick={() => setIsCreateDialogOpen(true)}
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 shadow-lg"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  Create Training
                </Button>
              </div>
            </div>
          </div>

          <div className="container py-8">
            <div className="space-y-6">

              {/* Training KPIs */}

<div className="grid gap-4 md:grid-cols-4">
  <StatsCard
    title="Total Sessions"
    value={trainingList.length.toString()}
    subtitle="Scheduled and completed"
    icon={GraduationCap}
    trend={{ value: 5, positive: true }}
    variant="default"
    // testId="card-total-sessions"
  />
  <StatsCard
    title="Total Participants"
    value={totalParticipants.toLocaleString()}
    subtitle="Enrolled across all sessions"
    icon={Users}
    trend={{ value: 8, positive: true }}
    variant="accent"
    // testId="card-total-participants"
  />
  <StatsCard
    title="Completion Rate"
    value={`${completionRate}%`}
    subtitle={`${totalCompleted} completed`}
    icon={TrendingUp}
    trend={{ value: 12, positive: true }}
    variant="success"
    // testId="card-completion-rate"
  />
  <StatsCard
    title="Certifications Issued"
    value={totalCertified.toLocaleString()}
    subtitle="Across all programs"
    icon={Award}
    trend={{ value: 15, positive: true }}
    variant="warning"
    // testId="card-certifications"
  />
</div>
              {/* Training Sessions Table */}
              <Card className="border-accent/20 shadow-lg hover-elevate">
                <CardHeader className="border-b bg-gradient-to-r from-primary/5 to-secondary/5">
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    Training Sessions
                  </CardTitle>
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

      {/* Create Training Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Training Session</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new training and capacity building initiative
            </DialogDescription>
          </DialogHeader>
          <TrainingForm
            onSubmit={handleCreateTraining}
            onCancel={() => setIsCreateDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}