import Image from 'next/image';
import { WashiTape } from './WashiTape';
import styles from './Polaroid.module.css';

export function Polaroid({
  src,
  alt,
  rotation,
  tapeColor,
  className,
  placeholderLabel,
  aspectRatio,
  sizes = '340px',
  preload = false,
}: {
  src?: string;
  alt: string;
  rotation: number;
  tapeColor?: string;
  className?: string;
  placeholderLabel?: string;
  /** Photo shape, e.g. '4 / 5'. Square if omitted. */
  aspectRatio?: string;
  sizes?: string;
  /** Set for photos visible as soon as the page opens. */
  preload?: boolean;
}) {
  return (
    <div
      className={`${styles.frame} ${className ?? ''}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {tapeColor && <WashiTape color={tapeColor} className={styles.tape} />}
      <div className={styles.photo} style={aspectRatio ? { aspectRatio } : undefined}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={preload}
            className={styles.img}
          />
        ) : (
          <div className={styles.placeholder}>
            <span>{placeholderLabel ?? alt}</span>
          </div>
        )}
      </div>
    </div>
  );
}
