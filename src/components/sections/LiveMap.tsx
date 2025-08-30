"use client";

import Image from 'next/image';
import { Ambulance, Car, Flame, Shield, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const emergencyUnits = [
  { id: 1, type: 'ambulance', name: 'Medic-1', icon: Ambulance, color: 'text-green-500', top: '20%', left: '30%' },
  { id: 2, type: 'police', name: 'Patrol-7', icon: Shield, color: 'text-blue-500', top: '50%', left: '50%' },
  { id: 3, type: 'firetruck', name: 'Engine-4', icon: Flame, color: 'text-red-500', top: '45%', left: '70%' },
  { id: 4, type: 'ambulance', name: 'Medic-3', icon: Ambulance, color: 'text-green-500', top: '80%', left: '40%' },
  { id: 5, type: 'police', name: 'Patrol-2', icon: Shield, color: 'text-blue-500', top: '10%', left: '65%' },
  { id: 6, type: 'user', name: 'You', icon: User, color: 'text-yellow-400', top: '60%', left: '25%' },
];

export default function LiveMap() {
  return (
    <section id="map" className="py-12 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Live Emergency Map</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            (Simulated) View of active emergency units in your area.
          </p>
        </div>
        <Card>
          <CardContent className="p-0">
            <TooltipProvider>
              <div className="relative w-full h-[600px] overflow-hidden rounded-lg">
                <Image
                  src="https://picsum.photos/1200/800"
                  alt="City map"
                  fill
                  className="object-cover"
                  data-ai-hint="city map"
                />
                <div className="absolute inset-0 bg-black/30"></div>

                {emergencyUnits.map(unit => {
                  const Icon = unit.icon;
                  return (
                    <Tooltip key={unit.id}>
                      <TooltipTrigger asChild>
                        <div
                          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                          style={{ top: unit.top, left: unit.left }}
                        >
                          <div className="relative">
                             <Icon className={`h-8 w-8 ${unit.color} stroke-[3px]`} />
                             <div className="absolute inset-0 -z-10 bg-white/70 rounded-full blur-sm"></div>
                          </div>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="font-bold">{unit.name}</p>
                      </TooltipContent>
                    </Tooltip>
                  )
                })}
              </div>
            </TooltipProvider>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
