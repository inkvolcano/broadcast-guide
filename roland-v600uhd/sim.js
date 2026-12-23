/* V-600UHD practice panel: a working copy of the switching and of the whole menu. */
{
const S=V600.start(),M=V600MENU,PG=M.pages,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-600UHD_reference_eng07_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N8=[1,2,3,4,5,6,7,8];
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const row=(q,a)=>`<div class="row">${N8.map(n=>K((a||q)+n,n,q+n)).join('')}</div>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`;
$('#a').innerHTML=`<div class="mon"><p>External monitor on the MULTI-VIEW connector</p><canvas id="c" width="960" height="540" role="img" aria-label="Multi-view monitor"></canvas></div>
<div class="ctl">${K('menu','MENU')}${K('exit','EXIT')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it lies over the multi-view.</p><canvas id="mc" width="1054" height="1088" role="img" aria-label="Menu page"></canvas></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="xh"></h3>${row('x')}</div>
<div class="g"><h3>PGM</h3>${row('a')}<h3>PST</h3>${row('b')}</div>
<div class="two">${G('Change the picture',K('cut','CUT')+K('auto','AUTO'))}<label>Video fader: end to end<input type="range" id="f" min="0" max="1" step=".01" value="0"></label>
${G('WIPE PATTERN',K('w1','1')+K('w2','2')+K('w3','3')+K('w0','MIX'))}${G('MODE',K('maux','AUX/ COMPOSITION')+K('mdsk','DSK'))}
${G('COMPOSITION: PinP1, KEY1',K('c1','1')+K('c2','2')+K('ck','KEY ON'))}${G('DSK: PinP2, KEY2',K('d1','1')+K('d2','2')+K('dk','KEY ON'))}
${G('To the final output',K('comp','COMPOSITION')+K('dskb','DSK')+K('fade','OUTPUT FADE'))}${G('PinP / ROI SCALING',K('s1','PinP1')+K('s2','PinP2'))}
${G('POSITION stick',B('stick:-1:0','◀','Stick left')+B('stick:0:-1','▲','Stick up')+B('stick:0:1','▼','Stick down')+B('stick:1:0','▶','Stick right'))}${G('SIZE',B('size:-1','smaller')+B('size:1','larger'))}
${G('USER',K('u1','1')+K('u2','2'))}${G('Hold a button',B('hold:menu','hold MENU')+B('lock','EXIT + MENU 3 s'))}</div>
<div class="g"><h3>MEMORY</h3>${row('m')}<div class="two">${G('',K('bank','BANK')+K('store','STORE'))}</div></div>`;

/* ---------- menu ---------- */
const val={},key=(id,o)=>id+'|'+o.n;let m=null,ask=null,ed=null,te=null,note='',mh=0;          // m: [{id,cur}, ...]
const MAIN={id:'main',n:'Setup Menu',items:M.cats.map(c=>({n:PG[c].n,what:PG[c].what,p:33,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const raw=(id,o)=>val[key(id,o)]??(o.t=='text'?o.v:o.def??null),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v};
const top=()=>m.at(-1),met=(id,o)=>{if(o.n=='Manual Width'||o.n=='Manual Height')return true;if(id.startsWith('input.scaler')){const dci=/DCI|4096/.test(look('system.proc','Format'));if(o.n=='Adjust to FHD')return !dci;if(o.n=='Adjust to 2K')return dci}return !o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0])))};
const chSrc=c=>{const v=look('input.assign',`Ch.${c} Source`),s=/^Shared Ch\.(\d)/.exec(v);return s?+s[1]:c};
const real=c=>{const n=chSrc(c),o=chSrc(n);return o==n||chSrc(o)==n?o:o},srcOf=c=>{const n=real(c);return n==1?look('input.1','Source'):n==8?look('input.8','Source'):S.n0[n-1]};
S.n0=S.src.slice();const stills=Array(8).fill(0),stillNo=n=>+look('input.'+n,'Still Image Memory')||1;
/* pages of the screen that the manual pictures, then the other lines */
function plan(id){const P=page(id),f=V600PIC(id),used=new Set,g=n=>n=='Rate'?look('system','Frame Rate'):n=='Still'?stills[stillNo(7)-1]:look(id,n);
 const segs=(f?f(g):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {t:''};if(x[0]=='~')return {t:x.slice(1)};const i=x.indexOf('>'),t=i<0?x:x.slice(0,i),n=i<0?x.trim():x.slice(i+1);if(n[0]=='^')return {t,v:n.slice(1)};const o=P.items.find(y=>y.n==n);if(!o)throw Error('layout '+x);used.add(o);return met(id,o)?{t,o}:{t,v:'---'}})}));
 return {segs,rest:P.items.filter(o=>!used.has(o)&&met(id,o))}}
