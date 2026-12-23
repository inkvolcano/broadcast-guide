/* Clear-Com Encore EF-701M 4-wire interface, 3D model. 1 unit = 20 mm. Body 122 wide, 41 high, 151 deep with connectors.
   The manual (PDF page 53) gives width 151 and depth 122; two photos at an angle and the known size of the 15-pin connector show it is the other way round.
   Positions are pixels of Clear-Com's square-on photos: front 0.1323 mm per pixel, rear 0.1272. z = 0 is the front edge of the roof; the panel lies 12 mm behind it. */
function buildEF701(k){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,W=122,H=41,ZP=-12,ZR=-148;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.42),envMapIntensity:o.metalness>.5?.8:.14,roughness:.75,metalness:.05,shadowSide:T.BackSide,...o});
 const nick=()=>mat('#a29b8c',{metalness:.85,roughness:.34,side:T.DoubleSide}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide});
 /* hammered paint: small darker and lighter spots */
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){x.fillStyle=R()<.55?'rgba(135,145,158,.34)':'rgba(255,255,255,.4)';x.beginPath();x.ellipse(R()*256,R()*256,1.2+R()*3,1+R()*2,R()*3,0,7);x.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})();
 const PC='#364c62',paint=()=>mat(PC,{roughness:.95,envMapIntensity:.05,map:tex,side:T.DoubleSide});
 /* even spots on every face: texture from position */
 const uv=o=>{o.traverse(q=>{if(!q.isMesh)return;const g=q.geometry,p=g.attributes.position,n=g.attributes.normal,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i)),s=1.15;const u=ax>ay&&ax>az?p.getZ(i):p.getX(i),v=ay>=ax&&ay>=az?p.getZ(i):p.getY(i);a[i*2]=u*s;a[i*2+1]=v*s}g.setAttribute('uv',new T.Float32BufferAttribute(a,2))});return o};
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(PI/2);return k.mesh(g,mt)};
 const F=k.group(null,0,0,m(ZP)),R=k.group(null,0,0,m(ZR));R.rotation.y=PI;
 const fp=(x,y)=>[(x-491.5)*.1323,(321-y)*.1323-H/2],rp=(x,y)=>[(x-1486)*.1272,(328-y)*.1272-H/2],WH='#f1f4f4';
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=4,x={})=>k.part(i,o,{zoom:z,...x});
 const txt=(p,q,s,x,y,h,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:WH,...o}),.07);
 /* text as wide as in the photo: a and b are the left and right pixel */
 const fit=(p,q,s,a,b,y,h,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,o),w=new T.Box3().setFromObject(e.children.length?e:e).getSize(new T.Vector3).x,to=m(Math.abs(q(b,0)[0]-q(a,0)[0]));if(w>0)e.scale.x*=to/w;return e};
 const seg=(p,q,x1,y1,x2,y2,t=.35)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2),o=k.box(m(Math.hypot(a-d,b-e)+t*.6),m(t),m(.04),new T.MeshBasicMaterial({color:lin(WH)}));o.castShadow=false;o.rotation.z=Math.atan2(e-b,d-a);return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.04))};
 const poly=(w,h)=>k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};
 /* ---- cover: roof, two sides with a slanted front edge, back ---- */
 {const c=new T.Group,t=1.6,r=2.4,w=W/2,h=H/2,out=[],inn=[];
  for(let i=0;i<=8;i++){const a=i/8*PI/2;out.push([w-r+r*Math.sin(a),h-r+r*Math.cos(a)]);inn.push([w-r+(r-t)*Math.sin(a),h-r+(r-t)*Math.cos(a)])}
  /* one bent sheet, drawn as a section and swept from the slanted front to the back */
  const L=[...out.map(([x,y])=>[-x,y]).reverse(),...out],I=[...inn.map(([x,y])=>[-x,y]).reverse(),...inn];const lo=[[-w,-h],...L,[w,-h]],li=[[-w+t,-h],...I,[w-t,-h]];
  const zf=y=>-(h-y)/H*12,v=[],ix=[],add=(a,b,c,d)=>{const n=v.length/3;for(const q of [a,b,c,d])v.push(m(q[0]),m(q[1]),m(q[2]));ix.push(n,n+1,n+2,n,n+2,n+3)};
  for(let i=0;i<lo.length-1;i++){const a=lo[i],b=lo[i+1],d=li[i],e=li[i+1];add([...a,zf(a[1])],[...b,zf(b[1])],[...b,ZR],[...a,ZR]);add([...e,zf(e[1])],[...d,zf(d[1])],[...d,ZR],[...e,ZR]);add([...d,zf(d[1])],[...e,zf(e[1])],[...b,zf(b[1])],[...a,zf(a[1])])}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=uv(k.mesh(g,paint()));o.castShadow=false;c.add(o);k.scene.add(c);
  /* unseen inner block: the shadow of the case on the table */
  const b=k.box(m(W-6),m(H-6),m(120),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));k.put(k.scene,b,0,0,m(-84));P('case',c,14,{el:.5})}
 /* ---- front panel ---- */
 const TX=[243,340,490,586,682],TY=215,wf=W-3.6;
 {const sh=poly(wf,H-1.8);TX.forEach(x=>{const [a,b]=fp(x,TY);hole(sh,a,b+.9,3)});for(const y of [211,250]){const [a,b]=fp(416,y);hole(sh,a,b+.9,1.65)}{const [a,b]=fp(787,243);hole(sh,a,b+.9,3.9)}const o=uv(k.ext(sh,m(1.4),paint(),0));o.position.set(0,-m(.9),-m(1.4));F.add(o);
  const f=uv(k.box(m(wf),m(1.4),m(-ZR+ZP-1),paint()));k.put(k.scene,f,0,-m(H/2-.8),m((ZR+ZP)/2))}
 /* screwdriver shafts: grooved black wheel with an arrow */

 const trim=(id,x,len,key)=>{const g=new T.Group;at(F,fp,x,TY,g);const n=60,sh=k.shape(Array.from({length:n},(_,i)=>{const a=i/n*PI*2,r=i%4<2?2.65:2.4;return [m(r*Math.cos(a)),m(r*Math.sin(a))]}));const w=k.ext(sh,m(len+4),blk({color:lin('#24282b').multiplyScalar(.6)}),m(.15));w.position.z=-m(4);g.add(w);const b=k.cyl(m(3.4),m(.2),dark());b.position.z=-m(4.4);g.add(b);
  const a=k.plate([[-.5,-1.7],[.5,-1.7],[.5,.1],[1.3,.1],[0,1.8],[-1.3,.1],[-.5,.1]].map(p=>p.map(m)),m(.08),dark(),0);a.position.z=m(len+.1);g.add(a);const u=s=>{a.rotation.z=w.rotation.z=(s['k'+key]??0)*PI/180*-1};u({});k.screens.push(u);P(id,g,3.6,{turn:1})};
 trim('send',TX[0],9,'send');trim('recv',TX[1],9,'recv');trim('nullr',TX[2],1.2,'R');trim('nulll',TX[3],1.2,'L');trim('nullc',TX[4],1.2,'C');
 /* lights */
 const led=(id,y,on,off,fn)=>{const g=new T.Group;at(F,fp,416,y,g);const o=lathe([[1.5,-3],[1.5,.4],[1.2,1.2],[.6,1.6],[0,1.7]],mat(off,{roughness:.3,envMapIntensity:.35}),24);g.add(o);P(id,g,3.6);const q=o.material;k.screens.push(s=>{const v=fn(s);q.color.copy(lin(v?on:off)).multiplyScalar(v?.55:.42);q.emissive.copy(lin(v?on:'#000000'));q.emissiveIntensity=v?.55:0})};
 led('onled',211,'#12c768','#2f8a5c',s=>s.pwr!==0);led('dataled',250,'#ffb21c','#b79a1e',s=>s.data);
 {const g=new T.Group;at(F,fp,787,243,g);g.add(lathe([[3.3,-3],[3.3,1.1],[3,1.5],[2,1.5],[1.85,1.2],[1.85,-3]],nick(),36));const c=k.cyl(m(1.9),m(.08),dark());c.position.z=m(.2);g.add(c);const d=k.cyl(m(4.2),m(.1),dark());d.position.z=-m(1.9);g.add(d);P('test',g,3.8)}
 {const t=(s,x,y,h=2.05,o)=>txt(F,fp,s,x,y,h,o),l=(...a)=>seg(F,fp,...a);const ft=(...a)=>fit(F,fp,...a);ft('4-Wire Interface',51,228,58,2.5,{w:'italic 700'});ft('EF-701M',828,926,292,2.6,{w:'italic 700'});ft('Local PL',249,336,160,2.05);t('Send',245,286);t('Recv',340,286);t('Data',416,286);t('On',416,175);t('Null',588,267);t('R',492,158);t('L',588,158);t('C',683,158);ft('Test',768,809,295,2.05);
  l(197,160,243,160);l(341,160,388,160);l(197,160,197,188);l(388,160,388,188);l(712,213,735,213);l(735,213,735,243);l(735,243,756,243);
  for(const x of TX)for(let a=-135;a<=135;a+=45){const r=a*PI/180,s=Math.sin(r),c=Math.cos(r);if(x==682&&a==90)continue;l(x+29*s,TY-29*c,x+37*s,TY-37*c)}}
 /* ---- rear ---- */
 {const a=W/2-1.7,b=H/2-.2,sh=k.shape([[-a,-b],[a,-b],[a,b-1],[a-.8,b-.2],[-a+.8,b-.2],[-a,b-1]].map(p=>p.map(m)));for(const s of [-1,1]){const l=k.box(m(.35),m(H-2),m(.3),dark());k.put(R,l,m(s*(W/2-1.55)),0,-m(.35))}for(const [x,y,w,h] of [[1167,215,16.4,14.8],[1302,226,7.6,9.6]])rect(sh,...rp(x,y),w,h);hole(sh,...rp(1449,172),11.2);rect(sh,...rp(1730,221),24,9.6);const o=uv(k.ext(sh,m(1.4),paint(),0));o.position.z=-m(1.5);R.add(o)}
 /* RJ-45, latch slot at the bottom */
 {const g=new T.Group;at(R,rp,1167,215,g);const fr=poly(16.4,14.8),p=new T.Path;[[-6.4,5.6],[6.4,5.6],[6.4,-3.2],[3.4,-3.2],[3.4,-4.6],[1.8,-4.6],[1.8,-5.8],[-1.8,-5.8],[-1.8,-4.6],[-3.4,-4.6],[-3.4,-3.2],[-6.4,-3.2]].forEach(([x,y],i)=>i?p.lineTo(m(x),m(y)):p.moveTo(m(x),m(y)));p.closePath();fr.holes.push(p);g.add(k.ext(fr,m(.8),nick(),m(.15)));const i=k.box(m(15.6),m(14),m(.4),dark());i.position.z=-m(9);g.add(i);const sd=k.box(m(13.4),m(12),m(9),new T.MeshBasicMaterial({color:lin('#0c0e10'),side:T.BackSide}));sd.position.z=-m(4.5);g.add(sd);for(let j=0;j<8;j++){const c=k.box(m(.45),m(.35),m(5),mat('#d8b15a',{metalness:.8,roughness:.3}));c.position.set(m((j-3.5)*1.02),m(4.7),-m(4));c.rotation.x=.35;g.add(c)}P('matrix',g,5)}
 /* two mode switches */
 {const g=new T.Group;at(R,rp,1302,226,g);const b=k.box(m(7.4),m(9.4),m(3),mat('#cf2f2a',{roughness:.5}));b.position.z=-m(1.1);g.add(b);const t=(s,x,y,h)=>{const e=k.text(s,{h:m(h),w:600,color:WH});e.position.set(m(x),m(y),m(.46));g.add(e)};t('ON',-.6,3.2,2);for(let j=0;j<2;j++){const X=(j-.5)*2.54;t(''+(j+1),X,-3.5,1.9);const h=k.box(m(1.6),m(3.6),m(.08),mat('#6d1210'));h.position.set(m(X),0,m(.44));g.add(h);const n=k.box(m(1.5),m(1.7),m(1),mat('#f1f1ec',{roughness:.5}));g.add(n);const u=s=>n.position.set(m(X),m((s['m'+(j+1)]?1:-1)*.9),m(.8));u({});k.screens.push(u)}P('mode',g,3.6)}
 /* 3-pin XLR socket */
 {const g=new T.Group;at(R,rp,1449,172,g);g.add(lathe([[11.6,0],[11.6,.8],[11.1,1.5],[9.4,1.5],[9,1]],blk({color:lin('#1d2022').multiplyScalar(.5)}),56));const wl=lathe([[9.1,1],[8.9,-10.6],[0,-10.6]],new T.MeshBasicMaterial({color:lin('#141618'),side:T.DoubleSide}),56);wl.castShadow=false;g.add(wl);const e=k.cyl(m(7.9),m(10.6),blk({color:lin('#24282b').multiplyScalar(.6)}));e.position.z=-m(10);g.add(e);for(const [x,y] of [[1416,174],[1480,174],[1449,202]]){const a=(x-1449)*.1272,b=(172-y)*.1272,r=lathe([[1.85,.55],[1.7,.75],[1.35,.75],[1.3,-2]],mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide}),22);r.position.set(m(a),m(b),0);g.add(r);const h=k.cyl(m(1.35),m(.05),dark());h.position.set(m(a),m(b),m(.64));g.add(h)}const kk=k.cyl(m(1.6),m(.06),dark());kk.position.set(0,m(1.8),m(.62));g.add(kk);const la=k.box(m(5),m(2.2),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));la.position.set(0,m(10.2),m(.9));g.add(la);
  for(const [x,y] of [[1373,78],[1523,267]]){const q=new T.Group;q.position.set(m((x-1449)*.1272),m((172-y)*.1272),m(.05));q.add(lathe([[3.1,0],[3.1,.5],[2,.7],[0,.7]],mat('#e2e4e2',{roughness:.4}),28));q.add(lathe([[1.9,.6],[1.7,1.6],[.9,1.7],[.8,1],[0,1]],nick(),22));g.add(q)}P('intercom',g,6)}
 /* 15-pin D-sub, row of eight on top */
 {const g=new T.Group;at(R,rp,1730,221,g);const dee=(w,h,c)=>k.shape([[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),u=k.ext(dee(26,11.3,1.8),m(4.8),nick(),m(.3));u.position.z=m(.2);g.add(u);const f=k.plate([[-10.2,-4.1],[10.2,-4.1],[11.7,4.1],[-11.7,4.1]].map(p=>p.map(m)),m(.2),blk(),0);f.position.z=m(5.1);g.add(f);for(let i=0;i<15;i++){const x=m(i<8?(i-3.5)*2.77:(i-11)*2.77),y=m(i<8?1.42:-1.42),h=k.cyl(m(.62),m(.06),dark());h.position.set(x,y,m(5.32));g.add(h);const r=k.ring(m(.85),m(.62),m(.05),mat('#5c6165'));r.position.copy(h.position);g.add(r)}
  for(const x of [1603,1865]){const q=k.cyl(m(2.75),m(4.6),nick(),{seg:6});q.position.x=m((x-1730)*.1272);g.add(q);const h=k.cyl(m(1.25),m(.1),dark());h.position.set(m((x-1730)*.1272),0,m(4.6));g.add(h)}P('db15',g,5.5)}
 {const t=(s,x,y,h=2.1)=>txt(R,rp,s,x,y,h),l=(...a)=>seg(R,rp,...a);const right=(e,x)=>{const b=new T.Box3().setFromObject(e);e.position.x+=m((x-1486)*.1272)+(b.min.x)-0;return e};
  t('Matrix',1167,296);t('Intercom',1448,305);t('Call Via',1660,106);t('RS-422',1660,129);t('Data',1660,153);t('4 Wire',1803,129);t('Audio',1803,153);R.updateMatrixWorld(true);right(t('CC/TW',1199,82),1234);right(t('Matrix Direct',1168,106),1234);
  l(1240,83,1314,83);l(1314,83,1314,186);l(1240,107,1290,107);l(1290,107,1290,186)}
 /* rubber feet, narrower at the bottom */
 for(const x of [-47.5,47.5])for(const z of [-20,-138.5]){const s=k.shape([[-5.6,-2.9],[5.6,-2.9],[6.8,0],[-6.8,0]].map(p=>p.map(m))),o=k.ext(s,m(13.2),blk(),m(.15));k.put(k.scene,o,m(x),-m(H/2-.05),m(z-6.6))}
}
