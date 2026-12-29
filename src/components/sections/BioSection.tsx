import { ImageSticker } from '@/components/ui/ImageSticker';
import { Polaroid } from '@/components/ui/Polaroid';
import styles from './BioSection.module.css';

export function BioSection() {
  return (
    <section className={styles.bio}>
      <div className={`container ${styles.grid}`}>
        <h1 className={styles.title}>About me</h1>

        <div className={styles.photo}>
          <Polaroid
            src="/about.jpg"
            alt="Tess Ellis at graduation, waving and holding pink flowers"
            rotation={2}
            tapeColor="var(--flash-2)"
            aspectRatio="4 / 5"
            sizes="(min-width: 900px) 400px, 340px"
            preload
          />
          <div className={`${styles.sticker} ${styles.stickerTop}`}>
            <ImageSticker src="/images/stickers/star-cream-blue.png" width={438} height={500} />
          </div>
          <div className={`${styles.sticker} ${styles.stickerBottom}`}>
            <ImageSticker src="/images/stickers/star-orange-black.png" width={455} height={500} />
          </div>
        </div>

        <div className={styles.text}>
          <p>
            I got into software through marketing. I was a content writer at a
            digital marketing company in Northern Ireland, and I noticed that
            everything we made ended up in the same place: the website. The
            writing, the photography, the product descriptions, all of it. It
            didn&apos;t matter how good a company was if its website
            didn&apos;t show it.
          </p>
          <p>
            In college I saw that software could do more than sell things.
            Working on Ear2Earth with professors and students, I got to help
            people who wanted to teach something through tech. That&apos;s
            where I started caring about accessibility, and about making
            technical ideas make sense to people who usually get left out of
            them. I also really like checking code closely, staying organized,
            and figuring out complex systems with a lot going on at once.
          </p>
          <p>
            Next, I&apos;m looking for full-stack work with a lot of design in
            it, where I can move between different kinds of problems and build
            things that matter to the people using them.
          </p>
        </div>
      </div>
    </section>
  );
}
