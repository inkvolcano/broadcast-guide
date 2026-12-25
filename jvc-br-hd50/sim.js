/* Working copy of the BR-HD50: menus, tape buttons, counter, time code preset, cue points and messages. Rules from LLT0088-001C, printed pages 10 to 80. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),p2=n=>String(n).padStart(2,'0');
const ALL={};MENU.forEach(m=>m.pg.forEach((l,j)=>l.forEach((i,k)=>{const o=i.o?i.o.split('|'):[];i.opt=o.map(x=>x.replace('*',''));i.def=Math.max(0,o.findIndex(x=>x[0]=='*'));i.v=i.def;i.path=m.n+'>'+i.n;i.m=m;i.j=j;i.k=k;ALL[i.path]=i})));
const V=p=>{const i=ALL[p];return i.opt[i.v]},S='SYSTEM>',D='DISPLAY>';
/* example tapes: tot and rec in seconds, idx = index marks in seconds */
const TAPES={none:null,dv:{n:'DV tape',f:'DV',tot:3780,rec:1500,idx:[0,420,980],khz:'48K'},dv32:{n:'DV tape, 32 kHz sound',f:'DV',tot:3780,rec:900,idx:[0],khz:'32K'},hdv:{n:'HDV tape, 720/30p',f:'HDV',tot:3780,rec:1800,idx:[0,600,1200],khz:'48K'},cam:{n:'DVCAM tape',f:'DVCAM',tot:3780,rec:1200,idx:[0],khz:'48K'},save:{n:'DV tape set to SAVE',f:'DV',tot:3780,rec:1500,idx:[0,420],khz:'48K',save:1},blank:{n:'Blank tape',f:'DV',tot:3780,rec:0,idx:[],khz:'48K',blank:1}};
const SRCH={DV:[-20,-9,-5,-2,-1,-.5,-.33,-.2,-.1,0,.1,.2,.33,.5,1,2,5,9,20],HDV:[-16,-6.5,-4.5,-2.5,-1.5,0,1,2.5,5.5,8.5,18]};
let mdl='U',pw=true,cas=null,busy=0,md='nocas',spd=0,pos=0,ctl0=0,recAt=0,sig='dv',sw={i:1,c:1,n:0,r:1},rate=0,goal=null,find='',lev=[0,0],tcg=0,ubg='00000000',preset=null,hold=0,recHold=0,fmtShow=0,nav=null,ed=null,cues=[null,null,null,null,null],cue=null,clk={d:10,m:6,y:5,H:11,M:20},msgB='',msgT=0,say='',autoT=0,auto=0,bl=true,cueRun=0;
const fps=()=>mdl=='U'?30:25,E=()=>mdl=='E',drop=()=>mdl=='U'&&V('TC/UB/CLOCK>NDF/DF[60]')=='DROP';
const setDef=()=>{for(const k in ALL)ALL[k].v=ALL[k].def;ALL[S+'60/50 SEL'].v=E()?1:0;ALL[D+'DATE STYLE'].v=E()?2:1};setDef();
const msg=t=>{msgB=t;msgT=3},shown=()=>{const v=V(D+'DISPLAY');return v=='ON'||v=='ON1'||v=='AUTO'&&auto>0};
const code=(t,ch=':')=>{const f=fps(),n=Math.max(0,Math.round(t*f));return `${p2(Math.floor(n/f/3600)%24)}:${p2(Math.floor(n/f/60)%60)}:${p2(Math.floor(n/f)%60)}${ch}${p2(n%f)}`};
const moving=()=>['play','shtl','ff','rew','rec','blank','index','cuerun'].includes(md),playing=()=>['play','still','shtl','index'].includes(md),recorded=()=>cas&&pos<cas.rec;
const hdvSig=()=>sw.n==0&&sig=='hdv',digital=()=>sw.n==0;
/* counter: what the COUNTER switch shows. mode text and the value */
function counter(){if(sw.c==0){const t=pos-ctl0;return ['CTL',(t<0?'–':'')+code(Math.abs(t)).slice(1)]}
 const read=cas&&cas.rec&&(playing()||['ff','rew','blank','cuerun','sbon','sboff'].includes(md))&&!recHold&&recorded(),dup=digital()&&sig!='none'&&V('TC/UB/CLOCK>TC DUPLI.')!='OFF'&&!read;
 if(sw.c==2)return [read?'UBR':dup&&sig=='dv'?'DUBG':'UBG',read?'00000000':ubg];return [read?'TCR':dup&&sig=='dv'?'DTCG':'TCG',code(read?pos:tcg,drop()&&!(read&&cas.f=='HDV')?'.':':')]}
