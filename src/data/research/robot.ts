import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'robot',
  title: { ja: 'ロボット（左官）', en: 'Robotics (Plastering)' },
  summary: {
    ja: '左官職人の仕事を支援するための AI 左官ロボット開発',
    en: 'Developing AI plastering robots to support the work of skilled plasterers',
  },
  image: 'images/research/robot.png',
  overview: [
    {
      ja: '左官職人が長年の経験で身につけた技能には、言葉では説明しにくい「暗黙知」が多く含まれています。本研究では、職人の動作や視線などの情報をデータとして計測・分析し、機械学習を用いてその技能を生成・再現することで、暗黙知の抽出を目指しています。得られた知見は、ロボットアームと人が協働して作業するシステムの実現や、VRを利用した左官職人の技能習得の支援に活用していきます。',
      en: 'The skills that plasterers acquire through years of experience contain a great deal of tacit knowledge that is difficult to put into words. In this research, we measure and analyze data such as craftsmen’s movements and gaze, and use machine learning to generate and reproduce their skills, with the aim of extracting this tacit knowledge. We will apply the findings to systems in which robot arms and people work together, and to VR-based support for learning plastering skills.',
    },
  ],
  themes: [
    {
      ja: 'ロボットアームによる左官作業のための塗り付け領域認識システムの開発',
      en: 'Development of a coating-area recognition system for robotic-arm plastering',
    },
    {
      ja: '左官職人の視野と鏝さばきに基づく深層予測学習を用いた縦塗り動作の自動生成',
      en: 'Automatic generation of vertical plastering motions using deep predictive learning based on plasterers’ visual field and trowel handling',
    },
  ],
  partners: [],
};

export default topic;
