/* VR-6HD practice panel: a working copy of the switching, the mixer controls and the whole menu, with the touch display. */
{
const S=VR6.start(),M=VR6MENU,P=VR6PIC,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/VR-6HD_Reference_eng05_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N6=[1,2,3,4,5,6],N7=[1,2,3,4,5,6,7],CN=i=>i==7?'7/8':i;
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`;
$('#a').innerHTML=`<canvas id="c" width="960" height="544" role="img" aria-label="Touch display. Touch the tiles, lines and arrows."></canvas>
<div class="ctl">${K('menu','MENU')}${K('exit','EXIT')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="xh"></h3><div class="row six">${N6.map(n=>K('s'+n,n)).join('')}</div></div>
<div class="two">${G('Change the picture',K('cut','CUT')+K('auto','AUTO'))}${G('TRANSITION',K('t_mix','MIX')+K('t_wipe','WIPE')+K('t_split','SPLIT'))}
${G('MODE',K('m_in','INPUT SELECT')+K('m_aux','AUX')+K('m_mem','SCENE MEMORY')+K('m_mac','MACRO'))}${G('Display and output',K('mon','MONITOR')+K('pset','PANEL SETUP')+K('fade','OUTPUT FADE'))}
${[1,2].map(n=>G('PinP &amp; KEY '+n,K(`p${n}pvw`,'PVW')+K(`p${n}pgm`,'PGM'))).join('')}${G('DSK',K('d1pvw','PVW')+K('d1pgm','PGM'))}${G('AUDIO EFFECT',K('aeset','SETUP')+N6.slice(0,3).map(n=>K('ae'+n,`<span id="ae${n}"></span>`)).join(''))}</div>
<div class="g"><h3>AUDIO MIXER</h3><div class="mix">${[...N7,8].map(i=>{const m=i>7;return `<div>${K(m?'setm':'set'+i,'SETUP')}${m?'<span></span>':K('solo'+i,'SOLO')}${K(m?'mutem':'mute'+i,'MUTE')}<div class="fw"><input type="range" min="0" max="1" step=".005" value="0" data-f="${i-1}" aria-label="${m?'MAIN fader':'Fader '+CN(i)}"></div><b>${m?'MAIN':CN(i)}</b></div>`}).join('')}</div></div>
<div class="two">${G('AUDIO PLAYER',K('apset','SETUP')+N6.map(n=>K('pad'+n,n)).join(''))}${G('LEVEL knobs, down and up',['AP','A1','A2','USB','ST'].map((t,i)=>`<span class="kn">${B(`kn:${i}:-1`,'−',t+' down')}<i>${t}</i>${B(`kn:${i}:1`,'+',t+' up')}</span>`).join(''))}</div>`;

/* ---------- menu values ---------- */
const val={},CI=n=>M.cats.findIndex(c=>c.n==n);
/* an address: category c, window s, tab n, deeper window d, line o. Lines of SEND SETTINGS are the same value as in the input. */
const AD=(c,s,n,d,o)=>{if(o.at){const [s2,n2,i]=o.at;return {c,s:s2,n:n2,d:null,o:M.cats[c].subs[s2].items[i],as:o}}return {c,s,n,d:d||null,o}};
const key=a=>[a.c,a.s,a.n,a.d?.n||'',a.o.n].join('|'),lst=a=>a.d?a.d.sub:M.cats[a.c].subs[a.s].items,sib=(a,n)=>({...a,o:lst(a).find(x=>x.n==n),as:null});
const opt=a=>a.o.by?a.o.tab(...a.o.by.map(b=>raw(sib(a,b)))):a.o.o;
const begin=a=>{const o=a.o,c=M.cats[a.c].n;if(c=='PinP/DSK'&&a.s==0){if(o.n=='POSITION H'&&a.n)return 40;if(o.n=='POSITION V')return 0}return M.start(o)};
const raw=a=>{const v=val[key(a)]??begin(a);if(!a.o.by)return v;const q=opt(a);return q.includes(v)?v:q[0]};
const find=(cat,name,sub)=>{const [a,b]=name.split('>'),c=CI(cat);for(const [s,q] of M.cats[c].subs.entries()){const ni=sub?q.names.indexOf(sub):0;if(ni<0||sub&&!q.names.length)continue;for(const o of q.items)if(o.n==a){if(!b)return AD(c,s,ni,null,o);const x=o.sub.find(y=>y.n==b);if(x)return AD(c,s,ni,o,x)}}throw Error(cat+'/'+(sub||'')+'/'+name)};
const look=(cat,name,sub)=>raw(find(cat,name,sub)),put=(cat,name,v,sub)=>{val[key(find(cat,name,sub))]=v};
const met=a=>!a.o.when||a.o.when.every(w=>{const x=sib(a,w[0]);return met(x)&&w[1].includes(String(raw(x)))});
const num=v=>+(String(v).match(/\d+/)||[0])[0],fps=()=>parseFloat(look('SYSTEM','FRAME RATE'));
const txt=(a,two)=>{const o=a.o,c=M.cats[a.c].n;if(!met(a))return '---';if(c=='PinP/DSK'&&/^(COPY|EDIT ON)/.test(o.n))return '';if(o.t=='enter')return c=='MEMORY/MACRO/SEQ'&&/STORAGE$/.test(o.n)?'EXEC':'ENTER';if(o.t=='exec')return 'EXEC';if(c=='SYSTEM'&&o.n=='SYSTEM FORMAT')return `${raw(a)}/${look('SYSTEM','FRAME RATE')}`;if(o.t=='info')return o.n=='STATUS'?(raw(sib(a,'Bluetooth'))=='ON'?'NOT CONNECTED':'OFF'):o.v||'';const v=raw(a);if(v==null)return '';
 if(o.n=='DELAY'){const t=[`${v.toFixed(1)} msec`,`(${(v*fps()/1000).toFixed(1)} frame)`];return two?t:t.join(' ')}if(o.n=='TARGET VIDEO BITRATE')return `--- / ${(v/1000).toFixed(1)}Mbps`;if(two&&/ KEY$/.test(v)&&/^LUM/.test(v))return v.replace(' KEY','').split(/ (?=\w+$)/);const f=M.fmt(o,v);return two?f.replace(/(\d)(k?Hz)$/,'$1 $2').replace(/ %$/,/WEIGHT$/.test(o.n)?'':' %'):f};
const isSw=o=>o.t=='opt'&&!o.by&&o.o.length==2&&o.o[0]=='OFF'&&o.o[1]=='ON';

/* ---------- where we are ---------- */
let m=null,ask=null,ed=0,note='',askA=null;            // m: {lv:'main'|'grp'|'tab'|'items', c, g, s, n, d, sb, i, up}
const flat=c=>M.cats[c].n=='DASHBOARD',groups=c=>[...new Set(M.cats[c].subs.map(s=>s.g))],tabs=(c,g)=>M.cats[c].subs.flatMap((q,s)=>q.g==g?(q.names.length?q.names:['']).map((n,i)=>({n,s,i})):[]);
const uni=s=>s.replace(/\u200a/g,'');
function spec(l,k){const i=l.indexOf('>'),lab=i<0?l:l.slice(0,i),it=uni(i<0?l.replace(/^-/,''):l.slice(i+1));return {lab,it}}
const base=()=>m.d?m.d.sub.map(o=>AD(m.c,m.s,m.n,m.d,o)):flat(m.c)?M.cats[m.c].subs.flatMap((q,s)=>q.items.map(o=>AD(m.c,s,0,null,o))):M.cats[m.c].subs[m.s].items.map(o=>AD(m.c,m.s,m.n,null,o));
const nm=a=>(a.as||a.o).n;
/* the windows that the manual pictures, then the lines that it does not picture */
function plan(){const all=base(),by=n=>all.find(a=>nm(a)==n),k=M.cats[m.c].n+'/'+m.s+(m.d?'>'+m.d.n:''),f=P.pic[k],used=new Set,get=n=>raw(by(n));let segs=f?(typeof f=='function'?f(get,m.n):f):[];
 segs=segs.map(q=>{const stops=[],add=(l,c)=>{const {lab,it}=spec(l),a=it&&by(it);if(it&&!a)throw Error('layout: '+k+' '+l);if(a)used.add(a);return {lab,a}};
  if(q.r)return {...q,rows:q.r.map(x=>{if(!x)return {gap:1};if(x[0]=='=')return {l:x.slice(1)};const {lab,a}=add(x),sub=lab[0]=='-',r={l:lab.replace(/^-/,''),sub,a};if(met(a)&&!stops.some(z=>z.a==a))stops.push(r.st={a,l:r.l,row:r});return r}),stops};
  return {...q,cells:q.c.map(c=>{const [x,y,w,h,l,k,e]=c,z={x,y,w,h,k,e:e||{},l};if(/^(big|split|play|clock|meter|text)$/.test(k))return z;if(k=='fix')return z;if(k=='mem'){stops.push(z.st={mem:e.i,mac:e.mac,l:(e.mac?'Macro ':'Scene memory ')+e.i});return z}if(e?.to||k=='btn'&&e?.go){z.lab=spec(l).lab;stops.push(z.st={go:e.go,to:e.to,l:z.lab});return z}
   const {lab,a}=add(l);z.lab=lab;z.a=a;if(met(a))stops.push(z.st={a,l:lab.replace(/^-/,'').replace(/\//g,' ')||nm(a),go:e?.go,v:e?.v,one:e?.one});return z}),stops}});
 return {segs:segs.filter(q=>(q.in||'')==(m.sb||'')&&q.stops.length),all:segs,rest:m.sb?[]:all.filter(a=>!used.has(a)&&met(a)).map(a=>({a,l:nm(a),rest:1}))}}
const tileKey=()=>m.lv=='main'?'main':m.lv=='grp'?M.cats[m.c].n:M.cats[m.c].n+'/'+m.g;
/* everything the VALUE knob can stand on in this window */
function stops(){if(m.lv=='pset')return PS.map(p=>({l:p[0],rest:1,ps:p}));if(m.lv=='items'){const p=plan();return [...p.segs.flatMap((q,i)=>q.stops.map(s=>({...s,sg:i}))),...p.rest]}
 const T=P.tiles[tileKey()],all=m.lv=='main'?M.cats.map((c,i)=>({l:c.n,cat:i})):m.lv=='grp'?groups(m.c).map(g=>({l:g,grp:g})):tabs(m.c,m.g).map(t=>({l:t.n,tab:t})),pic=T?T.c.map(c=>{const s=all.find(a=>a.l==c[4]);if(!s)throw Error('tile '+c[4]);s.tile=c;return s}):[];return [...pic,...all.filter(a=>!a.tile).map(a=>({...a,rest:1}))]}
const PS=[['MODE > INPUT SELECT','VIDEO','INPUT ASSIGN',null,15],['PinP & KEY 1','PinP/DSK','PinP & KEY 1','PinP & KEY 1',36],['PinP & KEY 2','PinP/DSK','PinP & KEY 1','PinP & KEY 2',36],['DSK','PinP/DSK','DSK',null,39]];
const cur=()=>{const s=stops();m.i=Math.max(0,Math.min(s.length-1,m.i));return s[m.i]};
const down=o=>{m={...m,i:0,sb:'',root:0,...o,up:m}};
function openCat(c){const g=groups(c);if(g.length>1&&!flat(c))return down({lv:'grp',c});openGrp(g[0],c)}
function openGrp(g,c=m.c){const t=tabs(c,g);if(t.length>1&&!flat(c))return down({lv:'tab',c,g});down({lv:'items',c,g,s:t[0].s,n:t[0].i,d:null})}
/* jump straight to a window */
function jump(cat,g,tab){const c=CI(cat);if(!m)m={lv:'main',i:Math.max(0,c)};const G=g??groups(c)[0],t=tabs(c,G),x=tab?t.find(z=>z.n==tab):t.length==1||flat(c)?t[0]:null;x?down({lv:'items',c,g:G,s:x.s,n:x.i,d:null}):down({lv:'tab',c,g:G})}
const title=()=>{const c=M.cats[m.c];if(m.lv=='pset')return 'PANEL SETUP';if(m.lv=='main')return 'MENU';if(m.lv=='grp')return c.n;if(m.lv=='tab')return m.g||c.n;if(m.d)return m.d.n;if(m.ch)return 'INPUT FADER '+CN(m.ch);const q=c.subs[m.s];return q.names[m.n]&&!flat(m.c)?q.names[m.n]:c.n};
const COMMON=['STREAM/RECORD','VIDEO PLAYER/SRT IN','AUDIO PLAYER','MEMORY/MACRO/SEQ','STILL IMAGE','REMOTE','NETWORK','SD CARD/USB MEMORY','DASHBOARD','SYSTEM'].map(CI),saved={},inMem=k=>!COMMON.includes(+k.split('|')[0]);
const SV=['A','B','tt','side'];
function save(n){if(look('MEMORY/MACRO/SEQ','MEMORY PROTECT')=='ON'){note='MEMORY PROTECT is on, so nothing is saved.';return}saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>inMem(k))),s:Object.fromEntries(SV.map(k=>[k,S[k]])),l:[S.p.map(p=>[p.on,p.pvw]),[S.d.on,S.d.pvw]]});S.saved[n]=1;S.mem=n;S.flash=1;setTimeout(()=>{S.flash=0;post()},500);note=`The present settings are saved in scene memory ${n}. All six buttons light up blue for a moment.`}
function load(n){if(!saved[n]&&S.saved[n]){S.mem=n;note=`Memory ${n} is a demo of the factory. The manual shows only a small picture of it, not its settings, so nothing else changes here.`;return}if(!saved[n]){note=`Scene memory ${n} is empty in this practice panel; save something in it first.`;return}const q=JSON.parse(saved[n]);S.mem=n;for(const k in val)if(inMem(k))delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);S.p.forEach((p,i)=>[p.on,p.pvw]=q.l[0][i]);[S.d.on,S.d.pvw]=q.l[1];S.t=0;sync();note=`Scene memory ${n} is recalled.`}
const question=(t,p,f)=>{ask={t,b:['CANCEL','OK'],y:0,f,p}};
/* ---------- the VALUE knob ---------- */
const setv=(a,v)=>{val[key(a)]=v;after(a);sync()},clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
function push(){if(ask){const q=ask;ask=null;if(q.b.length<2||q.y==1)q.f();else note='Cancelled.';return}if(lon())return lx.push();if(!m)return;const s=cur();if(ed){ed=0;return}
 if(s.ps){const [,c,g,t]=s.ps;jump(c,g,t);return}if(s.cat!=null)return openCat(s.cat);if(s.grp)return openGrp(s.grp);if(s.tab)return down({lv:'items',s:s.tab.s,n:s.tab.i,d:null});
 if(s.mem)return s.mac?mac(s.mem):load(s.mem);if(s.go)return down({sb:s.go});if(s.to=='8V')return lx.open({k:'scene',pg:0,mode:'',cur:'m:1'});if(s.to)return jump(s.to);const li=s.a&&toList(s.a);if(li)return lx.open(li);
 const a=s.a,o=a.o,cn=M.cats[a.c].n;if(s.tag){ed=1;return}if(s.v){setv(a,o.n=='AUDIO PLAYER BANK'?'BANK '+s.v:s.v);return}
 if(o.t=='enter'){if(o.sub.length)return down({s:a.s,n:a.n,d:o});if(o.n=='MIXER INPUT')return jump('AUDIO','INPUT',cn=='AUDIO PLAYER'?'AUDIO PLAYER':'V.PLAYER/SRT IN');if(o.n=='INPUT ASSIGN')return jump('VIDEO','INPUT ASSIGN');if(cn=='SYSTEM'&&o.n=='DASHBOARD')return jump('DASHBOARD');note=`On the unit, ${nm(a)} opens a screen of its own. That screen is not rebuilt here.`;return}
 if(o.t=='exec')return exec(a);if(o.t=='info'){if(cn!='SYSTEM'&&cn!='REMOTE'&&o.v!=='')note='On the unit you type this in or read it here. There is nothing to type in this practice panel.';return}
 if(isSw(o)){setv(a,raw(a)=='ON'?'OFF':'ON');return}if(o.t=='opt'&&opt(a).length<2)return;ed=1}
function exec(a){const o=a.o,cn=M.cats[a.c].n;if(o.n=='SHUT DOWN')return powerOff();if(cn=='STREAM/RECORD'&&o.n=='START/STOP')return question(['ARE YOU SURE YOU WANT TO START STREAMING?'],68,()=>{note='On the unit streaming and recording now start and ON AIR lights up red. Nothing is sent from this practice panel.'});
 const ini=cn==MQ&&o.n=='INITIALIZE'&&(a.s==1?['MACRO INITIALIZE.','ARE YOU SURE?']:a.s==2?['ARE YOU SURE YOU WANT TO INITIALIZE SEQUENCER?','ARE YOU SURE?']:0);if(ini)return question(ini,a.s==1?82:88,()=>{Object.assign(lx.D,a.s==1?{mac:{},mn:{},unk:[]}:{seq:[]});note=a.s==1?'All macros are empty now.':'The list of the sequencer is empty now.'});
 question(['ARE YOU SURE?'],o.p,()=>{note='';if(o.n=='FACTORY RESET'){for(const k in val)delete val[k];for(const k in saved)delete saved[k];Object.assign(S,VR6.start());S.saved=DEMO();Object.assign(lx.D,lx.fresh());lx.close();m=null;latch.fill(0);sync();note='Everything is back to the start values.';return}if(o.n=='ALL FLAT')for(const x of a.d.sub)if(x.t=='range')val[key({...a,o:x})]=0;sync();note=`${nm(a)}: done on the unit. ${o.n=='ALL FLAT'?'All bands are at 0 dB.':'Nothing else changes in this practice panel.'}`})}
const powerOff=()=>{m=null;ask={t:['SHUT DOWN','CANCEL: PRESS THE POWER SWITCH AGAIN.'],b:['OK'],y:0,pw:1,p:10,f:()=>{S.pw=0;note='The unit is off. Pick the POWER switch on the model to turn it on.'}}};
function turn(d,big){if(ask){if(ask.b.length>1)ask.y=d>0?1:0;return}if(lon())return lx.turn(d,big);if(!m)return;const s=cur(),n=stops().length;if(!ed){m.i=Math.max(0,Math.min(n-1,m.i+d));return}
 const a=s.tag||s.a,o=a.o;if(o.t=='opt'){const l=opt(a),i=l.indexOf(raw(a));setv(a,l[Math.max(0,Math.min(l.length-1,(i<0?(d>0?-1:l.length):i)+d*(big?5:1)))])}else step(a,d,big);
 if(m&&m.lv=='items'&&!s.tag){const i=stops().findIndex(x=>x.a&&key(x.a)==key(a)&&(x.v==null||x.v==raw(a)));if(i>=0)m.i=i}}
function step(a,d,big){const o=a.o,v=raw(a);let r;if(v==null)r=Math.max(o.min,Math.min(o.max,0));else if(o.u=='Hz')r=Math.round(v*Math.pow(big?1.2:1.03,d))+(v<40?d:0);else if(o.inf&&(v<=-80&&d>0))r=-80;else r=v+d*o.step*(big?10:1);if(o.inf&&r<-80)r=o.min;setv(a,clamp(o,r))}
/* what a changed value does to other lines */
function after(a){const o=a.o,cn=M.cats[a.c].n,v=raw(a);
 if(cn=='SYSTEM'&&a.d?.n=='PANEL LOCK'&&/ALL$/.test(o.n)){const l=a.d.sub,pre=o.n.replace(/ ?ALL$/,''),B={MODE:/^(INPUT SELECT|AUX|SCENE MEMORY|MACRO) BUTTON/,TRANSITION:/^(MIX|WIPE|SPLIT) BUTTON/}[pre];for(const x of l)if(x.t=='opt'&&(!pre||(B?B.test(x.n):x.n.startsWith(pre+' '))))val[key({...a,o:x})]=v}
 if(cn=='AUDIO'&&o.n=='ALL AUDIO FOLLOW')for(const x of lst(a))if(/^(VIDEO|V\.P)/.test(x.n))val[key({...a,o:x})]=v;
 if(o.n=='STEREO LINK')val[key(sib(a,'PHANTOM +48V'))]='OFF';
 if(o.n=='EFFECT PRESET')note='On the unit a message asks you to confirm; then low cut, compressor and equaliser get the values of the preset. The manual does not print those values, so they do not change here.';
 if(o.n=='AUTO SEQUENCE'){if(!S.sq)note='Turn the sequencer on first.';else lx.auto(+(v=='ON'))}
 if(o.n=='LCD ASSIGN A'||o.n=='LCD ASSIGN B')sync()}
function back(){if(ask){ask=null;return}if(lon()){if(lx.T().k!='seq')lx.exit();return}if(!m)return;if(ed){ed=0;return}if(m.root||!m.up){m=null;S.ks='';return}m=m.up}
function reset(){if(!m)return;const s=cur(),a=s.tag||s.a;if(!a)return;if(a.o.def!=null||val[key(a)]!=null&&begin(a)!=null){delete val[key(a)];ed=0;sync();note=a.o.def==null?'The manual prints no default for this line; this is what its picture shows.':''}else if(a.o.t=='opt'||a.o.t=='range')note='On the unit this goes back to the default. The manual does not print the default of this line.'}
function mac(n){lx.macro(n)}
/* page arrows of a window */
function page(d){const s=stops(),c=cur(),p=c.rest?-1:c.sg,l=s.filter(x=>!x.rest),mx=Math.max(...l.map(x=>x.sg??0));if(m.lv=='main'){if(d>0)m.i=s.findIndex(x=>x.rest);return}const to=p+d;if(to<0)return;if(to>mx){const i=s.findIndex(x=>x.rest);if(i>=0)m.i=i;return}m.i=s.findIndex(x=>x.sg==to)}

/* ---------- menu settings that change the picture and the mixer ---------- */
const ch=i=>look('AUDIO',i<7?'INPUT FADER '+CN(i+1):'OUTPUT FADER MAIN'),tabOf=v=>/^VIDEO \d/.test(v)?v.replace('VIDEO','VIDEO IN'):v;
const IA=(v,n)=>{const c=CI('AUDIO'),t=tabs(c,'INPUT').find(x=>x.n==tabOf(v));return AD(c,t.s,t.i,null,M.cats[c].subs[t.s].items.find(o=>o.n==n))};
const OA=(v,n)=>{const c=CI('AUDIO'),mo=v=='MONITOR BUS',t=tabs(c,'OUTPUT').find(x=>x.n==(mo?'MONITOR/PHONES OUT':v)),o=M.cats[c].subs[t.s].items.find(o=>o.n==(mo?(n=='LEVEL'?'MONITOR LEVEL':n):n));return o&&AD(c,t.s,t.i,null,o)};
const lev=i=>i<7?IA(ch(i),'INPUT LEVEL'):OA(ch(7),'LEVEL'),mut=i=>i<7?IA(ch(i),'INPUT MUTE'):OA(ch(7),'MUTE');
/* place of the 0 dB mark: drawing on page 45. The way from -INF to 0 and up to 10 follows the fader on the display. */
const PF=[[0,-80.1],[.06,-50],[.23,-30],[.42,-18],[.53,-10],[.715,0],[1,10]],f2v=f=>{if(f<=.01)return -80.1;for(let i=1;i<PF.length;i++)if(f<=PF[i][0]){const [a,b]=PF[i-1],[c,d]=PF[i];return Math.round((b+(f-a)/(c-a)*(d-b))*10)/10}return 10},v2f=v=>{if(v<=-80)return 0;for(let i=1;i<PF.length;i++)if(v<=PF[i][1]){const [a,b]=PF[i-1],[c,d]=PF[i];return a+(v-b)/(d-b)*(c-a)}return 1};
const latch=Array(8).fill(0);S.miss=Array(8).fill(0);
function fader(i,f){const a=lev(i),was=S.fd[i],t=v2f(raw(a)??-80.1);S.fd[i]=f;if(i<7&&i%2&&i<6&&/^AUDIO IN [246]$/.test(ch(i))&&raw(IA('AUDIO IN '+(num(ch(i))-1),'STEREO LINK'))=='ON'){note='Stereo link is on, so this fader does nothing. The first fader of the pair sets both.';return}
 if(look('SYSTEM','AUDIO FADER/KNOB MODE')=='CATCH'&&Math.abs(was-t)>.012&&(was-t)*(f-t)>0){S.miss[i]=1;note=`The fader has to pass the present level first (${M.fmt(a.o,raw(a)??-80.1)}). Until then SETUP blinks. This is the CATCH setting; DIRECT in the SYSTEM menu turns it off.`;return}
 S.miss[i]=0;setv(a,f2v(f));note=`${i<7?'Fader '+CN(i+1)+', '+ch(i):'MAIN fader, '+ch(7)}: ${M.fmt(a.o,raw(a))}`}
function sync(){const sq=+(look(MQ,'SEQUENCER')=='ON');if(sq!=S.sq){S.sq=sq;sq?lx.seqOn():lx.seqOff()}const q=look('SYSTEM','PANEL OPERATION');if(q!=S.op){S.op=q}
 for(const n of N6)S.asn[n-1]=look('VIDEO','INPUT '+n);const T='TRANSITION';S.wt=look(T,'WIPE TYPE');
 S.sp=['SPLIT TYPE','CENTER POS','PGM CENTER','PST CENTER','BORDER COLOR','BORDER WIDTH'].map(n=>look(T,n,'SPLIT'));const real=v=>/^INPUT/.test(v)?S.asn[num(v)-1]:v;
 S.p.forEach((p,i)=>{const w=n=>look('PinP/DSK',n,'PinP & KEY '+(i+1));p.src=real(w('SOURCE'));p.s=w('SIZE');p.h=w('POSITION H');p.v=w('POSITION V');p.ch=w('CROPPING H');p.cv=w('CROPPING V');p.z=w('ZOOM')??100;p.sh=w('SHAPE')||'RECTANGLE';p.bc=w('BORDER COLOR')||'WHITE';p.bw=w('BORDER COLOR')?w('BORDER WIDTH'):0});
 const D=n=>look('PinP/DSK',n,'DSK');S.d.src=real(D('DSK MODE')=='EXTERNAL KEY'?D('FILL SOURCE'):D('DSK SOURCE'));S.aux=real(look('VIDEO','AUX SOURCE'));
 S.fc=look('SYSTEM','OUTPUT FADE ASSIGN VIDEO');S.view=look('SYSTEM','MONITOR SELECT '+S.mon);S.lcd=['A','B'].map(k=>look('DASHBOARD','LCD ASSIGN '+k));S.usr=[1,2,3,4].map(n=>[look('DASHBOARD',`USER BUTTON ${n}: CATEGORY`),look('DASHBOARD',`USER BUTTON ${n}: VALUE`)]);
 S.solo=N7.map((_,i)=>raw(IA(ch(i),'SOLO'))=='ON');S.mute=[0,1,2,3,4,5,6,7].map(i=>{const a=mut(i);return !!a&&raw(a)=='ON'});S.lv=N7.map((_,i)=>raw(lev(i)));S.ln=N7.map((_,i)=>ch(i));
 const e=[1,2,3].map(n=>look('SYSTEM',`AUDIO EFFECT ${n}: CATEGORY`));S.en=e;S.ae=e.map((c,i)=>c=='AUTO MIXING'?+(look('AUDIO','AUDIO AUTO MIXING')=='ON'):S.ae[i]);
 for(let i=0;i<8;i++)if(Math.abs(S.fd[i]-v2f(raw(lev(i))??-80.1))<.012)S.miss[i]=0}

/* ---------- what the display shows ---------- */
const Q=a=>{const x=n=>{const z=lst(a).find(o=>o.n==n);return z?raw({...a,o:z,as:null}):null};return {gate:{on:x('NOISE GATE')=='ON',th:x('NOISE GATE THRESHOLD')},comp:a.o.n=='COMPRESSOR/LIMITER'?{on:raw(a)!='OFF',th:x(x('COMP/LIMITER TYPE')=='LIMITER'?'LIMITER THRESHOLD':'COMPRESSOR THRESHOLD'),ra:parseFloat(x('COMPRESSOR RATIO'))||99,lim:x('COMP/LIMITER TYPE')=='LIMITER'}:{on:x('COMPRESSOR')=='ON',th:x('COMPRESSOR THRESHOLD'),ra:parseFloat(x('COMPRESSOR RATIO'))||99},eq:{on:x('EQUALIZER')=='ON',hp:x('HIGH PASS FILTER')=='ON'?x('HPF FREQUENCY'):0,b:['Lo','Lo-Mid','Hi-Mid','Hi'].map(b=>[x(`EQ ${b} FREQUENCY`),x(`EQ ${b} GAIN`),x(`EQ ${b} Q`)||1])}}};
const labs=l=>uni(l).length&&/\u200a/.test(l)?[l.replace(/\u200a/g,'')]:l.split('/');
function draw1(z,c){const {x,y,w,h,k,e}=z,b={x,y,w,h,st:z.st},on=z.st&&c.st==z.st?(ed?2:1):0,a=z.a;b.cur=on;b.wh=e.wh;
 if(k=='big')return {...b,k:'big',f:e.k,r:e.r,q:{...Q(AD(m.c,m.s,m.n,null,M.cats[m.c].subs[m.s].items[0]))[e.k],big:1}};
 if(k=='text')return {...b,k:'text',v:z.l,...e};if(k=='meter')return {...b,k:'bars',two:e.two};if(k=='clock'||k=='split'||k=='play')return {...b,k};
 if(k=='fix')return {...b,l:[z.l],v:e.v,gr:1,z:12};
 if(k=='mem')return {...b,k:'mem',i:e.i,mac:e.mac,v:e.mac?lx.D.mn[e.i]||String(e.i):lx.D.sn[e.i]||'MEMORY'+e.i,on:e.mac?S.recd[e.i]:S.saved[e.i]};
 if(k=='btn')return {...b,k:'text',v:uni(z.lab)};
 if(k=='mixt'||k=='wipet')return {...b,k,v:e.v,bl:raw(a)==e.v};if(k=='bank')return {...b,l:['BANK'],v:e.v,bl:raw(a)=='BANK '+e.v,gr:raw(a)!='BANK '+e.v};
 if(k=='player'){const q=n=>raw(AD(a.c,a.s,0,a.o,a.o.sub.find(o=>o.n==n)));return {...b,k,t:[[e.i,'PLAYER '+e.i],[q('PAD MODE'),'DUR00:00:00'],[q('PLAYING MODE'),'00:00:00']]}}
 if(k=='air'||k=='stop')return {...b,k:'air',t:k=='air'?'ON AIR':raw(a),time:k=='air',lit:k=='stop'&&raw(a)=='STARTED'};
 if(!met(a))return {...b,l:labs(z.lab),v:'---',gr:1};
 if(k=='name'){const v=raw(a)=='ENABLE';return {...b,k:'text',v:uni(z.lab),bg:v?'#2f63cc':'#2d2f2f',z:10}}
 if(k=='fader'){const v=raw(a);return {...b,k,l:z.lab,v:v==null?'':M.fmt(a.o,v),val:v,red:e.red,two:e.two}}
 if(k=='gate'||k=='comp'||k=='eq')return {...b,k,l:uni(z.lab),q:Q(a)[k]};
 if(k=='sw')return {...b,l:labs(z.lab),sw:raw(a)=='ON'?1:0};
 const v=txt(a,1);return {...b,l:labs(z.lab),v:e.lum&&Array.isArray(v)?v:v,z:e.z,col:e.col&&raw(a)!='CUSTOM'?raw(a):null,bl:e.blue&&raw(a)=='ON',mini:e.mini}}
function win(){if(!m||m.lv=='pset')return null;const st=stops(),c=cur();if(m.ch&&tagEd&&c.rest)return {title:title(),p:45,tag:raw(find('AUDIO','INPUT FADER '+CN(m.ch))),tagcur:2,dots:null,cells:[]};if(c.rest)return null;
 if(m.lv!='items'){const T=P.tiles[tileKey()],n=T.dots;return {title:T.t,p:T.p,bt:T.bt,dots:n?[0,n,T.x0,T.x1]:null,cells:T.c.map(([x,y,w,h,l,k,e])=>{const s=st.find(z=>z.l==l);return {x,y,w,h,k,l,aud:M.cats[m.c||0].n=='AUDIO'&&m.lv=='grp',l2:e.l2,cur:s==c?1:0,st:s}})}}
 const p=plan(),q=p.segs[c.sg],sel=q.stops[c.sg==null?0:st.filter(x=>x.sg==c.sg).findIndex(x=>st.indexOf(x)==m.i)],T=q.t&&!(m.ch&&!m.sb)?q.t:title(),pages=p.segs.filter(x=>x.cells).length;
 const W={title:T,p:q.p,half:q.half};if(q.rows){W.more=p.rest.length+p.segs.length>1;W.lines=q.rows.map(r=>r.a?{l:r.l,sub:r.sub,v:txt(r.a),gr:!r.st,cur:r.st&&r.st==sel?(ed?2:1):0,st:r.st}:r);return W}
 const n=Math.max(pages,q.dots||0);if(m.ch&&!m.sb){const t=find('AUDIO','INPUT FADER '+CN(m.ch));W.tag=raw(t);W.tagcur=c.tag?1:0;W.dots=n>1||pages>1?[c.sg,n,335]:null}else if(n>1||q.dots)W.dots=[c.sg,n,q.x0||335,q.x1||100];
 if(q.cells.some(z=>z.k=='mem'))W.foot='LONG PRESS TO EDIT';W.cells=q.cells.map(z=>draw1(z,{st:sel}));if(W.tag&&tagEd){W.tagcur=2}return W}
let tagEd=0;
/* everything the manual lists but does not picture */
function list(){const X=lon()&&lx.T();if(X){const el=$('#list'),p=X.k=='pop'&&X.plain;el.hidden=!p;const h=p?`<b>Menu of this line</b><p>The manual names these choices but does not picture this menu, so this is a plain list.</p>`+X.b.map(([b])=>`<button data-a="lx:b:${b}" class="${X.cur=='b:'+b?'on':''}"><span>${b}</span><span></span></button>`).join(''):'';if(el.innerHTML!=h)el.innerHTML=h;return}const el=$('#list'),st=m&&stops(),c=m&&cur();if(!m||!c.rest){el.hidden=true;el.innerHTML='';return}el.hidden=false;const pic=st.length-st.filter(x=>x.rest).length;
 const h=`<b>${esc(m.lv=='main'?'MENU, second page':title())}</b><p>${m.lv=='pset'?'On the unit a menu to touch opens. The manual names these choices but does not picture that menu, so this is a plain list.':'The manual lists these but shows no picture of the window, so this is a plain list, not the real layout.'}</p>${pic?'<button data-up="1"><span>▲ Back to the pictured screen</span></button>':''}${st.map((s,k)=>!s.rest?'':`<button data-r="${k}" class="${k==m.i?'on':''}"><span>${esc(s.l)}</span><span class="${k==m.i&&ed?'ed':''}">${esc(s.a?txt(s.a):'')}</span></button>`).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}

/* ---------- touch on the display ---------- */
let HIT=null;
function touch(x,y,long){note='';if(!S.pw)return;if(ask){const n=ask.b.length;if(n>1)ask.y=x>240?1:0;return push()}
 if(look('SYSTEM','PANEL LOCK>TOUCH SCREEN')=='ON'){note='The touch screen is locked in SYSTEM, PANEL LOCK.';return}
 if(lon()){const v=lx.view(),X=lx.T(),hit=VR6.litems(v,1).find(i=>x>=i.x&&x<i.x+i.w&&y>=i.y&&y<i.y+i.h);if(X.k=='seq'){if(hit)return lx.tap(hit.id);if(v.max&&(x<242||y>138)||x<242&&y<124)return}else{
   if(hit){if(X.mv!=null){X.to=+hit.id.slice(2);X.cur=hit.id;return lx.push()}if(X.k=='scene'&&long&&hit.id[0]=='m')return popup(0,+hit.id.slice(2),1);return lx.tap(hit.id)}if(X.k=='pop'||(X.k=='mgrid'?y>=138&&y<168:y<32)&&x<36)lx.exit();return}}
 const W=S.win;if(W&&(!W.half||y>=138)){const Y=W.half?y-138:y;if(Y<30&&x<36){if(m&&!m.up&&!m.root){m=null;return}ed=tagEd=0;return back()}
  if(W.dots&&Y<30){const x0=W.dots[2];if(Math.abs(x-x0)<26){ed=0;return page(-1)}if(Math.abs(x-x0-(W.dots[3]||100))<26){ed=0;return page(1)}}
  if(W.tag&&Y<30&&x>190&&x<322){tagEd=1-tagEd;ed=0;note=tagEd?'Turn VALUE to choose the sound for this fader. Touch it again when done.':'';return}
  let s=null;if(W.lines){const k=Math.floor((Y-31)/40)+(W.off||0),r=Y>31&&x<440&&W.lines[k];s=r&&r.st}else s=W.cells.find(c=>c.st&&x>=c.x&&x<=c.x+c.w&&Y>=c.y&&Y<=c.y+c.h)?.st;
  if(!s)return;tagEd=0;const all=stops(),i=all.findIndex(z=>z===s||z.a&&s.a&&key(z.a)==key(s.a)&&z.v==s.v&&z.l==s.l||z.mem&&z.mem==s.mem||!z.a&&!z.mem&&z.l==s.l);if(i<0)return;if(s.mem&&long){m.i=i;return popup(s.mac?1:0,s.mem,0)}
  const same=m.i==i&&ed;ed=0;m.i=i;if(!same)push();return}
 if(W)y=y*1;const mv=W||S.view=='MULTI-VIEW';if(!W&&S.view=='AUDIO LEVEL'){if(y<30&&x>410)S.alp?(note='The other five pages of this screen are not pictured in the manual.'):S.alp=1;else if(y<30&&x>275&&x<320)S.alp=0;else if(S.alp&&y>60){const i=Math.min(6,Math.floor(x/68.5));if(!touch.drag){touch.drag=i}const v=VR6.FV(Math.max(.08,Math.min(.92,(y-78)/158)));setv(lev(i),v)}return}
 if(!W&&S.view=='STILL-VIEW'){const n='STILL '+(Math.floor(y/68)*4+Math.floor(x/120)+1);const i=S.asn.indexOf(n)+1;if(i)pick(i);else note=`${n} is not assigned to one of the six buttons here. Choose it in VIDEO, INPUT ASSIGN.`;return}
 if(mv&&y>=136){const n=Math.floor(x/120)+1+(y>=204?4:0);if(n<7)pick(n);else{const v=S.lcd[n-7];if(/^USER/.test(v)){const u=(/3/.test(v)?2:0)+(x%120>60?1:0),[c,k]=S.usr[u];user(u,c,k)}else if(/STATUS 1/.test(v))note='On the unit, touching this starts or stops streaming.'}}}
function user(u,c,k){if(c=='FREEZE'){put('VIDEO','FREEZE',look('VIDEO','FREEZE')=='ON'?'OFF':'ON');sync();note='FREEZE is now '+look('VIDEO','FREEZE')+'.'}else if(c=='AUTO SWITCHING'&&k!='BEAT SYNC TAP'){autoSw()}else if(c=='LOAD MEMORY')load(num(k));else if(c=='N/A')note=`USER button ${u+1} has no job yet. Give it one in DASHBOARD.`;else note=`On the unit this USER button now runs: ${c}${k&&k!='---'?', '+k:''}.`}
const autoSw=()=>{const on=look('AUTO SWITCHING','AUTO SWITCHING')!='ON';put('AUTO SWITCHING','AUTO SWITCHING',on?'ON':'OFF');seq=performance.now();note='AUTO SWITCHING is '+(on?'on.':'off.')};

/* ---------- switching ---------- */
let raf=0,anim=[],seq=0;
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
function done(){if(look('SYSTEM','EFFECTS TRANSITION SYNC')=='ON'&&S.op!='DISSOLVE')for(const l of [...S.p,S.d])l.on=l.pvw?1:0;if(look('SYSTEM','AUX LINKED PGM')=='AUTO LINK'){put('VIDEO','AUX SOURCE',S.asn[S.A-1]=='N/A'?look('VIDEO','AUX SOURCE'):'INPUT '+S.A);sync()}}
/* to: number of the button that goes on air */
function take(to,cut){if(S.busy||to==S.A&&S.op=='DISSOLVE')return;const old=S.A;S.B=to;const fin=()=>{S.busy=0;S.A=to;S.B=S.op=='DISSOLVE'?0:old;S.t=0;done()};if(cut){fin();return}S.busy=1;ease(look('TRANSITION',S.tt=='WIPE'?'WIPE TIME':'MIX TIME'),q=>S.t=Math.max(.001,Math.min(.999,q)),fin)}
function pick(n){if(S.asn[n-1]=='N/A'){note='No source is assigned to this button, so it cannot be chosen (page 15).';return}if(S.busy)return;
 if(S.tt=='SPLIT'){if(S.side)S.B=n;else S.A=n;return}if(S.op=='DISSOLVE'){if(n!=S.A)take(n,S.kind=='cut')}else S.B=n}
const layer=(l,s)=>{if(l.on>0&&l.on<1)return;const to=l.on?0:1;ease(s,q=>l.on=to?q:1-q,()=>l.on=to)};
const LOCKS=[[/s(\d)$/,q=>`VIDEO SWITCHER ${q[1]} BUTTON`],[/^cut$/,()=>'CUT BUTTON'],[/^auto$/,()=>'AUTO BUTTON'],[/^m_in$/,()=>'INPUT SELECT BUTTON'],[/^m_aux$/,()=>'AUX BUTTON'],[/^m_mem$/,()=>'SCENE MEMORY BUTTON'],[/^m_mac$/,()=>'MACRO BUTTON'],[/^t_(\w+)$/,q=>q[1].toUpperCase()+' BUTTON'],[/^p(\d)(pvw|pgm)$/,q=>`PinP & KEY ${q[1]} ${q[2].toUpperCase()} BUTTON`],[/^pos:(\d):(h|v)/,q=>`PinP & KEY ${q[1]} POSITION ${q[2].toUpperCase()} KNOB`],[/^d1(pvw|pgm)$/,q=>`DSK ${q[1].toUpperCase()} BUTTON`],[/^mon$/,()=>'MONITOR BUTTON'],[/^fade$/,()=>'OUTPUT FADE BUTTON'],[/^pset$/,()=>'PANEL SETUP BUTTON'],[/^(set|solo|mute)(\d)$/,q=>`AUDIO MIXER ${CN(+q[2])} ${{set:'SETUP',solo:'SOLO',mute:'MUTE'}[q[1]]} BUTTON`],[/^setm$/,()=>'MAIN SETUP BUTTON'],[/^mutem$/,()=>'MAIN MUTE BUTTON'],[/^fd:(\d)/,q=>q[1]>6?'MAIN LEVEL FADER':`AUDIO MIXER ${CN(+q[1]+1)} LEVEL FADER`],[/^kn:(\d)/,q=>['AUDIO PLAYER','AUX 1','AUX 2','USB STREAM','STREAM/RECORD'][q[1]]+' KNOB'],[/^aeset$/,()=>'AUDIO EFFECT SETUP BUTTON'],[/^ae(\d)$/,q=>`AUDIO EFFECT ${q[1]} BUTTON`],[/^apset$/,()=>'AUDIO PLAYER SETUP BUTTON'],[/^pad(\d)$/,q=>`AUDIO PLAYER ${q[1]} PAD`]];
const LK=M.cats[CI('SYSTEM')].subs[0].items.find(o=>o.n=='PANEL LOCK').sub;for(const n of ['PANEL SETUP BUTTON','AUDIO MIXER 7/8 LEVEL FADER','AUDIO PLAYER KNOB'])if(!LK.some(x=>x.n==n))throw Error(n);
const locked=a=>{for(const [r,f] of LOCKS){const q=r.exec(a);if(q){return look('SYSTEM','PANEL LOCK>'+f(q))=='ON'}}return false};
const KN=['AP','OUTPUT KNOB AUX 1','OUTPUT KNOB AUX 2','OUTPUT KNOB USB STREAM','OUTPUT KNOB STREAM/RECORD'];
function setupKey(id,open){lx.close();if(S.sq)lx.seqOn();if(S.ks==id){m=null;S.ks='';ed=0;return}m=null;ed=tagEd=0;ask=null;open();m.root=1;m.up=null;S.ks=id}
let rn='';
function act(a){note='';rn='';const q=a.match(/^(s|solo|mute|set|pad|ae)(\d)$/);
 if(a=='power'){if(!S.pw){S.pw=1;return post()}if(ask?.pw){ask=null;note='Shutting down is cancelled.';return post()}powerOff();note='Push VALUE to finish shutting down, or press POWER again to cancel.';return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(!a.startsWith('t')&&!/^push|^menu|^exit/.test(a)||/^t_/.test(a))tagEd=0;
 if(locked(a)){S.lk=1;setTimeout(()=>{S.lk=0;post()},2500);note='This control is locked, so MENU blinks. Unlock it in SYSTEM, PANEL LOCK.';return post()}
 if(a.startsWith('lx:')){if(lx.T())lx.tap(a.slice(3));return post()}
 if(lx.recording()){const R=n=>{lx.rec({f:'PGM TAKE',v:n?['AUTO','INPUT '+n]:null,t:AP});if(!n)rn='The manual only shows how this list writes AUTO, so the line for CUT has no details here.'},e=/^p([12])(pvw|pgm)$/.exec(a);if(e){const l=S.p[e[1]-1],o=k=>(e[2]==k?!l[k=='pgm'?'on':'pvw']:l[k=='pgm'?'on':'pvw'])?'ON':'OFF';lx.rec({f:'PinP&KEY ON/OFF',v:['PinP&KEY '+e[1],'AUTO',o('pgm'),o('pvw')],t:AP})}else if(!S.busy&&S.tt!='SPLIT'){if(q&&q[1]=='s'&&S.mode=='in'&&S.op=='DISSOLVE'&&+q[2]!=S.A&&S.asn[q[2]-1]!='N/A')R(S.kind=='auto'?+q[2]:0);else if(S.op!='DISSOLVE'&&S.B&&(a=='cut'||a=='auto'))R(a=='auto'?S.B:0)}}
 if(S.sq&&(a=='cut'||a=='auto')){a=='auto'?lx.next():lx.prev();return post()}
 if(q){const n=+q[2],r=q[1];
  if(r=='s'){if(S.mode=='in')pick(n);else if(S.mode=='aux'){if(S.asn[n-1]=='N/A')note='No source is assigned to this button.';else{put('VIDEO','AUX SOURCE','INPUT '+n);sync()}}else{const v=num(look('MEMORY/MACRO/SEQ',`BUTTON ASSIGN>VIDEO SWITCHER ${n} BUTTON`,S.mode=='mem'?'SCENE MEMORY':'MACRO'));S.mode=='mem'?load(v):mac(v)}}
  else if(r=='solo'||r=='mute'){const x=r=='solo'?IA(ch(n-1),'SOLO'):mut(n-1);setv(x,raw(x)=='ON'?'OFF':'ON');if(r=='solo'&&raw(x)=='ON')note='You now hear only this input in the headphones. The outputs do not change.'}
  else if(r=='set')setupKey(a,()=>{jump('AUDIO','INPUT',tabOf(ch(n-1)));m.ch=n});
  else if(r=='pad')note=`On the unit pad ${n} plays the sound file you loaded in player ${n}. There is no sound here.`;
  else{const c=S.en[n-1];if(c=='AUTO MIXING'){put('AUDIO','AUDIO AUTO MIXING',look('AUDIO','AUDIO AUTO MIXING')=='ON'?'OFF':'ON');sync()}else S.ae[n-1]=1-S.ae[n-1];note=c=='N/A'?'This button has no job.':`${c} is ${S.ae[n-1]?'on':'off'}.${c=='ECHO CANCELLER'?' It works on AUDIO IN 1 or 2.':''}`}}
 else if(a=='mutem'){const x=mut(7);if(x)setv(x,raw(x)=='ON'?'OFF':'ON')}
 else if(a=='setm')setupKey(a,()=>jump('AUDIO','OUTPUT'));
 else if(a=='apset')setupKey(a,()=>jump('AUDIO PLAYER'));
 else if(a=='aeset'){setupKey(a,()=>{jump('SYSTEM');m.i=stops().findIndex(s=>s.a?.o.n=='AUDIO EFFECT 1: CATEGORY')});if(m)note='On the unit SETUP opens the setup screen of the audio effects. The manual does not picture it, so here you land on the three buttons in the SYSTEM menu.'}
 else if(a=='pset')setupKey(a,()=>{m={lv:'pset',i:0}});
 else if(a=='cut'||a=='auto'){if(S.op=='DISSOLVE'){S.kind=a;note=`The next source you press comes in ${a=='cut'?'at once':'with the '+(S.tt=='WIPE'?'wipe':'mix')}.`}else if(S.tt=='SPLIT')note='The manual does not say what this button does while SPLIT is on.';else if(!S.B)note='Press one of the six buttons first to choose the next picture.';else{take(S.B,a=='cut');if(a=='cut'){S.ct=1;setTimeout(()=>{S.ct=0;post()},350)}}}
 else if(a=='t_mix'||a=='t_wipe'){S.tt=a=='t_mix'?'MIX':'WIPE';S.side=0}
 else if(a=='t_split'){if(S.tt=='SPLIT')S.side=1-S.side;else{S.tt='SPLIT';S.side=0;if(!S.B)S.B=S.A==2?1:2}note=S.side?'SPLIT is green: the six buttons choose the right or lower picture.':'SPLIT is red: the six buttons choose the left or upper picture. MIX or WIPE turns the split off.'}
 else if(/^m_/.test(a))S.mode=a.slice(2);
 else if(a=='mon'){S.mon=S.mon%4+1;S.alp=0;sync()}
 else if(/^[pd]\dpvw$/.test(a)){const l=a[0]=='p'?S.p[a[1]-1]:S.d;l.pvw=1-l.pvw}
 else if(/^[pd]\dpgm$/.test(a)){const l=a[0]=='p'?S.p[a[1]-1]:S.d;layer(l,a[0]=='p'?look('PinP/DSK','TIME','PinP & KEY '+a[1]):look('PinP/DSK','TIME','DSK'))}
 else if(a.startsWith('pos:')){const [,n,k,d]=a.split(':'),x=find('PinP/DSK',{h:'POSITION H',v:'POSITION V',s:'SIZE',z:'ZOOM'}[k],'PinP & KEY '+n);step(x,Math.sign(d),0);const v=raw(x);setv(x,clamp(x.o,v+Math.sign(d)*(Math.abs(d)-1)*x.o.step));if(!S.p[n-1].on)S.p[n-1].pvw=1;note=`PinP & KEY ${n}, ${x.o.n}: ${M.fmt(x.o,raw(x))}${/^P/.test(x.o.n)?'. The manual does not say which way the picture moves, so the direction here is not confirmed.':''}`}
 else if(a.startsWith('kn:')){const [,i,d]=a.split(':'),x=+i?OA(look('AUDIO',KN[i]),'LEVEL'):IA('AUDIO PLAYER','INPUT LEVEL'),v=raw(x)??x.o.min;setv(x,clamp(x.o,v<=-80?(d>0?-60:v):v+d<-60?x.o.min:v+ +d));note=`${+i?look('AUDIO',KN[i]):'AUDIO PLAYER'} level: ${M.fmt(x.o,raw(x))}`}
 else if(a=='fade'){if(S.fade>0&&S.fade<1)return post();if(S.fc=='N/A')note='OUTPUT FADE ASSIGN VIDEO is N/A, so the picture does not fade.';else{const to=S.fade?0:1;ease(look('SYSTEM','OUTPUT FADE TIME'),x=>S.fade=to?x:1-x,()=>S.fade=to)}}
 else if(/^hold:s\d$/.test(a)){const n=+a.slice(6);if(S.mode=='mem')save(num(look('MEMORY/MACRO/SEQ',`BUTTON ASSIGN>VIDEO SWITCHER ${n} BUTTON`,'SCENE MEMORY')));else if(S.mode=='mac'){m=null;S.ks='';lx.open({k:'mlist',n:mbtn(n),inn:0,cur:'b:REC'});note='This macro is selected. Touch REC to record what you do.'}else return act(a.slice(5))}
 else if(/^hold:([pd]\d)(pvw|pgm)$/.test(a)){note=look('SYSTEM','EFFECTS SPOT')=='ENABLE'?'Spot: while you hold the button, the unit shows only this layer. That is not rebuilt here.':'EFFECTS SPOT is off.'}
 else if(a=='menu'){const L=lon()&&lx.T().k!='seq';if(L){lx.close();if(S.sq)lx.seqOn()}if(m||L){m=null;S.ks=''}else m={lv:'main',i:0};ed=0;ask=null}else if(a=='exit'){if(tagEd)tagEd=0;else back()}else if(a=='hold:push')reset();else if(a=='push'){if(tagEd)tagEd=0;else push()}
 else if(/^(turn|fast):/.test(a)){const d=+a.slice(5),big=a[0]=='f';if(tagEd){const t=find('AUDIO','INPUT FADER '+CN(m.ch)),l=opt(t),i=l.indexOf(raw(t));setv(t,l[Math.max(0,Math.min(l.length-1,i+d))]);const x=tabs(CI('AUDIO'),'INPUT').find(z=>z.n==tabOf(raw(t)));m.s=x.s;m.n=x.i;m.i=0}else turn(d,big)}
 else if(a.startsWith('fd:')){const [,i,v]=a.split(':');fader(+i,+v)}
 post()}
/* open a setting from the list beside the panel: "cat.sub.item.deep" */
function go(s){const [c,b,i,d]=s.split('.').map(Number);ask=null;lx.close();if(S.sq)lx.seqOn();ed=tagEd=0;S.ks='';S.mode=S.mode;const ct=M.cats[c],it=ct.subs[b].items,o=it[i];m={lv:'main',i:c};if(groups(c).length>1&&!flat(c)){down({lv:'grp',c});m.i=groups(c).indexOf(ct.subs[b].g)}const t=tabs(c,ct.subs[b].g);if(t.length>1&&!flat(c)){down({lv:'tab',c,g:ct.subs[b].g});m.i=Math.max(0,stops().findIndex(x=>x.tab?.s==b))}down({lv:'items',c,g:ct.subs[b].g,s:b,n:0,d:null});
 const show=a=>(a.o.when||[]).forEach(w=>{const x=sib(a,w[0]);show(x);if(!w[1].includes(String(raw(x)))){val[key(x)]=w[1][0];sync()}}),A=AD(c,b,0,null,o);show(A);const ub=flat(c)&&/^USER BUTTON (\d)/.exec(o.n);if(ub){const h=ub[1]>2;put('DASHBOARD','LCD ASSIGN '+(h?'B':'A'),h?'USER BUTTON 3/4':'USER BUTTON 1/2');sync()}
 const at=x=>{const k=key(x),hit=()=>stops().findIndex(z=>z.a&&key(z.a)==k&&!z.go);let j=hit();if(j<0){const q=plan().all.find(q=>q.in&&q.stops.some(z=>z.a&&key(z.a)==k));if(q){down({sb:q.in});j=hit()}}if(j<0)j=stops().findIndex(z=>z.a&&key(z.a)==k);m.i=Math.max(0,j)};at(A);
 if(d>=0){down({d:o});const x=AD(c,b,0,o,o.sub[d]);show(x);at(x)}}

/* ---------- lists: memories, macros, sequencer, files, keyboard (lists.js). Texts and values from pages 72 to 88 ---------- */
const MQ='MEMORY/MACRO/SEQ',FN='PGM TAKE,PGM/PST SELECT,AUX SELECT,INPUT ASSIGN,TRANSITION TIME,TRANSITION TYPE,PinP&KEY ON/OFF,PinP&KEY SOURCE,PinP&KEY WINDOW,PinP&KEY CROPPING,PinP&KEY VIEW,DSK ON/OFF,DSK SOURCE,SPLIT TYPE,SPLIT POSITION,AUDIO INPUT LEVEL,AUDIO INPUT MUTE,AUDIO OUTPUT LEVEL,AUDIO OUTPUT MUTE,AUDIO PLAYER CONTROL,VIDEO PLAYER CONTROL,SCENE MEMORY,MEMORY FADE TIME,MEMORY FADE ON/OFF,MACRO,OUTPUT FADE,EXTERNAL REC CONTROL,GPO ONE SHOT,GPO ALTERNATE,CAMERA PRESET RECALL,WAIT'.split(',');
const INP=N6.map(n=>'INPUT '+n),PK=['PinP&KEY 1','PinP&KEY 2'],AP='AFTER PREVIOUS',DEMO=()=>Object.fromEntries([1,2,3,4,5,6,7,8].map(n=>[n,1])),demoTh=()=>{const h='VIDEO 1',s=(x,y)=>[x,y,.3,.31,h],b=(x,y,w,q)=>[x,y,w,q,h],d=[.67,.79,h];return {1:{m:h,p:[]},2:{m:h,p:[s(0,0),s(.7,0)]},3:{m:h,p:[]},4:{m:h,p:[s(0,0),s(.7,0)]},5:{m:'',p:[b(0,.25,.5,.5),b(.5,.25,.5,.5)],d},6:{m:'',p:[b(.32,0,.68,.67),b(0,.67,.32,.33)],d},7:{m:'',p:[b(0,0,.68,.67),b(.68,.67,.32,.33)],d},8:{m:h,p:[]}}};
const DF=n=>({n}),PG=v=>({f:'PGM TAKE',v:['AUTO','INPUT '+v],t:AP}),SEQ=()=>[{f:'MEMORY',v:1,t:'5sec'},{f:'MACRO',v:5,t:'8sec'},{f:'PGM TAKE',v:'INPUT 3',t:'5sec'},{f:'MACRO',v:3,t:'5sec'}],EXT={scene:'.vr6scene',macro:'.rmc',seq:'.rsq'};
const lx=LISTS({macro:'MACRO',memory:'MEMORY',mems:32,kbm:'Memory ',kbn:'Macro ',kbf:'FILE NAME',done:'COMPLETED',items:x=>VR6.litems(x),pages:N7.map(i=>[i*16-15,Math.min(100,i*16)]),tm:[AP,'SAME AS PREVIOUS'],fn:FN,sf:['PGM TAKE','MEMORY','MACRO'],inp:INP,times:['Pause','AUTO',...Array.from({length:120},(_,i)=>i+1+'sec')],t0:6,ext:EXT,pick:1,recCur:'b:CANCEL',
 w:{save:'SAVE',init:'INITIALIZE',name:'EDIT NAME',edit:'EDIT',exe:'EXECUTE',copy:'COPY',swap:'SWAP',pre:'PREVIEW',rec:'REC',move:'MOVE',dup:'DUPLICATE',clear:'CLEAR',apply:'APPLY',prot:'MEMORY PROTECT is on, so nothing is cleared.'},
 F:{'PGM TAKE':{p:[['TAKE TYPE',['AUTO']],['PGM CH',INP]],row:v=>[`PGM TAKE(${v[0]})`,'PGM CH:'+v[1]],run:v=>toAir(num(v[1]))},'PinP&KEY ON/OFF':{p:[['TARGET',PK],['TAKE TYPE',['AUTO']],['PGM',['ON','OFF']],['PVW',['ON','OFF']]],row:v=>[`${v[0]} ON/OFF(${v[1]})`,`PGM:${v[2]}/PVW:${v[3]}`],run:v=>{const i=num(v[0].slice(-1)),l=S.p[i-1],s=look('PinP/DSK','TIME','PinP & KEY '+i);l.pvw=+(v[3]=='ON');if(!!l.on!=(v[2]=='ON'))layer(l,s);return s}},
  'INPUT ASSIGN':{p:null,row:v=>[`INPUT ${v[0]} ASSIGN`,'ASSIGN:'+v[1]],run:v=>{put('VIDEO','INPUT '+v[0],v[1].replace(' IN ',' '));sync()}}},
 ask:{move:0,del:0,sdel:0,save:[(n,k)=>k=='scene'?['ARE YOU SURE?',n]:k=='seq'?['BACKUP ALL SETTINGS','ARE YOU SURE YOU WANT TO BACKUP?']:['ARE YOU SURE?'],[75,81,87]],load:[n=>['ARE YOU SURE?',n],[75,82,88]]},
 scene:(a,L)=>{L.close();if(a=='setup')down({sb:'SETUP'})},
 row:(x,i,L)=>L.go({k:'pop',plain:1,p:x.k=='mlist'?77:84,b:[['EDIT FUNCTION'],['DUPLICATE'],['MOVE'],['DELETE']],cur:'b:EDIT FUNCTION',cb:b=>{L.pop();const mac=x.k=='mlist',l=mac?L.D.mac[x.n]:L.D.seq;if(b=='EDIT FUNCTION')L.go(mac?{k:'mfn',n:x.n,i,cur:'fn'}:{k:'sfn',i,cur:'f:0'});else if(b=='MOVE'){x.mv=x.to=i;x.cur='r:'+i}else if(b=='DELETE'){if(mac)L.del(x.n,i,0);else{l.splice(i,1);x.cur=l.length?'r:'+Math.min(i,l.length-1):'add'}}else if(mac){L.dup(x.n,i);x.cur='r:'+(l.length-1)}else{l.push(JSON.parse(JSON.stringify(l[i])));x.cur='r:'+(l.length-1)}}}),
 data:()=>({th:demoTh(),sn:{},mn:{},mac:{1:[{f:'PinP&KEY ON/OFF',v:['PinP&KEY 1','AUTO','ON','ON'],t:AP},{f:'INPUT ASSIGN',v:[1,'VIDEO IN 1'],t:AP},PG(1),PG(1)]},unk:[2,3,4],seq:SEQ(),files:{scene:[['-2','-3',''].map(i=>DF(`scene_data${i}.vr6scene`)),[]],macro:[[DF('macro_data.rmc')],[]],seq:[[DF('seq_data.rsq')],[]]}})},
 {note:s=>note=s,said:()=>note,ask:(t,p,f)=>question(t,p,f),post:()=>post(),load:n=>load(n),prot:()=>look(MQ,'MEMORY PROTECT')=='ON',
 save:n=>{save(n);if(!saved[n])return;lx.D.th[n]={m:S.asn[S.A-1],p:S.p.filter(p=>p.on).map(p=>{const w=p.s*p.ch/1e4,q=p.s*p.cv/1e4;return [Math.max(0,Math.min(1-w,.5+p.h/100-w/2)),Math.max(0,Math.min(1-q,.5+p.v/100-q/2)),w,q,p.src]}),d:S.d.on?[.67,.79,S.d.src]:null}},clear:n=>{delete saved[n];delete S.saved[n];if(S.mem==n)S.mem=0},
 take:v=>toAir(num(v)),snap:()=>JSON.stringify({v:val,s:Object.fromEntries('A,B,t,tt,side,p,d,fade,mem'.split(',').map(k=>[k,S[k]]))}),back:j=>{const q=JSON.parse(j);for(const k in val)delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);anim=[];S.busy=0;sync()},repeat:t=>{const on=look(MQ,'REPEAT EXECUTE')=='ON';if(t)put(MQ,'REPEAT EXECUTE',on?'OFF':'ON');return +(t?!on:on)},on:()=>S.sq,
 pack:(k,D)=>JSON.stringify(k=='scene'?{saved,s:S.saved,th:D.th,sn:D.sn}:k=='macro'?{mac:D.mac,mn:D.mn,unk:D.unk}:{seq:D.seq}),unpack:(k,j,D)=>{const q=JSON.parse(j);if(k=='scene'){for(const n in saved)delete saved[n];Object.assign(saved,q.saved);S.saved=q.s;D.th=q.th;D.sn=q.sn}else Object.assign(D,q)}});
/* put an input on air with AUTO; gives the time it takes */
function toAir(n){if(S.busy)return .2;if(S.asn[n-1]=='N/A'||S.A==n)return 0;if(S.tt=='SPLIT'){S.A=n;return 0}take(n,0);return look('TRANSITION',S.tt=='WIPE'?'WIPE TIME':'MIX TIME')}
const lon=()=>lx.T()&&!(m&&lx.T().k=='seq');
/* the menu that a long press opens */
const popup=(mac,n,plain)=>lx.open({back:plain?[{k:'scene',pg:(n-1)>>3,mode:'',cur:'m:'+n}]:[],k:'pop',plain,p:mac?[76,79,80]:plain?74:72,at:mac?[4,4,236]:[40,47,258],b:mac?[['EDIT','ENTER'],['EDIT NAME','ENTER'],['INITIALIZE','EXEC'],['COPY','ENTER'],['SWAP','ENTER']]:[['SAVE','EXEC'],['INITIALIZE','EXEC'],['EDIT NAME','ENTER'],...(plain?[['THUMBNAIL','ENTER']]:[])],cur:mac?'b:EDIT':'b:SAVE',cb:b=>{lx.pop();const D=lx.D;
 if(b=='EDIT')lx.go({k:'mlist',n,inn:0,cur:'add'});else if(b=='COPY'||b=='SWAP'){lx.go({k:'mgrid',mode:b,src:n,pg:(n-1)>>4,cur:'m:'+n});note='Turn VALUE to choose the other macro, and push it.'}else if(b=='THUMBNAIL')D.th[n]?lx.go({k:'thumb',n,cur:'t:0'}):note=`Memory ${n} is empty.`;
 else if(b=='EDIT NAME')mac?lx.kb('Macro '+n,D.mn[n]||'',8,v=>D.mn[n]=v):lx.kb('Memory '+n,D.sn[n]||'MEMORY'+n,8,v=>D.sn[n]=v);else if(b=='SAVE')question(['ARE YOU SURE?'],72,()=>{const s=lx.T();lx.save(n);if(s)s.cur='m:'+n});else if(mac)lx.clear(n);else if(look(MQ,'MEMORY PROTECT')=='ON')note='MEMORY PROTECT is on, so nothing is cleared.';else{delete saved[n];delete S.saved[n];delete D.th[n];delete D.sn[n];if(S.mem==n)S.mem=0;note=`Memory ${n} is empty now. On the unit a question comes first; the manual does not show it.`}}});
/* lines of the menu that open one of these screens */
const toList=a=>{if(M.cats[a.c].n!=MQ||a.d)return;const k=['scene','macro','seq'][a.s];if(/STORAGE$/.test(a.o.n)){const s=/^SAVE/.test(a.o.n);return {k:'files',kind:k,ext:EXT[k],save:+s,sel:+!s,md:0,nm:{scene:'scene_data-1',macro:'macro_data-1',seq:'seq_data-1'}[k],cur:s?'f:0':'md:0'}}if(a.o.n=='LIST EDIT')return {k:'slist',inn:0,cur:'add'}};
const LTXT={scene:['SCENE MEMORY, view with 8','Touch a memory to recall it. Hold your finger on it to save, clear or rename it.',[73,74]],thumb:['THUMBNAIL POSITION','Where the names stand in the small picture of this memory.',74],mgrid:['MACRO','Choose the macro to copy to or swap with.',79],mlist:['Macro edit','Touch ADD FUNCTION for a new step, or a line to change, copy, move or delete it.',[76,77]],mfn:['EDIT FUNCTION','Touch a line, turn VALUE to change it, push when done. EXIT goes back.',[76,77]],mrec:['MACRO REC','What you do on the panel comes into this list. APPLY keeps it.',78],slist:['SEQUENCER list','Touch ADD NEW FUNCTION for a new step, or a line to change, copy, move or delete it.',[83,84]],sfn:['EDIT FUNCTION','Touch a line, turn VALUE to change it, push when done. EXIT goes back.',[83,84,86]],seq:['SEQUENCER','AUTO plays the next step, CUT goes back one step. The switch AUTO plays them all by itself.',[85,86]],files:['Files','Choose the storage, a file or the file name.',[74,75,81,82,87,88]],kb:['Keyboard','Touch the keys, or turn VALUE to a key and push it. The blue key is Enter.',[73,75,80]],pop:['Menu of this item','Touch a line to choose it.',[72,77]]};
const mbtn=n=>num(look(MQ,`BUTTON ASSIGN>VIDEO SWITCHER ${n} BUTTON`,'MACRO'))||n;

/* ---------- drawing and messages ---------- */
const cx=$('#c').getContext('2d'),pg=p=>[...new Set([].concat(p))].map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
/* what the panel had to fill in because the manual prints no start value; stays in view until you set it */
const seen=new Set,ours=()=>{const l=[];if(!seen.has('t')&&S.op=='DISSOLVE'&&!S.ks&&!m)l.push('The manual does not say which source is on air, or which of MIX, WIPE, CUT and AUTO is lit, on a new unit. The start here (1, MIX, AUTO) is only for practice.');if(S.op=='DISSOLVE'&&S.tt!='SPLIT'&&!m)l.push('What PVW shows in DISSOLVE mode is not described either; here it shows the picture on air.');
 for(const i of [0,1]){const p=S.p[i];if((p.on||p.pvw)&&!m){const w=n=>find('PinP/DSK',n,'PinP & KEY '+(i+1));if(i&&!val[key(w('POSITION H'))])l.push('PinP & KEY 2: the manual prints one start position for both insets. Here the second one starts on the other side, only so that you can see both.');if(!val[key(w('SHAPE'))]&&!val[key(w('BORDER COLOR'))])l.push(`PinP & KEY ${i+1}: the manual prints no default for shape and border colour. Here it is a rectangle without a border until you choose.`);break}}return l.map(x=>`<p class="o">${esc(x)}</p>`).join('')};
function why(){let h='';if(note)h=`<p>${esc(note)}</p>`;if(ask)h+=`<b>${esc(ask.t[0])}</b><p>${ask.b.length>1?'Turn VALUE to choose, push to confirm. Or touch the button on the display.':'Push VALUE to confirm.'}</p>${pg(ask.p)}`;
 else if(lon()){const X=lx.T(),[a,b,p]=LTXT[X.k];h+=`<b>${a}</b><p>${X.mv!=null?'Turn VALUE to choose the new place, push to confirm.':X.ed?'Turn VALUE to change it, push to confirm.':b}</p>${pg(X.p||p)}`}
 else if(tagEd)h=`<b>INPUT FADER ${CN(m.ch)}</b><p>Turn VALUE to choose the sound source for this fader.</p>${pg(45)}`;
 else if(m){const s=cur(),W=S.win;if(s.ps)h=`<b>${esc(s.l)}</b><p>Push VALUE to open its setup screen.</p>${pg(s.ps[4])}`;else if(s.cat!=null){const c=M.cats[s.cat];h=`<b>${esc(c.n)}</b><p>${esc(c.what)}</p><p class="o">Push VALUE to open it, or touch the tile.</p>${pg(c.p)}`}else if(s.grp||s.tab)h=`<b>${esc(s.l)}</b><p>Push VALUE to open it, or touch it.</p>${pg(s.tab?M.cats[m.c].subs[s.tab.s].p:M.cats[m.c].subs.find(q=>q.g==s.grp).p)}`;
  else if(s.mem)h+=`<b>${esc(s.l)}</b><p>${s.mac?'Touch it to run the macro. Hold your finger on it for the menu to edit it.':'Touch it to recall the memory. Hold your finger on it for the menu to save, clear or rename it.'}</p>${pg(s.mac?78:72)}`;else if(!s.a)h=`<b>${esc(s.l)}</b><p>${s.to=='8V'?'Shows eight memories with a small picture of each.':'Opens the settings that go with this screen.'}</p>${pg(W?.p||M.cats[m.c].p)}`;
  else{const o=s.a.o;h+=`<b>${esc(uni(s.a.as?nm(s.a):o.n))}</b><p>${esc(o.what)}</p>${M.opts(o)?`<p class="o">${ed?'Turn VALUE to change it, push when done. ':''}${esc(M.opts(o))}</p>`:''}${pg(W?[o.p,...[].concat(W.p)]:o.p)}`}}
 else if(!note)h=`<b>Practice panel</b><p>Press MENU or a SETUP button, or touch the display. Buttons 1 to 6 put a source on air. The numbered tiles stand in for your cameras.</p>${pg([10,11,19])}`;h+=ours();if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){if(rn&&!note)note=rn;S.recd=Object.fromEntries(Array.from({length:100},(_,i)=>i+1).filter(n=>lx.D.unk.includes(n)||lx.D.mac[n]?.length).map(n=>[n,1]));S.x=lon()?lx.view():null;if(S.x){S.x.sn=lx.D.sn}S.sqb=lx.Q.run;S.sqn=S.sq&&lx.Q.at?1:0;if((look(MQ,'AUTO SEQUENCE')=='ON')!=!!lx.Q.auto)put(MQ,'AUTO SEQUENCE',lx.Q.auto?'ON':'OFF');S.dlg=ask&&{t:ask.t,b:ask.b,y:ask.y};S.win=win();S.mo=+(!!m);if(!m)S.ks='';list();const L=VR6.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#xh').textContent='VIDEO SWITCHER 1 to 6, now: '+{in:S.tt=='SPLIT'?(S.side?'right or lower picture':'left or upper picture'):S.op=='DISSOLVE'?'put on air at once':'choose the next picture',aux:'send to the AUX bus',mem:'recall a scene memory, hold to save',mac:'run a macro'}[S.mode];
 S.en.forEach((c,i)=>$('#ae'+(i+1)).textContent=c.replace('(ALTERNATE)',''));document.querySelectorAll('[data-f]').forEach(e=>{if(e!=document.activeElement||+e.value!=S.fd[e.dataset.f])e.value=S.fd[e.dataset.f]});
 VR6.draw(cx,960,544,S);why();const {win:w,...r}=S,W=w&&{...w,cells:w.cells&&w.cells.map(({st,...c})=>c),lines:w.lines&&w.lines.map(({st,a,...l})=>l)};parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...r,win:W,bl})),h:document.documentElement.offsetHeight}},'*');}
