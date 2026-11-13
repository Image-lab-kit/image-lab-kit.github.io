import type { ResearchTopic } from './types';
import robot from './robot';
import medical from './medical';
import imagePainting from './image-painting';
import compound from './compound';

// 研究テーマの一覧。ここに並べた順番でページに表示される。
// テーマを追加するとき:
//   1. このフォルダに既存ファイルをコピーして新しいファイルを作る（例: wood.ts）
//   2. 上で import して、下の配列に足す
// 一覧ページと詳細ページは自動で増える。

export const RESEARCH: ResearchTopic[] = [robot, medical, imagePainting, compound];

export type { ResearchTopic };
