import { SubTagMap, WordItem } from '../types/game';

export interface SyncedWordbankState {
  words: WordItem[];
  subTags: SubTagMap;
  updatedAt: number;
}

export interface CloudSyncFetchResult {
  state: SyncedWordbankState | null;
  hasPin: boolean;
  kvConfigured: boolean;
}

export interface CloudSyncSaveResult {
  ok: boolean;
  reason?: 'invalid_pin' | 'pin_required' | 'kv_not_configured' | 'network_error';
}

const LOCAL_CACHE_KEY = 'bricktalk_wordbank_cache_v1';
const LOCAL_PIN_KEY = 'bricktalk_parent_pin_v1';

export function getSavedPin(): string {
  try {
    return localStorage.getItem(LOCAL_PIN_KEY) || '';
  } catch {
    return '';
  }
}

export function setSavedPin(pin: string) {
  try {
    if (pin) localStorage.setItem(LOCAL_PIN_KEY, pin);
    else localStorage.removeItem(LOCAL_PIN_KEY);
  } catch {
    /* ignore */
  }
}

export function loadLocalCache(): SyncedWordbankState | null {
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SyncedWordbankState;
    if (Array.isArray(parsed.words) && parsed.subTags) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function saveLocalCache(state: SyncedWordbankState) {
  try {
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export async function fetchCloudState(): Promise<CloudSyncFetchResult> {
  try {
    const res = await fetch('/api/sync', { method: 'GET', cache: 'no-store' });
    if (!res.ok) return { state: null, hasPin: false, kvConfigured: false };
    return (await res.json()) as CloudSyncFetchResult;
  } catch {
    return { state: null, hasPin: false, kvConfigured: false };
  }
}

export async function saveCloudState(
  state: SyncedWordbankState,
  pin: string
): Promise<CloudSyncSaveResult> {
  saveLocalCache(state);
  try {
    const res = await fetch('/api/sync', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Pin': pin,
      },
      body: JSON.stringify(state),
    });
    if (res.ok) return { ok: true };
    if (res.status === 401) return { ok: false, reason: 'pin_required' };
    if (res.status === 403) return { ok: false, reason: 'invalid_pin' };
    if (res.status === 501) return { ok: false, reason: 'kv_not_configured' };
    return { ok: false, reason: 'network_error' };
  } catch {
    return { ok: false, reason: 'network_error' };
  }
}
