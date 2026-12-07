import React, { useRef, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Film, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GirihDivider } from './PersianArt';

interface HighlightMovieItem {
  id: string;
  src: string;
  poster: string;
  badge: { fa: string; en: string };
  ariaLabel: { fa: string; en: string };
}

const HIGHLIGHT_MOVIES: HighlightMovieItem[] = [
  {
    id: 'movie-1',
    src: '/movie/video-output-027440B9-7BE7-44EF-A76C-A838F55FE4BB-1.mov',
    poster: `/images/HotelImages/${encodeURIComponent('تالار شاهنشین.jpg')}`,
    badge: { fa: 'فیلم مراسمات ۱', en: 'Highlight Reel I' },
    ariaLabel: {
      fa: 'ویدیوی اول از مراسم‌ها و جشن‌های خانه تاریخی معتمدی',
      en: 'First highlight reel of celebrations at Motamedi Historic House',
    },
  },
  {
    id: 'movie-2',
    src: '/movie/video-output-6FF73FB0-D16E-4BE9-A029-A2338B95CCA8-1.mov',
    poster: `/images/HotelImages/${encodeURIComponent('حیاط اندرونی.jpg')}`,
    badge: { fa: 'فیلم مراسمات ۲', en: 'Highlight Reel II' },
    ariaLabel: {
      fa: 'ویدیوی دوم از مراسم‌ها و جشن‌های خانه تاریخی معتمدی',
      en: 'Second highlight reel of celebrations at Motamedi Historic House',
    },
  },
];

interface EventsHighlightVideoProps {
  compact?: boolean;
}

export const EventsHighlightVideo: React.FC<EventsHighlightVideoProps> = ({ compact = false }) => {
  const { lang, isRtl, navigateTo } = useApp();
  const [missingMap, setMissingMap] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const handlePlay = (activeId: string) => {
    for (const [id, el] of Object.entries(videoRefs.current)) {
      if (id !== activeId && el && !el.paused) {
        el.pause();
      }
    }
  };

  return (
    <div
      className={`rounded-3xl border overflow-hidden ${compact ? 'p-4 sm:p-6' : 'p-5 sm:p-8'}`}
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-editorial)',
      }}
    >
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Two Vertical Event Highlight Videos Side by Side */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HIGHLIGHT_MOVIES.map((movie) => {
            const isMissing = Boolean(missingMap[movie.id]);
            return (
              <div
                key={movie.id}
                className="relative rounded-2xl overflow-hidden border bg-black aspect-[9/15] shadow-lg"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="pointer-events-none absolute top-3 start-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md bg-black/55 text-white border border-white/20">
                  <Film className="w-3 h-3 text-amber-300" />
                  <span>{movie.badge[lang]}</span>
                </div>

                {isMissing ? (
                  <div className="relative w-full h-full">
                    <img
                      src={movie.poster}
                      alt={movie.ariaLabel[lang]}
                      className="w-full h-full object-cover opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent flex flex-col items-center justify-center p-4 text-center text-white">
                      <p className="text-xs sm:text-sm font-bold">
                        {lang === 'fa'
                          ? 'ویدیو در حال آماده‌سازی است'
                          : 'Video Loading'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <video
                    ref={(el) => {
                      videoRefs.current[movie.id] = el;
                    }}
                    src={movie.src}
                    poster={movie.poster}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => handlePlay(movie.id)}
                    onError={() =>
                      setMissingMap((prev) => ({ ...prev, [movie.id]: true }))
                    }
                    className="w-full h-full object-cover"
                    aria-label={movie.ariaLabel[lang]}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Editorial Description */}
        <div className="lg:col-span-5 space-y-4 text-start">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-gold)',
            }}
          >
            <Film className="w-3.5 h-3.5 shrink-0" />
            <span>
              {lang === 'fa' ? 'فیلم‌های مراسمات و جشن‌ها' : 'Ceremonies & Celebrations Reels'}
            </span>
          </div>

          <h2
            className={`text-xl sm:text-2xl lg:text-3xl font-bold leading-snug ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
            style={{ color: 'var(--text-primary)' }}
          >
            {lang === 'fa'
              ? 'لحظه‌های ماندگار عروسی، عقد، تولد و جشن‌ها در خانه معتمدی'
              : 'Memorable Weddings, Birthdays & Gatherings at Motamedi House'}
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {lang === 'fa'
              ? 'گزیده‌ای از حال‌وهوای برگزاری مراسم عقد، عروسی، جشن تولد و دورهمی‌های خصوصی در تالار شاه‌نشین ۹ اُرسی و حیاط اندرونی خانه تاریخی معتمدی.'
              : 'A glimpse into intimate Aghd ceremonies, weddings, milestone birthdays, and private celebrations held beneath the stained-glass Orosi windows and inner courtyard.'}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs" style={{ color: 'var(--accent-turquoise)' }}>
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'fa'
                ? 'عقد و عروسی • جشن تولد • مهمانی‌های خصوصی'
                : 'Aghd & Weddings • Birthdays • Private Galas'}
            </span>
          </div>

          {compact && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('events')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-semibold text-white cursor-pointer transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--accent-turquoise)' }}
              >
                <span>{lang === 'fa' ? 'مشاهده بخش کامل برگزاری مراسمات' : 'Explore Events & Ceremonies'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const EventsVideoSection: React.FC = () => {
  const { lang } = useApp();

  return (
    <section
      id="events-film"
      className="py-12 sm:py-16 relative"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
            {lang === 'fa' ? 'گزارش تصویری جشن‌ها' : 'CELEBRATIONS REEL'}
          </div>
          <h2
            className={`text-2xl sm:text-4xl font-bold ${
              lang === 'fa' ? 'font-fa-display' : 'font-en-display'
            }`}
          >
            {lang === 'fa' ? 'ویدیوهای مراسم‌های خانه تاریخی معتمدی' : 'Events Highlight Reels at Motamedi House'}
          </h2>
        </div>

        <GirihDivider className="my-2" />

        <EventsHighlightVideo compact />
      </div>
    </section>
  );
};
