#!/usr/bin/env node
/**
 * Official Meta Threads Graph API Daily Publisher for Marc & Pompompurin (@1130marc)
 * Runs automatically via GitHub Actions every night at 20:00 Asia/Taipei (12:00 UTC)
 * even while the owner's computer is turned off.
 *
 * Usage:
 *   node threads-automation/publish-daily.mjs --dry-run
 *   THREADS_USER_ID=... THREADS_ACCESS_TOKEN=... node threads-automation/publish-daily.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QUEUE_PATH = path.join(__dirname, 'queue.json');
const HISTORY_PATH = path.join(__dirname, 'history.json');
const GRAPH_BASE = 'https://graph.threads.net/v1.0';

const isDryRun = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function readJson(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function threadsApiPost(endpoint, params) {
  const url = `${GRAPH_BASE}${endpoint}`;
  const body = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') {
      body.set(k, String(v));
    }
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    const errMsg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(`Threads API error on ${endpoint}: ${errMsg}`);
  }
  return data;
}

async function waitForContainerReady(containerId, accessToken) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    await sleep(3000);
    const url = `${GRAPH_BASE}/${containerId}?fields=status,error_message&access_token=${encodeURIComponent(accessToken)}`;
    const res = await fetch(url);
    const data = await res.json().catch(() => ({}));
    if (data.status === 'FINISHED' || !data.status) {
      return;
    }
    if (data.status === 'ERROR') {
      throw new Error(`Threads media processing failed: ${data.error_message || 'unknown error'}`);
    }
    console.log(`Waiting for Threads media container (${attempt}/6): status=${data.status}`);
  }
}

async function main() {
  const queue = await readJson(QUEUE_PATH, null);
  if (!queue || !Array.isArray(queue.posts) || queue.posts.length === 0) {
    throw new Error('threads-automation/queue.json is empty or missing posts.');
  }

  // Pick the next unpublished post; if all have been published, gracefully start a new cycle
  let nextPost = queue.posts.find((p) => !p.publishedAt);
  if (!nextPost) {
    console.log('All queued posts completed a full cycle — resetting cycle cleanly for rotation.');
    for (const p of queue.posts) {
      p.publishedAt = null;
    }
    nextPost = queue.posts[0];
  }

  const baseUrl = (queue.siteBaseUrl || 'https://marc60809-creator.github.io').replace(/\/$/, '');
  const imageUrl = nextPost.imagePath
    ? `${baseUrl}/${nextPost.imagePath.replace(/^\//, '')}`
    : null;

  console.log('====================================================');
  console.log(`Target Account : ${queue.accountHandle || '@1130marc'}`);
  console.log(`Selected Post  : ${nextPost.id} (${nextPost.theme})`);
  console.log(`Image URL      : ${imageUrl || '(text-only)'}`);
  console.log(`Mode           : ${isDryRun ? 'DRY RUN (no API call)' : 'LIVE PUBLISH'}`);
  console.log('----------------------------------------------------');
  console.log(nextPost.text);
  if (nextPost.replySeed) {
    console.log('----------------------------------------------------');
    console.log('Auto First Reply:', nextPost.replySeed);
  }
  console.log('====================================================');

  if (isDryRun) {
    console.log('Dry-run succeeded! Ready for scheduled 20:00 Asia/Taipei publishing.');
    return;
  }

  const userId = (process.env.THREADS_USER_ID || '').trim();
  const accessToken = (process.env.THREADS_ACCESS_TOKEN || '').trim();

  if (!userId || !accessToken) {
    console.log(
      'Notice: THREADS_USER_ID or THREADS_ACCESS_TOKEN is not configured yet in GitHub Secrets.\n' +
        'Skipping live publish safely. Follow threads-automation/SETUP-THREADS-API.md to connect your Meta Threads token.'
    );
    return;
  }

  // Step 1: Create Threads container (IMAGE or TEXT)
  const createPayload = {
    media_type: imageUrl ? 'IMAGE' : 'TEXT',
    text: nextPost.text,
    access_token: accessToken,
  };
  if (imageUrl) {
    createPayload.image_url = imageUrl;
    if (nextPost.altText) createPayload.alt_text = nextPost.altText;
  }

  const container = await threadsApiPost(`/${userId}/threads`, createPayload);
  console.log('Created Threads media container:', container.id);

  // Wait for Meta to fetch and process the image before publishing
  if (imageUrl) {
    await waitForContainerReady(container.id, accessToken);
  } else {
    await sleep(2000);
  }

  // Step 2: Publish the container
  const published = await threadsApiPost(`/${userId}/threads_publish`, {
    creation_id: container.id,
    access_token: accessToken,
  });
  console.log('Published Threads post successfully! ID:', published.id);

  // Step 3: Optionally post warm self-reply with the website link (boosts organic reach!)
  let replyId = null;
  if (nextPost.replySeed) {
    try {
      await sleep(3000);
      const replyContainer = await threadsApiPost(`/${userId}/threads`, {
        media_type: 'TEXT',
        text: nextPost.replySeed,
        reply_to_id: published.id,
        access_token: accessToken,
      });
      await sleep(2000);
      const replyPub = await threadsApiPost(`/${userId}/threads_publish`, {
        creation_id: replyContainer.id,
        access_token: accessToken,
      });
      replyId = replyPub.id;
      console.log('Published follow-up website link reply! ID:', replyId);
    } catch (replyErr) {
      console.warn('Main post succeeded, but follow-up reply failed:', replyErr.message);
    }
  }

  // Step 4: Mark post as published and append to history.json
  const nowIso = new Date().toISOString();
  nextPost.publishedAt = nowIso;
  await fs.writeFile(QUEUE_PATH, `${JSON.stringify(queue, null, 2)}\n`, 'utf8');

  const history = await readJson(HISTORY_PATH, { published: [] });
  history.published.unshift({
    postId: nextPost.id,
    theme: nextPost.theme,
    threadsId: published.id,
    replyId,
    publishedAt: nowIso,
  });
  history.published = history.published.slice(0, 120);
  await fs.writeFile(HISTORY_PATH, `${JSON.stringify(history, null, 2)}\n`, 'utf8');
  console.log('Updated queue.json and history.json cleanly.');
}

main().catch((err) => {
  console.error('Publish failed:', err);
  process.exit(1);
});
