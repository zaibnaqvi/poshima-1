import { useCartStore } from "../store/cartStore";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, CreditCard, Truck, Store } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import React, { useState } from "react";

export default function OrderPage() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");
  const [isOrdering, setIsOrdering] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = getTotal();
  const tax = subtotal * 0.08;
  const deliveryFee = orderType === "delivery" ? (subtotal > 30 ? 0 : 3.99) : 0;
  const total = subtotal + tax + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdering(true);
    
    // Simulate order placement
    setTimeout(() => {
      setIsOrdering(false);
      setIsSuccess(true);
      clearCart();
      toast.success("Order placed successfully!");
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-40 pb-20 bg-[#FAFAFA] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[50px] shadow-2xl text-center max-w-lg container mx-auto px-6 border border-gray-50"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <motion.div
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               transition={{ type: "spring", damping: 12 }}
            >
               <ShoppingBag className="w-12 h-12 text-green-600" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-display font-extrabold text-dark mb-4">Ordered!</h1>
          <p className="text-gray-500 mb-8 font-light">Your delicious food is being prepared. It should reach you in approximately <span className="font-bold text-dark">35 minutes</span>.</p>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-10 font-bold">Order Number: #PSH-58291</p>
          
          <Link to="/" className="inline-flex items-center gap-2 px-10 py-5 bg-dark text-white rounded-full font-bold shadow-xl hover:bg-gray-800 transition-all active:scale-95">
             Go Home <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-40 pb-20 bg-[#FAFAFA] flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
             <ShoppingBag className="w-16 h-16 text-gray-300" />
          </div>
          <h1 className="text-4xl font-display font-extrabold text-dark mb-4">Your cart is empty</h1>
          <p className="text-gray-500 mb-10 font-light">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/menu" className="inline-flex items-center gap-2 px-10 py-5 bg-primary-red text-white rounded-full font-bold shadow-glow-red hover:bg-primary-red-hover transition-all active:scale-95">
             See Menu <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#FAFAFA]">
      <Helmet>
        <title>Checkout | Poshima Fast Food</title>
      </Helmet>

      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-dark mb-12">Your <span className="italic text-secondary-gold">Order</span></h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 flex items-center gap-6 group hover:shadow-md transition-all"
                >
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-grow">
                     <h3 className="text-lg font-bold text-dark mb-1">{item.name}</h3>
                     <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">Unit Price: ${item.price}</p>
                     
                     <div className="flex items-center gap-4">
                        <div className="flex items-center bg-gray-50 rounded-full p-1">
                           <button 
                             onClick={() => updateQuantity(item.id, item.quantity - 1)}
                             className="p-1.5 hover:bg-white hover:shadow-sm rounded-full transition-all text-dark"
                           >
                             <Minus className="w-4 h-4" />
                           </button>
                           <span className="w-10 text-center font-bold text-dark">{item.quantity}</span>
                           <button 
                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                             className="p-1.5 hover:bg-white hover:shadow-sm rounded-full transition-all text-dark"
                           >
                              <Plus className="w-4 h-4" />
                           </button>
                        </div>
                        <button 
                          onClick={() => {
                            removeItem(item.id);
                            toast.error(`${item.name} removed`);
                          }}
                          className="p-2 text-gray-300 hover:text-primary-red transition-colors"
                        >
                           <Trash2 className="w-5 h-5" />
                        </button>
                     </div>
                  </div>

                  <div className="text-xl font-black text-dark font-sans tracking-tight shrink-0">
                     ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-1">
             <div className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-50 sticky top-32">
                <h2 className="text-2xl font-bold text-dark mb-8">Summary</h2>

                {/* Order Type Toggle */}
                <div className="flex bg-gray-50 p-1.5 rounded-full mb-8">
                   <button 
                     onClick={() => setOrderType("delivery")}
                     className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${orderType === "delivery" ? "bg-dark text-white shadow-lg" : "text-gray-400 hover:text-dark"}`}
                   >
                      <Truck className="w-4 h-4" /> Delivery
                   </button>
                   <button 
                     onClick={() => setOrderType("pickup")}
                     className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${orderType === "pickup" ? "bg-dark text-white shadow-lg" : "text-gray-400 hover:text-dark"}`}
                   >
                      <Store className="w-4 h-4" /> Pickup
                   </button>
                </div>

                <div className="flex flex-col gap-4 mb-8">
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500 font-medium">Subtotal</span>
                      <span className="text-dark font-bold">${subtotal.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500 font-medium">Tax (8%)</span>
                      <span className="text-dark font-bold">${tax.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500 font-medium">{orderType === "delivery" ? "Delivery Fee" : "Service Fee"}</span>
                      <span className={`font-bold ${deliveryFee === 0 ? "text-green-600" : "text-dark"}`}>
                        {deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}
                      </span>
                   </div>
                   <div className="h-0.5 bg-gray-50 my-2" />
                   <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-dark">Total</span>
                      <span className="text-3xl font-black text-dark font-sans tracking-tight">${total.toFixed(2)}</span>
                   </div>
                </div>

                <form onSubmit={handlePlaceOrder} className="flex flex-col gap-4">
                   <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Payment Method</label>
                      <div className="relative">
                         <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                         <select className="w-full bg-gray-50 border border-transparent rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-dark focus:bg-white focus:border-primary-red transition-all appearance-none cursor-pointer">
                            <option>Credit Card (Pay Now)</option>
                            <option>Cash on Delivery</option>
                            <option>Apple Pay</option>
                         </select>
                      </div>
                   </div>

                   <button
                     disabled={isOrdering}
                     className="w-full py-5 bg-primary-red text-white rounded-full font-black text-sm tracking-widest shadow-glow-red hover:bg-primary-red-hover active:scale-95 transition-all disabled:bg-gray-300 disabled:shadow-none"
                   >
                     {isOrdering ? "PROCESSING..." : "PLACE ORDER"}
                   </button>
                </form>

                <p className="text-[10px] text-center text-gray-400 mt-6 px-4">
                  By placing this order you agree to our <Link to="/privacy" className="underline hover:text-dark">Terms of Service</Link>.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
