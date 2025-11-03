import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText, Plus, Calendar, AlertCircle, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LicenseForm } from "./LicenseForm";

interface LicenseListProps {
  entityType: "SHG" | "MEMBER";
  entityId: string;
  entityName: string;
}

const getLicenseTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    FSSAI: "FSSAI License",
    GST: "GST Registration",
    SHOP_ACT: "Shop Act License",
    HANDLOOM_MARK: "Handloom Mark",
    TEXTILE_WASHING_FASTNESS: "Textile - Washing Fastness Test",
    TEXTILE_COLOR_FASTNESS: "Textile - Color Fastness Test",
    COSMETICS_PH_BALANCE: "Cosmetics - pH Balance Test",
    SOAP_PH_BALANCE: "Soap - pH Balance Test",
    ISI_CERTIFICATION: "ISI Certification",
    ORGANIC_CERTIFICATION: "Organic Certification",
    TRADEMARK: "Trademark Registration",
    MSME_REGISTRATION: "MSME Registration",
    POLLUTION_CONTROL: "Pollution Control Clearance",
    FIRE_SAFETY: "Fire Safety Certificate",
    OTHER: "Other",
  };
  return labels[type] || type;
};

const getStatusBadge = (status: string) => {
  const variants: Record<string, { variant: any; icon: any }> = {
    ACTIVE: { variant: "default", icon: CheckCircle2 },
    EXPIRED: { variant: "destructive", icon: AlertCircle },
    PENDING: { variant: "secondary", icon: FileText },
    REJECTED: { variant: "destructive", icon: AlertCircle },
    NOT_APPLIED: { variant: "outline", icon: FileText },
  };
  const config = variants[status] || variants.NOT_APPLIED;
  const Icon = config.icon;
  return (
    <Badge variant={config.variant} className="flex items-center gap-1 w-fit">
      <Icon className="h-3 w-3" />
      {status.replace("_", " ")}
    </Badge>
  );
};

export const LicenseList = ({ entityType, entityId, entityName }: LicenseListProps) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLicense, setEditingLicense] = useState<any>(null);

  const { data: licenses, isLoading, refetch } = useQuery({
    queryKey: ["licenses", entityType, entityId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("licenses")
        .select("*")
        .eq("entity_type", entityType)
        .eq("entity_id", entityId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const handleEdit = (license: any) => {
    setEditingLicense(license);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingLicense(null);
  };

  const handleSuccess = () => {
    refetch();
    handleCloseForm();
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Licenses & Certifications</h3>
        <Button onClick={() => setIsFormOpen(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add License
        </Button>
      </div>

      {licenses && licenses.length > 0 ? (
        <div className="grid gap-4">
          {licenses.map((license) => (
            <Card key={license.id} className="hover:shadow-md transition-smooth">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-base">
                      {getLicenseTypeLabel(license.license_type)}
                    </CardTitle>
                    {license.license_number && (
                      <p className="text-sm text-muted-foreground">
                        License #: {license.license_number}
                      </p>
                    )}
                  </div>
                  {getStatusBadge(license.license_status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {license.product_category && (
                    <div>
                      <span className="text-muted-foreground">Category:</span>{" "}
                      <span className="font-medium">{license.product_category}</span>
                    </div>
                  )}
                  {license.issuing_authority && (
                    <div>
                      <span className="text-muted-foreground">Authority:</span>{" "}
                      <span className="font-medium">{license.issuing_authority}</span>
                    </div>
                  )}
                  {license.issue_date && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Issued:</span>{" "}
                      <span className="font-medium">
                        {new Date(license.issue_date).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                  {license.expiry_date && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Expires:</span>{" "}
                      <span className="font-medium">
                        {new Date(license.expiry_date).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
                {license.remarks && (
                  <p className="text-sm text-muted-foreground pt-2 border-t">
                    {license.remarks}
                  </p>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={() => handleEdit(license)}
                >
                  Edit
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <FileText className="h-12 w-12 text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground mb-4">
              No licenses or certifications added yet
            </p>
            <Button onClick={() => setIsFormOpen(true)} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add First License
            </Button>
          </CardContent>
        </Card>
      )}

      <Dialog open={isFormOpen} onOpenChange={handleCloseForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingLicense ? "Edit License" : "Add License"} - {entityName}
            </DialogTitle>
          </DialogHeader>
          <LicenseForm
            entityType={entityType}
            entityId={entityId}
            existingLicense={editingLicense}
            onSuccess={handleSuccess}
            onCancel={handleCloseForm}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};