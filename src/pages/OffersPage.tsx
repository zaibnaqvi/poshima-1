import { motion } from "motion/react";
import { Ticket, Flame, Copy, Gift } from "lucide-react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const OFFERS = [
  {
    id: 1,
    title: "Grand Opening Special",
    description: "Get 20% off your entire order when you use our grand opening code.",
    code: "POSHIMA20",
    discount: "20% OFF",
    bg: "bg-gradient-to-br from-primary-red to-rose-700",
    icon: Flame
  },
  {
    id: 2,
    title: "Weekend Combo Crave",
    description: "Buy any Signature Burger and get a large Fries and Drink for just $5 extra.",
    code: "CRAVE5",
    discount: "COMBO DEAL",
    bg: "bg-gradient-to-br from-amber-500 to-orange-600",
    icon: Gift
  },
  {
    id: 3,
    title: "First Order Bonus",
    description: "Your first meal with us is special. Enjoy a free regular Oreo Shake on us!",
    code: "FIRSTSHAKE",
    discount: "FREE SHAKE",
    bg: "bg-gradient-to-br from-blue-600 to-indigo-700",
    icon: Ticket
  }
];

export default function OffersPage() {
  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`Code ${code} copied!`);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-white">
      <Helmet>
        <title>Special Offers | Poshima Fast Food</title>
      </Helmet>

      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20 mt-10">
           <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary-red font-bold uppercase tracking-widest text-xs mb-4 block"
          >
            Hot Deals
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-extrabold text-dark tracking-tighter"
          >
             Exclusive <span className="italic text-secondary-gold">Offers</span>
          </motion.h1>
          <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-gray-500 mt-6 font-light text-lg"
          >
             Unlock amazing savings on your favorite Poshima meals with these exclusive promo codes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {OFFERS.map((offer, idx) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`${offer.bg} p-10 rounded-[40px] text-white overflow-hidden relative group hover:shadow-2xl transition-all duration-500`}
              >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                
                <div className="relative z-10">
                   <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
                      <offer.icon className="w-6 h-6" />
                   </div>
                   
                   <span className="text-[10px] font-black uppercase tracking-widest bg-black/20 px-3 py-1 rounded-full mb-4 inline-block">
                      {offer.discount}
                   </span>
                   
                   <h3 className="text-2xl font-bold mb-4">{offer.title}</h3>
                   <p className="text-white/80 font-light text-sm mb-10 leading-relaxed">
                     {offer.description}
                   </p>
                   
                   <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2">
                         <div className="flex-grow bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-4 flex items-center justify-center font-black tracking-widest text-lg">
                            {offer.code}
                         </div>
                         <button 
                           onClick={() => copyToClipboard(offer.code)}
                           className="bg-white text-dark p-4 rounded-2xl hover:bg-gray-100 transition-all active:scale-90"
                         >
                            <Copy className="w-5 h-5" />
                         </button>
                      </div>
                      
                      <Link
                        to="/menu"
                        className="w-full bg-white/10 hover:bg-white/20 py-4 rounded-2xl text-center text-xs font-black uppercase tracking-widest transition-all"
                      >
                         Use Now
                      </Link>
                   </div>
                </div>
              </motion.div>
           ))}
        </div>

        <div className="mt-20 text-center bg-gray-50 rounded-[40px] p-12 lg:p-20 border border-gray-100">
           <h2 className="text-3xl font-display font-extrabold text-dark mb-6">Want more <span className="italic text-primary-red">Rewards</span>?</h2>
           <p className="text-gray-500 mb-10 max-w-xl mx-auto font-light">Join our Poshima Rewards program to earn points on every order, skip lines, and get free meals on your birthday!</p>
           <button className="px-10 py-5 bg-dark text-white rounded-full font-bold shadow-xl hover:bg-gray-800 transition-all active:scale-95">
              Coming Soon
           </button>
        </div>
      </div>
    </div>
  );
}
