/* 3D model of the RTS BP-4000, BP-5000 and BP-6000 universal beltpacks.
   Scale: S = 0.05 units per mm. 95.2 W x 119.2 H x 34.2 D mm (manual p. 11).
   Outline and positions measured from figure 1 (p. 8 of both manuals) and the maker's square-on photos of the BP-6000 top, bottom and back
   and the BP-4000 bottom. x right and z toward you when you look at the front, y up. Needs HDParts. */
function BPModel(k,id){
const T=k.T,S=.05,P=HDParts(k,S),b6=id=='b6',b4=id=='b4',{cy,bx,rb,rg,put}=P;
const CAP=P.dark(P.C(b6?'#2b2d2f':'#1b1d20'),.72),BODY=P.dark(P.C(b6?'#292b30':'#17181b'),.6),BTN=P.dark(P.C('#0d0e10'),.55),HOLE=new T.MeshBasicMaterial({color:'#040404'}),INK=P.dark(P.C('#121315'),.6),KNOB=k.mat('#9a9b9a',{metalness:0,roughness:.5}),STEEL=b6?k.mat('#c9ccce',{metalness:.95,roughness:.16}):k.mat('#b7b09f',{metalness:.9,roughness:.3}),SILV=k.mat('#b4b6b8',{metalness:.9,roughness:.25}),GREEN=P.dark(P.C('#1d4a3a'),.5),Wt='#e9ebeb';
const C=k.group(),H=59.6,D=17.1;
/* smooth skin through rings of points; a ring or a point given twice makes a sharp edge */
const loft=(L,mat)=>{const g=new T.Group,n=L[0].length;let a=0;for(let e=1;e<=L.length;e++)if(e==L.length||L[e]===L[e-1]){if(e-a>1){const R=L.slice(a,e),v=[],ix=[];R.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));for(let q=0;q<R.length-1;q++)for(let i=0;i<n;i++){const j=(i+1)%n,b=q*n;ix.push(b+i,b+j,b+n+i,b+n+i,b+j,b+n+j)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();const m=k.mesh(ge,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;g.add(m)}a=e}return g};
/* outline seen from above as [x,z]; notch = with the grooves of the metal body */
const prof=(d,notch)=>{const h=[],seg=(a,b,at=[])=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],p=(t,q=0)=>[a[0]+u[0]*t-n[0]*q,a[1]+u[1]*t-n[1]*q];h.push(a);if(notch)for(const t of at){const l=p(t-.75),l1=p(t-.75,1.1),r1=p(t+.75,1.1),r=p(t+.75);h.push(l,l,l1,l1,r1,r1,r,r)}h.push(b)},arc=(c,r,a0,a1,n=10)=>{for(let i=1;i<n;i++){const a=a0+(a1-a0)*i/n;h.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r])}},Q=Math.PI/2;
 seg([.01,D-d],[37.9,D-d],[29.4,36.4]);arc([37.9,7.4],9.7-d,Q,0);seg([47.6-d,7.4],[47.6-d,-6.9],[1.05,13.4]);arc([37.6,-6.9],10-d,0,-Q+.15);
 const e=[37.6-1.5*(1-d/10),-17+d*1.02],c=[19.6,-14.2+d];seg(e,c,[.9]);h.push(c);seg(c,[.01,-14.2+d],[.95]);
 return [...h,...h.slice().reverse().map(([x,z])=>[-x,z])]};
