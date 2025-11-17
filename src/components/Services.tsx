import { Brain, Zap, Eye, Cloud, Settings } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Advanced neural networks and deep learning models tailored to your business needs.",
    gradient: "from-primary to-primary/50"
  },
  {
    icon: Zap,
    title: "Automation & Optimization",
    description: "Streamline operations with intelligent automation and process optimization.",
    gradient: "from-secondary to-secondary/50"
  },
  {
    icon: Eye,
    title: "Computer Vision & Robotics",
    description: "Next-gen vision systems and robotic solutions for industrial applications.",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure with cutting-edge DevOps practices.",
    gradient: "from-secondary to-primary"
  },
  {
    icon: Settings,
    title: "Custom Enterprise Solutions",
    description: "Bespoke technology solutions designed for enterprise-scale challenges.",
    gradient: "from-primary/80 to-secondary/80"
  }
];

const Services = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technology services that power the future of your business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group relative bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:glow-primary overflow-hidden"
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              
              <div className="p-6 relative z-10">
                <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
