// The menu display of the MFR-6000 main unit, drawn after the screen pictures on pages 36 to 43 of its operation manual, in their 320 x 120 pixels.
// MFR_LCD(ctx,w,h,state) paints it, MFR_PANEL is the working part: STATUS, CANCEL and CONTROL (turn, press). Used by the 3D model and by the menu copy.
const MFR_ICONS=['INFO','MFR-LAN','PC-LAN','SLOT','POWER','TEMPERATURE','FAN','VERSION','SETTING','ALARM'],MFR_SLOTS=[...Array.from({length:16},(_,i)=>'INPUT'+(i+1)),...Array.from({length:16},(_,i)=>'OUTPUT'+(i+1))];
const MFR_START=()=>({icon:0,page:'INFO',sel:0,slot:0,ex:0,v:{BRIGHTNESS:12,CONTRAST:13},cards:MFR_SLOTS.map((s,i)=>i==4?'off':'on'),cpu:1,ps2:1,alarm:0,dark:0,msg:'',msgKind:'',val:12});
function MFR_LCD(c,w,h,s){
 s=s?.lcd||MFR_START();c.save();c.setTransform(1,0,0,1,0,0);if(s.dark){c.fillStyle='#030507';c.fillRect(0,0,w,h);c.restore();return}c.scale(w/320,h/120);
 const R=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)},WH='#ffffff',GR='#8cff7c',YE='#ffef60',RE='#ff6a5c',GY='#9a9a9a',AR='#9ff4ff';
 const T=(t,x,y,f=WH,z=14,o={})=>{c.font='500 '+z+'px "Noto Sans","Open Sans",Arial,sans-serif';c.textAlign=o.al||'left';c.textBaseline='alphabetic';c.lineJoin='round';c.lineWidth=2.4;c.strokeStyle='rgba(16,24,34,.85)';const m=o.max||320-x;c.strokeText(t,x,y,m);c.fillStyle=f;c.fillText(t,x,y,m)};
 R(0,0,320,120,'#404040');R(0,25,320,95,'#3d4a6b');
 for(let i=0;i<10;i++){const x=4+i*26,on=i==s.icon,al=i==9&&s.alarm;if(on){R(x-1,0,26,26,'#1f2344');R(x,1,24,25,'#3d4a6b')}else R(x,2,24,22,'#969696');MFR_ICON(c,i,x+12,13.4,on?WH:al?'#ffb500':'#2a2a2a',on?'#3d4a6b':'#969696',al)}
 const arrow=(x,y,d,z=5)=>{c.strokeStyle='#1d2a3c';for(const lw of [4.4,2.2]){c.lineWidth=lw;c.lineCap='butt';if(lw<3)c.strokeStyle=AR;c.beginPath();c.moveTo(x-d*z*.45,y-z);c.lineTo(x+d*z*.45,y);c.lineTo(x-d*z*.45,y+z);c.stroke()}};
 const top=!s.deep;if(top){if(s.icon>0)arrow(4+s.icon*26-1,13,-1);if(s.icon<9)arrow(4+s.icon*26+25,13,1)}
 const P=s.page,head=P=='SETTING'?'SETTING':P=='SLOT'?'STATUS > SLOT > '+MFR_SLOTS[s.slot].replace('PUT',''):MFR_ICONS.includes(P)?'STATUS > '+P:P=='VALUE'?(s.ask?'SETTING > FRONT DISPLAY':'SETTING'):P=='DISPLAY OFF'?'SETTING > FRONT DISPLAY':'SETTING > '+P;
 R(3,39,314,79,'#1d4a5e');R(4,40,312,77,'#00679b');T(head,4,37,WH,12);
 const Y=i=>54+15*i,rows=(L,x)=>L.forEach(([a,b,f],i)=>{T(a,10,Y(i),WH,14,{max:x-14});T(b,x,Y(i),f||GR)}),N='NORMAL';
 const net=(L)=>L.forEach(([a,b,v],i)=>{const y=52+12*i+(i>=L.length/2?(L.length==6?2:14):0);if(a)T(a,10,y,WH,12);T(b,60,y,WH,12,{max:90});T(v,155,y,GR,12)});
 const ask=(a,b,x=150)=>{R(7,75,306,34,'#4380c0');T(a,10,90,WH,14,{max:x-14});T(b,x,90,YE,14,{max:312-x});const e=s.ex;T('CANCEL',60,105,e?WH:YE);T('EXECUTE',190,105,e?YE:WH);e?arrow(181,100,-1,4.6):arrow(120,100,1,4.6)};
 if(P=='INFO')rows([['SYSTEM FORMAT','1080 / 60i / BB'],['SERIAL PORT','RS-422'],['CPU2 READY','YES'],['ACTIVE CPU','CPU'+s.cpu],['CROSSPOINTS',N]],140);
 if(P=='MFR-LAN')net([['CPU1','IP ADDRESS','192.168.1.10'],['','SUBNET MASK','255.255.255.0'],['CPU2','IP ADDRESS','192.168.1.11'],['','SUBNET MASK','255.255.255.0']]);
 if(P=='PC-LAN')net([['CPU1','IP ADDRESS','192.168.0.12'],['','SUBNET MASK','255.255.255.0'],['','GATEWAY','192.168.0.1'],['CPU2','IP ADDRESS','192.168.0.13'],['','SUBNET MASK','255.255.255.0'],['','GATEWAY','192.168.0.1']]);
 if(P=='SLOT'){R(7,50,124,60,'#5a5a5a');const G='#86ff86';R(20,52.5,20,6.5,G);R(10.4,52.5,2.4,14,G);R(14.6,52.5,2.4,14,G);R(10,69.6,7.4,10,G);R(8,85,122,3.6,G);R(10,93,7.4,11,s.ps2?G:'#888');
  for(let r=0;r<2;r++)for(let i=0;i<16;i++){const q=i<4?(r?15:7)-i:i<12?16+(r?15:7)-(i-4):(r?11:3)-(i-12),x=19.6+i*7,y=r?90.6:63.6,on=s.cards[q]=='on';R(x,y,5.8,r?18.6:18.8,on?G:'#888');if(q==s.slot&&s.deep){c.strokeStyle=YE;c.lineWidth=1.6;c.strokeRect(x-.4,y-.4,6.6,19.6)}}
  const st=s.cards[s.slot];if(st=='on')[['TYPE',s.slot<16?'MFR-9SDI12G':'MFR-9SDO12G'],['FPGA','01.00.00'],['POWER',N],['TEMP.',N]].forEach(([a,b],i)=>{T(a,140,Y(i),WH,14,{max:56});T(b,200,Y(i),GR,14,{max:114})});else T(st=='off'?'INACTIVE(SHUTDOWN)':'NOT INSTALLED',140,Y(0),GY,14,{max:172})}
 const two=(L,M)=>{L.forEach(([a,b,f],i)=>{T(a,10,Y(i),WH,14,{max:57});T(b,70,Y(i),f||GR)});M()};
 if(P=='POWER')two([['CPU1',N],['CPU2',N],['MATRIX',N],['FRONT',N],['REAR1',N]],()=>{T('REAR2',160,Y(4));T(N,230,Y(4),GR);[['PS1','AC',N],['','DC',N],['PS2','AC',s.ps2?(s.alarm?'POWER OFF':N):'NOT INST.'],['','DC',s.ps2?(s.alarm?'POWER OFF':N):'NOT INST.']].forEach(([a,b,v],i)=>{if(a)T(a,160,Y(i));T(b,200,Y(i));T(v,230,Y(i),v==N?GR:v=='POWER OFF'?RE:GY,14,{max:84})})});
 if(P=='TEMPERATURE')two([['CPU1',N],['CPU2',N],['MATRIX',N],['FRONT',N],['REAR1',N]],()=>[['PS1',0],['PS2',1],['REAR2',4]].forEach(([a,i])=>{T(a,160,Y(i));T(N,210,Y(i),GR)}));
 if(P=='FAN')for(let i=0;i<5;i++){T(i?String(i+1):'REAR 1',57,Y(i),WH,14,{al:'right',max:60});T(N,70,Y(i),GR);const b=['REAR 6','7','PS1','PS2'][i];if(b){T(b,208,Y(i),WH,14,{al:'right',max:60});T(N,220,Y(i),GR)}}
 if(P=='VERSION')[['CPU1','FW','01.00.09','FPGA','02.00.02'],['CPU2','FW','01.00.09','FPGA','02.00.02'],['MATRIX','FPGA','01.00.05','CPLD','01.00.00'],['FRONT','FPGA','01.00.05'],['REAR','CPLD1','01.00.00','CPLD2','01.00.00']].forEach(([a,b,v,d,w],i)=>{T(a,10,Y(i));T(b,80,Y(i),WH,14,{max:46});T(v,130,Y(i),GR);if(d){T(d,200,Y(i),WH,14,{max:47});T(w,250,Y(i),GR,14,{max:64})}});
 if(P=='ALARM')rows([['POWER',s.alarm?'PS2':N,s.alarm?RE:GR],['TEMPERATURE',N],['FAN',N],['CPU2',N],['CROSSPOINTS',N]],140);
 if(P=='SETTING')MFR_SET.forEach((t,i)=>{const x=i%2?170:10,y=Y(i>>1),f=s.deep&&s.sel==i?YE:WH;MFR_MARK(c,i,x+5.5,y-5,f);T(t,x+15,y,f,14,{max:142})});
 if(P=='SWAP ACTIVE CPU'){rows([['ACTIVE CPU','CPU'+s.cpu],['READY FOR SWAP','YES']],170);ask('SWAP ACTIVE CPU','CPU'+s.cpu+' → CPU'+(3-s.cpu),170)}
 if(P=='SLOT SHUTDOWN'){const st=s.cards[s.slot];rows([['TARGET SLOT',MFR_SLOTS[s.slot]],['CURRENT STATUS',st=='on'?'ON ('+(s.slot<16?'MFR-9SDI12G':'MFR-9SDO12G')+')':st=='off'?'SHUTDOWN':'NOT INSTALLED',st=='on'?GR:GY]],140);if(s.ask)ask('CHANGE STATE',st=='on'?'POWER ON → SHUTDOWN':'SHUTDOWN → POWER ON',130);else{c.font='500 14px "Noto Sans","Open Sans",Arial,sans-serif';if(s.slot<31)arrow(140+c.measureText(MFR_SLOTS[s.slot]).width+9,Y(0)-5,1,4.6);if(s.slot>0)arrow(134,Y(0)-5,-1,4.6)}}
 if(P=='POWER SUPPLY 2'){T('POWER SUPPLY 2 SETTING',10,Y(0),WH,14,{max:184});T(s.ps2?'INSTALLED':'NOT INSTALLED',200,Y(0),s.ps2?GR:GY,14,{max:114});ask('CHANGE SETTING',s.ps2?'INST. → NOT INST.':'NOT INST. → INST.',160)}
 if(P=='FRONT DISPLAY')[['BRIGHTNESS',s.v.BRIGHTNESS],['CONTRAST',s.v.CONTRAST],['DISPLAY OFF','']].forEach(([a,b],i)=>{const f=s.sel==i?YE:WH;MFR_MARK(c,i<2?4+i:3,15.5,Y(i)-5,f);T(a,25,Y(i),f);if(b!=='')T(String(b).padStart(2,'0'),210,Y(i),GR)});
 if(P=='VALUE'){T(s.what,10,Y(0));const v=x=>String(x).padStart(2,'0');if(s.ask){T(v(s.val),210,Y(0),YE);ask('CHANGE SETTING',v(s.v[s.what])+' → '+v(s.val),190)}else{T(v(s.val),210,Y(0),GR);if(s.val>0)arrow(200,Y(0)-5,-1,4.6);if(s.val<15)arrow(236,Y(0)-5,1,4.6)}}
 if(P=='DISPLAY OFF'){T('CURRENT DISPLAY',10,Y(0));T('ON',190,Y(0),GR);ask('CHANGE SETTING','ON → OFF',190)}
 if(s.msg){R(112,25,206,13.6,s.msgKind=='red'?'#8a1d22':'#8a8420');T(s.msg,215,35.4,YE,10.4,{al:'center',max:198})}
 c.restore()}
