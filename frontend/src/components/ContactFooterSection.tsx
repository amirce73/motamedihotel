import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Smartphone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LOCATION_CONFIG, UI_COPY, buildMapLinks, pickText } from '../data/content';
import { BrandLogo, GirihDivider } from './PersianArt';

export const SiteFooter: React.FC = () => {
  const { lang, navigateTo, siteSettings } = useApp();
  return (
    <footer
      className="py-10 border-t"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-start">
        <div className="flex items-center gap-3">
          <BrandLogo className="w-[82px] aspect-[16/9]" />
          <div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {pickText(UI_COPY.brand.short, lang)}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {lang === 'fa' ? siteSettings.addressFa : siteSettings.addressEn}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => navigateTo('home', 'suites')}
            className="px-3 py-1.5 rounded-full hover:underline cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            {lang === 'fa' ? 'اتاق‌های اقامتی' : 'Rooms'}
          </button>
          <button
            type="button"
            onClick={() => navigateTo('cafe')}
            className="px-3 py-1.5 rounded-full hover:underline cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            {lang === 'fa' ? 'منوی کافه' : 'Café Menu'}
          </button>
          <button
            type="button"
            onClick={() => navigateTo('events')}
            className="px-3 py-1.5 rounded-full hover:underline cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            {lang === 'fa' ? 'مراسمات' : 'Events'}
          </button>
          <button
            type="button"
            onClick={() => navigateTo('formalite')}
            className="px-3 py-1.5 rounded-full hover:underline cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            {lang === 'fa' ? 'فرمالیته و عکاسی در مجموعه' : 'Formalite & Studio'}
          </button>
          <a
            href={`tel:${siteSettings.phoneLandline.replace(/[^0-9+]/g, '')}`}
            className="px-3 py-1.5 rounded-full font-semibold"
            style={{ color: 'var(--accent-gold)' }}
            dir="ltr"
          >
            {siteSettings.phoneLandline}
          </a>
        </div>
      </div>
    </footer>
  );
};

