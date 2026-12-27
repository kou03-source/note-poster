#!/usr/bin/env node
/**
 * note-poster ライセンス管理（Ed25519 署名ライセンス）
 *
 * アクティベーションキー（トークン）の形式:
 *   NK1.<base64url(payload)>.<base64url(ed25519_signature)>
 *   署名対象: "NK1.<base64url(payload)>" の ASCII バイト列
 *   payload: {"v":1,"id":"KOTA","exp":"2027-12-31","skills":["note-draft","nanobanana2"],"iat":"2026-12-28","sn":"AB12CD"}
 *
 * 公開鍵は license-public.key（リポジトリ同梱）。署名鍵はリポジトリに含まれない。
 *
 * 使い方:
 *   node scripts/license.js status            … 認証状態を表示
 *   node scripts/license.js activate <TOKEN>  … トークンを登録
 *   node scripts/license.js deactivate        … 登録を削除
 *   node scripts/license.js check [skill]     … 検証のみ（exit 0=OK / 1=NG）
 */
import { readFileSync, writeFileSync, existsSync, rmSync } from 'fs';
import { createPublicKey, verify as cryptoVerify } from 'crypto';
import { dirname, resolve } from 'path';
import { homedir } from 'os';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SPKI_PREFIX = Buffer.from('302a300506032b6570032100', 'hex'); // Ed25519 SPKI ヘッダ

export function publicKeyPath() {
  return process.env.NOTE_POSTER_PUBLIC_KEY || resolve(__dirname, '..', 'license-public.key');
}
export function licenseFilePath() {
  return process.env.NOTE_POSTER_LICENSE_FILE || resolve(homedir(), '.note-poster-license.json');
}
export function today() {
  return new Date().toISOString().slice(0, 10);
}

/** 未認証時の購入案内（purchase.json で設定） */
export function purchaseInfo() {
  const path = process.env.NOTE_POSTER_PURCHASE_INFO || resolve(__dirname, '..', 'purchase.json');
  try {
    const j = JSON.parse(readFileSync(path, 'utf-8'));
    if (j && j.url) {
      // スパム対策で [at] / (at) 表記になっている連絡先を @ に復元して表示する
      const url = String(j.url).replace(/\s*[\[\(]\s*at\s*[\]\)]\s*/gi, '@').trim();
      return { label: j.label || 'キーの購入はこちら（メールで連絡）', url };
    }
  } catch {}
  return { label: 'アクティベーションキーの購入はこちら', url: '' };
}

function withPurchaseHint(message, code) {
  const lines = [message];
  if (['NOT_ACTIVATED', 'EXPIRED', 'BAD_FORMAT', 'BAD_SIGNATURE'].includes(code)) {
    const p = purchaseInfo();
    lines.push(`このツールを使うにはキーの購入が必要です。${p.label}: ${p.url}`);
    lines.push('キーを受け取ったら: npm run activate -- "<KEY>"');
  }
  return lines.join('\n');
}

function b64urlDecode(s) {
  return Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
}

function loadPublicKey() {
  const path = publicKeyPath();
  if (!existsSync(path)) throw new Error(`公開鍵が見つかりません: ${path}`);
  const raw = Buffer.from(readFileSync(path, 'utf-8').trim(), 'base64');
  if (raw.length !== 32) throw new Error('公開鍵の形式が不正です（32バイト必要）');
  return createPublicKey({ key: Buffer.concat([SPKI_PREFIX, raw]), format: 'der', type: 'spki' });
}

