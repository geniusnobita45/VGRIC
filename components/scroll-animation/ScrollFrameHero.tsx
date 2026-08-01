'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useFrameSequence } from './useFrameSequence';

interface ScrollFrameHeroProps {
  onDiscover: () => void;
}

const beats = [
  { start: 0, end: 0.19, align: 'left', eyebrow: 'Vipata Gulab Rani Inter College', title: 'Shaping Minds, Building Futures', text: 'A legacy of excellence in education from Class 1 to 12th.' },
  { start: 0.2, end: 0.39, align: 'right', eyebrow: 'A welcoming beginning', title: 'Enter a campus built around learning.', text: 'The opening gateway introduces a disciplined, supportive and inspiring environment.' },
  { start: 0.4, end: 0.59, align: 'left', eyebrow: 'Academic journey', title: 'Move from curiosity to confident understanding.', text: 'Classrooms, practical learning and thoughtful guidance shape every stage of growth.' },
  { start: 0.6, end: 0.79, align: 'right', eyebrow: 'Beyond the classroom', title: 'Knowledge expands through activity and experience.', text: 'Facilities, creativity, teamwork and student life support holistic development.' },
  { start: 0.8, end: 1, align: 'left', eyebrow: 'A wider future', title: 'Every learner moves toward new possibilities.', text: 'The final campus reveal leads naturally into admissions, academics and college life.' },
] as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const offsetX = (width - drawWidth) / 2;
  const offsetY = (height - drawHeight) / 2;

  context.clearRect(0, 0, width, height);
  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

