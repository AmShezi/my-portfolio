'use client';

import { CSSProperties, ElementType, ReactNode } from 'react';
import {
  EASE,
  useCountUp,
  useParallax,
  useReveal,
  useScrollProgress,
  useTilt,
} from '@/lib/motion/useReveal';

/* ------------------------------------------------------------------ *
 * RevealScope — owns the IntersectionObserver for every [data-reveal]
 * descendant. Wrap the page (or a section) in one of these so the
 * sections themselves can stay Server Components.
 * ------------------------------------------------------------------ */
export function RevealScope({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Reveal — mark any element to fade/rise in when scrolled into view.
 * Requires a parent using useReveal() (see useReveal.ts).
 * ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay,
  from,
  stagger,
  as: Tag = 'div',
  className,
  id,
}: {
  children: ReactNode;
  delay?: number;
  from?: 'up' | 'left';
  stagger?: boolean;
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={className}
      data-reveal="1"
      {...(delay ? { 'data-reveal-delay': String(delay) } : {})}
      {...(from === 'left' ? { 'data-reveal-from': 'left' } : {})}
      {...(stagger ? { 'data-reveal-stagger': '1' } : {})}
    >
      {children}
    </Tag>
  );
}

/* Hero wrapper: parallax drift + fade on scroll. */
export function ParallaxHero({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useParallax<HTMLElement>(0.16, 620);
  return (
    <header ref={ref} className={className}>
      {children}
    </header>
  );
}

/* Hero children: staggered blur/rise entrance on mount. */
export function HeroLine({
  children,
  delay = 0,
  blur = false,
  duration,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  blur?: boolean;
  /** Override the default duration, in seconds */
  duration?: number;
  className?: string;
  as?: ElementType;
}) {
  const name = blur ? 'heroBlurIn' : 'heroUp';
  const dur = duration ? `${duration}s` : blur ? '0.95s' : '0.8s';
  return (
    <Tag
      className={className}
      style={{ animation: `${name} ${dur} ${EASE} ${delay}s both` }}
    >
      {children}
    </Tag>
  );
}

/* Project card: cursor-following 3D tilt + lift. */
export function TiltCard({
  children,
  className,
  shadow = '0 12px 32px rgba(0,0,0,0.08)',
}: {
  children: ReactNode;
  className?: string;
  shadow?: string;
}) {
  const ref = useTilt<HTMLDivElement>(4, 6);
  return (
    <div
      ref={ref}
      className={className}
      data-reveal="1"
      data-reveal-stagger="1"
      style={
        {
          transition: `transform 0.45s ${EASE}, box-shadow 0.45s ease`,
          willChange: 'transform',
          '--hover-shadow': shadow,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

/* Stat number: counts up once when scrolled into view. */
export function CountUp({
  value,
  suffix = '',
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useCountUp<HTMLSpanElement>(value, suffix);
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {value}
      {suffix}
    </span>
  );
}

/* 2px progress bar — place inside the sticky nav (nav needs position:relative). */
export function ScrollProgress({ color = '#0071e3' }: { color?: string }) {
  const ref = useScrollProgress<HTMLDivElement>();
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 2,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div
        ref={ref}
        style={{
          height: '100%',
          width: '0%',
          background: color,
          transformOrigin: 'left center',
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Add once to your global stylesheet:
 *
 * html { scroll-behavior: smooth }
 *
 * @keyframes heroUp {
 *   from { opacity: 0; transform: translateY(28px) }
 *   to   { opacity: 1; transform: translateY(0) }
 * }
 * @keyframes heroBlurIn {
 *   from { opacity: 0; transform: translateY(34px); filter: blur(12px) }
 *   to   { opacity: 1; transform: translateY(0);    filter: blur(0) }
 * }
 * @media (prefers-reduced-motion: reduce) {
 *   html { scroll-behavior: auto }
 *   *    { animation: none !important; transition-duration: 0.01ms !important }
 * }
 * ------------------------------------------------------------------ */
