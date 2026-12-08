#!/usr/bin/env node
/**
 * Refreshes a Meta Threads Long-Lived Access Token (valid for 60 days).
 * Usage:
 *   THREADS_ACCESS_TOKEN=... node threads-automation/refresh-token.mjs
 */

const token = (process.env.THREADS_ACCESS_TOKEN || '').trim();
if (!token) {
  console.error('Missing THREADS_ACCESS_TOKEN environment variable.');
  process.exit(1);
}

const url =
  `https://graph.threads.net/refresh_access_token` +
  `?grant_type=th_refresh_token&access_token=${encodeURIComponent(token)}`;

const res = await fetch(url);
const data = await res.json().catch(() => ({}));

if (!res.ok || data.error) {
  console.error('Token refresh failed:', data?.error?.message || `HTTP ${res.status}`);
  process.exit(1);
}

const days = data.expires_in ? Math.round(data.expires_in / 86400) : 60;
console.log(`Token refreshed successfully! Valid for ~${days} days.`);
console.log('Update your GitHub Secret THREADS_ACCESS_TOKEN with the new token printed below:');
console.log(data.access_token);
