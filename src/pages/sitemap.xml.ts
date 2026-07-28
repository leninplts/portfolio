import { site } from '../data/site';
import { projects } from '../data/projects';

export const prerender = true;

const pages = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    images: [
      { loc: '/page_images/hero-device-stack-transparent.png', title: 'Diseño web y proyectos digitales de LyR SAC' },
      { loc: '/page_images/nosotros.jpg', title: 'Equipo y estudio digital LyR SAC' },
      ...projects.slice(0, 3).map((project) => ({ loc: project.thumb, title: project.title })),
    ],
  },
  { path: '/servicios/', priority: '0.8', changefreq: 'monthly', images: [] },
  {
    path: '/portafolio/',
    priority: '0.8',
    changefreq: 'monthly',
    images: projects.flatMap((project) =>
      project.gallery
        .filter((item) => item.src)
        .map((item) => ({ loc: item.src, title: `${project.title} - ${item.label}` })),
    ),
  },
  { path: '/contacto/', priority: '0.7', changefreq: 'monthly', images: [] },
  { path: '/chanchito/privacidad/', priority: '0.3', changefreq: 'yearly', images: [] },
];

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages
  .map(
    (page) => `  <url>
    <loc>${site.url}${page.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
${page.images
  .filter((image) => image.loc)
  .map(
    (image) => `    <image:image>
      <image:loc>${escapeXml(new URL(image.loc, site.url).toString())}</image:loc>
      <image:title>${escapeXml(image.title)}</image:title>
    </image:image>`,
  )
  .join('\n')}
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
