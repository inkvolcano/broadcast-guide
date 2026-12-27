/* 3D model of the Canon DP-V2411. Scale: 1 unit = 40 mm. Sizes and positions are measured from the size drawings on p. 108 of the manual (front, rear, side, bottom)
   and the part drawings on p. 10 and 11. Colours come from product photos. x,y: millimetres from the left and top of the main unit, seen from the front (F) or from the rear (R). */
window.DPV_BUILD=k=>{
const U=1/40,W=576,H=387,T=k.T,PI=Math.PI,root=k.group(null,0,0,1.3);
const M=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.5,...o}),body=M('#222426',.6),glos=M('#131416',.3),cov=M('#1f2123',.64),key=M('#1d1f21',.45),blk=M('#070808',.7),dark=M('#1c1d1f',.6),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d5d8d8';
const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.3)*U),bx=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),cy=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||28}),rg=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U);
const FR=k.face(root,'left'),RE=k.face(root,'right'),F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z),R=(o,x,y,z=0)=>put(RE,o,x-W/2,H/2-y,z),tx=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),P=(id,o,q)=>k.part(id,o,q);
const many=(pts,r,z,face,seg=10)=>{const o=new T.InstancedMesh(new T.CircleGeometry(r*U,seg),blk,pts.length),q=new T.Matrix4;pts.forEach(([x,y],i)=>o.setMatrixAt(i,q.makeTranslation((x-W/2)*U,(H/2-y)*U,0)));o.instanceMatrix.needsUpdate=true;return put(face,o,0,0,z)};
const hex=(x0,y0,x1,y1,nx,ny)=>{const l=[],sx=(x1-x0)/(nx-1),sy=(y1-y0)/(ny-1);for(let r=0;r<ny;r++)for(let i=0;i<nx-(r%2);i++)l.push([x0+(i+(r%2)/2)*sx,y0+r*sy]);return l};
const grid=(x0,y0,x1,y1,n,m)=>{const l=[];for(let r=0;r<m;r++)for(let i=0;i<n;i++)l.push([x0+i*(x1-x0)/(n-1),y0+r*(y1-y0)/(m-1)]);return l};
const plateHole=(w,h,d,r,m,hx,hy,hw,hh)=>{const s=new T.Shape;const a=w/2*U,b=h/2*U,q=r*U;s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.absarc(a-q,-b+q,q,-PI/2,0);s.lineTo(a,b-q);s.absarc(a-q,b-q,q,0,PI/2);s.lineTo(-a+q,b);s.absarc(-a+q,b-q,q,PI/2,PI);s.lineTo(-a,-b+q);s.absarc(-a+q,-b+q,q,PI,PI*1.5);const p=new T.Path,c=hx*U,e=hy*U,u=hw/2*U,v=hh/2*U;p.moveTo(c-u,e-v);p.lineTo(c-u,e+v);p.lineTo(c+u,e+v);p.lineTo(c+u,e-v);p.closePath();s.holes.push(p);return k.ext(s,d*U,m,.4*U)};

