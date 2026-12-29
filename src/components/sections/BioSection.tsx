import Image from 'next/image';
import styles from './BioSection.module.css';

export function BioSection() {
  return (
    <section className={`${styles.bio} section`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual}>
          <Image
            src="/about.jpg"
            alt="Tess Ellis"
            fill
            sizes="(min-width: 640px) 320px, 100vw"
            draggable={false}
            className={styles.visualImg}
          />
        </div>
        <div className={styles.text}>
          <h1>About me</h1>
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
          <p>
            I was born in New Mexico and grew up in Mexico, where I&apos;ve
            visited every state. I&apos;ve also lived in Japan and Northern
            Ireland. I went to school in both Spanish and English, and I speak
            casual Japanese. I&apos;ve been working since I was 15: waitress,
            content writer, social media manager, Spanish tutor, and most
            recently lead engineer at OPEnS Lab.
          </p>
        </div>
      </div>
    </section>
  );
}