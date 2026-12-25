/* Practice panel of the Roland P-10. Everything follows the Owner's Manual; what the manual does not say is told under the display. */
{
const $=s=>document.querySelector(s),M=P10M,B=(a,t,c='b',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`,clone=o=>JSON.parse(JSON.stringify(o)),FPS=30;
const FAC={},parF=t=>Object.fromEntries(M.of(t).filter(o=>o.o.length).map(o=>[o.id,o.d]));for(const o of M.items)if(!['mov','sti'].includes(o.tab)&&o.o.length)FAC[o.id]=o.d;
/* files and pads of the pictures in the manual */
const F0=[['P10_0001.AVI',328],['P10_0014.AVI',90,'1MB'],['P10_0016.JPG'],['P10_0017.JPG'],['P10_0018.JPG'],['P10_0019.JPG'],['P10_0023.JPG',0,'1MB'],['P10_0036.JPG',0,'1MB'],['P10_0039.AVI',293,'22MB']].map(([n,fr,mb],ix)=>({n,fr:fr||0,mb:mb||'',ix}));
const mk=(f,stills)=>stills?{t:'s',f:stills,par:parF('sti'),mo:[null,null,null,null,null]}:{t:'m',f:[f],par:parF('mov'),a:0,z:file(f)?.fr-0||0};
const S={on:1,ext:0,src:1,lock:0,hold:'',b:'A',num:{A:1,B:1,C:1,D:1,E:1,F:1},pad:0,k:{spd:0,col:0,fade:0,vol:.5},v:{...FAC},files:clone(F0),pads:{},fold:['001EDROL','002EDROL','003EDROL'],sys:null,pro:{},lcd:.5,st:[],play:null,rep:0,ra:0,rb:0,rev:0,str:0,cap:null,wait:'',snap:null,foc:'mov/mode',note:'',np:0};
function file(n){return S?.files.find(f=>f.n==n)}
S.pads={'A1-1':mk('P10_0001.AVI'),'B1-6':mk('P10_0014.AVI'),'B1-7':mk(0,['P10_0019.JPG','P10_0016.JPG','P10_0017.JPG','P10_0018.JPG']),'B1-10':mk(0,['P10_0036.JPG'])};
const key=(p=S.pad)=>S.b+S.num[S.b]+'-'+p,P=()=>S.pad&&S.pads[S.sel],tc=f=>{const q=n=>String(n).padStart(2,'0');return `${q(Math.floor(f/1800))}m${q(Math.floor(f/30)%60)}s${q(f%30)}f`};
const top=()=>S.st[S.st.length-1],push=o=>S.st.push(o),pop=()=>S.st.pop(),ask=(q,f,x={})=>push({t:'dlg',q,i:0,f,...x}),msg=(...q)=>push({t:'msg',q});
const inPP=()=>S.st[0]?.t=='pp',tabOf=()=>P()?.t=='m'?'mov':'sti';
$('#a').innerHTML=`<div class="unit"><div class="sc"><canvas id="cv" width="640" height="480" role="img" aria-label="Display of the P-10"></canvas><p id="note" aria-live="polite"></p></div><div id="ctl"></div></div><div id="why"></div><h3>For practice</h3><div class="pr" id="pr"></div>`;
const cv=$('#cv'),g=cv.getContext('2d');
/* ---------- playing ---------- */
const par=(n,p=P())=>p?.par[(p.t=='m'?'mov/':'sti/')+n];
function start(){const p=P();S.rep=0;S.ext=0;if(!p){S.play=null;S.rev=S.str=0;return}
 const same=S.play?.k==S.sel;S.rev=p.t=='m'?par('rev')=='ON':par('eff')=='Slide Show';S.str=p.t=='m'?par('str')=='ON':par('eff')=='Strobe';
 if(p.t=='s'){S.play={k:S.sel,n:same?(S.play.n+1)%p.f.length:0,c:0};return}
 const m=par('mode');if(same&&m[0]=='G'){S.play.stop=0;S.play.off=0;S.play.gate=60}else S.play={k:S.sel,f:S.rev?p.z:p.a,d:1,c:0,gate:m[0]=='G'?60:0};
 if(m[0]=='G')S.note='You hold the pad. Here that lasts two seconds, then you let go.'}
const speed=()=>{const k=S.k.spd;if(S.v['vid/spd']=='Scratch')return k;return k<=-.98?0:k<0?1+k*.75:1+k*3};
function tick(){const p=P(),y=S.play;if(S.cap?.rec){S.cap.n+=3;return 1}if(!p||!y||S.ext||S.st.length||!S.on)return 0;y.c++;
 if(p.t=='s'){const w=S.rev?20:S.str?Math.round((parseFloat(par('stt'))||1)*10):0;if(w&&y.c%w==0){y.n=(y.n+1)%p.f.length}return !!w}
 if(y.stop)return 0;const m=par('mode'),A=S.rep==2?Math.min(S.ra,S.rb):p.a,Z=S.rep==2?Math.max(S.ra,S.rb):p.z,dir=(S.rev&&S.v['vid/spd']!='Scratch'?-1:1)*y.d;y.f+=3*speed()*dir;
 if(y.gate&&(y.gate-=3)<=0){y.gate=0;y.stop=1;if(m=='Gate 2')y.off=1;S.note=m=='Gate 1'?'You let go: the movie pauses and the frame stays. Press the pad again to go on.':'You let go: the movie pauses and the screen is blank. Press the pad again to go on.';return 1}
 if(y.f>Z||y.f<A){if(S.rep!=2&&m=='Alternate Loop'){y.d=-y.d;y.f=Math.max(A,Math.min(Z,y.f))}else if(S.rep!=2&&m[0]=='O'){y.f=y.f>Z?Z:A;y.stop=1;if(m=='One Shot 2')y.off=1}else y.f=y.f>Z?A:Z}return 1}
/* ---------- what the display shows ---------- */
const FC={Black:'#000',White:'#fff',Red:'#e02020',Blue:'#2040e0',Green:'#20b040',Yellow:'#f0e020'};
function val(o){const p=P();if(o.id=='mov/file')return p.f[0];if(o.id=='mov/start')return tc(p.a);if(o.id=='mov/end')return tc(p.z);if(o.k=='ro')return o.d;if(o.tab=='mov'||o.tab=='sti')return p.par[o.id]??'';return S.v[o.id]??''}
const rowsPP=()=>M.of(tabOf()),vf=(l,i,n=7)=>Math.max(0,Math.min(i-n+1>0?i-n+1:0,l-n));
function base(){if(S.ext)return S.src?{t:'img',ix:4,mv:1,s:S.t/30,cap:'picture of the external device'}:{t:'img',off:1};const p=P(),y=S.play;if(!p||!y||y.off)return {t:'img',off:1};const D={t:'img',ty:S.v['vid/col'],k:S.k.col,mv:p.t=='m'},sl=p.t=='s'&&S.rev;
 const f=file(p.f[p.t=='m'?0:y.n]);D.ix=f?.ix||0;D.n=y.n;D.s=(y.f||0)/30;if(p.t=='m'&&S.str){const w=(parseFloat(par('stt'))||1);D.s=Math.floor(D.s/w)*w}D.cap=p.t=='m'?`${p.f[0]}   ${tc(Math.round(Math.max(0,y.f)))}`:`${p.f[y.n]}   ${y.n+1}/${p.f.length}`;
 if(p.t=='s'&&S.str&&y.c%10<3)D.off=1;if(sl)D.k=0;else if(S.k.fade){D.fa=Math.abs(S.k.fade);D.fc=FC[S.v[S.k.fade<0?'vid/fl':'vid/fr']]}return D}
function disp(n=S.st.length){const x=S.st[n-1];if(!x)return S.wait=='pad'?{t:'img',off:1}:base();
 if(x.t=='menu')return {t:'menu',i:x.i};
 if(x.t=='pp'){const r=rowsPP();return {t:'list',ti:'PAD PARAMETER',no:S.sel,rows:r.map(o=>[o.n,val(o)]),i:x.i,top:vf(r.length,x.i),pop:x.pop&&clone(x.pop)}}
 if(x.t=='set'){const r=M.of(x.m);return {t:'list',ti:M.menu.find(m=>m[0]==x.m)[1],rows:r.map(o=>[o.n,o.k=='lcd'&&x.lcd?`${Math.round(S.lcd*100)} %`:val(o)]),i:x.i,top:vf(r.length,x.i),met:x.m=='aud'?S.src?.55:0:0,pop:x.pop&&clone(x.pop)}}
 if(x.t=='list'){const p=P(),r=[...p.f.map((f,i)=>[''+(i+1),f]),['[Add Still Image]','']];return {t:'list',ti:'STILL IMAGE LIST',no:S.sel,rows:r,i:x.i,top:vf(r.length,x.i)}}
 if(x.t=='user'){const p=P(),r=[...p.mo.map((f,i)=>['Motion '+(i+1),f??'']),['Preview','']];return {t:'list',ti:'Slide Show User Set',no:S.sel,rows:r,i:x.i,top:0,pop:x.pop&&clone(x.pop)}}
 if(x.t=='file'){const l=x.l(),f=l[x.i];return f?{t:'file',ti:x.ti,no:x.no,f:f.n,dur:f.fr?tc(f.fr):'',mb:f.mb,ix:f.ix,mv:f.fr>0,n:f.ix}:{t:'none',ti:x.ti,no:x.no}}
 if(x.t=='frame'){const p=P(),f=file(p.f[0]);return {t:'img',ix:f?.ix||0,mv:1,s:x.f/30,cap:(x.w=='a'?'Start Frame  ':'End Frame  ')+tc(x.f)}}
 if(x.t=='copy')return {t:'copy',a:x.a,b:x.b,bank:x.bank,l1:'',l2:''};
 const D={t:'dlg',q:x.q,ti:x.ti};if(x.t=='dlg')D.i=x.i;if(!x.ti)D.under=disp(n-1);return D}
/* what is only told, not pictured */
function np(){const x=top();if(!x)return '';if(x.t=='msg')return 'The manual prints this text, but not how it looks on the display.';if(x.t=='user'||x.t=='frame'||x.t=='copy'&&x.bank||x.t=='menu'&&x.i>4||x.t=='pp'&&P()?.t=='s'||x.lcd)return 'The manual does not picture this screen; it is drawn plainly in the same style.';return ''}
/* ---------- lights ---------- */
let bl=0;const PR='#ff5d6c',PB='#8fb6ff',PU='#b050ff',OR='#ff8a4a',WH='#eef2ff';
function leds(){const L={};if(!S.on)return L;const c=S.cap&&!S.cap.rec&&S.cap.done,cp=S.st[0]?.t=='copy'?S.st[0]:0;for(let i=1;i<=12;i++){const p=S.pads[key(i)];let q=p?p.t=='m'?PR:PB:0;if(!p&&bl&&c)q=S.cap.k=='m'?PR:PB;if(!p&&cp&&!cp.bank&&bl)q=WH;if(inPP()&&S.sel==key(i))q=bl?PU:0;L['p'+i]=q}
 for(const b of 'ABCDEF')L['b'+b]=S.b==b?OR:0;L.still=PB;L.movie=S.cap?.rec&&!bl?0:PR;L.pp=inPP()||S.wait=='pad'?WH:0;L.rep=S.rep==2||S.rep==1&&bl?WH:0;L.rev=S.rev?WH:0;L.str=S.str?WH:0;L.ext=S.ext?WH:0;L.copy=cp?WH:0;return L}
/* ---------- drawing the panel ---------- */
const lb=(k,n,c='')=>`<button data-a="${k[0]}" class="k ${c}" style="--l:${k[1]||'#6d7887'}">${n}</button>`;
function panel(){const L=leds(),kn=(k,n)=>`<label>${n}<input type="range" min="${k=='vol'?0:-1}" max="1" step=".01" value="${S.k[k]}" data-k="${k}"></label>`;
 $('#ctl').innerHTML=`<div class="r3">${lb(['menu'],'MENU')}${lb(['exit'],'EXIT')}${lb(['enter'],'ENTER')}</div><div class="r3">${B('val:-1','VALUE ◀')}${B('val:1','VALUE ▶')}${B('undo','EXIT + PAD PARAM')}</div><div class="kn">${kn('vol','AUDIO VOLUME')}${kn('spd','SPEED')}${kn('col','COLOR')}${kn('fade','VIDEO OUTPUT FADE')}</div><div class="r3 r5">${lb(['pp',L.pp],'PAD PARAM')}${lb(['still',L.still],'STILL')}${lb(['movie',L.movie],'MOVIE')}${lb(['delete'],'DELETE')}${lb(['copy',L.copy],'PAD COPY')}</div><div class="bk"><span>BANK</span>${[...'ABCDEF'].map(b=>lb(['bank:'+b,L['b'+b]],b)).join('')}</div><div class="pa"><div class="pd">${[9,10,11,12,5,6,7,8,1,2,3,4].map(i=>lb(['pad:'+i,L['p'+i]],i,'p')).join('')}</div><div class="fx">${lb(['rep',L.rep],'REPEAT A◀▶B')}${lb(['rev',L.rev],'REVERSE / SLIDE SHOW')}${lb(['str',L.str],'STROBE')}${lb(['ext',L.ext],'EXT SOURCE')}</div></div>`;
 $('#pr').innerHTML=B('hold',`Hold the BANK button: ${S.hold?'yes, now press a pad':'no'}`)+B('src',`External device: ${S.src?'playing':'off'}`)+B('lock',`Switch on the SD card: ${S.lock?'LOCK':'unlocked'}`)+B('power',`POWER: ${S.on?'on':'off'}`)}
function why(){const o=M.by(S.foc);return `<b>${o.n}</b><p>${o.what}</p>${o.o.length?`<p class="o">Choices: ${o.o.length>13?o.o.slice(0,3).join(', ')+' … '+o.o.slice(-2).join(', '):o.o.join(', ')}</p>`:''}<p>${o.p.map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${M.label(p)}</a>`).join(' ')}</p>`}
let D={};
function draw(){D=S.on?disp():{t:'img',off:1};P10Draw(g,D)}
const send=()=>parent!==window&&parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:{D:clone(D),k:{...S.k},L:leds()}}},'*');
function post(){const x=top();if(x?.t=='pp')S.foc=rowsPP()[x.i].id;if(x?.t=='set')S.foc=M.of(x.m)[x.i].id;if(x?.t=='menu')S.foc=x.i>4?M.menu[x.i][0]:M.of(M.menu[x.i][0])[0].id;
 draw();panel();const n=np();$('#note').innerHTML=`${S.sel&&S.pad?`Pad ${S.sel} is chosen. `:''}${S.note}${n?` <span>${n}</span>`:''}`;$('#why').innerHTML=x&&['pp','set','menu'].includes(x.t)||S.show?why():'<b>How to use it</b><p>Press a pad to play it. The pads and files of the first bank numbers are those in the pictures of the manual. The striped picture stands for your own movie or image.</p>';send()}
