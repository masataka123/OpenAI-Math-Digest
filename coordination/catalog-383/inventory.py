"""Create or verify the pinned 383 ledger without resetting editorial status."""
from pathlib import Path
import hashlib
import json
import re
import subprocess

base = Path(__file__).resolve().parent
source = base / 'source'
commit = '0a7d702ba75db81ba09de7600adeefcd637588c1'
url = f'https://github.com/openai/math/blob/{commit}/'
raw = f'https://raw.githubusercontent.com/openai/math/{commit}/'
assignments = [
    ('the-abc-conjecture', 'a', 'b'),
    ('vojta-strong-bombieri-lang', 'b', 'a'),
    ('effective-zilber-pink', 'c', 'lean'),
]


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def pdf_text(pdf, page):
    return subprocess.check_output(['pdftotext', '-f', str(page), '-l', str(page),
                                    '-layout', pdf, '-'], text=True)


section = (source / 'CONTENTS.md').read_text().split('name="family-383"')[1].split('<a name="family-')[0]
papers = re.findall(r'&emsp;\[(.+?)\]\((preprints/.+?pdf)\)', section)
assert len(papers) == len(assignments)
title = section.split('**')[1].removeprefix('383. ').removesuffix('.')
tex = (source / 'overview.tex').read_text()
subject = tex.split(r'\cataloguesection{Number theory}{1}')[1].split(r'\cataloguesection')[0]
assert re.findall(r'\\resultentry\{(\d+)\}', subject) == [f'{i:03d}' for i in [*range(1, 32), 382, 383, 384]]
assert 'Number theory' in pdf_text(source / 'overview.pdf', 2)
entry = tex.splitlines()[141]
assert entry.startswith(r'\resultentry{383}{' + title + '}')
assert re.findall(r'/main/(preprints/.+?pdf)', entry) == [path for _, path in papers]
assert '383. Diophantine problems' in pdf_text(source / 'overview.pdf', 5)
data = dict(
    catalogId='383', productionVersion='1.4', preparedOn='2026-12-13',
    sourceCommit=commit, overviewTitle=title, contentsTitle=title, titleJa='ディオファントス問題',
    subject='Number theory', overviewPdfPage=5, contentsUrl=url+'CONTENTS.md#family-383',
    overviewUrl=url+'overview.pdf', overviewTexUrl=url+'overview.tex#L142',
    leanUrl=url+'lean/docs/383.md', mode='multi', manuscripts=[],
    fileHashes={p: sha(source / p) for p in ['CONTENTS.md', 'lean.md', 'overview.pdf', 'overview.tex']},
)
for i, ((name, path), (paper_id, worker, reviewer)) in enumerate(zip(papers, assignments)):
    pdf = source / f'{i+1:02d}.pdf'
    pages = int(re.search(r'Pages:\s*(\d+)', subprocess.check_output(['pdfinfo', pdf], text=True))[1])
    header = [line.strip() for line in pdf_text(pdf, 1).splitlines() if line.strip()][:3]
    assert header[0].casefold() == name.casefold()
    assert header[1:] == ['OpenAI', 'December 11, 2026']
    assert path.endswith('-December-11-2026/paper.pdf')
    data['manuscripts'].append(dict(
        order=i+1, paperId=paper_id, title=name, displayName=name, citationKey='OpenAI26'+chr(97+i),
        author='OpenAI', version='2026-12-11', releasePathDate='2026-12-11', sourceCommit=commit,
        pdfPages=pages, sha256=sha(pdf), sourceUrl=url+path, downloadUrl=raw+path,
        localPdf='source/'+pdf.name, existingArticle=False, draftDirectory='drafts/catalog-383/'+paper_id,
        worker=worker, reviewer=reviewer, articleStatus='assigned',
    ))

ledger = base / 'inventory.json'
if ledger.exists():
    current = json.loads(ledger.read_text())
    for manuscript in current['manuscripts']:
        manuscript['articleStatus'] = 'assigned'
    assert current == data, 'Inventory mismatch. Check the source version and assignments.'
    print('Pinned inventory matches the shared source files.')
else:
    ledger.write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n')
