/* First Ultimatte 12 (2017) and first Smart Remote 4.
   Main unit: rear from page 10 of the manual (1324 px = 482.6 mm), front and side from Blackmagic's product pictures of September 2017.
   Smart Remote 4: in millimeters, sizes and back from the Ultimatte 11 manual pp. 14-17 and page 7 of this manual, front from the product picture. */
const U2_S0=U2_START();
const U2_USB=(k,b)=>{const s=b.s,g=new THREE.Group;g.add(k.frame(14.4*s,6.6*s,2.2*s,.6*s,.7*s,b.nickel()));k.put(g,k.box(13.2*s,5.4*s,.3*s,b.black()),0,0,.2*s);k.put(g,k.box(11.4*s,1.9*s,1.2*s,b.body('#e6e8e8')),0,.9*s,.9*s);return g};
const U2_REMOTE=k=>{
 const s=11/431.8,b=BM(k,s),W=431.8,H=174.8,T=THREE,io=b.io(1),P=b.map(0,0,W,H),root=k.group(null,0,0,0),fc='#24282b',fk='#1b1e21',D1=32,D2=70,zf=35,LY=115;
 const F=k.group(k.face(root,'left',0,0,0),0,0,zf*s),R=k.group(k.face(root,'right',0,0,0),0,0,zf*s);/* R: z 35.3 = the back of the thick part; front plane at +35 */
 const rr=(r,y1,y2,lo)=>{const a=W/2*s,t=(H/2-y1)*s,d=(H/2-y2)*s,q=r*s,g=new T.Shape;g.moveTo(-a+(lo?q:0),d);g.lineTo(a-(lo?q:0),d);if(lo)g.absarc(a-q,d+q,q,-Math.PI/2,0);g.lineTo(a,t-q);g.absarc(a-q,t-q,q,0,Math.PI/2);g.lineTo(-a+q,t);g.absarc(-a+q,t-q,q,Math.PI/2,Math.PI);g.lineTo(-a,d+(lo?q:0));if(lo)g.absarc(-a+q,d+q,q,Math.PI,Math.PI*1.5);return g};
 k.put(F,k.ext(rr(25,0,H,1),D1*s,b.body(fc),.8*s),0,0,-D1*s);k.put(F,k.ext(rr(25,0,LY,0),(D2-D1)*s,b.body(fc),0),0,0,-D2*s);
 /* sloping ends of the side walls */
 for(const d of [-1,1]){const sh=k.shape([[-D1,H/2-LY],[-D2,H/2-LY],[-D2,H/2-115.5],[-D1,H/2-146.5]].map(p=>p.map(v=>v*s))),g=new T.ExtrudeGeometry(sh,{depth:3*s,bevelEnabled:false});g.rotateY(-Math.PI/2);const o=k.mesh(g,b.body(fc));o.material=o.material.clone();o.material.side=T.DoubleSide;k.put(F,o,(d>0?W/2:-W/2+3)*s,0,0)}
 const at=(o,x,y,i,z=0,p={})=>{b.put(F,o,P(x,y),z);if(i)k.part(i,o,{zoom:3.4,...p});return o},tx=(t,x,y,h,o={})=>at(k.text(t,{h:h*s,w:o.w||600,color:o.c||'#f0f3f3',align:o.a}),x,y,0,.9),CY='#6fc3e6',ln=(pts,c=CY)=>b.line(F,P,pts,c,.8);
 /* power button with its lit ring, and the sign above it */
 {const g=new T.Group;g.add(k.mesh(b.lathe([[9.3,0],[9.3,.8],[9,1]],44),b.black()));g.add(k.mesh(b.lathe([[8.8,0],[8.8,2],[8.2,2.6],[0,2.7]],44),k.mat('#a9b4ba',{roughness:.35,metalness:.5,envMapIntensity:.6})));{const q=new T.Mesh(new T.RingGeometry(5.2*s,6.6*s,44),new T.MeshBasicMaterial({color:new T.Color('#5cc4f2').convertSRGBToLinear(),toneMapped:false}));k.put(g,q,0,0,2.75*s)}at(g,26.9,26.9,'pwr',.6,{press:1});
  const w=new T.MeshBasicMaterial({color:'#f0f3f3',side:T.DoubleSide}),i=new T.Group;i.add(new T.Mesh(new T.RingGeometry(1.5*s,2.1*s,28,1,2.1,5.2),w));const l=new T.Mesh(new T.PlaneGeometry(.6*s,2.4*s),w);l.position.y=1.5*s;i.add(l);at(i,26.9,12.3,0,.9)}
 {const t=k.text('ultimatte',{h:9*s,w:700,color:'#2f9be0'}),g=new T.Group,i=new T.Group;t.scale.x=40*s/t.geometry.parameters.width;i.add(t);i.matrixAutoUpdate=false;i.matrix.set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1);g.add(i);at(g,80.6,26.5,'logo',.9)}
 {const g=new T.Group;g.add(k.rbox(8.4*s,21*s,.5*s,1.6*s,k.mat('#d9dddd',{roughness:.6,envMapIntensity:.4}),0));const c=U2_USB(k,b,1);c.rotation.z=Math.PI/2;k.put(g,c,0,-2.6*s,.5*s);const w=b.body('#15181a');k.put(g,k.box(.5*s,4.4*s,.2*s,w),0,7*s,.6*s);k.put(g,k.box(2.6*s,.5*s,.2*s,w),0,6.6*s,.6*s);at(g,19.1,56.5,'usbf',.4)}
 tx('ONLINE',62,44,4.6,{c:'#35c759',w:700});tx('/',72.5,44,4.6);tx('ON AIR',82,44,4.6,{c:'#ff4538',w:700});ln([[92,44],[110.9,44],[110.9,81.2],[104,81.2]]);
 const X=[42,61,80,99],led=(x,y,i,key)=>{const g=new T.Group,c=k.rbox(9.3*s,9.3*s,2*s,1*s,k.mat('#cfd4d5',{roughness:.45,envMapIntensity:.4}),.4*s);g.add(k.rbox(10.6*s,10.6*s,.4*s,1.2*s,b.black(),0),c);at(g,x,y,i,.6,{press:1});const paint=st=>{const m=st?.scr||U2_S0,n=+key[1],v=key=='alt'?m.alt&&'on':key=='clear'?0:key[0]=='u'?n==m.unit&&'blue':m.q==n&&'blue';c.material.color.set({blue:'#0a93cc',on:'#ffffff'}[v]||'#aeb4b6').convertSRGBToLinear();c.material.emissive?.set({blue:'#0a5c80'}[v]||'#000').convertSRGBToLinear()};paint();k.screens.push(paint)};
 const num=(n,x,y)=>{const t=k.text(''+n,{h:5*s,w:700,color:'#ffffff'});t.material=t.material.clone();at(t,x,y,0,.9);const p=st=>{const m=st?.scr||U2_S0;t.material.color.set(m.air.includes(n)?'#ff4538':m.on.includes(n)?'#35c759':'#d9dede').convertSRGBToLinear()};p();k.screens.push(p)};
 X.forEach((x,i)=>{num(i+1,x,56.3);num(i+5,x,81.2);led(x,66.2,'u'+(i+1),'u'+(i+1));led(x,91.5,'u'+(i+5),'u'+(i+5));if(i<3)for(const y of [56.3,81.2])ln([[x+6,y],[x+13,y]])});
 tx('UNITS',22.4,78.8,3.4,{c:CY});ln([[34,66.2],[29.3,66.2],[29.3,91.5],[34,91.5]]);
 tx('ALT',22.4,107,4.4);led(22.4,117,'alt','alt');tx('FILE',99,104.6,3.6);tx('CLEAR',99,108.4,3.6);led(99,117,'clear','clear');
 [22.4,...X].forEach((x,i)=>{tx(''+(i+1),x,132.5,5);led(x,142.2,'q'+(i+1),'q'+(i+1))});tx('QUICK LOAD',61,151.6,5.2,{w:500});tx('QUICK SAVE',61,156.7,5.2,{c:CY,w:500});ln([[16,106.6],[10.7,106.6],[10.7,156.4],[38,156.4]]);ln([[84,156.4],[110.9,156.4],[110.9,142.2],[105,142.2]]);
 /* eight fluted knobs */
 const knob=()=>{const g=new T.Group,t=new T.Group,sh=k.shape([...Array(72)].map((_,i)=>{const a=i*Math.PI/36,r=(10.1+.55*Math.cos(a*8))*s;return[Math.cos(a)*r,Math.sin(a)*r]})),e=new T.ExtrudeGeometry(sh,{depth:15.6*s,bevelEnabled:true,bevelThickness:1*s,bevelSize:.9*s,bevelSegments:3,curveSegments:4}),p=e.attributes.position;for(let i=0;i<p.count;i++){const f=1-.09*p.getZ(i)/(16.6*s);p.setX(i,p.getX(i)*f);p.setY(i,p.getY(i)*f)}e.computeVertexNormals();t.add(k.mesh(e,b.body('#14171a',{roughness:.55})));g.add(k.mesh(b.lathe([[11.6,0],[11.6,.5],[0,.5]],44),b.black()));k.put(g,t,0,0,1*s);return g};
 [31.4,66.5,101.1,136.7].forEach((y,i)=>{at(knob(),133.9,y,'kl'+(i+1),0,{turn:1});at(knob(),405.5,y,'kr'+(i+1),0,{turn:1})});
 {const g=new T.Group;g.add(k.rbox(222*s,140*s,.6*s,2*s,k.mat('#050607',{roughness:.2,metalness:.2}),.1*s));k.put(g,k.screen(216.6*s,134.7*s,1600,(c,a,z,st)=>U2_SCR(c,a,z,st?.scr||U2_S0)),0,0,1*s);at(g,269.7,84,'touch',.3,{zoom:8})}
 [...'SMART'].forEach((l,i)=>tx(l,168.6+i*15.8,161.7,7,{w:400}));[...'REMOTE'].forEach((l,i)=>tx(l,262+i*15.7,161.7,7,{w:400}));tx('4',370.4,161.7,7,{w:400});for(const x of [246.9,355.4])at(k.box(.7*s,10*s,.2*s,b.body('#d8dcdc')),x,161.7,0,.8);
 /* back: thick upper part */
 const U=k.group(R,0,0,(D2-2*zf)*s),pt=(o,x,y,i,z=0,p={})=>{b.put(U,o,P(x,y),z);if(i)k.part(i,o,{zoom:4,...p});return o};
 {const h=[];for(let c=0;c<5;c++)for(let r=0;r<15;r++)h.push([new T.CircleGeometry(2*s,14),...P(22.4+c*6.3,15.6+r*6.38),0]);const v=b.merge(h,b.black());v.castShadow=false;const g=k.group(U,0,0,.4*s);g.add(v);k.part('vent',g,{zoom:4})}
 {const g=new T.Group,sh=k.shape([[-29,-14],[-14,-29],[14,-29],[29,-14],[29,14],[14,29],[-14,29],[-29,14]].map(p=>p.map(v=>v*s)));g.add(k.ext(sh,.4*s,b.body('#111314'),0));const v=b.vent(56,56,5.6,{r:.46});k.put(g,v,0,0,.7*s);for(const x of [-25,25])for(const y of [-25,25])k.put(g,b.screw(3.8,0,'#1c1f21'),x*s,y*s,.1*s);pt(g,381,50.5,'fan',.1)}
 for(const [x,y] of [[60,22],[215,22],[60,93.3],[215,93.3],[14.8,14.8],[417,14.8]])pt(b.screw(2.6,0,'#15181a'),x,y,0,0);for(const x of [10.8,420.6])for(const y of [31,101]){const c=new T.CylinderGeometry(4.4*s,4.4*s,5*s,6);c.rotateX(Math.PI/2);c.translate(0,0,2.5*s);const g=new T.Group;g.add(k.mesh(c,k.mat('#c9cdce',{metalness:.7,roughness:.35})));k.put(g,k.mesh(new T.CircleGeometry(1.8*s,16),b.black()),0,0,5.1*s);pt(g,x,y,'studs')}
 /* two 9 pin sockets on a black plate, and the four stand screws */
 pt(k.rbox(79*s,31*s,.3*s,4*s,b.body('#0c0e0f'),0),257.2,22.2,0,0);for(const [x,i] of [[238,'com1'],[276,'com2']]){const g=new T.Group;g.add(U2_DS(k,b));pt(g,x,16,i,.3)}
 for(const x of [102.2,114.9,315.2,328.2])pt(b.screw(3.2,0,'#1a1d1f'),x,52.6,0,0);
 /* ledge with the connectors: they look down */
 const E=k.group(R,0,(H/2-LY)*s,0);E.rotation.x=Math.PI/2;const /* the part is tilted and its content turned back, so that the camera comes from behind and below */pc=(o,x,d,i,p={})=>{const g=new T.Group;g.rotation.x=-.6;o.rotation.x=.6;g.add(o);k.put(E,g,(x-W/2)*s,(d-70)*s,.3*s);k.part(i,g,{zoom:4,n:[0,.565,.825],az:.15,el:-.05,...p})};
 const bl=(x1,x2,d,h,c)=>k.put(E,k.rbox((x2-x1)*s,h*s,.3*s,.4*s,b.body(c),0),((x1+x2)/2-W/2)*s,(d-70)*s,0);bl(6,426,51.4,36.6,'#24282a');
 {const g=new T.Group;for(const [y,c] of [[-1.6,'#30c04c'],[1.6,'#d8352c']])k.put(g,k.mesh(new T.CircleGeometry(1.1*s,16),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false})),0,y*s,.4*s);pc(g,78.5,49,'leds')}
 for(const [x,i] of [[90.5,'lan1'],[105.3,'lan2']])pc(b.rj45(13.4,11.5,{led:false}),x,49,i);
 {const g=new T.Group,d=b.dsub(17,'v15',12.5,8);g.add(d);pc(g,134.6,49,'vga')}pc(io.dp(),164,49,'dp');for(const [x,i] of [[184.5,'usb1'],[203,'usb2']])pc(U2_USB(k,b),x,49,i);
 pc(b.dc(4.4),371,50,'dc');{const g=new T.Group,n=b.nickel();g.add(k.mesh(b.lathe([[3.6,0],[3.6,1],[2.6,2.6],[0,2.8]],24),b.body('#33383b')));const l=k.rbox(3.4*s,15*s,.8*s,1.6*s,n,.1*s);l.rotation.z=-.25;k.put(g,l,1.8*s,7*s,.5*s);pc(g,397,51,'gnd')}
 /* lower back plate: printed labels, white above the connectors */
 const Q=k.group(R,0,0,(D1-70)*s),lo=(o,x,y,z=0)=>b.put(Q,o,P(x,y),z),l2=(t,x,y,h,c)=>b.text(Q,t,P(x,y),h,{z:.6,c}),W1='#e2e6e6',qb=(x,y,w,h)=>lo(k.box(w*s,h*s,.1*s,new T.MeshBasicMaterial({color:new T.Color(W1).convertSRGBToLinear()})),x,y,.7);lo(k.rbox(141.5*s,51*s,.3*s,5*s,b.body('#0f1112'),0),146.2,141.8);b.line(Q,P,[[76,130],[216.5,130]],W1,.35);
 l2('ultimatte 1-8',97,125,2.8);/* network, screen, DP and USB signs */for(const [x,y] of [[116.5,122.8],[114,126.6],[119,126.6]]){b.line(Q,P,[[x-1.5,y-.9],[x+1.5,y-.9],[x+1.5,y+.9],[x-1.5,y+.9],[x-1.5,y-.9]],W1,.3)}b.line(Q,P,[[116.5,123.7],[116.5,124.8]],W1,.3);b.line(Q,P,[[114,125.7],[114,124.8],[119,124.8],[119,125.7]],W1,.3);
 qb(134.6,125,4.6,3);qb(131.4,125,.4,3);qb(137.8,125,.4,3);l2('DP',164,125,3.2);for(const x of [184.5,203]){b.line(Q,P,[[x-4,125],[x+4,125]],W1,.35);const d=k.mesh(new T.CircleGeometry(.8*s,16),new T.MeshBasicMaterial({color:new T.Color(W1).convertSRGBToLinear()}));lo(d,x-4,125,.7);b.line(Q,P,[[x-2,125],[x-.6,123.4],[x+1,123.4]],W1,.3);b.line(Q,P,[[x-.4,125],[x+1,126.7],[x+2,126.7]],W1,.3);qb(x+2.4,126.7,1,1)}
 l2('ultimatte',151,138,5);
 const ball=r=>{const g=new T.Group;const o=k.mesh(new T.SphereGeometry(r*s,24,16),b.body('#0b0c0d'));g.add(o);return g};
 for(const x of [48.4,387.5]){const g=new T.Group;k.put(g,k.box(37*s,12*s,1.6*s,b.body('#17191b')),0,0,.8*s);for(const d of [-12.5,12.5])k.put(g,b.screw(2.6,0),d*s,2*s,1.6*s);k.put(g,ball(5),0,-6*s,5.6*s);lo(g,x,162);k.part('feet',g,{zoom:4})}
 /* the stand: a plate on a hinge, 106 mm long, hanging down as in the size drawing */
 const stand=an=>{const g=new T.Group,c=k.mat('#2a2e31',{roughness:.6,metalness:.2,envMapIntensity:.35}),sh=k.shape([[-131.2,6],[131.2,6],[131.2,-97],[78,-97],[78,-45],[-79,-45],[-79,-97],[-131.2,-97]].reverse().map(p=>p.map(v=>v*s))),t=new T.Group;k.put(t,k.ext(sh,2*s,c,.4*s),0,0,7.6*s);
  for(const d of [-1,1]){k.put(t,k.box(2*s,86*s,15*s,c),d*130.2*s,-37*s,.6*s);k.put(t,k.box(52*s,2*s,8*s,c),d*104.8*s,-97*s,4.6*s);k.put(t,ball(5.6),d*111.5*s,-101*s,2*s);for(const [x,y] of [[115.5,-13],[118,-78],[38.6,-24]])k.put(t,k.mesh(b.lathe([[5.4,0],[5.4,2.4],[4.8,3],[0,3]],26),b.body('#0c0e0f')),d*x*s,y*s,9.8*s)}
  for(const y of [-13,-31])k.put(t,k.rbox(25*s,1.6*s,.2*s,.7*s,b.black(),0),0,y*s,9.9*s);t.rotation.x=an;g.add(t);
  const lv=new T.Group,cy=(r,h,m)=>{const q=new T.CylinderGeometry(r*s,r*s,h*s,22);q.rotateZ(Math.PI/2);return k.mesh(q,m)};k.put(lv,cy(3.4,8,b.nickel()),-134*s,0,0);k.put(lv,cy(5,13,b.body('#0c0e0f')),-144*s,0,0);const ar=k.rbox(8*s,30*s,5*s,3.6*s,b.body('#0c0e0f'),.8*s);ar.rotation.z=-.18;k.put(lv,ar,-150*s,-15*s,0);k.put(lv,cy(3.4,6,b.nickel()),134*s,0,0);g.add(lv);
  for(const d of [-1,1])k.put(g,k.box(24*s,10*s,1.6*s,c),d*115*s,3*s,-6*s);return g};
 const a=stand(0),o=stand(-.98);for(const g of [a,o]){b.put(U,g,P(219.3,53),7);k.part('stand',g,{zoom:7})}k.extra('stand',o);k.extra('stand',a,true);
 b.line(k.group(k.face(root,'front',0,0,0),0,0,W/2*s),(x,y)=>[x*s,(H/2-y)*s],[[-35,96],[35,96]],'#111314',.5);

};

