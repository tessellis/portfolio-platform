import type { MetadataRoute } from 'next';
import { getAllWorkSlugs } from '@/lib/mdx';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/work', '/about', '/contact'];
  const projects = getAllWorkSlugs().map((slug) => `/work/${slug}`);

  return [...pages, ...projects].map((path) => ({ url: `${siteUrl}${path}` }));
}
