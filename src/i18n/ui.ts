import type { Localized } from './config';

// ボタンや見出しなど、ページ本文以外の固定文言。
// ヘッダーのメニュー名は全言語で英語表記（src/data/site.ts の NAV）。

export const UI = {
  // ページ見出し（ヘッダー以外は各言語で表示）
  headingResearch: { ja: '研究内容', en: 'Research', zh: '研究内容' },
  headingMembers: { ja: 'メンバー', en: 'Members', zh: '成员' },
  headingLabLife: { ja: 'ラボライフ', en: 'Lab Life', zh: '研究室生活' },

  // ホーム
  homeAbout: { ja: '研究について', en: 'About our research', zh: '研究简介' },
  homeSlides: { ja: '研究室紹介スライド', en: 'Introduction slides', zh: '研究室介绍' },

  // 研究テーマ詳細
  researchOverview: { ja: '概要', en: 'Overview', zh: '概要' },
  researchThemes: { ja: '研究テーマ', en: 'Research themes', zh: '研究课题' },
  researchPartners: { ja: '共同研究先', en: 'Collaborators', zh: '合作研究单位' },
  researchMore: { ja: '詳しく見る', en: 'Read more', zh: '查看详情' },
  researchBack: { ja: '研究内容一覧に戻る', en: 'Back to research', zh: '返回研究内容' },

  // メンバー
  membersAdvisors: { ja: '指導教員', en: 'Faculty', zh: '指导教师' },
  membersAlumni: { ja: '卒業生の進路（一部）', en: 'Alumni careers (selected)', zh: '毕业生去向（部分）' },

  // ラボライフ
  lifeDaily: { ja: '普段の研究室', en: 'Daily life', zh: '研究室日常' },
  lifeEvents: { ja: 'イベント', en: 'Events', zh: '活动' },
  lifeComments: { ja: 'メンバーからのコメント', en: 'Comments from members', zh: '成员留言' },

  // フッター
  footerAccess: { ja: 'アクセス', en: 'Access', zh: '交通' },
  footerContact: { ja: '連絡先', en: 'Contact', zh: '联系方式' },

  // 共通
  preparing: { ja: '準備中', en: 'Coming soon', zh: '准备中' },
  imagePreparing: { ja: '画像準備中', en: 'Image coming soon', zh: '图片准备中' },
} satisfies Record<string, Localized>;