const rows=id=>{const q=plan(id);return [...q.segs.flatMap(s=>s.r.filter(r=>r.o).map(r=>r.o)),...q.rest]},cur=()=>rows(top().id)[top().cur];
const fps=()=>parseFloat(look('system','Frame Rate'));
const sh=(id,o)=>{if(o.t=='enter')return 'ENTER';if(o.t=='exec')return /^(Load|Save|Delete|Execute)$/.test(o.n)?o.n:'Execute';if(o.t=='info'){
  let q;if(q=/^signal\.(\d)/.exec(id)){const c=+q[1];return o.n=='Source'?(chSrc(c)==c?srcOf(c):'Shared Ch.'+chSrc(c)):''}
  if(id=='signal.out'){const k=/^(HDMI(\d)|SDI): (.*)/.exec(o.n);if(k)return k[2]?look('output.'+k[2],k[3]=='BUS'?'Signal Bus':k[3]):k[3]=='BUS'?sdi():look('output.sdi','Down Convert');return {Format:look('system.proc','Format'),'Frame Rate':look('system','Frame Rate'),HDCP:look('system','HDCP'),'Color Gamut':look('system.proc','Color Gamut'),'Dynamic Range':look('system.proc','Dynamic Range')}[o.n]}
  if(id=='output.sdi')return sdi();if(id=='remote.cam'&&o.n=='IP Address')return '192.168.2.10'+look(id,'Camera ID').slice(-1);return o.v}
 const v=raw(id,o);if(v==null)return '';if(o.n=='Still Image Memory')return (stills[v-1]?'*':'')+v;if(/Delay$/.test(o.n))return `${v}ms(${(v*fps()/2000).toFixed(1)}f)`;if(o.t=='text')return /^Label /.test(o.n)?`"${v.padEnd(8)}"`:v;return M.fmt(o,v)};
