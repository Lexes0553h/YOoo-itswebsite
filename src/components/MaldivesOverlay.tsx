import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { X, Plane, Clock, Compass, CheckCircle2, XCircle, ChevronDown, ChevronUp, ArrowRight, ChevronRight, Download } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useEffect, useState, useRef } from 'react';

export function MaldivesOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [showSummary, setShowSummary] = useState(false);


  const scrollToNext = () => {
    const el = document.getElementById('maldives-vision');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 z-[110] bg-[#0A0A0A] overflow-y-auto no-scrollbar pointer-events-auto"
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 md:p-8 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
          <div className="bg-white text-black px-4 py-2 rounded-full pointer-events-auto flex items-center gap-2">
            <span className="font-display italic text-xl font-bold">TouraLuxe</span>
            <Plane size={14} className="-rotate-45" />
          </div>
            <button 
              onClick={onClose}
              className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors pointer-events-auto"
            >
              <X size={20} />
            </button>
          </div>

          {/* Hero */}
          <section className="relative h-screen w-full flex flex-col items-center justify-center pt-20">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2065&auto=format&fit=crop" 
                alt="Maldives" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-[#0A0A0A]" />
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center px-6">
              <h1 className="font-display text-7xl md:text-[9rem] lg:text-[12rem] font-bold text-white mb-8 tracking-tighter">
                Maldives
              </h1>
              
              <div className="flex items-center justify-center gap-4 mb-8 w-full max-w-sm mx-auto">
                <div className="h-[1px] flex-1 bg-white/20" />
                <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase whitespace-nowrap">Best For</span>
                <div className="h-[1px] flex-1 bg-white/20" />
              </div>
              
              <div className="flex flex-wrap gap-4 justify-center">
                {['LUXURY HONEYMOONS', 'LUXURY TOURS', 'GROUP TRIPS'].map(tag => (
                  <div key={tag} className="px-6 py-3 rounded-full border border-white/20 text-white/70 text-[10px] tracking-[0.2em] font-bold uppercase backdrop-blur-sm">
                    {tag}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 flex flex-col items-center gap-4 cursor-pointer relative z-10" onClick={scrollToNext}>
              <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase">Scroll</span>
              <ChevronDown size={20} className="text-white/50 animate-bounce" />
            </div>
          </section>

          {/* Vision */}
          <section id="maldives-vision" className="max-w-6xl mx-auto px-6 py-32 text-center">
            <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase block mb-8">The Vision</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-16">
              Crystal waters, crystal memories..<br/>with TouraLuxe!
            </h2>
            <div className="flex justify-center mb-16">
              <div className="px-8 py-4 rounded-full border border-white/10 text-white/70 text-sm tracking-widest uppercase flex items-center gap-3">
                <span className="text-[10px] font-bold text-white/50">BEST FOR:</span>
                <span className="font-bold text-white">Solo</span> <span className="text-white/30">•</span> 
                <span className="font-bold text-white">Couple</span> <span className="text-white/30">•</span> 
                <span className="font-bold text-white">Group</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="bg-[#111] border border-[#222] rounded-[2rem] p-8 max-w-sm w-full text-left">
                <div className="text-[#E7A801] mb-4">
                  <Clock size={24} />
                </div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase block mb-2">Duration</span>
                <h3 className="text-2xl font-bold font-display text-white">4 Nights 5 Days</h3>
              </div>
            </div>
          </section>

          {/* Itinerary */}
          <section className="max-w-6xl mx-auto px-6 py-32">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
              <div>
                <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase block mb-4">Itinerary</span>
                <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight">
                  Day by Day Plan.
                </h2>
              </div>
              <button className="px-6 py-4 rounded-full border border-white/20 text-white flex items-center gap-3 hover:bg-white hover:text-black transition-colors">
                <span className="text-[#E7A801]"><Download size={18} className="text-current" /></span>
                <span className="text-[10px] tracking-[0.2em] font-bold uppercase">View Itinerary Flyer</span>
              </button>
            </div>
          </section>

          {/* Investment */}
          <section className="max-w-6xl mx-auto px-6 py-32">
            <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase block mb-4">Investment</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-16">
              Pricing Details.
            </h2>
            
            <div className="bg-[#111] border border-[#222] rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 lg:items-center justify-between">
              <div>
                <h3 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">From ₹1,06,500</h3>
                <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-white/50 uppercase">
                  Per Person • Incl. Tax + Flight Est.
                </span>
              </div>
              
              <div className="bg-black border border-white/10 rounded-[2rem] p-8 w-full lg:w-[400px]">
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase block mb-8">Manifest Breakdown</span>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-white">Base (Land)</span>
                    <span className="text-white font-bold">₹90,000</span>
                  </div>
                  <div className="flex justify-between items-center text-[#2196F3]">
                    <span className="flex items-center gap-2"><Plane size={14} className="-rotate-45" /> Flights</span>
                    <span className="font-bold">+₹12,000</span>
                  </div>
                  <div className="flex justify-between items-center text-[#00E676]">
                    <span>Taxes (GST 5%)</span>
                    <span className="font-bold">+₹4,500</span>
                  </div>
                </div>
                <hr className="border-white/10 my-8" />
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase block">Total</span>
                  <span className="text-xl font-display font-bold text-white">From ₹1,06,500</span>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="max-w-6xl mx-auto px-6 py-32 text-center pb-48 border-t border-white/10">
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
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#111] border-b border-r border-[#222] rotate-45"></div>
                  
                  <div className="flex flex-col gap-5 text-left relative z-10">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#E7A801]">✨</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[#E7A801] uppercase">Journey Summary</span>
                      </div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-2xl font-bold font-display text-white leading-none mb-1">Maldives</h3>
                          <p className="text-sm italic text-white/50">MALDIVE ISLANDS, MALDIVES</p>
                        </div>
                        <div className="px-3 py-1.5 rounded-full border border-white/20 text-[10px] font-bold text-white uppercase">
                          4 Nights 5 Days
                        </div>
                      </div>
                    </div>
                    <hr className="border-white/10" />
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2 block">The Soul of the Journey</span>
                      <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                        Every day is an unwritten chapter of your life's greatest story. Handcrafted to evoke wonder for <span className="font-bold text-white">Solo, Couple, Group</span>.
                      </p>
                    </div>
                    <hr className="border-white/10" />
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-1 block">Investment Total</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-baseline gap-1 justify-end">
                          <span className="text-lg md:text-xl font-bold text-[#00E676]">From ₹1,06,500</span>
                          <span className="text-[10px] md:text-xs text-white/50">/ traveler</span>
                        </div>
                        <span className="text-[8px] md:text-[10px] font-bold tracking-widest text-white/50 uppercase mt-1 block">Incl. Tax + Flight Est.</span>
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
                    <span className="text-xl md:text-2xl font-bold font-display">₹1,06,500</span>
                  </div>
                </div>
                <div className="flex flex-col border-l border-white/10 pl-4 md:pl-6 ml-4 md:ml-6 hidden sm:flex">
                  <span className="text-[8px] text-white/50 tracking-widest uppercase">/ Person</span>
                  <span className="text-[8px] text-white/50 tracking-widest uppercase mt-0.5">Incl. Tax + Flight Est.</span>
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
