import type {
  AdminRole,
  CafeItemOverride,
  RoomPricingOverride,
  SiteSettingsOverride,
  SuperAdminStatus,
} from '../types';

export interface BootstrapResponse {
  rooms: Record<string, RoomPricingOverride>;
  cafeItems: Record<string, CafeItemOverride>;
  siteSettings: SiteSettingsOverride;
}

const API_BASE = ((import.meta.env.VITE_API_BASE_URL as string | undefined) || '').replace(/\/+$/, '');

async function requestJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const targetUrl = url.startsWith('/') ? `${API_BASE}${url}` : url;
  const res = await fetch(targetUrl, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`) as Error & {
      status?: number;
      code?: string;
    };
    err.status = res.status;
    err.code = data?.code;
    throw err;
  }
  return data as T;
}

export function fetchPublicBootstrap(): Promise<BootstrapResponse> {
  return requestJson<BootstrapResponse>('/api/public/bootstrap');
}

export function adminLogin(
  passcode: string
): Promise<{ token: string; role: AdminRole; expiresAt: string }> {
  return requestJson('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  });
}

export function adminVerify(token: string): Promise<{ valid: boolean; role: AdminRole | null }> {
  return requestJson('/api/admin/verify', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function adminLogout(token: string): Promise<{ ok: boolean }> {
  return requestJson('/api/admin/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function saveRoomPricingApi(
  token: string,
  roomId: string,
  update: Partial<RoomPricingOverride>
): Promise<{ id: string; room: RoomPricingOverride }> {
  return requestJson(`/api/admin/rooms/${encodeURIComponent(roomId)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(update),
  });
}

export function resetRoomsApi(token: string): Promise<{ rooms: Record<string, RoomPricingOverride> }> {
  return requestJson('/api/admin/rooms/reset', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function saveCafeItemApi(
  token: string,
  itemId: string,
  update: Partial<CafeItemOverride>
): Promise<{ id: string; cafeItem: CafeItemOverride }> {
  return requestJson(`/api/admin/cafe/${encodeURIComponent(itemId)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(update),
  });
}

export function uploadCafePhotoApi(
  token: string,
  itemId: string,
  file: File
): Promise<{ id: string; image: string }> {
  const form = new FormData();
  form.append('photo', file);
  return requestJson(`/api/admin/cafe/${encodeURIComponent(itemId)}/photo`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });
}

export function resetCafeApi(token: string): Promise<{ cafeItems: Record<string, CafeItemOverride> }> {
  return requestJson('/api/admin/cafe/reset', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function saveSettingsApi(
  token: string,
  update: Partial<SiteSettingsOverride>
): Promise<{ siteSettings: SiteSettingsOverride }> {
  return requestJson('/api/admin/settings', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(update),
  });
}

export function resetSettingsApi(token: string): Promise<{ siteSettings: SiteSettingsOverride }> {
  return requestJson('/api/admin/settings/reset', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ==================== SUPER ADMIN ONLY API ====================
export function fetchSuperStatusApi(token: string): Promise<SuperAdminStatus> {
  return requestJson('/api/super/status', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function updateAdminPasscodeApi(token: string, newPasscode: string): Promise<{ ok: boolean }> {
  return requestJson('/api/super/admin-passcode', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ newPasscode }),
  });
}

export function updateAdminAccessApi(token: string, enabled: boolean): Promise<SuperAdminStatus> {
  return requestJson('/api/super/admin-access', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ enabled }),
  });
}

export function kickAllAdminsApi(
  token: string
): Promise<SuperAdminStatus & { kickedCount: number }> {
  return requestJson('/api/super/admins/kick', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function updateSiteStatusApi(
  token: string,
  payload: { siteClosed?: boolean; siteClosedMessageFa?: string; siteClosedMessageEn?: string }
): Promise<SuperAdminStatus & { siteSettings: SiteSettingsOverride }> {
  return requestJson('/api/super/site-status', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}
