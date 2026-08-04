'use client';

import { useEffect, useRef } from 'react';

export const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reveals every [data-reveal] descendant once as it scrolls into view.
 * Hidden state is applied in JS so content stays visible if JS never runs.
 *
 * Opt-in attributes on children:
 *   data-reveal              — required marker
 *   data-reveal-from="left"  — slide in from the left instead of up
 *   data-reveal-delay="140"  — delay in ms
 *   data-reveal-stagger      — auto delay = index * 90ms among its siblings
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    const groups = new Map<Element | null, HTMLElement[]>();

    items.forEach((el) => {
      const from = el.getAttribute('data-reveal-from');
      el.style.opacity = '0';
      el.style.transform =
        from === 'left' ? 'translate3d(-28px,0,0)' : 'translate3d(0,26px,0)';
      el.style.transition = `opacity 0.75s ${EASE}, transform 0.75s ${EASE}`;
      el.style.willChange = 'opacity, transform';

      if (el.hasAttribute('data-reveal-stagger')) {
        const list = groups.get(el.parentElement) ?? [];
        list.push(el);
        groups.set(el.parentElement, list);
        el.dataset.revealDelay = String(list.length * 90 - 90);
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const delay = parseInt(el.dataset.revealDelay || '0', 10);
          window.setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translate3d(0,0,0)';
            window.setTimeout(() => (el.style.willChange = 'auto'), 800);
          }, delay);
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return ref;
}

/** Hero parallax drift + fade. Attach to the hero wrapper. */
export function useParallax<T extends HTMLElement>(rate = 0.16, fadeOver = 620) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    el.style.willChange = 'transform';
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700) * rate;
        el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
        el.style.opacity = String(Math.max(0, 1 - window.scrollY / fadeOver));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [rate, fadeOver]);

  return ref;
}

/** Page scroll progress 0 → 1. Drive a 2px bar's width with it. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        bar.style.width = `${(p * 100).toFixed(2)}%`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

/** Cursor-following 3D tilt for a card. */
export function useTilt<T extends HTMLElement>(maxDeg = 4, lift = 6) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card || prefersReducedMotion()) return;

    const move = (e: MouseEvent) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -maxDeg;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * maxDeg;
      card.style.transform = `perspective(900px) translateY(-${lift}px) rotateX(${rx.toFixed(
        2
      )}deg) rotateY(${ry.toFixed(2)}deg)`;
    };
    const leave = () => (card.style.transform = 'translate3d(0,0,0)');

    card.addEventListener('mousemove', move);
    card.addEventListener('mouseleave', leave);
    return () => {
      card.removeEventListener('mousemove', move);
      card.removeEventListener('mouseleave', leave);
    };
  }, [maxDeg, lift]);

  return ref;
}

/** Counts 0 → value once, when 60% visible. Render `value` in JSX as the fallback. */
export function useCountUp<T extends HTMLElement>(
  value: number,
  suffix = '',
  duration = 1100
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(value * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [value, suffix, duration]);

  return ref;
}
