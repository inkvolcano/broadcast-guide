/* 3D model of the Duplicator 4K */
const DU_BUILD=k=>{
 const s=11/1324,b=BM(k,s),T=THREE,W=1324,H=122,L=496,u=1324/482.6,io=b.io(u),P=b.map(0,0,W,H),root=k.group(null,0,0,0),bulge=7,fc='#454c4e',rc='#484c4e',X=DU_X,Y=DU_Y,Z=DU_R,X0=X(144),X1=X(1355);
 const F=k.group(k.face(root,'left',0,0,0),0,0,L/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,L/2*s),bx0=79,bw=W-2*bx0;
 /* hollow behind the front, so that the slots have depth */{const D=100,h=H-3,bm=b.body(rc),z=(L/2-8-D/2)*s;k.put(root,k.box(bw*s,h*s,(L-8-D)*s,bm),0,0,-(4+D/2)*s);for(const e of [-1,1]){k.put(root,k.box(bw*s,2*s,D*s,bm),0,e*(h/2-1)*s,z);k.put(root,k.box(2*s,h*s,D*s,bm),e*(bw/2-1)*s,0,z)}}b.rack(F,P,W,H,[17,106],fc,{d:9,z:-11});
 const slots=[...Array(25)].map((_,i)=>X(186.200+27.800*i)),z=b.domeZ(H,bulge),sy1=Y(165),sy2=Y(238),dome=k.group(F,0,0,bulge*s),tilt=y=>-Math.atan((z(y+1)-z(y-1))/2);
 k.put(dome,b.skin({W,H,bulge,d:9,off:0,c:fc,out:{y1:.5,y2:H-.5,L:()=>X0,R:()=>X1},holes:[...slots.map(x=>b.rr(x-4.800,sy1,x+4.800,sy2,2.600)),b.rr(X(1123.500),Y(151),X(1256.500),Y(252),3)]}),0,0,0);
 const at=(o,x,y,i,d=0,p={})=>{b.put(dome,o,P(x,y),z(y)+d);if(i)k.part(i,o,{zoom:4,...p});return o},tx=(t,x,y,h,o={})=>{const q=k.text(t,{h:h*s,w:o.w||600,color:o.c||'#f2f4f4'});at(q,x,y,0,.9);q.rotation.x=tilt(y);return q};
 {const g=new T.Group,a=k.text('12G',{h:13*s,w:700,color:'#f0a020'}),q=k.text('SDI',{h:10*s,w:700,color:'#d7dcdd'});a.position.x=-11*s;q.position.x=14*s;g.add(a,q);b.put(F,g,P(X(110),61),.3)}
 /* 25 card slots, each with a light. Card: 24 mm high, 2.1 mm thick */
 const SD=new T.Group,LT=new T.Group;slots.forEach((x,i)=>{const n=i+1,g=new T.Group,cy=(sy1+sy2)/2;k.put(g,k.box(9.600*s,(sy2-sy1)*s,1*s,b.black()),0,0,-60*s);for(const e of [-4.900,4.900])k.put(g,k.box(.4*s,(sy2-sy1)*s,60*s,b.body('#0c0e0f')),e*s,0,-32*s);
  const c=new T.Group;k.put(c,k.box(2.1*u*s,24*u*s,32*u*s,b.body('#1c1f21')),0,0,-16*u*s);k.put(c,k.box(2.1*u*s*.98,.8*s,.3*s,b.body('#050606')),0,12*s,.1*s);k.put(c,k.box(2.1*u*s*.94,1*s,.3*s,k.mat('#d9dddd',{roughness:.7})),0,-8.500*s,.1*s);k.put(g,c,0,0,-1.500*s);
  b.put(SD,g,[P(x,cy)[0]-P(slots[12],cy)[0],0]);
  const l=new T.Group,d=k.mesh(new T.CircleGeometry(2.700*s,18),new T.MeshBasicMaterial({color:'#22292a'}));d.castShadow=false;l.add(k.mesh(b.lathe([[3.500,0],[3.500,.5],[2.700,.5]],18),b.body('#1a1d1e')));k.put(l,d,0,0,.4*s);b.put(LT,l,[P(x,cy)[0]-P(slots[12],cy)[0],0]);l.rotation.x=tilt(Y(155.500));
  tx(''+n,x,Y(247.500),7.200);
  const p=st=>{c.visible=st?.cards?!!st.cards[i]:true;d.material.color.set({g:'#35e04a',r:'#ff2a1f',y:'#ffc02a'}[st?.led?.[i]]||'#22292a').convertSRGBToLinear()};p();k.screens.push(p)});at(SD,slots[12],(sy1+sy2)/2,'sd',0,{zoom:7});at(LT,slots[12],Y(155.500),'lights',.5,{zoom:7});
 /* six buttons */
 for(const [id,t,x,y] of [['rem','REM',917,176.500],['rec','',970.500,176.500],['app','',1024,176.500],['lock','LOCK',917,225],['stop','',970.500,225],['menu','MENU',1024,225]]){const g=b.key(36*DU_Q,t,{h:7,d:10,c:'#6c7276'}),ink=new T.MeshBasicMaterial({color:'#0e1011'}),q=new T.Group;
  if(id=='rec'||id=='app')q.add(new T.Mesh(new T.CircleGeometry(4.700*s,28),ink));if(id=='stop')q.add(new T.Mesh(new T.PlaneGeometry(9*s,9*s),ink));if(id=='app')for(const a of [0,1])k.put(q,new T.Mesh(new T.PlaneGeometry((a?1.500:5.600)*s,(a?5.600:1.500)*s),new T.MeshBasicMaterial({color:'#e8ecec'})),0,0,.15*s);k.put(g,q,0,0,13.100*s);at(g,X(x),Y(y),id,-1.500,{press:1});
  const p=st=>{const v=st?.keys?.[id];g.userData.lit(v?id=='rec'||id=='app'?'#ff3a30':'#dfe6ea':null)};p();k.screens.push(p)}
 /* eight soft buttons */
 for(const [id,x] of [['softl',1083],['softr',1296.500]]){const g=new T.Group,M=[];for(const y of [163.500,188.500,213.500,238.500]){const o=new T.Group;o.add(k.rbox(29*DU_Q*s,10*DU_Q*s,.8*s,4.800*s,b.body('#2a2f31'),0));const c=k.rbox(26.500*DU_Q*s,7.500*DU_Q*s,2.400*s,3.600*s,k.mat('#878e92',{roughness:.45,envMapIntensity:.3}).clone(),.3*s);o.add(c);M.push(c.material);b.put(g,o,[0,(Y(201)-Y(y))*s],z(Y(y))-z(Y(201)));o.rotation.x=tilt(Y(y))}at(g,X(x),Y(201),id,.1,{press:1,zoom:3.6});const p=st=>M.forEach(m=>m.color.set(st?.scr&&st.scr!='home'?'#f4f8f8':'#7b8286').convertSRGBToLinear());p();k.screens.push(p)}
 /* display */
 {const w=132*DU_Q,h=100*DU_Q,g=new T.Group;g.add(k.rbox((w+3)*s,(h+3)*s,6*s,3*s,b.body('#0a0c0d'),.4*s));let cur;const scr=k.screen(w*s,h*s,640,(c,W,H,st)=>DU_LCD(c,W,H,st));k.put(g,scr,0,0,6.300*s);at(g,X(1190),Y(201.500),'lcd',-8,{zoom:4})}
 /* rear, seen from behind */
 const r=(o,x,y,i,p={})=>{b.put(R,o,P(X(x),Z(y)),.3);if(i)k.part(i,o,{zoom:3.6,...p});return o},t=(l,x,y,h=6.200)=>b.text(R,l,P(X(x),Z(y)),h,{c:'#eef1f1'});
 r(b.iecf(84,93,1),208,501.500,'power');r(b.dsub(56,'f9',34.700,27),314.200,524,'remin');r(b.dsub(56,'f9',34.700,27),416.200,524,'remout');t('REMOTE IN',314.200,549.500);t('REMOTE OUT',416.200,549.500);
 r(b.rj45(47,31),508.700,526.500,'eth');t('ETHERNET',508.700,549.500);{const g=new T.Group,c=io.sfp();g.add(c);r(g,585,527,'opt');t('OPTICAL OUT/IN',585,549.500)}
 r(b.bncs([[0,0]],.95),660.700,531,'sdiin');r(b.bncs([[0,0]],.95),711.500,531,'loop');t('IN',660.700,503.500);t('LOOP OUT',711.500,503.500);b.bracket(R,(x,y)=>P(X(x),Z(y)),638,734,493.500,'SD/HD/3G/6G/12G-SDI',{h:6,tw:68,end:-12,c:'#d9dede'});
 r(io.usbm(),766,536,'usb');{const c=document.createElement('canvas');c.width=128;c.height=64;const q=c.getContext('2d');q.strokeStyle=q.fillStyle='#eef1f1';q.lineWidth=5;q.beginPath();q.moveTo(12,32);q.lineTo(108,32);q.moveTo(36,32);q.lineTo(54,14);q.lineTo(70,14);q.moveTo(52,32);q.lineTo(70,50);q.lineTo(84,50);q.stroke();q.beginPath();q.arc(12,32,9,0,7);q.arc(74,14,7,0,7);q.fill();q.fillRect(80,43,14,14);q.beginPath();q.moveTo(104,22);q.lineTo(124,32);q.lineTo(104,42);q.fill();const tt=new T.CanvasTexture(c);tt.encoding=T.sRGBEncoding;b.put(R,new T.Mesh(new T.PlaneGeometry(18*s,9*s),new T.MeshBasicMaterial({map:tt,transparent:true,depthWrite:false,toneMapped:false})),P(X(766),Z(551)),.6)}
 /* both sides: air holes and two screws */
 for(const side of ['front','rear']){const g=side=='front'?1:-1,a=k.group(k.face(root,side,0,0,0),0,0,bw/2*s),x=v=>(L/2-v)*s*g,y=v=>(H/2-v)*s,hs=[];for(let i=0;i<11;i++)for(let j=0;j<40-(i%2);j++){const h=new T.CircleGeometry(3.100*s,12);h.translate(x(118+(j+(i%2)/2)*8.55),y(27.500+i*7.350),.4*s);hs.push([h])}const v=b.merge(hs,b.black());v.castShadow=false;a.add(v);k.part('vent',v,{zoom:8});for(const v2 of [32,471])b.put(a,b.screw(9,1,'#15181a'),[x(v2),y(105)],.2)}
 {const a=k.face(root,'top',0,(H/2-1)*s,0);for(const [v,l] of [[.07,[.05,.35,.61,.942]],[.86,[.065,.363,.613,.942]]])for(const e of l){const o=b.screw(6,1,'#15181a');a.add(o);o.position.set((.5-e)*bw*s,((v-.5)*L)*s,.2*s)}}
};