/* ---------- main unit: 62 mm deep front part. The lowest 49 mm of the front lie 12 mm back ---------- */
F(rb(W,H,48,7,body,.8),W/2,H/2,-62);
const YB=338; /* lower edge of the picture frame */
F(plateHole(W,YB,14,4,body,0,YB/2-168.3,543.2,287.2),W/2,YB/2,-14);
F(bx(543,287,1,blk),W/2,168.3,-5.5);
{const s=k.screen(540.7*U,285.1*U,1536,(c,w,h,st)=>{const S=st.osd;if(S)OSD.draw(c,w,h,S);else OSD.draw(c,w,h,OSD.init())});F(s,W/2,168.3,-4.3);P('screen',s,{zoom:17,n:[0,0,1]})}
F(bx(W-6,.5,.15,blk),W/2,335.6,.02);
/* rounded step to the control strip */
{const pts=[[0,0]];for(let i=0;i<=8;i++){const a=i/8*PI/2;pts.push([-12+Math.cos(a)*12*.999,-Math.sin(a)*5])}pts.push([-12,0]);const e=k.plate(pts.map(p=>p.map(v=>v*U)),(W-2)*U,body,.2*U),g=new T.Group;e.rotation.y=PI/2;g.add(e);F(g,1,YB,0);e.rotation.y=-PI/2;e.position.x=(W-2)*U;e.scale.x=1}
F(rb(568,41,.8,4,glos,.2),W/2,363.6,-13.9);
const Z=-13.1; /* face of the control strip */
for(const x of [129,446.3])F(cy(1,.1,blk,14),x,348.5,Z);
const FT=(s,x,y,h=1.9)=>F(tx(s,h),x,y,Z+.12);
/* square keys with a small lamp window on CDL and F1 to F8 */
const btn=(id,x,l,lamp,w=7.6)=>{const g=new T.Group,y=367.2;F(rb(w+1.4,w+1.4,.3,1.7,blk,.1),x,y,Z);g.add(rb(w,w,2,1.4,key,.35));put(g,k.frame(w*U*.98,w*U*.98,.1*U,.18*U,1.3*U,'#4b4f51'),0,0,1.98);
 if(lamp){const q=k.screen(2.2*U,2.2*U,24,(c,a,b,st)=>{const on=st.on!==false&&st.fled!==false&&(lamp=='cdl'?!!st.cdl:st.osd!=null||true);c.fillStyle=on?(lamp=='cdl'?'#e9f1ff':'#c9cfd4'):'#33373a';c.fillRect(0,0,a,b)});put(g,q,0,0,2.1)}
 F(g,x,y,Z);if(l)FT(l,x,359.6);P(id,g,{press:1,zoom:3.4});return g};
[[159.9,'ch1','CH1'],[174.8,'ch2','CH2'],[189.7,'ch3','CH3']].forEach(q=>btn(q[1],q[0],q[2]));btn('cdl',210.6,'CDL','cdl');
for(let i=0;i<8;i++)btn('f'+(i+1),232+i*15,'F '+(i+1),'f');
btn('menu',358,'MENU');btn('reset',398.2,'RESET');
/* jog dial: stands 10 mm out of the strip */
{const g=new T.Group,x=378,y=367.2;F(rg(7,6.3,.4,dark),x,y,Z);g.add(cy(5.6,3,dark));put(g,cy(4.8,7.2,key),0,0,2.8);for(let i=0;i<30;i++){const a=i/30*2*PI,r=bx(.42,.42,6.4,M('#2f3234',.5));r.rotation.z=a;put(g,r,Math.cos(a)*4.85,Math.sin(a)*4.85,6.3)}put(g,cy(3.9,.4,M('#26292b',.35)),0,0,9.9);F(g,x,y,Z);P('jog',g,{turn:1,zoom:3.6});
 [[0,-9.2,0],[0,9.2,PI],[-9.2,0,PI/2],[9.2,0,-PI/2]].forEach(([a,b,r])=>{const t=new T.Mesh(new T.CircleGeometry(1.1*U,3,PI/2),new T.MeshBasicMaterial({color:ink,toneMapped:false}));t.rotation.z=r;t.userData.ink=1;F(t,x+a,y+b,Z+.12)})}
/* power button and lamp */
{btn('power',420.8,'','',11);const s=k.screen(4*U,4*U,64,(c,w,h)=>{c.fillStyle='#1d1f21';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.arc(32,35,18,-PI/2+.6,PI*1.5-.6);c.moveTo(32,8);c.lineTo(32,32);c.stroke()});const q=k.parts.power[0].obj;put(q,s,0,0,2.12);s.traverse(m=>m.userData.part='power');
 const l=new T.Group;l.add(rg(1.3,.9,.25,dark));const d=k.screen(1.9*U,1.9*U,32,(c,w,h,st)=>{c.fillStyle='#131416';c.fillRect(0,0,w,h);c.fillStyle=st.on===false?'#ffae3b':'#4cd964';c.beginPath();c.arc(16,16,15,0,7);c.fill()});put(l,d,0,0,.15);F(l,421,357.7,Z);P('lamp',l,{zoom:2.6})}
