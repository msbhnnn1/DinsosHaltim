/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from './context/AppContext';
import { LoginView } from './components/LoginView';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { PendingVerificationView } from './components/PendingVerificationView';
import { VerifiedDataView } from './components/VerifiedDataView';
import { VillageAccountsView } from './components/VillageAccountsView';
import { SocialInteractionView } from './components/SocialInteractionView';
import { AccountSettingsView } from './components/AccountSettingsView';

export default function App() {
  const { currentUser, activeTab } = useApp();

  if (!currentUser) {
    return <LoginView />;
  }

  return (
    <div className="flex h-screen w-full bg-[#f1f5f9] font-sans text-slate-800 overflow-hidden select-none sm:select-auto">
      {/* High Density Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header />

        <div className="flex-1 flex flex-col min-h-0 overflow-hidden relative">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'verifikasi' && <PendingVerificationView />}
          {activeTab === 'terverifikasi' && <VerifiedDataView />}
          {activeTab === 'akun-desa' && <VillageAccountsView />}
          {activeTab === 'sosial' && <SocialInteractionView />}
          {activeTab === 'pengaturan' && <AccountSettingsView />}
        </div>
      </main>
    </div>
  );
}
