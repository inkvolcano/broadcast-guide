/* Encore RM-702 remote station, 3D model. 1 unit = 20 mm. 483 x 44.5 x 178 mm (user guide, page 38).
   Positions are read straight off Clear-Com's line drawing: 2958.5 px = 483 mm on this scale. Shapes, colours, the text places and the cover screws come from its photos. */
function buildRM702(k,id){const im=id=='rm802';
 const T=k.T,U=.05,S=.16326,m=v=>v*U,D=178,FT=3.2;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.75,metalness:.05,...o});
 const nick=()=>mat('#d3cec3',{metalness:.85,roughness:.3,side:T.DoubleSide}),zinc=()=>mat('#8d9496',{metalness:.72,roughness:.5,envMapIntensity:.7,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide});
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const F=k.group(null,0,0,0),R=k.group(null,0,0,-m(D));R.rotation.y=Math.PI;
 /* drawing pixels to mm on each side */
 const fp=(x,y)=>[(x-1495.5)*S,(147-y)*S],rp=(x,y)=>[(x-1495.5)*S,(170.5-y)*S],at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))};
 const txt=(p,q,s,x,y,h,c,o={})=>at(p,q,x,y,k.text(s,{h:m(h*(p==F?1.27:1.18)),w:700,color:c,...o}),o.z??.06),W='#f1f4f4',INK='#22262a';
 const line=(p,q,x1,y1,x2,y2,c,t=.5)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2);const o=k.box(m(Math.abs(a-d)+t),m(Math.abs(b-e)+t),m(.04),new T.MeshBasicMaterial({color:lin(c)}));o.castShadow=false;return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.03))};
 const slot=(sh,x,y,w,h,q)=>{const [a,b]=q(x,y),r=Math.min(w,h)/2,p=new T.Path,X=m(a),Y=m(b),l=m((w-h)/2),v=m((h-w)/2),rr=m(r);if(w>=h){p.absarc(X+l,Y,rr,-Math.PI/2,Math.PI/2);p.absarc(X-l,Y,rr,Math.PI/2,Math.PI*1.5)}else{p.absarc(X,Y+v,rr,0,Math.PI);p.absarc(X,Y-v,rr,Math.PI,Math.PI*2)}p.closePath();sh.holes.push(p)},hole=(sh,x,y,r,q)=>{const [a,b]=q(x,y),p=new T.Path;p.absarc(m(a),m(b),m(r),0,Math.PI*2);sh.holes.push(p)};

 /* ---- front panel, with real openings ---- */
 const V=[...[2373,2449,2526,2603,2680].flatMap(x=>[[x,92],[x,201]]),...[2334,2411,2488,2565,2642,2719].map(x=>[x,146])],CA={t:1310,k:1140,l:1061,s:1210,v:1035},CB={t:1508.5,k:1678,l:1753,s:1604,v:1783};
 {const w=241.5,h=22.25,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));for(const x of [68,2920])for(const y of [52,243])slot(sh,x,y,8.9,6.3,fp);
  V.forEach(([x,y])=>slot(sh,x,y,2.9,16.3,fp));for(const x of [766,2173])slot(sh,x,101,5.4,10.1,fp);hole(sh,530,155,10.4,fp);for(const c of [CA,CB])for(const x of [c.l,c.s])hole(sh,x,179,2.95,fp);
  const o=k.ext(sh,m(FT),mat('#2a374c',{roughness:.7,envMapIntensity:.2}),m(.25));o.position.z=-m(FT);F.add(o)}
 /* what is behind the openings */
 at(F,fp,2526,146,k.box(m(68),m(37),m(.6),mat('#17191b',{roughness:1})),-FT-1.2);for(const x of [766,2173])at(F,fp,x,101,k.box(m(9),m(14),m(.4),dark()),-FT-2.6);

 /* ---- front texts, placed as in the photos ---- */
 {const t=(s,x,y,h=2.35)=>txt(F,fp,s,x,y,h,W);t('Panel Mic',329,59);t('Headset',530,59);t('Panel Mic',705,56);t('Headset',714,151);t('Announce',856,137);t('Channel A',1161,38);t('Channel B',1650,38);t('Talk',1408,111);t('Call',1408,220);t('Program',1977,39);t('Level',1977,169);t('Speaker',2174,147);
  for(const c of [CA,CB]){t('Volume',c.v,111);t('Program',c.l+3,213);t('Level',c.l+3,233);t('Sidetone',c.s,213);t('Null',c.s,233)}
  for(const [s,y] of [['On',86],['Off',119]])at(F,fp,2195,y,k.text(s,{h:m(2.35*1.2),w:700,color:W,align:'left'}),.06);if(im)[['2-Channel',192.3,18.6],['Remote Station',218.7,27.5],['RM-802-IM',245.6,20.5]].forEach(([s,y,w])=>{const o=k.text(s,{h:m(3.6),w:'italic 600',color:W,align:'right'}),q=w*U/o.geometry.parameters.width;o.scale.x=Math.min(1,q);at(F,fp,2876.7,y,o,.06)});else at(F,fp,2819,238,k.text('RM-702',{h:m(3.3),w:700,color:W,align:'right'}),.06);
  for(const [a,b,c,d] of [[962,1385,1085,1262],[1435,1858,1556,1735]]){line(F,fp,a,40,c,40,W);line(F,fp,d,40,b,40,W);line(F,fp,a,40,a,60,W);line(F,fp,b,40,b,60,W)}}
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});

 /* microphone bushing with thread */
 {const g=new T.Group;at(F,fp,329,155,g);const th=[];for(let z=6.4;z>-9;z-=.7)th.push([5.9,z],[6.35,z-.35]);g.add(lathe([[12,0],[12,2.2],[11.2,3.4],[8.6,6.6],[6.6,7],...th],nick(),56));const c=k.cyl(m(6.2),m(.3),dark());c.position.z=-m(8.6);g.add(c);const j=lathe([[4.4,-8],[3.4,-7.6],[3.2,-8.2]],blk());g.add(j);P('panelmic',g)}
 /* headset: 4-pin male */
 {const g=new T.Group;at(F,fp,530,155,g);g.add(lathe([[12,0],[12,.9],[11.4,1.6],[10.2,1.6],[9.7,1.1],[9.6,.2]],nick(),56));g.add(lathe([[9.7,.9],[9.3,.7],[9.1,-11]],blk(),48));const c=k.cyl(m(9.4),m(.4),blk());c.position.z=-m(11);g.add(c);
  for(const [x,y] of [[-3.9,.1],[4,.1],[-2.3,-4.1],[2.4,-4.1]]){const q=lathe([[1.05,-10.6],[1.05,-3],[.6,-2],[0,-1.9]],nick(),18);q.position.x=m(x);q.position.y=m(y);g.add(q)}const kw=k.box(m(1.9),m(2.4),m(9),blk());kw.position.set(0,m(8.4),-m(5.6));g.add(kw);const nt=k.box(m(6.4),m(2.3),m(1.7),blk());nt.position.set(0,m(10.7),m(.9));g.add(nt);P('headset',g)}
 /* slide switches: a round metal knob that moves up and down */
 const slide=(id,x,y,r,step,pos)=>{const g=new T.Group;at(F,fp,x,y,g);const n=new T.Group;n.add(lathe([[r,-2],[r,4.4],[r-.25,4.7],[0,4.7]],nick(),28));for(let i=-2;i<3;i++)if(r>2)k.put(n,k.box(m(Math.sqrt(r*r-(i*.8)**2)*1.7),m(.35),m(.1),'#4a5054'),0,m(i*.8),m(4.72));g.add(n);const f=s=>{n.position.y=m(pos(s)*step)};f({});k.screens.push(f);P(id,g,4.5)};
 slide('micsel',766,101,2.45,2.2,s=>s.mic=='panel'?1:-1);slide('spksw',2173,101,2.45,2.2,s=>s.spk?1:-1);
 /* round buttons */
 const btn=(id,x,y,r,col)=>{const g=new T.Group;at(F,fp,x,y,g);const b=lathe([[r,0],[r,2],[r*.93,2.7],[r*.6,3.05],[0,3.15]],mat('#c3c9cc',{roughness:.4}),36);g.add(b);g.add(lathe([[r+.35,0],[r+.3,.25],[r,.25]],blk()));P(id,g,4.5,{press:1});const q=b.material;k.screens.push(s=>{const c=col?.(s);q.color.copy(lin(c||'#c3c9cc')).multiplyScalar(c?.7:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.75:0})};
 btn('announce',854,92,4,s=>s.ann&&'#ffa526');
 for(const [c,x] of [['A',CA.t],['B',CB.t]]){btn('call'+c,x,220,5.2,s=>s.call?.[c]&&'#ff3426');
  /* talk: clear square cap over a white insert */
  const g=new T.Group;at(F,fp,x,111,g);g.add(k.rbox(m(16.6),m(16.6),m(1.2),m(1),blk(),m(.2)));const cap=k.rbox(m(14.6),m(14.6),m(7),m(1.1),mat('#cfd8e6',{roughness:.25,envMapIntensity:.4}),m(.9));k.put(g,cap,0,0,m(.6));const pad=k.rbox(m(11.2),m(11.2),m(.5),m(.8),mat('#eef1f6',{roughness:.5}),m(.15));k.put(g,pad,0,0,m(7.35));P('talk'+c,g,5,{press:1});
  const a=cap.material,b=pad.material;k.screens.push(s=>{const l=s.pwr==null?null:s.pwr?(s.talk?.[c]?'#ffd21c':'#3a78ff'):null;a.color.copy(lin(l||'#cfd8e6')).multiplyScalar(l?.4:.42);b.color.copy(lin(l||'#eef1f6')).multiplyScalar(l?.8:.55);b.emissive.copy(lin(l||'#000000'));b.emissiveIntensity=l?.8:0;a.emissive.copy(lin(l||'#000000'));a.emissiveIntensity=l?.25:0})}
 /* screwdriver controls */
 const trim=(p,q,id,x,y,r,z,c='#15181b',s='#050607')=>{const g=new T.Group;at(p,q,x,y,g);const c1=k.cyl(m(r*.96),m(.5),blk({color:lin(c).multiplyScalar(.6)}));c1.position.z=-m(z);g.add(c1);const w=k.box(m(r*1.7),m(r*.38),m(.1),s=='#050607'?dark():s);w.position.z=-m(z-.52);w.rotation.z=1.75;g.add(w);P(id,g,3.6)};
 for(const [c,q] of [['A',CA],['B',CB]]){trim(F,fp,'plev'+c,q.l,179,2.85,1.6);trim(F,fp,'side'+c,q.s,179,2.85,1.6)}
 /* knobs: black, notched skirt, white cap with a line */
 for(const [id,x] of [['volA',CA.k],['volB',CB.k],['pgmvol',1971]]){const o=new T.Group;at(F,fp,x,105,o);const n=120,v=[],ix=[],pr=[[8.55,.6],[8.55,5],[8.2,8],[7.6,11.6],[7,12.2],[6.1,12.3]];
  pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+Math.PI/2,f=((i+n/12)%(n/6))/(n/6),d=j<4&&Math.abs(f-.5)<.1?.9:0;v.push(Math.cos(a)*m(r-d),Math.sin(a)*m(r-d),m(z))}});for(let j=0;j<pr.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();o.add(k.mesh(g,blk({color:lin('#1b1d1f').multiplyScalar(.6)})));o.add(lathe([[6.2,12.2],[6,12.7],[0,12.8]],mat('#e9e9e2',{roughness:.45}),48));const l=k.box(m(.55),m(5.6),m(.06),dark());l.position.set(m(.2),m(3.1),m(12.84));o.add(l);P(id,o,5,{turn:1})}

 /* ---- case ---- */
 const CW=418.4,CH=43.4;
 {const t=1.2,L=D-FT-1.4,mz=-FT-1.2-L/2,b=(w,h,d,x,y,z,mt)=>k.put(k.scene,k.box(m(w),m(h),m(d),mt||zinc()),m(x),m(y),m(z));
  b(CW,t,L,0,CH/2-t/2,mz,mat('#6d7476',{metalness:.7,roughness:.65,envMapIntensity:.5,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}));b(CW,t,L,0,-CH/2+t/2,mz);
  /* sides with the two round holes seen in the photos */
  for(const s of [-1,1]){const sh=k.shape([[-L/2,-CH/2],[L/2,-CH/2],[L/2,CH/2-1],[-L/2,CH/2-1]].map(p=>p.map(m)));for(const d of [58.5,145.5]){const p=new T.Path;p.absarc(m(s*(mz+d)),m(.2),m(3),0,Math.PI*2);sh.holes.push(p)}const o=k.ext(sh,m(t),zinc(),0);o.rotation.y=s*Math.PI/2;o.position.set(m(s*(CW/2-t)),0,m(mz));k.scene.add(o);const bk=k.box(m(.5),m(12),m(L-20),dark());bk.position.set(m(s*(CW/2-9)),0,m(mz));k.scene.add(bk);
   for(const y of [16.1,-16]){const n=k.cyl(m(4.6),m(3.6),nick(),{seg:20});n.position.set(m(s*215.9),m(y),-m(FT+4.4));k.scene.add(n);const q=k.cyl(m(1.9),m(3.4),nick());q.position.set(m(s*215.9),m(y),-m(FT+7.6));k.scene.add(q)}
   const fl=k.box(m(16),m(43),m(1),zinc());fl.position.set(m(s*(CW/2+8)),0,-m(FT+.8));k.scene.add(fl)}
  /* the eight cover screws, places worked out from the photo from above */
  for(const [x,d] of [[127,8],[204,28],[204,152],[165,170]])for(const s of [-1,1]){const g=new T.Group;g.rotation.x=-Math.PI/2;g.position.set(m(s*x),m(CH/2),-m(d));g.add(lathe([[2.8,.02],[2.6,.25],[0,.3]],nick(),20));for(const a of [0,Math.PI/2]){const c=k.box(m(2.6),m(.5),m(.06),dark());c.position.z=m(.32);c.rotation.z=a;g.add(c)}k.scene.add(g)}}
 /* ---- rear plate with openings ---- */
 const XL=[['lineA',801,172,0],['lineA',1049,172,1],['lineB',1404,172,0],['lineB',1652,172,1]],DX=2608,DY=212.5;
 {const w=CW/2-1.2,h=CH/2-1.2,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));XL.forEach(([,x,y])=>hole(sh,x,y,10.6,rp));
  const [a,b]=rp(DX,DY),p=new T.Path;[[-16.35,-3.15],[16.35,-3.15],[16.35,3.15],[-16.35,3.15]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p);
  const o=k.ext(sh,m(1.2),zinc(),0);o.position.z=-m(1.2);R.add(o);for(const y of [1,-1])k.put(R,k.box(m(CW),m(1.2),m(3),zinc()),0,m(y*(CH/2-.6)),-m(1.5))}
 {const t=(s,x,y,h=2.1,o={})=>txt(R,rp,s,x,y,h,INK,o);
  t('RM-702',294,277);t('Intercom Channel A',925,276);t('Intercom Channel B',1528,276);t('Accessory',2242,156);t('Hot Mic/',2451,83);t('C-C IFB',2451,106);t('System',2451,129);
  ['Prog Feed A','Prog Feed B','Mom Talk A','Mom Talk B','Call On Talk A','Call On Talk B','Intrpt Annc','Intrpt Ext IFB','Long Line A','Long Line B','Prog Int A','Prog Int B'].forEach((s,i)=>{const x=2522.5+i*15.6,y=113+i*4.6,q=k.text(s,{h:m(1.75),w:700,color:INK,align:'left'});q.rotation.z=.76;at(R,rp,x+1,y-2,q,.06);line(R,rp,x,y+4,x,184,INK,.3)});
  for(const [s,y] of [['Off',191],['On',233]])at(R,rp,2716,y,k.text(s,{h:m(2.1),w:700,color:INK,align:'left'}),.06)}
 const RP=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 /* line connectors: black XLR sockets and their two screws */
 XL.forEach(([id,x,y,fe])=>{const g=new T.Group;at(R,rp,x,y,g);g.add(lathe([[12.2,0],[12.2,1],[11.8,1.5],[10.2,1.5],[9.8,1],[9.2,-1],[9.1,-11]],blk(),48));const c=k.cyl(m(9.2),m(.4),blk());c.position.z=-m(11);g.add(c);
  if(fe){const f=k.cyl(m(7.7),m(10.6),blk({color:lin('#1d2023').multiplyScalar(.6)}));f.position.z=-m(10.8);g.add(f);for(const [a,b] of [[-4,-.4],[4,-.4],[0,-4.3]]){const r=lathe([[1.75,-.15],[1.6,.05],[1.15,.05],[1.1,-3]],nick(),20);r.position.set(m(a),m(b),0);g.add(r);const h=k.cyl(m(1.15),m(.05),dark());h.position.set(m(a),m(b),-m(.17));g.add(h)}const lt=k.box(m(4.6),m(2.8),m(1),blk());lt.position.set(0,m(8.2),-m(.3));g.add(lt);const kk=k.cyl(m(1.3),m(.06),dark());kk.position.set(0,m(1.7),-m(.18));g.add(kk)}
  else{for(const [a,b] of [[-3.9,0],[3.9,0],[0,-3.8]]){const q=lathe([[1.15,-10.6],[1.15,-2.6],[.65,-1.6],[0,-1.5]],nick(),18);q.position.set(m(a),m(b),0);g.add(q)}const kw=k.box(m(1.9),m(2.6),m(9.4),blk());kw.position.set(0,m(7.6),-m(5.4));g.add(kw)}
  for(const s of [-1,1]){const q=new T.Group;q.position.set(m(s*9.6),-m(s*12.1),0);q.add(lathe([[2.75,0],[2.75,.5],[1.9,.6],[0,.6]],mat('#e6e8e6',{roughness:.5}),28));const h=lathe([[1.7,.6],[1.5,1.5],[.8,1.6],[0,1.2]],nick(),20);q.add(h);g.add(q)}
  RP(id,g,5)});
 /* accessory: 15-pin D connector, female, with its two jack screws */
 {const g=new T.Group;at(R,rp,2242,210,g);const dsh=(w,h,sl,r)=>{const p=[[-w+sl,-h],[w-sl,-h],[w,h],[-w,h]],s=new T.Shape;p.forEach((q,i)=>{const a=p[(i+3)%4],b=p[(i+1)%4],u=(f,t)=>{const l=Math.hypot(t[0]-f[0],t[1]-f[1]);return [f[0]+(t[0]-f[0])*r/l,f[1]+(t[1]-f[1])*r/l].map(m)},c=u(q,a),d=u(q,b);i?s.lineTo(...c):s.moveTo(...c);s.quadraticCurveTo(m(q[0]),m(q[1]),...d)});s.closePath();return s};
  const sh=dsh(13.9,5.9,1.9,2.6);sh.holes.push(new T.Path(dsh(11.9,4,1.4,1.7).getPoints(8).reverse()));g.add(k.ext(sh,m(5.4),nick(),m(.35)));const c=k.ext(dsh(11.6,3.7,1.35,1.5),m(4.4),blk({color:lin('#26292c').multiplyScalar(.6)}),m(.1));g.add(c);
  for(let r=0;r<2;r++)for(let i=0;i<8-r;i++){const d=k.cyl(m(.62),m(.06),dark());d.position.set(m((i-(7-r)/2)*2.77),m(r?-1.42:1.42),m(4.56));g.add(d)}
  for(const s of [-1,1]){const n=k.cyl(m(2.7),m(4.6),nick(),{seg:6});n.position.set(m(s*16.65),0,0);g.add(n);g.add(at(g,()=>[s*16.65,0],0,0,k.cyl(m(1.45),m(.06),dark()),4.65))}RP('accessory',g,5)}
 /* jack with hexagonal nut */
 {const g=new T.Group;at(R,rp,2451,190,g);g.add(k.cyl(m(8.1),m(2.6),nick(),{seg:6}));g.add(lathe([[6.6,2.6],[6.6,3],[5.9,4.4],[4.9,4.4],[4.6,3.8]],nick()));g.add(lathe([[4.9,4.1],[3.6,4.1],[3.3,2.8]],blk()));const c=k.cyl(m(3.5),m(.05),dark());c.position.z=m(2.75);g.add(c);RP('hotmic',g,4.5)}
 /* option switches: off is up */
 {const g=new T.Group;at(R,rp,DX,DY,g);const b=k.box(m(32.3),m(6.1),m(3),mat('#d5202a',{roughness:.5}));b.position.z=-m(2.4);g.add(b);for(let i=0;i<12;i++){const x=(i-5.5)*2.54,h=k.box(m(1.6),m(4.8),m(.06),mat('#7d0f16'));h.position.set(m(x),0,-m(.88));g.add(h);const n=k.box(m(1.5),m(2.3),m(1),mat('#f1f1ec',{roughness:.5}));n.position.set(m(x),m(1.2),-m(.5));g.add(n);const f=s=>{n.position.y=m(s.dip?.[i]?-1.2:1.2)};k.screens.push(f)}RP('options',g,4)}
}
