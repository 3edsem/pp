import { Briefcase, Cpu, GraduationCap } from "lucide-react"
import { AnimatedDiv } from "../animated-div"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";

const timelineEvents = [
  {
    icon: GraduationCap,
    date: "2020 - Present",
    title: "B.E. in Computer Science and Engineering",
    description: "East West Institute of Technology, Bangalore",
  },
  {
    icon: Briefcase,
    date: "Internship",
    title: "Python Backend Developer Intern",
    description: "Worked on REST APIs, Flask, and database integration for various web applications.",
  },
  {
    icon: Cpu,
    date: "Project",
    title: "ML-based Fraud Detection",
    description: "Built a machine learning system to detect fraudulent transactions in real-time.",
  },
  {
    icon: Cpu,
    date: "Project",
    title: "Littering Management System",
    description: "Developed an image recognition model to identify and report instances of littering from vehicles.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">My Journey</h2>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 h-full w-0.5 bg-border" aria-hidden="true"></div>
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <AnimatedDiv key={index} animation="fade-in-up" delay={`${index * 150}ms`}>
                <div className={`relative flex items-start md:gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-1.5 rounded-full border-2 border-primary z-10">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <event.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 ml-16 md:ml-0">
                    <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl">{event.title}</CardTitle>
                            <p className="text-sm text-muted-foreground">{event.date}</p>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription>{event.description}</CardDescription>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
