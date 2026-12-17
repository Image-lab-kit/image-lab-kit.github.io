// 検索エンジンに渡すページ一覧（/sitemap.xml）。研究テーマを増やすと自動で増える。
import type { APIRoute } from 'astro';
import { LOCALES, href } from '@/i18n/config';
import { RESEARCH } from '@/data/research';

const paths = ['', 'research', 'members', 'lablife', ...RESEARCH.map((r) => `research/${r.slug}`)];

export const GET: APIRoute = ({ site }) => {
  const urls = LOCALES.flatMap((lang) =>
    paths.map((path) => `  <url><loc>${new URL(href(lang, path), site).href}</loc></url>`),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};