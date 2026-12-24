/* ALEXA 35, MVF-2 and CCM-1. All sizes in millimetres; the root group scales them (1 unit = 18 mm for the camera).
   Camera: measured from ARRI's own size drawings on page 121 of the ALEXA 35 manual SUP 1.1 (187.4 long with the LPL mount, 152.27 wide, 147 high). */
const A35=(()=>{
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
/* HOME screen of the MVF-2, after the picture on p. 26 */
const home=(g,w,h,s)=>{const V=s?.V||{fps:'24.000',tc:'02:48:24:15',prate:'23.976p',shutter:'172.8°',ei:'800',nd:'0.6',wb:'5600',codec:'ARRIRAW',smode:'4K 16:9',res:'4K (4096 x 2304)',look:'Default',texture:'K445 Default'},u=w/800,F='"Barlow",Arial',wb=String(V.wb).split('/'),tx=(t,x,y,z,c,al='left',b=400)=>{g.font=`${b} ${z*u}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='top';g.fillText(t,x*u,y*u)};g.fillStyle='#fff';g.fillRect(0,0,w,h);
 [['FPS',V.fps,0,0],['TC',V.tc,268,0],['SHUTTER',V.shutter,535,0],['EI',V.ei,0,360],['ND',V.nd,268,360],['WB',wb[0],535,360]].forEach(([l,v,x,y])=>{g.fillStyle='#262626';g.fillRect(x*u,y*u,265*u,120*u);tx(l,x+8,y+8,25,'#fff');tx(v,x+132,y+44,l=='TC'?40:50,'#fff','center',600)});tx('@'+V.prate.replace('p',''),525,8,25,'#fff','right');tx('T 2.8 3/10',257,368,25,'#fff','right');tx(wb[1]||'+0.0',724,400,24,'#fff','left',600);
 const c=s?.rec?'#e2231a':'#22a94f';g.fillStyle=c;g.beginPath();g.arc(40*u,160*u,30*u,0,7);g.fill();tx(s?.rec?'REC':'STBY',80,142,37,c,'left',600);g.fillStyle='#e5352b';g.fillRect(10*u,215*u,37*u,26*u);
 [V.codec.replace('Apple ',''),V.smode,V.res.replace(' x ','x')].forEach((t,i)=>tx(t,275,134+i*31,27,'#222'));
 [['MEDIA','0:11:35',8,95,255],['REC',V.codec=='ARRIRAW'?'ARRIRAW':'LogC4',8,95,285],['LOOK',V.look,8,95,315],['BAT','100% 34%',275,346,255],['PWR','87%',275,346,285],['TEXT.',V.texture,275,346,315],['REEL','A_0004',540,610,255],['CLIP','C007',540,610,285],['DUR','00:13',540,610,315]].forEach(([a,b,x,q,y])=>{tx(a,x,y,27,'#a0a0a0');tx(b,q,y,27,'#222')});
 [[130,56],[153,122],[177,56],[200,122]].forEach(([y,l],i)=>{g.fillStyle='#22a94f';g.fillRect(535*u,y*u,l*u,16*u);g.strokeStyle='#222';g.lineWidth=2*u;g.strokeRect(535*u,y*u,154*u,16*u);[[71,'#222'],[78,'#222'],[115,'#222'],[128,'#f5b400'],[140,'#e2231a']].forEach(([x,c])=>{g.fillStyle=c;g.fillRect((535+x)*u,y*u,2*u,16*u)});tx(i+1,521,y-1,18,'#222')});
 tx('LDS×',704,184,19,'#222','left',700);tx('GEN',712,234,19,'#222','left',700);tx('Y7',718,330,19,'#222','left',700)};

/* ================= camera =================
   m = millimetres behind the front face of the lens mount; x = m - 93.7. y 0 = lens axis = middle of the height. z to the camera's left. */
let mdoor;
function camera(k){const Q=tools(k,1/18),{T,root,metal,dark,at,grp,skin,rr,plate,line,torx,lemo,sma,bnc,wifi}=Q,part=(id,o,q={})=>k.part(id,o,{zoom:4.5,...q}),X=m=>m-93.7;
 const SH='#2c2b29',body=k.mat(SH,{roughness:.62,metalness:.15}),body2=k.mat('#262523',{roughness:.62,metalness:.15}),blk='#0e0f10',silver=k.mat('#b4b8b9',{metalness:.75,roughness:.35}),red=k.mat('#a3141a',{roughness:.45}),OUT='#9fb6bf';
 const lerp=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){const [a,b]=[t[i-1],t[i]],f=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*f}return t.at(-1)[1]};
 /* solid with a flat outline seen from above: pts = [[m,z],...] */
 const prism=(pts,y0,y1,m=body,b=.5)=>{const o=plate(pts.map(([a,z])=>[X(a),-z]),y1-y0-2*b,m,[],b);o.rotation.x=-Math.PI/2;return at(root,o,0,y0+b,0)};
 /* honeycomb in the fan openings */
 const hexT=(()=>{const c=document.createElement('canvas');c.width=48;c.height=84;const g=c.getContext('2d');g.fillStyle='#050606';g.fillRect(0,0,48,84);g.strokeStyle='#5b5a57';g.lineWidth=6;const h=(x,y)=>{g.beginPath();for(let i=0;i<=6;i++){const a=(30+i*60)*Math.PI/180;g.lineTo(x+Math.cos(a)*28,y+Math.sin(a)*28)}g.stroke()};for(const [x,y] of [[24,0],[24,84],[0,42],[48,42]])h(x,y);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/2.2,1/3.85);return new T.MeshStandardMaterial({map:t,roughness:.7})})();
 const mesh=pts=>new T.Mesh(new T.ShapeGeometry(k.shape(pts)),hexT),sock=(r=2.7)=>{const g=new T.Group;g.add(k.ring(r,r*.72,.5,dark));g.add(k.ring(r*.72,r*.5,.35,metal));g.add(k.cyl(r*.5,.3,'#060707',{seg:6}));return g},hole=(r=2.9)=>{const g=new T.Group;g.add(k.ring(r,r*.6,.6,metal));g.add(k.cyl(r*.6,.15,'#050606'));return g};
 /* ---- front block ---- */
 const fr=(m,w,h)=>{const c=[[w-2.4,h],[w-2,h-2.8],[w,h-4]],o=[...c,...c.map(([z,y])=>[z,-y]).reverse()];return [...o.map(([z,y])=>[X(m),y,z]),...o.map(([z,y])=>[X(m),-y,-z])]};
 at(root,skin([[23.8,58.4,54],[25.3,58.8,69],[28,60.9,71.6],[30,61,72.7],[66,61,72.9]].map(a=>fr(...a)),body));at(root,skin([[66,60.4,72.2],[66.8,60.4,72.2]].map(a=>fr(...a)),'#111212'));
 /* ---- middle: narrows to the rear, underside rises ---- */
 const BT=[[66.4,-72.4],[74,-72.4],[80,-71],[100,-63.2],[106,-61],[112,-60.1],[170,-60.1]],WZ=[[66.4,60.9],[72,60.9],[94,56.4],[190,56.4]];
 at(root,skin([66.8,72,74,77,80,87,94,100,103,106,109,112,140,169.6].map(m=>{const w=lerp(WZ,m),b=lerp(BT,m),e=m<94?68:67.9;return [[46,72.4],[w-1,70.4],[w,e],[w,b+3],[w-3,b],[-w+3,b],[-w,b+3],[-w,e],[-w+1,70.4],[-46,72.4]].map(([z,y])=>[X(m),y,z])}),body));
 /* ---- back frame: roof, slanted corner with the power button, back plate ---- */
 prism([[169,-56.4],[187.4,-56.4],[187.4,49.2],[180.2,56],[169,56]],67.7,72.4);prism([[169,-56.4],[187.4,-56.4],[187.4,49.2],[167.6,67.8]],32.9,67.3);prism([[169,-56.4],[187.4,-56.4],[187.4,46],[169,46]],-60.1,33.1);
 /* ---- operator side shell ---- */
 const ZL=[[31.8,62.6],[75,67.3],[125,71.6],[167,73.8]],zl=m=>lerp(ZL,m),TP=[[31.8,50],[33,56],[36,61],[41,63.8],[92,68.2],[167,67.7]],BP=[[31.8,-50],[33,-57],[36,-62],[41,-64.4],[74,-66.6],[80,-65.8],[92,-61.8],[99,-60],[107,-59.4],[167,-59.4]];
 const sh=(ms,t,b,z=zl,c1=2.4,c2=2.4)=>at(root,skin(ms.map(m=>{const Y=t(m),y=b(m),o=z(m);return [[Y,40],[Y-.4,o-c1],[Y-c1,o],[y+c2,o],[y+.4,o-c2],[y,40]].map(([p,q])=>[X(m),p,q])}),body));
 const tp=m=>lerp(TP,m),bp=m=>lerp(BP,m),lo=[[92.4,25.6],[136,25.6],[146,32],[167,32]];
 sh([31.8,33,36,41,55,75,92.4],tp,bp);sh([92.4,99,107,125,136,146,166.8],m=>lerp(lo,m),bp);sh([92.4,110,125,150,166.8],tp,()=>62.2,zl,1.2,1);
 const FLR=[[92,68.8],[150,69],[167,64.6]];sh([92.4,120,150,166.8],()=>62.6,()=>24,m=>lerp(FLR,m),.2,.2);at(root,k.box(.8,125,24,'#111212'),X(167.2),2,55);
 prism([[167.6,46],[169.5,46],[169.5,73.6],[167.6,73.6]],-59.5,33,body,.2);
 /* place something on the slanted left side, from its position in the drawing */
 const mL=px=>49.39+(px-648)/9.38,yL=py=>(918-py)/9.38,L=(o,px,py,h=0,z=zl)=>{const m=mL(px),g=k.face(root,'left',X(m),yL(py),z(m));g.rotation.y=-Math.atan((z(m+4)-z(m-4))/8);return at(g,o,0,0,h)};
 const pts=(id,mk)=>[[413],[1425]].forEach(([y])=>{const g=new T.Group;g.add(plate(rr(19,8,3.9),.7,silver,[],.15));for(const x of [-5.5,0,5.5]){at(g,k.ring(x?2:3,x?1.45:1.6,.3,metal),x,0,.8);at(g,k.cyl(x?1.45:1.6,.1,'#050606'),x,0,.95)}part(id,mk(g,y),{zoom:7})});
 pts('mountl',(g,y)=>L(g,625,y));
 const ub=(t,led)=>{const g=new T.Group;g.add(plate(rr(12.4,6.6,2.4),.3,OUT,[],.05));at(g,plate(rr(11.6,5.8,2),.9,'#17191a',[],.25),0,0,.1);at(g,k.cyl(.8,.25,'#dfe5e6'),led,0,1.05);at(g,k.text(t,{h:3.4,color:WH}),-led*.32,0,1.2);return g};
 [[1,647,665],[2,825,665],[3,647,834],[4,825,834],[5,647,1003],[6,825,1003]].forEach(([n,x,y])=>part('u'+n,L(ub(String(n),n%2?-3.3:3.3),x,y),{press:.5}));
 /* thin line that joins the buttons */
 for(const [px,y0,y1] of [[647,695,803],[647,865,972],[825,695,803],[825,865,972]])L(k.box(.35,(y1-y0)/9.38,.06,OUT),px,(y0+y1)/2,.02);
 {const g=new T.Group;g.add(k.ring(4,3.6,.3,OUT));g.add(k.cyl(3.6,.9,'#17191a'));at(g,plate(rr(2.8,2.2,.3),.2,WH,[],.03),0,-.7,.9);at(g,k.ring(1.05,.7,.2,WH),0,.6,.9);part('lock',L(g,843,489),{press:.5})}
 const led=(r=2.6)=>{const g=new T.Group;g.add(k.ring(r+.3,r,.3,'#111212'));g.add(k.cyl(r,.4,k.mat('#1f7a35',{roughness:.35})));return g},pl=()=>{const g=new T.Group;at(g,k.ring(1.9,1.6,.12,WH));at(g,k.box(.4,7,.12,WH));return g};
 part('ledl',L(led(),682,1153));part('plane',L(pl(),648,1246,.05));
 {const g=new T.Group;g.add(k.ring(7.7,6.6,.5,'#c9cdce'));at(g,k.cyl(6.5,1.5,'#7d0a10'));at(g,k.text('REC',{h:3.3,color:'#ffffff'}),0,0,1.55);part('rec',L(g,797,1250),{press:.6})}
 L(k.text('ARRI',{h:15,color:WH,w:700}),1410,1252,.1);for(const [x,y] of [[1692,382],[1692,1407]])L(sock(),x,y,0,y<900?m=>lerp(FLR,m):zl);
 const fl=m=>lerp(FLR,m);
 {const g=new T.Group;g.add(plate(rr(40.6,32.4,3),.4,'#050606',[],.08));at(g,k.screen(38.6,30.6,700,side35),0,0,.6);part('disp',L(g,1264,507.5,0,()=>69),{zoom:6})}
 {const g=new T.Group;g.add(k.cyl(10.1,.5,'#0c0d0e'));g.add(k.cyl(8.2,5,'#1b1c1e'));at(g,k.cyl(7,.5,'#232527'),0,0,5);for(let i=0;i<16;i++){const a=i/16*Math.PI*2,b=k.box(2.6,2.2,4.6,'#1b1c1e');b.position.set(Math.cos(a)*8.6,Math.sin(a)*8.6,2.5);b.rotation.z=a;g.add(b)}part('sjog',L(g,1620,489,0,()=>66.4),{turn:1})}
 for(const [y0,y1] of [[334,392],[587,652]])L(plate(rr(2.9,(y1-y0)/9.38,1.2),2.4,body2,[],.3),1619,(y0+y1)/2,0,()=>68.6);
 /* ---- slanted corner ---- */
 const C=(o,m,py,h=0)=>{const g=grp(root,X(m),yL(py),49.2+(187.4-m)*18.6/19.8);g.rotation.y=.754;return at(g,o,0,0,h)};
 part('ledb',C(led(2.1),178.9,366));{const g=new T.Group;g.add(plate(rr(9,13.2,2.6),.4,'#0c0d0e'));at(g,plate(rr(7.4,11.6,2),1,'#1f2123',[],.3),0,0,.2);at(g,k.cyl(.9,.3,'#4a7de0'),0,3.1,1.2);at(g,k.ring(1.6,1.2,.15,WH),0,-2.5,1.3);at(g,k.box(.4,1.8,.2,WH),0,-1.6,1.35);part('power',C(g,179.2,491),{press:.4})}
 /* ---- media bay and door ---- */
 {const g=k.face(root,'rear',X(169.6),0,0);g.rotation.y=Math.PI/2;/* x of this face: to the camera's right */
  at(g,plate(rr(25.5,89,3),.4,'#17181a'),-59.8,-13.2,0);const u=new T.Group;u.add(plate(rr(12.5,20,5.8),.5,'#26282a'));at(u,k.frame(4.2,10.4,1.2,1.2,2,metal));at(u,plate(rr(3.2,9.2,1.4),.5,'#050606'),0,0,.3);at(u,k.box(.7,6.6,1,'#8d9294'),0,0,.5);part('usb',at(g,u,-60,19.5,.4));
  const c=new T.Group;at(c,k.frame(18,60,2,1.4,1.5,'#33363a'));at(c,k.box(15,57,.3,'#030404'),0,0,.2);for(const y of [-26,26])at(c,torx(1.3),5.6,y,.4);part('slot',at(g,c,-60,-25,.4))}
 mdoor=grp(root,X(179.6),0,47);{const g=new T.Group,H=92,yc=-13.3,dm=k.mat(SH,{roughness:.6});const a=k.box(2.4,H,26.4,dm);at(g,a,-1.3,yc,13.3);at(g,k.box(10,H,2.4,dm),-5.1,yc,25.6);at(g,k.box(10,2,26,dm),-5.1,yc+H/2-1,13);at(g,k.box(10,2,26,dm),-5.1,yc-H/2+1,13);part('door',at(mdoor,g),{zoom:7,az:.5});
  const w=plate(rr(2.6,5.7,1.3),.3,'#6f7476',[],.05);w.rotation.y=Math.PI/2;part('medled',at(mdoor,w,-.1,-26.9,13),{n:[1,0,0]});
  const r=new T.Group;at(r,k.box(7.6,21.8,.5,'#0c0d0e'),-4.6,3.8,26.75);at(r,k.box(.5,21.8,5.4,'#0c0d0e'),.05,3.8,24.2);at(r,k.box(6.6,7,1,'#383a3b'),-4.6,-3,27);at(r,k.box(.9,7,4.6,'#383a3b'),.35,-3,24.6);part('release',at(mdoor,r),{az:.4})}
 {const g=new T.Group;g.add(plate(rr(5.1,67.6,1.6),.25,'#c6cacb',[],.05));const t=k.text('ALEXA 35',{h:2.2,color:'#17191b'});t.rotation.z=-Math.PI/2;at(g,t,0,18,.3);part('idlabel',at(k.face(root,'left',X(183.2),-11.8,46.1),g),{zoom:6,az:.5})}
 /* ---- camera right: two steps with sockets ---- */
 prism([[31.8,-60.5],[93.2,-78.2],[95.3,-77.6],[101,-58],[101,-40],[31.8,-40]],-56,60.5);
 {const o=plate([[31.8,-50],[36,-60],[42,-63.6],[72,-66.4],[95,-59.4],[101,-59.4],[101,62.5],[92,66],[42,62.4],[36,59],[31.8,49]].map(([a,y])=>[X(a),y]),14,body2,[],.5);/* rounded edge behind the step */at(root,o,0,0,-63)}
 prism([[60,-68.6],[93.2,-78.2],[107.4,-78.7],[113.6,-56.6],[113.6,-40],[60,-40]],-59.6,-32);prism([[100.6,-56.4],[112,-63.8],[142,-75],[144.6,-74.2],[150.3,-56.2],[150.3,-40],[100.6,-40]],-31.6,66);
 const mR=px=>49.39+(1361-px)/9.38,yR=py=>(917-py)/9.38,aR=Math.atan2(17.7,61.4),R=(o,px,py,h=0)=>{const m=mR(px),g=grp(root,X(m),yR(py),-60.5-(m-31.8)*17.7/61.4);g.rotation.y=Math.PI+aR;return at(g,o,0,0,h)};
 pts('mountr',(g,y)=>R(g,1385,y));[[7,663],[8,831],[9,1000]].forEach(([n,y])=>part('u'+n,R(ub(String(n),3.3),1367,y),{press:.5}));for(const [a,b] of [[694,801],[862,969]])R(k.box(.35,(b-a)/9.38,.06,OUT),1367,(a+b)/2,.02);
 part('ledr',R(led(),1327,1150));part('plane',R(pl(),1361,1243,.05));
 {const g=new T.Group;g.add(plate(rr(13.9,55.6,1.8),.3,blk,[],.05));const a=k.text('ALEXA',{h:8,color:WH}),b=k.text('35',{h:8,color:'#f3d31a'});a.rotation.z=b.rotation.z=-Math.PI/2;at(g,a,0,7,.4);at(g,b,0,-18.6,.4);R(g,1085.5,831.5)}
 const bS=k.face(root,'right',0,0,-56.45),bx=px=>-X(mR(px)),LB=(f,t,x,y,h=3.3)=>at(f,k.text(t,{h,color:WH}),x,y,.4);
 at(bS,plate([[393,330],[215,330],[203,352],[190,374],[150,392],[150,1195],[165,1210],[393,1210]].map(([x,y])=>[bx(x),yR(y)]),.25,blk,[],.05));[['VF 2',255,400],['SDI 1',250,578],['SYNC\nIN',247,756],['SDI 2/\nRET IN',240,934],['TC',268,1112]].forEach(([t,x,y])=>LB(bS,t,bx(x),yR(y),3));
 at(bS,plate([[205,1322],[222,1308],[285,1308],[312,1262],[685,1262],[698,1275],[698,1437],[222,1437],[205,1420]].map(([x,y])=>[bx(x),yR(y)]),.25,blk,[],.05));LB(bS,'BAT',bx(229),yR(1280),2.2);part('batled',at(bS,led(1.6),bx(277),yR(1280)));for(const y of [347,1390])at(bS,sock(),bx(169),yR(y));
 {const a2=Math.atan2(11.2,30),g=grp(root,X(126),0,-63.8-(126-112)*11.2/30);g.rotation.y=Math.PI+a2;const lx=px=>-(mR(px)-126)/Math.cos(a2);at(g,plate([[790,319],[500,330],[500,1180],[790,1192]].map(([x,y])=>[lx(x),yR(y)]),.25,blk,[],.05));[['ECS',695,390],['RS',736,568],['12V',728,735],['AUDIO',707,925],['ETH',727,1103]].forEach(([t,x,y])=>LB(g,t,lx(x),yR(y)));LB(g,'max. 2A',lx(724),yR(766),1.6)}
 const fc=(m,z)=>{const g=grp(root,X(m),0,z);g.rotation.y=Math.PI/2+.3;return g},F1=fc(98.2,-68),F2=fc(147.6,-65),F3=fc(110.7,-67.2),two=[[-.62,.62],[.62,-.62]],three=[[0,.9],[-.6,-.6],[.85,0]],ten=[[-.25,.25],[.25,-.25],...ringPins(8,2.75)];
 const cxp=()=>{const g=new T.Group;g.add(k.cyl(6.4,1,dark));g.add(k.tube(6,5.8,4,3.4,metal));at(g,k.cyl(4,1.4,'#4c4f51'));at(g,k.tube(2,2,1.3,2.8,metal));at(g,k.cyl(.45,2.6,metal));return g},J=(id,f,o,y)=>part(id,at(f,o,0,yR(y),.1),{az:f==F1?.55:.1});
 J('ecs',F1,sma(10),390);J('rs',F1,lemo(6.6,three,{pr:.13}),568);J('p12',F1,lemo(6.6,two,{pr:.13}),746);J('audio',F1,lemo(6.6,ringPins(6,2.7),{}),925);J('eth',F1,lemo(8.4,ten,{}),1103);
 J('vfb',F2,cxp(),400);J('sdi1',F2,bnc(12.5),578);J('sync',F2,bnc(12.5),756);J('sdi2',F2,bnc(12.5),934);J('tc',F2,lemo(6.4,ringPins(5,2.4),{}),1112);
 {const g=lemo(9.8,[],{h:5,in:1.2});for(const [x,y] of ringPins(8,2.36,.9,-1))at(g,k.cyl(.8,3,metal,{seg:12}),x*4.9,y*4.9,1.2);J('pwr',F3,g,1337);part('pwrled',at(F3,led(1.4),9.2,yL(1405),.1))}
 for(const [f,x,y] of [[F1,2,475],[F1,-6,657],[F1,2,835],[F1,-6,1004],[F2,2,479],[F2,-6,665],[F2,2,845],[F2,-6,1033]])at(f,torx(1.3),x,yR(y),.1);
 /* ---- back ---- */
 const B=k.face(root,'rear',X(187.4),0,0),qx=px=>(px-810)/9.87,qy=py=>(978-py)/9.87;
 at(B,line([[394,660],[440,624],[980,624],[1010,605],[1080,540],[1110,532],[1285,532],[1327,575],[1327,1385],[1285,1427],[1110,1427],[1080,1415],[1010,1350],[980,1336],[440,1336],[394,1295]].map(([x,y])=>[qx(x),qy(y)]),.4,'#0a0b0c'));
 {const g=new T.Group;for(const [x,y] of [[465,425],[1255,425],[1169,590],[555,817],[555,1170],[1169,1369],[860,1461]]){const h=new T.Group;h.add(k.ring(5.5,4.1,.4,'#17181a'));h.add(k.ring(4.1,2.1,.25,metal));h.add(k.cyl(2.1,.1,'#050606'));for(const s of [-3.1,3.1])at(h,k.cyl(.75,.15,'#050606'),0,s,.2);at(g,h,qx(x),qy(y))}part('mountb2',at(B,g,0,0,.02),{zoom:9,n:[0,0,1],at:[qx(860),qy(1461),1]})}
 {const g=new T.Group;g.add(plate(rr(10,38.4,2.8),.6,'#17181a'));for(let i=0;i<9;i++)for(const s of [-1,1])at(g,k.cyl(1.4,.35,metal,{seg:20}),s*2,(4-i)*3.99,.65);part('iface',at(B,g,qx(1169),qy(992),.02),{zoom:7})}
 /* ---- top ---- */
 const U=k.face(root,'top',0,72.4,0),tx=px=>X((px-116)/9.75),ty=py=>(810-py)/9.75,TP2=l=>l.map(([x,y])=>[tx(x),ty(y)]);/* x to the rear, y to the camera's right */
 const outl=[[545,560],[545,520],[575,500],[780,455],[805,440],[875,295],[905,286],[1715,286],[1746,315],[1746,1070],[1782,1135],[1782,1275],[1725,1333],[900,1333],[868,1310],[805,1180],[780,1165],[590,1120],[545,1085],[545,970],[590,930],[597,905],[597,710],[585,685],[547,655]];
 at(U,line(TP2(outl),.4,'#0a0b0c'));
 {const g=new T.Group;for(const p of [[[1080,520],[1218,520],[1230,535],[1242,690],[1225,703],[990,665],[978,645]],[[1262,520],[1472,520],[1483,535],[1440,730],[1425,738],[1285,715],[1272,700],[1250,540]],[[1535,583],[1550,588],[1660,690],[1660,820],[1645,833],[1495,848],[1478,832],[1517,600]],[[1480,878],[1640,855],[1660,870],[1660,1075],[1640,1088],[1455,1045],[1442,1025],[1465,895]],[[1350,1081],[1580,1122],[1595,1140],[1490,1255],[1470,1265],[1360,1265],[1345,1250],[1332,1100]],[[1150,1047],[1285,1070],[1300,1085],[1323,1245],[1310,1265],[1105,1265],[1090,1245],[1133,1060]],[[930,950],[1080,937],[1097,955],[1057,1185],[1040,1201],[1025,1197],[915,1090],[915,965]],[[935,697],[1115,737],[1132,755],[1108,890],[1095,905],[935,929],[915,915],[915,710]]]){at(g,mesh(TP2(p)),0,0,.06);at(g,line(TP2(p),.35,'#151617'))}part('outlet',at(U,g),{zoom:9,n:[0,0,1],at:[tx(1290),ty(890),0]})}
 {const g=new T.Group;g.add(plate(rr(4.9,20.8,2.4),.4,'#17181a'));for(let i=-2;i<3;i++)at(g,k.cyl(1.1,.3,metal,{seg:20}),0,i*4,.45);part('topcon',at(U,g,tx(540),ty(810),.45))}
 const mp=(id,f,x,y,s=1)=>{const g=new T.Group;g.add(plate(rr(8.6,22.4,4.2),1,'#1d1e1f',[],.15));for(const q of [-7,7])at(g,torx(2.4),0,q,.7);at(g,k.ring(2.1,1.5,.4,metal),0,0,1);at(g,k.cyl(1.5,.1,'#050606'),0,0,1.15);part(id,at(f,g,x,y),{zoom:6})};mp('mountt',U,tx(1837),ty(761));
 const rail=(id,f,y)=>{const g=new T.Group;g.add(plate([[-18.4,-1.5],[-17.2,-3.4],[-14.4,-4.7],[18.4,-4.7],[18.4,4.7],[-14.4,4.7],[-17.2,3.4],[-18.4,1.5]],1,silver,[],.12));for(const x of [-13.6,14.4]){at(g,k.ring(3,1.9,.3,metal),x,0,1.1);at(g,k.cyl(1.9,.1,'#050606'),x,0,1.25)}at(g,k.ring(1.7,1.4,.2,metal),.4,0,1.1);at(g,k.cyl(1.4,.1,'#050606'),.4,0,1.15);part(id,at(f,g,X(48),y),{zoom:7})};for(const y of [51,-51])rail('mountt',k.face(root,'top',0,72.3,0),y);
 for(const [x,y] of [[817,312],[817,1307],[1874,322],[1874,1276]])at(U,sock(2.6),tx(x),ty(y));for(const [x,y] of [[586,540],[586,1078],[1700,440],[1736,1179]])at(U,torx(1.9),tx(x),ty(y));
 for(const y of [468,1053]){const g=new T.Group;g.add(k.ring(6.4,5.8,.4,'#111212'));const c=k.mesh(new T.CylinderGeometry(3.5,5.7,20,28),k.mat('#141516',{roughness:.75}));c.rotation.x=Math.PI/2;at(g,c,0,0,10);const d=k.mesh(new T.SphereGeometry(3.5,24,12,0,Math.PI*2,0,Math.PI/2),k.mat('#141516',{roughness:.75}));d.scale.y=.8;d.rotation.x=Math.PI/2;at(g,d,0,0,20);part('wifiant',at(U,g,tx(1837),ty(y)),{zoom:6})}
 /* ---- underside ---- */
 const D=k.face(root,'bottom',0,-60.1,0),D2=k.face(root,'bottom',0,-72.8,0),dx=px=>X((1884-px)/9.75),dy=py=>(py-815)/9.75;/* x to the rear, y to the camera's left */
 {/* the front openings follow the slope of the underside */const g=new T.Group,rows=[565,659,753,845,934,1023,1110,1200];rows.forEach((y,i)=>{for(const [a,b] of [[315,680],[692,1115]]){const c=i%7?0:14,m0=(1884-(b==1115?b-c:b))/9.75,m1=(1884-(a==315?a+c:a))/9.75,v=[],uv=[],ix=[],n=30,yc=dy(y)+(a==692&&i>2?-(i-2)*.22:0);for(let q=0;q<=n;q++){const m=m0+(m1-m0)*q/n,e=Math.min(m-m0,m1-m),w=e<2.6?4.15-2.6+Math.sqrt(Math.max(0,6.76-(2.6-e)**2)):4.15,z=-lerp(BT,m)-60.1+.12;for(const s of [-1,1]){v.push(X(m),yc+s*w,z);uv.push(X(m),yc+s*w)}if(q<n){const t=q*2;ix.push(t,t+2,t+1,t+1,t+2,t+3)}}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();g.add(new T.Mesh(G,hexT))}});part('intake',at(D,g),{zoom:9,n:[0,0,1],at:[dx(560),dy(880),0]})}
 for(const y of [51,-51])rail('mountu',k.face(root,'bottom',0,-72.3,0),y);
 {const g=new T.Group;g.add(plate(rr(31,85,4.5),.3,'#c6cacb',[],.05));for(const y of [-38.6,38.4])at(g,torx(2.4),-7.8,y,.2);const t=k.text('ALEXA 35',{h:4,color:'#17191b'});t.rotation.z=Math.PI/2;at(g,t,8,0,.4);part('certlabel',at(D2,g,dx(1417),0,-.1),{zoom:8})}
 {const s=(m,y,w)=>[[X(m),y,w],[X(m),y,-w]];const v=[[161.7,-60,33],[162.4,-72.4,25.5]].flatMap(a=>s(...a)),w=[[184.8,-60,33],[183.6,-72.4,25.5]].flatMap(a=>s(...a)),o=([a,b,c,d])=>[a,c,d,b];at(root,skin([o(v),o(w)],body2));mp('mountu',D2,X(168.4),0)}
 for(const [x,y] of [[154,399],[154,1177]])at(D,sock(2.6),dx(x),dy(y));
 /* ---- front ---- */
 const F=k.face(root,'front',X(23.8),0,0),px=v=>(v-851)/9.87,py=v=>(985-v)/9.87,P=l=>l.map(([x,y])=>[px(x),py(y)]);/* x to the camera's left */
 const FJ=(id,o,x,y)=>part(id,at(F,o,px(x),py(y),-.2));FJ('serial',lemo(6.4,ringPins(4,1.57),{h:3.4,pr:.09,key:-1.57}),351,510);FJ('vfa',cxp(),1351,510);
 const lb=()=>{const g=lemo(6.4,[[-.65,.65],[-.65,-.65],[.65,-.65],[.65,.65]],{key:1.57,h:3.6,pr:.09});at(g,k.ring(4.9,4.05,.5,red),0,0,3.3);return g};FJ('lbusb',lb(),1351,1458);
 for(const [t,x,y] of [['SERIAL',351,401],['VF 1',1351,401],['LBUS',1351,1571]])at(F,k.text(t,{h:2.8,color:WH}),px(x),py(y),y>1000?-.15:.2);
 {const g=new T.Group,e=(a,b)=>Array.from({length:40},(_,i)=>[Math.cos(i*Math.PI/20)*a,Math.sin(i*Math.PI/20)*b]);g.add(plate(e(8.4,6),.5,'#cfd3d4',[],.1));at(g,plate(e(7.7,5.3),.3,'#2456a6',[],.05),0,0,.5);const f=at(F,g,0,59.8,-.5);f.rotation.x=-.08}
 for(const [id,x] of [['micr',550],['micl',1152]]){const g=new T.Group;g.add(k.ring(1.1,.65,.35,dark));g.add(k.cyl(.65,.1,'#000000'));part(id,at(F,g,px(x),py(428),-.15))}for(const [x,y] of [[491,496],[1211,496],[491,1473],[1211,1473]])at(F,sock(2.7),px(x),py(y),-.1);
 const circ=r=>Array.from({length:72},(_,i)=>[Math.cos(i*Math.PI/36)*r,Math.sin(i*Math.PI/36)*r]);
 /* lens mount. depth h above the front of the body: h = 23.8 - m */
 at(F,k.tube(41,41,31,4.9,'#1b1c1e'));
 {const g=new T.Group;at(g,k.ext(Q.shape(P([[660,552],[585,552],[548,563],[525,590],[440,700],[385,790],[358,985],[372,1080],[425,1170],[470,1250],[515,1310],[525,1365],[550,1388],[585,1396],[1120,1396],[1155,1388],[1180,1365],[1188,1310],[1260,1210],[1320,1080],[1320,795],[1295,745],[1180,590],[1155,563],[1120,552]]),[Array.from({length:48},(_,i)=>[Math.cos(i*Math.PI/24)*31,Math.sin(i*Math.PI/24)*31])]),9.4,k.mat('#17181a',{roughness:.5,metalness:.3}),.2),0,0,4.9);for(const [x,y] of [[584,622],[1119,622],[584,1327],[1119,1327]])at(g,sock(3.4),px(x),py(y),14.5);for(const [x,y] of [[535,661],[1267,799],[535,1286],[1167,1286]])at(g,torx(2),px(x),py(y),14.4);part('mount1',at(F,g),{zoom:11,at:[px(560),py(700),15]})}
 {const b=new T.Group,bk=k.mat('#17181a',{roughness:.5,metalness:.3}),blu=k.mat('#083f86',{metalness:.3,roughness:.4});at(b,k.ext(Q.shape(circ(42.3),[circ(36)]),7.6,bk,.3),0,0,.3);at(b,k.ring(36,31,7,silver));const lev=P([[852,540],[930,540],[990,515],[1018,490],[1035,440],[1050,405],[1068,398],[1100,412],[1110,430],[1103,446],[1070,470],[1040,505],[1035,545],[1040,580],[1020,622],[960,595],[905,587],[852,585]]);
  for(const a of [0,90,180]){const q=grp(b);q.rotation.z=a*Math.PI/180;at(q,plate(lev,2.6,blu,[],.5),0,0,6);const t=plate(P([[1018,490],[1035,440],[1050,405],[1068,398],[1100,412],[1110,430],[1103,446],[1070,470],[1040,505]]),7.6,blu,[],.6);at(q,t,0,0,8.4)}
  for(const [x,y] of [[1042,591],[1105,730]])at(b,torx(1.7),px(x),py(y),8);part('bayonet',at(F,b,0,0,15.2),{zoom:9,at:[px(980),py(560),10]})}
 [...'LPL LENSES ONLY'].forEach((c,i)=>{if(c==' ')return;const a=(56-i*50/14)*Math.PI/180,q=k.text(c,{h:3.8,color:WH}),m4=new T.Matrix4().makeBasis(new T.Vector3(0,Math.sin(a),Math.cos(a)),new T.Vector3(1,0,0),new T.Vector3(0,Math.cos(a),-Math.sin(a)));q.quaternion.setFromRotationMatrix(m4);at(root,q,X(4),Math.cos(a)*42.5,-Math.sin(a)*42.5)});
 {const g=new T.Group;at(g,plate(rr(14.4,4.4,2),.8,'#0b0c0d'));for(let i=0;i<4;i++)at(g,k.cyl(.95,1.1,metal),(i-1.5)*3.05,0,.2);part('lds',at(F,g,0,33.4,22))}
 at(F,k.cyl(31,.4,'#0a0b0c'),0,0,-.1);at(F,k.ring(30.8,24.5,12,'#0d0e0f'),0,0,1);{const g=new T.Group;at(g,plate(rr(38,29,3),1,'#17181a'));at(g,plate(rr(28,19.2,.4),.3,k.mat('#15362f',{metalness:.5,roughness:.15})),0,0,1);part('sensor',at(F,g,0,0,1.2),{zoom:7})}
 {const g=new T.Group,m=k.mat('#17181a',{roughness:.5,metalness:.3}),c=k.cyl(6.9,31.6,m);c.rotation.x=-Math.PI/2;at(g,c,0,-15.8,0);at(g,k.box(12,30,9,m),6,0,-1);const s=lb();s.rotation.x=Math.PI/2;at(g,s,0,-15.6,0);part('lbus',at(F,g,px(308),py(975),9.6),{el:-.25,at:[0,-18,0],n:[0,0,1]})}
}
/* the Home page of the side display, as pictured on p. 30 */
const side35=(g,w,h,s)=>{const V=s?.V||{fps:'24.000',shutter:'172.8°',ei:'800',nd:'0.6',wb:'5600'},u=w/433,F='Barlow,Arial';g.fillStyle='#000';g.fillRect(0,0,w,h);g.lineWidth=2.4*u;g.strokeStyle='#fff';g.fillStyle='#fff';const y0=33*u;
 g.beginPath();[[56,50],[56,33],[73,17],[89,33],[89,50]].forEach(([x,y],i)=>i?g.lineTo(x*u,y*u):g.moveTo(x*u,y*u));g.closePath();g.fill();g.beginPath();g.arc(170*u,y0,16*u,0,7);g.stroke();g.fillRect(168.5*u,29*u,3*u,14*u);g.fillRect(168.5*u,22*u,3*u,4*u);g.beginPath();g.moveTo(258*u,19*u);g.lineTo(287*u,33*u);g.lineTo(258*u,47*u);g.closePath();g.stroke();g.beginPath();g.arc(363*u,y0,10*u,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo((363+Math.cos(a)*11)*u,y0+Math.sin(a)*11*u);g.lineTo((363+Math.cos(a)*17)*u,y0+Math.sin(a)*17*u);g.stroke()}
 const wb=String(V.wb).split('/'),R=[['FPS',V.fps],['SHUTTER',V.shutter],['EI',V.ei],['ND',V.nd],['WB',wb[0]+' K '+(wb[1]||'+0.0')+' CC']];R.forEach(([a,b],i)=>{const y=(65+i*55)*u;g.fillStyle=i?'#000':'#fff';g.fillRect(0,y,w,55*u);g.fillStyle=i?'#fff':'#000';g.font=`500 ${32*u}px ${F}`;g.textBaseline='middle';g.textAlign='left';g.fillText(a,14*u,y+28*u);g.textAlign='right';g.fillText(b,418*u,y+28*u)})};

/* ================= MVF-2 =================
   Length and width from the top view on p. 16, monitor from p. 18. Scale from the 4 inch, 800 x 480 screen (87.1 mm wide). Heights and slopes away from the monitor are read from the perspective drawing. */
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
 /* underside, positions from the lower view on p. 16 */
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
  {const j=new T.Group;j.add(k.ring(14.2,13,1.2,'#0b0c0d'));j.add(k.cyl(12.8,1.4,'#083f86'));for(let i=0;i<30;i++){const a=i/30*Math.PI*2,b=k.box(5.4,1.2,1,'#1259ab');b.position.set(Math.cos(a)*9.2,Math.sin(a)*9.2,1.7);b.rotation.z=a;j.add(b)}j.add(k.cyl(5,2,'#141618'));part('jog',at(out,j,29.4,1.2,1),{turn:1})}
  at(scr,k.box(108,66,.3,'#050606'),0,0,.1);part('screen',at(scr,k.screen(87.1,52.3,800,home),-4.6,0,.4),{zoom:8,n:[0,0,1]});
  /* edge buttons: three above, three below, two at the free end */
  const eb=(L=10.4)=>plate(rr(L,3.8,1.6),1.8,'#4b5154',[],.4);const tf=k.face(g,'top',0,h/2-.6,d/2),bf=k.face(g,'bottom',0,-h/2+.6,d/2),rf=k.face(g,'rear',w/2-1.2,0,d/2);for(const x of [-28.2,2.7,33.8]){part('sup',at(tf,eb(),-x,0,0),{press:.5});part('slo',at(bf,eb(),-x,0,0),{press:.5})}
  const e1=eb(),e2=eb();e1.rotation.z=e2.rotation.z=Math.PI/2;part('bhome',at(rf,e1,0,13.7,0),{press:.5});part('bmenu',at(rf,e2,0,-13.7,0),{press:.5});}
}

/* ================= CCM-1 =================
   Front and rear drawings on p. 20, scale from the 142 mm wide screen (4.12 pixels per mm). The manual gives no depth. */
const nocol=(Q,k,y,z)=>{for(const [s,q] of [['left',z],['right',-z]]){const f=k.face(Q.root,s,0,y,z),g=new k.T.Group;g.add(Q.plate(Q.rr(78,9,2),.6,'#eceeed',[],.1));Q.at(g,k.text('Colors not confirmed',{h:5,color:'#17191b'}),0,0,.75);f.add(g)}};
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