const NAME={nocas:'NO CASSETTE',sbon:'STANDBY-ON',sboff:'STANDBY-OFF',play:'PLAY',still:'STILL',ff:'FF',rew:'REW',rec:'REC',recp:'REC PAUSE',blank:'BLANK SRH',index:'FF',cuerun:'FF',eject:'EJECT',load:''};
const modeText=()=>md=='shtl'?`SHTL ${spd<0?'–':'+'}${Math.abs(spd)}`:md=='index'||md=='cuerun'?(rate<0?'REW':'FF'):NAME[md];
function led(){const a=[];const add=(s,dots)=>[...s].forEach(c=>a.push([c,0]));if(!pw)return [];
 if(preset){const s=preset.v;[...s].forEach((c,i)=>a.push([(Math.floor(i/2)==Math.floor(preset.i/2)&&(sw.c==1||i==preset.i))&&!bl?' ':c,sw.c==1&&i%2==1&&i<7]));return a}
 if(cue)null;else if(nav){const t=nav.m,i=curI();if(!t){const m=MENU[nav.i];return m&&bl?[...'  '+m.c+'    '].map(c=>[c,0]):[]}
  if(nav.clk){const c=['0507','0508',''][nav.i];return [...'  '+(bl||ed?c:'').padEnd(6)].map(c=>[c,0])}if(!i)return [...'  '+t.c+'    '].map(c=>[c,0]);
  const it=i.c.slice(2)||'  ',v=i.opt.length?i.v.toString(16).toUpperCase().padStart(2,'0'):'  ';return [...'  '+t.c+(ed||bl?it:'  ')+(ed&&!bl?'  ':v)].map(c=>[c,0])}
 if(fmtShow)return [...fmtShow.padEnd(8)].map(c=>[c,0]);
 if(!playing()&&!moving()&&md!='recp'&&digital()&&sig=='none'&&!recHold)return [...'no 1394 '].map(c=>[c,0]);if((playing()||md=='ff')&&cas&&!recorded())return [...' -------'].map(c=>[c,0]);
 const [k,v]=counter();if(k=='CTL')return [...(v[0]=='–'?'-':' ')+v.replace(/\D/g,'').slice(-7)].map((c,i)=>[c,i%2==1&&i<7]);const q=v.replace(/[.:]/g,'');return [...q].map((c,i)=>[c,sw.c==1&&i%2==1&&i<7])}
