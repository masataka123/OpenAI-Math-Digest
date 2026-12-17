// Both editions load the same reader and a single set of 71 illustrations.
function start(){
const media=Object.fromEntries(Object.keys(D.labels).map(key=>[key,'../../folio/images/'+key+'.webp?v=1.1']))
const en=document.documentElement.lang==='en'
const t=(ja,english)=>en?english:ja
const quote=value=>en?'“'+value+'”':'「'+value+'」'
const params=new URLSearchParams(location.search)
const $=id=>document.getElementById(id),one=id=>D.people.find(c=>c.id===id),district=id=>D.districts.find(c=>c.id===id)
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const html=(id,content)=>{$(id).innerHTML=content}
const img=(k,lazy=true)=>'<img '+(lazy?'loading="lazy" ':'')+'decoding="async" src="'+media[k]+'" alt="'+D.labels[k].replaceAll('"','&quot;')+'">'
const photo=(k,set='all',caption=false)=>'<button class="picture" data-photo="'+k+'" data-set="'+set+'">'+img(k,true)+'<b>'+icon('zoom')+'</b>'+(caption?'<span>'+D.labels[k]+'</span>':'')+'</button>'
const jump=(p,face=false)=>'<button class="link" data-person="'+p+'">'+(face?img(p+'-mini'):'')+one(p).name+'</button>'
const street=id=>'<button class="link" data-district="'+id+'">'+district(id).name+icon('arr')+'</button>'
const groups={[t('街の風景','Cityscapes')]:D.districts.flatMap(d=>d.art).filter(k=>!D.life.includes(k)),[t('暮らし','Daily life')]:D.life}
Object.values(D.styles).forEach((s,i)=>groups[s]=D.people.map(p=>p.art[i]))
const covers=D.covers
const galleries={all:['map',...Object.values(groups).flat()],covers,life:D.life,map:['map'],...Object.fromEntries([...D.people,...D.districts].map(d=>[d.id,d.art]))}
const sw=(options,current,attr)=>options.map((label,i)=>'<button data-'+attr+'="'+i+'" aria-pressed="'+(current===i)+'">'+label+'</button>').join('')
let slide=0,person=D.people[0],style=0,group=0,images=[],idx=0
function hero(i){
 slide=(i+covers.length)%covers.length
 const k=covers[slide];$('cover').src=media[k];$('cover').alt=D.labels[k]
 $('scene').innerHTML='<em>0'+(slide+1)+' / 06</em>'+D.labels[k];$('scene').dataset.photo=k;$('scene').dataset.set='covers'
}
$('prev').onclick=()=>hero(slide-1);$('next').onclick=()=>hero(slide+1)
hero(0)
html('faces',D.people.map(p=>'<button data-face="'+p.id+'">'+img(p.id+'-mini')+'<span>'+p.name+'</span></button>').join(''))
function portrait(){
 html('portrait',photo(person.art[style],person.id))
 $('formats').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===style))
}
function profile(id){
 person=one(id);const p=person,[job,place,bio,more,n]=bios[id],d=D.districts.find(d=>d.people.includes(id))
 const call=D.calls.find(c=>c[0]===D.people[0].name&&c[1]===p.name)
 const height=p.height_cm+' cm'+(p.ear_height_cm?t('（耳先まで '+p.ear_height_cm+' cm）',' ('+p.ear_height_cm+' cm to the tips of the ears)'):'')
 document.querySelectorAll('[data-face]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.face===id))
 html('profile','<div class="portraitcol"><div id="portrait"></div><div class="switch" id="formats">'+sw(Object.values(D.styles),style,'style')+'</div></div>'+
 '<div class="bio"><div class="job">'+job+'</div><h3>'+p.name+'</h3><div class="fullname">'+p.full_name+'</div><blockquote>'+quote(p.quotes[n])+'</blockquote><p>'+bio+'</p><p>'+more+'</p>'+
 '<dl><dt>'+t('身長','Height')+'</dt><dd>'+height+'</dd><dt>'+t('一人称','First-person pronoun in Japanese')+'</dt><dd>'+p.pronoun+'</dd>'+
 (call?'<dt>'+t('リーフェから','Riefe calls me')+'</dt><dd>'+call[2]+'</dd>':'')+
 '<dt>'+t('ゆかりの場所','Where to find me')+'</dt><dd>'+place+t('　',' · ')+street(d.id)+'</dd></dl>'+
 '<div class="links"><button class="link" data-ties="'+p.id+'">'+t('交友録を読む','Explore connections')+icon('arr')+'</button>'+
 (p.id==='char04'?'<a class="link" href="../character/">'+t('リーフェの紹介ページへ','More about Riefe')+icon('arr')+'</a>':'')+'</div></div>')
 portrait()
}
profile(one(params.get('person'))?.id??person.id)
html('mapframe','<div class="atlas">'+photo('map','map')+'</div>')
const atlas=$('mapframe').querySelector('.atlas')
for(const d of D.districts){
 const pin=document.createElement('button')
 pin.className='pin'
 pin.dataset.district=d.id
 pin.setAttribute('aria-label',d.name)
 pin.textContent=en?d.name.replace(/ District$/,''):d.name
 pin.style.left=d.pin[0]+'%'
 pin.style.top=d.pin[1]+'%'
 atlas.append(pin)
}
function sceneCard(k){
 const {note,area,cast}=D.scenes[k]
 const title=cast.reduce((text,name)=>text.replace(name,'<span>'+name+'</span>'),D.labels[k])
 return '<figure class="moment">'+photo(k,'life')+'<figcaption><small>'+district(area).name+'</small><h4>'+title+'</h4><p>'+note+'</p></figcaption></figure>'
}
html('streets',D.districts.map(d=>'<button data-district="'+d.id+'" class="street">'+img(d.art[0],true)+'<div><small>'+d.direction+'</small><h3>'+d.name+'</h3>'+icon('arr')+'</div><span>'+walks[d.id][0]+'</span></button>').join(''))
function visit(id){
 const d=district(id),w=walks[id]
 html('visit',photo(d.art[0],id)+'<div class="reading"><div class="job">'+d.direction+t('　／　',' / ')+w[0]+'</div><h2 id="district-title">'+d.name+'</h2><p>'+w[1]+'</p><h3>'+w[2]+'</h3><p>'+w[3]+'</p><p class="route">'+w[4]+'</p><div class="scenes">'+d.art.slice(1).map(k=>photo(k,id,true)).join('')+'</div><div class="links">'+d.people.map(p=>jump(p,true)).join('')+'</div>'+sceneCard(d.scene)+'</div>')
 for(const pic of $('visit').querySelectorAll('img'))pic.loading='eager'
 $('district').showModal();$('district').scrollTop=0
}
for(const p of D.people)$('filter').add(new Option(p.name,p.id))
function friends(){
 const id=$('filter').value
 html('pairs',ties.filter(t=>!id||t[0].includes(id)).map(([ids,title,body])=>'<article><div class="links">'+ids.map(p=>jump(p,true)).join('')+'</div><h3>'+title+'</h3><p>'+body+'</p></article>').join(''))
 html('calls',D.calls.filter(([a,b])=>!id||[a,b].includes(one(id).name)).map(([a,b,c])=>'<div>'+a+' → '+b+' <strong>'+quote(c)+'</strong></div>').join(''))
}
friends();$('filter').onchange=friends
html('historical',photo(D.history,'university')+'<h3>'+t('大書庫から、学問の街へ','From the Great Library to a city of learning')+'</h3><p>'+t('今では街のあちこちから見える時計塔。そのふもとにある大学の始まりは、戦争のさなかに集まった知識を後の世に残すための、大きな書庫だった。','Today you can see the clock tower from all over Folio. The university at its foot began as a great library, built to preserve the knowledge gathered during the war for generations to come.')+'</p>')
html('ages',D.timeline.map(([title,line],i)=>'<li><small>0'+(i+1)+'</small><div><h3>'+title+'</h3><p>'+line+t('。','')+'</p></div></li>').join(''))
function gallery(active){
 group=active
 const keys=Object.keys(groups);galleries.gallery=groups[keys[group]]
 html('categories',sw(keys,group,'group'))
 let previous
 html('prints',galleries.gallery.map(k=>{
  const scene=D.scenes[k]
  if(!scene)return photo(k,'gallery',true)
  const heading=previous===scene.series?'':'<h3 class="series">'+scene.series+'</h3>'
  previous=scene.series
  return heading+sceneCard(k)
 }).join(''))
 $('prints').className=group>=2?'art':''
}
gallery(0)
const fit=()=>{$('canvas').classList.remove('big');$('magnify').textContent=t('拡大','Zoom in')}
function show(i){
 idx=(i+images.length)%images.length;const k=images[idx];fit()
 $('full').src=media[k];$('caption').textContent=$('full').alt=D.labels[k];$('counter').textContent=(idx+1)+' / '+images.length
 $('left').hidden=$('right').hidden=images.length===1
 if(!$('viewer').open)$('viewer').showModal()
}
$('left').onclick=()=>show(idx-1);$('right').onclick=()=>show(idx+1)
$('full').onclick=$('magnify').onclick=()=>{
 const c=$('canvas');if(c.classList.contains('big')){fit();return}
 c.classList.add('big');$('magnify').textContent=t('全体','Fit');c.scrollLeft=(c.scrollWidth-c.clientWidth)/2;c.scrollTop=(c.scrollHeight-c.clientHeight)/2
}
document.addEventListener('keydown',e=>{
 if($('viewer').open){
 if(e.key==='ArrowLeft')show(idx-1)
 if(e.key==='ArrowRight')show(idx+1)
 }else if(e.key==='/'&&!document.querySelector('dialog[open]')){e.preventDefault();$('find').click()}
})
const entries=[]
for(const p of D.people){
 const d=D.districts.find(d=>d.people.includes(p.id))
 entries.push([t('人物帳','People'),p.name,bios[p.id][0],'person',p.id,[p.full_name,p.pronoun,p.height_cm,...bios[p.id],...p.quotes,d.name,...D.calls.filter(a=>a[1]===p.name).map(a=>a[2])]])
}
for(const d of D.districts)entries.push([t('街歩き','Districts'),d.name,walks[d.id][0],'district',d.id,[...walks[d.id],d.places,d.direction,...d.art.map(k=>D.labels[k]),...d.people.map(p=>one(p).name)]])
for(const [ids,title,body] of ties)entries.push([t('交友録','Friends'),title,body,'ties',ids[0],ids.map(id=>one(id).name)])
for(const [i,[title,line]] of D.timeline.entries())entries.push([t('歴史','History'),title,line,'age',i,[]])
for(const k of D.life){
 const {series,note,area,cast}=D.scenes[k]
 entries.push([t('暮らし','Daily life'),D.labels[k],[district(area).name,...cast].join(t('　',' · ')),'photo',k,[series,note]])
}
entries.push([t('街歩き','Districts'),t('フォリオの絵地図','Illustrated map of Folio'),t('六つの地区と水路','Six districts and their waterways'),'photo','map',[$('city').querySelector('.maprow').innerText]])
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,t=>String.fromCharCode(t.charCodeAt(0)+96))
function search(){
 const words=norm($('q').value.trim()).split(/\s+/)
 const matches=entries.filter(r=>words.every(w=>norm([r[1],r[2],...r[5]].join(' ')).includes(w)))
 html('results',matches.length?matches.map(([type,title,sub,attr,value])=>'<button data-'+attr+'="'+value+'"><small>'+type+'</small><strong>'+title+'</strong><span>'+sub+'</span></button>').join(''):'<p>'+t('該当する項目がありません。短い言葉でお試しください。','No matches. Try a shorter search term.')+'</p>')
 $('results').scrollTop=0
}
$('find').onclick=()=>{$('q').value='';search();$('finder').showModal();$('q').focus()}
$('q').oninput=search
$('q').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('results').querySelector('button')?.click()}
const go=el=>{el.scrollIntoView({block:'start'});el.tabIndex=-1;el.focus({preventScroll:true})}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b){if(e.target.tagName==='DIALOG'&&!inside(e))e.target.close();return}
 const a=b.dataset
 if('close'in a){b.closest('dialog').close();return}
 if(b.closest('#results'))$('finder').close()
 if(a.photo){images=galleries[a.set||(a.photo==='map'?'map':D.scenes[a.photo]?'life':'all')];show(images.indexOf(a.photo))}
 if(a.district)visit(a.district)
 if(a.face){profile(a.face);if(window.innerWidth<=760)go($('profile'))}
 if(a.person){$('district').close();profile(a.person);go($(window.innerWidth<=760?'profile':'people'))}
 if(a.style){style=+a.style;portrait()}
 if(a.ties){$('filter').value=a.ties;friends();go($('ties'))}
 if(a.age)go($('ages').children[+a.age])
 if(a.group){gallery(+a.group);$('categories').children[group].focus({preventScroll:true})}
})
function inside(e){const r=e.target.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
const links=[...document.querySelectorAll('nav a')]
function mark(){
 const current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=155).pop()
 for(const a of links)a.classList.toggle('active',a===current)
}
window.addEventListener('scroll',mark,{passive:true});mark()
const language=document.querySelector('.language')
language.addEventListener('click',()=>{
 const target=new URL(language.href)
 target.hash=document.querySelector('nav a.active')?.hash??''
 if(target.hash==='#people')target.searchParams.set('person',person.id)
 else target.search=''
 language.href=target.href
})
}
start()
