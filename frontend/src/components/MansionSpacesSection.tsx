import React from 'react';
import { ArrowUpLeft, ArrowUpRight, CalendarHeart, Camera, Coffee } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MANSION_SPACES, UI_COPY, pickText } from '../data/content';
import { GirihDivider } from './PersianArt';

export const MansionSpacesSection: React.FC = () => {
  const { lang, theme, isRtl, navigateTo } = useApp();

  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="spaces" className="py-16 sm:py-24 scroll-mt-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Mansion Spaces Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {pickText(UI_COPY.spaces.eyebrow, lang)}
          </div>
          <h2
            className={`text-2xl sm:text-4xl lg:text-5xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {pickText(UI_COPY.spaces.title, lang)}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pickText(UI_COPY.spaces.subtitle, lang)}
          </p>
        </div>

        {/* Dedicated Mansion Spaces Grid (Separated from Formalite) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {MANSION_SPACES.map((space) => (
            <article
              key={space.id}
              className="group rounded-3xl border overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img
                  src={space.image}
                  alt={pickText(space.title, lang)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{
                    filter: theme === 'night' ? 'brightness(0.84) contrast(1.06)' : 'brightness(1)',
                  }}
                />
                <span className="absolute top-3 start-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-amber-200 border border-amber-300/25">
                  {pickText(space.tag, lang)}
                </span>
              </div>

              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3
                    className={`text-lg sm:text-xl font-bold ${
                      lang === 'fa' ? 'font-fa-display' : 'font-en-display text-2xl'
                    }`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {pickText(space.title, lang)}
                  </h3>
                  <div className="text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
                    {pickText(space.subtitle, lang)}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed pt-1" style={{ color: 'var(--text-secondary)' }}>
                    {pickText(space.description, lang)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <GirihDivider className="my-6" />

        {/* Teaser Links to Separate Pages (Café Menu, Events, Formalite) */}
        <div className="space-y-5">
          <h3
            className={`text-xl sm:text-2xl font-bold text-center ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display text-3xl'
            }`}
          >
            {pickText(UI_COPY.spaces.teasersTitle, lang)}
          </h3>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => navigateTo('cafe')}
              className="text-start p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-4 transition-all hover:-translate-y-1 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-gold-soft)', color: 'var(--accent-gold)' }}>
                  <Coffee className="w-5 h-5" />
                </div>
                <h4 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  {pickText(UI_COPY.cafe.title, lang)}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pickText(UI_COPY.spaces.cafeTeaserDesc, lang)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--accent-turquoise)' }}>
                <span>{pickText(UI_COPY.spaces.openPageCta, lang)}</span>
                <ArrowIcon className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('events')}
              className="text-start p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-4 transition-all hover:-translate-y-1 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-turquoise-soft)', color: 'var(--accent-turquoise)' }}>
                  <CalendarHeart className="w-5 h-5" />
                </div>
                <h4 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  {pickText(UI_COPY.events.title, lang)}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pickText(UI_COPY.spaces.eventsTeaserDesc, lang)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--accent-turquoise)' }}>
                <span>{pickText(UI_COPY.spaces.openPageCta, lang)}</span>
                <ArrowIcon className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('formalite')}
              className="text-start p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-4 transition-all hover:-translate-y-1 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-gold-soft)', color: 'var(--accent-gold)' }}>
                  <Camera className="w-5 h-5" />
                </div>
                <h4 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  {pickText(UI_COPY.formalite.title, lang)}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pickText(UI_COPY.spaces.formaliteTeaserDesc, lang)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--accent-turquoise)' }}>
                <span>{pickText(UI_COPY.spaces.openPageCta, lang)}</span>
                <ArrowIcon className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

