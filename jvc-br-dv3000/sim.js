/* Working copy of the BR-DV3000: menus, tape buttons, remote control, time code and messages. Rules from LLT0024-001F, printed pages 10 to 64. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),p2=n=>String(n).padStart(2,'0');
const ALL={};MENU.forEach(m=>m.pg.forEach((l,j)=>l.forEach((i,k)=>{const o=i.o?i.o.split('|'):[];i.opt=o.map(x=>x.replace('*',''));i.def=Math.max(0,o.findIndex(x=>x[0]=='*'));i.v=i.def;i.path=m.n+'>'+i.n;i.m=m;i.j=j;i.k=k;ALL[i.path]=i})));
const V=p=>{const i=ALL[p];return i.opt[i.v]},S='SYSTEM>',D='DISPLAY>',A='AUDIO/VIDEO>',TC='TIME CODE>',SUB=MENU.filter(m=>!m.top),CLK=ALL['MENU>CLOCK ADJUST'],FAC=ALL['MENU>FACTORY SETTING'],DRUM=ALL['MENU>DRUM HOUR METER'];
const TOP=[...SUB.map(m=>({t:(m.sc||m.n)+'..',m})),{t:'CLOCK ADJUST..',i:CLK},{t:'FACTORY SETTING',i:FAC},{t:'DRUM HOUR METER',i:DRUM},{t:'EXIT'}];
/* example tapes: tot and rec in seconds, idx = index marks in seconds */
const TAPES={none:null,dv:{n:'DV tape, 48K sound',f:'DV',tot:3600,rec:1500,idx:[0,420,980],khz:'48K'},dv32:{n:'DV tape, 32K sound',f:'DV',tot:3600,rec:900,idx:[0,300],khz:'32K'},pal:{n:'PAL tape',f:'DV',tot:3600,rec:900,idx:[0],khz:'48K',pal:1},cam:{n:'DVCAM tape',f:'DVCAM',tot:3600,rec:1200,idx:[0],khz:'48K'},save:{n:'DV tape set to SAVE',f:'DV',tot:3600,rec:1500,idx:[0,420],khz:'48K',save:1},blank:{n:'Blank tape',f:'DV',tot:3600,rec:0,idx:[],khz:'48K'}};
const SP=[-20,-9,-5,-2,-1,-.5,-.33,-.1,0,.1,.33,.5,1,2,5,9,20];
let pw=true,cas=null,busy=0,after=null,md='nocas',spd=0,pos=0,rate=0,goal=null,find='',sw={r:2,n:1,s:0},sig=0,tcg=0,pre=false,hold=0,nav=null,ed=null,clk={d:10,m:10,y:2,H:12,M:0},msgB='',msgT=0,say='',auto=0,bl=true,mute=false,inh=0;
const palNow=()=>cas&&playing()&&recorded()?!!cas.pal:!!sw.s,fps=()=>palNow()?25:30,drop=()=>!palNow()&&V(TC+'NDF/DF (NTSC)')=='DROP';
const msg=t=>{msgB=t;msgT=3},shown=()=>{const v=V(D+'DISPLAY');return v=='ON'||v=='AUTO'&&auto>0};
const code=(t,ch=':')=>{const f=fps(),n=Math.max(0,Math.round(t*f));return `${p2(Math.floor(n/f/3600)%24)}:${p2(Math.floor(n/f/60)%60)}:${p2(Math.floor(n/f)%60)}${ch}${p2(n%f)}`};
const playing=()=>['play','still','shtl','index','adub','adubp'].includes(md),recorded=()=>cas&&pos<cas.rec,dv=()=>sw.n==0;
const NAME={nocas:'NO CASSETTE',sbon:'STANDBY-ON',play:'PLAY',still:'STILL',ff:'FF',rew:'REW',rec:'REC',recp:'REC PAUSE',blank:'BLANK SRH',index:'FF',back:'REW',adub:'A.DUB',adubp:'A.DUB PAUSE',eject:'EJECT',load:''};
const modeText=()=>md=='shtl'?`SHTL ${spd<0?'–':'+'}${Math.abs(spd)}`:md=='index'?(rate<0?'REW':'FF'):NAME[md];
const dstr=()=>{const d=p2(clk.d),m=p2(clk.m),y=p2(clk.y);return {'YY/MM/DD':[y,m,d],'MM/DD/YY':[m,d,y],'DD/MM/YY':[d,m,y]}[V(D+'DATE STYLE')].join('/')},tstr=()=>`${p2(V(D+'TIME STYLE')=='24HOUR'?clk.H:clk.H%12||12)}:${p2(clk.M)}:00`;
const dg=(l,sep,on)=>l.flatMap((q,j)=>[[q,on&&ed.i==j],[j<l.length-1?sep:'',0]]);
const rowsN=()=>!nav.m?(nav.clk?3:TOP.length):nav.m.pg[nav.j].length+(nav.j<nav.m.pg.length-1?2:1),curI=()=>!nav||nav.clk?null:nav.m?nav.m.pg[nav.j][nav.i]:TOP[nav.i].i;
function menuView(){if(nav.clk){const l=[{t:'DATE(MM/DD/YY)',v:'',dig:dg([p2(clk.m),p2(clk.d),p2(clk.y)],'/',ed&&nav.i==0)},{t:'TIME',v:'',dig:dg([p2(clk.H),p2(clk.M)],':',ed&&nav.i==1)},{t:'PAGE BACK'}];return {title:'CLOCK ADJUST',vx:15.4,rows:l.map((r,i)=>({...r,cur:i==nav.i}))}}
 if(!nav.m)return {title:'MENU',vx:16,rows:TOP.map((r,i)=>({t:r.t,v:r.i==FAC?V('MENU>FACTORY SETTING'):r.i==DRUM?'000200H':null,cur:i==nav.i,ed:!!ed&&i==nav.i}))};
 const l=nav.m.pg[nav.j],sc=nav.m.n;return {title:sc+(nav.m.pg[1]?`[${nav.j+1}/2]`:''),vx:nav.m.vx,rows:[...l.map((i,k)=>i.tc?{t:i.n,v:'',dig:dg((ed&&nav.i==k?ed.v:code(tcg).split(':')),':',ed&&nav.i==k),cur:k==nav.i}:({t:i.sc||i.n,v:i.opt[i.v],cur:k==nav.i,ed:!!ed&&k==nav.i})),...(nav.j<nav.m.pg.length-1?[{t:'NEXT PAGE',cur:nav.i==l.length}]:[]),{t:'PAGE BACK',cur:nav.i==rowsN()-1}]}}