export const ScrollFrameHero: React.FC<ScrollFrameHeroProps> = ({ onDiscover }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framePathsRef = useRef<string[]>([]);
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(-1);
  const latestRequestRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const renderLoopRef = useRef<FrameRequestCallback>(() => undefined);
  const scrollProgressRef = useRef(0);
  const isReducedMotionRef = useRef(false);
  const [visibleBeat, setVisibleBeat] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const { framePaths, readyCount, isReady, error, loadFrame, preloadAround, getCachedFrame, nearestCachedFrame } = useFrameSequence();

  useEffect(() => {
    framePathsRef.current = framePaths;
  }, [framePaths]);

  useEffect(() => {
    isReducedMotionRef.current = isReducedMotion;
  }, [isReducedMotion]);

  const scheduleRender = useCallback(() => {
    if (typeof window === 'undefined' || rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame((time) => renderLoopRef.current(time));
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return false;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    const changed = canvas.width !== width || canvas.height !== height;

    if (changed) {
      canvas.width = width;
      canvas.height = height;
    }

    return changed;
  }, []);

  const drawCachedFrame = useCallback((index: number, image: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    drawCover(context, image, canvas.width, canvas.height);
    canvas.dataset.currentFrame = String(index);
    renderedFrameRef.current = index;
  }, []);

  const requestFrame = useCallback(
    (index: number) => {
      const framePaths = framePathsRef.current;
      if (index < 0 || index >= framePaths.length) return;

      const requestId = ++latestRequestRef.current;
      loadFrame(index)
        .then(() => {
          const target = targetFrameRef.current;
          const rendered = renderedFrameRef.current;
          const catchUpWindow = Math.max(2, Math.ceil(Math.abs(target - rendered) * 0.25));
          const isStillRelevant =
            requestId === latestRequestRef.current ||
            index === target ||
            (rendered >= 0 && Math.abs(index - rendered) <= catchUpWindow);

          if (isStillRelevant) scheduleRender();
        })
        .catch(() => undefined);
    },
    [loadFrame, scheduleRender],
  );

  const updateScrollProgress = useCallback(() => {
    const section = sectionRef.current;
    const framePaths = framePathsRef.current;
    if (!section || isReducedMotionRef.current) return;

    const sectionTop = section.offsetTop;
    const scrollDistance = section.offsetHeight - window.innerHeight;
    const rawProgress = scrollDistance > 0 ? (window.scrollY - sectionTop) / scrollDistance : 0;
    const progress = clamp(rawProgress, 0, 1);
    const lastIndex = framePaths.length - 1;
    const previousTarget = targetFrameRef.current;
    const targetFrame = lastIndex > 0 ? Math.round(progress * lastIndex) : 0;

    scrollProgressRef.current = progress;
    targetFrameRef.current = targetFrame;
    canvasRef.current?.setAttribute('data-scroll-progress', progress.toFixed(4));
    canvasRef.current?.setAttribute('data-target-frame', String(targetFrame));

    if (targetFrame !== previousTarget || renderedFrameRef.current < 0) {
      scheduleRender();
    }
  }, [scheduleRender]);

  const handleResize = useCallback(() => {
    const changed = resizeCanvas();
    updateScrollProgress();
    if (changed) scheduleRender();
  }, [resizeCanvas, scheduleRender, updateScrollProgress]);

  renderLoopRef.current = () => {
    rafRef.current = null;

    const framePaths = framePathsRef.current;
    if (!framePaths.length) return;

    resizeCanvas();

    if (isReducedMotionRef.current) {
      const image = getCachedFrame(0);
      if (image) {
        drawCachedFrame(0, image);
      } else {
        requestFrame(0);
      }
      return;
    }

    const targetFrame = clamp(targetFrameRef.current, 0, framePaths.length - 1);
    const renderedFrame = renderedFrameRef.current;
    const difference = renderedFrame < 0 ? 0 : targetFrame - renderedFrame;
    const nextFrame =
      renderedFrame < 0
        ? targetFrame
        : Math.abs(difference) <= 1
          ? targetFrame
          : renderedFrame + Math.sign(difference) * Math.max(1, Math.round(Math.abs(difference) * 0.2));
    const normalizedNextFrame = clamp(nextFrame, 0, framePaths.length - 1);
    const exactImage = getCachedFrame(normalizedNextFrame);
    const direction: 1 | -1 = targetFrame >= (renderedFrameRef.current < 0 ? targetFrame : renderedFrameRef.current) ? 1 : -1;

    if (exactImage) {
      drawCachedFrame(normalizedNextFrame, exactImage);
      preloadAround(normalizedNextFrame, direction);
    } else {
      requestFrame(normalizedNextFrame);
      requestFrame(targetFrame);
      preloadAround(targetFrame, direction);

      const nearest = nearestCachedFrame(normalizedNextFrame);
      if (nearest && (renderedFrameRef.current < 0 || Math.abs(nearest.index - normalizedNextFrame) < Math.abs(renderedFrameRef.current - normalizedNextFrame))) {
        drawCachedFrame(nearest.index, nearest.image);
      }
    }

    const beatProgress = framePaths.length > 1 ? targetFrame / (framePaths.length - 1) : scrollProgressRef.current;
    const beatIndex = beats.findIndex((beat) => beatProgress >= beat.start && beatProgress <= beat.end);
    if (beatIndex >= 0) setVisibleBeat((previous) => (previous === beatIndex ? previous : beatIndex));

    if (renderedFrameRef.current !== targetFrame && getCachedFrame(normalizedNextFrame)) {
      scheduleRender();
    }
  };

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      isReducedMotionRef.current = media.matches;
      setIsReducedMotion(media.matches);
      renderedFrameRef.current = -1;
      scheduleRender();
    };

    updatePreference();
    media.addEventListener('change', updatePreference);
    return () => media.removeEventListener('change', updatePreference);
  }, [scheduleRender]);

  useEffect(() => {
    if (!framePaths.length) return;

    framePathsRef.current = framePaths;
    resizeCanvas();
    updateScrollProgress();

    const initialTarget = isReducedMotionRef.current ? 0 : targetFrameRef.current;
    requestFrame(0);
    if (initialTarget !== 0) requestFrame(initialTarget);
    preloadAround(initialTarget, initialTarget >= renderedFrameRef.current ? 1 : -1);
    scheduleRender();
  }, [framePaths, preloadAround, requestFrame, resizeCanvas, scheduleRender, updateScrollProgress]);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', handleResize);
    if (!isReducedMotion) window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
    scheduleRender();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateScrollProgress);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [handleResize, isReducedMotion, resizeCanvas, scheduleRender, updateScrollProgress]);

  const currentBeat = beats[visibleBeat];

  return (
    <section
      ref={sectionRef}
      aria-label="Scroll-controlled journey through the college campus"
      className={isReducedMotion ? 'scroll-animation-section relative min-h-[calc(100svh-110px)]' : 'scroll-animation-section relative h-[520svh]'}
    >
      <div className="scroll-animation-sticky sticky top-0 h-svh min-h-[520px] overflow-hidden bg-[#2c0b10]">
        <canvas ref={canvasRef} className="scroll-canvas absolute inset-0 z-0 h-full w-full" aria-hidden="true" />
        <div className="scroll-contrast-overlay pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/75 via-[#581119]/30 to-black/20" aria-hidden="true" />
        <div className="scroll-contrast-overlay pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-transparent to-black/20" aria-hidden="true" />

        {!isReady && !error && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#2c0b10] text-white" role="status" aria-live="polite">
            <div className="flex items-center gap-3 rounded-full border border-white/15 bg-black/25 px-4 py-2 text-sm backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#d4af37]" />
              Preparing campus journey {framePaths.length ? `${Math.min(100, Math.round((readyCount / 2) * 100))}%` : ''}
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#2c0b10] px-6 text-center text-white" role="alert">
            {error}
          </div>
        )}

        <div className="scroll-content relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8">
          <div className={`w-full transition-all duration-500 ${currentBeat.align === 'right' ? 'ml-auto max-w-2xl text-left lg:text-right' : 'max-w-2xl text-left'}`}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e3c78a] sm:text-sm">{currentBeat.eyebrow}</p>
            <h1 className="font-serif text-4xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">{currentBeat.title}</h1>
            <p className={`mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg ${currentBeat.align === 'right' ? 'lg:ml-auto' : ''}`}>{currentBeat.text}</p>
            {visibleBeat === 0 && (
              <button onClick={onDiscover} className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#701a23]/90 px-6 py-3 text-sm font-semibold text-white shadow-xl backdrop-blur-sm transition hover:bg-[#581119]">
                Discover More <ArrowRight className="h-4 w-4 text-[#d4af37]" />
              </button>
            )}
          </div>
        </div>

        {!isReducedMotion && (
          <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
            Scroll to explore
          </div>
        )}
      </div>
    </section>
  );
};


