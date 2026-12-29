'use client';

import { useState } from 'react';
import styles from './ContactForm.module.css';

const FORM_ENDPOINT = 'https://formspree.io/f/myejojrl';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!data.get('email')) data.delete('email');
    setStatus('submitting');

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className={styles.success}>
        <p>Thanks for reaching out! If you left your email, I&apos;ll write back soon.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="name">Name (optional)</label>
        <input id="name" name="name" type="text" />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email (optional, if you&apos;d like a reply)</label>
        <input id="email" name="email" type="email" />
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required />
      </div>

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />

      {status === 'error' && (
        <p role="alert">
          That didn&apos;t send. Please try again, or email me at{' '}
          <a href="mailto:tessellistess@gmail.com">tessellistess@gmail.com</a>.
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
}