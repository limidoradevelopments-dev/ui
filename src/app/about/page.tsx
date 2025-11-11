import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { skills } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase } from 'lucide-react';

export default function AboutPage() {
  const avatarImage = PlaceHolderImages.find(p => p.id === 'about-me-portrait');

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl animate-fade-in-up">
        <div className="flex flex-col items-center gap-8 md:flex-row">
          <Avatar className="h-32 w-32 md:h-48 md:w-48">
            {avatarImage && (
              <AvatarImage src={avatarImage.imageUrl} alt="About me portrait" data-ai-hint={avatarImage.imageHint} />
            )}
            <AvatarFallback>MF</AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
              About Me
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              I&apos;m a passionate developer and designer with a knack for creating beautiful, functional, and user-centric digital experiences. I thrive on turning complex problems into simple, elegant solutions.
            </p>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">My Skills</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <Card key={skill.name} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms`}}>
                <CardHeader>
                  <CardTitle>{skill.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">{skill.description}</p>
                  <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">Experience</h2>
          <div className="relative space-y-8 border-l-2 border-primary/20 pl-6">
            <div className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-primary" />
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                <h3 className="font-headline text-xl font-semibold">Senior Developer at TechCorp</h3>
              </div>
              <p className="text-sm text-muted-foreground">2020 - Present</p>
              <p className="mt-2">Leading development on key projects, mentoring junior developers, and driving architectural decisions for scalable web applications.</p>
            </div>
            <div className="absolute -left-[11px] top-[calc(50%)] h-5 w-5 rounded-full bg-primary/50" />
            <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                <h3 className="font-headline text-xl font-semibold">Frontend Developer at Innovate LLC</h3>
              </div>
              <p className="text-sm text-muted-foreground">2017 - 2020</p>
              <p className="mt-2">Developed and maintained responsive user interfaces for a variety of client websites and applications, focusing on performance and accessibility.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
