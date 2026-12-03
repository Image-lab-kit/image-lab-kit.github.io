import type { Localized } from '@/i18n/config';

// メンバー情報。年度が変わったらこのファイルだけ更新する。
// 名前はフルネームで書く。英語・中国語表記があれば { ja: '...', en: '...', zh: '...' } と足す。

export interface Member {
  name: Localized;
  /** 役職など（指導教員のみ使用） */
  role?: Localized;
}

/** 指導教員 */
export const ADVISORS: Member[] = [
  { name: { ja: '杜 偉薇' }, role: { ja: '准教授' } },
];

/** 学生。上から順に表示される。学年ごと不要なら members を空配列 [] にすると非表示になる。 */
export const STUDENTS: { grade: string; members: Member[] }[] = [
  {
    grade: 'D',
    members: [
      { name: { ja: 'Md Sahiqur Rahman' } },
    ],
  },
  {
    grade: 'M2',
    members: [
      { name: { ja: '池田 絢' } },
      { name: { ja: '大紺 俊介' } },
      { name: { ja: 'Fang Wei' } },
      { name: { ja: 'Rada Chiamjinnawat' } },
    ],
  },
  {
    grade: 'M1',
    members: [
      { name: { ja: '藤村 快吏'} },
      { name: { ja: '飯村 圭太郎'} },
      { name: { ja: 'Barlykov Beket'} },
      { name: { ja: 'Sun Junbo'} }
    ],
  },
  {
    grade: 'B4',
    members: [
      { name: { ja: '堀田 幸太郎' } },
      { name: { ja: '田中 奏絵' } },
      { name: { ja: '大川 翔也' } },
      { name: { ja: '水野 皓士' } },
      { name: { ja: '西山千陽' } }
    ],
  },
];

/** 卒業生の進路（一部）。社名を並べる。 */
export const ALUMNI_CAREERS: Localized[] = [
  { ja: 'クボタ' },
  { ja: 'ソニー' },
  { ja: 'NTTドコモ' },
  { ja: 'SCREEN' },
  { ja: 'トヨタ' },
  { ja: 'オプテックス' },
  { ja: 'スクエアエニックス' }
];
