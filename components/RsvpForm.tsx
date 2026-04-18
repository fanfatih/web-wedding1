'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';

export default function RsvpForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    nama_tamu: '',
    status_kehadiran: 'Hadir',
    jumlah_orang: 1,
    pesan_dan_doa: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { error } = await supabase.from('daftar_tamu_rsvp').insert([formData]);

    setIsSubmitting(false);
    if (error) {
      alert('Maaf, terjadi kesalahan saat mengirim data. Silakan coba lagi.');
      console.error(error);
    } else {
      setIsSuccess(true);
      setFormData({ nama_tamu: '', status_kehadiran: 'Hadir', jumlah_orang: 1, pesan_dan_doa: '' });
    }
  };

  if (isSuccess) {
    return (
      <div className="relative max-w-lg mx-auto mt-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center py-12 px-6 rounded-[2rem] backdrop-blur-lg bg-white/40 border border-white/60 shadow-xl"
        >
          <h3 className="text-3xl font-serif text-softgold mb-4 italic">Terima Kasih</h3>
          <p className="font-sans text-sm text-charcoal/80 leading-relaxed">Konfirmasi kehadiran dan doa restu Anda telah kami simpan.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative max-w-lg mx-auto">
      
      {/* DEKORASI BACKGROUND UNTUK EFEK KACA */}
      <div className="absolute -top-10 -left-10 w-64 h-64 bg-softgold/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse z-0"></div>
      <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-sage/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse z-0" style={{ animationDelay: '2s' }}></div>

      {/* KOTAK FORM UTAMA (GLASSMORPHISM) */}
      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
        onSubmit={handleSubmit} 
        className="relative z-10 text-left p-8 md:p-10 rounded-[2rem] backdrop-blur-xl bg-white/40 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]"
      >
        <div className="text-center mb-8">
          <h3 className="text-3xl font-serif text-charcoal mb-2">RSVP</h3>
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-softgold">Kehadiran & Ucapan</p>
        </div>
        
        <div className="space-y-6">
          
          {/* Input Nama */}
          <div>
            <label className="block ml-2 mb-2 text-xs font-sans uppercase tracking-widest text-charcoal/60">
              Nama Lengkap
            </label>
            <input 
              type="text" required
              value={formData.nama_tamu}
              onChange={(e) => setFormData({...formData, nama_tamu: e.target.value})}
              className="w-full px-5 py-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/50 focus:bg-white/80 focus:outline-none focus:border-softgold focus:ring-1 focus:ring-softgold font-serif text-lg text-charcoal transition-all placeholder:font-sans placeholder:text-sm placeholder:text-charcoal/30"
              placeholder="Tulis nama Anda di sini..." 
            />
          </div>

          {/* Baris Dropdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block ml-2 mb-2 text-xs font-sans uppercase tracking-widest text-charcoal/60">
                Kehadiran
              </label>
              <select 
                value={formData.status_kehadiran}
                onChange={(e) => setFormData({...formData, status_kehadiran: e.target.value})}
                className="w-full px-5 py-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/50 focus:bg-white/80 focus:outline-none focus:border-softgold focus:ring-1 focus:ring-softgold font-serif text-base text-charcoal transition-all cursor-pointer appearance-none"
              >
                <option value="Hadir">Akan Hadir</option>
                <option value="Tidak Hadir">Tidak Hadir</option>
                <option value="Ragu-ragu">Masih Ragu</option>
              </select>
            </div>

            <div>
              <label className="block ml-2 mb-2 text-xs font-sans uppercase tracking-widest text-charcoal/60">
                Jumlah Tamu
              </label>
              <select 
                value={formData.jumlah_orang}
                onChange={(e) => setFormData({...formData, jumlah_orang: Number(e.target.value)})}
                className="w-full px-5 py-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/50 focus:bg-white/80 focus:outline-none focus:border-softgold focus:ring-1 focus:ring-softgold font-serif text-base text-charcoal transition-all cursor-pointer appearance-none"
              >
                <option value={1}>1 Orang</option>
                <option value={2}>2 Orang</option>
              </select>
            </div>
          </div>

          {/* Textarea Pesan */}
          <div>
            <label className="block ml-2 mb-2 text-xs font-sans uppercase tracking-widest text-charcoal/60">
              Pesan & Doa
            </label>
            <textarea 
              required
              rows={3}
              value={formData.pesan_dan_doa}
              onChange={(e) => setFormData({...formData, pesan_dan_doa: e.target.value})}
              className="w-full px-5 py-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/50 focus:bg-white/80 focus:outline-none focus:border-softgold focus:ring-1 focus:ring-softgold font-serif text-lg text-charcoal transition-all placeholder:font-sans placeholder:text-sm placeholder:text-charcoal/30 resize-none"
              placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
            ></textarea>
          </div>

          {/* Tombol Kirim */}
          <div className="pt-4">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-charcoal/90 backdrop-blur-md text-white rounded-full font-sans text-sm tracking-[0.2em] uppercase hover:bg-softgold hover:shadow-lg hover:shadow-softgold/30 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'MENGIRIM...' : 'KIRIM RSVP'}
            </button>
          </div>
          
        </div>
      </motion.form>
    </div>
  );
}