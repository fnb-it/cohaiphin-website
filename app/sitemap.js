export const dynamic = 'force-static';

// The site is a single page.
export default function sitemap() {
  return [
    { url: 'https://cohaiphin.com/', changeFrequency: 'monthly', priority: 1 },
  ];
}