const at=(o,y)=>o.map(([x,z])=>[x,y,z]),cap=(o,y,mat,holes=[])=>{const s=new T.Shape(o.map(([x,z])=>new T.Vector2(x*S,z*S)));holes.forEach(h=>s.holes.push(new T.Path(h.map(([x,z])=>new T.Vector2(x*S,z*S)))));const m=k.mesh(new T.ShapeGeometry(s),mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.rotation.x=Math.PI/2;m.position.y=y*S;return m},circ=(x,z,r,n=48)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,z+Math.sin(i/n*6.28318)*r]);
/* ---------- metal body with grooves ---------- */
const y0=-H+3.6,y1=H-7.6,A=prof(0,true),A0=prof(0);
{const g=new T.Group;g.add(loft([at(A,y0),at(A,y1)],BODY));g.add(loft([at(prof(.7),y0-.5),at(prof(.7),y1+.5)],HOLE));C.add(k.part('case',g,{zoom:15}))}
/* ---------- top cap with the corner cut out for the knob ---------- */
const KX=36,KZ=4.7;
{const path=[[26.6,16.9],[27.5,15.3],[27.6,13.8],[27,12.1],[25.6,9.6],[24.7,7.3],[24.3,4.8],[24.8,1.8],[26.3,-1.4],[28.6,-3.9],[31.6,-5.7],[35.1,-6.4],[38.6,-6],[41.6,-4.7],[44.1,-2.9],[45.6,-1.7],[47.6,-1.3]];
 const sm=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal').getPoints(60).map(p=>[p.x,p.y]);
 const cut=d=>{const o=prof(d),lim=47.6-d,F=D-d;/* keep the outline from the cut on the side, round the back, to the cut on the front */
  const a=o.findIndex(([x,z],i)=>i>4&&x>40&&z<-1.3),i0=a,rest=o.slice(i0),pk=sm.map(([x,z])=>[Math.min(x,lim),Math.min(z,F)]);return [...pk,pk[pk.length-1],pk[pk.length-1],...rest,[0,F],pk[0],pk[0]]};
 const N=cut(0).length,ys=[[0,7.2],[0,3.7],[.25,2.4],[.95,1.2],[2,.45],[3.6,0]],R=ys.map(([d,y])=>{const c=cut(d);if(c.length!=N)throw Error('ring '+c.length+' '+N);return at(c,H-y)}),g=new T.Group;
 g.add(loft([at(A0,y1+.4),at(A0,H-4.9)],CAP));g.add(cap(A0,H-4.9,INK));g.add(loft(R,CAP));g.add(cap(cut(3.6),H,CAP));C.add(k.part('case',g,{zoom:15}))}
/* top panel: x to the wearer's right, y away from the wearer, z up */
const TG=k.group(C,0,H*S,0);TG.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));
const tp=(id,o,x,z,h=0,q={})=>put(TG,id?k.part(id,o,{zoom:7,...q}):o,-x,z,h);
/* knob: a flat disc level with the top and a raised pointer */
{const g=new T.Group;g.add(cy(10.3,4.6,KNOB,{top:10}));const m=rb(2.7,10.8,2.2,1.3,KNOB,.5),a=.72;m.rotation.z=a;put(g,m,-Math.sin(a)*4.1,Math.cos(a)*4.1,4.4);tp('vol',g,KX,KZ,-4.3,{turn:1})}
/* buttons and lights */
const bw=(g,t,h,x,y,z=.95)=>put(g,P.text(t,h,{color:Wt,w:600}),x,y,z),Lx=px=>47.6-px/19.96,Lz=py=>D-(py-25)/19.96;
const led=(x,z,on)=>{const g=new T.Group;put(g,rb(2.1,5.8,.12,.35,HOLE));put(g,on?P.flat(rb(1.8,5.4,.25,.3,P.ink(on))):rb(1.8,5.4,.25,.3,P.dark(P.C('#3a3d40'),.35)));return g};
if(!b4){const g=new T.Group;put(g,rb(13.3,13.3,.12,.5,HOLE));put(g,rb(12.7,12.7,.9,.4,BTN,.2));bw(g,'1',3,-4.6,3.9);bw(g,'2',3,-4.6,-3.9);bw(g,'Chan',3.1,1.8,0);tp('chan',g,Lx(760),Lz(343),0,{press:1});
 tp('ch1',led(0,0,'#2f5cff'),Lx(565),Lz(262));tp('ch2',led(0,0),Lx(562),Lz(427))}
{const g=new T.Group;put(g,rb(13.3,13.3,.12,.5,HOLE));put(g,rb(12.7,12.7,.9,.4,BTN,.2));bw(g,'Call',3.1,0,0);tp('call',g,Lx(1167),Lz(343),0,{press:1});tp('callled',led(0,0),Lx(971),Lz(262))}
{const g=new T.Group,q=(r,z)=>circ(0,0,r).map(p=>[...p,z]);put(g,cy(6.7,.12,HOLE));g.add(loft([q(6.4,0),q(6.4,.6),q(5.8,.95),q(4.4,1.3),q(2.5,1.52),q(.05,1.6)],BTN));bw(g,'Talk',3.1,0,0,1.66);tp('talk',g,Lx(1573),Lz(343),0,{press:1});
 const l=new T.Group;put(l,cy(1.6,.12,HOLE));put(l,cy(1.35,.5,k.mat('#5c1216',{metalness:0,roughness:.3}),{top:.9}));tp('talkled',l,Lx(1398),Lz(242))}
