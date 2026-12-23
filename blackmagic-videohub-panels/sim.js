/* Practice panels. Steps follow the two Videohub manuals. #master, #smart or #clean comes from the page. */
{
const id=['master','smart','clean'].includes(location.hash.slice(1))?location.hash.slice(1):'master',$=q=>document.querySelector(q);
const names=l=>l.flatMap(([t,n])=>[...Array(n)].map((_,i)=>t+' '+(i+1)));
const IN=id=='clean'?names([['Input',12]]):id=='master'?names([['CAM',3],['VTR',2],['EDIT',3]]):names([['CAM',15],['EDIT',12],['VTR',15]]);
const OUT=id=='clean'?names([['Output',12]]):id=='master'?names([['MON',4],['VTR',2]]):['MON 1','MON 2','MON 3','EDIT 1','TECH MON'];
const LAB=['CAM','VTR','MON','CCU','EDIT'],LV=['SDI','SDI 422','422'];
let S;const fresh=()=>({route:OUT.map((_,i)=>i%IN.length),lock:{},dst:0,pend:null,focus:null,filt:null,typed:'',lv:0,menu:null,mon:null,take:true,net:{ip:[192,168,10,150],sub:[255,255,255,0],gw:[192,168,10,1]},say:id=='smart'?'Press a gold destination button first.':'Press DEST to choose a destination.'});S=fresh();
const deck=n=>/^(VTR|EDIT)/.test(n),list=()=>{const A=S.focus=='out'?OUT:IN;return A.map((_,i)=>i).filter(i=>(id!='master'||S.lv==0||deck(A[i]))&&(!S.filt||A[i].startsWith(S.filt+' '))&&(!S.typed||(S.filt?A[i]==S.filt+' '+(+S.typed):A[i].includes(+S.typed))))};
function pick(i){if(S.focus=='out'){S.dst=i;S.pend=null;S.say=`${OUT[i]} now shows ${IN[S.route[i]]}.`+(S.lock[i]?' It is locked.':id=='smart'?' Press a white source button to change it.':' Press SRC to choose a source.');return}
 if(S.lock[S.dst]){S.say=`${OUT[S.dst]} is locked, so its source cannot change.`;return}
 if(S.take){S.pend=i==S.route[S.dst]?null:i;S.say=S.pend==null?`${OUT[S.dst]} already shows ${IN[i]}.`:`Press TAKE to send ${IN[i]} to ${OUT[S.dst]}`+(id=='smart'?'.':', or CLEAR to cancel.')}else{S.route[S.dst]=i;S.pend=null;S.say=`${IN[i]} now goes to ${OUT[S.dst]}.`}}
const lockDst=()=>{const on=S.lock[S.dst]=!S.lock[S.dst];S.pend=null;S.say=`${OUT[S.dst]} is ${on?'locked':'unlocked'}.`};
const rows=()=>S.menu.net?[['IP Address',S.net.ip],['Subnet',S.net.sub],['Gateway',S.net.gw]]:[['Use TAKE',S.take?'On':'Off'],['Network','›']];
function turn(d){const m=S.menu;if(m){if(m.edit!=null){const a=rows()[m.i][1];a[m.edit]=(a[m.edit]+d+256)%256}else if(m.sel){S.take=!S.take}else m.i=Math.max(0,Math.min(rows().length-1,m.i+d));return}
 if(!S.focus){S.say='Press DEST or SRC first, then turn the knob.';return}const L=list();if(!L.length)return;const cur=S.focus=='out'?S.dst:S.pend??S.route[S.dst],j=L.indexOf(cur);pick(L[j<0?0:(j+d+L.length)%L.length])}
function take(){const m=S.menu;if(m){if(!m.net&&m.i==1){S.menu={net:1,i:0,edit:null};S.say='Turn the knob to an entry and press TAKE to change it.';return}
  if(!m.net){m.sel=!m.sel;S.say=m.sel?'Turn the knob to On or Off, then press TAKE.':S.take?'Use TAKE is on: routes wait for TAKE.':'Use TAKE is off: cut bus, routes change at once.';S.pend=null;return}
  m.edit=m.edit==null?0:m.edit==3?null:m.edit+1;S.say=m.edit==null?'Confirmed. Nothing is highlighted any more.':'Turn the knob to change the number, then press TAKE.';return}
 if(S.macro){S.macro=null;S.say='';}
 if(S.pend==null){S.say='There is no route waiting.';return}S.route[S.dst]=S.pend;S.say=`${IN[S.pend]} now goes to ${OUT[S.dst]}.`;S.pend=null;S.filt=null;S.typed='';if(id!='smart')S.focus=null}
function act(a){const hold=a.endsWith('!');if(hold)a=a.slice(0,-1);
 if(a=='reset')S=fresh();else if(a=='TAKE')take();else if(a=='knob+')turn(1);else if(a=='knob-')turn(-1);
 else if(a=='MENU'){if(S.menu){S.menu=null;S.say='Back on the routing display.'}else{S.menu={net:0,i:0,edit:null};S.say='Turn the knob to a setting and press TAKE.'}}
 else if(S.menu)S.say='Press MENU to leave the menu first.';
 else if(a=='DEST'){if(hold){S.focus='out';lockDst()}else if(id=='master'&&S.focus=='out'){S.focus=null;S.say='Idle: the display shows the last route.'}else{S.focus='out';S.pend=null;S.say='Choose a destination'+(id=='master'?' with the buttons or the knob.':' with a number or the knob.')}S.filt=null;S.typed='';if(S.mon)S.mon='out'}
 else if(a=='SRC'){if(S.lock[S.dst])S.say=`${OUT[S.dst]} is locked, so you cannot choose a source.`;else{S.focus='in';S.filt=null;S.typed='';S.say=`Choose a source for ${OUT[S.dst]}.`}if(S.mon)S.mon='in'}
 else if(a=='CLEAR'){S.pend=null;S.filt=null;S.typed='';S.say='Cleared. No route has changed.'}
 else if(a=='VIDEO'){S.mon=S.mon?null:S.focus=='out'?'out':'in';S.say=S.mon?`The display shows the ${S.mon=='out'?'destination':'source'} picture. The manual does not show that screen, so its layout here is taken from the newer Videohub 12G.`:'The display shows the route.'}
 else if(a=='LEVEL'){if(S.focus!='out')S.say='Press DEST first, then LEVEL.';else{S.lv=(S.lv+1)%3;S.filt=null;S.typed='';S.say=['SDI: all SDI equipment.','SDI 422: only SDI equipment that also has a deck control port with the same name.','422: everything with a deck control port.'][S.lv]}}
 else if(id=='smart'){const n=+a.slice(1);if(a[0]=='O'){S.focus='out';pick(n);if(hold)lockDst()}else{S.focus='in';pick(n)}}
 else if(id=='clean'){if(!S.focus)S.say='Press DEST or SRC first.';else pick(+a-1)}
 else if(!S.focus)S.say='Press DEST or SRC first.';
 else if(LAB.includes(a)){S.typed='';S.filt=a;const L=list();if(!L.length){S.filt=null;S.say=`${a} only flashes: nothing with that name can be a ${S.focus=='out'?'destination':'source'} here.`}else{if(L.length)pick(L[0]);S.say=`Only ${a} is listed now. Turn the knob or type its number.`}}
 else{const old=S.typed;S.typed+=a;let L=list();if(!L.length){S.typed=a;L=list()}if(!L.length){S.typed=old;S.say='Nothing matches that number.'}else{pick(L[0]);if(!S.filt&&L.length>1)S.say=`Only names with ${S.typed} are listed. Turn the knob to choose.`}}
 draw()}
const lit=()=>{const l={},f=S.focus;if(id=='smart'){for(let r=0;r<2;r++)for(let c=0;c<24;c++){const k=r+':'+c,t=CP_L[r][c];if(t=='TAKE'){if(S.take)l[k]=S.pend!=null?'r':'';continue}if(c>20){const n=r*3+c-21;l[k]=S.lock[n]?'b':S.dst==n?'G':'g'}else{const n=IN.indexOf(t);l[k]=n==(S.pend??S.route[S.dst])?'w':''}}return l}
 if(id=='clean'){const n=f=='out'?S.dst:f=='in'?S.pend??S.route[S.dst]:-1;if(n>=0)l[n+1]='w'}else{const c=f=='out'?'G':'w';if(S.filt)l['A'+LAB.indexOf(S.filt)]=c;for(const t of S.typed)l[t]=c}
 if(f=='in')l.SRC='w';if(f=='out')l.DEST=id=='master'?'G':'w';if(S.mon)l.VIDEO='w';if(S.menu)l.MENU='w';if(S.pend!=null){l.TAKE='r';l.CLEAR='w'}return l};
const CP_L=[[...Array(15)].map((_,i)=>'CAM '+(i+1)).concat([...Array(6)].map((_,i)=>'EDIT '+(i+1)),'MON 1','MON 2','MON 3'),[...Array(15)].map((_,i)=>'VTR '+(i+1)).concat([...Array(6)].map((_,i)=>'EDIT '+(i+7)),'EDIT 1','TECH MON','TAKE')];
const state=()=>{const n=S.pend??S.route[S.dst],m=S.menu;return{src:IN[n],dst:OUT[S.dst],srcN:n+1,dstN:S.dst+1,focus:S.focus,locked:!!S.lock[S.dst],mon:S.mon,dark:id=='master',old:id=='clean',lv:id=='master'?LV[S.lv]:'',lit:lit(),menu:m&&{t:m.net?'Network':'Settings',rows:rows(),i:m.i,edit:m.edit}}};
const K=(a,t=a,c='')=>`<button type="button" class="k ${c}" data-a="${a}">${t}</button>`,B=(a,t=a)=>K(a,t,'b');
const lcd='<canvas id="lcd" width="840" height="616" role="img" aria-label="Display"></canvas>',kn=B('knob-','Knob left')+B('knob+','Knob right');
$('#a').innerHTML=`<div class="p">`+(id=='clean'?lcd+`<div class="row">${kn}</div><div class="g4">${[0,1,2].map(r=>[0,1,2,3].map(c=>K(''+(r+1+c*3))).join('')+[['SRC','MENU'],['DEST','VIDEO'],['CLEAR','TAKE']][r].map(t=>K(t)).join('')).join('')}</div>`
 :id=='master'?lcd+`<div class="row">${kn}</div><div><h3>Buttons you label yourself</h3><div class="keys">${LAB.map(t=>K(t)).join('')}</div></div><div class="keys">${[...'1234567890'].map(t=>K(t)).join('')}</div><div class="keys">${['LEVEL','DEST','SRC','CLEAR','TAKE'].map(t=>K(t)).join('')}</div>`
 :`<div><h3>Destinations and TAKE</h3><div class="g4">${OUT.map((t,i)=>K('O'+i,t)).join('')}${K('TAKE')}</div></div><div><h3>Sources</h3><div class="g24">${IN.map((t,i)=>K('I'+i,t)).join('')}</div></div>`)
 +`</div><p class="say" id="say" aria-live="polite"></p>${id=='smart'?'<label class="opt" id="tk"><input type="checkbox" checked> Take button enabled (this setting is in Videohub Setup)</label>':''}<div class="wrap"><table><thead><tr><th>Destination</th><th>Shows</th></tr></thead><tbody id="tb"></tbody></table></div>`;
const cls={w:'white',G:'goldon',g:'gold',b:'blue',r:'red'};
function draw(){const l=lit(),set=(a,c,f)=>document.querySelectorAll(`[data-a="${a}"]`).forEach(b=>{for(const x in cls)b.classList.toggle(cls[x],x==c);b.classList.toggle('flash',!!f)});
 if(id=='smart'){OUT.forEach((_,i)=>set('O'+i,S.lock[i]?'b':S.dst==i?'G':'g'));IN.forEach((_,i)=>set('I'+i,i==(S.pend??S.route[S.dst])?'w':'',S.pend==i));set('TAKE',S.pend!=null?'r':'',S.pend!=null);$('#tk input').checked=S.take}
 else{document.querySelectorAll('[data-a]').forEach(b=>{const a=b.dataset.a,k=LAB.includes(a)?'A'+LAB.indexOf(a):a;if(!b.classList.contains('b'))set(a,l[k]||'',(a=='TAKE'||a=='CLEAR')&&S.pend!=null)});const v=$('#lcd');VH_LCD(v.getContext('2d'),v.width,v.height,state())}
 $('#say').textContent=S.say;$('#tb').innerHTML=OUT.map((n,i)=>`<tr><td>${n}${S.lock[i]?' (locked)':''}</td><td>${IN[S.route[i]]}</td></tr>`).join('');post()}
const post=()=>parent.postMessage({sim:{h:document.body.scrollHeight+2,state:state()}},'*');
let t=0,held=false;const canHold=a=>a=='DEST'||(id=='smart'&&a[0]=='O');
addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a;held=false;if(a&&canHold(a))t=setTimeout(()=>{held=true;act(a+'!')},id=='clean'?2000:900)});['pointerup','pointercancel','pointerleave'].forEach(n=>addEventListener(n,()=>clearTimeout(t)));
addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;if(held){held=false;return}act(a)});addEventListener('contextmenu',e=>{if(e.target.closest('[data-a]'))e.preventDefault()});
$('#tk input')?.addEventListener('change',e=>{S.take=e.target.checked;S.pend=null;S.say=S.take?'Routes wait for TAKE.':'A route changes as soon as you press a source.';draw()});
const go={menu:()=>{S.menu={net:0,i:0,edit:null};S.say='Turn the knob to a setting and press TAKE.'},net:()=>{S.menu={net:1,i:0,edit:null};S.say='Turn the knob to an entry and press TAKE to change it.'}};
let tab='a';const show=t=>{tab=t;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==t));$('#a').hidden=t!='a';$('#w').hidden=t!='w';post()};$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)show(b.dataset.tab)};
const jump=g=>{if(g.startsWith('setup:')){const ok=!!SW&&SW.go(g.slice(6));if(ok)show('w');return ok}if(id!='clean'||!Object.hasOwn(go,g))return false;show('a');go[g]();draw();return true};
$('#tabs').hidden=id=='clean';const SW=id=='clean'?null:SETUP_WIN($('#w'),VP_WIN(id,V=>{if(id=='smart'){S.take=V.take;S.pend=null}draw()}),()=>post());
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(!g)return;if(typeof g.act=='string'){show('a');act(g.act)}if(g.go)jump(g.go)});window.__sim={go:jump,S:SW,act,state:()=>S};show('a');
addEventListener('resize',post);document.fonts?.ready.then(draw);draw();
}
