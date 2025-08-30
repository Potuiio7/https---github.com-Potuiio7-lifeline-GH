import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full bg-card">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 py-12 md:grid-cols-2 md:py-24">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Your Partner in Emergency Response
            </h1>
            <p className="text-lg text-muted-foreground">
              Report incidents, receive real-time alerts, and access vital safety information instantly. LifeLine GH is here to help keep our communities safe.
            </p>
            <Button asChild size="lg" className="transform transition-transform hover:scale-105">
              <Link href="/dashboard/report-and-track">Report an Incident</Link>
            </Button>
          </div>
          <div className="relative h-64 w-full overflow-hidden rounded-lg shadow-xl md:h-96">
            <Image
              src="https://picsum.photos/800/600"
              alt="Emergency services personnel working together"
              fill
              className="object-cover"
              data-ai-hint="emergency services"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
