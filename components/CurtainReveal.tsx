'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import RsvpForm from './RsvpForm';
import DigitalGift from './DigitalGift';
import Countdown from './Countdown';
import WeddingDecorations from './WeddingDecorations';
import MusicPlayer from './MusicPlayer';

export default function CurtainReveal({ guestName }: { guestName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const [settings, setSettings] = useState({
    nama_pria: 'Fulan',
    nama_wanita: 'Fulanah',
    tanggal_acara: '2026-04-18T08:00',
    music_url: '',
    fitur_infishal: true,
    qris_url: '',
    maps_url: ''
  });
  const [banks, setBanks] = useState<any[]>([]);

  useEffect(() => {
    const fetchPublicData = async () => {
      const { data: settingsData } = await supabase.from('pengaturan_web').select('*').eq('id', 1).single();
      if (settingsData) {
        setSettings({
          nama_pria: settingsData.nama_pria || 'Fulan',
          nama_wanita: settingsData.nama_wanita || 'Fulanah',
          tanggal_acara: settingsData.tanggal_acara || '2026-04-18T08:00',
          music_url: settingsData.music_url || '',
          fitur_infishal: settingsData.fitur_infishal,
          qris_url: settingsData.qris_url || '',
          maps_url: settingsData.maps_url || ''
        });
      }
      const { data: bankData } = await supabase.from('rekening_pengelola').select('*');
      if (bankData) setBanks(bankData);
    };
    fetchPublicData();
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    if (settings.music_url) setIsPlaying(true);
  };

  // Fungsi membuat format tanggal untuk Google Calendar (YYYYMMDDTHHMMSSZ)
  const getGoogleCalendarUrl = () => {
    try {
      const startDate = new Date(settings.tanggal_acara);
      const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // Tambah 2 jam untuk resepsi

      const formatCalDate = (date: Date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");
      
      const startStr = formatCalDate(startDate);
      const endStr = formatCalDate(endDate);
      const text = encodeURIComponent(`Pernikahan ${settings.nama_pria} & ${settings.nama_wanita}`);
      const details = encodeURIComponent('Selamat datang di hari bahagia kami.');
      const loc = encodeURIComponent(settings.maps_url || '');

      return `https://www.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${startStr}/${endStr}&details=${details}&location=${loc}`;
    } catch {
      return '#';
    }
  };

  // Format tanggal untuk tampilan UI (contoh: 18 April 2026)
  const uiDate = new Date(settings.tanggal_acara).toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  // Waktu Jam (contoh: 08:00)
  const uiTime = new Date(settings.tanggal_acara).toLocaleTimeString('id-ID', {
    hour: '2-digit', minute: '2-digit'
  });

  return (
    <div className="relative w-full h-screen overflow-hidden bg-ivory text-charcoal">
      
      <div className="absolute inset-0 z-0 h-screen overflow-y-auto bg-ivory text-charcoal scroll-smooth">
        
        {/* SECTION 1: Intro */}
        <section className="relative min-h-screen flex flex-col items-center justify-center p-8 text-center pt-28 md:pt-36 overflow-hidden">
          <WeddingDecorations />
          
          {/* ILUSTRASI ONLINE LANGSUNG MUNCUL */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2 }} className="w-full max-w-[180px] md:max-w-[250px] mx-auto mb-10 z-10">
            {/* Aku pakaikan placeholder gambar cincin/tangan estetik dari internet agar tidak error */}
            <img src="https://cdn-icons-png.flaticon.com/512/3381/3381015.png" alt="Wedding Ring Illustration" className="w-full h-auto opacity-80" />
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-sm md:text-base uppercase tracking-widest text-softgold mb-4 font-sans font-semibold relative z-10">
            The Wedding Of
          </motion.h2>
          <motion.h1 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.4 }} className="text-6xl md:text-8xl font-serif mb-8 text-charcoal leading-tight relative z-10">
            {settings.nama_pria} & {settings.nama_wanita}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="text-sm md:text-base max-w-xl mx-auto font-sans text-charcoal/80 leading-relaxed italic relative z-10">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri..." <br/><br/><span className="font-semibold">(QS. Ar-Rum: 21)</span>
          </motion.p>
        </section>

        {/* SECTION 2: COUNTDOWN TIMER */}
        <section className="py-20 px-8 bg-charcoal/5 border-t border-b border-sage/20 text-center relative z-10">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-sm md:text-base uppercase tracking-widest text-softgold mb-4 font-sans font-semibold">Menuju Hari Bahagia</motion.h2>
            <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-4xl font-serif text-charcoal mb-10">Countdown To Wedding Day</motion.h3>
            <Countdown date={settings.tanggal_acara} />
        </section>

        {/* SECTION 3: Informasi Acara */}
        <section className="relative min-h-screen flex flex-col items-center justify-center p-8 bg-white text-center overflow-hidden">
          <WeddingDecorations />
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl font-serif text-charcoal mb-12 relative z-10">Informasi Acara</motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16 max-w-5xl w-full relative z-10">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="bg-ivory border border-sage/20 p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-serif text-softgold mb-4">Akad Nikah</h3>
              <p className="font-sans text-charcoal/80 text-lg">{uiDate}<br/>{uiTime} WIB - Selesai</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="bg-ivory border border-sage/20 p-8 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-serif text-softgold mb-4">Resepsi</h3>
              <p className="font-sans text-charcoal/80 text-lg">{uiDate}<br/>11.00 - 14.00 WIB</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md relative z-10">
            <motion.a href={settings.maps_url || '#'} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="px-6 py-3 border-2 border-charcoal text-charcoal rounded-full font-sans text-sm font-semibold hover:bg-charcoal hover:text-white transition-all shadow-md flex items-center justify-center">Buka Google Maps Lokasi</motion.a>
            <motion.a href={getGoogleCalendarUrl()} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 }} className="px-6 py-3 bg-softgold text-white rounded-full font-sans text-sm font-semibold hover:bg-charcoal transition-all shadow-md flex items-center justify-center">Ingatkan di Google Calendar</motion.a>
          </div>
        </section>

        {/* SECTION 4: RSVP & Kado */}
        <section className="py-24 px-8 bg-ivory text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16"><h2 className="text-sm uppercase tracking-widest text-softgold mb-4 font-sans font-semibold">Kehadiran</h2><h2 className="text-4xl font-serif text-charcoal">Konfirmasi Kehadiran</h2></motion.div>
          <RsvpForm />
          <div className="mt-20"><DigitalGift banks={banks} qrisUrl={settings.qris_url} /></div>
        </section>
        <div className="h-32 bg-white"></div>
      </div>

      <motion.div initial={{ y: 0 }} animate={{ y: isOpen ? '-100%' : 0 }} transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }} className="absolute top-0 left-0 w-full h-1/2 bg-sage z-20 flex items-end justify-center pb-8 border-b border-softgold/30">
        <div className="text-center"><h1 className="text-4xl font-serif text-ivory">Undangan Pernikahan</h1></div>
      </motion.div>

      <motion.div initial={{ y: 0 }} animate={{ y: isOpen ? '100%' : 0 }} transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }} className="absolute bottom-0 left-0 w-full h-1/2 bg-sage z-20 flex flex-col items-center justify-start pt-8 border-t border-softgold/30">
        <p className="text-ivory mb-2">Kepada Yth. Bapak/Ibu/Saudara/i</p>
        <p className="text-2xl font-bold text-softgold mb-8">{guestName}</p>
        <button onClick={handleOpen} className="px-8 py-3 bg-ivory text-charcoal rounded-full font-semibold hover:bg-softgold hover:text-white transition-all duration-300 shadow-lg relative z-30">Buka Undangan</button>
      </motion.div>

      <MusicPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} musicUrl={settings.music_url} />
    </div>
  );
}