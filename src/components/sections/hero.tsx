import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TypingEffect } from "../typing-effect"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-[calc(100dvh-4rem)] w-full flex items-center">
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
          <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-opacity shadow-lg rounded-full px-8 py-6 text-base">
            <Link href="#contact">📩 Contact Me</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8 py-6 text-base shadow-lg">
            <a href="/resume.txt" download="Shashank_Gowda_Resume.txt">📄 Download Resume</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
