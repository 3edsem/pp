import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Github } from "lucide-react";
import { AnimatedDiv } from "../animated-div";

const projects = [
  {
    id: "project-fraud-detection",
    title: "Smart Financial Fraud Detection System",
    description: "An ML-based anomaly detection system for identifying suspicious banking transactions in real-time.",
    viewUrl: "#",
    githubUrl: "#",
  },
  {
    id: "project-littering-management",
    title: "Littering Management System",
    description: "Detects trash thrown from vehicles using image recognition, contributing to cleaner public spaces.",
    viewUrl: "#",
    githubUrl: "#",
  },
  {
    id: "project-expense-tracker",
    title: "Personal Expense Tracker",
    description: "A full-stack application built with React.js, Spring Boot, and MySQL to manage personal finances.",
    viewUrl: "#",
    githubUrl: "#",
  },
];

const ProjectCard = ({ project, index }: { project: (typeof projects)[0], index: number }) => {
  const projectImage = PlaceHolderImages.find(p => p.id === project.id);

  return (
    <AnimatedDiv delay={`${index * 150}ms`}>
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
        {projectImage && (
            <div className="aspect-video overflow-hidden relative">
                <Image
                    src={projectImage.imageUrl}
                    alt={project.title}
                    fill
                    data-ai-hint={projectImage.imageHint}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
        )}
        <CardHeader>
            <CardTitle>{project.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
            <CardDescription>{project.description}</CardDescription>
        </CardContent>
        <CardFooter className="gap-2">
            <Button asChild className="flex-1 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90">
                <Link href={project.viewUrl}>View Project</Link>
            </Button>
            <Button asChild variant="outline" size="icon">
                <Link href={project.githubUrl}><Github className="w-4 h-4" /></Link>
            </Button>
        </CardFooter>
        </Card>
    </AnimatedDiv>
  );
};

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-secondary/50 dark:bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
