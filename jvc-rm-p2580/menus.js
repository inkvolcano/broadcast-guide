/* The menu of the RM-P2580, pages 25 to 32 of JVC's instructions. v: values in order, d: factory setting, m: only in this system mode. */
const N=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i)),CAM8=N(1,8);
const TXT=['NONE','alarm','ALARM','A','TROUBLE','OPEN DOOR','WARNING','CALL','ABNORMAL','SENSOR','INVADER',...N(1,10).map(i=>'EDIT '+i)];
const IOV=['16ALM IN','8ALM OUT/8ALM IN','8SEL OUT/8ALM IN','8SEL OUT/8ALM OUT','16SEL OUT','16ALM OUT'];
const it=(id,n,p,v,d,what,o={})=>({id,n,p,v,d,what,...o}),su=(id,n,p,to,what,o={})=>({id,n,p,to,what,...o});
const RM={
 setup:{t:'SETUP',p:27,up:null,r:[
  su('possetup','POSITION SETUP',27,'pos','Stores, corrects or clears camera positions.'),
  su('camscr','CAMERA',28,'cam','Opens the menu of the connected camera itself. AUTO PAN and AUTO PATROL are set there. See the instructions of the camera.'),
  su('cu','CONTROL UNIT',28,'control','Settings of the remote control unit.')]},
 control:{t:'CONTROL UNIT',p:28,up:'setup',r:[
  su('mOption','OPTION',29,'option','Settings of the remote control system.'),
  su('mDio','DATA I/O',30,'dio','Settings of the DATA I/O terminals on the rear panel.'),
  su('mAlarm','ALARM',32,'alarm','Settings of the alarm.'),
  su('mSeq','AUTO SEQUENCE',32,'seq','Setting of the automatic camera switching.',{m:'A'})]},
 option:{t:'OPTION',p:29,up:'control',vx:.747,r:[
  it('max','MAX CAMERA',29,N(1,16),'16','Sets the maximum number of connected cameras.',{m:'B'}),
  it('pts','P/T SPEED',29,['2STEP','4STEP','6STEP','8STEP'],'8STEP','Sets how many speeds the PAN/TILT lever has. The instructions mark 2 steps as slow and 8 steps as fast.'),
  it('ser2','SERIAL-2',29,['OFF','A','B'],'OFF','This function is not available. Leave it on OFF.',{m:'B'}),
  su('camsel','CAMERA SELECTION',29,'camsel','Allows or blocks the selection of each camera.',{m:'A'}),
  su('factory','FACTORY SETTING',29,'factory','Returns all values to the factory settings. Stored positions stay.')]},
 camsel:{t:'CAMERA SELECTION',p:29,up:'option',vx:.645,r:CAM8.map(i=>it('cs'+i,'CAMERA '+i,29,['AUTO','ENABLE','DISABLE'],'AUTO','AUTO: the camera can be selected if its sync signal is found. ENABLE: it can always be selected, with a blue screen when there is no camera. DISABLE: it cannot be selected.',{w:'Use ENABLE when a time-lapse recorder switches the cameras with the CAM SW signal.'}))},
 factory:{t:'FACTORY SETTING',p:29,up:'option',r:[su('fcancel','CANCEL',29,'cancel','Goes back to the OPTION screen without a reset.',{nd:1}),su('fexec','EXECUTE',29,'exec','Resets all values. NOW EXECUTING appears, then TURN POWER OFF. Turn the power off and on again. Stored positions stay.',{nd:1})]},
 dio:{t:'DATA I/O',p:30,up:'control',vx:.65,r:[
  it('camsw','CAM SWITCH',30,['OFF','LOW','HIGH'],'LOW','Chooses the edge of the CAM SW signal of a time-lapse recorder at which the video switches. OFF ignores the signal.',{m:'A',w:'Use LOW with a JVC time-lapse recorder.'}),
  it('io','I/O',30,IOV,'16ALM IN','Chooses what terminals 1 to 16 do: alarm input (ALM IN), alarm output (ALM OUT) or selection output (SEL OUT). With 8 and 8, the first part is for terminals 1 to 8 and the second for 9 to 16.',{w:'After a change, turn the power off and on.'}),
  su('assign','INPUT ASSIGNMENT',31,'assign','Sets what each alarm input terminal does. It does not appear when no terminal is an alarm input.')]},
 assign:{t:'INPUT ASSIGNMENT',p:31,up:'dio',vx:.65,gap:1,r:[
  it('term','TERMINAL',31,N(1,16),'1','Chooses the terminal for the four settings below.',{w:'With 8 alarm inputs you can choose 9 to 16 and the factory setting is 9.'}),
  it('tcam','CAMERA',31,['IGNORE',...N(1,16)],'IGNORE','Chooses the camera that belongs to the terminal. IGNORE: none.',{t:1}),
  it('tpos','POSITION',31,['HOME',...N(1,99)],'HOME','Chooses the position that belongs to the terminal.',{t:1}),
  it('ttext','ALARM TEXT',31,TXT,'NONE','Chooses the text on the monitor during an alarm.',{t:1}),
  it('tpol','POLARITY',31,['MAKE','BREAK'],'MAKE','Chooses whether a closing contact (MAKE) or an opening contact (BREAK) gives the alarm.',{t:1})]},
 alarm:{t:'ALARM',p:32,up:'control',vx:.65,r:[
  it('prio','PRIORITY',32,['ALARM','MANUAL'],'ALARM','ALARM: an alarm is accepted during manual operation too. MANUAL: it is not accepted during manual operation.'),
  it('atime','ALARM TIME',32,[5,6,7,8,9,10,15,20,25,30,60].map(i=>i+'SEC').concat('SERIES'),'15SEC','Sets how long the alarm operation lasts. SERIES: until you select the position that belongs to the alarm.'),
  it('btime','BUZZER TIME',32,['1SEC','2SEC','3SEC','4SEC','5SEC','SERIES','NONE'],'1SEC','Sets how long the buzzer sounds. SERIES: during the whole alarm. NONE: no sound.')]},
 seq:{t:'– AUTO SEQUENCE –',p:32,up:'control',vx:.645,r:[it('time','TIME',32,[...N(1,10),'15','20','30','60'].map(i=>i+'SEC'),'2SEC','Sets how long each camera shows during AUTO SEQUENCE.')]}};
