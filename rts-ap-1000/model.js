/* 3D model of the RTS AP-1000 NOMAD access point, gray (g) and white (w). S = 0.04 units per mm.
   Outline 229 x 194 x 67 mm from the data sheet. Front from the maker's photos, back from the vector drawing on p. 14 (6.64 px/mm),
   connectors and bottom holes from the drawing on p. 15, depths from the isometric drawings on p. 65-71, wall bracket from p. 63.
   World axes in mm: x to the right seen from the front, y up from the bottom edge, z towards the viewer; z = 0 is the rearmost face, 17 the back of the case, 67 the front. */
function AP1000Model(k,id){
const T=k.T,S=.04,P=HDParts(k,S),{rb,rg,cy,put,C}=P,WH=id=='w';
const HOLE=new T.MeshBasicMaterial({color:'#050505'}),INK=WH?'#1c1d1f':'#cfd1d2';
const m=(c,r=.62)=>P.dark(C(c),r);
const WING=m(WH?'#696c6f':'#101011',.8),MID=m(WH?'#929496':'#242526',.8),BACK=m(WH?'#85888a':'#28292a',.88),REAR=WH?m('#4c4c4c',.88):BACK,RIM=m(WH?'#a2a4a6':'#303132',.7),RIB=m(WH?'#74777a':'#181819',.75),IN=m('#131415',.85),IN2=m('#1a1b1c',.85),HNG=m(WH?'#6c6f72':'#18191a',.5),FOAM=m('#0c0c0d',.98),BLACK=m('#0b0c0d',.5),KEY=m('#0f1011',.55),
 NICK=k.mat('#66686a',{metalness:.85,roughness:.32}),ZINC=k.mat('#55575a',{metalness:.7,roughness:.42}),PAPER=m('#b4b6b6',.6),BOLT=m('#222326',.45);
const root=k.group(null,0,-4.58,-1.35);
/* ---------- helpers ---------- */
const CR=Math.cos(28*Math.PI/180);
const solid=(tris,mat)=>{const pos=[],fn=[],at=new Map,key=p=>p.map(v=>Math.round(v*200)).join();tris.forEach((t,i)=>{const [a,b,c]=t,u=b.map((v,j)=>v-a[j]),w=c.map((v,j)=>v-a[j]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;fn.push([...n.map(v=>v/l),l]);for(const p of t){const q=key(p);at.has(q)||at.set(q,[]);at.get(q).push(i)}});
 const nor=[];tris.forEach((t,i)=>{for(const p of t){const n=[0,0,0];for(const j of at.get(key(p)))if(fn[j][3]>1e-9&&fn[i][0]*fn[j][0]+fn[i][1]*fn[j][1]+fn[i][2]*fn[j][2]>CR)for(let a=0;a<3;a++)n[a]+=fn[j][a]*fn[j][3];const l=Math.hypot(...n)||1;pos.push(...p.map(v=>v*S));nor.push(...n.map(v=>v/l))}});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,mat);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
const loft=(rings,open)=>{const o=[];for(let r=0;r<rings.length-1;r++){const A=rings[r],B=rings[r+1],n=A.length;for(let i=0;i<n-(open?1:0);i++){const j=(i+1)%n;o.push([A[i],A[j],B[j]],[A[i],B[j],B[i]])}}return o};
const cap=(r,flip)=>{const c=[0,1,2].map(a=>(Math.min(...r.map(p=>p[a]))+Math.max(...r.map(p=>p[a])))/2);return r.map((p,i)=>flip?[c,r[(i+1)%r.length],p]:[c,p,r[(i+1)%r.length]])};
const lerp=(t,y)=>{const n=t.length;if(y<=t[0][0])return t[0][1];if(y>=t[n-1][0])return t[n-1][1];const d=t.slice(1).map((p,i)=>(p[1]-t[i][1])/(p[0]-t[i][0])),m=t.map((_,i)=>i==0||i==n-1?0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));let i=1;while(y>t[i][0])i++;const a=t[i-1],b=t[i],h=b[0]-a[0],q=(y-a[0])/h;return a[1]*(1+2*q)*(1-q)**2+m[i-1]*h*q*(1-q)**2+b[1]*q*q*(3-2*q)+m[i]*h*q*q*(q-1)};
const bb=(w,h,d,mt)=>rb(w,h,d,.01,mt),pl=(pts,d,mt,b=0)=>k.plate(pts.map(p=>p.map(v=>v*S)),d*S,mt,b*S),holed=(o,h,d,mt,b=0)=>P.holed(P.shape(o),h.map(l=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))?l:l.slice().reverse()),d,mt,b);
const circ=(x,y,r,n=28)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]);
const tube=(l,r,mt,cl)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),!!cl,'centripetal'),l.length*3,r*S,6,!!cl),mt);
const label=(t,h,o={})=>{const q=P.text(t,h,{color:INK,...o});q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});return q};
/* ---------- upper housing ---------- */
const YS=101,TOP=229,ZB=17,ZF=66.2,RT=12,RC=19;
/* half width: straight at the top and at the split, about 4 mm narrower in between */
const W=y=>97-lerp([[101,2.2],[116,3.4],[131,4.2],[146,4],[161,3],[176,1.5],[190,.5],[212,0]],y);
const sec=(w,y,zf=ZF,zb=ZB,r=RC)=>{const o=[[-w+2,y,zb],[-w+.5,y,zb+.6],[-w,y,zb+2]];for(let i=0;i<=12;i++){const a=i/12*Math.PI/2;o.push([-w+r-r*Math.cos(a),y,zf-r+r*Math.sin(a)])}const q=o.slice().reverse().map(p=>[-p[0],p[1],p[2]]);return [...o,[-30,y,zf],[0,y,zf],[30,y,zf],...q]};
const AR=[];for(let i=1;i<=10;i++){const a=i/10*Math.PI/2;AR.push([RT*(1-Math.cos(a)),TOP-RT+RT*Math.sin(a)])}
{const R=[];for(let y=YS;y<=TOP-RT;y+=4)R.push(sec(W(y),y));R.push(sec(W(TOP-RT),TOP-RT));for(const [e,y] of AR)R.push(sec(97-e,y,ZF-e,ZB,RC-e*.45));
 k.put(root,k.part('case',solid([...loft(R),...cap(R[R.length-1])],WING),{zoom:15,at:[0,172*S,67*S]}))}
