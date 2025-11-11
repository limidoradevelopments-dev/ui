import Link from 'next/link';
import Image from 'next/image';
import { type Project } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }: { project: Project }) {
  const projectImage = PlaceHolderImages.find(p => p.id === project.image);

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
        <CardHeader className="relative h-48 w-full p-0">
          {projectImage ? (
            <Image
              src={projectImage.imageUrl}
              alt={project.title}
              width={600}
              height={400}
              className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={projectImage.imageHint}
            />
          ) : (
            <div className="h-full w-full bg-muted" />
          )}
        </CardHeader>
        <CardContent className="p-6">
          <Badge variant="secondary" className="mb-2">{project.category}</Badge>
          <CardTitle className="mb-2 text-xl font-bold leading-snug group-hover:text-primary">
            {project.title}
          </CardTitle>
          <p className="text-muted-foreground">{project.description}</p>
          <div className="mt-4 flex items-center text-sm font-medium text-primary">
            View Project
            <ArrowUpRight className="ml-1 h-4 w-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
