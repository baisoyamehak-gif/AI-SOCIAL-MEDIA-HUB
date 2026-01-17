import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 px-6 mt-20">
      <div className="container mx-auto">
        <div className="glass-card rounded-2xl p-6 text-center">
          <p className="text-foreground/70 flex items-center justify-center space-x-2">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse-slow" />
            <span>using Gemini AI</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
