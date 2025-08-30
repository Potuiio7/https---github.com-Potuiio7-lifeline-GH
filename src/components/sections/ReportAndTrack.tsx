import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import IncidentReportForm from "@/components/forms/IncidentReportForm";
import IncidentTrackerForm from "@/components/forms/IncidentTrackerForm";
import { FileText, Search } from "lucide-react";

export default function ReportAndTrack() {
  return (
    <section id="report" className="bg-muted/50 py-12 md:py-24">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="report" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="report">
              <FileText className="mr-2 h-4 w-4" />
              Report Incident
            </TabsTrigger>
            <TabsTrigger value="track">
              <Search className="mr-2 h-4 w-4" />
              Track Status
            </TabsTrigger>
          </TabsList>
          <TabsContent value="report" className="mt-6">
            <IncidentReportForm />
          </TabsContent>
          <TabsContent value="track" className="mt-6">
            <IncidentTrackerForm />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
