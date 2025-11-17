import { Target, Lightbulb, Award } from "lucide-react";

const About = () => {
  return (
    <section className="py-24 relative">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Building Tomorrow's <span className="gradient-text">Technology</span> Today
            </h2>
            <p className="text-lg text-muted-foreground">
              NETRASYS is a pioneering technology company specializing in artificial intelligence, 
              machine learning, and intelligent automation systems. We transform complex challenges 
              into elegant solutions that drive real business value.
            </p>
            <p className="text-lg text-muted-foreground">
              Our team of world-class engineers and researchers work at the intersection of 
              innovation and practicality, delivering enterprise-grade solutions that scale 
              from startups to Fortune 500 companies.
            </p>
          </div>

          {/* Right content - Feature cards */}
          <div className="grid gap-6">
            <div className="flex gap-4 p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/20 hover:glow-primary transition-glow">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Target className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  Democratize access to cutting-edge AI and automation technologies, 
                  enabling businesses of all sizes to harness the power of intelligent systems.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-secondary/20 hover:glow-secondary transition-glow">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <Lightbulb className="w-6 h-6 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Innovation First</h3>
                <p className="text-muted-foreground">
                  We stay ahead of the curve, constantly researching and implementing 
                  the latest breakthroughs in AI, ML, and automation technologies.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/20 hover:glow-primary transition-glow">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Award className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Trusted Partner</h3>
                <p className="text-muted-foreground">
                  Building long-term relationships through transparency, reliability, 
                  and exceptional results that exceed expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
