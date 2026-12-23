/* Riedel Bolero S beltpack. Millimeters, S = 1/40 unit, the whole model drawn 2.5 times that size. y = 0 is the bottom, z = 0 the foremost point, back of the housing = -28.
   Shape: figure 209 of manual 3.1 (p. 167), 6.33 px per mm: X, Y and Z turn its pixels into mm. Rear, bottom and lettering: figure 205 (p. 162). Clip: the same as on the Bolero beltpack (figure 204). */
window.BOLEROS=k=>{
 const R=RIEDEL(k),{T,S,put,blk,rb,cyl,ring,text,glow,ext,poly,steel,gold,flat,lathe}=R,two=T.DoubleSide;
 const M=(c,o={})=>{const m=k.mat(c,{roughness:.55,metalness:.05,envMapIntensity:.45,...o});m.side=two;return m};
 const shell=M('#131319'),rub=M('#0f1013',{roughness:.75}),key=M('#0c0d0f'),clipM=M('#151617'),red=M('#a81410'),ink='#e2e5e8';
 const root=new T.Group;root.scale.setScalar(2.5);k.scene.add(root);const f=new T.Group;f.position.y=-59*S;root.add(f);
 const X=p=>(p-552.5)/6.33,Y=p=>(785-p)/6.33;
 const mesh=(P,nu,m,close)=>{const v=[],ix=[],nv=P.length/nu;P.forEach(q=>v.push(...q.map(a=>a*S)));for(let j=0;j<nv-1;j++)for(let i=0;i<nu-(close?0:1);i++){const a=j*nu+i,c=j*nu+(i+1)%nu;ix.push(a,c,a+nu,c,c+nu,a+nu)}if(close)for(const j of [0,nv-1]){const o=v.length/3,r=P.slice(j*nu,j*nu+nu),c=r.reduce((s,q)=>s.map((t,i)=>t+q[i]/nu),[0,0,0]);r.forEach(q=>v.push(...q.map(a=>a*S)));v.push(...c.map(a=>a*S));for(let i=0;i<nu;i++)ix.push(o+i,o+nu,o+(i+1)%nu)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
 const lerp=(L,q)=>{if(q<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(q<=L[i][0]){const t=(q-L[i-1][0])/(L[i][0]-L[i-1][0]);return L[i-1][1]+(L[i][1]-L[i-1][1])*t}return L.at(-1)[1]};
 const W=y=>lerp([[0,30.6],[.6,31.7],[4,33.2],[9,35.2],[13.9,36.6],[112,36.6],[113.4,35.6],[114.6,33.4],[115.6,29.5],[116.4,24.5],[116.7,22]],y),ZF=y=>lerp([[0,-3.4],[1.5,-2],[13.9,-1.1],[111,-1.1],[113.5,-1.8],[115.5,-3.6],[116.7,-6.2]],y),ZB=y=>lerp([[0,-25.6],[1.5,-26.8],[5,-27.3],[111,-27.3],[113.5,-26.8],[115.5,-25.2],[116.7,-23]],y),RF=y=>Math.min(10,(ZF(y)-ZB(y))/2-.1,W(y)-1);
 /* corner points of the outline at height y, from the middle of the front over +x to the middle of the back */
 const half=(y,n=8)=>{const w=W(y),a=ZF(y),b=ZB(y),r=RF(y),q=Math.min(8,r),o=[];for(let i=0;i<=n;i++){const t=Math.PI/2*(1-i/n);o.push([w-r+Math.cos(t)*r,a-r+Math.sin(t)*r])}for(let i=0;i<=n;i++){const t=-Math.PI/2*i/n;o.push([w-q+Math.cos(t)*q,b+q+Math.sin(t)*q])}return o};
 const body=new T.Group;f.add(body);
 {const ys=[24.5,24.5,60,111,112,113.4,114.6,115.6,116.4,116.7],P=[];let n;for(const y of ys){const h=half(y),r=[...h,...h.slice().reverse().map(([x,z])=>[-x,z])];n=r.length;r.forEach(([x,z])=>P.push([x,y,z]))}body.add(mesh(P,n,shell,1))}
 /* below 24.5 mm: the back half, and a leg on each side of the opening for the connector */
 const mid=-14.4,xin=y=>20.2-(y/24.5)*8.6,low=[0,.6,1.5,4,9,13.9,24.5];
 const strip=(fn,m=shell)=>{const P=[];let n;for(const y of low){const r=fn(y);n=r.length;r.forEach(([x,z])=>P.push([x,y,z]))}body.add(mesh(P,n,m))},cap=q=>{const g=new T.ShapeGeometry(new T.Shape(q.map(([x,z])=>new T.Vector2(x*S,z*S))));g.rotateX(Math.PI/2);const m=k.mesh(g,shell);m.position.y=.01*S;body.add(m)};
 {const h=y=>[[W(y),mid],...half(y).filter(q=>q[1]<mid)],all=y=>{const r=h(y);return[...r,...r.slice().reverse().map(([x,z])=>[-x,z])]};strip(all);strip(y=>[[-W(y),mid],[W(y),mid]]);cap(all(0))}
 for(const d of [-1,1]){const h=y=>half(y).filter(q=>q[1]>=mid),o=y=>[[xin(y),ZF(y)],...h(y),[W(y),mid]].map(([x,z])=>[d*x,z]);strip(o);strip(y=>[[d*xin(y),mid],[d*xin(y),ZF(y)]]);cap([[d*xin(0),mid],...o(0)])}
 k.part('body',body,{zoom:12,at:[10*S,45*S,0]});
 const ff=k.face(f,'left',0,0,0);
 /* raised plates on the front: around the connector and at the top */
 {const o=[[-16.2,40.3],[16.2,40.3],[26.6,.8],[20.2,.2],[11.6,24.5],[-11.6,24.5],[-20.2,.2],[-26.6,.8]].reverse();put(ff,ext(poly(o),1.1,shell,.3),[0,0],-1.35);
  put(ff,ext(poly([[-20.4,115.4],[-14.4,104.6],[14.4,104.6],[20.4,115.4]]),1.2,shell,.3),[0,0],-1.45);
  const t=k.face(f,'top',0,116.4*S,0),q=k.rbox(41*S,21.4*S,1.2*S,1.4*S,M('#1b1b20'),.5*S);put(t,q,[0,12.2],0);
  const c=k.mesh(new T.CylinderGeometry(3*S,3*S,40.6*S,16,1,false,0,Math.PI/2),M('#1b1b20'));c.rotation.set(0,0,Math.PI/2);c.position.set(0,114.4*S,-3.6*S);f.add(c);text(ff,'BOLERO S',[0,108.4],2.5,{c:ink,z:.12,w:700})}
 /* grips on both sides, 0.3 mm (front, back) to 1.4 mm (sides) proud */
 for(const d of [-1,1]){const w=36.6,r=10,U=[];for(const x of [23.6,25])U.push([x,-1.1,0,1]);for(let i=0;i<=8;i++){const a=Math.PI/2*(1-i/8);U.push([w-r+Math.cos(a)*r,-1.1-r+Math.sin(a)*r,Math.cos(a),Math.sin(a)])}for(let i=0;i<=8;i++){const a=-Math.PI/2*i/8;U.push([w-8+Math.cos(a)*8,-19.3+Math.sin(a)*8,Math.cos(a),Math.sin(a)])}U.push([26,-27.3,0,-1]);
  const P=[],top=(x,z)=>z>-14?lerp([[23.6,87.7],[25,90],[36.6,95.1]],x):95.1,bot=(x,z)=>z>-14?lerp([[23.6,57.7],[25,55.6],[36.6,51]],x):51;[0,0,.02,.98,1,1].forEach((q,j)=>U.forEach(([x,z,nx,nz],i)=>{const h=(j==0||j==5||i==0||i==U.length-1)?-.1:.3+1.1*Math.abs(nx),a=bot(x,z),c=top(x,z);P.push([d*(x+nx*h),a+(c-a)*q,z+nz*h])}));const g=new T.Group;g.add(mesh(P,U.length,rub));f.add(g);k.part('grip',g,{zoom:9})}
 /* lights, grooves and numbers on the front */
 const led=(id,w,h,p,rot=0,face=ff,z=-1.15)=>{const g=new T.Group;g.add(flat(k.rbox((w+.5)*S,(h+.5)*S,.1*S,(h+.5)/2.1*S,blk,0)));const m=k.rbox(w*S,h*S,.3*S,h/2.1*S,glow('#b9bec1','#4c5154'),.05*S);m.userData.ink=1;m.position.z=.05*S;g.add(m);g.rotation.z=rot;return k.part(id,put(face,g,p,z),{zoom:3})};
 led('stled',5.6,1.2,[0,98.7]);
 for(const d of [-1,1]){const ln=(a,c)=>{const l=Math.hypot(c[0]-a[0],c[1]-a[1]),o=flat(k.box(l*S,.45*S,.06*S,blk));o.rotation.z=Math.atan2(c[1]-a[1],c[0]-a[0]);put(ff,o,[(a[0]+c[0])/2,(a[1]+c[1])/2],-1.1)};ln([d*26.6,102.4],[d*20.4,96.6]);ln([d*20.4,96.6],[d*18.6,92]);ln([d*18.6,92],[d*18.6,61.2]);
  led('keyled',5,1.2,[d*23.2,99.3],d*Math.PI/4);led('keyled',5.7,1.2,[d*18.6,74.1],Math.PI/2);
  const s=k.face(f,d>0?'rear':'front',d*36.65*S,112.4*S,-14.2*S);led('keyled',3.6,1.7,[0,0],0,s,-.2);
  const n=(t,x,y,h=2.6)=>text(ff,t,[d*x,y],h,{c:ink,z:-.75,w:600});n(d>0?'1':'2',26.4,108.6);n(d>0?'3':'4',26.6,96.8);n(d>0?'5':'6',21.4,73.4);n(d>0?'-':'+',16,74.6)}
 {const g=new T.Group,m=M('#07070a');g.add(flat(ring(1.6,1.3,.15,m)));for(const r of [2.9,3.9,4.9,5.9])for(const a of [Math.PI/2,-Math.PI/2])put(g,flat(k.mesh(new T.RingGeometry((r-.45)*S,r*S,24,1,a,Math.PI/2),m)),[0,0],.1);const h=new T.Mesh(new T.CircleGeometry(7*S,20),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.userData.ink=1;put(g,h,[0,0],.15);k.part('nfc',put(ff,g,[0,Y(228)],-1.05),{zoom:4.5})}
 /* keys */
 const dots=(g,l,z)=>{for(const [x,y] of l)put(g,cyl(.55,.35,key),[x,y],z)};
 for(const d of [-1,1]){const s=k.face(f,d>0?'rear':'front',d*36.5*S,0,-14.2*S),m=q=>q.map(([x,y])=>[x,y]);
  const a=new T.Group;a.add(rb(12.9,12,.2,3.4,blk,.05));put(a,rb(12,11.1,.7,3,key,.3),[0,0],.1);dots(a,d>0?[[-1.3,2.6],[1.3,2.6]]:[[-1.3,2.8],[1.3,2.8],[1.3,.2]],.8);k.part('k34',put(s,a,[0,103.6],0),{zoom:5,press:1});
  const c=new T.Group;c.add(rb(13,33.4,.2,3.4,blk,.05));put(c,rb(12,32.4,.7,3,key,.3),[0,0],.1);dots(c,d>0?[[-1.3,2.4],[1.3,0]]:[[-1.3,2.4],[1.3,2.4],[-1.3,0]],.8);k.part('vol',put(s,c,[0,73.1],1.45),{zoom:6,press:1});
  const t=new T.Group,q=new T.Group;t.position.set(d*28.6*S,115.25*S,-14.2*S);t.rotation.z=-d*.26;t.add(q);q.rotation.x=-Math.PI/2;q.add(rb(13.4,16.8,.2,4.6,blk,.05));put(q,rb(12.6,16,.9,4.3,key,.4),[0,0],.1);dots(q,d>0?[[2.4,0]]:[[-2.4,1.3],[-2.4,-1.3]],1);f.add(t);k.part('k12',t,{zoom:5,az:0,el:.8,press:0});
  /* holes for a cord, at the back of the top */
  const h=k.face(f,'top',d*17*S,116.6*S,-24.6*S),o=new T.Group;o.add(rb(9,4.6,1,1.4,shell,.3));put(o,flat(k.rbox(5*S,1.8*S,.1*S,.8*S,blk,0)),[0,0],1);k.part('lany',put(h,o,[0,0],-.5),{zoom:4,el:.8})}
 /* headset connector, inside the opening */
 {const g=new T.Group;g.add(lathe([[5.9,0],[5.9,1.2],[5.3,1.6],[4.6,1.6],[4.4,.3]],steel,40));g.add(flat(cyl(4.5,.1,blk)));g.add(ring(3.5,3.1,1.2,steel));for(let i=0;i<6;i++){const a=(30+60*i)*Math.PI/180;put(g,cyl(.45,1.2,gold,{seg:10}),[Math.sin(a)*1.9,Math.cos(a)*1.9],.1)}g.rotation.x=Math.PI/2;const o=new T.Group;o.add(g);k.part('hir',put(ff,o,[0,24.5],-7.7),{zoom:5,az:.25,el:-1.05})}
 /* bottom, back half: power button, USB socket under its cover */
 {const b=k.face(f,'bottom',0,0,0),p=new T.Group;p.add(rb(9.6,6.4,.2,1.4,blk,.05));put(p,rb(8.6,5.4,.6,1.1,red,.25),[0,0],.1);dots(p,[],1);for(const [x,y] of [[-1.4,1.2],[1.2,1.2],[-1.4,-1.2]])put(p,cyl(.45,.3,red),[x,y],.7);k.part('power',put(b,p,[23.5,-20.2],0),{zoom:4,press:1});
  const u=new T.Group;u.add(flat(k.rbox(12.8*S,6*S,.08*S,.8*S,blk,0)));k.part('usb',put(u,R.usbC(),[0,0],.1),{zoom:3});put(b,u,[-20.5,-20.2],.05);const c=new T.Group;c.add(rb(12.4,5.8,.8,.7,M('#303236',{roughness:.8}),.25));k.part('cover',put(b,c,[-20.5,-20.2],.6),{zoom:4});k.extra('cov',c)}
 /* back: contacts, screws, belt clip. Local x = -world x */
 const N=k.face(f,'right',0,0,0);
 {const c=new T.Group;for(let i=0;i<5;i++){put(c,flat(k.box(2.2*S,7*S,.1*S,blk)),[(i-2)*4,0],0);put(c,rb(1.7,6.4,.4,.5,gold,.1),[(i-2)*4,0],.05)}k.part('cont',put(N,c,[0,13],27.35),{zoom:4})}
 for(const x of [-28.5,28.5])for(const y of [23,104]){const g=new T.Group;g.add(flat(cyl(2.7,.1,blk)));put(g,cyl(2.1,.15,steel),[0,0],.05);put(g,flat(cyl(.9,.1,blk,{seg:6})),[0,0],.2);put(N,g,[x*.92,y],27.35)}
 {const g=new T.Group,sh=k.shape([[-28,-6],[-28,-1.4],[-26.4,0],[26.4,0],[28,-1.4],[28,-13],[26,-18],[19.6,-26],[18,-31],[18,-91],[14.5,-94.4],[-14.5,-94.4],[-18,-91],[-18,-31],[-19.6,-26],[-26,-18],[-28,-13]].reverse().map(([x,y])=>[x*S,y*S])),hole=r=>{const p=new T.Path,a=.42,hx=Math.sin(a)*r;p.absarc(0,0,r*S,Math.PI/2+a,Math.PI/2-a+Math.PI*2,false);p.lineTo(hx*S,(r+4)*S);p.absarc(0,(r+4)*S,hx*S,0,Math.PI,false);p.closePath();return p},cy=-57.1;
  sh.holes.push(new T.Path(hole(12.6).getPoints(20).map(q=>new T.Vector2(q.x,q.y+cy*S))));put(g,ext(sh,4.6,clipM,.7),[0,117],32.4);const rim=new T.Shape(hole(13.7).getPoints(24));rim.holes.push(new T.Path(hole(12.6).getPoints(24)));const rm=k.mesh(new T.ExtrudeGeometry(rim,{depth:.5*S,bevelEnabled:false}),steel);put(g,rm,[0,117+cy],37.4);k.part('hole',rm,{zoom:6});
  for(const [x,y] of [[-22,108.8],[22,108.8],[-12.6,29.2],[12.6,29.2]]){const q=new T.SphereGeometry(2.5*S,20,10,0,7,0,1.5);q.rotateX(Math.PI/2);q.scale(1,1,.55);put(g,k.mesh(q,steel),[x,y],37.5)}
  put(g,rb(22,28,1.2,1,clipM,.3),[0,99],27.4);for(const d of [-1,1]){const h=cyl(3.8,3,clipM);h.rotation.y=Math.PI/2;put(g,h,[d*8,Y(143)],30.6)}{const h=cyl(1.3,20,steel);h.rotation.y=Math.PI/2;put(g,h,[-10,Y(143)],30.6)}put(g,rb(30,4,5,.8,clipM,.4),[0,25.6],27.8);N.add(g);k.part('clip',g,{zoom:11,at:[0,60*S,35*S]});k.extra('clip',g)}
};
