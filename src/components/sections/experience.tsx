import { GraduationCap, Briefcase, Rocket, Star, Sparkles } from "lucide-react"
import { AnimatedDiv } from "../animated-div"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";

const timelineEvents = [
  {
    icon: GraduationCap,
    date: "2020 – Present",
    title: "Academic Journey",
    description: [
        "B.E. in Computer Science & Engineering at East West Institute of Technology, Bangalore.",
        "Completed Diploma in Computer Science at Government Polytechnic College.",
        "Developed strong foundation in algorithms, software design, and backend systems.",
    ]
  },
  {
    icon: Briefcase,
    date: "2022 – 2024",
    title: "Backend Development Experience",
    description: [
        "Worked on building scalable REST APIs using Flask and FastAPI.",
        "Implemented machine learning–powered systems and deployed models using Google Cloud & Vertex AI."
    ],
  },
  {
    icon: Rocket,
    date: "2024 – Present",
    title: "Personal Projects & Innovation",
    description: [
        "Worked on projects like Smart Financial Fraud Detection, Littering Management System, and Expense Tracker & Billing Automation.",
        "Focusing on building real-world solutions through AI and backend intelligence."
    ],
  },
  {
    icon: Star,
    date: "2025 & Beyond",
    title: "Future Goals",
    description: [
        "Continuing to explore AI, cloud infrastructure, and scalable backend design.",
        "My goal is to create systems that make a meaningful impact."
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center relative inline-block left-1/2 -translate-x-1/2">
          Experience & My Journey
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-accent rounded-full shadow-[0_0_12px_theme(colors.accent)]"></span>
        </h2>

        <div className="relative max-w-3xl mx-auto mt-20">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 h-full w-0.5 bg-border/50 shadow-[0_0_12px_theme(colors.accent/50)]" aria-hidden="true"></div>

          <div className="space-y-16">
            {timelineEvents.map((event, index) => (
              <AnimatedDiv key={index} animation="fade-in-up" delay={`${index * 150}ms`}>
                <div className={`relative flex items-start gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary z-10 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_theme(colors.primary/60)]">
                    <div className="w-8 h-8 flex items-center justify-center">
                        <event.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  {/* Card */}
                  <div className="w-full md:w-1/2 ml-20 md:ml-0">
                    <Card className="bg-card/60 backdrop-blur-sm border-primary/20 transition-all duration-300 hover:shadow-xl hover:border-primary/40 hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                            <CardTitle className="text-xl text-foreground">{event.title}</CardTitle>
                            <p className="text-sm text-accent font-semibold tracking-wider">{event.date}</p>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-muted-foreground list-disc pl-4">
                            {event.description.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </AnimatedDiv>
            ))}
             
             <AnimatedDiv animation="fade-in-up" delay={`${timelineEvents.length * 150}ms`}>
                <div className="text-center pt-12">
                  <p className="text-xl font-semibold text-foreground flex items-center justify-center gap-3">
                    The journey continues... 
                    <Sparkles className="w-5 h-5 text-accent animate-pulse" />
                  </p>
                </div>
             </AnimatedDiv>
          </div>
        </div>
      </div>
    </section>
  )
}
