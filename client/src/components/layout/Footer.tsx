import { Link } from "wouter";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import logo from "@assets/LR_1773216764709.jpeg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep text-white pt-16 pb-8 border-t-[6px] border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-1">
            <div className="bg-white p-3 rounded-xl inline-block mb-6 shadow-lg shadow-black/20">
              <img src={logo} alt="LR Enterprises" className="h-16 w-auto object-contain" />
            </div>
            <h3 className="font-display text-2xl text-white mb-4">LR Enterprises</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              From Indian Soil to Global Tables. Delivering premium quality agricultural products with integrity, reliability, and excellence to markets worldwide.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-gold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-gold">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Our Products", href: "/products" },
                { name: "Quality Assurance", href: "/quality" },
                { name: "Global Markets", href: "/markets" }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-white hover:translate-x-1 inline-flex items-center gap-2 transition-all duration-200 text-sm"
                  >
                    <ArrowRight className="w-3 h-3 text-gold" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-gold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-gold">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300 text-sm group">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>Saraswathipuram,<br />Mysuru, Karnataka,<br />India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm group">
                <Phone className="w-5 h-5 text-gold shrink-0 group-hover:scale-110 transition-transform" />
                <span>+91 7676157942</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm group">
                <Mail className="w-5 h-5 text-gold shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:lrenterprisesmysore@gmail.com" className="hover:text-white transition-colors">
                  lrenterprisesmysore@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-gold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-gold">
              Business Hours
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex justify-between border-b border-gray-700/50 pb-2">
                <span>Monday - Friday</span>
                <span className="text-white">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-gray-700/50 pb-2">
                <span>Saturday</span>
                <span className="text-white">9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span className="text-gold">Closed</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/company-profile"
                className="block w-full py-3 px-4 bg-gold/10 text-gold text-center text-sm font-medium rounded-lg border border-gold/30 hover:bg-gold hover:text-primary transition-all duration-300"
              >
                Download Profile
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} LR Enterprises. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="hover:text-gold cursor-pointer transition-colors">Privacy Policy</span>
            <span>|</span>
            <span className="hover:text-gold cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
