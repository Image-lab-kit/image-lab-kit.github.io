import type { Localized } from '@/i18n/config';

// メンバー情報。年度が変わったらこのファイルだけ更新する。
// 名前はフルネームで書く。英語表記があれば { ja: '...', en: '...' } と足す。
/** 研究分野。src/data/research/ の slug と同じ名前にする。 */
export type Field = 'medical' | 'image-painting' | 'compound' | 'robot';

export interface Member {
  name: Localized;
  /** 役職など（指導教員のみ使用） */
  role?: Localized;
  /** 研究分野タグ */
  field?: Field;
  /** 研究内容の一文。書いていない間は表示されない。 */
  research?: Localized;
}

/** 指導教員 */
export const ADVISORS: Member[] = [
  { name: { ja: '杜 偉薇', en: 'Du Weiwei' }, role: { ja: '准教授' , en: 'Associate Professor' } },
];

/** 学生。上から順に表示される。学年ごと不要なら members を空配列 [] にすると非表示になる。 */
export const STUDENTS: { grade: string; label: Localized; members: Member[] }[] = [
  {
    grade: 'D',
    label: { ja: '博士課程（D）', en: 'Doctoral students (D)' },
    members: [
      { name: { ja: 'Md Sahiqur Rahman' }, field: 'medical' },
    ],
  },
  {
    grade: 'M2',
    label: { ja: '修士2年（M2）', en: "Master's 2nd year (M2)" },
    members: [
      { name: { ja: '池田 絢', en: 'Ikeda Hiroshi' }, field: 'image-painting' },
      { name: { ja: '大紺 俊介', en: 'Okon Shunsuke' }, field: 'medical' },
      { name: { ja: 'Fang Wei' }, field: 'medical' },
      { name: { ja: 'Rada Chiamjinnawat' }, field: 'compound' },
    ],
  },
  {
    grade: 'M1',
    label: { ja: '修士1年（M1）', en: "Master's 1st year (M1)" },
    members: [
      { name: { ja: '藤村 快吏', en: 'Fujimura Kairi' }, field: 'robot' },
      { name: { ja: '飯村 圭太郎', en: 'Iimura Keitaro' }, field: 'image-painting' },
      { name: { ja: 'Barlykov Beket' }, field: 'medical' },
      { name: { ja: 'Sun Junbo' }, field: 'robot' },
    ],
  },
  {
    grade: 'B4',
    label: { ja: '学部4年（B4）', en: 'Undergraduate 4th year (B4)' },
    members: [
      { name: { ja: '堀田 幸太郎', en: 'Horita Kotaro' }, field: 'medical' },
      { name: { ja: '田中 奏絵', en: 'Tanaka Kanae' }, field: 'robot' },
      { name: { ja: '大川 翔也', en: 'Okawa Shoya' }, field: 'robot' },
      { name: { ja: '水野 皓士', en: 'Mizuno Hiroto' }, field: 'image-painting' },
      { name: { ja: '西山 千陽', en: 'Nishiyama Chiharu' }, field: 'medical' },
    ],
  },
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
