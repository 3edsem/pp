import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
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
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">About Me</h2>
        <Card className="overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="md:col-span-1">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={400}
                  height={400}
                  data-ai-hint={aboutImage.imageHint}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="md:col-span-2">
              <CardContent className="p-8 md:p-10 space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I’m a passionate Computer Science student and Python Backend Developer, skilled in Flask, FastAPI, and building efficient REST APIs. I enjoy exploring Machine Learning and leveraging Cloud technologies like Google Cloud and Vertex AI to build scalable, intelligent systems.
                </p>
                <div>
                  <h3 className="text-xl font-semibold mb-4">My Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm px-3 py-1 bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground/80 border-none">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </div>
          </div>
        </Card>
      </AnimatedDiv>
    </section>
  );
}
