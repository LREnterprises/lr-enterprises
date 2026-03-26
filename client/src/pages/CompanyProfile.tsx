import { motion } from "framer-motion";
import { Download, FileText, Building2, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CompanyProfile() {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "Downloading Profile...",
      description: "The company profile PDF is starting to download.",
    });
    // Create download link to PDF in public folder
    const link = document.createElement("a");
    link.href = "/uploads/LR_Enterprises_Profile.pdf"; // Path to your PDF
    link.setAttribute("download", "LR_Enterprises_Profile.pdf");
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display text-primary mb-4"
          >
            Company Profile
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Download our comprehensive company brochure to learn more about our
            history, operations, capacities, and detailed product catalogues.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[2.5rem] shadow-2xl shadow-primary/10 overflow-hidden border border-border flex flex-col md:flex-row"
        >
          {/* Decorative left panel */}
          <div className="w-full md:w-2/5 bg-gold from-primary to-deep p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/20 rounded-full blur-3xl -mr-10 -mt-10" />
            <div className="relative z-10">
              <FileText className="w-16 h-16 text-white mb-6" />
              <h2 className="text-white font-display mb-15 text-3xl">
                LR Enterprises Brochure 2026
              </h2>
              <h4 className="font-semibold">
                Version 2.1 | PDF Format | 4.2 MB
              </h4>
            </div>

            <div className="relative z-10 mt-12 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Corporate Info</h4>
                  <p className="text-xs text-gold-400">
                    Certifications & History
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Export Capacities</h4>
                  <p className="text-xs text-white-400">Metrics & Logistics</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel / CTA */}
          <div className="w-full md:w-3/5 p-10 md:p-16 flex flex-col justify-center items-center text-center">
            <h3 className="text-2xl font-display text-primary mb-6">
              Ready to do business with us?
            </h3>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Get full insights into our product specifications, packaging
              standards, and trade terms by downloading our official profile
              document.
            </p>

            <button
              onClick={handleDownload}
              className="w-full sm:w-auto px-8 py-5 bg-gold text-primary font-bold text-lg rounded-xl hover:bg-[#d4b353] hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <Download className="w-6 h-6" />
              Download Full Profile
            </button>
            <p className="text-xs text-gray-600 mt-6">
              Secure PDF download. No registration required.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