const sdi=()=>look('system','HDCP')=='On'||/x/.test(look('system.proc','Format'))?'Disabled':'PGM';
const wid=o=>o.n=='Still Image Memory'?2:o.t=='opt'?Math.max(...o.o.map(x=>x.length)):o.t=='range'?(/Delay$/.test(o.n)?12:o.inf?7:Math.max(M.fmt(o,o.min).length,M.fmt(o,o.max).length)):0;
const title=id=>{const q=/^input\.scaler(\d)/.exec(id);return q?`Scaler (Ch.${q[1]} - ${srcOf(+q[1])})`:page(id).n};
function open_(id,n){if(!m)m=[];m.push({id,cur:0});if(n)top().cur=Math.max(0,rows(id).findIndex(o=>o.n==n))}
const question=(t,f,p,ex)=>ask={t,y:0,f,p,ex};
function push(){if(ask){const q=ask;ask=null;if(q.y)q.f();else q.ex?.();return}if(!m)return;const id=top().id,o=cur();if(te)return tpush();
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=o.o[e.i],was=raw(id,o);if(id=='system'&&o.n=='HDCP'&&v=='On'&&was!='On'){put(id,'HDCP','On');sync();const back=()=>{put('system','HDCP','Off');sync()};question('Keep the HDCP on setting?',()=>{note='HDCP is on. SDI OUT now carries no picture.'},18,back);ask.t0=performance.now();return}val[key(id,o)]=v;after(id,o)}return}
 if(o.t=='enter')return open_(o.to);if(o.t=='exec')return run_(id,o);if(o.t=='info'){note=['usb.load','usb.save','usb.del'].includes(id)||o.n=='File Name'?'There is no USB flash drive here, so there are no files to choose.':/^(Fader|RGB IN1) Calib/.test(o.n)?'On the unit this opens a page of its own. The manual does not show it, so it is not rebuilt here.':/^(Login|Password|MAC)/.test(o.n)?'The manual does not show this page, so it is not rebuilt here.':'';return}
 if(o.t=='text'){const lb=/^Label/.test(o.n);te={o,id,s:lb?raw(id,o).padEnd(8):raw(id,o).replace(/\.\w+$/,'').padEnd(24),ext:lb?'':(raw(id,o).match(/\.\w+$/)||[''])[0],pos:0,ed:0};if(/^Label/.test(o.n))te.pos=Math.min(7,raw(id,o).length);return}
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0])))}:{}}
/* typing a name (page 11). Characters come in the order: space, capitals, small letters, numbers, symbols */
const ABC=' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.()#&+!',grp=[0,1,27,53,63];
function tpush(){const L=te.s.length;if(te.pos==L){te=null;return}if(te.pos>L){val[key(te.id,te.o)]=te.s.trimEnd()+te.ext;te=null;sync();return}te.ed=1-te.ed}
function tturn(d,big){const L=te.s.length;if(!te.ed){te.pos=big?(d>0?L+1:0):Math.max(0,Math.min(L+1,te.pos+d));return}const i=Math.max(0,ABC.indexOf(te.s[te.pos])),g=grp.findLastIndex(x=>x<=i),j=big?grp[(g+d+5)%5]:(i+d+ABC.length)%ABC.length;te.s=te.s.slice(0,te.pos)+ABC[j]+te.s.slice(te.pos+1)}
function run_(id,o){const go=()=>{if(o.n=='Factory Reset'){for(const k in val)delete val[k];for(const k in saved)delete saved[k];stills.fill(0);Object.assign(S,V600.start(),{n0:S.n0});m=null;$('#f').value=0;rest=0;lk=0;sync();note='Everything is back to the factory settings.';return}
  if(id=='still.cap'){stills[(+look(id,o.n=='Execute'?'Still Image Memory':'')||1)-1]=1;sync();note='The still is taken. It is lost when the power goes off, unless you save it on a USB flash drive.';return}
  if(id=='still.del'){stills[(+look(id,'Still Image Memory')||1)-1]=0;sync();note='The still is deleted.';return}
  if(/scaler/.test(id)){if(o.n=='Reset')for(const n of ['Zoom','Center Position H','Center Position V','Manual Width','Manual Height'])delete val[key(id,it(id,n))];else note='The unit now scales the picture to that size. It is not shown here.';sync();return}
  note=/^(usb|still)/.test(id)?'There is no USB flash drive here, so nothing happens.':`${o.n}: done on the unit. Nothing changes here.`};
 if(o.n=='Factory Reset'||/^(usb|still)/.test(id))question('Are you sure?',go,{system:32,usb:31}[id]||(id[0]=='u'?30:21));else go()}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
