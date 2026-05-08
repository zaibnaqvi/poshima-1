import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-6 overflow-hidden relative">
      {/* Decorative floating food icons or shapes */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-96 h-96 bg-primary-red/5 rounded-full blur-3xl -mr-48 -mt-48" 
      />
      
      <div className="text-center relative z-10">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="text-[180px] md:text-[240px] font-display font-black text-white/5 leading-none select-none"
        >
          404
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
            Item <span className="italic text-secondary-gold">Not Found</span>
          </h1>
          <p className="text-gray-400 mb-12 max-w-md mx-auto font-light lg:text-lg">
            Looks like this page isn't on our menu. Let's get you back to something delicious.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Link
               to="/"
               className="flex items-center gap-2 px-8 py-4 bg-primary-red text-white rounded-full font-bold shadow-glow-red hover:scale-105 transition-all"
             >
               <Home className="w-5 h-5" /> Go Home
             </Link>
             <button
               onClick={() => window.history.back()}
               className="flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold hover:bg-white/10 transition-all"
             >
               <ArrowLeft className="w-5 h-5" /> Go Back
             </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
