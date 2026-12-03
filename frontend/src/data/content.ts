import type {
  ArchitecturalSpot,
  BilingualText,
  CafeItem,
  EventPackage,
  HistoryChapter,
  HotelSuite,
  MansionSpace,
} from '../types';

const hotelImg = (filename: string) => `/images/HotelImages/${encodeURIComponent(filename)}`;
const cafeImg = (filename: string) => `/images/cofeeMenu/${encodeURIComponent(filename)}`;

export const formatToman = (amount: number, lang: 'fa' | 'en'): string => {
  if (lang === 'fa') {
    return `${amount.toLocaleString('fa-IR')} تومان`;
  }
  return `${amount.toLocaleString('en-US')} Toman`;
};

export const buildMapLinks = (lat: number, lng: number) => {
  const deltaLat = 0.004;
  const deltaLng = 0.005;
  const bbox = `${(lng - deltaLng).toFixed(4)}%2C${(lat - deltaLat).toFixed(4)}%2C${(lng + deltaLng).toFixed(4)}%2C${(lat + deltaLat).toFixed(4)}`;
  return {
    neshan: `https://nshn.ir/?lat=${lat}&lng=${lng}`,
    neshanRouting: `https://neshan.org/maps/routing/destination/${lat},${lng}`,
    balad: `https://balad.ir/directions?destination=${lat},${lng}`,
    baladPin: `https://balad.ir/#17/${lat}/${lng}`,
    googleMaps: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    googleDirections: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
    geo: `geo:${lat},${lng}?q=${lat},${lng}(Motamedi%20Historic%20House)`,
    osmEmbed: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`,
  };
};

/**
 * Single centralized location & navigation config for Motamedi Historic House (Molabashi).
 * Verified coordinates in Pa-Qaleh / West Hasht-Behesht historic quarter, Isfahan: 32.6534° N, 51.6859° E.
 */
export const LOCATION_CONFIG = {
  latitude: 32.6534,
  longitude: 51.6859,
  zoom: 17,
  address: {
    fa: 'اصفهان، هشت‌بهشت غربی، ملک شمالی، کوچه ۳ ملاباشی (خانه معتمدی)',
    en: 'Motamedi House, Alley 3 (Molabashi), Malek Shomali St., West Hasht-Behesht, Isfahan, Iran',
  },
  phoneLandline: '031-32653838',
  phoneMobile: '09133600873',
  email: 'info@motamedihouse.ir',
  instagram: '@motamedi.house',
  links: buildMapLinks(32.6534, 51.6859),
};

export const UI_COPY = {
  brand: {
    name: { fa: 'خانه تاریخی معتمدی (ملاباشی)', en: 'Motamedi Historic House (Molabashi)' },
    short: { fa: 'خانه تاریخی معتمدی', en: 'Motamedi House' },
    city: { fa: 'اصفهان • عمارت ملاباشی', en: 'Isfahan • Molabashi Heritage' },
  },
  nav: [
    { id: 'welcome', route: 'home' as const, hash: 'welcome', label: { fa: 'خانه', en: 'Home' } },
    { id: 'discover', route: 'home' as const, hash: 'discover', label: { fa: 'آشنایی', en: 'Discover' } },
    { id: 'spaces', route: 'home' as const, hash: 'spaces', label: { fa: 'فضاها', en: 'Spaces' } },
    { id: 'suites', route: 'home' as const, hash: 'suites', label: { fa: 'اتاق‌ها', en: 'Rooms' } },
    { id: 'cafe', route: 'cafe' as const, label: { fa: 'کافه', en: 'Café' } },
    { id: 'events', route: 'events' as const, label: { fa: 'مراسمات', en: 'Events' } },
    { id: 'formalite', route: 'formalite' as const, label: { fa: 'فرمالیته و عکاسی در مجموعه', en: 'Formalite & Studio' } },
    { id: 'contact', route: 'home' as const, hash: 'contact', label: { fa: 'تماس', en: 'Contact' } },
  ],
  controls: {
    dayLabel: { fa: 'روز', en: 'Day' },
    nightLabel: { fa: 'شب', en: 'Night' },
    adminLabel: { fa: 'پنل ادمین قیمت', en: 'Admin Pricing' },
  },
  hero: {
    kicker: {
      fa: 'خانه تاریخی معتمدی (ملاباشی) • اصفهان',
      en: 'MOTAMEDI HISTORIC HOUSE (MOLABASHI) • ISFAHAN',
    },
    poem: {
      fa: '«رواق منظر چشم من آشیانه توست»',
      en: '“The gallery of my eye’s gaze is your resting nest” — Hafez',
    },
    titleDay: {
      fa: 'اقامت در خانه معتمدی؛ قلب تاریخ و معماری اصفهان',
      en: 'Stay at Motamedi House: Living History & Isfahan Art',
    },
    titleNight: {
      fa: 'شبِ فانوس و اُرسی در خانه تاریخی معتمدی',
      en: 'Lanterns & Stained-Glass Nights at Motamedi House',
    },
    shortSummary: {
      fa: 'خانه تاریخی معتمدی (ملاباشی)؛ عمارتی قاجاری و یادگار منجم دربار در قلب اصفهان، امروز پذیرای شما با ۸ اتاق اقامتی اصیل، حیاط‌های تاریخی و کافه عمارت.',
      en: 'Motamedi Historic House (Molabashi)—a restored Qajar-era astronomer’s mansion in Isfahan, welcoming guests with eight heritage rooms, stained-glass halls, and a courtyard café.',
    },
    readMoreBtn: { fa: 'ادامه مطلب و داستان عمارت', en: 'Read More About the House' },
    ctaPrimary: { fa: 'مشاهده اتاق‌های اقامتی', en: 'Explore Guest Rooms' },
    ctaSecondary: { fa: 'لوکیشن و تماس با ما', en: 'Location & Contact' },
    fullStoryModalTitle: {
      fa: 'داستان خانه تاریخی معتمدی (عمارت ملاباشی)',
      en: 'The Story of Motamedi (Molabashi) Historic House',
    },
    storyModalParagraphs: {
      fa: [
        'به خانه تاریخی معتمدی (ملاباشی) خوش آمدید؛ عمارتی که هر گوشه آن روایتگر بخشی از تاریخ، فرهنگ و هنر ایران‌زمین است. این خانه تاریخی با پیشینه‌ای از دوران قاجار، یادگار حضور ملاباشی، منجم و ستاره‌شناس آن دوران است.',
        'در سال ۱۳۸۰، جناب آقای دکتر معتمدی این عمارت را از آخرین نوادگان ملاباشی خریداری کردند. پس از آن، مرمت و بازسازی بنا با دقت و توجه به ارزش‌های معماری و تاریخی آن آغاز شد و این روند تا سال ۱۳۹۷ ادامه یافت.',
        'امروزه خانه معتمدی تنها یک بنای تاریخی نیست؛ بلکه مجموعه‌ای فرهنگی، گردشگری و اقامتی است که در کنار امکان بازدید از فضاهای تاریخی، به‌عنوان یک بوتیک‌هتل با هشت اتاق اقامتی پذیرای مهمانان و گردشگران است.',
        'در این عمارت، تاریخ تنها در دیوارها و سقف‌ها باقی نمانده است؛ بلکه در نقش‌ونگارها، پنجره‌های رنگی، حوض‌ها، تالارها و جزئیات معماری آن همچنان جریان دارد.',
      ],
      en: [
        'Welcome to Motamedi Historic House (Molabashi)—an architectural sanctuary where every corner narrates Persia’s living heritage, art, and astronomy. This Qajar-era estate preserves the legacy of the Molabashi, royal scholars and court astronomers.',
        'In 1380 SH (2001 CE), Dr. Motamedi acquired the mansion from the last descendants of the Molabashi lineage. Meticulous restoration honoring its original artistic and architectural soul continued until 1397 SH (2018 CE).',
        'Today, Motamedi House is more than a historic monument: it is a cultural sanctuary and boutique heritage hotel featuring eight distinct guest chambers alongside public tours, a courtyard café, and private celebrations.',
        'Within these walls, history lives on in painted vaults, jeweled Orosi stained glass, reflecting pools, and timeless Iranian craftsmanship.',
      ],
    },
  },
  discover: {
    eyebrow: { fa: 'آشنایی با بخش‌های مختلف عمارت', en: 'DISCOVER THE HOUSE' },
    title: { fa: 'بخش‌های تاریخی خانه معتمدی', en: 'Explore the Seven Quarters of Motamedi House' },
    instruction: {
      fa: 'برای آشنایی با هر بخش و مشاهده توضیحات کامل، روی کارت آن کلیک کنید.',
      en: 'Tap any section below to explore its story, architecture, and details.',
    },
    hoursBadge: {
      fa: 'ساعات بازدید عمارت و هتل: همه‌روزه ۱۱:۰۰ صبح تا ۲۰:۰۰ (۸ شب)',
      en: 'Visiting Hours: Daily 11:00 AM – 8:00 PM',
    },
  },
  spaces: {
    eyebrow: { fa: 'معماری و تالارها', en: 'MANSION SPACES' },
    title: { fa: 'فضاهای خانه تاریخی معتمدی', en: 'Architectural Spaces of Motamedi House' },
    subtitle: {
      fa: 'تلفیق نور اُرسی، تقارن حیاط اندرونی، آینه‌کاری قاجاری و آرامش حوض‌خانه در قلب بافت تاریخی اصفهان.',
      en: 'Stained-glass brilliance, symmetrical courtyards, mirror-work alcoves, and subterranean brick vaults in historic Isfahan.',
    },
    teasersTitle: { fa: 'تجربه‌های دیگر در خانه معتمدی', en: 'More Experiences at Motamedi House' },
    cafeTeaserDesc: {
      fa: 'شربت‌های سنتی ایرانی، دمنوش‌ها، چای و قهوه‌های تخصصی در کنار حوض حیاط (۱۱ صبح تا ۸ شب).',
      en: 'Botanical Persian sherbets, herbal infusions, spiced teas & specialty coffee (11 AM – 8 PM).',
    },
    eventsTeaserDesc: {
      fa: 'میزبانی مراسم عقد، خواستگاری، جشن تولد و دورهمی‌های خاص در تالار ۹ اُرسی.',
      en: 'Intimate Aghd ceremonies, proposals, milestone birthdays & cultural gatherings in the 9-Orosi Hall.',
    },
    formaliteTeaserDesc: {
      fa: 'عکاسی فرمالیته عروس و داماد و گالری عکاس اختصاصی مجموعه در فضاهای تاریخی.',
      en: 'Bridal & groom formalite portraits captured amidst Qajar arches and stained-glass sunbeams.',
    },
    openPageCta: { fa: 'مشاهده صفحه', en: 'Explore Page' },
  },
  suites: {
    eyebrow: { fa: 'بوتیک‌هتل ۸ اتاقه', en: 'HERITAGE ACCOMMODATION' },
    title: { fa: 'اتاق‌های اقامتی خانه معتمدی', en: 'Boutique Hotel Rooms at Motamedi House' },
    subtitle: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی؛ تمامی هشت اتاق دارای صبحانه رایگان، حمام و سرویس بهداشتی اختصاصی هستند.',
      en: 'Eight restored historic chambers blending Qajar-Safavid artistry with modern comfort—each featuring complimentary breakfast and a private ensuite bathroom.',
    },
    viewDetails: { fa: 'جزئیات اتاق', en: 'Room Details' },
    breakfastTag: { fa: 'صبحانه رایگان همراه با اقامت', en: 'Complimentary Breakfast' },
    bathTag: { fa: 'حمام و سرویس اختصاصی', en: 'Private Ensuite Bath' },
  },
  cafe: {
    eyebrow: { fa: 'کافه حیاط خانه معتمدی', en: 'MOTAMEDI COURTYARD CAFÉ' },
    title: { fa: 'منوی کافه خانه تاریخی معتمدی', en: 'Motamedi House Courtyard Café Menu' },
    subtitle: {
      fa: 'نوشیدنی‌های اصیل ایرانی، دمنوش‌های گیاهی، چای‌های معطر، قهوه تخصصی و کیک روز در آرامش حیاط اندرونی.',
      en: 'Authentic Persian botanical sherbets, herbal infusions, aromatic spiced teas, specialty coffees, and fresh daily cake beside the courtyard pool.',
    },
    categories: [
      { id: 'all', label: { fa: 'همه نوشیدنی‌ها', en: 'All Items' } },
      { id: 'sherbet', label: { fa: 'شربت', en: 'Sherbet' } },
      { id: 'tea', label: { fa: 'چایی', en: 'Tea' } },
      { id: 'herbal', label: { fa: 'دمنوش', en: 'Herbal Tea' } },
      { id: 'coffee', label: { fa: 'قهوه و شکلات', en: 'Coffee & Cocoa' } },
      { id: 'cake', label: { fa: 'کیک', en: 'Cake' } },
    ] as const,
  },
  history: {
    eyebrow: { fa: 'تاریخچه منصب', en: 'HISTORICAL CHRONICLE' },
    title: { fa: 'تاریخچه منصب ملاباشی و منجم‌باشی', en: 'History of Molabashi & Monajjem-Bashi' },
    subtitle: {
      fa: 'از اقتدار علمی در عصر صفویه و علامه مجلسی تا میراث خاندان ملاباشی در اصفهانِ قاجار و دانش احکام نجوم.',
      en: 'From Safavid scholarly authority under Allameh Majlesi to Qajar Isfahan and the royal science of celestial astronomy.',
    },
    fullTextBtn: { fa: 'مطالعه متن کامل روایت تاریخی', en: 'Read Full Historical Manuscript' },
    hideFullTextBtn: { fa: 'بستن متن کامل', en: 'Close Manuscript' },
  },
  events: {
    eyebrow: { fa: 'مراسمات و ضیافت‌های اختصاصی', en: 'PRIVATE EVENTS & CEREMONIES' },
    title: { fa: 'برگزاری انواع مراسمات در خانه تاریخی معتمدی', en: 'Weddings, Birthdays & Cultural Gatherings' },
    subtitle: {
      fa: 'تالار شاه‌نشین ۹ اُرسی و حیاط اندرونی میزبان لحظات خاطره‌انگیز شما برای عقد، خواستگاری، جشن تولد و مهمانی‌های ویژه است.',
      en: 'Celebrate life’s milestones inside our 9-Orosi Shahneshin Hall and candlelit inner courtyard.',
    },
    ctaBtn: { fa: 'هماهنگی و مشاوره مراسم', en: 'Inquire for Your Event' },
  },
  formalite: {
    eyebrow: { fa: 'فرمالیته و عکاسی در مجموعه', en: 'BRIDAL FORMALITE & STUDIO' },
    title: { fa: 'فرمالیته و عکاسی در مجموعه', en: 'Formalite & Studio Photography' },
    subtitle: {
      fa: 'نور رنگی ۹ پنجره اُرسی، آینه‌کاری‌های زندیه و تقارن حیاط اندرونی؛ صحنه‌ای شاعرانه برای ثبت قاب‌های ماندگار عروس و داماد.',
      en: 'Sunlight pouring through nine stained-glass Orosi windows, mirror alcoves, and serene brick iwans—a poetic backdrop for bridal formalite photography.',
    },
    photographerBadge: { fa: 'عکاس اختصاصی مجموعه', en: 'Resident Fine-Art Photographer' },
    placeholderBanner: {
      fa: 'گالری آماده دریافت و نمایش عکس‌های اختصاصی فرمالیته شماست — با کلیک روی هر قاب می‌توانید پیش‌نمایش را ببینید.',
      en: 'Curated gallery slots ready for upcoming bridal & photographer portfolio frames. Tap any frame to preview.',
    },
  },
  contact: {
    eyebrow: { fa: 'لوکیشن واقعی و ارتباط با خانه معتمدی', en: 'LOCATION & CONTACT' },
    title: { fa: 'تماس با خانه تاریخی معتمدی', en: 'Visit & Contact Motamedi House' },
    subtitle: {
      fa: 'در قلب اصفهان آماده میزبانی از مهمانان اقامتی، گردشگران و زوج‌های عزیز هستیم.',
      en: 'Located in historic Isfahan, welcoming overnight travelers, heritage visitors, and private guests daily.',
    },
    mapAppsTitle: { fa: 'مسیریابی مستقیم در اپلیکیشن‌های نقشه:', en: 'Open Directions Directly In:' },
    hours: [
      {
        title: { fa: 'بازدید از خانه معتمدی (هتل و عمارت)', en: 'Motamedi House & Hotel Visiting Hours' },
        time: { fa: 'همه‌روزه ۱۱:۰۰ صبح تا ۲۰:۰۰ (۸ شب)', en: 'Daily 11:00 AM – 8:00 PM' },
      },
      {
        title: { fa: 'کافه حیاط خانه معتمدی', en: 'Motamedi Courtyard Café' },
        time: { fa: 'همه‌روزه ۱۱:۰۰ صبح تا ۲۰:۰۰ (۸ شب)', en: 'Daily 11:00 AM – 8:00 PM' },
      },
      {
        title: { fa: 'هماهنگی اقامت و اتاق‌ها', en: 'Room Reservations & Check-in' },
        time: { fa: 'هماهنگی همه‌روزه ۱۱:۰۰ تا ۲۰:۰۰', en: 'Desk Daily 11:00 AM – 8:00 PM' },
      },
      {
        title: { fa: 'فرمالیته و مراسمات', en: 'Formalite & Private Events' },
        time: { fa: 'با هماهنگی تلفنی قبلی', en: 'By Prior Appointment' },
      },
    ],
  },
};

export const ARCHITECTURAL_SPOTS: ArchitecturalSpot[] = [
  {
    id: 'outer-courtyard',
    order: 1,
    title: { fa: '۱. حیاط بیرونی', en: '1. Outer Courtyard (Biruni)' },
    era: { fa: 'ایستگاه نخست بازدید', en: 'First Tour Stop' },
    subtitle: { fa: 'نخستین ایستگاه بازدید از خانه تاریخی ملاباشی', en: 'First reception courtyard for visitors & guests' },
    description: {
      fa: 'در ابتدای ورود به عمارت، با حیاط بیرونی روبه‌رو می‌شویم. این بخش به دلیل کاربری خاص خود، حیاط بیرونی نام گرفته است. در ساختار سنتی خانه‌های ایرانی، افرادی که از اعضای خانواده محسوب نمی‌شدند و برای انجام امور، خدمات یا دیدارهای کاری به خانه مراجعه می‌کردند، در این بخش رفت‌وآمد داشتند.',
      en: 'Upon entering the estate, visitors step into the Biruni (outer courtyard). In traditional Persian domestic architecture, this quarter hosted external guests, administrative visitors, and professional meetings separate from the private family realm.',
    },
    highlights: {
      fa: ['نخستین ایستگاه ورود و استقبال', 'فضای دیدارهای کاری و مراجعه‌کنندگان', 'جداسازی حریم عمومی و خصوصی'],
      en: ['First arrival & reception stop', 'Designated for external visitors', 'Traditional Biruni-Andaruni separation'],
    },
    image: hotelImg('حیاط بیرونی.jpg'),
  },
  {
    id: 'howz-khaneh',
    order: 2,
    title: { fa: '۲. حوض‌خانه', en: '2. Howz-Khaneh (Pool Chamber)' },
    era: { fa: 'معماری اقلیمی و نجوم', en: 'Architecture & Astronomy' },
    subtitle: { fa: 'تلاقی هنر معماری، نجوم و زندگی ایرانی', en: 'Cool summer chamber with 12-month trilingual art' },
    description: {
      fa: 'یکی از بخش‌های جذاب و تماشایی عمارت، حوض‌خانه است؛ فضایی که در گذشته به‌عنوان تابستان‌نشین مورد استفاده قرار می‌گرفته است. از ویژگی‌های قابل توجه این تزئینات، درج نام دوازده ماه سال به سه زبان مختلف است؛ جزئیاتی که نشان‌دهنده توجه به دانش نجوم، گاهشماری و هنر تزئینی در این عمارت است.',
      en: 'Used historically as a cool summer retreat, the Howz-Khaneh showcases a remarkable decorative detail: the names of the twelve months inscribed in three different languages—reflecting the mansion’s deep connection to astronomy, calendrics, and fine ornament.',
    },
    highlights: {
      fa: ['تابستان‌نشین خنک و دلپذیر', 'درج نام ۱۲ ماه سال به ۳ زبان مختلف', 'نشان‌دهنده دانش نجوم و گاهشماری'],
      en: ['Cool summer sitting chamber', '12 months inscribed in 3 languages', 'Astronomical & calendrical heritage'],
    },
    image: hotelImg('حوض خانه.jpg'),
  },
  {
    id: 'zandieh-room',
    order: 3,
    title: { fa: '۳. اتاق زندیه', en: '3. Zandieh Chamber' },
    era: { fa: 'هنر و تزئینات اصیل', en: 'Fine Murals & Mirror-Work' },
    subtitle: { fa: 'یادگاری از ظرافت هنر و تزئینات ایرانی', en: 'Original murals & delicate mirror-work inlays' },
    description: {
      fa: 'اتاق زندیه یکی از فضاهای ارزشمند و دیدنی خانه ملاباشی است. نقاشی‌های دیواری، نقش‌ونگارهای هنرمندانه، آینه‌کاری‌ها و تزئینات به‌جامانده در این اتاق، جلوه‌ای از هنرهای سنتی و ذوق هنرمندان ایرانی را به نمایش می‌گذارد. آنچه این فضا را ارزشمند می‌کند، باقی ماندن بخشی از تزئینات و جزئیات هنری آن با حفظ زیبایی و اصالت است.',
      en: 'One of the estate’s most treasured spaces, the Zandieh Room preserves original wall paintings, intricate motifs, and delicate mirror-work—standing as an authentic testament to classical Iranian craftsmanship.',
    },
    highlights: {
      fa: ['نقاشی‌های دیواری اصیل', 'آینه‌کاری و نقش‌ونگار هنرمندانه', 'تزئینات به‌جامانده با اصالت تاریخی'],
      en: ['Authentic historical wall paintings', 'Intricate mirror-work inlays', 'Preserved original ornamental details'],
    },
    image: hotelImg('اتاق زندیه.jpg'),
  },
  {
    id: 'andaruni-courtyard',
    order: 4,
    title: { fa: '۴. حیاط اندرونی', en: '4. Inner Courtyard (Andaruni)' },
    era: { fa: 'قلبِ آرام و خصوصی خانه', en: 'Private Family Sanctuary' },
    subtitle: { fa: 'حریم آرامش، طبیعت و زندگی روزمره خانواده', en: 'Peaceful fountain pool & garden sanctuary' },
    description: {
      fa: 'در معماری سنتی خانه‌های ایرانی، اندرونی فضایی کاملاً خصوصی و متعلق به خانواده بوده است؛ به همین دلیل افراد غریبه و مراجعه‌کنندگان بیرونی اجازه رفت‌وآمد به این بخش را نداشته‌اند. حوض آب، فواره‌ها، فضای سبز و هماهنگی عناصر معماری، حال‌وهوایی آرامش‌بخش به این بخش بخشیده‌اند.',
      en: 'Reserved exclusively for family life, the Andaruni courtyard offers tranquility and privacy away from public traffic—framed by a central water basin, gentle fountains, lush greenery, and harmonious brick facades.',
    },
    highlights: {
      fa: ['حیاط اختصاصی و آرام خانواده', 'حوض آب، فواره‌ها و فضای سبز', 'پیوند طبیعت و حریم خصوصی'],
      en: ['Intimate private family courtyard', 'Reflecting pool, fountains & garden', 'Harmony of nature & privacy'],
    },
    image: hotelImg('حیاط اندرونی.jpg'),
  },
  {
    id: 'shahneshin-orosi',
    order: 5,
    title: { fa: '۵. تالار شاه‌نشین ۹ اُرسی', en: '5. Shahneshin 9-Orosi Hall' },
    era: { fa: 'شکوه نور و رنگ', en: 'Grand Reception Hall' },
    subtitle: { fa: 'شکوه نور، رنگ و هنر معماری ایرانی', en: 'Nine towering stained-glass Orosi windows' },
    description: {
      fa: 'در سمت راست حیاط اندرونی، تالار شاه‌نشین ۹ اُرسی با پنجره‌های بلند و رنگارنگ اُرسی، نقاشی‌های سقفی، آینه‌کاری‌ها و چلچراغ‌های چشم‌نواز قرار گرفته است. عبور نور خورشید از شیشه‌های رنگی اُرسی جلوه‌های متفاوتی می‌آفریند. امروزه این تالار میزبان مراسم عقد، خواستگاری، جشن تولد و عکاسی فرمالیته عروس و داماد است.',
      en: 'Positioned to the right of the Andaruni, this grand hall dazzles with nine towering stained-glass Orosi windows, painted ceilings, mirror-work, and chandeliers. Today it hosts intimate Aghd weddings, proposals, birthdays, and bridal formalite shoots.',
    },
    highlights: {
      fa: ['نه پنجره اُرسی بلند و رنگارنگ', 'نقاشی سقفی، آینه‌کاری و چلچراغ', 'میزبان عقد، تولد و عکاسی فرمالیته'],
      en: ['Nine towering stained-glass Orosi bays', 'Ceiling frescoes & chandeliers', 'Venue for Aghd, birthdays & formalite'],
    },
    image: hotelImg('تالار شاهنشین.jpg'),
  },
  {
    id: 'sardab-museum',
    order: 6,
    title: { fa: '۶. موزه سرداب', en: '6. Sardab Museum' },
    era: { fa: 'گنجینه اشیای تاریخی', en: 'Subterranean Antiquities Vault' },
    subtitle: { fa: 'گنجینه‌ای از یادگارهای گذشته', en: 'Curated vault of antique artifacts & memories' },
    description: {
      fa: 'در بخش سرداب عمارت، موزه‌ای تماشایی قرار دارد که مجموعه‌ای از اشیای قدیمی و عتیقه‌جات ارزشمند گردآوری‌شده توسط جناب آقای معتمدی در سفرهای مختلف را در خود جای داده است. فضای آجری، سقف چوبی و ویترین‌های نگهداری آثار، فرصتی برای مکث در برابر تاریخ و سبک زندگی گذشتگان فراهم می‌آورد.',
      en: 'Set beneath historic brick vaults and timber beams, the Sardab Museum displays rare antiques and historical artifacts collected across decades by Dr. Motamedi—inviting guests to pause amidst tangible memories of the past.',
    },
    highlights: {
      fa: ['مجموعه عتیقه‌جات آقای معتمدی', 'فضای آجری و سقف چوبی اصیل', 'روایتگر سبک زندگی گذشتگان'],
      en: ['Dr. Motamedi’s antique collection', 'Historic brickwork & timber ceiling', 'Stories of everyday heritage life'],
    },
    image: hotelImg('موزه سرداب.jpg'),
  },
  {
    id: 'gholamro-corridor',
    order: 7,
    title: { fa: '۷. راهروی غلامرو', en: '7. Gholamro Corridor' },
    era: { fa: 'ساختار اجتماعی معماری', en: 'Historic Service Passage' },
    subtitle: { fa: 'مسیر اختصاصی رفت‌وآمد خدمه در معماری سنتی', en: 'Discreet service passage in classical estates' },
    description: {
      fa: 'در ساختار خانه‌های بزرگ و اعیانی گذشته، مسیرهای رفت‌وآمد خدمه و غلامان از بخش‌های خصوصی و اندرونی خانواده جدا طراحی می‌شد تا بدون ورود به حریم داخلی خانواده، امور منزل انجام شود. این راهرو نمونه‌ای گویا از تفکیک کاربری فضاها و ساختار اجتماعی خانه‌های اعیانی گذشته است.',
      en: 'In grand aristocratic Persian residences, service passages were engineered independently from family quarters so household staff could circulate discreetly without crossing private thresholds—an insightful example of historic spatial hierarchy.',
    },
    highlights: {
      fa: ['مسیر مجزا از حریم اندرونی', 'تفکیک هوشمندانه کاربری فضاها', 'نمونه بارز خانه‌های اعیانی ایران'],
      en: ['Separated from family privacy', 'Intelligent functional circulation', 'Authentic noble-house engineering'],
    },
    image: hotelImg('راهروی غلامرو.jpg'),
  },
];

export const MANSION_SPACES: MansionSpace[] = [
  {
    id: 'sp-shahneshin',
    title: { fa: 'تالار شاه‌نشین ۹ اُرسی', en: '9-Orosi Shahneshin Hall' },
    subtitle: { fa: 'رنگین‌کمان شیشه‌های رنگی و نقاشی سقف', en: 'Jeweled Stained Glass & Painted Vaults' },
    description: {
      fa: 'شاخص‌ترین تالار عمارت با ۹ پنجره اُرسی بلند، آینه‌کاری ظریف و چلچراغ‌های کریستالی مشرف به حیاط اندرونی.',
      en: 'Our crowning hall featuring nine towering stained-glass bays, mirror-work niches, and chandeliers overlooking the inner courtyard.',
    },
    tag: { fa: 'تالار اصلی', en: 'Grand Hall' },
    image: hotelImg('تالار شاهنشین.jpg'),
  },
  {
    id: 'sp-biruni',
    title: { fa: 'حیاط بیرونی عمارت', en: 'Outer Courtyard (Biruni)' },
    subtitle: { fa: 'ایستگاه نخست ورود و استقبال مهمانان', en: 'First Reception Courtyard & Entrance' },
    description: {
      fa: 'نخستین حیاط عمارت در بدو ورود؛ فضایی باوقار برای پذیرش مراجعین و جداسازی حریم بیرونی از اندرونی خانواده.',
      en: 'The opening reception courtyard of the historic estate, welcoming visitors before the private family quarters.',
    },
    tag: { fa: 'حیاط بیرونی', en: 'Biruni' },
    image: hotelImg('حیاط بیرونی.jpg'),
  },
  {
    id: 'sp-andaruni',
    title: { fa: 'حیاط اندرونی و حوض فیروزه‌ای', en: 'Andaruni Courtyard & Reflecting Pool' },
    subtitle: { fa: 'قلبِ آرامش عمارت و فضای کافه', en: 'Serene Garden Heart & Fountain Basin' },
    description: {
      fa: 'حیاطی باصفا با فواره‌های آرامش‌بخش، درختان سبز و تقارن آجرکاری قاجاری در کنار اتاق‌های اقامتی.',
      en: 'A peaceful brick-arched garden sanctuary with gentle fountains and reflections surrounding the guest suites.',
    },
    tag: { fa: 'فضای باز', en: 'Courtyard' },
    image: hotelImg('حیاط اندرونی.jpg'),
  },
  {
    id: 'sp-howz',
    title: { fa: 'حوض‌خانه تابستان‌نشین', en: 'Howz-Khaneh Summer Pavilion' },
    subtitle: { fa: 'درج نام دوازده ماه سال به سه زبان', en: 'Twelve Months Inscribed in Three Languages' },
    description: {
      fa: 'فضای خنک تابستانی با حوض مرکزی و تزئینات منحصربه‌فرد تقویمی و نجومی یادگار خاندان ملاباشی.',
      en: 'A cool vaulted summer pavilion adorned with celestial motifs and trilingual seasonal calendar inscriptions.',
    },
    tag: { fa: 'میراث نجوم', en: 'Astronomy' },
    image: hotelImg('حوض خانه.jpg'),
  },
  {
    id: 'sp-zandieh',
    title: { fa: 'اتاق تاریخی زندیه', en: 'Zandieh Painted Chamber' },
    subtitle: { fa: 'نقاشی‌های دیواری و آینه‌کاری اصیل', en: 'Original Frescoes & Mirror Craft' },
    description: {
      fa: 'نگینی از هنرهای تزئینی ایرانی با نقش‌ونگارهای دیواری و طاقچه‌های آینه‌کاری‌شده به جا مانده از ادوار گذشته.',
      en: 'A jewel box of preserved wall murals, floral motifs, and intricate mirror-work alcoves.',
    },
    tag: { fa: 'هنر دیواری', en: 'Heritage Art' },
    image: hotelImg('اتاق زندیه.jpg'),
  },
  {
    id: 'sp-sardab',
    title: { fa: 'موزه سرداب عمارت', en: 'Subterranean Sardab Museum' },
    subtitle: { fa: 'گنجینه عتیقه‌جات گردآوری‌شده', en: 'Vault of Historic Collectibles' },
    description: {
      fa: 'سرداب آجری با سقف چوبی که مجموعه ارزشمند اشیای قدیمی دکتر معتمدی را در ویترین‌های خود جای داده است.',
      en: 'An atmospheric brick and timber cellar housing Dr. Motamedi’s curated collection of antique relics.',
    },
    tag: { fa: 'موزه', en: 'Museum' },
    image: hotelImg('موزه سرداب.jpg'),
  },
  {
    id: 'sp-gholamro',
    title: { fa: 'راهروی تاریخی غلامرو', en: 'Historic Gholamro Corridor' },
    subtitle: { fa: 'مسیر اختصاصی در معماری اعیانی', en: 'Architectural Service Gallery' },
    description: {
      fa: 'گذرگاه طاق‌دار آجری با پرسپکتیو چشم‌نواز که حریم اندرونی را از رفت‌وآمد خدمه جدا می‌ساخته است.',
      en: 'A vaulted brick gallery demonstrating classical privacy engineering in grand Persian residences.',
    },
    tag: { fa: 'معماری', en: 'Architecture' },
    image: hotelImg('راهروی غلامرو.jpg'),
  },
];

export const HOTEL_SUITES: HotelSuite[] = [
  {
    id: 'negar',
    name: { fa: 'اتاق نگار', en: 'Negar Heritage Room' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'A Serene Stay in Authentic Historic Ambiance' },
    defaultNightlyRate: 7800000,
    defaultExtraGuestRate: 1500000,
    baseGuests: 2,
    maxGuests: 4,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی با ظرفیت حداکثر ۴ نفر، صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'An intimate historic chamber accommodating up to 4 guests, complete with complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت حداکثر ۴ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Max capacity: 4 guests'],
    },
    image: hotelImg('اتاق نگار.jpg'),
  },
  {
    id: 'golshan',
    name: { fa: 'اتاق گلشن', en: 'Golshan Heritage Room' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'A Serene Stay in Authentic Historic Ambiance' },
    defaultNightlyRate: 5800000,
    defaultExtraGuestRate: 1500000,
    baseGuests: 2,
    maxGuests: 3,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی با ظرفیت حداکثر ۳ نفر، صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'A warm, tranquil heritage room for up to 3 guests, including complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت حداکثر ۳ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Max capacity: 3 guests'],
    },
    image: hotelImg('اتاق گلشن.jpg'),
  },
  {
    id: 'pardis',
    name: { fa: 'اتاق پردیس', en: 'Pardis Heritage Room' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'A Serene Stay in Authentic Historic Ambiance' },
    defaultNightlyRate: 4800000,
    defaultExtraGuestRate: 1500000,
    baseGuests: 2,
    maxGuests: 3,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی با ظرفیت حداکثر ۳ نفر، صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'A cozy historical retreat accommodating up to 3 guests with complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت حداکثر ۳ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Max capacity: 3 guests'],
    },
    image: hotelImg('اتاق پردیس.jpg'),
  },
  {
    id: 'homa',
    name: { fa: 'اتاق هما', en: 'Homa Heritage Room' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'A Serene Stay in Authentic Historic Ambiance' },
    defaultNightlyRate: 6500000,
    defaultExtraGuestRate: 1500000,
    baseGuests: 2,
    maxGuests: 4,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی با ظرفیت حداکثر ۴ نفر، صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'An inviting Qajar-inspired chamber for up to 4 guests featuring complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت حداکثر ۴ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Max capacity: 4 guests'],
    },
    image: hotelImg('اتاق هما.jpg'),
  },
  {
    id: 'orang',
    name: { fa: 'اتاق اورنگ', en: 'Orang Heritage Room' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'A Serene Stay in Authentic Historic Ambiance' },
    defaultNightlyRate: 6500000,
    defaultExtraGuestRate: 1500000,
    baseGuests: 2,
    maxGuests: 4,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی با ظرفیت حداکثر ۴ نفر، صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'An elegant historic guest room accommodating up to 4 guests with complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت حداکثر ۴ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Max capacity: 4 guests'],
    },
    image: hotelImg('اتاق اورنگ.jpg'),
  },
  {
    id: 'taj',
    name: { fa: 'اتاق تاج', en: 'Taj Royal Chamber' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'Exclusive Heritage Sanctuary' },
    defaultNightlyRate: 25000000,
    defaultExtraGuestRate: null,
    baseGuests: 1,
    maxGuests: 1,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتگاهی خاص و تک‌ظرفیته در فضایی اصیل و تاریخی همراه با صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'Our exclusive singular heritage chamber designed for 1 distinguished guest, featuring complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت اختصاصی ۱ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Exclusive 1-guest capacity'],
    },
    image: hotelImg('اتاق تاج.jpg'),
  },
  {
    id: 'mehr',
    name: { fa: 'اتاق مهر', en: 'Mehr Heritage Room' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'A Serene Stay in Authentic Historic Ambiance' },
    defaultNightlyRate: 7800000,
    defaultExtraGuestRate: 1500000,
    baseGuests: 2,
    maxGuests: 4,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی با ظرفیت حداکثر ۴ نفر، صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'A sunlit historic chamber accommodating up to 4 guests with complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت حداکثر ۴ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Max capacity: 4 guests'],
    },
    image: hotelImg('اتاق مهر.jpg'),
  },
  {
    id: 'safavi',
    name: { fa: 'اتاق صفوی', en: 'Safavi Heritage Room' },
    subtitle: { fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی', en: 'A Serene Stay in Authentic Historic Ambiance' },
    defaultNightlyRate: 7800000,
    defaultExtraGuestRate: 1500000,
    baseGuests: 2,
    maxGuests: 4,
    breakfastIncluded: true,
    privateBath: true,
    description: {
      fa: 'اقامتی دلنشین در فضایی اصیل و تاریخی با ظرفیت حداکثر ۴ نفر، صبحانه رایگان و حمام و سرویس بهداشتی اختصاصی.',
      en: 'Inspired by Safavid artistry, accommodating up to 4 guests with complimentary breakfast and a private ensuite bathroom.',
    },
    features: {
      fa: ['صبحانه رایگان همراه با اقامت', 'حمام و سرویس بهداشتی اختصاصی', 'ظرفیت حداکثر ۴ نفر'],
      en: ['Complimentary breakfast', 'Private ensuite bathroom', 'Max capacity: 4 guests'],
    },
    image: hotelImg('اتاق صفوی.jpg'),
  },
];

// Cafe items with real photos from public/images/cofeeMenu
export const CAFE_MENU_ITEMS: CafeItem[] = [
  // شربت (Sherbet)
  {
    id: 'sh1',
    category: 'sherbet',
    name: { fa: 'دُرد', en: 'Dord Botanical Sherbet' },
    description: { fa: 'ترکیب خنک زعفران، گلاب کاشان و خاکشیر', en: 'Chilled Khorasan saffron, Kashan rosewater & flixweed seeds' },
    image: cafeImg('شربت درد.JPG'),
    signature: true,
  },
  {
    id: 'sh2',
    category: 'sherbet',
    name: { fa: 'دلکش', en: 'Delkash Rose & Mint' },
    description: { fa: 'عرق نعنای معطر به همراه گلاب اصیل', en: 'Refreshing garden mint infusion & delicate Persian rosewater' },
    image: cafeImg('شربت دلکش.JPG'),
  },
  {
    id: 'sh3',
    category: 'sherbet',
    name: { fa: 'جان‌افزا', en: 'Jan Afza Sekanjebin' },
    description: { fa: 'سکنجبین سنتی با خیار رنده‌شده و نعنا تازه', en: 'Traditional honey-mint Sekanjebin syrup over crisp cucumber & mint' },
    image: cafeImg('شربت افزا.JPG'),
    signature: true,
  },
  {
    id: 'sh4',
    category: 'sherbet',
    name: { fa: 'دوغ و گوشفیل', en: 'Isfahan Doogh & Gooshfil' },
    description: { fa: 'ترکیب سنتی دوغ محلی خنک و شیرینی گوشفیل تازه', en: 'Isfahan’s beloved pairing of chilled yogurt drink & crisp sweet pastry' },
    image: cafeImg('دوغ و گوشفیل.JPG'),
    signature: true,
  },
  {
    id: 'sh5',
    category: 'sherbet',
    name: { fa: 'شربت آبلیمو', en: 'Fresh Lemonade Syrup' },
    description: { fa: 'آبلیمو تازه و شربت خنک تابستانی', en: 'Crisp freshly pressed lemon & lightly sweetened chilled syrup' },
    image: cafeImg('شربت ابلیمو.JPG'),
  },

  // چایی (Tea)
  {
    id: 't1',
    category: 'tea',
    name: { fa: 'سیوان (چای آویشن)', en: 'Sivan Thyme Black Tea' },
    description: { fa: 'چای سیاه ایرانی دم‌کشیده با آویشن کوهی', en: 'Persian black tea steeped with aromatic mountain thyme' },
    image: cafeImg('چایی آویشن.JPG'),
  },
  {
    id: 't2',
    category: 'tea',
    name: { fa: 'حزیران (چای ترش)', en: 'Haziran Hibiscus Red Tea' },
    description: { fa: 'دمنوش یاقوتی چای ترش با طعم دلپذیر', en: 'Vibrant ruby hibiscus infusion with a crisp tart finish' },
    image: cafeImg('چایی حریزان (چایی ترش).JPG'),
  },
  {
    id: 't3',
    category: 'tea',
    name: { fa: 'مشوان (چای سیاه + دارچین)', en: 'Mashvan Cinnamon Black Tea' },
    description: { fa: 'چای سیاه خوش‌عطر با چوب دارچین', en: 'Full-bodied black tea warmed with whole Ceylon cinnamon' },
    image: cafeImg('مشوان.JPG'),
  },
  {
    id: 't4',
    category: 'tea',
    name: { fa: 'نیسان (چای سبز + دارچین)', en: 'Nisan Cinnamon Green Tea' },
    description: { fa: 'چای سبز لطیف در آمیزش با عطر دارچین', en: 'Delicate green tea leaves balanced with gentle sweet cinnamon' },
    image: cafeImg('نیسان.JPG'),
  },
  {
    id: 't5',
    category: 'tea',
    name: { fa: 'چای ماسالا', en: 'Spiced Masala Chai' },
    description: { fa: 'شیر گرم، دارچین، زنجبیل و میخک معطر', en: 'Steamed milk simmered with cinnamon, ginger & aromatic cloves' },
    image: cafeImg('چای ماسالا.JPG'),
    signature: true,
  },
  {
    id: 't6',
    category: 'tea',
    name: { fa: 'شباط (چای سیب)', en: 'Shobat Warm Apple Tea' },
    description: { fa: 'چای میوه‌ای سیب با عطر ملایم و دلنشین', en: 'Comforting orchard apple infusion with warm sweet notes' },
    image: cafeImg('شباط (چای سیب).JPG'),
  },

  // دمنوش (Herbal Tea)
  {
    id: 'h1',
    category: 'herbal',
    name: { fa: 'تموز (به‌لیمو + نعنا فلفلی)', en: 'Tamouz Lemon Verbena & Peppermint' },
    description: { fa: 'دمنوش آرام‌بخش و خنک به‌لیمو و نعنا فلفلی', en: 'Soothing caffeine-free blend of lemon verbena & crisp peppermint' },
    image: cafeImg('تموز.JPG'),
  },
  {
    id: 'h2',
    category: 'herbal',
    name: { fa: 'آذار (گل‌گاوزبان + سنبل‌الطیب)', en: 'Azar Borage & Valerian Elixir' },
    description: { fa: 'دم‌نوش اصیل ایرانی برای آرامش خاطر', en: 'Classical Persian violet borage blossom & calming valerian root' },
    image: cafeImg('آذار.JPG'),
  },

  // قهوه و شکلات داغ (Coffee & Hot Chocolate)
  {
    id: 'cf1',
    category: 'coffee',
    name: { fa: 'اسپرسو تک', en: 'Single Espresso' },
    description: { fa: 'عصاره‌گیری کلاسیک تک‌شات اسپرسو', en: 'Rich single-shot espresso with velvet golden crema' },
    image: cafeImg('اسپرسو.JPG'),
  },
  {
    id: 'cf2',
    category: 'coffee',
    name: { fa: 'اسپرسو دوبل', en: 'Double Espresso' },
    description: { fa: 'دوبل شات اسپرسو با عطر و بادی کامل', en: 'Bold double espresso pull for pure coffee lovers' },
    image: cafeImg('اسپرسو.JPG'),
  },
  {
    id: 'cf3',
    category: 'coffee',
    name: { fa: 'کاپوچینو', en: 'Cappuccino' },
    description: { fa: 'اسپرسو، شیر بخارداده و فوم لطیف', en: 'Balanced espresso topped with warm milk and silky foam' },
    image: cafeImg('کاپوچینو.JPG'),
  },
  {
    id: 'cf4',
    category: 'coffee',
    name: { fa: 'لاته', en: 'Caffè Latte' },
    description: { fa: 'اسپرسو همراه با شیر داغ و مخملی', en: 'Smooth espresso folded into steamed velvety milk' },
    image: cafeImg('لاته.JPG'),
  },
  {
    id: 'cf5',
    category: 'coffee',
    name: { fa: 'موکا', en: 'Caffè Mocha' },
    description: { fa: 'ترکیب اسپرسو، شکلات تلخ و شیر بخارداده', en: 'Espresso blended with rich dark cocoa and steamed milk' },
    image: cafeImg('موکا.JPG'),
  },
  {
    id: 'cf6',
    category: 'coffee',
    name: { fa: 'آمریکانو', en: 'Americano' },
    description: { fa: 'اسپرسو رقیق‌شده با آب داغ تصفیه‌شده', en: 'Clean, aromatic long black coffee crafted from fresh espresso' },
    image: cafeImg('آمریکانو.JPG'),
  },
  {
    id: 'cf7',
    category: 'coffee',
    name: { fa: 'آیس آمریکانو', en: 'Iced Americano' },
    description: { fa: 'اسپرسو خنک سرو شده روی یخ بلورین', en: 'Chilled double espresso poured over crystal ice' },
    image: cafeImg('آیس آمریکانو.JPG'),
  },
  {
    id: 'cf8',
    category: 'coffee',
    name: { fa: 'آیس لاته', en: 'Iced Latte' },
    description: { fa: 'اسپرسو سرد، شیر تازه و یخ در حیاط', en: 'Refreshing cold milk and espresso served over ice' },
    image: cafeImg('آیس لاته.JPG'),
  },
  {
    id: 'cf8b',
    category: 'coffee',
    name: { fa: 'آیس موکا', en: 'Iced Mocha' },
    description: { fa: 'اسپرسو سرد، سس شکلات و شیر خنک با یخ', en: 'Chilled espresso layered with dark chocolate and cold milk over ice' },
    image: cafeImg('آیس موکا.JPG'),
  },
  {
    id: 'cf9',
    category: 'coffee',
    name: { fa: 'قهوه عربی', en: 'Traditional Arabic Coffee' },
    description: { fa: 'قهوه برشته‌شده سبک با هل سبز معطر', en: 'Lightly roasted heritage coffee fragrant with green cardamom' },
    image: cafeImg('قهوه عربی.JPG'),
  },
  {
    id: 'cf10',
    category: 'coffee',
    name: { fa: 'قهوه ترک', en: 'Turkish Cezve Coffee' },
    description: { fa: 'دم‌آوری سنتی قهوه ترک با کف غلیظ', en: 'Slow-simmered fine grind coffee served in traditional style' },
    image: cafeImg('قهوه ترک.JPG'),
    signature: true,
  },
  {
    id: 'cf11',
    category: 'coffee',
    name: { fa: 'شکلات داغ', en: 'Artisan Hot Chocolate' },
    description: { fa: 'شکلات داغ غلیظ و گرم برای عصرهای حیاط', en: 'Velvety melted dark chocolate whisked with warm milk' },
    image: cafeImg('شکلات داغ.JPG'),
  },

  // کیک (Cake)
  {
    id: 'ck1',
    category: 'cake',
    name: { fa: 'کیک روز', en: 'Fresh Daily Cake' },
    description: { fa: 'کیک خانگی پخت روز کنار چای یا قهوه', en: 'Chef’s daily house-baked cake paired with tea or coffee' },
    signature: true,
  },
];

export const HISTORY_CHAPTERS: HistoryChapter[] = [
  {
    id: 'safavid',
    eraLabel: { fa: 'فصل اول • عصر صفویه', en: 'Chapter I • The Safavid Era' },
    years: { fa: 'عهد صفوی تا ۱۱۳۳ ه.ق / ۱۷۲۰ م', en: 'Safavid Dynasty to 1133 AH / 1720 CE' },
    title: { fa: 'منصب ملاباشی؛ افضل‌الفضلا در رأس ساختار دینی', en: 'The Office of Molabashi: Afzal al-Fozala' },
    lead: {
      fa: 'بزرگ‌ترین مقام روحانی ایران در دوران صفویه که به عنوان «افضل‌الفضلا» در رأس ساختار نهاد دینی و هم‌تراز با عالی‌ترین ارکان دولت عمل می‌کرد.',
      en: 'The highest ecclesiastical authority in Safavid Persia—appointed as "Afzal al-Fozala" (Most Eminent of Scholars) at the apex of the religious and administrative hierarchy.',
    },
    paragraphs: {
      fa: [
        'در دوره صفوی سازمان اداری و حکومتی کمابیش از خلافت و سلطنت عثمانی‌ها اقتباس شده بود. در آن دوره همانند بیشتر دوره‌های تاریخی بعد از اسلام، دو طبقه علما در ایران وجود داشت: طبقه‌ای که از سوی شاهان صفوی و نمایندگان آن‌ها حمایت و منصب می‌یافتند و طبقه‌ای که خود را یکسره از قدرت سیاسی مرکزی دور نگه می‌داشت و اعتبار و قدرتش را از حمایت مردم دریافت می‌کرد.',
        'اعضای گروه نخست از میان طبقه علما انتخاب می‌شدند و در سلسله‌مراتبی منصوب می‌گردیدند که به موازات تشکیلات اداری دولت صفوی عمل می‌کرد. در درجه نخست و مرتبه بالاتر، عالمی مشهور و معتبر به نام «ملاباشی» وجود داشت که بسیاری از شاهان صفوی او را به منزله «افضل‌الفضلا» منصوب می‌کردند. ملاباشی رئیس همه روحانیان ایران بود.',
        'تا زمان شاه سلطان حسین، این منصب تحت نام ملاباشی زمان خود، علامه «ملا محمدباقر مجلسی» — صاحب کتاب‌های گوناگون و مهم‌ترین آن‌ها «بحارالانوار» — شکوه ویژه یافت. در کتاب «دستور شهریاران» اشاره شده است که خطبه سلطنت شاه سلطان حسین را ملا باقر مجلسی خوانده است. دامنه نفوذ ملاباشی تا آنجا بود که فتحعلی‌خان وزیر اعظم، در سال ۱۱۳۳ هجری قمری (۱۷۲۰ میلادی)، به سفارش میرمحمدحسین ملاباشی کشته شد.',
      ],
      en: [
        'During the Safavid era, Persia’s administrative and court structure drew parallels with Ottoman governance. Two distinct tiers of scholars existed: those patronized and appointed by the Safavid shahs, and those who remained wholly independent of central political power, deriving legitimacy directly from the populace.',
        'Scholars of the first tier were appointed into a parallel hierarchy alongside the royal bureaucracy. At its pinnacle stood a renowned, authoritative figure titled "Molabashi"—honored by Safavid monarchs as "Afzal al-Fozala" (the Supreme Scholar) and serving as head of all clergy across Persia.',
        'Under Shah Soltan Hossein, the famed scholar Mohammad-Baqer Majlesi—author of numerous works, foremost among them "Bihar al-Anwar"—held this stature; as recorded in "Dastur-e Shahriaran," he delivered the royal coronation sermon. The political influence of the Molabashi grew so vast that in 1133 AH (1720 CE), Grand Vizier Fath-Ali Khan was executed upon the counsel of Mir Mohammad-Hossein Molabashi.',
      ],
    },
    keyFigures: {
      fa: ['ملا محمدباقر مجلسی (بحارالانوار)', 'شاه سلطان حسین صفوی', 'میرمحمدحسین ملاباشی', 'کتاب دستور شهریاران'],
      en: ['Allameh Mohammad-Baqer Majlesi', 'Shah Soltan Hossein', 'Mir Mohammad-Hossein Molabashi', 'Dastur-e Shahriaran'],
    },
  },
  {
    id: 'afshar-qajar',
    eraLabel: { fa: 'فصل دوم • افشاریه تا قاجار در اصفهان', en: 'Chapter II • Afsharid to Qajar Isfahan' },
    years: { fa: 'سده ۱۲ تا آغاز سده ۱۴ ه.ق', en: '18th Century to Early 20th Century' },
    title: { fa: 'سرنوشت منصب، نقش قضایی و خاندان ملاباشی اصفهان', en: 'Duties, Transformation & the Isfahan Lineage' },
    lead: {
      fa: 'از تنش‌های عصر نادرشاه افشار تا نقش اجتماعی، قضایی و میانجی‌گری‌های خاندان ملاباشی در اصفهان و حفظ عمارت تاریخی هفت‌دست صدری.',
      en: 'From turbulent transitions under Nader Shah to judicial stewardship, student stipends, and the Isfahan Molabashi family’s mediation to safeguard historic monuments.',
    },
    paragraphs: {
      fa: [
        'نادرشاه افشار در زمان حکومت خود متوجه شد که عبدالحسین ملاباشی همچنان طرفدار سلطنت صفوی است؛ به همین دلیل دستور داد ملاباشی را به قتل برسانند و گرچه فردی به نام ملا علی‌اکبر را به این سمت منصوب کرد، پس از روی کار آمدن محمدشاه قاجار نیز منصب ملاباشی اعتبار پیشین خود را از دست داده بود و از رتبه بالاترین مقام دینی به امری تشریفاتی تنزل یافت. در آغاز سده چهاردهم هجری قمری (قرن بیستم میلادی)، دلقک‌های روستایی و کسانی که در دربار به مسخرگی مشغول بودند نیز به طنز ملاباشی نامیده می‌شدند.',
        'با این حال در دوران اقتدار اصیل خود، دریافت شهریه دانشجویان حوزه‌های علمی و مدارس دینی، دخالت در کارهای قضایی و مباحث شرعی، آموزش دعاها، رفع ظلم از مظلومان و شفاعت از گناهان از وظایف ملاباشی بود. در کتاب «دستورالملوک» نیز حقوق صاحبان منصب و جایگاه شیخ‌الاسلام و ملاباشی ثبت شده است.',
        'در اصفهانِ عصر قاجار، بسیاری از اختلافات میان ظل‌السلطان و افراد و گروه‌های مختلف با میانجیگری و دخالت ملاباشی حل می‌شد. برای نمونه جابری انصاری در وصف خرابی عمارت هفت‌دست صدری (هفت‌دست فتحعلی‌شاه) در سال ۱۳۱۷ هجری قمری می‌نویسد که برای ظل‌السلطان نزد ملاباشی و رکن‌الملک گفته شده: «ریشه این عمارت را برانداختن مصلحت ندارد.» چنین روایت‌هایی گواه فعالیت و نفوذ فرهنگی خاندان ملاباشی در شهر اصفهان در دوره قاجار است.',
      ],
      en: [
        'During Nader Shah Afshar’s reign, discovering that Abdol-Hossein Molabashi remained loyal to the Safavid house, Nader Shah ordered his execution and appointed Molla Ali-Akbar in his stead. By the accession of Mohammad Shah Qajar, the title had lost its supreme ecclesiastical authority, receding into a ceremonial court office—and by the early 14th Islamic century (20th century CE), the term had even shifted colloquially toward court jesters.',
        'Yet in its classical era, the Molabashi oversaw seminary student stipends, adjudicated religious and civil disputes, taught prayers, defended the oppressed from injustice, and offered intercession—all meticulously cataloged alongside the Shaykh al-Islam in the administrative manual "Dastur al-Moluk."',
        'In Qajar-era Isfahan, the Molabashi lineage remained vital civic mediators, resolving disputes between Prince Zell-ol-Soltan and local communities. Historian Jaberi Ansari records that in 1317 AH, amid threats to demolish the royal Haft-Dast Sadri pavilion, appeal was made to Molabashi and Rokn-ol-Molk declaring: "Uprooting this historic edifice is against wisdom"—testifying to the enduring civic stewardship of Isfahan’s Molabashi family.',
      ],
    },
    keyFigures: {
      fa: ['نادرشاه افشار و عبدالحسین ملاباشی', 'کتاب دستورالملوک', 'ظل‌السلطان و رکن‌الملک', 'جابری انصاری و عمارت هفت‌دست (۱۳۱۷ ه.ق)'],
      en: ['Nader Shah & Abdol-Hossein Molabashi', 'Dastur al-Moluk', 'Zell-ol-Soltan & Rokn-ol-Molk', 'Jaberi Ansari (Haft-Dast, 1317 AH)'],
    },
  },
  {
    id: 'monajem',
    eraLabel: { fa: 'فصل سوم • پیوند علم نجوم و تقویم', en: 'Chapter III • The Royal Astronomer' },
    years: { fa: 'از عهد شاه عباس دوم تا پایان قاجار', en: 'From Shah Abbas II through the Qajar Court' },
    title: { fa: 'منجم‌باشی؛ رصد افلاک، لحظه تحویل سال و تقویم‌های دربار', en: 'Monajjem-Bashi: Celestial Observation & Royal Calendars' },
    lead: {
      fa: 'از زمان شاه عباس دوم، یکی از وظایف خطیر منجم‌باشی بر عهده ملاباشی نهاده شد؛ پیوندی شگفت‌انگیز میان دانش ستاره‌شناسی، امور دولت و آیین نوروز.',
      en: 'Beginning under Shah Abbas II, responsibilities of the Chief Royal Astronomer (Monajjem-Bashi) merged with the Molabashi—uniting astronomy, statecraft, and Nowruz.',
    },
    paragraphs: {
      fa: [
        'ملاباشی از زمان شاه عباس دوم یکی از وظایف منجم‌باشی را نیز برعهده داشت. برای مثال در روز تولد شاه یا هنگام رخدادهای آسمانی همچون خسوف و کسوف، به امور دولت، وجوهات و صدقات شاهی رسیدگی می‌کردند و ملاباشی آن را بین مستحقان تقسیم می‌نمود.',
        'علم احکام نجوم که در آن دوران با رصد و استخراج وضعیت ستارگان در آسمان پیش‌بینی می‌شد، علمی وابسته به مجموعه گسترده علوم غریبه به شمار می‌رفت؛ در هر دوره از حکومت، منجمی مخصوص حضور داشت که در مواقع حساس و تصمیم‌های کلان به او مراجعه می‌کردند و از دانش او یاری می‌جستند.',
        'علاوه بر تعیین ساعت دقیق تحویل سال نو و اعلام رسمی آن در مراسم نوروز در پیشگاه شاه، منجمان دربار بر اساس رصد ستارگان، ساعت سعد نشستن بر تخت شاهی را نیز تعیین می‌کردند. آنان در شمار عالمان و اشراف دربار بودند و در دوران شاهان قاجاری و شاهزادگان حکمران ایالات، تقویم‌های سالانه و رصدنامه‌ها را چاپ و امور مهم مملکتی را مشخص می‌ساختند.',
      ],
      en: [
        'From the reign of Shah Abbas II onward, the Molabashi assumed key duties of the Monajjem-Bashi (Chief Astronomer). On royal birthdays or celestial events such as lunar and solar eclipses, state alms and royal endowments were entrusted to the Molabashi for distribution among the deserving.',
        'The science of celestial judgments—divined through careful observation of stars and planetary alignments—belonged to the classical corpus of esoteric sciences. Every court maintained a dedicated astronomer consulted in pivotal moments of governance.',
        'Beyond calculating the exact astronomical instant of the vernal equinox and proclaiming the New Year before the Shah at Nowruz, court astronomers determined auspicious hours for royal coronations. Counted among the learned nobility, they printed official almanacs and calendars throughout the Qajar era for monarchs and provincial governors alike.',
      ],
    },
    keyFigures: {
      fa: ['شاه عباس دوم صفوی', 'رصد خسوف و کسوف و امور صدقات', 'تعیین لحظه تحویل سال و آیین نوروز', 'چاپ تقویم‌های دربار قاجار'],
      en: ['Shah Abbas II', 'Eclipse Observations & Alms', 'Exact Nowruz Equinox Calculation', 'Qajar Court Almanacs'],
    },
  },
];

export const FULL_HISTORICAL_MANUSCRIPT: { fa: string[]; en: string[] } = {
  fa: [
    'در دوره صفوی سازمان اداری و حکومتی کمابیش از خلافت و سلطنت عثمانی‌ها اقتباس شده بود. در آن دوره همانند بیشتر دوره‌های تاریخی بعد از اسلام، دو طبقه علما در ایران وجود داشت: طبقه‌ای که از سوی شاهان صفوی و نمایندگان آنها حمایت و منصب می‌یافتند و طبقه‌ای که خود را یکسره از قدرت سیاسی مرکزی دور نگه می‌داشت و اعتبار و قدرتش را از حمایت مردم دریافت می‌کرد.',
    'اعضای گروه نخست از میان طبقه علما انتخاب می‌شدند. سپس در سلسله مراتب وظایفی منصوب می‌شدند که به موازات تشکیلات اداری دولت صفوی عمل می‌کردند. در درجه نخست و مرتبه بالاتر، عالمی مشهور و معتبر به نام ملاباشی وجود داشت که بسیاری از شاهان صفوی او را به منزله افضل‌الفضلا منصوب می‌کردند و در رأس ساختار نهاد دینی قرار داشت. به عبارت دیگر، بزرگ‌ترین مقام روحانی ایران در زمان صفوی منصب ملاباشی بوده است.',
    'ملاباشی رئیس همه روحانیان ایران بود و تا زمان شاه سلطان حسین زیر نظر ملاباشی زمان خود، ملا محمدباقر مجلسی، صاحب کتاب‌های گوناگون شد که مهم‌ترین آن‌ها «بحارالانوار» است. در کتاب «دستور شهریاران» اشاره شده است که خطبه سلطنت شاه سلطان حسین را ملا باقر مجلسی خوانده است. دامنه نفوذ و گستره فعالیت ملاباشی تا آنجا بود که فتحعلی‌خان وزیر اعظم، در سال ۱۱۳۳ هجری قمری (۱۷۲۰ میلادی)، به سفارش میرمحمدحسین ملاباشی کشته شد.',
    'نادرشاه افشار در زمان حکومت خود متوجه شد که عبدالحسین ملاباشی همچنان طرفدار سلطنت صفوی است. به همین دلیل دستور داد ملاباشی را به قتل برسانند و گرچه ملا علی‌اکبر را به این سمت منصوب کرد، دیگر نام و اقتدار پیشین از این مقام باقی نماند. پس از روی کار آمدن محمدشاه قاجار نیز منصب ملاباشی اعتبار پیشین خود را از دست داده بود و از رتبه بالاترین مقام دینی به امری تشریفاتی تنزل یافت. در آغاز سده چهاردهم هجری قمری (قرن بیستم میلادی)، دلقک‌های روستایی و کسانی که در دربار فرمانروایان به مسخرگی مشغول بودند نیز ملاباشی نامیده می‌شدند.',
    'دریافت شهریه دانشجویان حوزه‌های علمی و مدارس دینی و دخالت در کارهای قضایی با مباحث مسائل شرعی و آموزش دعاها، رفع ظلم از مظلومان و شفاعت از گناهان از وظایف ملاباشی بوده است. همچنین ملاباشی از زمان شاه عباس دوم یکی از وظایف منجم‌باشی را نیز برعهده داشت. برای مثال در روز تولد شاه یا هنگام خسوف و کسوف به امور دولت و وجوه صدقات رسیدگی می‌کردند که ملاباشی آن را بین مستحقان تقسیم می‌کرد. کتاب «دستورالملوک» مرجع شرح حقوق و مناصب شیخ‌الاسلام و ملاباشی بوده است.',
    'بسیاری از اختلافات بین ظل‌السلطان و افراد و گروه‌های مختلف با میانجیگری و دخالت ملاباشی حل می‌شد. برای مثال جابری انصاری در وصف خرابی عمارت هفت‌دست صدری (هفت‌دست فتحعلی‌شاه) در سال ۱۳۱۷ هجری قمری می‌نویسد که برای ظل‌السلطان نزد ملاباشی و رکن‌الملک گفته است: «ریشه این عمارت را برانداختن مصلحت ندارد.» این اسناد گواه نقش خاندان ملاباشی شهر اصفهان در دوره قاجار در حفظ میراث و صلح اجتماعی است.',
    'علم احکام نجوم که در آن دوران بر اساس رصد ستارگان در آسمان پیشگویی می‌شد، علمی وابسته به مجموعه گسترده علوم غریبه است که دربارها در زمان حکومت خود منجمی مخصوص داشتند و در مواقع لزوم به او مراجعه می‌کردند. علاوه بر تعیین ساعت دقیق سال نو و اعلام آن در مراسم نوروز در پیشگاه شاه، بر اساس رصد ستارگان ساعت سعد بر تخت شاهی را نیز تعیین می‌کردند. در واقع آنان جزو عالمان و اشراف به حساب می‌آمدند و در دربار شاهان قاجاری و شاهزادگان حکمران ایالات، تقویم‌هایی را چاپ می‌کردند و امور را مشخص می‌نمودند.',
  ],
  en: [
    'Under the Safavid dynasty, Iran’s administrative framework mirrored aspects of Ottoman governance. As in earlier post-Islamic eras, religious scholars fell into two groups: those who received royal patronage and official appointments, and those who distanced themselves entirely from central political power, drawing authority from public trust.',
    'Scholars from the first group were integrated into an official hierarchy running parallel to the Safavid state apparatus. At the apex stood the renowned figure of the Molabashi, titled "Afzal al-Fozala" (Supreme Scholar) by the monarchs—serving as the highest religious dignitary in Safavid Persia and head of all clergy.',
    'Under Shah Soltan Hossein, the eminent Allameh Mohammad-Baqer Majlesi—author of the monumental "Bihar al-Anwar"—shaped the prestige of this lineage; as chronicled in "Dastur-e Shahriaran," he delivered the Shah’s coronation sermon. So immense was the office’s reach that in 1133 AH (1720 CE), Grand Vizier Fath-Ali Khan met his end at the instigation of Mir Mohammad-Hossein Molabashi.',
    'When Nader Shah Afshar discovered that Abdol-Hossein Molabashi remained a Safavid loyalist, he ordered his execution and appointed Molla Ali-Akbar; yet the office’s supreme authority never fully returned. By the reign of Mohammad Shah Qajar, it had become largely ceremonial, and by the turn of the 20th century, the word was even used colloquially for rural or court jesters.',
    'Traditionally, the Molabashi administered seminary stipends, adjudicated religious-legal cases, taught prayers, defended the oppressed, and acted as royal intercessor—duties recorded alongside the Shaykh al-Islam in "Dastur al-Moluk." From the era of Shah Abbas II, the office also absorbed key responsibilities of the Monajjem-Bashi (Chief Astronomer), overseeing royal alms during eclipses and royal birthdays.',
    'In Qajar Isfahan, the Molabashi family played a crucial civic role mediating disputes involving Prince Zell-ol-Soltan. In 1317 AH, chronicler Jaberi Ansari noted appeals to Molabashi and Rokn-ol-Molk to spare the historic Haft-Dast Sadri pavilion, proving the family’s enduring guardianship of Isfahan’s heritage.',
    'Celestial astrology and astronomy—part of the classical corpus of esoteric sciences—guided royal courts through specialized astronomers. Beyond proclaiming the exact astronomical moment of Nowruz before the Shah and selecting auspicious coronation hours, these noble scholars published official calendars and almanacs across Qajar provinces.',
  ],
};

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'aghd',
    title: { fa: 'مراسم عقد سنتی و خواستگاری', en: 'Traditional Aghd & Betrothal Ceremonies' },
    subtitle: { fa: 'سفره عقد در تالار باشکوه شاه‌نشین ۹ اُرسی', en: 'Heirloom Sofreh Aghd in the 9-Orosi Shahneshin Hall' },
    capacity: { fa: 'ظرفیت صمیمی در تالار شاه‌نشین و حیاط', en: 'Intimate Capacity in Hall & Courtyard' },
    space: { fa: 'تالار شاه‌نشین ۹ اُرسی و حیاط اندرونی', en: '9-Orosi Shahneshin Hall & Andaruni' },
    description: {
      fa: 'برگزاری مراسم عقد و خواستگاری در تالار شاه‌نشین ۹ اُرسی با شیشه‌های رنگی، چلچراغ‌ها، آینه‌کاری و پذیرایی اختصاصی در فضایی آرام و اصیل.',
      en: 'Celebrate your Aghd or engagement beneath towering stained-glass Orosi windows, crystal chandeliers, and antique mirror-work in serene historic dignity.',
    },
    inclusions: {
      fa: ['فضاسازی سفره عقد و گل‌آرایی طبیعی', 'نورپردازی شمع و فانوس در حیاط اندرونی', 'پذیرایی چای، شربت‌های سنتی و شام'],
      en: ['Curated floral & silver Sofreh Aghd', 'Candle & brass lantern night styling', 'Botanical sherbets, tea & seated dining'],
    },
    image: hotelImg('تالار شاهنشین.jpg'),
  },
  {
    id: 'birthday',
    title: { fa: 'جشن تولد و دورهمی‌های خصوصی', en: 'Private Birthday Soirées & Gatherings' },
    subtitle: { fa: 'شب‌نشینی‌های خاص کنار حوض فیروزه‌ای', en: 'Candlelit Poolside Celebrations' },
    capacity: { fa: 'میزهای اختصاصی و دورهمی‌های صمیمی', en: 'Private Tables & Intimate Gatherings' },
    space: { fa: 'حیاط اندرونی و تالارها', en: 'Andaruni Courtyard & Heritage Salons' },
    description: {
      fa: 'برگزاری جشن‌های تولد متفاوت با تم هنری-ایرانی، سرویس کیک روز و نوشیدنی‌های منوی کافه ملاباشی و ثبت عکس‌های ماندگار.',
      en: 'Elevate milestone birthdays with an artistic Persian aesthetic, daily patisserie & café refreshments, and unforgettable heritage photography.',
    },
    inclusions: {
      fa: ['چیدمان میز و گل‌آرایی شاعرانه', 'سرو نوشیدنی و کیک از منوی کافه عمارت', 'امکان هماهنگی عکاسی در فضای تاریخی'],
      en: ['Poetic table & floral design', 'Café beverages & daily cake service', 'Optional heritage photo coverage'],
    },
    image: hotelImg('حیاط اندرونی.jpg'),
  },
  {
    id: 'gala',
    title: { fa: 'مهمانی‌های ویژه و نشست‌های فرهنگی', en: 'Private Galas & Cultural Salons' },
    subtitle: { fa: 'میزبانی تراز اول در خانه تاریخی معتمدی', en: 'Distinguished Hosting in Motamedi House' },
    capacity: { fa: 'برگزاری مهمانی‌ها و گردهمایی‌های خصوصی', en: 'Tailored Private Receptions' },
    space: { fa: 'کل فضاهای تاریخی عمارت', en: 'Curated Mansion Spaces' },
    description: {
      fa: 'از دورهمی‌های رسمی خانوادگی تا شب‌های فرهنگی و رونمایی‌های هنری با امکان بهره‌مندی از فضاهای تاریخی عمارت و راهنمای روایت معماری.',
      en: 'From formal family receptions to cultural salons and artistic evenings, featuring guided architectural storytelling for distinguished guests.',
    },
    inclusions: {
      fa: ['هماهنگی اختصاصی فضا و تشریفات', 'معرفی تاریخ و بخش‌های عمارت برای مهمانان', 'پذیرایی سنتی و مدرن'],
      en: ['Tailored spatial setup & concierge hosting', 'Guided mansion heritage narration', 'Traditional & contemporary hospitality'],
    },
    image: hotelImg('حوض خانه.jpg'),
  },
];

export const pickText = (text: BilingualText, lang: 'fa' | 'en'): string => text[lang];
