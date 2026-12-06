import React, { useState, useMemo } from 'react';
import { SearchX, RotateCcw } from 'lucide-react';
import { ADMIN_CONFIG } from './config/adminConfig';
import {
  loadAppsFromStorage,
  saveAppsToStorage,
  resetAppsStorage,
  hasCustomLocalData,
  matchesCategoryFilter,
  hasActiveAccessCodes,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FilterBar } from './components/FilterBar';
import { AppCard } from './components/AppCard';
import { AppDetailModal } from './components/AppDetailModal';
import { AccessCodeModal } from './components/AccessCodeModal';
import { PlatformGuideSection } from './components/PlatformGuideSection';
import { AdminPinModal } from './components/AdminPinModal';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';

export default function App() {
  const [apps, setApps] = useState(() => loadAppsFromStorage());
  const [isCustomLocal, setIsCustomLocal] = useState(() => hasCustomLocalData());

  // State Filter & Pencarian Real-Time
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLicense, setSelectedLicense] = useState('all');

  // State Modal Detail Aplikasi & Aplikasi Privat
  const [selectedApp, setSelectedApp] = useState(null);
  const [pendingPrivateApp, setPendingPrivateApp] = useState(null);
  const [unlockedAppIds, setUnlockedAppIds] = useState(() => {
    try {
      const saved = sessionStorage.getItem(ADMIN_CONFIG.UNLOCKED_APPS_SESSION_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // State Mode Admin
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_CONFIG.AUTH_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);

  // Filter daftar aplikasi secara real-time
  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return apps.filter((app) => {
      // 1. Pencarian berdasarkan judul atau deskripsi
      if (q) {
        const inTitle = app.title.toLowerCase().includes(q);
        const inShortDesc = app.shortDescription.toLowerCase().includes(q);
        const inFullDesc = (app.fullDescription || '').toLowerCase().includes(q);
        const inCategory = (app.category || '').toLowerCase().includes(q);
        if (!inTitle && !inShortDesc && !inFullDesc && !inCategory) {
          return false;
        }
      }

      // 2. Filter berdasarkan Platform
      if (selectedPlatform !== 'all') {
        const linkValue = app.links?.[selectedPlatform];
        if (!linkValue || !linkValue.trim()) {
          return false;
        }
      }

      // 3. Filter berdasarkan Kategori / Jenjang
      if (!matchesCategoryFilter(app.category, selectedCategory)) {
        return false;
      }

      // 4. Filter berdasarkan Lisensi (Gratis / Berbayar)
      if (selectedLicense !== 'all') {
        if (app.licenseType !== selectedLicense) {
          return false;
        }
      }

      return true;
    });
  }, [apps, searchQuery, selectedPlatform, selectedCategory, selectedLicense]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedPlatform('all');
    setSelectedCategory('all');
    setSelectedLicense('all');
  };

  // Simpan perubahan dari Panel Admin ke state + localStorage
  const handleSaveApps = (updatedApps) => {
    setApps(updatedApps);
    saveAppsToStorage(updatedApps);
    setIsCustomLocal(true);
  };

  // Kembalikan ke data awal kode
  const handleResetToDefault = () => {
    const defaults = resetAppsStorage();
    setApps(defaults);
    setIsCustomLocal(false);
  };

  // Handler klik kartu aplikasi (cek proteksi privat terlebih dahulu)
  const handleSelectPublicApp = (app) => {
    if (hasActiveAccessCodes(app) && !unlockedAppIds.includes(app.id)) {
      setPendingPrivateApp(app);
      return;
    }
    setSelectedApp(app);
  };

  // Berhasil memasukkan kode akses aplikasi privat
  const handleUnlockPrivateApp = (app) => {
    setUnlockedAppIds((prev) => {
      const next = prev.includes(app.id) ? prev : [...prev, app.id];
      try {
        sessionStorage.setItem(ADMIN_CONFIG.UNLOCKED_APPS_SESSION_KEY, JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
    setPendingPrivateApp(null);
    setSelectedApp(app);
  };

  // Klik tombol gembok di Footer
  const handleFooterAdminClick = () => {
    if (isAdminAuthenticated) {
      setShowAdminPanel(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsPinModalOpen(true);
    }
  };

  // Berhasil memasukkan PIN
  const handleAdminAuthSuccess = () => {
    try {
      sessionStorage.setItem(ADMIN_CONFIG.AUTH_SESSION_KEY, 'true');
    } catch {
      // ignore sessionStorage error
    }
    setIsAdminAuthenticated(true);
    setIsPinModalOpen(false);
    setShowAdminPanel(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keluar dari Mode Admin
  const handleLogoutAdmin = () => {
    try {
      sessionStorage.removeItem(ADMIN_CONFIG.AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
    setIsAdminAuthenticated(false);
    setShowAdminPanel(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar
        isAdminMode={isAdminAuthenticated}
        showAdminPanel={showAdminPanel}
        onToggleAdminView={(next) => {
          setShowAdminPanel(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLogoutAdmin={handleLogoutAdmin}
      />

      <main className="flex-1">
        {showAdminPanel && isAdminAuthenticated ? (
          <AdminPanel
            apps={apps}
            onSaveApps={handleSaveApps}
            onResetToDefault={handleResetToDefault}
            isCustomLocal={isCustomLocal}
            onBackToCatalog={() => setShowAdminPanel(false)}
            onPreviewApp={(app) => setSelectedApp(app)}
          />
        ) : (
          <>
            {/* Hero Section */}
            <HeroSection totalApps={apps.length} />

            {/* Katalog Karya & Filter Real-Time */}
            <section id="katalog" className="mx-auto max-w-7xl scroll-mt-20 px-4 sm:px-6 lg:px-8">
              <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7]">
                    Eksplorasi Karya Digital
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    Katalog Aplikasi &amp; Game Edukasi
                  </h2>
                </div>
                <p className="text-sm text-slate-500">
                  Gunakan pencarian atau filter di bawah untuk menemukan media belajar yang tepat.
                </p>
              </div>

              {/* Bar Pencarian & Filter */}
              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedPlatform={selectedPlatform}
                onPlatformChange={setSelectedPlatform}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedLicense={selectedLicense}
                onLicenseChange={setSelectedLicense}
                onResetFilters={handleResetFilters}
                resultCount={filteredApps.length}
                totalCount={apps.length}
              />

              {/* Grid Kartu Aplikasi */}
              {filteredApps.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredApps.map((app) => (
                    <AppCard
                      key={app.id}
                      app={app}
                      isUnlocked={unlockedAppIds.includes(app.id)}
                      onSelectApp={handleSelectPublicApp}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0284C7]">
                    <SearchX className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                    Karya Tidak Ditemukan
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm text-slate-500">
                    Belum ada aplikasi atau game edukasi yang cocok dengan kombinasi kata kunci dan
                    filter yang dipilih.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0369A1]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Tampilkan Semua Karya</span>
                  </button>
                </div>
              )}
            </section>

            {/* Seksi Panduan Platform */}
            <PlatformGuideSection />
          </>
        )}
      </main>

      {/* Footer Resmi + Akses Gembok Admin */}
      <Footer
        isAdminMode={isAdminAuthenticated}
        onOpenAdminClick={handleFooterAdminClick}
      />

      {/* Modal Detail Aplikasi */}
      <AppDetailModal app={selectedApp} onClose={() => setSelectedApp(null)} />

      {/* Modal Verifikasi Kode Akses Aplikasi Privat */}
      <AccessCodeModal
        app={pendingPrivateApp}
        onClose={() => setPendingPrivateApp(null)}
        onUnlock={handleUnlockPrivateApp}
      />

      {/* Modal Login PIN Admin */}
      <AdminPinModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        onSuccess={handleAdminAuthSuccess}
      />
    </div>
  );
}
