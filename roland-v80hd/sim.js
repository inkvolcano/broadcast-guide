/* V-80HD practice panel: a working copy of the switching and of the whole menu. */
{
const S=V80.start(),M=V80MENU,P=V80PIC,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-80HD_Reference_eng03_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N8=[1,2,3,4,5,6,7,8];
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const row=q=>`<div class="row">${N8.map(n=>K(q+n,n)).join('')}</div>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,layerUI=(n,h)=>G(h,K(n+'src','SOURCE')+K(n+'pvw','PVW')+K(n+'pgm','PGM'));
$('#a').innerHTML=`<canvas id="c" width="960" height="544" role="img" aria-label="Built-in monitor"></canvas>
<div class="ctl">${K('menu','MENU')}${K('exit','EXIT')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="xh"></h3>${row('x')}</div>
<div class="g"><h3>PGM/A</h3>${row('a')}<h3>PST/B</h3>${row('b')}</div>
<div class="two">${G('Change the picture',K('cut','CUT')+K('auto','AUTO')+K('trans','<span id="tt"></span>'))}<label>Video fader: up to down<input type="range" id="f" min="0" max="1" step=".01" value="0"></label>
${G('MODE and INPUT ASSIGN',K('mode','<span id="md"></span>')+K('inas','INPUT ASSIGN'))}${G('Output',K('fade','OUTPUT FADE')+K('cap','CAPTURE IMAGE'))}
${[1,2].map(n=>layerUI('p'+n,'PinP &amp; KEY '+n)).join('')}${layerUI('d1','DSK')}${G('SPLIT',K('split1','1')+K('split2','2'))}
${G('MONITOR',[1,2,3,4].map(n=>K('mon'+n,n)).join('')+K('alev','AUDIO LEVEL'))}${G('SEQUENCER',K('hold:sqon','ON (hold)','sqon')+K('sqprev','PREVIOUS')+K('sqnext','NEXT'))}</div>
<div class="g"><h3 id="ph"></h3>${row('pad')}</div><div class="two">${G('ASSIGNABLE PADS',K('psetup','SETUP')+B('hold:psetup','Hold SETUP'))}${G('AUDIO MIXER',K('asetup','SETUP'))}</div>`;

/* ---------- menu ---------- */
const val={},key=(c,s,n,sub,o)=>[c,s,n,sub||'',o.n].join('|'),CI=n=>M.cats.findIndex(c=>c.n==n);
let m=null,ask=null,ed=null,note='';                    // m: {lv:'main'|'sub'|'items'|'deep', c, s, n, d, cur:[...]}
const start=(c,n,o)=>M.cats[c].n=='Split'&&o.n=='Split Type'?['Split V','Split H'][n]:M.start(o);
const raw=(c,s,n,d,o)=>{const l=d?d.sub:M.cats[c].subs[s].items,v=val[key(c,s,n,d?.n,o)]??start(c,n,o);if(!o.by)return v;const q=opt(c,s,n,d,o);return q.includes(v)?v:q[0]};
const opt=(c,s,n,d,o)=>{if(!o.by)return o.o;const l=d?d.sub:M.cats[c].subs[s].items;return o.tab(...o.by.map(b=>raw(c,s,n,d,l.find(x=>x.n==b))))};
const find=(cat,name)=>{const [a,b]=name.split('>'),ci=CI(cat);for(const [si,s] of M.cats[ci].subs.entries())for(const o of s.items)if(o.n==a){if(!b)return [ci,si,null,o];const x=o.sub.find(y=>y.n==b);if(x)return [ci,si,o,x]}throw Error(cat+'/'+name)};
const look=(cat,name,n=0)=>{const [c,s,d,o]=find(cat,name);return raw(c,s,n,d,o)},put=(cat,name,v,n=0)=>{const [c,s,d,o]=find(cat,name);val[key(c,s,n,d?.n,o)]=v};
const names=c=>c.subs.flatMap((s,si)=>s.names.map((n,ni)=>({n,si,ni})));
const D=()=>m.lv=='deep'?m.d:null,base=()=>m.lv=='deep'?m.d.sub:M.cats[m.c].subs[m.s].items,val1=o=>raw(m.c,m.s,m.n,D(),o),kk=o=>key(m.c,m.s,m.n,D()?.n,o),ops=o=>opt(m.c,m.s,m.n,D(),o);
const met=o=>!o.when||o.when.every(w=>{const x=base().find(x=>x.n==w[0]);return met(x)&&w[1].includes(String(val1(x)))});
const picOf=()=>P.pic[m.lv=='deep'?(/^Pad /.test(m.d.n)?'Pad':m.d.n=='Load From Storage'&&!m.d.sub.length?'':m.d.n):M.cats[m.c].n+'/'+m.s];
/* order of the lines: first the windows that the manual pictures, then everything else */
function plan(){const all=base(),by=n=>all.find(x=>x.n==n),f=picOf(),used=new Set,g=n=>val1(by(n));
 const segs=(f?f(g,m.n):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {gap:1};if(x[0]=='=')return {head:1,l:x.slice(1)};if(x[0]=='~')return {l:x.slice(1)};const i=x.indexOf('>'),sub=x.startsWith('- '),l=(i<0?x:x.slice(0,i)).replace(/^- /,''),n=i<0?x.replace(/^- /,''):x.slice(i+1);if(n[0]=='^')return {l,sub,v:sys(n.slice(1)),arrow:1};const o=by(n);if(!o)throw Error('layout: '+x);if(used.has(o))throw Error('twice: '+x);used.add(o);return met(o)?{l,sub,o}:{l,sub,v:'---'}})}));
 return {segs,rest:all.filter(o=>!used.has(o)&&met(o))}}
const sys=n=>{const z=x=>look('System','System Format>'+x);return n=='System Format'?`${z(n)}/${z('Frame Rate')}`:`${z(n)}/${z(n+' Frame Rate')}`};
const MAIN=7,subRows=()=>{const c=M.cats[m.c],a=names(c),q=P.subs[c.n],pic=q?q.r.filter(x=>x[0]).map(x=>a.find(y=>y.n==x[0])):[];return [...pic,...a.filter(x=>!pic.includes(x))]};
const rows=()=>{if(m.lv=='main')return M.cats;if(m.lv=='sub')return subRows();const q=plan();return [...q.segs.flatMap(p=>p.r.filter(r=>r.o).map(r=>r.o)),...q.rest]};
const cur=()=>rows()[m.cur.at(-1)],num=v=>+(String(v).match(/\d+/)||[0])[0],isSw=o=>o.t=='opt'&&!o.by&&o.o.length==2&&/^off$/i.test(o.o[0])&&/^on$/i.test(o.o[1]);
const fps=()=>parseFloat(look('System','System Format>Frame Rate'));
const sh=o=>{const cn=M.cats[m.c].n;if(o.t=='enter'){if(cn=='System'&&o.n=='System Format')return sys(o.n);if(cn=='System'&&o.n=='Bluetooth')return look('System','Bluetooth>Bluetooth')=='ON'?'Not Connected':'Off';if(o.n=='SRT Out Setup')return raw(m.c,m.s,m.n,o,o.sub[0])??'Listener';if(cn=='Camera Control'&&val1(base()[1])=='JVC')return {'Login Name':'jvc',Password:'0000'}[o.n];return o.sub.length||/^(Stream Key|Date&Time)$/.test(o.n)?'':'Enter'}
 if(o.t=='exec')return o.n=='Load'||o.n=='Save'?'Enter':'Exec';if(o.t=='info')return o.n=='Status'&&m.lv=='deep'&&m.d.n=='Bluetooth'?(val1(base()[0])=='ON'?'Not Connected':'Off'):o.v;
 if(cn=='Split'&&/Source$/.test(o.n))return 'Input '+(o.n[1]=='G'?S.A:S.B);
 if(o.n=='Start/Stop'&&cn=='Stream&Record')return val1(o)=='On Air'?(look(cn,'Type')=='SRT Out'?'Streaming':'On Air'):val1(o)??'Closed';
 const v=val1(o);if(v==null)return '';if(o.n=='Delay')return `${v.toFixed(1)} msec (${(v*fps()/1000).toFixed(1)} frame)`;if(/^Still \d/.test(v)&&cn=='Still Image')return (S.stills[num(v)-1]?'*':'')+v;return M.fmt(o,v)};
const row1=(l,o,on)=>{const t=o.t=='opt'&&isSw(o)&&val1(o)!=null;return {l,cur:on,v:t?'':sh(o),sw:t?+/^on$/i.test(val1(o)):null,arrow:o.t=='enter'&&(o.sub.length>0||/Send/.test(o.n))||o.t=='opt'&&!isSw(o)&&!(ops(o).length==1&&ops(o)[0]=='---')||o.n=='Information',ed:on&&ed}};
const lab=o=>{for(const s of plan().segs)for(const r of s.r)if(r.o==o)return r.l;return o.n};
function enterCat(c){m.c=M.cats.indexOf(c);m.cur=[m.c,0];if(names(c).length>1)m.lv='sub';else{m.lv='items';m.s=0;m.n=0}}
const setv=(o,v)=>{val[kk(o)]=v;after(o)};
function push(){if(ask){const q=ask;ask=null;S.dlg=null;if(q.y||q.b.length<2){note='';q.f();note=note||'The unit shows "Completed." when it is done.'}return}
 if(S.cap){if(S.cap==1){S.slot=S.ci+1;S.cap=2;S.cs=0}else{S.stills[S.slot-1]=1;S.cap=1;note=`${V80.CAPS[S.cs]} is saved as Still ${S.slot}. The unit shows "Completed." Press CAPTURE IMAGE to stop.`}return}
 if(lon())return lx.push();if(!m)return;const o=cur();if(m.lv=='main')return enterCat(o);if(m.lv=='sub'){m.s=o.si;m.n=o.ni;m.lv='items';m.cur.push(0);return}
 if(ed){const e=ed;ed=null;if(e.i!=null)setv(o,ops(o)[e.i]);if(o.ask)confirm(o);return}
 if(o.t=='exec')return confirm(o);const li=m.lv=='items'&&toList(M.cats[m.c].n,o);if(li)return lx.open(li);if(o.t=='enter'){if(o.sub.length){m.d=o;m.lv='deep';m.cur.push(0)}else if(o.n=='GEQ'||o.sub.length)return;else note=`On the unit, ${o.n} opens a screen of its own. That screen is not rebuilt here.`;return}
 if(o.t=='info')return;if(isSw(o)){setv(o,/^on$/i.test(val1(o))?o.o[0]:o.o[1]);return}if(o.t=='opt'){const l=ops(o);if(l.length<2&&l[0]=='---')return;ed={i:Math.max(0,l.indexOf(val1(o)))}}else ed={}}
const COMMON=['Still Image','Video Player/SRT In','Stream&Record','Scene Memory','Macro','Sequencer','Assignable Pads','Network','Camera Control','SD Card/USB Flash Drive','System'].map(CI),saved={},inMem=k=>!COMMON.includes(+k.split('|')[0]);
function save(n){if(look('Scene Memory','Memory Protect')=='ON'){note='Memory Protect is on, so nothing is saved.';return}saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>inMem(k))),s:{A:S.A,B:S.B,t:S.t,p:S.p,d:S.d,split:S.split}});S.saved[n]=1;S.mem=n;note=`The present settings are saved in memory ${n}. On the unit all MEMORY buttons light up light blue for a moment.`}
function load(n){if(!saved[n]){note=`Memory ${n} is empty in this practice panel. Save something in it first: hold the button. The unit comes with some demo memories; the manual does not say which.`;return}S.mem=n;const q=JSON.parse(saved[n]);for(const k in val)if(inMem(k))delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);latch=Math.abs(S.f-S.t)<.02||S.op!='A/B';sync();note=`Memory ${n} is recalled.`}
/* the question box, only where the manual pictures it; anything else is done at once */
function confirm(o){const nm=lab(o),c=M.cats[m.c],cn=c.n,q=P.ask[(m.lv=='deep'?m.d.n:cn)+'/'+o.n],v=val1(o),n0=m.n;
 const f=()=>{if(o.n=='Factory Reset'){for(const k in val)delete val[k];for(const k in saved)delete saved[k];Object.assign(S,V80.start());m=null;$('#f').value=0;rest=0;latch=true;Object.assign(lx.D,lx.fresh());lx.close();sync();return}
  if(cn=='Macro')Object.assign(lx.D,{mac:{},mn:{},unk:[]});if(cn=='Sequencer')lx.D.seq=[];
  if(o.n=='Delete Still Image'){v=='All'?S.stills.fill(0):S.stills[num(v)-1]=0;return}
  if(cn=='PinP&Key'){for(const x of c.subs[0].items){if(x.t=='exec'||x.t=='enter')continue;const A=raw(m.c,0,n0,null,x),B=raw(m.c,0,1-n0,null,x),w=(n,z)=>{const k=key(m.c,0,n,'',x);z==null?delete val[k]:val[k]=z};w(n0,B);if(o.n[0]=='S')w(1-n0,A)}sync()}
  if(o.n=='Shut Down')S.pw=0,m=null;
  if(o.n=='All Flat')for(const x of base())if(x.t=='range')val[kk(x)]=0};
 if(q)ask={y:q[2],f,t:q[1].map(x=>x.replace('#',v)),b:['Cancel','OK'],p:q[0]};else{note='';f();note=note||`${nm}: done on the unit. Nothing else changes in this practice panel.`}}
const near=(o,d)=>{const z=o.u=='Hz'?1000:0;return Math.max(o.min,Math.min(o.max,z))};
function turn(d,big){if(ask){if(ask.b.length>1)ask.y=d>0?1:0;return}if(S.cap){if(S.cap==1)S.ci=Math.max(0,Math.min(31,S.ci+d));else S.cs=Math.max(0,Math.min(13,S.cs+d));return}if(lon())return lx.turn(d,big);if(!m)return;
 const r=rows(),i=m.cur.length-1;if(!ed){m.cur[i]=Math.max(0,Math.min(r.length-1,m.cur[i]+d));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(ops(o).length-1,ed.i+d*(big?5:1)));return}
 const v=val1(o);setv(o,v==null?near(o,d):o.u=='Hz'?Math.round(clamp(o,v*Math.pow(big?1.2:1.03,d))):clamp(o,v+d*o.step*(big?10:1)));m.cur[i]=Math.max(0,rows().indexOf(o))}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
/* what a changed value does to other lines */
function after(o){const cn=M.cats[m.c].n,v=val1(o);
 if(m.lv=='deep'&&/All$/.test(o.n)&&m.d.n=='Panel Lock'){const h=o.n=='All'?'':o.n.slice(0,-3).trim();for(const x of m.d.sub)if(!h||x.n.startsWith(h)||h=='MODE'&&/^(MODE|AUX|MEMORY|MACRO) /.test(x.n)||h=='SPLIT'&&/CENTER$/.test(x.n)||h=='ASSIGNABLE PADS'&&/^ASSIGNABLE PAD/.test(x.n)||h=='AUDIO MIXER'&&/^(Input|Output) Knob/.test(x.n)||h=='SEQUENCER'&&/^(PREVIOUS|NEXT)/.test(x.n))val[kk(x)]=v}
 if(cn=='Audio Follow'&&o.n=='All')for(const x of base())if(/^(HDMI|SDI|Video)/.test(x.n))val[kk(x)]=v;
 if(cn=='Audio Input'&&o.n=='Stereo Link')val[kk(base().find(x=>x.n=='Phantom +48V'))]='OFF';
 if(o.n=='Template'){const [a,b]=v.split('/'),H=[1,2,3,4],t=x=>H.flatMap(i=>[`PGM ${x} ${i}`,`PST ${x} ${i}`]);N8.concat(9,10,11,12,13,14,15,16).forEach(i=>{const half=i<9?a:b||a,k=i<9?i-1:i-9;val[kk(base().find(x=>x.n=='Tally/GPO '+i))]=half=='GPO'?'GPO '+i:t(half)[k]});note='The template fills in the 16 lines. For the two mixed templates the manual does not print which pins get GPO; here it is the second half.'}
 if(o.n=='Auto Sequence'){if(!S.sq)note='Turn the sequencer on first.';else lx.auto(+(v=='ON'))}sync()}
function back(){if(S.cap){S.cap=S.cap==2?1:0;return}if(ask){ask=null;S.dlg=null;return}if(S.mix){S.mix=0;return}if(lon()){if(lx.T().k!='seq'||lx.T().ed)lx.exit();return}if(!m)return;if(ed){ed=null;return}if(m.lv=='main'){m=null;return}if(S.ks){m=null;S.ks=0;return}m.cur.pop();m.lv=m.lv=='deep'?'items':m.lv=='items'&&names(M.cats[m.c]).length>1?'sub':'main';if(m.lv=='main')m.cur=[m.c]}
function reset(){if(!m||m.lv=='main'||m.lv=='sub')return;const o=cur();if(o.def!=null){delete val[kk(o)];ed=null;sync()}else if(o.t=='opt'||o.t=='range')note='On the unit this goes back to the default. The manual does not print the default of this line.'}
/* menu settings that change the picture here */
const real=v=>/^Input/.test(v)?S.asn[num(v)-1]:v,wide=op=>op=='Dissolve'||op=='PGM/PST(16)';
function sync(){const sq=+(look('Sequencer','Sequencer')=='ON');if(sq!=S.sq){S.sq=sq;sq?lx.seqOn():lx.seqOff()}S.wt=look('Mix/Wipe','Wipe Type');const op=look('System','Panel Operation');if(op!=S.op){if(S.t>=1)[S.A,S.B]=[S.B,S.A];S.op=op;if(!wide(op)){if(S.A>8)S.A-=8;if(S.B>8)S.B-=8}S.t=op=='A/B'?(S.f>.5?1:0):0;if(S.t)[S.A,S.B]=[S.B,S.A];rest=S.f>.5?1:0;latch=true}
 for(let n=1;n<17;n++)S.asn[n-1]=look('Video Assign','Input '+n);
 S.p.forEach((p,i)=>{const w=x=>look('PinP&Key',x,i);p.src=real(w('Source'));p.h=w('Window: Position H');p.v=w('Window: Position V');p.s=w('Window: Size');p.ch=w('Window: Cropping H');p.cv=w('Window: Cropping V');p.z=w('View: Zoom')??100;p.sh=w('Window: Shape');p.bc=w('Window: Border Color');p.bw=w('Window: Border Width')||0});
 S.d[0].src=real(look('DSK',look('DSK','DSK Mode')=='External Key'?'Fill Source':'DSK Source'));S.aux=[1,2].map(i=>{const v=look('Video Assign',`AUX ${i} Source`);return v&&real(v)});
 S.vt=[0,1].map(i=>look('Split','Split Type',i));S.sc=[0,1].map(i=>['Center Position','PGM/A Center','PST/B Center'].map(x=>look('Split',x,i)||0));
 for(const [k,n] of [['lab','Preview Label'],['tal','Tally Frame'],['ind','AUX/Source Indicator']])S[k]=+(look('System',n+': Multi-View')!='OFF');S.lay=['Left','Right'].map(x=>look('System','Multi-View Layout: '+x));S.fc=look('System','Output Fade Assign: Video Fade');
 S.view=look('System','Monitor Assign: Monitor '+S.mon);S.lm=+(look('System','LCD Menu')=='Right');S.frz=+(look('Freeze','Freeze')=='ON');S.as=+(look('Auto Switching','Auto Switching')=='ON');
 S.snd={};const nm={'Audio Input':[['Audio In 1','Audio In 2'],['Audio In 3/4','USB In','Bluetooth In','Audio Player'],['HDMI 1','HDMI 2','HDMI 3','HDMI 4','SDI 1','SDI 2','SDI 3','SDI 4'],['V.Player']],'Audio Output':[[],['Main Bus'],['AUX 1 Bus','AUX 2 Bus']]};for(const c in nm)nm[c].forEach((l,s)=>l.forEach((n,i)=>{const it=M.cats[CI(c)].subs[s].items,g=x=>raw(CI(c),s,i,null,it.find(y=>y.n==x))=='ON';S.snd[n]={mute:g(c=='Audio Input'?'Input Mute':'Mute'),solo:g('Solo')}}))}
/* open a setting from the list beside the panel: "cat.sub.item.deep" */
function go(s){const [c,b,i,d]=s.split('.').map(Number);ask=null;S.dlg=null;ed=null;S.mix=S.ks=0;lx.close();if(S.sq)lx.seqOn();const ct=M.cats[c],it=ct.subs[b].items,o=it[i];m={lv:'items',c,s:b,n:0,cur:[c]};
 const show=(x,l,D)=>(x.when||[]).forEach(q=>{const w=l.find(y=>y.n==q[0]);show(w,l,D);if(!q[1].includes(String(raw(c,b,0,D,w)))){val[key(c,b,0,D?.n,w)]=q[1][0];sync()}});
 show(o,it,null);if(names(ct).length>1)m.cur.push(subRows().findIndex(x=>x.si==b&&!x.ni));m.cur.push(Math.max(0,rows().indexOf(o)));if(d>=0){m.d=o;m.lv='deep';const x=o.sub[d];show(x,o.sub,o);m.cur.push(Math.max(0,rows().indexOf(x)))}}
const title=()=>{const c=M.cats[m.c];return m.lv=='main'?'Menu':m.lv=='sub'?c.n:m.lv=='deep'?m.d.n.replace(/^AUX Bus/,`AUX ${m.n+1} Bus`):c.subs[m.s].names[m.n]||c.n};
function strips(){const cn=M.cats[m.c].n;if(m.lv!='items'&&m.lv!='deep')return;const it=M.cats[m.c].subs[m.s].items,g=x=>raw(m.c,m.s,m.n,null,it.find(y=>y.n==x)),db=v=>v==null?'':v<=-80?'-INF dB':v.toFixed(1)+' dB';
 if(cn=='Audio Input')return [{n:'Main Send',v:g('Input Level'),t:db(g('Input Level')),solo:g('Solo')=='ON',mute:g('Input Mute')=='ON'},...[1,2].map(i=>{const v=g(`AUX ${i} Bus: Send Level`);return {n:`AUX ${i} Send`,v,t:db(v),pt:g(`AUX ${i} Bus: Send Point`)}})];
 if(cn=='Audio Output'&&(m.s==1||m.s==2))return [{n:M.cats[m.c].subs[m.s].names[m.n],v:g('Level'),t:db(g('Level')),red:1,solo:g('Solo')=='ON',mute:g('Mute')=='ON'}]}
/* what the monitor draws: a pictured window, or null */
function menu(){if(!m)return null;const r=rows(),i=m.cur.at(-1),c=M.cats[m.c],T={title:title(),ico:m.lv=='main'?0:c.no};
 if(m.lv=='main')return i<MAIN?{...T,p:11,more:1,lines:r.slice(0,MAIN).map((o,j)=>({l:o.n,ico:o.no,cur:j==i}))}:null;
 if(m.lv=='sub'){const q=P.subs[c.n];if(!q||!q.r.some(x=>x[0]==r[i].n))return null;return {...T,p:q.p,more:names(c).length>q.r.filter(x=>x[0]).length,lines:q.r.map(([n,v])=>n?{l:n,v:v[0]=='='?(()=>{const y=names(c).find(z=>z.n==n),o=c.subs[y.si].items.find(z=>z.n==v.slice(1));return raw(m.c,y.si,y.ni,null,o)})():v,arrow:1,cur:n==r[i].n}:{gap:1})}}
 const o=r[i],pl=plan(),q=pl.segs.find(q=>q.r.some(x=>x.o==o));if(!q)return null;
 if(ed?.i!=null)return {title:lab(o),ico:c.no,pick:1,p:[29,107],lines:ops(o).map((x,j)=>({l:x,tick:x==val1(o),cur:j==ed.i}))};
 return {...T,p:q.p,strips:strips(),more:pl.rest.length+pl.segs.length>1,lines:q.r.map(x=>x.o?{...row1(x.l,x.o,x.o==o),sub:x.sub}:x)}}
/* everything the manual lists but does not picture */
function list(){const el=$('#list'),x=lon()&&lx.T();if(x&&x.k=='files'&&x.save){el.hidden=false;const h=`<b>File name</b><p>The manual names these two but does not show where they stand on this screen, so this is a plain list.</p>`+[['name','File Name',x.nm],['save','Save','']].map(([i,a,b])=>`<button data-a="lx:${i}" class="${x.cur==i?'on':''}"><span>${a}</span><span>${esc(b)}</span></button>`).join('');if(el.innerHTML!=h)el.innerHTML=h;return}if(x||!m||menu()){el.hidden=true;el.innerHTML='';return}el.hidden=false;const r=rows(),i=m.cur.at(-1),lv=m.lv,from=lv=='main'?MAIN:lv=='sub'?(P.subs[M.cats[m.c].n]?.r.filter(x=>x[0]).length||0):r.length-plan().rest.length;
 const v=(o,on)=>on&&ed?.i!=null?ops(o)[ed.i]:sh(o);
 const h=`<b>${esc(lv=='main'?'More menus':title())}</b><p>The manual lists these but shows no picture of the window, so this is a plain list, not the real layout.</p>${r.slice(from).map((o,j)=>{const k=from+j;return `<button data-r="${k}" class="${k==i?'on':''}"><span>${esc(lv=='main'||lv=='sub'?o.n:lab(o))}</span><span class="${k==i&&ed?'ed':''}">${lv=='main'||lv=='sub'?'':esc(v(o,k==i)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}

/* ---------- switching ---------- */
let rest=0,latch=true,raf=0,anim=[],kind='auto',tnote=0;
/* the manual prints no default for these times; one second is used until you choose a time */
let unsaid=null;const secs=(c,n,i)=>{const v=look(c,n,i);unsaid=v==null?[c,n,i]:null;return v??1};
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const step=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)}
const air=()=>S.op=='A/B'&&S.t>=1?S.B:S.A;
function done(){if(look('System','Effects Transition Sync')=='ON')for(const l of [...S.p,...S.d])l.on=l.pvw?1:0;if(/Link/.test(look('System','AUX Linked PGM'))){for(const i of [1,2])if(look('System','AUX Linked PGM: AUX '+i)=='ON')put('Video Assign',`AUX ${i} Source`,S.asn[air()-1]);sync()}}
function take(cut){if(S.busy||S.t>0&&S.t<1)return;const ab=S.op=='A/B',to=ab&&S.t>=1?0:1;S.dir=to?0:1;const fin=()=>{S.busy=0;if(!ab){[S.A,S.B]=[S.B,S.A];S.t=0}else{S.t=to;latch=Math.abs(S.f-S.t)<.02}done()};if(cut){S.t=to;fin();S.ct=1;setTimeout(()=>{S.ct=0;post()},350);return}S.busy=1;ease(secs('Mix/Wipe',S.tt+' Time'),q=>S.t=Math.min(.999,Math.max(.001,to?q:1-q)),fin)}
function press(cut){if(S.op=='Dissolve'){kind=cut?'cut':'auto';note=`The next source you press comes in ${cut?'as a cut':'with the '+S.tt.toLowerCase()}.`;return}
 if(S.op=='A/B'){const v=look('System',cut?'CUT Button Assign':'AUTO Button Assign');if(/Transform/.test(v)){note='Transform switches only while you hold the button. That is not rebuilt here.';return}if(!v.includes(S.t>=1?'◀':'▶')){note=`With ${v} this button only switches to the ${S.t>=1?'PST/B':'PGM/A'} bus, which is already on air.`;return}cut=/Cut/.test(v)}take(cut)}
function fader(v){S.f=v;if(S.busy||S.op=='Dissolve')return;if(S.op=='A/B'){if(!latch){if(Math.abs(v-S.t)<.04)latch=true;else return}if(S.t<=0)S.dir=0;if(S.t>=1)S.dir=1;const was=S.t;S.t=v;if((v<=0||v>=1)&&was!=v)done()}else{const p=Math.abs(v-rest);S.dir=0;S.t=p;if(p>=1){[S.A,S.B]=[S.B,S.A];S.t=0;rest=v;done()}}}
const layer=(l,s)=>{if(l.on>0&&l.on<1)return;const to=l.on?0:1;ease(s,q=>l.on=to?q:1-q,()=>l.on=to)};
const LN=l=>l[0]=='p'?'PinP & KEY '+l[1]:'DSK',LL=l=>l[0]=='p'?'PinP&Key '+l[1]:'DSK',LOCKS=[[/^a(\d+)$/,q=>`PGM/A ${q[1]} Button`],[/^b(\d+)$/,q=>`PST/B ${q[1]} Button`],[/^cut$/,()=>'CUT Button'],[/^auto$/,()=>'AUTO Button'],[/^mode$/,()=>'MODE Button'],[/^inas$/,()=>'INPUT ASSIGN Button'],[/^trans$/,()=>'TRANSITION Button'],[/^fader/,()=>'Video Fader'],[/^split(\d)/,q=>`SPLIT ${q[1]} Button`],[/sqon/,()=>'SEQUENCER ON Button'],[/^sqprev/,()=>'PREVIOUS Button'],[/^sqnext/,()=>'NEXT Button'],[/^([pd]\d)(src|pvw|pgm)$/,q=>`${LL(q[1])} ${{src:'SOURCE',pvw:'PVW',pgm:'PGM'}[q[2]]} Button`],[/^mon(\d)/,q=>`MONITOR ${q[1]} Button`],[/^fade$/,()=>'OUTPUT FADE Button'],[/^cap$/,()=>'CAPTURE IMAGE Button'],[/^alev$/,()=>'AUDIO LEVEL Button'],[/^asetup$/,()=>'AUDIO MIXER SETUP Button'],[/psetup$/,()=>'ASSIGNABLE PADS SETUP Button'],[/^pad(\d)/,q=>'ASSIGNABLE PAD '+q[1]],[/^(hold:)?x\d/,()=>S.row?'':['AUX 1 Button','AUX 2 Button','MEMORY Button','MACRO Button'][S.mode]]];
const locked=a=>{for(const [r,f] of LOCKS){const q=r.exec(a);if(q){const n=f(q);return !!n&&look('System','Panel Lock>'+n)=='ON'}}return false};
const FULL=['V.Player/SRT In',...[1,2,3,4].map(i=>'HDMI '+i),...[1,2,3,4].map(i=>'SDI '+i),...Array.from({length:32},(_,i)=>'Still '+(i+1))];
let seq=0;
const srcName=l=>l[0]=='p'?['PinP&Key','Source',l[1]-1]:['DSK',look('DSK','DSK Mode')=='External Key'?'Fill Source':'DSK Source',0];
/* jobs of the pads that the manual names for the factory state (pages 4, 23, 35, 61, 67 and 31) */
const FACT=(b,n)=>b=='A'?['Audio Player']:{B1:['Video','Freeze'],B2:['Auto Switching','Auto Switching'],B5:['Stream&Record','','Setup'],B6:['Video Player/SRT In','','Setup']}[b+n]||[null];
function runPad(n){const nm=`Pad ${S.bank}-${n}`,g=x=>look('Assignable Pads',nm+'>'+x);let c=g('Category'),f=c&&c!='Audio Player'?g('Function'):'',v=c&&c!='Audio Player'?g('Value'):'';if(!c)[c,f='',v='']=FACT(S.bank,n);
 if(!c){note=`${nm}: the manual text does not say what this pad does from the factory. Give it a job under Assignable Pads in the menu.`;return}
 if(f=='Freeze'){put('Freeze','Freeze',S.frz?'OFF':'ON');sync();note=S.frz?'The incoming pictures are frozen.':'The pictures move again.'}
 else if(c=='Auto Switching'&&f=='Auto Switching'){put('Auto Switching','Auto Switching',S.as?'OFF':'ON');seq=performance.now();sync();const t=look('Auto Switching','Type');note=!S.as?'Auto switching is off.':t=='Input Scan'?'Input Scan is on. In the menu, set the time of each input; the manual prints no start values.':`On the unit this now runs as ${t}. Only Input Scan is rebuilt here.`}
 else if(c=='Scene Memory')load(num(v));else if(c=='Audio Player')note='On the unit this pad plays the sound file loaded in it. There is no sound here.';else if(c=='N/A')note=nm+' has no job.';else note=`On the unit this pad now runs: ${[c,f=='---'?'':f,v=='---'?'':v].filter(Boolean).join(', ')}.`}
const mbtn=n=>num(look('Macro',`Button Assign>MACRO ${n} Button`))||n;
let rn='';
function act(a){note='';rn='';const q=a.match(/^(a|b|x|pad)(\d+)$/);
 if(a=='power'){if(!S.pw){S.pw=1;return post()}if(ask?.pw){ask=null;S.dlg=null;return post()}m=null;S.cap=S.mix=0;ask={pw:1,y:1,t:['Shut Down','Cancel : Press the power switch again.'],b:['OK'],p:11,f:()=>{S.pw=0;note='The switcher is off.'}};note='Push VALUE to finish shutting down, or press POWER again to cancel.';return post()}
 if(lx.recording()&&/^(cut|auto|p[12]p(gm|vw))$/.test(a)&&S.pw&&!locked(a)&&!S.busy){const t=lx.T().n;if(a=='auto')lx.rec({f:'PGM Take',v:['Auto','Input '+(S.op=='A/B'&&S.t>=1?S.A:S.B)],t:'After Previous'});else if(a=='cut'){lx.rec({f:'PGM Take',v:null,t:'After Previous'});rn='The manual only shows how this list writes AUTO, so the line for CUT has no details here.'}else{const l=S.p[a[1]-1],o=k=>(a.endsWith(k)?!l[k=='pgm'?'on':'pvw']:l[k=='pgm'?'on':'pvw'])?'On':'Off';lx.rec({f:'PinP&Key On/Off',v:['PinP&Key '+a[1],'Auto',o('pgm'),o('pvw')],t:'After Previous'})}}
 if(!S.pw){note='The power is off. Pick the POWER button on the model to turn it on.';return post()}
 if(locked(a)){note='This control is locked. On the unit the MENU button blinks. Unlock it in System, Panel Lock.';return post()}
 if(S.ph&&!(q&&q[1]=='pad'))S.ph=0;
 if(q){const n=+q[2],r=q[1];
  if(r=='pad'){if(S.ph){S.bank='ABCDEFGH'[n-1];S.ph=0;note=`Bank ${S.bank}. The colours are those on the manual's picture of the pads.`}else runPad(n)}
  else if(r=='x'){const s=S.asn[n-1];if(S.row){const [c,i,k]=srcName(S.row);if(s=='N/A')note='Nothing is assigned to this button.';else put(c,i,s,k);sync()}else if(S.mode<2){if(s!='N/A')put('Video Assign',`AUX ${S.mode+1} Source`,s);sync()}else if(S.mode==2)load(num(look('Scene Memory',`Button Assign>MEMORY ${n} Button`)));else lx.macro(mbtn(n))}
  else if(S.ia){const i=n+(wide(S.op)&&r=='b'?8:0),k=FULL.indexOf(S.asn[i-1]),L=FULL.length;put('Video Assign','Input '+i,FULL[k<0?0:(k+(r=='a'?L-1:1))%L]);sync();note=`Cross-point ${i} now shows ${S.asn[i-1]}. Press INPUT ASSIGN again to let go of it.`}
  else if(S.op=='Dissolve'){const i=n+(r=='b'?8:0);if(!S.busy&&i!=S.A){S.B=i;take(kind=='cut')}}
  else if(S.op=='PGM/PST(16)')S.B=n+(r=='b'?8:0);else S[r.toUpperCase()]=n}
 else if(a=='cut'||a=='auto')press(a=='cut');else if(a=='trans')S.tt=S.tt=='Mix'?'Wipe':'Mix';
 else if(a=='mode'){if(S.row)S.row='';else S.mode=(S.mode+1)%4}
 else if(a=='inas'){S.ia=1-(S.ia||0);if(S.ia)note='INPUT ASSIGN is held. Press a PGM/A or PST/B button to step it to another source. Press INPUT ASSIGN again to let go.'}
 else if(/^[pd]\dsrc$/.test(a)){const l=a.slice(0,2);S.row=S.row==l?'':l}
 else if(/^[pd]\dpvw$/.test(a)){const l=S[a[0]][a[1]-1];l.pvw=1-l.pvw;size(a,l.pvw)}else if(/^[pd]\dpgm$/.test(a)){const l=S[a[0]][a[1]-1];size(a,!l.on);layer(l,a[0]=='p'?secs('PinP&Key','Time',a[1]-1):secs('DSK','DSK Time'))}
 else if(a.startsWith('set:')){const [,g,n,d]=a.split(':'),[c,s,i]=g.split('.').map(Number),o=M.cats[c].subs[s].items[i],k=key(c,s,n,'',o),v=raw(c,s,+n,null,o);val[k]=v==null?near(o):clamp(o,v+ +d);if(M.cats[c].n=='PinP&Key'&&!S.p[n].on)S.p[n].pvw=1;sync();note=`${M.cats[c].subs[s].names[n]||M.cats[c].n}, ${o.n}: ${M.fmt(o,val[k])}${v==null?'. The manual prints no start value, so this begins at the value shown':''}${/Position|Center/.test(o.n)?'. The manual does not say which way the picture moves, so the direction here is not confirmed.':''}`}
 else if(/^split\d$/.test(a)){const i=a[5]-1;S.split[i]=1-S.split[i];if(S.split[i])S.split[1-i]=0}
 else if(/^mon\d$/.test(a)){S.mon=+a[3];S.mix=0;sync()}
 else if(a=='alev'){S.mix=1-S.mix;S.cap=0;if(S.mix&&lx.T()?.k!='seq')lx.close();if(S.mix)note='The All tab of the audio level screen. The meters are empty because there is no sound here. The other tabs are not rebuilt.'}
 else if(a=='asetup'){if(S.ks){S.ks=0;m=null}else{S.ks=1;S.mix=S.cap=0;ed=ask=S.dlg=null;m={lv:'items',c:CI('Audio Knob Assign'),s:0,n:0,cur:[CI('Audio Knob Assign'),0]}}}
 else if(a=='psetup'){if(m&&M.cats[m.c].n=='Assignable Pads')m=null;else{ed=ask=S.dlg=null;S.mix=S.cap=S.ks=0;m={lv:'items',c:CI('Assignable Pads'),s:0,n:0,cur:[CI('Assignable Pads'),0]};note='On the unit this opens a bar with the eight pads (page 97). Here you get the same settings as a list.'}}
 else if(a=='hold:psetup'){S.ph=1;note='SETUP is held. Press pad 1 to 8 for bank A to H.'}
 else if(a=='fade'){if(S.fade>0&&S.fade<1)return post();const to=S.fade?0:1;if(!S.fc)note='The manual does not print the factory colour of the fade, so black is used here.';ease(secs('System','Output Fade Time'),x=>S.fade=to?x:1-x,()=>S.fade=to)}
 else if(a=='cap'){S.cap=S.cap?0:1;S.mix=0;m=null;if(S.cap)note='Turn VALUE to choose where to store the picture, and push it. Then choose the picture.'}
 else if(a=='hold:sqon'){m=null;S.mix=S.cap=0;put('Sequencer','Sequencer',S.sq?'OFF':'ON');sync();note=S.sq?'The sequencer is on. NEXT plays the first step.':'The sequencer is off.'}else if(a=='sqon')note='Hold this button to turn the sequencer on or off.';
 else if(/^sq/.test(a)){if(!S.sq)note='Turn the sequencer on first: hold ON.';else if(a=='sqnext')lx.next();else lx.prev()}
 else if(/^hold:x\d+$/.test(a)){if(S.row||S.mode<2)return act(a.slice(5));if(S.mode==2)save(+a.slice(6));else{m=null;S.mix=S.cap=0;const n=mbtn(+a.slice(6));lx.open({back:[{k:'mlist',n,inn:0,cur:'list'}],k:'mrec',n,r:[],cur:'b:Apply'});note='Recording. Use CUT, AUTO or the PinP & KEY buttons; each step comes into the list.'}}
 else if(a=='menu'){const L=lon()&&lx.T().k!='seq';if(L){lx.close();if(S.sq)lx.seqOn()}if(m||L){m=null;S.ks=0}else m={lv:'main',c:0,s:0,n:0,cur:[0]};S.mix=S.cap=0;ed=ask=S.dlg=null}else if(a=='exit')back();else if(a.startsWith('lx:'))lx.tap(a.slice(3));else if(a=='hold:push')reset();else if(a=='push')push();
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if(a.startsWith('fader:')){$('#f').value=a.slice(6);fader(+a.slice(6))}
 post()}
const size=(a,on)=>{if(on&&a[0]=='p'&&S.p[a[1]-1].s==null)note='The manual does not print the start size of an inset. The size on the screen here is only for practice, until you choose one.'};

/* ---------- lists: memories, macros, sequencer, files, keyboard (lists.js). Texts and values from pages 76 to 94 ---------- */
const FN='PGM Take,PGM/PST Select,AUX Select,Input Assign,Transition Time,Transition Type,PinP&Key On/Off,PinP&Key Source,PinP&Key Window,PinP&Key Cropping,PinP&Key View,DSK On/Off,DSK Source,Split On/Off,Split Type,Split Position,Audio Input Level,Audio Input Mute,Audio Output Level,Audio Output Mute,Audio Player Control,Video Player Control,Scene Memory,Memory Fade Time,Memory Fade On/Off,Macro,Output Fade,External Rec Control,GPO One Shot,GPO Alternate,Camera Preset Recall,Yamaha Mixer Control,Graphics Presenter,Wait'.split(',');
const INP=N8.map(n=>'Input '+n),PK=['PinP&Key 1','PinP&Key 2'],win=[0,0,35],demoTh=()=>{const h='HDMI 1',s=(x,y)=>[x,y,.3,.31,h],b=(x,y,w,q)=>[x,y,w,q,h];return {1:{m:h,p:[]},2:{m:h,p:[s(0,0),s(.7,0)]},3:{m:h,p:[]},4:{m:h,p:[s(0,0),s(.7,0)]},5:{m:h,p:[b(0,.25,.5,.5),b(.5,.25,.5,.5)],d:[.67,.79,h]},6:{m:h,p:[b(.32,0,.68,.66),b(0,.67,.32,.33)],d:[.67,.79,h]},7:{m:h,p:[b(0,0,.68,.66),b(.68,.67,.32,.33)],d:[.67,.79,h]},8:{m:h,p:[]}}};
const DF=n=>({n,s:n.endsWith('scene')?'32KB':'1KB',d:'2024/08/05',t:'20:45'}),row4=()=>[...[1,2].map(i=>({f:'PinP&Key Window',v:[i,...win],t:'After Previous'})),...PK.map(k=>({f:'PinP&Key On/Off',v:[k,'Auto','On','On'],t:'After Previous'}))];
const lx=LISTS({macro:'MACRO',memory:'MEMORY',mems:32,kbm:'Memory ',kbn:'Macro ',kbf:'File Name',done:'Completed.',items:V80.litems,pages:[[1,25],[26,50],[51,75],[76,100]],tm:['After Previous','Same As Previous'],fn:FN,sf:['PGM Take','Scene Memory','Macro'],inp:INP,times:['Pause','Auto',...Array.from({length:120},(_,i)=>i+1+'sec')],t0:6,ext:{scene:'.v80scene',macro:'.rmc',seq:'.rsq'},
 w:{save:'Save',init:'Initialize',name:'Name Edit',edit:'Edit',exe:'Execute',copy:'Copy',swap:'Swap',pre:'Preview',rec:'Rec',move:'Move',dup:'Duplicate',clear:'Clear',apply:'Apply',prot:'Memory Protect is on, so nothing is cleared.'},
 F:{'PGM Take':{p:[['Take Type',['Auto']],['PGM Ch',INP]],row:v=>[`PGM Take(${v[0]})`,'PGM Ch:'+v[1]],run:v=>toAir(num(v[1]))},'PinP&Key On/Off':{p:[['Target',PK],['Take Type',['Auto']],['PGM',['On','Off']],['PVW',['On','Off']]],row:v=>[`${v[0]} On/Off(${v[1]})`,`PGM:${v[2]}/PVW:${v[3]}`],run:v=>{const i=num(v[0])-1,l=S.p[i],s=secs('PinP&Key','Time',i);l.pvw=+(v[3]=='On');if(!!l.on!=(v[2]=='On'))layer(l,s);return s}},
  'PinP&Key Window':{p:null,row:v=>[`PinP&Key ${v[0]} Window(0.0sec)`,`H:${v[1].toFixed(1)}%/V:${v[2].toFixed(1)}%/Size:${v[3].toFixed(1)}%`],run:v=>{['Position H','Position V','Size'].forEach((n,j)=>put('PinP&Key','Window: '+n,v[j+1],v[0]-1));sync()}}},
 ask:{move:[(a,b)=>[`Move Function ${a} to ${b}`,'Are You Sure?'],83],del:[n=>[`Delete Function ${n}`,'Are You Sure?'],83],sdel:[n=>[`Delete Sequence ${n}`,'Are You Sure?'],91],save:[(n,k)=>k=='scene'?['Are you sure you want to save?',`"${n}"`]:[`Are you sure you want to save "${n}"?`],79],load:[(n,k)=>k=='scene'?['Are you sure you want to load?',`"${n}"`]:[`Are you sure you want to load "${n}"?`],80]},
 data:()=>({th:demoTh(),sn:{},mn:Object.fromEntries([1,2,3,4,5].map(i=>[i,'DEMO'+i])),mac:{1:row4()},unk:[2,3,4,5],seq:[{f:'PGM Take',v:'Input 1',t:'5sec'},...[1,2,3,4].map(v=>({f:'Macro',v,t:'5sec'}))],files:{scene:[[DF('scene_data.v80scene')],[]],macro:[[DF('macro1.rmc')],[]],seq:[[DF('seq1.rsq')],[]]}})},
 {note:s=>note=s,said:()=>note,ask:(t,p,f)=>{ask={y:0,f,t,b:['Cancel','OK'],p}},post:()=>post(),load:n=>{if(!saved[n]&&lx.D.th[n]){S.mem=n;note=`Memory ${n} is a demo of the factory. The manual shows only this small picture of it, not its settings, so nothing else changes here.`}else load(n)},prot:()=>look('Scene Memory','Memory Protect')=='ON',
 save:n=>{save(n);if(!saved[n])return;const c=S.d[0];lx.D.th[n]={m:S.asn[air()-1],p:S.p.filter(p=>p.on).map(p=>{const s=(p.s??30)/100,w=s*(p.ch??100)/100,q=s*(p.cv??100)/100;return [Math.max(0,Math.min(1-w,.5+p.h/100-w/2)),Math.max(0,Math.min(1-q,.5+p.v/100-q/2)),w,q,p.src]}),d:c.on?[.67,.79,c.src]:null}},clear:n=>{delete saved[n];delete S.saved[n];if(S.mem==n)S.mem=0},
 take:v=>toAir(num(v)),snap:()=>JSON.stringify({v:val,s:Object.fromEntries('A,B,t,f,p,d,split,fade,mem'.split(',').map(k=>[k,S[k]]))}),back:j=>{const q=JSON.parse(j);for(const k in val)delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);anim=[];S.busy=0;sync()},repeat:t=>{const on=look('Sequencer','Repeat Execute')=='ON';if(t)put('Sequencer','Repeat Execute',on?'OFF':'ON');return +(t?!on:on)},on:()=>S.sq,
 pack:(k,D)=>JSON.stringify(k=='scene'?{saved,th:D.th,sn:D.sn}:k=='macro'?{mac:D.mac,mn:D.mn,unk:D.unk}:{seq:D.seq}),unpack:(k,j,D)=>{const q=JSON.parse(j);if(k=='scene'){for(const n in saved)delete saved[n];Object.assign(saved,q.saved);S.saved=Object.fromEntries(Object.keys(saved).map(n=>[n,1]));D.th=q.th;D.sn=q.sn}else Object.assign(D,q)}});
/* put a cross-point on air with AUTO; gives the time it takes */
function toAir(n){if(S.busy)return .2;if(air()==n)return 0;if(S.op=='A/B')S[S.t>=1?'A':'B']=n;else S.B=n;take(0);return secs('Mix/Wipe',S.tt+' Time')}
const lon=()=>lx.T()&&!(m&&lx.T().k=='seq'),LIST={'Scene Memory':{'Save/Load':()=>({k:'scene',pg:0,mode:'',cur:'m:1'}),'!':'scene'},Macro:{Execute:()=>({k:'mgrid',mode:'Execute',pg:0,cur:'m:1'}),Edit:()=>({k:'mgrid',mode:'Edit',pg:0,cur:'m:1'}),'!':'macro'},Sequencer:{'List Edit':()=>({k:'slist',inn:0,cur:'list'}),'!':'seq'}};
const toList=(cn,o)=>{const q=LIST[cn];if(!q)return;const k=q['!'];if(/Storage$/.test(o.n))return {k:'files',kind:k,save:+/^Save/.test(o.n),md:0,nm:{scene:'scene_data',macro:'macro_data',seq:'seq_data'}[k],cur:'list'};return q[o.n]?.()};
const LTXT={scene:['Scene Memory','Push a memory to recall it. Or choose Save, Initialize, Name Edit or Thumbnail first, and then the memory.',[76,77]],thumb:['Thumbnail Position','Where the names stand in the small picture of this memory.',78],mgrid:['Macros','Orange macros hold something. Push one to choose it.',[81,84,85]],mlist:['Macro edit','Push the list to go into it. Then push a line to change it, or Add Function for a new one.',[81,82]],mfn:['Function Edit','Push a line, turn VALUE to change it, push again. EXIT goes back.',[81,82,83]],mrec:['Macro Rec','What you do on the panel comes into this list. Apply keeps it.',84],slist:['Sequencer list','Push the list to go into it. Then push a line to change it, or Add Function for a new one.',[89,90]],sfn:['Function Edit','Push a line, turn VALUE to change it, push again. EXIT goes back.',[89,90,92]],seq:['Sequencer','NEXT plays the next step. Auto plays them all by itself.',[91,92]],files:['Files','Choose the storage or a file.',[79,80,87,93]],kb:['Keyboard','Turn VALUE to a key and push it. The blue key is Enter.',[78,79,86]]};

/* ---------- drawing and messages ---------- */
const cx=$('#c').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
/* what the panel had to fill in because the manual prints no factory value; stays in view until you set it */
const ours=()=>{const l=[];if(unsaid&&look(...unsaid)!=null)unsaid=null;if(unsaid)l.push(`${unsaid[1]}: the manual prints no factory value. The one second here is only for practice, not a value of the switcher. Set it in the menu.`);if(S.p.some(p=>(p.on||p.pvw)&&p.s==null))l.push('Window: Size: the manual prints no factory value. The size of the inset here is only for practice. Set it in the PinP & KEY menu.');return l.map(x=>`<p class="o">${esc(x)}</p>`).join('')};
function why(){let h;if(note)h=`<p>${esc(note)}</p>`;else if(ask)h=`<b>${esc(ask.t[0])}</b><p>Turn VALUE to choose, push to confirm.</p>${pg(ask.p)}`;else if(lon()){const [a,b,p]=LTXT[lx.T().k];h=`<b>${a}</b><p>${lx.T().mv!=null?'Turn VALUE to choose the new place, push to confirm.':lx.T().ed?'Turn VALUE to change it, push to confirm.':b}</p>${pg(p)}`}else if(m){const o=cur(),c=M.cats[m.c];if(m.lv=='main')h=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p><p class="o">Push VALUE to open it.</p>${pg(o.p)}`;else if(m.lv=='sub')h=`<b>${esc(o.n)}</b><p>${esc(c.what)}</p>${pg(c.subs[o.si].p)}`;else h=`<b>${esc(lab(o))}</b><p>${esc(o.what)}</p>${M.opts(o)?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(M.opts(o))}</p>`:''}${pg(o.p)}`}
 else h=`<b>Practice panel</b><p>Press MENU, or switch sources with the PGM/A and PST/B rows, CUT, AUTO and the fader. The numbered tiles stand in for your cameras.</p>${pg(11)}`;h+=ours();if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){if(rn&&!note)note=rn;S.bl=bl;S.x=lx.view();S.sqb=lx.Q.run;S.sqn=S.sq&&lx.Q.at?1:0;S.mhas=[0,...N8.map(n=>{const k=mbtn(n);return lx.D.unk.includes(k)||(lx.D.mac[k]||[]).length>0})];if((look('Sequencer','Auto Sequence')=='ON')!=!!lx.Q.auto)put('Sequencer','Auto Sequence',lx.Q.auto?'ON':'OFF');S.dlg=ask&&{t:ask.t,b:ask.b,y:ask.y};S.menu=menu();S.mo=+(!!m&&!S.ks);list();const L=V80.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#tt').textContent='TRANSITION: '+S.tt.toUpperCase();$('#md').textContent='MODE: '+['AUX 1','AUX 2','MEMORY','MACRO'][S.mode];$('#xh').textContent='AUX / MEMORY / MACRO / SOURCE buttons, now: '+(S.row?LN(S.row)+' SOURCE':['AUX 1','AUX 2','MEMORY (hold to save)','MACRO'][S.mode]);$('#ph').textContent=S.ph?'Choose bank A to H':'Pads, bank '+S.bank;$('#f').value=S.f;
 V80.draw(cx,960,544,S);why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
let hidden=false;new IntersectionObserver(e=>hidden=!e[0].isIntersecting).observe($('#c'));
function scan(){if(!S.as||S.busy||S.cap||look('Auto Switching','Type')!='Input Scan'||look('Auto Switching','Scan Target')!='Video Input')return;const t=n=>look('Auto Switching',`Input ${n} Time`)||'Off',c=air(),w=parseFloat(t(c));if(performance.now()-seq<(w||0)*1000)return;seq=performance.now();
 const ok=n=>t(n)!='Off'&&S.asn[n-1]!='N/A'&&(!/Still/.test(S.asn[n-1])||S.stills[num(S.asn[n-1])-1]),all=N8.filter(n=>ok(n)&&n!=c);if(!all.length)return;const o=look('Auto Switching','Scan Sequence'),n=o=='Random'?all[Math.floor(Math.random()*all.length)]:o=='Reverse'?all.filter(x=>x<c).at(-1)??all.at(-1):all.find(x=>x>c)??all[0];S[S.op=='A/B'&&S.t>=1?'A':'B']=n;take(0)}
setInterval(()=>{if(document.hidden)return;bl=1-bl;scan();if(S.x&&(S.x.mode||S.x.src)||Object.values(V80.lights(S)).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==m.cur.at(-1);ed=same?ed:null;m.cur[m.cur.length-1]=k;note='';if(m.lv=='main'||m.lv=='sub'||same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for VALUE, the eight buttons above PGM/A and ON of the sequencer */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|x\d+)$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#f').oninput=e=>{if(!S.pw||locked('fader')){e.target.value=S.f;note='The fader is locked or the power is off.';return post()}note='';fader(+e.target.value);post()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;S.cap=0;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);sync();post();window.__sim={S,act,go,val,lx};
}
