import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bandage, Car, Flame } from "lucide-react";

const safetyTips = [
  {
    title: "Fire Prevention Guide",
    icon: Flame,
    content: "Install smoke alarms on every level of your home, test them monthly. Have a fire extinguisher and know how to use it. Create and practice a fire escape plan with your family. Keep flammable materials away from heat sources.",
  },
  {
    title: "Road Safety Tips",
    icon: Car,
    content: "Always wear a seatbelt. Do not text and drive. Obey speed limits and traffic signals. Be aware of your surroundings, including pedestrians and cyclists. Never drive under the influence of alcohol or drugs.",
  },
  {
    title: "First Aid Information",
    icon: Bandage,
    content: "For minor cuts, clean the wound and apply a bandage. In case of burns, cool the area with running water. For choking, perform the Heimlich maneuver. For serious injuries, call for an ambulance immediately and provide basic life support if trained.",
  },
];

export default function SafetyTips() {
  return (
    <section id="safety" className="bg-card py-12 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Safety Tips</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Knowledge is your best defense. Stay prepared with these essential guides.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {safetyTips.map((tip) => (
            <AccordionItem key={tip.title} value={tip.title}>
              <AccordionTrigger className="text-lg font-medium hover:no-underline">
                <div className="flex items-center gap-3">
                  <tip.icon className="h-6 w-6 text-accent" />
                  {tip.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pl-12">
                {tip.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
