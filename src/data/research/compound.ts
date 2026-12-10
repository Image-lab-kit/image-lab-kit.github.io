import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'compound',
  title: { ja: '化合物', en: 'Chemical Compounds' },
  summary: {
    ja: '植物成分の有効分子構造を解明するシステム',
    en: 'A system for elucidating the active molecular structures of plant constituents',
  },
  image: 'images/research/compound.png',
  overview: [
    {
      ja: 'ある疾患の治療に有効な化合物群には、共通する部分構造が含まれていることがあり、それが治療効果に関わっている可能性があります。本研究では、化合物を小さな単位に分けて比べることで、従来の方法では見つけにくかった有用な共通部分構造を抽出することを目指しています。得られた知見は、新しい薬の開発に向けた手がかりとして活用していきます。',
      en: 'Compounds that are effective in treating a particular disease sometimes share common substructures, which may contribute to their therapeutic effect. In this research, we aim to extract useful common substructures that are difficult to find with conventional methods, by breaking compounds into smaller units and comparing them. We will use the findings as clues for developing new drugs.',
    },
  ],
  themes: [
    {
      ja: 'フラグメント分割による化合物共通部分構造抽出に関する基礎的検討',
      en: 'A fundamental study on extracting common substructures of compounds through fragment decomposition',
    },
  ],
  partners: [],
};

export default topic;