const U2_DS=(k,b,male)=>{const s=b.s,T=THREE,g=new T.Group,D=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w*.44,-h/2],[-w*.44,-h/2]].reverse().map(p=>p.map(v=>v*s)),n=b.nickel(),pins=[],pos=[];n.side=T.DoubleSide;g.add(k.ext(k.shape(D(21.6,11.4)),.8*s,n,0));
 const sh=k.shape(D(17.4,8.6)),i=new T.Path;D(16.2,7.4).forEach((p,j)=>j?i.lineTo(...p):i.moveTo(...p));i.closePath();sh.holes.push(i);k.put(g,k.ext(sh,5.4*s,n,0),0,0,.8*s);for(let j=0;j<9;j++)pos.push([(j<5?j-2:j-6.5)*2.75*s,(j<5?1.42:-1.42)*s]);
 if(male){k.put(g,k.ext(k.shape(D(16.2,7.4)),.2*s,b.black(),0),0,0,.9*s);for(const [x,y] of pos){const c=new T.CylinderGeometry(.5*s,.5*s,4.4*s,12);c.rotateX(Math.PI/2);pins.push([c,x,y,3.2*s])}g.add(b.merge(pins,k.mat('#e3b34a',{metalness:.8,roughness:.3})))}
 else{k.put(g,k.ext(k.shape(D(15.8,7)),5.2*s,b.body('#23282b'),0),0,0,.8*s);for(const [x,y] of pos)pins.push([new T.CircleGeometry(.62*s,14),x,y,6.1*s]);g.add(b.merge(pins,new T.MeshBasicMaterial({color:'#8b7434'})))}
 for(const d of [-1,1])k.put(g,k.mesh(b.lathe([[2.4,0],[2.4,4.4],[1.5,4.6],[1.4,2],[0,2]],6),n),d*12.6*s,0,0);return g};
