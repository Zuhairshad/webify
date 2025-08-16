
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const teamMembers = [
  { name: "Alexina Voss", role: "CEO & Lead Strategist", avatar: "https://placehold.co/100x100.png", hint: "woman portrait" },
  { name: "Jaxon Reed", role: "CTO & Principal Engineer", avatar: "https://placehold.co/100x100.png", hint: "man portrait" },
  { name: "Lyra Chen", role: "Head of Design", avatar: "https://placehold.co/100x100.png", hint: "woman portrait asian" },
  { name: "Orion Vance", role: "Lead Frontend Developer", avatar: "https://placehold.co/100x100.png", hint: "man portrait" },
];

const timeline = [
  { year: "2018", event: "The Spark", description: "EtherealTech was born from a shared passion for creating beautiful, impactful digital experiences." },
  { year: "2020", event: "First Major Project", description: "Launched 'Project Nova', an innovative e-commerce platform that set a new standard in the industry." },
  { year: "2022", event: "Team Expansion", description: "Grew our team of experts, bringing in top talent in design, development, and strategy." },
  { year: "2024", event: "Future Forward", description: "Continuing to push boundaries, exploring AI, and shaping the future of the web." },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <header className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4">
          Our Story
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          We are more than a tech company. We are architects of the digital future, driven by a mission to blend artistry with technology.
        </p>
      </header>

      <section id="mission" className="mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                 <Image src="https://placehold.co/600x400.png" alt="Creative minds at work" layout="fill" objectFit="cover" data-ai-hint="creative office" />
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>
          <div>
            <h2 className="text-3xl font-headline font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground mb-4">
              To empower brands with innovative and elegant software solutions that captivate users and drive growth. We strive to be a trusted partner on your digital journey, translating complex challenges into seamless, beautiful realities.
            </p>
            <p className="text-muted-foreground">
              Our philosophy is built on three pillars: visionary design, robust engineering, and a collaborative spirit. We believe the best products are created when these elements work in perfect harmony.
            </p>
          </div>
        </div>
      </section>

      <section id="timeline" className="mb-20">
        <h2 className="text-3xl font-headline font-bold text-center mb-12">Our Journey</h2>
        <div className="relative">
          <div className="absolute left-1/2 h-full w-0.5 bg-border -translate-x-1/2"></div>
          {timeline.map((item, index) => (
            <div key={item.year} className={`relative mb-12 flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
              <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                <Card className="p-6 bg-card/50 hover:shadow-primary/20 hover:shadow-lg transition-shadow">
                  <p className="text-sm font-semibold text-primary">{item.year}</p>
                  <h3 className="text-xl font-headline font-bold my-1">{item.event}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </Card>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>
            </div>
          ))}
        </div>
      </section>

      <section id="team">
        <h2 className="text-3xl font-headline font-bold text-center mb-12">Meet the Innovators</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center p-6 border-transparent bg-transparent hover:bg-card/50 transition-colors group">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-2 border-primary group-hover:border-accent transition-colors">
                  <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.hint} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
              <h3 className="text-lg font-headline font-bold">{member.name}</h3>
              <p className="text-sm text-accent">{member.role}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
