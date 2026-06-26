import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, VillageAccount, PPKSData, SocialPost, NotificationItem, AppSettings, UserRole 
} from '../types';
import { 
  INITIAL_USERS, INITIAL_VILLAGES, INITIAL_PPKS_DATA, INITIAL_SOCIAL_POSTS, INITIAL_NOTIFICATIONS 
} from '../data/seedData';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  villages: VillageAccount[];
  ppksList: PPKSData[];
  socialPosts: SocialPost[];
  notifications: NotificationItem[];
  settings: AppSettings;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Actions
  login: (username: string, password?: string) => boolean;
  logout: () => void;
  quickSwitchUser: (role: UserRole) => void;
  
  approveVerification: (id: string) => void;
  rejectVerification: (id: string, reason: string) => void;
  submitNewPPKS: (data: Omit<PPKSData, 'id' | 'status' | 'tanggalPengajuan' | 'diajukanOlehUsername'>) => void;
  
  createVillageAccount: (data: Omit<VillageAccount, 'id' | 'totalInputData'>) => void;
  updateVillagePassword: (id: string, newPass: string) => void;
  
  toggleLikePost: (postId: string) => void;
  addComment: (postId: string, content: string, parentCommentId?: string) => void;
  createPost: (captions: string, images: string[]) => void;
  
  markAllNotifAsRead: () => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  updateUserProfile: (partial: Partial<User>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_PREFIX = 'dinsos_haltim_v1_';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial from localStorage or Seed
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default logged in as Dinsos Admin
  });

  const [villages, setVillages] = useState<VillageAccount[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'villages');
    return saved ? JSON.parse(saved) : INITIAL_VILLAGES;
  });

  const [ppksList, setPpksList] = useState<PPKSData[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'ppks');
    return saved ? JSON.parse(saved) : INITIAL_PPKS_DATA;
  });

  const [socialPosts, setSocialPosts] = useState<SocialPost[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'posts');
    return saved ? JSON.parse(saved) : INITIAL_SOCIAL_POSTS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'notifs');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'settings');
    return saved ? JSON.parse(saved) : {
      darkMode: false,
      language: 'id',
      pushNotifications: true,
      twoFactorAuth: false,
      multiDeviceSync: true
    };
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Save changes to localStorage
  useEffect(() => { localStorage.setItem(STORAGE_PREFIX + 'users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem(STORAGE_PREFIX + 'current_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem(STORAGE_PREFIX + 'villages', JSON.stringify(villages)); }, [villages]);
  useEffect(() => { localStorage.setItem(STORAGE_PREFIX + 'ppks', JSON.stringify(ppksList)); }, [ppksList]);
  useEffect(() => { localStorage.setItem(STORAGE_PREFIX + 'posts', JSON.stringify(socialPosts)); }, [socialPosts]);
  useEffect(() => { localStorage.setItem(STORAGE_PREFIX + 'notifs', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem(STORAGE_PREFIX + 'settings', JSON.stringify(settings)); }, [settings]);

  // Apply dark mode class to html document
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  // Actions
  const login = (username: string, passwordInput?: string): boolean => {
    // Check Dinsos admin
    if (username.toLowerCase() === 'admin' || username.toLowerCase() === 'dinsos' || username === 'admin_dinsos') {
      setCurrentUser(users[0]);
      setActiveTab('dashboard');
      return true;
    }
    
    // Check village account
    const village = villages.find(v => v.username.toLowerCase() === username.toLowerCase());
    if (village) {
      // Find corresponding user or create transient user
      const userDesa: User = {
        id: 'user-' + village.id,
        name: village.namaKades,
        username: village.username,
        role: 'desa',
        avatar: village.fotoKades,
        desaName: village.namaDesa,
        kecamatan: village.kecamatan,
        phone: village.noHpKades
      };
      setCurrentUser(userDesa);
      setActiveTab('dashboard');
      return true;
    }

    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const quickSwitchUser = (role: UserRole) => {
    if (role === 'dinsos') {
      setCurrentUser(users[0]);
      setActiveTab('dashboard');
    } else {
      setCurrentUser(users[1]); // Desa Kota Maba
      setActiveTab('dashboard');
    }
  };

  const approveVerification = (id: string) => {
    setPpksList(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: 'disetujui', alasanTolak: undefined };
      }
      return item;
    }));
    
    // Add notif
    const target = ppksList.find(p => p.id === id);
    if (target) {
      const newNotif: NotificationItem = {
        id: 'notif-' + Date.now(),
        title: 'Verifikasi Disetujui',
        message: `Usulan bantuan PPKS atas nama ${target.nama} telah disetujui oleh Dinas Sosial.`,
        type: 'info',
        read: false,
        timestamp: 'Baru saja'
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const rejectVerification = (id: string, reason: string) => {
    setPpksList(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: 'ditolak', alasanTolak: reason };
      }
      return item;
    }));

    const target = ppksList.find(p => p.id === id);
    if (target) {
      const newNotif: NotificationItem = {
        id: 'notif-' + Date.now(),
        title: 'Verifikasi Ditolak',
        message: `Usulan PPKS atas nama ${target.nama} ditolak. Alasan: ${reason}`,
        type: 'verification',
        read: false,
        timestamp: 'Baru saja'
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const submitNewPPKS = (data: Omit<PPKSData, 'id' | 'status' | 'tanggalPengajuan' | 'diajukanOlehUsername'>) => {
    const newItem: PPKSData = {
      ...data,
      id: 'ppks-' + Date.now(),
      status: 'pending',
      tanggalPengajuan: new Date().toISOString().slice(0, 10) + ' ' + new Date().toTimeString().slice(0, 5),
      diajukanOlehUsername: currentUser?.username || 'desa_user'
    };

    setPpksList(prev => [newItem, ...prev]);

    // increment total input
    if (currentUser?.desaName) {
      setVillages(prev => prev.map(v => v.namaDesa === currentUser.desaName ? { ...v, totalInputData: v.totalInputData + 1 } : v));
    }

    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: 'Usulan Baru Pengajuan Desa',
      message: `${currentUser?.desaName || 'Akun Desa'} mengajukan data PPKS baru atas nama ${data.nama}.`,
      type: 'verification',
      read: false,
      timestamp: 'Baru saja',
      relatedId: newItem.id
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const createVillageAccount = (data: Omit<VillageAccount, 'id' | 'totalInputData'>) => {
    const newVillage: VillageAccount = {
      ...data,
      id: 'v-' + Date.now(),
      totalInputData: 0
    };
    setVillages(prev => [newVillage, ...prev]);
  };

  const updateVillagePassword = (id: string, newPass: string) => {
    setVillages(prev => prev.map(v => v.id === id ? { ...v, password: newPass } : v));
  };

  const toggleLikePost = (postId: string) => {
    if (!currentUser) return;
    const identifier = currentUser.desaName || currentUser.username;
    
    setSocialPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = post.likedBy.includes(identifier);
        return {
          ...post,
          likesCount: isLiked ? post.likesCount - 1 : post.likesCount + 1,
          likedBy: isLiked ? post.likedBy.filter(u => u !== identifier) : [...post.likedBy, identifier]
        };
      }
      return post;
    }));
  };

  const addComment = (postId: string, content: string, parentCommentId?: string) => {
    if (!currentUser) return;

    const newComment = {
      id: 'c-' + Date.now(),
      postId,
      authorName: currentUser.desaName ? `${currentUser.name} (${currentUser.desaName})` : currentUser.name,
      authorAvatar: currentUser.avatar,
      authorRole: currentUser.role,
      desaName: currentUser.desaName,
      content,
      timestamp: 'Baru saja',
      replies: []
    };

    setSocialPosts(prev => prev.map(post => {
      if (post.id === postId) {
        if (!parentCommentId) {
          return { ...post, comments: [...post.comments, newComment] };
        } else {
          return {
            ...post,
            comments: post.comments.map(c => c.id === parentCommentId ? { ...c, replies: [...c.replies, newComment] } : c)
          };
        }
      }
      return post;
    }));
  };

  const createPost = (captions: string, images: string[]) => {
    if (!currentUser) return;
    const newPost: SocialPost = {
      id: 'post-' + Date.now(),
      authorName: currentUser.desaName ? `${currentUser.name} (${currentUser.desaName})` : `${currentUser.name} (Dinsos Haltim)`,
      authorAvatar: currentUser.avatar,
      authorRole: currentUser.role,
      desaName: currentUser.desaName,
      captions,
      images,
      likesCount: 0,
      likedBy: [],
      comments: [],
      timestamp: 'Baru saja'
    };
    setSocialPosts(prev => [newPost, ...prev]);

    const notif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: 'Unggahan Interaksi Sosial',
      message: `${currentUser.desaName || 'Dinsos Haltim'} mengunggah foto aktivitas baru.`,
      type: 'social',
      read: false,
      timestamp: 'Baru saja'
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const markAllNotifAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const updateSettings = (partial: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  };

  const updateUserProfile = (partial: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...partial };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
  };

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser, users, villages, ppksList, socialPosts, notifications, settings, activeTab, setActiveTab,
      login, logout, quickSwitchUser,
      approveVerification, rejectVerification, submitNewPPKS,
      createVillageAccount, updateVillagePassword,
      toggleLikePost, addComment, createPost,
      markAllNotifAsRead, updateSettings, updateUserProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
