import type { Localized } from './config';

// ボタンや見出しなど、ページ本文以外の固定文言。
// ヘッダーのメニュー名は全言語で英語表記（src/data/site.ts の NAV）。

export const UI = {
  // ページ見出し（ヘッダー以外は各言語で表示）
  headingResearch: { ja: '研究内容', en: 'Research' },
  headingMembers: { ja: 'メンバー', en: 'Members' },
  headingLabLife: { ja: 'ラボライフ', en: 'Lab Life' },

  // ホーム
  homeAbout: { ja: '研究について', en: 'About our research' },
  homeSlides: { ja: '研究室紹介スライド', en: 'Introduction slides' },

  // 研究テーマ詳細
  researchOverview: { ja: '概要', en: 'Overview' },
  researchThemes: { ja: '研究テーマ', en: 'Research themes' },
  researchPartners: { ja: '共同研究先', en: 'Collaborators' },
  researchMore: { ja: '詳しく見る', en: 'Read more' },
  researchBack: { ja: '研究内容一覧に戻る', en: 'Back to research' },

  // メンバー
  membersAdvisors: { ja: '指導教員', en: 'Faculty' },
  membersAlumni: { ja: '卒業生の進路（一部）', en: 'Alumni careers (selected)' },

  // ラボライフ
  lifeDaily: { ja: '普段の研究室', en: 'Daily life' },
  lifeEvents: { ja: 'イベント', en: 'Events' },
  lifeComments: { ja: 'メンバーからのコメント', en: 'Comments from members' },

  // フッター
  footerAccess: { ja: 'アクセス', en: 'Access' },
  footerContact: { ja: '連絡先', en: 'Contact' },

  // 共通
  preparing: { ja: '準備中', en: 'Coming soon' },
  imagePreparing: { ja: '画像準備中', en: 'Image coming soon' },
} satisfies Record<string, Localized>;
