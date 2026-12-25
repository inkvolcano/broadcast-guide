/* 3D models of the two rack units and the Smart Remote. HD Mini and HD use the shared small case (tmini.js). */
window.UL_FLAPS=[];
const UL_NAME=(k,s,tail,w,h)=>{const T=THREE,g=new T.Group,a=k.text('Ultimatte 12',{h:h*s,w:700,color:'#f4f6f6',align:'left'}),q=k.text(tail,{h:h*s,w:700,color:'#f0a020',align:'left'}),wa=a.geometry.parameters.width;q.position.x=wa+h*.28*s;const i=new T.Group;i.add(a,q);i.scale.x=w*s/(wa+h*.28*s+q.geometry.parameters.width);i.updateMatrix();i.matrixAutoUpdate=false;i.matrix.premultiply(new T.Matrix4().set(1,.22,0,0,0,1,0,0,0,0,1,0,0,0,0,1));g.add(i);return g};
const UL_RACK=m=>k=>{
 const s=11/1324,b=BM(k,s),W=1324,H=m.H,L=m.L,T=THREE,u=1324/482.6,io=b.io(u),P=b.map(0,0,W,H),root=k.group(null,0,0,0),X0=69.2,X1=1255,BW=X1-X0,fc='#2d3134',rc='#1f2225',bulge=m.wide?8:11.6;
 const F=k.group(k.face(root,'left',0,0,0),0,0,L/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,L/2*s);
 k.put(root,k.box(BW*s,(H-2)*s,(L-10)*s,b.body(rc)),0,0,-3*s);
 b.rack(F,P,W,H,m.wide?[16.5,226]:[16.5,104.8],fc,{d:8,z:-9});const f=k.group(F,0,0,bulge*s);b.dome(f,P,X0,X1,H-1,bulge,9,fc);
 const Z=b.domeZ(H,bulge),at=(o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),Z(y)+z);if(i)k.part(i,o,{zoom:4.4,...p});return o},flat=(o,x,y,z=1)=>{at(o,x,y,0,z);o.rotation.x=-Math.atan((Z(y+1)-Z(y-1))/2)};
 {const [x,x2,y,h]=m.name,g=UL_NAME(k,s,m.tail,x2-x,h);flat(g,x,y,.9)}
 for(const [t,x,y,i] of m.keys){const g=b.tile(m.kw[0],m.kw[1],t,{c:'#15181a',tc:'#eef1f1',h:m.wide?6.6:8,d:5});at(g,x,y,i,-1,{press:1});g.rotation.x=-Math.atan((Z(y+1)-Z(y-1))/2);
  k.screens.push(st=>{const v=st?.keys?.[i];g.userData.lit(v=='green'?'#0a5a22':v=='blue'?'#0c4a92':v=='white'?'#3d484c':null);if(i=='lock')g.userData.ink(st?.lock?'#ff3b30':'#eef1f1')})}
 {const [x,y,w,h]=m.lcdr;at(b.display(w,h,(c,a,z,st)=>UL_LCD(c,a,z,st,m.id),m.wide?1200:880),x,y,'lcd',-1)}
 at(b.spin(m.knob[2],m.wide?24:27.6),m.knob[0],m.knob[1],'knob',-2,{turn:1});
 /* rear, seen from behind */
 const r=k.group(R,0,0,-.4*s);k.put(r,k.box((BW-8)*s,(H-6)*s,1.4*s,b.body(rc)),0,0,-.7*s);
 const q=k.group(r,0,0,.2*s),t=(l,x,y,h=5.2,o={})=>b.text(q,l,P(x,y),h,o),pt=(o,x,y,i,p={})=>{b.put(q,o,P(x,y),0);if(i)k.part(i,o,{zoom:4.2,...p})},fill=(x,x2,y,y2,c,z=.5)=>{const g=new T.Mesh(new T.PlaneGeometry((x2-x)*s,(y2-y)*s),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear()}));b.put(q,g,P((x+x2)/2,(y+y2)/2),z)};
 const BL='#0b84d1',WH='#dfe3e3';for(const [x,x2,y,y2,l,blue] of m.box){const c=blue?BL:WH;b.line(q,P,[[x,y],[x2,y],[x2,y2],[x,y2],[x,y]],c,.8);fill(x,x2,y,y+m.bh,c);if(l)t(l,(x+x2)/2,y+m.bh/2+.2,4.7,{c:'#0c0e0f',w:700,z:.9})}
 for(const [x,x2,l] of m.tops||[]){fill(x,x2,11,20.6,BL);t(l,(x+x2)/2,16,4.9,{c:'#0c0e0f',w:700,z:.9})}for(const [l,x,y] of m.heads)t(l,x,y,4.5,{c:'#0c0e0f',w:700,z:.9});
 for(const [x,x2,l] of m.bars||[]){fill(x,x2,6,115,BL);const g=k.text(l,{h:5*s,w:700,color:'#0c0e0f'});g.rotation.z=-Math.PI/2;b.put(q,g,P((x+x2)/2,60),.9)}
 for(const [x,x2,y,l] of m.brk||[])b.bracket(q,P,x,x2,y,l,{h:4.6,c:BL,end:4,up:false});
 for(const [x,y,w,h,i] of m.iec){pt(b.iecf(w,h,1),x,y,i);b.put(q,b.hole(1.6),P(x+w/2-2,y+h/2+4.6),.8)}pt(io.usbc(),...m.usb,'usb');pt(b.rj45(m.rj[2],m.rj[3],{}),m.rj[0],m.rj[1],'eth');
 {const [x,y,w,h,v]=m.gpio,g=b.dsub(w,'v15',h,25);if(v)g.rotation.z=-Math.PI/2;pt(g,x,y,'gpio')}
 const B={};for(const [i,x,y] of m.bnc)(B[i]??=[]).push(P(x,y));for(const i in B){const g=b.bncs(B[i],.92);q.add(g);k.part(i,g,{zoom:m.wide&&B[i].length>2?7:4})}for(const [l,x,y] of m.txt)t(l,x,y,4.4);
 /* sides, as in the size picture: x = px behind the front of the ears */
 for(const side of ['front','rear']){const g=side=='front'?1:-1,a=k.group(k.face(root,side,0,0,0),0,0,BW/2*s),x=v=>(L/2-v)*s*g,y=v=>(H/2-v)*s,d=m.side,[v1,v2,w1,w2,pi]=d.vent,vt=b.vent(v2-v1,w2-w1,pi,{r:.45});vt.scale.x=g;vt.material.side=T.DoubleSide;k.put(a,vt,x((v1+v2)/2),y((w1+w2)/2),.4*s);k.part('vent',vt,{zoom:8});
  const br=k.part('ears',k.group(a,0,0,0),{zoom:6});k.put(br,k.box(d.brk*s,(H-1)*s,3*s,b.body(fc)),x(d.brk/2),0,1.5*s);for(const [p,w] of d.screws)b.put(br,b.screw(12,0,'#24282b'),[x(p),y(w)],3);for(const [p,w] of d.sx)b.put(a,b.screw(7.6,1,'#2b2f32'),[x(p),y(w)],.2);for(const [p,w] of d.holes)b.put(a,b.hole(5),[x(p),y(w)],.5)}
};
/* Smart Remote 4 G2, in millimeters: 431.8 wide, 175.3 high, 104 deep. x, y from the top left of the side that you look at. */
const UL_REMOTE=k=>{
 const s=11/431.8,b=BM(k,s),W=431.8,H=175.3,T=THREE,io=b.io(1),P=b.map(0,0,W,H),root=k.group(null,0,0,0),fc='#2a2e31',D1=31.9,D2=70.3,zf=35,LY=114;
 const F=k.group(k.face(root,'left',0,0,0),0,0,zf*s),R=k.group(k.face(root,'right',0,0,0),0,0,zf*s);/* R: z 35.3 = the back of the thick part; front plane at +35 */
 const rr=(r,y1,y2,lo)=>{const a=W/2*s,t=(H/2-y1)*s,d=(H/2-y2)*s,q=r*s,g=new T.Shape;g.moveTo(-a+(lo?q:0),d);g.lineTo(a-(lo?q:0),d);if(lo)g.absarc(a-q,d+q,q,-Math.PI/2,0);g.lineTo(a,t-q);g.absarc(a-q,t-q,q,0,Math.PI/2);g.lineTo(-a+q,t);g.absarc(-a+q,t-q,q,Math.PI/2,Math.PI);g.lineTo(-a,d+(lo?q:0));if(lo)g.absarc(-a+q,d+q,q,Math.PI,Math.PI*1.5);return g};
 k.put(F,k.ext(rr(25,0,H,1),D1*s,b.body(fc),.8*s),0,0,-D1*s);k.put(F,k.ext(rr(25,0,LY,0),(D2-D1)*s,b.body(fc),0),0,0,-D2*s);
 /* sloping ends of the side walls */
 for(const d of [-1,1]){const sh=k.shape([[-D1,H/2-LY],[-D2,H/2-LY],[-D2,H/2-115.5],[-D1,H/2-146.5]].map(p=>p.map(v=>v*s))),g=new T.ExtrudeGeometry(sh,{depth:3*s,bevelEnabled:false});g.rotateY(-Math.PI/2);const o=k.mesh(g,b.body(fc));o.material=o.material.clone();o.material.side=T.DoubleSide;k.put(F,o,(d>0?W/2:-W/2+3)*s,0,0)}
 const at=(o,x,y,i,z=0,p={})=>{b.put(F,o,P(x,y),z);if(i)k.part(i,o,{zoom:3.4,...p});return o},tx=(t,x,y,h,o={})=>at(k.text(t,{h:h*s,w:o.w||600,color:o.c||'#f0f3f3',align:o.a}),x,y,0,.9),CY='#2fb6ea',ln=(pts,c=CY)=>b.line(F,P,pts,c,.8);
 /* power button with its lit ring, and the sign above it */
 {const g=new T.Group,n=b.nickel();g.add(k.mesh(b.lathe([[8.8,0],[8.8,1.6],[8.2,2.2],[7.6,2.2]],44),n));k.put(g,k.mesh(b.lathe([[7.6,0],[7.6,1.8],[5.6,2.2],[5.4,1.8]],44),new T.MeshBasicMaterial({color:new T.Color(CY).convertSRGBToLinear()})),0,0,0);k.put(g,k.mesh(b.lathe([[5.4,0],[5.4,2.6],[4.8,3],[0,3.1]],40),n),0,0,0);at(g,26.9,26.5,'pwr',.6,{press:1});
  const w=new T.MeshBasicMaterial({color:'#f0f3f3',side:T.DoubleSide}),i=new T.Group;i.add(new T.Mesh(new T.RingGeometry(1.5*s,2.1*s,28,1,2.1,5.2),w));const l=new T.Mesh(new T.PlaneGeometry(.6*s,2.4*s),w);l.position.y=1.5*s;i.add(l);at(i,26.9,12.3,0,.9)}
 {const g=k.text('ultimatte',{h:9*s,w:700,color:CY});g.scale.x=41*s/g.geometry.parameters.width;at(g,80.6,26.5,0,.9)}
 {const g=new T.Group;g.add(k.rbox(7*s,17.5*s,.5*s,1.4*s,b.body('#c9cfd0'),0));const c=io.usbc();c.rotation.z=Math.PI/2;k.put(g,c,0,-2.4*s,.6*s);const w=b.body('#15181a');k.put(g,k.box(.5*s,4.4*s,.2*s,w),0,5.6*s,.7*s);k.put(g,k.box(2.2*s,.5*s,.2*s,w),0,5.2*s,.7*s);at(g,19,55,'usbf',.4)}
 tx('ONLINE',62,44,4.6,{c:'#35c759',w:700});tx('/',72.5,44,4.6);tx('ON AIR',82,44,4.6,{c:'#ff4538',w:700});ln([[92,44],[110.9,44],[110.9,81.2],[104,81.2]]);
 const X=[42,61,80,99],led=(x,y,i,key)=>{const g=new T.Group,c=k.rbox(9.3*s,9.3*s,2*s,1*s,k.mat('#cfd4d5',{roughness:.45,envMapIntensity:.4}),.4*s);g.add(k.rbox(10.6*s,10.6*s,.4*s,1.2*s,b.black(),0),c);at(g,x,y,i,.6,{press:1});const paint=st=>{const v=(st?.rem||UL_REM0)[key];c.material.color.set({blue:'#18c3f2',red:'#ff4a48',green:'#35d268',on:'#ffffff'}[v]||'#cfd4d5').convertSRGBToLinear();c.material.emissive?.set({blue:'#0a6d90',red:'#8f1a18',green:'#0f6b2e'}[v]||'#000').convertSRGBToLinear()};paint();k.screens.push(paint)};
 X.forEach((x,i)=>{tx(''+(i+1),x,56.3,5);tx(''+(i+5),x,81.2,5);led(x,66.2,'u'+(i+1),'u'+(i+1));led(x,91.5,'u'+(i+5),'u'+(i+5));if(i<3)for(const y of [56.3,81.2])ln([[x+6,y],[x+13,y]])});
 tx('UNITS',22.4,78.8,3.4,{c:CY});ln([[34,66.2],[29.3,66.2],[29.3,91.5],[34,91.5]]);
 tx('ALT',22.4,107,4.4);led(22.4,117,'alt','alt');tx('FILE',99,104.6,3.6);tx('CLEAR',99,108.4,3.6);led(99,117,'clear','clear');
 [22.4,...X].forEach((x,i)=>{tx(''+(i+1),x,132.5,5);led(x,142.2,'q'+(i+1),'q'+(i+1))});tx('QUICK LOAD',61,151.6,5.2,{w:500});tx('QUICK SAVE',61,156.7,5.2,{c:CY,w:500});ln([[16,106.6],[10.7,106.6],[10.7,156.4],[38,156.4]]);ln([[84,156.4],[110.9,156.4],[110.9,142.2],[105,142.2]]);
 /* eight fluted knobs */
 const knob=()=>{const g=new T.Group,t=new T.Group,sh=k.shape([...Array(72)].map((_,i)=>{const a=i*Math.PI/36,r=(10.1+.55*Math.cos(a*8))*s;return[Math.cos(a)*r,Math.sin(a)*r]})),e=new T.ExtrudeGeometry(sh,{depth:15.6*s,bevelEnabled:true,bevelThickness:1*s,bevelSize:.9*s,bevelSegments:3,curveSegments:4}),p=e.attributes.position;for(let i=0;i<p.count;i++){const f=1-.09*p.getZ(i)/(16.6*s);p.setX(i,p.getX(i)*f);p.setY(i,p.getY(i)*f)}e.computeVertexNormals();t.add(k.mesh(e,b.body('#14171a',{roughness:.55})));g.add(k.mesh(b.lathe([[11.6,0],[11.6,.5],[0,.5]],44),b.black()));k.put(g,t,0,0,1*s);return g};
 [31.3,66,100.7,135.8].forEach((y,i)=>{at(knob(),133.7,y,'kl'+(i+1),0,{turn:1});at(knob(),405,y,'kr'+(i+1),0,{turn:1})});
 {const g=new T.Group;g.add(k.rbox(222*s,140*s,.6*s,2*s,k.mat('#050607',{roughness:.2,metalness:.2}),.1*s));k.put(g,k.screen(216.6*s,134.7*s,1600,(c,a,z,st)=>UL_SOFT(c,a,z,st?.soft||UL_SOFT0)),0,0,1*s);at(g,268.9,83.4,'touch',.3,{zoom:8})}
 [...'SMART'].forEach((l,i)=>tx(l,169.5+i*16.6,160.7,7,{w:400}));[...'REMOTE'].forEach((l,i)=>tx(l,261.5+i*16,160.7,7,{w:400}));tx('4',369.5,160.7,7,{c:CY,w:500});for(const x of [247,354.7])at(k.box(.7*s,10*s,.2*s,b.body('#d8dcdc')),x,160.7,0,.8);
 /* back: thick upper part */
 const U=k.group(R,0,0,(D2-2*zf)*s),pt=(o,x,y,i,z=0,p={})=>{b.put(U,o,P(x,y),z);if(i)k.part(i,o,{zoom:4,...p});return o};
 {const h=[];for(let c=0;c<5;c++)for(let r=0;r<15;r++)h.push([new T.CircleGeometry(2*s,14),...P(22.4+c*6.3,15.6+r*6.38),0]);const v=b.merge(h,b.black());v.castShadow=false;const g=k.group(U,0,0,.4*s);g.add(v);k.part('vent',g,{zoom:4})}
 {const g=new T.Group,sh=k.shape([[-29,-14],[-14,-29],[14,-29],[29,-14],[29,14],[14,29],[-14,29],[-29,14]].map(p=>p.map(v=>v*s)));g.add(k.ext(sh,.4*s,b.body('#111314'),0));const v=b.vent(56,56,5.6,{r:.46});k.put(g,v,0,0,.7*s);for(const x of [-25,25])for(const y of [-25,25])k.put(g,b.screw(3.8,0,'#1c1f21'),x*s,y*s,.1*s);pt(g,381,50.5,'fan',.1)}
 for(const [x,y] of [[60,22],[215,22],[60,93.3],[215,93.3],[14.8,14.8],[417,14.8]])pt(b.screw(2.6,0,'#15181a'),x,y,0,0);for(const x of [10.8,420.6])for(const y of [33.6,103.7]){const c=new T.CylinderGeometry(4.4*s,4.4*s,5*s,6);c.rotateX(Math.PI/2);c.translate(0,0,2.5*s);const g=new T.Group;g.add(k.mesh(c,k.mat('#c9cdce',{metalness:.7,roughness:.35})));k.put(g,k.mesh(new T.CircleGeometry(1.8*s,16),b.black()),0,0,5.1*s);pt(g,x,y,'studs')}
 /* ledge with the connectors: they look down */
 const E=k.group(R,0,(H/2-LY)*s,0);E.rotation.x=Math.PI/2;const /* the part is tilted and its content turned back, so that the camera comes from behind and below */pc=(o,x,d,i,p={})=>{const g=new T.Group;g.rotation.x=-.6;o.rotation.x=.6;g.add(o);k.put(E,g,(x-W/2)*s,(d-70)*s,.3*s);k.part(i,g,{zoom:4,n:[0,.565,.825],az:.15,el:-.05,...p})};
 k.put(E,k.rbox(139*s,13*s,.3*s,.6*s,b.body('#101213'),0),(140.5-W/2)*s,(48.6-70)*s,0);
 pc(b.dc(4.6),88.4,48.6,'dc');for(const [x,i] of [[105,'usb1'],[123.4,'usb2']])pc(io.usbc(),x,50.4,i);for(const [x,i] of [[149.5,'ethl'],[170.8,'ethr']])pc(b.rj45(15.6,13,{}),x,47,i);pc(io.hdmi(),197,48.6,'hdmi');
 /* lower back plate: printed label and the two mounting feet */
 const Q=k.group(R,0,0,(D1-70)*s),lo=(o,x,y,z=0)=>b.put(Q,o,P(x,y),z);lo(k.rbox(139*s,51*s,.3*s,4*s,b.body('#0c0e0f'),0),140.5,139.5);const l2=(t,x,y,h)=>b.text(Q,t,P(x,y),h,{z:.6});l2('12V  3A',86,122.5,2.6);l2('HDMI',197,122.5,2.6);b.bracket(Q,P,101,129,122.5,'USB',{h:2.6,end:3});b.bracket(Q,P,140,179,122.5,'ETHERNET',{h:2.6,end:3});l2('Ultimatte Smart Remote 4 G2',95.5,135.3,2.6);b.line(Q,P,[[71,128.6],[210,128.6]],'#c9cdcd',.4);
 const ball=r=>{const g=new T.Group;const o=k.mesh(new T.SphereGeometry(r*s,24,16),b.body('#0b0c0d'));g.add(o);return g};
 for(const x of [50.5,381]){const g=new T.Group;k.put(g,k.box(37*s,12*s,1.6*s,b.body('#17191b')),0,0,.8*s);for(const d of [-12.5,12.5])k.put(g,b.screw(2.6,0),d*s,2*s,1.6*s);k.put(g,ball(5),0,-6*s,5.6*s);lo(g,x,162);k.part('feet',g,{zoom:4})}
 /* the stand: a plate on a hinge, 106 mm long, hanging down as in the size drawing */
 const stand=an=>{const g=new T.Group,c=b.body('#1b1e20'),sh=k.shape([[-131.2,6],[131.2,6],[131.2,-97],[78,-97],[78,-45],[-79,-45],[-79,-97],[-131.2,-97]].reverse().map(p=>p.map(v=>v*s))),t=new T.Group;k.put(t,k.ext(sh,2*s,c,.4*s),0,0,7.6*s);
  for(const d of [-1,1]){k.put(t,k.box(2*s,86*s,15*s,c),d*130.2*s,-37*s,.6*s);k.put(t,k.box(52*s,2*s,8*s,c),d*104.8*s,-97*s,4.6*s);k.put(t,ball(5.6),d*111.5*s,-101*s,2*s);for(const [x,y] of [[115.5,-13],[118,-78],[38.6,-24]])k.put(t,k.mesh(b.lathe([[5.4,0],[5.4,2.4],[4.8,3],[0,3]],26),b.body('#0c0e0f')),d*x*s,y*s,9.8*s)}
  for(const y of [-13,-31])k.put(t,k.rbox(25*s,1.6*s,.2*s,.7*s,b.black(),0),0,y*s,9.9*s);t.rotation.x=an;g.add(t);
  const lv=new T.Group,cy=(r,h,m)=>{const q=new T.CylinderGeometry(r*s,r*s,h*s,22);q.rotateZ(Math.PI/2);return k.mesh(q,m)};k.put(lv,cy(3.4,8,b.nickel()),-134*s,0,0);k.put(lv,cy(5,13,b.body('#0c0e0f')),-144*s,0,0);const ar=k.rbox(8*s,30*s,5*s,3.6*s,b.body('#0c0e0f'),.8*s);ar.rotation.z=-.18;k.put(lv,ar,-150*s,-15*s,0);k.put(lv,cy(3.4,6,b.nickel()),134*s,0,0);g.add(lv);
  for(const d of [-1,1])k.put(g,k.box(24*s,10*s,1.6*s,c),d*115*s,3*s,-6*s);return g};
 const a=stand(0),o=stand(-.98);for(const g of [a,o]){b.put(U,g,P(219.3,53),7);k.part('stand',g,{zoom:7})}k.extra('stand',o);k.extra('stand',a,true);
 b.line(k.group(k.face(root,'front',0,0,0),0,0,W/2*s),(x,y)=>[x*s,(H/2-y)*s],[[-35,96],[35,96]],'#111314',.5);
};
window.UL_BUILD=m=>m.rack?UL_RACK(m):m.remote?UL_REMOTE:TMINI_BUILD(m,UL_FLAPS);
