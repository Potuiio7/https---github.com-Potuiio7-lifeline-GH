import type { EmergencyAlert } from '@/ai/flows/prioritize-emergency-alerts';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const severityConfig = {
  high: { icon: AlertTriangle, variant: 'destructive' as const, label: 'High' },
  medium: { icon: ShieldAlert, variant: 'secondary' as const, label: 'Medium' },
  low: { icon: Info, variant: 'outline' as const, label: 'Low' },
};

export default function Alerts({ alerts }: { alerts: EmergencyAlert[] }) {
  return (
    <section id="alerts" className="py-12 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Real-Time Alerts</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Stay informed with the latest prioritized emergency notifications.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {alerts.map((alert) => {
            const config = severityConfig[alert.severity];
            return (
              <Card key={alert.id} className="flex flex-col transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                  <config.icon className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                  <CardTitle className="flex-1 text-lg">{alert.location}</CardTitle>
                   <Badge variant={config.variant}>{config.label}</Badge>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                  <p className="text-muted-foreground">{alert.message}</p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
