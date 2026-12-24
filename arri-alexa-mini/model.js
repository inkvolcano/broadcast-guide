/* ALEXA Mini, MVF-1 and CCP-1. All sizes in millimetres; the root group scales them (1 unit = 18 mm for the camera).
   Camera: measured from ARRI's dimension drawings of August 2015 (quick guide p. 41 and 42) at 1200 dpi: 9.261 and 12.17 pixels per mm in the comments below. Rear, connectors and LBUS from the square drawings on p. 16 and 17 of the manual.
   Axes: x to the rear with 0 = image plane, y up with 0 = optical centre, z to the camera's left (the side with the buttons). */
const MINI=(()=>{
const BK='#1d1f21',BK2='#141618',PAN='#26292b',WH='#eceeed',BLU='#0a4fae',GOLD='#d9b45a';
function tools(k,s){const T=k.T,root=k.group(null,0,0,0);root.scale.setScalar(s);
 const metal=k.mat('#b9bfc1',{metalness:.8,roughness:.32}),dark=k.mat('#3a3f42',{metalness:.6,roughness:.4}),gold=k.mat('#9a9fa1',{metalness:.5,roughness:.45}),brass=k.mat(GOLD,{metalness:.8,roughness:.3})/* sockets inside: plain gray where no color photo shows them */;
 const at=(p,o,x=0,y=0,z=0)=>k.put(p,o,x,y,z),grp=(p,x=0,y=0,z=0)=>k.group(p,x,y,z);
 /* smooth body from cross-sections along x: rings[i]=[[x,y,z],...], all of the same length. Normals are averaged only where faces bend less than 35 degrees. */
 const skin=(R,m)=>{const v=[],n=R[0].length,tri=(a,b,c)=>v.push(a,b,c);for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=R[r][i],b=R[r][j],c=R[r+1][i],d=R[r+1][j];tri(a,c,b);tri(b,c,d)}
  for(const [r,f] of [[R[0],1],[R.at(-1),0]]){const q=r.map(p=>new T.Vector2(p[2],p[1])),t=T.ShapeUtils.triangulateShape(q,[]);for(const [a,b,c] of t)f?tri(r[a],r[b],r[c]):tri(r[a],r[c],r[b])}
  const V=v.map(p=>new T.Vector3(...p)),FN=[],key=p=>p.map(q=>q.toFixed(2)).join(),M=new Map;for(let i=0;i<v.length;i+=3){const f=V[i+1].clone().sub(V[i]).cross(V[i+2].clone().sub(V[i]));FN.push(f);for(let j=0;j<3;j++){const K=key(v[i+j]);(M.get(K)||M.set(K,[]).get(K)).push(f)}}
  const N=[];v.forEach((p,i)=>{const f=FN[i/3|0],L=f.length()||1,o=new T.Vector3;for(const g of M.get(key(p)))if(g.lengthSq()>1e-9&&g.dot(f)/(g.length()*L)>.82)o.add(g);o.normalize();N.push(o.x,o.y,o.z)});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 const shape=(pts,holes=[])=>{const q=k.shape(pts);for(const h of holes){const c=new T.Path;h.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();q.holes.push(c)}return q};
 const rr=(w,h,r,cx=0,cy=0,n=6)=>{const o=[];for(const [sx,sy,a] of [[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]])for(let i=0;i<=n;i++){const t=(a+i*90/n)*Math.PI/180;o.push([cx+sx*(w/2-r)+Math.cos(t)*r,cy+sy*(h/2-r)+Math.sin(t)*r])}return o};
 const plate=(pts,d,m,holes,b=.25)=>k.ext(shape(pts,holes),d,m,b),line=(pts,w,m='#0a0b0c')=>{const g=grp(null);k.scene.remove(g);pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.01)return;const b=k.box(L+w,w,.12,m);b.castShadow=false;b.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,.04);b.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);g.add(b)});return g};
 const torx=(r=1.9)=>{const g=new T.Group;g.add(k.cyl(r,.7,metal));at(g,k.cyl(r*.5,.75,'#0c0d0e',{seg:6}));return g};
 /* round multi-pin sockets: r = outer radius, pins = [[x,y],...] as fractions, seen by the user */
 const lemo=(r,pins,o={})=>{const g=new T.Group;g.add(k.cyl(r,o.f||1.2,dark));g.add(k.tube(r*.86,r*.82,r*.62,o.h||3.4,metal));at(g,k.cyl(r*.62,o.in||1.6,o.ins||'#4c4f51'));if(o.key!==0)at(g,k.box(r*.2,r*.12,o.h||3.4,metal),Math.cos(o.key??2.3)*r*.58,Math.sin(o.key??2.3)*r*.58,(o.h||3.4)/2).rotation.z=o.key??2.3;for(const [x,y] of pins)at(g,k.cyl(r*(o.pr||.065),.5,o.pin||gold,{seg:12}),x*r*.5,y*r*.5,o.in||1.6);return g};
 const sma=(h=9.4)=>{const g=new T.Group;g.add(k.cyl(4.5,1.6,metal,{seg:6}));at(g,k.tube(2.9,2.9,1.9,h-1.6,k.mat('#c9a95a',{metalness:.8,roughness:.35})),0,0,1.6);at(g,k.cyl(1.9,h-3,'#17191b'),0,0,1);at(g,k.cyl(.5,.4,gold),0,0,h-2);return g};
 const bnc=(L=12.5)=>{const g=new T.Group;g.add(k.cyl(7,1.3,dark));g.add(k.tube(5,5,3.9,L,metal));at(g,k.cyl(3.9,L-3.5,'#7c8082'));at(g,k.cyl(.9,L-1.5,gold));for(const y of [-1,1])at(g,k.box(1.6,1.6,1.6,metal),y*5.4,0,L-2.9);return g};
 const btn=(w,h,s,o={})=>{const g=new T.Group;at(g,plate(rr(w+1.6,h+1.6,(h+1.6)/2.6),.35,'#0b0c0d',[],.05));at(g,plate(rr(w,h,h/2.6),1,'#2d3133',[],.3),0,0,.2);if(o.led!=null)at(g,k.cyl(.75,.2,'#dfe5e6'),o.led,0,1.15);at(g,k.text(s,{h:o.h||4,color:WH}),o.tx||0,0,1.3);return g};
 const wifi=(h=4,c=WH)=>{const g=new T.Group,m=()=>new T.MeshBasicMaterial({color:c});at(g,new T.Mesh(new T.CircleGeometry(h*.12,16),m()));for(const r of [.38,.66,.94])at(g,new T.Mesh(new T.RingGeometry(h*(r-.08),h*(r+.05),24,1,Math.PI*.25,Math.PI*.5),m()));g.traverse(q=>q.userData.ink=1);return g};
 return {T,root,metal,dark,gold,brass,at,grp,skin,shape,rr,plate,line,torx,lemo,sma,bnc,btn,wifi}}
const ringPins=(n,a0=2.2,r=1,dir=1)=>Array.from({length:n},(_,i)=>{const a=a0+dir*i/n*Math.PI*2;return [Math.cos(a)*r,Math.sin(a)*r]});