function turn(d,big){if(ask){ask.y=d>0?1:0;return}if(!m)return;if(te)return tturn(d,big);const id=top().id;if(!ed){if(mh){top().cur=d>0?rows(id).length-1:0;note='MENU + VALUE jumps with the cursor.';return}top().cur=Math.max(0,Math.min(rows(id).length-1,top().cur+d));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=clamp(o,raw(id,o)+d*o.step*(big?10:1));sync()}
function after(id,o){if(id=='system.lock'&&o.n=='All')for(const x of PG[id].items)val[key(id,x)]=look(id,'All');sync();top().cur=Math.max(0,rows(id).indexOf(o))}
function back(){if(ask){const q=ask;ask=null;q.ex?.();return}if(te){if(te.ed)te.s=te.s.slice(0,te.pos)+te.s.slice(te.pos+1)+' ';else te=null;return}if(!m)return;if(ed){ed=null;return}m.pop();if(!m.length)m=null}
function reset(){if(!m||te||ask)return;const id=top().id,o=cur();if(o.def==null)return;delete val[key(id,o)];if(ed?.i!=null)ed.i=o.o.indexOf(o.def);sync();note='A long press puts the default back.'}

/* ---------- what the menu settings do to the picture ---------- */
const IDS=['comp','dsk'],TY=(v)=>({pip:+(/PinP\d-(\d)/.exec(v)||[0,0])[1],key:+/Key|^DSK$/.test(v)}),setTy=(i,p,k)=>{const n=i+1;put(IDS[i],'Type',p&&k?`PinP${n}-${p}+Key${n}`:p?`PinP${n}-${p}`:k?(i?'DSK':'Key1'):'None');sync()};
function sync(){N8.forEach(n=>{const v=look('system.xpt','XPT'+n),q=/^Ch\.(\d)/.exec(v);S.ch[n-1]=q?+q[1]:v=='None'?null:0;S.src[n-1]=srcOf(n);const r=real(n);S.valid[n-1]=r==7?stills[stillNo(7)-1]:r==8&&look('input.8','Source')=='STILL2'?stills[stillNo(8)-1]:1;S.names[n+1]=look('system.mv','Label XPT'+n)});
 S.names[0]=look('system.mv','Label PGM');S.names[1]=look('system.mv','Label PVW');S.l.forEach((l,i)=>{const id=IDS[i];l.src=+look(id,'Source Channel').slice(3);Object.assign(l,TY(look(id,'Type')));if(!i&&S.useaux)l.pip=l.key=0;l.pgm=+(look(id,'Status PGM')=='On');l.pvw=+(look(id,'Status PVW')=='On');const w=x=>look(`${id}.pos${l.pip||1}`,x);l.h=w('Window: Position H');l.v=w('Window: Position V');l.s=w('Window: Size');l.z=w('View: Size');l.vh=w('View: Position H');l.vv=w('View: Position V');l.b=w('Window: Type')=='Border'?w('Border: Width'):0});
 S.useaux=+(look('system','Aux/Composition')=='Aux');if(S.useaux)S.l[0].pip=S.l[0].key=S.l[0].pgm=0;S.pat=look('trans','Pattern');S.wp.k=S.pat=='Mix'?'':look('trans.w'+S.pat[4],'Pattern');S.fc=['Red','Green','Blue'].map(c=>look('system.fade','Color: '+c));S.hdcp=+(look('system','HDCP')=='On');
 S.lab=+(look('system.mv','Label')=='On');S.lup=+(look('system.mv','Label Position')=='Upper');S.big=+(look('system.mv','Label Font')=='Large');S.sb=+(look('system.mv','Status Bar')=='On');S.sup=+(look('system.mv','Status Bar Position')=='Upper');S.lay=look('system.mv','Layout PGM');S.rate=look('system','Frame Rate').replace('Hz','');S.fmt=look('system.proc','Format');S.led=[1,2].map(i=>look('user',`USER${i}: LED Color`))}

/* ---------- switching ---------- */
let rest=0,raf=0,anim=[],lk=0;
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const step=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)}
function take(cut){if(S.busy||S.t>0)return;const fin=()=>{S.busy=0;[S.A,S.B]=[S.B,S.A];S.t=0};if(cut)return fin();S.busy=1;ease(look('trans','Time'),q=>S.t=Math.min(.999,Math.max(.001,q)),fin)}
function fader(v){S.f=v;if(S.busy)return;const p=Math.abs(v-rest);S.t=p;if(p>=1){[S.A,S.B]=[S.B,S.A];S.t=0;rest=v}}
/* memories (page 29): the Output, USER, Still Image/Capture, USB Memory, Memory, Remote Control and System menus are not saved */
const saved={},COMMON=/^(output|user|still|usb|mem|remote|system)\b/,grpOf=k=>/^input/.test(k)?'Video Input':/^trans/.test(k)?'Transition':/^comp/.test(k)?'Composition':/^dsk/.test(k)?'DSK':/^audio\.(out|src)/.test(k)?'Audio Output':'Audio Input';
function mem(n){const k=S.bank+'-'+n;if(S.bk){S.bank=n;S.bk=0;S.wait=1;note=`Bank ${n}.`;return}
 if(S.st){if(look('mem','Protect')=='On'){note='Protect is on in the Memory menu, so nothing is saved.';return}saved[k]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([x])=>!COMMON.test(x))),A:S.A,B:S.B});S.saved=Object.keys(saved);S.mem=k;S.st=0;S.wait=0;note=`The present settings are saved in memory ${k}.`;return}
 if(!saved[k]){note=`Memory ${k} is empty here. Press STORE first to save something in it.`;return}
 const q=JSON.parse(saved[k]),safe=x=>look('mem.safe','Recall Safe')=='Enabled'&&look('mem.safe',x)=='On';for(const x in val)if(!COMMON.test(x)&&!safe(grpOf(x)))delete val[x];for(const x in q.v)if(!safe(grpOf(x)))val[x]=q.v[x];if(!safe('Cross-point')){S.A=q.A;S.B=q.B}S.mem=k;S.wait=0;sync();note=`Memory ${k} is recalled.`}
