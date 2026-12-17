# 研究室Webサイト

Visual Information Laboratory のWebサイト。[Astro](https://astro.build/) で作った静的サイトで、日本語・英語の2言語に対応している。

## はじめかた

Node.js 22 以上が必要。

```bash
npm install      # 最初の1回だけ
npm run dev      # 開発用サーバーを起動 → http://localhost:4321/
npm run build    # 公開用ファイルを dist/ に出力
npm run preview  # dist/ の内容を手元で確認
```

## 更新の仕方
```
git switch master
git pull
npm.cmd run admin
```
これで　http://localhost:4322/ で直して「保存」し、最後に「公開」を押す。
