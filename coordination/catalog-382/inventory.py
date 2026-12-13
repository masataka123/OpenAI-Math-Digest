from pathlib import Path
import re,json,hashlib,subprocess
base=Path(__file__).resolve().parent
s=base/'source'
commit='0a7d702ba75db81ba09de7600adeefcd637588c1'
url='https://github.com/openai/math/blob/'+commit+'/'
raw='https://raw.githubusercontent.com/openai/math/0a7d702ba75db81ba09de7600adeefcd637588c1/'
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
data=dict(catalogId='382',productionVersion='1.4',preparedOn='2026-12-13',sourceCommit=commit,overviewTitle='Arithmetic tensor geometry, periods and transcendence',titleJa='数論的テンソル幾何、周期と超越性',subject='Number theory',overviewPdfPage=5,contentsUrl=url+'CONTENTS.md#family-382',overviewUrl=url+'overview.pdf',overviewTexUrl=url+'overview.tex#L140',leanUrl=url+'lean/docs/382.md',mode='multi',manuscripts=[],fileHashes={p:sha(s/p) for p in ['CONTENTS.md','lean.md','overview.pdf','overview.tex']})
section=(s/'CONTENTS.md').read_text().split('name="family-382"')[1].split('<a name="family-')[0]
data['contentsTitle']=section.split('**')[1][5:].rstrip('.')
papers=re.findall(r'&emsp;\[(.+?)\]\((preprints/.+?pdf)\)',section)
assert len(papers)==8
for i,(title,path) in enumerate(papers):
 id='arithmetic-tensor-geometry adelic-comparison monodromy-periods complex-schanuel mumford-tate-abelian odd-zeta-values leopoldt-gross-kuzmin padic-schanuel'.split()[i]
 n=f'{i+1:02d}'
 pdf=s/(n+'.pdf')
 assert path in (s/'overview.tex').read_text()
 pages=int(re.search(r'Pages:\s*(\d+)',subprocess.check_output(['pdfinfo',pdf],text=True))[1])
 date='2026-12-0'+('8' if i==6 else '9')
 assert 'December '+date[-1]+', 2026' in pdf.with_suffix('.txt').read_text()[:400]
 data['manuscripts'].append(dict(order=i+1,paperId=id,title=title,displayName=title,citationKey='OpenAI26'+chr(97+i),author='OpenAI',version=date,releasePathDate='2026-12-11',sourceCommit=commit,pdfPages=pages,sha256=sha(pdf),sourceUrl=url+path,downloadUrl=raw+path,localPdf='source/'+n+'.pdf',existingArticle=False,draftDirectory='drafts/catalog-382/'+id,worker=['hq','a','c','c','a','c','b','b'][i],reviewer=['b','b','a','a','b','a','c','c'][i],articleStatus='assigned'))
# Never reset the editorial decisions in an existing ledger.
ledger=base/'inventory.json'
if ledger.exists():
 current=json.loads(ledger.read_text())
 for x in current['manuscripts']:
  x['articleStatus']='assigned'
 assert current==data, 'Inventory mismatch. Check the source version and assignments.'
 print('Pinned inventory matches the shared source files.')
else:
 ledger.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
