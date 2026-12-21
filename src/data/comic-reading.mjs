// Dates are calendar dates in Japan. The thresholds follow the creator's
// model-switching convention, not the model used for publication checks.
export function comicCredit(reading, lang) {
  if (!reading) throw Error('Missing comic reading metadata');
  const {createdOn, fileDate, publishedOn, model} = reading;
  if (model !== undefined && (typeof model !== 'string' || !model.trim()))
    throw Error('Invalid comic model');
  const date = createdOn ?? fileDate ?? publishedOn ?? reading.registeredOn;
  if (!['general','graduate'].includes(reading.audience)) throw Error('Invalid audience');
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date)
    throw Error('Invalid comic date: ' + date);
  const estimate = date >= '2026-12-11' ? 'GPT-6.3 Astra'
    : date >= '2026-11-17' ? 'GPT-6.2 Sol' : 'GPT-6.1 Sol';
  const ja = lang === 'ja';
  const day = new Intl.DateTimeFormat(ja ? 'ja-JP' : 'en-US',
    {dateStyle:'long', timeZone:'UTC'}).format(new Date(date));
  const label = createdOn ? (ja?'制作日':'Created')
    : fileDate ? (ja?'制作日（推定）':'Estimated creation date')
    : publishedOn ? (ja?'初掲載日':'First published') : (ja?'登録日':'Registered');
  return {date, dateText:label+' '+day, modelText:model || estimate+(ja?'（推定）':' (estimated)')};
}

// One entry per catalog and audience. In particular A/B starts at A.
export function comicPools(comics) {
  const pools = {general:[], graduate:[]};
  for (const comic of comics) {
    for (const audience of Object.keys(pools)) {
      const index = comic.pages.findIndex(page => page.reading.audience === audience);
      if (index !== -1) pools[audience].push([comic.catalogId, index+1]);
    }
  }
  return pools;
}

export function pickComic(pool, history, current, random = Math.random) {
  const choices = pool.filter(([id]) => id !== current);
  const fresh = choices.filter(([id]) => !history.includes(id));
  const next = fresh.length ? fresh : choices.filter(([id]) => id !== history.at(-1));
  const options = next.length ? next : choices;
  return options[Math.floor(random()*options.length)];
}
