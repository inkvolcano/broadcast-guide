/* VC-300HD and VC-200HD practice panel: the two lines of the display, every button and the whole menu. */
{
const M=VCM,IT=M.items,SDI=M.SDI,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),pad=(s,n)=>String(s).padStart(n),z2=n=>String(n).padStart(2,'0'),hx=n=>n.toString(16).toUpperCase().padStart(2,'0');
/* practice signals; the first one of each list is connected at the start */
const SIG={'i.LINK':['HDV1080/60i','HDV1080/50i','HDV720/24P','DV480/60i','DV576/50i',''],CMPNT:['1080/59.94i','720/50p','480/59.94i','576/50i',''],'DVI-D':['1024x768/60','1280x1024/60','1360x768/60',''],'DVI-A':['1024x768/60','800x600/60',''],SDI:['1080/50i','1080/23.98p','720/59.94p','480/59.94i','']};
const val={},pre=[null,null,null],S={pw:1,cn:Object.fromEntries(Object.keys(SIG).map(k=>[k,SIG[k][0]]))};
let st='status',page=0,cur=0,ed=null,qk=null,qi=0,lock=0,msg='',note='',ub=0,snap=null,ddc=0,lp=0,t0=0,bl=0,timer;
/* st: status | menu | quick ; ed: {v,i} while a value blinks */
const by=M.by,def=o=>o.t=='tc'||o.t=='ub'?[0,0,0,0]:o.t=='delay'?1:o.t=='save'?0:o.def??null,raw=o=>val[o.n]??def(o),get=n=>raw(by(n)),has=n=>IT.some(o=>o.n==n);
const inF=()=>{const k=get(100),f=S.cn[k],n={'i.LINK':110,CMPNT:120,'DVI-D':130,'DVI-A':131,SDI:140}[k],w=get(n);return {k,f,w,ok:!!f&&(w=='Auto'||w==f)}};
const outF=()=>{const o=get(300);if(o!='Auto')return o;const i=inF();return i.f?M.auto(i.f):null},hz50=()=>/(50|25)[ip]|\/25P|\/50P/.test(outF()||'');
const ms=v=>(v*(hz50()?40:100/3)).toFixed(1),dl=v=>pad(v.toFixed(2),5)+'f('+pad(Math.min(hz50()?600:500,ms(v)).toFixed?Math.min(hz50()?600:500,+ms(v)).toFixed(1):ms(v),5)+'ms)';
const tcs=a=>`${z2(a[0])}h${z2(a[1])}m${z2(a[2])}s${z2(a[3])}f`;
const show=(o,v)=>o.t=='auto'?'Please Push [ENTER]':o.t=='tc'?tcs(v):o.t=='ub'?v.map(hx).join(' '):o.t=='delay'?dl(v):o.t=='save'?'Preset '+(v+1):o.t=='reset'?(ed?'Are you sure?':''):o.t=='dump'?'':M.fmt(o,v);
const fr=()=>hz50()?25:30;
function tcNow(){const m=get(270);if(m!='Free Run')return [0,0,0,0];const f=fr();let [h,mi,s,x]=get(271),n=((h*60+mi)*60+s)*f+x+Math.floor((Date.now()-t0)/1000*f);return [Math.floor(n/f/3600)%24,Math.floor(n/f/60)%60,Math.floor(n/f)%60,n%f]}
/* ---------- the two lines ---------- */
const ST=['Video Input/Output Format','Audio Level CH1, CH2','Audio Level CH3, CH4','Audio Delay','Timecode / User Bit','Load User Preset'];
function lines(){const A=VC.at,hide=bl&&ed;if(!S.pw)return ['',''];if(ddc)return DD();if(msg=='lock')return [A('',[4,'Panel Lock !!']),A('',[2,'Push [LOCK] 2sec'])];
 if(st=='status'){if(page==0){const i=inF(),f=i.ok?i.f:'--------',o=outF()||'Auto',right=s=>s.length>11?20-s.length:9;return [A(i.k,[right(f),f]),A('',[1,'→'],[right(o),o])]}
  if(page<3){const n=page*2-1;return page==1&&inF().ok?[A('Ch1',[3,'█'.repeat(15)],[19,'█']),A('Ch2',[3,'█'.repeat(12)],[16,'█'])]:[A('Ch'+n),A('Ch'+(n+1))]}
  if(page==3)return [A('',[2,'Audio Delay Time']),A('',[4,dl(get(240))])];
  if(page==4){const t=tcNow().map(z2).join(':'),u=(get(270)=='Free Run'?get(274):[0,0,0,0]).map(hx).join(' ');return [A('TC '+t,[16,get(275)=='Drop'&&!hz50()&&get(270)=='Free Run'?'D':'ND']),A('UB '+u)]}
  return [A('Load User Preset'),A('',[1,'→'],[7,lp<3?'Preset '+(lp+1):'Factory Load'])]}
 const o=st=='menu'?IT[cur]:by(M.quick[qk][qi]),v=ed?ed.v:raw(o);let s=show(o,v),c=o.t=='delay'?4:o.t=='auto'?1:7;if(ed&&bl&&st=='menu'){if(ed.i!=null){const q=o.t=='tc'?3:3;s=s.slice(0,ed.i*q)+'  '+s.slice(ed.i*q+2)}else s=''}
 return [A((st=='menu'&&!ed&&bl?'   ':o.n)+':'+o.name),A('',...(o.t=='auto'?[]:[[1,'→']]),[c,s])]}
