import { Briefcase, Cpu, GraduationCap, Rocket } from "lucide-react"
import { AnimatedDiv } from "../animated-div"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";

const timelineEvents = [
  {
    icon: GraduationCap,
    date: "2020 - Present",
    title: "B.E. in Computer Science",
    description: "Studying Computer Science and Engineering at East West Institute of Technology, Bangalore.",
    tags: ["Data Structures", "Algorithms", "Java", "C++"],
  },
  {
    icon: Briefcase,
    date: "Internship",
    title: "Python Backend Developer",
    description: "Interned as a Python developer, focusing on building and maintaining REST APIs.",
    tags: ["Python", "Flask", "FastAPI", "SQL", "REST API"],
  },
  {
    icon: Cpu,
    date: "Project",
    title: "ML Fraud Detection",
    description: "Developed a real-time, ML-based system to identify fraudulent transactions.",
    tags: ["Machine Learning", "Scikit-learn", "Pandas", "Python"],
  },
  {
    icon: Cpu,
    date: "Project",
    title: "Littering Management System",
    description: "An image recognition model to detect littering from vehicles and help keep spaces clean.",
    tags: ["Computer Vision", "TensorFlow", "OpenCV", "FastAPI"],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">My Tech Journey</h2>
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 h-full w-0.5 bg-border" aria-hidden="true"></div>

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <AnimatedDiv key={index} animation="fade-in-up" delay={`${index * 150}ms`}>
                <div className={`relative flex items-start md:gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-1.5 rounded-full border-2 border-primary z-10 transition-transform duration-300 hover:scale-110">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <event.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  {/* Card */}
                  <div className="w-full md:w-1/2 ml-16 md:ml-0">
                    <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col h-full">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl">{event.title}</CardTitle>
                            <p className="text-sm text-muted-foreground">{event.date}</p>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <CardDescription>{event.description}</CardDescription>
                      </CardContent>
                      <CardFooter>
                        <div className="flex flex-wrap gap-2">
                            {event.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground/80 border-primary/20 border">{tag}</Badge>
                            ))}
                        </div>
                      </CardFooter>
                    </Card>
                  </div>
                </div>
              </AnimatedDiv>
            ))}
             {/* Starting Point */}
             <AnimatedDiv animation="fade-in-up" delay={`${timelineEvents.length * 150}ms`}>
                <div className="relative flex items-start md:gap-8 md:flex-row-reverse">
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-background p-1.5 rounded-full border-2 border-accent z-10">
                        <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                            <Rocket className="w-5 h-5 text-accent" />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 ml-16 md:ml-0 flex items-center justify-center">
                        <p className="text-muted-foreground font-semibold">My journey begins...</p>
                    </div>
                </div>
             </AnimatedDiv>
          </div>
        </div>
      </div>
    </section>
  )
}