/** トークンを検証して { ok, code, message, payload } を返す */
export function verifyToken(token) {
  // コピー時に混入する改行・空白・ゼロ幅文字を無視する
  const t = String(token || '').replace(/[\s\u200b-\u200d\ufeff]+/g, '');
  const parts = t.split('.');
  if (parts.length !== 3 || parts[0] !== 'NK1') {
    return { ok: false, code: 'BAD_FORMAT', message: 'アクティベーションキーの形式が不正です（NK1.… で始まる必要があります）。' };
  }
  let payload, sig;
  try {
    payload = JSON.parse(b64urlDecode(parts[1]).toString('utf-8'));
    sig = b64urlDecode(parts[2]);
  } catch {
    return { ok: false, code: 'BAD_FORMAT', message: 'アクティベーションキーを解読できません。' };
  }
  if (sig.length !== 64) {
    return { ok: false, code: 'BAD_SIGNATURE', message: 'アクティベーションキーの署名が不正です。' };
  }
  let valid = false;
  try {
    valid = cryptoVerify(null, Buffer.from(`${parts[0]}.${parts[1]}`, 'ascii'), loadPublicKey(), sig);
  } catch (e) {
    return { ok: false, code: 'VERIFY_ERROR', message: `署名の検証に失敗しました: ${e.message}` };
  }
  if (!valid) {
    return { ok: false, code: 'BAD_SIGNATURE', message: 'アクティベーションキーの署名が正しくありません（改ざんまたは偽造）。' };
  }
  return { ok: true, code: 'OK', payload };
}

export function loadActivatedToken() {
  const path = licenseFilePath();
  if (!existsSync(path)) return null;
  try {
    const j = JSON.parse(readFileSync(path, 'utf-8'));
    return j && j.token ? String(j.token).trim() : null;
  } catch {
    return null;
  }
}

/** 認証状態: { ok, code, message, payload } */
export function check(skill) {
  const token = loadActivatedToken();
  if (!token) {
    return { ok: false, code: 'NOT_ACTIVATED', message: withPurchaseHint('未アクティベーションです。アクティベーションキーが見つかりません。', 'NOT_ACTIVATED') };
  }
  const r = verifyToken(token);
  if (!r.ok) return { ...r, message: withPurchaseHint(r.message, r.code) };
  const p = r.payload;
  if (!p.exp || p.exp < today()) {
    return { ok: false, code: 'EXPIRED', message: withPurchaseHint(`アクティベーションキーの有効期限が切れています（${p.exp || '不明'}）。更新が必要です。`, 'EXPIRED') };
  }
  if (skill && Array.isArray(p.skills) && p.skills.length && !p.skills.includes(skill)) {
    return { ok: false, code: 'SKILL_NOT_ALLOWED', message: `このキーでは「${skill}」は利用できません（対象: ${p.skills.join(', ')}）。` };
  }
  return {
    ok: true,
    code: 'OK',
    message: `認証済み: ${p.id}（有効期限 ${p.exp} / 対象: ${(p.skills || []).join(', ') || 'すべて'}）`,
    payload: p,
  };
}

// ===== CLI =====
function isMain() {
  return process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
}

if (isMain()) {
  const [cmd = 'status', arg] = process.argv.slice(2);

  if (cmd === 'status' || cmd === 'check') {
    const r = check(cmd === 'check' ? arg : undefined);
    console.log(r.message);
    process.exit(r.ok ? 0 : 1);
  }

  if (cmd === 'activate') {
    if (!arg) {
      console.error('使い方: npm run activate -- <KEY>');
      process.exit(1);
    }
    const r = verifyToken(arg);
    if (!r.ok) {
      console.error(`✗ ${r.message}`);
      process.exit(1);
    }
    const p = r.payload;
    if (!p.exp || p.exp < today()) {
      console.error(`✗ このキーの有効期限は切れています（${p.exp}）。`);
      process.exit(1);
    }
    writeFileSync(
      licenseFilePath(),
      JSON.stringify({ token: arg.replace(/[\s\u200b-\u200d\ufeff]+/g, ''), id: p.id, expiry: p.exp, activatedAt: new Date().toISOString() }, null, 2),
      'utf-8'
    );
    console.log(`✓ アクティベーション完了: ${p.id}（有効期限 ${p.exp} / 対象: ${(p.skills || []).join(', ') || 'すべて'}）`);
    console.log(`  保存先: ${licenseFilePath()}`);
    process.exit(0);
  }

  if (cmd === 'deactivate') {
    const path = licenseFilePath();
    if (existsSync(path)) rmSync(path);
    console.log('✓ アクティベーションを解除しました。');
    process.exit(0);
  }

  console.error('使い方: node scripts/license.js <status|activate <KEY>|deactivate|check [skill]>');
  process.exit(1);
}