const RR=['Initialize','59.94p / 59.94i','50p / 50i'];
function DD(){const A=VC.at;return ddc==1?[A('CONNECT DVI CABLE'),A('CHECKING DVI CABLE')]:ddc==2?[A('SELECT REFRESH RATE'),A(RR[ub])]:ddc==3?['WRITING DDC!',"DON'T DISCONNECT DVI"]:[A('COMPLETED'),A('RESTART THE VC')]}
/* ---------- menu work ---------- */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function change(o,d,big){if(!ed)return;const k=big?10:1;if(o.t=='opt'){const l=o.o,i=l.indexOf(ed.v);ed.v=l[clamp(i<0?(d>0?0:l.length-1):i+d,0,l.length-1)]}else if(o.t=='num'){const zf=o.n==210&&/PsF/.test(outF()||'');if(zf){ed.v=100;note='With a PsF output the zoom stays at 100%.';return}ed.v=clamp(ed.v+d*k,o.min,o.max)}else if(o.t=='delay')ed.v=clamp(Math.round((ed.v+d*(big?.25:.01))*100)/100,0,15);else if(o.t=='save')ed.v=clamp(ed.v+d,0,2);else if(o.t=='tc'){const m=[23,59,59,fr()-1];ed.v=ed.v.slice();ed.v[ed.i]=clamp(ed.v[ed.i]+d*(big?5:1),0,m[ed.i])}else if(o.t=='ub'){ed.v=ed.v.slice();ed.v[ed.i]=clamp(ed.v[ed.i]+d*(big?8:1),0,255)}}
const start=o=>{ed={v:raw(o)};if(o.t=='tc'||o.t=='ub')ed.i=0};
function commit(o){if(ed.i!=null&&ed.i<3){ed.i++;return false}const v=ed.v;ed=null;
 if(o.t=='auto'){for(const n of [133,134,135,136])val[n]=0;note=inF().k=='DVI-A'&&inF().f?'The unit now adjusts lines 133 to 136 by itself. The practice picture is already right, so they stay at 0.':'On the unit this adjusts lines 133 to 136 by itself. There is no analog computer picture on the chosen input here.'}
 else if(o.t=='save'){pre[v]={...val};val[950]=v;note=`All settings are kept as Preset ${v+1}. To bring them back: leave the menu, press PAGE until “Load User Preset”, and choose it.`}
 else if(o.t=='dump')note='The unit now sends all settings out of the CONTROL port. Nothing is connected to it here.';
 else if(o.t=='reset'){for(const k in val)delete val[k];t0=Date.now();note='Every setting is back at the factory value.'}
 else{val[o.n]=v;if(o.n==271||o.n==270||o.n==300)t0=Date.now()}return true}
