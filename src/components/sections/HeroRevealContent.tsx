'use client';

import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';
import { markIntroPlayed, shouldSkipIntro } from '@/lib/intro';

const name = 'TESS ELLIS';
const eyebrowText = 'Full-stack & UX engineer';
const MAX_INTRO_SCALE = 2.1;
const VIEWPORT_FIT_RATIO = 0.9;
const SHRINK_DELAY = 1400;
const SHRINK_DURATION = 900;
const SCROLL_LOCK_DURATION = 3300;
const COLORIZE_DELAY = 3000;

export function HeroRevealContent() {
  const titleRef = useRef<HTMLDivElement>(null);
  const [morphStyle, setMorphStyle] = useState<React.CSSProperties>({ opacity: 0 });

  useLayoutEffect(() => {
    if (shouldSkipIntro()) return;
    window.history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const timer = setTimeout(markIntroPlayed, 500);

    return () => {
      clearTimeout(timer);
      window.history.scrollRestoration = 'auto';
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || shouldSkipIntro()) return;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }, SCROLL_LOCK_DURATION);

    return () => {
      clearTimeout(timer);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, []);

  useLayoutEffect(() => {
    const titleEl = titleRef.current;
    if (!titleEl || shouldSkipIntro()) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      requestAnimationFrame(() => {
        setMorphStyle({ opacity: 1, transform: 'none' });
      });
      return;
    }

    const lastRect = titleEl.getBoundingClientRect();
    const maxAllowedWidth = window.innerWidth * VIEWPORT_FIT_RATIO;
    const fitScale = maxAllowedWidth / lastRect.width;
    const introScale = Math.min(MAX_INTRO_SCALE, fitScale);

    const firstWidth = lastRect.width * introScale;
    const firstHeight = lastRect.height * introScale;
    const firstCenterX = window.innerWidth / 2;
    const firstCenterY = window.innerHeight / 2;
    const firstLeft = firstCenterX - firstWidth / 2;
    const firstTop = firstCenterY - firstHeight / 2;

    const dx = firstLeft - lastRect.left;
    const dy = firstTop - lastRect.top;

    setMorphStyle({
      opacity: 1,
      transform: `translate(${dx}px, ${dy}px) scale(${introScale})`,
      transformOrigin: 'top left',
      transition: 'none',
    });

    const shrinkTimer = setTimeout(() => {
      requestAnimationFrame(() => {
        setMorphStyle({
          opacity: 1,
          transform: 'translate(0, 0) scale(1)',
          transformOrigin: 'top left',
          transition: `transform ${SHRINK_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        });
      });
    }, SHRINK_DELAY);

    return () => clearTimeout(shrinkTimer);
  }, []);

  return (
    <div className={`container ${styles.contentRow}`}>
      <div className={styles.content}>
        <div ref={titleRef} className={styles.titleBlock} style={morphStyle}>
          <p className={styles.eyebrow}>
            {eyebrowText.split(' ').map((word, i) => (
              <span
                key={i}
                className={styles.eyebrowWord}
                style={
                  {
                    '--flash-color': `var(--flash-${i % 6})`,
                    '--delay': `${i * 70}ms`,
                  } as React.CSSProperties
                }
              >
                {word}
                {'\u00A0'}
              </span>
            ))}
          </p>
          <h1 className={styles.headline} aria-label="Tess Ellis">
            {Array.from(name).map((char, i) =>
              char === ' ' ? (
                <span key={i} className={styles.space}> </span>
              ) : (
                <span
                  key={i}
                  className={styles.letter}
                  style={
                    {
                      '--flash-color': `var(--flash-${i % 6})`,
                      '--delay': `${i * 55}ms`,
                      '--colorize-delay': `${COLORIZE_DELAY + i * 60}ms`,
                    } as React.CSSProperties
                  }
                >
                  {char}
                </span>
              )
            )}
          </h1>
        </div>

        <p className={styles.subhead}>
          I build web apps from the design to the database, and I like making complicated things easy to use.
        </p>

        <div className={styles.actions}>
          <Link href="/work" className={styles.primaryBtn}>
            View my work
          </Link>
          <Link href="/contact" className={styles.secondaryBtn}>
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}