import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-center md:text-left">
            © {currentYear} Maaz Ali. All rights reserved.
          </p>
          
          <p className="text-muted-foreground flex items-center gap-2">
            Built with <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" /> by Maaz Ali
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
