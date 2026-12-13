"""Measure dvisvgm white citation rectangles. Reject all other anchor formats."""
import hashlib, json, math, re, sys
from pathlib import Path
from xml.etree import ElementTree as ET
from collections import Counter
X='{http://www.w3.org/1999/xlink}href'
S='{http://www.w3.org/2000/svg}'
def require(ok, msg):
    if not ok: raise ValueError(msg)
def transform(node,x,y,parent):
    while node in parent:
        attr=node.get('transform','')
        expr=list(re.finditer(r'(translate|scale)\(([^)]+)\)',attr))
        require(''.join(m[0] for m in expr)==attr,attr)
        for m in reversed(expr):
            a,b=map(float,m[2].split(','))
            if m[1]=='translate': x,y=x+a,y+b
            else: x,y=x*a,y*b
        node=parent[node]
    return x,y
def measure(source):
    data=Path(source).read_bytes()
    svgs=re.findall(r'<svg\b.*?</svg>',data.decode(),re.S)
    out={'htmlSha256':hashlib.sha256(data).hexdigest(),'figures':[]}
    summary=Counter()
    for item in svgs:
        if '<a ' not in item: continue
        require(' proof diagram"' in item[:300],item[:300])
        svg=ET.fromstring(item)
        require(svg.get('transform') is None,'Unexpected root transform')
        parents={child:n for n in svg.iter() for child in n}
        names={n.get('id') for n in svg.iter() if n.get('id')}
        vb=list(map(float,svg.get('viewBox').split()))
        x0,y0,w,h=vb
        require(w>0 and h>0,'Invalid viewBox')
        links=[]
        for a in svg.iter(S+'a'):
            url=a.get(X) or a.get('href')
            require(url and re.match(r'^https?:',url),url)
            require(all(n.tag in {S+'use',S+'rect',S+'a',S+'g'} for n in a.iter()),'Non-dvisvgm citation')
            rects=list(a.iter(S+'rect'))
            require(len(rects)==2 and rects[0].get('fill')=='#fff','Need white background and rule')
            def px(n):return tuple(float(n.get(k)) for k in ['x','y'])
            def box(n):
                x,y=px(n)
                l,t=transform(n,x,y,parents)
                r,b=transform(n,x+float(n.get('width')),y+float(n.get('height')),parents)
                return l,t,r,b
            l,t,r,b=box(rects[0]);lu,tu,ru,bu=box(rects[1])
            require(x0<=l<r<=x0+w and y0<=t<b<=y0+h,'Link outside viewBox')
            require(abs(l-lu)<1e-4 and abs(r-ru)<1e-4 and t<tu<bu<=b+1e-4,'Rule outside background')
            uses=list(a.iter(S+'use'))
            require(uses,'Missing glyphs')
            for u in uses:
                x,y=transform(u,*px(u),parents)
                require(l-.001<=x<=r+.001 and t-.001<=y<=b+.001,'Glyph outside background')
                require((u.get(X) or u.get('href',''))[1:] in names,'Dangling glyph')
            summary['glyphOrigins']+=len(uses)
            summary['links']+=1
            links.append(dict(url=url,x=(l-x0)/w,y=(t-y0)/h,width=(r-l)/w,height=(b-t)/h))
        require(links,'Missing links')
        summary['figures']+=1
        out['figures'].append(dict(id=svg.get('data-pdf-figure'),label=svg.get('aria-label'),viewBox=vb,preserveAspectRatio=svg.get('preserveAspectRatio','xMidYMid meet'),links=links))
    require(summary['figures']==data.count(b'class="proof-figure"'),'Missing figures')
    print(source,dict(summary))
    return out
if __name__=='__main__':
    result=measure(sys.argv[1])
    if sys.argv[2]=='compare':
        src=json.loads(Path(sys.argv[3]).read_text())
        require(src['htmlSha256']==result['htmlSha256'] and len(result['figures'])==len(src['figures']),'Stale comparison')
        deltas=[]
        for orig,fig in zip(src['figures'],result['figures']):
            require(orig['id']==fig['id'] and len(orig['links'])==len(fig['links']),'Different figures')
            for a,b in zip(orig['links'],fig['links']):
                require(a['url']==b['url'],'Different URLs')
                deltas.append(max(abs(a[k]-b[k])*fig['viewBox'][2+i%2] for i,k in enumerate(['x','y','width','height'])))
        print('Chrome rectangles vs dvisvgm, absolute max deviation in viewBox units',max(deltas),'over',len(deltas),'links')
        require(max(deltas)<0.1,'Difference >= 0.1 viewBox units')
    else: Path(sys.argv[2]).write_text(json.dumps(result,indent=2,ensure_ascii=False)+'\n')
