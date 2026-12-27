/* Sony HDC-P1. Source: Operation Manual, 1st edition (revised 1), 4-170-168-02(1). Printed page = PDF page. */
{
const controls=[
/* lens and front */
{id:'tally',n:'Front tally lamp',g:'front',what:'Lights when someone presses CALL, or when a tally signal comes in at EXT I/O.',use:'You can fix the supplied number plate to it to show the camera number. The TALLY menu page sets it to OFF, LOW or HIGH.',warn:'It is OFF from the factory. It also stays dark while the battery alarm is working.',p:[8,25],go:'M06|0',k:'red light on air'},
{id:'lensconn',n:'LENS connector',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],use:'Hold the plug so that the triangle on it is at the top.',p:8},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place.',p:[8,10]},
{id:'rubber',n:'Lens mount safety rubber',g:'front',what:'Stops the lens from coming loose. Put it on after you attach a lens.',use:'Take it off the boss on the front before you remove the lens.',p:[8,10]},
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the notch at the top of the mount.',spec:[['Sensor','Three 2/3-type progressive CCDs, 1920 x 1080']],use:'After changing a lens, check the flange focal length. See "Set the back focus" under How to.',p:[10,14,30]},
{id:'lenslever',n:'Lens fixing lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the mount cap'],['Push down','Locks the lens']],warn:'Support the lens with your hand until the lever is down.',p:[8,10]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Move the lens fixing lever up to take it off.',warn:'Always fit the cap when there is no lens.',p:8},
{id:'cc',n:'CC filter knob',g:'front',what:'Turns the colour temperature filter wheel.',pos:[['A','Cross filter'],['B','3200K'],['C','4300K'],['D','6300K']],use:'It is the outer ring of the filter knob. With FILTER WHT MEM on, each position keeps its own white balance.',p:[8,26],go:'M21|1',k:'colour temperature filter cross star'},
{id:'nd',n:'ND filter knob',g:'front',what:'Turns the ND filter wheel. ND filters make the picture darker in bright light.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/16 ND'],['4','1/64 ND']],use:'It is the inner knob, in the middle of the CC filter ring.',p:8,k:'neutral density filter'},
/* rear: controls */
{id:'reartally',n:'Rear tally lamp',g:'ctl',what:'Lights when someone presses CALL, or when a tally signal comes in at EXT I/O. It is also the battery alarm.',pos:[['Flashing','The battery is getting low'],['Flashing fast','The battery is almost at its limit']],use:'The BATTERY ALARM page sets both voltages. To keep the lamp for tally only, set BATTERY ALARM to OFF there.',warn:'A call signal during the battery alarm makes this lamp go out. Change the battery.',p:[8,25,26],go:'M14|0',k:'low battery warning red light'},
{id:'display',n:'DISPLAY/MENU switch',g:'ctl',what:'Chooses what text appears on the monitor.',pos:[['DISPLAY','Camera settings, status and markers'],['OFF (a dot)','Only the picture'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the menu knob in while you switch to MENU.',p:[8,16],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'menuknob',n:'Menu knob',g:'ctl',what:'Moves through the menus on the monitor.',pos:[['Turn','Moves the pointer, or changes a value'],['Push','Selects, or confirms'],['Hold 3 seconds','Returns an item to the value in the reference file']],p:[8,16,17,18],k:'menu control knob rotary encoder',try:[['Open the menu','menu']]},
{id:'campower',n:'CAMERA POWER switch',g:'ctl',what:'Turns the camera on or off.',pos:[['I','On'],['Standby symbol','Off']],p:9,k:'on off power'},
{id:'powerled',n:'CAMERA POWER indicator',g:'ctl',what:'Lights green while the camera is on.',p:9},
{id:'netled',n:'NETWORK indicator',g:'ctl',what:'Shows the state of the network link.',pos:[['Lit','Connected to a remote panel or master setup unit'],['Flashing','It cannot connect properly'],['Off','No LAN cable, or the network is not set up']],p:9,go:'D04|0'},
{id:'msslot',n:'Memory Stick Duo slot and access lamp',g:'ctl',what:'Takes a Memory Stick Duo for saving and loading camera settings. The slot is behind the cap.',pos:[['Lamp green','A Memory Stick Duo is in the slot'],['Lamp red','The camera is reading or writing']],use:'Insert it with the label facing left until it clicks. Push it lightly to release it. Sony checked sizes up to 16 GB.',warn:'While the lamp is red, do not insert or remove the Memory Stick Duo, and do not turn off the camera. Only Duo size fits.',p:[9,29,30],go:'F02|8',k:'memory card save settings'},
{id:'mscap',n:'Memory Stick cap',g:'ctl',what:'Covers the Memory Stick Duo slot. Take it off before you insert one.',warn:'Do not pull it with too much force.',p:9},
/* rear: connectors */
{id:'extio',n:'EXT I/O connector',g:'conn',what:'Connects an outside device. Tally signals come in here.',spec:[['Connector','D-sub 15-pin, female']],p:8,k:'external tally gpio'},
{id:'remote',n:'REMOTE connector',g:'conn',what:'Takes an RM-B150 or RM-B750 remote unit, an RCP-700 or RCP-900 series panel, or an MSU-900 or MSU-950 master setup unit.',spec:[['Connector','8-pin']],use:'Set CNS MODE to LEGACY to control the camera through this connector.',p:[9,12],go:'M17|0',k:'rcp paint panel'},
{id:'lan',n:'LAN connector',g:'conn',what:'Connects the camera to a network, for remote control in BRIDGE or MCS mode.',spec:[['Connector','RJ-45, 8-pin'],['Speed','10BASE-T or 100BASE-TX'],['Cable','Shielded, category 5 or better']],p:[9,12,13],go:'M15|0',k:'ethernet network ip'},
{id:'dcin',n:'DC IN connector',g:'conn',what:'Powers the camera, for example from an AC-DN10 adaptor.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC'],['Power use','24 W, without accessories']],p:[9,30],k:'power battery'},
{id:'genlock',n:'GENLOCK connector',g:'conn',what:'Takes in a sync signal so the camera runs in step with other cameras.',spec:[['Connector','BNC'],['Signal','BB or 3-level sync']],warn:'The colour subcarrier of the VBS output does not lock to this signal.',p:9,go:'M12|0',k:'gen lock reference black burst tri-level'},
{id:'sdi1',n:'SDI 1 connector',g:'conn',what:'Digital picture output, HD-SDI or SD-SDI.',spec:[['Connector','BNC']],use:'It never shows menus, status text, markers, zebra or focus help, so it always gives a clean picture.',warn:'SDI 1 and SDI 2 always have the same HD or SD setting.',p:[9,12],go:'M10|0',k:'monitor clean output'},
{id:'sdi2',n:'SDI 2 connector',g:'conn',what:'Digital picture output, HD-SDI or SD-SDI, that can also show menus.',spec:[['Connector','BNC']],use:'At HD-SDI it can show menus, status text, markers, zebra and focus help. At SD-SDI it shows only menus and status text.',warn:'SDI 1 and SDI 2 always have the same HD or SD setting.',p:[9,12],go:'M10|0',k:'monitor viewfinder output'},
{id:'vbs',n:'VBS connector',g:'conn',what:'Analog SD video output. It can show menus and status text, but no markers, zebra or focus help.',spec:[['Connector','BNC']],warn:'Its colour subcarrier does not lock to an outside sync signal.',p:[9,25],go:'M09|0',k:'composite monitor output'},
/* body */
{id:'tripod',n:'Tripod screw holes',g:'body',what:'Two holes for 3/8-inch screws, to fix a tripod attachment adapter to the camera.',use:'For a 1/4-inch adapter you need Sony\'s conversion screws, part 4-170-419-02.',warn:'The screws may go no deeper than 10 mm. For a separately sold V shoe, use the four K4 x 8 screws that Sony names, and never more than 5 mm into the camera.',p:[10,11],k:'mount v shoe vct-14'},
{id:'vents',n:'Air vents',g:'body',what:'Openings for the built-in fan. The fan speed is on the OTHERS 1 page.',warn:'FAN STOP on the monitor means that the fan does not turn properly.',p:[8,26,29],go:'M20|0',k:'fan cooling noise'}
];

