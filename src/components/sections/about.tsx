import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { AnimatedDiv } from "../animated-div";
import { BrainCircuit, Cloud, Cog, Code, Server, Star } from "lucide-react";

const skills = [
  "Python",
  "Flask",
  "FastAPI",
  "Machine Learning",
  "Google Cloud",
  "Vertex AI",
  "Docker",
];

const skillIcons = [
  { icon: Code, label: "Python" },
  { icon: Cog, label: "Flask" },
  { icon: BrainCircuit, label: "ML" },
  { icon: Cloud, label: "Cloud" },
];

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === "about-photo");

  return (
    <section id="about" className="py-24 sm:py-32 overflow-hidden">
      <AnimatedDiv className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold relative inline-block">
            About Me
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-full animate-pulse"></span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            A glimpse into my journey as a developer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Left Column - Profile Card */}
          <AnimatedDiv
            animation="fade-in"
            className="lg:col-span-1 flex justify-center"
          >
            <div className="relative w-72 h-96 p-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-2xl">
              {/* Glow */}
              <div className="absolute -inset-1 bg-gradient-to-br from-primary to-accent rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-300 animate-pulse"></div>
              
              <div className="relative w-full h-full bg-background/80 rounded-xl p-6 flex flex-col items-center text-center">
                <div className="relative w-36 h-36 mb-4">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/50 to-accent/50 blur-lg animate-pulse"></div>
                  {aboutImage ? (
                    <Image
                      src={aboutImage.imageUrl}
                      alt={aboutImage.description}
                      width={144}
                      height={144}
                      data-ai-hint={aboutImage.imageHint}
                      className="rounded-full object-cover border-4 border-background/50 shadow-lg"
                    />
                  ) : (
                    <div className="w-36 h-36 rounded-full bg-card flex items-center justify-center border-4 border-background/50 shadow-lg">
                      <span className="text-4xl font-bold text-primary">SG</span>
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-bold font-headline text-foreground">Shashank G.</h3>
                
                <div className="mt-4 p-3 rounded-lg bg-black/20 border border-white/10 text-center">
                    <p className="text-sm text-accent">Python Backend Developer</p>
                    <p className="text-xs text-muted-foreground">ML Enthusiast | Cloud Explorer</p>
                </div>

                <div className="flex justify-center items-center gap-6 mt-auto">
                    {skillIcons.map((skill, index) => (
                        <div key={index} className="flex flex-col items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors duration-300">
                        <skill.icon className="w-6 h-6" />
                        <span className="text-xs font-semibold tracking-wider">{skill.label}</span>
                        </div>
                    ))}
                </div>

              </div>
            </div>
          </AnimatedDiv>

          {/* Right Column - Text Content */}
          <AnimatedDiv
            animation="fade-in-up"
            delay="200ms"
            className="lg:col-span-2"
          >
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I’m Shashank, a curious and driven Python Backend Developer with a passion for creating scalable, intelligent systems.
              </p>
              <p>
                My work blends backend engineering with machine learning and cloud innovation — designing APIs, training models, and deploying solutions that make technology smarter.
              </p>
              <p>
                I specialize in Flask, FastAPI, and Google Cloud’s Vertex AI, and I enjoy transforming ideas into reliable systems that serve real-world needs.
              </p>
              <p>
                When I’m not building or learning, I’m exploring how AI, data, and automation can create meaningful impact.
              </p>
              <p className="text-lg text-foreground font-semibold italic text-center my-6 px-4 py-3 border-l-4 border-accent bg-accent/10 rounded-r-lg">
                My mantra remains simple yet powerful — 💡 Think. 💻 Code. 🚀 Deploy.
              </p>
            </div>
            
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-center mb-4 text-foreground">Core Skills</h4>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="text-base px-4 py-1 border-primary/50 bg-primary/10 text-primary/90 rounded-full shadow-sm hover:bg-primary/20 transition-all duration-300">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

          </AnimatedDiv>
        </div>
      </AnimatedDiv>
    </section>
  );
}
