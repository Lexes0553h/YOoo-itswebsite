import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { Plane } from 'lucide-react';

function MagneticButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.7, y: middleY * 0.7 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 100, damping: 10, mass: 0.1 }}
      className={`relative ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function Navbar() {
  const navItems = ["NEW JOURNEY", "DESTINATIONS", "SERVICES", "ABOUT US", "TRACK YOUR BOOKING"];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-6 text-white w-full max-w-[1920px] mx-auto pointer-events-none">
      <a href="/" className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full pointer-events-auto">
        <span className="font-display italic text-2xl font-bold">TouraLuxe</span>
        <Plane size={16} className="-rotate-45" />
      </a>

      <nav className="hidden md:flex items-center gap-4 lg:gap-10 pointer-events-auto">
        {navItems.map((item) => (
          <MagneticButton key={item}>
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.2em] hover:text-[#D4AF37] transition-colors uppercase">
              {item}
            </span>
          </MagneticButton>
        ))}
      </nav>

      <MagneticButton className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full text-[10px] md:text-xs font-bold tracking-[0.15em] hover:scale-105 transition-transform uppercase pointer-events-auto">
        BOOK NOW
      </MagneticButton>
    </header>
  );
}