const U=20,PS=4.934,PF=4.95*U,X=m=>m/U,Y=m=>(m-65)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-1283)/PS),sy=q=>Y((668-q)/4.908); /* pixels on the side drawing, page 31 */
const gz=q=>Z((q-226)/4.977),gy=q=>Y((668-q)/4.908); /* pixels on the front drawing, lens centre 226,424 */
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

/* ===== housing: narrower top and bottom, wider middle ===== */
 const fr=k.face(null,'front',sx(825),0,0),F=(q,r,z,o)=>add(fr,o,gz(q),gy(r),z),FS=(p,d,m,b)=>k.ext(rs(p.map(([x,y,r])=>[gz(x),gy(y),(r||0)/PF])),d,m,b);
 const W=sx(1748)-sx(828),Rd=(x,y,w,h,r)=>[[x,y,r],[x+w,y,r],[x+w,y+h,r],[x,y+h,r]];
 add(fr,FS(Rd(20,30,412,638,30),W,BODY,.1),0,0,-W-.03);
 add(fr,FS(Rd(12,119,428,456,8),Math.abs(sx(1748)-sx(822)),COV,.04),0,0,sx(825)-sx(1748));
 /* seams that run round the housing */
 for(const x of[889,1688]){const g=k.face(null,'front',sx(x),0,0);for(const s of[-1,1]){add(g,k.box(.008,Y(111.9)-Y(18.9),.012,HOLE),s*2.152,(Y(111.9)+Y(18.9))/2,0);for(const[a,b]of[[111.9,124],[6,18.9]])add(g,k.box(.008,Y(b)-Y(a),.012,HOLE),s*2.072,(Y(a)+Y(b))/2,0)}for(const y of[130,0])add(g,k.box(3.5,.008,.012,HOLE),0,Y(y),0)}
 /* sides: six screws and thirteen slots on each */
 for(const s of[1,-1]){const S=s>0?L:R,z=s*(Z(41.4)+.004);for(const[x,y]of[[919,95],[1288,95],[1659,95],[919,602],[1288,602],[1659,602]]){S(sx(x),sy(y),z,k.ring(.135,.095,.012,SAT));S(sx(x),sy(y),z,scr(.09))}
  const v=k.group(null,0,0,0);for(let i=0;i<13;i++){const m=k.rbox(.085,.24,.012,.042,HOLE,0);add(v,m,(s>0?1:-1)*(sx(952+i*22.6)),sy(608),0)}P('vents',add(s>0?lf:right,v,0,0,Z(41.4)),{zoom:9,at:s>0?[sx(1087),sy(608),Z(41.4)]:null,n:s>0?[0,.1,1]:null})}

 /* ===== top and underside ===== */
 const tm=m=>X((820-1283)/PS+m),face2=(g,sg,y)=>{ /* mm behind the front and mm from the middle, measured in the perspective drawings */
  const H=[];for(const[x,z]of[[28.1,0],[80.5,1]]){const h=new T.Group;add(h,k.ring(.335,.27,.014,SAT));add(h,k.cyl(.27,.008,HOLE));add(h,k.ring(.262,.2,.01,DSIL),0,0,.0);H.push([h,tm(x),sg*Z(z)])}return H};
 const tp=Y(130)+.006;
 for(const[i,h]of face2(top,1).entries())P('tripod',add(top,h[0],h[1],h[2],tp),{zoom:8,n:[0,1,.25]});
 const vt=new T.Group,sl2=(x0,x1,z)=>add(vt,k.rbox(tm(x1)-tm(x0),.055,.01,.027,HOLE,0),(tm(x0)+tm(x1))/2,-Z(z),0);
 for(const s of[-1,1]){for(const z of[19.6,22.4])for(const[a,b]of[[25,46],[54,120.5],[128,153.5],[160,170]])sl2(a,b,s*(z-2.4));for(const z of[22.8,25.6,28.2])sl2(18,171.5,s*z);
  for(const[x,z]of[[22.8,15.4],[50,18.6],[124.2,18.6],[157,18.6]])add(top,scr(.085),tm(x),s*Z(z),tp)}
 P('vents',add(top,vt,0,0,tp),{zoom:10,at:[tm(100),Y(130),Z(25)],n:[0,1,.4]});
 add(top,k.ext(rs([[tm(115),Z(-13.4)],[tm(158),Z(-13.4)],[tm(164),Z(-13.4),.1],[tm(164),Z(13.4),.1],[tm(121),Z(13.4)],[tm(115),Z(8)]]),.01,PAN,0),0,0,tp-.002);
 add(top,k.cyl(.11,.008,HOLE),tm(40.8),0,tp);add(top,k.cyl(.055,.008,HOLE),tm(45.6),Z(1.6),tp);
 add(top,k.rbox(.42,.22,.008,.1,PAN,0),tm(45.3),-Z(8.3),tp);add(top,k.rbox(.3,.12,.01,.06,SAT,0),tm(45.3),-Z(8.3),tp);
 add(top,scr(.07),tm(168.4),0,tp);for(const s of[-1,1])add(top,k.cyl(.06,.008,HOLE),tm(41.4),s*Z(37),tp);
 /* underside: only the two screw holes are known from the text */
 const bt=k.face(null,'bottom',0,Y(0)-.006,0);for(const h of face2(bt,1))P('tripod',add(bt,h[0],h[1],0,0),{zoom:8,n:[0,-1,.35]});

 /* ===== front ===== */
 const f0=-.025,fs=.03;
 for(const[x,y]of[[53,62],[397,62],[53,635],[397,635]]){F(x,y,f0,k.ring(20/PF,15/PF,.012,SAT));F(x,y,f0,k.cyl(15/PF,.01,HOLE));F(x,y,f0+.002,k.ring(9/PF,5/PF,.012,DSIL))}
 add(fr,FS([[24,30,30],[74,30],[74,76,6],[66,81,4],[24,81]],.02,SAT,.002),0,0,f0-.018);
 add(fr,FS([[292,48,4],[374,48,4],[374,118,4],[300,118],[292,109]],.02,PAN,.006),0,0,f0-.004);
 {const g=new T.Group,o=[gz(226),gy(93)],q=(p,d,m,b)=>{const e=FS(p,d,m,b);e.position.set(-o[0],-o[1],0);return e};g.add(q(Rd(170,36,112,119,12),.4,BODY,.05));add(g,FS(Rd(183,40,86,88,6),.05,SAT,.02),-o[0],-o[1],.39);add(g,FS(Rd(190,46,72,74,3),.03,k.mat('#c9ccca',{roughness:.3}),.01),-o[0],-o[1],.42);P('tally',add(fr,g,o[0],o[1],f0),{zoom:7})}
 P('lensconn',(()=>{const g=new T.Group;add(g,k.cyl(38/PF,.16,SAT,{top:36/PF}));add(g,hir(32/PF,'12'),0,0,.16);return F(85,125,f0,g)})(),{zoom:6});
 {const g=new T.Group;add(g,k.rbox(70/PF,68/PF,.05,.02,SAT,.008));for(const x of[-24,10]){add(g,k.rbox(26/PF,64/PF,.34,.03,SAT,.012),x/PF,0,.03);add(g,k.cyl(.065,.012,HOLE),x/PF,0,.372)}for(const s of[-1,1])add(g,k.rbox(.035,64/PF,.26,.01,RUB,.004),(s*17-7)/PF,0,.1);add(g,k.cyl(11/PF,.03,DSIL),15/PF+.08,0,.05);P('lensclamp',F(50,236,fs,g),{zoom:6})}
 for(const x of[172,190,208,243,261,279])F(x,201,fs-.002,k.rbox(12/PF,74/PF,.014,.03,HOLE,0));
 for(const[x,y,r]of[[338,248,11],[407,288,11],[43,292,14],[34,524,11],[338,601,11],[407,592,11]]){const f=y>575?f0:fs;F(x,y,f,k.cyl(r/PF,.05,SAT));F(x,y,f+.05,k.cyl(r*.5/PF,.004,HOLE))}
 for(const[a,b]of[[85,210],[242,366]]){F((a+b)/2,635,f0,k.rbox((b-a)/PF,20/PF,.012,.03,SAT,0));for(const s of[-1,1])F((a+b)/2+s*31,635,f0+.006,k.rbox(56/PF,12/PF,.012,.015,HOLE,0))}
 /* lens mount: flange with four ears, ring, bayonet and the optical block behind it */
 {const g=new T.Group,r=q=>q/PF,cx=q=>(q-226)/PF,cy=q=>(424-q)/PF;add(g,k.cyl(r(195),.1,BODY,{seg:90}));for(const[x,y]of[[92,292],[358,292],[92,557],[358,557]]){add(g,k.cyl(r(26),.1,BODY),cx(x),cy(y),0);add(g,scr(r(14),SIL),cx(x),cy(y),.1)}
  const d=.62;add(g,k.ring(r(172),r(146),d,SAT));add(g,k.ring(r(174),r(168),.05,BODY),0,0,d-.12);add(g,k.ring(r(146),r(103),.12,BLK),0,0,0);
  for(const c of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,r(147),c-.52,c+.52);s.absarc(0,0,r(126),c+.52,c-.52,true);add(g,k.ext(s,.09,SIL,.008),0,0,d-.13)}
  add(g,k.ring(r(103),r(78),.22,SAT),0,0,0);for(const[x,y]of[[149,381],[301,381],[225,514]])add(g,k.cyl(r(5),.01,DSIL),cx(x),cy(y),.22);add(g,k.cyl(r(78),.02,BLK),0,0,.06);
  {const s=new T.Shape,a=-.35,q=r(78);s.absarc(0,0,q,a+0,A-a);s.closePath();add(g,k.ext(s,.012,k.mat('#1c6d6b',{roughness:.2,metalness:.3}),0),0,0,.08);add(g,k.box(r(70),r(46),.012,k.mat('#153236',{roughness:.1,metalness:.6})),0,-r(49),.08)}
  add(g,k.box(r(62),r(26),.05,BLK),0,r(118),.12);
  /* arm with the boss for the safety rubber */
  {const e=k.ext(rs([[cx(186),cy(258),0],[cx(190),cy(236),.05],[cx(207),cy(190),.1],[cx(244),cy(190),.1],[cx(262),cy(236),.05],[cx(266),cy(258),0]]),.44,BODY,.02);add(g,e,0,0,.05);add(g,k.cyl(r(17),.06,SAT),cx(225),cy(216),.5);add(g,k.cyl(r(9),.004,HOLE),cx(225),cy(216),.56)}
  P('mount',add(fr,g,gz(226),gy(424),fs),{zoom:11});
  /* fixing lever */
  {const s=new T.Shape,a0=-.98,a1=-.32;s.absarc(0,0,r(133),a0,a1);s.lineTo(Math.cos(a1)*r(184),Math.sin(a1)*r(184));s.lineTo(Math.cos((a0+a1)/2)*r(196),Math.sin((a0+a1)/2)*r(196));s.lineTo(Math.cos(a0)*r(186),Math.sin(a0)*r(186));s.closePath();const q=new T.Group,c=[Math.cos(-.65)*r(160),Math.sin(-.65)*r(160)];const e=k.ext(s,.09,SAT,.012);e.position.set(-c[0],-c[1],0);q.add(e);for(const t of[-.45,-.8])add(q,scr(.055,DSIL),Math.cos(t)*r(146)-c[0],Math.sin(t)*r(146)-c[1],.1);P('lenslever',add(fr,q,gz(226)+c[0],gy(424)+c[1],fs+.63),{zoom:7})}}
 {const g=new T.Group,a=[(128-176)/PF,(189-162)/PF],b=[(225-176)/PF,(189-216)/PF];add(g,k.ring(15/PF,6/PF,.06,RUB),a[0],a[1],.05);add(g,k.cyl(6/PF,.09,SIL),a[0],a[1],.03);const v=new T.Vector3;const t=tube([[a[0]+.1,a[1]-.07,.08],[-.05,.02,.14],[b[0]-.2,b[1]+.06,.45],[b[0]-.08,b[1]+.02,.56]],.045,RUB);g.add(t);add(g,k.ring(18/PF,9/PF,.05,RUB),b[0],b[1],.555);P('rubber',F(176,189,fs,g),{zoom:7})}
 {const g=new T.Group;add(g,k.cyl(46/PF,.18,SAT));add(g,k.cyl(53/PF,.3,RUB,{seg:64,top:51.5/PF}),0,0,.14);P('cc',F(382,180,fs,g),{zoom:6,turn:1});const h=new T.Group;add(h,k.cyl(30/PF,.14,SAT));add(h,k.cyl(38/PF,.24,RUB,{seg:64,top:36.5/PF}),0,0,.1);P('nd',F(382,180,fs+.44,h),{zoom:6,turn:1})}

 /* ===== rear: places from the perspective drawing, mm from the middle and from the base ===== */
 const rr=k.face(null,'rear',sx(1748),0,0),r0=.005,Q=(id,x,y,o,p={})=>P(id,add(rr,o,x/U,Y(y),r0),{zoom:6,...p}),D=(x,y,o,z=0)=>add(rr,o,x/U,Y(y),r0+z);
 for(const x of[-35,35])for(const y of[123.6,6.4]){D(x,y,k.ring(.2,.15,.012,SAT));D(x,y,k.cyl(.15,.01,HOLE));D(x,y,k.ring(.09,.05,.014,DSIL))}
 {const pts=[[1736,119,4],[1784,121,4],[1806,134,16],[1806,560,16],[1784,574,4],[1736,575,4]],hole=(a,b)=>new T.Path(rs(SP([[1751,a,8],[1779,a,8],[1779,b,8],[1751,b,8]])).getPoints(6));
  for(const s of[1,-1]){const o=rs(SP(pts));o.holes.push(hole(156,540));add(sc,k.ext(o,Z(5.4),COV,.02),0,0,s>0?Z(37.4):Z(-42.8));if(s>0)add(sc,k.box(sx(1780)-sx(1750),sy(333)-sy(363),Z(3),COV),(sx(1780)+sx(1750))/2,sy(348),Z(39))}}
 {const g=new T.Group;add(g,k.frame(.62,.2,.025,.02,.03,SAT));add(g,k.rbox(.56,.14,.02,.02,k.mat('#c9ccca',{roughness:.3}),.004));Q('reartally',-22.5,121,g)}
 {const g=new T.Group;add(g,k.cyl(.2,.05,SAT));add(g,k.cyl(.15,.06,DSIL));const l=k.cyl(.055,.36,LEV,{top:.075});g.add(l);g.userData.lever=l;Q('display',-30,108,g)}
 {const g=new T.Group;add(g,k.cyl(.27,.06,SAT));add(g,k.cyl(.22,.1,DSIL));add(g,k.knob(.185,.34,{mark:0,n:30,m:RUB}),0,0,.05);Q('menuknob',-15.2,108.6,g,{turn:1})}
 /* EXT I/O: upright D-sub with 15 sockets, long side to the right */
 {const g=new T.Group;add(g,k.rbox(.56,1.62,.03,.05,DSIL,.008));const sh=(w,h,c)=>rs([[-w,-h+c,.08],[w,-h,.08],[w,h,.08],[-w,h-c,.08]]);add(g,k.ext(sh(.24,.64,.07),.27,SIL,.012),0,0,.02);add(g,k.ext(sh(.205,.6,.065),.012,BLK,0),0,0,.295);
  for(let i=0;i<8;i++)add(g,k.cyl(.026,.01,HOLE,{seg:12}),.075,(i-3.5)*.138,.306);for(let i=0;i<8;i++)add(g,k.ring(.036,.026,.006,GOLD),.075,(i-3.5)*.138,.306);for(let i=0;i<7;i++){add(g,k.cyl(.026,.01,HOLE,{seg:12}),-.075,(i-3)*.138,.306);add(g,k.ring(.036,.026,.006,GOLD),-.075,(i-3)*.138,.306)}
  for(const s of[-1,1]){add(g,k.cyl(.15,.3,DSIL,{seg:6}),0,s*.9,0);add(g,k.cyl(.07,.006,HOLE),0,s*.9,.3)}Q('extio',-17.8,75.6,g)}
 {const g=new T.Group;add(g,k.cyl(.35,.1,SAT));add(g,hir(.32,'8'),0,0,.1);Q('remote',-17.9,42,g)}
 {const g=new T.Group;add(g,k.frame(.75,.77,.05,.04,.03,SIL));add(g,k.rbox(.68,.7,.012,.02,SAT,0));const s=rs([[-.22,-.29],[.12,-.29],[.12,-.2],[.19,-.2],[.19,-.1],[.26,-.1],[.26,.1],[.19,.1],[.19,.2],[.12,.2],[.12,.29],[-.22,.29]]);add(g,k.ext(s,.01,HOLE,0),0,0,.014);for(let i=0;i<8;i++)add(g,k.box(.09,.018,.008,GOLD),-.17,(i-3.5)*.055,.024);Q('lan',1.2,58.8,g)}
 for(const y of[64,53.9])D(12.1,y,scr(.075));for(const[x,y]of[[-23,49.5],[-12.5,35.1]])D(x,y,scr(.075));
 const led=(c,e)=>{const g=new T.Group;add(g,k.ring(.075,.05,.02,SAT));add(g,k.cyl(.052,.025,k.mat(c,{roughness:.3})));return g};
 Q('netled',8.2,77.9,led('#5f7a66'));Q('msslot',9.8,37.3,led('#5f7a66'));Q('powerled',-31.9,30.7,led('#5f7a66'));
 {const g=new T.Group;add(g,k.rbox(.2,.36,.016,.09,SAT,.004));add(g,k.rbox(.13,.28,.02,.06,HOLE,0));const l=k.cyl(.04,.2,LEV,{top:.055});add(g,l,0,0,.0);g.userData.lever=l;Q('campower',-32,19.1,g)}
 D(-5.7,18.7,k.rbox(40/U,23.8/U,.03,.05,PAN,.008));
 for(const[x,y]of[[-1.8,26.8],[-22.6,10.3]])D(x,y,scr(.075),.03);
 {const g=new T.Group;add(g,k.ring(.52,.42,.22,SAT));add(g,k.cyl(.42,.02,BLK));for(const[x,y]of[[-.17,.17],[.17,.17],[-.17,-.17],[.17,-.17]])add(g,k.cyl(.045,.19,SIL),x,y,.015);add(g,k.box(.08,.05,.18,SAT),0,.4,.02);P('dcin',add(rr,g,-11/U,Y(18.6),r0+.03),{zoom:6.5})}
 {const g=new T.Group;add(g,k.rbox(.5,1.14,.05,.06,SAT,.01));add(g,k.rbox(.4,1.0,.24,.1,RUB,.04),.0,0,.04);add(g,k.rbox(.06,.5,.02,.01,BLK,.003),.2,0,.2);P('mscap',add(rr,g,6.7/U,Y(18.1),r0+.03),{zoom:6})}
 /* fan grille */
 {const g=new T.Group;add(g,k.rbox(37.2/U,35.7/U,.012,.06,BLK,0));add(g,k.ring(.72,.68,.01,SAT),0,0,.012);add(g,k.cyl(.24,.012,SAT),0,0,.012);for(let i=0;i<5;i++){const b=k.box(.44,.07,.008,SAT),a=i/5*2*A;b.position.set(Math.cos(a)*.44,Math.sin(a)*.44,.014);b.rotation.z=a+.4;g.add(b)}for(let i=0;i<9;i++)add(g,k.box(37.2/U,.075,.06,BODY),0,(i-4)*.223-.0,.01);for(const s of[-1,1])add(g,k.box(.07,35.7/U,.06,BODY),s*.93,0,.01);Q('vents',12,104.6,g,{zoom:7})}
 /* the four BNC connectors on their strip */
 D(26.1,50.4,k.rbox(15/U,72/U,.02,.2,SAT,.004));
 for(const[id,y]of[['genlock',78.6],['sdi1',59.6],['sdi2',41],['vbs',22.1]])Q(id,26.1,y,(()=>{const g=new T.Group;add(g,k.cyl(.31,.05,SAT));add(g,bnc(.3),0,0,.04);return g})());

 /* lens mount cap, lying in front of the camera */
 {const g=new T.Group,q=172/PF;add(g,k.cyl(q*.9,.16,SAT,{seg:80}));add(g,k.ring(q*.9,q*.78,.06,BLK),0,0,.16);for(const a of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,q*1.03,a-.42,a+.42);s.absarc(0,0,q*.86,a+.42,a-.42,true);add(g,k.ext(s,.1,SAT,.015),0,0,.02)}add(g,k.cyl(.17,.2,SAT),0,0,.16);{const s=new T.Shape;s.moveTo(-.07,0);s.lineTo(.07,0);s.lineTo(0,.12);s.closePath();add(g,k.ext(s,.006,WH,0),0,q*.66,.162)}P('cap',add(top,g,X(-152),Z(30),Y(0)),{zoom:10})}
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
const MW={OPERATION:['For the camera operator: what the monitor shows, focus help, zebra and markers.',[17,20]],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job.',[17,22]],MAINTENANCE:['System settings and picture settings that rarely change.',[17,24]],FILE:['Saves and loads settings.',[17,27]],DIAGNOSIS:['Shows the condition of the camera.',[17,28]]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('See the menus','The camera has no viewfinder. Connect a monitor to SDI 2 or VBS. SDI 1 never shows menus.',[9,16]),
 how('Open the menu','Set DISPLAY/MENU to MENU. The page you used last appears. The first time, the list of the USER menu appears.',16,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the menu knob in while you set DISPLAY/MENU to MENU. "TOP" appears at the top right. Turn the knob to put the pointer on TOP, then push.',16,{go:'act:top'}),
 how('Hide TOP again','Turn the camera off and on.',17),
 how('Go to another page','Put the pointer left of the page number and push. It becomes a flashing "?". Turn to the page you want, then push again.',17),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',17),
 how('Pause a change','Set DISPLAY/MENU to OFF to hide the menu. Set it back to MENU to go on.',17),
 how('Return an item to standard','With the pointer on the item, hold the knob for 3 seconds. The value from the reference file comes back. If 10 SEC CLEAR is on, holding for another 10 seconds brings back the default.',18),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, RET goes back without a change, END saves and ESC cancels.',[17,18]),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way. EDIT PAGE adds, removes and moves whole pages.',[18,19,20]),
 how('Set the clock','Open MAINTENANCE > DATE. Turn to change a number and push to go to the next one. Do this the first time you use the camera.',12,{go:'M13|0'}),
 how('Attach a lens','Take off the safety rubber, push the fixing lever up and take off the cap. Line up the lens pin with the notch at the top, insert the lens, and push the lever down while you support the lens. Connect the lens cable, clamp it, and put the safety rubber back.',10),
 how('Set the back focus','Set the iris to manual and open it fully. Aim at a flange focal length chart about 3 metres away. Loosen the lock screw of the Ff ring. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',14,{k:'flange focal length'}),
 how('Show focus help','Connect a monitor to SDI 2 and set SDI OUT to HD-SDI. VF DETAIL sharpens edges, and COLOR DETAIL colours them. FOCUS ASSIST shows a level bar that is highest when the picture is sharp, or the area it measures.',[14,15,16],{go:'04|0',warn:'The level bar and the effect area marker cannot show together, and neither can the area marker and the aspect safety marker. The last one you turned on wins.'}),
 how('Choose HD or SD for the SDI outputs','Open MAINTENANCE > SDI OUT and set OUTPUT to HD-SDI or SD-SDI. It counts for both SDI connectors.',12,{go:'M10|0'}),
 how('Put the camera on a tripod','Fix a tripod attachment adapter to the camera with two 3/8-inch screws. They may go no deeper than 10 mm. Put the camera on the tripod and slide it forward along the groove until it clicks.',10),
 how('Use a V shoe and a VCT-14','Fix the V shoe, Sony part A-8279-993-C, with four K4 x 8 screws. Fix the VCT-14 to the tripod. Slide the camera forward along its groove until it clicks. To take it off, hold the red button and pull the lever.',11,{warn:'Choose a hole in the adaptor that suits the weight, or the camera can fall. Do not use screws that go 5 mm or more into the camera.'}),
 how('Save settings to a Memory Stick Duo','Take off the cap and insert the Memory Stick Duo with its label facing left until it clicks. The lamp goes red, then green. Use WRITE on the matching FILE page. READ brings the settings back.',[27,30],{go:'F02|8'}),
 how('Take out a Memory Stick Duo','Check that the lamp is not red. Push the Memory Stick Duo in lightly to release it.',30)]},
{n:'Remote control',what:'Three ways to control the camera from a remote panel or master setup unit. After a change, turn every device in the system off and on.',p:[12,13,14],items:[
 how('LEGACY mode','For a panel on the REMOTE connector. Set CNS MODE to LEGACY, the factory setting. Use it too when the camera itself has no LAN cable.',12,{go:'M17|0'}),
 how('BRIDGE mode','For one panel and one camera over the LAN. Set CNS MODE to BRIDGE, then fill in TCP/IP SETTING and LAN SETTINGS. Set the camera\'s address as the target address on the panel.',[12,13],{go:'M17|0',warn:'BRIDGE does not work with several cameras.'}),
 how('MCS mode','For several cameras on a network. One master setup unit must be the master. Set CNS MODE to MCS, give CCU NO a number that nothing else in the system uses, fill in MASTER IP ADDRESS, then set TCP/IP SETTING and LAN SETTINGS.',[12,13],{go:'M17|0'}),
 how('When a panel uses both cable types','If the panel is on the camera with a CCA-5 cable and on the rest by LAN, use LEGACY. If it is on the camera by LAN and on the rest with a CCA cable, use MCS.',13),
 how('Start the network settings again','NETWORK ALL RESET on the NETWORK RESET page brings pages M15 to M17 back to their first state.',[14,26],{go:'M18|0'})]},
{n:'What each output shows',what:'Which outputs can show menus and other texts. The setting on the SDI OUT page counts for both SDI connectors.',p:9,items:[
 how('SDI 1, HD or SD','Only the clean picture. No menus, status text, markers, zebra or focus help.',9),
 how('SDI 2 at HD-SDI','Menus and status text follow the DISPLAY/MENU switch. Markers, zebra and focus help appear when you turn them on in the OPERATION menu.',9,{go:'M10|0'}),
 how('SDI 2 at SD-SDI','Menus and status text only.',9),how('VBS','Menus and status text only.',9)]},
{n:'Messages',what:'Messages on the monitor. DISPLAY/MENU must be at DISPLAY or MENU to see them.',p:29,items:[
 how('TEMP WARNING','The inside of the camera is far too hot.',29),how('FAN STOP','The built-in fan does not turn properly.',29),how('SET SYSTEM CLOCK','The date and time are not set. Use the DATE page.',29,{go:'M13|0'}),
 how('OHB BLOCK NG!','Something is wrong in the optical block.',29),
 how('MSU RPN BUSY','You tried a pixel correction from the camera menu while an outside device controls the camera. Ask a Sony technician.',29),
 how('VF RPN BUSY','You tried a pixel correction from an outside device while the camera menu controls the camera. Ask a Sony technician.',29),
 how('NO MEMORY STICK','There is no Memory Stick Duo in the slot.',29),how('MEMORY STICK ERROR','Something went wrong while the camera used the Memory Stick Duo.',29),how('MEMORY STICK LOCKED','The Memory Stick Duo is write-protected. Check its LOCK switch.',[29,30]),
 how('FORMAT ERROR!','The Memory Stick Duo is not formatted. M.S. FORMAT on the FILE CLEAR page formats it, which erases it.',[28,29],{go:'F06|7'}),how('FILE ERROR','Reading a file from the Memory Stick Duo went wrong.',29),how('OTHER MODEL\'S FILE','The file comes from another camera model that does not match.',29),how('FILE NOT FOUND','The file is not on the Memory Stick Duo.',29)]},
{n:'Specifications',what:'Main figures from the manual.',p:[30,31],items:[
 how('Size and weight','86 mm wide, 130 mm high and 212 mm long. About 1.7 kg for the camera alone.',[30,31]),
 how('Power','10.5 to 17 V DC, 24 W without accessories.',30),how('Working temperature','-20 to +45 °C.',30),
 how('Imager','Three 2/3-type progressive scan CCDs, one each for red, green and blue, 1920 x 1080.',30),
 how('Sensitivity','F10 at 59.94 Hz and F11 at 50 Hz, at 2000 lux.',30),
 how('Picture formats','1080 at 59.94i or 50i, and 720 at 59.94P or 50P.',25,{go:'M07|1'})]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];
