"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CheckCircle, Clock, Loader2 } from 'lucide-react';

type Status = 'new' | 'investigating' | 'resolved' | null;

const statusInfo = {
  new: { icon: Clock, text: "Received", description: "Your report has been received and is pending review.", color: "text-accent" },
  investigating: { icon: Loader2, text: "Under Investigation", description: "Emergency services are actively investigating the incident.", color: "text-[hsl(var(--chart-4))]" },
  resolved: { icon: CheckCircle, text: "Resolved", description: "The incident has been resolved. Thank you for your report.", color: "text-[hsl(var(--chart-2))]" }
}

export default function IncidentTrackerForm() {
  const [trackingId, setTrackingId] = useState('');
  const [status, setStatus] = useState<Status>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;

    setIsLoading(true);
    setStatus(null);
    // Mock API call
    setTimeout(() => {
      // Mock logic to determine status
      const lastDigit = parseInt(trackingId.slice(-1)) || 0;
      if (lastDigit <= 3) setStatus('new');
      else if (lastDigit <= 6) setStatus('investigating');
      else setStatus('resolved');
      setIsLoading(false);
    }, 1500);
  };

  const StatusIcon = status ? statusInfo[status].icon : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Track Incident Status</CardTitle>
        <CardDescription>Enter your unique tracking ID to see the current status of your report.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 mb-6">
          <Input
            type="text"
            placeholder="Enter your tracking ID (e.g., INC-123456789)"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            className="flex-grow"
          />
          <Button type="submit" disabled={isLoading || !trackingId}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Track
          </Button>
        </form>
        
        {status && StatusIcon && (
          <Card className="bg-muted">
            <CardHeader className="flex-row items-center gap-4 space-y-0">
               <StatusIcon className={`h-8 w-8 ${statusInfo[status].color} ${status === 'investigating' ? 'animate-spin' : ''}`} />
               <div>
                  <CardTitle>{statusInfo[status].text}</CardTitle>
                  <CardDescription>For ID: {trackingId}</CardDescription>
               </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{statusInfo[status].description}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
