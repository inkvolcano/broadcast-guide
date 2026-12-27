/* Sony HSC300RF, HSC100RF, HSC300R and HSC100R. Source: Operation Manual in French, 1st edition, 4-479-636-21(1). Printed page = PDF page. */
{
const RETN='You can give this button another job in the menu.',UC=['300f','100f','300','100'],CE=['ce'],STD='Works only without a control unit or remote panel.';
const controls=[
/* handle */
{id:'incom1',n:'INCOM button (ENG on CE models)',g:'handle',what:'Turns on your intercom microphone while you hold it, so you can talk to the crew.',use:'On CE models it also picks the engineer line. '+RETN,p:8,go:'10|3'},
{id:'ret1-handle',n:'RET 1 button on the handle',g:'handle',what:'Shows return video 1 from the camera control unit in your viewfinder while you hold it.',use:'It does the same as RET 1 on the rear panel. '+RETN,p:8,k:'return video',go:'10|2'},
{id:'shoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory with a 1/4-inch screw.',p:8},
{id:'tally',n:'Tally lamp and switch',g:'handle',what:'Lights when the control unit receives a tally signal, or when someone presses CALL.',pos:[['ON','The lamp can light'],['OFF','The lamp stays dark']],use:'The CALL/TALLY menu page sets which calls light it.',p:[10,42],go:'M08|0',k:'red light on air'},
{id:'vfconn',n:'VF connector',g:'handle',what:'Takes the viewfinder cable.',spec:[['Connector','20-pin']],p:[9,49],k:'viewfinder'},
{id:'vfring',n:'Viewfinder shoe and left-right ring',g:'handle',what:'Holds the viewfinder. Loosen the ring to slide the viewfinder left or right, then tighten it again.',use:'You also loosen it when you attach or remove the viewfinder.',warn:'Do not leave the camera with the eyepiece facing the sun. Sunlight focused in the viewfinder can start a fire.',p:[8,14]},
{id:'vflever',n:'Viewfinder LOCK lever',label:'LOCK',g:'handle',what:'Locks the front-to-back position of the viewfinder.',pos:[['Pulled back','The viewfinder can slide, up to 53 mm'],['Forward','Locked']],p:[8,14]},
{id:'strap',n:'Shoulder strap posts',g:'handle',what:'Clip one end of a shoulder strap to each post. One is on the front leg of the handle, the other at the rear of the body.',p:[9,10]},
/* lens and front */
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the notch at the top of the mount.',spec:[['Sensor','Three 2/3-type progressive CCDs, 1920 x 1080']],use:'After changing a lens, check the flange focal length. See "Set the back focus" under How to.',p:[13,19,49]},
{id:'lenslever',n:'Lens fixing lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the mount cap'],['Push down','Locks the lens']],warn:'Support the lens with your hand until the lever is down.',p:[8,13]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Lift the lens fixing lever to take it off.',warn:'Always fit the cap when there is no lens.',p:8},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place. It can also hold the cable of a microphone.',p:[8,13,15]},
{id:'nd',n:'ND filter knob',g:'front',what:'Turns the ND filter wheel. ND filters make the picture darker in bright light.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/16 ND'],['4','1/64 ND']],use:'It is the inner knob on the HSC300RF and HSC300R, and the only filter knob on the HSC100RF and HSC100R. Choose the filter before you set white balance.',p:[9,17],k:'neutral density filter'},
{id:'cc',n:'CC filter knob',g:'front',m:['300f','300','ce'],what:'Turns the colour temperature filter wheel, on the HSC300RF and HSC300R only.',pos:[['A','Cross filter'],['B','3200K (clear)'],['C','4300K'],['D','6300K']],use:'It is the outer ring of the filter knob. Choose the filter before you set white balance.',p:[9,17],k:'colour temperature filter cross star'},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],p:[9,49]},
{id:'shutter',n:'SHUTTER switch',label:'OFF / ON / SEL',g:'front',what:'Controls the electronic shutter when no control unit is connected.',pos:[['OFF','No electronic shutter'],['ON','Shutter on'],['SEL','Each push moves to the next speed or mode']],use:'Speeds at 59.94i are 1/100, 1/125, 1/250, 1/500, 1/1000 and 1/2000, then ECS, which removes stripes when you film a monitor.',warn:'Under fluorescent or mercury lamps a shutter can make flicker worse. With 50 Hz power, 1/100 reduces it.',p:[9,18,19],try:[['Step the shutter','off','sel']]},
{id:'awb',n:'AUTO W/B BAL switch',label:'WHT / BLK',g:'front',what:'Runs automatic white or black balance.',pos:[['WHT','Sets white balance'],['BLK','Sets black balance']],use:'The viewfinder shows OK when it worked, or NG if it failed. For white, set WHITE BAL to A or B first.',warn:STD+' During black balance the iris closes and the picture flickers, which is normal.',p:[9,17,18],k:'white balance black balance',try:[['Try white balance','off','awb'],['Try black balance','off','abb']]},
{id:'menusel',n:'Menu knob on the front',g:'front',what:'Moves through the viewfinder menus. It works the same as the one on the rear panel.',pos:[['Turn','Moves the arrow, or changes a value'],['Push','Selects, or confirms'],['Hold 3 seconds','Returns an item to its standard value']],use:'You can reverse the turning direction with RE.ROTATION on the SWITCH ASSIGN1 page.',p:[9,23,25,35],k:'menu rotary encoder',try:[['Open the menu','menu']]},
{id:'incomlevel',n:'INTERCOM LEVEL control',label:'INTERCOM LEVEL',g:'front',what:'Sets the volume of your intercom headset or earphones.',warn:'It works only when the level switch on the rear operation panel is at FRONT.',p:9},
{id:'ret-front',n:'RET button on the front',label:'RET',g:'front',what:'Shows the return picture chosen with the 2/3/4 switch on the rear panel, while you hold it.',use:RETN,p:9,k:'return video',go:'10|1'},
{id:'mic1',n:'MIC 1 IN connector',label:'MIC',g:'front',what:'Input for a microphone on the camera.',spec:[['Connector','XLR 3-pin, female']],warn:'It shares channel 1 with AUDIO IN CH1 at the rear. Set the MIC1 switch there to FRONT to use this one.',p:[9,12,49]},
/* operator's side */
{id:'assign1',n:'Upper assignable button',g:'side',what:'Does whatever you choose with ASSIGNABLE1 on the SWITCH ASSIGN1 menu page.',use:'It is OFF from the factory.',p:[8,35],go:'09|3',k:'assignable 1'},
{id:'assign2',n:'Lower assignable button',g:'side',what:'Does whatever you choose with ASSIGNABLE2 on the SWITCH ASSIGN1 menu page.',use:'It is OFF from the factory.',p:[8,35],go:'09|4',k:'assignable 2'},
{id:'gain',n:'GAIN switch',g:'side',what:'Brightens the picture electronically when there is not enough light.',pos:[['L','0 dB'],['M','6 dB'],['H','12 dB']],use:'Those are the factory values. You can change each one on the SWITCH ASSIGN1 page.',warn:STD,p:[8,35],go:'09|0'},
{id:'output',n:'Output and AUTO KNEE switch',g:'side',what:'Chooses colour bars or the camera picture, and turns auto knee on or off.',pos:[['BARS/OFF','Colour bars'],['CAM/OFF','Camera picture, auto knee off'],['CAM/ON','Camera picture, auto knee on']],warn:STD,p:8,k:'color bars colour bars'},
{id:'whitebal',n:'WHITE BAL switch',g:'side',what:'Chooses which white balance the camera uses.',pos:[['PRST','Preset for 3200K'],['A','Memory A'],['B','Memory B']],use:'Memories A and B are kept when the power is off. With FILTER WHT MEM on, each keeps a value per CC filter, eight in all.',warn:STD,p:[8,17,18],go:'M17|3'},
{id:'display',n:'DISPLAY/MENU switch on the side',g:'side',what:'Chooses what text appears in the viewfinder.',pos:[['DISPLAY','Settings, status and markers'],['OFF','Only the picture'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the menu knob down while you switch to MENU.',p:[8,23],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'status',n:'STATUS/CANCEL switch',g:'side',what:'Shows the camera status, or cancels a menu change.',pos:[['STATUS','With DISPLAY/MENU at DISPLAY, shows the status screen'],['CANCEL','In a menu, undoes a change and goes back']],p:[9,15,25],try:[['Show status','display','status']]},
{id:'dcout2',n:'DC OUT connector, 2-pin',g:'side',what:'Powers an outside accessory. The connector is behind this cover.',spec:[['Connector','2-pin'],['Output','10.5 to 17 V DC, up to 2.5 A']],use:'The model shows the cover closed.',warn:'The input power and the load can lower the limit.',p:[9,49]},
{id:'campower',n:'CAMERA POWER switch and indicator',g:'side',what:'Chooses where the camera gets its power.',pos:[['CCU','From the camera control unit'],['EXT','From the DC IN connector']],use:'The indicator is green while the camera runs. It is red when the control unit supplies only stand-by power.',warn:'With a control unit connected you cannot use external power.',p:10},
{id:'call',n:'CALL button',g:'side',what:'Calls the person at the remote panel. The red tally on their RCP, RM or MSU lights.',p:10},
/* right side and base */
{id:'ccu',n:'Camera cable connector (CCU)',g:'right',what:'The main cable to the camera control unit. It carries pictures, sound, control and power.',spec:[['HSC300RF and HSC100RF','Optical fibre connector, for the HSCU300RF'],['HSC300R and HSC100R','Triax connector, for the HSCU300R']],use:'The supplied belt holds the cable against the camera. Triax cable lengths are in the "Triax cable" list.',p:[10,13,48,49],k:'fibre fiber triax'},
{id:'pad',n:'Shoulder pad',g:'right',what:'Slides up to 28 mm to balance the camera on your shoulder.',use:'Raise the lever in the middle of the pad, slide it, then lower the lever to lock it.',p:[10,16]},
{id:'tripod',n:'Tripod mount',g:'right',what:'Attaches to a VCT-14 tripod attachment.',warn:'Pick a hole in the attachment that suits the weight, and check that it fits the tripod screw. Otherwise the camera can fall.',p:[9,16]},
/* operation panel */
{id:'opret1',n:'RET 1 button on the rear panel',label:'RET1',g:'op',what:'Shows return video 1 in your viewfinder while you hold it.',use:'If you press both RET buttons, RET 1 wins.',p:10,k:'return video'},
{id:'opret',n:'RET button on the rear panel',label:'RET',g:'op',what:'Shows the return picture chosen with the switch next to it, while you hold it.',use:'If you press both RET buttons, RET 1 wins.',p:10,k:'return video'},
{id:'opsel',n:'Return select switch',label:'2 / 3 / 4',g:'op',what:'Chooses which return picture the RET buttons show: 2, 3 or 4.',p:10,k:'return video'},
{id:'assignrear',n:'ASSIGNABLE button',label:'ASSIGNABLE',g:'op',what:'Does whatever you choose with ASSIGNABLE REAR on the SWITCH ASSIGN1 menu page.',p:[10,35],go:'09|5'},
{id:'opdisplay',n:'DISPLAY/MENU switch on the rear panel',label:'DISPLAY / OFF / MENU',g:'op',what:'Does the same as the DISPLAY/MENU switch on the side.',p:[10,23],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'opmenu',n:'Menu knob on the rear panel',g:'op',what:'Does the same as the menu knob on the front: turn to move, push to select.',p:[10,23],k:'menu rotary encoder',try:[['Open the menu','menu']]},
{id:'pgm1',n:'PGM1 control',label:'PGM1',g:'op',what:'Volume of program sound 1.',p:11},
{id:'pgm2',n:'PGM2 control',label:'PGM2',g:'op',what:'Volume of program sound 2.',p:11},
{id:'levelmic',n:'LEVEL/MIC switch',label:'LEVEL / MIC',g:'op',m:UC,what:'Turns the headset microphone on or off, and turns the INTERCOM LEVEL control at the front on or off.',pos:[['REAR / ON','Microphone on, front control off'],['REAR / OFF','Microphone off, front control off'],['FRONT / OFF','Microphone off, front control on']],p:10},
{id:'line',n:'Line select switch',label:'PROD / ENG',g:'op',m:UC,what:'Chooses the intercom line.',pos:[['PROD','Producer line'],['ENG','Engineer line']],p:11,k:'producer engineer'},
{id:'incom',n:'INCOM control',label:'INCOM',g:'op',m:UC,what:'Volume of the intercom.',p:11},
{id:'micline',n:'MIC LINE switch',label:'MIC LINE',g:'op',m:CE,what:'Chooses who hears you on the intercom.',pos:[['PROD','The producer line'],['OFF','Microphone off'],['ENG','The engineer line']],p:11},
{id:'levelsw',n:'LEVEL switch',label:'LEVEL',g:'op',m:CE,what:'Chooses which knobs set the intercom volume.',pos:[['REAR','ENG and PROD on this panel'],['FRONT','The INTERCOM LEVEL control at the front']],p:11},
{id:'eng',n:'ENG control',label:'ENG',g:'op',m:CE,what:'Volume of the engineer line.',p:11},
{id:'prod',n:'PROD control',label:'PROD',g:'op',m:CE,what:'Volume of the producer line.',p:11},
{id:'trackerlevel',n:'TRACKER control',label:'TRACKER',g:'op',m:CE,what:'Intercom volume at the TRACKER connector.',p:11},
/* connector panel */
{id:'intercom',n:'INTERCOM connector',label:'INTERCOM',g:'conn',what:'Takes a headset for talking to the crew.',spec:[['Connector','XLR 5-pin, female']],use:'Match your headset on the HEADSET MIC page.',p:[10,36,49],go:'11|0'},
{id:'earphone',n:'EARPHONE jack',label:'EARPHONE',g:'conn',what:'Takes earphones so you can hear the intercom.',spec:[['Connector','Stereo mini jack']],p:[10,36,49],go:'14|0'},
{id:'dcin',n:'DC IN connector',label:'DC IN 10.5-17V',g:'conn',what:'Powers the camera from an AC-DN10 adaptor when no control unit is connected.',spec:[['Connector','XLR 4-pin'],['Input','12 V DC, up to 7 A']],use:'Set CAMERA POWER to EXT.',p:[10,11,49]},
{id:'usb',n:'USB connector',g:'conn',what:'Takes a USB drive for saving and loading camera settings.',spec:[['Connector','USB 2.0 Type A']],use:'Use WRITE and READ on the FILE pages.',p:[11,44,48],go:'F01|1',k:'usb stick memory save settings'},
{id:'dcout4',n:'DC OUT connector, 4-pin',label:'DC OUT',g:'conn',what:'Powers a script light or a similar small accessory.',spec:[['Connector','4-pin'],['Output','10.5 to 17 V DC, up to 0.5 A']],p:[11,49]},
{id:'tracker',n:'TRACKER connector',label:'TRACKER',g:'conn',what:'Links intercom, tally and similar signals to outside equipment.',spec:[['Connector','10-pin']],p:[11,36,49],go:'13|0'},
{id:'retctrl',n:'RET CTRL connector',label:'RET CTRL',g:'conn',what:'Takes a CAC-6 return video selector.',spec:[['Connector','6-pin']],p:[11,49]},
{id:'prompter',n:'PROMPTER/GENLOCK/RET IN connector',label:'PROMPTER / GENLOCK / RET IN',g:'conn',what:'With a control unit, sends out the prompter picture. Without one, takes in a sync signal or a VBS return picture.',spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],use:'Push RET to see a VBS picture you feed in here.',warn:'The prompter output is off from the factory. Set PROMPTER to ACTIVE on the POWER SAVE page.',p:[11,12,49],go:'M12|1',k:'gen lock teleprompter'},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'Takes an RM-B170 or RM-B750 remote unit, an RCP-1000 series panel or an MSU-1000/1500 directly.',spec:[['Connector','8-pin']],warn:'With a control unit connected, this carries trunk data. Do not connect a remote panel here then.',p:[11,12,23,49],go:'M13|0'},
{id:'testout',n:'TEST OUT connector',label:'TEST OUT',g:'conn',what:'Analog output: VBS video, the viewfinder signal in HD, HD sync or SD sync. On the HSC300R also prompter 2.',spec:[['Connector','BNC']],use:'Choose the signal on the TEST OUT page. VBS also needs DOWN CONVERTER at ACTIVE on the POWER SAVE page.',p:[12,22,43],go:'M10|0'},
{id:'sdi',n:'SDI connector',label:'SDI',g:'conn',what:'HD-SDI or SD-SDI output for a monitor.',spec:[['Connector','BNC']],use:'Choose the picture on the SDI OUT page: camera, return or viewfinder. With an HSC300R on an HSCU300R it can also carry an SDI prompter picture.',p:[12,22,23,43],go:'M11|0',k:'monitor output'},
{id:'ch1',n:'AUDIO IN CH1 connector',label:'AUDIO IN CH1',g:'conn',what:'Sound input for channel 1.',spec:[['Connector','XLR 3-pin, female'],['Microphone level','-60 dBu, adjustable to -20 dBu'],['Line level','0 dBu']],p:[12,49],go:'M07|0'},
{id:'ch1sel',n:'CH1 input switch',label:'LINE / MIC / +48V',g:'conn',what:'Tells the camera what is on AUDIO IN CH1.',pos:[['LINE','Line level, 0 dBu'],['MIC','A microphone'],['+48V','A microphone that needs 48 V power']],p:12,k:'phantom'},
{id:'mic1sel',n:'MIC1 switch',label:'MIC1 FRONT / REAR',g:'conn',what:'Chooses the microphone for channel 1.',pos:[['FRONT','The one on MIC 1 IN at the front'],['REAR','The one on AUDIO IN CH1']],p:12},
{id:'ch2',n:'AUDIO IN CH2 connector',label:'AUDIO IN CH2',g:'conn',what:'Sound input for channel 2.',spec:[['Connector','XLR 3-pin, female'],['Microphone level','-60 dBu, adjustable to -20 dBu'],['Line level','0 dBu']],p:[12,49],go:'M07|1'},
{id:'ch2sel',n:'CH2 input switch',label:'LINE / MIC / +48V',g:'conn',what:'Tells the camera what is on AUDIO IN CH2.',pos:[['LINE','Line level, 0 dBu'],['MIC','A microphone'],['+48V','A microphone that needs 48 V power']],p:12,k:'phantom'}
];

