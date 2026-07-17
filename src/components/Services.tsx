import { motion, useMotionValue, useSpring } from 'motion/react';
import { Plane, Users, Mountain, Heart, Briefcase, Sun, Sparkles, ArrowRight } from 'lucide-react';
import { useRef } from 'react';

const services = [
  {
    title: "Luxury Tours",
    desc: "Bespoke luxury journeys across the world’s most exclusive destinations.",
    img: "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?q=80&w=2072&auto=format&fit=crop",
    icon: Plane
  },
  {
    title: "Group Trips",
    desc: "Luxury backpacking and group journeys for those who seek connection.",
    img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1974&auto=format&fit=crop",
    icon: Users
  },
  {
    title: "Adventure Tours",
    desc: "High-altitude trekking, specialized biking, and elite survival experiences.",
    img: "https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=2003&auto=format&fit=crop",
    icon: Mountain
  },
  {
    title: "Luxury Honeymoons",
    desc: "Choreographed romantic immersions where every detail is executed perfectly.",
    img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop",
    icon: Heart
  },
  {
    title: "MICE Events",
    desc: "World-class Meetings, Incentives, Conferences, and Events across global destinations.",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
    icon: Briefcase
  },
  {
    title: "Custom Journeys",
    desc: "Fully customized journeys tailored to your specific preferences and travel style.",
    img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop",
    icon: Sun
  },
  {
    title: "AI Travel Planner",
    desc: "Instant, AI-driven travel planning that learns from your desires.",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    icon: Sparkles
  }
];

function MagneticCard({ children, index, onClick }: { children: React.ReactNode; index: number; onClick?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const moveX = (e.clientX - centerX) * 0.1;
    const moveY = (e.clientY - centerY) * 0.1;
    x.set(moveX);
    y.set(moveY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="group relative h-[400px] lg:h-[480px] rounded-[2rem] overflow-hidden cursor-pointer border-2 border-transparent hover:border-[#E7A801] transition-colors duration-500"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}

export function Services({ onOpenLuxuryTours, onOpenGroupTrips, onOpenAdventureTours }: { onOpenLuxuryTours?: () => void; onOpenGroupTrips?: () => void; onOpenAdventureTours?: () => void }) {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#0A0A0A] max-w-[1920px] mx-auto w-full">
      <div className="flex flex-col gap-4 mb-16 max-w-2xl">
        <motion.h2 
          className="font-display text-5xl md:text-7xl lg:text-[5rem] font-bold leading-tight text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Beyond First Class.
        </motion.h2>
        <motion.p 
          className="text-white/60 text-lg md:text-xl font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Our specialized divisions cater to every facet of high-end lifestyle and corporate excellence.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {services.map((service, i) => (
          <MagneticCard key={i} index={i} onClick={() => { 
            if (service.title === 'Luxury Tours') onOpenLuxuryTours?.();
            if (service.title === 'Group Trips') onOpenGroupTrips?.();
            if (service.title === 'Adventure Tours') onOpenAdventureTours?.();
          }}>
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/90 z-10" />
            <motion.img 
              src={service.img} 
              alt={service.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
            />
                        
            <div className="absolute top-8 left-8 z-20 opacity-60 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110 group-hover:text-[#D4AF37]">
              <service.icon size={28} className="text-current" strokeWidth={1.5} />
            </div>
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/50 mb-2 block transition-colors group-hover:text-white/80">
                Service Division
              </span>
              <h3 className="font-display text-4xl lg:text-[2.75rem] font-bold mb-4 text-white leading-tight italic">
                {service.title.split(' ').map((word, j) => (
                  <span key={j} className="block">{word}</span>
                ))}
              </h3>
              <div className="overflow-hidden relative h-0 group-hover:h-[80px] transition-all duration-500 ease-out">
                <p className="text-white/70 text-sm font-light mt-2 pr-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                  {service.desc}
                </p>
              </div>
            </div>
            <div className="absolute bottom-8 right-8 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                <ArrowRight size={20} strokeWidth={1.5} />
              </div>
            </div>
          </MagneticCard>
        ))}
      </div>
    </section>
  );
}
