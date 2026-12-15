/* ============================================================
   content.ts — helpers for the content files in src/content.
   Those files are written by the MIHLab Hub (Website → Publish).
   "asset:assets/uploads/x.jpg" points at an image in src/assets;
   "icon:Sparkles" points at an icon imported by the page;
   anything else is used as written (e.g. /hub-uploads/photo.jpg).
   ============================================================ */

const ASSETS = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,gif,svg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export function img(value: string): string {
  if (typeof value !== 'string') return value as any;
  if (value.startsWith('asset:')) return ASSETS['/src/' + value.slice(6)] ?? value.slice(6);
  return value;
}

export function hydrate<T = any>(value: any, icons: Record<string, any> = {}): T {
  if (typeof value === 'string') {
    if (value.startsWith('icon:')) return (icons[value.slice(5)] ?? null) as T;
    if (value.startsWith('asset:')) return img(value) as T;
    return value as T;
  }
  if (Array.isArray(value)) return value.map((v) => hydrate(v, icons)) as T;
  if (value && typeof value === 'object') {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) out[k] = hydrate(v, icons);
    return out;
  }
  return value;
}
