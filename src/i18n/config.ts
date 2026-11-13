// 多言語対応の土台。言語を増やすときは LOCALES と LANG_LABELS に1行ずつ足す。

export const LOCALES = ['ja', 'en', 'zh'] as const;
export type Lang = (typeof LOCALES)[number];

export const DEFAULT_LANG: Lang = 'ja';

/** 言語切替メニューに表示する名前 */
export const LANG_LABELS: Record<Lang, string> = {
  ja: '日本語',
  en: 'English',
  zh: '中文',
};

/**
 * 多言語テキスト。日本語は必須、他の言語は任意。
 * 未翻訳の言語では日本語がそのまま表示される（＝日本語版のコピー）。
 */
export type Localized = { ja: string } & Partial<Record<Exclude<Lang, 'ja'>, string>>;

/** 指定言語のテキストを返す。未翻訳なら日本語を返す。 */
export function t(text: Localized, lang: Lang): string {
  return text[lang] ?? text.ja;
}

/** サイト内リンクを作る。例: href('en', 'research') → /en/research/ */
export function href(lang: Lang, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\/|\/$/g, '');
  return clean ? `${base}/${lang}/${clean}/` : `${base}/${lang}/`;
}

/** public/ 以下のファイル（画像など）へのパスを作る。例: asset('images/banner.png') */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** 各ページの getStaticPaths で使う。全言語ぶんのページを生成する。 */
export function langPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}
