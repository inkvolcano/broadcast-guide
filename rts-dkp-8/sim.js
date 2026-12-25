/* Working copy of the RTS DKP-8, DKP-12 and KP-12. Behaviour follows the user manual F.01U.193.243 Rev. 11, printed p. 11 to 54. */
(()=>{
const id=(location.hash.slice(1)||'p8').split('/')[0],q=K12.kind(id),MAN='https://products.rtsintercoms.com/download/98094#page=';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),DASH='----',CALLER=['NEWS','PROD','ROME','XMTR'];
const PH=a=>/^TEL/.test(a)?'tel':a=='RDL'?'rdl':/^ADL/.test(a)?'adl':'',blank=()=>({a:'',ls:'',l2:''}),fresh=()=>K12.start(id).k.map(k=>({a:k.d,ls:'AL',l2:'',ph:PH(k.d)}));
const st=K12.start(id),V={},ROOT=K12M(id),pages={1:fresh(),2:null,3:null,4:null};for(const p of [2,3,4])pages[p]=Array.from({length:q.n},blank);
let K=pages[1],page=1,nav=null,ti=0,mode=null,said=null,msg=null,msgT=0,held=null,selHeld=0,tick=0,calls=[],flashCall=null,dial=null,tim=0,code='',locked='',power=0,vTap=0,dimSet=null;
const say=(t,w,p,how)=>{said={t,w,p,how}},cur=()=>nav&&nav[nav.length-1],path=()=>nav?nav.slice(1).map(a=>a.n.n).join('|'):'';
const PORTS=()=>[...new Set(pages[1].map(k=>k.a).filter(a=>a&&!/^(RDL|ADL)/.test(a)))],inMenus=()=>!!nav&&nav.some(a=>a.n.n=='MENUS');
/* ---------- what the SELECT knob goes through ---------- */
const topL=()=>[ROOT.k[0],...calls.map(n=>({n,call:1,p:20,w:'A name from the call list: the last four that called you or that you chose. Hold SELECT to talk.'})),...(K.some(k=>k.ph&&k.t)?[{n:'HANG UP',do:'hang',p:18,w:'Ends the telephone call. Tap SELECT, then the telephone key.'}]:[]),...ROOT.k.slice(1).map(n=>n.n=='MENUS'&&locked?{...n,n:'(MENUS)'}:n)];
const opts=a=>a.l||(a.n.k?a.n.k:a.n.c?a.n.c.map(o=>({n:o,o:1})):null);
const key=()=>path();
function flash(t,ms,f){msg=t;clearTimeout(msgT);msgT=setTimeout(()=>{msg=null;f&&f();render()},ms||1500)}
function stars(ms,f){st.star=1;msg='********';clearTimeout(msgT);msgT=setTimeout(()=>{st.star=0;msg=null;f&&f();render()},ms||1400)}
function home(){nav=null;mode=null;ti=0;dial=null;code='';msg=null;clearTimeout(msgT);st.star=0;selHeld=0}
function open(n){const a={n,i:0};if(n.c)a.i=Math.max(0,n.c.indexOf(V[[path(),n.n].filter(Boolean).join('|')]??n.d));if(n.num)a.v=V[[path(),n.n].filter(Boolean).join('|')]??n.num[2];(nav=nav||[{n:ROOT,i:ti}]).push(a);return a}
function clean(){mode=null;st.star=0}
function back(){if(dial){dial=null;return}if(!nav){ti=0;return}clean();nav.pop();if(nav.length<2)nav=null}
/* ---------- SELECT ---------- */
function turn(d){said=null;if(msg&&!st.star){msg=null;clearTimeout(msgT)}if(st.star)return;
 if(dial&&dial.l){dial.i=(dial.i+d+dial.l.length)%dial.l.length;return}
 if(!nav){const l=topL();flashCall=null;ti=(ti+d+l.length)%l.length;return}
 const a=cur(),n=a.n;
 if(n.num){a.v=Math.max(n.num[0],Math.min(n.num[1],a.v+d));return}
 if(n.do=='dim'){a.v=Math.max(1,Math.min(16,(a.v??16)+d));return}
 if(mode&&mode.lvl!=null)return say('LEVEL','The knob changes how loud you hear this key. The manual does not say how the value looks, so the window stays empty here.',23);
 if(mode&&mode.t=='test'){a.cnt=(a.cnt||0)+d;return say('TEST PNL','The number goes up or down by one for every click of the knob.',54)}
 if(mode&&mode.t=='mod'&&!mode.sel){mode.m=Math.max(1,Math.min(16,mode.m+d));return}
 if(mode&&mode.sel){mode.pn=(mode.pn+d+4)%4;return}
 if(mode&&mode.t=='puse'){mode.i=(mode.i+d+4)%4;return}
 const l=opts(a);if(l&&l.length)a.i=(a.i+d+l.length)%l.length}
function tap(){said=null;if(st.star)return;if(msg){msg=null;clearTimeout(msgT)}
 if(dial&&dial.l)return dialPick(dial.l[dial.i]);
 if(!nav){const l=topL(),it=l[ti];flashCall=null;if(!it||it.do=='none')return say(DASH,ROOT.k[0].w,20);if(it.call)return say(it.n,'Hold SELECT to talk to '+it.n+'.',16);nav=[{n:ROOT,i:ti}];return pick(it)}
 const a=cur(),n=a.n;
 if(n.num){V[path()]=a.v;return done(n)}
 if(n.do=='dim'){dimSet=a.v??16;return done(n)}
 if(mode){if(mode.t=='mod'){if(!mode.sel){mode.sel=1;mode.pn=0;return}say('MOD ASGN','Hold one of the four keys that must get MD'+mode.m+' and tap SELECT at the same time. On this practice copy the numbers stay as they are.',49);mode.sel=0;return}
  if(mode.t=='store'&&dial.num){mode={t:'store2',msg:'TAP 0-9'};return}if(mode.t=='puse'||mode.t=='view')return;return say(shown().trim(),n.w||'',n.p)}
 const l=opts(a);if(!l||!l.length)return;pick(l[a.i])}
function done(n){flash('OK',700);msg=null;clearTimeout(msgT);say(n.n+' is set',(n.w||'').split('. ')[0]+'. Run SAVE CFG to keep it when the power goes off.',n.p)}
function pick(it){const a=cur(),pn=a.n;
 if(it.o){V[path()]=it.n;if(pn.do=='addr')return stars(1500,()=>{home();say('Address saved',it.n+' is saved at once. The displays show asterisks, and the names come back when the panel has contact with the intercom system.',[53,11])});
  if(pn.do=='opto'){if(it.n=='CLEAR'){delete V[path()+'#'];return say('CLEAR','The input does nothing now.',51)}if(it.n=='DISPLAY')return flash(V[path()+'#']||'N/A',2500);if(it.n=='KEY'||/^PAGE/.test(it.n)){mode={t:'opto',v:it.n,msg:'TAP KEY',pt:path()+'#'};return}V[path()+'#']=it.n;return say(it.n,'The input now works '+it.n+'. The panel gives no confirmation: choose DISPLAY to check it.',51)}
  return done(pn)}
 if(it.lv1){mode={t:'asgn',nm:a.nm,lv:it.n,msg:'TAP KEY'};return}
 if(it.nm&&a.pick){const x=open({n:it.n,k:null,p:a.n.p,w:a.n.w});return a.pick(it.n,x)}
 if(it.nm)return say(it.n,'Hold SELECT to talk to '+it.n+'. Hold it and tap a key to put it on that key.',a.n.p);
 if(it.call)return;if(it.n=='(MENUS)'){open({...it,k:[]});mode={t:'code',msg:'TAP CODE',on:()=>{nav.pop();mode=null;open(ROOT.k.find(n=>n.n=='MENUS'))}};code='';return}
 if(it.do=='lock'&&locked){open(it);return stars(1500,()=>{locked='';home();say('UNLOCK','The code is cleared and the menus are open to everyone again.',46)})}
 const x=open(it);if(it.do)run(it,x)}
const names=(x,arr,f)=>{x.l=arr.map(n=>({n,nm:1}));x.pick=f};
function run(n,x){const d=n.do,kinds={'v:type':'TAP KEYS'};
 if(d=='dim'){x.v=dimSet??16;return}
 if(d.startsWith('v:')){const t=d.slice(2),g=n.g,on={excl:k=>k.excl,solo:k=>k.solo,grp:k=>k.g==g||k.gm==g}[t];mode={t:'view',v:t,g,msg:on&&!K.some(on)?(t=='grp'?'NONE':''):on?'':'TAP KEYS'};if(on&&!K.some(on))say(n.n,n.w+' No key has this option now.',n.p);return}
 if(d=='chans'){x.l=[];const on=K.filter(k=>k.c).map(k=>k.a).concat(flashCall||[]);if(on.length)names(x,on);else mode={t:'view',msg:'N/A'};return}
 if(d=='puse'){mode={t:'puse',i:0};return}if(d=='port'||d=='ver'){mode={t:'view',msg:''};return say(n.n,n.w+' The number depends on the panel, so the window stays empty here.',n.p)}
 if(d=='klist'){names(x,[...new Set(Object.values(pages).flat().map(k=>k.a).filter(Boolean))]);return}
 if(d=='level'){mode={t:'level',msg:'TAP KEY'};return}
 if(d=='list'||d=='asgn'){if(n.kind=='P-P')names(x,PORTS(),d=='asgn'?lvl(n):null);else if(d=='asgn'){x.l=n.kind=='ICOM'?[]:null;if(x.l){return say(n.n,n.w+' No names are known here.',n.p)}lvl(n)('',x);say(n.n,n.w+' On the real panel you first choose a name. No names of this kind are known here, so this copy goes on to the next step.',n.p)}else{x.l=[];say(n.n,n.w+' No names of this kind are known here, so the window stays empty.',n.p)}return}
 if(d=='auto'){mode={t:'auto',af:n.af,msg:'TAP KEY'};return}if(d=='clr'){mode={t:'clr',side:n.side,msg:'TAP KEY'};return}
 if(d=='copy'||d=='o:copy'){mode={t:d=='copy'?'copy':'ocopy',msg:'TAP ORIG'};return}
 if(d=='copyfrom'){mode={t:'copy2',src:n.src,s1:n.side,msg:'TAP DEST'};return}
 if(d=='copyto')return doCopy(n);
 if(d=='lio'){mode={t:'lio',io:n.io,on:n.n=='ASSIGN',msg:'TAP KEY'};return}
 if(d=='kph'){names(x,PORTS().filter(a=>/^TEL/.test(a)).concat(PORTS().some(a=>/^TEL/.test(a))?[]:['TEL1','TEL2']),nm=>{mode={t:'kph',ph:n.ph,nm,msg:'TAP KEY'}});return}
 if(d.startsWith('o:')){const t=d.slice(2);mode={t:t=='clr'?'oclr':t,g:n.g,v:n.v,msg:t=='grp'?'TAP MAST':t=='clr'||t=='excl'?'TAP KEY':'TAP KEYS'};return}
 if(d=='store'){if(K.some(k=>k.ph&&k.t)){back();return say('AUTODIAL','First switch off all telephone keys.',30)}dial={num:''};mode={t:'store',msg:'DIAL NUM'};return}
 if(d=='lock'){code='';mode={t:'code',msg:'TAP CODE',on:c=>stars(1500,()=>{locked=c;home();say('Menus locked','Turn to (MENUS) and enter '+c+' to open them again. SERVICE, UNLOCK clears the code.',46)})};return}
 if(d=='mod'){mode={t:'mod',m:1,msg:null};return}if(d=='test'){mode={t:'test',msg:'TAP KEYS'};return}
 if(d=='tgl'){mode={t:'tgl',msg:'TAP KEYS'};return}if(d=='page'){mode={t:'page',pg:n.pg,msg:'TAP KEY'};return say(n.n,'Tap any key on this panel to put page '+n.pg+' on it.',27)}
 if(d=='hang'){mode={t:'hang',msg:'TAP KEY'};return}
 if(d=='save')return stars(1500,()=>{home();say('SAVE CFG','All displays show asterisks while the panel saves. It now starts up with these settings.',52)});
 if(d=='reset')return stars(1700,()=>{for(const a in V)delete V[a];dimSet=null;Object.values(pages).flat().forEach(wipe);st.src=1;st.vol=[0,0,0];home();nav=[{n:ROOT,i:0}];const S=ROOT.k.find(n=>n.n=='MENUS').k.find(n=>n.n=='SERVICE');open(S.k.find(n=>n.n=='SET ADDR'));cur().first=1;say('SET ADDR','After a reset the panel asks for its address, as when it is new. Tap SELECT, choose the address and tap again. The volume starts at the lowest level.',[52,53])})}
const lvl=n=>(nm,x)=>{x.l=n.lv.map(l=>({n:l[0],w:l[1],p:34,lv1:1}));x.i=0;x.nm=nm};
const wipe=k=>{k.lock='';k.solo=k.excl=k.g=k.gm=k.chime=k.nl=0;delete k.io};
function doCopy(n){const s=K[n.src],t=K[n.dst],v=n.from=='TALK'?s.a:s.ls;if(n.side=='TALK'){t.a=v&&!/^A[A-Z]$/.test(v)?v:t.a;t.ph=s.ph}else t.ls=v||'';nav.pop();if(/^KEY /.test(cur().n.n))nav.pop();mode={t:'copy',msg:'TAP ORIG'};say('Copied','The new assignment is on key '+K12.NUM[n.dst]+'. Tap the next original key, or leave the menu.',33)}
/* ---------- keys while a menu waits for one ---------- */
const lab=k=>k.a||(k.ls&&!/^A[A-Z]$/.test(k.ls)?k.ls:'');
function modeKey(i){const k=K[i],t=mode.t,nn=K12.NUM[i],nr='key '+nn;
 if(t=='code'){code+=nn;if(code.length<4)return say('TAP CODE',code.length+' of 4 digits.',46);const c=code;code='';if(locked&&c!=locked)return say('Wrong code','The menus stay closed. Try again.',46);const f=mode.on;mode=null;return f(c)}
 if(t=='store'){dial.num+=nn;dial.num=dial.num;return}
 if(t=='store2'){if(!/\d/.test(nn))return say('TAP 0-9','Choose a key with a digit.',30);V['ad'+nn]=dial.num.replace('*99',' pause ');dial={num:''};mode={t:'store',msg:'DIAL NUM'};return say('Stored','The number is now ADL'+nn+'. The window is ready for the next number.',[30,31])}
 if(t=='view'){const o=viewTxt(k);if(o!=null&&mode.v)return flash(o||DASH,1800);return}
 if(t=='asgn'){const L=mode.lv,nm=mode.nm;if(!nm)return say('TAP KEY','On the real panel the chosen name now shows above this key. No names of this kind are known here, so nothing changes.',34);if(L=='LISTEN')k.ls=nm;else if(L=='TALK-2')k.l2=nm;else{k.a=nm;k.ph='';if(L!='TALK')k.ls=L.slice(5)}k.l=k.t='';k.c=0;return say('Assigned',nm+' is now on '+nr+(L=='LISTEN'?' for listening.':L=='TALK-2'?' as talk level 2. DISPLAY, LEVEL 2 shows it.':'.')+' The intercom system saves it by itself.',34)}
 if(t=='auto'){if(mode.af=='AC'){k.a='AC';k.ph='';k.ls=''}else k.ls=mode.af;return say('Assigned',mode.af+' is now on '+nr+'.',[32,33])}
 if(t=='clr'){if(mode.side=='TALK'){k.a='';k.ph='';k.t=''}else{k.ls='';}k.l='';return say('Cleared','The '+mode.side.toLowerCase()+' side of '+nr+' is empty now.',32)}
 if(t=='copy'){const x=open({n:'KEY '+nn,p:33,w:'Which side do you want to copy?'});mode=null;x.l=['LISTEN','TALK'].map(s=>({n:s,p:33,w:'Copies the '+s.toLowerCase()+' side.',do:'copyfrom',src:i,side:s}));return}
 if(t=='copy2'){const {src,s1}=mode;nav.pop();const x=cur();mode=null;x.i=0;x.l=['LISTEN','TALK'].map(s=>({n:s,p:33,w:'Puts it on the '+s.toLowerCase()+' side of '+nr+'.',do:'copyto',src,dst:i,from:s1,side:s}));return}
 if(t=='ocopy'){mode={t:'ocopy2',src:i,msg:'TAP DEST'};return}
 if(t=='ocopy2'){const s=K[mode.src];for(const f of ['lock','solo','excl','g','gm','chime','nl'])k[f]=s[f];mode={t:'ocopy',msg:'TAP ORIG'};return ok(k,'Options copied to '+nr+'.',43)}
 if(t=='lio'){K.forEach(o=>{if(o.io==mode.io)delete o.io});if(mode.on)k.io=mode.io;return say(mode.on?'Assigned':'Cleared',mode.on?mode.io+' now switches together with '+nr+'. Run SAVE CFG to keep it.':mode.io+' is free again.',39)}
 if(t=='kph'){k.a=mode.ph=='tel'?mode.nm:mode.ph=='rdl'?'RDL':'ADL0';k.ph=mode.ph;k.ls='AL';k.l=k.t='';if(mode.ph=='adl'){mode=null;const x=cur();x.i=0;x.pick=nm=>{nav.pop();k.a=nm;back();say('Assigned',nm+' is now on '+nr+'. Run SAVE CFG to keep it.',31)};x.l=[...'0123456789'].map(d=>({n:'ADL'+d,nm:1}));return}return say('Assigned',k.a+' is now on '+nr+'. Run SAVE CFG, or the telephone function is lost when the power goes off.',[40,41])}
 if(t=='lock'){if(k.solo||k.g||k.gm){flash(k.solo?'SOLO ERR':'GRP ERR');return say(k.solo?'SOLO ERR':'GRP ERR','A solo key or a key in a group cannot be locked.',42)}k.lock=k.lock=='on'?'off':k.lock=='off'?'':'on';return}
 if(t=='chime'){k.chime=k.chime==mode.v?0:mode.v;return ok(k,k.chime?'Chime '+mode.v+' is on '+nr+'.':'No chime on '+nr+'.',42)}
 if(t=='oclr'){wipe(k);return ok(k,'All options are off key '+nn+'.',42)}
 if(t=='excl'){K.forEach(o=>o!=k&&(o.excl=0));k.excl=!k.excl;return}
 if(t=='latch'){if(k.lock){flash('LOCK ERR');return say('LOCK ERR','A locked key keeps its lock.',44)}k.nl=!k.nl;return}
 if(t=='solo'){if(!k.a)return say('SOLO','This key has no talk assignment, so the panel ignores it.',44);if(k.lock||k.g||k.gm){flash(k.lock?'LOCK ERR':'GRP ERR');return say('Not possible','A locked key or a key in a group cannot be a solo key.',44)}K.forEach(o=>o!=k&&(o.solo=0));k.solo=!k.solo;return}
 if(t=='grp'){const g=mode.g;if(k.solo||k.lock){const e=k.solo?'SOLO ERR':'LOCK ERR';back();flash(e);return say(e,'A solo key or a locked key cannot be in a group. Start again after you changed that.',43)}if(!mode.sl){K.forEach(o=>{if(o.gm==g)o.gm=0});k.gm=g;k.g=0;mode.sl=1;mode.msg='TAP KEYS';return}if(k.gm!=g)k.g=k.g==g?0:g;return}
 if(t=='test')return ok(k,'The key works.',54);
 if(t=='opto'){V[mode.pt]=mode.v=='KEY'?'KEY '+i:mode.v+' MAIN';const v=mode.v;mode=null;return say(v,'The input now works '+(v=='KEY'?nr:v)+'. The panel gives no confirmation: choose DISPLAY to check it. KEY 0 there is the first key on the left.',51)}
 if(t=='tgl'){if(!k.ls)return say('TGL LISN','This key has no listen assignment.',28);k.l=k.l?'':'g';return}
 if(t=='page'){pages[page].forEach(o=>o.l=o.t='');page=mode.pg;K=pages[page];const p=page;home();return say('Page '+p,p>1?'Setup page '+p+' is on the keys. No names are known for it, so the keys show dashes until you put something on them.':'Setup page 1 is back on the keys.',27)}
 if(t=='level'){if(!k.a||k.ph||!k.ls){mode.lvl=null;flash('N/A',1500);return say('N/A','The level can only be set on a key with a listen assignment to a port or a party line.',23)}mode.lvl=i;return say('LEVEL','On the real panel the level of '+k.a+' shows in the window. The manual does not say how it looks.',23)}
 if(t=='hang'){if(k.ph&&k.t){k.l=k.t='';home();return say('Call ended','Both lights are off.',18)}return say('TAP KEY','Tap the telephone key that is in use.',18)}
 if(t=='mod')return say('MOD ASGN',mode.sel?'Hold this key and tap SELECT to give its group of four the number MD'+mode.m+'. This copy does not change the numbers.':'First choose the MOD number and tap SELECT.',49)}
function ok(k,w,p){k.ok=1;setTimeout(()=>{k.ok=0;render()},p==42?4000:1500);say('OK',w,p)}
const viewTxt=k=>{if(!mode||mode.t!='view')return null;const v=mode.v;return v=='icom'?(k.a?'LOCL':''):v=='type'?(k.a?'P-P':''):v=='l2'?k.l2||'':v=='ls'?k.ls||'':null};
/* ---------- telephone ---------- */
const DL=()=>['MAN DIAL','REDIAL','AUTODIAL'];
function dialPick(o){if(o=='MAN DIAL'){dial={k:dial.k,man:1,num:''};return say('MAN DIAL','The keys are now a telephone keypad. Their numbers show on the displays. Tap the number.',17)}
 if(o=='END DIAL'){V.last=dial.num;dial=null;return say('END DIAL','The panel works normally again. Talk as in any other call. To end the call, turn SELECT to HANG UP.',[17,18])}
 if(o=='REDIAL'){dial=null;return say('REDIAL',V.last?'Dials '+V.last+' again.':'Dials the last number again. No number has been dialled yet on this copy.',18)}
 if(o=='AUTODIAL'){dial={k:dial.k,l:[...'0123456789'].map(d=>'ADL'+d),i:0};return}
 if(/^ADL/.test(o)){dial=null;return say(o,V['ad'+o[3]]?'Dials '+V['ad'+o[3]]+'.':'Dials the number that is stored under '+o+'. Nothing is stored yet on this copy. Store it under MENUS, AUTODIAL.',18)}}
function phone(k){if(!k.t){k.l=k.t='g';k.c=0;if(k.ph=='tel'){dial={k,l:DL(),i:0};return say(k.a,'The key switches to the telephone line and you hear the dial tone. Tap SELECT to dial, or turn it for REDIAL and AUTODIAL.',17)}return say(k.a,k.ph=='rdl'?'Dials the last number again. Talk and listen come on.':'Dials the stored number. Talk and listen come on.',18)}
 if(dial){dial=null;k.l=k.t='';return say(k.a,'A tap on the telephone key during dialling hangs up.',17)}k.mut=!k.mut;say(k.a,k.mut?'They cannot hear you now. Tap again to talk. To end the call, turn SELECT to HANG UP.':'They hear you again.',18)}
/* ---------- intercom keys ---------- */
function onoff(k,f,on){if(f=='t'&&!k.a||f=='l'&&!k.ls)return;k[f]=on?(f=='t'&&V['MENUS|SERVICE|FOOT SW']=='ON'&&!st.foot?'a':'g'):'';if(f=='t'){if(k.ls=='AL')k.l=on?'g':'';if(k.ls=='AM'&&on)k.l=''}}
function talkOn(i,on){const k=K[i];if(on&&(k.solo||k.excl))K.forEach(o=>{if(o!=k){if(k.solo)o.was=[o.l,o.t];o.l=o.t=''}});onoff(k,'t',on);if(!on&&k.solo)K.forEach(o=>{if(o.was){[o.l,o.t]=o.was;delete o.was}});
 if(k.a=='AC')for(let j=i-1;j>=0&&K[j].a!='AC';j--)onoff(K[j],'t',on);if(k.gm)K.forEach(o=>{if(o.g==k.gm)onoff(o,'t',on)})}
function topName(){if(nav){const a=cur(),l=a.l;return l&&l[a.i]&&l[a.i].nm&&!a.pick?l[a.i].n:null}if(flashCall)return flashCall;const it=topL()[ti];return it&&it.call?it.n:null}
function press(i,up){const k=K[i];held=null;if(st.star)return;
 if(selHeld){const nm=topName(),z=!nav&&!flashCall&&topL()[ti].do=='none';if(z){Object.assign(k,{a:'',ls:'',l2:'',ph:'',l:'',t:''});say('Key cleared','Key '+K12.NUM[i]+' is empty now. Its options stay. CLR OPT takes those off.',20)}else if(nm){const src=cur()&&cur().n.do=='klist'&&Object.values(pages).flat().find(o=>o.a==nm);k.a=nm;k.ph=src?src.ph||'':'';if(src)k.ls=src.ls;k.l=k.t='';say('Assigned',nm+' is now on key '+K12.NUM[i]+(src?', with talk and listen.':', for talk only. KEY ASGN can add listen.'),src?23:16)}selHeld=0;return render()}
 if(dial&&dial.man){dial.num+=K12.NUM[i];dial.l=['END DIAL'];dial.i=0;say('Dialling',dial.num+' (you do not see the digits on the real panel). Tap SELECT for END DIAL when the number is complete.',17);return render()}
 if(mode){modeKey(i,up);return render()}
 if(nav)home();if(dial&&k!=dial.k)dial=null;
 if(!lab(k)){say('Empty key','Dashes mean that nothing is on this key.',11);return render()}
 if(k.lock){say('Locked','This key is locked '+k.lock+'. Change it with BTN LOCK.',42);return render()}
 if(k.ph){phone(k);return render()}
 const f=q.lever&&up?'l':!k.a?'l':'t',was=!!k[f];if(f=='l'&&!k.ls){say(k.a,'This key has no listen assignment.',15);return render()}
 if(f=='l'&&k.ls=='AR'){say(k.a,'Listen is always on with auto-reciprocal.',33);return render()}
 k.c=0;if(f=='t')talkOn(i,true);else onoff(k,'l',true);held={i,f,was,t:Date.now()};
 say(lab(k)+(was?' off':''),was?'The key goes off when you let go.':k.t=='a'?'Orange: the key waits for the footswitch.':(f=='t'?'They hear you while the talk light is green.':'You hear them while the listen light is green.')+' A tap keeps the key on. Hold it to have it on only while you hold.',15);render()}
function release(){if(!held)return;const h=held,k=K[h.i];held=null;if(h.was||k.nl||Date.now()-h.t>500){if(h.f=='t')talkOn(h.i,false);else onoff(k,'l',false)}render()}
/* ---------- calls ---------- */
function remember(n){calls=[n,...calls.filter(c=>c!=n)].slice(0,4)}
function callIn(){if(nav||dial)home();const w=CALLER[(CALLER.indexOf(calls[0])+1)%4];remember(w);flashCall=w;ti=0;say('A call from '+w,'The name flashes because it is not on one of your keys, and the CALL light flashes red. Hold SELECT to answer. '+w+' is an example name.',16)}
function callKey(){if(nav||dial)home();const l=K.filter(k=>k.a&&!k.ph&&!k.t),k=l.find(k=>k.a=='DIR1')||l[0];if(!k)return;k.c=1;say('A call from '+k.a,'The talk light of that key flashes red. Tap the key to answer.',15)}
function hold(on){if(on&&(inMenus()||mode)){home();return say('Knob held','Holding SELECT for two seconds leaves the menu.',29)}const nm=topName();if(on&&!nm&&!(!nav&&topL()[ti].do=='none')){home();return say('Knob held','Holding SELECT for two seconds clears the window.',21)}
 if(!on){selHeld=0;if(flashCall)flashCall=null;return}if(nm){remember(nm);if(flashCall||!nav)ti=1;flashCall=null;selHeld=1;return say('Talk to '+nm,'You talk for as long as you hold SELECT. Tap a key now to put '+nm+' on that key.',16)}selHeld=1;say('Clear a key','SELECT is held while the window shows dashes. Tap the key that you want to clear.',20)}
/* ---------- volume ---------- */
const NM=['headset','speaker','program sound'];
function vol(d){st.vol[st.src]=Math.max(0,Math.min(16,st.vol[st.src]+d));say('Volume','Changes the '+NM[st.src]+'. The ring shows the level.',16)}
function volpush(dbl){if(mode&&mode.t=='test')return flash('OK',1200);if(st.src==2){st.src=V.prev??1;return say('VOLUME','Back from program sound to the '+NM[st.src]+'.',16)}if(dbl){V.prev=st.src;st.src=2;return say('VOLUME, tapped twice',q.rack?'Now the knob sets the program sound that comes in on the back.':'The manual describes program sound only for the KP-12 with the rear connector module.',16)}st.src=st.src?0:1;say('VOLUME, tapped','The sound now goes to the '+NM[st.src]+'. Its light is red.',16)}
/* ---------- jump from the page ---------- */
function goTo(p){home();const l=p.split('|');nav=[{n:ROOT,i:0}];let a=nav[0];for(let j=0;j<l.length;j++){const o=opts(a)||[],i=o.findIndex(n=>n.n==l[j]);if(i<0)break;a.i=i;if(a.n==ROOT)ti=ROOT.k.indexOf(o[i])+calls.length;const n=o[i];if(n.stop||n.do=='lock'){if(a.n==ROOT)nav=null;break}pick(n);a=cur()}if(nav&&nav.length<2)nav=null;if(!said||!mode)said=null}
/* ---------- window and lights ---------- */
function shown(){if(msg)return msg;if(dial&&dial.man&&!dial.num)return 'MAN DIAL';if(dial&&dial.l)return dial.l[dial.i];if(!nav)return flashCall||(topL()[ti].do=='none'?'--------':topL()[ti].n);const a=cur(),n=a.n;
 if(mode){if(mode.t=='store'&&dial&&dial.num)return dial.num.slice(-8);if(mode.t=='puse')return 'PG '+(mode.i+1)+(q.rack?(mode.i+1==page?'KP12':'NONE'):mode.i+1==page?'    ':'NONE');if(mode.t=='mod')return ('MD'+mode.m).padEnd(4)+(mode.sel?['MAIN','EXP1','EXP2','NONE'][mode.pn]:mode.m<5?'MAIN':'NONE');if(mode.t=='level'&&mode.lvl!=null)return '';return mode.msg??''}
 if(n.num)return (a.v>0?'+':'')+a.v+' '+n.num[3];if(n.do=='dim')return '';const l=opts(a);return l&&l.length?l[a.i].n:''}
function out(){const m=mode&&mode.t,mv=m=='view'?mode.v:null;return {id,k:K.map((k,i)=>{const o={d:k.a||(lab(k)?lab(k).toLowerCase():DASH),l:k.l||(k.ls=='AR'?'g':''),t:k.t||''},both=(on,b)=>{o.l=on&&k.ls?'g':'';o.t=on?'g':'';if(b)o.b2=1;o.lb=o.tb=b?1:0};
 if(k.ph&&k.mut&&k.t)o.t='';if(k.lock=='on'){o.t='g'}if(k.c){o.t='r';o.tb=1}
 if(m=='lock'){o.l='';o.t=k.lock?'g':'';o.tb=k.lock=='off'?1:0}if(m=='latch'){o.l='';o.t=k.nl?'':'g';o.tb=0}if(m=='solo'||mv=='solo')both(k.solo);if(m=='excl'||mv=='excl')both(k.excl);if(m=='chime')both(k.chime);if(m=='grp'||mv=='grp'){const g=mode.g;both(k.gm==g||k.g==g,k.gm==g)}if(m=='tgl')o.t='';
 if(m=='test'){o.d='%%%%';o.l=o.t=['g','y','r',''][st.ph||0]}if(m=='mod')o.d='MD'+((i>>2)+1);const v=viewTxt(k);if(mv&&v!=null)o.d=v||DASH;if(dial&&dial.man)o.d=K12.NUM[i];if(k.ok)o.d='OK';if(st.star)o.d='****';return o}),
 cw:shown(),cwb:flashCall&&!nav?1:0,call:flashCall?2:dial||selHeld&&topName()?1:0,menu:inMenus()?1:0,src:st.src,vol:st.vol.slice(),dim:dimSet==null?1:dimSet/16,tick}}
const LONG='The manual writes this name. It has more than 8 characters, and how the window shortens it is not in the manual.';
function explain(){if(said)return said;if(dial&&dial.l){const o=dial.l[dial.i];return {t:o,w:{'MAN DIAL':'Tap SELECT to dial with the keys.','REDIAL':'Tap SELECT to dial the last number again.','AUTODIAL':'Tap SELECT to choose a stored number.','END DIAL':'Tap SELECT when the number is complete.'}[o]||'Tap SELECT to dial this stored number.',p:[17,18]}}
 if(!nav){const it=topL()[ti];if(!ti)return {t:'Try the panel',w:'Turn SELECT to go through the menu, tap it to choose, or press a key to talk. Every step is explained here.',p:[15,19]};return {t:it.n,w:it.w,p:it.p,how:it.call?'Hold SELECT to talk.':'Tap SELECT to choose it.'}}
 const a=cur(),n=a.n,l=!mode&&opts(a),it=l&&l[a.i],w=it&&it.w||n.w||'',long=(it?it.n:shown()).length>8?' '+LONG:'';return {t:it?it.n:n.n,w:w+long+(n.do=='dim'?' The manual does not say how the level is shown, so the window stays empty here.':''),p:it&&it.p||n.p,how:mode?(mode.msg&&/^TAP/.test(mode.msg)?'Tap a key above. Two quick taps on SELECT go back, holding it leaves the menu.':'Two quick taps on SELECT go back.'):n.num?'Turn to change, tap to set it.':it&&it.o?'Tap SELECT to choose it.'+(V[path()]==it.n?' This is the setting now.':''):it?'Turn to scroll, tap to open. Two quick taps go back, holding SELECT leaves the menu.':''}}
/* ---------- drawing ---------- */
let last='',first=1;
function render(){const o=out();for(let i=0;i<q.n;i++){const c=$('#d'+i);K12.key(c.getContext('2d'),c.width,c.height,o,i);for(const f of ['l','t']){const e=$(`[data-lt="${i}:${f}"]`),v=o.k[i][f];e.style.background=v&&!(o.k[i][f+'b']&&tick)?K12.COL[v]:''}}
 const c=$('#win');K12.win(c.getContext('2d'),c.width,c.height,o);$('#call').className=o.call==1||o.call==2&&!tick?'on':'';$('#menu').className=o.menu?'on':'';document.querySelectorAll('[data-src]').forEach(b=>b.className=+b.dataset.src==st.src?'on':'g');document.querySelectorAll('.mt i').forEach((e,i)=>e.className=i<st.vol[st.src]?'on':'');$('#hold').setAttribute('aria-pressed',!!selHeld);const fb=$('[data-a=foot]');if(fb){fb.hidden=V['MENUS|SERVICE|FOOT SW']!='ON';fb.setAttribute('aria-pressed',!!st.foot)}
 const l=dial&&dial.l?dial.l.map(n=>({n})):msg||mode?null:nav?opts(cur()):topL(),ix=dial&&dial.l?dial.i:nav?cur().i:ti;$('#ls').innerHTML=l&&l.length?l.map((n,i)=>`<button data-pick="${i}"${i==ix?' class="h"':''}>${esc(n.n)}</button>`).join(''):'';const h=$('#ls .h');if(h)$('#ls').scrollTop=Math.max(0,h.offsetTop-44);$('#pt').textContent=nav&&nav.length>1?path().replace(/\|/g,' > '):'Top level';
 const e=explain(),t=`<h3>${esc(e.t)}</h3><p>${esc(e.w)}</p>${e.how?`<p><small>${esc(e.how)}</small></p>`:''}<p><small>Manual: ${[...new Set([].concat(e.p))].map(p=>`<a href="${MAN}${p+8}" target="_blank" rel="noopener">page ${p}</a>`).join(', ')}</small></p>`;if(t!=last)$('#say').innerHTML=last=t;
 parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:o}},'*')}
