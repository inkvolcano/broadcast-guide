/* Sony HDC-P50. Source: Operating Instructions, 5-001-751-12 (1). Printed page = PDF page. */
{
const controls=[
/* lens and front */
{id:'tally',n:'Front tally lamp',g:'front',what:'Lights when someone presses CALL, or when a tally signal comes in at EXT I/O.',use:'You can fix the supplied number plate to it to show the camera number. The CALL/TALLY menu page turns it on or off and sets its brightness.',warn:'It does not work while the battery alarm is on.',p:[6,40],go:'M08|0',k:'red light on air'},
{id:'lensconn',n:'LENS connector',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],use:'Hold the plug so that the triangle on it is at the top.',p:6},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place.',p:[6,8]},
{id:'rubber',n:'Lens mount stopper rubber',g:'front',what:'Stops the lens from coming loose. Put it on after you attach a lens.',use:'Take it off the boss on the front before you remove the lens.',p:[6,8]},
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the notch at the top of the mount.',spec:[['Sensor','Three 2/3-inch CMOS sensors with global shutter'],['Optics','F1.4 prism']],use:'After changing a lens, check the flange focal length. See "Set the back focus" under How to. Focus marks and the exact focus position need a serial lens.',p:[6,8,51]},
{id:'lenslever',n:'Lens lock lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the mount cap'],['Push down','Locks the lens']],warn:'Support the lens with your hand until the lever is down.',p:[6,8]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Move the lens lock lever up to take it off.',warn:'Always fit the cap when there is no lens.',p:6},
/* rear: controls */
{id:'reartally',n:'Rear tally lamp',g:'ctl',what:'Lights when someone presses CALL, or when a tally signal comes in at EXT I/O. It is also the battery alarm.',pos:[['Flashing','The input voltage is getting low'],['Flashing fast','The input voltage is almost at its limit']],use:'The BATTERY ALARM page sets both voltages. To keep the lamp for tally and calls, set BATTERY ALARM to OFF there.',p:[6,41],go:'M14|0',k:'low battery warning red light'},
{id:'menuknob',n:'MENU SEL knob/ENTER button',g:'ctl',what:'Moves through the menus on the monitor.',pos:[['Turn','Moves the pointer, or changes a value'],['Push','Selects, or confirms'],['Push at DISPLAY','Shows the status screen'],['Hold 3 seconds','Returns an item to its standard value']],p:[6,17,19],k:'menu control knob rotary encoder',try:[['Open the menu','menu'],['Status screen','status']]},
{id:'display',n:'DISPLAY/MENU switch',g:'ctl',what:'Chooses what text appears on the monitor connected to SDI MONI.',pos:[['DISPLAY','Camera settings, status, messages and markers'],['OFF (a dot)','Only the picture'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the MENU SEL knob in while you switch from OFF to MENU.',p:[6,17],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'refled',n:'REF IN indicator',g:'ctl',what:'Shows the state of the outside sync signal.',pos:[['Green','Locked to the reference'],['Red','Not locked to the reference'],['Off','No reference signal comes in']],p:[6,7],go:'M12|0',k:'genlock lamp sync led'},
{id:'rcpled',n:'RCP/MSU indicator',g:'ctl',what:'Shows whether a remote panel or setup unit is connected.',pos:[['Lit','A panel or setup unit is connected'],['Flashing','No outside control device is connected on the network'],['Off','No outside control device is connected']],use:'While the transport conversion is on, this lamp is always lit.',p:[7,12],go:'M16|0',k:'remote panel lamp led'},
{id:'campower',n:'CAMERA POWER switch and indicator',g:'ctl',what:'Turns the camera on or off. The lamp above it lights green while the camera is on.',pos:[['I','On'],['Standby symbol','Off']],p:7,k:'on off power'},
/* rear: connectors */
{id:'extio',n:'EXT I/O connector',g:'conn',what:'Connects outside devices: tally, switches and a microphone. You choose the job of five of its pins in the menu. It also gives power.',spec:[['Connector','D-sub 9-pin, female'],['Pin 1','Power out, 10.5 to 17 V, 0.5 A at most'],['Pins 2 and 3','Power control. Connecting them to each other turns the power supply off'],['Pin 4','Assignable 1'],['Pin 5','Ground'],['Pin 6','Assignable 2'],['Pin 7','Assignable 3'],['Pin 8','Assignable 4, or microphone X'],['Pin 9','Assignable 5, or microphone Y'],['Assignable out','Open collector, 50 mA at most'],['Assignable in','Works when it touches ground']],p:[6,32,52],go:'15|0',k:'external tally gpio microphone pinout'},
{id:'usb',n:'USB connector',g:'conn',what:'Takes a USB drive for saving and loading camera settings, and for installing options.',spec:[['Connector','USB 2.0 type A']],use:'Use FAT16 or FAT32. Sony names its own USB drives; other makes may not be recognised.',p:[7,50,51],go:'F02|7',k:'usb stick save settings files'},
{id:'sdi34',n:'SDI 3 and SDI 4 connectors',g:'conn',what:'Two picture outputs.',spec:[['Connectors','BNC'],['Signals','3G-SDI or HD-SDI']],use:'The SDI OUT page sets them together as SLOT3/4-OUT. When SDI 1 and 2 carry 4K on one cable each, these two give HD.',p:[7,43,45],go:'M10|1',k:'video output hd'},
{id:'remote',n:'REMOTE connector',g:'conn',what:'Connects an MSU-1000 series setup unit, or an RCP-3000 or RCP-1000 series remote panel, with a CCA-5 cable.',spec:[['Connector','Round, 8-pin']],use:'Leave CNS MODE at LEGACY to use this connector.',warn:'With a long cable, or a low voltage at the camera, Sony advises a separate power supply for the panel.',p:[7,10],go:'M16|0',k:'rcp msu panel cable'},
{id:'sdi12',n:'SDI 1 and SDI 2 connectors',g:'conn',what:'The two main picture outputs. They can carry 4K on a single cable.',spec:[['Connectors','BNC'],['Signals','12G-SDI, 6G-SDI, 3G-SDI or HD-SDI']],use:'The SDI OUT page sets them together as SLOT1/2-OUT. 4K, more frame rates and high speed need software options.',p:[3,7,43],go:'M10|0',k:'4k uhd video output 12g'},
{id:'glsync',n:'GL/SYNC connector',g:'conn',what:'Takes an outside sync signal, or gives out a sync signal made by the camera.',spec:[['Connector','BNC'],['Sync in, HD','Tri-level, 0.6 Vp-p, 75 ohms'],['Sync in, SD','Black burst, 75 ohms: NTSC 0.286 Vp-p, PAL 0.3 Vp-p'],['Sync out, HD','Tri-level, 0.6 Vp-p, 75 ohms'],['Sync out, SD','Composite sync, 0.3 Vp-p, 75 ohms']],use:'IN/OUT on the GL/SYNC menu page chooses the direction. The factory setting is GENLOCK IN.',p:[7,40,51],go:'M11|0',k:'genlock reference black burst tri level'},
{id:'dcin',n:'DC IN connector',g:'conn',what:'Powers the camera, for example from an AC-DN10A adapter.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC'],['Current','8.2 A at most']],p:[7,51],k:'power battery'},
{id:'lan',n:'LAN connector',g:'conn',what:'Connects the camera to a network hub, so that a remote panel or setup unit can control it.',spec:[['Connector','RJ-45, 8-pin'],['Network','10BASE-T or 100BASE-TX'],['Cable','Shielded, category 5 or higher']],warn:'Do not connect a line that may carry too high a voltage.',p:[7,10,11],go:'M15|0',k:'ethernet network ip'},
{id:'sdimoni',n:'SDI MONI connector',g:'conn',what:'Picture output for a monitor. It follows the DISPLAY/MENU switch, so connect the monitor for the menus here.',spec:[['Connector','BNC'],['Signal','HD-SDI']],use:'Set SDI MONI to VF for menus, markers and focus help, or to MAIN for the camera picture.',warn:'With VF the output is 1080i, whatever the camera format is. The colours are always SDR and BT.709.',p:[7,10,40],go:'M10|2',k:'monitor viewfinder output'},
/* body */
{id:'tripod',n:'Screw holes for a tripod plate',g:'body',what:'Holes in the underside for a tripod plate, a V shoe and other parts.',spec:[['3/8-inch (2)','For the tripod mounting plate, no deeper than 10 mm'],['M4, front (4)','For V shoe A-8279-993-D, no deeper than 5 mm'],['M4, rear (6)','No deeper than 6 mm'],['M2.6 (4)','No deeper than 5 mm']],use:'For a plate with 1/4-inch screws you need Sony\'s conversion screws, part 4-170-419-02. The manual says that the top has holes in the same places.',warn:'Check the size of the hole and the length of the screw. If they do not match, the camera can fall.',p:9,k:'mount v shoe vct-14 tripod underside'},
{id:'vents',n:'Air vents and fan',g:'body',what:'Openings for the built-in fan. The fan speed is on the OTHERS page.',warn:'FAN STOP on the monitor means that the fan does not turn properly.',p:[42,49],go:'M20|0',k:'fan cooling noise'}
];

