import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  FileCheck2, 
  CheckCircle, 
  Building, 
  Users2, 
  Settings, 
  LogOut, 
  Sparkles 
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, currentUser, ppksList, quickSwitchUser, logout, settings } = useApp();

  const pendingCount = ppksList.filter(p => p.status === 'pending').length;
  const isEn = settings.language === 'en';

  const menuItems = [
    {
      id: 'dashboard',
      label: isEn ? 'Dashboard' : 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'verifikasi',
      label: isEn ? 'Verify Data' : 'Verifikasi Data',
      icon: FileCheck2,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    {
      id: 'terverifikasi',
      label: isEn ? 'Verified Data' : 'Data Terverifikasi',
      icon: CheckCircle,
    },
    {
      id: 'akun-desa',
      label: isEn ? 'Village Accounts' : 'Akun Desa',
      icon: Building,
    },
    {
      id: 'sosial',
      label: isEn ? 'Social Feed' : 'Interaksi Sosial',
      icon: Users2,
    },
    {
      id: 'pengaturan',
      label: isEn ? 'Account & Settings' : 'Akun & Pengaturan',
      icon: Settings,
    }
  ];

  return (
    <nav className="w-64 bg-[#0f172a] text-slate-300 flex flex-col flex-shrink-0 select-none z-30">
      {/* Top Title Banner */}
      <div className="p-6 border-b border-slate-700/50">
        <h1 className="text-white font-bold text-lg tracking-tight flex items-center gap-2">
          <span>DINSOS HALTIM</span>
        </h1>
        <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
          Admin Portal v2.4
        </p>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={
                isActive
                  ? 'bg-blue-600 text-white flex items-center justify-between px-3 py-2 rounded-md cursor-pointer shadow-sm transition-all'
                  : 'flex items-center justify-between hover:bg-slate-800 text-slate-300 px-3 py-2 rounded-md cursor-pointer transition-all'
              }
            >
              <div className="flex items-center gap-3 truncate">
                <Icon className={isActive ? 'w-5 h-5 text-white' : 'w-5 h-5 opacity-60'} />
                <span className="text-sm font-medium truncate">{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="bg-orange-500 text-[10px] text-white px-2 py-0.5 rounded-full font-bold flex-shrink-0 animate-pulse">
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}

        {/* Quick Switch Role box for convenience during preview */}
        <div className="mt-8 pt-4 border-t border-slate-800 px-2">
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest px-1 mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>Switch Role (Mode Demo)</span>
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => quickSwitchUser('dinsos')}
              className={`flex-1 py-1 px-2 rounded text-[10px] font-bold text-center transition-colors cursor-pointer ${
                currentUser?.role === 'dinsos'
                  ? 'bg-blue-600/30 text-blue-400 border border-blue-500/50'
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800'
              }`}
            >
              Dinsos
            </button>
            <button
              onClick={() => quickSwitchUser('desa')}
              className={`flex-1 py-1 px-2 rounded text-[10px] font-bold text-center transition-colors cursor-pointer ${
                currentUser?.role === 'desa'
                  ? 'bg-emerald-600/30 text-emerald-400 border border-emerald-500/50'
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800'
              }`}
            >
              Desa Maba
            </button>
          </div>
        </div>
      </div>

      {/* User Footer Profile */}
      <div className="p-4 mt-auto border-t border-slate-700/50 bg-slate-900/40">
        <div className="flex items-center gap-3">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
            alt="User Avatar"
            className="w-8 h-8 rounded-full object-cover bg-slate-500 border border-slate-400 flex-shrink-0"
          />
          <div className="flex-1 min-w-0" onClick={() => setActiveTab('pengaturan')} style={{ cursor: 'pointer' }}>
            <p className="text-xs font-semibold text-white truncate">
              {currentUser?.desaName ? currentUser.desaName : currentUser?.name || 'Admin Dinsos'}
            </p>
            <p className="text-[10px] text-slate-500 truncate">
              {currentUser?.role === 'dinsos' ? 'Dinas Sosial Haltim' : 'Operator Desa'}
            </p>
          </div>
          <button
            onClick={logout}
            title={isEn ? 'Log Out' : 'Keluar'}
            className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};
