/* V-1600HD practice panel: a working copy of the switching, the effects, the memories and the menus. */
{
const S=V16.start(),M=V16M,PG=M.pages,$=s=>document.querySelector(s);
const OM='https://static.roland.com/assets/media/pdf/v1600hd_manual.pdf';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
const K=(a,t,l=a)=>`<button class="k" data-a="${a}" data-l="${l}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,G=(h,b,c='')=>`<div class="g ${c}"><h3>${h}</h3><div>${b}</div></div>`;
const sl=(id,n,v)=>`<label><span>${n}</span><input type="range" data-s="${id}" min="0" max="1" step=".01" value="${v}" aria-label="${n}"></label>`,lp=(l,t)=>`<span class="lp"><i data-i="${l}"></i>${t}</span>`,row14=(p,h)=>`<div class="g"><h3>${h}</h3><div class="ten">${N(14,i=>K(p+i,i)).join('')}</div></div>`;
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>Built-in monitor. Coloured drawings stand in for your pictures.</p><canvas id="c" width="800" height="480" role="img" aria-label="Built-in monitor"></canvas></div><div class="mon"><p>Final output, on the 1:PGM connectors.</p><canvas id="o" width="800" height="450" role="img" aria-label="Final output"></canvas></div></div>
<div class="two">${G('MONITOR',['PGM','PVW','AUX'].map(x=>K('mon:'+x,x,'mon'+x)).join(''))}<div class="g"><h3>SETUP</h3><div class="ten seven">${[['pp','PinP'],['key','KEY'],['trn','TRANSITION'],['dsk','DSK'],['in','INPUT'],['out','OUTPUT'],['sys','SYSTEM']].map(([a,t])=>K('set:'+a,t,'s_'+a)).join('')}</div></div></div>
<div class="ctl">${B('lf','◀','Cursor left')}${B('up','▲','Cursor up')}${B('dn','▼','Cursor down')}${B('rt','▶','Cursor right')}${B('exit','EXIT')}${B('enter','ENTER')}${B('hold:e','Hold ENTER')}${B('v:-1','VALUE −','Turn VALUE left')}${B('v:1','VALUE +','Turn VALUE right')}</div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="mon"><p>INPUT STATUS: the kind of input on each channel</p><canvas id="st" width="1732" height="57" role="img" aria-label="Input status strip"></canvas></div>
<div class="ten lamps">${N(14,i=>lp('a'+i,i)).join('')}</div>
${row14('u','PGM')}${row14('l','PST/EFFECT')}
<div class="two">${G('&nbsp;',K('dsk','DSK')+K('take','TAKE')+K('fade','OUTPUT FADE'))}${sl('fp','Video fader, right = towards the back',1)}</div>
<div class="two">${G('WIPE PATTERN',N(4,i=>K('wp:w'+i,i,'w'+i)).join('')+['fam','nam','cut','mix'].map(x=>K('wp:'+x,x.toUpperCase(),x)).join(''))}<div class="g"><h3>TRANSITION time</h3><div>${B('tm:-1','−','Shorter')}<canvas id="sg" width="177" height="88" role="img" aria-label="Transition time"></canvas>${B('tm:1','+','Longer')}</div></div></div>
<div class="two"><div class="g"><h3>PinP</h3><div>${K('pp','ON','pon')}${K('ctl','CONTROL')}<span class="lps">${lp('i1','PinP')}${lp('i2','VIEW')}</span></div></div><div class="g"><h3>SIZE and POSITION</h3><div>${B('sz:-1','SIZE −')}${B('sz:1','SIZE +')}${B('js:-1:0','◀','Joystick left')}${B('js:0:-1','▲','Joystick up')}${B('js:0:1','▼','Joystick down')}${B('js:1:0','▶','Joystick right')}</div></div></div>
<div class="two">${G('KEY',K('kk','ON','kon'))}${G('DSK',K('dpv','PVW'))}${sl('k1','KEY LEVEL',.12)}${sl('k2','DSK LEVEL',.12)}${sl('g1','KEY GAIN',0)}${sl('g2','DSK GAIN',0)}</div>
<div class="g"><h3>MEMORY</h3><div class="ten five">${N(8,i=>K('m'+i,i)).join('')}${K('bank','BANK')}${K('store','STORE')}</div></div>
<div class="lights">${lp('vl','V-LINK')}${lp('int','REFERENCE INTERNAL')}${lp('ext','EXTERNAL')}${lp('sd','FORMAT SD')}${lp('hd','HD')}${lp('rgb','RGB')}</div>`;

/* ---------- menu ---------- */
const val={},mems={},drive={v16:[],bmp:['LOGO.bmp']},areas=[null,null,null,null];let m=null,ask=null,ed=null,lst=null,note='',he=0;
const page=id=>PG[id],it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const ST=q=>S[q]?S.fs?'PGM':'PVW':'OFF',WN={w1:'Wipe 1',w2:'Wipe 2',w3:'Wipe 3',w4:'Wipe 4',fam:'FAM',nam:'NAM',cut:'CUT',mix:'MIX'};
const LIVE={'pp|Status':()=>ST('pp'),'key|Status':()=>ST('kk'),'dsk|PGM Output':()=>S.dg?'ON':'OFF','dsk|PVW Output':()=>S.dp?'ON':'OFF','trn|Wipe Pattern':()=>WN[S.wp],'sys|Tally Signal Assign: Signal':()=>{const d=look('sys','Tally Signal Assign: Destination');return val['ty|'+d]??M.tally[d]}};
const raw=(id,o)=>{const k=id+'|'+o.n;return LIVE[k]?LIVE[k]():val[k]??o.def??o.st??null},look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[id+'|'+n]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),met=o=>!o.when||o.when[2].includes(String(look(o.when[0],o.when[1]))),FIXD=/^Source Assign: .* 1$/;
/* the pages of one menu: pictured ones as a screen, the rest as a plain list */
function plan(id){const P=page(id),used=new Set,segs=(V16PIC[id]||[]).map(q=>{if(q.rows){const os=[];for(const r of q.rows)for(const c of r){const n=c[2];if(!n||/^[!#]/.test(n)||n.includes('undefined'))continue;const o=it(id,n);if(!used.has(o)){used.add(o);if(!FIXD.test(n))os.push(o)}}return {p:q.p,rows:q.rows,os}}return {list:q.list,os:[]}});
 for(const s of segs)if(s.list&&s.list!='rest'){s.os=s.list.map(n=>it(id,n));s.os.forEach(o=>used.add(o))}const rest=P.items.filter(o=>!used.has(o)&&met(o)),r=segs.find(s=>s.list=='rest');if(r)r.os=rest;else if(rest.length)segs.push({list:1,os:rest});return segs}
const cur=()=>{const t=top(),s=plan(t.id);t.pg=Math.min(t.pg,s.length-1);t.cur=Math.min(t.cur,s[t.pg].os.length-1);return s[t.pg].os[t.cur]};
const f50=()=>look('sys','Frame Rate')=='50Hz',FM=v=>f50()?v.replace('480','576'):v,tm=()=>+look('trn','Time');
const TXT=(k,t)=>{const u=look('trn','Unit'),f=f50()?25:30;return u=='Seconds'?t.toFixed(1):u=='Frames'?String(Math.round(t*f)):`${Math.floor(t+1e-6)}.${String(Math.round((t%1)*f)%f).padStart(2,'0')}`};
const sh=(id,o,scr)=>{const v=raw(id,o);if(/^(enter|exec|list)$/.test(o.t))return 'Enter';if(o.t=='rel')return scr?'':'turn VALUE';if(o.t=='none')return '';if(v==null)return '';if(o.n=='PGM Format')return FM(v);return M.fmt(o,v)};
const open_=id=>(m=m||[]).push({id,cur:0,pg:0});
const say=(t,w,f)=>{ask={t,w,f}},EXE='Push enter to execute.';
const NOPE='The manual does not print the choices or numbers for this line, so it stays empty here.';
function enter(){if(ask){const q=ask;ask=null;q.f?.();return}if(ed){const e=ed;ed=null;e.f(e.s.join('').trim());return}if(lst){const r=lst.rows[lst.cur];if(r)lst.pick(r);return}if(!m){note='ENTER works in a menu. Press a SETUP button first.';return}const {id}=top(),o=cur();
 if(o.t=='enter')open_(o.to);else if(o.t=='exec')exec(o);else if(o.t=='list')files(id,o)}
function exec(o){if(/Format/.test(o.n))return say(EXE,'Erases the USB drive.',()=>{drive.v16=[];drive.bmp=[];note='The drive is empty and ready for this unit.'});
 if(/Reset/.test(o.n))return say(EXE,'Puts everything back. All settings and memories are lost. EXIT cancels.',()=>{reset();note='Everything is back to the factory settings.'});
 note=/Fader/.test(o.n)?'The unit now measures the fader. The manual does not describe the steps.':'The unit now looks for the best sampling of the analog signal. There is no signal here.'}
function reset(){for(const k in val)delete val[k];for(const k in mems)delete mems[k];halt();const {fp}=S;Object.assign(S,V16.start(),{fp});areas.fill(null);fe=Math.round(fp);m=[{id:'sys',cur:0,pg:0}];sync()}
/* what a memory holds follows Memory Store Parameters. Lines that page 52 excludes never go in */
const GRP=[['PinP',/^pp\|/,['pn']],['Key',/^key\|/,['kl','k1','g1']],['Transition',/^trn/,['wp']],['DSK',/^dsk\|/,['dg','dp','k2','g2','dl']],['Input',/^in/,['ad']],['Output',/^out/,[]],['System',/^(sys\|(Frame|Sync|NTSC|Tally|MIDI|Remote)|ty\|)/,[]],['Cross Point',/^-/,['pg','ps','pp','kk','fs']]];
const snap=()=>{const d={v:{},s:{},g:[]};for(const [n,r,ks] of GRP)if(on_('sys','Memory Store Parameters: '+n)){d.g.push(n);for(const k in val)if(r.test(k))d.v[k]=val[k];for(const k of ks)d.s[k]=S[k]}if(on_('sys','Memory Store Parameters: Still Image'))d.a=[...areas];return JSON.stringify(d)};
function load(j){const d=JSON.parse(j);halt();for(const [n,r] of GRP)if(d.g.includes(n))for(const k in val)if(r.test(k))delete val[k];Object.assign(val,d.v);Object.assign(S,d.s);S.fa=S.fs?1:0;S.dv=S.dg;sync()}
const CS=[...' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_'];
function files(id,o){if(id=='usb.s'){const n=+o.n.slice(-1);lst={t:'Load File Select',p:41,cur:0,rows:[...drive.bmp],pick:f=>say(EXE,`Loads ${f} into place ${n}.`,()=>{areas[n-1]=f;S.st[n-1]=1;lst=null;sync();note=`Place ${n} holds ${f} until the power goes off. Now set channel 14 to STILL IMAGE in the INPUT menu.`})};if(!lst.rows.length){lst=null;note='There is no picture on the drive in this practice panel. It was erased with Format.'}return}
 if(o.n=='Save As')return ed={t:'File name',s:[...'NEW_FILE'],i:0,f:n=>{n=(n||'NEW_FILE')+'.V16';say(EXE,'Saves all 64 memories as '+n+'.',()=>{drive.v16=drive.v16.filter(f=>f.n!=n);drive.v16.push({n,j:JSON.stringify(mems)});note=n+' is on the drive.'})}};
 if(!drive.v16.length)return note='There is no .V16 file on the drive yet. Use Save As first.';
 lst={t:o.n,p:55,cur:0,plain:1,rows:drive.v16.map(f=>f.n),pick:n=>say(EXE,o.n+': '+n,()=>{const f=drive.v16.find(x=>x.n==n);if(o.n=='Load'){for(const k in mems)delete mems[k];Object.assign(mems,JSON.parse(f.j));note='The memories come from the file now. Press a MEMORY button to use one.'}else if(o.n=='Save'){f.j=JSON.stringify(mems);note='The file is replaced.'}else{drive.v16=drive.v16.filter(x=>x!=f);note='The file is gone.'}lst=null})}}
const clamp=(a,b,v)=>Math.round(Math.max(a,Math.min(b,v))*100)/100;
function turn(d){if(ask)return;if(ed){const i=Math.max(0,CS.indexOf(ed.s[ed.i]));ed.s[ed.i]=CS[(i+d+CS.length)%CS.length];return}if(!m||lst)return;const {id}=top(),o=cur();if(he)d*=10;
 if(o.t=='opt'){const i=o.o.indexOf(String(raw(id,o))),j=Math.max(0,Math.min(o.o.length-1,i<0?0:i+Math.sign(d)*(he?Math.min(10,Math.abs(d)):1)));if(j!=i)set(id,o,o.o[j]);else if(o.o.length==1)note=/Test/.test(o.n)?'The manual does not name the test patterns, so only OFF is here.':'This is the only choice that the manual names.'}
 else if(o.t=='range')set(id,o,clamp(o.min,o.max,(id=='trn'||/^in|^pp/.test(id)||id=='dsk'||id=='sys'?raw(id,o):0)+d*o.step));else if(o.t=='rel')rel(id,o,d);else if(o.t=='fix')note='The manual does not print how far this goes. It stays as in the picture on page 51.';else if(o.t=='none')note=NOPE;else note='This line opens or runs with ENTER.'}
/* lines without printed numbers: you see what they do, but no value */
function rel(id,o,d){const R=(k,i,s)=>{S[k][i]=clamp(-1,1,S[k][i]+d*s)};if(id=='pp'){if(o.n=='PinP: Size')S.pn[0]=clamp(.05,1,S.pn[0]+d*.02);else R('pn',{'PinP: Position H':1,'PinP: Position V':2,'View: Position H':4,'View: Position V':5}[o.n],.02)}
 else if(id=='key'||id=='dsk'){const k=(o.n=='Gain'?'g':'k')+(id=='key'?1:2);S[k]=clamp(0,1,S[k]+d*.02);sync()}else if(/^in\.\d+$/.test(id)&&id!='in.14'){const a=S.ad[id.slice(3)];a[o.n.endsWith('H')?1:2]=clamp(-1,1,a[o.n.endsWith('H')?1:2]+d*.02)}note='The manual prints no numbers for this line. Look at the monitor after you press EXIT.'}
const noFx=()=>/Split|Span|Dual/.test(S.bus)&&(note=`${S.bus} mode has no PinP, KEY and DSK.`),noDsk=()=>noFx()||S.bus=='AUX'&&(note='DSK cannot be used in AUX mode.');
function set(id,o,v){const k=id+'|'+o.n;
 if(k=='pp|Status'||k=='key|Status'){if(noFx())return;const q=k[0]=='p'?'pp':'kk';if(v=='OFF'){S[q]=0;if(!S.pp&&!S.kk)S.fs=S.fa=0}else{S[q]=1;S.wp='mix';S.fs=S.fa=+(v=='PGM')}ctFix();return}
 if(k=='dsk|PGM Output')return dskOn(+(v=='ON'));if(k=='dsk|PVW Output'){if(!noDsk())S.dp=+(v=='ON');return}
 if(k=='trn|Wipe Pattern'){const w=Object.keys(WN).find(x=>WN[x]==v);if(!wipeOK(w))return;S.wp=w;return}
 if(k=='sys|Tally Signal Assign: Signal'){val['ty|'+look('sys','Tally Signal Assign: Destination')]=v;return}
 if(k=='pp|View: Size')S.pn[3]=v/100;const z=/^in\.(\d+)$/.exec(id);if(z&&o.n=='Zoom')S.ad[z[1]][0]=v/100;
 val[k]=v;const c=/^in\|Ch\.(1[12]): Source$/.exec(k);if(c)val[`in|Ch.${c[1]==11?12:11}: Source`]=v;
 if(k=='sys|Bus Structure'){halt();if(v!='DSK'){S.dp=S.dg=S.dv=0}if(/Split|Span|Dual/.test(v)){S.pp=S.kk=S.fs=S.fa=0;ctFix()}}sync()}
function exit(){if(he&&m&&!ask&&!ed&&!lst){const {id}=top(),o=cur();if(o.def==null||!/opt|range/.test(o.t))return note='The manual does not print a factory setting for this line.';if(LIVE[id+'|'+o.n])set(id,o,o.def);else{set(id,o,o.def);delete val[id+'|'+o.n];sync()}note='Holding ENTER and pressing EXIT puts the factory setting back.';return}
 if(ask){ask=null;return}if(ed){ed=null;return}if(lst){lst=null;return}if(!m)return;m.pop();if(!m.length)m=null}
function move(a){if(ask)return;if(ed){const e=ed;if(a=='lf')e.i=Math.max(0,e.i-1);if(a=='rt')e.i=Math.min(7,e.i+1);if(a=='up'){e.s.splice(e.i,0,' ');e.s.length=8}if(a=='dn'){e.s.splice(e.i,1);e.s.push(' ')}return}
 if(lst){lst.cur=Math.max(0,Math.min(lst.rows.length-1,lst.cur+(a=='up'?-1:a=='dn'?1:0)));return}if(!m){note='These buttons work in a menu. Press a SETUP button first.';return}const t=top(),s=plan(t.id);cur();if(a=='up'||a=='dn')t.cur=Math.max(0,Math.min(s[t.pg].os.length-1,t.cur+(a=='up'?-1:1)));else{const p=Math.max(0,Math.min(s.length-1,t.pg+(a=='lf'?-1:1)));if(p!=t.pg){t.pg=p;t.cur=0}}}

/* ---------- what the settings do ---------- */
function sync(){const src=n=>look('in',`Ch.${n}: Source`);S.s11=+(src(11)!='RGB/COMPONENT');S.s13=+(src(13)=='S-VIDEO');S.s14=+(src(14)=='STILL IMAGE');for(let c=1;c<9;c++){S.sc[c]=+(src(c)=='Still image');S.ar[c]=+look('in.'+c,'Memory Area')}S.ar[14]=+look('in.14','Memory Area');S.lk=N(14,c=>+(look('in','Ch.'+c)=='Locked'));
 S.kt=look('key','Type');S.dt=look('dsk','Type');S.kl=S.k1;S.dl=S.k2;S.dc=+look('dsk','Source Channel');S.as=look('out','AUX Source');S.bus=look('sys','Bus Structure');S.rx=+(look('sys','Sync Reference')!='Internal');S.fc=`rgb(${['Red','Green','Blue'].map(c=>look('sys','Output Fade: '+c)).join(',')})`;
 const F=look('out','PGM Format');S.fmt=F=='480i'?'SD':/x/.test(F)?'RGB':'HD';S.tm=TXT('',tm())}

/* ---------- switching ---------- */
var raf=0,anim=[],fe=1;const ease=(id,d,f,end)=>{anim=anim.filter(a=>a.id!=id);if(d<=0){f(1);end?.();return}anim.push({id,t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>60||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const eff=()=>S.pp||S.kk;function halt(){anim=anim.filter(a=>a.id=='fade');S.tr=0;S.t=0;S.fa=S.fs?1:0;S.dv=S.dg}
const SAME='The channel in standby stays the same, as the manual describes: choose the next one on the PST/EFFECT row.';
function done(){S.tr=0;if(eff()){S.fs=S.fa=1}else{S.pg=S.ps;note=SAME}S.t=0}
const prog=p=>{if(eff()){if(!S.fs)S.fa=p}else S.t=p};
const canT=()=>{if(/Split|Span|Dual/.test(S.bus)){note=`How TAKE and the fader work in ${S.bus} mode is only in Roland’s separate Multi-Screen document.`;return 0}if(eff()&&S.fs){note='The inset or key is on the output already. Press its ON button to switch it off. What a second TAKE does is not in the manual.';return 0}return 1};
function take(){if(S.tr==2||!canT())return;const p0=S.tr==1?(eff()?S.fa:S.t):0;S.tr=2;ease('tr',S.wp=='cut'?0:tm()*(1-p0),q=>prog(p0+(1-p0)*q),()=>{done();fe=S.fp>.5?1:0})}
function fader(v){S.fp=v;if(S.tr==2)return;if(eff()&&S.fs||/Split|Span|Dual/.test(S.bus)){canT();if(v==0||v==1)fe=v;return}const p=Math.abs(v-fe);if(p>=.999){prog(1);done();fe=v>.5?1:0}else{S.tr=p>0?1:0;prog(p)}}
function pick(up,c){if(S.set=='in'&&!up){const s=plan('in');for(let pg=0;pg<s.length;pg++){const i=s[pg].os.findIndex(o=>o.n=='Ch.'+c);if(i>=0){m=[{id:'in',pg,cur:i}];lst=ed=ask=null}}note=`With the INPUT menu open, this button goes to the settings of channel ${c}. Press EXIT to use the row for switching again.`;return}
 if(S.lk[c-1]){note=`Channel ${c} is Locked in the INPUT menu. Set it to Selectable first.`;return}if(up){halt();S.pg=c}else{if(S.tr==2)halt();S.ps=c}if((c==14&&S.s14||S.sc[c])&&!S.st[S.ar[c]-1])note=`Channel ${c} has no still picture yet, so it is black. Load one in the SYSTEM menu.`}
function dskOn(v){if(v&&noDsk())return;S.dg=S.dv=v}
const wipeOK=w=>{if(eff()&&/^w/.test(w)){note='With PinP or KEY on, the unit uses MIX instead of a wipe.';return 0}return 1},ctFix=()=>{if(!S.pp&&S.ct==1)S.ct=0};
function comp(q){if(noFx())return;S[q]=1-S[q];if(S.tr)halt();if(S[q]&&/^w/.test(S.wp))note='The effect is now MIX: wipes do not work with PinP and KEY. ';if(S[q])S.wp='mix';if(!eff())S.fs=S.fa=0;ctFix();if(eff()&&!S.fs)note+='Green: you see it only in the preview. Set MONITOR to PVW to see it, and press TAKE to put it on the output.'}
function fadeB(){const T=+look('sys','Output Fade: Time'),to=S.fd?0:1,a=S.oa;S.fd=to;S.ob=1;ease('fade',T,q=>S.oa=a+(to-a)*q,()=>S.ob=0)}
function mem(i){if(S.mb){S.bank=i;S.mb=0;note=`Bank ${i} is chosen. Now press the number of the memory.`;return}const k=S.bank+'-'+i;if(S.ms){S.ms=0;if(on_('sys','Memory Protect')&&mems[k])return note='Nothing is saved: Memory Protect is ON in the SYSTEM menu.';S.mem=i;mems[k]=snap();note=`Saved in memory ${k}. Only the groups that are ON under Memory Store Parameters go in.`;return}
 if(!mems[k])return note=`You have not saved memory ${k} here yet. Press STORE and then a number to save one. What the factory memories hold is not in the manual.`;load(mems[k]);S.mem=i;note=`Memory ${k} is called up.`}
function scale(z,x,y){if(!S.ct)return note=S.pp?'Press CONTROL first to choose what you move: PinP is the small picture, VIEW is the video inside it.':'Press CONTROL first, so that the VIEW light is on. Then you make the standby picture larger or smaller.';const p=S.pn;
 if(S.ct==1){p[0]=clamp(.05,1,p[0]+z*.05);p[1]=clamp(-1,1,p[1]+x*.03);p[2]=clamp(-1,1,p[2]+y*.03);note='You move the small picture itself.'}else if(S.pp){p[3]=clamp(1,10,p[3]+z*.1);p[4]=clamp(-1,1,p[4]+x*.03);p[5]=clamp(-1,1,p[5]+y*.03);put('pp','View: Size',Math.round(p[3]*100));note='You move the video inside the small picture. SIZE goes from 100% to 1,000%.'}
 else{const c=S.ps,a=S.ad[c];if(c==14)return note='Still pictures and the plain colour have no size setting.';a[0]=clamp(.1,10,a[0]+z*.1);a[1]=clamp(-1,1,a[1]+x*.03);a[2]=clamp(-1,1,a[2]+y*.03);put('in.'+c,'Zoom',Math.round(a[0]*100));note=`Channel ${c} is at ${Math.round(a[0]*100)}%. SIZE goes from 10% to 1,000%.`}}
function setup(id){if(S.set==id&&m.length==1&&!lst&&!ed&&!ask){note='This menu is open already. EXIT closes it.';return}ask=ed=lst=null;m=[{id,cur:0,pg:0}]}
function act(a){note='';let q;if(a=='power'){S.pw=1-S.pw;m=ask=ed=lst=null;anim=[];S.ob=S.oa=S.fd=0;S.mb=S.ms=0;halt();if(S.pw){S.st=[0,0,0,0];areas.fill(null);S.bank=S.mem=1;if(mems['1-1']){const d=JSON.parse(mems['1-1']);load(mems['1-1']);if(d.a)d.a.forEach((f,i)=>{if(f&&drive.bmp.includes(f)){areas[i]=f;S.st[i]=1}})}}sync();note=S.pw?'After switching on, the unit loads memory 1 of bank 1. Loaded still pictures are gone, unless Still Image is ON under Memory Store Parameters and the drive is connected.':'The power is off.';return post()}
 if((q=/^term:(\d+)$/.exec(a))){S.te={...S.te,[q[1]]:1-S.te[q[1]]};note=S.te[q[1]]?`TERMINATOR ${q[1]} is ON, and its light is on: the signal ends here.`:`TERMINATOR ${q[1]} is OFF: the signal goes on to THRU.`;return post()}
 if((q=/^sl:fp=(.*)$/.exec(a))){const v=Math.max(0,Math.min(1,+q[1]));if(S.pw)fader(v);else S.fp=v;return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(a=='hold:e'){he=1-he;note=he?'ENTER is held down. VALUE now takes steps of 10, and EXIT puts the factory setting back.':''}
 else if((q=/^([ul])(\d+)$/.exec(a)))pick(q[1]=='u',+q[2]);else if((q=/^m(\d)$/.exec(a)))mem(+q[1]);else if(a=='bank'){S.mb=1-S.mb;if(S.mb)note='The lit number is the bank in use. Choose a bank with 1 to 8.'}else if(a=='store'){S.ms=1-S.ms;if(S.ms)note='Press the number where you want to save. Press BANK first for another bank.'}
 else if((q=/^mon:(\w+)$/.exec(a))){S.mon=q[1];if(m)note='Press EXIT to close the menu and see the picture.'}else if((q=/^set:(\w+)$/.exec(a)))setup(q[1]);
 else if(a=='pp'||a=='kk')comp(a);else if(a=='dpv'){if(S.dp||!noDsk())S.dp=1-S.dp}else if(a=='dsk')dskOn(1-S.dg);else if(a=='take')take();else if(a=='fade')fadeB();else if((q=/^wp:(\w+)$/.exec(a))){if(wipeOK(q[1]))S.wp=q[1]}
 else if(a=='ctl'){S.ct=S.pp?S.ct==1?2:1:S.ct?0:2;note=S.ct==1?'PinP: SIZE and POSITION move the small picture.':S.ct?S.pp?'VIEW: SIZE and POSITION move the video inside the small picture.':'VIEW: SIZE and POSITION change the whole standby picture.':''}
 else if((q=/^sz:(-?\d)$/.exec(a)))scale(+q[1],0,0);else if((q=/^js:(-?\d):(-?\d)$/.exec(a)))scale(0,+q[1],+q[2]);else if((q=/^tm:(-?\d)$/.exec(a))){put('trn','Time',clamp(0,9.9,tm()+q[1]*.1));sync()}
 else if((q=/^sl:([kg][12])=(.*)$/.exec(a))){S[q[1]]=Math.max(0,Math.min(1,+q[2]));sync()}else if((q=/^kn:([kg][12]):(.*)$/.exec(a)))return act(`sl:${q[1]}=${S[q[1]]+ +q[2]}`);
 else if(a=='enter')enter();else if(a=='exit')exit();else if(/^(up|dn|lf|rt)$/.test(a))move(a);else if((q=/^v:(-?\d)$/.exec(a)))turn(+q[1]);
 post()}
const parent_=id=>Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
/* open a line from the list beside the panel: "page/line" */
function go(s){const i=s.indexOf('/'),id=i<0?s:s.slice(0,i),n=i<0?null:s.slice(i+1);ask=ed=lst=null;note='';const o=n&&it(id,n);if(o&&!met(o)){put(o.when[0],o.when[1],o.when[2][0]);sync()}
 const path=[id];let p;while((p=parent_(path[0])))path.unshift(p);const at=(q,f)=>{const s=plan(q);for(let pg=0;pg<s.length;pg++){const c=s[pg].os.findIndex(f);if(c>=0)return {id:q,pg,cur:c}}return {id:q,pg:q=='out'?0:0,cur:0}};m=path.map((q,k)=>at(q,x=>k<path.length-1?x.to==path[k+1]:x==o));if(o&&FIXD.test(o.n))note='This line is only shown. You cannot select it.'}

/* ---------- drawing and messages ---------- */
const OF={'SDI 1':/^(480i|720p|1080i)$/,'SDI 2':/^(480i|720p|1080i)$/,SD:/^480i$/};
function cell(id,n){if(n[0]=='!'){const k=n.slice(1),F=look('out','PGM Format');return OF[k]&&!OF[k].test(F)?'':FM(F)}if(n[0]=='#')return (areas[n[1]-1]||'').padStart(12,' ');return sh(id,it(id,n),1)}
function menu(){if(!m||ed)return null;if(lst)return lst.plain?null:{title:'Load File Select',rows:lst.rows.map((f,i)=>[[f,2,i==lst.cur?1:0]])};const t=top(),s=plan(t.id),o=cur(),g=s[t.pg];if(g.list)return null;
 return {title:/^usb/.test(t.id)?'':page(t.id).n,l:+(t.pg>0),r:+(t.pg<s.length-1),rows:g.rows.map(r=>r.map(([x,c,n,al])=>{const v=n?cell(t.id,n):x;return [v,al?c-v.length:c,n&&it_(t.id,n)==o?1:0]}))}}
const it_=(id,n)=>/^[!#]/.test(n)?null:it(id,n);
function list(){const el=$('#list');let h='';
 if(ask)h=`<b>${esc(ask.t)}</b><p>${esc(ask.w)}</p><p>The unit shows this message. The manual gives its words, not its look. ENTER goes on, EXIT cancels.</p>`;
 else if(ed)h=`<b>${esc(ed.t)}</b><p class="nm">${ed.s.map((c,i)=>`<i class="${i==ed.i?'on':''}">${esc(c==' '?'\u00a0':c)}</i>`).join('')}<i>.V16</i></p><p>VALUE changes the letter, ◀ and ▶ move, ▲ and ▼ insert and delete. ENTER keeps the name, EXIT cancels.</p>`;
 else if(lst&&lst.plain)h=`<b>${esc(lst.t)}</b><p>The manual does not picture this list.</p>${lst.rows.map((r,i)=>`<button data-f="${i}" class="${i==lst.cur?'on':''}"><span>${esc(r)}</span></button>`).join('')}`;
 else if(m&&!lst){const t=top(),s=plan(t.id),o=cur(),g=s[t.pg];if(g.list){h=`<b>${esc(page(t.id).n)}${s.length>1?`, page ${t.pg+1}`:''}</b><p>The manual lists these lines but does not picture them, so this is a plain list, not the real layout.${t.id=='sys'?' Only the first line, Bus Structure, is pictured.':''}${s.length>1?' ◀ and ▶ change the page.':''}</p>${g.os.map((x,j)=>{const v=sh(t.id,x);return `<button data-r="${j}" class="${x==o?'on':''}"><span>${esc(x.n)}</span><span>${esc(v||(x.t=='opt'||x.t=='none'?'not in the manual':''))}</span></button>`}).join('')}`}}
 el.hidden=!h;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('button.on');el.scrollTop=on?Math.max(0,on.offsetTop-el.offsetTop-160):0}}
const pgl=p=>[].concat(p).filter(Boolean).map(p=>`<a href="${OM}#page=${p}" target="_blank" rel="noopener">Owner’s Manual page ${p}</a>`).join(' '),cx=$('#c').getContext('2d'),ox=$('#o').getContext('2d'),sx=$('#sg').getContext('2d'),tx=$('#st').getContext('2d');
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(m&&!ask&&!ed&&!lst){const o=cur(),g=plan(top().id)[top().pg];if(o)h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p><p class="o">${esc(M.opts(o))}${o.def==null&&o.st!=null?`. The manual does not print the factory setting; the practice panel starts at ${o.t=='opt'?o.st:M.fmt(o,o.st)}`:''}.</p><p>${pgl([...new Set([o.p[0],...(g.p?[].concat(g.p):[])])])}</p>`}
 if(!h)h='<p>Choose the next picture on the PST/EFFECT row and press TAKE. A SETUP button opens a menu on the monitor.</p>';const e=$('#why');if(e.innerHTML!=h)e.innerHTML=h}
let blink=0;const flat_=(c)=>Array.isArray(c)?c[blink]:c;
function paint(){V16.mon(cx,800,480,S);ox.fillStyle='#000';ox.fillRect(0,0,800,450);if(S.pw)V16.pgm(ox,800,450,S);V16.strip(tx,1732,57,S);V16.seg(sx,177,88,S.tm,S.pw)}
function lamps(){const L=V16.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=flat_(L[b.dataset.l]);b.style.borderColor=c;const lit=![V16.C.off,V16.C.big,V16.C.dark].includes(c);b.style.background=lit?c:'';b.style.color=lit?'#101010':'';b.setAttribute('aria-pressed',lit)});document.querySelectorAll('[data-i]').forEach(b=>b.style.background=flat_(L[b.dataset.i]));document.querySelectorAll('[data-a="hold:e"]').forEach(b=>b.setAttribute('aria-pressed',!!he))}
const size=()=>parent!=window&&parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*');
function post(){S.set=m?m[0].id:'';S.m=menu();for(const k of ['fp','k1','k2','g1','g2']){const e=$(`[data-s=${k}]`);if(e&&document.activeElement!=e)e.value=S[k];else if(e&&+e.value!=S[k]&&!e.matches(':active'))e.value=S[k]}list();why();paint();lamps();if(parent!=window)parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify(S))}},'*')}
setInterval(()=>{if(document.hidden)return;const L=V16.lights(S);if(Object.values(L).some(Array.isArray)){blink=1-blink;S.bl=blink;lamps();if(parent!=window)parent.postMessage({sim:{state:JSON.parse(JSON.stringify(S))}},'*')}},400);
document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f&&lst){lst.cur=+f.dataset.f;enter();return post()}const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;top().cur=k;note='';if(same||/^(enter|exec|list)$/.test(cur().t))enter();return post()}const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* hold VALUE, SIZE, TIME or the joystick to go on */
let ht;document.addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a||'';clearTimeout(ht);if(/^(v|sz|js|tm):/.test(a)){const r=()=>{act(a);ht=setTimeout(r,110)};ht=setTimeout(r,500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('input',e=>{const s=e.target.dataset?.s;if(s)act('sl:'+s+'='+e.target.value)});
document.addEventListener('keydown',e=>{const k={ArrowUp:'up',ArrowDown:'dn',ArrowLeft:'lf',ArrowRight:'rt',Escape:'exit'}[e.key];if(k&&m&&e.target.type!='range'){e.preventDefault();act(k)}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(size).observe($('#a'));document.fonts?.ready.then(()=>post());sync();post();document.fonts?.load?.('500 28px "M PLUS 1 Code"').then(post);window.__sim={S,act,post,mems,drive,menu,go:s=>{go(s);post()},plan,get m(){return m},get note(){return note},get ask(){return ask},get lst(){return lst},get ed(){return ed},val,look,areas};
}
