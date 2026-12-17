# 研究室Webサイト

Visual Information Laboratory のWebサイト。[Astro](https://astro.build/) で作った静的サイトで、日本語・英語の2言語に対応している。

公開サイト: https://image-lab-kit.github.io/

## はじめかた

Node.js 22 以上が必要。

```bash
npm install      # 最初の1回だけ
npm run dev      # 開発用サーバーを起動 → http://localhost:4321/
npm run build    # 公開用ファイルを dist/ に出力
npm run preview  # dist/ の内容を手元で確認
```

Windows の PowerShell で「スクリプトの実行が無効」と出たら、`npm` を `npm.cmd` に変える。

## メンバーの更新

管理画面から行う。リポジトリへの書き込み権限が必要。

```bash
git switch master
git pull
npm run admin
```

1. http://localhost:4322/ を開く
2. メンバーを追加・修正・削除して「保存」を押す（まだ公開されない）
3. 「公開」を押し、変更の一覧を確認して「公開する」を押す
4. 2〜3分で公開サイトに反映される

終了するときは、ターミナルで `Ctrl + C` を押す。

## メンバー以外の更新

| 直したいもの | 場所 |
|---|---|
| Home の文章 | `src/data/home.ts` |
| 研究内容 | `src/data/research/` |
| Lab Life | `src/data/lablife.ts` |
| フッター・連絡先 | `src/data/site.ts` |
| 写真 | `public/images/` |

1. `master` を最新にして、作業用のブランチを作る
2. 直したら `npm run build` が通ることを確認する
3. プルリクエストを出し、他のメンバーが確認してからマージする

マージすると、自動で公開サイトに反映される。
