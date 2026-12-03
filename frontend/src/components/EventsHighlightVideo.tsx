import React, { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Film, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GirihDivider } from './PersianArt';

const VIDEO_SRC =
  (import.meta.env.VITE_EVENTS_VIDEO_URL as string | undefined) ||
  `/images/${encodeURIComponent('فیلم مراسم ها.mp4')}`;
const VIDEO_POSTER = `/images/HotelImages/${encodeURIComponent('تالار شاهنشین.jpg')}`;

interface EventsHighlightVideoProps {
  compact?: boolean;
}

export const EventsHighlightVideo: React.FC<EventsHighlightVideoProps> = ({ compact = false }) => {
  const { lang, isRtl, navigateTo } = useApp();
  const [videoMissing, setVideoMissing] = useState(false);
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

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
        {/* Video Player */}
        <div className="lg:col-span-7">
          <div
            className="relative rounded-2xl overflow-hidden border bg-black aspect-video shadow-lg"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {videoMissing ? (
              <div className="relative w-full h-full">
                <img
                  src={VIDEO_POSTER}
                  alt={
                    lang === 'fa'
                      ? 'تالار شاه‌نشین خانه تاریخی معتمدی'
                      : 'Shahneshin Hall at Motamedi Historic House'
                  }
                  className="w-full h-full object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent flex flex-col items-center justify-center p-4 text-center text-white">
                  <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center mb-3">
                    <Film className="w-5 h-5" />
                  </div>
                  <p className="text-sm sm:text-base font-bold">
                    {lang === 'fa'
                      ? 'فیلم خلاصه مراسمات به‌زودی بارگذاری می‌شود'
                      : 'Ceremonies Highlight Video Coming Soon'}
                  </p>
                </div>
              </div>
            ) : (
              <video
                src={VIDEO_SRC}
                poster={VIDEO_POSTER}
                controls
                playsInline
                preload="metadata"
                onError={() => setVideoMissing(true)}
                className="w-full h-full object-contain"
                aria-label={
                  lang === 'fa'
                    ? 'فیلم خلاصه مراسم‌های عروسی، عقد، تولد و جشن‌ها در خانه معتمدی'
                    : 'Highlight reel of weddings, birthdays, and celebrations at Motamedi House'
                }
              />
            )}
          </div>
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
              {lang === 'fa' ? 'فیلم خلاصه مراسمات و جشن‌ها' : 'Ceremonies & Celebrations Film'}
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
            {lang === 'fa' ? 'ویدیوی مراسم‌های خانه تاریخی معتمدی' : 'Events Highlight Reel at Motamedi House'}
          </h2>
        </div>

        <GirihDivider className="my-2" />

        <EventsHighlightVideo compact />
      </div>
    </section>
  );
};

