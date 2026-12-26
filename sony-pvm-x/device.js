/* Sony PVM-X1800, PVM-X2400 and PVM-X3200. Source: Operating Instructions 5-019-497-14(1), software version 2.0, © 2020 Sony. Printed page = PDF page. */
{
const M18=['pvmx1800'],M24=['pvmx2400'],M32=['pvmx3200'],DC=['pvmx1800','pvmx2400'];
const controls=[
/* front */
{id:'screen',n:'Screen',g:'front',what:'The LCD panel, 3840 × 2160 pixels. The menu, scopes and markers appear on it too.',spec:[['Picture size, X1800','409.0 × 230.0 mm, 18.4 inch'],['Picture size, X2400','531.6 × 299.1 mm, 24.0 inch'],['Picture size, X3200','708.48 × 398.52 mm, 32.0 inch'],['Colours','About 1.07 billion'],['Standard brightness','100 cd/m² for a white SDR signal']],use:'Let it warm up for more than 30 minutes for a stable picture.',warn:'Do not leave still pictures, markers or menus on it for a long time. They can burn in.',p:[4,68],k:'display lcd panel burn-in beeldscherm',go:'act:menu'},
{id:'speaker',n:'Speakers',g:'front',what:'Play the sound of the chosen input in stereo.',use:'They are silent while headphones are plugged in.',spec:[['Output','2.0 W stereo']],p:[7,68],k:'sound audio volume luidspreker',go:'act:fn:Volume'},
{id:'phones',n:'Headphones jack',g:'front',what:'Stereo sound of the chosen input for headphones.',warn:'Keep the cable away from the screen. Some headphones pick up noise there.',spec:[['Connector','Stereo mini jack']],p:[3,7,68],k:'headset audio koptelefoon',go:'0.4.1'},
{id:'usb',n:'USB connector',g:'front',what:'For a USB stick with 3D LUT files, new firmware or a licence.',use:'The stick must be formatted as FAT32. Sony tested USB 3.0 sticks up to 8 GB.',warn:'Do not pull the stick out while data is loading, and do not charge devices here.',p:[7,16],k:'memory stick lut update license firmware',go:'0.2.0'},
/* buttons */
{id:'chsel',n:'CH SELECT button',label:'CH SELECT',g:'btn',what:'Opens the list of the 30 channels. A channel is an input with its own picture settings.',use:'Turn SELECT/ENTER to a channel and press it. Hold it for 2 seconds to change the settings of that channel.',p:[7,18],k:'input source choose switch ingang kiezen',go:'act:list'},
{id:'fkeys',n:'Function buttons F1 to F12',label:'F1 to F12',g:'btn',what:'Each one turns a function on or off, or goes to its next setting. You choose what they do.',pos:[['F1','Ch.1'],['F2','Ch.2'],['F3','Mono'],['F4','Quad View'],['F5','Marker'],['F6','Time Code'],['F7','WFM'],['F8','Chr./Bright./Cont.'],['F9','Volume'],['F10','Black Detail Mid.'],['F11','Black Detail High'],['F12','Dynamic Cont. Dr.']],use:'This is the factory setting. Hold a button to open F Key Setting and change it. In some screens they do something else: F7, F8, F11 and F12 while you type a name, and F9 to F12 to pick what ADJUST changes.',p:[7,8,40],k:'assignable shortcut user programmable knoppen',go:'act:fkeys'},
{id:'adjust',n:'ADJUST knob',label:'ADJUST',g:'btn',what:'Changes the colour, brightness or contrast that you picked with F9 to F12. It also moves the line of Line Select.',pos:[['Clockwise','Higher value. Brightness and contrast go up'],['Counterclockwise','Lower value']],use:'For Chroma, the manual says that clockwise "darkens" the colour and counterclockwise "lightens" it.',p:[8,36],k:'brighter darker turn brightness contrast chroma helderheid',go:'act:fn:Chr./Bright./Cont.'},
{id:'select',n:'SELECT/ENTER control',label:'SELECT/ENTER',g:'btn',what:'Turn it to move through the menu or to change a value. Press it to confirm.',pos:[['Clockwise','Higher value'],['Counterclockwise','Lower value'],['Press, no menu open','Lights the names of the buttons and shows what F1 to F12 do. Press again to hide them'],['Hold over 2 seconds, no menu open','Shows the format of the signal']],p:[8,19,20],k:'encoder ok confirm jog format display',go:'act:press'},
{id:'back',n:'BACK button',label:'BACK',g:'btn',what:'Goes one step back in the menu. Press it before you confirm a value and the old value returns.',p:[8,20],k:'undo cancel return terug',go:'act:back'},
{id:'menub',n:'MENU button',label:'MENU',g:'btn',what:'Opens the menu on the screen. Press it again to close it.',use:'The menu closes by itself when you press nothing for one minute.',p:[8,19,20],k:'settings osd instellingen',go:'act:menu'},
{id:'power',n:'Power button and light',label:'⏻',g:'btn',what:'Turns the monitor on and off. It works only while the main power switch on the back is on.',pos:[['Light off','The main power is off'],['Red','Off or in sleep, with the main power on'],['Flashing green','Starting'],['Green','On'],['Flashing red, every second','Fault in the power, a circuit board or a sensor. Ask Sony service'],['Flashing red, every two seconds','Fault in a fan, a circuit board or the backlight. Turn it off and ask Sony service']],use:'After 60 minutes without a signal the monitor turns itself off. You can change that in the System menu.',warn:'This button does not cut the monitor off from the mains completely.',p:[5,8,9],k:'on off standby led error aan uit',go:'act:power'},
/* lamps */
{id:'status',n:'STATUS light',label:'STATUS',g:'btn',what:'Shows the state of the monitor.',pos:[['Red','Sleep'],['Blue','HDR picture']],use:'It is blue when EOTF is 2.4(HDR), S-Log3, SMPTE ST 2084, ITU-R BT.2100(HLG) or S-Log3(Live HDR).',p:[4,8],k:'led lamp hdr indicator blue',go:'0.0.6'},
{id:'caution',n:'CAUTION light',label:'CAUTION',g:'btn',what:'Flashes amber when the monitor makes the picture darker to protect the panel from heat.',use:'Keep the vents free and the room around 25 °C.',p:[8,9],k:'warning overheating temperature dark led'},
/* signals */
{id:'sdiin',n:'SDI IN 1 to 4',label:'SDI IN',g:'sig',what:'Inputs for digital video.',pos:[['1 and 3','12G, 6G, 3G and HD-SDI'],['2 and 4','3G and HD-SDI']],use:'A 4K picture can also come over two cables (1 and 2, or 3 and 4) or over all four. Choose this with Input Select in Ch. Setting.',warn:'Use a 12G-SDI cable for 12G and 6G signals, such as Canare L-5.5CUHD. Other cables can interrupt the picture.',spec:[['Connector','BNC, 75 Ω'],['Four cables, square division','1 upper left, 2 upper right, 3 lower left, 4 lower right']],p:[15,67,68],k:'video input bnc 4k uhd quad link dual link ingang',go:'0.0.2'},
{id:'sdiout',n:'SDI OUT 1 to 4',label:'SDI OUT',g:'sig',what:'Passes on the signal of the SDI IN connector with the same number.',pos:[['1 and 3','12G, 6G, 3G and HD-SDI'],['2 and 4','3G and HD-SDI']],warn:'There is no output while the monitor is off or in sleep.',spec:[['Connector','BNC, 75 Ω']],p:[15,68],k:'loop through output bnc doorlus uitgang'},
{id:'enhanced',n:'ENHANCED MONITOR OUT connector',label:'ENHANCED MONITOR OUT',g:'sig',what:'SDI output that follows the input, with the format that you choose in Enhanced Out.',warn:'It works only with the PVML-HSX1 licence, which is sold separately.',spec:[['Connector','BNC, 75 Ω, 12G/6G/3G/HD']],p:[15,46,68],k:'license conversion hdr sdr output',go:'7.1.1'},
{id:'hdmi',n:'HDMI IN connector',label:'HDMI IN',g:'sig',what:'Input for HDMI video and sound.',warn:'For 4K, use a Premium High Speed cable of up to 3 metres.',spec:[['Copy protection','HDCP 2.3']],p:[14,68],k:'computer player input 4k',go:'0.5.6'},
{id:'audio',n:'AUDIO OUT jack',label:'AUDIO OUT',g:'sig',what:'Sound of the chosen channel, for example for other speakers.',use:'Choose the audio channels in Audio Preset.',spec:[['Connector','Stereo mini jack']],p:[14,15,68],k:'sound speaker output geluid',go:'0.4.2'},
/* control */
{id:'lan',n:'LAN connector',label:'LAN(10/100)',g:'ctl',what:'Connects the optional control unit BKM-17R or another device that controls the monitor.',use:'Up to three control units can work at the same time. Use a shielded cable.',spec:[['Connector','RJ-45, 10BASE-T/100BASE-TX']],p:[9,10,14,68],k:'network ethernet controller remote ip netwerk',go:'5.0.0'},
{id:'parallel',n:'PARALLEL REMOTE connector',label:'PARALLEL REMOTE',g:'ctl',what:'Lets switches outside the monitor choose a channel, show the markers or turn on the tally.',pos:[['Pin 1 to 4','Ch.1 to Ch.4'],['Pin 5','Ground (GND)'],['Pin 6','All markers on'],['Pin 7','Green tally'],['Pin 8','Red tally']],use:'Connect a pin to pin 5 to use its function. You cannot change what the pins do.',spec:[['Connector','RJ-45, 8 pins']],warn:'This is not a network connector.',p:[14,43],k:'gpi tally contact closure remote pin',go:'5.2.0'},
{id:'pc',n:'PC connector',label:'PC 3V 0.5A',g:'ctl',what:'A connector with the text PC and 3V 0.5A. The manual draws it but does not say what it is for.',p:82,k:'displayport service unknown'},
/* power */
{id:'main',n:'Main power switch',g:'pow',what:'Turns the mains power of the monitor on and off. It must be on before the power button on the front works.',p:[8,15],k:'mains switch rear off completely hoofdschakelaar'},
{id:'acin',n:'AC IN socket',g:'pow',what:'For the mains cable that comes with the monitor.',use:'Slide the supplied plug holder over the cable until it locks, so the plug cannot fall out. Press its two levers to take it off.',spec:[['Voltage','AC 100 to 240 V, 50/60 Hz'],['Power, X1800','About 180 W at most'],['Power, X2400','About 225 W at most'],['Power, X3200','About 280 W at most']],p:[15,18,68,69],k:'mains cable plug holder stroom'},
{id:'dcin',m:DC,n:'DC IN connector',label:'22V-32V',g:'pow',what:'For a DC power supply of 22 to 32 volts.',pos:[['Pin 1','− (GND)'],['Pin 2','+ (DC 22 to 32 V)'],['Pin 3','Not connected']],spec:[['Power, X1800','About 165 W at most'],['Power, X2400','About 205 W at most']],p:[15,68,69],k:'battery vehicle ob van 24v 28v accu'},
/* case */
{id:'cabinet',n:'Front of the cabinet',g:'case',what:'The frame around the screen.',spec:[['Width × height, X1800','444 × 310 mm'],['Width × height, X2400','568 × 382 mm'],['Width × height, X3200','752 × 494.5 mm'],['Weight','About 8.2 kg (X1800), 10.5 kg (X2400), 15.5 kg (X3200)']],use:'The stand adds 16 mm to the height, and 18.5 mm on the X3200.',warn:'It gets very hot. Do not touch it while the monitor is on.',p:[3,82,83,84],k:'dimensions size weight mass afmetingen gewicht'},
{id:'case',n:'Back of the cabinet',g:'case',what:'Holds the electronics, the fans and all connectors.',warn:'Leave more than 30 cm free behind the monitor, and 4.4 cm at the sides and above it.',p:[3,82,83,84],k:'rear space ventilation dimensions'},
{id:'exhaust',n:'Exhaust vents',g:'case',what:'Warm air leaves the monitor here.',warn:'Do not cover them. When the monitor gets too hot, the picture turns darker or the monitor turns off.',p:[3,67,82,83,84],k:'cooling fan hot air ventilatie'},
{id:'intake',n:'Intake vents',g:'case',what:'The fans pull cool air in here. There are some on the back and two underneath.',warn:'Do not cover them, and keep them free of dust.',p:[3,67,82,83,84],k:'cooling fan dust air ventilatie'},
{id:'mount',n:'Mounting holes on the back',g:'case',what:'Four screw holes to hang the monitor on a wall or an arm.',spec:[['X1800 and X2400','M4, 100 × 100 mm, screw 6 to 8 mm into the cabinet'],['X3200','M6, 200 × 200 mm, screw 6 to 9 mm into the cabinet'],['Tighten','M4 about 1.2 N·m, M6 about 1.5 N·m']],p:[82,83,84,85],k:'vesa wall arm bracket ophangen'},
{id:'yoke',m:M32,n:'Yoke mounting holes',g:'case',what:'M4 screw holes for a yoke. Use these to fix the monitor in a vehicle.',spec:[['Holes','10 × M4'],['Screw','6 to 8 mm into the cabinet, about 1.2 N·m']],p:[82,85],k:'vehicle ob van bracket'},
{id:'yoke',m:M24,n:'Screws on the back of the screen part',g:'case',what:'Ten screws with an arrow next to them. The manual draws them but does not say what they are for.',p:83,k:'arrow marks'},
{id:'side',m:DC,n:'Screw holes on the sides',g:'case',what:'Four M4 screw holes on each side. Use these to fix the monitor in a vehicle.',spec:[['Screw','6 to 8 mm into the cabinet, about 1.2 N·m'],['Rack bracket','PVMK-RX18 for the X1800, PVMK-RX24 for the X2400 (sold separately)']],p:[69,83,84,85],k:'rack mount vehicle bracket'},
{id:'handle',m:M18,n:'Handle',g:'case',what:'For carrying the monitor. It comes loose in the box.',use:'Take the two screws out of the top of the monitor and use them to fix the handle.',p:[14,17,69],k:'carry grip handvat'},
{id:'handle',m:M24,n:'Handle',g:'case',what:'For carrying the monitor.',warn:'Do not carry it with the screen facing up or down.',p:[5,14],k:'carry grip handvat'},
{id:'handle',m:M32,n:'Handles',g:'case',what:'Two handles on the back for carrying the monitor.',warn:'Do not carry it with the screen facing up or down.',p:[5,82],k:'carry grip handvat'},
{id:'stand',n:'Stand',g:'case',what:'The feet under the monitor.',spec:[['X1800 and X2400','To take it off for a rack, lay the monitor face down on a soft cloth and remove the two screws']],p:[17,82,83,84],k:'feet foot base rack remove voet'}];
/* every line of the menus comes from menus.js, the same list that the working copy uses */
const list=o=>{if(!Array.isArray(o)||o.length<2)return;const n=o.filter(x=>/^Ch\.\d+$/.test(x)).length,l=o.filter(x=>/^User LUT\d+$/.test(x)).length,u=o.filter(x=>/^User\d+$/.test(x)).length,q=o.filter(x=>/^Preset\d+$/.test(x)).length,c=o.filter(x=>/^CH\d+$/.test(x)).length,r=[],s={};for(const x of o){const f=[[n,/^Ch\.\d+$/,'Ch.1 to Ch.30'],[l,/^User LUT\d+$/,'User LUT1 to User LUT30'],[u,/^User\d+$/,'User1 to User10'],[q,/^Preset\d+$/,'Preset1 to Preset10'],[c,/^CH\d+$/,'CH1 to CH16']].find(f=>f[0]>4&&f[1].test(x)),t=f?f[2]:x;if(!s[t]){s[t]=1;r.push(t)}}return r.join(', ')};
const KW={EOTF:'gamma hdr hlg pq slog','Chr./Bright./Cont.':'chroma saturation brightness contrast helderheid','Color Temp.':'white point d65 kleurtemperatuur','Input Select':'source input sdi hdmi ingang','User LUT':'look 3d lut cube','Volume':'loud sound geluid',WFM:'waveform exposure',Vector:'vectorscope colour',ALM:'audio meter level','Auto Power Down':'turns off by itself sleep','User Reset':'factory reset default','All Data Save':'backup','All Data Load':'restore backup','IP Address':'network','Time Code':'tc timecode','Aspect Marker':'frame guide 4:3 letterbox','Center Marker':'crosshair','Area Marker1':'safe area title safe','Black Detail Mode':'shadows dark','Pixel Zoom':'magnify focus','Under Scan':'edges','LED Brightness':'button light dim'};
const tabs=[{n:'How to',items:[
 {n:'Open the menu and change something',what:'Press MENU. Turn SELECT/ENTER to a menu and press it, then do the same for the group and the item. Turn to change the value and press to keep it.',warn:'White lines can be changed. Grey lines cannot.',p:[19,20],go:'act:menu',k:'use menu navigate'},
 {n:'Undo a change',what:'Press BACK before you press SELECT/ENTER. The old value returns.',p:20,go:'act:back',k:'cancel'},
 {n:'Type a name',what:'Turn SELECT/ENTER to a character and press it. F7 and F8 move up and down, F11 deletes, and F12 changes between capitals and small letters.',p:[20,21],go:'0.0.1',k:'text characters keyboard'},
 {n:'Change what an F button does',what:'Hold the button. F Key Setting opens and you pick another function. There are ten presets.',p:[8,40],go:'act:fkeys',k:'assign'}]}].concat(MENU.map((m,i)=>({n:m.n,items:m.subs.flatMap((g,j)=>{const path=[];return g.rows.flatMap((r,q)=>{if(r[0]=='gap')return[];path.length=r[0];path[r[0]]=r[1];
 let n=r[1],what=r[4],go=i+'.'+j+'.'+q,k=KW[n],at=[g.n,...path.slice(0,-1)].join(' > ');
 /* lines that repeat are named once */
 if(/^User LUT\d+$/.test(n)&&i==0&&j==2){if(n!='User LUT1')return[];n='User LUT1 to User LUT30';what='Thirty places for 3D LUT files that you load from a USB stick.'}
 if(i==0&&j==3&&path[1]=='Area Marker2'&&r[0]>1)return[];
 if(i==0&&j==3&&n=='Area Marker2')what='The second area marker. It has the same settings as Area Marker1.';
 if(i==4&&/^F\d+$/.test(n)){if(n!='F1')return[];n=j?'F1 to F16':'F1 to F12';what=j?'What the function buttons of the BKM-17R control unit do.':'What each function button on the front does.'}
 if(i==4&&/^Numeric\d+$/.test(n)){if(n!='Numeric1')return[];n='Numeric1 to Numeric9';what='What the number buttons of the control unit do. From the factory: Ch.1 to Ch.4, WFM, Native Scan, Internal Signal, Int. Signal Pattern and Marker.';return[{n,what,at,go,p:[10,40]}]}
 if(n=='■■■')return[];
 if(what==null||r[5]==null)return[];
 return[{n,what:/[.!?]$/.test(what)?what:what+'.',at,go,p:r[5],opts:i==4&&/^F1 to/.test(n)?undefined:list(r[3]),k}]})})})),{n:'Functions of the F buttons',what:'These functions can go on F1 to F12. Click one to see it on the working copy.',p:[41,42],items:(()=>{let ch=0;return FUNCS.flatMap(([n,what,p])=>{if(/^Ch\.\d+$/.test(n)){if(ch++)return[];return[{n:'Ch.1 to Ch.30',what:'Switches to that channel.',p,go:'act:fn:Ch.1'}]}return[{n,what,p,go:'act:fn:'+n}]})})()});
/* ---------- model. Scale: 1 unit = 50 mm. The monitor stands on its stand and you look at the screen: x to the right, y up, z towards you.
   The front of the screen frame is z = 0, the middle of the cabinet is x = y = 0. Sizes and places come from the dimension drawings on p. 82 to 84 and the drawings on p. 7 and 14; colours from Sony's product pictures.
   U turns millimetres into units. Y turns millimetres below the top edge into y. E and F turn a point of the PVM-X1800 rear drawing (600 dpi) into mm from the middle and from the upper mounting holes; the connectors sit the same way around those holes on the X2400, and as one block on the X3200. ---------- */
const PI=Math.PI,U=m=>m*.02;
const DIM={
 pvmx1800:{W:444,H:310,t:35,c:124.3,d:148.5,cw:429.2,ct:3.3,ht:8,cb:300.4,scr:[409,230,20.2,254],open:206.7,bz:273,cp:274,sp:[-206.3,-160.7,276.8,304.4],foot:[182.5,54.8,16],hole:87.7,vent:[60.3,43,302,136]},
 pvmx2400:{W:568,H:382,t:46.4,c:134.3,d:158.5,cw:429.2,ct:75.8,ht:81.6,cb:373.6,scr:[531.6,299.1,22.7,322.7],open:265.5,bz:341,cp:344.5,sp:[-269,-162,347.5,374.8],foot:[182.5,54.8,16],hole:159.7,vent:[70.3,43,302,136]},
 pvmx3200:{W:752,H:494.5,t:40,c:131.6,d:155,cw:577,ct:88.3,ht:88.3,cb:479.7,scr:[708.48,398.52,24,427.5],open:356.5,bz:448.7,cp:454.3,sp:[-361,-161,456,485],foot:[250,67,18.5],hole:125,vent:[60.3,49,414,185]}};
function build(k,model){
 const T=k.T,add=k.put,P=k.part,D=DIM[model]||DIM.pvmx2400,BIG=model=='pvmx3200',MID=model=='pvmx2400',M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const CAB=M('#17181a',.62,.12),CASE=M('#141517',.6,.15),PANEL=M('#101112',.62,.1),BLK=M('#0d0e0f',.6),DARK=M('#050606',.95,0),KEY=M('#7e8286',.5,.05),NIC=M('#a39a86',.32,.6),GOLD=M('#d9b45a',.3,.8),PLATE=M('#a9a8a0',.4,.45),LINE='#e3e6e6',KNOB=M('#141516',.5,.1),RUB=M('#111213',.85,0);
 const Y=v=>U(D.H/2-v),W=U(D.W);
 const flat=(L,z,m)=>{const v=[];for(const[x,y,w,h]of L){const a=x-w/2,b=y-h/2,c=x+w/2,d=y+h/2;v.push(a,b,z,c,b,z,c,d,z,a,b,z,c,d,z,a,d,z)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.castShadow=false;return o};
 /* a field of square holes between two corners, in face units, with the real pitch */
 const holes=(f,x0,y0,x1,y1,nx,ny,s,z=.004)=>{const L=[],px=(x1-x0-s)/(nx-1),py=(y1-y0-s)/(ny-1);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)L.push([x0+s/2+i*px,y0+s/2+j*py,s,s]);const o=flat(L,z,DARK);f.add(o);return o};
 const cross=(r,m=M('#4a4c4f',.4,.6))=>{const g=new T.Group;g.add(k.cyl(U(r),U(.9),m,{top:U(r*.86)}));for(const a of[0,PI/2]){const q=k.box(U(r*1.15),U(r*.26),.004,DARK);q.rotation.z=a+.35;add(g,q,0,0,U(.95))}return g};

 /* ===== front ===== */
 const front=k.group(null,0,0,0);
 {/* screen frame: from the top edge to the lower edge of the screen part, with the opening */
  const a=W/2,t=Y(0),b=Y(D.bz),r=U(1.6),s=new T.Shape;s.moveTo(-a,b);s.lineTo(a,b);s.lineTo(a,t-r);s.absarc(a-r,t-r,r,0,PI/2);s.lineTo(-a+r,t);s.absarc(-a+r,t-r,r,PI/2,PI);s.closePath();
  const o=U(D.open),y0=Y(D.scr[3]),y1=Y(D.scr[2]),h=new T.Path;h.moveTo(-o,y0);h.lineTo(-o,y1);h.lineTo(o,y1);h.lineTo(o,y0);h.closePath();s.holes.push(h);
  add(front,k.ext(s,U(13.5),CAB,.015),0,0,-U(13.5));
  /* glass, a little behind the frame */
   /* the rest of the panel, behind the frame */
  add(front,k.rbox(W-.004,Y(0)-Y(D.H),U(D.t-13.5),U(1.6),CAB,.015),0,0,-U(D.t));
  /* the sloping lower edge above the buttons */
  add(front,k.box(W-.02,U(1.6),U(12),CAB),0,Y(D.bz)-U(.8)+U(.4),-U(7))}
 P('cabinet',front,{zoom:BIG?22:16,at:[U(D.W/2-12),Y(14),0],n:[.3,.3,1]});
 {const y0=Y(D.scr[3]),y1=Y(D.scr[2]),o=U(D.open);
  const g=k.group(front,0,(y0+y1)/2,-U(5)+.004);add(g,k.box(2*o,y1-y0,.02,M('#08090a',.22,.3)),0,0,-.014);g.add(k.screen(U(D.scr[0]),U(D.scr[1]),1280,(x,w,h,st)=>PVM.draw(x,w,h,st&&st.ui||S0())));P('screen',g,{zoom:BIG?19:14,at:[0,U(D.scr[1]*.2),0]});}
 /* speakers */
 for(const s of[-1,1]){const f=k.group(null,0,0,-U(13.5)),x0=s<0?U(D.sp[0]):-U(D.sp[1]),x1=s<0?U(D.sp[1]):-U(D.sp[0]),y0=Y(D.sp[3]),y1=Y(D.sp[2]),nx=Math.round((D.sp[1]-D.sp[0])/2),g=k.group(f,(x0+x1)/2,(y0+y1)/2,0);g.add(k.box(x1-x0,y1-y0,.004,M('#151618',.7,.1)));holes(g,(x0-x1)/2,(y0-y1)/2,(x1-x0)/2,(y1-y0)/2,nx,14,U(1.25),.006);P('speaker',g,{zoom:7})}

 /* ===== control panel, drawing on p. 7: 6.143 pixels per mm, 314 x 32 mm ===== */
 {const f=k.group(null,0,Y(D.cp)-U(16),-U(13.5)),x=v=>U((v-999.5)/6.143),y=v=>U((220.5-v)/6.143),z=U(.6),tx=(s,a,b,h=2.1,o={})=>add(f,k.text(s,{h:U(h),color:LINE,...o}),x(a),y(b),z+.004);
 f.add(k.rbox(U(314),U(32),U(.6),U(1.2),PANEL,.004));
 const ln=(a,b,c,d)=>{const L=Math.hypot(x(c)-x(a),y(d)-y(b)),q=k.box(L+U(.25),U(.25),.003,LINE);q.rotation.z=Math.atan2(y(d)-y(b),x(c)-x(a));add(f,q,(x(a)+x(c))/2,(y(b)+y(d))/2,z+.002)};
 /* USB */
 {const g=k.group(f,x(131.5),y(212),z);g.add(k.frame(U(15),U(7.8),U(.5),U(.7),U(.8),BLK));g.add(k.box(U(13.4),U(6.2),.006,DARK));add(g,k.frame(U(12.6),U(5.2),U(.5),U(.35),U(.3),NIC),0,0,0);add(g,k.box(U(11),U(1.7),U(.5),M('#e9ebea',.5)),0,U(1),0);P('usb',g,{zoom:5});
  /* USB sign */const q=k.group(f,x(131.5),y(165),z+.003);q.add(k.box(U(.28),U(4),.003,LINE));add(q,k.cyl(U(.6),.003,LINE),0,-U(2.1),0);add(q,k.plate([[0,U(2.8)],[-U(.6),U(1.8)],[U(.6),U(1.8)]],.003,LINE,0),0,0,0);for(const s of[-1,1]){const w=k.box(U(1.7),U(.26),.003,LINE);w.rotation.z=s*.75;add(q,w,s*U(.6),-U(.5)+(s>0?U(.6):0),0);add(q,s>0?k.box(U(.8),U(.8),.003,LINE):k.cyl(U(.45),.003,LINE),s*U(1.2),(s>0?U(1.1):U(.5)),0)}}
 /* headphones */
 {const g=k.group(f,x(231),y(205),z);g.add(k.ring(U(5.3),U(3.1),U(1.4),BLK));g.add(k.ring(U(3.1),U(1.8),U(.9),NIC));g.add(k.cyl(U(1.8),.004,DARK));P('phones',g,{zoom:5});const q=k.group(f,x(200),y(164),z+.003),a=new T.Shape;a.absarc(0,0,U(1.7),-.25,PI+.25,false);a.absarc(0,0,U(1.4),PI+.25,-.25,true);q.add(k.ext(a,.003,k.mat(LINE),0));for(const s of[-1,1])add(q,k.box(U(.7),U(1.4),.003,LINE),s*U(1.4),-U(1),0)}
 const but=(id,a,b,w,h,led,lit)=>{const g=k.group(f,x(a),y(b),z);g.add(k.frame(U(w+1.1),U(h+1.1),U(.35),U(.55),U(1.1),BLK));g.add(k.ext(k.shape([[-U(w/2),-U(h/2)],[U(w/2),-U(h/2)],[U(w/2),U(h/2)],[-U(w/2),U(h/2)]]),U(1.4),KEY,.012));let l=null;if(led){add(g,k.cyl(U(.85),.004,M('#5c6063',.5)),0,0,U(1.4));l=k.cyl(U(.6),.007,lit);add(g,l,0,0,U(1.4))}P(id,g,{press:.02,zoom:5,at:[0,0,U(1.4)]});return l};
 const OFF=k.mat('#3d4143',{roughness:.5}),ON=k.mat('#0c4a18',{emissive:'#1fc840',emissiveIntensity:.75}),RED=k.mat('#5a0c08',{emissive:'#f02018',emissiveIntensity:.75}),BLUE=k.mat('#0c2460',{emissive:'#1f62f0',emissiveIntensity:.8});
 const post=(a,b,w,h)=>add(f,k.rbox(U(w),U(h),U(6),U(.7),CAB,.012),x(a),y(b),z);
 tx('CH SELECT',345,166);but('chsel',347.5,214.5,6.6,6.4);post(408,215.5,3.2,9);
 const leds=[];for(let i=0;i<12;i++){const a=470+i*73.55;tx('F'+(i+1),a,166);leds.push(but('fkeys',a,214.5,6,6,1,OFF))}
 for(const[a,s]of[[910,1],[983,-1]]){const g=k.group(f,x(a),y(271),z+.003),p=[[0,1.25],[1.25,.1],[.55,.1],[.55,-1.1],[-.55,-1.1],[-.55,.1],[-1.25,.1]].map(([u,v])=>[U(u),U(v*s)]);if(s<0)p.reverse();g.add(k.plate(p,.003,LINE,0))}
 [['R',1057],['G',1132],['B',1205],['RGB',1279]].forEach(([s,a])=>{tx(s,a,271);ln(a,296,a,303)});ln(1057,303,1320,303);ln(1320,303,1345,282);
 tx('ADJUST',1390,166);{const g=k.group(f,x(1391),y(234),z);g.add(k.cyl(U(8.2),U(1.2),BLK));const i=k.group(g,0,0,U(1.2));i.add(k.cyl(U(7.3),U(11),KNOB,{top:U(6.9)}));add(i,k.ring(U(6.9),U(5.1),U(.5),KNOB),0,0,U(11));P('adjust',g,{turn:1,zoom:5.5,at:[0,0,U(12)]})}
 post(1477,232.5,3.2,13.2);
 tx('SELECT/ENTER',1568,166);{const g=k.group(f,x(1568),y(234),z);g.add(k.cyl(U(8.2),U(1.2),BLK));const s=new T.Shape,n=18;for(let a=0;a<=n*8;a++){const t=a/(n*8)*2*PI,r=U(7.2-.45*(.5-.5*Math.cos(t*n)));a?s.lineTo(Math.cos(t)*r,Math.sin(t)*r):s.moveTo(r,0)}add(g,k.ext(s,U(11.4),KNOB,.02),0,0,U(1.2));add(g,k.cyl(U(5.6),.01,M('#1a1b1d',.45)),0,0,U(12.6)-.004);P('select',g,{turn:1,press:.03,zoom:5.5,at:[0,0,U(12.6)]})}
 const lamp=(id,a,b,r=.75)=>{const g=k.group(f,x(a),y(b),z);g.add(k.ring(U(r+.3),U(r),.006,BLK));const l=k.cyl(U(r),.008,OFF);g.add(l);P(id,g,{zoom:4.5});return l};
 const st=lamp('status',1679,165);tx('STATUS',1679,184);lamp('caution',1761,165);tx('CAUTION',1761,184);
 tx('BACK',1679,225);but('back',1679,272.5,6.6,6.6);tx('MENU',1761,225);but('menub',1761,272.5,6.6,6.6);
 const pl=lamp('power',1843,221);{const g=k.group(f,x(1874),y(219),z+.003),a=new T.Shape;a.absarc(0,0,U(1.7),2.2,.95,false);a.absarc(0,0,U(1.35),.95,2.2,true);g.add(k.ext(a,.003,k.mat(LINE),0));add(g,k.box(U(.34),U(2),.003,LINE),0,U(1),0)}
 for(const s of[-1,1])add(f,k.rbox(U(3),U(10),U(5.4),U(.7),CAB,.012),x(1869.5)+s*U(7.3),y(274),z);but('power',1870,274,7.2,7);
 /* lights follow the working menu */
 k.screens.push(s=>{const u=s&&s.ui||S0(),on=u.pw&&u.on;leds.forEach((l,i)=>l.material=on&&isOn(u,fkey(u,i))?ON:OFF);pl.material=on?ON:RED;st.material=on?(isHDR(u)?BLUE:OFF):RED})}

 /* ===== cabinet at the back ===== */
 const cs=k.group(null,0,0,0),cw=U(D.cw),zb=-U(D.t),zc=-U(D.c),zd=-U(D.d);
 add(cs,k.rbox(cw,Y(D.ct)-Y(D.cb),U(D.c-D.t)+.02,U(.8),CASE,.012),0,(Y(D.ct)+Y(D.cb))/2,zc);
 /* seen from the back: x to the right. rx turns that into the scene */
 const E=v=>(v-1098.5)/3.135,F=v=>(v-637)/3.135;
 const XR=D.cw/2,step=BIG?-147:E(833);
 if(BIG){/* raised back with the part for the connectors cut away: 289 to 147 mm left of the middle, from 200.6 mm down */
  add(cs,k.box(U(XR+289),Y(D.ct)-Y(200.6),U(D.d-D.c)+.01,CASE),0,(Y(D.ct)+Y(200.6))/2,(zc+zd)/2+.005);
  add(cs,k.box(U(XR-step),Y(200.6)-Y(D.cb),U(D.d-D.c)+.01,CASE),-U((XR+step)/2),(Y(200.6)+Y(D.cb))/2,(zc+zd)/2+.005)}
 else add(cs,k.box(U(XR-step-1),Y(D.ht)-Y(D.cb),U(D.d-D.c)+.01,CASE),-U((XR+step-1)/2),(Y(D.ht)+Y(D.cb))/2,(zc+zd)/2+.005);
 P('case',cs,{n:[.4,.3,-1],zoom:BIG?20:15,at:[-U(XR-20),Y(D.ht+20),zd]});
 const R=k.face(null,'right',0,0,zd),C=k.face(null,'right',0,0,zc),yh=v=>Y(D.hole+v);
 const vent=(id,f,a,b,c,d,nx,ny)=>{const x0=U(a),x1=U(c),y0=Y(d),y1=Y(b),g=k.group(f,(x0+x1)/2,(y0+y1)/2,0);g.add(flat([[0,0,x1-x0,y1-y0]],.002,CASE));holes(g,(x0-x1)/2,(y0-y1)/2,(x1-x0)/2,(y1-y0)/2,nx,ny,U(4));P(id,g,{zoom:9});return g};
 const H=D.hole;
 if(BIG){vent('exhaust',R,-229.8,96.5,-143,185,15,15);vent('exhaust',R,142,96.5,229,185,15,15);vent('intake',R,-84,366.5,9.5,430.6,16,11)}
 else{vent('exhaust',C,E(580),H+F(484),E(780),H+F(665),11,10);vent('exhaust',R,E(969),H+F(466),E(1228),H+F(609),14,8);vent('exhaust',R,E(1340),H+F(427),E(1619),H+F(704),15,15);vent('intake',R,E(949),H+F(985),E(1228),H+F(1184),15,11)}
 /* mounting holes */
 for(const s of[-1,1])for(const j of[0,1]){const g=k.group(R,U(s*(BIG?100:50)),Y(H+j*(BIG?200:100)),0);g.add(cross(BIG?6:4.1));P('mount',g,{zoom:7})}
 /* other screws in the drawings */
 if(!BIG){for(const[a,b,f]of[[506,523,C],[506,791,C],[508,1110,C],[469,1282,C],[885,1281,R],[1345,1281,R],[1720,1281,R],[1562,1149,R]])add(f,cross(3.5),U(E(a)),yh(F(b)),0);
  /* marks around the place of the rating label */for(const[a,b,w,h]of[[1335,746,1,10],[1335,980,1,9],[1353,996,10,1],[1734,996,10,1]])add(R,k.box(U(w),U(h),.004,M('#111214',.7)),U(E(a)),yh(F(b)),0)}
 else add(R,k.frame(U(130),U(83),.004,U(.5),U(1),M('#111214',.7)),U(207),Y(335.5),0);

 /* ===== connectors. One block for all three sizes; q = place in the PVM-X1800 drawing ===== */
 {const ox=BIG?-62.5:0,oy=BIG?289.6-22:H,B=k.group(C,U(ox),Y(oy),0),X=v=>U(E(v)),V=v=>-U(F(v)),tx=(s,a,b,h=2.1,o={})=>add(B,k.text(s,{h:U(h),color:LINE,...o}),X(a),V(b),U(.6)+.004),fr=(a,b,c,d,r=1)=>add(B,k.frame(X(c)-X(a),V(b)-V(d),.006,U(.45),U(r),LINE),(X(a)+X(c))/2,(V(b)+V(d))/2,U(.6)-.002),tab=(s,a,b,w,h,c='#e3e6e6',o={})=>{add(B,k.rbox(U(w),U(h),.005,U(.5),c,0),X(a),V(b),U(.6));add(B,k.text(s,{h:U(o.h||2.2),color:'#17181a'}),X(a),V(b),U(.6)+.009)};
 const pts=[[589,706],[788,706],[788,1151],[683,1151],[683,1193],[589,1193]].map(([a,b])=>[X(a),V(b)]).reverse(),sheet=M('#101113',.6,.12);
 B.add(k.plate(pts,U(.6),sheet,.004));add(B,k.rbox(X(559)-X(474),V(821)-V(1066),U(.6),U(1.4),sheet,.004),X(516.5),V(943.5),0);
 /* two network sockets in a metal plate */
 {const pl=k.rbox(X(785)-X(602),V(727)-V(797),U(.8),U(3.4),PLATE,.008);add(B,pl,X(693.5),V(762),U(.6))}
 const rj=(id,a)=>{const g=k.group(B,X(a),V(762),U(1.4));g.add(k.frame(U(18.6),U(14),U(.6),U(1),U(.4),NIC));g.add(k.plate([[-6.2,4.6],[-6.2,-2.2],[-3.4,-2.2],[-3.4,-4],[-2.2,-4],[-2.2,-5.4],[2.2,-5.4],[2.2,-4],[3.4,-4],[3.4,-2.2],[6.2,-2.2],[6.2,4.6]].reverse().map(([u,v])=>[U(u),U(v)]).reverse(),.006,DARK,0));for(let i=0;i<8;i++)add(g,k.box(U(.5),U(2.6),.008,GOLD),U(-3.6+i*1.03),U(3.2),0);P(id,g,{zoom:4.5})};
 tx('PARALLEL REMOTE',643.5,718,2);tx('LAN(10/100)',744,718,2);rj('parallel',643.5);rj('lan',743);
 /* SDI block */
 fr(597,808,777,1080);tab('SDI',613,816.5,10,5.6);tx('IN',644,828);tx('OUT',743.5,828);
 const bnc=(id,a,b)=>{const g=k.group(B,X(a),V(b),U(.6));g.add(k.cyl(U(6.4),U(.8),NIC));g.add(k.tube(U(4.8),U(4.8),U(4),U(11),NIC));add(g,k.cyl(U(4),U(3),M('#a9a48f',.6,0)),0,0,U(.6));add(g,k.cyl(U(.9),U(9),GOLD),0,0,U(.6));for(const s of[-1,1]){const q=k.cyl(U(.9),U(1.4),NIC);q.rotation.y=s*PI/2;add(g,q,s*U(4.6),0,U(8.6))}add(g,cross(3),U(13/3.135),-U(22/3.135),0);P(id,g,{zoom:4.5,at:[0,0,U(11)]})};
 [[855,'1','12G'],[918,'2','3G'],[981,'3','12G'],[1044,'4','3G']].forEach(([b,n,s])=>{tab(n,612,b,5,5,'#e3e6e6',{h:2.6});tx(s,612,b+16,1.9);bnc('sdiin',644,b);bnc('sdiout',744,b)});
 for(const b of[892,955,1018]){const g=k.group(B,X(693.5),V(b),U(.6));g.add(k.ring(U(6.1),U(5.2),.006,'#8d9193'));g.add(cross(3.6))}
 fr(676,1085,777,1144);tx('ENHANCED\nMONITOR\nOUT',700,1108,1.7);bnc('enhanced',744,1106);
 fr(612,1095,675,1187);tab('AUDIO',643.5,1108,19.6,7,'#e3e6e6',{h:2.4});tx('OUT',644,1139);{const g=k.group(B,X(644),V(1163),U(.6));g.add(k.ring(U(5.4),U(4.6),.006,LINE));g.add(k.ring(U(4.4),U(1.8),U(1.4),BLK));add(g,k.ring(U(2.4),U(1.8),U(.3),NIC),0,0,U(1.4));g.add(k.cyl(U(1.8),.004,DARK));P('audio',g,{zoom:4.5})}
 /* HDMI */
 fr(480,829,551,953);tab('HDMI',529,838,13.5,5.4);{const g=k.group(B,X(501),V(902),U(.6));g.add(k.rbox(U(8),U(31),U(.8),U(.6),PLATE,.006));const p=(w,h,q)=>[[-w/2+q,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2+q,h/2],[-w/2,h/2-q],[-w/2,-h/2+q]].map(([u,v])=>[U(u),U(v)]);add(g,k.plate(p(6.2,15.4,2),U(.9),NIC,.004),0,0,U(.5));add(g,k.plate(p(4.8,14,1.6),.004,DARK,0),0,0,U(1.4));add(g,k.box(U(1.3),U(11.4),U(.3),BLK),U(.3),0,U(1.4));for(const s of[-1,1])add(g,cross(2),0,s*U(12),U(.7));P('hdmi',g,{zoom:4.5})}
 add(B,cross(2.8),X(531),V(901),U(.6));{const q=k.text('IN',{h:U(2.1),color:LINE});q.rotation.z=-PI/2;add(B,q,X(523),V(879),U(.6)+.004);const a=k.plate([[-U(.9),0],[U(.7),-U(.9)],[U(.7),U(.9)]],.003,LINE,0);add(B,a,X(522),V(923),U(.6)+.003)}
 /* PC connector, drawn on p. 82 and in the product pictures */
 fr(480,963,551,1057.5);tab('PC',539,1050,7.4,4.8);{const g=k.group(B,X(502.5),V(1000.6),U(.6)),p=(w,h,q)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2+q,h/2],[-w/2,h/2-q]].map(([u,v])=>[U(u),U(v)]);g.add(k.plate(p(9.2,21.4,3.2),U(1),PLATE,.006));add(g,k.plate(p(7,18.8,2.4),.004,DARK,0),0,0,U(1));add(g,k.box(U(1.5),U(13.6),U(.5),BLK),-U(.6),0,U(1));P('pc',g,{zoom:4.5})}
 add(B,cross(2.8),X(531),V(1000),U(.6));{const q=k.text('3V ⎓\n0.5A',{h:U(1.7),color:LINE});q.rotation.z=-PI/2;add(B,q,X(528),V(1027),U(.6)+.004)}
 /* lower intake */
 {const x0=E(501),x1=E(795),g=k.group(B,U((x0+x1)/2),-U((F(1207)+F(1298))/2),0),w=U(x1-x0)/2,h=U(F(1298)-F(1207))/2;g.add(flat([[0,0,2*w,2*h]],.002,CASE));holes(g,-w,-h,w,h,16,5,U(4));P('intake',g,{zoom:8})}}

 /* ===== power ===== */
 {const sx=BIG?241:E(1624.5),sy=BIG?415.6:H+F(1101.5),g=k.group(R,U(sx),Y(sy),0);g.add(k.frame(U(25.2),U(34.2),U(1),U(1),U(.8),M('#55585b',.45,.4)));g.add(k.rbox(U(23),U(32),U(.8),U(.6),BLK,.006));const q=k.group(g,0,0,U(.8));{const s=k.shape([[-U(14.4),0],[U(14.4),0],[U(14.4),U(1)],[-U(6),U(4.6)],[-U(14.4),U(1.2)]]),m=k.ext(s,U(19),KNOB,.01);m.rotation.set(0,PI/2,PI/2);/* the profile runs along y */add(q,m,-U(9.5),0,0)}
  if(BIG){add(g,k.box(U(.5),U(3),.004,LINE),0,U(7),U(2.6));add(g,k.ring(U(1.8),U(1.4),.004,LINE),0,-U(8),U(4.2))}else{const a=k.group(R,U(E(1676)),0,0);add(a,k.box(U(.4),U(3),.004,LINE),0,yh(F(1067)),0);const p=k.group(a,0,yh(F(1137)),0),s=new T.Shape;s.absarc(0,0,U(1.6),2.2,.95,false);s.absarc(0,0,U(1.25),.95,2.2,true);p.add(k.ext(s,.003,k.mat(LINE),0));add(p,k.box(U(.35),U(1.9),.003,LINE),0,U(1),0)}
  P('main',g,{press:.03,zoom:5,at:[0,0,U(3)]})}
 {const sx=BIG?221:E(1562),sy=BIG?450.3:H+F(1211),g=k.group(R,U(sx),Y(sy),0),s=new T.Shape,a=U(14),r=U(14.4);s.absarc(a,0,r,-PI/2,PI/2);s.absarc(-a,0,r,PI/2,PI*1.5);s.closePath();g.add(k.ext(s,U(2.4),M('#2c2e30',.55),.01));for(const q of[-1,1])add(g,cross(3.8),q*U(20.3),0,U(2.4));
  /* the shroud that sticks out 20 mm and narrows a little */
  const ring=(w,h,c)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c]].map(([u,v])=>[U(u),U(v)]);const o=new T.Shape(ring(35,26,5).map(q=>new T.Vector2(...q)));o.holes.push(new T.Path(ring(27.6,19.6,5.4).map(q=>new T.Vector2(...q))));add(g,k.ext(o,U(17.6),BLK,.012),0,0,U(2.4));add(g,k.plate(ring(27.6,19.6,5.4),U(1),BLK,0),0,0,U(2.4));
  for(const[u,v]of[[-7,-2.1],[7,-2.1],[0,3.8]])add(g,k.box(U(2),U(4.2),U(13),NIC),U(u),U(v),U(9.5));
  /* rails for the plug holder */for(const q of[-1,1])for(const w of[-1,1])add(g,k.box(U(5),U(1.4),U(10),BLK),q*U(19),w*U(7.2),U(6));P('acin',g,{zoom:5,at:[0,0,U(20)]});
  const e=k.group(R,U(sx),Y(sy)-U(23.6),0);e.add(k.ring(U(6),U(5.1),.006,'#5d6164'));e.add(cross(3.4))}
 if(!BIG){const g=k.group(R,U(E(1499)),yh(F(1101)),0);g.add(k.rbox(U(24.2),U(26),U(1.2),U(.8),PLATE,.008));add(g,k.ring(U(9.2),U(8.4),U(1),NIC),0,0,U(1.2));add(g,k.cyl(U(8.4),.006,M('#2a2c2e',.6)),0,0,U(1.2));for(const[a,b]of[[-4.3,0],[4.3,0],[0,-3.5]])add(g,k.cyl(U(1.1),U(5),NIC),U(a),U(b),U(1.2));add(g,k.box(U(4),U(1.2),U(.6),NIC),0,U(6.4),U(1.2));add(g,cross(3),U(8),U(9.4),U(1.2));add(g,cross(3),-U(8),-U(9.2),U(1.2));P('dcin',g,{zoom:5});
  add(R,k.text('22V-32V',{h:U(1.7),color:LINE}),U(E(1482)),yh(F(1045)),.004);const p=k.group(R,U(E(1516)),yh(F(1043)),.003);p.add(k.ring(U(2.2),U(1.9),.003,LINE));for(const[a,b]of[[-.9,0],[.9,0],[0,-.8]])add(p,k.cyl(U(.25),.004,LINE),U(a),U(b),0);add(p,k.text('–',{h:U(2),color:LINE}),-U(4),U(2.2),0);add(p,k.text('+',{h:U(2),color:LINE}),U(4),U(2.2),0)}

 /* ===== back of the screen part ===== */
 const N=k.face(null,'right',0,0,zb);
 if(MID){for(const[a,b]of[[-252.5,34.9],[-102.3,34.9],[97.5,34.9],[247,34.9],[-252.5,131.8],[247,131.8],[-252.5,227.7],[247,227.7],[-252.5,324.5],[247,324.5]]){const g=k.group(N,U(a),Y(b),0);g.add(k.ring(U(7.6),U(5.2),.012,M('#202124',.6)));g.add(cross(5));const w=k.plate([[0,3.4],[3.2,-.2],[1.2,.6],[1.2,-4],[-1.2,-4],[-1.2,.6],[-3.2,-.2]].map(([u,v])=>[U(u),U(v)]).reverse(),.003,k.mat('#050506'),0);add(g,w,0,-U(13.4),0);P('yoke',g,{zoom:7})}}
 if(BIG)for(const s of[-1,1])for(const b of[125,225,325,425]){const g=k.group(N,U(s*341.5),Y(b),0);g.add(k.ring(U(4.8),U(3.2),.012,M('#202124',.6)));g.add(cross(3.6));P('yoke',g,{zoom:7})}

 /* ===== handles ===== */
 if(BIG)for(const s of[-1,1]){const g=k.group(N,U(s*289.5),Y(35),0),Lx=U(128),b=k.ext(k.shape([[-Lx/2,0],[-Lx/2+U(5),U(43.4)],[Lx/2-U(5),U(43.4)],[Lx/2,0],[Lx/2-U(17),0],[Lx/2-U(20),U(31)],[-Lx/2+U(20),U(31)],[-Lx/2+U(17),0]].reverse()),U(27),CAB,.03);b.rotation.x=PI/2;add(g,b,0,U(13.5),0);for(const q of[-1,1]){add(g,k.box(U(15),U(17),.006,DARK),q*U(53.5),0,U(43.4));add(g,cross(3),q*U(53.5),0,U(43.8))}P('handle',g,{zoom:9,at:[0,0,U(43)]})}
 else{const top=Y(D.ct),z0=-U(D.t+44.3),A=63.6,g=k.group(null,0,top,z0),s=new T.Shape,r=U(16),h=U(40),a=U(A),t=U(17),ri=U(6);s.moveTo(-a,0);s.lineTo(-a+U(3),h-r);s.absarc(-a+U(3)+r,h-r,r,PI,PI/2,true);s.lineTo(a-U(3)-r,h);s.absarc(a-U(3)-r,h-r,r,PI/2,0,true);s.lineTo(a,0);s.lineTo(a-U(19),0);s.lineTo(a-U(20.5),h-t-ri);s.absarc(a-U(20.5)-ri,h-t-ri,ri,0,PI/2);s.lineTo(-a+U(20.5)+ri,h-t);s.absarc(-a+U(20.5)+ri,h-t-ri,ri,PI/2,PI);s.lineTo(-a+U(19),0);s.closePath();const m=k.ext(s,U(27),CAB,.05);add(g,m,0,0,-U(13.5));P('handle',g,{zoom:8,at:[0,h*.8,0],n:[0,.5,MID?-1:1]});
  /* the hollow in the back of the screen part, behind the handle of the X2400 */if(MID)add(N,k.frame(U(146),U(56),.01,U(8),U(12),M('#202124',.65)),0,Y(40.5),0)}

 /* ===== sides ===== */
 for(const sd of['rear','front']){const s=sd=='rear'?1:-1,f=k.face(null,sd,s*cw/2,0,0),zx=v=>s*U(v);/* on both side faces, depth runs along x */
  if(!BIG){const L=MID?[[60,129.7],[60,209.7],[60,289.7],[115,364.3]]:[[50,57.7],[50,137.7],[50,217.7],[105,292.3]];for(const[z,y]of L){const g=k.group(f,zx(z),Y(y),0);g.add(k.ring(U(5),U(4),.008,M('#2f3134',.6)));g.add(k.cyl(U(3.4),.01,NIC));g.add(k.cyl(U(1.9),.014,DARK));P('side',g,{zoom:7,az:s*.5,at:[0,0,.02]})}
   for(const[z,y]of MID?[[54.6,102],[54.4,341]]:[[45,29],[45,268]])add(f,cross(2.6),zx(z),Y(y),0)}}

 /* ===== underside and stand ===== */
 {const f=k.face(null,'bottom',0,Y(D.cb)-.001,0),[z0,dz,tw,w]=D.vent;/* y on this face runs to the front */
  for(const s of[-1,1]){const g=k.group(f,s*U(tw/2-w/2),-U(z0+dz/2),0);g.add(flat([[0,0,U(w),U(dz)]],.002,CASE));holes(g,-U(w)/2,-U(dz)/2,U(w)/2,U(dz)/2,Math.round(w/6),Math.round(dz/6),U(4));P('intake',g,{zoom:9,n:[0,-1,.25]})}}
 for(const s of[-1,1]){const g=k.group(null,s*U(D.foot[0]),0,0),fw=D.foot[1],b=D.H+D.foot[2],prof=BIG?[[-36,494.5],[142.6-0,494.5],[142.6,494.5],[193.8,494.5],[193.8,511],[-36.1,511]]:MID?[[-19,369.5+17],[25,382.4],[47,382],[47,373.8],[142.6,373.8],[144.6,396],[-20,396]]:[[-19,313.4],[30,310.6],[47,310],[48,300.6],[142.6,300.6],[144.6,324],[-20,324]];
  const m=k.ext(k.shape(prof.map(([z,y])=>[-U(z),Y(y)]).filter((p,i,a)=>!i||p[0]!=a[i-1][0]||p[1]!=a[i-1][1])),U(fw),CAB,.03);m.rotation.y=-PI/2;m.scale.x=1;/* profile: x of the shape is depth */add(g,m,U(fw)/2,0,0);
  if(BIG)add(g,k.box(U(fw),Y(479.7)-Y(494.5)+.01,U(102.6),CAB),0,(Y(479.7)+Y(494.5))/2,-U(91.3));
  for(const z of BIG?[-18,176]:[-6,128]){add(g,k.rbox(U(fw-4),U(30),U(1.8),U(1.2),RUB,.005).rotateX(PI/2),0,Y(b-1.9),-U(z)-0)}
  P('stand',g,{zoom:9,n:[.3,.3,1],at:[0,Y(D.H+8),U(BIG?36:20)]})}
}
const url='https://www.adorama.com/col/productManuals/SOPVMX3200.pdf',img=(m,n)=>'https://www.adorama.com/images/Large/sopvmx'+m+n+'.jpg';
const intro=(n,x)=>`A ${n}-inch 4K monitor to judge the picture of a camera or a production, in SDR and HDR. ${x} Click any part to see what it does.`;
/* camera places for each size: distance, floor, height of the buttons, middle of the connectors */
const place=(d,f,b,c)=>({floor:f,dist:d,views:{three:{n:'Overview',az:-24,el:10,d},front:{n:'Front',az:0,el:0,d:d*.95},ctrl:{n:'Buttons',az:0,el:8,d:9.5,t:[0,b,0]},side:{n:'Side',az:90,el:0,d:d*.9},rear:{n:'Back',az:180,el:0,d:d*.95},rq:{n:'Back, angled',az:148,el:16,d},con:{n:'Connectors',az:172,el:6,d:8.5,t:[c[0],c[1],-2.6]},under:{n:'Underneath',az:168,el:-42,d:d*.9}}});
Guide({title:'Sony PVM-X2400',maker:'Sony',intro:intro(24,'All settings are in the menu on the screen.'),example:'brightness',
 models:[{id:'pvmx2400',n:'PVM-X2400',over:{title:'Sony PVM-X2400'}},{id:'pvmx1800',n:'PVM-X1800',over:{title:'Sony PVM-X1800',...place(17.5,-3.44,-2.7,[2.6,-.5]),intro:intro(18.4,'It is the smallest of the three.')}},{id:'pvmx3200',n:'PVM-X3200',over:{title:'Sony PVM-X3200',...place(27,-5.33,-4.5,[3.9,-2.3]),intro:intro(32,'It has no DC power input.')}}],
 manual:{name:'PVM-X3200/X2400/X1800 Operating Instructions (PDF)',url,date:'Sony, document 5-019-497-14(1), software version 2.0, © 2020',note:'The dealer Adorama hosts this copy of Sony\'s manual. One manual covers all three monitors.'},
 groups:[{id:'front',n:'Screen and sound',zoom:16},{id:'btn',n:'Buttons, knobs and lights',zoom:9},{id:'sig',n:'Video and audio connectors',zoom:8},{id:'ctl',n:'Network and remote control',zoom:7},{id:'pow',n:'Power',zoom:8},{id:'case',n:'Case, vents and mounting',zoom:16}],
 ...place(21,-4.16,-3.4,[2.6,-1.25]),
 center:[0,0,-1],controls,build,start:{n:'Pick a control',what:'Drag to turn the monitor. Click a button, knob, light or connector to read what it does, or start with the buttons below the model. The menu further down works, and the screen on this model shows the same.'},
 tasks:[
 {n:'Choose another input or channel',say:'switch input, select camera, change source, sdi, hdmi, ander signaal, ingang',steps:['Press CH SELECT. The list of channels opens.','Turn SELECT/ENTER to a channel.','Press SELECT/ENTER to switch to it.'],c:['chsel','select'],go:'act:list',p:18},
 {n:'Set which connector a channel uses',say:'assign input, input select, no picture, wrong input, 4k sdi, quad link',steps:['Press CH SELECT and turn to the channel.','Hold SELECT/ENTER for 2 seconds or longer. Ch. Setting opens.','Go to Input Select and choose the connector and the kind of signal.'],c:['chsel','sdiin','hdmi'],go:'0.0.2',p:[18,22]},
 {n:'Make the picture brighter or darker',say:'brightness, contrast, backlight, too dark, too bright, helderheid',steps:['Press F8 (factory setting). Chr./Bright./Cont. opens.','Press F10 for brightness or F11 for contrast.','Turn ADJUST clockwise for brighter, counterclockwise for darker.','Press F12 to go back to the middle value.'],c:['fkeys','adjust'],go:'act:fn:Chr./Bright./Cont.',p:[8,24,42]},
 {n:'Change the strength of the colours',say:'chroma, saturation, colour level, kleurverzadiging',steps:['Press F8 (factory setting).','Press F9 to pick Chroma.','Turn ADJUST. The manual says clockwise makes the colour darker, and counterclockwise lighter.'],c:['fkeys','adjust'],go:'act:fn:Chr./Bright./Cont.',p:[8,24]},
 {n:'Turn the sound up or down',say:'volume, louder, quieter, speaker, geluid harder',steps:['Press F9 (factory setting). The volume opens.','Turn SELECT/ENTER clockwise for a higher value, counterclockwise for a lower one.','No sound from the speakers? Check that no headphones are plugged in.'],c:['fkeys','select','speaker'],go:'act:fn:Volume',p:[7,20,42]},
 {n:'Choose which audio channels you hear',say:'audio channel, left right, sdi embedded audio, ch1 ch2, geluidskanaal',steps:['Open User Preset Setting > Audio Preset.','Choose a channel for Left Audio and one for Right Audio. Both must be in the same group: CH1 to CH8 or CH9 to CH16.','With HDMI it is always CH1 and CH2.'],c:['menub','select'],go:'0.4.2',p:29},
 {n:'Show an HDR picture correctly',say:'hdr, hlg, pq, s-log3, eotf, gamma, washed out, flat picture, grijs beeld',steps:['Open User Preset Setting > Ch. Setting.','Set VPID/HDMI Auto to On to follow the signal. SR Live Auto goes first if it is On too.','To choose yourself, set VPID/HDMI Auto to Off and pick EOTF, Color Space and Transfer Matrix.','The STATUS light is blue when the monitor shows HDR.'],c:['status','menub'],go:'0.0.6',p:[4,8,22,23,24]},
 {n:'Load a 3D LUT',say:'look, cube file, s-log to rec709, lut usb, colour grading',steps:['Put the .cube files in the folder MSSONY/MONITOR/USER_LUT on a FAT32 stick.','Put the stick in the USB connector.','Open User Preset Setting > User LUT, choose a number and then Load From USB.','Choose the file and then Confirm.','Turn it on in Ch. Setting > User LUT.'],c:['usb'],go:'0.2.0',p:[24,25,26,27]},
 {n:'Show the waveform',say:'wfm, waveform monitor, exposure, levels, scope',steps:['Press F7 (factory setting).','Choose its corner and background in Monitoring Tool > Scopes.'],c:['fkeys'],go:'act:fn:WFM',p:[33,34,42]},
 {n:'Show the vectorscope',say:'vector scope, colour check, skin tone, bars',steps:['Open Monitoring Tool > Scopes and set Vector to On.','Or put Vector on a function button.'],c:['menub','fkeys'],go:'act:fn:Vector',p:[34,42]},
 {n:'Show audio level meters',say:'alm, audio meter, sound level, vu, geluidsmeter',steps:['Open Monitoring Tool > Scopes and set ALM to On.','It shows eight channels. The ones you hear are light blue.'],c:['menub','fkeys'],go:'act:fn:ALM',p:[34,42]},
 {n:'Show frame and safe area markers',say:'marker, safe title, aspect 4:3, centre cross, 2.39, kader',steps:['Press F5 (factory setting). Markers that are set to On appear.','Choose the shape and size in User Preset Setting > Marker Preset.'],c:['fkeys'],go:'act:fn:Marker',p:[27,28,29,41]},
 {n:'Watch four signals at the same time',say:'quad view, multiview, split screen, vier beelden',steps:['Press F4 (factory setting).','Choose the channels in Multi View > Quad View.','It does not show 4K signals, and each connector can be used only once.'],c:['fkeys'],go:'act:fn:Quad View',p:[37,42]},
 {n:'Compare two pictures side by side',say:'side by side, two screens, before after, lut compare, vergelijken',steps:['Choose the channels in Multi View > Side by Side.','Put Side by Side on a function button and press it.','You can use the same channel twice to compare settings.'],c:['fkeys'],go:'act:fn:Side by Side',p:[38,42]},
 {n:'Show the time code',say:'timecode, tc, ltc, vitc, tijdcode',steps:['Press F6 (factory setting).','Choose VITC or LTC and its place in Metadata > Time Code. It works with SDI only.'],c:['fkeys'],go:'act:fn:Time Code',p:[39,42]},
 {n:'Look at dark parts of the picture',say:'black detail, shadows, noise in blacks, donkere delen',steps:['Press F10 for Black Detail Mid. or F11 for Black Detail High (factory setting).','Bright parts are clipped in this mode. Zebra in System > System Setting shows where.'],c:['fkeys'],go:'act:fn:Black Detail Mid.',p:[42,46]},
 {n:'Show colour bars from the monitor itself',say:'internal signal, test pattern, grey, white, bars, kleurenbalk',steps:['Open Monitoring Tool > Internal Signal and set it to On.','Choose Gray, White or Color Bars.'],c:['menub'],go:'1.2.0',p:36},
 {n:'See what signal comes in',say:'signal format, resolution, frame rate, status, welk formaat',steps:['With no menu open, hold SELECT/ENTER for more than two seconds.','Or open the Status menu for all details.'],c:['select'],go:'8.0.0',p:[8,47]},
 {n:'Change what an F button does',say:'assign function key, user button, shortcut, knop instellen',steps:['Hold the button until F Key Setting opens.','Turn SELECT/ENTER to another function and press it.'],c:['fkeys','select'],go:'act:fkeys',p:[8,40]},
 {n:'Stop the monitor from turning off by itself',say:'auto power down, sleep, turns off, no signal, valt uit',steps:['Open System > System Setting.','Set Auto Power Down to Off.','Did it go dark first? Then check that the vents are free. It may be too hot.'],c:['power','caution'],go:'7.0.3',p:[9,46,67]},
 {n:'Connect it to the network',say:'ip address, lan, control unit, bkm-17r, netwerk',steps:['Plug a shielded cable in LAN.','Open Remote > Monitor Network and set Connection to LAN, or Peer to Peer for one device.','Set the IP address and press Confirm.'],c:['lan'],go:'5.0.5',p:[14,43]},
 {n:'Show a tally light on the screen',say:'tally, on air, red green, gpi, parallel remote',steps:['Connect pin 8 of PARALLEL REMOTE to pin 5 for red.','Connect pin 7 to pin 5 for green.'],c:['parallel'],go:'5.2.5',p:14},
 {n:'Go back to the factory settings',say:'reset, default, factory, fabrieksinstellingen',steps:['Open Administrator > User Data > User Reset and choose Confirm.','Type the password and choose DONE. From the factory it is 0000.','The password, the backup and the LUT files stay.'],c:['menub'],go:'6.0.2',p:[44,45]},
 {n:'Put on the handle',say:'handle, carry, handvat monteren',steps:['Take the two screws out of the top of the monitor.','Fix the handle with the same two screws.'],c:['handle'],m:M18,p:17},
 {n:'Take off the stand for a rack',say:'rack mount, remove stand, feet, rackmontage',steps:['Lay the monitor face down on a soft cloth.','Remove the two screws and take off the stand.'],c:['stand','side'],m:DC,p:17}],
 menus:{frame:'menu.html',title:'On-screen menu',intro:'This is a working copy of the screen with the buttons below it. Turn and press the controls, or click a line. The lists below hold every item of the nine menus.',tabs},
 modelNote:'Size, outline, screw holes, vents and the place of the stand follow the dimension drawings on pages 82 to 84. The controls and connectors follow the drawings on pages 7, 14 and 82 to 84, and the colours follow Sony\'s product pictures. No maker logos are shown.',
 unsure:['How far most connectors stick out, and how deep the slots are. The drawings give only a few of these depths.','The exact number of holes in the speakers and the vents.','The inside of the handles and the underside of the stand.','The contacts inside the connectors.','How the lights look when they are off.'],
 gaps:['The manual draws the PC connector but does not say what it is for.',
 {t:'The manual does not explain the ten screws with arrows on the back of the screen part.',m:M24},
 'The picture on the working copy is a simple test picture of our own.',
 'The manual names only white, orange and grey for the menu text. The other colours of the menu here are our choice.',
 'Some menus have more than one page and the manual draws only the first. The copy gives the later pages as a plain text list, not as a screen.',
 'The manual gives no factory value or range for many settings, so those stay empty or do not change.',
 'The drawing of F Key Setting on page 40 shows an older set of functions. The copy follows the table on pages 40 and 41.',
 'The manual does not draw the small adjustment windows, the names of the F buttons on the screen, the signal format display or the place of the time code. The copy gives the values as plain text and shows the time code as dashes in a bar at the top or the bottom.',
 'The manual does not say if WFM and Vector can be on together. The copy shows one at a time.',
 'The manual does not say how large the two pictures of Side by Side are.'],
 sources:[['PVM-X2400',2400,''],['PVM-X2400, second picture',2400,'_1'],['PVM-X1800',1800,''],['PVM-X3200',3200,'']].map(([n,m,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(m,i)}))});
}
