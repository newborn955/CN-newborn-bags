#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
味你而来 · 图片瘦身脚本
------------------------------------------------------------
把 images/ 里的大尺寸 PNG 菜谱图压缩成 WebP 多档尺寸，并生成
js/img-manifest.js 供前端做 srcset 选图 + 宽高占位（防抖动）。

· 不改动任何原图，只新增文件
· 幂等：已存在的 webp 会跳过（加 --force 可强制重生成）
· 用法：
    python tools/optimize-images.py
    python tools/optimize-images.py --force
    python tools/optimize-images.py --quality 80 --widths 480,960
"""

import argparse
import json
import os
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("需要 Pillow：pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "images"
OUT_DIR = SRC_DIR / "webp"
MANIFEST = ROOT / "js" / "img-manifest.js"

# 图标、logo、占位图不参与压缩（它们本来就小，或者不是照片）
SKIP = {"icon-192.png", "icon-512.png", "maskable-icon-192.png", "placeholder.png", "hero-1920.png"}

DEFAULT_WIDTHS = [480, 960]


def human(n):
    return f"{n / 1024 / 1024:.1f} MB" if n >= 1024 * 1024 else f"{n / 1024:.0f} KB"


def convert(path: Path, widths, quality, force):
    """生成若干宽度的 webp，返回 (meta, saved_bytes, written_files)"""
    name = path.stem
    with Image.open(path) as im:
        im.load()
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
        sw, sh = im.size
        # 只生成不超过原图宽度的档位；原图比最大档位大不了多少时不再单独存一份原尺寸
        targets = sorted({min(w, sw) for w in widths})
        if sw > max(targets) * 1.15:
            targets.append(sw)

        variants = []
        saved = 0
        written = 0
        for w in targets:
            out = OUT_DIR / f"{name}-{w}.webp"
            variants.append({"w": w, "f": f"images/webp/{out.name}"})
            if out.exists() and not force:
                continue
            h = round(sh * w / sw)
            resized = im if w == sw else im.resize((w, h), Image.LANCZOS)
            resized.save(out, "WEBP", quality=quality, method=6)
            written += 1
            saved += path.stat().st_size - out.stat().st_size

        # 清掉上一次跑留下的多余档位（例如 1024 与 960 重复的情况）
        keep = {Path(v["f"]).name for v in variants}
        for stale in OUT_DIR.glob(f"{name}-*.webp"):
            if stale.name not in keep:
                try:
                    stale.unlink()
                except OSError:
                    pass

        meta = {"w": sw, "h": sh, "v": variants}
        return meta, saved, written


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--quality", type=int, default=82, help="WebP 质量，默认 82")
    ap.add_argument("--widths", default=",".join(map(str, DEFAULT_WIDTHS)),
                    help="要生成的宽度，逗号分隔，默认 480,960")
    ap.add_argument("--force", action="store_true", help="已存在也重新生成")
    args = ap.parse_args()

    widths = [int(x) for x in args.widths.split(",") if x.strip()]
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    files = sorted(p for p in SRC_DIR.glob("*.png") if p.name not in SKIP)
    if not files:
        sys.exit("images/ 下没找到可处理的 PNG")

    manifest = {}
    before = after = 0
    total_written = 0

    for i, p in enumerate(files, 1):
        try:
            meta, saved, written = convert(p, widths, args.quality, args.force)
        except Exception as e:  # 坏图不应该中断整批
            print(f"[skip] {p.name}: {e}")
            continue

        manifest[p.stem] = meta
        orig = p.stat().st_size
        best = min((OUT_DIR / Path(v["f"]).name).stat().st_size for v in meta["v"])
        before += orig
        after += best
        total_written += written

        if i % 20 == 0 or i == len(files):
            print(f"  进度 {i}/{len(files)} …")

    # 写出前端清单（保留 3 位小数无用字段，直接紧凑输出）
    body = ",\n".join(
        f'  "{k}": {{"w":{v["w"]},"h":{v["h"]},"v":[' +
        ",".join(f'{{"w":{x["w"]},"f":"{x["f"]}"}}' for x in v["v"]) + "]}"
        for k, v in manifest.items()
    )
    MANIFEST.write_text(
        "/* 由 tools/optimize-images.py 自动生成，请勿手改 */\n"
        "window.IMG_META = {\n" + body + "\n};\n",
        encoding="utf-8",
    )

    total_src = sum(p.stat().st_size for p in SRC_DIR.glob("*.png"))
    total_webp = sum(p.stat().st_size for p in OUT_DIR.glob("*.webp"))
    print()
    print(f"处理图片      : {len(manifest)} 张")
    print(f"新生成文件    : {total_written} 个（images/webp/）")
    print(f"大图对比      : 原图 {human(before)} → 最省一档合计 {human(after)}"
          f"（-{100 - after / before * 100:.0f}%）")
    print(f"目录总占用    : images/*.png {human(total_src)}（保留） + images/webp {human(total_webp)}")
    print(f"清单已写入    : {MANIFEST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
