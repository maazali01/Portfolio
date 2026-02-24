import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Download, Briefcase } from "lucide-react";
import heroBackground from "@/assets/hero-bg.jpg";
import profileImage from "@/assets/profile.jpeg";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Full Stack Developer | Data Analyst | Python | Business Process Automation";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left space-y-6 animate-fade-up">
            <h1 className="text-5xl md:text-7xl font-bold">
              Hi, I'm{" "}
              <span className="text-primary animate-glow">Muhammad Maaz Ali</span>
            </h1>
            
            <div className="h-20 md:h-16">
              <p className="text-xl md:text-2xl text-muted-foreground min-h-[4rem]">
                {displayedText}
                <span className="animate-pulse">|</span>
              </p>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl">
              Building innovative web solutions and turning data into actionable insights.
              Let's create something amazing together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Button variant="hero" size="lg" asChild>
                <a href="#contact">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Hire Me
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#projects">
                  View My Work
                </a>
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Resume
                </a>
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <img
                src={profileImage}
                alt="Maaz Ali"
                className="relative rounded-full w-64 h-64 md:w-96 md:h-96 object-cover border-4 border-primary shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
