import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <p className="text-blue-600 font-medium text-lg">Hello, I'm</p>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
                Alex Chen
              </h1>
              <h2 className="text-2xl md:text-3xl font-light text-slate-600">
                Full Stack Developer
              </h2>
            </div>
            
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              I create exceptional digital experiences through clean code and thoughtful design. 
              Passionate about building scalable web applications that make a difference.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("portfolio")}
                className="bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105 transition-all duration-200"
                size="lg"
              >
                View My Work
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="border-2 border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-all duration-200"
                size="lg"
              >
                Get In Touch
              </Button>
            </div>
            
            <div className="flex space-x-6 pt-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-600 transition-colors duration-200"
              >
                <Github size={28} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-600 transition-colors duration-200"
              >
                <Linkedin size={28} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-600 transition-colors duration-200"
              >
                <Twitter size={28} />
              </a>
              <a 
                href="mailto:alex@example.com"
                className="text-slate-400 hover:text-blue-600 transition-colors duration-200"
              >
                <Mail size={28} />
              </a>
            </div>
          </div>
          
          <div className="relative animate-slide-up">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=1000" 
              alt="Professional developer workspace" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
