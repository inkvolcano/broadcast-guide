/* 3D models of the Ultimatte 11 main unit and the first Smart Remote 4. Millimeters, measured in the drawings of the manual (pages 4, 7, 12, 14 to 17). */
const U1_REM0={unit:2,on:[1,2,3,4,5],air:5,alt:0,q:[],qn:0};const U1_S0=U1_START();
const U1_USB=(k,b)=>{const s=b.s,g=new THREE.Group;g.add(k.frame(14.4*s,6.6*s,2.2*s,.6*s,.7*s,b.nickel()));k.put(g,k.box(13.2*s,5.4*s,.3*s,b.black()),0,0,.2*s);k.put(g,k.box(11.4*s,1.9*s,1.2*s,b.body('#e6e8e8')),0,.9*s,.9*s);return g};
const U1_EAR=(k,s,d)=>{const w=12.7,h=88.9,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(v=>v*s)));for(const y of [-66.7,66.7]){const p=new THREE.Path,x=d*2*s;p.absellipse(x,y*s,5*s,3.4*s,0,Math.PI*2);sh.holes.push(p)}return sh};
const U1_REMOTE=k=>{
 const s=11/431.8,b=BM(k,s),W=431.8,H=174.8,T=THREE,io=b.io(1),P=b.map(0,0,W,H),root=k.group(null,0,0,0),fc='#6b7072',fk='#121415',D1=32,D2=70,zf=35,LY=115;
 const F=k.group(k.face(root,'left',0,0,0),0,0,zf*s),R=k.group(k.face(root,'right',0,0,0),0,0,zf*s);/* R: z 35.3 = the back of the thick part; front plane at +35 */
 const rr=(r,y1,y2,lo)=>{const a=W/2*s,t=(H/2-y1)*s,d=(H/2-y2)*s,q=r*s,g=new T.Shape;g.moveTo(-a+(lo?q:0),d);g.lineTo(a-(lo?q:0),d);if(lo)g.absarc(a-q,d+q,q,-Math.PI/2,0);g.lineTo(a,t-q);g.absarc(a-q,t-q,q,0,Math.PI/2);g.lineTo(-a+q,t);g.absarc(-a+q,t-q,q,Math.PI/2,Math.PI);g.lineTo(-a,d+(lo?q:0));if(lo)g.absarc(-a+q,d+q,q,Math.PI,Math.PI*1.5);return g};
 k.put(F,k.ext(rr(25,0,H,1),D1*s,b.body(fc),.8*s),0,0,-D1*s);k.put(F,k.ext(rr(25,0,LY,0),(D2-D1)*s,b.body(fc),0),0,0,-D2*s);
 /* black front plate inside the light rim */
 k.put(F,k.rbox((W-7)*s,(H-7)*s,.4*s,21.5*s,b.body(fk),0),0,0,.05*s);
 /* sloping ends of the side walls */
 for(const d of [-1,1]){const sh=k.shape([[-D1,H/2-LY],[-D2,H/2-LY],[-D2,H/2-115.5],[-D1,H/2-146.5]].map(p=>p.map(v=>v*s))),g=new T.ExtrudeGeometry(sh,{depth:3*s,bevelEnabled:false});g.rotateY(-Math.PI/2);const o=k.mesh(g,b.body(fc));o.material=o.material.clone();o.material.side=T.DoubleSide;k.put(F,o,(d>0?W/2:-W/2+3)*s,0,0)}
 const at=(o,x,y,i,z=0,p={})=>{b.put(F,o,P(x,y),z);if(i)k.part(i,o,{zoom:3.4,...p});return o},tx=(t,x,y,h,o={})=>at(k.text(t,{h:h*s,w:o.w||600,color:o.c||'#f0f3f3',align:o.a}),x,y,0,.9),CY='#3d9fb4',ln=(pts,c=CY)=>b.line(F,P,pts,c,.8);
 /* power button with its lit ring, and the sign above it */
 {const g=new T.Group;g.add(k.mesh(b.lathe([[9.3,0],[9.3,.8],[9,1]],44),b.black()));g.add(k.mesh(b.lathe([[8.8,0],[8.8,2],[8.2,2.6],[0,2.7]],44),k.mat('#5d9fd6',{roughness:.45,envMapIntensity:.4,emissive:'#123a5c'})));at(g,26.9,26.9,'pwr',.6,{press:1});
  const w=new T.MeshBasicMaterial({color:'#f0f3f3',side:T.DoubleSide}),i=new T.Group;i.add(new T.Mesh(new T.RingGeometry(1.5*s,2.1*s,28,1,2.1,5.2),w));const l=new T.Mesh(new T.PlaneGeometry(.6*s,2.4*s),w);l.position.y=1.5*s;i.add(l);at(i,26.9,12.3,0,.9)}
 {const g=k.text('ULTIMATTE',{h:7*s,w:700,color:'#e4e8e8'});g.scale.x=41*s/g.geometry.parameters.width;at(g,80.6,26.5,'logo',.9)}
 {const g=new T.Group;g.add(k.rbox(8.4*s,21*s,.5*s,1.6*s,k.mat('#d9dddd',{roughness:.6,envMapIntensity:.4}),0));const c=U1_USB(k,b,1);c.rotation.z=Math.PI/2;k.put(g,c,0,-2.6*s,.5*s);const w=b.body('#15181a');k.put(g,k.box(.5*s,4.4*s,.2*s,w),0,7*s,.6*s);k.put(g,k.box(2.6*s,.5*s,.2*s,w),0,6.6*s,.6*s);at(g,19.1,56.5,'usbf',.4)}
 tx('ONLINE',62,44,4.6,{c:'#35c759',w:700});tx('/',72.5,44,4.6);tx('ON AIR',82,44,4.6,{c:'#ff4538',w:700});ln([[92,44],[110.9,44],[110.9,81.2],[104,81.2]]);
 const X=[42,61,80,99],led=(x,y,i,key)=>{const g=new T.Group,c=k.rbox(9.3*s,9.3*s,2*s,1*s,k.mat('#cfd4d5',{roughness:.45,envMapIntensity:.4}),.4*s);g.add(k.rbox(10.6*s,10.6*s,.4*s,1.2*s,b.black(),0),c);at(g,x,y,i,.6,{press:1});const paint=st=>{const m=st?.rem||U1_REM0,n=+key[1],v=key=='alt'?m.alt&&'on':key=='clear'?0:key[0]=='u'?n==m.unit?'blue':m.on.includes(n)&&'dim':m.q.includes(n)&&(n==m.qn?'blue':'dim');c.material.color.set({blue:'#0a93cc',dim:'#4f7f92',on:'#ffffff'}[v]||'#8d9294').convertSRGBToLinear();c.material.emissive?.set({blue:'#0a5c80'}[v]||'#000').convertSRGBToLinear()};paint();k.screens.push(paint)};
 const num=(n,x,y)=>{const t=k.text(''+n,{h:5*s,w:700,color:'#ffffff'});t.material=t.material.clone();at(t,x,y,0,.9);const p=st=>{const m=st?.rem||U1_REM0;t.material.color.set(n==m.air?'#ff4538':m.on.includes(n)?'#35c759':'#8b9193').convertSRGBToLinear()};p();k.screens.push(p)};
 X.forEach((x,i)=>{num(i+1,x,56.3);num(i+5,x,81.2);led(x,66.2,'u'+(i+1),'u'+(i+1));led(x,91.5,'u'+(i+5),'u'+(i+5));if(i<3)for(const y of [56.3,81.2])ln([[x+6,y],[x+13,y]])});
 tx('UNITS',22.4,78.8,3.4,{c:CY});ln([[34,66.2],[29.3,66.2],[29.3,91.5],[34,91.5]]);
 tx('ALT',22.4,107,4.4);led(22.4,117,'alt','alt');tx('FILE',99,104.6,3.6);tx('CLEAR',99,108.4,3.6);led(99,117,'clear','clear');
 [22.4,...X].forEach((x,i)=>{tx(''+(i+1),x,132.5,5);led(x,142.2,'q'+(i+1),'q'+(i+1))});tx('QUICK LOAD',61,151.6,5.2,{w:500});tx('QUICK SAVE',61,156.7,5.2,{c:CY,w:500});ln([[16,106.6],[10.7,106.6],[10.7,156.4],[38,156.4]]);ln([[84,156.4],[110.9,156.4],[110.9,142.2],[105,142.2]]);
 /* eight fluted knobs */
 const knob=()=>{const g=new T.Group,t=new T.Group,sh=k.shape([...Array(72)].map((_,i)=>{const a=i*Math.PI/36,r=(10.1+.55*Math.cos(a*8))*s;return[Math.cos(a)*r,Math.sin(a)*r]})),e=new T.ExtrudeGeometry(sh,{depth:15.6*s,bevelEnabled:true,bevelThickness:1*s,bevelSize:.9*s,bevelSegments:3,curveSegments:4}),p=e.attributes.position;for(let i=0;i<p.count;i++){const f=1-.09*p.getZ(i)/(16.6*s);p.setX(i,p.getX(i)*f);p.setY(i,p.getY(i)*f)}e.computeVertexNormals();t.add(k.mesh(e,b.body('#14171a',{roughness:.55})));g.add(k.mesh(b.lathe([[11.6,0],[11.6,.5],[0,.5]],44),b.black()));k.put(g,t,0,0,1*s);return g};
 [31.4,66.5,101.1,136.7].forEach((y,i)=>{at(knob(),133.9,y,'kl'+(i+1),0,{turn:1});at(knob(),405.5,y,'kr'+(i+1),0,{turn:1})});
 {const g=new T.Group;g.add(k.rbox(222*s,140*s,.6*s,2*s,k.mat('#050607',{roughness:.2,metalness:.2}),.1*s));k.put(g,k.screen(216.6*s,134.7*s,1600,(c,a,z,st)=>U1_SCR(c,a,z,st?.scr||U1_S0)),0,0,1*s);at(g,269.7,84,'touch',.3,{zoom:8})}
 [...'SMART'].forEach((l,i)=>tx(l,168.6+i*15.8,161.7,7,{w:400}));[...'REMOTE'].forEach((l,i)=>tx(l,262+i*15.7,161.7,7,{w:400}));tx('4',370.4,161.7,7,{w:400});for(const x of [246.9,355.4])at(k.box(.7*s,10*s,.2*s,b.body('#d8dcdc')),x,161.7,0,.8);
 /* back: thick upper part */
 const U=k.group(R,0,0,(D2-2*zf)*s),pt=(o,x,y,i,z=0,p={})=>{b.put(U,o,P(x,y),z);if(i)k.part(i,o,{zoom:4,...p});return o};
 {const h=[];for(let c=0;c<5;c++)for(let r=0;r<15;r++)h.push([new T.CircleGeometry(2*s,14),...P(22.4+c*6.3,15.6+r*6.38),0]);const v=b.merge(h,b.black());v.castShadow=false;const g=k.group(U,0,0,.4*s);g.add(v);k.part('vent',g,{zoom:4})}
 {const g=new T.Group,sh=k.shape([[-29,-14],[-14,-29],[14,-29],[29,-14],[29,14],[14,29],[-14,29],[-29,14]].map(p=>p.map(v=>v*s)));g.add(k.ext(sh,.4*s,b.body('#111314'),0));const v=b.vent(56,56,5.6,{r:.46});k.put(g,v,0,0,.7*s);for(const x of [-25,25])for(const y of [-25,25])k.put(g,b.screw(3.8,0,'#1c1f21'),x*s,y*s,.1*s);pt(g,381,50.5,'fan',.1)}
 for(const [x,y] of [[60,22],[215,22],[60,93.3],[215,93.3],[14.8,14.8],[417,14.8]])pt(b.screw(2.6,0,'#15181a'),x,y,0,0);for(const x of [10.8,420.6])for(const y of [31,101]){const c=new T.CylinderGeometry(4.4*s,4.4*s,5*s,6);c.rotateX(Math.PI/2);c.translate(0,0,2.5*s);const g=new T.Group;g.add(k.mesh(c,k.mat('#c9cdce',{metalness:.7,roughness:.35})));k.put(g,k.mesh(new T.CircleGeometry(1.8*s,16),b.black()),0,0,5.1*s);pt(g,x,y,'studs')}
 /* two 9 pin sockets on a black plate, and the four stand screws */
 pt(k.rbox(79*s,31*s,.3*s,4*s,b.body('#0c0e0f'),0),257.2,22.2,0,0);for(const [x,i,l] of [[238,'com1','1 - 4'],[276,'com2','5 - 8']]){const g=new T.Group,d=U1_DS(k,b);g.add(d);pt(g,x,16,i,.3);b.text(U,'ULTIMATTE',P(x,26.6),2.4,{z:.7});b.text(U,l,P(x,30),2.4,{z:.7})}
 for(const x of [102.2,114.9,315.2,328.2])pt(b.screw(3.2,0,'#1a1d1f'),x,52.6,0,0);
 /* ledge with the connectors: they look down */
 const E=k.group(R,0,(H/2-LY)*s,0);E.rotation.x=Math.PI/2;const /* the part is tilted and its content turned back, so that the camera comes from behind and below */pc=(o,x,d,i,p={})=>{const g=new T.Group;g.rotation.x=-.6;o.rotation.x=.6;g.add(o);k.put(E,g,(x-W/2)*s,(d-70)*s,.3*s);k.part(i,g,{zoom:4,n:[0,.565,.825],az:.15,el:-.05,...p})};
 const bl=(x1,x2,d,h,c)=>k.put(E,k.rbox((x2-x1)*s,h*s,.3*s,.4*s,b.body(c),0),((x1+x2)/2-W/2)*s,(d-70)*s,0);bl(6,426,51.4,36.6,'#24282a');
 {const g=new T.Group;for(const [y,c] of [[-1.6,'#30c04c'],[1.6,'#d8352c']])k.put(g,k.mesh(new T.CircleGeometry(1.1*s,16),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false})),0,y*s,.4*s);pc(g,78.5,49,'leds')}
 for(const [x,i] of [[90.5,'lan1'],[105.3,'lan2']])pc(b.rj45(13.4,11.5,{led:false}),x,49,i);
 {const g=new T.Group,d=b.dsub(17,'v15',12.5,8);g.add(d);pc(g,134.6,49,'vga')}pc(io.dp(),164,49,'dp');for(const [x,i] of [[184.5,'usb1'],[203,'usb2']])pc(U1_USB(k,b),x,49,i);
 pc(b.dc(4.4),371,50,'dc');{const g=new T.Group,n=b.nickel();g.add(k.mesh(b.lathe([[3.6,0],[3.6,1],[2.6,2.6],[0,2.8]],24),b.body('#33383b')));const l=k.rbox(3.4*s,15*s,.8*s,1.6*s,n,.1*s);l.rotation.z=-.25;k.put(g,l,1.8*s,7*s,.5*s);pc(g,397,51,'gnd')}
 /* lower back plate: printed labels, white above the connectors */
 const Q=k.group(R,0,0,(D1-70)*s),lo=(o,x,y,z=0)=>b.put(Q,o,P(x,y),z),l2=(t,x,y,h,c)=>b.text(Q,t,P(x,y),h,{z:.6,c});lo(k.rbox(141.5*s,51*s,.3*s,5*s,b.body('#1c1f21'),0),146.2,141.8);lo(k.box(141.5*s,18.5*s,.34*s,new T.MeshBasicMaterial({color:new T.Color('#dfe2e3').convertSRGBToLinear()})),146.2,125.7,.3);
 l2('ULTIMATTE',90.5,126,2.8,'#15181a');l2('LAN',105.3,126,2.8,'#15181a');l2('VGA',134.6,126,2.8,'#15181a');l2('DP',164,126,2.8,'#15181a');l2('USB',184.5,126,2.8,'#15181a');l2('USB',203,126,2.8,'#15181a');l2('ULTIMATTE CORP.',146,147,3.6);lo(k.box(26*s,8.4*s,.34*s,new T.MeshBasicMaterial({color:new T.Color('#dfe2e3').convertSRGBToLinear()})),190.5,150.3,.3);
 lo(k.rbox(80*s,38*s,.3*s,5*s,b.body('#0c0e0f'),0),383,136);l2('DC',371,124,2.8);b.line(Q,P,[[397,121.5],[397,125]],'#dfe3e3',.4);b.line(Q,P,[[394.5,125],[399.5,125]],'#dfe3e3',.4);b.line(Q,P,[[395.7,126.2],[398.3,126.2]],'#dfe3e3',.4);
 const ball=r=>{const g=new T.Group;const o=k.mesh(new T.SphereGeometry(r*s,24,16),b.body('#0b0c0d'));g.add(o);return g};
 for(const x of [48.4,387.5]){const g=new T.Group;k.put(g,k.box(37*s,12*s,1.6*s,b.body('#17191b')),0,0,.8*s);for(const d of [-12.5,12.5])k.put(g,b.screw(2.6,0),d*s,2*s,1.6*s);k.put(g,ball(5),0,-6*s,5.6*s);lo(g,x,162);k.part('feet',g,{zoom:4})}
 /* the stand: a plate on a hinge, 106 mm long, hanging down as in the size drawing */
 const stand=an=>{const g=new T.Group,c=k.mat('#4b4f52',{roughness:.6,metalness:.2,envMapIntensity:.35}),sh=k.shape([[-131.2,6],[131.2,6],[131.2,-97],[78,-97],[78,-45],[-79,-45],[-79,-97],[-131.2,-97]].reverse().map(p=>p.map(v=>v*s))),t=new T.Group;k.put(t,k.ext(sh,2*s,c,.4*s),0,0,7.6*s);
  for(const d of [-1,1]){k.put(t,k.box(2*s,86*s,15*s,c),d*130.2*s,-37*s,.6*s);k.put(t,k.box(52*s,2*s,8*s,c),d*104.8*s,-97*s,4.6*s);k.put(t,ball(5.6),d*111.5*s,-101*s,2*s);for(const [x,y] of [[115.5,-13],[118,-78],[38.6,-24]])k.put(t,k.mesh(b.lathe([[5.4,0],[5.4,2.4],[4.8,3],[0,3]],26),b.body('#0c0e0f')),d*x*s,y*s,9.8*s)}
  for(const y of [-13,-31])k.put(t,k.rbox(25*s,1.6*s,.2*s,.7*s,b.black(),0),0,y*s,9.9*s);t.rotation.x=an;g.add(t);
  const lv=new T.Group,cy=(r,h,m)=>{const q=new T.CylinderGeometry(r*s,r*s,h*s,22);q.rotateZ(Math.PI/2);return k.mesh(q,m)};k.put(lv,cy(3.4,8,b.nickel()),-134*s,0,0);k.put(lv,cy(5,13,b.body('#0c0e0f')),-144*s,0,0);const ar=k.rbox(8*s,30*s,5*s,3.6*s,b.body('#0c0e0f'),.8*s);ar.rotation.z=-.18;k.put(lv,ar,-150*s,-15*s,0);k.put(lv,cy(3.4,6,b.nickel()),134*s,0,0);g.add(lv);
  for(const d of [-1,1])k.put(g,k.box(24*s,10*s,1.6*s,c),d*115*s,3*s,-6*s);return g};
 const a=stand(0),o=stand(-.98);for(const g of [a,o]){b.put(U,g,P(219.3,53),7);k.part('stand',g,{zoom:7})}k.extra('stand',o);k.extra('stand',a,true);
 b.line(k.group(k.face(root,'front',0,0,0),0,0,W/2*s),(x,y)=>[x*s,(H/2-y)*s],[[-35,96],[35,96]],'#111314',.5);
 /* the two rack brackets of the kit, bolted to the hexagon studs: sizes measured in the drawing on page 16 */
 const RK=k.group(root,0,0,0);for(const d of [-1,1]){const g=k.group(k.face(RK,'right',0,0,0),0,0,zf*s),c=b.body('#9a9d9f'),X=v=>d*v*s;k.put(g,k.rbox(19*s,117*s,2*s,4*s,c),X(W/2-7.7),(H/2-78)*s,6*s);k.put(g,k.box(2*s,117*s,66*s,c),X(W/2+1),(H/2-78)*s,-26*s);const e=k.ext(U1_EAR(k,s,d),2*s,c,0);k.put(g,e,X(W/2+12.7),0,-60*s);for(const y of [31,101])k.put(g,b.screw(4.2,0,'#1a1d1f'),X(W/2-10.8),(H/2-y)*s,8*s)}
 k.part('rack',RK,{zoom:21,az:Math.PI,el:.12});k.extra('rack',RK);
};

