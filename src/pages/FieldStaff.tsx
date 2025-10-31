import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserPlus, MapPin } from "lucide-react";
import { CRPForm } from "@/components/fieldstaff/CRPForm";
import { WardHeadForm } from "@/components/fieldstaff/WardHeadForm";
import { FieldStaffList } from "@/components/fieldstaff/FieldStaffList";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

const FieldStaff = () => {
  const [showCRPForm, setShowCRPForm] = useState(false);
  const [showWardHeadForm, setShowWardHeadForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => {
    setShowCRPForm(false);
    setShowWardHeadForm(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64">
          <div className="container py-8">
            {/* Hero Section */}
            <div className="rounded-xl gradient-hero p-8 text-white shadow-primary mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-10 w-10" />
                <div>
                  <h1 className="text-3xl font-bold md:text-4xl">
                    Field Staff Management
                  </h1>
                  <p className="text-white/90 text-lg mt-1">
                    Manage CRPs and Ward Heads for real-time field operations tracking
                  </p>
                </div>
              </div>
            </div>

            <Tabs defaultValue="crps" className="space-y-6">
              <TabsList>
                <TabsTrigger value="crps">CRPs</TabsTrigger>
                <TabsTrigger value="wardheads">Ward Heads</TabsTrigger>
              </TabsList>

              <TabsContent value="crps" className="space-y-6">
                <Card className="border-primary/20 shadow-primary">
                  <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Community Resource Persons</CardTitle>
                        <CardDescription>
                          Create and manage CRP accounts for field operations
                        </CardDescription>
                      </div>
                      <Button onClick={() => setShowCRPForm(!showCRPForm)}>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add CRP
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {showCRPForm ? (
                      <CRPForm onSuccess={handleSuccess} onCancel={() => setShowCRPForm(false)} />
                    ) : (
                      <FieldStaffList type="CRP" refreshKey={refreshKey} />
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="wardheads" className="space-y-6">
                <Card className="border-secondary/20 shadow-md">
                  <CardHeader className="bg-gradient-to-br from-secondary/5 to-primary/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Ward Heads</CardTitle>
                        <CardDescription>
                          Create and manage Ward Head accounts
                        </CardDescription>
                      </div>
                      <Button onClick={() => setShowWardHeadForm(!showWardHeadForm)}>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add Ward Head
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {showWardHeadForm ? (
                      <WardHeadForm onSuccess={handleSuccess} onCancel={() => setShowWardHeadForm(false)} />
                    ) : (
                      <FieldStaffList type="WARD_HEAD" refreshKey={refreshKey} />
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default FieldStaff;
