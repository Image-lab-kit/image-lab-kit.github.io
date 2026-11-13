import type { Localized } from '@/i18n/config';

// ラボライフの内容。写真は public/images/lablife/ に置いて src にパスを書く。
// src を書かない間は「画像準備中」の枠が出る。

export interface Photo {
  src?: string;
  caption: Localized;
}

/** 普段の研究室（写真 + ひとことコメント） */
export const DAILY: Photo[] = [
  { caption: { ja: '（コメント）' } },
  { caption: { ja: '（コメント）' } },
  { caption: { ja: '（コメント）' } },
];

/** イベント。TODO: 3枚目がほしい。 */
export const EVENTS: Photo[] = [
  { caption: { ja: '（イベント名）' } },
  { caption: { ja: '（イベント名）' } },
];

/** メンバーからのコメント。空配列 [] の間は見出しごと表示されない。 */
export const COMMENTS: { text: Localized; by: Localized }[] = [];
