/* Working copy of the KP-series panel. Behaviour follows the technical manual; names on the keys and callers come from its figures. */
(()=>{
const MAN='https://products.rtsintercoms.com/binary/F01U304914.pdf',id=(location.hash.slice(1)||'k5').split('/')[0],big=id[1]=='5',pb=id.endsWith('pb');
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const st=KPLCD.start(big,pb),V={},upg={},N=st.keys.length;
let nav=null,pack=false,shift=false,mode=null,dir='talk',light='blue',msgT=0,volT=0,said=null,hs=false,muted=false,afk=false,vm=null,vmList=[['N003','00.02','10 minutes ago']];
const outs=[{n:'Speaker',v:10},{n:'Rear Hdst',v:10}],ins=[{n:'Matrix',v:10},{n:'Aux 1',v:10}];let oi=0,ii=0;
const calls=[],WHO=['DIRECTOR','FRED'];let who=0,cwwOn=false,cwwAt=0;
const TYPE={cam:'ISO',lite:'PP',ext:'PP',dir:'PP',td:'PP',aud:'PP',ifo:'IFB',tel:'PP',pl:'PL',pp:'PP',ifb:'IFB',sl:' ',rly:'RY',iso:'ISO',upl:'UPL',ifsl:' ',auto:'AUTO'};
const cols={'Pt-to-Pt':'pp','Party Line':'pl','IFB':'ifb','Special List':'sl','Sys Relay':'rly','Camera ISO':'iso','UPL Resource':'upl','IFB Spcl List':'ifsl'},AUTO={'All Call':'AC','Auto Follow':'AF','Auto Listen':'AL','Auto Mute':'AM','Auto Recip':'AR','Auto Table':'AT','DIM':'DIM'};
const LIM=[-48,10],dB=v=>v<LIM[0]?'Mute':v==LIM[1]?'+10dB':'';

/* ---------- menu tree ---------- */
const vis=n=>(n.k||[]).filter(q=>(pack||!q.a)&&(big||!q.big)&&!q.trunk),opts=l=>l.filter(o=>pack||!o.endsWith('§')),nm=o=>o.replace('§','');
const top=()=>nav&&nav[nav.length-1],path=(to=nav.length)=>nav.slice(1,to).map(q=>q.n.n).join('|');
const val=(n,p,i)=>V[p+(i==null?'':'#'+i)]??(i==null?n.d:n.f[i][2]);
const open=n=>{const q={n,i:0};nav.push(q);if(n.c)q.i=Math.max(0,opts(n.c).indexOf(val(n,path())));if(n.t)q.tap=1;if(n.ask)q.ask=1;if(n.x&&!n.ask)view(n)};
const leave=()=>{if(top()?.n.x=='@test')st.keys.forEach(k=>{k.on=k.lon=0});nav=null;mode=null;clearViews();vm=null};
const back=()=>{const q=top();if(!q)return;if(q.n.x=='@test')st.keys.forEach(k=>{k.on=k.lon=0});if(q.tap&&q.n.f){q.tap=0;return}clearViews();nav.pop();if(!nav.length)nav=null};
function start(root){nav=[{n:root,i:0}];cwwOn=false;vm=null}
function clearViews(){st.keys.forEach(k=>{delete k.txt;delete k.bg;delete k.vt;delete k.vg});st.saver=null}
function view(n){const each=f=>st.keys.forEach(k=>k.sp||f(k)),q=top();
 if(n.x=='@types')each(k=>k.txt=k.a=='----'?'----':TYPE[k.c]||'PP');
 else if(n.x=='@matrix')each(k=>{if(k.a!='----'){k.txt='LOCL';k.bg='#66e01c'}});
 else if(n.x=='@off'){st.keys.forEach(k=>{if(n.n!='Listen Keys')k.on=0;if(n.n!='Talk Keys')k.lon=0})}
 else if(n.x=='@saver')st.saver='RTS';
 else if(n.x=='Level 2 Assignments')each(k=>k.txt=k.l2||'----');
 else if(n.x=='Listen Assignments')each(k=>k.txt=k.lsn||'----');
 else if(n.x=='@test')each(k=>k.txt='%%%%');
 else if(['Chime','Exclusive','Solo Keys','1-Touch Auto Dial'].includes(n.x)||/^Group/.test(n.x)&&path().startsWith('Display')){const o={Chime:'chime',Exclusive:'minus','Solo Keys':'star'}[n.x];each(k=>{if(o?k.ov==o:k['g'+n.x.slice(-1)]||k['m'+n.x.slice(-1)])k.vt=1})}}
const text=n=>({'@types':'Assign Types','@matrix':'Key Assignment Matrices','@off':'Keys Turned Off','@mac':'<MAC address>','@id':'<port number and name>','@version':'Version X.X.X','@saver':'','@test':'Test Panel'})[n.x]??n.x;
function flash(t){const q=top();q.msg=t;clearTimeout(msgT);msgT=setTimeout(()=>{if(q.msg){delete q.msg;if(top()==q&&q.n.c&&q.n.msg)back();render()}},1700)}
function right(d,page){const q=top();if(!q||q.tap)return;const n=q.n;
 if(n.k){const l=vis(n).length;q.i=page?Math.max(0,Math.min(l-1,q.i+d*8)):(q.i+d+l)%l}
 else if(n.c){const l=opts(n.c).length;q.i=page?Math.max(0,Math.min(l-1,q.i+d*8)):(q.i+d+l)%l}
 else if(n.f)q.i=(q.i+d+n.f.length)%n.f.length}
function down(d,page){const q=top();if(!q||q.tap)return;const n=q.n;if(!n.f)return right(d,page);const o=opts(n.f[q.i][1]),v=val(n,path(),q.i),at=o.findIndex(e=>nm(e)==nm(v));if(o.length>12&&/dB$|%$/.test(nm(o[0]))){/* only the values the manual names: the ends of the range, mute and the default */const E=o.filter((e,i)=>!i||e==n.f[q.i][2]||e=='Mute'||i==o.length-1||o[i+1]=='Mute'),w=E.findIndex(e=>nm(e)==nm(v));V[path()+'#'+q.i]=E[Math.max(0,Math.min(E.length-1,w+d))]}else V[path()+'#'+q.i]=o[Math.max(0,Math.min(o.length-1,at+d*(page?5:1)))];effects()}
function sel(){const q=top();if(!q)return;const n=q.n;if(q.msg)return;if(q.tap)return;
 if(q.ask){delete q.ask;view(n);return}
 if(n.tif){tif(n.k[q.i].n);return}
 if(n.k)return open(vis(n)[q.i]);
 if(n.c){const o=opts(n.c)[q.i],p=path();if(n.msg){if(o=='Cancel')return back();if(/reset/i.test(n.msg[o])){for(const k in V)if(o=='Do Reset'&&n.n=='Reset Cfg')delete V[k];st.keys.forEach(k=>k.g=0)}return flash(n.msg[o])}
  if(n.many){const l=V[p]=(V[p]||[]).slice(),i=l.indexOf(o);i<0?l.push(o):l.splice(i,1)}else V[p]=o;effects();return}
 if(n.f){if(q.i<n.f.length-1)q.i++;else if(n.after)q.tap=1;else back();return}
 if(n.x&&!/^@/.test(n.x))back()}
function goTo(p){start(p.startsWith('INFO')?KP_MENU.info:KP_MENU.root);const parts=p.split('|');if(parts[0]=='INFO')parts.shift();for(const s of parts){const q=top(),l=vis(q.n),i=l.findIndex(k=>k.n==s);if(i<0){if((q.n.k||[]).some(k=>k.n==s&&k.a)){pack=true;render();return goTo(p)}break}q.i=i;const n=l[i];if(s!=parts.at(-1)||n.k||n.c||n.f)open(n)}}
function effects(){const v=p=>V[p];st.kp32=v('Service|Display|KP32 Emulation')=='Enabled';st.tone=v('Audio Options|Tone Gen|Tone')=='Tone On'||v('Tone')=='Tone On'?((v('Audio Options|Tone Gen|Frequency')||'500')[0]=='1'?'1kHz':'500Hz'):null;st.left=[];const set=n=>v('Service|Keypad|Backlight|Setup|'+n+'#1');light=shift?set('Shift State')||'White':set('Active')||'Blue'}

/* ---------- keys ---------- */
function tapKey(i,d){const k=st.keys[i],q=top();if(k.sp)return special(i,d);
 if(mode&&mode.copy){if(mode.from){const f=mode.from;Object.assign(k,{a:f.a,c:f.c,lsn:f.lsn,l2:f.l2});mode=null}else if(mode.pick)mode.from=k;return}
 if(mode&&mode.page!=null){mode={done:1,page:mode.page};return}
 if(mode&&mode.dial){tifStart(k);return}if(mode&&mode.drop){mode=null;k.on=0;return}
 if(q&&q.tap){const n=q.n,up=d=='listen';
  if(n.put){const lv=n.n,par=nav[nav.length-3].n.n;if(lv=='Listen')k.lsn=n.put;else if(lv=='Talk Lvl2')k.l2=n.put;else{k.a=n.put;k.c=cols[par];k.lsn=lv.includes('+')?lv.slice(5):k.lsn}k.touched=1}
  else if(path().includes('Auto Funcs')){const a=AUTO[n.n];if(a=='AC'){k.a='AC';k.c='auto'}else if(a=='DIM')k.l2='DIM';else k.lsn=a;k.touched=1}
  else if(n.after=='chime'){const none=val(n,path(),0)=='<none>';k.ov=none?null:'chime'}
  else if(n.n=='Clear'){k.ov=null;[1,2,3,4].forEach(g=>{delete k['g'+g];delete k['m'+g]})}
  else if(/^Group/.test(n.n)){const g=n.n.slice(-1);if(!q.master){st.keys.forEach(o=>{delete o['g'+g];delete o['m'+g]});k['m'+g]=1;k.ov='plus';q.master=1}else k['g'+g]=k['g'+g]?0:1}
  else if(n.n=='Solo'){const on=k.ov=='star';st.keys.forEach(o=>{if(o.ov=='star')o.ov=null});k.ov=on?null:'star'}
  else if(n.n=='Lock'){k.lock=((k.lock||0)+1)%3;k.on=k.lock==1?1:0;k.ov=k.lock?'lock':null}
  else if(n.n=='Per Key')k.nolatch=!k.nolatch;
  else if(n.n=='Minimum')k.db='min';
  else if(n.ov)k.ov=k.ov==n.ov?null:n.ov;
  else k.vt=!k.vt;
  return true}
 return false}
function special(i,d){if(i==14)d=='listen'?micMute():micSel();else d=='listen'?cwwUp():cwwTalk(true)}
let held=null;
function press(i){const k=st.keys[i],d=pb&&shift?'listen':pb&&mode&&mode.lstn?'listen':dir;if(k.sp){tapKey(i,d);held=k.sp[0]=='CWW'&&d!='listen'?{cww:1}:null;if(pb&&shift)setShift(false);render();return}
 if(top()?.n.x=='@test'){k.txt={talk:'OK',listen:'%%%%',volm:'<<<',volp:'>>>'}[d];k.on=d=='talk'?1:0;k.lon=d=='listen'?1:0;render();return}
 if(d=='volm'||d=='volp'){if(top()?.tap&&top().n.n!='Minimum')return;if(!top()?.tap&&V['Audio Options|Key Volumes|Adjust']=='Disabled'){say('Listen volume of keys','Changing key volume is switched off in Audio Options > Key Volumes > Adjust.',205);return}k.g=Math.max(-81,Math.min(6,(k.g??6)+(d=='volp'?9:-9)));k.db=k.g<-80?'Mute':dBk(k.g);k.f=Math.max(0,(k.g+80)/86);clearTimeout(k.t);k.t=setTimeout(()=>{delete k.db;render()},1800);say('Listen volume of one key','Push the lever left or right to make this person softer or louder. The range is +6 to -80 dB, and then mute.',50);render();return}
 if(tapKey(i,d)!==false){if(pb&&shift)setShift(false);render();return}
 if(nav&&!nav[0].n.tif)leave();
 const f=d=='listen'?'lon':'on',was=!!k[f];if(k.lock){say('Locked key','This key is locked, so it cannot be changed. Unlock it in Key Options > Lock.',229);return}
 k[f]=1;held={k,f,was,t:Date.now()};if(f=='on'){if(k.lsn=='AL'||k.lsn=='AR')k.lon=1;if(k.lsn=='AM')k.lon=0;if(k.ov=='minus')st.keys.forEach(o=>{if(o!=k&&o.ov=='minus')o.on=0});if(k.a=='AC'){for(let j=i-1;j>=Math.floor(i/16)*16&&st.keys[j].a!='AC';j--)if(st.keys[j].a!='----'&&!st.keys[j].sp)st.keys[j].on=1}
  for(const g of [1,2,3,4])if(k['m'+g])st.keys.forEach(o=>{if(o['g'+g])o.on=1})}
 if(k.c=='tel'&&f=='on'&&!was)tifStart(k);
 else say(f=='on'?'Talk':'Listen',k.a=='----'?'This key has no assignment yet, so nobody hears you. Put one on it in Key Assign.':f=='on'?'Tap to talk hands-free: the key stays on. Hold it to talk only for as long as you hold. The red bar shows that talk is on.':'You now hear this person or line. The green bar shows that listen is on.',k.a=='----'?218:f=='on'?[48,228]:[48,50]);
 if(pb&&shift)setShift(false);render()}
const dBk=v=>v==6?'+6dB':'';
function release(){if(!held)return;const h=held;held=null;if(h.cww){cwwTalk(false);render();return}const long=Date.now()-h.t>500,latch=V['Key Options|Latching|Global']!='Disabled'&&!h.k.nolatch;if(h.was||long||!latch){h.k[h.f]=0;if(h.f=='on'){if(h.k.lsn=='AL')h.k.lon=0;for(const g of [1,2,3,4])if(h.k['m'+g])st.keys.forEach(o=>{if(o['g'+g])o.on=0})}}render()}
/* telephone keys */
const TIF={n:'TIF',tif:1,p:259,w:'A key that goes to a telephone line opens this short menu.',k:[['Auto Dial','Dials a number stored in the panel.',260],['Hang Up','Ends the call.',260],['Manual Dial','Type a number on the keypad and press SEL to call.',259],['Redial','Calls the last number again.',260]].map(([n,w,p])=>({n,w,p}))};let telKey=null,dial=null;
function tifStart(k){telKey=k;mode=null;nav=[{n:TIF,i:0}];k.on=1}
function tif(n){if(n=='Hang Up'){telKey.on=0;dial=null;leave()}else if(n=='Manual Dial'){dial='';mode={type:1}}else{mode={calling:n}}}

/* ---------- other controls ---------- */
function setShift(v){shift=v;effects()}
function micMute(){if(V['Audio Options|Mic Mute']=='Disabled')return;muted=!muted;say('MIC MUTE','Mutes the microphone in use. Press again to open it. In Audio Options > Mic Mute you can change it to work only while held, or switch it off.',[64,208])}
function micSel(){hs=!hs;say('MIC SEL.','Changes between panel microphone with speaker, and headset. It only switches items that are set to Switched.',65)}
function cwwUp(){if(!cwwOn){if(nav)leave();cwwOn=true;cwwAt=0}else if(calls.length){calls.splice(cwwAt,1);cwwAt=Math.max(0,Math.min(cwwAt,calls.length-1))}say('Call waiting window','Lift the key to open the list of recent callers. Lift again to remove the highlighted one. The arrow buttons move through the list. CLR hides it.',[62,63])}
function cwwTalk(on){if(on){if(!calls.length){say('Call waiting window','Nobody has called yet. Use the button Simulate a call.',61);return}cwwOn=true;const c=calls.splice(cwwAt,1)[0];calls.unshift(c);cwwAt=0;c.talk=1;say('Answer a call','Hold the CWW key down to talk to the highlighted caller. The caller turns green and moves to the top.',63)}else calls.forEach(c=>{if(c.talk){c.talk=0;c.old=1}})}
function call(){const n=WHO[who++%WHO.length],i=calls.findIndex(c=>c.t==n);if(i>=0)calls.splice(i,1);calls.unshift({t:n});const mx=+(V['Service|CWW|Number of Entries#0']||9);calls.length=Math.min(calls.length,mx);const r=V['Service|CWW|On New Caller'];if(r!='Select New Call'&&r!='Select If Idle'&&calls.length>1&&cwwOn)cwwAt=Math.min(cwwAt+1,calls.length-1);else cwwAt=0;if(nav)leave();cwwOn=true;say('A call comes in','The newest caller is at the top on white. The highlighted caller is light blue. Hold CWW down to answer.',[61,62])}
function vol(w,d){const q=top();if(q&&!q.tap){if(w=='aux')(q.n.f?down:right)(q.n.f?-d:d);return}if(vm&&w=='aux'){vm.i=Math.max(0,Math.min(vmList.length-1,vm.i+d));return}const o=w=='main'?outs[oi]:ins[ii];o.v=Math.max(-49,Math.min(10,o.v+d*2));showVol(o);say(w=='main'?'MAIN VOLUME':'AUX VOLUME',w=='main'?'Turns the speaker or headset louder or softer, from +10 to -48 dB and then mute. The step size is not documented. Press the knob to switch between them.':'Turns an input, such as the matrix or Aux 1, louder or softer. Press the knob for the next input. In a menu it moves the highlight.',w=='main'?[52,53]:[54,55,47])}
function showVol(o){st.vol={n:o.n,db:dB(o.v),f:Math.max(0,(o.v+49)/59)};clearTimeout(volT);volT=setTimeout(()=>{if(V['Service|Display|Show Volume']!='Enabled'){st.vol=null;render()}},2500)}
function push(w){if(top()||mode||vm){w=='aux'?key('sel'):key('clr');return}if(w=='main'){oi=(oi+1)%outs.length;showVol(outs[oi])}else{ii=(ii+1)%ins.length;showVol(ins[ii])}}

/* ---------- keypad ---------- */
const DIG={k1:'1',k2:'2',k3:'3',k4:'4',k5:'5',k6:'6',k7:'7',k8:'8',k9:'9',shift:'0',clr:'*'};
const UP={upg3:['UPG 3','UPG 8'],upg4:['UPG 4','UPG 9'],k3:['UPG 1','UPG 2'],menu2:[null,'UPG 5'],fwd:[null,'UPG 6'],back:[null,'UPG 7']};
let hold=0,longDone=false;
function key(b){const s=shift,q=top();if(st.saver){st.saver=null;leave();return}
 if(q&&q.n.x=='@test'&&b!='clr'){const t={menu2:'Menu',fwd:'Fwd',back:'Back',upg3:'UPG3',upg4:'UPG4'}[b];if(t)q.msg='<'+t+'>';else delete q.msg;return}
 if(mode&&mode.type&&b!='sel'){if(b=='clr'){if(dial)dial=dial.slice(0,-1);else{mode=null;dial=null}}else if(DIG[b])dial+=DIG[b];return}
 if(mode&&mode.type){mode={calling:dial};return}
 if(mode&&mode.calling){mode=null;telKey.on=0;leave();return}
 if(b=='shift'){setShift(!s);if(!s)say('SHIFT','Press SHIFT, let go, then press another button for the small text on it. The keypad turns white. Press SHIFT again to cancel.',41);return}
 if(s){setShift(false);
  if(b=='k5'){start(KP_MENU.info);return}
  if(b=='k1'){leave();start(KP_MENU.root);nav[0].i=1;open(KP_MENU.root.k[1]);open(KP_MENU.root.k[1].k[0]);return}
  if(b=='k2'){if(!pack){say('AFK, away from keypanel','Lets callers leave you a message. It needs the Audio Package. Switch on Add-on packages above to try it.',[42,68]);return}afk=!afk;effects();say('AFK, away from keypanel','Callers now see that you are away and can leave a voice message. Press SHIFT and AFK again to turn it off.',[42,70]);return}
  if(b=='k8'){if(!pack){say('VM, voice messages','Plays messages that callers left. It needs the Audio Package. Switch on Add-on packages above to try it.',[44,71]);return}leave();vm={i:0};say('Voice messages','The arrows choose a message, SEL opens and plays it. SHIFT and CLR deletes it. Hold CWW down to call the person back.',[71,72,73]);return}
  if(vm&&b=='clr'){vmList.splice(vm.i,1);vm.i=0;if(!vmList.length)vm=null;return}
  if(b=='k4'||b=='k6'){if(q)right(b=='k4'?-1:1,true);else scroll(b=='k4'?-8:8);return}
  if(b=='k7'){leave();mode={copy:1,pick:1};say('COPY from key to key','Tap the key to copy from, then the key to copy to.',43);return}
  if(b=='k9'&&pb){leave();mode={lstn:1};say('LSTN','The pushbuttons now switch listen instead of talk. Press CLR to go back.',44);return}
  if(b=='clr'){mode={drop:1};say('DROP','Tap a telephone key to end its call.',45);return}
  if(b=='sel'){mode={dial:1};say('DIAL','Tap a telephone key to dial a number on it. None of the keys here is a telephone key.',45);return}
  if(UP[b])return runUpg(UP[b][1]);return}
 if(mode&&mode.pageIn){if(DIG[b]&&/\d/.test(DIG[b])&&DIG[b]!='0'){mode={page:DIG[b]};return}}
 if(b=='menu2'||b=='k5'){if(nav&&!nav[0].n.tif)leave();else{vm=null;mode=null;start(KP_MENU.root)}return}
 if(b=='clr'){if(vm){vm.play?vm.play=0:vm=null;return}if(mode){mode=null;return}if(q){back();return}if(cwwOn)cwwOn=false;return}
 if(b=='back'){if(vm)return key('clr');if(q&&(nav.length>1||q.tap))back();return}
 if(vm){if(b=='k2')vm.i=Math.max(0,vm.i-1);if(b=='k8')vm.i=Math.min(vmList.length-1,vm.i+1);if(b=='sel'||b=='fwd'){vm.play=vm.play?(vm.play==2?1:2):1}return}
 if(q){if(b=='k4')right(-1);if(b=='k6')right(1);if(b=='k2')down(-1);if(b=='k8')down(1);if(b=='sel'||b=='fwd'&&!q.tap)sel();else if(b=='fwd'&&/^Group/.test(q.n.n))q.master=1;if(UP[b]?.[0])runUpg(UP[b][0]);return}
 if(b=='k2'||b=='k8'){if(cwwOn){cwwAt=Math.max(0,Math.min(calls.length-1,cwwAt+(b=='k8'?1:-1)));return}return scroll(b=='k8'?1:-1)}
 if(b=='k4')return scroll(-1);if(b=='k6')return scroll(1);
 if(b=='k7'){if(cwwOn&&calls.length){mode={copy:1,from:{a:calls[cwwAt].t.slice(0,4),c:'pp'}};say('COPY a caller to a key','Tap the key that should get this caller.',43)}else{mode={copy:1};say('COPY','With a caller highlighted in the call waiting window, COPY and a key stores that caller on the key. SHIFT and COPY copies one key to another.',43)}return}
 if(b=='k9'){mode={pageIn:1};say('PAGE','Type a page number, then tap a key in the row that should show that page. A setup page is another set of assignments for the same keys. The intercom system fills the pages, so this copy stops after the tap.',67);return}
 if(b=='k1'){mode={loc:1};say('LOC','Lists the intercom systems you can reach. The manual does not show this list.',42);return}
 if(b=='sel'){if(mode&&mode.scroll!=null){return}mode={grp:1};say('SEL','Opens the assignment groups that the system manager made. Service > Keypad > SEL Key can change this job.',245);return}
 if(UP[b]?.[0])runUpg(UP[b][0])}
const LIST=['RGUE','BASE','ANC1','CAM2'];
function scroll(d){const i=mode&&mode.scroll!=null?mode.scroll:-1;mode={scroll:Math.max(0,Math.min(LIST.length-1,i+d))};say('Quick select','The arrows walk through everyone you can call. Hold CWW down to talk to the highlighted name. SHIFT and an arrow jumps a page.',60)}
function runUpg(n){if(!upg[n]){say(n,'Nothing is stored on this button yet. Open any menu place, then hold the button for two seconds to store it.',73);return}goTo(upg[n]);say(n,'Jumps straight to the stored menu place: '+upg[n].split('|').join(' > ')+'.',73)}
function saveUpg(b){const u=UP[b];const n=u&&u[shift?1:0];if(!n||!nav||nav[0].n.tif)return false;const q=top(),sub=q.n.k?vis(q.n)[q.i].n:'';upg[n]=(nav[0].n==KP_MENU.info?'INFO|':'')+[path(),sub].filter(Boolean).join('|');setShift(false);flash('Menu position saved');say(n,'Stored. Press CLR until the menu closes, then press the button to come back here.',73);return true}

/* ---------- draw ---------- */
function say(t,w,p){said={t,w,p}}
function lcd(){const q=top();st.keys.forEach(k=>{if(k.sp)return;k.talk=k.vt?1:k.on;k.listen=k.lon;k.green=0;if(q&&q.tap&&/^Group/.test(q.n.n)){const g=q.n.n.slice(-1);k.talk=k['m'+g];k.green=k['g'+g]}});
 st.icons=hs?[muted?'hdstMute':'hs']:[outs[0].v<-48?'spkMute':'spk',...(muted?['micMute']:[]),'hs'];if(ins[0].v<-48)st.icons.push('mtxMute');
 st.cww=cwwOn?calls.map((c,i)=>({t:c.t,s:c.talk?'talk':i==cwwAt?'sel':c.old?'old':'new'})):null;st.cwwAt=cwwAt;st.menu=null;st.crumb=undefined;st.note=null;st.undoc=0;st.pict=null;st.kp=light.toLowerCase();
 if(V['Service|Display|Show Volume']=='Enabled'&&!st.vol){const o=outs[oi];st.vol={n:o.n,db:dB(o.v),f:Math.max(0,(o.v+49)/59)}}
 const msg=(...a)=>{st.menu=a.map((t,i)=>t?{t,w:2,...(i>0&&i==a.hi?{hi:1}:{})}:null)};
 const blank=()=>{st.menu=[];st.undoc=1};
 if(mode){if(mode.copy)blank();if(mode.pageIn)blank();if(mode.page)blank();if(mode.loc)blank();if(mode.grp)blank();if(mode.lstn)msg('Toggle Key Listen States');if(mode.dial||mode.drop)msg('Tap Key');if(mode.type)msg('Dial: '+dial);if(mode.calling)st.menu=[{t:'Hang Up',hi:1}];if(mode.scroll!=null){const a=Math.floor(mode.scroll/8)*8;st.menu=LIST.slice(a,a+8).map((t,i)=>({t,hi:a+i==mode.scroll}))}st.crumb='';return}
 if(vm){const v=vmList[vm.i];st.crumb=vm.play?'VM Playback:':'Voice Messages:';st.pict=[71,72];st.menu=[{t:`#${vm.i+1}:${v[0]}`,hi:!vm.play},{t:`[${v[1]}]`},...(vm.play?[{t:'◀◀'},{t:vm.play==2?'❚❚':'▶',hi:1},{t:'▶▶'}]:[{t:v[2]}])];return}
 if(!q)return;const n=q.n;let crumb=path()+(nav.length>1?':':'');if(nav[0].n==KP_MENU.info)crumb='INFO'+(crumb?'|'+crumb:':');if(nav[0].n.tif)crumb='';if(V['Service|Display|Menu Context']=='Disabled')crumb='';st.crumb=crumb;
 if(q.msg)return void(st.menu=[{t:q.msg,w:2}]);
 if(q.tap){st.menu=[{t:/^Group/.test(n.n)&&q.master?'Tap Slave Key(s)':n.t||'Tap Key',w:2}];return}
 if(q.ask){st.menu=[{t:n.ask,w:2}];return}
 if(n.k){const l=vis(n),a=Math.floor(q.i/8)*8;st.menu=l.slice(a,a+8).map((k,i)=>({t:k.n,hi:a+i==q.i}));}
 else if(n.c){const l=opts(n.c),a=Math.floor(q.i/8)*8,v=val(n,path());st.menu=l.slice(a,a+8).map((o,i)=>({t:nm(o),hi:a+i==q.i,ar:n.many?(V[path()]||[]).includes(o):o==v}));}
 else if(n.f)st.menu=n.f.flatMap(([l],i)=>[{t:l+':',lab:1},{t:nm(val(n,path(),i))||'--',hi:i==q.i}]);
 else if(n.x)st.menu=[{t:text(n),w:2}]}
function explain(){const q=top();if(q&&!mode){let i=nav.length-1,n=q.n.k?(q.n.tif?q.n.k[q.i]:vis(q.n)[q.i]):q.n,w=n.w,p=n.p,name=n.n;if(!w)for(;i>=0&&!w;i--)w=nav[i].n.w;
  const how=q.tap?(pb?'Press a key above to use it. SHIFT and a key is listen.':'Tap a key above. TALK or LISTEN chooses the side.'):q.n.k?'Left and right arrows move. SEL opens.':q.n.c?(q.n.many?'SEL turns each source on or off. The arrow marks what is on.':q.n.msg?'Choose, then press SEL.':'SEL chooses. The arrow marks the current setting.'):q.n.f?'Up and down change the value. Left and right change the box.':q.ask?'Press SEL to confirm.':'CLR goes back.';return {t:name,w,p,how}}
 return said||{t:'Try the panel',w:big?'Press MENU to open the menu, or tap a key to talk. Every step is explained here.':'Press MENU (5) to open the menu, or tap a key to talk. Every step is explained here.',p:[41,48]}}
let last='';
/* The manual pictures only the voice messages (p. 71, 72) and one menu (Mic Priority, p. 47), both on the KP-5032. Every other menu is a plain text list under the displays. */
function plain(){const q=top(),T=$('#txt');if(nav&&path()=='Audio Options|Advanced|AEC|Mic Priority')st.pict=[47];if(!st.menu||(big&&st.pict)||st.undoc){T.hidden=true;if(st.undoc)st.menu=null;return}
 const c=st.crumb,L=q&&!mode&&!vm&&!q.msg&&!q.tap&&!q.ask?(q.n.k?vis(q.n).map((k,i)=>[k.n,i==q.i]):q.n.c?opts(q.n.c).map((o,i)=>[nm(o),i==q.i,q.n.many?(V[path()]||[]).includes(o):o==val(q.n,path())]):null):null;
 const items=L||st.menu.filter(Boolean).map(m=>[m.t,m.hi]);T.hidden=false;T.innerHTML=`<b>${esc(c?c.replace(/:$/,'').split('|').join(' > '):'Menu')}</b><small>Text list. The manual does not picture this screen${big?'':' on the KP-4016'}.</small><div>${items.map(([t,h,on])=>`<span${h?' class="h"':''}>${on?'✓ ':''}${esc(t)}</span>`).join('')}</div>`;st.menu=null;st.crumb=undefined;const h=T.querySelector('.h'),w=T.querySelector('div');if(h)w.scrollTop=Math.max(0,h.offsetTop-w.offsetTop-60)}
function render(){lcd();plain();for(const i of [0,1]){const c=$('#d'+i);KPLCD.draw(c.getContext('2d'),c.width,c.height,st,i)}
 document.querySelectorAll('[data-k] canvas').forEach(c=>{const e=ALL.find(q=>q[0]==c.parentNode.dataset.k);KPLCD.legend(c.getContext('2d'),c.width,c.height,e,st,pb)});
 const e=explain();const h=`<h3>${esc(e.t)}</h3><p>${esc(e.w)}</p>${st.undoc?'<p><small>The manual does not show what the display says at this point, so it stays empty here.</small></p>':''}${e.how?`<p><small>${esc(e.how)}</small></p>`:''}<p><small>Manual: ${[].concat(e.p).map(p=>`<a href="${MAN}#page=${p}" target="_blank" rel="noopener">page ${p}</a>`).join(', ')}</small></p>`;if(h!=last)$('#say').innerHTML=last=h;
 $('#pack').setAttribute('aria-pressed',pack);document.querySelectorAll('[data-dir]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dir==dir));
 const keep=({t,...k})=>k,s={...st,keys:st.keys.map(keep)};parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:s}},'*')}

