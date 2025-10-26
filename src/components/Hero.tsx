import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "../assets/for-design.png"; 
import goggleImg from "@/assets/google_play.png";
import appleImg from "@/assets/apple_store.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto px-5 md:px-20 xl:px-24 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-8 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
              <span className="block text-primary">
                Lucidfin
              </span>
              <span className="block">Secure Financial Ecosystem</span>
            </h1>
            <p className="text-lg md:text-lg text-muted-foreground max-w-xl">
              Complete escrow-based platform for project transactions, investment tracking, 
              and payroll management. Built for transparency, security, and growth.
            </p>
            <div className="flex justify-content-center-items-center gap-3">
              <Button>
                <a href="https://play.google.com/store/apps" target="_blank" rel="noopener noreferrer" >
                  <img 
                    src={goggleImg} 
                    alt="Financial platform dashboard" 
                    className="relative w-32"
                  />
                </a>
              </Button>
              <Button>
                <a href="https://apps.apple.com/" target="_blank" rel="noopener noreferrer" >
                  <img 
                    src={appleImg} 
                    alt="Financial platform dashboard" 
                    className="relative w-32"
                  />
                </a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImage} 
              alt="Financial platform dashboard" 
              className="relative"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
