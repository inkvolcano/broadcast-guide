/* Riedel Bolero charger. Millimeters, S = 1/40 unit. y = 0 is the table, x = 0 the middle, front = +z.
   Shape: figures 226 and 227 of manual 3.1 (p. 185), measured: side 4.894 px, front 5.026 px per mm. Rear, slots and lettering: figures 219 and 220 (p. 179). */
window.BOLCHG=k=>{
 const R=RIEDEL(k),{T,S,put,blk,rb,cyl,ring,text,glow,ext,poly,holeR,steel,gold,flat,lathe}=R,two=T.DoubleSide;
 const M=(c,o={})=>{const m=k.mat(c,{roughness:.65,metalness:.05,envMapIntensity:.4,...o});m.side=two;return m};
 const shell=M('#1a1b1d'),dk=M('#101112'),rub=M('#0d0e0f',{roughness:.85}),ink='#e4e7e8',f=new T.Group;f.position.y=-48*S;k.scene.add(f);
 const P=(x,y)=>[66-(x-271)/4.894,(999-y)/4.894],XW=y=>y<37?187.5:187.5-(y-37)*.262;
 const mesh=(q,nu,m=shell)=>{const v=[],ix=[],nv=q.length/nu;q.forEach(p=>v.push(...p.map(a=>a*S)));for(let j=0;j<nv-1;j++)for(let i=0;i<nu-1;i++){const a=j*nu+i;ix.push(a,a+1,a+nu,a+1,a+nu+1,a+nu)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
 const body=new T.Group;f.add(body);
 const front=[[295,995],[275,880],[277,857],[271,812],[273,803],[280,796]].map(q=>P(...q)),top=[[648,536],[690,551],[735,572],[780,597],[830,628],[880,661],[908,686],[917,698]].map(q=>P(...q)),rear=[[917,698],[900,880],[885,995]].map(q=>P(...q)),E=4;
 const strip=l=>body.add(mesh(l.flatMap(([z,y])=>[[-XW(y)+E,y,z],[XW(y)-E,y,z]]),2));strip(front.slice(0,3));strip(front.slice(2,4));strip(front.slice(3));strip(top);
 /* ends: a rounded edge, then the flat end */
 {const all=[...front,...top,...rear.slice(1)],c=[0,45];for(const d of [-1,1]){const r=(e,q)=>all.map(([z,y])=>[d*(XW(y)-e),y+(c[1]-y)*q/60,z+(c[0]-z)*q/60]);body.add(mesh([...r(4,0),...r(1.6,.9),...r(.3,2.6),...r(0,5)],all.length));const e=r(0,5),v=[...e.flat().map(a=>a*S),d*XW(45)*S,45*S,0],n=e.length,ix=[];for(let i=0;i<n;i++)ix.push(i,(i+1)%n,n);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();body.add(k.mesh(g,shell))}}
 for(const [x,w,z,l] of [[0,372,20,80],[102,168,-40,40],[-137,98,-40,40]]){const b=k.box(w*S,1*S,l*S,dk);b.position.set(x*S,1.4*S,z*S);f.add(b)}

 /* ---------- sloping top with the five slots. Local x = world x, local y = up the slope ---------- */
 const A=Math.atan2(260,368),L=Math.hypot(368,260)/4.894,[z0,y0]=P(280,796),up=new T.Group;up.position.set(0,y0*S,z0*S);up.rotation.x=-Math.PI/2+A;f.add(up);
 const xw=v=>XW(y0+v*Math.sin(A))-E,face=poly([[-xw(0),0],[xw(0),0],[xw(L),L],[-xw(L),L]]),cs=[0,1,2,3,4].map(i=>-129.5+67*i);
 /* outline of a slot: the wide part for the beltpack, the shallow part on the left for the belt clip */
 const main=[[-22,9.5],[13,9.5],[17.5,11],[19.5,15.5],[19.5,80],[17.5,85],[13,86.5],[-20,86.5],[-24.5,84.5],[-26,80],[-26,73],[-26,30],[-26,15.5],[-25,11.2]],clip=[[-26,30],[-35,30],[-37.6,31.4],[-38.5,34],[-38.5,66],[-37.6,68.4],[-32,70],[-30,73],[-26,73]];
 const outl=[...main.slice(0,11),...clip.slice().reverse().slice(1,-1),...main.slice(11)];
 const pathOf=(l,c)=>{const p=new T.Path;l.forEach(([x,y],i)=>p[i?'lineTo':'moveTo']((c+x)*S,y*S));p.closePath();return p};
 for(const c of cs)face.holes.push(pathOf(outl,c));{const m=k.mesh(new T.ShapeGeometry(face),shell);up.add(m);m.castShadow=false}
 const wall=(l,d,m,open)=>{const q=open?l:[...l,l[0]],o=[];q.forEach(([x,y])=>o.push([x,y,0]));q.forEach(([x,y])=>o.push([x,y,-d]));return mesh(o,q.length,m)},floor=(l,d,m)=>{const g=k.mesh(new T.ShapeGeometry(new T.Shape(l.map(([x,y])=>new T.Vector2(x*S,y*S)))),m);g.position.z=-d*S;return g};
 const inside=M('#232527'),D=34,Ds=12;
 cs.forEach((c,i)=>{const g=new T.Group;g.add(wall([...main.slice(11),...main.slice(0,11)],D,inside,1));const lw=[[-26,30],[-26,73]];const q=lw.map(([x,y])=>[x,y,-Ds]);g.add(mesh([...q,...lw.map(([x,y])=>[x,y,-D])],2,inside));g.add(floor(main,D,inside));g.add(wall(clip,Ds,inside,1));g.add(floor(clip,Ds,inside));
  const rim=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(outl.map(([x,y])=>new T.Vector3(x*S,y*S,0)),true,'centripetal',.1),160,.7*S,6,true),shell);g.add(rim);
  const t=k.text(String(i+1),{h:9*S,color:'#3f4245',w:600});t.position.set(-32.4*S,53*S,(-Ds+.15)*S);g.add(t);
  const dim=lathe([[9.5,-6],[9.5,0],[11,.2]],inside,32);put(g,dim,[6,38],-D+.05);put(g,flat(cyl(9.4,.1,M('#1a1b1d'))),[6,38],-D+.1);
  k.part('slot',put(up,g,[c,0],0),{zoom:7,el:.95});
  const cc=new T.Group;for(let j=0;j<5;j++){const p=k.box(1.6*S,1.7*S,8*S,gold);p.rotation.y=.25;put(cc,p,[0,(j-2)*4],0)}k.part('cont',put(up,cc,[c-25.2,48],-24),{zoom:5,az:.9,el:.9});
  const m=glow('#d8dbdd','#8b8f92'),l=new T.Group;l.add(flat(k.rbox(8*S,2.9*S,.1*S,.4*S,blk,0)));const o=k.rbox(7*S,1.9*S,.35*S,.3*S,m,.05*S);o.userData.ink=1;l.add(o);k.part('sled',put(up,l,[c-4,5],.05),{zoom:3.5,el:.9})});
 {const m=glow('#d8dbdd','#8b8f92'),l=new T.Group;l.add(flat(k.rbox(9.4*S,2.7*S,.1*S,.3*S,blk,0)));const o=k.rbox(8.6*S,1.8*S,.35*S,.3*S,m,.05*S);o.userData.ink=1;l.add(o);k.part('sys',put(up,l,[-172,25],.05),{zoom:3.5,el:.9})}

 /* ---------- front: USB sockets ---------- */
 {const ff=k.face(f,'left',0,0,0),pz=P(276,870)[0],g=new T.Group;g.add(ext(poly([[-22,-9.5],[21.4,-9.5],[23.6,10.6],[-23.6,10.6]]),.5,dk,.3));k.part('usbc',put(g,R.usbC(),[-13,-4.2],.8),{zoom:4});k.part('usba',put(g,R.usbA(),[9.8,-3],.8),{zoom:4});put(g,R.usbSign(),[-1.6,6.4],.9);text(g,'1',[-12.4,6.4],2.4,{c:ink,z:.9});text(g,'2',[9.4,6.4],2.4,{c:ink,z:.9});for(const x of [-8,5])put(g,flat(k.box(4.4*S,.35*S,.05*S,ink)),[x,6.4],.9);put(ff,g,[-129.5,21.3],pz+.1);g.rotation.x=.12;
  const t=text(ff,'BOLERO',[153,14],3.6,{c:ink,z:P(287,950)[0]+1.2,w:700});t.rotation.x=.16}

 /* ---------- rubber end pieces ---------- */
 for(const d of [-1,1]){const g=new T.Group,q=poly([[272,876],[903,876],[909,888],[888,999],[293,999]].map(p=>P(...p)).map(([z,y])=>[z,y]).reverse()),e=ext(q,15,rub,1);e.rotation.y=Math.PI/2;/* local x = -world z */
  const w=new T.Group;e.scale.x=1;w.add(e);w.scale.z=-1;w.position.x=(d>0?174.5:-189.5)*S;g.add(w);
  for(let i=0;i<15;i++){const [z,y]=P(308+37.9*i,940),r=k.rbox(1.9*S,15.4*S,1.2*S,.9*S,rub,.25*S);r.rotation.y=d*Math.PI/2;r.position.set(d*189.4*S,y*S,z*S);g.add(r)}f.add(g);k.part('ends',g,{zoom:10,at:[d*189*S,12*S,0],az:d*1.2})}

 /* ---------- rear. Local x = -world x ---------- */
 const tl=Math.atan2((917-885)/4.894,(995-698)/4.894),N=k.face(f,'right',0,0,0),rp=new T.Group,[rz,ry]=P(917,698);N.add(rp);rp.position.set(0,ry*S,-rz*S);rp.rotation.x=tl;
 const H=ry-1,rx0=-18,rx1=88.5,rt=-9.5;
 {const w=XW(ry)-E,w2=XW(0)-E,s=poly([[-w2,-H],[rx0,-H],[rx0,rt],[rx1,rt],[rx1,-H],[w2,-H],[w,0],[-w,0]]);
  /* slits and keyholes, positions from figure 220 */
  const slits=[];for(const [a,b2,n] of [[-177,-131,7],[-92,-26,9],[129,176,7]])for(let i=0;i<n;i++)slits.push(a+(b2-a)*i/(n-1));for(const x of slits)holeR(s,x,-29,2.2,44,1);
  for(const x of [-111,111]){const p=new T.Path,a=.5;p.absarc(x*S,-16.5*S,4.6*S,Math.PI/2-a,Math.PI/2+a,true);p.absarc(x*S,-10*S,2.2*S,Math.PI,0,true);p.closePath();s.holes.push(p)}
  rp.add(ext(s,1.6,shell,.1));rp.children.at(-1).position.z=-1.6*S;
  put(rp,flat(k.box(160*S,54*S,.2*S,blk)),[-99,-30],-9);put(rp,flat(k.box(90*S,54*S,.2*S,blk)),[134.5,-30],-9);
  for(const x of [-111,111]){const g=new T.Group;for(const d of [-1,1])put(g,k.box(1.6*S,30*S,5*S,shell),[d*5.2,-43],1.4);for(const d of [-1,1])put(g,k.box(1.4*S,20*S,1*S,shell),[d*10.5,-13],.4);put(g,ring(5.6,4.7,.4,shell),[0,-16.5],0);k.part('key',put(rp,g,[x,0],0),{zoom:6})}}
 {/* recess with the mains inlet and the network socket on its side walls */
  const g=new T.Group,dep=42,bx=(w,h,d,x,y,z)=>{const o=k.box(w*S,h*S,d*S,shell);o.position.set(x*S,y*S,z*S);g.add(o)},mid=(rx0+rx1)/2,wd=rx1-rx0,ht=ry+rt;
  bx(wd,ht-1,1.2,mid,(ht)/2,-dep);bx(wd,1.2,dep,mid,ht+.4,-dep/2);bx(1.2,ht,dep,rx0-.6,ht/2,-dep/2);bx(1.2,ht,dep,rx1+.6,ht/2,-dep/2);g.position.z=-rz*S-1*S;N.add(g);
  /* side = 1: on the wall at rx0, facing +local x */
  const side=(o,x,y,z,s,id)=>{const w=new T.Group;w.position.set(x*S,y*S,z*S);w.rotation.y=s*Math.PI/2;const q=new T.Group;q.add(o);w.add(q);g.add(w);k.part(id,q,{zoom:5,az:-s*.35,el:.1})};
  side(R.iec(30,23,0),rx0+.1,24,-19,1,'mains');
  const rjg=new T.Group;rjg.add(R.rj(15.5,13.4,1,['#c9b04a','#4c8a4c']));side(rjg,rx1-.1,22,-17,-1,'eth')}
};
