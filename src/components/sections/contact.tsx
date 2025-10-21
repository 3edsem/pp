import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Button } from "../ui/button";
import { AnimatedDiv } from "../animated-div";

const socialLinks = [
  { icon: Linkedin, href: "#", name: "LinkedIn" },
  { icon: Github, href: "#", name: "GitHub" },
  { icon: Mail, href: "mailto:shashankgowdar2406@gmail.com", name: "Email" },
];

export function ContactSection() {
  return (
    <footer id="contact" className="py-24 sm:py-32">
      <AnimatedDiv className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Get In Touch</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Contact Me</h3>
            <p className="text-muted-foreground mb-6">
              I'm open to new opportunities and collaborations. Feel free to reach out via the form or my social channels.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Button key={social.name} asChild variant="outline" size="icon">
                  <Link href={social.href} target="_blank" aria-label={social.name}>
                    <social.icon className="w-5 h-5" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </AnimatedDiv>
      <div className="text-center mt-20 pt-8 border-t">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Shashank GOWDA L R. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
