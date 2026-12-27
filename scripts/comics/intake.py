#!/usr/bin/env python3
"""Inventory PNG-named attachments/ZIPs and prepare selected PNG or JPEG images."""
import argparse
from datetime import date, datetime, timedelta, timezone
from concurrent.futures import ThreadPoolExecutor
import hashlib
import importlib.util
import io
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import zipfile

from PIL import Image

NAME = re.compile(r'^Catalog_(\d{3})(?:_(\d{1,3}|A|B))?\.png$', re.I)
ENGLISH_NAME = re.compile(r'^Catalog_(\d{3})(?:_(2|A|B))?_EN\.png$', re.I)
MAX_IMAGE_BYTES = 100 * 1024 * 1024
AUDIENCES = ('general', 'graduate')


def audience_folder(source):
    path = PurePosixPath(source.get('member', source['file']))
    folders = {part.lower() for part in path.parent.parts} & set(AUDIENCES)
    if len(folders) > 1:
        raise ValueError(f'Conflicting audience folders: {path}')
    return next(iter(folders), None)


def read_source(source):
    file = Path(source['file'])
    if source.get('member'):
        with zipfile.ZipFile(file) as archive:
            item = archive.getinfo(source['member'])
            if item.file_size > MAX_IMAGE_BYTES:
                raise ValueError('ZIP image exceeds 100 MiB')
            return archive.read(item)
    if file.stat().st_size > MAX_IMAGE_BYTES:
        raise ValueError('Image exceeds 100 MiB')
    return file.read_bytes()


def inventory(inputs, renumber=False, lang='ja'):
    filename = ENGLISH_NAME if lang == 'en' else NAME
    candidates = []
    for value in inputs:
        file = Path(value).resolve(strict=True)
        if file.is_dir():
            candidates.extend({'file': str(p)} for p in sorted(file.rglob('*'))
                              if p.is_file() and filename.fullmatch(p.name))
        elif file.suffix.lower() == '.zip':
            with zipfile.ZipFile(file) as archive:
                for item in archive.infolist():
                    name = PurePosixPath(item.filename)
                    if item.is_dir() or '__MACOSX' in name.parts or name.name.startswith('._'):
                        continue
                    if filename.fullmatch(name.name):
                        if name.is_absolute() or '..' in name.parts or '\\' in item.filename or re.match(r'^[A-Za-z]:', item.filename):
                            raise ValueError('Unsafe ZIP entry')
                        candidates.append({'file': str(file), 'member': item.filename})
        elif filename.fullmatch(file.name):
            candidates.append({'file': str(file)})
        else:
            raise ValueError(f'Expected a named {lang} comic PNG, a directory, or ZIP: {file}')
    rows = []
    seen = set()
    for source in candidates:
        name = PurePosixPath(source.get('member', source['file'])).name
        match = filename.fullmatch(name)
        number, suffix = match[1], (match[2] or '').upper()
        audience = audience_folder(source)
        if audience and suffix:
            raise ValueError(f'Use unsuffixed images in audience folders: {name}')
        page = audience or (suffix if suffix in ('A', 'B') else int(suffix or 1))
        if page == 0 or (number, page) in seen:
            raise ValueError(f'Duplicate/invalid catalogue page: {name}')
        seen.add((number, page))
        data = read_source(source)
        # Treat file dates as estimates only. ZIP member times are local wall times.
        jst = timezone(timedelta(hours=9))
        if source.get('member'):
            with zipfile.ZipFile(source['file']) as archive:
                stamp = archive.getinfo(source['member']).date_time
            try:
                file_date = date(*stamp[:3])
            except ValueError:
                file_date = date.min
        else:
            file_date = datetime.fromtimestamp(Path(source['file']).stat().st_mtime, jst).date()
        if not date(2026, 9, 29) <= file_date <= datetime.now(jst).date():
            file_date = None
        with Image.open(io.BytesIO(data)) as image:
            if image.format not in ('PNG', 'JPEG'):
                raise ValueError(f'Not a PNG or JPEG: {name}')
            image.load()
            rows.append({'catalogId': number, 'page': page, 'input': source,
                         **({'audience': audience} if audience else {}),
                         **({'fileDate': file_date.isoformat()} if file_date else {}),
                         'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data),
                         'width': image.width, 'height': image.height,
                         'mode': image.mode, 'sourceFormat': image.format, 'gamma': image.info.get('gamma')})
    if not rows:
        raise ValueError('No named comic PNGs found')
    ordered = []
    for number in sorted({r['catalogId'] for r in rows}):
        group = {r['page']: r for r in rows if r['catalogId'] == number}
        general, specialist = ('General audience', 'Specialist') if lang == 'en' else ('一般向け', '専門向け')
        labels = {}
        if set(group).intersection(AUDIENCES):
            if set(group).difference(AUDIENCES):
                raise ValueError(f'Mixed audience folders and numbered pages: {number}')
            order = [key for key in AUDIENCES if key in group]
            if len(order) == 2:
                labels = {'general': general, 'graduate': 'Graduate students' if lang == 'en' else '院生向け'}
        elif 'A' in group or 'B' in group:
            if set(group) not in ({'A', 'B'}, {2, 'A', 'B'}):
                raise ValueError(f'Expected A and B with optional _2: {number}')
            labels = {2: general, 'A': specialist + ' A', 'B': specialist + ' B'}
            order = [key for key in labels if key in group]
        elif set(group) == {1, 2} and PurePosixPath(
                group[2]['input'].get('member', group[2]['input']['file'])).stem.upper().endswith(('_2', '_2_EN')):
            order = [2, 1]
            labels = {2: general, 1: specialist}
        else:
            order = sorted(group)
            if lang == 'ja' and not renumber and order != list(range(1, len(order) + 1)):
                raise ValueError(f'Page sequence must start at 1 without gaps: {number}')
        for position, key in enumerate(order, 1):
            row = group[key]
            if key not in AUDIENCES and (renumber or lang == 'en' or labels):
                row['suppliedPage'] = key
            if key in labels:
                row['label'] = labels[key]
            row['page'] = position
            ordered.append(row)
    return ordered


