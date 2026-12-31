#!/usr/bin/env python3
"""
Regenerate the modern image variants (WebP + AVIF) for every JPEG under assets/.

For each source JPEG the script writes three width variants (480 / 800 / 1200
CSS px) in WebP and AVIF. The original JPEG is kept untouched and is what the
<img> element points at, so browsers without WebP/AVIF support still work.

This is an asset step, not part of the runtime build: the generated files are
committed to the repository. Run it only when the source images change.

Requires Pillow with WebP and AVIF support:

    pip install "pillow[avif]"

Usage:
    python scripts/optimize-images.py            # convert everything
    python scripts/optimize-images.py --check    # report sizes only
"""

import os
import sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Uniform width ladder so every image shares the same `srcset` descriptors.
WIDTHS = (480, 800, 1200)
WEBP_QUALITY = 82
WEBP_METHOD = 6
AVIF_QUALITY = 58
AVIF_SPEED = 6


def find_jpegs():
    found = []
    for base, _dirs, files in os.walk(os.path.join(ROOT, "assets")):
        for name in sorted(files):
            if name.lower().endswith((".jpg", ".jpeg")):
                found.append(os.path.join(base, name))
    return sorted(found)


def convert(src, check_only):
    stem = os.path.splitext(src)[0]
    rel = os.path.relpath(src, ROOT)
    with Image.open(src) as im:
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGB")
        original = os.path.getsize(src)
        total = 0
        print(f"{rel}  (jpg {original / 1024:.1f} KB)")
        for width in WIDTHS:
            if width >= im.width:
                continue
            scaled = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
            for ext, fmt, kwargs in (
                ("avif", "AVIF", {"quality": AVIF_QUALITY, "speed": AVIF_SPEED}),
                ("webp", "WEBP", {"quality": WEBP_QUALITY, "method": WEBP_METHOD}),
            ):
                dst = f"{stem}-{width}.{ext}"
                if not check_only:
                    scaled.save(dst, fmt, **kwargs)
                size = os.path.getsize(dst) if os.path.exists(dst) else 0
                total += size
                print(f"    {os.path.relpath(dst, ROOT).replace(os.sep, '/'):<46} {size / 1024:7.1f} KB")
        print()


def main():
    check_only = "--check" in sys.argv
    for src in find_jpegs():
        convert(src, check_only)


if __name__ == "__main__":
    main()
