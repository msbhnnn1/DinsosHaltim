import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Building2, Lock, User, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export const LoginView: React.FC = () => {
  const { login, settings } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);

    setTimeout(() => {
      const success = login(username, password);
      if (!success) {
        setError(true);
      }
      setIsLoading(false);
    }, 400);
  };

  const fillCredentials = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    setError(false);
  };

  const isEn = settings.language === 'en';

  return (
    <div className="flex h-screen w-full bg-[#0f172a] font-sans text-slate-800 overflow-hidden relative items-center justify-center p-4">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-700/20 overflow-hidden flex flex-col">
        {/* Header Banner */}
        <div className="bg-[#0f172a] text-white p-8 pb-6 border-b border-slate-800 text-center relative">
          <div className="mx-auto w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-4">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase">
            DINAS SOSIAL HALTIM
          </h1>
          <p className="text-[11px] text-slate-400 mt-1 font-medium tracking-wide">
            {isEn ? 'Integrated PPKS & Village Welfare Portal' : 'Sistem Pelayanan Kesejahteraan Sosial Terpadu'}
          </p>
          <div className="inline-flex items-center gap-1.5 mt-3 bg-slate-800/80 px-3 py-1 rounded-full text-[10px] text-blue-400 font-semibold border border-slate-700/50">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>1-Pintu Login (Dinsos & Desa)</span>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5 bg-[#f8fafc]">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-xs flex items-center gap-2 animate-shake">
              <span className="font-bold">Error:</span>
              <span>{isEn ? 'Invalid username or password. Please check your credentials.' : 'Username atau password tidak ditemukan di sistem.'}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Username / ID Akun</span>
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Contoh: admin_dinsos atau desa_kotamaba"
                className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none shadow-sm transition-all"
              />
              <User className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Password</span>
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none shadow-sm transition-all"
              />
              <Lock className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 text-sm uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer mt-2"
          >
            {isLoading ? (
              <span>Memproses...</span>
            ) : (
              <>
                <span>{isEn ? 'Sign In to Portal' : 'Masuk Sistem'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Quick Login Testing Shortcuts */}
          <div className="pt-4 border-t border-slate-200">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-2 flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>{isEn ? 'Quick Access Demo Accounts' : 'Akses Cepat Pengujian (Demo)'}</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fillCredentials('admin_dinsos', 'admin123')}
                className="bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 p-2.5 rounded-lg text-left transition-all cursor-pointer group"
              >
                <p className="text-[11px] font-bold text-slate-800 group-hover:text-blue-600 flex items-center justify-between">
                  <span>Admin Dinsos</span>
                  <CheckCircle2 className="w-3 h-3 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
                <p className="text-[9px] text-slate-500">Verifikator Utama</p>
              </button>

              <button
                type="button"
                onClick={() => fillCredentials('desa_kotamaba', 'PasswordDesa123!')}
                className="bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 p-2.5 rounded-lg text-left transition-all cursor-pointer group"
              >
                <p className="text-[11px] font-bold text-slate-800 group-hover:text-emerald-600 flex items-center justify-between">
                  <span>Desa Kota Maba</span>
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
                <p className="text-[9px] text-slate-500">Input Data Warga</p>
              </button>
            </div>
          </div>
        </form>

        <div className="bg-slate-100 py-3 px-6 text-center border-t border-slate-200">
          <p className="text-[10px] text-slate-500 font-medium">
            © 2026 Pemerintah Kabupaten Halmahera Timur • Dinas Sosial
          </p>
        </div>
      </div>
    </div>
  );
};
