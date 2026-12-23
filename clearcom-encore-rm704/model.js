/* Encore RM-704 remote station, 3D model. 1 unit = 20 mm. 483 x 88 x 267 mm (manual, PDF page 35).
   The front plate is the same as on the MS-704 (compared with the RM-704 photo and line drawing). Rear positions come from the RM-704 line drawing, checked with its photo.
   Front positions come from Clear-Com's line drawing (scaled to 1500 px wide: 1361 px = 483 mm), and for the access panel from its square-on photo.
   Shapes and colours come from its photos. The front follows the photo; behind the access panel it follows the line drawing. */
function buildRM704(k){
 const T=k.T,U=.05,S=.3549,m=v=>v*U,D=267,FT=3.2;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.75,metalness:.05,...o});
 const nick=()=>mat('#d3cec3',{metalness:.85,roughness:.3,side:T.DoubleSide}),zinc=(c='#8d9496')=>mat(c,{metalness:.72,roughness:.5,envMapIntensity:.7,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),PC='#2a3a4b',paint=()=>mat(PC,{roughness:.7,envMapIntensity:.2});
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const F=k.group(null,0,0,0),R=k.group(null,0,0,-m(D));R.rotation.y=Math.PI;
 const fp=(x,y)=>[(x-750.5)*S,(456-y)*S],rp=(x,y)=>[(x-953.5)*.2268,(233-y)*.2268],pp=(x,y)=>[(x-749)*.348,(609.5-y)*.348],at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))};
 const W='#f1f4f4',INK='#22262a',txt=(p,q,s,x,y,h,c,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.24),w:700,color:c,...o}),o.z??.06);
 const line=(p,q,x1,y1,x2,y2,c,t=.5)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2);const o=k.box(m(Math.abs(a-d)+t),m(Math.abs(b-e)+t),m(.04),new T.MeshBasicMaterial({color:lin(c)}));o.castShadow=false;return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.03))};
 const slot=(sh,a,b,w,h)=>{const r=Math.min(w,h)/2,p=new T.Path,X=m(a),Y=m(b),l=m((w-h)/2),v=m((h-w)/2),rr=m(r);if(w>=h){p.absarc(X+l,Y,rr,-Math.PI/2,Math.PI/2);p.absarc(X-l,Y,rr,Math.PI/2,Math.PI*1.5)}else{p.absarc(X,Y+v,rr,0,Math.PI);p.absarc(X,Y-v,rr,Math.PI,Math.PI*2)}p.closePath();sh.holes.push(p)},hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,Math.PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x}),CX=[601,680.5,760,839],CH=['A','B','C','D'],KY=527;

 /* ---- front plate, with real openings ---- */
 const V=[...[1084,1120,1155.5,1191,1226.5].flatMap(x=>[[x,414.5,71],[x,497.5,71]]),...[1066.5,1102,1137.5,1173,1209,1244.5].map(x=>[x,456,70])],OPN=[624.5,531,575,28];
 {const w=241.5,h=44,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));for(const x of [92,1408.5])for(const y of [349,564])slot(sh,...fp(x,y),9.6,6.3);
  V.forEach(([x,y,l])=>slot(sh,...fp(x,y),3.2,l*S));for(const x of [367.5,908])slot(sh,...fp(x,469),5.4,10.2);
  hole(sh,...fp(302,474),10.4);hole(sh,...fp(276,542),3.1);hole(sh,...fp(302.6,528),4);for(const x of [251.4,931.5])hole(sh,...fp(x,540),2.6);rect(sh,...fp(OPN[0],OPN[1]),OPN[2]*S,OPN[3]*S);
  const o=k.ext(sh,m(FT),paint(),m(.25));o.position.z=-m(FT);F.add(o)}
 at(F,fp,1155.5,456,k.box(m(78),m(64),m(.6),mat('#17191b',{roughness:1})),-FT-1.2);
 for(const x of [367.5,908])at(F,fp,x,469,k.box(m(9),m(14),m(.4),dark()),-FT-2.6);

 /* ---- front texts, as on the photo ---- */
 {const t=(s,x,y,h=2.35,o)=>txt(F,fp,s,x,y,h,W,o),r=(s,x,y,h=2.35)=>t(s,x,y,h,{align:'right'});
  t('Panel Mic',238,384.5);t('Headset',243,474);t('Mic On',367,360);t('Panel',389,462.5,2);t('Headset',394,477,2);t('Mic Select',367,492);t('Announce',471,381);t('All Talk',478,429.5);
  CX.forEach((x,i)=>{t('Channel '+CH[i],x,346);if(i<3){t('Listen',x+40,381);t('Talk',x+41.5,430);t('Call',x+40,478)}});t('Volume',908,415);t('Speaker',908,447);t('On',890,462,2);t('Off',889,476.5,2);
  t('RM-704',1360,537,2.8);t('Clear-Com Encore',1332,553,2.8)}

 /* ---- microphone bushing and headset socket ---- */
 {const g=new T.Group;at(F,fp,302,384,g);const th=[];for(let z=2.4;z>-9;z-=.7)th.push([6.4,z],[6.8,z-.35]);g.add(lathe([[12,0],[12,1.4],[9.4,3.6],[7.2,3.6],[7,3.2],...th],nick(),60));const c=k.cyl(m(6.6),m(.3),blk({roughness:1}));c.position.z=-m(4);g.add(c);P('panelmic',g)}
 {const g=new T.Group;at(F,fp,302,474,g);g.add(lathe([[12,0],[12,.9],[11.4,1.6],[10.2,1.6],[9.7,1.1],[9.6,.2]],nick(),56));g.add(lathe([[9.7,.9],[9.3,.7],[9.1,-11]],blk(),48));const c=k.cyl(m(9.4),m(.4),blk());c.position.z=-m(11);g.add(c);const n=k.box(m(6.4),m(1.6),m(2),blk());n.position.set(0,m(10.7),m(.9));g.add(n);
  for(const [x,y] of [[-3.8,-.4],[4.2,.3],[-1.7,-4],[2.3,-3.4]]){const q=lathe([[1.05,-10.6],[1.05,-3],[.6,-2],[0,-1.9]],nick(),18);q.position.x=m(x);q.position.y=m(y);g.add(q)}const kw=k.box(m(2.4),m(2.2),m(9),blk());kw.position.set(m(2.6),m(7.4),-m(5.6));kw.rotation.z=-.3;g.add(kw);P('headset',g)}
 /* ---- slide switches ---- */
 const slide=(p,q,id,x,y,r,step,pos,wd)=>{const g=new T.Group;at(p,q,x,y,g);const n=new T.Group;n.add(lathe([[r,-2],[r,4.4],[r-.25,4.7],[0,4.7]],nick(),28));for(let i=-2;i<3;i++)k.put(n,k.box(m(Math.sqrt(r*r-(i*.8)**2)*1.7),m(.35),m(.1),'#4a5054'),0,m(i*.8),m(4.72));g.add(n);if(wd){const w=k.box(m(9),m(13),m(.4),dark());w.position.z=-m(3.6);g.add(w)}const f=s=>{n.position.y=m(pos(s)*step)};f({});k.screens.push(f);P(id,g,4.5)};
 slide(F,fp,'micsel',367.5,469,2.45,2.2,s=>s.sel=='panel'?1:-1);slide(F,fp,'spksw',908,469,2.45,2.2,s=>s.spk?1:-1);
 /* ---- buttons ---- */
 const btn=(id,x,y,r,col,o={press:1})=>{const g=new T.Group;at(F,fp,x,y,g);const b=lathe([[r,0],[r,2],[r*.93,2.7],[r*.6,3.05],[0,3.15]],mat('#c3c9cc',{roughness:.4}),36);g.add(b);g.add(lathe([[r+.35,0],[r+.3,.25],[r,.25]],blk()));P(id,g,4.5,o);const q=b.material;k.screens.push(s=>{const c=col?.(s);q.color.copy(lin(c||'#c3c9cc')).multiplyScalar(c?.7:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.75:0})},AM='#ffa526';
 btn('micon',367,381,3.7,s=>s.mic&&'#3f8dff');btn('announce',512,381,3.7,s=>s.ann&&AM);btn('alltalk',512,429,3.7,s=>s.all&&AM);
 CH.forEach((c,i)=>{const x=CX[i];btn('listen'+c,x,381,4.8,s=>s.listen?.[c]&&'#3fdc5a');btn('call'+c,x,478,4.8,s=>s.call?.[c]&&'#ff3426');
  const g=new T.Group;at(F,fp,x,429,g);g.add(k.rbox(m(16.8),m(16.8),m(1.2),m(1),blk(),m(.2)));const cap=k.rbox(m(15),m(15),m(7),m(1.1),mat('#cfd8e6',{roughness:.25,envMapIntensity:.4}),m(.9));k.put(g,cap,0,0,m(.6));const pad=k.rbox(m(11.6),m(11.6),m(.5),m(.8),mat('#eef1f6',{roughness:.5}),m(.15));k.put(g,pad,0,0,m(7.35));P('talk'+c,g,5,{press:1});
  const a=cap.material,b=pad.material;k.screens.push(s=>{const l=s.pwr?(s.talk?.[c]?'#ffb21c':'#3a78ff'):null;a.color.copy(lin(l||'#cfd8e6')).multiplyScalar(l?.4:.42);b.color.copy(lin(l||'#eef1f6')).multiplyScalar(l?.8:.55);b.emissive.copy(lin(l||'#000000'));b.emissiveIntensity=l?.8:0;a.emissive.copy(lin(l||'#000000'));a.emissiveIntensity=l?.25:0})});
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
  for(const [x,z] of [[-88,-10],[85,-10],[-203,-24],[203,-24],[-168,-260],[0,-260],[162,-260],[-203,-245],[203,-245]]){const g=new T.Group;g.rotation.x=-Math.PI/2;g.position.set(m(x),m(HH/2),m(z));g.add(lathe([[2.6,0],[2.4,.6],[1.6,1],[0,1.05]],nick(),20));for(const a of [0,Math.PI/2]){const c=k.box(m(2.4),m(.45),m(.08),dark());c.position.z=m(1.06);c.rotation.z=a;g.add(c)}k.scene.add(g)}}
 /* ---- rear plate ---- */
 const XL=[['lineA',777.5,134.5,1],['lineA',895,134.5],['lineC',777.5,301,1],['lineC',895,301],['lineB',1172,134.5,1],['lineB',1290,134.5],['lineD',1172,301,1],['lineD',1290,301],['pgmin',1607,134.5,1],['annc',1607,301]];
 {const w=CW/2-1.2,h=HH/2-1.2,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));XL.forEach(([,x,y])=>hole(sh,...rp(x,y),9.6));const o=k.ext(sh,m(1.2),zinc('#98a0a2'),0);o.position.z=-m(1.2);R.add(o);for(const y of [1,-1])k.put(R,k.box(m(CW),m(1.2),m(3),zinc()),0,m(y*(HH/2-.6)),-m(1.5))}
 {const t=(s,x,y,h=2.6)=>txt(R,rp,s,x,y,h,INK),l=(a,b,c,d)=>line(R,rp,a,b,c,d,INK,.35);
  for(const [s,x,y] of [['Channel A',836.5,212],['Channel C',836.5,378.5],['Channel B',1231,212],['Channel D',1231,378.5],['Program In',1607,212],['Announce Out',1607,378.5],['Auxiliary',1760,313],['Hot Mic/IFB',556,293],['Class 2 Wiring',1029,398],['RM-704',200,318]])t(s,x,y);l(722,398,960,398);l(1098,398,1347,398)}
 /* XLR sockets, black plastic, with two pale screws */
 XL.forEach(([id,x,y,fe])=>{const g=new T.Group;at(R,rp,x,y,g);g.add(lathe([[12,0],[12,.6],[11.6,1.2],[9.8,1.2],[9.3,.7],[9.1,-11]],blk(),52));const c=k.cyl(m(9.3),m(.4),blk());c.position.z=-m(11);g.add(c);const kn=k.box(m(5),m(1.4),m(.5),dark());kn.position.set(0,m(10.4),m(1.1));g.add(kn);
  if(fe){const f=k.cyl(m(7.9),m(10.6),blk({color:lin('#1d2023').multiplyScalar(.6)}));f.position.z=-m(10.8);g.add(f);for(const [a,b] of [[-3.7,.5],[3.7,.5],[0,-3.9]]){const r=lathe([[1.75,-.15],[1.6,.05],[1.15,.05],[1.1,-3]],mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide}),20);r.position.set(m(a),m(b),0);g.add(r);const h=k.cyl(m(1.15),m(.05),dark());h.position.set(m(a),m(b),-m(.17));g.add(h)}const kk=k.cyl(m(1.5),m(.06),dark());kk.position.set(0,m(2.6),-m(.18));g.add(kk)}
  else{for(const [a,b] of [[-3.5,-.3],[3.5,-.3],[0,-3.8]]){const q=lathe([[1.15,-10.6],[1.15,-2.6],[.65,-1.6],[0,-1.5]],mat('#e9e3cf',{metalness:.8,roughness:.3,side:T.DoubleSide}),18);q.position.set(m(a),m(b),0);g.add(q)}const h=k.cyl(m(1.5),m(.1),dark());h.position.set(0,m(2.2),-m(10.55));g.add(h);const kw=k.box(m(2.2),m(2.4),m(9.4),blk());kw.position.set(0,m(7.7),-m(5.4));g.add(kw)}
  for(const s of [-1,1]){const q=new T.Group;q.position.set(m(s*9.4),-m(s*12),m(.1));q.add(lathe([[3,0],[3,.5],[2,.6],[0,.6]],mat('#e6e8e6',{roughness:.5}),28));q.add(lathe([[1.8,.6],[1.6,1.5],[.8,1.6],[0,1.2]],nick(),20));g.add(q)}P(id,g,id[0]=='l'?9:6)});
 /* jack */
 {const g=new T.Group;at(R,rp,556,347,g);g.add(k.cyl(m(8),m(3),nick(),{seg:6}));g.add(lathe([[6.4,3],[6.4,4.6],[5.4,5],[4.8,4.4]],nick()));g.add(lathe([[4.9,4.6],[3.6,4.6],[3.4,3.2]],blk()));const c=k.cyl(m(3.5),m(.05),dark());c.position.z=m(3.15);g.add(c);P('hotmic',g,4.5)}
 /* 15-way D-sub, wide row on top */
 {const g=new T.Group;at(R,rp,1760,357,g);const dee=(w,h,c)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m)),u=k.ext(k.shape(dee(27.4,11.4,1.8)),m(5),nick(),m(.3));u.position.z=m(.2);g.add(u);const f=k.plate(dee(24.6,8.4,1.5),m(.2),blk(),0);f.position.z=m(5.3);g.add(f);for(let i=0;i<15;i++){const h=k.cyl(m(.62),m(.06),dark());h.position.set(m(i<8?(i-3.5)*2.77:(i-11)*2.77),m(i<8?1.42:-1.42),m(5.52));g.add(h);const r=k.ring(m(.85),m(.62),m(.05),mat('#5c6165'));r.position.copy(h.position);g.add(r)}
  for(const x of [-16.6,16.6]){const n=k.cyl(m(2.7),m(4.6),mat('#cdbb8a',{metalness:.8,roughness:.35}),{seg:6});n.position.x=m(x);g.add(n);const h=k.cyl(m(1.2),m(.1),dark());h.position.set(m(x),0,m(4.6));g.add(h)}P('aux',g,6)}
}