/* the lighter middle panel: half width along the front, then over the edge and back along the top */
const HW=y=>lerp([[101,51.6],[114,53],[125,57],[137,62.4],[149,64.4],[160,63],[171,59.4],[185,54],[197,52.4],[210,51.6]],y);
const prof=[];/* [half width, y, z] */
for(let y=YS+.3;y<=TOP-RT;y+=3)prof.push([HW(y),y,67]);
for(const [e,y] of AR)prof.push([y<TOP-1.5?51.6:lerp([[TOP-1.5,51.6],[TOP,60]],y),y+.8*Math.sin(Math.acos(1-e/RT)),ZF-e+.8*Math.cos(Math.acos(1-e/RT))]);
for(const [h,z] of [[72,52],[77,50],[79,46],[80.5,41],[82.5,36],[84.5,32],[86,30]])prof.push([h,TOP+.8,z]);
const midPanel=(p,mt)=>{const L=p.map(([h,y,z])=>Array.from({length:13},(_,i)=>[-h+2*h*i/12,y,z])),e=s=>p.map(([h,y,z],i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dy,dz)||1;return [[s*h,y,z],[s*(h+.7),y+dz/l*1.2,z-dy/l*1.2]]});return solid([...loft(L,true),...loft(e(-1),true),...loft(e(1),true)],mt)};
{const g=midPanel(prof,MID);g.castShadow=false;put(root,k.part('case',g,{zoom:15,at:[0,172*S,67*S]}))}
for(const s of [-1,1])root.add(tube(prof.map(([h,y,z])=>[s*(h-.5),y,z]),.75,RIM));
/* back shell: the seam around the sides and top, and a lighter band behind it */
{const Z=29,l=[];for(let y=YS;y<=TOP-RT;y+=6)l.push([-W(y),y]);for(const [e,y] of AR)l.push([-97+e,y]);l.push([-60,TOP],[0,TOP]);const f=[...l,...l.slice(0,-1).reverse().map(([x,y])=>[-x,y])];
 root.add(tube(f.map(([x,y])=>[x,y,Z]),.45,HOLE));const nrm=f.map((p,i)=>{const a=f[Math.max(0,i-1)],b=f[Math.min(f.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],q=Math.hypot(dx,dy);return [-dy/q,dx/q]}),o=(d,z)=>f.map((p,i)=>[p[0]+nrm[i][0]*d,p[1]+nrm[i][1]*d,z]);
 root.add(solid(loft([o(-.2,Z-.4),o(.35,Z-.7),o(.35,19),o(-.8,ZB-.05),o(-4,ZB-.05)],true),BACK))}
/* grip ribs around both sides */
{const g=new T.Group;for(let i=0;i<22;i++){const y=106.6+i*4.02,w=W(y),h=HW(y)+5.5+2.5*Math.sin((y-101)/98*Math.PI);for(const s of [-1,1]){const l=[[s*h,y,ZF]];if(w-RC>h+3)l.push([s*(w-RC),y,ZF]);for(let j=1;j<=8;j++){const a=j/8*Math.PI/2;l.push([s*(w-RC+RC*Math.sin(a)),y,ZF-RC+RC*Math.cos(a)])}l.push([s*w,y,40],[s*w,y,31]);g.add(tube(l,.62,RIB))}}
 root.add(k.part('case',g,{zoom:15,at:[0,172*S,67*S]}))}
/* four lights with their symbols */
const icons={power(g){g.beginPath();g.arc(50,56,30,-.95,Math.PI+.95);g.stroke();g.beginPath();g.moveTo(50,16);g.lineTo(50,52);g.stroke()},status(g){g.beginPath();g.moveTo(8,56);g.lineTo(26,56);g.lineTo(40,14);g.lineTo(56,88);g.lineTo(68,50);g.lineTo(74,56);g.lineTo(92,56);g.stroke()},locate(g){g.beginPath();g.moveTo(50,92);g.bezierCurveTo(40,70,22,56,22,37);g.arc(50,37,28,Math.PI,0);g.bezierCurveTo(78,56,60,70,50,92);g.stroke();g.beginPath();g.arc(50,38,10,0,7);g.stroke()},fault(g){g.beginPath();g.moveTo(50,14);g.lineTo(92,86);g.lineTo(8,86);g.closePath();g.stroke();g.beginPath();g.moveTo(50,40);g.lineTo(50,62);g.stroke();g.beginPath();g.arc(50,74,4.6,0,7);g.fill()}};
[['power',-40.6],['status',-26.5],['locate',26.5],['fault',40.5]].forEach(([n,x])=>{const g=new T.Group;put(g,rg(2.35,1.9,.25,HOLE),0,0,0);const d=k.mesh(new T.SphereGeometry(1.95*S,24,12,0,6.2832,0,Math.PI/2),m('#2b2c2e',.3));d.rotation.x=Math.PI/2;g.add(d);
 const s=k.screen(9*S,9*S,96,(G,a,b,st)=>{G.clearRect(0,0,a,b);const c=st&&st.leds&&st.leds[n];if(!c)return;const q=G.createRadialGradient(a/2,b/2,2,a/2,b/2,a/2);q.addColorStop(0,c);q.addColorStop(.34,c);q.addColorStop(.46,c+'66');q.addColorStop(1,c+'00');G.fillStyle=q;G.fillRect(0,0,a,b)});s.material.transparent=true;s.material.depthWrite=false;put(g,s,0,0,2.1);
 const i=k.screen(5.6*S,5.6*S,128,(G,a,b)=>{G.clearRect(0,0,a,b);G.save();G.scale(a/100,b/100);G.strokeStyle=G.fillStyle=INK;G.lineWidth=9;G.lineJoin='round';icons[n](G);G.restore()});i.material.transparent=true;i.material.polygonOffset=true;i.material.polygonOffsetFactor=-2;put(g,i,0,-8.6,.12);
 put(root,k.part(n,g,{zoom:5}),x,199,67)});
put(root,label('RTS',14.5,{w:800}),0,149.5,67.15);put(root,label('NOMAD WIRELESS INTERCOM',5.8,{w:700}),0,136,67.15);
/* ---------- connector side, facing down, seen with the front of the unit up ---------- */
const N=new T.Group;N.rotation.x=Math.PI/2;put(root,N,0,YS,0);
{const w=W(YS)-1.2;put(N,pl(P.rr(2*w,ZF-ZB-3,17,0,(ZF+ZB)/2-.5),.3,BACK),0,0,-.1);put(N,pl(P.rr(168,40,3,0,43),.5,IN),0,0,.1)}
const con=(id,g,x,z,o)=>put(N,k.part(id,g,{zoom:5,n:[0,.6,.8],el:-.05,az:0,...o}),x,z,.6),ink='#c4c6c8',nl=(t,h,x,z,r)=>{const q=label(t,h,{color:ink});put(N,q,x,z,.75);if(r)q.rotation.z=r;return q};
{const g=P.xlr('m4');con('xlr',g,-63.5,43);nl('POWER',2.7,-63.5,56.6)}
/* relay connector: six ways in two rows, with the little table printed above it */
{const g=new T.Group;g.add(rb(17.5,10.6,1.6,.4,BLACK,.1));put(g,rg(1.1,.5,.3,P.GOLD),-6.9,-.6,1.6);put(g,rg(1.1,.5,.3,P.GOLD),6.9,-.6,1.6);put(g,bb(10.8,8.4,.1,HOLE),0,0,1.6);for(const y of [-2,2])for(const x of [-3.5,0,3.5]){put(g,P.fr(3.3,3.8,.9,.35,.3,KEY),x,y,1.6);put(g,bb(.8,.8,.9,P.GOLD),x,y,1.6)}con('gpo',g,-29.6,35.4);
 const t=new T.Group,l=(w,h,x,y)=>put(t,P.flat(bb(w,h,.04,P.ink(ink))),x,y,0);for(const y of [-2.7,0,2.7])l(10.4,.35,0,y);for(const x of [-5.2,-1.73,1.73,5.2])l(.35,5.4,x,0);put(N,t,-29.6,47.6,.75);['C','NC','NO'].forEach((s,i)=>{nl(s,1.9,-33.1+i*3.5,52.3,Math.PI/2);nl(s,1.9,-33.1+i*3.5,43,Math.PI/2)});nl('RLY1',2.2,-38.2,52.4);nl('RLY2',2.2,-38.2,42.8);nl('GPO',2.3,-29.6,27.4)}
{const g=new T.Group;g.add(rg(1.15,.8,.15,BLACK));put(g,cy(.8,.05,HOLE),0,0,.05);con('reset',g,-13,34.3);nl('RESET',2.1,-13,37.4)}
const eth=()=>{const g=new T.Group;put(g,cy(11.9,.1,HOLE),0,0,0);put(g,rg(11.8,10.6,2.4,ZINC),0,0,0);put(g,rg(10.6,8.8,1.9,BLACK),0,0,0);put(g,cy(9,.6,KEY),0,0,0);const o=[[-5.9,3.7],[-5.9,-3.3],[-3.2,-3.3],[-3.2,-4.7],[-1.7,-4.7],[-1.7,-5.6],[1.7,-5.6],[1.7,-4.7],[3.2,-4.7],[3.2,-3.3],[5.9,-3.3],[5.9,3.7]];put(g,pl(o,.1,HOLE),0,0,.6);for(let i=0;i<8;i++)put(g,bb(.4,.1,2.6,P.GOLD),-3.5+i,3.2,.1);
 put(g,pl(P.rr(10,5.1,2.4,0,13.6,8),.8,NICK,.2),0,0,3.6);put(g,bb(5,4,2.6,ZINC),0,11.2,1.2);put(g,label('PUSH',1.8,{color:'#17181a'}),0,13.6,4.5);for(const [a,b] of [[-9.9,9.6],[9.9,-9.6]])put(g,P.torx(2.6),a,b,0);return g};
con('ethp',eth(),7.6,42.5);con('eths',eth(),41.8,42.5);nl('PRI',2.3,17.2,52.3);nl('SEC',2.3,51.4,52.3);nl('PoE',2.2,7.6,27.6);nl('PoE',2.2,41.8,27.6);
{const g=new T.Group,l=(w,h,x,y)=>put(g,P.flat(bb(w,h,.04,P.ink(ink))),x,y,0);l(29.5,.4,10.5,61);l(29.5,.4,63.5,61);l(.4,3.6,-4.2,59.3);l(.4,3.6,78.2,59.3);put(N,g,0,0,.75);nl('OMNEO',2.9,37,61)}
/* double fibre cage: two slots with the release arrows between them */
{const g=new T.Group;g.add(rb(16.4,30,1.4,.4,ZINC,.1));put(g,rb(15.2,28.8,.1,.3,HOLE),0,0,1.4);for(const s of [1,-1]){put(g,P.fr(14.6,9.6,1.6,.5,.4,ZINC),0,s*8.8,1.3);put(g,bb(12.4,1.6,1.2,BLACK),0,s*8.8-1,1.4);for(let i=0;i<5;i++)put(g,cy(.65,.1,HOLE),-5.2+i*2.6,s*14.2,1.42)}put(g,bb(14.6,5.4,1.3,ZINC),0,0,1.3);
 const a=pl([[-1.7,1.2],[1.7,1.2],[0,-1.5]],.1,BLACK);put(g,a,-4,0,2.6);const b=pl([[-1.7,-1.2],[1.7,-1.2],[0,1.5]],.1,BLACK);put(g,b,4,0,2.6);con('sfp',g,68.6,42.6);nl('PRI',2.1,79.4,51.4,Math.PI/2);nl('SEC',2.1,79.4,33.8,Math.PI/2);nl('OPTICAL',2.2,68.6,25)}
/* ---------- lower part: fixed tray with the cable hooks ---------- */
const TW=95,ZT=40;
const rx=x=>-(x-686)/6.64,ry=y=>(1568-y)/6.64;            // drawing of the back to mm; x still world x
{const notch=[[950,1280],[985,1282],[1175,1470],[1181,1568]],nl2=[[233,1568],[233,1400],[240,1384],[300,1374],[395,1284],[420,1280]],o=[[-TW+2,YS],[-TW,YS-2],[-TW,3],[-TW+3,0],...notch.slice().reverse().map(([x,y])=>[rx(x),ry(y)]),...nl2.slice().reverse().map(([x,y])=>[rx(x),ry(y)]),[TW-3,0],[TW,3],[TW,YS-2],[TW-2,YS]];
 put(root,pl(o,2.2,REAR),0,0,ZB);put(root,pl(P.rr(2*TW-2,YS-1,3,0,(YS-1)/2+.5),2.4,BACK),0,0,ZB+2.2);
 for(const s of [-1,1]){const g=new T.Group;put(g,bb(ZT-ZB,YS-2,2.6,BACK),0,0,0);g.rotation.y=s*Math.PI/2;put(root,g,s*(TW-2.6),YS/2,(ZT+ZB)/2)}
 put(root,bb(2*TW-6,YS-3,.5,IN2),0,YS/2,ZB+4.6)}
/* bottom wall with three cable slots, hooks on their edges */
{const hook=(x0,x1,a,b)=>{const y1=ZT,yb=27.4,r=3.6,n=2.6,o=[];const arc=(cx,cy,R,a0,a1,k=8)=>{for(let i=0;i<=k;i++){const t=(a0+(a1-a0)*i/k)*Math.PI/180;o.push([cx+Math.cos(t)*R,cy+Math.sin(t)*R])}};
  const L=a>x0+1,Rr=b<x1-1;/* a, b = open part at the edge */
  if(L){arc(a-3.4,y1-3.4,3.4,90,0);arc(a-2.6,y1-6,2.6,0,-90);arc(x0+2.6,y1-6.5,2.6,90,180)}else o.push([x0-1.6,y1],[x0,y1-2]);
  arc(x0+5,yb+5,5,180,270);arc(x1-5,yb+5,5,270,360);
  if(Rr){arc(x1-2.6,y1-6.5,2.6,0,90);arc(b+2.6,y1-6,2.6,270,180);arc(b+3.4,y1-3.4,3.4,180,90)}else o.push([x1,y1-2],[x1+1.6,y1]);return o};
 const h=[hook(-56,-20.6,-46,-30.4),hook(-7,10.3,-7,.5),hook(30.4,61,39,51.5)],o=[[-TW,ZB],[-TW,ZT],...h.flat(),[TW,ZT],[TW,ZB]];
 const g=new T.Group;g.add(pl(o,3,BACK,.4));g.rotation.x=Math.PI/2;put(root,k.part('hooks',g,{zoom:8,n:[0,-.8,.6],el:0,az:0,at:[1.6*S,33*S,2*S]}),0,3,0);
 for(let i=0;i<4;i++)put(root,k.part('seal',rb(43,9,12,.6,FOAM,.5),{zoom:7}),-66+i*44,8,ZB+5)}
/* labels inside, without the serial number */
{const g=new T.Group;g.add(bb(80,32,.15,PAPER));const t=(s,h,x,y,w)=>{const q=label(s,h,{color:'#1c1d1f',w:w||600,align:'left'});put(g,q,x,y,.2);return q};t('NOMAD Wireless Intercom',4,-38,11,700);t('AP-1000',4,-38,6.6,700);t('37-57 VDC (PoE) and/or 12-14.2 VDC',2.8,-38,-1);t('52 VDC @ 160 mA (PoE) and/or 600 mA, 8 W max',2.8,-38,-5);put(root,k.part('labels',g,{zoom:7}),-39,84,ZB+5.2);
 const b=new T.Group;b.add(bb(80,36,.15,PAPER));put(root,k.part('labels',b,{zoom:7}),-39,41.6,ZB+5.2)}
/* deeper pocket on the right for the fibre cables: a hollow inside, a bulge at the back */
{const pk=(w,h)=>P.rr(w,h,w/2,0,0,10),r=(w,h,z)=>pk(w,h).map(p=>[...p,z]);const g=solid([...loft([r(33,62,5.25),r(31.5,60.5,5),r(28,56,-2),r(18,44,-6)]),...cap(r(18,44,-6))],IN);put(root,g,71.5,68,ZB);
 const b=solid([...loft([r(32,62,0),r(30,60,1),r(27.6,57,9),r(20,48,12.4),r(8,34,13.4)]),...cap(r(8,34,13.4))],REAR);b.rotation.y=Math.PI;put(root,b,rx(262)+0,ry(1118),ZB)}
/* ---------- door, hinged on the left ---------- */
const door=new T.Group;put(root,door,-TW-1.2,0,ZT-.6);
{const D=new T.Group;put(door,D,TW+1.2,0,-ZT+.6);
 const path=(w,zf,z0,r,y,e=0)=>{const o=[[-w+e,y,z0]];for(let i=0;i<=12;i++){const a=i/12*Math.PI/2;o.push([-w+r-(r-e)*Math.cos(a),y,zf-r+(r-e)*Math.sin(a)])}return [...o,[-30,y,zf-e],[30,y,zf-e],...o.slice().reverse().map(p=>[-p[0],p[1],p[2]])]};
 const top=YS-.35,ou=[path(TW,ZF,ZT+.3,RC,.2,2.6),path(TW,ZF,ZT+.3,RC,.9,1),path(TW,ZF,ZT+.3,RC,2.4),path(TW,ZF,ZT+.3,RC,top-.4),path(TW,ZF,ZT+.3,RC,top,.4)],iw=y=>path(TW,ZF,ZT+.3,RC,y,2.8);
 D.add(k.part('door',solid(loft(ou,true),WING),{zoom:11,at:[0,62*S,67*S]}));D.add(solid(loft([iw(2.6),iw(top)],true),IN2));
 /* rim, top flange and floor */
 const flat=(A,B)=>loft([A,B],true);D.add(solid(flat(ou[4],iw(top)),BACK));for(const s of [0,1]){const i=s?ou[2].length-1:0,q=[];for(const [y0,y1] of [[2.4,top]])q.push([[ou[2][i][0],y0,ZT+.3],[iw(0)[i][0],y0,ZT+.3],[iw(0)[i][0],y1,ZT+.3]],[[ou[2][i][0],y0,ZT+.3],[iw(0)[i][0],y1,ZT+.3],[ou[2][i][0],y1,ZT+.3]]);D.add(solid(q,BACK))}
 {const e=(d,y)=>path(TW,ZF,ZT+.3,RC,y,d);D.add(solid([...loft([e(2.7,top-.2),e(9,top-.2),e(9,top-2),e(2.7,top-2)],true)],BACK));
  /* floor of the door, its wavy edge meets the hooks */
  const ed=e(2.4,0).map(p=>[p[0],p[2]]),wv=[[92,ZT+.4],[64,ZT+.4],[60,ZT+4.6],[41,ZT+4.6],[37,ZT+.6],[13,ZT+.6],[9,ZT+4.6],[-6,ZT+4.6],[-10,ZT+.6],[-19,ZT+.6],[-23,ZT+4.6],[-54,ZT+4.6],[-58,ZT+.4],[-92,ZT+.4]],f=pl([...ed,...wv],2.6,BACK,.3);const h=new T.Group;h.add(f);h.rotation.x=Math.PI/2;put(D,h,0,2.8,0);
  for(let i=0;i<4;i++)put(D,k.part('seal',rb(42,9,12,.6,FOAM,.5),{zoom:7}),-64.5+i*43,8,ZF-16)}
 /* crossed ribs on the inside */
 {const zi=ZF-2.8,rib=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0),o=bb(l,1.5,4.5,IN2);o.rotation.z=Math.atan2(y1-y0,x1-x0);put(D,o,(x0+x1)/2,(y0+y1)/2,zi-4.5)};const X0=-76,X1=78,Y0=14,Y1=94,ys=[42,68];for(const y of ys)rib(X0,y,X1,y);const sl=26/27;for(let i=-3;i<=4;i++)for(const s of [1,-1]){const cx=-21+i*54,cy=68;let a=X0,b=X1;const f=x=>cy+s*sl*(x-cx),g=y=>cx+(y-cy)/(s*sl);let xs=[g(Y0),g(Y1)].sort((p,q)=>p-q);a=Math.max(a,xs[0]);b=Math.min(b,xs[1]);if(b-a>4)rib(a,f(a),b,f(b))}}
 /* lower half of the middle panel */
 {const h=51.6,r=5.5,y0=30,o=[[-h,YS-1.1],...Array.from({length:9},(_,i)=>{const a=Math.PI+i/8*Math.PI/2;return [-h+r+Math.cos(a)*r,y0+r+Math.sin(a)*r]}),...Array.from({length:9},(_,i)=>{const a=1.5*Math.PI+i/8*Math.PI/2;return [h-r+Math.cos(a)*r,y0+r+Math.sin(a)*r]}),[h,YS-1.1]];{const q=pl(o,1.6,MID,.3);q.castShadow=false;put(D,k.part('door',q,{zoom:11,at:[0,62*S,1.6*S]}),0,0,ZF-.8)};D.add(tube(o.map(([x,y])=>[x*.99,y+(y<YS-2?.5:0),67]),.75,RIM))}
 /* latch: a long grip along the right side */
 {const g=new T.Group,o=[[-7.5,-1],[-7.5,.6],[-5.5,1.9],[3,1.9],[5.6,.9],[6.4,-1]],r=(y,s)=>o.map(([z,x])=>[TW+(x<0?x:x*s),y,25+z]);g.add(solid([...loft([r(3,.3),r(9,1),r(92,1),r(98,.3)]),...cap(r(3,.3),true),...cap(r(98,.3))],BACK));for(const y of [6,95]){put(g,bb(3,5,18,BACK),TW-1.4,y,ZT-15)}
  const q=label('PULL',5.6,{w:700});const h=new T.Group;h.rotation.y=Math.PI/2;q.rotation.z=Math.PI/2;h.add(q);put(g,h,TW+2.05,50,24);D.add(k.part('latch',g,{zoom:9,n:[.9,0,.45],at:[(TW+2)*S,50*S,25*S]}))}
 /* door half of the hinge */
 {const lf=new T.Group;for(const y of [16,50,86]){const s=P.torx(2.6);put(lf,s,y-50,0,0)}}
}
/* hinge with two springs */
{const g=new T.Group,al=HNG;const seg=(y0,y1,r,mt)=>{const c=cy(r,y1-y0-.5,mt,{seg:20});c.rotation.x=-Math.PI/2;put(g,c,0,y0,0)};for(const [a,b] of [[3,10],[10,17],[17,24],[24,30],[43,50],[50,56],[69,75],[75,82],[82,89],[89,95],[95,100.5]])seg(a,b,2.1,al);for(const [a,b] of [[30,43],[56,69]]){seg(a,b,1.2,BLACK);const l=[];const n=11;for(let i=0;i<=n*14;i++){const t=i/14*6.28318;l.push([Math.cos(t)*1.7,a+(b-a)*i/(n*14),Math.sin(t)*1.7])}g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l.map(p=>new T.Vector3(...p.map(v=>v*S)))),n*26,.4*S,5),NICK))}
 put(root,k.part('hinge',g,{zoom:8,n:[-.85,0,.5]}),-TW-1.2,0,ZT-.6)}
