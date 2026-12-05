"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";

type CareerMotionOptions = {
  expanded: boolean;
  onAutoExpand: () => void;
};

export function useCareerMotion({ expanded, onAutoExpand }: CareerMotionOptions) {
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const fromHeightRef = useRef<number | null>(null);
  const animationsRef = useRef<Animation[]>([]);
  const autoExpandedRef = useRef(false);
  const expandCallbackRef = useRef(onAutoExpand);

  useLayoutEffect(() => { expandCallbackRef.current = onAutoExpand; });

  const prepareTransition = useCallback(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;
    // Capture the currently drawn height, including an interrupted transition.
    fromHeightRef.current = panel.getBoundingClientRect().height;
    animationsRef.current.forEach(animation => animation.cancel());
    animationsRef.current = [];
  }, []);

  const pauseAutoExpansion = useCallback(() => { autoExpandedRef.current = true; }, []);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;
    const target = content.getBoundingClientRect().height;
    panel.style.height = "auto";
    const from = fromHeightRef.current;
    fromHeightRef.current = null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (from !== null && !reduced && Math.abs(target - from) > 1) {
      const animation = panel.animate([{ height: `${from}px` }, { height: `${target}px` }], {
        duration: 580,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
      animationsRef.current.push(animation);
    }
  }, [expanded]);

  useEffect(() => {
    if (expanded) return;
    // Start from the first scroll, so a refresh's scroll restoration only sets the baseline.
    let lastTop: number | null = null;
    let frame = 0;
    const onScroll = () => {
      if (autoExpandedRef.current || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = previewRef.current?.getBoundingClientRect();
        if (!rect) return;
        const movingDown = lastTop !== null && rect.top < lastTop - 1;
        lastTop = rect.top;
        if (!movingDown || rect.top > innerHeight * 0.82 || rect.bottom < 80) return;
        autoExpandedRef.current = true;
        prepareTransition();
        expandCallbackRef.current();
      });
    };
    // Capture also covers the site's body scroller, without reacting to nested scrolls.
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => { window.removeEventListener("scroll", onScroll, true); cancelAnimationFrame(frame); };
  }, [expanded, prepareTransition]);

  useLayoutEffect(() => {
    const entries = previewRef.current?.querySelectorAll<HTMLElement>(".card3__entry");
    if (!entries) return;
    entries.forEach(entry => delete entry.dataset.reveal);
    if (!expanded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(records => {
      for (const record of records) {
        if (record.isIntersecting) {
          (record.target as HTMLElement).dataset.reveal = "visible";
          observer.unobserve(record.target);
        }
      }
    }, { rootMargin: "0px 0px -32px 0px", threshold: 0.05 });
    entries.forEach(entry => { entry.dataset.reveal = "pending"; observer.observe(entry); });
    return () => observer.disconnect();
  }, [expanded]);

  useEffect(() => () => {
    animationsRef.current.forEach(animation => animation.cancel());
  }, []);

  return { panelRef, contentRef, previewRef, prepareTransition, pauseAutoExpansion };
}
