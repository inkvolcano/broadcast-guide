/* Sony RM-IP10: what the buttons do, as a small state machine. Source: Operating Instructions 4-450-997-17(1), pages 5 to 21.
   ui.html (menu.html) draws the buttons, and the lights of the 3D model use look(). */
const SPD=[['04h (4)','1','1.3'],['0Ah (10)','2.2','3.4'],['0Dh (13)','4.8','5.4'],['10h (16)','11','11.6'],['13h (19)','23.3','23.9'],['16h (22)','43','43.4'],['18h (24)','60','60']],
LIM=[['0Ch (12)','3.5','4.4'],['0Eh (14)','6.4','6.7'],['10h (16)','11','11.6'],['12h (18)','18.3','18.6'],['14h (20)','29','29.2'],['16h (22)','43','43.4'],['18h (24)','60','60']],
D1=[['Serial or LAN','Serial (RS-232C or RS-422)','LAN',9],['RS-232C or RS-422','RS-422','RS-232C',9],['Speed of the serial connection','38,400 bps','9,600 bps',9],['Function of TALLY/CONTACT, first switch','','',9],['Function of TALLY/CONTACT, second switch','','',9],['Numbers on TALLY/CONTACT','EXPAND: the seven pins together make one number, up to 112','STD: each pin is one camera, 1 to 7',10],['What LOCK does, first switch','','',11],['What LOCK does, second switch','','',11]],
D2=[['Light in the buttons (PANEL LIGHT)','The camera and position buttons light green','No light',11],['Joystick left and right (L/R DIRECTION)','Reversed','Normal',11],['What the BRIGHT control does in MANUAL','Iris and gain','Iris only',11],['ALL POSITION','A position in group 15 or 16 moves all 14 cameras of those groups, one after another. LAN only','Only the chosen camera moves',11],['Tally lamp on the camera','Stays off in the tally modes','Lights. This is the setting that the manual asks for',11],['Not used','Leave it OFF','Leave it OFF',11],['Not used','Leave it OFF','Leave it OFF',11],['Setting update mode','For RM-IP Setup Tool','Normal use',11]],
TAL=[['NORMAL TALLY','A number that comes in selects that camera, and its button flashes red and yellow',9],['ON AIR TALLY','A number that comes in turns that camera button red. The selection stays yours',10],['CONTACT','The number of the camera you select goes out',10],['CONTACT (TALLY)','The number of the camera you select goes out, and its tally lamp lights',10]],
LOCKS=[[0,2],[0,1],[0,3],[0,1,2,3]],/* index = switch 7 + 2 x switch 8 ; bit 1 = joystick part, bit 2 = knob part */
MODEPOS=['Automatic (factory setting)','','','','','','','BRC-Z700','BRC-Z330','BRC-H900','BRC-X1000, H800, H780','BRC-X400, X401, SRG-X400, 201M2, X120, HD1M2','','','',''],
HOLD=['reset','preset','shift','select','group','power'],HN={reset:'RESET',preset:'PRESET',shift:'SHIFT',select:'SELECT',group:'GROUP',power:'POWER'};
const S0=()=>({on:1,upd:0,d1:[0,0,0,0,0,0,0,0],d2:[1,0,0,0,0,0,0,0],a1:[0,0,0,0,0,0,0,0],a2:[1,0,0,0,0,0,0,0],held:{},long:0,cam:1,grp:1,pos:1,wb:0,auto:1,lock:0,cp:[1,1,1,1,1,1,1],saved:{},pick:'',fl:0,tin:0,msg:'Click a button. RESET, PRESET, SHIFT, SELECT, GROUP and POWER stay held until you click them again or finish the step.',p:[5]});
const say=(S,t,...p)=>{S.msg=t;S.p=p},lan=S=>!S.a1[0],talm=S=>S.a1[3]+2*S.a1[4],release=S=>{S.held={};S.long=0};
/* switches count from the next time the unit is turned on, except DIP 2 switches 1 and 2 */
const flip=(S,d,i)=>{const a=d==1?S.d1:S.d2;a[i]=a[i]?0:1;const x=(d==1?D1:D2)[i];let t=`DIP ${d} switch ${i+1} is ${a[i]?'ON':'OFF'}. `;
 if(d==1&&(i==3||i==4))t+=TAL[S.d1[3]+2*S.d1[4]].slice(0,2).join(': ')+'.';else if(d==1&&i>5)t+=lockText(S.d1[6]+2*S.d1[7]);else t+=x[0]+': '+x[a[i]?1:2]+'.';
 if(d==2&&i<2){S.a2[i]=a[i]}else if(S.on)t+=' Turn the unit off and on to use it.';say(S,t,x[3])};
