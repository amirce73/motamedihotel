import React, { useState } from 'react';
import { BookOpen, ScrollText, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FULL_HISTORICAL_MANUSCRIPT, HISTORY_CHAPTERS, UI_COPY, pickText } from '../data/content';
import { Modal } from './Modal';
import { GirihDivider, ShamsaSeal } from './PersianArt';

export const HistorySection: React.FC = () => {
  const { lang } = useApp();
  const [activeChapterId, setActiveChapterId] = useState(HISTORY_CHAPTERS[0].id);
  const [manuscriptOpen, setManuscriptOpen] = useState(false);

  const activeChapter =
    HISTORY_CHAPTERS.find((c) => c.id === activeChapterId) || HISTORY_CHAPTERS[0];

  return (
    <section id="history" className="py-16 sm:py-24 scroll-mt-24 relative overflow-hidden girih-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {pickText(UI_COPY.history.eyebrow, lang)}
          </div>
          <h2
            className={`text-2xl sm:text-4xl lg:text-5xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {pickText(UI_COPY.history.title, lang)}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pickText(UI_COPY.history.subtitle, lang)}
          </p>
        </div>

        <GirihDivider className="my-8 sm:my-10" />

        {/* Interactive Historical Chapters */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Chapter Timeline Navigation */}
          <div className="lg:col-span-4 space-y-3">
            {HISTORY_CHAPTERS.map((chapter) => {
              const active = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapterId(chapter.id)}
                  className="w-full text-start p-5 rounded-2xl border transition-all duration-300 cursor-pointer hover:border-[var(--accent-gold)]"
                  style={{
                    backgroundColor: active ? 'var(--bg-card)' : 'var(--bg-elevated)',
                    borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                    boxShadow: active ? 'var(--shadow-editorial)' : 'none',
                  }}
                >
                  <div className="text-xs font-semibold mb-1" style={{ color: 'var(--accent-gold)' }}>
                    {pickText(chapter.eraLabel, lang)}
                  </div>
                  <div className="text-[11px] font-mono-tech mb-2" style={{ color: 'var(--text-muted)' }}>
                    {pickText(chapter.years, lang)}
                  </div>
                  <h3
                    className={`text-base sm:text-lg font-bold leading-snug ${
                      lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                    }`}
                  >
                    {pickText(chapter.title, lang)}
                  </h3>
                </button>
              );
            })}

            {/* Full Manuscript Modal Button — Always Opens Immediate Reader Modal */}
            <button
              type="button"
              onClick={() => setManuscriptOpen(true)}
              className="w-full min-h-[52px] flex items-center justify-between gap-3 p-4 rounded-2xl border text-xs sm:text-sm font-bold transition-all cursor-pointer hover:brightness-105"
              style={{
                backgroundColor: 'var(--accent-gold)',
                borderColor: 'var(--accent-gold)',
                color: '#ffffff',
              }}
            >
              <span className="inline-flex items-center gap-2">
                <ScrollText className="w-4 h-4 shrink-0" />
                <span>{pickText(UI_COPY.history.fullTextBtn, lang)}</span>
              </span>
              <BookOpen className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Active Chapter Reader Card */}
          <div
            className="lg:col-span-8 p-6 sm:p-10 rounded-3xl border space-y-6"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-editorial)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="space-y-1">
                <div className="text-xs font-semibold" style={{ color: 'var(--accent-turquoise)' }}>
                  {pickText(activeChapter.eraLabel, lang)} • {pickText(activeChapter.years, lang)}
                </div>
                <h3
                  className={`text-xl sm:text-3xl font-bold ${
                    lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                  }`}
                >
                  {pickText(activeChapter.title, lang)}
                </h3>
              </div>
              <div className="text-[var(--accent-gold)] opacity-80">
                <ShamsaSeal className="w-12 h-12" />
              </div>
            </div>

            <blockquote
              className="p-4 rounded-2xl border-s-4 text-sm sm:text-base font-medium leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--accent-gold)',
                color: 'var(--text-primary)',
              }}
            >
              {pickText(activeChapter.lead, lang)}
            </blockquote>

            <div className="space-y-4">
              {activeChapter.paragraphs[lang].map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-[1.95]" style={{ color: 'var(--text-secondary)' }}>
                  {para}
                </p>
              ))}
            </div>

            {/* Key Figures & Historical Sources */}
            <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center gap-2 text-xs font-semibold mb-3" style={{ color: 'var(--accent-gold)' }}>
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'fa' ? 'چهره‌ها و اسناد کلیدی این فصل' : 'Key Figures & Historical Sources'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeChapter.keyFigures[lang].map((fig, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Star className="w-3 h-3 text-[var(--accent-gold)]" />
                    {fig}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Historical Manuscript Reader Modal */}
      <Modal
        open={manuscriptOpen}
        onClose={() => setManuscriptOpen(false)}
        titleId="full-manuscript-title"
        maxWidthClass="max-w-3xl"
        closeLabel={pickText(UI_COPY.history.hideFullTextBtn, lang)}
      >
        <div
          className="px-6 py-5 pe-14 border-b flex items-center gap-3"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <ShamsaSeal className="w-9 h-9 text-[var(--accent-gold)] shrink-0" />
          <div>
            <div className="text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
              {pickText(UI_COPY.history.eyebrow, lang)}
            </div>
            <h3
              id="full-manuscript-title"
              className={`text-lg sm:text-2xl font-bold ${
                lang === 'fa' ? 'font-fa-display' : 'font-en-display'
              }`}
              style={{ color: 'var(--text-primary)' }}
            >
              {lang === 'fa'
                ? 'متن کامل تاریخچه منصب ملاباشی و منجم‌باشی'
                : 'Complete Historical Manuscript: Molabashi & Monajjem-Bashi'}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-4">
          {FULL_HISTORICAL_MANUSCRIPT[lang].map((para, idx) => (
            <p key={idx} className="text-sm sm:text-base leading-[2]" style={{ color: 'var(--text-secondary)' }}>
              {para}
            </p>
          ))}
        </div>
      </Modal>
    </section>
  );
};
