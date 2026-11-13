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
      ja: '人間が外界から得る視覚情報を全て理解し、さらに、新しい知見を導くことは難しいです。本研究分野では、信号・画像処理、パターン認識、コンピュータービジョンおよび機械学習であるディープラーニング手法を利用し、得られた視覚情報を専門家に支援する研究をしています。',
    },
    {
      ja: '具体的には(1)木材強度を研究する専門家に支援するための丸太特徴量の抽出及び木の強度の推測、(2)芸術家に支援するための長年にわたる損傷した美術品のディジタル補完、(3)医師に支援するための眼底画像の病変分析、(4)左官職人の仕事を支援するための AI 左官ロボット開発、及び(5)植物成分の有効分子構造を解明するシステムなどの研究を進めています。',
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
