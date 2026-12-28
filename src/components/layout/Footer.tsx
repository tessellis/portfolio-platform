import styles from './Footer.module.css';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/tessellis' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ellistess/' },
  { label: 'Resume', href: '/resume.pdf' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Tess Ellis
        </p>
        <ul className={styles.links}>
          {socialLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}