/* Sony HDC-P43. Source: Operation Manual, 1st edition (revised 1), 4-691-430-12(1). Printed page = PDF page. */
{
const controls=[
/* lens and front */
{id:'tally',n:'Front tally lamp',g:'front',what:'Lights when someone presses CALL, or when a tally signal comes in at EXT I/O.',use:'You can fix the supplied number plate to it to show the camera number. The CALL/TALLY menu page turns it on or off and sets its brightness.',warn:'It does not work while the battery alarm is on.',p:[8,40],go:'M09|2',k:'red light on air'},
{id:'lensconn',n:'LENS connector',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],use:'Hold the plug so that the triangle on it is at the top.',p:8},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place.',p:[8,9]},
{id:'rubber',n:'Lens mount stopper rubber',g:'front',what:'Stops the lens from coming loose. Put it on after you attach a lens.',use:'Take it off the boss on the front before you remove the lens.',p:[8,9]},
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the notch at the top of the mount.',spec:[['Sensor','Three 2/3-inch CMOS sensors, 9.8 megapixel'],['Picture','4K 4096 x 2160, QFHD 3840 x 2160, HD 1920 x 1080']],use:'After changing a lens, check the flange focal length. See "Set the back focus" under How to. Focus marks and the exact focus position need a serial lens.',p:[9,10,47]},
{id:'lenslever',n:'Lens fixing lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the mount cap'],['Push down','Locks the lens']],warn:'Support the lens with your hand until the lever is down.',p:[8,9]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Move the lens fixing lever up to take it off.',warn:'Always fit the cap when there is no lens.',p:8},
/* rear: controls */
{id:'reartally',n:'Rear tally lamp',g:'ctl',what:'Lights when someone presses CALL, or when a tally signal comes in at EXT I/O. It is also the battery alarm.',pos:[['Flashing','The input voltage is getting low'],['Flashing fast','The input voltage is almost at its limit']],use:'The BATTERY ALARM page sets both voltages. To keep the lamp for tally and calls, set BATTERY ALARM to OFF there.',p:[8,41],go:'M15|0',k:'low battery warning red light'},
{id:'display',n:'DISPLAY/MENU switch',g:'ctl',what:'Chooses what text appears on the monitor connected to SDI 1.',pos:[['DISPLAY','Camera settings, status, messages and markers'],['OFF (a dot)','Only the picture'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the MENU SEL knob in while you switch from OFF to MENU.',p:[8,16],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'menuknob',n:'MENU SEL knob/ENTER button',g:'ctl',what:'Moves through the menus on the monitor.',pos:[['Turn','Moves the pointer, or changes a value'],['Push','Selects, or confirms'],['Push at DISPLAY','Shows the status screen'],['Hold 3 seconds','Returns an item to its standard value']],p:[8,16,18],k:'menu control knob rotary encoder',try:[['Open the menu','menu'],['Status screen','status']]},
{id:'campower',n:'CAMERA POWER switch',g:'ctl',what:'Turns the camera on or off.',pos:[['I','On'],['Standby symbol','Off']],p:9,k:'on off power'},
{id:'powerled',n:'CAMERA POWER indicator',g:'ctl',what:'Lights green while the camera is on.',p:9},
{id:'condition',n:'CONDITION indicators',g:'ctl',what:'Two lamps that show how strong the light is that comes in at the IN fibre connector.',pos:[['Both green','Very good'],['Only the bottom one, green','Fairly good'],['Only the top one, yellow','The signal has got worse'],['Only the bottom one, red','Extremely poor. Check the connection with the CCU or BPU']],use:'The OPTICAL LEVEL page and the status screen show the level at every point between the camera and the CCU.',p:[9,16,44],go:'D01|0',k:'optical level fiber signal strength'},
/* rear: connectors */
{id:'fibre',n:'IN and OUT fibre connectors',g:'conn',what:'Connect the camera to an HDCU4300 camera control unit, or a BPU4000 or BPU4500 processor unit, through an HKCU-SM100 extension adapter.',spec:[['Connectors','ST, single-mode fibre, 1 pair'],['Wiring','Camera IN to adapter OUT, camera OUT to adapter IN']],warn:'Connect the cables only while all devices are off. Do not unplug and plug them while devices are on.',p:9,go:'D01|0',k:'optical fiber ccu bpu cable'},
{id:'sdi1',n:'SDI 1 connector',g:'conn',what:'Picture output that follows the DISPLAY/MENU switch. Connect the monitor for the menus here.',spec:[['Connector','BNC'],['Signal','HD-SDI']],use:'The SDI OUT page chooses the picture: VF for menus, markers and focus help, MAIN(i) for the camera picture, RET for return video, or the HD prompter.',warn:'With VF the output is 1080i, even when the camera format is 720P.',p:[9,12,40],go:'M11|0',k:'monitor viewfinder output'},
{id:'sdi2',n:'SDI 2 connector',g:'conn',what:'Second picture output, or an input for an HD-TRUNK signal that goes to the control unit.',spec:[['Connector','BNC'],['Signal','3G-SDI or HD-SDI']],use:'3G-SDI output is Level B and works when SYSTEM FORMAT is 59.94P or 50P.',p:[9,12,40],go:'M11|2',k:'monitor clean output trunk input'},
{id:'prompter',n:'PROMPTER OUT connector',g:'conn',what:'Gives the prompter 1 signal while the camera is connected to a control unit.',spec:[['Connector','BNC']],use:'If the control unit has two prompter inputs, this is input 1. For an HD prompter picture, use SDI 1 or SDI 2.',p:[9,12],k:'teleprompter autocue'},
{id:'extio',n:'EXT I/O connector',g:'conn',what:'Connects outside devices: tally, two switches, a microphone and trunk data. It also gives power.',spec:[['Connector','D-sub 15-pin, female'],['Pin 1','Power out, 10.5 to 17 V, 1.5 A at most'],['Pin 2','Ground for pin 1'],['Pin 3','Green tally out, open collector, 10 mA at most'],['Pins 4 and 5','Trunk data in, RS-422A or RS-232C'],['Pin 6','ASSIGN1 in, works when it touches ground'],['Pin 7','Ground'],['Pin 8','Microphone X in, -60 to -20 dBu, balanced'],['Pin 9','Red tally out, open collector, 10 mA at most'],['Pin 10','Ground'],['Pins 11 and 12','Trunk data out, RS-422A or RS-232C'],['Pin 13','ASSIGN2 in, works when it touches ground'],['Pin 14','Microphone ground'],['Pin 15','Microphone Y in, -60 to -20 dBu, balanced']],p:[8,48],go:'12|2',k:'external tally gpio microphone pinout'},
{id:'usb',n:'USB connector',g:'conn',what:'Takes a USB drive for saving and loading camera settings, and for installing options.',use:'Use FAT16 or FAT32. Sony names its own USB drives; other makes may not be recognised.',p:[9,46],go:'F02|7',k:'usb stick save settings files'},
{id:'lan',n:'NETWORK TRUNK connector',g:'conn',what:'Connects a device to the network, through the NETWORK TRUNK connector of the camera control unit.',spec:[['Connector','RJ-45, 8-pin']],p:[9,41],go:'M12|0',k:'ethernet network lan'},
{id:'dcin',n:'DC IN connector',g:'conn',what:'Powers the camera, for example from an AC-DN10 adapter.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC'],['Current','6.4 A at most']],p:[9,47],k:'power battery'},
/* body */
{id:'tripod',n:'Underside, for the tripod plate',g:'body',what:'The supplied camera mounting plate goes on here with two 3/8-inch screws, or a V shoe with four K4 x 8 screws.',use:'For a plate with 1/4-inch screws you need Sony\'s conversion screws, part 4-170-419-02.',warn:'The 3/8-inch screws may go no deeper than 10 mm. The V shoe screws may go in less than 5 mm.',p:[10,11],k:'mount v shoe vct-14 tripod'},
{id:'vents',n:'Air vents and fan',g:'body',what:'Openings for the built-in fan. The fan speed is on the OTHERS page.',warn:'FAN STOP on the monitor means that the fan does not turn properly.',p:[8,41,45],go:'M16|0',k:'fan cooling noise'}
];

