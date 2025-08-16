
import { PROJECTS } from '@/lib/constants';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    projectId: project.id,
  }));
}

export default function ProjectDetailPage({ params }: { params: { projectId: string } }) {
  const project = PROJECTS.find((p) => p.id === params.projectId);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="mb-8">
        <Button variant="ghost" asChild>
          <Link href="/portfolio">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Link>
        </Button>
      </div>

      <article>
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">{project.title}</h1>
          <p className="text-xl text-muted-foreground">{project.description}</p>
        </header>

        <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-2xl mb-12">
          <Image
            src={project.imageUrl}
            alt={project.title}
            layout="fill"
            objectFit="cover"
            data-ai-hint={project.imageHint}
          />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-headline font-bold mb-4">About the Project</h2>
            <div className="prose prose-invert max-w-none text-muted-foreground">
              <p>{project.details}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-headline font-bold mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="default" className="bg-primary/20 text-primary hover:bg-primary/30">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
