/**
 * Strava API client — OAuth token exchange, token refresh, activity fetch.
 * All calls hit https://www.strava.com/api/v3 or /oauth.
 */

import { type StravaTokens, readTokens, writeTokens } from './tokenStore';

const OAUTH_BASE = 'https://www.strava.com/oauth';
const API_BASE = 'https://www.strava.com/api/v3';

function creds() {
  const client_id = process.env.STRAVA_CLIENT_ID;
  const client_secret = process.env.STRAVA_CLIENT_SECRET;
  if (!client_id || !client_secret) {
    throw new Error('missing STRAVA_CLIENT_ID / STRAVA_CLIENT_SECRET');
  }
  return { client_id, client_secret };
}

/** Exchange the OAuth `code` from the callback for initial tokens. */
export async function exchangeCode(code: string): Promise<StravaTokens> {
  const { client_id, client_secret } = creds();
  const res = await fetch(`${OAUTH_BASE}/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id,
      client_secret,
      code,
      grant_type: 'authorization_code',
    }),
  });
  if (!res.ok) {
    throw new Error(`strava token exchange failed: ${res.status} ${await res.text()}`);
  }
  const data = (await res.json()) as {
    access_token: string;
    refresh_token: string;
    expires_at: number;
    athlete: { id: number };
  };
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: data.expires_at,
    athlete_id: data.athlete.id,
  };
}

/** Refresh an expired access token. Writes the new pair back to the store. */
async function refreshTokens(current: StravaTokens): Promise<StravaTokens> {
  const { client_id, client_secret } = creds();
  const res = await fetch(`${OAUTH_BASE}/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id,
      client_secret,
      refresh_token: current.refresh_token,
      grant_type: 'refresh_token',
    }),
  });
  if (!res.ok) {
    throw new Error(`strava refresh failed: ${res.status} ${await res.text()}`);
  }
  const data = (await res.json()) as {
    access_token: string;
    refresh_token: string;
    expires_at: number;
  };
  const next: StravaTokens = {
    access_token: data.access_token,
    refresh_token: data.refresh_token, // may be same as before, may rotate
    expires_at: data.expires_at,
    athlete_id: current.athlete_id,
  };
  await writeTokens(next);
  return next;
}

// Runs and lifetime totals refresh side by side; one token refresh serves both,
// so two never race on a rotating refresh token.
let refreshing: Promise<StravaTokens> | null = null;

/** Get a valid access token; refresh if the current one is expired. */
async function getAccessToken(): Promise<string> {
  const tokens = await readTokens();
  if (!tokens) throw new Error('strava not connected — visit /api/strava/connect');
  const now = Math.floor(Date.now() / 1000);
  // Refresh with a 60s safety window.
  if (tokens.expires_at - now < 60) {
    refreshing ??= refreshTokens(tokens).finally(() => {
      refreshing = null;
    });
    return (await refreshing).access_token;
  }
  return tokens.access_token;
}

export type StravaActivity = {
  id: number;
  name: string;
  distance: number; // meters
  moving_time: number; // seconds
  type: string;
  start_date: string; // ISO
  map: { summary_polyline: string | null };
  // Strava emits 'everyone' | 'followers_only' | 'only_me' on newer
  // activities. Older ones may omit the field entirely — default to
  // 'everyone' so we don't silently hide a legit public activity.
  visibility?: 'everyone' | 'followers_only' | 'only_me';
  sport_type?: string;
  start_date_local?: string; // athlete-local wall time, ISO with a Z
  trainer?: boolean;
};

/**
 * Every activity started after `after` (unix seconds), oldest pages last.
 * Used by the training status page; capped at 600 activities.
 */
export async function fetchActivitiesSince(after: number): Promise<StravaActivity[]> {
  const token = await getAccessToken();
  const out: StravaActivity[] = [];
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(
      `${API_BASE}/athlete/activities?after=${after}&per_page=200&page=${page}`,
      { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' },
    );
    if (!res.ok) {
      throw new Error(`strava activities fetch failed: ${res.status} ${await res.text()}`);
    }
    const batch = (await res.json()) as StravaActivity[];
    out.push(...batch);
    if (batch.length < 200) break;
  }
  return out;
}

/** Lifetime run totals from Randy's Strava profile (every activity he has made public). */
export async function fetchRunTotals(): Promise<{
  count: number;
  distance: number; // meters
  moving_time: number; // seconds
  elevation_gain: number; // meters
}> {
  const token = await getAccessToken();
  const tokens = await readTokens();
  const res = await fetch(`${API_BASE}/athletes/${tokens?.athlete_id}/stats`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`strava stats fetch failed: ${res.status} ${await res.text()}`);
  }
  return ((await res.json()) as { all_run_totals: Awaited<ReturnType<typeof fetchRunTotals>> })
    .all_run_totals;
}
