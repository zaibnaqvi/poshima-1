import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-dark text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop"
          alt="Atmospheric Restaurant"
          className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
      </div>

      {/* Floating Elements (Decorative) */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block">
        <motion.div
           animate={{ 
             y: [-20, 20], 
             rotate: [0, 5, -5, 0] 
           }}
           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-1/4 right-[10%] w-64 h-64 opacity-60 filter blur-[1px]"
        >
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop" 
            alt="Floating Burger" 
            className="w-full h-full object-contain rounded-full shadow-2xl"
          />
        </motion.div>
        
        <motion.div
           animate={{ 
             y: [20, -20], 
             rotate: [0, -5, 5, 0] 
           }}
           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-1/4 left-[10%] w-48 h-48 opacity-40 filter blur-[2px]"
        >
          <img 
            src="https://images.unsplash.com/photo-1576101226942-3334b978b0c1?q=80&w=800&auto=format&fit=crop" 
            alt="Floating Fries" 
            className="w-full h-full object-contain rounded-full"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="container relative z-20 h-full flex flex-col justify-center items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-block px-4 py-1.5 mb-6 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
             <span className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em]">Welcome to Poshima</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[0.9] tracking-tight text-white uppercase italic">
            Taste the <span className="text-indigo-500 not-italic">Extraordinary</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Handcrafted burgers, fresh-cut fries & bold flavors prepared with the passion of fine dining, delivered with the speed you need.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/menu"
              className="group relative px-8 py-4 bg-primary-red text-white rounded-full font-bold overflow-hidden shadow-glow-red transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Menu <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            
            <Link
              to="/about"
              className="px-8 py-4 border-2 border-white/20 text-white rounded-full font-bold transition-all hover:bg-white/10 hover:border-white/40 active:scale-95"
            >
              Our Story
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll Down</span>
          <ChevronDown className="w-5 h-5 font-bold" />
        </motion.div>
      </div>
    </section>
  );
}
