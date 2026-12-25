/* Working copy of the RTS PAM-16. Behaviour follows its user instructions; p = printed page, + 2 = PDF page. */
(()=>{
const id=(location.hash.slice(1)||'b').split('/')[0],MAN='https://products.telex.com/download/98248#page=',$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),DASH='----',N=16;
const EX={PL:['PL01','PL02','PL03'],IFB:['IF01','IF02','IF03'],IFSL:['SL01','SL02'],ISO:['IS01','IS02'],RLY:['RL01','RL02'],SPCL:['SP01','SP02'],UPL:['UR01','UR02']},TY={IFSL:'IFSL'},MODES=['MANY','MONITOR','ONE'];
const pg0=()=>P16.NAMES.map(a=>({a,t:'P-P',lv:0})),empty=()=>Array.from({length:N},()=>({}));
let pages=[pg0(),empty(),empty(),empty()],page=0,md=0,on=new Set,held=null,stay=new Set,src=0,vol=[8,8],sa=0,ti=0,nav=null,act_=null,msg=null,mt=0,said=null,dim=1,dimE=1,code='',code2='',selH=0,mods=[1,2,3,4],lampT='',star='',call='',addr=0;
const K=()=>pages[page],say=(t,w,p,how)=>{said={t,w,p,how}},cur=()=>nav&&nav[nav.length-1],later=(ms,f)=>{clearTimeout(mt);mt=setTimeout(()=>{f();render()},ms)};
const node=()=>nav?cur().l[cur().i]:P16M.k[ti];
function home(){if(act_)held=null;nav=null;ti=0;act_=null;msg=null;code='';star='';lampT='';clearTimeout(mt)}
function stars(f){star='*';later(1300,()=>{star='';f()})}
function noMode(){if(act_)held=null;act_=null;msg=null;code='';lampT=''}
/* ---------- SELECT ---------- */
function turn(d){sa+=d*18;said=null;if(star)return;
 if(act_){const a=act_;if(a.t=='dim'){dimE=Math.max(.2,Math.min(1,dimE+d*.1));return say('DIMMER','The window already shows the new brightness. Tap SELECT for all displays.',23)}
  if(a.t=='level'){if(held==null)return say('TAP KEY','Hold a key first, then turn SELECT.',21);const s=K()[held];if(!s.a||!/^(P-P|PL)$/.test(s.t))return;s.lv=Math.max(-99,Math.min(6,s.lv+d));return say('Level of '+s.a,'You hear '+s.a+' at '+(s.lv>0?'+':'')+s.lv+' dB. The start value is not in the manual. This copy starts at 0.',21)}
  if(a.t=='mod'){if(a.s){a.w=(a.w+d+4)%4}else a.m=(a.m+d+15)%16;return}
  if(a.t=='test'){a.c+=d;return say('TEST PNL','The number goes up or down by one for every click.',28)}
  if(a.t=='list'){a.i=(a.i+d+a.l.length)%a.l.length;return}
  return}
 if(call){call='';return say('Window cleared','The name of the caller is gone.',13)}
 if(!nav){ti=(ti+d+P16M.k.length)%P16M.k.length;return}const c=cur();c.i=(c.i+d+c.l.length)%c.l.length}
function tap(){said=null;if(star)return;
 if(act_){const a=act_;if(a.t=='dim'){dim=dimE;return say('DIMMER','All displays have the new brightness.',23)}
  if(a.t=='mod'){if(!a.s){a.s=1;a.w=Math.max(0,mods.indexOf(a.m+1)<0?3:0);return say('MD'+(a.m+1),'Turn to the panel: MAIN, EXP1, EXP2 or NONE. Do not tap yet: hold one of the four keys first, then tap SELECT.',25)}
   if(held==null)return say('Hold a key','Hold one of the four keys of the group while you tap SELECT.',25);if(a.m==4)return say('MD5','Never use this number for keys. SELECT and the call waiting window use it.',26);const g=held>>2,o=mods.indexOf(a.m+1);if(o>=0)mods[o]=0;mods[g]=a.m+1;a.s=0;return say('MD'+(a.m+1),'Keys '+(g*4+1)+' to '+(g*4+4)+' now have module number '+(a.m+1)+'.',25)}
  if(a.t=='test')return say('OK','A tap on a knob gives OK in the window.',28);
  if(a.t=='unlock'){return stars(()=>{code='';code2='';home();say('Unlocked','The code is cleared and SERVICE is open for everyone.',23)})}
  if(a.t=='list')return say(a.l[a.i],'Hold SELECT and tap a key to put this name on it. The name is an example.',a.p);return}
 if(call)return say(call,'Hold SELECT and tap a key to put this name on that key.',10);
 if(!nav){const n=P16M.k[ti];if(n.do=='none')return say(DASH,n.w,13,'Turn SELECT to open the menu.');if(n.n=='SERVICE'&&code2){act_={t:'code',on:()=>{nav=[{l:n.k,i:0}]}};msg='TAP CODE';return say('(SERV)','Tap the four keys of the code.',22)}if(n.k){nav=[{l:lst(n),i:0}];return}nav=[{l:[n],i:0}];return run(n)}
 const n=node();if(n.k){nav.push({l:lst(n),i:n.n=='MODE'?md:n.n=='SET ADDR'?Math.max(0,addr-1):0,n});return}run(n)}
const lst=n=>n.k;
function run(n){const d=n.do;said=null;
 if(d=='icom'||d=='type'){act_={t:d};msg='TAP KEYS';return}
 if(d=='port'||d=='ver'){act_={t:'info'};msg='';return say(n.n,n.w+' The number depends on the panel, so the window stays empty here.',n.p)}
 if(d=='copy'){act_={t:'copy'};msg='TAP ORIG';return}if(d=='clear'){act_={t:'clear'};msg='TAP KEY';return}
 if(d=='list'){if(n.kind=='ICOM'){act_={t:'info'};msg='';return say('ICOM',n.w+' This copy has one system.',16)}const l=n.kind=='P-P'?[...new Set(pages[0].filter(s=>s.t=='P-P'&&s.a).map(s=>s.a))]:EX[n.kind];act_={t:'list',l:l.length?l:['CAM1'],i:0,k:n.kind,p:n.p};msg=null;return say(n.n,'The names are examples. Turn SELECT to the name, then hold SELECT and tap a key.',n.p)}
 if(d=='level'){act_={t:'level'};msg='TAP KEY';return}if(d=='page'){act_={t:'page',v:n.pg-1};msg='TAP KEY';return say(n.n,'Tap any key on the panel that must show this page.',22)}
 if(d=='dim'){act_={t:'dim'};dimE=dim;return}
 if(d=='lock'){const set=!code2;code='';act_={t:'code',set,on:()=>{if(set){const c=code;stars(()=>{code2=c;home();say('Locked','SERVICE now shows as (SERV) and asks for the code.',[23,22])})}else{act_={t:'unlock'};msg='UNLOCK';say('UNLOCK','Tap SELECT to clear the code.',23)}}};msg='TAP CODE';return}
 if(d=='mod'){act_={t:'mod',m:0,s:0,w:0};return}
 if(d=='mode'){md=n.v;on.clear();stay.clear();return say(n.n+' is set',n.w,27)}
 if(d=='reset')return stars(()=>{dim=dimE=1;md=0;vol=[0,0];src=0;on.clear();stay.clear();code2='';addr=0;home();const S=P16M.k.findIndex(x=>x.n=='SERVICE');ti=S;nav=[{l:P16M.k[S].k,i:P16M.k[S].k.findIndex(x=>x.n=='SET ADDR')}];say('RESET','The panel starts as the first time and asks for its address.',27)});
 if(d=='addr')return stars(()=>{addr=n.v;home();say('Address '+n.v,'The address is saved. The names come back when the panel has contact with the intercom system.',28)});
 if(d=='test'){act_={t:'test',c:0,ok:{},pct:1};lampT='g';let i=0;const q=['y','r','o'];const nx=()=>{lampT=q[i++];if(i<4)later(550,nx);else{lampT='';act_&&(act_.pct=0)}};msg='TAP KEYS';later(550,nx);return}}
function dbl(){said=null;if(star)return;if(act_){noMode();if(nav&&nav.length==1&&cur().l.length==1)nav=null;return}if(nav){nav.pop();if(!nav.length)nav=null}else ti=0}
function hold(){said=null;if(star)return;home();call='';say(DASH,'Hold SELECT for two seconds to leave the menu and clear the window.',[14,22])}
/* ---------- keys ---------- */
function key(i,h){said=null;if(star)return;const s=K()[i];
 if(selH){selH=0;const nm=call?{a:call,t:'P-P'}:act_&&act_.t=='list'?{a:act_.l[act_.i],t:act_.k}:null;if(!nm)return say('No name in the window','First find a name in KEY ASGN, LISTS, or wait for a call.',10);K()[i]={...nm,lv:0};return say(nm.a+' is on key '+(i+1),'The intercom system keeps the change. If the administrator blocks changes, the key does not take it.',call?10:16)}
 const a=act_;if(a){
  if(a.t=='icom'||a.t=='type')return say('Key '+(i+1),a.t=='icom'?'With one intercom system every key shows LOCL.':s.a?s.a+' is of the kind '+s.t+'.':'Nothing is on this key.',14);
  if(a.t=='copy'){if(!a.o){if(!s.a)return say('Empty key','There is no name on this key to copy.',15);a.o=s;msg='TAP DEST';return}K()[i]={...a.o};return say('Copied',a.o.a+' is now on key '+(i+1)+'. Tap more keys, or hold SELECT to stop.',15)}
  if(a.t=='clear'){K()[i]={};on.delete(i);return say('Cleared','Key '+(i+1)+' is empty. Tap another key, or hold SELECT to stop.',15)}
  if(a.t=='page'){page=a.v;on.clear();stay.clear();home();return say('Page '+(page+1),page?'The panel shows page '+(page+1)+'. It is empty in this copy.':'The panel shows page 1.',22)}
  if(a.t=='code'){code+=String.fromCharCode(65+i);if(code.length<4)return;if(!a.set&&code!=code2){code='';return say('Wrong code','Tap the four keys of the code again.',22)}msg=null;const f=a.on;act_=a.set?a:null;code=a.set?code:'';f();return}
  if(a.t=='test'){a.ok[i]=1;setTimeout(()=>{delete a.ok[i];render()},900);return say('OK','The display above the key shows OK for a moment.',28)}
  if(a.t=='level'||a.t=='mod'){held=held==i?null:i;if(a.t=='level'&&held!=null&&!(s.a&&/^(P-P|PL)$/.test(s.t)))return say('N/A','This key has no level to set.',22);return say(held==null?'Key let go':'Key '+(i+1)+' is held',a.t=='mod'?'Now tap SELECT.':'Turn SELECT to change the level. Tap the key again to let go.',a.t=='mod'?25:21)}
 }
 if(h){if(held==i)return letgo();if(!s.a)return say('Empty key','Nothing is on this key.',8);held=i;return say('You hold '+s.a,md==2?'In ONE mode it stays on after 2 to 3 seconds, until you tap it again.':md==0?'It is on while you hold it. After 2 to 3 seconds the other keys go off until you let go.':'It is on while you hold it.',md==1?9:27)}
 if(!s.a)return say('Empty key','Nothing is on this key.',8);
 if(on.has(i)||stay.has(i)){on.delete(i);stay.delete(i);return say(s.a+' is off','The light on the key goes out.',9)}
 if(md==2)on.clear();on.add(i);say('You hear '+s.a,md==2?'Only one key is on in ONE mode.':'The key stays on. Tap it again to switch it off.',md==2?27:9)}
function letgo(){if(held==null)return;const i=held;held=null;if(act_)return;if(md==2){stay.add(i);return say(K()[i].a+' stays on','You held the key, so it stays on until you tap it again.',27)}say('Let go',on.size?'The keys that were on come back.':'The key is off again.',md==0?27:9)}
/* ---------- VOLUME ---------- */
function vturn(d){said=null;if(act_&&act_.t=='test'){act_.c+=d;return say('TEST PNL','The number goes up or down by one for every click.',28)}vol[src]=Math.max(0,Math.min(16,vol[src]+d));say(src?'PRGM volume':'SPKR volume','The light ring shows the level.',10)}
function vtap(n){src=n-1;say(n==1?'SPKR':'PRGM',(n==1?'One tap chooses the speaker.':'Two taps choose the program sound, which the manual also calls Aux.')+' Its light is red, the other one green.',[10,8])}
function goTo(p){said=null;home();call='';held=null;const S=p.split('|');ti=Math.max(0,P16M.k.findIndex(n=>n.n==S[0]));if(S.length>1){nav=[{l:P16M.k[ti].k,i:Math.max(0,P16M.k[ti].k.findIndex(n=>n.n==S[1]))}];if(S[2]){const n=node();nav.push({l:n.k,i:Math.max(0,n.k.findIndex(x=>x.n==S[2]))})}}}
function txt(i){const s=K()[i],a=act_;if(star)return'****';if(a){if(a.t=='test')return a.pct?'%%%%':a.ok[i]?'OK':'';if(a.t=='icom')return s.a?'LOCL':DASH;if(a.t=='type')return s.a?s.t:DASH;if(a.t=='mod')return mods[i>>2]?'MD'+mods[i>>2]:DASH}return s.a||DASH}
function win(){if(star)return'********';const a=act_;if(a){if(a.t=='dim')return'>>>>>>>>';if(a.t=='mod')return('MD'+(a.m+1)).padEnd(4)+(a.s?['MAIN','EXP1','EXP2','NONE'][a.w]:mods.includes(a.m+1)?'MAIN':'NONE');if(a.t=='list')return a.l[a.i];if(a.t=='test')return a.pct?'%%%%%%%%':a.c?String(a.c):'TAP KEYS';if(a.t=='level'&&held!=null){const s=K()[held];return s.a&&/^(P-P|PL)$/.test(s.t)?(s.lv>0?'+':'')+s.lv+'dB':'N/A'}return msg||''}
 if(call)return call;if(!nav&&!ti)return'--------';const n=node();return n.n=='SERVICE'&&code2?'(SERV)':n.n}
function out(){const only=held!=null&&!act_;return {id,d:Array.from({length:N},(_,i)=>txt(i)),l:Array.from({length:N},(_,i)=>lampT?(lampT=='o'?'':lampT=='g'||lampT=='y'||lampT=='r'?'g':''):only&&md!=2?(i==held?'g':''):on.has(i)||stay.has(i)||i==held&&!act_?'g':''),cw:win(),src,vol:vol.slice(),dim,cwd:act_&&act_.t=='dim'?dimE:dim,sa,off:lampT=='o'?1:0,lamp:lampT&&lampT!='o'?lampT:''}}
function explain(){if(said)return said;const a=act_;if(a){const n=nav?node():P16M.k[ti];return {t:msg||win(),w:n.w,p:n.p,how:'Double-tap SELECT to go back, hold it to leave the menu.'}}if(call)return {t:call,w:'This port calls you. Hold SELECT and tap a key to put the name on that key.',p:10};if(nav||ti){const n=node();return {t:win(),w:n.w,p:n.p,how:'Turn SELECT to go on, tap it to choose, double-tap to go back.'}}return {t:MODES[md]+' mode',w:'Tap a key to listen. Turn SELECT to open the menu.',p:[9,27]}}
$('#a').innerHTML=`<div class="bar"><button data-a="hk">Hold the next key</button><button data-a="letgo">Let go</button><button data-a="callIn">Example call</button><button data-a="fresh">Start again</button></div>
<div class="p"><div class="g">${[...Array(N)].map((_,i)=>`<div class="c"><canvas width="200" height="104"></canvas><button data-k="${i}" aria-label="Key ${i+1}"><i></i><b></b></button></div>`).join('')}</div>
<div class="ct"><div><canvas id="mc" width="520" height="138"></canvas><div class="kn"><button data-a="turn:-1" aria-label="SELECT back">\u2212</button><button data-a="tap">SELECT<small>tap the knob</small></button><button data-a="turn:1" aria-label="SELECT on">+</button></div><div class="two"><button class="w" data-a="dbl">Double-tap</button><button class="w" data-a="hold">Hold 2 seconds</button></div><button class="w" data-a="sh">Hold SELECT, then tap a key</button></div>
<div><p class="h"><span class="l" data-l="0"></span>SPKR <span class="l" data-l="1"></span>PRGM</p><div class="vb" id="vb">${'<i></i>'.repeat(16)}</div><div class="kn"><button data-a="vturn:-1" aria-label="VOLUME down">\u2212</button><button data-a="vtap:1">VOLUME<small>tap the knob</small></button><button data-a="vturn:1" aria-label="VOLUME up">+</button></div><button class="w" data-a="vtap:2">Tap VOLUME twice</button></div></div></div>
<p class="note">The parts of the real panel, moved together to fit this page. The names on the keys come from the drawing in the manual. All other names are examples.</p><div class="say" id="say" aria-live="polite"></div>`;
let last='',hk=0;
function render(){const o=out();document.querySelectorAll('.c').forEach((c,i)=>{const v=c.firstElementChild,b=c.lastElementChild;P16.key(v.getContext('2d'),v.width,v.height,o,i);b.classList.toggle('on',!!o.l[i]);b.classList.toggle('hd',held==i);b.setAttribute('aria-pressed',!!o.l[i])});const c=$('#mc');P16.win(c.getContext('2d'),c.width,c.height,{...o,dim:o.cwd});
 document.querySelectorAll('[data-l]').forEach(l=>l.style.background=o.off?'#26302a':o.lamp?P16.COL[o.lamp]:+l.dataset.l==src?P16.COL.r:P16.COL.g);[...$('#vb').children].forEach((x,i)=>x.classList.toggle('on',i<vol[src]));$('[data-a=hk]').setAttribute('aria-pressed',!!hk);$('[data-a=sh]').setAttribute('aria-pressed',!!selH);
 const e=explain(),P=[].concat(e.p),t=`<h3>${esc(e.t)}</h3><p>${esc(e.w||'')}</p>${e.how?`<p><small>${esc(e.how)}</small></p>`:''}<p><small>Manual: ${P.map(n=>`<a href="${MAN}${n+2}" target="_blank" rel="noopener">page ${n}</a>`).join(', ')}</small></p>`;if(t!=last)$('#say').innerHTML=last=t;parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:JSON.parse(JSON.stringify(o))}},'*')}
const ACT={turn:x=>turn(+x),tap,dbl,hold,sh:()=>{selH=selH?0:1;said=null;if(selH)say('SELECT is held','Now tap a key.',10)},key:x=>{const h=hk;hk=0;key(+x,h)},hkey:x=>key(+x,1),hk:()=>{hk=hk?0:1;said=null;if(hk)say('Hold','The next key that you tap stays pressed until you choose Let go.',9)},letgo:()=>{said=null;letgo()},vturn:x=>vturn(+x),vtap:x=>vtap(+x),callIn:()=>{home();call='NEWS';said=null},fresh:()=>location.reload(),mode:x=>{home();md=+x;on.clear();stay.clear();say(MODES[md]+' mode',P16M.k.find(n=>n.n=='SERVICE').k.find(n=>n.n=='MODE').k[md].w,27)}},act=s=>{const i=s.indexOf(':'),t=i<0?s:s.slice(0,i);(ACT[t]||(()=>{}))(i<0?'':s.slice(i+1));render()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)act('key:'+b.dataset.k);if(b.dataset.a)act(b.dataset.a)});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){goTo(g.go);render()}});addEventListener('resize',render);
render();window.__sim={act,goTo,out,explain,render,K,root:()=>P16M}})();
