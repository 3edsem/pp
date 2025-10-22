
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
import { FileText, Phone } from "lucide-react";
import { AnimatedDiv } from "../animated-div";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-dvh w-full flex items-center justify-center overflow-hidden"
    >
      <div className="container mx-auto px-4 z-10">
        <div className="grid grid-cols-1 gap-8 items-center">
          <AnimatedDiv className="text-center">
            <h1 className="text-4xl lg:text-5xl font-headline font-bold">
              <span className="text-2xl lg:text-3xl">👋</span> Hi, I’m Shashank
            </h1>
            <TypingEffect
              phrases={["Python Backend Developer", "ML Enthusiast", "Cloud Explorer"]}
              className="mt-4 text-2xl lg:text-3xl font-headline font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent h-10 mx-auto"
            />
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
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
        </div>
      </div>
    </section>
  );
}
