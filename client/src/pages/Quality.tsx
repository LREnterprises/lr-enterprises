import { motion } from "framer-motion";
import { ShieldCheck, Search, FileBadge, Sprout } from "lucide-react";

export default function Quality() {
  const steps = [
    {
      title: "Farm Level Inspection",
      desc: "Our quality journey begins at the source. We inspect farms for sustainable practices and raw crop quality before procurement.",
      icon: Sprout
    },
    {
      title: "Processing & Sorting",
      desc: "State-of-the-art machinery and skilled labor sort the produce, ensuring uniformity in size, color, and texture.",
      icon: Search
    },
    {
      title: "Laboratory Testing",
      desc: "Samples are rigorously tested in certified labs to ensure zero chemical residues and adherence to international health standards.",
      icon: FileBadge
    },
    {
      title: "Pre-Shipment Audit",
      desc: "Final checks are conducted during packaging and loading to guarantee the product reaches you in perfect condition.",
      icon: ShieldCheck
    }
  ];

  return (
    <div className="bg-background min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display text-primary mb-6"
          >
            Quality Assurance
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            We don't compromise on quality. Our stringent quality control parameters meet and exceed international export standards, ensuring you receive nothing but the best.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary/10 via-gold to-primary/10 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-border hover:border-gold/50 transition-colors duration-300 flex flex-col items-center text-center relative group"
              >
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-deep text-gold rounded-full flex items-center justify-center font-display text-xl font-bold shadow-md z-20 group-hover:scale-110 transition-transform">
                  {idx + 1}
                </div>
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-6 text-white group-hover:bg-gold transition-colors duration-300 shadow-inner">
                  <step.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-display text-primary mb-4">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 bg-deep rounded-3xl p-10 lg:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=2800&auto=format&fit=crop')] opacity-10 object-cover mix-blend-overlay" />
          <div className="relative z-10">
            <h2 className="text-3xl font-display text-white mb-6">Certified Excellence</h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg mb-8">
              We operate under strict compliance with agricultural export boards and international food safety regulations.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['FSSAI Certified', 'ISO 9001:2015', 'APEDA Registered', 'Export Compliant'].map(cert => (
                <div key={cert} className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-gold font-semibold border border-white/20">
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
