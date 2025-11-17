import { Card } from "@/components/ui/card";
import { Linkedin, Github } from "lucide-react";

const team = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief AI Scientist",
    bio: "PhD in Machine Learning, 15+ years pioneering neural network research",
    initials: "SC"
  },
  {
    name: "Marcus Rodriguez",
    role: "Head of Engineering",
    bio: "Former Google Senior Engineer, specializing in scalable systems",
    initials: "MR"
  },
  {
    name: "Aisha Patel",
    role: "Director of Innovation",
    bio: "Leading edge research in computer vision and robotics",
    initials: "AP"
  },
  {
    name: "James Wu",
    role: "VP of Solutions",
    bio: "Enterprise architecture expert with 20+ Fortune 500 clients",
    initials: "JW"
  }
];

const Team = () => {
  return (
    <section className="py-24 relative">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            The Brains Behind <span className="gradient-text">NETRASYS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A world-class team of researchers, engineers, and innovators
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card
              key={index}
              className="group bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:glow-primary overflow-hidden"
            >
              <div className="p-6 space-y-4">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold group-hover:scale-110 transition-transform">
                    {member.initials}
                  </div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></div>
                </div>

                {/* Info */}
                <div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>

                {/* Social links */}
                <div className="flex gap-3 pt-2">
                  <button className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                    <Linkedin className="w-4 h-4 text-primary" />
                  </button>
                  <button className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
                    <Github className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
