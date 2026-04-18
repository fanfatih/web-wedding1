'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Particle = ({ type }: { type: 'petal' | 'sparkle' }) => {
  const size = type === 'petal' ? Math.random() * 8 + 4 : Math.random() * 2 + 1;
  const color = type === 'petal' ? 'rgba(157, 180, 163, 0.4)' : 'rgba(212, 175, 55, 0.3)';
  const duration = Math.random() * 6 + 4;
  const delay = Math.random() * 3;
  const startY = Math.random() * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: `${startY}%`, x: type === 'sparkle' ? 0 : 0 }}
      animate={{
        opacity: [0, 0.8, 0],
        y: [`${startY}%`, `${startY - 15}%`],
        x: type === 'sparkle' ? [-20, 20] : [-5, 5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute rounded-full pointer-events-none z-0"
      style={{
        width: size, height: size,
        backgroundColor: color,
        boxShadow: type === 'sparkle' ? `0 0 10px 2px ${color}` : 'none'
      }}
    />
  );
};

export default function WeddingDecorations() {
  // --- PENANGKAL HYDRATION ERROR ---
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null; 
  // ----------------------------------

  const leftParticles = Array.from({ length: 15 });
  const rightParticles = Array.from({ length: 15 });

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute top-0 left-0 w-1/12 h-full">
        {leftParticles.map((_, i) => <Particle key={`left-${i}`} type={i % 3 === 0 ? 'sparkle' : 'petal'} />)}
      </div>
      <div className="absolute top-0 right-0 w-1/12 h-full">
        {rightParticles.map((_, i) => <Particle key={`right-${i}`} type={i % 3 === 0 ? 'sparkle' : 'petal'} />)}
      </div>
    </div>
  );
}