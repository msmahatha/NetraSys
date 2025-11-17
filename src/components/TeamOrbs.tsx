import { motion } from "framer-motion";
import { useState } from "react";

const teamMembers = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief AI Architect",
    fact: "Published 47 papers on neural evolution",
    color: "primary",
  },
  {
    name: "Marcus Rodriguez",
    role: "Quantum Systems Lead",
    fact: "Former MIT quantum computing researcher",
    color: "secondary",
  },
  {
    name: "Aisha Patel",
    role: "Robotics Director",
    fact: "Built autonomous systems for Mars missions",
    color: "primary",
  },
  {
    name: "Yuki Tanaka",
    role: "Vision Intelligence",
    fact: "Pioneer in bio-inspired computer vision",
    color: "secondary",
  },
  {
    name: "Elena Volkov",
    role: "Neural Interface",
    fact: "Developed first thought-controlled AI system",
    color: "primary",
  },
];

const TeamOrbs = () => {
  const [activeOrb, setActiveOrb] = useState<number | null>(null);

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
            The <span className="gradient-neural-text">Architects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Minds shaping the future of intelligent systems
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              className="relative aspect-square"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onHoverStart={() => setActiveOrb(i)}
              onHoverEnd={() => setActiveOrb(null)}
            >
              {/* Orbital ring */}
              <motion.div
                className={`absolute inset-0 rounded-full border-2 border-${member.color}/30`}
                animate={{
                  rotate: activeOrb === i ? 360 : 0,
                  scale: activeOrb === i ? 1.1 : 1,
                }}
                transition={{ duration: 2 }}
              >
                <motion.div
                  className={`absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-${member.color}`}
                  animate={{ rotate: activeOrb === i ? -360 : 0 }}
                  transition={{ duration: 2 }}
                />
              </motion.div>

              {/* Central orb */}
              <motion.div
                className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm cursor-pointer overflow-hidden group"
                style={{ boxShadow: "var(--shadow-orb)" }}
                whileHover={{ scale: 1.05 }}
                animate={{
                  boxShadow: activeOrb === i 
                    ? "0 0 80px hsl(270 100% 50% / 0.8), inset 0 0 40px hsl(187 100% 50% / 0.5)"
                    : "0 0 40px hsl(270 100% 50% / 0.3), inset 0 0 20px hsl(187 100% 50% / 0.2)",
                }}
              >
                {/* Initial display */}
                <div className={`w-full h-full flex items-center justify-center text-4xl font-bold gradient-text transition-opacity ${activeOrb === i ? 'opacity-0' : 'opacity-100'}`}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>

                {/* Hover info */}
                <motion.div
                  className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeOrb === i ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-semibold text-sm mb-1">{member.name}</h3>
                  <p className={`text-xs text-${member.color} mb-2`}>{member.role}</p>
                  <p className="text-xs text-muted-foreground">{member.fact}</p>
                </motion.div>

                {/* Scanning effect */}
                {activeOrb === i && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent"
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamOrbs;