const U=20,PF=8.9*U,X=m=>m/U,Y=m=>(m-70)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-952)/8.893),sy=q=>Y((1296-q)/8.84); /* pixels on the side drawing, page 52 (900 dpi) */
const gz=q=>Z((q-535.5)/8.93),gy=q=>Y((1260-q)/8.857); /* pixels on the front drawing, lens centre 533,774 */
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
 const FB=136,W=X(184.5),fr=k.face(null,'front',sx(FB),0,0),F=(q,r,z,o)=>add(fr,o,gz(q),gy(r),z),FS=(p,d,m,b)=>k.ext(rs(p.map(([x,y,r])=>[gz(x),gy(y),(r||0)/PF])),d,m,b);
 const Rd=(x,y,w,h,r)=>[[x,y,r],[x+w,y,r],[x+w,y+h,r],[x,y+h,r]],q2=q=>sx(FB)-sx(q); /* how far a place on the side drawing lies in front of the front face */
 const CC=535.5,fp=0;
 add(fr,FS(Rd(116,20,839,1240,45),W,BODY,.04),0,0,-W);
 /* seams that run round the housing, page 52 */
 for(const x of[174,1716]){const g=k.face(null,'front',sx(x),0,0);for(const s of[-1,1]){add(g,k.box(.006,Y(134.4)-Y(124),.012,HOLE),s*(Z(47)-.003),Y(129.2),0);add(g,k.box(.006,Y(16)-Y(5.6),.012,HOLE),s*(Z(47)-.003),Y(10.8),0);add(g,k.box(Z(83),.006,.012,HOLE),0,s>0?Y(140)-.003:Y(0)+.003,0)}}
 /* pockets with the four top screws, page 6 */
 for(const s of[-1,1])for(const x of[-91.8+9.5,92.7-9.8])add(top,k.cyl(.12,.006,HOLE),X(x),s*Z(28.3),Y(140)-.002),add(top,scr(.085),X(x),s*Z(28.3),Y(140)-.016);
 /* side covers: outline seen from below (page 9), then a flat guard behind the body with the slots */
 const CX=q=>X(-91.8+(q-137)/9.366);
 for(const s of[1,-1]){const pl=[[165,47],[176,55.6,.5],[184,56],[1566,56],[1576,55.3],[1608,50.9],[1624,50.2],[1868,50.2],[1868,45.8],[165,45.8]],o=new T.Shape;pl.forEach(([x,z],i)=>i?o.lineTo(CX(x),s*Z(z)):o.moveTo(CX(x),s*Z(z)));o.closePath();
  const h=Y(124.2)-Y(15.7),m=k.ext(o,h-.06,COV,.03);m.rotation.x=-A/2;sc.add(m);m.position.set(0,Y(15.7)+.03,0);
  const gd=rs([[CX(1860),Y(124.2)],[X(102.6),Y(123.4),.24],[X(102.6),Y(15.7),.24],[CX(1860),Y(15.7)]]);for(const[a,b]of s>0?[[116.4,89.7],[83,56.2]]:[[116.4,89.7],[83,56.2],[50.3,23.6]])gd.holes.push(new T.Path(rs([[X(93.4),Y(a),.1],[X(97.8),Y(a),.1],[X(97.8),Y(b),.1],[X(93.4),Y(b),.1]]).getPoints(8)));
  const gm=k.ext(gd,Z(4.4),COV,.015);add(sc,gm,0,0,s>0?Z(45.8):Z(-50.2));
  /* row of twenty openings on the step of the cover */
  const v=new T.Group;for(let i=0;i<20;i++)add(v,k.rbox(.2,.176,.03,.02,HOLE,0),0,Y((1296-(231+i*45.75+16))/8.84),0);v.position.set(CX(1593),0,s*Z(53.1));v.rotation.y=s>0?.91:A-.91;sc.add(v)}
 /* louvres on the front edge of the cover beside the LENS connector */
 {const g=new T.Group,o=[gz(84),gy(640)];add(g,k.box(64/PF,900/PF,.012,HOLE),0,0,0);for(let i=0;i<20;i++){const m=k.box(64/PF,.17,.02,SAT);m.rotation.x=-.3;add(g,m,0,gy(204+i*45.75)-o[1],.02)}P('vents',add(fr,g,o[0],o[1],-Z(3.2)),{zoom:9})}

 /* ===== front ===== */
 for(const[x,y]of[[223,92],[846,92],[223,1179],[846,1179]]){F(x,y,.002,k.cyl(33/PF,.012,SAT));F(x,y,.012,k.ring(33/PF,29/PF,.006,HOLE))}
 {const g=new T.Group;add(g,FS(Rd(284,1157,501,56,10),.01,HOLE,0),-gz(CC),-gy(1185),0);for(const[a,b]of[[284,397],[416,525],[544,653],[672,785]]){const m=k.box((b-a)/PF,.05,.02,SAT);m.rotation.x=.5;add(g,m,((a+b)/2-CC)/PF,-.06,.014)}for(const x of[406,534,663])add(g,k.box(19/PF,56/PF,.03,BODY),(x-CC)/PF,0,.004);F(CC,1185,.002,g)}
 /* raised panel with the LENS connector and the tally lamp: straight front, sloping lower edge */
 const p0=q2(81);
 add(fr,FS(Rd(132,41,804,292,36),p0,BODY,.03),0,0,0);{const o=new T.Shape;o.moveTo(0,0);o.lineTo(p0-.03,0);o.lineTo(0,(377-333)/PF);o.closePath();const m=k.ext(o,(804-72)/PF,BODY,0);m.rotation.set(0,-A/2,A);const w=new T.Group;const v=[[168,333,p0],[900,333,p0],[900,377,0],[168,377,0]].map(([x,y,z])=>new T.Vector3(gz(x),gy(y),z)),G=new T.BufferGeometry().setFromPoints([v[0],v[2],v[1],v[0],v[3],v[2],v[0],new T.Vector3(gz(168),gy(333),0),v[3],v[1],v[2],new T.Vector3(gz(900),gy(333),0)]);G.computeVertexNormals();const q=BODY.clone();q.side=2;w.add(k.mesh(G,q));fr.add(w)}
 {const g=new T.Group,o=[gz(534),gy(145)],q=(r,d,m,b,z)=>add(g,FS(r,d,m,b),-o[0],-o[1],z),z=q2(46);q(Rd(434,35,200,220,24),z,BODY,.05,0);q(Rd(451,50,166,153,10),.03,SAT,.012,z-.008);q(Rd(471,58,125,130,3),.02,k.mat('#c9ccca',{roughness:.3}),.006,z+.02);P('tally',add(fr,g,o[0],o[1],0),{zoom:7})}
 P('lensconn',(()=>{const g=new T.Group;add(g,k.cyl(66/PF,.09,SAT));add(g,k.cyl(54/PF,.2,SAT));add(g,hir(50/PF,'12'),0,0,.2);return F(279,210,p0,g)})(),{zoom:6});
 {const g=new T.Group;add(g,k.rbox(126/PF,126/PF,.05,.02,SAT,.008));for(const[x,w]of[[-28,68],[26,34]]){add(g,k.rbox(w/PF,122/PF,.3,.03,SAT,.012),x/PF,0,.03)}add(g,k.box(16/PF,122/PF,.1,RUB),54/PF,0,.04);add(g,k.cyl(25/PF,.012,HOLE),26/PF,0,.335);add(g,k.ring(26/PF,22/PF,.016,DSIL),26/PF,0,.335);P('lensclamp',F(137,493,0,g),{zoom:6})}
 for(const[x,y,r]of[[186,402,24],[204,536,29],[186,955,24],[864,528,24],[864,1081,24]]){F(x,y,-.002,k.cyl(r/PF,.01,SAT));F(x,y,.004,k.ring(r/PF,(r-4)/PF,.01,HOLE))}
 for(const y of[455,1097]){F(740,y,0,k.cyl(33/PF,.1,SAT));F(740,y,.1,k.cyl(19/PF,.05,DSIL));F(740,y,.15,k.cyl(9/PF,.006,HOLE,{seg:6}))}
 /* lens mount: base plate with four ears, ring, bayonet, optical block */
 {const g=new T.Group,r=q=>q/PF,cx=q=>(q-559)/PF,cy=q=>(782-q)/PF,b0=q2(127)-fp,d=q2(40)-fp;add(g,k.cyl(r(344),b0,BODY,{seg:90}));for(const[x,y]of[[320,542],[798,542],[320,1025],[798,1025]]){add(g,k.cyl(r(42),b0,BODY),cx(x),cy(y),0);add(g,k.cyl(r(27),q2(104)-q2(127),SIL),cx(x),cy(y),b0);add(g,k.cyl(r(14),.006,HOLE,{seg:6}),cx(x),cy(y),q2(104)-fp)}
  add(g,k.ring(r(308),r(258),d,SAT));add(g,k.ring(r(284),r(276),.008,BLK),0,0,d);add(g,k.ring(r(258),r(204),.12,BLK));
  for(const y of[484,497,514,538,562,581]){const a=Math.asin((782-y)/308),m=k.box(.03,.025,.28,SAT);m.rotation.z=a;add(g,m,Math.cos(a)*r(309),Math.sin(a)*r(309),d-.26)}
  for(const c of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,r(262),c-.54,c+.54);s.absarc(0,0,r(235),c+.54,c-.54,true);add(g,k.ext(s,.09,SIL,.008),0,0,d-.12)}
  add(g,k.ring(r(204),r(182),.3,SAT));add(g,k.cyl(r(183),.04,BLK));for(const[a,q]of[[2.2,150],[-.95,150]])add(g,k.cyl(r(8),.01,DSIL),Math.cos(a)*r(q),Math.sin(a)*r(q),.04);
  {const s=new T.Shape,R=r(130),t=Math.asin(111/130);s.absarc(0,0,R,-t,t);s.absarc(0,0,R,A-t,A+t);s.closePath();add(g,k.ext(s,.012,k.mat('#1c5a5d',{roughness:.15,metalness:.4}),0),0,0,.05)}
  /* the notch at the top for the lens pin, and the small pin below */
  for(const s of[-1,1]){add(g,k.box(r(44),r(36),.06,SAT),s*r(36),cy(575),d-.2);add(g,k.cyl(r(14),.012,DSIL),s*r(38),cy(570),d-.138)}
  add(g,k.cyl(r(17),.04,DSIL),0,cy(1065),d-.02);
  /* arm with the boss for the stopper rubber */
  add(g,k.ext(rs([[cx(487),cy(500)],[cx(487),cy(455),.03],[cx(515),cy(372),.2],[cx(533),cy(350),.25],[cx(585),cy(350),.25],[cx(603),cy(372),.2],[cx(631),cy(455),.03],[cx(631),cy(500)]]),q2(75)-fp-.02,BODY,.03),0,0,.02);add(g,k.cyl(r(32),.012,HOLE),0,cy(408),q2(75)-fp);add(g,k.ring(r(34),r(30),.03,SAT),0,cy(408),q2(75)-fp);
  P('mount',add(fr,g,gz(533),gy(774),fp),{zoom:11});
  {const pt=[[803,830,6],[858,861,4],[893,880,14],[971,960,16],[971,978,14],[937,1045,14],[925,1047,8],[820,1022,8],[780,1003,6],[722,970,4],[758,930],[786,880]],c=[cx(865),cy(945)],s=rs(pt.map(([x,y,q])=>[cx(x)-c[0],cy(y)-c[1],(q||0)/PF])),z=q2(80)-fp;const q=new T.Group;q.add(k.ext(s,q2(36)-q2(80),SAT,.02));for(const[x,y]of[[823,885],[778,962]])add(q,scr(r(20),DSIL),cx(x)-c[0],cy(y)-c[1],q2(36)-q2(80));P('lenslever',add(fr,q,gz(533)+c[0],gy(774)+c[1],fp+z),{zoom:7})}}
 {const g=new T.Group,o=[430,375],a=(x,y,z)=>[(x-o[0])/PF,(o[1]-y)/PF,z],z1=q2(75)-fp;add(g,k.cyl(19/PF,.12,SIL),...a(378,396),0);add(g,k.ring(30/PF,17/PF,.09,RUB),...a(378,396),.03);g.add(tube([a(366,375,.3),a(400,352,.44),a(445,344,.46),a(495,362,.42),a(530,384,z1+.0)],.075,RUB));add(g,k.rbox(78/PF,52/PF,.1,.1,RUB,.02),...a(641,396,z1-.12));for(const x of[-14,6])add(g,k.box(.012,30/PF,.01,HOLE),...a(641+x,396,z1-.015));P('rubber',add(fr,g,gz(o[0]-26),gy(o[1]-8),fp),{zoom:7})}


 /* ===== rear: mm from the middle and from the base. Upper half from the straight view on page 17, lower half from page 6 with cam.py ===== */
 const rr=k.face(null,'rear',sx(FB)+W,0,0),BD=8.8/U,D=(x,y,o,z=0)=>add(rr,o,x/U,Y(y),z+.002),Q=(id,x,y,o,z=0,p={})=>P(id,D(x,y,o,z),{zoom:6,...p}),RS=(a,d,m,b)=>k.ext(rs(a.map(([x,y,r])=>[x/U,Y(y),(r||0)/U])),d,m,b);
 for(const x of[-35.3,35.4])for(const y of[134.1,7.8]){D(x,y,k.cyl(3.04/U,.01,SAT));D(x,y,k.ring(3.04/U,2.7/U,.012,HOLE),.004)}
 /* fan block: low plate with a rounded corner, then the grille with the cut corner */
 add(rr,RS([[-21.8,130.4,3.4],[42.6,130.4,3.4],[42.6,65.4,3],[-21.8,65.4,3]],3.7/U,BODY,.02));
 {const g=new T.Group,cx=10.4,cy=97.9,pt=e=>[[-21.8+e,65.4+e,2],[42.6-e,65.4+e,2],[42.6-e,130.4-e,3.2],[-6.2+e*.4,130.4-e,4],[-21.8+e,115+e*-.4,4]].map(([x,y,r])=>[(x-cx)/U,(y-cy)/U,r/U]);
  const rim=rs(pt(0));rim.holes.push(new T.Path(rs(pt(1.7)).getPoints(6)));add(g,k.ext(rs(pt(1.2)),.05,BLK,0),0,0,3.7/U);add(g,k.ext(rim,BD-3.7/U,COV,.03),0,0,3.7/U);
  add(g,k.cyl(13.5/U,.03,SAT,{seg:60}),0,0,3.7/U+.05);for(let i=0;i<7;i++){const a=i/7*2*A,b=k.box(.75,.36,.012,SAT);b.position.set(Math.cos(a)*1.02,Math.sin(a)*1.02,3.7/U+.07);b.rotation.z=a+.45;g.add(b)}
  add(g,k.box(4/U,61/U,.04,SAT),0,0,3.7/U+.1);
  /* bars: 6.7 mm apart, each with a sloping blade behind it */
  for(let i=0;i<9;i++){const y=(126.8-i*6.685-cy),L=y>18?-24.4+Math.max(0,(y-17)*1.0):-30.5;const x0=Math.max(-30.5,y+cy>115?-32.2+(y+cy-115)*1.02+1.7:-30.5),x1=30.5;add(g,k.box((x1-x0)/U,.8/U,.05,COV),(x0+x1)/2/U,y/U,BD-.05);const m=k.box((x1-x0)/U,.19,.02,BODY);m.rotation.x=-.75;add(g,m,(x0+x1)/2/U,(y-1.6)/U,BD-.14)}
  for(const[x,y]of[[25,25.2],[25,-25.2],[-25,-25.2]]){add(g,k.cyl(3.4/U,.12,BODY),x/U,y/U,BD-.14);add(g,scr(2/U,DSIL),x/U,y/U,BD-.02)}
  k.part('vents',add(rr,g,cx/U,Y(cy),0),{zoom:9})}
 {const g=new T.Group;add(g,k.rbox(3.4/U,9.2/U,.2,.03,SAT,.01));add(g,k.rbox(2.6/U,8.4/U,.012,.02,k.mat('#c9ccca',{roughness:.3}),.004),0,0,.2);Q('reartally',-24.8,127.8,g)}
 {const g=new T.Group;add(g,k.cyl(.3,.12,SAT));add(g,k.knob(5.6/U,.36,{mark:0,n:36,m:RUB}),0,0,.12);add(g,k.ring(3.55/U,3.4/U,.012,DSIL),0,0,.475);add(g,k.ring(2.05/U,1.9/U,.012,DSIL),0,0,.475);Q('menuknob',-34.1,121.5,g,0,{turn:1})}
 {const g=new T.Group;add(g,k.cyl(3.2/U,.05,SAT));add(g,k.cyl(2.6/U,.08,DSIL));const l=k.cyl(.055,.38,LEV,{top:.08});g.add(l);g.userData.lever=l;Q('display',-30.5,102.7,g)}
 /* printing that page 17 shows */
 D(-24.7,134.4,k.text('TALLY',{h:2.05/U,color:'#d5d8d6'}),.004); D(-30.1,108.1,k.text('DISPLAY',{h:2.05/U,color:'#d5d8d6'}),.004); D(-31.5,97.1,k.text('MENU',{h:2.05/U,color:'#d5d8d6'}),.004); D(-39.7,91.2,k.text('EXT',{h:2.05/U,color:'#d5d8d6'}),.004); D(-39.7,88.1,k.text('I/O',{h:2.05/U,color:'#d5d8d6'}),.004);
 for(const y of[105.1,102.6,100.1])D(-34.9,y,k.cyl(.55/U,.004,WH));
 {const ln=(x0,y0,x1,y1)=>{const a=(x1-x0)/U,b=(y1-y0)/U,m=k.box(Math.hypot(a,b),.022,.004,WH);m.rotation.z=Math.atan2(b,a);D((x0+x1)/2,(y0+y1)/2,m,.003)};ln(-37.4,114.8,-38.3,113.4);ln(-38.3,113.4,-38.3,100.1);ln(-38.3,100.1,-35,100.1)}
 {const g=new T.Group;const sh=(w,h,c)=>rs([[-w,-h+c,.12],[w,-h,.12],[w,h,.12],[-w,h-c,.12]]);add(g,k.ext(sh(.25,.47,.06),.29,SIL,.012),0,0,.02);add(g,k.ext(sh(.215,.43,.055),.012,BLK,0),0,0,.31);
  for(const[n,x]of[[5,.07],[4,-.07]])for(let i=0;i<n;i++){const y=(i-(n-1)/2)*.138;add(g,k.cyl(.026,.01,HOLE,{seg:12}),x,y,.325);add(g,k.ring(.036,.026,.006,GOLD),x,y,.325)}
  for(const s of[-1,1]){add(g,k.cyl(.146,.3,DSIL,{seg:6}),0,s*12.5/U,0);add(g,k.cyl(.05,.006,HOLE),0,s*12.5/U,.3)}Q('extio',-32.8,78.2,g)}
 const led=(c)=>{const g=new T.Group;add(g,k.ring(.09,.055,.03,SAT));add(g,k.cyl(.056,.036,k.mat(c,{roughness:.3})));return g};
 Q('refled',-29.2,58.5,led('#5f7a66'));Q('rcpled',-29.2,52.8,led('#5f7a66'));
 {const g=new T.Group;add(g,k.rbox(14/U,18/U,4.6/U,.03,SAT,.012));add(g,k.rbox(8.2/U,15.5/U,.01,.02,HOLE,0),0,0,4.6/U-.004);add(g,k.frame(6.4/U,14/U,.03,.03,.01,SIL),0,0,4.6/U);add(g,k.box(2.2/U,12/U,.02,WH),.05,0,4.6/U+.004);for(let i=0;i<4;i++)add(g,k.box(.012,.07,.01,GOLD),-.02,(i-1.5)*.13,4.6/U+.016);Q('usb',-36,39.8,g)}
 {const g=new T.Group;add(g,led('#5f7a66'),0,3.7/U,0);const w=new T.Group;add(w,k.cyl(.23,.03,SAT));add(w,k.cyl(.15,.05,HOLE));const l=k.cyl(.045,.26,LEV,{top:.07});add(w,l);g.userData.lever=l;add(g,w,0,-3.6/U,0);Q('campower',-37.3,23,g)}
 const BN=(h=.3)=>{const g=new T.Group;add(g,k.cyl(.35,.05,SAT));add(g,bnc(h),0,0,.04);return g};
 /* SDI 3 and 4 stand in a well under the grille, the others in round openings */
 add(rr,RS([[-24,64.5,2],[6.5,64.5,2],[6.5,31.8,.5],[-24,31.8,2]],.008,BLK,0),0,0,.004);for(const[x,y,w,h]of[[-24,48.2,.8,32.6],[6.5,48.2,.8,32.6],[-8.7,31.8,31,.8]])D(x,y,k.box(w/U,h/U,.03,SAT));
 {const g=new T.Group;add(g,BN(),-6.5/U,-6.5/U,0);add(g,BN(),6.5/U,6.5/U,0);Q('sdi34',-9.6,47.3,g,.01)}
 const well=(x,y)=>{D(x,y,k.cyl(7/U,.006,BLK,{seg:48}));D(x,y,k.ring(7.4/U,7/U,.02,SAT))};well(15.4,37.6);for(const y of[57,39,20.8])well(34.4,y);
 Q('glsync',15.4,37.6,BN());{const g=new T.Group;add(g,BN(),0,9/U,0);add(g,BN(),0,-9/U,0);Q('sdi12',34.4,48,g)}Q('sdimoni',34.4,20.8,BN());
 {const g=new T.Group;add(g,k.cyl(.36,.05,SAT));add(g,k.cyl(.3,.3,SIL));add(g,k.ring(.3,.25,.03,SIL),0,0,.3);add(g,k.cyl(.25,.01,BLK),0,0,.3);for(let i=0;i<8;i++){const a=A/2+(i-3.5)*.62,q=i>6?0:.16;add(g,k.cyl(.024,.05,GOLD,{seg:12}),Math.cos(a)*q,Math.sin(a)*q,.3)}Q('remote',16.6,56.6,g)}
 {const g=new T.Group;add(g,k.ring(.55,.45,.08,SAT));add(g,k.cyl(.45,.02,BLK));for(const[x,y]of[[-.17,.17],[.17,.17],[-.17,-.17],[.17,-.17]])add(g,k.cyl(.045,.12,SIL),x,y,.015);add(g,k.box(.08,.05,.08,SAT),0,.42,.02);Q('dcin',-15,18.6,g)}
 {const g=new T.Group;add(g,k.rbox(17/U,15/U,.03,.01,SAT,.008));add(g,k.rbox(13/U,12/U,.01,.01,PAN,0),0,0,.03);const s=rs([[-.27,-.24],[.27,-.24],[.27,.13],[.17,.13],[.17,.2],[.09,.2],[.09,.27],[-.09,.27],[-.09,.2],[-.17,.2],[-.17,.13],[-.27,.13]]);add(g,k.ext(s,.01,HOLE,0),0,0,.034);for(let i=0;i<8;i++)add(g,k.box(.018,.09,.008,GOLD),(i-3.5)*.055,-.18,.042);Q('lan',12.6,18.6,g)}

 /* ===== underside, page 9: pixels of that drawing, 9.366 for a millimetre, middle line at 573 ===== */
 {const g=new T.Group;g.rotation.x=A/2;g.position.set(0,Y(0),0);sc.add(g);const bz=q=>Z((573-q)/9.366),r=q=>q/9.366/U,B=(x,y,o,z=0)=>add(g,o,CX(x),bz(y),z+.002),S=(a,d,m)=>k.ext(rs(a.map(([x,y,q])=>[CX(x),bz(y),r(q||0)])),d,m,0);
  add(g,S([[275,283,12],[1752,283,12],[1752,861,12],[275,861,12]],.012,PAN),0,0,.002);add(g,S([[275,400],[360,400,20],[600,540,60],[600,606,60],[360,745,20],[275,745]],.006,COV),0,0,.014);add(g,S([[1050,424,10],[1613,424,10],[1613,684],[1576,721],[1050,721,10]],.006,COV),0,0,.014);
  for(const y of[133+27,1013-27])for(const x of[177,1798])B(x,y,k.box(.01,r(54),.006,HOLE));for(const y of[187,960])B(987,y,k.box(r(1621),.01,.006,HOLE));
  const ho=(x,y,a,b)=>{B(x,y,k.ring(r(a),r(b),.012,DSIL),.014);B(x,y,k.cyl(r(b),.004,HOLE),.014)},t=new T.Group;
  for(const[x,o]of[[374,46],[848,46]]){B(x,573,k.cyl(r(x>800?82:62),.008,SAT),.014);ho(x,573,x>800?62:52,o-3)}
  for(const s of[-1,1]){const y=q=>573+s*q;ho(347,y(121),20,15);
   const slot=(x0,a,x1,b,w)=>{const p=CX(x0),q=bz(y(a)),c=CX(x1),d=bz(y(b)),L=Math.hypot(c-p,d-q),m=k.ext(rs([[-L/2-r(w),-r(w),r(w)],[L/2+r(w),-r(w),r(w)],[L/2+r(w),r(w),r(w)],[-L/2-r(w),r(w),r(w)]]),.008,SAT,0);m.rotation.z=Math.atan2(d-q,c-p);add(g,m,(p+c)/2,(q+d)/2,.014)};
   slot(553,232,629,206,37);slot(1257,220,1386,231,39);ho(553,y(232),16,11);ho(629,y(206),21,16);ho(1257,y(220),21,16);ho(1386,y(231),16,11);
   for(const x of[1041,1602]){B(x,y(220),k.cyl(r(39),.008,SAT),.014);ho(x,y(220),21,16)}
   for(const x of[367,1659]){B(x,y(318),k.ring(r(25),r(22),.008,DSIL));B(x,y(318),scr(r(12)))}}
  for(const[x,a]of[[1014,25],[1675,37]]){B(x,573,k.ring(r(a),r(a-3),.008,DSIL),.014);B(x,573,scr(r(a>30?15:10)),.012)}B(1087,573,k.cyl(r(14),.004,HOLE),.02);B(1387,573,k.rbox(r(30),r(20),.004,r(9),HOLE,0),.02);B(504,573,k.rbox(r(47),r(36),.004,r(17),HOLE,0),.02);B(554,573,k.cyl(r(10),.004,HOLE),.02);
  const hit=k.box(X(158),Z(62),.004,k.mat('#000',{transparent:true,opacity:0,depthWrite:false}));B(987,573,hit,.03);P('tripod',g,{zoom:15,at:[0,Y(0),0],n:[0,-1,.35]})}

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
const MW={OPERATION:['For the camera operator: what the monitor shows, focus help, zebra and markers.',[18,23]],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job.',[18,24]],MAINTENANCE:['System settings and picture settings that rarely change.',[18,38]],FILE:['Saves and loads settings.',[18,46]],DIAGNOSIS:['Shows the condition of the camera.',[18,48]]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('See the menus','The camera has no viewfinder. Connect a monitor to SDI MONI and keep SDI MONI at VF, the factory setting.',[10,17,40],{go:'M10|2'}),
 how('Open the menu','Set DISPLAY/MENU from OFF to MENU. The page you used last appears. The first time, the list of the USER menu appears.',17,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU SEL knob in while you set DISPLAY/MENU from OFF to MENU. "TOP" appears at the top right. Turn the knob to put the pointer on TOP, then push.',17,{go:'act:top'}),
 how('Go to another page','Put the pointer left of the page number and push. It becomes a flashing "?". Turn to the page you want, then push again.',18),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',19),
 how('Pause a change','Set DISPLAY/MENU to OFF to hide the menu. Set it back to MENU to go on.',19),
 how('Return an item to standard','With the pointer on the item, hold the knob for 3 seconds.',19),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, RET goes back without a change, END saves and ESC brings back the old text.',19),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way. EDIT PAGE adds, removes and moves whole pages.',[19,20,21]),
 how('See the status screen','Set DISPLAY/MENU to DISPLAY and push the MENU SEL knob. The screen shows the video format, the signals on the SDI outputs, and the jobs of the lens buttons and EXT I/O pins.',17,{go:'act:status'}),
 how('Attach a lens','Take off the stopper rubber, push the lock lever up and take off the cap. Line up the lens pin with the notch at the top, insert the lens, and push the lever down while you support the lens. Connect the lens cable, clamp it, and put the stopper rubber back.',8),
 how('Set the back focus','Set the iris to manual and open it fully. Aim at a flange focal length chart about 3 metres away. Loosen the lock screw of the Ff ring. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',8,{k:'flange focal length'}),
 how('Show focus help','VF DETAIL sharpens edges on the monitor, and COLOR DETAIL colours them. FOCUS ASSIST shows a level indicator that is highest when the picture is sharp, and can mark the area it measures.',[12,13],{go:'03|0'}),
 how('Mark what is sharp in 4K','Turn on DYNAMIC FOCUS while you shoot in 4K. PEAK COLOR adds a colour to the places above THRESHOLD.',[14,15],{go:'04|0'}),
 how('See focus better in bright or hazy scenes','Turn on DYNAMIC CONTRAST. MODE chooses between the whole picture, bright parts, or a hazy picture.',15,{go:'11|0'}),
 how('Store and find focus marks','Use a serial lens. Turn on FOCUS POSITION METER, set NEAR LIMIT and FAR LIMIT, then focus and run a REG item on the FOCUS POSITION METER2 page. When focus reaches the mark, its name and a coloured frame appear.',14,{go:'06|4'}),
 how('Put the camera on a tripod','Fix the mounting plate of the tripod with two 3/8-inch screws, no deeper than 10 mm. Put the camera on the tripod and slide it forward along the groove until it clicks. Check it by moving it back and forth.',9),
 how('Save settings to a USB drive','Put a USB drive in USB. Use WRITE on the matching FILE page. READ brings the settings back.',[46,47,50],{go:'F02|8'}),
 how('Check four 4K cables','For four 2SI links, set DIAMOND MARKER to ON and show colour bars. OK appears in the bars when links 1 to 4 are in the right order.',42,{go:'M20|3',k:'2si diamond marker quad link check'})]},
{n:'Control connection',what:'Three ways to connect a remote panel or setup unit. After a change, turn all devices in the system off and on again.',p:[10,11,12],items:[
 how('LEGACY: a panel on the REMOTE connector','Connect the panel to REMOTE with a CCA-5 cable. CNS MODE stays at LEGACY, the factory setting.',[4,10,11],{go:'M16|0'}),
 how('BRIDGE: one panel on the network','Set CNS MODE to BRIDGE. Set IP ADDRESS, SUBNET MASK and, if needed, DEFAULT GATEWAY on the TCP/IP SETTING page. In the panel, enter the camera\'s address as the target address.',[10,11],{go:'M16|0',warn:'BRIDGE does not work with more than one camera.'}),
 how('MCS: several cameras on the network','Set CNS MODE to MCS, give each camera its own CCU NO, and set MASTER IP ADDRESS to the address of the master MSU. Then set the TCP/IP SETTING page, and set up the MSU or RCP.',[10,11],{go:'M16|1',warn:'One MSU must be the master. Set the other MSUs to client.'}),
 how('Control over a slow connection','TRANSPORT CONVERTER MODE on the SIMPLE PROTOCOL page changes the camera data for a CNA-1 adapter. Use a private network with at most 1 second delay one way and at least 100 kbps for each camera. The internet cannot be used.',12,{go:'M19|0'}),
 how('Get the tally over the network','Turn on TSL UMD. The camera then listens for TSL UMD V5.0 on UDP port 8900.',41,{go:'M18|0'}),
 how('Start again with the network settings','NETWORK ALL RESET puts pages M15 to M17 back to the factory settings.',[12,41],{go:'M17|0'})]},
{n:'SDI outputs',what:'What you can choose on the SDI OUT page. It depends on the OUTPUT FORMAT page. 12G, 6G, 3G and 1.5G are the speeds of the signal. 2SI and SQD are two ways to split a 4K picture over several cables.',p:[43,44,45],items:[
 how('4K at 59.94P or 50P, OETF not SDR','Factory setting: 4K/12G/HDR (one cable) with HD/3G-A/SDR, HD/3G-B/SDR or HD/1.5G/SDR on SDI 3 and 4, factory HD/3G-A/SDR. Or: 4K/3G-A/2SI/HDR (four cables) with 4K/3G-A/2SI/HDR on SDI 3 and 4. Or: 4K/3G-B/2SI/HDR (four cables) with 4K/3G-B/2SI/HDR on SDI 3 and 4. Or: 4K/3G-A/SQD/HDR (four cables) with 4K/3G-A/SQD/HDR on SDI 3 and 4. Or: 4K/3G-B/SQD/HDR (four cables) with 4K/3G-B/SQD/HDR on SDI 3 and 4.',43,{go:'M10|0'}),
 how('4K at 59.94P or 50P, SDR','Factory setting: 4K/12G/HDR (one cable) with HD/3G-A/SDR, HD/3G-B/SDR or HD/1.5G/SDR on SDI 3 and 4, factory HD/3G-A/SDR. Or: 4K/3G-A/2SI/HDR (four cables) with 4K/3G-A/2SI/SDR on SDI 3 and 4. Or: 4K/3G-B/2SI/HDR (four cables) with 4K/3G-B/2SI/SDR on SDI 3 and 4. Or: 4K/3G-A/SQD/SDR (four cables) with 4K/3G-A/SQD/SDR on SDI 3 and 4. Or: 4K/3G-B/SQD/HDR (four cables) with 4K/3G-B/SQD/SDR on SDI 3 and 4.',43,{go:'M10|0'}),
 how('4K at 29.97P, 25P, 23.98P or 24P, OETF not SDR','Factory setting: 4K/6G/HDR (one cable) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/3G-B/2SI/HDR (two cables) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/3G-B/SQD/HDR (two cables) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/1.5G/SQD/HDR (four cables) with 4K/1.5G/SQD/HDR on SDI 3 and 4.',43,{go:'M10|0'}),
 how('4K at 29.97P or 25P, SDR','Factory setting: 4K/6G/SDR (one cable) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/3G-B/2SI/HDR (two cables) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/3G-B/SQD/HDR (two cables) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/1.5G/SQD/HDR (four cables) with 4K/1.5G/SQD/HDR on SDI 3 and 4.',43,{go:'M10|0'}),
 how('4K at 23.98P or 24P, SDR','Factory setting: 4K/6G/SDR (one cable) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/3G-B/2SI/SDR (two cables) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/3G-B/SQD/HDR (two cables) with HD/1.5G/SDR on SDI 3 and 4. Or: 4K/1.5G/SQD/HDR (four cables) with 4K/1.5G/SQD/HDR on SDI 3 and 4.',43,{go:'M10|0'}),
 how('HD at 59.94P or 50P','Factory setting: HD/3G-A, HDR or SDR (one cable each) with HD/3G-A/SDR on SDI 3 and 4. Or: HD/3G-B, HDR or SDR (one cable each) with HD/3G-B/SDR on SDI 3 and 4.',44,{go:'M10|0'}),
 how('HD at 59.94i or 50i','Factory setting: HD/1.5G/SDR (one cable each) with HD/1.5G/SDR on SDI 3 and 4.',44,{go:'M10|0'}),
 how('HD at 29.97PsF, 25PsF, 23.98PsF or 24PsF','Factory setting: HD/1.5G, HDR or SDR (one cable each) with HD/1.5G/SDR on SDI 3 and 4.',44,{go:'M10|0'}),
 how('HD RGB 444','Factory setting: HD/3G-B/SDR (one cable each) with HD/1.5G/SDR on SDI 3 and 4.',44,{go:'M10|0'}),
 how('HD at 59.94P or 50P, 2x speed','Factory setting: HD/3G-A/HFR (two cables) with HD/3G-A/HFR on SDI 3 and 4. Or: HD/12G/HFR (one cable) with SDI 3 and 4 off. Or: HD/3G-B/HFR (two cables) with HD/3G-B/HFR on SDI 3 and 4.',44,{go:'M10|0'}),
 how('HD at 59.94P or 50P, 3x speed','Factory setting: HD/3G-A/HFR (three cables) with HD/3G-A/HFR on SDI 3 and 4. Or: HD/12G/HFR (one cable) with SDI 3 and 4 off. Or: HD/3G-B/HFR (three cables) with HD/3G-B/HFR on SDI 3 and 4.',44,{go:'M10|0'}),
 how('HD at 59.94P or 50P, 4x speed','HDR: factory setting HD/3G-A/HFR/HDR on four cables. Or HD/12G/HFR/HDR on one cable with SDI 3 and 4 off, or HD/3G-B/HFR/HDR on four cables. SDR: factory setting HD/12G/HFR/SDR on one cable with SDI 3 and 4 off. Or HD/3G-A/HFR/SDR or HD/3G-B/HFR/SDR on four cables.',44,{go:'M10|0'}),
 how('HD at 59.94P or 50P, 6x speed','Only HD/12G/HFR, on two cables: SDI 1 with links 1 to 4, and SDI 2 with links 5 and 6.',[44,45],{go:'M10|0'}),
 how('HD at 59.94i or 50i, 2x speed','Factory setting: HD/1.5G/HFR(i) (two cables) with HD/1.5G/HFR(i) on SDI 3 and 4. Or: HD/12G/HFR(i) (one cable) with SDI 3 and 4 off. Or: HD/3G-B/HFR(i) (one cable) with HD/3G-B/HFR(i) on SDI 3 and 4.',45,{go:'M10|0'}),
 how('HD at 59.94i or 50i, 3x speed','Factory setting: HD/1.5G/HFR(i) (three cables) with HD/1.5G/HFR(i) on SDI 3 and 4. Or: HD/12G/HFR(i) (one cable) with SDI 3 and 4 off.',45,{go:'M10|0'}),
 how('HD at 59.94i or 50i, 4x speed','Factory setting: HD/1.5G/HFR(i) (four cables) with HD/1.5G/HFR(i) on SDI 3 and 4. Or: HD/12G/HFR(i) (one cable) with SDI 3 and 4 off. Or: HD/3G-B/HFR(i) (two cables) with HD/3G-B/HFR(i) on SDI 3 and 4.',45,{go:'M10|0'}),
 how('HD at 59.94i or 50i, 6x speed','Factory setting: HD/3G-B/HFR(i) (three cables) with HD/3G-B/HFR(i) on SDI 3 and 4. Or: HD/12G/HFR(i) (one cable) with SDI 3 and 4 off.',45,{go:'M10|0'}),
 how('720 at 59.94P or 50P','Factory setting: HD/1.5G/SDR (one cable each) with HD/1.5G/SDR on SDI 3 and 4.',45,{go:'M10|0'}),
 how('Which cable is which: 4K on four cables','Links 1, 2, 3 and 4 are on SDI 1, 2, 3 and 4.',45),
 how('Which cable is which: 4K on two cables','Links 1 and 2 are on SDI 1, links 3 and 4 on SDI 2. SDI 3 and 4 give HD.',45),
 how('Which cable is which: 4K on one cable','SDI 1 and SDI 2 each carry the whole picture. SDI 3 and 4 give HD.',45),
 how('Which cable is which: HD','Every connector carries the whole picture.',45),
 how('Which cable is which: High speed on three cables','With 1.5G or 3G-A: links 1, 2 and 3 are on SDI 1, 2 and 3, and SDI 4 repeats link 2. With 3G-B at 6x: links 1/2, 3/4 and 5/6, and SDI 4 repeats 3/4. The manual shows this repeat in brackets.',45)]},
{n:'Options',what:'As standard the camera gives 1080-59.94i, 1080-50i, 720-59.94P and 720-50P. Software options add formats.',p:3,items:[
 how('HZC-DFR50','1080 at 59.94i, 50i, 59.94P and 50P with 2x speed. Not needed if HZC-HFR50 is installed.',3),
 how('HZC-HFR50','1080-59.94P and 50P, also at 2x, 3x, 4x and 6x speed, and 1080-59.94i and 50i at 2x speed.',3),
 how('HZC-PRV50','1080-59.94P and 50P.',3),
 how('HZC-PSF50','1080 at 29.97PsF, 25PsF, 24PsF and 23.98PsF.',3),
 how('HZC-UHD50','4K at 59.94P, 50P, 29.97P, 25P, 24P and 23.98P, and 1080-59.94P and 50P.',3),
 how('HZC-UG50','HD in RGB 4:4:4.',3),
 how('Letters at the end of an option name','M is valid for 30 days and W for 7 days. P is a portable licence for 365 days, only for HZC-UHD50 and HZC-HFR50. Without such a letter the licence does not expire.',3),
 how('Install an option','Put the install key on a USB drive and use READ on the OPTION KEY page.',42,{go:'M21|0'})]},
{n:'Messages',what:'Messages on the monitor. DISPLAY/MENU must be at DISPLAY or MENU to see them.',p:[49,50],items:[
 how('TEMP WARNING','The inside of the camera is far too hot.',49),how('FAN STOP','The built-in fan does not turn properly.',49),how('SET CORRECT SYSTEM DATE','The date and time are not set. Use the DATE page.',49,{go:'M13|0'}),
 how('OHB BLOCK NG!','Something is wrong in the optical block.',49),
 how('NO USB FLASH DRIVE','There is no USB drive in USB.',49),how('USB FLASH DRIVE ERROR','Something went wrong while the camera used the USB drive.',49),how('FORMAT ERROR!','The USB drive is not formatted. Use FAT16 or FAT32.',[49,50]),how('WRITE PROTECTED','The USB drive is write-protected.',49),
 how('FILE ERROR','Reading a file from the USB drive went wrong.',49),how('OTHER MODEL\'S FILE','The file comes from another camera model that does not match.',50),how('FILE NOT FOUND','The file is not on the USB drive.',50)]},
{n:'Specifications',what:'Main figures from the manual.',p:[51,52],items:[
 how('Size and weight','112 mm wide, 140 mm high and 206 mm long. About 2.4 kg for the camera alone.',[51,52]),
 how('Power','10.5 to 17 V DC, 8.2 A at most.',51),how('Temperature','Working: -20 to +45 °C. Storage: -20 to +60 °C.',51),
 how('Imager','Three 2/3-inch CMOS sensors with global shutter, for red, green and blue. A global shutter gives no rolling shutter distortion and no flash banding.',[3,51]),
 how('Sensitivity','F10.0 at 1080/59.94i and F11.0 at 1080/50i, at 2000 lux.',51),
 how('Noise and sharpness','Noise level -62 dB. 2000 TV lines in 4K, in the middle of the picture.',51),
 how('Filters inside','ND: clear, 1/4, 1/8, 1/16 and 1/64. Colour: cross, 3200K, 4300K and 6300K.',51,{go:'P20|0'}),
 how('Parts that wear out','The fan and the battery last about 5 years at room temperature, as a rough guide.',49)]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];