const NOPIC='The manual does not say which way the picture moves, so the direction here is not confirmed.';
function stick(h,v,z){const s=S.sel;if(s=='cam'){note='On the unit this now moves the camera: pan and tilt with the stick, zoom or focus with SIZE.';return}
 const add=(id,n,d)=>{const o=it(id,n);val[key(id,o)]=clamp(o,raw(id,o)+d)};
 if(s=='roi'){const c=S.ch[S.B-1];if(!c){note='No channel on this PST button.';return}const id='input.scaler'+c;if(z)add(id,'Zoom',z*10);else{add(id,'Center Position H',h*40);add(id,'Center Position V',v*40)}sync();note=`ROI: channel ${c}, the PST picture. Zoom ${look(id,'Zoom')}%, position ${look(id,'Center Position H')}, ${look(id,'Center Position V')}. The numbered tiles here do not zoom. ${NOPIC}`;return}
 const i=s[1]-1,l=S.l[i],id=`${IDS[i]}.pos${l.pip||1}`;if(s[2]=='w'&&l.pgm&&l.pip){note='The inset is on the final output, so it cannot be moved now (page 16).';return}
 if(s[2]=='w'){if(z)add(id,'Window: Size',z*2);else{add(id,'Window: Position H',h*40);add(id,'Window: Position V',v*40)}}else if(z)add(id,'View: Size',z*10);else{add(id,'View: Position H',h*80);add(id,'View: Position V',v*80)}
 sync();note=(s[2]=='w'?`Inset ${l.pip||1} of PinP${i+1}: size ${look(id,'Window: Size')}%, position ${look(id,'Window: Position H')}, ${look(id,'Window: Position V')}.`:`Video in inset ${l.pip||1} of PinP${i+1}: zoom ${look(id,'View: Size')}%, position ${look(id,'View: Position H')}, ${look(id,'View: Position V')}. ${NOPIC}`)+(l.pip?'':` Turn PinP${i+1} on to see it.`)}
function user(i){const j=look('user',`USER${i}: Assign`),t=()=>S.usr[i-1]=1-S.usr[i-1];let q;if(j=='None'){note=`USER ${i} has no job yet. Give it one in the USER menu.`;return}
 if(j=='Status Bar SW'){const o=look('system.mv','Status Bar')=='On'?'Off':'On';put('system.mv','Status Bar',o);S.usr[i-1]=+(o=='On')}else if(q=/^STILL(\d) Image/.exec(j)){const id=q[1]==1?'input.7':'input.8';put(id,'Still Image Memory',String(stillNo(q[1]==1?7:8)%8+1));note=`STILL${q[1]} now uses still memory ${look(id,'Still Image Memory')}.`}
 else if(q=/^HDMI OUT(\d)/.exec(j)){const id='output.'+q[1],v=look(id,'Signal Bus')=='PGM'?'AUX':'PGM';put(id,'Signal Bus',v);S.usr[i-1]=+(v=='PGM');note=`HDMI OUT ${q[1]} now carries ${v}. The button is lit with PGM. On the unit a longer press switches only while you hold it.`}
 else if(j=='Output Capture')note='On the unit this takes a still from the output.';else{t();const on=S.usr[i-1];if(j=='Mute Group')for(const x of PG['user.'+i].items)if(look('user.'+i,x.n)=='On')put('audio.'+(PG['user.'+i].items.indexOf(x)+1),'Mute',on?'On':'Off');note=`${j}: ${on?'on':'off'}.`}sync()}