const RMI={};for(const k in RM)RM[k].r.forEach(i=>RMI[i.id]={...i,scr:k});
const ioIn=s=>({'16ALM IN':[1,16],'8ALM OUT/8ALM IN':[9,16],'8SEL OUT/8ALM IN':[9,16]}[s.set.io]);
const rowsOf=(s,k)=>RM[k].r.filter(i=>(!i.m||i.m==s.mode)&&(i.id!='assign'||ioIn(s)));
const keyOf=(s,i)=>i.t?i.id+s.set.term:i.id,valOf=(s,i)=>s.set[keyOf(s,i)]??i.d,valsOf=(s,i)=>i.id=='term'?i.v.slice((ioIn(s)||[1])[0]-1):i.v;
/* the menu picture, spaced as in the figures on pages 26 to 32 */
function rmTv(g,w,h,s){g.fillStyle='#101418';g.fillRect(0,0,w,h);const m=s.m;if(!m||m.k=='cam')return;const Y=i=>h*(.092+.0757*i),f=h*.062;g.fillStyle='#fff';g.font=`500 ${f}px Barlow,Arial,sans-serif`;g.textBaseline='middle';
 const t=(q,x,y,al='left',mx)=>{g.textAlign=al;g.fillText(q,x*w,y,mx)};
 if(m.k=='pos'){t('– POSITION SETUP MODE –',.5,Y(0),'center');const n=x=>String(x).padStart(2,'0');t(`C${n(s.cam)}-P${n(s.pos)}`,.91,Y(1.1),'right');return}
 const S=RM[m.k];t(S.t,.5,Y(0),'center');rowsOf(s,m.k).forEach((i,n)=>{const y=Y(n+1+(S.gap&&n?1:0));if(n==m.i){g.strokeStyle='#fff';g.lineWidth=h*.006;g.beginPath();g.moveTo(w*.132,y-f*.45);g.lineTo(w*.158,y);g.lineTo(w*.132,y+f*.45);g.stroke()}
  if(s.chg[keyOf(s,i)])t('*',.168,y+f*.15);t(i.n+(i.to&&!i.nd?'..':''),.206,y);if(i.v)t(valOf(s,i),S.vx,y,'left',w*(.985-S.vx))})}
const menuTabs=()=>{const W=(n,p,what,go)=>({n,p,what,go}),op=i=>(i.v.length>13?`${i.v[0]}, ${i.v[1]} to ${i.v.at(-1)}`:i.v.join(', ')).replace('1, 2 to 16','1 to 16')+`. Factory setting: ${i.d}`,
 T=(n,k,x)=>({n,p:RM[k].p,items:RM[k].r.map(i=>({n:i.n,what:[i.what,i.m?`Only in ${i.m} mode.`:'',i.w||''].filter(Boolean).join(' '),...(i.v?{opts:op(i)}:{}),p:i.p,go:i.id}))});
 return [{n:'Working the menu',p:26,items:[
  W('Open the menu',26,'Hold MENU for about 3 seconds. The menu shows on the monitor at MONITOR OUTPUT 1.','setup'),
  W('Move the cursor',26,'Tilt the PAN/TILT lever up or down. The cursor is the > in front of the item.','cu'),
  W('Open a screen',26,'Press SET. Items with two dots at the end have another screen under them.','cu'),
  W('Change a value',26,'Tilt the lever to the left for a lower value and to the right for a higher one. A star shows that the value has changed.','pts'),
  W('Go back and leave',[26,28],'Press MENU to go to the screen above, and from the main menu to the normal picture.','setup'),
  W('While the menu shows',26,'AUTO SEQUENCE and AUTO PAN stop, alarms are ignored and the CAMERA SW input does not work.')]},
 T('Main menu','setup'),T('Control unit','control'),T('Option','option'),{...T('Camera selection','camsel'),items:[{n:'CAMERA 1 to CAMERA 8',what:RMI.cs1.what+' Only in A mode. '+RMI.cs1.w,opts:'AUTO, ENABLE, DISABLE. Factory setting: AUTO',p:29,go:'cs1'}]},T('Factory setting','factory'),T('Data I/O','dio'),T('Input assignment','assign'),T('Alarm','alarm'),T('Auto sequence','seq')]};