/* USB A socket and headphone socket */
{const g=new T.Group;g.add(k.frame(14.4*U,7*U,.9*U,.7*U,.5*U,metD));put(g,bx(13,5.6,.3,blk),0,0,.1);put(g,bx(10.8,1.9,.6,M('#e6e8e8',.5)),0,.9,.3);F(g,522,367,Z);P('usb',g,{zoom:3.4});
 const s=k.screen(8*U,3.2*U,80,(c,w,h)=>{c.fillStyle='#131416';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=2.4;c.beginPath();c.moveTo(12,16);c.lineTo(66,16);c.moveTo(24,16);c.lineTo(34,6);c.lineTo(46,6);c.moveTo(32,16);c.lineTo(42,26);c.lineTo(52,26);c.stroke();c.beginPath();c.arc(11,16,5,0,7);c.fill();c.beginPath();c.arc(48,6,3,0,7);c.fill();c.fillRect(52,23,6,6);c.beginPath();c.moveTo(74,16);c.lineTo(64,11);c.lineTo(64,21);c.fill()});F(s,522.4,356.3,Z+.12);
 const j=new T.Group;j.add(rg(4.6,3.2,1.3,met));put(j,rg(3.2,1.75,.8,M('#2a2c2e',.4)),0,0,0);put(j,cy(1.75,.1,blk),0,0,.05);F(j,544.7,366,Z);P('phones',j,{zoom:3.4});
 const h=k.screen(4.4*U,4.4*U,48,(c,w)=>{c.fillStyle='#131416';c.fillRect(0,0,w,w);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;c.beginPath();c.arc(24,24,15,PI*.92,PI*2.08);c.stroke();c.fillRect(8,26,8,14);c.fillRect(32,26,8,14)});F(h,544.7,356.3,Z+.12)}

/* ---------- rear cover: 62 to 105 mm, sides slope at the back ---------- */
const X=p=>(p-613)/1.7795,Y=p=>(p-230)/1.7778,Zr=105;
const RX0=X(636),RX1=X(1617),Y0=Y(252),Y1=Y(913),CXR=X(928),CY=Y(618),XD=X(761);
/* three blocks leave room for the connector recess, which is open below and at the side */
const cover=(x0,y0,x1,y1,b0,b1)=>{const g=new T.Group,h=y1-y0,q=[[x0,0],[x0,35],[x0+b0,43],[x1-b1,43],[x1,35],[x1,0]].map(([a,b])=>[(a-W/2)*U,b*U]),e=k.plate(q,h*U,cov,.3*U);e.rotation.x=PI/2;g.add(e);g.position.set(0,(H/2-y0)*U,62*U);RE.add(g)};
cover(RX0,Y0,RX1,CY,7.5,7.5);cover(CXR,CY-.2,RX1,Y1,0,7.5);
R(bx(XD-RX0,Y1-CY,11.5,cov),(RX0+XD)/2,(CY+Y1)/2,67.75);R(bx(CXR-XD,Y1-CY,18,cov),(XD+CXR)/2,(CY+Y1)/2,71);

const ZS=73.5,ZP=80;
/* rim of the case with its screws */
R(k.frame((W-.4)*U,(H-.4)*U,.5*U,12.6*U,7*U,body),W/2,H/2,62);
const scr=(x,y,z,r=2.4)=>R(k.screw(r*U),x,y,z);
for(const p of [626,1625])for(const q of [243,450,655,860])scr(X(p),Y(q),62,3);for(const p of [876,1125,1375])scr(X(p),Y(243),62,3);
for(const [a,b] of [[708,604],[806,604],[909,604],[942,637],[942,815]])scr(X(a),Y(b),Zr,1.3);for(const [a,b,z] of [[648,637,ZS],[648,882,ZS],[708,900,ZS],[806,900,ZP],[909,900,ZP]])scr(X(a),Y(b),z,1.3);
/* vents */
{const a=new T.Group;RE.add(a);const g1=grid(X(705),Y(270),X(833),Y(398),12,12),g2=grid(X(1418),Y(270),X(1546),Y(398),12,12),g3=hex(X(1025),Y(676),X(1176),Y(850),13,17);const o=[many(g1,2.4,Zr+.1,a,14),many(g2,2.4,Zr+.1,a,14),many(g3,1.95,Zr+.1,a,12),many(hex(X(710),Y(626),X(756),Y(645),10,5),.95,ZS+.1,a,8),many(hex(X(768),Y(626),X(857),Y(645),18,5),.95,ZP+.1,a,8),many(hex(X(676),Y(849),X(755),Y(887),17,8),.95,ZS+.1,a,8)];
 for(const x of [X(769),X(1482)]){const f=bx(74,74,.4,M('#191b1c',.8));f.position.set((x-W/2)*U,(H/2-Y(334))*U,(Zr-.12)*U);a.add(f)}const f=bx(88,101,.4,M('#191b1c',.8));f.position.set((X(1100.5)-W/2)*U,(H/2-Y(763))*U,(Zr-.12)*U);a.add(f);P('vents',a,{zoom:10,at:[(X(1100)-W/2)*U,(H/2-Y(763))*U,Zr*U]})}
