export type Language = 'fa' | 'en';
export type ThemeMode = 'day' | 'night';
export type PageRoute = 'home' | 'cafe' | 'events' | 'formalite' | 'admin';
export type AdminRole = 'admin' | 'superadmin';

export interface SuperAdminStatus {
  adminAccessEnabled: boolean;
  activeAdminSessions: number;
  activeSuperSessions: number;
  siteClosed: boolean;
  siteClosedMessageFa: string;
  siteClosedMessageEn: string;
}

export interface BilingualText {
  fa: string;
  en: string;
}

export interface ArchitecturalSpot {
  id: string;
  order: number;
  title: BilingualText;
  era: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  highlights: { fa: string[]; en: string[] };
  image: string;
}

export interface MansionSpace {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  tag: BilingualText;
  image: string;
}

export interface CafeItem {
  id: string;
  category: 'sherbet' | 'tea' | 'herbal' | 'coffee' | 'cake';
  name: BilingualText;
  description: BilingualText;
  image?: string;
  signature?: boolean;
}

export interface CafeItemOverride {
  image?: string;
  price?: number | null;
  available: boolean;
}

export interface RoomPricingOverride {
  nightlyRate: number;
  extraGuestRate: number | null;
  baseGuests?: number;
  maxGuests?: number;
  subtitleFa?: string;
  subtitleEn?: string;
  available: boolean;
}

export interface SiteSettingsOverride {
  hotelHoursFa: string;
  hotelHoursEn: string;
  cafeHoursFa: string;
  cafeHoursEn: string;
  phoneLandline: string;
  phoneMobile: string;
  addressFa: string;
  addressEn: string;
  latitude: number;
  longitude: number;
  siteClosed: boolean;
  siteClosedMessageFa: string;
  siteClosedMessageEn: string;
}

export interface HotelSuite {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  defaultNightlyRate: number;
  defaultExtraGuestRate: number | null;
  baseGuests: number;
  maxGuests: number;
  breakfastIncluded: boolean;
  privateBath: boolean;
  description: BilingualText;
  features: { fa: string[]; en: string[] };
  image: string;
}

export interface HistoryChapter {
  id: string;
  eraLabel: BilingualText;
  years: BilingualText;
  title: BilingualText;
  lead: BilingualText;
  paragraphs: { fa: string[]; en: string[] };
  keyFigures: { fa: string[]; en: string[] };
}

export interface EventPackage {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  capacity: BilingualText;
  space: BilingualText;
  description: BilingualText;
  inclusions: { fa: string[]; en: string[] };
  image: string;
}

export interface FormaliteGalleryItem {
  id: string;
  title: BilingualText;
  category: 'formalite' | 'exclusive';
  location: BilingualText;
  caption: BilingualText;
  image: string;
  aspect?: 'portrait' | 'landscape';
}
