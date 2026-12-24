/* ALEXA Mini LF, MVF-2 and CCM-1. All sizes in millimetres; the root group scales them (1 unit = 18 mm for the camera).
   Camera: measured from the six square-on drawings on pages 21 and 22 of the manual at 400 dpi (4.807 pixels per mm), which match the published 140 x 143 x 188 mm.
   Axes: x to the rear, y up, z to the camera's left (the side with the buttons). x 0 = middle of the body, y 0 = middle of the height, z 0 = lens axis. */
const MINILF=(()=>{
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
const home=(g,w,h,s)=>{const V=s?.V||{fps:'24.000',tc:'01:26:32:15',prate:'24p',shutter:'172.8°',ei:'800',nd:'0.6',wb:'5600',codec:'ARRIRAW',res:'3.8K LF 16:9 - UHD',look:'ARRI 709'},u=w/800,F='"Barlow",Arial',tx=(t,x,y,z,c,al='left',b=400)=>{g.font=`${b} ${z*u}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='top';g.fillText(t,x*u,y*u)};g.fillStyle='#fff';g.fillRect(0,0,w,h);
 [['FPS',V.fps,0,0],['TC',V.tc,268,0],['SHUTTER',V.shutter,535,0],['EI',V.ei,0,360],['ND',V.nd,268,360],['WB',V.wb,535,360]].forEach(([l,v,x,y])=>{g.fillStyle='#262626';g.fillRect(x*u,y*u,265*u,120*u);tx(l,x+8,y+8,25,'#fff');tx(v,x+132,y+44,l=='TC'?40:50,'#fff','center',600)});tx('@'+V.prate.replace('p',' p'),525,8,25,'#fff','right');tx('+0.0',724,40,26,'#fff','left',600);
 const c=s?.rec?'#e2231a':'#00a651';g.fillStyle=c;g.beginPath();g.arc(40*u,165*u,30*u,0,7);g.fill();tx(s?.rec?'REC':'STBY',80,142,37,c,'left',600);g.fillStyle='#e2001a';g.fillRect(12*u,223*u,32*u,30*u);
 tx(V.codec.replace('Apple ',''),273,139,27,'#222');tx(V.res.replace(' - ','-'),273,169,27,'#222');if(V.res.endsWith('UHD'))tx('Rec 3840x2160',273,199,27,'#222');[['MEDIA','0:17:21',10,106,263],['REC',V.codec=='ARRIRAW'?'ARRIRAW':'Log C',10,106,293],['LOOK',V.look,10,106,323],['BAT','24.1V',275,333,263],['REEL','A117',544,622,263],['CLIP','C003',544,622,293],['DUR','01:46',544,622,323]].forEach(([a,b,x,q,y])=>{tx(a,x,y,27,'#a0a0a0');tx(b,q,y,27,'#222')});
 [[139,98],[161,120]].forEach(([y,l])=>{g.strokeStyle='#222';g.lineWidth=2*u;g.strokeRect(534*u,y*u,154*u,15*u);g.fillStyle='#00a651';g.fillRect(535*u,(y+1)*u,l*u,13*u)});[['LDS',181,'#f26b21'],['GEN',226,'#222'],['EXT',272,'#222'],['CAL',317,'#222']].forEach(([a,y,c])=>tx(a,708,y+2,19,c,'left',700))};

/* ================= camera ================= */
let mdoor;
function camera(k){const s=1/18,Q=tools(k,s),{T,root,metal,dark,gold,at,grp,skin,rr,plate,line,torx,lemo,sma,bnc,btn,wifi}=Q,part=(id,o,q={})=>k.part(id,o,{zoom:4.5,...q});
 /* body: at each x the left edge zl, right edge zr and half height h, from the top and side drawings */
 const lerp=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){const [a,b]=[t[i-1],t[i]],f=(x-a[0])/(b[0]-a[0]);return a.slice(1).map((v,j)=>v+(b[j+1]-v)*f)}return t.at(-1).slice(1)};
 const Z=[[-72.4,52,-54],[-71.6,56.5,-57.5],[-69.5,59,-59.2],[-60.5,60.6,-60.2],[-40,61.4,-62.3],[21,61.2,-61.6],[45.1,60.6,-60.4],[48.6,60.2,-51.5],[51.3,59.9,-44],[53.5,59.7,-38.5],[56.5,59.4,-34.6],[62,59.1,-32.7],[73.2,57.6,-32.6],[75.6,56.4,-31.8],[77,54.4,-30],[77.8,52,-27.4]],
  H=[[-72.4,64.5],[-70.5,67],[-66,68.3],[-40,69.6],[-34,69.4],[20,68.3],[70,66.4],[74.5,65.2],[76.8,63],[77.8,60.4]];
 const ring=x=>{const [zl,zr]=lerp(Z,x),[h]=lerp(H,x),o=[],c=3.1,half=[[zl-16,h,0],[zl-9,h-.4],[zl-5,h-2],[zl-3.2,h-5],[zl-2,h-14],[zl-.4,h-24],[zl,h-32]],r=[[zr,h-32],[zr+.4,h-24],[zr+2,h-14],[zr+3.2,h-5],[zr+5,h-2],[zr+9,h-.4],[zr+16,h]];
  const a=Math.min(25.2,zl-17),b=Math.max(-25.2,zr+17),up=[...r.map(([z,y])=>[z,y]),[b,h],[Math.min(b+3,0),h-c],[Math.max(a-3,1),h-c],[a,h],...half.map(([z,y])=>[z,y])];
  for(const [z,y] of up)o.push([x,y,z]);for(const [z,y] of [...up].reverse())o.push([x,-y,z]);return o};
 const xs=[-72.4,-71.6,-70.5,-69.5,-66,-60.5,-50,-40,-35.1],xm=[-34.5,-20,0,21,35,45.1,46.8,48.6,50,51.3,53.5,55,56.5,59,62,70,73.2,74.5,75.6,76.4,77,77.8];
 const carbon=k.mat(BK,{roughness:.55,metalness:.2}),body=grp(root);
 at(body,skin(xs.map(ring),k.mat('#232628',{roughness:.6,metalness:.2})));at(body,skin(xm.map(ring),carbon));at(body,skin([-35.1,-34.5].map(x=>ring(x).map(([a,y,z])=>[a,y*.992,z*.992])),BK2));
 /* four pads with threaded holes, top and bottom */
 for(const [side,id] of [['top','mount'],['bottom','mountb']])for(const z of [43,-43]){const f=k.face(root,side,-54,side=='top'?67.1:-67.1,z),g=new T.Group,sy=side=='top'?1:-1,w=[[-14.5,-5.2],[-13,-5.6],[13.4,-5.4],[13.4,5.4],[-13,5.6],[-14.5,5.2]];/* rounded towards the lens */
  g.add(plate([[13.4,-5.4],[13.4,5.4],[-8,4.8],[-11.5,4],[-13.8,2],[-14.4,0],[-13.8,-2],[-11.5,-4],[-8,-4.8]],2.2,'#34393c'));for(const x of [-10+.6,9.7]){at(g,k.ring(3.3,1.9,.5,metal),x,0,2.1);at(g,k.cyl(1.9,.1,'#050606'),x,0,2.2)}part(id,at(f,g),{zoom:7})}
 /* ---- operator side: plate and media module ---- */
 const L=k.face(root,'left',0,0,60.4);at(L,plate(rr(104,117,6,17.7,0),4,carbon,[],.4),0,0,-3.8);for(const [x,y] of [[-29.2,-52.4],[61.4,-52.4],[61.4,52.1]])at(L,torx(),x,y,.2);
 const zf=x=>x<-34.5?76.7-(-34.5-x)*16.1/26:76.7+(x+34.5)*.034;
 {/* module outline seen from the side; the top step carries the viewfinder socket */
  const bx=57.4,mod=(x0,x1,y0,y1,n=8)=>{const R=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=zf(x),a=typeof y0=='function'?y0(x):y0,b=typeof y1=='function'?y1(x):y1,r=1.6;R.push([[x,b,59],[x,a,59],[x,a,z-r],[x,a+r*.3,z-r*.3],[x,a+r,z],[x,b-r,z],[x,b-r*.3,z-r*.3],[x,b,z-r]])}return skin(R,k.mat(PAN,{roughness:.5}))};
  const yt=x=>x<-34.5?31.1-(-34.5-x)*.28:31.1,yb=x=>x<-34.5?-46.3+(-34.5-x)*.33:-46.3;
  at(root,mod(-60.4,-34.5,yb,yt,6));at(root,mod(-34.5,12.5,yb,yt,3));at(root,mod(12.5,bx,-49.4,47.9,3));
  at(root,k.box(16.4,97.3,1.5,PAN),bx+8.2,-.75,60);const T0=k.box(16.6,6,18.6,k.mat(PAN,{roughness:.5}));at(root,T0,bx+8.1,44.9,69.9)}
 /* flat and slanted button faces. pixel positions of the drawing on p. 21 */
 const FL=grp(root,-34.5,0,76.72);FL.rotation.y=-.034;const SL=grp(root,-34.5,0,76.72);SL.rotation.y=-Math.atan2(16.1,26);const fx=px=>(px-525)/4.807,sx=px=>fx(px)/Math.cos(Math.atan2(16.1,26)),fy=py=>(502.5-py)/4.807;
 [['u1','1↑',440],['u2','2↓',498],['u3','3→',555]].forEach(([id,t,y])=>part(id,at(SL,btn(12.4,7.2,t,{led:-4,tx:1.4}),sx(460),fy(y)),{press:.5}));part('fn',at(SL,btn(12.4,7.2,'FN',{led:-4,tx:1.4}),sx(460),fy(613)),{press:.5});
 {const g=new T.Group;g.add(k.cyl(4.7,.4,'#0b0c0d'));g.add(k.cyl(4,1,'#33383b'));at(g,plate(rr(2.8,2.2,.3),.25,WH,[],.04),0,-.6,1);at(g,k.ring(1.15,.8,.25,WH),0,.7,.95);part('lock',at(SL,g,sx(472),fy(670)),{press:.5})}
 [['u4','4',440],['u5','5',498]].forEach(([id,t,y])=>part(id,at(FL,btn(12.4,7.2,t,{led:3.4,tx:-.8}),fx(586),fy(y)),{press:.5}));
 {const g=btn(12.4,7.2,'6',{led:3.4,tx:.2});at(g,wifi(3.6),-3.2,-1,1.35);part('u6',at(FL,g,fx(586),fy(555)),{press:.5})}
 {const g=new T.Group;g.add(k.ring(8.2,7.3,.6,'#0b0c0d'));at(g,k.cyl(7.2,1.5,'#a30a10'));at(g,k.text('REC',{h:3.9,color:'#ffffff'}),0,0,1.55);part('rec',at(FL,g,fx(591),fy(647)),{press:.6})}
 {const g=new T.Group;g.add(k.ring(2.7,2.1,.3,'#0b0c0d'));g.add(k.cyl(2.1,.35,'#cfd8da'));part('led',at(FL,g,fx(656),fy(674)))}
 at(FL,k.text('ARRI',{h:18,color:WH,w:700}),fx(757),fy(523),.15);at(FL,k.text('VF',{h:3.6,color:WH}),fx(780),fy(316),.15);
 for(const [a,b,c,d] of [[458,415,458,650],[590,415,590,610]])at(a<500?SL:FL,k.box(.35,(d-b)/4.807,.06,'#7b8386'),a<500?sx(a):fx(a),fy((b+d)/2),.02);
 /* viewfinder socket looks to the front, antenna socket looks up */
 {const g=new T.Group;g.add(k.cyl(6,1,dark));g.add(k.tube(5.8,5.6,3.6,3.2,metal));at(g,k.cyl(3.6,1.6,'#0b0c0d'));at(g,k.tube(1.9,1.9,1.2,2.8,gold));at(g,k.cyl(.45,2.6,gold));part('vf',at(k.face(root,'front',12.5,40,70.3),g),{az:-.55})}
 part('wifiant',at(k.face(root,'top',(931-690)/4.807,47.9,69),sma()),{az:-.4});
 /* media door: closed it forms the rear corner of the module. Hinge at the rear, next to the body. */
 mdoor=grp(root,74.6,0,61);{const g=new T.Group,h=90.6,y=-4.3,m=k.mat('#2b2f31',{roughness:.5});const a=plate(rr(16.2,h,1),1.6,m);at(g,a,-9,y,zf(66)-61-1.6);a.rotation.y=0;const r=plate(rr(18.6,h,1.2),1.6,m);r.rotation.y=Math.PI/2;at(g,r,-2.2,y,9.4);at(g,k.box(16,1.2,17,m),-9,y+h/2-.8,9);at(g,k.box(16,1.2,17,m),-9,y-h/2+.8,9);part('door',at(mdoor,g),{zoom:7,az:.5});
  const w=new T.Group;w.add(plate(rr(2.3,5.2,1.1),.4,'#58d06a'));w.rotation.y=Math.PI/2;part('medled',at(mdoor,w,-.7,-1.6,8.8),{n:[1,0,0]})}
 {/* sliding release across the door joint */const g=new T.Group;g.add(plate(rr(16.6,7.6,3),.5,'#0b0c0d'));at(g,plate(rr(8.6,6.4,2.6),2,'#454b4e'),-3.7,0,.3);for(const x of [-1.2,.2,1.6])at(g,k.box(.4,5,.5,'#15181a'),x-4,0,2.2);part('release',at(root,g,(982-690)/4.807-3.2,fy(327),zf(56)-.05))}
 {/* behind the door */const g=new T.Group;g.rotation.y=Math.PI/2;at(root,g,58.6,0,68);at(g,plate(rr(17,94,1),.8,'#101214'),0,-1.5,-.4);const c=new T.Group;at(c,k.frame(15,54,1.4,1.2,1,'#4a5053'));at(c,k.box(12.4,51.4,.6,'#030404'),0,0,.3);part('slot',at(g,c,0,7,.3));const u=new T.Group;at(u,k.frame(7.6,15.6,1.4,.9,.8,metal));at(u,k.box(5.8,13.8,.6,'#050606'),0,0,.2);at(u,k.box(2,12,1.1,'#e8e8e4'),1,0,.3);part('usb',at(g,u,2.4,-36,.3))}
 /* ---- rear ---- */
 const R=k.face(root,'rear',77.8,0,0),rx=px=>(px-574.5)/4.807,ry=py=>(488.5-py)/4.807;R.scale.x=1;
 /* on this face x runs to the right of someone standing behind the camera, which is towards the camera's right side */
 at(R,line(rr(79,118.5,6,rx(516),ry(489)),.45));const LB=(t,x,y,h=3.1)=>at(R,k.text(t,{h,color:WH}),rx(x),ry(y),.12);
 {const g=new T.Group;at(g,k.box(54.5,87.6,.15,'#050606'));for(let i=0;i<15;i++){const b=k.box(50,3.7,2.4,'#2a2e30');at(g,b,1.6,ry(260.5+i*28.57)-ry(460),.9);at(g,k.box(4,4.4,.8,'#1d2022'),-25,ry(260.5+i*28.57)-ry(460),.3)}part('outlet',at(R,g,rx(476),ry(460),.05),{zoom:8,n:[0,0,1]})}
 const six=ringPins(6,2.7),two=[[-.62,.62],[.62,-.62]],three=[[0,.9],[-.6,-.6],[.85,0]],seven=[[0,0],...ringPins(6,2.9)],ten=[[-.25,.25],[.25,-.25],...ringPins(8,2.75)];
 [['audio','AUDIO',285,7.2,six,241],['p12','12V',381,7.2,two,338],['rs','RS',478,7.2,three,434],['ext','EXT',583,9.2,seven,531],['eth','ETH',700,9.4,ten,646]].forEach(([id,t,y,r,p,ly])=>{part(id,at(R,lemo(r,p,{pr:p==two||p==three?.13:.065}),rx(647),ry(y)));if(t=='12V'){LB(t,623,ly,2.8);LB('max. 2A',666,ly+1,1.7)}else LB(t,647,ly)});
 {const g=new T.Group;at(g,plate(rr(28.5,7,3.4),.5,'#0b0c0d'));part('power',at(R,g,rx(405),ry(725)));const b=plate(rr(12,5.4,2.6),1.2,'#33383b');at(R,b,rx(424),ry(725),.3);k.part('power',b,{press:.4,zoom:4});const c=new T.Group;c.add(k.ring(1.7,1.3,.15,WH));at(c,k.box(.4,2,.2,WH),0,1.2,.05);at(b,c,0,0,1.25);part('bootled',at(R,k.cyl(1.1,.4,'#2f7dff'),rx(454),ry(725),.5));part('statled',at(R,k.cyl(2.3,.5,'#cfd8da'),rx(351),ry(725),.5))}
 /* angled strip at the right rear corner: 24 degrees */
 const A=grp(root,50.9,0,-45.9);A.rotation.y=Math.PI/2+Math.atan2(52,117);
 const Y=py=>ry(py);part('radioant',at(A,sma(10),0,Y(238),.2));part('tc',at(A,lemo(7,ringPins(5,2.4),{}),0,Y(326),.2));part('sdi1',at(A,bnc(10.2),0,Y(420),.2));part('sdi2',at(A,bnc(10.2),0,Y(514),.2));part('sync',at(A,bnc(10.2),0,Y(606),.2));
 {const g=lemo(10.6,[],{h:5,in:1.2});for(const [x,y] of ringPins(8,2.36,.9,-1))at(g,k.cyl(.8,3,gold,{seg:12}),x*5.3,y*5.3,1.2);part('bat',at(A,g,0,Y(714),.2))}
 for(const [x,y] of [[8.6,280],[-9.4,466],[8.6,653]])at(A,torx(1.7),x,Y(y),.1);
 /* labels of the strip are on the wall that faces the camera's right side */
 const W=k.face(root,'right',0,0,-32.75);[['TC',326,64.5],['SDI 1',420,68],['SDI 2',514,68],['SYNC\nIN',606,68],['BAT',714,65.5]].forEach(([t,y,x])=>at(W,k.text(t,{h:2.7,color:WH}),-x,Y(y),.15));
 /* ---- camera right ---- */
 const G=k.face(root,'right',0,0,-61.9),gx=px=>(px-683)/4.807,gy=py=>(524.5-py)/4.807;/* x of this face runs to the front */
 {const g=grp(G,gx(681),gy(526),0);g.rotation.y=.008;at(g,plate(rr(68.6,122.4,4),1,'#2a2e30',[rr(61.4,99.6,2)],.3));at(g,k.box(61.4,99.6,.1,'#030404'),0,0,.06);for(const y of [24.6,-24.6])at(g,k.ring(23,22.3,.25,'#3a3f42'),2,y,.1);const f=new T.Group;for(let i=0;i<17;i++){const y=gy(299+i*28.8)-gy(526);at(f,k.box(48.6,3.9,1.4,'#2f3436'),3.3,y,.8);at(f,k.box(5,4.4,.7,'#1d2022'),-24.4,y,.5);at(f,k.box(3.4,1.6,.7,'#1d2022'),28.6,y-1.4,.5)}part('intake',at(g,f),{zoom:9,n:[0,0,1]});for(const [x,y] of [[541,264],[827,257],[541,784],[827,793]])at(g,torx(),gx(x)-gx(681),gy(y)-gy(526),1)}
 const N=grp(root,-54,0,-61.3);N.rotation.y=Math.PI+.055;const nx=px=>gx(px)-54;/* front block, slightly turned in */
 {const g=new T.Group;at(g,k.ring(1.9,1.55,.12,WH));at(g,k.box(.4,7,.12,WH));part('plane',at(N,g,nx(915),gy(315),.35))}
 {const g=new T.Group;at(g,plate(rr(19.8,84.2,7),.7,'#0f1112'));at(g,line(rr(15.4,79,5),.35,'#4a5053'),0,0,.7);const a=k.text('ALEXA',{h:9.5,color:WH}),b=k.text('MINI LF',{h:5,color:WH});a.rotation.z=b.rotation.z=-Math.PI/2;at(g,a,0,17,.8);at(g,b,0,-18.5,.8);at(g,wifi(4.6),0,-37.6,.8);part('wifiint',at(N,g,nx(943),gy(540),.25),{zoom:7,at:[0,-36,1]})}
 /* ---- front ---- */
 const F=k.face(root,'front',-72.4,0,0),qx=px=>(px-490)/4.807,qy=py=>(503-py)/4.807;/* x of this face runs to the camera's left */
 {const o=[];const C=[[313,300],[330,278],[350,275],[630,275],[652,278],[668,300],[675,320],[700,400],[718,455],[718,551],[700,606],[675,686],[668,706],[650,718],[330,718],[313,706],[306,686],[281,606],[263,551],[263,455],[281,400],[306,320]];for(const [x,y] of C)o.push([qx(x),qy(y)]);at(F,plate(o,3,'#1a1c1e'))}
 for(const [x,y] of [[300,272],[680,272],[300,733],[680,733]])at(F,torx(2.9),qx(x),qy(y),0);
 for(const [id,x] of [['micr',232],['micl',747]]){const g=new T.Group;g.add(k.ring(1.6,.8,.5,metal));g.add(k.cyl(.8,.1,'#000000'));part(id,at(F,g,qx(x),qy(290),-.1+(x<300?-.6:-.3)))}
 /* lens mount */
 const M=grp(F,0,0,2.8);{const g=new T.Group;at(g,k.tube(46.5,45.5,31,4.4,'#1f2224'));at(g,k.tube(45,45,31,9.1,'#26292b'),0,0,4.1);at(g,k.ring(33.6,31,17.2,k.mat('#cfd4d5',{metalness:.85,roughness:.25})),0,0,4.4);for(const [x,y] of [[360,325],[620,325],[360,670],[620,670]]){const q=new T.Group;q.add(k.cyl(5.2,5,'#1f2224'));q.add(k.ring(2.7,1.2,5.6,metal));q.add(k.cyl(1.2,5.2,'#050606',{seg:6}));at(g,q,qx(x),qy(y))}part('mount1',at(M,g),{zoom:11});
  const b=new T.Group;at(b,k.tube(43.2,42.6,38.5,9,'#1c1e20'));at(b,k.ring(38.5,33.6,6.6,'#24282a'));/* four blue levers */
  const lev=[[492,292],[540,292],[560,279],[573,258],[585,232],[592,221],[601,218],[611,223],[613,233],[606,246],[590,262],[581,280],[582,300],[579,315],[572,326],[556,318],[535,312],[492,312]].map(([x,y])=>[qx(x),qy(y)]);
  for(const a of [0,90,180]){const q=grp(b);q.rotation.z=a*Math.PI/180;at(q,plate(lev,2.4,k.mat(BLU,{metalness:.35,roughness:.4}),[],.6),0,0,8.6);const tip=plate(rr(6.4,17,3),6.5,k.mat(BLU,{metalness:.35,roughness:.4}),[],.8);tip.rotation.z=-.43;at(q,tip,qx(596),qy(240),9.4)}
  for(const [x,y] of [[390,358],[590,358],[327,442],[655,442],[327,562],[655,562],[402,654],[577,654]])at(b,torx(1.6),qx(x),qy(y),6.4);
  part('bayonet',at(M,b,0,0,13),{zoom:9,at:[qx(530),qy(303),10]})}
 /* printed around the ring, right of the top (drawings of the top and the right side) */
 [...'LPL LENSES ONLY'].forEach((c,i)=>{if(c==' ')return;const a=(59-i*54/14)*Math.PI/180,q=k.text(c,{h:3.6,color:WH}),m4=new T.Matrix4().makeBasis(new T.Vector3(0,Math.sin(a),Math.cos(a)),new T.Vector3(1,0,0),new T.Vector3(0,Math.cos(a),-Math.sin(a)));q.quaternion.setFromRotationMatrix(m4);at(root,q,-93.6,Math.cos(a)*43.6,-Math.sin(a)*43.6)});
 {const g=new T.Group;at(g,plate(rr(14.4,4.8,2.4),1,'#0b0c0d'));for(let i=0;i<4;i++)at(g,k.cyl(.95,1.5,gold),(i-1.5)*3.05,0,.2);part('lds',at(M,g,0,qy(340),19.2))}
 at(M,k.cyl(1.7,3,metal),qx(613),qy(379),19);
 /* inside the mount */
 at(F,k.cyl(31,.6,'#0a0b0c'),0,0,1);at(F,k.ring(30.6,24.5,12,'#0d0f10'),0,0,1);{const c=[[382,440],[402,420],[578,420],[602,440],[602,570],[580,590],[404,590],[382,570]].map(([x,y])=>[qx(x),qy(y)]);const g=new T.Group;at(g,plate(c,1.4,'#1b1e20'));at(g,plate(rr(36.7,25.54,.4),.3,k.mat('#17323a',{metalness:.5,roughness:.15})),qx(492),qy(505)+.3,1.4);part('sensor',at(F,g,0,0,1.8),{zoom:7})}
 /* LBUS block hangs on the side of the mount, socket downwards */
 {const g=new T.Group;at(g,plate(rr(14.5,32,1.5),13.4,'#1f2224'),0,0,-6.7);const c=lemo(6.8,[[-.65,.65],[-.65,-.65],[.65,-.65],[.65,.65]],{key:1.57,h:3.6,pr:.09});c.rotation.x=Math.PI/2;at(g,c,0,-16,0);part('lbus',at(F,g,qx(222),qy(499),11.4),{el:-.25,at:[0,-18,0],n:[0,0,1]});at(F,k.box(12,18,8,'#1c1e20'),qx(262),qy(499),9)}
 /* ---- labels under the camera ---- */
 const B=k.face(root,'bottom',12,-65.75,0);B.rotation.order='ZXY';B.rotation.z=.03;/* x to the rear, y to the camera's left */
 {const g=new T.Group;at(g,plate(rr(82.7,6.7,1.4),.3,'#d7dbdc',[],.05));at(g,k.text('Made in\nGermany',{h:1.7,color:'#17191b'}),32,0,.35);part('idlabel',at(B,g,-.4,-(541.5-465)/4.807*-1+0,.1),{zoom:7})}
 {const g=new T.Group;at(g,plate(rr(82.7,32,1.4),.3,'#d7dbdc',[],.05));at(g,k.text('ALEXA MINI LF',{h:2.6,color:'#17191b',align:'left'}),-39,12.5,.35);at(g,k.text('10.5 - 34 V\nmax. 290 W',{h:1.9,color:'#17191b',align:'right'}),39.5,12,.35);part('certlabel',at(B,g,-.4,-4,.1),{zoom:7})}
}

/* ================= MVF-2 =================
   Length and width from the top view on p. 27, monitor from p. 29. Scale from the 4 inch, 800 x 480 screen (87.1 mm wide). Heights and slopes away from the monitor are read from the perspective drawing. */
let flip;
function mvf(k){const Q=tools(k,1/13),{T,root,metal,dark,gold,at,grp,skin,rr,plate,line,torx,btn}=Q,part=(id,o,q={})=>k.part(id,o,{zoom:5,...q}),X=px=>-(px-440)/3.86,Zt=py=>(1013-py)/3.86,m=k.mat('#232628',{roughness:.6}),m2=k.mat('#2b2f31',{roughness:.55});
 /* body as cross-sections along x: [x, left z, right z at the top, right z at the bottom, half height] */
 const sec=([x,zl,zt,zb,h,sl=0])=>{const r=3;return [[x,h-r,zl],[x,h,zl-r],[x,h,zt+sl+r],[x,h-r,zt+sl],[x,h-4-sl*.75,zt],[x,-h+6,zb],[x,-h+r,zb+4],[x,-h,zb+4+r],[x,-h,zl-r],[x,-h+r,zl]]};
 at(root,skin([[X(805),36,9,14,24,12],[X(792),44,2,10,30,16],[X(760),46.6,-8,-3,35,20],[X(560),46.6,-9.5,-5,36,20],[X(530),46.6,-10.5,-6,36,20]].map(sec).reverse().map(r=>r).reverse(),m));
 at(root,skin([[X(530),46.6,-10.5,-6,36,20],[X(505),46.6,-24,-20,36.4,4]].map(sec),m));at(root,skin([[X(505),46.6,-29,-26,36.4],[X(330),46.6,-29.5,-26,36.4]].map(sec),m));at(root,skin([[X(330),46,-29,-26,35],[X(302),40,-27,-24,31]].map(sec),m2));
 const U=k.face(root,'top',0,36.4,0),D=k.face(root,'bottom',0,-36,0);/* U: x rear, y = -z. D: x rear, y = z */
 const tp=(o,px,py,h=0)=>at(U,o,X(px),-Zt(py),h);
 tp(plate(rr(36.8,20.5,2),.3,'#191b1d',[],.05),433,906);tp(plate(rr(36.8,20.5,2),.3,'#191b1d',[],.05),433,1002);
 const rot=(g,t,h,z)=>{const q=k.text(t,{h,color:WH});at(g,q,0,0,z);q.rotation.z=Math.PI/2;return q};
 const vb=(w,h,t,o={})=>{const g=new T.Group;at(g,plate(rr(w+1.4,h+1.4,2.6),.35,'#0b0c0d',[],.05));at(g,plate(rr(w,h,2.2),1.2,'#34393c',[],.3),0,0,.2);if(t)rot(g,t,o.h||3.2,1.45);return g};
 {const g=vb(9.4,8,'');at(g,k.ring(1.9,1.4,.2,WH),.3,.3,1.35);const q=k.box(.6,2.2,.2,WH);at(g,q,-1.4,-1.6,1.45);q.rotation.z=-.7;part('zoom',tp(g,399,905,.2),{press:.5})}part('exp',tp(vb(9.4,8.6,'EXP',{h:3.3}),468,905,.2),{press:.5});tp(k.box(1.6,8,.8,'#0b0c0d'),434,888,.3);
 {const g=new T.Group;g.add(k.ring(7.4,6.6,.5,'#0b0c0d'));g.add(k.cyl(6.5,1.3,'#a30a10'));rot(g,'REC',3.5,1.35);part('vrec',tp(g,432,999,.2),{press:.5})}
 /* front group of buttons, on the slope towards the camera's right */
 const E=grp(root,0,36,0),sl=Math.atan2(15,20);{const S=grp(root,0,27.4,0);const f=grp(S,X(640),0,0);f.rotation.order='YXZ';f.rotation.x=-Math.PI/2;/* flat pad, height checked against the perspective drawing */
  const pd=(o,px,py,h=0)=>at(f,o,X(px)-X(640),-Zt(py),h);pd(plate([[-39,-2],[33,-2],[38,3],[38,31],[33,33],[-39,33]].map(([x,y])=>[x,-33+y-4]),9.4,m2,[],.8),640,1013,0);const h0=9.4;
  pd(plate(rr(54,26.5,2),.3,'#191b1d',[],.05),638,938,h0);
  {const g=vb(7,12.4,'');const t=plate([[-1.8,-2],[1.8,-2],[0,2]],.25,WH,[],.03);at(g,t,0,0,1.35);t.rotation.z=Math.PI/2+Math.PI;part('play',pd(g,564,938,h0+.2),{press:.5})}
  part('vf2',pd(vb(7,12.4,'VF2'),613,938,h0+.2),{press:.5});part('vf1',pd(vb(7,12.4,'VF1'),663,938,h0+.2),{press:.5});
  {const g=vb(6.8,6.8,'');at(g,plate(rr(3.8,3.8,1),.3,'#5d6467',[],.05),0,0,1.3);part('set',pd(g,715,911,h0+.2),{press:.5})}
  {const g=new T.Group;at(g,plate(rr(11.4,11.4,1.4),.4,'#0b0c0d'));const w=k.wheel(4.6,6);w.rotation.z=Math.PI/2*0;at(g,w,0,0,-1.6);part('wheel',pd(g,716,967,h0+.2))}
  {const g=new T.Group;at(g,plate(rr(5,9.4,2.3),.4,'#0b0c0d'));at(g,plate(rr(4,4.6,1.6),1.6,'#c9ced0'),0,1.6,.2);part('vlock',pd(g,520,944,h0+.2))}
  const Q0=grp(root,X(668),23.2,-1.3);Q0.rotation.order='YXZ';Q0.rotation.y=Math.PI;Q0.rotation.x=-.857;at(Q0,k.text('MVF-2',{h:6.4,color:WH}),0,0,.2);}
 /* eyepiece: ring with knurl, cup */
 const O=k.face(root,'rear',X(302),0,0);at(O,k.cyl(25,3,'#141618'));at(O,k.cyl(26,8,m2),0,0,2);
 {const g=new T.Group;at(g,k.cyl(27.4,16.4,'#121415'));for(let r=0;r<6;r++)for(let i=0;i<44;i++){const a=i/44*Math.PI*2,b=k.box(2.2,1.3,2,'#2f3436');b.castShadow=false;b.position.set(Math.cos(a)*27.8,Math.sin(a)*27.8,1.6+r*2.65);b.rotation.z=a+Math.PI/2;g.add(b)}part('diopter',at(O,g,0,0,1.6),{zoom:8,az:.6})}
 at(O,k.cyl(26.8,17,m2),0,0,18);for(let i=0;i<8;i++){const a=i*Math.PI/4,q=k.cyl(1.2,.6,metal);at(O,q,Math.cos(a)*26.8,Math.sin(a)*26.8,29);q.rotation.set(0,Math.PI/2,0);q.rotation.order='ZYX';q.rotation.z=a}
 {const c=new T.Group,n=40,R0=[],R1=[],I0=[],I1=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,co=Math.cos(a),si=Math.sin(a),f=(1-co)/2;/* wide side to the camera's left */R0.push([35,si*26.5,co*26.5]);I0.push([35.2,si*17,co*17]);const d=38+f*30*0+(1+co)/2*0+((1-co)/2)*0+(co>0?co*-2:0)+(co<0?-co*30:0);R1.push([38+(-co+1)*14.5,si*(29+Math.abs(si)*1),co*33]);I1.push([38.6+(-co+1)*14.5,si*27.2,co*31])}
  const wall=(A,B,mt)=>{const ix=[];for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(i,i+n,j,j,i+n,j+n)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([...A,...B].flat(),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};const rb=k.mat('#101213',{roughness:.95});
  c.add(wall(R0,R1,rb));c.add(wall(R1,I1,rb));c.add(wall(I1,I0,rb));at(root,c,X(302),0,0);
  const e=new T.Group;at(e,k.ring(17.4,11.4,1.2,'#1b1e20'));at(e,k.cyl(11.4,.8,k.mat('#1c2f3b',{metalness:.6,roughness:.08})));part('evf',at(O,e,0,0,35.2),{zoom:6});const p=new T.Group;p.add(plate(rr(7,2.4,1),1,'#3b1216'));part('prox',at(O,p,0,12.6,36))}
 /* dovetail with lever, at the camera's right */
 {const g=new T.Group;at(g,k.box(26,14,14,'#2f3436'),0,0,0);const f=k.face(g,'right',0,0,-7);at(f,plate([[-13.5,-16],[13.5,-16],[13.5,13],[11,16],[-11,16],[-13.5,13]],8,'#3a4043'));for(const [x,y] of [[-7,11],[7,11],[0,-12]])at(f,torx(2.3),x,y,8);at(f,k.ring(4.2,3.4,.4,metal),-5,1,8);const l=plate([[0,-2],[24,-6],[31,-6],[31,-1],[24,-1],[0,3]],3,k.mat('#8f9698',{metalness:.7,roughness:.35}));at(f,l,12,-2,3);part('dove',at(root,g,X(434),6,Zt(1100)-6),{zoom:7,n:[0,0,-1]})}
 /* underside, positions from the lower view on p. 27 */
 const bz=py=>(py-1588)/3.86,bp=(o,px,py,h=0)=>at(D,o,X(px),bz(py),h);
 {const g=new T.Group;g.add(k.ring(4.4,2.4,1,metal));g.add(k.cyl(2.4,.2,'#000000'));part('phones',bp(g,488,1717,.2),{el:-.6})}
 {const g=new T.Group;g.add(k.cyl(7.6,.4,'#0b0c0d'));g.add(k.tube(5.8,5.6,3.6,3.2,metal));at(g,k.cyl(3.6,1.6,'#0b0c0d'));at(g,k.tube(1.9,1.9,1.2,2.8,gold));at(g,k.cyl(.45,2.6,gold));part('vfin',bp(g,553,1655,.1))}
 {const g=new T.Group;g.add(plate(rr(28.6,21,2),.8,'#1b1e20'));at(g,k.ring(4,3.5,.2,'#8f9698'),8.4,0,.8);at(g,k.text('!',{h:4,color:WH}),8.4,0,.9);at(g,torx(1.7),-11,0,.7);part('service',bp(g,678,1647,-.2))}
 {const g=new T.Group;g.add(plate(rr(47.8,8.8,1.2),.4,'#cfd4d5',[],.05));at(g,k.text('Made in Germany',{h:2,color:'#17191b'}),-12,-1.6,.45);part('plabel',bp(g,676,1725,.1))}
 part('tallyt',at(root,plate(rr(14,5,1.5),3,k.mat('#8f1f22',{roughness:.3})),X(765),34.6,Zt(850)-2)).rotation.x=-Math.PI/2;part('tallyb',at(root,plate(rr(14,5,1.5),3,k.mat('#8f1f22',{roughness:.3})),X(765),-34.6,Zt(850)-2)).rotation.x=Math.PI/2;
 /* bracket at the front that carries the monitor hinge */
 const hx=X(790)-1;at(root,k.box(7,46,16,'#2f3436'),hx-1.5,0,47);
 /* monitor: origin on the hinge. Closed, the screen faces the body. */
 flip=grp(root,hx+1,0,54);{const w=118,h=74.5,c=w/2+4,d=9.6,g=grp(flip,c,0,-7),out=k.face(g,'left',0,0,d),scr=k.face(g,'right',0,0,0),cn=(a,b)=>[[-a+2,-b],[a-2,-b],[a,-b+3],[a-1,-b+11],[a-1,b-11],[a,b-3],[a-2,b],[-a+2,b],[-a,b-3],[-a+1,b-11],[-a+1,-b+11],[-a,-b+3]];
  at(g,plate(cn(w/2,h/2),d,m,[],1));const cov=plate([[-49,-14],[-49,14],[-29,28],[46,28],[50,24],[50,-24],[46,-28],[-29,-28]],1,'#2d3133');part('flipm',at(out,cov,0,0,0),{zoom:9,n:[0,0,1],at:[-36,-18,1]});at(out,k.text('ARRI',{h:15,color:WH,w:700}),-20,1.4,1.1);for(const x of [-53.4,53.4])for(const y of [-32,32])at(out,torx(2),x,y,-.2);
  {const j=new T.Group;j.add(k.ring(14.2,13,1.2,'#0b0c0d'));j.add(k.cyl(12.8,1.4,'#1c1f21'));for(let i=0;i<30;i++){const a=i/30*Math.PI*2,b=k.box(5.4,1.2,1,'#4a5053');b.position.set(Math.cos(a)*9.2,Math.sin(a)*9.2,1.7);b.rotation.z=a;j.add(b)}j.add(k.cyl(5,2,'#33383b'));part('jog',at(out,j,29.4,1.2,1),{turn:1})}
  at(scr,k.box(108,66,.3,'#050606'),0,0,.1);part('screen',at(scr,k.screen(87.1,52.3,800,home),-4.6,0,.4),{zoom:8,n:[0,0,1]});
  /* edge buttons: three above, three below, two at the free end */
  const eb=(L=10.4)=>plate(rr(L,3.8,1.6),1.8,'#4b5154',[],.4);const tf=k.face(g,'top',0,h/2-.6,d/2),bf=k.face(g,'bottom',0,-h/2+.6,d/2),rf=k.face(g,'rear',w/2-1.2,0,d/2);for(const x of [-28.2,2.7,33.8]){part('sup',at(tf,eb(),-x,0,0),{press:.5});part('slo',at(bf,eb(),-x,0,0),{press:.5})}
  const e1=eb(),e2=eb();e1.rotation.z=e2.rotation.z=Math.PI/2;part('bhome',at(rf,e1,0,13.7,0),{press:.5});part('bmenu',at(rf,e2,0,-13.7,0),{press:.5});}
}

/* ================= CCM-1 =================
   Front and rear drawings on p. 31, scale from the 142 mm wide screen (4.12 pixels per mm). The manual gives no depth. */
const nocol=(Q,k,y,z)=>{for(const [s,q] of [['left',z],['right',-z]]){const f=k.face(Q.root,s,0,y,z),g=new k.T.Group;g.add(Q.plate(Q.rr(78,9,2),.6,'#eceeed',[],.1));Q.at(g,k.text('Colours not confirmed',{h:5,color:'#17191b'}),0,0,.75);f.add(g)}};
function ccm(k){const Q=tools(k,1/18),{T,root,metal,dark,gold,at,grp,rr,plate,torx,lemo,bnc,line}=Q,part=(id,o,q={})=>k.part(id,o,{zoom:5.5,...q}),x=px=>(px-444)/4.12,y=py=>(286-py)/4.12,yr=py=>(1589-py)/4.12,DP=14;
 at(root,plate(rr(174.5,112,5),DP,'#3e3f3f',[],1.4),0,0,-DP);const F=k.face(root,'left',0,0,0),R=k.face(root,'right',0,0,-DP);
 at(F,plate([[x(92),y(62)],[x(797),y(62)],[x(797),y(509)],[x(92),y(509)],[x(92),y(470)],[x(115),y(447)],[x(115),y(212)],[x(92),y(192)]],.5,'#0b0c0d',[],.1),0,0,-.1);
 part('cdisp',at(F,k.screen(142,88.7,960,(g,w,h)=>{g.fillStyle='#12181b';g.fillRect(0,0,w,h);g.fillStyle='#8fa0a3';g.textAlign='center';g.font='30px Barlow,Arial';g.fillText('The manual shows this screen without a picture.',w/2,h/2)}),x(458),y(284),.6),{zoom:11});
 const lb=k.text('CCM-1',{h:4,color:WH});lb.rotation.z=Math.PI/2;at(F,lb,x(116),y(130),.6);at(F,k.text('ARRI',{h:5,color:WH,w:700}),x(442),y(488),.6);
 const sb=t=>{const g=new T.Group;g.add(plate(rr(4.4,6.2,1),1.4,'#505151',[],.3));const q=k.text(t,{h:t.length>1?1.7:3,color:WH});q.rotation.z=Math.PI/2;at(g,q,0,0,1.45);return g};part('cmenu',at(F,sb('MENU'),x(96),y(244),0),{press:.5});[287,330,373,416].forEach((p,i)=>part('cuser',at(F,sb(String(i+1)),x(96),y(p),0),{press:.5}));
 /* rear, x as in the drawing */
 at(R,plate([[x(145),yr(1450)],[x(159),yr(1436)],[x(702),yr(1436)],[x(716),yr(1450)],[x(716),yr(1683)],[x(702),yr(1697)],[x(159),yr(1697)],[x(145),yr(1683)]],9,'#363737',[],1.2));
 {const f=new T.Group;for(let i=0;i<24;i++)at(f,k.box(2,51,1.2,'#484949'),x(315+i*15.6),yr(1542),9.2);for(let i=0;i<8;i++)at(f,k.box(2,22.4,1.2,'#484949'),x(191+i*15.5),yr(1601),9.2);at(R,f)}
 {const g=new T.Group;g.add(plate(rr(35.7,21,2),1,'#484949'));const w=(L,x0,y0,a)=>{const b=k.box(L,.35,.1,WH);b.rotation.z=a;at(g,b,x0,y0,1.05)};w(9,0,0,0);w(2.6,-.6,.9,.8);w(2.6,1.2,-.9,-.8);w(2,1.2,1.85,0);w(2,3,-1.85,0);at(g,k.cyl(.9,.12,WH),-4.6,0,1);at(g,k.cyl(.6,.12,WH),2.4,1.85,1);at(g,k.box(1.1,1.1,.12,WH),4.3,-1.85,1.05);part('cusbc',at(R,g,x(220),yr(1501),8.8))}
 at(R,k.text('SMALLHD',{h:4.4,color:WH}),x(204),yr(1403),.1);
 const rb=(id,px,py,mk)=>{const g=new T.Group;g.add(plate(rr(8.8,8.8,1.6),.4,'#0b0c0d'));at(g,plate(rr(6.6,6.6,1.4),1.6,'#505151'));mk(g);part(id,at(R,g,x(px),yr(py),0),{press:.5})};
 rb('cpower',613,1403,g=>{at(g,k.ring(1.8,1.4,.15,WH),0,0,1.6);at(g,k.box(.4,2,.2,WH),0,1,1.7)});rb('cback',675,1403,g=>{at(g,k.box(4,.4,.1,WH),0,0,1.75);for(const q of [-1,1]){const b=k.box(1.9,.4,.1,WH);b.rotation.z=q*-.75;at(g,b,1.4,q*.62,1.75)}});rb('cjoy',735,1403,g=>{at(g,k.cyl(2.6,1.4,'#222323'),0,0,1.6);at(g,k.cyl(1.7,1.8,'#5c5d5d'),0,0,1.8)});
 {const g=new T.Group;g.add(plate(rr(11.4,9.8,2),.4,'#0b0c0d'));at(g,plate(rr(5.6,7.8,1.4),1.6,'#c9ced0'),1.9,0,.2);part('clock',at(R,g,x(748),yr(1464)))}
 /* step in the right edge of the back */
 at(R,line([[x(803),yr(1494)],[x(797),yr(1504)],[x(793),yr(1513)],[x(746),yr(1513)],[x(741),yr(1519)],[x(741),yr(1747)],[x(746),yr(1753)],[x(780),yr(1753)],[x(789),yr(1763)],[x(803),yr(1786)]],.4,'#0a0b0c'),0,0,.02);
 /* pin-lock points */
 const pl=()=>{const g=new T.Group;g.add(k.cyl(2.7,.3,metal));g.add(k.cyl(1.9,.4,'#050606'));for(const q of [-5,5])at(g,k.cyl(1.4,.35,'#050606'),q,0,.1);return g};
 for(const [side,px,py,xx,yy] of [['top',0,0,0,56],['bottom',0,0,0,-56]])part('cpin',at(k.face(root,side,0,yy,-DP/2),pl(),0,0,-.1));part('cpin',at(k.face(root,'rear',87.2,0,-DP/2),pl(),0,-.2,-.1));
 {const g=new T.Group;at(g,plate(rr(17.4,16.4,1.4),3,'#484949'));const q=pl();at(g,q,0,3.4,3);part('cpin',at(R,g,x(444),yr(1786),0))}
 for(const [px,py,w,h] of [[444,1376,20.4,8.6],[102,1589,8.6,20.2]])at(R,plate(rr(w,h,1.2),.8,'#484949'),x(px),yr(py),0);
 /* connectors point down from the lower edge of the rear block */
 const C=k.face(root,'bottom',0,yr(1697),-DP-5),cx=px=>-x(px);const lab=(t,px,s)=>{at(R,k.text(t,{h:3,color:WH}),x(px),yr(1668),9.15);if(s)at(R,k.text(s,{h:1.7,color:WH}),x(px),yr(1682),9.15)};
 {const g=new T.Group;g.add(k.cyl(4.8,1,dark));g.add(k.tube(4.2,4.2,2.6,3.6,metal));at(g,k.cyl(.5,2.6,gold));part('cvf',at(C,g,cx(201),0,0),{el:-.45});lab('VF',201)}
 part('cpwr',at(C,lemo(5,[[0,.9],[-.6,-.6],[.85,0]],{pr:.13}),cx(278)),{el:-.45});lab('PWR IN',278,'10-34 VDC 2.0 A');part('csdi',at(C,bnc(),cx(355)),{el:-.45});lab('SDI',355,'IN');part('csdio',at(C,bnc(),cx(532)),{el:-.45});lab('SDI',532,'IN/OUT');
 {const g=new T.Group;g.add(k.ring(3.6,1.8,.8,metal));g.add(k.cyl(1.8,.1,'#000000'));part('cphones',at(C,g,cx(597)),{el:-.45});at(R,k.ring(1.7,1.35,.1,WH),x(597),yr(1671),9.1);for(const q of [-1,1])at(R,k.box(.9,1.5,.12,WH),x(597)+q*1.7,yr(1681),9.15)}part('cusb',at(C,lemo(5,ringPins(5,2.4),{}),cx(660)),{el:-.45});lab('USB',660);
 nocol(Q,k,65,-7);
}
return {build(k,id){id=='mvf'?mvf(k):id=='ccm'?ccm(k):camera(k)},door:o=>{if(mdoor)mdoor.rotation.y=o*1.75},flip:o=>{if(flip)flip.rotation.y=-o*1.7}}})();
