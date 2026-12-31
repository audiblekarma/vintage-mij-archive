#!/usr/bin/env python3
"""
MIJ Vintage Guitar Hub — Batch Image Processing Pipeline (Phase 0)

Reads serial-blurred guitar photos from:
  /Volumes/HDD/guitar-raw-vault/02_serial_blurred/<guitar_id>/

Performs:
  1. Auto-orientation from EXIF (so portrait photos stay upright)
  2. Complete EXIF / metadata stripping (re-encodes clean pixel buffer)
  3. Aspect-ratio-preserving resize (default max width: 1600px, plus 600px thumb)
  4. Minimal adaptive-contrast editorial credit in the bottom-right corner
  5. Optimized WebP export to:
     /Volumes/HDD/cursor project/mij-guitar-hub/public/images/archive/<guitar_id>/

Requirements:
  pip install pillow

Usage:
  python3 scripts/process_images.py
  python3 scripts/process_images.py --watermark "VINTAGE MIJ ARCHIVE"
  python3 scripts/process_images.py --only fx-001,fx-002
  python3 scripts/process_images.py --dry-run
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path
from typing import Iterable

try:
    from PIL import Image, ImageDraw, ImageFont, ImageOps
except ImportError:
    print("Error: Pillow is not installed. Run: pip3 install pillow", file=sys.stderr)
    sys.exit(1)

DEFAULT_INPUT_DIR = Path("/Volumes/HDD/guitar-raw-vault/02_serial_blurred")
DEFAULT_OUTPUT_DIR = Path("/Volumes/HDD/cursor project/mij-guitar-hub/public/images/archive")
SUPPORTED_EXTS = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp", ".bmp"}


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    """Prefer light/regular Avenir Next or Helvetica Neue, then fall back gracefully."""
    candidates: list[tuple[str, int | None]] = [
        ("/System/Library/Fonts/Avenir Next.ttc", 7),  # Regular
        ("/System/Library/Fonts/Avenir Next.ttc", 10),  # Ultra Light
        ("/System/Library/Fonts/HelveticaNeue.ttc", 7),  # Light
        ("/System/Library/Fonts/HelveticaNeue.ttc", 0),  # Regular
        ("/System/Library/Fonts/Avenir.ttc", 11),  # Roman
        ("/System/Library/Fonts/Supplemental/Arial.ttf", None),
        ("/Library/Fonts/Arial.ttf", None),
        ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", None),
    ]
    for font_path, index in candidates:
        if not Path(font_path).exists():
            continue
        try:
            if index is None:
                return ImageFont.truetype(font_path, size=size)
            return ImageFont.truetype(font_path, size=size, index=index)
        except OSError:
            continue
    return ImageFont.load_default()


def resize_max_width(img: Image.Image, max_width: int) -> Image.Image:
    """Downscale image to max_width while preserving aspect ratio (never upscale)."""
    w, h = img.size
    if w <= max_width:
        return img
    new_h = max(1, round(h * (max_width / w)))
    return img.resize((max_width, new_h), Image.Resampling.LANCZOS)


# Gear listings whose lead photo is a front/back collage. Thumbs use the front half only.
GEAR_FRONT_HALF_THUMB_IDS = {
    "gear-014",
    "gear-015",
    "gear-016",
    "gear-018",
    "gear-019",
    "gear-026",
    "gear-027",
    "gear-028",
    "gear-029",
    "gear-030",
}


def make_square_lead_thumb(img: Image.Image, size: int = 600, pad: int = 36) -> Image.Image:
    """Fit one front photo onto a square white canvas for effector and gear archive cards."""
    canvas = Image.new("RGB", (size, size), (255, 255, 255))
    inner = max(1, size - pad * 2)
    fitted = ImageOps.contain(img, (inner, inner), Image.Resampling.LANCZOS)
    x = (size - fitted.size[0]) // 2
    y = (size - fitted.size[1]) // 2
    canvas.paste(fitted, (x, y))
    return canvas


def crop_left_front_panel(img: Image.Image) -> Image.Image:
    """Keep the front half of a side-by-side front/back listing collage."""
    width, height = img.size
    split = max(1, width // 2 - max(2, width // 80))
    return img.crop((0, 0, split, height))


def _tracked_text_size(
    draw: ImageDraw.ImageDraw,
    text: str,
    font: ImageFont.ImageFont,
    tracking: int,
) -> tuple[int, int, int]:
    """Return tracked text width, height, and top bearing."""
    if not text:
        return (0, 0, 0)

    width = 0
    top = 0
    bottom = 0
    for index, char in enumerate(text):
        bbox = draw.textbbox((0, 0), char, font=font)
        width += bbox[2] - bbox[0]
        if index < len(text) - 1:
            width += tracking
        top = min(top, bbox[1]) if index else bbox[1]
        bottom = max(bottom, bbox[3])
    return (width, max(1, bottom - top), top)


def _draw_tracked_text(
    draw: ImageDraw.ImageDraw,
    xy: tuple[int, int],
    text: str,
    font: ImageFont.ImageFont,
    fill: tuple[int, int, int, int],
    tracking: int,
) -> None:
    x, y = xy
    for index, char in enumerate(text):
        draw.text((x, y), char, font=font, fill=fill)
        bbox = draw.textbbox((0, 0), char, font=font)
        x += bbox[2] - bbox[0]
        if index < len(text) - 1:
            x += tracking


def _region_luminance(img: Image.Image, box: tuple[int, int, int, int]) -> float:
    """Return average relative luminance (0-255) for a crop of the source image."""
    sample = img.crop(box).convert("RGB")
    pixels = list(sample.getdata())
    if not pixels:
        return 255.0
    total = 0.0
    for red, green, blue in pixels:
        total += 0.2126 * red + 0.7152 * green + 0.0722 * blue
    return total / len(pixels)


def _draw_string_mark(
    draw: ImageDraw.ImageDraw,
    x: int,
    baseline_y: int,
    mark_h: int,
    fill: tuple[int, int, int, int],
) -> int:
    """Draw three thin staggered vertical lines and return the mark width."""
    heights = (
        max(5, round(mark_h * 0.72)),
        mark_h,
        max(6, round(mark_h * 0.86)),
    )
    gap = 2
    for index, line_h in enumerate(heights):
        line_x = x + index * (1 + gap)
        top = baseline_y - line_h
        draw.line((line_x, top, line_x, baseline_y), fill=fill, width=1)
    return 1 + (len(heights) - 1) * (1 + gap)


def apply_watermark(
    img: Image.Image,
    text: str,
    folder_id: str = "",
    opacity: int = 115,
) -> Image.Image:
    """Overlay a minimal bottom-right editorial credit with adaptive contrast."""
    del folder_id, opacity  # Credit is text-only; kept for call-site compatibility.
    label = text.strip().upper()
    if not label:
        return img

    base = img.convert("RGBA")
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    w, h = base.size
    min_size = max(8, round(w * 0.012))
    max_size = max(min_size, round(w * 0.015))
    font_size = min(max(round(w * 0.0135), min_size), max_size)
    font = load_font(font_size)
    tracking = max(2, round(font_size * 0.28))

    text_w, text_h, text_top = _tracked_text_size(draw, label, font, tracking)
    mark_h = max(text_h, round(font_size * 1.15))
    mark_w = 7
    gap = max(8, round(font_size * 0.95))
    credit_w = mark_w + gap + text_w
    credit_h = max(mark_h, text_h)

    margin = max(12, round(w * 0.028))
    x = w - credit_w - margin
    y = h - credit_h - margin

    sample_box = (
        max(0, x - 8),
        max(0, y - 8),
        min(w, x + credit_w + 8),
        min(h, y + credit_h + 8),
    )
    luminance = _region_luminance(img, sample_box)
    if luminance < 135:
        fill = (250, 248, 245, 165)  # warm-white on dark backgrounds
    else:
        fill = (24, 24, 28, 145)  # matte charcoal on light backgrounds

    baseline_y = y + credit_h
    _draw_string_mark(draw, x, baseline_y - 1, mark_h, fill)
    text_x = x + mark_w + gap
    text_y = y + (credit_h - text_h) // 2 - text_top
    _draw_tracked_text(draw, (text_x, text_y), label, font, fill, tracking)

    combined = Image.alpha_composite(base, overlay)
    return combined.convert("RGB")


def strip_metadata_and_convert(img: Image.Image) -> Image.Image:
    """Apply EXIF orientation and return a fresh metadata-free RGB image."""
    oriented = ImageOps.exif_transpose(img)
    rgb = oriented.convert("RGB")
    clean = Image.new("RGB", rgb.size)
    clean.paste(rgb)
    return clean


def iter_guitar_folders(input_dir: Path, only: set[str] | None = None) -> Iterable[Path]:
    """Yield sorted subdirectories (each representing one archive ID)."""
    for entry in sorted(input_dir.iterdir()):
        if entry.is_dir() and not entry.name.startswith("."):
            if only is not None and entry.name not in only:
                continue
            yield entry


def process_guitar_folder(
    folder: Path,
    output_root: Path,
    watermark: str,
    max_width: int,
    thumb_width: int,
    quality: int,
    dry_run: bool,
) -> tuple[int, int]:
    """Process all supported images inside a single guitar ID folder."""
    images = [
        p
        for p in sorted(folder.iterdir())
        if p.is_file() and not p.name.startswith(".") and p.suffix.lower() in SUPPORTED_EXTS
    ]
    if not images:
        return (0, 0)

    out_folder = output_root / folder.name
    if not dry_run:
        out_folder.mkdir(parents=True, exist_ok=True)

    processed = 0
    bytes_saved = 0

    for idx, src_path in enumerate(images, start=1):
        out_main = out_folder / f"{idx:02d}.webp"
        out_thumb = out_folder / f"{idx:02d}-thumb.webp"

        if dry_run:
            print(f"[DRY-RUN] {src_path} -> {out_main} (+ thumb)")
            processed += 1
            continue

        try:
            with Image.open(src_path) as raw_img:
                clean_img = strip_metadata_and_convert(raw_img)

            # Main image
            main_img = resize_max_width(clean_img, max_width)
            main_img = apply_watermark(main_img, watermark, folder_id=folder.name)
            main_img.save(out_main, format="WEBP", quality=quality, method=6)

            # Grid thumbnail (only on first image, or all if desired)
            if idx == 1 and thumb_width > 0:
                if folder.name.startswith("fx-") or folder.name.startswith("gear-"):
                    thumb_source = clean_img
                    if folder.name in GEAR_FRONT_HALF_THUMB_IDS:
                        thumb_source = crop_left_front_panel(clean_img)
                    thumb_img = make_square_lead_thumb(thumb_source, size=thumb_width)
                else:
                    thumb_img = resize_max_width(clean_img, thumb_width)
                thumb_img = apply_watermark(thumb_img, watermark, folder_id=folder.name)
                thumb_img.save(out_thumb, format="WEBP", quality=max(70, quality - 4), method=6)

            src_size = src_path.stat().st_size
            out_size = out_main.stat().st_size
            bytes_saved += max(0, src_size - out_size)
            processed += 1
            print(f"[OK] {folder.name}/{src_path.name} -> {out_main.name} ({out_size // 1024} KB)")
        except Exception as exc:  # noqa: BLE001
            print(f"[ERROR] Failed on {src_path}: {exc}", file=sys.stderr)

    return (processed, bytes_saved)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Strip EXIF, add watermark, resize, and export guitar archive photos as WebP."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=DEFAULT_INPUT_DIR,
        help=f"Input directory with per-guitar subfolders (default: {DEFAULT_INPUT_DIR})",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=DEFAULT_OUTPUT_DIR,
        help=f"Output archive directory (default: {DEFAULT_OUTPUT_DIR})",
    )
    parser.add_argument(
        "--watermark",
        type=str,
        default="VINTAGE MIJ ARCHIVE",
        help='Watermark text (pass "" to disable)',
    )
    parser.add_argument(
        "--max-width",
        type=int,
        default=1600,
        help="Max width in pixels for full images (default: 1600)",
    )
    parser.add_argument(
        "--thumb-width",
        type=int,
        default=600,
        help="Thumbnail width in pixels for 01-thumb.webp (0 to disable, default: 600)",
    )
    parser.add_argument(
        "--quality",
        type=int,
        default=82,
        help="WebP quality 1-100 (default: 82)",
    )
    parser.add_argument(
        "--only",
        type=str,
        default="",
        help="Comma-separated folder IDs to process (example: fx-001,fx-002). Default: all folders.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Preview planned outputs without writing files",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()

    if not args.input.exists():
        print(f"Error: Input directory not found: {args.input}", file=sys.stderr)
        print("Make sure your external drive (HDD) is connected.", file=sys.stderr)
        sys.exit(1)

    only = {item.strip() for item in args.only.split(",") if item.strip()} or None
    folders = list(iter_guitar_folders(args.input, only=only))
    if not folders:
        print(f"No matching subfolders found in {args.input}")
        print("Create subfolders matching archive IDs (e.g. mij-001/, fx-001/) and add blurred photos.")
        sys.exit(0)

    total_processed = 0
    total_saved = 0

    for folder in folders:
        count, saved = process_guitar_folder(
            folder=folder,
            output_root=args.output,
            watermark=args.watermark,
            max_width=args.max_width,
            thumb_width=args.thumb_width,
            quality=args.quality,
            dry_run=args.dry_run,
        )
        total_processed += count
        total_saved += saved

    print("-" * 50)
    print(f"Done. Folders: {len(folders)} | Images processed: {total_processed}")
    if not args.dry_run:
        print(f"Estimated size reduction: {total_saved / (1024 * 1024):.2f} MB")
    print("Reminder: Confirm last 2-3 digits of serial numbers were blurred before committing.")


if __name__ == "__main__":
    main()