/* MENU held together with another button (page 65) */
const JUMP={u1:['user','USER1: Assign'],u2:['user','USER2: Assign'],c1:['comp.pos1'],c2:['comp.pos2'],ck:['comp.key'],d1:['dsk.pos1'],d2:['dsk.pos2'],dk:['dsk.key'],fade:['system.fade'],maux:['system','Aux/Composition'],w1:['trans.w1'],w2:['trans.w2'],w3:['trans.w3'],w0:['trans','Mix'],comp:['comp'],dskb:['dsk']};
function combo(a){mh=0;const q=/^b(\d)$/.exec(a);if(m){const cat=(m[1]||m[0]).id.split('.')[0],go2=(id,n)=>{m=null;ed=te=ask=null;open_('main');open_(id.split('.')[0]);if(id.includes('.'))open_(id,n);else if(n)top().cur=rows(id).findIndex(o=>o.n==n)};if(q){go2(cat=='signal'?'signal.'+q[1]:cat=='input'?'input.'+q[1]:cat=='audio'&&q[1]<8?'audio.'+q[1]:'input.scaler'+q[1]);return 1}if(JUMP[a]){go2(...JUMP[a]);return 1}}
 else if(q){const c=S.ch[q[1]-1];if(!c){note='No channel on this button.';return 1}const o=it('input.assign',`Ch.${c} Source`),v=raw('input.assign',o);put('input.assign',o.n,o.o[(o.o.indexOf(v)+1)%o.o.length]);sync();note=`Channel ${c} now uses ${look('input.assign',o.n)}.`;return 1}}
