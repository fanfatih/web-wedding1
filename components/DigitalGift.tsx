'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Gift } from 'lucide-react';

export default function DigitalGift({ banks, qrisUrl }: { banks: any[], qrisUrl: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (rekening: string, index: number) => {
    navigator.clipboard.writeText(rekening);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000); 
  };

  return (
    <div className="relative max-w-lg mx-auto text-center px-4">
      
      {/* Tombol dengan sentuhan transparan & estetik */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-20 inline-flex items-center gap-2 px-8 py-4 bg-charcoal/90 backdrop-blur-md text-white rounded-full font-sans text-sm tracking-[0.2em] uppercase hover:bg-softgold transition-all duration-500 shadow-lg shadow-charcoal/20"
      >
        <Gift size={18} />
        {isOpen ? 'Tutup Kado Digital' : 'Kirim Kado Digital'}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden relative z-10"
          >
            {/* DEKORASI BACKGROUND KACA (BLOBS) */}
            <div className="absolute top-10 left-0 w-48 h-48 bg-sage/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse z-0"></div>
            <div className="absolute bottom-10 right-0 w-48 h-48 bg-softgold/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse z-0" style={{ animationDelay: '1.5s' }}></div>

            {/* KOTAK KADO DIGITAL (GLASSMORPHISM) */}
            <div className="relative z-10 bg-white/40 backdrop-blur-xl p-8 rounded-[2rem] shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] border border-white/60 text-left">
              <h4 className="font-serif text-2xl text-charcoal mb-6 text-center">Bank Transfer</h4>
              
              {banks.length > 0 ? (
                banks.map((bank, index) => (
                  <div key={index} className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl mb-4 border border-white/50 text-center transition-all hover:bg-white/70">
                    <p className="font-sans text-xs uppercase tracking-widest text-charcoal/60 mb-2">{bank.nama_bank} a.n {bank.atas_nama}</p>
                    <p className="font-serif text-2xl text-charcoal mb-4 tracking-widest">{bank.nomor_rekening}</p>
                    
                    <button 
                      onClick={() => handleCopy(bank.nomor_rekening, index)}
                      className="inline-flex items-center gap-2 px-6 py-2 bg-charcoal/80 backdrop-blur-md text-white rounded-full font-sans text-xs uppercase tracking-widest hover:bg-softgold transition-all"
                    >
                      {copiedIndex === index ? <Check size={14} /> : <Copy size={14} />}
                      {copiedIndex === index ? 'Berhasil Disalin' : 'Salin Rekening'}
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-center text-sm text-gray-500 mb-6">Belum ada data rekening.</p>
              )}

              {qrisUrl && (
                <>
                  <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-charcoal/10"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      {/* Background teks disesuaikan agar menyatu dengan kaca */}
                      <span className="px-4 bg-transparent text-charcoal/50 font-sans italic">atau pakai QRIS</span>
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    {/* Frame kaca untuk QRIS */}
                    <div className="inline-block p-4 bg-white/60 backdrop-blur-sm border border-white/50 rounded-3xl mb-4 shadow-sm">
                      <img src={qrisUrl} alt="QRIS Code" className="w-48 h-48 mx-auto rounded-xl object-contain mix-blend-multiply" />
                    </div>
                    <p className="font-sans text-xs text-charcoal/60">Scan QRIS di atas</p>
                  </div>
                </>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}