/* side vent on the connector side, side view: 428 to 440 by 640 to 853 */
{const f=k.face(root,'front',-(W/2-0)*U,0,0);const s=k.face(RE,'front',(RX0-W/2)*U,0,0),l=[];for(let r=0;r<50;r++)for(let i=0;i<3;i++)l.push([64+i*3+(r%2)*1.5,Y0+0]);const o=new T.InstancedMesh(new T.CircleGeometry(.95*U,8),blk,150),q=new T.Matrix4;let n=0;for(let r=0;r<50;r++)for(let i=0;i<3;i++){o.setMatrixAt(n++,q.makeTranslation((64+i*3.2+(r%2)*1.6)*U,(H/2-226-r*2.86)*U,0))}put(s,o,0,0,.12)}
/* vent in the bottom of the cover, bottom view */
{const f=k.face(root,'bottom',0,(H/2-Y1)*U,0),o=new T.InstancedMesh(new T.CircleGeometry(.95*U,8),blk,29*8),q=new T.Matrix4;let n=0;for(let r=0;r<8;r++)for(let i=0;i<29;i++)o.setMatrixAt(n++,q.makeTranslation(-(221+i*3.8+(r%2)*1.9-W/2)*U,-(79.5+r*2.9)*U,0));o.instanceMatrix.needsUpdate=true;put(f,o,0,0,.12)}
/* SDI block */
const RT=(s,x,y,z,h=2.6,o)=>R(tx(s,h,o),x,y,z+.15);
{const x0=X(652),x1=X(741),y0=Y(652),y1=Y(839);R(k.frame((x1-x0)*U,(y1-y0)*U,.12*U,.4*U,2*U,'#b9bdbd'),(x0+x1)/2,(y0+y1)/2,ZS);R(rb(x1-x0,5.4,.14,1,ink,.02),(x0+x1)/2,Y(835),ZS);R(tx('SDI',2.9,{color:'#15171a'}),(x0+x1)/2,Y(835),ZS+.3);
 'ABCD'.split('').forEach((l,i)=>{const y=Y([675,721,768,814][i]);if(i)R(bx(x1-x0,.35,.1,ink),(x0+x1)/2,Y([0,692,738,784][i]),ZS+.05);
  const s=k.screen(11*U,7.4*U,88,(c,w,h)=>{c.fillStyle='#d5d8d8';c.fillRect(0,0,w,h);c.fillStyle='#2a2c2e';for(let q=0;q<4;q++)c.fillRect(q%2*w/2+3,(q>>1)*h/2+3,w/2-5,h/2-5);const X=i%2*w/2,Y=(i>>1)*h/2;c.fillStyle='#d5d8d8';c.fillRect(X,Y,w/2,h/2);c.fillStyle='#15171a';c.font='700 27px Barlow,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(l,X+w/4,Y+h/4+2)});R(s,X(667),y,ZS+.15);
  const bnc=(id,x)=>{const g=new T.Group;g.add(rg(6.1,4.7,1,metD));put(g,cy(4.8,15.3,met),0,0,0);put(g,cy(3.8,.1,blk),0,0,15.3);put(g,rg(2.1,1.6,.4,M('#e8ebea',.5)),0,0,15.3);put(g,cy(.6,.6,gold,10),0,0,15.3);for(const a of [-1,1])put(g,bx(1.6,1.8,1.8,met),0,a*5,12);R(g,x,y,ZS);P(id,g,{zoom:4})};
  bnc('in'+l,X(692));bnc('out'+l,X(722));RT('IN',X(692),y-8.2,ZS,2.3);RT('OUT',X(722),y-8.2,ZS,2.3);if(i<3)scr(X(707),Y([698,745,791][i]),ZS,2.6)})}
/* label, HDMI, REMOTE, LAN */
R(rb(80,53,.12,1.5,M('#2b2e30',.5),.02),X(845.5),Y(699),ZP);
{const g=new T.Group;g.add(rb(16,8.4,1,1.2,metD,.2));const o=[[-7,2.3],[7,2.3],[7,-.4],[5,-2.3],[-5,-2.3],[-7,-.4]],p=(s,d,m)=>k.plate(o.map(q=>q.map(v=>v*s*U)),d*U,m,.05*U);put(g,p(1,1.2,met),0,0,.6);put(g,p(.88,.1,blk),0,0,1.82);put(g,bx(10,.7,.2,'#3a3d3e'),0,.3,1.95);for(const s of [-1,1])put(g,k.screw(2.6*U),s*11.6,0,0);R(g,X(806),Y(814),ZP);P('hdmi',g,{zoom:4});RT('HDMI IN',X(806),Y(785),ZP,2.8);R(rg(2.1,1.2,.3,metD),X(806),Y(797),ZP)}
const rj=(id,l,x,y)=>{const g=new T.Group;g.add(k.frame(16*U,14.4*U,.7*U,1.3*U,.8*U,metD));put(g,bx(13.6,12,.2,blk),0,0,0);const n=k.plate([[-6,-4.6],[6,-4.6],[6,1.6],[3.6,1.6],[3.6,3.4],[1.9,3.4],[1.9,5],[-1.9,5],[-1.9,3.4],[-3.6,3.4],[-3.6,1.6],[-6,1.6]].map(p=>p.map(v=>v*U)),.1*U,M('#25282a',.5),0);put(g,n,0,0,.25);for(let i=0;i<8;i++)put(g,bx(.5,2.6,.15,gold),-3.6+i*1.03,-3,.42);R(g,x,y,ZP);P(id,g,{zoom:4});RT(l,x,y-11.4,ZP,2.7)};
rj('remote','REMOTE',X(806),Y(875));rj('lan','LAN',X(860),Y(872));
/* rating label, AC inlet, clamp hole, DC input */
R(rb(220,26,.12,1.5,M('#2b2e30',.5),.02),X(1133),Y(880),Zr);
{const g=new T.Group,o=(a,b)=>[[-a,-b],[a,-b],[a,b*.45],[a*.72,b],[-a*.72,b],[-a,b*.45]].map(p=>p.map(v=>v*U));g.add(k.plate([[-26,0],[-21,-9],[-13,-12.4],[13,-12.4],[21,-9],[26,0],[21,9],[13,12.4],[-13,12.4],[-21,9]].map(p=>p.map(v=>v*U)),1.4*U,dark,.2*U));put(g,k.plate(o(14.6,10),2.4*U,dark,.3*U),0,0,1.2);put(g,k.plate(o(12.4,8.2),.1*U,blk,0),0,0,3.62);for(const [x,y] of [[-6.5,-1.6],[0,2.4],[6.5,-1.6]])put(g,bx(1.8,4.4,.9,met),x,y,3.9);for(const s of [-1,1])put(g,k.screw(2.3*U),s*20.4,0,1.4);R(g,X(1384),Y(883),Zr);P('acin',g,{zoom:4.5});
 const h=new T.Group;h.add(rg(2.9,2,.4,metD));put(h,cy(2,.1,blk),0,0,.05);R(h,X(1384),Y(847.5),Zr);P('clamp',h,{zoom:3.4});RT('AC',X(1384),Y(834),Zr,2.8);scr(X(1440),Y(883),Zr,3);
 const d=new T.Group;d.add(rb(26,24.5,1.6,1.6,dark,.2));put(d,rg(9.4,8,3.4,metD),0,0,1.4);put(d,cy(8,.1,blk),0,0,1.7);for(let i=0;i<3;i++){const a=PI+(i-1)*2*PI/3;put(d,cy(1,3.4,met,12),Math.cos(a)*4.2,Math.sin(a)*4.2,1.7)}for(const s of [-1,1])put(d,k.screw(1.9*U),s*9.6,-s*8.8,1.6);R(d,X(1473),Y(882),Zr);P('dcin',d,{zoom:4.5});RT('DC24V',X(1473),Y(851),Zr,2.8)}
/* VESA holes */
{const g=new T.Group;for(const a of [1036,1215])for(const b of [441,620]){const h=new T.Group;h.add(rg(3,2,.35,met));put(h,cy(2,.1,blk),0,0,.05);put(g,h,X(a)-W/2,H/2-Y(b),Zr)}RE.add(g);P('vesa',g,{zoom:9,at:[0,(H/2-Y(530))*U,Zr*U]})}
/* side holes, two M4 holes and three screws on each side */
for(const [sd,s] of [['front',-1],['rear',1]]){const f=k.face(root,sd,s*W/2*U,0,0),g=new T.Group;for(const y of [89.5,251]){const h=new T.Group;h.add(rg(3,2,.3,met));put(h,cy(2,.1,blk),0,0,.05);put(g,h,s*44,H/2-y,0)}f.add(g);P('side',g,{zoom:10,at:[s*44*U,.6,0]});for(const y of [34,195.7,356.7])put(f,k.screw(2.4*U),s*44.7,H/2-y,0)}

/* ---------- handle: 147 mm wide, 23 mm deep, top 30 mm above the unit ---------- */
{const g=new T.Group,o=[[-73.5,0],[-54,38],[-50,42.4],[-45,44],[45,44],[50,42.4],[54,38],[73.5,0],[56,0],[49.6,33],[47,36.4],[43,38],[-43,38],[-47,36.4],[-49.6,33],[-56,0]];const e=k.plate(o.map(p=>p.map(v=>v*U)),23*U,M('#17181a',.5),1.4*U);put(g,e,0,H/2-Y0-1.3,80.5);RE.add(g);P('handle',g,{zoom:9,n:[0,.5,1]});k.extra('handle',g)}
/* ---------- stands: 180 mm long, 355 mm apart, 21 mm high ---------- */
{const s=[];for(const q of [-1,1]){const g=new T.Group,Lp=[[40,-9],[38.6,-11.6],[-13,-3.4],[-13,0],[-103,0],[-104,-1.6],[-140,-1.6],[-141,-18.4],[40,-18.4]],e=k.plate(Lp.map(([a,b])=>[a*U,b*U]),45*U,M('#141517',.85),1.6*U);e.rotation.y=-PI/2;e.position.x=22.5*U;g.add(e);const b=rb(41,176,2.4,5,M('#0d0e0f',.8),.3);b.rotation.x=PI/2;put(g,b,0,-18.4,-50);
  const top=k.group(g,0,-9.6*U,25*U);top.rotation.x=-PI/2+.16;top.add(rg(5*1,2.5,.3,dark));put(top,cy(2.5,.1,blk),0,0,.1);g.position.set(q*177.5*U,-H/2*U,0);root.add(g);s.push(g)}
 for(const g of s){P('stand',g,{zoom:9,n:[0,-.1,1]});k.extra('stand',g)}
 /* the holes against tipping, under the stands */
 s.forEach(g=>{const h=new T.Group;for(const z of [25,-125]){const a=new T.Group;a.add(rg(4.6,2.5,.4,metD));put(a,cy(2.5,.1,blk),0,0,.05);a.rotation.x=PI/2;put(h,a,0,-20.9,z)}g.add(h);P('tip',h,{zoom:9,n:[0,-1,.3]})})}
root.traverse(o=>{if(o.isMesh&&!o.userData.ink)o.castShadow=o.receiveShadow=true});
};