/* ---------- actions ---------- */
const locked=()=>{if(S.lock){msg('This card is protected.');S.note='The write protect switch of the SD card is on LOCK.';return 1}},prot=k=>{if(S.v['pro/'+k]=='ON'){S.note=`This button does nothing, because ${k=='pad'?'Pad Edit':'Capture'} is ON in the PROTECT menu.`;return 1}};
const save=()=>{S.snap={pads:clone(S.pads),pad:S.pad}},newF=(e,fr,ix)=>{const n=Math.max(...S.files.map(f=>+f.n.slice(4,8)))+1,f={n:`P10_${String(n).padStart(4,'0')}.${e}`,fr,mb:'',ix};S.files.push(f);return f.n};
const noPad='Choose a pad with an image first.';
function choose(i){S.pad=i;S.sel=key(i)}
function pad(i){const k=key(i),x=top();
 if(S.hold){S.num[S.hold]=i;S.b=S.hold;S.hold='';S.note=`BANK number ${S.b}${i} is chosen.`;return}
 if(S.cap?.done){const put=()=>{save();const c=S.cap;const n=c.k=='m'?[newF('AVI',Math.max(30,c.n),4)]:c.many?Array.from({length:4},()=>newF('JPG',0,4)):[newF('JPG',0,4)];S.pads[k]=c.k=='m'?mk(n[0]):mk(0,n);S.cap=null;S.ext=0;choose(i);S.play=null;start();S.note=`The ${c.k=='m'?'movie':'still image'} is saved as ${n[0]} on pad ${k}.`};S.pads[k]?ask(['Do you want to overwrite?'],put):put();return}
 if(S.cap?.rec)return;
 if(x?.t=='copy'&&!x.bank){if(k!=x.a){x.b=k;S.note='Press [ENTER] to copy.'}return}
 if(S.wait=='pad'||inPP()){S.wait='';S.st=[];choose(i);S.play=null;if(P())push({t:'pp',i:0});else{push({t:'pp0'});S.st=[];pick(k)}return}
 if(S.st.length){S.note='Leave the screen first with [EXIT].';return}choose(i);if(!P()){S.play=null;S.ext=0;S.rep=S.rev=S.str=0;S.note='Nothing is on this pad.';return}S.note='';start()}