function view(){const s={bl};if(!pw){s.off=1;return s}s.t=(pos%12)/12;const pb=playing()&&recorded();
 s.pic=V(D+'BARS')=='ON'&&!dv()&&['nocas','sbon','recp'].includes(md)?'bars':pb||(['nocas','sbon','rec','recp'].includes(md)&&(!dv()||sig))?'std':'';s.srch=md=='shtl'||md=='index';
 if(nav){s.pic='';s.menu=menuView();return s}
 s.txt=[];if(shown()){const read=cas&&cas.rec&&recorded()&&!hold&&md!='rec'&&md!='recp',dup=dv()&&sig&&V(TC+'TC DUPLICATE')!='OFF',c=V(D+'TIME CODE')=='ON'?`${read?'TCR':dup?'DTCG':'TCG'} ${code(read?pos:tcg,drop()?'.':':')}`:'',cp=V(D+'COUNTER POSI.');
  const kh=pb||md=='adub'?cas.khz:dv()?'48K':V(A+'AUDIO MODE'),av=V(D+'AUDIO INFO.')=='ON'?(kh=='32K'?'32K '+(pb?{'CH1/2':'CH–1/2',MIX:'MIX','CH3/4':'CH–3/4'}[V(A+'AUDIO OUT SEL')]:'CH–1/2'):kh):'';
  const rem=V(D+'TAPE REMAIN')=='ON'?(cas?String(Math.ceil((cas.tot-pos)/60)).padStart(3,'0')+'min':''):'',td=V(D+'TIME/DATE'),d1=td.includes('DATE')?dstr():'',d2=td=='TIME'||td=='DATE+TM'?tstr():'',mode=V(D+'VTR MODE')=='ON'?modeText():'';
  s.txt.push([mode,'r1']);if(cp=='LOWER-L')s.txt.push([c,'l2'],[d2||d1,'r2'],[d1&&d2?d1:'','l1']);else{s.txt.push([d1,'l1'],[d2,'l2']);if(cp=='LOWER-R')s.txt.push([c,'r2']);if(cp=='CENTER')s.txt.push([c,'c'])}
  s.txt.push(cp=='UPPER-L'?[c,'ul']:[av,'ul']);if(cp=='UPPER-L')s.txt.push([av,'r2']);if(cp=='UPPER-R')s.txt.push([c,'ur'],[rem,'r2']);else{s.txt.push([rem,'ur']);if(rem&&!(cas&&cas.f=='DVCAM'))s.sp=rem}
  s.txt=s.txt.filter(q=>q[0])}if(V(D+'DISPLAY')!='OFF'){if(md=='blank')s.a='BLANK SEARCH';if(md=='index'&&goal)s.a='INDEX '+(goal.n>0?'+':'–')+Math.abs(goal.n);if(find)s.a=find;if(msgB)s.b=msgB}
 return s}
