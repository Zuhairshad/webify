import { Hero } from "@/components/hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code, Palette, Rocket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, SERVICES } from "@/lib/constants";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />

      <section id="about" className="py-20 lg:py-32 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Who We Are</h2>
            <p className="text-muted-foreground mb-6 text-lg">
              EtherealTech is a collective of visionary developers, designers, and strategists dedicated to pushing the boundaries of digital innovation. We believe in the power of technology to create transformative experiences. Our mission is to partner with ambitious brands to build software that is not only functional but truly unforgettable.
            </p>
            <Button asChild size="lg" className="group">
              <Link href="/about">
                Discover Our Story <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
          <div className="relative h-80 w-full rounded-xl overflow-hidden shadow-2xl">
             <Image src="https://placehold.co/600x400.png" alt="Team Collaboration" layout="fill" objectFit="cover" data-ai-hint="team collaboration" />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 lg:py-32 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12 text-lg">From initial concept to final deployment, we provide comprehensive services to bring your digital products to life.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <Card key={service.title} className="bg-background/50 text-center p-8 border-2 border-transparent hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                <div className="mb-4 inline-block p-4 bg-primary/10 rounded-full">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description.substring(0,100)}...</p>
              </Card>
            ))}
          </div>
           <Button asChild size="lg" variant="outline" className="mt-12 group">
              <Link href="/services">
                Explore All Services <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
        </div>
      </section>

      <section id="portfolio" className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.slice(0, 2).map((project) => (
              <Link href={`/portfolio/${project.id}`} key={project.id} className="group block">
                <Card className="overflow-hidden h-full flex flex-col">
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      layout="fill"
                      objectFit="cover"
                      className="group-hover:scale-105 transition-transform duration-500"
                      data-ai-hint={project.imageHint}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                    <p className="text-muted-foreground pt-2">{project.description}</p>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/portfolio">View Full Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
