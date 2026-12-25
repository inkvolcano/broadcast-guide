/* Working copy of the BR-DV6000: menus, tape buttons, LCD, time code preset, cue points, audio dubbing and messages. Rules from LLT0033-001C-H, printed pages 10 to 83. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),cl=$('l'),gl=cl.getContext('2d'),p2=n=>String(n).padStart(2,'0');
const ALL={};MENU.forEach(m=>m.pg.forEach((l,j)=>l.forEach((i,k)=>{const o=i.o?i.o.split('|'):[];i.opt=o.map(x=>x.replace('*',''));i.def=Math.max(0,o.findIndex(x=>x[0]=='*'));i.v=i.def;i.path=m.n+'>'+i.n;i.m=m;i.j=j;i.k=k;ALL[i.path]=i})));
const V=p=>{const i=ALL[p];return i.opt[i.v]},S='SYSTEM>',D='DISPLAY>',TC='TC/UB/CLOCK>';
/* example tapes: tot and rec in seconds, idx = index marks in seconds */
const TAPES={none:null,dv:{n:'DV tape, 48K sound',f:'DV',tot:3600,rec:1500,idx:[0,420,980],khz:'48K'},dv32:{n:'DV tape, 32K sound',f:'DV',tot:3600,rec:900,idx:[0,300],khz:'32K'},pal:{n:'PAL tape',f:'DV',tot:3600,rec:900,idx:[0],khz:'48K',pal:1},cam:{n:'DVCAM tape',f:'DVCAM',tot:3600,rec:1200,idx:[0],khz:'48K'},save:{n:'DV tape set to SAVE',f:'DV',tot:3600,rec:1500,idx:[0,420],khz:'48K',save:1},blank:{n:'Blank tape',f:'DV',tot:3600,rec:0,idx:[],khz:'48K'}};
const SP=[-20,-9,-5,-2,-1,-.5,-.33,-.2,-.1,0,.1,.2,.33,.5,1,2,5,9,20];
let pw=true,cas=null,busy=0,after=null,md='nocas',spd=0,pos=0,ctl0=0,sig=0,sw={c:1,m:1,o:0,n:1,r:1,t:1},rate=0,goal=null,find='',lev=[0,0],tcg=0,ubg='00000000',preset=null,recHold=0,nav=null,ed=null,cues=[null,null,null,null,null],cue=null,cueRun=0,clk={d:3,m:4,y:3,H:12,M:0},msgB='',msgT=0,say='',auto=0,bl=true,lcd=0;
const pal=()=>V(S+'PB/DV IN')=='PAL',fps=()=>pal()?25:30,drop=()=>!pal()&&V(TC+'NDF/DF (NTSC)')=='DROP';
const setDef=()=>{for(const k in ALL)ALL[k].v=ALL[k].def};
const msg=t=>{msgB=t;msgT=3},shown=()=>{const v=V(D+'DISPLAY');return v=='ON'||v=='AUTO'&&auto>0};
const code=(t,ch=':')=>{const f=fps(),n=Math.max(0,Math.round(t*f));return `${p2(Math.floor(n/f/3600)%24)}:${p2(Math.floor(n/f/60)%60)}:${p2(Math.floor(n/f)%60)}${ch}${p2(n%f)}`};
const playing=()=>['play','still','shtl','index','adub','adubp'].includes(md),recorded=()=>cas&&pos<cas.rec,dv=()=>sw.n==0,bad=()=>cas&&!!cas.pal!=pal();
/* counter: what the COUNTER switch shows */
function counter(){if(sw.c==0){const t=pos-ctl0;return ['CTL',(t<0?'–':'')+code(Math.abs(t)).slice(1)]}
 const read=cas&&cas.rec&&recorded()&&!recHold&&md!='rec'&&md!='recp',src=dv()&&sig&&V(TC+'TC DUPLICATE')!='OFF';
 if(sw.c==2)return [read?'UBR':src?'DUBG':'UBG',read?'00000000':ubg];return [read?'TCR':src?'DTCG':'TCG',code(read?pos:tcg,drop()?'.':':')]}
