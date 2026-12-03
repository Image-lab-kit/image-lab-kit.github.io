import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'image-painting',
  title: { ja: 'イメージペインティング', en: 'Image Painting' },
  summary: {
    ja: '長年にわたり損傷した美術品のディジタル補完',
    en: 'Digital restoration of artworks damaged over many years',
  },
  image: 'images/research/image-painting.png',
  overview: [
    {
      ja: '京都府北部の丹後地方には、伝統工芸品「丹後ちりめん」が受け継がれていますが、その生産規模は年々縮小しています。本研究室では、画像生成などの技術を用いて丹後ちりめんをデジタル化し、AR・VR空間で活用できるようにすることを目指しています。',
      en: 'The Tango region in northern Kyoto Prefecture has long preserved Tango Chirimen, a traditional silk crepe, but its production has been shrinking year by year. Our laboratory aims to digitize Tango Chirimen using techniques such as image generation, so that it can be used in AR and VR spaces.',
    },
    {
      ja: '近年、拡張現実（AR）技術の発展に伴い、3次元空間で扱うコンテンツをより高品質に生成する技術が求められています。本研究室では、建築遺産や絵画などの構造を3次元空間上に再現することを目指しています。',
      en: 'With recent advances in augmented reality (AR), there is a growing need for techniques that generate higher-quality content for 3D spaces. Our laboratory aims to reconstruct the structures of architectural heritage, paintings, and similar works in 3D space.',
    },
  ],
  themes: [
    { ja: 'Vanishing Point Estimation-Based Geometric Analysis for Architectural Element Segmentation' },
    {
      ja: '補完された単視点反復画像の3D再構成',
      en: '3D reconstruction of completed single-view repetitive images',
    },
    {
      ja: '補助線を用いたマスク最適化による画像補完',
      en: 'Image inpainting through mask optimization using auxiliary lines',
    },
    {
      ja: '類似構造を含む1枚画像の深度マップ推定および3次元画像生成',
      en: 'Depth map estimation and 3D image generation from a single image containing similar structures',
    },
    {
      ja: '絵画向け室内レイアウト推定における構造線と疑似絵画の活用',
      en: 'Using structural lines and pseudo-paintings for indoor layout estimation in paintings',
    },
    {
      ja: 'スタイル変換を用いたパッチ重み付け型TransformerによるImage Outpainting',
      en: 'Image outpainting with a patch-weighted Transformer using style transfer',
    },
  ],
  partners: [],
};

export default topic;
