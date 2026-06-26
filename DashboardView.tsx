import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { villages, ppksList, socialPosts, setActiveTab, settings } = useApp();

  const totalDesa = villages.length + 78; // simulated total village count
  const activeDesaCount = villages.filter(v => v.isActive).length + 78;
  const activePercentage = Math.round((activeDesaCount / totalDesa) * 100);

  const pendingList = ppksList.filter(p => p.status === 'pending');
  const totalBantuan = ppksList.length + 1396;
  const isEn = settings.language === 'en';

  return (
    <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-[#f1f5f9]">
      {/* Stats Row (Grid of 4 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between h-28">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            {isEn ? 'Active Villages' : 'Desa Aktif'}
          </span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-slate-800 tracking-tighter">
              {activeDesaCount}
            </span>
            <span className="text-[10px] text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded">
              {activePercentage}% Terintegrasi
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between h-28">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            {isEn ? 'Welfare Seekers' : 'Warga Butuh Bantuan'}
          </span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-slate-800 tracking-tighter">
              {totalBantuan.toLocaleString('id-ID')}
            </span>
            <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">
              +12 hari ini
            </span>
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('verifikasi')}
          className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between h-28 cursor-pointer hover:border-orange-300 transition-all group"
        >
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-orange-600">
            {isEn ? 'Verification Queue' : 'Antrian Verifikasi'}
          </span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-orange-600 tracking-tighter">
              {pendingList.length + 28}
            </span>
            <span className="text-[10px] text-orange-600 font-bold bg-orange-50 px-1.5 py-0.5 rounded italic flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>Sangat Mendesak</span>
            </span>
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('terverifikasi')}
          className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between h-28 cursor-pointer hover:border-blue-300 transition-all"
        >
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            {isEn ? 'Total PPKS Categories' : 'Total PPKS'}
          </span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-slate-800 tracking-tighter">
              26
            </span>
            <span className="text-[10px] text-slate-400 font-medium">
              Kategori Aktif
            </span>
          </div>
        </div>
      </div>

      {/* Main Visualizations Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Activity Bar Chart */}
        <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col min-h-[280px]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xs font-bold text-slate-800">
                {isEn ? 'Data Input Activity per Village (Last 7 Days)' : 'Aktivitas Input Data Per Desa (7 Hari Terakhir)'}
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Pemantauan real-time sinkronisasi operator desa</p>
            </div>
            <select className="text-[10px] border border-slate-200 rounded px-2.5 py-1.5 outline-none font-semibold text-slate-600 bg-slate-50">
              <option>Kecamatan Kota Maba</option>
              <option>Kecamatan Maba Selatan</option>
              <option>Kecamatan Wasile</option>
              <option>Kecamatan Patani</option>
            </select>
          </div>

          <div className="flex-1 flex items-end gap-3 px-2 pt-4 min-h-[160px]">
            {[
              { day: 'SEN', height: '40%', val: 18, color: 'bg-blue-300 hover:bg-blue-400' },
              { day: 'SEL', height: '70%', val: 42, color: 'bg-blue-500 hover:bg-blue-600' },
              { day: 'RAB', height: '55%', val: 31, color: 'bg-blue-400 hover:bg-blue-500' },
              { day: 'KAM', height: '85%', val: 56, color: 'bg-blue-600 hover:bg-blue-700' },
              { day: 'JUM', height: '65%', val: 38, color: 'bg-blue-500 hover:bg-blue-600' },
              { day: 'SAB', height: '25%', val: 12, color: 'bg-blue-200 hover:bg-blue-300' },
              { day: 'MIN', height: '15%', val: 6, color: 'bg-blue-100 hover:bg-blue-200' },
            ].map((col, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end">
                <span className="text-[9px] font-bold text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  {col.val}
                </span>
                <div 
                  className={`w-full ${col.color} rounded-t transition-all relative group-hover:shadow-md`}
                  style={{ height: col.height }}
                />
                <span className="text-[9px] font-bold text-slate-400 group-hover:text-slate-800">
                  {col.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top PPKS Categories Card */}
        <div className="lg:col-span-4 bg-[#1e293b] rounded-xl shadow-sm p-5 flex flex-col text-white justify-between">
          <div>
            <h3 className="text-xs font-bold mb-4 opacity-80 uppercase tracking-widest flex items-center justify-between">
              <span>{isEn ? 'Top PPKS Categories' : 'Kategori PPKS Terbanyak'}</span>
              <span className="text-[9px] font-normal text-blue-400">Persentase</span>
            </h3>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="truncate pr-2">8. Lanjut Usia Terlantar</span>
                  <span className="text-blue-400">34%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 w-[34%]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="truncate pr-2">5. Anak dengan Disabilitas</span>
                  <span className="text-indigo-400">22%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 w-[22%]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="truncate pr-2">26. Fakir Miskin</span>
                  <span className="text-emerald-400">18%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 w-[18%]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="truncate pr-2">14. Gelandangan & Pengemis</span>
                  <span className="text-orange-400">12%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-400 w-[12%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-700/80">
            <button
              onClick={() => setActiveTab('terverifikasi')}
              className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{isEn ? 'VIEW ALL 26 CATEGORIES' : 'LIHAT SEMUA 26 KATEGORI'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Verifikasi Preview & Social Feed Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Preview Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span>{isEn ? 'Immediate Verification Required' : 'Butuh Verifikasi Segera'}</span>
            </h3>
            <span
              onClick={() => setActiveTab('verifikasi')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer flex items-center gap-1"
            >
              <span>{isEn ? 'View All' : 'Lihat Semua'}</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/60 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-2.5 text-[10px] text-slate-400 font-bold uppercase">Nama / NIK</th>
                  <th className="px-4 py-2.5 text-[10px] text-slate-400 font-bold uppercase">Desa</th>
                  <th className="px-4 py-2.5 text-[10px] text-slate-400 font-bold uppercase">Kategori</th>
                  <th className="px-4 py-2.5 text-[10px] text-slate-400 font-bold uppercase text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {pendingList.slice(0, 3).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-xs font-bold text-slate-800">{item.nama}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{item.nik}</p>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium">{item.namaDesa}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-orange-50 text-orange-700 border border-orange-200 text-[9px] font-bold rounded-full">
                        {item.kategoriPPKS.split('.')[1] || item.kategoriPPKS}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setActiveTab('verifikasi')}
                        className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold rounded shadow-sm transition-colors cursor-pointer"
                      >
                        Periksa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Social Feed Preview List */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-tight">
              {isEn ? 'Village Social Activity' : 'Interaksi Sosial Desa'}
            </h3>
            <span
              onClick={() => setActiveTab('sosial')}
              className="text-xs font-semibold text-slate-500 hover:text-blue-600 cursor-pointer"
            >
              {socialPosts.length} Update Baru
            </span>
          </div>

          <div className="p-4 flex-1 space-y-4 overflow-y-auto max-h-[220px] divide-y divide-slate-50">
            {socialPosts.slice(0, 2).map((post, index) => (
              <div key={post.id} className={`flex gap-3.5 ${index > 0 ? 'pt-3' : ''}`}>
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="w-9 h-9 rounded-lg object-cover flex-shrink-0 border border-slate-200 bg-slate-100"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 truncate pr-2">
                      {post.desaName || 'Dinsos Haltim'}
                    </span>
                    <span className="text-[10px] text-slate-400 flex-shrink-0">{post.timestamp.split(',')[0]}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {post.captions}
                  </p>
                  <div className="flex gap-4 pt-1 text-[10px] font-bold text-slate-400">
                    <span className="flex items-center gap-1 text-blue-600">
                      👍 {post.likesCount} Suka
                    </span>
                    <span className="flex items-center gap-1">
                      💬 {post.comments.length} Komentar
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
            <button
              onClick={() => setActiveTab('sosial')}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              {isEn ? 'Open Social Wall' : 'Buka Halaman Interaksi Sosial'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
