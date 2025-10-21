import { Briefcase, Cpu, GraduationCap } from "lucide-react"
import { AnimatedDiv } from "../animated-div"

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
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-0.5 bg-border" aria-hidden="true"></div>
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <AnimatedDiv key={index}>
                <div className="relative group">
                  <div className="flex items-center" style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>
                    <div className="w-1/2 p-4">
                      <div className={`text-left ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <p className="text-sm text-muted-foreground">{event.date}</p>
                        <h3 className="text-lg font-semibold mt-1">{event.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 absolute left-1/2 -translate-x-1/2 bg-background border-2 border-primary rounded-full flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110">
                      <event.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="w-1/2 p-4"></div>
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
