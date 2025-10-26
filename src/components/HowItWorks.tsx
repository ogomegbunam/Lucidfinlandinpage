import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Sign up and complete verification in minutes. Get access to our full suite of financial tools.",
  },
  {
    number: "02",
    title: "Set Up Projects & Escrow",
    description: "Create project agreements with built-in escrow protection. Define milestones and payment terms.",
  },
  {
    number: "03",
    title: "Monitor & Track",
    description: "Real-time monitoring of projects, investments, and payroll. Complete transparency at every step.",
  },
  {
    number: "04",
    title: "Secure Transactions",
    description: "Automated releases based on milestone completion. Every transaction is verified and secure.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started in four simple steps
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="relative bg-card p-6 rounded-lg border border-primary/20 hover:border-primary transition-all duration-300">
                <div className="text-6xl font-bold text-primary mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