const MFR_SET=['SWAP ACTIVE CPU','SLOT SHUTDOWN','POWER SUPPLY 2','FRONT DISPLAY'];
/* the ten icons of the bar */
function MFR_ICON(c,i,x,y,f,b,al){c.save();c.translate(x,y);c.fillStyle=c.strokeStyle=f;c.lineWidth=1.8;c.lineCap=c.lineJoin='round';const L=(...p)=>{c.beginPath();p.forEach(([a,d],j)=>j?c.lineTo(a,d):c.moveTo(a,d));c.stroke()},B=(a,d,w,h)=>c.fillRect(a,d,w,h),C=(a,d,r)=>{c.beginPath();c.arc(a,d,r,0,7);c.fill()};
 if(i==0){C(0,0,9.6);c.fillStyle=b;c.font='italic 700 16px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('i',-.4,.8)}
 if(i==1){B(-9,5,18,1.8);B(-3,3,6,5.4);B(-2.4,-7,4.8,7);B(-.9,-1,1.8,6);B(-9.6,3.4,2,4.6);B(7.6,3.4,2,4.6)}
 if(i==2){c.strokeRect(-6.6,-8.6,13.2,8.8);B(-4,1.4,8,1.6);B(-.9,2,1.8,4);B(-9,6.2,18,1.8);B(-3,4.8,6,4.4);B(-9.6,5,2,4);B(7.6,5,2,4)}
 if(i==3){for(const s of [-1,1]){c.save();c.scale(s,1);c.lineWidth=2.6;L([-2.6,-8],[-8.4,-8],[-8.4,8],[-2.6,8]);L([-2.6,-8],[-2.6,-4]);L([-2.6,8],[-2.6,4]);c.lineWidth=2;L([-6.4,0],[-1.6,0]);L([-3.6,-2.4],[-1.4,0],[-3.6,2.4]);c.restore()}}
 if(i==4){B(-4.6,-9,2.4,6);B(2.2,-9,2.4,6);c.beginPath();c.moveTo(-8,-3.4);c.lineTo(8,-3.4);c.lineTo(8,-1);c.quadraticCurveTo(6.6,-.6,6,1);c.quadraticCurveTo(4,5,0,5);c.quadraticCurveTo(-4,5,-6,1);c.quadraticCurveTo(-6.6,-.6,-8,-1);c.fill();B(-1.2,4,2.4,5.4)}
 if(i==5){c.lineWidth=2;c.beginPath();c.arc(0,-6,2.6,Math.PI,0);c.lineTo(2.6,1.4);c.arc(0,4.8,4.4,-.9,Math.PI+.9);c.lineTo(-2.6,-6);c.stroke()}
 if(i==6){for(let a=0;a<3;a++){c.save();c.rotate(a*2.094+.5);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-7,-3,-7,-9.6,-1,-9.6);c.bezierCurveTo(4,-9.6,4.6,-5.6,0,0);c.fill();c.restore()}C(0,0,2.6);c.fillStyle=b;C(0,0,1.2)}
 if(i==7){B(-6.4,-6.4,12.8,12.8);for(let a=-5.4;a<6;a+=2.7){B(a-.6,-9.4,1.3,2.2);B(a-.6,7.2,1.3,2.2);B(-9.4,a-.6,2.2,1.3);B(7.2,a-.6,2.2,1.3)}}
 if(i==8)for(const [a,d,r] of [[-3.6,-3.4,4],[4,3.8,4]]){C(a,d,r);for(let q=0;q<8;q++){c.save();c.translate(a,d);c.rotate(q*.785);B(-1,-r-1.8,2,2.6);c.restore()}c.fillStyle=b;C(a,d,1.5);c.fillStyle=f}
 if(i==9){c.beginPath();c.moveTo(0,-8.6);c.lineTo(9.4,8);c.lineTo(-9.4,8);c.closePath();c.fill();c.stroke();c.fillStyle=al?'#fff7c8':b;B(-1.1,-4,2.2,6.4);B(-1.1,4,2.2,2.2)}
 c.restore()}
