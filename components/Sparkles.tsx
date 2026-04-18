'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Sparkles() {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // Membuat 30 partikel debu emas dengan posisi dan kecepatan acak
    const generateParticles = () => {
      return Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100, // Posisi X acak (0-100%)
        y: Math.random() * 100, // Posisi Y acak (0-100%)
        size: Math.random() * 3 + 1, // Ukuran acak (1px - 4px)
        duration: Math.random() * 4 + 3, // Kecepatan melayang acak (3-7 detik)
        delay: Math.random() * 3 // Jeda muncul acak
      }));
    };
    setParticles(generateParticles());
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, top: `${p.y}%`, left: `${p.x}%` }}
          animate={{
            opacity: [0, 0.8, 0], // Muncul perlahan lalu hilang
            top: [`${p.y}%`, `${p.y - 15}%`] // Melayang ke atas sejauh 15%
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute rounded-full bg-softgold shadow-[0_0_8px_2px_rgba(212,175,55,0.4)]"
          style={{ width: p.size, height: p.size }}
        />
      ))}
    </div>
  );
}