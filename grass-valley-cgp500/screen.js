/* Settings of the CGP 500, app menus, and the display for the 3D model. */
const AN='of note AN-001',RN='of release notes 09';
/* pic = page with the maker's picture of that section. Values of pictured sections are the ones in the picture. fx = greyed in that UI Mode. */
const CGPS=[
{n:'Diagnostics',p:50,what:'Information you can read but not change.',items:[
 ['MAC Address','MM:MM:MM:SS:SS:SS','Hardware address of the network port.'],['Link Type','10 or 100 Mbit, Full or Half Duplex','Speed and type of the Ethernet connection: 10 or 100 Mbit, full or half duplex.'],['Link State','Connected or Not Connected','Shows whether the Ethernet connection works: Connected or Not Connected.'],['Type','CGP 500','Type of device.'],['PID','0X999X','Product identification.'],['Type NC','1-5000100-xxxx','Type number of the model.'],['Package Info','nn-nnnnn-nnn vnn.nn','Code and version of the software package.'],['Appl SW','vnn.nn','Version of the application software.'],['BootSW','vnn.nn','Version of the start-up software.']].map(([n,v,what])=>({n,v,ro:1,what}))},
{n:'Panel',p:50,pic:'4 '+AN,what:'Behaviour of the panel itself.',items:[
 {n:'BlackPot',v:'Black',o:['Black','Flare'],what:'Chooses what the lower RGB rotaries change: black or flare.'},
 {n:'CamNrTally',v:'Disabled',o:['Disabled','Red only','Red + Ylw'],what:'Shows the tally state as the background colour of the camera number. The release notes call the first choice Off; the picture of the screen says Disabled.',p:'10 '+RN},
 {n:'LCD Backl',v:50,r:[0,99],d:1,what:'Brightness of the display.'},null,
 {n:'UI Mode',v:'Assignable',o:['Assignable','Fixed'],what:'Assignable: you choose in the app what the buttons, rotaries and stick rings do. Fixed: the panel offers its own set of menu pages, so it can work without the app.',p:'4 '+AN},
 {n:'Std. UiCfg',k:'Load',v:'Load',x:1,off:'Fixed',what:'Load: brings back the standard assignments that you stored in the panel.',p:'10 '+RN},
 {n:'Std. UiCfg',k:'Store',v:'Store',x:1,off:'Fixed',what:'Store: saves the present assignments in the panel as your own standard.',p:'10 '+RN},null,
 {n:'Stick Gain',v:'M Gain',pt:1,off:'Assignable',what:'What the upper stick ring does in Fixed mode: HDR variable master gain, SDR variable master gain, or nothing.',p:'5 '+AN},
 {n:'Stick CTemp',v:'Var ColTmp',pt:1,off:'Assignable',what:'What the large lower stick ring does in Fixed mode: variable colour temperature, or nothing.',p:'5 '+AN},
 {n:'Home Satur',v:'Saturation',pt:1,off:'Assignable',what:'Which kind of saturation the Home page shows in Fixed mode, for example HDR or SDR.',p:'6 '+AN},
 {n:'Home Dtl',v:'4K Detail',o:['4K Detail','Detail'],off:'Assignable',what:'Which kind of detail level the Home page shows in Fixed mode. The two values here are the ones in the maker\'s pictures; there may be more.',p:['5 '+AN,'6 '+AN]}]},
{n:'Camera',p:'3 '+AN,pic:'3 '+AN,what:'Which camera the panel controls when it works on its own, and a way into the menu of the camera.',items:[
 {n:'Camera Sel',v:23,r:[1,99],what:'Number of the camera to connect to when the panel works on its own, without the control server.',p:[50,'3 '+AN]},null,null,null,
 {n:'Camera Menu',v:'Menu Ctrl',cm:1,what:'Opens a page that shows the menu of the camera, so you can work it with the large rotary.',p:'10 '+AN},
 {n:'XCU Menu',v:'',ro:1,grey:1,what:'The same for the menu of the base station (XCU). Greyed in the maker\'s picture.',p:'10 '+AN}]},
{n:'Network',p:49,pic:'9 '+RN,what:'The address of the panel on the camera control network.',items:[
 {n:'IP Address',v:'169.254.100.201',t:'ip',w:2,grey:1,what:'Address of the panel on the network. In Auto it is assigned by itself, as 169.nn.nn.nn.',note:'Set IP Mode to Manual before you change the address.'},
 {n:'IP Mode',v:'DHCP',o:['Auto','Manual','DHCP'],what:'Chooses whether the panel gets its address by itself or you type it in. DHCP was added in version 07.',p:[49,'9 '+RN]},null,
 {n:'Subnet Mask',v:'255.255.0.0',t:'ip',w:2,grey:1,what:'Subnet mask of the network.'},null,null,
 {n:'Default Gateway',v:'169.254.100.1',t:'ip',w:2,grey:1,what:'Address of the default gateway.'}]},
{n:'Stick',p:49,pic:'11 '+RN,what:'How the stick controls the iris.',items:[
 {n:'Iris Mode',v:'Normal',o:['Normal','Reverse'],what:'Direction in which the stick opens the iris.'},
 {n:'Iris Range',v:75,r:[0,99],def:50,what:'How much of the iris the full travel of the stick covers.'},
 {n:'Iris Center',v:75,r:[0,99],def:50,what:'Iris position that belongs to the middle of the stick travel.'},null,
 {n:'MBlack Res',v:'Normal',o:['VFine','Fine','Normal','Coarse','VCoarse'],what:'How finely the stick ring changes the master black.',p:'11 '+RN}]},
{n:'Install',p:49,what:'Tally inputs, buzzer and factory reset.',items:[
 {n:'Tally R Inp',v:'not given',o:['Disable','Low/High','High/Low','Open/High','High/Open'],what:'How the red tally (On Air) contact on the Preview connector switches.',p:[49,61]},
 {n:'Tally Y Inp',v:'not given',o:['Disable','Low/High','High/Low','Open/High','High/Open'],what:'How the yellow tally (ISO) contact on the Preview connector switches.',p:[49,61]},
 {n:'Tally G Inp',v:'not given',o:['Disable','Low/High','High/Low','Open/High','High/Open'],what:'How the green tally (Call) contact on the Preview connector switches.',p:[49,61]},
 {n:'Buzzer',v:'not given',o:['Off','On'],what:'Sounds a buzzer when a call comes in from the camera.'},
 {n:'Buzzer Lvl',v:8,r:[1,16],d:1,what:'Volume of the buzzer.'},
 {n:'Fact Reset',v:'Exec',x:1,what:'Returns the panel to the factory settings. The camera selection and the network address stay. The panel asks you to confirm.'}]}];
