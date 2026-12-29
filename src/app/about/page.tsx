import { BioSection } from '../../components/sections/BioSection';
import { FullTimeline } from '../../components/sections/FullTimeline';
import { ResumeCTA } from '../../components/sections/ResumeCTA';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'How Tess Ellis went from content writing to software engineering, plus her experience, education, publications, and skills.',
  path: '/about',
});

export default function About() {
  return (
    <>
      <BioSection />
      <FullTimeline />
      <ResumeCTA />
    </>
  );
}