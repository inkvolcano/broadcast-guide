/* Panasonic AK-UC4000, AK-UC3000, AK-HC5000: simulator of the camera menu: MENU opens and closes, SELECT turns and presses (chapter "Menu operations" of the manual). */
const M=window.UC_MENUS,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),ROWS=window.UC_ROWS||10,TT=window.UC_TITLES||['MAIN MENU','%','%'];
let on=false,path=[],cur=[0],edit=null;const val=new Map;
const num=s=>parseFloat(s.replace('−','-').replace('+',''));
/* options: "A, B, C" and ranges "a…b" with an optional "(x step)", also mixed */
function range(o,def){const r=o.match(/^([^…]+)…([^(]+)(?:\((\d*\.?\d+)[^)]*step\))?$/);if(!r)return [o];
 const a=num(r[1]),b=num(r[2]),dec=Math.max(...[r[1],r[2],r[3]||''].map(x=>(x.match(/\.(\d+)/)||['',''])[1].length)),unit=r[2].trim().replace(/^[−+-]?[\d.]+/,''),st=+r[3]||(dec?10**-dec:1);
 if(isNaN(a)||isNaN(b))return [];const plus=/\+/.test(r[2]),pad=/^0\d+$/.test(def||'')?def.length:0;
 if(window.UC_BACK==1){const D=/[+−]/.test(def||''),w=Math.max(...[r[1],def||''].map(x=>(x.match(/^[+−]?((?:0\d|\d(?=.*[+−]))[\d.]*)/)||(D?x.match(/^[+−]((\d[\d.]*))/):0)||['',''])[1].length));return Array.from({length:Math.min(20001,Math.round((b-a)/st)+1)},(_,i)=>{const v=+(a+i*st).toFixed(dec);return (v<0?'−':D?'+':'')+Math.abs(v).toFixed(dec).padStart(w,'0')+unit})}
 return Array.from({length:Math.min(20001,Math.round((b-a)/st)+1)},(_,i)=>{const v=+(a+i*st).toFixed(dec);return (v<0?'−':plus&&v>0?'+':'')+Math.abs(v).toFixed(dec).padStart(pad,'0')+unit})}
function opts(it){if(it.vals)return it.vals;const o=it.v||it.opts||'';if(!o||it.info)return it.vals=[];
 const l=o.split(/, (?![^(]*\))/);return it.vals=(l.length==1&&/^[\d.]+(\/[\d.]+)+$/.test(o)?o.split('/'):l).flatMap(x=>range(x,it.def))}
/* a factory setting can be printed in another form than the range (50% in 0.00% to 100.00%) */
const start=it=>{const d=it.d0??it.def??'',o=opts(it);if(!d||!o.length||o.includes(d))return d;const n=num(d);return o.find(x=>num(x)===n&&x.replace(/[\d.−+-]/g,'')==d.replace(/[\d.−+-]/g,''))??d};
const get=it=>val.get(it)??start(it);
/* extras for the AK-HC1800 and HC1500: UC_BACK = the cursor can stand on the title line (-1), pressing there goes back; UC_NUM = numbered lists; UC_BACK 2 (AK-SHU800) = the same, but menus open on the first line and the title always has an arrow; sub.pg = lines per page; it.f = 'film' or 'video' menu only; sub.two = two values per line */
const msel=window.UC_BACK&&M.flatMap(m=>m.subs).flatMap(s=>s.items).find(i=>i.n=='MENU SEL'),film=()=>msel&&get(msel)=='FILM MENU',vis=x=>!x.f||(x.f=='film')==!!film();
const page=(R,c)=>{const g=path[1]?.pg;if(!g){const N=window.UC_BACK==2?rows().length:0;return [Math.floor(Math.max(0,c)/ROWS)*ROWS,ROWS,N>ROWS?` (${Math.floor(Math.max(0,c)/ROWS)+1}/${Math.ceil(N/ROWS)})`:'']}let a=0,i=0;while(i<g.length-1&&c>=a+g[i])a+=g[i++];if(film()&&path[1].pg2)return [c>=g[0]?g[0]:0,c>=g[0]?99:g[0],`(${c>=g[0]?2:1}/2)`];return [a,g[i],`(${i+1}/${g.length})`]};
function rows(){return window.UC_BACK?rows0().filter(r=>vis(r.it||r.m||r.s)):rows0()}
function rows0(){if(!path.length)return M.map(m=>({n:m.n,m}));const m=M[path[0]];
 if(path.length==1)return m.keep?m.subs.flatMap(s=>s.n?[{n:s.n,s}]:s.items.map(it=>({n:it.n,it}))):[...m.subs.filter(s=>!s.n).flatMap(s=>s.items.map(it=>({n:it.n,it}))),...m.subs.filter(s=>s.n).map(s=>({n:s.n,s}))];
 return path[1].items.map(it=>({n:it.n,it}))}