const LK=[[/^a(\d)/,q=>'PGM Switch '+q[1]],[/^b(\d)/,q=>'PST Switch '+q[1]],[/^cut$/,()=>'CUT Switch'],[/^auto$/,()=>'AUTO Switch'],[/^comp$/,()=>'COMPOSITION Switch'],[/^dskb$/,()=>'DSK Switch'],[/^fade$/,()=>'OUTPUT FADE Switch'],[/^menu$|^hold:menu/,()=>'MENU Switch'],[/^fader/,()=>'Video Fader'],[/maux$|mdsk$/,()=>'MODE Block'],[/^x(\d)/,q=>S.mode=='id'?'Camera ID Switch':S.mode=='pre'?'Camera Preset Switch':S.mode=='dsk'?'DSK source':S.useaux?'AUX Switch '+q[1]:'COMPOSITION source'],[/^w\d/,()=>'WIPE PATTERN Block'],[/^(s\d|stick|size)/,()=>'PinP/ROI SCALING Block'],[/^c[12k]$/,()=>'COMPOSITION Block'],[/^d[12k]$/,()=>'DSK Block'],[/^(m\d|bank|store)/,()=>'MEMORY Block'],[/^u(\d)/,q=>`USER${q[1]} Switch`]];
const locked=a=>{if(!lk)return false;for(const [r,f] of LK){const q=r.exec(a);if(q)return look('system.lock',f(q))=='On'}return false};
function act(a){note='';if(a=='power'){S.pw=1-S.pw;m=ask=ed=te=null;S.t=S.busy=0;anim=[];if(!S.pw){stills.fill(0);sync();note='The power is off.'}return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(locked(a)){note='This control is locked. Hold EXIT and MENU for 3 seconds to unlock the panel.';return post()}
 if(mh&&a!='hold:menu'&&!/^turn|^push/.test(a)&&combo(a))return post();const wasMh=mh;if(!/^turn/.test(a))mh=0;
 const q=a.match(/^([abxmw])(\d)$/),l=/^([cd])([12k])$/.exec(a);
 if(q){const n=+q[2],r=q[1];if(r=='w'){put('trans','Pattern',n?'Wipe'+n:'Mix');sync()}else if(r=='m')mem(n);else if(r=='a'||r=='b'){if(S.ch[n-1]==null)note='This button is turned off (None) in Cross-point Assign.';else if(!S.busy&&!S.t)S[r.toUpperCase()]=n}
  else if(S.mode=='id')note=n<7?`Camera ${n} is chosen. There is no camera here.`:'There are only six cameras.';else if(S.mode=='pre')note=`On the unit this recalls camera preset ${n}.`;else if(S.mode=='dsk'){put('dsk','Source Channel','XPT'+n);sync()}else if(S.useaux)S.aux=n;else{put('comp','Source Channel','XPT'+n);sync()}}
 else if(l){const i=l[1]=='c'?0:1,L=S.l[i];if(!i&&S.useaux)note='COMPOSITION cannot be used while Aux/Composition is set to Aux in the System menu.';else if(l[2]=='k')setTy(i,L.pip,1-L.key);else setTy(i,L.pip==+l[2]?0:+l[2],L.key)}
 else if(a=='comp'||a=='dskb'){const i=a=='comp'?0:1;if(!i&&S.useaux)note='COMPOSITION cannot be used while Aux/Composition is set to Aux in the System menu.';else{put(IDS[i],'Status PGM',S.l[i].pgm?'Off':'On');sync();if(S.l[i].pgm&&!S.l[i].pip&&!S.l[i].key)note=`This layer is on the output, but it is empty. Turn on PinP${i+1} or KEY${i+1}.`}}
 else if(a=='cut'||a=='auto')take(a=='cut');
 else if(a=='maux'||a=='mdsk')S.mode=a=='maux'?'comp':'dsk';else if(a=='hold:maux'){S.mode='id';note='Camera ID: the buttons 1 to 6 above PGM now choose a camera.'}else if(a=='hold:mdsk'){S.mode='pre';note='Camera preset: the buttons 1 to 8 above PGM now recall a preset.'}
 else if(a=='s1'||a=='s2'){const p='p'+a[1],c=[p+'w',p+'v','roi','cam'],i=c.indexOf(S.sel);S.sel=c[(i+1)%4];note={w:`Green: the stick and SIZE now move and size inset window PinP${a[1]}.`,v:`Red: they now move and zoom the video inside inset PinP${a[1]}.`,i:'Magenta: they now choose the part (ROI) of the PST picture.',m:'Light blue: they now operate the camera.'}[S.sel.at(-1)]}
 else if(a.startsWith('stick:')){const [,h,v]=a.split(':');stick(+h,+v,0)}else if(a.startsWith('size:'))stick(0,0,+a.slice(5));
 else if(a.startsWith('set:')){const [,id,n,d]=/^set:([^/]+)\/(.+):(-?[\d.]+)$/.exec(a),o=it(id,n);val[key(id,o)]=clamp(o,raw(id,o)+ +d);sync();note=`${title(id)}, ${n}: ${M.fmt(o,raw(id,o))}.${/^(comp|dsk)\.key/.test(id)?' Keying itself is not shown here.':''}`}
 else if(a=='bank'){S.bk=1-S.bk;if(S.bk)note='Now press MEMORY 1 to 8 to choose a bank.'}else if(a=='store'){S.st=1-S.st;if(S.st)note='Now press the MEMORY button where you want to save.'}
 else if(a=='u1'||a=='u2')user(+a[1]);
 else if(a=='lock'){lk=1-lk;note=lk?'PANEL LOCKED':'LOCK RELEASED';if(lk&&!PG['system.lock'].items.some(o=>raw('system.lock',o)=='On'))note+='. Nothing is chosen in System, Panel Lock, so nothing is locked yet.'}
 else if(a=='hold:menu'){mh=1-wasMh;if(mh)note=m?'MENU is held. Press a button to jump to its menu, for example PinP1 1 or a PST button.':'MENU is held. Press a PST button to give its channel the next source.'}
 else if(a=='fade'){const fz=look('system.fade','Mode')=='Output Freeze';if(fz){S.frz=1-S.frz;S.fz=1;note=S.frz?'The output is frozen. The button is lit on the unit.':'The output moves again.'}else if(!S.fade||S.fade==1){const to=S.fade?0:1;S.fz=0;ease(look('system.fade','Time'),x=>S.fade=to?x:1-x,()=>S.fade=to);note='The button blinks during the fade and stays lit when the output is faded out. The manual does not give the colour, so it stays grey here.'}}
 else if(a=='menu'){if(m){m=ed=te=ask=null}else{m=null;open_('main')}}else if(a=='exit')back();else if(a=='hold:push')reset();else if(a=='push'){if(wasMh&&te?.ed){te.s=(te.s.slice(0,te.pos)+' '+te.s.slice(te.pos)).slice(0,te.s.length)}else push()}
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);else if(a.startsWith('fader:')){$('#f').value=a.slice(6);fader(+a.slice(6))}
 post()}
/* open a line from the list beside the panel: "page/line" */
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=te=null;const show=o=>{if(!o.when)return;const w=it(id,o.when[0]);show(w);if(!o.when[1].includes(String(raw(id,w)))){val[key(id,w)]=o.when[1][0];sync()}},o=it(id,n);show(o);
 if(!met(id,o))put('system.proc','Format','2160p(DCI)');m=[{id:'main',cur:0}];const path=id.split('.').map((_,k,a)=>a.slice(0,k+1).join('.'));if(/^input\.scaler/.test(id))path.splice(1,0,'input.assign');let last='main';for(const p of path){const k=rows(last).findIndex(x=>x.to==p);if(k<0)throw Error('path '+p);top().cur=k;m.push({id:p,cur:0});last=p}top().cur=Math.max(0,rows(id).indexOf(o))}

