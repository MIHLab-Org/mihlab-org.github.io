/* ============================================================
   routeMeta.tsx — per-page title and description.
   Sets <title>, the meta description, Open Graph tags and the
   canonical link for each route. scripts/prerender.mjs captures
   the result, so search engines and AI crawlers see the right
   title for every page without running JavaScript.
   ============================================================ */
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import _C from '@/content/seo.json';
import { hydrate, img } from '@/lib/content';
const C: any = _C;
const T: Record<string, string> = C.text;
const ICONS: Record<string, any> = {  };



export const SITE = 'https://mihlab.org';
const DEFAULT_TITLE = hydrate(C.data.DEFAULT_TITLE, ICONS);

export const ROUTE_META: Record<string, { title: string; description: string }> = hydrate(C.data.ROUTE_META, ICONS);

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const meta = ROUTE_META[path] ?? ROUTE_META['/'];
    const url = SITE + (path === '/' ? '/' : path + '/'); // GitHub Pages serves /x as /x/
    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', url);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = url;
  }, [pathname]);
  return null;
}
