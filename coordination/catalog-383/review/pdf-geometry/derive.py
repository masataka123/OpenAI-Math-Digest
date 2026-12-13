"""Prepare an isolated variant of the current PDF build; leave project scripts unchanged."""
from pathlib import Path
import os
here=Path(__file__).resolve().parent
original=Path('scripts/build-catalog-pdf.mjs')
s=original.read_text()
def change(before,after):
    global s
    assert s.count(before)==1, before
    s=s.replace(before,after)
for f in ['../src/data/site.mjs','../astro.config.mjs','./pdf/prepare.mjs','./pdf/collect-links.mjs']:
    change("from '"+f+"'", "from '"+os.path.relpath((original.parent/f).resolve(),here)+"'")
change('identifySVGs,collectFigureLinks','identifySVGs')
# contentHash remains the shared website input/pipeline compatibility hash.
# Record separate hashes specifying exactly how the measured rectangles were produced.
change('import.meta.filename,...commonSources',"'scripts/build-catalog-pdf.mjs',...commonSources")
change(' await collectFigureLinks(htmlPath,geometryPath);',"""
 const measuringScript=path.join(import.meta.dirname,'measure.py');
 const measured=spawnSync(process.env.PDF_PYTHON,[measuringScript,htmlPath,geometryPath],{encoding:'utf8'});
 if(measured.status!==0)throw Error(measured.stderr||measured.stdout||'Measurement failed');
 console.log('Alternative SVG link measurement (Chrome unavailable): '+measured.stdout.trim());
 const svgMeasurement={method:'dvisvgm-anchor-rect-v1',sourceSha256:hash(await readFile(measuringScript)),
    driverSha256:hash(await readFile(import.meta.filename)),geometrySha256:hash(await readFile(geometryPath))};
""")
change('{pipeline,svgLinks:info.svgLinks','{pipeline,svgMeasurement,svgLinks:info.svgLinks')
change(" for(const {output,filename} of completed)await copyFile(output,path.join(root,'public/pdf',filename));","")
change("await writeFile('src/data/pdf-editions.json',JSON.stringify(manifest,null,2)","await writeFile(path.join(import.meta.dirname,'edition.json'),JSON.stringify(manifest[selectedCatalog],null,2)")
(here/'render.mjs').write_text(s)
