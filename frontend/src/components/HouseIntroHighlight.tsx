import React from 'react';
import { useApp } from '../context/AppContext';
import { ShamsaSeal } from './PersianArt';

const SPOTLIGHT_COPY = {
  title: {
    fa: 'خانه معتمدی (خانه تاریخی ملاباشی)',
    en: 'Motamedi House (Molabashi Historic House)',
  },
  subtitle: {
    fa: 'روایتی از تاریخ، نجوم، هنر و معماری اصیل ایرانی در قلب اصفهان',
    en: 'A Living Chronicle of History, Astronomy, Art & Authentic Persian Architecture in Isfahan',
  },
  paragraphs: {
    fa: [
      'به خانه تاریخی ملاباشی خوش آمدید؛ عمارتی که هر گوشه آن روایتگر بخشی از تاریخ، فرهنگ و هنر ایران‌زمین است.',
      'این خانه تاریخی که با نام خانه معتمدی نیز شناخته می‌شود، با پیشینه‌ای از دوران قاجار، یادگار حضور ملاباشی، منجم و ستاره‌شناس آن دوران است.',
      'در سال ۱۳۸۰، جناب آقای دکتر معتمدی این عمارت را از آخرین نوادگان ملاباشی خریداری کردند. پس از آن، مرمت و بازسازی بنا با دقت و توجه به ارزش‌های معماری و تاریخی آن آغاز شد و این روند تا سال ۱۳۹۷ ادامه یافت.',
      'امروزه خانه ملاباشی تنها یک بنای تاریخی نیست؛ بلکه مجموعه‌ای فرهنگی، گردشگری و اقامتی است که در کنار امکان بازدید از فضاهای تاریخی، به‌عنوان یک بوتیک‌هتل با هشت اتاق اقامتی پذیرای مهمانان و گردشگران است.',
      'در این عمارت، تاریخ تنها در دیوارها و سقف‌ها باقی نمانده است؛ بلکه در نقش‌ونگارها، پنجره‌های رنگی، حوض‌ها، تالارها و جزئیات معماری آن همچنان جریان دارد.',
    ],
    en: [
      'Welcome to Motamedi Historic House (Molabashi)—a sanctuary where every corner narrates Persia’s living history, culture, and art.',
      'Known widely as Motamedi House, this Qajar-era mansion preserves the legacy of the Molabashi, royal astronomer and stargazer of the court.',
      'In 1380 SH (2001 CE), Dr. Motamedi acquired the estate from the last descendants of the Molabashi family and led a painstaking architectural restoration through 1397 SH (2018 CE).',
      'Today it serves as both a cultural landmark for historic visits and an intimate eight-room heritage boutique hotel welcoming travelers from around the world.',
      'Here, history does not merely rest upon the walls and vaults—it flows vibrantly through painted ceilings, jeweled Orosi glass, courtyards, and timeless craftsmanship.',
    ],
  },
};

export const HouseIntroHighlight: React.FC = () => {
  const { lang } = useApp();

  return (
    <section
      aria-labelledby="motamedi-spotlight-title"
      className="py-8 sm:py-10 relative"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative rounded-3xl border border-s-4 p-5 sm:p-7 lg:p-8 overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            borderInlineStartColor: 'var(--accent-gold)',
            boxShadow: 'var(--shadow-editorial)',
          }}
        >
          {/* Compact Bold Header Row */}
          <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="space-y-1">
              <h2
                id="motamedi-spotlight-title"
                className={`text-xl sm:text-2xl lg:text-3xl font-extrabold ${
                  lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                }`}
                style={{ color: 'var(--text-primary)' }}
              >
                {SPOTLIGHT_COPY.title[lang]}
              </h2>
              <p
                className="text-xs sm:text-sm lg:text-base font-bold"
                style={{ color: 'var(--accent-turquoise)' }}
              >
                {SPOTLIGHT_COPY.subtitle[lang]}
              </p>
            </div>
            <ShamsaSeal className="w-9 h-9 sm:w-11 sm:h-11 text-[var(--accent-gold)] shrink-0 opacity-85" />
          </div>

          {/* Compact Multi-Column Prose on Desktop, Crisp & Bold on Mobile */}
          <div className="md:columns-2 md:gap-8 space-y-2.5 text-xs sm:text-sm leading-relaxed font-semibold" style={{ color: 'var(--text-primary)' }}>
            {SPOTLIGHT_COPY.paragraphs[lang].map((para, idx) => (
              <p key={idx} className="break-inside-avoid">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

