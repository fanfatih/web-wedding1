'use client';
import { useEffect, useRef } from 'react';
import { Music, Music2 } from 'lucide-react';
import { motion } from 'framer-motion';

// Menambahkan props musicUrl
export default function MusicPlayer({ isPlaying, setIsPlaying, musicUrl }: { isPlaying: boolean, setIsPlaying: (val: boolean) => void, musicUrl: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Playback blocked:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Jika di admin URL musik dikosongkan, jangan tampilkan tombol musiknya
  if (!musicUrl) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <audio ref={audioRef} loop src={musicUrl} />
      
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsPlaying(!isPlaying)}
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ${
          isPlaying ? 'bg-sage text-white animate-spin-slow' : 'bg-white text-charcoal'
        }`}
      >
        {isPlaying ? <Music size={20} /> : <Music2 size={20} />}
      </motion.button>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}