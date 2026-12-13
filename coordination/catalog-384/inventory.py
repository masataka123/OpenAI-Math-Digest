"""Record the pinned family, verify file identity and leave later editorial status intact."""
from pathlib import Path
import json,hashlib,subprocess,re
base=Path(__file__).resolve().parent
s=base/'source'
rev='0a7d702ba75db81ba09de7600adeefcd637588c1'
view='https://github.com/openai/math/blob/'+rev+'/'
raw='https://raw.githubusercontent.com/openai/math/'+rev+'/'
section=(s/'CONTENTS.md').read_text().split('name="family-384"')[1].split('<a name="family-')[0]
[(title,path)]=re.findall(r'&emsp;\[(.+?)\]\((preprints/.+?pdf)\)',section)
assert section.split('**')[1]=='384. '+title+'.'
overview=(s/'overview.tex').read_text().splitlines()
assert overview[143].startswith(r'\resultentry{384}{'+title+'}') and '/main/'+path in overview[143]
assert '384. The extended Riemann hypothesis' in subprocess.check_output(['pdftotext','-layout','-f','5','-l','5',s/'overview.pdf','-'],text=True)
assert 'Number theory' in overview[75]
subject=json.loads((base.parents[1]/'src/data/catalog-subjects.json').read_text())['subjects'][0]
assert subject['name']=='Number theory' and '384' in subject['ids'] and subject['sourceCommit']==rev
info=subprocess.check_output(['pdfinfo',s/'01.pdf'],text=True)
assert re.search('Title: +(.+)',info)[1]==title and re.search('Pages: +(\\d+)',info)[1]=='145'
assert re.search('Author: +(.+)',info)[1]=='OpenAI'
pages=subprocess.check_output(['pdftotext','-layout',s/'01.pdf','-'],text=True)
assert (s/'01.txt').read_text()==pages
pp=pages.split('\f')[:-1]
assert len(pp)==145 and pp[0].strip().endswith('1')
assert all(re.search(r'\b'+str(i)+r'\b',p.splitlines()[0]) for i,p in enumerate(pp[1:],2))
blobs={'01.pdf':'6d405a2fb3399f6a47c2b7ce703a712a78b405cd','lean.md':'24f6658bd9f95773b93de399c0a75d5659f6093f',
 'ComparatorChallenges/ExtendedRiemannHypothesis.lean':'0b5f25aea7dcdb6d6c84d5cec89698d67df3bf2e',
 'ComparatorChallenges/HeckeArtin.lean':'9441bcdfe01a147ea1112a41686e0b42a4ae89b9'}
for file,sha in blobs.items():
    assert subprocess.check_output(['git','hash-object',s/file],text=True).strip()==sha
def digest(file): return hashlib.sha256((s/file).read_bytes()).hexdigest()
data=dict(catalogId='384',productionVersion='1.4',preparedOn='2026-12-13',sourceCommit=rev,
    overviewTitle=title,contentsTitle=title,titleJa='デデキントゼータ関数の拡張リーマン予想',
    subject='Number theory',subjectSource='overview.tex L76, L144; overview.pdf pp. 2, 5. Number theory 001–031, 382–384.',
    overviewPdfPage=5,contentsUrl=view+'CONTENTS.md#family-384',overviewUrl=view+'overview.pdf',overviewTexUrl=view+'overview.tex#L144',
    leanUrl=view+'lean/docs/384.md',mode='single',manuscripts=[
      dict(order=1,paperId='dedekind-erh',title=title,displayName=title,citationKey='OpenAI26ERH',author='OpenAI',
        version='2026-12-11',releasePathDate='2026-12-11',coverDate=None,versionBasis='Official distribution path. The title page is undated.',
        sourceCommit=rev,pdfPages=145,sha256=digest('01.pdf'),sourceUrl=view+path,downloadUrl=raw+path,
        localPdf='source/01.pdf',existingArticle=False,draftDirectory='drafts/catalog-384/dedekind-erh',
        worker='hq, a, b, c, d, e',reviewer='a, e, c, d, b, hq respectively',articleStatus='assigned')],
        gitBlobs=blobs,fileHashes={p:digest(p) for p in ['overview.tex','overview.pdf','CONTENTS.md',*blobs]})
ledger=base/'inventory.json'
if ledger.exists():
    saved=json.loads(ledger.read_text())
    saved['manuscripts'][0]['articleStatus']='assigned'
    assert saved==data
else: ledger.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print('384 identity and pagination verified')