function push(){if(st=='status'){if(page==5){if(lp<3&&!pre[lp]){note=`Nothing has been saved in Preset ${lp+1} here yet. Save one with 950: Save User Preset.`;return}for(const k in val)delete val[k];if(lp<3)Object.assign(val,pre[lp]);t0=Date.now();note=lp<3?`Preset ${lp+1} is loaded.`:'The factory settings are loaded.'}else note='The knob has no job on this Status screen. Press PAGE until you see Load User Preset, or press MENU.';return}
 const o=st=='menu'?IT[cur]:by(M.quick[qk][qi]);if(st=='quick'){if(!ed)start(o);commit(o);ed=null;st='status';page=0;return}
 if(!ed){start(o);return}commit(o)}
function turn(d,big){if(ddc==2){ub=clamp(ub+d,0,2);return}if(st=='status'){if(page==5)lp=clamp(lp+d,0,3);else note='The knob has no job on this Status screen. Press MENU, INPUT, PROCESSING or OUTPUT first.';return}
 if(st=='quick'){const o=by(M.quick[qk][qi]);if(!ed)start(o);change(o,d,big);return}if(ed)change(IT[cur],d,big);else cur=clamp(cur+d*(big?5:1),0,IT.length-1)}
const quick=k=>{closeMenu();if(st=='quick'&&qk==k)qi=(qi+1)%M.quick[k].length;else{qk=k;qi=0}st='quick';ed=null;start(by(M.quick[k][qi]))};
const closeMenu=()=>{if(st=='menu'){st='status';ed=null;snap=null}},group=()=>{const n=IT[cur].n;return M.GR.findLastIndex(g=>g[0]<=n)};
function pgBtn(){if(st=='status'){page=(page+1)%6;return}if(st=='quick'){qi=(qi+1)%M.quick[qk].length;ed=null;start(by(M.quick[qk][qi]));return}ed=null;const g=(group()+1)%M.GR.length;cur=IT.findIndex(o=>o.n>=M.GR[g][0]);note=`This group is ${M.GR[g][1]}. On the unit the display shows that name while you hold PAGE.`}
function power(){clearTimeout(timer);ddc=0;if(S.pw){if(st=='menu'&&snap){for(const k in val)delete val[k];Object.assign(val,snap);note='The menu was still open, so the last changes are lost. Close the menu before you switch off.'}S.pw=0}else{S.pw=1;t0=Date.now()}st='status';page=0;ed=null;snap=null;msg=''}
function act(a){note='';if(a=='power'){power();return post()}if(a=='ddc'){if(S.pw)power();S.pw=1;ddc=1;ub=0;note='You held INPUT and PROCESSING while switching on. Now push the knob.';return post()}
 const cs=/^sig:(.+)$/.exec(a);if(cs){const k=cs[1]=='now'?get(100):cs[1],l=SIG[k];S.cn[k]=l[(l.indexOf(S.cn[k])+1)%l.length];t0=Date.now();return post()}
 if(!S.pw){note='The unit is off. Press the power button.';return post()}
 if(ddc){if(a.startsWith('turn')||a.startsWith('fast'))turn(+a.slice(5));else if(a=='push'){if(ddc==1)ddc=2;else if(ddc==2){ddc=3;timer=setTimeout(()=>{ddc=4;post()},1800)}}return post()}
 if(a=='unlock'){if(lock){lock=0;msg='';note='The panel is free again.'}else note='The panel is not locked.';return post()}
 if(a=='lock'){if(!lock){lock=1;closeMenu();st='status';ed=null;note='The panel is locked. Only PAGE still works. Hold PANEL LOCK for 2 seconds to release it.'}else msg='lock';return post()}
 if(lock&&a!='page'){msg='lock';return post()}msg='';
 if(a=='menu'){if(st=='menu')closeMenu();else{st='menu';ed=null;snap={...val}}}else if(a=='exit'){if(st=='menu'&&ed)ed=null;else if(st=='menu')closeMenu();else{st='status';ed=null}}
 else if(a=='page')pgBtn();else if(a=='push')push();else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);else if(M.quick[a])quick(a);post()}
