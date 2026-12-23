/* Panasonic AW-RP60, 3D model.
   Scale: 1 unit = 18 mm. Built in millimetres inside one group that is scaled by 1/18.
   Shape and positions are measured on the maker's appearance drawing in the operating instructions (page 84), turned into millimetres here:
     U,D  seen from above (8.676 px per mm)     H,SD  seen from the side (10.17 px per mm)     X,Y  rear panel (8.68 px per mm)
   The underside comes from the maker's full-size drawing (AW-RP60GJ_cad.pdf). Colours come from the maker's product photos. x to the right as you sit at the unit, y up, z towards you. */
window.RP60_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,skin,fan,rc,plate,rb,rect,holed,G,tx,mix,screw,rj,lz}=t,PI=Math.PI;
 const SHELL=rough('#0c0d0e','shell',{roughness:.7,metalness:0,envMapIntensity:.32}),SHEET=mt('#111214',{roughness:.92,metalness:0,envMapIntensity:.2}),KN=mt('#0a0a0b',{roughness:.6,metalness:0,envMapIntensity:.22}),CAP=mt('#dfe5e8',{roughness:.35}),RIM=mt('#040405',{roughness:.6}),WHT=mt('#eef1f1',{roughness:.6}),W='#eef1f1',INK='#16181a';
 const M=new T.Group;M.scale.setScalar(1/18);M.position.set(0,-2,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z);
 const U=u=>(u-943.5)/8.676,D=v=>(v-33)/8.676,H=u=>(968-u)/10.17,SD=v=>(v-38)/10.17,Z0=88.2;
 /* the sloping top panel: x right, y away from you, z out of the panel */
 const SL=.0845,A=Math.atan(SL),P=new T.Group;P.position.set(0,68.7,-Z0);P.rotation.x=-(PI/2-A);M.add(P);
 const ph=d=>68.7-SL*d,py=d=>-d/Math.cos(A),pp=(o,x,d,z=0)=>k.put(P,o,x,py(d),z);

 /* ================= top shell ================= */
 const LEN=176.4,LIP=163.9,drop=d=>d>LIP?-(d-LIP)/(LEN-LIP)*4.4:0;
 const outline=(w,a,b,r,n=8)=>{const o=[],arc=(cx,cd,s)=>{for(let j=0;j<=n;j++){const q=s+j/n*PI/2;o.push([cx+r*Math.cos(q),cd-r*Math.sin(q)])}},line=(x0,d0,x1,d1,m)=>{for(let j=1;j<m;j++)o.push([mix(x0,x1,j/m),mix(d0,d1,j/m)])};
  arc(w-r,a+r,0);line(w-r,a,-(w-r),a,70);arc(-(w-r),a+r,PI/2);line(-w,a+r,-w,b-r,26);arc(-(w-r),b-r,PI);line(-(w-r),b,w-r,b,12);arc(w-r,b-r,PI*1.5);line(w,b-r,w,a+r,26);return o};
 {/* the rear edge is cut higher in the middle, above the connectors */
  const low=(x,d,b)=>d<1?-mix(9.6,b,Math.max(0,Math.min(1,(Math.abs(x)-42.5)/8.5))**1.5):-b;
  const o0=outline(105,0,LEN,8),o1=outline(103.7,2.8,LEN-.3,7),o2=outline(103.1,3.4,LEN-1,6.4),o3=outline(102.3,4.2,LEN-2,5.6),oi=outline(103.6,1.6,LEN-1.6,6.6),oj=outline(103.6,5.3,LEN-1.6,6.6);
  /* the walls stand upright, not square to the slope */
  const row=(l,z)=>l.map(([x,d],i)=>{const h=z(x,d,i);return [x,py(d-h*SL),h]});
  P.add(skin([row(oi,(x,d,i)=>low(o0[i][0],o0[i][1],16.4)),row(o0,(x,d)=>low(x,d,16.4)),row(o1,(x,d)=>-1.1+drop(d)),row(o2,(x,d)=>-.3+drop(d)),row(o3,(x,d)=>drop(d))],SHELL,{ring:true,lim:.8}));
  P.add(skin([row(oj,()=>-9.4),row(oi,(x,d,i)=>low(o0[i][0],o0[i][1],16.4))],SHELL,{ring:true,lim:.8,flip:true}));
  const rows=[];for(const d of [4.2,5,6.4,9.8,80,158,LIP-.7,LIP+.7,168.8,171.6,173.6,LEN-2]){const e=Math.min(d-4.2,LEN-2-d),r=5.6,ins=e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0,w=102.3-ins;rows.push([-w,-w*.5,0,w*.5,w].map(x=>[x,py(d),drop(d)]))}
  P.add(skin(rows,SHELL,{lim:.985}));
  const u=[];for(const d of [5.4,LEN-3])u.push([-103,103].map(x=>[x,py(d),-15.4]));P.add(skin(u,SHEET))}
 /* the matt sheet that carries the printing */
 {const x0=U(64),x1=U(1826),a=D(74),b=D(1438),pts=(e)=>[[x0-e,a-e,4],[U(477)+e,a-e,1],[U(496)+e,D(690),0],[U(499)+e,D(714),2],[U(518)+e,D(733)+e,2],[U(1369)-e,D(733)+e,2],[U(1388)-e,D(714),2],[U(1391)-e,D(690),0],[U(1409)-e,a-e,1],[x1+e,a-e,4],[x1+e,b+e,1],[x0-e,b+e,1]].reverse().map(([x,d,r])=>[x,py(d),r]);
  k.put(P,plate(pts(.35),.05,RIM,0),0,0,.01);k.put(P,plate(pts(0),.12,SHEET,0),0,0,.03)}
 const S=.18;

 /* ================= base ================= */
 {const b0=SD(90),poly=[[b0,2.6,2],[b0,56],[SD(1715),40],[SD(1715),36.5],[SD(1686),2.6,1.5]].map(([d,h,r])=>[d-Z0,h,r||0]);const b=k.ext(k.shape(rc(poly)),189,SHELL,.5);b.rotation.y=-PI/2;put(b,94.5);
  for(const x of [-72.4,72.4])for(const v of [285.5,1394]){const f=k.cyl(6.5,2.5,mt('#0b0b0c',{roughness:.9}));f.rotation.x=PI/2;put(f,x,2.7,SD(v)-Z0)}}

 /* underside, measured on the maker's drawing AW-RP60GJ_cad.pdf (8.014 px per mm, seen from below) */
 {const X=u=>(881.5-u)/8.014,Zv=v=>(v-781.5)/8.014,dn=(o,u,v)=>{o.rotation.x=PI/2;put(o,X(u),2.6,Zv(v))},hole=(r)=>G([k.ring(r,r*.86,.12,STEEL)],[k.cyl(r*.86,.06,DEEP)]);
  for(const [u,v] of [[200,491],[1062,507],[1563,491],[492,788],[200,996],[1138,1060],[545,1164],[1563,1164]])dn(G([k.ring(3.5,3.1,.1,RIM)],[k.cyl(3.1,.12,STEEL)],[k.cyl(1.5,.16,DEEP)]),u,v);
  for(const [u,v,r] of [[200,1053,2.5],[1483,1233,2.5],[742,668,1],[951,877,1]])dn(hole(r),u,v);
  for(const [u,v] of [[92,463],[92,783],[92,1101],[1671,463],[1671,783],[1671,1101],[561,1432],[881,1433],[1202,1432]]){const g=screw(3.1,SIL,1.2);g.rotation.x=PI;pp(g,X(u),Zv(v)+88.2,-15.4)}}

 /* ================= screen housing ================= */
 const TOP=90.8,F0=10,FA=Math.atan((90.8-65.7)/(64.1-10)),fz=d=>TOP-(d-F0)*Math.tan(FA);
 {const N=8,ol=(wr,wf,a,b,r)=>{const o=[],c=[[wr,a,0],[-wr,a,PI/2],[-wf,b,PI],[wf,b,PI*1.5]];for(const [x,d,s] of c)for(let j=0;j<=N;j++){const q=s+j/N*PI/2;o.push([x-Math.sign(x)*r+r*Math.cos(q),d+(d==a?r:-r)-r*Math.sin(q)])}return o};
  const base=ol(52,50.1,2.7,68.4,3.4),mid=ol(50.9,49.6,5.9,67.2,3.2),up=ol(50.2,49.3,8.9,66.7,2.8),top=ol(49.6,48.7,9.7,66.1,2.4),lay=(l,f)=>l.map(([x,d])=>[x,f(d),d-Z0]);
  put(skin([lay(base,d=>ph(d)-1.2),lay(mid,d=>Math.min(84.4,fz(d)-1.4)),lay(up,d=>Math.min(90.2,fz(d)-.5)),lay(top,d=>Math.min(TOP,fz(d)))],SHELL,{ring:true,lim:.8}));
  const rows=[];for(const d of [9.7,10.3,11.2,12.1,40,63.7,64.6,65.5,66.1]){const e=Math.min(d-9.7,66.1-d),r=2.4,ins=e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0,hw=mix(49.6,48.7,(d-9.7)/56.4)-ins;rows.push([-hw,-hw/3,hw/3,hw].map(x=>[x,Math.min(TOP,fz(d)),d-Z0]))}
  put(skin(rows,mt('#08090a',{roughness:.6,metalness:0,envMapIntensity:.25}),{lim:.97}))}
 /* face of the screen: x right, y up the slope */
 const F=new T.Group;F.position.set(0,TOP,F0-Z0);F.rotation.x=-(PI/2-FA);M.add(F);const fy=d=>-(d-F0)/Math.cos(FA);
 {const a=fy(D(157)),b=fy(D(571)),h=a-b,x=43.2;/* fine line around the screen, as on the drawing */
  const q=(e,r)=>[[-x+e,-h/2+e,r],[x-e,-h/2+e,r],[x-e,h/2-e,r],[-x+e,h/2-e,r]];k.put(F,holed(q(0,4),[q(.3,3.8)],.04,mt('#1b1d20',{roughness:.5})),0,(a+b)/2,.03);
  const c=fy(D(187)),e=fy(D(541)),h2=c-e,s=k.screen(78.8,h2,1000,(g,w,hh,st)=>RP_LCD.draw(g,w,hh,st&&st.scr?{...st,on:true}:{})),g=G([rect(79.6,h2+.8,.08,DEEP)],[s,0,0,.12]);k.part('lcd',k.put(F,g,0,(c+e)/2,.03))}

 /* ================= buttons, dials, lamps ================= */
 const cap=(w,h,m=CAP)=>G([k.ext(k.shape(rc([[-w/2,-h/2,1.1],[w/2,-h/2,1.1],[w/2,h/2,1.1],[-w/2,h/2,1.1]])),1.5,m.clone(),.5)]);
 const btn=(id,u,v,o={})=>{const x=U(u),d=D(v),w=o.w||7.9,r=o.r||9.6;pp(rb(o.w?12.6:r,r,.1,1.2,RIM,0),x,d,S);const g=G([cap(w,o.h||7.9)]);if(o.n)k.put(g,tx(o.n,2.9,{color:INK}),0,0,2.06);if(o.guard)for(const s of [-1,1]){const q=k.ext(k.shape(rc([[-4.7,0],[4.7,0],[4.2,2.9,1],[-4.2,2.9,1]])),1.7,KN,.2);q.rotation.set(PI/2,PI/2,0,'XYZ');pp(q,x+s*5.4-.85,d,S)}k.part(id,pp(g,x,d,S+.1),{press:1});return g};
 const lab=(s,u,v,h=2.65,o={})=>pp(tx(s,h,{color:W,...o}),U(u),D(v),S+.05);
 const line=(...p)=>{for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i];pp(rect(Math.abs(c-a)/8.676+.45,Math.abs(d-b)/8.676+.45,.04,WHT),U((a+c)/2),D((b+d)/2),S)}};
 const led=(u,v,m)=>pp(G([k.cyl(1.75,.3,m||mt('#dfe5e6',{roughness:.25}))]),U(u),D(v),S);
 /* ribbed dial on a narrow neck. h = height */
 const dial=(r,h,n,o={})=>{const s=new T.Shape,C=n*8;for(let i=0;i<=C;i++){const a=i/C*2*PI,q=r-.32*Math.pow(.5+.5*Math.cos(a*n),4)*(r>9?1.3:1);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}const g=G([k.cyl(r*.72,1.8,KN)],[k.cyl(r-.1,2,KN),0,0,1.7],[k.ext(s,h-4.8,KN,.3),0,0,3.4],[lz([[r-.4,h-1.5],[r-.7,h-.7],[r-1.5,h-.25],[r*.6,h+.05],[.001,h+.2]],KN)]);if(o.mark)k.put(g,rect(.8,r*.6,.12,WHT),0,r*.48,h-.05);return g};
 const knob=(id,u,v,r,h,n,o={})=>k.part(id,pp(dial(r,h,n,o),U(u),D(v),S),{turn:1});
 {lab('AW-RP60',168,197,2.6);k.part('power',led(225,288));lab('POWER',225,330);k.part('alarm',led(381,288));lab('ALARM',381,330);
  btn('menu',225,443,{r:8.7});lab('MENU',225,510);btn('bars',381,443);lab('BARS',381,510);
  btn('store',225,590);lab('STORE',225,657);btn('delete',381,590);lab('DELETE',381,657);line([172,676],[434,676]);lab('PRESET',303,696);
  btn('awb',225,781,{guard:1});lab('AWB',225,847);btn('abb',381,781,{guard:1});lab('ABB',381,847);
  /* section lines */
  line([75,886],[551,886]);line([551,773],[551,1259]);line([1334,773],[1334,1259]);line([1334,886],[1570,886],[1570,1045]);line([570,1044],[1316,1044]);
  [630,838,1046,1254].forEach((u,i)=>{knob('fdial',u,679,6.25,12.3,20);lab('F'+(i+1),u,754,2.7)});
  line([314,971],[380,971]);knob('iris',225,985,10.1,11.8,28);lab('IRIS',138,1073);btn('irisauto',434,971,{guard:1});lab('AUTO',434,1037);
  line([718,1334],[784,1334]);knob('focus',630,1346,10.1,11.8,28);lab('FOCUS',518,1421);lab('OTAF',738,1421);btn('afauto',839,1334,{guard:1});lab('AUTO',839,1400);
  /* zoom rocker, turned 35.6 degrees */
  {const R=-35.6*PI/180,zh=x=>x<15.3?1.9+4.5*Math.pow(x/15.3,2.2):6.4-(x-15.3)/5.5*3.8,g=new T.Group,n=40,pr=[];for(let i=0;i<=n;i++){const q=i/n*2-1;pr.push([q*20.8,zh(Math.abs(q*20.8))])}
   const pl=rb(42.8,13.7,.1,1.4,RIM,0);pl.rotation.z=R;pp(pl,U(321),D(1263),S);const b=k.ext(k.shape([[-20.8,0],...pr,[20.8,0]]),11.8,KN,.4);b.rotation.x=PI/2;k.put(g,b,0,5.9,0);
   for(const x of [-11.9,-9.2,9.2,11.9])k.put(g,k.box(1.1,10.4,.7,KN),x,0,zh(Math.abs(x))+.35);g.rotation.z=R;k.part('zoom',pp(g,U(321),D(1263),S+.1))}
  lab('TELE',133,1253);lab('ZOOM',238,1341);lab('WIDE',355,1421);
  [630,786,942,1098,1254].forEach((u,i)=>{btn('pmem',u,824,{w:10.2,n:String(i+1)});btn('pmem',u,971,{w:10.2,n:String(i+6)});btn('camsel',u,1117,{w:10.2,n:String(i+1)});k.part('camled',led(u,1195))});
  lab('PRESET MEMORY SELECTION',942,898);lab('CAMERA SELECTION',942,1238);
  for(let i=0;i<=10;i++){const q=(240-30*i)*PI/180,e=i%10==0,o=k.cyl(e?.55:.4,.05,WHT);k.put(P,o,U(1254)+7.5*Math.cos(q),py(D(1334))+7.5*Math.sin(q),S)}
  knob('speed',1254,1334,6.25,12.3,20,{mark:1});lab('LOW',1183,1392,2.4);lab('HI',1311,1392,2.4);lab('PTZ SPEED',1254,1421);
  /* camera menu box */
  {const f=(e,r)=>[[1435,353],[1724,353],[1724,143],[1435,143]].map(([u,v],i)=>[U(u)+(i==0||i==3?e:-e),py(D(v))+(i<2?e:-e),r]);k.put(P,holed(f(0,1.6),[f(.4,1.3)],.05,WHT),0,0,S);k.put(P,plate([[U(1435),py(D(183))],[U(1724),py(D(183))],[U(1724),py(D(143)),1.6],[U(1435),py(D(143)),1.6]].map(p=>[...p,0].slice(0,3)),.06,WHT,0),0,0,S);lab('CAMERA OSD',1579,163,2.7,{color:INK})}
  line([1557,254],[1618,254]);knob('osdsel',1503,254,6.25,12.3,20);lab('SELECT',1503,328);btn('osdon',1660,254);lab('ON/OFF',1660,328);
  knob('f5',1503,443,6.25,12.3,20);lab('F5',1503,518);btn('exit',1660,443,{r:8.7});lab('EXIT',1660,505);
  [[1503,634],[1660,634],[1503,781],[1660,781]].forEach(([u,v],i)=>{btn('user',u,v);lab('USER '+(i+1),u,v+66)});btn('shift',1660,971);lab('SHIFT',1660,1037);
  pp(rb(15,15.4,.06,1.2,WHT,0),U(1452),D(988),S);lab('ENABLE',1452,1034,2.6,{color:INK});btn('enable',1452,971,{guard:1});
  lab('PAN',1771,1397,2.6);lab('TILT',1771,1421,2.6)}

 /* ================= pan and tilt lever ================= */
 {const j=U(1560),y0=py(D(1262)),RUB=mt('#0b0b0c',{roughness:.72,metalness:0,envMapIntensity:.4}),g=new T.Group;
  k.put(g,k.cyl(23.4,.12,RIM));k.put(g,lz([[22.9,0],[22.9,.8],[22.2,1.5],[21,1.7],[17.6,1.5],[17.2,.9],[16.2,.6],[15,.7]],mt('#08090a',{roughness:.4,metalness:0,envMapIntensity:.4})));
  /* shallow rubber cup around the stem */
  k.put(g,lz([[15.3,1.3],[14.7,1.5],[14,1.1],[11.6,.5],[8,.4],[7.2,1],[7,1.6]],RUB,.8));
  const h=n=>n/10.17,r=7.1,GRV=[];for(const u of [156,142,127,112,97,82]){const z=h(385-u)/Math.cos(A);GRV.push([r-.85,z-.12],[r-.85,z+.12]);if(u>82)GRV.push([r-.25,z+.45],[r,z+.72],[r-.25,z+1])}
  k.put(g,lz([[6.8,.5],[6.8,7.3],[6.5,7.7],[6.05,8],[6.95,11.3],[r,12],...GRV,[r,30.5],[r,34],[r-.4,34.9],[r-1.3,35.3],[.001,35.5]],RUB,.75));
  k.part('lever',k.put(P,g,j,y0,S))}

 /* ================= rear panel ================= */
 {const g=new T.Group;g.position.set(0,0,SD(90)-Z0-.5);g.rotation.y=PI;M.add(g);const X=u=>-(u-940.5)/8.68,Y=v=>(v-28)/8.68,ad=(o,u,v,z=0)=>k.put(g,o,X(u),Y(v),z);
  const strip=(u0,u1,v0,v1,s,c)=>{ad(rect((u1-u0)/8.68,(v1-v0)/8.68,.05,WHT),(u0+u1)/2,(v0+v1)/2);ad(tx(s,2.35,{color:INK}),c||(u0+u1)/2,(v0+v1)/2,.1)},ln=(u0,v0,u1,v1)=>ad(rect(Math.abs(u1-u0)/8.68+.3,Math.abs(v1-v0)/8.68+.3,.04,WHT),(u0+u1)/2,(v0+v1)/2),sm=(s,u,v,h=2.2)=>ad(tx(s,h,{color:W}),u,v,.06);
  strip(148,361,265,295,'12 V ⎓ IN');strip(364,554,265,295,'IP CONT');strip(556,1204,265,295,'SERIAL CONT',957);strip(1200,1722,411,440,'TALLY/GPIO');strip(405,697,411,440,'SIGNAL GND');strip(148,403,438,468,'POWER');
  ln(555,75,555,262);ln(1358,75,1358,268);ln(1204,268,1358,268);ln(1202,296,1202,411);ln(1720,264,1720,411);ln(149,298,149,438);ln(402,298,402,438);ln(405,298,405,411);ln(695,298,695,411);
  sm('LAN',455,90);sm('RS-422',957,83);ln(578,100,1337,100);sm('ON',378,410);
  /* power in, 4-pin XLR, male */
  {const x=G([rb(24.2,22.4,1.4,1,SIL,.2)],[k.ring(9.2,8.1,1.8,BLK)],[k.cyl(8.1,.1,DEEP),0,0,1.45]);for(const [u,v] of [[238,127],[273,145],[290,180],[255,197]])k.put(x,k.cyl(.95,3.2,GOLD,{seg:14}),-(u-256)/8.68,(v-163)/8.68,1);for(const [u,v] of [[177,93],[333,231]])k.put(x,screw(2.5),-(u-256)/8.68,(v-163)/8.68,1.4);k.part('dc',ad(x,256,163))}
  k.part('lan',ad(rj(18.8,15.5,1),455,175));[645,801,957,1113,1269].forEach((u,i)=>{k.part('serial',ad(rj(17,13.5),u,165));sm(String(i+1),u,248)});
  {const q=(s,h)=>[[-18.2*s,-h],[18.2*s,-h],[19.6*s,h],[-19.6*s,h]].map(p=>[...p,1.8]),x=G([rb(43.6,11.9,.9,1,SIL,.1)],[rb(54,8,.7,3.8,SIL,.1)]);k.put(x,holed(q(1,4.1),[q(.96,3.5)],4,SIL),0,0,.8);k.put(x,plate(q(.94,3.3),3.4,mt('#0d0e0f',{roughness:.6}),.05),0,0,.8);
   for(let i=0;i<25;i++){const a=i<13,j=a?i-6:i-13-5.5;k.put(x,k.cyl(.62,.05,mt('#000000',{roughness:1}),{seg:12}),-j*2.76,a?1.42:-1.42,4.26);k.put(x,k.ring(.72,.6,.04,GOLD),-j*2.76,a?1.42:-1.42,4.27)}
   for(const s of [1,-1])k.put(x,G([k.cyl(3.4,3.6,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,3.62]),s*23.5,0,.6);k.part('gpio',ad(x,1461,323))}
  {const x=G([rb(23,16,1,1,BLK,.3)],[k.frame(19,12.8,1.6,1,.8,KN),0,0,.6]),w=k.ext(k.shape([[-7.5,0],[7.5,0],[7.5,1.2],[4.5,1.7],[-7.5,3.2]]),10.2,BLK,.2);w.rotation.x=PI/2;k.put(x,w,0,5.1,.6);k.part('switch',ad(x,257,367))}
  {const x=G([rb(21.2,11.2,.06,5.5,mt('#d5dcd8',{roughness:.5}),0)],[screw(4.2,SIL,2.4),-(506-550)/8.68,0,.1]);k.part('gnd',ad(x,550,353));ln(434,328,434,349);ln(418,328,450,328);for(const u of [418,434,450]){const s=rect(.4,2.8,.04,WHT);s.rotation.z=-.46;ad(s,u+4.5,318)}}
  for(const u of [593,1287])ad(G([k.ring(4,3.4,.3,BLK)],[screw(3.3,STEEL,1.2)]),u,483)}
};
