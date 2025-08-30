import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlayCircle, FileText } from "lucide-react";
import Image from "next/image";

const libraryItems = [
  {
    id: '1',
    type: 'video',
    title: 'How to Perform CPR',
    description: 'A step-by-step video guide on performing Cardiopulmonary Resuscitation.',
    thumbnail: 'https://picsum.photos/400/225',
    aiHint: 'paramedics first aid'
  },
  {
    id: '2',
    type: 'infographic',
    title: 'Fire Safety in Your Home',
    description: 'An infographic detailing essential fire prevention tips and what to do in case of a fire.',
    thumbnail: 'https://picsum.photos/400/225',
    aiHint: 'firefighter infographic'
  },
  {
    id: '3',
    type: 'video',
    title: 'Heimlich Maneuver for Choking',
    description: 'Learn how to properly assist someone who is choking with this instructional video.',
    thumbnail: 'https://picsum.photos/400/225',
    aiHint: 'first aid person choking'
  },
  {
    id: '4',
    type: 'infographic',
    title: 'Earthquake Preparedness Checklist',
    description: 'A handy checklist to ensure you and your family are prepared for an earthquake.',
    thumbnail: 'https://picsum.photos/400/225',
    aiHint: 'earthquake safety'
  },
  {
    id: '5',
    type: 'video',
    title: 'Basic First Aid for Burns',
    description: 'Understand how to treat minor burns at home and when to seek medical attention.',
    thumbnail: 'https://picsum.photos/400/225',
    aiHint: 'first aid burn'
  },
  {
    id: '6',
    type: 'infographic',
    title: 'Flood Safety Guide',
    description: 'Key safety measures to take before, during, and after a flood.',
    thumbnail: 'https://picsum.photos/400/225',
    aiHint: 'flood safety'
  }
];

export default function MultimediaLibrary() {
  return (
    <section id="multimedia" className="bg-muted/50 py-12 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Multimedia Library</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Educational videos and infographics on safety drills and first aid.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {libraryItems.map((item) => (
            <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105">
              <CardHeader className="p-0">
                <div className="relative aspect-video">
                   <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover"
                    data-ai-hint={item.aiHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                     <div className="flex items-center gap-2 text-white">
                        {item.type === 'video' ? <PlayCircle className="h-6 w-6" /> : <FileText className="h-6 w-6" />}
                        <h3 className="text-lg font-bold">{item.title}</h3>
                     </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
