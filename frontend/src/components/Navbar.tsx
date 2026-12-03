import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarHeart,
  Camera,
  Coffee,
  Compass,
  Globe,
  Home,
  Hotel,
  Landmark,
  MapPin,
  Menu,
  Moon,
  Settings2,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_COPY, pickText } from '../data/content';
import type { PageRoute } from '../types';
import { ShamsaSeal } from './PersianArt';

const NAV_ICONS: Record<string, React.ReactNode> = {
  welcome: <Home className="w-4 h-4" />,
  discover: <Compass className="w-4 h-4" />,
  spaces: <Landmark className="w-4 h-4" />,
  suites: <Hotel className="w-4 h-4" />,
  cafe: <Coffee className="w-4 h-4" />,
  events: <CalendarHeart className="w-4 h-4" />,
  formalite: <Camera className="w-4 h-4" />,
  contact: <MapPin className="w-4 h-4" />,
};

export const Navbar: React.FC = () => {
  const {
    lang,
    theme,
    route,
    activeSection,
    isRtl,
    toggleLang,
    toggleTheme,
    navigateTo,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => drawerRef.current?.focus(), 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (targetRoute: PageRoute, hash?: string) => {
    setDrawerOpen(false);
    navigateTo(targetRoute, hash);
  };

  const isNavItemActive = (itemRoute: PageRoute, itemId: string) => {
    if (route !== 'home') {
      return itemRoute === route;
    }
    if (itemRoute !== 'home') return false;
    return activeSection === itemId || (activeSection === 'history' && itemId === 'welcome');
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 backdrop-blur-md border-b ${
          scrolled ? 'shadow-md' : ''
        }`}
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: scrolled ? 'var(--border-strong)' : 'var(--border-subtle)',
        }}
      >
        <div
          className={`max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2 lg:gap-4 transition-all duration-300 ${
            scrolled ? 'h-16' : 'h-[72px]'
          }`}
        >
          {/* Brand Logo + Title */}
          <button
            type="button"
            onClick={() => handleNavClick('home', 'welcome')}
            className="flex items-center gap-2.5 min-w-0 flex-1 lg:flex-initial lg:shrink-0 text-start group cursor-pointer"
          >
            <div className="text-[var(--accent-gold)] transition-transform duration-500 group-hover:rotate-45 shrink-0">
              <ShamsaSeal className="w-9 h-9 sm:w-10 sm:h-10" />
            </div>
            <div className="min-w-0 leading-tight">
              <div
                className={`text-sm sm:text-base font-bold truncate whitespace-nowrap ${
                  lang === 'fa' ? 'font-fa-display' : 'font-en-display text-lg'
                }`}
                style={{ color: 'var(--text-primary)' }}
              >
                {pickText(UI_COPY.brand.short, lang)}
              </div>
              <div
                className="text-[10px] sm:text-[11px] truncate whitespace-nowrap"
                style={{ color: 'var(--accent-gold)' }}
              >
                {pickText(UI_COPY.brand.city, lang)}
              </div>
            </div>
          </button>

          {/* Laptop & Desktop Navigation Pill Bar (1024px+): Single-Line, Never Wraps, Clear Hover & Active States */}
          <nav
            aria-label={lang === 'fa' ? 'منوی اصلی' : 'Primary Navigation'}
            className="hidden lg:flex items-center flex-nowrap gap-0.5 p-1 rounded-full border shrink-0"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {UI_COPY.nav.map((item) => {
              const active = isNavItemActive(item.route, item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.route, item.hash)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-2 xl:px-3 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-turquoise)] text-white shadow-sm'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {pickText(item.label, lang)}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Admin Button ONLY in top bar (desktop) & inside top nav drawer (mobile) */}
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              aria-label={pickText(UI_COPY.controls.adminLabel, lang)}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-full border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                route === 'admin'
                  ? 'bg-[var(--accent-turquoise)] text-white'
                  : 'bg-[var(--bg-card)] text-[var(--accent-turquoise)] hover:bg-[var(--accent-turquoise)] hover:text-white'
              }`}
              style={{
                borderColor: 'var(--border-strong)',
              }}
            >
              <Settings2 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">{pickText(UI_COPY.controls.adminLabel, lang)}</span>
            </button>

            {/* Day/Night Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={lang === 'fa' ? 'تغییر حالت شب و روز' : 'Toggle Day and Night mode'}
              className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-[38px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 rounded-full border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:bg-[var(--accent-gold)] hover:text-white"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--accent-gold-soft)',
                color: 'var(--text-primary)',
              }}
            >
              {theme === 'day' ? (
                <>
                  <Sun className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span className="hidden xl:inline">{pickText(UI_COPY.controls.dayLabel, lang)}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span className="hidden xl:inline">{pickText(UI_COPY.controls.nightLabel, lang)}</span>
                </>
              )}
            </button>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
              className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-[38px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 rounded-full border text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--accent-gold-soft)]"
              style={{
                borderColor: 'var(--border-subtle)',
              }}
            >
              <Globe className="w-3.5 h-3.5 text-[var(--accent-turquoise)] shrink-0" />
              <span>{lang === 'fa' ? 'EN' : 'فا'}</span>
            </button>

            {/* Mobile/Tablet Hamburger Button */}
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={lang === 'fa' ? 'باز کردن منو' : 'Open menu'}
              aria-expanded={drawerOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border cursor-pointer"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-In Hospitality Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/65 backdrop-blur-sm flex justify-end"
          onClick={() => setDrawerOpen(false)}
          role="presentation"
        >
          <div
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'fa' ? 'منوی ناوبری' : 'Navigation Menu'}
            onClick={(e) => e.stopPropagation()}
            className={`w-[86%] max-w-sm h-full flex flex-col border-s shadow-2xl outline-none transition-transform duration-300 ${
              isRtl ? 'rounded-e-none' : 'rounded-s-none'
            }`}
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Drawer Header */}
            <div
              className="px-5 py-4 border-b flex items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ShamsaSeal className="w-8 h-8 text-[var(--accent-gold)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                    {pickText(UI_COPY.brand.short, lang)}
                  </div>
                  <div className="text-[11px] truncate" style={{ color: 'var(--accent-gold)' }}>
                    {pickText(UI_COPY.brand.city, lang)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={lang === 'fa' ? 'بستن منو' : 'Close menu'}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              {UI_COPY.nav.map((item) => {
                const active = isNavItemActive(item.route, item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.route, item.hash)}
                    className="w-full min-h-[48px] px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 text-sm font-semibold transition-all cursor-pointer"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--accent-gold-soft)',
                            borderColor: 'var(--accent-gold)',
                            color: 'var(--accent-gold)',
                          }
                        : {
                            backgroundColor: 'var(--bg-secondary)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }
                    }
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[var(--accent-gold)]">{NAV_ICONS[item.id]}</span>
                      <span>{pickText(item.label, lang)}</span>
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Drawer Footer: Admin Pricing + Quick Controls */}
            <div
              className="p-4 border-t space-y-3"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}
            >
              <button
                type="button"
                onClick={() => handleNavClick('admin')}
                className="w-full min-h-[48px] px-4 py-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: route === 'admin' ? 'var(--accent-turquoise)' : 'var(--accent-turquoise-soft)',
                  borderColor: 'var(--accent-turquoise)',
                  color: route === 'admin' ? '#ffffff' : 'var(--accent-turquoise)',
                }}
              >
                <Settings2 className="w-4 h-4" />
                <span>{pickText(UI_COPY.controls.adminLabel, lang)}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="min-h-[44px] px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {theme === 'day' ? <Moon className="w-4 h-4 text-[var(--accent-gold)]" /> : <Sun className="w-4 h-4 text-[var(--accent-gold)]" />}
                  <span>{theme === 'day' ? pickText(UI_COPY.controls.nightLabel, lang) : pickText(UI_COPY.controls.dayLabel, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="min-h-[44px] px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Globe className="w-4 h-4 text-[var(--accent-turquoise)]" />
                  <span>{lang === 'fa' ? 'English' : 'فارسی'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