const title=()=>!path.length?TT[0]+(window.UC_BACK==2?page(null,cur.at(-1))[2]:'')+(film()?' (FILM MENU)':''):path.length==1?TT[1].replace('%',M[path[0]].n)+(window.UC_BACK==2?page(null,cur.at(-1))[2]:''):TT[2].replace('&',M[path[0]].n).replace('%',path[1].n+page(null,cur.at(-1))[2]);
function draw(){const R=rows(),c=cur.at(-1),[a,PR]=page(R,c),two=path[1]?.two,vt=r=>r.it?get(r.it):'';let say='';
 if(!on){$('#vf').innerHTML='<p id="off">Normal picture. Press MENU to open the menu.</p>'}
 else{$('#vf').innerHTML=`<h1>${window.UC_BACK==2?(path.length?`<span class="${c<0?'fl':''}">→</span>`:''):window.UC_BACK?(c<0?'→':'&nbsp;'):''}${esc(title())}</h1>${two?`<p style="margin:0;text-align:right">SAT &nbsp; PHASE&nbsp;</p>`:''}<ol>${two?pairs(R,a,PR,c):R.slice(a,a+PR).map((r,i)=>`<li data-i="${a+i}"><span>${a+i==c?'→':''}</span><span>${window.UC_INDENT&&r.it?.at?'&nbsp;':''}${window.UC_NUM&&!r.it?a+i+1+'.':''}${esc(r.n)}</span><span class="${edit!=null&&a+i==c?'fl':''}">${r.it?(window.UC_BACK==1&&vt(r)?':':'')+esc(edit!=null&&a+i==c?opts(r.it)[edit]:get(r.it)):''}</span></li>`).join('')}</ol>`;
  const r=R[c];say=c<0?(path.length?`The cursor is on the title line. Press ${window.UC_DIAL} to go back.`:'Move the cursor down to choose a menu.'):r?.it?r.it.what+(r.it.warn?' '+r.it.warn:''):r?.m?r.m.what:'';if(edit!=null)say=`The value flashes. ${window.UC_BACK==1?'Press UP for a higher value or DOWN for a lower one, then ENTER.':`Turn ${window.UC_DIAL||'SELECT'} to change it, press to confirm.`}`}
 $('#say').textContent=say;
 parent.postMessage({sim:{h:document.documentElement.offsetHeight+4,state:{on,title:title(),lines:R.slice(a,a+PR).map((r,i)=>[a+i==c,r.n,r.it?get(r.it):''])}}},'*')}
function pairs(R,a,n,c){let h='';for(let i=a;i<a+n;i+=2){const v=j=>`<b data-i="${j}" class="${edit!=null&&j==c?'fl':''}" style="font-weight:inherit">${j==c?'→':'&nbsp;'}${esc(edit!=null&&j==c?opts(R[j].it)[edit]:get(R[j].it))}</b>`;h+=`<li data-i="${c==i+1?i+1:i}"><span>&nbsp;</span><span>${esc(R[i].n.replace(/ SAT$/,''))}</span><span style="white-space:nowrap">${v(i)} &nbsp; ${v(i+1)}</span></li>`}return h}
function act(a){
 if(a=='menu'){if(on&&edit!=null&&!window.UC_CANCEL)press();on=!on;if(on){path=[];cur=[window.UC_BACK==1?-1:0]}edit=null}
 else if(!on)return draw();
 else if(a=='press')press();
 else{const d=a=='up'?-1:1,R=rows();if(edit!=null){if(window.UC_BACK==1)a=a=='up'?'down':'up';const d=a=='up'?-1:1,n=opts(R[cur.at(-1)].it).length;edit=Math.max(0,Math.min(n-1,edit+d))}else cur[cur.length-1]=Math.max(window.UC_BACK==1||window.UC_BACK&&path.length?-1:0,Math.min(R.length-1,cur.at(-1)+d))}
 draw()}
function press(){if(cur.at(-1)<0){if(path.length){path.pop();cur.pop()}return}const lo=window.UC_BACK==1?-1:0,r=rows()[cur.at(-1)];if(!r)return;if(r.m){path=[M.indexOf(r.m)];cur.push(lo);if(!rows().length){path=[];cur.pop()}}else if(r.s){path.push(r.s);cur.push(lo)}
 else{const o=opts(r.it);if(!o.length)return;if(edit==null)edit=Math.max(0,o.indexOf(get(r.it)));else{val.set(r.it,o[edit]);edit=null}}}
function go(s){const [t,b,i]=s.split('.').map(Number),m=M[t],sub=m.subs[b],w=sub.items[i];on=true;edit=null;if(msel){const f=w?.f||m.f;if(f)val.set(msel,f=='film'?'FILM MENU':'VIDEO MENU')}
 if(sub.n){path=[t];cur=[t,rows().findIndex(r=>r.s==sub),i];path=[t,sub];if(window.UC_BACK)cur[2]=rows().findIndex(r=>r.it==w)}else{path=[t];cur=[t,rows().findIndex(r=>r.it==sub.items[i])]}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]'),l=e.target.closest('b[data-i],li');if(b)act(b.dataset.a);else if(l&&edit==null){cur[cur.length-1]=+l.dataset.i;act('press')}});
$('#vf').addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',Enter:'press',Escape:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});
addEventListener('resize',draw);document.fonts?.ready.then(draw);act('menu');
