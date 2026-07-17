import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function CTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={ref} className="relative h-screen min-h-[800px] w-full overflow-hidden flex items-center justify-center bg-[#0A0A0A]">
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
          alt="Airplane"
          className="w-full h-[120%] object-cover opacity-40 grayscale"
        />
      </motion.div>

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4">
        <motion.h2 
          className="font-display text-5xl md:text-7xl lg:text-[6rem] font-bold text-white leading-tight max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Ready to transcend the ordinary?
        </motion.h2>
        
        <motion.p 
          className="mt-8 text-lg md:text-2xl text-white/60 max-w-2xl font-light"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Connect with our travel curators to design your next unparalleled experience.
        </motion.p>

        <motion.button 
          className="mt-16 bg-[#141414] hover:bg-white hover:text-black border border-white/10 text-white px-10 py-5 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Have a Query? Speak to us
        </motion.button>
      </div>

      <motion.div className="absolute top-[40%] left-[15%] bg-[#90CAF9] text-black px-6 py-2 rounded-full font-bold text-[10px] tracking-[0.2em] uppercase rotate-[-10deg] shadow-lg z-20"
        animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        TIMELESS
      </motion.div>

      <motion.div className="absolute bottom-[35%] right-[15%] bg-[#F48FB1] text-black px-6 py-2 rounded-full font-bold text-[10px] tracking-[0.2em] uppercase rotate-[15deg] shadow-lg z-20"
        animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
        ELITE
      </motion.div>
    </section>
  );
}
