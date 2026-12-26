/* Working copy of a JVC SR-HD disc recorder: settings menu, inputs, recording, playback, titles, formatting and dubbing. Rules from the instructions (page numbers in CFG, menus.js). */
{
if(/m=1350/.test(location.hash))MENU.pop();
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),cl=$('l'),gl=cl.getContext('2d'),p2=n=>String(n).padStart(2,'0'),PG=CFG.pg;
const ALL={},reg=(i,m,pre,k,par)=>{const o=i.o?i.o.split('|'):[];i.opt=o.map(x=>x.replace('*',''));i.def=o.findIndex(x=>x[0]=='*');i.v=Math.max(0,i.def);i.path=pre+i.n;i.m=m;i.k=k;i.par=par;ALL[i.path]=i;(i.sub||[]).forEach((j,q)=>reg(j,m,i.path+'>',q,i))};MENU.forEach(m=>m.items.forEach((i,k)=>reg(i,m,m.n+'>',k)));
const V=p=>{const i=ALL[p];return i?i.opt[i.v]:''},key=n=>Object.values(ALL).find(i=>i.n==n),val=n=>{const i=key(n);return i?i.opt[i.v]:''};
const INP=CFG.inputs,MODES=CFG.modes||['XP','SP','LP','EP','DR1','DR2','DR3','DR4','AF','AN','AL','AE'];
/* titles: the first names are the examples in the manual's own pictures */
const TT=['ABC','Sports!!','Cooking...','KIDS WORLD','News AAA','Report','FLOWER LESSON 1','Animal'].map((n,i)=>({n,len:300+i*140,pic:i,m:'SP',res:0}));
const DISCS={none:null,bdn:{n:'New BD-RE',bd:1,rw:1,fmt:'',t:[]},dvn:{n:'New DVD-RW',bd:0,rw:1,fmt:'',t:[]},bdt:{n:'BD-RE with two titles',bd:1,rw:1,fmt:'BDAV',t:[{n:'Wedding',len:900,pic:4,m:'AF',res:0},{n:'Travel',len:600,pic:0,m:'AF',res:0}]},film:{n:'Finalized DVD-R',bd:0,rw:0,fmt:'DVD-VIDEO',fin:1,t:[{n:'Piano concert',len:1500,pic:3,m:'SP',res:0}]}},CP=x=>JSON.parse(JSON.stringify(x));
let on=true,med='HDD',inp=0,sig=1,disc=CP(DISCS.bdt),dk='bdt',run='stop',cur=null,rate=0,mode=CFG.modes?'AF':'SP',rt=0,ti={HDD:TT,BD:null,SD:[]},ui=null,say='',msg='',msgT=0,osd=0,t0=0,dm=0,lock=0,tlock=0,ip=[...['192.168.100.100','255.255.255.0','192.168.100.254']],clk={y:CFG.y0||2015,m:1,d:1,H:0,M:0},hello=0,rem=367,dev='',imp=0;
const list=()=>med=='BD'?(disc?disc.t:[]):ti[med],busyRec=()=>run=='rec'||run=='recp',flash=(t,s=3)=>{msg=t;msgT=s};
const Y0=CFG.y0||2015,MON='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' '),h12=()=>val('TIME DISPLAY CHOICE')=='12H',tm=()=>h12()?`${clk.H<12?'AM':'PM'}${clk.H%12||12}:${p2(clk.M)}`:`${p2(clk.H)}:${p2(clk.M)}`;
const hms=t=>[Math.floor(t/3600),p2(Math.floor(t/60)%60),p2(Math.floor(t)%60)];
/* ---- views ---- */
const show=i=>i.ip!=null?(val('IP ADDRESS SETTING')=='MANUAL'?ip[i.k-1]:'—.—.—.—'):i.val!=null?i.val:i.opt.length&&!i.act?i.arrow?null:i.opt[i.v].replace(/ to .*/,''):null;
const dep=i=>{if(!i.dep)return 1;const [p,v]=i.dep.split('=');return V(p)==v},rows=()=>ui.sub?ui.sub.sub:MENU[ui.tab].items;
const HEAD={1:'SELECT IMPORT/DUBBING',method:'SELECT THE METHOD OF IMPORT',mode:'SET THE RECORDING MODE',det:'SELECT THE DUBBING DETAILS',list:'CREATE TITLE LIST FOR DUBBING',opt:'SELECT THE DUBBING DETAILS'};
const ROUTES=[[964,599,'usb','USB',1,'HDD'],[964,619.5,'sd','SD',1,'HDD'],[964,640,'disc','DISC',1,'HDD'],[964,661,'dv','HDV/DV',1,'HDD'],[1091,599,'disc','DISC',-1,'VIDEO'],[1091,619.5,'sd','DISC/SD',-1,'PICTURE'],[1091,661,'disc','DISC',1,'DISC']];
function view(){const s={t:(t0%14)/14};if(!on){s.off=1;return s}const pb=run!='stop'&&!busyRec()&&cur;
 s.pic=pb?cur.pic:sig?2+inp:val('BLUE BACK')=='OFF'?null:'blue';
 if(osd>0&&!ui){s.osd=pb?[`T${list().indexOf(cur)+1}-C1   ${hms(cur.pos||0).join(':')}`,{play:'▶',play13:'▶ 1.3x',still:'❚❚',ff:`▶▶ ${Math.abs(rate)}x`,rew:`◀◀ ${Math.abs(rate)}x`,slow:`${rate<0?'◀':'▶'} 1/${Math.round(1/Math.abs(rate))}`}[run]]:[INP[inp],med+(busyRec()?run=='rec'?'  ● REC':'  ●❚❚':''),mode]}
 if(!pb&&sig&&CFG.sdi!==0){const tc=val('TIME CODE INPUT SETTING'),d=/SDI|HDMI/.test(INP[inp]);if(d&&(tc=='TIME CODE'&&INP[inp]=='SDI'||tc=='DATE & TIME'))s.over={t:tc=='TIME CODE'?`TC00:10:${p2(Math.floor(t0)%60)}:00`:`${clk.y}.${MON[clk.m-1]}.${p2(clk.d)} ${p2(clk.H)}:${p2(clk.M)}:${p2(Math.floor(t0)%60)}`,pos:val('TIME CODE DISPLAY POSITION')};else if(d&&val('OVERLAY TYPE SETTING')=='CHARACTER')s.over={t:'EXAMPLE TEXT',pos:val('OVERLAY DISP. POSITION SET'),big:val('OVERLAY SIZE SETTING')=='BIG'}}
 const u=ui;if(!u)return s;
 if(u.k=='set'){const m=MENU[u.tab];s.m={k:'set',tabs:MENU.map(q=>q.ic),tab:u.tab,name:m.n,wide:m.wide,lv:u.lv,sub:u.sub&&u.sub.n,rows:rows().map((i,k)=>({t:i.sc||i.n,v:show(i),more:!!i.sub||i.arrow,dim:!dep(i)||i.n=='PASSWORD INITIALIZATION'||i.n=='MAC ADDRESS',cur:u.lv>0&&k==u.i})),pop:u.pop&&u.pop.l,pi:u.pop&&u.pop.i,pass:u.pass};if(u.clk)s.m.clk={i:u.clk.i,ed:u.clk.ed,rows:[['YEAR',String(clk.y)],['MONTH/DAY',`${MON[clk.m-1]}/${p2(clk.d)}`],['TIME',tm()]]}}
 else if(u.k=='dub'){const q={...u};q.head=HEAD[u.step==1?1:u.scr];q.items=ROUTES;q.meth=['FULL IMPORT','SEL. TITLE(VIDEO)','SEL. TITLE(PICTURE)'];if(u.scr=='list')q.list=[...u.l.map(x=>x.n),'+'];q.rows=u.scr=='mode'?[['RECORDING MODE',u.md]]:u.scr=='det'?[['RECORDING FORMAT',u.fm],['RECORDING MODE',u.md]]:u.scr=='opt'?[['FINALIZE',u.o[0]],['FIRST PLAY',u.o[1]],['REPEAT',u.o[2]],['RENAME DISC','']]:[];q.pop=u.pop&&u.pop.l;q.pi=u.pop&&u.pop.i;q.last=u.last;s.m=q}
 else if(u.k=='nav'){const l=list();s.m={k:'nav',list:u.list,med:med=='BD'?'DISC':med,rem:`${mode} : ${rem} min`,t:l.slice(0,8).map(x=>x.n),pics:l.map(x=>x.pic),mark:l.map(x=>x.mk),i:u.i,opt:u.opt&&u.opt.l,oi:u.opt&&u.opt.i,ot:u.opt&&u.opt.t,dim:u.opt?u.opt.dim:[]}}
 else if(u.k=='inp')s.m={k:'inp',l:INP,i:u.i,cur:INP[inp],head:'INPUT SELECT'};
 else s.m={...u};return s}