/* ---------- back, seen from behind: X from the drawing, height, distance outwards ---------- */
const B=new T.Group;B.rotation.y=Math.PI;put(root,B,0,0,ZB);const bx=x=>(x-686)/6.64,bp=(o,x,y,z=0)=>put(B,o,bx(x),ry(y),z);
/* raised rim around the back */
{const l=[];for(let y=YS;y<=TOP-RT;y+=6)l.push([-W(y)+3.2,y]);for(const [e,y] of AR)l.push([-97+e+3*(1-e/RT),y-3*(e/RT)]);const f=[...l,...l.slice().reverse().map(([x,y])=>[-x,y])];B.add(tube(f.map(([x,y])=>[x,y,.1]),.5,HOLE))}
for(const [x,y] of [[104,107],[1268,107],[686,93],[117,852],[1255,852]])bp(P.torx(3.6),x,y);
for(const [x,y] of [[537,125],[835,125],[118,945],[118,1516],[1254,980],[1254,1235],[1254,1485]]){const g=new T.Group;g.add(cy(3.6,1.3,REAR,{top:2.6}));put(g,cy(1.4,.05,HOLE),0,0,1.3);bp(g,x,y)}
/* heat sink: rows of upright fins, cut every 15 mm */
{const xs=[];for(let i=0;i<13;i++)xs.push(289+i*63.1);xs.push(1085);const cuts=[155,281,380,480,580,680,780,815,893],g=new T.Group;const rows=(a,b)=>{const o=[a,281,380,480,580,680,...(b>740?[815,b]:[b])];return o.slice(1).map((v,i)=>[o[i],v])};
 const geo=new T.BufferGeometry;{const f=k.plate(P.rr(15.6,16,1.6,0,8,5).map(p=>p.map(v=>v*S)),2.5*S,REAR,.35*S);f.geometry.rotateY(Math.PI/2);f.geometry.rotateX(0);geo.copy(f.geometry)}
 const L=[];xs.forEach(x=>{const mid=x>415&&x<955;for(const [a,b] of rows(155,mid?728:893))L.push([x,(a+b)/2,(b-a)/6.64-.9])});
 /* plate drawn in the y-z plane: local x becomes -z after turning, so build each fin directly */
 const fg=new T.BoxGeometry(1,1,1),im=new T.InstancedMesh(fg,REAR,L.length*2),M=new T.Matrix4;L.forEach(([x,y,h],i)=>{M.makeScale(4.4*S,h*S,1.2*S);M.setPosition(bx(x)*S,ry(y)*S,.6*S);im.setMatrixAt(2*i,M);M.makeScale(2.4*S,h*S,14*S);M.setPosition(bx(x)*S,ry(y)*S,7.6*S);im.setMatrixAt(2*i+1,M)});im.castShadow=im.receiveShadow=true;g.add(im);
 put(B,k.part('heatsink',g,{zoom:12,at:[0,ry(440)*S,15*S]}));put(B,pl([[bx(280),ry(895)],[bx(418),ry(895)],[bx(418),ry(735)],[bx(952),ry(735)],[bx(952),ry(895)],[bx(1095),ry(895)],[bx(1095),ry(152)],[bx(280),ry(152)]],.6,REAR))}