/* INPUT SCAN of the AUTO SWITCHING menu */
function scan(){const A='AUTO SWITCHING';if(look(A,A)!='ON'||S.busy||S.tt=='SPLIT'||look(A,'TYPE')!='INPUT SCAN'||look(A,'SCAN TARGET')!='VIDEO INPUT')return;const t=n=>look(A,`INPUT ${n} TIME`);if(performance.now()-seq<(parseFloat(t(S.A))||0)*1000)return;seq=performance.now();const all=N6.filter(n=>t(n)!='OFF'&&S.asn[n-1]!='N/A'&&n!=S.A);if(!all.length)return;const o=look(A,'SCAN SEQUENCE'),n=o=='RANDOM'?all[Math.floor(Math.random()*all.length)]:o=='REVERSE'?all.filter(x=>x<S.A).at(-1)??all.at(-1):all.find(x=>x>S.A)??all[0];take(n,0)}
setInterval(()=>{if(document.hidden)return;bl=1-bl;scan();if(Object.values(VR6.lights(S)).some(Array.isArray))post()},400);setInterval(()=>{if(!document.hidden&&S.pw&&!anim.length&&S.lcd.includes('CLOCK'))post()},5000);
document.addEventListener('click',e=>{if(e.target.closest('[data-up]')&&m){ed=0;m.i=0;return post()}const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==m.i;if(!same)ed=0;m.i=k;note='';const s=cur();if(!s.a||same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for VALUE, the six buttons and PVW / PGM */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|s\d|[pd]\d(pvw|pgm))$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
const C=$('#c'),xy=e=>{const r=C.getBoundingClientRect(),b=C.clientLeft,z=C.clientWidth;return [(e.clientX-r.left-b)/z*480,(e.clientY-r.top-b)/z*480]};let dn=null,tl;
C.addEventListener('pointerdown',e=>{dn=xy(e);clearTimeout(tl);if(m||lon())tl=setTimeout(()=>{if(dn){touch(...dn,1);dn=null;post()}},800)});C.addEventListener('pointermove',e=>{if(dn&&!S.win&&S.view=='AUDIO LEVEL'&&S.alp&&dn[1]>60){const p=xy(e);touch(dn[0],p[1]);post()}});
C.addEventListener('pointerup',()=>{clearTimeout(tl);if(dn){const p=dn;dn=null;touch(...p);post()}});C.addEventListener('pointercancel',()=>{clearTimeout(tl);dn=null});
document.querySelectorAll('[data-f]').forEach(e=>e.oninput=()=>{note='';if(!S.pw){e.value=S.fd[e.dataset.f];return}act('fd:'+e.dataset.f+':'+e.value)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
S.saved=DEMO();document.fonts?.ready.then(post);sync();post();window.__sim={lx,S,act,go,val,touch,post,get m(){return m},stops,look};
}
