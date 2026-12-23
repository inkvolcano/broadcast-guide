/* Practice panel. Follows the steps in the Videohub manual; #model comes from the page that shows it. */
{
const id=VH_MODELS[location.hash.slice(1)]?location.hash.slice(1):'20x20',M=VH_MODELS[id],rack=M.kind=='rack',$=s=>document.querySelector(s);
const SC=['MON','DECK','EDIT','ATEM','M/VIEW','STREAM','CAM','ST/C','PC','MAC'],NUM='1234567890'.split('');
/* the example names in the manual's pictures of a 10x10, pages 26 and 27; ports above 10 keep a plain number */
const EX=(l,n,d)=>Array.from({length:n},(_,i)=>rack&&l[i]||d+' '+(i+1));
const IN=EX(['DECK 1','DECK 2','DECK 3','DECK 4','EDIT 1','EDIT 2','CAM 1','CAM 2','CAM 3','CAM 4'],M.in,'Input'),OUT=EX(['DECK 1','DECK 2','DECK 3','DECK 4','EDIT 1','EDIT 2','MON 1','MON 2','MON 3','MON 4'],M.out,'Output');
let S;const fresh=()=>({route:OUT.map((_,i)=>i%M.in),lock:{},dst:0,pend:null,focus:null,filt:null,typed:'',menu:null,take:S?.take??true,tk:S?.tk,mon:S?.mon??false,net:S?.net||{dhcp:false,ip:[192,168,24,100],sub:[255,255,255,0],gw:[192,168,24,1]},say:rack?'Press OUT to choose a destination.':'Press an output, then an input.'});S=fresh();
const list=()=>{const A=S.focus=='out'?OUT:IN;return A.map((n,i)=>i).filter(i=>!S.filt||A[i].includes(S.filt))};
const nm=(a,i)=>a[i];
function pick(i){if(S.focus=='out'){S.dst=i;S.pend=null;S.say=`${nm(OUT,i)} now shows ${nm(IN,S.route[i])}.`+(S.lock[i]?' It is locked.':' Press IN to choose a source.')}
 else{if(S.lock[S.dst]){S.say=`${nm(OUT,S.dst)} is locked. Hold OUT to unlock it.`;return}if(S.take&&S.tk?.[S.dst]!==false){S.pend=i==S.route[S.dst]?null:i;S.say=S.pend==null?`${nm(OUT,S.dst)} already shows ${nm(IN,i)}.`:`Press TAKE to send ${nm(IN,i)} to ${nm(OUT,S.dst)}, or CLEAR to cancel.`}else{S.route[S.dst]=i;S.say=`${nm(IN,i)} now goes to ${nm(OUT,S.dst)}.`}}}
const lockDst=()=>{const on=S.lock[S.dst]=!S.lock[S.dst];if(on)S.pend=null;S.say=`${nm(OUT,S.dst)} is ${on?'locked. It keeps its source until you unlock it':'unlocked'}.`};
/* menu: two pages, as in the manual's pictures on pages 11 and 19 */
const rows=()=>S.menu.pg==0?[['Name','Blackmagic Videohub'],['Language','English'],['Software','11.0',1],['Front Panel','Light Appearance'],['Video Monitoring',S.mon?'On':'Off']]:[['Protocol',S.net.dhcp?'DHCP':'Static IP'],['IP Address',S.net.ip],['Subnet Mask',S.net.sub],['Gateway',S.net.gw]];
const openMenu=(pg=0,i=0)=>{S.menu={pg,i,edit:null};S.say='Turn the knob to a setting and press SET.'};
function turn(d){if(S.menu){const m=S.menu;if(m.edit!=null){const a=rows()[m.i][1];a[m.edit]=(a[m.edit]+d+256)%256;return}let n=m.pg*5+m.i+d;n=Math.max(0,Math.min(8,n));m.pg=n>4?1:0;m.i=n%5;S.say=m.pg?'Network settings. Press SET to change the highlighted one.':'Setup. Press SET to change the highlighted one.';return}
 if(!S.focus){S.say='Press OUT or IN first, then turn the knob.';return}const L=list();if(!L.length)return;const cur=S.focus=='out'?S.dst:S.pend??S.route[S.dst],j=L.indexOf(cur);S.typed='';pick(L[(j<0?(d>0?0:L.length-1):(j+d+L.length)%L.length)])}
function set(){const m=S.menu;if(!m){S.say='SET works inside the menu. Press MENU first.';return}if(m.pg==0){if(m.i==4){S.mon=!S.mon;S.say='Video monitoring is '+(S.mon?'on. Press MENU to see the picture.':'off.')}else S.say=['The manual shows the name here but does not say how to change it on the unit. You can change it in Videohub Setup.','The manual only shows English.','This only shows the version number.','The manual does not explain this setting.'][m.i];return}
 if(m.i==0){S.net.dhcp=!S.net.dhcp;S.say=S.net.dhcp?'DHCP: the network gives the router an address.':'Static IP: fill in the address yourself.';return}
 if(S.net.dhcp){S.say='With DHCP the address is filled in automatically. Choose Static IP to change it.';return}m.edit=m.edit==null?0:m.edit==3?null:m.edit+1;S.say=m.edit==null?'Confirmed. Nothing is highlighted any more.':'Turn the knob to change the number, then press SET for the next one.'}
function act(a){const hold=a.endsWith('!');if(hold)a=a.slice(0,-1);
 if(a=='reset')S=fresh();
 else if(!rack){const n=+a.slice(1)-1;if(a[0]=='O'){S.dst=n;if(hold)lockDst();else S.say=`Output ${n+1} shows input ${S.route[n]+1}.`+(S.lock[n]?' It is locked. Hold the button to unlock it.':' Press an input to change it.')}else if(S.lock[S.dst])S.say=`Output ${S.dst+1} is locked. Hold its button to unlock it.`;else{S.route[S.dst]=n;S.say=`Input ${n+1} now goes to output ${S.dst+1}.`}}
 else if(a=='MENU'){if(S.menu){S.menu=null;S.say='Back on the home screen.'}else openMenu()}
 else if(a=='SET')set();else if(a=='knob+')turn(1);else if(a=='knob-')turn(-1);
 else if(a=='mon'){S.mon=!S.mon;S.menu=null;S.say='Video monitoring is '+(S.mon?'on.':'off.')}
 else if(S.menu)S.say='Press MENU to leave the menu first.';
 else if(a=='LOCK')lockDst();
 else if(a=='OUT'&&hold){S.focus='out';lockDst()}
 else if(a=='OUT'||a=='IN'){const f=a.toLowerCase();if(f=='in'&&S.lock[S.dst])S.say=`${nm(OUT,S.dst)} is locked, so you cannot choose a source.`;else{S.focus=S.focus==f?null:f;S.filt=null;S.typed='';S.say=S.focus?`Choose ${f=='out'?'a destination':'a source'} with a number, a shortcut or the knob.`:'Selection is off.'}}
 else if(a=='CLEAR'){S.pend=null;S.filt=null;S.typed='';S.say='Cancelled. Nothing changed.'}
 else if(a=='TAKE'){if(S.pend!=null){S.route[S.dst]=S.pend;S.say=`Done. ${nm(IN,S.pend)} goes to ${nm(OUT,S.dst)}.`;S.pend=null;S.focus=S.filt=null;S.typed=''}else S.say='There is no change waiting.'}
 else if(!S.focus)S.say='Press OUT or IN first.';
 else if(SC.includes(a)){S.filt=S.filt==a?null:a;S.typed='';const L=list();if(!L.length){S.say=`No ${S.focus=='out'?'output':'input'} has ${a} in its name.`;S.filt=null}else S.say=S.filt?`${L.length} ${S.focus=='out'?'output':'input'}${L.length>1?'s':''} with ${a}. Press a number to choose.`:'Showing everything again.'}
 else if(NUM.includes(a)){const L=list();const n=+a||10;if(L[n-1]===undefined){S.say='There is no number '+n+' in this list.';S.typed=''}else{S.typed=a;pick(L[n-1]);if(L.length>10&&!S.filt)S.say+=' For ports above 10, use the knob or a shortcut button.'}}
 draw()}
const lit=()=>{const l={};if(rack){if(S.menu){l.MENU='w';return l}if(S.filt)l[S.filt]='a';if(S.focus)for(const c of S.typed)l[c]='a';if(S.focus=='in')l.IN='a';if(S.focus=='out')l.OUT=S.lock[S.dst]?'b':'a';if(S.pend!=null){l.TAKE='r';l.CLEAR='a'}}else{l['I'+(S.route[S.dst]+1)]='a';l['O'+(S.dst+1)]='a';for(const i in S.lock)if(S.lock[i])l['O'+(+i+1)]='b'}return l};
const state=()=>rack?{lit:lit(),src:IN[S.pend??S.route[S.dst]],srcN:(S.pend??S.route[S.dst])+1,dst:OUT[S.dst],focus:S.focus,locked:!!S.lock[S.dst],mon:S.mon,menu:S.menu&&{t:S.menu.pg?'Network':'Setup',i:S.menu.i-(S.menu.pg?0:Math.max(0,S.menu.i-3)),edit:S.menu.edit,rows:S.menu.pg?rows():rows().slice(Math.max(0,S.menu.i-3)).slice(0,4)},dstN:S.dst+1}:{lit:lit()};
const K=(a,t,c='')=>`<button class="k ${c}" data-a="${a}">${t}</button>`;
$('#a').innerHTML=(rack?`<div class="p"><canvas id="lcd" width="720" height="530" role="img" aria-label="Router display"></canvas><div class="ctl">${K('knob-','Knob left','b')}${K('knob+','Knob right','b')}${K('MENU','MENU','b')}${K('SET','SET','b')}${K('LOCK','LOCK','b')}</div><div class="keys" id="sc">${SC.map(t=>K(t,t)).join('')}</div><div class="keys" id="nu">${NUM.map(t=>K(t,t)).join('')}</div><div class="row">${K('IN','IN')}${K('OUT','OUT')}${K('CLEAR','CLEAR')}${K('TAKE','TAKE','red')}</div></div>`
 :`<div class="p mini"><div><h3>IN</h3><div class="keys" style="grid-template-columns:repeat(${M.in/2},minmax(0,1fr))">${IN.map((_,i)=>K('I'+(i+1),i+1)).join('')}</div></div><div style="flex-grow:.5"><h3>OUT</h3><div class="keys" style="grid-template-columns:repeat(${M.out/2},minmax(0,1fr))">${OUT.map((_,i)=>K('O'+(i+1),i+1)).join('')}</div></div></div>`)
 +`<p class="say" id="say" aria-live="polite"></p>${rack?'<label class="opt" id="tk"><input type="checkbox" checked> Confirm with TAKE (this setting is in Videohub Setup)</label>':''}<div class="wrap"><table><thead><tr><th>Output</th><th>Shows</th></tr></thead><tbody id="tb"></tbody></table></div>`;
function draw(){const c=(a,k,on)=>document.querySelectorAll(`[data-a="${a}"]`).forEach(b=>b.classList.toggle(k,!!on));
 if(rack){SC.forEach(t=>c(t,'on',S.filt==t));NUM.forEach(t=>c(t,'on',S.focus&&S.typed.includes(t)));c('IN','on',S.focus=='in');c('OUT','on',S.focus=='out'&&!S.lock[S.dst]);c('OUT','blue',S.focus=='out'&&S.lock[S.dst]);c('TAKE','flash',S.pend!=null);c('CLEAR','flash',S.pend!=null);c('SET','flash',S.menu);$('#tk input').checked=S.take;const v=$('#lcd');VH_LCD(v.getContext('2d'),v.width,v.height,state())}
 else{IN.forEach((_,i)=>c('I'+(i+1),'white',S.route[S.dst]==i));OUT.forEach((_,i)=>{c('O'+(i+1),'white',S.dst==i&&!S.lock[i]);c('O'+(i+1),'blue',S.lock[i])})}
 $('#say').textContent=S.say;$('#tb').innerHTML=OUT.map((n,i)=>`<tr><td>${n}${S.lock[i]?' (locked)':''}</td><td>${IN[S.route[i]]}</td></tr>`).join('');post()}
const post=()=>parent.postMessage({sim:{h:document.body.scrollHeight+2,state:state()}},'*');
/* a long press counts as holding the button */
let t=0,held=false;const canHold=a=>a=='OUT'||(!rack&&a[0]=='O');
addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a;held=false;if(a&&canHold(a))t=setTimeout(()=>{held=true;act(a+'!')},700)});['pointerup','pointercancel','pointerleave'].forEach(n=>addEventListener(n,()=>clearTimeout(t)));
addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;if(held){held=false;return}act(a)});addEventListener('contextmenu',e=>{if(e.target.closest('[data-a]'))e.preventDefault()});
$('#tk input')?.addEventListener('change',e=>{S.take=e.target.checked;S.tk=null;S.pend=null;S.say=S.take?'Routes wait for TAKE.':'Cut bus: a route changes as soon as you choose a source.';draw()});
const go={setup:()=>openMenu(0,0),lang:()=>openMenu(0,1),sw:()=>openMenu(0,2),panel:()=>openMenu(0,3),mon:()=>openMenu(0,4),network:()=>openMenu(1,0),ip:()=>openMenu(1,1),take:()=>{S.menu=null;$('#tk input').focus();S.say='Untick the box below to skip TAKE.'}};
let tab='a';const show=t=>{tab=t;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==t));$('#a').hidden=t!='a';$('#w').hidden=t!='w';post()};$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)show(b.dataset.tab)};
const jump=g=>{if(g.startsWith('setup:')){const ok=!!SW&&SW.go(g.slice(6));if(ok)show('w');return ok}if(!Object.hasOwn(go,g))return false;show('a');go[g]();draw();return true};
/* what you save in the setup program also counts on the panel */
const SW=SETUP_WIN($('#w'),VH_WIN(id,M,IN,OUT,V=>{V.in.n.forEach((n,i)=>IN[i]=n);V.out.n.forEach((n,i)=>OUT[i]=n);if(rack){S.take=V.out.on.some(x=>x);S.tk=V.out.on;S.mon=V.mon;S.net.dhcp=V.dhcp==0;for(const k of['ip','sub','gw'])if(V[k].every(x=>x!==''))S.net[k]=[...V[k]];S.pend=null}draw()}),()=>post());
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(!g)return;if(typeof g.act=='string'){show('a');act(g.act)}if(g.go)jump(g.go)});window.__sim={go:jump,S:SW,act,state:()=>S,IN,OUT};show('a');
addEventListener('resize',post);document.fonts?.ready.then(draw);draw();
}
