import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Food Blogger",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    text: "The Poshima Classic is hands down the best burger I've ever had. The brioche bun is perfectly toasted and that secret sauce is addictive!"
  },
  {
    name: "James K.",
    role: "Regular Customer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    text: "Fast delivery, always hot, always fresh. My go-to place for Friday night dinners with the family."
  },
  {
    name: "Aisha R.",
    role: "Food Critic",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    text: "The truffle fries are chef's kiss. Every single item I've tried has been incredible. Poshima is on another level."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#FAFAFA] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
           <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary-red font-bold uppercase tracking-widest text-xs mb-4 block"
          >
            Social Proof
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-extrabold text-dark"
          >
            Loved by Thousands of <span className="italic text-secondary-gold">Foodies</span>
          </motion.h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          className="pb-16 testimonial-swiper"
        >
          {TESTIMONIALS.map((t, idx) => (
            <SwiperSlide key={idx}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-6">
                   <div className="text-primary-red">
                      <Quote className="w-10 h-10 opacity-10 fill-current" />
                   </div>
                   <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary-gold text-secondary-gold" />
                      ))}
                   </div>
                </div>

                <p className="text-gray-600 italic font-light leading-relaxed mb-8 flex-grow">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover grayscale hover:grayscale-0 transition-all cursor-crosshair border-2 border-white shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-dark text-sm">{t.name}</h4>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .testimonial-swiper .swiper-pagination-bullet {
          @apply bg-gray-300 opacity-100 w-2.5 h-2.5 transition-all;
        }
        .testimonial-swiper .swiper-pagination-bullet-active {
          @apply bg-primary-red w-8 rounded-full;
        }
      `}</style>
    </section>
  );
}