/* rails with the four guides for the bracket hooks */
const slot=(cx,y0)=>{const w=3,a=bx(cx),t=ry(y0),b=ry(y0+198);return [[a-1.7,t],[a+1.7,t],[a+w,t-9],[a+w,b],[a-w,b],[a-w,t-9]]};
for(const s of [-1,1]){const x0=s<0?145:1105,x1=s<0?267:1227,cx=s<0?222:1150,r=k.part('hookg',holed(P.rr((x1-x0)/6.64,113,1.6,bx((x0+x1)/2),ry(525),5),[slot(cx,205),slot(cx,674)],1.8,REAR,.25),{zoom:9,at:[bx(cx)*S,ry(300)*S,15*S]});put(B,r,0,0,13.4);
 for(const y of [205,674])put(B,pl(slot(cx,y),.1,HOLE),0,0,12.6);
 const wall=s<0?x0:x1,wl=new T.Group;put(wl,bb(13.6,113,1.4,REAR),0,0,0);for(let i=0;i<8;i++){put(wl,bb(5.4,6,.1,HOLE),0,50-i*14.2,1.4)}wl.rotation.y=s*Math.PI/2;put(B,wl,bx(wall)-s*1.4,ry(525),6.8);
 const w2=bb(1.4,113,13.4,REAR);put(B,w2,bx(s<0?x1:x0)+s*.7,ry(525),0)}
