import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'compound',
  title: { ja: '化合物', en: 'Chemical Compounds' },
  summary: {
    ja: '植物成分の有効分子構造を解明するシステム',
    en: 'A system for elucidating the active molecular structures of plant constituents',
  },
  image: 'images/research/compound.png',
  overview: [{ ja: '（ここに概要を書く）' }],
  themes: [
    {
      ja: 'フラグメント分割による化合物共通部分構造抽出に関する基礎的検討',
      en: 'A fundamental study on extracting common substructures of compounds through fragment decomposition',
    },
  ],
  partners: [],
};

export default topic;
