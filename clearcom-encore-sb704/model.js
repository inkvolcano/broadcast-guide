/* Encore SB-704 switchboard main station, 3D model. 1 unit = 20 mm. 483 x 88 x 267 mm (manual, PDF page 38).
   Left part of the front, case and small parts: the same as the MS-704 (checked against Clear-Com's photo of the SB-704).
   Matrix and rear: measured from the square-on photos; one pixel is 0.2415 mm (front) and 0.211 mm (rear) at 2000 px width.
   Behind the access panel the model follows the line drawing in the manual (PDF page 8). */
function buildSB704(k){
 const T=k.T,U=.05,S=.3549,m=v=>v*U,D=267,FT=3.2;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.75,metalness:.05,...o});
 const nick=()=>mat('#d3cec3',{metalness:.85,roughness:.3,side:T.DoubleSide}),zinc=(c='#8d9496')=>mat(c,{metalness:.72,roughness:.5,envMapIntensity:.7,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),PC='#2a3a4b',paint=()=>mat(PC,{roughness:.7,envMapIntensity:.2});
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const F=k.group(null,0,0,0),R=k.group(null,0,0,-m(D));R.rotation.y=Math.PI;
 const fp=(x,y)=>[(x-750.5)*S,(456-y)*S],rp=(x,y)=>[(x-1000)*.211,(594-y)*.211],qp=(x,y)=>[(x-1000)*.2415,(187-y)*.2415],pp=(x,y)=>[(x-749)*.348,(609.5-y)*.348],at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))};
 const W='#f1f4f4',INK='#22262a',txt=(p,q,s,x,y,h,c,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.24),w:700,color:c,...o}),o.z??.06);
 const line=(p,q,x1,y1,x2,y2,c,t=.5)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2);const o=k.box(m(Math.abs(a-d)+t),m(Math.abs(b-e)+t),m(.04),new T.MeshBasicMaterial({color:lin(c)}));o.castShadow=false;return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.03))};
 const slot=(sh,a,b,w,h)=>{const r=Math.min(w,h)/2,p=new T.Path,X=m(a),Y=m(b),l=m((w-h)/2),v=m((h-w)/2),rr=m(r);if(w>=h){p.absarc(X+l,Y,rr,-Math.PI/2,Math.PI/2);p.absarc(X-l,Y,rr,Math.PI/2,Math.PI*1.5)}else{p.absarc(X,Y+v,rr,0,Math.PI);p.absarc(X,Y-v,rr,Math.PI,Math.PI*2)}p.closePath();sh.holes.push(p)},hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,Math.PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x}),CX=[601,680.5,760,839],CH=['A','B','C','D'],KY=527;

 /* ---- front plate, with real openings ---- */
 const MX=n=>82.6+12.75*n,MT=8.1,MS=4.04,OPN=[624.5,531,575,28];
 {const w=241.5,h=44,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));for(const x of [92,1408.5])for(const y of [349,564])slot(sh,...fp(x,y),9.6,6.3);
  for(let n=0;n<10;n++){slot(sh,MX(n),-1.97,3.05,27.5);hole(sh,MX(n),26.06,1.85)}for(const x of [367.5,908])slot(sh,...fp(x,469),5.4,10.2);
  hole(sh,...fp(302,474),10.4);hole(sh,...fp(276,542),3.1);hole(sh,...fp(302.6,528),4);for(const x of [251.4,931.5])hole(sh,...fp(x,540),2.6);rect(sh,...fp(OPN[0],OPN[1]),OPN[2]*S,OPN[3]*S);
  const o=k.ext(sh,m(FT),paint(),m(.25));o.position.z=-m(FT);F.add(o)}
 k.put(F,k.box(m(124),m(33),m(.4),dark()),m(MX(4.5)),-m(2),-m(FT+5));
 for(const x of [367.5,908])at(F,fp,x,469,k.box(m(9),m(14),m(.4),dark()),-FT-2.6);

 /* ---- front texts, as on the photo ---- */
 {const t=(s,x,y,h=2.35,o)=>txt(F,fp,s,x,y,h,W,o),r=(s,x,y,h=2.35)=>t(s,x,y,h,{align:'right'});
  t('Panel Mic',238,384.5);t('Headset',243,474);t('Mic On',367,360);t('Panel',389,462.5,2);t('Headset',394,477,2);t('Mic Select',367,492);t('Announce',471,381);t('All Talk',478,429.5);t('Link On',477,478.5);t('Remote\nMic Kill',440,453);
  CX.forEach((x,i)=>{t('Channel '+CH[i],x,346);if(i<3){t('Listen',x+40,381);t('Talk',x+41.5,430);t('Call',x+40,478)}});t('Volume',908,415);t('Speaker',908,447);t('On',890,462,2);t('Off',889,476.5,2);
  t('Short',196,485);CH.forEach((c,i)=>t('Ch. '+c,216,497.5+i*14.4,2));
  const right=(e,x)=>{const b=new T.Box3().setFromObject(e);e.position.x+=m(x)-(b.max.x-b.min.x)/2-e.position.x;return e},q=(s,x,y,h,o)=>txt(F,qp,s,x,y,h,W,o);right(q('SB-704',1889,317,3.1,{w:'italic 700'}),221.5);right(q('Clear-Com Encore',1841,342,2.8),221.5);
  /* the matrix: ten lights, ten numbers, six lines */
  for(let n=0;n<10;n++)txt(F,(x,y)=>[x,y],''+(n+1),MX(n),20.5,2.5,W);['Off','A','B','C','D','Party Line'].forEach((s,i)=>{const y=MT-i*MS;right(txt(F,(x,y)=>[x,y],s,60,y,2.5,W),76.6);
   for(let n=0;n<=10;n++){const a=n?MX(n-1)+1.75:77.2,b=n<10?MX(n)-1.75:203.4;const o=k.box(m(b-a),m(.32),m(.04),new T.MeshBasicMaterial({color:lin(W)}));o.castShadow=false;k.put(F,o,m((a+b)/2),m(y),m(.03))}})}
 /* ---- the ten assignment sliders and their lights ---- */
 for(let n=0;n<10;n++){const L=new T.Group;k.put(F,L,m(MX(n)),m(26.06),0);const o=lathe([[1.6,-3],[1.6,.1],[1.3,.5],[.7,.75],[0,.8]],mat('#7d7a2c',{roughness:.4,envMapIntensity:.2}),24);L.add(o);P('callled',L,8);const q=o.material;k.screens.push(s=>{const v=s.pwr!==0&&s.lit?.[n];q.color.copy(lin(v?'#ffb21c':'#7d7a2c')).multiplyScalar(v?.6:.42);q.emissive.copy(lin(v?'#ffb21c':'#000000'));q.emissiveIntensity=v?.7:0});
  /* cap: highest in the middle, ribbed, with a black line; the stem runs in the slot */
  const g=new T.Group;k.put(F,g,m(MX(n)),m(MT),0);const pr=[[-6.1,1.2],[6.1,1.2],[6.1,7.6]];for(let j=0;j<=20;j++){const y=6-j*.6,z=7.8+(6-Math.abs(y))*.33;if(Math.abs(y)>.4)pr.push([y+.12,z],[y+.1,z-.22],[y-.12,z-.22],[y-.14,z]);else pr.push([y,z])}pr.push([-6.1,7.6]);const c=k.ext(k.shape(pr.map(p=>p.map(m))),m(6.4),mat('#d3d8d8',{roughness:.5}),0),h=new T.Group;
  /* drawn as side profile (height, depth), then turned: its x becomes up */
  c.position.z=-m(3.2);h.add(c);h.matrixAutoUpdate=false;h.matrix.makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0));g.add(h);const l=k.box(m(6.5),m(.5),m(.5),dark());l.position.z=m(9.62);g.add(l);const st=k.box(m(1.6),m(3.4),m(7),blk());st.position.z=-m(2);g.add(st);
  const f=s=>{g.position.y=m(MT-(s.sw?.[n]??0)*MS)};k.screens.push(f);P('assign',g,8)}

 /* ---- microphone bushing and headset socket ---- */
 {const g=new T.Group;at(F,fp,302,384,g);const th=[];for(let z=2.4;z>-9;z-=.7)th.push([6.4,z],[6.8,z-.35]);g.add(lathe([[12,0],[12,1.4],[9.4,3.6],[7.2,3.6],[7,3.2],...th],nick(),60));const c=k.cyl(m(6.6),m(.3),blk({roughness:1}));c.position.z=-m(4);g.add(c);P('panelmic',g)}
 {const g=new T.Group;at(F,fp,302,474,g);g.add(lathe([[12,0],[12,.9],[11.4,1.6],[10.2,1.6],[9.7,1.1],[9.6,.2]],nick(),56));g.add(lathe([[9.7,.9],[9.3,.7],[9.1,-11]],blk(),48));const c=k.cyl(m(9.4),m(.4),blk());c.position.z=-m(11);g.add(c);const n=k.box(m(6.4),m(1.6),m(2),blk());n.position.set(0,m(10.7),m(.9));g.add(n);
  for(const [x,y] of [[-3.8,-.4],[4.2,.3],[-1.7,-4],[2.3,-3.4]]){const q=lathe([[1.05,-10.6],[1.05,-3],[.6,-2],[0,-1.9]],nick(),18);q.position.x=m(x);q.position.y=m(y);g.add(q)}const kw=k.box(m(2.4),m(2.2),m(9),blk());kw.position.set(m(2.6),m(7.4),-m(5.6));kw.rotation.z=-.3;g.add(kw);P('headset',g)}
 /* ---- slide switches ---- */
 const slide=(p,q,id,x,y,r,step,pos,wd)=>{const g=new T.Group;at(p,q,x,y,g);const n=new T.Group;n.add(lathe([[r,-2],[r,4.4],[r-.25,4.7],[0,4.7]],nick(),28));for(let i=-2;i<3;i++)k.put(n,k.box(m(Math.sqrt(r*r-(i*.8)**2)*1.7),m(.35),m(.1),'#4a5054'),0,m(i*.8),m(4.72));g.add(n);if(wd){const w=k.box(m(9),m(13),m(.4),dark());w.position.z=-m(3.6);g.add(w)}const f=s=>{n.position.y=m(pos(s)*step)};f({});k.screens.push(f);P(id,g,4.5)};
 slide(F,fp,'micsel',367.5,469,2.45,2.2,s=>s.sel=='panel'?1:-1);slide(F,fp,'spksw',908,469,2.45,2.2,s=>s.spk?1:-1);
 /* ---- buttons ---- */
 const btn=(id,x,y,r,col,o={press:1})=>{const g=new T.Group;at(F,fp,x,y,g);const b=lathe([[r,0],[r,2],[r*.93,2.7],[r*.6,3.05],[0,3.15]],mat('#c3c9cc',{roughness:.4}),36);g.add(b);g.add(lathe([[r+.35,0],[r+.3,.25],[r,.25]],blk()));P(id,g,4.5,o);const q=b.material;k.screens.push(s=>{const c=col?.(s);q.color.copy(lin(c||'#c3c9cc')).multiplyScalar(c?.7:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.75:0})},AM='#ffa526';
 btn('micon',367,381,3.7,s=>s.mic&&'#3f8dff');btn('announce',512,381,3.7,s=>s.ann&&AM);btn('alltalk',512,429,3.7,s=>s.all&&AM);btn('link',512,478,3.7,s=>s.link&&AM);btn('rmk',440,478,3.7,s=>s.rmk&&AM);
 CH.forEach((c,i)=>{const x=CX[i];btn('listen'+c,x,381,4.8,s=>s.listen?.[c]&&'#3fdc5a');btn('call'+c,x,478,4.8,s=>s.call?.[c]&&'#ff3426');
  const g=new T.Group;at(F,fp,x,429,g);g.add(k.rbox(m(16.8),m(16.8),m(1.2),m(1),blk(),m(.2)));const cap=k.rbox(m(15),m(15),m(7),m(1.1),mat('#cfd8e6',{roughness:.25,envMapIntensity:.4}),m(.9));k.put(g,cap,0,0,m(.6));const pad=k.rbox(m(11.6),m(11.6),m(.5),m(.8),mat('#eef1f6',{roughness:.5}),m(.15));k.put(g,pad,0,0,m(7.35));P('talk'+c,g,5,{press:1});
  const a=cap.material,b=pad.material;k.screens.push(s=>{const l=s.pwr?(s.talk?.[c]?'#ffb21c':'#3a78ff'):null;a.color.copy(lin(l||'#cfd8e6')).multiplyScalar(l?.4:.42);b.color.copy(lin(l||'#eef1f6')).multiplyScalar(l?.8:.55);b.emissive.copy(lin(l||'#000000'));b.emissiveIntensity=l?.8:0;a.emissive.copy(lin(l||'#000000'));a.emissiveIntensity=l?.25:0})});
 /* ---- short lights, set back in their holes ---- */
 {const g=new T.Group;at(F,fp,196,518.5,g);CH.forEach((c,i)=>{const q=new T.Group;q.position.y=m((518.5-497-i*14.4)*S);q.add(lathe([[2,.05],[1.85,.12],[1.8,-1]],blk(),28));q.add(lathe([[1.5,-.6],[1.4,.1],[.9,.5],[0,.65]],mat('#3a1518',{roughness:.35,envMapIntensity:.4}),22));g.add(q)});P('short',g,5)}
 /* ---- volume knob ---- */
 const knob=(id,x,y)=>{const o=new T.Group;at(F,fp,x,y,o);const n=120,v=[],ix=[],pr=[[8.3,.6],[8.3,5],[8,8],[7.4,11.6],[6.8,12.2],[6,12.3]];
  pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+Math.PI/2,f=((i+n/12)%(n/6))/(n/6),d=j<4&&Math.abs(f-.5)<.1?.9:0;v.push(Math.cos(a)*m(r-d),Math.sin(a)*m(r-d),m(z))}});for(let j=0;j<pr.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();o.add(k.mesh(g,blk({color:lin('#1b1d1f').multiplyScalar(.6)})));o.add(lathe([[6.1,12.2],[5.9,12.7],[0,12.8]],mat('#e9e9e2',{roughness:.45}),48));const l=k.box(m(.55),m(5.4),m(.06),dark());l.position.set(0,m(3),m(12.84));o.add(l);P(id,o,5,{turn:1})};knob('volume',908,381);

 const OL=new T.Group;
 /* ==== the strip behind the access panel ==== */
 {const pcb=k.box(m(OPN[2]*S+4),m(14),m(1.2),mat('#2f3f38',{roughness:.8}));at(F,fp,OPN[0],OPN[1],pcb,-9);
  /* four-way switch blocks: up is off */
  const sw=(id,x,ks,upd)=>{const g=new T.Group;at(F,fp,x,539.3,g);const b=k.box(m(12.4),m(5.6),m(4),mat('#b3242c',{roughness:.55}));b.position.z=-m(5.6);g.add(b);ks.forEach((q,i)=>{const X=(i-1.5)*2.54,h=k.box(m(1.6),m(4),m(.08),mat('#5d0c12'));h.position.set(m(X),0,-m(3.58));g.add(h);const n=k.box(m(1.5),m(1.9),m(1.1),mat('#f1f1ec',{roughness:.5}));n.position.set(m(X),m(.95),-m(3.1));g.add(n);const f=s=>{n.position.y=m((s.dip?.[q]??(q=='hs'?1:0))?-.95:.95)};f({});k.screens.push(f)});P(id,g,4)};
  const four=p=>CH.map(c=>p+c);sw('swint',357.3,['hs','intB','intC','intD']);sw('swac',397.2,four('ac'));sw('swal',436.3,four('al'));sw('swld',476.3,four('ld'));sw('swpo',542.8,four('po'));sw('swll',893.7,four('ll'));
  /* small screwdriver controls: a white cross slot in a notched wheel */
  const trim=(id,x,y,z,sq)=>{const g=new T.Group;at(F,fp,x,y,g);if(sq){const b=k.rbox(m(7.2),m(6.6),m(4),m(.6),mat('#20262b'),m(.2));b.position.z=-m(z+4);g.add(b)}const sh=k.shape(Array.from({length:48},(_,i)=>{const a=i/48*Math.PI*2,r=i%4<2?2.55:2.05;return [m(r*Math.cos(a)),m(r*Math.sin(a))]}));const w=k.ext(sh,m(1),mat('#e2e2da',{roughness:.5}),0);w.position.z=-m(z);g.add(w);for(const a of [0,Math.PI/2]){const q=k.box(m(3),m(.6),m(.08),dark());q.rotation.z=a+.1;q.position.z=-m(z-1.03);g.add(q)}P(id,g,3.6,{turn:1})};
  trim('micgain',276,542,2.2);CH.forEach((c,i)=>{trim('null'+c,CX[i]-21.2,540,4.4,1);trim('pgm'+c,CX[i]+23.4,540,4.4,1)})}
 /* black shaft knobs with an arrow slot: they also stand out through the access panel */
 const shaft=(id,x)=>{const g=new T.Group;at(F,fp,x,KY,g);const n=64,sh=k.shape(Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,r=i%4<2?3.45:3.2;return [m(r*Math.cos(a)),m(r*Math.sin(a))]}));const b=k.ext(sh,m(15.6),blk({color:lin('#1b1d1f').multiplyScalar(.6)}),m(.25));b.position.z=-m(8);g.add(b);const c=k.cyl(m(4),m(3),mat('#2b3136'));c.position.z=-m(8.4);g.add(c);const a=k.plate([[-.55,-2],[.55,-2],[.55,.3],[1.5,.3],[0,2.2],[-1.5,.3],[-.55,.3]].map(p=>p.map(m)),m(.1),dark(),0);a.position.z=m(7.88);g.add(a);P(id,g,4,{turn:1})};
 shaft('sidetone',302.6);shaft('pgmlev',512.6);CH.forEach((c,i)=>shaft('lev'+c,CX[i]+.6));
 /* labels under the panel */
 {const L=OL;F.add(L);const t=(s,x,y,h=1.6,o={})=>txt(L,fp,s,x,y,h,W,o),l=(a,b,c,d)=>line(L,fp,a,b,c,d,W,.4);
  t('Off',330,520.5,1.6);t('(Dflt)',328,532,1.6);t('(On)',329,543.3,1.6);t('Panel Mic\nGain',276,559);t('Sidetone\nAdjust',302.6,547);
  t('HS',344.5,552);['B','C','D'].forEach((s,i)=>t(s,353.8+i*7.2,552));t('Lim',342.7,560.3);t('Program\nInterrupt',366,563.5);
  const abcd=x=>CH.forEach((s,i)=>t(s,x+(i-1.5)*7.2,552));for(const [x,s] of [[397,'Auto-Call'],[438,'Auto-Talk\n/Listen'],[476,'Talk Latch\nDisable'],[543,'Program\nOn/Off'],[893.7,'Line\nLength']]){abcd(x);t(s,x,s.includes('\n')?563.5:560.3)}
  t('Program\nLevel',510,555.4);t('(Short)',925,519.5,1.6);t('Long',922,529.5,1.6);
  CH.forEach((c,i)=>{const x=CX[i];t('Null',x-21,554.6);t('Listen',x+1.3,554.6);t('Pgm',x+23.5,554.6);t('Channel '+c,x+1,568,2);l(x-32,560,x-32,568);l(x-32,568,x-24,568);l(x+34,560,x+34,568);l(x+26,568,x+34,568)})}
 /* ---- access panel (extra): a thin plate with two latches; six shafts come through it ---- */
 {const G=new T.Group;F.add(G);const [x0,y0]=pp(222,660),[x1,y1]=pp(950,726),sh=k.shape([[x0,y1],[x1,y1],[x1,y0],[x0,y0]].map(p=>p.map(m)));for(const x of [302.6,512.6,...CX.map(v=>v+.6)])hole(sh,...fp(x,KY),4);
  const o=k.ext(sh,m(1.3),paint(),m(.2));o.position.z=m(.1);G.add(o);
  for(const x of [251.4,931.5]){const q=new T.Group;at(G,fp,x,540,q);q.add(lathe([[2.3,-3],[2.3,3],[3.3,4],[3.4,7.6],[2.9,8.6],[1.6,9.2],[0,9.4]],blk(),32));for(let i=0;i<18;i++){const a=i/18*Math.PI*2,r=k.box(m(.35),m(.35),m(3),blk());r.position.set(m(3.45*Math.cos(a)),m(3.45*Math.sin(a)),m(6));q.add(r)}}
  const t=(s,x,y)=>txt(G,pp,s,x,y,1.95,W,{z:1.46});t('Sidetone Adjust',292,702);t('Program Level',505.5,703);[596,677,758,839].forEach(x=>t('Listen Level',x,703));
  for(const x of [302.6,512.6,...CX.map(v=>v+.6)])for(const [a,b] of [[0,5.4],[-2.6,-4.4],[2.6,-4.4]]){const [u,v]=fp(x,KY),d=k.cyl(m(.75),m(.05),new T.MeshBasicMaterial({color:lin(W)}));d.position.set(m(u+a),m(v+b),m(1.42));G.add(d)}
  k.part('access',G,{n:Z,zoom:12});k.extra('cover',G);k.extra('cover',OL,1)}

 /* ==== case ==== */
 const CW=418,HH=86.4;
 {const t=1.2,L=D-FT-1.4,mz=-FT-1.2-L/2,b=(w,h,d,x,y,z,mt)=>k.put(k.scene,k.box(m(w),m(h),m(d),mt||zinc()),m(x),m(y),m(z));
  b(CW,t,L,0,HH/2-t/2,mz,mat('#7b8284',{metalness:.7,roughness:.62,envMapIntensity:.55,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}));b(CW,t,L,0,-HH/2+t/2,mz);
  for(const s of [-1,1]){b(t,HH,L,s*(CW/2-t/2),0,mz);
   /* rivets at the rear and panel nuts at the front, from the side photo */
   for(const y of [28,-16]){const g=new T.Group;g.rotation.y=s*Math.PI/2;g.position.set(m(s*CW/2),m(y),-m(D-6));g.add(lathe([[3.4,0],[3.2,.6],[2,.9],[1.7,.4],[0,.4]],nick(),24));k.scene.add(g)}
   const fl=b(13,82,1,s*(CW/2+6.2),0,-(FT+.8));for(const y of [24.5,-26.6]){const n=k.cyl(m(4.2),m(3.6),nick(),{seg:6});n.position.set(m(s*(CW/2+7.4)),m(y),-m(FT+4.6));k.scene.add(n);const q=k.cyl(m(1.9),m(3.4),nick());q.position.set(m(s*(CW/2+7.4)),m(y),-m(FT+7.8));k.scene.add(q)}}
  for(const [x,z] of [[-88,-11],[86,-11],[-203,-62],[203,-62],[-165,-261],[0,-261],[165,-261],[-203,-221],[203,-221]]){const g=new T.Group;g.rotation.x=-Math.PI/2;g.position.set(m(x),m(HH/2),m(z));g.add(lathe([[2.6,0],[2.4,.6],[1.6,1],[0,1.05]],nick(),20));for(const a of [0,Math.PI/2]){const c=k.box(m(2.4),m(.45),m(.08),dark());c.position.z=m(1.06);c.rotation.z=a;g.add(c)}k.scene.add(g)}}
 /* caution label on the lid */
 {const g=new T.Group;g.rotation.x=-Math.PI/2;g.position.set(m(160),m(HH/2+.04),-m(246));g.add(k.box(m(84),m(24),m(.06),mat('#c6c9c9',{roughness:.6})));for(const s of [-1,1]){const t=k.plate([[-11,-8.5],[11,-8.5],[0,9.5]].map(v=>v.map(m)),m(.05),mat('#5d6467'),0);t.position.set(m(s*29),0,m(.06));g.add(t)}const c=k.box(m(34),m(13),m(.05),mat('#5d6467'));c.position.z=m(.06);g.add(c);const t=k.text('CAUTION',{h:m(4.6),w:700,color:'#e8eaea'});t.position.set(0,0,m(.12));g.add(t);k.scene.add(g)}
 /* ---- rear plate ---- */
 const LX=[683,810,936,1063,1190],XL=[...LX.map(x=>['dest',x,486]),...LX.map(x=>['dest',x,669]),['lineA',1365,486],['lineB',1492,486],['lineC',1365,669],['lineD',1492,669],['pgmin',1703,486],['annc',1703,669]],TM=[['A',1278,502],['B',1580,502],['C',1278,636],['D',1580,636]];
 {const w=CW/2-1.2,h=HH/2-1.2,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));XL.forEach(([,x,y])=>hole(sh,...rp(x,y),9.6));TM.forEach(([,x,y])=>slot(sh,...rp(x,y),5,9.6));const o=k.ext(sh,m(1.2),zinc('#98a0a2'),0);o.position.z=-m(1.2);R.add(o);for(const y of [1,-1])k.put(R,k.box(m(CW),m(1.2),m(3),zinc()),0,m(y*(HH/2-.6)),-m(1.5))}
 {const t=(s,x,y,h=2.35,o={})=>txt(R,rp,s,x,y,h,INK,o),l=(a,b,c,d)=>line(R,rp,a,b,c,d,INK,.35);
  const fit=(e,a,b)=>{const c=new T.Box3().setFromObject(e),w=m((b-a)*.211),q=w/(c.max.x-c.min.x);e.scale.multiplyScalar(q);const d=new T.Box3().setFromObject(e);/* R is turned round: its +x is world -x */e.position.x+=m(((a+b)/2-1000)*.211)+(d.min.x+d.max.x)/2;return e};R.updateMatrixWorld(true);
  LX.forEach((x,i)=>{t(''+(i+1),x,573,2.7);t(''+(i+6),x,755,2.7)});for(const [s,x,y] of [['Channel A',1365,572],['Channel B',1492,572],['Channel C',1365,755],['Channel D',1492,755],['Program In',1703,572],['Announce Out',1703,755],['Auxiliary',1869,680]])t(s,x,y,2.6);
  for(const x of [1278,1580]){t('Term',x,577);t('On',x,474);t('Off',x,547);t('On',x,608);t('Off',x,681)}t('Output: 30V, 1.2A Continuous, 2A Peak',1108,779,2.4);l(622,779,948,779);l(1270,779,1595,779);t('SB-704',97,693,2.8);
  fit(t('Hot Mic/IFB',567,664),525,609);fit(t('External\nSpeaker',477,656),446,507);
  fit(t('WARNING: TO PREVENT\nFIRE OR SHOCK HAZARD DO NOT\nEXPOSE THIS EQUIPMENT TO RAIN\nOR MOISTURE.',271,673,1.55,{align:'left'}),184,358);fit(t('CAUTION: TO PREVENT\nELECTRIC SHOCK DO NOT\nREMOVE COVER. NO USER\nSERVICEABLE PARTS INSIDE.\nREFER TO QUALIFIED SERVICE\nPERSONNEL.',261,740,1.55,{align:'left'}),184,344)}
 /* power rocker, mains inlet (lying) */
 {const g=new T.Group;at(R,rp,98,497,g);g.add(k.rbox(m(15),m(21),m(1.6),m(1),blk(),m(.3)));const r=k.box(m(9.6),m(15.4),m(3.6),blk({color:lin('#26292c').multiplyScalar(.6)}));r.position.z=m(1.9);g.add(r);const tt=new T.Group,i=k.box(m(.5),m(3),m(.06),W);i.position.y=m(4.4);tt.add(i);const o=k.ring(m(1.5),m(1.05),m(.05),W);o.position.y=-m(4.4);tt.add(o);tt.position.z=m(1.85);r.add(tt);const f=s=>{r.rotation.x=(s.pwr===0?1:-1)*.2};f({});k.screens.push(f);P('power',g)}
 {const g=new T.Group;at(R,rp,254,499,g);g.add(k.frame(m(30.4),m(22.6),m(2),m(2.4),m(.9),blk()));k.put(g,k.box(m(27),m(19),m(.4),dark()),0,0,m(.1));const sh=k.shape([[-13,-9.2],[13,-9.2],[13,9.2],[-13,9.2]].map(p=>p.map(m))),p=new T.Path;[[-10.8,-7],[10.8,-7],[10.8,4],[7.6,7.2],[-7.6,7.2],[-10.8,4]].reverse().forEach(([x,y],i)=>i?p.lineTo(m(x),m(y)):p.moveTo(m(x),m(y)));p.closePath();sh.holes.push(p);g.add(k.ext(sh,m(1.4),blk(),0));for(const [x,y] of [[-6.8,-1.8],[0,2.2],[6.8,-1.8]]){const q=k.box(m(1.6),m(4.2),m(1.2),nick());q.position.set(m(x),m(y),m(.6));g.add(q)}P('ac',g)}
 TM.forEach(([c,x,y])=>slide(R,rp,'term'+c,x,y,2.15,2,s=>(s.term?.[c]??1)?1:-1,1));
 /* XLR sockets, black plastic, with two pale screws */
 XL.forEach(([id,x,y])=>{const g=new T.Group;at(R,rp,x,y,g);const fe=id=='pgmin';g.add(lathe([[12,0],[12,.6],[11.6,1.2],[9.8,1.2],[9.3,.7],[9.1,-11]],blk(),52));const c=k.cyl(m(9.3),m(.4),blk());c.position.z=-m(11);g.add(c);const kn=k.box(m(5),m(1.4),m(.5),dark());kn.position.set(0,m(10.4),m(1.1));g.add(kn);
  if(fe){const f=k.cyl(m(7.9),m(10.6),blk({color:lin('#1d2023').multiplyScalar(.6)}));f.position.z=-m(10.8);g.add(f);for(const [a,b] of [[-3.7,.5],[3.7,.5],[0,-3.9]]){const r=lathe([[1.75,-.15],[1.6,.05],[1.15,.05],[1.1,-3]],mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide}),20);r.position.set(m(a),m(b),0);g.add(r);const h=k.cyl(m(1.15),m(.05),dark());h.position.set(m(a),m(b),-m(.17));g.add(h)}const kk=k.cyl(m(1.5),m(.06),dark());kk.position.set(0,m(2.6),-m(.18));g.add(kk)}
  else{for(const [a,b] of [[-3.5,-.3],[3.5,-.3],[0,-3.8]]){const q=lathe([[1.15,-10.6],[1.15,-2.6],[.65,-1.6],[0,-1.5]],mat('#e9e3cf',{metalness:.8,roughness:.3,side:T.DoubleSide}),18);q.position.set(m(a),m(b),0);g.add(q)}const h=k.cyl(m(1.5),m(.1),dark());h.position.set(0,m(2.2),-m(10.55));g.add(h);const kw=k.box(m(2.2),m(2.4),m(9.4),blk());kw.position.set(0,m(7.7),-m(5.4));g.add(kw)}
  for(const s of [-1,1]){const q=new T.Group;q.position.set(m(s*9.4),-m(s*12),m(.1));q.add(lathe([[3,0],[3,.5],[2,.6],[0,.6]],mat('#e6e8e6',{roughness:.5}),28));q.add(lathe([[1.8,.6],[1.6,1.5],[.8,1.6],[0,1.2]],nick(),20));g.add(q)}P(id,g,id=='dest'?13:6)});
 /* jack */
 for(const [id,x] of [['extspk',481],['hotmic',569]]){const g=new T.Group;at(R,rp,x,719,g);g.add(k.cyl(m(8),m(3),nick(),{seg:6}));g.add(lathe([[6.4,3],[6.4,4.6],[5.4,5],[4.8,4.4]],nick()));g.add(lathe([[4.9,4.6],[3.6,4.6],[3.4,3.2]],blk()));const c=k.cyl(m(3.5),m(.05),dark());c.position.z=m(3.15);g.add(c);P(id,g,4.5)}
 /* 15-way D-sub, wide row on top */
 {const g=new T.Group;at(R,rp,1869,729,g);const dee=(w,h,c)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m)),u=k.ext(k.shape(dee(27.4,11.4,1.8)),m(5),nick(),m(.3));u.position.z=m(.2);g.add(u);const f=k.plate(dee(24.6,8.4,1.5),m(.2),blk(),0);f.position.z=m(5.3);g.add(f);for(let i=0;i<15;i++){const h=k.cyl(m(.62),m(.06),dark());h.position.set(m(i<8?(i-3.5)*2.77:(i-11)*2.77),m(i<8?1.42:-1.42),m(5.52));g.add(h);const r=k.ring(m(.85),m(.62),m(.05),mat('#5c6165'));r.position.copy(h.position);g.add(r)}
  for(const x of [-16.6,16.6]){const n=k.cyl(m(2.7),m(4.6),mat('#cdbb8a',{metalness:.8,roughness:.35}),{seg:6});n.position.x=m(x);g.add(n);const h=k.cyl(m(1.2),m(.1),dark());h.position.set(m(x),0,m(4.6));g.add(h)}P('aux',g,6)}
}
