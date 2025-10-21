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
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              I’m a passionate Computer Science student and Python Backend Developer, skilled in Flask, FastAPI, and building efficient REST APIs. I enjoy exploring Machine Learning and leveraging Cloud technologies like Google Cloud and Vertex AI to build scalable, intelligent systems.
            </p>
            <div>
              <h3 className="text-xl font-semibold mb-4">My Skills</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm px-4 py-2 bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground/80 border-primary/20 border">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="md:col-span-2 flex justify-center md:justify-end">
            {aboutImage && (
              <div className="relative w-[280px] h-[280px] lg:w-[320px] lg:h-[320px]">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  data-ai-hint={aboutImage.imageHint}
                  className="rounded-full object-cover shadow-lg border-4 border-background"
                />
              </div>
            )}
          </div>
        </div>
      </AnimatedDiv>
    </section>
  );
}
