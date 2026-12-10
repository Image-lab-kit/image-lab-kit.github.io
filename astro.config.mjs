import { defineConfig } from 'astro/config';

// 公開先に合わせてここだけ変更する。
//   site: 公開URLのドメイン部分
//   base: サブフォルダで公開する場合のパス（例: GitHub Pages なら '/リポジトリ名'）
//         ドメイン直下で公開する場合は '/' のまま
export default defineConfig({
  site: 'https://image-lab-kit.github.io',
  base: '/',
  trailingSlash: 'always',
});
