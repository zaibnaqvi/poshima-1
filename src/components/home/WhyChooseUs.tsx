import { motion } from "motion/react";
import { UtensilsCrossed, Zap, ChefHat, Heart } from "lucide-react";

const FEATURES = [
  {
    icon: UtensilsCrossed,
    title: "Fresh Ingredients",
    description: "100% fresh, locally-sourced ingredients prepared daily in our kitchens.",
    color: "bg-red-50 text-primary-red"
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Average delivery in 30 minutes or less. We value your time as much as your taste.",
    color: "bg-amber-50 text-secondary-gold"
  },
  {
    icon: ChefHat,
    title: "Master Chefs",
    description: "Recipes crafted by award-winning culinary experts with years of experience.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every meal is prepared with passion, precision, and the goal to make you smile.",
    color: "bg-pink-50 text-pink-600"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-red/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-gold/5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
          >
            The Poshima Way
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6"
          >
            What Makes Us <span className="italic text-secondary-gold">Special</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 font-light"
          >
            We don't just make food; we create experiences. Here is why thousands of foodies choose Poshima every day.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-[32px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6 ${feature.color}`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
