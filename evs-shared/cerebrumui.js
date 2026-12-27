/* Working copies of EVS Cerebrum device screens (Neuron boards), drawn as SVG.
   A board gives CEF.board({nav,screens,text}). page:fn writes a page as text (for more than one manual); own:1 on a screen = it draws its own title bar. A screen: {id,n,p,what,w,h,min,dlg,draw(d)} (pz = larger choice lists on a big screen). draw() places the parts with the helpers below, in the pixel sizes of the manual's picture.
   text[key] = [name, what it does, 'choice|choice', search words]. The settings list of the guide holds every key that a screen really shows. */
window.CEF=(()=>{
const FONT='Tahoma,Verdana,"DejaVu Sans","Open Sans",Roboto,Arial,sans-serif',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const OL='#a2b800',PK='#f4b3bb',GN='#8fc843',OR='#f28123',GB='#b9b9b9';
let B,TX={};
const board=o=>{B=o;TX=o.text;B.by=Object.fromEntries(o.screens.map(s=>[s.id,s]));return o};
/* ---------- drawing kit ---------- */
function kit(S,sc){
 let out='',n=0;const used=[];const V=S.v;
 const use=k=>{if(k&&!used.includes(k)){if(!TX[k])console.error('no text for',k,'in',sc.id);used.push(k)}};
 const d={S,sc,used,get html(){return out},raw:s=>{out+=s},id:()=>sc.id+':'+n++,
  r(x,y,w,h,f,s,rx=0,sw=1){out+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw}"`:''}/>`},
  l(p,c='#fff',w=1,x=''){out+=`<polyline points="${p.map(q=>q.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`},
  c(x,y,r,f,s,sw=1){out+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw}"`:''}/>`},
  t(x,y,s,o={}){const z=o.z||11,q=o.w&&String(s).length*z*(o.b?.66:.58)>o.w?` textLength="${o.w}" lengthAdjust="spacingAndGlyphs"`:'';out+=`<text x="${x}" y="${y}" font-size="${z}" fill="${o.c||'#fff'}" text-anchor="${o.a||'start'}" dominant-baseline="central"${o.b?' font-weight="700"':''}${o.v?` transform="rotate(${o.v} ${x} ${y})"`:''}${q}>${esc(s)}</text>`},
  /* lines of text that wrap */
  p(x,y,w,s,o={}){const z=o.z||11,m=Math.floor(w/(z*.55));let L=[],a='';for(const q of String(s).split(' ')){if((a+' '+q).trim().length>m){L.push(a.trim());a=q}else a+=' '+q}L.push(a.trim());L.forEach((q,i)=>d.t(o.a=='middle'?x+w/2:x,y+i*z*1.35,q,o));return L.length*z*1.35},
  hot(x,y,w,h,name,a,o={}){out+=`<g class="z" role="button" tabindex="${o.t??0}" data-a="${esc(a)}" aria-label="${esc(name)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`},
  help(x,y,w,h,k){use(k);d.hot(x,y,w,h,TX[k]?.[0]||k,'h:'+k)},
  g(x,y,w,h,t,o={}){const c=o.c||GB,z=o.z||11;d.r(x,y,w,h,o.f,c,4);if(t){const tw=Math.min(w-14,t.length*z*(o.b?.64:.56)+8);d.r(x+8,y-z/2-1,tw,z+3,o.bg||'#535353');d.t(x+12,y,t,{c:o.tc||(o.c?c:'#fff'),b:o.b,z,w:tw-8})}},
  /* a choice list */
  sel(x,y,w,val,k,o={}){use(k);const id=o.id||d.id(),v=V[id]??val,h=o.h||17,f=o.f||(o.k?'#535353':'#fff'),tc=o.tc||(o.k?'#fff':'#111');d.r(x,y,w,h,f,o.s||'#cfcfcf',2);d.r(x+w-13,y,13,h,o.dis?'#6d6d6d':'#4a4a4a','#cfcfcf',2);d.r(x+w-9,y+4,5,h-8,o.dis?'#8a8a8a':'#e6e6e6',0,2);d.t(x+4,y+h/2+.5,v,{z:o.z||11,c:o.dis?'#9a9a9a':tc,w:w-19,b:o.b});if(!o.dis)d.hot(x,y,w,h,(TX[k]?.[0]||'')+': '+v,`d:${id}:${k}`,o);if(S.open==id)S.pop={x,y:y+h,w,k,id,v,opts:o.opts||TX[k][2]?.split('|')||[]};return v},
  /* a field. ro = read only (gray) */
  inp(x,y,w,val,k,o={}){use(k);d.r(x,y,w,o.h||17,o.ro?'#c6c6c6':o.k?'#535353':'#fff',o.ro?'#eee':'#cfcfcf',2);d.t(o.a=='middle'?x+w/2:x+5,y+(o.h||17)/2+.5,val,{z:o.z||11,c:o.dis?'#8d8d8d':o.ro||!o.k?'#111':'#fff',w:w-9,a:o.a});if(k)d.hot(x,y,w,o.h||17,(TX[k]?.[0]||'')+': '+(val||'empty'),'h:'+k)},
  btn(x,y,w,h,t,k,o={}){if(k)use(k);d.r(x,y,w,h,o.dis?'#a9a9a9':o.f||'#dedede',o.s||'#6b6b6b',o.rx??2);const L=String(t).split('\n');L.forEach((q,i)=>d.t(x+w/2,y+h/2+.5+(i-(L.length-1)/2)*(o.z||11)*1.25,q,{a:'middle',z:o.z||11,c:o.dis?'#777':o.c||'#111',b:o.b,w:w-4}));if(!o.dis)d.hot(x,y,w,h,TX[k]?.[0]&&TX[k][0]!=t?`${t}, ${TX[k][0]}`:t,o.go?`g:${o.go}:${k||''}`:o.a||`h:${k}`,o)},
  /* buttons of which one is on; lets you switch */
  tg(x,y,w,h,names,def,k,o={}){use(k);const id=o.id||d.id(),v=V[id]??def,gap=o.gap??6;names.forEach((q,i)=>{const X=o.col?x:x+i*(w+gap),Y=o.col?y+i*(h+gap):y,on=q==v,f=on?(o.on?.[i]||OL):'#d4d4d4';d.r(X,Y,w,h,f,'#6b6b6b',2);d.t(X+w/2,Y+h/2+.5,q,{a:'middle',z:o.z||11,c:'#111',w:w-3,b:o.b&&on,v:o.v});d.hot(X,Y,w,h,`${TX[k]?.[0]||''}: ${q}${on?', on':''}`,`s:${id}:${q}:${k}`,o)});return v},
  chk(x,y,def,k,o={}){use(k);const id=d.id(),v=V[id]??def;d.r(x,y,11,11,'#535353','#cfcfcf',2);if(v=='on')d.l([[x+2,y+5],[x+5,y+8],[x+9,y+2]],'#6db3ff',2);d.hot(x-3,y-3,17,17,`${TX[k][0]}: ${v}`,`s:${id}:${v=='on'?'off':'on'}:${k}`)},
  /* rows with a label on the left. row = [type, label, value, key, extra] */
  rows(x,y,lw,w,R,o={}){const st=o.st||20;for(const r of R){if(!r){y+=st;continue}const [ty,la,v,k,e={}]=r;if(la)d.t(x+lw-5,y+8.5,la+(e.nc||o.nc?'':':'),{a:'end',c:e.dis?'#8a8a8a':'#fff',w:lw-6,z:o.z});const X=x+lw,W=e.w||w;
    if(ty=='s')d.sel(X,y,W,v,k,{k:o.k,...e});else if(ty=='i')d.inp(X,y,W,v,k,{k:o.k,...e});else if(ty=='r')d.inp(X,y,W,v,k,{ro:1,...e});else if(ty=='b')d.btn(X,y,W,17,v,k,e);else if(ty=='t')d.tg(X,y,e.tw||30,16,e.n||['Off','On'],v,k,{gap:4,...e});
    if(e.u)d.t(X+W+6,y+8.5,e.u,{c:e.dis?'#8a8a8a':'#fff'});y+=e.st||st}return y},
  tabs(x,y,names,on){let X=x;for(const q of names){const w=q.length*6.4+8;d.r(X,y,w,16,q==on?'#8c8c8c':'#4a4a4a','#7d7d7d');d.t(X+4,y+8.5,q,{w:w-7});X+=w+1}},
  /* red and blue rows of a stream table */
  net(x,y,w,s=['','' ],o={}){for(const i of [0,1]){d.r(x,y+i*o.h,w,o.h,i?(o.d?'#aef6f8':'#dffafa'):(o.d?'#f9b9b9':'#fde3e1'),'#9a9a9a',0,.5);if(s[i]!=null)d.t(o.a?x+w/2:x+2,y+(i+.5)*o.h+.5,s[i],{a:o.a?'middle':'start',z:o.z||9.5,c:o.c||(i?'#1414a8':'#a81414'),w:w-3})}},
  film(x,y,w,c='#111'){d.r(x,y,w,w*.9,'none',c,0,1.6);d.r(x+w*.28,y,w*.44,w*.9,'none',c,0,1.4);for(let i=1;i<3;i++){d.l([[x,y+i*w*.3],[x+w*.28,y+i*w*.3]],c);d.l([[x+w*.72,y+i*w*.3],[x+w,y+i*w*.3]],c)}},
  ic(q,x,y){const c='#111';/* x,y = middle */
   if(q=='de'){d.film(x-7,y-9,14);d.l([[x,y+3],[x,y+10]],c,1.6);d.l([[x-3,y+7],[x,y+10],[x+3,y+7]],c,1.6)}
   else if(q=='em'){d.l([[x-17,y],[x-4,y]],c,2);d.l([[x-8,y-4],[x-4,y],[x-8,y+4]],c,2);d.film(x+1,y-6,14)}
   else if(q=='ck'){d.c(x,y,7,0,c,1.6);d.l([[x,y-4],[x,y],[x+3,y+2]],c,1.5)}
   else if(q=='rgb'){for(const [a,b] of [[0,-3.5],[-3.8,3],[3.8,3]])d.c(x+a,y+b,5,'#11111122',c,1.8)}
   else if(q=='pal'){d.c(x,y,7.5,c);for(const [a,b] of [[-3.5,-1],[-1,-4],[3,-3]])d.c(x+a,y+b,1.4,'#ddd');d.c(x+3,y+3.5,2.4,'#ddd')}
   else if(q=='note'){d.c(x-3,y+5,3,c);d.l([[x,y+5],[x,y-7],[x+5,y-5],[x+5,y-1]],c,1.8)}
   else if(q=='gear'){d.c(x,y,4,0,c,3);for(let i=0;i<8;i++){const a=i*Math.PI/4;d.l([[x+Math.cos(a)*4,y+Math.sin(a)*4],[x+Math.cos(a)*7.5,y+Math.sin(a)*7.5]],c,2)}}
   else if(q=='pic'){d.r(x-8,y-7,16,13,'#111',0,2);d.c(x-3,y-3,1.7,'#ddd');d.raw(`<path d="M${x-6} ${y+4}l4-5 3 3 3-5 3 7z" fill="#ddd"/>`)}
   else if(q=='hdr'){d.r(x-16,y-7,32,14,'none',c,2,1.6);d.t(x,y+.5,'HDR',{a:'middle',c,z:11,b:1})}
   else if(q=='di'){for(let i=0;i<4;i++)d.l([[x-8,y-5+i*3.4],[x-1,y-5+i*3.4]],c,1.3);d.raw(`<path d="M${x+1} ${y+7}l4-14h4v14z" fill="${c}"/>`)}
   else if(q=='conv'){d.r(x-8,y-6,16,12,'none',c,1,1.6);d.t(x,y+.5,'↕',{a:'middle',c,z:11})}
   else if(q=='eye'){d.raw(`<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="none" stroke="${c}" stroke-width="1.6"/>`);d.c(x,y,2.4,c)}},
  bnc(x,y,c){d.c(x,y,12,0,c,2.4);d.c(x,y,3,c);d.r(x-14,y-2,3,4,c);d.r(x+11,y-2,3,4,c)},
  lock(x,y,on,c='#fff'){d.r(x-5,y-1,10,8,c,0,1);d.raw(`<path d="M${x-3} ${y-1}v-3a3 3 0 0 1 6 0${on?'v3':''}" fill="none" stroke="${c}" stroke-width="1.8"/>`)},
  arrow(x,y,w,c,dir=-1,f){d.r(x,y-7,w,14,f||'#9c9c9c');const a=dir<0?x+3:x+w-3,b=dir<0?x+w-3:x+3;d.l([[a,y],[b,y]],c,3);d.l([[a-dir*4,y-4],[a,y],[a-dir*4,y+4]],c,2)},
  led:(x,y,c,r=5.5)=>d.c(x,y,r,c),jack(x,y,c='#2fa84f'){d.r(x,y,17,17,c,0,2);d.r(x+3,y+7,11,7,'#222');for(let i=0;i<4;i++)d.r(x+4+i*2.6,y+4,1.4,4,'#222')},
  dead:(x,y,w,h,k)=>d.help(x,y,w,h,k),use};
 return d}
const page=p=>{const a=[].concat(p||[]);return a.length&&B.page?` (${a.slice(0,3).map(B.page).join('; ')})`:a.length?` (manual, page ${a.slice(0,3).join(', ')})`:''};
/* ---------- lists for the guide ---------- */
const tabs=()=>{const seen={};return B.nav.map(([n,sub])=>{const ids=B.screens.filter(s=>s.tab==n);const items=[];for(const s of ids){const d=kit({v:{}},s);s.draw(d);if(s.dlg)items.push({n:s.n,what:s.what,p:s.p,go:s.id,at:'opens in its own window'});for(const k of d.used){if(seen[k]||!TX[k])continue;seen[k]=1;const [nm,w,o,q]=TX[k];items.push({n:nm,what:w,p:TX[k][4]||s.p,go:s.id,at:s.n,...(o?{opts:o.split('|').join(', ')}:{}),...(q?{k:q}:{})})}}
 return{n,p:ids[0].p,what:ids.filter(s=>!s.dlg).map(s=>s.what).join(' '),items}}).filter(t=>t.items.length)};
const pages=()=>B.screens.map(s=>s.id);
/* ---------- the working copy ---------- */
function mount(){
 const $=i=>document.getElementById(i),fresh=()=>({p:B.nav[0][1],v:{},back:[],msg:B.hello||'Tap a tab, a button or a field.'});let S=fresh();
 $('pg').innerHTML=B.nav.map(([n])=>`<optgroup label="${esc(n)}">${B.screens.filter(s=>s.tab==n).map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('')}</optgroup>`).join('');
 const go=(p,add)=>{const s=B.by[p];if(!s)return;if(add&&s.dlg)S.back.push(S.p);else if(!s.dlg)S.back=[];S.p=p;S.open=null;S.msg=s.n+'. '+s.what+page(s.p)};
 const say=k=>{const t=TX[k];if(t)S.msg=`${t[0]}. ${t[1]}${t[2]?` Choices: ${t[2].split('|').join(', ')}.`:''}${page(t[4]||B.by[S.p].p)}`};
 const act=a=>{const [k,...r]=a.split(':');
  if(k=='go')return go(r.join(':'),1);
  if(k=='h'){S.open=null;return say(r[0])}
  if(k=='g'){const t=TX[r[1]];go(r[0],1);if(t)S.msg=t[1]+page(t[4]||B.by[r[0]].p);return}
  if(k=='tab')return go(r[0]);
  if(k=='x'){const b=S.back.pop()||B.screens.find(s=>s.tab==B.by[S.p].tab&&!s.dlg).id;const K=S.back;go(b);S.back=B.by[b].dlg?K:[];return}
  if(k=='d'){const key=r.pop(),id=r.join(':');say(key);S.open=S.open==id?null:id;return}
  if(k=='o'){const i=+r.pop(),id=r.join(':'),pp=S.pop;if(pp&&pp.opts[i]!=null){S.v[id]=pp.opts[i];S.msg=`${TX[pp.k][0]}: ${pp.opts[i]}. ${TX[pp.k][1]}${page(TX[pp.k][4]||B.by[S.p].p)}`}S.open=null;return}
  if(k=='s'){const key=r.pop(),v=r.pop();S.v[r.join(':')]=v;S.open=null;say(key);return}
  if(k=='f'){const t=B.fn?.[r[0]]?.(S,r.slice(1));if(t)S.msg=t;return}
  if(k=='reset')S=fresh()};
 const post=()=>parent!=window&&parent.postMessage({sim:{h:Math.ceil(document.body.getBoundingClientRect().height),state:{}}},'*');
 const ui=()=>{const sc=B.by[S.p],f=document.activeElement?.closest?.('[data-a]')?.dataset.a,sl=$('v').scrollLeft,same=S.last==S.p;S.pop=null;const d=kit(S,sc);d.raw(`<rect width="${sc.w}" height="${sc.h}" fill="${sc.bg||'#535353'}"/>`);
  if(sc.dlg&&!sc.own){d.r(0,0,sc.w,22,'#f3f5fa');d.r(6,6,11,9,'#4f8d8d');d.r(8,9,7,5,'#fff');d.t(24,11.5,sc.t??sc.n,{c:'#222',w:sc.w-50});d.t(sc.w-14,11.5,'✕',{c:'#222',a:'middle',z:13});d.hot(sc.w-30,0,30,22,'Close','x')}
  sc.draw(d);
  let H=sc.h;if(S.pop){const p=S.pop;if(p.opts.length){const c=p.opts.length>14?Math.ceil(p.opts.length/14):1,rw=Math.ceil(p.opts.length/c),Z=sc.pz||1,rh=18*Z,w=Math.max(p.w,60,...p.opts.map(o=>(o.length*6.6+10)*Z)),x=Math.max(0,Math.min(p.x,sc.w-w*c)),h=rw*rh;let y=p.y;if(y+h>H){if(p.y-17-h>=0)y=p.y-17-h;else H=y+h+4}
   if(H>sc.h)d.r(0,sc.h,sc.w,H-sc.h,sc.bg||'#535353');d.r(x,y,w*c,h,'#fff','#0a64c8');p.opts.forEach((o,i)=>{const X=x+Math.floor(i/rw)*w,Y=y+i%rw*rh;if(o==p.v)d.r(X,Y,w,rh,'#0a78d6');d.t(X+5*Z,Y+rh/2+.5,o,{z:11*Z,c:o==p.v?'#fff':'#111',w:w-8*Z});d.hot(X,Y,w,rh,o,`o:${p.id}:${i}`)})}
   else S.msg+=' The manual gives no list of the choices.'}
  $('v').innerHTML=`<svg viewBox="0 0 ${sc.w} ${H}" style="width:max(${sc.w<700?`min(100%,${Math.round(sc.w*1.5)}px)`:'100%'},${sc.min||Math.min(sc.w,Math.max(340,Math.round(sc.w*.62)))}px)" font-family='${FONT}' role="group" aria-label="${esc(sc.n)}">${d.html}</svg>`;
  $('v').scrollLeft=same?sl:0;S.last=S.p;
  const T=B.nav.map(([n,p])=>`<button data-a="tab:${p}"${sc.tab==n?' aria-current="true"':''}>${esc(n)}</button>`).join(''),su=B.screens.filter(s=>s.tab==sc.tab&&!s.dlg);$('n').innerHTML=T;$('u').innerHTML=su.length>1?su.map(s=>`<button data-a="tab:${s.id}"${s.id==(sc.dlg?S.back[0]:sc.id)?' aria-current="true"':''}>${esc(s.n)}</button>`).join(''):'';$('u').hidden=su.length<2;
  $('m').textContent=S.msg;$('pg').value=S.p;if(f)document.querySelector(`[data-a="${CSS.escape(f)}"]`)?.focus({preventScroll:true});post()};
 const run=a=>{act(a);ui()};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)run(b.dataset.a)});
 document.addEventListener('keydown',e=>{const b=e.target.closest?.('g[data-a]');if(b&&(e.key=='Enter'||e.key==' ')){e.preventDefault();run(b.dataset.a)}if(e.key=='Escape'){if(S.open)S.open=null;else if(B.by[S.p].dlg)act('x');ui()}});
 $('pg').onchange=e=>{go(e.target.value,1);ui()};
 addEventListener('message',e=>{const q=e.data?.guide;if(!q||e.source!=parent)return;if(q.go)go(q.go,1);else if(q.act)act(q.act);ui()});
 addEventListener('resize',post);if(location.hash.length>1)go(location.hash.slice(1),1);ui();window.CE={act:run,S:()=>S,pages}}
/* one screen as a picture (used on the model of a guide) */
const svg=(id,z=2,v={})=>{const sc=B.by[id],d=kit({v},sc);sc.draw(d);return`<svg xmlns="http://www.w3.org/2000/svg" width="${sc.w*z}" height="${sc.h*z}" viewBox="0 0 ${sc.w} ${sc.h}" font-family='${FONT}'><rect width="${sc.w}" height="${sc.h}" fill="${sc.bg||'#535353'}"/>${d.html}</svg>`};
return{board,tabs,mount,pages,svg,get B(){return B},C:{OL,PK,GN,OR}};
})();
