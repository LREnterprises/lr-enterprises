import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Globe, Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* landing page hero scenic agriculture export spices field */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-transparent z-10" />
          <img
            src="https://69b7adacbdbe5c72b0baf979.imgix.net/ChatGPT%20Image%20Mar%2017,%202026,%2012_53_48%20PM.png?fit=fill&auto=format"
            alt="Agricultural Field"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight tracking-tight drop-shadow-lg">
              <span className="block font-semibold text-white">
                Bridging Indian Agriculture
              </span>
              <span className="block font-semibold italic text-gold">
                with Global Markets
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
              Every journey starts with a seed. We deliver premium Indian
              agricultural exports with trust, transparency, and global
              standards.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/products"
                className="w-full sm:w-auto px-8 py-4 bg-gold text-primary font-semibold rounded-full hover:bg-[#e0c476] hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-gold/20 flex items-center justify-center gap-2 group"
              >
                Discover Our Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white backdrop-blur-sm font-semibold rounded-full hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 border border-white/30"
              >
                Learn About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Features */}
      <section className="py-20 bg-background relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-xl shadow-black/5 border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-gold transition-colors duration-300">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display text-primary mb-3">
                Premium Quality
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Rigorous quality control processes ensuring only the finest
                products meet international export standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-primary p-8 rounded-2xl shadow-xl shadow-primary/20 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-white/10 text-gold rounded-full flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-primary transition-colors duration-300">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display text-white mb-3">
                Global Reach
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Establishing strong supply chains and delivering excellence to
                clients across multiple continents.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-xl shadow-black/5 border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-gold transition-colors duration-300">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display text-primary mb-3">
                Authentic Sourcing
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Direct partnerships with trusted local farmers ensuring
                traceability and sustainable practices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="absolute -inset-4 bg-gold/20 rounded-[2.5rem] transform rotate-3 z-0"></div>
              {/* export shipping port logistics containers */}
              <img
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2940&auto=format&fit=crop"
                alt="Logistics and Export"
                className="relative z-10 w-full rounded-3xl shadow-2xl object-cover h-[500px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <h2 className="text-sm font-bold tracking-widest text-gold uppercase mb-2">
                About Us
              </h2>
              <h3 className="text-3xl md:text-4xl font-display text-primary mb-6 leading-tight">
                Your Trusted Partner in <br /> Agricultural Export
              </h3>
              <p className="text-muted-foreground mb-6 text-lg font-light leading-relaxed">
                Located in the heart of Mysuru, LR Enterprises was founded with
                a singular vision: to bring the rich, authentic flavors and
                unparalleled quality of Indian agricultural produce to the
                global market.
              </p>
              <p className="text-muted-foreground mb-10 leading-relaxed">
                We bridge the gap between dedicated local farmers and
                international buyers, ensuring that every shipment meets
                stringent quality controls, timely delivery, and complete
                transparency.
              </p>

              <div className="flex justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full font-medium transition-all duration-300"
                >
                  Discover Our Products
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
