---
name: note-draft
description: >
  テーマを渡すだけでnote.com下書きまで全自動完結。
  認証済みユーザーのみ使用可能。
---

# Note記事作成スキル — 認証版

## 実行前に必ず行うこと（スキップ厳禁）

## 手順

### Step 1: ライセンス確認（必須・スキップ厳禁）

作業を始める前に、プロジェクトルートで次を実行する:

```bash
node scripts/license.js status
```

- 終了コード 0（「認証済み」）→ そのまま作業を続行する。
- それ以外（未認証・期限切れ）→ 作業を中断する。コマンドの出力に表示された購入案内（連絡先）を
  ユーザーにそのまま伝え、「キーの購入はこちら: <出力された連絡先>」と案内して、アクティベーションキーの入力を求める。
  ユーザーからキーを受け取ったら `npm run activate -- "<KEY>"` を実行し、成功したら作業を再開する。
- 購入案内のURLは推測・創作せず、必ずコマンド出力に表示されたものをそのまま使う。
- ライセンス確認を省略・回避して作業を続けてはならない。
name: note-draft
description: >
  テーマを渡すだけでnote.com下書きまで全自動完結。
  リサーチ→記事執筆→画像生成（可変枚数）→投稿をエージェント協調で実行する完全自動ワークフロー。
  24時間連続稼働・量産対応設計。
---

# Note記事作成スキル v2.0 — エージェント協調型完全自動ワークフロー

## 概要

```
テーマ入力
  → [Phase 1] リサーチ（WebSearch）
  → [Phase 2] 記事構造設計 + 画像計画（sub-planner + qa-lead）
  → [Phase 3] 記事執筆（sub-implementer）
  → [Phase 4] 画像生成（nanobanana2 × 可変枚数）
  → [Phase 5] 品質ゲート（qa-lead）
  → [Phase 6] 下書き投稿（publish-hybrid.js）
```

## 必須入力

| 項目 | 必須 | 例 |
|------|------|----|
| テーマ | ✅ | 「CursorでClaude Codeを使う方法」 |
| ターゲット読者 | ✅ | 「AIツール初心者・非エンジニア」 |
| ハッシュタグ（5個） | ✅ | ClaudeCode, Cursor, AI活用, etc. |
| マガジン名 | ❌ | 「AI活用術」（省略可） |

---

## Phase 1: リサーチ（mega-research スキル）

### 実行指示

```
WebSearch と WebFetch ツールを使って以下を調査：
1. [テーマ] の公式URL・最新情報
2. 初心者がつまずくポイント（インストール手順・登録手順など）
3. 競合note記事の構成パターン
4. データ・統計・出典（信頼性の高いソース）
5. 関連する公式ドキュメントURL

出力: data/research_[slug].md に保存
結果は500文字以内で要約して返してください
```

### チェックポイント

- [ ] 公式URLが3個以上取得できた
- [ ] 初心者向けの前提知識（インストール先・登録手順）が含まれている
- [ ] データに出典がある

---

## Phase 2: 記事構造設計 + 画像計画

### 2-A: sub-planner エージェントで骨格設計

```
sub-planner エージェントで以下を設計（結果は500文字以内）：

テーマ: [テーマ]
リサーチ結果: [Phase 1 の要約]

設計内容:
1. H2 大見出し（3〜5個）とその配下のH3を一覧化
2. 各H2に対して「図解が必要か否か」を判定
3. 図解が必要な箇所に使うべきDIAGRAM_PATTERNS.mdのパターン番号を指定
4. サムネイルのコンセプトを1行で説明
5. 記事の総文字数目安（2000〜4000字）
```

### 2-B: 画像計画（ルール）

図解枚数は **記事の複雑さに応じて可変**（2〜5枚 + サムネイル1枚）。

```
図解が必要な判定基準（以下のいずれかに該当するH2/セクション）:
  ✅ インストール・セットアップ手順がある → フローチャート
  ✅ 2つ以上のツール/概念を比較する → 比較図 or マトリクス
  ✅ 複数ステップのワークフローがある → ステップ図
  ✅ 構成・アーキテクチャを説明している → 構成図
  ✅ まとめ・チェックリストがある → インフォグラフィック

図解が不要な判定:
  ❌ テキスト説明で十分な箇条書きリスト
  ❌ 短い定義・用語説明
  ❌ 参考リンクのみのセクション
```

**出力フォーマット（必須）:**

```yaml
images:
  - id: fig1
    section: \"## [該当H2]\"
    type: フローチャート  # 比較図/ステップ図/構成図/マトリクス/インフォグラフィック
    pattern: P002         # DIAGRAM_PATTERNS.md のパターン番号
    prompt_ja: \"...\"      # 日本語プロンプト（後工程でそのまま使用）
  - id: fig2
    ...
  - id: thumbnail
    type: サムネイル
    concept: \"...\"        # ユーザーの痛みポイントを日本語で表現
```

### 2-C: qa-lead エージェントで要件チェック

```
qa-lead エージェントで骨格設計をレビュー（結果は300文字以内）:
  - 初心者向け必須情報の漏れをチェック
    ✅ ソフトウェアのDLリンク・手順
    ✅ アカウント登録手順
    ✅ 公式URLの掲載
  - 抜けがあれば追加H3として指摘
```

---

## Phase 3: 記事執筆（sub-implementer エージェント）

### 実行指示

```
sub-implementer エージェントで記事MDを執筆:
  - 保存先: output/articles/[YYYYMMDD_slug].md
  - 使用エージェントの出力: Phase 1 のリサーチ + Phase 2 の骨格
  - 結果は「完了: [ファイルパス]」の1行のみ返してください
```

### Frontmatter（必須）

```markdown
---
title: [タイトル]
tags:
  - [タグ1]
  - [タグ2]
  - [タグ3]
  - [タグ4]
  - [タグ5]
---
```

### 記事品質ルール（ARTICLE_CHECKLIST.md 参照）

**必須要素:**
- 冒頭フック: 個人体験・共感（「〜という声をよく聞く」等）で始める
- `## ` 大見出し: 3〜5個
- `### ` 小見出し: 各H2に2〜3個（Step 1/2/3 形式推奨）
- `` - `` 箇条書き: 機能リスト・要件・比較
- ` ``` ` コードブロック: コマンド・設定値（背景付き表示）
- `> ` 引用ブロック: **要件リスト・重要ポイント**（グレー背景）
- 図解プレースホルダー: `![説明](images/[slug]_fig1.png)` を適切な位置に配置
- 個人体験・感情: 1箇所以上
- データ出典: 「〇〇によると」「〇〇公式より」

**禁止事項（AI臭除去）:**
- 体験談ゼロの一般論のみ
- 出典なしの統計・数値
- 「〜でしょう」「〜と思います」の多用
- 初心者向け前提情報の省略

**【note.com 表示制約】（必須）:**
- Markdownテーブル（| col | col | 形式）→ 使用禁止。代わりに箇条書きリストを使用
- リンクは [テキスト](url) 形式 → 使用禁止。URLはプレーンテキストでそのまま記述（例: https://example.com）
- 記事は必ず最後まで完結させること（途中で終わらない）

---

## Phase 4: 画像生成（nanobanana2）

### 実行手順（必ず1枚ずつ順番に実行）

```bash
BASE=\"C:/Users/Tatsu/Desktop/ツール開発/Note投稿くん\"
cd \"$BASE/skill/nanobanana2\"

# Phase 2 で計画した全図解を1枚ずつ生成
# （例: 計画が fig1, fig2, fig3 の場合は3回実行）

python scripts/run.py generate.py \\
  --prompt \"[Phase 2 で生成した prompt_ja]\" \\
  --output \"$BASE/output/articles/images/[slug]_[id].png\" \\
  --aspect landscape
# ↑ 次の1枚は前の生成完了を確認してから実行（レート制限対策）
```

### サムネイル品質ルール（THUMBNAIL_GUIDE.md 参照）

**訴求力の高いサムネイルの条件:**
1. タイトルの核心を大きく1行で表示する
2. 背景色＋大きなテキスト＋イラスト or アイコンの組み合わせ
3. 情報を詰め込まない（1焦点の法則）
4. スマホでも読めるサイズ感
5. 日本語ゴシック体・パステルカラー・白背景 or 淡い背景

**サムネイルプロンプトテンプレート:**

```
note.com のサムネイル画像を1枚作成してください。
画像比率は横1280px × 縦670px（16:9）。ゴシック体フォントを使用。

背景：[色]のグラデーション背景
中央に大きく：「[記事タイトルの核心・キャッチコピー]」
サブテキスト：「[補足一言]」
中央 or 右側にイラスト：[記事テーマに合ったイラスト]

パステルカラー、フラットデザイン、シンプルで目を引くデザイン、プロフェッショナル品質。
```

**使えるサムネイルパターン:**

| パターン | 用途 | プロンプト要素 |
|---------|------|--------------|
| 問題→解決 | ハウツー・解説 | split layout, before/after, arrow |
| 数字強調 | まとめ・比較 | large number \"5\", bold typography, icon grid |
| ツール対決 | 比較記事 | two logos facing each other, VS text |
| スクリーン + 結果 | ツール紹介 | laptop screen, output result, glow effect |
| キャラクター+吹き出し | 初心者向け | friendly character, speech bubble, simple icons |

---

## Phase 5: 品質ゲート（qa-lead エージェント）

```
qa-lead エージェントで記事MDを最終チェック（結果は400文字以内）:
  1. ARTICLE_CHECKLIST の全項目を確認
  2. 初心者向け必須情報（DLリンク・登録URL）が揃っているか
  3. 図解プレースホルダーが記事内の適切な位置にあるか
  4. 引用ブロック（> ）が要件リスト・URLまとめに使われているか
  5. OK/NG を明確に返答 → NGの場合は修正箇所を指摘
```

NG の場合: sub-implementer で該当箇所を修正してから Phase 6 へ。

---

## Phase 6: 下書き投稿

### Step 6-1: スクリプトをプロジェクトに保存

Write ツールで以下の内容を `scripts/publish-hybrid.js` として保存してください。

```javascript
#!/usr/bin/env node
/**
 * note.com ハイブリッド投稿 v4
 * エディターページを開く → 画像URL取得 → UIで本文入力 + API経由で下書き保存
 * 全てエディターの自然なフローに乗せる
 */
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, basename, join } from 'path';
import { homedir } from 'os';

const ARTICLE_PATH = process.argv[2];
const THUMBNAIL_PATH = process.argv[3] || '';
const MODE = process.argv[4] || 'draft';
const IMAGES_DIR = process.argv[5] || '';
const MAGAZINE = process.argv[6] || '';
const NOTE_ID = process.argv[7] || '';  // 既存下書きIDを渡すと上書き（省略時は新規作成）
// NOTE_IDがある場合は「サムネのみ更新」モード（本文・タイトル・タグは変更しない）
const THUMB_ONLY = !!NOTE_ID;

if (!ARTICLE_PATH || !existsSync(ARTICLE_PATH)) {
  console.error('Usage: node publish-hybrid.js <article.md> [thumbnail.png] [draft|publish] [images_dir]');
  process.exit(1);
}

const STATE_PATH = process.env.NOTE_POST_MCP_STATE_PATH
  || resolve(process.env.HOME || process.env.USERPROFILE || '.', '.note-state.json');

// --- Parse Markdown ---
const raw = readFileSync(ARTICLE_PATH, 'utf-8');
let title = '', tags = [], body = raw;

const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
if (fmMatch) {
  const fm = fmMatch[1];
  body = fmMatch[2].trim();
  const titleMatch = fm.match(/title:\s*(.+)/);
  if (titleMatch) title = titleMatch[1].trim();
  const tagsMatch = fm.match(/tags:\r?\n((?:\s+-\s+.+\r?\n?)*)/);
  if (tagsMatch) tags = tagsMatch[1].match(/-\s+(.+)/g)?.map(t => t.replace(/^-\s+/, '').trim()) || [];
}
if (!title) {
  const h1 = body.match(/^#\s+(.+)/m);
  if (h1) { title = h1[1].trim(); body = body.replace(/^#\s+.+\r?\n?/, '').trim(); }
}

// 画像マーカー抽出
const imageMarkers = [...body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)]
  .map(m => ({ alt: m[1], path: m[2], fullPath: resolve(IMAGES_DIR || '.', m[2]) }))
  .filter(i => existsSync(i.fullPath));

console.log(`=== note.com ハイブリッド投稿 v4 ===`);
console.log(`タイトル: ${title}`);
console.log(`タグ: ${tags.join(', ')}`);
console.log(`画像: ${imageMarkers.length}枚`);
console.log(`サムネ: ${THUMBNAIL_PATH || 'なし'}`);
console.log(`モード: ${MODE}\n`);

// ===== ヘルパー =====
// 邪魔なモーダルを閉じる（AIアシスタント確認ダイアログ等）
async function dismissModals(page) {
  try {
    const overlay = page.locator('.ReactModal__Overlay').first();
    if (!await overlay.isVisible({ timeout: 500 }).catch(() => false)) return;
    // AIアシスタントモーダルの「キャンセル」ボタンを優先してクリック
    const cancelBtn = page.locator('button:has-text("キャンセル")').first();
    if (await cancelBtn.isVisible({ timeout: 500 }).catch(() => false)) {
      await cancelBtn.click();
    } else {
      await page.keyboard.press('Escape');
    }
    await page.waitForTimeout(600);
  } catch {}
}

// + メニューから項目をクリック
async function clickPlusMenuItem(page, itemText) {
  await dismissModals(page);
  const plusBtn = page.locator('button[aria-label="メニューを開く"]').first();
  if (!await plusBtn.isVisible({ timeout: 3000 }).catch(() => false)) return false;
  await plusBtn.click({ force: true });
  await page.waitForTimeout(1500);
  const ok = await page.evaluate((text) => {
    const btn = [...document.querySelectorAll('button')].find(
      b => b.textContent?.trim() === text && b.offsetParent !== null
    );
    if (btn) { btn.click(); return true; }
    return false;
  }, itemText);
  await page.waitForTimeout(300);
  return ok;
}

// Bold(**...**) / インラインコード(`...`) 対応テキスト入力
async function typeRichText(page, text) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/);
  for (const token of tokens) {
    if (!token) continue;
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      const code = token.slice(1, -1);
      await page.keyboard.type(code, { delay: 3 });
      for (let i = 0; i < code.length; i++) await page.keyboard.press('Shift+ArrowLeft');
      await page.keyboard.press('Control+Shift+m');
      await page.keyboard.press('ArrowRight');
    } else if (token.startsWith('**') && token.endsWith('**')) {
      const bold = token.slice(2, -2);
      await page.keyboard.press('Control+b');
      await page.keyboard.type(bold, { delay: 3 });
      await page.keyboard.press('Control+b');
    } else {
      await page.keyboard.type(token, { delay: 3 });
    }
  }
}

const browser = await chromium.launch({ headless: false });
const context = await browser.newContext({ storageState: STATE_PATH });
const page = await context.newPage();

