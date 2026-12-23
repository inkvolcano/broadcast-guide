/* Working copy of the DKP-3016 panel. Behaviour follows the technical manual; names on the keys and callers come from its figures 5 and 11. */
(()=>{
const MAN='https://products.rtsintercoms.com/binary/F01U331632.pdf',KN='AUX VOLUME';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const st=KPLCD.start(),V={};
let nav=null,shift=false,mode=null,dir='talk',light='blue',msgT=0,volT=0,said=null,hs=false,muted=false,gk=-1;
const outs=[{n:'Speaker',v:10},{n:'Left Hdst',v:10},{n:'Right Hdst',v:10}],ins=[{n:'Matrix',v:10}];let oi=0;
const calls=[],WHO=['DIRECTOR','FRED'];let cwwUse=0,who=0,cwwOn=false,cwwAt=0,cwwT=0;
const TYPE={pl:'PL',pp:'PP',ifb:'IFB',sl:' ',rly:'RY',iso:'ISO',upl:'UPL',ifsl:' ',auto:'AUTO'};
const cols={'Pt-to-Pt':'pp','Party Line':'pl','IFB':'ifb','Special List':'sl','Sys Relay':'rly','Camera ISO':'iso','UPL Resource':'upl','IFB Spcl List':'ifsl'},AUTO={'All Call':'AC','Auto Follow':'AF','Auto Listen':'AL','Auto Mute':'AM','Auto Recip':'AR','Auto Table':'AT','DIM':'DIM'};
const dB=v=>v<-48?'Mute':v==10?'+10dB':'';

/* ---------- menu tree ---------- */
const vis=n=>(n.k||[]).filter(q=>!q.trunk),opts=l=>l,nm=o=>o.replace('§','');
const top=()=>nav&&nav[nav.length-1],path=(to=nav.length)=>nav.slice(1,to).map(q=>q.n.n).join('|');
const val=(n,p,i)=>V[p+(i==null?'':'#'+i)]??(i==null?n.d:n.f[i][2]);
const open=n=>{const q={n,i:0};nav.push(q);if(n.c)q.i=Math.max(0,opts(n.c).indexOf(val(n,path())));if(n.t)q.tap=1;if(n.ask)q.ask=1;if(n.x&&!n.ask)view(n)};
const leave=()=>{if(top()?.n.x=='@test')testOff();nav=null;mode=null;clearViews()};
const testOff=()=>st.keys.forEach(k=>{k.on=k.lon=0});
const back=()=>{const q=top();if(!q)return;if(q.n.x=='@test')testOff();if(q.tap&&q.n.f){q.tap=0;return}clearViews();nav.pop();if(!nav.length)nav=null};
function start(root){nav=[{n:root,i:0}];cwwOn=false;mode=null}
function clearViews(){st.keys.forEach(k=>{delete k.txt;delete k.bg;delete k.vt});st.saver=null}
function view(n){const each=f=>st.keys.forEach(k=>k.sp||f(k));
 if(n.x=='@types')each(k=>k.txt=k.a=='----'?'----':TYPE[k.c]||'');
 else if(n.x=='@matrix')each(k=>{if(k.a!='----'){k.txt='LOCL';k.bg='#66e01c'}});
 else if(n.x=='@off')st.keys.forEach(k=>{if(n.n!='Listen Keys')k.on=0;if(n.n!='Talk Keys')k.lon=0});
 else if(n.x=='@saver')st.saver='RTS';
 else if(n.x=='Level 2 Assignments')each(k=>k.txt=k.l2||'----');
 else if(n.x=='Listen Assignments')each(k=>k.txt=k.lsn||'----');
 else if(n.x=='@test')each(k=>k.txt='%%%%');
 else if(['Chime','Exclusive','Solo Key'].includes(n.x)||/^Group/.test(n.x)){const o={Chime:'chime',Exclusive:'minus','Solo Key':'star'}[n.x];each(k=>{if(o?k.ov==o:k['g'+n.x.slice(-1)]||k['m'+n.x.slice(-1)])k.vt=1})}}
const text=n=>({'@types':'Assign Types','@matrix':'Key Assignment Matrices','@off':'Keys Turned Off','@mac':'<MAC address>','@id':'<port number and name>','@version':'Version X.X.X','@saver':'','@test':'Test Panel'})[n.x]??n.x;
function flash(t){const q=top();q.msg=t;clearTimeout(msgT);msgT=setTimeout(()=>{if(q.msg){delete q.msg;if(top()==q&&q.n.c&&q.n.msg)back();render()}},1700)}
function right(d,page){const q=top();if(!q||q.tap)return;const n=q.n,l=n.k?vis(n).length:n.c?opts(n.c).length:n.f?n.f.length:0;if(l)q.i=page&&!n.f?Math.max(0,Math.min(l-1,q.i+d*8)):(q.i+d+l)%l}
/* the knob scrolls a value; only values that the manual names are shown: ends of the range, mute and the default */
function scroll(d){const q=top(),n=q.n,o=n.f[q.i][1],v=val(n,path(),q.i),E=o.length>12&&/dB$|%$/.test(o[0])?o.filter((e,i)=>!i||e==n.f[q.i][2]||e=='Mute'||i==o.length-1||o[i+1]=='Mute'):o,w=E.indexOf(v);V[path()+'#'+q.i]=E[Math.max(0,Math.min(E.length-1,w+d))];effects()}
function sel(){const q=top();if(!q||q.msg)return;const n=q.n;if(q.tap){if(/^Group/.test(n.n)&&!q.master)q.master=1;return}
 if(q.ask){delete q.ask;view(n);return}
 if(n.k)return open(vis(n)[q.i]);
 if(n.c){const o=opts(n.c)[q.i],p=path();if(n.msg){if(o=='Cancel')return back();if(o=='Do Reset'){if(n.n=='Reset Cfg'){for(const k in V)delete V[k];effects()}else st.keys.forEach(k=>delete k.g)}return flash(n.msg[o])}
  if(n.many){const l=V[p]=(V[p]||[]).slice(),i=l.indexOf(o);i<0?l.push(o):l.splice(i,1)}else V[p]=o;effects();return}
 if(n.f){if(q.i<n.f.length-1)q.i++;else if(n.after)q.tap=1;else back();return}
 if(n.x&&!/^@/.test(n.x))back()}
function goTo(p){start(p.startsWith('INFO')?KP_MENU.info:KP_MENU.root);const parts=p.split('|');if(parts[0]=='INFO')parts.shift();for(const s of parts){const q=top(),l=vis(q.n),i=l.findIndex(k=>k.n==s);if(i<0)break;q.i=i;const n=l[i];if(s!=parts.at(-1)||n.k||n.c||n.f)open(n)}}
function effects(){st.kp32=V['Service|Display|KP32 Emulation']=='Enabled';st.keyGain=V['Service|Key View|Show Gain']=='Enabled';const set=n=>V['Service|Keypad|Backlight|Setup|'+n+'#1'];light=shift?set('Shift State')||'White':set('Active')||'Blue'}

/* ---------- keys ---------- */
function tapKey(i,d){const k=st.keys[i],q=top();
 if(mode&&mode.copy){if(mode.from){const f=mode.from;Object.assign(k,{a:f.a,c:f.c,lsn:f.lsn,l2:f.l2});mode=null}else mode.from=k;return}
 if(q&&q.tap){const n=q.n;
  if(n.put){const lv=n.n,par=nav[nav.length-3].n.n;if(lv=='Listen')k.lsn=n.put;else if(lv=='Talk Lvl2')k.l2=n.put;else{k.a=n.put;k.c=n.put=='----'?'un':cols[par];if(lv.includes('+'))k.lsn=lv.slice(5)}}
  else if(path().includes('Auto Funcs')){const a=AUTO[n.n];if(a=='AC'){k.a='AC';k.c='auto'}else if(a=='DIM')k.l2='DIM';else k.lsn=a}
  else if(n.after=='chime')k.ov=(val(n,path(),0)||'<none>')=='<none>'?null:'chime';
  else if(n.n=='Clear'){k.ov=null;k.lock=0;[1,2,3,4].forEach(g=>{delete k['g'+g];delete k['m'+g]})}
  else if(/^Group/.test(n.n)){const g=n.n.slice(-1);if(!q.master){st.keys.forEach(o=>{delete o['g'+g];delete o['m'+g]});k['m'+g]=1;k.ov='plus';q.master=1}else k['g'+g]=k['g'+g]?0:1}
  else if(n.n=='Solo'){const on=k.ov=='star';st.keys.forEach(o=>{if(o.ov=='star')o.ov=null});k.ov=on?null:'star'}
  else if(n.n=='Lock'){k.lock=((k.lock||0)+1)%3;k.on=k.lock==1?1:0;k.ov=k.lock?'lock':null}
  else if(n.n=='Per Key')k.nolatch=!k.nolatch;
  else if(n.n=='Minimum')say('Minimum key volume','Lift the key and turn the '+KN+' knob to set how low its volume may go.',94);
  else if(n.ov)k.ov=k.ov==n.ov?null:n.ov;
  return true}
 return false}
let held=null;
function press(i){const k=st.keys[i],d=dir;
 if(top()?.n.x=='@test'){k.on=d=='talk'?1:0;k.lon=d!='talk'?1:0;render();return}
 if(d=='gain'&&!top()?.tap){if(V['Audio Options|Key Volumes|Adjust']=='Disabled'){say('Listen volume of keys','Changing key volume is switched off in Audio Options > Key Volumes > Adjust.',94);render();return}if(nav)leave();gk=gk==i?-1:i;st.keys.forEach((o,j)=>{if(!o.sp)o.lon=j==gk?1:0});say('Key held up',gk<0?'You let go of the key.':'This key is now held in listen. Turn the '+KN+' knob to make this person softer or louder. Tap the key again to let go.',31);render();return}
 if(tapKey(i,d)!==false){render();return}
 if(nav)leave();
 const f=d=='listen'?'lon':'on',was=!!k[f];if(k.lock){say('Locked key','This key is locked, so it cannot be changed. Unlock it in Key Options > Lock.',111);render();return}
 k[f]=1;held={k,f,was,t:Date.now()};if(f=='on'){if(k.lsn=='AL'||k.lsn=='AR')k.lon=1;if(k.lsn=='AM')k.lon=0;if(k.ov=='minus')st.keys.forEach(o=>{if(o!=k&&o.ov=='minus')o.on=0});
  if(k.ov=='star'&&!was)st.keys.forEach(o=>{if(o!=k&&!o.sp){o.was=[o.on,o.lon];o.on=o.lon=0}});
  if(k.a=='AC')for(let j=i-1;j>=Math.floor(i/8)*8&&st.keys[j].a!='AC';j--)if(st.keys[j].a!='----'&&!st.keys[j].sp)st.keys[j].on=1;
  for(const g of [1,2,3,4])if(k['m'+g])st.keys.forEach(o=>{if(o['g'+g])o.on=1})}
 say(f=='on'?'Talk':'Listen',k.a=='----'?'This key has no assignment yet. Put one on it in Key Assign.':f=='on'?'Tap to talk hands-free: the key stays on. Hold it to talk only for as long as you hold. The red bar shows that talk is on.':'You now hear this person or line. The green bar shows that listen is on.',k.a=='----'?103:f=='on'?[30,31,111]:[30,31]);render()}
function release(){if(!held)return;const h=held;held=null;if(h.cww){cwwTalk(false);render();return}const long=Date.now()-h.t>500,latch=V['Key Options|Latching|Global']!='Disabled'&&!h.k.nolatch;if(h.was||long||!latch){h.k[h.f]=0;if(h.f=='on'){if(h.k.lsn=='AL')h.k.lon=0;if(h.k.ov=='star')st.keys.forEach(o=>{if(o.was){[o.on,o.lon]=o.was;delete o.was}});for(const g of [1,2,3,4])if(h.k['m'+g])st.keys.forEach(o=>{if(o['g'+g])o.on=0})}}render()}

/* ---------- other controls ---------- */
function setShift(v){shift=v;effects()}
function micMute(){if(V['Audio Options|Mic Mute']=='Disabled')return say('MIC MUTE','The mute key is switched off in Audio Options > Mic Mute.',96);muted=!muted;say('MIC MUTE','Mutes the microphone. Press again to open it. In Audio Options > Mic Mute you can change it to work only while held, or switch it off.',96)}
function micSel(){hs=!hs;say('MIC SEL','Changes over the microphones, speaker and headset that are set to Switched.',[44,91,97,98])}
function cwwUp(){if(nav){leave();say('CWW key up','In the menu, lifting this key leaves the menu.',30);return}if(!cwwOn){cwwOn=true;cwwAt=0}else if(calls.length){calls.splice(cwwAt,1);cwwAt=Math.max(0,Math.min(cwwAt,calls.length-1))}clearTimeout(cwwT);if(!calls.length)cwwT=setTimeout(()=>{if(!calls.length){cwwOn=false;render()}},5000);say('Call waiting window','Lift the key to open the list of recent callers. Lift again to remove the highlighted one. The arrow buttons move through the list. CLR hides it. An empty list hides itself after five seconds.',[42,43])}
function cwwTalk(on){if(on){if(!calls.length){say('Call waiting window','Nobody has called yet. Use the button Simulate a call.',40);return}cwwOn=true;const c=calls.splice(cwwAt,1)[0];calls.unshift(c);cwwAt=0;c.talk=1;say('Answer a call','Hold the CWW key down to talk to the highlighted caller. The caller turns green and moves to the top.',43)}else calls.forEach(c=>{if(c.talk){c.talk=0;c.old=1}})}
function call(){const n=WHO[who++%WHO.length],i=calls.findIndex(c=>c.t==n);if(i>=0)calls.splice(i,1);calls.unshift({t:n});{const mx=+(V['Service|CWW|Number of Entries#0']||9),r=V['Service|CWW|On New Caller'],old=cwwOn&&calls.length>1;calls.length=Math.min(calls.length,mx);cwwAt=!old||r=='Select New Call'||r=='Select If Idle'&&Date.now()-cwwUse>5000?0:Math.min(cwwAt+1,calls.length-1)}if(nav)leave();cwwOn=true;say('A call comes in','The newest caller comes in at the top on white. The highlighted caller is light blue. Hold CWW down to answer.',[41,42])}
function vol(w,d){const q=top();if(q&&q.n.x=='@test')return flash(`<${d>0?'+':'-'}${w=='aux'?'MENU':'MAIN'}>`);
 if(q&&!q.tap){if(w=='aux')q.n.f?scroll(-d):right(d);return}
 if(w=='aux'&&gk>=0){const k=st.keys[gk];k.g=Math.max(-81,Math.min(6,(k.g??6)+d*9));say('Listen volume of one key','The range is +6 to -80 dB, and then mute. The gain shows on the key.',[25,31]);return}
 if(w=='aux'&&mode?.page){key(d<0?'left':'right');return}
 const o=w=='main'?outs[oi]:ins[0];o.v=Math.max(-49,Math.min(10,o.v+d*2));showVol(o);say(w=='main'?'MAIN VOLUME':'AUX VOLUME',w=='main'?'Turns the speaker or headset louder or softer, from +10 to -48 dB and then mute. The step size is not documented. Press the knob for the next output.':'Turns the matrix input louder or softer, from +10 to -48 dB and then mute. OMNEO inputs join it once they are mixed to an output. Press the knob for the next input.',w=='main'?[32,33]:[34,35])}
function showVol(o){st.vol={n:o.n,db:dB(o.v),f:Math.max(0,(o.v+49)/59)};clearTimeout(volT);volT=setTimeout(()=>{if(V['Service|Display|Show Volume']!='Enabled'){st.vol=null;render()}},2500)}
function push(w){const q=top();if(q&&q.n.x=='@test')return flash(w=='aux'?'<MENU>':'<MAIN>');if(q||mode){key(w=='aux'?'sel':'clr');return}if(w=='main'){oi=(oi+1)%outs.length;showVol(outs[oi])}else showVol(ins[0])}

/* ---------- keypad ---------- */
let hold=0,longDone=false,pageT=0;
const PAGES=4;let page=1;
function key(b){const s=shift,q=top();clearTimeout(pageT);if(st.saver){st.saver=null;leave();return}
 if(q&&q.n.x=='@test'&&b!='clr')return;
 if(b=='shift'){setShift(!s);if(!s)say('SHIFT','Press SHIFT, let go, then press another button for its upper word. The keypad turns white. Press SHIFT again to cancel.',26);return}
 if(s){setShift(false);
  if(b=='menu'){start(KP_MENU.info);return}
  if(b=='loc'){if(nav)leave();mode={type:1};say('TYPE','Shows the types of assignment you can scroll through.',26);return}
  if(b=='left'||b=='right'){if(mode&&mode.page)return key(b);if(q)right(b=='left'?-1:1,true);else quick();return}
  if(b=='page')return key('page');
  if(b=='copy')return copyKey()}
 if(b=='menu'){if(nav)leave();else start(KP_MENU.root);return}
 if(b=='clr'){if(mode){mode=null;return}if(q){back();return}if(cwwOn)cwwOn=false;return}
 if(mode&&mode.page){if(b=='sel'){pageSet();return}if(b=='left'||b=='right'){mode.page=(mode.page-1+(b=='left'?-1:1)+PAGES)%PAGES+1;pageT=setTimeout(()=>{if(mode?.page)pageSet();render()},2000);return}}
 if(mode&&mode.copy&&b=='sel')return copyKey();
 if(q){if(b=='left')right(-1);if(b=='right')right(1);if(b=='sel')sel();return}
 if(b=='left'||b=='right'){if(cwwOn&&calls.length)cwwUse=Date.now(),cwwAt=Math.max(0,Math.min(calls.length-1,cwwAt+(b=='right'?1:-1)));else quick();return}
 if(b=='copy'){if(cwwOn&&calls.length){mode={copy:1,from:{a:calls[cwwAt].t.slice(0,4),c:'pp'}};say('COPY a caller to a key','Tap the key that should get this caller.',27)}else{mode={copy:1,wait:1};say('COPY','With a caller highlighted in the call waiting window, COPY and a tap on a key store that caller there. COPY and SEL, or SHIFT and COPY, copy one key to another: tap the source, then the target.',27)}return}
 if(b=='page'){if(nav)leave();mode={page};say('PAGE','The arrows choose a setup page: another set of assignments for the same keys. Its tab is yellow until SEL selects it, or until two seconds have passed, and then turquoise. Four pages are the default. The intercom system fills them, so the keys do not change here.',46);return}
 if(b=='loc'){mode={loc:1};say('LOC','Lists the intercom systems you can scroll names from.',26);return}
 if(b=='sel'){mode={grp:1};say('SEL','Outside the menu, SEL opens the assignment groups or Quick Assign. Service > Keypad > SEL Key decides which.',120)}}
const copyKey=()=>{if(nav)leave();mode={copy:1};say('COPY from key to key','Tap the key to copy from, then the key to copy to.',27)};
const quick=()=>{mode={quick:1};say('Arrows','Outside the menu, the arrows go through everyone you can call point-to-point. The highlighted name is white. Hold CWW down to talk to it. SHIFT and an arrow goes a page at a time.',40)};
const pageSet=()=>{page=mode.page;mode=null;say('Page '+page+' selected','The keys now belong to this setup page.',46)};

/* ---------- draw ---------- */
function say(t,w,p){said={t,w,p}}
function lcd(){const q=top();st.keys.forEach((k,i)=>{if(k.sp)return;k.talk=k.vt?1:k.on;k.listen=k.lon;k.green=0;if(q&&q.tap&&/^Group/.test(q.n.n)){const g=q.n.n.slice(-1);k.talk=k['m'+g];k.green=k['g'+g]}
  if(q&&q.tap&&q.n.n=='Lock'){k.green=k.lock==1;k.talk=k.lock==2}
  if((i==gk||st.keyGain)&&k.a!='----'){const g=k.g??6;k.db=g<-80?'Mute':g==6?'+6dB':'';k.f=Math.max(0,(g+80)/86)}else delete k.db});
 st.icons=hs?[muted?'hdstMute':'hs']:[outs[0].v<-48?'spkMute':'spk',muted?'micMute':'mic'];if(ins[0].v<-48)st.icons.push('mtxMute');
 st.cww=cwwOn?calls.map((c,i)=>({t:c.t,s:c.talk?'talk':i==cwwAt?'sel':c.old?'old':'new'})):null;st.cwwAt=cwwAt;st.menu=null;st.undoc=0;st.crumb='';st.kp=light.toLowerCase();
 if(V['Service|Display|Show Volume']=='Enabled'&&!st.vol){const o=outs[oi];st.vol={n:o.n,db:dB(o.v),f:Math.max(0,(o.v+49)/59)}}
 if(mode){st.undoc=1;if(mode.page){st.undoc=0;st.crumb='Setup pages';st.menu=[1,2,3,4].map(i=>({t:'Page '+i,hi:i==mode.page}))}return}
 if(!q)return;const n=q.n;st.crumb=(nav[0].n==KP_MENU.info?'INFO|':'Menu|')+path();
 if(n.x=='@list'){st.undoc=1;return}
 if(q.msg)st.menu=[{t:q.msg}];else if(q.tap)st.menu=[{t:/^Group/.test(n.n)&&q.master?'Tap Slave Key(s)':n.t||'Tap Key'}];else if(q.ask)st.menu=[{t:n.ask}];
 else if(n.k)st.menu=vis(n).map((k,i)=>({t:k.n,hi:i==q.i}));
 else if(n.c){const v=val(n,path());st.menu=opts(n.c).map((o,i)=>({t:nm(o),hi:i==q.i,on:n.many?(V[path()]||[]).includes(o):o==v}))}
 else if(n.f)st.menu=n.f.map(([l],i)=>({t:l+': '+(val(n,path(),i)||'--'),hi:i==q.i}));
 else if(n.x)st.menu=[{t:text(n)}]}
function explain(){const q=top();if(q&&!mode){if(q.n.t=='Adjust Minimum Key Volumes'&&said?.p==94)return said;let i=nav.length-1,n=q.n.k?vis(q.n)[q.i]:q.n,w=n.w,p=n.p,name=n.n;if(!w)for(;i>=0&&!w;i--)w=nav[i].n.w;
  const how=q.tap?'Tap a key above.':q.n.k?'The arrows or the '+KN+' knob move. SEL or a press on that knob opens.':q.n.c?(q.n.many?'SEL turns each source on or off. The check mark shows what is on.':q.n.msg?'Choose, then press SEL.':'SEL chooses. The check mark shows the current setting.'):q.n.f?'The '+KN+' knob changes the value. SEL goes to the next box.':q.ask?'Press SEL to confirm.':'CLR goes back.';return {t:name,w,p,how}}
 return said||{t:'Try the panel',w:'Press MENU to open the menu, or tap a key to talk. Every step is explained here.',p:[27,30]}}
let last='';
/* The manual pictures one menu screen (Compression, figure 5, p. 29). Every other menu is a plain text list under the display. */
function plain(){const T=$('#txt');st.pict=0;if(nav&&!mode&&top().n.n=='Compression'&&path()=='Audio Options|Advanced|Compression'){st.pict=1;st.crumb=V['Service|Display|Menu Context']=='Disabled'?'':path()+':';T.hidden=true;return}if(!st.menu){T.hidden=true;return}T.hidden=false;T.innerHTML=`<b>${esc(st.crumb.split('|').filter(Boolean).join(' > ')||'Menu')}</b><small>Text list. The manual does not picture this screen.</small><div>${st.menu.map(m=>`<span${m.hi?' class="h"':''}>${m.on?'✓ ':''}${esc(m.t)}</span>`).join('')}</div>`;st.menu=null;const h=T.querySelector('.h'),w=T.querySelector('div');if(h)w.scrollTop=Math.max(0,h.offsetTop-w.offsetTop-60)}
function render(){lcd();plain();if(!st.pict)delete st.crumb;{const c=$('#d0');KPLCD.draw(c.getContext('2d'),c.width,c.height,st)}
 document.querySelectorAll('[data-k] canvas').forEach(c=>KPLCD.legend(c.getContext('2d'),c.width,c.height,ALL.find(q=>q[0]==c.parentNode.dataset.k),st));
 const e=explain();const h=`<h3>${esc(e.t)}</h3><p>${esc(e.w)}</p>${st.undoc&&!(mode&&mode.copy)?'<p><small>The manual does not show what the display says at this point, so it stays empty here.</small></p>':''}${e.how?`<p><small>${esc(e.how)}</small></p>`:''}<p><small>Manual: ${[].concat(e.p).map(p=>`<a href="${MAN}#page=${p}" target="_blank" rel="noopener">page ${p}</a>`).join(', ')}</small></p>`;if(h!=last)$('#say').innerHTML=last=h;
 document.querySelectorAll('[data-dir]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dir==dir));
 const s={...st,keys:st.keys.map(k=>({...k}))};parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:s}},'*')}