const ALL=[...(big?KPLCD.KEYS.side:[]),...KPLCD.KEYS.pad.flat()];
const kb=e=>`<button data-k="${e[0]}" aria-label="${esc([e[3],e[2]].filter(Boolean).join(', shift '))}"><canvas width="124" height="96"></canvas></button>`,row=(o)=>`<div class="r">${[...Array(8)].map((_,i)=>`<button class="kk" data-key="${o+i}" aria-label="Key ${o+i+1}"></button>`).join('')}</div>`;
const disp=i=>{const c=`<canvas id="d${i}" width="1152" height="${big?344:180}" role="img" aria-label="${i?'Right':'Left'} display"></canvas>`;return `<div class="d">${big?row(i*8):''}${c}${row(i*8+(big?16:0))}</div>`};
const knob=(w,n)=>`<div class="kb"><button data-turn="${w}-" aria-label="${n} down">−</button><button class="push" data-push="${w}">${n}<br>press</button><button data-turn="${w}+" aria-label="${n} up">+</button></div>`;
$('#a').innerHTML=`<div class="bar"><button data-a="menu">Open the menu</button><button data-a="call">Simulate a call</button><button data-a="exit">Leave the menu</button><button id="pack" data-a="pack">Add-on packages</button></div>
<div class="p">${disp(0)}${disp(1)}<div id="txt" class="txt" hidden></div>${pb?'':`<div class="dir" role="group" aria-label="Which way you push a lever key">A tap on a lever key means: ${[['talk','Talk (down)'],['listen','Listen (up)'],['volm','Vol- (left)'],['volp','Vol+ (right)']].map(([d,n])=>`<button data-dir="${d}">${n}</button>`).join('')}</div>`}
<div class="low"><div class="pad ${big?'big':''}">${KPLCD.KEYS.pad.map((r,i)=>(big?kb(KPLCD.KEYS.side[i]):'')+r.map(kb).join('')).join('')}${big?kb(KPLCD.KEYS.side[4]):''}</div>
<div class="kn">${knob('aux','AUX VOLUME')}${knob('main','MAIN VOLUME')}${big?`<div class="lv"><button data-l="mute">MIC MUTE<br>lift</button><button data-l="clr">CLR<br>lift</button><button data-l="sel">MIC SEL.<br>press</button><button data-l="cww">CWW<br>hold</button></div>`:''}</div></div></div><p class="note">Same keys as on the real panel, moved together to fit this page. The 3D model shows their real places. Names and callers come from pictures in the manual. A volume number only shows at the ends of the range, because the manual does not give the step size.</p><div class="say" id="say" aria-live="polite"></div>`;
const act=a=>{const [t,v]=a.split(':');if(t=='key')key(v);if(t=='hold'&&v=='clr')leave();if(t=='menu'){leave();start(KP_MENU.root)}if(t=='call')call();if(t=='exit')leave();if(t=='pack'){pack=!pack;if(!pack){afk=false;vm=null;leave()}effects()}if(t=='mute')micMute();if(t=='micsel')micSel();if(t=='cwwup')cwwUp();if(t=='talk'||t=='listen'){const i=+v,k=st.keys[i];if(nav)leave();k[t=='talk'?'on':'lon']=k[t=='talk'?'on':'lon']?0:1;say(t=='talk'?'Talk':'Listen',t=='talk'?'The red bar shows that talk is on.':'The green bar shows that listen is on.',[48,50])}if(t=='turn')vol(v.slice(0,-1),v.endsWith('+')?1:-1);if(t=='push')push(v);if(t=='shift'){setShift(true)}if(t=='seq')v.split(',').forEach(key);render()};
const P=e=>e.target.closest('button');
document.addEventListener('pointerdown',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.key!=null){b.setPointerCapture(e.pointerId);press(+d.key)}else if(d.k){longDone=false;clearTimeout(hold);hold=setTimeout(()=>{if(d.k=='clr'){longDone=true;leave();render()}},500);if(UP[d.k])hold=setTimeout(()=>{if(saveUpg(d.k)){longDone=true;render()}},2000)}else if(d.l=='cww'){cwwTalk(true);render()}});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,e=>{clearTimeout(hold);const b=P(e);release();if(calls.some(c=>c.talk)){cwwTalk(false);render()}});
document.addEventListener('click',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.key!=null){if(!e.detail){press(+d.key);release()}return}
 if(d.k){if(longDone){longDone=false;return}key(d.k)}else if(d.dir)dir=d.dir;else if(d.turn)vol(d.turn.slice(0,-1),d.turn.endsWith('+')?1:-1);else if(d.push)push(d.push);else if(d.l=='mute')micMute();else if(d.l=='sel')micSel();else if(d.l=='clr')cwwUp();else if(d.a)return act(d.a);render()});
addEventListener('keydown',e=>{const m={ArrowLeft:'k4',ArrowRight:'k6',ArrowUp:'k2',ArrowDown:'k8',Escape:'clr'}[e.key];if(m&&(nav||cwwOn||vm)){e.preventDefault();key(m);render()}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){goTo(g.go);render()}});
addEventListener('resize',render);effects();render();document.fonts?.load?.('500 20px "Share Tech Mono"').then(render);document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(render);
window.__sim={act,goTo,st,V,render,top:()=>top()?.n.n}})();
