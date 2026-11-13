# 研究室Webサイト

Visual Information Laboratory のWebサイト。[Astro](https://astro.build/) で作った静的サイトで、日本語・英語・中国語の3言語に対応している。

## はじめかた

Node.js 22 以上が必要。

```bash
npm install      # 最初の1回だけ
npm run dev      # 開発用サーバーを起動 → http://localhost:4321/
npm run build    # 公開用ファイルを dist/ に出力
npm run preview  # dist/ の内容を手元で確認
```

## フォルダ構成

「内容」「部品」「ページ」「見た目の基準」を別フォルダに分けてある。文章や写真の更新では `src/data/` と `public/images/` 以外を触る必要はない。

```
public/images/        画像ファイル
src/
  data/               ★ 掲載内容（文章・メンバー・写真のパス）
    site.ts             研究室名、メニュー、フッター
    home.ts             Home
    research/           Research（1テーマ = 1ファイル）
    members.ts          Members
    lablife.ts          Lab Life
  i18n/               多言語対応
    config.ts           対応言語の一覧、共通関数
    ui.ts               見出しやボタンなどの固定文言
  components/         部品（ヘッダー、フッター、カードなど）
  layouts/            全ページ共通の土台
  pages/              ページ（URL と1対1で対応）
  styles/global.css   色・幅・フォントなどの基準
astro.config.mjs      公開先URLの設定
```

## 役割分担の例

担当ごとに触るファイルが分かれるので、同時に作業しても衝突しにくい。

| 担当 | 触る場所 |
|---|---|
| Home | `src/data/home.ts`, `src/pages/[lang]/index.astro` |
| Research | `src/data/research/`, `src/pages/[lang]/research/`, `ResearchCard.astro` |
| Members | `src/data/members.ts`, `src/pages/[lang]/members.astro` |
| Lab Life | `src/data/lablife.ts`, `src/pages/[lang]/lablife.astro`, `PhotoGrid.astro` |
| 共通部分・デザイン | `src/components/Header.astro`, `Footer.astro`, `src/layouts/`, `src/styles/global.css` |
| 翻訳 | `src/data/` 内の各テキストに `en` / `zh` を追加、`src/i18n/ui.ts` |

## よくある更新

### メンバーを入れ替える

`src/data/members.ts` の該当する学年に1行足す、または消す。

```ts
{ grade: 'M1', members: [{ name: { ja: '山田 太郎' } }, { name: { ja: '佐藤 花子' } }] },
```

### 研究テーマを追加する

1. `src/data/research/` の既存ファイルをコピーして新しいファイルを作る（例: `wood.ts`）
2. `slug`（URLになる名前）と内容を書き換える
3. `src/data/research/index.ts` で import して配列に足す

一覧ページと詳細ページは自動で増える。

### 写真を載せる

1. 画像を `public/images/` 以下に置く（例: `public/images/lablife/room.jpg`）
2. データファイルの `src` や `image` に `images/lablife/room.jpg` と書く

パスを書いていない間は「画像準備中」の枠が表示される。

### 翻訳を足す

テキストは `{ ja: '...' }` の形で書いてある。英語・中国語を足すと、その言語のページだけ切り替わる。足していない言語では日本語が表示される。

```ts
title: { ja: '医療', en: 'Medical imaging', zh: '医疗' },
```

### 色や幅を変える

`src/styles/global.css` の先頭にある変数（`--color-primary` など）を変更する。

## 未決定の項目

コード内に `TODO` と書いてある。

- 紹介スライド（`src/data/home.ts`）: ファンさんか Du 先生に確認
- フッターの部屋名と連絡先（`src/data/site.ts`）: 先生に確認
- イベントの3枚目の写真（`src/data/lablife.ts`）
- 研究テーマ・メンバー・写真の中身（現在は仮の文字）

## チームでの進め方

1. `main` ブランチは常に動く状態に保つ
2. 作業ごとにブランチを作る（例: `feature/members-page`）
3. `npm run build` が通ることを確認してからプルリクエストを出す
4. 他のメンバーが確認してから `main` に取り込む

## 公開

`npm run build` でできる `dist/` フォルダの中身をサーバーに置けば公開できる。

公開先が決まったら `astro.config.mjs` の `site` と `base` を書き換える。

- 大学サーバーのドメイン直下: `base: '/'`
- サブフォルダ（例: `https://example.ac.jp/~lab/`）: `base: '/~lab'`
- GitHub Pages（例: `https://ユーザー名.github.io/lab-website/`）: `base: '/lab-website'`
