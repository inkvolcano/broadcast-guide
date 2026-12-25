/* one menu as SVG text; used by menu.js */
const HXI=['M9 0L1 6l8 6zM17 0L9 6l8 6z','M1 0l8 6-8 6zM9 0l8 6-8 6z','M7 0l7 6h-4v6H4V6H0z','M4 0l4 4H6v8H2V4H0zM12 12L8 8h2V0h4v8h2z','M0 4h6V0l6 6-6 6V8H0zM13 0h3v12h-3z','M4 0h6v6h4l-7 6-7-6h4z'];
const HXD=s=>{const C=i=>HXC[i],e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const seg=(cx,cy,r,q)=>Array.from({length:48},(_,i)=>{const a=i*7.5,u=v=>[cx+r*Math.cos(v*Math.PI/180),cy-r*Math.sin(v*Math.PI/180)].map(z=>z.toFixed(1)),b=q?0:r-13,w=v=>[cx+b*Math.cos(v*Math.PI/180),cy-b*Math.sin(v*Math.PI/180)].map(z=>z.toFixed(1)),h=((a+3.75-HXW)*1+360)%360;return`<path d="M${w(a)}L${u(a)} ${u(a+8)} ${w(a+8)}z" fill="hsl(${h} 85% 52%)"/>`}).join('');
 return`<defs><radialGradient id="gw"><stop stop-color="#fff"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="g1" x2="0" y2="1"><stop stop-color="#f1f2f2"/><stop offset=".5" stop-color="#d2d4d5"/><stop offset="1" stop-color="#e4e5e6"/></linearGradient><linearGradient id="g2" x2="0" y2="1"><stop stop-color="#c3d9ec"/><stop offset=".45" stop-color="#86aed2"/><stop offset="1" stop-color="#a9c8e2"/></linearGradient></defs><rect width="${s.W}" height="${s.H}" fill="${C(0)}"/>`
 +s.r.map(([x,y,w,h,c])=>c==1||c==2?`<rect x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="3" fill="url(#g${c})" stroke="#77797f"/>`:c==3?`<rect x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="3" fill="${C(3)}" stroke="#cbcdce"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C(c)}"/>`).join('')
 +s.l.map(([x,y,n,c])=>`<path d="M${n>0?x:x+.5} ${n>0?y+.5:y}${n>0?'h'+n:'v'+-n}" stroke="${C(c)}"/>`).join('')
 +(s.wh||[]).map(([x,y,r,q])=>seg(x,y,r,q)+(q?`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gw)"/>`:'')).join('')
 +(s.m||[]).map(([c,q])=>`<path d="${q.map(([x,y,w,h])=>`M${x} ${y}h${w}v${h}h${-w}z`).join('')}" fill="${C(c)}"/>`).join('')
 +(s.bl||[]).map(([x,y,w,h])=>`<rect x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="3" fill="#8fb8dd" stroke="#4a5f7a"/>`).join('')
 +(s.st||[]).map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5c6a7c"/><path transform="translate(${x+w/2-11} ${y+h/2-8})" d="M0 16l7-11 5 7 3-4 7 8z" fill="#aeb9c6"/>`).join('')
 +s.i.map(([k,x,y])=>`<path transform="translate(${x} ${y})" d="${HXI[k[1]]}" fill="${k[2]?'#b0b1b6':'#4d6f95'}"/>`).join('')
 +s.t.map(([x,y,w,h,t,c,b,z])=>`<text x="${x}" y="${y+h*(/[gjpqy,;()]/.test(t)?.78:1)}" font-size="${z}"${b?' font-weight="700"':''} ${t.length>1?`textLength="${w}" lengthAdjust="spacingAndGlyphs" `:''}fill="${C(c)}">${e(t)}</text>`).join('')};
const HXW=105;

/* the parts of a menu that can be clicked. [x,y,w,h, own text, label (list or box above it), kind, row number]
   kinds: s softkey, m More, n navigation at the top, k knob, l row of a list, b button in the menu */
