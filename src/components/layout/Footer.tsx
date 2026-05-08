import { Link } from "react-router-dom";
import { Flame, Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-20 pb-10 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-red/5 rounded-full blur-3xl -mb-48 -mr-48" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-1 mb-6 group">
              <span className="text-3xl font-display font-extrabold tracking-tighter text-white">
                POSHIMA
              </span>
              <Flame className="w-6 h-6 text-secondary-gold transition-transform group-hover:scale-110" />
            </Link>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-8 pr-4">
              Premium fast food crafted with passion. We redefine the dining experience with bold flavors and uncompromising quality.
            </p>
            <div className="flex bg-gray-50/5 p-4 rounded-2xl items-center gap-4">
               <div className="flex gap-4">
                  <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                    <Facebook className="w-5 h-5 text-gray-300" />
                  </a>
                  <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                    <Instagram className="w-5 h-5 text-gray-300" />
                  </a>
                  <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                    <Twitter className="w-5 h-5 text-gray-300" />
                  </a>
               </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-secondary-gold">Quick Links</h4>
            <div className="flex flex-col gap-4">
              {["Home", "Menu", "Offers", "About", "Contact", "Privacy Policy"].map((link) => (
                <Link
                  key={link}
                  to={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-")}`}
                  className="text-gray-400 hover:text-white transition-colors text-sm font-medium w-fit"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-secondary-gold">Visit Us</h4>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary-red shrink-0" />
                <span className="text-gray-400 text-sm font-light leading-relaxed">
                  123 Flavor Street, Food District, <br /> FC 12345, New York
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-primary-red shrink-0" />
                <span className="text-gray-400 text-sm font-light">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary-red shrink-0" />
                <span className="text-gray-400 text-sm font-light">info@poshima.com</span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-secondary-gold">Business Hours</h4>
            <div className="flex flex-col gap-3">
              {[
                { day: "Mon - Thu", time: "10:00 AM - 11:00 PM" },
                { day: "Fri - Sat", time: "10:00 AM - 12:00 AM" },
                { day: "Sunday", time: "9:00 AM - 11:00 PM" }
              ].map((h, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-medium">{h.day}</span>
                  <span className="text-white font-bold">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-xs font-medium">
            © 2024 Poshima Fast Food. All rights reserved.
          </p>
          <div className="flex items-center gap-4 opacity-30 grayscale pointer-events-none">
             <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6" />
             <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6" />
             <img src="https://img.icons8.com/color/48/paypal.png" alt="Paypal" className="h-6" />
             <img src="https://img.icons8.com/color/48/apple-pay.png" alt="Apple Pay" className="h-6" />
          </div>
        </div>
      </div>

      {/* Back to top mini button could go here or floating */}
    </footer>
  );
}