const NAME={nocas:'NO CASSETTE',sbon:'STANDBY-ON',play:'PLAY',still:'STILL',ff:'FF',rew:'REW',rec:'REC',recp:'REC PAUSE',blank:'BLANK SRH',index:'FF',cuerun:'FF',back:'REW',adub:'A.DUB',adubp:'A.DUB PAUSE',eject:'EJECT',load:''};
const SHORT={nocas:'NOCAS',sbon:'STBON',shtl:'SHTL',recp:'RECP',adub:'',adubp:'ADUBP'},rv=()=>['index','cuerun','blank'].includes(md);
const modeText=()=>md=='shtl'?`SHTL ${spd<0?'–':'+'}${Math.abs(spd)}`:md=='index'||md=='cuerun'?(rate<0?'REW':'FF'):NAME[md];
const dstr=()=>{const d=p2(clk.d),m=p2(clk.m),y=p2(clk.y);return {'YY/MM/DD':[y,m,d],'MM/DD/YY':[m,d,y],'DD/MM/YY':[d,m,y]}[V(D+'DATE STYLE')].join('/')},tstr=()=>`${p2(V(D+'TIME STYLE')=='24HOUR'?clk.H:clk.H%12||12)}:${p2(clk.M)}:00`;
const curI=()=>nav&&nav.m&&!nav.clk?nav.m.pg[nav.j][nav.i]:null,rowsN=()=>!nav.m?MENU.length+1:nav.clk?3:nav.m.pg[nav.j].length+(nav.j<nav.m.pg.length-1?2:1);
const dg=(l,sep,r)=>l.flatMap((q,j)=>[[q,ed&&nav.i==r&&ed.i==j],[j<l.length-1?sep:'',0]]);
const live=()=>['nocas','sbon','rec','recp','ff','rew','blank','cuerun','back'].includes(md);
function view(){const s={bl};if(!pw){s.off=1;return s}s.t=(pos%12)/12;const pb=playing()&&recorded()&&!bad();
 s.pic=pb||live()&&(dv()?sig:V('VIDEO>BLACK BURST')=='OFF')?'std':'';s.srch=md=='shtl'||md=='index';
 if(cue){s.pic='';s.menu={title:'MULTI CUE UP',vx:8.4,rows:[...cues.map((c,i)=>({t:'CUE'+(i+1),cur:cue.i==i,v:c||'––:––:––:––',dig:cue.d!=null&&cue.i==i?cue.v.split(':').flatMap((q,j)=>[[q,j==cue.d],[j<3?':':'',0]]):cueRun&&cueRun==i+1&&!bl?[['',0]]:null})),{t:'EXIT',cur:cue.i==5},{t:'“SET”    :ENTRY CUE DATA'},{t:'“RESET”  :CLEAR CUE DATA'},{t:'“CUE UP” :EXECUTE CUE UP'}]};return s}
 if(nav){s.pic='';if(!nav.m)s.menu={title:'MENU',rows:[...MENU.map(m=>(m.sc||m.n)+'..'),'EXIT'].map((t,i)=>({t,cur:i==nav.i}))};
  else if(nav.clk)s.menu={title:'CLOCK ADJUST',vx:8.4,rows:[{t:'DATE',v:'',dig:dg([p2(clk.m),p2(clk.d),p2(clk.y)],'/',0)},{t:'TIME',v:'',dig:dg([p2(clk.H),p2(clk.M)],':',1)},{t:'PAGE BACK'}].map((r,i)=>({...r,cur:i==nav.i}))};
  else{const l=nav.m.pg[nav.j];s.menu={title:nav.m.n+(nav.m.pg[1]?`[${nav.j+1}/2]`:''),vx:nav.m.vx,rows:[...l.map((i,k)=>({t:i.sc||i.n,v:i.info?'000200':/\(PAL\)/.test(i.n)?'–––':i.opt.length?i.opt[i.v]:null,cur:k==nav.i,ed:!!ed&&k==nav.i})),...(nav.j<nav.m.pg.length-1?[{t:'NEXT PAGE',cur:nav.i==l.length}]:[]),{t:'PAGE BACK',cur:nav.i==rowsN()-1}]}}return s}
 s.txt=[];if(shown()){const cp=V(D+'COUNTER POSI.'),[k,v]=counter(),c=V(D+'TIME CODE')=='ON'?`${k} ${v}`:'',kh=khz(),av=V(D+'AUDIO INFO.')=='ON'?(kh=='32K'?'32K '+['CH–1/2','MIX','CH–3/4'][playing()?sw.o:0]:kh):'';
  const rem=cas&&V(D+'TAPE REMAIN')=='ON'?(cas.f=='DVCAM'&&pb?'':'SP')+remain()+'min':'',td=V(D+'TIME/DATE'),d1=td.includes('DATE')?dstr():'',d2=td=='TIME'||td=='DATE+TM'?tstr():'',mode=V(D+'VTR MODE')=='ON'?modeText():'';
  s.txt.push([mode,'r1']);if(cp=='LOWER-L')s.txt.push([c,'l2'],[d2||d1,'r2'],[d1&&d2?d1:'','l1']);else{s.txt.push([d1,'l1'],[d2,'l2']);if(cp=='LOWER-R')s.txt.push([c,'r2']);if(cp=='CENTER')s.txt.push([c,'c'])}
  s.txt.push(cp=='UPPER-L'?[c,'ul']:[av,'ul']);if(cp=='UPPER-L')s.txt.push([av,'r2']);if(cp=='UPPER-R')s.txt.push([c,'ur'],[rem,'r2']);else s.txt.push([rem,'ur']);s.txt=s.txt.filter(q=>q[0])}
 if(V(D+'DISPLAY')!='OFF'){if(md=='blank')s.a='BLANK SEARCH';if(md=='index'&&goal)s.a='INDEX'+(goal.n>0?'+':'–')+Math.abs(goal.n);if(find)s[/DETECTED/.test(find)?'b':'a']=find;if(msgB)s.b=msgB}
 return s}