/* Operating pages, copied from the maker's pictures with the values in them. ~ = greyed, ^ = only the value greyed, | splits name and value, empty = nothing there.
   L/R: push, upper ring, lower ring of the left/right rotary. B: the two buttons. C: upper, middle, lower stick ring. */
const HA={n:'23',i:3,g:'1.4dB',f:'F3.4',a:'7 '+AN},HB={...HA,g:'1.4dB   6.1dB'},C1='M Gain|1.4dB;M Black|51;Var ColTmp|5130 K',
 HL={n:'01',nm:'LDX100',i:0,g:'0.0dB',f:'F2.8',e:1},HE={n:'01',i:2,g:'0.0dB',f:'F4.8',e:1,a:'3 '+RN},C2='~M Gain|;M Black|50;Var ColTmp|3200 K',HP={n:'02',nm:'LDX 86n',i:3,g:'-0.1dB',f:'F---',a:'14 '+RN,rgb:[51,50,50,51,50,50]};
const P=(h,L,B,R,C,a)=>({h:a?{...h,a}:h,L:L.split(';'),B:B.split(';'),R:R.split(';'),C:(C||C1).split(';')});
const CGPF={
Home:[P({...HA,rgb:[52,55,55,50,50,50]},';Saturation|100%;ND Filter|ND 1/4',';',';Detail Lvl|50;FX Filter|Clear','','6 '+AN)],
Light:[P(HA,';M Gain|1.4dB;ND Filter|ND 1/4','Sens Mode|Nom;~Shutter|',';~Hdr Gain|;'),P(HA,';;',';',';~Var Exp|50.0 Hz;Exp Sel|Nom'),
 P({...HL,a:'4 '+RN},';Max. Iris|F2.8;Min. Iris|F8.7','Ext. Iris|On;Def. Gain|0dB',';Max. Gain|0dB;Min. Gain|-4dB','~M Gain|0.0dB;M Black|56;Var ColTmp|2660 K'),P({...HL,e:0,i:3,a:'3 '+RN},';Zoom|25;','Lens Ctrl|Remote;',';Focus|0;','M Gain|0.0dB;M Black|56;Var ColTmp|2660 K')],
Contrast:[P(HB,';Hdr GamLo|1.20;Hdr Bp Lo|50%',';',';Hdr GamHi|1.00;Hdr Bp Hi|100%'),P(HB,';Shadows|50;',';','Contrast|On;Midtones|50;Highlights|50'),
 P(HE,'Knee|Var;Knee Point|35%;Knee MaxIn|200%',';',';Knee Fade|46;',C2),P(HE,';;',';','Gamma Sel|Nom;~M Gamma|76;Gamma Crv|ITU709',C2),P(HB,';;',';','BlkStretch|On;BlkStr Lvl|50;BlkStr Typ|Stretch')],
Color:[P(HB,';Var ColTmp|5130 K;Tint|1',';','~Auto White|Off;;Color Temp|VAR','','8 '+AN),P(HB,';Saturation|100%;Hdr Sat|100%',';','ColProtect|On;ProtectLvl|75%;','','8 '+AN)],
Enhance:[P(HB,'~4K Detail|;~4K Dtl Lvl|;HD Dtl Lvl|40','HD Detail|On;Hdr Dtl|On','~Detail|;~Detail Lvl|;Hdr DtlLvl|52','','8 '+AN),P(HB,';Skin1 Lvl|0;Skin2 Lvl|0',';',';Skin3 Lvl|0;','','8 '+AN),P(HB,';;','LEDWallFlt|Off;',';;','','8 '+AN)],
Automatics:[P(HB,'Auto Iris|Off;;','Auto Black|Off;FullBlack|Off','~Auto White|Off;;','','9 '+AN)],
Files:[P(HB,'Recall 1|Exec;;','Recall 2|Exec;Recall 3|Exec','Recall 4|Exec;;','','9 '+AN),P(HB,'Store 1|Exec;;','Store 2|Exec;Store 3|Exec','Store 4|Exec;;','','9 '+AN)]};
const CGPA=[P(HP,'Auto White|Off;^M Gamma|76;ND Filter|Clear','Auto Iris|Off;Auto Black|Off','Detail|;Detail Lvl|;Saturation|100%','M Gain|-0.1dB;M Black|50;Var ColTmp|3240 K'),
 P(HP,'Auto White|Off;M Black|50;ND Filter|Clear','Auto Iris|Off;Auto Black|Off','Hdr Dtl|On;Hdr DtlLvl|50;FX Filter|Clear','Hdr GamHi|0.77;Hdr GamLo|1.52;Hdr Gain|0.0dB'),
 P(HP,'4K Detail|;Var ColTmp|3240 K;ND Filter|Clear','Auto Iris|Off;Auto Black|Off','LEDWallFlt|Off;Hdr GamHi|0.77;Hdr GamLo|1.52','Saturation|100%;M Black|50;4K Dtl Lvl|')];
