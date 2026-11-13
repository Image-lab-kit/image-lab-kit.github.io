import type { Localized } from '@/i18n/config';

/** 研究テーマ1件ぶんのデータ形式 */
export interface ResearchTopic {
  /** URL に使う名前（半角英数字とハイフン）。例: /ja/research/robot/ */
  slug: string;
  /** テーマ名 */
  title: Localized;
  /** 一覧ページに出す1行の説明 */
  summary: Localized;
  /** 画像（public/ からのパス）。未設定なら「画像準備中」の枠が出る。 */
  image?: string;
  /** 詳細ページ「概要」の本文。段落ごとに1要素。 */
  overview: Localized[];
  /** 詳細ページ「研究テーマ」の箇条書き */
  themes: Localized[];
  /** 詳細ページ「共同研究先」の箇条書き。なければ空配列 [] にすると見出しごと消える。 */
  partners: Localized[];
}
