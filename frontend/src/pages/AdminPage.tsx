import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  Crown,
  Database,
  ExternalLink,
  Globe,
  Hotel,
  ImagePlus,
  KeyRound,
  LayoutDashboard,
  Lock,
  MapPin,
  Minus,
  Plus,
  Power,
  RotateCcw,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CAFE_MENU_ITEMS,
  HOTEL_SUITES,
  UI_COPY,
  buildMapLinks,
  formatToman,
  pickText,
} from '../data/content';
import type { CafeItem } from '../types';

type AdminTab = 'overview' | 'rooms' | 'cafe' | 'settings' | 'super';

export const AdminPage: React.FC = () => {
  const {
    lang,
    isRtl,
    navigateTo,
    dbConnected,
    adminRole,
    adminAuthenticated,
    loginAdmin,
    logoutAdmin,
    saveError,
    clearSaveError,
    lastSavedAt,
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
  } = useApp();

  const [pin, setPin] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('rooms');
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [roomSearch, setRoomSearch] = useState('');
  const [roomFilter, setRoomFilter] = useState<'all' | 'available' | 'reserved'>('all');
  const [cafeCat, setCafeCat] = useState<'all' | CafeItem['category']>('all');
  const [cafeSearch, setCafeSearch] = useState('');

  // Super Admin local form states
  const [newAdminPin, setNewAdminPin] = useState('');
  const [confirmAdminPin, setConfirmAdminPin] = useState('');
  const [passcodeFeedback, setPasscodeFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [kickNotice, setKickNotice] = useState<string | null>(null);
  const [closedMsgFa, setClosedMsgFa] = useState(siteSettings.siteClosedMessageFa);
  const [closedMsgEn, setClosedMsgEn] = useState(siteSettings.siteClosedMessageEn);

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const mapLinks = buildMapLinks(siteSettings.latitude, siteSettings.longitude);
  const isSuper = adminRole === 'superadmin';

  useEffect(() => {
    setClosedMsgFa(siteSettings.siteClosedMessageFa);
    setClosedMsgEn(siteSettings.siteClosedMessageEn);
  }, [siteSettings.siteClosedMessageFa, siteSettings.siteClosedMessageEn]);

  useEffect(() => {
    if (!lastSavedAt) return;
    setShowSavedToast(true);
    const t = window.setTimeout(() => setShowSavedToast(false), 2400);
    return () => window.clearTimeout(t);
  }, [lastSavedAt]);

  useEffect(() => {
    if (!isSuper && activeTab === 'super') {
      setActiveTab('rooms');
    }
  }, [isSuper, activeTab]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginError(null);
    try {
      const role = await loginAdmin(pin);
      setPin('');
      if (role === 'superadmin') {
        setActiveTab('super');
      } else {
        setActiveTab('rooms');
      }
    } catch (err) {
      const e2 = err as Error & { code?: string; status?: number };
      if (e2?.code === 'ADMIN_DISABLED') {
        setLoginError(
          lang === 'fa'
            ? 'ورود ادمین‌ها موقتاً توسط سوپرادمین مسدود شده است.'
            : 'Regular admin access is currently locked by the Super Admin.'
        );
      } else if (e2?.status === 401 || e2?.message.toLowerCase().includes('passcode')) {
        setLoginError(lang === 'fa' ? 'رمز عبور نادرست است.' : 'Invalid passcode.');
      } else {
        setLoginError(
          lang === 'fa'
            ? 'ارتباط با سرور دیتابیس برقرار نشد. مطمئن شوید بک‌اند روی پورت 4000 روشن است.'
            : 'Cannot reach backend database server on port 4000.'
        );
      }
    } finally {
      setLoginBusy(false);
    }
  };

  const handlePasscodeUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeFeedback(null);
    if (newAdminPin.trim().length < 4) {
      setPasscodeFeedback({
        ok: false,
        msg: lang === 'fa' ? 'رمز جدید ادمین باید حداقل ۴ کاراکتر باشد.' : 'Passcode must be at least 4 characters.',
      });
      return;
    }
    if (newAdminPin.trim() !== confirmAdminPin.trim()) {
      setPasscodeFeedback({
        ok: false,
        msg: lang === 'fa' ? 'تکرار رمز با رمز جدید مطابقت ندارد.' : 'Passcodes do not match.',
      });
      return;
    }
    try {
      await changeAdminPasscode(newAdminPin.trim());
      setNewAdminPin('');
      setConfirmAdminPin('');
      setPasscodeFeedback({
        ok: true,
        msg: lang === 'fa' ? 'رمز ورود ادمین‌ها با موفقیت تغییر کرد.' : 'Regular admin passcode updated.',
      });
    } catch (err) {
      setPasscodeFeedback({
        ok: false,
        msg: (err as Error)?.message || (lang === 'fa' ? 'خطا در تغییر رمز.' : 'Failed to update passcode.'),
      });
    }
  };

  const handleKickAdmins = async () => {
    const count = await kickAllAdmins();
    setKickNotice(
      lang === 'fa'
        ? `${count} نشست فعال ادمین فوراً از پنل بیرون انداخته شد.`
        : `Terminated ${count} active regular admin session(s).`
    );
    window.setTimeout(() => setKickNotice(null), 4000);
  };

  const stats = useMemo(() => {
    const rates = HOTEL_SUITES.map((s) => roomPricing[s.id]?.nightlyRate ?? s.defaultNightlyRate);
    const availableCount = HOTEL_SUITES.filter((s) => roomPricing[s.id]?.available ?? true).length;
    const minRate = Math.min(...rates);
    const maxRate = Math.max(...rates);
    const activeCafeCount = CAFE_MENU_ITEMS.filter((c) => cafeOverrides[c.id]?.available ?? true).length;
    return { availableCount, minRate, maxRate, activeCafeCount };
  }, [roomPricing, cafeOverrides]);

  const filteredRooms = HOTEL_SUITES.filter((suite) => {
    const live = roomPricing[suite.id];
    const isAvail = live?.available ?? true;
    if (roomFilter === 'available' && !isAvail) return false;
    if (roomFilter === 'reserved' && isAvail) return false;
    if (!roomSearch.trim()) return true;
    const q = roomSearch.trim().toLowerCase();
    return suite.name.fa.toLowerCase().includes(q) || suite.name.en.toLowerCase().includes(q);
  });

  const filteredCafe = CAFE_MENU_ITEMS.filter((item) => {
    if (cafeCat !== 'all' && item.category !== cafeCat) return false;
    if (!cafeSearch.trim()) return true;
    const q = cafeSearch.trim().toLowerCase();
    return item.name.fa.toLowerCase().includes(q) || item.name.en.toLowerCase().includes(q);
  });

  const tabs: { id: AdminTab; icon: React.ReactNode; fa: string; en: string; superOnly?: boolean }[] = [
    ...(isSuper
      ? [
          {
            id: 'super' as const,
            icon: <Crown className="w-4 h-4" />,
            fa: 'مدیریت سوپرادمین',
            en: 'Super Admin',
            superOnly: true,
          },
        ]
      : []),
    { id: 'overview', icon: <LayoutDashboard className="w-4 h-4" />, fa: 'داشبورد و صفحات', en: 'Dashboard & Pages' },
    { id: 'rooms', icon: <Hotel className="w-4 h-4" />, fa: 'مدیریت قیمت اتاق‌ها (۸)', en: 'Room Pricing (8)' },
    { id: 'cafe', icon: <Coffee className="w-4 h-4" />, fa: 'منو و عکس‌های کافه', en: 'Café Menu & Photos' },
    { id: 'settings', icon: <Settings className="w-4 h-4" />, fa: 'ساعات و لوکیشن نقشه', en: 'Hours & Location' },
  ];

  return (
    <div className="pt-22 sm:pt-24 pb-16 min-h-screen girih-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Breadcrumb + Live DB Status & Toast */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateTo('home', 'welcome')}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border text-xs font-semibold cursor-pointer hover:bg-[var(--accent-gold-soft)]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <BackArrow className="w-4 h-4 text-[var(--accent-gold)]" />
            <span>{lang === 'fa' ? 'بازگشت به سایت' : 'Back to Website'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold"
              style={
                dbConnected
                  ? {
                      backgroundColor: 'var(--accent-turquoise-soft)',
                      borderColor: 'var(--accent-turquoise)',
                      color: 'var(--accent-turquoise)',
                    }
                  : {
                      backgroundColor: 'rgba(138, 47, 41, 0.14)',
                      borderColor: 'var(--accent-crimson)',
                      color: 'var(--accent-crimson)',
                    }
              }
            >
              <Database className="w-3.5 h-3.5" />
              <span>
                {dbConnected
                  ? lang === 'fa'
                    ? 'متصل به دیتابیس SQLite'
                    : 'SQLite DB Connected'
                  : lang === 'fa'
                    ? 'دیتابیس در دسترس نیست (پورت 4000)'
                    : 'Database Offline (Port 4000)'}
              </span>
            </span>

            {showSavedToast && (
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-bold"
                style={{
                  backgroundColor: 'var(--accent-gold-soft)',
                  borderColor: 'var(--accent-gold)',
                  color: 'var(--accent-gold)',
                }}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{lang === 'fa' ? 'در دیتابیس ذخیره شد' : 'Saved to SQLite'}</span>
              </span>
            )}
          </div>
        </div>

        {/* Error Banner */}
        {saveError && (
          <div
            className="p-4 rounded-2xl border flex items-center justify-between gap-3 text-xs sm:text-sm"
            style={{
              backgroundColor: 'rgba(138, 47, 41, 0.14)',
              borderColor: 'var(--accent-crimson)',
              color: 'var(--accent-crimson)',
            }}
          >
            <span className="inline-flex items-center gap-2 font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{saveError}</span>
            </span>
            <button type="button" onClick={clearSaveError} className="underline text-xs cursor-pointer">
              {lang === 'fa' ? 'بستن' : 'Dismiss'}
            </button>
          </div>
        )}

        {/* Admin Header Card */}
        <header
          className="p-5 sm:p-7 rounded-3xl border flex flex-wrap items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-editorial)',
          }}
        >
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isSuper ? 'var(--accent-gold-soft)' : 'var(--accent-turquoise-soft)',
                color: isSuper ? 'var(--accent-gold)' : 'var(--accent-turquoise)',
              }}
            >
              {isSuper ? <Crown className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  className={`text-xl sm:text-3xl font-bold ${
                    lang === 'fa' ? 'font-fa-display' : 'font-en-display'
                  }`}
                >
                  {lang === 'fa' ? 'پنل مدیریت خانه تاریخی معتمدی' : 'Motamedi House Admin Console'}
                </h1>
                {adminAuthenticated && (
                  <span
                    className="px-3 py-0.5 rounded-full text-[11px] font-bold border"
                    style={
                      isSuper
                        ? {
                            backgroundColor: 'var(--accent-gold)',
                            borderColor: 'var(--accent-gold)',
                            color: '#ffffff',
                          }
                        : {
                            backgroundColor: 'var(--accent-turquoise-soft)',
                            borderColor: 'var(--accent-turquoise)',
                            color: 'var(--accent-turquoise)',
                          }
                    }
                  >
                    {isSuper
                      ? lang === 'fa'
                        ? 'سوپر ادمین'
                        : 'Super Admin'
                      : lang === 'fa'
                        ? 'ادمین'
                        : 'Admin'}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'fa'
                  ? 'ذخیره‌سازی واقعی در دیتابیس SQLite — تغییرات برای همه کاربران و گوشی‌ها اعمال می‌شود'
                  : 'Real SQLite database persistence — updates reflect across all visitors and devices'}
              </p>
            </div>
          </div>

          {adminAuthenticated && (
            <button
              type="button"
              onClick={() => void logoutAdmin()}
              className="min-h-[40px] px-4 rounded-full border text-xs font-semibold cursor-pointer hover:bg-[var(--accent-gold-soft)]"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              {lang === 'fa' ? 'خروج از پنل' : 'Sign Out'}
            </button>
          )}
        </header>

        {/* Unified Login Form (Same screen for Admin & Super Admin, different passcode) */}
        {!adminAuthenticated ? (
          <div
            className="max-w-md mx-auto p-8 sm:p-10 rounded-3xl border text-center space-y-5"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-editorial)',
            }}
          >
            <div
              className="w-14 h-14 mx-auto rounded-full flex items-center justify-center border"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent-gold)',
              }}
            >
              <Lock className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                {lang === 'fa' ? 'ورود به پنل مدیریت' : 'Management Sign In'}
              </h2>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'fa'
                  ? 'رمز ادمین یا سوپرادمین را وارد کنید تا متناسب با سطح دسترسی وارد شوید.'
                  : 'Enter your Admin or Super Admin passcode to access your role console.'}
              </p>
            </div>

            <form onSubmit={(e) => void handleLoginSubmit(e)} className="space-y-3">
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setLoginError(null);
                }}
                placeholder="••••"
                dir="ltr"
                className="w-full min-h-[46px] px-4 rounded-xl border text-center font-mono-tech text-sm outline-none focus:border-[var(--accent-gold)]"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: loginError ? 'var(--accent-crimson)' : 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
              {loginError && (
                <div className="text-xs font-semibold" style={{ color: 'var(--accent-crimson)' }}>
                  {loginError}
                </div>
              )}
              <button
                type="submit"
                disabled={loginBusy}
                className="w-full min-h-[46px] rounded-full font-semibold text-sm text-white cursor-pointer disabled:opacity-60"
                style={{ backgroundColor: 'var(--accent-turquoise)' }}
              >
                {loginBusy
                  ? lang === 'fa'
                    ? 'در حال بررسی...'
                    : 'Verifying...'
                  : lang === 'fa'
                    ? 'ورود به پنل'
                    : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Admin Sub-Page Navigation Bar */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                const isSuperTab = Boolean(tab.superOnly);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id === 'super') void refreshSuperStatus();
                    }}
                    className="shrink-0 min-h-[44px] px-4 py-2 rounded-full border text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-all"
                    style={
                      active
                        ? {
                            backgroundColor: isSuperTab ? 'var(--accent-gold)' : 'var(--accent-turquoise)',
                            borderColor: isSuperTab ? 'var(--accent-gold)' : 'var(--accent-turquoise)',
                            color: '#ffffff',
                          }
                        : {
                            backgroundColor: 'var(--bg-card)',
                            borderColor: isSuperTab ? 'var(--border-strong)' : 'var(--border-subtle)',
                            color: isSuperTab ? 'var(--accent-gold)' : 'var(--text-secondary)',
                          }
                    }
                  >
                    {tab.icon}
                    <span>{lang === 'fa' ? tab.fa : tab.en}</span>
                  </button>
                );
              })}
            </div>

            {/* SUB-PAGE 0 (SUPER ADMIN ONLY): EXCLUSIVE CONTROLS */}
            {activeTab === 'super' && isSuper && (
              <div className="grid lg:grid-cols-12 gap-6">
                {/* 1. Close / Reopen Public Website */}
                <div
                  className="lg:col-span-6 p-6 rounded-3xl border space-y-5"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: siteSettings.siteClosed ? 'var(--accent-crimson)' : 'var(--border-strong)',
                    boxShadow: 'var(--shadow-editorial)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-2 text-xs font-bold" style={{ color: siteSettings.siteClosed ? 'var(--accent-crimson)' : 'var(--accent-turquoise)' }}>
                        <Globe className="w-4 h-4" />
                        <span>
                          {siteSettings.siteClosed
                            ? lang === 'fa'
                              ? 'وضعیت سایت: بسته (خارج از دسترس عموم)'
                              : 'Site Status: CLOSED to Public'
                            : lang === 'fa'
                              ? 'وضعیت سایت: باز و فعال'
                              : 'Site Status: OPEN & Live'}
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        {lang === 'fa' ? 'بستن یا باز کردن کل سایت' : 'Close or Reopen Public Website'}
                      </h2>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {lang === 'fa'
                          ? 'فقط سوپرادمین می‌تواند سایت را موقتاً ببندد. با بستن سایت، صفحه اطلاع‌رسانی به بازدیدکنندگان نمایش داده می‌شود اما پنل مدیریت برای شما باز می‌ماند.'
                          : 'Only Super Admin can close or reopen the public site while keeping the Admin login accessible.'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                        {lang === 'fa' ? 'پیام هنگام بسته‌بودن سایت (فارسی)' : 'Closure Message (Persian)'}
                      </span>
                      <textarea
                        rows={2}
                        value={closedMsgFa}
                        onChange={(e) => setClosedMsgFa(e.target.value)}
                        className="w-full p-3 rounded-xl border text-xs sm:text-sm outline-none resize-none focus:border-[var(--accent-gold)]"
                        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                        {lang === 'fa' ? 'پیام هنگام بسته‌بودن سایت (انگلیسی)' : 'Closure Message (English)'}
                      </span>
                      <textarea
                        rows={2}
                        dir="ltr"
                        value={closedMsgEn}
                        onChange={(e) => setClosedMsgEn(e.target.value)}
                        className="w-full p-3 rounded-xl border text-xs sm:text-sm outline-none resize-none focus:border-[var(--accent-gold)]"
                        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                    </label>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        void setSiteClosedStatus({
                          siteClosed: !siteSettings.siteClosed,
                          siteClosedMessageFa: closedMsgFa,
                          siteClosedMessageEn: closedMsgEn,
                        })
                      }
                      className="flex-1 min-h-[46px] px-5 rounded-full font-bold text-xs sm:text-sm text-white inline-flex items-center justify-center gap-2 cursor-pointer transition-transform hover:-translate-y-0.5"
                      style={{
                        backgroundColor: siteSettings.siteClosed ? 'var(--accent-turquoise)' : 'var(--accent-crimson)',
                      }}
                    >
                      <Power className="w-4 h-4" />
                      <span>
                        {siteSettings.siteClosed
                          ? lang === 'fa'
                            ? 'باز کردن مجدد سایت'
                            : 'Reopen Website'
                          : lang === 'fa'
                            ? 'بستن سایت برای عموم'
                            : 'Close Website Now'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        void setSiteClosedStatus({
                          siteClosedMessageFa: closedMsgFa,
                          siteClosedMessageEn: closedMsgEn,
                        })
                      }
                      className="min-h-[46px] px-4 rounded-full border text-xs font-semibold cursor-pointer"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-gold)' }}
                    >
                      {lang === 'fa' ? 'ذخیره متن پیام' : 'Save Message'}
                    </button>
                  </div>
                </div>

                {/* 2. Kick Active Admins & Lock/Unlock Admin Logins */}
                <div
                  className="lg:col-span-6 p-6 rounded-3xl border space-y-5"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: 'var(--shadow-editorial)',
                  }}
                >
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-gold)' }}>
                      <ShieldAlert className="w-4 h-4" />
                      <span>{lang === 'fa' ? 'کنترل ورود و خروج ادمین‌ها' : 'Admin Access & Session Control'}</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang === 'fa' ? 'وارد کردن یا بیرون انداختن ادمین‌ها' : 'Allow, Lock, or Kick Regular Admins'}
                    </h2>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {lang === 'fa'
                        ? 'فقط سوپرادمین می‌تواند نشست‌های فعال ادمین‌های عادی را قطع کند یا اجازه ورود آن‌ها را مسدود و باز کند.'
                        : 'Only Super Admin can terminate active regular admin sessions or lock/unlock regular admin login access.'}
                    </p>
                  </div>

                  {/* Live Session Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl border space-y-1" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'fa' ? 'ادمین‌های آنلاین فعلی' : 'Active Admin Sessions'}
                      </div>
                      <div className="text-2xl font-extrabold" style={{ color: 'var(--accent-turquoise)' }}>
                        {superStatus?.activeAdminSessions ?? 0}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl border space-y-1" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'fa' ? 'وضعیت ورود ادمین‌ها' : 'Admin Login Access'}
                      </div>
                      <div
                        className="text-sm font-extrabold"
                        style={{
                          color: (superStatus?.adminAccessEnabled ?? true)
                            ? 'var(--accent-turquoise)'
                            : 'var(--accent-crimson)',
                        }}
                      >
                        {(superStatus?.adminAccessEnabled ?? true)
                          ? lang === 'fa'
                            ? 'آزاد (مجاز به ورود)'
                            : 'Allowed'
                          : lang === 'fa'
                            ? 'مسدود شده'
                            : 'Locked'}
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => void handleKickAdmins()}
                      className="min-h-[48px] px-4 rounded-2xl border font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: 'rgba(138, 47, 41, 0.14)',
                        borderColor: 'var(--accent-crimson)',
                        color: 'var(--accent-crimson)',
                      }}
                    >
                      <UserX className="w-4 h-4 shrink-0" />
                      <span>{lang === 'fa' ? 'بیرون انداختن تمام ادمین‌ها' : 'Kick All Active Admins'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void setAdminAccessEnabled(!(superStatus?.adminAccessEnabled ?? true))}
                      className="min-h-[48px] px-4 rounded-2xl font-bold text-xs sm:text-sm text-white inline-flex items-center justify-center gap-2 cursor-pointer"
                      style={{
                        backgroundColor: (superStatus?.adminAccessEnabled ?? true)
                          ? 'var(--accent-gold)'
                          : 'var(--accent-turquoise)',
                      }}
                    >
                      {(superStatus?.adminAccessEnabled ?? true) ? (
                        <>
                          <Lock className="w-4 h-4 shrink-0" />
                          <span>{lang === 'fa' ? 'بستن ورود ادمین‌ها' : 'Lock Admin Logins'}</span>
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-4 h-4 shrink-0" />
                          <span>{lang === 'fa' ? 'باز کردن ورود ادمین‌ها' : 'Allow Admin Logins'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {kickNotice && (
                    <div className="p-3 rounded-xl border text-xs font-semibold" style={{ backgroundColor: 'var(--accent-gold-soft)', borderColor: 'var(--accent-gold)', color: 'var(--accent-gold)' }}>
                      {kickNotice}
                    </div>
                  )}
                </div>

                {/* 3. Change Regular Admin Passcode (Only Super Admin) */}
                <div
                  className="lg:col-span-12 p-6 rounded-3xl border space-y-4"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: 'var(--shadow-editorial)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <KeyRound className="w-5 h-5 text-[var(--accent-gold)]" />
                    <div>
                      <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        {lang === 'fa' ? 'تغییر رمز عبور ادمین‌ها (اختصاصی سوپرادمین)' : 'Change Regular Admin Passcode'}
                      </h2>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {lang === 'fa'
                          ? 'فقط سوپرادمین اجازه تغییر رمز ورود ادمین‌های عادی را دارد و رمز به‌صورت رمزنگاری‌شده در دیتابیس ذخیره می‌شود.'
                          : 'Only Super Admin can change the regular admin passcode (stored hashed in SQLite).'}
                      </p>
                    </div>
                  </div>

                  <form onSubmit={(e) => void handlePasscodeUpdate(e)} className="grid sm:grid-cols-3 gap-3 items-end">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                        {lang === 'fa' ? 'رمز جدید ادمین' : 'New Admin Passcode'}
                      </span>
                      <input
                        type="password"
                        required
                        minLength={4}
                        dir="ltr"
                        value={newAdminPin}
                        onChange={(e) => setNewAdminPin(e.target.value)}
                        placeholder="••••"
                        className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                        {lang === 'fa' ? 'تکرار رمز جدید' : 'Confirm New Passcode'}
                      </span>
                      <input
                        type="password"
                        required
                        minLength={4}
                        dir="ltr"
                        value={confirmAdminPin}
                        onChange={(e) => setConfirmAdminPin(e.target.value)}
                        placeholder="••••"
                        className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                    </label>

                    <button
                      type="submit"
                      className="min-h-[44px] px-5 rounded-full font-bold text-sm text-white cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-turquoise)' }}
                    >
                      {lang === 'fa' ? 'ذخیره رمز جدید ادمین' : 'Update Admin Passcode'}
                    </button>
                  </form>

                  {passcodeFeedback && (
                    <div
                      className="p-3 rounded-xl border text-xs font-semibold"
                      style={
                        passcodeFeedback.ok
                          ? { backgroundColor: 'var(--accent-turquoise-soft)', borderColor: 'var(--accent-turquoise)', color: 'var(--accent-turquoise)' }
                          : { backgroundColor: 'rgba(138, 47, 41, 0.14)', borderColor: 'var(--accent-crimson)', color: 'var(--accent-crimson)' }
                      }
                    >
                      {passcodeFeedback.msg}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SUB-PAGE 1: OVERVIEW & SITE PAGES */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-3xl border space-y-1" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {lang === 'fa' ? 'اتاق‌های آماده میزبانی' : 'Available Rooms'}
                    </div>
                    <div className="text-2xl font-extrabold" style={{ color: 'var(--accent-turquoise)' }}>
                      {stats.availableCount} / {HOTEL_SUITES.length}
                    </div>
                  </div>

                  <div className="p-5 rounded-3xl border space-y-1" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {lang === 'fa' ? 'شروع نرخ اقامت' : 'Lowest Nightly Rate'}
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                      {formatToman(stats.minRate, lang)}
                    </div>
                  </div>

                  <div className="p-5 rounded-3xl border space-y-1" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {lang === 'fa' ? 'بالاترین نرخ سوئیت' : 'Highest Nightly Rate'}
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                      {formatToman(stats.maxRate, lang)}
                    </div>
                  </div>

                  <div className="p-5 rounded-3xl border space-y-1" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {lang === 'fa' ? 'آیتم‌های فعال کافه' : 'Active Café Items'}
                    </div>
                    <div className="text-2xl font-extrabold" style={{ color: 'var(--accent-turquoise)' }}>
                      {stats.activeCafeCount} / {CAFE_MENU_ITEMS.length}
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl border space-y-4" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)' }}>
                  <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                    {lang === 'fa' ? 'دسترسی سریع و بررسی صفحات سایت' : 'Quick Preview of All Site Pages'}
                  </h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      { label: { fa: 'صفحه اصلی و اتاق‌ها', en: 'Home & Rooms' }, route: 'home' as const, hash: 'suites' },
                      { label: { fa: 'صفحه منوی کافه', en: 'Café Menu Page' }, route: 'cafe' as const },
                      { label: { fa: 'صفحه مراسمات و فیلم', en: 'Events & Video Page' }, route: 'events' as const },
                      { label: { fa: 'فرمالیته و عکاسی در مجموعه', en: 'Formalite & Studio Page' }, route: 'formalite' as const },
                    ].map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => navigateTo(p.route, p.hash)}
                        className="p-4 rounded-2xl border text-start flex items-center justify-between gap-2 text-xs sm:text-sm font-bold cursor-pointer hover:border-[var(--accent-gold)]"
                        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      >
                        <span>{pickText(p.label, lang)}</span>
                        <ExternalLink className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUB-PAGE 2: ROOMS & PRICING */}
            {activeTab === 'rooms' && (
              <div className="space-y-4">
                <div
                  className="p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="relative flex-1 min-w-[210px]">
                    <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={roomSearch}
                      onChange={(e) => setRoomSearch(e.target.value)}
                      placeholder={lang === 'fa' ? 'جستجوی نام اتاق...' : 'Search room name...'}
                      className="w-full min-h-[42px] ps-9 pe-3 rounded-xl border text-xs sm:text-sm outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(['all', 'available', 'reserved'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setRoomFilter(f)}
                        className="min-h-[38px] px-3.5 rounded-full border text-xs font-semibold cursor-pointer"
                        style={
                          roomFilter === f
                            ? { backgroundColor: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', color: '#fff' }
                            : { backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
                        }
                      >
                        {f === 'all'
                          ? lang === 'fa'
                            ? 'همه اتاق‌ها'
                            : 'All'
                          : f === 'available'
                            ? lang === 'fa'
                              ? 'آماده میزبانی'
                              : 'Available'
                            : lang === 'fa'
                              ? 'تکمیل ظرفیت'
                              : 'Reserved'}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => void resetRoomPrices()}
                      className="min-h-[38px] px-3.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--accent-gold-soft)]"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-gold)' }}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{lang === 'fa' ? 'بازنشانی همه' : 'Reset All'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-4">
                  {filteredRooms.map((suite) => {
                    const current = roomPricing[suite.id] || {
                      nightlyRate: suite.defaultNightlyRate,
                      extraGuestRate: suite.defaultExtraGuestRate,
                      baseGuests: suite.baseGuests,
                      maxGuests: suite.maxGuests,
                      subtitleFa: suite.subtitle.fa,
                      subtitleEn: suite.subtitle.en,
                      available: true,
                    };

                    return (
                      <div
                        key={suite.id}
                        className="p-4 sm:p-5 rounded-3xl border grid lg:grid-cols-12 gap-4 items-center"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          borderColor: 'var(--border-subtle)',
                          boxShadow: 'var(--shadow-editorial)',
                        }}
                      >
                        <div className="lg:col-span-4 flex items-center gap-3.5 min-w-0">
                          <img
                            src={suite.image}
                            alt={pickText(suite.name, lang)}
                            className="w-20 h-20 rounded-2xl object-cover shrink-0 border"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <h3 className="text-base sm:text-lg font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                              {pickText(suite.name, lang)}
                            </h3>
                            <input
                              type="text"
                              value={lang === 'fa' ? current.subtitleFa ?? suite.subtitle.fa : current.subtitleEn ?? suite.subtitle.en}
                              onChange={(e) =>
                                updateRoomPrice(
                                  suite.id,
                                  lang === 'fa' ? { subtitleFa: e.target.value } : { subtitleEn: e.target.value }
                                )
                              }
                              className="w-full px-2.5 py-1 rounded-lg border text-xs outline-none focus:border-[var(--accent-gold)]"
                              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                            />
                            <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              <span>{lang === 'fa' ? 'حداکثر ظرفیت:' : 'Max guests:'}</span>
                              <input
                                type="number"
                                min={1}
                                max={10}
                                value={current.maxGuests ?? suite.maxGuests}
                                onChange={(e) =>
                                  updateRoomPrice(suite.id, { maxGuests: Math.max(1, Number(e.target.value) || 1) })
                                }
                                className="w-14 px-2 py-0.5 rounded border text-center font-mono-tech"
                                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="lg:col-span-3 space-y-1.5">
                          <label className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                            {lang === 'fa' ? 'قیمت هر شب (تومان)' : 'Nightly Rate (Toman)'}
                          </label>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Decrease rate"
                              onClick={() => updateRoomPrice(suite.id, { nightlyRate: Math.max(0, current.nightlyRate - 500000) })}
                              className="min-w-[38px] min-h-[42px] rounded-xl border flex items-center justify-center cursor-pointer"
                              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              step={100000}
                              min={0}
                              dir="ltr"
                              value={current.nightlyRate}
                              onChange={(e) =>
                                updateRoomPrice(suite.id, { nightlyRate: Math.max(0, Number(e.target.value) || 0) })
                              }
                              className="w-full min-h-[42px] px-3 rounded-xl border text-xs sm:text-sm font-mono-tech text-center outline-none focus:border-[var(--accent-gold)]"
                              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                            />
                            <button
                              type="button"
                              aria-label="Increase rate"
                              onClick={() => updateRoomPrice(suite.id, { nightlyRate: current.nightlyRate + 500000 })}
                              className="min-w-[38px] min-h-[42px] rounded-xl border flex items-center justify-center cursor-pointer"
                              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="text-xs font-bold" style={{ color: 'var(--accent-gold)' }}>
                            {formatToman(current.nightlyRate, lang)}
                          </div>
                        </div>

                        <div className="lg:col-span-3 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                              {lang === 'fa' ? 'نفر اضافه (تومان)' : 'Extra Guest (Toman)'}
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                updateRoomPrice(suite.id, {
                                  extraGuestRate: current.extraGuestRate === null ? 1500000 : null,
                                })
                              }
                              className="text-[11px] font-semibold underline cursor-pointer"
                              style={{ color: 'var(--accent-turquoise)' }}
                            >
                              {current.extraGuestRate === null
                                ? lang === 'fa'
                                  ? 'فعال‌کردن نفر اضافه'
                                  : 'Enable extra'
                                : lang === 'fa'
                                  ? 'بدون نفر اضافه'
                                  : 'Disable extra'}
                            </button>
                          </div>

                          {current.extraGuestRate !== null ? (
                            <>
                              <input
                                type="number"
                                step={100000}
                                min={0}
                                dir="ltr"
                                value={current.extraGuestRate}
                                onChange={(e) =>
                                  updateRoomPrice(suite.id, { extraGuestRate: Math.max(0, Number(e.target.value) || 0) })
                                }
                                className="w-full min-h-[42px] px-3 rounded-xl border text-xs sm:text-sm font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                              />
                              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                {formatToman(current.extraGuestRate, lang)}
                              </div>
                            </>
                          ) : (
                            <div
                              className="min-h-[42px] flex items-center px-3 rounded-xl border text-xs"
                              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                            >
                              {lang === 'fa' ? 'اقامت تک‌ظرفیته (بدون نفر اضافه)' : 'No extra guest option'}
                            </div>
                          )}
                        </div>

                        <div className="lg:col-span-2 flex lg:justify-end">
                          <button
                            type="button"
                            onClick={() => updateRoomPrice(suite.id, { available: !current.available })}
                            className="w-full lg:w-auto min-h-[44px] px-4 py-2 rounded-2xl border text-xs font-bold cursor-pointer transition-colors"
                            style={
                              current.available
                                ? {
                                    backgroundColor: 'var(--accent-turquoise-soft)',
                                    borderColor: 'var(--accent-turquoise)',
                                    color: 'var(--accent-turquoise)',
                                  }
                                : {
                                    backgroundColor: 'rgba(138, 47, 41, 0.14)',
                                    borderColor: 'var(--accent-crimson)',
                                    color: 'var(--accent-crimson)',
                                  }
                            }
                          >
                            {current.available
                              ? lang === 'fa'
                                ? 'آماده میزبانی'
                                : 'Available'
                              : lang === 'fa'
                                ? 'تکمیل ظرفیت'
                                : 'Reserved'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SUB-PAGE 3: CAFÉ MENU & REAL FILE UPLOAD */}
            {activeTab === 'cafe' && (
              <div className="space-y-4">
                <div
                  className="p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={cafeSearch}
                      onChange={(e) => setCafeSearch(e.target.value)}
                      placeholder={lang === 'fa' ? 'جستجو در منوی کافه...' : 'Search café items...'}
                      className="w-full min-h-[42px] ps-9 pe-3 rounded-xl border text-xs sm:text-sm outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {UI_COPY.cafe.categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCafeCat(cat.id)}
                        className="min-h-[38px] px-3 rounded-full border text-xs font-semibold cursor-pointer"
                        style={
                          cafeCat === cat.id
                            ? { backgroundColor: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', color: '#fff' }
                            : { backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
                        }
                      >
                        {pickText(cat.label, lang)}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => void resetCafeOverrides()}
                      className="min-h-[38px] px-3.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-gold)' }}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{lang === 'fa' ? 'بازنشانی کافه' : 'Reset'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-3">
                  {filteredCafe.map((item) => {
                    const ov = cafeOverrides[item.id] || {
                      image: item.image,
                      price: null,
                      available: true,
                    };
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl border grid md:grid-cols-12 gap-3.5 items-center"
                        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="md:col-span-4 flex items-center gap-3 min-w-0">
                          <div
                            className="w-16 h-16 rounded-xl overflow-hidden border shrink-0 flex items-center justify-center"
                            style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                          >
                            {ov.image ? (
                              <img src={ov.image} alt={pickText(item.name, lang)} className="w-full h-full object-cover" />
                            ) : (
                              <Coffee className="w-5 h-5 text-[var(--accent-gold)] opacity-70" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                              {pickText(item.name, lang)}
                            </div>
                            <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                              {pickText(item.description, lang)}
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-5 flex flex-wrap items-center gap-2">
                          <label
                            className="min-h-[40px] px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--accent-gold-soft)]"
                            style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-strong)', color: 'var(--accent-gold)' }}
                          >
                            <ImagePlus className="w-3.5 h-3.5" />
                            <span>{lang === 'fa' ? 'آپلود عکس روی سرور' : 'Upload Photo'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) void uploadCafePhoto(item.id, file);
                              }}
                            />
                          </label>
                          {ov.image && (
                            <button
                              type="button"
                              onClick={() => updateCafeItem(item.id, { image: undefined })}
                              className="min-h-[40px] px-3 rounded-xl border text-xs inline-flex items-center gap-1 cursor-pointer"
                              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--accent-crimson)' }}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{lang === 'fa' ? 'حذف' : 'Remove'}</span>
                            </button>
                          )}
                        </div>

                        <div className="md:col-span-3 flex items-center gap-2">
                          <input
                            type="number"
                            step={5000}
                            min={0}
                            dir="ltr"
                            placeholder={lang === 'fa' ? 'قیمت (اختیاری)' : 'Price (opt)'}
                            value={ov.price ?? ''}
                            onChange={(e) => {
                              const raw = e.target.value;
                              updateCafeItem(item.id, { price: raw === '' ? null : Math.max(0, Number(raw) || 0) });
                            }}
                            className="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border text-xs font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                            style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                          />
                          <button
                            type="button"
                            onClick={() => updateCafeItem(item.id, { available: !ov.available })}
                            className="shrink-0 min-h-[40px] px-3 rounded-xl border text-xs font-semibold cursor-pointer"
                            style={
                              ov.available
                                ? { backgroundColor: 'var(--accent-turquoise-soft)', borderColor: 'var(--accent-turquoise)', color: 'var(--accent-turquoise)' }
                                : { backgroundColor: 'rgba(138, 47, 41, 0.14)', borderColor: 'var(--accent-crimson)', color: 'var(--accent-crimson)' }
                            }
                          >
                            {ov.available ? (lang === 'fa' ? 'فعال' : 'Active') : lang === 'fa' ? 'مخفی' : 'Hidden'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SUB-PAGE 4: HOURS, CONTACT & LIVE GPS MAP CONFIG */}
            {activeTab === 'settings' && (
              <div className="p-5 sm:p-7 rounded-3xl border space-y-6" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)' }}>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {lang === 'fa' ? 'ساعات بازدید، تلفن‌ها و مختصات واقعی نقشه' : 'Visiting Hours, Phones & Map Coordinates'}
                    </h2>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {lang === 'fa'
                        ? 'تغییرات در دیتابیس ذخیره شده و مستقیماً در نشان، بلد و گوگل مپس اعمال می‌شوند'
                        : 'Saved to SQLite and immediately applied to Neshan, Balad, Google Maps & embedded map'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void resetSiteSettings()}
                    className="min-h-[40px] px-4 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-gold)' }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'fa' ? 'بازنشانی پیش‌فرض' : 'Reset Defaults'}</span>
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      {lang === 'fa' ? 'ساعت بازدید خانه و هتل (فارسی)' : 'Hotel Visiting Hours (FA)'}
                    </span>
                    <input
                      type="text"
                      value={siteSettings.hotelHoursFa}
                      onChange={(e) => updateSiteSettings({ hotelHoursFa: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      {lang === 'fa' ? 'ساعت کافه حیاط (فارسی)' : 'Café Hours (FA)'}
                    </span>
                    <input
                      type="text"
                      value={siteSettings.cafeHoursFa}
                      onChange={(e) => updateSiteSettings({ cafeHoursFa: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      {lang === 'fa' ? 'تلفن ثابت' : 'Landline Phone'}
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteSettings.phoneLandline}
                      onChange={(e) => updateSiteSettings({ phoneLandline: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      {lang === 'fa' ? 'شماره موبایل هماهنگی' : 'Mobile Phone'}
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      value={siteSettings.phoneMobile}
                      onChange={(e) => updateSiteSettings({ phoneMobile: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </label>

                  <label className="block space-y-1.5 sm:col-span-2">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      {lang === 'fa' ? 'آدرس کامل عمارت (فارسی)' : 'Full Address (FA)'}
                    </span>
                    <input
                      type="text"
                      value={siteSettings.addressFa}
                      onChange={(e) => updateSiteSettings({ addressFa: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Latitude (عرض جغرافیایی)
                    </span>
                    <input
                      type="number"
                      step={0.0001}
                      dir="ltr"
                      value={siteSettings.latitude}
                      onChange={(e) => {
                        const v = parseFloat(e.target.value);
                        if (!Number.isNaN(v)) updateSiteSettings({ latitude: v });
                      }}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Longitude (طول جغرافیایی)
                    </span>
                    <input
                      type="number"
                      step={0.0001}
                      dir="ltr"
                      value={siteSettings.longitude}
                      onChange={(e) => {
                        const v = parseFloat(e.target.value);
                        if (!Number.isNaN(v)) updateSiteSettings({ longitude: v });
                      }}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border text-sm font-mono-tech outline-none focus:border-[var(--accent-gold)]"
                      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  </label>
                </div>

                <div className="p-4 rounded-2xl border space-y-3" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-turquoise)' }}>
                    <MapPin className="w-4 h-4" />
                    <span>{lang === 'fa' ? 'تست مستقیم لینک‌های مسیریابی:' : 'Test Generated Navigation Links:'}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a href={mapLinks.neshan} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full text-xs font-bold text-white" style={{ backgroundColor: 'var(--accent-turquoise)' }}>
                      {lang === 'fa' ? 'تست نشان (nshn.ir)' : 'Test Neshan'}
                    </a>
                    <a href={mapLinks.balad} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full text-xs font-bold text-white" style={{ backgroundColor: 'var(--accent-gold)' }}>
                      {lang === 'fa' ? 'تست بلد (balad.ir)' : 'Test Balad'}
                    </a>
                    <a href={mapLinks.googleDirections} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full text-xs font-bold border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}>
                      {lang === 'fa' ? 'تست گوگل مپس' : 'Test Google Maps'}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
