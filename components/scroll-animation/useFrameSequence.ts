'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type FrameRecord = {
  image: HTMLImageElement;
  lastUsed: number;
};

type SequenceState = {
  framePaths: string[];
  readyCount: number;
  isReady: boolean;
  error: string | null;
};

type CachedFrameMatch = {
  index: number;
  image: HTMLImageElement;
};

const DESKTOP_CACHE_LIMIT = 32;
const MOBILE_CACHE_LIMIT = 16;
const DESKTOP_FORWARD_PRELOAD = 18;
const DESKTOP_REVERSE_PRELOAD = 5;
const MOBILE_FORWARD_PRELOAD = 8;
const MOBILE_REVERSE_PRELOAD = 3;

export function useFrameSequence() {
  const cacheRef = useRef<Map<number, FrameRecord>>(new Map());
  const pendingRef = useRef<Map<number, Promise<HTMLImageElement>>>(new Map());
  const framePathsRef = useRef<string[]>([]);
  const loadedIndexesRef = useRef<Set<number>>(new Set());
  const [state, setState] = useState<SequenceState>({
    framePaths: [],
    readyCount: 0,
    isReady: false,
    error: null,
  });

  useEffect(() => {
    framePathsRef.current = state.framePaths;
  }, [state.framePaths]);

  useEffect(() => {
    let cancelled = false;
    const pendingFrames = pendingRef.current;
    const cachedFrames = cacheRef.current;
    const loadedIndexes = loadedIndexesRef.current;

    async function discoverFrames() {
      try {
        const response = await fetch('/api/frames', { cache: 'force-cache' });
        if (!response.ok) throw new Error(`Frame manifest request failed: ${response.status}`);
        const data = (await response.json()) as { frames?: string[] };
        const frames = Array.isArray(data.frames) ? data.frames : [];
        if (!frames.length) throw new Error('No frames were discovered in public/frames_30fps.');
        if (!cancelled) {
          framePathsRef.current = frames;
          setState((current) => ({ ...current, framePaths: frames }));
        }
      } catch (error) {
        if (!cancelled) {
          setState((current) => ({
            ...current,
            error: error instanceof Error ? error.message : 'Unable to load frame sequence.',
          }));
        }
      }
    }

    discoverFrames();
    return () => {
      cancelled = true;
      pendingFrames.clear();
      cachedFrames.clear();
      loadedIndexes.clear();
    };
  }, []);

  const loadFrame = useCallback((index: number) => {
    const framePaths = framePathsRef.current;
    if (index < 0 || index >= framePaths.length) return Promise.reject(new Error('Frame index out of range'));

    const cached = cacheRef.current.get(index);
    if (cached) {
      cached.lastUsed = performance.now();
      return Promise.resolve(cached.image);
    }

    const pending = pendingRef.current.get(index);
    if (pending) return pending;

    const promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        pendingRef.current.delete(index);
        cacheRef.current.set(index, { image, lastUsed: performance.now() });
        loadedIndexesRef.current.add(index);
        setState((current) => ({
          ...current,
          readyCount: loadedIndexesRef.current.size,
          isReady: true,
        }));
        resolve(image);
      };
      image.onerror = () => {
        pendingRef.current.delete(index);
        reject(new Error(`Failed to load ${framePaths[index]}`));
      };
      image.src = framePaths[index];
    });

    pendingRef.current.set(index, promise);
    return promise;
  }, []);

  const pruneCache = useCallback((centerIndex: number) => {
    const limit = typeof window !== 'undefined' && window.innerWidth < 768 ? MOBILE_CACHE_LIMIT : DESKTOP_CACHE_LIMIT;
    if (cacheRef.current.size <= limit) return;

    const sorted = [...cacheRef.current.entries()].sort((a, b) => {
      const distanceA = Math.abs(a[0] - centerIndex);
      const distanceB = Math.abs(b[0] - centerIndex);
      if (distanceA !== distanceB) return distanceB - distanceA;
      return a[1].lastUsed - b[1].lastUsed;
    });

    while (cacheRef.current.size > limit && sorted.length) {
      const [index] = sorted.shift()!;
      cacheRef.current.delete(index);
    }
  }, []);

  const preloadAround = useCallback(
    (centerIndex: number, direction: 1 | -1) => {
      const framePaths = framePathsRef.current;
      if (!framePaths.length) return;

      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      const forwardWindow = isMobile ? MOBILE_FORWARD_PRELOAD : DESKTOP_FORWARD_PRELOAD;
      const reverseWindow = isMobile ? MOBILE_REVERSE_PRELOAD : DESKTOP_REVERSE_PRELOAD;
      const offsets: number[] = [];

      for (let i = 0; i <= forwardWindow; i += 1) offsets.push(direction === 1 ? i : -i);
      for (let i = 1; i <= reverseWindow; i += 1) offsets.push(direction === 1 ? -i : i);

      offsets.forEach((offset) => {
        const index = centerIndex + offset;
        if (index >= 0 && index < framePaths.length) loadFrame(index).catch(() => undefined);
      });
      pruneCache(centerIndex);
    },
    [loadFrame, pruneCache],
  );

  const getCachedFrame = useCallback((index: number) => {
    const cached = cacheRef.current.get(index);
    if (!cached) return null;
    cached.lastUsed = performance.now();
    return cached.image;
  }, []);

  const nearestCachedFrame = useCallback((index: number): CachedFrameMatch | null => {
    if (!cacheRef.current.size) return null;
    let nearest: CachedFrameMatch | null = null;
    let nearestDistance = Number.POSITIVE_INFINITY;
    cacheRef.current.forEach(({ image }, cachedIndex) => {
      const distance = Math.abs(cachedIndex - index);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = { index: cachedIndex, image };
      }
    });
    return nearest;
  }, []);

  return useMemo(
    () => ({ ...state, loadFrame, preloadAround, getCachedFrame, nearestCachedFrame }),
    [getCachedFrame, loadFrame, nearestCachedFrame, preloadAround, state],
  );
}



