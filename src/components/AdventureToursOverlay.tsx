import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronDown, Plane } from 'lucide-react';

export function AdventureToursOverlay({ isOpen, onClose, onOpenMaldives, onOpenVietnam, onOpenBali }: { isOpen: boolean; onClose: () => void; onOpenMaldives?: () => void; onOpenVietnam?: () => void; onOpenBali?: () => void }) {
  const scrollToNext = () => {
    document.getElementById('adventure-tours-catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#0A0A0A] overflow-y-auto overflow-x-hidden no-scrollbar"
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
          <section className="relative h-screen w-full flex flex-col justify-center px-6 md:px-24">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=2003&auto=format&fit=crop" 
                alt="Adventure Tours" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
            </div>
            
            <div className="relative z-10 max-w-4xl mt-32">
              <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase block mb-4">
                Our Specialization
              </span>
              <h1 className="font-display text-7xl md:text-[8rem] lg:text-[10rem] font-bold text-white mb-6 tracking-tighter leading-none">
                Adventure Tours
              </h1>
              <p className="text-xl md:text-3xl text-white/70 italic font-light">
                Luxury at the edge.
              </p>
            </div>
            <div className="absolute bottom-12 right-12 flex items-center gap-4 cursor-pointer" onClick={scrollToNext}>
              <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase">Scroll</span>
              <ChevronDown size={20} className="text-white/50 animate-bounce" />
            </div>
          </section>

          {/* Catalog & Content */}
          <section id="adventure-tours-catalog" className="max-w-[1920px] mx-auto px-6 md:px-12 py-24">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 mb-32 items-center">
              <div className="w-full lg:w-1/2">
                <p className="text-xl md:text-2xl text-white/70 leading-relaxed font-light">
                  For those who demand more than a vacation. Our Extreme division manages the logistics for high-risk, high-reward adventures. Whether it's a private biking expedition across the Spiti Valley or a guided ascent of a 6,000m peak, our precision planning keeps you safe at the edge of the world.
                </p>
              </div>
              <div className="w-full lg:w-1/2">
                <div className="bg-[#111] border border-[#222] rounded-[2rem] p-8 md:p-12">
                  <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase block mb-8">Division Highlights</span>
                  <ul className="space-y-6">
                    {['Specialized Gear Logistics', 'Elite Mountain Guides', 'Off-Road Expeditions', 'Satellite Comms Support'].map((highlight, i) => (
                      <li key={i} className="flex items-center gap-4 text-white/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30 shrink-0" />
                        <span className="font-medium">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <div className="flex justify-between items-center mb-12">
                <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase">Best Destinations for Adventure Tours</span>
              </div>
              
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {/* Maldives Card */}
                <div onClick={onOpenMaldives} className="group relative h-[400px] lg:h-[500px] rounded-[3rem] overflow-hidden cursor-pointer border-2 border-transparent hover:border-white/20 transition-colors">
                  <div className="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2065&auto=format&fit=crop" alt="Maldives" className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute top-6 left-6 z-10">
                    <div className="px-4 py-2 rounded-full bg-[#2196F3] text-white text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-2">
                      <span className="text-white text-sm">☆</span> Bestseller
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-8 z-10 flex flex-col justify-end">
                    <h3 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">Maldives</h3>
                    <div className="flex justify-between items-end">
                      <div className="flex flex-col gap-1">
                        <span className="text-lg font-bold text-white italic">4 Nights</span>
                        <span className="text-lg font-bold text-white italic">5 Days</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mt-2">Duration</span>
                      </div>
                      <div className="flex flex-col text-right gap-1">
                        <span className="text-2xl lg:text-3xl font-display font-bold text-white">From ₹1,06,500</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase text-right">Per Person</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bali Card */}
                <div onClick={onOpenBali} className="group relative h-[400px] lg:h-[500px] rounded-[3rem] overflow-hidden cursor-pointer border-2 border-transparent hover:border-white/20 transition-colors">
                  <div className="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop" alt="Bali" className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute top-6 left-6 z-10">
                    <div className="px-4 py-2 rounded-full bg-[#FFB74D] text-black text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-2">
                      <span className="text-black text-sm">✦</span> Trending
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-8 z-10 flex flex-col justify-end">
                    <h3 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">Bali</h3>
                    <div className="flex justify-between items-end">
                      <div className="flex flex-col gap-1">
                        <span className="text-lg font-bold text-white italic">3 Nights</span>
                        <span className="text-lg font-bold text-white italic">4 Days</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mt-2">Duration</span>
                      </div>
                      <div className="flex flex-col text-right gap-1">
                        <span className="text-2xl lg:text-3xl font-display font-bold text-white">From ₹82,950</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase text-right">Per Person</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vietnam Card */}
                <div onClick={onOpenVietnam} className="group relative h-[400px] lg:h-[500px] rounded-[3rem] overflow-hidden cursor-pointer border-2 border-transparent hover:border-white/20 transition-colors">
                  <div className="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070&auto=format&fit=crop" alt="Vietnam" className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute top-6 left-6 z-10">
                    <div className="px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-2">
                      <span className="text-pink-600">🏷️</span> Super Saver
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 z-10">
                    <div className="w-10 h-10 rounded-full bg-[#00E676] text-white font-bold text-xs flex items-center justify-center">
                      -9%
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-8 z-10 flex flex-col justify-end">
                    <h3 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">Vietnam</h3>
                    <div className="flex justify-between items-end">
                      <div className="flex flex-col gap-1">
                        <span className="text-lg font-bold text-white italic">3 Nights</span>
                        <span className="text-lg font-bold text-white italic">4 Days</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mt-2">Duration</span>
                      </div>
                      <div className="flex flex-col text-right gap-1">
                        <span className="text-xs text-white/50 line-through text-right">₹1,19,500</span>
                        <span className="text-2xl lg:text-3xl font-display font-bold text-white">From ₹1,09,000</span>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase text-right">Per Person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Banner */}
            <div className="bg-[#111] border border-[#222] rounded-[3rem] p-8 md:p-12 lg:p-16 flex flex-col md:flex-row gap-8 items-center justify-between">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Seeking a Different Destination?</h3>
                <p className="text-white/50 text-sm md:text-base">Share your dream destination, and our curators will handle the rest.</p>
              </div>
              <button className="px-8 py-4 rounded-full bg-white text-black text-[10px] tracking-[0.2em] font-bold uppercase hover:bg-gray-200 transition-colors shrink-0">
                Design Your Own Journey
              </button>
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
