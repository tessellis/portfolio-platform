import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section">
      <div className={`container ${styles.inner}`}>
        <h1>Nothing here</h1>
        <p>This page moved, or the link has a typo. My projects are a good place to start.</p>
        <div className={styles.links}>
          <Link href="/work">See my work</Link>
          <Link href="/">Go home</Link>
        </div>
      </div>
    </section>
  );
}
