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
  { name: { ja: '（氏名）' }, role: { ja: '（役職）' } },
];

/** 学生。上から順に表示される。学年ごと不要なら members を空配列 [] にすると非表示になる。 */
export const STUDENTS: { grade: string; members: Member[] }[] = [
  { grade: 'D', members: [{ name: { ja: '（氏名）' } }] },
  { grade: 'M2', members: [{ name: { ja: '（氏名）' } }] },
  { grade: 'M1', members: [{ name: { ja: '（氏名）' } }] },
  { grade: 'B4', members: [{ name: { ja: '（氏名）' } }] },
];

/** 卒業生の進路（一部）。社名を並べる。 */
export const ALUMNI_CAREERS: Localized[] = [
  { ja: '（社名）' },
  { ja: '（社名）' },
  { ja: '（社名）' },
];
