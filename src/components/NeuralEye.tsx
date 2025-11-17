import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const NeuralEye = () => {
  const eyeRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (eyeRef.current) {
        const rect = eyeRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const angleX = (e.clientX - centerX) / 30;
        const angleY = (e.clientY - centerY) / 30;
        
        setMousePosition({ x: angleX, y: angleY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={eyeRef} className="relative w-64 h-64 mx-auto">
      {/* Outer orbital rings */}
      <motion.div
        className="absolute inset-0 rounded-full border border-primary/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute top-0 left-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full bg-primary glow-primary" />
      </motion.div>
      
      <motion.div
        className="absolute inset-4 rounded-full border border-secondary/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute bottom-0 right-1/2 w-2 h-2 -mr-1 -mb-1 rounded-full bg-secondary glow-secondary" />
      </motion.div>

      {/* Central eye */}
      <motion.div
        className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm flex items-center justify-center"
        style={{ boxShadow: "var(--shadow-orb)" }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Pupil */}
        <motion.div
          className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary relative overflow-hidden"
          style={{
            boxShadow: "0 0 40px hsl(270 100% 50% / 0.8), inset 0 0 20px hsl(187 100% 50% / 0.6)",
          }}
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
        >
          {/* Inner reflection */}
          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/40 blur-sm" />
          
          {/* Scanning line */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-transparent"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </motion.div>

      {/* Neural connections */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2 w-1 h-16 origin-bottom"
          style={{
            rotate: `${i * 60}deg`,
            marginLeft: "-0.125rem",
          }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scaleY: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        >
          <div className="w-full h-full bg-gradient-to-t from-primary/60 to-transparent" />
        </motion.div>
      ))}
    </div>
  );
};

export default NeuralEye;
