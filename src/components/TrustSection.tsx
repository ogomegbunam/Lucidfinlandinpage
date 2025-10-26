import { Lock, Shield, CheckCircle2, Eye } from "lucide-react";

const trustFeatures = [
  {
    icon: Lock,
    title: "Bank-Grade Security",
    description: "256-bit encryption and multi-factor authentication",
  },
  {
    icon: Shield,
    title: "Escrow Protection",
    description: "Your funds are protected until work is completed",
  },
  {
    icon: CheckCircle2,
    title: "Verified Transactions",
    description: "Every transaction is validated and recorded",
  },
  {
    icon: Eye,
    title: "Complete Transparency",
    description: "Full visibility into all financial activities",
  },
];

const TrustSection = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Built on Trust & Security
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your financial security is our top priority. Every feature is designed with security and transparency in mind.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {trustFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="flex gap-4 p-6 rounded-lg bg-card border border-border/50 hover:border-primary transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
