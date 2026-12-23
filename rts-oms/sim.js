/* Working copy of the OMS front. Behaviour follows tables 10.14 to 10.17 and the text of the technical manual; names and values come from its pictures. */
(()=>{
const MAN='https://products.rtsintercoms.com/binary/OMS_OM_F01U380820_EN.pdf',$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const st=OMSLCD.start(),R=OMS_MENU.root,V={},BASE=st.keys.map(k=>({a:k.a,c:k.c}));
let nav=null,mode='keys',home={i:0,scroll:0},shift=false,said=null,pop=null,showFactory=false,badge='',badgeT=0,muted=false,hs=false,page=1,pageSel=0,volt=0,test={n:'',c:{}},alarmPop=null;
const vols=[1,1,1,1],mins=[0,0,0,0],assign=[null,null,null,null],opt=[{},{},{},{}];let volShow=[0,0,0,0],main={spk:.6,hs:.6};
/* callers from figures 10.3 and 10.4 */
const cwq=[],plq=[],CWN=['STAGE','EDIT RM','VIDEO'],PLN=['STAGE','TRUCK','LIGHTING'];let cwn=0,pln=0,cwAt=0,plAt=0,cwOn=false,plOn=false;
const LIST=['STAGE','EDIT RM','CAMERAS','TRUCK','LIGHTING'],PLS=[['STGE','STAGE'],['EDRM','EDIT RM'],['CAMS','CAMERAS'],['TRUK','TRUCK'],['LGHT','LIGHTING']];
const MKEYS=['STAGE',null,null,null],TL=[[1,0,0,0,0],[1,1,0,0,0]],SLOT=[0,1,0,0,0];
/* alarms from figures 33.4, 33.5 and 33.6 */
const AL=[{d:'2018/02/28, 08:58:38',t:'OMNEO audio link failed for "N032" (port  32)',clr:1},{d:'2018/02/28, 08:58:38',t:'OMNEO audio link failed for "N031" (port  31)',clr:1},{d:'2018/02/28, 08:58:33',t:'OMNEO audio link failed for "N022" (port  22)',clr:1},{d:'2018/02/27, 10:28:18',t:'No OMNEO Ethernet links are up',clr:0}];
const say=(t,w,p,how)=>{said={t,w,p,how}};
/* ---------- menu tree ---------- */
const vis=n=>(n.k||[]).filter(q=>!q.hid||showFactory),top=()=>nav&&nav[nav.length-1],pathOf=l=>l.map(q=>q.n.n).join('|');
const val=(n,i)=>{const k=n.uid+'#'+i;return k in V?V[k]:n.f[i][5]};
let uid=0;const tag=n=>{n.uid=++uid;(n.k||[]).forEach(q=>{q.up=n;tag(q)})};tag(R);
const TXT=f=>f[4]=='t',FOCUS=f=>!['lamps','x'].includes(f[4]);
function open(n){const q={n,i:0,scroll:0,d:{}};nav.push(q);if(n.sp=='connect'){q.step=0;setTimeout(()=>{if(top()==q&&!q.step){q.step=1;q.i=0;render()}},900)}if(n.sp=='reset')pop={c:'red',w:470,t:n.ask||'Factory Reset',b:['Do Reset','Cancel'],i:1,ic:'!',do:i=>{if(i)return back();pop={c:'red',w:470,t:'Press MENU 5 times to confirm...',ic:'i',count:0}}};if(n.sp=='matrix'){q.x=0;q.y=0}if(n.test){test.on=1}}
const leave=()=>{nav=null;mode='keys';pop=null;test.on=0};
const back=()=>{const q=top();if(!q)return;if(q.n.test)test.on=0;if(q.mem){delete q.mem;return}if(q.n.sp=='connect'&&q.step==2){q.step=1;q.i=0;return}nav.pop();if(!nav.length){nav=null;mode='main'}};
const enter=i=>{home.i=i;nav=[{n:R.k[i],i:0,scroll:0,d:{}}];mode='menu';pop=null};
function goTo(p){const parts=p.split('|');leave();const i=R.k.findIndex(k=>k.n==parts[0]);if(i<0)return false;enter(i);for(const s of parts.slice(1)){if(s=='Factory Reset')showFactory=true;const l=vis(top().n),j=l.findIndex(k=>k.n==s);if(j<0)return false;top().i=j;open(l[j])}said=null;return true}
function sibling(d){const q=top();if(nav.length==1){enter((home.i+d+4)%4);return}const l=vis(nav[nav.length-2].n),i=(l.indexOf(q.n)+d+l.length)%l.length;nav.pop();top().i=i;open(l[i])}
/* ---------- forms ---------- */
const fld=()=>{const q=top(),f=q&&q.n.f&&q.n.f[q.i];return f};
const cur=(q,i)=>q.d[i]!==undefined?q.d[i]:val(q.n,i);
const dirty=q=>Object.keys(q.d).some(i=>q.d[i]!==val(q.n,+i));
const ro=(f)=>f[4]=='r'||(f[8]&&(f[8].ro||f[8].dim));
function move(d){const q=top();if(q.n.sp=='connect'){const n=q.step==1?2:2;q.i=(q.i+d+n)%n;return}if(!q.n.f)return;const n=q.n.f.length;let i=q.i;do{i=(i+d+n)%n}while(!FOCUS(q.n.f[i]));q.i=i;see(q)}
/* up and down stay in the same column where they can */
function vert(d){const q=top(),F=q.n.f;if(!F){return move(d)}const a=F[q.i],c=F.map((f,i)=>({f,i})).filter(o=>FOCUS(o.f)&&(d>0?o.f[2]>a[2]:o.f[2]<a[2]));if(!c.length)return move(d);const r=d>0?Math.min(...c.map(o=>o.f[2])):Math.max(...c.map(o=>o.f[2]));q.i=c.filter(o=>o.f[2]==r).sort((x,y)=>Math.abs(x.f[1]-a[1])-Math.abs(y.f[1]-a[1]))[0].i;see(q)}
const rows=n=>Math.max(...n.f.map(f=>f[2]));const maxS=n=>Math.max(0,12+rows(n)*21+12-90);
function see(q){const y=12+q.n.f[q.i][2]*21,m=maxS(q.n);let s=q.scroll||0;if(y+12-s>90)s=y+12-90;if(y-12-s<0)s=y-12;if(q.i==0||q.n.f[q.i][2]<=2)s=y+12<=90?0:s;q.scroll=Math.max(0,Math.min(m,s))}
function edit(){const q=top(),f=fld();if(!f)return;if(f[4]=='b')return button(f,q);if(q.n.dep&&q.i&&!cur(q,0))return say('This setting is off','Switch Enabled on first.',f[6]||q.n.p);if(ro(f))return;if(f[4]=='c'){q.d[q.i]=!cur(q,q.i);return}q.ed={old:cur(q,q.i),cur:0}}
const CH=' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.-_/:';
function stepField(d,seg){const q=top(),f=fld(),v=cur(q,q.i);if(Array.isArray(f[4])){const l=f[4];q.d[q.i]=l[Math.max(0,Math.min(l.length-1,l.indexOf(v)+d))]}else{const s=String(v),c=q.ed.cur,ch=s[c]??' ',num=/^[\d.]*$/.test(s)&&s.length>0,set=num?'0123456789.':CH,j=(Math.max(0,set.indexOf(ch))+d+set.length)%set.length;q.d[q.i]=s.slice(0,c)+set[j]+s.slice(c+1)}}
const done=()=>{const q=top();if(q&&q.ed)delete q.ed};const abort=()=>{const q=top();if(q&&q.ed){q.d[q.i]=q.ed.old;delete q.ed}};
const commit=q=>{for(const i in q.d)V[q.n.uid+'#'+i]=q.d[i];q.d={};effects()};
function exitForm(how){const q=top();if(q.n.f&&dirty(q)&&how!='abort'){if(how=='save'){commit(q);back();return}pop={c:'pur',w:304,t:'Changes have been made:',b:['Save','Discard'],i:0,ic:'?',do:i=>{pop=null;if(!i)commit(q);q.d={};back()}};return}q.d={};back()}
function button(f,q){const s=q.n.slot;if(f[5]=='Save')pop={c:'gold',w:320,t:'Save current setup to slot '+s+'?',b:['Proceed','Cancel'],i:0,ic:'!',do:i=>{pop=null;if(!i){commit(q);V[q.n.uid+'#0']=true;SLOT[s]=1;back()}}};
 else if(!cur(q,0))say(f[5],'This slot is empty, so there is nothing to restore, delete or describe.',137);
 else if(f[5]=='Delete'){V[q.n.uid+'#0']=false;V[q.n.uid+'#1']='';SLOT[s]=0;q.d={};say('Delete','The slot is empty again. The manual does not say if the station asks first.',137)}
 else if(f[5]=='Restore')say('Restore','The stored setup now replaces the setup in use. The manual does not say if the station asks first.',137);else{commit(q);say('Update Description','The changed description is stored.',137)}}
const find=p=>p.split('|').reduce((n,s)=>n.k.find(k=>k.n==s),R),get=(p,i)=>val(find(p),i);
function effects(){const K='Configuration|User Preferences|Keypad',i=shift?5:3;st.kp=(shift?get(K,5):get(K,3)).toLowerCase()}
/* ---------- special screens ---------- */
function select(){const q=top();if(pop)return popSel();if(!q){if(mode=='main')enter(home.i);return}const n=q.n;
 if(n.k)return open(vis(n)[q.i]);if(n.f)return edit();
 if(n.sp=='connect'){if(q.step==1){if(q.i==0){q.step=3;say('Connect All','All devices that were found are now being connected.',102)}else{q.step=2;q.i=0}}else if(q.step==2){if(q.i)back();else{q.step=4;setTimeout(()=>{if(top()==q&&q.step==4){q.step=1;q.i=0;render()}},1600)}}return}
 if(n.sp=='keyvol'){V.kv=!(V.kv??true);return}if(n.sp=='keyopt'||n.sp=='keystat'){q.on=q.i;return}
 if(n.sp=='matrix'){if(q.mem){if(q.y==0){const P=PLS[q.x][1];MKEYS[q.mi]=MKEYS[q.mi]==P?null:P}else TL[q.y-1][q.x]=[2,3,1,0][q.mi];delete q.mem}else{q.mem=1;q.mi=q.y?[3,2,0,1][TL[q.y-1][q.x]]:Math.max(0,MKEYS.indexOf(PLS[q.x][1]))}return}
 if(n.sp=='unack'||n.sp=='act'){const l=alarms(n),a=l[q.i];if(!a)return;const ack=()=>{pop={c:'pur',w:342,t:'Acknowledge this alarm?',b:['Acknowledge','Cancel'],i:0,ic:'?',do:i=>{pop=null;if(!i)a.ack=1;fix(q)}}},clr=()=>{pop={c:'pur',w:228,t:'Clear this alarm?',b:['Clear','Cancel'],i:0,ic:'?',do:i=>{pop=null;if(!i)AL.splice(AL.indexOf(a),1);fix(q)}}};if(!a.ack)ack();else if(a.clr)clr();else say('This alarm stays','It cannot be cleared. It goes away once the fault is solved.',157)}}
const fix=q=>{q.i=Math.max(0,Math.min(q.i,alarms(q.n).length-1))};
const alarms=n=>n.sp=='unack'?AL.filter(a=>!a.ack):AL;
function ackAll(){const q=top();if(!q||!['unack','act'].includes(q.n.sp))return false;if(alarms(q.n).some(a=>!a.ack))pop={c:'pur',w:394,t:'Acknowledge ALL alarms?',b:['Acknowledge All','Cancel'],i:0,ic:'?',do:i=>{pop=null;if(!i)AL.forEach(a=>a.ack=1);fix(q)}};return true}
function popSel(){if(pop.b)pop.do(pop.i)}
/* arrows on a screen without form fields */
function arrow(k){const q=top(),n=q.n;if(n.k){const c=vis(n).length;if(k=='left'||k=='right')q.i=(q.i+(k=='left'?-1:1)+c)%c;else sibling(k=='up'?-1:1);return}
 if(n.sp=='matrix'){if(q.mem){q.mi=k=='left'||k=='right'?q.mi^1:(q.mi+2)%4}else{if(k=='left')q.x=Math.max(0,q.x-1);if(k=='right')q.x=Math.min(4,q.x+1);if(k=='up')q.y=Math.max(0,q.y-1);if(k=='down')q.y=Math.min(2,q.y+1)}return}
 if(n.radio){q.i=(q.i+(k=='left'||k=='up'?-1:1)+n.radio.length)%n.radio.length;return}
 if(n.sp=='unack'||n.sp=='act'){const l=alarms(n).length;if(l)q.i=Math.max(0,Math.min(l-1,q.i+(k=='left'||k=='up'?-1:1)));q.scroll=Math.max(0,q.i*38-(q.i?14:0));return}
 if(n.sp=='connect'&&(q.step==1||q.step==2))return move(k=='left'||k=='up'?-1:1);
 if(n.f){k=='left'?move(-1):k=='right'?move(1):vert(k=='up'?-1:1)}else if(k=='up'||k=='down')sibling(k=='up'?-1:1)}
/* ---------- keypad ---------- */
const flash=(t,ms=3000)=>{badge=t;clearTimeout(badgeT);badgeT=setTimeout(()=>{badge='';render()},ms)};
const SECT={mute:0,allt:1,cwtlk:2,micsel:3};
function key(b){if(st.off)return;const s=shift,Q=OMSLCD.KEYS.find(k=>k.id==b);
 if(mode=='saver'){mode='keys';nav=null;return}
 if(test.on&&b!='clr'){tested(b=='up'||b=='down'||b=='left'||b=='right'?b[0].toUpperCase()+b.slice(1):Q.t);return}
 if(b=='shift'){if(!s&&top()?.ed&&false)return;setShift(!s);return}
 if(pop&&!pop.b){if(b=='menu'){pop.count++;if(pop.count>=5){const f=top().n.n=='Factory Reset';leave();if(f){for(const k in V)delete V[k]}say(f?'Factory Reset':'Soft Reset',f?'The station restarts with its original settings.':'The station restarts. All settings are kept.',f?66:132)}}else if(b=='clr'){pop=null;back()}setShift(false);return}
 if(alarmPop){if(b=='clr'){if(s){AL.forEach(a=>a.ack=1);say('SHIFT and CLR','All new alarms are now acknowledged.',156)}else say('CLR','Hides the message. The alarm stays unacknowledged.',156);alarmPop=null}else if(b=='left'||b=='right')alarmPop.i=(alarmPop.i+(b=='left'?-1:1)+AL.length)%AL.length;setShift(false);return}
 if(pop){if(b=='left'||b=='right')pop.i^=1;else if(b=='sel')popSel();else if(b=='clr'){const q=pop;pop=null;if(top()?.n.sp=='reset')back()}setShift(false);return}
 const q=top();
 /* editing a value */
 if(q&&q.ed){const f=fld(),t=TXT(f);if(s){setShift(false);if(b=='sel')done();else if(b=='clr')abort();else if(t){const v=String(cur(q,q.i)),c=q.ed.cur;if(b=='up')q.d[q.i]=v.slice(0,c)+' '+v.slice(c);if(b=='down')q.d[q.i]=v.slice(0,c)+v.slice(c+1);if(b=='left')q.ed.cur=0;if(b=='right')q.ed.cur=v.length}return}
  if(!t){if(b=='up')stepField(1);if(b=='down')stepField(-1);if(b=='menu')q.d[q.i]=f[4][0];if(b=='sel')done();if(b=='clr')abort();return}
  const v=String(cur(q,q.i)),c=q.ed.cur;if(b=='up')stepField(1);if(b=='down')stepField(-1);if(b=='left')q.ed.cur=Math.max(0,c-1);if(b=='right')q.ed.cur=Math.min(v.length,c+1);if(b=='menu'){const h=v[c]||'';q.d[q.i]=v.slice(0,c)+(h==h.toUpperCase()?h.toLowerCase():h.toUpperCase())+v.slice(c+1)}if(b=='sel'){if(c<v.length)q.ed.cur++;else done()}if(b=='clr'){if(!v.length)abort();else if(c>0){q.d[q.i]=v.slice(0,c-1)+v.slice(c);q.ed.cur--}else q.d[q.i]=v.slice(1)}return}
 if(mode=='menu'){if(b=='menu'){setShift(false);if(q.n.f){q.i=0;q.scroll=0}else leave();return}
  if(s){setShift(false);if(b=='clr')return q.n.f?exitForm('abort'):back();if(b=='sel'){if(ackAll())return;if(q.n.f)return exitForm('save')}return}
  if(b in SECT&&!q.n.f&&q.n.k)return enter(SECT[b]);
  if(b=='clr')return exitForm();if(b=='sel')return select();if(['up','down','left','right'].includes(b))arrow(b);return}
 if(mode=='main'){setShift(false);if(b in SECT)return enter(SECT[b]);if(b=='clr')return leave();if(b=='sel')return select();if(b=='left')home.i=(home.i+3)%4;if(b=='right')home.i=(home.i+1)%4;if(b=='up')home.scroll=Math.max(0,home.scroll-1);if(b=='down')home.scroll=Math.min(16,home.scroll+1);return}
 if(mode=='ports'||mode=='links'){setShift(false);if(b in SECT)return enter(SECT[b]);if(b=='menu')mode=mode=='ports'?'links':'keys';if(b=='clr')leave();say(mode=='links'?'Link Status':mode=='ports'?'Port Status':'Back',mode=='links'?'Green: the link is up. Red: an address is set, but there is no link. Gray: not in use, or no fiber module.':'You are back at the channels.',mode=='links'?58:63);return}
 /* channels on the display */
 if(pageSel){if(b=='left'||b=='up')pageSel=(pageSel+2)%4+1;if(b=='right'||b=='down')pageSel=pageSel%4+1;if(b=='sel'){page=pageSel;pageSel=0;say('Page '+page,'The four channels now belong to this page. The keys of each page are set in Intercom Setup, Devices, so the names do not change here.',60)}if(b=='clr'&&!s)pageSel=0;if(b!='shift')setShift(false);return}
 if(s){setShift(false);
  if(b=='menu'){mode='ports';say('SHIFT and INFO','Shows the state of all 64 ports. Press the key again for the network links, and CLR to leave.',63);return}
  if(b=='down'){pageSel=page;say('SHIFT and PAGE','The arrows choose a page, SEL changes to it. SHIFT and CLR take a page away.',60);return}
  if(b=='cwtlk'){if(plOn&&plq.length&&!cwOn){plq.splice(plAt,1);plAt=0;say('CWCL','Takes the highlighted call off the party line list.',61);return}if(cwOn&&cwq.length){cwq.splice(cwAt,1);cwAt=Math.max(0,Math.min(cwAt,cwq.length-1));say('CWCL','Takes the highlighted caller off the list.',15)}else{cwOn=true;plOn=false;say('SHIFT and CWCL','Opens the list of callers. CLR hides it. An empty list hides itself after five seconds.',61);if(!cwq.length)setTimeout(()=>{if(!cwq.length){cwOn=false;render()}},5000)}return}
  if(b=='left'){if(!get('Configuration|User Preferences|Keypad Hotkeys',5))return say('MKILL','Switched off in Keypad Hotkeys.',127);const on=st.keys.some(k=>k.talk&&k.c=='pl');say('SHIFT and MKILL',on?'Every device on the party lines you talk to closes its microphone. Keypanels are not affected.':'First press TALK on the party line that should go quiet. Then press SHIFT and MKILL.',[62,63]);if(on)flash('Mic Kill');return}
  if(b=='allt'){if(!get('Configuration|User Preferences|Keypad Hotkeys',1))return say('ALL C','Switched off in Keypad Hotkeys.',127);st.keys.forEach(k=>{if(k.c=='pl')k.listen=1});flash('All Call',1200);held={end:()=>{}};say('SHIFT and ALL C','Sends a call to every party line on your keys. The listen lights of those channels come on. Let go to stop.',64);return}
  if(b=='right'){if(!get('Configuration|User Preferences|Keypad Hotkeys',7))return say('SA','Switched off in Keypad Hotkeys.',127);badge='Stage Announce';clearTimeout(badgeT);held={end:()=>{badge=''}};say('SHIFT and SA','Sends your microphone to the stage announce output for as long as you hold the button.',65);return}
  if(b=='up'){say('SHIFT and UPG','Changes the row of keys, as set in Configuration, Local Keypanel, Panel Swap. The manual does not show how the row number looks on the display, so nothing changes here.',62);return}
  if(b=='sel'){say('SHIFT and DIAL','Starts dialing. Hold the TALK button of a telephone channel and type the number on the keypad. This needs a telephone interface.',14);return}
  if(b=='clr'){say('SHIFT and DROP','Then tap the channel whose telephone call you want to end.',16);return}return}
 if(b=='menu'){mode='main';home.i=0;home.scroll=0;said=null;return}
 if(b=='mute'){const m=get('Configuration|Audio|Mic Options',0);if(m=='Disabled')return say('MUTE','The key is switched off in Mic Options.',115);muted=!muted;if(m=='Momentary'){muted=true;held={end:()=>{muted=false}}}say('MUTE',m=='Momentary'?'Muted for as long as you hold the key.':muted?'The microphone is muted. Press again to open it.':'The microphone is open again.',15);return}
 if(b=='micsel'){hs=!hs;say('MICSEL',hs?'You now use the headset.':'You now use the panel microphone and the speaker.',15);return}
 if(b=='allt'){if(!get('Configuration|User Preferences|Keypad Hotkeys',3))return say('ALL T','Switched off in Keypad Hotkeys.',127);const l=st.keys.filter(k=>k.c=='pl'&&!k.talk);l.forEach(k=>k.talk=1);badge='All Talk';clearTimeout(badgeT);held={end:()=>{l.forEach(k=>k.talk=0);badge=''}};say('ALL T','You talk to every party line on your keys for as long as you hold the button.',64);return}
 if(b=='cwtlk'){const w=cwOn?cwq[cwAt]:plOn?plq[plAt]:null;if(!w)return say('CWTLK','Hold it to talk to the highlighted caller. Nobody is on the list yet: use Simulate a call.',61);w.s='talk';held={end:()=>{w.s='';w.old=1}};say('CWTLK','You talk to the highlighted caller for as long as you hold the button. The caller turns green.',62);return}
 if(b=='clr'){if(assign.some(a=>a)){assign.fill(null);return}cwOn=false;return}
 if(b=='up'||b=='down'||b=='left'||b=='right'){const a=assign.findIndex(x=>x!=null);if(a>=0)return say('Arrow','Left and right change the type of assignment, for example to a point-to-point call or to unassigned. The manual does not picture those lists, so only the party lines are shown here.',65);if(cwOn&&cwq.length)cwAt=Math.max(0,Math.min(cwq.length-1,cwAt+(b=='down'||b=='right'?1:-1)));return}}
function setShift(v){if(shift==v)return;shift=v;effects();if(v)say('SHIFT','The keypad light changes color. Now press a key for the word at its top right. Press SHIFT again to cancel.',14)}
const tested=n=>{test.c[n]=(test.c[n]||0)+1;test.n=n};
/* ---------- channels ---------- */
let held=null;const AB='ABCD';
function chan(w,i){const k=st.keys[i],q=top();if(mode=='saver'){leave();return}
 if(test.on)return tested({talk:'Talk ',listen:'Listen ',call:'Call '}[w]+AB[i]);
 if(w=='talk'&&q&&q.n.sp=='keyopt'){const o=['solo','excl','dial'][q.on||0],was=opt[i][o];if(o=='solo')opt.forEach(x=>x.solo=0);opt[i][o]=!was;return}
 if(w=='call'){if(!get('Configuration|User Preferences|Keypad Hotkeys',i*2))return say('CALL','This CALL button is switched off in Keypad Hotkeys.',127);k.call=1;held={end:()=>{k.call=0}};say('CALL, channel '+(i+1),'Sends a call signal to '+k.a+' while you press it.',[12,127]);return}
 const was=k[w];k[w]=1;if(w=='talk'){if(opt[i].solo&&!was)st.keys.forEach(o=>{if(o!=k){o.was=[o.talk,o.listen];o.talk=o.listen=0}});if(opt[i].excl)st.keys.forEach((o,j)=>{if(o!=k&&opt[j].excl)o.talk=0})}
 const t=Date.now();held={end:()=>{if(was||Date.now()-t>500){k[w]=0;if(w=='talk'&&opt[i].solo)st.keys.forEach(o=>{if(o.was){[o.talk,o.listen]=o.was;delete o.was}})}}};
 say(w=='talk'?'TALK, channel '+(i+1):'LISTEN, channel '+(i+1),w=='talk'?'A short press, under half a second, keeps talk on. Press again to stop. Hold it to talk only while you hold.':'A short press keeps listen on, a second press switches it off. The green bar shows that you hear this channel.',[12,141])}
function kvol(i,d){const q=top();if(test.on)return;if(assign[i]!=null){assign[i]=(assign[i]+d+LIST.length)%LIST.length;return}if(q&&q.n.sp=='keyvol'){mins[i]=Math.max(0,Math.min(1,mins[i]+d*.1));return}
 if(!(V.kv??true))return say('Volume knob','Changing key volumes is switched off in Configuration, Audio, Key Volumes.',116);vols[i]=Math.max(mins[i],Math.min(1,vols[i]+d*.1));volShow[i]=1;clearTimeout(volt);volt=setTimeout(()=>{volShow.fill(0);render()},2500);say('Volume of channel '+(i+1),'Makes this channel softer or louder for you alone. The manual does not give the size of a step, so the tile shows only a bar.',[12,116])}
function kpush(i,long){if(assign[i]!=null){const t=LIST[assign[i]];st.keys[i].a=t;st.keys[i].c='pl';assign[i]=null;say('Channel '+(i+1)+' is now '+t,'The click confirms your choice.',65);return}if(long){if(nav)leave();assign.fill(null);assign[i]=Math.max(0,LIST.indexOf(st.keys[i].a));say('Key assignment','Turn this knob to choose another party line, then click it. The dots show how many lists there are.',[64,65])}else say('Volume knob','Turn it for the volume. Hold it, or click twice, to give the channel another assignment.',65)}
/* ---------- the three knobs in the middle ---------- */
function enc(w,d){const q=top();if(test.on)return;if(mode=='saver'){leave();return}
 if(w=='volume'){const o=hs?'hs':'spk';main[o]=Math.max(0,Math.min(1,main[o]+d*.1));say('VOLUME','Makes the '+(hs?'headset':'speaker')+' '+(d>0?'louder':'softer')+'. The volume window is not pictured in the manual, so it is not drawn here. Now at '+(main[o]<.01?'the lowest level':main[o]>.99?'the highest level':'a level in between')+'.',[108,122]);return}
 if(alarmPop&&w=='enc2'){alarmPop.i=(alarmPop.i+d+AL.length)%AL.length;return}
 if(pop){if(pop.b&&w=='enc2')pop.i^=1;return}
 if(w=='enc1'){if(!nav){if(mode=='main')home.scroll=Math.max(0,Math.min(16,home.scroll+d));else if(mode=='keys')say('ENC1','Changes the row of keys when Panel Swap has more than one row. The manual does not show how the row number looks on the display.',119);return}if(q.ed){if(TXT(fld()))q.ed.cur=Math.max(0,Math.min(String(cur(q,q.i)).length,q.ed.cur+d));return}if(q.n.f)q.scroll=Math.max(0,Math.min(maxS(q.n),(q.scroll||0)+d*21));else sibling(d);return}
 if(!nav){if(mode=='main')home.i=(home.i+d+4)%4;else if(mode=='keys'){if(pageSel)pageSel=(pageSel-1+d+4)%4+1;else if(plOn&&plq.length)plAt=Math.max(0,Math.min(plq.length-1,plAt+d));else if(cwOn&&cwq.length)cwAt=Math.max(0,Math.min(cwq.length-1,cwAt+d))}return}
 if(q.ed)return stepField(d);if(q.n.f)return move(d);if(q.n.sp=='matrix'){if(q.mem)q.mi=(q.mi+d+4)%4;else{const n=(q.y*5+q.x+d+15)%15;q.x=n%5;q.y=n/5|0}return}arrow(d>0?'right':'left')}
function push(w,how){const q=top();if(mode=='saver'){leave();return}if(test.on)return tested(w=='enc1'?'ENC1':'ENC2');
 if(w=='enc1'&&how=='hold'){leave();mode='saver';say('Hold ENC1','Starts the screen saver at once. It also locks the menu again when a PIN is set.',[42,130]);return}
 if(pop){if(w=='enc2')popSel();else if(pop.b){pop=null;if(top()?.n.sp=='reset')back()}return}
 if(w=='enc1'){if(mode=='main'){if(how=='dbl')home.scroll=0;else leave();return}if(mode=='ports'){mode='links';return}if(mode=='links'||!nav){leave();return}if(q.ed){if(how=='dbl')abort();else if(TXT(fld()))key('clr');else abort();return}return exitForm(how=='dbl'?'abort':'')}
 if(mode=='main')return how=='dbl'?leave():select();if(mode=='ports'||mode=='links')return;
 if(!nav){if(pageSel)return key('sel');plOn=!plOn;if(plOn)cwOn=false;if(plOn&&!plq.length)setTimeout(()=>{if(!plq.length){plOn=false;render()}},5000);say('ENC2','Opens and closes the list of party line calls. It keeps the last 16. Turn ENC2 to scroll.',[60,61]);return}
 if(q.ed){if(how=='dbl'||!TXT(fld()))done();else if(q.ed.cur<String(cur(q,q.i)).length)q.ed.cur++;return}if(how=='dbl')return q.n.f?exitForm('save'):back();select()}
/* ---------- things that happen from outside ---------- */
function call(){if(nav||mode!='keys')leave();const n=CWN[cwn++%3],i=cwq.findIndex(c=>c.t==n);if(i>=0)cwq.splice(i,1);cwq.unshift({t:n});const f=get('Configuration|Local Keypanel|Call Waiting Window',1);cwAt=cwq.length==1||f=='Select New Call'?0:Math.min(cwq.length-1,cwAt+1);cwOn=true;plOn=false;say('Somebody calls you','The newest caller comes in at the top of the list. Hold CWTLK to answer the highlighted one. The arrows move the highlight.',[61,62])}
function plcall(){if(nav||mode!='keys')leave();const n=PLN[pln++%3],i=plq.findIndex(c=>c.t==n);if(i>=0)plq.splice(i,1);plq.unshift({t:n});plAt=0;plOn=true;cwOn=false;say('A call on a party line','The newest call is at the top and highlighted. Hold CWTLK to answer. ENC2 closes the list.',[60,61])}
function alarm(){const a={d:'2018/02/28, 08:58:19',t:'OMNEO RJ45 Primary Ethernet link down',clr:0};const i=AL.findIndex(x=>x.t==a.t);if(i>=0)AL.splice(i,1);AL.unshift(a);if(mode=='keys'){say('An alarm','While the channels are on the display, only a small bell appears. Open Menu, Alarms to read it.',156);return}if(!get('Configuration|User Preferences|Options',0))return say('An alarm','Alarm messages are switched off in Options, so nothing pops up.',125);alarmPop={i:0};say('An alarm','CLR hides the message. SHIFT and CLR also acknowledges it. Turn ENC2 for older ones.',156)}
/* ---------- draw ---------- */
function view(){const q=top();
 st.keys.forEach((k,i)=>{delete k.list;delete k.sub;delete k.red;delete k.top;delete k.bg;if(assign[i]!=null)k.list=[-2,-1,0,1,2].map(d=>LIST[(assign[i]+d+10)%5]);else if(volShow[i]){k.sub=vols[i]<.01?'Mute':' ';k.f=vols[i]}});let v;
 if(mode=='saver'){const m=get('Configuration|User Preferences|Screen Saver',0);v={k:'saver',lines:m=='Text'?[get('Configuration|User Preferences|Screen Saver',5),get('Configuration|User Preferences|Screen Saver',6)]:[]}}
 else if(mode=='main')v={k:'main',i:home.i,scroll:home.scroll,info:OMS_MENU.info};
 else if(mode=='ports'){const o=(c,s,n)=>Array(n).fill(c+s);v={k:'ports',p:[...o('o','k',8),...o('o','-',16),...o('o','d',4),...o('o','u',4),...o('o','c',8),...o('r','c',2),...o('r','-',2),...o('a','c',4),'ak',...o('w','c',4),...o('a','c',3),...o('o','-',8)]}}
 else if(mode=='links'){const u=AL.filter(a=>!a.ack).length;v={k:'links',al:u+'/'+AL.length,alc:u?'#ff4a32':AL.length?'#ffc01a':'#22d46a'}}
 else if(!q)v={k:'home',muted,hs,alarm:AL.some(a=>!a.ack&&a.t.includes('RJ45')),badge,win:cwOn?{t:'Call Waiting',items:cwq.map(c=>({...c})),at:cwAt}:plOn?{pl:1,t:'Party Line Calls',items:plq.map(c=>({...c})),at:plAt}:null,pages:pageSel?{i:pageSel,on:page}:null};
 else{const n=q.n,T=pathOf(nav).split('|').join(' : '),c=n.c;
  if(n.k)v={k:'icons',c,t:T+' :',ic:vis(n).map(k=>k.i),i:q.i,ok:n.n=='Stored Setups'?SLOT.slice(1):null};
  else if(n.f){const dep=n.dep&&!cur(q,0);v={k:'form',c,t:T,sec:n.sec,head:n.head,scroll:q.scroll||0,i:q.i,ed:!!q.ed,bar:maxS(n)?maxS(n)+90:0,f:n.f.map((f,i)=>{const e=f[8]||{};let x=cur(q,i);if(n.test)x=test.n?(i?test.c[test.n]:test.n):'';const k=f[4]=='c'?'c':f[4]=='lamps'?'lamps':f[4]=='b'?'b':f[4]=='t'?'t':Array.isArray(f[4])?'l':'r';if(f[4]=='lamps'&&val(n,0)!='Outputs')x=Array(16).fill(0);if(f[4]=='lamps'&&cur(q,0)!='Outputs')x=Array(16).fill(0);return {l:f[0],x:f[1],r:f[2],w:f[3],k,v:x,ro:f[4]=='r'||e.ro,dim:e.dim||(dep&&i>0),mid:e.mid,col:e.col,mod:q.d[i]!==undefined&&q.d[i]!==val(n,i),cur:q.ed&&i==q.i&&f[4]=='t'?q.ed.cur:null}})}}
  else if(n.sp=='connect'){if(!q.step)v={k:'form',c,t:T,i:0,f:[{x:12,r:1,w:107,k:'b',v:'Searching...'},{x:125,r:1,k:'x',v:'Select an available device to connect'}]};else if(q.step==1||q.step==3)v={k:'form',c,t:T,i:q.step==3?-1:q.i,f:[{x:12,r:1,w:107,k:'b',v:'Connect All'},{x:14,r:2.35,w:548,k:'r',v:q.step==3?'CON-06    Connecting...':'CON-06',col:'#5ad4f5'},{x:125,r:1,k:'x',v:'Select an available device to connect'},{x:460,r:2.35,k:'x',v:'OKP: 192.168.0.30',w:98}]};
   else v={k:'form',c,t:' ',i:q.step==2?q.i+2:-1,sec:[['CON-06, OKP, 192.168.0.30',0]],f:[{l:'Source Channel:',x:155,r:1,w:140,k:'l',v:'OM01'},{l:'Channel Status:',x:155,r:2,w:416,k:'r',ro:1,v:q.step==4?'Connecting...':'Available'},{x:99,r:3.1,w:139,k:'b',v:'Connect'},{x:337,r:3.1,w:139,k:'b',v:'Cancel'}]}}
  else if(n.sp=='keyvol'){const K=['PL01','PL02','PL03','PL04'];v={k:'keytext',note:'Knobs adjust min volumes',chk:['Key Volume Adjust:',V.kv??true]};v.tiles=K.map((a,i)=>({a,c:'pl',sub:mins[i]<.01?'Mute':' ',f:mins[i]}))}
  else if(n.sp=='keyopt'||n.sp=='keystat'){const ko=n.sp=='keyopt',on=q.on||0,o=ko?['solo','excl','dial'][on]:[null,null,null,'solo','excl','dial'][on];v={k:'keytext',note:ko?'Tap talk key to set option':'',i:q.i,on,radio:ko?[['Solo',367,33],['Exclusive',367,54],['Auto Dial',367,75]]:[['Listen',367,34],['Level 2',367,55],['Assign Type',367,76],['Solo',481,34],['Exclusive',481,55],['Auto Dial',481,76]]};v.tiles=['PL01','PL02','PL03','PL04'].map((a,i)=>!ko&&!on?{a:'AT',c:'at',top:1}:{a:!ko&&on<3?'':a,c:'un',red:o&&opt[i][o]})}
  else if(n.sp=='matrix'){const P=PLS[q.x];v=q.mem?{k:'member',c,info:[['Port:',['OMS','CH A','CH B'][q.y]],['PL '+(q.x+1)+':',P[1]]],keys:q.y==0?MKEYS.map(a=>({a})):null,pl:P[1],i:q.mi,on:q.y?[3,2,0,1][TL[q.y-1][q.x]]:0}:{k:'matrix',c,cols:PLS.map(p=>p[0]),rows:[['OMS',...PLS.map(p=>MKEYS.includes(p[1])?1:0)],['CH A',...TL[0]],['CH B',...TL[1]]],x:q.x,y:q.y}}
  else if(n.sp=='unack'||n.sp=='act')v={k:'alarms',c,t:T,items:alarms(n).map(a=>({...a})),i:q.i,scroll:q.scroll};
  else if(n.sp=='reset')v={k:'icons',c,t:pathOf(nav.slice(0,-1)).split('|').join(' : ')+' :',ic:vis(nav[nav.length-2].n).map(k=>k.i),i:nav[nav.length-2].i};
  else v={k:'form',c,t:T,i:-1,f:[]}}
 if(pop)v.pop={c:pop.c,w:pop.w,t:pop.t,b:pop.b,i:pop.i,ic:pop.ic};if(alarmPop){const a=AL[alarmPop.i];v.alarmPop={d:a.d,t:a.t,i:alarmPop.i+1,n:AL.length}}
 st.v=v;const s={kp:st.kp,v,keys:st.keys.map(k=>{const o={...k};delete o.was;return o})};if(v.tiles)s.keys=v.tiles.map((t,i)=>({...t,talk:0,listen:0}));return s}
function explain(){const q=top();if(alarmPop&&said)return said;if(mode=='main')return {t:'Menu',w:'The four parts: Status, Configuration, Intercom Setup and Alarms. '+({0:'Status is highlighted.',1:'Configuration is highlighted.',2:'Intercom Setup is highlighted.',3:'Alarms is highlighted.'}[home.i]),p:[41,76],how:'Turn ENC2 or use the left and right arrows, then click ENC2 or press SEL. The up and down arrows scroll the text.'};
 if(!q)return said||{t:'Try the front',w:'Press MENU to open the menu, or press TALK or LISTEN of a channel. Every step is explained here.',p:[12,41]};
 if(pop)return {t:pop.t,w:pop.b?'Choose with ENC2 or the arrows, then click ENC2 or press SEL.':'Press the MENU key five times to go ahead, or CLR to stop. Pressed: '+pop.count+'.',p:q.n.p};
 const n=q.n;if(said&&said.stick!==q){if(said.at==null){said.at=q}if(said.at===q&&said.keep-->0)return said}
 if(n.k){const h=vis(n)[q.i];return {t:h.n,w:h.w,p:h.p,how:'ENC2 or the left and right arrows move the frame. Click ENC2 or press SEL to open. CLR goes back.'}}
 if(n.f){const f=fld(),e=f[8]||{},x=(e.row?e.row.replace(/:$/,'')+', '+e.col0:f[0].replace(/:$/,''))||f[5],how=q.ed?(TXT(f)?'Up and down change a character, left and right move. SEL goes to the next character. SHIFT and SEL finish, SHIFT and CLR undo. You can also type on your own keyboard.':'Turn ENC2 or use up and down. SEL keeps it, CLR undoes it.'):ro(f)?'Read only. CLR or ENC1 goes back.':f[4]=='b'?'Click ENC2 or press SEL.':f[4]=='c'?'Click ENC2 or press SEL to switch it. Click ENC1 or press CLR to leave, then choose Save.':Array.isArray(f[4])&&f[4].length<2?'The manual does not list other choices.':'Click ENC2 or press SEL to change it. Click ENC1 or press CLR to leave, then choose Save.';return {t:n.n+(x&&!n.test?': '+x:''),w:f[7]||n.w,p:f[6]||n.p,how}}
 if(n.radio){const r=n.radio[q.i];return {t:n.n+': '+r[0],w:r[1]+(n.sp=='keystat'&&(q.on==1||q.on==2)?' The manual pictures only the Listen view, so the tiles stay empty here.':''),p:n.p,how:n.sp=='keyopt'?'Choose with ENC2, click it, then tap the TALK button of a channel. A red bar marks the key.':'Choose with ENC2 and click it. Only the Listen view is pictured in the manual.'}}
 const H={keyvol:'Turn the volume knob of a channel. SEL switches Key Volume Adjust on or off.',connect:q.step?'ENC2 or the arrows move. Click ENC2 or press SEL.':'Searching for devices.',matrix:q.mem?(q.y?'Choose Talker, Listener, Both or None, then press SEL.':'Choose one of the four keys, then press SEL. It adds the party line to that key, or takes it off.'):'The arrows move through the grid. SEL opens the square.',unack:'SEL acknowledges the highlighted alarm. SHIFT and SEL acknowledge all.',act:'The first box shows if it was acknowledged, the red cross that it can be cleared. SEL acknowledges or clears.',undoc:'CLR goes back.'};return {t:n.n,w:n.w,p:n.p,how:H[n.sp],undoc:n.sp=='undoc'}}
let last='';function render(){const s=view();const c=$('#d');OMSLCD.draw(c.getContext('2d'),c.width,c.height,s);document.querySelectorAll('[data-k] canvas').forEach(c=>OMSLCD.legend(c.getContext('2d'),c.width,c.height,OMSLCD.KEYS.find(q=>q.id==c.parentNode.dataset.k),st));
 document.querySelectorAll('[data-ch] canvas').forEach(c=>{const [w,i]=c.parentNode.dataset.ch.split('-');OMSLCD.btn(c.getContext('2d'),c.width,c.height,w,st.keys[i],c.width/11,c.height/11)});
 const e=explain(),h=`<h3>${esc(e.t)}</h3><p>${esc(e.w)}</p>${e.undoc?'<p><small>The manual does not picture this screen, so it stays empty here.</small></p>':''}${e.how?`<p><small>${esc(e.how)}</small></p>`:''}<p><small>Manual: ${[].concat(e.p).map(p=>`<a href="${MAN}#page=${p}" target="_blank" rel="noopener">page ${p}</a>`).join(', ')}</small></p>`;if(h!=last)$('#say').innerHTML=last=h;
 /* the channel lights stay those of the real channels, also while the display shows example keys */
 parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:{...s,keys:s.keys.map((k,i)=>({...k,lit:0})),lights:st.keys.map(k=>({talk:k.talk,listen:k.listen,call:k.call}))}}},'*')}
