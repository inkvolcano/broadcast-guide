/* Working copy of the RM-IP500 panel. Screens as drawn in the operating instructions, software 2.3. Shared by menu.html and the 3D model. */
const AF1=['BACKLIGHT','FLICKER','STATUS','CIZ','TELE CONV','MOD1-TRCE','MOD2-TRCE','DISPLAY',...[1,2,3,4,5,6,7,8,9].map(i=>'ASSIGN '+i),'FOCUS HLD','PTZ AUTO'],AF2=['DETAIL','KNEE','AE LEVEL','ND FILTER','P PROFILE','AUDIO LVL',...[1,2,3,4,5,6,7,8,9].map(i=>'ASSIGN '+i),'FOCUS HLD'];
const AEC=['MANUAL','SHUT Pri','IRIS Pri','GAIN Pri'],AE2=['ALL','ND+I+G','ND+I+S','ND+IRIS','ND+G+S','ND+GAIN','ND+SHT','ND','I+G+S','IRIS+GAIN','IRIS+SHT','IRIS','GAIN+SHT','GAIN','SHT'],ON=['OFF','ON'],SR=['STANDARD','REVERSE'],N5=['1','2','3','4','5'];
/* key: name, choices, factory value (undefined = comes from the camera), page, what it does */
const V={
 aec:['AE CONFIG',AEC,'MANUAL',73,'What you set by hand when AE is off. MANUAL: gain, shutter and iris. Not for the ILME-FR7. Afterwards press AE on and off again.'],
 ae2:['AE CONFIG2',AE2,'ALL',[42,73],'ILME-FR7 only: what the camera sets by itself when AE is on. ND is the filter, I the iris, G the gain, S the shutter.'],
 cpw:['CAM POWER',['EACH','ALL'],'EACH',74,'Which cameras the CAM POWER button turns on and off: this camera, or all cameras in the camera table.'],
 zoom:['ZOOM',['LEVER','JOYSTICK','BOTH'],'LEVER',74,'What you zoom with: the ZOOM lever, the ring on the joystick, or both.'],
 freq:['CAMERA FREQ',['59.94','50','23.98'],'59.94',74,'The frame rate that the shutter speeds on this screen belong to. Set the same as the camera.'],
 lcdb:['LCD BRIGHT',N5,'5',74,'Brightness of this screen.'],lamp:['LAMP DIMMER',N5,'5',74,'Brightness of the lit buttons.'],
 a1:['ASSIGN1',AF1,'BACKLIGHT',51,'Job of the ASSIGN 1 button.'],a2:['ASSIGN2',AF1,'FLICKER',51,'Job of the ASSIGN 2 button.'],a3:['ASSIGN3',AF1,'STATUS',51,'Job of the ASSIGN 3 button.'],
 a4:['ASSIGN4',AF2,'DETAIL',51,'Job of the ASSIGN 4 button.'],a5:['ASSIGN5',AF2,'KNEE',51,'Job of the ASSIGN 5 button.'],a6:['ASSIGN6',AF2,'AE LEVEL',51,'Job of the ASSIGN 6 button.'],
 ik:['IRIS KNOB',['IRIS','ND&CLEAR','ND FILTER'],'IRIS',[42,51],'What the IRIS knob does on a camera with a variable ND filter. On other cameras it always sets the iris.'],
 jp:['JOYSTICK PAN',SR,'STANDARD',74,'STANDARD: joystick to the right turns the camera to the right. REVERSE: the other way.'],jt:['JOYSTICK TILT',SR,'STANDARD',74,'STANDARD: joystick forward tilts the camera up. REVERSE: the other way.'],
 zl:['ZOOM LEVER',SR,'STANDARD',74,'Direction of the ZOOM lever.'],fd:['FOCUS DIAL',SR,'STANDARD',75,'STANDARD: clockwise focuses further away. REVERSE: closer.'],
 gs:['SETTING',['INPUT','OUTPUT'],'INPUT',75,'INPUT: the switcher tells this unit which camera is on air. OUTPUT: this unit tells other equipment which camera you selected.'],
 tm:['TALLY MODE',['NORMAL','ON AIR'],'NORMAL',[34,75],'NORMAL: the lamp lights and you also go to that camera. ON AIR: only the lamp lights.'],
 cs:['COMMAND SEL',['STANDARD','EXPAND'],'STANDARD',75,'STANDARD: one pin for each camera. EXPAND: the pins together make a binary number, so that all 100 cameras have their own.'],
 cl:['CAMERA LINK',['ON','OFF'],'ON',75,'Also turn the tally lamp on the camera on and off.'],
 baud:['BAUD RATE',['9600','38400'],'9600',[25,76],'Speed of the serial connection. Set the same as the cameras, then use APPLY.'],
 sens:['SENSITIVITY',N5,'5',78,'How strongly the joystick reacts. A higher number is stronger.'],
 exc:['EX-COMP',ON,,68,'Turns exposure compensation on or off.'],ael:['AE LEVEL',0,,68,'Makes the automatic exposure brighter or darker. Works with EX-COMP on.'],nd:['ND FILTER',['ND1','ND2','ND3','ND4'],,69,'ND1 is off. A higher number lets less light in. Only BRC-X1000, H800 and H780.'],
 wb:['WB MODE',['AUTO1_AWB','AUTO2_ATW','INDOOR','OUTDOOR','ONE PUSH','MANUAL','SODIUM'],,69,'How the camera sets its white balance. SODIUM only on SRG-XB25 and XP1. An ILME-FR7 has other choices: ATW, MEM.A T/T, MEM.A R/B and PRESET.'],
 rw:['R. WHITE',0,,69,'Red in the white balance. Works with WB MODE on MANUAL.'],bw:['B. WHITE',0,,69,'Blue in the white balance. Works with WB MODE on MANUAL.'],off:['OFFSET',0,,69,'Shifts the automatic white balance. Lower is more blue, higher is more red.'],
 abb:['ABB MODE',ON,,69,'Must be ON for the O.P.ABB button. BRC-H900 only.'],rb:['R. BLACK',0,,69,'Red in the dark parts.'],bb:['B. BLACK',0,,69,'Blue in the dark parts.'],mb:['M. BLACK',0,,69,'Black level.'],
 ds:['SETTING',ON,,69,'Turns detail correction on or off.'],dl:['LEVEL',0,,69,'Amount of detail correction. Works with SETTING on.'],
 ks:['SETTING',ON,,70,'Turns knee correction on or off. It keeps detail in very bright parts.'],km:['KNEE MODE',['AUTO','MANUAL'],,70,'AUTO finds the knee point by itself. MANUAL lets you set POINT and SLOPE.'],kp:['POINT',0,,70,'Knee point. Works with KNEE MODE on MANUAL.'],kl:['SLOPE',0,,70,'How strongly the bright parts are compressed.'],
 mx:['MATRIX',ON,,70,'Lets you change colours while white stays white.'],ms:['SELECT',['STD','HIGH SAT','FL LIGHT'],,70,'Built-in colour matrix.'],
 ps:['PRST SPEED',0,'24',[45,70],'Speed of the move to a stored position, for all positions. On an ILME-FR7 with Speed Step on Extended, it counts double.'],ciz:['CIZ',ON,,70,'Clear Image Zoom.'],tc:['TELE CONV',ON,,70,'Makes the picture two times larger.']
};
const LIST={OPER:['OPERATION',[['EXPOSURE','EXPO'],['WHITE','WHITE'],['BLACK','BLACK'],['DETAIL','DETAIL'],['KNEE','KNEE'],['MATRIX','MATRIX'],['PRESET',0],['OTHER','OTHER']],68],TOP:['TOP MENU',[['OPERATION','OPER'],['CONFIG','CONF'],['AUTO IP SETUP','AIP'],['MAINTENANCE','MAIN']],13],
 CONF:['CONFIG',[['RM SETUP','RMS'],['SW ASSIGN','SWA'],['DIRECTION','DIR'],['GPI I/O','GPI'],['LAN','LAN'],['SERIAL','SER']],73],AIP:['AUTO IP SETUP',[['SETUP IP','SIP'],['ASSIGN CAM','ASC'],['CLEAR TABLE','CLR'],['SWAP CAM','SWP'],['MANUAL','MAN'],['CAMERA TABLE','TAB']],76],MAIN:['MAINTENANCE',[['MODEL INFO','INFO'],['UPDATE MODE','UPD'],['RESET','RST'],['JOYSTICK','JOY']],77]};
