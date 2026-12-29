'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered editorial reveal: fade, 24px rise, 8px blur-to-sharp, once.
 */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
      viewport={{ once: true, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TwoToneHeadingProps {
  as?: 'h1' | 'h2';
  strong: ReactNode;
  muted: ReactNode;
  className?: string;
}

/**
 * Editorial two-tone heading: strong primary line + muted secondary line.
 */
export function TwoToneHeading({
  as = 'h2',
  strong,
  muted,
  className = '',
}: TwoToneHeadingProps) {
  const sizeClass =
    as === 'h1'
      ? 'font-display text-[44px] md:text-[72px] leading-[1.06] tracking-[-0.045em] font-semibold'
      : 'font-display text-[32px] md:text-[48px] leading-[1.12] tracking-[-0.04em] font-semibold';

  const Tag = as;

  return (
    <Tag className={`${sizeClass} ${className}`}>
      <span className="block text-[#111113]">{strong}</span>
      <span className="block text-[#525258] mt-1">{muted}</span>
    </Tag>
  );
}

interface AnimatedCounterProps {
  to: number;
  suffix?: string;
  durationMs?: number;
}

/**
 * Smoothly counts from 0 to `to` once the element enters view.
 */
export function AnimatedCounter({
  to,
  suffix = '',
  durationMs = 900,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setValue(to);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, prefersReduced, to, durationMs]);

  return (
    <span ref={ref}>
      {inView ? value : 0}
      {suffix}
    </span>
  );
}
