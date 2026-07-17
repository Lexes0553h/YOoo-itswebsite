import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { X, Plane, Clock, Compass, CheckCircle2, XCircle, ChevronDown, ChevronUp, ArrowRight, ChevronRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useEffect, useState, useRef } from 'react';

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
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

export function BaliOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [showSummary, setShowSummary] = useState(false);


  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[100] bg-[#0A0A0A] overflow-y-auto overflow-x-hidden"
        >
          {/* Header */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference pointer-events-none">
            <div className="flex items-center gap-2 text-white">
              <span className="font-display italic text-xl font-bold">TouraLuxe</span>
              <Plane size={14} className="-rotate-45" />
            </div>
            <MagneticButton 
              onClick={onClose} 
              className="w-10 h-10 bg-black/50 border border-white/10 rounded-full flex items-center justify-center text-white backdrop-blur-md pointer-events-auto hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </MagneticButton>
          </div>

          {/* Hero Section */}
          <section className="relative h-[80vh] md:h-screen w-full flex flex-col justify-end items-center pb-16">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80')] bg-cover bg-center">
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0A0A0A]"></div>
            </div>
            
            <h1 className="text-[15vw] md:text-[12vw] font-display font-bold leading-none tracking-tight text-white/90">Bali</h1>
            
            <div className="flex flex-col items-center mt-8 md:mt-12">
              <div className="flex items-center justify-center gap-4 mb-8 w-full max-w-sm mx-auto">
                <div className="h-[1px] flex-1 bg-white/20" />
                <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase whitespace-nowrap">Best For</span>
                <div className="h-[1px] flex-1 bg-white/20" />
              </div>
              <div className="flex flex-wrap justify-center gap-3 max-w-2xl px-6">
                {["Luxury Honeymoons"].map(tag => (
                  <span key={tag} className="px-6 py-2 rounded-full border border-white/20 text-[10px] md:text-xs font-bold tracking-widest uppercase bg-transparent backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-16 flex flex-col items-center gap-4 cursor-pointer relative z-10" onClick={() => document.getElementById('bali-vision')?.scrollIntoView({ behavior: 'smooth' })}>
              <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase">Scroll</span>
              <ChevronDown size={20} className="text-white/50 animate-bounce" />
            </div>
          </section>

          {/* The Vision */}
          <section className="max-w-6xl mx-auto px-6 py-24 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-6">The Vision</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold max-w-4xl leading-tight mb-16">
              Experience Bali with TouraLuxe!
            </h2>

            <div className="flex flex-col items-center gap-6 w-full max-w-xl">
              <div className="bg-[#111] border border-[#222] rounded-3xl p-8 flex flex-col items-start text-left hover:border-white/20 transition-colors w-full">
                <Clock className="text-[#E7A801] mb-6" size={24} />
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2">Duration</span>
                <span className="text-xl font-bold">3 Nights 4 Days</span>
              </div>
              
              <div className="bg-[#111] border border-[#222] rounded-3xl p-8 flex flex-col items-start text-left hover:border-white/20 transition-colors w-full">
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-6 block">Highlights</span>
                <ul className="space-y-4">
                  <li className="flex items-center gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 mt-1 shrink-0" />
                    <span className="text-xl font-medium">Sightseeing</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Visuals */}
          <section className="max-w-6xl mx-auto px-6 py-12">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-4 block">Visuals</span>
                <h2 className="text-5xl md:text-7xl font-bold font-display leading-none">Gallery.</h2>
              </div>
              <button className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-xs font-bold tracking-widest uppercase">
                View All Photos <ChevronRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-[600px] rounded-3xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80" alt="Bali Statue" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="grid grid-cols-1 gap-4 h-[600px]">
                <div className="grid grid-cols-2 gap-4 h-1/2">
                  <div className="rounded-3xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&q=80" alt="Rice Terrace" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="rounded-3xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&q=80" alt="Temple" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                </div>
                <div className="h-1/2 rounded-3xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&q=80" alt="Beach" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </div>
            <button className="md:hidden w-full mt-6 flex justify-center items-center gap-2 px-6 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-xs font-bold tracking-widest uppercase">
              View All Photos <ChevronRight size={14} />
            </button>
          </section>

          {/* Pricing Details */}
          <section className="max-w-6xl mx-auto px-6 py-24">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-4 block">Investment</span>
            <h2 className="text-5xl md:text-7xl font-bold font-display mb-12">Pricing Details.</h2>

            <div className="flex flex-col lg:flex-row items-start justify-between gap-12 bg-[#111] border border-[#222] rounded-[3rem] p-8 md:p-16">
              <div className="flex flex-col items-start w-full lg:w-1/2">
                <div className="flex items-baseline gap-4 mb-4 w-full">
                  <span className="text-4xl sm:text-6xl lg:text-[5rem] font-display font-bold leading-none tracking-tight">From ₹82,950</span>
                </div>
                <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Per Person • Incl. Tax</span>
              </div>

              <div className="w-full lg:w-[450px] bg-black border border-[#222] rounded-2xl p-6 md:p-8 shrink-0">
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-6 block">Manifest Breakdown</span>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span>Base (Land)</span>
                    <span>₹79,000</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold text-[#00E676]">
                    <span>Taxes (GST 5%)</span>
                    <span>+₹3,950</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#333] flex justify-between items-center">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Total</span>
                  <span className="text-xl md:text-2xl font-bold">From ₹82,950</span>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="max-w-6xl mx-auto px-6 py-32 text-center pb-48">
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-16 max-w-3xl mx-auto">
              Your journey begins here. A fully tailored, immersive sanctuary crafted entirely for your desires.
            </h2>

            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24 justify-center">
              <div className="flex flex-col items-center gap-6 group cursor-pointer">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                  <ChevronRight size={32} />
                </div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/70 uppercase">Reserve this journey</span>
              </div>

              <div className="flex flex-col items-center gap-6 group cursor-pointer">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#25D366] flex items-center justify-center text-white group-hover:scale-110 transition-transform border-4 border-[#25D366]/20">
                  <FaWhatsapp size={36} />
                </div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/70 uppercase">Enquire via whatsapp</span>
              </div>
            </div>
          </section>

          {/* Sticky Bottom Bar */}
          <div 
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] flex flex-col items-center w-max max-w-[95vw]"
            onMouseEnter={() => setShowSummary(true)}
            onMouseLeave={() => setShowSummary(false)}
          >
            <AnimatePresence>
              {showSummary && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-full mb-6 w-[360px] md:w-[480px] bg-[#111] border border-[#222] rounded-[2rem] p-6 shadow-2xl origin-bottom"
                >
                  {/* Tail */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#111] border-b border-r border-[#222] rotate-45"></div>
                  
                  <div className="flex flex-col gap-5 text-left relative z-10">
                    {/* Header */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#E7A801]">✨</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[#E7A801] uppercase">Journey Summary</span>
                      </div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-2xl font-bold font-display text-white leading-none mb-1">Bali</h3>
                          <p className="text-sm italic text-white/50">Island of the Gods</p>
                        </div>
                        <div className="px-3 py-1.5 rounded-full border border-white/20 text-[10px] font-bold text-white uppercase">
                          3 Nights 4 Days
                        </div>
                      </div>
                    </div>

                    <hr className="border-white/10" />

                    {/* Soul of the journey */}
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2 block">The Soul of the Journey</span>
                      <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                        Every day is an unwritten chapter of your life's greatest story. Handcrafted to evoke wonder for <span className="font-bold text-white">Couples</span>, this sanctuary is best explored to capture local magic at its peak.
                      </p>
                    </div>

                    <hr className="border-white/10" />

                    {/* Highlights & Inclusions */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-3 block">Highlights</span>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2 text-xs text-white/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E7A801] mt-1 shrink-0" />
                            Sightseeing
                          </li>
                        </ul>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-3 block">Inclusions</span>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2 text-xs text-white/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] mt-1 shrink-0" />
                            Private Transport
                          </li>
                        </ul>
                      </div>
                    </div>

                    <hr className="border-white/10" />

                    {/* Total */}
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-1 block">Investment Total</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-baseline gap-1 justify-end">
                          <span className="text-lg md:text-xl font-bold text-[#00E676]">From ₹82,950</span>
                          <span className="text-[10px] md:text-xs text-white/50">/ traveler</span>
                        </div>
                        <span className="text-[8px] md:text-[10px] font-bold tracking-widest text-white/50 uppercase mt-1 block">Incl. Tax</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="bg-[#111] border border-[#222] rounded-full p-2 pl-4 md:pl-8 flex items-center gap-4 md:gap-8 shadow-2xl w-full overflow-x-auto no-scrollbar pointer-events-auto">
              <div className="flex items-center shrink-0">
                <div className="flex flex-col">
                  <span className="text-[8px] font-bold tracking-[0.2em] text-white/50 uppercase">Investment</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold">From</span>
                    <span className="text-xl md:text-2xl font-bold font-display">₹82,950</span>
                  </div>
                </div>
                <div className="flex flex-col border-l border-white/10 pl-4 md:pl-6 ml-4 md:ml-6 hidden sm:flex">
                  <span className="text-[8px] text-white/50 tracking-widest uppercase">/ Person</span>
                  <span className="text-[8px] text-white/50 tracking-widest uppercase mt-0.5">Incl. Tax</span>
                </div>
              </div>

              <div className="flex items-center gap-2 md:ml-4 shrink-0">
                <button className="bg-[#25D366] text-black px-4 md:px-6 py-2 md:py-3 rounded-full text-[10px] font-bold tracking-[0.2em] flex items-center gap-2 hover:bg-[#20b858] transition-colors uppercase">
                  <FaWhatsapp size={14} />
                  Enquire
                </button>
                <button className="bg-white text-black px-4 md:px-6 py-2 md:py-3 rounded-full text-[10px] font-bold tracking-[0.2em] flex items-center gap-2 hover:bg-gray-200 transition-colors uppercase">
                  Reserve <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
