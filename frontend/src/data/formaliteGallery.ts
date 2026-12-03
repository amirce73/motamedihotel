import type { FormaliteGalleryItem } from '../types';

const weddingImg = (filename: string) => `/images/wedding/${encodeURIComponent(filename)}`;
const exclusiveImg = (filename: string) =>
  `/images/${encodeURIComponent('شات های اختصاصی مجموعه')}/${encodeURIComponent(filename)}`;

/**
 * Real bridal formalite photos (`public/images/wedding/`)
 * and exclusive resident photographer shots (`public/images/شات های اختصاصی مجموعه/`).
 */
export const FORMALITE_GALLERY: FormaliteGalleryItem[] = [
  // Bridal Formalite (wedding folder)
  {
    id: 'wd-1',
    title: {
      fa: 'فرمالیته عروس و داماد — قاب شماره ۱',
      en: 'Bridal & Groom Formalite — Frame I',
    },
    category: 'formalite',
    location: { fa: 'خانه تاریخی معتمدی (ملاباشی)', en: 'Motamedi Historic House' },
    caption: {
      fa: 'ثبت لحظه‌های فرمالیته عروس و داماد در فضای اصیل عمارت',
      en: 'Editorial wedding formalite captured inside the historic mansion',
    },
    image: weddingImg('IMG_0157 (1).JPG'),
    aspect: 'portrait',
  },
  {
    id: 'wd-2',
    title: {
      fa: 'فرمالیته عروس و داماد — قاب شماره ۲',
      en: 'Bridal & Groom Formalite — Frame II',
    },
    category: 'formalite',
    location: { fa: 'عمارت معتمدی اصفهان', en: 'Motamedi House, Isfahan' },
    caption: {
      fa: 'نورپردازی طبیعی و معماری ایرانی در قاب فرمالیته',
      en: 'Natural golden light framed by Qajar brick and stained glass',
    },
    image: weddingImg('IMG_0202.JPG'),
    aspect: 'landscape',
  },
  {
    id: 'wd-3',
    title: {
      fa: 'فرمالیته عروس و داماد — قاب شماره ۳',
      en: 'Bridal & Groom Formalite — Frame III',
    },
    category: 'formalite',
    location: { fa: 'تالارها و حیاط خانه معتمدی', en: 'Motamedi Halls & Courtyard' },
    caption: {
      fa: 'عکاسی اختصاصی زوجین در لوکیشن تاریخی عمارت',
      en: 'Intimate couple portrait within the heritage estate',
    },
    image: weddingImg('IMG_0207.JPG'),
    aspect: 'portrait',
  },

  // Exclusive Resident Photographer Shots (شات های اختصاصی مجموعه)
  {
    id: 'ex-1',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۱', en: 'Exclusive Mansion Shot I' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'نمونه ثبت هنری از زوایا و نورپردازی ویژه عکاس مجموعه',
      en: 'Fine-art perspective by our resident photographer',
    },
    image: exclusiveImg('photo_2026-12-01_08-02-14.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'ex-2',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۲', en: 'Exclusive Mansion Shot II' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'ترکیب‌بندی ویژه معماری و پرتره در خانه معتمدی',
      en: 'Architectural & portrait composition inside Motamedi House',
    },
    image: exclusiveImg('photo_2026-12-01_08-02-47.jpg'),
    aspect: 'landscape',
  },
  {
    id: 'ex-3',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۳', en: 'Exclusive Mansion Shot III' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'جلوه نور و رنگ در فضاهای تاریخی عمارت',
      en: 'Play of natural light and color across heritage spaces',
    },
    image: exclusiveImg('photo_2026-12-01_08-02-51.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'ex-4',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۴', en: 'Exclusive Mansion Shot IV' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'جزئیات ظریف و قاب‌بندی اختصاصی در خانه معتمدی',
      en: 'Delicate heritage framing inside Motamedi House',
    },
    image: exclusiveImg('photo_2026-12-01_08-02-55.jpg'),
    aspect: 'landscape',
  },
  {
    id: 'ex-5',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۵', en: 'Exclusive Mansion Shot V' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'ثبت اختصاصی با حال‌وهوای اصیل اصفهان',
      en: 'Authentic Isfahan ambiance captured by our studio',
    },
    image: exclusiveImg('photo_2026-12-01_08-02-59.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'ex-6',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۶', en: 'Exclusive Mansion Shot VI' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'نمونه عکس هنری از مجموعه شات‌های عمارت',
      en: 'Curated artistic shot from the mansion collection',
    },
    image: exclusiveImg('photo_2026-12-01_08-03-02.jpg'),
    aspect: 'landscape',
  },
  {
    id: 'ex-7',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۷', en: 'Exclusive Mansion Shot VII' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'بازی سایه و نور در طاق‌ها و رواق‌های تاریخی',
      en: 'Chiaroscuro shadows beneath historic brick arches',
    },
    image: exclusiveImg('photo_2026-12-01_08-03-06.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'ex-8',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۸', en: 'Exclusive Mansion Shot VIII' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'قاب ویژه از فضای تاریخی و آرام عمارت معتمدی',
      en: 'Serene heritage atmosphere in Motamedi House',
    },
    image: exclusiveImg('photo_2026-12-01_08-03-11.jpg'),
    aspect: 'landscape',
  },
  {
    id: 'ex-9',
    title: { fa: 'شات اختصاصی مجموعه — شماره ۹', en: 'Exclusive Mansion Shot IX' },
    category: 'exclusive',
    location: { fa: 'عکاس اختصاصی خانه معتمدی', en: 'Motamedi House Resident Studio' },
    caption: {
      fa: 'نمونه اثر عکاس اختصاصی در تالارها و حیاط خانه معتمدی',
      en: 'Signature photography across the halls and courtyard',
    },
    image: exclusiveImg('photo_2026-12-01_08-03-15.jpg'),
    aspect: 'portrait',
  },
];
