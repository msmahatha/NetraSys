import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Terminal } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

const ContactTerminal = () => {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Transmission Failed",
        description: "Please complete all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await api.contact.submit(formData);
      
      if (response.success) {
        toast({
          title: "Message Transmitted",
          description: response.message || "Your message has been received. We'll respond within 24 hours.",
        });
        
        setFormData({ name: "", email: "", company: "", message: "" });
      } else {
        throw new Error(response.error || "Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Transmission Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold">
            Initiate <span className="gradient-neural-text">Contact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Begin transmission to Netrasys intelligence network
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Terminal window */}
            <div className="bg-card/50 backdrop-blur-md border border-primary/20 rounded-2xl overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-6 py-4 border-b border-primary/20 bg-card/80">
                <Terminal className="w-5 h-5 text-primary" />
                <span className="text-sm font-mono text-muted-foreground">
                  netrasys://contact/protocol
                </span>
                <div className="ml-auto flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary/50" />
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                </div>
              </div>

              {/* Terminal content */}
              <div className="p-8 space-y-6 font-mono">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {/* Name input */}
                  <div className="space-y-2">
                    <label className="text-sm text-primary flex items-center gap-2">
                      <span className="text-secondary">$</span> IDENTITY_NAME
                      <span className="text-destructive">*</span>
                    </label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Enter your designation..."
                      className={`bg-background/50 border-primary/20 focus:border-primary font-mono transition-all ${
                        focusedField === 'name' ? 'glow-primary' : ''
                      }`}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  {/* Email input */}
                  <div className="space-y-2">
                    <label className="text-sm text-primary flex items-center gap-2">
                      <span className="text-secondary">$</span> COMM_CHANNEL
                      <span className="text-destructive">*</span>
                    </label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="your@network.address"
                      className={`bg-background/50 border-primary/20 focus:border-primary font-mono transition-all ${
                        focusedField === 'email' ? 'glow-primary' : ''
                      }`}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  {/* Company input */}
                  <div className="space-y-2">
                    <label className="text-sm text-primary flex items-center gap-2">
                      <span className="text-secondary">$</span> ORGANIZATION_ID
                    </label>
                    <Input
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Your entity name..."
                      className={`bg-background/50 border-primary/20 focus:border-primary font-mono transition-all ${
                        focusedField === 'company' ? 'glow-primary' : ''
                      }`}
                      onFocus={() => setFocusedField('company')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  {/* Message input */}
                  <div className="space-y-2">
                    <label className="text-sm text-primary flex items-center gap-2">
                      <span className="text-secondary">$</span> MESSAGE_PAYLOAD
                      <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                      required
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Transmit your query..."
                      rows={6}
                      className={`bg-background/50 border-primary/20 focus:border-primary resize-none font-mono transition-all ${
                        focusedField === 'message' ? 'glow-primary' : ''
                      }`}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>

                  {/* Submit button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 glow-primary transition-glow group font-mono text-base py-6 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="text-secondary mr-2">{'>'}</span>
                    {isSubmitting ? "TRANSMITTING..." : "TRANSMIT_MESSAGE"}
                    <Send className={`ml-2 w-5 h-5 transition-transform ${isSubmitting ? 'animate-pulse' : 'group-hover:translate-x-1'}`} />
                  </Button>
                </form>

                {/* Terminal output simulation */}
                <div className="pt-6 border-t border-primary/20 space-y-2 text-xs text-muted-foreground">
                  <p>
                    <span className="text-secondary">{'>'}</span> System Status: <span className="text-primary">ACTIVE</span>
                  </p>
                  <p>
                    <span className="text-secondary">{'>'}</span> AI Response Time: <span className="text-primary">{'<'} 1ms</span>
                  </p>
                  <p>
                    <span className="text-secondary">{'>'}</span> Encryption: <span className="text-primary">QUANTUM-SECURE</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Glowing edges */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-2xl blur-xl -z-10 opacity-50" />
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid md:grid-cols-3 gap-6 mt-12"
          >
            {[
              { label: "NEURAL_NET", value: "contact@netrasys.ai" },
              { label: "VOICE_LINK", value: "+1 (555) 123-4567" },
              { label: "NODE_LOCATION", value: "Silicon Valley, CA" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-card/30 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all group"
              >
                <p className="text-xs text-primary font-mono mb-2">{item.label}</p>
                <p className="text-sm text-foreground group-hover:gradient-text transition-all">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactTerminal;
