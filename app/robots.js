export default function robots() {
  const baseUrl = 'https://example-waterproofing.vercel.app';

  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${baseUrl}/sitemap.xml`
  };
}
