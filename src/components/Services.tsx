import { Brain, Zap, Eye, Cloud, Settings } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Advanced neural networks and deep learning models tailored to your business needs.",
    gradient: "from-primary to-primary/50",
    color: "text-primary",
    bgColor: "bg-primary/10 group-hover:bg-primary/20",
    borderColor: "border-primary/20 hover:border-primary/50",
    glowColor: "rgba(139, 0, 255, 0.3)"
  },
  {
    icon: Zap,
    title: "Automation & Optimization",
    description: "Streamline operations with intelligent automation and process optimization.",
    gradient: "from-yellow-500 to-yellow-600",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10 group-hover:bg-yellow-500/20",
    borderColor: "border-yellow-500/20 hover:border-yellow-500/50",
    glowColor: "rgba(234, 179, 8, 0.3)"
  },
  {
    icon: Eye,
    title: "Computer Vision & Robotics",
    description: "Next-gen vision systems and robotic solutions for industrial applications.",
    gradient: "from-red-500 to-red-600",
    color: "text-red-500",
    bgColor: "bg-red-500/10 group-hover:bg-red-500/20",
    borderColor: "border-red-500/20 hover:border-red-500/50",
    glowColor: "rgba(239, 68, 68, 0.3)"
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure with cutting-edge DevOps practices.",
    gradient: "from-blue-500 to-blue-600",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10 group-hover:bg-blue-500/20",
    borderColor: "border-blue-500/20 hover:border-blue-500/50",
    glowColor: "rgba(59, 130, 246, 0.3)"
  },
  {
    icon: Settings,
    title: "Custom Enterprise Solutions",
    description: "Bespoke technology solutions designed for enterprise-scale challenges.",
    gradient: "from-green-500 to-green-600",
    color: "text-green-500",
    bgColor: "bg-green-500/10 group-hover:bg-green-500/20",
    borderColor: "border-green-500/20 hover:border-green-500/50",
    glowColor: "rgba(34, 197, 94, 0.3)"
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
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card
                className={`group relative bg-card/50 backdrop-blur-sm ${service.borderColor} transition-all duration-300 overflow-hidden h-full`}
                style={{
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 40px -10px ${service.glowColor}`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 0 0 transparent'
                }}
              >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-5 group-hover:opacity-15 transition-opacity`}></div>
              
              <div className="p-6 relative z-10">
                <div className={`mb-4 inline-flex p-3 rounded-lg ${service.bgColor} transition-colors`}>
                  <service.icon className={`w-6 h-6 ${service.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-foreground transition-all">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
