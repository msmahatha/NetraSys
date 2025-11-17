import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    title: "Healthcare AI Diagnostics",
    client: "MedTech Corp",
    result: "85% faster diagnosis accuracy",
    description: "Implemented ML-powered diagnostic system processing 10,000+ scans daily",
    metric: "10K+",
    metricLabel: "Daily Scans"
  },
  {
    title: "Supply Chain Optimization",
    client: "Global Logistics Inc",
    result: "40% reduction in costs",
    description: "AI-driven route optimization and predictive maintenance system",
    metric: "40%",
    metricLabel: "Cost Reduction"
  },
  {
    title: "Smart Manufacturing",
    client: "AutoTech Industries",
    result: "99.9% uptime achieved",
    description: "Computer vision quality control with robotic automation integration",
    metric: "99.9%",
    metricLabel: "Uptime"
  }
];

const CaseStudies = () => {
  return (
    <section className="py-24 relative">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Real Impact, <span className="gradient-text">Real Results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how we've helped leading organizations transform their operations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <Card
              key={index}
              className="group relative bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:glow-primary overflow-hidden cursor-pointer"
            >
              <div className="p-6 space-y-4">
                {/* Metric badge */}
                <div className="inline-flex flex-col p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="text-3xl font-bold gradient-text">{study.metric}</div>
                  <div className="text-sm text-muted-foreground">{study.metricLabel}</div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-1 group-hover:gradient-text transition-all">
                    {study.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{study.client}</p>
                  <p className="text-muted-foreground mb-4">{study.description}</p>
                  <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                    <span className="text-sm font-medium">{study.result}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
