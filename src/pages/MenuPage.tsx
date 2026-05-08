import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, Filter, Star, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { toast } from "react-hot-toast";
import { Helmet } from "react-helmet-async";

const CATEGORIES = ["All", "Signature Burgers", "Crispy Chicken", "Loaded Wraps", "Fresh Sides", "Cool Beverages", "Sweet Treats"];

const MENU_ITEMS = [
  { id: 1, category: "Signature Burgers", name: "The Poshima Classic", price: 12.99, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop", description: "Our legendary handcrafted burger with two smashed beef patties, melted aged cheddar, caramelized onions, house-made pickles, and our signature Poshima sauce." },
  { id: 2, category: "Signature Burgers", name: "Smoky BBQ Beast", price: 14.99, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop", description: "Triple-stacked beef patties, crispy onion rings, smoked bacon, pepper jack cheese, and tangy BBQ glaze." },
  { id: 3, category: "Crispy Chicken", name: "Nashville Hot Tenders", price: 11.99, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop", description: "Buttermilk-brined, double-coated chicken tenders tossed in Nashville hot sauce, served with pickles and ranch." },
  { id: 4, category: "Fresh Sides", name: "Truffle Parmesan Fries", price: 7.99, image: "https://images.unsplash.com/photo-1576101226942-3334b978b0c1?q=80&w=800&auto=format&fit=crop", description: "Hand-cut fries tossed in truffle oil and grated parmesan, finished with fresh herbs." },
  { id: 5, category: "Cool Beverages", name: "Oreo Milkshake", price: 5.99, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop", description: "Thick, creamy milkshake blended with Oreo cookies and topped with whipped cream." },
  { id: 6, category: "Sweet Treats", name: "Chocolate Lava Cake", price: 6.99, image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop", description: "Warm, gooey chocolate cake with a molten center, served with vanilla ice cream." },
  { id: 7, category: "Loaded Wraps", name: "Chicken Caesar Wrap", price: 10.99, image: "https://images.unsplash.com/photo-1543362906-acfc16c6212d?q=80&w=800&auto=format&fit=crop", description: "Grilled chicken, crisp romaine, parmesan, croutons, and Caesar dressing in a warm tortilla." },
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const addItem = useCartStore((state) => state.addItem);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      <Helmet>
        <title>Menu | Poshima Fast Food</title>
      </Helmet>

      {/* Header */}
      <section className="bg-dark py-20 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1534422298391-e4f8c170db06?q=80&w=2000&auto=format&fit=crop" 
             className="w-full h-full object-cover opacity-20"
           />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-extrabold text-white mb-6"
          >
            Our <span className="italic text-secondary-gold">Menu</span>
          </motion.h1>
          <div className="max-w-xl mx-auto flex items-center bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20">
             <Search className="w-6 h-6 text-white/50 ml-4" />
             <input 
               type="text" 
               placeholder="Search for items..."
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="bg-transparent border-none focus:outline-none text-white px-4 py-2 w-full placeholder-white/30"
             />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Categories */}
        <div className="flex overflow-x-auto gap-4 mb-12 pb-4 no-scrollbar scroll-smooth">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-8 py-3 rounded-xl text-sm font-bold tracking-tight transition-all ${
                selectedCategory === cat 
                  ? "bg-primary-red text-white shadow-lg shadow-indigo-900/20" 
                  : "bg-white text-slate-600 border border-slate-200 hover:border-primary-red hover:text-primary-red shadow-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group border border-gray-50 flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                     <span className="bg-white/90 backdrop-blur-sm text-dark font-black text-lg px-4 py-1.5 rounded-2xl shadow-xl">
                        ${item.price}
                     </span>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                     <span className="text-[10px] font-bold uppercase tracking-widest text-primary-red px-2 py-0.5 bg-indigo-50 rounded-md">
                        {item.category}
                     </span>
                     <div className="flex items-center gap-1 ml-auto">
                        <Star className="w-3 h-3 fill-indigo-400 text-indigo-400" />
                        <span className="text-[10px] font-bold text-slate-400">4.9</span>
                     </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-primary-red transition-colors">{item.name}</h3>
                  <p className="text-slate-500 text-sm font-light leading-relaxed mb-8 flex-grow">
                     {item.description}
                  </p>

                  <button
                    onClick={() => {
                      addItem({ ...item, quantity: 1 });
                      toast.success(`${item.name} added to cart!`);
                    }}
                    className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-primary-red hover:shadow-lg transition-all active:scale-95 group/btn"
                  >
                    ADD TO CART <Plus className="w-4 h-4 transition-transform group-hover/btn:rotate-90" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full py-32 text-center">
              <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-2">No items found</h3>
              <p className="text-gray-400">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Floating cart (optional UX) */}
      <Link to="/order">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-10 right-10 bg-primary-red text-white p-6 rounded-full shadow-2xl z-40 hidden md:flex items-center gap-2 group overflow-hidden"
        >
          <ShoppingBag className="w-7 h-7" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
            View Cart
          </span>
        </motion.div>
      </Link>
    </div>
  );
}
