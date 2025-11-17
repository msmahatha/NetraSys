import { motion } from "framer-motion";
import { Brain, Zap, Eye, Cloud, Settings } from "lucide-react";
import { useState } from "react";

const nodes = [
  {
    icon: Brain,
    title: "AI Systems",
    description: "Advanced neural networks and cognitive computing",
    angle: 0,
    color: "primary",
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Intelligent process optimization and workflow",
    angle: 72,
    color: "secondary",
  },
  {
    icon: Eye,
    title: "Robotics",
    description: "Vision systems and autonomous operations",
    angle: 144,
    color: "primary",
  },
  {
    icon: Cloud,
    title: "Cloud Intelligence",
    description: "Scalable infrastructure with AI integration",
    angle: 216,
    color: "secondary",
  },
  {
    icon: Settings,
    title: "Enterprise Solutions",
    description: "Custom systems for complex challenges",
    angle: 288,
    color: "primary",
  },
];

const TechEcosystem = () => {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold">
            Tech <span className="gradient-neural-text">Ecosystem</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Interconnected intelligence powering the future of technology
          </p>
        </motion.div>

        {/* Radial node map */}
        <div className="relative w-full max-w-4xl mx-auto aspect-square flex items-center justify-center">
          {/* Central core */}
          <motion.div
            className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center z-10"
            style={{ boxShadow: "var(--shadow-orb)" }}
            animate={{
              scale: [1, 1.1, 1],
              rotate: 360,
            }}
            transition={{
              scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            }}
          >
            <span className="text-2xl font-bold">NETRA</span>
          </motion.div>

          {/* Connection lines */}
          {nodes.map((node, i) => (
            <motion.div
              key={`line-${i}`}
              className="absolute top-1/2 left-1/2 origin-left"
              style={{
                width: "40%",
                height: "2px",
                rotate: `${node.angle}deg`,
              }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              <motion.div
                className={`w-full h-full bg-gradient-to-r from-${node.color} to-transparent`}
                animate={{
                  opacity: activeNode === i ? 1 : 0.3,
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Pulse animation along line */}
              <motion.div
                className={`absolute top-0 left-0 w-4 h-4 -mt-1.5 rounded-full bg-${node.color}`}
                animate={{
                  left: ["0%", "100%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: "linear",
                }}
                style={{ boxShadow: node.color === "primary" ? "var(--glow-primary)" : "var(--glow-secondary)" }}
              />
            </motion.div>
          ))}

          {/* Nodes */}
          {nodes.map((node, i) => {
            const radius = 40; // percentage
            const x = Math.cos((node.angle * Math.PI) / 180) * radius;
            const y = Math.sin((node.angle * Math.PI) / 180) * radius;

            return (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `calc(50% + ${x}%)`,
                  top: `calc(50% + ${y}%)`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                onHoverStart={() => setActiveNode(i)}
                onHoverEnd={() => setActiveNode(null)}
              >
                <motion.div
                  className={`relative w-24 h-24 -ml-12 -mt-12 cursor-pointer group`}
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-full bg-${node.color} blur-xl opacity-50 group-hover:opacity-100 transition-opacity`} />
                  
                  {/* Node circle */}
                  <div className={`relative w-full h-full rounded-full bg-card/80 backdrop-blur-sm border-2 border-${node.color} flex items-center justify-center`}>
                    <node.icon className={`w-10 h-10 text-${node.color}`} />
                  </div>

                  {/* Info popup */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: activeNode === i ? 1 : 0,
                      y: activeNode === i ? 0 : 10,
                    }}
                    className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 rounded-xl bg-card/90 backdrop-blur-md border border-primary/20 pointer-events-none"
                  >
                    <h3 className="font-semibold mb-1 gradient-text">{node.title}</h3>
                    <p className="text-sm text-muted-foreground">{node.description}</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechEcosystem;