function go(n){n=+String(n).replace(/\D/g,'').slice(0,3);const i=IT.findIndex(o=>o.n==n);if(i<0)throw Error('menu '+n);if(!S.pw||ddc){ddc=0;clearTimeout(timer);S.pw=1}lock=0;msg='';if(st!='menu')snap={...val};st='menu';ed=null;cur=i;note=''}
/* ---------- lamps: blinking = [on,off] ---------- */
function sync(){const m=get(260),i=inF(),o=outF()||'',r5=/(50|25)[ipP]/;if(m=='REF Input')return {ref:['on','off']};if(m=='Internal')return {int:'on'};if(m=='Video Input')return {vid:i.ok?'on':['on','off']};return !i.ok||(!!o&&r5.test(i.f)!=r5.test(o))?{int:'on'}:{vid:'on'}}
function lights(){const C=VC.C,L={};if(!S.pw||ddc)return {};if(st=='quick')L[qk]=C.blue;if(st=='menu')L.menu=C.blue;if(lock)L.lock=C.blue;const s=sync();for(const k of ['ref','vid','int'])if(s[k])L[k]=Array.isArray(s[k])?(bl?null:C[k]):C[k];return L}
/* ---------- page ---------- */
const K=(a,t,l='',x)=>`<button class="k" data-a="${a}" data-l="${l}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
$('#a').innerHTML=`<canvas id="lc" width="1512" height="252" role="img" aria-label="Display"></canvas><div class="led"><span>SYNC REFERENCE</span><span><i data-l="ref"></i>REF INPUT</span><span><i data-l="vid"></i>VIDEO INPUT</span><span><i data-l="int"></i>INTERNAL</span></div>
<div class="p3">${K('input','INPUT','input')}${K('proc','PROCESSING','proc')}${K('output','OUTPUT','output')}</div><div class="p5">${K('page','PAGE')}${K('lock','PANEL LOCK','lock')}${K('menu','MENU','menu')}${K('exit','EXIT')}</div><div class="p3">${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div id="why" aria-live="polite"></div>
<div class="two"><div class="mon"><p id="mt"></p><canvas id="c" width="960" height="540" role="img" aria-label="Outgoing picture"></canvas></div><div class="g"><h3>What each output sends</h3><dl class="out" id="ou"></dl></div></div>
<div class="g"><div class="p3">${B('sig:now','','Change the practice signal')}${B('power','Power button')}${B('ddc','Hold INPUT + PROCESSING, switch on')}</div></div>`;
const lx=$('#lc').getContext('2d'),cx=$('#c').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${esc(p<100?"Owner's Manual "+M.label(p):M.label(p))}</a>`).join(' ');
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(!S.pw)h+='<b>Off</b><p>Press the power button to switch the unit on.</p>'+pg(26);
 else if(ddc)h+=['','<b>Changing the DVI-I input</b><p>The display asks for a DVI cable and checks it. Here we pretend that it is connected. Push VALUE.</p>',`<b>Select refresh rate</b><p>Turn VALUE to choose, then push it. ${['Initialize: computer formats, 1080/59.94i and 1080/50i.','59.94p / 59.94i: computer formats, 1080/59.94i, 1080/59.94p and 720/59.94p.','50p / 50i: computer formats, 1080/50i, 1080/50p and 720/50p.'][ub]}</p>`,'<b>Writing</b><p>Leave the DVI cable in while you see this.</p>','<b>Done</b><p>Switch the unit off and on again.</p>'][ddc]+pg(201);
 else if(msg=='lock')h+='<b>Panel lock</b><p>Only PAGE works. Hold PANEL LOCK for at least 2 seconds.</p>'+pg(29);
 else if(st=='status')h+=`<b>${ST[page]}</b><p>${['Top line: chosen input and the format that comes in. Bottom line: the format that goes out.','How loud the incoming sound is. The bars are the example from the manual; there is no sound here.','The same for channels 3 and 4. Our practice signals have no sound there.','How long the sound is delayed, in frames and in milliseconds.','The timecode (TC) and user bit (UB) that go out. D is drop frame, ND non-drop frame.','Turn VALUE to choose a preset, push it to load.'][page]}</p>${pg([29,29,29,29,29,102][page])}`;
 else{const o=st=='menu'?IT[cur]:by(M.quick[qk][qi]),t=M.opts(o);h+=`<b>${o.n}: ${esc(o.name)}</b><p>${esc(o.what)}</p>${o.use?`<p>${esc(o.use)}</p>`:''}${t?`<p class="o">${esc(t)}</p>`:''}<p class="o">${st=='quick'?'Turn VALUE to choose, push it to confirm. Press the same button again for the next line.':ed?'Turn VALUE to change it, push it to keep it. EXIT leaves it as it was.':'Turn VALUE for another line, push it to change this one. PAGE jumps to the next group.'}</p>${pg(o.p)}`}
 if($('#why').innerHTML!=h)$('#why').innerHTML=h}