const curI=()=>nav&&nav.m&&!nav.clk?nav.m.pg[nav.j][nav.i]:null,rowsN=()=>!nav.m?MENU.length+1:nav.clk?3:nav.m.pg[nav.j].length+(nav.j<nav.m.pg.length-1?2:1);
const dstr=()=>{const d=p2(clk.d),m=p2(clk.m),y=p2(clk.y);return {'YY/MM/DD':[y,m,d],'MM/DD/YY':[m,d,y],'DD/MM/YY':[d,m,y]}[V(D+'DATE STYLE')].join('/')},tstr=s=>V(D+'TIME STYLE')=='24HOUR'?`${p2(clk.H)}:${p2(clk.M)}:${s}`:`${p2(clk.H%12||12)}${(clk.H<12?'.':':')}${p2(clk.M)}${(clk.H<12?'.':':')}${s}`;
const clkRows=()=>{const e=E(),a=e?[p2(clk.d),p2(clk.m),p2(clk.y)]:[p2(clk.m),p2(clk.d),p2(clk.y)],dg=(l,sep,r)=>l.flatMap((q,j)=>[[q,ed&&nav.i==r&&ed.i==j],[j<l.length-1?sep:'',0]]);return [{t:e?'DATE(DD/MM/YY)':'DATE(MM/DD/YY)',v:'',dig:dg(a,'/',0)},{t:'TIME',v:'',dig:dg([p2(clk.H),p2(clk.M)],':',1)},{t:'PAGE BACK'}]};
const formatNow=()=>recorded()&&playing()?cas.f:digital()?(sig=='hdv'?'HDV':'DV'):'DV';
function view(){const s={bl};if(!pw){s.off=1;return s}s.t=(pos%12)/12;s.down=V('VIDEO>DOWN CONV.MODE');
 const pb=playing()&&recorded()&&!bad();s.pic=V('VIDEO>TEST SIGNAL')=='CB'?'bars':pb?(cas.f=='HDV'?'wide':'std'):(['nocas','sbon','sboff','rec','recp'].includes(md)&&(!digital()||sig!='none'))?(hdvSig()?'wide':'std'):'';s.srch=md=='shtl'||md=='index';
 if(cue){s.pic='';s.menu={title:'MULTI CUE UP',vx:6,rows:[...cues.map((c,i)=>({t:'CUE'+(i+1),cur:cue.i==i,v:c||'--:--:--:--',dig:cue.d!=null&&cue.i==i?cue.v.split(':').flatMap((q,j)=>[[q,j==cue.d],[j<3?':':'',0]]):cueRun&&cueRun==i+1&&!bl?[['',0]]:null})),{t:'EXIT',cur:cue.i==5},{t:'“SET”    :ENTRY CUE DATA'},{t:'“RESET”  :CLEAR CUE DATA'},{t:'“CUE UP” :EXECUTE CUE UP'}]};return s}
 if(nav){s.pic='';if(!nav.m)s.menu={title:'MENU',rows:[...MENU.map(m=>(m.sc||m.n)+'..'),'EXIT'].map((t,i)=>({t,cur:i==nav.i}))};else if(nav.clk)s.menu={title:'CLOCK ADJUST',vx:15.4,rows:clkRows().map((r,i)=>({...r,cur:i==nav.i}))};
  else{const l=nav.m.pg[nav.j];s.menu={title:nav.m.n+(nav.m.pg[1]?`[${nav.j+1}/2]`:''),vx:nav.m.vx,rows:[...l.map((i,k)=>({t:i.sc||i.n,v:i.info?'000200':i.opt.length?i.opt[i.v]:null,cur:k==nav.i,ed:!!ed&&k==nav.i})),...(nav.j<nav.m.pg.length-1?[{t:'NEXT PAGE',cur:nav.i==l.length}]:[]),{t:'PAGE BACK',cur:nav.i==rowsN()-1}]}}return s}
 s.txt=[];if(shown()){const cp=V(D+'COUNTER POSI.'),[k,v]=counter(),c=V(D+'TIME CODE')=='ON'?`${k} ${v}`:'',f=formatNow(),kh=pb?cas.khz:digital()&&sig!='none'?'48K':V('AUDIO>AUDIO MODE: DV');
  let av='';if(V(D+'A/V INFO.')=='ON')av=f=='HDV'?(V(S+'60/50 SEL')=='60'?'HDV-HD30P':'HDV-HD25P'):`DV${kh}`+(kh=='32K'?' '+{'CH1/2':'CH–1/2',MIX:'MIX','CH3/4':'CH–3/4'}[V('AUDIO>A.OUTPUT: DV')]:'');
  const rem=cas&&V(D+'TAPE REMAIN')=='ON'?p2(Math.ceil((cas.tot-pos)/60))+'min':'',td=V(D+'TIME/DATE'),d1=td.includes('DATE')?dstr():'',d2=td=='TIME'||td=='DATE+TM'?tstr('00'):'',mode=V(D+'VTR MODE')=='ON'&&!(md=='eject'&&!bl)?modeText():'';
  s.txt.push([mode,cp=='LOWER-L'?'r1':'r1']);if(cp=='LOWER-L'){s.txt.push([c,'l2'],[td=='DATE+TM'?'':'','l1'],[d1||d2,'r2']);if(d1&&d2)s.txt.push([d2,'l1'])}else{s.txt.push([d1,'l1'],[d2,'l2']);if(cp=='LOWER-R')s.txt.push([c,'r2'])}
  if(cp=='UPPER-R'){s.txt.push([c,'ur'],[av,'ul'],[rem,'r2'])}else if(cp=='UPPER-L'){s.txt.push([c,'ul'],[av,'r2'])}else s.txt.push([av,'ul']);if(cp=='CENTER')s.txt.push([c,'c']);if(rem&&cp!='UPPER-R'){s.txt.push([rem,'ur']);if(!cas||cas.f!='DVCAM')s.sp=rem}
  s.txt=s.txt.filter(q=>q[0]);if(md=='blank')s.a='BLANK SEARCH';if(md=='index')s.a='INDEX'+(goal.n>0?'+':'–')+Math.abs(goal.n);if(find)s.a=find;if(msgB)s.b=msgB}
 return s}