function vfd(){const s={dim:1};if(!on){s.dim=val('DIMMER (POWER OFF)')=='ON'||CFG.standby!==0&&val('QUICK STARTUP')=='ON'?1:0;s.t=hello>0?'HELLO':tm();if(hello>0)s.dim=1;return s}
 const d=val('DIMMER (POWER ON)');s.dim={BRIGHT:1,DIMMED1:.75,DIMMED2:.5,DIMMED3:.3,OFF:0}[d]??1;s.rem=med!='SD';s.disc=!!disc;s.hdmi=1;s.dub=!!imp||ui&&ui.run!=null;
 if(msg)s.t=msg;else if(ui&&ui.k!='inp')s.t='ONSCREEN';else if(run!='stop'&&cur&&!busyRec()){const h=hms(cur.pos||0);s.t=`T${list().indexOf(cur)+1}-C1`.padEnd(7)+h.join('');s.c1=s.c2=1}else s.t=CFG.vfdIn[inp];return s}
function panel(){const r=run=='rec'||run=='recp',sm=val('SIMULTANEOUS RECORDING')=='ON',dub=imp?1:ui&&ui.run!=null?(ui.dir>0?1:2):0;return {on,lcd:vfd(),led:{hdd:on&&med=='HDD',r1:on&&(r&&(med=='HDD'||sm)||dub==1),bd:on&&(CFG.sdLamp?med=='BD':med!='HDD'),sd:on&&med=='SD',r2:on&&(r&&(med!='HDD'||sm)||dub==2),dm:on&&dm}}}
/* ---- tips ---- */
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=l=>[...new Set([l].flat())].map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const OT={BACK:['Closes this list.',PG.opt],PLAY:['Plays the title.',PG.opt],DELETE:['Deletes the title after a question.',[PG.opt[1],PG.del]],DUB:['Opens the dubbing screens for this title.',[PG.opt[1],PG.dub]],'DO NOT GROUP':['Takes the title out of its group.',PG.opt],'MODE CHANGE':['Changes the recording mode of the title.',PG.opt],EDIT:['Opens chapter edit, playlist edit, delete scene and divide.',PG.opt],'EDIT INFO':['Opens the screen for the name, the small picture, the date and the protection.',PG.opt],OTHERS:['Shows other screens and details.',PG.opt]};
const MT=[['FORMAT (BD/DVD)','Makes a disc ready for recording. Everything on it is erased.',PG.media],['FINALIZE','Makes the disc ready for other players. After that you cannot record on it or edit it.',PG.finalize],['RENAME DISC','Changes the name of the disc.',PG.media],['FORMAT (SD CARD)','Erases the whole card, protected titles too.',[PG.media,PG.media+2]],['BD-VIDEO DATA ERASE','Erases Blu-ray film data from the card.',PG.media],['FORMAT (HDD)','Erases the hard disk.',PG.media]];
function tip(){let h;const u=ui;const A=(t,x,p)=>h=`<b>${esc(t)}</b><p>${esc(x)}</p><p>${pg(p)}</p>`;
 if(!on)A('Off','Press STANDBY/ON to switch the recorder on.',PG.power);
 else if(imp)A('Import with one button','The recorder copies everything to the hard disk. ON SCREEN shows or hides the information about the import. The manual does not picture that information.',PG.otd);
 else if(!u){const S={stop:['Stopped','You see the selected input. SET UP opens the settings and NAVIGATION shows the titles.',PG.rec],rec:['Recording',`The recorder records ${INP[inp]} on the ${med=='HDD'?'hard disk':'disc'}. ${CFG.noPause?'':'PAUSE pauses and '}STOP ends the recording.`,CFG.noPause?PG.rec:[PG.rec,PG.pause]],recp:['Recording paused','Press PAUSE or REC on the front to go on. The recorder makes a new chapter there.',PG.pause],play:['Playing','FWD once plays at 1.3 times the speed. After that it searches at 5, 10, 30 and 60 times.',PG.play],play13:['Playing at 1.3 times the speed','You still hear the sound. FWD again starts a search.',PG.play],still:['Still picture','FWD or REV goes one picture further or back. MARK adds a chapter here.',PG.play],ff:['Searching forward','Press FWD again to go faster and PLAY to go on normally.',PG.play],rew:['Searching backward','Press REV again to go faster and PLAY to go on normally.',PG.play],slow:['Slow motion','Press FWD or REV again to change the speed.',PG.play]}[run];A(...S)}
 else if(u.k=='set'){const m=MENU[u.tab];if(u.lv==0)A(m.n,m.what+' ◀ ▶ choose a tab and ▼ or OK goes into it.',[m.p,PG.setup]);else if(u.clk)A('CLOCK SET',ALL[Object.keys(ALL).find(k=>/>CLOCK SET$/.test(k))].x||'',PG.clock);else if(u.pass)A('PASSWORD','Type four digits with the number buttons and press OK. Press OK without digits to go on without a password.',PG.sec||93);else{const i=rows()[u.i];h=`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${i.o&&!i.act?`<p>Choices: ${esc(optText(i.o))}</p>`:''}${i.x?`<p>${esc(i.x)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(pagesOf(i))}</p>`}}
 else if(u.k=='media')A(...MT[u.i]);
 else if(u.k=='cfm')A(u.tt||'CONFIRM',u.tx||'◀ ▶ choose an answer and OK confirms it. RETURN goes back without a change.',u.p||PG.media);
 else if(u.k=='inp')A('INPUT SELECT','Choose the input with ▲ ▼ or by pressing INPUT SELECT again. OK confirms it.',PG.input);
 else if(u.k=='nav'){if(u.opt){const n=u.opt.l[u.opt.i],q=OT[n]||['',PG.opt];A(n,q[0]+(u.opt.dim.includes(n)?' It is grey here, so you cannot choose it.':''),q[1])}else{const x=list()[u.i];if(x)A(x.n,`${x.m} recording. OK plays it and OPTION opens a list of actions. MARK ticks more than one title. RED switches between small pictures and a list.`,[PG.nav,PG.nav+1]);else A('No titles','There is nothing on this medium. HDD and BD/SD switch to the other one.',PG.nav)}}
 else if(u.k=='dub'){if(u.run!=null)A('Dubbing','A progress bar shows how far it is. The working copy does this much faster than the recorder.',PG.dub+2);else if(u.step==1){const r=['Copies videos or photos from a USB device to the hard disk.','Copies from an SD card to the hard disk.','Copies titles from a disc to the hard disk.','Copies a tape through the HDV/DV IN connector to the hard disk.','Copies titles from the hard disk to a disc.','Copies photos from the hard disk to a disc or an SD card.','Copies a whole disc to another disc, through the hard disk.'];A(u.i<7?ROUTES[u.i][3]+(ROUTES[u.i][4]>0?' → ':' ← ')+ROUTES[u.i][5]:['CANCEL','NEXT'][u.i-7],u.i<7?r[u.i]+' OK puts a check mark next to it.':u.i==7?'Closes this screen.':'Goes to the next screen.',[PG.dub,PG.imp])}
  else if(u.scr=='method')A('Method of import','FULL IMPORT copies everything. The other two let you pick videos or photos.',PG.imp);else if(u.scr=='mode'||u.scr=='det')A(u.scr=='det'&&u.i==0?'RECORDING FORMAT':'RECORDING MODE',u.scr=='det'&&u.i==0?'The format of the disc.':'HIGH-SPEED DUBBING is the fastest and keeps the quality. The other modes make a new recording at that quality.',[u.scr=='mode'?PG.imp:PG.dub+1,PG.dubchart,PG.modes]);else if(u.scr=='list')A('Title list','Choose ADD TITLE LIST FOR DUBBING to add titles. NEXT works when there is at least one title.',PG.dub+1);
  else A(['SELECT FROM DEFAULT BACKGROUND','SELECT FROM STILL PICTURES','FINALIZE','FIRST PLAY','REPEAT','RENAME DISC'][u.i]||'START',['Uses a standard picture behind the disc menu.','Uses a photo from the hard disk behind the disc menu, at most 5120 x 3840.','Finalizes the disc after the dubbing.','What happens when you put the finalized disc in another player.','Whether the disc starts again after the last title.','Lets you type a name for the disc.'][u.i]||'START begins the dubbing. BACK goes one screen back.',PG.dub+2)}
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
/* ---- switches under the picture ---- */
const SW=[['Disc in the tray','disc',Object.keys(DISCS).map(k=>[k,DISCS[k]?DISCS[k].n:'No disc']),()=>dk],['Signal on the selected input','sig',[[1,'Yes'],[0,'No']],()=>sig],...(CFG.otd?[['Connected for import','dev',[['','Nothing'],['USB','USB'],['SD','SD card'],['HDV/DV','Tape camcorder']],()=>dev]]:[])];
$('sws').innerHTML=SW.map(([t,k,l])=>`<div class="sw"><span>${t}</span><div>${l.map(([v,n])=>`<button data-a="${k}:${v}">${n}</button>`).join('')}</div></div>`).join('');
let raf=0,V0,L0;function draw(){V0=view();L0=vfd();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,975,654,V0);drawVfd(gl,850,205,L0)});tip();for(const [,k,l,f] of SW)l.forEach(([q])=>document.querySelector(`[data-a="${k}:${q}"]`).setAttribute('aria-pressed',q==f()));
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{on,dk:CP(panel())}}},'*')}
/* ---- actions ---- */
const see=()=>{osd=val('ON SCREEN GUIDE')=='OFF'?0:5},stopAll=()=>{if(cur&&!busyRec()&&run!='stop')cur.res=cur.pos;run='stop';rate=0;cur=null};
const cfm=(t,b,f,x={})=>{ui={k:'cfm',t,b,i:0,f,back:x.back,...x}},okMsg=(t,p,tx)=>cfm(t,['OK'],()=>{ui=null},{plain:1,p,tx:tx||'Press OK to go back to the normal picture.'});
function play(x){cur=x;cur.pos=cur.res||0;if(cur.pos)say='It goes on from the place where you stopped';run='play';rate=1;ui=null;see()}
function setKey(c){const u=ui,l=rows(),n=l.length,i=l[u.i],ud=c=='up'?-1:c=='down'?1:0;
 if(u.pass){if(/^\d$/.test(c)){if(u.pass.length<4)u.pass+=c}else if(c=='ok'){if(u.pass&&u.pass.length<4)say='Type four digits, or none';else{if(u.pass)say='The working copy does not keep the password';u.pass=null;u.lv=2}}else if(c=='return'){u.pass=null;u.sub=null;u.lv=1;u.i=u.from}return}
 if(u.clk){const k=u.clk;if(k.ed){if(ud){const d=-ud;if(k.i==0)clk.y=Y0+(clk.y-Y0+d+2038-Y0)%(2038-Y0);else if(k.i==1){if(k.p)clk.d=(clk.d-1+d+31)%31+1;else clk.m=(clk.m-1+d+12)%12+1}else if(k.p)clk.M=(clk.M+d+60)%60;else clk.H=(clk.H+d+24)%24}else if(c=='left')k.p=0;else if(c=='right'){if(k.i)k.p=1}else if(c=='ok'||c=='return')k.ed=0;return}
  if(ud)k.i=(k.i+ud+4)%4;else if(c=='ok'){if(k.i==3){u.clk=null;say='The clock is set'}else{k.ed=1;k.p=0;if(k.i)say='◀ ▶ go to the other half'}}else if(c=='return')u.clk=null;return}
 if(u.pop){const q=u.pop;if(ud)q.i=(q.i+ud+q.l.length)%q.l.length;else if(c=='ok'){u.pop=null;const v=q.l[q.i];
   if(i.act=='def'){if(v=='YES'){for(const k in ALL)if(!/RATINGS/.test(k))ALL[k].v=Math.max(0,ALL[k].def);say='All settings are back to the factory settings'}}else{i.v=q.i;if(i.n=='REMOTE CONTROL CODE'&&q.i!=2){say='Now change the remote control too: hold OPTION, press '+(q.i+1)+' and press OK'}if(i.n=='IP ADDRESS SETTING')say='Choose CONFIRM to use the change'}}else if(c=='return'||c=='left')u.pop=null;return}
 if(u.lv==0){if(c=='left'||c=='right'){u.tab=Math.max(0,Math.min(MENU.length-1,u.tab+(c=='right'?1:-1)));u.i=0}else if(c=='down'||c=='ok'){u.lv=1;u.i=0}else if(c=='return')ui=null;return}
 if(ud){let k=u.i+ud;if(k<0){if(u.sub)k=0;else{u.lv=0;return}}u.i=Math.min(n-1,k)}
 else if(c=='return'||c=='left'){if(u.sub){u.i=u.from;u.sub=null;u.lv=1}else u.lv=0}
 else if(c=='ok'||c=='right'){if(!dep(i)){say='You cannot change this now';return}
  if(i.sub){u.from=u.i;u.sub=i;u.i=0;u.lv=2;if(i.n=='DISC SECURITY SETTING')u.pass='';return}
  if(i.clock){u.clk={i:0};return}if(i.lock){say=i.lock;return}
  if(i.ip!=null){say=val('IP ADDRESS SETTING')=='DHCP'?'At DHCP the recorder gets this address by itself':'The working copy keeps the factory address here';return}
  if(i.act=='net'){say='The network settings are in use now';return}
  if(i.opt.length)u.pop={l:i.opt,i:i.act?1:i.v}}}
const canW=()=>!disc?'Put in a disc first':disc.fin?'This disc is finalized, so you cannot record on it':!disc.fmt?'Format this disc first with MEDIA MANAGE':'';
function mediaKey(c){const u=ui;if(c=='up')u.i=(u.i+5)%6;else if(c=='down')u.i=(u.i+1)%6;else if(c=='return')ui=null;else if(c=='ok'){const back={k:'media',i:u.i};
 if(u.i==0){if(!disc){say='Put in a disc first';return}if(!disc.rw&&disc.fmt){say='You can format a BD-R or DVD-R only once';return}const b=disc.bd?['BDAV MODE','BDMV MODE']:['VR MODE','VIDEO MODE'];
  cfm(['THE DISC WILL BE FORMATTED','SELECT A FORMAT MODE'],b,k=>{const f=disc.bd?['BDAV','BDMV'][k]:['DVD-VR','DVD-VIDEO'][k];cfm(['THE DISC WILL BE FORMATTED IN '+b[k],'ALL RECORDED TITLES WILL BE ERASED'],['YES','NO'],q=>{if(q){ui=back;return}disc.t=[];disc.fmt=f;okMsg(['THE DISC HAS BEEN FORMATTED'],[PG.media,PG.media+1])},{back,p:PG.media+1,tx:'The recorder also names how many minutes it takes here. YES starts and NO goes back.'})},{back,p:PG.media,tx:'Choose the format of the disc.'+(disc.bd?' With BDMV MODE the recorder also asks: for direct recording or for dubbing.':'')})}
 else if(u.i==1){if(!disc||disc.fin||!disc.fmt||!disc.t.length){say=!disc?'Put in a disc first':disc.fin?'This disc is finalized already':'There is nothing on this disc to finalize';return}cfm(['DISC WILL BE FINALIZED FOR PLAYBACK ON OTHER','DVD DEVICES. DO YOU WANT TO FINALIZE?'],['YES','NO'],q=>{if(q){ui=back;return}disc.fin=1;ui=null;say='The disc is finalized. You can play it in other players and you cannot record on it anymore'},{back,p:PG.finalize,tx:'You cannot stop it after it starts. For disc menus, the recorder asks for FIRST PLAY, REPEAT and the background after YES.'})}
 else if(u.i==3)cfm(['THE CARD’S CONTENT WILL BE ERASED','DO YOU WANT TO START FORMATTING?'],['YES','NO'],q=>{if(q){ui=back;return}okMsg(['THE SD CARD HAS BEEN FORMATTED'],PG.media+2)},{back,p:PG.media+2,tx:'You cannot stop it after it starts. Do not take out the card.'});
 else say='The manual lists this item and does not picture its next screen'}}
function cfmKey(c){const u=ui;if(c=='left'||c=='up')u.i=Math.max(0,u.i-1);else if(c=='right'||c=='down')u.i=Math.min(u.b.length-1,u.i+1);else if(c=='return')ui=u.back||null;else if(c=='ok')u.f(u.i)}
function inpKey(c){const n=INP.length;if(c=='up')ui.i=(ui.i+n-1)%n;else if(c=='down')ui.i=(ui.i+1)%n;else if(c=='return')ui=null;else if(c=='ok'){inp=ui.i;ui=null;see()}}
function navKey(c){const u=ui,l=list(),n=l.length;if(u.opt){const q=u.opt;if(c=='up'||c=='down')q.i=(q.i+(c=='up'?-1:1)+q.l.length)%q.l.length;else if(c=='return'||c=='option')u.opt=null;else if(c=='ok'){const t=q.l[q.i],x=l[u.i];if(q.dim.includes(t)){say='You cannot choose a grey item';return}
   if(t=='BACK')u.opt=null;else if(t=='PLAY')play(x);else if(t=='DELETE')ask(x);else if(t=='DUB'){openDub();if(med=='HDD'){ui.i=ui.chk=4;next();if(ui&&ui.scr=='det')ui.l=[x]}}
   else if(CFG.sub&&CFG.sub[t]){q.t=t;q.l=CFG.sub[t];q.i=0}else say='The working copy does not include the screens behind '+t}return}
 const w=u.list?1:4;if(c=='left')u.i=Math.max(0,u.i-(u.list?0:1));else if(c=='right')u.i=Math.min(n-1,u.i+(u.list?0:1));else if(c=='up')u.i=u.i-w<0?u.i:u.i-w;else if(c=='down')u.i=u.i+w>n-1?u.i:u.i+w;else if(c=='return')ui=null;
 else if(c=='red'){u.list=!u.list}else if(c=='green')say='GREEN shows the photos. The hard disk of this copy has none';else if(c=='yellow'||c=='blue')say='This button shows the groups. The working copy has one group, ALL';
 else if(!n)say='There are no titles here';else if(c=='ok')play(l[u.i]);else if(c=='option')u.opt={t:'OPTIONS',l:CFG.opt||['BACK','PLAY','DELETE','DUB','DO NOT GROUP','MODE CHANGE','EDIT','EDIT INFO','OTHERS'],i:0,dim:['DO NOT GROUP',...(med=='HDD'?[]:['MODE CHANGE']),...(disc&&disc.fin&&med=='BD'?['DELETE','EDIT','EDIT INFO']:[])]};else if(c=='mark'){l[u.i].mk=!l[u.i].mk}else if(c=='delete'){if(med=='BD'&&disc.fin)say='This disc is finalized';else ask(l[u.i])}}
const ask=x=>{const b={k:'nav',i:0};cfm(['DO YOU WANT TO DELETE?'],['DELETE','BACK'],q=>{if(!q){const l=list();l.splice(l.indexOf(x),1);say=x.n+' is deleted'}ui=b},{plain:1,back:b,tt:'DELETE',p:PG.del,tx:'You cannot get a deleted title back.'})};
/* dubbing */
function openDub(){ui={k:'dub',step:1,i:0,n:7,chk:null}}
const D3=(scr,n,last,x)=>{ui={...ui,step:3,scr,n,last,i:0,pop:null,...x}};
function next(){const u=ui;if(u.step==1){if(u.chk==null){say='Choose a route and press OK first';return}
  if(u.chk==2){if(!disc||!disc.t.length){say='Put in a disc with titles first';return}if(disc.fmt=='DVD-VIDEO')D3('mode',1,'START',{dir:1,md:'SP'});else ui={...u,step:2,scr:'method',n:3,last:'NEXT',i:0,chk:0,dir:1}}
  else if(u.chk==4){const w=canW();if(w&&!(disc&&!disc.fmt)){say=w;return}D3('det',2,'NEXT',{dir:-1,fm:disc.fmt||(disc.bd?'BDAV':'DVD-VIDEO'),md:'HIGH-SPEED DUBBING',l:u.l||[],o:['ON',disc.bd?'TOP MENU':'NONE','OFF']})}
  else say='The working copy includes DISC → HDD and DISC ← VIDEO. '+(CFG.dubPages||['USB is on pages 37 to 39','The SD card is on pages 40 and 41','HDV/DV is on pages 42 and 43','','','Photos are on pages 48 and 49','Disc copy is on pages 52 and 53'])[u.chk]+(CFG.dubNote||'');return}
 if(u.scr=='method'){if(u.chk==2){say='This disc has no photos';return}D3('mode',1,'START',{md:'HIGH-SPEED DUBBING'})}else if(u.scr=='det')D3('list',u.l.length+1,'NEXT');
 else if(u.scr=='list'){if(!u.l.length){say='Add at least one title first';return}if(/BDAV|VR/.test(u.fm))start();else D3('opt',6,'START')}else start()}
const start=()=>{ui.run=0;ui.pop=null};
function endDub(){const u=ui;if(u.dir>0)disc.t.forEach(x=>{if(TT.length<8)TT.push({...x,mk:0,res:0})});else{disc.fmt=u.fm;u.l.forEach(x=>disc.t.push({...x,mk:0,res:0}));if(/VIDEO|BDMV/.test(u.fm)&&u.o[0]=='ON')disc.fin=1}okMsg(['DUBBING IS COMPLETED'],PG.dub+2)}
function dubKey(c){const u=ui;if(u.run!=null){if(c=='option'||c=='return'){say='You can cancel with OPTION and CANCEL. What is on the disc by then stays on it'}return}
 if(u.pop){const q=u.pop;if(c=='up'||c=='down')q.i=(q.i+(c=='up'?-1:1)+q.l.length)%q.l.length;else if(c=='return')u.pop=null;else if(c=='ok'){q.f(q.l[q.i]);u.pop=null}return}
 const n=u.n,b=u.step==1?2:3;if(c=='return'){back();return}
 if(u.step==1&&u.i<7){const C=[[0,1,2,3],[4,5,6]],a=u.i<4?0:1,k=C[a].indexOf(u.i);if(c=='up')u.i=C[a][Math.max(0,k-1)];else if(c=='down')u.i=k==C[a].length-1?7+a:C[a][k+1];else if(c=='right')u.i=[4,5,6,6,4,5,6][u.i];else if(c=='left')u.i=[0,1,2,3,0,1,3][u.i];else if(c=='ok'){u.chk=u.i;u.i=8}return}
 if(u.i>=n){if(c=='left')u.i=Math.max(n,u.i-1);else if(c=='right')u.i=Math.min(n+b-1,u.i+1);else if(c=='up')u.i=u.step==1?(u.i==7?3:6):n-1;else if(c=='ok'){const k=u.i-n;if(k==0)ui=null;else if(k==1&&b==3)back();else next()}return}
 if(u.scr=='method'){if(c=='left')u.i=0;else if(c=='right')u.i=1;else if(c=='down')u.i=u.i==0?2:u.n+2;else if(c=='up')u.i=0;else if(c=='ok'){u.chk=u.i;u.i=u.n+2}return}
 if(c=='up')u.i=Math.max(0,u.i-1);else if(c=='down')u.i=u.i+1>=n?n+2:u.i+1;
 else if(c=='ok'){const M=['HIGH-SPEED DUBBING',...(disc&&disc.bd||u.dir>0?['AF','AN','AL','AE']:[]),'XP','SP','LP','EP',...(u.dir<0?['FR']:[])];
  if(u.scr=='mode')pick(M,u.md,v=>u.md=v);else if(u.scr=='det'){if(u.i==0)pick(disc.bd?['BDAV','BDMV']:['DVD-VIDEO','DVD-VR'],u.fm,v=>{if(disc.t.length&&v!=disc.fmt)say='The disc has titles in '+disc.fmt+', so it keeps that format';else{u.fm=v;u.o[1]=v=='BDMV'?'TOP MENU':'NONE'}});else pick(M,u.md,v=>u.md=v)}
  else if(u.scr=='list'){if(u.i==u.l.length){const x=TT.find(q=>!u.l.includes(q));if(x&&u.l.length<7){u.l.push(x);u.n++;u.i++;say='On the recorder you pick the titles on a screen like NAVIGATION. The working copy adds the next title'}}else say='Here you can delete the title from the list, move it or rename it'}
  else if(u.i<2)say=['A standard picture is used','This lets you pick a photo. The working copy has none'][u.i];else if(u.i==5)say='The working copy does not include the text entry';
  else pick(u.i==2?(u.fm=='BDMV'?['ON']:['ON','OFF']):u.i==3?(u.fm=='BDMV'?['TOP MENU','TITLE 1']:['NONE','TOP MENU','TITLE 1']):['OFF','ON'],u.o[u.i-2],((k)=>v=>u.o[k]=v)(u.i-2))}}
const pick=(l,v,f)=>{ui.pop={l,i:Math.max(0,l.indexOf(v)),f}};
function back(){const u=ui;if(u.step==1)ui=null;else if(u.scr=='list')D3('det',2,'NEXT');else if(u.scr=='opt')D3('list',u.l.length+1,'NEXT');else if(u.scr=='mode'&&disc.fmt!='DVD-VIDEO')ui={...u,step:2,scr:'method',n:3,last:'NEXT',i:0,chk:0};else{const c=u.dir>0?2:4;openDub();ui.chk=ui.i=c}}
const KEYS={set:setKey,media:mediaKey,cfm:cfmKey,inp:inpKey,nav:navKey,dub:dubKey};
const toMed=v=>{if(busyRec()){say='You cannot switch during a recording';return}stopAll();med=v=='bd'?(med=='BD'?'SD':'BD'):'HDD';if(ui&&ui.k=='nav')ui={k:'nav',i:0,list:ui.list};if(!ui)see();if(med=='SD')say='The SD card of this copy is empty'};
function rec(){if(run=='recp'){run='rec';see();return}if(run=='rec')return;stopAll();ui=null;const sm=val('SIMULTANEOUS RECORDING')=='ON',w=med!='HDD'||sm?canW():'';
 if(med=='SD'){say='Choose HDD or BD. The manual describes recording on those two';return}if(w){say=w;return}if(CFG.recFmt&&med=='BD'&&!CFG.recFmt.includes(disc.fmt)){say='For recording from an input, format the disc as BDAV or DVD-VR';return}if(!sig){say='There is no signal on this input';return}
 if(CFG.recTable){const hd=/^(DR|A)/.test(mode),bad=INP[inp]=='L-1'&&hd?'L-1 records in XP, SP, LP or EP':med=='BD'&&!disc.bd&&hd?'A DVD records in XP, SP, LP or EP':med=='BD'&&disc.fmt=='BDMV'&&!/^A/.test(mode)?'A BDMV disc records in AF, AN, AL or AE':med=='BD'&&disc.fmt=='BDAV'&&INP[inp]!='L-1'&&!hd?'A BDAV disc does not record DV':'';if(bad){say=bad+'. The table is on page '+CFG.recTable+'. Press REC MODE to change it';return}}
 if(sm&&/DVD-VIDEO|BDMV/.test(disc.fmt)){say='Recording on both does not work with this disc format';return}run='rec';rt=0;see()}
function endRec(){const x={n:`${clk.y}.${MON[clk.m-1]}.${p2(clk.d)}`,len:Math.max(20,rt),pic:2+inp,m:mode,res:0};if(med=='HDD'||val('SIMULTANEOUS RECORDING')=='ON')if(TT.length<8)TT.push(CP(x));else TT[7]=CP(x);if(med=='BD'||val('SIMULTANEOUS RECORDING')=='ON')disc.t.push(CP(x));run='stop';see();say='The recorder first shows a window. Choose STOP there and press OK. The manual does not picture it. The new title is in NAVIGATION'}
const SP=[5,10,30,60],SL=[1/24,1/16,1/8,1/2];
function act(a){say='';let [c,v]=String(a).split(':');
 if(c=='disc'){if(busyRec()||ui&&ui.run!=null){say='Stop first';draw();return}if(tlock){flash('LOCKED');say='The tray is locked';draw();return}if(med=='BD')stopAll();dk=v;disc=v=='none'?null:CP(DISCS[v]);if(ui&&ui.k!='set')ui=null;if(disc&&on)flash('READING',2);draw();return}
 if(c=='sig'){sig=+v;draw();return}
 if(c=='dev'){if(imp){say='Wait until the import is finished';draw();return}dev=v;if(dev&&on)flash(dev+' RDY');draw();return}
 if(c=='reset')imp=0;
 if(c=='power'){if(imp){say='The import goes on in standby';draw();return}if(busyRec()){say='Stop the recording first';draw();return}on=!on;ui=null;stopAll();msg='';if(on){flash('HELLO',2);see()}else hello=0;draw();return}
 if(c=='reset'){on=false;ui=null;run='stop';cur=null;say='RESET restarts the recorder. Press it with a thin object when the recorder does not react';draw();return}
 if(c=='traylock'){if(on){say='Switch the recorder off first. Then hold STOP and press OPEN/CLOSE';draw();return}tlock=!tlock;hello=0;flash(tlock?'LOCKED':'UNLOCK');say=tlock?'The disc tray is locked':'The disc tray is unlocked';draw();return}
 if(!on){if(c=='eject'){on=true}else{say='The recorder is off';draw();return}}
 if(c=='lock'){lock=!lock;flash(lock?'LOCKED':'UNLOCK');say=lock?'Only play and record work now. Hold ∗ for 5 seconds again to unlock':'All buttons work again';draw();return}
 if(lock&&!/^(play|rec|recplay)$/.test(c)){flash('LOCKED');say='The mode lock is on. Hold ∗ for 5 seconds to unlock';draw();return}
 if(c=='eject'){if(tlock){flash('LOCKED');say='The tray is locked'}else say=disc?'The tray opens. Pick another disc below the picture':'The tray opens. Pick a disc below the picture';draw();return}
 if(c=='code'){say='Hold OPTION, press 1, 2, 3 or 4 and press OK. The recorder must have the same code';draw();return}
 if(imp&&c!='power'&&c!='onscreen'){say='An import is running. Only STANDBY/ON, ONE TOUCH DUBBING, OPTION and ON SCREEN work now';draw();return}
 if(ui&&ui.run!=null&&!/^(option|return|dm)$/.test(c)){say='Wait until the dubbing is finished';draw();return}
 const nk=/^(up|down|left|right|ok|return|\d)$/.test(c);
 if(ui&&(nk||/^(option|red|green|blue|yellow|mark|delete)$/.test(c))){KEYS[ui.k](c);draw();return}
 const open=(k,f)=>{if(busyRec()){say='Stop the recording first';return}if(ui&&ui.k==k){ui=null;return}stopAll();f()};
 switch(c){
 case 'setup':open('set',()=>ui={k:'set',tab:0,lv:0,i:0});break;case 'media':open('media',()=>ui={k:'media',i:0});break;case 'nav':open('nav',()=>ui={k:'nav',i:0});break;case 'dub':open('dub',openDub);break;
 case 'input':if(busyRec()){say='You cannot switch the input during a recording';break}if(ui&&ui.k=='inp'){ui.i=(ui.i+1)%INP.length;break}stopAll();ui={k:'inp',i:inp};break;
 case 'hdd':case 'bd':toMed(c);break;case 'msel':toMed(med=='HDD'?'bd':'hdd');break;
 case 'mode':if(busyRec()){say='Choose the recording mode before you record';break}mode=MODES[(MODES.indexOf(mode)+1)%MODES.length];see();flash(mode,2);say='Recording mode '+mode+(/^DR/.test(mode)?'. DR1 to DR4 are only for '+(CFG.drSrc||'SDI and HDMI'):'');if(CFG.recTable)say=`Recording mode ${mode}. For HDV/DV, DR to AE are for HDV tapes and XP to EP for DV tapes. L-1 works with XP to EP`;else if(/^DR/.test(mode)&&!/SDI|HDMI/.test(INP[inp])){mode='AF';flash(mode,2)}break;
 case 'otd':if(busyRec()){say='Stop the recording first';break}if(!dev){say='Connect a USB device, an SD card or a tape camcorder first. Pick one below the picture';break}stopAll();ui=null;imp=.01;say='The recorder copies everything from '+(dev=='SD'?'the SD card':dev=='USB'?'the USB device':'the tape')+' to the hard disk. Hold the button for 3 seconds to cancel';break;
 case 'dm':if(ui&&(ui.pop||ui.opt||ui.k=='cfm'))say='This does not work while a small window is open';else{dm=!dm;say=dm?'MONITOR OUT: '+(CFG.dmSrc||'SDI and HDMI on the rear give')+' the picture with the texts of the recorder':'DIRECT OUT: '+(CFG.dmSrc||'SDI and HDMI on the rear give')+' the input signal'}break;
 case 'play':if(busyRec()){say='A recording is running';break}if(ui&&ui.k=='nav'&&list()[ui.i]){play(list()[ui.i]);break}if(cur){run='play';rate=1;see();break}{const l=list();if(!l.length){say='There are no titles on this medium';break}play(l.find(x=>x.res)||l[l.length-1])}break;
 case 'stop':if(busyRec())endRec();else if(cur){stopAll();see();say='The recorder remembers this place. STOP again clears it'}else{ui=null;list().forEach(x=>x.res=0);see()}break;
 case 'pause':if(run=='rec'&&CFG.noPause){say='The manual of this model describes PAUSE for playback only';break}if(run=='rec')run='recp';else if(run=='recp')run='rec';else if(cur){run='still';rate=0}else say='Nothing is playing';see();break;
 case 'fwd':case 'rev':{if(!cur){say='Play a title first';break}const d=c=='fwd'?1:-1;if(run=='still'){cur.pos=Math.max(0,cur.pos+d/30);say='One picture '+(d>0?'further':'back')+'. Hold the button for slow motion'}else if(run=='slow'){const k=SL.indexOf(Math.abs(rate));rate=d*SL[rate*d<0?0:Math.min(3,k+1)]}else if(run=='play'&&d>0){run='play13';rate=1.3}else{if(run!='rew')cur.rv=0;{const q=d<0&&CFG.revs||SP,j=rate*d>1.3||q!=SP&&run=='rew'&&cur.rv?q.indexOf(Math.abs(rate)):-1;rate=d*q[Math.min(d<0&&CFG.revMax==30?2:3,j+1)];cur.rv=d<0;run=d>0?'ff':'rew'}}see();break}
 case 'slow':if(run!='still'){say='Press PAUSE first. Then hold FWD or REV for slow motion';break}run='slow';rate=1/24;see();break;
 case 'rec':rec();break;case 'recplay':if(run!='rec')rec();break;
 case 'skip':case 'replay':if(!cur){say='Play a title first';break}cur.pos=Math.max(0,Math.min(cur.len-1,cur.pos+(c=='skip'?30:-7)));if(run!='still'){run='play';rate=1}say=c=='skip'?'About 30 seconds further':'About 7 seconds back';see();break;
 case 'mark':if(run=='still'||run=='play'||run=='rec')say='A chapter mark is added here';else say='MARK works during playback and recording, and it ticks titles in NAVIGATION';break;
 case 'delete':say='Choose a title in NAVIGATION first';break;case 'option':if(cur||busyRec())say='The manual names a list here with DELETE. The copy shows OPTION in NAVIGATION';else say=CFG.optSay||'Here you can choose RECORDING MODE and '+(CFG.sigName||'INPUT SIGNAL')+'. The manual does not picture this list';break;
 case 'onscreen':osd=osd>100?0:1e6;break;default:if(nk)say='This button works in a menu'}
 draw()}
function tick(dt){let ch=0;if(msgT>0){msgT-=dt;if(msgT<=0){msg='';ch=1}}if(!on){if(ch)draw();return}if(osd>0&&osd<100){osd-=dt;if(osd<=0){osd=0;ch=1}}
 if(ui&&ui.run!=null){ui.run+=dt/4;ch=1;if(ui.run>=1)endDub()}
 if(imp){imp+=dt/4;ch=1;if(imp>=1){imp=0;if(TT.length<8)TT.push({n:'Import',len:600,pic:1,m:dev=='HDV/DV'?'DR':'AF',res:0});okMsg(['DUBBING IS COMPLETED'],PG.otd,'All scenes come in as one title. You find it with NAVIGATION on the hard disk.')}}
 if(run=='rec'){rt+=dt;t0+=dt;ch=1}else if(cur){cur.pos+=rate*dt;t0+=Math.max(-3,Math.min(3,rate))*dt;ch=rate!=0;if(cur.pos>=cur.len||cur.pos<0){cur.pos=0;stopAll();list().forEach(x=>x.res=0);ch=1}}else if(!ui&&sig){t0+=dt;ch=1}
 if(ch)draw()}
function go(path){on=true;imp=0;lock=0;say='';if(busyRec())endRec();stopAll();say='';const i=ALL[path],k=MENU.findIndex(m=>m.n==path);if(i){ui={k:'set',tab:MENU.indexOf(i.m),lv:i.par?2:1,i:i.k};if(i.par){ui.sub=i.par;ui.from=i.par.k}}else ui={k:'set',tab:Math.max(0,k),lv:0,i:0};draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>act(!on?'power':ui?'ok':'setup'));cl.addEventListener('click',()=>act('input'));
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',Escape:'return',Backspace:'return',m:'setup',o:'option',' ':run=='play'?'pause':'play'}[e.key]||(/^\d$/.test(e.key)?e.key:'');if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(()=>draw());
osd=5;draw();setInterval(()=>tick(.5),500);
window.__sim={act,go,ALL,view,panel,tick};
}
