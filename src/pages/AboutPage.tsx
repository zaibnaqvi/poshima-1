import { motion } from "motion/react";
import { ChefHat, History, Target, Users } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-white">
      <Helmet>
        <title>About Us | Poshima Fast Food</title>
      </Helmet>

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-dark">
         <img 
           src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2000&auto=format&fit=crop" 
           className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
         
         <div className="relative z-10 text-center">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-secondary-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
            >
              Since 2020
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-display font-extrabold text-white tracking-tighter"
            >
               Our <span className="italic text-secondary-gold">Story</span>
            </motion.h1>
         </div>
      </section>

      {/* Story Content */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative"
             >
                <img 
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop" 
                  className="rounded-[40px] shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary-red/10 rounded-full blur-3xl -z-10" />
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
             >
                <div className="inline-flex items-center gap-2 text-primary-red mb-6">
                   <History className="w-5 h-5" />
                   <span className="font-black uppercase tracking-widest text-xs">The Beginning</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-dark mb-8 leading-tight">
                   Crafting Premium <br /> Fast Food with <span className="italic text-secondary-gold">Passion</span>
                </h2>
                <div className="flex flex-col gap-6 text-gray-500 font-light leading-relaxed text-lg">
                   <p>
                      Founded in 2020, Poshima Fast Food was born from a simple idea: fast food doesn't have to compromise on quality. Every burger is crafted with premium, locally-sourced ingredients.
                   </p>
                   <p>
                      We believe that a quick meal should still be a celebration of flavor. That's why our chefs spend months perfecting every recipe, from the grind of our beef to the fermentation of our signature sauces.
                   </p>
                   <p>
                      Today, Poshisma is more than just a restaurant; it's a community of food lovers who appreciate the art of the perfect burger and the crunch of the freshest fries.
                   </p>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
             {[
               { icon: Target, title: "Our Mission", text: "To redefine fast food by delivering extraordinary flavors with uncompromising quality, served with speed and heart." },
               { icon: Users, title: "Our Community", text: "We strive to create a space where everyone feels welcome and leaves satisfied, one meal at a time." },
               { icon: ChefHat, title: "Our Quality", text: "No shortcuts. No compromises. Only the finest ingredients and the most dedicated hands in our kitchens." }
             ].map((val, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-500"
                >
                   <div className="w-16 h-16 bg-primary-red/5 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-primary-red group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                      <val.icon className="w-8 h-8" />
                   </div>
                   <h3 className="text-2xl font-bold text-dark mb-4">{val.title}</h3>
                   <p className="text-gray-500 font-light leading-relaxed">{val.text}</p>
                </motion.div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
