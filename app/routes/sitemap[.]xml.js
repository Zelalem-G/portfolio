import config from '~/config.json';
import { projects } from '~/data/projects';

// Pages that aren't projects. Projects are added from app/data/projects.js.
const staticPaths = [
  '/',
  '/contact',
  '/articles',
  '/uses',
  '/articles/hello-world',
  '/articles/modern-styling-in-react',
];

export const loader = () => {
  const paths = [...staticPaths, ...projects.map(project => `/projects/${project.slug}`)];
  const urls = paths
    .map(path => `  <url>\n    <loc>${config.url}${path}</loc>\n    <changefreq>monthly</changefreq>\n  </url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' } }
  );
};
