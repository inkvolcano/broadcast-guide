/* Sony HDC-4800. Source: Operating Instructions, Sony 2016, 4-599-592-13 (1). Printed page = PDF page. */
{
const RETN='You can give this button another job in the menu.',SY=['sy'],CE=['ce'];
const controls=[
/* handle */
{id:'incom1',n:'INCOM button',g:'handle',what:'Turns on your intercom 1 microphone while you hold it, so you can talk to the crew.',use:RETN,p:[6,41],go:'16|4'},
{id:'ret1-handle',n:'RET 1 button on the handle',g:'handle',what:'Shows return video 1 from the camera control unit in your viewfinder while you press it.',use:'It does the same as RET 1 at the side and on the rear panel. '+RETN,p:[6,41],k:'return video',go:'16|3'},
{id:'shoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory with a 1/4-inch screw.',p:5},
{id:'tally',n:'Tally lamp and switch',g:'handle',what:'Lights when the control unit receives a tally signal, or when someone presses a CALL button.',pos:[['ON','The lamp can light'],['OFF','The lamp stays dark']],use:'The CALL/TALLY menu page sets which calls light the tally.',p:[7,51],go:'M08|0',k:'red light on air'},
{id:'vfconn',n:'VF connector',g:'handle',what:'Takes the viewfinder cable.',spec:[['Connector','20-pin']],p:[5,13,59],k:'viewfinder'},
{id:'vfring',n:'Viewfinder left-right ring',g:'handle',what:'Loosen it to slide the viewfinder left or right, then tighten it again.',use:'You also loosen it when you attach or remove the viewfinder.',warn:'Do not leave the camera with the eyepiece facing the sun. Sunlight focused in the viewfinder can start a fire.',p:[5,13]},
{id:'vflever',n:'Viewfinder front-rear lever and lock knob',g:'handle',what:'Loosen both to slide the viewfinder forward or back. Tighten both when the position is right.',use:'The lever is on the operator\'s side and the lock knob is on the other side.',p:[5,13]},
/* lens and front */
{id:'mount',n:'PL lens mount',label:'PL',g:'front',what:'Where the lens attaches. Line up the notch on the lens with the pin at the top of the mount.',spec:[['Mount','PL'],['Sensor','One CMOS chip, S-35 mm size, 3840 x 2160']],use:'A 2/3-inch B4 lens fits with the supplied lens mount adaptor. In HD the camera uses the middle part of the sensor.',warn:'Do not turn a PL lens in the mount. That can damage the hot shoe pins.',p:[5,10,11,59],k:'pl b4 adaptor lens'},
{id:'lenslever',n:'Lens fixing lever',g:'front',what:'The ring with three levers that locks the lens, the adaptor or the cap in the mount.',pos:[['Counterclockwise','Frees the lens'],['Clockwise','Locks the lens']],warn:'Support the lens with your hand until it is locked.',p:[5,10]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Turn the lens fixing lever counterclockwise to take it off.',p:[5,10]},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place.',p:5},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],p:[6,12,59]},
{id:'rodclamp',n:'Rod clamp and lock levers',g:'front',what:'Holds two 15 mm rods in the front of the camera. Each side has its own lock lever.',pos:[['Clockwise','Locks the rod'],['Counterclockwise','Frees the rod']],use:'If a lever is hard to reach, pull it out, turn it to a better position and push it back in.',warn:'Do not overtighten the levers when no rods are fitted.',p:5,k:'rods 15mm support'},
{id:'ret2-front',n:'RET 2 button',label:'RET 2',g:'front',what:'Shows the return picture you chose with the RET 2 select switch on the rear panel.',use:RETN,p:5,k:'return video',go:'16|2'},
{id:'menusel',n:'MENU SEL knob and ENTER button',g:'front',what:'Moves through the viewfinder menus.',pos:[['Turn','Moves the arrow, or changes a value'],['Push','Selects, or confirms'],['Hold 3 seconds','Returns an item to its standard value']],p:[6,24,26],k:'menu',try:[['Open the menu','menu']]},
/* operator's side */
{id:'filterlocal',n:'FILTER LOCAL button',g:'side',what:'Hold it down to unlock the two filter select buttons behind it.',use:'Hold it, press a filter select button until you have the filter you want, then let go.',p:[6,17],k:'nd cc filter'},
{id:'filt1',n:'Left filter select button',g:'side',what:'Hold FILTER LOCAL and press it for the next ND filter, which cuts the light.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/16 ND']],use:'Choose the filter before you set white balance. Its number appears in the viewfinder.',p:[6,17,59],k:'nd neutral density filter'},
{id:'filt2',n:'Right filter select button',g:'side',what:'Hold FILTER LOCAL and press it for the next colour filter.',pos:[['A','3200K (clear)'],['B','4300K'],['C','6300K']],use:'Set the white balance again afterwards.',p:[6,17,59],k:'cc colour temperature filter'},
{id:'assign',n:'Assignable switch',g:'side',what:'Does whatever you choose in the menu, such as VF DETAIL, 5600K or return video.',use:'Set it on the SWITCH ASSIGN1 page. From the factory it is OFF.',p:[6,40],go:'15|0'},
{id:'display',n:'DISPLAY switch',g:'side',what:'Chooses what text appears in the viewfinder.',pos:[['DISPLAY','Settings and status'],['OFF','No status text'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the MENU SEL knob down while you switch from OFF to MENU.',p:[6,23,24],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'status',n:'STATUS/CANCEL switch',g:'side',what:'Shows the camera status, or cancels a menu change.',pos:[['STATUS','With no menu open, shows the status screen'],['CANCEL','In a menu, undoes a change or goes back']],p:[6,23,26],try:[['Show status','off','status']]},
{id:'campower',n:'CAMERA POWER switch',g:'side',what:'Chooses where the camera gets its power.',pos:[['CCU','From the camera control unit'],['EXT','From the DC IN connector']],p:6},
{id:'call',n:'CALL button',g:'side',what:'Calls the person at the remote panel. The red tally on their RCP or MSU lights.',p:7},
{id:'dcout2',n:'DC power out, 2-pin',g:'side',what:'Powers an accessory from the camera.',spec:[['Connector','2-pin'],['Output','10.5 to 17 V, up to 2.5 A']],use:'It sits in this plate. The manual does not draw the socket itself, so the opening is left plain here.',p:[6,59]},
/* right side and base */
{id:'camnumber',n:'Camera number label',g:'right',what:'Shows which camera this is. Slide one of the supplied number labels in from the front.',use:'The 1 on the model is only an example.',p:5},
{id:'nettrunk',n:'NETWORK TRUNK connector',g:'right',what:'Connects a network device to the NETWORK TRUNK connector of the control unit.',spec:[['Connector','RJ-45, 8-pin']],use:'It is behind this door. The model keeps the door closed, because the manual does not draw the socket.',p:[5,59],k:'lan ethernet',go:'M12|0'},
{id:'ret1-side',n:'RET 1 button on the side',g:'right',what:'Shows return video 1 in your viewfinder while you press it.',use:'It does the same as RET 1 on the handle and on the rear panel. '+RETN,p:[6,41],k:'return video',go:'16|1'},
{id:'bpu',n:'BPU connector (camera cable)',g:'right',what:'The main cable to a BPU4800 baseband processor unit. It carries pictures, sound, control and power.',spec:[['Connector','Optical/electrical multi connector']],use:'The BPU4800 connects on to an HDCU2000 or HDCU2500 control unit. The supplied belt holds the cable against the camera.',p:[7,14,59],k:'fibre fiber ccu 4k processor'},
{id:'sdi1',n:'SDI 1 connector',g:'right',what:'Digital video output: 3G-SDI, HD-SDI or the HD prompter picture.',spec:[['Connector','BNC']],use:'Choose the signal on the SDI OUT page.',p:[7,22,52],go:'M11|0'},
{id:'sdi2',n:'SDI 2 connector',g:'right',what:'HD-SDI output, or an input for the HD trunk or return video.',spec:[['Connector','BNC']],use:'Choose the direction with SDI-2 OUT/IN on the SDI OUT page.',p:[7,22,52],go:'M11|1'},
{id:'prompter2',n:'PROMPTER2 connector',g:'right',what:'Sends out the second prompter picture.',spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],warn:'Prompter works only with a control unit that has a prompter 2 input.',p:[7,59]},
{id:'pad',n:'Shoulder pad',g:'right',what:'Slides to balance the camera on your shoulder.',pos:[['Back','Up to 10 mm'],['Forward','Up to 25 mm']],use:'Raise the lever in the middle of the pad, slide it, then lower the lever to lock it.',p:[5,15]},
{id:'tripod',n:'Tripod mount',g:'right',what:'Attaches to a VCT-14 tripod attachment.',warn:'After it clicks in, move the camera back and forth to check that it is locked.',p:[6,15,16]},
/* operation panel */
{id:'opret1',n:'RET 1 button on the rear panel',label:'RET1',g:'op',what:'Shows the return picture you chose with the switch next to it, while you press it.',use:'If you press both RET buttons, RET 1 wins. In the menu you can make both together work as RET 3.',p:[8,43],k:'return video',go:'18|3'},
{id:'opsel1',n:'RET 1 select switch',label:'1 / 2 / 3 / 4',g:'op',what:'Chooses which of the four return pictures the RET 1 button shows.',p:8,k:'return video',go:'18|0'},
{id:'opret2',n:'RET 2 button on the rear panel',label:'RET2',g:'op',what:'Shows the return picture you chose with the switch next to it, while you press it.',use:'Use it if you have a second return picture. If you press both RET buttons, RET 1 wins.',p:[8,43],k:'return video',go:'18|3'},
{id:'opsel2',n:'RET 2 select switch',label:'1 / 2 / 3 / 4',g:'op',what:'Chooses which of the four return pictures the RET 2 button shows.',p:8,k:'return video',go:'18|1'},
{id:'light',n:'LIGHT switch',label:'LIGHT',g:'op',what:'Lights up the operation panel.',pos:[['ON','Light on'],['OFF','Light off']],p:8},
{id:'pgm1-1',n:'PGM1 control, intercom 1',label:'PGM1',g:'op',m:SY,what:'Volume of program sound 1 in intercom 1.',p:7},
{id:'pgm2-1',n:'PGM2 control, intercom 1',label:'PGM2',g:'op',m:SY,what:'Volume of program sound 2 in intercom 1.',p:7},
{id:'levelmic1',n:'MIC switch, intercom 1',label:'MIC',g:'op',m:SY,what:'Turns the headset microphone of intercom 1 on or off.',pos:[['ON','Microphone on'],['OFF','Microphone off']],use:'The INCOM control next to it sets the listening volume in both positions.',p:7},
{id:'incomlevel1',n:'INCOM control, intercom 1',label:'INCOM',g:'op',m:SY,what:'Volume of intercom 1.',p:7},
{id:'line1',n:'Line select switch, intercom 1',label:'PROD / ENG',g:'op',m:SY,what:'Chooses the line for intercom 1.',pos:[['PROD','Producer line'],['ENG','Engineer line']],p:[7,8],k:'producer engineer'},
{id:'pgm1-2',n:'PGM1 control, intercom 2',label:'PGM1',g:'op',m:SY,what:'Volume of program sound 1 in intercom 2.',p:7},
{id:'pgm2-2',n:'PGM2 control, intercom 2',label:'PGM2',g:'op',m:SY,what:'Volume of program sound 2 in intercom 2.',p:7},
{id:'levelmic2',n:'MIC switch, intercom 2',label:'MIC',g:'op',m:SY,what:'Turns the headset microphone of intercom 2 on or off.',pos:[['ON','Microphone on'],['OFF','Microphone off']],use:'The INCOM control next to it sets the listening volume in both positions.',p:7},
{id:'incomlevel2',n:'INCOM control, intercom 2',label:'INCOM',g:'op',m:SY,what:'Volume of intercom 2.',p:7},
{id:'line2',n:'Line select switch, intercom 2',label:'PROD / ENG',g:'op',m:SY,what:'Chooses the line for intercom 2.',pos:[['PROD','Producer line'],['ENG','Engineer line']],p:[7,8],k:'producer engineer'},
{id:'eng',n:'ENG control',label:'ENG',g:'op',m:CE,what:'Volume of the engineer line, for both intercoms.',p:8},
{id:'prod',n:'PROD control',label:'PROD',g:'op',m:CE,what:'Volume of the producer line, for both intercoms.',p:8},
{id:'pgm1',n:'PGM1 control',label:'PGM1',g:'op',m:CE,what:'Volume of program sound 1.',p:8},
{id:'pgm2',n:'PGM2 control',label:'PGM2',g:'op',m:CE,what:'Volume of program sound 2.',p:8},
...[1,2].map(i=>({id:'micline'+i,n:`MIC LINE${i} switch`,label:'MIC LINE'+i,g:'op',m:CE,what:`Chooses who hears you on intercom ${i}.`,pos:[['PROD','The producer line'],['OFF','Microphone off'],['ENG','The engineer line']],p:8})),
{id:'trackerlevel',n:'TRACKER control',label:'TRACKER',g:'op',m:CE,what:'Volume of an intercom connected to the TRACKER connector.',p:8},
/* connector panel */
{id:'intercom1',n:'INTERCOM 1 connector',g:'conn',what:'Takes a headset for talking to the crew.',spec:[['Connector','XLR 5-pin, female']],use:'It still works on the engineer line with the camera off, as long as the power LED is red. Match your headset on the HEADSET MIC page.',p:[9,43,59],go:'19|0'},
{id:'intercom2',n:'INTERCOM 2 connector',g:'conn',what:'Takes a second headset, with its own settings.',spec:[['Connector','XLR 5-pin, female']],use:'Match your headset on the HEADSET MIC page.',p:[9,43,59],go:'19|4'},
{id:'earphone',n:'EARPHONE jack',label:'EARPHONE',g:'conn',what:'Takes an earphone or headset so you can hear the intercom. Set the volume with LEVEL on the EARPHONE page.',spec:[['Connector','Stereo mini jack']],p:[9,44,59],go:'23|7'},
{id:'usb',n:'USB connector',g:'conn',what:'Takes a USB drive for saving and loading camera settings.',spec:[['Type','USB 2.0 Type A'],['Format','FAT16 or FAT32']],warn:'USB drives that Sony does not recommend may not be recognised.',p:[9,58,59],go:'F01|1'},
{id:'tracker',n:'TRACKER connector',label:'TRACKER',g:'conn',what:'Links signals such as intercom and tally to outside equipment.',spec:[['Connector','10-pin']],p:[9,44,59],go:'22|0'},
{id:'crane',n:'CRANE connector',label:'CRANE',g:'conn',what:'Links viewfinder signals and external data to outside equipment.',spec:[['Connector','12-pin']],p:[9,59]},
{id:'retctrl',n:'RET CTRL connector',label:'RET CTRL',g:'conn',what:'Takes a CAC-6 return video selector.',spec:[['Connector','6-pin']],use:'You can choose what each pin does on the EXT SWITCH page.',p:[9,41,59],go:'17|0'},
{id:'dcin',n:'DC IN connector',label:'DC IN 10.5-17V',g:'conn',what:'Powers the camera from an AC-DN10 adaptor when no control unit is connected.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC']],use:'Set CAMERA POWER to EXT.',p:[9,59]},
{id:'dcout4',n:'DC OUT connector, 4-pin',label:'DC OUT',g:'conn',what:'Powers a small accessory, such as a wireless receiver.',spec:[['Connector','4-pin'],['Output','10.5 to 17 V, up to 0.5 A']],p:[9,59]},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'Takes an RCP remote panel or an MSU master setup unit directly.',spec:[['Connector','8-pin']],warn:'Do not connect a remote panel here while the camera is connected to a control unit.',p:[9,59]},
{id:'prompter',n:'PROMPTER connector',label:'PROMPTER',g:'conn',what:'Sends out the prompter 1 picture.',spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],warn:'Works only with a camera control unit connected.',p:[9,59]},
{id:'testout',n:'TEST OUT connector',label:'TEST OUT',g:'conn',what:'Analog output: VBS video, a picture close to the viewfinder signal, HD sync or SD sync.',spec:[['Connector','BNC']],use:'Choose the signal on the TEST OUT page.',p:[9,21,52],go:'M10|0'},
{id:'sdimoni',n:'SDI MONI connector',label:'SDI MONI',g:'conn',what:'HD-SDI or SD-SDI output for a monitor.',spec:[['Connector','BNC']],use:'From the factory it shows the viewfinder picture. Choose the camera picture or return video on the SDI OUT page.',p:[9,21,52],go:'M11|2'},
{id:'ch1',n:'AUDIO IN CH1 connector',label:'AUDIO IN CH1',g:'conn',what:'Sound input for channel 1.',spec:[['Connector','XLR 3-pin, female']],p:[9,59]},
{id:'ch1sel',n:'CH1 audio input switch',label:'LINE / OFF / MIC',g:'conn',what:'Tells the camera what is feeding channel 1.',pos:[['LINE','Line level, 0 dBu'],['OFF','Drawn as the middle position. The manual text does not explain it'],['MIC','A microphone on AUDIO IN CH1']],p:9},
{id:'ch2',n:'AUDIO IN CH2 connector',label:'AUDIO IN CH2',g:'conn',what:'Sound input for channel 2.',spec:[['Connector','XLR 3-pin, female']],p:[9,59]},
{id:'ch2sel',n:'CH2 audio input switch',label:'LINE / AES/EBU / MIC',g:'conn',what:'Tells the camera what is feeding channel 2.',pos:[['LINE','Line level, 0 dBu'],['AES/EBU','Digital audio, in sync with the camera output'],['MIC','A microphone on AUDIO IN CH2']],p:9},
{id:'chpower',n:'Microphone power switches',label:'+48V / OFF',g:'conn',what:'Send 48 V power to a microphone on AUDIO IN CH1 or CH2. Each channel has its own switch.',pos:[['+48V','Power on'],['OFF','No power'],['Lowest position','No function, no power']],p:[9,10],k:'phantom'}
];
const U=30,PF=4.416*30,X=m=>(m-181)/U,Y=m=>(m-120)/U,Z=m=>m/U,A=Math.PI;
/* side and front drawing of page 60, in points of the enlarged picture */
const PX=q=>X((q-188)/4.644),PY=q=>Y((1306-q)/4.644),GZ=q=>Z((q-690)/6.77),GY=q=>Y((1905-q)/6.77);
let sx=PX,sy=PY,gz=GZ,gy=GY;
const taper=()=>0;
function build(k,ver){
 const T=k.T,add=k.put,P=k.part,sc=k.scene;
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m});
 const BODY=M('#1c1d20',.62),COV=M('#202124',.58),PAN=M('#17181b',.72),RUB=M('#121314',.9,0),BLK=M('#08090a',.6),SAT=M('#26282b',.46,.25),SIL=M('#a6a8a5',.36,.85),DSIL=M('#6d7070',.4,.8),LEV=M('#3b3e41',.4,.3),GOLD=M('#d6b257',.3,.9),HOLE=M('#020203',.95,0),WH=M('#e4e6e4',.6,0);
 /* rounded outline: [x,y,r] corners */
 const rs=(pts,r0=0)=>{const s=new T.Shape,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const SP=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/PF]); /* side drawing pixels, radius in pixels too */
 const slab=(pts,z0,z1,m,b=.04,r0=0)=>add(sc,k.ext(rs(SP(pts),r0),Z(z1)-Z(z0),m,b),0,0,Z(z0));
 const tube=(pts,r,m,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),pts.length*8,r,8,!!closed),m);
 const plane=(o,x,n)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x).normalize(),y=z.clone().cross(a),g=k.group(null,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.025,m,{seg:20}));add(g,k.box(r*1.1,r*.26,.006,HOLE),0,0,.026);add(g,k.box(r*.26,r*1.1,.006,HOLE),0,0,.026);return g};
 /* Domed side cover: outline from the side drawing, depth from the front view profile [[y mm, z mm]...] */
 const cover=(pts,prof,zb,m,cut=0,tp=0,sh=null)=>{const s=rs(SP(pts)).getPoints(10),ys=s.map(p=>p.y),y0=Math.min(...ys)+1e-4,y1=Math.max(...ys)-1e-4,NY=60,E=[0,.004,.012,.024,.045],pos=[],idx=[],sg=Math.sign(zb);
  const zy=y=>{const v=y*U+120;for(let i=1;i<prof.length;i++)if(v>=prof[i][0]){const[a,b]=[prof[i-1],prof[i]];let t=(v-b[0])/(a[0]-b[0]);return (b[1]+(a[1]-b[1])*Math.min(1,Math.max(0,t)))/U}return prof.at(-1)[1]/U};
  let W=0;for(let j=0;j<=NY;j++){const y=y0+(y1-y0)*j/NY,h=[];for(let i=0;i<s.length;i++){const a=s[i],b=s[(i+1)%s.length];if((a.y-y)*(b.y-y)<=0&&a.y!=b.y)h.push(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y))}
   const a=Math.min(...h),b=Math.max(...h),w=b-a,cols=[...E.map(e=>[a+Math.min(e*3,w/2),e]),...Array.from({length:13},(_,i)=>{const p=Math.min(.135,w/2);return[a+p+(w-2*p)*(i+1)/14,.045]}),...E.slice().reverse().map(e=>[b-Math.min(e*3,w/2),e])],f=Math.sin(Math.min(1,Math.min(cut==2?99:NY-j,cut==1?99:j)/4)*A/2);
   W=cols.length;for(const[x,e]of cols){const q=e==0?0:Math.sin(Math.min(1,e/.045)*A/2);pos.push(x,y,Z(zb)+((sh?sh(x*U+181,y*U+120)/U:zy(y))-Z(zb))*Math.min(q,Math.max(f,.0)))}}
  for(let j=0;j<NY;j++)for(let i=0;i<W-1;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;sg>0?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(pos.flatMap((_,i)=>i%3?[]:[pos[i],pos[i+1]]),2));g.setIndex(idx);g.computeVertexNormals();return add(sc,k.mesh(g,m))};
 const right=k.face(null,'right',0,0,0),lf=k.face(null,'left',0,0,0),top=k.face(null,'top',0,0,0),R=(x,y,z,o)=>add(right,o,-x,y,-z),L=(x,y,z,o)=>add(lf,o,x,y,z);
 /* round push button as drawn: outer ring, dark cap, small pin mark in the middle */
 const rb=(r=.177)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.03,SAT));g.add(k.cyl(r*.8,.012,HOLE));g.add(k.cyl(r*.62,.07,RUB,{top:r*.55}));add(g,k.cyl(r*.18,.03,SAT),0,0,.065);return g};


 /* ===== main body ===== */
 slab([[300,497,6],[358,442,8],[1785,440,40],[1815,462,20],[1886,690],[1888,725,20],[1860,768,20],[1676,866],[1676,1281],[1240,1281,20],[1085,1140],[1025,1080,30],[940,1058,20],[640,1058],[560,1100,20],[455,1258],[300,1258]],-45,45,BODY,.05);
 /* sloping shoulders with the button strip, then the raised cover: left silhouette of the front drawing */
 const PL=[[186.9,46.5],[183.9,50.2],[168.8,59.8],[160.3,62.5],[133.7,63],[105.6,63],[80.5,62.5],[71.6,60.3],[62.8,51.7]];
 cover([[318,466,20],[345,452,20],[1500,452,10],[1500,900],[1200,1010,30],[318,1010]],PL.map(([y,z])=>[y,z-1.2]),44,BODY,0,0);
 cover([[345,523,6],[755,523,40],[800,510,40],[870,468,30],[1413,467,14],[1427,480,14],[1490,690,40],[1491,715,30],[1475,755,40],[1440,790,20],[1170,960,60],[1100,995,60],[1025,1004,40],[337,1004],[358,940,60],[358,655,60],[342,610,60],[340,570]],PL,44,COV,0,0);
 /* upper rear block with the DC output and the CALL button */
 slab([[1400,444],[1785,444,40],[1812,462,20],[1884,690],[1886,722,20],[1858,766,20],[1676,864],[1650,820],[1180,970],[1400,800]],-49,53,BODY,.05);
 slab([[1676,873],[1620,873,40],[1420,965],[1222,1108,50],[1350,1245],[1400,1281,20],[1676,1281]],44,56,BODY,.12);
 slab([[1676,908],[1630,908,40],[1285,1102,50],[1390,1240,20],[1676,1245]],54,60.3,BODY,.08);

 /* ===== right side: cover with the widest line of the front drawing, narrower at the front edge ===== */
 const PR=[[187,-48],[181,-49],[179.8,-60.6],[173.9,-70.2],[167.2,-81.2],[159.5,-91.6],[150.7,-94.8],[133.7,-95.7],[121.9,-95.7],[114.5,-93.8],[105.6,-89.4],[75.3,-73.1],[62,-66]];
 const at=y=>{for(let i=1;i<PR.length;i++)if(y>=PR[i][0]){const[a,b]=[PR[i-1],PR[i]],t=(y-b[0])/(a[0]-b[0]);return b[1]+(a[1]-b[1])*Math.min(1,t)}return PR.at(-1)[1]},cl=t=>Math.min(1,Math.max(0,t)),sm=t=>t*t*(3-2*t);
 const surf=(x,y)=>at(y)+13*(1-sm(cl((x-42)/95)))*cl((175-y)/14)*cl((y-86)/16); /* mm in, mm out */
 const MP=a=>a.map(([x,y,r])=>[188+x*4.644,1306-y*4.644,r||0]);
 cover(MP([[42,186],[270,186,10],[290,166,20],[304,146,30],[315,122,40],[313,102,50],[284,79,60],[246,67,50],[209,62,40],[144,62,30],[100,68,20],[44,76,6]]),PR,-44,COV,0,0,surf);
 add(sc,k.ext(rs(SP([[1400,466],[1480,452],[1650,452],[1676,860],[1640,870]])),Z(8),BODY,.05),0,0,Z(-56));
 /* front edge with its slats: eight openings */
 {const pr=(y0,y1,q,m)=>{const n=q.length,v=[],ix=[];for(const y of[y0,y1])for(const[x,z]of q)v.push(X(x),Y(y),Z(z));
   const tri=(...t)=>{for(const p of t)ix.push(v[p*3],v[p*3+1],v[p*3+2])};for(let i=0;i<n;i++){const c=(i+1)%n;tri(i,c,n+i);tri(c,n+c,n+i)}for(let i=1;i<n-1;i++){tri(0,i+1,i);tri(n,n+i,n+i+1)}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(ix,3));g.computeVertexNormals();const w=m.clone();w.side=T.DoubleSide;add(sc,k.mesh(g,w))};
  pr(86,172,[[34,-57],[43,-72],[46,-72],[46,-46],[34,-46]],HOLE);
  const ys=[790,848,918,990,1061,1133,1204,1276,1330].map(q=>(1905-q)/6.77);for(const y of ys)pr(y-1.6,y+1.6,[[27,-60],[41,-74.5],[46,-74.5],[46,-46],[27,-46]],SAT);
  pr(164.5,174,[[27,-60],[41,-70],[46,-70],[46,-46],[27,-46]],BODY);pr(78,85.5,[[27,-60],[41,-78],[46,-78],[46,-46],[27,-46]],BODY);
  /* outer lip of the cover, front drawing x 130 to 190 */
  pr(84,150,[[40,-74.5],[40,-82.5],[46,-82.5],[46,-74.5]],COV);pr(150,163,[[40,-73],[40,-80],[46,-80],[46,-73]],COV)}
 /* recess on the upper slope */
 {const y=176,x=80,z=surf(x,y);const g=R(X(x),Y(y),Z(z)-.02,k.ext(rs([[-.13,-.2],[.17,-.2],[.13,.2],[-.17,.2]].map(([a,b])=>[a,b,.03])),.012,HOLE,0));g.rotation.x=-.95}
 /* camera number window */
 {const g=new T.Group,w=48/U,h=38/U;g.add(k.rbox(w,h,7/U,.05,SAT,.01));add(g,k.rbox(37/U,27/U,.012,.04,k.mat('#0d0e10',{roughness:.3}),0),-.1,0,7/U);add(g,k.frame(38/U,28/U,.02,.02,.05,BLK),-.1,0,7/U);const t=k.text('1',{h:.55,color:'#e9ecea'});add(g,t,-.1,-.03,7/U+.02);g.rotation.y=.12;P('camnumber',R(X(64),Y(111),Z(surf(64,111)+6),g),{zoom:8})}
 /* lower rear housing */
 const zl=-71.8;
 slab(MP([[320.4,95],[300,92,20],[250,62,30],[200,48,30],[190,40,10],[222,5.4,20],[320.4,5.4,10]]),zl,-44,BODY,.12);
 {const g=new T.Group,q=[[-.62,.56,.06],[.6,.5,.06],[.6,-.56,.06],[-.62,-.56,.06]];g.add(k.ext(rs(q.map(([x,y,r])=>[x*1.03,y*1.03,r])),.006,HOLE,0));add(g,k.ext(rs(q),.03,COV,.006),0,0,.004);add(g,k.rbox(.14,.62,.07,.03,SAT),-.6,-.02,.01);P('nettrunk',R(X(270),Y(26),Z(zl),g),{zoom:7})}
 for(const y of[66,45,24])R(X(309),Y(y),Z(zl)-.005,k.rbox(.42,.13,.006,.05,HOLE,0));
 P('ret1-side',R(X(64),Y(66),Z(-58),rb(.17)),{press:1,zoom:6});
 slab(MP([[24,86],[90,80,10],[110,64,10],[79,54],[24,54]]),-58,-44,BODY,.04);

 /* BPU connector at the upper rear corner */
 {const dir=[.38,-.925],LN=44,c=[X(325),Y(149)],zo=-92,hs=k.group(sc,c[0],c[1],0);hs.rotation.z=Math.atan2(dir[1],dir[0])+A/2;
  const Zd=Z(zo),Zi=Z(-48),dep=Zi-Zd;
  add(hs,k.cyl(18/U,dep*.86,SAT,{seg:60}),0,0,Zd+dep*.14);
  {const s=new T.Shape;s.absarc(0,0,18/U,0,A);s.lineTo(-18/U,-22/U);s.lineTo(18/U,-22/U);s.closePath();add(hs,k.ext(s,dep*.8,SAT,.05),0,0,Zd+dep*.08)}
  add(hs,k.ring(14.5/U,13.6/U,.02,HOLE),0,0,Zd+dep*.08-.012);
  {const s=rs([[-18,-21],[-16,-LN,2],[16,-LN,2],[18,-21]].map(([x,y])=>[x/U,y/U]));add(hs,k.ext(s,dep*.74,BODY,.05),0,0,Zd+dep*.12)}
  const g=plane([c[0]+dir[0]*LN/U,c[1]+dir[1]*LN/U,(Zd+Zi)/2-.12],[0,0,-1],[dir[0],dir[1],0]),q=new T.Group;
  {add(q,k.ring(.4,.33,.62,SIL),0,0,0);add(q,k.ring(.43,.4,.06,DSIL),0,0,.12);add(q,k.cyl(.33,.1,HOLE),0,0,.0);add(q,k.cyl(.27,.3,BLK),0,0,.04);for(const[x,y,r,m]of[[-.09,.09,.04,WH],[.09,.09,.04,WH],[-.13,-.06,.028,GOLD],[.13,-.06,.028,GOLD]])add(q,k.cyl(r,.33,m),x,y,.04)}
  P('bpu',add(g,q),{zoom:9,n:[.65,-.15,-.75]})}

 /* ===== front plate ===== */
 const XF=24.1,fr=k.face(null,'front',X(XF),0,0),F=(q,r,z,o)=>add(fr,o,GZ(q),GY(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[gz(x),gy(y),(r||0)/200])),d,m,b),DF=x=>(XF-x)/U; /* DF: how far in front of the plate */
 add(fr,FS([[367,640],[1005,640,6],[1018,655],[1030,662],[1030,860,30],[1108,980,30],[1108,1380,30],[1035,1483,10],[365,1483],[280,1385,30],[280,985,30],[365,875,30]],.42,BODY,.03),0,0,-.42);
 add(fr,k.box(622/6.77/U,.012,.006,HOLE),GZ(692),GY(740),0);
 for(const x of[375,1007])add(fr,k.box(.01,(1480-862)/6.77/U,.006,HOLE),GZ(x),GY(1171),0);
 for(const x of[432,948]){F(x,681,-.0,k.rbox(59/6.77/U,59/6.77/U,.012,.05,SAT,0));F(x,681,.012,scr(20/6.77/U,DSIL))}
 /* lens mount: locking ring with three levers, four screw lugs, open PL throat */
 {const g=new T.Group,r=q=>q/6.77/U,x0=DF(22),d=DF(11.8)-x0;
  add(g,k.cyl(r(303),x0+.02,SAT,{seg:90}),0,0,0);
  for(const[x,y]of[[-237,237],[238,237],[-237,-237],[238,-237]]){add(g,k.cyl(r(45),x0+.06,SAT),r(x),r(y),0);add(g,scr(r(31),SIL),r(x),r(y),x0+.06);const w=k.box(r(80),r(70),x0+.03,SAT);w.rotation.z=Math.atan2(y,x);add(g,w,r(x*.9),r(y*.9),(x0+.03)/2)}
  const cp=(R,n)=>[...Array(n)].map((_,i)=>new T.Vector2(R*Math.cos(i*2*A/n),R*Math.sin(i*2*A/n))),R3=new T.Shape(cp(r(292),96));R3.holes.push(new T.Path(cp(r(246),96).reverse()));
  const lv=new T.Group;lv.add(k.ext(R3,d,LEV,.012));for(const a of[124,16,197]){const m=k.rbox(r(95),r(50),d,.02,LEV,.012),t=a*A/180;m.position.set(Math.cos(t)*r(330),Math.sin(t)*r(330),0);m.rotation.z=t;lv.add(m)}
  P('lenslever',add(g,lv,0,0,x0+.02),{zoom:10});
  add(g,k.ring(r(246),r(190),d*.8,SIL),0,0,x0);add(g,k.ring(r(190),r(182),d*.4,DSIL),0,0,x0);
  for(const a of[45,135,225,315]){const s=new T.Shape,t=a*A/180;s.absarc(0,0,r(236),t-.42,t+.42);s.absarc(0,0,r(214),t+.42,t-.42,true);add(g,k.ext(s,.05,DSIL,.006),0,0,x0+d*.8)}
  for(const[x,y]of[[0,263],[-264,0],[264,0],[0,-263]])add(g,k.cyl(r(13),.012,SIL),r(x),r(y),x0+.02+d);
  add(g,k.cyl(r(182),.02,BLK),0,0,x0-.02+.03);add(g,k.ring(r(182),r(120),.03,BLK),0,0,x0+.01);add(g,k.box(24.6/U,13.8/U,.012,k.mat('#1d2b5e',{roughness:.06,metalness:.7})),0,0,x0+.035);
  P('mount',add(fr,g,GZ(690),GY(1190),0),{zoom:11})}
 {const g=new T.Group;for(const s of[-1,1]){add(g,k.rbox(.24,.47,.24,.03,SAT,.01),s*.18,0,0);for(const i of[-1,1])add(g,k.box(.014,.45,.012,HOLE),s*.18+i*.06,0,.24)}add(g,k.box(.12,.45,.1,BLK),0,0,0);add(g,k.cyl(.065,.02,SIL),0,.0,.1);P('lensclamp',F(433,810,0,g),{zoom:7})}

 /* ===== front foot ===== */
 slab([[265,1016],[188,1094],[188,1258],[455,1258],[560,1100],[600,1058],[300,1016]],-40.2,40.3,BODY,.03);
 {const g=new T.Group;g.add(FS([[340,1483],[215,1590,20],[222,1625,10],[300,1785,40],[370,1835,10],[1040,1835,40],[1088,1800,20],[1108,1690,40],[1085,1645,30],[963,1625],[963,1483]],Z(44),BODY,.05));add(fr,g,0,0,DF(12)-Z(44))}
 slab([[262,1110,10],[330,1080],[560,1090],[455,1258],[262,1258]],-62,56,BODY,.06);
 {const f=k.face(null,'front',X(0),0,0),q=(x,y,o,z=0)=>add(f,o,GZ(x),GY(y),z);
  q(691,1599,k.box(455/6.77/U,.01,.006,HOLE));
  for(const[x]of[[487],[894]]){q(x,1768,k.ring(52/6.77/U,49/6.77/U,.012,HOLE));q(x,1768,k.cyl(49/6.77/U,.008,SAT));q(x+(x<690?22:-22),1682,k.rbox(34/6.77/U,38/6.77/U,.006,.07,HOLE,0))}
  {const g=new T.Group;g.add(k.ring(43/6.77/U,37/6.77/U,.03,SAT));g.add(k.cyl(37/6.77/U,.02,BLK));g.add(k.cyl(25/6.77/U,.07,RUB));add(g,k.cyl(13/6.77/U,.02,SAT),0,0,.07);P('ret2-front',q(630,1766,g),{press:1,zoom:6})}}
 /* rod lock levers, one on each side. Side drawing: middle 239,1157, lever tip 225,1238 */
 for(const s of[1,-1]){const g=new T.Group,r=28/4.644/U,L2=new T.Shape;g.add(k.cyl(r,.36,SAT));add(g,k.cyl(r*.7,.02,DSIL),0,0,.36);for(const a of[0,1]){const b=k.box(r*1.3,.03,.012,HOLE);b.rotation.z=a*A/2;add(g,b,0,0,.385)}
  const p=[[-6,18],[27,4],[29,22],[-1,75],[-12,78],[-21,72],[1,30],[-4,24]].map(([x,y])=>[(s*x)/4.644/U,-y/4.644/U]);add(g,k.ext(rs(p),.3,SAT,.02),0,0,.03);
  P('rodclamp',add(s>0?lf:right,g,s>0?PX(239):-PX(239),PY(1157),Z(40.3)),{zoom:7})}
 {const g=plane([X(33),GY(1518),GZ(287)],[0,.68,.74],[-.5,.64,-.58]),q=new T.Group;add(q,k.rbox(.95,.62,.05,.2,SAT,.01),0,0,-.02);add(q,hir(.24,'12'),0,0,.03);P('lensconn',add(g,q,0,0,.0),{zoom:6,az:-.5})}
 /* MENU SEL knob in its housing, and the two switches below it */
 {const y=(1306-1070)/4.644,z=51.3,h=k.face(null,'front',X((525-188)/4.644),0,0),b=(x0,x1,r,m)=>add(h,k.cyl(r/U,(x1-x0)/4.644/U,m,{seg:48}),Z(z),Y(y),(525-x1)/4.644/U);
  b(342,465,10.4,BODY);b(463,520,5.4,BODY);const g=new T.Group;g.add(k.knob(8.6/U,(342-285)/4.644/U,{mark:0,n:40,m:RUB}));add(g,k.ring(4.8/U,4.4/U,.01,HOLE),0,0,(342-285)/4.644/U+.008);P('menusel',add(h,g,Z(z),Y(y),(525-342)/4.644/U),{zoom:6,turn:1})}
 {const f=add(lf,k.group(null),0,0,Z(55.5));add(f,k.ext(rs([[327,1160,20],[345,1144,20],[440,1144,14],[459,1158,14],[459,1185,14],[434,1220,14],[345,1220,20],[327,1204,20]].map(([x,y,r])=>[PX(x),PY(y),r/139])),.03,PAN,.01),0,0,0);
  for(const[id,x]of[['status',351],['display',420]]){const g=new T.Group;g.add(k.rbox(.115,.24,.01,.055,HOLE,0));const l=k.cyl(.035,.17,LEV,{top:.045});add(g,l,0,.07,0);g.userData.lever=l;P(id,add(f,g,PX(x),PY(1184),.035),{zoom:5.5})}}
 /* wedge plate under the front */
 P('tripod',(()=>{const g=new T.Group;for(const s of[-1,1])add(g,k.ext(rs(SP([[216,1258],[435,1258],[435,1277],[430,1297,4],[410,1306],[225,1306,6],[216,1297,6]])),5.2/U,SAT,.015),0,0,s*Z(29.9)-2.6/U);add(g,k.ext(rs(SP([[216,1258],[435,1258],[435,1272],[216,1272]])),Z(62),SAT,.02),0,0,Z(-31));
  for(const s of[-1,1]){const sh=new T.Shape;sh.moveTo(0,0);sh.lineTo(s*6/U,6.4/U);sh.lineTo(s*-8/U,6.4/U);sh.lineTo(s*-12/U,0);sh.closePath();const m=k.ext(sh,(420-225)/4.644/U,DSIL,.01);m.rotation.y=-A/2;add(g,m,PX(420),Y(.3),s*Z(16.5))}return add(sc,g)})(),{zoom:9,n:[-1,-.35,.5]});

 /* ===== seat of the handle ===== */
 slab([[267,350],[490,348],[520,355,30],[560,380,30],[632,442],[355,442],[305,497],[267,405]],-31,31,BODY,.09);
 add(fr,FS([[518,514],[862,514],[917,720],[465,720]],.2,BODY,.02),0,0,-.12);
 for(const x of[554,826]){F(x,555,.08,k.cyl(28/6.77/U,DF(17)-.08,SAT));F(x,555,DF(17),scr(20/6.77/U,DSIL))}
 slab([[560,430],[620,427],[780,427,30],[820,420,40],[855,398,30],[882,372],[1148,372],[1160,387,10],[1235,387],[1265,442],[560,442]],-17,17,BODY,.05);
 /* boss of the viewfinder connector */
 {const b=k.face(null,'right',0,0,0);add(b,k.cyl(.34,.42,BODY),-X(60),Y(195.7),Z(48)-.46);slab(MP([[40,184],[46,196,10],[74,196,20],[84,184]]),-46,-30,BODY,.04)}
 sx=q=>X((q-61)/4.416-2.4);sy=q=>Y((1253-q)/4.416);gz=q=>Z((q-671)/6.64);gy=q=>Y(105-(q-1173)/6.7); /* the handle has the same parts and sizes as on the HDC-4300, whose drawing is larger */
 /* ===== handle and viewfinder bracket ===== */
 /* clamp body with the two rod holes */
 {const g=new T.Group;g.add(FS([[447,470,20],[455,440,16],[560,392,20],[600,350,20],[745,350,20],[785,392,20],[890,440,16],[897,470,20],[860,519,10],[484,519,10]],26/4.416/U,BODY,.03));for(const x of[499,846]){add(g,k.cyl(7.8/U,.23,BODY,{seg:40}),gz(x),gy(466),0);add(g,k.ring(5.4/U,4.9/U,.012,HOLE),gz(x),gy(466),.23);add(g,k.cyl(4.9/U,.24,SAT),gz(x),gy(466),0);add(g,k.cyl(2/U,.006,HOLE),gz(x),gy(466),.242)}g.rotation.y=-A/2;add(sc,g,sx(138),0,0)}
 for(const s of[-1,1]){const zz=s*Z(26.2);slab([[137,283,3],[237,283,3],[237,355,3],[137,355,3]],s*26.2-8,s*26.2+8,BODY,.03);const f=k.face(null,'rear',sx(237),0,0),y=sy(315);add(f,k.cyl(7.4/U,.2,SAT),-zz,y,0);add(f,k.ring(4.6/U,3.4/U,(438-237)/4.416/U,DSIL),-zz,y,0);add(f,k.cyl(3.4/U,(425-237)/4.416/U,BLK),-zz,y,0);add(f,k.ring(5.7/U,3.4/U,10/4.416/U,SAT),-zz,y,(428-237)/4.416/U)}
 {const g=new T.Group;g.add(k.cyl(7.5/U,.12,SAT));add(g,k.cyl(3/U,.28,DSIL),0,0,0);const s=[[-9,-1.7],[7,-1.7],[10,-3.6],[23,-3.6],[25,-1.6],[25,3.6],[23,5.5],[13,5.5],[9,3.6],[-9,3.6]];const m=k.ext(rs(s.map(([x,y])=>[x/U,y/U,.05])),4.6/U,SAT,.02);m.rotation.z=-A/2;add(g,m,0,0,.18);
  const t=new T.Group;add(t,g,X(29),-Z(24),sy(283));const b=new T.Group;b.add(k.cyl(4.4/U,.1,SAT));b.add(k.knob(9.3/U,11/U,{mark:0,n:30,m:RUB}));add(t,b,X(29),0,0);b.position.set(X(29),Z(34),Y(212));b.rotation.x=-A/2;P('vflever',add(top,t,0,0,0),{zoom:9,at:[X(29),-Z(37),sy(283)+.34],n:[-.4,-1,.8]})}
 const H=[[70,93],[82,80],[310,80,12],[345,69,12],[755,69,40],[820,100,40],[975,330,8],[980,362],[899,362],[899,306],[797,306],[782,214,30],[768,180,30],[722,169,20],[290,169],[257,196,20],[257,290],[150,290],[150,195,40],[130,146,24],[75,128,8],[70,120]];
 add(sc,k.ext(rs(SP(H)),Z(28),SAT,.1),0,0,Z(-14));
 slab([[285,102,6],[500,98],[715,95,6],[724,178,6],[610,190],[505,195,60],[400,193],[286,187,6]],-16,16,RUB,.09);
 for(let i=0;i<19;i++)for(const s of[-1,1])add(sc,k.box(.04,.22,.03,SAT),sx(305+i*21.9),sy(157),s*Z(16.1));
 for(let i=0;i<18;i++)add(sc,k.box(.04,.04,Z(25),SAT),sx(316+i*21.9),sy(188+Math.sin(i/17*A)*6),0);
 {const g=new T.Group;g.add(k.knob(11.3/U,8.2/U,{mark:0,n:44,m:RUB}));for(const h of[2,4.1,6.2])add(g,k.ring(11.45/U,11/U,.012,HOLE),0,0,h/U);add(g,k.cyl(9.6/U,11.2/U,SAT),0,0,0);add(top,g,sx(843),0,sy(355))}
 const hY=sy(80),tT=(s,x,z,h)=>{const t=add(top,k.text(s,{h}),x,z,hY+.012);t.rotation.z=A/2;return t};
 P('incom1',add(top,rb(.17),sx(282),0,hY),{press:1,zoom:6});P('ret1-handle',add(top,rb(.17),sx(212),0,hY),{press:1,zoom:6});tT('INCOM',sx(250),0,.07);tT('RET 1',sx(180),0,.07);
 {const g=new T.Group;g.add(k.rbox(.55,.62,.02,.05,DSIL));g.add(k.ring(.13,.09,.035,SIL));add(g,k.cyl(.09,.012,HOLE),0,0,.02);P('shoe',add(top,g,sx(122),0,hY),{zoom:6})}
 {const g=plane([sx(852),sy(147.5),0],[0,0,-1],[.83,.56,0]),q=new T.Group;add(q,k.rbox(.56,.17,.05,.04,k.mat('#d9dcda',{roughness:.25})),0,.16,.0);{const s=new T.Shape;s.absarc(0,0,.27,A,2*A);s.closePath();add(q,k.ext(s,.03,BLK,.01),0,.04,0)}const l=k.cyl(.035,.11,WH);add(q,k.ring(.08,.05,.02,DSIL),0,-.06,.03);add(q,l,0,-.06,.02);q.userData.lever=l;P('tally',add(g,q,0,0,.0),{zoom:6});add(g,scr(.07),0,-1.45,.0)}
 {const g=new T.Group;g.add(k.cyl(.3,.05,BLK));add(g,k.ring(.27,.215,.2,SAT),0,0,.02);add(g,k.ring(.215,.19,.17,DSIL),0,0,.02);add(g,k.cyl(.19,.05,HOLE),0,0,.02);for(let i=0;i<20;i++){const o=i<13,a=(o?i/13:(i-13)/7)*2*A,r=o?.14:.07;add(g,k.cyl(.012,.03,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,.06)}P('vfconn',R(X(60),Y(195.7),Z(-48),g),{zoom:6,el:-.1})}
 {const g=new T.Group;g.add(k.knob(18/U,78/4.416/U,{mark:0,n:60,m:SAT}));add(g,k.cyl(15.5/U,.03,BLK),0,0,78/4.416/U);const z1=78/4.416/U+.03;for(const s of[-1,1]){const p=k.rbox(.45,.76,.16,.02,SIL,.01);add(g,p,s*.235,s*.03,z1);add(g,k.ring(.12,.07,.03,DSIL),s*.225,.0,z1+.16);add(g,k.cyl(.07,.035,HOLE),s*.225,0,z1+.16);add(g,k.cyl(.04,.01,HOLE),s*.225,-.24,z1+.16)}P('vfring',add(k.face(null,'front',sx(105),sy(288),0),g),{zoom:8})}
 add(k.face(null,'front',sx(150),sy(288),0),k.cyl(.36,.34,SAT));
 sx=PX;sy=PY;gz=GZ;gy=GY;
 /* ===== operator's side ===== */
 for(const[id,q]of[['filterlocal',421],['filt1',488],['filt2',549],['assign',628]]){const g=new T.Group,c=k.cyl(23/4.644/U,.03,SAT);g.add(c);g.add(k.cyl(.14,.08,RUB,{top:.12}));add(g,k.cyl(.06,.02,SAT),0,0,.08);const h=plane([PX(q),Y(174.6),Z(55.2)],[1,0,0],[0,.54,.84]);P(id,add(h,g,0,0,0),{press:1,zoom:6})}
 {const h=plane([PX(0),Y(174.6),Z(54.9)],[1,0,0],[0,.54,.84]),e=q=>PX(q)-PX(0);add(h,k.rbox(e(575)-e(460),.36,.012,.17,BLK,0),e(518.5),0,0);add(h,k.box(e(470)-e(440),.08,.012,BLK),e(455),0,0);for(const s of[-1,1])add(h,k.rbox(.07,.2,.03,.02,SAT),e(628+s*29),0,0)}
 {const g=new T.Group;g.add(k.frame(.7,.88,.03,.05,.12,SAT));add(g,k.rbox(.6,.78,.008,.08,HOLE,0),0,0,0);add(g,k.rbox(.52,.15,.05,.03,SAT),0,.28,0);add(g,k.rbox(.52,.24,.03,.02,SAT),0,.04,0);const n=k.rbox(.13,.13,.12,.05,WH,.01);add(g,k.rbox(.3,.16,.01,.08,BLK,0),0,-.2,.0);const nh=k.group(g,-.07,-.2,0);nh.add(n);g.userData.nub=n;g.userData.h=.02;P('campower',L(PX(1487),PY(1163),Z(60.3)+.02,g),{zoom:7})}
 {const g=new T.Group;g.add(k.ring(39/4.644/U,25/4.644/U,.03,SAT));g.add(k.cyl(25/4.644/U,.02,HOLE));g.add(k.cyl(.15,.07,RUB,{top:.13}));P('call',L(PX(1529),PY(814),Z(53)+.01,g),{press:1,zoom:6})}
 {const c=[1610,643],q=(a,f=1)=>a.map(([x,y,r])=>[(PX(x)-PX(c[0]))*f,(PY(y)-PY(c[1]))*f,r/139]);const g=new T.Group;
  add(sc,k.ext(rs(SP([[1485,526,16],[1695,526,16],[1745,700,20],[1655,761,14],[1560,761,20]])),.04,SAT,.012),0,0,Z(53));for(const[x,y]of[[1505,546],[1680,546],[1700,725],[1573,742]])L(PX(x),PY(y),Z(53)+.04,scr(.055));
  g.add(k.ext(rs(q([[1519,593,10],[1690,593,10],[1715,693,10],[1545,693,10]])),.02,DSIL,.006));add(g,k.ext(rs(q([[1545,609,4],[1672,609,8],[1690,655,6],[1678,677,6],[1565,677,6]])),.006,HOLE,0),0,0,.022);P('dcout2',L(PX(c[0]),PY(c[1]),Z(53)+.04,g),{zoom:6})}

 /* ===== top ===== places worked out from the drawing on page 5 */
 for(const[x,z]of[[333,-44],[337,14],[318,-37],[321,6],[283,2],[280,-40]])add(top,scr(.13,SAT),X(x),Z(z),PY(440));
 for(const[x,z]of[[314,-47],[319,13]])add(top,k.cyl(.14,.008,HOLE),X(x),Z(z),PY(440));
 add(top,k.box(.012,Z(92),.01,HOLE),X(328),0,PY(440));
 for(const x of[154,260]){const g=add(top,k.rbox(Z(30),.17,.012,.08,SAT,0),X(x),Z(-46),PY(442)+.02);for(const s of[-1,1])add(g,k.cyl(.05,.004,HOLE),s*.36,0,.012)}

 /* ===== rear ===== */
 const CH=[[1700,440],[1785,440,40],[1816,462,20],[1888,692],[1888,725,20],[1860,770,20],[1700,858]];
 slab(CH,43,53,BODY,.05);slab(CH,-50,-42,BODY,.05);
 slab([[1700,446],[1788,446],[1806,458],[1878,690],[1856,764],[1700,846]],-42.5,43.5,BODY,0);
 for(const s of[1,-1])for(const[x,y]of[[1772,512],[1803,592],[1828,668]]){const q=k.rbox(.2,.42,.012,.05,HOLE,0),g=s>0?L(PX(x),PY(y),Z(53)+.045,q):R(PX(x),PY(y),Z(-50)-.045,q);g.rotation.z=.29*s}
 /* operation panel */
 const pa=[sx(1812),sy(458)],pb=[sx(1882),sy(686)],op=plane([(pa[0]+pb[0])/2-.07,(pa[1]+pb[1])/2,0],[0,0,-1],[pa[1]-pb[1],pb[0]-pa[0],0]),CE=ver.op=='ce',cx=CE?940:288,cy=CE?461:511;
 const px=q=>(q-cx)*.01028,py=q=>(cy-q)*.0088,O=(id,q,r,o,x={})=>P(id,add(op,o,px(q),py(r),.05),{zoom:6,...x}),W=(s,q,r,h=.06,o={})=>add(op,k.text(s,{h,...o}),px(q),py(r),.056);
 const ln=(g,z,a,b,w=.012)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=new T.Mesh(new T.PlaneGeometry(Math.hypot(dx,dy)+w,w),new T.MeshBasicMaterial({color:'#dfe3e1'}));m.userData.ink=1;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,z);m.rotation.z=Math.atan2(dy,dx);g.add(m)},BX=(...p)=>p.forEach((a,i)=>i&&ln(op,.055,[px(p[i-1][0]),py(p[i-1][1])],[px(a[0]),py(a[1])]));
 add(op,k.rbox(2.85,1.72,.05,.04,PAN,.01),0,0,0);
 const kn=()=>{const g=new T.Group;g.add(k.cyl(.155,.04,SAT));g.add(k.knob(.13,.12,{mark:0,n:20,m:RUB}));add(g,k.cyl(.13,.17,RUB,{top:.095}),0,0,.11);add(g,k.cyl(.016,.01,WH),0,.075,.275);return g},rt=()=>{const g=new T.Group;g.add(k.cyl(.155,.04,SAT));g.add(k.knob(.14,.16,{mark:1,n:20,m:RUB}));add(g,k.cyl(.12,.06,RUB,{top:.1}),0,0,.15);return g};
 const tog=()=>{const g=new T.Group;g.add(k.cyl(.095,.05,SAT,{seg:6}));g.add(k.cyl(.065,.09,LEV));const l=k.cyl(.032,.28,BLK,{top:.055});g.add(l);g.userData.lever=l;return g};
 {const y=CE?407:455,b=CE?[858,905,958,1006,1040]:[206,253,305,353,387];
  [1,2].forEach((n,i)=>{O('opret'+n,b[i*2],y,rb(.165),{press:1});O('opsel'+n,b[i*2+1],y,rt(),{turn:1});W('RET'+n,b[i*2]+8,y-25,.055);const K=b[i*2+1];for(const[t,dx,dy]of[['1',-23,-15],['2',-9,-26],['3',8,-26],['4',21,-15]]){W(t,K+dx,y+dy,.05);ln(op,.055,[px(K+dx*.68),py(y+dy*.68)],[px(K+dx*.8),py(y+dy*.8)])}});
  O('light',b[4],y+5,sl(.12,.22,1));W('LIGHT\nON',b[4]+6,y-13,.036);W('OFF',b[4]+13,y+22,.036)}
 if(CE){
  for(const[id,t,x]of[['eng','ENG',852],['prod','PROD',912],['pgm1','PGM1',974],['pgm2','PGM2',1034]]){O(id,x,466,kn(),{turn:1});W(t,x,443,.055)}
  for(const[id,t,x]of[['micline1','LINE1',842],['micline2','LINE2',962]]){O(id,x,515,tog());W('MIC\n'+t,x-13,494,.036);W('PROD',x+16,496,.036);W('OFF',x+17,511,.036);W('ENG',x+13,527,.036)}
  O('trackerlevel',1007,517,kn(),{turn:1});W('TRACKER',1018,495,.038);
  BX([820,437],[1062,437],[1062,533],[820,533],[820,437]);BX([862,533],[868,549],[1012,549],[1018,533]);BX([938,533],[938,549]);W('INTERCOM 1',896,541,.042);W('INTERCOM 2',983,541,.042)}
 else{for(const[n,e]of[[1,0],[2,123]]){O('pgm1-'+n,199+e,513,kn(),{turn:1});O('pgm2-'+n,260+e,513,kn(),{turn:1});W('PGM1',199+e,491,.055);W('PGM2',260+e,491,.055);
   O('levelmic'+n,187+e,562,tog());O('incomlevel'+n,230+e,562,kn(),{turn:1});O('line'+n,268+e,560,sl(.12,.22,-1));
   W('MIC',178+e,545,.045);W('ON',204+e,547,.034);W('OFF',204+e,577,.034);W('INCOM',242+e,542,.036);W('PROD',267+e,539,.034);W('ENG',257+e,577,.034)}
  BX([165,484],[283,484],[283,583],[165,583],[165,484]);BX([288,484],[411,484],[411,583],[288,583],[288,484]);BX([204,583],[208,599],[283,599],[283,583]);BX([288,583],[288,599],[366,599],[370,583]);W('INTERCOM 1',244,591,.042);W('INTERCOM 2',330,591,.042)}
 {const h=-.79;add(op,tube([[-.85,h,.02],[-.85,h,.16],[-.82,h,.2],[-.76,h,.21],[0,h,.21],[.76,h,.21],[.82,h,.2],[.85,h,.16],[.85,h,.02]],.035,DSIL))}
 /* sloping face: intercom sockets and air vent */
 const qa=[sx(1866),sy(765)],qb=[sx(1678),sy(866)],ul=Math.hypot(qa[0]-qb[0],qa[1]-qb[1]),un=plane([(qa[0]+qb[0])/2,(qa[1]+qb[1])/2,0],[0,0,-1],[qa[1]-qb[1],-(qa[0]-qb[0]),0]),ex=q=>(q-748.6)/6.94/U;
 add(un,k.rbox(Z(87),ul-.06,.03,.03,PAN,.005),0,0,-.01);
 P('intercom1',add(un,xlrF(.33,5),ex(632),-.12,.02),{zoom:6.5,el:-.05});P('intercom2',add(un,xlrF(.33,5),ex(818),-.12,.02),{zoom:6.5,el:-.05});for(const x of[504,993])for(let i=0;i<10;i++)add(un,k.rbox(x<600?.31:.68,.045,.006,.02,HOLE,0),ex(x),.5-i*.105,.02);
 /* connector panel */
 const cr=k.face(null,'rear',sx(1676),0,0),ay=q=>Y(82.9-(q-1358)/6.955),AK=(id,q,r,o,x={})=>P(id,add(cr,o,ex(q),ay(r),.03),{zoom:6,...x}),AV=(s,q,r,h=.05,o={})=>add(cr,k.text(s,{h,...o}),ex(q),ay(r),.036);
 add(cr,k.ext(rs([[ex(369),ay(1885),.3],[ex(1083),ay(1885),.1],[ex(1083),ay(1277),.04],[ex(434),ay(1277),.06],[ex(369),ay(1345),.12]]),.03,PAN,.008),0,0,-.005);
 AK('dcout4',538,1358,hir(.19,'4'));AV('DC OUT',538,1308);
 {const g=new T.Group;g.add(k.ring(.12,.06,.04,SAT));g.add(k.cyl(.06,.006,HOLE));AK('earphone',733,1348,g);AV('EARPHONE',738,1302)}
 AK('remote',945,1368,hir(.18,'8'));AV('REMOTE',962,1308);AK('tracker',548,1475,hir(.23,'10'));AV('TRACKER',518,1416);{const g=new T.Group;g.add(k.ring(.28,.2,.09,SIL));g.add(k.cyl(.2,.012,HOLE));AK('crane',735,1475,g)};AV('CRANE',740,1404);AK('retctrl',438,1565,hir(.18,'6'));AV('RET CTRL',442,1510,.045);
 {const g=new T.Group;g.add(k.rbox(.22,.5,.03,.04,SAT));g.add(k.frame(.15,.42,.05,.02,.02,SIL));add(g,k.box(.11,.38,.01,HOLE),0,0,.03);add(g,k.box(.04,.34,.04,WH),-.025,0,.015);AK('usb',438,1440,g);const m=M('#dfe3e1',.6),u=(w,h,x,y)=>add(cr,k.box(w,h,.004,m),ex(436)+x,ay(1376)+y,.032);u(.012,.17,0,0);u(.05,.012,.025,.03);u(.012,.05,.05,.05);u(.045,.012,-.022,-.02);u(.012,.05,-.045,.005);add(cr,k.cyl(.02,.004,m),ex(436),ay(1376)-.085,.032)}
 for(const[id,y]of[['prompter',1492],['testout',1630],['sdimoni',1755]])AK(id,962,y,bnc(.29));AV('PROMPTER',1036,1436,.04);AV('TEST\nOUT',1034,1568,.042);AV('SDI\nMONI',1038,1715,.042);
 {const g=new T.Group;g.add(k.ring(.35,.27,.1,SIL));g.add(k.cyl(.27,.012,HOLE));add(g,k.box(.09,.05,.05,HOLE),0,.24,.0);for(const[x,y]of[[-.4,-.03],[-.18,-.35],[.2,-.33],[.4,.02]])add(g,k.cyl(.028,.12,SIL),x*.33,y*.33,.01);AK('dcin',467,1730,g);AV('DC IN 10.5-17V',488,1638,.045)}
 for(const[i,x,sw,pw]of[[1,637,543,645],[2,807,737,838]]){AK('ch'+i,x,1730,xlrF(.335,3));
  const g=new T.Group;g.add(k.rbox(.28,.17,.02,.02,SAT));add(g,k.box(.24,.13,.008,HOLE),0,0,.018);const n=k.rbox(.11,.12,.07,.015,k.mat('#a9aca6',{roughness:.6}),.008);add(g,n,0,0,.02);AK('ch'+i+'sel',sw,1584,g);AK('chpower',pw,1586,sl(.1,.19,0,LEV));
  AV('LINE',sw-36,1556,.036);AV('• • •',sw,1556,.045);AV('MIC',sw+36,1556,.036);AV('+48V •',pw-36,1573,.032);AV('OFF •',pw-33,1587,.032);AV('•',pw-18,1602,.032);AV('CH'+i,x+60,1652,.042)}
 AV('OFF',592,1538,.042);ln(cr,.036,[ex(543),ay(1552)],[ex(543),ay(1538)],.01);ln(cr,.036,[ex(543),ay(1538)],[ex(572),ay(1538)],.01);add(cr,k.rbox(.3,.08,.004,.01,WH,0),ex(832),ay(1538),.031);AV('AES/EBU',832,1538,.042,{color:'#0c0d0e'}).position.z=.04;ln(cr,.036,[ex(737),ay(1552)],[ex(737),ay(1538)],.01);ln(cr,.036,[ex(737),ay(1538)],[ex(795),ay(1538)],.01);AV('AUDIO IN',722,1625,.042);

 {const g=k.face(null,'rear',PX(1676),0,0),z=-60,list=[['sdi1',71.6,'SDI 1'],['sdi2',52.4,'SDI 2'],['prompter2',34,'PROMPTER 2']];
  add(g,k.rbox(.62,2.0,.02,.08,BLK,0),-Z(z),Y(52),.0);for(const[id,y]of list)P(id,add(g,bnc(.27),-Z(z),Y(y),.02),{zoom:6})}
 /* rear foot */
 slab([[1279,1278],[1505,1278],[1505,1298,4],[1279,1298,4]],-36,36,SAT,.02);slab([[1540,1276],[1676,1276],[1680,1259],[1718,1266,8],[1724,1277,8],[1715,1286,6],[1540,1286]],-22,22,BODY,.03);

 /* shoulder pad */
 {const g=new T.Group,s=rs(SP([[520,1230,10],[587,1072,14],[650,1058],[940,1058],[1025,1080,30],[1095,1150],[1168,1212,10],[1168,1268,20],[1150,1281,10],[1050,1281,20],[950,1195,90],[797,1165,160],[660,1205,90],[575,1260,14],[535,1260,14]]));add(g,k.ext(s,Z(92),RUB,.13),0,0,Z(-46));P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]})}
 /* the mount cap, beside the camera as in the manual */
 {const g=new T.Group,r=q=>q/6.77/U,s=new T.Shape,N=4;for(let i=0;i<=360;i++){const a=i/180*A,m=((i+360-45)%90)-45,R0=Math.abs(m)<24?r(258):r(232);i?s.lineTo(Math.cos(a)*R0,Math.sin(a)*R0):s.moveTo(Math.cos(a)*R0,Math.sin(a)*R0)}
  g.add(k.ext(s,.09,SAT,.012));add(g,k.cyl(r(210),.12,SAT,{seg:64}),0,0,.03);add(g,k.cyl(r(168),.13,BLK,{seg:64}),0,0,.03);add(g,k.cyl(r(65),.3,SAT,{seg:40}),0,0,.03);P('cap',add(top,g,X(-62),Z(32),-3.9),{zoom:11})}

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
const MW={OPERATION:['For the camera operator: viewfinder, intercom and switch settings.',25],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job.',25],MAINTENANCE:['System settings and picture settings that rarely change.',25],FILE:['Saves and loads settings. There are files for the operator, scenes, the reference, lenses, the optical block, the matrix and box cursors.',[25,52]],DIAGNOSIS:['Shows the condition of the camera. You cannot change camera settings here.',[25,56]]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Move the DISPLAY switch from OFF to MENU. The page you used last appears.',24,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU SEL knob in while you move DISPLAY from OFF to MENU. "TOP" appears at the top right. Turn the knob to put the arrow on TOP, then push.',24,{go:'act:top'}),
 how('Go to another page','Put the arrow left of the page number and push. The arrow becomes a flashing "?". Turn to the page you want, then push again.',[25,26]),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',26),
 how('Undo a change','Push STATUS/CANCEL to CANCEL before you push the knob to save.',26),
 how('Return an item to standard','With the arrow on the item, hold the knob for 3 seconds. If 10 SEC CLEAR is on, holding for another 10 seconds also sets the reference file back to the factory value for that item.',26,{go:'F09|2'}),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, END saves and ESC restores the old name.',26),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way.',[27,28,29]),
 how('Attach a PL lens','Turn the lens fixing lever counterclockwise and take off the cap. Line up the notch on the lens with the pin at the top of the mount and insert the lens. Turn the lever clockwise while you support the lens. Then connect the lens cable.',[10,12],{warn:'Do not turn the lens itself. That can damage the hot shoe pins.'}),
 how('Attach a B4 lens','Take the cap off the back of the supplied lens mount adaptor and put the adaptor in the camera like a PL lens. Turn the adaptor\'s own lever counterclockwise and take off its front cap. Line up the lens pin with the notch, insert the lens and turn that lever clockwise.',[11,12],{k:'2/3 inch adaptor',warn:'In HD the camera uses only an HD-size area in the middle of the sensor.'}),
 how('Set the back focus','Open the iris fully and aim at a flange focal length chart about 3 metres away. Loosen the Ff ring screw. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',12,{k:'flange focal length'}),
 how('Choose a filter','Hold FILTER LOCAL. Press the left select button for the ND filter or the right one for the CC filter. Each press moves to the next filter.',[6,17]),
 how('Set black balance','Start ABB on the MSU or RCP and wait for "ABB: OK" in the viewfinder. Do this on first use, after long storage, after a big temperature change, or after changing gain values. Put the lens cap on if the camera is not fully dark.',17,{go:'act:abb'}),
 how('Set white balance','Choose the ND and CC filters. Fill the centre of the picture with something white in the same light as your subject. Set the iris and start AWB on the MSU or RCP. Wait for "AWB: OK".',[17,18],{go:'act:awb',warn:'White must cover more than 10% of the screen, inside a centred rectangle at least 70% as wide and high as the picture. Avoid bright spots.'}),
 how('Set the shutter','Change SHUTTER on the MSU or RCP. The viewfinder shows the setting for about three seconds. After 1/2000 comes ECS, for filming monitors without stripes.',18,{go:'P16|0'}),
 how('See what is sharp in 4K','Open the DYNAMIC FOCUS page and set DYNAMIC FOCUS to ON. The viewfinder marks the parts that reach 4K sharpness.',[20,21],{go:'05|0',warn:'Works only when shooting in 4K.'}),
 how('Store a focus mark','Turn on FOCUS POSITION METER, focus on the subject, then store the mark with MKR1 REG. You can give the mark a name and a colour.',[36,37],{go:'07|4'}),
 how('Send a picture to a monitor','For HD, set SDI-MONI OUT to MAIN (camera), RET (return) or VF (viewfinder). For SD, choose SD-SDI and pick the picture under DOWN CONVERTER SELECT. For analog, set TEST OUT to VBS.',[21,22],{go:'M11|2',warn:'The viewfinder picture comes out as 1080i, even when the camera format is 720P.'}),
 how('Send 1080P over SDI','The format must be 1080/59.94P or 1080/50P. For one cable, set SDI-1 OUT to 3G-SDI. For two cables, set SDI-1 OUT to MAIN/LINK-A and SDI-2 OUT/IN to MAIN/LINK-B.',22,{go:'M11|0'}),
 how('Attach the viewfinder','Slide it on from the side until the stopper pops down. Set it left or right, tighten the large ring, and connect the cable to the VF connector.',13),
 how('Slide the viewfinder','For left and right, loosen the big ring at the front, slide, and tighten it. For forward and back, loosen the lever on one side and the LOCK knob on the other, slide, and tighten both.',13),
 how('Take off the viewfinder','Loosen the left-right ring, pull the viewfinder stopper, and slide the viewfinder out.',13),
 how('Fit support rods','Slide two 15 mm rods into the front of the camera and turn both rod lock levers clockwise.',5,{k:'rods matte box follow focus'}),
 how('Tie the camera cable to the side','Put the belt bracket in hole A or B of the belt. Take the cover seal off the camera and fix the belt with the two supplied +B3x8 screws. Bundle the cable with the belt, lock the buckle and pull the end of the belt down.',[14,15]),
 how('Put the camera on a tripod','Screw a VCT-14 tripod attachment to the tripod. Slide the camera forward along its groove until it clicks, then move the camera back and forth to check. To take it off, hold the red button and pull the lever.',[15,16]),
 how('Save settings to USB','Plug a FAT16 or FAT32 drive into the USB connector and use WRITE on the matching FILE page. READ brings the settings back.',[52,58],{go:'F01|1'})]},
{n:'Viewfinder text',what:'What the status texts mean when DISPLAY is at DISPLAY or you push STATUS.',p:[23,24],items:[
 how('Z55','Zoom position, from 0 (wide) to 99 (telephoto).',23,{go:'act:display'}),how('EX','A lens extender is in use. X12 stands for a lens with a 1.2 times extender.',23),
 how('TALK','Your intercom microphone is on.',23),how('FC OFFSET','A remote panel has added a focus offset while follow focus is on.',23,{go:'08|0'}),how('5600K','5600K mode is on.',23),
 how('1A','The number is the ND filter, 1 to 3. The letter after it is the CC filter, A to C.',[17,18,23]),
 how('0dB and 1/125','Video gain, then the shutter or ECS setting. No shutter text means the shutter is off.',23),
 how('RET1','A return picture is showing. The number is its channel.',23),how('F5.6','Iris of the lens.',23),how('F255','Focus position, 0 to 255, where 255 is infinity. Only with a serial lens.',23),how('12.5V','Input voltage.',23),how('DOOR No1','An example of a name you gave to a mark on the focus position meter.',[23,37],{go:'07|7'}),
 how('ASSIGNABLE','On the status screen: what the assignable switch does.',23,{go:'act:status'}),
 how('! lines','Settings that differ from what you marked as normal on the "!" IND page.',[23,34],{go:'02|0'}),
 how('OPT','Light level on the fibre, in both directions, between the camera and the BPU and between the BPU and the control unit. Only correct with an HDCU2000 or HDCU2500.',[23,24],{go:'act:status'})]},
{n:'Error messages',what:'These appear only when the DISPLAY switch is at DISPLAY or MENU.',p:[57,58],items:[
 how('TEMP WARNING','The camera is too hot inside.',57),how('FAN STOP','The fan is not turning properly.',57),how('SET SYSTEM CLOCK','The clock has not been set. Use the DATE page.',[52,57],{go:'M13|0'}),how('OHB BLOCK NG!','There is a fault in the optical block.',57),
 how('NO USB FLASH DRIVE','You tried to use a USB drive, but none is connected.',58),how('USB FLASH DRIVE ERROR','Something went wrong while using the USB drive.',58),how('FORMAT ERROR!','The USB drive has not been formatted.',58),how('WRITE PROTECTED','The USB drive is write-protected.',58),how('FILE ERROR','The camera could not read the file properly.',58),how("OTHER MODEL'S FILE",'The file comes from a different, incompatible camera model.',58),how('FILE NOT FOUND','The file is not on the USB drive.',58),
 how('ABB: NG or AWB: NG','Automatic black or white balance failed. Try again. If it keeps failing, the camera needs an internal inspection.',[17,18]),
 how('MSU RPN BUSY','Someone tried RPN compensation in the camera menu while an outside device was doing it. Consult Sony service.',57),how('VF RPN BUSY','An outside device tried RPN compensation while it was running in the camera menu. Consult Sony service.',57)]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];
