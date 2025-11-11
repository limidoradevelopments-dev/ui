import { projects, type Project } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Github } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
  return projects.map(project => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find(p => p.slug === params.slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: `${project.title} | MotionFolio`,
    description: project.description,
  };
}

const getProject = (slug: string): Project | undefined => {
  return projects.find(p => p.slug === slug);
};

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  const projectImage = PlaceHolderImages.find(p => p.id === project.image);

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl animate-fade-in-up">
        <div className="mb-8">
          <Badge variant="secondary" className="mb-2">{project.category}</Badge>
          <h1 className="mb-4 font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground">{project.description}</p>
        </div>

        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg border">
          {projectImage && (
            <Image
              src={projectImage.imageUrl}
              alt={project.title}
              fill
              className="object-cover"
              data-ai-hint={projectImage.imageHint}
            />
          )}
        </div>

        <div className="prose prose-invert max-w-none prose-p:text-muted-foreground prose-headings:font-headline prose-headings:text-foreground">
          <p>{project.longDescription}</p>
        </div>

        <div className="my-8">
          <h2 className="mb-4 font-headline text-2xl font-bold">Skills & Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {project.skills.map(skill => (
              <Badge key={skill} variant="outline">{skill}</Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {project.liveUrl && (
            <Button asChild>
              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                View Live Site <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild variant="secondary">
              <Link href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> View on GitHub
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
