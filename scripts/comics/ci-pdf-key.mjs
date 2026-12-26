import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {appendFileSync, readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// Only the data, originals, rendered images and run records of a comic release.
// An unknown path or mode always participates in the key, even on a shallow clone.
export function comicInput(file) {
  return /^src\/data\/(comics|comic-catalogs)\.json$/.test(file)
    || /^assets\/comics\/catalog-\d{3}(-en)?\/original\/[\w-]+\.png$/.test(file)
    || /^public\/images\/comics\/catalog-\d{3}(-en)?\/v\d+\/page-\d{3}\.(png|webp)$/.test(file)
    || /^coordination\/comics\/catalog-\d{3}(-en)?\/IMAGE_BUILD[-\w]*\.json$/.test(file)
    || /^coordination\/comics\/runs\/[\w-]+\/(screens\/)?[\w.-]+\.(md|json|log|png|jpg)$/.test(file);
}

export function pdfKey({tree, catalogs, root='.', dist='dist', read=file=>readFileSync(resolve(root,file))}) {
  if (!tree.endsWith('\0') || !catalogs.length) throw Error('Incomplete tree or catalogue list');
  const hash=createHash('sha256').update(JSON.stringify([process.version,process.platform,process.arch]));
  for (const entry of tree.slice(0,-1).split('\0')) {
    const match=/^(\d{6} \w+ [a-f0-9]+)\t(.+)$/s.exec(entry);
    if (!match) throw Error('Invalid Git tree');
    if (match[1].startsWith('100644 blob ') && comicInput(match[2])) continue;
    hash.update(entry).update('\0');
  }
  // Also compare the rendered inputs consumed by check:pdf. A comic edit can
  // indirectly affect the HTML of a normal article. Never cache the site itself.
  function include(file, source=file) {
    hash.update(file).update('\0').update(createHash('sha256').update(read(source)).digest());
  }
  // Each local run writes to its own directory. Hash the stable route name.
  const chapter=route=>include('dist/'+route,dist+'/'+route);
  include('node_modules/playwright-core/package.json');
  include('src/data/pdf-editions.json');
  for (const {id,paperIds} of catalogs) for (const lang of ['ja','en']) {
    include('public/pdf/catalog-'+id+'-'+lang+'.pdf');
    chapter(lang+'/catalog/'+id+'/index.html');
    for (const paper of paperIds) chapter(lang+'/papers/'+paper+'/index.html');
  }
  return hash.digest('hex');
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    const {catalogs}=await import('../../src/data/site.mjs');
    const tree=new TextDecoder('utf-8',{fatal:true}).decode(
      execFileSync('git',['ls-tree','-r','-z','HEAD'],{maxBuffer:32*1024*1024}));
    const key=pdfKey({tree,catalogs});
    appendFileSync(process.env.GITHUB_OUTPUT,'key='+key+'\n');
  } catch {
    console.warn('Could not fingerprint PDF inputs. Running full PDF validation.');
  }
}