/* ---------- drawing and messages ---------- */
function menu(){if(!m)return null;const id=top().id,o=cur(),pl=plan(id),si=pl.segs.findIndex(q=>q.r.some(x=>x.o==o));if(si<0)return null;const q=pl.segs[si],tot=pl.segs.length,ev=ed?.i!=null?o.o[ed.i]:null;
 const M1={title:title(id),page:`${si+1}/${id=='system.mv'?2:tot}`,mem:id=='main'&&S.mem?'MEMORY '+S.mem:'',p:q.p,cut:q.cut,rows:q.r.map(x=>x.o?{t:x.t,v:id=='main'||x.o!=o||ev==null?sh(id,x.o):o.n=='Still Image Memory'?(stills[ev-1]?'*':'')+ev:ev,w:x.o==o&&ed?wid(o):0,cur:x.o==o,ed:x.o==o&&!!ed}:{t:x.t,v:x.v})};
 if(te){const lb=/^Label/.test(te.o.n);M1.box={row:lb?3:q.r.findIndex(x=>x.o==o)+2,label:lb?te.o.n.slice(6)+' Label':'',s:te.s,ext:te.ext,pos:te.pos,ed:te.ed};if(!lb)M1.rows=M1.rows.slice(0,q.r.findIndex(x=>x.o==o)+1)}return M1}
function list(pic){const el=$('#list');if(!m){el.hidden=true;return}const id=top().id,pl=plan(id),r=rows(id),i=top().cur,from=r.length-pl.rest.length;if(!pl.rest.length){el.hidden=true;return}el.hidden=false;
 const h=`<b>${esc(title(id))}${from?', other lines':''}</b><p>${from?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${pl.rest.map((o,j)=>{const k=from+j,on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(o.n)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?o.o[ed.i]:sh(id,o)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160);else el.scrollTop=0}}
const cx=$('#c').getContext('2d'),mx=$('#mc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h='';if(ask)h=`<b>${esc(ask.t)}</b><p>${ask.y?'NO &nbsp; <b style="display:inline">[YES]</b>':'<b style="display:inline">[NO]</b> &nbsp; YES'}</p><p class="o">Turn VALUE to choose, push to confirm.${ask.t0?' Without an answer within 10 seconds it goes back to Off.':''}</p>${pg(ask.p)}`;else{if(note)h=`<p>${esc(note)}</p>`;
 if(te)h+=`<b>${esc(te.o.n)}</b><p class="o">${te.ed?'Turn VALUE to change the character, push to confirm. EXIT deletes it.':'Turn VALUE to move, push to change a character. Go to OK to finish.'}</p>${pg(11)}`;else if(m){const o=cur();h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${M.opts(o)?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(M.opts(o))}</p>`:''}${pg(o.p)}`}
 else if(!note)h=`<b>Practice panel</b><p>Press MENU, or switch sources with the PGM and PST rows, CUT, AUTO and the fader. The coloured tiles stand in for your cameras.</p>${pg([9,10])}`}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){S.mo=+!!m;const L=V600.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#xh').textContent='Row above PGM, now: '+{id:'camera ID',pre:'camera preset',dsk:'source of DSK',comp:S.useaux?'source of AUX':'source of COMPOSITION'}[S.mode];$('#f').value=S.f;document.querySelector('[data-a="hold:menu"]').style.outline=mh?'3px solid #ffd52b':'';
 V600.draw(cx,960,540,S);const p=menu();$('#mw').hidden=!p;if(p)V600.menu(mx,p);list(p);why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(ask?.t0&&performance.now()-ask.t0>1e4){const q=ask;ask=null;q.ex();note='No answer within 10 seconds, so HDCP is off again.';post()}else if(Object.values(V600.lights(S)).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;te=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for VALUE and the two MODE buttons */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|maux|mdsk)$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#f').oninput=e=>{if(!S.pw||locked('fader')){e.target.value=S.f;note='The fader is locked or the power is off.';return post()}note='';fader(+e.target.value);post()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('600 58px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,val,menu,get te(){return te}};
}