export const ContactFooterSection: React.FC = () => {
  const { lang, siteSettings } = useApp();
  const [copied, setCopied] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const mapLoadedRef = useRef(false);

  const mapLinks = buildMapLinks(siteSettings.latitude, siteSettings.longitude);
  const displayAddress = lang === 'fa' ? siteSettings.addressFa : siteSettings.addressEn;

  useEffect(() => {
    mapLoadedRef.current = false;
    setMapFailed(false);
    const timer = window.setTimeout(() => {
      if (!mapLoadedRef.current) {
        setMapFailed(true);
      }
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [siteSettings.latitude, siteSettings.longitude]);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(displayAddress).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-24 scroll-mt-24 relative"
        style={{ backgroundColor: 'var(--bg-secondary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="text-xs font-semibold uppercase" style={{ color: 'var(--accent-gold)' }}>
              {pickText(UI_COPY.contact.eyebrow, lang)}
            </div>
            <h2
              className={`text-2xl sm:text-4xl lg:text-5xl font-bold ${
                lang === 'fa' ? 'font-fa-display' : 'font-en-display'
              }`}
            >
              {pickText(UI_COPY.contact.title, lang)}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {pickText(UI_COPY.contact.subtitle, lang)}
            </p>
          </div>

          <GirihDivider className="my-8 sm:my-10" />

          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Real Interactive Map + Direct Navigation App Buttons (Neshan / Balad / Google Maps / geo:) */}
            <div
              className="lg:col-span-7 p-5 sm:p-7 rounded-3xl border space-y-5 flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-editorial)',
              }}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{lang === 'fa' ? 'نشانی و موقعیت دقیق روی نقشه' : 'Exact Mansion Location'}</span>
                    </div>
                    <p className="text-sm sm:text-base font-bold leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {displayAddress}
                    </p>
                    <p className="text-xs font-mono-tech" dir="ltr" style={{ color: 'var(--text-muted)' }}>
                      {siteSettings.latitude}° N, {siteSettings.longitude}° E
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    aria-label={lang === 'fa' ? 'کپی نشانی' : 'Copy Address'}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border text-[var(--accent-gold)] hover:bg-[var(--accent-gold-soft)] cursor-pointer shrink-0"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                {copied && (
                  <div className="text-xs font-semibold text-[var(--accent-turquoise)]">
                    {lang === 'fa' ? 'نشانی دقیق در حافظه کپی شد.' : 'Address copied to clipboard.'}
                  </div>
                )}

                {/* Real Embedded OpenStreetMap Interactive Frame + Graceful Fallback */}
                <div
                  className="relative w-full h-64 sm:h-80 rounded-2xl border overflow-hidden"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {!mapFailed ? (
                    <iframe
                      title={lang === 'fa' ? 'موقعیت خانه تاریخی معتمدی روی نقشه' : 'Motamedi Historic House Map'}
                      src={mapLinks.osmEmbed}
                      loading="lazy"
                      onLoad={() => {
                        mapLoadedRef.current = true;
                        setMapFailed(false);
                      }}
                      onError={() => setMapFailed(true)}
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3 girih-pattern">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                        style={{ backgroundColor: 'var(--accent-turquoise)', color: '#ffffff' }}
                      >
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {displayAddress}
                      </div>
                      <p className="text-xs max-w-sm" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'fa'
                          ? 'برای مسیریابی دقیق می‌توانید مستقیماً نشان، بلد یا گوگل مپس را باز کنید.'
                          : 'Tap Neshan, Balad, or Google Maps below for direct turn-by-turn directions.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          mapLoadedRef.current = false;
                          setMapFailed(false);
                        }}
                        className="px-4 py-2 rounded-full border text-xs font-semibold cursor-pointer"
                        style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-gold)' }}
                      >
                        {lang === 'fa' ? 'تلاش مجدد بارگذاری نقشه' : 'Retry Map Embed'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation App Deep-Link Buttons (Neshan, Balad, Google Maps) */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-turquoise)' }}>
                  <Navigation className="w-4 h-4 shrink-0" />
                  <span>{pickText(UI_COPY.contact.mapAppsTitle, lang)}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <a
                    href={mapLinks.neshan}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={lang === 'fa' ? 'مسیریابی با نشان' : 'Navigate with Neshan'}
                    className="min-h-[44px] sm:min-h-[48px] px-1.5 sm:px-3 py-2 rounded-2xl border flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--accent-turquoise)',
                      borderColor: 'var(--accent-turquoise)',
                      color: '#ffffff',
                    }}
                  >
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/95 p-0.5 flex items-center justify-center shrink-0 shadow-xs">
                      <img
                        src="/icon/Neshan-Logo.svg"
                        alt={lang === 'fa' ? 'نشان' : 'Neshan'}
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span className="whitespace-nowrap">{lang === 'fa' ? 'نشان' : 'Neshan'}</span>
                    <ExternalLink className="hidden sm:inline-block w-3.5 h-3.5 shrink-0 opacity-85" />
                  </a>

                  <a
                    href={mapLinks.balad}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={lang === 'fa' ? 'مسیریابی با بلد' : 'Navigate with Balad'}
                    className="min-h-[44px] sm:min-h-[48px] px-1.5 sm:px-3 py-2 rounded-2xl border flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--accent-gold)',
                      borderColor: 'var(--accent-gold)',
                      color: '#ffffff',
                    }}
                  >
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/95 p-0.5 flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
                      <img
                        src="/icon/Balad-Logo.svg"
                        alt={lang === 'fa' ? 'بلد' : 'Balad'}
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span className="whitespace-nowrap">{lang === 'fa' ? 'بلد' : 'Balad'}</span>
                    <ExternalLink className="hidden sm:inline-block w-3.5 h-3.5 shrink-0 opacity-85" />
                  </a>

                  <a
                    href={mapLinks.googleDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={lang === 'fa' ? 'مسیریابی با گوگل مپس' : 'Navigate with Google Maps'}
                    className="min-h-[44px] sm:min-h-[48px] px-1.5 sm:px-3 py-2 rounded-2xl border flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold transition-colors hover:bg-[var(--accent-gold-soft)]"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/95 p-0.5 flex items-center justify-center shrink-0 shadow-xs">
                      <img
                        src="/icon/logo-google-maps.svg"
                        alt={lang === 'fa' ? 'گوگل مپس' : 'Google Maps'}
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span className="whitespace-nowrap">{lang === 'fa' ? 'گوگل مپ' : 'Google'}</span>
                    <ExternalLink className="hidden sm:inline-block w-3.5 h-3.5 shrink-0 opacity-75" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Tappable Phones, Email, Social & Working Hours */}
            <div className="lg:col-span-5 space-y-6 flex flex-col">
              <div
                className="p-5 sm:p-7 rounded-3xl border space-y-4"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--shadow-editorial)',
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className={`text-xl sm:text-2xl font-bold ${
                      lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                    }`}
                  >
                    {lang === 'fa' ? 'ارتباط مستقیم و رزرو' : 'Direct Contact & Concierge'}
                  </h3>
                  <BrandLogo className="w-20 sm:w-24 aspect-[16/9]" />
                </div>

                <div className="space-y-3">
                  <a
                    href={`tel:${siteSettings.phoneLandline.replace(/[^0-9+]/g, '')}`}
                    className="min-h-[52px] p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors hover:border-[var(--accent-gold)]"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      <Phone className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                      <span>{lang === 'fa' ? 'تلفن پذیرش عمارت' : 'Mansion Landline'}</span>
                    </span>
                    <span className="font-mono-tech text-sm font-bold" dir="ltr" style={{ color: 'var(--text-primary)' }}>
                      {siteSettings.phoneLandline}
                    </span>
                  </a>

                  <a
                    href={`tel:${siteSettings.phoneMobile.replace(/[^0-9+]/g, '')}`}
                    className="min-h-[52px] p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors hover:border-[var(--accent-gold)]"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      <Smartphone className="w-4 h-4 text-[var(--accent-turquoise)] shrink-0" />
                      <span>{lang === 'fa' ? 'همراه و هماهنگی مراسم / اقامت' : 'Mobile & Reservations'}</span>
                    </span>
                    <span className="font-mono-tech text-sm font-bold" dir="ltr" style={{ color: 'var(--text-primary)' }}>
                      {siteSettings.phoneMobile}
                    </span>
                  </a>

                  <a
                    href={`mailto:${LOCATION_CONFIG.email}`}
                    className="min-h-[52px] p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors hover:border-[var(--accent-gold)]"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      <Mail className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                      <span>{lang === 'fa' ? 'ایمیل' : 'Email'}</span>
                    </span>
                    <span className="font-mono-tech text-xs font-semibold truncate" dir="ltr" style={{ color: 'var(--text-primary)' }}>
                      {LOCATION_CONFIG.email}
                    </span>
                  </a>

                  <div
                    className="min-h-[48px] p-3.5 rounded-2xl border flex items-center justify-between gap-3"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      <Instagram className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                      <span>{lang === 'fa' ? 'اینستاگرام' : 'Instagram'}</span>
                    </span>
                    <span className="font-mono-tech text-xs font-semibold" dir="ltr" style={{ color: 'var(--text-primary)' }}>
                      {LOCATION_CONFIG.instagram}
                    </span>
                  </div>
                </div>
              </div>

              {/* Dynamic Working Hours Grid */}
              <div
                className="p-5 sm:p-7 rounded-3xl border space-y-4 flex-1"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent-turquoise)' }}>
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{lang === 'fa' ? 'ساعات کاری بخش‌های مجموعه' : 'Hours of Operation'}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl border space-y-1" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                    <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang === 'fa' ? 'بازدید از خانه معتمدی (هتل و عمارت)' : 'Motamedi House & Hotel Visiting'}
                    </div>
                    <div className="text-xs font-medium" style={{ color: 'var(--accent-gold)' }}>
                      {lang === 'fa' ? siteSettings.hotelHoursFa : siteSettings.hotelHoursEn}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl border space-y-1" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                    <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang === 'fa' ? 'کافه حیاط خانه معتمدی' : 'Motamedi Courtyard Café'}
                    </div>
                    <div className="text-xs font-medium" style={{ color: 'var(--accent-gold)' }}>
                      {lang === 'fa' ? siteSettings.cafeHoursFa : siteSettings.cafeHoursEn}
                    </div>
                  </div>
                  {UI_COPY.contact.hours.slice(2).map((h, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl border space-y-1"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                        {pickText(h.title, lang)}
                      </div>
                      <div className="text-xs font-medium" style={{ color: 'var(--accent-gold)' }}>
                        {pickText(h.time, lang)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
};
