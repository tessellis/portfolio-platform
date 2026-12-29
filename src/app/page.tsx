import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { ExperienceSkillsPanel } from '@/components/sections/ExperienceSkillsPanel';
import { pageMetadata, siteName, siteUrl } from '@/lib/seo';

const title = "Ellis' Portfolio | Full-Stack & UX Engineer";

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description:
      'Tess Ellis is a full-stack software engineer and UX engineer in Oregon. See her work on Ear2Earth, Loom, Android apps, and cloud APIs.',
    path: '/',
  }),
  title: { absolute: title },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteName,
  url: siteUrl,
  jobTitle: 'Software Engineer',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Oregon State University' },
  knowsLanguage: ['English', 'Spanish', 'Japanese'],
  sameAs: ['https://github.com/tessellis', 'https://www.linkedin.com/in/ellistess/'],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <FeaturedWork />
      <ExperienceSkillsPanel />
      <AboutSection />
      <ContactCTA />
    </>
  );
}