/* ---------- bottom cap ---------- */
const BG=k.group(C,0,-H*S,0);BG.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,-1,0)));
const J=b6?[[-28.6,2.1,8.2],[0,2.1,8.2],[27.4,1.1,10]]:[[-28.6,1.6,10.1],[0,2.1,8.25],[27.5,1.8,10.1]];
{const g=new T.Group,R=[[0,3.2],[0,2.4],[.5,1.3],[1.7,.4],[3.4,0]].map(([d,y])=>at(prof(d),-H+y));g.add(loft(R,CAP));
 g.add(cap(prof(3.4),-H,CAP,J.map(([x,z,r],i)=>{const c=circ(x,z,r);if(b6&&i==2){/* slot for the PUSH tab */const o=[];c.forEach(p=>{if(p[1]-z>9.35&&Math.abs(p[0]-x)<3)return;o.push(p);if(p[0]-x>3&&p[1]-z>9&&!o.t){}});const a=[];for(let i=0;i<=44;i++){const w=(Math.PI/2+.31)+i/44*(6.28318-.62);a.push([x+Math.cos(w)*r,z+Math.sin(w)*r])}a.push([x+3.05,z+11.7],[x-3.05,z+11.7]);return a.reverse()}return c.reverse()})));C.add(k.part('case',g,{zoom:15}))}
const bp=(id,o,x,z,h=0,q={})=>put(BG,id?k.part(id,o,{zoom:7,...q}):o,x,z,h),pit=(g,r,d)=>{put(g,rg(r+.5,r,d-.05,HOLE),0,0,-d);put(g,cy(r,.1,HOLE),0,0,-d)};
const male=(n,r)=>{const g=new T.Group,M=n==6?GREEN:INK;pit(g,r,9);put(g,cy(r-.05,1.2,M),0,0,-8.9);put(g,bx(6.2,.9,7.6,SILV),0,4.4,-7.7);const pos=n==4?[[-4.2,.8],[-2.05,-3],[2.05,-3],[4.2,.8]]:n==3?[[-3.9,.3],[4,.3],[0,-3.6]]:[[-4,.6],[-3.2,-2.9],[0,-4.4],[3.2,-2.9],[4,.8],[0,-.2]];
 for(const [x,y] of pos)put(g,cy(n==3?1.15:.85,7,SILV,{top:n==3?.8:.55}),x,y,-7.7);put(g,bx(1.6,1.6,1,HOLE),r*.72,r*.72,-.95);return g};
const female=(n,r,push)=>{const g=new T.Group,q=(a,z)=>circ(0,0,a).map(p=>[...p,z]);pit(g,r,9);const a=[q(7.9,-8.5),q(7.9,-.5),q(7.5,-.15),q(6.9,-.15),q(6.6,-.5),q(6.6,-3)];g.add(loft(a,SILV));
 const o=[],m=[];for(let i=0;i<=40;i++){const t=(.17+i/40*(-Math.PI/Math.PI-.34))*Math.PI+0;o.push([Math.cos(.79-i/40*(Math.PI+1.58))*6.3,Math.sin(.79-i/40*(Math.PI+1.58))*6.3])}for(let i=0;i<=16;i++){const t=.74+i/16*(Math.PI-1.48);m.push([Math.cos(t)*6.9,Math.sin(t)*6.9])}
 put(g,k.plate(o.map(p=>p.map(v=>v*S)),1.5*S,P.dark(P.C('#26282b'),.6),.1*S),0,0,-2.6);put(g,k.plate(m.map(p=>p.map(v=>v*S)),1.2*S,SILV,.1*S),0,0,-2.2);const b=bx(1.8,1.4,2,SILV);b.rotation.z=2.35;put(g,b,-5.7,5.7,-2.4);
 const pos=n==3?[[4,.5],[-4,.5],[0,-3.7]]:[[4,.6],[3,-2.9],[0,-4.4],[-3.3,-2.9],[-4.1,1],...(n==6?[[0,-.2]]:[])];for(const [x,y] of pos)put(g,cy(n==3?1.3:.85,.08,HOLE),x,y,-1.02);if(n!=3)put(g,rg(2.2,1.95,.08,P.dark(P.C('#4a4d51'),.5)),0,-.2,-1.02);
 if(push){put(g,bx(6,3.4,.7,SILV),0,11.2,-.2);put(g,rb(9.4,5.9,.9,1.5,STEEL,.2),0,15.3,1.6);put(g,bx(6,.7,2.2,SILV),0,12.6,-.2);put(g,P.text('PUSH',2.7,{color:'#3a3d40',w:600}),0,15.3,2.6)}return g};
