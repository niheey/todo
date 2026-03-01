# 初期構築の前に行うこと

## package.json の更新

packageManager の固定と、必要scriptの登録

```
{
  "packageManager": "pnpm@9.x.x",
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "typecheck": "tsc --noEmit"
    "format": "prettier --check .",
    "format:fix": "prettier --write .",
  }
}
```

## 設定ファイルの作成＆更新

```
pnpm add -D prettier eslint-config-prettier @eslint/js @next/eslint-plugin-next eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-unused-imports typescript-eslint
```

- prettierrc を以下に設定
  - https://github.com/niheey/todo/blob/main/.prettierrc
- eslint.config.mjs を以下に設定
  - https://github.com/niheey/todo/blob/main/eslint.config.mjs
- tsconfig.json を以下に設定
  - https://github.com/niheey/todo/blob/main/tsconfig.json
- .gitignore の設定
  - AIに聞く
- .vscode/settings.json の設定
  - https://github.com/niheey/todo/blob/main/.vscode/settings.json
- next.config.js の設定
  - reactStrictMode: true の確認。

## node周りの設定

.node-version / .nvmrc を使ったバージョンの固定

# 初期構築で行うこと

## どのファイルからでもいいので以下のstyleを忘れずに

https://github.com/niheey/todo/blob/main/src/global.css

- 半角英数がtableを突き破るのを防ぐ

## ログイン & CRAD & 検索 & ページネーション のお手本実装をする

ログイン機能付きブログでいい

- schemaファイル、apiファイル
  - post, userのファイルを分けて管理できるようにする
- 認証
  - ログイン時のtokenはAuth.jsに任せるかJWT方式で行う。
- CRAD
  - Create
    - authChack忘れずに
    - createdAt, updatedAt はISO形式で入れる
  - Read
    - getAll なのか search なのか getById なのか意識したメソッドを作る。
    - DB操作は1回（N+1）
  - Update
    - authChack忘れずに
    - 自分の記事だけ更新できる
    - updatedAt はISO形式で入れる
    - DB操作は1回（N+1）
  - Delete
    - authChack忘れずに
    - 自分の記事だけ削除できる
    - DB操作は1回（N+1）

## リファクタ

# 初期構築が終わったら

- .env を元に .env.example を作る
- DBのseedファイルの準備
- package.json の dependencies と devDependencies の使い分けが適切かをAIに確認
- 不要なファイルの削除（npx create-next-app などで自動生成されたファイルの削除）
- Readme.md の更新。以下の目次を目安に整理する
  - 環境構築
    - 初回準備
      - cp .env.example .env を忘れずに書く
    - 2回目以降（通常の開発）
  - Tips
    - DB更新時に反映する手順
    - DBをブラウザで確認する方法
