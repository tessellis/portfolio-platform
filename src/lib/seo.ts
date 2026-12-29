import type { Metadata } from 'next';

export const siteUrl = 'https://www.ellistess.com';
export const siteName = 'Tess Ellis';

const defaultImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Tess Ellis, full-stack and UX engineer',
};

interface PageSeo {
  title: string;
  description: string;
  path: string;
  /** Path to an image in /public. Falls back to the site-wide preview image. */
  image?: string;
}

/** Builds the title, description, canonical URL and link preview for one page. */
export function pageMetadata({ title, description, path, image }: PageSeo): Metadata {
  const images = image ? [{ url: image, alt: title }] : [defaultImage];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      type: 'website',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
