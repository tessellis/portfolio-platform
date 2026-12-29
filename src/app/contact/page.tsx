import { ContactForm } from '@/components/sections/ContactForm';
import styles from './page.module.css';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Get in touch with Tess Ellis about full-time software engineering roles or collaborations.',
  path: '/contact',
});

 const links = [
  { label: 'Email', value: 'tessellistess@gmail.com', href: 'mailto:tessellistess@gmail.com' },
  { label: 'GitHub', value: 'github.com/tessellis', href: 'https://github.com/tessellis' },
  { label: 'LinkedIn', value: 'linkedin.com/in/ellistess', href: 'https://www.linkedin.com/in/ellistess/' },
 ];

export default function Contact() {
  return (
    <section className={`${styles.page} section`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <h1>Get in touch</h1>
          <p>
            Open to full-time roles and interesting collaborations. The
            fastest way to reach me is email, but feel free to use whatever
            works for you.
          </p>
          <ul className={styles.linkList}>
            {links.map((link) => (
              <li key={link.label}>
                <span className={styles.linkLabel}>{link.label}</span>
                <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  {link.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.formWrapper}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}