def prepare(manifest, root):
    root = root.resolve()
    english = manifest.get('lang') == 'en'
    spec = importlib.util.spec_from_file_location('comic_images', Path(__file__).with_name('prepare-images.py'))
    images = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(images)
    images.ROOT = root
    images.CWEBP = shutil.which('cwebp')
    if not images.CWEBP:
        raise RuntimeError('cwebp is required')
    images.TOOL = 'cwebp ' + subprocess.check_output([images.CWEBP, '-version'], text=True).strip()
    results = []
    # Validate every source before creating anything, including replays.
    sources = []
    for comic in manifest['catalogs']:
        catalog_id = comic['catalogId']
        if not re.fullmatch(r'\d{3}', catalog_id):
            raise ValueError('Invalid catalogue number')
        folder = f'catalog-{catalog_id}' + ('-en' if english else '')
        for page_number, page in enumerate(comic['pages'], 1):
            data = read_source(page['input'])
            if hashlib.sha256(data).hexdigest() != page['sha256']:
                raise ValueError(f'Input changed: {comic["catalogId"]}/{page_number}')
            with Image.open(io.BytesIO(data)) as image:
                if image.format not in ('PNG', 'JPEG') or image.size != (page['width'], page['height']):
                    raise ValueError(f'Input format/dimensions differ: {comic["catalogId"]}/{page_number}')
            if page.get('reuse'):
                original = Path(page['input']['file']).resolve()
                if not original.is_relative_to(root / 'assets/comics' / folder / 'original'):
                    raise ValueError('Reused original must belong to this catalogue')
                sources.append((comic, page_number, original, data))
                continue
            suffix = '' if page_number == 1 else f'_{page_number:03d}'
            edition = comic.get('edition', 'v1')
            if not re.fullmatch(r'v[1-9][0-9]*', edition):
                raise ValueError('Invalid image edition')
            edition_suffix = '' if edition == 'v1' else f'-{edition}'
            if english:
                name = PurePosixPath(page['input'].get('member', page['input']['file'])).name
                match = ENGLISH_NAME.fullmatch(name)
                if not match or match[1] != catalog_id:
                    raise ValueError(f'Unexpected English original name: {name}')
                stem = Path(name).stem
                # Folder pairs share a basename. Use the established English
                # general-edition spelling and retain both input paths in intake.
                if audience_folder(page['input']) == 'general':
                    stem = f'Catalog_{catalog_id}_2_EN'
            else:
                stem = f'Catalog_{catalog_id}{suffix}'
            original = root / 'assets/comics' / folder / 'original' / f'{stem}{edition_suffix}.png'
            if original.exists() and original.read_bytes() != data:
                raise ValueError(f'Existing original differs; use an explicit new edition: {original}')
            sources.append((comic, page_number, original, data))
    if len({source[2] for source in sources}) != len(sources):
        raise ValueError('Duplicate original destination')

    def prepare_one(source):
        comic, number, original, data = source
        page = comic['pages'][number - 1]
        if page.get('reuse'):
            with Image.open(io.BytesIO(data)) as image:
                pixels = image.convert('RGBA').tobytes()
            assets = []
            for file in [original] + [root / 'public' / page['reuse'][key] for key in ['png', 'webp'] if page['reuse'].get(key)]:
                if file != original and not file.resolve().is_relative_to(root / 'public/images/comics' / original.parent.parent.name):
                    raise ValueError('Reused asset must belong to this catalogue')
                with Image.open(file) as image:
                    if image.size != (page['width'], page['height']) or image.convert('RGBA').tobytes() != pixels:
                        raise ValueError('Reused published image differs from its original')
                assets.append({'path': str(file.relative_to(root)), 'size': file.stat().st_size,
                               'dimensions': [page['width'], page['height']], 'sha256': images.digest(file), 'pixelsIdentical': True})
            return {'catalogId': comic['catalogId'], 'images': assets, 'page': number, 'originalReused': True, 'publishedAssetsReused': True}
        original.parent.mkdir(parents=True, exist_ok=True)
        reused = original.exists()
        if not reused:
            temporary = original.with_name(f'.{original.name}.{os.getpid()}.tmp')
            temporary.write_bytes(data)
            temporary.replace(original)
        result = images.prepare(original, number, comic.get('edition', 'v1'))
        return {**result, 'catalogId': comic['catalogId'], 'page': number, 'originalReused': reused}
    with ThreadPoolExecutor(max_workers=3) as executor:
        return list(executor.map(prepare_one, sources))


