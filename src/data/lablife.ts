import type { Localized } from '@/i18n/config';

// ラボライフの内容。写真の置き場所:
//   普段の研究室 → public/images/lablife/daily/
//   イベント     → public/images/lablife/events/
// src には public/ より後ろのパスを書く。例: src: 'images/lablife/daily/room.jpg'
// src を書かない間は「画像準備中」の枠が出る。

export interface Photo {
  src?: string;
  caption: Localized;
}

/** 普段の研究室（写真 + ひとことコメント） */
export const DAILY: Photo[] = [
  {
    src: 'images/lablife/daily/photo1.jpg',
    caption: {
      ja: '週に1回チームごとにミーティングを行います。',
      en: 'Each team holds a meeting once a week.',
    },
  },
  {
    src: 'images/lablife/daily/photo2.jpg',
    caption: {
      ja: '週に1回勉強会があります。B4と院生で分かれて行います。',
      en: 'We hold a weekly study session, with separate groups for fourth-year undergraduates and graduate students.',
    },
  },
  {
    src: 'images/lablife/daily/photo3.jpg',
    caption: {
      ja: 'ここでみんなで話したりゲームしたりします。',
      en: 'This is where we hang out, chat, and play games together.',
    },
  },
];

/** イベント。TODO: 3枚目がほしい。 */
export const EVENTS: Photo[] = [
  {
    src: 'images/lablife/events/event1.jpg',
    caption: { ja: '和歌山旅行', en: 'Trip to Wakayama' },
  },
  {
    src: 'images/lablife/events/event2.jpg',
    caption: { ja: '淡路島ドライブ', en: 'Drive to Awaji Island' },
  },
];

/** メンバーからのコメント。空配列 [] の間は見出しごと表示されない。 */
export const COMMENTS: { text: Localized; by: Localized }[] = [];