/* EW-DX TS table stands. Sizes in mm, measured on the dimension drawing in Sennheiser's product specification v1.2, p. 3 and 4.
   y = 0 is the table, +z the front with the MUTE button, +x to the right. */
function buildTS(k,pins){
 const U=.06,N=SN(k,U),T=k.T,r=k.group(null,0,0,0);r.scale.setScalar(U);
 const body=k.mat('#232425',{roughness:.7,metalness:.05,envMapIntensity:.32}),panel=k.mat('#17181a',{roughness:.6,metalness:.05,envMapIntensity:.32}),dark=k.mat('#0b0b0c',{roughness:.85,envMapIntensity:.2}),rub=k.mat('#19191a',{roughness:.9,envMapIntensity:.3});
 const lin=(P,z)=>{for(let i=1;i<P.length;i++)if(z<=P[i][0]||i==P.length-1){const [a,b]=[P[i-1],P[i]];return b[1]+(a[1]-b[1])*(b[0]-z)/(b[0]-a[0])}};
 /* height of the top along the middle line (side view), smoothed with a curve; it falls off to both sides */
 const cv=new T.CatmullRomCurve3([[-90,28.8],[-83.35,31.2],[-62,38.2],[-29,42.4],[-8,43],[14,41.3],[30,37.3],[60,26.2],[83.35,14.2],[92,9.6]].map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal').getPoints(240).map(p=>[p.x,p.y]);
 const C=z=>lin(cv,z),H=(x,z)=>C(z)-.0032*x*x;
 /* half of the outline seen from above, from the middle of the back to the middle of the front */
 const half=(()=>{const s=new T.Shape;s.moveTo(0,-83.35);s.lineTo(26.5,-83.35);s.quadraticCurveTo(33.8,-83.2,35.4,-75.9);s.quadraticCurveTo(39.3,-56,41.1,-38.8);s.quadraticCurveTo(41.7,-34.6,45.7,-33.9);s.lineTo(55.5,-32.2);s.quadraticCurveTo(60.1,-31.2,60.1,-25.4);s.bezierCurveTo(59.9,-2,55.4,34,46.4,73.5);s.quadraticCurveTo(44.4,81.4,35.8,82.3);s.quadraticCurveTo(18,83.3,0,83.35);return s.getPoints(14)})();
 const fine=P=>P.flatMap((p,i)=>{const q=P[i+1];if(!q)return [p];const n=Math.ceil(Math.hypot(q.x-p.x,q.y-p.y)/2.5)||1;return Array.from({length:n},(_,j)=>({x:p.x+(q.x-p.x)*j/n,y:p.y+(q.y-p.y)*j/n}))});
 const mirror=Q=>(P=>P.concat(P.slice(1,-1).reverse().map(p=>({x:-p.x,y:p.y}))))(fine(Q.filter((p,i)=>!i||Math.hypot(p.x-Q[i-1].x,p.y-Q[i-1].y)>.01))),out=mirror(half);
 const norms=P=>P.map((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],l=Math.hypot(b.x-a.x,b.y-a.y)||1;return [(b.y-a.y)/l,-(b.x-a.x)/l]});
 const skin=(rings,m)=>{const n=rings[0].length,v=[],ix=[];for(const R of rings)for(const p of R)v.push(...p);for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=2;return o};
 /* patch on the curved top: outline o, off mm above it */
 const patch=(o,off,m,c=[0,0],e=.5)=>{const R=[];for(let i=0;i<=14;i++){const s=.001+i/14*.999;R.push(o.map(p=>{const x=c[0]+(p.x-c[0])*s,z=c[1]+(p.y-c[1])*s;return [x,H(x,z)+off,z]}))}const l=R.at(-1);R.push(l.map(p=>[c[0]+(p[0]-c[0])*1.012,p[1]-e,c[1]+(p[2]-c[1])*1.004]),l.map(p=>[c[0]+(p[0]-c[0])*1.012,p[1]-off-1,c[1]+(p[2]-c[1])*1.004]));return skin(R,m)};
 {const n=norms(out),R=[];for(let i=0;i<=26;i++){const s=.001+i/26*.999;R.push(out.map((p,j)=>{const x=(p.x+n[j][0]*-1.6)*s,z=(p.y+n[j][1]*-1.6)*s;return [x,H(x,z),z]}))}
  const sd=n[3][1]<0?1:-1;/* n must point outwards */
  const ring=(d,fy)=>out.map((p,j)=>{const y=fy(p),t=d+(H(p.x,p.y)-1.6-y)*.155;return [p.x-n[j][0]*sd*t,y,p.y-n[j][1]*sd*t]});
  if(sd<0)for(let i=0;i<=26;i++){const s=.001+i/26*.999;R[i]=out.map((p,j)=>{const x=(p.x+n[j][0]*1.6)*s,z=(p.y+n[j][1]*1.6)*s;return [x,H(x,z),z]})}
  R.push(ring(.45,p=>H(p.x,p.y)-.5),ring(0,p=>H(p.x,p.y)-1.6));for(const t of [.33,.66,1])R.push(ring(0,p=>{const h=H(p.x,p.y)-1.6;return h+(2.4-h)*t}));
  r.add(skin(R,body));
  /* rubber base, 2.4 mm */
  const base=out.map((p,j)=>{const t=(H(p.x,p.y)-4)*.155+.9;return {x:p.x-n[j][0]*sd*t,y:p.y-n[j][1]*sd*t}});buildTS.base=base}
 const line=(P,w=.32,o=.12)=>r.add(k.cable(P.map(([x,z])=>[x,H(x,z)+o,z]),w,dark));
 /* seam across the housing */
 for(const s of [-1,1]){line([[s*20.6,-29.8],[s*34,-28.9],[s*47,-27.4],[s*59.4,-25.5]],.38);const q=[];for(let i=0;i<=6;i++){const y=30-i/6*27.4;q.push([s*(60.05-(32-y)*.155),y,-25.4])}r.add(k.cable(q,.34,dark))}
 /* sunk panel and the raised strip in it */
 const po=(a,zt,b,zb,mid,q,q2=q)=>{const s=new T.Shape;s.moveTo(0,zt);s.lineTo(a-q,zt);s.quadraticCurveTo(a,zt,a+.1,zt+q);s.quadraticCurveTo(mid*2-(a+b)/2,(zt+zb)/2,b,zb-q2);s.quadraticCurveTo(b-.2,zb,b-q2,zb);s.lineTo(0,zb);return mirror(s.getPoints(12))};
 r.add(patch(po(20.6,-61.6,17.6,60.2,21,3.6,6),.12,dark,[0,0],0));r.add(patch(po(20,-60.9,17,59.5,20.4,3.4,5.6),.22,panel,[0,0],0));
 r.add(patch(po(18.1,-54.4,17.6,58.6,19.2,2.6,5.6),.75,panel,[0,0],.2));
 const lit=c=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear()}),blk=c=>k.mat(c,{roughness:.95,metalness:0,envMapIntensity:.12});
 const at=(x,z,o=.75)=>{const d=-Math.atan((C(z+.5)-C(z-.5))),g=k.group(r,x,H(x,z)+o,z);g.rotation.x=-Math.PI/2+d;return g},P=(id,g,o={})=>k.part(id,g,{zoom:7,n:[0,0,1],...o});
 {const g=at(0,-51),c=new T.Group;g.add(c);['red','orange','green','green','green'].forEach((q,i)=>{k.put(c,k.cyl(1,.12,'#0c0c0c'),-7+i*3.5,0,0);k.put(c,k.cyl(.72,.24,lit({red:'#f0382e',orange:'#ffab26',green:'#35d95c'}[q])),-7+i*3.5,0,0)});P('charge',c)}
 {const g=at(0,-46),b=new T.Group;b.add(k.ring(2.8,2.3,.25,'#0a0a0b'));b.add(k.cyl(2.25,.7,blk('#1b1c1d')));g.add(b);P('power',b,{press:.4})}
 {const g=at(0,-39),b=new T.Group;b.add(k.cyl(1,.1,'#0c0c0c'));b.add(k.cyl(.7,.2,'#6e767b'));g.add(b);P('bt',b)}
 /* XLR socket with its PUSH tab */
 {const g=at(0,-11.8,.6),x=new T.Group,m=k.mat('#161718',{roughness:.6,metalness:.2,envMapIntensity:.35});g.add(x);x.add(k.ring(12.7,10.6,1.1,m));x.add(k.ring(10.8,9.2,.8,blk('#080909')));x.add(k.cyl(9.4,.05,'#040404'));x.add(k.ring(9.1,7.1,.6,blk('#0b0c0c')));x.add(k.cyl(6.6,.9,blk('#242628')));k.put(x,k.box(4.4,3.6,.3,'#040404'),0,4.6,.95);
  const h=pins==3?[[4,.05,'1'],[-4,.05,'2'],[0,-4.4,'3']]:[[4.3,1,'1'],[3.3,-2.9,'2'],[0,-4.6,'3'],[-3.3,-2.9,'4'],[-4.3,1,'5']];for(const [a,b,s] of h){k.put(x,k.cyl(pins==3?1.35:1.05,.1,'#000000'),a,b,.87);k.put(x,k.ring(pins==3?1.4:1.1,pins==3?1.1:.85,.12,N.met('#c9b98a')),a,b,.87);N.t(x,s,a,b+(pins==3?2.1:1.8),1,1.3)}
  const p=new T.Group;p.add(k.rbox(5.2,8,1.2,.5,N.met('#aeb3b5'),.1));k.put(p,k.rbox(10.6,5.8,1.1,2.6,N.met('#c9cdcf',.6,.35),.3),0,3.2,3.2);k.put(p,k.box(5,1,3.2,N.met('#aeb3b5')),0,2.6,1.8);N.t(p,'PUSH',0,2.4,4.36,1.8,{color:'#333638'});k.put(x,p,0,9.2,0);P('xlr',x,{zoom:7.5});P('push',p)}
 /* MUTE button with a lit frame */
 {const tz=(w0,w1,h,q)=>{const s=new T.Shape;s.moveTo(-w1+q,-h);s.lineTo(w1-q,-h);s.quadraticCurveTo(w1,-h,w1,-h+q);s.lineTo(w0,h-q);s.quadraticCurveTo(w0,h,w0-q,h);s.lineTo(-w0+q,h);s.quadraticCurveTo(-w0,h,-w0,h-q);s.lineTo(-w1,-h+q);s.quadraticCurveTo(-w1,-h,-w1+q,-h);return s};const z=41.6;for(const [ex,c,e] of [[0,'#8cf5a4','#2fd65a'],[1,'#ff6a60','#ee2015']]){const g=at(0,z,.8),b=new T.Group;g.add(b);b.add(k.ext(tz(18.1,16.7,12.4,2.6),.7,blk('#0c0d0d'),.2));k.put(b,k.ext(tz(16.7,15.4,11,2.2),.9,lit(e),.15),0,0,.3);k.put(b,k.ext(tz(14.1,12.9,8.8,1.4),1.1,blk('#101112'),.2),0,0,.5);
   const w=(pts)=>k.put(b,k.cable(pts.map(p=>[p[0],p[1],0]),.28,'#eef0f0'),0,0,1.95);w([[2.8,4.2],[1.6,3],[.6,.9]]);w([[.6,.9],[1.8,-.2],[1.9,-.5],[.8,-1.4]]);w([[.8,-1.4],[1,-2.8],[3,-3.1]]);for(let i=0;i<3;i++){const R=1.4+i*1.25;w([-.55,-.28,0,.28,.55].map(a=>[-Math.cos(a)*R+.4,-1+Math.sin(a)*R]))}
   k.extra('muted',g,!ex);P('mute',b,{press:.6})}}
 /* back: USB-C */
 {const z=-83.35+(31.2-19.68)*.155-.25,g=k.face(null,'right',0,19.68,z);r.add(g);g.rotation.x=.155;const u=new T.Group;u.add(k.rbox(11.6,6,.25,2.9,'#0c0d0d',.05));k.put(u,k.frame(9,3.3,.35,.4,1.6,N.met('#a9aeb0')),0,0,.2);k.put(u,k.box(6.6,.8,.3,'#5d6365'),0,0,.35);g.add(u);k.part('usb',u,{zoom:7,n:[0,0,1]})}
 /* underside. In this face x is +x and y runs to the front */
 {const B=k.face(null,'bottom',0,0,0);r.add(B);const sh=new T.Shape(buildTS.base.map(p=>new T.Vector2(p.x,p.y))),hole=new T.Path;const hz0=-75.4,hz1=-11.6,hw=21.2;[[-hw,hz0],[hw,hz0],[hw,hz1],[-hw,hz1]].forEach(([x,y],i)=>i?hole.lineTo(x,y):hole.moveTo(x,y));sh.holes.push(hole);const p=k.ext(sh,2.4,rub,.3);k.put(B,p,0,0,-2.45);
  const bed=k.group(B,0,(hz0+hz1)/2,0);k.put(bed,k.frame(44.6,66,.5,1.6,2,'#242627'),0,0,-.1);
  /* compartment, seen with the battery out */
  const L=hz1-hz0,in1=new T.Group;bed.add(in1);k.put(in1,k.rbox(42.4,L,.4,1,'#1d1f20',.05),0,0,-17);for(const s of [-1,1]){k.put(in1,k.box(.8,L,16.6,'#202223'),s*21.2,0,-8.5);k.put(in1,k.box(42.4,.8,16.6,'#202223'),0,s*L/2,-8.5)}
  for(const s of [-1,1]){const c=new T.Group;c.add(k.rbox(11,7.8,2.6,.5,'#0c0d0d',.1));for(let i=0;i<4;i++)k.put(c,k.box(1,3,.6,N.met('#d9b45a',.8,.3)),-3.9+i*2.6,-1.6,2.8);k.put(in1,c,s*6,-56.3-(hz0+hz1)/2,-16.6)}k.put(in1,N.screw(3.2,'#85898b'),0,-33-(hz0+hz1)/2,-16.6);k.part('bay',in1,{zoom:9,n:[0,0,1]});
  const mk=()=>{const b=new T.Group;b.add(k.rbox(41,L-2.4,15.4,1.6,'#2c2e30',.3));k.put(b,k.frame(38.4,L-5,.3,.4,1.6,'#0f1011'),0,0,15.4);const s=k.shape([[-15,-26],[11,-26],[15,-22],[15,24],[-15,24]]);k.put(b,k.ext(s,.15,'#37393b',.02),0,0,15.4);return b};
  const b1=mk();k.put(bed,b1,0,0,-15.6);k.part('battery',b1,{zoom:9,n:[0,0,1]});k.extra('open',b1,true);const b2=mk();k.put(bed,b2,-64,-8,-8);k.extra('open',b2);k.part('battery',b2,{zoom:11,n:[0,0,1]});
  {const u=new T.Group;u.add(k.rbox(16.6,2.6,1.6,.5,'#4a4d50',.15));for(const s of [-1,1])k.put(u,k.rbox(4,4.6,1.1,1,'#1d1f20',.1),s*10,1.2,-.2);k.put(B,u,0,-77.6,-1.55);k.part('unlock',u,{zoom:6,n:[0,0,1]})}
  for(const [x,z] of [[24.7,-69.7],[45,-20],[33.7,70]])for(const s of [-1,1]){const g=new T.Group;g.add(k.ring(4.4,3.3,.25,'#0e0f0f'));g.add(k.cyl(3.3,.1,'#080809'));k.put(g,N.screw(2.5,'#7f8385'),0,0,.05);k.put(B,g,s*x,z,.02);g.scale.z=.35}
  {const g=k.ext(k.shape([[-20.4,-2.7],[-20.4,-2.7],[22.4,-2.7],[22.4,64.6],[-20.4,64.6],[-20.4,2.4],[-15.4,-2.7]].slice(2).concat([[-15.4,-2.7]])),.15,'#0d0e0f',.02);k.put(B,g,0,0,.02)}
  {const g=new T.Group;g.add(k.cyl(12.2,.12,'#0c0d0d'));g.add(k.ring(12.2,11.2,.35,'#2a2c2d'));g.add(k.ring(7.2,6.7,.2,'#2a2c2d'));g.add(k.cyl(6.7,.2,'#141516'));const b=k.cyl(3,.9,'#3a3d3f');g.add(b);k.put(B,g,-34.4,24.7,.02);k.part('sync',g,{zoom:6.5,n:[0,0,1]})}
  {const g=new T.Group;g.add(k.ring(5,4.7,.06,'#4a9be0'));k.put(g,k.box(5,.25,.06,'#4a9be0'),0,0,.03);k.put(g,k.box(.25,5,.06,'#4a9be0'),0,0,.03);k.put(B,g,0,13,.2);k.part('qi',g,{zoom:8,n:[0,0,1]})}}
 return r}
