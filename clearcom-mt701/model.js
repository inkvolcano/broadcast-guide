/* Clear-Com MT-701 isolation box, 3D model. 1 unit = 20 mm. Case 126 x 81 x 46 mm, as in the datasheet.
   Front and back follow Clear-Com's square-on photos (0.0656 mm per pixel from side to side). The two ends are measured from photos at an angle, together with the line drawing. */
function buildMT(k){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,L=126,H=81,D=46;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.42),envMapIntensity:o.metalness>.5?.8:.14,roughness:.75,metalness:.05,shadowSide:T.BackSide,...o});
 const nick=()=>mat('#a29b8c',{metalness:.85,roughness:.34,side:T.DoubleSide}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide});
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(PI/2);return k.mesh(g,mt)};
 const satin=()=>mat('#c9c6bd',{metalness:.75,roughness:.42,side:T.DoubleSide}),gold=()=>mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide});
 const fp=(x,y)=>[(x-990)*.0656,(619-y)*.0665],WH='#eef1f3',GR='#19b56f',RD='#ef5a55',OR='#f0a733';
 /* fine grain of the front plate */
 const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#e9e9e9';x.fillRect(0,0,256,256);let r=5;const Q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<5200;i++){x.fillStyle=Q()<.5?'rgba(120,120,120,.2)':'rgba(255,255,255,.35)';x.fillRect(Q()*256,Q()*256,1.6,1.6)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})();
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=4,x={})=>k.part(i,o,{zoom:z,...x});
 const txt=(p,q,s,x,y,h,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:WH,...o}),.07);
 /* text as wide as in the photo: a and b are the left and right pixel */
 const fit=(p,q,s,a,b,y,h,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,o),w=new T.Box3().setFromObject(e.children.length?e:e).getSize(new T.Vector3).x,to=m(Math.abs(q(b,0)[0]-q(a,0)[0]));if(w>0)e.scale.x*=to/w;return e};
 const seg=(p,q,x1,y1,x2,y2,t=.35)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2),o=k.box(m(Math.hypot(a-d,b-e)+t*.6),m(t),m(.04),new T.MeshBasicMaterial({color:lin(WH)}));o.castShadow=false;o.rotation.z=Math.atan2(e-b,d-a);return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.04))};
 const alu=()=>mat('#262a31',{metalness:.15,roughness:.6,envMapIntensity:.12,side:T.DoubleSide}),plast=()=>mat('#24272b',{roughness:.72,envMapIntensity:.09,side:T.DoubleSide});
 const rr=(w,h,r,n=6)=>k.shape(Array.from({length:4*(n+1)},(_,i)=>{const q=Math.floor(i/(n+1)),a=(i%(n+1))/n*PI/2+q*PI/2;return [m([1,-1,-1,1][q]*(w/2-r)+r*Math.cos(a)),m([1,1,-1,-1][q]*(h/2-r)+r*Math.sin(a))]}));
 const C=new T.Group,K=new T.Group;k.scene.add(C);k.scene.add(K);
 /* ---- extrusion: cross-section runs from side to side. Five shallow grooves in the top and bottom, a shallow bed for the front plate ---- */
 const EL=107.4,HX=77.5,DX=43.4;
 {const r=4.5,P=[],Z=DX/2,Y=HX/2,arc=(cz,cy,a0)=>{for(let i=0;i<=7;i++){const a=a0+i/7*PI/2;P.push([cz+r*Math.cos(a),cy+r*Math.sin(a)])}},side=s=>{for(let i=0;i<6;i++){const z=s*(12.5-i*5);P.push([z+s*.35,s*Y],[z+s*.35,s*(Y-.7)],[z-s*.35,s*(Y-.7)],[z-s*.35,s*Y])}};
  arc(Z-r,Y-r,0);side(1);arc(-Z+r,Y-r,PI/2);arc(-Z+r,-Y+r,PI);side(-1);arc(Z-r,-Y+r,PI*1.5);
  for(const [y,z] of [[-32.1,0],[-32.1,-.8],[-31.3,-.8],[-31.3,-.2],[-30.7,-.2],[-30.7,-1],[30.7,-1],[30.7,-.2],[31.3,-.2],[31.3,-.8],[32.1,-.8],[32.1,0]])P.push([Z+z,y]);
  /* shape in (z,y), pushed out along x */
  const e=k.ext(k.shape(P.map(p=>p.map(m))),m(EL),alu(),0);const g=new T.Group;g.rotation.y=-PI/2;e.position.z=-m(EL/2);g.add(e);const w=new T.Group;w.add(g);w.position.z=-m(DX/2+1.3);K.add(w);e.traverse(q=>{if(q.isMesh)q.material.side=T.DoubleSide})}
 const ZF=-1.3,ZM=-1.3-DX/2;
 /* ---- end caps: soft outer edge, slightly higher towards the outside ---- */
 for(const s of [-1,1]){const g=new T.Group;g.rotation.y=s*PI/2;g.position.set(s*m(EL/2),0,m(ZM));C.add(g);const kg=g.clone();K.add(kg);
  const rings=[[0,D-1.6,H-1.6],[.01,D-1.6,H-1.6],[6,D-.6,H-.6],[7.6,D,H],[8.5,D-.5,H-.5],[9.1,D-1.5,H-1.5],[9.3,D-2.8,H-2.8]],n=6,pts=(w,h)=>{const r=4.6;return Array.from({length:4*(n+1)},(_,i)=>{const q=Math.floor(i/(n+1)),a=(i%(n+1))/n*PI/2+q*PI/2;return [[1,-1,-1,1][q]*(w/2-r)+r*Math.cos(a),[1,1,-1,-1][q]*(h/2-r)+r*Math.sin(a)]})},v=[],ix=[],N=4*(n+1);
  rings.forEach(([z,w,h])=>pts(w,h).forEach(([x,y])=>v.push(m(x),m(y),m(z))));for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;ix.push(a,b,b+N,a,b+N,a+N)}
  const bg=new T.BufferGeometry;bg.setAttribute('position',new T.Float32BufferAttribute(v,3));bg.setIndex(ix);bg.computeVertexNormals();kg.add(k.mesh(bg,plast()));
  /* on the end: +x of this group is the back on the right end and the front on the left end */
  const fx=s,pl=rr(D-2.8,H-2.8,3.2),ho=(x,y,r)=>{const p=new T.Path;p.absarc(m(x),m(y),m(r),0,PI*2);pl.holes.push(p)};const CX=-fx*(-.9)*-1,LX=fx*8;ho(CX,0,10.4);ho(LX,24,1.75);ho(LX,-24,1.75);
  const p=k.ext(pl,m(1.2),plast(),0);p.position.z=m(7.6);kg.add(p);const back=k.ext(rr(D-1.7,H-1.7,4),m(.4),plast(),0);kg.add(back);
  for(const x of [-1,1])for(const y of [-1,1]){const q=new T.Group;q.position.set(m(x*18.6),m(y*36),m(8.8));q.add(lathe([[3.1,0],[2.9,.35],[2,.5],[0,.5]],blk({color:lin('#3a3632').multiplyScalar(.6)}),28));for(const [a,b] of [[3,.7],[.7,3]]){const e=k.box(m(a),m(b),m(.05),dark());e.position.z=m(.52);q.add(e)}g.add(q)}
  /* lights: small round lenses flush with the end */
  const sd=s<0?'a':'b';for(const [y,id] of [[24,s<0?'power':'call'],[-24,s<0?'call':'power']]){const q=new T.Group;q.position.set(m(LX),m(y),m(8.8));const o=lathe([[1.6,-3],[1.6,.05],[1.4,.15],[0,.15]],mat('#4b4f52',{roughness:.7,envMapIntensity:.05}),24);q.add(o);g.add(q);k.part(id,q,{zoom:4});const Q=o.material,on=id=='power'?'#12c768':'#ff9d1e';k.screens.push(v=>{const u=v[id[0]+sd]||0;Q.color.copy(lin(u?on:'#4b4f52')).multiplyScalar(u?.3:.42);Q.emissive.copy(lin(u?on:'#000000'));Q.emissiveIntensity=u*.7})}
  /* connector: turned a quarter, so the latch side points to the front */
  const c=new T.Group;c.position.set(m(CX),0,m(8.8));c.rotation.z=s<0?-PI/2:PI/2;g.add(c);
  c.add(lathe([[11,0],[11,.5],[10.7,.8],[10.1,.8],[9.9,.5]],blk({color:lin('#1f2224').multiplyScalar(.6)}),60));const wl=lathe([[s<0?9.9:8.4,.6],[s<0?9.7:8.2,-13],[0,-13]],new T.MeshBasicMaterial({color:lin('#101113'),side:T.DoubleSide}),56);wl.castShadow=false;c.add(wl);
  if(s>0){c.add(lathe([[9.95,.6],[8.4,.3]],blk({color:lin('#1f2224').multiplyScalar(.6)}),56));for(const [a,b] of [[-4.1,.3],[4.1,.3],[0,-3.8]]){const q=lathe([[1.2,-13],[1.2,-2],[.8,-1],[0,-.8]],gold(),20);q.position.set(m(a),m(b),0);c.add(q)}const la=k.box(m(6.4),m(.5),m(3),satin());la.position.set(0,m(8),-m(1.4));c.add(la)}
  else{const ins=k.cyl(m(7.6),m(12.2),blk({color:lin('#24282b').multiplyScalar(.6)}),{seg:48});ins.position.z=-m(12);c.add(ins);
   for(const [a,b,n] of [[-4.1,.3,'2'],[4.1,.3,'1'],[0,-3.8,'3']]){const h=k.cyl(m(1.25),m(.05),dark());h.position.set(m(a),m(b),m(.24));c.add(h);const t=k.text(n,{h:m(1.3),w:500,color:'#5a5f63'});t.position.set(m(a?a*1.5:2.6),m(b-(a?2.1:.4)),m(.24));c.add(t)}
   const st=k.box(m(6),m(1.6),m(3.6),satin());st.position.set(0,m(8.8),m(1.2));c.add(st);
   const oval=(a,b)=>k.shape(Array.from({length:48},(_,i)=>{const t=i/48*PI*2,c=Math.cos(t),s=Math.sin(t);return [m(a*Math.sign(c)*Math.abs(c)**.6),m(b*Math.sign(s)*Math.abs(s)**.6)]})),tb=k.ext(oval(5.2,2.3),m(.8),satin(),m(.15));const tg=new T.Group;tg.position.set(0,m(10.4),m(2.6));tg.add(tb);const t=k.text('PUSH',{h:m(1.9),w:600,color:'#6b6963'});t.position.set(0,0,m(1.04));tg.add(t);c.add(tg)}
  for(const [x,y] of [[9.7,9.9],[-9.7,-9.9]]){const q=new T.Group;q.position.set(m(CX+x),m(y),m(8.8));q.add(lathe([[2.75,0],[2.75,1],[2.2,1.9],[1.3,2.2],[0,2.2]],blk({color:lin('#26282a').multiplyScalar(.6)}),28));for(const [a,b] of [[3,.75],[.75,3]]){const e=k.box(m(a),m(b),m(.06),dark());e.position.z=m(2.22);q.add(e)}g.add(q)}
  k.part(s<0?'ina':'inb',c,{zoom:6})}
 /* ---- front plate with its print ---- */
 {const F=new T.Group;F.position.z=m(ZF-.5);C.add(F);const pl=k.ext(rr(105.8,60.4,.8,3),m(.4),mat('#4a4d50',{roughness:.95,envMapIntensity:.05,map:grain}),0);const g=pl.geometry,p=g.attributes.position,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){a[i*2]=p.getX(i)*.9;a[i*2+1]=p.getY(i)*.9}g.setAttribute('uv',new T.Float32BufferAttribute(a,2));pl.position.set(m(.25),m(.1),-m(.35));F.add(pl);
  const t=(...a)=>{const e=fit(F,fp,...a);e.castShadow=false;return e},dot=(x,y,c,half)=>{const r=new T.Group;at(F,fp,x,y,r,.07);const w=k.cyl(m(1),m(.03),new T.MeshBasicMaterial({color:lin(WH)}),{seg:28});w.castShadow=false;r.add(w);const d=k.cyl(m(.76),m(.03),new T.MeshBasicMaterial({color:lin(c)}),{seg:28});d.castShadow=false;d.position.z=m(.04);r.add(d);if(half){const s=k.shape([...Array.from({length:17},(_,i)=>{const a=-PI/2+i/16*PI;return [m(.76*Math.cos(a)),m(.76*Math.sin(a))]})]),h=k.ext(s,m(.02),new T.MeshBasicMaterial({color:lin('#3a3d40')}),0);h.castShadow=false;h.position.z=m(.08);r.add(h)}},c=(q,w=600)=>({color:q,w});
  t('Power',215,329,232,1.8);t('Light',215,306,278,1.8);dot(357,232,GR);dot(357,278,RD);t('GRN: PIN 1 REF',380,645,232,1.8,c(GR));t('RED: PIN 2 REF',380,641,278,1.8,c(RD));
  t('Call',1706,1771,232,1.8);t('Light',1682,1771,278,1.8);dot(1630,232,OR,1);dot(1630,278,OR);t('DIM: CALL RX',1374,1610,232,1.8,c(OR));t('BRIGHT: CALL TX',1317,1610,278,1.8,c(OR));
  t('Call',218,282,953,1.8);t('Light',218,308,1000,1.8);dot(359,953,OR,1);dot(359,1000,OR);t('DIM: CALL RX',383,615,953,1.8,c(OR));t('BRIGHT: CALL TX',383,672,1000,1.8,c(OR));
  t('Power',1654,1768,951,1.8);t('Light',1678,1768,997,1.8);dot(1627,951,GR);dot(1627,997,RD);t('GRN: PIN 1 REF',1340,1604,951,1.8,c(GR));t('RED: PIN 2 REF',1344,1604,997,1.8,c(RD));
  t('Clear-Com Analog',221,661,558,2.3);t('Partyline System',221,638,610,2.3);t('A',262,302,676,2.7);t('Clear-Com Analog',1325,1766,558,2.3);t('Partyline System',1350,1766,610,2.3);t('B',1690,1727,676,2.7);t('MT-701',797,1188,1000,4.7);
  seg(F,fp,969,375,969,855,.13);seg(F,fp,1020,375,1020,855,.13);const v=k.text('Isolation Barrier',{h:m(2),w:500,color:WH});const w=new T.Box3().setFromObject(v).getSize(new T.Vector3).x;v.scale.x*=m(22.8)/w;const r=new T.Group;r.rotation.z=PI/2;r.add(v);r.position.z=m(.07);const [vx,vy]=fp(994,608);r.position.x=m(vx);r.position.y=m(vy);F.add(r)}
 /* ---- back: two stickers; serial number and approval marks are left out ---- */
 {const B=new T.Group;B.rotation.y=PI;B.position.z=m(ZM-DX/2-.05);C.add(B);const st=(x,w,h)=>{const p=k.ext(rr(w,h,1.2,4),m(.08),new T.MeshStandardMaterial({color:lin('#eceeef').multiplyScalar(.75),roughness:.8}),0);k.put(B,p,m(x),0,m(.02));return p};st(47.6,13.4,50);st(-50,6.7,31);const t=(s,x,y,l,h)=>{const e=k.text(s,{h:m(h),w:600,color:'#1c1e20'}),w=new T.Box3().setFromObject(e).getSize(new T.Vector3).x;e.scale.x*=m(l)/w;const r=new T.Group;r.rotation.z=-PI/2;r.add(e);r.position.set(m(x),m(y),m(.16));B.add(r)};t('MT-701  REV A',50.2,11.5,20,1.9);t('PARTLINE ISOLATOR',47.2,8,28.5,1.9);t('ASSEMBLED IN U.S.A.',44.6,11,23,1.4)}
 k.part('case',K,{zoom:12,az:-.4,el:.35});
}
