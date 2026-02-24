import { Code2, Database, Brain, Zap } from "lucide-react";
import { Card } from "./ui/card";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full Stack Dev",
      description: "MERN Stack expertise",
    },
    {
      icon: Brain,
      title: "Data Science",
      description: "Python & ML algorithms",
    },
    {
      icon: Database,
      title: "Database Pro",
      description: "MySQL & MongoDB",
    },
    {
      icon: Zap,
      title: "Automation",
      description: "Process optimization",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card border-border hover:border-primary transition-all duration-300 animate-fade-up">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              I'm a passionate Full Stack Web Developer with expertise in <span className="text-primary font-semibold">MERN Stack</span>, 
              <span className="text-primary font-semibold"> Python</span>, <span className="text-primary font-semibold">Data Science</span>, 
              and <span className="text-primary font-semibold">Database Management</span>. I create efficient, scalable, and data-driven 
              web solutions that align with business goals.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              I also specialize in <span className="text-primary font-semibold">automation</span>, 
              <span className="text-primary font-semibold"> analytics</span>, and 
              <span className="text-primary font-semibold"> business process optimization</span> to help organizations save time 
              and make smarter decisions. My approach combines technical excellence with a deep understanding of business needs.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-all duration-300 hover:scale-105"
                >
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
