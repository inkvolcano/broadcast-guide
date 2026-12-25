/* DJI SDR Transmission: transmitter (TX) and receiver (RX). Both have the same case, 86.5 x 64 x 32 mm without the antennas (manual p. 28).
 Front and folded antennas: measured from the square-on drawing on p. 7, 6.32 px per mm at 700 dpi. Sides and underside: read back in mm from the parallel drawings
 on p. 4 and 5. Back with the battery slot: DJI's product photos. Units are mm: x to the right seen from the front, y up from the underside, z to the front. */
const SDR=k=>{
const T=k.T,S=.05,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#35373a',.62),SIDE=q('#45474a',.6,{emissive:'#141516'}),ANT=q('#1f2022',.62),DARK=q('#1d1e20',.7),MID=q('#38393b',.6),BLK=q('#0b0b0c',.85),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),GLASS=q('#050607',.18),INK='#d3d7d9',WHITE=k.mat('#e6e9ea',{roughness:.4});
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g},put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rb=(w,h,d,r,m,b=.4)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||48}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),pl=(p,d,m,b=.4)=>k.plate(p.map(a=>[a[0]*S,a[1]*S]),d*S,m,b*S),wire=(p,r,m)=>k.cable(p.map(a=>a.map(b=>b*S)),r*S,m),txt=(s,h,o={})=>k.text(s,{h:h*S,color:INK,...o});
/* g with +z turned to a direction */
const dirG=(p,x,y,z,d,upv)=>{const g=G(p,x,y,z),n=V(...d).normalize(),u=V(...(upv||(Math.abs(n.y)>.94?[-1,0,0]:[0,1,0]))),X=u.clone().cross(n).normalize(),Yv=n.clone().cross(X);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Yv,n));return g};
const screw=(p,x,y,z,r=2.6,m=MET)=>{const g=G(p,x,y,z);g.add(ring(r,r*.62,.5,BLK));g.add(cyl(r*.62,.35,m,{seg:20}));put(g,cyl(r*.3,.4,BLK,{seg:6}));return g};
/* knurled cylinder along z */
const surf=(v,ix,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(a=>a*S),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
const skin=(R,m,caps=true)=>{const v=[],ix=[],n=R[0].length;R.forEach(r=>r.forEach(p=>v.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}if(caps)for(const r of [0,R.length-1]){const o=v.length/3,c=[0,0,0];R[r].forEach(p=>{p.forEach((a,i)=>c[i]+=a/n);v.push(...p)});v.push(...c);for(let i=0;i<n;i++)ix.push(o+n,o+i,o+(i+1)%n)}return surf(v,ix,m)};
/* rings [y,x0,x1,z0,z1,roundness] smoothed to a solid */
const mix=(a,b,t)=>a+(b-a)*t;
const arc=(cx,cy,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=mix(a,b,i/n)*rad;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
/* the kit reads n in the frame of the parent; here n is given in the frame of the part */
/* A part inside another part would light up with the outer one, so each part moves to a holder of its own at the same place. */
let base;const part=(id,o,p={})=>{const P=o.parent;if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
const world=G(k.scene,0,0,0);base=world;
/* rounded outline of the case, inset by i, at depth z */
const out=(i,z,r=7)=>rrect(59-2*i,83.4-2*i,Math.max(1.2,r-i*.55),5).map(([x,y])=>[x,y+41.7,z]);
const unit=(X,tx)=>{const id=s=>(tx?'t':'r')+s,U=G(world,X,0,0);base=U;
/* case and front cover */
{const c=G(U);c.add(skin([out(.35,11.1),out(0,10.8),out(0,-5.4),out(.5,-7),out(1.8,-8.3),out(3.4,-8.7)],SIDE));c.add(skin([out(.8,10.9),out(.8,11.5)],BLK,false));c.add(skin([out(.3,11.35),out(0,11.7),out(.1,12.7),out(.8,13.7),out(2.2,14.5),out(5,15.2),out(6,15.7),out(7,16)],BODY));
 put(c,pl([[-15.4,76],[15.4,76],[13.2,83.1],[-13.2,83.1]],2.6,BODY,.4),0,0,12.9);put(c,rb(19.4,10,3,.6,BODY,.4),0,78.3,13);
 /* round holders of the two upper antennas */
 for(const s of [-1,1])put(c,(()=>{const g=dirG(U,0,0,0,[0,1,0]);U.remove(g);g.add(cyl(8.4,2.4,SIDE,{top:6.7}));put(g,cyl(6.5,1.5,SIDE),0,0,2.2);put(g,ring(6,5,.2,DARK),0,0,3.65);return g})(),19.9*s,82.4,2);
 for(const s of [-1,1]){const g=dirG(c,28.4*s,72.9,2,[s,0,0]);g.add(cyl(8.4,2.2,SIDE,{top:7}));put(g,cyl(6.7,1.4,SIDE),0,0,2);put(g,ring(6.2,5.2,.2,DARK),0,0,3.35);const f=dirG(c,29.52*s,65.4,2.6,[s,0,0]);screw(f,0,0,0,2.1,MET)}
 put(c,txt('SDR TRANSMISSION',2.1),0,19.5,16.05);{const t=txt(tx?'SDI IN':'SDI OUT',1.75);t.rotation.z=-Math.PI/2;const e=G(c,-26.9,13.2,14.72);e.rotation.y=-.3;e.add(t)}
 const bd=G(c,0,25.4,16);bd.add(rb(6.6,6.6,.12,.9,k.mat(tx?'#0b67b5':'#bb2f29',{roughness:.5}),.02));put(bd,txt(tx?'TX':'RX',2.9),0,-1.1,.14);for(const r of [1.1,2.1]){const a=pl(arc(0,0,r+.32,40,140,10).concat(arc(0,0,r-.32,140,40,10)),.06,WHITE,0);put(bd,a,0,.35,.1)}
 part(id('x'),c,{zoom:9,n:[-.25,.1,1]})}
/* foldable antennas; the right one is the left one turned by 180 degrees */
const A=G(U);for(const s of [-1,1]){const g=G(A,19.9*s,86,2);if(s>0)g.rotation.y=Math.PI;
 put(g,pl([[-8.1,14.2],[-6,9.2],[3.9,9.2],[3.9,37.2],[3,38.1],[-7.2,38.1],[-8.1,37.2]].reverse(),6.3,ANT,.7),0,0,-6.3);put(g,pl([[-6.2,9.6],[-4.6,3.6],[-3,.8],[1.4,.8],[3.9,3.6],[3.9,9.6]],3.7,ANT,.5),0,0,-6.3);
 {const e=dirG(g,-6.1,0,0,[1,0,0],[0,1,0]);/* local x = -z */e.add(pl([[0,19],[-6.3,10.4],[-6.3,2.8],[-4.9,.8],[-2.6,.8],[-2.6,9],[0,9.2]],10,ANT,.4))}put(g,box(1.6,8,5.4,ANT),-5.4,6.6,0);
 {const p=G(g,.1,4.2,6.3);p.add(ring(1.35,1.05,.08,BLK))}
 for(const z of [-1.9,.6])put(g,pl([[-3.4,-1.4],[3.2,-1.4],[3.2,5],[1.8,7.4],[-1.6,7.4],[-3.4,5]],1.3,MID,.2),0,0,z)}
for(const s of [-1,1]){const g=G(A,29.6*s,72.9,2);if(s<0)g.rotation.y=Math.PI;
 put(g,pl([[12,-1.9],[39.9,-1.9],[39.9,1.1],[38.9,1.9],[13.6,5.9],[12,5.9]],12,ANT,.6),0,0,-6);put(g,pl([[11.6,-3.6],[39.2,-3.6],[39.9,-2.9],[39.9,-1.4],[11.6,-1.4]],11.7,ANT,.25),0,0,-5.9);
 for(const z of [-6,2.6]){put(g,pl([[2.6,-1.4],[4,-3.4],[12.2,-3.4],[12.2,5.9],[3.4,5.9],[2.6,5.1]],3.4,ANT,.4),0,0,z)}put(g,box(9.6,2.6,5.6,ANT),7.4,4.6,0);
 for(const z of [6,-6.05]){const p=G(g,6.6,0,z);p.add(ring(1.35,1.05,.08,BLK))}
 for(const z of [-1.9,.6])put(g,pl([[1.4,-3.2],[6.6,-3.2],[9.4,-1.6],[9.4,1.4],[8,2.8],[1.4,2.8]],1.3,MID,.2),0,0,z)}
part('ant',A,{zoom:11,n:[-.4,.3,1]});
/* air intake: five ribs over the top and the back */
{const a=G(U);put(a,rb(23,9.4,.8,1.2,BLK,.1),0,77.4,-8.75-.7);put(a,rb(23,2,17,1,BLK,.1),0,83,-7.4);for(let i=0;i<5;i++){const e=dirG(a,(i-2)*3.8-.65,0,0,[1,0,0],[0,1,0]);e.add(pl([[-10,82.6],[-10,84.2],[5.4,84.6],[8.4,83.4],[10.2,80.4],[10.5,73],[8.6,68.4],[8.6,81],[5,82.8]],1.3,SIDE,.25))}
 {const e=dirG(a,0,83.45,10,[0,1,0]);}part('intake',a,{zoom:7,n:[0,.7,-1]})}
/* touchscreen */
{const s=G(U,0,58.65,16);s.add(rb(37.4,15.4,.25,3.5,GLASS,.1));put(s,k.screen(25.6*S,10.97*S,882,(c,w,h,st)=>SDR_UI.draw(c,w,h,st&&st[tx?'tx':'rx'],tx)),2.3,.05,.28);part(id('screen'),s,{zoom:6})}
/* air outlet */
{const v=G(U,0,9.05,15.2);v.add(rb(33.4,15.5,1.4,2.6,BODY,.5));put(v,rb(30.4,12.9,.1,1.6,MID,.02),0,.2,1.4);for(let i=0;i<9;i++)put(v,rb(2.4,10,.1,.8,BLK,.02),(i-4)*3.2,.2,1.46);for(let i=0;i<8;i++)put(v,rb(.7,10.6,.5,.3,BODY,.1),(i-3.5)*3.2,.2,1.4);part('outlet',v,{zoom:6})}
/* right side; local x runs to the back */
{const R=dirG(U,29.5,0,0,[1,0,0],[0,1,0]);
 {const g=G(R,-.4,50.4,0);g.add(rb(7.4,15.4,.12,3.3,BLK,.02));const n=G(g,0,-2.4,0);n.add(rb(5.6,11.6,1.1,2.4,MID,.5));for(let i=0;i<4;i++)put(n,rb(5.4,.8,1,.35,MID,.3),0,2.5-i*1.75,.6);part('power',g,{zoom:5});put(R,txt('ON',1.75),-7.2,52.8,.04);put(R,txt('OFF',1.75),-7.6,47.8,.04);for(const s of [1,-1]){put(R,box(1.6,.22,.06,WHITE),-6.6,50.3+s*6,.03);put(R,box(.22,1.6,.06,WHITE),-7.3,50.3+s*5.3,.03)}}
 {const g=G(R,-.6,34,0);g.add(rb(7.4,7.4,.1,2.4,BLK,.02));const b=G(g);b.add(rb(6.1,6.1,.8,1.9,MID,.35));part(id('link'),b,{zoom:5,press:.03});for(const s of [-1,1]){const o=pl(rrect(1.25,2.1,.6),.05,WHITE,0);put(R,o,-7.3,34+s*.8,.02+(s>0?.02:0));put(R,pl(rrect(.75,1.6,.36),.05,SIDE,0),-7.3,34+s*.8,.03+(s>0?.02:0))}}
 {const g=G(R,-6.8,19.6,0);g.add(rb(5,10.6,.1,2.45,k.mat('#b9554f',{roughness:.5}),.02));put(g,rb(4.3,9.9,.12,2.1,DARK,.02));put(g,rb(3.2,8.8,.16,1.55,BLK,.02));put(g,box(.7,6.2,.3,MET));part(id('usb'),g,{zoom:5});
  if(tx){const u=G(R,-6.8,27.9,.02);u.add(box(2.6,.2,.06,WHITE));put(u,cyl(.36,.06,WHITE,{seg:16}),-1.4,0,0);put(u,pl([[1.2,.4],[1.9,0],[1.2,-.4]].reverse(),.06,WHITE,0));for(const s of [-1,1]){const d=box(.95,.18,.06,WHITE);d.rotation.z=s*.7;put(u,d,-.1+s*.35-.1,s*.32,0);put(u,s>0?cyl(.26,.06,WHITE,{seg:12}):box(.45,.45,.06,WHITE),.35+s*.35,s*.65,0)}}
  else{const u=G(R,-6.8,27.2,.02);for(const r of [.5,1.2,1.9])put(u,pl(arc(0,0,r+.2,45,135,8).concat(arc(0,0,Math.max(.05,r-.2),135,45,8)),.06,WHITE,0))}}
 {const g=G(R,1,19.6,0);g.add(rb(4.1,9.7,.1,2,DARK,.02));put(g,rb(3.2,8.8,.16,1.55,BLK,.02));put(g,box(.7,6.2,.3,MET));part(id('pwr'),g,{zoom:5});put(R,pl([[.35,1.3],[-.75,-.2],[-.1,-.2],[-.35,-1.3],[.75,.2],[.1,.2]],.06,WHITE,0),1,27.9,.02)}
 {const g=G(R,.4,9.6,0);g.add(cyl(4.6,.1,DARK));put(g,ring(4.6,4,.3,MID));put(g,ring(3.1,2,.6,MID));put(g,cyl(1.9,.2,BLK));part('jack',g,{zoom:5});const u=G(R,-6.8,8.9,.02);put(u,pl(arc(0,0,1.15,-10,190,14).concat(arc(0,0,.87,190,-10,14)),.06,WHITE,0));for(const s of [-1,1])put(u,rb(.5,1,.06,.2,WHITE,0),s*.9,-.6,0)}}
/* left side; local x runs to the front */
{const L=dirG(U,-29.5,0,0,[-1,0,0],[0,1,0]);
 {const g=G(L,.4,37,0);g.add(rb(7.4,16.6,.1,1.2,DARK,.02));const p=[[-2.3,7],[2.6,7],[2.6,-7],[-2.3,-7],[-3.1,-5.6],[-3.1,5.6]];g.add(pl(p.map(a=>[-a[0]*1.06,a[1]*1.04]).reverse(),.2,MET,0));put(g,pl(p.map(a=>[-a[0]*.93,a[1]*.97]).reverse(),.26,BLK,0));put(g,box(1.3,10.6,.45,DARK),.2,0,0);for(let i=0;i<10;i++)for(const x of [-.75,1.15])put(g,box(.12,.45,.5,GOLD),x*.85,(i-4.5)*1.02+(x>0?.25:-.25),0);part(id('hdmi'),g,{zoom:5});const t=txt('HDMI',2);t.rotation.z=-Math.PI/2;put(L,t,6.1,37,.03)}
 {const g=G(L,1.1,12.7,0);g.add(cyl(10.2,1.4,SIDE,{top:9.8}));put(g,ring(10,8.6,3.2,MID));for(const s of [-1,1]){const a0=s>0?58:238;put(g,pl(arc(0,0,11.4,a0,a0+64,14).concat(arc(0,0,9.9,a0+64,a0,14)),3.5,SIDE,.3))}
  put(g,cyl(8.6,.3,DARK),0,0,1.3);put(g,cyl(4.8,2.6,MET),0,0,1.4);put(g,ring(4.8,4.1,1.4,MET),0,0,3.9);put(g,cyl(4.1,.05,q('#e9e6dc',.6)),0,0,4);put(g,cyl(.6,.5,GOLD,{seg:20}),0,0,4);for(const s of [-1,1]){const e=dirG(g,0,4.7*s,3.4,[0,s,0]);e.add(cyl(.9,1,MET,{seg:20}))}
  const c=G(g,0,0,3);put(c,cyl(9.4,1,ANT,{seg:64}));put(c,cyl(9.4,1.6,ANT,{seg:64,top:8}),0,0,1);k.extra('nocap',c,true);part(id('sdi'),g,{zoom:6})}}
/* back with the slot for an NP-F battery */
{const g=G(U);const K=(P,y0,y1)=>{const e=dirG(g,0,y0,0,[0,1,0]);/* local x = -z, local y = -x */e.add(pl(P,y1-y0,SIDE,.35))},hi=s=>[[8,-19.5*s],[16,-19.5*s],[16,-21.3*s],[14.6,-22.4*s],[11.2,-23.6*s],[9.3,-26*s],[8,-28*s]],lo=s=>[[8,-19.5*s],[12,-19.5*s],[12,-21.8*s],[9.6,-24*s],[8,-27*s]],dir=p=>p;
 K(dir(hi(1),1),6,73);K(dir(hi(-1),-1),6,44);K(dir(lo(-1),-1),44,58);K(dir(hi(-1),-1),58,73);
 for(const s of [-1,1]){const e=dirG(g,s*20.4,73,-8,[0,0,-1],[0,1,0]);e.add(pl(s>0?[[-1,0],[1,0],[1,0],[-1,0]]&&[[-1,-.5],[1,-.5],[1,.2]]:[[-1,-.5],[1,-.5],[-1,.2]],.5,SIDE,0))}
 put(g,rb(43,13.6,8.4,2,SIDE,1.2),0,6.9,-16.2+.0);
 const N=dirG(g,0,0,-8.7,[0,0,-1],[0,1,0]);put(N,rb(38.8,58.6,.1,.5,BODY,.02),0,42.8,0);put(N,k.frame(28.6*S,47.6*S,.2*S,.6*S,.08*S,DARK),0,38,.1);
 for(const s of [-1,1]){put(N,cyl(1.7,.4,DARK),s*7.5,64.5,0);put(N,cyl(1.35,1.6,MET,{top:.9,seg:32}),s*7.5,64.5,.2);
  for(const y of [38,66]){put(g,box(2.2,5.4,2,MID),s*18.6,y+2.6,-14.6)}
  for(const y of [25,65]){const b=G(N,s*26,y,-.4);b.add(cyl(3.3,1.8,SIDE,{top:2.9}));screw(b,0,0,1.8,2.5,MID)}
  const c=G(g,s*16.4,13.5,-13);const e=dirG(c,0,0,0,[0,1,0]);e.add(cyl(1.5,1,GOLD,{seg:24,top:1.1}));put(e,cyl(1.1,2,GOLD,{seg:24,top:1.55}),0,0,1);put(e,cyl(1.55,2,GOLD,{seg:24,top:1.1}),0,0,3);put(e,cyl(1.2,2.2,GOLD,{seg:24,top:.9}),0,0,5);for(let i=0;i<4;i++)put(e,box(3.1,.18,3.4,DARK),0,0,2.9).rotation.z=i*Math.PI/4}
 part('slot',g,{zoom:9,n:[-.3,.1,-1]});
 const b=dirG(U,-25.6,50.6,-8.2,[0,0,-1],[0,1,0]);const bb=G(b);bb.add(cyl(4.6,3.4,SIDE,{top:4.2}));g.add(bb);bb.position.set(-25.6*S,50.6*S,-8.2*S);bb.quaternion.copy(b.quaternion);put(b,cyl(2.3,6.2,MID),0,0,0);part('release',b,{zoom:5})}
/* underside: 1/4 inch screw hole, two small holes, two screws, grille */
{const D=dirG(U,0,0,0,[0,-1,0]);/* local x = z, local y = -x */for(const s of [-1,1]){screw(D,4.3,17.2*s,0,2.4,MET);put(D,cyl(1.9,.06,BLK),4.3,7.8*s,0);put(D,ring(1.9,1.4,.1,MID),4.3,7.8*s,0);for(const [z,a,b] of [[7.3,4.6,12],[1.4,4.6,12],[4.3,10.6,13]])put(D,rb(1,b-a,.06,.5,BLK,0),z,(a+b)/2*s,0)}for(const z of [10.2,-1.6])put(D,rb(1,24,.06,.5,BLK,0),z,0,0);
 const h=G(D,4,0,0);h.add(ring(4.8,3.2,.3,MET));put(h,cyl(3.2,.1,BLK));put(h,ring(3.2,2.75,.25,MET));part('hole',h,{zoom:6})}
/* NP-F battery, drawn after DJI's photo of the back */
{const b=G(U);base=b;const o=G(b);put(o,rb(38,69,31,3.4,q('#77797b',.6),1.4),0,49.6,-40);put(o,rb(38,69,1,1,DARK,.2),0,49.6,-9.8);put(o,rb(3.4,46,.2,.6,BLK,.05),0,38,-40.12);part('batt',o,{zoom:11,n:[-.4,.2,-1]});base=U;k.extra('battery',b)}
};
unit(-76,true);unit(76,false);return {world}};