function pick(k){push({t:'file',ti:'FILE SELECT',no:k,i:0,l:()=>S.files,ok:f=>{save();S.pads[k]=f.fr?mk(f.n):mk(0,[f.n]);S.st=[{t:'pp',i:0}];S.note=`${f.n} is on pad ${k}.`}})}
const popup=(o,cur,set)=>{const i=Math.max(0,o.indexOf(cur));return {o,i,top:Math.max(0,Math.min(i-2,o.length-7)),set}};
function value(d){const x=top();if(!x){S.note='Press [MENU] or [PAD PARAM] first.';return}const cl=(i,n)=>Math.max(0,Math.min(n-1,i+d));S.note='';
 if(x.pop){const p=x.pop;p.i=cl(p.i,p.o.length);if(p.i<p.top)p.top=p.i;if(p.i>p.top+6)p.top=p.i-6}
 else if(x.lcd)S.lcd=Math.max(0,Math.min(1,S.lcd+d*.05));
 else if(x.t=='menu')x.i=cl(x.i,M.menu.length);else if(x.t=='pp')x.i=cl(x.i,rowsPP().length);else if(x.t=='set')x.i=cl(x.i,M.of(x.m).length);else if(x.t=='list')x.i=cl(x.i,P().f.length+1);else if(x.t=='user')x.i=cl(x.i,6);
 else if(x.t=='dlg')x.i=d>0?1:0;else if(x.t=='file')x.i=cl(x.i,x.l().length);else if(x.t=='frame'){const p=P(),f=file(p.f[0]).fr;x.f=Math.max(x.w=='a'?0:p.a+1,Math.min(x.w=='a'?p.z-1:f,x.f+d))}}
