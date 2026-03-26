import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-bold tracking-widest uppercase mb-2 text-sm"
          >
            Get In Touch
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display text-primary mb-6"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Have an inquiry or looking for a quote? Reach out to our dedicated
            export team using the details below. We guarantee a prompt response.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-10 text-center shadow-xl shadow-black/5 border border-border hover:border-gold hover:-translate-y-2 transition-all duration-300 group"
          >
            <div className="w-20 h-20 mx-auto bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-gold transition-colors duration-300">
              <Phone className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-display text-primary mb-4">Call Us</h3>
            <p className="text-muted-foreground mb-6">Available 24/7(IST)</p>
            <a
              href="tel:+917676157942"
              className="text-xl font-semibold text-primary group-hover:text-gold transition-colors block"
            >
              +91 7676157942
            </a>
          </motion.div>

          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl p-10 text-center shadow-xl shadow-black/5 border border-border hover:border-gold hover:-translate-y-2 transition-all duration-300 group"
          >
            <div className="w-20 h-20 mx-auto bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-gold transition-colors duration-300">
              <Mail className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-display text-primary mb-4">
              Email Us
            </h3>
            <p className="text-muted-foreground mb-6">
              Send us your requirements anytime.
            </p>
            <a
              href="mailto:lrenterprisesmysore@gmail.com"
              className="text-lg font-semibold text-primary hover:text-gold transition-colors block break-all"
            >
              lrenterprisesmysore@gmail.com
            </a>
          </motion.div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl p-10 text-center shadow-xl shadow-black/5 border border-border hover:border-gold hover:-translate-y-2 transition-all duration-300 group"
          >
            <div className="w-20 h-20 mx-auto bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-gold transition-colors duration-300">
              <MapPin className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-display text-primary mb-4">
              Visit Us
            </h3>
            <p className="text-muted-foreground mb-2">LR Enterprises</p>
            <p className="font-medium text-primary block leading-relaxed">
              2762 Railway Gate Road KG Koppal,
              <br />
              Mysuru, Karnataka,
              <br />
              India
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