const cell=i=>`<div class="c"><canvas id="d${i}" width="280" height="156" role="img" aria-label="Display of key ${K12.NUM[i]}"></canvas><span class="nu">${K12.NUM[i]}</span>${q.lever?`<div class="lv"><span><i data-lt="${i}:l"></i><i data-lt="${i}:t"></i></span><span><button data-key="${i}:l" aria-label="Key ${K12.NUM[i]}, lever up">\u25b2</button><button data-key="${i}:t" aria-label="Key ${K12.NUM[i]}, lever down">\u25bc</button></span></div>`:`<button class="pb" data-key="${i}:t" aria-label="Key ${K12.NUM[i]}"><i data-lt="${i}:l"></i><i data-lt="${i}:t"></i></button>`}</div>`;
const row=a=>`<div class="r" style="--n:${a.length}">${a.map(cell).join('')}</div>`,all=[...Array(q.n).keys()];
$('#a').innerHTML=`<div class="bar"><button data-a="callIn">Simulate a call</button><button data-a="callKey">Call from a name on a key</button>${q.rack?'<button data-a="foot" aria-pressed="false" hidden>Press the footswitch</button>':''}</div><div class="p"><div class="top"><div class="w"><canvas id="win" width="560" height="146" role="img" aria-label="Call waiting window"></canvas><div class="lt"><span id="call">CALL</span><span id="menu">MENU</span></div></div><div class="lt v">${['HDST','SPKR','PRGM'].map((t,i)=>`<span data-src="${i}">${t}</span>`).join('')}</div>
<div class="k1"><button data-turn="-1" aria-label="Turn SELECT left">\u2212</button><button class="big" id="sel">SELECT</button><button data-turn="1" aria-label="Turn SELECT right">+</button></div><div class="k1"><button data-vol="-1" aria-label="Turn VOLUME left">\u2212</button><button class="big" id="vol">VOLUME</button><button data-vol="1" aria-label="Turn VOLUME right">+</button></div><div class="mt" aria-hidden="true">${'<i></i>'.repeat(16)}</div></div>
<div class="hd"><button id="hold" aria-pressed="false">Hold SELECT</button><button data-a="back">Tap SELECT twice (back)</button></div>${q.rack?row(all):q.n==12?row(all.slice(8))+row(all.slice(0,8)):row(all)}</div>
<div class="txt"><small id="pt"></small><div id="ls"></div></div><p class="note">The same parts as on the real panel, moved together to fit this page. The white box lists everything that SELECT can turn to at this moment. This copy treats the names on the keys as intercom ports with talk and auto-listen; on a real panel the system administrator decides that.${q.lever?' The manual does not say which way the lever talks. Here up is listen and down is talk, as on the later KP-812.':''}</p><div class="say" id="say" aria-live="polite"></div>`;
const act=s=>{const [t,x]=s.split(':');({tap,back,callIn,callKey,home,menu:()=>goTo('MENUS'),turn:()=>turn(+x),vol:()=>vol(+x),volpush:()=>volpush(0),volpush2:()=>volpush(1),hold:()=>hold(!selHeld),foot:()=>{st.foot=st.foot?0:1;K.forEach(k=>{if(k.t=='a'||k.t=='g'&&!k.ph)k.t=st.foot?'g':'a'});say('Footswitch',st.foot?'Pressed: the keys that waited now talk.':'Released: the keys wait again.',45)},key:()=>{if(nav||mode)home();press(+x,false);release()},listen:()=>{home();press(+x,true);release()}}[t]||(()=>{}))();render()};
const B=e=>e.target.closest('button');let hT=0,did=0,tapT=0;
document.addEventListener('pointerdown',e=>{const b=B(e);did=0;if(!b)return;if(b.dataset.key){b.setPointerCapture(e.pointerId);const [i,f]=b.dataset.key.split(':');press(+i,f=='l')}clearTimeout(hT);if(b.id=='sel')hT=setTimeout(()=>{did=1;hold(1);render()},topName()?450:1900)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>{clearTimeout(hT);if(did==1&&selHeld){hold(0);render()}release()});
document.addEventListener('click',e=>{const b=B(e);if(!b)return;const d=b.dataset;if(d.key){if(!e.detail){const [i,f]=d.key.split(':');press(+i,f=='l');release()}return}if(did){did=0;return}
 if(b.id=='sel'){const t=Date.now();if(t-tapT<360&&(nav||dial)){tapT=0;if(st.star)return;back();back();said=null}else{tapT=t;tap()}}else if(b.id=='vol'){const t=Date.now(),two=t-vTap<400;vTap=two?0:t;if(two&&st.src!=2){st.src=st.src?0:1;volpush(1)}else volpush(0)}else if(b.id=='hold')hold(!selHeld);else if(d.turn)turn(+d.turn);else if(d.vol)vol(+d.vol);else if(d.pick){const i=+d.pick;if(dial&&dial.l)dial.i=i;else if(nav)cur().i=i;else{ti=i;flashCall=null}tap()}else if(d.a)return act(d.a);render()});
addEventListener('keydown',e=>{const m={ArrowUp:()=>turn(-1),ArrowDown:()=>turn(1),Escape:()=>home(),ArrowLeft:back}[e.key];if(m){e.preventDefault();m();render()}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){said=null;goTo(g.go);render()}});
setInterval(()=>{const o=out(),b=o.cwb||o.call==2||o.k.some(k=>k.lb||k.tb);if(mode&&mode.t=='test'){st.ph=((st.ph||0)+1)%4;tick=0;return render()}if(b){tick^=1;render()}else if(tick){tick=0;render()}},500);
addEventListener('resize',render);render();document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(render);
window.__sim={act,goTo,press,release,turn,tap,back,hold,out,shown,V,K:()=>K,mode:()=>mode,path,say:()=>explain(),render}})();
