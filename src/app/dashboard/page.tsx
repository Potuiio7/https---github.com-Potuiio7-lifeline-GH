
import type { EmergencyAlert } from '@/ai/flows/prioritize-emergency-alerts';
import { prioritizeEmergencyAlerts } from '@/ai/flows/prioritize-emergency-alerts';

import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import Hero from '@/components/sections/Hero';
import Alerts from '@/components/sections/Alerts';
import ReportAndTrack from '@/components/sections/ReportAndTrack';
import EmergencyDirectory from '@/components/sections/EmergencyDirectory';
import SafetyTips from '@/components/sections/SafetyTips';

// Mock data for emergency alerts
const mockAlerts: EmergencyAlert[] = [
  { id: '1', message: 'Major traffic pile-up on M1 highway near exit 12. Expect long delays.', severity: 'medium', location: 'M1 Highway', timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString() },
  { id: '2', message: 'Wildfire spotted in the northern hills. Residents in the area should prepare for potential evacuation.', severity: 'high', location: 'Northern Hills', timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() },
  { id: '3', message: 'Power outage reported in downtown area. Crews are on their way.', severity: 'low', location: 'Downtown', timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
  { id: '4', message: 'Flash flood warning issued for the river valley area until 8 PM.', severity: 'high', location: 'River Valley', timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString() },
  { id: '5', message: 'Gas leak reported at 123 Oak Street. Avoid the area.', severity: 'medium', location: '123 Oak Street', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString() },
];

export default async function DashboardPage() {
  let prioritizedAlerts = mockAlerts;

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your-api-key-here') {
    try {
      const result = await prioritizeEmergencyAlerts({ alerts: mockAlerts });
      prioritizedAlerts = result.prioritizedAlerts;
    } catch (error) {
      console.error("Error prioritizing alerts:", error);
      // In case of an error, we'll just use the mock alerts sorted by severity as a fallback.
      prioritizedAlerts.sort((a, b) => {
        const severityOrder = { high: 0, medium: 1, low: 2 };
        return severityOrder[a.severity] - severityOrder[b.severity];
      });
    }
  } else {
    console.warn("GEMINI_API_KEY not found. Skipping alert prioritization.");
    // Optional: Add some basic sorting for the mock alerts when API key is not present
    prioritizedAlerts.sort((a, b) => {
      const severityOrder = { high: 0, medium: 1, low: 2 };
      return severityOrder[a.severity] - severityOrder[b.severity];
    });
  }


  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Alerts alerts={prioritizedAlerts} />
        <ReportAndTrack />
        <EmergencyDirectory />
        <SafetyTips />
      </main>
      <Footer />
    </div>
  );
}
