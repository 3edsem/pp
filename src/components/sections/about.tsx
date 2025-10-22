import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"
import { AnimatedDiv } from "../animated-div"
import { BrainCircuit, Cloud, Cog, Code } from "lucide-react"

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

const skillIcons = [
  { icon: Code, label: "Python" },
  { icon: Cog, label: "Flask" },
  { icon: BrainCircuit, label: "ML" },
  { icon: Cloud, label: "Cloud" },
]

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-photo');

  return (
    <section id="about" className="py-24 sm:py-32 overflow-hidden">
      <AnimatedDiv className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 relative">
          About Me
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-full"></span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Image */}
          <AnimatedDiv
            animation="fade-in"
            className="lg:col-span-2 flex justify-center"
          >
            {aboutImage && (
              <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-primary/40 rounded-full blur-2xl animate-pulse"></div>
                <div className="relative w-full h-full rounded-full p-2 bg-background/50 backdrop-blur-sm border border-primary/30">
                  <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    fill
                    data-ai-hint={aboutImage.imageHint}
                    className="rounded-full object-cover shadow-lg"
                  />
                </div>
              </div>
            )}
          </AnimatedDiv>

          {/* Text Content */}
          <AnimatedDiv
            animation="fade-in-up"
            delay="200ms"
            className="lg:col-span-3"
          >
            <div className="p-8 rounded-lg bg-card/50 backdrop-blur-sm border border-border/20 shadow-lg">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I’m Shashank, a passionate Python Backend Developer who loves building robust, scalable, and intelligent systems.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                My expertise lies in creating clean and efficient REST APIs using Flask and FastAPI, integrating machine learning models, and deploying them on cloud platforms like Google Cloud and Vertex AI.
              </p>
              <p className="text-lg text-foreground font-semibold italic text-center mb-6 px-4 py-2 border-l-4 border-accent bg-accent/10 rounded-r-lg">
                I believe in a simple mantra — Think. Code. Deploy. 💡💻🚀
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Beyond development, I enjoy exploring emerging technologies, working on AI-driven solutions, and sharing knowledge that helps others grow in tech. My goal is to build systems that not only perform but also make a real-world impact through intelligent design and innovation.
              </p>
            </div>
            
            <div className="flex justify-center items-center gap-6 mt-8">
              {skillIcons.map((skill, index) => (
                <div key={index} className="flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
                  <skill.icon className="w-7 h-7" />
                  <span className="text-xs font-semibold tracking-wider">{skill.label}</span>
                </div>
              ))}
            </div>

          </AnimatedDiv>
        </div>
      </AnimatedDiv>
    </section>
  );
}