const done=t=>{msg('Completed!');S.note=t};
function enter(){const x=top();S.note='';if(!x)return;
 if(x.t=='dlg'){pop();if(x.i==1)x.f();else if(x.no)x.no();return}
 if(x.t=='msg'){pop();return}
 if(x.pop){x.pop.set(x.pop.o[x.pop.i]);x.pop=null;return}
 if(x.lcd){x.lcd=0;return}
 if(x.t=='menu'){const [m,n]=M.menu[x.i];if(!m.startsWith('oth')){push({t:'set',m,i:0});return}
  if(m=='oth/del'){if(locked())return;push({t:'file',ti:n,i:0,l:()=>S.files,ok:f=>ask(['Delete this file?'],()=>{S.files=S.files.filter(q=>q!=f);for(const k in S.pads){const p=S.pads[k];if((p.f=p.f.filter(q=>q!=f.n)).length==0)delete S.pads[k]}S.play=null;const y=top();if(y?.t=='file')y.i=Math.min(y.i,Math.max(0,S.files.length-1));done('The file is deleted, also from pads that used it.')})});return}
  if(m=='oth/for'){if(locked())return;ask([M.by(m).q],()=>{S.files=[];S.pads={};S.fold=[];S.pro={};S.sys=null;S.play=null;S.pad=0;done('The SD card is empty now.')},{ti:n});return}
  ask([M.by(m).q],()=>{S.v={...FAC};msg('Please restart the device');S.note='Switch POWER off and on again.'},{ti:n});return}
 if(x.t=='pp'){const p=P(),o=rowsPP()[x.i];
  if(o.id=='mov/file')push({t:'file',ti:'FILE SELECT',no:S.sel,l:()=>S.files.filter(f=>f.fr),i:Math.max(0,S.files.filter(f=>f.fr).findIndex(f=>f.n==p.f[0])),ok:f=>{save();const q=P();q.f=[f.n];q.a=0;q.z=f.fr;pop()}});
  else if(o.k=='list')push({t:'list',i:0});else if(o.k=='user')push({t:'user',i:0});
  else if(o.k=='frame')push({t:'frame',w:o.id=='mov/start'?'a':'z',f:o.id=='mov/start'?p.a:p.z});
  else{if(o.n[0]=='A'&&o.n[1]=='d')S.note='There is no sound file on this SD card, so there is nothing to choose.';x.pop=popup(o.o,p.par[o.id],v=>{save();P().par[o.id]=v})}return}
 if(x.t=='frame'){save();P()[x.w]=x.f;pop();return}
 if(x.t=='list'){const l=()=>S.files.filter(f=>!f.fr),add=x.i>=P().f.length,at=x.i;if(add&&P().f.length>=100){msg('This list is maximum. You','cannot add on the still image.');return}
  push({t:'file',ti:'FILE SELECT',no:S.sel,i:0,l,ok:f=>{const put=()=>{save();const q=P();if(add)q.f.push(f.n);else q.f[at]=f.n;pop()};if(add)put();else{S.note='In the manual this window has a choice called “Exchange”. It does not picture the window.';ask(['Exchange '+P().f[at]+'?'],put)}}});return}
 if(x.t=='user'){if(x.i==5){S.note='Here the P-10 plays your slide show. The practice panel does not draw the movements.';return}const at=x.i;x.pop=popup(M.MO,P().mo[at],v=>{save();P().mo[at]=v});return}
 if(x.t=='file'){const f=x.l()[x.i];if(f)x.ok(f);return}
 if(x.t=='copy'){if(!x.b){if(x.bank&&x.a&&!x.go){x.go=1;S.note='Now press the BANK button to copy to, then [ENTER].'}return}const put=()=>{save();if(x.bank){for(const k in S.pads)if(k[0]==x.b)delete S.pads[k];for(const k in {...S.pads})if(k[0]==x.a)S.pads[x.b+k.slice(1)]=clone(S.pads[k]);S.note=`Everything of bank ${x.a} is now also in bank ${x.b}.`}else{S.pads[x.b]=clone(S.pads[x.a]);S.note=`${x.a} is copied to ${x.b}.`}S.st=[]};
  if(x.bank?Object.keys(S.pads).some(k=>k[0]==x.b):S.pads[x.b])ask(['Do you want to overwrite?'],put);else put();return}
 if(x.t=='set'){const o=M.of(x.m)[x.i];if(o.k=='ro')return;if(o.k=='lcd'){x.lcd=1;S.note='Turn VALUE, then press [ENTER].';return}
  if(o.k=='folders'){if(!S.fold.length){S.note='There is no backup, so the list of folders is empty.'}x.pop=popup(S.fold,S.fold[0],n=>{ask(['Do you want to overwrite?'],()=>{const b=S.pro[n];if(b){S.pads=clone(b.pads);S.files=clone(b.files);S.play=null;S.pad=0}done(b?'All bank data is back.':'This folder is only a name from the picture in the manual, so nothing changes here.')})});return}
  if(o.id=='info/sr'){if(!S.sys){msg('Backup file does not exist.');return}ask([o.q],()=>{S.v={...S.sys};done('The settings are back.')});return}
  if(o.id=='info/sb'){if(locked())return;ask([o.q],()=>{S.sys={...S.v};done('The settings are saved on the SD card.')});return}
  if(o.id=='info/pb'){if(locked())return;ask([o.q],()=>{const n=String(S.fold.length+1).padStart(3,'0')+'EDROL';S.fold.push(n);S.pro[n]={pads:clone(S.pads),files:clone(S.files)};done(`Everything is saved in the folder ${n}.`)});return}
  x.pop=popup(o.o,S.v[o.id],v=>{S.v[o.id]=v;if(o.id=='vid/fmt')S.note='Switch the P-10 off and on again after this change.'})}}
