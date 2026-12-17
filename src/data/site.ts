import type { Localized } from '@/i18n/config';

// サイト全体で共通の情報（研究室名・メニュー・フッター）。

export const SITE = {
  /** 研究室名（ヘッダー・フッターに表示） */
  name: 'Visual Information Laboratory',
  /** ブラウザのタブと検索結果に出るタイトル */
  title: {
    ja: 'Visual Information Laboratory｜京都工芸繊維大学 杜研究室',
    en: 'Visual Information Laboratory | Du Lab, Kyoto Institute of Technology',
  } as Localized,
  /** 検索結果などに出る説明文 */
  description: {
    ja: '京都工芸繊維大学 視覚情報研究室（Visual Information Laboratory）のサイトです。画像処理、コンピュータビジョン、ディープラーニングの研究を紹介しています。',
    en: 'Visual Information Laboratory at Kyoto Institute of Technology. We study image processing, computer vision, and deep learning.',
  } as Localized,
};

/** ヘッダーのメニュー。ラベルは全言語で英語・1文字目大文字。path は URL の一部。 */
export const NAV = [
  { label: 'Home', path: '' },
  { label: 'Research', path: 'research' },
  { label: 'Members', path: 'members' },
  { label: 'Lab Life', path: 'lablife' },
] as const;

/** フッター。TODO: 部屋名と連絡先は先生に確認して差し替える。 */
export const FOOTER = {
  contact: [
    { ja: '杜 偉薇 准教授', en: 'Du Weiwei' },
    { ja: 'duweiwei@kit.ac.jp' },
  ] as Localized[],
  access: [
    { ja: '〒606−8585 京都市左京区松ヶ崎橋上町7号館', en: 'Building 7, Hashikami-cho, Matsugasaki, Sakyo-ku, Kyoto 606-8585 JAPAN'},
    { ja: '305室(教員室)', en:'Room 305 (Faculty Office)' },
    { ja: '303室', en:'Room 303' },
    { ja: '306室', en:'Room 306' },
  ] as Localized[],
};
