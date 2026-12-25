/* XS-82H, XS-83H and XS-84H practice panel: a working copy of the switching and of the whole menu. */
{
const S=X8.start(),M=X8MENU,PG=M.pages,X=M.X,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const K=(a,t,c='',l=a,x)=>`<button class="k ${c}" data-a="${a}" data-l="${l}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
$('#a').innerHTML=`<div class="mon"><p id="mt"></p><canvas id="c" width="960" height="540" role="img" aria-label="Screens on the ${X} outputs"></canvas></div>
<div class="top"><canvas id="lc" width="1024" height="512" role="img" aria-label="Built-in display"></canvas><div class="pad"><div>${K('left','◀','','left','Cursor left')}${K('right','▶','','right','Cursor right')}${K('menu','MENU')}${K('exit','EXIT')}</div><div style="--n:3">${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div></div></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="ph"></h3><div class="xp"><span></span>${N(1,8).map(n=>`<span class="st"><i data-l="i${n}"></i>${n}</span>`).join('')}<span class="st" id="oh">OFF</span>${N(1,X).map(r=>(r==1?K('sw','SWITCH<br>MODE','s'):'<span></span>')+N(1,8).map(n=>K(`c${r}${n}`,'','',`c${r}${n}`,`Output ${r}, input ${n}`)).join('')+K('o'+r,'OUT '+r,'s','o'+r,`OFF button of output ${r}`)).join('')}</div></div>
<div class="g"><div class="ex">${B('def','Hold VALUE + press EXIT')}${B('lock','EXIT + MENU, hold 3 seconds')}${B('power','Power button')}${B('main','POWER switch (rear)')}</div></div>`;

/* ---------- menu ---------- */
const val={},saved={};let m=null,ask=null,ed=null,note='',lock=0,pop='';       // m: [{id,cur}, ...] ; pop = WPS window
const MAIN={id:'main',n:'MENU',items:M.cats.map((c,i)=>({n:M.MN[i],what:PG[c].what,p:PG[c].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const key=(id,o)=>id+'|'+o.n,it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},hz50=()=>val['sys|FRAME RATE']=='50 Hz',ol=o=>o.o50&&hz50()?o.o50:o.o;
const raw=(id,o)=>{const v=val[key(id,o)]??o.def??null;if(!o.o50||v==null)return v;const l=ol(o);if(l.includes(v))return v;const j=(l==o.o?o.o50:o.o).indexOf(v);return l[j]??v},look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON';
const mode=()=>look('mode','MODE'),top=()=>m.at(-1),cur=()=>page(top().id).items[top().cur];
/* which output can do what in which mode: Reference Manual pages 5, 12 and 13 */
const T={guide:{MATRIX:15,'MULTI-2':3,'SPAN-2':3,'2 x PGM-PST':3,'MULTI-3':1,'SPAN-3':1,'3 x PGM-PST':1,'DISSOLVE-1':6,'PGM-PST':7,'DUAL PGM-PST':5},
 cap:{MATRIX:15,'SPAN-2':15,'SPAN-3':15,'SPAN-4':15,'4K-1':15,'4K-2':15,'PGM-PST':15,'2 x PGM-PST':15,'3 x PGM-PST':15,'MULTI-2':3,'MULTI-3':1,'DISSOLVE-1':14,'DUAL DISSOLVE':12},
 link:{MATRIX:15,'MULTI-2':15,'MULTI-3':15,'MULTI-4':15,'SPAN-2':3,'PGM-PST':3,'SPAN-3':1,'2 x PGM-PST':1,'DISSOLVE-1':6},dbl:{'PGM-PST':3,'2 x PGM-PST':1,'3 x PGM-PST':0,'DUAL PGM-PST':0}};
const can=(k,r)=>{const t=T[k][mode()]??(k=='dbl'?15:0);return !!(t>>(3-r)&1)};           // r = 0 to 3
const met=(id,o)=>{if(o.when&&!(met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0])))))return false;const k=o.md;if(k=='guide')return can('guide',+id.slice(-1)-1);if(k=='link')return can('link',+/\d/.exec(o.n)[0]-1);if(k=='bez'){const f=/^4K/.test(mode()),w=/^(SPAN|ROT)/.test(mode());return /VER/.test(o.n)?f:/^OUT1-2/.test(o.n)?f||w:w}return true};
const whyNot=(id,o)=>o.when&&!(met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0]))))?`Only used when ${o.when[0].trim()} is ${o.when[1].join(' or ')}.`:`Not available in the output mode ${mode()}.`;
function sh(id,o,v=raw(id,o)){if(!met(id,o))return '---';if(o.t=='enter')return 'ENTER';if(o.t=='exec')return '(ENTER)';if(o.t=='info')return o.v||'';if(v==null)return '';if(id=='mem'&&o.do)return v+(saved[v]?' *':'');return M.fmt(o,v)}
const question=(t,f,p)=>{ask={t,f,p}};
const sib=id=>{const q=/^(.*\.[ah]?)(\d+)$/.exec(id);if(!q||!m||m.length<2)return null;const P=page(m.at(-2).id).items;return P.map(o=>o.to)};
function push(){if(pop){pop='';note='There is no Wi-Fi router here, so nothing is connected.';return}if(ask){const q=ask;ask=null;note='Done. ';q.f();return}
 if(!m){if(S.view!=4){note='On this screen VALUE has no job. Press MENU, or go to the AUDIO screen with the arrow buttons.';return}S.fe=1-S.fe;return}
 const {id}=top(),o=cur();if(!met(id,o)){note=whyNot(id,o);return}
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=ol(o)[e.i];if(o.do)return pick(id,o,v);if(id=='edid')return e.i==e.i0?0:question(`Change ${o.n} to ${v}`,()=>{val[key(id,o)]=v},110)}if(id=='mem'&&o.n=='RECALL SAFE'&&on_(id,o.n))m.push({id:'mem.r',cur:0});return}
 if(o.t=='enter')return void m.push({id:o.to,cur:0});if(o.t=='exec')return exec(id,o);if(o.t=='info'){note=/ADDRESS|MASK/.test(o.n)&&id=='lan'?'On the unit you change the numbers here. The manual shows only the value that is in it from the factory.':/\.i$/.test(id)?'On the unit this window reports the real connection. There is no network here.':'This line only shows something. The software version of a unit is not known here.';return}
 if(id=='mem'&&o.n=='RECALL SAFE'&&on_(id,o.n)){m.push({id:'mem.r',cur:0});return}
 const l=o.t=='opt'&&ol(o),i=l&&Math.max(0,l.indexOf(String(raw(id,o)??l[0])));ed=l?{i,i0:i}:{}}
function pick(id,o,v){val[key(id,o)]=v;const n=+(/\d+/.exec(v)||[0])[0];
 if(id=='mem'){if(o.n=='LOAD SETTING')return recall(n);if(o.n=='SAVE SETTING'){if(on_('sys','MEMORY PROTECT')){note='MEMORY PROTECT is on, so nothing can be saved.';return}return question('Save as preset '+n,()=>save(n),27)}return question('Delete preset '+n,()=>{delete saved[n];if(S.now==n)S.now=0;mems();note=`Preset ${n} is empty.`},109)}
 if(o.n=='DELETE STILL IMAGE')return question('Delete still picture '+n,()=>{S.still[n-1]=0;note=`Still picture ${n} is deleted.`},115);
 note=o.n=='INPUT STATUS'?'On the unit a window now shows the format that really comes in on this channel. The manual does not picture it.':id=='edid'?'On the unit the data of the connected screen is now copied. There is no screen here.':'There is no USB flash drive here, so there is no picture to load.'}
function exec(id,o){if(o.n=='FACTORY RESET')return question('Factory reset',()=>{for(const k in val)delete val[k];for(const k in saved)delete saved[k];Object.assign(S,X8.start());m=null;lock=0;anim=[];sync();note='Everything is back as it left the factory. Presets and still pictures are gone.'},28);
 if(o.n=='FORMAT')return question('Format the USB flash drive',()=>note='There is no USB flash drive here, so nothing happens.',28);if(o.n=='WPS'){pop='wps';return}
 if(o.n=='CAPTURE EXECUTE'){const r=+look('cap','CAPTURE SOURCE').slice(-1)-1,k=+look('cap','TARGET STILL NO').slice(-1);if(!can('cap',r)){note=mode()=='DUAL PGM-PST'?'The manual does not list capture for the DUAL PGM-PST mode.':`In the output mode ${mode()} no still can be taken from output ${r+1}.`;return}return question(`Keep output ${r+1} as still ${k}`,()=>{const s=S.si[X8.rs(S,(S.fz[r]||S.V)[r])-1];S.still[k-1]=s.t[0]=='S'?S.still[s.t.slice(-1)-1]:X8.rs(S,(S.fz[r]||S.V)[r]);note=`The picture is saved as still ${k}. Choose STILL${k} as INPUT SELECT of a channel to show it.`},112)}
 note={'AUTO SAMPLING':'On the unit the analog picture is now adjusted by itself.','ACCESS POINT':'On the unit a list of Wi-Fi routers now opens. There is no Wi-Fi here.','MONITOR STATUS':'On the unit a window now shows the state of the connected screens. The manual does not picture it.'}[o.n]||'There is no USB flash drive here, so there is nothing to load or save.'}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100,step=(o,v,d)=>{v=v??Math.max(o.min,Math.min(o.max,0));return o.hz?clamp(o,Number((v*2**(d/12)).toPrecision(3))):clamp(o,v+d*o.step)};
/* the audio channel behind a fader */
const chan=t=>(/^H/.test(t)?'ain.h':'ain.a')+t.slice(-1);
function fader(d,big){const lv=(id,n)=>{const o=it(id,n);val[key(id,o)]=step(o,raw(id,o),d*(big?10:1))};if(!S.fe){S.fs=Math.max(0,Math.min(8,S.fs+d));return}if(S.fs<8)lv(chan(look('actl','FADER '+(S.fs+1))),'INPUT LEVEL');else{const t=look('actl','OUTPUT FADER');for(const r of t=='ALL'?N(1,X):[t.slice(-1)])lv('aout.'+r,'OUTPUT LEVEL')}sync()}
function turn(d,big){if(ask||pop)return;if(!m){if(S.view==4)return fader(d,big);note='On this screen VALUE has no job. Press MENU, or go to the AUDIO screen with the arrow buttons.';return}
 const {id}=top(),n=page(id).items.length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}const o=cur();if(ed.i!=null){const l=ol(o);ed.i=Math.max(0,Math.min(l.length-1,ed.i+d*(big?5:1)));if(!o.do&&id!='edid'){const old=raw(id,o);val[key(id,o)]=l[ed.i];after(id,o,old)}return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync()}
function after(id,o,old){const v=raw(id,o);if(v==old)return;if(id=='mode'){anim=[];S.q=[0,0,0,0];S.wait=[0,0,0,0];S.ob=[0,0,0,0];S.fz=[0,0,0,0];sync();rows(v)}if(o.n=='OFF SWITCH MODE'){S.fz=[0,0,0,0]}if(o.n=='TRANS OPERATION')S.wait=[0,0,0,0];sync()}
/* the rows that a mode ties together take over row 1, Owner's Manual pages 22 and 23 */
function rows(v){const t=tied(0,v);if(/^4K/.test(v)){S.V=[1,2,3,4];S.A=[1,2,3,4]}else for(const r of t){S.V[r]=S.V[0];S.A[r]=S.A[0]}}
function cursor(d){if(ask||pop)return;if(!m){const v=S.view+d;if(v<0||v>4){note=d<0?'This is the first screen.':'This is the last screen.';return}S.view=v;S.fe=0;return}
 const l=sib(top().id),i=l?.indexOf(top().id);if(!l||i<0){note='There is no other channel to jump to on this page.';return}const t=l[i+d];if(!t){note='There is no further channel in this direction.';return}ed=null;m.at(-2).cur=i+d;top().id=t;note='The arrow buttons jump to the same page of another channel.'}
function back(){if(pop){pop='';return}if(ask){ask=null;note='Cancelled.';return}if(!m){if(S.fe)S.fe=0;return}if(ed){if(ed.i!=null&&cur().do)note='Cancelled.';ed=null;return}m.pop();if(!m.length)m=null}
function def(){if(!m||ask){note='This works on a setting in the menu.';return}const {id}=top(),o=cur();if(!met(id,o)||o.t!='opt'&&o.t!='range'||o.do){note='This line has no value to put back.';return}if(o.def==null){note='The manual does not print the default of this line.';return}const old=raw(id,o);delete val[key(id,o)];if(ed?.i!=null)ed.i=ol(o).indexOf(o.def);after(id,o,old);sync();note='Back to the default.'}

/* ---------- what the settings do ---------- */
const mems=()=>{S.saved=Object.keys(saved).map(Number)},FM={HDMI:'1080/59.94P','RGB/COMPONENT':'1024x 768/60',COMPOSITE:' 480/59.94i',YC:' 480/59.94i'};
const res=v=>{const q=/^(\d+)([ip])\s/.exec(v),h=hz50()?'50':'59.94';return q?` ${q[1]}/${h}${q[2]=='p'?'P':'i'}`:v.replace(/^720/,' 720').replace(/p$/,'P')};
function sync(){S.mode=mode();S.fc=['RED','GREEN','BLUE'].map(n=>look('off',n));S.dim=look('sys','DIMMER');S.bk=look('sys','LCD BACKLIGHT');S.dbl=+(look('panel','TRANS OPERATION')=='DOUBLE PRESS');
 S.si=N(1,8).map(i=>{const id='vin.'+i,t=look(id,'INPUT SELECT');return {t,n:i,f:FM[t]||'',h:+(t=='HDMI'&&look(id,'HDCP INPUT ENABLE')=='ENABLE'&&i!=2),fv:+(t[0]!='S'&&on_(id,'FLIP VERTICAL'))}});
 S.out=N(1,4).map(i=>{if(i>X)return {s:'HDMI',f:'',h:1,fl:0,pat:'',g:0};const id='vout.'+i,l=n=>look(id,n),s=l('OUTPUT SELECT'),t=l('TEST PATTERN'),z=S.V[i-1];return {s:s=='AUTO'?'HDMI':s,f:res(l('RESOLUTION')),h:+(l('HDCP OUTPUT ENABLE')=='ENABLE'),fl:+(l('FLIP HORIZONTAL')=='ON'),pat:t=='OFF'?'':t,g:+(l('GUIDE SW')!='OFF'&&can('guide',i-1)&&S.si[X8.rs(S,z)-1].t[0]!='S'),gc:{MAZENDA:'magenta'}[l('GUIDE COLOR')]||l('GUIDE COLOR').toLowerCase(),gs:l('GUIDE SIZE'),gw:Math.max(1.5,l('GUIDE WIDTH')*.75)}});
 S.win=N(1,4).map(i=>{const id='multi.'+i,P=PG[id].items,g=n=>P.some(o=>o.n==n)?look(id,n):null;return {ch:+(g('SOURCE CH')||'CH'+i).slice(2),z:g('SIZE'),h:g('POSITION H'),v:g('POSITION V'),hide:N(1,X).map(o=>+(g(`OUTPUT${o} SW`)=='OFF'))}});
 const t=look('actl','OUTPUT FADER');S.fd=[...N(1,8).map(i=>look(chan(look('actl','FADER '+i)),'INPUT LEVEL')),look('aout.'+(t=='ALL'?1:t.slice(-1)),'OUTPUT LEVEL')];S.ph=[1,2].map(i=>+on_('ain.a'+i,'PHANTOM POWER'));mems()}
/* ---------- switching ---------- */
var raf=0,anim=[];
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const time=()=>look('tr','TIME');
/* rows that a mode ties together (0 = output 1) */
function tied(r,v=mode()){const k=+(/^SPAN-(\d)/.exec(v)||[0,0])[1];if(r<k)return N(0,Math.min(k,X)-1);if(/^(ROT|4K)/.test(v))return N(0,X-1);return [r]}
const both=r=>{const l=tied(r);if(l.length==1&&can('link',r)){const k=+look('panel',`OUT${r+1} LINKED CH`).slice(-1)-1;if(k!=r)l.push(k)}return l};
/* change = [{r,v,a}]: put new channels on rows, with the mix or the fade of the mode */
function change(ch,k){ch=ch.filter(c=>c.v!=null&&c.v!=S.V[c.r]||c.a!=null&&c.a!=S.A[c.r]);if(!ch.length)return;const o=S.V.slice(),nv=S.V.slice();for(const c of ch){if(c.v!=null)nv[c.r]=c.v;if(c.a!=null)S.A[c.r]=c.a}S.V=nv;const d=time(),mul=+(/^MULTI-(\d)/.exec(mode())||[0,0])[1],hit=new Set(ch.filter(c=>c.v!=null).map(c=>c.r));if(mul&&[...hit].some(r=>r<mul))for(const r of N(0,Math.min(mul,X)-1))hit.add(r);if(mode()=='DISSOLVE-1'&&hit.has(0)&&X>3)hit.add(3);if(d<=0||!hit.size){sync();return}
 for(const r of hit)S.q[r]={k:+k,t:0,V:o};ease(d,q=>{for(const r of hit)if(S.q[r])S.q[r].t=q},()=>{for(const r of hit)S.q[r]=0;sync()})}
const mixes=r=>{const v=mode();return v=='DISSOLVE-1'&&r==0||v=='DUAL DISSOLVE'&&r<2};
const role=r=>X8.role(mode(),r),pst=r=>{const v=mode();return v=='DUAL PGM-PST'?r+1:+(/^(\d) x/.exec(v)||[0,1])[1]};
function cross(r,n){const v=mode();if(S.sm==3){const p=r*8+n;return recall(p)}
 if(typeof role(r)=='number'){note=`Row ${r+1} is the PGM row here. Choose the next channel in the PST row (${pst(r)+1}) and press the lit [OFF] button, which is TAKE. The manual does not say what a press in the PGM row does.`;return}
 if(v=='DISSOLVE-1'&&r==3){note='In this mode output 4 of the XS-84H gives the same picture and sound as output 1.';return}if(v=='DUAL DISSOLVE'&&r>1){note='The manual does not describe this row in the DUAL DISSOLVE mode.';return}if(S.q.some(Boolean)){note='A change is still running.';return}
 if(S.dbl&&S.wait.some(w=>w&&(w.v==n||w.a==n)&&S.wait[r]==w)){const ch=S.wait.map((w,i)=>w&&{r:i,v:w.v,a:w.a}).filter(Boolean);S.wait=[0,0,0,0];return change(ch,mixes(r))}
 const g=/^4K/.test(v)&&!(v=='4K-2'&&n>4),ch=both(r).map(i=>{const c=g?(n>4?5:1)+i:n;return {r:i,v:S.sm==2?null:c,a:S.sm==1?null:c}});
 if(role(r)=='g'){for(const c of ch){if(c.v!=null)S.V[c.r]=c.v;if(c.a!=null)S.A[c.r]=c.a}return sync()}
 if(S.dbl&&can('dbl',r)){for(const c of ch)S.wait[c.r]={v:c.v,a:c.a};note='The button flashes: this channel is on standby. Press a flashing button to switch everything that flashes.';return}change(ch,mixes(r))}
function take(r){const l=mode()=='DUAL PGM-PST'&&on_('panel','SYNC-TAKE DUAL-PGM')?[0,2]:[r];if(S.q.some(Boolean)){note='A change is still running.';return}const fl=on_('panel','PGM-PST FLIP'),ch=[];for(const i of l){const p=pst(i),v=S.V[i],a=S.A[i];ch.push({r:i,v:S.V[p],a:S.A[p]});if(fl)flips.push([p,v,a])}change(ch,1);const F=flips.splice(0);if(F.length){const f=()=>{for(const [p,v,a] of F){S.V[p]=v;S.A[p]=a}sync()};time()<=0?f():ease(time()+.01,()=>{},f)}}
var flips=[];
function off(r){if(typeof role(r)=='number')return take(r);const v=mode();
 if(look('off','OFF SWITCH MODE')=='OUTPUT FREEZE'){if(S.fz[r]){S.fz[r]=0;return}if(!can('cap',r)){note=v=='DUAL PGM-PST'?'The manual does not list freezing for the DUAL PGM-PST mode.':`In the output mode ${v} output ${r+1} cannot be frozen.`;return}S.fz[r]=S.V.slice();note=`Output ${r+1} is frozen. Press [OFF] again to let it go.`;return}
 if(S.ob[r])return;const f=S.off[r],to=f>=1?0:1;S.ob[r]=1;ease(time(),q=>S.off[r]=f+(to-f)*q,()=>{S.ob[r]=0;S.off[r]=to});if(time()>0)note=`Output ${r+1} fades ${to?'out':'in'}. ${on_('off','AUDIO FOLLOW')?'The sound fades with it.':'The sound stays.'}`}
/* presets, Owner's Manual page 27 and Reference Manual pages 9 to 15: these menus are not part of a preset */
const NOT=/^(rs|lan|wlan|usb|bez|cmd|sys|mem|cap)[.|]|^edid\|(EDID COPY|HDMI EDID COPY)/,CAT=k=>/^edid/.test(k)||/^vin/.test(k)?'VIDEO INPUT':/^vout.*RESOLUTION$/.test(k)?'OUT RESOLUTION':{vout:'VIDEO OUTPUT',tr:'TRANSITION',off:'OFF SWITCH',multi:'MULTI',ain:'AUDIO INPUT',aout:'AUDIO OUTPUT',actl:'AUDIO CONTROL',mode:'MODE'}[k.split(/[.|]/)[0]];
function save(n){saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>!NOT.test(k))),V:S.V,A:S.A});S.now=n;mems();note=`The present settings are saved as preset ${n}.`}
function recall(n){if(on_('sys','RECALL LOCK')){note='RECALL LOCK is on, so presets cannot be recalled.';return}if(!saved[n]){note=`Preset ${n} is empty here. Save something in it first: MENU, PRESET MEMORY, SAVE SETTING.`;return}const q=JSON.parse(saved[n]),safe=k=>{const c=k=='X'?'CROSSPOINT':CAT(k);return c&&on_('mem','RECALL SAFE')&&on_('mem.r',c)};
 anim=[];S.q=[0,0,0,0];S.wait=[0,0,0,0];S.ob=[0,0,0,0];for(const k in val)if(!NOT.test(k)&&!safe(k))delete val[k];for(const k in q.v)if(!safe(k))val[k]=q.v[k];if(!safe('X')){S.V=q.V;S.A=q.A}S.now=n;sync();note=`Preset ${n} is recalled.`+(on_('mem','RECALL SAFE')?' What is ON in RECALL SAFE stayed as it was.':'')}
const LK=[[/^(menu|exit)$/,'MENU+EXIT'],[/^(push|fast|turn|left|right|def)/,'CURSOR+VALUE'],[/^c\d\d$/,'CROSSPOINT'],[/^sw$/,'SWITCH MODE'],[/^o\d$/,'CROSS-OFF'],...N(1,X).map(r=>[RegExp(`^c${r}\\d$`),'CROSS-OUTPUT'+r])],locked=a=>lock&&LK.some(([r,n])=>r.test(a)&&on_('sys.k',n));
function act(a){note='';
 if(a=='main'){S.main=S.main===0?1:0;S.pw=0;m=ask=ed=null;pop='';note=S.main?'The main power is on. The power light is red: standby. Now press the power button on the front.':'The main power is off.';return post()}
 if(a=='power'){if(S.main===0){note='The POWER switch on the rear is off, so this button does nothing.';return post()}S.pw=1-S.pw;m=ask=ed=null;pop='';anim=[];S.q=[0,0,0,0];S.ob=[0,0,0,0];S.wait=[0,0,0,0];S.fe=0;if(!S.pw)note='Standby. The power light is red.';else{S.view=it('sys','TOP DISPLAY').o.indexOf(look('sys','TOP DISPLAY'));const u=look('sys','START UP');if(/^PRESET/.test(u)&&saved[u.slice(6)])recall(+u.slice(6))}sync();return post()}
 if(!S.pw){note='The unit is off. Press the power button to turn it on.';return post()}
 if(a=='lock'){lock=1-lock;note=lock?'KEY LOCKED!! '+(PG['sys.k'].items.some(o=>on_('sys.k',o.n))?'What is ON under SYSTEM, KEY LOCK MODE is locked.':'Nothing is ON under SYSTEM, KEY LOCK MODE, so everything still works.'):'KEY RELEASED!!';return post()}
 if(locked(a)){note='This control is locked. Hold EXIT and MENU for 3 seconds to release it.';return post()}
 const c=/^c(\d)(\d)$/.exec(a),o=/^o(\d)$/.exec(a);
 if(a=='menu'){pop='';if(m||ask){m=ask=ed=null}else{m=[{id:'main',cur:0}];S.fe=0}}else if(a=='exit')back();else if(a=='push')push();else if(a=='def')def();else if(a=='left')cursor(-1);else if(a=='right')cursor(1);else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if(a=='sw'){S.sm=(S.sm+1)%4;note=['Yellow: the buttons switch picture and sound together.','Green: the buttons switch only the picture.','Red: the buttons switch only the sound.','Blue: the buttons recall presets.'][S.sm]}
 else if(c&&+c[1]<=X)cross(+c[1]-1,+c[2]);else if(o&&+o[1]<=X)off(+o[1]-1);post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>id=='mem.r'?'mem':M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=null;note=pop='';const o=it(id,n),show=o=>{if(!o.when)return;const w=it(id,o.when[0]);show(w);if(!o.when[1].includes(String(raw(id,w)))){val[key(id,w)]=o.when[1][0];sync()}};show(o);
 const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));m=path.map((p,k)=>({id:p,cur:k<path.length-1?Math.max(0,page(p).items.findIndex(x=>x.to==path[k+1]||path[k+1]=='mem.r'&&x.n=='RECALL SAFE')):page(id).items.indexOf(o)}))}

/* ---------- drawing and messages ---------- */
const pic=id=>page(id).items.every(o=>o.t=='enter');
function screen(){if(pop)return {wps:1};if(m){const {id,cur:c}=top(),P=page(id),l=P.items;if(!pic(id)||ask)return {none:['Page not pictured','in the manual']};let w=top().w??0;if(c<w)w=c;if(c>w+6)w=c-6;top().w=w=Math.max(0,Math.min(w,Math.max(0,l.length-7)));return {list:{t:P.n,i:c+1,n:l.length,rows:l.slice(w,w+7).map((o,i)=>({i:w+i+1,n:o.n,s:+(w+i==c)}))}}}
 const v=S.view,b={top:v,md:S.mode},ic=n=>{const d=S.si[X8.rs(S,n)-1];return {t:d.t,f:d.f,h:d.h}};if((v==0||v==3)&&X<4)return {none:['Pictured only','for the XS-84H']};
 if(v==0)return {...b,c:N(1,X).map(o=>({i:S.V[o-1],...ic(S.V[o-1])}))};if(v<3)return {...b,c:N(v*4-3,v*4).map(n=>({n,...ic(n)}))};if(v==3)return {...b,c:S.out.slice(0,X).map(o=>({s:o.s,f:o.f,h:o.h}))};return {...b,v:S.fd[S.fs],s:S.fs,e:S.fe,fd:S.fd}}
function list(){const el=$('#list');let h='';
 if(m&&!pic(top().id)){const {id}=top(),i=top().cur;h=`<b>${esc(page(id).n)}</b><p>The manual lists these settings but shows no picture of the page, so this is a plain list, not the real layout.</p>${page(id).items.map((o,k)=>{const on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(o.n)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?sh(id,o,ol(o)[ed.i]):sh(id,o)||'')}</span></button>`}).join('')}`}
 else if(!m&&S.pw&&X<4&&(S.view==0||S.view==3))h=`<b>${S.view?'Outputs':'Inputs on the outputs'}</b><p>The manual pictures this screen only for the XS-84H. On the ${M.name} it shows this for ${X} outputs:</p>${N(1,X).map(o=>`<p>Output ${o}: ${S.view?esc(S.out[o-1].s+', '+S.out[o-1].f.trim()):'input '+S.V[o-1]}</p>`).join('')}`;
 el.hidden=!h;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const cx=$('#c').getContext('2d'),lx=$('#lc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${p>100?M.label(p):"Owner's Manual "+M.label(p)}</a>`).join(' ');
function why(){let h='';if(ask)h=`<b>${esc(ask.t)}?</b><p class="o">Push VALUE to do it, or press EXIT to cancel. The manual describes this question but does not show it.</p>${pg(ask.p)}`;else{if(note)h=`<p>${esc(note)}</p>`;
 if(pop)h+='<b>WPS</b><p>Press the WPS button on your Wi-Fi router, then push VALUE.</p>'+pg(118);
 else if(m){const {id}=top(),o=cur(),ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?(o.do||id=='edid'?'Turn VALUE to choose, then push it. ':'Turn VALUE to change it. '):''}${esc(ot)}</p>`:''}${!met(id,o)?`<p class="o">${esc(whyNot(id,o))}</p>`:''}${pg(o.p)}`}
 else if(!note)h=S.view==4&&S.pw?'<b>Audio faders</b><p>Turn VALUE to choose a fader (dotted frame), push it to adjust that fader (solid frame), push again to choose another. There is no sound here.</p>'+pg([25,26]):'<b>Practice panel</b><p>Row = output, column = input. Press a button to put that input on that output. The coloured tiles stand in for your pictures.</p>'+pg([19])}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;const MD=['yellow: picture and sound','green: picture only','red: sound only','blue: presets'];
function post(){S.mo=+!!m;S.lcd=S.pw?screen():null;const L=X8.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});for(let r=0;r<X;r++)for(let n=1;n<9;n++){const b=$(`[data-a=c${r+1}${n}]`),t=S.sm==3?r*8+n:'';if(b.textContent!=t)b.textContent=t}
 $('#ph').textContent=`Cross-point buttons, ${MD[S.sm]}. Output mode: ${S.mode}`;$('#mt').textContent=`Screens on the ${X} outputs`;$('#oh').textContent=N(0,X-1).some(r=>typeof role(r)=='number')?'OFF/TAKE':'OFF';
 X8.draw(cx,960,540,S);X8.lcd(lx,0,0,1024,512,S.lcd,S.pw,S.bk);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(X8.lights(S)).some(Array.isArray))post()},300);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;ask=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw){S.main=1;S.pw=1}go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
sync();post();document.fonts?.ready.then(post);window.__sim={S,act,go,post,val,saved,look,screen,get m(){return m},get note(){return note},get ask(){return ask},get lock(){return lock}};
}