function exit(){const x=top();S.note='';if(S.hold){S.hold='';return}if(S.wait){S.wait='';return}if(S.cap){S.cap=null;return}if(x?.pop){x.pop=null;return}if(x?.lcd){x.lcd=0;return}if(x){pop();return}S.play=null;S.pad=0;S.rep=S.rev=S.str=0}
function act(a){const [k,x]=a.split(/:(.*)/);S.show=0;
 if(k=='power'){S.on^=1;S.st=[];S.cap=null;S.wait='';S.play=null;S.pad=0;S.ext=0;S.rep=S.rev=S.str=0;S.hold='';S.snap=null;S.b='A';S.note=S.on?'The light of BANK [A] is on, and pads with an image are lit.':'All lights are off.'}
 else if(k=='src')S.src^=1;else if(k=='lock')S.lock^=1;
 else if(k=='knob'){const [n,w]=x.split(':');if(!(n in S.k))throw Error(a);S.k[n]=+w;S.note=''}
 else if(!S.on)S.note='The P-10 is off.';
 else if(k=='hold'){S.hold=S.hold?'':S.b;S.note=S.hold?`You hold BANK [${S.b}]. Press a pad for the bank number.`:''}
 else if(k=='menu'){S.note='';S.wait='';if(S.st[0]?.t=='menu')S.st=[];else{S.st=[{t:'menu',i:0}];S.play=null}}
 else if(k=='exit')exit();else if(k=='enter')enter();else if(k=='val'){const n=Math.abs(+x);for(let i=0;i<n;i++)value(Math.sign(+x))}
 else if(k=='pad'){if(!(+x>0&&+x<13))throw Error(a);pad(+x)}
 else if(k=='bank'){if(!'ABCDEF'.includes(x))throw Error(a);S.note='';const c=S.st[0];if(c?.t=='copy'&&c.bank){if(!c.go){c.a=x;S.note='Press [ENTER].'}else if(x!=c.a){c.b=x;S.note='Press [ENTER] to copy.'}}else if(S.hold)S.hold=S.b=x;else{S.b=x;S.note=`Bank ${x}, number ${S.num[x]}.`}}
 else if(k=='pp'){if(prot('pad')||S.wait!='pad'&&!inPP()&&locked()){}else if(inPP()||S.wait){S.st=[];S.wait='';S.note=''}else if(P()){S.st=[{t:'pp',i:0}];S.note=''}else{S.st=[];S.wait='pad';S.note='Now press the pad you want to set or give an image.'}}
 else if(k=='undo'){if(!S.snap){S.note='There is nothing to undo.'}else ask([`Undo Edit PAD${S.snap.pad||S.pad}?`],()=>{S.pads=S.snap.pads;S.snap=null;S.play=null;if(inPP()&&!P())S.st=[];S.note='The pad is as it was before.'},{ti:'UNDO'})}
 else if(k=='delete'){if(prot('pad')||locked()){}else if(!P())S.note=noPad;else if(S.st[0]?.t=='pp'&&S.st.length==1){const p=P();if(p.t=='s')S.note='Only a movie can be truncated.';else if(p.a==0&&p.z==file(p.f[0]).fr)S.note='First set Start Frame and End Frame. What lies outside them is cut off.';else ask(['Do you want to truncate this AVI?'],()=>{const f=file(p.f[0]);f.fr=p.z-p.a;p.a=0;p.z=f.fr;S.snap=null;done('The parts outside Start Frame and End Frame are gone. This can not be undone.')},{ti:'TRUNCATE'})}
  else if(!S.st.length)ask([`Do you want to delete the Pad [${S.sel}]`],()=>{save();const fs=P().f;ask(['Do you want to delete','the original file(s)?'],()=>{S.files=S.files.filter(f=>!fs.includes(f.n));for(const q in S.pads)if((S.pads[q].f=S.pads[q].f.filter(f=>!fs.includes(f))).length==0)delete S.pads[q];S.snap=null;S.play=null;S.note='The files are deleted, also from other pads.'},{no:()=>{delete S.pads[S.sel];S.play=null;S.note='The pad is empty. The file is still on the SD card.'}})})}
 else if(k=='copy'){if(prot('pad')||locked()){}else if(S.st[0]?.t=='copy'){S.st=[];S.note=''}else if(P()){S.st=[{t:'copy',a:S.sel,b:''}];S.note='Press the pad to copy to.'}else{S.st=[{t:'copy',a:'',b:'',bank:1}];S.note='No pad is chosen, so you copy a whole bank. Press the BANK button to copy from, then [ENTER].'}}
 else if(k=='rep'){const p=P();if(S.st.length||S.ext||p?.t!='m'||!S.play)S.note='Repeat works only while a movie plays.';else{S.rep=(S.rep+1)%3;if(S.rep==1){S.ra=S.play.f;S.note='Start point set. Press again where it must stop repeating.'}if(S.rep==2){S.rb=S.play.f;if(Math.abs(S.rb-S.ra)<3)S.rb=S.ra+3;S.note='This part now repeats. Press again to stop repeating.'}if(!S.rep)S.note='Repeat is off.'}}
 else if(k=='rev'){const p=P();if(S.st.length||S.ext||!p||!S.play)S.note='First play an image.';else if(p.t=='m'&&S.v['vid/spd']=='Scratch')S.note='With Speed Ctrl Type on Scratch this button is off.';else{S.rev=!S.rev;S.play.stop=0;S.note=p.t=='m'?S.rev?'The movie plays in reverse.':'The movie plays forward.':S.rev?`Slide show${par('set')?' '+par('set'):''}. The practice panel does not draw the movements. SPEED, COLOR and VIDEO OUTPUT FADE do not work now.`:'The slide show stops.'}}
 else if(k=='str'){if(S.st.length||S.ext||!P()||!S.play)S.note='First play an image.';else{S.str=!S.str;S.note=S.str&&!par('stt')?'Strobe is on. The manual does not give the standard time; here it is 1 second.':''}}
 else if(k=='ext'){if(S.st.length)S.note='Leave the screen first with [EXIT].';else{S.ext^=1;S.cap=null;S.note=S.ext?S.src?'Picture of the external device. Effects do not work on it.':'Nothing comes in. Check the device and Input Video in the VIDEO menu.':''}}
 else if(k=='movie'||k=='still'){if(prot('cap')||locked()){}else if(!S.ext)S.note='First press [EXT SOURCE] to see the external device.';else if(!S.src)S.note='The external device is off.';else if(k=='still'){S.cap={k:'s',done:1,many:S.v['vid/cap']=='Continuous'};S.note=S.cap.many?'You held [STILL] for a second: 4 images. Press a pad to put them on.':'Image captured. Press a pad to put it on.'}else if(S.cap?.rec){S.cap.rec=0;S.cap.done=1;S.note='Press a pad to put the movie on. Empty pads flash red.'}else{S.cap={k:'m',rec:1,n:0};S.note='The movie is being captured. Press [MOVIE] again to stop.'}}
 else throw Error(a);post()}
