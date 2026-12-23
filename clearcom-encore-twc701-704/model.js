/* Clear-Com Encore TWC-701 and TWC-704 adapters, 3D models. 1 unit = 20 mm.
   TWC-701: the same case as the TWC-703 (photos show the same sheet metal, screws and label), so its size comes from that model; the connector side follows Clear-Com's line drawing and photos.
   TWC-704: only the connector side is known, from the drawing on PDF page 11 of the manual: 0.236 mm per pixel, from the size of an XLR connector. Everything else on it is plain. */
function buildTWA(k,id){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,four=id=='twc704',W=four?435:101,H=four?41:43.5,ZP=four?0:-1.7,ZR=-118.7,ZQ=-117;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.42),envMapIntensity:o.metalness>.5?.8:.14,roughness:.75,metalness:.05,shadowSide:T.BackSide,...o});
 const nick=()=>mat('#a29b8c',{metalness:.85,roughness:.34,side:T.DoubleSide}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide});
 /* hammered paint: small darker and lighter spots */
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){x.fillStyle=R()<.55?'rgba(135,145,158,.34)':'rgba(255,255,255,.4)';x.beginPath();x.ellipse(R()*256,R()*256,1.2+R()*3,1+R()*2,R()*3,0,7);x.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})();
 const PC='#3b4a59',paint=()=>mat(PC,{roughness:.95,envMapIntensity:.05,map:tex,side:T.DoubleSide});
 /* even spots on every face: texture from position */
 const uv=o=>{o.traverse(q=>{if(!q.isMesh)return;const g=q.geometry,p=g.attributes.position,n=g.attributes.normal,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i)),s=1.15;const u=ax>ay&&ax>az?p.getZ(i):p.getX(i),v=ay>=ax&&ay>=az?p.getZ(i):p.getY(i);a[i*2]=u*s;a[i*2+1]=v*s}g.setAttribute('uv',new T.Float32BufferAttribute(a,2))});return o};
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(PI/2);return k.mesh(g,mt)};
 const satin=()=>mat('#c9c6bd',{metalness:.75,roughness:.42,side:T.DoubleSide}),gold=()=>mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide});
 const lid=new T.Group;k.scene.add(lid);
 const F=k.group(null,0,0,m(ZP)),R=k.group(null,0,0,m(ZQ));R.rotation.y=PI;
 const WH='#f1f4f4';
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=4,x={})=>k.part(i,o,{zoom:z,...x});
 const txt=(p,q,s,x,y,h,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:WH,...o}),.07);
 /* text as wide as in the photo: a and b are the left and right pixel */
 const fit=(p,q,s,a,b,y,h,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,o),w=new T.Box3().setFromObject(e.children.length?e:e).getSize(new T.Vector3).x,to=m(Math.abs(q(b,0)[0]-q(a,0)[0]));if(w>0)e.scale.x*=to/w;return e};
 const poly=(w,h)=>k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};
 /* Torx screw, seen from outside */
 const torx=(r=2.45,h=1.3)=>{const g=new T.Group;g.add(lathe([[r,0],[r,h*.45],[r*.8,h*.85],[r*.55,h],[r*.42,h]],mat('#b9b7b0',{metalness:.8,roughness:.32,side:T.DoubleSide}),30));const s=k.shape(Array.from({length:36},(_,i)=>{const a=i/36*PI*2,q=r*(.46+.09*Math.cos(6*a));return [m(q*Math.cos(a)),m(q*Math.sin(a))]}));const d=k.ext(s,m(.05),mat('#5a5a57',{metalness:.5}),0);d.position.z=m(h*.9);g.add(d);const e=k.cyl(m(r*1.12),m(.05),dark());g.add(e);return g};
 /* ---- connectors; x and y in mm on the panel ---- */
 const flange=()=>lathe([[12.15,0],[12.15,1.5],[11.8,2.1],[9.9,2.1],[9.7,1.6]],blk({color:lin('#1d2022').multiplyScalar(.5)}),64);
 const square=()=>{const s=k.shape(Array.from({length:40},(_,i)=>{const q=Math.floor(i/10),a=(i%10)/9*PI/2+q*PI/2,cx=[1,-1,-1,1][q]*10,cy=[1,1,-1,-1][q]*12.5;return [m(cx+3*Math.cos(a)),m(cy+3*Math.sin(a))]}));hole(s,0,0,9.7);const g=new T.Group;g.add(k.ext(s,m(2),blk({color:lin('#1d2022').multiplyScalar(.5)}),m(.25)));g.add(lathe([[12,1.9],[12,2.5],[11.6,2.8],[9.9,2.8],[9.7,2]],blk({color:lin('#24272a').multiplyScalar(.5)}),64));return g};
 const body=g=>{const o=lathe([[12,-1.5],[12,-17],[11.4,-18],[0,-18]],blk({color:lin('#1b1d1f').multiplyScalar(.6)}),48);g.add(o);for(const x of [-3.2,3.2,0]){const p=k.cyl(m(.55),m(5),gold());p.position.set(m(x),x?m(2):-m(3),-m(23));g.add(p)}};
 const slits=g=>{const a=(w,h,x,y,r)=>{const e=k.box(m(w),m(h),m(.5),satin());e.position.set(m(x),m(y),m(1.95));e.rotation.z=r;g.add(e)};a(3.9,.95,0,-9.75,0);a(.8,3.1,-8.3,5,-.45);a(.8,3.1,8.3,5,.45)};
 const wall=(g,d)=>{const wl=lathe([[9.75,1.7],[9.5,-d],[0,-d]],new T.MeshBasicMaterial({color:lin('#141618'),side:T.DoubleSide}),56);wl.castShadow=false;g.add(wl)};
 const rivet=(P0,x,y,z,r=3.15)=>{const q=new T.Group;k.put(P0,q,m(x),m(y),m(z));q.add(lathe([[r,0],[r,.35],[r-.45,.6],[1.75,.6]],mat('#dcdedc',{metalness:.35,roughness:.4,side:T.DoubleSide}),32));q.add(lathe([[1.8,.55],[1.7,1.1],[1.25,1.15],[1.05,.8],[1.05,-.5]],nick(),24));const d=k.cyl(m(1.05),m(.05),mat('#6d7072'));d.position.z=m(.2);q.add(d)};
 const notch=g=>{for(const [y,w,h] of [[10.4,5,2.4],[-10.5,2,2]]){const n=k.box(m(w),m(h),m(.3),blk({color:lin('#0b0c0d')}));n.position.set(0,m(y),m(2.05));g.add(n)}};
 const male=(P0,x,y,fl)=>{const g=new T.Group;k.put(P0,g,m(x),m(y),0);g.add(fl());body(g);wall(g,13);if(!four)slits(g);else notch(g);const cup=lathe([[8.1,-1],[8.1,-12],[0,-12]],new T.MeshBasicMaterial({color:lin('#0b0c0d'),side:T.DoubleSide}),48);cup.castShadow=false;g.add(cup);g.add(lathe([[9.6,-1],[8.1,-1]],blk(),48));
  for(const [a,b] of [[-4,.1],[4,.1],[0,-3.7]]){const p=lathe([[1.2,-12],[1.2,-1.6],[.8,-.7],[0,-.5]],(four?mat('#a3a199',{metalness:.75,roughness:.35}):gold()),20);p.position.set(m(a),m(b),0);g.add(p)}
  const h=k.cyl(m(1.2),m(.05),dark());h.position.set(m(1.2),m(3.4),-m(11.9));g.add(h);if(!four){const la=k.box(m(3.1),m(2.8),m(.6),satin());la.position.set(0,m(9.6),m(1.7));la.rotation.x=.25;g.add(la)}P('tw',g,5)};
 const female=(P0,id,x,y,fl)=>{const g=new T.Group;k.put(P0,g,m(x),m(y),0);g.add(fl());body(g);wall(g,13);if(!four)slits(g);else notch(g);
  const s=k.shape(Array.from({length:49},(_,i)=>{const a=(140+i/48*260)*PI/180;return [m(7.9*Math.cos(a)),m(Math.min(5.6,7.9*Math.sin(a)))]})),e=k.ext(s,m(12.4),blk({color:lin('#24282b').multiplyScalar(.6)}),m(.3));e.position.z=-m(12);g.add(e);
  for(const [a,b,n] of [[-4.15,-.5,'2'],[4.15,-.5,'1'],[0,-4.2,'3']]){const c=lathe([[1.9,.5],[1.8,.95],[1.45,.95],[1.4,-2]],gold(),24);c.position.set(m(a),m(b),0);g.add(c);const h=k.cyl(m(1.45),m(.05),dark());h.position.set(m(a),m(b),m(.85));g.add(h);const t=k.text(n,{h:m(1.7),w:500,color:'#4a4f53'});t.position.set(m(a?a*1.32:0),m(b+(a?2.6:3.1)),m(.8));g.add(t)}
  const kk=k.cyl(m(1.5),m(.05),dark());kk.position.set(0,m(1.6),m(.72));g.add(kk);if(!four){const sl=k.box(m(3.9),m(4),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));sl.position.set(0,m(7.9),m(.4));g.add(sl);
  const st=k.box(m(5.8),m(1.5),m(1.2),satin());st.position.set(0,m(11.3),m(2.6));g.add(st);const n2=k.box(m(4),m(2),m(.7),satin());n2.position.set(0,m(12.2),m(3.4));n2.rotation.x=.4;g.add(n2);
  const oval=(a,b)=>k.shape(Array.from({length:48},(_,i)=>{const t=i/48*PI*2,c=Math.cos(t),s=Math.sin(t);return [m(a*Math.sign(c)*Math.abs(c)**.75),m(b*Math.sign(s)*Math.abs(s)**.75)]})),tb=k.ext(oval(5.15,2.85),m(.9),satin(),m(.2));tb.position.set(0,m(14.7),m(3.7));g.add(tb);const fc=k.ext(oval(4.65,2.4),m(.05),mat('#77766f',{metalness:.6,roughness:.45}),0);fc.position.set(0,m(14.7),m(4.78));g.add(fc);const t=k.text('PUSH',{h:m(1.95),w:500,color:'#f4f2ec'});t.position.set(0,m(14),m(4.88));g.add(t)}else{const sl=k.box(m(2.9),m(4.4),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));sl.position.set(0,m(7.6),m(.2));g.add(sl)}P(id,g,5)};
 if(!four){
 /* ---- lid: roof and two sides, bottom corners rounded ---- */
 {const c=new T.Group,t=1.6,r=2.3,w=W/2,h=H/2,out=[],inn=[];
  for(let i=0;i<=8;i++){const a=i/8*PI/2;out.push([w-r+r*Math.sin(a),h-r+r*Math.cos(a)]);inn.push([w-r+(r-t)*Math.sin(a),h-r+(r-t)*Math.cos(a)])}
  const low=[0,.15,.35,.7,1.2,1.9,2.8].map(v=>-h+v);
  const half=(p,q)=>[...low.map(y=>[q,y]),...p.slice().reverse()],a=half(out,w),b=half(inn,w-t),lo=[...a.map(([x,y])=>[-x,y]),...a.slice().reverse()],li=[...b.map(([x,y])=>[-x,y]),...b.slice().reverse()];
  const rb=y=>{const d=y+h;return d>=2.8?0:2.8-Math.sqrt(Math.max(0,2.8*2.8-(2.8-d)**2))},zf=y=>-(h-y)/H*.6-rb(y),zb=y=>ZR+(h-y)/H*1-(-rb(y)),v=[],ix=[],add=(a,b,c,d)=>{const n=v.length/3;for(const q of [a,b,c,d])v.push(m(q[0]),m(q[1]),m(q[2]));ix.push(n,n+1,n+2,n,n+2,n+3)};
  for(let i=0;i<lo.length-1;i++){const a=lo[i],b=lo[i+1],d=li[i],e=li[i+1];add([...a,zf(a[1])],[...b,zf(b[1])],[...b,zb(b[1])],[...a,zb(a[1])]);add([...e,zf(e[1])],[...d,zf(d[1])],[...d,zb(d[1])],[...e,zb(e[1])]);add([...d,zf(d[1])],[...e,zf(e[1])],[...b,zf(b[1])],[...a,zf(a[1])]);add([...a,zb(a[1])],[...b,zb(b[1])],[...e,zb(e[1])],[...d,zb(d[1])])}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=uv(k.mesh(g,paint()));o.castShadow=false;c.add(o);
  /* top face: x and y are pixels of the enlarged top photo */
  const top=new T.Group;top.rotation.x=-PI/2;top.position.y=m(h);c.add(top);const tp=(x,y)=>[(x-738)*.071,(1760-y)*.071],TT=(p,q,...a)=>fit(top,tp,p,q,...a);
  for(const [x,y] of [[376,232],[1097,232],[371,1669],[1100,1669]])at(top,tp,x,y,torx());
  const lb=k.box(m(92.6),m(29.9),m(.12),mat('#454b53',{roughness:1,envMapIntensity:.03,metalness:0}));at(top,tp,744,1401.5,lb,.06);
  {const [x0,y0]=tp(92,1191),[x1,y1]=tp(1396,1612);for(const [a,b,w,h] of [[(x0+x1)/2,y0,x1-x0,.16],[(x0+x1)/2,y1,x1-x0,.16],[x0,(y0+y1)/2,.16,y0-y1],[x1,(y0+y1)/2,.16,y0-y1]]){const e=k.box(m(w),m(h),m(.05),new T.MeshBasicMaterial({color:lin('#c5ccd8')}));e.castShadow=false;k.put(top,e,m(a),m(b),m(.13))}}
  const L=(s,a,b,y,h,o={})=>{const e=fit(top,tp,s,a,b,y,h,{w:600,...o});e.position.z=m(.24)};
  L('TWC-701',115,360,1353,2.6,{w:'italic 700'});L('TW',236,307,1502,2.4);L('Channel',560,732,1505,2.4);L('B',631,660,1560,2.4);L('Channel',928,1100,1505,2.4);L('A',1000,1032,1562,2.4);L('Reset',1240,1370,1290,2.3);L('Short',1244,1355,1451,2.3);
  for(const [y,q] of [[1352,'#eef1f1'],[1510,'#eef1f1']]){const d=k.cyl(m(1.6),m(.05),new T.MeshBasicMaterial({color:lin(q)}));d.castShadow=false;at(top,tp,1298,y,d,.14)}
  lid.add(c);P('case',c,13,{el:.5})}
 /* ---- chassis ---- */
 const wf=W-3.9,hf=H-2.8,cy=-.35,YC=-3.9,XC=[-33.4,-5.6,22.2];
 {const sh=poly(wf,hf);for(const x of XC)hole(sh,x,YC-cy,11.6);hole(sh,41.2,.5-cy,3.1);hole(sh,41.2,-12.3-cy,3.2);const o=uv(k.ext(sh,m(1.4),paint(),0));o.position.set(0,m(cy),-m(1.4));F.add(o);
  const f=uv(k.box(m(wf),m(1.4),m(ZP-ZQ-1),paint()));k.put(k.scene,f,0,-m(hf/2-cy-.7),m((ZP+ZQ)/2));const b=k.box(m(W-8),m(H-10),m(100),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));k.put(lid,b,0,0,m(-59))}
 male(F,XC[0],YC,square);female(F,'chb',XC[1],YC,square);female(F,'cha',XC[2],YC,square);
 for(const x of XC)for(const s of [-1,1])rivet(F,x+s*9.5,YC-s*12,1.95);
 {const g=new T.Group;k.put(F,g,m(41.2),m(.5),0);const b=lathe([[2.4,-3],[2.4,6.2],[2.1,6.8],[0,6.8]],mat('#d5211c',{roughness:.45}),30);g.add(b);const d=k.cyl(m(3.1),m(.1),dark());d.position.z=-m(1.6);g.add(d);P('reset',g,3.6,{press:1})}
 {const g=new T.Group;k.put(F,g,m(41.2),m(-12.3),0);g.add(lathe([[3.9,0],[3.9,1],[3.4,1.6],[2.7,1.6],[2.6,-2]],blk(),36));const o=lathe([[2.5,-2],[2.5,1.7],[2.1,3],[1.2,3.7],[0,3.9]],mat('#5a1518',{roughness:.2,envMapIntensity:.5}),32);g.add(o);P('short',g,3.6);const q=o.material;k.screens.push(s=>{const v=s.short;q.color.copy(lin(v?'#ff2f2a':'#5a1518')).multiplyScalar(v?.6:.5);q.emissive.copy(lin(v?'#ff2f2a':'#000000'));q.emissiveIntensity=v?.65:0})}
 /* far side: a black plug in a hole that is not used */
 {const o=uv(k.box(m(wf),m(hf),m(1.4),paint()));o.position.set(0,m(cy),-m(.7));R.add(o);const p=lathe([[5.7,0],[5.6,.6],[4.6,1.5],[2.6,2.1],[0,2.3]],blk({color:lin('#1b1d1f').multiplyScalar(.7)}),40);k.put(R,p,m(-27),m(3),0)}
 for(const x of [-38.8,38.8])for(const z of [-12.1,-107.8]){const s=new T.CylinderGeometry(m(6.3)*Math.SQRT2,m(3.6)*Math.SQRT2,m(3.5),4,1);s.rotateY(PI/4);const g=s.toNonIndexed();g.computeVertexNormals();k.put(k.scene,k.mesh(g,blk()),m(x),-m(hf/2-cy+1.75),m(z))}
 }else{
 /* ---- TWC-704: connector side from the drawing, the rest plain ---- */
 const px=x=>(x-947)*.236,YC=0,X0=[115,576,1037,1500],hs=[];
 const G=new T.Group;k.scene.add(G);
 {const sh=poly(W,H);for(const x of X0)for(const d of [0,124,247])hole(sh,px(x+d),YC,11.6);for(const x of X0)hole(sh,px(x+344.5),-7.7,2.1);G.add(uv(k.ext(sh,m(1.4),paint(),0)));G.children[0].position.z=-m(1.4);
  const D=178;for(const [w,h,d,x,y,z] of [[W,1.4,D-2,0,H/2-.7,-D/2],[W,1.4,D-2,0,-H/2+.7,-D/2],[1.4,H,D-2,-W/2+.7,0,-D/2],[1.4,H,D-2,W/2-.7,0,-D/2]]){const b=uv(k.box(m(w),m(h),m(d),paint()));k.put(G,b,m(x),m(y),m(z))}
  const f=uv(k.box(m(483),m(44),m(3),paint()));k.put(G,f,0,0,m(-D+1.5));P('case',G,30,{el:.35})}
 X0.forEach((x,i)=>{female(F,'chb',px(x),YC,flange);female(F,'cha',px(x+124),YC,flange);male(F,px(x+247),YC,flange);for(const d of [0,124,247])for(const s of [-1,1])rivet(F,px(x+d)+s*9.6,YC-s*12,0,3);
  const g=new T.Group;k.put(F,g,m(px(x+344.5)),m(-7.7),0);const o=lathe([[2,-2],[2,.6],[1.6,1.4],[0,1.8]],mat('#2f8a5c',{roughness:.3,envMapIntensity:.35}),28);g.add(o);P('pwr',g,3.6);const q=o.material;k.screens.push(s=>{const v=s['p'+i]??1;q.color.copy(lin(v?'#12c768':'#2f5a45')).multiplyScalar(v?.55:.42);q.emissive.copy(lin(v?'#12c768':'#000000'));q.emissiveIntensity=v?.6:0})})
 }
}