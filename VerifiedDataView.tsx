import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PPKSData } from '../types';
import { KATEGORI_PPKS_26 } from '../data/seedData';
import { 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  MapPin, 
  User, 
  ImageIcon, 
  X, 
  FileSpreadsheet, 
  AlertCircle 
} from 'lucide-react';

export const VerifiedDataView: React.FC = () => {
  const { ppksList, villages, settings } = useApp();
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedVillage, setSelectedVillage] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [detailItem, setDetailItem] = useState<PPKSData | null>(null);

  const isEn = settings.language === 'en';
  const verifiedList = useMemo(() => {
    return ppksList.filter(p => p.status === 'disetujui' || p.status === 'ditolak');
  }, [ppksList]);

  // Unique villages list for filter
  const villageNames = useMemo(() => {
    const set = new Set(verifiedList.map(p => p.namaDesa));
    return Array.from(set);
  }, [verifiedList]);

  // Filtered data
  const filteredData = useMemo(() => {
    return verifiedList.filter(item => {
      const matchCat = selectedCategory === 'all' || item.kategoriPPKS === selectedCategory;
      const matchVil = selectedVillage === 'all' || item.namaDesa === selectedVillage;
      const matchSearch = searchQuery === '' || 
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.nik.includes(searchQuery);

      return matchCat && matchVil && matchSearch;
    });
  }, [verifiedList, selectedCategory, selectedVillage, searchQuery]);

  return (
    <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-[#f1f5f9]">
      {/* Top Filter Controls Card */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-blue-600" />
              <span>{isEn ? 'Verified PPKS Citizen Registry' : 'Data PPKS Terverifikasi (Disetujui & Ditolak)'}</span>
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-bold">
                {filteredData.length} Data
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {isEn ? 'Complete records of verified welfare recipients across Halmahera Timur villages.' : 'Arsip lengkap hasil verifikasi usulan bansos PPKS 26 Kategori dari seluruh desa.'}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => { setSelectedCategory('all'); setSelectedVillage('all'); setSearchQuery(''); }}
              className="text-xs text-blue-600 hover:text-blue-800 font-bold px-3 py-1.5 bg-blue-50 rounded-lg cursor-pointer transition-colors"
            >
              {isEn ? 'Reset Filters' : 'Reset Filter'}
            </button>
          </div>
        </div>

        {/* Filters grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search NIK/Name */}
          <div className="md:col-span-4 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? 'Search Name or NIK...' : 'Pencarian Nama / NIK...'}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-blue-600 outline-none"
            />
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>

          {/* Filter 26 Kategori */}
          <div className="md:col-span-5 flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-600 truncate"
            >
              <option value="all">⚡ Semua 26 Kategori PPKS</option>
              {KATEGORI_PPKS_26.map(k => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>

          {/* Filter Desa */}
          <div className="md:col-span-3">
            <select
              value={selectedVillage}
              onChange={(e) => setSelectedVillage(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">🏡 Semua Desa</option>
              {villageNames.map(v => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase">No</th>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase">Nama Pemohon & NIK</th>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase">No HP/WA</th>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase">Desa & Alamat</th>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase">Kategori PPKS</th>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase">Pendapatan & Kel</th>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase">Status</th>
                <th className="px-4 py-3 text-[10px] text-slate-400 font-bold uppercase text-right">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-12 text-center text-slate-400">
                    Tidak ditemukan data yang sesuai dengan filter pencarian Anda.
                  </td>
                </tr>
              ) : (
                filteredData.map((item, idx) => {
                  const isApproved = item.status === 'disetujui';

                  return (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3.5 font-bold text-slate-400">{idx + 1}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <img src={item.fotoDiri} alt={item.nama} className="w-8 h-8 rounded-full object-cover border border-slate-200 flex-shrink-0" />
                          <div>
                            <p className="font-bold text-slate-800">{item.nama}</p>
                            <p className="text-[10px] font-mono text-slate-500">{item.nik}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono font-medium text-blue-600">{item.noHpWa}</td>
                      <td className="px-4 py-3.5 max-w-[180px]">
                        <p className="font-bold text-slate-800">{item.namaDesa}</p>
                        <p className="text-[10px] text-slate-500 truncate">{item.alamatLengkap}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-semibold rounded text-[10px]">
                          {item.kategoriPPKS.split('.')[1] || item.kategoriPPKS}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-mono">
                        <p className="font-bold text-emerald-600">Rp {item.pendapatanKeluarga.toLocaleString('id-ID')}</p>
                        <p className="text-[10px] text-slate-400">{item.jumlahAnggotaKeluarga} Anggota</p>
                      </td>
                      <td className="px-4 py-3.5">
                        {isApproved ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md font-bold text-[10px]">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>DISETUJUI</span>
                          </span>
                        ) : (
                          <span 
                            title={item.alasanTolak} 
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 rounded-md font-bold text-[10px] cursor-help"
                          >
                            <XCircle className="w-3 h-3 text-red-600" />
                            <span>DITOLAK</span>
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          onClick={() => setDetailItem(item)}
                          className="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow-sm transition-colors cursor-pointer inline-flex items-center gap-1 text-[10px]"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Foto</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL POPUP FOR VERIFIED ITEM */}
      {detailItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col animate-scaleUp">
            <div className={`p-6 text-white flex items-center justify-between sticky top-0 z-20 ${detailItem.status === 'disetujui' ? 'bg-emerald-800' : 'bg-red-800'}`}>
              <div>
                <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  Status: {detailItem.status === 'disetujui' ? '✓ Telah Disetujui Dinsos' : '✕ Ditolak Dinsos'}
                </span>
                <h3 className="text-lg font-bold mt-1">{detailItem.nama}</h3>
                <p className="text-xs opacity-90 font-mono">NIK: {detailItem.nik} • {detailItem.kategoriPPKS}</p>
              </div>
              <button onClick={() => setDetailItem(null)} className="p-2 hover:bg-black/20 rounded-full cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {detailItem.status === 'ditolak' && detailItem.alasanTolak && (
                <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-xl flex items-start gap-3 text-red-800 text-xs">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold uppercase tracking-wider text-[10px] text-red-600">Alasan Penolakan Dinsos:</p>
                    <p className="mt-0.5 font-medium">{detailItem.alasanTolak}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-xl border border-slate-200 text-xs">
                <div className="space-y-2">
                  <p><span className="text-slate-400">Tempat Tanggal Lahir:</span> <strong className="text-slate-800">{detailItem.tempatLahir}, {detailItem.tanggalLahir}</strong></p>
                  <p><span className="text-slate-400">No HP/WA:</span> <strong className="text-blue-600 font-mono">{detailItem.noHpWa}</strong></p>
                  <p><span className="text-slate-400">Alamat Lengkap:</span> <strong className="text-slate-800">{detailItem.alamatLengkap}</strong></p>
                </div>
                <div className="space-y-2">
                  <p><span className="text-slate-400">Desa / Kecamatan:</span> <strong className="text-slate-800">{detailItem.namaDesa}, Kec. {detailItem.kecamatan}</strong></p>
                  <p><span className="text-slate-400">Anggota Keluarga:</span> <strong className="text-slate-800">{detailItem.jumlahAnggotaKeluarga} Orang</strong></p>
                  <p><span className="text-slate-400">Pendapatan Bulanan:</span> <strong className="text-emerald-600">Rp {detailItem.pendapatanKeluarga.toLocaleString('id-ID')}</strong></p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-blue-600" />
                  <span>Arsip Foto Di Lapangan (5 Foto Terverifikasi)</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {[
                    { label: 'Foto Diri', src: detailItem.fotoDiri },
                    { label: 'Depan Rumah', src: detailItem.fotoRumahDepan },
                    { label: 'Samping Rumah', src: detailItem.fotoRumahSamping },
                    { label: 'Belakang Rumah', src: detailItem.fotoRumahBelakang },
                    { label: 'Kondisi Bantuan', src: detailItem.fotoKondisiBantuan },
                  ].map((img, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-600 text-center">{img.label}</p>
                      <a href={img.src} target="_blank" rel="noreferrer">
                        <img src={img.src} alt={img.label} className="w-full h-28 object-cover rounded-lg border border-slate-200 hover:opacity-80 transition-opacity" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-100 border-t border-slate-200 text-right">
              <button onClick={() => setDetailItem(null)} className="px-6 py-2 bg-slate-800 text-white font-bold rounded-lg text-xs cursor-pointer">Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
