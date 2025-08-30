import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Ambulance, Flame, Phone, Shield } from "lucide-react";

const services = [
  { name: "Police", icon: Shield, phone: "100" },
  { name: "Ambulance", icon: Ambulance, phone: "102" },
  { name: "Fire Service", icon: Flame, phone: "101" },
];

export default function EmergencyDirectory() {
  return (
    <section id="directory" className="py-12 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Emergency Directory</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Quick access to essential emergency services. Click to call.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.name} className="text-center transition-shadow duration-300 hover:shadow-lg">
              <CardHeader className="items-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle>{service.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <a href={`tel:${service.phone}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
