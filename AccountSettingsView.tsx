import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Moon, 
  Sun, 
  Globe, 
  BellRing, 
  ShieldCheck, 
  RefreshCw, 
  User, 
  Lock, 
  LogOut, 
  Save, 
  CheckCircle2, 
  Smartphone, 
  EyeOff, 
  KeyRound 
} from 'lucide-react';

export const AccountSettingsView: React.FC = () => {
  const { currentUser, updateUserProfile, settings, updateSettings, logout } = useApp();

  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [avatar, setAvatar] = useState(currentUser?.avatar || '');

  const [privacyPublicProfile, setPrivacyPublicProfile] = useState(true);
  const [privacyHidePhone, setPrivacyHidePhone] = useState(false);

  const isEn = settings.language === 'en';

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, email, phone, avatar });
    alert(isEn ? 'User profile updated successfully!' : 'Data pribadi profil pengguna berhasil diperbarui!');
  };

  return (
    <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-[#f1f5f9] max-w-4xl mx-auto w-full">
      {/* Profil Pengguna Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800">
                {isEn ? 'User Profile Management' : 'Profil Pengguna & Data Pribadi'}
              </h2>
              <p className="text-xs text-slate-400">
                {isEn ? 'Manage personal identity, contact email, and display avatar' : 'Kelola informasi pribadi, kontak email dinas/desa, dan foto profil'}
              </p>
            </div>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase">
            Role: {currentUser?.role === 'dinsos' ? 'Dinas Sosial' : 'Pemerintah Desa'}
          </span>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row items-center gap-5 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <img src={avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-blue-600 shadow-md" />
            <div className="flex-1 w-full space-y-1">
              <label className="font-bold text-slate-700">URL Foto Profil Avatar</label>
              <input
                type="url"
                required
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg p-2 text-[11px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-700">Nama Lengkap / Nama Kades</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none font-semibold text-slate-800"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700">Username Login (Tetap)</label>
              <input
                type="text"
                disabled
                value={currentUser?.username}
                className="w-full mt-1 bg-slate-100 border border-slate-200 rounded-lg p-2.5 font-mono text-slate-500 cursor-not-allowed select-all"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700">Email Resmi</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@dinsos.haltim.go.id"
                className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700">Nomor HP / WhatsApp Aktif</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812..."
                className="w-full mt-1 border border-slate-300 rounded-lg p-2.5 outline-none font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl shadow-md flex items-center gap-1.5 text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Profil Pribadi</span>
            </button>
          </div>
        </form>
      </div>

      {/* Pengaturan Aplikasi Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="p-2.5 bg-amber-100 text-amber-600 rounded-xl">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-800">
              {isEn ? 'System & Interface Preferences' : 'Pengaturan Tampilan & Preferensi Sistem'}
            </h2>
            <p className="text-xs text-slate-400">
              {isEn ? 'Dark mode, multi-language selection, and push notification sync' : 'Kenyamanan mata malam hari, bahasa aplikasi, dan sinkronisasi pemberitahuan'}
            </p>
          </div>
        </div>

        <div className="space-y-4 divide-y divide-slate-100 text-xs">
          {/* Dark Mode */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              {settings.darkMode ? <Moon className="w-5 h-5 text-indigo-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
              <div>
                <p className="font-bold text-slate-800">{isEn ? 'Dark Mode (Night Eye Comfort)' : 'Mode Gelap (Kenyamanan Mata Malam Hari)'}</p>
                <p className="text-[11px] text-slate-400">Mengurangi pantulan cahaya biru saat mengakses aplikasi di malam hari.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${settings.darkMode ? 'bg-blue-600' : 'bg-slate-300'}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${settings.darkMode ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>

          {/* Language Toggle */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-blue-500" />
              <div>
                <p className="font-bold text-slate-800">{isEn ? 'Application Language' : 'Bahasa Aplikasi'}</p>
                <p className="text-[11px] text-slate-400">Pilihan bahasa antar muka sistem (Indonesia atau Inggris).</p>
              </div>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => updateSettings({ language: 'id' })}
                className={`px-3 py-1 rounded font-bold text-[10px] cursor-pointer transition-all ${settings.language === 'id' ? 'bg-blue-600 text-white shadow' : 'text-slate-600'}`}
              >
                Indonesia
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ language: 'en' })}
                className={`px-3 py-1 rounded font-bold text-[10px] cursor-pointer transition-all ${settings.language === 'en' ? 'bg-blue-600 text-white shadow' : 'text-slate-600'}`}
              >
                English
              </button>
            </div>
          </div>

          {/* Push Notif */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <BellRing className="w-5 h-5 text-orange-500" />
              <div>
                <p className="font-bold text-slate-800">{isEn ? 'Push Notifications' : 'Notifikasi Push Real-time'}</p>
                <p className="text-[11px] text-slate-400">Menerima pemberitahuan langsung saat ada pengajuan verifikasi baru dari desa.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateSettings({ pushNotifications: !settings.pushNotifications })}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${settings.pushNotifications ? 'bg-blue-600' : 'bg-slate-300'}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${settings.pushNotifications ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Keamanan & Privasi Lengkap Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="p-2.5 bg-emerald-100 text-emerald-600 rounded-xl">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-800">
              {isEn ? 'Advanced Security & Multi-Device Sync' : 'Privasi Lengkap, Keamanan 2FA & Sinkronisasi'}
            </h2>
            <p className="text-xs text-slate-400">
              {isEn ? 'Two-Factor Auth protection, data privacy controls, and cross-device cloud sync' : 'Perlindungan dua faktor, kontrol privasi akun, dan sinkronisasi antar perangkat'}
            </p>
          </div>
        </div>

        <div className="space-y-4 divide-y divide-slate-100 text-xs">
          {/* 2FA */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <KeyRound className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="font-bold text-slate-800">{isEn ? 'Two-Factor Authentication (2FA)' : 'Keamanan Akun Dua Faktor (2FA)'}</p>
                <p className="text-[11px] text-slate-400">Meningkatkan perlindungan data pengguna dengan kode verifikasi OTP saat login.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateSettings({ twoFactorAuth: !settings.twoFactorAuth })}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${settings.twoFactorAuth ? 'bg-emerald-600' : 'bg-slate-300'}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${settings.twoFactorAuth ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>

          {/* Multi Device Sync */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-bold text-slate-800">{isEn ? 'Multi-Device Cloud Synchronization' : 'Integrasi Sinkronisasi Data Antar Perangkat'}</p>
                <p className="text-[11px] text-slate-400">Aktifkan otomatis sinkronisasi seluruh input PPKS di PC kantor, tablet, dan smartphone operator.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateSettings({ multiDeviceSync: !settings.multiDeviceSync })}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${settings.multiDeviceSync ? 'bg-blue-600' : 'bg-slate-300'}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${settings.multiDeviceSync ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>

          {/* Privasi Lengkap */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <EyeOff className="w-5 h-5 text-slate-500" />
              <div>
                <p className="font-bold text-slate-800">Privasi Kontak Operator Di Interaksi Sosial</p>
                <p className="text-[11px] text-slate-400">Sembunyikan nomor HP/WA kepala desa dan penanggung jawab dari dinding interaksi publik desa lain.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPrivacyHidePhone(!privacyHidePhone)}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${privacyHidePhone ? 'bg-slate-800' : 'bg-slate-300'}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${privacyHidePhone ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Log Out Section */}
      <div className="bg-red-50 p-6 rounded-xl border border-red-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-red-900 flex items-center gap-2">
            <LogOut className="w-5 h-5 text-red-600" />
            <span>Keluar Dari Portal Dinsos Halmahera Timur</span>
          </h3>
          <p className="text-xs text-red-700 mt-0.5">
            Akhiri sesi kerja Anda saat ini dengan aman di perangkat ini.
          </p>
        </div>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-colors cursor-pointer text-xs uppercase tracking-wider whitespace-nowrap"
        >
          {isEn ? 'Log Out Portal' : 'Keluar Sekarang'}
        </button>
      </div>
    </div>
  );
};