/* small marks before the items of the SETTING pages */
function MFR_MARK(c,i,x,y,f){c.save();c.translate(x,y);c.strokeStyle=c.fillStyle=f;c.lineWidth=1.3;if(i==0){for(const s of [1,-1]){c.save();c.scale(s,s);c.beginPath();c.moveTo(-5,-.6);c.lineTo(-5,-3);c.lineTo(3.4,-3);c.moveTo(1.4,-5);c.lineTo(3.8,-3);c.lineTo(1.4,-1);c.stroke();c.restore()}}else if(i==1){c.fillRect(-5,-5,4.6,4.6);c.fillRect(.4,.4,4.6,4.6);c.beginPath();c.moveTo(-1.4,3.4);c.lineTo(-4.6,4.6);c.moveTo(1.6,-3.4);c.lineTo(4.6,-4.6);c.stroke()}else if(i==2){c.strokeRect(-5,-4,10,8);c.fillRect(-2.6,-1.6,1.3,3);c.fillRect(1.3,-1.6,1.3,3)}else if(i==3){c.strokeRect(-5,-4,10,8);c.beginPath();c.moveTo(-3,2.4);c.lineTo(-3,-2);c.lineTo(2.6,-2);c.closePath();c.fill()}else{c.beginPath();c.arc(0,0,2.5,0,7);i==4?c.stroke():c.fill();for(let q=0;q<8;q++){c.save();c.rotate(q*.785);c.fillRect(-.6,-5.6,1.2,1.6);c.restore()}}c.restore()}
/* working part: key is status, cancel, left, right or press */
function MFR_PANEL(s,key,done){const top=i=>{s.icon=i;s.page=MFR_ICONS[i];s.deep=0;s.ask=0;s.ex=0;s.sel=0};if(s.busy)return;
 if(s.dark){if(key=='cancel'){s.dark=0;s.page='FRONT DISPLAY';s.sel=2;s.ask=0}return}
 const run=f=>{s.busy=1;s.msg='Now Executing…';s.msgKind='red';done&&done(()=>{s.busy=0;s.msg='';f()})},d=key=='right'?1:key=='left'?-1:0;
 if(key=='status')return top(0);
 if(key=='cancel'){if(!s.deep)return;if(MFR_ICONS.includes(s.page))return top(s.icon);if(s.ask&&s.page!='SWAP ACTIVE CPU'&&s.page!='POWER SUPPLY 2'&&s.page!='DISPLAY OFF'){s.ask=0;s.ex=0;return}if(s.page=='VALUE'||s.page=='DISPLAY OFF'){s.sel=s.page=='VALUE'?+(s.what=='CONTRAST'):2;s.page='FRONT DISPLAY';s.ask=0;s.ex=0;return}s.sel=Math.max(0,MFR_SET.indexOf(s.page));s.page='SETTING';s.ask=0;s.ex=0;return}
 if(!s.deep){if(d)return top(Math.max(0,Math.min(9,s.icon+d)));if(s.page=='SLOT'){s.deep=1}else if(s.page=='SETTING'){s.deep=1;s.sel=0}return}
 if(s.page=='SLOT'){if(d)s.slot=Math.max(0,Math.min(31,s.slot+d));else s.deep=0;return}
 if(s.page=='SETTING'){if(d)s.sel=Math.max(0,Math.min(3,s.sel+d));else{s.page=MFR_SET[s.sel];s.ex=0;s.ask=+(s.page=='SWAP ACTIVE CPU'||s.page=='POWER SUPPLY 2');s.sel=0}return}
 if(s.page=='FRONT DISPLAY'){if(d)s.sel=Math.max(0,Math.min(2,s.sel+d));else if(s.sel==2){s.page='DISPLAY OFF';s.ask=1;s.ex=0}else{s.what=['BRIGHTNESS','CONTRAST'][s.sel];s.val=s.v[s.what];s.page='VALUE';s.ask=0}return}
 if(s.ask){if(d){s.ex=d>0?1:0;return}const ex=s.ex;s.ex=0;const back=()=>{s.page='SETTING';s.ask=0};
  if(s.page=='VALUE'){const w=s.what,v=s.val,b=()=>{s.page='FRONT DISPLAY';s.sel=+(w=='CONTRAST');s.ask=0};return ex?run(()=>{s.v[w]=v;b()}):b()}
  if(s.page=='DISPLAY OFF'){const b=()=>{s.page='FRONT DISPLAY';s.sel=2;s.ask=0};return ex?run(()=>{b();s.dark=1}):b()}
  if(s.page=='SLOT SHUTDOWN'){return ex?run(()=>{s.cards[s.slot]=s.cards[s.slot]=='on'?'off':'on';s.ask=0}):(s.ask=0)}
  if(s.page=='SWAP ACTIVE CPU'){s.sel=0;return ex?run(()=>{s.cpu=3-s.cpu}):back()}
  if(s.page=='POWER SUPPLY 2'){s.sel=2;return ex?run(()=>{s.ps2=+!s.ps2;if(!s.ps2)s.alarm=0}):back()}return}
 if(s.page=='SLOT SHUTDOWN'){if(d)s.slot=Math.max(0,Math.min(31,s.slot+d));else if(s.cards[s.slot]){s.ask=1;s.ex=0}return}
 if(s.page=='VALUE'){if(d)s.val=Math.max(0,Math.min(15,s.val+d));else{s.ask=1;s.ex=0}}}
