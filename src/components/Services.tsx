import { Card } from "./ui/card";
import { Code, BarChart3, Cog, Database, Lightbulb, FileSpreadsheet } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Full Stack Web Development",
      description: "Building responsive, scalable web applications using MERN stack with modern UI/UX design principles.",
      features: ["React Applications", "RESTful APIs", "Database Integration", "Responsive Design"],
    },
    {
      icon: BarChart3,
      title: "Data Analysis & Visualization",
      description: "Transform raw data into actionable insights with advanced analytics and interactive visualizations.",
      features: ["Data Processing", "Statistical Analysis", "Custom Dashboards", "Predictive Modeling"],
    },
    {
      icon: Cog,
      title: "Python Automation Scripts",
      description: "Automate repetitive tasks and streamline workflows with custom Python solutions.",
      features: ["Process Automation", "Web Scraping", "Report Generation", "Task Scheduling"],
    },
    {
      icon: Lightbulb,
      title: "Business Dashboards",
      description: "Interactive business intelligence dashboards for real-time monitoring and decision-making.",
      features: ["KPI Tracking", "Real-time Updates", "Custom Metrics", "Export Reports"],
    },
    {
      icon: Database,
      title: "Database Design & Optimization",
      description: "Design efficient database schemas and optimize queries for better performance.",
      features: ["Schema Design", "Query Optimization", "Data Migration", "Performance Tuning"],
    },
    {
      icon: FileSpreadsheet,
      title: "Business Process Automation",
      description: "Streamline operations and reduce manual work through intelligent automation solutions.",
      features: ["Workflow Automation", "Excel Integration", "Email Automation", "Data Synchronization"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Services</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions to drive your business forward
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:scale-105 group animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
              </div>
              
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-sm text-muted-foreground flex items-center">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
