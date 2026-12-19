import type { UserProgress } from '../types';
import { validateImportedProgress } from './storage';

const SYNC_CODE_KEY = 'cusat_prep_2027_sync_code';

export function isCloudSyncConfigured(): boolean {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  return Boolean(url && key);
}

export function getSavedSyncCode(): string {
  try {
    return localStorage.getItem(SYNC_CODE_KEY) || '';
  } catch {
    return '';
  }
}

export function saveSyncCode(code: string): void {
  try {
    const clean = code.trim().toLowerCase();
    if (clean) {
      localStorage.setItem(SYNC_CODE_KEY, clean);
    } else {
      localStorage.removeItem(SYNC_CODE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function getHeaders(): Record<string, string> {
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
  const headers: Record<string, string> = {
    apikey: key,
    'Content-Type': 'application/json',
  };
  // New sb_publishable_ keys use apikey only; legacy JWT anon keys also use Bearer
  if (!key.startsWith('sb_publishable_')) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

export async function pullProgressFromCloud(
  syncCode: string
): Promise<{ ok: boolean; data: UserProgress | null; error?: string }> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  if (!url || !isCloudSyncConfigured()) {
    return { ok: false, data: null, error: 'Cloud sync is not configured yet.' };
  }

  const clean = syncCode.trim().toLowerCase();
  if (!clean) return { ok: false, data: null, error: 'Please enter a Sync Code.' };

  try {
    const res = await fetch(
      `${url.replace(/\/$/, '')}/rest/v1/study_progress?sync_code=eq.${encodeURIComponent(clean)}&select=data`,
      { headers: getHeaders() }
    );
    if (!res.ok) {
      return { ok: false, data: null, error: `Sync failed (${res.status}).` };
    }
    const rows = (await res.json()) as { data: unknown }[];
    if (!rows || rows.length === 0) {
      return { ok: true, data: null };
    }
    const valid = validateImportedProgress(rows[0].data);
    return { ok: true, data: valid };
  } catch {
    return { ok: false, data: null, error: 'Network error while syncing.' };
  }
}

export async function pushProgressToCloud(
  syncCode: string,
  progress: UserProgress
): Promise<{ ok: boolean; error?: string }> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  if (!url || !isCloudSyncConfigured()) {
    return { ok: false, error: 'Cloud sync is not configured yet.' };
  }

  const clean = syncCode.trim().toLowerCase();
  if (!clean) return { ok: false, error: 'Please enter a Sync Code.' };

  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/study_progress`, {
      method: 'POST',
      headers: {
        ...getHeaders(),
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        sync_code: clean,
        data: progress,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      return { ok: false, error: `Save failed (${res.status}).` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error while saving.' };
  }
}