const U=20,PF=8.9*U,X=m=>m/U,Y=m=>(m-70)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-957)/8.86),sy=q=>Y((1266-q)/8.83); /* pixels on the side drawing, page 48 (900 dpi) */
const gz=q=>Z((q-559)/8.92),gy=q=>Y((1266-q)/8.83); /* pixels on the front drawing, lens centre 559,782 */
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
 const right=k.face(null,'right',0,0,0),lf=k.face(null,'left',0,0,0),top=k.face(null,'top',0,0,0),R=(x,y,z,o)=>add(right,o,-x,y,-z),L=(x,y,z,o)=>add(lf,o,x,y,z);
 /* round push button as drawn: outer ring, dark cap, small pin mark in the middle */
 const rb=(r=.177)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.03,SAT));g.add(k.cyl(r*.8,.012,HOLE));g.add(k.cyl(r*.62,.07,RUB,{top:r*.55}));add(g,k.cyl(r*.18,.03,SAT),0,0,.065);return g};

/* ===== housing ===== */
 const FB=136,fr=k.face(null,'front',sx(FB),0,0),F=(q,r,z,o)=>add(fr,o,gz(q),gy(r),z),FS=(p,d,m,b)=>k.ext(rs(p.map(([x,y,r])=>[gz(x),gy(y),(r||0)/PF])),d,m,b),FM=(q,r,o,z,p,g=new T.Group)=>{};
 const Rd=(x,y,w,h,r)=>[[x,y,r],[x+w,y,r],[x+w,y+h,r],[x,y+h,r]],q2=q=>sx(FB)-sx(q); /* how far a place on the side drawing lies in front of the shells */
 const CORE=[[62,30,45],[1057,30,45],[1062,165],[1062,1132],[1057,1266,45],[62,1266,45],[57,1132],[57,165]],W=sx(1804)-sx(FB);
 add(fr,FS(CORE,W,BODY,.05),0,0,-W);
 /* side covers, which run on behind the body as guards. Slots: two on this side, one low on the other side, as drawn */
 const rr1=(x0,y0,x1,y1)=>new T.Path(rs(SP([[x0,y0,10],[x1,y0,10],[x1,y1,10],[x0,y1,10]])).getPoints(6));
 for(const s of[1,-1]){const o=rs(SP([[171,170,14],[250,168],[1694,168],[1889,176,34],[1889,1122,34],[1694,1128],[250,1128],[171,1125,14]]));for(const h of s>0?[[243,520],[573,851]]:[[909,1076]])o.holes.push(rr1(1804,h[0],1843,h[1]));add(sc,k.ext(o,Z(4.2),COV,.05),0,0,s>0?Z(55.3):Z(-59.5))}
 /* seams that run round the housing */
 for(const x of[250,1694]){const g=k.face(null,'front',sx(x),0,0);add(g,k.box(Z(98),.008,.012,HOLE),0,Y(140)+.002,0);add(g,k.box(Z(98),.008,.012,HOLE),0,Y(0)-.002,0);for(const s of[-1,1])add(g,k.box(.008,Y(124.3)-Y(15.6),.012,HOLE),s*(Z(59.5)+.002),Y(70),0)}
 for(const s of[-1,1])for(const x of[200,1755])add(top,scr(.09),sx(x),s*Z(38),Y(140)-.012);
 P('tripod',add(k.face(null,'bottom',0,Y(0),0),k.rbox(X(120),Z(80),.012,.1,PAN,0),0,0,-.004),{zoom:14,at:[0,Y(0),Z(30)],n:[0,-.5,1]});

 /* ===== front ===== */
 const fp=q2(121);
 add(fr,FS([[190,33],[928,33],[928,1263],[190,1263]],fp+.02,COV,.015),0,0,-.02);
 for(const[x,y]of[[128,89],[991,89],[128,1208],[991,1208]]){F(x,y,.002,k.cyl(33/PF,.012,SAT));F(x,y,.012,k.ring(33/PF,29/PF,.006,HOLE))}
 /* air vents: the tall row beside the lens and the row under it */
 {const g=new T.Group,o=[gz(114),gy(646)];add(g,FS(Rd(57,203,115,886,10),.012,HOLE,0),-o[0],-o[1],.0);const ys=[203,290,361,433,504,576,648,719,791,863,934,1006,1089];for(let i=0;i<12;i++){const h=(ys[i+1]-ys[i])/PF,m=k.box(108/PF,h*.8,.02,SAT);m.rotation.x=-.24;m.position.set(0,gy((ys[i]+ys[i+1])/2)-o[1],.022);g.add(m)}P('vents',add(fr,g,o[0],o[1],.002),{zoom:9})}
 {const g=new T.Group;add(g,k.box(578/PF,46/PF,.01,HOLE));const X4=[270,413,560,706,848];for(let i=0;i<4;i++){const m=k.box((X4[i+1]-X4[i])/PF-.05,.03,.02,SAT);m.rotation.x=.5;add(g,m,((X4[i]+X4[i+1])/2-559)/PF,-.06,.008);if(i)add(g,k.box(13/PF,46/PF,.03,COV),(X4[i]-559)/PF,0,.002)}F(559,1189,fp-.003,g)}
 /* raised panel with the LENS connector, the tally lamp and a slotted fin at the end */
 const p0=q2(72);
 add(fr,FS(Rd(204,77,714,270,36),p0-fp+.02,COV,.03),0,0,fp-.02);add(fr,FS(Rd(219,91,573,217,16),.02,BODY,.012),0,0,p0-.008);
 add(fr,k.box(.008,250/PF,.004,HOLE),gz(429),gy(200),p0+.012);
 {const v=(z,x,y)=>new T.Vector3(sx(x),gy(y),gz(z)),a=[[820,72,77],[872,24,77],[872,121,77],[820,121,77]].map(q=>v(...q)),b=[[820,72,320],[872,24,256],[872,121,345],[820,121,345]].map(q=>v(...q)),t=[];
  const q=(...c)=>{t.push(c[0],c[1],c[2],c[0],c[2],c[3])};q(...a);q(b[3],b[2],b[1],b[0]);for(let i=0;i<4;i++){const j=(i+1)%4;q(a[j],a[i],b[i],b[j])}
  const G=new T.BufferGeometry().setFromPoints(t);G.computeVertexNormals();const m=COV.clone();m.side=2;sc.add(k.mesh(G,m))}
 {const o=rs(SP([[24,77,8],[24,252,14],[112,345],[124,345],[124,77]]));o.holes.push(new T.Path(rs(SP([[70,125,20],[112,125,20],[112,262,20],[70,262,20]])).getPoints(6)));add(sc,k.ext(o,46/PF,COV,.02),0,0,gz(872));add(sc,k.box(sx(112)-sx(70),137/PF,.01,HOLE),sx(91),gy(193),gz(876))}
 {const g=new T.Group,o=[gz(560),gy(141)],q=(r,d,m,b,z)=>add(g,FS(r,d,m,b),-o[0],-o[1],z);q(Rd(460,30,200,223,24),q2(30)-fp,BODY,.05,0);const z=q2(30)-fp;q(Rd(477,48,166,153,10),.03,SAT,.012,z-.008);q(Rd(497,57,125,129,3),.02,k.mat('#c9ccca',{roughness:.3}),.006,z+.02);P('tally',add(fr,g,o[0],o[1],fp),{zoom:7})}
 P('lensconn',(()=>{const g=new T.Group;add(g,k.cyl(66/PF,.09,SAT));add(g,k.cyl(54/PF,.2,SAT));add(g,hir(50/PF,'12'),0,0,.2);return F(305,196,p0,g)})(),{zoom:6});
 {const g=new T.Group;add(g,k.rbox(125/PF,126/PF,.05,.02,SAT,.008));for(const[x,w]of[[-28,68],[30,34]]){add(g,k.rbox(w/PF,122/PF,.3,.03,SAT,.012),x/PF,0,.03)}add(g,k.box(8/PF,122/PF,.1,RUB),53/PF,0,.04);add(g,k.cyl(25/PF,.012,HOLE),27/PF,0,.335);add(g,k.ring(26/PF,22/PF,.016,DSIL),27/PF,0,.335);P('lensclamp',F(242,440,fp,g),{zoom:6})}
 for(const[x,y,r]of[[230,543,29],[212,962,24],[890,535,24],[890,1089,24]]){F(x,y,fp-.002,k.cyl(r/PF,.01,SAT));F(x,y,fp+.004,k.ring(r/PF,(r-4)/PF,.01,HOLE))}
 for(const y of[462,1104]){F(765,y,fp,k.cyl(33/PF,.1,SAT));F(765,y,fp+.1,k.cyl(19/PF,.05,DSIL));F(765,y,fp+.15,k.cyl(9/PF,.006,HOLE,{seg:6}))}
 /* lens mount: base plate with four ears, ring, bayonet, optical block */
 {const g=new T.Group,r=q=>q/PF,cx=q=>(q-559)/PF,cy=q=>(782-q)/PF,b0=q2(107)-fp,d=q2(20)-fp;add(g,k.cyl(r(344),b0,BODY,{seg:90}));for(const[x,y]of[[320,542],[798,542],[320,1025],[798,1025]]){add(g,k.cyl(r(42),b0,BODY),cx(x),cy(y),0);add(g,k.cyl(r(27),q2(86)-q2(107),SIL),cx(x),cy(y),b0);add(g,k.cyl(r(14),.006,HOLE,{seg:6}),cx(x),cy(y),q2(86)-fp)}
  add(g,k.ring(r(308),r(258),d,SAT));add(g,k.ring(r(284),r(276),.008,BLK),0,0,d);add(g,k.ring(r(258),r(204),.12,BLK));
  for(const y of[484,497,514,538,562,581]){const a=Math.asin((782-y)/308),m=k.box(.03,.025,.28,SAT);m.rotation.z=a;add(g,m,Math.cos(a)*r(309),Math.sin(a)*r(309),d-.26)}
  for(const c of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,r(262),c-.54,c+.54);s.absarc(0,0,r(235),c+.54,c-.54,true);add(g,k.ext(s,.09,SIL,.008),0,0,d-.12)}
  add(g,k.ring(r(204),r(182),.3,SAT));add(g,k.cyl(r(183),.04,BLK));for(const[a,q]of[[2.2,150],[-.95,150]])add(g,k.cyl(r(8),.01,DSIL),Math.cos(a)*r(q),Math.sin(a)*r(q),.04);
  {const s=new T.Shape,R=r(130),t=Math.asin(111/130);s.absarc(0,0,R,-t,t);s.absarc(0,0,R,A-t,A+t);s.closePath();add(g,k.ext(s,.012,k.mat('#1c5a5d',{roughness:.15,metalness:.4}),0),0,0,.05)}
  /* the notch at the top for the lens pin, and the small pin below */
  for(const s of[-1,1]){add(g,k.box(r(44),r(36),.06,SAT),s*r(36),cy(575),d-.2);add(g,k.cyl(r(14),.012,DSIL),s*r(38),cy(570),d-.138)}
  add(g,k.cyl(r(17),.04,DSIL),0,cy(1065),d-.02);
  /* arm with the boss for the stopper rubber */
  add(g,k.ext(rs([[cx(487),cy(500)],[cx(487),cy(455),.03],[cx(515),cy(372),.2],[cx(533),cy(350),.25],[cx(585),cy(350),.25],[cx(603),cy(372),.2],[cx(631),cy(455),.03],[cx(631),cy(500)]]),q2(47)-fp-.02,BODY,.03),0,0,.02);add(g,k.cyl(r(32),.012,HOLE),0,cy(408),q2(47)-fp);add(g,k.ring(r(34),r(30),.03,SAT),0,cy(408),q2(47)-fp);
  P('mount',add(fr,g,gz(559),gy(782),fp),{zoom:11});
  {const pt=[[803,830,6],[858,861,4],[893,880,14],[971,960,16],[971,978,14],[937,1045,14],[925,1047,8],[820,1022,8],[780,1003,6],[722,970,4],[758,930],[786,880]],c=[cx(865),cy(945)],s=rs(pt.map(([x,y,q])=>[cx(x)-c[0],cy(y)-c[1],(q||0)/PF])),z=q2(58)-fp;const q=new T.Group;q.add(k.ext(s,q2(25)-q2(58),SAT,.02));for(const[x,y]of[[823,885],[778,962]])add(q,scr(r(20),DSIL),cx(x)-c[0],cy(y)-c[1],q2(25)-q2(58));P('lenslever',add(fr,q,gz(559)+c[0],gy(782)+c[1],fp+z),{zoom:7})}}
 {const g=new T.Group,o=[430,375],a=(x,y,z)=>[(x-o[0])/PF,(o[1]-y)/PF,z],z1=q2(47)-fp;add(g,k.cyl(19/PF,.12,SIL),...a(378,396),0);add(g,k.ring(30/PF,17/PF,.09,RUB),...a(378,396),.03);g.add(tube([a(366,375,.08),a(400,352,.1),a(445,344,.16),a(495,362,.24),a(530,384,z1+.0)],.075,RUB));P('rubber',add(fr,g,gz(o[0]),gy(o[1]),fp),{zoom:7})}

 /* ===== rear: mm from the middle and from the base, worked out from the drawing on page 8 with cam.py ===== */
 const rr=k.face(null,'rear',sx(1804),0,0),BD=7.2/U,D=(x,y,o,z=0)=>add(rr,o,x/U,Y(y),z+.002),Q=(id,x,y,o,z=0,p={})=>P(id,D(x,y,o,z),{zoom:6,...p}),RS=(a,d,m,b)=>k.ext(rs(a.map(([x,y,r])=>[x/U,Y(y),(r||0)/U])),d,m,b);
 for(const x of[-48.6,48.6])for(const y of[132.8,6.5]){D(x,y,k.cyl(3.7/U,.01,SAT));D(x,y,k.ring(3.7/U,3.2/U,.012,HOLE),.004)}
 /* raised block with the fan grille and NETWORK TRUNK */
 add(rr,RS([[-11.2,128.4,1.2],[53.6,128.4,2],[53.6,41,1.5],[20,41,3],[20,63,3],[-11.2,63,1]],BD,COV,.03));
 {const g=new T.Group,cx=19.9,cy=94.9;add(g,k.rbox(61/U,61/U,.012,.08,BLK,0));add(g,k.ring(1.36,1.31,.01,SAT),0,0,.012);add(g,k.cyl(.45,.012,SAT),0,0,.012);for(let i=0;i<7;i++){const b=k.box(.85,.1,.008,SAT),a=i/7*2*A;b.position.set(Math.cos(a)*.85,Math.sin(a)*.85,.014);b.rotation.z=a+.4;g.add(b)}
  for(let i=0;i<9;i++){const m=k.box(60.5/U,.17,.03,BODY);m.rotation.x=-.45;m.position.set(0,(i-4)*6.7/U,.05);g.add(m)}for(const s of[-1,1]){add(g,k.box(.05,61/U,.1,BODY),s*30.4/U,0,.01);add(g,k.box(61/U,.05,.1,BODY),0,s*30.4/U,.01)}Q('vents',cx,cy,g,BD,{zoom:9})}
 {const g=new T.Group;add(g,k.rbox(3.4/U,10/U,.2,.03,SAT,.01));add(g,k.rbox(2.6/U,9.2/U,.012,.02,k.mat('#c9ccca',{roughness:.3}),.004),0,0,.2);Q('reartally',-17.3,128.2,g)}
 {const g=new T.Group;add(g,k.cyl(.2,.05,SAT));add(g,k.cyl(.15,.07,DSIL));const l=k.cyl(.055,.38,LEV,{top:.08});g.add(l);g.userData.lever=l;Q('display',-44.3,118.4,g)}
 {const g=new T.Group;add(g,k.cyl(.36,.05,SAT));add(g,k.knob(.23,.36,{mark:0,n:30,m:RUB}),0,0,.05);Q('menuknob',-33.3,118,g,0,{turn:1})}
 {const g=new T.Group;add(g,k.rbox(.56,1.62,.03,.05,DSIL,.008));const sh=(w,h,c)=>rs([[-w,-h+c,.08],[w,-h,.08],[w,h,.08],[-w,h-c,.08]]);add(g,k.ext(sh(.24,.64,.07),.29,SIL,.012),0,0,.02);add(g,k.ext(sh(.205,.6,.065),.012,BLK,0),0,0,.31);
  for(const[n,x]of[[8,.075],[7,-.075]])for(let i=0;i<n;i++){const y=(i-(n-1)/2)*.138;add(g,k.cyl(.026,.01,HOLE,{seg:12}),x,y,.325);add(g,k.ring(.036,.026,.006,GOLD),x,y,.325)}
  for(const s of[-1,1]){add(g,k.cyl(.16,.3,DSIL,{seg:6}),0,s*.845,0);add(g,k.cyl(.07,.006,HOLE),0,s*.845,.3)}Q('extio',-32.8,88.6,g)}
 const BN=()=>{const g=new T.Group;add(g,k.cyl(.35,.05,SAT));add(g,bnc(.3),0,0,.04);return g};
 Q('prompter',-33.7,54.3,BN());Q('sdi1',-10,55.4,BN());Q('sdi2',8,54.8,BN());
 {const g=new T.Group;add(g,k.rbox(12/U,20.6/U,4.5/U,.03,SAT,.012));add(g,k.rbox(8.4/U,17/U,.01,.02,HOLE,0),0,0,4.5/U-.004);add(g,k.frame(6.4/U,14/U,.03,.03,.01,SIL),0,0,4.5/U);add(g,k.box(2.2/U,12/U,.02,WH),.05,0,4.5/U+.004);for(let i=0;i<4;i++)add(g,k.box(.012,.07,.01,GOLD),-.02,(i-1.5)*.13,4.5/U+.016);Q('usb',-48.1,35.2,g)}
 const led=(c)=>{const g=new T.Group;add(g,k.ring(.09,.055,.03,SAT));add(g,k.cyl(.056,.036,k.mat(c,{roughness:.3})));return g};
 Q('powerled',-38.2,24.6,led('#5f7a66'));
 {const g=new T.Group;add(g,led('#5f7a66'),0,2.75/U,0);add(g,led('#5f7a66'),0,-2.75/U,0);Q('condition',-28.8,11.95,g)}
 {const g=new T.Group;add(g,k.cyl(.19,.03,SAT));add(g,k.cyl(.13,.05,HOLE));const l=k.cyl(.045,.26,LEV,{top:.07});add(g,l);g.userData.lever=l;Q('campower',-38.2,12.3,g)}
 /* two ST fibre connectors in a recess: a dark well with raised rim lines */
 {const g=new T.Group;add(g,RS([[-23.8,40,1.5],[7.3,40,1.5],[7.3,9.6,1.5],[-23.8,9.6,1.5]],.008,BLK,0),0,0,0);add(rr,g,0,0,.004);add(rr,k.frame(31.1/U,30.4/U,.04,.03,.06,BODY),-8.25/U,Y(24.8),.003);
  const f=new T.Group;for(const y of[36.4,18.6]){const c=new T.Group;add(c,k.rbox(.86,.62,.05,.06,SAT,.01));add(c,k.cyl(.27,.08,DSIL,{seg:6}),0,0,.05);add(c,k.cyl(.2,.3,SIL,{seg:36}),0,0,.05);add(c,k.ring(.2,.16,.02,SIL),0,0,.35);add(c,k.cyl(.16,.004,HOLE),0,0,.35);add(c,k.cyl(.05,.05,WH,{seg:20}),0,0,.33);for(const s of[-1,1]){const p=k.cyl(.035,.05,SIL,{seg:12});p.rotation.x=-s*A/2;add(c,p,0,s*.19,.26)}add(c,k.box(.05,.02,.12,HOLE),0,.2,.24);add(f,c,0,(y-27.5)/U,0)}Q('fibre',-7,27.5,f,.012)}
 /* DC IN on its own plate */
 D(26,21.9,k.rbox(25.1/U,30.4/U,.13,.05,PAN,.012));for(const[x,y]of[[17.1,32.4],[33,10.2]])D(x,y,scr(.1),.13);
 {const g=new T.Group;add(g,k.ring(.58,.45,.14,SAT));add(g,k.cyl(.45,.02,BLK));for(const[x,y]of[[-.17,.17],[.17,.17],[-.17,-.17],[.17,-.17]])add(g,k.cyl(.045,.12,SIL),x,y,.015);add(g,k.box(.08,.05,.12,SAT),0,.42,.02);Q('dcin',25.3,21.3,g,.13)}
 {const g=new T.Group;add(g,k.rbox(17.5/U,15.9/U,.03,.03,SAT,.008));add(g,k.rbox(13/U,12/U,.01,.01,PAN,0),0,0,.03);const s=rs([[-.27,-.24],[.27,-.24],[.27,.13],[.17,.13],[.17,.2],[.09,.2],[.09,.27],[-.09,.27],[-.09,.2],[-.17,.2],[-.17,.13],[-.27,.13]]);add(g,k.ext(s,.01,HOLE,0),0,0,.034);for(let i=0;i<8;i++)add(g,k.box(.018,.09,.008,GOLD),(i-3.5)*.055,-.18,.042);Q('lan',36.4,52.5,g,BD)}
 for(const x of[25.8,47.4])D(x,52,scr(.095),BD);

 /* lens mount cap, lying in front of the camera */
 {const g=new T.Group,q=1.737;add(g,k.cyl(q*.9,.16,SAT,{seg:80}));add(g,k.ring(q*.9,q*.78,.06,BLK),0,0,.16);for(const a of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,q*1.03,a-.42,a+.42);s.absarc(0,0,q*.86,a+.42,a-.42,true);add(g,k.ext(s,.1,SAT,.015),0,0,.02)}add(g,k.cyl(.17,.2,SAT),0,0,.16);{const s=new T.Shape;s.moveTo(-.07,0);s.lineTo(.07,0);s.lineTo(0,.12);s.closePath();add(g,k.ext(s,.006,WH,0),0,q*.66,.162)}P('cap',add(top,g,X(-158),Z(38),Y(0)),{zoom:10})}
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
const MW={OPERATION:['For the camera operator: what the monitor shows, focus help, zebra and markers.',[17,22]],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job.',[17,23]],MAINTENANCE:['System settings and picture settings that rarely change.',[17,24]],FILE:['Saves and loads settings.',[17,25]],DIAGNOSIS:['Shows the condition of the camera.',[17,26]]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('See the menus','The camera has no viewfinder. Connect a monitor to SDI 1 and keep SDI-1 OUT at VF, the factory setting.',[15,16,40],{go:'M11|0'}),
 how('Open the menu','Set DISPLAY/MENU from OFF to MENU. The page you used last appears. The first time, the list of the OPERATION menu appears.',16,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU SEL knob in while you set DISPLAY/MENU from OFF to MENU. "TOP" appears at the top right. Turn the knob to put the pointer on TOP, then push.',16,{go:'act:top'}),
 how('Go to another page','Put the pointer left of the page number and push. It becomes a flashing "?". Turn to the page you want, then push again.',17),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',18),
 how('Pause a change','Set DISPLAY/MENU to OFF to hide the menu. Set it back to MENU to go on.',18),
 how('Return an item to standard','With the pointer on the item, hold the knob for 3 seconds. If 10 SEC CLEAR on the FILE CLEAR page is on, holding for another 10 seconds also puts the reference file back to the factory value for that item.',18,{go:'F09|2'}),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, RET goes back without a change, END saves and ESC brings back the old text.',18),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way. EDIT PAGE adds, removes and moves whole pages.',[19,20,21]),
 how('See the status screen','Set DISPLAY/MENU to DISPLAY and push the MENU SEL knob. The screen shows the video format and the light level on the fibre between the camera, BPU and CCU.',16,{go:'act:status',warn:'With another control unit than an HDCU2000, HDCU2500 or HDCU4300, the light levels may be wrong.'}),
 how('Attach a lens','Take off the stopper rubber, push the fixing lever up and take off the cap. Line up the lens pin with the notch at the top, insert the lens, and push the lever down while you support the lens. Connect the lens cable, clamp it, and put the stopper rubber back.',9),
 how('Set the back focus','Set the iris to manual and open it fully. Aim at a flange focal length chart about 3 metres away. Loosen the lock screw of the Ff ring. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',[9,10],{k:'flange focal length'}),
 how('Show focus help','VF DETAIL sharpens edges on the monitor, and COLOR DETAIL colours them. FOCUS ASSIST shows a level indicator that is highest when the picture is sharp, and can mark the area it measures.',[12,13,14],{go:'03|0'}),
 how('Store and find focus marks','Use a serial lens. Turn on FOCUS POSITION METER, set NEAR LIMIT and FAR LIMIT, then focus and run a REG item on the FOCUS POSITION METER2 page. When focus reaches the mark, its name and a coloured frame appear.',[14,15],{go:'05|4'}),
 how('Put the camera on a tripod','Fix the supplied mounting plate with two 3/8-inch screws, no deeper than 10 mm. Put the camera on the tripod and slide it forward along the groove until it clicks.',10),
 how('Use a V shoe and a VCT-14','Fix the V shoe, Sony part A-8279-993-D, with four K4 x 8 screws. Fix the VCT-14 to the tripod. Slide the camera forward along its groove until it clicks. To take it off, hold the red button and pull the lever.',[10,11],{warn:'Choose a hole in the attachment that suits the weight, or the camera can fall. Do not use screws that go 5 mm or more into the camera.'}),
 how('Save settings to a USB drive','Put a USB drive in USB. Use WRITE on the matching FILE page. READ brings the settings back.',[41,42,46],{go:'F02|8'})]},
{n:'SDI connections',what:'What to choose on the SDI OUT page for each job.',p:12,items:[
 how('Camera picture','SDI-1 OUT: MAIN(i). SDI-2 OUT/IN: MAIN(i) OUT, or 3G-SDI OUT when the format is 59.94P or 50P.',12,{go:'M11|0',warn:'Without a control unit, the picture is a temporary HD picture for checking only.'}),
 how('Return video all the time','SDI-1 OUT: RET, or SDI-2 OUT/IN: RET OUT. Works with a control unit. The return picture you chose last comes out.',12,{go:'M11|0'}),
 how('Picture as in a viewfinder','SDI-1 OUT: VF. It includes markers, texts, extra detail and zebra. The output is 1080i, even with a 720P format.',12,{go:'M11|0'}),
 how('HD prompter picture','SDI-1 OUT: HD PROMPTER, or SDI-2 OUT/IN: HD PROMPTER OUT. Works with a control unit, one single format, and the network trunk off.',12,{go:'M11|2',warn:'On SDI 1 the picture may be wrong if the prompter format differs from the camera format. Use SDI 2 then.'}),
 how('Send a picture to the control unit','SDI-2 OUT/IN: HD-TRUNK IN. SDI 2 is then an input.',12,{go:'M11|2'})]},
{n:'Working with a control unit',what:'The camera needs a BPU4000 or BPU4500 processor unit, or an HDCU4300 control unit, for its full pictures. Alone it gives only HD.',p:[9,40,47],items:[
 how('Connect the fibre','Turn all devices off. Connect camera IN to OUT and camera OUT to IN of an HKCU-SM100 extension adapter, with one pair of single-mode ST cables.',9),
 how('Check the fibre','Look at the two CONDITION lamps. Both green is very good. Only the bottom one in red means extremely poor.',9,{go:'D01|0'}),
 how('4K pictures','4K needs the upgrade software SZC-4001, SZC-4001M or SZC-4001W.',47),
 how('High speed pictures','With a BPU, the CURRENT line of SYSTEM FORMAT can show 1080 or 720 at 2x, 3x, 4x, 6x or 8x speed.',40,{go:'M10|0'}),
 how('Move the lens from a panel','REMOTE CONTROL on the LENS2 page lets an MSU or RCP control zoom, focus or both. FOLLOW FOCUS keeps the lens demand in charge and lets the panel add a small offset.',40,{go:'M07|0'}),
 how('Devices Sony names for this camera','BPU4000 and BPU4500, HDCU2000 series and HDCU4300, RCP-1000 series panels, MSU-1000 series setup units, PWS-4400 and PWS-4500 storage units, PWS-100PR1, PWSK-4403, HZC-CSM10 and CNA-1.',47)]},
{n:'Messages',what:'Messages on the monitor. DISPLAY/MENU must be at DISPLAY or MENU to see them.',p:[45,46],items:[
 how('TEMP WARNING','The inside of the camera is far too hot.',45),how('FAN STOP','The built-in fan does not turn properly.',45),how('SET CORRECT SYSTEM DATE','The date and time are not set. Use the DATE page.',46,{go:'M14|0'}),
 how('OHB BLOCK NG!','Something is wrong in the optical block.',46),
 how('MSU RPN BUSY','You tried a pixel correction from the camera menu while an outside device controls the camera. Ask a Sony technician.',46),
 how('VF RPN BUSY','You tried a pixel correction from an outside device while the camera menu controls the camera. Ask a Sony technician.',46),
 how('NO USB FLASH DRIVE','There is no USB drive in USB.',46),how('USB FLASH DRIVE ERROR','Something went wrong while the camera used the USB drive.',46),how('WRITE PROTECTED','The USB drive is write-protected.',46),
 how('FORMAT ERROR!','The USB drive is not formatted. Use FAT16 or FAT32.',46),how('FILE ERROR','Reading a file from the USB drive went wrong.',46),how('OTHER MODEL\'S FILE','The file comes from another camera model that does not match.',46),how('FILE NOT FOUND','The file is not on the USB drive.',46)]},
{n:'Specifications',what:'Main figures from the manual.',p:[47,48],items:[
 how('Size and weight','119 mm wide, 140 mm high and 212 mm long. About 2.0 kg for the camera alone.',[47,48]),
 how('Power','10.5 to 17 V DC, 6.4 A at most.',47),how('Working temperature','-20 to +45 °C.',47),
 how('Imager','Three 2/3-inch CMOS sensors of 9.8 megapixel, for red, green and blue.',47),
 how('Sensitivity','F8.0 at 2000 lux, for 4K at 59.94P or HD at 59.94P with 4x speed.',47),
 how('Noise and sharpness','Signal to noise 62 dB for HD at 59.94i. 2000 TV lines in 4K, in the middle of the picture.',47),
 how('Parts that wear out','The fan and the battery last about 5 years at room temperature, as a rough guide.',45)]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];
