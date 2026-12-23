/* Working copy of the PAP-5032. Behaviour follows the technical manual; the names on the keys come from its figures. */
(()=>{
const MAN='https://products.rtsintercoms.com/download/100142';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const st=PAPLCD.start(),V={},upg={};
let nav=null,shift=false,mode=null,light='blue',msgT=0,volT=0,said=null,hs=false,held=null,gainT=0;
const outs=[{n:'Speaker',v:10,max:10},{n:'Rear Hdst',v:10,max:24}],ins=[{n:'Matrix',v:10,max:10},{n:'Aux 1',v:10,max:10}];let oi=0,ii=0;
const dB=o=>o.v<-48?'Mute':o.v==10||o.v==o.max?'+'+o.v+'dB':'';
const SRC=k=>k.c=='pp',isL=i=>i%16<8;

/* ---------- menu tree ---------- */
const vis=n=>n.k||[],top=()=>nav&&nav[nav.length-1],path=(to=nav.length)=>nav.slice(1,to).map(q=>q.n.n).join('|');
const val=(n,p,i)=>V[p+(i==null?'':'#'+i)]??(i==null?n.d:n.f[i][2]),opt=p=>V[p];
const swapOff=n=>['Control','Key States'].includes(n.n)&&nav&&path().endsWith('Panel Swap')&&(!opt('Key Options|Panel Swap|Virtual EKPs')||opt('Key Options|Panel Swap|Virtual EKPs')=='None');
const open=n=>{if(swapOff(n))return say(n.n,'Not available yet: first choose at least one panel under Virtual EKPs.',92);const q={n,i:0};nav.push(q);if(n.c)q.i=Math.max(0,n.c.indexOf(val(n,path())));if(n.t)q.tap=1;if(n.ask)q.ask=1;if(n.x&&!n.ask)view(n)};
function endTest(){st.keys.forEach(k=>{delete k.txt;k.lon=k.ton||0;delete k.ton;k.on=0});st.saver=null}
const testing=()=>top()?.n.x=='@test';
const leave=()=>{if(testing()||st.saver)endTest();nav=null;mode=null};
const back=()=>{const q=top();if(!q)return;if(testing())endTest();nav.pop();if(!nav.length)nav=null};
function start(root){leave();nav=[{n:root,i:0}]}
function view(n){if(n.x=='@off')st.keys.forEach(k=>k.lon=0);if(n.x=='@saver')st.saver='RTS';if(n.x=='@test')st.keys.forEach(k=>{k.ton=k.lon;k.lon=0;k.on=0;k.txt='%%%%'})}
const text=n=>({'@off':'Keys Turned Off','@mac':'<MAC address>','@id':'<port number and name>','@version':'<firmware version>','@offers':'<list of connections in your system>','@pages':'<setup page of each row>','@saver':'','@test':'%'})[n.x]??n.x;
function flash(t){const q=top();q.msg=t;clearTimeout(msgT);msgT=setTimeout(()=>{if(q.msg){delete q.msg;if(top()==q&&q.n.c&&q.n.msg)back();render()}},1700)}
function right(d,page){const q=top();if(!q||q.tap)return;const n=q.n,l=(n.k||n.c||n.f||[]).length;if(l)q.i=page?Math.max(0,Math.min(l-1,q.i+d*8)):(q.i+d+l)%l}
function down(d,page){const q=top();if(!q||q.tap)return;const n=q.n;if(!n.f)return right(d,page);const b=n.f[q.i],o=b[1],v=val(n,path(),q.i);let w=o;
 /* long lists: only the values the manual names, so the ends of the range, mute and the default */
 if(o.length>14)w=o.filter((e,i)=>!i||e==b[2]||e=='Mute'||e=='Disabled'||i==o.length-1||o[i+1]=='Mute');V[path()+'#'+q.i]=w[Math.max(0,Math.min(w.length-1,w.indexOf(v)+d))];effects()}
function sel(){const q=top();if(!q||q.msg||q.tap)return;const n=q.n;
 if(q.ask){delete q.ask;view(n);return}
 if(n.k)return open(n.k[q.i]);
 if(n.c){const o=n.c[q.i],p=path();if(n.msg){if(o=='Cancel')return back();if(o=='Do Reset')for(const k in V)delete V[k];effects();return flash(n.msg[o]=='@restart'?'<the panel restarts>':n.msg[o])}
  if(n.many){const l=V[p]=(V[p]||[]).slice(),i=l.indexOf(o);i<0?l.push(o):l.splice(i,1)}else V[p]=o;
  if(p=='Service|Display|KP32 Emulation'){effects();return leave()}effects();return}
 if(n.f){if(q.i<n.f.length-1)q.i++;else back();return}
 if(n.x&&!/^@/.test(n.x))back()}
function goTo(p){/* a jump from the setting list switches one virtual panel on, or these menus would stay shut */if(/Panel Swap\|(Control|Key States)/.test(p)&&(V['Key Options|Panel Swap|Virtual EKPs']||'None')=='None')V['Key Options|Panel Swap|Virtual EKPs']='1 EKP';const parts=p.split('|');start(parts[0]=='INFO'?PAP_MENU.info:PAP_MENU.root);if(parts[0]=='INFO')parts.shift();for(const s of parts){const q=top(),i=vis(q.n).findIndex(k=>k.n==s);if(i<0)break;q.i=i;open(q.n.k[i]);if(top()==q)break}}
function effects(){st.kp32=opt('Service|Display|KP32 Emulation')=='Enabled';const set=n=>V['Service|Keypad|Backlight|Setup|'+n+'#1'];light=shift?set('Shift State')||'White':set('Active')||'Blue';
 const play=(p,d)=>{const v=opt(p)||d;return v=='Always On'||v=='Switched'&&!hs},hp=f=>['Both','Left Chan','Right Chan'].some(c=>{const v=opt('Audio Options|Headset Spkr|'+f+'|Mode|'+c)||'Always On';return v=='Always On'||v=='Switched'&&hs});
 const F=play('Audio Options|Speaker|Front','Switched'),R=play('Audio Options|Speaker|Rear','Disabled'),a=hp('Front'),b=hp('Rear'),L=(x,y)=>x&&y?'B':x?'F':'R';
 st.icons=[...(F||R?[outs[0].v<-48?'spkMute':'spk']:[]),...(a||b?[outs[1].v<-48?'hdstMute':'hp']:[]),...(ins[0].v<-48?['mtxMute']:[])];st.let={spk:L(F,R),hp:L(a,b)};
 st.omneo=1}

/* ---------- keys ---------- */
const gainOn=k=>opt(SRC(k)?'Key Options|Change PGM Input Gain':'Key Options|Change IFB Output Gain')!='Disable';
function showGain(k){if(k.c=='un')return;if(k.no){k.db='N/A';k.bar=0;return}k.g=k.g??0;k.bar=1;k.f=(k.g+20)/40;k.db=k.g==20?'+20dB':k.g==-20?'-20dB':''}
function pickGain(i){const k=st.keys[i];if(k.c=='un'){say('Empty key','There is nothing on this key, so there is no gain to change.',47);return}if(!gainOn(k)){say('Gain is blocked','Changing this gain is switched off under Key Options.',91);return}mode={gain:i};showGain(k);
 say(SRC(k)?'Input gain of '+k.a:'Output gain of '+k.a,k.no?'This IFB has no output port, so there is no gain to change.':'Turn AUX VOLUME for more or less. The range is -20 to +20 dB. '+(SRC(k)?'This changes the input of the port, so everybody who hears this source hears the change.':'This changes the output of the port that carries this IFB.'),[40,47])}
function toggleListen(i){const k=st.keys[i],was=k.lon;if(k.c=='un'){say('Empty key','There is nothing on this key to listen to.',45);return}if(opt('Key Options|Listen Mode')=='One Mode')st.keys.forEach(o=>o.lon=0);k.lon=was?0:1;say(k.lon?'Listen to '+k.a:'Listen off',k.lon?'The green bar on top of the key shows that you hear it.':'The green bar is gone.',[41,47])}
function press(i){const k=st.keys[i],q=top();if(st.saver){leave();return render()}
 if(testing()){if(shift)k.lon=1;else k.txt=k.txt=='OK'?'%%%%':'OK';setShift(false);return render()}
 if(q?.tap||mode?.put){const a=q?.tap?q.n.put:mode.put,src=a[0]=='N';if(src!=isL(i)){say('Wrong side',src?'A program source can only go on the left half of the panel.':'This practice copy puts an IFB on the right half only. The manual says IFB keys are there.',90);return render()}
  const o=st.keys.find(e=>e.a==a);Object.keys(k).forEach(e=>delete k[e]);Object.assign(k,src?{a,c:'pp'}:{a,c:'ifb',...(o?{src:o.src,no:o.no}:{no:/4|8/.test(a)?1:0})});if(q?.tap)back();mode=null;say(a+' is on the key','The key changes colour and shows the name.',90);return render()}
 if(mode?.pageIn!=null){const p=mode.pageIn;mode=null;say(p?'Setup page '+p:'Setup page',p?'On the real panel this row of eight keys now shows page '+p+'. What is on a page is made in the system, so nothing changes here.':'Type the page number before you tap a key.',51);return render()}
 if(mode?.lvol){pickGain(i);return render()}
 if(shift){setShift(false);toggleListen(i);return render()}
 if(mode?.lstn){toggleListen(i);return render()}
 if(mode?.gain!=null)stopGain();
 if(nav)leave();
 if(held!=null&&held!=i){const h=st.keys[held];if(!isL(held)&&isL(i)){
   if(h.no)say('Not possible',h.a+' has no output port, shown by the minus sign. No source can be sent to it.',45);else if(!SRC(k))say('Empty key','There is no program source on this key.',46);
   else{h.src=k.a;say(k.a+' now goes to '+h.a,'You held the IFB key and pressed the source key. The source key turns yellow, because it now feeds this IFB.',46)}return render()}}
 if(held==i){held=null;said=null;return render()}
 if(k.c=='un'){say('Empty key','There is nothing on this key yet. Use Key Assign in the menu.',45);return render()}
 held=i;say(isL(i)?'Where does '+k.a+' go?':'What feeds '+k.a+'?',isL(i)?'Every IFB that gets this source turns yellow.':k.no?'The minus sign means that this IFB has no output port, so it cannot get a source.':'The source that feeds this IFB turns yellow. To change it, keep this key held and tap a source on the left.',[45,46]);render()}
function stopGain(){st.keys.forEach(k=>{delete k.db;delete k.bar});mode=null}

/* ---------- other controls ---------- */
const TEST=t=>{const q=top();if(q)q.msg='<'+t+'>'};
function setShift(v){shift=v;effects()}
function lever(w){if(testing())return TEST({lstn:'LSTN',hdst:'HDST',clr:'CLR',scrl:'SCRL'}[w]);
 if(w=='hdst'){hs=!hs;effects();say('HDST SEL',hs?'Changes over to the headset. Only speakers and earpieces that are set to Switched change: here the front speaker goes off.':'Back to the speaker. Only speakers and earpieces that are set to Switched change.',[86,88]);return}
 say({lstn:'LSTN',clr:'CLR',scrl:'SCRL'}[w],'The manual names this position but does not say what it does, so nothing happens here.',[12,107])}
function vol(w,d){const q=top();if(testing())return TEST((d>0?'+':'-')+w.toUpperCase());if(st.saver)return leave();
 if(mode?.gain!=null&&w=='aux'){const k=st.keys[mode.gain];if(k.no)return;k.g=Math.max(-20,Math.min(20,(k.g??0)+d*4));showGain(k);return}
 if(q&&!q.tap){if(w=='aux')(q.n.f?down:right)(q.n.f?-d:d);return}if(mode?.list&&w=='aux')return move(d);
 const o=w=='main'?outs[oi]:ins[ii];o.v=Math.max(-49,Math.min(o.max,o.v+d*2));effects();showVol(o);say(w=='main'?'MAIN VOLUME':'AUX VOLUME',w=='main'?'Turns the speaker or headset louder or softer, down to -48 dB and then mute. The step size is not documented. Press the knob for the next output.':'Turns an input, such as the matrix or Aux 1, louder or softer. Press the knob for the next input. In a menu it moves the highlight.',w=='main'?[48,49]:[50,44])}
function showVol(o){st.vol={n:o.n,db:dB(o),f:Math.max(0,(o.v+49)/(49+o.max))};clearTimeout(volT);volT=setTimeout(()=>{if(opt('Service|Display|Show Volume')!='Enabled'){st.vol=null;render()}},2500)}
function push(w){if(testing())return TEST(w.toUpperCase());if(mode?.gain!=null)return stopGain();if(top()||mode){w=='aux'?key('sel'):key('clr');return}if(w=='main'){oi=(oi+1)%outs.length;showVol(outs[oi])}else{ii=(ii+1)%ins.length;showVol(ins[ii])}}

/* ---------- keypad ---------- */
const DIG={k1:'1',k2:'2',k3:'3',k4:'4',k5:'5',k6:'6',k7:'7',k8:'8',k9:'9',shift:'0'};
const UP={upg1:['UPG 1','UPG 6'],upg2:['UPG 2','UPG 7'],menu2:[null,'UPG 3'],fwd:[null,'UPG 4'],back:[null,'UPG 5']};
let hold=0,longDone=false;
const move=d=>mode.i=Math.max(0,Math.min(mode.list.length-1,mode.i+d));
function list(l,t,p){leave();mode={list:l,i:0};say(t,'The arrows walk through the list. To put the highlighted name on a key, press COPY and tap the key.',p)}
function key(b){const s=shift,q=top();if(st.saver){leave();return}
 if(testing()&&b!='clr'){if(b=='shift')return setShift(!s);const t={menu2:'Menu',fwd:'Fwd',back:'Back',upg1:'UPG1',upg2:'UPG2'}[b];if(t)TEST(t);else delete q.msg;return}
 if(mode?.pageIn!=null&&DIG[b]&&mode.pageIn.length<2){mode.pageIn+=DIG[b];return}
 if(b=='shift'){setShift(!s);if(!s)say('SHIFT','Press SHIFT, let go, then press another button for the small text on it. SHIFT and a panel key switches listen. The keypad turns white. Press SHIFT again to cancel.',[39,41]);return}
 if(s){setShift(false);
  if(b=='k5'){start(PAP_MENU.info);return}
  if(b=='k2'){leave();mode={lvol:1};say('LVOL, change a gain','Press a program source or IFB key, then turn AUX VOLUME.',[40,47]);return}
  if(b=='k4'||b=='k6'){if(q)right(b=='k4'?-1:1,true);else if(mode?.list)move(b=='k4'?-8:8);return}
  if(b=='k9'){leave();mode={lstn:1};say('LSTN','Every key now switches listen on or off. Press CLR to go back.',[41,47]);return}
  if(UP[b])return runUpg(UP[b][1]);return}
 if(b=='menu2'||b=='k5'){if(nav)leave();else{held=null;start(PAP_MENU.root)}return}
 if(b=='clr'){if(mode){if(mode.gain!=null)stopGain();mode=null;return}if(q)back();return}
 if(b=='back'){if(q&&nav.length>1)back();return}
 if(q){if(b=='k4')right(-1);if(b=='k6')right(1);if(b=='k2')down(-1);if(b=='k8')down(1);if(b=='sel'||b=='fwd')sel();if(UP[b]?.[0])runUpg(UP[b][0]);return}
 if(b=='k1')return list(PAP_MENU.PG,'PGM, list of program sources',[40,110]);if(b=='k3')return list(PAP_MENU.IF,'IFB, list of IFBs',[40,110]);
 if(mode?.list){if(b=='k2'||b=='k4')move(-1);if(b=='k8'||b=='k6')move(1);if(b=='k7'){mode={put:mode.list[mode.i]};say('COPY','Tap the key that must get '+mode.put+'.',[110,111])}return}
 if(b=='k7'){say('COPY','First open a list with PGM or IFB and highlight a name. COPY and a key then puts that name on the key.',[110,111]);return}
 if(b=='k9'){leave();mode={pageIn:''};say('PAGE','Type a page number, then tap a key in the row that should show that page. A setup page is another set of eight sources or IFBs for the same keys.',[41,51]);return}
 if(b=='sel'&&mode?.pageIn!=null){mode={pageG:1};say('Pages on the display','The arrows now choose the page of a row. The manual does not show this screen, so it is not drawn here.',51);return}
 if(UP[b]?.[0])runUpg(UP[b][0])}
function relay(n){return ['Relay 1','Relay 2'].filter(r=>opt('Service|Local GPIO|GPIO Outputs|'+r)==n)}
function runUpg(n){const r=relay(n);if(r.length&&!nav){say(n,r.join(' and ')+' is on for as long as you hold the button.',[52,100]);return}if(!upg[n]){say(n,'Nothing is stored on this button yet. Open any menu place, then hold the button for two seconds to store it.',52);return}goTo(upg[n]);say(n,'Jumps straight to the stored menu place: '+upg[n].split('|').join(' > ')+'.',52)}
function saveUpg(b){const n=UP[b]?.[shift?1:0];if(!n||!nav||testing())return false;const q=top(),sub=q.n.k?q.n.k[q.i].n:'';upg[n]=(nav[0].n==PAP_MENU.info?'INFO|':'')+[path(),sub].filter(Boolean).join('|');setShift(false);flash('Menu position saved');say(n,'Stored. Press CLR until the menu closes, then press the button to come back here.',52);return true}

/* ---------- draw ---------- */
function say(t,w,p){said={t,w,p}}
function lcd(){const q=top(),h=held!=null?st.keys[held]:null;
 st.keys.forEach((k,i)=>{k.listen=k.lon;k.talk=i==held;const as=h&&h!=k&&(isL(held)?k.src==h.a:h.src&&k.a==h.src);if(i==held||as)k.bg='#fff200';else delete k.bg;
  if(mode?.gain!=i){if(opt('Service|Key View|Show Gain')=='Enabled'&&k.c!='un')showGain(k);else{delete k.db;delete k.bar}}});
 st.menu=null;st.crumb=undefined;st.undoc=0;st.kp=light.toLowerCase();st.list=null;
 if(opt('Service|Display|Show Volume')=='Enabled'&&!st.vol){const o=outs[oi];st.vol={n:o.n,db:dB(o),f:Math.max(0,(o.v+49)/(49+o.max))}}
 const one=t=>{st.list={c:'',l:[[t]]}};
 if(mode){if(mode.lstn)one('Toggle Listen Key States');if(mode.lvol)one('Select PGM or IFB Gain to Adjust');if(mode.list)st.list={c:mode.list[0][0]=='N'?'Program sources':'IFBs',l:mode.list.map((t,i)=>[t,i==mode.i])};if(mode.put||mode.pageIn!=null||mode.pageG)st.undoc=1;return}
 if(!q)return;const n=q.n,P=path();let c=(nav[0].n==PAP_MENU.info?'INFO|':'')+P;if(opt('Service|Display|Menu Context')=='Disabled')c='';
 if(P=='Audio Options|Advanced|Filters|Bandpass'){st.crumb=c?c+':':'';st.menu=n.k.map((k,i)=>({t:k.n}))}
 st.list={c:c.replace(/\|$/,'')||'Menu',l:q.msg?[[q.msg]]:q.tap?[[n.t]]:q.ask?[[n.ask]]:n.k?n.k.map((k,i)=>[k.n,i==q.i]):n.c?n.c.map((o,i)=>[o,i==q.i,n.many?(V[P]||[]).includes(o):o==val(n,P)]):n.f?n.f.map(([l],i)=>[l+': '+(val(n,P,i)||'--'),i==q.i]):[[text(n)]]}}
function explain(){const q=top();if(q&&!mode&&!(said&&said.keep)){let i=nav.length-1,n=q.n.k?q.n.k[q.i]:q.n,w=n.w,p=n.p,name=n.n;if(!w)for(;i>=0&&!w;i--)w=nav[i].n.w;
  if(testing())return {t:'Test Panel',w:'Press any key, button or knob. A key shows OK, SHIFT and a key shows the green bar, and everything else is named on the display.',p:107,how:'CLR ends the test.'};
  const how=q.tap?'Tap a key above to put it there.':q.n.k?'Left and right arrows move. SEL opens.':q.n.c?(q.n.many?'SEL turns each source on or off. The mark shows what is on.':q.n.msg?'Choose, then press SEL.':'SEL chooses. The mark shows the current setting.'):q.n.f?'Up and down change the value. Left and right change the box.':q.ask?'Press SEL to confirm.':'CLR goes back.';return {t:name,w:swapOff(n)?w+' First choose at least one panel under Virtual EKPs.':w,p,how}}
 return said||{t:'Try the panel',w:'Tap an IFB key on the right to see which program source feeds it. The tap keeps the key held. Then tap a source on the left to send that one instead.',p:[45,46]}}
let last='';
/* The manual pictures one menu screen, Bandpass (p. 44). Every other menu is a plain text list under the displays. */
function plain(){const T=$('#txt'),l=st.list;if(!l){T.hidden=true;return}T.hidden=false;const pic=!!st.menu;T.innerHTML=`<b>${esc(l.c.split('|').join(' > ')||'On the display')}</b><small>${pic?'The display above follows the picture on page 44, which shows no highlight. Here you see where you are.':'Text list. The manual does not picture this screen.'}</small><div>${l.l.map(([t,h,on])=>`<span${h?' class="h"':''}>${on?'✓ ':''}${esc(t)}</span>`).join('')}</div>`;const h=T.querySelector('.h'),w=T.querySelector('div');if(h)w.scrollTop=Math.max(0,h.offsetTop-w.offsetTop-60)}
function render(){lcd();plain();for(const i of [0,1]){const c=$('#d'+i);PAPLCD.draw(c.getContext('2d'),c.width,c.height,st,i)}
 document.querySelectorAll('[data-k] canvas').forEach(c=>PAPLCD.legend(c.getContext('2d'),c.width,c.height,ALL.find(q=>q[0]==c.parentNode.dataset.k),st));
 document.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',held==b.dataset.key));
 const e=explain(),h=`<h3>${esc(e.t)}</h3><p>${esc(e.w)}</p>${st.undoc?'<p><small>The manual does not show what the display says at this point, so it stays empty here.</small></p>':''}${e.how?`<p><small>${esc(e.how)}</small></p>`:''}<p><small>Manual: ${[].concat(e.p).map(p=>`<a href="${MAN}#page=${p}" target="_blank" rel="noopener">page ${p}</a>`).join(', ')}</small></p>`;if(h!=last)$('#say').innerHTML=last=h;
 parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:JSON.parse(JSON.stringify(st))}},'*')}