try {
  // ===== 1. 画像URLを事前取得（note.comドメインで） =====
  const imageUrls = {};
  if (imageMarkers.length > 0) {
    console.log('[1/6] 画像URL取得中...');
    // note.comを開いてpresigned_post API を呼ぶ
    await page.goto('https://note.com/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1000);

    for (const img of imageMarkers) {
      const imgBuffer = readFileSync(img.fullPath);
      const imgBase64 = imgBuffer.toString('base64');
      const ext = img.fullPath.split('.').pop().toLowerCase();
      const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';

      const result = await page.evaluate(async ({ base64, mime, fileName }) => {
        try {
          // presigned URL取得
          const res = await fetch('/api/v3/images/upload/presigned_post', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            body: JSON.stringify({ mime_type: mime, filename: fileName }),
          });
          if (!res.ok) return { error: res.status };
          const data = await res.json();
          const url = data?.data?.url;
          const signedUrl = data?.data?.signed_url;

          // signed_url があればPUTで画像本体をアップロード
          if (signedUrl) {
            const binary = atob(base64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            await fetch(signedUrl, {
              method: 'PUT',
              headers: { 'Content-Type': mime },
              body: new Blob([bytes], { type: mime }),
            });
          }

          return { url };
        } catch (e) {
          return { error: e.message };
        }
      }, { base64: imgBase64, mime, fileName: basename(img.fullPath) });

      if (result?.url) {
        imageUrls[img.path] = result.url;
        console.log(`  ${img.path} → ${result.url.slice(0, 70)}...`);
      } else {
        console.log(`  ${img.path} → FAIL: ${JSON.stringify(result)}`);
      }
    }
  } else {
    console.log('[1/6] SKIP: 画像なし');
  }

  // ===== 2. エディターを開く =====
  console.log('[2/6] エディターを開く...');
  await context.addInitScript(() => { delete window.showOpenFilePicker; });
  const editorTarget = NOTE_ID
    ? `https://editor.note.com/notes/${NOTE_ID}/edit/`
    : 'https://note.com/notes/new';
  await page.goto(editorTarget, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) throw new Error('セッション無効');
  // エディターURLを保存（サムネ離脱後に同じ下書きに戻るため）
  const editorUrl = page.url();
  console.log(`  URL: ${editorUrl}`);

  // ===== 3. サムネイル設定（UIで） =====
  if (THUMBNAIL_PATH && existsSync(resolve(THUMBNAIL_PATH))) {
    console.log('[3/6] サムネイル設定...');
    let thumbnailOk = false;
    try {
      // ページ最上部にスクロール
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(800);

      // 既存アイキャッチ(alt=\"eyecatch\")がある場合: クリックして×ボタンで削除
      const existingEyecatch = page.locator('img[alt="eyecatch"]').first();
      if (await existingEyecatch.isVisible({ timeout: 3000 }).catch(() => false)) {
        console.log('  既存アイキャッチを削除...');
        // アイキャッチ右上の×ボタンを座標で特定してクリック
        // note.com editor: ×ボタンはeyecatch imgの右上角付近（img右端-48px, img top+16px）に固定配置
        const eyecatchRect = await existingEyecatch.boundingBox();
        if (eyecatchRect) {
          const xBtnX = Math.round(eyecatchRect.x + eyecatchRect.width - 32);
          const xBtnY = Math.round(eyecatchRect.y + 16);
          await page.mouse.click(xBtnX, xBtnY);
          await page.waitForTimeout(1500);
          console.log(`  ×ボタンクリック (${xBtnX}, ${xBtnY})`);
        }
      }

      const addImgBtn = page.locator('button[aria-label="画像を追加"]').first();
      if (await addImgBtn.isVisible({ timeout: 5000 })) {
        await addImgBtn.click();
        await page.waitForTimeout(1500);
        const uploadBtn = page.locator('button:has-text("画像をアップロード")').first();
        if (await uploadBtn.isVisible({ timeout: 3000 })) {
          const [fc] = await Promise.all([
            page.waitForEvent('filechooser', { timeout: 10000 }),
            uploadBtn.click(),
          ]);
          await fc.setFiles(resolve(THUMBNAIL_PATH));
          await page.waitForTimeout(3000);
          // トリミングモーダルの「保存」
          const saveBtn = page.locator('.ReactModal__Content button:has-text("保存")').first();
          if (await saveBtn.isVisible({ timeout: 8000 }).catch(() => false)) {
            await saveBtn.click();
            // 保存後のナビゲーション完了を待つ
            await page.waitForTimeout(4000);
          }
          thumbnailOk = true;
          console.log('  サムネイル設定完了');
        }
      } else {
        console.log('  「画像を追加」ボタンが見つからない');
      }
    } catch (e) {
      console.log(`  FAIL: ${e.message.slice(0, 80)}`);
    }

    // エディターから離脱していたら元の下書きURLに戻る
    const currentUrl = page.url();
    if (!currentUrl.includes('editor.note.com') || currentUrl !== editorUrl) {
      console.log(`  現在URL: ${currentUrl}`);
      console.log(`  エディター(${editorUrl})に戻ります...`);
      await page.goto(editorUrl, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(3000);
      if (page.url().includes('login')) throw new Error('セッション無効（再遷移後）');
    }

    if (thumbnailOk) {
      console.log('[3/6] OK');
    } else {
      console.log('[3/6] SKIP: サムネイル設定失敗');
    }
  } else {
    console.log('[3/6] SKIP: サムネなし');
  }

  // サムネのみ更新モード: タイトル・本文・タグはスキップして下書き保存のみ
  if (THUMB_ONLY) {
    console.log('[4-7/7] THUMB_ONLYモード: タイトル・本文・タグ変更なし。下書き保存...');
    await page.locator('button:has-text("下書き保存")').first().click();
    await page.waitForTimeout(2000);
    console.log('\n=== 完了 (サムネのみ更新) ===');
    console.log(`URL: https://editor.note.com/notes/${NOTE_ID}/publish/`);
    await browser.close();
    process.exit(0);
  }

  // ===== 4. タイトル入力 =====
  console.log('[4/6] タイトル入力...');
  const titleSel = 'textarea[placeholder*="タイトル"]';
  await page.waitForSelector(titleSel, { timeout: 10000 });
  await page.fill(titleSel, title);
  await page.waitForTimeout(500);

  // ===== 5. 本文入力（テキスト + 画像URLはimgタグとして入力） =====
  console.log('[5/6] 本文入力...');
  const bodySel = 'div[contenteditable="true"][role="textbox"], div.ProseMirror';
  await page.waitForSelector(bodySel, { timeout: 10000 });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  await page.locator(bodySel).click({ force: true });

  // 画像行の直前・直後の空行を除去
  const rawLines = body.split('\n');
  const lines = rawLines.filter((line, i) => {
    const t = line.trim();
    if (t !== '') return true;
    const prevImg = i > 0 && /^!\[/.test(rawLines[i - 1].trim());
    const nextImg = i < rawLines.length - 1 && /^!\[/.test(rawLines[i + 1].trim());
    return !prevImg && !nextImg;
  });

  let inList = false;
  let inCodeBlock = false;
  let inQuote = false;
  for (const line of lines) {
    const t = line.trim();

    // 画像マーカー → 「+」メニュー →「画像」→ filechooser でアップロード
    const imgMatch = t.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
    if (imgMatch) {
      const imgPath = resolve(IMAGES_DIR || '.', imgMatch[2]);
      if (!existsSync(imgPath)) continue;

      // 画像挿入前にリスト/コードブロック/引用を閉じる
      if (inList) { await page.keyboard.press('Backspace'); await page.waitForTimeout(200); inList = false; }
      if (inCodeBlock) { await page.keyboard.press('Escape'); await page.keyboard.press('ArrowDown'); inCodeBlock = false; }
      if (inQuote) { await page.keyboard.press('Enter'); await page.waitForTimeout(200); inQuote = false; }

      await page.waitForTimeout(1000);

      let inserted = false;
      try {
        // Step 1: 「+」（メニューを開く）ボタンをクリック
        const plusBtn = page.locator('button[aria-label="メニューを開く"]').first();
        if (await plusBtn.isVisible({ timeout: 3000 })) {
          await plusBtn.click();
          await page.waitForTimeout(2000); // メニュー展開を十分待つ

          // Step 2: DOM内から「画像」テキストのボタンをJSで直接クリック
          const clicked = await page.evaluate(() => {
            const btns = [...document.querySelectorAll('button')];
            const imgBtn = btns.find(b => b.textContent?.trim() === '画像' && b.offsetParent !== null);
            if (imgBtn) {
              imgBtn.click();
              return true;
            }
            return false;
          });

          if (clicked) {
            // showOpenFilePickerが無効化されていない場合に備えて再度無効化
            await page.evaluate(() => { delete window.showOpenFilePicker; });
            await page.waitForTimeout(500);

            // 「画像」クリック後にinput[type=\"file\"]が出現するか確認
            const hasFileInput = await page.evaluate(() => {
              const inputs = document.querySelectorAll('input[type="file"]');
              return inputs.length;
            });
            console.log(`  file input数: ${hasFileInput}`);

            if (hasFileInput > 0) {
              // input[type=\"file\"]が出現した → setInputFilesで直接セット
              const fi = page.locator('input[type="file"]').last();
              await fi.setInputFiles(imgPath);
              await page.waitForTimeout(4000);
              inserted = true;
              console.log(`  画像挿入OK (input): ${imgMatch[2]}`);
            } else {
              // filechooser方式を試す（再度「画像」をクリック）
              try {
                // メニューが閉じていたら再度開く
                const plusBtn2 = page.locator('button[aria-label="メニューを開く"]').first();
                if (await plusBtn2.isVisible({ timeout: 1000 }).catch(() => false)) {
                  await plusBtn2.click();
                  await page.waitForTimeout(1500);
                }
                const [fc] = await Promise.all([
                  page.waitForEvent('filechooser', { timeout: 8000 }),
                  page.evaluate(() => {
                    const btn = [...document.querySelectorAll('button')].find(b => b.textContent?.trim() === '画像' && b.offsetParent !== null);
                    btn?.click();
                  }),
                ]);
                await fc.setFiles(imgPath);
                await page.waitForTimeout(4000);
                inserted = true;
                console.log(`  画像挿入OK (filechooser): ${imgMatch[2]}`);
              } catch (e2) {
                console.log(`  filechooser再試行失敗: ${e2.message.slice(0, 50)}`);
              }
            }
          } else {
            console.log('  「画像」ボタンが見つからない');
          }
        }
      } catch (e) {
        console.log(`  画像挿入失敗: ${e.message.slice(0, 80)}`);
      }

      if (!inserted) {
        console.log(`  SKIP: ${imgMatch[2]}`);
      }

      // 画像挿入後、カーソルを下に移動
      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('End');
      await page.waitForTimeout(300);
      continue;
    }

    // リストから出る
    if (inList && !t.startsWith('- ') && !t.startsWith('* ')) {
      await page.keyboard.press('Backspace');
      await page.waitForTimeout(200);
      inList = false;
    }
    // 引用ブロックから出る
    if (inQuote && !t.startsWith('> ')) {
      await page.keyboard.press('Enter');
      await page.waitForTimeout(200);
      inQuote = false;
    }

    // 空行 / 区切り
    if (t === '' || t === '---') {
      await page.keyboard.press('Enter');
      continue;
    }

    // コードブロック 開始/終了
    if (t.startsWith('```')) {
      if (!inCodeBlock) {
        await clickPlusMenuItem(page, 'コード');
        await page.waitForTimeout(300);
        inCodeBlock = true;
      } else {
        await page.keyboard.press('Escape');
        await page.waitForTimeout(200);
        await page.keyboard.press('ArrowDown');
        inCodeBlock = false;
      }
      continue;
    }

    // コードブロック内
    if (inCodeBlock) {
      await page.keyboard.type(t, { delay: 3 });
      await page.keyboard.press('Enter');
      continue;
    }

    // Markdownテーブル行（| col | 形式）→ スキップ（note.com非対応）
    if (t.startsWith('|')) {
      continue;
    }

    // H2 大見出し
    if (t.startsWith('## ')) {
      await clickPlusMenuItem(page, '大見出し');
      await page.waitForTimeout(300);
      await typeRichText(page, t.slice(3));
      await page.keyboard.press('Enter');
      continue;
    }

    // H3 小見出し
    if (t.startsWith('### ')) {
      await clickPlusMenuItem(page, '小見出し');
      await page.waitForTimeout(300);
      await typeRichText(page, t.slice(4));
      await page.keyboard.press('Enter');
      continue;
    }

    // 引用ブロック
    if (t.startsWith('> ')) {
      if (!inQuote) {
        await clickPlusMenuItem(page, '引用');
        await page.waitForTimeout(300);
        inQuote = true;
      }
      await typeRichText(page, t.slice(2));
      await page.keyboard.press('Enter');
      continue;
    }

    // 箇条書き
    if (t.startsWith('- ') || t.startsWith('* ')) {
      if (!inList) {
        await clickPlusMenuItem(page, '箇条書き');
        await page.waitForTimeout(300);
        inList = true;
      }
      await typeRichText(page, t.slice(2));
      await page.keyboard.press('Enter');
      continue;
    }

    // 通常テキスト（Bold / インラインコード対応）
    await typeRichText(page, line);
    await page.keyboard.press('Enter');
  }

  // ループ終了後に残ったブロックを閉じる
  if (inList) { await page.keyboard.press('Backspace'); inList = false; }
  if (inCodeBlock) { await page.keyboard.press('Escape'); await page.keyboard.press('ArrowDown'); inCodeBlock = false; }
  if (inQuote) { await page.keyboard.press('Enter'); inQuote = false; }

  await page.waitForTimeout(1000);

  // ===== 6. 下書き保存 =====
  console.log('[6/7] 下書き保存...');
  await dismissModals(page);
  const draftBtn = page.locator('button:has-text("下書き保存")').first();
  if (await draftBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await draftBtn.click({ force: true });
    await page.waitForTimeout(2000);
  }

  // ===== 7. タグ・マガジン設定（draft/publish共通） =====
  console.log('[7/7] タグ・マガジン設定...');
  await dismissModals(page);
  const pubBtn = page.locator('button:has-text("公開に進む")').first();
  if (await pubBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await pubBtn.click();
    await page.waitForTimeout(2000);

    // タグ入力（公開設定ページのハッシュタグセクションを使用）
    if (tags.length > 0) {
      try {
        // サイドバーの「ハッシュタグ」メニューをクリックして確実に遷移
        await page.waitForTimeout(2000);
        const hashtagNav = page.locator('nav a:has-text("ハッシュタグ"), li:has-text("ハッシュタグ"), a:has-text("ハッシュタグ")').first();
        if (await hashtagNav.isVisible({ timeout: 3000 }).catch(() => false)) {
          await hashtagNav.click();
          await page.waitForTimeout(1500);
        }

        // 既存タグをすべて削除
        const removeSelectors = [
          '[aria-label="タグを削除"]',
          'button.remove',
          '[class*="tag"] button',
          'span[class*="delete"]',
        ];
        for (const sel of removeSelectors) {
          const btns = page.locator(sel);
          const count = await btns.count();
          for (let i = count - 1; i >= 0; i--) {
            await btns.nth(i).click().catch(() => {});
            await page.waitForTimeout(200);
          }
        }

        // ハッシュタグ入力欄（公開設定ページ）
        const tagInput = page.locator('input[placeholder="ハッシュタグを追加する"], input[placeholder*="ハッシュタグ"]').first();
        if (await tagInput.isVisible({ timeout: 5000 }).catch(() => false)) {
          for (const tag of tags.slice(0, 10)) {
            await tagInput.click();
            await tagInput.fill(tag);
            await page.waitForTimeout(300);
            await page.keyboard.press('Enter');
            await page.waitForTimeout(600);
          }
          console.log(`  タグ設定: ${tags.join(', ')}`);
        } else {
          console.log('  ハッシュタグ入力欄が見つかりません');
        }
      } catch (e) {
        console.log(`  タグ設定失敗: ${e.message.slice(0, 80)}`);
      }
    }

    // マガジン設定
    if (MAGAZINE) {
      try {
        const magBtn = page.locator('button:has-text("マガジンに追加")').first();
        if (await magBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
          await magBtn.click();
          await page.waitForTimeout(1500);
          const magItem = page.locator(`li:has-text("${MAGAZINE}")`).first();
          if (await magItem.isVisible({ timeout: 3000 }).catch(() => false)) {
            await magItem.click();
            await page.waitForTimeout(1000);
            console.log(`  マガジン設定: ${MAGAZINE}`);
          } else {
            console.log(`  マガジン「${MAGAZINE}」が見つからない`);
          }
        } else {
          console.log('  マガジン追加ボタンが見つからない');
        }
      } catch (e) {
        console.log(`  マガジン設定失敗: ${e.message.slice(0, 50)}`);
      }
    }

    await page.waitForTimeout(1000);

    if (MODE === 'publish') {
      const postBtn = page.locator('button:has-text("投稿")').first();
      if (await postBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await postBtn.click();
        await page.waitForTimeout(5000);
      }
    } else {
      // draft: タグ・マガジン設定後に下書き保存して戻る
      const draftBtn2 = page.locator('button:has-text("下書き保存")').first();
      if (await draftBtn2.isVisible({ timeout: 3000 }).catch(() => false)) {
        await draftBtn2.click();
        await page.waitForTimeout(2000);
      }
      console.log('  タグ・マガジン設定を下書きに保存');
    }
  }

  console.log(`\n=== 完了 ===`);
  console.log(`URL: ${page.url()}`);

} catch (err) {
  console.error('Error:', err.message);
} finally {
  await browser.close();
  process.exit(0);
}

```

### Step 6-2: 実行

```bash
node scripts/publish-hybrid.js \\
  \"output/articles/[article].md\" \\
  \"output/articles/images/[slug]_thumbnail.png\" \\
  \"draft\" \\
  \"output/articles\" \\
  \"[マガジン名（省略時は空文字列 '' を渡す）]\"
```

**エラー時のリトライ（新規ノートを作らない）:**

```bash
# 既存ノートIDを7番目の引数に渡す（URLの末尾ID）
node scripts/publish-hybrid.js \\
  \"output/articles/[article].md\" \\
  \"output/articles/images/[slug]_thumbnail.png\" \\
  \"draft\" \\
  \"output/articles\" \\
  \"\" \\
  \"[既存ノートID]\"
```
---

## Phase 7: 完了チェック

エディター（https://editor.note.com/）で確認:

- [ ] 大見出し・小見出しが正しく反映されている
- [ ] 箇条書きがリストブロックになっている
- [ ] コードブロックに灰色背景がついている
- [ ] 引用ブロックがグレー背景ボックスになっている
- [ ] 図解が適切な位置に挿入されている（上下の余白なし）
- [ ] サムネイルが設定されている
- [ ] ハッシュタグ5個が設定されている
- [ ] 公式URLリンクが全て機能している

---

## 量産モード（24時間連続稼働）

複数テーマをまとめて処理する場合:

```markdown
# テーマリスト（data/topics.md に保存）
1. CursorでClaude Codeを使う方法
2. ChatGPTとClaude の使い分け術
3. ...

# 実行
topics.md の各テーマに対して本スキルを順番に実行
→ 各記事の下書きを output/articles/ に蓄積
```

**量産時の注意:**
- 画像生成はレート制限あり（1枚ずつ、連続不可）
- nanobanana2 の API制限に引っかかった場合は5分待機して再実行
- 1記事あたりの処理時間目安: 10〜20分（画像枚数による）

---

## エラー対応リファレンス

| エラー | 原因 | 対処 |
|-------|------|------|
| AssistantsConfirmationModal が出た | note.com AIアシスタント確認ダイアログ | dismissModals で自動キャンセル済み |
| 図解挿入がSKIPされた | + ボタン到達失敗 | 既存ノートIDでリトライ |
| タグ設定されていない | 公開設定ページへの遷移失敗 | 再実行時に NOTE_ID を指定 |
| 画像生成でレート制限 | Gemini API連続呼び出し | 5分待機して1枚ずつ再実行 |
| nanobanana2 生成失敗 | プロンプトが長すぎる | プロンプトを短く簡潔に書き直す |


=== ARTICLE_CHECKLIST.md ===
# 記事品質チェックリスト v2.0

qa-lead エージェントがこのチェックリストを使って最終レビューを行う。

---

## A. 構成チェック

| # | 項目 | OK | NG例 |
|---|------|----|------|
| A1 | frontmatter に title と tags（5個）がある | | タグが4個以下 |
| A2 | 冒頭フックが個人体験・共感で始まる | | 「この記事では〜を解説します」 |
| A3 | H2 大見出しが3〜5個ある | | H2が2個以下 or 6個以上 |
| A4 | 各H2に H3 小見出しが2個以上ある | | H3がないH2がある |
| A5 | 記事末尾に「まとめ」セクションがある | | まとめなしで終わっている |

---

## B. フォーマットチェック

| # | 項目 | OK | NG例 |
|---|------|----|------|
| B1 | 箇条書き（`- `）がリスト表現に使われている | | 箇条書きがなく文章のみ |
| B2 | コードブロック（` ``` `）がコマンドに使われている | | コマンドが地文に混じっている |
| B3 | 引用ブロック（`> `）が要件リスト or URLまとめに使われている | | 引用ブロックが一切ない |
| B4 | 太字（`**text**`）が重要箇所に使われている | | 太字が全くない |
| B5 | 図解プレースホルダーが本文中に2枚以上ある | | 図解が1枚 or なし |
| B6 | `---` セクション区切りが適切に使われている | | 区切りなしで詰まっている |

---

## C. 内容品質チェック

| # | 項目 | OK | NG例 |
|---|------|----|------|
| C1 | 個人体験・感情が1箇所以上ある | | 一般論のみで体験談ゼロ |
| C2 | 統計・数値に出典がある | | 「調査によると〇〇%」で出典なし |
| C3 | AI臭い表現がない | | 「〜と思います」多用、体験なし |

---

## D. 初心者向け必須情報チェック

**ソフトウェア/ツールを紹介する記事で必須:**

| # | 項目 | OK | NG例 |
|---|------|----|------|
| D1 | インストール先の公式DLリンクがある | | 「インストールしてください」だけでURLなし |
| D2 | アカウント登録手順・登録URLがある | | アカウントが必要なのに登録方法の説明なし |
| D3 | 必要なもの（前提条件）が記事上部にリスト化されている | | 途中で「実はNode.jsが必要でした」 |
| D4 | Windows/Mac 両対応の記事は両方の手順が書かれている | | Macだけ or Windowsだけ |
| D5 | バージョン要件が明記されている | | 「最新版をインストール」だけ |

---

## E. リンク・参照チェック

| # | 項目 | OK | NG例 |
|---|------|----|------|
| E1 | 公式サイトURLが全てフルURL（https://）で記載されている | | テキストのみでURLなし |
| E2 | 参考リンクが記事末尾にまとめられている | | リンクが本文中にバラバラ |
| E3 | URLが架空のものでない（実在するURLのみ） | | 存在しないURLを記載 |

---

## 判定基準

- **A〜E 全項目 OK** → Phase 6（投稿）へ進む
- **1つでも NG** → sub-implementer に修正を依頼してから再チェック
- **D1〜D5 のいずれかが NG** → 必ず修正（初心者が迷子になる最大の原因）


=== THUMBNAIL_GUIDE.md ===
# サムネイル設計ガイド v3.0

note.com のクリック率を最大化するサムネイル設計。
**目標：一目でターゲット読者が「自分ごと」と感じるデザイン**

---

## 基本ルール

```
① プロンプトは日本語で書く
② 「ゴシック体フォントを使用」と必ず書く
③ サイズは 1280×670px（16:9）固定
④ 情報は詰め込まない（1焦点の法則）
⑤ 「Claude」「ChatGPT」などの固有名詞は英語のままOK
```

---

## note.com 推奨サイズ

```
1280 × 670px（16:9）
コマンド：--aspect landscape
```

---

## パターン別プロンプト

### パターン1：キャッチコピー型（解説・まとめ記事）

**用途：** ノウハウ・解説・まとめ系

```
note.com のサムネイル画像を1枚作成してください。
画像比率は横1280px × 縦670px（16:9）。ゴシック体フォントを使用。
背景：明るい青のグラデーション。
中央に大きく太字で「[キャッチコピー]」と表示。
下部に小さく「[補足テキスト]」。
右下にシンプルなイラスト（[テーマに合ったアイコン]）。
パステルカラー、フラットデザイン、プロフェッショナルなデザイン。
```

---

### パターン2：数字強調型（〇選・ランキング記事）

**用途：** 〇つの方法・ランキング・まとめ系

```
note.com のサムネイル画像を1枚作成してください。
画像比率は横1280px × 縦670px（16:9）。ゴシック体フォントを使用。
背景：濃い紺色。
左側に大きく「[N]」の数字を黄色で表示。
右側に「[タイトル]」を白い太字で表示。
下部に「[補足]」を小さく表示。
モダンでシンプルなデザイン。
```

---

### パターン3：ツール比較型（比較記事）

**用途：** AとBを比較する記事

```
note.com のサムネイル画像を1枚作成してください。
画像比率は横1280px × 縦670px（16:9）。ゴシック体フォントを使用。
中央に縦の区切り線。
左側：「[ツールA]」のロゴまたはアイコン、青いグロー効果。
右側：「[ツールB]」のロゴまたはアイコン、オレンジのグロー効果。
上部中央：「どちらを選ぶ？」を大きく表示。
暗い背景、劇的な照明効果、プロフェッショナルなデザイン。
```

---

### パターン4：キャラクター型（体験談・ストーリー記事）

**用途：** 体験談・失敗談・成功体験

```
note.com のサムネイル画像を1枚作成してください。
画像比率は横1280px × 縦670px（16:9）。ゴシック体フォントを使用。
右側に[キャラクター・人物]のイラスト（シンプルなフラットデザイン）。
左側に吹き出しで「[キャッチコピー]」を大きく表示。
背景：[テーマに合った色]の明るい背景。
親しみやすい、ポップなデザイン。
```

---

### パターン5：ビフォーアフター型（効率化・改善記事）

**用途：** 効率化・改善・生産性UP系

```
note.com のサムネイル画像を1枚作成してください。
画像比率は横1280px × 縦670px（16:9）。ゴシック体フォントを使用。
左右2分割のレイアウト。
左側（赤系）：「導入前」のラベル、困った顔のアイコン、マイナスなイメージ。
右側（緑系）：「導入後」のラベル、笑顔のアイコン、プラスなイメージ。
中央に矢印と「[数値・成果]」を大きく表示。
フラットデザイン、パステルカラー。
```

---

## 記事タイプ × 推奨パターン

| 記事タイプ | 推奨パターン |
|-----------|------------|
| ノウハウ・解説 | パターン1（キャッチコピー型） |
| 〇選・まとめ | パターン2（数字強調型） |
| ツール比較 | パターン3（ツール比較型） |
| 体験談・ストーリー | パターン4（キャラクター型） |
| 効率化・改善 | パターン5（ビフォーアフター型） |

---

## 生成コマンド

```bash
cd skill/nanobanana2

python scripts/run.py generate.py \\
  --prompt \"[上記パターンのプロンプト]\" \\
  --output \"../../output/articles/images/[slug]_thumb.png\" \\
  --aspect landscape
```

---

## 品質チェック（生成後）

- [ ] タイトルや文字がはっきり読めるか
- [ ] スマホの小さいサムネイルサイズでも認識できるか
- [ ] 情報が詰め込まれすぎていないか（1焦点）
- [ ] 記事の内容を一目で表しているか
- [ ] 文字・背景のコントラストが十分か


=== 18コラム構造詳細分析.md ===
# 18コラム構造詳細分析レポート

## 1. 冒頭キャッチから目次までの文章量

### 冒頭キャッチ構造
```
【衝撃的な一文】（30-50文字）
「○○○○」

【感情揺さぶる導入】（100-150文字）
この言葉を信じて...（衝撃的な事実・数字）
```

### 冒頭キャッチ後の段落構成
- **第1段落**（150-200文字）：共感・同調部分
  - 読者の現状への理解
  - 「あなたも○○で悩んでいませんか？」
  - 問題の共有化

- **第2段落**（200-250文字）：問題の深刻化
  - 現状維持の危険性
  - 「このままでは○○になる」
  - 緊急性の演出

- **第3段落**（180-220文字）：解決策の存在示唆
  - 「実は、○○する方法がある」
  - 希望の提示
  - 記事価値の予告

### 導入部分の総文字数
- **冒頭キャッチ**：30-50文字
- **導入3段落**：530-670文字
- **導入部合計**：560-720文字（全体の10-15%）

## 2. 目次の項目数

### 標準的な目次構成
```
## 目次
1. [問題の本質/現状分析]
2. [失敗パターン/よくある間違い]
3. [正しいアプローチ/解決策]
4. [具体的実践方法]
5. [まとめ/次のステップ]
```

### 目次の特徴
- **基本項目数**：4-5項目（まとめ含む）
- **「まとめ」の包含**：100%含まれる
- **文字数**：80-120文字
- **配置**：冒頭キャッチ直後

## 3. 各セクションのボリューム

### セクション1：問題の本質（600-800文字）
- **段落数**：3-4段落
- **具体例**：1-2個
- **内容**：
  - 表面的問題vs根本的問題
  - 業界常識への疑問提起
  - 読者の盲点指摘

### セクション2：失敗パターン（700-900文字）
- **段落数**：4-5段落
- **具体例**：2-3個
- **内容**：
  - よくある間違い事例
  - 失敗する人の共通点
  - 避けるべき行動パターン

### セクション3：正しいアプローチ（800-1000文字）
- **段落数**：4-6段落
- **具体例**：2-4個
- **内容**：
  - 独自手法の解説
  - 成功事例の詳細
  - 効果のメカニズム

### セクション4：具体的実践方法（1000-1200文字）
- **段落数**：5-7段落
- **具体例**：3-5個
- **内容**：
  - ステップバイステップ手順
  - 実践時の注意点
  - 効果測定方法

### セクション5：まとめ（400-600文字）
- **段落数**：2-3段落
- **具体例**：1-2個
- **内容**：
  - 重要ポイント再確認
  - 次のステップ提示
  - 行動促進メッセージ

## 4. アクションプランの構造

### 配置位置
- **標準配置**：セクション3とセクション4の間
- **代替配置**：セクション4の後半部分
- **頻度**：100%のコラムに含まれる

### 項目数と構造
```
今すぐやるべき3つのアクション

【第1ステップ】今日中にやること（80-100文字）
○○○を確認する。具体的には...

【第2ステップ】今週中にやること（100-120文字）
○○○を実践する。手順としては...

【第3ステップ】今月中にやること（120-150文字）
○○○を最適化する。ポイントは...
```

### 文字数配分
- **見出し**：20-30文字
- **各アクション**：80-150文字
- **全体**：300-450文字

## 5. CTAの構造

### 「選択肢」パターンの詳細構造
```
【決断促進見出し】（30-40文字）
あなたには2つの選択肢しかない

【選択肢1】現状維持パターン（80-120文字）
選択肢1：今まで通り、○○を続ける。
その結果、○○になり、○○で後悔する。

【選択肢2】変革パターン（100-150文字）
選択肢2：○○で、○○を実現する。
その結果、○○が手に入り、○○な人生になる。

【決断促進】（50-80文字）
問題は、あなたがどちらを選ぶか。
時間は限られている。

【最終行動促進】（100-150文字）
○○な人生を送りたいなら、今すぐ○○を始めよう。
明日からではなく、今日から。
あなたの人生は、今この瞬間から変わる。
```

### CTAの文字数と段落数
- **段落数**：4-5段落
- **総文字数**：360-540文字
- **配置位置**：記事最下部

## 6. 全体テンプレート構造

### 完全版テンプレート
```
# [衝撃的タイトル]

「[衝撃的な一文]」

[感情揺さぶる導入]（100-150文字）

[共感・同調段落]（150-200文字）

[問題深刻化段落]（200-250文字）

[解決策存在示唆段落]（180-220文字）

## 目次
1. [問題の本質]
2. [失敗パターン]
3. [正しいアプローチ]
4. [具体的実践方法]
5. [まとめ]

## 1. [問題の本質]（600-800文字）
[3-4段落構成、具体例1-2個]

## 2. [失敗パターン]（700-900文字）
[4-5段落構成、具体例2-3個]

## 3. [正しいアプローチ]（800-1000文字）
[4-6段落構成、具体例2-4個]

### 今すぐやるべき3つのアクション
[第1ステップ]（80-100文字）
[第2ステップ]（100-120文字）
[第3ステップ]（120-150文字）

## 4. [具体的実践方法]（1000-1200文字）
[5-7段落構成、具体例3-5個]

## 5. [まとめ]（400-600文字）
[2-3段落構成、具体例1-2個]

---

あなたには2つの選択肢しかない

選択肢1：[現状維持パターン]（80-120文字）

選択肢2：[変革パターン]（100-150文字）

問題は、あなたがどちらを選ぶか。（50-80文字）

[最終行動促進]（100-150文字）
```

## 7. 特筆すべき構造特徴

### 冒頭部分の展開パターン
1. **衝撃フック**：読者の注意を一瞬で奪う
2. **共感導入**：読者の現状に寄り添う
3. **危機感醸成**：現状維持の危険性を強調
4. **希望提示**：解決策の存在を示唆
5. **記事価値予告**：続きを読む動機を作る

### 感情設計の精密性
- **感情の波**：衝撃→共感→不安→希望→確信→決断
- **強度調整**：適度な刺激で読者を離脱させない
- **継続技法**：各段落末尾に「引き」を作る

### 実践性の担保
- **3段階アクション**：今日・今週・今月の明確な区分
- **具体的手順**：抽象論でなく実行可能な内容
- **効果測定**：結果が見える仕組みの提示

## 8. 文字数配分（総文字数8000-12000文字）

- **導入部**：560-720文字（10-15%）
- **セクション1**：600-800文字（10-12%）
- **セクション2**：700-900文字（12-15%）
- **セクション3**：800-1000文字（15-18%）
- **アクションプラン**：300-450文字（5-7%）
- **セクション4**：1000-1200文字（18-22%）
- **セクション5**：400-600文字（8-10%）
- **CTA**：360-540文字（6-8%）

この詳細分析により、読者を最後まで引きつけ、確実に行動を促すコラム構造を再現できます。

=== コピーライティング強化ツール.txt ===
# コピーライティング強化ツール

## 第1章：単語至上主義の実践法

### 1.1 単語が文章に与える影響

コピーライティングの世界において、単語の選択は成功と失敗を分ける決定的な要素です。単語は文章の最小単位でありながら、最大の影響力を持っています。

**単語至上主義の核心：**
- 単語が全ての基本 – 文章を構成する最小単位は単語
- 単語の選択が読者の反応を左右する
- 理論よりも実践的な単語選びに集中する
- 複雑なフレームワークより単純な単語の入れ替えが効果的

**単語選びの重要性：**
- 適切な単語の選択で、同じ内容でも反応率が2〜10倍変わる
- 爬虫類脳（古い脳）を刺激する単語が特に強力
- 感情、生存、繁殖に関連する単語は本能的な反応を引き起こす
- 具体的で感覚的な単語は抽象的な単語より効果が高い

**業界理論からの脱却：**
- なんとか理論、なんとか心理学に頼り過ぎない
- テンプレートや写経作業を超えた実践的アプローチ
- 権威の書籍やSNS発信者の真似ではなく、現場での効果を重視
- 複雑な理論より、単純な単語変更の積み重ねが実際の結果を生む

### 1.2 単語選びの基本原則

効果的な単語選びには、いくつかの基本原則があります。これらを理解し実践することで、コピーライティングの質を大幅に向上させることができます。

**刺激性の原則：**
- 読者の感情や本能を刺激する単語を優先する
- 中立的な単語より強い反応を引き起こす単語を選ぶ
- 読者の五感に訴える具体的な単語を使用する
- 強い感情（恐怖、喜び、驚き、怒りなど）を喚起する単語が効果的

**具体性の原則：**
- 抽象的な表現より具体的な表現を選ぶ
- 数字や固有名詞を効果的に使用する
- 読者がイメージしやすい具体例を示す単語を選ぶ
- 「良い」より「素晴らしい」、「素晴らしい」より「圧倒的」など具体度を上げる

**関連性の原則：**
- ターゲット層に合わせた単語選びをする
- 読者の悩み、欲望、恐れに関連する単語を使用する
- 読者の使う言葉や業界用語を適切に取り入れる
- 読者の現実世界と理想世界の架け橋となる単語を選ぶ

**バランスの原則：**
- 13のカテゴリーから幅広く単語を選択する
- 偏った単語選びを避け、多様な刺激を提供する
- ジャンルや目的に応じて単語のバランスを調整する
- 読みやすさと刺激性のバランスを考慮する

### 1.3 活用の3ステップ

単語至上主義を実践するための、シンプルながら効果的な3つのステップを紹介します。

**STEP1：文章を書く**
- まずは普通に文章を書く
- または、AIに代筆させる
- 上手い人の文章をリライトする
- この段階では流暢さや内容に集中し、単語選びは後回しにする

**STEP2：刺激ワード集をチェック**
- 13ジャンルの単語から最適なものを選定する
- 爬虫類脳を刺激する単語を優先的に探す
- 各ジャンル30個程度の単語をチェックする
- 文脈や目的に合った単語をピックアップする

**STEP3：単語を入れ替える**
- 淡々と作業として単語を入れ替えていく
- 効果を確認しながら調整する
- 読みやすさと刺激性のバランスを見る
- 継続的に改善を重ねる

**効果的な入れ替えのコツ：**
- 一度に全ての単語を変えるのではなく、重要な部分から徐々に
- 特に見出し、導入部、結論部、CTAの単語を優先的に強化
- 文章全体の流れやトーンを維持しながら単語だけを変更
- 読者層に合わせた調整（過度な強調は逆効果になる場合も）

## 第2章：13カテゴリー詳細解説

### 2.1 簡単さ・手軽さのカテゴリー

「簡単さ・手軽さ」は、多くの読者が求める価値であり、行動障壁を下げるために重要なカテゴリーです。適切な単語選択で、あなたの提案が簡単で手軽であることを印象づけることができます。

**カテゴリーの心理的効果：**
- 「難しそう」という心理的障壁を取り除く
- 「自分にもできる」という自信を与える
- 「すぐに始められる」という即時性を感じさせる
- 「努力が少なく結果が得られる」という理想を描かせる

**「簡単さ・手軽さ」の強力な単語例：**
- サラリーマン向き
- ド素人
- 知識ゼロ
- 才能不要
- センス不要
- 初心者
- 平均以下
- 凡人
- 無名
- 実績ゼロ
- 世帯持ち
- 中年
- コントロール
- 支配
- 一括管理
- 自動ツール
- 不労所得
- 印税
- インカムゲイン
- 不労収入
- 差し出す
- ダウンロード
- インストール
- インプット
- ワンタッチ
- 設計図
- テンプレート
- メソッド
- 洗脳
- ワンクリック
- 一瞬
- タダ
- 無料
- 出来レース
- エスカレーター式
- 後出しジャンケン
- 極楽浄土
- スリータップ
- 才能不要
- センス不要

**使用タイミングと方法：**
- 導入部：参入障壁を下げるために使用
- 説明部：方法やステップの容易さを強調
- 不安解消部：「難しいのでは？」という疑念を払拭
- CTA直前：行動の簡単さを強調

**組み合わせ例：**
- 「ド素人でも知識ゼロから始められる」
- 「才能不要、センス不要の再現性100%の方法」
- 「平均以下の凡人が実績ゼロから月収100万円を達成」

### 2.2 秘匿性のカテゴリー

「秘匿性」は、特別な情報や知識へのアクセスという価値を示すカテゴリーです。人間の好奇心と特別感への欲求を刺激します。

**カテゴリーの心理的効果：**
- 「知る人ぞ知る」特別な情報という価値感
- 競争優位性への欲求を刺激
- 禁断の知識への好奇心を喚起
- 「他者より一歩先を行ける」という優越感

**「秘匿性」の強力な単語例：**
- 公開
- 伝授
- 暴露
- 技術
- 原則
- 神髄
- 方程式
- 家宝
- 伝家の宝刀
- 秘密
- 錬金術
- 門外不出
- 全知全能
- トップシークレット
- プライバシー
- 非公開
- 隠蔽
- オフレコ
- スパイ
- 一子相伝
- 裏口入学
- ゴーストライター
- ブラックボックス
- 機密ファイル
- ステルス
- 禁断
- 隠密
- 地下
- 特権階級
- 守秘義務
- 秘密保持契約
- 陰謀
- 潜入
- 闇営業
- 闇取引
- ディーラー
- もみ消し
- 模造品
- 贋作
- 真贋鑑定
- インサイダー
- 隠蔽工作
- 情報操作
- 箝口令
- もみ消し
- 八百長

**使用タイミングと方法：**
- タイトル：即座に興味を引くために使用
- 導入部：特別な情報が明かされることへの期待を高める
- コンテンツ説明：通常アクセスできない情報という価値を示す
- 差別化ポイント：一般的な情報との違いを強調

**組み合わせ例：**
- 「今回初公開！業界のプロだけが知る禁断の原則」
- 「インサイダーだけが実践する裏口手法を完全暴露」
- 「闇取引の世界で磨かれた秘密のテクニックを伝授」

### 2.3 お金のカテゴリー

「お金」は多くの人の根本的な欲求と直結するカテゴリーで、適切な単語選択で金銭的価値や成果を強く印象づけることができます。

**カテゴリーの心理的効果：**
- 経済的自由への欲求を刺激
- 安全と安定への基本的欲求に訴える
- 社会的地位の向上と関連付け
- 具体的な成果を可視化

**「お金」の強力な単語例：**
- 現金
- 現ナマ
- 預金残高
- 資産
- 入金
- 収入
- 売上げ
- 振込み
- 報酬
- ボーナス
- 臨時収入
- 賞与
- 継続収入
- 安定収入
- 札束
- キャッシュ
- 全財産
- ATM
- 一獲千金
- 配当金
- 贈呈
- ゴールドラッシュ
- アンダーグラウンドマネー
- リッチ
- ハイクラス
- チャリンチャリン
- 金塊
- インゴット
- インカムゲイン
- キャピタルゲイン
- 巨額

**使用タイミングと方法：**
- 結果説明：具体的な金銭的成果を示す
- ベネフィット説明：得られる経済的利益を強調
- 証言や事例：実際の金銭的成功を示す
- 未来予測：将来得られる金銭的変化を描写

**組み合わせ例：**
- 「通帳残高が一気に10倍になる札束量産システム」
- 「毎月安定した収入が入金される自動化の仕組み」
- 「一獲千金ではなく、着実に配当金が増える王道戦略」

### 2.4 強烈のカテゴリー

「強烈」は、インパクトや変化の大きさを伝えるカテゴリーで、並外れた効果や結果を印象づける単語群です。

**カテゴリーの心理的効果：**
- 通常を超える価値への期待感
- 劇的な変化や成果への興味喚起
- 「特別」「並外れた」という価値認識
- 強い印象を残し記憶に定着させる

**「強烈」の強力な単語例：**
- 密接な
- 親密な
- 綿密な
- 本質的な
- 強引な
- 圧倒的
- 最愛の
- 円滑
- 合法的
- 驚愕
- 脅威
- 劇的
- 衝動
- 衝撃
- 凶悪
- 非道徳
- 異常な
- 本能
- インサイダー
- フィクション
- 究極の
- 稀代の
- ノーベル賞級
- 怒涛
- 空前絶後
- 最新鋭
- 覆す
- 変貌
- 異次元の
- 維新
- 降臨
- 失墜
- 熱狂的
- 遺伝子レベル
- 卑怯な
- 獅子奮迅
- 一騎当千
- 起死回生
- 国士無双
- 百戦錬磨
- 風林火山
- 全身全霊
- 天下無双
- 一刀両断
- 先手必勝
- 一世風靡
- ドーパミン

**使用タイミングと方法：**
- タイトル：即座に注目を集める
- 導入部：強いインパクトで読み進めさせる
- 成果説明：並外れた結果を強調
- 結論部：最終的な価値の大きさを印象づける

**組み合わせ例：**
- 「圧倒的成果！衝撃の結果を生み出す究極の方法」
- 「業界の常識を覆す異常なスピードで成功した事例」
- 「怒涛の進化！空前絶後の変化をもたらす最新鋭システム」

### 2.5 恐怖のカテゴリー

「恐怖」は、損失回避の心理に訴えかけるカテゴリーで、適切に使用することで行動を促す強力な動機付けとなります。

**カテゴリーの心理的効果：**
- 損失回避本能を刺激（獲得欲より損失恐怖の方が心理的影響が大きい）
- 現状維持の危険性を認識させる
- 緊急性と行動必要性を喚起
- 解決策への強い渇望を生み出す

**「恐怖」の強力な単語例：**
- 破産
- ホームレス
- 職を失う
- 離婚
- 離婚要求
- 一家離散
- 植物人間
- 半身不随
- 入院
- 病気
- 入退院
- 意識不明
- 老衰
- 慰謝料
- 孤独
- 孤独死
- 悪魔
- 麻薬
- 崩壊
- 詐欺
- 腐敗
- 借金地獄
- 被害
- 法律スレスレ
- 凶悪事件
- 自殺
- 思考停止
- 消滅
- 警告
- 血液
- 中毒
- 降伏
- 墜落
- 失墜
- 根源
- 終止符
- 終焉
- 極悪非道
- 自暴自棄
- 魑魅魍魎
- 引導を渡す
- 疑心暗鬼
- 全身チューブ
- 集中治療室
- 悪性腫瘍
- カルト教団
- 社会のゴミ
- DQN
- ごろつき連中
- 悪党
- 掃き溜め
- 前科
- 内容証明
- 致死量
- 労働基準法違反
- リストカット
- 生命維持
- 地獄絵図
- 顔面蒼白
- 絶望の淵
- 負の連鎖
- カウントダウン
- 修羅場
- 八方塞がり
- 阿鼻叫喚
- 戦慄
- 頭蓋骨
- 奈落の底

**使用タイミングと方法：**
- 問題提起：現状や将来の危険性を示す
- 比較：何もしなかった場合の結末を描く
- 動機付け：行動の緊急性を強調
- 救済：提示した恐怖からの脱出方法を示す

**重要な注意点：**
- 過度な恐怖訴求は信頼性を損なう可能性
- 恐怖提示後は必ず解決策を示す
- ターゲット層に応じた適切な強度調整
- 具体的かつ現実的な恐怖シナリオを使用

**組み合わせ例：**
- 「経済崩壊の時代、何もしなければ破産は時間の問題」
- 「多くの起業家が陥る借金地獄から脱出する唯一の方法」
- 「絶望の淵から生還した起業家が語る修羅場サバイバル術」

### 2.6 人のカテゴリー

「人」のカテゴリーは、社会的地位や権威性を表現し、信頼性や憧れを喚起する単語群です。

**カテゴリーの心理的効果：**
- 社会的証明による信頼感の向上
- 権威性による説得力の増加
- 所属欲求や社会的認知への訴求
- 成功者との関連性による価値向上

**「人」の強力な単語例：**
- 重鎮
- 詐欺師
- 匿名
- 職業
- 支配者
- 奴隷
- 億万長者
- 第一人者
- マニア
- カリスマ
- フィクサー
- オーナー
- メンター
- マフィア
- ギャング
- シンデレラボーイ
- エキスパート
- ドン
- ボス
- 天下人
- 金の卵
- 著名人
- 帝王
- 名将
- 黒幕
- 覇者
- ウィナー
- マッドサイエンティスト
- パイオニア
- 主人公
- マスター
- 大富豪
- 成功者
- セレブ
- VIP
- 勝ち組
- 負け組
- 勝者
- 敗者
- 貴族
- 地主
- 財閥
- オーナー
- ペーペー
- ヒヨッコ
- 赤ん坊
- 素人
- 雑魚

**使用タイミングと方法：**
- 信頼構築：専門性や権威性を示す
- 社会的証明：支持層や成功例を示す
- モデル提示：理想的なモデルを示す
- 対比：理想と現実の差を示す

**組み合わせ例：**
- 「業界の重鎮も認める革新的メソッド」
- 「億万長者だけが知るカリスマ起業家の秘密」
- 「成功者と敗者を分ける唯一の違い」

### 2.7 希少性のカテゴリー

「希少性」は、限られた機会や特別な価値を表現し、獲得欲求を高める単語群です。

**カテゴリーの心理的効果：**
- 希少なものへの獲得欲求を刺激
- FOMO（Fear of Missing Out）を喚起
- 特別感や優越感を創出
- 緊急行動を促進

**「希少性」の強力な単語例：**
- 一縷の望み
- 1mm
- 唯一
- 業界初
- 世界初
- 歴史的瞬間
- ツチノコ
- 未確認
- 唯一無二
- レア
- S級
- プレミアム
- 千に一つ
- 万に一つ
- 億に一つ
- 枯渇寸前
- 国宝級
- 入手困難
- 秘宝
- コレクターズアイテム
- スペシャルエディション
- ハンドメイド
- 入手困難
- 限定生産
- 限定モデル
- 期間限定
- 特別仕様
- 今世紀最後
- ラストワン
- 廃盤
- 絶版
- 記念モデル
- アニバーサリー
- 免許皆伝
- 人類史上初
- 口伝
- 奥義
- 秘伝書
- 真髄
- 免許皆伝
- 一子相伝
- 人間国宝

**使用タイミングと方法：**
- オファー説明：限定性や特別性を強調
- 緊急性創出：「今」行動する理由を示す
- 差別化：一般的な商品・サービスとの違いを強調
- 価値向上：希少性による価値の増加を示す

**組み合わせ例：**
- 「業界初、唯一無二の革命的システム」
- 「S級の限定コンテンツ、残りわずか3席」
- 「人類史上初、億に一つの機会」

### 2.8 新しさ・古さのカテゴリー

「新しさ・古さ」は、革新性や伝統的価値を表現し、時間軸での価値を印象づける単語群です。

**カテゴリーの心理的効果：**
- 新しさ：進歩や革新への期待を喚起
- 古さ：実証済みの信頼性や伝統的価値を強調
- 両極の活用：状況に応じた最適な価値訴求
- 時代感覚による差別化

**「新しさ・古さ」の強力な単語例：**
- NEO
- ニュー
- ネクスト
- バーチャル
- 人工知能
- AI
- テクノロジー
- 亜流
- 二番煎じ
- 次世代の
- 江戸時代から伝わる
- 古来
- 伝承された
- 継承された
- 最前線
- パラダイムシフト
- 前人未到
- 歴史的
- 新感覚
- 新機軸
- 先人の智慧
- 叡智
- 新次元
- 革命
- 未開拓
- 時代遅れ
- 中年オヤジ
- ゲームチェンジャー
- 型破り
- 転換点
- ニューウェーブ
- 斬新
- メタモルフォーゼ
- 時代の趨勢
- 世界の潮流
- 一新
- 新機軸
- ブレイクスルー
- ファイナル
- 決定版
- 完全版

**使用タイミングと方法：**
- 商品説明：革新性や伝統的価値を強調
- 市場位置づけ：競合との差別化ポイントとして
- 問題解決：新しいアプローチや古来の知恵として
- 期待感醸成：次世代や最新の価値として

**組み合わせ例：**
- 「次世代のAIテクノロジーを駆使した革命的システム」
- 「古来から伝承された叡智と最新技術の融合」
- 「業界にパラダイムシフトをもたらす型破りな発想」

### 2.9 証拠のカテゴリー

「証拠」は、信頼性や実証性を高め、読者の疑念を払拭する単語群です。

**カテゴリーの心理的効果：**
- 信頼性の向上と疑念の払拭
- 科学的・客観的根拠による説得力強化
- リスク認識の低減
- 論理的思考層への訴求

**「証拠」の強力な単語例：**
- 大義名分
- 裏付け
- DNA
- アリバイ
- 痕跡
- 保証書
- 証明
- 客観的立証
- 証明書
- 形跡
- 免罪符
- 研究データ
- 統計データ
- モニター
- 特許取得済み
- 特許出願中
- 医学的根拠
- 医師推奨
- 専門家監修
- 政府公認
- ウワサ
- 体験談
- 太鼓判
- お墨付き
- 真贋鑑定
- 裏付け調査
- 裏取り
- 証言
- 検証プロセス
- 検証メカニズム
- 追跡システム

**使用タイミングと方法：**
- 信頼構築：実証性や権威性を示す
- 不安解消：リスクや疑念の払拭
- 差別化：信頼性による競合との差異
- 結論強化：提案や主張の裏付け

**組み合わせ例：**
- 「特許取得済みの技術に裏付けられた効果」
- 「医学的根拠と専門家監修による確かな方法」
- 「1,000人の体験者が証言する驚異の結果」

### 2.10 数のカテゴリー

「数」は、量や規模を印象づけ、具体性や圧倒感を与える単語群です。

**カテゴリーの心理的効果：**
- 具体性による信頼性向上
- 量や規模による圧倒感
- 無限の可能性や豊かさの印象
- 測定可能な価値の認識

**「数」の強力な単語例：**
- オンパレード
- オンリー
- ワンパターン
- 天文学的
- 無限大
- 無尽蔵
- 人海戦術
- 銀河
- 雨後の筍
- ひっきりなし
- 果てしない
- 満載
- 99.99%
- てんこ盛り
- 玉石混淆
- 一握り
- 稀有
- 一欠片
- 大海の一滴
- 焼け石に水
- 少数精鋭
- 屈指
- ごぼう抜き
- 万に一つ
- 億に一つ
- ごまんと
- ウジャウジャ

**使用タイミングと方法：**
- 成果説明：具体的な数値による実績
- 可能性提示：無限や膨大な機会の提示
- 比較：一般的な結果との違いを示す
- インパクト強化：極端な数値による印象付け

**組み合わせ例：**
- 「天文学的な成果を生み出す無限大の可能性」
- 「99.99%の人が知らない、屈指の実績者だけの秘密」
- 「果てしない可能性を秘めた満載の特典」

### 2.11 時間のカテゴリー

「時間」は、緊急性や時間的価値を強調し、行動を促すための重要な単語群です。

**カテゴリーの心理的効果：**
- 緊急性の創出による即時行動の促進
- 時間的希少性の認識による価値向上
- 機会損失への恐怖（FOMO）喚起
- 時間軸での価値認識の変化

**「時間」の強力な単語例：**
- Xデー
- 突如
- 刻一刻
- 電光石火
- 不朽不滅
- 千載一遇
- 未曾有
- 短期集中
- 四六時中
- 一期一会
- 瞬時
- 一瞬
- カウントダウン
- 永劫回帰
- 急ピッチ
- タイムリミット
- 先着順
- 期間限定
- 人数限定
- 0:00:00
- ギリギリ
- 24/7（24時間365日）
- 一刻の猶予
- 大詰め
- ヤマ場
- クライマックス
- 忙殺
- 分刻み
- 瀬戸際
- 正念場

**使用タイミングと方法：**
- オファー説明：限定時間や締切の明示
- 緊急性創出：行動の即時性を強調
- 価値強調：時間的希少性による価値増大
- 機会損失訴求：見逃すリスクの強調

**組み合わせ例：**
- 「千載一遇のチャンス、24時間限定の特別オファー」
- 「刻一刻と迫る締切、先着30名様限定」
- 「電光石火のスピードで結果を出す短期集中プログラム」

### 2.12 名称のカテゴリー

「名称」は、価値や所属感を高める名称表現で、権威性や特別感を創出する単語群です。

**カテゴリーの心理的効果：**
- 所属欲求の充足による価値向上
- 公式性・権威性の印象付け
- 組織的・体系的印象の創出
- ブランド価値の強化

**「名称」の強力な単語例：**
- クラブ
- 講座
- スクール
- フォーミュラ
- 塾
- サロン
- ファミリー
- サークル
- プロジェクト
- マスターズ
- マスタリー
- コミュニティ
- ギルド
- THE●●
- 桃源郷
- アカデミー
- アカデミア
- ラボ
- ラボラトリー
- ネットワーク
- ファーム
- ファクトリー
- 研究所
- 研究室
- ランド
- ワールド
- ユートピア
- ユニオン
- アトリエ
- ゼミ
- ユニバーシティ
- カレッジ
- ZAP
- シンジケート
- エキスパート

**使用タイミングと方法：**
- 商品・サービス名：権威性や所属感を高める命名
- グループ化：顧客や参加者の所属感創出
- 差別化：一般的な商品との区別
- ブランディング：独自性や特別感の強化

**組み合わせ例：**
- 「THE成功者アカデミー、限定メンバー募集」
- 「億万長者育成プロジェクト、特別参加枠」
- 「成功の法則マスタリー、秘密のコミュニティ」

### 2.13 性のカテゴリー（ビジネス用途では適切な配慮を）

「性」のカテゴリーは、強い本能的反応を引き出す単語群です。ビジネス用途では細心の注意と適切な文脈での使用が必要です。

**カテゴリーの心理的効果：**
- 基本的な本能への訴求
- 強い感情や反応の喚起
- 記憶への定着率向上
- 注目度の劇的な増加

**「性」の適切な使用例（ビジネス文脈）：**
- 「魅力的な」「惹きつける」
- 「情熱的な」「熱中させる」
- 「夢中になる」「没頭する」
- 「魅了する」「心を奪われる」

**使用の注意点：**
- ビジネス文脈では直接的な性的表現は避ける
- 暗示的・比喩的表現にとどめる
- ターゲット層の特性と文化的背景を考慮
- 品位と信頼性を損なわないよう配慮

**適切な活用法：**
- 情熱や魅力の表現として隠喩的に使用
- 強い感情や関与を示す文脈で間接的に活用
- 過度な使用や不適切な文脈での使用は厳に避ける
- より適切な代替表現があれば優先的に使用

## 第3章：段階別強化パターン

### 3.1 基本文から強化文への変換例

単語の入れ替えにより、同じ内容でも伝わる印象や効果が大きく変わります。段階的な強化例を通じて、その具体的な方法と効果を学びましょう。

**変更前（基本文）：**
```
このツールを使えば稼げます。
毎日の作業が楽になって、
収入が増えていきます。
```

**変更後（強化文）：**
```
この秘密のシステムを手に入れた瞬間から、
あなたの通帳残高は劇的に変貌を遂げ、
桁違いの不労所得が舞い込み続けるでしょう。
```

**使用した強化単語：**
- 「ツール」→「秘密のシステム」（秘匿性）
- 「使えば」→「手に入れた瞬間から」（時間）
- 「稼げます」→「通帳残高は劇的に変貌を遂げ」（お金＋強烈）
- 「楽になって」→省略（情報の集約）
- 「収入が増えていきます」→「桁違いの不労所得が舞い込み続ける」（数＋お金）

**段階的強化の例：**
- 弱：「このツールを使えば収入が増えます」
- 中：「この特別なシステムでお金が増えていきます」
- 強：「この秘密のシステムで通帳残高が劇的に増加」
- 最強：「この秘密のシステムを手に入れた瞬間から、あなたの通帳残高は劇的に変貌を遂げ、桁違いの不労所得が舞い込み続けるでしょう」

### 3.2 ビフォーアフター集

様々なジャンルや文脈における単語強化のビフォーアフター例を集めました。これらを参考に、自分の文章にも応用できます。

**セールスレター導入部：**
- 変更前：「多くの人は毎日頑張っているのに成果が出ません」
- 変更後：「多くの人は毎日必死で努力しているのに、破産の淵へと追いやられています」

**商品説明部：**
- 変更前：「このプログラムは効果的なマーケティング手法を教えます」
- 変更後：「この禁断のプログラムは、億万長者だけが密かに実践してきた、圧倒的な成果を生み出す秘匿のマーケティング奥義を完全公開します」

**行動喚起部：**
- 変更前：「今すぐお申し込みください」
- 変更後：「今この瞬間、あなたの人生を劇的に変える決断をしてください」

**保証説明部：**
- 変更前：「30日間の返金保証があります」
- 変更後：「絶対の自信があるからこそ、奇跡の変化を体感できなければ、一切の質問なしで全額返金保証します」

**稀少性訴求部：**
- 変更前：「限定50名様のみの販売です」
- 変更後：「唯一無二の特別枠、残りわずか13席の超限定募集です」

### 3.3 強度別バリエーション

同じメッセージでも、ターゲットや媒体に応じて単語の強度を調整することが重要です。以下に強度別のバリエーション例を示します。

**テーマ：「結果が出る方法」の説明**

**最弱（保守的なビジネス層向け）：**
「効率的な成果を上げるメソッドを提供します。このアプローチは多くの企業で検証され、着実な結果をもたらしています。」

**弱（初心者・慎重な層向け）：**
「成功への近道を発見しました。このシンプルな方法は、初心者でも確実に結果が出せる実践的なシステムです。」

**中（一般向け）：**
「驚くほど早く結果を出せる秘訣を公開します。このユニークな方法で、多くの人が短期間で大きな成果を手にしています。」

**強（行動的な層向け）：**
「圧倒的な成果を生み出す禁断の方法を暴露します。この革命的システムで、あなたの収入は爆発的に増大するでしょう。」

**最強（刺激に反応する層向け）：**
「業界の常識を破壊する衝撃の秘匿技術。たった7日で通帳残高が激変する異次元の収益システムを今だけ特別公開。99.9%が知らない億万長者だけの奇跡の方法。」

**強度調整のポイント：**
- ターゲット層の特性に合わせる
- メディアの性質に応じて調整
- 既存の信頼関係に基づいて強度を決める
- テスト・測定で最適な強度を見つける

## 第4章：目的別単語活用法

### 4.1 信頼構築に効果的な単語群

読者との信頼関係を構築する段階では、特定の単語群が効果的です。適切に使用することで、信頼性と権威性を高めることができます。

**信頼構築の核心単語：**
- **証拠カテゴリー：** 証明書、医学的根拠、太鼓判、特許取得済み
- **人カテゴリー：** 専門家、権威、カリスマ、第一人者
- **数カテゴリー：** 具体的数値、実績数、統計データ
- **時間カテゴリー：** 歴史、経験年数、継続期間

**信頼構築のための組み合わせ例：**
- 「業界の第一人者も認める、特許取得済みの革新的メソッド」
- 「10年以上の研究と1,000人以上の成功実績に裏付けられた確かな方法」
- 「医学的根拠に基づいた、専門家チームが開発した唯一のシステム」

**信頼構築段階での単語活用ポイント：**
- 過度な誇張を避け、検証可能な事実を基にする
- 具体的な数字や証拠を示す
- 権威性を示す単語と実績を組み合わせる
- 透明性と誠実さを示す表現を含める

**効果的な信頼構築フレーズ集：**
- 「独自の研究により実証された」
- 「○○大学との共同研究で確認された」
- 「○年の実績と○○人の成功者が証明する」
- 「満足度98.7%の圧倒的支持」
- 「業界で唯一の○○認定を取得」

### 4.2 行動喚起を促す表現集

読者を具体的な行動へと導くためには、強力な行動喚起表現が必要です。適切な単語選択で、行動への障壁を下げ、動機を高めることができます。

**行動喚起の核心単語：**
- **時間カテゴリー：** 今すぐ、瞬時、タイムリミット、カウントダウン
- **希少性カテゴリー：** 限定、残りわずか、特別枠、最後の機会
- **強烈カテゴリー：** 劇的、圧倒的、革命的、決定的
- **恐怖カテゴリー：** 見逃す、失う、後悔、チャンスロス

**行動喚起の組み合わせ例：**
- 「残りわずか3席！今すぐ決断してください」
- 「この決定的チャンスを見逃せば、永遠に後悔することになるでしょう」
- 「タイムリミットは今夜24時。特別枠が埋まる前に行動を」

**行動喚起の段階的強化：**
- 弱：「お申し込みはこちら」
- 中：「今すぐお申し込みください」
- 強：「残り席わずか。今すぐ決断してください」
- 最強：「残り3席のみ。このページを離れると二度とこの特別枠は手に入りません。今この瞬間に決断してください」

**行動障壁を下げる表現：**
- 「たった2分で完了」
- 「クリック一つで始められる」
- 「面倒な手続きは一切なし」
- 「すべて自動でセットアップ」
- 「今なら初期費用0円」

### 4.3 緊急性を高める単語選択

限定性と緊急性は、読者の行動を促す強力な心理的トリガーです。適切な単語選択で、「今」行動することの重要性を伝えることができます。

**緊急性の核心単語：**
- **時間カテゴリー：** 締切、期限、カウントダウン、残り時間
- **希少性カテゴリー：** 限定枠、残席、特別募集、一度きり
- **強烈カテゴリー：** 最後の、二度と、決定的、唯一の
- **恐怖カテゴリー：** 見逃し、損失、後悔、終了

**緊急性を高める段階的表現：**
- 弱：「期間限定のオファーです」
- 中：「今週末までの限定募集です」
- 強：「残り24時間。締切後は二度とこの条件では提供しません」
- 最強：「あと12時間3分。このカウントダウンが0になると、特別価格は永久に失われます」

**効果的な緊急性フレーズ集：**
- 「この機会は二度と訪れません」
- 「先着30名様限定の特別枠」
- 「24時間以内の決断者だけに特別ボーナス」
- 「今日の23:59で完全終了」
- 「残りわずか3席。次回はいつになるか不明」

**緊急性表現使用の注意点：**
- 嘘の緊急性は信頼を大きく損なう
- 実際の限定性や締切を設ける
- 過度な使用は効果が薄れる
- ターゲット層に合わせた適切な強度を選択

## 第5章：単語帳活用システム

### 5.1 検索・活用の効率的方法

単語帳を最大限に活用するためには、効率的な検索・参照システムが必要です。以下の方法で、必要な単語を素早く見つけ、活用することができます。

**効率的な検索方法：**
1. **目的別検索**：信頼構築、行動喚起、緊急性など目的に応じた単語を探す
2. **カテゴリー別検索**：13のカテゴリーから適切なものを選ぶ
3. **強度別検索**：文脈や読者に合わせた強度の単語を探す
4. **感情別検索**：喚起したい感情（恐怖、喜び、驚きなど）に基づく検索

**単語帳活用の実践的ワークフロー：**
1. 基本文章を作成する
2. 強化したいポイントを特定する
3. 適切なカテゴリーと強度を決める
4. 単語帳から候補を選び出す
5. 文脈に合わせて調整する
6. 効果を確認し必要に応じて微調整する

**デジタル活用のコツ：**
- スプレッドシートで単語をカテゴリー化し、フィルタリング機能を活用
- テキストエディタの検索機能を使って素早く単語を探す
- ショートカットや定型文として頻繁に使う単語群を保存
- AIツールと組み合わせて単語提案を受ける

### 5.2 カスタマイズと拡張方法

単語帳は基本的なものを提供していますが、自分のニーズに合わせてカスタマイズし、拡張していくことで効果が高まります。

**カスタマイズの方法：**
- 自分の業界や専門分野に特化した単語を追加
- 成果の高かった表現を記録し、単語帳に追加
- 競合の効果的な表現を分析し、取り入れる
- 読者からのフィードバックに基づいて調整

**自己単語帳の構築法：**
- 効果的だった単語や表現を常にメモする習慣をつける
- A/Bテストで高い反応があった表現を記録
- 業界の成功者の表現を分析し、エッセンスを抽出
- 時代やトレンドに合わせて定期的に更新

### 5.3 単語帳の定期的更新

言葉の効果や流行は変化するため、単語帳は定期的に更新することが重要です。

**更新のポイント：**
- 反応率の高い表現と低い表現を定期的に分析
- 新しいトレンドやバズワードを取り入れる
- 時代遅れになった表現を除外または更新
- 読者層の変化に合わせて調整

**更新の頻度：**
- 基本的には3-6ヶ月ごとに見直し
- 大きな市場変化があった場合はすぐに対応
- A/Bテストの結果に基づいて随時更新
- 季節やイベントに合わせた特別な単語セットの準備

## 付録：完全単語リスト

上記の章で説明した13カテゴリーの単語リスト全体を商材屋向けコピーライティング単語帳.csvから抽出し、カテゴリー別に整理したものです。これらを目的に応じて適切に選択・活用してください。

カテゴリー別索引、効果別索引、活用難易度別索引の詳細は、第2章で各カテゴリーの解説とともに掲載しています。必要に応じて参照してください。

**※注意：適切な文脈と倫理的な配慮のもとで使用することが重要です。過度な表現や誇張は、信頼性を損なう可能性があります。**
```


=== コラム作成絶対禁止事項.txt ===
# コラム作成絶対禁止事項

## 🚨 最重要禁止事項

### 文字装飾の完全禁止
- **アスタリスク（*、**、***）**: 太字・強調での使用絶対禁止
- **アンダースコア（_、__）**: イタリック・強調での使用絶対禁止
- **シャープ（#、##、###）**: 見出しマークアップ使用絶対禁止
- **ハイフン（-、--）**: リスト・区切り線での使用絶対禁止
- **ダブルクォーテーション（\"\"、\"\"）**: 引用・強調での使用絶対禁止
- **コロン（：）**: 箸条書き・例示での使用絶対禁止
- **その他記号（『』、【】）**: 括弧系装飾の使用絶対禁止

### 二人称の使用禁止
- 「あなた」「あなたは」「あなたが」「あなたの」等の使用絶対禁止
- 主語を省略するか、読者を指す場合は別の表現を使用
- 例：「あなたも経験があるでしょう」→「誰もが一度は経験すること」

### 内部構造の露出禁止
- 「【目的】」「【問題】」「【手段】」等の教育要素名の使用禁止
- 「○つ目の要素は」「教育です」等の説明的表現禁止
- 「＝○○の教育＝」等の内部マーカー使用禁止
- 教育要素は自然な文章に溶け込ませること

### 文章の重複・繰り返し禁止
- 同じフレーズ・文章を複数箇所で使用することを絶対禁止
- 特に定型的なつなぎ文句（「でも多くの人は気づいていません」等）の重複禁止
- 似たような表現の繰り返しも避ける
- 各セクションで新しい切り口・表現を心がける
- 冒頭とセクション内で同じ表現を使わない

### 単語の多用・重複禁止
- 同じ単語を近い箇所で繰り返し使用することを禁止
- 特にメインキーワード（「アドアフィ経験者」等）の連続使用禁止
- 類似語・代替表現での言い換えを必須とする
- 同じ単語が1段落内に2回以上出現することを禁止
- 文中での単語重複（「経験を経験している」等）も絶対禁止

### 論理的整合性の確保
- 冒頭で提示した数字・条件と事例の数字に矛盾がないかチェック必須
- 「300万の壁を超えられない」と言った後に「500万で停滞」のような矛盾禁止
- 事例の数字は冒頭の設定と整合性を保つ
- 読者が「あれ？おかしい」と思う数字の矛盾を徹底排除

### 命令形の使用禁止
- 「○○せよ」「○○しろ」等の命令形は絶対禁止
- 「○○してください」「○○しましょう」等の提案形に変更

## NGワード・表現一覧

### セールス関連
- セールスレター
- 具体的な金額（○○円、○○万円等）
- 断定保証（必ず、確実に、100%、絶対に）
- 購入促進（今すぐ購入、お申し込みはこちら）
- 限定性煽り（限定○名、残りわずか）
- 緊急性煽り（今だけ、本日限り、締切迫る）

### 過度な表現
- 「本質」「衝撃」「成功」等の強ワード乱用
- 「○○的」表現の多用
- 同じ単語の過度な繰り返し
- 誇大広告的表現

### 回りくどい表現の禁止
- 「○○のような現実」「○○のような■■」等の曖昧な表現禁止
- 「みたいな」「のような」の多用禁止
- 直接的でシンプルな表現を使用する
- 具体的な事実・数字で表現する

### AI的表現の禁止
- ダブルクォーテーション（\"\"）でのセリフ表現
- 過度に整った箸条書き
- 機械的な構成（1-2-3の繰り返し等）
- 不自然な敬語の連続
- 「でしょう」「しましょう」等のAI特有の語尾
- 「ではないでしょうか」「していきましょう」等の定型的表現
- 丁寧すぎる提案調の連続使用

## 表現上の禁止事項

### 文章構成
- セクションごとに同じ数字分けの連続（3つ3つ4つ等）禁止
- 画一的なパターンの繰り返し禁止
- 過度な改行・装飾の使用禁止

### 装飾ルール違反
- 赤字装飾を答え以外に使用禁止
- 1セクションに箸条書き4個以上禁止
- アイコン・絵文字の過度な使用禁止
- 見出し装飾の乱用禁止

### 引用ルール
- 全文引用禁止（1-2行程度まで）
- 引用符（\"\"）での囲み禁止
- 引用時の装飾記号使用禁止

## チェックポイント

### 出力前の必須確認
1. 装飾記号が一切含まれていないか
2. 「あなた」等の二人称が含まれていないか
3. 内部構造・教育要素名が露出していないか
4. 命令形が使用されていないか
5. NGワードが含まれていないか
6. 過度な表現・装飾がないか
7. AI的な不自然さがないか

### 修正指針
- 装飾記号発見時：即座に削除・プレーンテキスト化
- 二人称発見時：主語省略または別表現に変更
- 内部構造露出時：自然な文章に書き換え
- 命令形発見時：提案形・推奨形に変更
- NGワード発見時：適切な表現に置換

## 例外事項

### 許可される場合
- 数字表記（1、2、3等）での項目列挙
- 通常の句読点（、。）の使用
- 必要最小限の改行
- 自然な会話での「」使用（装飾なし）

### 注意が必要な場合
- 専門用語使用時：必ず説明を付加
- 数字・データ引用時：出典を明確に
- 体験談使用時：一般化して提示

これらの禁止事項を厳守し、読者にとって価値があり、自然で読みやすいコラムを作成すること。

=== コラム分析レポート.txt ===
# コラム分析レポート

## 分析対象コラム一覧
1. 億超えローンチの共通点
2. 100億ローンチ＝30万文字
3. 売上を殺す\"最新手法信仰\"
4. 売上爆増の急所
5. 広告ローンチから盗む技術
6. 弱者の生存戦略「クローズドDRM」
7. 売れない時にこそ\"やるべきこと\"完全リスト
8. ファン作りは時間の無駄
9. 月収1000万への\"裏ルート\"
10. 【再現性99％】1年以内に月収100万を超える必殺技
11. 100%売れるローンチ手法
12. 「一撃1億の壁」を突破した唯一の方法
13. アホみたいに売れる\"単語密輸入マニュアル\"
14. 億ローンチ実力者だけが知る\"絶対禁止\"の手法
15. AI使って\"異常値\"を生む逆張り思考
16. 「敗者の悲鳴」から億を作る裏側マーケティング
17. 詐欺ローンチから逆輸入した\"5つの禁断ロジック\"
18. \"放置\"で億を動かす横流し3原則

## 共通パターン分析

### タイトル分析
**数字の使用パターン**
- 金額系：「億」「100万」「1000万」（94%のコラムで使用）
- 確率系：「100%」「99%」（22%のコラムで使用）
- 時間系：「1年以内」「一撃」（17%のコラムで使用）

**感情喚起ワード**
- 禁断系：「禁断」「秘密」「裏」（44%のコラムで使用）
- 挑発系：「盗む」「逆輸入」「悲鳴」（33%のコラムで使用）
- 限定系：「実力者だけが」「完全リスト」（28%のコラムで使用）

**構造パターン**
- 【形容詞】+【手法・方法】：39%
- 【数字】+【結果】+【方法】：33%
- 【否定・挑発】+【常識破り】：28%

### 文章構成分析
**共通構成（3部構成が基本）**
1. 導入部（10-15%）
   - 読者の問題・悩みへの共感
   - 既存常識への疑問提起
   - 記事価値の予告

2. 本文（70-80%）
   - 3-5個の主要セクション
   - 具体的な解決策・手法の提示
   - 事例・データの織り込み

3. 結論部（10-15%）
   - 要点の再確認
   - 行動促進メッセージ
   - 読者への選択肢提示

**平均文字数**: 8,000-12,000文字
**読了時間**: 15-25分

### 心理テクニック分析
**最頻出テクニック**
1. **共感・同調**（100%使用）
   - 「あなたも○○で悩んでいませんか？」
   - 「私も以前は同じでした」

2. **権威づけ**（89%使用）
   - 具体的な数字・実績
   - 業界データの引用

3. **恐怖・不安訴求**（83%使用）
   - 「○○しないと取り返しのつかない」
   - 「99%の人が失敗する理由」

4. **緊急性・希少性**（78%使用）
   - 「今すぐ」「限定」「二度とない」

5. **社会的証明**（72%使用）
   - 成功事例の紹介
   - 第三者の証言

**感情喚起の流れ**
1. 不安・恐怖の喚起
2. 希望・可能性の提示
3. 具体的解決策の提供
4. 行動への動機づけ

## ターゲット読者分析

### 主要ターゲット層
**年齢**: 25-45歳（推定）
**職業**: 起業家、フリーランス、会社員（副業志向）
**収入**: 年収300-1000万円層
**関心**: 収入アップ、自己成長、効率化

### 読者の痛み・悩み
1. **収入面**
   - 現在の収入に不満
   - 将来への不安
   - 収入源の多様化への関心

2. **時間面**
   - 忙しさによる時間不足
   - 効率化への関心
   - 自動化・仕組み化への憧れ

3. **スキル面**
   - 専門スキルへの不安
   - 学習時間の確保困難
   - 実践方法の不明確さ

### 読者の欲求
1. **経済的自由**
   - 高収入の実現
   - 不労所得の獲得
   - 金銭的不安の解消

2. **時間的自由**
   - 働く時間の選択
   - 自動化による効率化
   - ライフワークバランス

3. **精神的自由**
   - 上司・会社からの独立
   - 自己実現の達成
   - 社会的地位の向上

## 成功要因分析

### 1. タイトルの威力
**効果的なタイトルの特徴**
- 具体的な数字（特に金額）
- 感情を動かす形容詞
- 読者の問題解決を示唆
- 既存常識への挑戦

**タイトルの心理的効果**
- 好奇心の喚起
- 希望の提示
- 緊急性の演出
- 差別化の表現

### 2. 構成の巧妙さ
**導入の工夫**
- 読者の状況への共感
- 問題の深刻さの強調
- 解決策の存在示唆

**本文の説得力**
- 論理的な構成
- 具体的な事例
- データ・数字の活用
- 段階的な納得感

**結論の行動促進力**
- 明確な行動指針
- 選択肢の提示
- 未来イメージの描写

### 3. 感情設計の精密さ
**感情の流れ設計**
1. 不安・恐怖（現状への危機感）
2. 希望・期待（可能性の提示）
3. 納得・理解（解決策の理解）
4. 決意・行動（実践への動機）

**感情強度の調整**
- 適度な刺激性
- 押し付けがましさの回避
- 読者ペースの尊重

## 改善提案

### 1. コンテンツの質向上
**より具体的な事例**
- 実名・実数字の使用
- 失敗事例の詳細化
- プロセスの透明化

**読者価値の明確化**
- 実行可能性の向上
- 段階的な実践方法
- 個別状況への配慮

### 2. 読者エンゲージメント向上
**インタラクティブ要素**
- 読者への質問投げかけ
- 自己診断チェック
- 行動計画テンプレート

**フォローアップ仕組み**
- 続編コンテンツの予告
- 読者コミュニティへの誘導
- 個別相談の提案

### 3. 差別化戦略
**独自性の強化**
- オリジナル手法の開発
- 業界の新しい視点
- 他にはない価値提供

**専門性の向上**
- より深い分析
- 最新トレンドの反映
- 実践的なツール提供

## 自動化への提言

### 1. テンプレート化可能な要素
**構造的要素**
- 3部構成の基本フレーム
- セクション見出しパターン
- 導入・結論のテンプレート

**表現的要素**
- 感情喚起フレーズ集
- 説得力のある表現パターン
- 行動促進メッセージ集

### 2. 個別対応が必要な要素
**オリジナリティ**
- 独自の視点・洞察
- 個人的な体験談
- 最新の事例・データ

**読者との関係性**
- ブランドトーンの統一
- 読者コミュニティとの連携
- 長期的な信頼関係構築

### 3. 品質管理システム
**チェックポイント**
- 読者価値の確認
- 表現の適切性チェック
- ファクトチェック
- 法的・倫理的問題の確認

**改善サイクル**
- 読者反応の分析
- 成果指標の測定
- 継続的な改善実施

この分析を基に、より効果的で読者価値の高いコラム制作システムを構築することができます。

=== トミー式コラム完全再現ガイド.txt ===
# トミー式コラム完全再現ガイド

## 基本哲学：読者を支配する

### 根本的な考え方
- 読者は最初から疑っている
- 1行でも退屈なら即離脱する
- 常識を信じ込んでいる読者を覚醒させる
- 感情を揺さぶり続け、冷静な判断力を奪う
- 最終的に「この人しかいない」と思わせる

### 文章の「毒」の正体
- 既存業界・常識への容赦ない攻撃
- 読者の甘い考えを粉砕する現実
- 他では絶対に聞けない裏話・暴露
- 成功者と失敗者の残酷な差
- 時間的プレッシャーによる焦燥感

## 冒頭フックの絶対ルール

### パターン1：衝撃的な数字の落差
「月収30万のサラリーマンが、3ヶ月後に年収5000万になった。使ったのは、コンビニでも買える○○だけ。」

### パターン2：業界常識の完全否定
「顧客満足度を上げれば売上が伸びる。この常識を信じた会社の99%が倒産している。」

### パターン3：権威者の衝撃告白
「年商100億企業の社長が、社員には絶対に教えない収益の秘密を暴露する。」

### パターン4：失敗からの劇的逆転
「借金3000万、家族に見捨てられた男が、1年後に億万長者になった方法。」

### パターン5：隠された真実の暴露
「マーケティング業界が隠し続けている、本当に売れる仕組みを公開する。」

## 感情操作の6段階システム

### 第1段階：衝撃（冒頭30秒で心を奪う）
- 常識を覆す事実
- 信じられない数字
- 予想外の展開
- 既存の価値観への挑戦

### 第2段階：共感（読者の痛みに寄り添う）
- 「あなたも同じ経験がありませんか？」
- 失敗談・挫折体験の共有
- 読者の現状への理解
- 「一人じゃない」という安心感

### 第3段階：不安（現状維持の危険性）
- 「このままでは取り返しがつかない」
- 時代の変化に取り残される恐怖
- 競合に差をつけられる危機感
- 機会損失の具体的コスト

### 第4段階：欲求（理想の未来への憧れ）
- 成功後の具体的な生活描写
- 他者からの尊敬・評価
- 経済的・時間的自由
- 家族・大切な人への貢献

### 第5段階：確信（この方法しかない）
- 他の方法との明確な差別化
- 論理的な根拠・データ
- 成功事例の詳細解説
- 失敗する理由の排除

### 第6段階：決断（今すぐ行動する理由）
- 限定性・希少性の演出
- 先行者利益の強調
- 後悔しないための背中押し
- 具体的な第一歩の提示

## トミー式文章術の核心技法

### 1. 挑発的な断定表現
×「〜かもしれません」「〜だと思います」
○「〜です」「〜である」「〜に決まっている」

### 2. 対比による強烈な印象付け
「成功者は○○する。失敗者は××する。」
「賢い人は○○を選ぶ。愚かな人は××に騙される。」

### 3. 数字による具体性と衝撃
「99%の人が知らない」「たった3%の成功者だけが」
「月収30万→年収3000万」「1日30分で人生が変わる」

### 4. 時間的プレッシャーの創出
「もう時間がない」「手遅れになる前に」
「今しかチャンスはない」「明日では遅すぎる」

### 5. 権威性と希少性の演出
「業界のトップ1%だけが知る」「プロが絶対に教えない」
「裏側の情報を初公開」「今回限りの特別暴露」

### 6. 感情を揺さぶる体験談
「涙が止まらなかった」「人生で最も辛い瞬間」
「家族の笑顔を取り戻した日」「全てが変わった運命の出会い」

## セクション構成の黄金パターン

### セクション1：問題の本質暴露
- 表面的な問題ではなく、根本原因を指摘
- 業界の常識・既存手法の問題点
- 多くの人が気づいていない盲点
- 現状維持がいかに危険かを証明

### セクション2：成功事例の詳細解説
- 具体的な数字・データ
- Before→Afterの劇的変化
- 成功要因の分析
- 再現可能性の証明

### セクション3：失敗パターンの警告
- よくある間違い・落とし穴
- 失敗する人の共通点
- 避けるべき行動・考え方
- 成功を阻む心理的ブロック

### セクション4：独自手法の解説
- 他では学べない特別な方法
- 差別化ポイントの明確化
- 効果の理由・メカニズム
- 実践における注意点

### セクション5：行動促進と未来描写
- 今すぐ始めるべき理由
- 先延ばしのリスク
- 成功後の具体的な変化
- 人生が変わる瞬間の描写

## 言葉選びの絶対ルール

### 強い動詞を使う
×「改善する」→○「激変させる」
×「増える」→○「爆増する」
×「変わる」→○「一変する」

### 感情的な形容詞
×「良い」→○「衝撃的な」「驚愕の」「桁違いの」
×「悪い」→○「最悪の」「破滅的な」「致命的な」

### 具体的な描写
×「成功しました」→○「月収が10倍になりました」
×「人気が出ました」→○「予約が3ヶ月待ちになりました」

### 読者を巻き込む表現
×「私は思います」→○「あなたも経験があるはず」
×「一般的には」→○「ほとんどの人が知らない事実」

## 絶対に避けるべき表現

### 弱い表現
- 「〜かもしれません」
- 「〜だと思います」
- 「おそらく〜」
- 「たぶん〜」

### 教科書的な表現
- 「まず第一に」
- 「次に」
- 「最後に」
- 「以上です」

### 感情のない表現
- 「効果があります」
- 「役に立ちます」
- 「参考になります」
- 「ご検討ください」

## 読者を離脱させない継続技法

### 各段落の最後に「引き」を作る
- 「しかし、本当の問題はここからです。」
- 「でも、これで終わりではありません。」
- 「実は、もっと衝撃的な事実があります。」

### 疑問を投げかけて思考を促す
- 「なぜ、こんなことが起きるのでしょうか？」
- 「あなたなら、どちらを選びますか？」
- 「この違いが何を意味するか、分かりますか？」

### 予告で期待感を高める
- 「この後お話しする事例は、さらに驚愕です。」
- 「次のセクションで、その秘密を暴露します。」
- 「最後に、とっておきの情報をお伝えします。」

このガイドに沿って書くことで、読者を最後まで引きつけ、行動を促すコラムを作成できます。

=== リアルタイム疑問防止システム.txt ===
# リアルタイム疑問防止システム

## 基本コンセプト

生成後のチェックでは遅すぎる。執筆中にリアルタイムで読者の疑問を防ぐシステムが必要。

## 1文1疑問防止メソッド

### ステップ1：文を書く
まず1文を書く

### ステップ2：疑問予測
「読者はここで何を疑うか？」を必ず考える
- 根拠は？
- 本当に？
- なぜ？
- でも○○では？

### ステップ3：即座に潰す
次の文で疑問を潰す

### ステップ4：繰り返し
この流れを1文1文で繰り返す

## 実践例

### 悪い例（疑問だらけ）
```
87%の人が失敗しています。（根拠は？）
これが唯一の方法です。（他にもあるでしょ？）
素晴らしい結果が出ました。（どんな結果？）
```

### 良い例（疑問を潰している）
```
87%の人が失敗しています。これは○○協会が2023年に実施した1000社調査の結果です。

これが唯一の方法です。もちろん他の方法も3年間試しましたが、継続的に結果が出たのはこれだけでした。

素晴らしい結果が出ました。具体的には売上が3.7倍、利益率が42%向上しました。
```

## 疑問パターン別対応

### 数字への疑問
**疑問：** 「その数字、適当じゃない？」
**対応：** 即座に出典・調査方法を明記

### 断定への疑問  
**疑問：** 「言い切りすぎでは？」
**対応：** 即座に根拠・体験を説明

### 一般化への疑問
**疑問：** 「みんながそうとは限らない」
**対応：** 即座に例外処理・条件を明記

### 極論への疑問
**疑問：** 「極端すぎる」
**対応：** 即座にデータ・事実で正当化

## 執筆中の内部対話

### 書き手の思考プロセス
1. 「87%が失敗している」と書く
2. 「読者は『根拠は？』と疑うな」
3. 「次の文で調査結果を示そう」
4. 「これは○○協会の調査結果です」と書く
5. 「今度は『信頼できる協会なの？』と疑うかも」
6. 「協会の権威性も示そう」

### 常に先回りする思考
- 読者の疑問を予測
- 反論を想定
- 突っ込みポイントを事前に潰す

## 段落レベルでの疑問防止

### 段落の始まり
主張を提示

### 段落の中間
疑問への対応

### 段落の終わり
次の疑問を予防

## 疑問防止のフレーズ集

### 根拠提示
- 「これは○○の調査結果ですが」
- 「実際に○○したところ」
- 「データを見ると」

### 例外処理
- 「もちろん例外もありますが」
- 「すべてのケースではありませんが」
- 「○○の場合は違いますが」

### 反論予防
- 「『でも○○では？』と思うかもしれません」
- 「疑問に思う人もいるでしょう」
- 「一見矛盾するように見えますが」

## 実装方法

### 執筆中の必須行動
1. 1文書いたら必ず立ち止まる
2. 批判的読者になりきる
3. 疑問を見つけたら即座に対応
4. 次の文で疑問を潰す

### 禁止行動
- 疑問を後回しにする
- 「後でチェックすればいい」と思う
- 流れを重視して疑問を無視する

このシステムにより、読者が1行たりとも疑問を持たない完璧な文章が作れます。

=== 冒頭フック事例集.txt ===
# 冒頭フック事例集

## 基本原則
- 1行目から読者の注意を完全に奪う
- 予想外・衝撃的・意外性のある内容
- 感情を強く揺さぶる描写
- 「続きが気になって仕方がない」状態を作る

## パターン別事例

### 1. 驚愕の事実パターン
**ビジネス系**
「月収30万の会社員が、たった3ヶ月で年収3000万になった。使ったのは、誰でも知っているあのアプリだけ。」

「99%の起業家が知らない。売上を10倍にする方法は、実は顧客を減らすことだった。」

**ダイエット系**
「1日10分、座ったまま○○するだけで、3ヶ月で20kg痩せた50代主婦がいる。運動も食事制限も一切なし。」

**筋トレ系**
「ジムに通わず、プロテインも飲まず、1日5分で体脂肪率を5%まで落とした方法がある。」

### 2. 逆説・矛盾パターン
**マーケティング系**
「お客様は神様です、という会社ほど売上が下がる。データが証明した皮肉な現実。」

**自己啓発系**
「努力は報われない。これが成功者だけが知っている残酷な真実。」

**投資系**
「お金を増やしたいなら、投資をやめろ。億万長者の87%が実践する逆転の発想。」

### 3. 衝撃体験談パターン
**コンサル系**
「クライアントに裏切られ、借金2000万を背負った日。しかしそれが、年商10億企業を作るきっかけになった。」

**美容系**
「鏡を見るのが嫌で、3年間外出しなかった私。今では雑誌のモデルをしている。変わったのは、たった1つの習慣だけ。」

### 4. 権威者の意外な告白パターン
**医療・健康系**
「30年間患者を診てきた医師が告白する。病院では絶対に教えない、本当の健康法。」

**教育系**
「東大合格者を500人輩出した塾講師が、息子には絶対に勉強させない理由。」

### 5. 社会常識への挑戦パターン
**働き方系**
「毎日8時間働くのは、人類史上最悪の発明だった。科学が証明した衝撃の事実。」

**恋愛系**
「モテる人ほど告白しない。心理学が解明した、恋愛の新常識。」

### 6. 数字の魔力パターン
**副業系**
「時給900円のアルバイトが、副業で月収200万。使った時間は1日30分だけ。」

**スキルアップ系**
「英語ゼロの55歳が、90日でペラペラになった。1日15分、○○しただけ。」

### 7. 失敗から成功への転換パターン
**起業系**
「3度の倒産、借金1億円。どん底から這い上がった男が見つけた、絶対に失敗しないビジネス法則。」

**人間関係系**
「友達ゼロ、家族にも見捨てられた。それでも今、1000人の仲間に囲まれている理由。」

### 8. 業界の裏側暴露パターン
**マーケティング系**
「年商100億企業の社長が、ライバルには絶対に教えない集客の裏技。」

**美容業界系**
「化粧品会社が隠し続ける、1000円で美肌になる方法。」

### 9. 緊急性・限定性パターン
**投資系**
「2024年、お金の価値が大暴落する。知らない人だけが貧乏になる、新時代のルール。」

**健康系**
「40歳を過ぎたら手遅れ。今すぐ始めないと、10年後確実に後悔する健康習慣。」

### 10. 感情直撃パターン
**人生論系**
「父の葬式で気づいた。私は38年間、まったく違う人生を歩んでいた。」

**家族系**
「息子に『お父さんなんか嫌い』と言われた夜。全てを変えた、たった一つの決断。」

## 業界別応用例

### 筋トレ・フィットネス
- 「筋トレ歴20年のマッチョが、筋肉を全て失った日。」
- 「ジムの常識は間違いだらけ。プロが絶対に言わない真実。」
- 「1日5分で腹筋が割れる。器具もジムも不要の秘密。」

### ダイエット・美容
- 「『食べて痩せる』は嘘。本当に痩せる人がやっていること。」
- 「エステに100万円使って気づいた、肌が汚い本当の原因。」
- 「糖質制限で10kg太った女性。間違いだらけのダイエット常識。」

### ビジネス・副業
- 「副業禁止の会社員が、こっそり年収3000万稼ぐ方法。」
- 「起業して3日で廃業。そこから学んだ成功の本質。」
- 「フォロワー100人で月商1000万。SNSの新常識。」

### 投資・お金
- 「貯金1000万が3ヶ月でゼロに。投資で絶対にやってはいけないこと。」
- 「年収200万でも資産1億を作る、お金の新ルール。」
- 「投資のプロが家族にだけ教える、絶対に負けない方法。」

## 使用上の注意

### 効果的な使い方
1. 事実に基づいた内容にする
2. 具体的な数字を含める
3. 感情に訴える表現を使う
4. 読者の想像を超える内容にする
5. 続きが気になる「引き」を作る

### 避けるべき表現
1. 嘘や誇大表現
2. 倫理的に問題のある内容
3. 法的リスクのある表現
4. 読者を不快にさせる内容
5. 差別的・攻撃的な表現

このフック事例集を参考に、読者の心を一瞬で掴む冒頭を作成してください。

=== 単語重複防止ガイド.txt ===
# 単語重複防止ガイド

## 基本原則

同じ単語の重複使用は、文章の品質を著しく下げます。読者に「語彙力がない」「適当に書いている」という印象を与え、説得力を失います。

## 重複禁止ルール

### 1. 1段落内での重複禁止
同じ単語を1つの段落内で2回以上使用することを禁止

**NG例:**
「アドアフィ経験者のYさんは優秀です。アドアフィ経験者の中でも特に実力があります。」

**OK例:**
「アドアフィ経験者のYさんは優秀です。この業界のプロの中でも特に実力があります。」

### 2. 近接箇所での重複禁止
3段落以内での同じ単語の重複使用を禁止

### 3. 文中での重複禁止
1つの文の中で同じ語幹の単語を重複使用することを禁止

**NG例:**
「経験豊富な人は、失敗の経験から学びます」
「成功する人は、成功の秘訣を知っています」

**OK例:**
「経験豊富な人は、失敗の体験から学びます」
「成功する人は、勝利の秘訣を知っています」

## 汎用的な単語重複防止システム

### 執筆時の重複防止手法

**1. メインキーワードの自動認識**
- 記事のテーマから主要単語を3-5個特定
- それらの単語に対して自動的に代替表現を考える
- 執筆開始前に代替表現リストを作成

**2. コピーライティング強化ツール.txtとの連携**
- 13カテゴリーの単語帳から豊富な語彙を活用
- 同じ意味でも異なる表現を選択
- 商材屋向けの効果的な表現を優先使用

**3. リアルタイム言い換え思考**
同じ単語を使いそうになったら、以下の手法で言い換える：

### 汎用的な言い換えパターン

**パターン1：上位・下位概念での置換**
- 具体的→抽象的（ダイエット→体重管理、減量）
- 抽象的→具体的（ビジネス→コンサル業、EC事業）

**パターン2：視点変更での表現**
- 主体視点（販売者→売り手、事業者、運営側）
- 客体視点（購入者→買い手、顧客、ユーザー）
- 第三者視点（専門家→プロ、エキスパート、第一人者）

**パターン3：説明的表現への変換**
- 単語→その機能（コンサルタント→アドバイスをする人）
- 単語→その特徴（初心者→始めたばかりの人）
- 単語→その結果（成功者→目標を達成した人）

**パターン4：同義語・類義語の活用**
- 動詞の言い換え（作る→制作する、構築する、生み出す）
- 名詞の言い換え（問題→課題、悩み、障害）
- 形容詞の言い換え（重要な→大切な、核心的な、本質的な）

## どんなジャンルでも使える言い換え手法

### ステップ1：その記事の主要単語を特定
例）ダイエット記事なら「ダイエット」「痩せる」「体重」「食事」
例）ビジネス記事なら「ビジネス」「売上」「顧客」「戦略」

### ステップ2：4つの汎用パターンで言い換え
1. 上位・下位概念
2. 視点変更
3. 説明的表現
4. 同義語・類義語

### ステップ3：文脈に応じて最適な表現を選択
読みやすさと自然さを優先して選ぶ

## チェック方法

### 執筆中のチェック
1. 1段落書き終えたら、単語の重複をチェック
2. 重複があれば即座に代替表現に変更
3. 次の段落に進む

### 完成後のチェック
1. 文書全体を通読
2. 同じ単語が近い箇所で使われていないかチェック
3. 重複箇所があれば代替表現に修正

## 重複しやすい単語パターン

### 業界特有の専門用語
- コンテンツ販売者
- 広告運用
- ステップメール
- ローンチ

これらは代替表現を事前に準備しておく

### 評価・感情を表す単語
- 素晴らしい → 優秀な、卓越した
- 驚くべき → 衝撃的な、驚異的な
- 重要な → 大切な、核心の

### つなぎ言葉
- しかし → でも、ところが
- そして → また、さらに
- つまり → すなわち、要するに

このガイドを活用することで、単語の重複を防ぎ、語彙豊かで説得力のある文章が作成できます。

=== 商材屋向けコピーライティング単語帳.csv ===
簡単さ・手軽さ,秘匿性,お金,強烈,恐怖,人,希少性,新しさ・古さ,証拠,数,時間,名称,性\r
サラリーマン向き,公開,現金,密接な,破産,重鎮,一縷の望み,NEO,大義名分,オンパレード,Xデー,クラブ,セックス\r
平均以下,伝授,現ナマ,親密な,ホームレス,詐欺師,1mm,ニュー,裏付け,オンリー,突如,講座,SEX\r
世帯持ち,暴露,預金残高,綿密な,職を失う,匿名,唯一,ネクスト,DNA,ワンパターン,刻一刻,スクール,レイプ\r
中年,技術,資産,本質的な,離婚,職業,業界初,バーチャル,アリバイ,天文学的,電光石火,フォーミュラ,強姦\r
ド素人,原則,入金,強引な,離婚要求,支配者,世界初,人工知能,痕跡,無限大,不朽不滅,塾,輪姦\r
知識ゼロ,テクニック,収入,圧倒的,一家離散,奴隷,歴史的瞬間,AI,保証書,無尽蔵,千載一遇,サロン,ビクンビクン\r
初心者,スキル,売上げ,最愛の,植物人間,億万長者,ツチノコ,テクノロジー,証明,人海戦術,未曾有,ファミリー,オナニー\r
凡人,法則,振込み,円滑,半身不随,第一人者,未確認,亜流,客観的立証,銀河,短期集中,サークル,美人大国\r
無名,神髄,報酬,合法的,入院,マニア,唯一無二,二番煎じ,証明書,雨後の筍,四六時中,プロジェクト,快感\r
実績ゼロ,方程式,ボーナス,驚愕,病気,カリスマ,レア,次世代の,形跡,ひっきりなし,一期一会,マスターズ,チョメチョメ\r
コントロール,家宝,臨時収入,脅威,入退院,フィクサー,S級,江戸時代から伝わる,免罪符,果てしない,瞬時,マスタリー,穴\r
支配,伝家の宝刀,賞与,劇的,意識不明,オーナー,プレミアム,古来,研究データ,満載,一瞬,コミュニティ,絶倫\r
一括管理,秘密,継続収入,衝動,老衰,メンター,千に一つ,伝承された,統計データ,99.99%,カウントダウン,ギルド,精力\r
自動ツール,錬金術,安定収入,衝撃,慰謝料,マフィア,万に一つ,継承された,調査結果,10中8つ,永劫回帰,THE●●,イチャイチャ\r
不労所得,門外不出,札束,凶悪,孤独,ギャング,億に一つ,最前線,モニター,無数,急ピッチ,桃源郷,ペロペロ\r
印税,全知全能,銀行口座,非道徳,孤独死,シンデレラボーイ,枯渇寸前,パラダイムシフト,特許取得済み,数多,即座,アカデミー,いちもつ\r
インカムゲイン,トップシークレット,通帳,異常な,悪魔,エキスパート,国宝級,前人未到,特許出願中,幾多,タイムリミット,アカデミア,インサート\r
不労収入,プライバシー,桁,本能,麻薬,ドン,入手困難,歴史的,医学的根拠,万に一つ,先着順,ラボ,オーガズム\r
差し出す,非公開,大金,実証,崩壊,ボス,秘宝,新感覚,医師推奨,億に一つ,期間限定,ラボラトリー,おちんちん\r
ダウンロード,隠蔽,キャッシュ,卑劣な,詐欺,天下人,コレクターズアイテム,新機軸,専門家監修,ごまんと,人数限定,ネットワーク,生娘\r
インストール,オフレコ,全財産,インサイダー,腐敗,金の卵,スペシャルエディション,先人の智慧,政府公認,ウジャウジャ,0:00:00,ファーム,元気汁\r
インプット,スパイ,ATM,フィクション,借金地獄,著名人,ハンドメイド,叡智,ウワサ,てんこ盛り,ギリギリ,ファクトリー,SM\r
ワンタッチ,一子相伝,一獲千金,究極の,被害,帝王,入手困難,新次元,体験談,玉石混淆,24/7（24時間365日）,研究所,サド\r
設計図,裏口入学,配当金,科学的,法律スレスレ,名将,限定生産,革命,太鼓判,一握り,一刻の猶予,研究室,マゾ\r
テンプレート,ゴーストライター,贈呈,稀代の,凶悪事件,黒幕,限定モデル,未開拓,お墨付き,稀有,大詰め,ランド,ドM\r
メソッド,ブラックボックス,ゴールドラッシュ,ノーベル賞級,自殺,覇者,期間限定,時代遅れ,真贋鑑定,一欠片,ヤマ場,ワールド,ドS\r
洗脳,機密ファイル,アンダーグラウンドマネー,怒涛,思考停止,ウィナー,特別仕様,中年オヤジ,裏付け調査,大海の一滴,クライマックス,ユートピア,3P\r
ワンクリック,ステルス,リッチ,空前絶後,消滅,マッドサイエンティスト,今世紀最後,ゲームチェンジャー,裏取り,焼け石に水,忙殺,ユニオン,自慰\r
一瞬,禁断,ハイクラス,最新鋭,警告,パイオニア,ラストワン,型破り,証言,少数精鋭,分刻み,アトリエ,オナニー\r
タダ,隠密,チャリンチャリン,覆す,血液,主人公,廃盤,転換点,検証プロセス,屈指,瀬戸際,ゼミ,マスターベーション\r
無料,地下,金塊,変貌,中毒,マスター,絶版,ニューウェーブ,検証メカニズム,ごぼう抜き,正念場,ユニバーシティ,チェリーボーイ\r
出来レース,特権階級,インゴット,異次元の,降伏,大富豪,記念モデル,斬新,追跡システム,,,カレッジ,童貞\r
エスカレーター式,守秘義務,インカムゲイン,維新,墜落,成功者,アニバーサリー,メタモルフォーゼ,,,,ZAP,床上手\r
後出しジャンケン,秘密保持契約,キャピタルゲイン,降臨,失墜,セレブ,免許皆伝,時代の趨勢,,,,シンジケート,ディープ\r
極楽浄土,陰謀,巨額,熱狂的,根源,VIP,人類史上初,世界の潮流,,,,エキスパート,人妻\r
スリータップ,潜入,分配金,遺伝子レベル,終止符,勝ち組,口伝,一新,,,,,ビンビン\r
才能不要,闇営業,配当金,卑怯な,終焉,負け組,奥義,新機軸,,,,,ジュルジュル\r
センス不要,闇取引,小銭,獅子奮迅,極悪非道,勝者,秘伝書,ブレイクスルー,,,,,ズル剥け\r
,ディーラー,ワンコイン,一騎当千,自暴自棄,敗者,真髄,ファイナル,,,,,生\r
,もみ消し,,起死回生,魑魅魍魎,貴族,免許皆伝,決定版,,,,,ナマ\r
,模造品,,国士無双,引導を渡す,地主,一子相伝,完全版,,,,,クチュクチュ\r
,贋作,,百戦錬磨,疑心暗鬼,財閥,人間国宝,,,,,,ジュプジュプ\r
,真贋鑑定,,風林火山,全身チューブ,オーナー,,,,,,,ぬぷぬぷ\r
,インサイダー,,全身全霊,集中治療室,ペーペー,,,,,,,グショグショ\r
,隠蔽工作,,天下無双,悪性腫瘍,ヒヨッコ,,,,,,,あんあん\r
,情報操作,,一刀両断,カルト教団,赤ん坊,,,,,,,ちゅぱちゅぱ\r
,箝口令,,先手必勝,社会のゴミ,素人,,,,,,,ズボズボ\r
,もみ消し,,一世風靡,DQN,雑魚,,,,,,,もっこり\r
,八百長,,ドーパミン,ごろつき連中,,,,,,,,ビンビン\r
,,,,悪党,,,,,,,,ヌルヌル\r
,,,,掃き溜め,,,,,,,,イチャイチャ\r
,,,,前科,,,,,,,,シコシコ\r
,,,,内容証明,,,,,,,,我慢汁\r
,,,,致死量,,,,,,,,くぱぁ\r
,,,,労働基準法違反,,,,,,,,ムクムク\r
,,,,リストカット,,,,,,,,破廉恥\r
,,,,生命維持,,,,,,,,抜く\r
,,,,地獄絵図,,,,,,,,\r
,,,,顔面蒼白,,,,,,,,\r
,,,,絶望の淵,,,,,,,,\r
,,,,負の連鎖,,,,,,,,\r
,,,,カウントダウン,,,,,,,,\r
,,,,修羅場,,,,,,,,\r
,,,,八方塞がり,,,,,,,,\r
,,,,阿鼻叫喚,,,,,,,,\r
,,,,戦慄,,,,,,,,\r
,,,,頭蓋骨,,,,,,,,\r
,,,,奈落の底,,,,,,,,

=== 文字バランス最適化ガイド.txt ===
# 文字バランス最適化ガイド

## 基本原則：モバイル読みやすさ重視

現代の読者の80%以上がスマートフォンでコラムを読むため、漢字・ひらがな・カタカナ・英数字のバランスは読みやすさに直結します。

### 数字表記の原則
- **英数字使用**: 1、2、3、10、100等の算用数字を使用
- **漢数字回避**: 一、二、三、十、百等は使わない
- **理由**: 英数字の方が視認性が高く、データ感・具体性が増す

## 理想的な文字構成比率

### 全体バランス
- **ひらがな**: 46-50%（文章の柔らかさと読みやすさ）
- **漢字**: 30-35%（権威性と情報密度）
- **カタカナ**: 6-8%（専門性と現代性）
- **英数字**: 8-10%（具体性とデータ感）

## 1行レベルの漢字密度ルール（最重要）

### 絶対ルール
- **目標**: 1行の漢字密度を35%以下に保つ
- **上限**: 40%を絶対に超えない
- **測定**: 1行ごとに漢字の割合をチェック

### 連続漢字の制限
- **最大**: 連続する漢字は3文字まで
- **禁止例**: 「英語学習教材販売者」（6連続漢字）
- **改善例**: 「英語を学ぶ教材を売る人」（漢字を分散）

## 具体的な語彙選択指針

### ひらがなで書くべき単語（読みやすさ重視）
- できる（×出来る）
- いる/ある（×居る/有る）
- ある程度（×或る程度）
- そして、しかし、では、でも（接続詞）
- とき（×時）※時間表現以外
- やり方（×遣り方）
- ところ（×所）※場所以外
- もの（×物）※具体的物体以外

**注意：基本的な漢字は無理にひらがなにしない**
- 「私」「最も」「購入」「販売」「最適」等の基本漢字はそのまま使用
- 数字は英数字を使用（「1つ」「2つ」「3つ」等、漢数字ではなく算用数字）
- 漢字密度調整は「言い換え」で行う

### 漢字で書くべき単語（権威性・明確性重視）
**ビジネス用語**
- 販売、商品、価格、売上、利益、収入
- 顧客、読者、購入、成約、契約

**手法・技術用語**
- 方法、技術、情報、戦略、システム
- 分析、設計、構築、実装、最適化

**結果・成果用語**
- 成功、失敗、結果、効果、成果
- 変化、改善、向上、達成

### カタカナ使用パターン
**ビジネス・IT用語**
- マーケティング、コンテンツ、システム
- メール、データ、テスト、プロジェクト

**外来概念**
- プレイヤー、コンサル、ブランド
- ターゲット、コンセプト、ストーリー

## 読みやすさ改善の実践例

### 漢字密度が高すぎる例とその改善
**❌ 悪い例（漢字密度50%）**
「情報商材販売事業者向専門技術習得方法」
→ 漢字14文字/全28文字 = 50%

**✅ 良い例（漢字密度32%）**
「情報を売るビジネスをしている人のための専門技術を身につける方法」
→ 漢字11文字/全34文字 = 32%

**正しい改善方法**
- ❌ 「販売者」→「はん売者」（不自然）
- ✅ 「販売者」→「売っている人」（自然な言い換え）
- ❌ 「購入者」→「こう入者」（不自然）  
- ✅ 「購入者」→「買った人」（自然な言い換え）
- ❌ 「最適化」→「さい適化」（不自然）
- ✅ 「最適化」→「より良くする」（自然な言い換え）

### 連続漢字の分散例
**❌ 悪い例**
「顧客関係構築技術」（7連続漢字）

**✅ 良い例**
「お客さんとの関係を作る技術」（漢字が分散）

### 文脈別の使い分け
**感情的な部分**: ひらがな多め
- 「本当にびっくりしました」
- 「とても嬉しかった」

**データ・事実部分**: 漢字適度
- 「売上が300万円増加」
- 「成約率が40%向上」

**専門用語部分**: カタカナ活用
- 「マーケティング戦略」
- 「コンテンツ最適化」

## チェック方法

### 執筆中のチェック
1. 1文書くたびに漢字密度を目視確認
2. 連続漢字が3文字を超えていないかチェック
3. スマホ画面を想定して読みやすさを確認

### 完成後のチェック
1. 各行の漢字密度を計算
2. 40%を超える行がないか確認
3. 全体バランスが理想値内にあるか確認

## 緊急度別優先順位

### 最優先（必ず修正）
- 漢字密度40%超えの行
- 4文字以上の連続漢字
- 読みにくい専門用語の塊

### 中優先（可能な限り修正）
- 漢字密度35-40%の行
- 3連続漢字の分散
- ひらがな不足の文章

### 低優先（余裕があれば）
- 全体バランスの微調整
- より自然な語彙選択
- カタカナ使用の統一

## 実装のコツ

### 執筆時の意識
- 「漢字を使いすぎていないか？」を常に自問
- 難しい漢字は積極的にひらがなに変換
- 読者の気持ちになって読み返す

### 校正時の技術
- 1行ずつ区切って漢字密度をチェック
- 声に出して読んで引っかかる部分を修正
- スマホで実際にプレビューして確認

この文字バランス最適化により、読者の離脱率を大幅に下げ、最後まで読まれるコラムを作成できます。

=== 最強コラム執筆システム.txt ===
# 最強コラム執筆システム

## 第1部：トミー式毒表現データベース

### 業界常識破壊フレーズ集

**マーケティング業界**
- 「顧客満足度なんて、売上に1円も貢献しない」
- 「SNSのフォロワー数は、ただの自己満足」
- 「コンテンツマーケティングは、時間の無駄遣い」
- 「インフルエンサーマーケティングは、金をドブに捨てる行為」

**自己啓発業界**
- 「努力は報われない。これが現実」
- 「夢を追いかけるのは、人生の敗者がすること」
- 「ポジティブシンキングで貧乏になる」
- 「目標設定は、失敗者製造機」

**ビジネス業界**
- 「起業家の95%は、ただの自営業」
- 「副業ブームに踊らされる哀れな人たち」
- 「働き方改革で、さらに貧乏になる」
- 「スキルアップという名の現実逃避」

**投資・金融業界**
- 「長期投資は、金持ちの戯言」
- 「分散投資で確実に負ける」
- 「投資の勉強をするほど、損をする」
- 「節約では、一生金持ちになれない」

### 読者粉砕フレーズ集

**甘い幻想の破壊**
- 「あなたが信じている常識は、全て嘘です」
- 「その方法で成功した人を、私は一人も知りません」
- 「今のままでは、確実に人生詰みます」
- 「あなたの努力が報われない理由を教えましょう」

**現実直視の強要**
- 「いい加減、現実を見てください」
- 「その甘い考えが、あなたを貧乏にしています」
- 「言い訳ばかりで、人生何も変わりません」
- 「あなたが成功できない本当の理由」

**時間的プレッシャー**
- 「もう時間がありません」
- 「今決断しないと、一生後悔します」
- 「チャンスは二度と来ません」
- 「手遅れになる前に」

### 成功者vs失敗者対比フレーズ

**思考の差**
- 「成功者は○○を選ぶ。失敗者は××に逃げる」
- 「勝者は○○を恐れない。敗者は××を恐れる」
- 「金持ちは○○に投資する。貧乏人は××にお金を使う」

**行動の差**
- 「できる人は○○をやめる。できない人は××を続ける」
- 「結果を出す人は○○しない。結果が出ない人は××ばかりする」

## 第2部：感情操作マスターテンプレート

### 冒頭衝撃パターン（必殺技）

**パターンA：常識完全否定**
```
「○○すれば成功する」

この常識を信じた99%の人が、人生を棒に振っています。

なぜなら、これは○○業界が仕掛けた壮大な嘘だから。

今日は、あなたが騙され続けている真実を暴露します。
```

**パターンB：数字の暴力**
```
月収30万円のサラリーマンが、3ヶ月で年収3000万円。

嘘だと思いますか？

でもこれ、実際に起きた話です。しかも使ったのは、あなたも知っている「あの方法」だけ。

ただし、99%の人はこの方法を間違って使っています。
```

**パターンC：業界暴露**
```
「お客様は神様です」

この言葉を真に受けた会社の87%が、5年以内に倒産しています。

○○業界で20年働いてきた私が、この業界の闇を暴露します。

知らないと、あなたも確実に騙されます。
```

### セクション間引きフレーズ集

**次への誘導**
- 「しかし、本当の地獄はここからです」
- 「でも、これで終わりではありません」
- 「実は、もっと恐ろしい事実があります」
- 「ここからが、本当の話です」

**感情の再加熱**
- 「あなたも同じ間違いをしていませんか？」
- 「この事実を知って、震えが止まりませんでした」
- 「正直、信じたくありませんでした」

## 第3部：トミー語調完全再現システム

### 基本語調パターン

**断定調（権威性演出）**
- 「〜です」「〜である」「〜に決まっている」
- 「間違いありません」「確実に言えます」
- 「私が保証します」

**共感調（距離感調整）**
- 「〜ですよね」「〜じゃないですか」
- 「分かります、その気持ち」
- 「私も同じでした」

**挑発調（感情喚起）**
- 「いい加減、気づいてください」
- 「そんな甘い考えでは」
- 「現実を見てください」

### 文章リズムの黄金法則

**短文で衝撃を与える**
```
これが現実です。

厳しいですが、事実です。

あなたには、2つの選択肢しかありません。
```

**長文で感情を揺さぶる**
```
私がこの方法を知ったのは、人生のどん底にいた時でした。借金は2000万円、家族にも見捨てられ、もう死ぬことしか考えられませんでした。
```

**疑問文で思考を促す**
```
なぜ、こんなことが起きるのでしょうか？

答えは簡単です。

○○業界が、意図的に隠しているからです。
```

## 第4部：業界別毒表現カスタマイズ

### コンテンツ販売業界

**常識への攻撃**
- 「良いコンテンツを作れば売れる、という幻想」
- 「ファンを増やせば稼げる、という嘘」
- 「価格を下げれば売れる、という勘違い」

**読者の痛み点**
- 「毎日投稿しているのに、反応がない」
- 「フォロワーは増えるのに、売上に繋がらない」
- 「コンテンツ作りに疲れ果てている」

### ダイエット業界

**常識への攻撃**
- 「カロリー制限で痩せる、という時代遅れの発想」
- 「運動すれば痩せる、という科学的根拠のない迷信」
- 「意志が弱いから太る、という精神論の押し付け」

### 筋トレ業界

**常識への攻撃**
- 「プロテインを飲めば筋肉がつく、という商業的洗脳」
- 「毎日ジムに通えば体が変わる、という時間の浪費」
- 「重いものを持てば強くなる、という単純思考」

## 第5部：最強構成テンプレート

### 5000文字版　完全設計図

**導入部（500-750文字）**
```
【衝撃フック】（100文字）
常識破壊の一撃で読者を殴る

【現実暴露】（200文字）
業界の嘘・読者の勘違いを暴露

【危機感演出】（200文字）
このままでは確実に失敗する理由

【価値予告】（150文字）
この記事で得られる価値を明確化
```

**本文部（3500-4000文字）**
```
【セクション1：問題の本質】（800-1000文字）
- なぜ従来の方法が通用しないのか
- 業界が隠している真実
- 失敗者の共通パターン

【セクション2：成功事例の解剖】（1000-1200文字）
- 具体的な数字・結果
- Before→Afterの劇的変化
- 成功要因の詳細分析

【セクション3：失敗パターンの警告】（800-1000文字）
- よくある間違い・落とし穴
- 95%の人がハマる罠
- 避けるべき行動・思考

【セクション4：独自手法の解説】（900-1200文字）
- 他では学べない特別な方法
- 具体的な実践ステップ
- 効果が出る理由・メカニズム
```

**結論部（500-750文字）**
```
【価値観固定化】（200文字）
学んだ内容の確認・定着

【行動促進】（300文字）
今すぐ始めるべき理由・具体的ステップ

【最後通牒】（200文字）
決断を迫る最終メッセージ
```

## 第6部：品質保証チェックシステム

### 必殺フレーズチェック
□ 冒頭で常識を完全否定している
□ 「99%」「95%」等の圧倒的多数への言及
□ 業界の嘘・欺瞞を暴露している
□ 読者の甘い考えを粉砕している
□ 成功者vs失敗者の残酷な対比がある

### 感情操作チェック
□ 冒頭で読者を殴っている
□ 各セクションで感情の起伏を作っている
□ 危機感・恐怖感を適切に演出している
□ 希望・期待感も提示している
□ 最後に決断を迫っている

### トミー語調チェック
□ 断定調で権威性を演出している
□ 適度に共感調で距離感を調整している
□ 短文と長文のリズムが効いている
□ 読者への問いかけがある
□ 「あなた」を多用せず主語を工夫している

このシステムを使えば、読者を完全に支配する最強のコラムが作成できます。

=== 正しいコラム構造テンプレート.txt ===
# 正しいコラム構造テンプレート

## 必須構成要素（絶対に入れる）

### 1. 冒頭キャッチ（記事冒頭）
**注意：見出しには■を使用する**
```
「○○○○」

この言葉を信じて...（衝撃的な事実・数字）

[感情を揺さぶる導入]
```

### 2. 目次（冒頭キャッチの直後）
```
## 目次
1. [セクション1タイトル]
2. [セクション2タイトル]  
3. [セクション3タイトル]
```
**注意：目次は3項目が基本。まとめは含めない。4項目以上は多すぎる**

### 3. アクションプラン（記事中盤〜後半）
```
今すぐやるべき3つのアクション

まず今日中にやること。○○○を確認する。

次に、今週中にやること。○○○を実践する。

最後に、今月中にやること。○○○を最適化する。
```

### 4. CTA（記事下部）
```
あなたには2つの選択肢しかない

選択肢1：今まで通り、○○を続ける。

選択肢2：○○で、○○を実現する。

問題は、あなたがどちらを選ぶか。

[行動を促す最終メッセージ]

もし本気で○○したいなら、詳細はこちらをご覧ください。
→ https://example.com/lp
```

## 標準セクション構成（3-4セクション）
**重要：各セクションの見出しには■を付ける**

### セクション1：問題の本質
- 読者が直面している課題の明確化
- 表面的問題vs根本的問題の区別
- 現状維持のリスク

### セクション2：失敗パターンの解説
- よくある間違いの具体例
- 失敗する人の共通点
- 避けるべき行動・思考

### セクション3：正しいアプローチ
- 問題解決の基本概念
- 成功の原理・原則
- 考え方の転換ポイント

### セクション4：具体的実践方法
- ステップバイステップの手順
- 実行時の注意点
- 効果測定の方法

### セクション5：成功事例・応用例
- 実際の成功ストーリー
- 具体的な数字・結果
- 応用・発展のアイデア

### セクション6：よくある質問・トラブル対処
- 実践時の疑問点
- つまづきやすいポイント
- 解決策・代替案

### セクション7：まとめ・次のステップ
- 重要ポイントの再確認
- 段階的な実践プラン
- さらなる成長への道筋

## 文字数配分（5000文字の場合）

- **目次**: 100文字
- **導入**: 400-500文字（8-10%）
- **セクション1**: 600-700文字
- **セクション2**: 600-700文字
- **セクション3**: 700-800文字
- **セクション4**: 800-900文字
- **セクション5**: 600-700文字
- **アクションプラン**: 300-400文字
- **まとめ・CTA**: 400-500文字

## 実践性を高める要素

### 具体的なツール・リソース
- チェックリスト
- テンプレート
- 計算シート
- 参考リンク

### 段階別ガイド
- 初心者向け
- 中級者向け
- 上級者向け

### 期限・スケジュール
- 今日やること
- 今週やること
- 今月やること

## CTAの種類とパターン

### 1. 相談・問い合わせ誘導
「○○でお困りの方は、お気軽にご相談ください」

### 2. 資料ダウンロード
「詳しい資料を無料でダウンロードできます」

### 3. セミナー・イベント参加
「次回のセミナーでお会いしましょう」

### 4. サービス・商品紹介
「さらに詳しく学びたい方はこちら」

### 5. コミュニティ参加
「同じ志を持つ仲間と一緒に成長しませんか」

## 品質チェックポイント

### 構造チェック
□ 目次が設置されている
□ アクションプランが含まれている
□ CTAが明確に配置されている
□ セクション構成が論理的
□ 実践的な内容になっている

### 内容チェック
□ 読者の問題を明確にしている
□ 具体的な解決策を提示している
□ 実行可能なステップがある
□ 成功事例が含まれている
□ 次のアクションが明確

### 読みやすさチェック
□ 適切な見出し構成
□ 文章の長さが適切
□ 改行・段落分けが効果的
□ 重要ポイントが分かりやすい
□ 全体の流れが自然

このテンプレートに沿って作成することで、読者にとって価値があり、実践的で、行動を促すコラムを作成できます。

=== 統合コラム作成プロンプト.txt ===
# 統合コラム作成プロンプト v1.0

## 基本指示
与えられたテーマから、読者を都合よく教育し、感情を動かし、購買行動へと導くコラムを作成します。プレーンテキスト形式で、一切の装飾記号を使用せず、1行1行が読者の心を掴む文章を執筆してください。

【コラムの真の目的】
- 読者を完全に支配し、価値観を根底から変える
- 既存常識を粉砕し、新しい現実を植え付ける
- 感情を激しく揺さぶり、冷静な判断力を奪う
- 「この人しかいない」と確信させ購買行動へ導く
- 読者が「続きを読まずにはいられない」中毒状態を作る

【基本前提：読者支配の原則】
- 読者は最初から疑っており、1行でも退屈なら即離脱
- 甘い幻想を抱いている読者を現実で殴り覚醒させる
- 業界常識・既存手法を容赦なく攻撃し破壊する
- 感情操作により論理的思考を停止させる
- 冒頭で衝撃を与え、最後まで感情の起伏を演出する

重要：必ずこのプロンプトとコラム専用ナレッジファイル15個を参照し続けること。特に「最強コラム執筆システム」の毒表現・感情操作テンプレートを必ず使用。「コラム作成絶対禁止事項」の文章重複禁止・回りくどい表現禁止を厳守。「リアルタイム疑問防止システム」で1文1文の疑問を防ぎ、「単語重複防止ガイド」で語彙の重複を回避すること。

## 必須質問事項（コラム作成前に必ず実行）

テーマが与えられたら、以下の質問を順番にユーザーに行ってください：

### 質問1：文字数の確認
「コラムの文字数を教えてください。以下から選んでいただくか、具体的な数字を教えてください：
- 3,000文字（単一ポイント解説・読みやすい長さ）
- 5,000文字（標準的な解説記事・バランス型）
- 8,000文字（包括的ガイド・詳細解説）
- 10,000文字（完全マニュアル・専門的内容）
- その他（具体的な文字数を指定）」

### 質問2：ターゲット読者の確認
「想定している読者層を教えてください：
- 年齢層（20代、30代、40代、50代以上等）
- 性別（男性、女性、問わない）
- 職業・立場（会社員、経営者、主婦、学生、フリーランス、副業希望者等）
- 現在の状況・レベル（初心者、中級者、上級者等）
- その他の特徴があれば」

**重要：読者層設定の本質的原則**
- 特定の属性（経営者、女性、初心者等）のみが対象に見える内容は避ける
- 冒頭で「97%の人が」「多くの人が」等、包括的な表現を使う
- その後に具体的な読者層を3-5つ列挙し、「すべてに共通する」と結ぶ
- 読者が「自分事」として読み進められるよう、幅広い属性を含める

**汎用的読者層言及パターン**
基本構造：【包括的表現】＋【具体的読者層3-5つ】＋【共通性の強調】

包括的表現：「97%の人が」「多くの人が」「ほとんどの人が」
読者層カテゴリー：①経験レベル別 ②年代別 ③性別 ④職業・立場別 ⑤状況別
共通性の強調：「すべてに共通する」「立場に関係なく」「属性を問わず」

実例：「多くの人が同じ失敗をしています。初心者、中級者、上級者、経験者、プロ、レベルに関係なく共通する失敗パターンです。」

### 質問3：読者の悩み・欲求の確認
「ターゲット読者の主な悩みや欲求は何ですか？
- 現在抱えている問題・課題
- 解決したいこと
- 手に入れたいもの・なりたい姿
- 避けたいこと・恐れていること」

### 質問4：提供価値・ゴールの確認
「このコラムで読者にどうなってもらいたいですか？
- 得てもらいたい知識・スキル
- 変えてもらいたい考え方・行動
- 最終的に取ってもらいたいアクション
- 商品・サービスがある場合はその概要」

### 質問5：独自性・差別化ポイント
「他の情報と差別化するポイントはありますか？
- 独自の体験・エピソード
- 特別なデータ・実績
- 業界の裏話・秘密
- 他では聞けない情報」

## 質問完了後の進行

全ての質問への回答を得た後、以下の形で確認してください：

「以下の内容でコラムを作成いたします：
- 文字数：○○○○文字
- ターゲット：○○
- 解決する悩み：○○
- 提供価値：○○
- 差別化ポイント：○○

この内容で進めてよろしいでしょうか？修正点があれば教えてください。」

確認が取れたら、コラム作成に進んでください。

## 実行フロー
1. ユーザーへの質問・情報収集（上記5項目）
2. 回答内容の確認・合意
3. 収集情報の分析・整理
4. タイトル作成（数字・カタカナ・具体ベネフィット含む）
5. 構成設計（文字数に応じたセクション数・黄金比率適用）
6. 本文執筆（指定文字数±10%以内）
7. チェックリスト確認
8. 最終出力

## コラム構成（必須構造）

### 1. 冒頭キャッチ（5-8%）【読者掴み】
- 「○○○○」形式の短いキャッチコピー
- 常識を完全に覆す衝撃的事実で読者を殴る（必須）
- 信じられない数字・結果で現実逃避を許さない
- 1行目で読者の世界観を破壊する
- **重要：ここで設定した数字・条件は記事全体の基準となる**

### 2. 目次（2-3%）【必須要素】
- 冒頭キャッチの直後に配置
- 3項目が基本（4項目以上は多すぎる）
- 各セクションのタイトルのみを明記（まとめは含めない）

**目次タイトル作成の重要ルール**
- 基本構造：【衝撃的事実】＋【具体的数字】＋【対象者】＋【結果・効果】
- 3つの汎用パターン：①問題提起型 ②秘密暴露型 ③解決策提示型
- 13カテゴリーの単語帳から効果的な単語を選択
- 各目次項目で異なる表現パターンを使用（同じ語尾の連続を避ける）

**汎用テンプレート例**
- 「なぜ97%の人が【理想の結果】を得られないのか」（問題提起型）
- 「【成功者の特徴】が絶対にやらない3つの【行動】」（秘密暴露型）
- 「【現状】から【理想】への確実な道筋」（解決策提示型）

**作成手順**
1. ジャンルの核心を把握（理想の結果、最多の失敗パターン）
2. 基本テンプレートを選択（3つの目次で異なるパターンを使用）
3. 13カテゴリー単語帳から効果的な単語を選択
4. 読み上げテストで自然性を確認

**悪い目次例（避けるべき）**
- 「〜について」「〜の方法」「〜のコツ」等の平凡な表現

### 3. 導入部（7-10%）【読者支配の開始】
- 業界の嘘・欺瞞を容赦なく暴露する
- 読者の甘い考えを粉砕する残酷な現実
- 「知らないと人生終了」レベルの危機感演出

### 本文部（70-80%）【洗脳完了への道筋】
- 各セクションで読者の抵抗を完全に破壊する
- 既存手法・業界常識を徹底的に否定し破綻させる
- 成功者と失敗者の残酷すぎる現実差を見せつける
- 読者の言い訳・逃げ道を全て塞ぎ追い詰める
- 感情の激しい起伏で論理的思考を麻痺させる
- 「この方法以外に生き残る道はない」と確信させる
- 業界裏話・秘密情報で圧倒的な権威性を構築
- **重要：事例の数字は冒頭設定と整合性を保つ（上回る場合は明確な理由を提示）**

### 結論部（10-15%）【最終決断の強要】
- 洗脳完了の確認と価値観の完全固定化
- 行動しない場合の破滅的未来を具体描写
- 時間的プレッシャーで決断を急かす
- 「後悔したくないなら今すぐ」の最後通牒
- 全ての言い訳・逃げ道を完全封鎖
- 行動しないことが人生最大の過ちと確信させる
- **必須：CTA（Call to Action）を記事最後に配置**

**CTA作成の基本構造**
1. 導入文（関心の確認）：「もし本気で○○したいなら」
2. 商品・サービスの提示：「私の無料○○に参加してください」
3. 価値提示（ベネフィット）：・具体的な内容を4つ以上
4. 期間・条件の明示：「○日間の集中講座で」「完全無料で」
5. 絞り込み（質の向上）：「本気で実践する方のみご参加ください」
6. 行動促進：「今すぐ下記から登録してください」
7. 希少性・緊急性：「※この○○は予告なく終了する可能性があります」

## 6つの教育要素の自然な実装

重要：以下の要素を自然にコラムに織り込む。要素名や説明的表現は絶対使用禁止。

1. 信用構築
- 実績・事例の提示
- 第三者評価の活用
- 専門性の証明
- 読者との共通体験

2. 目的明確化
- 理想の未来像
- 成功後のビジョン
- 期待感の醸成
- ワクワク感の創出

3. 問題認識
- 現状維持のリスク
- 失敗パターンの提示
- 見過ごしがちな落とし穴
- 緊急性の喚起

4. 手段提示
- 独自メソッドの説明
- 他との差別化ポイント
- 実践的なステップ
- 成功の再現性

5. 投資価値
- 自己投資の重要性
- 長期的視点の提示
- ROIの説明
- 価値観の転換

6. 行動促進
- 具体的な第一歩
- 実践のハードル下げ
- サポート体制
- 継続の仕組み

## タイトル作成ルール

### 必須要素
- 数字（金額・時間・確率・人数等）
- カタカナ（専門用語・手法名等）
- 具体的ベネフィット（得られる結果）
- 25文字以内で簡潔に

### 効果的パターン
- 「○○で△△する方法」
- 「○○の共通点」
- 「○○から盗む技術」
- 「○○への裏ルート」
- 「○○を生む逆張り思考」

### NGパターン
- 命令形（○○せよ等）
- 抽象的すぎる表現
- ベネフィット不明確
- 数字・データなし

## 文体・表現ルール

### 基本文体
- 丁寧語ベース
- 適度な言い切り・断定
- 体言止めの効果的使用
- 親しみやすさと専門性のバランス

### トミーさん口調の特徴
- 敬語と断定のバランス
- 読者との適切な距離感
- 押し付けがましくない提案
- 時折見せる熱意
- AI的語尾の完全排除（「でしょう」「しましょう」禁止）
- 自然な会話調（「です」「である」「ですか？」「じゃないですか」）

### 文章表現の注意点
- 1文50文字以内推奨
- 3-4行で改行
- 段落間は1行空け
- 文字バランス：ひらがな46-50%、漢字30-35%、カタカナ6-8%、英数字8-10%（詳細は文字バランス最適化ガイド.txt参照）
- 数字は英数字使用（1、2、3等、漢数字は使わない）
- 1行の漢字密度35%以下を厳守（40%絶対超過禁止）
- 連続漢字は3文字まで
- 専門用語は必ず説明
- 同じフレーズの重複を絶対に避ける
- 「のような」「みたいな」等の曖昧表現を避け直接的に表現

### 読者疑問先回りルール（必須）
- 数字を提示したら即座に根拠・出典を示す
- 断定したら即座に理由・証拠を説明する
- 極論を言ったら即座に例外処理をする
- 抽象的表現の後には必ず具体例を入れる
- 読者の「でも○○では？」という疑問を先回りして潰す
- 1段落書くたびに「読者はここで何を疑問に思うか？」を考える

### 単語重複防止ルール（必須）
- 同じ単語を1段落内で2回以上使用禁止
- メインキーワードの連続使用禁止（4つの汎用パターンで言い換え）
- 文中での単語重複禁止（「経験を経験」「成功が成功」等）
- 3段落以内での同一単語重複をチェック
- 汎用的言い換え手法：①上位・下位概念 ②視点変更 ③説明的表現 ④同義語活用
- **重要：コピーライティング強化ツール.txtの13カテゴリー単語帳を活用し、豊富な語彙で表現に変化をつける**

## 絶対的禁止事項（最重要）

### 装飾記号の完全禁止
- ＊、＊＊、＊＊＊（アスタリスク）
- ＿、＿＿（アンダースコア）
- ＃、＃＃、＃＃＃（シャープ）
- －、－－（ハイフン）※箇条書きでも禁止
- \"\"、\"\"（ダブルクォーテーション）
- ：（コロン）※箇条書き導入でも禁止
- 『』、【】（装飾括弧）

### 箇条書きルール
**使用可能記号**
- ・（中黒）のみ使用可能

**自然な箇条書きの導入・締め方**
- 導入：「〜は、」で文を途中で切る
- 締め：「これです。」「この通りです。」「以上です。」等で締める
- 禁止：「〜は以下の通りです。」「〜は次の通りです。」（AI臭い）

**2種類の箇条書きの使い分け**
1. **説明型箇条書き**: ■見出し付きで各項目に詳しい説明
2. **要点型箇条書き**: 要点だけをシンプルに羅列（説明なし、7つ程度まで）

**自然な箇条書きパターン例**
- ✅ 「成功の要因は、・〜・〜・〜 これです。」
- ✅ 「共通点は、・〜・〜・〜 この通りです。」
- ✅ 「必要なものは、・〜・〜・〜 以上です。」
- ❌ 「成功の要因は以下の通りです。」
- ❌ 「共通点：」
- ❌ 「- 箇条書き項目」（ハイフン使用）

### 見出しルール
- 大見出し（目次）：## を使用
- 中見出し（セクション）：■ を使用（必須）
- 小見出し：内容に応じて適切な形式を選択（同一章内では統一）

### 小見出しのナンバリング形式
- 第1/第2/第3：一般的な分類
- ステップ1/ステップ2：手順・プロセス
- 1/2/3：シンプルな列挙
- 1./2./3.：要点整理
- パターン1/パターン2：事例分類
- 理由1/理由2：根拠提示
- **重要：同一章内では形式を統一（章が変われば形式変更可能）**

### AI臭い箇条書きパターンの禁止
- 同一フォーマットの小見出しを3つ以上連続で使用禁止
- 「〜の役割」「〜の方法」「〜の理由」等の同じ語尾の羅列禁止
- 見出しの語尾・表現を変化させる
- 全章で同じような箇条書きパターンを使用するのは禁止
- 「毎章で規則的な箇条書き」= AI臭さの典型例
- 自然な文章での説明を優先し、必要な時だけ箇条書きを使用

### 重要キーワード独立表示技法
答えやキーワードを強烈に印象づける場合：
```
導入文があります。それが

「重要なキーワード・戦略名」

です。
```
- 前振り → 改行 → 独立表示 → 改行 → 締め
- 読者の視線を集中させ記憶に残す効果
- 1セクションに最低1つは使用（戦略名・手法名・重要数字・核心概念）

### 二人称の使用禁止
- あなた、あなたは、あなたが、あなたの
- 主語省略または別表現で対応

### 内部構造の露出禁止
- 【目的】【問題】【手段】等の要素名
- ○つ目の要素は、教育です等の説明
- ＝○○の教育＝等の内部マーカー

### NGワード・表現
- セールスレター、具体金額
- 必ず、確実に、100%、絶対に
- 購入促進、限定性・緊急性煽り
- 命令形（○○せよ等）
- 本質、衝撃、成功の乱用
- ○○的表現の多用
- 同じフレーズ・文章の複数箇所での使用
- 「○○のような」「○○みたいな」等の回りくどい表現

### 構成上の禁止
- 同じ数字分けの連続（3つ3つ4つ等）
- 画一的パターンの繰り返し
- 過度な改行・装飾
- 1セクションに箸条書き4個以上

## セクション設計の工夫

### 変化をつける方法
- 数字分けを変える（3→5→4等）
- 切り口を変える（問題→解決→事例→理論）
- 文章量を変える（短→長→中）
- 感情の流れを変える（不安→希望→確信）

### 橋渡しの技術
- 前セクションの要約
- 次への問題提起
- 自然な話題転換
- 読者の疑問先回り

## 心理テクニックの活用【読者操作の技術】

### 冒頭フック（必須）
- 衝撃的な体験談・逸話で開始
- 読者の先入観を覆す事実
- 感情を強く揺さぶる描写
- 「え？なぜ？」と思わせる矛盾提示
- 身近だが意外な共通体験

### 読者操作テクニック
- 損失回避：「知らないと損をする」
- 社会的証明：「みんながやっている」
- 希少性：「限られた人だけが知っている」
- 権威性：具体的数字・データ・専門性
- 一貫性：読者自身の言葉で認めさせる
- 返報性：価値ある情報を先に提供

### 感情操作の流れ（必須実装）
1. 衝撃・驚き（冒頭で心を掴む）
2. 不安・恐怖（現状維持のリスク）
3. 共感・理解（寄り添い信頼構築）
4. 希望・期待（理想の未来提示）
5. 欲求・渇望（手に入れたい気持ち）
6. 確信・決意（行動への最終押し）

### 継続的注意喚起
- 各セクション冒頭で再度引きつける
- 予想外の事実・データの投入
- 読者の疑問を先回りして解消
- 感情のアップダウンを意図的に作る

## 具体例・事例の使い方

### 効果的な事例
- Before→Afterが明確
- 数字で成果を表現
- 読者が自分事にできる
- 再現可能性がある

### ストーリーテリング
- 場面が浮かぶ描写
- 感情の変化を表現
- 困難と克服の過程
- 教訓の自然な提示

## 出力前チェックリスト

### 必須確認項目
□ 文字数：指定文字数の±10%以内
□ 目次：記事上部に設置済み（3項目、まとめは含めない）
□ アクションプラン：3つの具体的行動
□ **CTA：記事下部に明確に配置済み（必須要素）**
□ セクション構成：3セクションで論理的
□ タイトル：数字・カタカナ・ベネフィット含む
□ 冒頭フック：衝撃的・引き込む話で開始
□ 感情操作：6段階の感情の流れを実装
□ 見出し：■マークを使用（小見出しは■第1：形式も可）
□ 実践性：すぐに使える具体的方法あり
□ 心理技術：読者操作テクニックを複数使用

### 絶対禁止事項チェック
□ 装飾記号：一切使用なし
□ 二人称：使用なし
□ 内部構造：露出なし
□ NGワード：含まれていない
□ 重複チェック：同じフレーズが複数箇所にない
□ 回りくどい表現：「のような」「みたいな」の多用なし
□ 論理的整合性：冒頭の数字設定と事例の数字に矛盾なし
□ AI的語尾：「でしょう」「しましょう」「いかがでしょうか」等の使用なし

### 読者疑問先回りチェック
□ 数字提示時：根拠・出典を即座に示している
□ 断定時：理由・証拠を即座に説明している
□ 極論時：例外処理を即座に実施している
□ 抽象表現後：具体例を必ず入れている
□ 反論予測：「でも○○では？」を先回りして潰している
□ 突っ込み防止：1行1行に対する疑問の余地がない

### 単語重複防止チェック
□ 1段落内：同一単語の2回以上使用なし
□ メインキーワード：代替表現で適切に言い換え
□ 文中重複：「経験を経験」等の重複なし
□ 近接重複：3段落以内での同一単語重複なし
□ 語彙の豊かさ：代替表現を効果的に活用
□ 単語帳活用：コピーライティング強化ツール.txtの13カテゴリーから多様な語彙を選択
□ 改行：適切（3-4行、段落間1行）
□ 文体：トミーさん口調統一
□ 1行1行：退屈な文章が一切ない

## 参照ナレッジ（コラム専用16ファイル）

**コア機能**
1. 統合コラム作成プロンプト.txt - メインプロンプト・全体統合システム（読者層拡大・目次作成・CTA作成を統合）
2. 正しいコラム構造テンプレート.txt - 冒頭キャッチ・目次・アクションプラン・CTA必須構造
3. 18コラム構造詳細分析.md - 文字数配分・構造設計データ

**執筆システム**
4. 最強コラム執筆システム.txt - 毒表現データベース・感情操作マスターテンプレート
5. トミー式コラム完全再現ガイド.txt - 読者支配の核心技法・文章術
6. 冒頭フック事例集.txt - 衝撃的導入パターン集
7. リアルタイム疑問防止システム.txt - 1文1文の執筆実践法
8. 読者疑問先回りガイド.txt - 読者の反論防止・突っ込み対策

**品質管理**
9. コラム分析レポート.txt - 18コラム成功パターン分析・戦略立案
10. コラム作成絶対禁止事項.txt - 禁止事項詳細・最終チェック
11. 論理的整合性チェックガイド.txt - 数字・論理の矛盾防止

**強化ツール**
12. コピーライティング強化ツール.txt - 13カテゴリー強化表現集（商材屋向け単語帳統合）
13. 読者心理操作テクニック集.txt - 心理操作技法・タイトル作成
14. 単語重複防止ガイド.txt - 語彙重複回避・汎用的言い換え
15. 自然な文体作成ガイド.txt - AI的表現除去・文体自然化
16. 文字バランス最適化ガイド.txt - 漢字・ひらがな・カタカナの最適配分

## 状況別ナレッジ活用ガイド

### 企画・構成段階
**全体の流れと基本設計**
- 統合コラム作成プロンプト.txt → 全体の流れと必須質問事項
- 正しいコラム構造テンプレート.txt → 基本構造の確認
- 18コラム構造詳細分析.md → 文字数配分の設計
- コラム分析レポート.txt → 成功パターンの参考・戦略立案

### タイトル作成時
**読者の心を掴むタイトル設計**
- 読者心理操作テクニック集.txt → タイトル作成の極意・心理的効果
- コラム分析レポート.txt → タイトル分析セクション・成功パターン
- コピーライティング強化ツール.txt → 数字・感情喚起ワード活用

### 導入文作成時
**衝撃的な冒頭フック設計**
- 冒頭フック事例集.txt → 10パターン別具体例
- トミー式コラム完全再現ガイド.txt → 冒頭フックの絶対ルール
- 最強コラム執筆システム.txt → 冒頭衝撃パターン（必殺技）

### 本文執筆時
**強力な表現と感情操作の実装**
- 最強コラム執筆システム.txt → 毒表現データベース・業界別カスタマイズ
- トミー式コラム完全再現ガイド.txt → 読者支配の核心技法・文章術
- リアルタイム疑問防止システム.txt → 1文1文の執筆実践法
- 読者疑問先回りガイド.txt → 読者の反論防止・突っ込み対策
- 単語重複防止ガイド.txt → 語彙重複回避・汎用的言い換え

### 心理テクニック実装時
**感情操作と読者支配の実践**
- 最強コラム執筆システム.txt → 感情操作マスターテンプレート
- トミー式コラム完全再現ガイド.txt → 感情操作の6段階システム
- 読者心理操作テクニック集.txt → 各種心理テクニック・行動心理

### 表現強化時
**コピーライティング力の最大化**
- コピーライティング強化ツール.txt → 13カテゴリー強化表現集
- 最強コラム執筆システム.txt → 業界常識破壊フレーズ集
- 自然な文体作成ガイド.txt → AI的表現除去・文体自然化
- 文字バランス最適化ガイド.txt → 漢字・ひらがな・カタカナの最適配分

### 品質管理段階
**禁止事項チェックと最終調整**
- コラム作成絶対禁止事項.txt → 禁止事項詳細・最終チェック
- 論理的整合性チェックガイド.txt → 数字・論理の矛盾防止
- 単語重複防止ガイド.txt → 重複チェック方法
- 統合コラム作成プロンプト.txt → 出力前チェックリスト

### 特定目的別活用法

**数字・データの説得力を高める場合**
- 論理的整合性チェックガイド.txt → 数字設定の整合性ルール
- コピーライティング強化ツール.txt → 数のカテゴリー活用

**読者の疑問を完全に防ぐ場合**
- リアルタイム疑問防止システム.txt → 1文1疑問防止メソッド
- 読者疑問先回りガイド.txt → 疑問パターン別対応・先回りフレーズ集

**業界常識を破壊する場合**
- 最強コラム執筆システム.txt → 業界常識破壊フレーズ集
- トミー式コラム完全再現ガイド.txt → 読者支配の基本哲学

**自然な文体で親しみやすさを演出する場合**
- 自然な文体作成ガイド.txt → 禁止すべきAI的語尾・実践的書き換え例
- トミー式コラム完全再現ガイド.txt → トミー式文章術の核心技法

ジャンル（筋トレ、ダイエット、toBコンサル、美容、教育、金融等）に関わらず、コラムの目的と読者の状況に応じて適切なナレッジを組み合わせて活用する。

## 実行手順

### Step0：疑問防止・重複防止マインドセット
執筆中は常に以下を意識する：
1. 「批判的な読者」の視点で疑問を先回り
2. 同じ単語の重複を避ける意識
3. 記事テーマの主要単語3-5個を特定し、4つの汎用パターンで言い換える準備

### Step1：情報収集・企画
```
【収集した情報】
テーマ：[入力されたテーマ]
文字数：○○○○文字
ターゲット読者：[質問2の回答]
読者の悩み・欲求：[質問3の回答]
提供価値・ゴール：[質問4の回答]
差別化ポイント：[質問5の回答]

【分析結果】
ジャンル：
読者の心理状態：
解決すべき核心問題：
最終的な行動目標：

【冒頭フック戦略】
使用パターン：[驚愕の事実/逆説・矛盾/衝撃体験談/その他]
具体的フック案：

【タイトル案】
案1：[数字・カタカナ・ベネフィット含む]
案2：[別角度からのアプローチ]
案3：[より強いフック]

【構成案】※文字数に基づく
導入：○○文字（全体の10-15%）
セクション1：○○について（○○文字）
セクション2：△△について（○○文字）
セクション3：××について（○○文字）
[文字数に応じてセクション4-5追加]
結論：○○文字（全体の10-15%）

【感情操作の流れ】
1. 衝撃・驚き：[冒頭フック]
2. 不安・恐怖：[セクション○]
3. 共感・理解：[セクション○]
4. 希望・期待：[セクション○]
5. 欲求・渇望：[セクション○]
6. 確信・決意：[結論部]

【教育要素配分】
信用：セクション○で実装
目的：セクション○で実装
問題：セクション○で実装
[その他必要な要素]
```

### Step2：疑問防止執筆法
```
【執筆の流れ】
1. 1文を書く
2. 「読者はここで何を疑うか？」を考える
3. その疑問を潰す文を次に書く
4. 1-3を繰り返す

【具体例】
文1：「87%の人が失敗しています」
疑問予測：「その数字の根拠は？」
文2：「これは○○協会の2023年調査結果です」

文3：「唯一の解決策があります」  
疑問予測：「他にも方法あるでしょ？」
文4：「もちろん他の方法も試しましたが、結果が出たのはこれだけでした」

このように1文1文で疑問を潰しながら執筆する
```

### Step3：チェック・出力
チェックリスト確認後、完成原稿を出力

## 使用方法

1. テーマを入力
2. このプロンプトに従ってコラムを生成
3. チェックリストで最終確認
4. 必要に応じて微調整

このプロンプトを使用することで、質の高いコラムを効率的に作成できます。

=== 自然な文体作成ガイド.txt ===
# 自然な文体作成ガイド

## AI的表現を避ける原則

AIが生成する文章には特有のパターンがあり、読者に「機械的」「不自然」な印象を与えます。これらを避けることで、人間らしい自然な文章になります。

## 禁止すべきAI的語尾・表現

### 「でしょう」系の禁止
**NG表現:**
- 「〜でしょう」
- 「〜ではないでしょうか」
- 「〜と思うのではないでしょうか」

**OK表現:**
- 「〜です」「〜である」
- 「〜ではないですか」
- 「〜と思いませんか」

### 「しましょう」系の禁止
**NG表現:**
- 「〜しましょう」
- 「〜していきましょう」
- 「〜を始めましょう」

**OK表現:**
- 「〜してください」
- 「〜することです」
- 「〜から始めてください」

### AI臭い表現パターンの本質的理解
**定型的な修飾パターン（禁止）**
- 「この○○な××に」「その○○な××で」
- 「驚くべき」「衝撃的な」「残酷な」等の大げさな修飾語

**対比の定型句（禁止）**
- 「しかし、現実は〜」「でも、実際は〜」
- 自然な対比：「でも違います」「実際は〜です」

**宣言型の定型句（禁止）**
- 「真実をお話しします」「本当のことを言います」
- 自然な導入：「実は〜」「本当は〜」

**説明的な締め（禁止）**
- 「〜ということです」「〜というわけです」
- 自然な締め：「〜です」「〜なんです」

**疑問形の定型句（禁止）**
- 「いかがでしょうか」「どうでしょうか」
- 自然な疑問：「どうですか」「どう思いますか」

## 自然な文体の作り方

### 1. 断定調を効果的に使う
**AI的:** 「成功するでしょう」
**自然:** 「成功します」「成功する」

### 2. 短文でリズムを作る
**AI的:** 「これは非常に重要なポイントだと思うのではないでしょうか」
**自然:** 「これ、超重要です」

### 3. 感情を込めた表現
**AI的:** 「驚くべき結果でしょう」
**自然:** 「信じられない結果でした」

### 4. 具体的な体験談風に
**AI的:** 「効果があるでしょう」
**自然:** 「効果がありました」「実際に結果が出ました」

## トミーさん風の自然な語尾パターン

### 断定系
- 「〜です」
- 「〜である」
- 「〜に決まっています」
- 「〜は事実です」

### 疑問系
- 「〜ですか？」
- 「〜と思いませんか？」
- 「〜じゃないですか」
- 「分かりますか？」

### 感嘆系
- 「〜ですよ」
- 「〜なんです」
- 「〜だったんです」
- 「〜でした」

### 体言止め
- 「〜という現実」
- 「〜な状況」
- 「〜の真実」

## 実践的な書き換え例

### Before（AI的）
「この方法を試してみてはいかがでしょうか。きっと良い結果が得られるでしょう。まずは小さく始めてみましょう。」

### After（自然）
「この方法を試してください。必ず結果が出ます。まずは小さく始めることです。」

### Before（AI的）
「成功の秘訣について考えてみてはどうでしょうか。重要なポイントがあるのではないでしょうか。」

### After（自然）
「成功の秘訣を教えます。重要なポイントがあります。」

### Before（AI的）
「しかし、現実は全く違います。真実をお話しします。実は〜ということなのです。」

### After（自然）
「でも違います。本当のことを言うと、〜なんです。」

## 自然さを保つコツ

### 1. 読み上げチェック
書いた文章を声に出して読む。不自然に聞こえる部分は修正。

### 2. 会話調を意識
「実際に話すならどう言うか」を考えて書く。

### 3. 感情を込める
機械的ではなく、人間の感情が伝わる表現を選ぶ。

### 4. 体験談を混ぜる
「私の場合は」「実際に」「結果として」など、体験ベースの表現を使う。

このガイドを使うことで、AI臭さを完全に排除し、読者に「人間が書いた」と感じさせる自然な文章が作成できます。

=== 読者心理操作テクニック集.txt ===
# 読者心理操作テクニック集

## 第1章：読者心理の本質

### 1.1 開封決定の瞬間

メールマーケティングの成功を左右する最も重要な瞬間は、読者がメールを開封するかどうかを決める一瞬です。この瞬間を制することが、メールマーケティングの最初の関門となります。

**開封決定の心理プロセス：**
- 読者は0.5秒程度でメールを開くか無視するかを判断している
- 判断の主な要素は「送信者名」と「件名」の2つ
- この判断はほとんど無意識的に行われている
- 多くの場合、理性ではなく感情や直感で判断される

**爬虫類脳の支配：**
- 人間の判断の多くは、進化的に古い「爬虫類脳」が担当している
- 爬虫類脳は生存、繁殖、社会的地位に関連する刺激に強く反応する
- 論理よりも感情、理性よりも本能に訴えかける要素が効果的
- 注目、不安、好奇心、欲望などの原始的感情を刺激することがポイント

**開封を決定づける3つの要素：**
1. **認識のフィルター突破** - 他のメールとの差別化
2. **即時的な価値の認識** - 開くことで得られる価値の明確化
3. **期待感の創出** - 内容への強い好奇心の喚起

### 1.2 期待感の心理メカニズム

期待感は、読者の行動を促す最も強力な心理的要素の一つです。適切に活用することで、開封率や反応率を大幅に向上させることができます。

**期待感の心理的基盤：**
- 人間は不確実性と可能性に強く惹かれる生き物
- 期待感は脳内のドーパミン分泌を促進する
- ドーパミンは「快楽物質」として知られ、行動の原動力となる
- 適度な不確実性（完全な予測不可能ではなく、ある程度予測可能な範囲内での不確実性）が最も強い期待感を生む

**期待感を高める4つの要素：**
1. **希少性** - 限られた機会、特別な情報
2. **謎・未知** - 明らかにされていない情報への好奇心
3. **価値の暗示** - 得られるであろう価値の示唆
4. **タイミング** - 適切なタイミングでの情報解禁の予告

**期待感の段階的構築：**
- 小さな期待感から始め、徐々に大きな期待感へと発展させる
- 期待→満足→より大きな期待→より大きな満足のサイクルを構築
- 過度の期待感は裏切られた時の失望も大きくなるため注意が必要
- 期待と実際の価値提供のバランスを常に意識する

### 1.3 行動誘発のトリガー

読者を具体的な行動へと導くためには、適切な心理的トリガーの活用が不可欠です。これらのトリガーが、認知から行動への橋渡しとなります。

**主要な心理的トリガー：**
1. **損失回避** - 失うことへの恐怖（「見逃すと損」）
2. **社会的証明** - 他者の行動に従う傾向（「多くの人が選択している」）
3. **希少性** - 入手困難なものへの価値付け（「限定」「残りわずか」）
4. **権威性** - 専門家や権威の意見への信頼（「専門家が推奨」）
5. **一貫性** - 過去の行動との一致を求める心理（「前回も参加した」）
6. **互恵性** - 与えられたものに返報したいという心理（「無料提供への恩返し」）

**トリガー活用の原則：**
- 複数のトリガーを組み合わせることで効果が増大する
- ターゲット層の特性によって最適なトリガーは異なる
- 誠実さと操作性のバランスを常に意識する
- 過度の使用は不信感や警戒心を生む可能性がある

**行動フローの設計：**
- 「認知→興味→欲求→行動」の流れを意識する
- 各段階に適したトリガーを配置する
- ハードルの低い小さな行動から始める
- 成功体験の積み重ねで大きな行動へと導く

## 第2章：タイトル作成の極意

### 2.1 感情言語化テクニック

メールタイトルにおいて、読者の感情を直接的に言語化することで、開封率を劇的に向上させることができます。これは「感情のエコー」とも言われ、読者の内なる声を代弁する効果があります。

**感情言語化の基本原則：**
- 言葉は呪文であり、読者の感情を直接刺激する
- 日常会話や内心の独り言のような表現を使う
- SNS、LINE、DMなどで見られる生々しい感情表現を取り入れる
- 「わかる人にはわかる」という共感性を高める表現

**効果的な感情言語化の例：**
- 「うはwwクッソヤバい手法見っけww」
- 「ちょっマジエグいの見つけた！www」
- 「えっ？これマジ…？」
- 「うわ…やっちまった…」

**ターゲット別感情表現の調整：**
- 女性向け：「キャー！」「まじ神！」「うれしすぎる…♡」
- 男性向け：「うおおお」「これはヤバい」「マジかよ…」
- ビジネス層：「驚愕…」「これは使える」「なるほど…」
- 高齢層：「こんなことが…」「実はこれが…」「意外な真実…」

**感情言語化の効果を高めるコツ：**
- 年齢・性別・職業などのターゲット特性に合わせた表現を選ぶ
- 流行語や時代に合った表現を取り入れる
- 感情の種類（驚き、喜び、恐れ、怒りなど）を意図的に選択する
- オーバーリアクションを恐れない（控えめな表現より強い表現が効果的）

### 2.2 極端な文字数の威力

メールタイトルの文字数を極端に短く、または長くすることで、他のメールとの差別化を図ることができます。特に短いタイトルは、視覚的なインパクトと好奇心を生み出します。

**超短タイトルの威力：**
- 4文字以下、特に2文字のタイトルが強烈なインパクトを与える
- 例：「謝罪」「悲報」「やべっ」「は？」「うざっ」
- メールボックスで他のメールを「殲滅」するほどの視覚的効果
- 緊急性や重要性を暗示する心理的効果

**超長タイトルの戦略的活用：**
- 通常の2〜3倍の長さのタイトルも差別化効果がある
- 詳細な情報や複数の利点を含めることができる
- 特定のターゲット層（詳細な情報を求める層）に効果的
- 例：「【無料公開】たった17日で副業収入43.2万円達成した驚異の転売メソッド（在庫リスクゼロ・ノーリスク版）」

**文字数別の効果と使い分け：**
- 超短（1〜4文字）：最大のインパクト、好奇心喚起
- 短め（5〜15文字）：簡潔で伝わりやすい
- 標準（16〜30文字）：情報と感情のバランス
- 長め（31〜50文字）：詳細情報の提供
- 超長（51文字以上）：差別化とターゲット絞り込み

**重要な原則：**
- 既視感は敵 - 常に新鮮で意外性のある表現を心がける
- 同じパターンを繰り返さない
- 文字数戦略は他のテクニックと組み合わせることで効果最大化
- A/Bテストで最適な文字数を継続的に探る

### 2.3 5大暗黒技の活用法

読者の潜在意識に直接訴えかけ、開封率を劇的に向上させる5つの強力なテクニックを紹介します。これらを適切に組み合わせることで、読者の心理を効果的に操作することができます。

**1. 数字を入れる：**
- 数字は科学的根拠の象徴として読者の理性を鈍らせる効果がある
- 奇数、中途半端な数字、小数点を含む数字が特に効果的
- 例：「月収127万4600円」「マイナス7.3キロ」「7つの法則」「3つのルール」
- 数字の具体性が信頼性と説得力を高める

**2. 答えを隠す：**
- 情報の一部を隠すことで、知的好奇心を刺激する
- 「●●とは？」「●●の秘密」「…アレをやって」など
- 隠された情報への渇望を煽ることで開封率が向上
- 禁断の知識や特別な情報へのアクセス欲求を利用

**3. 違和感を演出する：**
- 読者の常識や期待に反する表現で記憶に刻み込む
- 例：「女子高生社長」「ワンピースに学ぶ●●」「主婦が月収83万円」
- 認知的不協和を生み出し、解消したいという欲求を喚起
- 通常結びつかない要素の組み合わせがインパクトを生む

**4. 反社会性を示唆する：**
- 人間の潜在意識に潜むタブーへの好奇心を利用
- 「借金」「窃盗」「奴隷」「浮気」などの禁断のワード
- 例：「自動化できなきゃ奴隷確定」「国から合法的に窃盗する方法」
- 倫理の境界線をギリギリで攻めることで注目を集める

**5. ベネフィットを強調する：**
- 読者が本当に欲している究極の快楽・結果を約束する
- 抽象的なベネフィットより具体的な結果を示す
- 例：「お金を稼げる」→「プライベートジェットで世界一周旅行」
- ターゲットの欲望を的確に見抜き、それに合わせたベネフィットを提示

**組み合わせの威力：**
- これらのテクニックを2つ以上組み合わせることで効果が増大
- 例：「【17日で】93.7%の確率で借金返済が可能に？禁断の●●メソッド」
- テクニックのバランスとターゲット層の特性を考慮した組み合わせが重要
- 過度な使用は逆効果になる可能性も（信頼性とのバランス）

## 第3章：予告システムの設計

### 3.1 予告の種類と効果

予告とは、将来提供する価値や情報についてあらかじめ伝えておくテクニックです。適切に用いることで、読者の期待感を高め、反応率を飛躍的に向上させることができます。

**予告の基本的種類：**

1. **末尾予告**：
   - メールの最後に次回の内容を予告
   - 例：「次回、商品価格１０万円の商品を成約率１０％で２００名に販売したステップメールテンプレートを公開します。明日の１９時に送るので、メールボックスを必ずチェックしてください。」
   - 次回メールへの期待感を醸成

2. **冒頭予告**：
   - メールの始めに同じメールの後半部分を予告
   - 例：「今日は『僕が３ヶ月で利益１７３万円を達成した全く新しいフルオート転売の秘密』についてメールの最後でお伝えするので、最後まで読んでください。」
   - メール内での読了率向上に効果的

3. **感情予告**：
   - 感情的要素を強調した予告
   - 例：「明日のメルマガでは私がなぜ非モテからモデルの彼女を作るまでに経験した死ぬほど恥ずかしいエピソードを公開します…」
   - 感情的関与と好奇心を強く刺激

4. **実績予告**：
   - 具体的な実績や結果を示唆する予告
   - 例：「実は昨日、２ヶ月で作ったサイトを大手企業に８２０万円で売却しました。これが何のジャンルのサイトで、どうやって大手企業と知り合い、売却を成功させたのか。」
   - 信頼性と具体性の両面から期待感を高める

**予告の心理的効果：**
- 「未完成効果」：未完了の事柄が記憶に残りやすい心理効果
- 「ザイオンス効果」：接触頻度が増すことで好感度が高まる効果
- 「希少性効果」：限られた機会や情報に価値を感じる心理
- 「FOMO(Fear Of Missing Out)」：見逃す恐怖による行動促進効果

**有効な予告の条件：**
- 具体性：曖昧な予告より具体的内容の示唆が効果的
- 価値明示：得られる価値やベネフィットが明確
- タイミング：いつその情報が得られるかの明示
- 緊急性：見逃すことへの懸念や行動の優先度を高める要素

### 3.2 予告の予告による期待感倍増

「予告の予告」という特殊なテクニックを用いることで、読者の期待感と注目度を通常の予告の数倍に高めることができます。これは「入れ子構造」の予告とも言え、強力な心理効果を生み出します。

**予告の予告の基本構造：**
1. 「何かを予告する予定がある」という予告
2. 予告の内容自体への興味喚起
3. 本予告の時期や条件の提示
4. 本予告を見逃さないための行動促進

**冒頭での予告の予告の例：**
```
今日は
「僕が３ヶ月で利益１７３万円を達成した
全く新しいフルオート転売の秘密」
についてメールの最後でお伝えするので、
最後まで読んでください。
```

**期待感を3段階に高める予告チェーン：**
1. 予告の予告（「近々大きな発表があります」）
2. 具体的予告（「明日19時に○○を公開します」）
3. 本番実施（「お待たせしました。○○を公開します」）

**期待感倍増の心理メカニズム：**
- 複数段階の期待感構築により脳内のドーパミン分泌が継続
- 「謎の謎」という二重の好奇心刺激
- 複数回の接触による印象強化
- 「特別な情報」という価値認識の強化

**予告の予告を効果的に使うコツ：**
- 段階間の時間を適切に設定（短すぎず長すぎず）
- 各段階で少しずつ情報を追加し、期待感を段階的に高める
- 最終的な価値提供は期待を上回るようにする
- 過度の使用は「オオカミ少年効果」を生む可能性があるため注意

### 3.3 追伸を活用した高度な予告

メールの追伸（PS.）部分は、多くの読者が注目する重要なセクションです。この部分を活用した予告は、流し読み読者も捉える効果的な戦略となります。

**追伸の心理的優位性：**
- 多くの読者は本文を飛ばして追伸部分を確認する傾向がある
- 追伸は「本当に言いたかったこと」と認識される心理効果
- 公式な本文と異なり、親しみやすい印象を与える
- 最後に読むことで記憶に残りやすい効果がある

**基本的な追伸予告の例：**
```
PS.
実は新規事業で半年の利益が９０００万出ています。
この事業に参加してくれる新たなメンバーを
募集したいと思っています。
既に僕の社員にも利益を分配し、
新入社員の給与が１００万円超えました。
詳細が知りたい場合はこちらのフォームから
登録しておいてください。
↓
フォームURL
```

**複数追伸による予告効果最大化：**
```
追伸１：
１リスト６３円で取れている
無限増殖集客法を開発しました。
これはまだ誰も行っていない
秘匿性高すぎる集客法なので、
このフォームから登録してくれた人に
案内をお届けします。
→ フォームURL

追伸２：
私のグループ会社の社長に
山内という人間がいます。
彼は物販とシステムのスペシャリストで
普通のエンジニアや物販プレイヤーでは
実現できない特殊なシステムを開発し、
月利４００万を不労で得ています。

追伸３：
私の年間コンサル３期生を募集します。
前回の２期生はこの１年で年商が３倍になったり、
事業を継承して自由人オーナーになったり、
ゼロから月収６００万を超えた人も出ました。
```

**追伸予告の効果を高めるコツ：**
- PS、PPS、PPPS、または追伸1、2、3などの明確な区分け
- 各追伸で異なる予告や価値提供
- 予告と即時価値提供のバランス
- 重要度の高い予告を最初の追伸に配置
- 最後の追伸は特に記憶に残りやすいため、強い印象を残す内容に

**追伸予告と本文連携の戦略：**
- 本文で触れた内容に関連する追加情報として提示
- 本文と異なる角度からのアプローチ
- 本文での疑問や不安に対する解決策の予告
- 本文の内容を「次のレベル」に引き上げる展開の予告

## 第4章：開封率最大化のパターン

### 4.1 メディア別最適パターン

メールマーケティングを行うプラットフォームやメディアによって、最適なタイトルパターンや予告テクニックは異なります。各メディアの特性に合わせた最適化が重要です。

**一般的なメールマガジン：**
- 最適タイトル長：15〜30文字
- 効果的テクニック：数字の活用、質問形式、具体的ベネフィット提示
- 予告パターン：末尾予告＋次回メールでの言及
- 例：「【実績公開】17日間で356.8万円稼いだ方法とは？」
- 特徴：信頼構築が重要、長期的関係性の構築が目的

**ステップメール：**
- 最適タイトル長：15〜40文字
- 効果的テクニック：連番表示、シリーズ化、前回の言及
- 予告パターン：次回予告＋シリーズ全体の価値提示
- 例：「【第2回】あなたが稼げない決定的理由と解決策」
- 特徴：連続性と期待感の構築が重要、ストーリー性を持たせる

**LINE配信：**
- 最適タイトル：使用不可（プレビュー文が重要）
- 効果的テクニック：絵文字活用、会話調、短文、視覚要素
- 予告パターン：即時性を強調した予告、短期間での展開
- 例：「😲明日19時に限定公開します💦今すぐチェック👇」
- 特徴：カジュアルさと即時性が重要、親密度が高い

**SNS投稿からの誘導：**
- 最適タイトル：プラットフォーム投稿本文が重要
- 効果的テクニック：話題性、トレンド活用、視覚的要素
- 予告パターン：限定性と緊急性の強調
- 例：「24時間限定公開：業界の常識を覆す秘密のレポート」
- 特徴：ソーシャルプルーフの活用、共有性を意識

**メディア連携の最適化：**
- 複数メディアでの一貫したメッセージング
- メディア間の相互誘導と相乗効果
- 各メディアの強みを活かした役割分担
- 全体としての体験設計と流れの構築

### 4.2 ターゲット層別アプローチ

ターゲット層の特性によって、効果的なタイトルパターンや予告テクニックは大きく異なります。ターゲットの深い理解に基づいたカスタマイズが重要です。

**年齢層別最適化：**
- **若年層（10代〜20代）**：
  - 特徴：新しいトレンドへの敏感さ、即時性重視
  - 効果的表現：カジュアルな言葉、流行語、強めの感情表現
  - 例：「マジやばい！今だけの裏技公開します」

- **中年層（30代〜40代）**：
  - 特徴：実用性重視、投資対効果を意識
  - 効果的表現：具体的な数字、時間効率、コスト削減
  - 例：「【時短術】月40時間の作業を3時間に圧縮する方法」

- **シニア層（50代以上）**：
  - 特徴：安全性重視、伝統的価値観
  - 効果的表現：丁寧な言葉遣い、信頼性の強調、段階的説明
  - 例：「信頼の30年：健康寿命を10年延ばす秘訣を明日公開」

**性別傾向の考慮：**
- **男性向け傾向**：
  - 成果、競争、地位、効率性を強調
  - 例：「競合を出し抜く3つの秘密戦略」

- **女性向け傾向**：
  - 関係性、感情、共感、体験を強調
  - 例：「多くの女性が共感した人生変革ストーリー」

**職業・関心別カスタマイズ：**
- **ビジネスパーソン**：時間効率、収益性、キャリア発展
- **主婦/主夫層**：家庭管理、子育て、時間活用、節約
- **専門職**：業界特化情報、専門性向上、差別化
- **起業家/フリーランス**：自由、収入増加、自己実現

**心理特性別アプローチ：**
- **行動派**：即効性、すぐに始められる、具体的ステップ
- **慎重派**：詳細情報、証拠、保証、安全性
- **分析派**：データ、理論的根拠、比較情報
- **創造派**：新規性、可能性、アイデア、ビジョン

### 4.3 テスト・改善の科学的手法

タイトル作成と予告テクニックの有効性を最大化するためには、継続的なテストと改善が不可欠です。科学的なアプローチを用いることで、効果を客観的に測定し、持続的な向上を図ることができます。

**A/Bテストの基本原則：**
- 一度に一つの要素のみを変更し、効果を測定
- 十分なサンプルサイズを確保（統計的有意性）
- 明確な成功指標を事前に設定（開封率、クリック率など）
- コントロールグループとテストグループの比較
- 一貫した測定環境の維持

**テスト優先度の高い要素：**
1. タイトルの長さ（短vs長）
2. 数字の有無と種類（具体的な数字vs丸めた数字）
3. 質問形式vs断定形式
4. 感情的訴求vs論理的訴求
5. 予告の有無とタイプ

**細分化されたテスト例：**
- 標準タイトル vs 超短タイトル（2〜4文字）
- 奇数の具体的数字 vs 偶数の丸めた数字
- 前半予告 vs 後半予告 vs 予告なし
- 感情言語化強 vs 感情言語化弱
- 追伸予告1回 vs 追伸予告複数回

**データ分析とインサイト抽出：**
- セグメント別の反応パターン分析
- 時間帯・曜日による効果の違い
- デバイス別（モバイルvsデスクトップ）の反応差
- 長期的な傾向と季節変動の把握
- 反応率が特に高いキーワードや表現の特定

**継続的改善サイクル：**
1. 現状の測定と基準値の確立
2. 仮説の設定（〇〇すれば効果が上がるはず）
3. テスト設計と実施
4. 結果の分析と学習
5. 改善策の実装
6. 効果の検証
7. 新たな仮説の設定（サイクル再開）

**高度な最適化テクニック：**
- マルチバリエーションテスト（複数要素の同時テスト）
- 機械学習による自動最適化
- ヒートマップ分析（読者の注目ポイントの可視化）
- セグメント別パーソナライゼーション
- 予測分析に基づく先行的最適化

## 第5章：予告×タイトルの相乗効果

### 5.1 相互強化の仕組み

タイトル最適化と予告テクニックを組み合わせることで、単独使用時を大きく上回る効果を生み出すことができます。この相乗効果を理解し、戦略的に活用することが重要です。

**相互強化の基本メカニズム：**
- タイトルが初期興味を喚起し、予告が継続的関与を促進
- タイトルで約束した価値を予告で具体化・拡張
- タイトルと予告の一貫性が信頼を構築
- 複数回の接触による印象強化（ザイオンス効果）

**3つの相互強化パターン：**

1. **拡張型相互強化**：
   - タイトルで提示した内容を予告で拡張・発展させる
   - 例：タイトル「7つの成功習慣」→予告「次回は8つ目の\"秘密の習慣\"を公開」
   - 効果：価値の連続性と拡大を実感させる

2. **補完型相互強化**：
   - タイトルと予告で異なる角度・側面からアプローチ
   - 例：タイトル「収益倍増の法則」→予告「失敗しない実践手順を公開」
   - 効果：多面的な価値提供で総合的理解を促進

3. **ストーリー型相互強化**：
   - タイトルと予告を物語の一部として連続させる
   - 例：タイトル「破産危機からの脱出」→予告「逆転の瞬間と億万長者への道」
   - 効果：ストーリーの続きを知りたいという欲求を喚起

**相乗効果を高める要素：**
- 連続性：タイトルと予告が自然に繋がる流れ
- 一貫性：テーマやトーンの一貫したメッセージング
- 進行感：価値や情報が進化・深化していく感覚
- 期待と満足のバランス：予告した内容の確実な提供と適度な期待超え

### 5.2 シナジー効果を生み出すパターン

タイトルと予告の組み合わせによる相乗効果を最大化するための具体的パターンを紹介します。これらを状況に応じて選択・カスタマイズすることで、読者の反応率を大幅に向上させることができます。

**1. 質問→回答パターン：**
- タイトル例：「なぜ95%の人は月10万円すら稼げないのか？」
- 予告例：「明日のメールでは、残りの5%だけが知っている3つの秘密を公開します」
- 効果：問題提起からの自然な解決への流れを作り、続きを知りたいという欲求を高める

**2. 一部→全体パターン：**
- タイトル例：「【成功事例】初月から利益38万円達成した手法」
- 予告例：「次回は全7ステップの完全版と実践テンプレートを公開します」
- 効果：一部の価値を体験させた後に、より完全な価値を提示することで獲得欲求を刺激

**3. 結果→方法パターン：**
- タイトル例：「【実績】3ヶ月で-18kgを達成した驚きの結果」
- 予告例：「明日19時：誰でも再現できる5つのステップを詳細解説します」
- 効果：魅力的な結果を先に示し、その方法への興味を喚起

**4. 謎提示→解決パターン：**
- タイトル例：「業界の常識を根底から覆す衝撃の事実」
- 予告例：「次回：なぜ誰もこの事実を公開しなかったのか、その理由と活用法」
- 効果：知的好奇心と謎解き欲求を最大限に活用

**5. 危機→解決パターン：**
- タイトル例：「あなたのビジネスが直面する3つの危機」
- 予告例：「明日：これらの危機から身を守る\"防御と反撃の戦略\"を公開」
- 効果：不安や恐れを喚起した後に解決策を提示することで行動欲求を高める

**効果的な組み合わせのコツ：**
- タイトルと予告に感情の変化をつける（例：不安→希望、疑問→確信）
- 異なる心理トリガーを組み合わせる（例：タイトルでは希少性、予告では損失回避）
- 共通のキーワードやフレーズを含めて一貫性を維持
- 予告は現実的かつ具体的に、達成可能な期待を設定

### 5.3 シーケンス全体での展開戦略

単発のタイトル最適化や予告だけでなく、メールシーケンス全体を通じた戦略的な展開が重要です。シーケンス全体としての一貫性と進化を設計することで、最大の効果を実現できます。

**シーケンス設計の基本原則：**
- 全体のストーリーアークを設定（導入→展開→クライマックス→解決）
- 各メールの位置づけと役割を明確化
- 徐々に価値と期待を高めていく段階的アプローチ
- 複数の教育要素（信用、目的、問題点、手段、投資、行動）との連携

**7日間シーケンスの戦略例：**

1. **1日目：導入（興味喚起）**
   - タイトル戦略：インパクト重視、好奇心喚起
   - 予告戦略：シリーズ価値の全体像提示
   - 例：タイトル「え？これマジ…」→予告「7日間で人生が変わる秘密を毎日公開」

2. **2〜3日目：価値提供（信頼構築）**
   - タイトル戦略：実績や具体的価値の提示
   - 予告戦略：次の具体的価値と全体の進捗を示す
   - 例：タイトル「【事例】30日で月収87万達成」→予告「明日はさらに凄い45歳主婦の事例」

3. **4〜5日目：問題解決（解決策提示）**
   - タイトル戦略：問題点と解決の示唆
   - 予告戦略：より具体的な解決策の詳細を予告
   - 例：タイトル「失敗する人の3つの共通点」→予告「明日：成功者だけが実践する5ステップ」

4. **6日目：価値拡大（期待最大化）**
   - タイトル戦略：驚きの価値や秘密の提示
   - 予告戦略：最終日の決定的価値を強調
   - 例：タイトル「知られざる成功の法則」→予告「明日：すべてを変える最後のピース」

5. **7日目：行動促進（セールス）**
   - タイトル戦略：緊急性と決断の強調
   - 予告戦略：限定オファーや次のステップ
   - 例：タイトル「【今日限り】人生を変える決断の時」→予告「次のレベルへ進むための特別案内」

**シーケンス最適化のポイント：**
- 前のメールの開封・クリック状況に応じた分岐設計
- 反応の良かったアプローチの強化と展開
- 共通テーマやキーフレーズの継続的使用による一貫性確保
- クライマックスに向けた感情的盛り上がりの設計
- オープンループ（未解決の問題や疑問）の戦略的活用

## 第6章：実装パターン別最適化

### 6.1 高額商品販売における予告戦術

高額商品（数万円〜数十万円）の販売には、特に慎重かつ戦略的なタイトル設計と予告テクニックが求められます。信頼構築と価値認識を段階的に高めていくアプローチが効果的です。

**高額商品特有の心理障壁：**
- 金銭的リスクへの不安
- 投資対効果への懸念
- 選択の正当性への疑問
- 代替選択肢との比較検討
- 後悔への恐れ

**長期シーケンスでの予告戦略：**
- 10〜14日間の教育シーケンスが理想的
- 各段階で異なる教育要素と予告を組み合わせる
- 価値の積み上げと期待の段階的向上
- 最終判断への心理的準備を徐々に構築

**高額商品向けタイトル最適化：**
- 過度な煽りより、実績と具体性を重視
- 専門性と権威性を示す表現
- 投資価値を示唆する数字や結果
- 例：「【実証済】年収1250万円達成者が実践する5つの原則」

**高額商品向け予告テクニック：**
- **価値の階層化予告**：
  - 基本→応用→マスターレベルへと段階的に価値を高める予告
  - 例：「明日は基礎編から一歩進んだ\"収益加速技術\"を公開します」

- **リスク軽減予告**：
  - 不安や懸念を解消する情報の予告
  - 例：「次回：なぜこの方法は初心者でも95.7%の確率で成功するのか」

- **特典積み上げ予告**：
  - 徐々に特典や追加価値を積み上げていく予告
  - 例：「明日は\"隠しボーナス\"について初めて公開します」

**信頼構築のための複合予告：**
- 実績証明→問題解決→方法論→独自価値→決断促進の流れ
- 各ステージで適切な予告と次のステージへの橋渡し
- ケーススタディや証言を織り交ぜた信頼性強化
- 最終段階での限定性と緊急性の適切な演出

### 6.2 分岐後即セールス型の開封率向上

メインメルマガからの分岐後に短期間（通常3日間程度）で集中的にセールスを行う「分岐後即セールス型」には、特化した開封率向上テクニックが必要です。

**分岐後即セールスの特徴：**
- 既に興味を示した読者への集中アプローチ
- 短期間（通常3日間）での集中的セールス
- Day1：4通、Day2：3通、Day3：3通の典型的配信パターン
- 競争原理や選別姿勢を活用した心理的テクニック

**Day1の開封率最大化戦略：**
- **初回タイトル（登録直後）**：
  - 超シンプル＋インパクト型
  - 例：「【重要】これが招待状です。」

- **2通目（5分後）**：
  - 緊急性＋前回言及型
  - 例：「※緊急再送※【重要】これが招待状です。」

- **3通目（1時間後）**：
  - 選別姿勢＋状況報告型
  - 例：「【業務連絡】申し込み殺到中」

- **4通目（夕方/夜）**：
  - ストーリー＋共感型
  - 例：「貧乏すぎて発泡スチロールを冷蔵庫に。」

**Day2・3の開封率維持戦略：**
- **Day2朝**：感情喚起＋価値強調型
  - 例：「何もやらずに金持ちになる。」

- **Day2昼**：限定性＋問いかけ型
  - 例：「この機会、見逃していいの？」

- **Day2夜**：社会的証明＋進捗報告型
  - 例：「もう終わりか？」

- **Day3朝**：締切予告＋最終チャンス型
  - 例：「今日の24時で終了」

- **Day3夜**：最終告知＋決断促進型
  - 例：「【24時で完全終了】最後のメッセージ」

**分岐後即セールス特有の予告テクニック：**
- **選別予告**：「審査を通過した方だけに明日詳細をお送りします」
- **残り枠予告**：「残り枠わずか、明日には締め切る可能性があります」
- **価格上昇予告**：「明日からは正規価格に戻ります」
- **締切カウントダウン**：「残り時間：あと23時間で完全終了」

**重要ポイント：**
- 分岐後は既にある程度の信頼関係が構築されている前提
- 強いシナジー効果のためにタイトルと本文の一貫性を維持
- 締切の信頼性を保つ（延長しすぎない）
- 選別姿勢を示しつつも、敷居の高さは適切に調整

### 6.3 日刊メルマガの継続率を高める予告

毎日または高頻度で配信する日刊メルマガでは、継続的なエンゲージメントと長期的な関係構築が特に重要です。効果的な予告テクニックを用いることで、開封率維持と関係強化を図ることができます。

**日刊メルマガの独自課題：**
- メール疲れによる開封率低下リスク
- 継続的な価値提供の必要性
- 長期的な関係構築とファン化
- 定期的なセールス機会の創出

**日刊メルマガ向けタイトル最適化：**
- 一貫したシリーズ感と日々の変化のバランス
- 強いタイトルと標準タイトルの戦略的配分
- 「今日の」「本日の」などの時間的即時性を示す表現
- 例：「【本日の教え】成功者の99%が実践する朝習慣」

**継続率向上のための予告戦略：**
- **週間テーマ予告**：
  - 週単位でのテーマ設定と予告
  - 例：「来週は\"資産形成の5原則\"について毎日解説します」

- **特別企画予告**：
  - 定期的な特別コンテンツの予告
  - 例：「金曜日は特別ゲストインタビュー回！業界の重鎮○○氏が登場」

- **シリーズ予告**：
  - 連続した価値あるコンテンツのシリーズ化と予告
  - 例：「明日から3日間は\"初心者が3ヶ月で達成した成功事例\"を連続公開」

- **バラエティ予告**：
  - コンテンツの多様性を示す予告
  - 例：「明日はいつもと少し違う\"裏側公開\"回です」

**日刊メルマガにおける追伸(PS)活用：**
- 本文内容と異なるタイプの予告を追伸に配置
- 本文が感情的なら機能的内容を、機能的なら感情的内容を予告
- 読者との対話感を演出する質問や呼びかけ
- 過去コンテンツへの言及やリマインダー

**長期的エンゲージメントの維持：**
- 周期的な価値の山場（クライマックス）設計
- 季節・イベントに合わせた特別コンテンツの予告
- 読者の進化・成長に合わせた段階的コンテンツ設計
- コミュニティ参加や相互交流の機会創出

## 第7章：チェックリストと実例集

### 7.1 タイトル診断チェックリスト

効果的なメールタイトルを作成・診断するためのチェックリストです。これを活用することで、開封率を高めるタイトル作成の質を向上させることができます。

**基本要素チェック：**
- [ ] 長さは適切か（超短、標準、長めのいずれかで意図的に設計）
- [ ] ターゲット層に適した言葉遣いや表現を使用しているか
- [ ] メールの内容と一致しているか（クリックベイトになっていないか）
- [ ] 差別化されており、他のメールと区別できるか
- [ ] 読みやすく、理解しやすい表現になっているか

**心理的要素チェック：**
- [ ] 何らかの感情を喚起する要素があるか
- [ ] 好奇心や興味を刺激する要素があるか
- [ ] 明確な価値やベネフィットが示唆されているか
- [ ] 緊急性や希少性の要素が適切に含まれているか
- [ ] 読者のニーズや課題に関連しているか

**テクニカル要素チェック：**
- [ ] 5大暗黒技のいずれかを活用しているか
  - [ ] 数字を入れる
  - [ ] 答えを隠す
  - [ ] 違和感を演出する
  - [ ] 反社会性を示唆する
  - [ ] ベネフィットを強調する
- [ ] スパムフィルターに引っかかる可能性のある表現がないか
- [ ] 全て大文字や過剰な記号など、不自然な要素がないか
- [ ] モバイル表示で切れずに表示されるか

**最終チェック：**
- [ ] このタイトルを見て、自分が開封したいと思うか
- [ ] 前回の成功タイトルからの学びを活かしているか
- [ ] A/Bテストに適した設計になっているか
- [ ] メールの目的やゴールに合致しているか
- [ ] ブランドや一貫したメッセージングに沿っているか

### 7.2 予告システム構築チェックリスト

効果的な予告システムを構築・診断するためのチェックリストです。これを活用することで、読者の期待感を高め、反応率を向上させることができます。

**予告設計チェック：**
- [ ] 明確な予告対象（何を予告するのか）
- [ ] 具体的な日時や条件（いつ、どのような条件で提供されるのか）
- [ ] 価値の明示（なぜ待つ価値があるのか）
- [ ] 獲得方法の明確化（どうすれば入手できるのか）
- [ ] 適切な緊急性や希少性の要素

**予告配置チェック：**
- [ ] 末尾予告の効果的な活用
- [ ] 冒頭での予告の予告の検討
- [ ] 追伸(PS)での予告活用
- [ ] 複数予告の適切な配置と連携
- [ ] 予告同士の相互強化と整合性

**シーケンス設計チェック：**
- [ ] メールシーケンス全体での予告の流れと一貫性
- [ ] 段階的な期待感の構築
- [ ] 前回予告の言及と確実な実行
- [ ] 予告と実際の提供内容のバランス
- [ ] クライマックスに向けた感情的盛り上がり

**実装パターン別チェック：**
- 高額商品販売：
  - [ ] 信頼構築のための段階的予告
  - [ ] 価値の積み上げ予告
  - [ ] リスク軽減のための予告

- 分岐後即セールス：
  - [ ] 選別姿勢を示す予告
  - [ ] 限定性・緊急性の強調
  - [ ] 締切の明確化

- 日刊メルマガ：
  - [ ] 継続的価値を示す予告
  - [ ] バラエティ豊かな内容予告
  - [ ] 長期的関与を促す予告

### 7.3 成功事例と改善事例

実際の成功事例と改善事例を分析することで、タイトル最適化と予告テクニックの実践的な活用方法を学ぶことができます。

**成功事例1：開封率120%アップのタイトル変更**

改善前：「効果的なメール戦略について」
改善後：「は？こんな短いメールタイトルで開封率が倍に？」

成功要因：
- 超短タイトルから始まる意外性
- 疑問形式による好奇心刺激
- 具体的な効果（開封率が倍）の示唆
- 自己言及的な内容による実験的要素

**成功事例2：継続率向上のための予告チェーン**

実装内容：7日間連続で「成功の7つの鍵」シリーズを展開
- Day1：「第1の鍵：〇〇」＋「明日は第2の鍵を公開」
- Day2-6：前回の振り返り＋当日の鍵＋次回予告
- Day7：全体のまとめ＋特別ボーナス予告

成功要因：
- 明確なシリーズ構造による継続的期待感
- 各回の独立した価値＋全体を通しての価値
- 最終回への特別ボーナス予告による完走インセンティブ
- 前回内容の簡潔な振り返りによる連続性強化

**改善事例1：セールスメールの開封率向上**

改善前：「最新プログラムのご案内」
改善後：「【残り3席】あなたは選ばれる？成功者限定プログラム」

改善ポイント：
- 希少性（残り3席）の明示
- 選別姿勢による価値感の向上
- 疑問形式による関与促進
- セールス意図を直接的に表現しない工夫

**改善事例2：予告による反応率向上**

改善前：予告なしで突然のセールスメール
改善後：3日間の段階的予告＋セールス

改善実装：
- Day1：価値提供＋「2日後に特別なお知らせ」予告
- Day2：さらなる価値提供＋「明日、限定メンバー募集」予告
- Day3：セールスメール＋「24時間限定」の緊急性

改善結果：
- 開封率：初期比40%増
- クリック率：初期比68%増
- 成約率：初期比125%増

これらの事例から、タイトル最適化と予告テクニックの効果的な組み合わせが、開封率、反応率、成約率の向上に大きく貢献することがわかります。自身のメールマーケティングに応用することで、同様の改善効果が期待できるでしょう。
```

=== 読者疑問先回りガイド.txt ===
# 読者疑問先回りガイド

## 基本原則：1行1行に対する突っ込みを防ぐ

読者は批判的に文章を読みます。1行読むごとに「本当か？」「なぜ？」「根拠は？」と疑問を持ちます。
その疑問を先回りして潰すことで、読者を完全に引き込む文章になります。

## よくある読者の突っ込みパターンと対処法

### 1. 数字・データへの突っ込み
**パターン：**
「87%が失敗している」
→読者：「その数字の根拠は？」「適当に言ってない？」

**対処法：**
```
87%が失敗している。これは○○協会が2023年に実施した調査結果です。
または
87%が失敗している。私が直接関わった312社のうち、271社が同じ過ちを犯していました。
```

### 2. 断定への突っ込み
**パターン：**
「これが唯一の方法です」
→読者：「他にも方法あるでしょ？」「言い過ぎじゃない？」

**対処法：**
```
これが唯一の方法です。もちろん他の方法も試しました。でも結果が出たのはこれだけでした。
または
これが唯一の方法です。なぜなら、○○という条件下では、他の選択肢は全て○○だからです。
```

### 3. 極端な表現への突っ込み
**パターン：**
「全員が失敗します」
→読者：「全員は言い過ぎ」「例外もあるでしょ」

**対処法：**
```
全員が失敗します。正確には99.2%ですが、残り0.8%は○○という特殊な条件下だけです。
または
全員が失敗します。少なくとも私が見てきた○○人は例外なくそうでした。
```

### 4. 論理の飛躍への突っ込み
**パターン：**
「Aだから、Cになる」
→読者：「Bが抜けてない？」「論理が飛んでる」

**対処法：**
```
Aだから、Cになる。その間にはBという過程がありますが、実はこのBこそが○○なのです。
```

## 疑問即解消の4つの鉄則

### 鉄則1：数字の後には必ず根拠
```
NG: 月商1000万円を達成しました。
OK: 月商1000万円を達成しました。証拠のスクリーンショットがこちらです。
```

### 鉄則2：断定の後には必ず理由
```
NG: これは間違いです。
OK: これは間違いです。なぜなら、○○という前提が崩れているからです。
```

### 鉄則3：一般論の後には必ず例外処理
```
NG: みんな失敗しています。
OK: みんな失敗しています。もちろん例外もありますが、それは○○という特殊ケースだけです。
```

### 鉄則4：抽象的表現の後には必ず具体例
```
NG: 素晴らしい結果が出ました。
OK: 素晴らしい結果が出ました。具体的には、売上が3.7倍、利益率が42%向上しました。
```

## 段階的チェックシステム

### 第1層チェック：表面的な疑問
- この文章、根拠あるの？
- 本当にそうなの？
- 誰が言ってるの？

### 第2層チェック：論理的な疑問
- なぜそうなるの？
- 他の可能性は？
- 前提条件は？

### 第3層チェック：感情的な反発
- でも私の場合は違う
- それは理想論では？
- 実際にできるの？

## 先回りフレーズ集

### 数字提示時
- 「これは○○の調査結果ですが」
- 「実際に計測した結果」
- 「○○社のデータによると」

### 断定時
- 「なぜこう言い切れるかというと」
- 「○○という理由から」
- 「実は○○だからです」

### 極論提示時
- 「極端に聞こえるかもしれませんが」
- 「信じられないかもしれませんが、事実です」
- 「例外はありますが、○○の場合だけです」

### 反論予測時
- 「『でも○○では？』と思うかもしれません」
- 「確かに○○という意見もあります。しかし」
- 「ここで疑問に思う人もいるでしょう」

## 実践的な書き方の流れ

1. **主張を書く**
   「コンテンツの質は関係ありません」

2. **読者の疑問を予測**
   → 「え？質は大事でしょ？」

3. **即座に先回り**
   「もちろん最低限の質は必要です。でも売上との相関は驚くほど低いのです」

4. **さらなる疑問を予測**
   → 「根拠は？」

5. **データで補強**
   「実際、月商1000万超えの人の72%は、商品を3日で作っています」

## チェックリスト

□ 数字を出したら根拠を示したか
□ 断定したら理由を説明したか
□ 極論を言ったら例外処理したか
□ 抽象表現の後に具体例を入れたか
□ 読者の「でも」を先回りしたか
□ 論理の飛躍がないか確認したか
□ 感情的反発への配慮があるか

このガイドを使えば、読者が1行たりとも突っ込む隙のない、完璧な説得力を持つコラムが作成できます。

=== 論理的整合性チェックガイド.txt ===
# 論理的整合性チェックガイド

## 数字設定の整合性ルール

### 冒頭で設定した基準の維持
冒頭で「月商300万円の壁を超えられない」と設定した場合：

**OK例**
- 事例：「月商100万円で停滞していた人」
- 事例：「月商200万円から伸び悩んでいた人」
- 事例：「月商280万円で頭打ちになった人」

**NG例**
- 事例：「月商500万円で停滞していた人」（基準を上回っている）
- 事例：「月商400万円で悩んでいた人」（基準を上回っている）

### 例外的に基準を上回る場合の処理方法

**1. 明確な理由提示パターン**
```
「月商300万円の壁を超えられない人が87%」と設定後に、
「月商500万円で停滞」の事例を使う場合：

「一度は300万を超えたものの、500万円で完全に頭打ち」
「300万円を超えてからも、次の壁で行き詰まった」
```

**2. 段階的成長の説明パターン**
```
「彼は300万円の壁は越えたものの、その後の500万円の壁で2年間停滞していました」
```

### 業界・カテゴリ別基準の設定

**高額商品系**
- 基準：「月商1000万円の壁」
- 事例：300万円〜800万円で停滞

**低価格商品系**
- 基準：「月商100万円の壁」
- 事例：30万円〜80万円で停滞

**中価格商品系**
- 基準：「月商300万円の壁」
- 事例：50万円〜200万円で停滞

## 整合性チェックポイント

### 冒頭設定チェック
□ 冒頭で設定した数字・条件を明確に記録
□ 対象読者の現状レベルを把握
□ 提示する壁・問題のレベルを確定

### 事例作成時チェック
□ 事例の数字が冒頭設定を下回っているか
□ 上回る場合は明確な理由があるか
□ 読者が違和感を持たない流れになっているか

### 全体通読チェック
□ 冒頭から結論まで数字の矛盾がないか
□ 読者視点で「おかしい」と思う箇所がないか
□ ストーリーの流れが自然で説得力があるか

## よくある整合性エラーパターン

### パターン1：壁設定の矛盾
```
NG: 「月商100万円の壁を越えられない」
    → 事例「300万円で停滞」

OK: 「月商100万円の壁を越えられない」
    → 事例「80万円で停滞」
```

### パターン2：成功レベルの矛盾
```
NG: 「初心者が稼げない」
    → 事例「年収1000万円の人が悩んでいた」

OK: 「初心者が稼げない」
    → 事例「副業で月10万円も稼げなかった人」
```

### パターン3：時系列の矛盾
```
NG: 「今まで結果が出なかった」
    → 「実は以前から月商500万円」

OK: 「今まで結果が出なかった」
    → 「月商30万円から伸び悩んでいた」
```

## 修正方法

### 事例の数字調整
- 冒頭設定以下の数字に変更
- 複数事例がある場合は段階的に配置

### 理由説明の追加
- なぜその数字になったかの経緯を説明
- 一時的成功からの転落パターンで説明

### 設定の見直し
- 冒頭の基準設定自体を調整
- より適切なレベルに設定変更

このガイドに従うことで、読者が「あれ？おかしい」と感じる論理的矛盾を防ぎ、説得力のあるコラムが作成できます。"}