import { getCollection } from 'astro:content';

const site = 'https://ai-william-site.softfree38.workers.dev';

export async function GET() {
  const posts = await getCollection('blog');
  const routes = ['/', '/about/', '/services/', '/blog/', '/contact/'];
  const categories = Array.from(new Set(posts.map((post) => post.data.category)));
  const tags = Array.from(new Set(posts.flatMap((post) => post.data.tags)));
  const urls = [
    ...routes.map((route) => `${site}${route}`),
    ...categories.map((category) => `${site}/blog/category/${encodeURIComponent(category)}/`),
    ...tags.map((tag) => `${site}/blog/tag/${encodeURIComponent(tag)}/`),
    ...posts.map((post) => `${site}/blog/${encodeURI(post.id)}/`)
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
