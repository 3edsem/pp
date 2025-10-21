import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"
import { AnimatedDiv } from "../animated-div"

const skills = [
  "Python",
  "Flask",
  "FastAPI",
  "REST API",
  "SQL",
  "Docker",
  "Google Cloud",
  "Machine Learning",
];

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-photo');

  return (
    <section id="about" className="py-24 sm:py-32 bg-secondary/50 dark:bg-card">
      <AnimatedDiv className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">About Me</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
          <div className="flex-shrink-0">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={240}
                height={240}
                data-ai-hint={aboutImage.imageHint}
                className="rounded-full object-cover aspect-square shadow-lg border-4 border-background"
              />
            )}
          </div>
          <div className="max-w-2xl text-center md:text-left">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              I’m a passionate Computer Science student and Python Backend Developer, skilled in Flask, FastAPI, and building efficient REST APIs. I enjoy exploring Machine Learning and leveraging Cloud technologies like Google Cloud and Vertex AI to build scalable, intelligent systems.
            </p>
            <div>
              <h3 className="text-xl font-semibold mb-4">My Skills</h3>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm px-3 py-1 bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground/80 border-none">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedDiv>
    </section>
  );
}
