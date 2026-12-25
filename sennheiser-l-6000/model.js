/* L 6000. Case, front covers, frames and back from Sennheiser's own CAD file; openings and batteries of LM 6060 and LM 6061 from the drawing in the product specification v2.4;
   openings of LM 6062 and LM 6070 from the photos on pages 22 and 23 of the Digital 6000 manual. x = 0 is the middle, y = 0 the middle of the height, z = 0 is 135 mm from the CAD origin. */
function buildL6(k,mod){
 const N=SN(k,.036),T=k.T,g=N.root(),dk=N.paint('#121213'),blk=N.paint('#141516'),fr=k.mat('#17191a',{roughness:.7,metalness:.05,envMapIntensity:.35}),INK='#e9eceb',ZF=156,ZB=-166.5,ink=(o)=>(o.traverse(m=>{if(m.isMesh)m.userData.ink=1}),o);
 /* case, open at the front */
 k.put(g,k.box(423,1.6,304,dk),0,20.9,-13.5);k.put(g,k.box(423,1.6,304,dk),0,-20.6,-13.5);k.put(g,k.box(422,40,1.5,dk),0,0,ZB+1);k.put(g,k.box(422,41,2,'#060606'),0,0,20);
 /* side frames with handles, slots and rack ears: the same part as on the EM 6000 */
 {const D0=163.75,s=new T.Shape,a=-22.5-D0,b=350-D0,h=22,r=7;s.moveTo(a+r,-h);s.lineTo(b-r,-h);s.quadraticCurveTo(b,-h,b,-h+r);s.lineTo(b,h-r);s.quadraticCurveTo(b,h,b-r,h);s.lineTo(a+r,h);s.quadraticCurveTo(a,h,a,h-r);s.lineTo(a,-h+r);s.quadraticCurveTo(a,-h,a+r,-h);
  const hole=(u,v,w,t,q)=>{const p=new T.Path,x=u-w/2,y=v-t/2;p.moveTo(x+q,y);p.lineTo(x+w-q,y);p.quadraticCurveTo(x+w,y,x+w,y+q);p.lineTo(x+w,y+t-q);p.quadraticCurveTo(x+w,y+t,x+w-q,y+t);p.lineTo(x+q,y+t);p.quadraticCurveTo(x,y+t,x,y+t-q);p.lineTo(x,y+q);p.quadraticCurveTo(x,y,x+q,y);s.holes.push(p)};
  hole(332.7-D0,0,23,32,4);hole(-9.9-D0,0,13,32,3.5);const px=[166,194,222,250,1268,1296];for(let i=338;i<=1178;i+=28)px.push(i);for(const p of px)for(const v of [8.4,-8.4])hole(p/4-22.5-D0,v,2.8,12.8,1.4);for(const p of [296,1224])for(const v of [11.2,-11.2])hole(p/4-22.5-D0,v,2.8,7,1.4);
  for(const e of [1,-1]){const m=k.ext(s,6,blk,.5);m.rotation.y=-Math.PI/2;m.position.x=e>0?218.2:-212.2;g.add(m);const c=k.box(.2,34,300,'#050506');c.position.set(e*212.4,0,-12);g.add(c);
   for(const y of [51.5,283.5]){const w=N.screw(3.7,'#8d9090');w.rotation.y=e*Math.PI/2;w.position.set(e*217.6,0,y-D0);g.add(w)}
   const es=new T.Shape,W=23.4,q=4;es.moveTo(0,-22);es.lineTo(W-q,-22);es.quadraticCurveTo(W,-22,W,-22+q);es.lineTo(W,22-q);es.quadraticCurveTo(W,22,W-q,22);es.lineTo(0,22);es.closePath();for(const v of [16,-16]){const p=new T.Path,hx=14.65,w=5.5,t=3.3;p.moveTo(hx-w+t,v-t);p.lineTo(hx+w-t,v-t);p.absarc(hx+w-t,v,t,-Math.PI/2,Math.PI/2);p.lineTo(hx-w+t,v+t);p.absarc(hx-w+t,v,t,Math.PI/2,Math.PI*1.5);es.holes.push(p)}
   const E=k.ext(es,4,blk,.4),G=k.group(g,e*218.2,0,(e>0?317:321)-D0);if(e<0)G.rotation.y=Math.PI;G.add(E);if(e>0)k.part('rack',G,{zoom:7});
   const fl=k.ext(k.shape([[0,0],[5,0],[0,-16]]),43,k.mat('#141516',{roughness:.95,metalness:0,envMapIntensity:.35,side:2}),.3);fl.rotation.x=Math.PI/2;fl.position.set(e*218.2,21.5,317.4-D0);if(e<0)fl.scale.x=-1;g.add(fl)}}
 const f=k.face(null,'left',0,0,ZF),r=k.face(null,'right',0,0,ZB);g.add(f,r);
 const col=(m,pick,off)=>k.screens.push(s=>{const v=pick(s.slot===undefined?{main:'white',warn:'',slot:mod=='cap'?'':'yellow'}:s);m.material.color.set({white:'#ffffff',red:'#ff3528',yellow:'#ffc933',green:'#33d65a'}[(v||'').split(/[!/]/)[0]]||off).convertSRGBToLinear()}),lamp=(q,pick,off='#33373a')=>{const G=new T.Group;G.add(k.cyl(q+.35,.05,'#060707'));const m=k.cyl(q,.2,'#fff');m.material=new T.MeshBasicMaterial({color:off});G.add(m);col(m,pick,off);return G};
 /* narrow front with the two lights and the reset hole */
 k.put(f,k.rbox(25.8,43.8,17.4,1.1,fr,.3),-198.85,0,-17.4);
 k.part('pwr',k.put(f,lamp(1.25,s=>s.main),-203.8,-8.5,.02),{zoom:3,n:[0,0,1]});k.part('warn',k.put(f,lamp(1.25,s=>s.warn,'#3a1f1d'),-194,-8.5,.02),{zoom:3,n:[0,0,1]});
 {const G=new T.Group;G.add(k.ring(1.5,1.1,.05,'#2a2d2f'));G.add(k.cyl(1.1,.06,'#000'));k.part('reset',k.put(f,G,-198.9,-13.2,.02),{zoom:3,n:[0,0,1]})}
 N.power(f,-203.8,-4.4,.06,1.15,INK);{const y=-4.3,x=-194,L=[[0,1.5],[1.65,-1.35],[-1.65,-1.35]],s=k.shape(L),p=new T.Path;[[0,1.02],[-1.22,-1.1],[1.22,-1.1]].forEach(([a,b],i)=>i?p.lineTo(a,b):p.moveTo(a,b));p.closePath();s.holes.push(p);const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:INK}));m.userData.ink=1;k.put(f,m,x,y,.06);k.put(f,ink(k.box(.28,1,.02,INK)),x,y-.15,.06);k.put(f,ink(k.box(.28,.28,.02,INK)),x,y-.85,.06)}
 /* fronts of modules and dummy covers */
 const scr=(q,x,y)=>{k.put(q,k.ring(3.6,2.7,.12,'#0c0d0d'),x,y,-.02);k.put(q,N.screw(2.6,'#2b2d2f'),x,y,-.95)};
 const gold=k.mat('#cfae5a',{metalness:.7,roughness:.35}),pcb='#1f5a3a',cav=N.paint('#060707');
 const front=(hs)=>{const q=new T.Group,s=new T.Shape,w=49.4,h=21.9,R=1.2;s.moveTo(-w+R,-h);s.lineTo(w-R,-h);s.quadraticCurveTo(w,-h,w,-h+R);s.lineTo(w,h-R);s.quadraticCurveTo(w,h,w-R,h);s.lineTo(-w+R,h);s.quadraticCurveTo(-w,h,-w,h-R);s.lineTo(-w,-h+R);s.quadraticCurveTo(-w,-h,-w+R,-h);
  for(const [x,y,a,b,t] of hs){const p=new T.Path,X=x-a/2,Y=y-b/2;p.moveTo(X+t,Y);p.lineTo(X+a-t,Y);p.quadraticCurveTo(X+a,Y,X+a,Y+t);p.lineTo(X+a,Y+b-t);p.quadraticCurveTo(X+a,Y+b,X+a-t,Y+b);p.lineTo(X+t,Y+b);p.quadraticCurveTo(X,Y+b,X,Y+b-t);p.lineTo(X,Y+t);p.quadraticCurveTo(X,Y,X+t,Y);s.holes.push(p);
   const c=k.mesh(new T.BoxGeometry(a+.6,b+.6,64),k.mat('#0a0b0c',{side:T.BackSide,roughness:1,envMapIntensity:.15}));k.put(q,c,x,y,-32.6-.6)}
  k.put(q,k.ext(s,hs.length?6:17.4,fr,.3),0,0,hs.length?-6:-17.4);if(hs.length)for(const [x,y,a,b] of [[0,21.1,98.8,1.5],[0,-21.1,98.8,1.5],[48.7,0,1.4,42],[-48.7,0,1.4,42]])k.put(q,k.box(a,b,12,fr),x,y,-11.4);for(const x of [42.2,-42.2])for(const y of [15.9,-15.9])scr(q,x,y);return q};
 const conn=(q,x,y,n,p=2.5)=>{k.put(q,k.box(n*p+1,5,1,pcb),x,y,-63.5);for(let i=0;i<n;i++)k.put(q,k.box(1.1,3.6,2.4,gold),x+(i-(n-1)/2)*p,y,-62.4)};
 const lm={
  lm60:()=>{const q=front([[-18,-.3,26,34,2.6],[18,-.3,26,34,2.6]]);for(const x of [-18,18]){k.put(q,k.box(5,3,44,cav),x-10.6,8,-28);k.put(q,k.box(3,4,40,cav),x-11.8,3.5,-26);k.put(q,k.box(2.4,13,38,cav),x-12,-7.5,-30);conn(q,x,2,4)}return q},
  lm61:()=>{const q=front([[0,-.5,65,36.4,3]]);for(const y of [-.9,-17.4])for(const e of [1,-1])k.put(q,k.box(5,2.4,56,cav),e*30.2,y,-30);k.put(q,k.box(65,.8,1.5,'#050505'),0,-.9,-63);conn(q,0,7,4);conn(q,0,-9.5,4);return q},
  lm62:()=>{const q=front([[0,-.5,40.5,31,2]]);k.put(q,ink(k.frame(65,36.4,.04,.35,2.4,'#060707')),0,-.5,.02);for(const y of [-.7,-15.3])for(const e of [1,-1])k.put(q,k.box(4,2.2,56,cav),e*18.4,y,-30);conn(q,2,6.6,4);conn(q,2,-8.4,4);return q},
  lm70:()=>{const q=front([[0,-.5,40.5,31,2]]);k.put(q,ink(k.frame(65,36.4,.04,.35,2.4,'#060707')),0,-.5,.02);for(const y of [-.7,-15.3])for(const e of [1,-1]){k.put(q,k.box(6,2.6,50,cav),e*17.4,y,-30);k.put(q,k.box(3,7,30,cav),e*18.9,y+7.6,-34)}conn(q,2,6.6,3,3);conn(q,2,-8.4,3,3);return q},
  cover:()=>{const q=front([]);return q}};
 const slot=(i,id)=>{const q=lm[id](),x=-136.05+i*99.4,G=k.group(f,x,0,0);G.add(q);k.part(id=='cover'?'cover'+(i+1):id,q,{zoom:6,n:[0,0,1]});if(id=='cover')return;
  k.put(G,lamp(1.2,s=>s.slot),-34.5,8.5,.02);k.put(G,lamp(1.2,s=>s.slot),34.4,-8.5,.02);if(i==0){const m=k.group(G,0,0,0);const a=lamp(1.2,s=>s.slot),b=lamp(1.2,s=>s.slot);k.put(m,a,-34.5,8.5,.05);k.put(m,b,34.4,-8.5,.05);k.part('leds',m,{zoom:5,n:[0,0,1]})}
  const B=new T.Group,pk=k.mat('#1a1c1d',{roughness:.7,envMapIntensity:.35});if(id=='lm60')for(const e of [-18,18]){const h=k.group(B,e,-1.2,0);h.add(k.rbox(22,29,3,3,pk,.6));k.put(h,k.rbox(17.3,22.4,27.9,2.6,pk,1.2),0,-.3,0);k.put(h,k.box(19,25,40,pk),0,0,-20)}
  if(id=='lm61')for(const [y,h] of [[7.9,15.6],[-8.7,15.6]]){k.put(B,k.rbox(61.4,h,14.6,3.2,pk,1.6),0,y,0);k.put(B,k.box(60,h-1,50,pk),0,y,-25)}
  if(B.children.length){G.add(B);k.extra('bat',B)}};
 (mod=='cap'?['cover','cover','cover','cover']:['lm60','lm61','lm62','lm70']).forEach((id,i)=>slot(i,id));
 /* light edge of the case above the fronts */
 k.put(g,k.box(424,.5,1.2,k.mat('#b9bcbb',{roughness:.6})),0,21.9,138);
 /* back */
 const X=x=>x-209.2,bt=(s,x,y,h=2.1,q={})=>N.t(r,s,X(x),y,.14,h,{w:500,color:INK,...q}),B=(id,o,x,y,q={})=>k.part(id,k.put(r,o,X(x),y,q.z??.1),{zoom:5,n:[0,0,1],...q});
 k.put(r,k.rbox(422,41.5,.2,.8,dk,.03),0,.2,-.1);
 for(let c=0;c<34;c++)for(const [i,y] of [13.7,8.7,3.7,-3.3,-8.3,-13.3].entries()){if(c<28&&!(i==0&&c>17&&c<21)||c>=28){const x=c<28?66.7+7.5*c:321.7+7.5*(c-28),h=ink(k.cyl(1.6,.04,'#000'));k.put(r,h,X(x),y,.11)}}
 k.put(r,N.screw(2.7,'#a3a7a8'),0,14.7,.1);bt('Do not cover ventilation holes',209.2,-17.6,2);
 {const G=new T.Group,s=k.shape([[-19,-11],[19,-11],[25,-4],[25,4],[19,11],[-19,11],[-25,4],[-25,-4]]);G.add(k.ext(s,2.4,'#0c0c0d',.5));k.put(G,k.frame(33,24.5,3,3.4,4,'#101011'),0,0,1.2);k.put(G,k.box(26.4,17.8,.1,'#030303'),0,0,2.5);k.put(G,k.ext(k.shape([[-10,-5.5],[10,-5.5],[10,2.4],[6.6,5.8],[-6.6,5.8],[-10,2.4]]),1.2,'#111112',.2),0,0,2.5);for(const [x,y] of [[-6.8,1.9],[6.8,1.9],[0,-2.2]])k.put(G,k.box(2,4,2.6,N.met('#c3a86a',.75,.35)),x,y,3.9);for(const e of [1,-1])k.put(G,N.screw(2.9,'#a3a7a8'),e*20,0,2.4);B('mains',G,29.05,-.4);bt('~100–240 V 50/60 Hz',29.05,-14.6,2);bt('max 85 W',29.05,-17.4,2)}
 N.box(r,X(284.9),-19.3,X(304.7),17.6,.12,'#c9cccb',1.6,.28);bt('Ethernet',294.8,14.4,2.3);B('eth',N.rj45(16.7,13.7),294.8,-6.5,{zoom:4});bt('RJ-45',294.8,-16.7,2.3);
 for(const [x,y,w,h] of [[372.6,12.6,14.4,.3],[365.4,6.2,.3,12.8],[406.5,-14,14.4,.3],[413.6,-7.6,.3,12.8]])k.put(r,ink(k.box(w,h,.03,'#c9cccb')),X(x),y,.12);
 return g}
