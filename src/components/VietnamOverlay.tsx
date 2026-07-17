import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { X, Plane, Clock, Compass, CheckCircle2, XCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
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

export function VietnamOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [expandedDay, setExpandedDay] = useState<string>("D1");
  const [showSummary, setShowSummary] = useState(false);


  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "100%" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[100] bg-[#0A0A0A] overflow-y-auto overflow-x-hidden no-scrollbar text-white pointer-events-auto"
      >
        {/* Top Nav */}
        <div className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-[110] pointer-events-none">
          <div className="bg-white text-black px-4 py-2 rounded-full pointer-events-auto flex items-center gap-2">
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
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0A0A0A]"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center w-full px-6">
            <h1 className="text-[15vw] md:text-[12vw] font-display font-bold leading-none tracking-tight text-white/90">Vietnam</h1>
            
            <div className="flex flex-col items-center mt-8 md:mt-12">
              <div className="flex items-center justify-center gap-4 mb-8 w-full max-w-sm mx-auto">
                <div className="h-[1px] flex-1 bg-white/20" />
                <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase whitespace-nowrap">Best For</span>
                <div className="h-[1px] flex-1 bg-white/20" />
              </div>
              <div className="flex flex-wrap justify-center gap-2 md:gap-4 max-w-2xl">
                {["Luxury Honeymoons", "Luxury Tours", "Group Trips", "MICE Events"].map(tag => (
                  <span key={tag} className="px-4 py-2 rounded-full border border-white/20 text-[10px] md:text-xs font-bold tracking-widest uppercase bg-black/20 backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 cursor-pointer relative z-10" onClick={() => document.getElementById('vietnam-vision')?.scrollIntoView({ behavior: 'smooth' })}>
            <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase">Scroll</span>
            <ChevronDown size={20} className="text-white/50 animate-bounce" />
          </div>
        </section>

        {/* The Vision */}
        <section className="max-w-6xl mx-auto px-6 py-24 flex flex-col items-center text-center">
          <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-6">The Vision</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold max-w-4xl leading-tight mb-8">
            Experience Vietnam with TouraLuxe
          </h2>
          
          <div className="px-6 py-2 rounded-full border border-white/10 bg-[#111] text-sm mb-16">
            <span className="text-white/50 text-[10px] md:text-xs font-bold tracking-widest uppercase mr-2">Best For:</span>
            <span className="font-bold text-sm">Solo • Couple • Groups</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="bg-[#111] border border-[#222] rounded-3xl p-8 flex flex-col items-start text-left hover:border-white/20 transition-colors">
              <Clock className="text-[#D4AF37] mb-6" size={24} />
              <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2">Duration</span>
              <span className="text-xl font-bold">3 Nights 4 Days</span>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-3xl p-8 flex flex-col items-start text-left hover:border-white/20 transition-colors">
              <Compass className="text-[#2196F3] mb-6" size={24} />
              <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2">Season</span>
              <span className="text-xl font-bold">Dec-May & Jun-Jul</span>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-3xl p-8 flex flex-col items-start text-left hover:border-white/20 transition-colors">
              <Plane className="text-[#00BCD4] mb-6" size={24} />
              <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2">Flights</span>
              <span className="text-xl font-bold">Included</span>
            </div>
          </div>
        </section>

        {/* Highlights & Terms */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#111] border border-[#222] rounded-3xl p-8 md:p-12">
              <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-8 block">Highlights</span>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/50 mt-2 shrink-0" />
                  <span className="text-xl font-medium">The experience you'll never forget!</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-[#111] border border-[#222] rounded-3xl p-8 md:p-10">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#00E676] uppercase mb-6 block">Inclusions</span>
                <div className="flex flex-wrap gap-3">
                  {["Air Tickets", "Private Transport", "Breakfast"].map(item => (
                    <div key={item} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 flex items-center gap-2 text-sm font-medium">
                      <CheckCircle2 size={16} className="text-[#00E676]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1A0505] border border-[#331111] rounded-3xl p-8 md:p-10">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#FF5252] uppercase mb-6 block">Exclusions</span>
                <div className="flex flex-wrap gap-3">
                  {["Lunch, Dinner", "Any other activity costs"].map(item => (
                    <div key={item} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 flex items-center gap-2 text-sm font-medium">
                      <XCircle size={16} className="text-[#FF5252]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Best Time to Visit */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="bg-[#111] border border-[#222] rounded-3xl p-8 md:p-12">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-6 block">Best Time To Visit</span>
            <p className="text-lg text-white/70 max-w-3xl mb-12 italic">
              Gain deep insight into the regional weather, pricing tiers, and unique cultural events across travel seasons.
            </p>

            <div className="space-y-4">
              <div className="border border-[#333] rounded-2xl overflow-hidden">
                <div className="p-6 flex flex-col md:flex-row md:items-center justify-between cursor-pointer bg-white/5 gap-4 md:gap-0">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                    <span className="px-4 py-1.5 rounded-full bg-[#1A3A5A] text-[#64B5F6] text-[10px] font-bold tracking-widest uppercase self-start md:self-auto">Dec-May</span>
                    <span className="font-bold text-lg">is Optimal Season</span>
                  </div>
                  <ChevronUp size={20} className="text-white/50 hidden md:block" />
                </div>
                <div className="p-6 border-t border-[#333]">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-4 block">What to expect</span>
                  <ul className="space-y-2 text-sm text-white/80">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFC107]" />
                      Peak Season
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border border-[#333] rounded-2xl overflow-hidden">
                <div className="p-6 flex flex-col md:flex-row md:items-center justify-between cursor-pointer hover:bg-white/5 transition-colors gap-4 md:gap-0">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                    <span className="px-4 py-1.5 rounded-full bg-[#1A3A5A] text-[#64B5F6] text-[10px] font-bold tracking-widest uppercase self-start md:self-auto">Jun-Jul</span>
                    <span className="font-bold text-lg">is Optimal Season</span>
                  </div>
                  <ChevronDown size={20} className="text-white/50 hidden md:block" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Route */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="bg-[#111] border border-[#222] rounded-3xl p-8 md:p-12">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-4 block">The Route</span>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-12">Destinations Covered</h2>

            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              {[
                { step: 1, name: "Hanoi" },
                { step: 2, name: "Ha Long Bay" },
                { step: 3, name: "Hoi An" },
                { step: 4, name: "Ho Chi Minh City" }
              ].map((dest, i, arr) => (
                <div key={dest.step} className="flex items-center gap-4 lg:gap-6">
                  <div className="flex items-center gap-3 px-6 py-3 rounded-full border border-[#333] bg-white/5">
                    <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center text-[10px] font-bold">
                      {dest.step}
                    </span>
                    <span className="font-bold text-sm md:text-base">{dest.name}</span>
                  </div>
                  {i < arr.length - 1 && <ArrowRight size={16} className="text-white/30 hidden md:block" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Itinerary */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-4 block">Itinerary</span>
          <h2 className="text-5xl md:text-7xl font-bold font-display mb-12">Day by Day Plan.</h2>

          <div className="space-y-4">
            {[
              { day: "D1", title: "Arrival in Paradise", img: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070&auto=format&fit=crop", details: "Dinner in Resort" },
              { day: "D2", title: "Sightseeing", img: "https://images.unsplash.com/photo-1555921015-5532091f6026?q=80&w=2070&auto=format&fit=crop", details: "Explore the ancient city" },
              { day: "D3", title: "Shopping", img: "https://images.unsplash.com/photo-1498654200943-1088dd4438ae?q=80&w=2070&auto=format&fit=crop", details: "Local markets and boutiques" },
              { day: "D4", title: "Visit Golden Bridge", img: "https://images.unsplash.com/photo-1582650543789-98363dbb4ef8?q=80&w=2070&auto=format&fit=crop", details: "Ba Na Hills exploration" },
              { day: "D5", title: "Night Party", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2074&auto=format&fit=crop", details: "Experience vibrant nightlife" },
              { day: "D6", title: "Return", img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop", details: "Transfer to airport" }
            ].map(day => {
              const isExpanded = expandedDay === day.day;
              return (
                <div key={day.day} className={`bg-[#151515] border rounded-3xl overflow-hidden transition-colors ${isExpanded ? 'border-[#5D4810]' : 'border-[#222]'}`}>
                  <div 
                    className="p-6 md:p-8 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
                    onClick={() => setExpandedDay(isExpanded ? "" : day.day)}
                  >
                    <div className="flex items-center gap-6">
                      <span className={`w-12 h-12 shrink-0 rounded-full border flex items-center justify-center text-xs font-bold transition-colors ${isExpanded ? 'border-[#E7A801] text-[#E7A801]' : 'border-[#E7A801] text-[#E7A801] bg-white/5'}`}>{day.day}</span>
                      <span className="text-xl md:text-2xl font-bold font-display">{day.title}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center shrink-0 ml-4">
                      {isExpanded ? <ChevronUp size={16} className="text-[#E7A801]" /> : <ChevronDown size={16} className="text-white/50" />}
                    </div>
                  </div>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 md:px-8 pb-8">
                          <div className="w-full h-[250px] md:h-[400px] rounded-2xl overflow-hidden mb-6 relative group cursor-pointer">
                            <img src={day.img} alt={day.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          </div>
                          <div className="flex items-center gap-3 text-white/70">
                            <span className="w-1.5 h-1.5 rounded-full border border-[#E7A801]" />
                            <span className="text-sm md:text-base">{day.details}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pricing Details */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-4 block">Investment</span>
          <h2 className="text-5xl md:text-7xl font-bold font-display mb-12">Pricing Details.</h2>

          <div className="bg-[#111] border border-[#222] rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row gap-12 justify-between items-center">
            <div className="flex flex-col items-start w-full lg:w-1/2">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xl md:text-2xl text-white/30 line-through font-bold">₹119,500</span>
                <span className="px-3 py-1 rounded-full bg-[#0A2E1A] text-[#25D366] text-[10px] md:text-xs font-bold tracking-widest border border-[#25D366]/20">SAVE 9%</span>
              </div>
              <div className="flex items-baseline gap-4 mb-6 w-full">
                <span className="text-4xl sm:text-6xl lg:text-[5rem] font-display font-bold leading-none tracking-tight">From ₹1,09,000</span>
              </div>
              <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Per Person • Incl. Tax & RT Flights</span>
            </div>

            <div className="w-full lg:w-[450px] bg-black border border-[#222] rounded-2xl p-6 md:p-8 shrink-0">
              <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-8 block">Manifest Breakdown</span>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span>Base (Land)</span>
                  <span>₹80,000</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-[#64B5F6]">
                  <span className="flex items-center gap-2"><Plane size={14}/> Flights</span>
                  <span>+₹25,000</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-[#00E676]">
                  <span>Taxes (GST 5%)</span>
                  <span>+₹4,000</span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#333] flex justify-between items-center">
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Total</span>
                <span className="text-xl md:text-2xl font-bold">From ₹1,09,000</span>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-4xl mx-auto px-6 py-24 pb-48 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-display mb-16 md:mb-20 leading-tight text-white/90">
            Your journey begins here. A fully tailored, immersive sanctuary crafted entirely for your desires.
          </h2>

          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
            <div className="flex flex-col items-center gap-6 group cursor-pointer">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                <ArrowRight size={32} />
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
                        <h3 className="text-2xl font-bold font-display text-white leading-none mb-1">Vietnam</h3>
                        <p className="text-sm italic text-white/50">Vietnam-Timeless charm</p>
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
                      Every day is an unwritten chapter of your life's greatest story. Handcrafted to evoke wonder for <span className="font-bold text-white">Solo, Couple, Groups</span>, this sanctuary is best explored during the <span className="font-bold text-[#E7A801]">Dec-May & Jun-Jul</span> to capture local magic at its peak. Premium transfers and regional flight connections are <span className="font-bold text-[#2196F3]">fully inclusive</span>.
                    </p>
                  </div>

                  <hr className="border-white/10" />

                  {/* Destinations */}
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2 block">Destinations Covered</span>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] md:text-xs font-medium text-white/80">
                      <span className="px-2 py-1 bg-white/5 rounded-md border border-white/10">Hanoi</span>
                      <span className="text-white/30">/</span>
                      <span className="px-2 py-1 bg-white/5 rounded-md border border-white/10">Ha Long Bay</span>
                      <span className="text-white/30">/</span>
                      <span className="px-2 py-1 bg-white/5 rounded-md border border-white/10">Hoi An</span>
                      <span className="text-white/30">/</span>
                      <span className="px-2 py-1 bg-white/5 rounded-md border border-white/10">Ho Chi Minh City</span>
                    </div>
                  </div>

                  <hr className="border-white/10" />

                  {/* Highlights & Inclusions */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-3 block">Highlights</span>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-xs text-white/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E7A801] mt-1 shrink-0" />
                          The experience you'll never forget!
                        </li>
                      </ul>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-3 block">Inclusions</span>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-xs text-white/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] mt-1 shrink-0" />
                          Air Tickets
                        </li>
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
                      <span className="text-[10px] md:text-xs italic text-white/50">Subject to tier options</span>
                    </div>
                    <div className="text-right">
                      <div className="flex items-baseline gap-1 justify-end">
                        <span className="text-lg md:text-xl font-bold text-[#00E676]">₹1,09,000</span>
                        <span className="text-[10px] md:text-xs text-white/50">/ traveler</span>
                      </div>
                      <span className="text-[8px] md:text-[10px] font-bold tracking-widest text-white/50 uppercase mt-1 block">Incl. Tax & RT Flights</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-[#111] border border-[#222] rounded-full p-2 pl-4 md:pl-8 flex items-center gap-4 md:gap-8 shadow-2xl w-full overflow-x-auto no-scrollbar pointer-events-auto">
            <div className="flex flex-col shrink-0 hidden sm:flex">
              <span className="text-[8px] font-bold tracking-[0.2em] text-white/50 uppercase">Investment</span>
              <div className="flex items-baseline gap-2">
                <span className="text-[10px] text-white/50">FROM</span>
                <span className="text-lg md:text-2xl font-bold font-display">₹1,09,000</span>
              </div>
            </div>
            
            <div className="flex flex-col border-l border-white/10 pl-4 md:pl-8 shrink-0 hidden lg:flex">
              <div className="flex items-center gap-2 text-[8px] font-bold tracking-wider">
                <span className="text-white/50 uppercase">/ Person</span>
                <span className="text-white/30 line-through">₹119,500</span>
                <span className="text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded-sm">SAVE 9%</span>
              </div>
              <span className="text-[8px] text-white/30 tracking-wider uppercase mt-1">Incl. Tax & RT Flights</span>
            </div>

            <div className="flex items-center gap-2 md:ml-4 shrink-0">
              <button className="bg-[#25D366] text-black px-4 md:px-6 py-2 md:py-3 rounded-full text-[10px] font-bold tracking-[0.2em] flex items-center gap-2 hover:bg-[#20b858] transition-colors">
                <FaWhatsapp size={14} />
                ENQUIRE
              </button>
              <button className="bg-white text-black px-4 md:px-6 py-2 md:py-3 rounded-full text-[10px] font-bold tracking-[0.2em] flex items-center gap-2 hover:bg-gray-200 transition-colors">
                RESERVE <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
