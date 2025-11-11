import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowDown, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <div className="flex flex-col">
      <section className="relative flex h-[calc(100dvh-5rem)] w-full flex-col items-center justify-center overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 flex animate-fade-in-up flex-col items-center justify-center p-4 text-center">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary-foreground sm:text-6xl md:text-7xl lg:text-8xl">
            MotionFolio
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
            A sleek, animated personal portfolio to showcase professional work with creativity and flair.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/projects">
              View My Work <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="absolute bottom-8 z-10 animate-bounce">
          <ArrowDown className="h-6 w-6 text-primary-foreground/50" />
        </div>
      </section>

      <section id="content" className="container py-16 text-center md:py-24">
        <h2 className="mb-4 font-headline text-3xl font-bold md:text-4xl">
          Crafting Digital Experiences
        </h2>
        <p className="mx-auto max-w-3xl text-muted-foreground md:text-lg">
          Explore a collection of projects where design meets technology. Each piece reflects a commitment to quality, user experience, and modern web standards.
        </p>
      </section>
    </div>
  );
}
