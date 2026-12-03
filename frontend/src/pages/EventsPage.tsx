import React from 'react';
import { ArrowLeft, ArrowRight, Check, MapPin, PartyPopper, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EVENT_PACKAGES, UI_COPY, pickText } from '../data/content';
import { EventsHighlightVideo } from '../components/EventsHighlightVideo';
import { GirihDivider } from '../components/PersianArt';

export const EventsPage: React.FC = () => {
  const { lang, theme, isRtl, siteSettings, navigateTo } = useApp();
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="pt-20 sm:pt-24 pb-16 min-h-screen girih-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <button
            type="button"
            onClick={() => navigateTo('home', 'welcome')}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border text-xs font-semibold cursor-pointer transition-colors hover:bg-[var(--accent-gold-soft)]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <BackArrow className="w-4 h-4 text-[var(--accent-gold)]" />
            <span>{lang === 'fa' ? 'بازگشت به صفحه اصلی' : 'Back to Home'}</span>
          </button>
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {pickText(UI_COPY.events.eyebrow, lang)}
          </div>
          <h1
            className={`text-3xl sm:text-5xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {pickText(UI_COPY.events.title, lang)}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pickText(UI_COPY.events.subtitle, lang)}
          </p>
        </header>

        <GirihDivider className="my-4" />

        {/* Dedicated Events Highlight Video */}
        <EventsHighlightVideo />

        {/* Event Cards (Zero Prices) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
          {EVENT_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="rounded-3xl border overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pickText(pkg.title, lang)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  style={{
                    filter: theme === 'night' ? 'brightness(0.84) contrast(1.06)' : 'brightness(1)',
                  }}
                />
                <div className="absolute top-3 start-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-amber-200 border border-amber-300/25">
                  {pickText(pkg.capacity, lang)}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent-turquoise)' }}>
                    <PartyPopper className="w-4 h-4 shrink-0" />
                    <span>{pickText(pkg.space, lang)}</span>
                  </div>
                  <h2
                    className={`text-xl sm:text-2xl font-bold ${
                      lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                    }`}
                  >
                    {pickText(pkg.title, lang)}
                  </h2>
                  <p className="text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
                    {pickText(pkg.subtitle, lang)}
                  </p>
                  <p className="text-sm leading-relaxed pt-1" style={{ color: 'var(--text-secondary)' }}>
                    {pickText(pkg.description, lang)}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  {pkg.inclusions[lang].map((inc, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm" style={{ color: 'var(--text-primary)' }}>
                      <Check className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Contact / Consultation CTA */}
        <div
          className="p-6 sm:p-10 rounded-3xl border text-center space-y-5"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-editorial)',
          }}
        >
          <h2
            className={`text-xl sm:text-3xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {lang === 'fa' ? 'هماهنگی و بازدید حضوری برای برگزاری مراسم' : 'Schedule a Private Venue Walkthrough'}
          </h2>
          <p className="text-sm sm:text-base max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'fa'
              ? 'برای بازدید از تالار شاه‌نشین ۹ اُرسی، حیاط اندرونی و گفت‌وگو درباره جزئیات مراسم با ما تماس بگیرید.'
              : 'Contact our concierge desk to arrange a tour of the 9-Orosi Hall and inner courtyard for your celebration.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${siteSettings.phoneMobile.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full font-semibold text-sm text-white"
              style={{ backgroundColor: 'var(--accent-turquoise)' }}
            >
              <Phone className="w-4 h-4" />
              <span dir="ltr">{siteSettings.phoneMobile}</span>
            </a>
            <button
              type="button"
              onClick={() => navigateTo('home', 'contact')}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full border font-semibold text-sm cursor-pointer hover:bg-[var(--accent-gold-soft)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              <MapPin className="w-4 h-4 text-[var(--accent-gold)]" />
              <span>{pickText(UI_COPY.events.ctaBtn, lang)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

