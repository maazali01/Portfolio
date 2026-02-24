import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "./ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "WHR Sorting System",
      description: "Final Year Project featuring a MERN stack application integrated with Webots for simulating a warehouse robot sorting system. Includes real-time monitoring and control interface.",
      tech: ["React", "Node.js", "MongoDB", "Webots", "IoT"],
      category: "Full Stack",
    },
    {
      title: "Music Hub App",
      description: "Real-time weather and time information web/mobile application built with MERN stack. Features responsive design and API integration for dynamic content.",
      tech: ["React", "Express", "MongoDB", "Weather API"],
      category: "Web App",
    },
    {
      title: "Data Automation Scripts",
      description: "Python-based workflow automation and reporting system. Automates data processing, generates reports, and streamlines business processes.",
      tech: ["Python", "Pandas", "Automation", "Excel"],
      category: "Automation",
    },
    {
      title: "Admin Panel for Blogs",
      description: "Role-based MERN web application with CRUD operations and data visualization. Features authentication, user management, and analytics dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Chart.js"],
      category: "Dashboard",
    },
    {
      title: "Business Intelligence Dashboard",
      description: "Comprehensive BI solution with interactive data visualizations and real-time analytics for business decision-making.",
      tech: ["React", "Python", "SQL", "D3.js"],
      category: "Data Science",
    },
    {
      title: "E-Commerce Platform",
      description: "Full-featured online store with payment integration, inventory management, and customer analytics.",
      tech: ["React", "Node.js", "Stripe", "MongoDB"],
      category: "Full Stack",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and technical capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:scale-105 group animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <Badge className="mb-2 bg-primary/20 text-primary border-primary/50">
                  {project.category}
                </Badge>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </div>
              
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, techIndex) => (
                  <Badge key={techIndex} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Github className="mr-2 h-4 w-4" />
                  Code
                </Button>
                <Button variant="default" size="sm" className="flex-1">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Demo
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