if(b6){bp('headset',male(4,8.2),J[0][0],J[0][1]);bp('lineM',male(6,8.2),J[1][0],J[1][1]);bp('lineF',female(6,10,true),J[2][0],J[2][1])}
else{bp('headset',female(5,10.1),J[0][0],J[0][1]);bp('lineM',male(3,8.25),J[1][0],J[1][1]);bp('lineF',female(3,10.1),J[2][0],J[2][1])}
{const q=b6?[-13.5,13.2,-7.8]:[-12.4,14.3,-6.1];bp(null,P.text('HEADSET',2.5,{color:Wt,w:700}),q[0],q[2],.05);bp(null,P.text('LINES',2.5,{color:Wt,w:700}),q[1],q[2],.05)}
/* ---------- front print ---------- */
const FR=k.face(C,'left',0,0,(D+.03)*S),yy=p=>H-(p-372)/4.874;
{const line=(pts,w)=>{const v=[],n=pts.length,N=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [-dy/l*w/2,dx/l*w/2]});for(let i=0;i<n-1;i++){const [p,q,s,t]=[pts[i],pts[i+1],N[i],N[i+1]],a=[p[0]+s[0],p[1]+s[1]],b=[p[0]-s[0],p[1]-s[1]],c=[q[0]+t[0],q[1]+t[1]],d=[q[0]-t[0],q[1]-t[1]];for(const e of [a,b,c,c,b,d])v.push(e[0]*S,e[1]*S,0)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return P.flat(new T.Mesh(g,new T.MeshBasicMaterial({color:'#c9cccc',side:T.DoubleSide})))};
 const c=new T.CatmullRomCurve3([[17.6,410],[17.6,480],[17.6,535],[19.4,570],[22.6,605],[25,640],[25.9,672],[25,704],[22.6,740],[19.4,775],[17.6,810],[17.6,870],[17.6,934]].map(([x,y])=>new T.Vector3(x,yy(y),0)),false,'centripetal').getPoints(80).map(p=>[p.x,p.y]);
 for(const s of [1,-1])put(FR,line(c.map(([x,y])=>[x*s,y]),.75));const t=(q,h,y,o={})=>put(FR,P.text(q,h,{color:'#d6d9d9',w:600,...o}),0,yy(y),.02);t('RTS',11,672,{w:700});t('UNIVERSAL',4,853);t('BELTPACK',4,880);t({b4:'BP-4000',b5:'BP-5000',b6:'BP-6000'}[id],4,907)}
/* ---------- sides: screws, and the cover of the USB connector ---------- */
const scr=()=>{const g=new T.Group;g.add(rg(3.6,3.3,.1,HOLE));put(g,P.cross(3.3),0,0,-.25);return g};
{const R=k.face(C,'rear',47.6*S,0,0),L=k.face(C,'front',-47.6*S,0,0);for(const y of [12.4,111.7]){put(R,k.part('screws',scr(),{zoom:11}),0,H-y,0);put(L,k.part('screws',scr(),{zoom:11}),0,H-y,0)}
 const g=new T.Group,M=P.dark(P.C(b6?'#2c2e32':'#141517'),.75);put(g,rb(12.7,28.9,.9,2.2,M,.35));put(g,bx(12.2,.35,.1,HOLE),0,7.6,.86);const t=P.text('RTS',5,{color:b6?'#5a5d63':'#3b3e42',w:700});t.rotation.z=Math.PI/2;put(g,t,.4,-3.4,.95);put(R,k.part('usb',g,{zoom:8}),3.8,H-41.75,0)}
