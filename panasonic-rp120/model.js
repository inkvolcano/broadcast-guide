/* Panasonic AW-RP120, 3D model.
   Scale: 1 unit = 28 mm. Built in millimetres inside one group that is scaled by 1/28.
   Positions are measured on the maker's appearance drawing (AW-RP120G_cad.pdf), 4.63 px per mm on the panel and the rear, 3.93 px per mm from the side.
   Colours follow the photos in the maker's AW-RP120G brochure. Panel group: x to the right, y away from you, z out of the panel. */
window.RP120_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,DEEP,SIL,NI,STEEL,GOLD,skin,rc,plate,rb,rect,holed,G,tx,mix,screw,rj,lz}=t,PI=Math.PI;
 const SHELL=rough('#060707','shell',{roughness:.62,metalness:0,envMapIntensity:.34}),SHEET=rough('#08090a','sheet',{roughness:.85,metalness:0,envMapIntensity:.22}),GREY=mt('#24272c',{roughness:.8,metalness:0,envMapIntensity:.25}),KN=mt('#0a0a0b',{roughness:.6,metalness:0,envMapIntensity:.24}),CAP=mt('#dfe5e8',{roughness:.35}),RIM=mt('#040405',{roughness:.6}),WHT=mt('#e6eaea',{roughness:.6}),RED=mt('#8e0710',{roughness:.6,envMapIntensity:.2}),BLUE=mt('#06459a',{roughness:.6,envMapIntensity:.2}),W='#eef1f1',OR='#e8a226',INK='#16181a';
 const SL=(74.3-52.5)/249.6,A=Math.atan(SL),M=new T.Group;M.scale.setScalar(1/28);M.rotation.x=-(PI/2-A);M.position.set(0,-1.2,0);k.scene.add(M);
 const X=u=>(u-826)/4.63,Y=v=>(655-v)/4.63,on=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),at=(o,u,v,z=.12,g=M)=>k.put(g,o,X(u),Y(v),z);

 /* ================= housing ================= */
 {const ol=(w,h,r,n=8)=>{const o=[],arc=(cx,cy,s)=>{for(let j=0;j<=n;j++){const q=s+j/n*PI/2;o.push([cx+r*Math.cos(q),cy+r*Math.sin(q)])}},ln=(x0,x1,y,m)=>{for(let j=1;j<m;j++)o.push([mix(x0,x1,j/m),y])};
   arc(w-r,h-r,0);ln(w-r,-(w-r),h,60);arc(-(w-r),h-r,PI/2);arc(-(w-r),-(h-r),PI);arc(w-r,-(h-r),PI*1.5);return o};
  /* the rear edge is cut higher between the sides, so that the connectors are free */
  const o0=ol(171,132.5,6.6),low=([x,y])=>y>131?-mix(10.8,17,Math.max(0,Math.min(1,(Math.abs(x)-146.5)/10))):-17,L=(o,f)=>o.map((p,i)=>[p[0],p[1],f(o0[i])]);
  on(skin([L(ol(168.6,130.2,5),low),L(o0,low),L(ol(169.6,131.2,6),()=>-1.2),L(ol(169.2,130.8,5.7),()=>-.4),L(ol(168.4,130,5.2),()=>0),L(ol(167.4,129,4.6),()=>0)],SHELL,{ring:true,lim:.82}));
  on(plate([[-168,-130,5],[168,-130,5],[168,130,5],[-168,130,5]],.4,SHELL,0),0,0,-.42);
  const u=k.mesh(new T.PlaneGeometry(338,259),SHELL);u.rotation.y=PI;on(u,0,-.6,-16.8);
  /* printed sheet with a fine edge */
  const s=e=>[[X(50)-e,Y(1238)-e,3],[X(1602)+e,Y(1238)-e,3],[X(1602)+e,Y(77)+e,3],[X(50)-e,Y(77)+e,3]];on(plate(s(.35),.04,RIM,0),0,0,.01);on(plate(s(0),.08,SHEET,0),0,0,.03);
  /* case with the sloping underside */
  const y0=-132.5+12.4,y1=y0+249.6,c=k.ext(k.shape(rc([[y0,-10],[y0,-52.5,1],[y1,-74.3,1],[y1,-10]])),316.6,SHELL,.3);c.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));on(c,-158.3);
  for(const s of [-1,1])for(const y of [-81.5,58.5]){const g=G([k.ring(1.9,1.5,.08,STEEL)],[k.cyl(1.5,.06,mt('#000000',{roughness:1}))]);const q=new T.Group;q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,s,0),new T.Vector3(0,0,1),new T.Vector3(s,0,0)));q.position.set(s*158.65,y,-39);M.add(q);k.part('mount',k.put(q,g,0,0,0))}
  /* feet and screws underneath, in the frame of the sloping plate */
  const B=new T.Group;B.position.set(0,y0,-52.5);B.rotation.x=PI-A;B.rotation.order='XYZ';M.add(B);
  const F=(o,x,d)=>on(o,x,-d,0,B);for(const x of [-131,131]){F(k.cyl(6,2.8,mt('#0b0b0c',{roughness:.95})),x,18.6);F(k.cyl(6,2.8,mt('#0b0b0c',{roughness:.95})),x,228.6)}
  for(const [x,y] of [[-164.5,58],[-164.5,-83.5],[164.5,58],[164.5,-83.5],[-80,-126.3],[80,-126.3]]){const q=screw(2.8,SIL,1.2);q.rotation.x=PI;on(q,x,y,-17)}}

 /* ================= shared parts ================= */
 const lab=(s,u,v,h=2.4,o={})=>{const z=tx(s,h,{color:W,...o});return at(z,u,v,o.z||.2)},line=(p,z=.13,mm=WHT,w=.4)=>{for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i];at(rect(Math.abs(c-a)/4.63+w,Math.abs(d-b)/4.63+w,.03,mm),(a+c)/2,(b+d)/2,z)}};
 const box=(u0,v0,u1,v1,r=1.6,z=.13,w=.4,m=WHT)=>{const f=e=>[[X(u0)+e,Y(v1)+e,r-e*.6],[X(u1)-e,Y(v1)+e,r-e*.6],[X(u1)-e,Y(v0)-e,r-e*.6],[X(u0)+e,Y(v0)-e,r-e*.6]];on(holed(f(0),[f(w)],.03,m),0,0,z)};
 const fill=(u0,v0,u1,v1,r,m,z)=>on(plate([[X(u0),Y(v1),r],[X(u1),Y(v1),r],[X(u1),Y(v0),r],[X(u0),Y(v0),r]],.03,m,0),0,0,z);
 const geo={},cap=(w,h)=>{const q=geo[w+'x'+h]??=k.ext(k.shape(rc([[-w/2,-h/2,1.1],[w/2,-h/2,1.1],[w/2,h/2,1.1],[-w/2,h/2,1.1]])),1.5,CAP,.5).geometry;return k.mesh(q,CAP.clone())};
 const btn=(id,u,v,o={})=>{const w=o.w||7.5,h=o.h||7.5;at(rb(w+1.7,h+1.7,.5,1.1,RIM,.1),u,v,.14);const g=G([cap(w,h)]);if(o.n)k.put(g,tx(o.n,2.9,{color:INK}),0,0,2.06);
  if(o.guard)for(const s of [-1,1]){const q=k.ext(k.shape(rc([[-4.6,0],[4.6,0],[4.1,3,1],[-4.1,3,1]])),1.9,KN,.2);q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));at(q,u+s*5.35*4.63-.95*4.63,v,.14)}
  return k.part(id,at(g,u,v,.35),{press:1,zoom:o.zoom})};
 const led=(id,u,v,r=1.7)=>k.part(id,at(k.cyl(r,.3,mt('#dfe5e6',{roughness:.25})),u,v,.12));
 const num=(id,s,u,v,w=5,h=2.9)=>k.part(id,at(G([rb(w,h,.1,.7,mt('#dfe5e6',{roughness:.3}),0)],[tx(s,2.1,{color:INK}),0,0,.14]),u,v,.13));
 /* round knob, ribbed below, smooth above; sizes from the side view */
 const knob=(id,u,v,r,h,n,o={})=>{const s=new T.Shape,C=n*8;for(let i=0;i<=C;i++){const a=i/C*2*PI,q=r-(r>9?.42:.34)*Math.pow(.5+.5*Math.cos(a*n),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}
  const g=G([k.cyl(r*.72,1.4,KN)],[k.cyl(r+.15,2.2,KN),0,0,1.3],[k.ext(s,h-5.2,KN,.3),0,0,3.5],[lz([[r-.4,h-1.7],[r-.65,h-.8],[r-1.4,h-.2],[r*.6,h],[.001,h]],KN)]);if(o.mark)k.put(g,rect(.8,r*.62,.1,WHT),0,r*.5,h);
  if(o.ring){at(k.ring(8.1,6.75,.35,o.ring),u,v,.12);at(k.cyl(6.75,.1,RIM),u,v,.12)}return k.part(id,at(g,u,v,.2),{turn:1})};
 const dots=(u,v)=>{for(let i=0;i<=10;i++){const q=(240-30*i)*PI/180,e=i%10==0;k.put(M,k.cyl(e?.6:.36,.04,WHT),X(u)+7.7*Math.cos(q),Y(v)+7.7*Math.sin(q),.13)}};

 /* ================= left side ================= */
 lab('REMOTE CAMERA CONTROLLER   AW-RP120',470,130,2.6);
 led('power',158,179);lab('POWER',163,201);led('alarm',282,179);lab('ALARM',282,201);
 box(110,254,331,441,2.2);
 [['iris',158,'OPEN','CLOSE','IRIS'],['zoom',220,'TELE','WIDE','ZOOM'],['focus',282,'FAR','NEAR','FOCUS']].forEach(([n,u,a,b,c])=>{lab(a,u,270);lab(b,u,404);lab(c,u,425);for(let i=0;i<6;i++)k.part('ind',at(rect(2,2,.12,mt('#dfe5e6',{roughness:.3})),u,291+i*18.6,.12))});
 btn('bars',404,310,{guard:1});lab('BARS',404,340);btn('awb',404,384,{guard:1});lab('AWB',404,414);btn('abb',562,384,{guard:1});lab('ABB',558,414);
 const enable=(id,u,v,s='ENABLE')=>{fill(u-36,v-25,u+36,v+(s=='ENABLE'?41:48),1.5,WHT,.13);btn(id,u,v,{guard:1});s=='ENABLE'?lab(s,u,v+31,2.5,{color:INK}):(lab('MEM',u,v+28,2.3,{color:INK}),lab('ENABLE',u,v+39,2.3,{color:INK}))};
 enable('encol',562,310);
 line([[437,384],[462,384]]);line([[506,384],[530,384]]);
 {for(let i=0;i<8;i++){const q=rect(.28,.75,.03,WHT);q.rotation.z=i*PI/4;k.put(M,q,X(473)-1.15*Math.sin(i*PI/4),Y(376)+1.15*Math.cos(i*PI/4),.13)}at(k.cyl(.55,.03,WHT),473,376);at(k.ring(.75,.5,.03,WHT),473,392);lab('NG',491,376,2.2);lab('OK',491,392,2.2)}
 btn('wb',404,462);lab('A',404,492);btn('wb',483,462);lab('B',483,492);btn('wb',562,462);lab('ATW',562,492);line([[381,500],[586,500]]);lab('WHITE BAL',483,510);
 line([[426,541],[462,541]]);btn('gainauto',404,541);lab('AUTO',404,570);btn('gain',483,541);lab('GAIN',483,570);btn('detail',562,541);lab('DETAIL',562,570);line([[458,579],[586,579]]);line([[522,579],[522,594],[540,594]]);lab('F1/F2',561,594,2.4,{color:OR});
 knob('rbgain',158,505,6.2,12.2,20,{ring:RED});knob('rbgain',282,505,6.2,12.2,20,{ring:BLUE});line([[123,551],[317,551]]);lab('R/B GAIN',220,563);
 knob('rbped',158,638,6.2,12.2,20,{ring:RED});knob('rbped',282,638,6.2,12.2,20,{ring:BLUE});line([[123,685],[317,685]]);lab('R/B PED',220,697);
 knob('ped',404,638,6,12.2,20);lab('PED',404,679);
 line([[61,714],[609,714]],.13,WHT,.3);line([[1042,714],[1591,714]],.13,WHT,.3);
 line([[208,796],[281,796],[281,783]]);knob('iris',161,796,9.9,11.5,28);lab('IRIS',161,853);btn('irisauto',281,746);lab('AUTO',281,774);
 enable('enlens',562,746);
 line([[362,855],[300,855],[300,922]]);dots(404,856);knob('zspeed',404,856,6,12.2,20,{mark:1});lab('LOW',362,889,2.2);lab('HI',436,889,2.2);lab('SPEED',404,905);
 /* zoom rocker */
 {const R=-35.7*PI/180,zh=x=>x<15.3?1.9+4.5*Math.pow(x/15.3,2.2):6.4-(x-15.3)/5*3.6,g=new T.Group,n=40,pr=[];for(let i=0;i<=n;i++){const q=i/n*2-1;pr.push([q*20.2,zh(Math.abs(q*20.2))])}
  const pl=rb(41.6,13.6,.1,1.4,RIM,0);pl.rotation.z=R;at(pl,286,952,.13);const b=k.ext(k.shape([[-20.2,0],...pr,[20.2,0]]),11.6,KN,.4);b.rotation.x=PI/2;k.put(g,b,0,5.8,0);
  for(const x of [-13.4,-11,-8.6,8.6,11,13.4])k.put(g,k.box(1,10.2,.6,KN),x,0,zh(Math.abs(x))+.3);g.rotation.z=R;k.part('zoom',at(g,286,952,.2))}
 lab('TELE',194,951);lab('ZOOM',246,991);lab('WIDE',306,1031);
 line([[541,855],[498,855],[498,1120],[472,1120]]);line([[498,1052],[522,1052]]);
 btn('afauto',562,856);lab('AUTO',562,884);btn('otaf',562,934);lab('OTAF',562,961);
 dots(562,1053);knob('fspeed',562,1053,6,12.2,20,{mark:1});lab('LOW',519,1085,2.2);lab('HI',593,1085,2.2);lab('SPEED',562,1101);
 knob('focus',401,1121,14.9,11.5,40);lab('FOCUS',401,1204);

 /* ================= middle field ================= */
 {const scr=k.screen(59.6,14.8,1000,(g,w,h,st)=>RP120_LCD.draw(g,w,h,st&&st.l1!=null?st:{}));at(rb(61.4,16.6,.12,.8,RIM,0),826,199,.12);k.part('lcd',at(G([rect(60,15.2,.05,DEEP)],[scr,0,0,.1]),826,199,.24));for(const [n,v] of [['F1',181],['F2',213]]){line([[969,v],[1001,v]]);lab(n,1012,v,2.4,{color:OR})}}
 fill(619,253,1032,1225,1.4,GREY,.12);box(619,253,1032,1225,1.4,.15,.25,mt('#4a4f55'));
 fill(701,262,951,437,1.8,SHEET,.16);box(701,262,951,437,1.8,.2,.3);
 {const z=.24,L=(s,u,v,h=2.3,o={})=>lab(s,u,v,h,{z:.3,...o}),B=(id,u,v,o)=>{const g=btn(id,u,v,o);g.position.z+=.12;return g};
  L('OPERATION MODE',826,275);box(712,287,939,357,1.2,z,.3);
  B('mode',742,310);L('MENU',742,342,2.3,{color:OR});B('mode',826,310);L('PMEM',826,342);B('mode',909,310);L('TMEM',909,342);box(884,333,934,351,.9,z,.25);
  num('pglamp','1',642,340);num('pglamp','2',676,340);k.parts.pglamp.forEach(q=>q.obj.position.z+=.1);
  B('page',659,384);L('PMEM',663,412,2.2);L('PAGE',663,424,2.2);
  B('memmode',742,384,{guard:1});L('MEM',742,412,2.2);L('STORE',742,424,2.2);B('memmode',826,384,{guard:1});L('MEM',826,412,2.2);L('DELETE',826,424,2.2);B('memmode',909,384,{guard:1});L('RESTORE',909,415,2.3);box(874,406,945,424,.9,z,.25);
  enable('enmem',992,310,'MEM ENABLE');B('memset',992,384);L('MEM',992,412,2.2);L('SETTING',992,424,2.2);
  const CX=[659,742,826,909,992],RY=[462,541,619,698,777,856,934,1013,1091,1170],IDS=i=>i<20?'num':'menunum';
  const MN=[['SHUTTER','ND FILTER','FUNCTION','SET UP','SET UP'],['PAN','TILT','ZOOM','FOCUS','PTZ ADJ'],['PM GRP 1','PM GRP 2','PM GRP 3','PM GRP 4','USER'],['CTRL TYPE','AUTO IP','SWAP IP','MANU IP','PORT NO'],['SET UP','FUNCTION','INPUT','TALLY','GPI OUT'],['SAVE','LOAD','DELETE','SYSTEM','ALARM']];
  RY.forEach((v,r)=>CX.forEach((u,c)=>{const i=r*5+c;B(IDS(i),u,v,{w:9.8,h:7,n:String(i+1)});if(r<2||i==10||i==11){L(i==10?'START':i==11?'STOP':String(i+1),u,v+32,2.2);box(u-(i<10?23:27),v+24,u+(i<10?23:27),v+41,.8,z,.22)}if(r>3)L(MN[r-4][c],u-(r==4&&c<2?4:0),v+27,2.05,{color:OR})}));
  const S=(v,s,u,a,b)=>{L(s,u,v,2.25);const w=s.length*4.9+8;line([[a,v],[u-w,v]],z,WHT,.25);line([[u+w,v],[b,v]],z,WHT,.25)};
  S(819,'CAMERA OPERATION',784,625,944);S(819,'RP',988,958,1027);S(898,'PTZF DIRECTION/ADJUST',830,625,1027);S(976,'PMEM GROUP/USER BUTTON SETUP',826,625,1027);S(1054,'CAMERA CONNECTION SETUP',826,625,1027);S(1133,'SWITCHER LINK',742,625,860);S(1133,'MISC 1',950,874,1027);S(1212,'SD CARD',742,625,860);S(1212,'MISC 2',950,874,1027)}

 /* ================= right side ================= */
 line([[1171,167],[1280,167]]);line([[1171,268],[1211,268],[1211,167]]);line([[1299,190],[1299,248]]);
 knob('fdial',1142,168,6,12.2,20);lab('F1',1142,206,2.4,{color:OR});knob('fdial',1142,268,6,12.2,20);lab('F2',1142,308,2.4,{color:OR});
 btn('osd',1299,167);lab('CAMERA OSD',1299,128);btn('exit',1299,268);lab('EXIT',1299,308);
 {/* cover of the memory card slot, with its finger hollow */
  const y=v=>-(v-173)/4.63,p=[];for(let i=0;i<=16;i++){const q=i/16*2-1;p.push([q*12.5-1.5,3+1.35*q*q])}
  const b=k.ext(k.shape([[y(268),0],[y(268),4.9],[-14.6,4.9],...p.map(([a,h])=>[a,h]),[11.6,4.9],[y(77),4.9],[y(77),0]]),7.6,KN,.35);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));at(rb(8.9,42.6,.1,1,RIM,0),1522.5,173,.12);k.part('card',at(G([b,-3.8]),1522.5,173,.15));
  k.part('cardled',at(rect(1.8,3.8,.12,mt('#dfe5e6',{roughness:.3})),1528,282,.12));lab('SD HC',1468,191,2.3);
  at(holed([[-1.7,-1.6,.3],[1.7,-1.6,.3],[1.7,1.6,.3],[-1.7,1.6,.3]],[[[-1.4,-1.3],[1.4,-1.3],[1.4,1.3],[-1.4,1.3]]],.03,WHT),1563,196)}
 box(1042,324,1552,488,1.4);
 [1090,1195,1300,1405].forEach((u,i)=>{btn('user',u,362,{w:7.4,h:4.8});lab('USER '+(i+1),u,340);lab('PM GRP '+(i+1),u,388,2.2);box(u-37,379,u+37,397,.7,.13,.25);btn('user',u,431,{w:7.4,h:4.8});lab('USER '+(i+5),u,409);lab('SCENE '+(i+1),u,457,2.2);box(u-37,448,u+37,466,.7,.13,.25)});
 lab('USER/PMEM GROUP/SCENE',1300,476,2.3);enable('enuser',1502,362);btn('shift',1502,431);lab('SHIFT',1502,463);box(1466,453,1539,473,.7,.13,.25);
 [1090,1169,1247,1326,1405].forEach((u,i)=>{led('camled',u,502);led('camled',u,580);btn('camsel',u,541,{w:9.8,h:7,n:String(i+1)});btn('camsel',u,619,{w:9.8,h:7,n:String(i+6)})});lab('CAMERA SELECT/GROUP SELECT',1291,652);
 lab('SELECT',1502,508);btn('select',1502,541,{guard:1});
 {for(let i=0;i<8;i++){const q=rect(.28,.75,.03,WHT);q.rotation.z=i*PI/4;k.put(M,q,X(1470)-1.15*Math.sin(i*PI/4),Y(573)+1.15*Math.cos(i*PI/4),.13)}at(k.cyl(.55,.03,WHT),1470,573);at(k.ring(.75,.5,.03,WHT),1470,587);lab('CAMERA',1510,573,2.2);lab('GROUP',1505,587,2.2)}
 for(let i=0;i<10;i++)num('grplamp',String(i+1),1083+i*46.35,687);lab('CAMERA GROUP',1286,704,2.3);
 enable('enpt',1090,746);line([[1098,986],[1090,986],[1090,1092]]);dots(1090,1130);knob('pspeed',1090,1130,6,12.2,20,{mark:1});lab('LOW',1050,1163,2.2);lab('HI',1121,1163,2.2);lab('SPEED',1090,1180);
 lab('PAN',1062,943,2.4);lab('TILT',1284,1160,2.4);
 for(const [u,v,a] of [[1284,743,0],[1284,1143,PI],[1084,943,PI/2],[1486,943,-PI/2]]){const q=k.ext(k.shape([[-1.2,-1],[1.2,-1],[0,1.1]]),.03,WHT,0);q.rotation.z=a;at(q,u,v)}

 /* ================= pan and tilt lever, profile from the side view ================= */
 {const RUB=mt('#0b0b0c',{roughness:.72,metalness:0,envMapIntensity:.4}),g=new T.Group;
  k.put(g,lz([[41.3,0],[41.3,.6],[40.8,1.1],[40,1.3],[27.8,1.3],[27.2,.8],[27,.3]],mt('#0a0b0c',{roughness:.45,metalness:0,envMapIntensity:.4}),.8));k.put(g,k.cyl(27.2,.3,DEEP));
  for(const s of [-1,1])for(const q of [-1,1]){k.put(g,k.ring(4,3.3,.2,RIM),s*25,q*25,1.3);k.put(g,G([k.cyl(3.2,1.1,mt('#2b2d30',{metalness:.6,roughness:.4}))],[k.cyl(1.35,.05,DEEP,{seg:6}),0,0,1.12]),s*25,q*25,1.2)}
  const be=(z0,z1,ro,ri)=>{const o=[];for(let i=0;i<=10;i++){const q=-PI/2+i/10*PI;o.push([ri+(ro-ri)*(.35+.65*Math.cos(q)),(z0+z1)/2+(z1-z0)/2*Math.sin(q)])}return o};
  const lev=G([lz([[26.6,.4],[26,1.5],[24,2.2],[19,3],[15.5,4],[13,5.2],[11.7,6.9],[11.6,8.6],[12.4,10.3],...be(10.6,15.6,18.9,12.6),[11.6,16.4],[11.3,17.3],[11.6,18.1],...be(18.6,24,18.9,12.6),[12.6,24.4],[12.5,25.9]],RUB,.75)],[k.ring(12.7,8,.7,mt('#17181a',{roughness:.3})),0,0,25.7],
   [lz([[12.6,26.6],[13.6,27],[14.4,28.6],[14.5,30],[14.75,34],[15.9,52],[17.1,69],[18.65,84.6],[18.5,84.75],[18.68,84.9],[19,92.6],[18.9,93],[19,93.4],[18.6,96],[17.4,97.8],[15.7,98.8],[13,99.2]],RUB,.8)],[lz([[15.2,98.8],[14.8,99.5],[13,99.8],[8.4,99.7],[8,99.4],[.001,99.3]],mt('#060607',{roughness:.35,metalness:0,envMapIntensity:.5}),.85)]);
  k.put(g,lev);k.part('lever',at(g,1284,943,.12),{zoom:7})}

 /* ================= rear panel ================= */
 {const g=new T.Group;g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));g.position.set(0,129.5,0);M.add(g);
  const rx=u=>-(u-826)/4.63,ry=v=>(v-395)/4.63,ad=(o,u,v,z=.3)=>k.put(g,o,rx(u),ry(v),z),PL=mt('#101113',{roughness:.7,metalness:.1,envMapIntensity:.3}),S=(s,u,v,h=2.4)=>ad(tx(s,h,{color:W}),u,v,.52),ln=(a,b,c,d)=>ad(rect(Math.abs(c-a)/4.63+.3,Math.abs(d-b)/4.63+.3,.03,WHT),(a+c)/2,(b+d)/2,.46);
  /* back plate, and the edge of the bottom plate below it */
  {const q=(u,v,r=0)=>[rx(u),ry(v),r];k.put(g,plate([q(114,114),q(114,314),q(132,336,3),q(150,345,2),q(1503,345,2),q(1522,336,3),q(1538,314),q(1538,114)].reverse(),.4,PL,.05),0,0,.05);k.put(g,plate([q(114,57),q(114,111),q(1538,111),q(1538,57)].reverse(),.5,SHELL,.05),0,0,.05)}
  /* rows of small holes, leaving out the places with print */
  {const pts=[];for(let r=0;r<20;r++)for(let i=0;i<120;i++){const u=388+i*12+(r%2?6:0),v=121+r*11.5;if(u>1532||v>342)continue;if(u>572&&u<616&&v>152&&v<180)continue;if(v>238&&!(u>506&&u<699||u>1513&&u<1532&&v<330))continue;pts.push([rx(u),ry(v)])}
   const I=new T.InstancedMesh(new T.CircleGeometry(.42,10),mt('#000000',{roughness:1,metalness:0}),pts.length),m4=new T.Matrix4;pts.forEach((p,i)=>{m4.setPosition(p[0],p[1],.47);I.setMatrixAt(i,m4)});g.add(I)}
  for(const u of [155,826,1497])ad(G([k.ring(3.9,3.2,.3,RIM)],[screw(3.1,SIL,1.4)]),u,88,.5);for(const [u,v] of [[362,332],[826,332],[1289,332]])ad(G([k.ring(4,3.2,.3,RIM)],[screw(3.1,SIL,1.4)]),u,v,.46);
  ln(242,114,242,237);ln(378,114,378,237);ln(116,220,378,220);ln(116,237,378,237);ln(242,240,242,345);ln(378,240,378,318);ln(498,240,498,343);ln(116,326,498,326);ln(705,250,705,343);ln(798,250,798,343);ln(1224,250,1224,343);ln(1508,250,1508,343);ln(705,326,1508,326);ln(705,343,1508,343);
  /* 12 V input, 4-pin, male */
  {const x=G([rb(24,21.8,1.4,1,SIL,.2)],[k.ring(8.6,7.6,2,BLK)],[k.cyl(7.6,.1,DEEP),0,0,1.45]);for(const [u,v] of [[163,146],[182,155],[191,174],[173,182]])k.put(x,k.cyl(.95,3.2,GOLD,{seg:14}),-(u-173)/4.63,(v-166)/4.63,1);for(const [u,v] of [[131,130],[215,204]])k.put(x,screw(2.3,SIL,1),-(u-173)/4.63,(v-166)/4.63,1.4);k.part('dc',ad(x,173,166))}S('12V ⎓ IN',178,228);
  {const x=G([k.ring(4.8,4,.2,RIM)],[screw(4,SIL,2.4)]);k.part('gnd',ad(x,310,166,.46));ln(310,196,310,212);ln(300,196,320,196);for(const u of [301,310,319]){const s=rect(.3,1.7,.03,WHT);s.rotation.z=-.5;ad(s,u+3,191,.46)}}S('SIGNAL GND',310,228);
  {const x=G([rb(21.6,15.4,1.1,.9,BLK,.3)],[k.frame(18.6,12.6,1.5,.9,.8,KN),0,0,.6]),w=k.ext(k.shape([[-8,0],[8,0],[8,3],[5,1.6],[-8,1]]),10.8,BLK,.2);w.rotation.x=PI/2;k.put(x,w,0,5.4,.7);k.part('switch',ad(x,172,276))}S('ON',222,319,2.1);S('POWER',169,335);
  /* D-sub sockets */
  const dsub=(n,hw,sx,nu)=>{const q=s=>[[-hw*s+.9,-4],[hw*s-.9,-4],[hw*s,4],[-hw*s,4]].map(p=>[...p,1.8]),x=G([rb(hw*2+3,11,.7,.8,SIL,.1)]);k.put(x,holed(q(1),[q(.95).map(([a,b,r])=>[a,b*.86,r])],4.6,SIL),0,0,.6);k.put(x,plate(q(.94).map(([a,b,r])=>[a,b*.84,r]),4,mt('#0d0e0f',{roughness:.6}),.05),0,0,.6);const a=Math.ceil(n/2),b=n-a;for(let i=0;i<n;i++){const t=i<a,j=t?i-(a-1)/2:i-a-(b-1)/2;k.put(x,k.cyl(.62,.05,mt('#000000',{roughness:1}),{seg:12}),-j*2.76,t?1.42:-1.42,4.66);k.put(x,k.ring(.72,.6,.04,GOLD),-j*2.76,t?1.42:-1.42,4.67)}for(const s of [1,-1])k.put(x,G([k.cyl(3,4.4,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,4.42]),s*sx,0,.3);return x};
  k.part('remote',ad(dsub(9,8.6,12.5),311,281));S('REMOTE',300,335);
  k.part('contrast',ad(G([k.ring(3.1,2.6,.15,RIM)],[screw(2.5,SIL,.6)]),437,272,.46));S('LCD CONTRAST',440,335,2.1);
  k.part('lan',ad(rj(16.4,13),752,280));S('LAN',752,335);
  [844,928,1011,1095,1178].forEach((u,i)=>{k.part('serial',ad(rj(16.4,13),u,280));S(String(i+1),u+5,318,2.1)});S('TO PAN/TILT HEAD',1012,335);
  k.part('gpio',ad(dsub(25,19.5,23.5),1366,280));S('TALLY/GPI',1366,335);
  k.part('wire',ad(G([k.frame(7.4,3.6,.12,.35,.3,mt('#3c4044'))],[rect(6.8,3,.06,mt('#000000',{roughness:1}))]),594,166,.45))}
};
