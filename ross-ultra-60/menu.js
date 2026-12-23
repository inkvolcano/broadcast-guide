/* Working copy of the DashBoard pages. The positions, sizes, colours and texts are in pages.js, measured in the pictures of the manual. */
{
const $=s=>document.querySelector(s),ON={},NAV=USN,GR={};NAV.forEach(([n,l])=>l.forEach(k=>GR[k]=n));
const MAN='https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite%20Ultra%2060/Manuals/Carbonite-Ultra-60-Manual%284890DR-110%29.pdf';
const pg=p=>[].concat(p).map(x=>`<a target="_blank" rel="noopener" style="color:#7fdedb" href="${MAN}#page=${x}">page ${x}</a>`).join(', '),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IT={};USM.forEach(t=>t.items.forEach(i=>{if(!i.go)return;[i.go.split('|')[0],...i.on||[]].forEach(k=>(IT[k]??=[]).push(i))}));
const X='<svg viewBox="0 0 10 6" preserveAspectRatio="none" aria-hidden="true" style="width:100%;height:100%;display:block"><path d="M0 0L10 6M10 0L0 6" stroke="#8b9098" vector-effect="non-scaling-stroke"/></svg>',IC={play:'M7 5l11 7-11 7z',back:'M15 5v14L5 12zM17 5h3v14h-3z',fwd:'M9 5v14l10-7zM4 5h3v14H4z',cue:'M18 5v14L8 12zM4 5h3v14H4z',eject:'M12 4l9 10H3zM3 16h18v3H3z',loop:'M4 8h9V4l6 6-6 6v-4H8v6h12v2H4z',once:'M3 10h9V5l9 7-9 7v-5H3z'},IN={play:'Play',back:'Step back',fwd:'Step forward',cue:'Re-cue',eject:'Eject',loop:'Loop',once:'Arrow'};
const tx=e=>e.includes('x',6)?X:e[4][0]=='@'?`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${IC[e[4].slice(1)]}"/></svg>`:esc(e[4]);
/* texts are a little smaller where they would not fit their button */
const fit1=(e,k=.53)=>{const L=e[4].split('\n');return Math.max(.62,Math.min(1,(e[2]-4)/(Math.max(...L.map(l=>l.length))*17*k),(e[3]-2)/(L.length*19.4)))};
let cur='fp',sel='',hot=-1;
/* the display on the front of the frame: front.js draws it, the arrows move it */
const FPS=U6F.start(),FP=()=>`<div class="fp"><canvas id="fpc" width="970" height="735" role="img" aria-label="Front display: ${U6F.NAME[FPS.s]}"></canvas><div class="js" role="group" aria-label="Mini-positioner">${[['up','Up','M12 6l7 10H5z'],['left','Left','M6 12l10-7v14z'],['press','Press',''],['right','Right','M18 12L8 5v14z'],['down','Down','M12 18L5 8h14z']].map(([k,n,p])=>`<button data-fp="${k}" class="j-${k}" aria-label="${n}">${p?`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${p}"/></svg>`:n}</button>`).join('')}</div></div>`;
/* which explanation belongs to a part: by its own text, its place (at), the heading above it (^), the label next to it (=), or the rest (*) */
const mid=e=>e[0]+e[2]/2,above=(k,e,h)=>USP[k].t.some(t=>t[4]==h&&t[1]<e[1]&&Math.abs(mid(t)-mid(e))<Math.max(t[2],e[2])/2),inside=(a,e)=>{const y=e[1]+e[3]/2;return mid(e)>a[0]&&mid(e)<a[2]&&y>a[1]&&y<a[3]};
const find=(k,txt,lab,e)=>{txt=txt.replace(/\s+/g,' ').trim();const L=IT[k]||[];return (txt&&L.find(i=>i.f?.some(f=>!'=^'.includes(f[0])&&f!='*'&&(f.endsWith('*')?txt.startsWith(f.slice(0,-1)):f==txt)))||L.find(i=>i.at?.[k]&&inside(i.at[k],e))||L.find(i=>i.f?.some(f=>f[0]=='^'&&above(k,e,f.slice(1))))||L.find(i=>i.f?.some(f=>f[0]=='='&&f.slice(1)==lab))||L.find(i=>i.f?.includes('*')))?.go||''};
/* choices that exclude each other: same row or column, touching, one of them on */
const groups={};const grp=k=>groups[k]??=(()=>{const b=USP[k].b,g=b.map((_,i)=>i),r=i=>g[i]==i?i:g[i]=r(g[i]),norm=e=>e[6]===0||e[6]===1;b.forEach((a,i)=>b.forEach((c,j)=>{if(j<=i||!norm(a)||!norm(c)||a[5]!=c[5]&&USR[k]!='all')return;if(Math.abs(a[2]-c[2])>4||Math.abs(a[3]-c[3])>4)return;const row=Math.abs(a[1]-c[1])<4&&Math.min(Math.abs(a[0]+a[2]-c[0]),Math.abs(c[0]+c[2]-a[0]))<14,col=Math.abs(a[0]-c[0])<4&&Math.min(Math.abs(a[1]+a[3]-c[1]),Math.abs(c[1]+c[3]-a[1]))<14;if(row||col)g[r(j)]=r(i)}));return b.map((e,i)=>norm(e)?b.map((_,j)=>j).filter(j=>r(j)==r(i)&&norm(b[j])):[i])})();
const goTo=(k,e,H)=>{const t=e[4].replace(/\s+/g,' ').trim(),m=UST[k]||{},v=m[t]??(e[1]>H*.86?m['_'+t]:null)??m['='+e[5]]??m[Object.keys(m).find(h=>h[0]=='^'&&above(k,e,h.slice(1)))];return v&&USP[v]?v:''};
function nav(){$('#nav').innerHTML=`<div class="g">${NAV.map(([n,l])=>`<button data-s="${l[0]}" aria-current="${GR[cur]==n}">${n}</button>`).join('')}</div><div>${NAV.find(q=>q[0]==GR[cur])[1].map(k=>`<button data-s="${k}" aria-current="${cur==k}">${k=='fp'?'Front display':USP[k].n}</button>`).join('')}</div>`;}
function draw(){
 if(cur=='fp')return drawFP();
 const s=USP[cur],W=s.W,H=s.H,out=[],po=(x,y,w,h)=>`left:${x/W*100}%;top:${y/H*100}%;width:${w/W*100}%;height:${h/H*100}%`;fz=e=>{const f=e[4]&&e[4][0]!='@'?fit1(e):1;return f<1?`font-size:calc(var(--f)*${f.toFixed(2)});`:''};let n=0;
 const st=ON[cur]??=s.b.map(e=>e[6]===1);
 s.bar.forEach(([y,h])=>out.push(`<div class="bar" style="top:${y/H*100}%;height:${h/H*100}%"></div>`));
 const hd=e=>out.push(`<div class="hd" style="${po(...e)}${e[4]?';background:'+e[4]:''}"></div>`);s.h.filter(e=>e[3]>7).forEach(hd);
 if(s.T)out.push(`<div class="T" style="height:${26/H*100}%">${esc(s.T)}</div>`);
 const btn=(e,c,inner,i,to,x='')=>out.push(`<button data-n="${n}" class="${c}${hot==n++?' hot':''}" style="${po(e[0],e[1],e[2],e[3])};${x}" data-i="${i}" data-to="${to}"`+(inner&&!/^<svg/.test(inner)?'':` aria-label="${esc(e[4][0]=='@'?IN[e[4].slice(1)]:e[5]||'Field')}"`)+`>${inner}</button>`);
 [...s.v].sort((a,b)=>b[2]*b[3]-a[2]*a[3]).forEach(e=>{if(!e[4]&&e[2]*e[3]>12000&&!e.includes('x',6))out.push(`<div class="bx" style="${po(...e)}"></div>`);else btn(e,'val',tx(e),find(cur,e[4],e[5],e),goTo(cur,e,H),fz(e))});
 s.h.filter(e=>e[3]<8).forEach(hd);
 s.b.map((e,j)=>[e,j]).sort((a,b)=>b[0][2]*b[0][3]-a[0][2]*a[0][3]).forEach(([e,j])=>{const col=typeof e[6]=='string',lum=col?[1,3,5].reduce((a,i)=>a+parseInt(e[6].slice(i,i+2),16)*[.3,.59,.11][(i-1)/2],0):0;
  btn(e,(st[j]?'on':'')+(e.includes('d',7)?' dim':''),tx(e),find(cur,e[4],e[5],e),goTo(cur,e,H),(col?`${e[2]<24&&e[2]==e[3]&&e[6]!='#de0000'?'border-radius:50%;':''}background:${e[6]};color:${lum>150?'#111':'#fff'};`:'')+(e[7]>0&&e[4].length<9?`font-size:calc(var(--f)*${Math.min(1.8,e[7]/17).toFixed(2)});`:fz(e)));out[out.length-1]=out[out.length-1].replace('<button ',`<button data-b="${j}" `)});
 (s.q||[]).forEach(([x,y,w,h],i,L)=>out.push(`<div class="pt" style="${po(x,y,w,h)};${i==L.length-1?'clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)':i==L.length-2?'border-radius:50%':w>50&&h>50?'clip-path:polygon(0 0,100% 0,0 100%)':''}"></div>`));
 s.s.forEach(e=>{const [x,y,w,h,ky,lab]=e,c=s.c.filter(c=>c[0]>x&&c[0]-x<170&&c[1]>y-60&&c[1]<y+h+60).sort((a,b)=>a[0]-b[0]).filter((c,_,l)=>c[0]-l[0][0]<12).sort((a,b)=>a[1]-b[1]),x1=c[0]?c[0][0]+c[0][2]+2:x+w+6,y0=Math.min(y,c[0]?c[0][1]-c[0][2]-2:y),y1=Math.max(y+h,c[1]?c[1][1]+c[1][2]+2:0),w2=x1-x+4,h2=y1-y0;let g=`<path d="M4 ${y-y0}h${w}v${h}h${-w}z" fill="#191b1c"/>`;
  if(c.length>1){const a=c[0][1]+c[0][2]-y0+8,b=c[1][1]-c[1][2]-y0-8,q=c[0][0]-x+4;for(let i=0;i<17;i++){const l=6+Math.abs(i-8)*.9;g+=`<path d="M${q-l} ${a+i*(b-a)/16}h${2*l}" stroke="${i==8?'#fff':'#8b8e94'}" stroke-width="2"/>`}c.slice(0,2).forEach((z,i)=>{const r=z[2]*.86,yy=z[1]-y0;g+=`<circle cx="${q}" cy="${yy}" r="${r}" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M${q-r*.55} ${yy}h${r*1.1}${i?'':`M${q} ${yy-r*.55}v${r*1.1}`}" stroke="#fff" stroke-width="2.4"/>`})}
  const kh=52,kt=Math.max(0,Math.min(ky-y0-kh/2-14,h2-kh)),km=kt+kh/2;g+=`<path d="M1 ${kt}h${w+6}v${kh}h${-w-6}z" fill="#949aa5"/><path d="M1 ${kt+kh-8}h${w+6}v8h${-w-6}z" fill="#70757f"/><path d="M4 ${km}h${w}" stroke="#fff" stroke-width="3"/>`;
  btn([x-4,y0,w2,h2,'',lab],'sl',`<svg viewBox="0 0 ${w2} ${h2}" preserveAspectRatio="none" aria-hidden="true">${g}</svg>`,find(cur,lab,lab,e),'')});
 /* a label that stands before a button or field ends just before it, whatever font the visitor has */
 const box=[...s.b,...s.v];
 s.t.forEach(([x,y,w,h,t,fl])=>{const cy=y+h/2,big=h>24?Math.min(1.8,h/17):.9;if(fl=='l'||fl=='d'&&0){out.push(`<div class="lb l n" style="left:${x/W*100}%;top:${cy/H*100}%">${esc(t)}</div>`);return}
  const r=box.find(e=>e[0]>=x+w-6&&e[0]-x-w<26&&Math.abs(e[1]+e[3]/2-cy)<e[3]/2+4),l=!r&&box.find(e=>Math.abs(e[0]-x)<9&&e[1]>y&&e[1]-y-h<14&&e[2]>w)||s.h.some(e=>cy>e[1]&&cy<e[1]+e[3]&&x-e[0]<16&&e[2]>150),end=r?Math.max(x+w,r[0]-5):0,k=Math.max(.6,Math.min(big,(r?Math.min(w+12,end-2):w+10)/(t.length*17*.55)));
  out.push(`<div class="lb${r?' r':l?' l':''}${fl=='d'?' dim':''}" style="${r?`right:${(W-end)/W*100}%`:`left:${(l?x:x+w/2)/W*100}%`};top:${cy/H*100}%;font-size:calc(var(--f)*${k.toFixed(2)})">${esc(t)}</div>`)});
 if(s.l)out.push(`<svg class="wl" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path fill="#000" d="${s.i.map(([x,y,w,h])=>`M${x} ${y}h${w}v${h}h${-w}z`).join('')}"/><path stroke="#fff" stroke-width="1.6" d="${s.l.map(([x,y,n,v])=>`M${x} ${y}${v?'v':'h'}${n}`).join('')}"/></svg>`);
 const sx=$('#st').scrollLeft,pop=W<1300&&!s.T;
 nav();
 const fit=Math.min(1,W/1150);$('#st').style.maxWidth=Math.round(Math.max(480,fit*1200))+'px';
 $('#st').innerHTML=`<div class="p" style="aspect-ratio:${W}/${H};min-width:${Math.round(Math.min(1100,W*.62))}px;--f:${17/W*100}cqw">${out.join('')}</div>`;$('#st').scrollLeft=sx;
 $('#cap').textContent=`Drawn after the picture on page ${s.p} of the Ultra 60 User Manual, with its values. ${pop?'':'Wide empty areas are left out. '}${USNOTE[cur]||''}`;
 const i=(IT[cur]||[]).find(i=>i.go==sel);
 $('#ex').innerHTML=i?`<b>${i.n}</b><p>${i.what}</p>${i.opts?`<p>${i.opts}</p>`:''}${i.warn?`<i>${i.warn}</i>`:''}<small>Manual ${pg(i.p)}</small>`:hot>=0?`<b>${s.n}</b><p>The manual shows this part in the picture, but does not explain it at this page.</p><small>Manual ${pg(s.p)}</small>`:`<b>${s.n}</b><p>Click a part of the page to read what it does.</p>`;size()}
function drawFP(){nav();const ed=FPS.s=='edit';$('#st').style.maxWidth='620px';$('#st').innerHTML=FP();U6F.draw($('#fpc').getContext('2d'),970,735,FPS);
 $('#cap').textContent=(FPS.s=='home'?"Start screen, drawn after Ross's product photo, with the default address of the frame.":`Drawn after the picture on page ${U6F.PAGE[FPS.s]} of the Ultra 60 User Manual, with its values.`)+' Move with the arrows and press the middle, or click a button on the display.';
 const i=(IT.fp||[]).find(i=>i.go.split('|')[1]==FPS.s);$('#ex').innerHTML=`<b>${i.n}</b><p>${i.what}</p>${i.opts?`<p>${i.opts}</p>`:''}${FPS.t?`<i>${FPS.t}</i>`:i.warn?`<i>${i.warn}</i>`:''}<small>Manual ${pg(i.p)}</small>`;size()}
const fpDo=k=>{U6F.step(FPS,k);const a=document.activeElement?.dataset?.fp;cur='fp';draw();if(a)$(`[data-fp="${a}"]`)?.focus({preventScroll:true})};
const size=()=>parent!=window&&parent.postMessage({sim:{h:document.body.offsetHeight,state:{fp:{...FPS}}}},'*'),show=(s,i='')=>{cur=s;if(s=='fp'){const k=i.split('|')[1];if(k&&U6F.BT[k])U6F.go(FPS,k);sel=i;draw();return}sel=i;hot=-1;draw();if(i){const b=[...$('#st').querySelectorAll('[data-i]')].find(b=>b.dataset.i==i);b?.classList.add('hot');b?.scrollIntoView?.({block:'nearest',inline:'center'})}};
document.addEventListener('click',e=>{if(e.target.id=='fpc'){const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*194,y=(e.clientY-r.top)/r.height*147,j=U6F.BT[FPS.s].findIndex(b=>x>b[1]&&x<b[1]+b[3]&&y>b[2]&&y<b[2]+b[4]);if(j>=0){FPS.i=j;fpDo('press')}return}
 const t=e.target.closest('button');if(!t)return;const d=t.dataset;if(d.fp)return fpDo(d.fp);if(d.s){const k=document.activeElement==t;show(d.s);if(k)[...document.querySelectorAll('nav [data-s]')].find(b=>b.dataset.s==d.s)?.focus();return}
 if(d.to&&d.to!=cur)return show(d.to);hot=+d.n;sel=d.i;
 if(d.b!=null){const j=+d.b,g=grp(cur)[j],s=ON[cur],b=USP[cur].b,was=g.filter(q=>b[q][6]===1).length;if(typeof b[j][6]!='string'){if(was==1&&g.length>1)g.forEach(q=>s[q]=q==j);else if(was>1||USTG[cur]?.includes(b[j][4].replace(/\s+/g,' ')))s[j]=!s[j]}}
 draw();$('#st').querySelector(`[data-n="${hot}"]`)?.focus({preventScroll:true})});
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go){const s=String(g.go).split('|')[0];if(USP[s]||s=='fp')show(s,g.go)}if(g?.act){const [a,b]=String(g.act).split(':');if(a=='fp')b=='home'?show('fp','fp|home'):fpDo(b)}});
addEventListener('resize',size);draw();document.fonts?.ready.then(size);
}
