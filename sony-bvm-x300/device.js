/* Sony BVM-X300. Source: Operating Instructions 4-566-075-14(2), software version 1.1, © 2015 Sony. Printed page = PDF page. */
{
const KN=(id,n,label,what,use,k,warn)=>({id,n,label,g:'btn',what,pos:[['Turn right','More'],['Turn left','Less']],use,warn,p:[12,13],k,go:'act:man:'+label});
const controls=[
/* front */
{id:'screen',n:'Screen',g:'front',what:'The OLED panel, 4096 × 2160 pixels. The menu appears on it too.',spec:[['Picture size','663.6 × 349.9 mm, 29.5 inch'],['Shape','17:9'],['Panel','OLED, RGB 10 bit'],['Colour temperatures','D65, D93, D61, D55 and DCI']],use:'Let it warm up for more than 30 minutes for a stable picture.',warn:'Do not leave still pictures, menus or logos on it for a long time. They can burn in.',p:[9,10,29],k:'display oled panel burn-in beeldscherm',go:'act:menu'},
{id:'phones',n:'Headphones jack',g:'front',what:'Stereo sound of the chosen input for headphones.',use:'Choose the audio channels in Audio Setting. The volume belongs to the user preset.',spec:[['Connector','Stereo mini jack']],p:[12,29],k:'headset audio sound volume koptelefoon geluid',go:'u.6'},
/* buttons */
{id:'inhibit',n:'KEY INHIBIT button',label:'KEY INHIBIT',g:'btn',what:'Protects the settings, so nobody can change them by accident.',use:'To turn the protection off, hold the button for more than two seconds.',p:[12,18,29],k:'lock locked buttons do not work vergrendelen',go:'act:inhibit'},
{id:'inputs',n:'SDI 4K and SDI 2K buttons',label:'SDI 4K, SDI 2K',g:'btn',what:'Choose the signal that you see. Both use the SDI IN connectors.',pos:[['SDI 4K','4K signal'],['SDI 2K','2K or HD signal']],use:'Press the same button again to go to the next input setting. Only settings that you marked Not Skip take part.',p:[12,24,25],k:'source select switch camera ingang kiezen',go:'act:in0'},
{id:'options',n:'OPTION 1 and OPTION 2 buttons',label:'OPTION 1, OPTION 2',g:'btn',what:'Meant for future functions. They have no function in the manual for software 1.1.',p:12,k:'option input unused',go:'act:in2'},
{id:'fkeys',n:'Function buttons F1 to F7',label:'F1 to F7',g:'btn',what:'Each one turns a function on or off. You choose what they do.',pos:[['F1','Mono'],['F2','Flicker Free'],['F3','Blue Only'],['F4','Internal Signal'],['F5','User Preset1'],['F6','User Preset2'],['F7','User Preset3']],use:'This is the factory setting. Hold a button to open Function Button Setting and change it.',p:[12,26],k:'assignable shortcut user programmable knoppen',go:'act:hold'},
KN('aperture','APERTURE knob','APERTURE','Changes the sharpness of the picture.','It works only while the MANUAL light below it is on.','sharp soft detail scherpte'),
KN('chroma','CHROMA knob','CHROMA','Changes how strong the colours are.','It works while the MANUAL light below it is on, or while you change Chroma in the menu.','saturation colour kleurverzadiging'),
KN('bright','BRIGHT knob','BRIGHT','Changes the brightness of the picture.','It works while the MANUAL light below it is on, or while you change Brightness in the menu.','brightness dark light black level helderheid'),
KN('contrast','CONTRAST knob','CONTRAST','Changes the contrast of the picture.','It works while the MANUAL light below it is on, or while you change Contrast in the menu.','white level light contrast','With interlaced display on, the highest brightness is half.'),
{id:'manual',n:'MANUAL buttons',label:'MANUAL',g:'btn',what:'Turn the knob above them on and off. The knob works while the light is on.',use:'If you open the same item in User Preset Setting while the light is on, the light goes out and your value is copied to the preset.',p:[13,21],k:'manual adjustment knob enable',go:'act:man:BRIGHT'},
{id:'select',n:'SELECT/ENTER control',label:'SELECT/ENTER',g:'btn',what:'Turn it to move through the menu or to change a value. Press it to confirm.',pos:[['Turn right','Higher value'],['Turn left','Lower value'],['Press, no menu open','Lights the names of the buttons and shows what F1 to F7 do. Press again to hide them'],['Hold over 2 seconds, no menu open','Shows the format of the signal']],p:[13,17,18],k:'encoder ok confirm jog format display',go:'act:press'},
{id:'back',n:'BACK button',label:'BACK',g:'btn',what:'Goes one step back in the menu. Press it before you confirm a value and the old value returns.',use:'The manual says that this does not work for some items.',p:[13,18],k:'undo cancel return terug',go:'act:back'},
{id:'menub',n:'MENU button',label:'MENU',g:'btn',what:'Opens the menu on the screen. Press it again to close it.',use:'The menu closes by itself when you press nothing for one minute.',p:[13,17,18],k:'settings osd instellingen',go:'act:menu'},
{id:'power',n:'Power button and light',label:'⏻',g:'btn',what:'Turns the monitor on and off.',pos:[['Light off','The monitor is off'],['Flashing green','Starting'],['Green','On'],['Red','Sleep. The BKM-16R control unit put the monitor in this state'],['Flashing red, every second','Fault in the power, a circuit board or a sensor. Ask Sony service'],['Flashing red, every two seconds','Fault in a fan. Ask Sony service']],warn:'A monitor that is off still has mains voltage inside while its cable is in the wall.',p:[2,11,13,14],k:'on off standby led error aan uit fan',go:'act:power'},
{id:'status',n:'STATUS light',label:'STATUS',g:'btn',what:'Shows if the picture is HDR, and warns about the screen saver.',pos:[['Blue','HDR picture'],['Slow blue flash','The screen saver is on, in HDR'],['Quick blue flash','The screen saver will start soon, in HDR'],['Slow yellow flash','The screen saver is on'],['Quick yellow flash','The screen saver will start soon']],use:'The screen saver starts after 10 minutes with the same picture. A button or a video signal ends it.',p:[13,22],k:'led lamp hdr indicator blue yellow screen saver',go:'sys.4'},
{id:'overrange',n:'OVER RANGE light',label:'OVER RANGE',g:'btn',what:'Lights amber when the monitor limits its brightness by itself. This is called ABL, Automatic Brightness Limiter.',pos:[['Amber','ABL works'],['Flashing amber, every second or every two seconds','The monitor makes the picture darker to protect the panel from heat']],use:'For HDR, keep the room around 25 °C and do not show a bright still part for long.',p:13,k:'abl warning overheating temperature dark led brightness limiter'},
/* signals */
{id:'sdiin',n:'SDI IN 1 to 4',label:'SDI IN',g:'sig',what:'Four inputs for 3G-SDI and HD-SDI.',use:'Each can carry one 2K or HD picture. A 4K picture comes over two cables (1 and 2, or 3 and 4) or over all four.',spec:[['Connector','BNC, 75 Ω'],['Four cables, square division','1 upper left, 2 upper right, 3 lower left, 4 lower right']],p:[16,28,29],k:'video input bnc quad link dual link 4k ingang',go:'a4.1'},
{id:'sdiout',n:'SDI OUT 1 to 4',label:'SDI OUT',g:'sig',what:'Each one passes on the signal of the SDI IN connector with the same number.',warn:'There is no output while the monitor is off.',spec:[['Connector','BNC, 75 Ω, 3G and HD']],p:[16,29],k:'loop through output bnc doorlus uitgang'},
{id:'audio',n:'AUDIO output jack',label:'AUDIO',g:'sig',what:'Sound of the chosen input, for example for speakers.',use:'Choose the channels in Audio Setting.',spec:[['Connector','Stereo mini jack']],p:[16,29],k:'sound speaker output geluid',go:'au.1'},
/* control and power */
{id:'lan',n:'LAN (10/100) connector',label:'LAN (10/100)',g:'ctl',what:'Connects the optional control unit BKM-16R.',use:'Use a shielded cable. Set the addresses in Serial Remote.',warn:'Do not plug in a cable that can carry too high a voltage.',spec:[['Connector','RJ-45, 10BASE-T/100BASE-TX']],p:[13,14,16,27,29],k:'network ethernet controller remote ip netwerk',go:'nm.2'},
{id:'acin',n:'AC IN socket',g:'ctl',what:'For the mains cable that comes with the monitor.',use:'Slide the supplied plug holder over the cable until it locks, so the plug cannot fall out. Press its levers to take it off.',spec:[['Voltage','AC 100 to 240 V, 50/60 Hz'],['Current','2.8 to 1.2 A'],['Power','About 280 W at most, about 150 W with the factory settings']],p:[16,17,29],k:'mains cable plug holder stroom power supply'},
/* case */
{id:'cabinet',n:'Front of the cabinet',g:'case',what:'The frame around the screen.',spec:[['Width × height','742.4 × 463.5 mm, plus 18 mm for the feet'],['Depth','136.5 mm, 205 mm with the feet'],['Weight','About 16 kg']],p:36,k:'dimensions size weight mass afmetingen gewicht'},
{id:'case',n:'Back of the cabinet',g:'case',what:'Holds the electronics and all connectors.',warn:'Leave more than 40 cm free behind the monitor, and at least 10 cm above it when it stands on a desk.',p:[2,3,36],k:'rear space ventilation dimensions'},
{id:'vents',n:'Vents',g:'case',what:'Openings for the cooling air. The fan always turns while the monitor shows HDR.',warn:'Do not cover them, and keep them free of dust. When the monitor gets too hot, the screen can turn dark and the monitor can turn off.',p:[2,16,23,29],k:'cooling fan hot air dust ventilatie'},
{id:'mount',n:'Mounting holes on the back',g:'case',what:'Six M4 screw holes, in two rows of three. The outer ones are 200 mm apart and the rows 100 mm.',spec:[['Screw','M4, 6 to 7 mm into the cabinet']],p:36,k:'vesa wall arm bracket ophangen'},
{id:'yoke',n:'Yoke mounting holes',g:'case',what:'Six M4 screw holes for a yoke, three on each side and 160 mm apart. Use these to fix the monitor in a vehicle.',spec:[['Screw','M4, 6 to 7 mm into the cabinet']],p:36,k:'vehicle ob van bracket'},
{id:'handle',n:'Handles',g:'case',what:'Two handles at the top of the back.',p:[16,36],k:'carry grip handvat'},
{id:'stand',n:'Feet',g:'case',what:'The two feet under the monitor.',spec:[['Width × depth','45 × 205 mm']],p:36,k:'stand foot base voet'}];
/* every line of the menus comes from menus.js, the same list that the working copy uses */
const list=o=>{if(!Array.isArray(o)||o.length<2)return;return[...new Set(o.map(x=>/^CH\d+$/.test(x)?'CH1 to CH16':/^Input Setting\d$/.test(x)&&o.includes('Input Setting4')?'Input Setting1 to Input Setting4':/^User Preset\d$/.test(x)?'User Preset1 to User Preset5':x))].join(', ')};
const KW={EOTF:'gamma hdr pq slog',Contrast:'white brightness',Brightness:'dark light black helderheid',Chroma:'saturation colour','Color Temp.':'white point d65 kleurtemperatuur',Volume:'loud sound geluid','User Reset':'factory reset default','IP Address':'network','LED Brightness':'button light dim','Screen Saver':'gets darker by itself','Image Division':'2si square quad','Flicker Free':'flicker 24p knipperen'};
const PGS=HX.PG,row=(p,i,nm,wh)=>{const q=PGS[p].rows[i],at=[],c=q[0];let l=c;for(let j=i-1;j>=0&&l>0;j--)if(PGS[p].rows[j][0]<l){at.unshift(PGS[p].rows[j][1]);l=PGS[p].rows[j][0]}const w=wh||q[4];return{n:nm||q[1],what:/[.!?]$/.test(w)?w:w+'.',at:[PGS[p].t,...at].join(' > '),go:p+'.'+i,p:q[5],opts:list(typeof q[2]=='function'?q[2](()=>''):q[2]),k:KW[q[1]]}};
const items=ps=>ps.flatMap(p=>PGS[p].rows.flatMap((q,i)=>{if(!q[2]&&q[4]=='Only shown'&&p!='s'||q[4]=='')return[];
 if(p=='fk'||p=='nf')return q[1]=='F1'?[row(p,i,p=='fk'?'F1 to F7':'F1 to F16',p=='fk'?'What each function button on the front does':'What the function buttons of the control unit do')]:[];
 if(/Skip/.test(q[2])&&q[1]!='Input Setting1')return[];if(/Skip/.test(q[2]))return[row(p,i,'Input Setting1 to Input Setting4')];
 return[row(p,i)]}));
const tabs=[{n:'How to',items:[
 {n:'Open the menu and change something',what:'Press MENU. Turn SELECT/ENTER to an icon and press it, then do the same for the item. Turn to change the value and press to keep it.',warn:'White lines can be changed. Black lines cannot.',p:[17,18],go:'act:menu',k:'use menu navigate'},
 {n:'Undo a change',what:'Press BACK before you press SELECT/ENTER. The old value returns.',p:18,go:'act:back',k:'cancel'},
 {n:'Protect the settings',what:'Press KEY INHIBIT to protect everything. Password Lock in the Security menu protects only color temperature User1 and User Preset1.',p:[18,28],go:'pl.0',k:'lock password'},
 {n:'Change what an F button does',what:'Hold the button. Function Button Setting opens and you pick another function.',p:[12,26],go:'act:hold',k:'assign'}]},
 {n:'Status',items:items(['s'])},{n:'User Preset Setting',items:items(['u'])},{n:'Color Temp.',items:items(['c'])},{n:'System Setting',items:items(['sys'])},{n:'Input Setting: SDI 4K',items:items(['a4'])},{n:'Input Setting: SDI 2K/HD',items:items(['a2'])},{n:'Buttons, audio, test picture, gamut',items:items(['fk','au','is','gm'])},{n:'Serial Remote',items:items(['r','nm','nc','nf'])},{n:'Security',items:items(['p','pl'])},
 {n:'Functions of the F buttons',what:'These functions can go on F1 to F7. Click one to see it on the working copy.',p:26,items:HX.FUNCS.flatMap(([n,what,p])=>{const m=n.match(/^(Input Setting|User Preset)(\d)/);return m?m[2]=='1'?[{n:m[1]+'1 to '+m[1]+(m[1][0]=='I'?4:5),what:m[1][0]=='I'?'Switch to that setting of the chosen input.':'Switch to that user preset.',p,go:'act:fn:'+n}]:[]:[{n,what,p,go:'act:fn:'+n}]})},
 {n:'SDI cables',what:'Which connector carries which part of the picture.',p:28,items:[
 {n:'One cable, 3G or HD',what:'Any of the connectors SDI IN 1 to 4. That gives up to four signals.',p:28,go:'a2.1',k:'single link 2k hd'},
 {n:'Two cables, 3G',what:'Link 1 on connector 1 and link 2 on connector 2, or link 1 on 3 and link 2 on 4. The two free connectors can take other 2K or HD signals.',p:28,go:'a4.1',k:'dual link'},
 {n:'Four cables, 2-sample interleave',what:'Link 1 to 4 on connectors 1 to 4.',p:28,go:'a4.3',k:'quad link 2si'},
 {n:'Four cables, square division',what:'1 upper left, 2 upper right, 3 lower left, 4 lower right.',p:28,go:'a4.3',k:'quad link sqd'}]},
 {n:'Control unit BKM-16R',what:'What the buttons of the optional control unit do with this monitor.',p:14,items:[
 {n:'Buttons 1 and 2',what:'1 is the same as SDI 4K, 2 the same as SDI 2K.',p:14},
 {n:'Buttons 5 to 9',what:'The same as F1 to F5 on the front.',p:14},
 {n:'MONITOR switch',what:'Puts the monitor to sleep and wakes it. The power light is red during sleep.',p:14,k:'standby'},
 {n:'PHASE knob',what:'Works only while you adjust a colour temperature.',p:14},
 {n:'F1 to F16',what:'You choose their functions in Serial Remote > Controller.',p:[14,28],go:'nf.0'}]}];
/* ---------- model. Scale: 1 unit = 50 mm. The monitor stands on its feet and you look at the screen: x to the right, y up, z towards you.
   z = 0 is the front of the bezel, x = y = 0 the middle of the cabinet. Everything is measured in the drawings on p. 12, 16 and 36.
   U turns millimetres into units. Y turns millimetres below the top edge into y. ---------- */
const PI=Math.PI,U=m=>m*.02;
function build(k){
 const T=k.T,add=k.put,P=k.part,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const CAB=M('#1a1b1d',.6,.15),CASE=M('#1c1e20',.6,.18),PANEL=M('#131415',.62,.1),BLK=M('#0d0e0f',.6),DARK=M('#050606',.95,0),KEY=M('#8b8f90',.5,.05),NIC=M('#a39a86',.32,.6),GOLD=M('#d9b45a',.3,.8),PLATE=M('#a9a8a0',.4,.45),SCR=M('#3a3d40',.4,.55),LINE='#e3e6e6',KNOB=M('#141516',.5,.1),RUB=M('#111213',.85,0);
 const W=742.4,H=463.5,Y=v=>U(H/2-v);
 const cross=(r,m=SCR)=>{const g=new T.Group;g.add(k.cyl(U(r),U(.9),m,{top:U(r*.86)}));for(const a of[0,PI/2]){const q=k.box(U(r*1.15),U(r*.26),.004,DARK);q.rotation.z=a+.35;add(g,q,0,0,U(.95))}return g};

 /* ===== front: the bezel is 41.5 mm deep and ends 413.5 mm below the top. The strip below it lies 13 mm back and is 4 mm narrower on each side ===== */
 const front=k.group(null,0,0,0),zs=-U(13),YB=413.5;
 {const a=U(W/2),t=Y(0),b=Y(YB),s=new T.Shape,h=new T.Path,o=U(331.8),y1=Y(27.8),y0=Y(377.7);s.moveTo(-a,b);s.lineTo(a,b);s.lineTo(a,t);s.lineTo(-a,t);s.closePath();h.moveTo(-o,y0);h.lineTo(-o,y1);h.lineTo(o,y1);h.lineTo(o,y0);h.closePath();s.holes.push(h);
  add(front,k.ext(s,U(6.5),CAB,.012),0,0,-U(6.5));
  add(front,k.rbox(U(W)-.006,Y(0)-Y(YB)-.006,U(35),U(1.4),CAB,.01),0,(Y(0)+Y(YB))/2,-U(41.5));
  add(front,k.rbox(U(W-8.4),Y(400)-Y(H),U(28.5),U(1.4),CAB,.012),0,(Y(400)+Y(H))/2,-U(41.5))}
 P('cabinet',front,{zoom:22,at:[U(350),Y(200),0],n:[.3,.2,1]});
 {const g=k.group(front,0,Y(202.75),-U(5.6));add(g,k.box(U(663.6),U(349.9),.02,M('#08090a',.22,.3)),0,0,-.012);g.add(k.screen(U(663.6),U(349.9),1400,(x,w,h,st)=>HX.draw(x,w,h,st&&st.ui||HX.S0())));P('screen',g,{zoom:18,at:[0,U(70),0]})}

 /* ===== headphones jack ===== */
 {const g=k.group(null,-U(281),Y(443.5),zs);g.add(k.ring(U(4),U(2.6),U(1),BLK));g.add(k.ring(U(2.6),U(1.8),U(.7),NIC));g.add(k.cyl(U(1.8),.004,DARK));P('phones',g,{zoom:5});
  const q=k.group(front,-U(281),Y(432),zs+.003),a=new T.Shape;a.absarc(0,0,U(3),-.25,PI+.25,false);a.absarc(0,0,U(2.6),PI+.25,-.25,true);q.add(k.ext(a,.003,k.mat(LINE),0));for(const s of[-1,1])add(q,k.box(U(1.1),U(2.2),.003,LINE),s*U(2.5),-U(1.7),0)}

 /* ===== control panel, enlarged drawing on p. 12 at 600 dpi: 8.352 pixels per mm, 383.6 x 40.2 mm. a, b = pixels in that drawing ===== */
 {const cw=383.6,ch=40.2,f=k.group(null,U(138.3),Y(437.6),zs),x=v=>U((v-33)/8.352-cw/2),y=v=>U(ch/2-(v-120)/8.352),z=U(.5),tx=(s,a,b,h=2.1,o={})=>add(f,k.text(s,{h:U(h),color:LINE,...o}),x(a),y(b),z+.004);
 f.add(k.rbox(U(cw),U(ch),U(.5),U(1.4),PANEL,.004));
 const OFF=k.mat('#4a4e50',{roughness:.5}),lit=(a,b)=>k.mat(a,{emissive:b,emissiveIntensity:1,roughness:.4}),ON=lit('#0c4a18','#3cf060'),BLUE=lit('#0c1c5a','#4a7dff'),L={};
 const but=(id,a,b,led,key)=>{const g=k.group(f,x(a),y(b),z);g.add(k.frame(U(7.4),U(7.4),U(.35),U(.7),U(1.1),BLK));g.add(k.rbox(U(5.8),U(5.8),U(1.4),U(.7),KEY,.012));if(led){add(g,k.frame(U(4.4),U(4.4),.004,U(.5),U(.25),BLK),0,0,U(1.4));const l=k.cyl(U(.95),.007,OFF);add(g,l,0,0,U(1.4));L[key||id]=l}P(id,g,{press:.02,zoom:5,at:[0,0,U(1.4)]});return g};
 tx('KEY INHIBIT',151,242,1.8);but('inhibit',151,310,1);
 for(const a of[231,693])add(f,k.rbox(U(3.4),U(9.8),U(5),U(.7),CAB,.012),x(a),y(310),z);
 [['SDI 4K',312,308],['SDI 2K',411,412],['OPTION 1',512,511],['OPTION 2',610,613]].forEach(([n,a,l],i)=>{tx(n,l,242,1.8);but(i<2?'inputs':'options',a,310,1,'in'+i)});
 [776,874,974,1073,1173,1274,1373].forEach((a,i)=>{tx('F'+(i+1),a,239,2.5);but('fkeys',a,310,1,'f'+i)});
 /* knobs with their MANUAL buttons */
 [['aperture','APERTURE',1650],['chroma','CHROMA',1891],['bright','BRIGHT',2136],['contrast','CONTRAST',2376]].forEach(([id,n,a])=>{tx(n,a,168,2);const g=k.group(f,x(a),y(260),z);g.add(k.cyl(U(8.1),U(1.2),BLK));g.add(k.cyl(U(7.6),U(8.8),KNOB,{top:U(5.5),seg:64}));add(g,k.cyl(U(5.2),U(3),KNOB,{seg:64}),0,0,U(8.8));P(id,g,{turn:1,zoom:5,at:[0,0,U(11.8)]});tx('MANUAL',a,343,1.9);but('manual',a,390,1,'m'+n)});
 tx('SELECT/ENTER',2622,250,1.9);{const g=k.group(f,x(2620),y(334),z);g.add(k.cyl(U(8.1),U(1.2),BLK,{seg:64}));const s=new T.Shape,n=16;for(let a=0;a<=n*8;a++){const t=a/(n*8)*2*PI,r=U(6-.45*(.5-.5*Math.cos(t*n)));a?s.lineTo(Math.cos(t)*r,Math.sin(t)*r):s.moveTo(r,0)}add(g,k.ext(s,U(11),KNOB,.02),0,0,U(1.2));add(g,k.cyl(U(4.8),.01,M('#1d1e20',.45)),0,0,U(12.2)-.004);P('select',g,{turn:1,press:.03,zoom:5,at:[0,0,U(12)]})}
 tx('BACK',2769,301,1.9);but('back',2771,371);tx('MENU',2898,301,1.9);but('menub',2899,371);
 const lamp=(id,a,b,r=.95)=>{const g=k.group(f,x(a),y(b),z);g.add(k.ring(U(r+.25),U(r),.006,BLK));const l=k.cyl(U(r),.008,OFF);g.add(l);P(id,g,{zoom:4.5});return l};
 const st=lamp('status',2771,191);tx('STATUS',2771,166,1.8);lamp('overrange',2899,191);tx('OVER RANGE',2895,166,1.8);const pl=lamp('power',3036,298);
 {const g=k.group(f,x(3069),y(299),z+.003),a=new T.Shape;a.absarc(0,0,U(1.8),2.2,.95,false);a.absarc(0,0,U(1.45),.95,2.2,true);g.add(k.ext(a,.003,k.mat(LINE),0));add(g,k.box(U(.35),U(2),.003,LINE),0,U(1),0)}
 for(const s of[-1,1])add(f,k.rbox(U(2.8),U(9.8),U(5),U(.7),CAB,.012),x(3063)+s*U(7.4),y(371),z);but('power',3063,371);
 /* lights follow the working menu */
 k.screens.push(s=>{const u=s&&s.ui||HX.S0(),on=u.pw,q=(l,v)=>l.material=on&&v?ON:OFF;q(L.inhibit,u.key);for(let i=0;i<4;i++)q(L['in'+i],u.inp==i);for(let i=0;i<7;i++)q(L['f'+i],HX.lit(u,HX.fk(u,i)));for(const n of['APERTURE','CHROMA','BRIGHT','CONTRAST'])q(L['m'+n],u.man[n]);pl.material=on?ON:OFF;st.material=on&&HX.isHDR(u)?BLUE:OFF})}

 /* ===== back. X, V: pixels in the drawing on p. 16 at 600 dpi, 2.865 per mm, turned into x (seen from behind) and mm below the top ===== */
 const X=v=>U((v-1089.5)/2.865),V=v=>Y((v-19)/2.865),w=v=>U(v/2.865),zc=-U(43.5),zd=-U(136.5),cs=k.group(null,0,0,0);
 add(cs,k.rbox(w(2092-86),w(1345-22),U(2)+.01,U(1),CASE,.01),0,(V(22)+V(1345))/2,zc);
 /* deep middle part, with a corner left open for the mains socket, and the L-shaped part with the connectors */
 const C=k.face(null,'right',0,0,zc),R=k.face(null,'right',0,0,zd),dz=U(93),poly=(p,d,m,b)=>k.ext(k.shape(p.map(([a,q])=>[X(a),V(q)])),d,m,b);
 {const mid=[[541,1082],[658,1082],[658,1308],[1375,1308],[1375,1032],[1639,1032],[1639,26],[541,26]],q=k.group(C,0,0,0);q.add(poly(mid,dz,CASE,.01));
  const l=[[1375,1308],[2018,1308],[2018,202],[1639,202],[1639,1032],[1375,1032]];q.add(poly(l,dz-.012,CASE,.01));
  q.add(poly([[541,1308],[658,1308],[658,1082],[541,1082]],U(71),CASE,.006));
  /* cover plate on the shallow left part */
  q.add(poly([[139,1206],[507,1206],[507,1174],[499,1174],[499,550],[504,550],[504,518],[141,518],[141,550],[146,550],[146,1174],[139,1174]],U(1.2),CASE,.005));
  const fr=k.group(q,(X(240)+X(309))/2,(V(1227)+V(1324))/2,0);fr.add(k.frame(w(69),w(97),U(1.4),U(3),U(2),CAB));fr.add(k.rbox(w(57),w(85),U(.9),U(2),BLK,.004));
  add(q,k.rbox(w(172),w(72),U(.6),U(4),M('#26282a',.55),.004),X(1760),V(1261),dz-.012);
  P('case',q,{n:[.35,.25,1],zoom:20,at:[-U(60),Y(200),dz]});P('case',cs)}
 /* vents: square holes, 8 and 13 columns, 14 rows */
 for(const[x0,n]of[[694,8],[986,13]]){const g=k.group(R,0,0,0),v=[],a=w(11)/2;for(let i=0;i<n;i++)for(let j=0;j<14;j++){const x=X(x0+i*17.2),y=V(1027+j*17.2);v.push(x-a,y-a,0,x+a,y-a,0,x+a,y+a,0,x-a,y-a,0,x+a,y+a,0,x-a,y+a,0)}const b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.computeVertexNormals();const o=k.mesh(b,DARK);o.castShadow=false;add(g,o,0,0,.004);P('vents',g,{zoom:8,at:[X(x0+(n-1)*8.6),V(1139),0]})}
 const hole=(f,a,b,r)=>{const g=k.group(f,X(a),V(b),0);g.add(k.ring(U(r+1),U(r),.012,SCR));g.add(k.cyl(U(r),.006,DARK));return g};
 for(const a of[803,1089,1375])for(const b of[460,747])P('mount',hole(R,a,b,1.7),{zoom:7});
 for(const a of[117,2062])for(const b of[217,674,1132])P('yoke',hole(C,a,b,1.5).translateZ(.012),{zoom:7});

 /* ===== connectors ===== */
 const F2=k.group(R,0,0,-.012),tx=(s,a,b,h=2.4,o={})=>add(F2,k.text(s,{h:U(h),color:LINE,...o}),X(a),V(b),.03);
 {const g=k.group(F2,(X(1381)+X(1960))/2,(V(1046)+V(1218))/2,0);g.add(k.frame(w(579),w(172),.03,U(4),U(3.4),CASE));add(g,k.rbox(w(560),w(152),.018,U(3),M('#141517',.6),.004),0,0,0)}
 const bnc=(id,a,b)=>{const g=k.group(F2,X(a),V(b),.018);g.add(k.cyl(U(6.6),U(.8),NIC));g.add(k.tube(U(4.8),U(4.8),U(4),U(11),NIC));add(g,k.cyl(U(4),U(3),M('#a9a48f',.6,0)),0,0,U(.6));add(g,k.cyl(U(.9),U(9),GOLD),0,0,U(.6));for(const s of[-1,1]){const q=k.cyl(U(.9),U(1.4),NIC);q.rotation.y=s*PI/2;add(g,q,s*U(4.6),0,U(8.6))}{const q=k.box(U(8),U(4.4),U(.8),NIC);q.rotation.z=.56;add(g,q,U(4),U(2.6),U(.4))}add(g,k.cyl(U(2.8),U(.8),NIC),U(7.2),U(4.5),0);add(g,cross(2.2),U(7.2),U(4.5),U(.7));P(id,g,{zoom:4.5,at:[0,0,U(11)]})};
 [1725,1782.5,1840,1897.5].forEach((a,i)=>{bnc('sdiin',a,1092.5);bnc('sdiout',a,1150)});
 {const g=k.group(F2,X(1473),V(1149.5),.018);g.add(k.rbox(w(134),w(87),U(1),U(7),PLATE,.006));}
 {const g=k.group(F2,X(1454),V(1150.5),.018+U(1));g.add(k.frame(w(76),w(63),U(1.4),U(3.4),U(1.6),NIC));add(g,k.rbox(w(48),w(43),U(.8),U(.6),BLK,.004),0,0,0);add(g,k.plate([[-5.9,5.1],[-5.9,-2.2],[-3.2,-2.2],[-3.2,-4],[-2.4,-4],[-2.4,-5.8],[2.4,-5.8],[2.4,-4],[3.2,-4],[3.2,-2.2],[5.9,-2.2],[5.9,5.1]].map(([u,v])=>[U(u),U(v)]),.004,DARK,0),0,0,U(.8));for(let i=0;i<8;i++)add(g,k.box(U(.5),U(2.6),.006,GOLD),U(-3.6+i*1.03),U(3.6),U(.8)+.002);P('lan',g,{zoom:4.5})}
 {const g=k.group(F2,X(1511),V(1149),.018+U(1));g.add(k.ring(U(4.3),U(1.9),U(2),BLK));add(g,k.ring(U(2.7),U(1.9),U(.4),NIC),0,0,U(2));add(g,k.cyl(U(1.9),.004,DARK),0,0,0);P('audio',g,{zoom:4.5})}

 /* ===== mains socket, on its side in the open corner. Upright drawing turned a quarter ===== */
 {const o=k.group(C,X(588.8),V(1197),U(71)),g=new T.Group,s=new T.Shape,e=k.shape([[-25,-14],[25,-14],[25,14],[-25,14]].map(([u,v])=>[U(u),U(v)]));g.rotation.z=PI/2;o.add(g);g.add(k.rbox(U(50.3),U(28.1),U(3),U(6),M('#2a2c2e',.5,.2),.01));
  const ring=(w,h,c)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c]].map(([u,v])=>[U(u),U(v)]),q=new T.Shape(ring(29,24,2).map(q=>new T.Vector2(...q)));q.holes.push(new T.Path(ring(23.7,16,5).map(q=>new T.Vector2(...q))));add(g,k.ext(q,U(14),BLK,.012),0,0,U(3));add(g,k.plate(ring(23.7,16,5),U(1),BLK,0),0,0,U(3));for(const[u,v]of[[-7,-1.6],[7,-1.6],[0,3.6]])add(g,k.box(U(2),U(4.2),U(10),NIC),U(u),U(v),U(4));
  for(const a of[-1,1]){add(g,k.box(U(1.6),U(12),U(11),BLK),a*U(19.5),0,U(3));for(const b of[-1,1])add(g,k.box(U(5.6),U(1.6),U(11),BLK),a*U(17),b*U(6.6),U(3))}P('acin',o,{zoom:5,at:[0,0,U(17)]})}

 /* ===== handles: 131 mm wide, 30 mm high, 40 mm deep, with two screws each ===== */
 for(const c of[310.5,1868.5]){const g=k.group(C,X(c),V(103),0),L=U(65.4),h=U(40),r=U(8),i=U(40),hi=U(24),ri=U(5),t=new T.Shape;t.moveTo(-L,0);t.lineTo(-L,h-r);t.absarc(-L+r,h-r,r,PI,PI/2,true);t.lineTo(L-r,h);t.absarc(L-r,h-r,r,PI/2,0,true);t.lineTo(L,0);t.lineTo(i,0);t.lineTo(i,hi-ri);t.absarc(i-ri,hi-ri,ri,0,PI/2);t.lineTo(-i+ri,hi);t.absarc(-i+ri,hi-ri,ri,PI/2,PI);t.lineTo(-i,0);t.closePath();const m=k.ext(t,U(28),CAB,.03);m.rotation.x=PI/2;add(g,m,0,U(14),0);for(const e of[-1,1]){const q=k.group(g,e*w(153.5),0,h);q.add(k.cyl(w(15),.004,DARK));q.add(cross(3))}P('handle',g,{zoom:8,at:[0,0,h]})}

 /* ===== feet: 45 x 205 mm, thicker in the middle. Profile from the side drawing on p. 36, 1.99 pixels per mm ===== */
 for(const s of[-1,1]){const g=k.group(null,s*(X(2092)-w(66)),0,0),q=([a,b])=>[U((245-a)/1.99),Y((b-53)/1.99)],p=[[127,1007],[127,992],[131,988],[272,979],[272,968],[350,968],[358,978],[531,988],[535,992],[535,1007]].map(q),m=k.ext(k.shape(p),U(45),CAB,.02);m.rotation.y=-PI/2;add(g,m,U(22.5),0,0);P('stand',g,{zoom:9,n:[.3,.3,1],at:[0,Y(470),U(40)]})}
}
const url='https://archive.org/download/sony_BVM-X300_Operating_Instructions_1.1_r2/BVM-X300_Operating_Instructions_1.1_r2.pdf';
Guide({title:'Sony BVM-X300',maker:'Sony',intro:'A 30-inch 4K OLED master monitor to judge the final picture of a film or programme, in SDR and HDR. Click any part to see what it does.',example:'brightness',
 manual:{name:'BVM-X300 Operating Instructions (PDF)',url,date:'Sony, document 4-566-075-14(2), software version 1.1, © 2015',note:'The Internet Archive hosts this copy of Sony\'s manual.'},
 groups:[{id:'front',n:'Screen and sound',zoom:21},{id:'btn',n:'Buttons, knobs and lights',zoom:11},{id:'sig',n:'Video and audio connectors',zoom:10},{id:'ctl',n:'Network and power',zoom:9},{id:'case',n:'Case, vents and mounting',zoom:22}],
 floor:-5.01,dist:26,center:[0,0,-1.2],
 views:{three:{n:'Overview',az:-24,el:10,d:26},front:{n:'Front',az:0,el:0,d:24},ctrl:{n:'Buttons',az:0,el:8,d:10,t:[2.8,-4.1,0]},side:{n:'Side',az:90,el:0,d:22},rear:{n:'Back',az:180,el:0,d:25},rq:{n:'Back, angled',az:148,el:16,d:26},con:{n:'Connectors',az:180,el:4,d:8,t:[-4,-3.2,-2.7]},ac:{n:'Mains socket',az:166,el:8,d:9,t:[3.4,-3.3,-2.4]}},
 controls,build,start:{n:'Pick a control',what:'Drag to turn the monitor. Click a button, knob, light or connector to read what it does, or start with the buttons below the model. The menu further down works, and the screen on this model shows the same.'},
 tasks:[
 {n:'Choose another input',say:'switch input, select camera, change source, sdi, ander signaal, ingang',steps:['Press SDI 4K or SDI 2K.','Press the same button again for the next input setting, if you marked more than one as Not Skip.'],c:['inputs'],go:'act:in1',p:[12,24]},
 {n:'Set which connector an input button uses',say:'assign input, no picture, wrong input, 4k sdi, quad link, dual link',steps:['Open User Configuration > Input Setting and choose SDI 4K/UHD or SDI 2K/HD.','Choose the connectors at Input.','For 4K, set Image Division too.'],c:['menub','sdiin'],go:'a4.1',p:[22,23,24]},
 {n:'Make the picture brighter or darker',say:'brightness, contrast, backlight, too dark, too bright, helderheid',steps:['Press MANUAL below BRIGHT or CONTRAST. Its light comes on.','Turn the knob to the right for more, to the left for less.'],c:['bright','contrast','manual'],go:'act:man:BRIGHT',p:13},
 {n:'Change the strength of the colours',say:'chroma, saturation, colour level, kleurverzadiging',steps:['Press MANUAL below CHROMA.','Turn the knob. Right is stronger.'],c:['chroma','manual'],go:'act:man:CHROMA',p:[12,13]},
 {n:'Make the picture sharper',say:'aperture, sharpness, detail, soft, scherpte',steps:['Press MANUAL below APERTURE.','Turn the knob to the right.'],c:['aperture','manual'],go:'act:man:APERTURE',p:12},
 {n:'Turn the sound up or down',say:'volume, louder, quieter, headphones, geluid harder',steps:['Open User Preset Setting > Volume.','Turn SELECT/ENTER to change it and press it.'],c:['phones'],go:'u.6',p:20},
 {n:'Choose which audio channels you hear',say:'audio channel, left right, sdi embedded audio, ch1 ch2, geluidskanaal',steps:['Open User Configuration > Audio Setting.','Choose Left Audio and Right Audio. Both must be in CH1 to CH8, or both in CH9 to CH16.'],c:['phones','audio'],go:'au.1',p:[26,27]},
 {n:'Show an HDR picture correctly',say:'hdr, pq, s-log3, eotf, gamma, washed out, flat picture, grijs beeld',steps:['Open the page of your input in User Configuration > Input Setting.','Choose the EOTF of your signal. Those with (HDR) show HDR.','Choose Color Space and Transfer Matrix too.','The STATUS light is blue in HDR.'],c:['status','menub'],go:'a4.7',p:[13,23,25]},
 {n:'Stop the picture from flickering',say:'flicker free, flicker, 24p, 50i, knippert',steps:['Press F2 (factory setting), or set Flicker Free to On in System Setting.','Things that move quickly can then get a blurred edge.','In HDR the monitor decides this by itself.'],c:['fkeys'],go:'sys.2',p:[12,22]},
 {n:'Look for noise in the picture',say:'blue only, noise, compression, ruis',steps:['Press F3 (factory setting) for Blue Only.'],c:['fkeys'],go:'act:fn:Blue Only',p:[12,26]},
 {n:'See the picture in black and white',say:'mono, monochrome, zwart wit',steps:['Press F1 (factory setting). Press it again for colour.'],c:['fkeys'],go:'act:fn:Mono',p:[12,26]},
 {n:'Show a test picture from the monitor itself',say:'internal signal, test pattern, pluge, grey, white, ramp, colour bars, kleurenbalk',steps:['Press F4 (factory setting).','Choose another picture in Internal Signal Setting > Pattern.'],c:['fkeys'],go:'act:fn:Internal Signal',p:[12,26,27]},
 {n:'Switch between picture presets',say:'user preset, recall look, preset kiezen',steps:['Press F5, F6 or F7 (factory setting) for User Preset1, 2 or 3.','All five are in User Preset Setting.'],c:['fkeys'],go:'act:fn:User Preset2',p:[12,20,26]},
 {n:'See colours that are out of range',say:'gamut, rec709, p3, zebra, out of gamut, bt2020',steps:['Open User Configuration > Gamut Marker Setting.','Choose the target and set Gamut Marker to On.','It works when Color Space is ITU-R BT.2020.'],c:['menub'],go:'gm.0',p:27},
 {n:'See what signal comes in',say:'signal format, resolution, frame rate, status, welk formaat',steps:['With no menu open, hold SELECT/ENTER for more than two seconds.','Or open the Status menu for all details.'],c:['select'],go:'s.0',p:[13,19]},
 {n:'Change what an F button does',say:'assign function key, user button, shortcut, knop instellen',steps:['Hold the button until Function Button Setting opens.','Turn SELECT/ENTER to another function and press it.'],c:['fkeys','select'],go:'act:hold',p:[12,26]},
 {n:'Unlock the buttons',say:'buttons do not work, locked, key inhibit, cannot change settings, geblokkeerd',steps:['Hold KEY INHIBIT for more than two seconds.'],c:['inhibit'],go:'act:inhibit',p:[12,18,29]},
 {n:'Stop the picture from getting darker by itself',say:'screen saver, dims, burn-in, dark after a while, scherm wordt donker',steps:['Does STATUS flash? That is the screen saver. Set Screen Saver to Off in System Setting. In HDR it is always on.','Is OVER RANGE on or flashing? Then the monitor protects its panel. Keep the room around 25 °C and avoid bright still parts.'],c:['status','overrange','vents'],go:'sys.4',p:[13,22,24]},
 {n:'Connect a control unit',say:'ip address, lan, bkm-16r, remote, netwerk',steps:['Connect the BKM-16R to LAN with a shielded cable.','Open Serial Remote > Monitor and set Connection to Peer to Peer for one unit, or to LAN.','Set the address in Network Setting and choose Confirm.'],c:['lan'],go:'r.2',p:[16,27]},
 {n:'Go back to the factory settings',say:'reset, default, factory, fabrieksinstellingen',steps:['Open User Configuration > System Setting > User Reset and choose Confirm.','Color temperatures User1 to User5, User Preset1 and the password stay.'],c:['menub'],go:'sys.6',p:22}],
 menus:{frame:'menu.html',title:'On-screen menu',intro:'This is a working copy of the screen with the buttons below it. Turn and press the controls, or click a line. The lists below hold every item of the six menus.',tabs},
 modelNote:'Size, outline, screw holes, handles and feet follow the dimension drawings on page 36. The controls and connectors follow the drawings on pages 12 and 16. The colours follow a product picture. No maker logos are shown.',
 unsure:['How deep the part with the connectors is. The manual shows it only from behind, so it is as deep as the middle part here.','The rounded rectangle at the lower left of the back, the large cover above it and the plate below the connectors. The manual draws them but does not name them.','The side drawing shows bevelled edges on the deep middle part. How they run is not clear, so the edges are straight here.','The printing on the back. The drawing shows none, so only this guide names the connectors.','The top, the underside and the other side. No drawing shows them, so they are plain here.','The contacts inside the connectors, and how the lights look when they are off.'],
 gaps:['The manual leaves the values out of its menu pictures and gives almost no factory settings. The copy shows three dashes there.','The manual gives no numbers for contrast, brightness, chroma, aperture and volume, so the copy leaves them empty.','The manual prints the menus in black and white. It says that the chosen line is yellow, that white lines can be changed and that black lines cannot. The grey background and the test picture are our own.','The manual does not show how large the menu is on the screen.','It has no picture of the second page of the SDI 2K/HD input settings, Network Setting, Password Lock and the button settings of the control unit. The copy gives those pages as a plain text list, not as a screen.','The manual does not draw the screens for gain and bias, the password, the signal format or the names of the F buttons, so the copy does not draw them.','The manual was written for software version 1.1. Later versions can have more functions.'],
 sources:[{n:'Product picture of the front (hosted by Adorama)',url:'https://www.adorama.com/images/Large/sobvmx300.jpg'}]});
}