const url='https://archive.org/download/central-manuals-camcorder_sony_HDC-P43_EN.pdf/HDC-P43_EN.pdf';
Guide({title:'Sony HDC-P43',maker:'Sony',intro:'Compact 4K and high speed box camera for places where a full studio camera does not fit. Click any part to see what it does.',example:'nd filter',
 manual:{name:'HDC-P43 operation manual (PDF)',url,date:'Sony, 2016, 1st edition (revised 1), 4-691-430-12(1). This copy is hosted by the Internet Archive'},
 models:[{id:'p43',n:'HDC-P43'}],
 groups:[{id:'front',n:'Lens and front',zoom:9},{id:'ctl',n:'Rear switches and lamps',zoom:8},{id:'conn',n:'Rear connectors',zoom:8},{id:'body',n:'Body',zoom:10}],
 views:{three:{n:'Overview',az:-48,el:20,d:21,t:[-.6,-.4,0]},side:{n:'Side',az:0,el:4,d:20,t:[0,0,0]},front:{n:'Front',az:-90,el:3,d:15,t:[-5,0,0]},rear:{n:'Rear',az:90,el:3,d:15,t:[5,0,0]},right:{n:'Other side',az:180,el:4,d:20,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:20}},
 center:[0,0,0],floor:Y(0)-.02,dist:22,controls,build:k=>build(k),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Turn the camera on',say:'power on, start, no power, aanzetten',steps:['Connect 10.5 to 17 V DC to DC IN, for example from an AC-DN10 adapter.','Set CAMERA POWER to I. The indicator lights green.'],c:['dcin','campower','powerled'],p:9},
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Open PAINT > COLOR TEMP in the menu.','Raise MASTER for a brighter picture, or lower it for a darker one. It goes from -3 to 12 dB.','Or change the gain on the remote panel, if you use one.'],c:['menuknob','display'],go:'P03|6',p:33},
 {n:'Set the white balance',say:'awb, auto white, colours look wrong, blue picture, orange picture, witbalans',steps:['Choose the ND and CC filters for the light on the PAINT > OPTICAL FILTER page.','Open MAINTENANCE > AUTO SETUP and run AUTO WHITE.','To set it by colour temperature, use COLOR TEMP on the PAINT > COLOR TEMP page.'],c:['menuknob'],go:'M01|1',p:[33,37,38]},
 {n:'Set the black balance',say:'abb, auto black, black level, coloured shadows, zwartbalans',steps:['Open MAINTENANCE > AUTO SETUP.','Run AUTO BLACK.'],c:['menuknob'],go:'M01|0',p:38},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Open PAINT > OPTICAL FILTER. The camera has no filter knobs on the outside.','Set ND: 1 is clear, 2 is 1/4, 3 is 1/8, 4 is 1/16 and 5 is 1/64 ND.'],c:['menuknob'],go:'P20|0',p:37},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, daylight filter, cross filter, star filter, kleurfilter',steps:['Open PAINT > OPTICAL FILTER.','Set CC: A cross, B 3200K, C 4300K, D 6300K.'],c:['menuknob'],go:'P20|1',p:37},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Open PAINT > SHUTTER in the menu.','Set SHUTTER to ON and choose the speed next to it.','ON and OFF stand in brackets and cannot change when no remote panel or CCU is connected.'],c:['menuknob'],go:'P16|0',p:36},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, strepen',steps:['Open PAINT > SHUTTER.','Change ECS FREQ until the stripes are gone.'],c:['menuknob'],go:'P16|1',p:36},
 {n:'Reduce flicker from lamps',say:'flicker, led light, fluorescent, 50 hz, 60 hz, knipperen',steps:['Open PAINT > FLICKER REDUCTION and set REDUCTION to ON.','Set POWER LINE FREQUENCY to 50 or 60 for the mains in your country.','For HD formats, choose MODE STANDARD or ACM.'],c:['menuknob'],go:'P18|0',p:37},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Watch a monitor on SDI 1, with SDI-1 OUT at VF.','Open OPERATION > VF DETAIL, set it to ON and raise the percentage.','Set COLOR DETAIL to ON to give sharp edges a colour.','FOCUS ASSIST adds a level indicator.'],c:['sdi1','menuknob'],go:'03|0',p:[12,13,14]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, exposure help',steps:['Open OPERATION > ZEBRA and set ZEBRA to ON.','Set the video level where the stripes start.','Watch the monitor on SDI 1, with SDI-1 OUT at VF.'],c:['sdi1'],go:'07|0',p:[12,29]},
 {n:'Get a picture without any text on it',say:'clean feed, clean output, hide menu, text in picture, tekst uit',steps:['Set DISPLAY/MENU to OFF. Only the picture stays on SDI 1.','Or set SDI-1 OUT to MAIN(i) for the camera picture.'],c:['sdi1','sdi2','display'],go:'act:off',p:[8,12]},
 {n:'Find out why the menu does not appear',say:'no menu, menu missing, menu not visible, geen menu',steps:['Look at a monitor on SDI 1. SDI 2 does not show the menu.','Set DISPLAY/MENU to MENU.','SDI-1 OUT must be at VF, the factory setting.'],c:['sdi1','display'],go:'act:menu',p:[15,16,40]},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the MENU SEL knob in and set DISPLAY/MENU from OFF to MENU.','Move the pointer to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menuknob','display'],go:'act:top',p:16},
 {n:'Change the video format',say:'1080i, 720p, 50p, 59.94p, resolution, beeldformaat',steps:['Without a control unit, open MAINTENANCE > SYSTEM FORMAT and use CHANGE.','With a BPU or CCU, the CURRENT line only shows the format.'],c:['menuknob'],go:'M10|1',p:40},
 {n:'Check the fibre connection',say:'no signal, optical level, bad fiber, glasvezel, condition lamp red',steps:['Look at the CONDITION lamps. Both green is very good.','Open DIAGNOSIS > OPTICAL LEVEL for the level in both directions.','Turn all devices off before you unplug or clean a cable.'],c:['condition','fibre'],go:'D01|0',p:[9,44]},
 {n:'Connect a microphone',say:'mic, audio, sound, microfoon, geluid',steps:['Connect it to pins 8, 14 and 15 of EXT I/O.','Open MAINTENANCE > MIC GAIN and set MIC, and +48V if the microphone needs it.','To put the sound on SDI, set EMB AUDIO to MIC on the SDI OUT page.'],c:['extio'],go:'M08|0',p:[40,48]},
 {n:'Turn on the tally lamp',say:'red light, on air light, tally does not work, tally lamp aan',steps:['Open MAINTENANCE > CALL/TALLY.','Set FRONT TALLY and REAR TALLY to ON. BRIGHTNESS sets the brightness of the front lamp.','The front lamp does not work while the battery alarm is on.'],c:['tally','reartally'],go:'M09|2',p:[8,40]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Run STORE, then choose a file number.','To use a look, only choose its number. STANDARD brings back the standard picture.'],c:['usb'],go:'P21|0',p:[38,42]},
 {n:'Turn off HDR or change its look',say:'hdr, sdr gain, live hdr, high dynamic range',steps:['HDR is turned on in the BPU. HDR MODE here only shows its setting.','With LIVE HDR, set SDR GAIN, the HDR knee and the HDR white clip on the HDR OPERATION page.'],c:['menuknob'],go:'P19|0',p:37},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Open MAINTENANCE > OTHERS.','Set CAM BARS to ON. It works only without a control unit.'],c:['menuknob'],go:'M16|1',p:41},
 {n:'Make the fan quieter',say:'fan noise, loud fan, ventilator, stil',steps:['Open MAINTENANCE > OTHERS.','Set FAN MODE to AUTO2, the slow setting, or MIN. With OFF, the camera may get hotter inside.'],c:['vents'],go:'M16|0',p:41},
 {n:'Set the date and time',say:'clock, time, set correct system date message, klok',steps:['Open the menus with TOP and go to MAINTENANCE > DATE.','Set DATE/TIME.'],c:['menuknob','display'],go:'M14|0',p:[41,46]}],
 menus:{frame:'menu.html',title:'Menus on the monitor',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 64 menu pages.',tabs},
 modelNote:'The 3D model follows Sony\'s dimension drawing (page 48): 119 mm wide, 140 mm high and 212 mm long, and the lens centre 54.5 mm above the base. The front and the side are measured from that drawing. The places on the rear are worked out from the drawing on page 8.',
 unsure:['Which of the two connectors on the rear is SDI 1 and which is SDI 2. Sony points at both with one number. The model puts SDI 1 on the left.','The rear can be about a millimetre off, because Sony shows it only at an angle.','The underside. The manual names screws for the mounting plate and the V shoe but does not draw the holes, so the model has none.','Which of the two fibre connectors is IN and which is OUT. The model treats them as one pair.','The colours. The manual has only line drawings and we used no photo.','The fan blades behind the grille and the contacts inside the round connectors.'],
 gaps:['The manual does not show the text printed on the camera, so the model has none.','The FOCUS POSITION METER1 page is drawn on page 14 with number 05. The menu tables call it 04, and we follow the tables.','The word HOLIZONTAL in that drawing is a typing error in the manual. The menu table says HORIZONTAL.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only some menu pages. The others are plain lists here.','How the control units, processor units and remote panels work is in their own manuals.'],
 sources:[]});
}
