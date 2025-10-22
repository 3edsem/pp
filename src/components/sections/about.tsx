import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { AnimatedDiv } from "../animated-div";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const skills = [
  "Python",
  "Flask",
  "FastAPI",
  "Machine Learning",
  "Google Cloud",
  "Vertex AI",
];

export function AboutSection() {
  const aboutPhoto = PlaceHolderImages.find(p => p.id === 'about-photo');

  return (
    <section id="about" className="py-24 sm:py-32">
      <AnimatedDiv className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center relative inline-block left-1/2 -translate-x-1/2">
          About Me
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-full"></span>
        </h2>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-1 flex justify-center">
                {aboutPhoto && (
                    <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-lg border-4 border-primary/50">
                        <Image 
                            src={aboutPhoto.imageUrl}
                            alt="Shashank Gowda"
                            fill
                            data-ai-hint={aboutPhoto.imageHint}
                            className="object-cover"
                        />
                    </div>
                )}
            </div>

            <div className="md:col-span-2 text-center md:text-left">
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                    <p>
                        I’m Shashank, a passionate Python Backend Developer with a focus on building efficient, scalable, and intelligent systems.
                    </p>
                    <p>
                        I specialize in creating reliable REST APIs using Flask and FastAPI, integrating machine learning models, and deploying them on Google Cloud and Vertex AI.
                    </p>
                    <p>
                        I love exploring new technologies, understanding how systems work, and turning ideas into impactful digital solutions.
                    </p>
                    <p className="text-lg text-foreground font-semibold italic">
                        My motto is simple — 💡 Think. 💻 Code. 🚀 Deploy.
                    </p>
                </div>
            
                <div className="mt-12">
                    <div className="flex flex-wrap justify-center md:justify-start gap-3">
                        {skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-base px-4 py-1 border-primary/50 bg-primary/10 text-primary/90 rounded-full shadow-sm hover:bg-primary/20 transition-all duration-300">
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
