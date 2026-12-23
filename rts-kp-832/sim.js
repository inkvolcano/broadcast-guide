/* Working copy of the KP-832 and KP-632. Behaviour follows the user manuals; the names on the keys come from the maker's product photos. */
(()=>{
const id=(location.hash.slice(1)||'k8').split('/')[0],six=id=='k6',MAN='https://products.rtsintercoms.com/download/'+(six?'98184':'98188'),PG=p=>six?KP8M.P6(p):p;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const st=KP8.start(id),V={},N2=st.k.length,n=N2/2;
let nav=null,dir='talk',said=null,hs=false,muted=false,src='',v={Speaker:9,Headset:9,ICOM:9},func=false,seq='',mode=null,held=null,view=null,msg=null,msgT=0,test=0,meter=false,dial='';
const callers=[];let ci=0;const WHO=['ANDY12','DAN456']; // names from the drawing in the EKP-632 installation guide
st.k.forEach(k=>{k.l=0;k.t=''});
const sp=i=>st.k[i].sp,each=f=>st.k.forEach((k,i)=>k.sp||f(k,i)),none='-'.repeat(st.w);
const top=()=>nav&&nav[nav.length-1],path=()=>nav.slice(1).map(q=>q.n.n).join('|'),kids=q=>q.n.k||(q.n.c?q.n.c.map(o=>({n:o,o:1})):q.n.list?(q.sel?q.n.list.map(l=>({n:l[0],w:l[1],lv:1})):null):q.n.grp?[1,2,3,4].map(i=>({n:'Group '+i,g:i})):null);
const val=q=>V[path()]??q.n.d,say=(t,w,p,how)=>{said={t,w,p,how}};
function clearView(){if(test){st.k.forEach((k,i)=>{k.l=0;k.t=i==n-1&&hs?'g':''});msg=null}view=null;test=0;meter=false;st.off=0;each(k=>{delete k.txt;delete k.m});}
function leave(){nav=null;mode=null;msg=null;func=false;seq='';clearView();said=null}
function flash(t,after){msg=t;clearTimeout(msgT);msgT=setTimeout(()=>{msg=null;after&&after();render()},1600)}
function open(nd){const q={n:nd,i:0};nav.push(q);const l=kids(q);if(nd.c)q.i=Math.max(0,nd.c.indexOf([].concat(val(q)??[])[0]));if(nd.tap)mode={tap:nd.tap,node:nd};if(nd.x)show(nd);if(nd.dial)dial='';if(!l&&nd.list)q.pick=1}
function start(r){if(nav||mode)leave();nav=[{n:r,i:0}];said=null}
const TY=['P-P','PL','ISO'];
function show(nd){const x=nd.x;view=x;if(x=='types')each(k=>k.txt=/^-/.test(k.a)?none:k.ty||'');if(x=='matrix')each(k=>k.txt=/^-/.test(k.a)?none:'LOCL');if(x=='empty')each(k=>k.txt=k[/2/.test(nd.n)?'l2':'ls']||none);if(x=='test'){test=1;each(k=>k.txt='%'.repeat(st.w))}if(x=='off')st.off=1;if(x=='meter')meter=true;if(x=='done')each(k=>delete k.gain);
 if(x=='reset'){for(const k in V)delete V[k];each(k=>{delete k.g;delete k.gm;k.solo=k.chime=0})}if(x=='pages')seqPages()}
let pg=['2','1'],pgT=0; // which setup page sits on the top row and on the bottom row in this practice copy
function seqPages(){let j=0;const f=()=>{msg=j==0?'MN-'+pg[1]:'X1-'+pg[0];render()};f();clearTimeout(pgT);pgT=setTimeout(()=>{if(view!='pages')return;j=1;f()},1500)}
const shown=()=>{const q=top();if(!q)return null;if(msg)return msg;if(mode&&mode.show)return mode.show;const nd=q.n;if(q.pick)return '';if(nd.tap)return nd.tap=='group'?(mode&&mode.master!=null?'Tap Slaves':'Tap Master'):'Tap Key';if(nd.dial)return q.st==1?'A-Dial #'+q.i1:dial||'Phone#?';if(nd.x)return {done:'Done',id:null,ver:null,list:null,'Cancel?':'Cancel?'}[nd.x]===undefined?(view=='empty'?nd.n:''):({done:'Done','Cancel?':'Cancel?'})[nd.x]||'';if(nd.v)return nd.v;const l=kids(q);return l?l[q.i].n:nd.n};
/* ---------- keypad ---------- */
function move(d){const q=top();if(mode&&mode.tap=='gain'&&mode.k)return say('Key volume','The arrows change how loud you hear this key. The manual does not give the range or the steps.',50);if(!q)return;const nd=q.n;if(nd.dial&&q.st==1){q.i1=Math.max(1,q.i1+d);return}if(nd.v)return say(nd.n,nd.w+' The arrows change it. The manual does not give the size of one step, so the value stays as it is here.',nd.p);const l=kids(q);if(l)q.i=(q.i+d+l.length)%l.length}
function enter(k){const q=top();if(!q||msg)return;const nd=q.n;
 if(nd.dial){if(!q.st){if(k=='pgm')return say('Not PGM here','The manual warns: press FWD after the number, not PGM.',51);if(!dial)return say('Type a number first','Use the number keys.',51);q.st=1;q.i1=1;return}if(k=='pgm')flash('#'+String(q.i1).padStart(2,'0')+' Saved',back);return}
 if(q.pick){q.pick=0;q.sel=1;q.i=0;return}
 if(nd.x=='Cancel?')return back();
 if(nd.v)return back();
 const l=kids(q);if(!l)return;const it=l[q.i];
 if(it.lv){nav.push({n:{n:it.n,w:it.w,p:48,tap:'assign'},i:0});mode={tap:'assign',lv:it.n};return}
 if(it.g){const ls=st.k.filter(a=>a.g==it.g||a.gm==it.g);each(a=>a.m=a.gm==it.g?'r':a.g==it.g?'g':'');view='group';if(!ls.length)say('Group '+it.g,'No keys are in this group yet. Make one in Key Option, Key Groups.',52);return}
 if(it.o){const p=path();if(nd.m){const a=V[p]=[].concat(val(q)||[]).slice(),i=a.indexOf(it.n);i<0?a.push(it.n):a.splice(i,1)}else V[p]=it.n;if(p=='Service|Disply Dim'){if(it.n=='Displ Off'||it.n=='Scr Saver'){st.off=1;delete V[p]}else st.dim={Dim:.6,Normal:.85,Bright:1,Maximum:1}[it.n]}return}
 open(it)}
function back(){const q=top();if(!q)return;clearView();mode=null;msg=null;if(q.sel){q.sel=0;q.pick=1;return}if(q.n.dial&&q.st){q.st=0;return}nav.pop();if(nav.length<1)nav=null}
const REQ={1:'ID',2:'LEV2',3:'LSTN',0:'TEST',7:'TONE',8:'EPNL'};
function key(b){said=null;if(st.off){st.off=0;leave();return}
 if(test&&b!='clr'){msg=KP8.KEYS.flat().find(k=>k[0]==b)[1].replace('|',' ');return}
 if(b=='menu'){start(KP8M.root);return}
 if(b=='clr'){if(top()?.n.dial&&!top().st){seq=seq=='clr'?'':'clr';if(seq)return}if(nav||mode||func)leave();else say('CLR','Quits whatever you were doing on the panel and brings back the normal display.',[45,50]);return}
 if(b=='vol'){const o=hs?'Headset':'Speaker';src=src?'':'ICOM';say('VOL SEL','Chooses what the volume knob changes. '+(src?'ICOM is the sound that comes in from the matrix.':'Now it is the '+o.toLowerCase()+' again.')+' AUX1 and AUX2 only appear with the optional connector module. After about a minute it goes back by itself.',25);return}
 if(b=='fwd'||b=='pgm'){if(mode&&mode.page!=null){mode={tap:'page',num:mode.page};return}if(nav)return enter(b);if(b=='fwd')return say('FWD','Opens a menu or an item, just like PGM.',45);return say('PGM','Confirms the item in the window, or ends a key sequence.',45)}
 if(b=='back'){if(nav)back();else say('BACK','Goes back one step in a menu.',45);return}
 const q=top();if(q&&q.n.dial&&!q.st){if(seq=='clr'&&b=='9'){seq='9';return}if(seq=='9'&&b=='9'){seq='';dial+=' pause ';return}dial+=b;return}
 if(nav&&b=='6')return move(-1);if(nav&&b=='9')return move(1);
 if(mode&&mode.req){mode=null;func=false;if(b=='6'||b=='9'){nav=[{n:KP8M.req,i:b=='9'?0:KP8M.req.k.length-1}];return}const r=REQ[b];if(r){nav=[{n:KP8M.req,i:0}];open(KP8M.req.k.find(k=>k.n==r))}else leave();return}
 if(func){func=false;if(b=='8'){mode={req:1};say('FUNC, DISPLAY','Now press a number, or scroll with the arrow keys. 1 port number, 2 level 2, 3 listen, 0 test, 7 tone, E-PNL setup pages.',[37,38,39]);return}if(b=='7'){mode={copy:1};say('FUNC, EX COPY','Tap the key to copy from, then the key to copy to.',42);return}
  say('FUNC, '+{1:'SLIST',2:'IFB',3:'ISO',4:'RELAY',5:'TYPE',6:'\u2191',9:'\u2193\u2193',0:'FUNC'}[b],{1:'Starts putting a special list on a key by its number.',2:'Starts putting an IFB on a key by its number.',3:'Starts putting a camera ISO on a key by its number.',4:'Starts putting a relay on a key by its number.',5:'Scrolls through the types of assignment.',6:'Scrolls through the intercom systems.',9:'Scrolls through the intercom systems.',0:''}[b],[41,43]);return}
 if(mode&&mode.epnl){if(/[0-4]/.test(b)){mode={page:b};say('E-PNL '+b,b=='0'?'Press PGM, then a key in the row that must lose its setup page. The bottom row always keeps one.':'Press PGM, then a key in the row that must get setup page '+b+'.',40)}return}
 if(b=='0'){func=true;say('FUNC','Press it first, then another key, to use the lower word on that key.',[37,41]);return}
 if(b=='8'){mode={epnl:1};say('E-PNL','Puts another setup page on a row of keys. Press 1 to 4, then PGM, then a key in that row. 0 takes the page away.',40);return}
 if(b=='7'){if(callers.length){mode={copy:1,from:{a:callers[0]}};say('COPY CW','Tap the key that must get this caller.',42)}else say('COPY CW','Copies the caller in the call waiting window to a key. There is no caller now. Use the button Simulate a call.',42);return}
 say({1:'NUM',2:'PL',3:'AUTO',4:'PHONE',5:'PREFIX',6:'\u2191\u2191',9:'\u2193\u2193'}[b],{1:'Starts putting an intercom port on a key by its number: NUM, the number, PGM, then the key.',2:'Starts putting a party line on a key by its number: PL, the number, PGM, then the key.',3:'Starts putting an automatic function on a key: AUTO, 1 to 7, PGM, then the key. 1 auto listen, 2 auto follow, 3 auto mute, 4 auto reciprocal, 5 all call, 6 dim, 7 auto table.',4:'Starts and ends dialling. Only with a telephone interface on one of the keys.',5:'Scrolls through names by their first letters.',6:'Scrolls through a list of names in the call waiting window.',9:'Scrolls through a list of names in the call waiting window.'}[b],b=='4'?[33,34,35]:b=='5'||b=='6'||b=='9'?43:41)}
/* ---------- lever keys ---------- */
function hdKey(up){if(test)return;if(up){muted=!muted;say('Mic Mute','Switches the microphone off and on again. While it is off nobody hears you, and the window alternates between SPKR or HDST and MUTE.',29)}else{hs=!hs;src='';st.k[n-1].t=hs?'g':'';say('Hdst Sel.','Changes between the headset and the speaker. The Headset light is on while the headset is selected.',25)}}
function cwKey(up,down){if(nav&&up)return say('Call waiting key','Tap it up to clear names before you open the menu.',45);if(up){callers.shift();st.k[N2-1].t=callers.length>1?'r':'';st.k[N2-1].blink=callers.length>1;say('Clear a caller','Tapping the key up removes the name from the window. The next caller then comes up.',30)}else{if(down&&callers.length){st.k[N2-1].t='g';st.k[N2-1].blink=0}say('Answer a caller',callers.length?'Hold the key down while you talk to the name in the window.':'Nobody has called yet. Use the button Simulate a call.',30)}}
function tapKey(i,up){const k=st.k[i],nd=mode.node,r=i<n?0:1;
 if(mode.copy){if(!mode.from){mode.from={a:k.a,ls:k.ls,l2:k.l2};say('Copy '+k.a,'Now tap the key to copy to.',42)}else{Object.assign(k,mode.from);mode=null;say('Copied','The name is now above the key.',42)}return}
 const t=mode.tap;
 if(t=='assign')return say('Tap Key','On the real panel the chosen name now appears above this key. The manual gives no list of names, so nothing changes here. Tap down for talk, up for a listen-only key.',48);
 if(t=='auto'){const a={AutoFollow:'AF','Auto Listn':'AL','Auto Mute':'AM','Auto Recip':'AR','All Call':'AC',Dim:'DIM'}[nd.n];if(!!nd.up!=up)return say(nd.n,nd.up?'Tap this one up: it belongs to the listen side.':'Tap this one down: it belongs to the talk side.',50);if(a=='AC')k.a='AC';else if(a=='DIM')k.l2='DIM';else k.ls=a;return}
 if(t=='gain'){mode.k=k;return say('Key volume','On the real panel the level of this key now shows in the call waiting window. The arrows change it. The manual gives no numbers for it.',50)}
 if(t=='page'){const p=mode.num??(nd.n=='Clear Page'?'0':nd.n.slice(-1));if(p!='0'&&pg[1-r]==p)say('Page '+p+' is in use','The same page cannot be on two rows. Clear or change the other row first.',40);else if(p=='0'&&r)say('Bottom row','The bottom row is the main row and always keeps a page.',40);else{pg[r]=p;say(p=='0'?'Page cleared':'Setup page '+p,(r?'The bottom':'The top')+' row now uses '+(p=='0'?'no page':'page '+p)+'. On the real panel its other names appear; here they stay as they are.',[40,51])}if(!nav)mode=null;return}
 if(t=='chime'){k.chime=!k.chime;return}
 if(t=='solo'){const on=k.solo;each(a=>a.solo=0);k.solo=!on;return}
 if(t=='group'){const g=nd.g;if(mode.master==null){each(a=>{if(a.gm==g&&a!=k){a.gm=0;each(b=>{if(b.g==g)b.g=0})}});k.gm=g;mode.master=i}else if(i!=mode.master)k.g=k.g==g?0:g;return}
 if(t=='pick'){k.pick=!k.pick}}
function press(i){const k=st.k[i],up=dir=='listen';msg=null;
 if(st.off){st.off=0;leave();return}
 if(test){if(i==n-1)return;if(up)k.l='r';else{k.t='r';if(k.sp)st.cwt='OK';else k.txt='OK'}render();return}
 if(k.sp){k.sp=='vs'?hdKey(up):cwKey(up,1);held=k.sp=='cw'&&!up?{cw:1}:null;render();return}
 if(mode&&(mode.tap||mode.copy)){tapKey(i,up);render();return}
 if(/^-/.test(k.a)){say('Empty key','Dashes mean that this key has no talk or listen assignment.',26);render();return}
 const f=up?'l':'t',was=!!k[f];if(f=='t'&&k.ls=='AR')k.l='g';k[f]='g';held={k,f,was,t:Date.now()};
 if(f=='t'){if(k.ls=='AL')k.l='g';if(k.ls=='AM')k.l=0;if(k.a=='AC')for(let j=i-1;j>=(i<n?0:n)&&st.k[j].a!='AC';j--)if(!sp(j)&&!/^-/.test(st.k[j].a))st.k[j].t='g';if(k.solo&&!was)each(o=>{if(o!=k){o.was=[o.l,o.t];o.l=0;o.t=''}});if(k.gm)each(o=>{if(o.g==k.gm)o.t='g'})}
 say(up?'Listen':'Talk',up?'You now hear '+k.a+'. The upper light is green while listen is on.':'Tap to stay on, hold to talk only for as long as you hold. The lower light is green while '+k.a+' can hear you.',up?[28]:[27,28]);render()}
function release(){if(!held)return;const h=held;held=null;if(h.cw){st.k[N2-1].t=callers.length>1?'r':'';st.k[N2-1].blink=callers.length>1;render();return}if(h.was||Date.now()-h.t>500){h.k[h.f]='';if(h.f=='t'){if(h.k.ls=='AL')h.k.l='';if(h.k.solo)each(o=>{if(o.was){[o.l,o.t]=o.was;delete o.was}});if(h.k.gm)each(o=>{if(o.g==h.k.gm)o.t=''})}}render()}
function call(){if(callers.length>1){say('Two callers are waiting','Clear one first by tapping the call waiting key up.',30);return}if(nav)leave();callers.push(WHO[callers.length?1-WHO.indexOf(callers[0]):0]);st.k[N2-1].blink=callers.length>1;st.k[N2-1].t=callers.length>1?'r':'';say('A call comes in',callers.length>1?'A second caller waits behind the name in the window. The call waiting light flashes red.':'The name shows in the call waiting window, because this caller is not on one of your keys. Normally only such callers show there.',30)}
function vol(d){const s=src||(hs?'Headset':'Speaker');v[s]=Math.max(0,Math.min(20,v[s]+d));say('Vol.','Changes the '+{Speaker:'speaker',Headset:'headset',ICOM:'sound from the matrix'}[s]+'. The manual gives a range of 52 dB, but not how much one bar is.',[25,66])}
function goTo(p){leave();start(KP8M.root);for(const s of p.split('|')){const q=top(),l=kids(q),i=l?l.findIndex(k=>k.n==s):-1;if(i<0)break;q.i=i;open(l[i])}}
/* ---------- draw ---------- */
const nice=s=>String(s||'').toUpperCase().replace(/DB\b/g,'dB');
function strip(){const T=$('#txt'),q=top();if(!q){T.hidden=true;return}T.hidden=false;const nd=q.n,s=shown(),l=msg||nd.tap?null:kids(q),cur=[].concat((nd.c?val(q):null)??[]),mk=o=>cur.includes(o.n)?'\u2666 ':'';
 const un=!s&&!l,why={types:'The key displays now show the type of each assignment. The names here come from a product photo, so their types are not known.',matrix:'Without trunking every key belongs to LOCL, the local system.',empty:'The key displays now show these assignments. None are known here until you add one.',list:'A list of names would show here.',id:'The port number would show here.',ver:'The version number would show here.',off:'The displays are off. Press any key.',test:'Every key display shows %. Press a key down: it shows OK. The keypad names show here.',tone:'The test tone is on. CLR stops it.',meter:'The bars now follow this source, for about a minute.',nodoc:'The manual does not explain this item.',nopic:'The manual describes this in words only.',reset:'The manual does not say what shows here.',save:'The manual does not say what shows here.',pages:'MN is the bottom row, X1 the top row.'}[nd.x]||(q.pick?'A list of names would show here. The arrows go through it. Press PGM to choose one.':nd.k&&0||'');
 T.innerHTML=`<small>Call waiting window${nav.length>1||nd!=KP8M.root?', '+esc((nav[0].n.n+(path()?' > '+path().replace(/\|/g,' > '):''))):''}</small><b>${s?esc((l?mk(l[q.i]):'')+nice(s)):un?'&nbsp;':''}</b>${why?`<small>${esc(why)}</small>`:''}${l?`<div>${l.map((o,i)=>`<button data-pick="${i}"${i==q.i?' class="h"':''}>${mk(o)}${esc(nice(o.n))}</button>`).join('')}</div>`:''}`;const h=T.querySelector('.h'),w=T.querySelector('div');if(h&&w)w.scrollTop=Math.max(0,h.offsetTop-w.offsetTop-50)}
let last='',tick=0;
function lcd(){const s=hs?'Headset':'Speaker';st.vs=(src||(muted&&tick?'MUTE':muted?(hs?'HDST':'SPKR'):s)).slice(0,Math.max(st.w,7));st.cw=nav||test?(st.cwt||''):(callers[0]||none).slice(0,st.w).padEnd(st.w);if(!test)st.cwt='';st.v=meter?0:v[src||s];
 const out={...st,tick,k:st.k.map((k,i)=>{const o={...k};if(k.m!=null&&view=='group')o.l=o.t=k.m;else if(mode&&mode.tap=='chime'&&!k.sp)o.l=o.t=k.chime?'r':'';else if(mode&&mode.tap=='solo'&&!k.sp)o.l=o.t=k.solo?'r':'';else if(mode&&mode.tap=='pick'&&!k.sp)o.l=o.t=k.pick?'r':'';else if(mode&&mode.tap=='group'&&!k.sp)o.l=o.t=mode.master!=null&&k.gm==mode.node.g?'r':mode.master!=null&&k.g==mode.node.g?'g':'';return o})};return out}
function explain(){if(said)return said;const q=top();if(q){const nd=q.n,l=nd.tap?null:kids(q),it=l&&l[q.i];let w=it&&it.w||nd.w,p=it&&it.p||nd.p;for(let i=nav.length-1;i>=0&&!w;i--){w=nav[i].n.w;p=p||nav[i].n.p}const how=nd.tap?(nd.tap=='assign'?'Tap a key above.':nd.up?'Tap a key up. Set the switch above to Listen first.':'Tap a key above. CLR leaves.'):it&&it.o?(nd.m?'PGM switches it on or off. The mark shows what is on.':'PGM chooses it. The mark shows what is chosen.'):l?'\u2193\u2193 and \u2191\u2191 scroll. FWD or PGM opens. BACK goes back, CLR leaves.':'BACK goes back, CLR leaves.';return {t:it?it.n:nd.n,w:w||'',p:p||45,how}}
 return {t:'Try the panel',w:'Press MENU to open the menu, or tap a key to talk. Every step is explained here.',p:[28,45]}}
function render(){const o=lcd();[0,1].forEach(i=>{const c=$('#d'+i);KP8.draw(c.getContext('2d'),c.width,c.height,o,i)});const m=$('#bars');KP8.meter(m.getContext('2d'),m.width,m.height,o.v);strip();
 document.querySelectorAll('[data-key]').forEach(b=>{const k=o.k[+b.dataset.key],a=k.blink&&tick&&k.t;const f=(x,c)=>x=='r'?'#ff5a3c':x?'#a9ee2e':'#4a5051';b.style.setProperty('--l',f(k.l));b.style.setProperty('--t',a?'#4a5051':f(k.t))});
 document.querySelectorAll('[data-k] canvas').forEach(c=>KP8.legend(c.getContext('2d'),c.width,c.height,ALL.find(q=>q[0]==c.parentNode.dataset.k)));
 const e=explain(),h=`<h3>${esc(e.t)}</h3><p>${esc(e.w)}</p>${e.how?`<p><small>${esc(e.how)}</small></p>`:''}<p><small>Manual: ${[...new Set([].concat(e.p).map(PG))].map(p=>`<a href="${MAN}#page=${p}" target="_blank" rel="noopener">page ${p}</a>`).join(', ')}</small></p>`;if(h!=last)$('#say').innerHTML=last=h;
 document.querySelectorAll('[data-dir]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dir==dir));
 parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:o}},'*')}
