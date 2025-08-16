
import { BlogList } from "@/components/blog-list";

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <header className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4">
          The Ethereal Echo
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          Insights, ideas, and innovations from the edge of technology and design.
        </p>
      </header>
      <BlogList />
    </div>
  );
}
