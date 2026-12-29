'use client';

import Link from 'next/link';
import { useInViewOnce } from '@/lib/useInViewOnce';
import { publications } from '@/lib/publications';
import { education } from '@/lib/about';
import { SparkleMark } from '@/components/ui/SparkleMark';
import { ExternalLinkMark } from '@/components/ui/ExternalLinkMark';
import styles from './ExperienceSkillsPanel.module.css';

const experience = [
  {
    role: 'Lead Software Engineer',
    org: 'OPEnS Lab, Oregon State University',
    dates: '2025–2026',
    summary: 'Led development of Ear2Earth, a web app that turns environmental sensor data into sound, and co-led Loom, an open-source library for building sensors.',
  },
  {
    role: 'Independent Spanish Tutor',
    org: 'Preply',
    dates: '2020–2026',
    summary: 'Taught Spanish online for almost six years and earned Preply\'s Super Tutor badge three years in a row.',
  },
];

export function ExperienceSkillsPanel() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.1);

  return (
    <section ref={ref} className={`${styles.panel} ${inView ? styles.inView : ''}`}>
      <div className={`container ${styles.stack}`}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h2>
              <SparkleMark className={styles.mark} />
              Experience
            </h2>
            <Link href="/about" className={styles.viewAll}>
              See all →
            </Link>
          </div>

          <ol className={styles.timeline}>
            {experience.map((item, index) => (
              <li
                key={item.role}
                className={styles.item}
                style={{ transitionDelay: `${0.1 + index * 0.12}s` }}
              >
                <div className={styles.dot} />
                <div>
                  <div className={styles.itemHeader}>
                    <h3>{item.role}</h3>
                    <span className={styles.dates}>{item.dates}</span>
                  </div>
                  <p className={styles.org}>{item.org}</p>
                  <p className={styles.summary}>{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.bottomRow}>
          <div className={`${styles.card} ${styles.compactCard}`}>
            <div className={styles.header}>
              <h2>
                <SparkleMark className={styles.mark} />
                Education
              </h2>
              <Link href="/about#education" className={styles.viewAll}>
                See all →
              </Link>
            </div>
            <ul className={styles.eduList}>
              {education.map((item) => (
                <li key={item.degree} className={styles.eduItem}>
                  <div className={styles.itemHeader}>
                    <h3>{item.degree}</h3>
                    <span className={styles.dates}>{item.dates}</span>
                  </div>
                  <p className={styles.org}>{item.school}</p>
                  <p className={styles.summary}>{item.details}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.card} ${styles.compactCard}`}>
            <div className={styles.header}>
              <h2>
                <SparkleMark className={styles.mark} />
                Publications
              </h2>
              <Link href="/about#publications" className={styles.viewAll}>
                See all →
              </Link>
            </div>
            <ul className={styles.pubList}>
              {publications.map((pub) => (
                <li key={pub.title} className={styles.pubItem}>
                  <a
                    href={pub.url}
                    className={styles.pubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className={styles.pubTitle}>{pub.title}</span>
                    <ExternalLinkMark className={styles.pubIcon} />
                  </a>
                  <p className={styles.pubMeta}>
                    <span className={styles.pubVenue}>{pub.venue}</span>, {pub.date}
                  </p>
                  <p className={styles.pubAbstract}>{pub.abstract}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
