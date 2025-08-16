
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/lib/constants";

export default function PortfolioPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <header className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4">
          Our Work
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          We are proud of the solutions we've built. Explore our portfolio to see the tangible results of our passion and expertise.
        </p>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </section>
    </div>
  );
}
