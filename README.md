# kuga-portfolio

Vite + React + TypeScript で作るポートフォリオサイトです。Cloudflare Workers の静的アセットとして配信する構成です。

## ローカル開発

Node.js と npm を用意し、このディレクトリで実行します。

```sh
npm install
npm run dev
```

表示されたローカル URL をブラウザで開きます。画面の編集は `src/App.tsx` から始められます。

## 確認

```sh
npm run lint
npm run build
npm run preview
```

`npm run build` は TypeScript をチェックし、Cloudflare 用の成果物を `.cloudflare/output/` に生成します。`npm run preview` はビルド後の表示確認に使います。

## Cloudflare への公開

公開する段階で Cloudflare アカウントにログインし、次を実行します。

```sh
npx cf auth login
npm run deploy
```

Worker 名と SPA のルーティング設定は `cloudflare.config.ts` にあります。公開操作はこの手順を実行したときだけ行われます。
