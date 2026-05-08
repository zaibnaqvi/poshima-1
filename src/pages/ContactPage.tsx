import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, MessageSquare } from "lucide-react";
import { toast } from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import React, { useState } from "react";

export default function ContactPage() {
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    setTimeout(() => {
      setIsSending(false);
      toast.success("Message sent! We'll get back to you soon.");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-white">
      <Helmet>
        <title>Contact Us | Poshima Fast Food</title>
      </Helmet>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20 mt-10">
           <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary-red font-bold uppercase tracking-widest text-xs mb-4 block"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-extrabold text-dark tracking-tighter"
          >
             We'd Love to <span className="italic text-secondary-gold">Hear</span> from You
          </motion.h1>
          <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-gray-500 mt-6 font-light text-lg"
          >
             Questions, feedback, or just want to say hi? Our team is always here to help.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-10"
          >
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: Phone, title: "Call Us", details: "+1 (555) 123-4567", sub: "Mon-Sun, 9am-11pm" },
                  { icon: Mail, title: "Email Us", details: "info@poshima.com", sub: "Support 24/7" },
                  { icon: MapPin, title: "Visit Us", details: "123 Flavor Street", sub: "New York, NY 10001" },
                  { icon: MessageSquare, title: "Chat", details: "WhatsApp", sub: "+1 (555) 987-6543" }
                ].map((item, idx) => (
                   <div key={idx} className="bg-[#FAFAFA] p-8 rounded-[32px] border border-gray-100 group hover:bg-white hover:shadow-xl transition-all duration-500">
                      <div className="w-12 h-12 bg-primary-red/5 rounded-2xl flex items-center justify-center text-primary-red mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6">
                         <item.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-dark mb-2">{item.title}</h3>
                      <p className="text-dark font-medium text-sm mb-1">{item.details}</p>
                      <p className="text-gray-400 text-xs font-light">{item.sub}</p>
                   </div>
                ))}
             </div>

             <div className="flex-grow rounded-[40px] overflow-hidden bg-gray-100 min-h-[300px] border border-gray-100 relative">
                 <img 
                   src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop" 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-dark/20 flex items-center justify-center">
                    <button className="bg-white text-dark px-8 py-3 rounded-full font-bold shadow-2xl hover:scale-105 transition-all">
                       Open in Google Maps
                    </button>
                 </div>
             </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#FAFAFA] p-10 md:p-16 rounded-[50px] border border-gray-100 shadow-sm"
          >
             <h2 className="text-3xl font-display font-extrabold text-dark mb-8">Send us a <span className="italic text-primary-red">Message</span></h2>
             
             <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John Doe"
                        className="bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:border-primary-red transition-all shadow-sm" 
                      />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="john@example.com"
                        className="bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:border-primary-red transition-all shadow-sm" 
                      />
                   </div>
                </div>

                <div className="flex flex-col gap-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Subject</label>
                   <select className="bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:border-primary-red transition-all shadow-sm appearance-none cursor-pointer">
                      <option>General Inquiry</option>
                      <option>Order Feedback</option>
                      <option>Bulk Order Request</option>
                      <option>Career Opportunities</option>
                   </select>
                </div>

                <div className="flex flex-col gap-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Your Message</label>
                   <textarea 
                     required
                     rows={5}
                     placeholder="Tell us what's on your mind..."
                     className="bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:border-primary-red transition-all shadow-sm resize-none" 
                   />
                </div>

                <button
                  disabled={isSending}
                  className="w-full py-5 bg-dark text-white rounded-full font-black text-sm tracking-widest shadow-xl hover:bg-primary-red hover:shadow-glow-red active:scale-95 transition-all disabled:bg-gray-300 disabled:shadow-none"
                >
                   {isSending ? "SENDING..." : "SEND MESSAGE"}
                </button>
             </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