/* tape that this machine cannot play with these settings */
function bad(){if(!cas)return '';const f=V(S+'PB TAPE FORMAT');if(cas.f=='HDV'&&V(S+'60/50 SEL')=='50')return 'PB INHIBIT[60/50]';return f!='AUTO'&&f!=cas.f?'noise':''}
function panel(){const pl=playing()&&recorded(),hd=pl?cas.f=='HDV':hdvSig(),L=[0,0];for(const c of [0,1])L[c]=!pw?0:pl||md=='rec'||md=='recp'||md=='sbon'||md=='sboff'||md=='nocas'?(digital()&&sig=='none'&&!pl?0:Math.max(0,Math.min(5,3+(digital()||pl?0:Math.round(lev[c]/2))))):0;if(md=='shtl'&&cas&&(cas.f=='HDV'||V('AUDIO>A.OUT AT SRH: DV')=='OFF')||md=='still')L[0]=L[1]=0;
 return {pw,bl,cas:md=='load'||md=='eject'?2:cas?1:0,ctr:led(),lev:L,sw:{...sw},lamp:{hdv:hd,cam:pl&&cas.f=='DVCAM',f60:V(S+'60/50 SEL')=='60',f50:V(S+'60/50 SEL')=='50',inh:!!(cas&&cas.save)},led:{rec:md=='rec',play:md=='play'||md=='rec',pause:md=='still'||md=='recp',stop:md=='sbon'||md=='sboff',ff:md=='ff'||(md=='shtl'||md=='index'||md=='cuerun')&&rate>0||md=='blank',rew:md=='rew'||(md=='shtl'||md=='index'||md=='cuerun')&&rate<0}}}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=l=>[...new Set(l)].map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const ABOUT={nocas:['No tape in the slot','Pick an example tape below the picture.',37],sbon:['Stopped, drum turning','The recorder starts quickly from here. After a while it stops the drum to protect the tape.',11],sboff:['Stopped, drum standing still','This protects the tape and the drum. Press STOP to let the drum turn again.',11],play:['Playing','PAUSE gives a still picture. FF and REW search with picture.',51],still:['Still picture','With a DV tape, PAUSE goes one picture further. PLAY continues.',52],shtl:['Searching with picture','SEARCH + goes faster and SEARCH – slower, when the menu item for these buttons is at VAR/RECV.',53],ff:['Fast forward','Press STOP to stop.',51],rew:['Rewinding','Press STOP to stop.',51],rec:['Recording','REC during a recording puts an index mark on the tape. PAUSE pauses.',46],recp:['Recording pause','PLAY goes on with the recording.',46],blank:['Looking for the end of the recording','It stops at the last recorded picture.',54],index:['Looking for an index mark','Press SEARCH again to go one mark further.',54],cuerun:['Going to the cue point','The point on the monitor blinks during the search.',57],eject:['Ejecting','This takes about 6 seconds.',10],load:['Loading the tape','This takes about 6 seconds.',37]};
