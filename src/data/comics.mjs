import entries from './comics.json' with {type:'json'};
import official from './comic-catalogs.json' with {type:'json'};
import {catalogs, fields, papers, officialOverviewFor} from './site.mjs';

// Official bibliography is independent of the usual editions' publication state.
export function resolveComics(records, normalCatalogs=catalogs, normalPapers=papers, bibliography=official) {
const result = records.map(entry => {
  const catalog = bibliography.catalogs.find(item => item.id === entry.catalogId);
  if (!catalog) throw new Error(`Missing official catalogue metadata for comic ${entry.catalogId}`);
  const normalCatalog = normalCatalogs.find(item => item.id === entry.catalogId) ?? null;
  const sourceCommit=catalog.sourceCommit??bibliography.sourceCommit;
  const manuscripts = catalog.manuscripts.map(manuscript => {
    const normalPaper = normalPapers.find(paper => `preprints/${paper.path}` === manuscript.path && normalCatalog?.paperIds.includes(paper.id));
    return {...manuscript,
      sourceUrl:`https://github.com/openai/math/blob/${sourceCommit}/${manuscript.path}`,
      normalPaperId:normalPaper?.id ?? null};
  });
  const targetPaths = [...(entry.targetSourcePaths ?? [])];
  for (const id of entry.targetPaperIds ?? []) {
    const paper = normalPapers.find(item => item.id === id);
    if (!paper || !normalCatalog?.paperIds.includes(id)) throw new Error(`Unknown target paper ${id} in comic ${entry.catalogId}`);
    targetPaths.push(`preprints/${paper.path}`);
  }
  const targetPapers = [...new Set(targetPaths)].map(path => {
    const manuscript = manuscripts.find(item => item.path === path);
    if (!manuscript) throw new Error(`Unknown target source ${path} in comic ${entry.catalogId}`);
    return manuscript;
  });
  if (!['prototype','ready','published'].includes(entry.status)) throw new Error(`Invalid comic status: ${entry.catalogId}`);
  if (!entry.pages.length) throw new Error(`Comic ${entry.catalogId} has no images`);
  for (const page of entry.pages) {
    if (!(page.width>0 && page.height>0) || !page.alt ||
      ![page.png,...(page.webp===undefined?[]:[page.webp])].every(path => /^images\/comics\/[a-zA-Z0-9_./-]+$/.test(path) && !path.split('/').includes('..'))) {
      throw new Error(`Invalid comic image: ${entry.catalogId}`);
    }
  }
  if (entry.supplement.status !== 'approved' && entry.supplement.text !== null) {
    throw new Error(`Unapproved author supplement in comic ${entry.catalogId}`);
  }
  return {...entry, title:catalog.title, normalCatalog, targetPapers, manuscripts,
    relatedManuscripts:manuscripts.filter(item=>!targetPapers.some(target=>target.path===item.path)),
    officialCatalogUrl:`https://github.com/openai/math/blob/${sourceCommit}/CONTENTS.md`,
    fields:fields.filter(field => catalog.subject?field.title.en===catalog.subject.name:field.officialIds.includes(entry.catalogId))};
});

if (new Set(result.map(item => item.catalogId)).size !== result.length) {
  throw new Error('Duplicate comic catalogue numbers');
}
return result;
}

export const comics = resolveComics(entries);

// A prototype is built only by an explicit local opt-in; ordinary builds omit it.
export const visibleComics = (items,preview=false) => items.filter(item => item.status === 'published' ||
  (preview && ['prototype','ready'].includes(item.status)));
export const comicsForBuild = visibleComics(comics,process.env.COMICS_PREVIEW === '1');

const englishComics = resolveComics(entries.filter(entry => entry.english).map(entry => ({
  ...entry,
  imageLanguage:'en',
  status:entry.english.status,
  scope:entry.english.scope,
  verificationNote:entry.english.verificationNote,
  original:entry.english.original,
  pages:entry.english.pages,
  editorialNote:null,
  supplement:{status:'omitted',text:null},
})));
export const englishComicsForBuild = visibleComics(englishComics,process.env.COMICS_PREVIEW === '1');

// Official membership and order come from the shared catalogue, while the
// visible comics come only from this edition's registry and preview state.
function ranges(ids){const groups=[];for(const id of ids){const last=groups.at(-1);if(last&&Number(id)===Number(last.at(-1))+1)last.push(id);else groups.push([id]);}return groups.map(g=>g.length===1?g[0]:`${g[0]}–${g.at(-1)}`).join(' / ');}
const visibleComicIds = new Set([...comicsForBuild,...englishComicsForBuild].map(comic=>comic.catalogId));
// Use the editions referenced by this language or by the shared subject list.
function sourcesForComics(visible) {
 const ids=new Set(visible.map(c=>c.catalogId));
 const editions=new Set(fields.map(field=>field.officialOverview).filter(Boolean));
 for(const c of official.catalogs) if(ids.has(c.id)&&c.sourceCommit) editions.add(officialOverviewFor(c.sourceCommit));
 return official.catalogs.filter(c=>c.sourceCommit&&editions.has(officialOverviewFor(c.sourceCommit)));
}
const japaneseSources=sourcesForComics(comicsForBuild);
const englishSources=sourcesForComics(englishComicsForBuild);
function fieldsForComics(visible,sources) {
 const comicsById=new Map(visible.map(comic=>[comic.catalogId,comic]));
 return fields.map(field=>{
  const subject=sources.map(c=>c.subject).filter(s=>s?.name===field.title.en)
   .sort((a,b)=>a.sourceDate.localeCompare(b.sourceDate)).at(-1);
  const ids=subject
   ? [...subject.ids,...field.officialIds.filter(id=>!subject.ids.includes(id)&&visibleComicIds.has(id))]
   : field.officialIds;
  const comics=ids.map(id=>comicsById.get(id)).filter(comic=>comic?.fields.some(f=>f.id===field.id));
  return {...field,...(subject?{
   officialIds:ids,range:ranges(ids),page:subject.page,
   officialOverview:officialOverviewFor(subject.sourceCommit),
  }:{}),comics};
 });
}
export const comicFields = fieldsForComics(comicsForBuild,japaneseSources);
export const activeComicFields = comicFields.filter(field => field.comics.length > 0);
export const englishComicFields = fieldsForComics(englishComicsForBuild,englishSources);
export const activeEnglishComicFields = englishComicFields.filter(field=>field.comics.length>0);
const sourceLinks=sources=>[...new Map(sources.filter(c=>c.sourceCommit&&c.sourceCommit!==official.sourceCommit).map(c=>[c.sourceCommit,{date:c.sourceDate,overview:officialOverviewFor(c.sourceCommit)}])).values()];
export const additionalComicSources=sourceLinks(japaneseSources);
export const englishComicSources=sourceLinks(englishSources);
