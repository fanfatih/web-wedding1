'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function WeddingIllustration() {
  return (
    <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="w-full max-w-[200px] md:max-w-[300px] mx-auto mb-10 md:mb-16 z-10"
    >
      <Image 
        src="/images/tangan-cincin.png" // Ganti dengan path gambar aslimu di folder public
        alt="Wedding Illustration" 
        width={300} // Atur lebar asli gambar
        height={300} // Atur tinggi asli gambar
        className="w-full h-auto"
        priority // Biar loadingnya cepat
      />
    </motion.div>
  );
}