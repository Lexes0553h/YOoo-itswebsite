import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, Plane } from 'lucide-react';
import { useRef } from 'react';

function MagneticButton({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 10, stiffness: 100, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.7);
    y.set(middleY * 0.7);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={`relative ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

const destinations = [
  {
    id: "bali",
    title: "Bali",
    tag: "NUSA PENIDA, KLUNGKUNG REGEN...",
    quote: "“Bali sun, saltwater, and smiles.”",
    duration: "3 Nights 4 Days",
    idealFor: "Couples, Families",
    flight: "Excluded",
    price: "₹82,950",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop",
    reverse: false
  },
  {
    id: "maldives",
    title: "Maldives",
    tag: "MALDIVE ISLANDS, MALDIVES",
    quote: "“Crystal waters, crystal memories”",
    duration: "4 Nights 5 Days",
    idealFor: "Solo, Couple, Group",
    flight: "Excluded",
    price: "₹1,06,500",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2065&auto=format&fit=crop",
    reverse: true
  },
  {
    id: "vietnam",
    title: "Vietnam",
    tag: "VIETNAM",
    additionalTag: "FLIGHTS INCL.",
    quote: "“Vietnam-Timeless charm”",
    duration: "3 Nights 4 Days",
    idealFor: "Solo, Couple, Groups",
    flight: "Included",
    price: "₹1,09,000",
    strikePrice: "₹1,19,500",
    inclText: "INCL. TAX & RT FLIGHTS",
    img: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070&auto=format&fit=crop",
    reverse: false
  }
];

export function Destinations({ onOpenVietnam, onOpenBali, onOpenMaldives }: { onOpenVietnam?: () => void; onOpenBali?: () => void; onOpenMaldives?: () => void }) {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#0A0A0A] max-w-[1920px] mx-auto w-full">
      <motion.h2 
        className="font-display text-5xl md:text-7xl lg:text-[6rem] font-bold leading-tight text-white mb-24"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        Craft New Journey.
      </motion.h2>

      <div className="flex flex-col gap-32">
        {destinations.map((dest, i) => (
          <div key={dest.id} className={`flex flex-col ${dest.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}>
            
            <motion.div 
              className="peer w-full lg:w-[55%] h-[500px] lg:h-[700px] rounded-[3rem] overflow-hidden relative group transition-all duration-700 border-2 border-transparent hover:border-[#E7A801]"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <img src={dest.img} alt={dest.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
            </motion.div>

            <motion.div 
              className="w-full lg:w-[45%] flex flex-col items-start peer-hover:[&>h3]:text-[#E7A801]"
              initial={{ opacity: 0, x: dest.reverse ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="px-4 py-2 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] tracking-[0.2em] font-bold uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  {dest.tag}
                </div>
                {dest.additionalTag && (
                  <div className="px-4 py-2 rounded-full border border-[#2196F3]/30 text-[#2196F3] text-[10px] tracking-[0.2em] font-bold uppercase flex items-center gap-2">
                    <Plane size={12} className="-rotate-45" />
                    {dest.additionalTag}
                  </div>
                )}
              </div>

              <h3 className="font-display text-7xl lg:text-[6rem] font-bold text-white mb-6 italic transition-colors duration-500">
                {dest.title}
              </h3>

              <p className="text-white/60 text-xl font-light italic mb-12">
                {dest.quote}
              </p>

              <div className="grid grid-cols-3 w-full gap-4 border-t border-b border-white/10 py-8 mb-12">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] text-white/40 tracking-[0.2em] font-bold uppercase">Duration</span>
                  <span className="text-sm font-semibold text-white">{dest.duration}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] text-white/40 tracking-[0.2em] font-bold uppercase">Ideal For</span>
                  <span className="text-sm font-semibold text-white">{dest.idealFor}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] text-white/40 tracking-[0.2em] font-bold uppercase">Flight Status</span>
                  <span className="text-sm font-semibold text-white">{dest.flight}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 mb-12">
                <div className="flex items-baseline gap-2">
                  <span className="text-white/60 text-lg">From</span>
                  <span className="text-white text-3xl font-bold">{dest.price}</span>
                  <span className="text-white/40 text-xs tracking-widest uppercase">/ Person</span>
                  {dest.strikePrice && (
                    <span className="text-white/30 text-sm line-through ml-2">{dest.strikePrice}</span>
                  )}
                </div>
                <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-bold">
                  {dest.inclText || `Incl. Tax ${dest.flight !== "Excluded" ? "+ Flight Est." : ""}`}
                </span>
              </div>
              
              <MagneticButton 
                className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-black transition-colors text-[10px] font-bold tracking-[0.2em] uppercase text-white flex items-center gap-4" 
                onClick={() => {
                  if (dest.id === 'vietnam') onOpenVietnam?.();
                  if (dest.id === 'bali') onOpenBali?.();
                  if (dest.id === 'maldives') onOpenMaldives?.();
                }}
              >
                Request Access <ArrowRight size={14} />
              </MagneticButton>

            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
