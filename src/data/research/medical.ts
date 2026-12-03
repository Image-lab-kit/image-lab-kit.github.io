import type { ResearchTopic } from './types';

const topic: ResearchTopic = {
  slug: 'medical',
  title: { ja: '医療', en: 'Medical Imaging' },
  summary: {
    ja: '医師を支援するための眼底画像の病変分析',
    en: 'Lesion analysis of fundus images to support physicians',
  },
  image: 'images/research/medical.png',
  overview: [
    {
      ja: '視覚は日常生活に欠かせない感覚であり、視覚障害を引き起こす眼疾患の診断や治療は重要な課題です。眼科の診療では医用画像や手術動画が広く活用されており、それらを自動で解析できれば、疾患の早期発見や異常検知を含む診断の支援や医師の教育に役立てられます。本研究室では、それらの医用画像のセグメンテーションや手術動画の工程認識に取り組んでいます。ただし、医用画像には撮影環境によるノイズが含まれることが多く、手術動画のアノテーションには多くの労力がかかります。そこで、深層学習を用いて認識精度の向上を目指しています。',
      en: 'Vision is an essential sense in daily life, and the diagnosis and treatment of eye diseases that cause visual impairment are important challenges. Medical images and surgical videos are widely used in ophthalmology, and analyzing them automatically can support diagnosis, including early detection of diseases and anomalies, as well as the training of physicians. Our laboratory works on segmentation of these medical images and phase recognition in surgical videos. However, medical images often contain noise caused by imaging conditions, and annotating surgical videos requires considerable effort. We therefore aim to improve recognition accuracy using deep learning.',
    },
  ],
  themes: [
    { ja: 'Hybrid Level Set for Medical Image Segmentation' },
    {
      ja: '眼底画像における毛細血管の自動検出',
      en: 'Automatic detection of capillaries in fundus images',
    },
    {
      ja: 'CNNに基づく深層学習モデルを用いた肺結節の良悪性CT画像診断',
      en: 'CT-based diagnosis of benign and malignant lung nodules using a CNN-based deep learning model',
    },
    {
      ja: 'CT画像上の肺結節の良悪性鑑別におけるTransformerを用いた深層学習モデルの検討',
      en: 'A study of Transformer-based deep learning models for distinguishing benign and malignant lung nodules on CT images',
    },
    {
      ja: 'Attention map を用いた眼底画像における実年齢推定の関連領域の検討',
      en: 'Investigating regions relevant to chronological age estimation in fundus images using attention maps',
    },
    {
      ja: 'NAT-Unet を用いた眼底画像のOD および OCの分割',
      en: 'Segmentation of the optic disc (OD) and optic cup (OC) in fundus images using NAT-Unet',
    },
  ],
  partners: [],
};

export default topic;
