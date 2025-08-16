
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function BlogList() {
  const [filter, setFilter] = useState("All");

  const filteredPosts = filter === "All"
    ? BLOG_POSTS
    : BLOG_POSTS.filter((post) => post.category === filter);

  const featuredPost = BLOG_POSTS[0];
  const otherPosts = filteredPosts.slice(1);

  return (
    <div>
      <section className="mb-12">
        <Link href={`/blog/${featuredPost.slug}`} className="group block">
          <Card className="grid md:grid-cols-2 overflow-hidden border-2 border-border hover:border-primary transition-all duration-300">
            <div className="relative h-80 md:h-full">
              <Image 
                src={featuredPost.imageUrl} 
                alt={featuredPost.title} 
                layout="fill" 
                objectFit="cover" 
                className="group-hover:scale-105 transition-transform duration-500"
                data-ai-hint={featuredPost.imageHint}
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <Badge variant="default" className="mb-4 w-fit">{featuredPost.category}</Badge>
              <h2 className="text-3xl font-headline font-bold mb-4 group-hover:text-primary transition-colors">{featuredPost.title}</h2>
              <p className="text-muted-foreground mb-4">{featuredPost.excerpt}</p>
              <p className="text-sm text-muted-foreground">{featuredPost.author} &bull; {featuredPost.date}</p>
            </div>
          </Card>
        </Link>
      </section>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        {BLOG_CATEGORIES.map((category) => (
          <Button
            key={category}
            variant={filter === category ? "default" : "secondary"}
            onClick={() => setFilter(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.slug} className="group block">
            <Card className="h-full overflow-hidden border-2 border-border hover:border-primary transition-all duration-300">
              <div className="relative h-52 w-full">
                <Image src={post.imageUrl} alt={post.title} layout="fill" objectFit="cover" className="group-hover:scale-105 transition-transform duration-500" data-ai-hint={post.imageHint} />
              </div>
              <CardHeader>
                <Badge variant="secondary" className="mb-2 w-fit">{post.category}</Badge>
                <CardTitle className="text-xl group-hover:text-primary transition-colors font-headline">{post.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{post.author} &bull; {post.date}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