/* mounting block */
{const Q=l=>l.map(([x,y])=>[bx(x),ry(y)]),rrp=(x0,y0,x1,y1,r)=>P.rr((x1-x0)/6.64,(y1-y0)/6.64,r/6.64,bx((x0+x1)/2),ry((y0+y1)/2),6);
 const out=Q([[436,732],[497,732],[497,1145],[512,1162],[862,1162],[877,1145],[877,732],[930,732],[944,740],[951,760],[951,915],[961,928],[961,1015],[951,1028],[951,1310],[962,1335],[985,1358],[998,1385],[1000,1410],[1000,1566],[372,1566],[372,1410],[376,1385],[390,1358],[410,1335],[418,1310],[418,1028],[410,1015],[410,928],[418,915],[418,760],[424,740]]);
 const H=[...[[472,957],[900,773],[472,1335],[900,1487]].map(([x,y])=>['vmount',x,y,2.2]),...[[587,1348],[785,1348],[687,1247],[687,1447]].map(([x,y])=>['clamp',x,y,2.95]),['quarterb',687,1348,3.2]],win=[rrp(485,1213,652,1282,16),rrp(722,1213,888,1282,16)];
 B.add(holed(out,[...H.map(([,x,y,r])=>circ(bx(x),ry(y),r)),...win],16.8,REAR,.35));put(B,pl(rrp(476,1205,896,1292,10),10,IN));
 for(const [n,x,y,r] of H){const g=new T.Group;put(g,cy(r+.02,.1,HOLE),0,0,-9);put(g,rg(r+.35,r-.25,8,n=='quarterb'?NICK:BOLT),0,0,-8);if(n=='quarterb')for(let i=0;i<5;i++)put(g,rg(r-.2,r-.6,.4,ZINC),0,0,-6.5+i*1.3);put(B,k.part(n,g,{zoom:5}),bx(x),ry(y),16.8)}
 /* recessed floor between the arms */
 put(B,pl(rrp(497,735,877,1112,4),2,REAR));{const a=ry(1112),b=ry(1161),l=bx(497),r=bx(877);B.add(solid([[[l,a,2],[r,a,2],[r,b,12]],[[l,a,2],[r,b,12],[l,b,12]]],REAR))}
 for(const s of [0,1]){const x0=s?790:497,x1=s?877:585;put(B,pl(P.rr((x1-x0)/6.64,16.5,6,bx((x0+x1)/2),ry(980),8),9,REAR,.4));const g=P.torx(3.6);bp(g,s?835:537,980,9)}
 for(const [x,y] of [[537,760],[835,760]])bp(P.torx(3.4),x,y,2);for(const [x,y] of [[537,873],[802,873]]){const g=new T.Group;g.add(cy(5,2,REAR,{top:4.6}));put(g,P.torx(3.2),0,0,2);bp(g,x,y,2)}
 for(const [x,y] of [[418,1397],[954,1397]])bp(P.torx(4),x,y,16.6);for(const [x,y] of [[472,888],[900,1040]]){bp(rg(3.4,1,.3,BOLT),x,y,16.8)}
 for(const s of [0,1])put(B,k.rbox(5.6*S,13*S,3*S,1*S,REAR,.4*S),bx(s?978:393),ry(1524),16.6-1.2);
 /* hole through the block for the safety cable */
 for(const s of [-1,1]){const g=new T.Group;g.rotation.y=s*Math.PI/2;const q=new T.Group;put(q,cy(2.6,.1,HOLE),0,0,0);put(q,rg(3.1,2.6,.35,BOLT),0,0,0);g.add(q);k.part('fall',q,{zoom:6,n:[-.8*s,0,.6]});put(B,g,bx(s<0?418:951)+s*.05,ry(1172),7.5)}
 /* bottom face of the block */
 const U=new T.Group;U.rotation.x=Math.PI/2;put(root,U,0,.25,0);const ub=(n,g,x)=>put(U,k.part(n,g,{zoom:6,n:[0,-.6,.8],az:-.15}),x,8.4,.02),thr=(r,mt)=>{const g=new T.Group;put(g,cy(r,.05,HOLE),0,0,.12);put(g,rg(r+.7,r,.3,mt),0,0,0);for(let i=0;i<3;i++)put(g,rg(r-.02-i*.35,r-.2-i*.35,.03,ZINC),0,0,.2-i*.01);return g};
 {const g=new T.Group;put(g,pl(P.rr(7,3,1.5,0,0,8),.08,HOLE),0,0,.15);put(g,P.fr(7.8,3.8,.25,.4,1.9,BOLT),0,0,0);ub('kens',g,-32)}
 ub('euro',thr(4.6,NICK),-15.7);ub('mic58',thr(7.8,BOLT),0);
 {const hx=r=>Array.from({length:6},(_,i)=>[Math.cos(i*Math.PI/3)*r,Math.sin(i*Math.PI/3)*r]),g=new T.Group;put(g,pl(hx(9.2),.08,HOLE),0,0,.15);put(g,holed(hx(9.9),[hx(9.2)],.3,BOLT),0,0,0);ub('hex',g,17.4)}
 ub('quarter',thr(3.1,NICK),32.8);
 /* thumb screw */
 {const g=new T.Group,n=64,o=Array.from({length:n},(_,i)=>{const a=i/n*6.28318,r=i%2?9.9:9.4;return [Math.cos(a)*r,Math.sin(a)*r]});put(g,pl(o,8,KEY,.6),0,0,1.5);put(g,cy(7.4,1.6,KEY),0,0,0);put(g,cy(8,.3,BOLT),0,0,9.4);const h=new T.Group;h.rotation.y=Math.PI/2;h.add(g);k.part('thumb',g,{zoom:6,n:[.8,0,.6]});put(root,h,47.3,ry(1471),8.4)}}
