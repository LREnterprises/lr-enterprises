import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Target,
  Eye,
  Gem,
  TrendingUp,
  Handshake,
  ShieldCheck,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary py-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1581600140682-d4e68c8cde32?fm=jpg&q=60&w=3000&auto=format&fit=crop')] opacity-10 mix-blend-overlay"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display text-white mb-6"
          >
            LR Enterprises
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gold text-lg md:text-xl font-light"
          >
            From Indian Soil to Global Tables
          </motion.p>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[460px] md:h-[540px] lg:h-[620px]"
          >
            <img
              src="https://t4.ftcdn.net/jpg/02/80/69/39/360_F_280693979_JH3iGNQHV9yn2GzeZl3mZrIiEHp1dPAn.jpg"
              alt="Indian agriculture"
              className="rounded-3xl shadow-xl object-cover w-full h-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">
              Our Story
            </h2>

            <h3 className="text-3xl md:text-4xl font-display text-primary mb-6">
              Bridging Indian Agriculture with Global Markets
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Every journey begins with a purpose, and ours started with a deep
              connection to the land and the farmers who cultivate it. Growing
              up around agriculture allowed us to understand the dedication and
              effort farmers invest in producing every grain of rice, every
              block of jaggery, and every fruit harvested from Indian soil.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-4">
              We realized that many high-quality agricultural products never
              reach the global markets where they truly belong. This realization
              became the foundation of LR Enterprises — a company dedicated to
              creating a reliable bridge between India's agricultural excellence
              and international demand.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Today we export premium Indian products such as jaggery, rice,
              bananas, coconuts, spices, and other agricultural commodities.
              Working closely with trusted farmers and suppliers ensures that
              every product reflects the purity, authenticity, and richness of
              Indian agriculture.
            </p>

            <Link
              href="/products"
              className="inline-flex items-center justify-center bg-primary text-white px-6 py-3 rounded-xl shadow hover:bg-primary/90 transition"
            >
              Discover Our Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-xl border border-border relative overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-primary"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full"></div>

              <Target className="w-12 h-12 text-primary mb-6" />

              <h2 className="text-4xl md:text-5xl font-display text-primary mb-4">
                Our Mission
              </h2>

              <p className="text-muted-foreground leading-relaxed">
                To consistently supply premium export-quality agricultural
                products to global markets while empowering farmers, maintaining
                strict quality standards, and building long-term partnerships
                based on trust and transparency.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-deep text-white p-10 rounded-3xl shadow-xl relative overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:bg-[#031d4e]"
            >
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gold/10 rounded-tl-full"></div>

              <Eye className="w-12 h-12 text-gold mb-6" />

              <h2 className="text-4xl md:text-5xl font-display text-gold mb-8">
                Our Vision
              </h2>

              <p className="text-gray-300 leading-relaxed">
                To become a globally trusted export partner representing the
                richness of Indian agriculture while setting benchmarks for
                quality, transparency, and reliability in international trade.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gold font-bold tracking-widest uppercase text-sm mb-2">
              Our Strengths
            </h2>

            <h3 className="text-3xl md:text-4xl font-display text-primary">
              Why Choose LR Enterprises
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Uncompromising Quality",
                desc: "Every product undergoes strict quality inspections before export.",
              },
              {
                icon: Handshake,
                title: "Trusted Sourcing",
                desc: "Direct relationships with farmers and reliable suppliers.",
              },
              {
                icon: TrendingUp,
                title: "Competitive Pricing",
                desc: "Efficient sourcing and logistics provide better value.",
              },
              {
                icon: Gem,
                title: "Reliable Delivery",
                desc: "Strong logistics coordination ensuring timely shipments.",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 transform rotate-3 hover:rotate-0 transition">
                  <feature.icon className="w-8 h-8" />
                </div>

                <h4 className="text-xl font-display text-primary mb-3">
                  {feature.title}
                </h4>

                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
