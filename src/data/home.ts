import type { Localized } from '@/i18n/config';

// ホームの内容。

export const HOME = {
  /** トップのバナー画像（public/ からのパス） */
  banner: {
    src: 'images/banner.png',
    alt: 'Visual Information Laboratory',
    width: 2172,
    height: 724,
  },

  /** 研究の説明文。段落ごとに1要素。 */
  description: [
    {
      ja: '複雑なデータから意味のある表現を引き出し、それを使って実世界のシステムを理解・予測・設計するにはどうすればよいか。本研究室では、この問いを軸に「視覚・構造情報の知能化」に取り組んでいます。画像処理、コンピュータビジョン、機械学習、ディープラーニング、マルチモーダル情報統合などの手法を用いて、データから特徴量を見つけ、分析や予測を経て、生成・設計へとつなげることを目指しています。',
      en: 'How can we extract meaningful representations from complex data and use them to understand, predict, and design real-world systems? Guided by this question, our laboratory works on making visual and structural information intelligent. Using image processing, computer vision, machine learning, deep learning, and multimodal information integration, we aim to discover features in data, carry them through analysis and prediction, and connect them to generation and design.',
    },
    {
      ja: '視覚情報の理解では、医用画像の解析、布地の3次元復元、木材の強度予測、ロボットビジョンなどの研究を進めています。',
      en: 'In understanding visual information, our research includes medical image analysis, 3D reconstruction of fabrics, wood strength prediction, and robot vision.',
    },
    {
      ja: '構造情報の理解と設計では、分子構造の解析、BRICSに基づくフラグメントの組み換え、生合成遺伝子クラスター（BGC）の予測と設計などに取り組んでいます。',
      en: 'In understanding and designing structural information, we work on molecular structure analysis, BRICS-based fragment recombination, and the prediction and design of biosynthetic gene clusters (BGCs).',
    },
  ] as Localized[],


  /**
   * 紹介スライド。TODO: ファンさんか Du 先生に確認。
   * 決まったら public/ にファイルを置いて、ここにパスを書く。
   *   画像の場合: { type: 'image', src: 'images/slide.png' }
   *   PDF の場合: { type: 'pdf', src: 'files/intro.pdf' }
   * 空（null）の間は「準備中」と表示される。
   */
  slides: null as null | { type: 'image' | 'pdf'; src: string },
};
