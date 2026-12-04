import { useEffect, useState } from 'react';

const assetCache = new Map<string, string | null>();
const pendingChecks = new Map<string, Promise<string | null>>();

function probeImage(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

async function resolveCustomAsset(wordId: string): Promise<string | null> {
  if (assetCache.has(wordId)) {
    return assetCache.get(wordId) ?? null;
  }

  const existing = pendingChecks.get(wordId);
  if (existing) return existing;

  const task = (async () => {
    const candidates = [
      `/assets/doodles/${wordId}.png`,
      `/assets/doodles/${wordId}.webp`,
    ];

    for (const url of candidates) {
      const ok = await probeImage(url);
      if (ok) {
        assetCache.set(wordId, url);
        pendingChecks.delete(wordId);
        return url;
      }
    }

    assetCache.set(wordId, null);
    pendingChecks.delete(wordId);
    return null;
  })();

  pendingChecks.set(wordId, task);
  return task;
}

/**
 * Checks whether a custom Google Flow asset exists in `public/assets/doodles/<id>.(png|webp)`.
 * Caches both hits and misses in memory so each word ID is probed at most once.
 */
export function useCustomDoodleAsset(wordId?: string): string | null {
  const [src, setSrc] = useState<string | null>(() =>
    wordId && assetCache.has(wordId) ? assetCache.get(wordId) ?? null : null
  );

  useEffect(() => {
    if (!wordId) {
      setSrc(null);
      return;
    }

    if (assetCache.has(wordId)) {
      setSrc(assetCache.get(wordId) ?? null);
      return;
    }

    let cancelled = false;
    resolveCustomAsset(wordId).then((url) => {
      if (!cancelled) {
        setSrc(url);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [wordId]);

  return src;
}