const U=30,X=m=>(m-181)/U,Y=m=>(m-120)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-696)/2.7),sy=q=>Y((840-q)/2.695); /* pixels on the side drawing, page 50 */
const gz=q=>Z((q-250)/2.7),gy=q=>Y(105-(q-560)/2.7); /* pixels on the front drawing, lens centre 250,560 */
/* the side covers are narrower at the front edge, as in the front drawing: mm left out at world x */
const taper=(x,d)=>{const t=Math.min(1,Math.max(0,(x*U+181-4)/150));return d*(1-t*t*(3-2*t))};
function build(k,ver){
 const T=k.T,add=k.put,P=k.part,sc=k.scene;
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m});
 const BODY=M('#1c1d20',.62),COV=M('#202124',.58),PAN=M('#17181b',.72),RUB=M('#121314',.9,0),BLK=M('#08090a',.6),SAT=M('#26282b',.46,.25),SIL=M('#a6a8a5',.36,.85),DSIL=M('#6d7070',.4,.8),LEV=M('#3b3e41',.4,.3),GOLD=M('#d6b257',.3,.9),HOLE=M('#020203',.95,0),WH=M('#e4e6e4',.6,0);
 /* rounded outline: [x,y,r] corners */
 const rs=(pts,r0=0)=>{const s=new T.Shape,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const SP=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/81]); /* side drawing pixels, radius in pixels too */
 const slab=(pts,z0,z1,m,b=.04,r0=0)=>add(sc,k.ext(rs(SP(pts),r0),Z(z1)-Z(z0),m,b),0,0,Z(z0));
 const tube=(pts,r,m,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),pts.length*8,r,8,!!closed),m);
 const plane=(o,x,n)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x).normalize(),y=z.clone().cross(a),g=k.group(null,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.025,m,{seg:20}));add(g,k.box(r*1.1,r*.26,.006,HOLE),0,0,.026);add(g,k.box(r*.26,r*1.1,.006,HOLE),0,0,.026);return g};
 /* Domed side cover: outline from the side drawing, depth from the front view profile [[y mm, z mm]...] */
 const cover=(pts,prof,zb,m,cut=0,tp=0)=>{const s=rs(SP(pts)).getPoints(10),ys=s.map(p=>p.y),y0=Math.min(...ys)+1e-4,y1=Math.max(...ys)-1e-4,NY=60,E=[0,.004,.012,.024,.045],pos=[],idx=[],sg=Math.sign(zb);
  const zy=y=>{const v=y*U+120;for(let i=1;i<prof.length;i++)if(v>=prof[i][0]){const[a,b]=[prof[i-1],prof[i]];let t=(v-b[0])/(a[0]-b[0]);return (b[1]+(a[1]-b[1])*Math.min(1,Math.max(0,t)))/U}return prof.at(-1)[1]/U};
  let W=0;for(let j=0;j<=NY;j++){const y=y0+(y1-y0)*j/NY,h=[];for(let i=0;i<s.length;i++){const a=s[i],b=s[(i+1)%s.length];if((a.y-y)*(b.y-y)<=0&&a.y!=b.y)h.push(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y))}
   const a=Math.min(...h),b=Math.max(...h),w=b-a,cols=[...E.map(e=>[a+Math.min(e*3,w/2),e]),...Array.from({length:13},(_,i)=>{const p=Math.min(.135,w/2);return[a+p+(w-2*p)*(i+1)/14,.045]}),...E.slice().reverse().map(e=>[b-Math.min(e*3,w/2),e])],f=Math.sin(Math.min(1,Math.min(cut==2?99:NY-j,cut==1?99:j)/4)*A/2);
   W=cols.length;for(const[x,e]of cols){const q=e==0?0:Math.sin(Math.min(1,e/.045)*A/2);pos.push(x,y,Z(zb)+(zy(y)-sg*taper(x,tp)/U-Z(zb))*Math.min(q,Math.max(f,.0)))}}
  for(let j=0;j<NY;j++)for(let i=0;i<W-1;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;sg>0?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return add(sc,k.mesh(g,m))};
 const right=k.face(null,'right',0,0,0),lf=k.face(null,'left',0,0,0),top=k.face(null,'top',0,0,0),R=(x,y,z,o)=>add(right,o,-x,y,-z),L=(x,y,z,o)=>add(lf,o,x,y,z);
 /* round push button as drawn: outer ring, dark cap, small pin mark in the middle */
 const rb=(r=.177)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.03,SAT));g.add(k.cyl(r*.8,.012,HOLE));g.add(k.cyl(r*.62,.07,RUB,{top:r*.55}));add(g,k.cyl(r*.18,.03,SAT),0,0,.065);return g};

 /* ===== main body ===== */
 slab([[722,392,8],[730,380,10],[880,380,40],[960,350,60],[1100,310,60],[1200,293,40],[1275,291,8],[1318,338,6],[1330,346],[1560,346],[1560,700],[1390,822],[1230,692],[722,692]],-44,44,BODY,.08);
 /* front leg under the lens */
 slab([[722,560],[935,560],[935,690,6],[865,776,12],[852,815,6],[722,815]],-50,51,BODY,.05);
 /* the MIC side of the front leg is wider, as in the front drawing */
 slab([[724,722,8],[870,722],[866,776,12],[850,800,6],[724,800,6]],-61,-48,BODY,.1);
 /* rear housing with its sloping back */
 slab([[1318,350],[1566,347],[1606,476],[1540,552],[1540,822],[1385,822],[1232,694],[1385,660,60],[1450,600,40],[1458,560,40],[1395,400]],-52,50,BODY,.05);
 slab([[1183,692],[1310,798],[1310,822],[1385,822],[1385,692]],-48,48,BODY,.03);
 slab([[1470,800],[1556,800],[1562,810],[1590,816,5],[1590,826,5],[1470,828]],-40,40,BODY,.03);
 slab([[1330,822],[1537,822],[1537,838,3],[1334,838,4]],-33,33,SAT,.02);
 /* operator's cover: whole side, then the raised middle panel */
 const PA=[[208,43],[203,48],[196,52.5],[183,56],[176,59.5],[165,60.3],[108,61.5],[82,58.5],[70,55],[58,51.5],[20,51]],PB2=PA.map(([y,z])=>[y,z+1.6]);
 cover([[728,404,10],[738,392,8],[880,392,40],[945,368,60],[1100,326,60],[1200,309,40],[1246,307,8],[1292,350,8],[1368,356,10],[1420,460,60],[1441,566,40],[1430,612,40],[1385,646,40],[1180,679,60],[936,680,6],[868,768,8],[738,776,10],[728,764,10]],PA,42,COV);
 cover([[855,428],[890,426,20],[925,414,30],[1000,384,60],[1100,364,60],[1200,354,30],[1310,352,10],[1385,505,20],[1386,522,20],[1362,562,30],[1290,578,40],[1180,590,40],[940,594,20],[915,590,16],[895,540]],PB2,44,COV);
 /* outer sweep that runs round the panel into the rear housing */
 {const c=(p,z,m,b)=>slab(p,z-1.5,z,m,b);c([[1366,358],[1386,358],[1440,500,60],[1460,570,40],[1445,610,40],[1390,665,40],[1240,693],[1240,680],[1380,648,40],[1425,612,40],[1441,566,40],[1420,470,60]],53,BODY,.03)}
 /* ===== right side ===== */
 const PR=[[208,-43],[203,-47],[197,-51],[183,-55],[173,-60],[170,-66],[162,-69],[125,-72],[99,-73.5],[74,-73.5],[62,-68],[55,-64],[47,-57],[40,-54]],
  at=y=>{for(let i=1;i<PR.length;i++)if(y>=PR[i][0]){const[a,b]=[PR[i-1],PR[i]],t=(y-b[0])/(a[0]-b[0]);return b[1]+(a[1]-b[1])*Math.min(1,t)}return PR.at(-1)[1]};
 cover([[748,440,16],[748,404,10],[758,392,8],[880,392,40],[945,368,60],[1100,326,60],[1200,309,40],[1246,307,8],[1310,350,8],[1530,352,10],[1560,480,40],[1548,600,40],[1500,655,40],[1390,690,40],[1180,716,40],[748,732,10]],PR,-42,COV,0,5);
 /* louvres between the front plate and the right cover */
 slab([[722,392],[752,392],[752,700],[722,700]],-52,-40,BODY,.03);
 {const g=k.face(null,'front',sx(747),0,0),y0=430,y1=680;add(g,k.box(34/2.7/U,(y1-y0)/2.7/U,.1,HOLE),gz(101),gy(555),0);for(let i=0;i<=16;i++)add(g,k.box(33/2.7/U,.075,.16,SAT),gz(101),gy(y0+3+i*15.2),.02);add(g,k.box(.07,(y1-y0)/2.7/U,.2,BODY),gz(82),gy(555),0)}
 /* two long recesses on the right shoulder */
 for(const[x,y]of[[1040,183],[1180,193.5]]){const o=k.group(null,-sx(x),Y(y),Z(47.5)+.02);o.rotation.x=-.8;const s=k.rbox(1.05,.26,.05,.13,SAT,.02);add(o,s,0,0,0);add(o,k.rbox(.92,.15,.012,.07,HOLE,0),0,0,.055);o.rotation.z=x<1100?.24:.08;right.add(o)}
 R(sx(905),Y(168),Z(66.5)-.03,scr(.14));

 /* CCU connector at the upper rear corner */
 {const dir=[.2,-.98],c=[X(309),Y(152)],zo=-84;
  const hs=k.group(sc,c[0],c[1],0);hs.rotation.z=Math.atan2(dir[1],dir[0])+A/2;
  const Zd=Z(zo),Zi=Z(-48),dep=Zi-Zd;
  add(hs,k.cyl(17/U,dep*.86,SAT,{seg:60}),0,0,Zd+dep*.14);
  {const s=new T.Shape;s.absarc(0,0,17/U,0,A);s.lineTo(-17/U,-19/U);s.lineTo(17/U,-19/U);s.closePath();add(hs,k.ext(s,dep*.8,SAT,.05),0,0,Zd+dep*.08)}
  {const s=new T.Shape;s.absarc(0,0,14/U,A*.02,A*.98);s.closePath();add(hs,k.ext(s,.05,BLK,.02),0,.05,Zd+dep*.04)}
  {const s=rs([[-17.5,-19],[-15,-34,2],[15,-34,2],[17.5,-19]].map(([x,y])=>[x/U,y/U]));add(hs,k.ext(s,dep*.72,BODY,.05),0,0,Zd+dep*.12)}
  const g=plane([c[0]+dir[0]*34/U,c[1]+dir[1]*34/U,(Zd+Zi)/2-.12],[0,0,-1],[dir[0],dir[1],0]),q=new T.Group;
  /* the manual draws only the round sleeve from outside, so the inside stays plain */
  add(q,k.ring(.47,.38,.52,SIL));add(q,k.ring(.5,.47,.07,DSIL),0,0,.1);add(q,k.cyl(.38,.12,HOLE));
  P('ccu',add(g,q),{zoom:9,n:[.65,-.15,-.75]})}

 /* ===== front plate ===== */
 const fr=k.face(null,'front',sx(722),0,0),F=(q,r,z,o)=>add(fr,o,gz(q),gy(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[gz(x),gy(y),(r||0)/81])),d,m,b);
 add(fr,FS([[128,382],[150,382],[372,382],[372,815,4],[122,815],[122,800],[128,790]],.1,BODY,.025),0,0,-.03);
 const f0=.075;
 for(let i=0;i<8;i++)add(fr,FS([[210+i*11.4-1.7,371,1],[210+i*11.4+1.7,371,1],[210+i*11.4+1.7,419],[210+i*11.4-1.7,419]],.09,SAT,.006),0,0,f0);
 add(fr,FS([[215,423,2],[285,423,2],[285,456,2],[224,456],[215,447]],.05,PAN,.008),0,0,f0);
 for(const x of[210,290])add(fr,FS([[x-1.2,420],[x+1.2,420],[x+1.2,464],[x-1.2,464]],.09,SAT,.004),0,0,f0);
 for(const[x,y,r]of[[157,388,8],[343,388,8],[152,680,8],[348,680,8]]){add(fr,k.ring(r/2.7/U,r*.7/2.7/U,.05,SAT),gz(x),gy(y),f0);add(fr,k.cyl(r*.7/2.7/U,.02,HOLE),gz(x),gy(y),f0)}
 /* lens mount */
 add(fr,k.cyl(38/U,.2,BODY,{seg:80}),gz(250),gy(560),f0);
 {const g=new T.Group,r=q=>q/U;g.add(k.cyl(r(38.2),.2,SAT,{seg:80}));for(const[x,y]of[[-27.2,27],[27.2,27],[-27.2,-27],[27.2,-27]]){add(g,k.cyl(r(5),.2,SAT),r(x),r(y),0);add(g,scr(r(3.1),SIL),r(x),r(y),.2)}
  for(let i=0;i<72;i++){const a=i/72*2*A,q=k.box(.03,.035,.12,BODY);q.position.set(Math.cos(a)*r(38.3),Math.sin(a)*r(38.3),.12);q.rotation.z=a;g.add(q)}
  add(g,k.ring(r(34.6),r(33),.03,BLK),0,0,.2);add(g,k.ring(r(33),r(29.4),.1,SAT),0,0,.2);add(g,k.ring(r(29.4),r(21.3),.02,BLK),0,0,.2);
  for(const c of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,r(30.4),c-.46,c+.46);s.absarc(0,0,r(26.6),c+.46,c-.46,true);add(g,k.ext(s,.06,SIL,.006),0,0,.24)}
  add(g,k.ring(r(21.3),r(16),.1,SAT),0,0,.2);add(g,k.ring(r(16),r(15),.05,BLK),0,0,.2);add(g,k.cyl(r(15.4),.01,k.mat('#0f4f50',{roughness:.06,metalness:.7})),0,0,.2);
  P('mount',add(fr,g,gz(250),gy(560),f0+.13),{zoom:11})}
 {const g=new T.Group,c=[337,606];g.add(FS([[326,574,1],[348,586,1],[371,614,5],[358,637,5],[322,628,3],[303,617,1]].map(([x,y,r])=>[x-c[0]+250,y-c[1]+560+0,r]),.09,SAT,.012));const o=gy(560);for(const m of g.children)m.position.y=-o;for(const[x,y]of[[331,590],[317,613]])add(g,scr(6/2.7/U,DSIL),(x-c[0])/2.7/U,-(y-c[1])/2.7/U,.09);P('lenslever',add(fr,g,gz(c[0]),gy(c[1]),f0+.42),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(.72,.56,.05,.02,SAT,.008));for(const s of[-1,1]){add(g,k.rbox(.2,.54,.24,.03,SAT,.01),s*.24,0,.03);for(const i of[-1,1])add(g,k.box(.014,.52,.012,HOLE),s*.24+i*.05,0,.275)}add(g,k.cyl(.075,.03,SIL),0,0,.05);P('lensclamp',F(145,421,f0,g),{zoom:7})}
 /* filter knob: outer ring CC (300 models only), inner knob ND */
 {const m=ver.cc!==0;if(m){const g=new T.Group;g.add(k.knob(28/2.7/U,.2,{mark:0,n:8,m:RUB}));add(g,k.cyl(26/2.7/U,.01,SAT),0,0,.2);['A','B','C','D'].forEach((t,i)=>{const a=A/2-i*A/2,q=k.text(t,{h:.1});const h=k.group(g,Math.cos(a)*28.6/2.7/U,Math.sin(a)*28.6/2.7/U,.1);h.rotation.z=a-A/2;const j=k.group(h,0,0,0);j.rotation.x=-A/2;j.add(q)});P('cc',F(336,427,f0,g),{zoom:6,turn:1,at:null})}
  const g=new T.Group;if(!m)g.add(k.cyl(25/2.7/U,.12,SAT));g.add(k.knob(20/2.7/U,m?.46:.4,{mark:0,n:0,m:RUB}));['1','2','3','4'].forEach((t,i)=>{const a=A/2-i*A/2,h=k.group(g,Math.cos(a)*20.4/2.7/U,Math.sin(a)*20.4/2.7/U,m?.33:.27);h.rotation.z=a-A/2;const j=k.group(h,0,0,0);j.rotation.x=-A/2;j.add(k.text(t,{h:.1}))});P('nd',F(336,427,f0,g),{zoom:6,turn:1})}
 /* lower control block, with its domed front */
 const zb=.4,FT=(s,q,r,h,o)=>F(q,r,zb+.012,k.text(s,{h,...o}));
 add(fr,FS([[178,728,8],[222,694],[372,694,5],[372,813,8],[190,808,20],[178,795,20]],zb,PAN,.04));
 add(fr,FS([[128,703],[146,703,10],[178,738,10],[178,800],[122,813],[101,790,4],[97,780],[97,742,4],[128,720]],.3,BODY,.04));
 {const g=plane([sx(722)-.33,gy(710),gz(205)],[0,.69,.72],[-.55,.6,-.58]),q=hir(.2,'12');P('lensconn',add(g,q),{zoom:6,az:-.5});FT('LENS',212,739,.05)}
 {const g=new T.Group;g.add(k.rbox(32/2.7/U,45/2.7/U,.012,.05,HOLE,0));add(g,k.rbox(.14,.36,.02,.07,BLK,0));const l=k.cyl(.05,.17,LEV,{top:.055});add(l,k.cyl(.03,.006,WH),0,.17,0).rotation.x=-A/2;g.add(l);g.userData.lever=l;P('shutter',F(261,732,zb,g),{zoom:6});FT('SHUTTER',263,701,.05);FT('OFF',234,717,.042);FT('ON',236,731,.042);FT('SEL',234,746,.042)}
 {const g=new T.Group;g.add(k.rbox(.55,42/2.7/U,.012,.05,HOLE,0));add(g,k.rbox(.14,.36,.02,.07,BLK,0),-.1,0,0);const l=k.cyl(.05,.17,LEV,{top:.055});add(l,k.cyl(.03,.006,WH),0,.17,0).rotation.x=-A/2;add(g,l,-.1,0,0);g.userData.lever=l;P('awb',F(347,727,zb,g),{zoom:6});FT('WHT',312,717,.042);FT('BLK',313,737,.042)}
 {const g=new T.Group;g.add(k.cyl(20/2.7/U,.05,SAT));g.add(k.knob(18/2.7/U,.26,{mark:0,n:34,m:RUB}));add(g,k.cyl(.15,.05,SAT,{top:.13}),0,0,.25);P('menusel',F(347,780,zb,g),{zoom:6,turn:1})}
 {const g=new T.Group;g.add(k.rbox(48/2.7/U,.2,.006,.03,HOLE,0));const w=k.group(g,0,.02,-.12);w.add(k.knob(.27,.07,{mark:0,n:26,m:LEV}));w.rotation.x=-1.2;P('incomlevel',F(290,793,zb+.004,g),{zoom:6});FT('INTERCOM LEVEL',287,769,.042)}
 {const g=new T.Group;g.add(k.cyl(17/2.7/U,.05,SAT));g.add(k.cyl(13/2.7/U,.14,RUB,{top:.14}));add(g,k.cyl(.09,.01,BLK),0,0,.14);P('ret-front',F(213,779,zb,g),{press:1,zoom:6});FT('RET',208,755,.055)}
 {const g=xlrF(.33,3);g.rotation.z=A/2;P('mic1',F(138,756,.32,g),{zoom:6});add(fr,k.text('MIC',{h:.05}),gz(150),gy(716),.345)}
 /* wedge plate under the front */
 P('tripod',(()=>{const g=new T.Group;for(const z of[-26.5,26.5])add(g,k.ext(rs(SP([[725,812],[848,812],[848,832,2],[842,840],[725,840,4]])),7/U,SAT,.015),0,0,Z(z)-3.5/U);add(g,k.ext(rs(SP([[725,812],[848,812],[846,830],[725,830]])),Z(62),SAT,.02),0,0,Z(-31));
  for(const[z,s]of[[-14.5,1],[14.5,-1]]){const sh=new T.Shape;sh.moveTo(0,0);sh.lineTo(-s*3.6/U,-5/U);sh.lineTo(s*7.2/U,-5/U);sh.lineTo(s*10.8/U,0);sh.closePath();const m=k.ext(sh,(842-728)/2.7/U,DSIL,.01);m.rotation.y=-A/2;add(g,m,sx(842),Y(5),Z(z))}return add(sc,g)})(),{zoom:9,n:[-1,-.35,.5]});

 /* ===== handle and viewfinder bracket ===== */
 /* front bracket plate with two big screws */
 add(fr,FS([[214,300],[286,300],[352,342,12],[356,378,12],[330,381,6],[287,358,8],[213,358,8],[170,381,6],[144,378,12],[148,342,12]],24/2.7/U,BODY,.03),0,0,-.42);
 for(const x of[168,332]){const g=new T.Group;g.add(k.cyl(16/2.7/U,.03,SAT));add(g,k.box(.2,.05,.008,HOLE),0,0,.03);add(g,k.box(.05,.2,.008,HOLE),0,0,.03);F(x,360,.03-.03+(24/2.7/U-.42),g)}
 /* foot of the handle */
 slab([[726,382],[734,340,8],[950,340,4],[960,352,4],[882,384]],-41,41,BODY,.1);
 slab([[736,345],[752,300],[762,272,10],[830,272,14],[858,290,14],[876,316,14],[884,345]],-20,20,BODY,.05);
 slab([[960,352],[1100,308,60],[1200,291,40],[1290,290],[1322,344],[1100,344]],-20,20,BODY,.06);
 {const O=[[688,160,8],[697,150,4],[740,150],[846,152,6],[860,145,8],[1000,137,60],[1118,135,20],[1150,150,20],[1200,203,60],[1262,275,60],[1320,340,8],[1310,352],[960,352],[955,344],[738,344],[736,336],[752,306],[752,212,14],[738,199,14],[692,188,6]],H=[[800,240,10],[802,216,10],[880,217,30],[960,213,30],[1080,200,30],[1130,204,26],[1162,262,16],[1143,290,12],[1060,306,60],[956,338,4],[945,333,6],[886,333,12],[876,298,20],[838,272,24],[818,264,14]];
  const s=rs(SP(O));s.holes.push(new T.Path(rs(SP(H)).getPoints(8)));add(sc,k.ext(s,Z(27.4),SAT,.09),0,0,Z(-13.7));
  /* grip with its ribs */
  const zg=17;for(const q of[1,-1]){slab([[817,167,4],[855,166,30],[1000,158,60],[1076,155,4],[1081,198,3],[1000,208,60],[880,213,60],[817,213,4]],q>0?12:-zg,q>0?zg:-12,RUB,.06);
   for(let i=0;i<19;i++){const x=828.5+i*13.35,t=i/18,y0=187-Math.pow(t,2)*10,y1=209-Math.pow(t,2)*12;slab([[x-3,y0,3],[x+3,y0,3],[x+3,y1,3],[x-3,y1,3]],q>0?zg:-zg-1.2,q>0?zg+1.2:-zg,SAT,.012)}}
  for(let i=0;i<19;i++){const x=828.5+i*13.35,t=i/18;add(sc,k.box(8/2.7/U,.09,Z(27),SAT),sx(x),sy(217.5-Math.pow(t,1.7)*15),0)}}
 const hY=sy(152),tT=(s,x,z,h)=>{const t=add(top,k.text(s,{h}),x,z,hY+.014);t.rotation.z=A/2;return t};
 P('ret1-handle',add(top,rb(.155),sx(768),0,hY),{press:1,zoom:6});P('incom1',add(top,rb(.155),sx(816),0,hY),{press:1,zoom:6});tT(ver.op=='ce'?'ENG':'INCOM',sx(793),0,.05);tT('RET 1',sx(746),0,.05);
 for(const[x,y]of[[880,143],[1090,135.5]])add(top,scr(.075),sx(x),0,sy(y)+.0);
 {const g=new T.Group;g.add(k.ring(.13,.085,.02,DSIL));g.add(k.cyl(.085,.012,HOLE));for(const s of[-1,1])add(g,k.cyl(.022,.012,HOLE),.17,s*.2,0);P('shoe',add(top,g,sx(712),0,sy(150)),{zoom:6});const f=k.face(null,'front',sx(688),sy(166),0);for(const s of[-1,1])add(f,k.rbox(.2,.1,.02,.02,HOLE,0),s*.18,0,0)}
 /* tally in the rear slope of the handle */
 {const g=plane([sx(1184),sy(183),0],[0,0,-1],[.72,.69,0]),q=new T.Group;add(q,k.rbox(.6,.4,.02,.08,SAT,.004),0,0,-.005);add(q,k.rbox(.5,.17,.04,.05,k.mat('#d9dcda',{roughness:.25}),.01),0,.07,.0);const l=k.cyl(.035,.11,WH);add(q,k.ring(.08,.05,.02,DSIL),0,-.1,.015);add(q,l,0,-.1,.015);q.userData.lever=l;P('tally',add(g,q,0,0,.02),{zoom:6})}
 /* VF connector housing on the camera's right shoulder */
 {const v=plane([sx(768),Y(190),Z(-47)],[-.86,0,.5],[-.49,.2,-.85]),g=new T.Group;add(v,k.cyl(.36,.62,BODY,{seg:40,top:.3}),0,0,-.6);g.add(k.cyl(.3,.05,BLK));add(g,k.ring(.3,.23,.09,SAT));add(g,k.ring(.23,.2,.07,DSIL));add(g,k.cyl(.2,.055,HOLE));for(let i=0;i<20;i++){const o=i<13,a=(o?i/13:(i-13)/7)*2*A,r=o?.14:.07;add(g,k.cyl(.012,.02,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,.05)}P('vfconn',add(v,g,0,0,.02),{zoom:6});slab([[735,312,6],[792,312,10],[792,345],[735,345]],-36,-20,BODY,.05);slab([[735,318,4],[752,318,4],[752,345],[735,345]],-42,-30,BODY,.03)}
 /* viewfinder ring and shoe */
 {const g=new T.Group;g.add(k.knob(17.8/U,47/2.7/U,{mark:0,n:60,m:SAT}));const z1=47/2.7/U;add(g,k.cyl(15.6/U,.03,BLK),0,0,z1);for(const s of[-1,1]){add(g,k.rbox(26/2.7/U,46/2.7/U,.13,.02,SIL,.01),s*.215,0,z1+.03);add(g,k.box(26/2.7/U,.05,.05,DSIL),s*.215,.25*s,z1+.16);add(g,k.ring(.1,.055,.05,DSIL),s*.215,0,z1+.16);add(g,k.cyl(.055,.055,HOLE),s*.215,0,z1+.16);add(g,k.cyl(.035,.01,HOLE),s<0?-.16:.165,s*.17*1,z1+.16)}P('vfring',add(k.face(null,'front',sx(735),sy(255),0),g),{zoom:8});add(k.face(null,'front',sx(752),sy(255),0),k.cyl(.5,.24,BODY))}
 /* LOCK lever, operator's side */
 {slab([[764,281,6],[838,281,14],[838,305,4],[764,305,4]],19.5,21.2,BLK,.01);slab([[762,308,3],[800,308,3],[800,322,3],[762,322,3]],20,21,SAT,.01);const g=new T.Group;add(g,k.ext(rs(SP([[728,286,3],[776,284,3],[779,302,3],[728,303,3]])),Z(5.5),LEV,.02),0,0,Z(25));add(g,k.ext(rs(SP([[766,286,2],[820,286,2],[820,300,2],[766,300,2]])),Z(6),LEV,.015),0,0,Z(20));P('vflever',add(sc,g),{zoom:7,at:[sx(752),sy(294),Z(31)],n:[-.35,.35,1]});L(sx(790),sy(331),Z(20)+.075,k.text('LOCK',{h:.07}))}
 {const post=l=>{const g=new T.Group;g.add(k.cyl(.23,.08,SAT));g.add(k.cyl(.1,l,DSIL));add(g,k.cyl(.17,.12,SIL),0,0,l);add(g,k.box(.05,.3,.02,HOLE),0,0,l+.12);return g};P('strap',L(sx(1549),sy(378),Z(50)+.04,post(.24)),{zoom:6});P('strap',R(sx(770),sy(238),Z(-13.7)-.07,post(.24)))}

 /* ===== operator's side ===== */
 L(sx(782),sy(445),Z(60.4),k.rbox(62/2.7/U,40/2.7/U,.02,.02,SAT,.004));L(sx(837),sy(412),Z(60.2),scr(.1));L(sx(830),sy(784),Z(51)+.035,scr(.1));
 for(const[id,y]of[['assign1',505],['assign2',559]]){L(sx(752),sy(y),Z(61.4)-.02,k.rbox(60/2.7/U,33/2.7/U,.03,.2,SAT,.004));P(id,L(sx(765),sy(y),Z(61.4)+.01,rb(.175)),{press:1,zoom:6})}
 /* switch pod: wedge measured from the front and side drawings */
 {const N=[[730,1],[850,1],[868,.93],[886,.78],[905,.58],[925,.36],[945,.18],[965,.05],[978,0]],P0=[57,79.5],P1=[73.3,62.4],P2=[51.5,28],pos=[],idx=[];
  const pt=d=>[[P0[0],P0[1]],[P0[0]+(P1[0]-P0[0])*d,P0[1]+(P1[1]-P0[1])*d],[P0[0]+(P2[0]-P0[0])*d,P0[1]+(P2[1]-P0[1])*d]];
  const V=(x,p)=>{pos.push(sx(x),Y(p[1]),Z(p[0]));return pos.length/3-1};
  for(let i=1;i<N.length;i++){const[a,b]=[N[i-1],N[i]],p=pt(a[1]),q=pt(b[1]);for(let j=0;j<2;j++){const v=[V(a[0],p[j]),V(a[0],p[j+1]),V(b[0],q[j]),V(b[0],q[j+1])];idx.push(v[0],v[1],v[2],v[1],v[3],v[2])}}
  const e=pt(1).map(p=>V(730,p));idx.push(e[0],e[2],e[1]);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(sc,k.mesh(g,BODY));
  const nu=[17.1,16.3],nl=[34.4,-21.8],mid=(x,a,b,t)=>[sx(x),Y(a[1]+(b[1]-a[1])*t),Z(a[0]+(b[0]-a[0])*t)],hi=plane(mid(814,P0,P1,.52),[1,0,0],[0,nu[1],nu[0]]),lo=plane(mid(804,P1,P2,.38),[1,0,0],[0,nl[1],nl[0]]);
  const tg=(g,id,x,y,h=.2)=>{const q=new T.Group;q.add(k.rbox(.17,.32,.012,.085,HOLE,0));const l=k.cyl(.045,h,LEV,{top:.05});q.add(l);q.userData.lever=l;P(id,add(g,q,x,y,0),{zoom:5.5})};
  add(hi,k.rbox(126/2.7/U,.5,.02,.05,PAN,.004),0,0,0);const h2=k.group(hi,0,0,.026);tg(h2,'gain',(767-814)/81,0);tg(h2,'output',0,0);tg(h2,'whitebal',(860-814)/81,0);
  add(lo,k.rbox(102/2.7/U,.9,.015,.05,PAN,.004),0,-.02,0);const l2=k.group(lo,0,0,.02);tg(l2,'display',(787-804)/81,.2,.15);tg(l2,'status',(834-804)/81,.2,.15)}
 /* 2-pin DC OUT behind its cover */
 {const g=new T.Group,c=[1514,466],q=p=>p.map(([x,y,r])=>[(x-c[0])/81,-(y-c[1])/81,(r||0)/81]);g.add(k.ext(rs(q([[1457,431,12],[1553,431,14],[1573,484,10],[1563,500,10],[1477,500,10],[1457,446,8]])),.05,SAT,.015));add(g,k.ext(rs(q([[1470,444,5],[1546,444,5],[1559,488,5],[1485,488,5]])),.05,RUB,.02),0,0,.03);add(g,k.ext(rs(q([[1547,471],[1566,471],[1566,482,8],[1558,496,8],[1547,496]])),.06,BLK,.012),0,0,.04);P('dcout2',L(sx(c[0]),sy(c[1]),Z(50)+.04,g),{zoom:7})}
 L(sx(1509),sy(378),Z(50)+.045,scr(.1));L(sx(1392),sy(798),Z(50)+.04,scr(.1));
 L(sx(1530),sy(601),Z(50)+.035,k.rbox(56/2.7/U,42/2.7/U,.02,.24,SAT,.004));P('call',L(sx(1522),sy(601),Z(50)+.055,rb(.175)),{press:1,zoom:6});
 {const g=new T.Group;g.add(k.frame(43/2.7/U,45/2.7/U,.03,.04,.06,SAT));add(g,k.rbox(.46,.46,.008,.05,HOLE,0));const n=k.rbox(38/2.7/U,28/2.7/U,.06,.03,LEV,.015);add(g,n,0,.02,.005);g.userData.nub=n;g.userData.h=.0;add(g,k.rbox(.16,.075,.03,.03,k.mat('#3a5a44',{roughness:.3}),.005),0,.42,0);P('campower',L(sx(1453),sy(764),Z(50)+.04,g),{zoom:7});L(sx(1428),sy(729),Z(50)+.05,k.text('',{h:.05}))}

 /* ===== top deck ===== */
 {const yt=sy(344)+.0,x0=sx(1330),x1=sx(1588);for(let i=0;i<13;i++)add(top,k.box(x1-x0-.1,.03,.014,HOLE),(x0+x1)/2,Z(-42+i*7),yt-.012);for(const[x,z]of[[1418,-28],[1418,28],[1517,-28],[1517,28]])add(top,scr(.12),sx(x),Z(z),yt)}

 /* ===== rear ===== */
 /* side frames of the panel, each with one long slot */
 const CH=[[1575,346],[1592,346,26],[1634,380,20],[1669,480,14],[1658,498,10],[1560,584,8],[1545,584],[1545,570],[1628,494,10],[1631,480,8],[1596,384],[1575,362]];
 for(const[a,b,o]of[[44,51.5,1],[-53.5,-46,-1]]){slab(CH,a,b,BODY,.05);const g=(o>0?L:R)(sx(1631),sy(426),o>0?Z(51.5)+.045:Z(-53.5)-.045,k.rbox(.21,113/2.7/U,.012,.1,HOLE,0));g.rotation.z=.31*o}
 slab([[1560,350],[1588,352],[1626,484],[1555,556],[1540,556]],-46.5,44.5,BODY,0);for(const[a,b]of[[44,48.5],[-50.5,-46]])slab([[1500,352],[1597,354],[1636,482],[1560,578],[1500,578]],a,b,BODY,.01);
 slab([[1578,346],[1592,346,12],[1602,360,8],[1596,372],[1578,362]],-46,44,BODY,.03);
 /* operation panel */
 const pa=[sx(1592),sy(362)],pb=[sx(1630),sy(490)],ce=ver.op=='ce',cx=ce?718:743,cy=ce?627:629,op=plane([(pa[0]+pb[0])/2+.02,(pa[1]+pb[1])/2,Z(-1)],[0,0,-1],[pa[1]-pb[1],pb[0]-pa[0],0]);
 const S=1/530,px=q=>(q-cx)*S*(ce?1.05:1),py=q=>(cy-q)*S*(ce?1.05:1),O=(id,q,r,o,x={})=>P(id,add(op,o,px(q),py(r),.05),{zoom:6,...x}),W=(s,q,r,h=.06,o={})=>add(op,k.text(s,{h,...o}),px(q),py(r),.056);
 const ln=(g,z,a,b,w=.012)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=new T.Mesh(new T.PlaneGeometry(Math.hypot(dx,dy)+w,w),new T.MeshBasicMaterial({color:'#dfe3e1'}));m.userData.ink=1;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,z);m.rotation.z=Math.atan2(dy,dx);g.add(m)},BX=(...p)=>p.forEach((a,i)=>i&&ln(op,.055,[px(p[i-1][0]),py(p[i-1][1])],[px(a[0]),py(a[1])]));
 add(op,k.rbox(2.5,1.7,.05,.04,PAN,.01));
 const kn=()=>{const g=new T.Group;g.add(k.cyl(.155,.04,SAT));g.add(k.knob(.13,.12,{mark:0,n:20,m:RUB}));add(g,k.cyl(.13,.17,RUB,{top:.095}),0,0,.11);add(g,k.cyl(.016,.01,WH),0,.075,.275);return g},mk=()=>{const g=new T.Group;g.add(k.cyl(.19,.04,SAT));g.add(k.knob(.165,.27,{mark:0,n:28,m:RUB}));add(g,k.cyl(.11,.03,SAT,{top:.1}),0,0,.27);return g};
 const tog=()=>{const g=new T.Group;g.add(k.cyl(.095,.05,SAT,{seg:6}));g.add(k.cyl(.065,.09,LEV));const l=k.cyl(.032,.28,BLK,{top:.055});g.add(l);g.userData.lever=l;return g};
 if(ce){
  O('opret1',380,362,rb(.15),{press:1});O('opret',613,362,rb(.15),{press:1});O('opsel',817,362,tog());O('assignrear',1050,362,rb(.15),{press:1});
  O('pgm1',438,565,kn(),{turn:1});O('pgm2',665,565,kn(),{turn:1});O('opdisplay',865,602,tog());O('opmenu',1050,602,mk(),{turn:1});
  O('micline',250,655,tog());O('levelsw',250,832,sl(.12,.24,1));O('eng',438,845,kn(),{turn:1});O('prod',665,845,kn(),{turn:1});O('trackerlevel',892,845,kn(),{turn:1});
  W('RET1',380,258);W('RET',613,258);W('2 3 4',817,275,.055);W('ASSIGNABLE',1080,258,.05);W('PGM1',438,462);W('PGM2',665,462);W('DISPLAY',850,505,.045);W('OFF',930,602,.04);W('MENU',865,695,.045);
  W('MIC\nLINE',250,520,.042);W('PROD',310,612,.036);W('OFF',312,655,.036);W('ENG',310,700,.036);W('LEVEL\nREAR',250,752,.036);W('FRONT',250,908,.036);W('ENG',438,743);W('PROD',665,743);W('TRACKER',892,743,.05);W('INTERCOM',330,975,.05);W('EARPHONE',790,975,.05);
  BX([770,480],[960,480],[960,215],[1175,215],[1175,725],[770,725],[770,480])}
 else{
  O('opret1',388,350,rb(.15),{press:1});O('opret',645,350,rb(.15),{press:1});O('opsel',872,348,tog());O('assignrear',1132,350,rb(.15),{press:1});
  O('pgm1',452,575,kn(),{turn:1});O('pgm2',703,575,kn(),{turn:1});O('opdisplay',926,615,tog());O('opmenu',1131,615,mk(),{turn:1});
  O('levelmic',242,670,tog());O('line',242,870,sl(.12,.24,1));O('incom',452,888,kn(),{turn:1});
  W('RET1',388,240);W('RET',645,240);W('2 3 4',872,258,.055);W('ASSIGNABLE',1155,240,.05);W('PGM1',452,470);W('PGM2',703,470);W('DISPLAY',910,512,.045);W('OFF',1000,615,.04);W('MENU',926,715,.045);
  W('LEVEL\nREAR',150,590,.036);W('MIC\nON',325,590,.036);W('•',167,670,.05);W('•',318,670,.05);W('FRONT',160,745,.036);W('OFF',325,745,.036);W('PROD',242,792,.036);W('ENG',242,950,.036);W('INCOM',452,785);W('INTERCOM',330,1022,.05);W('EARPHONE',790,1022,.05);
  BX([830,490],[1030,490],[1030,200],[1290,200],[1290,745],[830,745],[830,490])}
 /* sloping face: headset socket, earphone jack and air vent */
 const qa=[sx(1630),sy(494)],qb=[sx(1553),sy(562)],ul=Math.hypot(qa[0]-qb[0],qa[1]-qb[1]),un=plane([(qa[0]+qb[0])/2,(qa[1]+qb[1])/2,Z(-1)],[0,0,-1],[qa[1]-qb[1],-(qa[0]-qb[0]),0]);
 add(un,k.rbox(Z(88),ul,.04,.03,PAN,.005),0,0,-.02);
 P('intercom',add(un,xlrF(.31,5),-.62,-.1,.02),{zoom:6.5,el:-.05});
 {const g=new T.Group;g.add(k.ring(.12,.06,.04,SAT));g.add(k.cyl(.06,.006,HOLE));P('earphone',add(un,g,.12,.02,.02),{zoom:6,el:-.05})}
 for(let r=0;r<4;r++)for(let c=0;c<3;c++)add(un,k.rbox(.24,.12,.008,.02,HOLE,0),.55+c*.29,.27-r*.17,.021);
 /* connector panel */
 const cr=k.face(null,'rear',sx(1558),0,0),CS=.00236,ex=q=>(q-827)*CS,ay=q=>sy(710)-(q-717)*CS,AK=(id,q,r,o,x={})=>P(id,add(cr,o,ex(q),ay(r),.03),{zoom:6,...x}),AV=(s,q,r,h=.05,o={})=>add(cr,k.text(s,{h,...o}),ex(q),ay(r),.036);
 slab([[1540,584],[1556,584],[1556,822],[1540,822]],-52,49.5,PAN,.02);
 add(cr,k.rbox(1345*CS,1105*CS,.03,.05,PAN,.008),0,ay(717),-.005);
 AK('retctrl',852,312,hir(.19,'6'));AV('RET CTRL',852,205);AK('remote',1148,312,hir(.18,'8'));AV('REMOTE',1148,212);
 {const g=new T.Group;g.add(k.frame(.27,.56,.05,.03,.02,SIL));g.add(k.rbox(.22,.5,.01,.01,HOLE,0));add(g,k.box(.07,.42,.03,WH),-.04,0,.01);for(const y of[-.15,-.05,.05,.15])add(g,k.box(.012,.05,.012,GOLD),.0,y,.03);AK('usb',297,575,g)}
 AK('dcout4',552,565,hir(.18,'4'));AV('DC\nOUT',455,565);AK('tracker',850,565,hir(.225,'10'));AV('TRACKER',850,447);
 AK('prompter',1148,565,bnc(.27));AV('PROMPTER\n/GENLOCK\n/RET IN',1325,560,.042);AK('testout',1292,825,bnc(.27));AV('TEST\nOUT',1440,825,.046);AK('sdi',1292,1080,bnc(.27));AV('SDI',1440,1080,.05);
 {const g=new T.Group;g.add(k.ring(.35,.27,.1,SIL));g.add(k.cyl(.27,.012,HOLE));add(g,k.box(.09,.05,.05,HOLE),.17,.19,.0);for(const[x,y]of[[-.4,.03],[-.18,-.35],[.24,-.29],[.36,.12]])add(g,k.cyl(.028,.12,SIL),x*.33,y*.33,.01);AK('dcin',367,980,g);AV('DC IN 10.5-17V',367,800,.045)}
 for(const[id,x]of[['ch1',685],['ch2',990]])AK(id,x,1015,xlrF(.31,3));AV('CH1',595,890,.042);AV('CH2',1080,890,.042);AV('AUDIO IN',838,838,.045);
 {const s3=n=>{const g=new T.Group;g.add(k.rbox(.28,.17,.02,.02,SAT));add(g,k.box(.24,.13,.008,HOLE),0,0,.018);const u=k.rbox(.085,.12,.07,.015,k.mat('#a9aca6',{roughness:.6}),.008);add(g,u,n,0,.02);return g};
  AK('ch1sel',585,748,s3(-.07));AK('mic1sel',808,748,s3(-.06));AK('ch2sel',1030,748,s3(-.07));for(const x of[585,1030]){AV('LINE',x-62,672,.034);AV('MIC',x,672,.034);AV('+48V',x+60,672,.034)}AV('MIC1',808,640,.036);AV('FRONT',770,676,.032);AV('REAR',850,676,.032)}
 for(const[x,y]of[[200,210],[1455,210],[200,1225],[1455,1225],[700,430],[1455,700]])add(cr,scr(.035),ex(x),ay(y),.03);

 /* shoulder pad: moulded rubber saddle */
 {const g=new T.Group,s=rs(SP([[944,694,6],[897,800,8],[906,815,6],[932,815,6],[980,780,60],[1060,760,80],[1130,778,60],[1172,806,20],[1200,822,8],[1286,823,8],[1294,790,4],[1183,694]]));add(g,k.ext(s,Z(88),RUB,.1),0,0,Z(-44));P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]});
  const s2=rs(SP([[942,700],[1182,700],[1240,752],[1200,752,30],[1090,734,80],[1000,745,60],[935,790,10],[925,760]]));add(sc,k.ext(s2,Z(94),RUB,.05),0,0,Z(-47))}
 {const g=new T.Group;g.add(k.cyl(1.0,.1,SAT,{seg:64}));add(g,k.ring(1.0,.84,.05,BLK),0,0,.1);add(g,k.cyl(.17,.12,SAT),0,0,.1);for(const a of[1.35,3.45,5.55]){const t=k.rbox(.4,.2,.1,.04,SAT);t.position.set(Math.cos(a)*1.06,Math.sin(a)*1.06,0);t.rotation.z=a+A/2;g.add(t)}P('cap',add(top,g,X(-52),Z(30),Y(0)),{zoom:11})}

 /* ---------- connector types ---------- */
 function sl(w,h,at,m=WH){const g=new T.Group;g.add(k.frame(w,h,.025,.018,w/2,DSIL));g.add(k.rbox(w-.03,h-.03,.008,w/2,HOLE,0));const n=k.rbox(w*.55,h*.42,.09,w*.25,m,.01);add(g,n,0,at*h*.22,.005);g.userData.nub=n;g.userData.h=h*.22;return g}
 function hir(r,n){const g=new T.Group;g.add(k.ring(r,r*.72,.07,SIL));g.add(k.cyl(r*.72,.012,HOLE));add(g,k.ring(r*.66,r*.58,.05,DSIL),0,0,.005);for(const a of[.5,1.57,2.64,3.9,5.5])add(g,k.box(r*.16,r*.1,.05,DSIL),Math.cos(a)*r*.66,Math.sin(a)*r*.66,.03).rotation.z=a;add(g,k.cyl(r*.52,.03,BLK),0,0,.005);
  const u=r*.2,L4={'12':[[-.5,1.5],[.5,1.5],[-1.5,.5],[-.5,.5],[.5,.5],[1.5,.5],[-1.5,-.5],[-.5,-.5],[.5,-.5],[1.5,-.5],[-.5,-1.5],[.5,-1.5]],'6':[[-.6,1],[.6,1],[-1.4,0],[1.4,0],[-.6,-1],[.6,-1]],'4':[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]],'10':[[-1,1.4],[0,1.4],[1,1.4],[-1.5,0],[-.5,0],[.5,0],[1.5,0],[-1,-1.4],[0,-1.4],[1,-1.4]],'8':[[0,0],...Array.from({length:7},(_,i)=>[Math.sin(i/7*2*A)*1.7,Math.cos(i/7*2*A)*1.7])]}[n];
  for(const[x,y]of L4)add(g,n=='8'?k.cyl(u*.3,.01,GOLD,{seg:10}):k.box(u*.55,u*.55,.01,GOLD),x*u,y*u,.035);return g}
 function xlrF(r,n){const g=new T.Group;g.add(k.ring(r,r*.8,.07,SIL));g.add(k.cyl(r*.8,.02,BLK));add(g,k.cyl(r*.68,.05,SAT),0,0,.0);const l=k.rbox(r*.95,r*.52,.08,.04,SIL,.015);add(g,l,0,r*1.36,.03);add(g,k.box(r*.62,r*.24,.05,DSIL),0,r*1.02,.01);add(g,k.ring(r*1.05,r*.99,.02,HOLE),0,0,0);
  const p=n==5?[[-.42,.12],[-.32,-.22],[0,-.4],[.32,-.22],[.42,.12]]:[[-.37,0],[.37,0],[0,-.43]];for(const[x,y]of p)add(g,k.cyl(r*(n==5?.08:.115),.008,HOLE,{seg:18}),x*r,y*r,.05);add(g,k.box(r*.16,r*.1,.01,HOLE),0,r*.52,.05);return g}
 function bnc(r=.31){const g=new T.Group;g.add(k.cyl(r,.1,SIL,{seg:48,top:r*.93}));add(g,k.ring(r*.86,r*.62,.012,DSIL),0,0,.1);g.add(k.cyl(r*.56,.36,DSIL,{seg:36}));add(g,k.ring(r*.56,r*.47,.05,SIL),0,0,.33);for(const s of[-1,1]){const l=k.cyl(r*.1,.08,SIL,{seg:12});l.rotation.x=-s*A/2;add(g,l,0,s*r*.52,.27)}add(g,k.cyl(r*.46,.012,HOLE),0,0,.352);add(g,k.ring(r*.33,r*.17,.012,M('#b9b5a6',.7,0)),0,0,.36);add(g,k.cyl(r*.08,.02,GOLD,{seg:12}),0,0,.36);return g}
}
/* ---------- menu reference: one entry per menu page, plus procedures ---------- */
const MN={OPERATION:'Operation',PAINT:'Paint',MAINTENANCE:'Maintenance',FILE:'File',DIAGNOSIS:'Diagnosis'};
const MW={OPERATION:['For the camera operator: viewfinder, intercom and switch settings.',[24,32]],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job.',[24,37]],MAINTENANCE:['System settings and picture settings that rarely change.',[24,41]],FILE:['Saves and loads settings.',[24,44]],DIAGNOSIS:['Shows the condition of the camera.',[24,45]]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Set DISPLAY/MENU to MENU, on the side or on the rear panel. The page you used last appears.',23,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold a menu knob down while you set DISPLAY/MENU to MENU. "TOP" appears at the top right. Turn the knob to put the arrow on TOP, then push.',23,{go:'act:top'}),
 how('Hide TOP again','Turn the camera off and on, or hold STATUS/CANCEL at CANCEL while you set DISPLAY/MENU to MENU.',24),
 how('Go to another page','Put the arrow left of the page number and push. The arrow becomes a flashing "?". Turn to the page you want, then push again.',24),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',[24,25]),
 how('Undo a change','Push STATUS/CANCEL to CANCEL before you push the knob to save.',25),
 how('Return an item to standard','With the arrow on the item, hold the knob for 3 seconds. If 10 SEC CLEAR is on, holding for another 10 seconds brings back the factory value.',25),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, END saves and ESC cancels.',25),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way. EDIT PAGE adds, removes and moves whole pages.',[25,26,27,28]),
 how('Set the clock','Open MAINTENANCE > DATE. Turn to change a number and push to go to the next one. Do this the first time you use the camera.',19,{go:'M15|0'}),
 how('Attach a lens','Push the fixing lever up and take off the cap. Line up the lens pin with the notch, insert the lens, and push the lever down while you support the lens. Connect the lens cable and clamp it.',13),
 how('Use a large studio lens','On the HSC300RF and HSC300R, fix the camera to an HDLA1500 series lens adaptor. Use only the +B4x10 screws that come with the adaptor for the hanger hooks.',13),
 how('Set the back focus','Set the iris to manual and open it fully. Aim at a flange focal length chart about 3 metres away. Loosen the Ff ring screw. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',[19,20],{k:'flange focal length'}),
 how('Set black balance','Set AUTO W/B BAL to BLK and wait for "ABB: OK". Do this on first use, after long storage, after a big temperature change, or after changing gain values in the menu.',17,{go:'act:abb'}),
 how('Set white balance','Choose the filters and zoom in on something white in the same light as your subject. Set the iris. Set WHITE BAL to A or B, then set AUTO W/B BAL to WHT. Wait for "AWB: OK".',[17,18],{go:'act:awb',warn:'White must cover more than 10% of the screen, inside a centred rectangle at least 70% as wide and high as the picture. Avoid very bright spots.'}),
 how('Set the shutter','Push SHUTTER from ON to SEL to see the current setting for about three seconds. Push SEL again before it disappears to step to the next one.',19,{go:'act:sel'}),
 how('Show focus help','VF DETAIL sharpens edges, and COLOR DETAIL colours them. FOCUS ASSIST shows a level bar that is highest when the picture is sharp, or the area it measures. The bar and the area marker cannot show together.',[20,21],{go:'05|0'}),
 how('Send a picture to a monitor','On the SDI OUT page choose MAIN (camera), RET (return) or VF (viewfinder) for HD. For SD choose SD-SDI and pick the picture under DOWN CONVERTER SELECT. For analog, set DOWN CONVERTER to ACTIVE on the POWER SAVE page and TEST OUT to VBS.',[21,22],{go:'M11|0',warn:'The viewfinder picture always comes out as 1080i, even when the camera format is 720P.'}),
 how('Send out a prompter picture','A VBS picture fed to the control unit comes out at PROMPTER/GENLOCK/RET IN. On the HSC300R, a second one can come out at TEST OUT with OUTPUT at PROMPTER2, and an SDI one at SDI with SDI OUT at SDI-PROMPTER.',[12,22,23],{go:'M12|1'}),
 how('Pass trunk data to a device on REMOTE','Set TRUNK to ON on the TRUNK page. A device on REMOTE can then talk to one on the TRUNK connector of the control unit.',23,{go:'M13|0'}),
 how('Attach a viewfinder','Loosen the left-right ring and slide the viewfinder in. The stopper drops by itself. Tighten the ring and connect the cable to VF.',14),
 how('Slide the viewfinder forward or back','Pull the LOCK lever back, slide the viewfinder up to 53 mm, then push the lever forward again.',14),
 how('Take off the viewfinder','Loosen the left-right ring, pull the viewfinder stopper, and slide the viewfinder out the other way.',14),
 how('Attach a long microphone','Take the cover off the front screw holes on top of the camera. Fix a CAC-12 holder with its two +B4x8 screws, open it and put the microphone in.',15),
 how('Tie the camera cable to the camera','Fit the belt holder in the belt. Take the cover off the rear screw holes on top of the camera and fix the belt with the two supplied +B3x10 screws. Loop the belt round the cable and pull it tight.',13),
 how('Save settings to a USB drive','Connect the drive to USB at the rear. Use WRITE on the matching FILE page. READ brings the settings back.',[44,45,48],{go:'F01|1'}),
 how('Move the shoulder pad','Raise the lever in the middle of the pad, slide the pad, then lower the lever.',16),
 how('Put the camera on a tripod','Fix a VCT-14 to the tripod. Put the camera on it and slide it forward along the groove until it clicks. Check that it cannot slip off. To take it off, hold the red button and pull the lever.',16)]},
{n:'Viewfinder text',what:'What the status texts mean when DISPLAY/MENU is at DISPLAY or you push STATUS.',p:[14,15],items:[
 how('Z55','Zoom position, from 0 (wide) to 99 (telephoto).',14,{go:'act:display'}),how('EX','A lens extender is in use.',14),
 how('TALK','Your intercom microphone is on.',14),how('5600','The electric 5600K mode is on.',14),
 how('1A W:A','The number is the ND filter, 1 to 4. The letter after it is the CC filter, A to D, on the HSC300RF and HSC300R only. W:A, W:B or W:P is the white balance, where P means PRST. It does not show with a control unit connected.',14),
 how('0dB and 1/125','Video gain, then the shutter or ECS setting. No shutter text means the shutter is off.',14),
 how('F5.6','Iris of the lens.',15),how('F255','Focus position, 0 to 255, where 255 is infinity.',14),how('12.5V','With CAMERA POWER at EXT, the DC IN voltage. At CCU, the voltage inside the camera.',14),
 how('ASSIGNABLE1, 2 and REAR','On the status screen: what the three assignable buttons do.',15,{go:'act:status'}),
 how('! lines','Settings that differ from what you marked as normal on the "!" IND page.',[15,33],{go:'02|0'})]},
{n:'Messages',what:'Messages the camera shows in the viewfinder.',p:[17,18,48],items:[
 how('ABB: OK or AWB: OK','The balance worked and is stored.',[17,18]),
 how('ABB: NG or AWB: NG','Automatic black or white balance failed. The message stays for about three seconds. Try again. If it keeps failing, the camera needs an internal inspection.',18),
 how('TEMP WARNING','The inside of the camera is far too hot.',48),how('FAN STOP','The built-in fan does not turn properly.',48),how('SET SYSTEM CLOCK','The date and time are not set. Use the DATE page.',48,{go:'M15|0'}),
 how('OHB BLOCK NG!','Something is wrong in the optical block.',48),
 how('MSU RPN BUSY','You tried a pixel correction from the camera menu while an outside device controls the camera. Ask a Sony technician.',48),
 how('VF RPN BUSY','You tried a pixel correction from an outside device while the camera menu controls the camera. Ask a Sony technician.',48),
 how('FORMAT ERROR!','The USB drive is not formatted.',48),how('FILE ERROR','Reading a file from the USB drive went wrong.',48),how('OTHER MODEL\'S FILE','The file comes from another camera model that does not match.',48),how('FILE NOT FOUND','The file is not on the USB drive.',48)]},
{n:'Triax cable',what:'Longest and shortest cable for the triax cameras. Real limits depend on the total power needed and the condition of the cable.',p:48,items:[
 how('HSC300R to HSCU300R or HSCU-300','Fujikura 8.5 mm: 50 to 900 m, or 650 m when the lens, viewfinder and outputs together use 100 to 120 W. Fujikura 14.5 mm: 100 to 1800 m. Belden 9232, 13.2 mm: 75 to 1300 m. Beyond about 7/9 of the longest distance the prompter picture starts to get worse.',48),
 how('HSC300R to HXCU-100, or HSC100R','Fujikura 8.5 mm: 50 to 600 m. Fujikura 14.5 mm: 100 to 1200 m. Belden 9232, 13.2 mm: 75 to 850 m. This holds for the HSC100R on an HSCU300R, HSCU300 or HXCU-100.',48),
 how('Picture delay over triax','Between camera and control unit: about 9 to 12 milliseconds. The camera\'s own picture sent back as return is about one frame late in the viewfinder. The prompter picture is about 5 frames late in standard mode; the control unit also has a low-delay mode.',47)]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];

