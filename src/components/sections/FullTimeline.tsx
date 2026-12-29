import type { ReactNode } from 'react';
import { experience, education, skillGroups } from '@/lib/about';
import { publications } from '@/lib/publications';
import { ExternalLinkMark } from '@/components/ui/ExternalLinkMark';
import { ImageSticker } from '@/components/ui/ImageSticker';
import { Polaroid } from '@/components/ui/Polaroid';
import styles from './FullTimeline.module.css';

const photos = [
  { src: '/images/about/papel-picado.jpg', alt: 'Colorful papel picado banners at a market', rotation: -3, tape: 'var(--flash-4)' },
  { src: '/images/about/beyond-kimono.jpg', alt: 'Tess and a friend walking a street in Japan wearing kimonos', rotation: 2, tape: 'var(--flash-3)' },
  { src: '/images/about/beyond-hiking.jpg', alt: 'Tess overlooking mountains from a lookout platform', rotation: -2, tape: 'var(--flash-2)' },
  { src: '/images/about/beyond-guitar.jpg', alt: 'A younger Tess holding an electric guitar', rotation: 3, tape: 'var(--flash-5)' },
];

interface Sticker {
  src: string;
  width: number;
  height: number;
}

/** Heading on the left, content on the right. Stacks on small screens. */
function Row({
  id,
  title,
  sticker,
  children,
}: {
  id: string;
  title: string;
  sticker?: Sticker;
  children: ReactNode;
}) {
  return (
    <section id={id} className={styles.row} aria-labelledby={`${id}-title`}>
      <div className={styles.side}>
        <h2 id={`${id}-title`}>{title}</h2>
        {sticker && (
          <div className={styles.sticker}>
            <ImageSticker {...sticker} />
          </div>
        )}
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}

export function FullTimeline() {
  return (
    <div className={`container ${styles.rows}`}>
      <Row
        id="experience"
        title="Experience"
        sticker={{ src: '/images/stickers/star-pink-washi.png', width: 465, height: 500 }}
      >
        <ul className={styles.list}>
          {experience.map((item) => (
            <li key={item.role}>
              <div className={styles.itemHeader}>
                <h3>{item.role}</h3>
                <span className={styles.meta}>{item.dates}</span>
              </div>
              <p className={styles.meta}>{item.org}</p>
              <p className={styles.body}>{item.summary}</p>
              <ul className={styles.bullets}>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Row>

      <Row id="education" title="Education">
        <ul className={styles.list}>
          {education.map((item) => (
            <li key={item.degree}>
              <div className={styles.itemHeader}>
                <h3>{item.degree}</h3>
                <span className={styles.meta}>{item.dates}</span>
              </div>
              <p className={styles.meta}>{item.school}</p>
              <p className={styles.body}>{item.details}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row
        id="publications"
        title="Publications"
        sticker={{ src: '/images/stickers/flower-lavender-black.png', width: 487, height: 500 }}
      >
        <ul className={styles.list}>
          {publications.map((pub) => (
            <li key={pub.title}>
              <div className={styles.itemHeader}>
                <h3>
                  <a
                    href={pub.url}
                    className={styles.pubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pub.title}
                    <ExternalLinkMark className={styles.pubIcon} />
                  </a>
                </h3>
                <span className={styles.meta}>{pub.date}</span>
              </div>
              <p className={styles.meta}>{pub.venue}</p>
              <p className={styles.body}>{pub.abstract}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row id="skills" title="Skills">
        <div className={styles.skillsGrid}>
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className={styles.groupTitle}>{group.category}</h3>
              <ul className={styles.pillRow}>
                {group.items.map((item) => (
                  <li key={item} className={styles.pill}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Row>

      <Row
        id="more"
        title="More about me"
        sticker={{ src: '/images/stickers/star-green-washi.png', width: 500, height: 474 }}
      >
        <p>
          I was born in New Mexico and grew up in Mexico, where I&apos;ve
          visited every state. I&apos;ve also lived in Japan and Northern
          Ireland. I went to school in both Spanish and English, and I speak
          casual Japanese. I&apos;ve been working since I was 15: waitress,
          content writer, social media manager, Spanish tutor, and most
          recently lead engineer at OPEnS Lab.
        </p>
        <div className={styles.photos}>
          {photos.map((photo) => (
            <Polaroid
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              rotation={photo.rotation}
              tapeColor={photo.tape}
              sizes="(min-width: 640px) 210px, 45vw"
            />
          ))}
        </div>
      </Row>
    </div>
  );
}
