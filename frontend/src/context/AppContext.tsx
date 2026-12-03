import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type {
  AdminRole,
  CafeItemOverride,
  Language,
  PageRoute,
  RoomPricingOverride,
  SiteSettingsOverride,
  SuperAdminStatus,
  ThemeMode,
} from '../types';
import { CAFE_MENU_ITEMS, HOTEL_SUITES, LOCATION_CONFIG } from '../data/content';
import {
  adminLogin,
  adminLogout,
  adminVerify,
  fetchPublicBootstrap,
  fetchSuperStatusApi,
  kickAllAdminsApi,
  resetCafeApi,
  resetRoomsApi,
  resetSettingsApi,
  saveCafeItemApi,
  saveRoomPricingApi,
  saveSettingsApi,
  updateAdminAccessApi,
  updateAdminPasscodeApi,
  updateSiteStatusApi,
  uploadCafePhotoApi,
} from '../lib/api';

const ADMIN_TOKEN_KEY = 'motamedi_admin_token_v1';

type RoomPricingMap = Record<string, RoomPricingOverride>;
type CafeOverrideMap = Record<string, CafeItemOverride>;

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  cafe: '/cafe',
  events: '/events',
  formalite: '/formalite',
  admin: '/admin',
};

const parseRouteFromLocation = (): PageRoute => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/cafe') return 'cafe';
  if (path === '/events') return 'events';
  if (path === '/formalite') return 'formalite';
  if (path === '/admin') return 'admin';
  return 'home';
};

const buildDefaultPricing = (): RoomPricingMap => {
  const map: RoomPricingMap = {};
  for (const suite of HOTEL_SUITES) {
    map[suite.id] = {
      nightlyRate: suite.defaultNightlyRate,
      extraGuestRate: suite.defaultExtraGuestRate,
      baseGuests: suite.baseGuests,
      maxGuests: suite.maxGuests,
      subtitleFa: suite.subtitle.fa,
      subtitleEn: suite.subtitle.en,
      available: true,
    };
  }
  return map;
};

const buildDefaultCafeOverrides = (): CafeOverrideMap => {
  const map: CafeOverrideMap = {};
  for (const item of CAFE_MENU_ITEMS) {
    map[item.id] = {
      image: item.image,
      price: null,
      available: true,
    };
  }
  return map;
};

const buildDefaultSettings = (): SiteSettingsOverride => ({
  hotelHoursFa: 'همه‌روزه ۱۱:۰۰ صبح تا ۲۰:۰۰ (۸ شب)',
  hotelHoursEn: 'Daily 11:00 AM – 8:00 PM',
  cafeHoursFa: 'همه‌روزه ۱۱:۰۰ صبح تا ۲۰:۰۰ (۸ شب)',
  cafeHoursEn: 'Daily 11:00 AM – 8:00 PM',
  phoneLandline: LOCATION_CONFIG.phoneLandline,
  phoneMobile: LOCATION_CONFIG.phoneMobile,
  addressFa: LOCATION_CONFIG.address.fa,
  addressEn: LOCATION_CONFIG.address.en,
  latitude: LOCATION_CONFIG.latitude,
  longitude: LOCATION_CONFIG.longitude,
  siteClosed: false,
  siteClosedMessageFa: 'سایت خانه تاریخی معتمدی موقتاً در حال به‌روزرسانی است و به‌زودی در دسترس خواهد بود.',
  siteClosedMessageEn: 'Motamedi Historic House website is temporarily closed for updates and will return shortly.',
});

