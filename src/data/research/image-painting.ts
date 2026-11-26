import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'image-painting',
  title: { ja: 'イメージペインティング' },
  summary: { ja: '長年にわたり損傷した美術品のディジタル補完' },
   image: 'images/research/image-painting.png',
  overview: [{ ja: '（ここに概要を書く）' }],
  themes: [
    { ja: 'Vanishing Point Estimation-Based Geometric Analysis for Architectural Element Segmentation' },
    { ja: '補完された単視点反復画像の3D再構成' },
    { ja: '補助線を用いたマスク最適化による画像補完' },
    { ja: '類似構造を含む1枚画像の深度マップ推定および3次元画像生成' },
    { ja: '絵画向け室内レイアウト推定における構造線と疑似絵画の活用' },
    { ja: 'スタイル変換を用いたパッチ重み付け型TransformerによるImage Outpainting' }
  ],
  partners: [{ ja: '（ここに共同研究先を書く）' }],
};

export default topic;
