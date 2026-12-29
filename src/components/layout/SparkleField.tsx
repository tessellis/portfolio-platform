'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './SparkleField.module.css';
import { generateSparkles, type Box, type SparkleConfig } from '@/lib/generateSparkles';
import { shouldSkipIntro } from '@/lib/intro';

const INTRO_DELAY = 3; // seconds: on the homepage, wait for the intro to finish

// px² of page per sparkle. Bigger number = fewer sparkles.
const HOME_AREA = 90_000;
const READING_AREA = 180_000; // calmer on pages people read

interface Field {
  height: number;
  introDelay: number;
  sparkles: SparkleConfig[];
}

/** Headings and paragraphs you can see before scrolling. */
function textOnFirstScreen(): Box[] {
  return Array.from(document.querySelectorAll('main h1, main p'))
    .map((el) => {
      const { top, bottom, left, right } = el.getBoundingClientRect();
      return { top: top + window.scrollY, bottom: bottom + window.scrollY, left, right };
    })
    .filter((box) => box.top < window.innerHeight);
}

export function SparkleField() {
  const pathname = usePathname();
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const [field, setField] = useState<Field | null>(null);
  const sparkles = field?.sparkles;

  // Place sparkles to fit each page. Small height changes (like an image
  // loading) only resize the field, so the sparkles don't jump around.
  useEffect(() => {
    const area = pathname === '/' ? HOME_AREA : READING_AREA;
    const introDelay = pathname === '/' && !shouldSkipIntro() ? INTRO_DELAY : 0;
    let placed: { width: number; height: number } | null = null;

    function measure() {
      const wrapper = document.querySelector<HTMLElement>('.site-wrapper');
      if (!wrapper) return;
      const { offsetWidth: width, offsetHeight: height } = wrapper;

      const keepSparkles =
        placed !== null &&
        placed.width === width &&
        Math.abs(placed.height - height) < placed.height * 0.25;

      if (keepSparkles) {
        setField((current) => current && { ...current, height });
      } else {
        placed = { width, height };
        const avoid = pathname === '/' ? [] : textOnFirstScreen();
        setField({ height, introDelay, sparkles: generateSparkles(width, height, area, avoid) });
      }
    }

    measure();

    const resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(document.body);

    return () => resizeObserver.disconnect();
  }, [pathname]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sparkles) return;

    let ticking = false;

    function update() {
      const y = window.scrollY;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const sparkle = sparkles?.[i];
        if (sparkle) el.style.transform = `translateY(${y * sparkle.speed}px)`;
      });
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [sparkles]);

  if (!field) return null;

  return (
    <div
      className={styles.field}
      style={{ height: field.height }}
      aria-hidden="true"
    >
      {field.sparkles.map((s, i) => (
        <span
          key={`${pathname}-${i}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={styles.sparkleWrap}
          style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
        >
          <span
            className={styles.sparkle}
            style={
              {
                animationDelay: `${field.introDelay + s.delay}s`,
                '--flash-color': `var(--flash-${s.color})`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M12 2C12.8 7 15 9.5 21.5 11.8C15.3 12.6 12.8 15 12.2 22C11.3 15.2 9 12.8 2.3 12.2C8.7 11 11 8.5 12 2Z"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}