const PAGE={RMS:['RM SETUP',['aec','ae2','cpw','zoom','freq','lcdb','lamp'],73],SWA:['SW ASSIGN',['a1','a2','a3','a4','a5','a6','ik'],51],
 /* not drawn in the manual */
 EXPO:['EXPOSURE',['exc','ael','nd'],68,1],WHITE:['WHITE',['wb','rw','bw','off'],69,1],BLACK:['BLACK',['abb','rb','bb','mb'],69,1],DETAIL:['DETAIL',['ds','dl'],69,1],KNEE:['KNEE',['ks','km','kp','kl'],70,1],MATRIX:['MATRIX',['mx','ms'],70,1],OTHER:['OTHER',['ps','ciz','tc'],70,1],
 DIR:['DIRECTION',['jp','jt','zl','fd'],74,1],GPI:['GPI I/O',['gs','tm','cs','cl'],75,1],JOY:['JOYSTICK',['sens'],78,1]};
const UP={OPER:'TOP',CONF:'TOP',AIP:'TOP',MAIN:'TOP',RMS:'CONF',SWA:'CONF',DIR:'CONF',GPI:'CONF',LAN:'CONF',SER:'CONF',SIP:'AIP',ASC:'AIP',CLR:'AIP',SWP:'AIP',MAN:'AIP',TAB:'AIP',INFO:'MAIN',UPD:'MAIN',RST:'MAIN',JOY:'MAIN',EXPO:'OPER',WHITE:'OPER',BLACK:'OPER',DETAIL:'OPER',KNEE:'OPER',MATRIX:'OPER',OTHER:'OPER'};
const S0=()=>{const v={};for(const k in V)v[k]=V[k][2];return{v,on:1,mode:'rm',at:'TOP',c:0,pend:null,ex:{},cif:'LAN',lan:[192,168,0,10,255,255,255,0,0,0,0,0],sip:[192,168,0,1,192,168,0,254],ag:[1,1],sw:[[1,1],[1,1]],mn:[[1,1],[1,1]],clr:0,tab:[1,0,1],ask:null,yes:0,cam:1,grp:1,act:{c:1,l:1,p:1,j:1},dr:1,num:'',prst:'TRACE',rec:0,ae:0,af:1,bars:0,pow:1,tg:{},fn:null,note:'',upd:0,tin:0,blink:'',msg:'Turn SELECT to move the arrow and press it to open a line. Then turn VALUE to change something.',p:[13,14]}};
const p2=n=>String(n).padStart(2,'0'),p3=n=>String(n).padStart(3),ipl=(a,i,c)=>[0,1,2,3].map(k=>(c==i+k?'→':k?' ':'')+p3(a[i+k])).join('.').replace(/^(?!→)/,' ');
/* the page that is open: text rows, places of the arrow, and what each place does */
function scr(S){
 const at=S.at,T=s=>'<'+s+'>',ex=(k,n)=>({n,x:k});
 if(S.ask){const re=S.ask=='ser'||S.ask=='rst';return{r:[T('CONFIRM EXECUTION'),' CONFIRM    : '+(S.yes?'YES':'NO'),'','',...(re?[' REBOOT SYSTEM','  AFTER CONFIRMATION']:[])],i:[{r:1,k:'yes',w:14}],p:({lan:16,sip:19,asc:20,clr:20,swp:21,man:21,ser:25,rst:62})[S.ask]}}
 if(LIST[at]){const [t,l,p]=LIST[at],r=[T(t),...l.map(x=>' '+x[0])];if(at=='CONF')r.push(' CONTROL I/F: '+S.cif);return{r,i:l.map((x,j)=>({r:j+1,to:x[1]})),p,tall:at=='OPER'}}
 if(PAGE[at]){const [t,l,p,nd]=PAGE[at],w=at=='SWA'?10:11;return{nd,t,r:[T(t),...l.map(k=>' '+V[k][0].padEnd(w)+':'+(val(S,k)??''))],i:l.map((k,j)=>({r:j+1,v:k,w:w+2})),p}}
 const E=(k,n,w=11)=>' '+n.padEnd(w)+': '+(S.ex[k]?'EXEC':'NOT EXEC');
 if(at=='LAN')return{r:[T('LAN'),...['IP','SM','GW'].map((n,j)=>' '+n+':'+ipl(S.lan,j*4,S.c)),E('lan','APPLY'),'','',' MAC:xx-xx-xx-xx-xx-xx'],i:[...S.lan.map((_,j)=>({r:1+(j>>2),oct:['lan',j]})),{r:4,x:'lan',w:14}],p:[15,16]};
 if(at=='SIP')return{r:[T('SETUP IP'),' [FROM]',' IP:'+ipl(S.sip,0,S.c),' [TO]',' IP:'+ipl(S.sip,4,S.c),E('sip','SETUP IP')],i:[...S.sip.map((_,j)=>({r:j<4?2:4,oct:['sip',j]})),{r:5,x:'sip',w:14}],p:[18,19]};
 if(at=='ASC')return{r:[T('ASSIGN CAM'),' [FROM]',' GROUP NUM  : '+p2(S.ag[0]),' CAMERA NUM : '+p2(S.ag[1]),E('asc','KEEP IP')],i:[{r:2,num:['ag',0]},{r:3,num:['ag',1]},{r:4,x:'asc',w:14}],p:[19,20]};
 if(at=='SWP')return{r:[T('SWAP CAM'),' CAMERA A   : '+S.sw[0].map(p2).join('-'),'  IP: :','  MAC:xx-xx-xx-xx-xx-xx',' CAMERA B   : '+S.sw[1].map(p2).join('-'),'  IP: :','  MAC:xx-xx-xx-xx-xx-xx',E('swp','SWAP A<=>B')],i:[{r:1,cam:['sw',0]},{r:4,cam:['sw',1]},{r:7,x:'swp',w:14}],p:[20,21]};
 if(at=='MAN')return{r:[T('MANUAL'),' [CURRENT]',' CAMERA     : '+S.mn[0].map(p2).join('-'),' IP:',S.clr?' [CLEAR]':' [CHANGE]',' CAMERA     : '+S.mn[1].map(p2).join('-'),' IP:',E('man','MANUAL SET')],i:[{r:2,cam:['mn',0]},{r:4,clr:1},{r:5,cam:['mn',1]},{r:7,x:'man',w:14}],p:21};
 if(at=='TAB')return{r:[T('CAMERA TABLE'),' GROUP NUM  : '+p2(S.tab[0])+'-'+(S.tab[1]?'UPPER':'LOWER'),' CAM INFO   : '+(S.tab[2]?'MAC ADD':'IP ADD'),...[1,2,3,4,5].map(i=>'  '+p2(i+S.tab[1]*5)+':'+(S.tab[2]?'xx-xx-xx-xx-xx-xx':''))],i:[{r:1,tab:0},{r:2,tab:2}],p:[21,22]};
 if(at=='SER')return{r:[T('SERIAL'),' BAUD RATE  : '+S.v.baud,E('ser','APPLY')],i:[{r:1,v:'baud',w:14,now:1},{r:2,x:'ser',w:14}],p:25};
 if(at=='UPD')return{r:[T('UPDATE MODE'),' UPDATE MODE :'+(S.updp??(S.upd?'ON':'OFF')),'','',S.upd?'   PASSWORD:XXXXXXXX':''],i:[{r:1,upd:1,w:14}],p:[28,77]};
 if(at=='CLR')return{nd:1,t:'CLEAR TABLE',r:['',' CLEAR TABLE:'+(S.ex.clr?'EXEC':'NOT EXEC')],i:[{r:1,x:'clr'}],p:20};
 if(at=='RST')return{nd:1,t:'RESET',r:['',' RESET ALL  :'+(S.ex.rst?'EXEC':'NOT EXEC')],i:[{r:1,x:'rst'}],p:62};
 if(at=='INFO')return{nd:1,t:'MODEL INFO',r:['',' MODEL      :RM-IP500',' S/NO       :(serial number)',' VERSION    :(software version)'],i:[],p:77};
}
const val=(S,k)=>S.pend&&S.pend[0]==k?S.pend[1]:S.v[k];
/* what the LCD shows: rows, highlighted parts [row, from, length] */
function lcdView(S){
 if(!S.on)return{r:[],inv:[],foot:'',off:1};
 const inv=[],foot=()=>{let s='PRST:'+S.prst;if(S.rec){inv.push([-1,s.length+1,3]);s+=' REC'}if(S.note){s=S.note;inv.length=0;inv.push([-1,0,s.length])}if(S.num&&!S.note){s=s.padEnd(24-S.num.length)+S.num;if(S.numh)inv.push([-1,24-S.num.length,S.num.length])}return s};
 if(S.mode=='cam')return{r:[],inv,foot:''};
 if(S.mode=='fn')return{nd:1,t:S.fn[0],r:['',' '+S.fn[0]+':(value from the camera)'],p:59,foot:foot()};
 if(S.mode=='stat')return{r:['',' IRIS       : F16',' GAIN       : 33dB',' SHUTTER    : 1/10000',' ZOOM       : ■■□□□□□□○'],inv,foot:foot()};
 const s=scr(S),r=s.r.slice(),it=s.i[S.c];if(it&&!it.oct){r[it.r]='→'+r[it.r].slice(1);
  if(s.nd&&S.pend)inv.push([it.r]);else if((S.pend&&it.v)||S.updp!=null)inv.push([it.r,it.w-(it.v&&S.at!='SER'||it.upd?0:0),24])}
 return{nd:s.nd,t:s.t,r,inv,foot:foot(),p:s.p,tall:s.tall};
}
function drawLCD(c,W,H,S){
 const v=lcdView(S);c.fillStyle=v.off?'#6b6e6d':'#dfe5e0';c.fillRect(0,0,W,H);if(v.off)return;const ink='#15191a',n=v.tall?10:9,mx=W*.035,my=H*.035,cw=(W-2*mx)/24,rh=(H-2*my)/n;c.textBaseline='middle';
 const line=(s,r,h)=>{for(let i=0;i<Math.min(s.length,24);i++){const x=mx+i*cw,y=my+r*rh,on=h&&i>=h[1]&&i<h[1]+h[2]&&i<s.length;if(on){c.fillStyle=ink;c.fillRect(x-.5,y+rh*.04,cw+1,rh*.92)}c.fillStyle=on?'#dfe5e0':ink;const ch=s[i];if(ch=='■')c.fillRect(x+cw*.1,y+rh*.28,cw*.8,rh*.44);else if(ch=='□'||ch=='○'){c.strokeStyle=ink;c.lineWidth=Math.max(1,W/500);c.beginPath();ch=='○'?c.arc(x+cw/2,y+rh/2,cw*.42,0,7):c.rect(x+cw*.12,y+rh*.3,cw*.76,rh*.4);c.stroke()}else c.fillText(ch,x+cw/2,y+rh*.54)}};
 const mono=()=>{c.textAlign='center';c.font=`500 ${Math.min(rh*.8,cw*1.62)}px "DM Mono","Consolas","Menlo",monospace`};
 if(v.nd){ /* no drawing in the manual: a plain list, clearly not a copy of the screen */
  c.fillStyle='#c9cfca';c.fillRect(0,0,W,H);c.textAlign='left';const f=Math.min(H*.082,W*.048);c.fillStyle='#3a4142';c.font=`600 ${f*.82}px Barlow,Arial,sans-serif`;c.fillText('Sony does not draw this screen. Names from the list:',mx,H*.075);
  v.r.forEach((s,i)=>{if(!i||!s)return;const [a,...b]=s.slice(1).split(':'),y=H*(.09+i*.135)+f,cur=s[0]=='→',pe=v.inv&&v.inv.some(q=>q[0]==i);if(cur){c.fillStyle='#eef2ee';c.fillRect(mx*.5,y-f*.85,W-mx,f*1.7)}c.fillStyle=ink;c.font=`600 ${f}px Barlow,Arial,sans-serif`;c.fillText(a.trim(),mx,y);const b1=b.join(':').trim();c.font=`400 ${f}px Barlow,Arial,sans-serif`;const t=b1||'(from the camera)',x=mx+W*.36;if(pe){c.fillStyle=ink;c.fillRect(x-f*.2,y-f*.7,c.measureText(t).width+f*.4,f*1.4);c.fillStyle='#eef2ee'}c.fillText(t,x,y)});
  if(v.foot){mono();line(v.foot,n-1,(v.inv||[]).find(q=>q[0]==-1))}return}
 mono();v.r.forEach((s,r)=>line(s,r,v.inv.find(q=>q[0]==r)));if(v.foot)line(v.foot,n-1,v.inv.find(q=>q[0]==-1));
}
/* lamps: y yellow, b blue, g green, l lit (the manual gives no colour), r red */
function lamps(S){
 const L={};if(!S.on)return L;L.grp=S.cif=='LAN'?String(S.grp):'';if(S.upd){L.upd=1;return L}
 if(S.pow)L.power='g';if(S.bars)L.bars='y';for(const k in S.act)if(S.act[k])L['act'+k]='l';if(S.mode=='rm')L.rm='y';if(S.mode=='cam')L.camm='y';
 const c=S.v.aec,en={iris:c=='MANUAL'||c=='IRIS Pri',gain:c=='MANUAL'||c=='GAIN Pri',shut:c=='MANUAL'||c=='SHUT Pri'};if(!S.ae)for(const k in en)if(en[k])L[k]='b';if(S.mode=='fn')L[S.fn[1]]='y';
 for(const i of[1,2,3])if(S.tg[i])L['a'+i]='l';if(S.ae)L.ae='l';if(S.af)L.auto='y';if(S.dr)L.dr='y';if(S.blink)L[S.blink]=S.blink=='opaf'?'y':'r';
 const n=S.cif=='LAN'?10:7;for(let i=1;i<=n;i++)L['c'+i]=S.cam==i?'y':'b';if(S.tin&&S.v.gs=='INPUT')L['t'+S.tin]=1;return L}
