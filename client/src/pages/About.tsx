import { motion } from "framer-motion";
import { Target, Eye, Gem, TrendingUp, Handshake, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      
      {/* Header */}
      <div className="bg-primary py-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2874&auto=format&fit=crop')] opacity-10 mix-blend-overlay object-cover" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display text-white mb-6"
          >
            About LR Enterprises
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gold text-lg md:text-xl font-light"
          >
            Excellence rooted in tradition, delivered globally.
          </motion.p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-xl shadow-black/5 border border-border relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full -z-0"></div>
              <Target className="w-12 h-12 text-primary mb-6 relative z-10" />
              <h2 className="text-3xl font-display text-primary mb-4 relative z-10">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                To consistently supply premium, export-quality agricultural products to the global market while empowering local farmers, promoting sustainable practices, and building long-lasting partnerships based on trust and integrity.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-deep p-10 rounded-3xl shadow-xl shadow-black/10 relative overflow-hidden text-white"
            >
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gold/10 rounded-tl-full -z-0"></div>
              <Eye className="w-12 h-12 text-gold mb-6 relative z-10" />
              <h2 className="text-3xl font-display text-white mb-4 relative z-10">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed relative z-10">
                To be recognized globally as the most reliable and quality-focused export partner from India, setting industry benchmarks for excellence, transparency, and operational efficiency in the international agro-trade sector.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gold font-bold tracking-widest uppercase mb-2 text-sm">Our Strengths</h2>
            <h3 className="text-3xl md:text-4xl font-display text-primary">Why Choose Us</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Uncompromising Quality",
                desc: "Every product undergoes multi-stage inspections before packing."
              },
              {
                icon: Handshake,
                title: "Trusted Sourcing",
                desc: "Direct procurement networks ensuring authenticity and freshness."
              },
              {
                icon: TrendingUp,
                title: "Competitive Pricing",
                desc: "Optimized supply chains allow us to offer unparalleled value."
              },
              {
                icon: Gem,
                title: "Timely Delivery",
                desc: "Robust logistics network guaranteeing prompt global shipments."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-display text-primary mb-3">{feature.title}</h4>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
