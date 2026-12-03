import React, { useState } from 'react';
import { Bath, Check, Coffee, UserPlus, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HOTEL_SUITES, UI_COPY, formatToman, pickText } from '../data/content';
import type { HotelSuite } from '../types';
import { Modal } from './Modal';

export const SuitesSection: React.FC = () => {
  const { lang, theme, roomPricing } = useApp();
  const [selectedSuite, setSelectedSuite] = useState<HotelSuite | null>(null);

  return (
    <section
      id="suites"
      className="py-16 sm:py-24 scroll-mt-24 relative"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading — Clean without duplicate Admin button */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-12">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {pickText(UI_COPY.suites.eyebrow, lang)}
          </div>
          <h2
            className={`text-2xl sm:text-4xl lg:text-5xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {pickText(UI_COPY.suites.title, lang)}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pickText(UI_COPY.suites.subtitle, lang)}
          </p>
        </div>

        {/* 8 Boutique Rooms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HOTEL_SUITES.map((suite) => {
            const live = roomPricing[suite.id] || {
              nightlyRate: suite.defaultNightlyRate,
              extraGuestRate: suite.defaultExtraGuestRate,
              baseGuests: suite.baseGuests,
              maxGuests: suite.maxGuests,
              subtitleFa: suite.subtitle.fa,
              subtitleEn: suite.subtitle.en,
              available: true,
            };
            const maxGuests = live.maxGuests ?? suite.maxGuests;
            const baseGuests = live.baseGuests ?? suite.baseGuests;
            const subtitleText =
              lang === 'fa' ? live.subtitleFa ?? suite.subtitle.fa : live.subtitleEn ?? suite.subtitle.en;

            return (
              <article
                key={suite.id}
                className="group rounded-3xl border overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-editorial)',
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={suite.image}
                    alt={pickText(suite.name, lang)}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{
                      filter: theme === 'night' ? 'brightness(0.84) contrast(1.06)' : 'brightness(1)',
                    }}
                  />
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border ${
                        live.available
                          ? 'bg-emerald-950/65 text-emerald-200 border-emerald-300/30'
                          : 'bg-rose-950/75 text-rose-200 border-rose-300/30'
                      }`}
                    >
                      {live.available
                        ? lang === 'fa'
                          ? 'آماده میزبانی'
                          : 'Available'
                        : lang === 'fa'
                          ? 'تکمیل ظرفیت'
                          : 'Reserved'}
                    </span>

                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-amber-200 border border-amber-300/25">
                      {lang === 'fa' ? `حداکثر ${maxGuests} نفر` : `Max ${maxGuests}`}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3
                      className={`text-xl font-bold ${
                        lang === 'fa' ? 'font-fa-display' : 'font-en-display text-2xl'
                      }`}
                    >
                      {pickText(suite.name, lang)}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {subtitleText}
                    </p>

                    <div
                      className="p-3 rounded-2xl border space-y-1"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'fa'
                          ? `هزینه اقامت (برای ${baseGuests} نفر / هر شب)`
                          : `Nightly Rate (${baseGuests} ${baseGuests > 1 ? 'Guests' : 'Guest'})`}
                      </div>
                      <div className="text-sm sm:text-base font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                        {formatToman(live.nightlyRate, lang)}
                      </div>
                      {live.extraGuestRate !== null && (
                        <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                          {lang === 'fa'
                            ? `نفر اضافه: ${formatToman(live.extraGuestRate, lang)}`
                            : `Extra guest: ${formatToman(live.extraGuestRate, lang)}`}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5 pt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <div className="flex items-center gap-1.5">
                        <Coffee className="w-3.5 h-3.5 text-[var(--accent-turquoise)] shrink-0" />
                        <span>{pickText(UI_COPY.suites.breakfastTag, lang)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath className="w-3.5 h-3.5 text-[var(--accent-turquoise)] shrink-0" />
                        <span>{pickText(UI_COPY.suites.bathTag, lang)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSuite(suite)}
                    className="w-full min-h-[44px] py-2.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer hover:bg-[var(--accent-gold)] hover:text-white"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {pickText(UI_COPY.suites.viewDetails, lang)}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Reusable Accessible Room Detail Modal */}
      <Modal
        open={Boolean(selectedSuite)}
        onClose={() => setSelectedSuite(null)}
        titleId="suite-modal-title"
        closeLabel={lang === 'fa' ? 'بستن جزئیات اتاق' : 'Close room details'}
      >
        {selectedSuite && (() => {
          const live = roomPricing[selectedSuite.id] || {
            nightlyRate: selectedSuite.defaultNightlyRate,
            extraGuestRate: selectedSuite.defaultExtraGuestRate,
            baseGuests: selectedSuite.baseGuests,
            maxGuests: selectedSuite.maxGuests,
            subtitleFa: selectedSuite.subtitle.fa,
            subtitleEn: selectedSuite.subtitle.en,
            available: true,
          };
          const maxGuests = live.maxGuests ?? selectedSuite.maxGuests;
          const baseGuests = live.baseGuests ?? selectedSuite.baseGuests;
          const modalSubtitle =
            lang === 'fa'
              ? live.subtitleFa ?? selectedSuite.subtitle.fa
              : live.subtitleEn ?? selectedSuite.subtitle.en;
          return (
            <>
              <div className="h-56 sm:h-72 overflow-hidden">
                <img
                  src={selectedSuite.image}
                  alt={pickText(selectedSuite.name, lang)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-medium mb-1" style={{ color: 'var(--accent-gold)' }}>
                      {modalSubtitle}
                    </div>
                    <h3
                      id="suite-modal-title"
                      className={`text-2xl sm:text-3xl font-bold ${
                        lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                      }`}
                    >
                      {pickText(selectedSuite.name, lang)}
                    </h3>
                  </div>
                  <div className="text-end">
                    <div className="text-lg font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                      {formatToman(live.nightlyRate, lang)}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {lang === 'fa'
                        ? `هر شب برای ${baseGuests} نفر`
                        : `Per night (${baseGuests} ${baseGuests > 1 ? 'guests' : 'guest'})`}
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pickText(selectedSuite.description, lang)}
                </p>

                <div className="grid sm:grid-cols-2 gap-2.5">
                  <div
                    className="flex items-center gap-2 p-3 rounded-xl border text-xs font-medium"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                  >
                    <Users className="w-4 h-4 text-[var(--accent-turquoise)] shrink-0" />
                    <span>
                      {lang === 'fa'
                        ? `ظرفیت اتاق: حداکثر ${maxGuests} نفر`
                        : `Room Capacity: Max ${maxGuests} guests`}
                    </span>
                  </div>
                  {live.extraGuestRate !== null && (
                    <div
                      className="flex items-center gap-2 p-3 rounded-xl border text-xs font-medium"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                    >
                      <UserPlus className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                      <span>
                        {lang === 'fa'
                          ? `نفر اضافه: ${formatToman(live.extraGuestRate, lang)}`
                          : `Extra Guest: ${formatToman(live.extraGuestRate, lang)}`}
                      </span>
                    </div>
                  )}
                  {selectedSuite.features[lang].map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-3 rounded-xl border text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <Check className="w-4 h-4 text-[var(--accent-turquoise)] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <a
                    href="tel:03132653838"
                    className="text-xs font-semibold hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {lang === 'fa' ? 'تلفن هماهنگی: ۰۳۱۳۲۶۵۳۸۳۸' : 'Desk: 031-32653838'}
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setSelectedSuite(null)}
                    className="px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent-turquoise)' }}
                  >
                    {lang === 'fa' ? 'هماهنگی و استعلام اقامت' : 'Inquire About Stay'}
                  </a>
                </div>
              </div>
            </>
          );
        })()}
      </Modal>
    </section>
  );
};
