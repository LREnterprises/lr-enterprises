import { motion } from "framer-motion";
import { MapPin, Globe2 } from "lucide-react";

export default function Markets() {
  const regions = [
    { name: "Middle East", countries: "UAE, Saudi Arabia, Qatar, Oman" },
    { name: "Europe", countries: "UK, Germany, France, Netherlands" },
    { name: "Asia Pacific", countries: "Singapore, Malaysia, Japan, Australia" },
    { name: "North America", countries: "USA, Canada" }
  ];

  return (
    <div className="min-h-screen bg-background py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Background Globe decorative element */}
        <div className="absolute right-0 top-0 opacity-[0.03] text-primary pointer-events-none transform translate-x-1/3 -translate-y-1/4">
          <Globe2 className="w-[800px] h-[800px]" />
        </div>

        <div className="relative z-10 mb-16 max-w-3xl">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-2 text-sm">Global Footprint</h2>
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-display text-primary mb-6"
          >
            Targeting <br/>International Markets
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg leading-relaxed"
          >
            LR Enterprises is dedicated to taking the finest Indian produce to the world. We have established robust supply chains and trade relationships across key global markets, ensuring seamless delivery across borders.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {regions.map((region, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border-l-4 border-gold shadow-lg shadow-black/5 hover:shadow-xl transition-shadow flex items-start gap-6 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-gold transition-colors duration-300">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-display text-primary mb-2">{region.name}</h3>
                <p className="text-muted-foreground">{region.countries}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* abstract map image */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-primary/40 mix-blend-multiply z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2800&auto=format&fit=crop" 
            alt="Global connectivity" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <h3 className="text-white text-3xl md:text-5xl font-display font-bold drop-shadow-lg text-center px-4">
              Connecting Continents <br/> Through Quality
            </h3>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