const ALL=[...PAPLCD.KEYS.side,...PAPLCD.KEYS.pad.flat()];
const kb=e=>`<button data-k="${e[0]}" aria-label="${esc([{'↑':'Up','↓':'Down','←':'Left','→':'Right'}[e[3]]||e[3],/[←→]/.test(e[2])?'page':e[2]].filter(Boolean).join(', shift '))}"><canvas width="124" height="96"></canvas></button>`,row=o=>`<div class="r">${[...Array(8)].map((_,i)=>`<button class="kk" data-key="${o+i}" aria-label="${o%16<8?'Program source':'IFB'} key ${o<16?'top':'bottom'} ${i+1}"></button>`).join('')}</div>`;
const disp=i=>`<div class="d"><b>${i?'IFB DESTINATION':'PROGRAM SOURCE'}</b>${row(i*8)}<canvas id="d${i}" width="1152" height="344" role="img" aria-label="${i?'Right':'Left'} display"></canvas>${row(i*8+16)}</div>`;
const knob=(w,n)=>`<div class="kb"><button data-turn="${w}-" aria-label="${n} down">−</button><button class="push" data-push="${w}">${n}<br>press</button><button data-turn="${w}+" aria-label="${n} up">+</button></div>`;
$('#a').innerHTML=`<div class="bar"><button data-a="menu">Open the menu</button><button data-a="exit">Leave the menu</button><button data-a="free">Let go of the held key</button></div>
<div class="p">${disp(0)}${disp(1)}<div id="txt" class="txt" hidden></div>
<div class="low"><div class="pad big">${PAPLCD.KEYS.pad.map((r,i)=>kb(PAPLCD.KEYS.side[i])+r.map(kb).join('')).join('')}${kb(PAPLCD.KEYS.side[4])}</div>
<div class="kn">${knob('aux','AUX VOLUME')}${knob('main','MAIN VOLUME')}<div class="lv"><button data-l="lstn">LSTN<br>up</button><button data-l="clr">CLR<br>up</button><button data-l="hdst">HDST SEL.<br>down</button><button data-l="scrl">SCRL<br>down</button></div></div></div></div><p class="note">Same keys as on the real panel, moved together to fit this page. The 3D model shows their real places. On the real panel you hold a key while you press another. Here one tap holds a key and a second tap lets it go. Names come from pictures in the manual. A level only shows as a number at the ends of the range, because the manual does not give the step size.</p><div class="say" id="say" aria-live="polite"></div>`;
const act=a=>{const [t,v]=a.split(':');if(t=='key')key(v);if(t=='hold'&&v=='clr')leave();if(t=='menu'){held=null;start(PAP_MENU.root)}if(t=='exit')leave();if(t=='free'){held=null;said=null}if(t=='press'){if(nav)leave();if(mode?.gain!=null)stopGain();mode=null;setShift(false);if(held!=null&&held!=+v&&!(!isL(held)&&isL(+v)))held=null;press(+v)}if(t=='listen'){leave();toggleListen(+v)}if(t=='gain'){leave();if(mode?.gain!=null)stopGain();pickGain(+v)}if(t=='lev')lever(v);if(t=='turn')vol(v.slice(0,-1),v.endsWith('+')?1:-1);if(t=='push')push(v);if(t=='shift')setShift(true);if(t=='seq')v.split(',').forEach(key);render()};
const P=e=>e.target.closest('button');
document.addEventListener('pointerdown',e=>{const d=P(e)?.dataset;if(!d||!d.k)return;longDone=false;clearTimeout(hold);if(d.k=='clr')hold=setTimeout(()=>{longDone=true;leave();render()},500);if(UP[d.k])hold=setTimeout(()=>{if(saveUpg(d.k)){longDone=true;render()}},2000)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>clearTimeout(hold));
document.addEventListener('click',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.key!=null)return press(+d.key);if(d.k){if(longDone){longDone=false;return}key(d.k)}else if(d.turn)vol(d.turn.slice(0,-1),d.turn.endsWith('+')?1:-1);else if(d.push)push(d.push);else if(d.l)lever(d.l);else if(d.a)return act(d.a);render()});
addEventListener('keydown',e=>{const m={ArrowLeft:'k4',ArrowRight:'k6',ArrowUp:'k2',ArrowDown:'k8',Escape:'clr'}[e.key];if(m&&(nav||mode)){e.preventDefault();key(m);render()}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){held=null;goTo(g.go);render()}});
addEventListener('resize',render);effects();render();document.fonts?.load?.('500 20px "Share Tech Mono"').then(render);document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(render);
window.__sim={act,goTo,st,V,render,press,top:()=>top()?.n.n,mode:()=>mode}})();