const U2_RACK=m=>k=>{
 const s=11/1324,b=BM(k,s),W=1324,H=m.H,L=m.L,T=THREE,u=1324/482.6,io=b.io(u),P=b.map(0,0,W,H),root=k.group(null,0,0,0),X0=69.2,X1=1255,BW=X1-X0,fc='#2d3134',rc='#33373a',bulge=m.wide?8:11.6;
 const F=k.group(k.face(root,'left',0,0,0),0,0,L/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,L/2*s);
 k.put(root,k.box(BW*s,(H-2)*s,(L-10)*s,b.body(rc)),0,0,-3*s);
 {const e=k.group(F,0,0,0);b.rack(e,P,W,H,[16.5,104.8],'#1d2023',{d:8,z:-9});k.part('ears',e,{zoom:13})}const f=k.group(F,0,0,bulge*s);b.dome(f,P,X0,X1,H-1,bulge,9,fc);
 const Z=b.domeZ(H,bulge),at=(o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),Z(y)+z);if(i)k.part(i,o,{zoom:4.4,...p});return o},flat=(o,x,y,z=1)=>{at(o,x,y,0,z);o.rotation.x=-Math.atan((Z(y+1)-Z(y-1))/2)};
 /* the name, as in the product picture: bold slanted letters and a white box with 12 */
 {const [x,x2,x3,y,h]=m.name,sk=(o,x0)=>{const i=new T.Group,g=new T.Group;i.add(o);i.matrixAutoUpdate=false;i.matrix.set(1,.24,0,0,0,1,0,0,0,0,1,0,0,0,0,1);g.add(i);return g},t=k.text('ultimatte',{h:h*1.36*s,w:800,color:'#eceeee'});t.scale.x=(x2-x)*s/t.geometry.parameters.width;flat(sk(t),(x+x2)/2,y,.9);const g=new T.Group;g.add(k.rbox((x3-x2-6)*s,30*s,.2*s,4*s,new T.MeshBasicMaterial({color:new T.Color('#eceeee').convertSRGBToLinear()}),0));k.put(g,k.text('12',{h:28*s,w:800,color:'#1a1d1f'}),0,0,.5*s);flat(sk(g),(x2+x3)/2+4,y+2,.7)}
 k.part('front',f,{zoom:13});
 /* rear, seen from behind */
 const r=k.group(R,0,0,-.4*s);k.put(r,k.box((BW-8)*s,(H-6)*s,1.4*s,b.body('#474b4e')),0,0,-.7*s);
 const q=k.group(r,0,0,.2*s),t=(l,x,y,h=5.2,o={})=>b.text(q,l,P(x,y),h,o),pt=(o,x,y,i,p={})=>{b.put(q,o,P(x,y),0);if(i)k.part(i,o,{zoom:4.2,...p})},fill=(x,x2,y,y2,c,z=.5)=>{const g=new T.Mesh(new T.PlaneGeometry((x2-x)*s,(y2-y)*s),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear()}));b.put(q,g,P((x+x2)/2,(y+y2)/2),z)};
 const BL='#0b84d1',WH='#dfe3e3';for(const [x,x2,y,y2,l,blue] of m.box){const c=blue?BL:WH;b.line(q,P,[[x,y],[x2,y],[x2,y2],[x,y2],[x,y]],c,.8);fill(x,x2,y,y+m.bh,c);if(l)t(l,(x+x2)/2,y+m.bh/2+.2,4.7,{c:'#0c0e0f',w:700,z:.9})}
 for(const [x,x2,l] of m.tops||[]){fill(x,x2,11,20.6,BL);t(l,(x+x2)/2,16,4.9,{c:'#0c0e0f',w:700,z:.9})}for(const [l,x,y] of m.heads)t(l,x,y,4.5,{c:'#0c0e0f',w:700,z:.9});
 for(const [x,x2,l] of m.bars||[]){fill(x,x2,6,115,BL);const g=k.text(l,{h:5*s,w:700,color:'#0c0e0f'});g.rotation.z=-Math.PI/2;b.put(q,g,P((x+x2)/2,60),.9)}
 for(const [x,x2,y,l] of m.brk||[])b.bracket(q,P,x,x2,y,l,{h:4.6,c:BL,end:4,up:false});
 for(const [x,y,w,h,i] of m.iec){pt(b.iecf(w,h,1),x,y,i);b.put(q,b.hole(1.6),P(x+w/2-2,y+h/2+4.6),.8)}pt(io.usbc(),...m.usb,'usb');pt(b.rj45(m.rj[2],m.rj[3],{}),m.rj[0],m.rj[1],'eth');
 {const [x,y,w,h,v]=m.gpio,g=b.dsub(w,'v15',h,25);if(v)g.rotation.z=-Math.PI/2;pt(g,x,y,'gpio')}
 const B={};for(const [i,x,y] of m.bnc)(B[i]??=[]).push(P(x,y));for(const i in B){const g=b.bncs(B[i],.92);q.add(g);k.part(i,g,{zoom:m.wide&&B[i].length>2?7:4})}for(const [l,x,y] of m.txt)t(l,x,y,4.4);
 /* sides, as in the size picture: x = px behind the front of the ears */
 for(const side of ['front','rear']){const g=side=='front'?1:-1,a=k.group(k.face(root,side,0,0,0),0,0,BW/2*s),x=v=>(L/2-v)*s*g,y=v=>(H/2-v)*s,d=m.side,[v1,v2,w1,w2,pi]=d.vent,vt=b.merge(Array.from({length:pi},(_,i)=>[new T.PlaneGeometry((v2-v1)*s,1.9*s),0,((w2-w1)/2-(i+.5)*(w2-w1)/pi)*s,0]),b.black());vt.castShadow=false;k.put(a,vt,x((v1+v2)/2),y((w1+w2)/2),.4*s);k.part('vent',vt,{zoom:8});
  for(const [p,w] of d.holes)b.put(a,b.hole(5),[x(p),y(w)],.5)}
};
window.U2_BUILD=m=>m.id=='unit'?U2_RACK(m):U2_REMOTE;