function outs(){const i=inF(),o=outF(),x=o&&M.OUT[o],R=[],t=get(390)!='Off';if(!S.pw||ddc)return [];const no='No picture';let il=x?x[1]:null;if(x&&get(320)=='32kHz'&&!/^DV/.test(il))il='';
 R.push(['COMPONENT and DVI-I (digital)',x?x[2]:null],['i.LINK',il]);if(SDI)R.push(['HD-SDI OUT',get(480)=='On'&&S.cn.SDI?'SDI input, passed on: '+S.cn.SDI:x?x[0]:null]);return R.map(([n,v])=>[n,v==null?(i.f?'Not stated in the manual':'Not stated: nothing comes in'):v||no])}
function post(q){S.lines=lines();S.dim=get(901);S.con=get(900);const L=S.L=lights();document.querySelectorAll('[data-l]').forEach(b=>{const l=b.dataset.l;if(b.tagName=='I')b.style.background=L[l]||VC.C.dark;else b.style.background=L[l]||''});
 VC.lcd(lx,1512,252,S.lines,S.pw,S.dim,S.con);if(!q){const i=inF(),o=outF();$('#mt').textContent=!S.pw||ddc?'Outgoing picture':`Outgoing picture${o?' in '+o:''}. It stands in for your own picture.`;
 if(!S.pw||ddc){cx.fillStyle='#000';cx.fillRect(0,0,960,540)}else VC.draw(cx,960,540,{f:i.ok?i.f:null,o:o||i.f,sc:get(200),zoom:/PsF/.test(o||'')?100:get(210),h:get(211),v:get(212),gain:[222,223,224].map(get),gam:[230,231,232,233,234,235].map(get),test:get(390)});
 $('#ou').innerHTML=outs().map(([n,v])=>`<div><dt>${esc(n)}</dt><dd class="${/^No/.test(v)?'no':''}">${esc(v)}</dd></div>`).join('');const k=get(100);$('[data-a="sig:now"]').innerHTML=`Signal on ${esc(k)}:<br>${esc(S.cn[k]||'none')}`;
 if(!note&&S.pw&&!ddc&&S.cn[k]&&!i.ok)note=`The input is set to ${i.w}, but ${S.cn[k]} comes in. The manual does not say what you see then. Set the line back to Auto.`;why()}
 parent.postMessage({sim:{state:JSON.parse(JSON.stringify(S)),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden||!S.pw)return;bl=1-bl;const a=JSON.stringify([lines(),lights()]);if(a!=S.last){S.last=undefined;post(1)}},450);
let ht,held=0;document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(a=='lock'&&lock)ht=setTimeout(()=>{held=1;act('unlock')},2000);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,150)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
post();document.fonts?.ready.then(()=>post());window.__sim={S,act,go,post,val,get,lines,lights,outs,outF,inF,pre,get st(){return st},get page(){return page},get cur(){return IT[cur].n},get ed(){return ed},get lock(){return lock},get note(){return note},get ddc(){return ddc},set bl(v){bl=v}};
}
