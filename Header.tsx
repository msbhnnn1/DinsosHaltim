import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Bell, X, CheckCheck } from 'lucide-react';

export const Header: React.FC = () => {
  const { activeTab, setActiveTab, settings, updateSettings, notifications, markAllNotifAsRead } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;
  const isEn = settings.language === 'en';

  const tabTitles: Record<string, string> = {
    dashboard: isEn ? 'Executive Summary Dashboard' : 'Dashboard Ringkasan',
    verifikasi: isEn ? 'Pending PPKS Verification' : 'Data yang Perlu Diverifikasi',
    terverifikasi: isEn ? 'Verified PPKS Registry' : 'Data Terverifikasi',
    'akun-desa': isEn ? 'Village Account Administration' : 'Pembuatan & Manajemen Akun Desa',
    sosial: isEn ? 'Village Social Interaction Feed' : 'Interaksi Sosial Desa',
    pengaturan: isEn ? 'Account Settings & Profile' : 'Pengaturan Akun & Keamanan'
  };

  return (
    <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-20 sticky top-0">
      <div className="flex items-center gap-4">
        <h2 className="font-bold text-slate-700 text-sm md:text-base">
          {tabTitles[activeTab] || 'Portal Dinsos'}
        </h2>
        <div className="h-4 w-[1px] bg-slate-300 hidden sm:block" />
        <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold select-none">
          <span 
            onClick={() => updateSettings({ language: 'id' })}
            className={`cursor-pointer transition-colors ${settings.language === 'id' ? 'text-blue-600 font-bold underline' : 'hover:text-blue-600'}`}
          >
            ID
          </span>
          <span>|</span>
          <span 
            onClick={() => updateSettings({ language: 'en' })}
            className={`cursor-pointer transition-colors ${settings.language === 'en' ? 'text-blue-600 font-bold underline' : 'hover:text-blue-600'}`}
          >
            EN
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4 relative">
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder={isEn ? 'Search NIK/Name...' : 'Cari NIK/Nama...'}
            onFocus={() => setActiveTab('terverifikasi')}
            className="bg-slate-100 border-none rounded-md py-1.5 pl-8 pr-4 text-xs w-48 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 font-medium placeholder:text-slate-400"
          />
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>

        {/* Notification Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-1.5 hover:bg-slate-100 rounded-full cursor-pointer transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-slate-600" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-ping" />
            )}
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            )}
          </button>

          {/* Notifications Popover */}
          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-fadeIn">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-tight">
                    {isEn ? 'Notifications' : 'Notifikasi Aktivitas'}
                  </h3>
                  {unreadCount > 0 && (
                    <span className="bg-blue-600 text-white text-[9px] px-1.5 py-0.2 rounded-full font-bold">
                      {unreadCount} Baru
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotifAsRead}
                      title={isEn ? 'Mark all read' : 'Tandai semua dibaca'}
                      className="text-[10px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCheck className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    onClick={() => setShowNotifs(false)}
                    className="p-1 hover:bg-slate-200/60 rounded text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 text-xs">
                    Belum ada pemberitahuan baru
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        if (n.relatedId) setActiveTab('verifikasi');
                        setShowNotifs(false);
                      }}
                      className={`p-3.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                        !n.read ? 'bg-blue-50/40 border-l-2 border-blue-600' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-xs font-bold text-slate-800">{n.title}</p>
                        <span className="text-[9px] text-slate-400 flex-shrink-0">{n.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">{n.message}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-center">
                <button
                  onClick={() => {
                    setActiveTab('verifikasi');
                    setShowNotifs(false);
                  }}
                  className="text-[11px] font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  {isEn ? 'View Verification Queue' : 'Lihat Antrian Verifikasi'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
