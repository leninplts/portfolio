import { site } from '../data/site';

export const prerender = true;

export function GET() {
  return legacyRedirect('/portafolio/');
}

function legacyRedirect(to: string) {
  const canonical = new URL(to, site.url).toString();
  return new Response(
    `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${canonical}"><title>Redirigiendo...</title></head><body><a href="${to}">Ir a la nueva página</a></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
}