const lockText=i=>['LOCK turns the lock for the knobs on and off.','LOCK turns the lock for the joystick on and off.','LOCK turns both locks on and off.','LOCK goes to the next one each time: knobs, joystick, both, unlocked.'][i];
const main=S=>{if(S.on){S.on=0;S.pick='';S.upd=0;release(S);return say(S,'The unit is off.',9)}
 S.on=1;S.a1=[...S.d1];S.a2=[...S.d2];
 if(S.held.reset&&S.held.select){const d1=S.d1,d2=S.d2;Object.assign(S,S0(),{d1,d2,a1:[...d1],a2:[...d2]});return say(S,'Factory settings are back. On the real unit, let go of RESET and SELECT when the buttons flash green, and turn it off once. The DIP switches do not change.',21)}
 release(S);S.lock=0;if(S.a2[7]){S.upd=1;return say(S,'Setting update mode. All camera and position buttons flash green. Change the settings on the PC with RM-IP Setup Tool, and set this switch to OFF afterwards.',11,13)}
 say(S,'The unit starts. The buttons light yellow, green and red for one second each, and then you see the last position and camera. Do not touch the joystick while it starts.',17)};
const dead=S=>!S.on?(say(S,'The unit is off. Turn it on with the switch on the back.',9),1):S.upd?(say(S,'In setting update mode the buttons only flash. Set DIP 2 switch 8 to OFF and turn the unit off and on.',11,22),1):0;
const locked=(S,b)=>S.lock&b?(say(S,(b==1?'The JOYSTICK':'The KNOB')+' light is on, so this control is locked. Press LOCK to unlock it.',5),1):0;
const press=(S,k)=>{if(k=='main')return main(S);
 if(k=='long'){S.long=S.long?0:1;return say(S,S.long?'The next button is held for more than one second.':'Normal short press.',19)}
 if(HOLD.includes(k)&&!S.on){S.held[k]=S.held[k]?0:1;return say(S,S.held[k]?HN[k]+' is held. Turning the unit on with RESET and SELECT held brings the factory settings back.':HN[k]+' is released.',21)}
 if(dead(S))return;
 const h=S.held,add=h.shift?8:0;
 if(k!='shift'&&!/^[cn]\d/.test(k)&&S.pick)S.pick='';
 if(HOLD.includes(k)){
  if(k=='preset'&&h.reset){release(S);return say(S,'Stops the camera that is moving to a position.',19)}
  if(k=='power'&&h.reset){release(S);return say(S,lan(S)?'This gives addresses to cameras on a serial connection. Now the unit is set to LAN, so nothing happens. Set DIP 1 switch 1 to ON for serial.':'The unit finds the connected cameras and gives them the numbers 1 to 7, in the order in which they are connected.',7,15)}
  h[k]=h[k]?0:1;if(!h[k])return say(S,HN[k]+' is released.',7,8);
  for(const o of HOLD)if(o!=k&&o!='shift'&&!(o=='reset'&&k=='select')&&!(o=='select'&&k=='reset')&&k!='shift')h[o]=0;
  if((k=='select'||k=='group')&&!lan(S)){return say(S,HN[k]+' works only with a LAN connection. The unit is set to serial now.',7,8)}
  return say(S,{reset:'RESET is held. Now click a number to clear that position, or PRESET to stop a camera that is moving to a position.',preset:'PRESET is held. Now click a number to store the camera settings there.',shift:'SHIFT is held. The numbers are now 9 to 16.',select:'SELECT is held. Now click a number to choose that camera group. Hold SHIFT too for 9 to 16.',group:'GROUP is held. The lit number is the camera group you are using.',power:'POWER is held. Yellow cameras are on and green ones are in standby. Click a camera button to turn it on or off.'}[k],...{reset:[7,19],preset:[7,18],shift:[8],select:[8,14],group:[7],power:[8,18]}[k])}
 let m;
 if(m=k.match(/^n(\d)$/)){const n=+m[1]+add,g=S.grp+'.'+S.cam;S.pick='';
  if(h.preset){S.saved[g+'.'+n]=1;S.pos=n;release(S);return say(S,`The settings of the camera are stored in position ${n}. The button flashes until it is done. Click ${n} later to go back to it.`,18)}
  if(h.reset){delete S.saved[g+'.'+n];release(S);return say(S,`Position ${n} is cleared and has the factory setting again.`,7,19)}
  if(h.select){release(S);if(!lan(S))return say(S,'Camera groups work only with a LAN connection.',8);S.grp=n;return say(S,`Camera group ${n} is selected. The CAMERA buttons now work for the seven cameras of this group.`,8,14)}
  if(S.long){release(S);S.pick='speed'+n;return say(S,`All CAMERA buttons flash. Click one to choose how fast the camera moves to position ${n}.`,19)}
  release(S);S.pos=n;return say(S,(S.a2[3]&&lan(S)&&S.grp>14?`ALL POSITION is on, so the 14 cameras of groups 15 and 16 move to position ${n}, one after another.`:`The camera moves to position ${n}.`)+(n==1||S.saved[g+'.'+n]?'':' In this copy nothing is stored there yet.'),...(S.a2[3]&&S.grp>14?[11]:[19]))}
 if(m=k.match(/^c(\d)$/)){const n=+m[1];
  if(S.pick){const q=S.pick,t=(q=='limit'?LIM:SPD)[n-1];S.pick='';release(S);return say(S,(q=='limit'?`The fastest pan and tilt with the joystick is now ${t[1]} degrees per second on a BRC-Z700 or BRC-H900, and ${t[2]} on a BRC-Z330.`:`The camera now moves to position ${q.slice(5)} at ${t[1]} degrees per second on a BRC-Z700 or BRC-H900, and ${t[2]} on a BRC-Z330.`)+' Other cameras have their own values.',q=='limit'?20:19)}
  if(h.power){S.cp[n-1]=S.cp[n-1]?0:1;return say(S,`Camera ${n} is ${S.cp[n-1]?'on':'in standby'}.`,8,18)}
  release(S);S.cam=n;return say(S,`Camera ${n}${lan(S)?' of group '+S.grp:''} is selected. The joystick and the knobs work for this camera now.`+(talm(S)>1?` TALLY/CONTACT sends number ${outn(S)}.`:''),8,...(talm(S)>1?[10]:[]))}
 const lg=S.long,sh=h.shift;S.long=0;
 if(k=='lock'){const L=LOCKS[S.a1[6]+2*S.a1[7]],i=L.indexOf(S.lock),c=S.a1[6]&&S.a1[7]?[2,1,3,0][[2,1,3,0].indexOf(S.lock)+1]??2:L[i?0:1];S.lock=c;return say(S,'Held for more than one second. '+['Everything is unlocked.','The joystick, MENU and PAN-TILT RESET are locked.','The knobs, MODE, AUTO/MANUAL and ONE PUSH AF are locked.','The joystick part and the knob part are both locked.'][c],5,11)}
 if(k=='mode'){if(locked(S,2))return;S.wb=S.wb?0:1;return say(S,S.wb?'The upper two knobs now change red (R) and blue (B).':'The upper two knobs now change VALUE and BRIGHT.',5,6)}
 if(k=='auto'){if(locked(S,2))return;S.auto=S.auto?0:1;return say(S,S.auto?'The camera focuses by itself on what is in the middle of the picture.':'You focus by hand with the FOCUS knob, or once with ONE PUSH AF.',6)}
 if(k=='af'){if(locked(S,2))return;return say(S,S.auto?'This works only in MANUAL. Press AUTO/MANUAL first.':'The camera focuses once.',7)}
 if(k=='bl'){S.held={};return say(S,sh?'Spotlight compensation on or off. It makes the picture darker when a part of the subject is brightly lit.':'Backlight compensation on or off, for a subject with a bright background.',7)}
 if(k=='ptr'){if(locked(S,1))return;S.held={};if(sh&&lg){S.pick='limit';return say(S,'All CAMERA buttons flash. Click one to choose the highest speed of the joystick.',20)}return say(S,sh?'To limit the speed of the joystick, turn on "Hold longer than 1 second" as well.':'The pan and tilt of the camera go back to the start position.',sh?20:7)}
 if(k=='awb')return say(S,'The camera sets its white balance once. This works when the ONE PUSH white balance mode is chosen on the camera. The joystick does not work until it is done.',7);
 if(k=='menu'){if(locked(S,1))return;return say(S,'Press it for about one second. The menu of the camera opens on your monitor, goes back to the main menu, or closes.',7)}
 if(k=='stick'){if(locked(S,1))return;return say(S,'Press the top of the joystick for one or two seconds. Pan, tilt and zoom go back and the camera looks straight ahead.',7)}
};
const outn=S=>S.a1[5]&&lan(S)?(S.grp-1)*7+S.cam:S.cam;
const tally=(S,n)=>{S.tin=n;if(dead(S))return;const t=talm(S);if(t>1)return say(S,`TALLY/CONTACT is an output now. It sends number ${outn(S)}.`,10,11);if(!n)return say(S,'No number comes in. The camera that you selected stays selected.',10);
 if(!t){S.cam=n;return say(S,`Number ${n} comes in. Camera ${n} is selected by itself and its button flashes red and yellow.`,9,10)}say(S,`Number ${n} comes in. The button of camera ${n} lights red.`+(S.cam==n?' It is also the selected camera, so it flashes red and yellow.':''),10)};
