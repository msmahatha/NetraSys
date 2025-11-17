import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu } from "lucide-react";
import NeuralEye from "./NeuralEye";

const HeroFuture = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient opacity-60" />
      
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-12">
          {/* Neural Eye */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <NeuralEye />
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card/30 backdrop-blur-md border border-primary/20 glow-neural"
          >
            <Cpu className="w-5 h-5 text-primary animate-pulse-glow" />
            <span className="text-sm font-medium tracking-wider">WHERE VISION MEETS INTELLIGENCE</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold max-w-6xl leading-[0.9] tracking-tight"
          >
            Intelligence{" "}
            <span className="gradient-neural-text block mt-4">Evolved</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl font-light tracking-wide"
          >
            Netrasys builds systems that can <span className="text-primary">see</span>,{" "}
            <span className="text-secondary">learn</span>, and{" "}
            <span className="gradient-text">adapt</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 pt-8"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 glow-primary transition-glow group text-lg px-8 py-6 rounded-full"
            >
              Initiate Contact Protocol
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/30 hover:border-primary bg-card/20 backdrop-blur-sm hover:glow-primary transition-glow text-lg px-8 py-6 rounded-full"
            >
              Explore Intelligence
            </Button>
          </motion.div>

          {/* Holographic stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="grid grid-cols-3 gap-12 pt-16 max-w-4xl w-full"
          >
            {[
              { value: "∞", label: "Neural Pathways" },
              { value: "99.9%", label: "Precision Rate" },
              { value: "24/7", label: "Active Learning" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="relative group"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative space-y-3 p-6 rounded-2xl border border-primary/20 bg-card/20 backdrop-blur-sm">
                  <div className="text-5xl md:text-6xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground tracking-wider uppercase">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scanning line effect */}
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
        animate={{ y: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default HeroFuture;
