import { 
  Users, 
  Building2, 
  TrendingUp, 
  IndianRupee, 
  BookOpen, 
  Award,
  Target,
  Briefcase
} from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { ProgramProgress } from "@/components/dashboard/ProgramProgress";
import { WardPerformance } from "@/components/dashboard/WardPerformance";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { LiveLocationMap } from "@/components/dashboard/map/LiveLocationMap";
import { LocationStats } from "@/components/dashboard/map/LocationStats";
import { CRPActivityPanel } from "@/components/dashboard/map/CRPActivityPanel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="container py-8">
      {/* Hero Section */}
      <div className="mb-8 rounded-xl gradient-hero p-8 text-white shadow-primary">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">
              NMMC SHG Management System
            </h1>
            {/* <p className="mt-2 text-lg text-white/90">
              ₹35.6 Cr Programme • 6,700 SHGs • 100,000+ Members
            </p> */}
          </div>
          <div className="flex flex-col gap-2 text-right">
            <div className="text-sm text-white/80">Program Progress</div>
            <div className="text-4xl font-bold">68%</div>
            <div className="text-sm text-white/80">Month 18 of 36</div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total SHGs"
          value="6,700"
          subtitle="5,025 Active"
          icon={Users}
          trend={{ value: 12, positive: true }}
          variant="default"
        />
        <StatsCard
          title="Total Members"
          value="100,450"
          subtitle="Women Empowered"
          icon={Target}
          trend={{ value: 8, positive: true }}
          variant="success"
        />
        <StatsCard
          title="ALFs Active"
          value="45/50"
          subtitle="Area Level Federations"
          icon={Building2}
          trend={{ value: 15, positive: true }}
          variant="accent"
        />
        <StatsCard
          title="Revolving Fund"
          value="₹5.8 Cr"
          subtitle="of ₹7.0 Cr Disbursed"
          icon={IndianRupee}
          trend={{ value: 5, positive: true }}
          variant="warning"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Training Sessions"
          value="2,840"
          subtitle="Completed"
          icon={BookOpen}
          variant="default"
        />
        <StatsCard
          title="Enterprises"
          value="1,245"
          subtitle="Active Businesses"
          icon={Briefcase}
          variant="success"
        />
        <StatsCard
          title="Bank Linkage"
          value="4,200"
          subtitle="SHGs Linked"
          icon={TrendingUp}
          variant="accent"
        />
        <StatsCard
          title="Panchasutra"
          value="82%"
          subtitle="Compliance Rate"
          icon={Award}
          variant="warning"
        />
      </div>

      {/* Real-Time Location Tracking Map */}
      <div className="mb-8">
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-br from-primary to-primary-light">
            <div className="flex items-center gap-2">
              <MapPin className="h-6 w-6 text-white" />
              <div>
                <CardTitle className="text-white">Real-Time Field Operations Map</CardTitle>
                <CardDescription className="text-white/80">
                  Live tracking of 56 CRPs, 8 Ward Heads, and Active Livelihood Projects
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-4 gap-0">
              <div className="lg:col-span-3 h-[600px]">
                <LiveLocationMap />
              </div>
              <div className="lg:col-span-1 bg-muted/30">
                <LocationStats />
                <CRPActivityPanel onCRPClick={(lat, lng) => console.log('CRP clicked:', lat, lng)} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Dashboard Content */}
      <div className="grid gap-6 lg:grid-cols-1">
        <div className="lg:col-span-2">
          <WardPerformance />
        </div>
        <div className="space-y-2">
          <ProgramProgress />
        </div>

        <div className="space-y-2">
          <QuickActions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
