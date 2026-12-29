import styles from './DemoVideo.module.css';

interface DemoVideoProps {
  src: string;
  poster: string;
  label: string;
  caption?: string;
}

export function DemoVideo({ src, poster, label, caption }: DemoVideoProps) {
  return (
    <figure className={styles.figure}>
      <video
        className={styles.video}
        src={src}
        poster={poster}
        aria-label={label}
        width={600}
        height={1340}
        preload="none"
        controls
        muted
        playsInline
      />
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