/* HOME screen, drawn after the picture on p. 39 on an 800 x 480 grid */
const HV={fps:'24.000',tc:'00:05:25:00',prate:'24p',shutter:'172.8',ei:'800',nd:'-',wb:'5600/+0.0',codec:'ProRes 4444',res:'HD (1920x1080)',look:'ARRI 709',rproc:'Log C'};
const home=(g,w,h,s)=>{const V=s?.V||HV,u=w/800,F='"Barlow Semi Condensed",Barlow,Arial',tx=(t,x,y,z,c,al='left',b=600)=>{g.font=`${b} ${z*u}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x*u,y*u)},r=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x*u,y*u,a*u,b*u)};
 r(0,0,800,480,'#fff');r(0,0,98,480,'#000');r(0,0,89,60,'#4a4a4a');r(0,420,89,60,'#4a4a4a');r(0,142,30,198,'#4a4a4a');[...'MENU'].forEach((c,i)=>tx(c,15,195+i*31,24,'#fff','center'));
 for(const [t,y] of [['!',31],['i',450]]){g.strokeStyle='#fff';g.lineWidth=3*u;g.beginPath();g.arc(45*u,y*u,18*u,0,7);g.stroke();tx(t,45,y+1,28,'#fff','center')}
 r(105,122,695,238,'#000');[['FPS',110,0],['TC',349,0],['SHUTTER',589,0],['EI',110,451],['LOOK',349,451],['WB',589,451]].forEach(([t,x,y])=>{r(x,y,199,30,'#000');tx(t,x+100,y+16,25,'#fff','center')});
 tx(V.fps,210,74,46,'#111','center');tx(V.tc,381,62,27,'#111');tx('@'+V.prate,381,92,27,'#111');tx(V.shutter,689,74,46,'#111','center');
 g.strokeStyle='#fff';g.lineWidth=2.5*u;g.strokeRect(117*u,130*u,59*u,36*u);g.strokeRect(131*u,142*u,22*u,16*u);g.beginPath();g.arc(153*u,146*u,7*u,-1.2,.3);g.arc(153*u,146*u,12*u,-1.2,.3);g.stroke();
 [150,182].forEach((y,i)=>{tx(i+1,390,y+4,17,'#999','center');r(401,y,151,9,'#4a4a4a');r(526,y,4,9,'#ffd400')});
 tx(V.codec,593,148,25,'#fff');tx(V.res,593,178,25,'#fff');if(/^HD \(/.test(V.res))tx('16:9',593,208,25,'#fff');const c=s?.rec?'#ff2a2a':'#00f020';g.fillStyle=c;g.beginPath();g.arc(613*u,244*u,14*u,0,7);g.fill();tx(s?.rec?'REC':'STBY',635,245,38,c);
 [['REEL','A666',353,432,277],['CLIP','C003',353,432,307],['DUR','01:39',353,432,337],['BAT','24.3V',135,191,337],['CARD','1:52:02',610,695,337]].forEach(([a,b,x,q,y])=>{tx(a,x,y,25,'#8a8a8a');tx(b,q,y,25,'#fff')});
 tx(V.ei,210,398,44,'#111','center');tx('T 4.0   0/4',120,436,20,'#111');tx('ND '+V.nd,250,436,20,'#111');tx('REC: '+V.rproc,368,389,25,'#111');tx('LOOK: '+V.look,351,418,V.look.length>9?20:25,'#111');tx(String(V.wb).split('/')[0],617,398,42,'#111');tx(String(V.wb).split('/')[1]||'+0.0',725,390,24,'#111')};

/* ================= camera ================= */
let mdoor;
function camera(k){const s=1/18,Q=tools(k,s),{T,root,metal,dark,gold,at,grp,skin,rr,plate,line,torx,lemo,sma,bnc}=Q,part=(id,o,q={})=>k.part(id,o,{zoom:4.5,...q});root.position.x=-35*s;
 const lerp=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){const [a,b]=[t[i-1],t[i]],f=(x-a[0])/(b[0]-a[0]);return a.slice(1).map((v,j)=>v+(b[j+1]-v)*f)}return t.at(-1).slice(1)};
 /* left edge, right edge and half height along the length: top view and left view of the dimension drawings */
 const Z=[[-22.7,56.8,-56.5],[-21.6,58.4,-58.4],[-19.2,60,-60.3],[-10,61.2,-61.4],[8.3,62.4,-62.4],[14.3,62.4,-62.4],[70.4,61.7,-61],[86.6,61,-61.1],[89.3,60.8,-59.8],[90.7,60.7,-56],[95.2,60.5,-38.4],[96.8,60.4,-36],[99,60.3,-35.1],[120.6,59.9,-34.7],[123,58.8,-33.5],[124.6,57,-31.2]],
  H=[[-22.7,64.6],[-21.6,66.6],[-19,67.7],[-15,68.4],[8.3,69.7],[14.3,69.7],[70.4,68.8],[120.6,67.2],[123,66],[124.6,63.6]];
 const ring=x=>{const [zl,zr]=lerp(Z,x),[h]=lerp(H,x),o=[],a=Math.min(26,zl-12),b=Math.max(-26,zr+9),r=[[zr,48],[zr+.4,h-19],[zr+2.7,h-5.2],[zr+3.8,h-2.4],[zr+6.4,h-1]],l=[[zl-6.4,h-1],[zl-3.8,h-2.4],[zl-2.7,h-5.2],[zl-.4,h-19],[zl,48]];
  const up=[...r,[b,h],[b+4.6,h-1.9],[a-4.6,h-1.9],[a,h],...l];for(const [z,y] of up)o.push([x,y,z]);for(const [z,y] of [...up].reverse())o.push([x,-y,z]);return o};
 /* the front and the back bulge a little: a flat middle, then sloping to the edges */
 const cap=(x,x0,fz,fy)=>{const [zl,zr]=lerp(Z,x0),c=(zl+zr)/2;return ring(x0).map(([,y,z])=>[x,y*fy,c+(z-c)*fz])};
 const m1=k.mat('#242322',{roughness:.55,metalness:.25}),m2=k.mat(BK,{roughness:.5,metalness:.25}),body=grp(root);
 at(body,skin([cap(-26.6,-22.7,.46,.72),...[-22.7,-21.6,-19.2,-15,-10,0,7.6].map(ring)],m1));at(body,skin([8.2,13.8].map(ring),m1));at(body,skin([...[14.4,40,70.2].map(ring)],m2));at(body,skin([...[70.7,86.6,88,89.3,90.7,93,95.2,96.8,99,110,120.6,121.8,123,124.6].map(ring),cap(126.6,124.6,.62,.75)],m2));
 for(const [a,b] of [[7.6,8.2],[13.8,14.4],[70.2,70.7]])at(body,skin([a,b].map(x=>ring(x).map(([q,y,z])=>[q,y*.993,z*.993])),BK2));
 /* four pads with threaded holes, top and bottom: M4, 43 mm from the middle, 16 mm in front of and 4 mm behind the image plane */
 for(const [side,id] of [['top','mount'],['bottom','mountb']])for(const z of [43,-43]){const f=k.face(root,side,0,side=='top'?66.6:-66.6,z),g=new T.Group,arc=[];for(let i=0;i<=12;i++){const a=(97+i*166/12)*Math.PI/180;arc.push([-15.8+Math.cos(a)*6.4,Math.sin(a)*6.4])}
  g.add(plate([[8,-7.3],[8,7.3],...arc.map(([x,y])=>[x,y])],2.9,'#34393c',[],.5));at(g,plate([[7.9,-5.2],[7.9,5.2],[-15.8,4.4],[-19,3.2],[-20.2,0],[-19,-3.2],[-15.8,-4.4]],.25,'#3d4346',[],.05),0,0,3.1);
  for(const x of [-15.8,4.2]){at(g,k.ring(3.3,2.1,.45,metal),x,0,3.1);at(g,k.cyl(2.1,.35,'#050606'),x,0,3.1)}part(id,at(f,g),{zoom:7,at:[-6,0,3]})}
 /* ---- operator side: X = (px - 696) / 9.261, y = (719 - py) / 9.261 ---- */
 const L=k.face(root,'left',0,0,62.05),lx=p=>(p-696)/9.261,ly=p=>(719-p)/9.261;
 {const f=grp(L,0,0,.05);f.scale.z=.5;at(f,plate([[773,300],[755,320],[640,358],[625,385],[625,1045],[640,1078],[748,1118],[770,1145],[800,1145],[800,300]].map(([x,y])=>[lx(x),ly(y)]),.7,'#2f3436',[],.15));at(f,plate(rr(10.8,52.5,2.6,lx(755),ly(592)),.4,'#383e41',[],.12),0,0,.6);
  const tick=g=>{const a=k.box(1.5,.6,.15,WH),b=k.box(3.6,.6,.15,WH);a.rotation.z=-.8;b.rotation.z=.98;at(g,a,1.9,-.55,1.5);at(g,b,3.3,.3,1.5)},arr=(g,d)=>{at(g,k.box(3.2,.55,.15,WH),2.9-d*.3,0,1.5);const t=plate(d>0?[[0,-1.5],[1.9,0],[0,1.5]]:[[0,-1.5],[-1.9,0],[0,1.5]],.15,WH,[],.02);at(g,t,2.9+d*1.1,0,1.45)};
  const key=(t,mk)=>{const g=new T.Group;at(g,plate(rr(13,6.7,3.3),.45,'#0b0c0d',[],.08));at(g,plate(rr(11.3,5.2,2.5),1.1,'#454b4e',[],.25),0,0,.3);at(g,k.cyl(1,.25,'#dfe5e6'),-3.4,0,1.35);at(g,k.text(t,{h:3.3,color:WH}),mk?-1.2:1.6,0,1.45);mk&&mk(g);return g};
  for(const [id,t,y,mk] of [['fn','FN',405],['u1','1',555,g=>arr(g,-1)],['u2','2',667,g=>arr(g,1)],['u3','3',779,tick]])part(id,at(f,key(t,mk),lx(714),ly(y),.75),{press:.5});
  {const g=new T.Group;g.add(k.ring(8.2,7.2,.6,'#0b0c0d'));at(g,k.cyl(7.1,1.6,'#c00d18'));at(g,k.text('REC',{h:4,color:'#ffffff'}),0,0,1.65);part('rec',at(f,g,lx(725),ly(970),.75),{press:.6})}
  {const g=new T.Group;g.add(k.ring(2.7,2.2,.3,'#0b0c0d'));g.add(k.cyl(2.2,.45,'#8fbf2a'));part('led',at(f,g,lx(776),ly(1082),.7))}
  for(const [x,y] of [[663,480],[776,871]])at(f,torx(2.05),lx(x),ly(y),.45);}
 at(L,k.text('ARRI',{h:20.5,color:WH,w:700}),lx(1319),ly(730),-.05).rotation.y=.012;
 /* ---- back: x on this face runs to the camera's right. px of the drawing on p. 17 at 900 dpi, 7.69 pixels per mm ---- */
 const R=k.face(root,'rear',126.6,0,0),rx=p=>(p-628)/7.69,ry=p=>(684-p)/7.69;
 at(R,plate(rr(85.6,118,6.5,rx(548),ry(686)),2.6,'#25282a',[],.35),0,0,-2.4);
 {const g=new T.Group,holes=[];for(let i=0;i<15;i++)holes.push(rr(44,4,1.95,0,46.3-i*5.773-6.2,5));at(g,k.box(46,87,.2,'#030404'),0,0,.1);at(g,plate(rr(49,89.7,3.4),1.1,'#2f3436',holes,.2),0,0,.1);part('outlet',at(R,g,rx(480),ry(636),.35),{zoom:8,n:[0,0,1]})}
 {const g=lemo(6.8,ringPins(5,1.6,.75),{h:2.2,in:.9,pr:.1});g.add(k.ring(7.4,6.7,.25,'#0b0c0d'));part('tc',at(R,g,rx(751),ry(386),.3))}
 {const g=lemo(8.3,[[-.25,.25],[.25,-.25],...ringPins(8,2.75,.85)],{h:2.4,in:.9,pr:.075});g.add(k.ring(9,8.2,.25,'#0b0c0d'));part('eth',at(R,g,rx(592),ry(1057),.3))}
 {const y=ry(1052);at(R,plate(rr(16,6.6,3.2,rx(300),y),.5,'#0b0c0d',[],.1),0,0,.2);at(R,plate(rr(20.8,9.2,4.5,rx(402),y),.6,'#0b0c0d',[],.1),0,0,.2);
  const b=new T.Group;b.add(plate(rr(18,6.8,3.3),1.2,'#3a4043',[],.3));at(b,k.ring(1.9,1.45,.15,WH),0,0,1.45);at(b,k.box(1.3,1.3,.16,'#3a4043'),0,1.9,1.5);at(b,k.box(.45,2.2,.2,WH),0,1.5,1.5);part('power',at(R,b,rx(402),y,.7),{press:.4,zoom:4});at(b,k.ring(1.2,.95,.1,'#0b0c0d'),rx(445)-rx(402),0,1.46);part('bootled',at(b,k.cyl(.95,.2,'#2f7dff'),rx(445)-rx(402),0,1.45));part('statled',at(R,k.cyl(2.3,.5,'#8fbf2a'),rx(273),y,.6))}
 /* media bay and its lid. The hinge is on the side of the fan outlet. */
 {const cx=rx(768.5),cy=ry(806),g=grp(R,cx,cy,.3);at(R,plate(rr(20.4,88.6,2.4,cx+.2,cy),.35,'#0b0c0d',[],.05),0,0,.02);at(g,plate(rr(17.2,84.6,1.6),.3,'#1b1e20',[],.05));
  const p=(px,py)=>[rx(px)-cx,ry(py)-cy];{const l=new T.Group;l.add(k.ring(2,1.5,.35,'#0b0c0d'));l.add(k.cyl(1.55,.4,'#58d06a'));part('cardled',at(g,l,...p(776,525),.3))}
  {const c=new T.Group;at(c,plate(rr(5.4,45.2,1.2),.7,'#5a6165',[rr(3.9,43.8,.7)],.08));at(c,k.box(4,44,.2,'#020303'),0,0,.1);part('slot',at(g,c,...p(775,730),.3))}
  {const c=new T.Group;at(c,plate(rr(6,10,.5),.7,'#5a6165',[rr(4.7,8.5,.2)],.08));at(c,k.box(4.8,8.6,.2,'#020303'),0,0,.1);at(c,k.box(1.2,3,.4,'#24282a'),1.8,0,.2);at(g,c,...p(785,955),.3)}
  {const c=new T.Group;at(c,plate(rr(5.4,14.8,1.2),.8,metal,[rr(4,13.4,.6)],.08));at(c,k.box(4.1,13.5,.2,'#050606'),0,0,.1);at(c,k.box(1.2,11.6,.5,'#e8e8e4'),.9,0,.2);part('usb',at(g,c,...p(786,1056),.3))}
  mdoor=grp(g,-8.55,0,.55);const d=new T.Group;d.add(plate(rr(17,84.2,1.6),1.4,'#2b2f31',[],.35));at(d,k.cyl(1.7,.3,'#151719'),...p(776,525),1.5);at(d,k.ring(1.8,1.55,.35,'#4a5053'),...p(776,525),1.5);/* ribbed grip at the free edge */
  const e=new T.Group;at(e,k.box(4.4,16,2.6,'#34393c'),0,0,1);for(let i=0;i<9;i++)at(e,k.box(4.7,1,2.9,'#1d2022'),.1,-6.8+i*1.7,1.05);at(d,e,8.6,-17.3-0,.2);at(d,k.box(1.4,58,.5,'#1d2022'),-7,2,-.2);part('lid',at(mdoor,d,8.55,0,0),{zoom:7,n:[0,0,1]})}
 /* ---- connector strip, 14 degrees out of square ---- */
 const A=grp(root,92.9,0,-46.4);A.rotation.y=Math.PI/2+.242;const Y=p=>(719-p)/9.261;
 {const r8=(id,o,y,r)=>{const g=new T.Group;g.add(k.ring(r,r-.7,.35,'#0b0c0d'));g.add(o);part(id,at(A,g,0,Y(y),.15),{zoom:4})};
  r8('radioant',sma(8.6),251,6.6);const p16=[...ringPins(10,1.2,1.05),...ringPins(5,1.5,.6),[0,0]];r8('evf',lemo(7,p16,{h:5,in:1.4,pr:.055}),419,8);at(A,k.ring(8.6,7.5,.5,'#e8c31a'),0,Y(419),.2);r8('sdi1',bnc(12.2),601,8);r8('sdi2',bnc(12.2),783,8);
  {const g=lemo(9.8,[],{h:6.6,in:1.2});for(const [x,y] of ringPins(8,2.36,.9,-1))at(g,k.cyl(.75,3.4,gold,{seg:12}),x*4.6,y*4.6,1.2);r8('bat',g,987,11)}
  r8('ext',lemo(7.8,[[0,0],...ringPins(6,2.9)],{h:5.8,in:1.2,pr:.1}),1202,9);
  for(const [x,y] of [[8.4,41.4],[-6.9,2.6],[8.4,-41.5]])at(A,torx(2.1),x,y,.05)}
 /* ---- camera right: x of this face runs to the front, X = (1341 - px) / 9.261 ---- */
 const G=k.face(root,'right',0,0,-62.45),gx=p=>(p-1341)/9.261,gy=p=>(719-p)/9.261;G.rotation.y=Math.PI-.022;
 {const g=grp(G,0,0,-.6),o=[[1228,155],[1228,1278]].map(([x,y])=>[gx(x),gy(y)]),c=[];for(const [cx,cy,a0] of [[705,1202,-90],[705,231,180]])for(let i=0;i<=6;i++){const a=(a0-i*15)*Math.PI/180;c.push([gx(cx)+Math.cos(a)*8.2,gy(cy)+Math.sin(a)*8.2])}
  const inner=rr(gx(1190)-gx(680),gy(200)-gy(1238),10,gx(935),gy(719)),slots=[];for(let i=0;i<17;i++){const e=i==0||i==16;slots.push(rr(e?43.8:45.9,4.1,2,gx(e?947:947),46.8-i*5.83,5))}
  at(g,plate([o[0],o[1],...c],.9,'#3d3c3b',[inner],.2));const f=new T.Group;at(f,k.box(54,111.6,.15,'#030404'),gx(935),0,.1);for(const y of [23.2,-27.8]){at(f,k.ring(24.03,23.3,.25,'#4a5053'),-42.16,y,.12);at(f,k.ring(8,7.6,.2,'#2f3436'),-42.16,y,.12)}at(f,plate(inner,.5,'#393837',slots,.1),0,0,.35);part('intake',at(g,f),{zoom:9,n:[0,0,1],at:[gx(947),0,1]});
  for(const [x,y] of [[674,213],[1193,196],[674,1219],[1193,1236]])at(g,torx(2.05),gx(x),gy(y),.95)}
 {const N=k.face(root,'right',0,0,-61.75);N.rotation.y=Math.PI+.045;const g=new T.Group;at(g,k.ring(1.9,1.5,.12,WH));at(g,k.box(.4,6.8,.12,WH));part('plane',at(N,g,0,gy(321),.15));
  const w=new T.Group,fit=(t,h,len)=>{const q=k.text(t,{h,color:WH});q.scale.x*=len/new T.Box3().setFromObject(q).getSize(new T.Vector3).x;q.rotation.z=-Math.PI/2;return q};at(w,fit('ALEXA',11.4,42),5.95,9.9,.5);at(w,plate(rr(5.2,11.8,.9),.3,'#f0c419',[],.05),4.1,-18.6,.2);{const q=k.text('MINI',{h:4.2,color:'#17191b'});q.scale.x*=8.4/new T.Box3().setFromObject(q).getSize(new T.Vector3).x;q.rotation.z=-Math.PI/2;at(w,q,4.1,-18.7,.55)}at(w,Q.wifi(4),5,-32.4,.5);part('wifiint',at(N,w),{zoom:8,at:[gx(1395),gy(635),.5]})}
 /* names printed next to the sockets, from the cover photo of the manual. The photo hides the numbers of the two SDI sockets. */
 for(const [t,p] of [['EVF',419],['SDI',601],['SDI',783],['EXT',1202]])at(k.face(root,'right',t=='SDI'?111:107.7,Y(p),-35.35),k.text(t,{h:3.6,color:WH}),0,0,.1);
 /* ---- front: x of this face runs to the camera's left. (px - 969) / 12.17 ---- */
 const F=k.face(root,'front',-26.6,0,0),qx=p=>(p-969)/12.17,qy=p=>(938-p)/12.17;
 at(F,k.text('ARRI',{h:8,color:WH,w:700}),0,qy(248),-1.55).rotation.x=-.03;
 for(const [x,y] of [[489,353],[1451,353],[489,1521],[1451,1521]]){const g=torx(2.4);g.add(k.ring(3.5,2.5,.4,'#141618'));at(F,g,qx(x),qy(y),-1.9)}
 {const g=lemo(6.1,ringPins(5,1.2,.75),{h:5,in:1.6,pr:.1});g.add(k.ring(6.7,6,.4,'#0b0c0d'));part('audio',at(F,g,qx(398),qy(487),-2.6),{zoom:5})}
 const ti=k.mat('#1b1c1e',{metalness:.4,roughness:.42}),ti2=k.mat('#232527',{metalness:.4,roughness:.45});
 {const lobe=s=>{const o=[],c=35.7*s,t=45.8*s,r=45.6*s;/* square with rounded corners, widened by a circle at the sides */
   const pts=[];for(let a=0;a<360;a+=3){const q=a*Math.PI/180,co=Math.cos(q),si=Math.sin(q);const S=(()=>{/* distance to the rounded square */let d=Math.min(c/Math.max(1e-6,Math.abs(co)),44.2*s/Math.max(1e-6,Math.abs(si)));const x=Math.abs(co*d),y=Math.abs(si*d),k0=7*s;if(x>c-k0&&y>44.2*s-k0){let lo=0,hi=d;for(let i=0;i<24;i++){const m=(lo+hi)/2,X=Math.abs(co*m)-(c-k0),Y=Math.abs(si*m)-(44.2*s-k0);(X>0&&Y>0&&X*X+Y*Y>k0*k0)?hi=m:lo=m}d=lo}return d})();const d=Math.max(S,r);pts.push([co*(Math.abs(si)>.83?S:d),si*(Math.abs(si)>.83?S:d)])}return pts};
  at(F,plate(lobe(1),2.2,'#1a1c1e',[],.3),0,0,-1.1);at(F,plate(lobe(.965),1.7,ti2,[],.3),0,0,1.1)}
 {const M=grp(F),g=new T.Group,ring=(r1,r2,a,b,m)=>{const q=k.mesh(new T.CylinderGeometry(r2,r1,a-b,72),m);q.rotation.x=Math.PI/2;q.position.z=-26.6-(a+b)/2;g.add(q)};
  ring(38.7,38.7,-29.2,-37.1,ti);ring(38.7,40.3,-37.1,-40.1,ti);ring(40.3,40.3,-40.1,-47.8,ti);ring(37,37,-47.8,-49,'#0b0c0d');
  for(const [x,y] of [[1298,490],[640,490],[640,1360],[1298,1360]]){const q=new T.Group;q.add(k.cyl(4,3.6,ti2));q.add(k.ring(3.3,1.6,4,metal));q.add(k.cyl(1.7,3.8,'#050606',{seg:6}));at(g,q,qx(x),qy(y),2.8)}part('mount1',at(M,g),{zoom:11,at:[0,40,17],n:[0,1,0]});
  const b=new T.Group,rg=(r1,r2,a,b0,m)=>{const q=k.mesh(new T.CylinderGeometry(r2,r1,a-b0,72),m);q.rotation.x=Math.PI/2;q.position.z=-26.6-(a+b0)/2;b.add(q)};rg(37.9,37.9,-49,-51.7,ti2);rg(38.8,38.8,-51.7,-56.6,ti);at(b,k.ring(38.8,31.2,.5,ti),0,0,30);
  for(let i=0;i<12;i++){const a=i*Math.PI/6+.2,q=k.cyl(.75,.2,'#0b0c0d');q.rotation.order='ZYX';q.rotation.z=a;q.rotation.y=Math.PI/2;at(b,q,Math.cos(a)*38.75,Math.sin(a)*38.75,27.7)}
  const arcp=(r0,r1,a0,a1)=>{const o=[];for(let i=0;i<=10;i++){const a=(a0+(a1-a0)*i/10)*Math.PI/180;o.push([Math.cos(a)*r1,Math.sin(a)*r1])}for(let i=10;i>=0;i--){const a=(a0+(a1-a0)*i/10)*Math.PI/180;o.push([Math.cos(a)*r0,Math.sin(a)*r0])}return o};
  const lm=k.mat('#2b2f31',{metalness:.5,roughness:.4});for(const [x,y,a,a0,a1] of [[-27.1,39,-.99,110,138],[-45.5,-13.6,.31,183,212]]){at(b,plate(arcp(35,40.4,a0,a1),4,lm,[],.4),0,0,28);const am=Math.atan2(y,x),h=plate(rr(13.6,5.4,1.6),11,lm,[],.7);h.rotation.z=a;at(b,h,x,y,28);const w=plate(rr(12,7,1.5),3.2,lm,[],.4);w.rotation.z=am;at(b,w,Math.cos(am)*41,Math.sin(am)*41,28.2)}
  part('bayonet',at(M,b),{zoom:8,at:[-27,39,34],n:[-.4,.5,.8]});
  {const q=new T.Group;q.add(k.cyl(3.5,14.6,lm));at(q,torx(2.6),0,0,14.4);at(M,q,-30.2,32.3,16.8)}
  /* the port cap that the drawings show in the mount */
  const c=new T.Group;at(c,k.cyl(30.9,1.4,'#141618',{seg:72}),0,0,29.3);for(const a of [45,135,225,315])at(c,plate(arcp(28,33.4,a-16,a+16),.6,'#1c1f21',[],.1),0,0,30.7);const n=k.mesh(new T.CylinderGeometry(12.6,13.8,8,64),k.mat('#1c1f21',{roughness:.6}));n.rotation.x=Math.PI/2;at(c,n,0,0,34);at(c,k.ring(11.2,10.8,.15,'#3a4043'),0,0,38);at(c,k.text('ARRI',{h:5,color:WH,w:700}),0,0,38.1);part('cap',at(M,c),{zoom:8});
  /* LBUS: a drop-shaped housing on the side of the mount, socket downwards and outwards */
  const lb=new T.Group,d=[-.47,-.883];const cone=k.mesh(new T.CylinderGeometry(6.9,1.6,17,40),ti);cone.position.y=8.5;lb.add(cone);const so=lemo(6.6,[[-.6,.6],[-.6,-.6],[.6,-.6],[.6,.6]],{key:1.57,h:2.6,pr:.11,in:.8});so.rotation.x=-Math.PI/2;at(lb,so,0,17,0);lb.rotation.z=Math.atan2(-d[0],d[1]);part('lbus',at(M,lb,-31.4,-6,9.8),{at:[0,19,0],n:[0,1,0],el:-.35})}
 /* ---- labels under the camera: X = -57.1 + (px - 167) / 8.757 ---- */
 const B=k.face(root,'bottom',0,-67.6,0),bx=p=>-57.1+(p-167)/8.757,by=p=>(613.5-p)/8.757;/* x to the rear, y to the camera's left */B.rotation.order='ZXY';
 {const g=new T.Group;for(const [x0,x1,y0,y1,t,h] of [[833,1358,472,546],[833,1097,563,651,'FCC ID: PPD-AR5B22\nIC: 4104A-AR5B22',1.9],[1115,1308,563,678],[833,1097,669,757,'FCC ID: Y7N-EMIP300\nIC: 9482A-EMIP300',1.9]]){const w=(x1-x0)/8.757,q=(y1-y0)/8.757;at(g,plate(rr(w,q,1.4),.25,'#d7dbdc',[],.05),bx((x0+x1)/2),by((y0+y1)/2),0);if(t)at(g,k.text(t,{h,color:'#17191b'}),bx((x0+x1)/2),by((y0+y1)/2),.32)}part('idlabel',at(B,g,0,0,.05),{zoom:8,at:[bx(1095),by(615),0]})}
}

/* ================= MVF-1 =================
   All six sides are drawn square-on on p. 16 and 17, in the same scale as the camera: 8.757 pixels per mm on p. 17 at 900 dpi. x 0 = middle of the housing, y 0 and z 0 = axis of the eyepiece. */
let flip;
function mvf(k){const sc=1/14,Q=tools(k,sc),{T,root,metal,dark,gold,at,grp,rr,plate,line,torx,lemo}=Q,part=(id,o,q={})=>k.part(id,o,{zoom:5,...q}),m=k.mat('#2c2b2a',{roughness:.7}),mb=k.mat('#131313',{roughness:.5}),m2=k.mat('#262525',{roughness:.65}),L=(z)=>k.face(root,'left',0,0,z);root.position.x=-40*sc;
 const lathe=(a)=>{const g=new T.LatheGeometry(a.map(([x,r])=>new T.Vector2(r,x)),64);return g},rev=(a,mt)=>{const o=k.mesh(lathe(a),mt);o.rotation.z=-Math.PI/2;o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 /* housing: rounded block, tapering to a smaller face on the camera's side */
 at(L(5.9),plate(rr(112.8,72.3,9.6),20.4,m,[],.8));
 {const sk=Q.skin,a=rr(112.4,71.8,9.4),b=rr(98.5,60,8,6.6),q=sk([a.map(([x,y])=>[5.9,y,-x]),b.map(([x,y])=>[.9,y,-x])].reverse(),m);q.rotation.y=-Math.PI/2;at(root,q)}
 /* arm to the dovetail, eyepiece block */
 const plan=(pts,h,mt,y0)=>{const o=plate(pts.map(([x,z])=>[x,-z]),h,mt,[],.7);o.rotation.x=-Math.PI/2;return at(root,o,0,y0??-h/2,0)};
 plan([[11,2],[11,-7.6],[17.5,-9.8],[25.1,-16.5],[24,-19],[11.7,-31.1],[11.7,-37],[47.2,-37],[47.2,-31],[49.3,-29.8],[49.3,2]],32,m);
 plan([[16.9,2],[16.9,-7.6],[24,-12.6],[36.5,-23.9],[41,-25.4],[46,-25.6],[49.3,-27.2],[49.3,-29.8],[60.2,-29.8],[60.2,23.8],[57,26],[57,2]],60,m);
 plan([[56.3,2],[60.2,2],[60.2,34.2],[57.4,34.2],[56.3,33]],60,m);
 {const g=new T.Group,o=plate([[18.2,37.2],[16.2,41.3],[43.3,41.3],[41.4,37.2]],32,'#3b3a39',[],.4);o.rotation.x=-Math.PI/2;at(g,o,0,-16,0);part('dove',at(root,g),{n:[0,0,-1],at:[30,0,-41],zoom:6});const l=plate(rr(18.4,5,1.2),6,k.mat('#8f9698',{metalness:.7,roughness:.35}),[],.5);l.rotation.x=-Math.PI/2;part('release',at(root,l,7.5,-3,-33.6),{n:[0,0,-1],at:[-4,0,3]})}
 /* round lid over the cable socket, with its thumb screw */
 {const g=k.face(root,'right',0,0,-.2),o=[[-7.2,-29.6],[-7.2,29.6],[14.7,29.6]].reverse(),c=[];for(let i=0;i<=20;i++){const a=(-90+i*9)*Math.PI/180;c.push([14.7+Math.cos(a)*29.6,Math.sin(a)*29.6])}const q=new T.Group;q.add(plate([[-7.2,-29.6],...c,[-7.2,29.6]],7.2,m2,[],1.2));const s=new T.Group;s.add(k.ring(10.7,9.8,.25,'#17191b'));s.add(k.ring(8.2,7.6,.25,'#17191b'));at(s,k.knob?k.cyl(6,3.1,'#454b4e'):k.cyl(6,3.1,'#454b4e'));for(let i=0;i<40;i++){const a=i/40*Math.PI*2,b=k.box(.7,.5,2.9,'#1d2022');b.position.set(Math.cos(a)*6,Math.sin(a)*6,1.6);b.rotation.z=a;s.add(b)}at(s,k.ring(3.8,3.5,.15,'#1d2022'),0,0,3.1);at(q,s,28.6,-.2,7.3);part('cablid',at(g,q),{zoom:7,at:[28,0,10]})}
 {const g=new T.Group;at(g,k.box(12.8,9,.5,'#0b0c0d'));at(g,k.cyl(4.2,.6,'#17191b'));part('cable',at(k.face(root,'bottom',-7.2,-31.6,-2.6),g),{el:-.6})}
 /* top: buttons run across, text reads towards the camera. X from the top view on p. 16, 7.65 pixels per mm */
 const U=k.face(root,'top',0,36.2,0),D=k.face(root,'bottom',0,-36.2,0),X=p=>(p-395)/7.65-56.3,Zt=p=>(p-613)/7.65,rot=(g,t,h,y,z)=>{const q=k.text(t,{h,color:WH});at(g,q,0,y,z);q.rotation.z=Math.PI/2;return q};
 at(U,line([[-56,-Zt(712)],[X(1250),-Zt(712)],[X(1250),-Zt(730)],[-56,-Zt(730)]],.2,'#15181a'));
 const vb=(t,led,h=3.3)=>{const g=new T.Group;at(g,plate(rr(6.6,13.2,3.2),.4,'#0b0c0d',[],.08));at(g,plate(rr(4.9,11.8,2.4),1.2,'#4a5053',[],.3),0,0,.25);if(led)at(g,k.cyl(.95,.2,'#dfe5e6'),0,3.6,1.45);rot(g,t,h,led?-1.5:0,1.55);return g};
 for(const [id,t,p,l] of [['pk','PK',590,1],['exp','EXP',686,1],['vf1','VF1',783,1],['vf2','VF2',879,1],['mbtn','M',1112,0]]){const g=vb(t,l,l?3:3.6);if(id=='mbtn')at(g,line(rr(3.8,6.4,.2),.25,WH),0,0,1.5);part(id,at(U,g,X(p),-Zt(727)),{press:.5})}
 {const g=new T.Group;g.add(k.ring(6.7,5.8,.5,'#0b0c0d'));at(g,k.cyl(5.7,1.4,'#c00d18'));rot(g,'REC',3.4,0,1.45);part('vrec',at(U,g,X(997),-Zt(729)),{press:.5})}
 for(const p of [638,1063])at(U,torx(1.9),X(p),-Zt(784),-.3);at(U,plate(rr(2.6,4.6,1.2),.2,'#15181a',[],.05),X(734),-Zt(775));
 part('tally',at(U,plate([[-56.6,-23.5],[-42.5,-23.5],[-40.2,-22],[-39.6,-20.2],[-40.2,-18.4],[-42.5,-17],[-56.6,-17]],.7,k.mat('#dfe2e2',{roughness:.3}),[],.2)),{at:[-49,-20.2,0]});at(root,k.box(1,14,6.5,k.mat('#dfe2e2',{roughness:.3})),-56.3,29,20.2);
 /* underside, p. 17 */
 const bx=p=>(p-545)/8.757,bz=p=>(468-p)/8.757;
 {const g=new T.Group;at(g,plate(rr(6.8,14,3.3),.4,'#0b0c0d',[],.08));at(g,plate(rr(5.2,11.8,2.5),1.2,'#4a5053',[],.3),0,0,.25);const q=k.text('PLAY',{h:3.2,color:WH});q.rotation.z=-Math.PI/2;at(g,q,0,0,1.55);part('play',at(D,g,bx(837),bz(339)),{press:.5})}
 {const g=new T.Group;g.add(plate(rr(70.8,7.4,1.5),.25,'#d7dbdc',[],.05));for(let i=0;i<38;i++)at(g,k.box(i%3?.3:.45,5,.05,'#17191b'),-32+i*.68,0,.28);at(g,k.text('Made in\nGermany',{h:1.9,color:'#17191b'}),29,0,.3);part('mlabel',at(D,g,bx(460),bz(292)),{zoom:7})}at(D,torx(1.9),bx(898),bz(274),-.3);
 /* eyepiece */
 at(root,rev([[59.5,26],[62.5,24.6],[62.7,24.4],[67.6,24.4],[67.6,27.5],[70,27.7]],mb));at(root,rev([[85.2,27.7],[90.5,27.7],[96.2,26.8],[96.4,27.7],[102.6,27.7],[102.8,24.7],[105.3,24.7],[105.3,16]],mb));
 {const g=new T.Group;at(g,rev([[69.9,27.6],[70.2,27.6],[85.3,27.6]],'#121415'));for(let r=0;r<6;r++)for(let i=0;i<48;i++){const a=i/48*Math.PI*2,b=k.box(1.9,1.3,2.5,'#1c1c1c');b.castShadow=false;b.position.set(71.4+r*2.5,Math.sin(a)*27.9,Math.cos(a)*27.9);b.rotation.x=-a+Math.PI/2*0;g.add(b)}part('diopter',at(root,g),{zoom:7,at:[78,28,0],n:[0,1,0]})}
 for(let i=0;i<8;i++){const a=i*Math.PI/4,q=k.cyl(1.4,.5,metal);q.rotation.order='XYZ';q.rotation.set(-a-0,0,0);const h=new T.Group;h.add(q);const f=grp(root,99.7,0,0);f.rotation.x=a;at(f,k.cyl(1.4,.4,metal),0,0,27.5)}
 {const n=48,R0=[],R1=[],I1=[],I0=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,co=Math.cos(a),si=Math.sin(a),t=(1-co)/2,e=111.9+Math.pow(t,2.4)*24.6;R0.push([105.3,si*19,co*19]);R1.push([e,si*33.7,co*33.9]);I1.push([e+.5,si*31.6,co*31.8]);I0.push([106.4,si*17.6,co*17.6])}
  const wall=(A,B)=>{const ix=[];for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(i,i+n,j,j,i+n,j+n)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([...A,...B].flat(),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,k.mat('#101213',{roughness:.95}));o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
  const c=new T.Group;c.add(wall(R0,R1));c.add(wall(R1,I1));c.add(wall(I1,I0));at(root,c);const O=k.face(root,'rear',105.6,0,0),e=new T.Group;at(e,k.ring(17.8,15,1.2,'#1b1e20'));at(e,k.cyl(15,.8,k.mat('#232526',{metalness:.6,roughness:.08})));part('oled',at(O,e),{zoom:6});part('prox',at(O,plate(rr(6,2.2,1),.8,'#2b2c2e',[],.1),0,-16.4,1),{zoom:4})}
 /* hinge ears */
 for(const s0 of [1,-1]){const c=[[-44.2,21.6],[-44.2,36.1],[-46.7,36.1]];for(let i=0;i<=6;i++){const a=(90+i*15)*Math.PI/180;c.push([-46.7+Math.cos(a)*9.6,26.5+Math.sin(a)*9.6])}c.push([-56.3,21.6]);const o=plate(s0>0?c:c.map(([x,y])=>[x,-y]).reverse(),16.6,m,[],.5);at(k.face(root,'left',0,0,26.6),o)}
 /* monitor, on the hinge. Closed, its screen faces the housing. */
 const px=-49,pz=40;flip=grp(root,px,0,pz);{const g=grp(flip,55.2,0,-11.9),cn=r=>{const a=[],w=50.1,h=36.3;for(const [cx,cy,t] of [[w-10,-h+10,-90],[w-10,h-10,0],[-w+10,h-10,90],[-w+10,-h+10,180]])for(let i=0;i<=6;i++){const q=(t+i*15)*Math.PI/180;a.push([cx+Math.cos(q)*(10-r),cy+Math.sin(q)*(10-r)]);if(cx>0&&t==-90&&i==6)a.push([w-r,-14.6],[w-5-r,-9.6],[w-5-r,9.6],[w-r,14.6])}return a};
  at(k.face(g,'left',0,0,0),plate(cn(0),17,m,[],1.2));const out=k.face(g,'left',0,0,17.2),mx=p=>(p-52)/8.05-56.3-6.15,my=p=>(397-p)/8.05;
  {const c=new T.Group;c.add(plate([[217,170],[217,624],[893,624],[893,470],[925,440],[925,355],[893,323],[893,170]].map(([x,y])=>[mx(x),my(y)]),.7,'#232322',[],.15));at(c,line([[708,170],[708,235],[628,318],[628,475],[708,556],[708,624]].map(([x,y])=>[mx(x),my(y)]).concat([[mx(708.1),my(624)]]).slice(0,6),.35,'#15181a'),0,0,.72);at(c,k.text('ALEXA MINI',{h:6.6,color:WH}),mx(424),my(397),.75);at(c,k.text('ARRI',{h:5,color:WH,w:700}),mx(800),my(397),.75);part('monback',at(out,c),{zoom:8})}
  {const j=new T.Group;j.add(k.cyl(11.2,6,'#3a4043'));for(let i=0;i<30;i++){const a=i/30*Math.PI*2,b=k.box(1,1.1,6.2,'#1d2022');b.position.set(Math.cos(a)*11.4,Math.sin(a)*11.4,3);b.rotation.z=a;j.add(b)}part('jog',at(k.face(g,'left',0,0,5.5),j,45.3-6.15,0,0),{turn:1,n:[1,0,0],at:[11,0,3]})}
  const S=k.face(g,'right',0,0,0),sx=p=>(p-55)/7.69-50.05,sy=p=>(373-p)/7.69;at(S,plate([[62,190],[62,560],[131,560],[118,580],[135,600],[690,600],[716,580],[716,560],[693,515],[790,515],[790,237],[693,237],[716,190],[716,165],[690,148],[135,148],[118,170],[131,190]].map(([x,y])=>[sx(x),sy(y)]),.5,'#1b1e20',[],.12),0,0,-.05);
  at(S,plate(rr(71.6,43.8,1),.3,'#050606',[],.05),sx(412),sy(372.5),.5);part('screen',at(S,k.screen(69.7,41.8,800,home),sx(412),sy(372.5),.95),{zoom:8,n:[0,0,1]});
  for(const [x,y] of [[107,140],[772,144],[107,609],[772,605]])at(S,torx(2),sx(x),sy(y),-.2);
  for(const [y,id] of [[159,'sup'],[590,'slo']])for(const x of [181,307,465,623]){const w=x==181?6.4:11.4,q=new T.Group;at(q,plate(rr(w+1.2,7.4,3.6),.4,'#0b0c0d',[],.05));at(q,plate(rr(w,6.2,3),1.3,'#4b5154',[],.35),0,0,.2);part(id,at(S,q,sx(x),sy(y),.45),{press:.5})}
  at(flip,k.box(9,42.2,8,m2),2.5,0,0);}
}

/* ================= CCP-1 =================
   Front from the square drawing on p. 29; the scale comes from the 3.2 inch screen, 8.9 pixels per mm at 600 dpi. The back is read from the slanted drawing on the same page. */
const nocol=(Q,k,y,z)=>{for(const [s,q] of [['left',z],['right',-z]]){const f=k.face(Q.root,s,0,y,z),g=new k.T.Group;g.add(Q.plate(Q.rr(74,9,2),.6,'#eceeed',[],.1));Q.at(g,k.text('Colors not confirmed',{h:5,color:'#17191b'}),0,0,.75);f.add(g)}};
function ccp(k){const Q=tools(k,1/14),{T,root,metal,dark,gold,at,grp,rr,plate,torx,lemo,line}=Q,part=(id,o,q={})=>k.part(id,o,{zoom:5.5,...q}),x=p=>(p-580.5)/8.9,y=p=>(441-p)/8.9,m=k.mat('#3e3f3f',{roughness:.6});root.rotation.order='YXZ';
 const out=[];for(const [cx,cy,t] of [[1060,752,-90],[1060,130,0],[101,130,90],[101,752,180]])for(let i=0;i<=7;i++){const a=(t+i*90/7)*Math.PI/180;out.push([x(cx)+Math.cos(a)*8.4,y(cy)+Math.sin(a)*8.4]);if(t==-90&&i==7)out.push([x(1135),y(586)],[x(1104),y(545)],[x(1104),y(340)],[x(1135),y(298)])}
 at(root,plate(out,7,m,[],1.1),0,0,-7);at(root,plate(out.map(([a,b])=>[a*.99,b*.985]),5.2,k.mat('#363737',{roughness:.65}),[],.6),0,0,-12.2);
 const F=k.face(root,'left',0,0,0);at(F,line(rr(x(1080)-x(80),y(110)-y(772),2.6,x(580),0),.2,'#222323'),0,0,0);
 for(const [a,b,c,d] of [[158,215,158,265],[158,322,158,363],[158,420,158,462],[158,518,158,560],[158,617,158,710],[158,710,345,710],[452,710,536,710],[643,710,727,710],[834,710,880,710],[942,710,971,710],[971,710,971,172],[942,172,971,172],[834,172,882,172],[643,172,727,172],[452,172,536,172],[262,172,345,172]]){const v=a==c;at(F,k.box(v?1.9:(c-a)/8.9*(c>a?1:-1),v?Math.abs(d-b)/8.9:1.9,.15,'#222323'),x((a+c)/2),y((b+d)/2),.05)}
 {const g=new T.Group;g.add(plate(rr(10.8,10.8,4.4),1.4,'#c00d18',[],.4));at(g,k.text('REC',{h:3.3,color:'#ffffff'}),0,0,1.75);part('crec',at(F,g,x(153),y(167),.1),{press:.5})}at(F,k.cyl(1.4,.3,'#cfd8da'),x(245),y(126),.05);
 for(const [id,t,p,l] of [['cvf1','VF1',293,1],['cvf2','VF2',392,1],['cm','M',490,0],['cplay','PLAY',588,0]]){const g=new T.Group;g.add(plate(rr(12.9,6.5,3.2),.4,'#0b0c0d',[],.08));at(g,plate(rr(11.4,5,2.4),1.2,'#505151',[],.3),0,0,.25);if(l)at(g,k.cyl(.9,.2,'#dfe5e6'),-3.3,0,1.5);at(g,k.text(t,{h:2.8,color:WH}),l?1.1:0,0,1.6);if(id=='cm')at(g,line(rr(6.2,3.6,.2),.22,WH),0,0,1.55);part(id,at(F,g,x(153),y(p),.05),{press:.5})}
 at(F,plate(rr(73,45.2,2),.5,'#0b0c0d',[],.1),x(627.5),y(441),0);part('cscreen',at(F,k.screen(69.7,41.8,800,home),x(627.5),y(441),.75),{zoom:9});
 for(const [py,id] of [[167,'csup'],[714,'cslo']])for(const p of [398,589,780,911]){const w=p==911?5.6:10.6,q=new T.Group;at(q,plate(rr(w+1.4,7,3.4),.4,'#0b0c0d',[],.05));at(q,plate(rr(w,5.4,2.6),1.3,'#505151',[],.35),0,0,.2);part(id,at(F,q,x(p),y(py),.05),{press:.5})}
 at(F,k.text('ARRI',{h:4,color:WH,w:700}),x(163),y(747),.12);{const q=k.text('CCP-1',{h:5.2,color:WH});q.rotation.z=-Math.PI/2;at(F,q,x(1039),y(232),.12)}
 {const g=new T.Group,c=k.mesh(new T.CylinderGeometry(10.2,11,5.6,44),k.mat('#484949',{roughness:.6}));c.rotation.x=Math.PI/2;at(g,c,0,0,2.8);const d=k.mesh(new T.SphereGeometry(10.2,40,12,0,Math.PI*2,0,Math.PI/2),k.mat('#484949',{roughness:.6}));d.rotation.x=Math.PI/2;d.scale.y=.31;at(g,d,0,0,5.6);for(let i=0;i<22;i++){const a=i/22*Math.PI*2,b=k.box(.7,.7,5.6,'#222323');b.position.set(Math.cos(a)*10.7,Math.sin(a)*10.7,2.8);b.rotation.z=a;g.add(b)}part('cjog',at(k.face(root,'rear',x(1108),0,-9),g),{turn:1,az:.4})}
 /* back: x of this face runs to the left side of the front view. Seen from here the wheel is on the left. */
 const R=k.face(root,'right',0,0,-12.2),w=62.3,h=43.3,hump=(pts,d,b)=>plate(pts,d,m,[],b);
 const lw=[[-w+.6,-h+9],[-w+3,-h+3],[-w+9,-h+.8],[-w+21,-h+.8],[-w+23.5,-h+5],[-w+23.5,h-1],[-w+9,h-1],[-w+3,h-3],[-w+.6,h-9],[-w+.6,16],[-w+4.6,11.4],[-w+4.6,-11.4],[-w+.6,-16]];at(R,hump(lw,6.4,1.6));at(R,hump([[w-.6,-h+9],[w-.6,h-9],[w-3,h-3],[w-9,h-1],[w-19.5,h-1],[w-19.5,-h+5],[w-17,-h+.8],[w-9,-h+.8],[w-3,-h+3]],6.4,1.6));
 for(const [q,id,t] of [[-1,'cmvf','MVF-1'],[1,'ccam','CAM']]){const o=q<0?[[-w+3,18],[-17,20.5],[-16,h-2],[-w+12,h-1.6],[-w+3,h-9]]:[[26,20.5],[w-3,18],[w-3,h-9],[w-12,h-1.6],[25,h-2]];at(R,hump(o,15,2));at(R,k.text(t,{h:3.6,color:WH}),q<0?-28.5:45,h-9,15.25);
  const g=lemo(6.4,[...ringPins(10,1.2,1.05),...ringPins(5,1.5,.6),[0,0]],{h:3.6,in:1,pr:.06});g.add(k.ring(7.2,6.3,.3,'#0b0c0d'));part(id,at(k.face(root,'bottom',q<0?28.5:-45,20.2,-20),g),{el:-.35})}
 {const g=new T.Group;g.add(plate(rr(28,24,4),9.5,'#484949',[],.8));for(const [a,b] of [[-10,8.6],[10,8.6],[-10,-8.6],[10,-8.6]])at(g,torx(1.9),a,b,9.7);at(g,k.ring(8,6,.6,metal),0,0,9.7);at(g,k.cyl(6,.3,'#0b0c0d'),0,0,9.7);for(const a of [90,210,330])at(g,k.cyl(1.5,.5,'#0b0c0d'),Math.cos(a*Math.PI/180)*7.6,Math.sin(a*Math.PI/180)*7.6,9.9);part('cpin',at(R,g,4,30,0))}
 for(const q of [-23,28.5])at(R,plate(rr(5,46,2),2.6,'#484949',[],.7),q,-1,0);{const g=new T.Group;g.add(plate(rr(37,18,1.6),.25,'#d7dbdc',[],.05));for(let i=0;i<30;i++)at(g,k.box(i%3?.3:.45,3.6,.05,'#17191b'),-13.4+i*.92,5.6,.28);at(g,k.text('Made in\nGermany',{h:1.8,color:'#17191b'}),9,-4,.3);part('clabel',at(R,g,3,4,.1),{zoom:6})}
 for(const q of [-30,35])at(R,torx(1.8),q>0?33:-28,-37,.1);
 nocol(Q,k,52,-3);
}
return {build(k,id){id=='mvf'?mvf(k):id=='ccp'?ccp(k):camera(k)},door:o=>{if(mdoor)mdoor.rotation.y=-o*1.75},flip:o=>{if(flip)flip.rotation.y=-o*1.571}}})();
