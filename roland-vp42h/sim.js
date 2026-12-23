/* VP-42H practice panel: a working copy of the scenes, the layers and the whole menu. */
{
const S=V42.start(),M=V42MENU,PG=M.pages,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),J=x=>JSON.parse(JSON.stringify(x));
const K=(a,t,x)=>`<button class="k" data-a="${a}" data-l="${a}" aria-label="${x}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,KN=(a,n)=>`<div class="g"><h3>${n}</h3><div class="row" style="--n:2">${B(a+':-1','◀',n+' left')}${B(a+':1','▶',n+' right')}</div></div>`,sp=(t,c='')=>`<span class="${c}">${t}</span>`;
const IC=[1,2,3,4,5].map(i=>`<svg viewBox="0 0 34 22" width="34" height="22" role="img" aria-label="${['small picture in a big one','two side by side','one big, three small','four','KEY'][i-1]}" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1" y="1" width="32" height="20" rx="1.5"/>${['<rect x="15.5" y="8" width="14" height="9.5"/>','<path d="M17 1v20"/>','<path d="M20.5 1v20M20.5 7.7h12.5M20.5 14.3h12.5"/>','<path d="M17 1v20M1 11h32"/>','<text x="17" y="15.5" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor" stroke="none">KEY</text>'][i-1]}</svg>`);
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>Screen on OUTPUT HDMI 1</p><canvas id="c1" width="640" height="360" role="img" aria-label="Screen on OUTPUT HDMI 1"></canvas></div><div class="mon"><p>Screen on OUTPUT HDMI 2, with the menu</p><canvas id="c2" width="960" height="540" role="img" aria-label="Screen on OUTPUT HDMI 2"></canvas></div></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="ph"></h3><div class="xp">${N(1,5).map(i=>K('s'+i,'','Scene select '+i)).join('')}<i></i>${K('lock','LOCK','LOCK, press and hold')}
${IC.map(t=>sp(t)).join('')}<i></i>${sp('INPUT')}
${N(6,10).map((n,i)=>K('s'+n,'','Scene select '+n+'. In the menu: '+['cursor down','cursor up','value down','value up','enter'][i])).join('')}<i></i>${K('inp','','INPUT, hold for MENU')}
${['▼<br>CURSOR','▲<br>CURSOR','−<br>VALUE','+<br>VALUE','ENTER'].map(t=>sp(t,'d')).join('')}<i></i>${sp('MENU','d')}</div></div>
<div class="row">${B('hold:inp','MENU (hold)')}${B('hold:lock','LOCK (hold)')}${B('both','VALUE − and + together')}${B('eh','Keep ENTER held')}</div>
<div class="row">${KN('kp','PHONES')}${KN('kl','LINE IN')}${KN('km','MASTER')}${KN('kt','TIME')}</div>
<div class="g"><h3>Practice: what is connected to the inputs</h3><div class="row" style="--n:5">${N(1,4).map(n=>B('sig'+n,'HDMI '+n)).join('')}${B('power','POWER')}</div></div>`;

/* ---------- settings: every scene has its own output, input, composition and sound settings (Reference Manual page 6) ---------- */
let gl={},sc,m=null,view=null,note='',dlg=null,keep=null,eh=0,nv,pw,kn,anim=null,raf=0,nx=0;
/* start layouts of the scenes, only for practice: see LAY in screen.js */
const seed=n=>Object.fromEntries(V42.LAY(n).flatMap(([on,w,z],i)=>[['Layer',on?'Enabled':'Disabled'],['Source','Input '+(i+1)],['Window Sizing: Horizontal',w[0]],['Window Sizing: Vertical',w[1]],['Window Positioning: Horizontal',w[2]],['Window Positioning: Vertical',w[3]],['View: Scaling',z]].map(([k,v])=>[`comp.${i+1}|${k}`,v]))),newScenes=()=>Object.fromEntries(N(1,10).map(n=>[n,{v:seed(n)}])),newPw=()=>({set:'',a:Array(8).fill('-'),b:Array(8).fill('-')});
const own=(id,n)=>/^(out|in|aud|comp\.)/.test(id)&&!(id.startsWith('out.')&&/^(Color Space|Signal Type)$/.test(n)),box=(id,o)=>own(id,o.n)?sc[S.n].v:gl,key=(id,o)=>id+'|'+o.n;
const it=(id,n)=>{const o=PG[id]?.items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},raw=(id,o)=>box(id,o)[key(id,o)]??o.def??null,look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{box(id,it(id,n))[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='Enabled';
const sh=(id,o,v=raw(id,o))=>o.t=='enter'||o.ent?'Enter':o.t=='exec'?'Execute':o.t=='info'?o.v?.startsWith('sig')?S.sig[o.v[3]-1]?'a picture comes in':'nothing comes in':o.v||'':M.fmt(o,v),pad=o=>o.pad||(o.t=='range'?Math.max(M.fmt(o,o.min).length,M.fmt(o,o.max).length):/ State$/.test(o.n)?6:0);
const snap=()=>nv=J({gl,sc,n:S.n}),auto=()=>{if(on_('sys','Auto Setting Store'))snap()};
function factory(){gl={};sc=newScenes();S.n=1;S.st=[0,0,0];S.lk=S.inp=0;S.ly=1;pw=newPw();kn={kp:.5,kl:32/127,km:32/127,kt:.25};snap()}
/* ---------- pictures ---------- */
const geo=(id,t)=>({ty:t||'Full',z:look(id,'Scaling: Close'),fh:look(id,'Scaling: Fine Horizontal'),fv:look(id,'Scaling: Fine Vertical'),ph:look(id,'Positioning: Horizontal'),pv:look(id,'Positioning: Vertical')});
const src=c=>{const v=c==5?look('in.b','Source'):look('in.'+c,'Source');return v=='HDMI'?'h'+c:v=='Input'?src(c-1):v=='Black'?'':'s'+(+(/\d/.exec(v)||[1])[0]-1)};
const LY=n=>{const id='comp.'+n,a=look(id,'Source'),c=a=='Input Black'?5:+a.slice(-1);return {on:+on_(id,'Layer'),c,k:src(c),i:c<5?geo('in.'+c,look('in.'+c,'Scaling: Type')):V42.G0(),w:['Window Sizing: Horizontal','Window Sizing: Vertical','Window Positioning: Horizontal','Window Positioning: Vertical'].map(k=>look(id,k)),v:['View: Scaling','View Positioning: Horizontal','View Positioning: Vertical'].map(k=>look(id,k)),key:n==1&&on_(id,'Key')?look(id,'Key: Type'):0}};
function sync(){S.L=N(1,4).map(LY);S.o=geo('out.1');S.dim=look('sys','LED Dimmer');const t=look('sys.t','Pattern');S.pat=t=='Disabled'?'':t;S.kn=Object.fromEntries(Object.entries(kn).map(([k,q])=>[k,-151+302*q]))}
function run(){if(raf)return;let lp=0;const st=now=>{if(anim){S.t=Math.max(0,Math.min(1,(now-anim.t0)/anim.d));if(S.t>=1){S.fr=anim=null;S.t=0}}if(now-lp>70||!anim){lp=now;post()}raf=anim?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
/* go to other settings over the time of the TIME knob */
function change(f,md){const old=J({L:S.L,o:S.o}),d=look('sys','Time')*1000;f();sync();anim=S.fr=null;S.t=0;if(d<=0||JSON.stringify(old)==JSON.stringify({L:S.L,o:S.o}))return;S.fr=old;S.md=md;anim={d,t0:performance.now()};run()}
const AUD=/^aud/;
function scene(n){const x=look('sys','Scene Recall Exclude')=='Audio',a=Object.entries(sc[S.n].v).filter(([k])=>AUD.test(k));change(()=>{S.n=n;if(x){for(const k in sc[n].v)if(AUD.test(k))delete sc[n].v[k];Object.assign(sc[n].v,Object.fromEntries(a))}},look('sys','Motion Scene Switch').toLowerCase());nx=0}
function signal(i){S.sig[i-1]=1-S.sig[i-1];sync();note=`HDMI ${i} is ${S.sig[i-1]?'connected':'not connected'} now.`}
/* ---------- menu ---------- */
const top=()=>m.at(-1),inScr=(id,o)=>PG[id].scr.findIndex(s=>s.some(r=>{r=r.replace(/^(\+|=|V:)/,'');return r==o.n})),rows=id=>PG[id].items.filter(o=>!(o.t=='info'&&inScr(id,o)>=0)),PWP='sys.n.p';
const pwN=()=>(pw.set?16:8)+1,cur=()=>top().id==PWP?PG[PWP].items[top().cur==pwN()-1?2:pw.set&&top().cur<8?0:1]:rows(top().id)[top().cur];
const close=()=>{m=dlg=keep=view=null;auto()};
function move(d){if(keep){keep.i=1;return}if(dlg){dlg.i=Math.max(dlg.v?0:1,Math.min(2,dlg.i+d));return}view=null;const n=top().id==PWP?pwN():rows(top().id).length;top().cur=Math.max(0,Math.min(n-1,top().cur+d))}
const FM=()=>it('sys','Format').o;
function step(d){if(keep)return;if(dlg){if(dlg.v&&dlg.i==0){const l=FM();dlg.v=l[Math.max(0,Math.min(l.length-1,l.indexOf(dlg.v)+d))]}else note='The VALUE buttons do nothing on this line.';return}
 const {id}=top(),o=cur();view=null;if(id==PWP){if(top().cur==pwN()-1)return;const c=top().cur,a=pw.set&&c<8?pw.a:pw.b,l='-0123456789abcdef',j=l.indexOf(a[c%8]);a[c%8]=l[(j+d+l.length)%l.length];return}
 if(o.t=='opt'){if(id=='sys'&&o.n=='Format'){const l=FM(),j=l.indexOf(raw(id,o));dlg={l:'Change to',v:l[Math.max(0,Math.min(l.length-1,j+d))],i:0,f:'fmt',p:7};return}const j=Math.max(0,Math.min(o.o.length-1,o.o.indexOf(raw(id,o))+d*(eh?3:1)));put(id,o.n,o.o[j]);after(id,o)}
 else if(o.t=='range'){const v=raw(id,o)+d*(eh?10:1)*o.step;put(id,o.n,Math.round(Math.max(o.min,Math.min(o.max,v))*10)/10);after(id,o)}else note=o.t=='enter'||o.t=='exec'?'Press ENTER on this line.':'You can only read this line here.'}
function after(id,o){const v=raw(id,o);sync();if(o.n=='Auto Scene Switch')nx=0;if(o.n=='Auto Setting Store'&&v=='Disabled')snap();if(o.n=='Auto Signal Off'&&v!='Disabled')note='On the unit the outputs now stop after that time without a picture. That is not copied here.';
 if(o.n=='Source'&&/^in\./.test(id)&&/^Still/.test(v)&&!S.st[+(/\d/.exec(v)||[1])[0]-1])note='No still is loaded yet. Load one with File, Load Still Image.'}
function both(){if(!m||dlg||keep){note='Pressing VALUE − and + together works on a line of the menu.';return}const {id}=top(),o=cur();view=null;if(o.dep){note='The default of this line depends on the scene. The manual does not print it, so nothing changes here.';return}if(id==PWP||o.def==null){note='This line has no default value.';return}if(id=='sys'&&o.n=='Format'){dlg={l:'Change to',v:o.def,i:2,f:'fmt',p:7};return}delete box(id,o)[key(id,o)];after(id,o);note='Back to the default value.'}
const done=t=>note=t+' The unit then shows “Completed.” Press ENTER there to close that message.';
function enter(){if(keep){const k=keep;keep=null;if(!k.i){put('sys','Format',k.old);note='You did not choose Yes, so the old format is back.'}else note='The new format stays.';return}
 if(dlg){const d=dlg;if(d.i==0){note='Go to Execute with the CURSOR buttons, then press ENTER.';return}dlg=null;if(d.i==1){note='Cancelled.';return}
  if(d.f=='fmt'){const old=look('sys','Format');if(old==d.v){note='This is already the format.';return}put('sys','Format',d.v);keep={old,i:0};return}
  if(d.f=='usb'){done('On the unit the USB flash drive is now erased and prepared. There is no drive here.');return}factory();sync();S.fr=anim=null;m=[{id:'main',cur:0},{id:'sys',cur:rows('sys').findIndex(o=>o.n=='Factory Reset')}];done('Everything is back to the factory settings.');return}
 view=null;const {id}=top(),o=cur();if(o.t=='enter'){m.push({id:o.to,cur:0});if(o.to==PWP){pw.a.fill('-');pw.b.fill('-')}return}
 if(id==PWP){if(o.n!='Execute'){note='The CURSOR buttons move along the characters, the VALUE buttons change them.';return}if(pw.b.includes('-')){note='The new password needs eight characters.';return}if(pw.set&&pw.a.join('')!=pw.set){note='The current password is not right. Forgot it? Only a factory reset helps then.';return}pw.set=pw.b.join('');pw.a.fill('-');pw.b.fill('-');top().cur=0;note='The password is set. In the web browser the user name is “user”.';return}
 if(id=='sys'&&o.n=='Format'){dlg={l:'Change to',v:raw(id,o),i:0,f:'fmt',p:7};return}
 if(o.t!='exec'){note='Change this line with the VALUE buttons.';return}
 if(o.n=='Factory Reset')return void(dlg={l:'Factory Reset',i:1,f:'reset',p:14});
 if(id=='file'){if(o.n=='Format')dlg={l:'USB Memory Format',i:1,f:'usb',p:13};else if(o.n=='Store'){snap();done('The present settings are saved in the unit.')}else if(o.n=='Recall'){load();sync();done('The saved settings are back.')}
  else if(o.n=='Load Still Image'){S.st=[1,1,1];sync();done('Three practice pictures now take the place of default.bmp, default2.bmp and default3.bmp.')}else note='There is no USB flash drive here, so there is nothing to load or save.';return}
 if(o.n=='View: Execute'){const c=look(id,'View: Auto Fitting')=='Crop',z=(c?Math.max:Math.min)(look(id,'Window Sizing: Horizontal'),look(id,'Window Sizing: Vertical'));put(id,'View: Scaling',z);put(id,'View Positioning: Horizontal',0);put(id,'View Positioning: Vertical',0);sync();note=`The picture now fits the window. Scaling is ${z.toFixed(1)}%.`;return}
 if(id=='comp'){const a='comp.'+look(id,'Layer Copy: Source').slice(-1),b='comp.'+look(id,'Layer Copy: Destination').slice(-1);if(a==b){note='Source and Destination are the same layer.';return}const v=sc[S.n].v,take=q=>Object.entries(v).filter(([k])=>k.startsWith(q+'|')&&!k.startsWith(q+'|Key')).map(([k,x])=>[k.slice(q.length),x]),set=(q,l)=>{take(q).forEach(([k])=>delete v[q+k]);l.forEach(([k,x])=>v[q+k]=x)},A=take(a),X=take(b);set(b,A);const sw=o.n=='Execute Swap';if(sw)set(a,X);sync();note=sw?`Layers ${a.slice(-1)} and ${b.slice(-1)} have changed places.`:`Layer ${a.slice(-1)} is copied to layer ${b.slice(-1)}.`;return}
 if(id=='sys.c'){const a=+look(id,'Source').slice(6),b=+look(id,'Destination').slice(6);if(a==b){note='Source and Destination are the same scene.';return}const x=J(sc[a]);if(o.n=='Execute Swap')sc[a]=J(sc[b]);sc[b]=x;sync();note=o.n=='Execute Swap'?`Scenes ${a} and ${b} have changed places.`:`Scene ${a} is copied to scene ${b}.`;return}
 if(id=='sys.e')note=`On the unit ${look(id,'Destination')} now tells computers: ${look(id,'Source')}.`}
function load(){const q=J(nv);gl=q.gl;sc=q.sc;S.n=q.n}
function back(){if(keep){put('sys','Format',keep.old);keep=null;note='The old format is back.';return}if(dlg){dlg=null;note='Cancelled.';return}view=null;m.pop();if(!m.length)close()}
/* ---------- knobs: the pointer stays where you turned it, also when the menu changes the value ---------- */
function knob(k,d){kn[k]=Math.round(Math.max(0,Math.min(1,kn[k]+d*.05))*1000)/1000;const v=Math.round(kn[k]*127);if(k=='kt'){put('sys','Time',Math.round(kn.kt*40)/10);note=`The change to another scene now takes ${look('sys','Time').toFixed(1)} seconds.`}else if(k=='kl'){put('aud','Line Input Level',v);note=`Line input level: ${v}. There is no sound here.`}else if(k=='kp')note='Volume of the headphones. There is no sound here.';
 else{put('aud.m','Output Level',v);note=`Volume of both outputs: ${v}. There is no sound here.`}sync();auto()}
function press(i){if(m){if(i<6){note='While the menu is open, buttons 6 to 10 work the menu. The manual gives buttons 1 to 5 no job then.';return}if(i<8)move(i==6?1:-1);else if(i<10)step(i==8?-1:1);else enter();return}
 if(S.inp){if(i<5){S.ly=i;note=`Layer ${i} is chosen${on_('comp.'+i,'Layer')?'':', but it is hidden in this scene. Set Layer to Enabled in the menu to show it'}. Now press 6 to 10 for its picture.`;return}if(i==5){note='Button 5 has no job while INPUT is lit.';return}put('comp.'+S.ly,'Source',i==10?'Input Black':'Input '+(i-5));sync();const b=S.L[S.ly-1];note=`Layer ${S.ly} now shows ${i==10?'Input Black: a stored still, or black':'INPUT HDMI '+(i-5)}.${i==10&&b.k&&!S.st[b.k[1]]?' No still is loaded yet, so it is black.':''}`;auto();return}
 scene(i);note=`Scene ${i} is recalled.`;auto()}
const LOCK=()=>look('sys','Panel Lock Mode'),locked=a=>S.lk&&!/^(hold:lock|power|sig)/.test(a)&&!(LOCK()=='Scene'&&/^s\d/.test(a));
function act(a){note='';const k=/^(k[plmt]):(-?1)$/.exec(a);
 if(a=='power'){S.pw=1-S.pw;m=dlg=keep=view=null;anim=S.fr=null;S.t=0;if(!S.pw){note='The power is off.';S.st=[0,0,0];S.inp=S.lk=0}else{load();delete gl['sys.t|Pattern'];S.lk=+on_('sys','Auto Panel Lock');sync()}return post()}
 if(/^sig/.test(a)){if(S.pw)signal(+a[3]);else S.sig[a[3]-1]=1-S.sig[a[3]-1];return post()}
 if(!S.pw){note='The power is off. Press POWER to turn it on.';return post()}
 if(locked(a)){note='The panel is locked. Hold LOCK to unlock it.';return post()}
 if(a=='hold:lock'){S.lk=1-S.lk;if(S.lk){if(m)close();S.inp=0}note=S.lk?{All:'The panel is locked. Nothing works until you hold LOCK again.',Scene:'The panel is locked. Only recalling scenes still works.'}[LOCK()]:'The panel is unlocked.'}
 else if(a=='lock')note='Press and hold LOCK. A short press does nothing here.';
 else if(a=='hold:inp'){if(!m){m=[{id:'main',cur:0}];view=null}}else if(a=='inp'){if(m)back();else S.inp=1-S.inp}
 else if(a=='eh')eh=1-eh;else if(a=='both')both();else if(k)knob(k[1],+k[2]);else if(/^s\d+$/.test(a))press(+a.slice(1));
 sync();post()}
setInterval(()=>{const t=look('sys','Auto Scene Switch');if(document.hidden||!S.pw||m||t<5){nx=0;return}const now=performance.now();if(!nx){nx=now+t*1000;return}if(now<nx)return;scene(S.n%10+1);post()},250);
/* open a line from the list beside the panel: "page/line" */
const par=id=>Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),o=it(id,s.slice(i+1));dlg=keep=null;note='';S.lk=0;const path=[id];while(path[0]!='main')path.unshift(par(path[0]));m=path.map((p,k)=>({id:p,cur:k<path.length-1?rows(p).findIndex(x=>x.to==path[k+1]):0}));const r=rows(id).indexOf(o);view=null;if(id==PWP){if(o.n=='Execute')top().cur=pwN()-1;else view=o}else if(r<0){view=o;const j=PG[id].items.indexOf(o),b=PG[id].items.slice(0,j).filter(x=>rows(id).includes(x)).at(-1);top().cur=b?rows(id).indexOf(b):0}else top().cur=r}
/* ---------- drawing and messages ---------- */
function screen(){if(!m)return null;const {id}=top(),P=PG[id],o=cur();const k=inScr(id,view||o);if(k<0)return null;const R=[],T=(r,c,s,h)=>s&&R.push({r,c,s,h:+!!h}),rt=(r,s,h,e=26)=>T(r,e-s.length,s,h),val=(r,x,e)=>{const s=sh(id,x).padStart(pad(x));rt(r,x==o?s:s.trim(),x==o,e)};T(0,0,P.n);const first=PG[id].items.findIndex(x=>inScr(id,x)==k);if(k>0||first>0)T(0,25,'▲');if(k<P.scr.length-1||P.more)T(8,25,'▼');
 if(id==PWP){const f=(r,a,off,on)=>a.forEach((c,j)=>T(r,18+j,c,on&&top().cur==off+j));T(1,0,'Current Password');if(pw.set)f(2,pw.a,0,1);else T(2,18,'None');T(3,0,'New Password');f(4,pw.b,pw.set?8:0,1);rt(5,'Execute',o.n=='Execute');return R}
 let r=1,ind=1;for(const q of P.scr[k]){if(q==''){r++;continue}if(q[0]=='#'){T(r++,1,q.slice(1));ind=2;continue}
  const x=it(id,q.replace(/^(\+|=)/,''));if(q[0]=='='){rt(r++,x.n,x==o);continue}T(r,ind,x.lab||x.n);if(q[0]=='+')r++;if(x.t!='info')val(r,x);r++}
 return R}
function list(){const el=$('#list');if(!m||S.menu){el.hidden=true;return}const {id}=top(),r=rows(id),i=top().cur;el.hidden=false;
 const h=`<b>${esc(PG[id].n)}</b><p>${PG[id].scr.length?'The manual lists these lines, but does not picture them for the VP-42H':'The manual lists this page, but does not picture it for the VP-42H'}, so this is a plain list, not the real layout.</p>${r.map((o,k)=>`<button data-r="${k}" class="${k==i?'on':''}"><span>${esc(o.n)}</span><span>${esc(o.t=='exec'?'ENTER':sh(id,o))}</span></button>`).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const c1=$('#c1').getContext('2d'),c2=$('#c2').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${p>100?M.label(p):'Reference Manual '+M.label(p)}</a>`).join(' ');
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(keep)h+=`<b>Keep output format?</b><p>${keep.i?'<b style="display:inline">[Yes]</b>':'Not chosen yet'}</p><p class="o">Choose Yes with the CURSOR buttons and press ENTER. Otherwise the old format comes back. The manual describes this question but does not show it.</p>${pg(7)}`;
 else if(dlg)h+=`<b>${esc(dlg.l+(dlg.v?' '+dlg.v:''))}</b><p>${dlg.v?'VALUE changes the format while it is chosen. ':''}Go to Execute or Cancel with the CURSOR buttons, then press ENTER.</p>${pg(dlg.p)}`;
 else if(m){const {id}=top(),o=view||cur(),ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${esc(ot)}</p>`:''}${pg(o.p)}`}
 else if(!note)h='<b>Practice panel</b><p>Press 1 to 10 for a scene. Press INPUT to choose the picture of every layer. Hold INPUT/MENU for the menu. The coloured tiles stand in for your pictures.</p><p class="o">Only for practice: sizes, sources and layer order of the ten scenes. The manual does not print what the factory scenes hold.</p>'+pg([9,8,6]);if($('#why').innerHTML!=h)$('#why').innerHTML=h}
function post(){S.mo=+!!m;S.menu=S.pw?screen():null;S.dlg=dlg&&S.pw?{l:dlg.l,v:dlg.v||'',i:dlg.i}:null;const L=V42.lights(S);document.querySelectorAll('[data-l]').forEach(b=>b.style.background=L[b.dataset.l]);document.querySelectorAll('[data-a^=sig]').forEach(b=>b.setAttribute('aria-pressed',!!S.sig[b.dataset.a[3]-1]));$('[data-a=eh]').setAttribute('aria-pressed',!!eh);
 document.querySelectorAll('.xp [data-a]').forEach(b=>{const i=/^s(\d+)$/.exec(b.dataset.a)?.[1];if(i)b.textContent=i});$('#ph').textContent=!S.pw?'The power is off':m?'Menu open: buttons 6 to 10 work the menu':S.inp?`Scene ${S.n}, INPUT mode: 1 to 4 choose a layer, 6 to 10 its picture`:`SCENE SELECT: scene ${S.n} is on`;
 V42.draw(c1,0,0,640,360,S,0);V42.draw(c2,0,0,960,540,S,1);list();why();parent.postMessage({sim:{state:J(S),h:document.documentElement.offsetHeight}},'*')}
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;dlg=keep=view=null;top().cur=k;note='';if(same&&/enter|exec/.test(cur().t))enter();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(lock|inp)$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},700);if(m&&/^s[89]$/.test(a))ht=setTimeout(()=>{held=1;const r=()=>{act(a);ht=setTimeout(r,110)};r()},500)});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)act('power');go(g.go);sync();post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
factory();sync();post();document.fonts?.ready.then(post);window.__sim={S,act,go,look,put,screen,get m(){return m},get note(){return note},get dlg(){return dlg},get keep(){return keep},get sc(){return sc}};
}