/* Menus of the Creative Grading App, chapter 6 of the manual: menu > submenu > functions */
const CGAM={Home:'Overview: Filter, Iris, Black, System, Color, Gain, Gamma, Video Setup, Detail, Contrast',
Light:`Main: Range Extender, Iris, Auto Iris, ND Filter, Exposure, Sensitivity Mode, Master Gain
Path: Range Extender, Iris + Auto Iris, ND Filter, Exposure + Variable Exposure, Master Gain + Sensitivity Mode
Parameters: Range Extender, Iris, Auto Iris, Peak/Average, Extended Iris, ND Filter, Exposure, Variable Exposure, Lighting, Lighting Select, Sensitivity Mode, Gain Select, Master Gain`,
Contrast:`Main: Master Black, Blackstretch, Blackstretch type, Blackstretch level, Contrast, Shadows, Midtones, Highlights, Gamma, Gamma Curve, Knee, Knee Mode
Black: Master Black, Black Red, Black Green, Black Blue, Auto Black, Full Black, Flare, Flare Red, Flare Green, Flare Blue
Knee: Knee, Knee Mode, Knee Source, Knee Saturation, Saturation Level, Fade, Point, Max In, Limit Out
Gamma: Matrix Sequence, Gamma Red, Gamma Green, Gamma Blue, Gamma, Gamma Curve, Master Gamma
HDR Gamma: HDR Standard, HDR Range, HDR Gamma Low, HDR Gamma High
Contrast: Contrast, Shadows, Midtones, Highlights
Blackstretch: Blackstretch, Blackstretch type, Blackstretch level
White Limit: White Limiter, Level`,
Color:`Main: Color Temp. Select, Variable Color Temp, Auto White, Matrix Select, Matrix Sequence, Color Gamut, Color Corrector, Correction Set
Color Temperature: Color Temp. Select, Variable Color Temp., Tint, Auto White, Color Filter
Painting: Gain Red, Gain Green, Gain Blue, Painting Range
Saturation: Saturation
Color Protect: Color Protect, Color Protect Level
Color Corrector: Color Corrector, Reset, Correction Set, Set Enable, Select Color, Select Width, Sector Name, Smoothing, View, View Insert, Hue, Saturation, Luminance
Matrix: Matrix Select, Matrix G-R, Matrix R-G, Matrix R-B, Matrix B-R, Matrix B-G, Matrix G-B, Matrix Sequence, Color Gamut`,
Enhance:`Main: Detail Level, Detail, SD Detail Level, SD Detail, Skin Detail
Detail: Detail, Detail Level, Detail Source, Texture, Texture Level, Vertical Detail, Coarse/Fine, Level Dependency, Noise Slicer, Follow Gain, Follow Zoom, Aperture Follow
4K Detail: 4K Detail, 4K Detail Level, 4K Detail Source, 4K Soft Detail, 4K Soft Detail Lvl, 4K Vertical Detail, 4K Coarse/Fine, 4K Level Depend, 4K Noise Slicer
HD Detail: HD Detail Level, HD Follow 4K
HDR Detail: HDR Detail, HDR Detail Level, HDR Detail Source, HDR Coarse/Fine, HDR Level Depend
SD Detail: SD Detail, SD Detail Level, SD Detail Source, SD Soft Detail, SD Soft Detail Lvl, SD Vertical Detail, SD Coarse/Fine, SD Level Depend, SD Noise Slicer
Skin Detail: Skin Detail, Auto Skin, Skin1 Level, Skin1 Color Red, Skin1 Color Blue, Skin2 Level, Skin2 Color Red, Skin2 Color Blue, Skin3 Level, Skin3 Color Red, Skin3 Color Blue, Skin View, Skin View Insert
Knee Detail: Knee Detail`,
Automatics:'Main: Auto Iris, Extended Iris, Auto Black, Full Black, Auto White, Color Temp Select, Variable Color Temp, Auto Skin, Skin Detail',
Setup:`Main: Videomode, Sensitivity Mode, Color Gamut, HDR, FX Filter, Color bar, Sawtooth
Video: Videomode, 3G Output, 4K Output, SD Aspect Ratio, Live output, Sensitivity Mode, Color Gamut
HDR: HDR
Effects: FX Filter, LED Wall Filter, Reverse scan, Reverse mode
Test signals: Color Bar, Sawtooth, No Signal
Audio: Audio Control, Audio1 Level, Audio1 HPF, Audio1 Limit, Audio1 Output, Audio2 Level, Audio2 HPF, Audio2 Limit, Audio2 Output
Intercom: Isolate, Eng Wire mode, Eng level, Eng Sidetone, Prod Wire mode, Prod Level, Prod Sidetone, Prog Wire mode, Prog Level
Timing: V-shift, V-shift level, H-Phase
White Shading: White Shading, Horiz Saw Red, Horiz Saw Green, Horiz Saw Blue, Horiz Par Red, Horiz Par Green, Horiz Par Blue, Vert Saw Red, Vert Saw Green, Vert Saw Blue, Vert Par Red, Vert Par Green, Vert Par Blue
Flare: Flare, Flare Red, Flare Green, Flare Blue
Lens Control: Lens Control, Zoom Control, Focus Control, Iris, Range Extender
Signalling: Tally lock, Tally lamp, Tally lamp dimmer, Signalling Source, GPIO Red, GPIO Yellow, GPIO Call, Call, Preview
Camera: Camera Disable, VF Menu Control, Camera Power, Alias, Camera Device ID
BaseStation: BS Menu Control, BS Device ID`,
Diagnostics:`Main: Locking (Reference & Gen Lock), System Info, Camera Licenses, Temperature, Software packages
Transmission: Fiber Transmission, Cable Power`};
for(const m in CGAM)CGAM[m]=CGAM[m].split('\n').map(l=>{const i=l.indexOf(': ');return {n:l.slice(0,i),f:l.slice(i+2).split(', ')}});
/* The operating display as the maker's product picture shows it, with the values of that picture. Canvas 720 x 550.
   The practice screens are in screens-draw.js. */
