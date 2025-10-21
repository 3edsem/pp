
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
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  { icon: Linkedin, href: "#", name: "LinkedIn" },
  { icon: Github, href: "#", name: "GitHub" },
  { icon: Mail, href: "mailto:shashankgowdar2406@gmail.com", name: "Email" },
];


export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100dvh-4rem)] w-full flex items-center"
    >
      <div className="container mx-auto px-4 text-center">
        <div className="animate-fade-in-down">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Shashank GOWDA L R
          </h1>
          <TypingEffect
            text="💡 Think. 💻 Code. 🚀 Deploy."
            className="mt-4 text-lg md:text-2xl text-muted-foreground"
          />
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:300ms]">
          <Dialog>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-opacity shadow-lg rounded-full px-8 py-6 text-base"
              >
                📩 Contact Me
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Contact Me</DialogTitle>
                <DialogDescription>
                  I'm open to new opportunities and collaborations. Feel free to
                  reach out.
                </DialogDescription>
              </DialogHeader>
              <div className="pt-4">
                <ContactForm />
                <div className="flex justify-center space-x-4 mt-6">
                  {socialLinks.map((social) => (
                    <Button key={social.name} asChild variant="outline" size="icon">
                      <Link href={social.href} target="_blank" aria-label={social.name}>
                        <social.icon className="w-5 h-5" />
                      </Link>
                    </Button>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 py-6 text-base shadow-lg"
          >
            <a href="/resume.txt" download="Shashank_Gowda_Resume.txt">
              📄 Download Resume
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