const ALL=KPLCD.KEYS.flat();
const kb=e=>`<button data-k="${e[0]}" aria-label="${esc([e[2],e[1]].filter(Boolean).join(', shift '))}"><canvas width="124" height="96"></canvas></button>`,row=o=>`<div class="r">${[...Array(8)].map((_,i)=>`<button class="kk" data-key="${o+i}" aria-label="Key ${o+i+1}"></button>`).join('')}</div>`;
const disp=()=>`<div class="d">${row(0)}<canvas id="d0" width="1152" height="344" role="img" aria-label="Display"></canvas>${row(8)}</div>`;
const knob=(w,n)=>`<div class="kb"><button data-turn="${w}-" aria-label="${n} down">−</button><button class="push" data-push="${w}">${n}<br>press</button><button data-turn="${w}+" aria-label="${n} up">+</button></div>`;
$('#a').innerHTML=`<div class="bar"><button data-a="menu">Open the menu</button><button data-a="call">Simulate a call</button><button data-a="exit">Leave the menu</button></div>
<div class="p">${disp()}<div id="txt" class="txt" hidden></div><div class="dir" role="group" aria-label="Which way you push a lever key">A tap on a lever key means: ${[['talk','Talk (down)'],['listen','Listen (up)'],['gain','Hold up, to turn its volume']].map(([d,n])=>`<button data-dir="${d}">${n}</button>`).join('')}</div>
<div class="low"><div class="pad">${KPLCD.KEYS.map(r=>r.map(kb).join('')).join('')}</div><div class="kn">${knob('aux','AUX VOLUME')}${knob('main','MAIN VOLUME')}<div class="lv"><button data-l="mute">MIC MUTE<br>lift</button><button data-l="clr">CLR<br>lift</button><button data-l="sel">MIC SEL<br>press</button><button data-l="cww">CWW<br>hold</button></div></div></div></div><p class="note">Same keys as on the real panel, moved together to fit this page. The 3D model shows their real places. Names and callers come from pictures in the manual. A volume number only shows at the ends of the range, because the manual does not give the step size.</p><div class="say" id="say" aria-live="polite"></div>`;
const act=a=>{const [t,v]=a.split(':');if(t!='turn'&&gk>=0&&t!='gain'){st.keys[gk].lon=0;gk=-1}if(t=='key')key(v);if(t=='hold')leave();if(t=='menu'){leave();start(KP_MENU.root)}if(t=='call')call();if(t=='exit')leave();if(t=='mute')micMute();if(t=='micsel')micSel();if(t=='cwwup')cwwUp();if(t=='gain'){const d=dir;dir='gain';if(gk!=+v)press(+v);dir=d}if(t=='talk'||t=='listen'){const i=+v,k=st.keys[i];if(nav)leave();const f=t=='talk'?'on':'lon';k[f]=k[f]?0:1;say(t=='talk'?'Talk':'Listen',t=='talk'?'The red bar shows that talk is on.':'The green bar shows that listen is on.',[30,31])}if(t=='turn')vol(v.slice(0,-1),v.endsWith('+')?1:-1);if(t=='push')push(v);if(t=='shift')setShift(true);if(t=='seq')v.split(',').forEach(key);render()};
const P=e=>e.target.closest('button');
document.addEventListener('pointerdown',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.key!=null){b.setPointerCapture(e.pointerId);press(+d.key)}else if(d.l=='cww'){if(top()?.n.x=='@test')flash('<CWW>');else{cwwTalk(true);held={cww:1}}render()}else if(d.k=='clr'||d.push=='aux'){longDone=false;clearTimeout(hold);hold=setTimeout(()=>{if(nav){longDone=true;leave();render()}},500)}});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>{clearTimeout(hold);release()});
document.addEventListener('click',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.key!=null){if(!e.detail){press(+d.key);release()}return}
 if(longDone&&(d.k=='clr'||d.push=='aux')){longDone=false;return}
 if(d.k)key(d.k);else if(d.dir){dir=d.dir;if(dir!='gain'&&gk>=0){st.keys[gk].lon=0;gk=-1}}else if(d.turn)vol(d.turn.slice(0,-1),d.turn.endsWith('+')?1:-1);else if(d.push)push(d.push);else if(d.l){if(d.l=='cww')return;if(top()?.n.x=='@test')flash({mute:'<MUTE>',sel:'<MIC>',clr:'<CLR>'}[d.l]);else({mute:micMute,sel:micSel,clr:cwwUp})[d.l]()}else if(d.a)return act(d.a);render()});
addEventListener('keydown',e=>{const m={ArrowLeft:'left',ArrowRight:'right',Escape:'clr'}[e.key];if(m&&(nav||cwwOn||mode)){e.preventDefault();key(m);render()}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){goTo(g.go);render()}});
addEventListener('resize',render);effects();render();document.fonts?.load?.('500 20px "Share Tech Mono"').then(render);document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(render);
window.__sim={act,goTo,st,V,render,top:()=>top()?.n.n,press,release}})();