/* ---------- back: print and belt clip ---------- */
const BK=k.face(C,'right',0,0,0),bX=p=>(p-739)/15.27,bY=p=>H-(p-45)/15.54;
{/* the print sits on the sloped part of the back */const g=new T.Group,w=14.2,h=84,x=bX(1161.5),y=bY(1020),s=k.screen(w*S,h*S,1024*(w/h),(c,cw,ch)=>{const q=ch/1304;c.save();c.scale(q,q);c.fillStyle=b6?'#383b42':'#26292d';c.fillRect(0,0,220,1304);c.strokeStyle=c.fillStyle='#d4d7d8';c.lineWidth=5;c.strokeRect(3,3,cw/q-6,1298);c.translate(cw/q,0);c.rotate(Math.PI/2);c.textBaseline='middle';
  const bin=(x,y)=>{c.lineWidth=3.5;c.strokeRect(x-26,y-24,52,52);c.beginPath();c.moveTo(x-46,y-46);c.lineTo(x+46,y+46);c.moveTo(x+46,y-46);c.lineTo(x-46,y+46);c.stroke()};
  if(b6){c.font='600 40px Barlow,Arial,sans-serif';c.fillText('Bosch Security Systems Inc.',50,48);c.fillText('Made in Mexico',50,112);c.fillRect(50,166,90,5);for(let i=0;i<3;i++)c.fillRect(50+i*34,184,22,5);c.fillText('18-33 VDC',172,176);bin(1015,82);c.fillRect(960,156,100,26);c.font='700 74px Barlow,Arial,sans-serif';c.fillText('CE',1160,70)}
  else{c.font='500 29px Barlow,Arial,sans-serif';['This device complies with part 15 of the FCC Rules.','Operation is subject to the following conditions: (1) This','device may not cause harmful interference, and (2) this','device must accept any interference received, including','interference that may cause undesired operation'].forEach((t,i)=>c.fillText(t,46,32+i*37));bin(960,82);c.fillRect(905,156,100,24);c.font='700 60px Barlow,Arial,sans-serif';c.fillText('CE',1120,60);c.font='600 38px Barlow,Arial,sans-serif';c.fillText('N663',1130,160)}c.restore()});
 const slope=Math.atan((17-14.2)/(36.1-19.6)),zm=14.2+(x-19.6)*Math.tan(slope);s.rotation.y=-slope;put(g,s);put(BK,k.part('plate',g,{zoom:11}),x,y,zm+.12)}
{const st=[[34.4,.35,15.6],[34.7,.35,17.2],[35.5,.35,17.9],[36.5,.35,18],[41.4,.35,18],[42.1,.9,18],[42.8,3,17.9],[43.4,5.6,17.8],[44.1,7.2,17.7],[45,7.6,17.5],[46,7.5,17.4],[60,5.3,15.9],[74.9,3,14.4],[84.6,1.5,13.5],[86,1.3,13.4],[87.4,1.7,13.3],[92,3.4,13],[93.1,3.9,12.5],[93.9,4.2,11.6],[94.4,4.4,10]],t=.8,v=[],ix=[],n=st.length;
 for(const o of [0,t])st.forEach(([y,z,w],i)=>{const a=st[Math.max(0,i-1)],b=st[Math.min(n-1,i+1)],dy=-(b[0]-a[0]),dz=b[1]-a[1],l=Math.hypot(dy,dz),ny=dz/l,nz=-dy/l;for(const s of [-1,1])v.push([s*w,H-y+ny*o,z+nz*o])});
 const pos=[],tri=(a,b,c)=>pos.push(...[a,b,c].flatMap(i=>v[i].map(q=>q*S))),quad=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)},N=2*n;
 const sheet=o=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.slice(o,o+N).flat().map(q=>q*S),3));const q=[];for(let i=0;i<n-1;i++){const a=2*i;q.push(a,a+2,a+1,a+1,a+2,a+3)}g.setIndex(q);g.computeVertexNormals();return g};
 for(let i=0;i<n-1;i++){const a=2*i;quad(a,a+2,a+2+N,a+N);quad(a+1,a+3,a+3+N,a+1+N)}quad(0,1,1+N,N);quad(N-2,N-1,2*N-1,2*N-2);
 const g=new T.Group,M=STEEL.clone();M.side=T.DoubleSide;for(const o of [0,N])g.add(k.mesh(sheet(o),M));const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(pos,3));e.computeVertexNormals();g.add(k.mesh(e,M));
 for(const x of [-12.44,12.4]){const c=new T.Group;c.add(cy(3.9,.5,SILV));put(c,cy(3.3,1.6,SILV,{top:2.4}),0,0,.5);for(const r of [0,Math.PI/2]){const b=bx(3.6,.8,.12,INK);b.rotation.z=r+.3;put(c,b,0,0,2.06)}put(g,c,x,H-38.4,.35+t)}
 put(BK,k.part('clip',g,{zoom:11}),0,0,14.2)}
/* rest position of every pressable part, taken once everything is in place */
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
