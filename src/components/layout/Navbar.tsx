import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Search, Menu, X, Flame } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCartStore } from "../../store/cartStore";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const cartItemsCount = useCartStore((state) => state.items.length);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Offers", path: "/offers" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isHomePage = location.pathname === "/";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || !isHomePage
          ? "bg-white border-b border-slate-200 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 group">
          <span
            className={`text-xl md:text-2xl font-bold tracking-tight ${
              isScrolled || !isHomePage ? "text-slate-900" : "text-white"
            }`}
          >
            POSHIMA
          </span>
          <Flame
            className={`w-5 h-5 transition-transform group-hover:scale-110 ${
              isScrolled || !isHomePage ? "text-primary-red" : "text-indigo-400"
            }`}
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link text-sm uppercase tracking-widest ${
                isScrolled || !isHomePage ? "text-dark" : "text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          <button
            className={`p-2 transition-colors ${
              isScrolled || !isHomePage ? "text-dark hover:text-primary-red" : "text-white hover:text-secondary-gold"
            }`}
          >
            <Search className="w-5 h-5" />
          </button>
          
          <Link to="/order" className="relative p-2 group">
            <ShoppingCart
              className={`w-6 h-6 transition-colors ${
                isScrolled || !isHomePage ? "text-dark group-hover:text-primary-red" : "text-white group-hover:text-secondary-gold"
              }`}
            />
            {cartItemsCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 bg-primary-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white"
              >
                {cartItemsCount}
              </motion.span>
            )}
          </Link>

          <Link
            to="/menu"
            className={`hidden md:block px-6 py-2 rounded-full font-semibold transition-all shadow-md active:scale-95 ${
              isScrolled || !isHomePage
                ? "bg-primary-red text-white hover:bg-primary-red-hover shadow-glow-red"
                : "bg-secondary-gold text-dark hover:bg-secondary-gold-light shadow-glow-gold"
            }`}
          >
            Order Now
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className={`lg:hidden p-2 ${
              isScrolled || !isHomePage ? "text-dark" : "text-white"
            }`}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-[280px] bg-white z-[70] shadow-2xl p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-2xl font-display font-extrabold text-dark tracking-tighter">
                  POSHIMA
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-dark"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-xl font-medium block border-b pb-2 ${
                        location.pathname === link.path ? "text-primary-red border-primary-red" : "text-dark border-gray-100"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto">
                <Link
                  to="/menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-4 bg-primary-red text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg"
                >
                  Order Now <ShoppingCart className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