/* the white model's back and inside are not pictured by the maker: plain gray, and marked on the model */
if(WH){const note=(p,l,h,x,y,z,c)=>l.forEach((t,i)=>put(p,label(t,h,{color:c,w:700}),x,y-i*h*1.45,z));
 note(B,['COLOUR OF THIS SIDE NOT CONFIRMED'],7,0,TOP+9,0,'#b3541e');note(root,['COLOUR','INSIDE NOT','CONFIRMED'],5.4,28,60,ZB+5.3,'#ffb27a')}
/* where the aerials are: no outside parts, so a plain mark on the case */
/* ---------- wall bracket, an accessory in the box of its own ---------- */
{const G=new T.Group,q=.106,Y0=186.9,X=x=>-(x-728)*q,Y=y=>Y0-(y-310)*q,obr=(x0,y0,x1,y1)=>P.rr(Math.abs(x1-x0)*q,Math.abs(y1-y0)*q,Math.min(Math.abs(x1-x0),Math.abs(y1-y0))/2*q,X((x0+x1)/2),Y((y0+y1)/2),6);
 const kh=(cx,cy,R,r,t)=>{const o=[],a0=Math.asin((r+4)/R);for(let i=0;i<=20;i++){const a=Math.PI/2+a0+(Math.PI*2-2*a0)*i/20;o.push([X(cx-Math.cos(a)*R),Y(cy-Math.sin(a)*R)])}for(let i=0;i<=10;i++){const a=i/10*Math.PI;o.push([X(cx-Math.cos(a)*r*(1)),Y(t+r-Math.sin(a)*r)])}return o};
 const big=[],holes=[],khs=[];for(const cx of [196,1258])for(const [cy,R,r,t] of [[238,60,26,120],[495,73,34,347],[769,60,26,650],[1025,73,34,878]])khs.push(kh(cx,cy,R,r,t));
 for(const [x,l] of [[331,[[120,255],[366,465],[518,698],[738,1078]]],[445,[[120,255],[366,465],[518,698],[738,1078]]],[1010,[[120,300],[338,522],[632,730],[770,1062]]],[1124,[[120,300],[338,522],[632,730],[770,1062]]]])for(const [a,b] of l)holes.push(obr(x-25,a,x+25,b));
 for(const y of [143,276,410,542,676,808,942,1073]){holes.push(obr(504,y-24,686,y+24),obr(770,y-24,952,y+24))}for(const y of [210,342,475,742,873,1007])holes.push(obr(670,y-24,787,y+24));
 for(const x of [528,661,794,928])holes.push(obr(x-25,1168,x+25,1395));for(const [x,y] of [[420,310],[1035,578],[1035,1117],[420,1335]])holes.push(circ(X(x),Y(y),1.9,20));
 const o=[[54,68],[1403,68],[1403,1128],[1204,1128],[1204,1430],[254,1430],[254,1128],[54,1128]].map(([x,y])=>[X(x),Y(y)]).reverse();
 const pt=k.part('bracket',holed(o,holes,1.6,BOLT,.15),{zoom:13,at:[0,ry(560)*S,26*S]});
 const pt2=holed(o,[...holes,...khs],1.6,BOLT,.15);G.add(k.part('bracket',pt2,{zoom:13,at:[0,ry(420)*S,26*S]}));pt2.position.z=24.4*S;
 for(const l of khs){const c=[l[10][0],l[10][1]];const kg=new T.Group,mx=(Math.min(...l.map(p=>p[0]))+Math.max(...l.map(p=>p[0])))/2,my=(Math.min(...l.map(p=>p[1]))+Math.max(...l.map(p=>p[1])))/2;put(kg,holed(l.map(p=>[mx+(p[0]-mx)*1.13,my+(p[1]-my)*1.07]),[l],.25,BOLT),0,0,8.8);const ko=k.part('keyh',kg,{zoom:6,at:[l[5][0]*S,l[5][1]*S,26*S]});put(G,ko,0,0,17.2)}
 for(const s of [-1,1]){put(G,bb(1.6,112,8.6,BOLT),s*70.7,Y(598),16);for(const y of [205,674]){const h=pl([[-1.4,0],[1.4,0],[1.4,-21],[-1.4,-21]],3.6,BOLT,.2);put(G,h,s*69.9,ry(y)-8,12)}
  put(G,bb(1.6,31.5,14,BOLT),s*49.4,Y(1280),10.4)}
 {const g=new T.Group,n=48,o2=Array.from({length:n},(_,i)=>{const a=i/n*6.28318,r=i%2?4.6:4.2;return [Math.cos(a)*r,Math.sin(a)*r]});put(g,cy(2.4,3,ZINC),0,0,0);put(g,pl(o2,6.4,KEY,.4),0,0,3);const h=new T.Group;h.rotation.y=-Math.PI/2;h.add(g);k.part('bscrew',g,{zoom:6,n:[.7,0,.7]});put(G,h,-50.2,Y(1345),16.5)}
 B.add(G);k.extra('bracket',G)}
door.userData.set=v=>{door.rotation.y=-v*172*Math.PI/180};
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position);
return {door:door.userData.set}}