function tip(){let h;if(!pw)h=`<b>Off</b><p>The lamp next to OPERATE is red. Press OPERATE, or put in a tape.</p><p>${pg([35])}</p>`;
 else if(preset)h=`<b>Set the ${sw.c==1?'time code':'user bits'}</b><p>▲ ▼ change the blinking digits and ◀ ▶ move. RESET makes everything 0, SET stores and HOLD leaves without a change.</p><p>${pg([59])}</p>`;
 else if(cue)h=`<b>MULTI CUE UP</b><p>▲ ▼ pick a point. SET stores the present tape position, RESET clears the point and ▶ lets you change the digits. CUE UP goes to the point.</p><p>${pg([56,57])}</p>`;
 else if(nav){const i=nav.clk?ALL['TC/UB/CLOCK>CLOCK ADJUST']:curI();if(i)h=`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${i.o?`<p>Choices: ${esc(optText(i.o))}</p>`:''}${i.x?`<p>${esc(i.x)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(pagesOf(i))}</p>`;else if(!nav.m){const m=MENU[nav.i];h=m?`<b>${esc(m.sc||m.n)}</b><p>${esc(m.what)}</p><p>${pg([m.p,64])}</p>`:`<b>EXIT</b><p>Closes the menu.</p><p>${pg([67])}</p>`}else h=`<b>${nav.i<rowsN()-1?'NEXT PAGE':'PAGE BACK'}</b><p>${nav.i<rowsN()-1?'Opens the second screen of this menu.':'Goes back one screen.'}</p><p>${pg([65])}</p>`}
 else{const a=ABOUT[md];h=`<b>${a[0]}</b><p>${a[1]}</p><p>${pg([a[2],23])}</p>`}
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
const SW=[['Tape','tape',Object.keys(TAPES).map(k=>[k,k=='none'?'No tape (EJECT)':TAPES[k].n]),()=>Object.keys(TAPES).find(k=>cas?TAPES[k]&&TAPES[k].n==cas.n:k=='none')],['Signal on IEEE1394','sig',[['none','None'],['dv','DV'],['hdv','HDV 720/30p']],()=>sig],['INPUT SELECT','n',[[0,'HDV/DV'],[1,'LINE'],[2,'Y/C']],()=>sw.n],['IEEE1394 switch','i',[[0,'HDV'],[1,'DV']],()=>sw.i],['COUNTER','c',[[0,'CTL'],[1,'TC'],[2,'UB']],()=>sw.c],['REMOTE/LOCAL','r',[[0,'REMOTE'],[1,'LOCAL']],()=>sw.r],['Model','mdl',[['U','BR-HD50U (NTSC)'],['E','BR-HD50E (PAL)']],()=>mdl]];
$('sws').innerHTML=SW.map(([t,k,l])=>`<div class="sw"><span>${t}</span><div style="max-width:${k=='tape'?420:330}px">${l.map(([v,n])=>`<button data-a="${k}:${v}">${n}</button>`).join('')}</div></div>`).join('');
let raf=0,V0;function draw(){V0=view();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,640,480,V0)});tip();const L=led();$('ctr').textContent=pw?L.map(([c,d],i)=>c+(d?'.':'')+(i%2==1&&i<7?' ':'')).join('')||' ':' ';
 for(const [,k,l,f] of SW){const v=String(f());l.forEach(([q])=>document.querySelector(`[data-a="${k}:${q}"]`).setAttribute('aria-pressed',String(q)==v))}
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{on:pw,dk:JSON.parse(JSON.stringify(panel()))}}},'*')}
const go_=(m,r=0)=>{if(md!=m||rate!=r)auto=4;md=m;rate=r};
const restart=()=>{nav=ed=null;say='The recorder starts again';if(cas)go_('sbon');else go_('nocas')};
function canRec(){if(!cas){say='Put in a tape first';return}if(cas.save){msg('REC INHIBIT');say='The slide of this tape is at SAVE';return}
 if(digital()){if(sig=='none'){msg('NO HDV/DV SIGNAL');say='There is no signal on the IEEE1394 connector';return}if((sig=='hdv')!=(sw.i==0)){say='The IEEE1394 switch does not match the signal, so recording is not possible';return}if(sig=='hdv'&&V(S+'60/50 SEL')=='50'){msg('60/30 INHIBIT');say='The HDV signal is 60 Hz. Set 60/50 SEL to 60';return}}return true}
const mark=q=>{if(!cas.idx.some(x=>Math.abs(x-pos)<60)){cas.idx.push(Math.round(pos));cas.idx.sort((a,b)=>a-b);if(!q)say='Index mark recorded';find='INDEX MARK';setTimeout(()=>{find='';draw()},3000)}else if(!q)say='The marks must be at least 1 minute apart'};
const startRec=()=>{if(V('TC/UB/CLOCK>TCG SELECT')=='REGEN'&&!(digital()&&V('TC/UB/CLOCK>TC DUPLI.')!='OFF'))tcg=recorded()||pos==cas.rec?pos:tcg;cas.blank=0;{const f=hdvSig()?'HDV':'DV';if(cas.f!=f)cas.rec=pos;cas.f=f}if(!digital())cas.khz=V('AUDIO>AUDIO MODE: DV');recAt=pos;go_('rec',1);if(V(S+'INDEX WRITE')=='ON')mark(1)};
const locked=c=>{if(V(S+'OPERATION LOCK')=='ON'&&!/^(menu|power|up|down|left|right|set|tape|sig|mdl)$/.test(c)){msg('OPERATION LOCK');say='OPERATION LOCK is ON. Switch it off in the SYSTEM menu';return 1}
 if(sw.r==0&&/^(play|pause|rew|ff|stop|rec|recplay|recpause|power)$/.test(c)){const f=V('REMOTE>LOCAL FUNCTION');if(f!='ALL KEYS'&&!(c=='stop'&&f=='STP+EJT')){say=`The switch is at REMOTE and LOCAL FUNCTION is at ${f}, so this button does nothing`;return 1}}};
const tapeSpd=()=>SRCH[cas.f=='HDV'?'HDV':'DV'];
function search(d){const l=tapeSpd();if(md=='shtl'){let i=l.indexOf(spd);i=Math.max(0,Math.min(l.length-1,i+d));if(cas.f=='HDV'&&l[i]==0)i+=d;spd=l[i]}if(spd==0){go_('still');spd=0;return}if(spd==1){go_('play',1);return}go_('shtl',spd)}
function index(d){if(!cas)return;const n=md=='index'?Math.max(-99,Math.min(99,goal.n+d)):d,q=cas.idx,a=q.filter(x=>x>pos+1),b=q.filter(x=>x<pos-1).reverse(),to=n>0?a[n-1]:b[-n-1];if(n==0){go_('play',1);return}goal={n,to:to??(n>0?cas.rec:0),end:'play'};go_('index',n>0?60:-60);say='The search speed is an example'}
function edClk(d){const r=nav.i;if(r==0){const k=(E()?['d','m','y']:['m','d','y'])[ed.i],mx={d:31,m:12,y:99}[k],mn=k=='y'?0:1;clk[k]=(clk[k]-mn+d+(mx-mn+1))%(mx-mn+1)+mn}else if(ed.i==0)clk.H=(clk.H+d+24)%24;else clk.M=(clk.M+d+60)%60}
function menuKey(c){const n=rowsN(),i=curI();
 if(ed){if(nav.clk){if(c=='up'||c=='down')edClk(c=='up'?1:-1);else if(c=='right'||c=='left')ed.i=(ed.i+(c=='right'?1:-1)+(nav.i?2:3))%(nav.i?2:3);else if(c=='set')ed=null;return}
  if(c=='up'||c=='down')i.v=(i.v+(c=='up'?-1:1)+i.opt.length)%i.opt.length;else if(c=='left'){i.v=ed.old;ed=null}else if(c=='set'||c=='right'){const o=ed.old;ed=null;if(i.n=='60/50 SEL'&&i.v!=o)restart();if(i.n=='FACTORY SETTING'&&i.v==1){setDef();restart();say='All menu settings are back to the factory settings, and the recorder starts again'}}return}
 if(c=='up')do{nav.i=(nav.i-1+n)%n}while(curI()?.info);else if(c=='down')do{nav.i=(nav.i+1)%n}while(curI()?.info);
 else if(c=='left')backM();else if(c=='set'||c=='right'){if(!nav.m){if(nav.i==MENU.length)nav=null;else nav={m:MENU[nav.i],j:0,i:0};return}if(nav.i==n-1){backM();return}if(nav.clk){ed={i:0};return}if(!i){nav={m:nav.m,j:nav.j+1,i:0};return}
  if(i.clock){nav={...nav,clk:1,i:0};return}if(/BR-HD50U/.test(i.w||'')&&i.w.startsWith('Only')&&E()||/BR-HD50E/.test(i.w||'')&&i.w.startsWith('Only')&&!E()){say=i.w.split(',')[0].replace(/\.$/,'')+'. Change the model below to try it';return}ed={old:i.v}}}
const backM=()=>{if(nav.clk){nav={m:nav.m,j:1,i:1};return}if(!nav.m){nav=null;return}if(nav.j)nav={m:nav.m,j:0,i:nav.m.pg[0].length};else nav={i:MENU.indexOf(nav.m)}};
function preKey(c){const s=preset;const step=sw.c==1?2:1;if(c=='left'||c=='right'){s.i=(s.i+(c=='right'?step:-step)+8)%8}else if(c=='up'||c=='down'){const d=c=='up'?1:-1,a=[...s.v];if(step==1){a[s.i]=((parseInt(a[s.i],16)+d+16)%16).toString(16).toUpperCase()}else{const k=s.i-s.i%2,mx=[24,60,60,fps()][k/2],v=(+a[k]*10+ +a[k+1]+d+mx)%mx;a[k]=p2(v)[0];a[k+1]=p2(v)[1]}s.v=a.join('')}
 else if(c=='reset')s.v='00000000';else if(c=='hold')preset=null;else if(c=='set'){if(sw.c==1){const n=[0,2,4,6].map(k=>+s.v.slice(k,k+2));tcg=n[0]*3600+n[1]*60+n[2]+n[3]/fps()}else ubg=s.v=='FFFFFFFF'?'FFFFFFFE':s.v;preset=null;say='Stored in the time code generator'}}
function cueKey(c){const q=cue;if(q.d!=null){const a=q.v.split(':');if(c=='up'||c=='down'){const mx=[24,60,60,fps()][q.d];a[q.d]=p2((+a[q.d]+(c=='up'?1:-1)+mx)%mx);q.v=a.join(':')}else if(c=='right')q.d=(q.d+1)%4;else if(c=='left')q.d=null;else if(c=='set'){cues[q.i]=q.v;q.d=null}return}
 if(c=='up')q.i=(q.i+5)%6;else if(c=='down')q.i=(q.i+1)%6;else if(q.i==5&&(c=='set'))cue=null;else if(c=='set')cues[q.i]=cas?code(pos):'00:00:00:00';else if(c=='reset'&&q.i<5)cues[q.i]=null;else if(c=='right'&&q.i<5){q.v=cues[q.i]||'00:00:00:00';q.d=0}
 else if(c=='cue'){const v=cues[q.i];if(!v||!cas){say=cas?'This point is empty':'Put in a tape first';return}const n=v.split(':').map(Number),to=n[0]*3600+n[1]*60+n[2]+n[3]/fps();if(to>cas.rec){say='This time code is not on the example tape';return}goal={to,end:'still'};cueRun=q.i+1;go_('cuerun',to<pos?-60:60)}}
function act(a){say='';msgB='';fmtShow=0;let [c,v,w]=String(a).split(':');
 if(c=='tape'){nav=ed=preset=cue=null;cueRun=0;if(v=='none'){if(cas){const was=pw;cas&&(md='eject');pw=true;busy=6;after=()=>{cas=null;md='nocas';if(!was)pw=false}}}else{pw=true;cas=JSON.parse(JSON.stringify(TAPES[v]));pos=ctl0=0;md='load';busy=6;after=()=>go_('sbon')}rate=0;draw();return}
 if(c=='eject'){act('tape:none');return}if(c=='mdl'){mdl=v;setDef();nav=ed=preset=null;say='This is the '+(v=='U'?'BR-HD50U':'BR-HD50E')+' with its factory settings';draw();return}if(c=='sig'){sig=v;if(md=='rec'||md=='recp')go_('sbon');draw();return}
 if('incr'.includes(c)&&c.length==1){if(c!='r'&&V(S+'OPERATION LOCK')=='ON'){msg('OPERATION LOCK');draw();return}if(c=='n'&&md=='rec'){say='This switch does nothing during a recording';draw();return}const o=sw[c];sw[c]=v==null?(sw[c]+1)%(c=='n'||c=='c'?3:2):+v;if(c=='c'){preset=null;if(cue&&sw.c!=1)cue=null}if(c=='i'&&o!=sw.i&&sig!='none')say='Reconnect the IEEE1394 cable or switch the recorder off and on after you change this switch';draw();return}
 if(busy){say='Wait until the tape is in or out';draw();return}
 if(c=='setv'){draw();return}
 if(locked(c)){draw();return}
 if(c=='power'){pw=!pw;nav=ed=preset=cue=null;if(md!='nocas')md='sbon';rate=0;auto=4;draw();return}if(!pw){say='The recorder is off';draw();return}
 const key=/^(up|down|left|right|set|reset|hold)$/.test(c);
 if(c=='menu'){if(nav||cue||preset){nav=ed=cue=preset=null;cueRun=0}else if(['nocas','sbon','sboff','still'].includes(md))nav={i:0};else say='The menu opens only in STOP, in STILL or without a tape';draw();return}
 if(nav&&key){menuKey(c);draw();return}if(preset&&key){preKey(c);draw();return}if(cue&&(key||c=='cue')){cueKey(c);draw();return}
 if(nav||preset){say=nav?'Close the menu with MENU first':'Finish with SET or HOLD first';draw();return}
 const stopd=['nocas','sbon','sboff'].includes(md),need=()=>cas?true:(say='Put in a tape first',false);
 switch(c){
 case 'lev':{const d=+w,b=V('AUDIO>A.REC VR.MD.: DV')=='BOTH';if(V(S+'◀,▶ KEY FUNC.')!='VAR/RECV'){say='Set the key function to VAR/RECV in the SYSTEM menu first';break}if(digital()){say='The level of the IEEE1394 connector cannot be set. Choose LINE or Y/C';break}if(!stopd&&md!='rec'&&md!='recp'){say='This works in stop and during a recording';break}for(const i of b?[0,1]:[+v])lev[i]=Math.max(-6,Math.min(4,lev[i]+d));say=b?'Both channels change together':'Only channel '+(+v+1)+' changes';break}
 case 'unity':if(V(S+'◀,▶ KEY FUNC.')=='VAR/RECV'){lev=[0,0];say='The recording level is back at its normal value'}else say='Set the key function to VAR/RECV in the SYSTEM menu first';break;
 case 'up':if(playing()&&cas){const o=V('VIDEO>OUT FORMAT['+(E()?50:60)+']');fmtShow=(o=='NATIVE'?(cas.f=='HDV'?'720P':E()?'576i':'480i'):o.replace('I','i')).replace('i','i');say='The counter shows the output format. How it writes it is our example'}else say='DISP shows the output format during playback';break;
 case 'down':if(!need())break;if(stopd&&cas){if(!cas.rec){say='This tape has no recording';break}goal={to:cas.rec,end:'still'};go_('blank',pos>cas.rec?-60:60)}else say='Blank search starts from STOP';break;
 case 'left':case 'right':{const d=c=='right'?1:-1;if(V(S+'◀,▶ KEY FUNC.')=='INDEX'){if(md=='rec'||md=='recp')say='Index search does not work during a recording';else if(need())index(d)}else if(md=='shtl')search(d);else say='During FF or REW playback this changes the search speed';break}
 case 'set':say='SET confirms a choice in the menu and other setting screens';break;
 case 'reset':ctl0=pos;say='The CTL counter is back at zero';break;
 case 'hold':if(!stopd)say='This works in STOP';else if(sw.c==0)say='Set the COUNTER switch to TC or UB first';else if(V('TC/UB/CLOCK>TCG SELECT')!='PRESET')say='Set TCG SELECT to PRESET in the TC/UB/CLOCK menu first';else preset={i:0,v:sw.c==1?code(tcg).replace(/:/g,''):ubg};break;
 case 'cue':if(sw.c!=1)say='Set the COUNTER switch to TC first';else if(['nocas','sbon','sboff','still','play'].includes(md))cue={i:0,d:null};break;
 case 'play':if(!need())break;if(md=='recp'){startRec();break}if(md=='rec')break;{const b=bad();if(b&&b!='noise'&&recorded()){msg(b);say='This HDV tape is 60 Hz. Set 60/50 SEL to 60';break}if(b=='noise'&&recorded())say='PB TAPE FORMAT does not match this tape, so the picture has noise';go_('play',1);if(cue)cue=null}break;
 case 'pause':if(!need())break;if(md=='rec'){go_('recp');break}if(md=='recp')break;if(md=='still'){if(cas.f!='HDV'){pos=Math.min(cas.tot,pos+1/fps());say='One picture further'}else say='An HDV tape does not go picture by picture';break}go_('still');break;
 case 'stop':if(!cas)break;if(md=='sboff')go_('sbon');else go_('sbon');goal=null;cueRun=0;break;
 case 'ff':case 'rew':{if(!need())break;if(md=='rec'||md=='recp'){say='Press STOP first';break}const d=c=='ff'?1:-1;if(playing()&&md!='index'){spd=cas.f=='HDV'?d*(d>0?5.5:4.5):d*5;go_('shtl',spd);say='The first search speed is an example'}else{go_(c,100*d)}break}
 case 'rec':if(md=='rec')mark();else if(stopd){recHold=1;setTimeout(()=>{recHold=0;draw()},2500);say='While you hold REC in STOP, you see the value of the time code generator'}else say='Hold REC and press PLAY to record';break;
 case 'recplay':if(md!='rec'&&canRec())startRec();break;case 'recpause':if(canRec()){if(md!='recp')go_('recp')}break;
 }draw()}
let after=null;function tick(dt){bl=!bl;let ch=nav||preset||cue||busy||msgB;if(!pw){draw();return}
 if(auto>0){auto-=dt;ch=1}if(msgT>0){msgT-=dt;if(msgT<=0){msgB='';ch=1}}
 if(busy>0){busy-=dt*2;if(busy<=0){busy=0;const f=after;after=null;f&&f()}}
 else if(cas&&rate&&moving()){ch=1;const o=pos;pos+=rate*dt;if(md=='rec'){tcg+=dt;cas.rec=Math.max(pos,cas.rec);if(pos>=cas.tot){pos=cas.tot;go_('sbon')}}
  const rp=V(S+'REPEAT MODE');if(goal&&(rate>0?pos>=goal.to:pos<=goal.to)){pos=goal.to;const e=goal.end;goal=null;cueRun=0;go_(e,e=='play'?1:0)}
  else if(md=='play'&&rp!='OFF'){const nx=cas.idx.find(x=>x>o&&x<=pos);if(rp=='INDEX'&&nx!=null){find='INDEX DETECTED';setTimeout(()=>{find=''},3000);goal={to:cas.idx.filter(x=>x<nx-1).pop()??0,end:'play'};go_('cuerun',-60)}else if(rp=='V.END'&&pos>=cas.rec||pos>=cas.tot){if(rp=='V.END'){find='VIDEO END DETECTED';setTimeout(()=>{find=''},3000)}goal={to:0,end:'play'};go_('cuerun',-60)}}
  if(pos<=0||pos>=cas.tot){pos=Math.max(0,Math.min(cas.tot,pos));goal=null;cueRun=0;go_('sbon')}}
 if(ch)draw()}
function go(path){busy=0;if(after){const f=after;after=null;f()}pw=true;say='';ed=preset=cue=null;if(cas&&!['sbon','sboff','still'].includes(md))go_('sbon');const i=ALL[path],m=MENU.find(q=>q.n==path);if(i)nav={m:i.m,j:i.j,i:i.k};else if(m)nav={m,j:0,i:0};draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>act(!pw?'power':nav||cue?'set':'menu'));
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',m:'menu',M:'menu',Escape:'menu',' ':md=='play'?'pause':'play'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(()=>draw());
cas=JSON.parse(JSON.stringify(TAPES.dv));md='sbon';draw();setInterval(()=>tick(.4),400);
window.__sim={act,go,ALL,view,panel,tick};
}
