import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PPKSData } from '../types';
import { KATEGORI_PPKS_26 } from '../data/seedData';
import { 
  CheckCircle, 
  XCircle, 
  Eye, 
  Plus, 
  AlertTriangle, 
  X, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Coins, 
  Users, 
  ImageIcon 
} from 'lucide-react';

export const PendingVerificationView: React.FC = () => {
  const { ppksList, approveVerification, rejectVerification, submitNewPPKS, currentUser, settings } = useApp();
  
  const [selectedItem, setSelectedItem] = useState<PPKSData | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    noHpWa: '',
    alamatLengkap: '',
    namaDesa: currentUser?.desaName || 'Desa Kota Maba',
    kecamatan: currentUser?.kecamatan || 'Kota Maba',
    kategoriPPKS: KATEGORI_PPKS_26[0],
    tempatLahir: '',
    tanggalLahir: '1980-01-01',
    jumlahAnggotaKeluarga: 3,
    pendapatanKeluarga: 500000,
    fotoDiri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
    fotoRumahDepan: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80',
    fotoRumahSamping: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    fotoRumahBelakang: 'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=600&q=80',
    fotoKondisiBantuan: 'https://images.unsplash.com/photo-1581579438747-1dc8d1e73f6f?auto=format&fit=crop&w=600&q=80'
  });

  const pendingList = ppksList.filter(p => p.status === 'pending');
  const isDinsos = currentUser?.role === 'dinsos';
  const isEn = settings.language === 'en';

  const handleApprove = (id: string) => {
    approveVerification(id);
    setSelectedItem(null);
  };

  const handleRejectConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem || !rejectReason.trim()) return;
    rejectVerification(selectedItem.id, rejectReason);
    setShowRejectModal(false);
    setRejectReason('');
    setSelectedItem(null);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitNewPPKS(formData);
    setShowAddModal(false);
    alert(isEn ? 'New PPKS data submitted for Dinsos verification!' : 'Data PPKS berhasil diajukan untuk verifikasi Dinsos!');
  };

  return (
    <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-[#f1f5f9]">
      {/* Top action header */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>{isEn ? 'Pending Verification Registry' : 'Data yang Perlu Diverifikasi Manual'}</span>
            <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full font-bold ml-1">
              {pendingList.length} Antrian
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isDinsos
              ? 'Silakan periksa kelengkapan foto diri & rumah faktual sebelum memberikan persetujuan.'
              : 'Pantau status verifikasi usulan warga dari desa Anda atau ajukan usulan baru.'}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-blue-500/20 flex items-center gap-2 text-xs uppercase tracking-wider transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isEn ? 'Submit New PPKS Citizen' : 'Input PPKS Warga Baru'}</span>
        </button>
      </div>

      {/* Grid of Pending PPKS Data Cards */}
      {pendingList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
          <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto opacity-80" />
          <h3 className="text-sm font-bold text-slate-800">
            {isEn ? 'All verification queues are cleared!' : 'Tidak Ada Antrian Verifikasi Saat Ini'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Semua usulan data PPKS telah diproses (disetujui atau ditolak).
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pendingList.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-all">
              <div>
                <div className="relative h-44 bg-slate-900">
                  <img
                    src={item.fotoDiri}
                    alt={item.nama}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      {item.kategoriPPKS.split('.')[0]}. {item.kategoriPPKS.split('.')[1] || item.kategoriPPKS}
                    </span>
                    <h3 className="text-sm font-bold truncate mt-1 text-white">{item.nama}</h3>
                    <p className="text-[10px] text-slate-300 font-mono">NIK: {item.nik}</p>
                  </div>
                </div>

                <div className="p-4 space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2 text-slate-700 font-medium">
                    <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span className="truncate">{item.namaDesa}, Kec. {item.kecamatan}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-2">
                    <span className="text-slate-400">Keluarga:</span>
                    <span className="font-bold text-slate-800">{item.jumlahAnggotaKeluarga} Orang</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Pendapatan:</span>
                    <span className="font-bold text-emerald-600">Rp {item.pendapatanKeluarga.toLocaleString('id-ID')} / bln</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>Diajukan: {item.tanggalPengajuan}</span>
                    <span>Oleh: {item.diajukanOlehUsername}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => setSelectedItem(item)}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Detail & Verifikasi</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DETAIL MODAL WITH APPROVE/REJECT BUTTONS */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col animate-scaleUp">
            {/* Header */}
            <div className="p-6 bg-[#0f172a] text-white flex items-center justify-between sticky top-0 z-20 border-b border-slate-800">
              <div>
                <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  Memerlukan Verifikasi Manual Dinsos
                </span>
                <h3 className="text-lg font-bold mt-1 text-white">{selectedItem.nama}</h3>
                <p className="text-xs text-slate-300 font-mono">NIK: {selectedItem.nik} • {selectedItem.kategoriPPKS}</p>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6">
              {/* Personal & Family Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-xl border border-slate-200">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-blue-600" />
                    <span>Identitas Pemohon</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">Nama Lengkap:</span>
                    <span className="col-span-2 font-bold text-slate-800">{selectedItem.nama}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">NIK:</span>
                    <span className="col-span-2 font-mono font-bold text-slate-800">{selectedItem.nik}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">Tempat, Tgl Lahir:</span>
                    <span className="col-span-2 font-medium text-slate-800">{selectedItem.tempatLahir}, {selectedItem.tanggalLahir}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">No HP / WA:</span>
                    <span className="col-span-2 font-mono text-blue-600 font-bold">{selectedItem.noHpWa}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span>Domisili & Ekonomi Keluarga</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">Alamat Lengkap:</span>
                    <span className="col-span-2 font-medium text-slate-800">{selectedItem.alamatLengkap}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">Desa / Kecamatan:</span>
                    <span className="col-span-2 font-bold text-slate-800">{selectedItem.namaDesa}, Kec. {selectedItem.kecamatan}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">Jml Anggota:</span>
                    <span className="col-span-2 font-bold text-slate-800">{selectedItem.jumlahAnggotaKeluarga} Jiwa</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    <span className="text-slate-500">Pendapatan:</span>
                    <span className="col-span-2 font-bold text-emerald-600">Rp {selectedItem.pendapatanKeluarga.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* 5 Photos Faktual Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-blue-600" />
                  <span>Bukti Foto Faktual Di Lapangan (5 Sisi Wajib)</span>
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-600 text-center">Foto Diri</p>
                    <a href={selectedItem.fotoDiri} target="_blank" rel="noreferrer">
                      <img src={selectedItem.fotoDiri} alt="Foto Diri" className="w-full h-32 object-cover rounded-lg border border-slate-200 hover:opacity-80 transition-opacity" />
                    </a>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-600 text-center">Depan Rumah</p>
                    <a href={selectedItem.fotoRumahDepan} target="_blank" rel="noreferrer">
                      <img src={selectedItem.fotoRumahDepan} alt="Depan Rumah" className="w-full h-32 object-cover rounded-lg border border-slate-200 hover:opacity-80 transition-opacity" />
                    </a>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-600 text-center">Samping Rumah</p>
                    <a href={selectedItem.fotoRumahSamping} target="_blank" rel="noreferrer">
                      <img src={selectedItem.fotoRumahSamping} alt="Samping Rumah" className="w-full h-32 object-cover rounded-lg border border-slate-200 hover:opacity-80 transition-opacity" />
                    </a>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-600 text-center">Belakang Rumah</p>
                    <a href={selectedItem.fotoRumahBelakang} target="_blank" rel="noreferrer">
                      <img src={selectedItem.fotoRumahBelakang} alt="Belakang Rumah" className="w-full h-32 object-cover rounded-lg border border-slate-200 hover:opacity-80 transition-opacity" />
                    </a>
                  </div>

                  <div className="space-y-1 col-span-2 sm:col-span-1">
                    <p className="text-[10px] font-bold text-blue-600 text-center">Kondisi Butuh Bantuan</p>
                    <a href={selectedItem.fotoKondisiBantuan} target="_blank" rel="noreferrer">
                      <img src={selectedItem.fotoKondisiBantuan} alt="Kondisi Bantuan" className="w-full h-32 object-cover rounded-lg border-2 border-blue-400 hover:opacity-80 transition-opacity" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar (Setujui & Tolak Buttons) */}
            <div className="p-6 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row justify-end gap-3 sticky bottom-0">
              <button
                type="button"
                onClick={() => setShowRejectModal(true)}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
                <span>Tolak Usulan (Pop Up Alasan)</span>
              </button>

              <button
                type="button"
                onClick={() => handleApprove(selectedItem.id)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Setujui Verifikasi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POP UP PENOLAKAN DENGAN ALASAN */}
      {showRejectModal && selectedItem && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-red-200 animate-scaleUp">
            <div className="flex items-center gap-3 mb-4 text-red-600">
              <XCircle className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="text-base font-bold text-slate-800">Alasan Penolakan Usulan</h3>
                <p className="text-xs text-slate-500">Wajib memberikan keterangan penolakan bagi akun desa.</p>
              </div>
            </div>

            <form onSubmit={handleRejectConfirm} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase">Keterangan / Temuan Di Lapangan</label>
                <textarea
                  required
                  rows={4}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Contoh: Rumah sudah permanen mewah, pemohon sudah berpenghasilan tetap di atas UMK, atau NIK duplikat..."
                  className="w-full mt-1 border border-slate-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowRejectModal(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-xs font-bold text-white shadow-md cursor-pointer"
                >
                  Konfirmasi Tolak Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD NEW PPKS CITIZEN MODAL (FOR DESA OPERATORS) */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <Plus className="w-6 h-6 text-blue-600" />
                <h3 className="text-base font-bold text-slate-800">Form Pendataan Calon Penerima Bantuan PPKS</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700">Nama Lengkap Pemohon</label>
                  <input type="text" required value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} placeholder="Nama warga..." className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none" />
                </div>
                <div>
                  <label className="font-bold text-slate-700">NIK (16 Digit)</label>
                  <input type="text" required minLength={16} maxLength={16} value={formData.nik} onChange={e => setFormData({...formData, nik: e.target.value})} placeholder="8205..." className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none font-mono" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-700">No HP / WA Aktif</label>
                  <input type="text" required value={formData.noHpWa} onChange={e => setFormData({...formData, noHpWa: e.target.value})} placeholder="08..." className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none" />
                </div>
                <div>
                  <label className="font-bold text-slate-700">Tempat Lahir</label>
                  <input type="text" required value={formData.tempatLahir} onChange={e => setFormData({...formData, tempatLahir: e.target.value})} placeholder="Kota/Desa..." className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none" />
                </div>
                <div>
                  <label className="font-bold text-slate-700">Tanggal Lahir</label>
                  <input type="date" required value={formData.tanggalLahir} onChange={e => setFormData({...formData, tanggalLahir: e.target.value})} className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none" />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700">Alamat Lengkap (RT/RW/Dusun)</label>
                <input type="text" required value={formData.alamatLengkap} onChange={e => setFormData({...formData, alamatLengkap: e.target.value})} placeholder="Jalan..." className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-700">Kategori PPKS (26 Jenis)</label>
                  <select value={formData.kategoriPPKS} onChange={e => setFormData({...formData, kategoriPPKS: e.target.value})} className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none font-medium">
                    {KATEGORI_PPKS_26.map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700">Anggota Keluarga (Jiwa)</label>
                  <input type="number" required min={1} value={formData.jumlahAnggotaKeluarga} onChange={e => setFormData({...formData, jumlahAnggotaKeluarga: parseInt(e.target.value) || 1})} className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none" />
                </div>
                <div>
                  <label className="font-bold text-slate-700">Pendapatan Keluarga (Rp / bln)</label>
                  <input type="number" required step={50000} value={formData.pendapatanKeluarga} onChange={e => setFormData({...formData, pendapatanKeluarga: parseInt(e.target.value) || 0})} className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none" />
                </div>
              </div>

              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200 space-y-3">
                <p className="font-bold text-blue-900">Link URL Foto Wajib (5 Foto)</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-600">URL Foto Diri</label>
                    <input type="url" required value={formData.fotoDiri} onChange={e => setFormData({...formData, fotoDiri: e.target.value})} className="w-full mt-0.5 bg-white border border-slate-300 rounded p-2 text-[11px]" />
                  </div>
                  <div>
                    <label className="text-slate-600">URL Foto Rumah Depan</label>
                    <input type="url" required value={formData.fotoRumahDepan} onChange={e => setFormData({...formData, fotoRumahDepan: e.target.value})} className="w-full mt-0.5 bg-white border border-slate-300 rounded p-2 text-[11px]" />
                  </div>
                  <div>
                    <label className="text-slate-600">URL Foto Rumah Samping</label>
                    <input type="url" required value={formData.fotoRumahSamping} onChange={e => setFormData({...formData, fotoRumahSamping: e.target.value})} className="w-full mt-0.5 bg-white border border-slate-300 rounded p-2 text-[11px]" />
                  </div>
                  <div>
                    <label className="text-slate-600">URL Foto Rumah Belakang</label>
                    <input type="url" required value={formData.fotoRumahBelakang} onChange={e => setFormData({...formData, fotoRumahBelakang: e.target.value})} className="w-full mt-0.5 bg-white border border-slate-300 rounded p-2 text-[11px]" />
                  </div>
                </div>
                <div>
                  <label className="text-blue-700 font-bold">URL Foto Kondisi Memerlukan Bantuan</label>
                  <input type="url" required value={formData.fotoKondisiBantuan} onChange={e => setFormData({...formData, fotoKondisiBantuan: e.target.value})} className="w-full mt-0.5 bg-white border border-blue-300 rounded p-2 text-[11px]" />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 rounded-xl font-bold text-slate-700">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md cursor-pointer">Kirim Data PPKS</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
