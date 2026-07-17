import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-background-primary)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <h1 className="font-sans text-5xl md:text-7xl font-bold tracking-[0.2em] text-white">
            TOURALUXE
          </h1>
          <div className="flex items-center gap-4 text-[var(--color-text-muted)] text-[10px] tracking-widest font-mono">
            <span>AUTHENTIC EXCELLENCE</span>
            <span className="w-8 h-[1px] bg-white/20" />
            <span>{Math.min(progress, 100)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
