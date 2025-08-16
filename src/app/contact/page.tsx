
import { ContactForm } from "@/components/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute h-96 w-96 rounded-full bg-primary/50 -top-24 -left-24 blur-3xl"></div>
            <div className="absolute h-96 w-96 rounded-full bg-accent/50 -bottom-24 -right-24 blur-3xl"></div>
        </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <header className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4">
            Get in Touch
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            Have a project in mind or just want to say hello? We'd love to hear from you.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <Card className="bg-card/50 p-6 flex items-start space-x-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-headline font-semibold">Our Office</h3>
                <p className="text-muted-foreground">123 Ethereal Way, Digital City, 90210</p>
              </div>
            </Card>
            <Card className="bg-card/50 p-6 flex items-start space-x-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-headline font-semibold">Email Us</h3>
                <p className="text-muted-foreground">hello@etherealtech.dev</p>
              </div>
            </Card>
            <Card className="bg-card/50 p-6 flex items-start space-x-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-headline font-semibold">Call Us</h3>
                <p className="text-muted-foreground">(123) 456-7890</p>
              </div>
            </Card>
          </div>

          <div>
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-headline font-bold mb-6">Send a Message</h2>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-20">
            <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-2xl">
                 <Image 
                    src="https://placehold.co/1200x400.png" 
                    alt="Map showing office location" 
                    layout="fill" 
                    objectFit="cover"
                    className="grayscale"
                    data-ai-hint="dark map" 
                />
                 <div className="absolute inset-0 bg-background/50"></div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <MapPin className="h-12 w-12 text-accent animate-pulse" />
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}