const khz=()=>playing()&&recorded()?cas.khz:dv()?'48K':V('AUDIO>AUDIO MODE'),remain=()=>String(Math.ceil((cas.tot-pos)/60)).padStart(3,'0');
/* the example sound: 11 of the 17 steps of the meter, which is -20 dB at step 8 */
const levels=()=>{const pl=playing()&&recorded();if(!pw||md=='still'||md=='adubp'&&0||pl&&md=='shtl'&&V('AUDIO>A.OUT AT SEARCH')=='OFF'||!pl&&dv()&&!sig||bad()&&pl)return [0,0];return [0,1].map(i=>Math.max(0,Math.min(18,9+(pl&&md!='adub'||dv()?0:lev[i]*2)+(bl?1:0))))};
function lcdView(){const s=view();s.lcd=V(D+'DISPLAY')=='OFF'&&lcd<3?3:lcd;const k=khz(),[c,v]=counter(),o=k=='32K'&&(playing())?sw.o:0,pb=playing()&&recorded();
 let d;if(preset)d=[0,1,2,3].map(i=>[preset.v.slice(i*2,i*2+2),sw.c==1?Math.floor(preset.i/2)==i:Math.floor(preset.i/2)==i?preset.i%2+1:0]);else{const q=v.replace(/\D/g,x=>/[A-F]/.test(x)?x:'').padStart(8,'0');d=[0,1,2,3].map(i=>[i==0&&sw.c==0?q[1]:q.slice(i*2,i*2+2),0])}
 const h=clk.H;s.e={ch:[['CH1','CH2'],['CH1/3','CH2/4'],['CH3','CH4']][o],khz:k.toLowerCase(),lock:!playing()||cas&&cas.khz=='48K',lev:levels(),fr:pal()?'PAL':drop()?'DF':'NDF',md:V(TC+'TCG SOURCE')=='EXTERNAL'?'EXT':dv()&&V(TC+'TC DUPLICATE')!='OFF'?'DUPL':V(TC+'TCG SELECT')=='REGEN'?'REGN':V(TC+'TCG MODE')=='FREE-RUN'?'FREE':'RRUN',cm:['CT','TC','UB'][sw.c],d,neg:sw.c==0&&v[0]=='–',
  mode:md=='index'||md=='cuerun'||md=='blank'||md=='back'?(rate<0?'REW':'FF'):SHORT[md]??NAME[md],sym:{sbon:'stop',play:'play',still:'still',ff:'ff',rew:'rew',back:'rew',shtl:spd<0?'rew':'ff',rec:'rec',recp:'recp',eject:'eject',adub:'dub',adubp:'dubp'}[md]||(rv()?(rate<0?'rew':'ff'):''),
  tape:cas&&!((md=='load'||md=='eject')&&bl)?(cas.save?'save':'ok'):'',rem:cas?(cas.f=='DVCAM'&&pb?'':'SP')+remain():'',date:dstr(),time:tstr(),ampm:V(D+'TIME STYLE')=='12HOUR'?(h<12?'AM':'PM'):'',sig:['DV','LINE',V('VIDEO>VIDEO INPUT SEL')=='Y/C'?'Y/C':'CPNT'][sw.n],sigB:dv()&&!sig,timer:['#ff4a44','','#39e06a'][sw.t]};return s}
