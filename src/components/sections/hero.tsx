
"use client";

import { Button } from "@/components/ui/button";
import { TypingEffect } from "../typing-effect";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ContactForm } from "../contact-form";
import { Github, Linkedin, ChevronDown, FlaskConical, BrainCircuit, Cloud, FileText, Phone } from "lucide-react";
import Link from "next/link";
import { AnimatedDiv } from "../animated-div";
import Image from "next/image";

const socialLinks = [
  { icon: Linkedin, href: "#", name: "LinkedIn" },
  { icon: Github, href: "#", name: "GitHub" },
];

const FloatingIcon = ({ icon: Icon, className }: { icon: React.ElementType, className?: string }) => (
    <div className={`absolute text-accent/50 ${className}`}>
        <Icon className="w-8 h-8 lg:w-12 lg:h-12" />
    </div>
);

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-dvh w-full flex items-center justify-center overflow-hidden"
    >
      <div className="container mx-auto px-4 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <AnimatedDiv className="text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-headline font-bold">
              <span className="text-2xl lg:text-3xl">👋</span> Hi, I’m Shashank
            </h1>
            <TypingEffect
              phrases={["Python Backend Developer", "ML Enthusiast", "Cloud Explorer"]}
              className="mt-4 text-2xl lg:text-3xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent h-10"
            />
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-primary/10 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-primary/50 shadow-lg rounded-full px-8 py-6 text-base font-bold backdrop-blur-sm transition-all duration-300"
                  >
                   <Phone className="mr-2" /> Contact Me
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle>Contact Me</DialogTitle>
                    <DialogDescription>
                      I'm open to new opportunities and collaborations. Feel free to
                      reach out.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="pt-4">
                    <ContactForm />
                  </div>
                </DialogContent>
              </Dialog>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent/10 border-2 border-muted-foreground/50 text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent rounded-full px-8 py-6 text-base font-bold backdrop-blur-sm transition-all duration-300"
              >
                <a href="/resume.txt" download="Shashank_Gowda_Resume.txt">
                  <FileText className="mr-2" /> Download Resume
                </a>
              </Button>
            </div>
          </AnimatedDiv>
          
          <AnimatedDiv className="relative flex justify-center items-center mt-8 md:mt-0" animation="fade-in">
              <div className="relative w-72 h-72 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
                <Image 
                    src="https://picsum.photos/seed/dev-avatar/400/400"
                    alt="Developer Avatar"
                    width={400}
                    height={400}
                    data-ai-hint="developer avatar"
                    className="relative rounded-full object-cover z-10"
                />
                {/* Floating Icons */}
                <FloatingIcon icon={FlaskConical} className="top-0 left-0 animate-float" />
                <FloatingIcon icon={BrainCircuit} className="top-1/4 right-0 animate-float [animation-delay:-2s]" />
                <FloatingIcon icon={Cloud} className="bottom-1/4 left-[-10%] animate-float [animation-delay:-4s]" />
                <div className="absolute text-accent/50 bottom-0 right-0 animate-float [animation-delay:-1s]">
                   <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-python"><path d="M10.2 3.9c-1.8.8-3.1 2.3-3.1 4.2 0 1.9.9 3.5 2.5 4.5.3.2.5.3.8.3s.5-.1.8-.3c1.6-1 2.5-2.6 2.5-4.5 0-1.9-1.3-3.4-3.1-4.2zM13.8 20.1c1.8-.8 3.1-2.3 3.1-4.2 0-1.9-.9-3.5-2.5-4.5-.3-.2-.5-.3-.8-.3s-.5.1-.8.3c-1.6 1-2.5 2.6 2.5 4.5 0 1.9 1.3 3.4 3.1 4.2z"/><path d="M3.9 10.2c-.8 1.8-2.3 3.1-4.2 3.1h0c-1.9 0-3.5-.9-4.5-2.5-.2-.3-.3-.5-.3-.8s.1-.5.3-.8c1-1.6 2.6-2.5 4.5-2.5h0c1.9 0 3.4 1.3 4.2 3.1zM20.1 13.8c.8-1.8 2.3-3.1 4.2-3.1h0c1.9 0 3.5.9 4.5 2.5.2.3.3.5.3.8s-.1.5-.3.8c-1 1.6-2.6 2.5-4.5 2.5h0c-1.9 0-3.4-1.3-4.2-3.1z"/><path d="M12 3V1m0 22v-2m-9-9H1m22 0h-2"/></svg>
                </div>

              </div>
          </AnimatedDiv>
        </div>
      </div>

       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
            <a href="#about" aria-label="Scroll to about section">
                <div className="flex flex-col items-center gap-1 text-foreground/80 animate-scroll-down">
                    <span className="text-xs tracking-widest">Scroll to Explore</span>
                    <ChevronDown className="w-5 h-5" />
                </div>
            </a>
        </div>
    </section>
  );
}
