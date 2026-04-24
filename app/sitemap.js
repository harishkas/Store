export default function sitemap() {
  const baseUrl = 'https://example-waterproofing.vercel.app';
  const routes = ['', '/about', '/services', '/gallery', '/testimonials', '/contact'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8
  }));
}
