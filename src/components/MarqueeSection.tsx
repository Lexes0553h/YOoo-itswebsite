import { motion } from 'motion/react';
import { useRef, useState } from 'react';

function MagneticPill({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.4, y: middleY * 0.4 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </motion.div>
  );
}

const row1 = ["DISCOVER", "JOURNEY", "WANDER", "RE", "EXPLORE"];
const row2 = ["MOUNTAINS", "OCEANS", "CITIES", "ISLANDS"];
const row3 = ["LUXURY", "SANCTUARY", "UNSEEN", "ELITE"];
const row4 = ["ADVENTURE", "EXCELLENCE", "FUN", "MAGIC"];
const row5 = ["TED", "WONDER", "WORLDS", "DESTINAT"];

function MarqueeRow({ words, speed = 20, fill = false, reverse = false }: { words: string[], speed?: number, fill?: boolean, reverse?: boolean }) {
  const content = [...words, ...words, ...words, ...words];
  
  return (
    <div className="flex overflow-hidden whitespace-nowrap py-2 w-full">
      <motion.div 
        className="flex gap-8 md:gap-16 items-center w-max"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: speed }}
      >
        {content.map((word, i) => (
          <span 
            key={i} 
            className={`font-sans text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter ${
              fill 
                ? "text-[#404040]" 
                : "text-transparent"
            }`}
            style={!fill ? { WebkitTextStroke: "1px rgba(255,255,255,0.2)" } : {}}
          >
            {word}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden flex flex-col gap-2 md:gap-6">
      <MarqueeRow words={row1} speed={40} />
      <MarqueeRow words={row2} speed={35} fill={true} reverse={true} />
      <MarqueeRow words={row3} speed={45} />
      <MarqueeRow words={row4} speed={30} fill={true} reverse={true} />
      <MarqueeRow words={row5} speed={50} />

      <motion.div className="absolute top-[20%] left-[20%] z-20"
        animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <MagneticPill className="bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold text-xs tracking-widest rotate-[-15deg] shadow-lg">
          LUXURY
        </MagneticPill>
      </motion.div>

      <motion.div className="absolute top-[35%] right-[25%] z-20"
        animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
        <MagneticPill className="bg-[#2196F3] text-white px-6 py-2 rounded-full font-bold text-xs tracking-widest rotate-[10deg] shadow-lg">
          DISCOVER
        </MagneticPill>
      </motion.div>
      
      <motion.div className="absolute top-[50%] right-12 z-20"
        animate={{ y: [0, -15, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
        <MagneticPill className="bg-[#00BCD4] text-white px-6 py-2 rounded-full font-bold text-xs tracking-widest rotate-[25deg] shadow-lg">
          LEISURE
        </MagneticPill>
      </motion.div>

      <motion.div className="absolute bottom-[25%] left-12 z-20"
        animate={{ y: [0, 25, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
        <MagneticPill className="bg-[#E040FB] text-white px-6 py-2 rounded-full font-bold text-xs tracking-widest rotate-[-20deg] shadow-lg">
          FUN
        </MagneticPill>
      </motion.div>
      
      <motion.div className="absolute bottom-[20%] right-[35%] z-20"
        animate={{ y: [0, -20, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}>
        <MagneticPill className="bg-[#FF5722] text-white px-6 py-2 rounded-full font-bold text-xs tracking-widest rotate-[15deg] shadow-lg">
          MOMENTS
        </MagneticPill>
      </motion.div>

      <motion.div className="absolute bottom-[10%] right-[10%] z-20"
        animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}>
        <MagneticPill className="bg-[#651FFF] text-white px-6 py-2 rounded-full font-bold text-xs tracking-widest rotate-[-10deg] shadow-lg">
          WONDER
        </MagneticPill>
      </motion.div>
    </section>
  );
}
