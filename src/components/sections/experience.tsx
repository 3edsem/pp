import { GraduationCap, Briefcase, Rocket, Star, Sparkles } from "lucide-react";
import { AnimatedDiv } from "../animated-div";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";

const timelineEvents = [
  {
    icon: GraduationCap,
    title: "Academic Journey",
    duration: "2020 – Present",
    description:
      "East West Institute of Technology, Bengaluru. Diploma + B.E. in Computer Science & Engineering. Built a strong foundation in software design, algorithms, and backend logic.",
  },
  {
    icon: Briefcase,
    title: "Frontend Developer Intern",
    duration: "Mar 2023 – Jun 2023",
    description:
      "RunShaw Technologies Pvt Ltd, Bengaluru. Developed responsive web interfaces using HTML5, CSS3, Bootstrap, and JavaScript, enhancing interactivity and user experience. Gained hands-on experience with Git workflows and team collaboration.",
  },
  {
    icon: Rocket,
    title: "Projects & Innovation",
    duration: "2024 – Present",
    description:
      "Worked on impactful projects: Smart Financial Fraud Detection, Littering Management System, Expense Tracker & Auto Billing System. Focused on turning intelligent ideas into real-world solutions.",
  },
  {
    icon: Star,
    title: "Looking Ahead",
    duration: "2025 & Beyond",
    description:
      "Exploring AI, automation, and scalable cloud-based backends. Building systems that make technology more meaningful and efficient.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold relative inline-block">
            Experience &amp; My Journey
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-accent rounded-full shadow-[0_0_12px_theme(colors.accent)]"></span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A Glimpse of My Professional Path
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-8">
          {timelineEvents.map((event, index) => (
            <AnimatedDiv
              key={index}
              animation="fade-in-up"
              delay={`${index * 150}ms`}
            >
              <Card className="bg-card/60 backdrop-blur-sm border-primary/20 transition-all duration-300 hover:shadow-xl hover:border-primary/40 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                      <event.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-foreground">
                        {event.title}
                      </CardTitle>
                      <p className="text-sm text-accent font-medium tracking-wider">
                        {event.duration}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </CardContent>
              </Card>
            </AnimatedDiv>
          ))}
        </div>

        <AnimatedDiv
          animation="fade-in-up"
          delay={`${timelineEvents.length * 150}ms`}
        >
          <div className="text-center mt-16">
            <p className="text-xl font-semibold text-foreground flex items-center justify-center gap-3">
              <Sparkles className="w-5 h-5 text-accent animate-pulse" />
              The Journey Continues...
            </p>
          </div>
        </AnimatedDiv>
      </div>
    </section>
  );
}
