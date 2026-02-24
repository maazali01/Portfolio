import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Web Development",
      skills: ["React.js", "Node.js", "Express", "MongoDB", "HTML5", "CSS3", "JavaScript", "TypeScript"],
      color: "text-primary",
    },
    {
      title: "Data Science",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Data Visualization", "Statistical Analysis"],
      color: "text-blue-400",
    },
    {
      title: "Database",
      skills: ["MySQL", "MongoDB", "PostgreSQL", "Database Design", "Query Optimization", "Data Modeling"],
      color: "text-purple-400",
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "VS Code", "Excel Automation", "REST APIs", "Webots", "Linux"],
      color: "text-orange-400",
    },
    {
      title: "Business Expertise",
      skills: ["Process Optimization", "Data Insights", "Business Intelligence", "Workflow Automation", "Requirements Analysis"],
      color: "text-green-400",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, data-driven solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:scale-105 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className={`text-xl font-bold mb-4 ${category.color}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
