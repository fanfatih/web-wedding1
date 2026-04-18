'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Lock, Download, Users, Link as LinkIcon, Settings, Copy, Check, Save, Plus, Trash2, MapPin, Music, X, Info, Heart, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminDashboard() {
  // --- STATE AUTH & TAB ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const ADMIN_PASSWORD = 'halal';
  const [activeTab, setActiveTab] = useState('rsvp');

  // --- STATE DATA TAMU (RSVP) ---
  const [guests, setGuests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // --- STATE PENGATURAN WEB ---
  const [settings, setSettings] = useState({
    nama_pria: 'Fulan',
    nama_wanita: 'Fulanah',
    tanggal_acara: '2026-04-18T08:00',
    music_url: '',
    fitur_infishal: true,
    qris_url: '',
    maps_url: ''
  });
  const [bankList, setBankList] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  // --- STATE GENERATOR LINK ---
  const [guestNameInput, setGuestNameInput] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // --- STATE UI (TOAST & PROGRESS) ---
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [uploadProgress, setUploadProgress] = useState(0);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 4000);
  };

  useEffect(() => {
    const authSession = sessionStorage.getItem('isAdminLoggedIn');
    if (authSession === 'true') {
      setIsLoggedIn(true);
      fetchData();
    }
    setIsCheckingAuth(false);
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    // Fetch Data Tamu
    const { data: guestData } = await supabase.from('daftar_tamu_rsvp').select('*').order('created_at', { ascending: false });
    if (guestData) setGuests(guestData);

    // Fetch Pengaturan Web
    const { data: settingsData } = await supabase.from('pengaturan_web').select('*').eq('id', 1).single();
    if (settingsData) {
      const formattedDate = settingsData.tanggal_acara ? new Date(settingsData.tanggal_acara).toISOString().slice(0, 16) : '2026-04-18T08:00';
      setSettings({
        nama_pria: settingsData.nama_pria || 'Fulan',
        nama_wanita: settingsData.nama_wanita || 'Fulanah',
        tanggal_acara: formattedDate,
        music_url: settingsData.music_url || '',
        fitur_infishal: settingsData.fitur_infishal,
        qris_url: settingsData.qris_url || '',
        maps_url: settingsData.maps_url || ''
      });
    }

    // Fetch Rekening
    const { data: banks } = await supabase.from('rekening_pengelola').select('*');
    if (banks) setBankList(banks);
    setIsLoading(false);
  };

  // --- FUNGSI LOGIN & LOGOUT ---
  const handleLogin = (e: React.FormEvent) => { 
    e.preventDefault(); 
    if (passwordInput === ADMIN_PASSWORD) { 
      setIsLoggedIn(true); 
      sessionStorage.setItem('isAdminLoggedIn', 'true'); 
      fetchData(); 
    } else { 
      setErrorMsg('Kata sandi salah!'); 
    } 
  };
  const handleLogout = () => { setIsLoggedIn(false); sessionStorage.removeItem('isAdminLoggedIn'); };

  // --- FUNGSI TAB RSVP ---
  const handleExportCSV = () => {
    let csvContent = "Nama Tamu,Kehadiran,Jumlah Orang,Pesan dan Doa,Tanggal RSVP\n";
    guests.forEach((guest) => {
      const date = new Date(guest.created_at).toLocaleDateString('id-ID');
      const safePesan = guest.pesan_dan_doa ? guest.pesan_dan_doa.replace(/,/g, ' ').replace(/\n/g, ' ') : '-';
      csvContent += `${guest.nama_tamu},${guest.status_kehadiran},${guest.jumlah_orang},${safePesan},${date}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Data_Tamu_Undangan.csv";
    link.click();
    showToast("File Excel berhasil diunduh!");
  };

  // --- FUNGSI TAB GENERATOR LINK ---
  const handleGenerateLink = () => {
    if (!guestNameInput) return;
    setGeneratedLink(`${window.location.origin}/?to=${encodeURIComponent(guestNameInput)}`);
    setIsCopied(false);
    showToast("Link undangan berhasil dibuat!");
  };
  const copyToClipboard = () => { 
    navigator.clipboard.writeText(generatedLink); 
    setIsCopied(true); 
    showToast("Link berhasil disalin ke clipboard!");
    setTimeout(() => setIsCopied(false), 2000); 
  };

  // --- FUNGSI TAB PENGATURAN ---
  const addBankRow = () => setBankList([...bankList, { nama_bank: '', nomor_rekening: '', atas_nama: '' }]);

  const handleUploadQRIS = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    showToast("Mengunggah foto QRIS...", "success");
    const fileExt = file.name.split('.').pop();
    const fileName = `qris-${Math.random()}.${fileExt}`;
    const { data, error } = await supabase.storage.from('qris-bucket').upload(fileName, file);
    if (error) { showToast("Gagal upload QRIS!", "error"); return; }
    if (data) {
      const { data: urlData } = supabase.storage.from('qris-bucket').getPublicUrl(fileName);
      setSettings({ ...settings, qris_url: urlData.publicUrl });
      showToast("Foto QRIS berhasil diunggah!");
    }
  };

  const handleUploadMusic = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadProgress(15);
    const progressInterval = setInterval(() => setUploadProgress(prev => (prev < 85 ? prev + 10 : prev)), 400);
    const fileExt = file.name.split('.').pop();
    const fileName = `music-${Math.random()}.${fileExt}`;
    const { data, error } = await supabase.storage.from('music-bucket').upload(fileName, file);
    clearInterval(progressInterval);
    if (error) { setUploadProgress(0); showToast("Gagal upload lagu!", "error"); return; }
    if (data) {
      setUploadProgress(100); setTimeout(() => setUploadProgress(0), 1000);
      const { data: urlData } = supabase.storage.from('music-bucket').getPublicUrl(fileName);
      setSettings({ ...settings, music_url: urlData.publicUrl });
      showToast("Lagu berhasil diunggah!");
    }
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      await supabase.from('pengaturan_web').update(settings).eq('id', 1);
      await supabase.from('rekening_pengelola').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      if (bankList.length > 0) {
        const cleanBanks = bankList.map(b => ({ nama_bank: b.nama_bank, nomor_rekening: b.nomor_rekening, atas_nama: b.atas_nama }));
        await supabase.from('rekening_pengelola').insert(cleanBanks);
      }
      showToast("Semua pengaturan berhasil disimpan dengan aman!");
    } catch (error) {
      showToast("Terjadi kesalahan saat menyimpan pengaturan.", "error");
    }
    setIsSaving(false);
  };


  // ==========================================
  // RENDER UI
  // ==========================================
  if (isCheckingAuth) return <div className="min-h-screen flex items-center justify-center font-sans text-gray-500">Memuat...</div>;
  
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-sage/10 text-sage rounded-full flex items-center justify-center mx-auto mb-6"><Lock size={32} /></div>
          <h2 className="text-2xl font-serif text-charcoal mb-8">Admin Area</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="password" required value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} className="w-full px-5 py-4 rounded-xl border border-gray-200 text-center tracking-widest focus:border-sage focus:outline-none" placeholder="•••••" />
            {errorMsg && <p className="text-red-500 text-xs text-center">{errorMsg}</p>}
            <button type="submit" className="w-full py-4 bg-charcoal text-white rounded-xl font-sans text-sm tracking-[0.2em] uppercase hover:bg-sage transition-all">Masuk</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 text-charcoal font-sans relative overflow-hidden">
      
      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast.show && (
          <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl backdrop-blur-md border ${toast.type === 'error' ? 'bg-red-50/90 border-red-200 text-red-700' : 'bg-white/90 border-sage/30 text-charcoal'}`}>
            <Info size={20} className={toast.type === 'error' ? 'text-red-500' : 'text-sage'} />
            <p className="font-semibold text-sm">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex justify-between items-end">
          <div><h1 className="text-3xl font-bold">Dashboard Admin</h1></div>
          <button onClick={handleLogout} className="px-6 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-100 transition-colors">Keluar</button>
        </header>

        {/* TABS MENU */}
        <div className="flex space-x-2 mb-8 border-b overflow-x-auto">
          <button onClick={() => setActiveTab('rsvp')} className={`px-6 py-3 rounded-t-xl font-semibold flex items-center gap-2 ${activeTab === 'rsvp' ? 'bg-white border-t border-l border-r text-sage' : 'text-gray-500 hover:bg-gray-100'}`}><Users size={18}/> Data RSVP</button>
          <button onClick={() => setActiveTab('link')} className={`px-6 py-3 rounded-t-xl font-semibold flex items-center gap-2 ${activeTab === 'link' ? 'bg-white border-t border-l border-r text-sage' : 'text-gray-500 hover:bg-gray-100'}`}><LinkIcon size={18}/> Generator Link</button>
          <button onClick={() => setActiveTab('settings')} className={`px-6 py-3 rounded-t-xl font-semibold flex items-center gap-2 ${activeTab === 'settings' ? 'bg-white border-t border-l border-r text-sage' : 'text-gray-500 hover:bg-gray-100'}`}><Settings size={18}/> Pengaturan</button>
        </div>

        <div className="bg-white rounded-b-2xl p-6 md:p-8 border shadow-sm">
          
          {/* ===================================== */}
          {/* TAB 1: DATA RSVP */}
          {/* ===================================== */}
          {activeTab === 'rsvp' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Daftar Kehadiran</h3>
                <button onClick={handleExportCSV} className="bg-charcoal text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-sage transition-colors"><Download size={16}/> Export CSV</button>
              </div>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                    <tr><th className="p-4 font-semibold">Nama Tamu</th><th className="p-4 font-semibold">Status</th><th className="p-4 font-semibold">Jumlah</th><th className="p-4 font-semibold">Pesan</th></tr>
                  </thead>
                  <tbody className="text-sm divide-y">
                    {isLoading ? <tr><td colSpan={4} className="p-4 text-center">Memuat...</td></tr> : guests.length === 0 ? <tr><td colSpan={4} className="p-4 text-center">Belum ada tamu.</td></tr> : (
                      guests.map(g => (
                        <tr key={g.id} className="hover:bg-gray-50">
                          <td className="p-4 font-medium">{g.nama_tamu}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-md text-xs font-semibold ${g.status_kehadiran === 'Hadir' ? 'bg-green-100 text-green-700' : g.status_kehadiran === 'Tidak Hadir' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{g.status_kehadiran}</span>
                          </td>
                          <td className="p-4">{g.jumlah_orang} Org</td>
                          <td className="p-4 italic text-gray-600 max-w-xs truncate">"{g.pesan_dan_doa}"</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===================================== */}
          {/* TAB 2: GENERATOR LINK */}
          {/* ===================================== */}
          {activeTab === 'link' && (
            <div className="max-w-xl mx-auto py-10">
              <h3 className="text-xl font-bold mb-2 text-center">Buat Link Undangan</h3>
              <p className="text-center text-sm text-gray-500 mb-6">Ketik nama tamu untuk disebar ke WhatsApp.</p>
              <input type="text" value={guestNameInput} onChange={(e) => setGuestNameInput(e.target.value)} placeholder="Contoh: Bapak Budi & Keluarga" className="w-full p-4 border rounded-xl mb-4 focus:outline-none focus:border-sage" />
              <button onClick={handleGenerateLink} className="w-full py-4 bg-sage text-white rounded-xl font-bold hover:bg-charcoal transition-all">Generate Link</button>
              {generatedLink && (
                <div className="mt-8 p-4 bg-gray-50 rounded-xl border">
                  <p className="text-xs font-bold uppercase text-gray-500 mb-2">Link Berhasil Dibuat:</p>
                  <div className="flex items-center gap-2">
                    <input readOnly value={generatedLink} className="flex-1 bg-white p-3 border rounded-lg text-sm focus:outline-none" />
                    <button onClick={copyToClipboard} className="bg-charcoal text-white px-6 py-3 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-softgold transition-all">
                      {isCopied ? <Check size={16} /> : <Copy size={16} />} {isCopied ? 'Tersalin' : 'Copy'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===================================== */}
          {/* TAB 3: PENGATURAN */}
          {/* ===================================== */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl mx-auto space-y-8">
              
              {/* --- INFO UTAMA MEMPELAI & TANGGAL --- */}
              <div className="bg-gray-50 p-6 rounded-2xl border">
                <h4 className="font-bold text-lg mb-6 flex items-center gap-2"><Heart size={20} className="text-red-400"/> Data Mempelai & Waktu</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Nama Pengantin Pria</label>
                    <input type="text" value={settings.nama_pria} onChange={e => setSettings({...settings, nama_pria: e.target.value})} className="w-full p-3 border bg-white rounded-lg focus:border-sage focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Nama Pengantin Wanita</label>
                    <input type="text" value={settings.nama_wanita} onChange={e => setSettings({...settings, nama_wanita: e.target.value})} className="w-full p-3 border bg-white rounded-lg focus:border-sage focus:outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-2 flex items-center gap-2"><Calendar size={16}/> Tanggal & Waktu Acara</label>
                    <input type="datetime-local" value={settings.tanggal_acara} onChange={e => setSettings({...settings, tanggal_acara: e.target.value})} className="w-full p-3 border bg-white rounded-lg focus:border-sage focus:outline-none" />
                  </div>
                </div>
              </div>

              {/* --- LOKASI ACARA --- */}
              <div className="bg-gray-50 p-6 rounded-2xl border">
                <h4 className="font-bold text-lg mb-6 flex items-center gap-2"><MapPin size={20}/> Lokasi Acara</h4>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Link Google Maps</label>
                  <input type="text" value={settings.maps_url} onChange={e => setSettings({...settings, maps_url: e.target.value})} placeholder="https://maps.app.goo.gl/..." className="w-full p-3 border bg-white rounded-lg focus:border-sage focus:outline-none" />
                </div>
              </div>

              {/* --- REKENING --- */}
              <div className="bg-gray-50 p-6 rounded-2xl border">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="font-bold text-lg">Daftar Rekening</h4>
                  <button onClick={addBankRow} className="flex items-center gap-1 bg-sage text-white px-4 py-2 rounded-lg text-sm hover:bg-charcoal transition-colors"><Plus size={16}/> Tambah</button>
                </div>
                {bankList.length === 0 && <p className="text-sm text-gray-500 italic mb-4">Belum ada rekening terdaftar.</p>}
                <div className="space-y-4">
                  {bankList.map((bank, index) => (
                    <div key={index} className="flex flex-col md:flex-row gap-3 p-4 bg-white rounded-xl border relative">
                      <div className="flex-1">
                         <label className="text-[10px] font-bold uppercase text-gray-400">Nama Bank (Cth: BCA)</label>
                         <input value={bank.nama_bank} onChange={e => { const newArr = [...bankList]; newArr[index].nama_bank = e.target.value; setBankList(newArr); }} className="w-full p-2 border-b text-sm focus:outline-none focus:border-sage" />
                      </div>
                      <div className="flex-1">
                         <label className="text-[10px] font-bold uppercase text-gray-400">Nomor Rekening</label>
                         <input value={bank.nomor_rekening} onChange={e => { const newArr = [...bankList]; newArr[index].nomor_rekening = e.target.value; setBankList(newArr); }} className="w-full p-2 border-b text-sm focus:outline-none focus:border-sage" />
                      </div>
                      <div className="flex-1">
                         <label className="text-[10px] font-bold uppercase text-gray-400">Atas Nama</label>
                         <input value={bank.atas_nama} onChange={e => { const newArr = [...bankList]; newArr[index].atas_nama = e.target.value; setBankList(newArr); }} className="w-full p-2 border-b text-sm focus:outline-none focus:border-sage" />
                      </div>
                      <button onClick={() => setBankList(bankList.filter((_, i) => i !== index))} className="absolute -right-2 -top-2 bg-red-100 text-red-600 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"><Trash2 size={14}/></button>
                    </div>
                  ))}
                </div>
              </div>

              {/* --- MEDIA & FITUR --- */}
              <div className="bg-gray-50 p-6 rounded-2xl border">
                <h4 className="font-bold text-lg mb-6">Media & Fitur</h4>
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Upload Foto QRIS</label>
                    <input type="file" accept="image/*" onChange={handleUploadQRIS} className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:bg-sage file:text-white file:border-0 hover:file:bg-charcoal cursor-pointer" />
                    {settings.qris_url && (
                      <div className="mt-4">
                        <img src={settings.qris_url} className="w-32 h-32 object-contain border rounded-xl bg-white p-2" alt="QRIS Preview" />
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-2 flex items-center gap-2"><Music size={16}/> Upload Lagu (.mp3)</label>
                    <input type="file" accept="audio/*" onChange={handleUploadMusic} className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:bg-charcoal file:text-white file:border-0 hover:file:bg-sage cursor-pointer" />
                    {uploadProgress > 0 && (
                      <div className="mt-4 w-full bg-gray-200 rounded-full h-2"><div className="bg-sage h-2 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div></div>
                    )}
                  </div>
                  <div className="flex items-center gap-3 bg-white p-4 rounded-xl border">
                    <input type="checkbox" checked={settings.fitur_infishal} onChange={e => setSettings({...settings, fitur_infishal: e.target.checked})} className="w-5 h-5 accent-sage rounded" />
                    <label className="text-sm font-semibold">Aktifkan Notifikasi Infishal (Pemisah Tamu)</label>
                  </div>
                </div>
              </div>

              <button onClick={handleSaveSettings} disabled={isSaving} className="w-full py-4 bg-charcoal text-white rounded-xl font-bold flex justify-center gap-2 hover:bg-sage transition-all shadow-lg">
                <Save size={20} /> {isSaving ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}