function panel(){const pl=playing()&&recorded(),L=!pw||md=='still'||md=='shtl'&&V(A+'A.OUT AT SEARCH')=='OFF'||mute&&pl?0:pl||(['rec','recp','sbon','nocas'].includes(md)&&(!dv()||sig))?2:0;
 return {pw,bl,cas:md=='load'||md=='eject'?2:cas?1:0,lev:[L,L],sw:{...sw},lamp:pw?{cam:pl&&cas.f=='DVCAM',ntsc:!palNow(),pal:palNow(),inh:inh>0}:{},led:{rec:md=='rec',adub:md=='adub'||md=='adubp',play:md=='play'||md=='rec'||md=='adub',pause:md=='still'||md=='recp'||md=='adubp',ff:md=='ff'||md=='blank'||(md=='shtl'||md=='index')&&rate>0,rew:md=='rew'||md=='back'||(md=='shtl'||md=='index')&&rate<0}}}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=l=>[...new Set(l)].map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const ABOUT={nocas:['No tape in the slot','Pick an example tape below the picture. Without a tape, hold EJECT for 2 seconds to open the menu.',[11,30]],sbon:['Stopped','Press PLAY to play. MENU on the remote control opens the menu.',12],play:['Playing','PAUSE gives a still picture. FF and REW search with picture.',44],still:['Still picture','PAUSE goes one picture further. PAUSE with A.DUB gets ready to add sound.',45],shtl:['Searching with picture','Each press of FF or REW goes to the next speed: 20, 5 or 9 times.',46],ff:['Fast forward','Press STOP to stop.',44],rew:['Rewinding','Press STOP to stop.',44],back:['Rewinding','The tape goes back and plays again.',48],rec:['Recording','REC during a recording puts an index mark on the tape. PAUSE pauses.',38],recp:['Recording pause','PLAY goes on with the recording.',38],blank:['Looking for the end of the recording','It stops where the recording ends.',47],index:['Looking for an index mark','Press the INDEX button again to go one mark further.',47],adubp:['Ready to add sound','Press PLAY to start. The new sound goes on channels 3 and 4.',39],adub:['Adding sound','Sound from MIC or AUDIO IN goes on channels 3 and 4. STOP ends it.',39],eject:['Ejecting','This takes about 6 seconds.',30],load:['Loading the tape','This takes about 6 seconds.',30]};
