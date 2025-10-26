import { Shield, TrendingUp, Users, Wallet } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "Secure Escrow Transactions",
    description: "Protect every transaction with our robust escrow model. Funds are held securely until project milestones are met with full quality assurance.",
  },
  {
    icon: TrendingUp,
    title: "Investment Tracking",
    description: "Monitor the financial health of startups and companies you invest in. Real-time insights, comprehensive reports, and performance analytics.",
  },
  {
    icon: Users,
    title: "Project Monitoring",
    description: "Track project progress with detailed monitoring tools. Quality assurance checks at every stage ensure successful project delivery.",
  },
  {
    icon: Wallet,
    title: "Payroll Management",
    description: "Streamline salary payments for your entire company. Automated processing, tax compliance, and transparent payment tracking.",
  },
];

const Features = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-2xl md:text-5xl font-bold">
            Everything You Need for
            <span className="block text-primary">
              Financial Excellence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for businesses, investors, and project managers who demand transparency and security
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
