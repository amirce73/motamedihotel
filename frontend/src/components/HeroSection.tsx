import React, { useState } from 'react';
import { ArrowDownLeft, ArrowDownRight, BookOpen, MapPin, Moon, Sparkles, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_COPY, pickText } from '../data/content';
import { Modal } from './Modal';
import { ShamsaSeal } from './PersianArt';

export const HeroSection: React.FC = () => {
  const { lang, theme, isRtl, setTheme } = useApp();
  const [storyOpen, setStoryOpen] = useState(false);
  const isNight = theme === 'night';

  return (
    <section
      id="welcome"
      className="relative pt-20 sm:pt-24 pb-12 sm:pb-16 overflow-hidden girih-pattern"
    >
      {/* Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{ background: 'var(--glow-ambient)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Mobile-first order: Image FIRST on mobile (order-1), Text BELOW (order-2); side-by-side on desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* HERO IMAGE — Order 1 on mobile, Order 2 on desktop */}
          <div className="w-full lg:col-span-6 lg:order-2">
            <div
              className="relative p-2 sm:p-3.5 rounded-t-[110px] sm:rounded-t-[170px] rounded-b-3xl border shadow-2xl transition-all duration-700"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="relative overflow-hidden rounded-t-[102px] sm:rounded-t-[158px] rounded-b-2xl aspect-[4/3.2] sm:aspect-[4/3.6]">
                <img
                  src={`/images/HotelImages/${encodeURIComponent('حیاط اندرونی.jpg')}`}
                  alt={pickText(UI_COPY.brand.name, lang)}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover transition-all duration-1000"
                  style={{
                    filter: isNight
                      ? 'brightness(0.48) contrast(1.16) saturate(1.12) hue-rotate(195deg)'
                      : 'brightness(1.02) saturate(1.05)',
                  }}
                />

                {/* Night Mode Lantern Glow Overlay */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
                    isNight ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 62%, rgba(224,172,75,0.34), rgba(10,16,30,0.45) 55%, rgba(6,10,20,0.75) 100%)',
                    }}
                  />
                  <div className="absolute top-[28%] start-[22%] w-24 h-24 rounded-full bg-amber-400/25 blur-xl animate-lantern" />
                  <div className="absolute top-[24%] end-[22%] w-24 h-24 rounded-full bg-amber-300/25 blur-xl animate-lantern" />
                </div>

                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                <div className="absolute bottom-4 inset-x-4 sm:inset-x-5 flex items-end justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-[11px] uppercase text-amber-300 font-mono-tech truncate">
                      ISFAHAN • MOTAMEDI HISTORIC HOUSE
                    </div>
                    <div className="text-xs sm:text-sm font-semibold mt-0.5 truncate">
                      {lang === 'fa'
                        ? 'خانه تاریخی معتمدی — حیاط اندرونی، تالار ۹ اُرسی و ۸ اتاق'
                        : 'Motamedi House — Inner Courtyard, 9-Orosi Hall & 8 Rooms'}
                    </div>
                  </div>
                  <ShamsaSeal className="w-9 h-9 text-amber-300 shrink-0 hidden sm:block animate-float-slow" />
                </div>
              </div>
            </div>
          </div>

          {/* EDITORIAL INTRO COPY — Order 2 on mobile (below photo), Order 1 on desktop */}
          <div className="w-full lg:col-span-6 lg:order-1 space-y-5 text-start">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--accent-gold-soft)',
                color: 'var(--accent-gold)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{pickText(UI_COPY.hero.kicker, lang)}</span>
            </div>

            <div
              className={`text-base sm:text-xl font-semibold ${
                lang === 'fa' ? 'font-fa-display text-lg sm:text-2xl' : 'font-en-display italic'
              }`}
              style={{ color: 'var(--accent-turquoise)' }}
            >
              {pickText(UI_COPY.hero.poem, lang)}
            </div>

            <h1
              className={`text-2xl sm:text-4xl lg:text-5xl font-bold leading-snug ${
                lang === 'fa' ? 'font-fa-display' : 'font-en-display leading-[1.1]'
              }`}
              style={{ color: 'var(--text-primary)' }}
            >
              {isNight
                ? pickText(UI_COPY.hero.titleNight, lang)
                : pickText(UI_COPY.hero.titleDay, lang)}
            </h1>

            {/* Concise 1-2 Sentence Intro + Modal Read More Trigger */}
            <p
              className="text-sm sm:text-base leading-relaxed max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {pickText(UI_COPY.hero.shortSummary, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border text-xs sm:text-sm font-semibold transition-colors cursor-pointer hover:bg-[var(--accent-gold-soft)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--accent-gold)',
                }}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{pickText(UI_COPY.hero.readMoreBtn, lang)}</span>
              </button>

              {/* Quick Day / Night Switch */}
              <div
                className="inline-flex items-center p-1 rounded-full border gap-1"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setTheme('day')}
                  className="min-h-[38px] px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                  style={
                    !isNight
                      ? { backgroundColor: 'var(--accent-gold)', color: '#fffdf8' }
                      : { color: 'var(--text-secondary)' }
                  }
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{pickText(UI_COPY.controls.dayLabel, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('night')}
                  className="min-h-[38px] px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                  style={
                    isNight
                      ? { backgroundColor: 'var(--accent-gold)', color: '#090e17' }
                      : { color: 'var(--text-secondary)' }
                  }
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{pickText(UI_COPY.controls.nightLabel, lang)}</span>
                </button>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#suites"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-full font-semibold text-sm shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent-turquoise)',
                  color: '#ffffff',
                }}
              >
                <span>{pickText(UI_COPY.hero.ctaPrimary, lang)}</span>
                {isRtl ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-full border font-semibold text-sm transition-colors hover:bg-[var(--accent-gold-soft)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <MapPin className="w-4 h-4 text-[var(--accent-gold)]" />
                <span>{pickText(UI_COPY.hero.ctaSecondary, lang)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full Mansion Story Modal */}
      <Modal
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        titleId="hero-story-modal-title"
        closeLabel={lang === 'fa' ? 'بستن' : 'Close'}
      >
        <div className="h-52 sm:h-64 overflow-hidden">
          <img
            src={`/images/HotelImages/${encodeURIComponent('حیاط اندرونی.jpg')}`}
            alt={pickText(UI_COPY.brand.name, lang)}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 sm:p-8 space-y-4">
          <div className="text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
            {pickText(UI_COPY.hero.kicker, lang)}
          </div>
          <h2
            id="hero-story-modal-title"
            className={`text-xl sm:text-2xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display text-3xl'
            }`}
            style={{ color: 'var(--text-primary)' }}
          >
            {pickText(UI_COPY.hero.fullStoryModalTitle, lang)}
          </h2>
          <div className="space-y-3">
            {UI_COPY.hero.storyModalParagraphs[lang].map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Modal>
    </section>
  );
};
