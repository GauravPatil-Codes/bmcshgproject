import { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast } from "sonner";
import { format } from "date-fns";
import nmmcLogo from "@/assets/nmmc-logo.jpeg";

interface SHGIDCardProps {
  shgId: string;
  shgName: string;
  shgCode: string;
  registrationNumber?: string | null;
  presidentName?: string | null;
  zone: string;
  ward: string;
  formationDate: string;
}

export const SHGIDCard = ({
  shgId,
  shgName,
  shgCode,
  registrationNumber,
  presidentName,
  zone,
  ward,
  formationDate,
}: SHGIDCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const cardWidth = 323;
  const cardHeight = 204;

  const qrCodeUrl = `${window.location.origin}/shgs`;

  const downloadAsJPEG = async () => {
    if (!cardRef.current) return;
    
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: "#ffffff",
        width: cardWidth,
        height: cardHeight,
      });
      
      const link = document.createElement("a");
      link.download = `${shgCode}_ID_Card.jpg`;
      link.href = canvas.toDataURL("image/jpeg", 1.0);
      link.click();
      
      toast.success("Card downloaded as JPEG");
    } catch (error) {
      console.error("Error generating JPEG:", error);
      toast.error("Failed to download card");
    }
  };

  const downloadAsPDF = async () => {
    if (!cardRef.current) return;
    
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: "#ffffff",
        width: cardWidth,
        height: cardHeight,
      });
      
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [53.98, 85.60],
      });
      
      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      pdf.addImage(imgData, "JPEG", 0, 0, 85.60, 53.98);
      pdf.save(`${shgCode}_ID_Card.pdf`);
      
      toast.success("Card downloaded as PDF");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to download card");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button onClick={downloadAsJPEG} variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Download JPEG
        </Button>
        <Button onClick={downloadAsPDF} variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>

      <div className="inline-block border-2 border-border rounded-lg overflow-hidden shadow-lg">
        <div
          ref={cardRef}
          className="relative bg-gradient-to-br from-[hsl(210,100%,25%)] to-[hsl(180,100%,35%)]"
          style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
        >
          <div className="absolute top-0 left-0 right-0 bg-white/95 px-3 py-2 border-b-2 border-[hsl(45,100%,45%)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img 
                  src={nmmcLogo} 
                  alt="NMMC Logo" 
                  className="h-8 w-8 object-contain"
                />
                <div className="text-[8px] font-bold text-[hsl(210,100%,25%)] leading-tight">
                  <div>NAVI MUMBAI</div>
                  <div>MUNICIPAL CORPORATION</div>
                </div>
              </div>
              <div className="text-[7px] font-semibold text-[hsl(45,100%,45%)]">
                SHG ID CARD
              </div>
            </div>
          </div>

          <div className="absolute top-[48px] left-0 right-0 bottom-0 px-4 py-2">
            <div className="flex h-full gap-3">
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div>
                    <div className="text-[7px] text-white/70 font-medium">SHG Name</div>
                    <div className="text-[11px] font-bold text-white leading-tight">{shgName}</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <div className="text-[6px] text-white/70">Code</div>
                      <div className="text-[9px] font-semibold text-white">{shgCode}</div>
                    </div>
                    {registrationNumber && (
                      <div>
                        <div className="text-[6px] text-white/70">Reg. No.</div>
                        <div className="text-[8px] font-semibold text-white">{registrationNumber}</div>
                      </div>
                    )}
                  </div>

                  {presidentName && (
                    <div>
                      <div className="text-[6px] text-white/70">President</div>
                      <div className="text-[9px] font-semibold text-white">{presidentName}</div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <div className="text-[6px] text-white/70">Zone</div>
                      <div className="text-[9px] font-semibold text-white">{zone}</div>
                    </div>
                    <div>
                      <div className="text-[6px] text-white/70">Ward</div>
                      <div className="text-[9px] font-semibold text-white">{ward}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[6px] text-white/70">Formation Date</div>
                    <div className="text-[8px] font-semibold text-white">
                      {format(new Date(formationDate), "dd MMM yyyy")}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-white rounded-md p-2">
                <QRCodeSVG
                  value={qrCodeUrl}
                  size={80}
                  level="H"
                  includeMargin={false}
                />
                <div className="text-[6px] text-center text-[hsl(210,100%,25%)] mt-1 font-medium">
                  Scan for Details
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 bg-[hsl(45,100%,45%)] px-3 py-1">
            <div className="text-[6px] text-white text-center font-medium">
              Self Help Group Identification Card
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