const url='https://www.adorama.com/col/productManuals/SOHDCP1.pdf';
Guide({title:'Sony HDC-P1',maker:'Sony',intro:'Compact box camera for places where a full studio camera does not fit. Click any part to see what it does.',example:'white balance',
 manual:{name:'HDC-P1 operation manual (PDF)',url,date:'Sony, 2009, 1st edition (revised 1), 4-170-168-02(1). This copy is hosted by Adorama'},
 models:[{id:'p1',n:'HDC-P1'}],
 groups:[{id:'front',n:'Lens and front',zoom:8},{id:'ctl',n:'Rear switches and lamps',zoom:7},{id:'conn',n:'Rear connectors',zoom:7},{id:'body',n:'Body',zoom:9}],
 views:{three:{n:'Overview',az:-48,el:20,d:20,t:[-.6,-.4,0]},side:{n:'Side',az:0,el:4,d:19,t:[0,0,0]},front:{n:'Front',az:-90,el:3,d:14,t:[-5,0,0]},rear:{n:'Rear',az:90,el:3,d:14,t:[5,0,0]},right:{n:'Other side',az:180,el:4,d:19,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:19}},
 center:[0,0,0],floor:Y(0)-.02,dist:21,controls,build:k=>build(k),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Turn the camera on',say:'power on, start, no power, aanzetten',steps:['Connect 10.5 to 17 V DC to DC IN, for example from an AC-DN10 adaptor.','Set CAMERA POWER to I. The indicator lights green.'],c:['dcin','campower','powerled'],p:9},
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Open PAINT > COLOR TEMP in the menu.','Raise MASTER for a brighter picture, or lower it for a darker one. It goes from -3 to 12 dB.','Or change the gain on the remote panel, if you use one.'],c:['menuknob','display'],go:'P03|6',p:22},
 {n:'Set the white balance',say:'awb, auto white, colours look wrong, blue picture, orange picture, witbalans',steps:['Choose the ND and CC filters for the light.','Open MAINTENANCE > AUTO SETUP and run AUTO WHITE.','To set it by colour temperature, use COLOR TEMP on the PAINT > COLOR TEMP page.'],c:['cc','nd','menuknob'],go:'M01|1',p:[8,22,24]},
 {n:'Set the black balance',say:'abb, auto black, black level, coloured shadows, zwartbalans',steps:['Open MAINTENANCE > AUTO SETUP.','Run AUTO BLACK.'],c:['menuknob'],go:'M01|0',p:24},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Turn the inner filter knob on the front: 1 is clear, 2 is 1/4, 3 is 1/16 and 4 is 1/64 ND.'],c:['nd'],p:8},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, daylight filter, cross filter, star filter, kleurfilter',steps:['Turn the outer ring of the filter knob: A cross, B 3200K, C 4300K, D 6300K.'],c:['cc'],p:8},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Open PAINT > SHUTTER in the menu.','Set SHUTTER to ON and choose the speed next to it.'],c:['menuknob'],go:'P17|0',p:24},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, flicker, strepen',steps:['Open PAINT > SHUTTER.','Change ECS FREQ until the stripes are gone.'],c:['menuknob'],go:'P17|1',p:24},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Connect a monitor to SDI 2 and set SDI OUT to HD-SDI.','Open OPERATION > VF DETAIL, set it to ON and raise the percentage.','Set COLOR DETAIL to ON to give sharp edges a colour.','FOCUS ASSIST adds a level bar.'],c:['sdi2','menuknob'],go:'03|0',p:[14,15]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, too bright, exposure help',steps:['Connect a monitor to SDI 2 and set SDI OUT to HD-SDI.','Open OPERATION > ZEBRA and set ZEBRA to ON.','Set the video level where the stripes start.'],c:['sdi2'],go:'05|0',p:[9,21]},
 {n:'Get a picture without any text on it',say:'clean feed, clean output, hide menu, text in picture, tekst uit',steps:['Use SDI 1. It never shows text, markers or zebra.','On SDI 2 or VBS, set DISPLAY/MENU to OFF to hide the texts.'],c:['sdi1','display'],go:'act:off',p:[8,9]},
 {n:'Find out why the menu does not appear',say:'no menu, menu missing, menu not visible, sdi 1, geen menu',steps:['Look at a monitor on SDI 2 or VBS. SDI 1 never shows the menu.','Set DISPLAY/MENU to MENU.'],c:['sdi2','vbs','display'],go:'act:menu',p:[9,16]},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the menu knob in and set DISPLAY/MENU to MENU.','Move the pointer to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menuknob','display'],go:'act:top',p:16},
 {n:'Change the video format',say:'1080i, 720p, 50i, 59.94i, resolution, beeldformaat',steps:['Open MAINTENANCE > OUTPUT FORMAT.','Choose 1080 at 59.94i or 50i, or 720 at 59.94P or 50P.','Turn the camera off and on. Only then does the new format work.'],c:['menuknob','campower'],go:'M07|1',p:25},
 {n:'Connect a remote panel',say:'rcp, msu, remote control, paint panel, afstandsbediening',steps:['For a cable to REMOTE, keep CNS MODE at LEGACY.','For one panel over the network, set CNS MODE to BRIDGE and fill in the network pages.','For several cameras on a network, use MCS.'],c:['remote','lan'],go:'M17|0',p:[12,13]},
 {n:'Lock the camera to house sync',say:'genlock, reference, black burst, tri-level, sync, synchroniseren',steps:['Connect a BB or 3-level sync signal to GENLOCK.','Open MAINTENANCE > GENLOCK and check that GENLOCK is at ENABLE.','Adjust PHASE V and PHASE H if the timing is off.'],c:['genlock'],go:'M12|0',p:[9,25]},
 {n:'Turn the picture upside down or mirror it',say:'flip, invert, mirror, hang camera, ceiling, spiegelen',steps:['Open MAINTENANCE > IMAGE INVERTER.','Set V MIRROR or H MIRROR to ON.'],c:['menuknob'],go:'M11|0',p:25},
 {n:'Turn on the tally lamp',say:'red light, on air light, tally does not work, tally lamp aan',steps:['Open MAINTENANCE > TALLY.','Set FRONT TALLY to LOW or HIGH. It is OFF from the factory.','The front lamp stays dark while the battery alarm works.'],c:['tally','reartally'],go:'M06|0',p:[8,25]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Choose a file number and run STORE.','To use a look, only choose its number. STANDARD brings back the standard picture.'],c:['msslot'],go:'P19|0',p:[24,27]},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Open MAINTENANCE > COLOR BARS.','Set BARS to ON. HD BARS and SD BARS choose the type.'],c:['menuknob'],go:'M19|0',p:26},
 {n:'Make the fan quieter',say:'fan noise, loud fan, ventilator, stil',steps:['Open MAINTENANCE > OTHERS 1.','Set FAN MODE to AUTO2 or MIN. With OFF, the camera may get hotter inside.'],c:['vents'],go:'M20|0',p:26},
 {n:'Set the date and time',say:'clock, time, set system clock message, klok',steps:['Open the menus with TOP and go to MAINTENANCE > DATE.','Turn the knob to change a number. Push to go to the next one.'],c:['menuknob','display'],go:'M13|0',p:12}],
 menus:{frame:'menu.html',title:'Menus on the monitor',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 61 menu pages.',tabs},
 modelNote:'The 3D model follows Sony\'s dimension drawing (page 31): 86 mm wide, 130 mm high and 212 mm long with the rear guards, and the lens centre 49.5 mm above the base. The front and the sides are measured from that drawing.',
 unsure:['The rear and the top. Sony shows them only at an angle on page 8. Their places are worked out from those drawings and can be a millimetre or two off.','The underside. The manual names two 3/8-inch holes for the tripod adapter but does not draw them. The model puts them at the same places as the two large holes drawn on the top. The four small V shoe holes are not modelled.','A small part that sticks out at the top of the rear in the side drawing. We could not match it to anything in the rear drawing, so it is left out.','The colours. The manual has only line drawings and we used no photo.','The contacts inside the round connectors.'],
 gaps:['The manual does not show the text printed on the camera, so the model has none.','The manual lists the texts that VF DISPLAY can turn on, but has no drawing of that screen.','The DATE page is drawn on page 12 with number M16 and the GAMMA page on page 17 with P03. The menu tables call them M13 and P04, and we follow the tables.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only some menu pages. The others are plain lists here.','The pins of EXT I/O are not in this manual.','How the remote panels and master setup units work is in their own manuals.'],
 sources:[]});
}