function tip(){let h;if(!pw)h=`<b>Off</b><p>The OPERATE lamp is red. Press OPERATE, or put in a tape.</p><p>${pg([27])}</p>`;
 else if(nav){const i=nav.clk?CLK:curI(),r=!nav.m&&!nav.clk?TOP[nav.i]:null;if(i)h=`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${i.o?`<p>Choices: ${esc(optText(i.o))}</p>`:''}${i.x?`<p>${esc(i.x)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(pagesOf(i))}</p>`;else if(r)h=r.m?`<b>${esc(r.m.sc||r.m.n)}</b><p>${esc(r.m.what)}</p><p>${pg([r.m.p,54])}</p>`:`<b>EXIT</b><p>Closes the menu.</p><p>${pg([56])}</p>`;else h=`<b>${nav.i<rowsN()-1?'NEXT PAGE':'PAGE BACK'}</b><p>${nav.i<rowsN()-1?'Opens the second screen of this menu.':'Goes back one screen.'}</p><p>${pg([55])}</p>`}
 else{const a=ABOUT[md];h=`<b>${a[0]}</b><p>${a[1]}</p><p>${pg([a[2]].flat())}</p>`}
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
const SW=[['Tape','tape',Object.keys(TAPES).map(k=>[k,k=='none'?'No tape':TAPES[k].n]),()=>Object.keys(TAPES).find(k=>cas?TAPES[k]&&TAPES[k].n==cas.n:k=='none')],['REMOTE SEL.','sr',[[0,'9PIN'],[1,'SERIAL'],[2,'WIRELESS']],()=>sw.r],['INPUT SEL.','sn',[[0,'DV'],[1,'LINE'],[2,'Y/C']],()=>sw.n],['Signal on DV IN/OUT','sig',[[0,'None'],[1,'DV']],()=>sig],['NTSC/PAL on the rear','ss',[[0,'NTSC'],[1,'PAL']],()=>sw.s]];
$('sws').innerHTML=SW.map(([t,k,l])=>`<div class="sw"><span>${t}</span><div style="max-width:${k=='tape'?460:330}px">${l.map(([v,n])=>`<button data-a="${k}:${v}">${n}</button>`).join('')}</div></div>`).join('');
let raf=0,V0;function draw(){V0=view();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,640,480,V0)});tip();for(const [,k,l,f] of SW){const v=String(f());l.forEach(([q])=>document.querySelector(`[data-a="${k}:${q}"]`).setAttribute('aria-pressed',String(q)==v))}
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{on:pw,dk:JSON.parse(JSON.stringify(panel()))}}},'*')}
const go_=(m,r=0)=>{if(md!=m||rate!=r)auto=4;md=m;rate=r};
function canRec(){if(!cas){say='Put in a tape first';return}if(cas.save){msg('REC INHIBIT');inh=5;say='The slide of this tape is at SAVE';return}if(dv()&&!sig){msg('NO DV SIGNAL');inh=5;say='There is no signal on DV IN/OUT';return}return true}
const mark=q=>{if(!cas.idx.some(x=>Math.abs(x-pos)<60)){cas.idx.push(Math.round(pos));cas.idx.sort((a,b)=>a-b);if(!q)say='Index mark recorded';find='INDEX MARK';setTimeout(()=>{find='';draw()},3000)}else if(!q)say='Leave at least 1 minute between two marks'};
const startRec=()=>{const p=md=='recp';if(!pre&&!p)tcg=cas.rec>=pos&&cas.rec?pos:0;pre=false;cas.f='DV';cas.pal=sw.s;if(pos==0||pos>=cas.rec)cas.khz=dv()?'48K':V(A+'AUDIO MODE');go_('rec',1);if(V(S+'INDEX WRITE')=='ON'&&!p)mark(1)};
const setS=(k,v)=>{const i=ALL[k];i.v=i.opt.indexOf(v)};
function locked(c){if(V(S+'OPERATION LOCK')=='ON'&&!(c=='power'&&!pw)&&!nav&&c!='ejhold'){msg('OPERATION LOCK');say='OPERATION LOCK is ON. Hold EJECT without a tape, or press MENU on the remote control, to switch it off in the SYSTEM menu';return 1}
 if(sw.r<2&&V('REMOTE>REMOTE')=='ON'){const f=V('REMOTE>LOCAL FUNCTION');if(f!='ALL KEYS'&&!(c.startsWith('ej')&&f!='NO KEY')&&!(c=='stop'&&f=='STP+EJT')){say=`REMOTE SEL. is not at WIRELESS and LOCAL FUNCTION is at ${f}, so this button does nothing`;return 1}}}
function speed(v){spd=v;if(v==0)go_('still');else if(v==1)go_('play',1);else go_('shtl',v)}
function search(d){let i=SP.indexOf(md=='shtl'?spd:md=='still'?0:1);speed(SP[Math.max(0,Math.min(SP.length-1,i+d))])}
function index(d){const n=md=='index'&&goal?goal.n+d:d;if(n==0){go_('play',1);goal=null;return}const a=cas.idx.filter(x=>x>pos+1),b=cas.idx.filter(x=>x<pos-1).reverse();goal={n,to:(n>0?a[n-1]:b[-n-1])??(n>0?cas.tot:0),end:'play'};go_('index',n>0?60:-60);say='The search speed is an example'}
function menuKey(c){const i=curI(),n=rowsN();
 if(ed){const L=nav.clk?(nav.i?2:3):i&&i.tc?4:0,d=c=='up'?1:-1;if(L){if(c=='left'||c=='right')ed.i=(ed.i+(c=='right'?1:-1)+L)%L;else if(c=='set'){if(!nav.clk){const q=ed.v.map(Number);tcg=q[0]*3600+q[1]*60+q[2]+q[3]/fps();pre=true;say='The next recording starts with this time code'}ed=null}
   else if(nav.clk){const [k,lo,hi]=(nav.i?[['H',0,23],['M',0,59]]:[['m',1,12],['d',1,31],['y',0,99]])[ed.i];clk[k]=(clk[k]-lo+d+hi-lo+1)%(hi-lo+1)+lo}else{const mx=[24,60,60,fps()][ed.i];ed.v[ed.i]=p2((+ed.v[ed.i]+d+mx)%mx)}return}
  if(c=='up'||c=='down')i.v=(i.v+(c=='up'?-1:1)+i.opt.length)%i.opt.length;else if(c=='left'){i.v=ed.old;ed=null}else if(c=='set'||c=='right'){ed=null;if(i==FAC&&i.v){for(const k in ALL)ALL[k].v=ALL[k].def;say='All menu settings are back to the factory settings'}if(i.n=='CLEAR'&&i.v){i.v=0;tcg=0;pre=true;say='The time code is back at zero'}if(i.n=='BARS'&&i.v&&dv())say='The bars do not work with DV input'}return}
 if(c=='up'||c=='down')do{nav.i=(nav.i+(c=='up'?n-1:1))%n}while(curI()?.info);
 else if(c=='left')back();else if(c=='set'||c=='right'){if(nav.clk){if(nav.i==2)back();else ed={i:0};return}if(!nav.m){const r=TOP[nav.i];if(r.m)nav={m:r.m,j:0,i:0};else if(r.i==CLK)nav={clk:1,i:0};else if(r.i==FAC)ed={old:0};else nav=null;return}
  if(nav.i==n-1){back();return}if(!i){nav={m:nav.m,j:nav.j+1,i:0};return}ed=i.tc?{i:0,v:code(tcg).split(':')}:{old:i.v}}}
const back=()=>{if(nav.clk){nav={i:TOP.findIndex(r=>r.i==CLK)};return}if(!nav.m){return}if(nav.j)nav={m:nav.m,j:0,i:nav.m.pg[0].length};else nav={i:SUB.indexOf(nav.m)}};
const FRONT={play:'up',stop:'down',rew:'left',ff:'right',pause:'set'};
function act(a){say='';msgB='';let [c,v]=String(a).split(':');
 if(c=='tape'){nav=ed=null;goal=null;if(v=='none'){if(cas){const was=pw;md='eject';pw=true;busy=6;after=()=>{cas=null;md='nocas';pw=was}}}else{pw=true;cas=JSON.parse(JSON.stringify(TAPES[v]));pos=0;md='load';busy=6;after=()=>go_('sbon')}rate=0;draw();return}
 if(c=='sig'){sig=+v;if(dv()&&['rec','recp'].includes(md))go_('sbon');draw();return}
 if('sr sn ss'.includes(c)&&c.length==2){const k=c[1],nx=v==null?(sw[k]+1)%(k=='s'?2:3):+v;if(k!='s'&&V(S+'OPERATION LOCK')=='ON')msg('OPERATION LOCK');else if(k=='n'&&md=='rec')say='This switch does nothing during a recording';else{sw[k]=nx;if(k=='s')say='Switch the recorder off before you use this switch. If it is on, it goes off and on by itself'}draw();return}
 if(busy){say='Wait until the tape is in or out';draw();return}
 let rem=c=='r';if(rem){c=v;if(sw.r!=2){say='The remote control works only with REMOTE SEL. at WIRELESS';draw();return}}else if(locked(c)){draw();return}
 if(c=='power'){pw=!pw;nav=ed=null;mute=false;if(cas)md='sbon';rate=0;auto=4;draw();return}
 if(c=='eject'){if(nav){nav=ed=null}else if(cas){act('tape:none');return}else say='There is no tape. Hold EJECT for 2 seconds to open the menu';draw();return}
 if(!pw){say='The recorder is off';draw();return}
 if(c=='ejhold'){if(nav)nav=ed=null;else if(cas){say='The menu opens this way only without a tape';act('tape:none');return}else nav={i:0};draw();return}
 if(c=='menu'){if(nav)nav=ed=null;else if(['nocas','sbon'].includes(md))nav={i:0};else say='MENU works in STOP';draw();return}
 if(nav){const k=rem?c:FRONT[c];if(['up','down','left','right','set'].includes(k))menuKey(k);else say='Close the menu first';draw();return}
 const need=()=>cas?true:(say='Put in a tape first',false),cyc=(k,l,t)=>{const n=l[(l.indexOf(V(k))+1)%l.length];setS(k,n);msg(t(n))};
 switch(c){
 case 'disp':cyc(D+'DISPLAY',['ON','AUTO','OFF'],n=>'DISPLAY '+n);auto=4;say='DISPLAY is now '+V(D+'DISPLAY');break;
 case 'bars':if(dv())say='The bars do not work with DV input';else if(!['nocas','sbon','recp'].includes(md))say='BARS works in STOP and in recording pause';else setS(D+'BARS',V(D+'BARS')=='ON'?'OFF':'ON');break;
 case 'still':if(md!='still')say='STILL MODE works in a still picture';else cyc(S+'STL/F.ADV MODE',['FIELD','1st','2nd','FRAME'],n=>({FIELD:'FIELD STEP','1st':'1ST FIELD STILL','2nd':'2ND FIELD STILL',FRAME:'FRAME STILL'})[n]);break;
 case 'mute':mute=!mute;msg('AUDIO MUTING '+(mute?'ON':'OFF'));break;
 case 'osel':cyc(A+'AUDIO OUT SEL',['CH1/2','CH3/4','MIX'],n=>'AUDIO OUT '+n.replace('CH','CH–'));break;
 case 'olev':cyc(A+'AUDIO OUT LEVEL',['NORM','ATT'],n=>'AUDIO OUT LEVEL '+n);break;
 case 'blank':if(!need())break;if(md!='sbon'){say='BLANK works in STOP';break}goal={to:cas.rec,end:pos>=cas.rec?'still':'sbon'};go_('blank',pos>cas.rec?-60:60);break;
 case 'ip':case 'im':if(!need())break;if(['rec','recp','adub','adubp'].includes(md)){say='Press STOP first';break}index(c=='ip'?1:-1);break;
 case 'up':case 'down':if(['play','still','shtl'].includes(md))search(c=='up'?1:-1);else say='SEARCH works during playback and in a still picture';break;
 case 'left':case 'right':if(['play','shtl'].includes(md)){const d=c=='right'?1:-1;if(md=='play')d<0&&speed(-1);else if(Math.sign(spd)!=d)speed(-spd)}else say='This button changes the direction during playback';break;
 case 'set':say='SET works in the menu';break;
 case 'fadv':case 'frev':if(md!='still'){say='Press PAUSE first';break}pos=Math.max(0,Math.min(cas.tot,pos+(c=='fadv'?1:-1)/fps()));break;
 case 'play':if(!need())break;if(md=='recp'){startRec();break}if(md=='adubp'){go_('adub',1);break}if(md=='rec'||md=='adub')break;goal=null;go_('play',1);break;
 case 'pause':if(!need())break;if(md=='rec')go_('recp');else if(md=='adub')go_('adubp');else if(md=='recp'||md=='adubp');else if(md=='still'){if(!rem){pos=Math.min(cas.tot,pos+1/fps());say='One picture further'}}else go_('still');break;
 case 'stop':if(cas)go_('sbon');goal=null;break;
 case 'ff':case 'rew':{if(!need())break;if(['rec','recp','adub','adubp'].includes(md)){say='Press STOP first';break}const d=c=='ff'?1:-1;if(['play','still','shtl'].includes(md)){const mx=cas.f=='DVCAM'?15:20,o=[mx,5,9],k=md=='shtl'&&Math.sign(spd)==d?o.indexOf(Math.abs(spd)):-1;spd=d*o[(k+1)%3];go_('shtl',spd)}else{goal=null;go_(c,100*d)}break}
 case 'rec':if(md=='rec')mark();else if(['nocas','sbon'].includes(md)){hold=1;setTimeout(()=>{hold=0;draw()},2500);say='While you hold REC in STOP, you see the value of the time code generator'}else say='Hold REC and press PLAY to record';break;
 case 'recplay':if(md!='rec'&&canRec())startRec();break;case 'recpause':if(md!='recp'&&canRec())go_('recp');break;
 case 'adub':{if(!need())break;if(md!='still'){say='Play the tape and press PAUSE at the right place first';break}const why=cas.save?'(REC TAB)':cas.f=='DVCAM'?'(DVCAM)':!recorded()?'(BLANK)':dv()?'(DV)':cas.khz=='48K'||V(A+'AUDIO MODE')=='48K'?'(48K)':'';if(why){msg('A.DUB INHIBIT '+why);say={'(REC TAB)':'The slide of this tape is at SAVE','(DVCAM)':'You cannot add sound to a DVCAM tape','(BLANK)':'There is no recording here','(DV)':'INPUT SEL. is at DV','(48K)':cas.khz=='48K'?'This tape has 48K sound':'Set AUDIO MODE to 32K in the AUDIO/VIDEO menu'}[why]}else go_('adubp');break}
 }draw()}
function tick(dt){bl=!bl;let ch=nav||busy||msgB||inh>0;if(!pw){draw();return}
 if(auto>0){auto-=dt;ch=1}if(inh>0)inh-=dt;if(msgT>0){msgT-=dt;if(msgT<=0){msgB='';ch=1}}
 if(busy>0){busy-=dt*2;if(busy<=0){busy=0;const f=after;after=null;f&&f()}}
 else if(cas&&rate){ch=1;const o=pos;pos+=rate*dt;if(md=='rec'){tcg+=dt;cas.rec=Math.max(pos,cas.rec);if(pos>=cas.tot){pos=cas.tot;go_('sbon')}}
  const rp=V(S+'REPEAT MODE');if(goal&&(rate>0?pos>=goal.to:pos<=goal.to)){pos=goal.to;const e=goal.end;goal=null;go_(e,e=='play'?1:0)}
  else if(md=='adub'&&pos>=cas.rec)go_('sbon');
  else if(md=='play'&&rp!='OFF'){const nx=cas.idx.find(x=>x>o&&x<=pos);if(rp=='INDEX'&&nx!=null){find='INDEX DETECTED';setTimeout(()=>{find=''},3000);goal={to:cas.idx.filter(x=>x<nx-1).pop()??0,end:'play'};go_('back',-60)}else if(rp=='VIDEO END'&&pos>=cas.rec||pos>=cas.tot){if(rp=='VIDEO END'){find='VIDEO END DETECTED';setTimeout(()=>{find=''},3000)}goal={to:0,end:'play'};go_('back',-60)}}
  if(pos<=0||pos>=cas.tot){pos=Math.max(0,Math.min(cas.tot,pos));goal=null;if(rate)go_('sbon')}}
 if(ch)draw()}
function go(path){busy=0;if(after){const f=after;after=null;f()}pw=true;say='';ed=null;goal=null;if(cas&&md!='sbon')go_('sbon');const i=ALL[path],m=SUB.find(q=>q.n==path);if(i)nav=i.m.top?{i:TOP.findIndex(r=>r.i==i)}:{m:i.m,j:i.j,i:i.k};else if(m)nav={m,j:0,i:0};else nav={i:0};draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>act(!pw?'power':nav?'r:set':'r:menu'));
cv.addEventListener('keydown',e=>{const a={ArrowUp:'r:up',ArrowDown:'r:down',ArrowLeft:'r:left',ArrowRight:'r:right',Enter:'r:set',m:'r:menu',M:'r:menu',Escape:'r:menu',' ':md=='play'?'pause':'play'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(()=>draw());
cas=JSON.parse(JSON.stringify(TAPES.dv));md='sbon';draw();setInterval(()=>tick(.4),400);
window.__sim={act,go,ALL,view,panel,tick};
}
