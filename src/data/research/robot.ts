import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'robot',
  title: { ja: 'ロボット（左官）' },
  summary: { ja: '左官職人の仕事を支援するための AI 左官ロボット開発' },
   image: 'images/research/robot.png',
  overview: [{ ja: '左官職人が長年の経験で身につけた技能には、言葉では説明しにくい「暗黙知」が多く含まれています。本研究では、職人の動作や視線などの情報をデータとして計測・分析し、機械学習を用いてその技能を生成・再現することで、暗黙知の抽出を目指しています。得られた知見は、ロボットアームと人が協働して作業するシステムの実現や、VRを利用した左官職人の技能習得の支援に活用していきます。' }],
  themes: [
    { ja: 'ロボットアームによる左官作業のための塗り付け領域認識システムの開発' },
    { ja: '左官職人の視野と鏝さばきに基づく深層予測学習を用いた縦塗り動作の自動生成'}
  ],
  partners: [{ ja: '（ここに共同研究先を書く）' }],
};

export default topic;
