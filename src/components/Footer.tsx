import { Linkedin, Twitter, Github, Mail } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  // Generate more buildings to fill entire width
  const generateBuildings = () => {
    const buildings = [];
    const buildingCount = 30; // More buildings for full width coverage
    for (let i = 0; i < buildingCount; i++) {
      buildings.push({
        height: 80 + Math.random() * 120, // Random heights between 80-200
        width: 40 + Math.random() * 40, // Random widths between 40-80
        windows: Math.floor(6 + Math.random() * 8), // 6-14 windows
        delay: i * 0.03, // Staggered animation
      });
    }
    return buildings;
  };

  const buildings = generateBuildings();

  return (
    <footer className="relative border-t border-primary/10 mt-24 overflow-hidden">
      {/* Night Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0a0118] to-[#050008]">
        {/* Stars */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Moon */}
        <motion.div
          className="absolute top-8 right-10 w-16 h-16 rounded-full bg-gradient-to-br from-slate-200 to-slate-400 shadow-[0_0_60px_rgba(255,255,255,0.3)]"
          animate={{
            boxShadow: [
              "0 0 60px rgba(255,255,255,0.3)",
              "0 0 80px rgba(255,255,255,0.4)",
              "0 0 60px rgba(255,255,255,0.3)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      {/* City Skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-64 flex items-end justify-between gap-0 px-0">
        {buildings.map((building, index) => (
          <motion.div
            key={index}
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: building.delay, duration: 0.8 }}
            className="relative"
            style={{ width: building.width, height: building.height }}
          >
            {/* Building */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 border-t border-x border-primary/20">
              {/* Windows Grid */}
              <div className="grid grid-cols-3 gap-1 p-2 h-full">
                {[...Array(building.windows)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="bg-yellow-300/80 rounded-[1px]"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>
            </div>
            
            {/* Building Top Lights */}
            {index % 3 === 0 && (
              <motion.div
                className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2"
                animate={{
                  boxShadow: [
                    "0 0 10px 2px rgba(139, 0, 255, 0.5)",
                    "0 0 20px 4px rgba(139, 0, 255, 0.8)",
                    "0 0 10px 2px rgba(139, 0, 255, 0.5)",
                  ],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="w-full h-full bg-primary rounded-full" />
              </motion.div>
            )}
            
            {/* Antenna on tallest buildings */}
            {building.height > 150 && (
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-px h-6 bg-gradient-to-t from-slate-600 to-transparent">
                <motion.div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container px-4 md:px-6 pt-32 pb-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4 backdrop-blur-md bg-black/30 p-6 rounded-lg border border-white/10">
            <h3 className="text-2xl font-bold gradient-text">NETRASYS</h3>
            <p className="text-sm text-muted-foreground">
              Shaping the future with intelligent systems
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                <Linkedin className="w-4 h-4 text-primary" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                <Twitter className="w-4 h-4 text-primary" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                <Github className="w-4 h-4 text-primary" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                <Mail className="w-4 h-4 text-primary" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div className="backdrop-blur-md bg-black/30 p-6 rounded-lg border border-white/10">
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">AI & Machine Learning</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Automation</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Computer Vision</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Cloud Services</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="backdrop-blur-md bg-black/30 p-6 rounded-lg border border-white/10">
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Press</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="backdrop-blur-md bg-black/30 p-6 rounded-lg border border-white/10">
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              <li><a href="/admin/login" className="hover:text-primary transition-colors flex items-center gap-1">
                Admin Portal
              </a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/20 text-center text-sm text-muted-foreground backdrop-blur-md bg-black/30 p-4 rounded-lg border border-white/10">
          <p>© {new Date().getFullYear()} NETRASYS. All rights reserved. Built with cutting-edge technology.</p>
        </div>
      </div>

      {/* Ground Level Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </footer>
  );
};

export default Footer;
