'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Fungsi bantu untuk format angka (0 -> 00, 9 -> 09)
const formatNumber = (num: number) => num < 10 ? `0${num}` : num;

export default function Countdown({ date }: { date: string }) {
  const [timeLeft, setTimeLeft] = useState<{days: number | string, hours: number | string, minutes: number | string, seconds: number | string} | null>(null);

  useEffect(() => {
    const weddingDate = new Date(date).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: formatNumber(Math.floor(difference / (1000 * 60 * 60 * 24))),
        hours: formatNumber(Math.floor((difference / (1000 * 60 * 60)) % 24)),
        minutes: formatNumber(Math.floor((difference / 1000 / 60) % 60)),
        seconds: formatNumber(Math.floor((difference / 1000) % 60)),
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000); // Update setiap detik

    return () => clearInterval(timer);
  }, [date]);

  if (!timeLeft) return <div className="text-gray-400 font-sans">Menghitung waktu...</div>;

  const timeBlocks = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex justify-center gap-2 md:gap-4 font-sans"
    >
      {timeBlocks.map((block, index) => (
        <motion.div 
            key={block.label}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-charcoal text-white rounded-xl p-3 md:p-5 text-center shadow-lg w-16 md:w-24 border border-sage/30"
        >
          <div className="text-2xl md:text-5xl font-extrabold tracking-tighter">{block.value}</div>
          <div className="text-[9px] md:text-xs uppercase tracking-widest text-sage/70 mt-1">{block.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}