import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'medical',
  title: { ja: '医療' },
  summary: { ja: '医師を支援するための眼底画像の病変分析' },
   image: 'images/research/medical.png',
  overview: [{ ja: '（ここに概要を書く）' }],
  themes: [
    { ja: 'Hybrid Level Set for Medical Image Segmentation ' },
    { ja: '眼底画像における毛細血管の自動検出' },
    { ja: 'CNNに基づく深層学習モデルを用いた肺結節の良悪性CT画像診断' },
    { ja: 'CT画像上の肺結節の良悪性鑑別におけるTransformerを用いた深層学習モデルの検討' },
    { ja: 'Attention map を用いた眼底画像における実年齢推定の関連領域の検討' },
    { ja: 'NAT-Unet を用いた眼底画像のOD および OCの分割' }
  ],
  partners: [{ ja: '（ここに共同研究先を書く）' }],
};

export default topic;