const DONE={lan:'The unit restarts. The new network address works after that.',sip:'The unit gives addresses to the cameras it finds. Check the result in CAMERA TABLE.',asc:'The unit gives camera numbers, in the order of the IP addresses. Check the result in CAMERA TABLE.',clr:'The camera table is empty. You cannot get it back.',swp:'The two cameras have changed places. Check the result in CAMERA TABLE.',man:'The change is made. Check the result in CAMERA TABLE.',ser:'The unit restarts and now uses the serial connection.',rst:'The unit restarts with the factory settings.'};
const TIP={EXPOSURE:'Exposure compensation and ND filter.',WHITE:'White balance.',BLACK:'Black balance.',DETAIL:'Detail correction.',KNEE:'Knee: detail in very bright parts.',MATRIX:'Colour matrix.',PRESET:'This line is in the drawing on page 68, but the list of the menu does not have it. The manual does not say what it does.',OTHER:'Speed of stored positions, Clear Image Zoom and teleconvertor.',OPERATION:'Picture settings of the camera.',CONFIG:'Settings of this unit.','AUTO IP SETUP':'Find the cameras on the network and give them a number.',MAINTENANCE:'Version, access from a PC, factory settings and joystick sensitivity.','RM SETUP':'Exposure mode, zoom control, brightness of the screen and lamps.','SW ASSIGN':'Jobs of the ASSIGN buttons and the IRIS knob.',DIRECTION:'Reverse the joystick, ZOOM lever or FOCUS knob.','GPI I/O':'Tally from and to a switcher.',LAN:'Network address of this unit.',SERIAL:'Serial connection.','SETUP IP':'For a new network: gives addresses and numbers to cameras.','ASSIGN CAM':'For cameras that already have an address: gives them a number.','CLEAR TABLE':'Empties the list of cameras.','SWAP CAM':'Lets two cameras change places.',MANUAL:'Change the number or address of one camera, or remove it.','CAMERA TABLE':'Shows the address of each camera.','MODEL INFO':'Model, serial number and software version.','UPDATE MODE':'Lets a PC make a backup or update the software.',RESET:'Back to the factory settings.',JOYSTICK:'Sensitivity of the joystick. It is in the list on page 68, but not in the drawing on page 77.'};
function tell(S){const s=scr(S),i=s.i[S.c];S.p=[].concat(s.p);if(S.ask){S.msg='Turn VALUE to YES, then press VALUE. Press CANCEL to go back.';return}if(!i){S.msg='Press CANCEL to go back.';return}
 if(i.v){const d=V[i.v];S.p=[].concat(d[3]);S.msg=d[4]+(d[1]?(s.nd&&UP[S.at]=='OPER'||i.now?'':' Turn VALUE, then press it to confirm.'):' The manual does not give its range, so it does not turn here.');return}
 S.msg=i.to!==undefined?TIP[s.r[i.r].trim()]||'':i.x?'Turn VALUE to EXEC, then press VALUE.':i.oct?'Turn VALUE to change this part of the address. Turn SELECT to go to the next part.':i.num||i.cam?'Turn VALUE to choose the group and the camera.':i.clr?'Turn VALUE to change [CHANGE] to [CLEAR], if you want to remove this camera.':i.tab===0?'Turn VALUE to see the other cameras. LOWER is 1 to 5, UPPER is 6 to 10.':i.tab?'Turn VALUE to change between IP addresses and MAC addresses.':i.upd?'Turn VALUE to ON and press it. The screen shows a password for the browser on your PC. All other controls stop working until you set it to OFF.':''}
