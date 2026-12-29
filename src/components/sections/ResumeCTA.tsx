import styles from './ResumeCTA.module.css';

export function ResumeCTA() {
  return (
    <section className={styles.cta}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2>Want the short version?</h2>
          <p>My resume fits all of this on one page.</p>
        </div>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          Open resume
        </a>
      </div>
    </section>
  );
}