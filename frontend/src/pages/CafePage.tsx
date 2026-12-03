import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Coffee, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAFE_MENU_ITEMS, UI_COPY, formatToman, pickText } from '../data/content';
import type { CafeItem } from '../types';
import { GirihDivider, ShamsaSeal } from '../components/PersianArt';

export const CafePage: React.FC = () => {
  const { lang, isRtl, cafeOverrides, siteSettings, navigateTo } = useApp();
  const [activeCategory, setActiveCategory] = useState<'all' | CafeItem['category']>('all');

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const visibleItems = CAFE_MENU_ITEMS.filter((item) => {
    const ov = cafeOverrides[item.id];
    if (ov && !ov.available) return false;
    return activeCategory === 'all' || item.category === activeCategory;
  });

  return (
    <div className="pt-20 sm:pt-24 pb-16 min-h-screen girih-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Breadcrumb */}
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

        {/* Page Hero Header */}
        <header className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {pickText(UI_COPY.cafe.eyebrow, lang)}
          </div>
          <h1
            className={`text-3xl sm:text-5xl font-bold ${lang === 'fa' ? 'font-fa-display' : 'font-en-display'
              }`}
          >
            {pickText(UI_COPY.cafe.title, lang)}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pickText(UI_COPY.cafe.subtitle, lang)}
          </p>
          <div className="text-xs font-semibold" style={{ color: 'var(--accent-turquoise)' }}>
            {lang === 'fa'
              ? `ساعت بازدید و سرو کافه: ${siteSettings.cafeHoursFa}`
              : `Café & Visiting Hours: ${siteSettings.cafeHoursEn}`}
          </div>
        </header>

        <GirihDivider className="my-4" />

        {/* Sticky Mobile-First Category Chip Bar (solid bg avoids backdrop-blur scroll lag) */}
        <div
          className="sticky top-[64px] z-20 -mx-4 px-4 py-3 border-y shadow-xs"
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
            {UI_COPY.cafe.categories.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className="shrink-0 min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
                  style={
                    active
                      ? {
                        backgroundColor: 'var(--accent-turquoise)',
                        borderColor: 'var(--accent-turquoise)',
                        color: '#ffffff',
                      }
                      : {
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }
                  }
                >
                  {pickText(cat.label, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Item Cards Grid — Photo Support + Graceful Heritage Placeholder */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleItems.map((item) => {
            const ov = cafeOverrides[item.id];
            const imgSrc = ov?.image || item.image;
            const customPrice = ov?.price;
            const catMeta = UI_COPY.cafe.categories.find((c) => c.id === item.category);

            return (
              <article
                key={item.id}
                className="cafe-card rounded-3xl border overflow-hidden flex flex-col shadow-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {/* Item Photo or Graceful Placeholder */}
                <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={pickText(item.name, lang)}
                      width={900}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative girih-pattern">
                      <ShamsaSeal className="w-14 h-14 text-[var(--accent-gold)] opacity-55 mb-2" />
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
                        <Coffee className="w-3.5 h-3.5" />
                        <span>{catMeta ? pickText(catMeta.label, lang) : ''}</span>
                      </div>
                      <span className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'fa' ? 'تصویر به‌زودی از پنل ادمین افزوده می‌شود' : 'Photo slot ready in Admin'}
                      </span>
                    </div>
                  )}

                  {item.signature && (
                    <span
                      className="absolute top-3 start-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md bg-black/65 text-amber-200 border border-amber-300/30"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{lang === 'fa' ? 'ویژه عمارت' : 'Signature'}</span>
                    </span>
                  )}
                </div>

                {/* Item Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        {pickText(item.name, lang)}
                      </h2>
                      {typeof customPrice === 'number' && customPrice > 0 && (
                        <span
                          className="shrink-0 px-2.5 py-1 rounded-xl text-xs font-bold border"
                          style={{
                            backgroundColor: 'var(--bg-secondary)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--accent-gold)',
                          }}
                        >
                          {formatToman(customPrice, lang)}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {pickText(item.description, lang)}
                    </p>
                  </div>

                  <div className="text-[11px] font-medium pt-2 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                    <span>{catMeta ? pickText(catMeta.label, lang) : ''}</span>
                    <span>{lang === 'fa' ? item.name.en : item.name.fa}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

