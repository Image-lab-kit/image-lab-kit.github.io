import type { Localized } from '@/i18n/config';
import membersJson from './members.json';

// メンバーのデータは members.json にある。このファイルは表示用に並べ替えるだけ。

/** 研究分野。src/data/research/ の slug と同じ名前にする。 */
export type Field = 'medical' | 'image-painting' | 'compound' | 'robot';

/** 区分。faculty は教員。 */
export type Category = 'faculty' | 'D' | 'M2' | 'M1' | 'B4';

export interface Member {
  id: string;
  name: Localized;
  category: Category;
  /** 役職（教員のみ使用） */
  role?: Localized;
  /** 研究分野タグ */
  field?: Field;
  /** 研究内容の一文。書いていない間は表示されない。 */
  research?: Localized;
  /** active = 在籍、graduated = 卒業（ページに表示されない） */
  status: 'active' | 'graduated';
  /** 同じ区分の中での表示順 */
  order: number;
}

const MEMBERS = membersJson as Member[];

/** 在籍中の人を、区分ごとに表示順で取り出す */
function pick(category: Category): Member[] {
  return MEMBERS.filter((m) => m.category === category && m.status === 'active').sort(
    (a, b) => a.order - b.order,
  );
}

/** 指導教員 */
export const ADVISORS: Member[] = pick('faculty');

/** 学生。上から順に表示される。 */
export const STUDENTS: { grade: string; label: Localized; members: Member[] }[] = [
  { grade: 'D', label: { ja: '博士課程（D）', en: 'Doctoral students (D)' }, members: pick('D') },
  { grade: 'M2', label: { ja: '修士2年（M2）', en: "Master's 2nd year (M2)" }, members: pick('M2') },
  { grade: 'M1', label: { ja: '修士1年（M1）', en: "Master's 1st year (M1)" }, members: pick('M1') },
  { grade: 'B4', label: { ja: '学部4年（B4）', en: 'Undergraduate 4th year (B4)' }, members: pick('B4') },
];

/** 卒業生の進路（一部）。社名を並べる。 */
export const ALUMNI_CAREERS: Localized[] = [
  { ja: 'クボタ', en: 'Kubota' },
  { ja: 'ソニー', en: 'Sony' },
  { ja: 'NTTドコモ', en: 'NTT DOCOMO' },
  { ja: 'SCREEN' },
  { ja: 'トヨタ', en: 'Toyota' },
  { ja: 'オプテックス', en: 'OPTEX' },
  { ja: 'スクウェア・エニックス', en: 'Square Enix' },
];
