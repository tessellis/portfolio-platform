import { WorkGrid } from '@/components/sections/WorkGrid';
import { getAllProjects } from '@/lib/projects';
import styles from './page.module.css';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Work',
  description:
    'Projects by Tess Ellis: environmental data and sound, open-source IoT, an Android treasure hunt, and a cloud API.',
  path: '/work',
});

export default function Work() {
  const projects = getAllProjects();

  return (
    <section className={`${styles.page} section`}>
      <div className="container">
        <div className={styles.header}>
          <h1>Work</h1>
          <p>Projects I&apos;ve built and led, from web and mobile apps to environmental sensors.</p>
        </div>
        <WorkGrid projects={projects} />
      </div>
    </section>
  );
}