interface AppContextValue {
  lang: Language;
  theme: ThemeMode;
  isRtl: boolean;
  route: PageRoute;
  activeSection: string;
  setActiveSection: (id: string) => void;
  navigateTo: (route: PageRoute, hashSection?: string) => void;
  toggleLang: () => void;
  setLang: (lang: Language) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  dbConnected: boolean;
  adminToken: string | null;
  adminRole: AdminRole | null;
  adminAuthenticated: boolean;
  loginAdmin: (passcode: string) => Promise<AdminRole>;
  logoutAdmin: () => Promise<void>;
  saveError: string | null;
  clearSaveError: () => void;
  roomPricing: RoomPricingMap;
  updateRoomPrice: (roomId: string, update: Partial<RoomPricingOverride>) => void;
  resetRoomPrices: () => Promise<void>;
  cafeOverrides: CafeOverrideMap;
  updateCafeItem: (itemId: string, update: Partial<CafeItemOverride>) => void;
  uploadCafePhoto: (itemId: string, file: File) => Promise<void>;
  resetCafeOverrides: () => Promise<void>;
  siteSettings: SiteSettingsOverride;
  updateSiteSettings: (update: Partial<SiteSettingsOverride>) => void;
  resetSiteSettings: () => Promise<void>;
  superStatus: SuperAdminStatus | null;
  refreshSuperStatus: () => Promise<void>;
  changeAdminPasscode: (newPasscode: string) => Promise<void>;
  setAdminAccessEnabled: (enabled: boolean) => Promise<void>;
  kickAllAdmins: () => Promise<number>;
  setSiteClosedStatus: (payload: {
    siteClosed?: boolean;
    siteClosedMessageFa?: string;
    siteClosedMessageEn?: string;
  }) => Promise<void>;
  lastSavedAt: number | null;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('fa');
  const [theme, setTheme] = useState<ThemeMode>('day');
  const [route, setRoute] = useState<PageRoute>(parseRouteFromLocation);
  const [activeSection, setActiveSection] = useState<string>('welcome');
  const [roomPricing, setRoomPricing] = useState<RoomPricingMap>(buildDefaultPricing);
  const [cafeOverrides, setCafeOverrides] = useState<CafeOverrideMap>(buildDefaultCafeOverrides);
  const [siteSettings, setSiteSettings] = useState<SiteSettingsOverride>(buildDefaultSettings);
  const [dbConnected, setDbConnected] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ADMIN_TOKEN_KEY);
    } catch {
      return null;
    }
  });
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(false);
  const [superStatus, setSuperStatus] = useState<SuperAdminStatus | null>(null);

  const roomTimersRef = useRef<Record<string, number>>({});
  const cafeTimersRef = useRef<Record<string, number>>({});
  const settingsTimerRef = useRef<number | null>(null);
  const pendingSettingsRef = useRef<Partial<SiteSettingsOverride>>({});

  const isRtl = lang === 'fa';

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    root.setAttribute('data-theme', theme);
  }, [lang, isRtl, theme]);

  useEffect(() => {
    let active = true;
    fetchPublicBootstrap()
      .then((data) => {
        if (!active) return;
        setDbConnected(true);
        if (data.rooms) setRoomPricing((prev) => ({ ...prev, ...data.rooms }));
        if (data.cafeItems) setCafeOverrides((prev) => ({ ...prev, ...data.cafeItems }));
        if (data.siteSettings) setSiteSettings((prev) => ({ ...prev, ...data.siteSettings }));
      })
      .catch(() => {
        if (!active) return;
        setDbConnected(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const verifyCurrentSession = useCallback(() => {
    if (!adminToken) {
      setAdminAuthenticated(false);
      setAdminRole(null);
      setSuperStatus(null);
      return;
    }
    adminVerify(adminToken)
      .then((res) => {
        if (res.valid && res.role) {
          setAdminAuthenticated(true);
          setAdminRole(res.role);
          if (res.role === 'superadmin') {
            fetchSuperStatusApi(adminToken)
              .then(setSuperStatus)
              .catch(() => {});
          }
        } else {
          setAdminAuthenticated(false);
          setAdminRole(null);
          setSuperStatus(null);
          setAdminToken(null);
          localStorage.removeItem(ADMIN_TOKEN_KEY);
        }
      })
      .catch(() => {
        setAdminAuthenticated(false);
        setAdminRole(null);
      });
  }, [adminToken]);

  useEffect(() => {
    verifyCurrentSession();
  }, [verifyCurrentSession]);

  // Re-check session when returning to the tab or entering /admin (so kicked admins are logged out right away)
  useEffect(() => {
    const onFocus = () => verifyCurrentSession();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [verifyCurrentSession]);

  useEffect(() => {
    const titles: Record<PageRoute, { fa: string; en: string }> = {
      home: {
        fa: 'خانه تاریخی معتمدی (ملاباشی) | اصفهان',
        en: 'Motamedi Historic House (Molabashi) | Isfahan',
      },
      cafe: {
        fa: 'منوی کافه حیاط | خانه تاریخی معتمدی',
        en: 'Courtyard Café Menu | Motamedi Historic House',
      },
      events: {
        fa: 'برگزاری مراسمات و ضیافت‌ها | خانه تاریخی معتمدی',
        en: 'Private Events & Ceremonies | Motamedi Historic House',
      },
      formalite: {
        fa: 'فرمالیته و عکاسی در مجموعه | خانه تاریخی معتمدی',
        en: 'Formalite & Studio Photography | Motamedi Historic House',
      },
      admin: {
        fa: 'پنل مدیریت خانه تاریخی معتمدی',
        en: 'Admin Console | Motamedi Historic House',
      },
    };
    document.title = titles[route][lang];
  }, [route, lang]);

  useEffect(() => {
    const handlePopState = () => setRoute(parseRouteFromLocation());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route !== 'home') return;
    const ids = ['welcome', 'discover', 'spaces', 'suites', 'history', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );

    const timer = window.setTimeout(() => {
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }, 80);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [route]);

  const navigateTo = useCallback((targetRoute: PageRoute, hashSection?: string) => {
    const targetPath = ROUTE_PATHS[targetRoute];
    const nextUrl = hashSection ? `${targetPath}#${hashSection}` : targetPath;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute(targetRoute);

    if (targetRoute === 'home' && hashSection) {
      setActiveSection(hashSection);
      window.setTimeout(() => {
        if (hashSection === 'welcome') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        document.getElementById(hashSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  const toggleTheme = () => setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
  const clearSaveError = () => setSaveError(null);

  const handleApiError = (err: unknown) => {
    const e = err as Error & { status?: number };
    if (e?.status === 401) {
      setAdminAuthenticated(false);
      setAdminRole(null);
      setSuperStatus(null);
      setAdminToken(null);
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      setSaveError(lang === 'fa' ? 'نشست شما خاتمه یافته یا توسط سوپرادمین خارج شده است.' : 'Session expired or terminated by Super Admin.');
    } else if (e?.status === 403) {
      setSaveError(lang === 'fa' ? 'فقط سوپرادمین اجازه انجام این عملیات را دارد.' : 'Only Super Admin has permission for this action.');
    } else {
      setSaveError(
        lang === 'fa'
          ? 'خطا در ذخیره در دیتابیس؛ از روشن‌بودن سرور بک‌اند مطمئن شوید.'
          : 'Failed to save to database; ensure backend server is running.'
      );
    }
  };

  const loginAdmin = async (passcode: string): Promise<AdminRole> => {
    const res = await adminLogin(passcode);
    setAdminToken(res.token);
    setAdminRole(res.role);
    setAdminAuthenticated(true);
    setDbConnected(true);
    setSaveError(null);
    try {
      localStorage.setItem(ADMIN_TOKEN_KEY, res.token);
    } catch {
      // ignore
    }
    if (res.role === 'superadmin') {
      fetchSuperStatusApi(res.token)
        .then(setSuperStatus)
        .catch(() => {});
    } else {
      setSuperStatus(null);
    }
    return res.role;
  };

  const logoutAdmin = async () => {
    if (adminToken) {
      await adminLogout(adminToken).catch(() => {});
    }
    setAdminToken(null);
    setAdminRole(null);
    setAdminAuthenticated(false);
    setSuperStatus(null);
    try {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    } catch {
      // ignore
    }
  };

  const updateRoomPrice = (roomId: string, update: Partial<RoomPricingOverride>) => {
    setRoomPricing((prev) => {
      const current = prev[roomId];
      if (!current) return prev;
      const merged = { ...current, ...update };

      if (adminToken) {
        if (roomTimersRef.current[roomId]) window.clearTimeout(roomTimersRef.current[roomId]);
        roomTimersRef.current[roomId] = window.setTimeout(() => {
          saveRoomPricingApi(adminToken, roomId, merged)
            .then(() => {
              setSaveError(null);
              setLastSavedAt(Date.now());
            })
            .catch(handleApiError);
        }, 280);
      }

      return { ...prev, [roomId]: merged };
    });
  };

  const resetRoomPrices = async () => {
    if (!adminToken) return;
    try {
      const res = await resetRoomsApi(adminToken);
      setRoomPricing((prev) => ({ ...prev, ...res.rooms }));
      setSaveError(null);
      setLastSavedAt(Date.now());
    } catch (err) {
      handleApiError(err);
    }
  };

  const updateCafeItem = (itemId: string, update: Partial<CafeItemOverride>) => {
    setCafeOverrides((prev) => {
      const current = prev[itemId];
      if (!current) return prev;
      const merged = { ...current, ...update };

      if (adminToken) {
        if (cafeTimersRef.current[itemId]) window.clearTimeout(cafeTimersRef.current[itemId]);
        cafeTimersRef.current[itemId] = window.setTimeout(() => {
          saveCafeItemApi(adminToken, itemId, merged)
            .then(() => {
              setSaveError(null);
              setLastSavedAt(Date.now());
            })
            .catch(handleApiError);
        }, 280);
      }

      return { ...prev, [itemId]: merged };
    });
  };

  const uploadCafePhoto = async (itemId: string, file: File) => {
    if (!adminToken) return;
    try {
      const res = await uploadCafePhotoApi(adminToken, itemId, file);
      setCafeOverrides((prev) => ({
        ...prev,
        [itemId]: { ...(prev[itemId] || { available: true }), image: res.image },
      }));
      setSaveError(null);
      setLastSavedAt(Date.now());
    } catch (err) {
      handleApiError(err);
    }
  };

  const resetCafeOverrides = async () => {
    if (!adminToken) return;
    try {
      const res = await resetCafeApi(adminToken);
      setCafeOverrides((prev) => ({ ...prev, ...res.cafeItems }));
      setSaveError(null);
      setLastSavedAt(Date.now());
    } catch (err) {
      handleApiError(err);
    }
  };

  const updateSiteSettings = (update: Partial<SiteSettingsOverride>) => {
    setSiteSettings((prev) => ({ ...prev, ...update }));
    pendingSettingsRef.current = { ...pendingSettingsRef.current, ...update };

    if (adminToken) {
      if (settingsTimerRef.current) window.clearTimeout(settingsTimerRef.current);
      settingsTimerRef.current = window.setTimeout(() => {
        const payload = { ...pendingSettingsRef.current };
        pendingSettingsRef.current = {};
        saveSettingsApi(adminToken, payload)
          .then((res) => {
            setSiteSettings(res.siteSettings);
            setSaveError(null);
            setLastSavedAt(Date.now());
          })
          .catch(handleApiError);
      }, 320);
    }
  };

  const resetSiteSettings = async () => {
    if (!adminToken) return;
    try {
      const res = await resetSettingsApi(adminToken);
      setSiteSettings(res.siteSettings);
      setSaveError(null);
      setLastSavedAt(Date.now());
    } catch (err) {
      handleApiError(err);
    }
  };

  // Super Admin actions
  const refreshSuperStatus = async () => {
    if (!adminToken || adminRole !== 'superadmin') return;
    try {
      const status = await fetchSuperStatusApi(adminToken);
      setSuperStatus(status);
    } catch (err) {
      handleApiError(err);
    }
  };

  const changeAdminPasscode = async (newPasscode: string) => {
    if (!adminToken) return;
    await updateAdminPasscodeApi(adminToken, newPasscode);
    setSaveError(null);
    setLastSavedAt(Date.now());
  };

  const setAdminAccessEnabled = async (enabled: boolean) => {
    if (!adminToken) return;
    try {
      const status = await updateAdminAccessApi(adminToken, enabled);
      setSuperStatus(status);
      setSaveError(null);
      setLastSavedAt(Date.now());
    } catch (err) {
      handleApiError(err);
    }
  };

  const kickAllAdmins = async (): Promise<number> => {
    if (!adminToken) return 0;
    try {
      const res = await kickAllAdminsApi(adminToken);
      setSuperStatus({
        adminAccessEnabled: res.adminAccessEnabled,
        activeAdminSessions: res.activeAdminSessions,
        activeSuperSessions: res.activeSuperSessions,
        siteClosed: res.siteClosed,
        siteClosedMessageFa: res.siteClosedMessageFa,
        siteClosedMessageEn: res.siteClosedMessageEn,
      });
      setSaveError(null);
      setLastSavedAt(Date.now());
      return res.kickedCount;
    } catch (err) {
      handleApiError(err);
      return 0;
    }
  };

  const setSiteClosedStatus = async (payload: {
    siteClosed?: boolean;
    siteClosedMessageFa?: string;
    siteClosedMessageEn?: string;
  }) => {
    if (!adminToken) return;
    try {
      const res = await updateSiteStatusApi(adminToken, payload);
      setSiteSettings(res.siteSettings);
      setSuperStatus({
        adminAccessEnabled: res.adminAccessEnabled,
        activeAdminSessions: res.activeAdminSessions,
        activeSuperSessions: res.activeSuperSessions,
        siteClosed: res.siteClosed,
        siteClosedMessageFa: res.siteClosedMessageFa,
        siteClosedMessageEn: res.siteClosedMessageEn,
      });
      setSaveError(null);
      setLastSavedAt(Date.now());
    } catch (err) {
      handleApiError(err);
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        theme,
        isRtl,
        route,
        activeSection,
        setActiveSection,
        navigateTo,
        toggleLang,
        setLang,
        toggleTheme,
        setTheme,
        dbConnected,
        adminToken,
        adminRole,
        adminAuthenticated,
        loginAdmin,
        logoutAdmin,
        saveError,
        clearSaveError,
        roomPricing,
        updateRoomPrice,
        resetRoomPrices,
        cafeOverrides,
        updateCafeItem,
        uploadCafePhoto,
        resetCafeOverrides,
        siteSettings,
        updateSiteSettings,
        resetSiteSettings,
        superStatus,
        refreshSuperStatus,
        changeAdminPasscode,
        setAdminAccessEnabled,
        kickAllAdmins,
        setSiteClosedStatus,
        lastSavedAt,
      }}
    >
      <div className={isRtl ? 'font-fa-body' : 'font-en-body'}>{children}</div>
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
