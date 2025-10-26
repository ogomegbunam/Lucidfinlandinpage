import { Button } from "@/components/ui/button";
import logo from "@/assets/lucidfin-logo.jpeg";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-sm px-2 lg:px-28">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Lucidfin logo" className="h-10 w-10" />
          <span className="text-2xl font-bold text-primary">
            Lucidfin
          </span>
        </div>
        <Button asChild>
          <a href="https://lucidfin.org/" target="_blank" rel="noopener noreferrer" className="bg-primary px-5 py-2 text-white">
            Get Started
          </a>
        </Button>
      </div>
    </header>
  );
};

export default Header;