const url='https://www.broadcastrental.com/api/download-file/20563';
Guide({title:'Sony HDC-P50',maker:'Sony',intro:'Compact 4K box camera with a global shutter, for places where a full studio camera does not fit. Click any part to see what it does.',example:'nd filter',
 manual:{name:'HDC-P50 operating instructions (PDF)',url,date:'Sony, 2019, 5-001-751-12 (1), 52 pages. This copy is hosted by the rental company Broadcast Rental'},
 models:[{id:'p50',n:'HDC-P50'}],
 groups:[{id:'front',n:'Lens and front',zoom:9},{id:'ctl',n:'Rear switches and lamps',zoom:8},{id:'conn',n:'Rear connectors',zoom:8},{id:'body',n:'Body',zoom:10}],
 views:{three:{n:'Overview',az:-48,el:20,d:21,t:[-.6,-.4,0]},side:{n:'Side',az:0,el:4,d:20,t:[0,0,0]},front:{n:'Front',az:-90,el:3,d:15,t:[-5,0,0]},rear:{n:'Rear',az:90,el:3,d:15,t:[5,0,0]},right:{n:'Other side',az:180,el:4,d:20,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:20},under:{n:'Underside',az:0,el:-80,d:20}},
 center:[0,0,0],floor:Y(0)-.02,dist:22,controls,build:k=>build(k),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Turn the camera on',say:'power on, start, no power, aanzetten',steps:['Connect 10.5 to 17 V DC to DC IN, for example from an AC-DN10A adapter.','Set CAMERA POWER to the I mark. The indicator lights green.'],c:['dcin','campower'],p:7},
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Open PAINT > COLOR TEMP in the menu.','Raise MASTER for a brighter picture, or lower it for a darker one. It goes from -3 to 12 dB.','Or change the gain on the remote panel, if you use one.'],c:['menuknob','display'],go:'P03|6',p:33},
 {n:'Set the white balance',say:'awb, auto white, colours look wrong, blue picture, orange picture, witbalans',steps:['Choose the ND and CC filters for the light on the PAINT > OPTICAL FILTER page.','Open MAINTENANCE > AUTO SETUP and run AUTO WHITE.','To set it by colour temperature, use COLOR TEMP on the PAINT > COLOR TEMP page.'],c:['menuknob'],go:'M01|1',p:[33,37,38]},
 {n:'Set the black balance',say:'abb, auto black, black level, coloured shadows, zwartbalans',steps:['Open MAINTENANCE > AUTO SETUP.','Run AUTO BLACK.'],c:['menuknob'],go:'M01|0',p:38},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Open PAINT > OPTICAL FILTER. The camera has no filter knobs on the outside.','Set ND: 1 is clear, 2 is 1/4, 3 is 1/8, 4 is 1/16 and 5 is 1/64 ND.'],c:['menuknob'],go:'P20|0',p:37},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, daylight filter, cross filter, star filter, kleurfilter',steps:['Open PAINT > OPTICAL FILTER.','Set CC: A cross, B 3200K, C 4300K, D 6300K.'],c:['menuknob'],go:'P20|1',p:37},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Open PAINT > SHUTTER in the menu.','Set SHUTTER to ON and choose the speed next to it.'],c:['menuknob'],go:'P16|0',p:36},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, strepen',steps:['Open PAINT > SHUTTER.','Change ECS FREQ until the stripes are gone.'],c:['menuknob'],go:'P16|1',p:36},
 {n:'Reduce flicker at high speed',say:'flicker, led light, fluorescent, 50 hz, 60 hz, slow motion, knipperen',steps:['Choose a high speed format. FLICKER REDUCTION works only then.','Open PAINT > FLICKER REDUCTION and set REDUCTION to ON.','Set POWER LINE FREQUENCY to 50 or 60 for the mains in your country, and choose MODE STANDARD or ACM.'],c:['menuknob'],go:'P18|0',p:37},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Watch a monitor on SDI MONI, with SDI MONI at VF.','Open OPERATION > VF DETAIL, set it to ON and raise the percentage.','Set COLOR DETAIL to ON to give sharp edges a colour.','FOCUS ASSIST adds a level indicator. In 4K, DYNAMIC FOCUS marks what is really sharp.'],c:['sdimoni','menuknob'],go:'03|0',p:[12,13,14,15]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, exposure help',steps:['Open OPERATION > ZEBRA and set ZEBRA to ON.','Set the video level where the stripes start.','Watch the monitor on SDI MONI, with SDI MONI at VF.'],c:['sdimoni'],go:'08|0',p:[10,30]},
 {n:'Get a picture without any text on it',say:'clean feed, clean output, hide menu, text in picture, tekst uit',steps:['Set DISPLAY/MENU to OFF. Only the picture stays on SDI MONI.','Or set SDI MONI to MAIN for the camera picture.'],c:['sdimoni','display'],go:'act:off',p:[6,10]},
 {n:'Find out why the menu does not appear',say:'no menu, menu missing, menu not visible, geen menu',steps:['Look at a monitor on SDI MONI. SDI 1 to 4 are set on their own lines of the SDI OUT page.','Set DISPLAY/MENU to MENU.','SDI MONI must be at VF, the factory setting.'],c:['sdimoni','display'],go:'act:menu',p:[10,17,40]},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the MENU SEL knob in and set DISPLAY/MENU from OFF to MENU.','Move the pointer to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menuknob','display'],go:'act:top',p:17},
 {n:'Change the video format',say:'1080i, 1080p, 4k, uhd, 720p, 50p, 59.94p, resolution, beeldformaat',steps:['Open MAINTENANCE > OUTPUT FORMAT.','Set RESOLUTION and FREQUENCY.','A format that is missing from the list needs a software option. See Options below the menu.'],c:['menuknob'],go:'M09|1',p:[3,40]},
 {n:'Get 4K out of one cable',say:'12g, uhd output, 4k sdi, single link',steps:['Set RESOLUTION to 3840x2160 on MAINTENANCE > OUTPUT FORMAT. It needs the HZC-UHD50 option.','Keep SLOT1/2-OUT at the factory setting on the SDI OUT page: 4K/12G at 59.94P and 50P, 4K/6G at the lower rates.','Take the picture from SDI 1 or SDI 2. SDI 3 and 4 give HD.'],c:['sdi12','sdi34'],go:'M10|0',p:[3,43,45]},
 {n:'Connect a remote control panel',say:'rcp, msu, remote panel, paint box, bediening op afstand',steps:['With a cable: connect the panel to REMOTE with a CCA-5 cable. CNS MODE stays at LEGACY.','With a network: connect LAN, set CNS MODE to BRIDGE for one panel or MCS for several cameras, and set the TCP/IP SETTING page.','Turn all devices off and on again after you change CNS MODE. The RCP/MSU indicator lights when a panel is connected.'],c:['remote','lan','rcpled'],go:'M16|0',p:[7,10,11]},
 {n:'Set a fixed network address',say:'ip address, dhcp, subnet, netwerk, ip adres',steps:['Open MAINTENANCE > TCP/IP SETTING and set DHCP to OFF.','Enter IP ADDRESS, SUBNET MASK and, if needed, DEFAULT GATEWAY.','Run SET, and push again when SET OK? appears.'],c:['lan'],go:'M15|0',p:[11,41]},
 {n:'Sync the camera with the studio',say:'genlock, black burst, tri level, reference, jumping picture, synchroniseren',steps:['Connect the reference signal to GL/SYNC.','Keep IN/OUT at GENLOCK IN on MAINTENANCE > GL/SYNC.','The REF IN indicator is green when the camera is locked, and red when it is not.'],c:['glsync','refled'],go:'M11|0',p:[6,7,40]},
 {n:'Send sync to another camera',say:'sync out, master camera, sync generator',steps:['Open MAINTENANCE > GL/SYNC and set IN/OUT to HD-SYNC or SD-SYNC.','Connect GL/SYNC to the other device.'],c:['glsync'],go:'M11|0',p:[7,40,51]},
 {n:'Connect a microphone',say:'mic, audio, sound, microfoon, geluid',steps:['Connect it to pins 8 and 9 of EXT I/O. Pin 5 is ground.','Open OPERATION > EXT I/O and set PIN8 or PIN9 to MIC IN. The other pin follows.','Set MIC GAIN, and MIC +48V if the microphone needs it.','To put the sound on SDI, set EMB AUDIO to MIC on the SDI OUT page.'],c:['extio'],go:'15|3',p:[32,40,52]},
 {n:'Turn on the tally lamp',say:'red light, on air light, tally does not work, tally lamp aan',steps:['Open MAINTENANCE > CALL/TALLY.','Set FRONT TALLY and REAR TALLY to ON. BRIGHTNESS sets how bright each lamp is.','For a tally wire, set a pin of EXT I/O to R-TALLY IN or G-TALLY IN.','The front lamp does not work while the battery alarm is on.'],c:['tally','reartally','extio'],go:'M08|0',p:[6,32,40]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Run STORE, then choose a file number.','To use a look, only choose its number. STANDARD brings back the standard picture.'],c:['usb'],go:'P21|0',p:[38,46]},
 {n:'Turn on HDR or change its look',say:'hdr, hlg, s-log, sdr gain, live hdr, high dynamic range',steps:['Open MAINTENANCE > OUTPUT FORMAT and set OETF to HLG or S-LOG. HDR MODE then becomes LIVE HDR.','Choose a LOOK: Live, Mild or Natural. Natural works only with HLG.','Set SDR GAIN, the HDR knee and the clips on PAINT > HDR OPERATION.'],c:['menuknob'],go:'M09|3',p:[10,37,40]},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Open MAINTENANCE > OTHERS.','Set BARS to ON.'],c:['menuknob'],go:'M20|1',p:42},
 {n:'Make the fan quieter',say:'fan noise, loud fan, ventilator, stil',steps:['Open MAINTENANCE > OTHERS.','Set FAN MODE to AUTO2, the slow setting, or MIN.','Watch for TEMP WARNING on the monitor.'],c:['vents'],go:'M20|0',p:[42,49]},
 {n:'Set the date and time',say:'clock, time, set correct system date message, klok',steps:['Open the menus with TOP and go to MAINTENANCE > DATE.','Set DATE/TIME.'],c:['menuknob','display'],go:'M13|0',p:[41,49]}],
 menus:{frame:'menu.html',title:'Menus on the monitor',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 72 menu pages.',tabs},
 modelNote:'The 3D model follows Sony\'s dimension drawing (page 52): 112 mm wide, 140 mm high and 206 mm long, and the lens centre 54.5 mm above the base. The front and the side are measured from that drawing, the underside from page 9 and the upper half of the rear from page 17. The places on the lower half of the rear are worked out from the drawing on page 6.',
 unsure:['Which connector of each pair is SDI 1 or SDI 2, and SDI 3 or SDI 4. Sony points at each pair with one number.','The lower half of the rear can be about a millimetre off, because Sony shows it only at an angle.','The top. The manual says that it has screw holes in the same places as the underside, but its drawings show a plain top, so the model has none there.','The colours. The manual has only line drawings and we used no photo.','The fan blades behind the grille and the contacts inside the round connectors.'],
 gaps:['The manual shows the printing on the camera only around the rear tally lamp, the DISPLAY/MENU switch and EXT I/O. The model has no other printing.','The manual gives the numbers of the USER menu twice, and they differ. We follow the list on page 19, which has all eleven pages.','The drawing of VF DYNAMIC CONTRAST on page 15 has page number 08. The menu tables call it 11, and we follow the tables.','The words HOLIZONTAL and RIGT are typing errors in the manual. We write HORIZONTAL and RIGHT.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only some menu pages. The others are plain lists here.','How remote panels, setup units and the CNA-1 work is in their own manuals.'],
 sources:[]});
}
