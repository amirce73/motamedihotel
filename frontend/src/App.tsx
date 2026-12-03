import { Lock, Phone } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HouseIntroHighlight } from './components/HouseIntroHighlight';
import { HistoricTourSection } from './components/HistoricTourSection';
import { MansionSpacesSection } from './components/MansionSpacesSection';
import { EventsVideoSection } from './components/EventsHighlightVideo';
import { SuitesSection } from './components/SuitesSection';
import { HistorySection } from './components/HistorySection';
import { ContactFooterSection, SiteFooter } from './components/ContactFooterSection';
import { ShamsaSeal } from './components/PersianArt';
import { CafePage } from './pages/CafePage';
import { EventsPage } from './pages/EventsPage';
import { FormalitePage } from './pages/FormalitePage';
import { AdminPage } from './pages/AdminPage';

const SiteClosedView = () => {
  const { lang, siteSettings, navigateTo, toggleLang } = useApp();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 girih-pattern" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div
        className="max-w-lg w-full p-8 sm:p-10 rounded-3xl border text-center space-y-6"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-editorial)',
        }}
      >
        <div className="flex justify-center">
          <ShamsaSeal className="w-16 h-16 text-[var(--accent-gold)]" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {lang === 'fa' ? 'خانه تاریخی معتمدی (ملاباشی)' : 'Motamedi Historic House'}
          </div>
          <h1
            className={`text-2xl sm:text-3xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
            style={{ color: 'var(--text-primary)' }}
          >
            {lang === 'fa' ? 'سایت موقتاً بسته است' : 'Website Temporarily Closed'}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'fa' ? siteSettings.siteClosedMessageFa : siteSettings.siteClosedMessageEn}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`tel:${siteSettings.phoneLandline.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full font-semibold text-xs sm:text-sm text-white"
            style={{ backgroundColor: 'var(--accent-turquoise)' }}
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr">{siteSettings.phoneLandline}</span>
          </a>

          <button
            type="button"
            onClick={toggleLang}
            className="min-h-[44px] px-4 rounded-full border text-xs font-bold cursor-pointer"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            {lang === 'fa' ? 'English' : 'فارسی'}
          </button>
        </div>

        <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={() => navigateTo('admin')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'ورود مدیریت / سوپرادمین' : 'Admin / Super Admin Login'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const AppShell = () => {
  const { route, siteSettings } = useApp();

  if (siteSettings.siteClosed && route !== 'admin') {
    return <SiteClosedView />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {route === 'home' && (
          <>
            <HeroSection />
            <HouseIntroHighlight />
            <HistoricTourSection />
            <MansionSpacesSection />
            <EventsVideoSection />
            <SuitesSection />
            <HistorySection />
            <ContactFooterSection />
          </>
        )}
        {route === 'cafe' && (
          <>
            <CafePage />
            <SiteFooter />
          </>
        )}
        {route === 'events' && (
          <>
            <EventsPage />
            <SiteFooter />
          </>
        )}
        {route === 'formalite' && (
          <>
            <FormalitePage />
            <SiteFooter />
          </>
        )}
        {route === 'admin' && <AdminPage />}
      </main>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
