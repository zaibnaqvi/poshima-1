import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2 } from "lucide-react";
import { toast } from "react-hot-toast";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate API call
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Subscribing...',
        success: () => {
          setIsSubscribed(true);
          return 'Welcome to the loop!';
        },
        error: 'Something went wrong.',
      }
    );
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-dark rounded-[50px] p-10 md:p-20 text-center relative overflow-hidden"
        >
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none grid grid-cols-6 grid-rows-6">
             {[...Array(36)].map((_, i) => (
                <div key={i} className="border-[0.5px] border-white/20" />
             ))}
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Stay in the <span className="italic text-indigo-400">Loop</span>
            </h2>
            <p className="text-indigo-100/60 mb-10 font-light text-lg">
              Get exclusive deals, new menu alerts, and more — straight to your inbox. No spam, only delicious updates.
            </p>

            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow px-8 py-5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-indigo-300/30 focus:outline-none focus:border-white transition-all"
                  />
                  <button
                    type="submit"
                    className="px-10 py-5 bg-white text-indigo-600 rounded-xl font-bold shadow-lg hover:bg-indigo-50 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    Subscribe <Send className="w-5 h-5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 text-white"
                >
                   <CheckCircle2 className="w-16 h-16 animate-bounce text-indigo-400" />
                   <h3 className="text-2xl font-bold text-white">You're on the list!</h3>
                   <p className="text-indigo-100/60">Check your inbox for a little welcome gift.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
