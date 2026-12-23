/* Riedel NSA-002A in millimeters, 1 unit = 40 mm (S). z = 0 is the front plate, z = -275.5 the rear plate.
   Sizes: drawings on page 21 (217.5 x 275.5 x 44 mm). Front and rear: figures 1 and 2 (8.07 px per mm, center 885.5 / 887, 493.5). Bumpers: figures 9, 22 and 23. Rack kit: figure 10. */
window.NSA_BUILD=k=>{
 const R=RIEDEL(k),{T,S,b,put,body,glow,blk,steel,gold,rb,cyl,ring,text,flat,lathe,ext,poly,rrs,holeR}=R,W=217.5,H=44,D=275.5,A=(x,y)=>[(x-885.5)/8.07,(493.5-y)/8.07],B=(x,y)=>[(x-887)/8.07,(493.5-y)/8.07],w='#cfd4d4';
 const lid=glow('#23282c','#0b0d0f'),plate=body('#36403f'),plateR=glow('#232b2a','#263130'),shellF=glow('#94959b','#2e2f33'),shellR=k.mat('#7f8085',{roughness:.5,metalness:.3,envMapIntensity:.55}),cupR=k.mat('#1c1d20',{roughness:.7,metalness:0,envMapIntensity:.3}),cupF=glow('#2a2b30','#141518'),rub=glow('#202123','#0a0a0b'),hole=body('#050608');
 const box=new T.Group;k.scene.add(box);
 /* the case is two folded halves with a seam along the side */
 for(const [y,h] of [[11,21.8],[-11,21.8]])k.put(box,k.box(W*S,h*S,(D-3)*S,lid),0,y*S,-D/2*S);for(const y of [21.3,-21.3])k.put(box,k.box(W*S,1.300*S,D*S,lid),0,y*S,-D/2*S);k.part('body',box,{zoom:14,at:[0,22*S,-120*S],n:[0,1,.5]});
 for(const [y,n] of [[22,'top'],[-22,'bottom']]){const f=k.face(null,n,0,y*S,0);for(const z of [7.5,D-7.5])put(f,R.scw(3.2),[0,n=='top'?z:-z],0)}for(const d of [-1,1]){const f=k.face(null,d>0?'rear':'front',d*W/2*S,0,0);put(f,R.scw(3),[d>0?D/2:-D/2,4.5],0)}
 const f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-D*S);
 for(const [F,m] of [[f,plate],[r,plateR]]){put(F,rb(W-.8,41.400,1.200,.2,m,.1),[0,0],-1);for(const y of [352,633])for(let i=0;i<27;i++)put(F,flat(k.rbox(5.700*S,2.100*S,.12*S,1.050*S,hole,0)),A(72+i*62.6,y),.2)}
 /* round XLR connectors, as in the drawings. pins: 1 top right, 2 top left on the female, the other way round on the male; 3 at the bottom */
 const P=[[-4.1,0],[4.1,0],[0,-4]],xf=shell=>{const g=new T.Group;g.add(lathe([[10.9,0],[10.9,3.400],[10.2,4],[9.200,4],[9,1],[8,1],[8,3.600],[0,3.600]],shell,36));for(const [x,y] of P)k.put(g,flat(cyl(1.350,.12,hole)),x*S,y*S,3.620*S);k.put(g,flat(ring(9.100,8,.1,hole)),0,0,1.050*S);
   const t=k.rbox(10.9*S,5.200*S,2.600*S,1.800*S,shell,.4*S);k.put(g,t,0,13.600*S,1.800*S);k.put(g,k.box(5*S,4*S,2*S,shell),0,10.600*S,1.800*S);return g},
  xm=shell=>{const g=new T.Group;g.add(lathe([[10.9,0],[10.9,2.600],[10.4,3],[8,3],[7.800,.300]],shell,36));g.add(flat(cyl(7.800,.15,shell==shellF?cupF:cupR)));for(const [x,y] of P){const p=cyl(1.200,2.700,shell);k.put(g,p,x*S,y*S,0)}return g};
 [236,421,607,793].forEach((x,i)=>{k.part('in',put(f,xf(shellF),A(x,493),.2),{zoom:4});text(f,'IN '+(i+1),A([166,351,536,721][i],389),2.300,{c:w,z:.25})});[977,1163,1348,1534].forEach((x,i)=>{k.part('out',put(f,xm(shellF),A(x,493),.2),{zoom:4});text(f,'OUT '+(i+1),A([914,1100,1285,1469][i],389),2.300,{c:w,z:.25})});
 put(f,k.box(178*S,.9*S,.06*S,blk),A(730,605),.22);text(f,'NSA-002A',A(1668,600),2.600,{c:w,z:.25});
 [196,381].forEach((x,i)=>{k.part('in',put(r,xf(shellR),B(x,493),.2),{zoom:4});text(r,'IN '+(i+5),B([126,311][i],389),2.300,{c:w,z:.25})});[566,752].forEach((x,i)=>{k.part('out',put(r,xm(shellR),B(x,493),.2),{zoom:4});text(r,'OUT '+(i+5),B([504,689][i],389),2.300,{c:w,z:.25})});
 k.part('mode',put(r,(()=>{const g=new T.Group;g.add(cyl(1.900,.4,blk));g.add(cyl(1.500,1.700,glow('#1b1c1e','#202123')));return g})(),B(900,424),.2),{zoom:3,press:1});text(r,'Mode',B(900,458),2.500,{c:w,z:.25});
 const COL={blue:'#2f6bff',violet:'#a24bff',green:'#22d05a',orange:'#ff9a1f',red:'#ff2b2b',off:'#8d93a6'},led=[];for(const [id,y] of [['lmode',490],['lstate',532],['lptp',573]]){const m=new T.MeshBasicMaterial({color:'#8d93a6',toneMapped:false}),q=k.mesh(new T.SphereGeometry(1.600*S,20,12),m);q.scale.z=.45;q.castShadow=false;q.userData.ink=1;k.part(id,put(r,q,B(900,y),.3),{zoom:2.600});led.push(m)}
 k.screens.push(s=>{const L=s.led||['blue','green','green'];led.forEach((m,i)=>m.color.set(COL[L[i].split(' ')[0]]||COL.off).convertSRGBToLinear())});
 for(const [id,m,y,t,ty] of [['gpi',0,414,'GPI',478],['gpo',1,541,'GPO',608]]){k.part(id,put(r,(()=>{const g=R.dsub(!!m);g.scale.set(.98,.95,1);return g})(),B(1079,y),.2),{zoom:3.200});text(r,t,B(1079,ty),2.400,{c:w,z:.25})}
 k.part('eth',put(r,R.rj(16.9,13.700,1,R.LED),B(1311,447),.2),{zoom:3.400});k.part('eth',put(r,R.rj(16.9,13.700,0,R.LED),B(1311,558),.2),{zoom:3.400});for(const [t,y] of [['ETH 1(PoE)',438],['ETH 2(PoE)',567]]){const q=k.text(t,{h:2.200*S,color:w,w:600});q.rotation.z=Math.PI/2;put(r,q,B(1396,y),.25)}
 k.part('mains',put(r,(()=>{const g=new T.Group,s=rrs(30.5,22,4),c=[[-11.500,-7.600],[11.500,-7.600],[11.500,3.800],[7.700,7.600],[-7.700,7.600],[-11.500,3.800]],p=new T.Path;c.reverse().forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*S,y*S));p.closePath();s.holes.push(p);g.add(ext(s,5,shellR,.5));g.add(flat(k.box(27*S,18*S,.1*S,body('#3a3b3f'))));for(const [x,y] of [[0,2.900],[-7,-1.700],[7,-1.700]])k.put(g,k.box(2*S,4*S,4*S,gold),x*S,y*S,2.200*S);return g})(),B(1558,467),.2),{zoom:4});text(r,'100-240V AC  50/60 Hz  max 0.6 A',B(1577,587),2.100,{c:w,z:.25});
 /* ---- rubber bumpers SPK-001 ---- */
 {const G=new T.Group;for(const fr of [1,0])for(const d of [-1,1]){const g=new T.Group,C=(xi,yi,dep)=>{const X=120.050,Y=30.400,i=76.700,p=[[i,-Y],[X,-Y],[X,Y],[i,Y],[i,yi],[xi,yi],[xi,-yi],[i,-yi]];return ext(poly(p),dep,rub,1.200)};
   const lip=C(103,21,8.250);g.add(lip);const m=C(108.800,22.100,85.400);m.position.z=-85.400*S;g.add(m);
   for(const u of [1,-1]){const s=rrs(20,48.600,10);holeR(s,0,0,13.500,42.700,6.700);const o=ext(s,2.900,rub,.8),q=new T.Group;q.add(o);q.add(flat(k.rbox(13.500*S,42.700*S,.2*S,6.700*S,body('#0c0d0e'),0)));q.rotation.x=-u*Math.PI/2;k.put(g,q,98.700*S,u*30.300*S,(8.250-47.900)*S)}
   const e=new T.Group;for(const z of [-23.800,-66.800])for(const y of [13,-13]){const c=R.scw(4.200);c.rotation.y=Math.PI/2;k.put(e,c,120.100*S,y*S,z*S)}g.add(e);
   /* mirror by turning: the bumper is the same upside down */
   if(d<0){const t=new T.Group;g.rotation.z=Math.PI;t.add(g);t.position.z=fr?0:-D*S;if(!fr)t.rotation.y=Math.PI;G.add(t)}else{const t=new T.Group;t.add(g);t.position.z=fr?0:-D*S;if(!fr)t.rotation.y=Math.PI;G.add(t)}}
  k.scene.add(G);k.part('bump',G,{zoom:11,at:[98*S,31*S,-20*S],n:[.3,.8,.6]});k.extra('bump',G)}
 /* ---- rack kit RMK-001, one device ---- */
 {const G=new T.Group,gr=glow('#3d4347','#101213'),q=k.face(G,'left',0,0,0),ear=(x0,x1,sx)=>{const s=rrs(x1-x0,H,1);for(const y of [15.900,-15.900])holeR(s,sx-(x0+x1)/2,y,10,6.500,3);put(q,ext(s,2.500,gr,.2),[(x0+x1)/2,0],-2.500)};ear(-132.500,-109,-124.500);ear(109,350.200,342);
  for(const d of [-1,1])k.put(G,k.box(1.500*S,43*S,85*S,gr),d*109.500*S,0,-44*S);
  k.scene.add(G);k.part('rack',G,{zoom:14,at:[225*S,0,0]});k.extra('rack',G)}
};