function panel(){return {pw,bl,cas:md=='load'||md=='eject'?2:cas?1:0,lcd:lcdView(),lev:[...lev],sw:{...sw},led:{rec:md=='rec',adub:md=='adub'||md=='adubp',play:md=='play'||md=='rec'||md=='adub',pause:md=='still'||md=='recp'||md=='adubp',ff:md=='ff'||(md=='shtl'||rv())&&rate>0,rew:md=='rew'||md=='back'||(md=='shtl'||rv())&&rate<0}}}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=l=>[...new Set([l].flat())].map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const ABOUT={nocas:['No tape in the slot','Pick an example tape below the pictures.',38],sbon:['Stopped','Press PLAY to play. MENU opens the menu.',[11,49]],play:['Playing','PAUSE gives a still picture. FF and REW search with picture.',49],still:['Still picture','PAUSE goes one picture further. PAUSE with A.DUB gets ready to add sound.',[49,50]],shtl:['Searching with picture','SEARCH + goes faster and SEARCH – slower, when the menu item for these buttons is at VAR.',50],ff:['Fast forward','Press STOP to stop.',49],rew:['Rewinding','Press STOP to stop.',49],back:['Rewinding','The tape goes back and plays again.',53],rec:['Recording','REC during a recording puts an index mark on the tape. PAUSE pauses.',43],recp:['Recording pause','PLAY goes on with the recording.',43],blank:['Looking for the end of the recording','It stops where the recording ends.',52],index:['Looking for an index mark','Press SEARCH again to go one mark further.',52],cuerun:['Going to the cue point','The point in the list blinks during the search.',55],adubp:['Ready to add sound','Press PLAY to start. The new sound goes on channels 3 and 4.',44],adub:['Adding sound','Sound from MIC or AUDIO IN goes on channels 3 and 4. STOP ends it.',44],eject:['Ejecting','This takes about 6 seconds.',[11,38]],load:['Loading the tape','This takes about 6 seconds.',38]};
function tip(){let h;if(!pw)h=`<b>Off</b><p>The OPERATE lamp is red. Press OPERATE, or put in a tape.</p><p>${pg(36)}</p>`;
 else if(preset)h=`<b>Set the ${sw.c==1?'time code':'user bits'}</b><p>▲ ▼ change the blinking digits and ◀ ▶ move. RESET makes everything 0, SET stores and HOLD leaves without a change.</p><p>${pg(59)}</p>`;
 else if(cue)h=`<b>MULTI CUE UP</b><p>▲ ▼ pick a point. SET stores the present tape position, RESET clears the point and ▶ lets you change the digits. CUE UP goes to the point.</p><p>${pg([54,55])}</p>`;
 else if(nav){const i=nav.clk?ALL[TC+'CLOCK ADJUST']:curI();if(i)h=`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${i.o?`<p>Choices: ${esc(optText(i.o))}</p>`:''}${i.x?`<p>${esc(i.x)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(pagesOf(i))}</p>`;else if(!nav.m){const m=MENU[nav.i];h=m?`<b>${esc(m.sc||m.n)}</b><p>${esc(m.what)}</p><p>${pg([m.p,69])}</p>`:`<b>EXIT</b><p>Closes the menu.</p><p>${pg(72)}</p>`}else h=`<b>${nav.i<rowsN()-1?'NEXT PAGE':'PAGE BACK'}</b><p>${nav.i<rowsN()-1?'Opens the second screen of this menu.':'Goes back one screen.'}</p><p>${pg(71)}</p>`}
 else{const a=ABOUT[md];h=`<b>${a[0]}</b><p>${a[1]}</p><p>${pg(a[2])}</p>`}
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
const SW=[['Tape','tape',Object.keys(TAPES).map(k=>[k,k=='none'?'No tape (EJECT)':TAPES[k].n]),()=>Object.keys(TAPES).find(k=>cas?TAPES[k]&&TAPES[k].n==cas.n:k=='none')],['Signal on DV IN/OUT','sig',[[0,'None'],[1,'DV']],()=>sig],['COUNTER','sc',[[0,'CTL'],[1,'TC'],[2,'UB']],()=>sw.c],['AUDIO MONITOR','sm',[[0,'L'],[1,'MIX'],[2,'R']],()=>sw.m],['AUDIO OUTPUT','so',[[0,'CH-1/2'],[1,'MIX'],[2,'CH-3/4']],()=>sw.o],['INPUT SELECT','sn',[[0,'DV'],[1,'LINE'],[2,'Y/C (CPN)']],()=>sw.n],['REMOTE/LOCAL','sr',[[0,'REMOTE'],[1,'LOCAL']],()=>sw.r],['TIMER on the rear','st',[[0,'REC'],[1,'OFF'],[2,'PLAY']],()=>sw.t]];
$('sws').innerHTML=SW.map(([t,k,l])=>`<div class="sw"><span>${t}</span><div style="max-width:${k=='tape'?460:330}px">${l.map(([v,n])=>`<button data-a="${k}:${v}">${n}</button>`).join('')}</div></div>`).join('');
let raf=0,V0,L0;function draw(){V0=view();L0=lcdView();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,640,480,V0);drawLcd(gl,480,360,L0)});tip();for(const [,k,l,f] of SW){const v=String(f());l.forEach(([q])=>document.querySelector(`[data-a="${k}:${q}"]`).setAttribute('aria-pressed',String(q)==v))}
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{on:pw,dk:JSON.parse(JSON.stringify(panel()))}}},'*')}
const go_=(m,r=0)=>{if(md!=m||rate!=r)auto=4;md=m;rate=r};
function canRec(){if(!cas){say='Put in a tape first';return}if(cas.save){msg('REC INHIBIT');say='The slide of this tape is at SAVE';return}if(dv()&&!sig){msg('NO DV SIGNAL');say='There is no signal on DV IN/OUT';return}if(!dv()&&pal()){msg('REC INHIBIT (NTSC/PAL)');say='PB/DV IN is at PAL. Analog video is recorded in NTSC only';return}return true}
const mark=q=>{if(!cas.idx.some(x=>Math.abs(x-pos)<60)){cas.idx.push(Math.round(pos));cas.idx.sort((a,b)=>a-b);if(!q)say='Index mark recorded';find='INDEX MARK';setTimeout(()=>{find='';draw()},3000)}else if(!q)say='Leave at least 1 minute between two marks'};
const startRec=()=>{const p=md=='recp';if(!p&&V(TC+'TCG SELECT')=='REGEN')tcg=cas.rec&&cas.rec>=pos?pos:0;cas.f='DV';cas.pal=pal()?1:0;if(pos==0||pos>=cas.rec)cas.khz=dv()?'48K':V('AUDIO>AUDIO MODE');go_('rec',1);if(V(S+'INDEX WRITE')=='ON'&&!p)mark(1)};
const locked=c=>{if(V(S+'OPERATION LOCK')=='ON'&&!(c=='power'&&!pw)&&!/^(menu|up|down|left|right|set)$/.test(nav?c:c=='menu'?c:'x')){msg('OPERATION LOCK');say='OPERATION LOCK is ON. Switch it off in the SYSTEM menu';return 1}
 if(sw.r==0){const f=V('REMOTE>LOCAL FUNCTION');if(f!='ALL KEYS'&&!nav&&c!='menu'&&!(c=='eject'&&f!='NO KEY')&&!(c=='stop'&&f=='STP+EJT')){say=`The switch is at REMOTE and LOCAL FUNCTION is at ${f}, so this button does nothing`;return 1}}};
function search(d){const mx=cas.f=='DVCAM'?15:20,l=SP.map(x=>Math.abs(x)==20?Math.sign(x)*mx:x);let i=Math.max(0,Math.min(l.length-1,l.indexOf(spd)+d));spd=l[i];if(spd==0)spd=l[i+d];if(spd==1){go_('play',1);return}go_('shtl',spd)}
function index(d){const n=md=='index'&&goal?Math.max(-99,Math.min(99,goal.n+d)):d;if(n==0){goal=null;go_('play',1);return}const a=cas.idx.filter(x=>x>pos+1),b=cas.idx.filter(x=>x<pos-1).reverse();goal={n,to:(n>0?a[n-1]:b[-n-1])??(n>0?cas.tot:0),end:'play'};go_('index',n>0?60:-60);say='The search speed is an example'}
function menuKey(c){const n=rowsN(),i=curI(),d=c=='up'?1:-1,ud=c=='up'||c=='down';
 if(ed){if(nav.clk){const L=nav.i?2:3;if(ud){const [k,lo,hi]=(nav.i?[['H',0,23],['M',0,59]]:[['m',1,12],['d',1,31],['y',0,99]])[ed.i];clk[k]=(clk[k]-lo+d+hi-lo+1)%(hi-lo+1)+lo}else if(c=='right'||c=='left')ed.i=(ed.i+(c=='right'?1:-1)+L)%L;else if(c=='set')ed=null;return}
  if(ud)i.v=(i.v-d+i.opt.length)%i.opt.length;else if(c=='left'){i.v=ed.old;ed=null}else if(c=='set'||c=='right'){const o=ed.old;ed=null;
   if(i.n=='FACTORY SETTING'&&i.v){setDef();say='All menu settings are back to the factory settings'}
   if(i.n=='REPLICATION'&&V(i.path)=='DV'&&V(S+'BACKUP REC TIME')!='OFF'){i.v=o;say='DV is not possible while BACKUP REC TIME is on'}
   if(i.n=='BACKUP REC TIME'&&i.v&&V(S+'REPLICATION')=='DV'){i.v=0;say='This stays OFF while REPLICATION is at DV'}}return}
 if(ud)do{nav.i=(nav.i-d+n)%n}while(curI()?.info);else if(c=='left')backM();
 else if(c=='set'||c=='right'){if(!nav.m){nav=nav.i==MENU.length?null:{m:MENU[nav.i],j:0,i:0};return}if(nav.i==n-1){backM();return}if(nav.clk){ed={i:0};return}if(!i){nav={m:nav.m,j:nav.j+1,i:0};return}if(i.clock){nav={...nav,clk:1,i:0};return}if(i.lock){say=i.lock;return}ed={old:i.v}}}
const backM=()=>{if(nav.clk){nav={m:nav.m,j:1,i:2};return}if(!nav.m){nav=null;return}if(nav.j)nav={m:nav.m,j:0,i:nav.m.pg[0].length};else nav={i:MENU.indexOf(nav.m)}};
function preKey(c){const s=preset,st=sw.c==1?2:1;if(c=='left'||c=='right')s.i=(s.i+(c=='right'?st:-st)+8)%8;else if(c=='up'||c=='down'){const d=c=='up'?1:-1,a=[...s.v];if(st==1)a[s.i]=((parseInt(a[s.i],16)+d+16)%16).toString(16).toUpperCase();else{const k=s.i,mx=[24,60,60,fps()][k/2],v=p2((+(a[k]+a[k+1])+d+mx)%mx);a[k]=v[0];a[k+1]=v[1]}s.v=a.join('')}
 else if(c=='reset')s.v='00000000';else if(c=='hold')preset=null;else if(c=='set'){if(sw.c==1){const n=[0,2,4,6].map(k=>+s.v.slice(k,k+2));tcg=n[0]*3600+n[1]*60+n[2]+n[3]/fps()}else ubg=s.v=='FFFFFFFF'?'FFFFFFFE':s.v;preset=null;say='Stored. The next recording starts with this value. Hold REC in STOP to see it'}}
function cueKey(c){const q=cue;if(q.d!=null){const a=q.v.split(':');if(c=='up'||c=='down'){const mx=[24,60,60,fps()][q.d];a[q.d]=p2((+a[q.d]+(c=='up'?1:-1)+mx)%mx);q.v=a.join(':')}else if(c=='right')q.d=(q.d+1)%4;else if(c=='left')q.d=null;else if(c=='set'){cues[q.i]=q.v;q.d=null}return}
 if(c=='up')q.i=(q.i+5)%6;else if(c=='down')q.i=(q.i+1)%6;else if(q.i==5){if(c=='set')cue=null}else if(c=='set')cues[q.i]=cas?code(pos):'00:00:00:00';else if(c=='reset')cues[q.i]=null;else if(c=='right'){q.v=cues[q.i]||'00:00:00:00';q.d=0}
 else if(c=='cue'){const v=cues[q.i];if(!v||!cas){say=cas?'This point is empty':'Put in a tape first';return}const n=v.split(':').map(Number),to=n[0]*3600+n[1]*60+n[2]+n[3]/fps();if(to>cas.rec){say='This time code is not on the example tape';return}goal={to,end:'still'};cueRun=q.i+1;go_('cuerun',to<pos?-60:60)}}
function off(){nav=ed=preset=cue=null;cueRun=0;goal=null}
function act(a){say='';msgB='';let [c,v,w]=String(a).split(':');
 if(c=='tape'){off();if(v=='none'){if(cas){const was=pw;md='eject';pw=true;busy=6;after=()=>{cas=null;md='nocas';pos=0;pw=was}}}else{pw=true;cas=JSON.parse(JSON.stringify(TAPES[v]));pos=ctl0=0;md='load';busy=6;after=()=>go_('sbon')}rate=0;draw();return}
 if(c=='sig'){sig=+v;if(dv()&&['rec','recp'].includes(md))go_('sbon');draw();return}
 if(/^s[cmonrt]$/.test(c)){const k=c[1],nx=v==null?(sw[k]+1)%(k=='r'?2:3):+v;if(!/[mt]/.test(k)&&V(S+'OPERATION LOCK')=='ON'){msg('OPERATION LOCK');say='OPERATION LOCK is ON'}else if(k=='n'&&md=='rec')say='This switch does nothing during a recording';else{sw[k]=nx;if(k=='c'){preset=null;if(nx!=1)cue=null}if(k=='t')say=nx==1?'':'This works the next time the recorder gets power. Try “Power arrives”'}draw();return}
 if(c=='lev'){lev[+v]=Math.max(-4,Math.min(5,lev[+v]+(+w)));if(dv())say='With DV input the knobs do nothing';draw();return}
 if(busy){say='Wait until the tape is in or out';draw();return}
 if(c=='dcin'){off();if(cas)md='sbon';rate=0;pw=sw.t!=1||V(S+'DC IN MODE')=='OPE ON';if(!pw)say='The recorder gets power and stays off. DC IN MODE can change that';else if(sw.t==0){if(canRec()){startRec();say='Timer recording starts by itself'}}else if(sw.t==2){if(cas){go_('play',1);say='Timer playback starts by itself'}else say='Put in a tape first'}else say='The recorder switches on by itself';draw();return}
 if(locked(c)){draw();return}
 if(c=='power'){pw=!pw;off();if(cas)md='sbon';rate=0;auto=4;draw();return}
 if(c=='eject'){if(cas)act('tape:none');else{say='There is no tape in it';draw()}return}
 if(!pw){say='The recorder is off';draw();return}
 const key=/^(up|down|left|right|set|reset|hold)$/.test(c),stopd=['nocas','sbon'].includes(md),need=()=>cas?true:(say='Put in a tape first',false);
 if(c=='menu'){if(nav||cue||preset){nav=ed=cue=preset=null;cueRun=0}else if(stopd||md=='still')nav={i:0};else say='The menu opens only in STOP, in STILL or without a tape';draw();return}
 if(nav&&key){if(!/reset|hold/.test(c))menuKey(c);draw();return}if(preset&&key){preKey(c);draw();return}if(cue&&(key||c=='cue')){cueKey(c);draw();return}
 if(nav||preset){say=nav?'Close the menu with MENU first':'Finish with SET or HOLD first';draw();return}
 const adub=['adub','adubp'].includes(md),recs=['rec','recp'].includes(md);
 switch(c){
 case 'up':lcd=(lcd+1)%5;say='LCD: '+['large text','picture with large text','picture with the text of the monitor','picture only','off'][lcd];if(V(D+'DISPLAY')=='OFF')say+='. DISPLAY is OFF in the menu, so no text appears';break;
 case 'down':if(!need())break;if(md!='sbon'){say='Blank search starts from STOP';break}goal={to:cas.rec,end:pos>=cas.rec?'still':'sbon'};go_('blank',pos>cas.rec?-60:60);break;
 case 'left':case 'right':{const d=c=='right'?1:-1;if(V(S+'◀,▶ KEY FUNC.')=='INDEX'){if(recs||adub)say='Index search does not work during a recording';else if(need())index(d)}else if(md=='shtl')search(d);else say='During FF or REW playback this changes the search speed';break}
 case 'set':say='SET confirms a choice in the menu and other setting screens';break;
 case 'reset':ctl0=pos;say='The CTL counter is back at zero';break;
 case 'hold':if(!stopd)say='This works in STOP';else if(lcd>1)say='Press DISP until the LCD shows the large text';else if(sw.c==0)say='Set the COUNTER switch to TC or UB first';else if(V(TC+'TCG SELECT')!='PRESET')say='Set TCG SELECT to PRESET in the TC/UB/CLOCK menu first';else preset={i:0,v:sw.c==1?code(tcg).replace(/:/g,''):ubg};break;
 case 'cue':if(sw.c!=1)say='Set the COUNTER switch to TC first';else if(stopd||['still','play'].includes(md))cue={i:0,d:null};else say='This works in STOP, STILL and PLAY';break;
 case 'play':if(!need())break;if(md=='recp'){startRec();break}if(md=='adubp'){go_('adub',1);break}if(md=='rec'||md=='adub')break;goal=null;cueRun=0;go_('play',1);if(bad()&&recorded())say='PB/DV IN does not match this tape, so the picture is not right. The working copy shows black';if(V(S+'REPLICATION')!='OFF')say='The recorder also sends a REC command to the other recorder';break;
 case 'playff':case 'playrew':if(!need())break;if(recs||adub){say='Press STOP first';break}goal=null;go_('play',c=='playff'?1.07:.9);say=c=='playff'?'Plays 7% faster. PLAY goes back to normal speed':'Plays 10% slower. PLAY goes back to normal speed';break;
 case 'pause':if(!need())break;if(md=='rec')go_('recp');else if(md=='adub')go_('adubp');else if(md=='recp'||md=='adubp');else if(md=='still'){pos=Math.min(cas.tot,pos+1/fps());say='One picture further'}else go_('still');break;
 case 'stop':if(cas)go_('sbon');goal=null;cueRun=0;break;
 case 'ff':case 'rew':{if(!need())break;if(recs||adub){say='Press STOP first';break}const d=c=='ff'?1:-1;if(['play','still','shtl'].includes(md)){spd=d*5;go_('shtl',spd);say='The first search speed is an example'}else{goal=null;cueRun=0;go_(c,100*d)}break}
 case 'rec':if(md=='rec')mark();else if(stopd){recHold=1;setTimeout(()=>{recHold=0;draw()},2500);say='While you hold REC in STOP, you see the value of the time code generator'}else if(md=='play'&&dv()){msg('DV EE INHIBIT');say='You cannot check the input during playback with INPUT SELECT at DV'}else if(md=='play')say='While you hold REC during playback, you see the input picture';else say='Hold REC and press PLAY to record';break;
 case 'recplay':if(md!='rec'&&canRec())startRec();break;case 'recpause':if(md!='recp'&&canRec())go_('recp');break;
 case 'adub':{if(!need())break;if(md!='still'){say='Play the tape and press PAUSE at the right place first';break}const why=cas.save?'(REC TAB)':cas.f=='DVCAM'?'(DVCAM)':!recorded()?'(BLANK)':dv()?'(DV)':pal()?'(NTSC/PAL)':cas.khz=='48K'||V('AUDIO>AUDIO MODE')=='48K'?'(48 K)':'';if(why){msg('A.DUB INHIBIT '+why);say={'(REC TAB)':'The slide of this tape is at SAVE','(DVCAM)':'You cannot add sound to a DVCAM tape','(BLANK)':'There is no recording here','(DV)':'INPUT SELECT is at DV','(NTSC/PAL)':'PB/DV IN is at PAL','(48 K)':cas.khz=='48K'?'This tape has 48K sound':'Set AUDIO MODE to 32K in the AUDIO menu'}[why]}else go_('adubp')}
 }draw()}
function tick(dt){bl=!bl;let ch=nav||preset||cue||busy||msgB||pw&&lcd<4;if(!pw){draw();return}
 if(V(TC+'TCG MODE')=='FREE-RUN'&&V(TC+'TCG SELECT')=='PRESET'&&!preset&&md!='rec')tcg+=dt;
 if(auto>0){auto-=dt;ch=1}if(msgT>0){msgT-=dt;if(msgT<=0){msgB='';ch=1}}
 if(busy>0){busy-=dt*2;if(busy<=0){busy=0;const f=after;after=null;f&&f()}}
 else if(cas&&rate){ch=1;const o=pos;pos+=rate*dt;if(md=='rec'){tcg+=dt;cas.rec=Math.max(pos,cas.rec);if(pos>=cas.tot){pos=cas.tot;go_('sbon')}}
  const rp=V(S+'REPEAT MODE');if(goal&&(rate>0?pos>=goal.to:pos<=goal.to)){pos=goal.to;const e=goal.end;goal=null;cueRun=0;go_(e,e=='play'?1:0)}
  else if(md=='adub'&&pos>=cas.rec)go_('sbon');
  else if(md=='play'&&rp!='OFF'){const nx=cas.idx.find(x=>x>o&&x<=pos);if(rp=='INDEX'&&nx!=null){find='INDEX DETECTED';setTimeout(()=>{find=''},3000);goal={to:cas.idx.filter(x=>x<nx-1).pop()??0,end:'play'};go_('back',-60)}else if(rp=='V. END'&&pos>=cas.rec||pos>=cas.tot){if(rp=='V. END'){find='VIDEO END DETECTED';setTimeout(()=>{find=''},3000)}goal={to:0,end:'play'};go_('back',-60)}}
  if(pos<=0||pos>=cas.tot){pos=Math.max(0,Math.min(cas.tot,pos));goal=null;cueRun=0;if(rate)go_('sbon')}}
 if(ch)draw()}
function go(path){busy=0;if(after){const f=after;after=null;f()}pw=true;say='';off();if(lcd==4)lcd=0;if(cas&&!['sbon','still'].includes(md))go_('sbon');const i=ALL[path],m=MENU.find(q=>q.n==path);if(i)nav={m:i.m,j:i.j,i:i.k};else if(m)nav={m,j:0,i:0};else nav={i:0};draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>act(!pw?'power':nav||cue?'set':'menu'));cl.addEventListener('click',()=>act(nav||cue||preset?'set':'up'));
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',m:'menu',M:'menu',Escape:'menu',' ':md=='play'?'pause':'play'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(()=>draw());
cas=JSON.parse(JSON.stringify(TAPES.dv));md='sbon';draw();setInterval(()=>tick(.4),400);
window.__sim={act,go,ALL,view,panel,tick};
}
