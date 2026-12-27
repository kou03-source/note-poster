# note-poster v1.3（Note投稿くん）

Claude Code 用のスキル／コマンド集です。テーマを渡すだけで **リサーチ → 記事執筆 → 図解・サムネイル生成 → note.com へ下書き投稿** までを自動で行います。

- 記事生成スキル: `note-draft`（コマンド `/note-draft`）
- 画像生成スキル: `nanobanana2`（コマンド `/nanobanana2`）
- note.com への投稿: `scripts/publish-hybrid.js`（Playwright によるブラウザ自動操作）

> 🔑 **利用にはアクティベーションキーが必要です。** 取得方法は「[アクティベーション](#アクティベーション)」を参照してください。
>
> ⚠️ 非公式ツールです。note.com の規約・利用条件はご自身で確認のうえ、自己責任でご利用ください。

---

## 必要なもの

| 項目 | 要件 |
|------|------|
| OS | Windows 10/11（macOS / Linux でもほぼ動作） |
| Node.js | 18 以上 |
| Python | 3.10 以上（画像生成で使用） |
| Claude Code | ローカルの CLI 版（Web UI 不可） |
| Gemini API キー | https://aistudio.google.com/apikey で取得 |
| note.com アカウント | ログイン用 |

---

## フォルダ構成

```
完全版note/
└─ note-poster-v1.3/
   └─ Note投稿くん/            ← Claude Code はこのフォルダを開く
      ├─ .claude/commands/
      │   ├─ note-draft.md      … /note-draft コマンド本体
      │   └─ nanobanana2.md     … /nanobanana2 コマンド本体
      ├─ license-public.key     … Ed25519 公開鍵（キーの検証に使用）
      ├─ purchase.json          … 未認証時に案内する購入先（メール連絡先）
      ├─ scripts/
      │   ├─ license.js         … ライセンス検証 / activate コマンド
      │   ├─ login-note.js      … note.com ログイン＆セッション保存
      │   ├─ cookies-to-state.js… cookies.txt → storageState 変換
      │   └─ publish-hybrid.js  … 記事を note.com に下書き/投稿
      ├─ skill/
      │   ├─ note-draft/SKILL.md
      │   └─ nanobanana2/       … requirements.txt, scripts/*.py
      ├─ package.json
      └─ .env.example
```

---

## 導入手順

### 1. リポジトリを取得

```bash
git clone https://github.com/kou03-source/note-poster.git
cd note-poster/note-poster-v1.3/Note投稿くん
```

### 2. Node.js の依存関係をインストール

```bash
npm install
npx playwright install chromium
```

### 3. `.env` を作成

`Note投稿くん/` 直下に `.env` を作成します（`.env.example` をコピーして編集）。

```bash
cp .env.example .env
```

```dotenv
GEMINI_API_KEY=ここに取得したAPIキー
GEMINI_IMAGE_MODEL=gemini-3.1-flash-image-preview

NOTE_ID=
NOTE_PASSWORD=
```

- 実際に使うのは `GEMINI_API_KEY` と `GEMINI_IMAGE_MODEL` です。
- `NOTE_ID` / `NOTE_PASSWORD` は現状スクリプトからは参照していません（ログインはブラウザでの手動操作）。
- モデルは `gemini-3.1-flash-image-preview` 固定です（スクリプト側で強制上書きされます）。

### 4. note.com にログインしてセッションを保存（初回のみ）

```bash
npm run login
```

1. Chromium が起動し、note.com のログイン画面が開きます。
2. ブラウザでログインを完了します。
3. ターミナルに戻り **Enter** を押すとセッションが保存されます。

- 保存先: `~/.note-state.json`（環境変数 `NOTE_POST_MCP_STATE_PATH` で変更可）
- セッションが切れたら（数週間〜）もう一度 `npm run login` を実行してください。
- すでに `cookies.txt`（Netscape 形式）がある場合は変換も可能:
  ```bash
  npm run convert-cookies -- note.com_cookies.txt
  ```

### 5. アクティベーションキーを登録（必須）

発行されたキーを登録します。**登録しないと `publish-hybrid.js` と `generate.py` は実行を拒否します。**

```bash
npm run activate -- "NK1.eyJ2IjoxLCJpZCI6..."
```

- 成功すると `~/.note-poster-license.json` に保存されます（リポジトリには入りません）。
- 状態確認: `npm run license`（または `node scripts/license.js status`）
- 解除: `node scripts/license.js deactivate`
- キーは Ed25519 署名付きで、偽造・期限改ざんはできません。有効期限を過ぎると自動で無効になります。

### 6. 画像生成（nanobanana2）の動作確認

初回実行時に仮想環境（`.venv`）の作成と依存パッケージのインストールが自動で行われます。

```bash
cd skill/nanobanana2
python scripts/run.py generate.py \
  --prompt "白背景に青いフローチャート、5ステップ、日本語ラベル" \
  --output "../../output/test.png" \
  --aspect landscape
```

- 認証確認だけしたい場合: `python scripts/run.py auth_manager.py status`
- 出力先は自動で作成されます。

### 7. スキル内のパスを自分の環境に合わせる

`skill/note-draft/SKILL.md`（および `.claude/commands/note-draft.md`）の Phase 4 にある

```bash
BASE="C:/Users/＜あなたのユーザー名＞/.../Note投稿くん"
```

を、手元の `Note投稿くん` フォルダのパスに書き換えてください。

### 8. Claude Code を起動

`Note投稿くん` フォルダで Claude Code を起動します。

```bash
cd Note投稿くん
claude
```

`/note-draft` や `/nanobanana2` が使えるようになっています。

---

## アクティベーション

利用には **Ed25519 署名付きのアクティベーションキー** が必要です。キーは運営者が発行します。

### 仕組み

| 要素 | 内容 |
|------|------|
| キーの形式 | `NK1.<base64url(payload)>.<base64url(署名)>` |
| payload | `{"v":1,"id":"<利用者ID>","exp":"YYYY-MM-DD","skills":["note-draft","nanobanana2"],"iat":"YYYY-MM-DD","sn":"<ランダム>"}` |
| 署名 | Ed25519。`"NK1.<payload>"` の ASCII バイト列に対して、運営者が管理する秘密鍵で署名 |
| 公開鍵 | `Note投稿くん/license-public.key`（リポジトリに同梱） |
| 登録先 | `~/.note-poster-license.json`（環境変数 `NOTE_POSTER_LICENSE_FILE` で変更可） |
| 検証 | `publish-hybrid.js`（Node）と `generate.py`（純Python実装）の両方で実行時チェック |

- キーは**秘密鍵なしでは偽造できない**ため、公開リストは不要です（第三者が自分のキーを勝手に追加することはできません）。
- 改ざん（例: 有効期限を書き換え）は署名検証で失敗します。
- 有効期限を過ぎたキーは `activate` も実行も拒否されます。

### 利用者（キーを受け取った人）

```bash
npm run activate -- "NK1.eyJ2IjoxLCJpZCI6..."
npm run license     # → 認証済み: <利用者ID>（有効期限 YYYY-MM-DD / 対象: note-draft, nanobanana2）
```

- 解除: `node scripts/license.js deactivate`
- キーは長いので、ダブルクォートで囲んで貼り付けてください。

### 未認証時の案内（購入導線）

キーを持っていない人が実行すると、次のように購入先付きで停止します（AIエージェントはこの出力をそのままユーザーに伝えます）。

```
未アクティベーションです。アクティベーションキーが見つかりません。
このツールを使うにはキーの購入が必要です。キーの購入はこちら（メールで連絡）: sibling_tundras01@icloud.com
キーを受け取ったら: npm run activate -- "<KEY>"
```

- 案内に使う連絡先は `Note投稿くん/purchase.json` で設定します（1か所直せば Node / Python 両方に反映）。
- スパム対策として、ファイル上は `[at]` 表記で保存し、**表示時に `@` へ復元**されます。

```json
{
  "label": "キーの購入はこちら（メールで連絡）",
  "url": "sibling_tundras01 [at] icloud.com"
}
```

- 未認証・期限切れ・署名不正のときに表示され、認証済みなら表示されません。

### 制限事項

- 検証はクライアント側で行うため、**コード自体を書き換えれば回避は可能**です（公開リポジトリの性質上、完全な防御は不可能）。Ed25519 により「キーの偽造・期限改ざん・自作キーの追加」は不可能になります。

---

## 使い方

### 記事を全自動で作る

Claude Code で:

```
/note-draft テーマ: CursorでClaude Codeを使う方法
読者: AIツール初心者・非エンジニア
タグ: ClaudeCode, Cursor, AI活用, 生成AI, 仕事術
```

テーマ・ターゲット読者・ハッシュタグ5個を渡すと、以下を順に実行します。

1. リサーチ（Web 検索）
2. 記事構成・画像計画の設計
3. 本文の執筆
4. 図解画像の生成（nanobanana2）
5. 品質チェック
6. note.com へ下書き投稿

生成物は `output/articles/`（本文 `.md`）と `output/articles/images/`（画像）に保存されます。

### 画像だけ生成する

Claude Code で:

```
/nanobanana2 生成AIの日常活用ガイドのインフォグラフィックを横長で
```

またはコマンドラインから:

```bash
cd skill/nanobanana2
python scripts/run.py generate.py \
  --prompt "左右比較インフォグラフィック。左Before、右After。白背景、フラットデザイン" \
  --output "../../output/articles/images/fig1.png" \
  --aspect landscape
```

主なオプション: `--prompt`（必須）、`--output`（保存先）、`--aspect`（landscape / portrait / square）、`--style`。

### 手動で下書き・投稿する

```bash
# 下書きとして保存
node scripts/publish-hybrid.js \
  "output/articles/20260101_sample.md" \
  "output/articles/images/sample_thumbnail.png" \
  "draft" \
  "output/articles" \
  ""

# 公開まで行う場合は 3番目に "publish"
# 5番目: マガジン名（不要なら ""）
# 7番目: 既存の下書きIDを渡すと「サムネイルのみ更新」モード
```

記事の `.md` は YAML フロントマターの `title:` / `tags:`、または先頭の `# 見出し` をタイトルとして認識します。本文中の `![alt](画像パス)` は画像として取り込まれます。

---

## トラブルシューティング

| 症状 | 対処 |
|------|------|
| `[license] 未アクティベーションです` | `npm run activate -- <KEY>` を実行 |
| `[license] アクティベーションキーの署名が正しくありません` | キーのコピーミス（途中で欠けた）、または偽造・改ざん |
| `[license] アクティベーションキーの形式が不正です` | `NK1.` から始まる文字列全体を貼り付ける |
| `[license] アクティベーションキーの有効期限が切れています` | 新しいキーを発行してもらう |
| `[session] note.com のログイン情報が見つかりません` | 初回は `npm run login` を実行 |
| `既存セッションは期限切れ` / ログイン画面に飛ばされる | `npm run login` を再実行 |
| `GEMINI_API_KEY が設定されていません` | `Note投稿くん/.env` にキーがあるか確認（`generate.py` は親フォルダを最大6階層まで探します） |
| `google-genai が未インストール` | `python scripts/run.py generate.py ...` 経由で実行する（初回に自動インストール） |
| 画像生成でレート制限 | 1枚ずつ順番に生成し、間隔を空ける |
| 投稿時にボタンが見つからない | note.com の UI 変更の可能性。`scripts/publish-hybrid.js` のセレクタを更新 |
| `playwright` のブラウザが無い | `npx playwright install chromium` |

---

## 注意事項

- **`.env`、`~/.note-state.json`、`activate.key` は絶対にコミット・公開しないでください。**（`.gitignore` で除外済み）
- 利用にはアクティベーションキーの登録が必要です（`npm run activate -- "NK1.…"`）。未登録・期限切れ・署名不正の場合、`publish-hybrid.js` と `generate.py` は終了コード 2 で停止します。
- 本リポジトリは非公式の自動化ツールです。note.com の利用規約・アカウント停止リスクをご自身でご確認ください。
- 画像生成には Gemini API の利用料金が発生する場合があります。

---

## ライセンス

MIT（`package.json` の記載に準拠）
