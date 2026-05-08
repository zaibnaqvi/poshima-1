import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/cartStore";
import { toast } from "react-hot-toast";

const FEATURED_ITEMS = [
  {
    id: 1,
    name: "The Poshima Classic",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    category: "Signature Burgers",
    rating: 5,
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Truffle Mushroom Melt",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop",
    category: "Gourmet Burgers",
    rating: 4.9,
    tag: "Premium"
  },
  {
    id: 3,
    name: "Nashville Hot Tenders",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop",
    category: "Crispy Chicken",
    rating: 4.8,
    tag: "New"
  }
];

export default function FeaturedMenu() {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (item: any) => {
    addItem({ ...item, quantity: 1 });
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-red font-bold uppercase tracking-widest text-xs mb-2 block">Our Bestsellers</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Extraordinary <span className="italic text-indigo-500">Flavors</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/menu" className="flex items-center gap-2 text-slate-900 font-bold hover:text-primary-red transition-colors group">
              View Full Menu <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {FEATURED_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 mb-6 group-hover:shadow-lg transition-all duration-500">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {item.tag && (
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg shadow-lg">
                    {item.tag}
                  </div>
                )}
                
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button 
                     onClick={() => handleAddToCart(item)}
                     className="bg-white text-dark px-6 py-2.5 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl active:scale-95"
                   >
                     Add to Cart
                   </button>
                </div>
              </div>

              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-primary-red text-[10px] font-bold uppercase tracking-widest mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-dark mb-1">{item.name}</h3>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans tracking-tight">
                  ${item.price}
                </div>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${i < Math.floor(item.rating) ? "text-secondary-gold fill-secondary-gold" : "text-gray-200"}`} 
                  />
                ))}
                <span className="text-xs font-semibold text-gray-400 ml-1 mt-0.5">{item.rating}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