const HXS=s=>{const T=s.t.filter(t=>t[4].trim()),mx=t=>t[0]+t[2]/2,my=t=>t[1]+t[3]/2,inn=(t,b)=>mx(t)>b[0]&&mx(t)<b[0]+b[2]&&my(t)>b[1]-1&&my(t)<b[1]+b[3]+1,cl=t=>t.replace(/\s+/g,' ').replace(/:$/,'').trim(),O=[];
 (s.b||[]).forEach((t,i)=>t&&O.push([7+113*i,258,103,36,t,'','s',i]));
 if(s.t.some(t=>t[4]=='More'&&t[1]>258))O.push([681,258,64,36,'More','','m',-1]);
 ['Back','Forward','Copy Up','Swap','Copy Dn'].forEach(q=>{const t=s.t.find(t=>t[4]==q&&t[1]<24&&t[0]>250);t&&O.push([t[0]-32,1,t[2]+38,24,q,'','n',-1])});
 const K=s.r.filter(r=>(r[4]==1||r[4]==2)&&r[0]>610&&r[1]>24&&r[1]<256&&r[3]>30||(r[4]==1&&r[0]>610&&r[1]<24&&r[3]>30));
 K.forEach(b=>{const t=T.filter(t=>inn(t,b)&&!/^\(.*\)$|^[-\d.%: ]+$/.test(t[4])).sort((a,c)=>Math.abs(a[1]-c[1])<6?a[0]-c[0]:a[1]-c[1]).map(t=>t[4]).join(' ');O.push([b[0],b[1],b[2],b[3],cl(t),'','k',-1])});
 const R=T.filter(t=>t[0]>620&&t[1]<256&&!K.some(b=>inn(t,b))),L=[];
 s.r.filter(r=>[4,5,6].includes(r[4])&&r[0]>610&&r[2]>60&&r[3]>8).sort((a,b)=>a[1]-b[1]).forEach(r=>{const g=L.at(-1);if(g&&r[1]<=g[1]+4)g[1]=Math.max(g[1],r[1]+r[3]);else L.push([r[1],r[1]+r[3]])});
 L.forEach(([a,b])=>{const h=R.filter(t=>my(t)<a+3&&my(t)>a-24).sort((p,q)=>q[1]-p[1])[0],lb=h?cl(h[4]):'',rows=[];R.filter(t=>my(t)>a+1&&my(t)<b+3).sort((p,q)=>p[1]-q[1]).forEach(t=>{const g=rows.at(-1);if(g&&Math.abs(g[0]-my(t))<6)g[1].push(t);else rows.push([my(t),[t]])});
  rows.forEach(([y,q],i)=>O.push([629,Math.round(y-7),98,14,cl(q.sort((a,c)=>a[0]-c[0]).map(t=>t[4]).join(' ')),lb,'l',i]))});
 s.r.filter(r=>(r[4]==1||r[4]==2)&&r[0]+r[2]<622&&r[1]>24&&r[1]+r[3]<258&&r[2]>=16&&r[3]>=13).forEach(b=>{const t=cl(T.filter(t=>inn(t,b)).sort((a,c)=>Math.abs(a[1]-c[1])<6?a[0]-c[0]:a[1]-c[1]).map(t=>t[4]).join(' ')),h=T.filter(t=>my(t)<b[1]+3&&my(t)>b[1]-60&&my(t)>26&&mx(t)>b[0]-20&&mx(t)<b[0]+b[2]+20&&!s.r.some(r=>(r[4]==1||r[4]==2)&&r[1]>24&&inn(t,r))).sort((p,q)=>q[1]-p[1])[0];O.push([b[0],b[1],b[2],b[3],t,h?cl(h[4]):'','b',-1])});
 return O};
/* which explanation belongs to a part: its label (=), its own text, or the rest (*). # stands for digits, * at the end for any ending. */
const HXF=(L,k,b)=>{const n=t=>t.replace(/\s+/g,' ').trim(),d=t=>n(t).replace(/\d+/g,'#'),t=n(b[4]),l=n(b[5]),m=(p,v)=>{if(!v||p=='*')return false;const a=p[0]=='*',z=p.endsWith('*'),c=p.slice(a?1:0,z?-1:undefined);return[v,d(v)].some(x=>a?z?x.includes(c):x.endsWith(c):z?x.startsWith(c):x==c)},
 tx=()=>L.find(i=>i.f?.some(p=>p[0]!='='&&m(p,t))),lb=()=>L.find(i=>i.f?.some(p=>p[0]=='='&&m(p.slice(1),l))),an=()=>L.find(i=>i.f?.includes('=*')),re=()=>L.find(i=>i.f?.includes('*'));
 return(b[6]=='l'?lb()||tx()||an():b[6]=='b'?lb()||tx():tx())||(b[6]=='n'||b[6]=='m'?undefined:re())};
