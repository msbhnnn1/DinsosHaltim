export type UserRole = 'dinsos' | 'desa';

export interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  avatar: string;
  email?: string;
  phone?: string;
  desaName?: string;
  kecamatan?: string;
}

export interface VillageAccount {
  id: string;
  namaDesa: string;
  kecamatan: string;
  namaKades: string;
  noHpKades: string;
  fotoKades: string;
  namaPj: string;
  noHpPj: string;
  fotoPj: string;
  fotoKantor: string;
  username: string;
  password: string;
  isActive: boolean;
  totalInputData: number;
}

export type StatusVerifikasi = 'pending' | 'disetujui' | 'ditolak';

export interface PPKSData {
  id: string;
  nama: string;
  nik: string;
  noHpWa: string;
  alamatLengkap: string;
  namaDesa: string;
  kecamatan: string;
  kategoriPPKS: string;
  tempatLahir: string;
  tanggalLahir: string;
  fotoDiri: string;
  fotoRumahDepan: string;
  fotoRumahSamping: string;
  fotoRumahBelakang: string;
  fotoKondisiBantuan: string;
  jumlahAnggotaKeluarga: number;
  pendapatanKeluarga: number; // in IDR
  status: StatusVerifikasi;
  alasanTolak?: string;
  tanggalPengajuan: string;
  diajukanOlehUsername: string;
}

export interface SocialComment {
  id: string;
  postId: string;
  authorName: string;
  authorAvatar: string;
  authorRole: UserRole;
  desaName?: string;
  content: string;
  timestamp: string;
  replies: SocialComment[];
}

export interface SocialPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorRole: UserRole;
  desaName?: string;
  captions: string;
  images: string[];
  likesCount: number;
  likedBy: string[]; // usernames or desa names
  comments: SocialComment[];
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'verification' | 'social';
  read: boolean;
  timestamp: string;
  relatedId?: string;
}

export interface AppSettings {
  darkMode: boolean;
  language: 'id' | 'en';
  pushNotifications: boolean;
  twoFactorAuth: boolean;
  multiDeviceSync: boolean;
}
