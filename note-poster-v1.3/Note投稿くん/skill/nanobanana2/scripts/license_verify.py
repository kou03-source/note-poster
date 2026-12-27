#!/usr/bin/env python3
"""
Ed25519 署名ライセンスの検証（外部ライブラリ不要・純Python実装）

アクティベーションキー:
  NK1.<base64url(payload)>.<base64url(signature)>
  署名対象: "NK1.<base64url(payload)>" の ASCII バイト列
"""

import base64
import hashlib
import json
import os
import sys
from datetime import date
from pathlib import Path

# ---------- Ed25519 (RFC 8032) 検証 ----------
_p = 2**255 - 19
_d = (-121665 * pow(121666, _p - 2, _p)) % _p
_I = pow(2, (_p - 1) // 4, _p)
_L = 2**252 + 27742317777372353535851937790883648493


def _xrecover(y):
    xx = (y * y - 1) * pow(_d * y * y + 1, _p - 2, _p) % _p
    x = pow(xx, (_p + 3) // 8, _p)
    if (x * x - xx) % _p != 0:
        x = (x * _I) % _p
    if x % 2 != 0:
        x = _p - x
    return x


_By = 4 * pow(5, _p - 2, _p) % _p
_Bx = _xrecover(_By)
_B = (_Bx % _p, _By % _p, 1, (_Bx * _By) % _p)


def _edwards_add(P, Q):
    x1, y1, z1, t1 = P
    x2, y2, z2, t2 = Q
    A = (y1 - x1) * (y2 - x2) % _p
    B = (y1 + x1) * (y2 + x2) % _p
    C = t1 * 2 * _d * t2 % _p
    D = z1 * 2 * z2 % _p
    E = (B - A) % _p
    F = (D - C) % _p
    G = (D + C) % _p
    H = (B + A) % _p
    return (E * F % _p, G * H % _p, F * G % _p, E * H % _p)


def _scalarmult(P, e):
    Q = (0, 1, 1, 0)
    while e > 0:
        if e & 1:
            Q = _edwards_add(Q, P)
        P = _edwards_add(P, P)
        e >>= 1
    return Q


def _decodepoint(s):
    y = int.from_bytes(s, "little") & ((1 << 255) - 1)
    sign = (s[31] >> 7) & 1
    x = _xrecover(y)
    if x & 1 != sign:
        x = _p - x
    return (x, y, 1, x * y % _p)


def _is_on_curve(P):
    x, y, z, t = P
    return (-x * x + y * y - z * z - _d * t * t) % _p == 0 and (x * y - z * t) % _p == 0


def _to_affine(P):
    x, y, z, _ = P
    zi = pow(z, _p - 2, _p)
    return (x * zi % _p, y * zi % _p)


def ed25519_verify(pub: bytes, msg: bytes, sig: bytes) -> bool:
    if len(pub) != 32 or len(sig) != 64:
        return False
    try:
        A = _decodepoint(pub)
        R = _decodepoint(sig[:32])
    except Exception:
        return False
    if not _is_on_curve(A) or not _is_on_curve(R):
        return False
    S = int.from_bytes(sig[32:], "little")
    if S >= _L:
        return False
    h = int.from_bytes(hashlib.sha512(sig[:32] + pub + msg).digest(), "little")
    lhs = _scalarmult(_B, S)
    rhs = _edwards_add(R, _scalarmult(A, h))
    return _to_affine(lhs) == _to_affine(rhs)


# ---------- トークン検証 ----------

def _b64url_decode(s: str) -> bytes:
    s = s.replace("-", "+").replace("_", "/")
    s += "=" * (-len(s) % 4)
    return base64.b64decode(s)


def _find_up(filename: str, start: Path, levels: int = 8):
    p = start
    for _ in range(levels):
        c = p / filename
        if c.exists():
            return c
        p = p.parent
    return None


def public_key_path() -> Path:
    env = os.environ.get("NOTE_POSTER_PUBLIC_KEY")
    if env:
        return Path(env)
    found = _find_up("license-public.key", Path(__file__).resolve().parent)
    if found:
        return found
    return Path(__file__).resolve().parent.parent.parent.parent / "license-public.key"


def purchase_info():
    """未認証時の購入案内（purchase.json で設定）"""
    env = os.environ.get("NOTE_POSTER_PURCHASE_INFO")
    path = Path(env) if env else _find_up("purchase.json", Path(__file__).resolve().parent)
    try:
        j = json.loads(Path(path).read_text(encoding="utf-8"))
        if j.get("url"):
            # スパム対策で [at] / (at) 表記になっている連絡先を @ に復元して表示する
            import re as _re
            url = _re.sub(r"\s*[\[\(]\s*at\s*[\]\)]\s*", "@", str(j["url"]), flags=_re.I).strip()
            return j.get("label") or "キーの購入はこちら（メールで連絡）", url
    except Exception:
        pass
    return "アクティベーションキーの購入はこちら", ""


def _print_ng(message: str, show_purchase: bool = True) -> None:
    print(f"[license] {message}", file=sys.stderr)
    if show_purchase:
        label, url = purchase_info()
        print(f"[license] このツールを使うにはキーの購入が必要です。{label}: {url}", file=sys.stderr)
        print('[license] キーを受け取ったら: npm run activate -- "<KEY>"', file=sys.stderr)


def license_file_path() -> Path:
    env = os.environ.get("NOTE_POSTER_LICENSE_FILE")
    if env:
        return Path(env)
    return Path.home() / ".note-poster-license.json"


def verify_token(token: str):
    """戻り値: (payload or None, error_message or None)"""
    import re
    t = re.sub(r"[\s\u200b-\u200d\ufeff]+", "", token or "")
    parts = t.split(".")
    if len(parts) != 3 or parts[0] != "NK1":
        return None, "アクティベーションキーの形式が不正です（NK1.… で始まる必要があります）。"
    try:
        payload = json.loads(_b64url_decode(parts[1]).decode("utf-8"))
        sig = _b64url_decode(parts[2])
    except Exception:
        return None, "アクティベーションキーを解読できません。"
    pk = public_key_path()
    if not pk.exists():
        return None, f"公開鍵が見つかりません: {pk}"
    try:
        pub = base64.b64decode(pk.read_text(encoding="utf-8").strip())
    except Exception:
        return None, "公開鍵の形式が不正です。"
    if not ed25519_verify(pub, f"{parts[0]}.{parts[1]}".encode("ascii"), sig):
        return None, "アクティベーションキーの署名が正しくありません（改ざんまたは偽造）。"
    return payload, None


def check_license(skill: str) -> None:
    """検証に失敗したらメッセージを出して終了（exit 2）。"""
    path = license_file_path()
    if not path.exists():
        _print_ng("未アクティベーションです。アクティベーションキーが見つかりません。")
        sys.exit(2)
    try:
        token = (json.loads(path.read_text(encoding="utf-8")).get("token") or "").strip()
    except Exception:
        _print_ng("ライセンスファイルを読み込めません。", show_purchase=False)
        sys.exit(2)
    payload, err = verify_token(token)
    if err:
        _print_ng(err)
        sys.exit(2)
    exp = payload.get("exp") or ""
    if exp < date.today().isoformat():
        _print_ng(f"アクティベーションキーの有効期限が切れています（{exp or '不明'}）。更新が必要です。")
        sys.exit(2)
    skills = payload.get("skills") or []
    if skills and skill not in skills:
        _print_ng(f"このキーでは「{skill}」は利用できません。", show_purchase=False)
        sys.exit(2)


if __name__ == "__main__":
    p = license_file_path()
    if not p.exists():
        print("未アクティベーションです。")
        sys.exit(1)
    tok = (json.loads(p.read_text(encoding="utf-8")).get("token") or "").strip()
    payload, err = verify_token(tok)
    if err:
        print(f"NG: {err}")
        sys.exit(1)
    print(f"認証済み: {payload.get('id')}（有効期限 {payload.get('exp')}）")
    sys.exit(0)
