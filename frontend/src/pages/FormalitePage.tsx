import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Phone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FORMALITE_GALLERY } from '../data/formaliteGallery';
import { UI_COPY, pickText } from '../data/content';
import type { FormaliteGalleryItem } from '../types';
import { Modal } from '../components/Modal';
import { GirihDivider } from '../components/PersianArt';

export const FormalitePage: React.FC = () => {
  const { lang, isRtl, siteSettings, navigateTo } = useApp();
  const [filter, setFilter] = useState<'all' | FormaliteGalleryItem['category']>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const filtered =
    filter === 'all' ? FORMALITE_GALLERY : FORMALITE_GALLERY.filter((g) => g.category === filter);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  const goPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % filtered.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        isRtl ? goNext() : goPrev();
      } else if (e.key === 'ArrowRight') {
        isRtl ? goPrev() : goNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const filters: { id: 'all' | FormaliteGalleryItem['category']; fa: string; en: string }[] = [
    { id: 'all', fa: `همه عکس‌ها (${FORMALITE_GALLERY.length})`, en: `All Photos (${FORMALITE_GALLERY.length})` },
    { id: 'formalite', fa: 'فرمالیته عروس و داماد', en: 'Bridal Formalite' },
    { id: 'exclusive', fa: 'شات‌های اختصاصی مجموعه', en: 'Exclusive Mansion Shots' },
  ];

  return (
    <div className="pt-20 sm:pt-24 pb-16 min-h-screen girih-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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

        {/* Page Header (Zero prices shown) */}
        <header className="text-center max-w-3xl mx-auto space-y-3">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--accent-gold-soft)',
              color: 'var(--accent-gold)',
            }}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{pickText(UI_COPY.formalite.photographerBadge, lang)}</span>
          </div>

          <h1
            className={`text-3xl sm:text-5xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {pickText(UI_COPY.formalite.title, lang)}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pickText(UI_COPY.formalite.subtitle, lang)}
          </p>
        </header>

        <GirihDivider className="my-4" />

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setActiveIndex(null);
                }}
                className="min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent-gold)',
                        borderColor: 'var(--accent-gold)',
                        color: '#ffffff',
                      }
                    : {
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {lang === 'fa' ? f.fa : f.en}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-Inspired Real Photo Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group break-inside-avoid w-full text-start rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer block"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="relative overflow-hidden bg-black/5">
                <img
                  src={item.image}
                  alt={pickText(item.title, lang)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 start-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-amber-200 border border-amber-300/25">
                  {item.category === 'formalite'
                    ? lang === 'fa'
                      ? 'فرمالیته عروس و داماد'
                      : 'Bridal Formalite'
                    : lang === 'fa'
                      ? 'شات اختصاصی مجموعه'
                      : 'Exclusive Shot'}
                </span>
                <div className="absolute top-3 end-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center opacity-85 group-hover:opacity-100">
                  <Expand className="w-4 h-4" />
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--accent-gold)' }}>
                  <Heart className="w-3 h-3" />
                  <span>{pickText(item.location, lang)}</span>
                </div>
                <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  {pickText(item.title, lang)}
                </h2>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {pickText(item.caption, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center pt-4">
          <a
            href={`tel:${siteSettings.phoneMobile.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full font-semibold text-sm text-white shadow-lg"
            style={{ backgroundColor: 'var(--accent-turquoise)' }}
          >
            <Phone className="w-4 h-4" />
            <span>
              {lang === 'fa'
                ? `هماهنگی وقت فرمالیته: ${siteSettings.phoneMobile}`
                : `Book Formalite Session: ${siteSettings.phoneMobile}`}
            </span>
          </a>
        </div>
      </div>

      {/* Swipe-Capable Lightbox Modal */}
      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveIndex(null)}
        titleId="formalite-lightbox-title"
        maxWidthClass="max-w-4xl"
        closeLabel={lang === 'fa' ? 'بستن گالری' : 'Close gallery'}
      >
        {activeItem && (
          <div
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX;
              if (Math.abs(diff) > 45) {
                if (diff > 0) {
                  isRtl ? goNext() : goPrev();
                } else {
                  isRtl ? goPrev() : goNext();
                }
              }
              setTouchStartX(null);
            }}
          >
            <div className="relative h-80 sm:h-[520px] overflow-hidden bg-black">
              <img
                src={activeItem.image}
                alt={pickText(activeItem.title, lang)}
                className="w-full h-full object-contain"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={goPrev}
                aria-label={lang === 'fa' ? 'قبلی' : 'Previous'}
                className="absolute top-1/2 -translate-y-1/2 start-3 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
              >
                {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={lang === 'fa' ? 'بعدی' : 'Next'}
                className="absolute top-1/2 -translate-y-1/2 end-3 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
              >
                {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-1.5">
              <div className="text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
                {pickText(activeItem.location, lang)}
              </div>
              <h3 id="formalite-lightbox-title" className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {pickText(activeItem.title, lang)}
              </h3>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                {pickText(activeItem.caption, lang)}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
