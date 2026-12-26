#!/usr/bin/env python3
"""Prepare lossless comic assets; never overwrite a different existing edition."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def prepare(original, page_number=1, edition='v1'):
    catalog = original.parent.parent.name
    if page_number < 1 or not re.fullmatch(r'v[1-9][0-9]*', edition):
        raise ValueError('Use a positive page number and a version such as v1.')
    output = ROOT / 'public/images/comics' / catalog / edition
    output.mkdir(parents=True, exist_ok=True)
    stem = f'page-{page_number:03d}'
    png, webp = output / f'{stem}.png', output / f'{stem}.webp'
    record_name = 'IMAGE_BUILD.json' if page_number == 1 and edition == 'v1' else f'IMAGE_BUILD-{edition}-{stem}.json'
    record = ROOT / 'coordination/comics' / catalog / record_name
    previous = json.loads(record.read_text()) if record.exists() else None
    source_hash = digest(original)
    if previous and previous['sourceSha256'] != source_hash:
        raise RuntimeError(f'Original differs from build record: {original}. Use a new edition.')
    # Keep the original effort when restoring a missing file from an older edition.
    # Never use arbitrary command-line arguments from a record.
    old_args = (previous or {}).get('webpArguments') or []
    effort = '9' if any(pair == ('-z', '9') for pair in zip(old_args, old_args[1:])) else '3'
    webp_arguments = ['-lossless', '-exact', '-z', effort, '-mt', '-metadata', 'icc']
    png_reused, webp_reused = png.exists(), webp.exists()
    work = ROOT / 'tmp/comics-image-work' / catalog / edition
    work.mkdir(parents=True, exist_ok=True)
    with Image.open(original) as image:
        source_format = image.format
        pixels = image.convert('RGBA').tobytes()
        dimensions = image.size
        # Keep unusual PNG transfer curves intact. cwebp may apply gamma
        # conversion, while a PNG re-save may discard the original gAMA chunk.
        png_only = 'gamma' in image.info and abs(image.info['gamma'] - 0.45455) > 0.00001
        if not png_reused:
            temporary = work / f'{png.name}.{os.getpid()}.tmp'
            if png_only:
                shutil.copyfile(original, temporary)
            else:
                options = {'icc_profile': image.info['icc_profile']} if image.info.get('icc_profile') else {}
                image.save(temporary, format='PNG', optimize=True, compress_level=9, **options)
            temporary.replace(png)
    if png_only and png.read_bytes() != original.read_bytes():
        raise RuntimeError(f'Gamma-tagged PNG differs from original: {png}')
    if not png_only and not webp_reused:
        temporary = work / f'{webp.name}.{os.getpid()}.tmp'
        subprocess.run([CWEBP, '-quiet', *webp_arguments,
                        str(png if source_format == 'JPEG' else original), '-o', str(temporary)], check=True)
        temporary.replace(webp)
    assets = [{'path': str(original.relative_to(ROOT)), 'size': original.stat().st_size,
               'dimensions': list(dimensions), 'sha256': source_hash, 'pixelsIdentical': True}]
    for path in [png] + ([] if png_only else [webp]):
        with Image.open(path) as image:
            identical = image.size == dimensions and image.convert('RGBA').tobytes() == pixels
        if not identical:
            raise RuntimeError(f'Pixels differ: {path}. Use a new edition directory for changed images.')
        assets.append({'path': str(path.relative_to(ROOT)), 'size': path.stat().st_size,
                       'dimensions': list(dimensions), 'sha256': digest(path), 'pixelsIdentical': True})
    record.parent.mkdir(parents=True, exist_ok=True)
    # Existing verified records (including the 034 prototype) remain intact.
    if not record.exists():
        record.write_text(json.dumps({'sourceSha256': source_hash, 'sourceFormat': source_format, 'tool': TOOL,
            'webpArguments': None if png_only else webp_arguments,
            'pngTool': 'original-byte-copy' if png_only else 'Pillow',
            'pngOptions': {} if png_only else {'optimize': True, 'compress_level': 9},
            'pngOnlyReason': 'Preserve nonstandard PNG gamma without color conversion.' if png_only else None,
            'images': assets}, ensure_ascii=False, indent=2) + '\n')
    print(f'{catalog}: verified original / PNG' + ('' if png_only else ' / lossless WebP'), flush=True)
    return {'catalogId': catalog.removeprefix('catalog-'), 'images': assets,
            'publishedAssetsReused': png_reused and (png_only or webp_reused)}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--catalog', help='Three-digit catalogue number; omit to process all preserved originals.')
    parser.add_argument('--report', default='tmp/comics-batch/images.json')
    args = parser.parse_args()
    if args.catalog and (len(args.catalog) != 3 or not args.catalog.isdigit()):
        parser.error('--catalog must have three digits')
    CWEBP = shutil.which('cwebp')
    if not CWEBP:
        parser.error('Install cwebp (libwebp) first.')
    TOOL = 'cwebp ' + subprocess.check_output([CWEBP, '-version'], text=True).strip()
    pattern = f'catalog-{args.catalog or "[0-9][0-9][0-9]"}/original/Catalog_*.png'
    originals = sorted((ROOT / 'assets/comics').glob(pattern))
    if not originals:
        parser.error('No preserved comic originals found.')
    with ThreadPoolExecutor(max_workers=3) as executor:
        results = list(executor.map(prepare, originals))
    report = ROOT / args.report
    report.parent.mkdir(parents=True, exist_ok=True)
    report.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n')
