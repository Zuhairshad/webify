
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SERVICES } from "@/lib/constants";

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <header className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4">
          What We Do
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          We offer a spectrum of services designed to build, launch, and scale your digital presence. Our expertise is your advantage.
        </p>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <Card key={service.title} className="group relative overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/0 via-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardHeader className="relative z-10">
              <div className="mb-4 inline-block p-4 bg-primary/10 rounded-full group-hover:bg-accent/10 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>
              <CardTitle className="text-2xl font-headline font-bold">{service.title}</CardTitle>
            </CardHeader>
            <CardDescription className="p-6 pt-0 relative z-10 text-base text-muted-foreground">
              {service.description}
            </CardDescription>
          </Card>
        ))}
      </section>
    </div>
  );
}
