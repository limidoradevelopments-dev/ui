"use client";

import { useState } from 'react';
import ProjectCard from '@/components/project-card';
import { Button } from '@/components/ui/button';
import { projects, categories } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <div className="container py-12 md:py-16">
      <div className="animate-fade-in-up">
        <h1 className="mb-2 font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
          My Work
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
          A selection of projects that showcase my passion for creating meaningful digital experiences.
        </p>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map(category => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "transition-all",
                activeCategory === category && "text-primary-foreground"
              )}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <div
              key={project.slug}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
