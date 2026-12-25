// Practice copy of the USF-1044UDC web pages: state, fields and page frame. Pages: pages.js.
const S={},DEF={},$=q=>document.querySelector(q),esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
let TAB='io',MSG='';const T={},MEM={};
const def=(k,d)=>{DEF[k]=d;return k in S?S[k]:d},v=k=>k in S?S[k]:DEF[k];
const row=(l,h,w=0)=>`<div class="r"><b${w?` style="width:${w}px"`:''}>${l}</b><span>${h}</span></div>`;
const FS=(t,h,c='')=>`<fieldset class="${c}">${t?`<legend>${t}</legend>`:''}${h}</fieldset>`;
const R=(l,k,o,d,w)=>{const x=def(k,d);return row(l+':',o.map(q=>`<label class="ra"><input type="radio" name="${k}" data-k="${k}" value="${esc(q)}"${q==x?' checked':''}>${esc(q)}</label>`).join(''),w)};
const OO=(l,k,d='Off',w)=>R(l,k,['Off','On'],d,w);
const Q=(l,k,o,d,w,sw=130)=>{const x=def(k,d);return row(l+':',`<select data-k="${k}" aria-label="${l}" style="width:${sw}px">${o.map(q=>`<option${q==x?' selected':''}>${esc(q)}</option>`).join('')}</select>`,w)};
const RG={},fm=(k,x)=>{const g=RG[k];return (+x).toFixed(g.dp)+g.u};
const L=(l,k,a,b,st,d,u='',dp=0,w,col='',dis=false)=>{RG[k]={a,b,st,d,u,dp};const x=def(k,d);return row(l+':',`<input class="nb" data-nk="${k}" aria-label="${l}" value="${fm(k,x)}"${dis?' disabled':''}><input type="range" class="sl" data-sk="${k}" aria-label="${l}" min="${a}" max="${b}" step="${st}" value="${x}"${col?` style="--c:${col}"`:''}${dis?' disabled':''}><button class="pb" data-d="${k}" aria-label="Default ${l}"${dis?' disabled':''}>Default</button>`,w)};
const ST=(l,x,w)=>row(l+':',`<i>${esc(x)}</i>`,w),B=(t,a,c='')=>`<button class="pb ${c}" data-a="${a}">${t}</button>`;
const GR=[['Video','#66ff66',['io','Input / Output','proc','Proc Amp','conv','Conversion','cad','Cadence','arc','ARC','gen','Genlock']],['Audio','#ff9933',['actl','Control','amap','Mapping']],['Metadata','#ff66ff',['tc','Timecode','cc','Closed Captions','ttx','Teletext','s2020','SMPTE S2020']],['Status','#66ffff',['ssys','System','svid','Video','saud','Audio']],['Utility','#ffff66',['snmp','SNMP','mem','Memory']]];
const grp=t=>GR.find(g=>g[2].includes(t));
const say=m=>{MSG=m;draw()};
const go=t=>{if(!T[t])return;TAB=t;MSG='';draw()};
/* signals */
const SIG=[['sd','SD/HD at IN',['1080 59i','1080 59p-A','1080 29p','1080 23p','720 59p','525 59i','1080 50i','1080 50p-A','1080 25p','720 50p','625 50i','Nothing'],'1080 59i'],['uhd','4K at 4K IN',['2160 59p-A 2SI','2160 59p-A SQD','2160 50p-A 2SI','2160 50p-A SQD','Nothing'],'2160 59p-A 2SI'],['pid','Color in the 4K payload',['BT.709','BT.2020'],'BT.709'],['ord','4K cables',['In order','3 and 4 swapped'],'In order'],['g1','Genlock 1 of the frame',['525 59i','625 50i','Nothing'],'Nothing'],['g2','Genlock 2 of the frame',['525 59i','625 50i','Nothing'],'Nothing'],['au','Audio in the signal',['8 pairs','Nothing'],'8 pairs']];
const X=k=>S['x.'+k]??SIG.find(s=>s[0]==k)[3],los=x=>x=='Nothing'?'Loss':x;
const up=()=>v('io.mode').endsWith('to UHD'),src=()=>v('io.mode').startsWith('UHD')?X('uhd'):X('sd');
const rate=s=>+(s.match(/ (\d\d)/)||[])[1]||0,fam=s=>[25,50].includes(rate(s))?50:59;
const RT={'60/59/50p':{59:'59p',50:'50p'},'30/29/25p':{59:'29p',50:'25p'},'30/23/24p':{59:'23p',50:'24p'}};
function out(){const s=src(),m=v('io.mode');if(s=='Nothing')return null;const f=fam(s);if(m=='UHD to UHD'){const r=s.split(' ')[1].slice(0,3);return `2160 ${r}-${v('io.lvl').slice(-1)} ${v('io.if')}`}if(up()){const r=RT[v('io.upf')][f];return `2160 ${r}${/5[09]/.test(r)?'-'+v('io.lvl').slice(-1):''} ${v('io.if')}`}
 const st=v('io.std');if(st=='SD')return f==59?'525 59i':'625 50i';if(st=='1080i')return '1080 '+f+'i';const F=v(st=='720p'?'io.f720':'io.f1080'),r=RT[F.replace(/ Level.*/,'').replace('PsF','p')][f];return st=='720p'?'720 '+r:'1080 '+(F.includes('PsF')?r.replace('p','PsF'):r)+(F.includes('Level')?'-'+F.slice(-1):'')}
