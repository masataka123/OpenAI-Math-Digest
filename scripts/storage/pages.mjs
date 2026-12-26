// Both publishers require the same Pages deployment evidence before cleanup.
export async function verifyPages(repository,commit,fetcher){
 if(!/^[\w.-]+\/[\w.-]+$/.test(repository)||!/^[0-9a-f]{40}$/.test(commit))throw Error('Invalid GitHub repository or commit.');
 const api=`https://api.github.com/repos/${repository}`;
 const data=await(await fetcher(`${api}/actions/runs?head_sha=${commit}&event=push&per_page=100`)).json();
 const matches=(data.workflow_runs??[]).filter(run=>run.head_sha===commit&&run.event==='push'&&run.head_branch==='main'&&run.path==='.github/workflows/pages.yml'&&run.name==='Build and deploy OpenAI Math Digest');
 const current=matches.sort((a,b)=>b.id-a.id)[0];
 if(!current||current.status!=='completed'||current.conclusion!=='success')throw Error('The target commit has no successful Pages workflow. Retry verify after its deployment completes.');
 const jobs=await(await fetcher(`${api}/actions/runs/${current.id}/jobs?per_page=100`)).json();
 if(!['build','deploy'].every(name=>(jobs.jobs??[]).some(job=>job.name===name&&job.status==='completed'&&job.conclusion==='success')))throw Error('The target workflow does not have successful build and deploy jobs.');
 return {id:current.id,url:current.html_url,commit,status:current.status,conclusion:current.conclusion,checkedAt:new Date().toISOString()};
}
