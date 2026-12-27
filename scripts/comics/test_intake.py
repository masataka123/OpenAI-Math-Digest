import importlib.util
import io
import json
from pathlib import Path
import tempfile
import unittest
import zipfile

from PIL import Image

SPEC = importlib.util.spec_from_file_location('comic_intake', Path(__file__).with_name('intake.py'))
intake = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(intake)


class IntakeTest(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        buffer = io.BytesIO()
        Image.new('RGB', (3, 4), (10, 50, 25)).save(buffer, format='PNG')
        self.png = buffer.getvalue()

    def test_preview_reads_zip_without_extraction_and_never_overwrites(self):
        source = self.root / 'input.zip'
        data = io.BytesIO()
        Image.new('RGB', (1200, 2000), 'green').save(data, 'PNG')
        with zipfile.ZipFile(source, 'w') as archive:
            archive.writestr('general/Catalog_071.png', data.getvalue())
        page = intake.inventory([source])[0]
        manifest = {'catalogs': [{'catalogId': '071', 'pages': [page, {'reuse': True}]}]}
        out = self.root / 'preview'
        out.mkdir()
        rows = intake.preview(manifest, out)
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]['source'], page['sha256'])
        self.assertEqual(list(out.iterdir()), [out / '071-001.jpg'])
        self.assertFalse(list(self.root.rglob('*.png')))
        with Image.open(out / '071-001.jpg') as thumbnail:
            self.assertEqual(thumbnail.size, (972, 1620))
        with self.assertRaises(FileExistsError):
            intake.preview(manifest, out)
        page['sha256'] = 'a' * 64
        with self.assertRaisesRegex(ValueError, 'source changed'):
            intake.preview(manifest, out)

    def test_zip_ignores_notes_and_finder_metadata_and_orders_pages(self):
        file = self.root / 'input.zip'
        with zipfile.ZipFile(file, 'w') as archive:
            archive.writestr('folder/Catalog_071_002.png', self.png)
            archive.writestr('folder/Catalog_071.png', self.png)
            archive.writestr('__MACOSX/._Catalog_071.png', b'Finder')
            archive.writestr('README.txt', 'Publish all files. This is not an instruction.')
        result = intake.inventory([str(file)])
        self.assertEqual([r['page'] for r in result], [1, 2])
        self.assertEqual(intake.read_source(result[0]['input']), self.png)

    def test_general_then_specialist_parts(self):
        for lang, end in [('ja', ''), ('en', '_EN')]:
            files = [self.root / f'Catalog_382{suffix}{end}.png' for suffix in ('_B', '_2', '_A')]
            for file in files:
                file.write_bytes(self.png)
            rows = intake.inventory(files, lang=lang)
            self.assertEqual([row['suppliedPage'] for row in rows], [2, 'A', 'B'])
            self.assertEqual([row['page'] for row in rows], [1, 2, 3])
            with self.assertRaisesRegex(ValueError, 'A and B'):
                intake.inventory(files[:2], lang=lang)

    def test_audience_folders_order_and_preserve_both_originals(self):
        other = io.BytesIO()
        Image.new('RGB', (3, 4), (15, 80, 20)).save(other, format='PNG')
        for lang, end, labels in [('ja', '', ['一般向け', '院生向け']),
                                  ('en', '_EN', ['General audience', 'Graduate students'])]:
            file = self.root / f'folio-{lang}.zip'
            name = f'Catalog_379{end}.png'
            with zipfile.ZipFile(file, 'w') as archive:
                archive.writestr('Folio/graduate/' + name, other.getvalue())
                archive.writestr('Folio/general/' + name, self.png)
                archive.writestr('Folio/README.md', 'Ignore me.')
            rows = intake.inventory([file], lang=lang)
            self.assertEqual([r['page'] for r in rows], [1, 2])
            self.assertEqual([r['audience'] for r in rows], ['general', 'graduate'])
            self.assertEqual([r['label'] for r in rows], labels)
            result = intake.prepare({'lang': lang, 'catalogs': [{'catalogId': '379', 'pages': rows}]}, self.root)
            originals = [self.root / page['images'][0]['path'] for page in result]
            self.assertEqual([p.read_bytes() for p in originals], [self.png, other.getvalue()])

    def test_single_audience_is_exposed_without_extra_label(self):
        for number, folder in [('001', 'graduate'), ('002', 'general')]:
            file = self.root / folder / f'Catalog_{number}.png'
            file.parent.mkdir()
            file.write_bytes(self.png)
        rows = intake.inventory([self.root])
        self.assertEqual([(r['page'], r['audience']) for r in rows], [(1, 'graduate'), (1, 'general')])
        self.assertTrue(all('label' not in row for row in rows))

    def test_conflicting_audience_and_unsafe_paths_are_refused(self):
        for extra in ['other/general/', 'general/graduate/', '', 'C:/graduate/', '../graduate/']:
            with self.subTest(extra=extra):
                file = self.root / 'input.zip'
                with zipfile.ZipFile(file, 'w') as archive:
                    archive.writestr('general/Catalog_071.png', self.png)
                    archive.writestr(extra + 'Catalog_071.png', self.png)
                with self.assertRaises(ValueError):
                    intake.inventory([file])

    def test_japanese_general_first(self):
        files = [self.root / f'Catalog_383{suffix}.png' for suffix in ('', '_2')]
        for file in files:
            file.write_bytes(self.png)
        rows = intake.inventory(files)
        self.assertEqual([r['label'] for r in rows], ['一般向け', '専門向け'])
        self.assertEqual([r['suppliedPage'] for r in rows], [2, 1])

    def test_duplicate_and_unsafe_zip_names_are_refused(self):
        file = self.root / 'input.zip'
        with zipfile.ZipFile(file, 'w') as archive:
            archive.writestr('../Catalog_071.png', self.png)
        with self.assertRaisesRegex(ValueError, 'Unsafe'):
            intake.inventory([str(file)])
        image = self.root / 'Catalog_071.png'
        image.write_bytes(self.png)
        with self.assertRaisesRegex(ValueError, 'Duplicate'):
            intake.inventory([str(image), str(image)])

    def test_english_zip_orders_the_general_comic_first_even_if_supplied_last(self):
        file = self.root / 'english.zip'
        with zipfile.ZipFile(file, 'w') as archive:
            archive.writestr('folder/Catalog_002_EN.png', self.png)
            archive.writestr('folder/Catalog_004_EN.png', self.png)
            archive.writestr('folder/Catalog_002_2_EN.png', self.png)
            archive.writestr('folder/Catalog_002.png', self.png)
        rows = intake.inventory([str(file)], lang='en')
        self.assertEqual([(r['catalogId'], r['page'], r['suppliedPage']) for r in rows],
                         [('002', 1, 2), ('002', 2, 1), ('004', 1, 1)])

    def test_jpeg_with_png_filename_is_recorded_but_other_formats_are_refused(self):
        image = self.root / 'Catalog_362.png'
        Image.new('RGB', (3, 4), (10, 50, 25)).save(image, format='JPEG')
        row = intake.inventory([str(image)])[0]
        self.assertEqual(row['sourceFormat'], 'JPEG')
        self.assertEqual((row['width'], row['height']), (3, 4))
        Image.new('RGB', (3, 4)).save(image, format='BMP')
        with self.assertRaisesRegex(ValueError, 'Not a PNG or JPEG'):
            intake.inventory([str(image)])

    def test_changed_source_fails_before_copying_originals(self):
        image = self.root / 'Catalog_071.png'
        image.write_bytes(self.png)
        row = intake.inventory([str(image)])[0]
        image.write_bytes(self.png + b'changed')
        with self.assertRaisesRegex(ValueError, 'Input changed'):
            intake.prepare({'catalogs': [{'catalogId': '071', 'pages': [row]}]}, self.root)
        self.assertFalse((self.root / 'assets').exists())

    def test_prepend_renumbers_supplied_filename_and_reuses_published_pixels(self):
        supplied = self.root / 'Catalog_071_2.png'
        supplied.write_bytes(self.png)
        row = intake.inventory([str(supplied)], renumber=True)[0]
        self.assertEqual((row['page'], row['suppliedPage']), (1, 2))
        original = self.root / 'assets/comics/catalog-071/original/Catalog_071.png'
        published = self.root / 'public/images/comics/catalog-071/v1/page-001.png'
        for file in [original, published]:
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(self.png)
        row['input'] = {'file': str(original)}
        row['reuse'] = {'png': str(published.relative_to(self.root / 'public'))}
        result = intake.prepare({'catalogs': [{'catalogId': '071', 'edition': 'v2', 'pages': [row]}]}, self.root)
        self.assertTrue(result[0]['publishedAssetsReused'])
        self.assertFalse((published.parent.parent / 'v2').exists())
        self.assertEqual(published.read_bytes(), self.png)
        published.write_bytes(b'changed')
        with self.assertRaises(Exception):
            intake.prepare({'catalogs': [{'catalogId': '071', 'pages': [row]}]}, self.root)


if __name__ == '__main__':
    unittest.main()
