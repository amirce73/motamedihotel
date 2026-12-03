import React, { useState } from 'react';
import { Clock, Compass, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ARCHITECTURAL_SPOTS, UI_COPY, pickText } from '../data/content';
import type { ArchitecturalSpot } from '../types';
import { Modal } from './Modal';
import { GirihDivider } from './PersianArt';

export const HistoricTourSection: React.FC = () => {
  const { lang, theme, siteSettings } = useApp();
  const [activeSpot, setActiveSpot] = useState<ArchitecturalSpot | null>(null);

  return (
    <section
      id="discover"
      className="py-16 sm:py-24 scroll-mt-24 relative"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {pickText(UI_COPY.discover.eyebrow, lang)}
          </div>
          <h2
            className={`text-2xl sm:text-4xl lg:text-5xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {pickText(UI_COPY.discover.title, lang)}
          </h2>

          {/* Friendly User Instruction Line */}
          <p
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl border text-xs sm:text-sm font-semibold"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-gold)',
            }}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{pickText(UI_COPY.discover.instruction, lang)}</span>
          </p>

          <div className="pt-1">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-turquoise)',
              }}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{lang === 'fa' ? `ساعات بازدید: ${siteSettings.hotelHoursFa}` : `Visiting Hours: ${siteSettings.hotelHoursEn}`}</span>
            </span>
          </div>
        </div>

        <GirihDivider className="my-8 sm:my-10" />

        {/* Attractive Cards Grid — Tap any card to open Modal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {ARCHITECTURAL_SPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveSpot(spot)}
              className="group text-start rounded-3xl border overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img
                  src={spot.image}
                  alt={pickText(spot.title, lang)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{
                    filter: theme === 'night' ? 'brightness(0.84) contrast(1.06)' : 'brightness(1)',
                  }}
                />
                <div className="absolute top-3 start-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-amber-200 border border-amber-300/25">
                  {pickText(spot.era, lang)}
                </div>
                <div className="absolute bottom-3 end-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-1.5 flex-1">
                <h3
                  className={`text-base sm:text-lg font-bold ${
                    lang === 'fa' ? 'font-fa-display' : 'font-en-display text-xl'
                  }`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  {pickText(spot.title, lang)}
                </h3>
                <p className="text-xs sm:text-sm line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                  {pickText(spot.subtitle, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Discover Detail Modal (Bottom-Sheet on Mobile) */}
      <Modal
        open={Boolean(activeSpot)}
        onClose={() => setActiveSpot(null)}
        titleId="discover-spot-modal-title"
        closeLabel={lang === 'fa' ? 'بستن جزئیات' : 'Close details'}
      >
        {activeSpot && (
          <>
            <div className="relative h-56 sm:h-72 overflow-hidden">
              <img
                src={activeSpot.image}
                alt={pickText(activeSpot.title, lang)}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                <div className="text-[11px] uppercase text-amber-300 font-semibold">
                  {pickText(activeSpot.era, lang)}
                </div>
                <h3
                  id="discover-spot-modal-title"
                  className={`text-xl sm:text-3xl font-bold mt-1 ${
                    lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                  }`}
                >
                  {pickText(activeSpot.title, lang)}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {pickText(activeSpot.description, lang)}
              </p>

              <div className="grid sm:grid-cols-3 gap-2.5">
                {activeSpot.highlights[lang].map((hl, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border text-xs font-medium text-center"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {hl}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </Modal>
    </section>
  );
};