const ALL=KP8.KEYS.flat(),row=o=>`<div class="r" style="--n:${n/2}">${[...Array(n/2)].map((_,i)=>{const j=o+i,s=st.k[j].sp;return `<button class="kk${s?' g':''}" data-key="${j}" aria-label="${s=='vs'?'Mic Mute and Hdst Sel. key':s?'Call waiting key':'Key '+(j+1)}"><i></i></button>`}).join('')}</div>`;
const disp=i=>`<div class="d">${row(i*n/2)}<canvas id="d${i}" width="1402" height="229" role="img" aria-label="${i?'Right':'Left'} display"></canvas>${row(n+i*n/2)}</div>`;
$('#a').innerHTML=`<div class="bar"><button data-a="menu">Open the menu</button><button data-a="call">Simulate a call</button><button data-a="exit">Leave the menu</button></div>
<div class="p">${disp(0)}${disp(1)}<div id="txt" class="txt" hidden></div><div class="dir" role="group" aria-label="Which way you push a lever key">A tap on a lever key means: ${[['talk','Down (talk)'],['listen','Up (listen)']].map(([d,t])=>`<button data-dir="${d}">${t}</button>`).join('')}</div>
<div class="low"><div class="pad">${KP8.KEYS.map(r=>r.map(e=>`<button data-k="${e[0]}" aria-label="${esc([e[1].replace('|',' '),e[2],e[3]].filter(Boolean).join(', '))}"><canvas width="112" height="112"></canvas></button>`).join('')).join('')}</div><div class="kn"><span>Vol.</span><div class="kb"><button data-turn="-1" aria-label="Volume down">−</button><button data-turn="1" aria-label="Volume up">+</button></div><canvas id="bars" width="520" height="45" role="img" aria-label="Volume bars"></canvas></div></div></div><p class="note">Same keys as on the real panel, moved together to fit this page. The 3D model shows their real places. The names come from a product photo of the maker. The menu shows in the display above the call waiting key. The manual does not picture how it looks there, so its words are written in the white box.</p><div class="say" id="say" aria-live="polite"></div>`;
const act=a=>{const [t,x]=a.split(':');if(t=='key')key(x);if(t=='menu')start(KP8M.root);if(t=='call')call();if(t=='exit'){leave();said=null}if(t=='mute')hdKey(true);if(t=='hs')hdKey(false);if(t=='cwup')cwKey(true);if(t=='vol')vol(+x);if(t=='seq')x.split(',').forEach(key);if(t=='talk'||t=='listen'){if(nav||mode)leave();const d=dir;dir=t;press(+x);dir=d;release()}render()};
const P=e=>e.target.closest('button');
document.addEventListener('pointerdown',e=>{const b=P(e);if(b&&b.dataset.key!=null){b.setPointerCapture(e.pointerId);press(+b.dataset.key)}});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,release);
document.addEventListener('click',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.key!=null){if(!e.detail){press(+d.key);release()}return}if(d.k)key(d.k);else if(d.dir)dir=d.dir;else if(d.turn)vol(+d.turn);else if(d.pick){const q=top();q.i=+d.pick;said=null;enter('pgm')}else if(d.a)return act(d.a);render()});
addEventListener('keydown',e=>{const m={ArrowUp:'6',ArrowDown:'9',Escape:'clr',ArrowRight:'fwd',ArrowLeft:'back'}[e.key];if(m&&nav){e.preventDefault();key(m);render()}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){goTo(g.go);render()}});
setInterval(()=>{if(muted||st.k.some(k=>k.blink)){tick^=1;render()}else if(tick){tick=0;render()}},600);
addEventListener('resize',render);render();document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(render);
window.__sim={act,goTo,st,V,render,top:()=>top()?.n.n,shown,press,release,dir:d=>dir=d,nav:()=>nav}})();