const url='https://archive.org/download/central-manuals-camcorder_sony_HDC4800_EN.pdf/HDC4800_EN.pdf';
const VER={sy:{},ce:{op:'ce'}},IN='4K and HD slow motion camera with a large sensor. With the BPU4800 it records up to 8 times normal speed in 4K and 16 times in HD.';
Guide({title:'Sony HDC-4800',maker:'Sony',intro:IN+' Click any part to see what it does.',example:'nd filter',
 manual:{name:'HDC4800 operating instructions (PDF)',url,date:'Sony, 2016, 4-599-592-13 (1). This copy is hosted by the Internet Archive'},
 models:[{id:'sy',n:'JN and SY models',over:{intro:IN+' Shown with the rear panel for NTSC areas, with separate volume controls for each intercom. Click any part to see what it does.'}},{id:'ce',n:'CE and CN models',over:{intro:IN+' Shown with the rear panel for PAL areas, with one set of volume controls for both intercoms. Click any part to see what it does.'}}],
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'handle',n:'Handle and viewfinder',zoom:8},{id:'op',n:'Rear operation panel',zoom:7},{id:'conn',n:'Rear connector panel',zoom:7},{id:'right',n:'Right side and base',zoom:9}],
 views:{three:{n:'Overview',az:-42,el:17,d:25,t:[-.3,-.5,0]},side:{n:'Operator\'s side',az:0,el:3,d:25,t:[-.2,-.2,0]},front:{n:'Front',az:-88,el:4,d:22,t:[-5,.4,0]},rear:{n:'Rear',az:90,el:6,d:19,t:[4,-.2,0]},right:{n:'Right side',az:180,el:6,d:25,t:[-.2,-.2,0]},top:{n:'Top',az:0,el:78,d:25}},
 center:[-.2,.2,0],floor:Y(0)-.02,dist:28,controls,build:(k,id)=>build(k,VER[id]||VER.sy),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Shoot in slow motion',say:'high frame rate, hfr, super motion, 8x, 16x, slomo, slow mo',steps:['Connect the camera to a BPU4800. It allows up to 8 times speed in 4K and 16 times in HD.','HD at that speed needs BPU4800 version 1.10 or later.','The camera shows the format on the SYSTEM FORMAT page, but does not change it there.'],c:['bpu'],go:'M09|0',p:[3,51]},
 {n:'Put a B4 lens on the camera',say:'2/3 inch lens, adaptor, broadcast lens, lens adapter, lens past niet',steps:['Fit the supplied lens mount adaptor in the PL mount.','Put the B4 lens in the adaptor and turn its lever clockwise.','Check ADAPTOR on the MAINTENANCE > LENS page.'],c:['mount','lenslever'],go:'M06|3',p:[11,12,51]},
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Change the gain on the remote panel. The camera has no gain switch.','In the menu, PAINT > COLOR TEMP has MASTER, from -3 to 12 dB.'],c:['menusel'],go:'P03|6',p:45},
 {n:'Set the white balance',say:'awb, colours look wrong, blue picture, orange picture, witbalans',steps:['Choose the filters for the light.','Zoom in on something white in the same light, without bright spots, and set the iris.','Start AWB on the MSU or RCP. The viewfinder shows AWB: OK when it worked.','AUTO WHITE on the AUTO SETUP menu page is on the camera itself.'],c:['filt2'],go:'act:awb',p:[17,18,49]},
 {n:'Set the black balance',say:'abb, black level, coloured shadows, zwartbalans',steps:['Start ABB on the MSU or RCP.','Wait until the viewfinder shows ABB: OK. The iris closes and the picture flickers a few times, which is normal.'],go:'act:abb',p:17},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Hold the FILTER LOCAL button.','Press the left filter button. Each press goes to the next filter: clear, 1/4 and 1/16 ND.','Set the white balance again.'],c:['filterlocal','filt1'],p:[6,17]},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, daylight filter, kleurfilter',steps:['Hold the FILTER LOCAL button.','Press the right filter button. Each press goes to the next filter: 3200K, 4300K and 6300K.','Set the white balance again.'],c:['filterlocal','filt2'],p:[6,17]},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Change SHUTTER on the MSU or RCP. The viewfinder shows the setting for about three seconds.','In the menu it is on PAINT > SHUTTER. It cannot change there when no remote panel or control unit is connected.'],go:'P16|0',p:[18,48]},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, strepen',steps:['Set the shutter to ECS on the MSU or RCP.','Change ECS FREQ until the stripes are gone.'],go:'P16|1',p:[18,48]},
 {n:'Reduce flicker from lamps',say:'flicker, led light, fluorescent, 50 hz, 60 hz, knipperen',steps:['Open PAINT > FLICKER REDUCTION and set REDUCTION to ON.','Set POWER LINE FREQUENCY to 50 or 60 for the mains in your country.','Try the values of ACM TYPE.'],c:['menusel'],go:'P18|0',p:48},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Open the menu and go to OPERATION > VF DETAIL.','Set VF DETAIL to ON and raise the percentage. Focus is best where the edges are strongest.','Set COLOR DETAIL to ON to give the edges a colour.','FOCUS ASSIST adds a level indicator.'],c:['menusel','display'],go:'04|0',p:[18,19]},
 {n:'Check focus in 4K',say:'dynamic focus, uhd, 4k sharpness, 4k peaking, scherpte 4k',steps:['Shoot in 4K. In HD this function does not work.','Open OPERATION > DYNAMIC FOCUS and set it to ON.','The viewfinder marks the parts of the picture that reach 4K sharpness.'],go:'05|0',p:[20,21]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, exposure help',steps:['Open OPERATION > ZEBRA in the menu.','Set ZEBRA to ON and choose 1, 2 or both.','Set the video level where the stripes start.'],go:'10|0',p:37},
 {n:'Hold the camera level',say:'spirit level, horizon, roll, tilt, crooked, waterpas',steps:['Open OPERATION > SPIRIT LEVEL.','Set INDICATOR to ON.','SET ZERO ANGLE makes the angle the camera has now count as level.'],go:'13|0',p:38},
 {n:'Show the return picture in the viewfinder',say:'return video, ret, program, terugbeeld, mix',steps:['On the rear panel, choose the return picture with the switch next to RET1 or RET2.','Hold RET 1 or RET 2, on the camera or on the rear panel.'],c:['opsel1','opret1','ret1-side','ret2-front'],go:'18|0',p:[5,6,8,43]},
 {n:'Talk to the crew',say:'intercom, headset, talkback, engineer, producer, spreken',steps:['Connect the headset to INTERCOM 1 or 2 at the rear.','Choose the type of headset on the HEADSET MIC page.','Choose the producer or engineer line on the operation panel.','Turn the microphone on there, or hold INCOM on the handle while you talk.'],c:['intercom1','incom1','levelmic1','line1','micline1'],go:'19|0',p:[6,7,8,43]},
 {n:'Change what a button does',say:'assign button, custom button, assignable, knop instellen',steps:['Open OPERATION > SWITCH ASSIGN1 for the assignable switch on the side.','Open SWITCH ASSIGN2 for the RET buttons, the handle buttons and the VTR button on the lens.'],c:['assign','incom1'],go:'15|0',p:[40,41]},
 {n:'Send the camera picture to a monitor',say:'monitor output, sdi, test out, clean feed, beeld naar monitor',steps:['Connect the monitor to SDI MONI at the rear.','Open MAINTENANCE > SDI OUT and set SDI-MONI OUT to MAIN.','For an analog monitor use TEST OUT with OUTPUT at VBS.'],c:['sdimoni','testout'],go:'M11|2',p:21},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Run STORE, then choose a file number.','To use a look, only choose its number. STANDARD brings back the standard picture.'],go:'P20|0',p:49},
 {n:'Match the colours of an older Sony camera',say:'colour match, hdc-2500, hdc-2000, matrix, kleuren gelijk',steps:['Open MAINTENANCE > OHB MATRIX.','Set OHB MATRIX to ON. The hue then fits the HDC2000 series.'],go:'M04|0',p:49},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the MENU SEL knob in and set DISPLAY from OFF to MENU.','Move the arrow to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menusel','display'],go:'act:top',p:24},
 {n:'Remove the text from the viewfinder',say:'hide text, status off, clean viewfinder, tekst uit',steps:['Set the DISPLAY switch to OFF.','To hide only some texts, use the VF DISPLAY page.'],c:['display'],go:'01|0',p:[6,34]},
 {n:'Turn the tally lamp off',say:'red light, on air light, tally lamp uit',steps:['Set the switch below the tally lamp to OFF.'],c:['tally'],go:'M08|0',p:7},
 {n:'Make the fan quieter',say:'fan noise, loud fan, ventilator, stil',steps:['Open MAINTENANCE > OTHERS.','Set FAN MODE to AUTO2, the slow setting, or MIN.'],go:'M15|0',p:52}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 73 menu pages. Pages that the manual does not draw are a plain text list.',tabs},
 modelNote:'The 3D model follows Sony\'s dimension drawing (page 60): 160 mm wide, 268 mm high to the top of the handle and 365 mm long with the front foot, and the lens centre 105 mm above the base. The front and the operator\'s side are measured from that drawing. Places on the right side are worked out from the drawing on page 5.',
 unsure:['The right side, the top and the underside. Sony shows them only at an angle, so places there can be a few millimetres off.','The exact place of the three connectors at the right rear corner. The manual draws them only at an angle.','The handle uses the sizes of the HDC-4300 handle. Its outline is the same in both dimension drawings.','The colours. The manual has only line drawings and we used no photo.','The contacts inside the VF, LENS and BPU connectors.'],
 gaps:['The manual does not draw the NETWORK TRUNK socket or the 2-pin DC OUT socket, so the model shows only their door and plate.',
 'The manual gives no printed text for the four round buttons on the operator\'s side, the two switches below them and the two buttons on the handle top. The labels on the handle are ours.',
 'The number 1 on the camera number label is only an example.',
 'The CRANE connector is drawn as a closed circle, so its 12 pins are not shown.',
 'The drawing shows OFF as the middle position of the CH1 input switch, but the text does not explain it.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only these menu pages: 04, 05, 09 and P01, the TOP menu, the list of USER menus to edit, and the contents of the OPERATION menu. The practice menu follows those drawings. The other pages are a plain text list from the tables, marked as not pictured in the manual. Values that depend on your camera are left empty.','The manual does not draw the character entry screen, so the practice menu does not open it.','How the BPU4800, the control unit and remote panels work is in their own manuals.'],
 sources:[]});
}
