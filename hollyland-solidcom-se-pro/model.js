/* Hollyland Solidcom SE Pro. Same housing as the Solidcom SE (its model.js), with other colors, a light TALK button and a second charging base with 8 slots (154.5 x 57.6 x 34.6 mm). Notes of the SE model: the quick guide gives a size for the charging base only (119.3 x 57.6 x 34.6 mm, p. 10). The headset is measured from the side photo on Hollyland's product
   page (1500 px high) and the straight-on drawings on pages 8 and 7; its scale (0.13 mm per pixel) follows from the battery slot of the charging base. 1 unit = 14 mm. */
function buildSEP(k,id){return id.startsWith('base')?baseSE(k,+id.slice(4)):headSE(k,id=='master')}
function headSE(k,master){
 const H=HL(k,1/14),T=k.T,m=H.m,S=.13,X=x=>(x-735)*S,Y=y=>(760-y)*S,root=H.group(null),Pi=Math.PI;
 const body=()=>k.mat('#151b1e',{roughness:.6}),dk=()=>k.mat('#0f1315',{roughness:.6}),foam=()=>k.mat('#090a0a',{roughness:1}),blk='#070808',ink='#a9b0b2';
 const slab=(pts,d,mt,b=1)=>{const g=H.plate(H.ccw(pts.map(([a,c])=>[X(a),Y(c)])),d,mt,b);g.position.z=m(-d/2);return g};
 const cv=(P,n=24)=>H.curve(P.map(([x,y])=>[x,y,0]),n).map(p=>p.slice(0,2));
 /* ---- band */
 const wide=(g,w0,w1,y0,y1)=>{g.traverse(o=>{if(!o.isMesh)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++){const u=Math.max(0,Math.min(1,(q.getY(i)-m(y0))/m(y1-y0))),f=(w0+(w1-w0)*u)/w1,z=-g.position.z;q.setZ(i,z+(q.getZ(i)-z)*f)}q.needsUpdate=true});return g};
 const bg=H.group(root),L1=cv([[293,718],[335,570],[430,430],[540,330],[642,262]]),L2=cv([[370,725],[395,610],[468,482],[560,392],[665,326]]);bg.add(wide(slab([...L1,...L2.slice().reverse()],32,body(),1.4),26.5,32,Y(720),Y(330)));
 const R1=cv([[1443,622],[1469,760],[1450,900],[1388,1080]]),R2=cv([[1382,640],[1397,760],[1383,880],[1332,1052]]);bg.add(wide(slab([...R1,...R2.slice().reverse()],32,body(),1.4),26.5,32,Y(1060),Y(640)));
 const top=[[642,262],[760,217],[880,201],[1000,210],[1130,252],[1270,350],[1380,490],[1443,612]],O=cv(top,40);
 const inr=cv([[1424,628],[1385,634],[1330,590],[1220,482],[1130,388],[1080,352],[1030,339],[900,344],[690,339],[662,316]],40);bg.add(slab([...O.map(([x,y],i)=>{const a=O[Math.max(0,i-1)],b=O[Math.min(O.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x-(b[1]-a[1])/l*16,y+(b[0]-a[0])/l*16]}),...inr],41.5,k.mat(master?'#0c3a2a':'#1a1a1a',{roughness:.8}),4));
 {const o2=O.map(([x,y],i)=>{const a=O[Math.max(0,i-1)],b=O[Math.min(O.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x-(b[1]-a[1])/l*20,y+(b[0]-a[0])/l*20]});const st=slab([...O,...o2.reverse()],41,k.mat(master?'#093325':'#17191a',{roughness:.75}),.8);bg.add(st);if(master)k.part('band',st,{zoom:14,n:[0,1,0]})}
 k.part('band',bg,{zoom:14,n:[0,1,0]});
 for(const [x,y,z] of [[1345,665,9],[1345,665,-9],[1318,1085,6],[1318,1085,-6]]){const c=H.group(root,X(x)+(y<700?4.6:1.6),Y(y)-(y<700?3:0),z);c.rotation.set(0,-Pi/2,0);c.rotation.z=0;if(y>700)c.rotation.order='ZYX',c.rotation.z=-.5;c.add(H.cyl(2.1,.7,k.mat('#3c4346',{metalness:.7,roughness:.4})));H.put(c,H.cyl(1,.05,blk,{seg:6}),0,0,.7)}
 root.add(slab([[283,838],[293,720],[364,731],[373,808],[360,838]],26,body(),1.2));root.add(slab([[1334,1052],[1387,1083],[1330,1178],[1272,1136]],26,body(),1.2));
 /* ---- ear cup. Local z = outwards, y = up along the cup, x = to the USB-C side */
 const t0=1219,s0=-281,A=H.frame(root,[X(-s0*.992*1+t0*.124),Y(s0*.124+t0*.992),0],[0,0,1],[-.124,.992,0]),Z=s=>(s-s0)*S;/* z runs to -.992,-.124 */
 const sy=(l,c)=>H.ccw([...l,...l.slice().reverse().filter(p=>p[0]).map(([x,y])=>[-x,y])].map(([x,y])=>[x*.126,(c-y)*.131]));
 {const g=H.group(A),p=(a,b,r)=>H.rr(a,b,r,0,0,10),q=(z,d)=>[z,p(73-2*d,83-2*d,Math.max(4,30-d))];const e=k.mat('#0c0d0d',{roughness:.7});
  g.add(H.loft([q(-24,8),q(-24.4,5),q(-22.6,2),q(-19,.3),q(-12,0),q(-6,.6),q(-2,2.4),q(.4,3)],e)[0]);H.put(g,H.plate(p(42,52,16),.6,k.mat('#1b1c1d',{roughness:1}),.2),0,0,-24.9);k.part('speaker',g,{zoom:12,n:[0,0,-1]})}
 {const B=sy([[0,1225],[120,1240],[275,1352],[275,1440],[252,1460],[252,1572],[275,1592],[275,1690],[180,1782],[120,1800],[0,1800]],1517);A.add(H.loft([[Z(-285),H.inset(B,1)],[Z(-278),B],[Z(-228),B],[Z(-205),H.inset(B,3.4)]],body())[0]);
  const Sh=sy([[0,1368],[110,1368],[195,1435],[200,1500],[180,1530],[180,1590],[200,1610],[196,1682],[95,1762],[0,1762]],1618);A.add(H.loft([[Z(-230),Sh],[Z(-172),Sh],[Z(-156),H.inset(Sh,1.8)]],body())[0]);
  const P=sy([[0,1412],[85,1412],[164,1480],[164,1670],[85,1735],[0,1735]],1618),P2=H.inset(P,1);A.add(H.loft([[Z(-160),P],[Z(-142),P],[Z(-138),P2]],dk())[0]);
  /* foot that carries the arm */
  A.add(H.loft([[Z(-262),H.rr(30,22,5,0,-25.5)],[Z(-150),H.rr(27,20,6,0,-25.5)],[Z(-140),H.rr(24,17,6,0,-25.5)]],body())[0]);
  const Yk=sy([[0,1238],[100,1238],[104,1262],[255,1395],[255,1510],[235,1526],[235,1585],[190,1585],[190,1530],[207,1512],[207,1415],[120,1345],[0,1345]],1618);A.add(H.loft([[Z(-245),H.inset(Yk,.4)],[Z(-240),Yk],[Z(-170),Yk],[Z(-164),H.inset(Yk,.8)]],dk())[0]);
  for(const s of [-1,1])H.put(A,H.box(3.2,5,14,.8,blk,.3),s*24.4,8,Z(-250))}
 const face=Z(-138),key=(id,x,y,mk,p={})=>{const g=H.group(A,x,y,face);mk(g);k.part(id,g,{press:.03,zoom:4.6,n:[0,0,1],...p});return g},rub=()=>k.mat('#23292b',{roughness:.8});
 for(const [id,y,pl] of [['volup',20.6,1],['voldn',-2.4,0]])key(id,0,y,g=>{g.add(H.ring(3.5,3,.3,blk));g.add(H.cyl(3,1,rub()));H.put(g,k.box(m(3),m(.6),m(.05),ink),0,0,1.02);if(pl)H.put(g,k.box(m(.6),m(3),m(.05),ink),0,0,1.02)});
 key('talk',0,9,g=>{g.add(H.plate(H.rr(10.6,10.6,3.2),.3,blk,.05));g.add(H.plate(H.rr(9.8,9.8,3),1.3,k.mat('#b9bfc1',{roughness:.5}),.35));H.put(g,H.text('PTT',2.1,'#23292b'),0,-2.9,1.34);const u=H.group(g,-.2,1.2,1.33);H.put(u,H.capsule(0,-.4,0,1.5,.75,.05,'#23292b'),0,0,0);for(const [a,b,c,d] of [[-1.6,-.2,-1.2,-1.5],[-1.2,-1.5,0,-2],[0,-2,1.2,-1.5],[1.2,-1.5,1.6,-.2],[-2.2,2.2,2.2,-2.2]])u.add(H.capsule(a,b,c,d,.18,.05,'#23292b'))});
 key('envmic',-13,-12,g=>{g.add(H.cyl(1.9,.2,k.mat('#565d60',{metalness:.6,roughness:.4})));for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(i*i+j*j<6)H.put(g,H.cyl(.18,.05,'#000000',{seg:8}),i*.6,j*.6,.2)},{press:0});
 /* USB-C and power switch in the slanted lower corners */
 {const cor=(s)=>{const f=H.frame(A,[s*29.4,-27.6,Z(-245)],[0,0,-s],[s*.72,.69,0]);return f},u=cor(1),g=H.group(u);g.add(H.box(10,10,.7,1.2,'#0d1112',.2));H.put(g,H.usbc(8.4,3),0,0,.72);k.part('usbc',g,{zoom:6,n:[0,0,1]});
  const w=H.group(cor(-1));w.add(H.box(10,10,.7,1.2,'#0d1112',.2));H.put(w,H.box(7.6,3.6,.1,1.6,blk,.03),0,0,.7);H.put(w,H.lathe([[0,2],[.9,1.9],[1.4,1.2],[1.6,0]],'#8f1616'),-1.5,0,.7);k.part('power',w,{zoom:6,n:[0,0,1]})}
 /* ---- microphone arm, pivot on the foot */
 const boom=()=>{const g=new T.Group,py=-25,q=(s,t)=>[0,(t0-t)*S-py,Z(s)];g.add(H.lathe([[0,Z(-142)],[8.6,Z(-142)],[9,Z(-130)],[8.8,Z(-70)],[7.4,Z(-38)],[0,Z(-38)]],body()));H.put(g,H.cyl(6.6,.5,k.mat('#23292b',{roughness:.5})),0,0,Z(-38));
  g.add(H.sweep([[...q(-80,1412),8.4,6.2],[...q(-84,1370),8,5.8],[...q(-88,1300),6.4,5],[...q(-88,1200),5.8,4.4],[...q(-84,1000),5.2,3.8],[...q(-76,850),4.8,3.5],[...q(-74,835),4,3]],[1,0,0],body(),8));const fl=H.plate(sy([[0,0],[26,0],[28,8],[46,455],[0,470]],235),.3,k.mat('#1c2225',{roughness:.6}),.1);fl.rotation.x=.045;H.put(g,fl,0,(t0-1080)*S-py,Z(-52)+.1);{const t=H.text('SOLIDCOM SE PRO',2.5,ink,{w:700}),q0=H.group(fl,0,2,.32);t.rotation.z=Pi/2;q0.add(t)}
  g.add(H.sweep([[...q(-74,845),2.9,2.9],[...q(-73,780),3,3]],[1,0,0],body(),18));g.add(H.goose([q(-73,785),q(-73,650),q(-72,500),q(-71,412)],2.05,k.mat('#17191a',{metalness:.5,roughness:.5}),k.mat('#2f3436',{metalness:.6,roughness:.45}),46));
  const f=H.group(g,0,q(0,418)[1],Z(-71));{const n=H.lathe([[0,0],[3.8,0],[3.8,5.5],[0,5.5]],body());n.rotation.set(-Pi/2,0,0);f.add(n);const b=H.loft([[-5.4,H.ccw([[-8.5,16],[8.5,16],[8.5,9],[5,5],[-5,5],[-8.5,9]])],[5.4,H.ccw([[-8.5,16],[8.5,16],[8.5,9],[5,5],[-5,5],[-8.5,9]])]],dk())[0];f.add(b)}
  const e=H.group(f,0,11.6,5.4);e.add(H.box(6.6,4,.5,1.2,blk,.1));H.put(e,k.screen(m(4.6),m(2.4),48,(c,w,h,s)=>{c.fillStyle={green:'#35c759',red:'#ff3b30',yellow:'#ffc61a',off:'#2a2f2f'}[(s.head||{}).led||'green'];c.fillRect(0,0,w,h)}),0,0,.53);k.part('led',e,{zoom:4.6,n:[0,0,1]});
  const mc=H.lathe([[0,14.4],[8.6,14.4],[10.6,15.6],[11.2,17],[13.2,27],[14.8,36],[15.1,41],[14.2,46],[11.8,49.6],[8,51.8],[4,52.4],[0,52.5]],foam(),40);mc.rotation.set(-Pi/2,0,0);f.add(mc);k.part('mic',mc,{zoom:10,n:[0,0,1]});k.part('boom',g,{zoom:16,n:[0,0,1]});return g};
 {const mk=a=>{const p=H.group(A,0,-25,0);p.rotation.z=a;p.add(boom());return p};k.extra('up',mk(-112*Pi/180),true);k.extra('up',mk(0))}
 /* ---- battery side */
 {const n=[.752,-.659],t=170,s=1665,o=[X(s*.752-t*.659),Y(s*.659+t*.752),0],g=H.frame(root,o,[0,0,-1],[.659,.752,0]),oct=(w,h,c)=>H.ccw([[-w+c,h],[w-c,h],[w,h-c],[w,-h+c],[w-c,-h],[-w+c,-h],[-w,-h+c],[-w,h-c]]);/* z of this frame = n */
  const b=H.group(g),Oo=oct(27.6,21.7,9);b.add(H.loft([[0,H.inset(Oo,1)],[1,Oo],[11,Oo],[15,H.inset(Oo,2.6)]],body())[0]);const G=oct(21,16.4,6.5);b.add(H.loft([[14,G],[18,G],[18.8,H.inset(G,1)]],dk())[0]);H.put(b,H.plate(H.inset(G,1.2),.2,k.mat('#0b0e0f',{roughness:.8}),.05),0,0,18.7);
  for(let i=-9;i<=9;i++)for(const up of [1,-1]){const y0=up*4.6,y1=up*14.2,x=i*2.35;const xa=x+up*2.4,xb=x-up*2.4;if(Math.abs(xb)<19.2-Math.max(0,(Math.abs(y1)-9.5))*1&&Math.abs(xa)<19.4)H.put(b,H.capsule(xa,y0,xb,y1,.42,.5,'#1b2225'),(xa+xb)/2,(y0+y1)/2,18.85)}
  H.put(b,H.box(37,6.4,.4,.8,'#151b1d',.1),0,0,18.8);k.part('compart',b,{zoom:10,n:[0,0,1]});
  /* end of the battery, on the same side as USB-C */
  const e=H.frame(g,[-27.6,0,6.4],[0,0,1],[0,1,0]),c=H.group(e);/* x = outwards of the box, z = to the front */
  c.add(H.plate(oct(6.4,14.4,3),1.1,'#1b2124',.3));for(let i=0;i<5;i++)for(const s of [-1,1])H.put(c,k.box(m(8.6),m(.45),m(.25),blk),0,s*(7.4+i*1.2),1.1);H.put(c,H.box(7.4,12,.35,.8,blk,.05),0,0,1.05);H.put(c,H.box(6.6,11.2,.3,.6,'#20272a',.05),0,0,1.2);const tx=H.text('POWER',2.1,ink);tx.rotation.z=Pi/2;H.put(c,tx,1.6,0,1.53);k.part('battery',c,{zoom:7,n:[0,0,1]});
  const u=H.frame(g,[0,-21.7,6.4],[1,0,0],[0,0,1]),z=H.group(u);z.add(H.plate(oct(8,3.4,2.4),1.2,'#1c2326',.4));H.put(z,H.plate(oct(6.6,2.2,1.6),.4,'#0a0c0d',.1),0,0,1.1);for(let i=-4;i<5;i++)H.put(z,k.box(m(.4),m(3.2),m(.2),'#22292c'),i*1.2,0,1.55);k.part('release',z,{press:.03,zoom:6,n:[0,0,1]});
  const p=H.group(g),q=oct(26.4,20.6,9);p.add(H.loft([[-14.4,H.inset(q,5)],[-13.6,H.inset(q,3.4)],[-10,H.inset(q,1)],[-4,q],[-.6,q],[.4,H.inset(q,1)]],k.mat('#0d0e0e',{roughness:.85}))[0]);k.part('rest',p,{zoom:12,n:[0,0,-1]})}
}
function baseSE(k,n){
 const H=HL(k,1/10),T=k.T,m=H.m,S=119.3/780,LW=n==8?154.5:119.3,W2=LW/S,root=H.group(null),ht=34.6,CS=Array.from({length:n},(_,i)=>392+(i-(n-1)/2)*117.2+1),X=x=>(x-392)*S,Zz=y=>(y-190)*S,body=()=>k.mat('#14181a',{roughness:.65});
 /* local z = up, local y = back */
 const up=H.group(root,0,-ht/2,0);up.rotation.x=-Math.PI/2;const rr=(x0,x1,y0,y1,r)=>H.rr((x1-x0)*S,(y1-y0)*S,r,X((x0+x1)/2),-Zz((y0+y1)/2),5);
 const slots=CS.map(c=>H.ccw([[c-47,90],[c-42,85],[c+20,85],[c+48,112],[c+48,255],[c+22,281],[c-42,281],[c-47,276]].map(([x,y])=>[X(x),-Zz(y)])));
 up.add(H.loft([[0,H.inset(rr(392-W2/2,392+W2/2,2,378,3),1.4)],[2.6,H.inset(rr(392-W2/2,392+W2/2,2,378,3),1.2)],[2.6,rr(392-W2/2,392+W2/2,2,378,3)],[33.4,rr(410-W2/2,374+W2/2,34,350,2.6)]],body(),{front:false})[0]);
 up.add(H.plate(rr(410-W2/2,374+W2/2,34,350,2.6),25,body(),.1,slots));up.children[1].position.z=m(8.6);H.put(up,H.plate(H.inset(rr(410-W2/2,374+W2/2,34,350,2.6),.2),1,k.mat('#1a1f21',{roughness:.6}),.5,slots),0,0,33.5);
 const g=H.group(up);slots.forEach((s,i)=>{const c=CS[i];H.put(g,H.plate(s,.3,'#070809',.02),0,0,8.7);const b=H.group(g,X(c+2),-Zz(145),9);b.add(H.box(4.4,10.4,1.2,.5,'#1c2124',.2));for(let j=0;j<5;j++)H.put(b,H.cyl(.75,1.4,H.gold(),{seg:14}),0,4-j*2,1.1)});k.part('slots',g,{zoom:12,n:[0,0,1]});
 {const l=H.group(up,X(393),-Zz(338),34.45);l.add(H.box((W2-120)*S,16*S,.35,.8,'#060708',.05));for(const c of CS){const t=k.screen(m(.9),m(1.7),16,(x,w,h)=>{x.fillStyle='#ff9a2e';x.fillRect(0,0,w,h)});H.put(l,t,X(c)-X(393),0,.38)}k.part('lamps',l,{zoom:12,n:[0,0,1]})}
 {const f=H.face(root,'rear',LW/2-1.2,-7.5,2);f.rotation.x+=0;const a=H.group(f);a.rotation.x=-.087;a.add(H.box(11,17,.5,1.6,'#0e1213',.1));H.put(a,H.usbc(9,3.4),0,-3.6,.5);const z=k.shape([[.2,2],[-1.2,-.3],[-.1,-.3],[-.5,-2.2],[1.2,.4],[.1,.4],[.6,2]].map(p=>p.map(m)));const o=k.ext(z,m(.05),'#aeb5b7',0);H.put(a,o,0,3.6,.5);k.part('dcin',a,{zoom:7,n:[0,0,1]})}
}