function open(S,at,c=0){S.mode='rm';S.at=at;S.c=c;S.pend=null;S.ex={};S.ask=null;S.yes=0;delete S.updp;tell(S)}
const cyc=(l,v,d)=>l[Math.max(0,Math.min(l.length-1,l.indexOf(v)+d))],camstep=(a,d)=>{const n=Math.max(0,Math.min(99,(a[0]-1)*10+a[1]-1+d));a[0]=(n/10|0)+1;a[1]=n%10+1};
function press(S,k){
 S.note='';S.blink='';S.numh=0;let m;const say=(t,...p)=>{S.msg=t;S.p=p};
 if(k=='main'){const n=S0();n.v=S.v;n.cif=S.cif;n.lan=S.lan;const on=!S.on;Object.assign(S,n);S.on=on;return on?tell(S):say('The unit is off.',33)}
 if(!S.on)return say('The unit is off. Turn on the cameras first, then this unit.',33);
 if(m=/^t(\d+)$/.exec(k)){S.tin=+m[1];if(!S.tin)return say('No tally signal.',35);if(S.v.gs!='INPUT')return say('SETTING in CONFIG, GPI I/O is OUTPUT, so the unit does not listen to tally signals.',75);if(S.v.tm=='NORMAL')S.cam=S.tin;return say('Camera '+S.tin+' is on air. Its lamp lights.'+(S.v.tm=='NORMAL'?' TALLY MODE is NORMAL, so you also go to this camera.':' TALLY MODE is ON AIR, so you stay on your own camera.'),34,35)}
 if(S.upd&&!/^(vup|vdn|val)$/.test(k))return say('UPDATE MODE is on. Only VALUE works.',77);
 if(S.mode=='stat')S.mode='rm';
 const s=S.mode=='rm'?scr(S):null,i=s&&s.i[S.c];
 if(k=='rm'){return open(S,'TOP')}
 if(k=='camm'){S.mode=S.mode=='cam'?'rm':'cam';return S.mode=='cam'?say('Hold this button. The menu of the camera comes in the picture of the camera. This screen stays empty. Use SELECT, VALUE, CANCEL and the joystick.',48,49):open(S,'TOP')}
 if(S.mode=='cam'&&/^(sup|sdn|sel|vup|vdn|val|cancel)$/.test(k)){if(k=='cancel'){open(S,'TOP');return say('CANCEL goes back one level in the camera menu, and closes it at the end. On an SRG camera or BRC-X400 it closes the menu at once.',49)}return say('This works in the menu on the monitor of the camera.',48,49)}
 if(S.mode=='fn'&&/^(sup|sdn|sel|val|vup|vdn|cancel)$/.test(k)){if(k=='cancel')return open(S,'TOP');return say('VALUE changes '+S.fn[0]+' on the camera. You do not have to confirm.',59)}
 if(k=='sup'||k=='sdn'){S.pend=null;S.ex={};delete S.updp;if(!S.ask&&s.i.length)S.c=Math.max(0,Math.min(s.i.length-1,S.c+(k=='sdn'?1:-1)));return tell(S)}
 if(k=='sel'){if(i&&i.to)return open(S,i.to);if(i&&i.to===0)return tell(S);return say('SELECT opens a menu line. To change this setting, turn VALUE.',13)}
 if(k=='cancel'){if(S.ask){S.ask=null;S.yes=0;S.ex={};return tell(S)}const u=UP[S.at];if(!u)return tell(S);const old=S.at;open(S,u);const j=LIST[u][1].findIndex(x=>x[1]==old);if(j>0){S.c=j;tell(S)}return}
 if(k=='vup'||k=='vdn'){const d=k=='vup'?1:-1;if(!i)return;
  if(S.ask)S.yes=d>0?1:0;else if(i.x)S.ex[i.x]=d>0?1:0;
  else if(i.oct){const a=S[i.oct[0]];a[i.oct[1]]=Math.max(0,Math.min(255,a[i.oct[1]]+d))}else if(i.num)S[i.num[0]][i.num[1]]=Math.max(1,Math.min(10,S[i.num[0]][i.num[1]]+d));else if(i.cam)camstep(S[i.cam[0]][i.cam[1]],d);else if(i.clr)S.clr=d>0?1:0;
  else if(i.tab===0){const n=Math.max(0,Math.min(19,(S.tab[0]-1)*2+S.tab[1]+d));S.tab[0]=(n>>1)+1;S.tab[1]=n&1}else if(i.tab)S.tab[2]=d>0?1:0;else if(i.upd)S.updp=d>0?'ON':'OFF';
  else if(i.v){const D=V[i.v];if(D[1]){const v=val(S,i.v),n=v===undefined?D[1][d>0?0:D[1].length-1]:cyc(D[1],v,d);if(UP[S.at]=='OPER'||i.now)S.v[i.v]=n;else S.pend=n==S.v[i.v]?null:[i.v,n]}}else return say('Press SELECT to open this line.',13);
  const h=S.pend?' The highlight means: not saved yet. Press VALUE to save it.':'';tell(S);if(h)S.msg=V[i.v][4]+h;return}
 if(k=='val'){if(!i)return;
  if(S.ask){const a=S.ask;if(!S.yes)return tell(S);if(a=='ser')S.cif='SERIAL';if(a=='lan')S.cif='LAN';if(a=='rst')Object.assign(S,S0());const pg=scr(S).p;S.ask=null;S.yes=0;S.ex={};if(/lan|ser|rst/.test(a))open(S,'TOP');return say(DONE[a],...[].concat(pg))}
  if(i.x){if(!S.ex[i.x])return tell(S);S.ask=i.x;S.yes=0;tell(S);if(i.x!='clr'&&i.x!='swp'&&i.x!='rst'&&i.x!='ser')S.msg='WAIT FOR A FEW SECONDS shows first. Then turn VALUE to YES and press it.';return}
  if(i.upd){if(S.updp!=null)S.upd=S.updp=='ON'?1:0;delete S.updp;tell(S);if(S.upd)S.msg='The buttons blink. Open http://(address of this unit):52382/backup/ or /versionup/ on the PC. The user name is RM_IP_USER, the password is on the screen. Set it to OFF when you are done.';return}
  if(S.pend){S.v[S.pend[0]]=S.pend[1];S.pend=null;S.msg='Saved.';return}
  return say(i.to!==undefined?'Press SELECT to open this line.':'Turn VALUE first.',13)}
 if(m=/^a([1-6])$/.exec(k)){const n=+m[1],f=S.v[k];if(n<4){if(!S.act.c)return say('The ACTIVE button of this block is off, so its buttons do nothing.',5);S.note=f;
   if(f=='STATUS'){S.mode='stat';return say('Shows iris, gain, shutter and zoom of the camera for about three seconds. These are the example values from the manual.',62)}
   if(/^MOD/.test(f)){S.note='';S.prst=S.prst=='TRACE'?(f[3]=='1'?'MODE1':'MODE2'):'TRACE';S.rec=0;return say('PRST is now '+S.prst+'. Only on a BRC-X1000 or BRC-H800.',45,47)}
   S.tg[n]=!S.tg[n];return say((f=='BACKLIGHT'?'Backlight compensation is '+(S.tg[n]?'on':'off')+'. It works when AE is lit.':f=='FLICKER'?'Flicker compensation is '+(S.tg[n]?'on':'off')+'.':'The button does '+f+'.')+' The name of the job shows at the bottom for a few seconds.',39,51)}
  S.mode='fn';S.fn=[f=='KNEE'?'KNEE POINT':f=='DETAIL'?'DETAIL LEVEL':f,k];return say('Turn VALUE to change '+f+'. The manual does not draw this screen.',59,60)}
 if(/^(iris|gain|shut)$/.test(k)){if(S.ae)return say('AE is on, so the camera sets this by itself. Press AE first.',59);if(!lamps(S)[k])return say('This button is not blue. AE CONFIG in RM SETUP says which of the three you can set.',59,73);S.mode='fn';S.fn=[{iris:'IRIS',gain:'GAIN',shut:'SHUTTER'}[k],k];return say('Turn VALUE to change '+S.fn[0]+' on the camera. The manual does not draw this screen.',59)}
 if(m=/^act([clpj])$/.exec(k)){const b=m[1];S.act[b]=S.act[b]?0:1;return say({c:'The colour buttons and knobs',l:'The lens buttons and knobs',p:'The position buttons',j:'The joystick'}[b]+(S.act[b]?' now work.':' no longer '+(b=='j'?'works':'work')+'.'+(b=='l'?' Only the ZOOM SPEED knob still works.':'')),{c:5,l:8,p:9,j:10}[b])}
 if(/^(power|bars|awb|abb)$/.test(k)&&!S.act.c||/^(ae|auto|opaf)$/.test(k)&&!S.act.l||/^(dr|clr|p\d+|store|recall)$/.test(k)&&!S.act.p||/^(ptr|stick)$/.test(k)&&!S.act.j)return say('The ACTIVE button of this block is off. Press it first.',5,8,9);
 if(k=='power'){S.pow=S.pow?0:1;return say('The camera is '+(S.pow?'on.':'in standby.')+(S.v.cpw=='ALL'?' CAM POWER is set to ALL, so this counts for every camera in the table.':''),6,33)}
 if(k=='bars'){S.bars=S.bars?0:1;return say('Colour bars of the camera are '+(S.bars?'on.':'off.'),6)}
 if(k=='awb'){S.blink='awb';return say(S.v.wb=='ONE PUSH'?'The button blinks red for a few seconds while the camera sets its white balance.':'This works only when WB MODE is ONE PUSH. Go to OPERATION, WHITE. Then the button blinks red for a few seconds.',40),S.v.wb=='ONE PUSH'||(S.blink='')}
 if(k=='abb'){if(S.v.abb=='ON'){S.blink='abb';return say('The button blinks red for a few seconds while the camera sets its black balance.',40)}return say('This works only when ABB MODE is ON. Go to OPERATION, BLACK. Of the cameras other than the ILME-FR7, only the BRC-H900 has it.',40,64)}
 if(k=='ae'){S.ae=S.ae?0:1;if(S.mode=='fn'&&/iris|gain|shut/.test(S.fn[1]))open(S,'TOP');return say(S.ae?'The camera sets the exposure by itself.':'You set the exposure. AE CONFIG in RM SETUP says what you can set.',38)}
 if(k=='auto'){S.af=S.af?0:1;return say(S.af?'Autofocus is on.':'You focus with the FOCUS knob.',38)}
 if(k=='opaf'){if(S.af)return say('This works only with manual focus. Press AUTO first.',38,64);S.blink='opaf';return say('The button blinks yellow for a few seconds. Then the camera focuses once on the middle of the picture.',38)}
 if(k=='dr'){S.dr=S.dr?0:1;S.num='';return say(S.dr?'One press on 1 to 10 sends the camera to that position.':'Type a number. Then press RECALL, or hold STORE.',45,46)}
 if(m=/^p(\d+)$/.exec(k)){const n=+m[1];if(S.dr)return say((S.prst=='TRACE'?'With PRST on TRACE, the camera goes to the start of recorded move ':'The camera goes to position ')+n+'.'+(S.prst=='TRACE'?' Hold the button to play it. PRST is not shown for cameras without this function.':''),46,48);const t=S.num+(n==10?'0':n);if(+t>100||+t==0)return say('Positions go from 1 to 100. How many you can use depends on the camera.',46);S.num=t;return say('Number '+t+' shows at the bottom right. Press RECALL to go there, or hold STORE to store.',45,46)}
 if(k=='clr'){S.num='';return say('The number is gone. Hold CLEAR to stop a camera that is moving to a position.',9,46)}
 if(k=='store'){if(S.dr)return say('Turn DIRECT RECALL off first.',46);if(!S.num)return say('Type a number first.',46);if(S.prst=='TRACE'){if(S.rec){S.rec=0;S.num='';return say('Recording has stopped.',47)}S.rec=1;return say('Hold STORE. REC shows and the unit records how you pan, tilt and zoom. Press the button on the joystick to stop. To store a position instead, set PRST to MODE1 or MODE2 with an ASSIGN button.',45,47)}S.numh=1;return say('Hold STORE. The number is highlighted. When it goes away, position '+S.num+' is stored.',46)}
 if(k=='recall'){if(S.dr)return say('Turn DIRECT RECALL off first, then type a number.',46);if(!S.num)return say('Type a number first.',46);const n=S.num;S.num='';return say('The camera goes to '+(S.prst=='TRACE'?'the start of recorded move ':'position ')+n+'.',46,48)}
 if(k=='stick'){if(S.rec){S.rec=0;S.num='';return say('Recording has stopped.',47)}if(S.mode=='cam')return say('Confirms in the menu of the camera.',49);return say('Hold it. The camera looks to the front again.',36)}
 if(k=='ptr')return say('Hold it. This sets pan and tilt of the camera right again, after somebody moved the head by hand.',36);
 if(m=/^c(\d+)$/.exec(k)){const n=+m[1];if(S.cif!='LAN'&&n>7)return say('With a serial connection there are only cameras 1 to 7.',34);if(S.tin&&S.v.tm=='NORMAL'&&S.v.gs=='INPUT'&&n!=S.tin)return say('Camera '+S.tin+' is on air and TALLY MODE is NORMAL. You cannot choose another camera now.',35);S.cam=n;S.num='';S.rec=0;return say('You now control camera '+n+(S.cif=='LAN'?' of group '+S.grp:'')+'.',34)}
 if(k=='gl'||k=='gr'){if(S.cif!='LAN')return say('Groups work only with a LAN connection.',34);S.grp=Math.max(1,Math.min(10,S.grp+(k=='gr'?1:-1)));S.cam=1;return say('Group '+S.grp+'. Camera 1 of this group is selected.',34)}
}
if(typeof module!='undefined')module.exports={S0,press,scr,lcdView,lamps,open,V,LIST,PAGE,UP,TIP};
