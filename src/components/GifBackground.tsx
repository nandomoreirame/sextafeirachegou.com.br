import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface GifBackgroundProps {
  gif: string;
}

export function GifBackground({ gif }: GifBackgroundProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mql.matches);
  }, []);

  if (prefersReducedMotion || !gif) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={gif}
          src={`/gifs/${gif}`}
          alt=""
          className="h-full w-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          draggable={false}
        />
      </AnimatePresence>
    </div>
  );
}
