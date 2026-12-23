/* Camera backs for the URSA cameras: Blackmagic Camera Fiber Converter and URSA Mini Recorder, and the
   Studio Fiber Converter at the other end of the cable. Measured from the maker's drawings; 1 unit = 27 mm. */
{
const {BODY,PAN,DK,KEY,MET,rearX}=URSA;
/* small parts used on both converters */
const kit=(k,A)=>{const T=k.T,rough=A?.rough||k.mat(BODY,{roughness:.72}),pan=A?.pan||k.mat(PAN,{roughness:.75}),steel=k.mat('#b9bdbd',{metalness:.85,roughness:.3}),brass=k.mat('#d9b45a',{metalness:.8,roughness:.3});
 const torx=(r=.09)=>{const g=new T.Group;g.add(k.ring(r*1.35,r,.03,DK));g.add(k.cyl(r,.05,'#1b1d1f'));k.put(g,k.ring(r*.62,r*.34,.012,'#4a4f52'),0,0,.05);return g};
 const round=(r=.2)=>{const g=new T.Group;g.add(k.ring(r*1.05,r*.86,.06,DK));g.add(k.cyl(r*.84,.09,KEY));k.put(g,k.ring(r*.34,r*.28,.01,'#4a4f52'),0,0,.09);return g};
 const dial=(r=.2,a=-2.2)=>{const g=new T.Group;g.add(k.cyl(r*1.08,.02,DK));const b=k.knob(r*.92,.3,{n:30,m:'#17191a',mark:0});g.add(b);k.put(g,k.cyl(r*.66,.012,'#303437'),0,0,.3);const m=k.box(.02,r*.42,.02,'#e9eceb');m.position.set(Math.cos(a)*r*.72,Math.sin(a)*r*.72,.3);m.rotation.z=a-Math.PI/2;g.add(m);return g};
 const toggle=(up=1)=>{const g=new T.Group;g.add(k.rbox(.17,.28,.02,.08,DK));const n=k.cyl(.045,.16,steel,{top:.06});k.put(g,n,0,up*.05,.01);g.userData.nub=n;g.userData.h=.05;return g};
 const xlr=(n,o={})=>{const g=new T.Group;g.add(k.cyl(.41,.03,'#101112'));g.add(k.xlr(n,{r:.38,m:'#2b2e31',...o}));if(!o.male){k.put(g,k.rbox(.4,.17,.1,.05,k.mat('#c9cccc',{roughness:.5})),0,.4,0);k.put(g,k.text('PUSH',{h:.06,color:'#555'}),0,.4,.105)}k.put(g,torx(.075),-.36,.33,0);k.put(g,torx(.075),.36,-.33,0);return g};
 return {T,rough,pan,steel,brass,torx,round,dial,toggle,xlr}};

URSA.fiber=(k,A)=>{const {T,rough,pan,steel,brass,torx,round,dial,toggle,xlr}=kit(k,A),g=k.group(null,0,0,0);
 /* side drawing pixels (camera to the right) to world x and y; 145 px = 1 unit */
 const X=x=>rearX(0)+.08+(931.5-x)/145,Y=y=>.03+(785-y)/145,pt=a=>a.map(([x,y])=>[X(x),Y(y)]),plate=(p,z0,z1,m,b=.03)=>k.put(g,k.plate(pt(p),z1-z0,m||rough,b),0,0,z0);
 const outer=[[320,245],[735,245],[782,264],[850,332],[863,378],[755,1142],[736,1172],[395,1172],[372,1150],[372,812],[356,766],[240,590],[227,546],[262,290],[285,256]],win=[[312,292],[330,292],[294,585],[282,583],[270,546],[298,308]];
 plate([[334,252],[735,252],[850,370],[748,1165],[378,1165],[378,802],[310,662],[297,590]],-1.6,1.6);
 for(const v of [1,-1]){const s=k.shape(pt(outer));s.holes.push(new T.Path(pt(win).map(p=>new T.Vector2(...p))));k.put(g,k.ext(s,.28,rough,.09),0,0,v>0?1.6:-1.88);
  const f=k.group(g,0,0,0);k.put(f,k.plate(pt([[342,296],[738,296],[815,372],[710,1122],[424,1122],[424,802],[405,752],[302,590]]),.02,pan,.006),0,0,v>0?1.875:-1.895);
  /* mounting bracket with cooling ribs */
  k.put(f,k.plate(pt([[892,399],[985,399],[878,1171],[784,1168],[808,980],[860,940],[905,610],[870,560]]),.16,rough,.03),0,0,v>0?1.42:-1.58);
  for(let i=0;i<16;i++){const y=592+i*24.2,x=868-(y-590)*.137;k.put(f,k.rbox(.42,.05,.05,.02,'#07080a'),X(x),Y(y),v>0?1.56:-1.61)}
  const sf=(x,y)=>{const q=torx(.085);if(v<0)q.rotation.y=Math.PI;k.put(f,q,X(x),Y(y),v>0?1.58:-1.58)};sf(931,443);sf(833,1138)}
 plate([[840,300],[925,400],[878,1165],[748,1165]],-1.4,1.4);

 /* ---- side with the fiber connector (camera's right) ---- */
 const r=k.face(g,'right',0,0,-1.9),R=(o,x,y,z=0)=>k.put(r,o,-X(x),Y(y),z),lab=(s,x,y,h=.065)=>R(k.text(s,{h}),x,y,.01);
 for(const [x,y] of [[416,321],[468,1088]])R(torx(.085),x,y);
 {const c=R(k.rbox(.62,.5,.14,.05,rough),747,357);c.rotation.z=.65;R(torx(.085),747,357,.14)}
 /* angled fiber connector: housing, collar, steel barrel, rubber cap end */
 const fc=k.group(r,-X(560),Y(395),0);fc.rotation.z=-.42;const fp=new T.Group;fc.add(fp);
 fp.add(k.plate((()=>{const a=[];for(let i=0;i<=16;i++){const t=i/16*Math.PI;a.push([Math.cos(t)*.68,Math.sin(t)*.68])}return [...a,[-.68,-.7],[.68,-.7]]})(),.92,rough,.1));
 k.put(fp,k.rbox(1.42,.68,1.18,.08,rough),0,-1.0,.0);for(const x of [-.6,.6])for(const z of [.12,1.02]){const s=k.cyl(.07,.16,steel);s.rotation.x=Math.PI/2;k.put(fp,s,x,-1.34,z)}
 const br=(r0,r1,h,m,y)=>{const c=k.cyl(r0,h,m,{top:r1});c.rotation.x=Math.PI/2;return k.put(fp,c,0,y,.58)};br(.44,.44,.62,steel,-1.3);br(.56,.6,.42,'#101112',-1.88);br(.38,.38,.02,'#000000',-2.305);
 for(const [a,b] of [[-.13,.1],[.13,.1],[-.13,-.1],[.13,-.1]]){const c=k.cyl(.06,.05,brass);c.rotation.x=Math.PI/2;k.put(fp,c,a,-2.3,.58+b)}k.put(fp,k.cyl(.04,.02,'#e0101c'),0,-1.6,1.02);
 k.part('f_smpte',fp,{zoom:11});
 R(k.rbox(1.0,.55,.02,.12,DK),680,600);k.part('f_usb',R(k.usbc(),690,600,.02),{az:.45});lab('USB',650,600);
 [['f_sdiin','SDI IN',662,717,731,666],['f_sdiout','SDI OUT',650,809,722,765],['f_refout','REF OUT',637,901,711,857]].forEach(([i,t,x,y,a,b])=>{R(k.rbox(.66,.62,.02,.14,DK),x,y);k.part(i,R(k.bnc(),x,y,.01),{});lab(t,a+30,b-6,.06)});
 R(k.plate([[-.55,.36],[-.38,.5],[.42,.5],[.58,.34],[.46,-.34],[.32,-.5],[-.5,-.5],[-.66,-.34]],.02,DK,.006),619,1031);k.part('f_eth',R(k.rj45(),619,1020,.02),{});lab('ETHERNET',619,1088,.06);

 /* ---- operator side ---- */
 const l=k.face(g,'left',0,0,1.9),LL=(o,x,y,z=0)=>k.put(l,o,X(1253-x),Y(y-1130),z),ll=(s,x,y)=>LL(k.text(s,{h:.065}),x,y,.01);
 LL(torx(.085),837,1450);LL(torx(.085),785,1774+444);
 LL(k.rbox(1.3,.66,.02,.14,DK),680,1489);k.part('f_dtap',LL((()=>{const q=new T.Group;q.add(k.rbox(.62,.3,.05,.05,'#1b1d1f'));for(const x of [-.17,.17]){k.put(q,k.ring(.09,.055,.03,'#4a4f52'),x,0,.05);k.put(q,k.cyl(.055,.055,'#000000'),x,0,0)}return q})(),700,1489,.02),{});ll('12V OUT',625,1452);
 [['f_ret1','RET 1',631],['f_ret2','RET 2',713],['f_call','CALL',795]].forEach(([i,t,x])=>{k.part(i,LL(round(.2),x,1604),{press:1});ll(t,x,1651)});
 LL(k.plate([[-.42,.72],[.36,.74],[.52,.58],[.62,-.58],[.46,-.74],[-.24,-.74],[-.42,-.58],[-.54,.58]],.02,DK,.006),607,1774+322);const pz=k.dsub(.82,.36,9);pz.rotation.z=Math.PI/2;k.part('f_ptz',LL(pz,612,1774+322,.02),{});ll('PTZ',660,1774+262);

 /* ---- operator panel at the back: three planes ---- */
 const plane=(x0,y0,x1,y1)=>{const f=k.group(g,X((x0+x1)/2),Y((y0+y1)/2),0);f.rotation.set(0,Math.PI/2,0);const t=k.group(f,0,0,0);t.rotation.x=Math.atan2(-(x0-x1),y1-y0);return (o,x,y,z=0)=>k.put(t,o,(x-641)/145,(Y(y-522)-Y((y0+y1)/2))/Math.cos(t.rotation.x),z)};
 const U=plane(334,283,297,590),M=plane(297,612,378,802),D=plane(378,802,378,1165);
 U(k.rbox(3.16,2.62,.02,.04,pan),641,992,.005);M(k.rbox(3.16,1.3,.02,.04,rough),641,1254,-.0);D(k.rbox(3.16,2.42,.02,.04,pan),641,1504,.005);
 const ut=(s,x,y,h=.06)=>U(k.text(s,{h}),x,y,.03);
 for(const x of [435,846])U(torx(.085),x,832,.02);for(const x of [435,847])M(torx(.085),x,1271,.02);for(const x of [435,846])D(torx(.085),x,1646,.02);
 [['f_power','POWER',523,'#19c832'],['f_tally','TALLY',641,'#ff2419'],['f_fiber','FIBER',758,'#19c832']].forEach(([i,t,x,c])=>{ut(t,x,821);k.part(i,U(k.rbox(.42,.075,.02,.035,k.mat(c,{emissive:c})),x,844,.02),{zoom:6})});
 for(const [n,x] of [[1,469],[2,641]]){ut('RET '+n,x,880);k.part('f_ret'+n,U(round(.2),x,919,.02),{press:1});k.part('f_asg'+n,U(dial(.2,1.57),x+86,919,.02),{turn:1});for(const [t,a,b] of [['1',-21,885],['2',0,880],['3',21,885]]){U(k.cyl(.02,.006,'#e9eceb',{seg:10}),x+86+a,b,.025);ut(t,x+86+a*1.2,b-9,.05)}
  U(k.frame(1.1,1.24,.008,.014,.08,'#c9cfd0'),x+43,1049,.022);U(k.box(.66,.06,.012,PAN),x+43,1138,.03);U(k.text('INTERCOM '+n,{h:.065}),x+43,1138,.038);ut('PGM 1',x,970,.055);ut('PGM 2',x+86,970,.055);k.part('f_pgm',U(dial(.19),x,1009,.02),{turn:1});k.part('f_pgm',U(dial(.19),x+86,1009,.02),{turn:1});
  ut('INCOM',x+43,1050,.055);k.part('f_incom',U(dial(.19),x+43,1088,.02),{turn:1});ut('MIC',x-17,1050,.05);ut('ON',x-17,1063,.038);ut('OFF',x-17,1117,.038);k.part('f_mic',U(toggle(1),x-17,1088,.02),{zoom:6});ut('PROD',x+103,1063,.038);ut('ENG',x+103,1117,.038);k.part('f_prod',U(toggle(1),x+103,1088,.02),{zoom:6})}
 ut('LIGHT',810,880);ut('ON',810,893,.038);ut('OFF',810,948,.038);k.part('f_light',U(toggle(1),810,920,.02),{zoom:6});
 ut('FOCUS',810,960);U(k.rbox(.44,.24,.015,.06,DK),810,984,.02);k.part('f_focus',U(k.btn(.36,.17,'',{m:KEY,r:.04}),810,984,.03),{press:1});ut('REC',810,1010);U(k.rbox(.44,.24,.015,.06,DK),810,1035,.02);k.part('f_rec',U(k.btn(.36,.17,'',{m:'#a80a12',r:.04}),810,1035,.03),{press:1});
 ut('IRIS',810,1065);U(k.rbox(.28,.62,.015,.05,DK),810,1116,.02);k.part('f_iris',U(k.wheel(.3,.2,{m:'#17191a'}),810,1116,-.14),{});
 for(const x of [561,721])k.part('f_headset',M(xlr(5,{a:-1.0}),x,1268,.02),{});
 const dt=(s,x,y,h=.06)=>D(k.text(s,{h}),x,y,.03);
 dt('TRACKER',544,1348);k.part('f_tracker',D(k.round(.26,10),475,1376,.02),{});dt('DC OUT',696,1348);k.part('f_dcout',D(k.round(.2,4),641,1376,.02),{});D(k.rbox(.3,.22,.05,.03,DK),562,1376,.02);
 for(const [n,x] of [[1,475],[2,619]]){D(k.rbox(.34,.11,.01,.02,'#e9eceb'),x,1429,.02);D(k.text('AES/EBU',{h:.05,color:'#111'}),x,1429,.032);dt('LINE',x-29,1443,.045);dt('MIC',x+28,1443,.045);for(const a of [-10,0,10])D(k.cyl(.018,.006,'#e9eceb',{seg:10}),x+a,1443,.022);
  const sl=new T.Group;sl.add(k.rbox(.36,.24,.03,.04,'#e58a2a'));k.put(sl,k.rbox(.15,.2,.12,.03,KEY),n==1?.08:-.08,0,.02);k.part('f_aes',D(sl,x,1466,.02),{});k.part('f_ph',D(toggle(-1),x+69,1466,.02),{zoom:6});dt('+48V\nOFF',x+101,1466,.042);
  k.part('f_xlrin',D(xlr(3),x+17,1573,.02),{});dt(''+n,x+66,1515,.06)}
 D(k.plate([[-.36,.86],[-.22,1.0],[.24,1.0],[.36,.86],[.36,-.86],[.24,-1.0],[-.22,-1.0],[-.36,-.86]],.02,DK,.006),795,1495,.015);for(const [n,y] of [[1,1404],[2,1495],[3,1586]]){k.part('f_retout',D(k.bnc(),795,y,.03),{});dt(''+n,844,y-53,.06)}dt('SDI OUT',794,1649);

 /* ---- V-lock plate for the studio viewfinder ---- */
 const vl=new T.Group;vl.add(k.put(vl,k.rbox(1.82,.1,1.95,.03,rough),0,.05,0));{const s=k.group(g,X(563),Y(246),0);s.rotation.y=Math.PI/2;const vb=new T.Group;for(const v of [1,-1])vb.add(k.put(vb,k.plate([[.32*v,.62],[.92*v,.62],[.92*v,0],[.55*v,0]],1.9,rough,.04),0,0,-.95));vb.add(k.put(vb,k.box(1.3,.3,1.9,rough),0,.15,0));for(let i=0;i<4;i++)k.put(vb,k.box(.05,.03,.3,brass),.18+i*.09,.32,.3);k.put(vb,k.cyl(.06,.5,rough),-1.2,.22,-.0).rotation.y=0;const st=k.cyl(.06,.5,rough);st.rotation.y=-Math.PI/2;k.put(vb,st,-.9,.25,.3);k.put(vb,k.rbox(.28,.38,.36,.06,rough),-1.32,.25,.12);k.part('f_vlock',s.add(vb)&&vb,{zoom:13})}
 /* power cable into the camera's Molex socket */
 const mx=new T.Group;mx.add(k.cable([[X(935),Y(730),-.6],[X(975),Y(770),-.5],[X(970),Y(880),-.25],[rearX(-1.2)+.25,-1.2,0]],.11));k.part('f_molex',g.add(mx)&&mx,{n:[1,0,0],xray:1,az:-.5});
 /* supplied SDI links from the converter to the camera */
 const sd=new T.Group;for(const [y0,y1] of [[717,1.37],[809,.72],[901,.05]])sd.add(k.cable([[X(y0==717?662:y0==809?650:637),Y(y0),-2.2],[X(660),Y(y0)+.05,-2.85],[rearX(y1)+.9,y1+.05,-3.1],[rearX(y1)+.75,y1,-2.4],[rearX(y1)+.4,y1,-2.22]],.07));k.part('f_link',g.add(sd)&&sd,{n:[.6,0,-1],at:[rearX(.72)+.9,.77,-3.1],zoom:11});
 k.extra('fiber',g);k.extra('fiber',A.battery,1);return g};

URSA.recorder=(k,A)=>{const {T,rough,pan,steel,torx}=kit(k,A),g=k.group(A.bt,0,0,0);
 /* tilted with the rear of the camera; 132.6 px = 1 unit */
 const w=3.2,h=5.3,d=1.75;g.add(k.put(g,k.rbox(w,h,d,.08,rough,.05),0,.05,.08));
 k.put(g,k.rbox(w+.02,.05,d+.02,.02,'#050606'),0,2.33,.07);
 const door=k.put(g,k.rbox(2.5,.05,1.2,.03,pan),0,2.71,.3);k.put(g,k.box(2.4,.012,.012,'#050606'),0,2.74,.36);k.put(g,k.rbox(.5,.03,.36,.03,DK),0,2.74,1.0);k.part('r_ssd',(()=>{const q=new T.Group;g.add(q);q.add(door);return q})(),{n:[0,.8,.6],zoom:13});
 k.put(g,k.rbox(1.6,2.9,.03,.05,pan),0,-.1,d+.08);for(const x of [-.7,.7])for(const y of [-1.4,1.2])k.put(g,torx(.06),x,y,d+.1);for(const x of [-1.4,1.4])for(const y of [-2.3,2.0])k.put(g,torx(.085),x,y,d+.07);
 for(const v of [1,-1]){const f=k.group(g,v*(w/2),0,.08+d/2);f.rotation.y=v*Math.PI/2;/* outward face; its x runs to the camera or away from it */
  const s=v;const P=a=>{const q=a.map(([x,y])=>[x*s,y]);return s>0?q:q.reverse()};
  f.add(k.plate(P([[.86,2.32],[.28,2.32],[.18,2.18],[.18,1.7],[.42,1.36],[.42,-1.45],[-.02,-1.78],[-.02,-2.2],[.08,-2.38],[.86,-2.38]]),.06,rough,.02));k.put(f,torx(.1),.5*s,1.98,.06);k.put(f,torx(.1),.3*s,-2.05,.06);
  if(v>0){const u=k.usbc();u.rotation.z=Math.PI/2;k.part('r_usb',k.put(f,u,-.2,-2.0,.0),{});k.put(f,k.text('SS 10',{h:.06}),-.3,-2.32,.006);k.put(f,k.cyl(.05,.012,'#000000'),-.46,-1.98)}
  else{k.part('r_led',k.put(f,k.cyl(.05,.02,k.mat('#f4f7f6',{emissive:'#ffffff'})),.3,-2.0,0),{zoom:6});k.put(f,k.text('SSD',{h:.06}),.3,-2.18,.006)}}
 /* cable to the USB port on the back of the camera */
 const c=new T.Group;c.add(k.cable([[1.62,-1.93,.75],[2.1,-2.2,.85],[2.5,-2.45,.9],[2.75,-2.3,.8],[2.55,-1.85,.62],[2.2,-1.74,.4]],.075));c.add(k.put(c,k.rbox(.34,.24,.5,.06,DK),2.2,-1.74,.08));g.add(c);k.part('r_cable',c,{zoom:8});
 k.extra('recorder',g);k.extra('recorder',A.battery,1);return g};

/* Studio Fiber Converter on its own. 102.5 px = 1 unit; 72.3 px = 1 unit in the side photo. */
URSA.studio=k=>{const {T,rough,pan,steel,brass,torx,xlr}=kit(k),g=k.group(null,0,0,0),W=7.79,H=3.28,Z=5.85;
 k.put(g,k.rbox(W-.3,H-.1,2*Z,.05,rough),0,0,-Z);
 k.put(g,k.rbox(W,H,.34,.06,pan,.05),0,0,Z);
 const f=k.face(g,'left',0,0,Z+.34),F=(o,x,y,z=0)=>k.put(f,o,(x-574)/102.5,(275-y)/102.5,z);
 F(k.rbox(.6,1.0,.03,.14,DK),234,230);const sw=new T.Group;sw.add(k.rbox(.34,.72,.1,.05,'#111213'));k.put(sw,k.text('I',{h:.16}),0,.2,.105);k.put(sw,k.text('O',{h:.14}),0,-.2,.105);k.part('s_power',F(sw,234,230,.02),{press:1});
 F(k.frame(.7,.76,.03,.02,.05,DK),237,383);k.part('s_usb',F((()=>{const q=new T.Group;q.add(k.rbox(.64,.7,.04,.05,'#1b1d1f'));k.put(q,k.usbc(),0,0,.04);return q})(),237,383),{});
 const sm=new T.Group;sm.add(k.cyl(.72,.14,steel));k.put(sm,k.ring(.7,.56,.04,'#d5d9d9'),0,0,.14);for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;k.put(sm,torx(.09),Math.cos(a)*.54,Math.sin(a)*.54,.14)}k.put(sm,k.cyl(.36,.4,steel,{top:.34}),0,0,.14);k.put(sm,k.cyl(.28,.012,'#0a0b0c'),0,0,.54);for(const [x,y,r] of [[0,.1,.075],[0,-.1,.075],[-.14,0,.05],[.14,0,.05]]){k.put(sm,k.cyl(r,.03,brass),x,y,.54);k.put(sm,k.cyl(r*.5,.035,'#000000'),x,y,.54)}k.put(sm,k.box(.06,.17,.03,'#e0101c'),0,.5,.15);k.part('s_smpte',F(sm,351,229),{});
 {const c=k.group(f,(346-574)/102.5,(275-338)/102.5,.1);const q=k.cyl(.44,.72,'#101112');q.rotation.x=Math.PI/2;k.put(c,q,0,0,.34);const e=k.cyl(.52,.26,'#101112');e.rotation.x=Math.PI/2;k.put(c,e,0,-.6,.34);const o=k.cyl(.33,.02,'#000000');o.rotation.x=-Math.PI/2;k.put(c,o,0,.005,.34);k.put(c,k.rbox(.3,.22,.1,.05,DK),0,.16,-.08)}
 F(k.rbox(4.22,2.46,.03,.05,DK),673,272);
 k.part('s_lcd',F(k.screen(4.06,2.29,960,(c,w,h,s)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2a3f63');q.addColorStop(.55,'#c08a6a');q.addColorStop(.56,'#3f7d45');q.addColorStop(1,'#24512b');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#22304f';c.beginPath();c.ellipse(470,540,130,210,0,0,7);c.fill();c.fillStyle='#c9906f';c.beginPath();c.ellipse(470,270,56,72,0,0,7);c.fill();c.fillStyle='#232a33';c.fillRect(0,0,w,70);c.fillStyle='#f01616';c.fillRect(24,20,96,32);c.fillStyle='#fff';c.font='700 18px Barlow,Arial';c.textAlign='center';c.fillText('ON AIR',72,43);c.textAlign='left';[['FORMAT','1080p50',179],['SOURCE','Camera',396],['POWER','High',584],['FIBER','Connected',762]].forEach(([a,b,x],i)=>{c.font='700 13px Barlow,Arial';c.fillStyle='#98a2b1';c.fillText(a,x+(i>1?16:0),26);c.font='22px Barlow,Arial';c.fillStyle='#fff';c.fillText(b,x,54);if(i>1){c.fillStyle='#19c832';c.beginPath();c.arc(x+4,21,5,0,7);c.fill()}});c.fillStyle='#0009';c.fillRect(844,104,98,344);[.62,.66,.55,.5].forEach((v,i)=>{c.fillStyle='#15491a';c.fillRect(856+i*20,120,12,310);c.fillStyle='#12c812';c.fillRect(856+i*20,430-310*v,12,310*v)})}),673,272,.034),{zoom:12,az:-.05,el:.05});
 [['s_menu','MENU',183],['s_set','SET',242],['s_arrows','▲',301],['s_arrows','▼',360]].forEach(([i,t,y])=>k.part(i,F(k.btn(.44,.32,t,{m:KEY,h:.09,d:.08}),924,y),{press:1}));
 /* side walls with fan grilles */
 for(const v of [1,-1]){const s=k.face(g,v>0?"rear":"front",v*(W-.3)/2,0,0);
  const im=[];for(const x0 of [247,571])for(let i=0;i<20;i++)for(let j=0;j<15;j++)im.push([x0+i*10.4+(j%2?5.2:0),452+j*11.2]);const m=new T.InstancedMesh(new T.CircleGeometry(.064,6),k.mat('#030404',{roughness:1}),im.length),q=new T.Matrix4;im.forEach(([x,y],i)=>m.setMatrixAt(i,q.makeTranslation(-v*(Z-(x-110)/72.3),(525-y)/72.3,.004)));s.add(m);
  for(const [x,y] of [[147,624],[510,624],[893,624],[893,432]])k.put(s,torx(.08),-v*(Z-(x-110)/72.3),(525-y)/72.3,0)}
 for(const v of [1,-1])k.put(g,k.rbox(.17,H-.04,.9,.05,DK),v*(W-.17)/2,.02,-Z-.88);
 for(const x of [-2.6,2.6])for(const z of [3.6,-4.6])k.put(g,k.rbox(1.0,.16,.9,.05,'#050606'),x,-H/2-.02,z);
 /* rear panel */
 const b=k.group(g,0,0,-Z);b.rotation.y=Math.PI;const B=(o,x,y,z=.01)=>k.put(b,o,(x-574)/102.5,(847-y)/102.5,z),sec=(x0,y0,x1,y1,t,c='#e9eceb')=>{B(k.frame((x1-x0)/102.5,(y1-y0)/102.5,.012,.014,.04,c),(x0+x1)/2,(y0+y1)/2);B(k.rbox((x1-x0)/102.5,.13,.014,.02,c),(x0+x1)/2,y0+6.6);B(k.text(t,{h:.066,color:c=='#e9eceb'?'#111':'#fff'}),(x0+x1)/2,y0+6.6,.03)},bl='#0f6bb0';
 B(k.rbox(W-.32,H-.14,.01,.03,pan),574,847,0);
 sec(549,700,945,818,'AUDIO ANALOG OUT');[602,699,795,892].forEach((x,i)=>{k.part('s_audio',B(xlr(3,{male:1}),x,768),{});B(k.text(''+(i+1),{h:.07}),x+29,725,.02)});
 sec(202,823,336,1002,'AC IN');const ac=new T.Group;ac.add(k.rbox(1.08,1.18,.08,.06,'#101112'));k.put(ac,k.plate([[-.44,.28],[-.28,.44],[.28,.44],[.44,.28],[.44,-.14],[-.44,-.14]],.02,'#000000',.004),0,.08,.08);for(const [x,y] of [[-.25,.1],[0,.24],[.25,.1]])k.put(ac,k.box(.05,.2,.08,steel),x,y,.12);k.put(ac,k.rbox(.86,.3,.04,.03,'#1b1d1f'),0,-.34,.08);k.part('s_ac',B(ac,268,926),{});
 sec(340,823,545,905,'INTERCOM / TALLY');k.part('s_tally',B(k.dsub(1.52,.4,25),442,879),{});sec(340,910,545,1002,'PTZ');k.part('s_ptz',B(k.dsub(.72,.4,9),442,951),{});
 sec(549,823,647,905,'OPTICAL I/O',bl);k.part('s_opt',B((()=>{const q=new T.Group;q.add(k.frame(.62,.42,.06,.04,.02,'#a4abad'));q.add(k.box(.54,.34,.02,'#050606'));k.put(q,k.box(.36,.1,.03,'#5d6365'),0,-.06,.02);return q})(),598,874),{});sec(549,910,647,1002,'ETHERNET');k.part('s_eth',B(k.rj45(),598,953),{});
 sec(652,823,863,1002,'12G DIGITAL I/O',bl);B(k.text('OUT',{h:.06,color:bl}),791,842,.02);for(const x of [757,824])k.part('s_sdiout',B(k.bnc(),x,878),{});B(k.text('RETURN IN',{h:.06,color:bl}),757,918,.02);[690,757,824].forEach((x,i)=>{k.part('s_retin',B(k.bnc(),x,960),{});B(k.text(''+(i+1),{h:.06,color:bl}),x+28,930,.02)});
 sec(867,823,945,1002,'REF');B(k.text('OUT',{h:.06}),906,842,.02);k.part('s_refout',B(k.bnc(),906,878),{});B(k.text('IN',{h:.06}),906,918,.02);k.part('s_refin',B(k.bnc(),906,960),{});
 return g};
}
