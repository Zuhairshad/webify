

import { Hero } from "@/components/hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code, Palette, Rocket, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, SERVICES } from "@/lib/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const processSteps = [
    { icon: Search, title: "Discovery & Strategy", description: "We start by understanding your vision, goals, and target audience to create a tailored project roadmap." },
    { icon: Palette, title: "Design & Prototyping", description: "Our team designs intuitive, beautiful interfaces and creates interactive prototypes to bring ideas to life." },
    { icon: Code, title: "Development & Testing", description: "Using agile methodologies, we build, test, and iterate on your product to ensure the highest quality." },
    { icon: Rocket, title: "Launch & Growth", description: "We deploy your application and provide ongoing support to ensure a successful launch and continuous improvement." },
]

const testimonials = [
  { name: "Sarah Johnson", company: "Nova Enterprises", quote: "EtherealTech transformed our vision into a stunning reality. Their attention to detail and commitment to quality is unparalleled.", avatar: "https://placehold.co/100x100.png", hint: "woman portrait" },
  { name: "Michael Chen", company: "CyberScape Inc.", quote: "The team's technical expertise and creative problem-solving were instrumental in launching our new platform ahead of schedule.", avatar: "https://placehold.co/100x100.png", hint: "man portrait" },
  { name: "Jessica Williams", company: "QuantumLeap", quote: "Working with EtherealTech was a dream. They are not just coders, they are true partners in innovation. Their process is transparent and their execution is flawless.", avatar: "https://placehold.co/100x100.png", hint: "woman portrait" },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <div className="z-10">

      <section id="about" className="py-20 lg:py-32 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-headline font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Who We Are</h2>
            <p className="text-muted-foreground mb-6 text-lg">
              EtherealTech is a collective of visionary developers, designers, and strategists dedicated to pushing the boundaries of digital innovation. We believe in the power of technology to create transformative experiences. Our mission is to partner with ambitious brands to build software that is not only functional but truly unforgettable.
            </p>
            <Button asChild size="lg" className="group">
              <Link href="/about">
                Discover Our Story <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
          <div className="relative h-80 w-full rounded-xl overflow-hidden shadow-2xl bg-card/50">
             <Image src="https://placehold.co/600x400.png" alt="Team Collaboration" layout="fill" objectFit="cover" data-ai-hint="team collaboration" />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 lg:py-32 bg-card/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12 text-lg">From initial concept to final deployment, we provide comprehensive services to bring your digital products to life.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <Card key={service.title} className="bg-background/50 text-center p-8 border-2 border-transparent hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                <div className="mb-4 inline-block p-4 bg-primary/10 rounded-full">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-bold mb-2">{service.title}</h3>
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

      <section id="process" className="py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4">
              <h2 className="text-3xl lg:text-4xl font-headline font-bold text-center mb-4">Our Process</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-24 text-lg text-center">We follow a structured and transparent process to ensure your project's success from start to finish.</p>

              <div className="relative">
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-[2px] bg-border overflow-visible">
                      <div className="absolute top-0 h-1/3 w-full">
                          <svg width="100%" height="100%" viewBox="0 0 2 300" preserveAspectRatio="none">
                              <path d="M 1 0 V 300" stroke="url(#line-gradient)" strokeWidth="2" fill="none" />
                          </svg>
                      </div>
                      <div className="absolute top-1/3 h-1/3 w-full">
                          <svg width="100%" height="100%" viewBox="0 0 2 300" preserveAspectRatio="none">
                              <path d="M 1 0 V 300" stroke="url(#line-gradient)" strokeWidth="2" fill="none" />
                          </svg>
                      </div>
                      <div className="absolute top-2/3 h-1/3 w-full">
                           <svg width="100%" height="100%" viewBox="0 0 2 300" preserveAspectRatio="none">
                              <path d="M 1 0 V 300" stroke="url(#line-gradient)" strokeWidth="2" fill="none" />
                          </svg>
                      </div>
                       <defs>
                          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="hsl(var(--primary))" />
                              <stop offset="100%" stopColor="hsl(var(--accent))" />
                          </linearGradient>
                      </defs>
                  </div>

                  {processSteps.map((step, index) => (
                      <div key={index} className={`relative mb-24 flex items-center ${index % 2 === 0 ? 'lg:flex-row-reverse lg:text-right' : 'lg:text-left'}`}>
                          <div className="flex-1 lg:w-5/12">
                              <div className={`p-8 rounded-lg bg-card/50 shadow-lg hover:shadow-primary/20 transition-shadow ${index % 2 === 0 ? 'lg:mr-16' : 'lg:ml-16'}`}>
                                  <h3 className="text-2xl font-headline font-bold mb-3 text-primary">{step.title}</h3>
                                  <p className="text-muted-foreground">{step.description}</p>
                              </div>
                          </div>
                          <div className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
                               <div className="relative z-10 flex items-center justify-center w-24 h-24 rounded-full bg-background border-4 border-primary shadow-lg shadow-primary/20">
                                  <step.icon className="w-12 h-12 text-primary" />
                              </div>
                          </div>
                          <div className="hidden lg:block w-5/12"></div>
                      </div>
                  ))}
              </div>
          </div>
      </section>
      
      <section id="portfolio" className="py-20 lg:py-32 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-center mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.slice(0, 2).map((project) => (
              <Link href={`/portfolio/${project.id}`} key={project.id} className="group block">
                <Card className="overflow-hidden h-full flex flex-col bg-background/50">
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
                    <CardTitle className="group-hover:text-primary transition-colors font-headline">{project.title}</CardTitle>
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
      
       <section id="testimonials" className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-center mb-12">What Our Clients Say</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2">
                   <Card className="h-full p-8 bg-card/50 flex flex-col justify-center">
                    <blockquote className="text-lg text-muted-foreground mb-6 flex-grow">"{testimonial.quote}"</blockquote>
                    <div className="flex items-center">
                      <Avatar className="w-12 h-12 mr-4 border-2 border-primary">
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint}/>
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-accent font-headline">{testimonial.company}</p>
                      </div>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
       </section>
       </div>
    </div>
  );
}