const U1_UNIT=k=>{
 const W=431.8,H=44.45,L=304.8,s=12.6/W,b=BM(k,s),T=THREE,P=b.map(0,0,W,H),root=k.group(null,0,0,0),fc='#25292c',WH='#e4e8e8',q0=1/8.608;
 const F=k.group(k.face(root,'left',0,0,0),0,0,L/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,L/2*s);
 k.part('case',k.put(root,k.rbox?k.box(W*s,H*s,L*s,b.body(fc)):0,0,0,0)||root.children[0],{zoom:14});
 /* px of the two halves of the rear drawing to mm */
 const A=X=>(X*1.01-84)*q0,B=X=>(X*1.01+1856)*q0,Y=y=>(y*1.01-51)*q0*.985,q=k.group(R,0,0,.15*s),tx=(t,x,y,h,o={})=>b.text(q,t,P(x,y),h,{z:.3,...o}),pt=(o,x,y,i,p={})=>{b.put(q,o,P(x,y),0);if(i)k.part(i,o,{zoom:4,...p});return o},box=(x,x2,y,y2,r=2.6)=>{const o=k.rbox((x2-x)*s,(y2-y)*s,.12*s,r*s,b.body('#c9cdcd'),0),i=k.rbox((x2-x-.7)*s,(y2-y-.7)*s,.16*s,(r-.35)*s,b.body(fc),0);b.put(q,o,P((x+x2)/2,(y+y2)/2),0);b.put(q,i,P((x+x2)/2,(y+y2)/2),.05)};
 /* mains module: fuse holder, switch and socket in one frame */
 {const x0=A(113),x1=A(610),y0=Y(113),y1=Y(378),cx=(x0+x1)/2,cy=(y0+y1)/2;pt(k.rbox((x1-x0)*s,(y1-y0)*s,2*s,2*s,b.body('#101213'),.5*s),cx,cy);
  const fz=k.group(null,0,0,0);fz.add(k.rbox(13*s,24*s,1*s,1*s,b.body('#1c2022'),.3*s));k.put(fz,k.box(3.2*s,9.4*s,.5*s,b.body('#4b5256')),0,0,1.1*s);b.put(q,fz,P(A(199),Y(243)),2);k.part('fuse',fz,{zoom:3.4});
  const sw=k.group(null,0,0,0);sw.add(k.rbox(12.8*s,19*s,1*s,1*s,b.black(),.2*s));const rk=k.rbox(11*s,17*s,3.4*s,1*s,b.body('#22272a'),.8*s);rk.rotation.x=-.16;k.put(sw,rk,0,0,.6*s);const o=k.text('0',{h:5*s,w:700,color:WH}),l=k.text('1',{h:5*s,w:700,color:WH});for(const [t,y] of [[o,4],[l,-4]]){t.rotation.x=-.16;k.put(sw,t,0,y*s,(4.6-y*.16)*s)}b.put(q,sw,P(A(351),Y(243)),2);k.part('power',sw,{zoom:3.4,press:1});
  const g=k.group(null,0,0,0),sh=[[-8.2,12.1],[2.8,12.1],[8.2,8],[8.2,-8],[2.8,-12.1],[-8.2,-12.1]].reverse().map(p=>p.map(v=>v*s));g.add(k.ext(k.shape(sh.map(p=>p.map(v=>v*1.09))),1.4*s,b.body('#23282b'),.3*s));k.put(g,k.ext(k.shape(sh),.2*s,b.black(),0),0,0,1.8*s);for(const [x,y] of [[-3.7,8.1],[2.4,0],[-3.7,-8.1]])k.put(g,k.box(5.4*s,2.2*s,5*s,b.nickel()),x*s,y*s,4*s);b.put(q,g,P(A(505),Y(243)),2);k.part('mains',g,{zoom:3.4})}
 /* handles */
 for(const [x,n] of [[A(654),0],[B(1778),1]]){const h=k.group(null,0,0,0),c=k.mat('#9da2a4',{metalness:.7,roughness:.35,envMapIntensity:.6}),bar=new T.CylinderGeometry(3.1*s,3.1*s,31*s,24);k.put(h,k.mesh(bar,c),0,0,20*s);for(const y of [-15.5,15.5]){const p=new T.CylinderGeometry(3.1*s,3.1*s,20*s,24);p.rotateX(Math.PI/2);k.put(h,k.mesh(p,c),0,y*s,10*s);k.put(h,k.mesh(new T.SphereGeometry(3.1*s,24,16),c),0,y*s,20*s)}b.put(q,h,P(x,Y(244)),0);k.part('hand',h,{zoom:4})}
 /* network */
 pt(b.rj45(15.6,13.6,{led:false}),A(817),Y(259),'eth');{const x=A(809),l=(a)=>b.line(q,P,a,WH,.35),r=(X,y)=>l([[X-1.5,y-.9],[X+1.5,y-.9],[X+1.5,y+.9],[X-1.5,y+.9],[X-1.5,y-.9]]);r(x,Y(126));r(x-3.2,Y(166));r(x+3.2,Y(166));l([[x-5.6,Y(146)],[x+5.6,Y(146)]]);l([[x,Y(134)],[x,Y(146)]]);for(const d of [-3.2,3.2])l([[x+d,Y(146)],[x+d,Y(158)]])}
 /* outputs */
 box(A(944),A(1713),Y(207),Y(414));for(const [t,x,i] of [['MONITOR',1034,'monitor'],['MATTE',1251,'matte'],['FG+BG',1467,'fgbg1'],['FG+BG',1629,'fgbg2']]){pt(b.bncs([[0,0]],.305),A(x),Y(313),i);tx(t,A(x),Y(236),2.9,{w:700})}tx('OUTPUTS',A(1353),Y(384),3.9,{w:700});
 /* nine pin connectors */
 const ds=(x,i,m)=>{const g=k.group(null,0,0,0);g.add(U1_DS(k,b,m));pt(g,x,Y(145),i)};
 if(1){ds(A(1543),'gpio');ds(A(1866),'rs232');tx('GPIO',A(1386),Y(96),3.3,{w:700});tx('RS-232',B(116),Y(96),3.3,{w:700});box(B(239),B(866),Y(66),Y(211));ds(B(387),'rem',1);ds(B(712),'loop');tx('REM',B(545),Y(96),3.3,{w:700});tx('RS-485',B(551),Y(185),3.3,{w:700});b.line(q,P,[[B(479),Y(96)],[B(508),Y(96)]],WH,.3);b.line(q,P,[[B(583),Y(96)],[B(618),Y(96)]],WH,.3)}
 /* inputs, each with its loop output at the right */
 box(A(1762),B(1299),Y(222),Y(414));[[A(1845),B(86),A(1784)],[B(303),B(466),B(239)],[B(683),B(845),B(621)],[B(1061),B(1222),B(992)]].forEach(([x,x2,xn],i)=>{pt(b.bncs([[0,0]],.305),x,Y(313),'in'+(i+1));pt(b.bncs([[0,0]],.305),x2,Y(313),'lo'+(i+1));tx(''+(i+1),xn,Y(262),3.4,{w:700});const m=(x+x2)/2,y=Y(262);b.line(q,P,[[m-4.4,y+1.4],[m-4.4,y],[m-1,y]],WH,.3);b.line(q,P,[[m+1,y],[m+4.4,y],[m+4.4,y+1.4]],WH,.3);b.put(q,k.mesh(new T.ShapeGeometry(k.shape([[-1,-1.4],[1,0],[-1,1.4]].map(p=>p.map(v=>v*s)))),new T.MeshBasicMaterial({color:WH})),P(m,y),.4)});tx('INPUTS',B(577),Y(384),3.9,{w:700});
 /* fan */
 {const g=k.group(null,0,0,0),w=(B(1692)-B(1387)),h=Y(382)-Y(104),c=5.8,o=[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c],[-w/2,-h/2+c]].map(p=>p.map(v=>v*s)),hub=k.mesh(b.lathe([[7.5,0],[7.5,.2],[0,.3]],36),b.body('#1c2022'));g.add(k.ext(k.shape(o),.12*s,b.black(),0));k.put(g,hub,0,0,.12*s);for(let i=0;i<7;i++){const bl=k.mesh(new T.RingGeometry(7.6*s,15*s,14,1,i*Math.PI*2/7,.62),b.body('#15191b'));k.put(g,bl,0,0,.16*s)}
  const gr=new T.Shape(o.map(p=>new T.Vector2(...p))),pi=3.5;for(let r=-5;r<=5;r++)for(let i=-6;i<=6;i++){const x=(i+(r&1?.5:0))*pi,y=r*pi*.866;if(Math.abs(x)>w/2-1.8||Math.abs(y)>h/2-1.9||Math.abs(x)+Math.abs(y)>w/2+h/2-c-2.6)continue;const p=new T.Path;for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6,X=(x+1.5*Math.cos(t))*s,Z=(y+1.5*Math.sin(t))*s;a?p.lineTo(X,Z):p.moveTo(X,Z)}p.closePath();gr.holes.push(p)}k.put(g,k.ext(gr,.5*s,b.body('#5a6165'),0),0,0,.5*s);pt(g,B(1539.5),Y(243),'fan',{zoom:4.4});for(const [x,y] of [[1400,105],[1674,381]])pt(b.screw(1.5,1,'#33383b'),B(x),Y(y))}
 /* front: plain, because no official picture shows it */
 k.part('front',k.put(F,k.box((W-1)*s,(H-1)*s,.3*s,b.body('#2d3235')),0,0,0)||F.children[0],{zoom:12});b.text(F,'Front: no official picture',P(74,H/2),6,{c:'#aeb6b8',z:.6});
 /* the piece behind the front cover, as drawn on page 7, held in front of the unit */
 const C=k.group(k.face(root,'left',0,0,0),0,0,(L/2+42)*s),z=1/10.6,X=v=>(v-880)*z,V=v=>(390-v)*z,at=(o,x,y,h=0)=>{k.put(C,o,X(x)*s,V(y)*s,h*s);return o},t2=(t,x,y,h,o={})=>at(k.text(t,{h:h*s,w:700,color:o.c||'#e4e8e8',align:o.al}),x,y,o.z||.6);
 {const e=[[128,150],[100,258],[120,296],[96,470],[134,545],[116,610],[1645,610],[1670,510],[1637,300],[1666,262],[1637,150]].map(([x,y])=>[X(x)*s,V(y)*s]),pl=k.ext(k.shape(e),2.4*s,b.body(fc),0);k.put(C,pl,0,0,-2.4*s);k.part('piece',pl,{zoom:6});for(const y of [174,189,593])at(k.box(143*s,.25*s,.2*s,b.body('#59605f')),880,y,.1);
  for(const x of [324,1432]){const g=b.lathe([[3.9,0],[3.9,1.6],[2.2,1.6],[1.9,.6],[0,.6]],36);at(k.mesh(g,b.nickel()),x,413,0)}
  at(k.box(91*s,20.4*s,.3*s,b.black()),878,413,.1);const br=k.group(null,0,0,0);
  /* switch block */
  const D=k.group(null,0,0,0);D.add(k.box(23.4*s,11.4*s,3*s,k.mat('#7d1015',{roughness:.6,envMapIntensity:.25})));k.put(D,k.text('ON',{h:1.9*s,w:700,color:'#ffffff'}),-8.6*s,4.1*s,1.7*s);at(D,625.5,389,1.8);k.part('dip',D,{zoom:3.2});
  for(let i=0;i<8;i++){const x=523+i*29.3,g=k.group(null,0,0,0);g.add(k.box(2.1*s,4.1*s,.3*s,b.black()));const l=k.box(1.7*s,1.6*s,1.4*s,k.mat('#f0f2f2',{roughness:.5,envMapIntensity:.4}));k.put(g,l,0,0,.5*s);const p=st=>{l.position.y=(st?.dip?.sw[i]?1.1:-1.1)*s};p();k.screens.push(p);at(g,x,384,3.4);k.part('d'+(i+1),g,{zoom:2.4,press:1});t2(''+(i+1),x,423,1.8,{z:3.5,c:'#ffffff'})}
  const led=(x,y,w,h,i,f)=>{const m=new T.MeshBasicMaterial({color:'#333',toneMapped:false}),g=k.box(w*s,h*s,.8*s,m);at(g,x,y,.8);k.part(i,g,{zoom:2.6});return m},col=(m,on)=>m.color.set(on?'#2be05a':'#3c4447').convertSRGBToLinear();
  const lm=[1,2,3,4].map((n,i)=>led(812.5,345+i*29.2,3.4,2,'id'+n)),sm=['video','remote','editor','boot'].map((n,i)=>led(1140+i*29.3,489,1.9,3.4,'st_'+n)),pn=st=>{const d=st?.dip||{id:1,vid:1,rem:1,boot:0};[...k.part?lm:[]].forEach((m,i)=>col(m,d.id==i+1));[1,d.rem,0,d.boot].forEach((v,i)=>col(sm[i],v))};k.screens.push(pn);U1_LATE(C,pn);
  const wl='#dfe3e3',pr=[[844,325],[1336,325],[1336,461],[844,461],[844,325]].map(([x,y])=>[X(x),V(y)]);for(let i=0;i<4;i++){const [a,c]=[pr[i],pr[i+1]];k.put(C,k.box((Math.abs(a[0]-c[0])+.2)*s,(Math.abs(a[1]-c[1])+.2)*s,.1*s,new T.MeshBasicMaterial({color:wl})),(a[0]+c[0])/2*s,(a[1]+c[1])/2*s,.5*s)}
  for(let n=1;n<5;n++){const y=345+(n-1)*29.2;t2('UNIT ID '+n,908,y,2.1);const tr=(x,u)=>at(k.mesh(new T.ShapeGeometry(k.shape((u?[[-.95,-.8],[.95,-.8],[0,.9]]:[[0,-.9],[.95,.8],[-.95,.8]]).map(p=>p.map(v=>v*s)))),new T.MeshBasicMaterial({color:'#e4e8e8'})),x,y,.6);t2('7',1001,y,2.1);tr(1021,n>2);t2('8',1050,y,2.1);tr(1070,n%2==0)}
  at(k.box(.3*s,11*s,.1*s,new T.MeshBasicMaterial({color:wl})),977,388,.5);at(k.box(1.8*s,11.2*s,.1*s,new T.MeshBasicMaterial({color:wl})),1106,392,.5);at(k.box(6.2*s,11.2*s,.1*s,new T.MeshBasicMaterial({color:wl})),1294,393,.5);
  ['VIDEO','REMOTE','EDITOR','BOOT'].forEach((t,i)=>{const g=k.text(t,{h:1.9*s,w:700,color:'#e4e8e8',align:'left'});g.rotation.z=Math.PI/2;at(g,1140+i*29.3,452,.6)})}
};
const U1_LATE=(C,f)=>{f()};
/* nine pin connector: flange, shell, pins or holes, two hexagon posts */
const U1_DS=(k,b,male)=>{const s=b.s,T=THREE,g=new T.Group,D=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w*.44,-h/2],[-w*.44,-h/2]].reverse().map(p=>p.map(v=>v*s)),n=b.nickel(),pins=[],pos=[];n.side=T.DoubleSide;g.add(k.ext(k.shape(D(21.6,11.4)),.8*s,n,0));
 const sh=k.shape(D(17.4,8.6)),i=new T.Path;D(16.2,7.4).forEach((p,j)=>j?i.lineTo(...p):i.moveTo(...p));i.closePath();sh.holes.push(i);k.put(g,k.ext(sh,5.4*s,n,0),0,0,.8*s);for(let j=0;j<9;j++)pos.push([(j<5?j-2:j-6.5)*2.75*s,(j<5?1.42:-1.42)*s]);
 if(male){k.put(g,k.ext(k.shape(D(16.2,7.4)),.2*s,b.black(),0),0,0,.9*s);for(const [x,y] of pos){const c=new T.CylinderGeometry(.5*s,.5*s,4.4*s,12);c.rotateX(Math.PI/2);pins.push([c,x,y,3.2*s])}g.add(b.merge(pins,k.mat('#e3b34a',{metalness:.8,roughness:.3})))}
 else{k.put(g,k.ext(k.shape(D(15.8,7)),5.2*s,b.body('#23282b'),0),0,0,.8*s);for(const [x,y] of pos)pins.push([new T.CircleGeometry(.62*s,14),x,y,6.1*s]);g.add(b.merge(pins,new T.MeshBasicMaterial({color:'#8b7434'})))}
 for(const d of [-1,1])k.put(g,k.mesh(b.lathe([[2.4,0],[2.4,4.4],[1.5,4.6],[1.4,2],[0,2]],6),n),d*12.6*s,0,0);return g};
window.U1_BUILD=m=>m.id=='unit'?U1_UNIT:U1_REMOTE;
