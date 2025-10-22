import Image from "next/image";
import { AnimatedDiv } from "../animated-div";
import { PlaceHolderImages } from "@/lib/placeholder-images";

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
                            sizes="(max-width: 768px) 192px, 256px"
                            data-ai-hint={aboutPhoto.imageHint}
                            className="object-cover"
                        />
                    </div>
                )}
            </div>

            <div className="md:col-span-2 text-center md:text-left">
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                    <p>
                        I’m Shashank, a passionate Python Backend Developer focused on building efficient, scalable, and intelligent systems. I specialize in creating reliable REST APIs and turning ideas into impactful digital solutions.
                    </p>
                    <p className="text-lg text-foreground font-semibold italic">
                        My motto is simple — 💡 Think. 💻 Code. 🚀 Deploy.
                    </p>
                </div>
            </div>
        </div>
      </AnimatedDiv>
    </section>
  );
}
