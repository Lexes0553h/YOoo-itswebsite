import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { Search, ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useState } from 'react';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const [showNav, setShowNav] = useState(true);
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest < 100) {
      setShowNav(true);
    } else if (latest > lastY) {
      setShowNav(false);
    } else {
      setShowNav(true);
    }
    setLastY(latest);
  });

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#0A0A0A] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070&auto=format&fit=crop"
          alt="Aerial view of tropical beach"
          className="w-full h-full object-cover scale-105"
        />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center mt-20 px-4 text-center max-w-7xl mx-auto w-full">
        <motion.h1 
          className="font-display text-5xl md:text-7xl lg:text-[7.5rem] leading-[1.05] text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          We don't sell trips.<br />We craft experiences.
        </motion.h1>
        
        <motion.p 
          className="mt-8 text-lg md:text-2xl text-white/80 max-w-2xl font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Immersive, exclusive, and tailored entirely to your desires.
        </motion.p>

        <motion.div 
          className="mt-16 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold tracking-widest text-white/70 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <span className="opacity-60">Trending:</span>
          <span className="px-5 py-2 rounded-full border border-white/20 bg-black/20 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer">Bali</span>
          <span className="px-5 py-2 rounded-full border border-white/20 bg-black/20 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer">Maldives</span>
          <span className="px-5 py-2 rounded-full border border-white/20 bg-black/20 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer">Vietnam</span>
        </motion.div>
      </div>

      <motion.div 
        className="fixed bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 md:gap-4 w-[95%] max-w-2xl px-2 md:px-0"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: showNav ? 1 : 0, y: showNav ? 0 : 50, pointerEvents: showNav ? "auto" : "none" }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="flex items-center bg-black/40 backdrop-blur-xl rounded-full p-2 border border-white/10 w-full flex-1 h-[72px]">
          <div className="flex items-center flex-1 px-6 gap-4 text-white/50 h-full">
            <Search size={20} className="shrink-0" />
            <input 
              type="text" 
              placeholder="WHERE WILL YOUR NEXT JOURNEY BEGIN?" 
              className="bg-transparent border-none outline-none text-white placeholder-white/50 text-[10px] md:text-xs tracking-[0.15em] font-semibold w-full h-full"
            />
          </div>
          <button className="bg-[#D8B4E2] hover:bg-[#E5C1F0] text-black h-full px-8 rounded-full text-xs font-bold tracking-[0.15em] transition-colors flex items-center gap-2 shrink-0">
            EXPLORE <ArrowRight size={16} strokeWidth={3} />
          </button>
        </div>
        <button className="w-[72px] h-[72px] rounded-full bg-[#0A2E1A]/80 backdrop-blur-md hover:bg-[#0F4225] text-[#25D366] flex items-center justify-center transition-colors border border-[#25D366]/20 shrink-0">
          <FaWhatsapp size={28} />
        </button>
      </motion.div>
    </section>
  );
}
