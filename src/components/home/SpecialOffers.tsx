import { motion } from "motion/react";
import { ArrowRight, Flame, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function SpecialOffers() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-dark to-black p-10 md:p-16 flex flex-col lg:flex-row items-center gap-12"
        >
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--color-primary-red),_transparent_50%)]" />
          </div>

          <div className="flex-1 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-red/20 text-primary-red text-xs font-black uppercase tracking-widest mb-6">
              <Flame className="w-4 h-4 fill-primary-red" /> Today's Fire Deal
            </div>
            
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-6 leading-[1.1]">
              The Ultimate <br />
              <span className="text-secondary-gold italic">Family Feast</span> — Only $39.99
            </h2>
            
            <p className="text-gray-400 text-lg mb-10 max-w-xl font-light">
              Get 2 Poshima Classic burgers, 8pc crispy chicken, large fries, 4 drinks, and Coleslaw. Perfect for a family of four!
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
               <Link
                to="/order"
                className="px-8 py-4 bg-primary-red text-white rounded-full font-bold flex items-center gap-2 shadow-glow-red hover:scale-105 transition-all"
               >
                 Claim Offer <ArrowRight className="w-5 h-5" />
               </Link>
               
               <div className="flex items-center gap-3 text-white/60">
                 <Clock className="w-5 h-5 text-secondary-gold" />
                 <span className="text-sm font-medium tracking-wide">Ends in: <span className="text-white font-bold">04:12:35</span></span>
               </div>
            </div>
          </div>

          <div className="flex-1 relative lg:h-[400px] w-full max-w-md lg:max-w-none">
            <motion.div
              animate={{ y: [-15, 15] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1594179047519-f347310d3322?q=80&w=800&auto=format&fit=crop" 
                alt="Combo Meal"
                className="w-full h-auto rounded-[32px] shadow-2xl rotate-3"
              />
            </motion.div>
            
            {/* Discount Badge */}
            <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute -top-6 -right-6 w-28 h-28 bg-secondary-gold rounded-full flex items-center justify-center text-dark text-center leading-tight shadow-xl border-4 border-dark z-20"
            >
              <span className="text-xl font-black uppercase tracking-tighter">Save <br /> 25%</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
