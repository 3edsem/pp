import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Github, ExternalLink } from "lucide-react";
import { AnimatedDiv } from "../animated-div";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: "project-fraud-detection",
    title: "Smart Financial Fraud Detection",
    description: "An ML-based anomaly detection system for identifying suspicious banking transactions in real-time.",
    tags: ["Python", "Machine Learning", "Flask", "Google Cloud"],
    viewUrl: "#",
    githubUrl: "#",
  },
  {
    id: "project-littering-management",
    title: "Littering Management System",
    description: "Detects trash thrown from vehicles using image recognition, contributing to cleaner public spaces.",
    tags: ["Python", "Computer Vision", "AI", "FastAPI"],
    viewUrl: "#",
    githubUrl: "#",
  },
  {
    id: "project-expense-tracker",
    title: "Personal Expense Tracker",
    description: "A full-stack application built with React.js, Spring Boot, and MySQL to manage personal finances.",
    tags: ["React", "Spring Boot", "Java", "MySQL"],
    viewUrl: "#",
    githubUrl: "#",
  },
];

const ProjectCard = ({ project, index }: { project: (typeof projects)[0], index: number }) => {
  const projectImage = PlaceHolderImages.find(p => p.id === project.id);

  return (
    <AnimatedDiv delay={`${index * 150}ms`}>
        <Card className="flex flex-col h-full overflow-hidden bg-card/60 backdrop-blur-sm border-primary/20 transition-all duration-300 hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 group">
        {projectImage && (
            <div className="aspect-video overflow-hidden relative">
                <Image
                    src={projectImage.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    data-ai-hint={projectImage.imageHint}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
        )}
        <CardHeader>
            <CardTitle>{project.title}</CardTitle>
            <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-primary/10 text-accent font-normal">{tag}</Badge>
                ))}
            </div>
        </CardHeader>
        <CardContent className="flex-grow">
            <CardDescription>{project.description}</CardDescription>
        </CardContent>
        <CardFooter className="gap-2">
            <Button asChild className="flex-1 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90">
                <Link href={project.viewUrl}>
                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                </Link>
            </Button>
            <Button asChild variant="outline" className="flex-1">
                <Link href={project.githubUrl} aria-label="GitHub repository">
                    <Github className="mr-2 h-4 w-4" /> View Code
                </Link>
            </Button>
        </CardFooter>
        </Card>
    </AnimatedDiv>
  );
};

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold relative inline-block">
                My Projects
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-full shadow-[0_0_12px_theme(colors.accent)]"></span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
                A selection of my recent work.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