function drawCGP(c,W,H){const k=W/720;c.save();c.scale(k,k);
 const T=(t,x,y,z=24,a='left',b)=>{c.font=(b?'600 ':'400 ')+z+'px Barlow,Arial,sans-serif';c.textAlign=a;c.fillStyle='#eceff0';c.fillText(t,x,y)},R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},O=(x,y,w,h,t,u)=>{c.strokeStyle='#777d80';c.lineWidth=2;c.strokeRect(x,y,w,h);T(t,x+w/2,y+h/2+1,24,'center');if(u)R(x,y+h-3,w,3,u)},J=(x,y,n)=>{for(let j=0;j<3;j++)R(x-(j+2)*2.5,y+j*8,(j+2)*5,5,j==n?'#fff':'#666')};
 c.textBaseline='middle';R(0,0,720,550,'#0b0c0d');R(104,0,512,17,'#dc1f1f');
 for(const [y,h] of [[24,178],[208,342]]){R(0,y,204,h,'#1d1f21');R(210,y,300,h,'#1d1f21');R(516,y,204,h,'#1d1f21')}
 c.strokeStyle='#eceff0';c.lineWidth=2;c.strokeRect(14,36,28,20);T('REF 14',54,47,22);T('01',100,108,82,'center');T('Camera',100,176,24,'center',1);
 T('Gain',360,46,24,'center');T('Shdw|Mid|High',368,128,24,'center');J(228,36,0);J(228,118,1);['#c22','#2a9a3c','#2877d8'].forEach((q,i)=>{O(222+i*96,64,84,36,'50',q);O(222+i*96,152,84,36,'50',q)});
 T('3.6 dB',704,48,24,'right');T('F 13.2',618,112,50,'center');T('RE',532,178,24);T('Auto',704,178,24,'right');
 [['Exp sel','Var'],['Var exp','65.6 Hz'],['ND filter','Clear']].forEach(([a,b],i)=>{J(24,228+i*112,i-1);T(a,48,238+i*112);O(12,258+i*112,180,38,b)});
 [['Col temp','3200 K'],['Var C tmp','3200 K'],['FX filter','Clear']].forEach(([a,b],i)=>{J(696,228+i*112,i-1);T(a,674,238+i*112,24,'right');O(528,258+i*112,180,38,b)});
 T('◂ Prev',220,232,22);T('Next ▸',500,232,22,'right');T('Sport/Live',360,232,22,'center');for(let i=0;i<3;i++)R(322+i*28,250,20,4,i?'#666':'#fff');
 [['Var exp','65.6 Hz'],['M black','52'],['M gain','1.5 dB']].forEach(([a,b],i)=>{J(236,280+i*48,i);T(a,262,290+i*48);O(372,271+i*48,126,38,b)});
 T('Knee',285,446,22,'center');T('---',435,446,22,'center');O(220,466,136,40,'Off');O(364,466,136,40,'');c.restore()}