/* open a setting from the search */
function go(id){const o=M.by(id);if(!S.on)S.on=1;S.wait='';S.cap=null;S.ext=0;S.hold='';S.note='';S.play=null;
 if(o.tab=='mov'||o.tab=='sti'){const w=o.tab=='mov'?'m':'s';if(P()?.t!=w){const k=Object.keys(S.pads).find(k=>S.pads[k].t==w);if(!k){S.foc=id;S.st=[];S.show=1;S.note='Put an image on a pad first.';return}S.b=k[0];S.num[S.b]=+k.slice(1).split('-')[0];choose(+k.split('-')[1])}S.st=[{t:'pp',i:rowsPP().findIndex(q=>q.id==id)}]}
 else if(o.tab=='oth')S.st=[{t:'menu',i:M.menu.findIndex(m=>m[0]==id)}];
 else S.st=[{t:'menu',i:M.menu.findIndex(m=>m[0]==o.tab)},{t:'set',m:o.tab,i:M.of(o.tab).findIndex(q=>q.id==id)}]}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){const a=b.dataset.a;act(a);document.querySelector(`[data-a="${a}"]`)?.focus({preventScroll:true})}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){S.k[t.dataset.k]=+t.value;draw();send()}});
addEventListener('message',e=>{const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go){go(q.go);post()}});
const lights=()=>{const L=leds();document.querySelectorAll('#ctl .k').forEach(b=>{const [k,x]=b.dataset.a.split(':'),q=k=='pad'?'p'+x:k=='bank'?'b'+x:k;b.style.setProperty('--l',L[q]||'#6d7887')})};
S.t=0;const loop=()=>{S.t+=3;const n=S.note,m=tick();if(S.note!=n){post();return}if(m||S.ext&&!S.st.length){draw();if(S.t%9==0)send()}};
let hid=0;setInterval(()=>{if(!document.hidden)loop()},100);setInterval(()=>{bl^=1;if(S.on&&(S.cap||S.rep==1||S.st[0]?.t=='copy'||inPP())){lights();send()}},450);
let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!=W){W=innerWidth;send()}});window.__sim={act,go,post,S,leds,loop,top,get D(){return D}};choose(1);start();post();document.fonts?.ready.then(post);
}