const colIn=()=>{const c=v('io.col');if(c!='Auto')return c;const s=src();return s.includes('2SI')||(s.includes('2160')&&v('io.uin')=='2SI')?X('pid'):'BT.709'},colOut=()=>v('io.cout')=='Bypass'?colIn():v('io.cout');
const lock=()=>{const s=v('gen.src');return s=='Genlock 1'&&X('g1')!='Nothing'||s=='Genlock 2'&&X('g2')!='Nothing'?'Genlock':s=='Input'?(src()=='Nothing'?'Free run':'Clocklock'):'Free run'};
let BL=1;
const state=()=>({sd:X('sd')!='Nothing',uhd:X('uhd')!='Nothing',o4:up()&&(src()!='Nothing'),ref:lock()=='Genlock'?1:BL});
const post=()=>parent!=window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{usf:state()}}},'*');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(document.hidden||lock()=='Genlock')return;BL=1-BL;post()},900);
function draw(){const g=grp(TAB),t=T[TAB],su=g[2],a=document.activeElement,fk=a&&['k','nk','sk','d','a','t'].map(q=>a.dataset&&a.dataset[q]&&`[data-${q}="${a.dataset[q]}"]${a.type=='radio'?`[value="${a.value}"]`:''}`).find(Boolean),sx=$('#sc').scrollLeft;
 const nav=[];for(let i=0;i<su.length;i+=2)nav.push(`<button class="su" data-t="${su[i]}"${su[i]==TAB?' aria-current="page"':''}>${su[i+1]}</button>`);
 $('#v').innerHTML=`<div class="pg" style="--c:${g[0]=='Audio'?'#e07c4c':g[0]=='Video'?'#99ff99':g[1]};--n:${g[1]}"><div class="hd"><span class="ti">USF-1044UDC</span>${GR.map(q=>`<button class="mb" style="--n:${q[1]}" data-t="${q[2][0]}"${q==g?' aria-current="true"':''}>${q[0]}</button>`).join('')}<span class="slt">Slot: 10</span></div><div class="ns">${nav.join('')}</div><h1>${t.t}</h1>${t.h()}</div>`;
 $('#msg').textContent=MSG;$('#nt').innerHTML=`<h2>${t.t}</h2><p>${t.x} <a href="https://www.for-a.com/download_file.php?id=26436&product_id=28004#page=${t.p}" target="_blank" rel="noopener">Manual, page ${t.p}</a></p><dl>${t.n.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
 $('#op').innerHTML=SIG.map(([k,l,o])=>`<label>${l}<select data-x="${k}">${o.map(q=>`<option${q==X(k)?' selected':''}>${q}</option>`).join('')}</select></label>`).join('');
 $('#jump').value=TAB;$('#sc').scrollLeft=sx;if(fk){const e=$('#v '+fk.replace(/\\/g,''));e&&e.focus({preventScroll:true})}post()}
const A={};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.t)go(d.t);else if(d.d){S[d.d]=RG[d.d].d;say('')}else if(d.a){const [f,...r]=d.a.split('|');A[f](...r)}});
document.addEventListener('change',e=>{const x=e.target,d=x.dataset;if(d.x){S['x.'+d.x]=x.value;return say('')}if(x.id=='jump')return go(x.value);if(d.c){S[d.c]=x.checked;return say('')}
 if(d.nk){const g=RG[d.nk],n=parseFloat(x.value);if(isNaN(n))return say('Type a number.');S[d.nk]=+Math.min(g.b,Math.max(g.a,Math.round(n/g.st)*g.st)).toFixed(g.dp);return say(n<g.a||n>g.b?`The range is ${g.a} to ${g.b}.`:'')}
 if(d.sk){S[d.sk]=+x.value;return say('')}
 if(d.k){const o=v(d.k);S[d.k]=x.value;say(d.k=='io.mode'&&o!=x.value?'The real card needs about 27 seconds before the picture is back. The copy skips that wait.':'')}});
document.addEventListener('input',e=>{const k=e.target.dataset.sk;if(!k)return;S[k]=+e.target.value;const n=$(`[data-nk="${k}"]`);if(n)n.value=fm(k,e.target.value)});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(g&&g.go)go(g.go)});addEventListener('resize',post);
