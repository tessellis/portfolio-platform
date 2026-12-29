import Link from 'next/link';
import styles from './AboutSnapshot.module.css';
import Image from 'next/image';

const facts = [
  { label: 'Based in', value: 'Corvallis, OR' },
  { label: 'Focus', value: 'Full-stack + UX' },
  { label: 'Currently', value: 'Open to full-time roles' },
];

export function AboutSnapshot() {
  return (
    <section className={styles.panel}>
      <svg
        className={styles.waveBottom}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,64 C280,120 480,0 720,32 C960,64 1160,112 1440,48 L1440,120 L0,120 Z" />
      </svg>

      <div className={`container ${styles.inner}`}>
        <div className={styles.card}>
          <div className={styles.grid}>
            <div className={styles.photo}>
              <Image
                src="/about.jpg"
                alt="Tess Ellis"
                fill
                sizes="(min-width: 640px) 300px, 100vw"
                draggable={false}
                className={styles.photoImg}
              />
            </div>

            <div className={styles.body}>
              <div className={styles.text}>
                <h2>About me</h2>
                <p>
                  I&apos;m a full-stack engineer who got into software through
                  content writing. I like staying organized, checking the
                  details, and working on systems with a lot going on at once.
                </p>
                <p>
                  What I care about most is making technical tools easier to
                  use, especially for people who usually get left out of them.
                </p>
                <Link href="/about" className={styles.link}>
                  Read more →
                </Link>
              </div>

              <div className={styles.facts}>
                {facts.map((fact) => (
                  <div key={fact.label} className={styles.factItem}>
                    <span className={styles.factLabel}>{fact.label}</span>
                    <span className={styles.factValue}>{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}