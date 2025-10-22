import { Badge } from "@/components/ui/badge";
import { AnimatedDiv } from "../animated-div";

const skills = [
  "Python",
  "Flask",
  "FastAPI",
  "Machine Learning",
  "Google Cloud",
  "Vertex AI",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <AnimatedDiv className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold relative inline-block">
          About Me
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-full"></span>
        </h2>
        
        <div className="mt-12 space-y-6 text-lg text-muted-foreground leading-relaxed">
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
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <Badge key={skill} variant="outline" className="text-base px-4 py-1 border-primary/50 bg-primary/10 text-primary/90 rounded-full shadow-sm hover:bg-primary/20 transition-all duration-300">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

      </AnimatedDiv>
    </section>
  );
}
