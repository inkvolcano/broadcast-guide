/* MRMC PTA-2 and PTA-2B remote heads. Sizes in mm, scaled by 1/34. x = rear, y = up, z = left-hand side; y 0 = underside of the mounting ring, x and z 0 = pan axis.
   From the size drawings in the manual: PDF p. 31 (PTA-2 motor units, seen from the front and the side) and p. 32, 33 (PTA-2B from above, the rear and the right). Connectors: the photos on p. 21 to 23.
   The PTA-2 cradle and electronics box are not in the size drawing: the parts are those of the PTA-2B, placed as in the photos on p. 7 and 8. */
window.PTA_BUILD=(k,id)=>{
 const T=k.T,PI=Math.PI,b2=id=='b',mt=(c,r=.6,x)=>k.mat(c,{roughness:r,metalness:.18,...x}),A=mt('#17191b'),B=mt('#202326',.55),R=mt('#0a0b0c',.7),S=mt('#8a9092',.4),SI=mt('#c3c9cb',.3),W=mt('#e2e6e6'),RED='#b3141d';
 const root=k.group(null,0,-7.2,0);root.scale.setScalar(1/34);
 const pan=k.group(root,0,0,0),AX=b2?427.5:307.5,tilt=k.group(pan,0,AX,0),C=k.group(tilt,0,-AX,0),U=root.userData;
 const ccw=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y)))>0?q:q.slice().reverse();
 /* profile in x and y, d thick towards +z from z */
 const XY=(p,q,z,d,m,b=1)=>{const o=k.plate(ccw(q),d-2*0,m,b);p.add(o);o.position.z=z;return o};
 /* profile in z and y, d thick from x towards the front */
 const ZY=(p,q,x,d,m,b=1)=>{const g=k.group(p,x,0,0);g.rotation.y=-PI/2;g.add(k.plate(ccw(q),d,m,b));return g};
 const bx=(p,x0,x1,y0,y1,z0,z1,m)=>{const o=k.box(x1-x0,y1-y0,z1-z0,m);p.add(o);o.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return o};
 const rr=(x0,x1,y0,y1,r)=>{const c=(x,y,a)=>Array.from({length:7},(_,i)=>{const t=a+i/6*PI/2;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});return [...c(x1-r,y1-r,0),...c(x0+r,y1-r,PI/2),...c(x0+r,y0+r,PI),...c(x1-r,y0+r,PI*1.5)]};
 const holed=(q,hs,d,m,b=.8)=>{const s=new T.Shape(ccw(q).map(([x,y])=>new T.Vector2(x,y)));for(const h of hs)s.holes.push(new T.Path(ccw(h).slice().reverse().map(([x,y])=>new T.Vector2(x,y))));return k.ext(s,d,m,b)};
 const bolt=(f,x,y,r=4)=>{k.put(f,k.cyl(r,1.6,S),x,y,0);k.put(f,k.cyl(r*.5,.3,R,{seg:6}),x,y,1.6)};
 /* motor box: body with a rounded cap front and rear, both with the name */
 const motor=(p,z0,z1,y0,y1,xb,xc,ct,vert)=>{const g=k.group(p,0,0,0);bx(g,-xb,xb,y0+3,y1-1,z0+2,z1-2,B);for(const s of [1,-1]){const f=k.face(g,s>0?'rear':'front',s*(xc-ct),(y0+y1)/2,(z0+z1)/2);const w=z1-z0,h=y1-y0;f.add(k.rbox(w,h,ct,7,A,1.6));k.put(f,k.rbox(w-16,h-(vert?32:28),1,5,R,.4),0,0,ct-.3);for(const a of [-1,1])for(const b of [-1,1])bolt(vert?f:f,a*(vert?w*.24:w/2-6),b*(vert?h/2-10:h*.24),3.4);for(const o of f.children.slice(2))o.position.z+=ct;
   const t=k.text(b2?'PTA-2B':'PTA-2',{h:13,w:600});k.put(f,t,0,vert?0:-h*.2,ct+.9);if(vert)t.rotation.z=s>0?PI/2*-1:PI/2}return g};
 /* ---- mounting ring: stays still ---- */
 {const g=k.group(root,0,0,0),t=k.face(g,'top',0,0,0);t.add(k.cyl(60,18.4,B));k.put(t,k.cyl(64,4.6,A),0,0,18.6);k.put(t,k.cyl(32,7,S),0,0,23);for(let i=0;i<8;i++){const v=k.group(g,0,8,0);v.rotation.y=i*PI/4+.3;const f=k.group(v,60,0,0);f.rotation.y=PI/2;f.add(k.cyl(2.6,.4,R))}const v=k.group(g,0,9.4,0);v.rotation.y=PI*.86;const n=k.box(3,18.4,9,R);v.add(n);n.position.x=59.2;k.part('ring',g,{n:[1,0,0],at:[60,10,0],zoom:9})}
 /* ---- pan motor ---- */
 {const g=motor(pan,-63,65,30,135,60,78,18,0);const t=k.face(g,'top',0,134.2,1);for(const a of [-1,1])for(const b of [-1,1])bolt(t,a*48,b*52,3.2);k.part('pan',g,{n:[.8,0,-.4],at:[78,82,-40],zoom:10})}
 const conn=(f,kind,x,y,rot)=>{const g=k.group(f,x,y,0);g.rotation.z=rot;g.add(k.rbox(26,31,1.6,1.6,mt('#111315',.7),.4));for(const s of [1,-1])k.put(g,k.cyl(2,.4,R),s*9.4,s*12.4,1.6);const c=k.group(g,0,-1,1.6);c.scale.setScalar(23);
  if(kind=='blank'){k.put(g,k.cyl(9.6,1.2,R),0,0,1.6);k.put(g,k.box(12,1.4,.3,mt('#2c3032')),0,0,2.8).rotation.z=.8}else if(kind=='bnc'){k.put(g,k.cyl(10.4,.8,R),0,-1,1.6);c.scale.setScalar(20);c.add(k.bnc())}else if(kind=='rj'){k.put(g,k.cyl(10.4,1.6,R),0,-1,1.6);c.scale.setScalar(20);k.put(c,k.rj45(),0,0,.08);k.put(g,k.rbox(8,4,2,1.6,SI,.4),0,12.4,1.6)}else{c.add(k.xlr(+kind.slice(1),{male:kind[0]=='m',m:'#23272a'}));if(kind[0]=='f')k.put(g,k.rbox(8,4,2,1.6,SI,.4),0,12,1.6)}return g};
 /* ---- electronics box: x -95 to 95, 258 high; z is counted from the plate that carries it ---- */
 const ebox=(p,y0,z0)=>{const g=k.group(p,0,y0,z0);bx(g,-95,95,0,258,0,5,A);bx(g,-90,82,4,254,5,50,A);
  const D=[[5,0],[40,0],...Array.from({length:12},(_,i)=>{const a=-PI/2+i/11*PI/2;return [40+50*Math.cos(a),50+50*Math.sin(a)]}),...Array.from({length:12},(_,i)=>{const a=i/11*PI/2;return [40+50*Math.cos(a),208+50*Math.sin(a)]}),[40,258],[5,258]];
  ZY(g,D,82,106,A,1.4);const lid=k.group(g,0,0,0);ZY(lid,D.map(([z,y])=>[z,y]),90,7,B,1);k.part('ebox',g,{n:[0,0,1],at:[28,129,90],zoom:14});
  /* camera connector plate, at the rear. Its text runs from top to bottom */
  const f=k.face(g,'rear',90.4,0,0),q=(z,y,t,h=5,dx=0,dy=0)=>{const s=k.text(t,{h});s.rotation.z=-PI/2;k.put(f,s,-z-dx,y+dy,.3)};
  for(const [z,y] of [[8,9],[8,72],[8,125],[8,150],[8,196],[8,248],[74,20],[74,236],[86,63],[86,113],[86,200],[45,6],[45,250]])bolt(f,-z,y,2.4);
  {const a=k.group(f,-44,230,0);a.add(k.cyl(7,2,SI,{seg:6}));k.put(a,k.ring(5.4,3.6,5,SI),0,0,2);k.put(a,k.cyl(3.5,2.4,R),0,0,2);k.put(a,k.cyl(.8,5.4,SI),0,0,2);k.part('c24',a,{at:[0,0,7],zoom:6});q(44,204,'SWITCHABLE\n24VDC 1A',4,-15,24)}
  {const a=k.group(f,-46,204,0);a.scale.setScalar(23);a.add(k.bnc());k.part('cvideo',a,{at:[0,0,.4],zoom:6});q(60,204,'VIDEO IN',4.4)}
  {const a=k.group(f,-20.5,164,0);a.scale.setScalar(23);a.add(k.round(.4,10));k.part('cserial',a,{at:[0,0,.1],zoom:6});q(20,140,'SERIAL\nLENS',3.6,0,45)}
  {const a=k.group(f,0,0,0);U.led=[];for(const [y,t] of [[164,'DATA'],[134,'POWER']]){const l=k.mat('#1d5f66',{emissive:'#1f5cff',emissiveIntensity:0,roughness:.3});k.put(a,k.cyl(4,1,R),-44,y,0);k.put(a,k.cyl(2.4,1.8,l),-44,y,0);U.led.push(l);q(56,y,'PTA-1\n'+t,3.2)}k.part('leds',a,{at:[-44,134,2],zoom:6})}
  for(const [i,y,t] of [['czoom',110,'ZOOM'],['cfocus',91,'FOCUS']]){const a=k.group(f,-20.5,y,0);a.scale.setScalar(23);a.add(k.round(.28,7));k.part(i,a,{at:[0,0,.1],zoom:6});q(10.5,y,t,3)}
  {const a=conn(f,'f4',-53,73,-PI/2);k.part('cpower',a,{at:[0,0,4],zoom:6});q(40,105,'CAMERA\nPOWER\n12VDC 10A',3.4,14,0)}
  {const a=k.group(f,-54,45,0);a.rotation.z=-PI/2;a.add(k.rbox(19,37,2,1,mt('#d9d2bf',.6),.3));k.put(a,k.cyl(2,.6,R),0,15,2);k.put(a,k.cyl(2,.6,R),0,-15,2);const j=k.group(a,0,0,2);j.scale.setScalar(23);j.add(k.rj45());k.part('ceth',a,{at:[0,0,3],zoom:6});q(29,45,'CAMERA\nETHERNET',3.8)}
  /* connector panel, at the front: text runs from the bottom up */
  const h=k.face(g,'front',-90.4,0,0),L=[['plug','f5','PTA-2'],['pin24','m3','24V IN'],['pout12','f4','12V OUT'],[0,'blank'],['pgen','bnc','Genlock'],['psdi','bnc','Camera SDI'],['pnet','rj','Network'],[0,'blank']];
  L.forEach(([i,c,t],n)=>{const y=27+n*29.4,a=conn(h,c,24,y,PI/2);if(i)k.part(i,a,{at:[0,0,4],zoom:6});if(t){const s=k.text(t,{h:3.8});s.rotation.z=PI/2;k.put(h,s,45,y,.3)}});
  return g};
 if(!b2){
  /* ---- PTA-2: L-shaped arm ---- */
  const g=k.group(pan,0,0,0),win=rr(192,238,42,72,8);
  for(const s of [1,-1]){const f=k.group(g,s>0?66:-57,0,0);f.rotation.y=-PI/2;const q=[[60,31],[212,31],[230,35],[243,47],[247,62],[247,200],[145,200],[145,134],[60,134]];f.add(holed(q,[win],9,A));
   const h=k.face(g,s>0?'rear':'front',s*66.2,0,0);for(const z of [156,196,236]){for(const y of [162.6,142.6,122.6,102.5])k.put(h,k.cyl(4.6,.5,R),-s*z,y,0);k.put(h,k.cyl(7.6,5,S),-s*z,182.5,0);k.put(h,k.cyl(3.2,.4,R,{seg:6}),-s*z,182.5,5)}}
  bx(g,-57,57,125,134,62,146,A);bx(g,-57,57,31,38,62,186,A);bx(g,-57,57,74,82,146,246,B);bx(g,-57,57,82,200,240,246,B);bx(g,-57,57,82,200,146,152,B);k.part('arm',g,{n:[1,0,0],at:[66,110,110],zoom:13});
  /* arm panel, facing down */
  const f=k.face(pan,'bottom',0,73.8,205);for(const [i,c,x,t] of [['ain','m5',-25,'5 WAY INPUT\n24V & CAN'],['aout','f3',25,'24V OUT']]){const a=k.group(f,x,0,0);const n=conn(a,c,0,0,0);k.part(i,a,{at:[0,0,4],n:[0,0,1],zoom:7});k.put(f,k.text(t,{h:4.4}),x,-22,.3)}
  /* tilt motor, tilt lock and tilt plate */
  const mo=motor(pan,144,249,201,362,54,73,18,1);k.part('tilt',mo,{n:[1,0,0],at:[73,250,220],zoom:10});
  const p=k.group(tilt,0,0,129),flat=[];for(let i=0;i<72;i++){const a=i/72*PI*2;flat.push([Math.max(-30,Math.min(30,Math.cos(a)*40)),Math.sin(a)*40])}k.put(p,k.plate(ccw(flat),14,S,1),0,0,0);const ff=k.group(p,0,0,0);for(let i=0;i<12;i++)k.put(p,k.cyl(2,.4,R),Math.cos(i*PI/6)*20,Math.sin(i*PI/6)*20,-.4);k.part('hub',p,{n:[0,1,0],at:[0,38,8],zoom:9});
  const e=ebox(pan,112,254);const br=k.group(pan,0,0,0);bx(br,-20,20,362,378,214,254,A);k.part('bracket',br,{n:[0,1,0],at:[0,378,232],zoom:9})}
 else{
  /* ---- PTA-2B: U-shaped arm ---- */
  const g=k.group(pan,0,0,0);
  for(const s of [1,-1]){const f=k.group(g,s>0?66:-57,0,0);f.rotation.y=-PI/2;const D=[[210,186],[199,167],[210,148],[221,167]].map(([z,y])=>[z,y+0]);f.add(holed([[60,29],[234,29],[234,309],[285,309],[285,487],[179,487],[179,141],[173,135],[60,135]],[D],9,A));
   f.add(holed([[-60,32],[-228,32],[-240,37],[-245,50],[-245,132],[-60,132]],[[[-174,42],[-212,42],[-224,48],[-229,58],[-229,77],[-174,77]]],9,A));
   const h=k.face(g,s>0?'rear':'front',s*66.2,0,0);for(const [z,y] of [[185,347],[185,267],[185,122],[185,43],[-72,122],[-72,43],[-236.5,122],[-236.5,83]])bolt(h,-s*z,y,5.4);
   const c=k.cable([[s*66,82,175],[s*100,82,175],[s*110,82,164],[s*110,82,76],[s*100,82,65],[s*66,82,65]],8,A);g.add(c);if(s>0)k.part('handle',c,{n:[1,0,0],at:[118,82,120],zoom:9})}
  bx(g,-57,57,127,135,60,179,A);bx(g,-57,57,29,37,60,234,A);bx(g,-57,57,135,366,179,187,A);bx(g,-57,57,37,309,226,234,A);bx(g,-57,57,32,40,-228,-60,A);bx(g,-57,57,124,132,-229,-60,A);k.part('arm',g,{n:[1,0,0],at:[66,82,205],zoom:14});
  const mo=motor(pan,179,285,366,487.5,58,78,12,0);k.part('tilt',mo,{n:[1,0,0],at:[78,400,262],zoom:10});
  /* right-hand support arm */
  const s=k.group(pan,0,0,0);XY(s,[[-66,132],[66,132],[66,133],[40,140],[40,253],[-40,253],[-40,140],[-66,133]],-245,16,A);{const f=k.face(s,'right',0,0,-245.2);for(const y of [240.6,200.4,160.7,122])for(const x of [30,-30])bolt(f,x,y,5.4)}
  {const f=k.group(s,0,0,-229);const top=[];for(let i=0;i<=24;i++){const a=i/24*PI;top.push([Math.cos(a)*40,427.5+Math.sin(a)*39.6])}f.add(holed([...top,[-40,188],[40,188]],[[...Array.from({length:13},(_,i)=>{const a=i/12*PI;return [Math.cos(a)*17.6,368+Math.sin(a)*17.6]}),[-17.6,254],[17.6,254]]],17,A))}
  {const c=k.group(s,0,427.5,-229);c.rotation.y=PI;c.add(k.cyl(39.8,18.5,B));const f=k.group(c,0,0,18.5);f.add(k.ring(24,21,.5,R));for(const [x,y] of [[0,34],[34,0],[0,-34],[-34,0],[0,11],[9,-5],[-9,-5]])bolt(f,x,y,4)}k.part('sidearm',s,{n:[0,0,-1],at:[0,180,-245],zoom:13});
  const p=k.group(tilt,0,0,0);k.put(p,k.cyl(39.8,24,B),0,0,155);k.put(p,k.cyl(39.8,13,S),0,0,-208);k.put(p,k.cyl(14,6,SI),0,0,-214);k.part('hub',p,{n:[0,1,0],at:[0,38,166],zoom:9});
  ebox(pan,46,235)}
 /* ---- tilt lock on top of the tilt motor: slides towards the cradle ---- */
 {const zc=b2?232:196,yt=b2?487:361.6,g=k.group(pan,0,yt,0),i=k.group(g,0,0,0);bx(i,-14,14,0,5,b2?181:142,b2?258:214,A);bx(i,-15,15,0,13,b2?245:205,b2?258:218,A);const kn=k.group(i,0,5,b2?198:163);const t=k.face(kn,'top',0,0,0);t.add(k.cyl(7,9,S,{top:9}));k.put(t,k.star?k.cyl(12,10,R):k.cyl(12,10,R),0,0,9);for(let n=0;n<20;n++){const o=k.box(1.6,1.6,9,A);k.put(t,o,Math.cos(n*PI/10)*12,Math.sin(n*PI/10)*12,14)}k.put(t,k.cyl(11,1.2,mt(RED,.5)),0,0,19);k.part('lock',i,{n:[0,1,0],at:[0,24,b2?198:163],zoom:8});U.lk=i;U.kn=t}
 /* ---- cradle: camera plate on its side plate ---- */
 {const cy=b2?228.5:215,z0=b2?138.5:113,d=cy-228.5,arc=[];
  const P=[[-59,188],[-59,488],[82,488],[88,485],[90.3,479],[90.3,467],[88,460],[82,458],[70,458],[62,454],[60.5,446],[60.5,352],[63,335],[70,318],[80,300],[93.5,284],[110,272],[130,264],[145,259],[159,257.8],[172,253],[180,240],[180.6,228],[180.6,199]].map(([x,y])=>[x,y+d]);
  const hs=[];for(const x of [-28,8])for(let i=0;i<10;i++)hs.push(Array.from({length:14},(_,n)=>[x+Math.cos(n/7*PI)*4.4,465-i*20.4+d+Math.sin(n/7*PI)*4.4]));const g=k.group(C,0,0,z0),o=holed(P,hs,16,B);g.add(o);
  if(b2)for(const x of [44,-43]){const t=k.face(g,'top',x,488,30);t.add(k.cyl(5,6,S));k.put(t,k.cyl(8,10,R),0,0,6)}k.part('side',g,{n:[0,0,-1],at:[20,300+d,0],zoom:14});
  const slot=(x,z,l,w)=>{const q=[];for(let i=0;i<=8;i++){const a=-PI/2+i/8*PI;q.push([x+l/2-w/2+Math.cos(a)*w/2,z+Math.sin(a)*w/2])}for(let i=0;i<=8;i++){const a=PI/2+i/8*PI;q.push([x-l/2+w/2+Math.cos(a)*w/2,z+Math.sin(a)*w/2])}return q};
  const flat=(p,q,h,y,t,m)=>{const f=k.group(p,0,y-t,0);f.rotation.x=PI/2;const o=holed(q,h,t,m);f.add(o);f.position.y=y;return f};
  const c=k.group(C,0,0,0);
  if(b2){const w=[];for(const x of [44,133,222])for(const z of [0,-20,-40])w.push(slot(x,z,70,9));flat(c,rr(-30,259,-120,79,8),w,228.5,15.6,B);
   flat(c,rr(-65,184,46,142,8),[59,114,168].map(x=>slot(x-16,98,50,20)),215,16,B);const r=flat(c,rr(-65,184,-181.6,-86,8),[-29,26,80].map(x=>slot(x,-137,50,20)),215,16,B);
   const q=k.group(C,0,0,-194.5);q.add(holed([[-59,198],[-59,232],[-50,238],[-40,253],[-40,482],[-34,488],[34,488],[40,482],[40,253],[50,238],[71,232],[180,215],[180,198]],[],16,B));for(const s of [q]){const f=k.group(s,0,0,16);for(const [x,y] of [[20,468],[-20,468],[30,280],[-30,280]])bolt(f,x,y,4)}k.part('side2',q,{n:[0,0,1],at:[0,340,16],zoom:14})}
  else{const w=[];for(const x of [-10,79,168])for(const z of [-30,-46,-62])w.push(slot(x,z+14,70,8));for(const x of [10,70,130])w.push(slot(x,58,44,18));flat(c,rr(-40,205,-85,113,8),w,215,15.6,B)}
  k.part('plate',c,{n:[0,1,0],at:[b2?70:190,cy,b2?-60:-40],zoom:13});
  /* tapped holes along the edge of the side plate */
  const f=k.face(g,'left',0,0,16.2);U.f=f}
 /* cable from the connector panel to the arm panel */
 if(!b2){const g=k.group(pan,0,0,0);g.add(k.cable([[-92,139,278],[-128,132,276],[-140,90,262],[-120,20,244],[-88,-28,232],[-55,-20,216],[-32,14,207],[-25,46,205],[-25,72,205]],5,mt('#6d7274',.7)));const a=k.face(g,'front',-92,139,278);a.add(k.cyl(9.4,22,R,{top:7}));const c=k.face(g,'bottom',-25,72,205);c.add(k.cyl(9.4,24,R,{top:6.4}));k.part('cable',g,{n:[-1,0,.3],at:[-134,60,256],zoom:12})}
 k.screens.push(s=>{const x=(s&&s.x)||{};pan.rotation.y=-(x.pan||0)*PI/180;tilt.rotation.z=-(x.tilt||0)*PI/180;U.lk.position.z=x.lock?0:(b2?16:14);U.kn.rotation.z=x.lock?1.6:0;for(const l of U.led)l.emissiveIntensity=x.pw?1.8:0});k.screens.at(-1)({});
};
