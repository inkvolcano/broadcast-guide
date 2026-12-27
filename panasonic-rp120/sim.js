/* AW-RP120 practice panel. Screens and steps follow <Basics> pages 20 and 27 to 38 and <Operations and Settings> pages 3 to 42 and 56. */
(()=>{const $=q=>document.querySelector(q),U=RP120_MENUS,esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`),pad=(n,l=3)=>String(n).padStart(l,'0'),byNo=n=>U[n-21];
const IP0=i=>'192.168.000.'+pad(10+i);
/* start: three AW-HE120 cameras and a switcher linked over the network, as in the example of the manual */
const START=()=>({'36|0':'Network','36|1':'Network','36|2':'Network','41|0':'Network'});
const s={mode:'menu',en:true,sub:'',page:1,no:0,i:0,pend:null,ok:null,over:null,sel:true,cam:0,grp:0,v:START(),pm:{},pg:{},tm:{},t:null,osd:0,shift:0,auto:0,bars:0,wb:'A',det:'On',lev:'LOW',scope:'MODE A',spd:30,val:{},gain:'0dB',stby:{},files:{},reg:0,sd:null,net:null,msg2:null,l1:null,l2:''};let msg='<b>Practice panel</b>MENU is lit. Press a number button from 21 to 50 to open its menu.';
const say=(a,b='')=>{msg=`<b>${esc(a)}</b>${esc(b)}`},key=(no,i)=>no+'|'+i,val=(no,i)=>s.v[key(no,i)]??byNo(no).items[i].d,menu=()=>byNo(s.no),item=()=>menu().items[s.i],nCam=()=>s.grp*10+s.cam+1,type=i=>val(36,i),linked=()=>type(nCam()-1)!='NoAsign',r16=t=>String(t).padStart(16);
const opts=x=>{if(s.no==42&&s.i==3)return RP120_BUS[val(42,1)];return x.o};
const step=(o,cur,d)=>{if(Array.isArray(o)){const i=o.indexOf(cur);return o[Math.max(0,Math.min(o.length-1,(i<0?0:i)+d))]}return String(Math.max(o.r[0],Math.min(o.r[1],+cur+d)))};
const swapList=()=>U[18-1].items.map((x,i)=>i).filter(i=>type(i)=='Network');
/* what is on the two lines */
function lines(){const o=s.over;if(s.msg2)return s.msg2;
 if(o=='gain')return ['GAIN   :'+String(s.auto?'Auto':s.gain).padStart(8),''];if(o=='det')return ['DETAIL :'+s.det.padStart(8),'LEVEL  :'+s.lev.padStart(8)];
 if(o=='set')return ['SPEED  :'+(s.mode=='tmem'?'---':s.spd+(s.ok=='spd'?'':'↓')).padStart(8),'SCOPE  :'+(s.scope+(s.ok=='scope'?'':'↓')).padStart(8)];
 if(['PED','R','B','RP','BP'].includes(o)){const f=n=>{const x=s.val[n]||0;return x?(x>0?'+':'')+x:'±0'};return o=='PED'?['PED    :'+f('PED').padStart(8),'']:/P$/.test(o)?['R PED  :'+f('RP').padStart(8),'B PED  :'+f('BP').padStart(8)]:s.wb=='ATW'?['R GAIN :     ---','B GAIN :     ---']:['R GAIN :'+f('R').padStart(8),'B GAIN :'+f('B').padStart(8)]}
 if(o=='pow')return [`CAM${nCam()}<AW-HE120>`,r16('POWER:'+(s.pw?'ON':'OFF')+(s.ok=='pow'?'':'↓'))];
 if(s.mode=='tmem')return tline();if(s.mode=='pmem'||!s.no)return [null,''];
 const m=menu(),x=item(),n=s.i+1;
 if(m.sd){const L={46:'SAVE MODE:',47:'LOAD MODE:',48:'DEL MODE :'}[s.no],q=s.sd;return [L+q.k+(q.f==null?'↓':''),q.f==null?'':r16(q.f+'↓')]}
 if(s.net)return s.net.st=='ask'?[s.net.l,r16((s.net.y?'YES':'NO')+'↓')]:[s.net.l,r16(s.net.r)];
 let l1=n+'.'+(x.al!=null?'CAM'+(s.grp*10+x.al+1):x.n),v=s.pend??val(s.no,s.i);
 if(x.t=='ip'){const b=v.split('.'),e=s.blk??(s.ok?null:0);let t='';b.forEach((q,i)=>t+=q+(e===i?'↓':i<3?'.':''));return [l1,t]}
 if(x.t=='gp'){const [c,p]=v.split(' ');return [l1,c+(s.blk!=1&&!s.ok?'↓':' ')+p+(s.blk==1?'↓':'')]}
 if(x.t=='swap'){v=s.pend??(type(s.i)=='Network'?val(39,s.i):x.d);return [l1,v+(type(s.i)=='Network'&&!s.ok?'↓':'')]}
 if(x.t=='show')return [l1,r16(v)];
 const arrow=x.a&&!s.ok&&!(x.quiet&&s.pend==null);return [l1,r16(v+(arrow?'↓':''))]}
const left=()=>300-Object.entries(s.tm).filter(([k])=>k.startsWith(nCam()+'|')).reduce((a,[,b])=>a+b,0),ms=n=>`${Math.floor(n/60)}m${pad(n%60,2)}s`,tk=n=>nCam()+'|'+n;
function tline(){const t=s.t;if(!t)return [`CAM${pad(nCam(),2)}:TMEM`,ms(left())+' Remained.'];const h=`TM${pad(t.n,2)}:`,T={store:['','Standby Store'],wait:['','Waiting Opr.'],rec:[ms(2),'Storing...'],recall:['0m00s/'+ms(t.len||0),'Standby Recall'],play:[ms(Math.min(20,t.len))+'/'+ms(t.len||0),'Recalling...'],rest:['0m00s/'+ms(t.len||0),'Standby Restore'],redo:[ms(Math.min(20,t.len))+'/'+ms(t.len||0),'Restoring...']}[t.st];return [h+T[0],T[1]]}
const about=()=>{const x=item(),m=menu();if(s.net)return;const o=opts(x);say(`${m.n} menu [${m.no}], ${s.i+1}. ${x.al!=null?'CAM'+(s.grp*10+x.al+1):x.n}`,x.w+(x.t=='show'?'':x.t=='ip'?' Turn F2 to change the block with the arrow, press F2 for the next one.':x.t=='gp'?'':m.sd?' Turn F1 to choose, press F1 to confirm.':x.go?' Press F2 to do it.':!x.a?' It works at once, without pressing.':'')+(x.cam&&!linked()?' No camera is connected on this number.':''))};
function open(no,i=0,force){s.over=null;s.msg2=null;s.net=null;s.t=null;s.mode='menu';s.sub='';if(val(25,4)=='LOCK'&&!force){s.msg2=['LOCKED!',''];return say('LOCKED!','Menu operation is locked under 5. MENU CONTROL. Press MENU to get to that setting.')}
 s.no=no;s.i=Math.max(0,Math.min(byNo(no).items.length-1,i));fresh();s.sd=byNo(no).sd?{k:'RPDAT'}:null;about()}
const fresh=()=>{s.pend=null;s.ok=null;s.blk=null};
const kinds=()=>item().o.filter(k=>!/CAM|RPMEM/.test(k)||type(nCam()-1)=='Network');
const EXT={RPDAT:'s12',CAM:'c12',RPMEM:'m12',LOG:'log'};
function f1(d){if(s.osd)return say('F1','The dial now works the menu of the camera, which this practice panel does not show. On the AW-HE120, turning moves through the lines and pressing confirms.');
 if(s.over=='gain'){s.auto=0;s.gain=step(RP120_GAIN.slice(1),s.gain,d);return say('GAIN','More gain makes the picture lighter, with more noise. '+(s.gain=='0dB'?'':''))}
 if(s.over=='det'){s.det=d>0?'On':'Off';return say('DETAIL','Sharpening on or off.')}
 if(s.over=='set'){if(s.mode=='tmem')return say('SPEED','You cannot set a speed for tracing memory.');s.spd=Math.max(1,Math.min(30,s.spd+d));s.ok=null;return say('SPEED','How fast the camera moves to a preset. 1 is slow, 30 is fast. Press F1 to confirm.')}
 if(s.over){s.over=null}
 if(s.mode!='menu'||!s.no)return say('F1','Open a menu first, with MENU lit and a number button from 21 to 50.');s.msg2=null;
 if(s.sd){s.sd={k:step(kinds(),s.sd.k,d)};return say(s.sd.k,{RPDAT:'The settings of this unit.',CAM:'The settings and presets of the selected camera.',RPMEM:'Tracing memory and preset speeds in this unit.',LOG:'The operation log.',UPG:'An update file for this unit.',INIT:'Formats the card.'}[s.sd.k]+' Press F1 to confirm.')}
 s.net=null;s.i=Math.max(0,Math.min(menu().items.length-1,s.i+d));fresh();about()}
function p1(){if(s.osd)return f1(0);if(s.over=='set'&&s.mode!='tmem'){s.ok='spd';return say('SPEED '+s.spd,'Set in the camera. With MEM STORE and a number button this unit also stores the speed with that preset.')}
 if(!s.sd||s.mode!='menu')return say('F1','Pressing F1 confirms only the SPEED of a preset and the kind of data for the memory card.');const q=s.sd,L=s.files[q.k]||[];
 if(q.k=='INIT'){q.f='EXEC';return say('INIT','Press F2 to format the card. Everything on it is lost.')}
 if(s.no==46){if(L.length>98)return (s.msg2=['OVER 99FILES!',''],say('OVER 99FILES!','Delete files first.'));let n=1;while(L.includes(n))n++;q.n=n;q.f=`RP${pad(n,2)}.${EXT[q.k]}`;return say(q.f,'The name comes by itself. Press F2 to save.')}
 if(!L.length)return say('No '+q.k+' file','There is no such file on the practice card. Save one first, with SD SAVE [46].'.replace(q.k=='UPG'?/Save one.*/:/^$/,''));q.n=q.n&&L.includes(q.n)?q.n:L[0];q.f=`RP${pad(q.n,2)}.${EXT[q.k]}`;say(q.f,'Turn F2 to choose a file, press F2 to '+(s.no==47?'load':'delete')+' it.')}
const ipBad=(b,mask)=>{const q=b.join('.');return q=='127.000.000.001'||(mask?q=='000.000.000.000':+b[0]<1||+b[0]>223||+b[3]<1||+b[3]>254)};
function f2(d){if(s.osd)return say('F2','While CAMERA OSD is lit the dials work the menu of the camera. The AW-HE120 uses only F1 and EXIT.');
 if(s.over=='det'){s.lev=d>0?'HIGH':'LOW';return say('LEVEL','How strong the sharpening is.')}
 if(s.over=='set'){s.scope=step(['MODE A','MODE B','MODE C'],s.scope,d);s.ok=null;return say(s.scope,{A:'A recall brings back everything.',B:'A recall leaves white balance and gain as they are.',C:'A recall brings back only pan, tilt, zoom and focus.'}[s.scope.at(-1)]+' Press F2 to confirm.')}
 if(s.over=='pow'){s.pw=d>0;s.ok=null;return say('POWER:'+(s.pw?'ON':'OFF'),'Keep the camera button down and press F2 to confirm.')}
 if(s.over=='gain'||s.over)return say('F2','Nothing on this dial here.');if(s.mode!='menu'||!s.no)return say('F2','Open a menu first, with MENU lit and a number button from 21 to 50.');if(s.msg2){s.msg2=null;return about()}
 if(s.sd){const q=s.sd,L=s.files[q.k]||[];if(q.f==null||s.no==46||q.k=='INIT')return say('F2',q.f==null?'Press F1 first to confirm the kind of data.':'Press F2 to go on.');q.n=step(L,q.n,d);q.f=`RP${pad(q.n,2)}.${EXT[q.k]}`;return say(q.f,'Press F2 to go on.')}
 if(s.net){if(s.net.st=='ask')s.net.y=d>0;else{s.net=null;about()}return}
 const x=item(),k=key(s.no,s.i);if(x.t=='show')return about();if(x.cam&&!linked())return about();
 if(x.t=='ip'){const b=(s.pend??val(s.no,s.i)).split('.'),e=s.blk??0;s.blk=e;s.ok=null;b[e]=pad(Math.max(0,Math.min(255,+b[e]+d)));s.pend=b.join('.');return about()}
 if(x.t=='gp'){let [c,p]=(s.pend??val(s.no,s.i)).split(' ');s.ok=null;if(s.blk==1)p='PRE'+pad(step({r:[1,100]},+p.slice(3)||1,d));else{const n=c=='NoAsgn'?0:+c.slice(3),m=Math.max(0,Math.min(100,n+d));c=m?'CAM'+pad(m):'NoAsgn';p=m?(p[0]=='-'?'PRE001':p):'------'}s.pend=c+' '+p;return about()}
 if(x.t=='swap'){const L=swapList();if(type(s.i)!='Network')return say('SWAP IP','Only cameras with Network in CTRL TYPE [36] can change places.');const c=s.pend??val(39,s.i),A=L.map(i=>val(39,i));s.pend=step(A,c,d);s.ok=null;return about()}
 const v=step(opts(x),s.pend??val(s.no,s.i),d);if(!x.a){s.v[k]=v;return about()}s.pend=v;s.ok=null;about()}
function p2(){if(s.osd)return f2(0);
 if(s.over=='set'){s.ok='scope';return say(s.scope,'Confirmed. It holds for every '+(s.mode=='tmem'?'tracing memory':'preset')+' of this camera.')}
 if(s.over=='pow'){s.stby[nCam()]=!s.pw;s.ok='pow';return say('POWER:'+(s.pw?'ON':'OFF'),s.pw?'The camera switches on.':'The camera goes to standby. Its lamp above the button is then orange.')}
 if(s.over||s.mode!='menu'||!s.no)return say('F2','Nothing to confirm here.');if(s.msg2){s.msg2=null;return about()}
 if(s.sd){const q=s.sd;if(q.f==null)return say('F2','Press F1 first to confirm the kind of data.');const L=s.files[q.k]||=[];const T={46:'SAVING...',47:'LOADING...',48:''}[s.no];
  if(q.k=='INIT'){s.files={};s.sd={k:'RPDAT'};s.msg2=['COMPLETE',''];return say('COMPLETE','First the panel shows INITIALIZING... and NOT REMOVE CARD. Now the card is formatted and empty.')}
  if(s.no==46)L.push(q.n);if(s.no==48)L.splice(L.indexOf(q.n),1);s.sd={k:q.k};s.msg2=['COMPLETE',''];return say('COMPLETE',(T?`First the panel shows ${T} and NOT REMOVE CARD. `:'')+q.f+(s.no==46?' is saved.':s.no==47?' is loaded.':' is deleted.'))}
 const x=item(),k=key(s.no,s.i),n=x.n;
 if(s.net){const q=s.net;if(q.st!='ask'){s.net=null;return about()}if(!q.y){s.net=null;return say('NO','Nothing is changed.')}q.go();s.net={st:'done',l:'1.AUTO SET',r:'COMPLETE'};return say('COMPLETE',q.end)}
 if(x.t=='show')return about();if(x.cam&&!linked())return about();const v=s.pend??val(s.no,s.i);
 if(x.t=='ip'){const e=s.blk??0;if(e<3){s.blk=e+1;s.pend=v;s.ok=null;return about()}const b=v.split('.');
  if(ipBad(b,n=='SUBNETMASK')){fresh();s.msg2=['Unavailable','network setting'];return say('Unavailable network setting','That address cannot be used. Block 1 goes from 1 to 223, block 4 from 1 to 254.')}
  const all=[['25|6',val(25,6)],['41|1',val(41,1)],...swapList().map(i=>['39|'+i,val(39,i)])],dup=n!='SUBNETMASK'&&n!='GATEWAY'&&all.some(([q,a])=>q!=k&&a==v);
  if(dup&&s.no==25){fresh();s.msg2=[lines()[0],'IP Duplicate!'];return say('IP Duplicate!','Another device already has this address. It is not set.')}
  s.v[k]=v;fresh();s.ok=1;if(dup){s.msg2=[lines()[0],'IP Duplicate!'];return say('IP Duplicate!','Another item has the same address. The address is set all the same.')}return say(n+' '+v,s.no==25?'Set. Switch the unit off and on to use it.':'Set.')}
 if(x.t=='gp'){if(v.startsWith('NoAsgn')||s.blk==1){s.v[k]=v;fresh();s.ok=1;return say(v,'Set.')}s.pend=v;s.blk=1;return say(v,'The camera is chosen. Now turn F2 to choose the preset, and press again.')}
 if(x.t=='swap'){if(type(s.i)!='Network')return f2(0);const j=swapList().find(i=>val(39,i)==v),a=val(39,s.i);if(j!=null&&j!=s.i){s.v['39|'+j]=a;s.v['39|'+s.i]=v}fresh();s.ok=1;return say('CAM'+(s.i+1)+' '+v,j!=null&&j!=s.i?`Swapped with CAM${j+1}.`:'Nothing to swap.')}
 if(s.no==40&&[20,21,23,25,42,53,67,68,69,110,123,161,162,995,10669,10670].includes(+v)){fresh();s.msg2=['Unavailable','network setting'];return say('Unavailable network setting','This port number cannot be used.')}
 if(s.no==25&&s.i>9){for(let i=10;i<20;i++)if(i!=s.i&&val(25,i)==v){fresh();s.msg2=['Unavailable','network setting'];return say('Unavailable network setting','Another camera already has this port.')}}
 if(!x.a)return about();
 if(n=='AUTO SET'){s.v[k]=v;const free=[0,1,2,3].filter(i=>type(i)=='NoAsign'),sw=val(41,0)=='NoAsign'?1:0;if(v=='ALL CLEAR'){for(let i=0;i<100;i++)if(type(i)=='Network')s.v['36|'+i]='NoAsign';s.v['41|0']='NoAsign';for(let i=0;i<100;i++)delete s.v['39|'+i];fresh();s.ok=1;return say('ALL CLEAR','The links are cleared. RENEW IP ADR finds the cameras again.')}
  const have=swapList().length,l=`C:${pad(free.length)}/${pad(have+free.length)} S:${sw}/1`;s.net={st:'ask',l,y:false,go(){free.forEach(i=>s.v['36|'+i]='Network');s.v['41|0']='Network'},end:v[0]=='R'?'The new devices got the addresses set in this unit and restart. First the panel shows five signs that go out one by one.':'The addresses of the devices are written in this unit. First the panel shows five signs that go out one by one.'};
  return say(l,`Found: ${free.length} new of ${have+free.length} cameras (C), ${sw} new of 1 switcher (S). Turn F2 to YES and press it to link them. This is a practice network with four cameras and a switcher.`)}
 if(n=='INITIALIZE'){const keep=v=='SETUP'?Object.fromEntries(Object.entries(s.v).filter(([q])=>/^(36|38|39|40|41|43)\||^25\|([6-9]|1\d)$/.test(q))):{};s.v=keep;s.tm={};s.pm=s.pm;s.cam=s.grp=0;s.sel=true;fresh();if(v=='ALL'){s.msg2=['Please reboot','AW-RP120'];return say('INITIALIZE ALL','Everything is back in the factory state. All cameras are now on NoAsign. Switch the unit off and on.')}s.ok=1;return say('INITIALIZE SETUP','The settings are back in the factory state. The connections are kept.')}
 s.v[k]=v;fresh();s.ok=1;
 if(n=='CAM POWER'){const all=v.startsWith('ALL'),on=/ON$/.test(v);for(let i=0;i<100;i++)if(type(i)!='NoAsign'&&(all||Math.floor(i/10)==s.grp))s.stby[i+1]=!on;return say(v,`${all?'All cameras':'The cameras of the chosen group'} ${on?'switch on':'go to standby'}.`)}
 if(n=='HOME POSITION')return say('HOME POSITION','The camera turns to its home position.');
 if(s.no==42&&s.i==1){s.v['42|3']=RP120_BUS[v][0]}
 if(s.no==25&&s.i==5&&v=='On')for(let i=0;i<5;i++)if(type(i)=='Serial')s.v['36|'+i]='NoAsign';
 if(s.no==36&&v=='Serial'&&val(25,5)=='On'){s.v[k]='NoAsign';return say('NoAsign','With GLOBAL AREA on, a camera cannot be Serial.')}
 say(`${s.i+1}. ${n}: ${v}`,'Confirmed.'+(s.no==36?' While it changes, the panel shows Setting CTRL TYPE.':''))}
function number(n){const m=s.mode;s.over=null;s.msg2=null;
 if(m=='menu'){if(n<21)return say('Button '+n,'With MENU lit, only buttons 21 to 50 have a menu.');return open(n)}
 if(!s.en){s.msg2=['LOCKED!',''];return say('LOCKED!','MEM ENABLE is off, so presets and tracing memory do not work.')}
 if(!linked())return say('CAM'+nCam(),'No camera is connected on this number.');
 if(m=='pmem'){const p=n+(s.page-1)*50,k=tk(p),c=`CAM${pad(nCam())} PMEM`;if(s.sub=='store'||s.sub=='del'){if(p<11&&s.tm[k]!=null){s.msg2=['Used by TMEM.',''];return say('Used by TMEM.','This preset is the start position of a tracing memory.')}
   if(s.sub=='store'){s.pm[k]=s.spd;s.msg2=[c,'STORE COMPLETE'];return say('Preset '+p+' stored','On the unit you hold the number button down. The camera keeps position, zoom, focus, iris, white balance and gain.')}delete s.pm[k];s.msg2=[c,'DELETE COMPLETE'];return say('Preset '+p+' deleted','On the unit you hold the number button down.')}
  return say('Preset '+p,s.pm[k]!=null?'The camera moves to this preset. On the unit you hold the button down.':'Nothing is stored here yet. Press MEM STORE first, then the number.')}
 /* tracing memory */
 if(s.t){if(n==11){if(s.t.st=='store'){s.t.st='wait';return say('Waiting Opr.','Recording starts as soon as you move something. Press "Move the lever" below.')}if(s.t.st=='recall'){s.t.st='play';return say('Recalling...','The camera repeats the recorded movement. It stops by itself at the end, or when you press STOP.')}if(s.t.st=='rest'){s.t.st='redo';return say('Restoring...','The camera repeats the movement. Move something to record it again from that point.')}return}
  if(n==12){const t=s.t;s.t=null;if(t.st=='rec'){s.tm[tk(t.n)]=2;s.sub='';return say(`Tracing memory ${t.n} saved`,'Its number button is lit now. For a moment the panel shows Please wait, FLASH Accessing.')}return say('Stopped','')}}
 if(n>10)return say('Button '+n,n<13?'START and STOP work after you choose a tracing memory 1 to 10.':'Tracing memory uses only buttons 1 to 10.');if(nCam()>10)return say('CAM'+nCam(),'Tracing memory works only with cameras 1 to 10.');
 const k=tk(n),has=s.tm[k]!=null;if(s.sub=='store'){if(has)return say('Tracing memory '+n,'This number is in use. Delete it first.');s.t={n,st:'store'};s.pm[k]=s.spd;return say('Standby Store','On the unit you hold the number button down. The position of the camera becomes the start position, also as preset '+n+'. Press START, button 11.')}
 if(!has)return say('Tracing memory '+n,'Nothing is recorded here. Press MEM STORE first, then the number.');if(s.sub=='del'){delete s.tm[k];delete s.pm[k];s.msg2=['TMEM','DELETE COMPLETE'];return say(`Tracing memory ${n} deleted`,'Its start position is deleted too.')}
 s.t={n,len:s.tm[k],st:s.sub=='rest'?'rest':'recall'};say(s.sub=='rest'?'Standby Restore':'Standby Recall','The camera goes to the start position. Press START, button 11.')}
const VN={PED:'PED',R:'R GAIN',B:'B GAIN',RP:'R PED',BP:'B PED'};
function act(a){let m;s.osdOff=0;
 if(a=='f1+'||a=='f1-')return f1(a[2]=='+'?1:-1);if(a=='f2+'||a=='f2-')return f2(a[2]=='+'?1:-1);if(a=='p1')return p1();if(a=='p2')return p2();
 if(a=='exit')return say('EXIT',s.osd?'Cancels a change in the menu of the camera.':'EXIT does nothing in the menus of this unit. It cancels a change in the menu of the camera.');
 if(a=='osd'){s.osd=s.osd?0:1;return say('CAMERA OSD',s.osd?'Lit. F1, F2 and EXIT now work the menu on the picture of the camera. On the unit you hold the button down.':'Off. F1 and F2 work the menus of this unit again.')}
 if(['menu','pmem','tmem'].includes(a)){if(a=='menu'&&val(25,4)=='LOCK')return open(25,4,1);s.mode=a;s.sub='';s.over=s.msg2=s.t=null;s.no=0;return say(a.toUpperCase(),a=='menu'?'Now press a number button from 21 to 50 to open its menu.':a=='pmem'?'Preset memory. Lit number buttons hold a preset. Press a number to recall it.':'Tracing memory records movements of the camera, up to 5 minutes for each of cameras 1 to 10.')}
 if(['store','del','rest'].includes(a)){if(s.mode=='menu')return say('Memory','Press PMEM or TMEM first.');if(a=='rest'&&s.mode=='pmem')return say('RESTORE','Works only with tracing memory.');s.t=s.msg2=s.over=null;s.sub=s.sub==a?'':a;return say({store:'MEM STORE',del:'MEM DELETE',rest:'RESTORE'}[a],s.sub?'Lit. Now press a number.'+(a=='store'?' Hold it down on the unit.':''):'Off. A number now recalls.')}
 if(a=='page'){s.page=3-s.page;return say('PMEM PAGE '+s.page,`The number buttons stand for presets ${s.page*50-49} to ${s.page*50}.`)}
 if(a=='set'){if(s.mode=='menu')return say('MEM SETTING','Press PMEM or TMEM first.');s.msg2=null;s.over='set';s.ok=null;return say('SPEED and SCOPE','F1 sets the speed of a preset, F2 what a recall brings back. On the unit the earlier screen comes back after about 3 seconds.')}
 if(a=='en'){if(val(25,3)=='LOCK')return say('MEM ENABLE','4. ENABLE BUTTON is on LOCK, so the button does nothing.');s.en=!s.en;return say('MEM ENABLE',s.en?'Lit. Presets and tracing memory work.':'Off. Presets and tracing memory are locked, the menus still work.')}
 if(a=='lever'){if(s.t){const t=s.t;if(t.st=='wait'){t.st='rec';return say('Storing...','Recording runs. Press STOP, button 12, to save it.')}if(t.st=='redo'){t.st='rec';return say('Restoring','From here on the old movement is replaced. Press STOP, button 12, to finish.')}if(t.st!='rec'){s.t=null;return say('PAN/TILT lever','Moving the lever ends this state.')}return}return say('PAN/TILT lever','The camera pans and tilts. It has no effect on the panel now.')}
 if(m=a.match(/^n(\d+)$/))return number(+m[1]);
 if(a=='gain'||a=='det'){s.msg2=null;s.over=a;return say(a=='det'?'DETAIL':'GAIN',(a=='det'?'F1 is on or off, F2 the level.':'Turn F1 to choose the gain.')+' On the unit the earlier screen comes back after about 3 seconds.')}
 if(a=='auto'){s.auto=s.auto?0:1;return say('AUTO gain',s.auto?'Lit. The camera sets the gain by itself.':'Off. You set the gain.')}
 if(m=a.match(/^v(PED|RP|BP|R|B)([+-])$/)){s.msg2=null;s.over=m[1];if(/^[RB]$/.test(m[1])&&s.wb=='ATW')return say(VN[m[1]],'With ATW on, this cannot be changed. The panel shows dashes.');const q=(s.val[m[1]]||0)+(m[2]=='+'?1:-1);s.val[m[1]]=Math.max(-150,Math.min(150,q));return say(VN[m[1]],'From -150 to +150 on the AW-HE120.')}
 if(a=='awb'){if(s.bars||s.wb=='ATW')return say('AWB','Not possible with BARS or ATW on. The lamp then stays lit.');s.val.R=s.val.B=0;return say('AWB','The lamp blinks and goes out when it is done. The result goes to memory '+s.wb+', and R GAIN and B GAIN go to ±0.')}
 if(a=='abb'){s.val.RP=s.val.BP=0;return say('ABB','The iris closes and the lamp blinks. When it goes out it is done, and R PED and B PED are ±0.')}
 if(a=='bars'){s.bars=s.bars?0:1;return say('BARS',s.bars?'Lit. The camera sends colour bars.':'Off. The camera sends its picture.')}
 if(m=a.match(/^w(A|B|ATW)$/)){s.wb=m[1];return say('WHITE BAL '+m[1],m[1]=='ATW'?'The white balance follows the light by itself.':'The white balance of memory '+m[1]+'.')}
 if(a=='sel'){s.sel=!s.sel;return say('SELECT',s.sel?'Lit. The ten buttons choose a camera.':'Off. The ten buttons choose a camera group. On the unit you hold the button down.')}
 if(a=='pow'){if(!linked())return say('CAM'+nCam(),'No camera is connected on this number.');s.msg2=null;s.over='pow';s.ok=null;s.pw=!s.stby[nCam()];return say(`CAM${nCam()}, held for 3 seconds`,'Turn F2 to ON or OFF and press it. Keep the camera button down.')}
 if(m=a.match(/^c(\d+)$/)){const n=+m[1]-1;s.t=null;s.osd=0;if(s.over=='pow')s.over=null;s.msg2=null;if(s.sel){s.cam=n;fresh();return say('CAM'+nCam(),linked()?'Selected. The panel now works this camera.':'No camera is connected on this number. Set it in CTRL TYPE [36].')}if(s.mode=='tmem'){s.msg2=["CAM GRP can't be",'changed in TMEM'];return say('Camera group','You cannot change the group in TMEM mode.')}s.grp=n;fresh();return say('Camera group '+(n+1),`The buttons now stand for CAM${n*10+1} to CAM${n*10+10}. It takes about 5 seconds over the network and 20 seconds over a serial line.`)}
 if(a=='shift'){s.shift=s.shift?0:1;return say('SHIFT',s.shift?'Lit. The user buttons are PM GRP 1 to 4 and SCENE 1 to 4.':'Off. The user buttons do what is set in USER BUTTON [35].')}
 if(m=a.match(/^u(\d)$/)){const i=+m[1]-1;if(s.shift){if(i>3)return say('SCENE '+(i-3),['Manual1','Manual2','Manual3','FullAuto'][i-4]+' on an AW-HE120.');const md=val(31+i,0);return say('PM GRP '+(i+1),md=='Off'?`The group is off. Set it in PM GRP${i+1} [${31+i}].`:md=='ALL'?`All cameras recall ${val(31+i,11)}.`:'Every camera in the group recalls its own preset.')}
  const f=val(35,i),nd=f.match(/^ND(\d)/),w={SWLINK:0,BUSCONT:2,FASSIST:4,CAMSEL:6,CAMINF:9,TALLY_IP:7}[f];if(nd){s.v['22|0']=f;return say(`USER ${i+1}: ${f}`,'This filter is chosen.')}if(w!=null){const k='42|'+w;s.v[k]=val(42,w)=='On'?'Off':'On';return say(`USER ${i+1}: ${f}`,`Now ${s.v[k]}. It is the same setting as ${w+1}. ${byNo(42).items[w].n} in SW FUNCTION [42].`)}if(f=='POWER OFF'){for(let q=0;q<100;q++)if(type(q)!='NoAsign')s.stby[q+1]=true;return say(`USER ${i+1}: POWER OFF`,'Held down: all connected cameras go to standby.')}return say(`USER ${i+1}: ${f}`,'Only for an AW-HE2 camera.')}}
const B=(a,n,l)=>`<button data-a="${a}"${l?` aria-label="${esc(l)}"`:''}>${n}</button>`,sm=t=>`<small>${t}</small>`;
$('#f').innerHTML=[1,2].map(n=>`<div class="d"><b>F${n}</b>${B(`f${n}-`,'↺',`Turn F${n} left`)}${B(`f${n}+`,'↻',`Turn F${n} right`)}${B('p'+n,'Press',`Press F${n}`)}</div>`).join('');
$('#m').innerHTML=B('menu','MENU')+B('pmem','PMEM')+B('tmem','TMEM')+B('page','PMEM PAGE')+B('en','MEM ENABLE')+B('store','MEM STORE')+B('del','MEM DELETE')+B('rest','RESTORE')+B('set','MEM SETTING')+B('lever','Move the lever');
const nb=(a,b)=>Array.from({length:b-a},(_,j)=>{const i=a+j;return B('n'+(i+1),(i+1)+(i>19?sm(byNo(i+1).n):i==10?sm('START'):i==11?sm('STOP'):''))}).join('');$('#n').innerHTML=nb(0,20);$('#n2').innerHTML=nb(20,50);
$('#c').innerHTML=B('gain','GAIN')+B('auto','AUTO gain')+B('det','DETAIL')+B('awb','AWB')+B('abb','ABB')+['PED','R','B','RP','BP'].map(v=>B(`v${v}-`,VN[v]+' −')+B(`v${v}+`,VN[v]+' +')).join('')+B('wA','WHITE BAL A')+B('wB','WHITE BAL B')+B('wATW','ATW')+B('bars','BARS')+B('osd','CAMERA OSD');
$('#k').innerHTML=Array.from({length:10},(_,i)=>B('c'+(i+1),i+1,'Camera button '+(i+1))).join('')+B('sel','SELECT')+B('pow','Hold','Hold the button of this camera for 3 seconds')+B('exit','EXIT');
$('#u').innerHTML=Array.from({length:8},(_,i)=>B('u'+(i+1),'')).join('')+B('shift','SHIFT');
const btn=a=>document.querySelector(`[data-a="${a}"]`),on=(a,x)=>{const b=btn(a);x!=null&&b.setAttribute('aria-pressed',!!x)};
function draw(){const L=lines();s.l1=L[0];s.l2=L[1];s.light=val(25,2)!='Off';const c=$('canvas');RP120_LCD.draw(c.getContext('2d'),c.width,c.height,s);c.setAttribute('aria-label','LCD panel: '+(s.l1?s.l1+' / '+s.l2:'empty'));$('#s').innerHTML=msg;
 for(const m of ['menu','pmem','tmem'])on(m,s.mode==m);for(const m of ['store','del','rest'])on(m,s.sub==m);on('en',s.en);on('auto',s.auto);on('bars',s.bars);on('osd',s.osd);on('sel',s.sel);on('shift',s.shift);for(const w of ['A','B','ATW'])on('w'+w,s.wb==w);btn('page').innerHTML='PMEM PAGE'+sm(s.page);
 for(let i=1;i<51;i++){const t=s.t;on('n'+i,s.mode=='menu'?s.no==i:s.mode=='pmem'?s.pm[tk(i+(s.page-1)*50)]!=null:i<11?s.tm[tk(i)]!=null:i==11&&t&&!/^(store|recall|rest)$/.test(t.st));btn('n'+i).toggleAttribute('data-blink',!!t&&(i==t.n||i==11&&/^(store|recall|rest)$/.test(t.st)))}
 for(let i=1;i<11;i++){on('c'+i,s.sel?s.cam==i-1:s.grp==i-1)}for(let i=0;i<8;i++){const b=btn('u'+(i+1));b.innerHTML=s.shift?(i<4?'PM GRP '+(i+1):'SCENE '+(i-3)):'USER '+(i+1)+sm(esc(val(35,i)))}
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify({l1:s.l1,l2:s.l2,light:s.light}))}},'*')}catch(e){}}
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){act(b.dataset.a);draw()}});
function go(q){const [m,a,b]=String(q).split('|');s.osd=0;if(m=='m')open(+a,+b||0,1);else if(m=='act')a.split(',').forEach(act);draw()}
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act){act(g.act);draw()}if(g?.go)go(g.go)});addEventListener('resize',draw);
window.__sim={s,act,go,U,msg:()=>msg,draw};draw();document.fonts?.ready.then(draw);
})();
