import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { VillageAccount } from '../types';
import { 
  Building2, 
  Plus, 
  Eye, 
  EyeOff, 
  KeyRound, 
  Phone, 
  UserCheck, 
  Shield, 
  ImageIcon, 
  X, 
  Database 
} from 'lucide-react';

export const VillageAccountsView: React.FC = () => {
  const { villages, createVillageAccount, updateVillagePassword, currentUser, settings } = useApp();
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  
  const [showEditPassModal, setShowEditPassModal] = useState<VillageAccount | null>(null);
  const [newPassInput, setNewPassInput] = useState('');

  const [formData, setFormData] = useState({
    namaDesa: '',
    kecamatan: 'Kota Maba',
    namaKades: '',
    noHpKades: '',
    fotoKades: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    namaPj: '',
    noHpPj: '',
    fotoPj: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    fotoKantor: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f0317?auto=format&fit=crop&w=600&q=80',
    username: '',
    password: '',
    isActive: true
  });

  const isDinsos = currentUser?.role === 'dinsos';
  const isEn = settings.language === 'en';

  const togglePasswordVisibility = (id: string) => {
    setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createVillageAccount(formData);
    setShowAddModal(false);
    alert(isEn ? 'New village operator account created successfully!' : 'Akun desa baru berhasil dibuat dan siap digunakan untuk login!');
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showEditPassModal || !newPassInput.trim()) return;
    updateVillagePassword(showEditPassModal.id, newPassInput);
    setShowEditPassModal(null);
    setNewPassInput('');
    alert(isEn ? 'Password updated successfully!' : 'Password akun desa berhasil diperbarui!');
  };

  return (
    <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-[#f1f5f9]">
      {/* Action Header Card */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            <span>{isEn ? 'Village Operator Account Administration' : 'Manajemen & Pembuatan Akun Pemerintah Desa'}</span>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-bold">
              {villages.length} Desa Terdaftar
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isEn ? 'Manage login credentials, village chief details, and welfare operator contacts.' : 'Kelola kredensial login portal desa, data kepala desa, operator penanggung jawab, serta ubah password.'}
          </p>
        </div>

        {isDinsos && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-blue-500/20 flex items-center gap-2 text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isEn ? 'Create Village Account' : 'Buat Akun Desa Baru'}</span>
          </button>
        )}
      </div>

      {/* Grid of Village Account Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {villages.map((v) => {
          const isShowPass = visiblePasswords[v.id];

          return (
            <div key={v.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-all">
              <div>
                {/* Kantor Desa Header */}
                <div className="relative h-36 bg-slate-900">
                  <img src={v.fotoKantor} alt="Kantor" className="w-full h-full object-cover opacity-85" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      Kecamatan {v.kecamatan}
                    </span>
                    <h3 className="text-sm font-bold truncate mt-1 text-white">{v.namaDesa}</h3>
                  </div>
                </div>

                <div className="p-4 space-y-4 text-xs">
                  {/* Kepala Desa & PJ Profiles */}
                  <div className="grid grid-cols-2 gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <img src={v.fotoKades} alt="Kades" className="w-9 h-9 rounded-full object-cover border border-slate-200" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Kepala Desa</p>
                        <p className="font-bold text-slate-800 truncate text-[11px]">{v.namaKades}</p>
                        <p className="text-[9px] font-mono text-blue-600 truncate">{v.noHpKades}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <img src={v.fotoPj} alt="PJ" className="w-9 h-9 rounded-full object-cover border border-slate-200" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Penanggung Jawab</p>
                        <p className="font-bold text-slate-800 truncate text-[11px]">{v.namaPj}</p>
                        <p className="text-[9px] font-mono text-blue-600 truncate">{v.noHpPj}</p>
                      </div>
                    </div>
                  </div>

                  {/* Login Kredensial Box */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-2 font-mono text-[11px]">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-sans font-medium">Username:</span>
                      <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200 select-all">{v.username}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-sans font-medium">Password:</span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">
                          {isShowPass ? v.password : '••••••••••••'}
                        </span>
                        <button
                          onClick={() => togglePasswordVisibility(v.id)}
                          title={isShowPass ? 'Sembunyikan' : 'Lihat Password'}
                          className="p-1 hover:bg-slate-200 rounded text-slate-500 cursor-pointer"
                        >
                          {isShowPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Database className="w-3 h-3 text-blue-500" />
                      <span>Input PPKS: <strong className="text-slate-700">{v.totalInputData} Warga</strong></span>
                    </span>
                    <span className="text-emerald-600 font-bold">● Aktif</span>
                  </div>
                </div>
              </div>

              {isDinsos && (
                <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                  <button
                    onClick={() => { setShowEditPassModal(v); setNewPassInput(v.password); }}
                    className="w-full py-1.5 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg text-xs font-bold text-blue-600 transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Ubah Password Akun Ini</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* CREATE NEW VILLAGE ACCOUNT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-6 animate-scaleUp">
            <div className="flex justify-between items-center border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-6 h-6 text-blue-600" />
                <h3 className="text-base font-bold text-slate-800">Form Pembuatan Akun Portal Pemerintah Desa</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-slate-100 rounded-full cursor-pointer">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700">Nama Desa</label>
                  <input type="text" required value={formData.namaDesa} onChange={e => setFormData({...formData, namaDesa: e.target.value})} placeholder="Contoh: Desa Wayamli" className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none font-medium" />
                </div>
                <div>
                  <label className="font-bold text-slate-700">Kecamatan</label>
                  <select value={formData.kecamatan} onChange={e => setFormData({...formData, kecamatan: e.target.value})} className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none font-medium">
                    <option value="Kota Maba">Kota Maba</option>
                    <option value="Maba">Maba</option>
                    <option value="Maba Selatan">Maba Selatan</option>
                    <option value="Maba Tengah">Maba Tengah</option>
                    <option value="Maba Utara">Maba Utara</option>
                    <option value="Wasile">Wasile</option>
                    <option value="Wasile Selatan">Wasile Selatan</option>
                    <option value="Wasile Tengah">Wasile Tengah</option>
                    <option value="Wasile Timur">Wasile Timur</option>
                    <option value="Wasile Utara">Wasile Utara</option>
                  </select>
                </div>
              </div>

              {/* Kades */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <p className="font-bold text-slate-800">Data Kepala Desa</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="text-slate-600">Nama Kepala Desa</label>
                    <input type="text" required value={formData.namaKades} onChange={e => setFormData({...formData, namaKades: e.target.value})} placeholder="Nama Kades..." className="w-full mt-0.5 border border-slate-300 rounded p-2" />
                  </div>
                  <div>
                    <label className="text-slate-600">No HP/WA Kades</label>
                    <input type="text" required value={formData.noHpKades} onChange={e => setFormData({...formData, noHpKades: e.target.value})} placeholder="08..." className="w-full mt-0.5 border border-slate-300 rounded p-2 font-mono" />
                  </div>
                  <div>
                    <label className="text-slate-600">URL Foto Kades</label>
                    <input type="url" required value={formData.fotoKades} onChange={e => setFormData({...formData, fotoKades: e.target.value})} className="w-full mt-0.5 border border-slate-300 rounded p-2 text-[10px]" />
                  </div>
                </div>
              </div>

              {/* PJ */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <p className="font-bold text-slate-800">Data Penanggung Jawab Bansos Desa</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="text-slate-600">Nama Penanggung Jawab</label>
                    <input type="text" required value={formData.namaPj} onChange={e => setFormData({...formData, namaPj: e.target.value})} placeholder="Nama Operator PJ..." className="w-full mt-0.5 border border-slate-300 rounded p-2" />
                  </div>
                  <div>
                    <label className="text-slate-600">No HP/WA PJ</label>
                    <input type="text" required value={formData.noHpPj} onChange={e => setFormData({...formData, noHpPj: e.target.value})} placeholder="08..." className="w-full mt-0.5 border border-slate-300 rounded p-2 font-mono" />
                  </div>
                  <div>
                    <label className="text-slate-600">URL Foto PJ</label>
                    <input type="url" required value={formData.fotoPj} onChange={e => setFormData({...formData, fotoPj: e.target.value})} className="w-full mt-0.5 border border-slate-300 rounded p-2 text-[10px]" />
                  </div>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700">URL Foto Kantor Desa</label>
                <input type="url" required value={formData.fotoKantor} onChange={e => setFormData({...formData, fotoKantor: e.target.value})} className="w-full mt-1 border border-slate-300 rounded-lg p-2 text-xs" />
              </div>

              {/* Kredensial */}
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 space-y-3 font-mono">
                <p className="font-sans font-bold text-blue-900">Kredensial Login 1-Pintu</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="font-sans text-blue-800 font-semibold">Username Login</label>
                    <input type="text" required value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} placeholder="desa_wayamli" className="w-full mt-0.5 border border-blue-300 bg-white rounded p-2 font-bold text-slate-800" />
                  </div>
                  <div>
                    <label className="font-sans text-blue-800 font-semibold">Password</label>
                    <input type="text" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder="PasswordDesa123!" className="w-full mt-0.5 border border-blue-300 bg-white rounded p-2 font-bold text-slate-800" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 rounded-xl font-bold text-slate-700 cursor-pointer">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md cursor-pointer">Daftarkan Akun Desa</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UBAH PASSWORD MODAL */}
      {showEditPassModal && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-blue-200 animate-scaleUp">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <KeyRound className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">Ubah Password Akun Desa</h3>
                <p className="text-xs text-slate-500">{showEditPassModal.namaDesa} ({showEditPassModal.username})</p>
              </div>
            </div>

            <form onSubmit={handlePasswordUpdate} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase">Password Baru</label>
                <input
                  type="text"
                  required
                  minLength={6}
                  value={newPassInput}
                  onChange={(e) => setNewPassInput(e.target.value)}
                  placeholder="Masukkan password baru..."
                  className="w-full mt-1 border border-slate-300 rounded-xl p-3 text-sm font-mono font-bold text-slate-800 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditPassModal(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs font-bold text-white shadow-md cursor-pointer"
                >
                  Simpan Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