/* ---------- page ---------- */
const cb=(w,i,l)=>`<button class="cb" data-ch="${w}-${i}" aria-label="${l}, channel ${i+1}"><canvas width="112" height="112"></canvas></button>`;
const ch=i=>`<div class="ch"><div class="kb s"><button data-turn="k${i}-" aria-label="Channel ${i+1} softer">−</button><button class="push" data-push="k${i}" aria-label="Volume knob ${i+1}, hold for key assignment">Vol</button><button data-turn="k${i}+" aria-label="Channel ${i+1} louder">+</button></div><div class="bt">${cb('talk',i,'Talk')}${cb('listen',i,'Listen')}${cb('call',i,'Call')}</div></div>`;
const knob=(w,n)=>`<div class="kb"><button data-turn="${w}-" aria-label="${n} left">−</button>${w=='volume'?`<span class="push">${n}</span>`:`<button class="push" data-push="${w}">${n}<br>press</button>`}<button data-turn="${w}+" aria-label="${n} right">+</button></div>`;
$('#a').innerHTML=`<div class="bar"><button data-a="menu">Open the menu</button><button data-a="call">Simulate a call</button><button data-a="plcall">Simulate a party line call</button><button data-a="alarm">Simulate an alarm</button><button data-a="exit">Back to the channels</button></div>
<div class="p"><div class="d"><canvas id="d" width="1728" height="270" role="img" aria-label="Display"></canvas></div><div class="chs">${[0,1,2,3].map(ch).join('')}</div>
<div class="low"><div class="pad">${OMSLCD.KEYS.map(k=>`<button data-k="${k.id}" aria-label="${k.t}${k.s?', shift '+k.s:''}"><canvas width="168" height="111"></canvas></button>`).join('')}</div><div class="kn">${knob('enc1','ENC1')}${knob('enc2','ENC2')}${knob('volume','VOLUME')}</div></div></div><p class="note">Same controls as on the real front, moved together to fit this page. The 3D model shows their real places. The screens follow the pictures in the manual, and the values are the examples from those pictures. Icons are redrawn in a simpler form.</p><div class="say" id="say" aria-live="polite"></div>`;
const fresh=()=>{said=null};
const act=a=>{const [t,v]=a.split(':');fresh();if(t=='key'){key(v);rel()}if(t=='seq'){v.split(',').forEach(k=>{key(k);rel()})}if(t=='hold')key(v);if(t=='menu'){leave();mode='main'}if(t=='call')call();if(t=='plcall')plcall();if(t=='alarm')alarm();if(t=='exit'){leave();assign.fill(null);cwOn=plOn=false;pageSel=0}if(t=='shift')setShift(true);if(t=='factory'){showFactory=true;goTo('Configuration|Advanced|Factory Reset')}if(['talk','listen','callb'].includes(t)){if(nav||mode!='keys')leave();chan(t=='callb'?'call':t,+v);const h=held;if(t=='callb'){render();setTimeout(()=>{held=h;rel();render()},900)}else rel()}if(t=='assign'){leave();kpush(+v,true)}if(t=='kvol')kvol(+v[0],v.endsWith('+')?1:-1);if(t=='turn')enc(v.slice(0,-1),v.endsWith('+')?1:-1);if(t=='push')push(v,'');if(t=='saver')push('enc1','hold');if(said)said.keep=1;render()};
const rel=()=>{if(held){const h=held;held=null;h.end()}};
const P=e=>e.target.closest('button');let hold=0,long=false,clickT=0,clickW='';
document.addEventListener('pointerdown',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.ch){b.setPointerCapture(e.pointerId);fresh();const [w,i]=d.ch.split('-');chan(w,+i);if(said)said.keep=1;render()}else if(d.k){b.setPointerCapture(e.pointerId);fresh();key(d.k);if(said)said.keep=1;render()}else if(d.push){long=false;clearTimeout(hold);hold=setTimeout(()=>{long=true;fresh();if(d.push[0]=='k')kpush(+d.push[1],true);else if(d.push=='enc1')push('enc1','hold');if(said)said.keep=1;render()},650)}});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>{clearTimeout(hold);if(held){rel();render()}});
document.addEventListener('click',e=>{const b=P(e);if(!b)return;const d=b.dataset;if(d.ch||d.k){if(!e.detail){fresh();if(d.k)key(d.k);else chan(d.ch.split('-')[0],+d.ch.split('-')[1]);rel();render()}return}
 if(d.a)return act(d.a);if(d.turn){fresh();const s=d.turn.endsWith('+')?1:-1,w=d.turn.slice(0,-1);if(w[0]=='k')kvol(+w[1],s);else enc(w,s);if(said)said.keep=1;render();return}
 if(d.push){if(long){long=false;return}const go=how=>{fresh();if(d.push[0]=='k')kpush(+d.push[1],how=='dbl');else push(d.push,how);if(said)said.keep=1;render()};if(clickW==d.push){clearTimeout(clickT);clickW='';go('dbl')}else{clickW=d.push;clickT=setTimeout(()=>{clickW='';go('')},280)}}});
addEventListener('keydown',e=>{const q=top();if(q&&q.ed&&TXT(fld())&&e.key.length==1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();const v=String(cur(q,q.i)),c=q.ed.cur;q.d[q.i]=v.slice(0,c)+e.key+v.slice(c+1);q.ed.cur++;render();return}const m={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',Escape:'clr',Backspace:'clr'}[e.key];if(e.key=='Enter'&&q&&q.ed){e.preventDefault();done();render();return}if(m&&(nav||mode!='keys'||cwOn)){e.preventDefault();fresh();key(m);if(said)said.keep=1;render()}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go){goTo(g.go);render()}});
addEventListener('resize',render);effects();render();for(const f of ['400 15px "Noto Sans"','700 15px "Noto Sans"','600 20px "Barlow Semi Condensed"'])document.fonts?.load?.(f).then(render);
window.__sim={act,goTo,key,push,enc,chan,kvol,kpush,rel,st,V,AL,render,view,top:()=>top()?.n.n,mode:()=>mode,pop:()=>pop,ed:()=>!!top()?.ed}})();
