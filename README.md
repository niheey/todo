# 初期構築の前に行うこと

## package.json の更新

packageManager の固定と、必要scriptの登録

```
{
  "packageManager": "pnpm@9.x.x",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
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
  - https://github.com/niheey/todo/blob/main/.gitignore
- .vscode/settings.json の設定
  - https://github.com/niheey/todo/blob/main/.vscode/settings.json
- next.config.js の設定
  - https://github.com/niheey/todo/blob/main/next.config.mjs

## 安全に開発するための設定

```
pnpm add server-only
```

インストール後、DB操作するファイルには `import 'server-only';` をつけて不用意なimportをさせない。

## node周りの設定

.node-version / .nvmrc を使ったバージョンの固定（要検討）
＊package.jsonのpackageManagerと機能がかぶってそう

# 初期構築で行うこと

## 以下のstyleを忘れずに

https://github.com/niheey/todo/blob/main/src/global.css

- 半角英数がtableを突き破るのを防ぐ

## ログイン & CRAD & 検索 & ページネーション のお手本実装をする

ログイン機能付きブログを作る。

- フォルダ構成
  - post, userのファイルを分けて管理できるようにする
    - schemaファイルも分ける、apiファイルも分ける。など
    - あとから分割は大変
- 認証
  - ログイン時のtokenはAuth.jsに任せるかJWT方式で行う。
    - algorithm は明記する。攻撃の対象になりうるらしい。
  - middleware層で未ログイン時には新規作成画面、編集画面にはアクセスさせない
  - DB操作を行うファイル、関数には `import 'server-only';` をつける
  - UI: ログイン時にヘッダーにユーザー名を表示。ログアウトでは表示しない
    - 取得したユーザー情報がstateに即時反映されるかの確認）
  - UI: server action は `actions.ts` に書き出し `"use server"` をつける
- CRAD
  - Create
    - authChack忘れずに
    - title, contents, authorId, createdAt, updatedAtを入れる
    - createdAt, updatedAt はISO形式で入れる
    - UI: title, contents 未入力で送信するとエラーが表示される（zodを使う）
    - 一覧に遷移した時に更新が反映されているか？
  - Read
    - getAll なのか search なのか getById なのか意識したメソッドを作る。
    - DB操作は1回（N+1）
    - response には author.password を含めないように配慮
    - UI: authorも表示される
  - Update
    - authChack忘れずに
    - response には author.password を含めないように配慮
    - 自分の記事だけ更新できる
      - APIに直接リクエストがあった場合は曖昧なエラーを返す。
    - updatedAt はISO形式で入れる
    - DB操作は1回（N+1）
    - UI: title, contents 未入力で送信するとエラーが表示される（zodを使う））
    - 一覧、詳細画面に遷移した時に更新が反映されているか？
  - Delete
    - authChack忘れずに
    - 自分の記事だけ削除できる。
      - APIに直接リクエストがあった場合は曖昧なエラーを返す。
    - 物理削除でいい
      - 論理削除するぐらいなら削除済み記事tableを用意する
    - DB操作は1回（N+1）
    - 一覧に遷移した時に更新が反映されているか？詳細画面に遷移した時に404になるか？
  - 検索
    - フリーワード検索でいい
    - 検索結果の件数を表示。
    - 検索結果は5件ずつ、ページネーション付きで表示する。
    - ページネーションは [1][2][3] のような方式。
      - [前へ][次へ]の方式ではない

## レビュー観点

- 上記CRAD処理の基本が守られていること。
  - [ ] 上記基本が守られている。
  - [ ] ログイン時、未ログイン時にmiddlewareでの制御はできている。
  - [ ] キャッシュの更新: revalidatePath を使って、更新後に最新のデータを取得し直す設定になっている。
- server only, use server, use client, が適切に記載されていること。
  - [ ] app/\*/page.tsx には 'use client' がついていないこと。
    - 基本は Server Component にし、動きが必要なパーツだけを components/ から呼び出すのが正解。
  - [ ] component の場合、直接 DB や外部 API（秘密鍵が必要なもの）を叩いていないこと。
    - それは Server Actions 経由で行うべき。
    - 厳密には違うがルールが複雑になるので、Server Actions を経由するルールを徹底した方が良さそう（要検討）
  - [ ] Server Actions のファイルに `'use server'` が記載されていること。authCheck、バリデーションがあること。
    - Server Action は実質「公開 API エンドポイント」と同じなので、認証チェックは必須です。
  - [ ] DB操作を行う関数は `import 'server-only';` が記載されたファイルに書き出されていること。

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