/* what every light shows: '' off, g green, y yellow, o orange, r red, with f for flashing */
const look=S=>{const o={c:[],n:[],joy:0,knob:0,val:0,rb:0,auto:0,foc:0,up:0,lo:0,grp:0,pos:0};const b=S.on&&S.a2[0]?'g':'';for(let i=0;i<8;i++){if(i<7)o.c.push(b);o.n.push(b)}if(!S.on)return o;
 if(S.upd){o.c.fill('gf');o.n.fill('gf');return o}
 const h=S.held,sh=h.shift,n=h.group||h.select?(lan(S)?S.grp:0):S.pos;o.lo=sh?1:0;o.up=sh?0:1;o.grp=h.group&&lan(S)?1:0;o.pos=o.grp?0:1;if(n&&(n>8)==!!sh)o.n[(n-1)%8]='y';if(o.grp&&n>8){o.up=0;o.lo=1;o.n[(n-1)%8]='y'}
 if(S.pick)o.c.fill('yf');else if(h.power)S.cp.forEach((q,i)=>o.c[i]=q?'y':'g');else{o.c[S.cam-1]='y';if(S.tin&&talm(S)<2)o.c[S.tin-1]=S.tin==S.cam?'rf':'r'}
 o.joy=S.lock&1;o.knob=S.lock&2?1:0;o.val=!S.wb;o.rb=S.wb;o.auto=S.auto;o.foc=!S.auto;return o};