def preview(manifest, directory):
    """Read new images directly from the supplied file or ZIP, never extract originals."""
    rows = []
    for comic in manifest['catalogs']:
        number = comic['catalogId']
        if not re.fullmatch(r'[0-9]{3}', number):
            raise ValueError('Invalid preview catalogue')
        for index, page in enumerate(comic['pages'], 1):
            if page.get('reuse'):
                continue
            data = read_source(page['input'])
            if hashlib.sha256(data).hexdigest() != page['sha256']:
                raise ValueError(f'Preview source changed: {number}/{index}')
            with Image.open(io.BytesIO(data)) as image:
                if image.format not in ('PNG', 'JPEG') or image.size != (page['width'], page['height']):
                    raise ValueError(f'Preview dimensions or format differ: {number}/{index}')
                image.thumbnail((1080, 1620), Image.Resampling.LANCZOS)
                rgba = image.convert('RGBA')
                paper = Image.new('RGB', image.size, 'white')
                paper.paste(rgba, mask=rgba.getchannel('A'))
                buffer = io.BytesIO()
                paper.save(buffer, 'JPEG', quality=90, subsampling=0)
            name = f'{number}-{index:03d}.jpg'
            with (directory / name).open('xb') as output:
                output.write(buffer.getvalue())
            rows.append({'path': name, 'sha256': hashlib.sha256(buffer.getvalue()).hexdigest(),
                         'source': page['sha256']})
    return rows


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['inventory', 'prepare', 'preview'])
    parser.add_argument('--input', action='append', default=[])
    parser.add_argument('--renumber', action='store_true', help='Order supplied images before preserved existing pages.')
    parser.add_argument('--lang', choices=('ja', 'en'), default='ja')
    parser.add_argument('--manifest')
    parser.add_argument('--root', default=str(Path(__file__).resolve().parents[2]))
    parser.add_argument('--output', required=True)
    args = parser.parse_args()
    if args.command == 'preview':
        print(json.dumps(preview(json.loads(Path(args.manifest).read_text()), Path(args.output))))
        raise SystemExit(0)
    result = inventory(args.input, renumber=args.renumber, lang=args.lang) if args.command == 'inventory' else prepare(
        json.loads(Path(args.manifest).read_text()), Path(args.root).resolve())
    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