const url='https://www.avbroadcast.fr/media/productfile/s/o/sony-hsc-100r-manuel.pdf';
const VER={'300f':{},'100f':{cc:0},300:{},100:{cc:0},ce:{op:'ce'}},INT='Studio and outside-broadcast cameras: HSC300RF, HSC100RF, HSC300R and HSC100R. ',UCN='Shown with the rear panel for NTSC areas. Click any part to see what it does.';
Guide({title:'Sony HSC-300RF family',maker:'Sony',intro:INT+'Click any part to see what it does.',example:'white balance',
 manual:{name:'HSC300RF, HSC100RF, HSC300R and HSC100R operation manual, in French (PDF)',url,date:'Sony, 2013, 4-479-636-21(1). This copy is hosted by AV Broadcast',note:'One manual covers all four cameras. We found no English copy that opens, so the links open the French one.'},
 models:[{id:'300f',n:'HSC300RF',over:{intro:INT+'Fibre camera with ND and CC filters. '+UCN}},{id:'100f',n:'HSC100RF',over:{intro:INT+'Fibre camera with ND filters only. '+UCN}},{id:'300',n:'HSC300R',over:{intro:INT+'Triax camera with ND and CC filters, and two extra prompter outputs. '+UCN}},{id:'100',n:'HSC100R',over:{intro:INT+'Triax camera with ND filters only. '+UCN}},{id:'ce',n:'CE rear panel',over:{intro:INT+'This is the operation panel for PAL areas, with separate engineer and producer controls. All four cameras can have it. It is shown on the HSC300RF.'}}],
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'handle',n:'Handle and viewfinder',zoom:8},{id:'op',n:'Rear operation panel',zoom:7},{id:'conn',n:'Rear connectors',zoom:7},{id:'right',n:'Right side and base',zoom:9}],
 views:{three:{n:'Overview',az:-42,el:17,d:25,t:[-.3,-.5,0]},side:{n:'Operator\'s side',az:0,el:5,d:25,t:[-.2,-.2,0]},front:{n:'Front',az:-88,el:6,d:22,t:[-5,.4,0]},rear:{n:'Rear',az:90,el:6,d:19,t:[4,-.2,0]},right:{n:'Right side',az:180,el:6,d:25,t:[-.2,-.2,0]},top:{n:'Top',az:0,el:78,d:25}},
 center:[-.2,.2,0],floor:Y(0)-.02,dist:28,controls,build:(k,id)=>build(k,VER[id]||VER['300f']),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['With a control unit or remote panel connected, change the gain there. The switch on the camera then does nothing.','Without one, set the GAIN switch to M or H for a brighter picture. Set it to L for a darker one.','You can change the value of each position on the SWITCH ASSIGN1 page.'],c:['gain'],go:'09|0',p:[8,35]},
 {n:'Set the white balance',say:'awb, colours look wrong, blue picture, orange picture, witbalans',steps:['Choose the filters for the light, and set WHITE BAL to A or B.','Zoom in on something white in the same light, without bright spots, and set the iris.','Set AUTO W/B BAL to WHT. The viewfinder shows AWB: OK when it worked.','WHITE BAL at PRST uses the preset for 3200K instead.'],c:['nd','whitebal','awb'],go:'act:awb',p:[8,17,18]},
 {n:'Set the black balance',say:'abb, black level, coloured shadows, zwartbalans',steps:['Set AUTO W/B BAL to BLK.','Wait until the viewfinder shows ABB: OK. The iris closes and the picture flickers a few times, which is normal.'],c:['awb'],go:'act:abb',p:17},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Turn the filter knob next to the lens: 1 is clear, 2 is 1/4, 3 is 1/16 and 4 is 1/64 ND. On the HSC300RF and HSC300R it is the inner knob.','Set the white balance again.'],c:['nd'],p:[9,17]},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, daylight filter, cross filter, star filter, kleurfilter',steps:['On the HSC300RF and HSC300R, turn the outer ring of the filter knob: A cross, B 3200K, C 4300K, D 6300K.','Set the white balance again.','The HSC100RF and HSC100R have no such filters. All models have an electric 5600K mode that you can put on an assignable button.'],c:['cc','assign1'],p:[9,17,35]},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Without a control unit, set SHUTTER to ON.','Push it to SEL. The viewfinder shows the setting for about three seconds.','Push it to SEL again within that time for the next speed.'],c:['shutter'],go:'act:sel',p:[18,19]},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, flicker, strepen',steps:['Push SHUTTER to SEL until the viewfinder shows ECS.','Open PAINT > SHUTTER and change ECS FREQ until the stripes are gone.'],c:['shutter','menusel'],go:'P14|1',p:[18,19,40]},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Open the menu and go to OPERATION > VF DETAIL.','Set VF DETAIL to ON and raise the percentage. Focus is best where the edges are strongest.','Set COLOR DETAIL to ON to give the edges a colour.','FOCUS ASSIST adds a level indicator.'],c:['menusel','display'],go:'04|0',p:[20,21]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, too bright, exposure help',steps:['Open OPERATION > ZEBRA in the menu.','Set ZEBRA to ON and choose 1, 2 or both.','Set the video level where the stripes start.'],go:'06|0',p:34},
 {n:'Show the return picture in the viewfinder',say:'return video, ret, program, terugbeeld, mix',steps:['Hold RET 1 for return picture 1.','For picture 2, 3 or 4, choose the number on the rear panel and hold RET.'],c:['opret1','opsel','opret','ret-front'],p:[8,9,10]},
 {n:'Talk to the crew',say:'intercom, headset, talkback, engineer, producer, spreken',steps:['Connect the headset to INTERCOM at the rear.','Choose the type of headset on the HEADSET MIC page.','Choose the producer or engineer line on the operation panel.','Turn the microphone on there, or hold the intercom button on the handle while you talk.'],c:['intercom','line','levelmic','incom1'],go:'11|0',p:[8,10,11,36]},
 {n:'Change what a button does',say:'assign button, custom button, assignable, knop instellen',steps:['Open OPERATION > SWITCH ASSIGN1 for the two buttons on the side and the one at the rear.','Open SWITCH ASSIGN2 for the RET button at the front, the handle buttons and the VTR button on the lens.'],c:['assign1','assign2','assignrear','incom1'],go:'09|3',p:[35,36]},
 {n:'Send the camera picture to a monitor',say:'monitor output, sdi, test out, clean feed, beeld naar monitor',steps:['Connect the monitor to SDI at the rear.','Open the SDI OUT page and set SDI OUT to MAIN.','For an analog monitor, set DOWN CONVERTER to ACTIVE on the POWER SAVE page and use TEST OUT with OUTPUT at VBS.'],c:['sdi','testout'],go:'M11|0',p:[21,22]},
 {n:'Get a prompter picture out of the camera',say:'teleprompter, autocue, prompter output, no prompter picture',steps:['Open MAINTENANCE > POWER SAVE and set PROMPTER to ACTIVE. It is off from the factory.','Connect the prompter screen to PROMPTER/GENLOCK/RET IN.'],c:['prompter'],go:'M12|1',p:[11,43]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Choose a file number and run STORE.','To use a look, only choose its number. STANDARD brings back the standard picture.'],go:'P15|0',p:40},
 {n:'Set the date and time',say:'clock, time, set system clock message, klok',steps:['Open the menus with TOP and go to MAINTENANCE > DATE.','Turn the knob to change a number. Push to go to the next one.'],c:['menusel','display'],go:'M15|0',p:19},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold a menu knob in and set DISPLAY/MENU to MENU.','Move the arrow to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menusel','display'],go:'act:top',p:[23,24]},
 {n:'Remove the text from the viewfinder',say:'hide text, status off, clean viewfinder, tekst uit',steps:['Set DISPLAY/MENU to OFF.','To hide only some texts, use the VF DISPLAY page.'],c:['display'],go:'01|0',p:[8,32]},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Without a control unit, set the output switch to BARS/OFF.','Set it to CAM/OFF or CAM/ON to see the picture again.'],c:['output'],p:8},
 {n:'Turn the tally lamp off',say:'red light, on air light, tally lamp uit',steps:['Set the switch below the tally lamp to OFF.'],c:['tally'],go:'M08|0',p:10}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 59 menu pages.',tabs},
 modelNote:'The 3D model follows Sony\'s dimension drawings (page 50): 363 mm long, 263 mm high and 136 mm wide, with the lens centre 105 mm above the base. The operator\'s side and the front follow those drawings. The right side and the rear follow the drawings on pages 8 to 12.',
 unsure:['The surface of the top, the right side and the underside. Sony shows them only at an angle, so shapes and depths there are estimated.','The exact places on the rear. The spacing on the two rear panels is measured from Sony\'s panel drawings, but their size on the camera is estimated.','The camera cable connector. The manual draws one housing for all four cameras, from outside only. The model shows it empty, and does not show how fibre and triax differ.','The colours. The manual has only line drawings and we used no photo.','The contacts inside the VF, LENS and other round connectors.'],
 gaps:['The manual draws the filter knob only on the cameras with a CC filter. The single knob on the HSC100RF and HSC100R is the inner knob without its outer ring.',
 'The manual gives no printed text for the small switches on the operator\'s side, so the model leaves them blank.',
 'The menu tables on pages 42 and 46 give two pages other USER menu numbers than the list on page 25. We follow page 25.','The DATE page is drawn on page 19 with number M16, but the menu table calls it M15. We show it as a plain list.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only a few menu pages. Values that depend on your camera are left empty.','The practice menu holds the pages of all four cameras. Its notes say when a setting is only on some of them.','How the control units and remote panels work is in their own manuals.'],
 sources:[]});
}
