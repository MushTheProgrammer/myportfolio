import Image from "next/image";
import { Section, SectionTitle } from "@/components/shared/section-wrapper";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce site with product listings, a shopping cart, and a checkout process, built with Next.js and Stripe.",
    image: "https://picsum.photos/600/400?random=1",
    tags: ["Next.js", "React", "Stripe", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    aiHint: "online store"
  },
  {
    title: "Data Visualization Dashboard",
    description: "An interactive dashboard for visualizing complex datasets using D3.js, providing real-time insights and analytics.",
    image: "https://picsum.photos/600/400?random=2",
    tags: ["React", "D3.js", "Node.js", "Express"],
    liveUrl: "#",
    githubUrl: "#",
    aiHint: "charts graphs"
  },
  {
    title: "Task Management App",
    description: "A collaborative task management tool with boards, lists, and cards, inspired by Trello. Features real-time updates with Firebase.",
    image: "https://picsum.photos/600/400?random=3",
    tags: ["React", "Firebase", "Redux", "ShadCN UI"],
    liveUrl: "#",
    githubUrl: "#",
    aiHint: "project management"
  },
];

export function ProjectsSection() {
  return (
    <Section id="projects" className="bg-secondary/20">
      <SectionTitle>Featured Projects</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Card key={project.title} className="flex flex-col overflow-hidden bg-card hover:shadow-primary/20 hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-48 w-full">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                fill
                data-ai-hint={project.aiHint}
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{project.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> Code
                </Link>
              </Button>
              <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
