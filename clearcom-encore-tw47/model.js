/* Clear-Com Encore TW-47 two-way radio interface, 3D model. 1 unit = 20 mm. Body 122 wide, 42.3 high, 142 deep; feet and connectors come on top.
   The manual gives 100 x 46 x 163 mm. The two screws of the 9-pin connector (always 25.0 mm apart) and the 19 x 24 mm screw holes of the XLR show in the photo that the case is 122 mm wide.
   Positions are pixels of Clear-Com's square-on photos: front panel 0.0754 mm per pixel, rear 0.0725. z = 0 is the front edge of the roof; the panel lies 10 mm behind it.
   The board follows the drawing on PDF page 16 of the manual: 0.1168 mm per pixel from side to side, 0.1058 from front to back (the drawing is stretched; pin spacing shows it). */
function buildTW47(k){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,W=122,H=42.3,ZP=-10.2,ZR=-142;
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
 const F=k.group(null,0,0,m(ZP)),R=k.group(null,0,0,m(ZR));R.rotation.y=PI;
 const fp=(x,y)=>[(x-850)*.0754,(566-y)*.0754-21.15],rp=(x,y)=>[(x-850)*.0725,(292-y)*.0725],WH='#f1f4f4';
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=4,x={})=>k.part(i,o,{zoom:z,...x});
 const txt=(p,q,s,x,y,h,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:WH,...o}),.07);
 /* text as wide as in the photo: a and b are the left and right pixel */
 const fit=(p,q,s,a,b,y,h,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,o),w=new T.Box3().setFromObject(e.children.length?e:e).getSize(new T.Vector3).x,to=m(Math.abs(q(b,0)[0]-q(a,0)[0]));if(w>0)e.scale.x*=to/w;return e};
 const seg=(p,q,x1,y1,x2,y2,t=.35)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2),o=k.box(m(Math.hypot(a-d,b-e)+t*.6),m(t),m(.04),new T.MeshBasicMaterial({color:lin(WH)}));o.castShadow=false;o.rotation.z=Math.atan2(e-b,d-a);return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.04))};
 const poly=(w,h)=>k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};

 /* ---- cover: roof and two sides with a slanted front ---- */
 {const c=new T.Group,t=1.6,r=2.6,w=W/2,h=H/2,out=[],inn=[];
  for(let i=0;i<=8;i++){const a=i/8*PI/2;out.push([w-r+r*Math.sin(a),h-r+r*Math.cos(a)]);inn.push([w-r+(r-t)*Math.sin(a),h-r+(r-t)*Math.cos(a)])}
  const low=[0,.15,.35,.7,1.2,1.9,2.8].map(v=>-h+v),half=(p,q)=>[...low.map(y=>[q,y]),...p.slice().reverse()],a=half(out,w),b=half(inn,w-t),lo=[...a.map(([x,y])=>[-x,y]),...a.slice().reverse()],li=[...b.map(([x,y])=>[-x,y]),...b.slice().reverse()];
  const rb=y=>{const d=y+h;return d>=2.8?0:2.8-Math.sqrt(Math.max(0,2.8*2.8-(2.8-d)**2))},zf=y=>-(h-y)/H*9.8-rb(y),v=[],ix=[],add=(a,b,c,d)=>{const n=v.length/3;for(const q of [a,b,c,d])v.push(m(q[0]),m(q[1]),m(q[2]));ix.push(n,n+1,n+2,n,n+2,n+3)};
  for(let i=0;i<lo.length-1;i++){const a=lo[i],b=lo[i+1],d=li[i],e=li[i+1];add([...a,zf(a[1])],[...b,zf(b[1])],[...b,ZR],[...a,ZR]);add([...e,zf(e[1])],[...d,zf(d[1])],[...d,ZR],[...e,ZR]);add([...d,zf(d[1])],[...e,zf(e[1])],[...b,zf(b[1])],[...a,zf(a[1])]);add([...a,ZR],[...b,ZR],[...e,ZR],[...d,ZR])}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=uv(k.mesh(g,paint()));o.castShadow=false;c.add(o);
  /* tab with a screw at the bottom of each side */
  for(const s of [-1,1]){for(const y of [-15.4,-19.9]){const l=k.box(m(.12),m(.16),m(9),dark());l.castShadow=false;k.put(c,l,s*m(w+.01),m(y),m(-54.6))}const q=lathe([[2.3,0],[2.2,.7],[1.6,1.5],[.5,1.8],[0,1.8]],nick(),28);q.rotation.x=PI/2;k.put(c,q,s*m(w-4),-m(h),m(-54.6))}
  const b2=k.box(m(W-8),m(H-8),m(120),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));k.put(c,b2,0,0,m(-76));
  lid.add(c);P('case',c,14,{el:.5})}
 /* ---- chassis ---- */
 const wf=W-3.7,hf=H-2,cy=-.6,KN=[[380,385],[636,385]],LD=[[866,423],[1168,423],[1268,423]];
 {const sh=poly(wf,hf);for(const [x,y] of KN){const [a,b]=fp(x,y);hole(sh,a,b-cy,3)}for(const [x,y] of LD){const [a,b]=fp(x,y);hole(sh,a,b-cy,1.75)}const o=uv(k.ext(sh,m(1.4),paint(),0));o.position.set(0,m(cy),-m(1.4));F.add(o);
  const f=uv(k.box(m(wf),m(1.4),m(ZP-ZR-1),paint()));k.put(k.scene,f,0,-m(hf/2-cy-.7),m((ZP+ZR)/2))}
 const knob=(id,[x,y],key)=>{const g=new T.Group;at(F,fp,x,y,g);const n=72,sh=k.shape(Array.from({length:n},(_,i)=>{const a=i/n*PI*2,r=i%4<2?2.55:2.3;return [m(r*Math.cos(a)),m(r*Math.sin(a))]})),w=new T.Group,c=k.ext(sh,m(8.5),mat('#b4bcc0',{roughness:.55,envMapIntensity:.25}),m(.15));c.position.z=-m(4);w.add(c);const f=k.cyl(m(1.95),m(.12),mat('#c6cdd0',{roughness:.6}));f.position.z=m(4.45);w.add(f);
  const a=k.plate([[-.45,-1.4],[.45,-1.4],[.45,.1],[1.15,.1],[0,1.5],[-1.15,.1],[-.45,.1]].map(p=>p.map(m)),m(.06),dark(),0);a.position.z=m(4.58);w.add(a);g.add(w);const b=k.cyl(m(3.4),m(.1),dark());b.position.z=-m(4.5);g.add(b);const u=s=>w.rotation.z=-(s[key]??0)*PI/180;u({});k.screens.push(u);P(id,g,3.6,{turn:1})};
 knob('recv',KN[0],'krecv');knob('xmit',KN[1],'kxmit');
 const led=(id,[x,y],on,key)=>{const g=new T.Group;at(F,fp,x,y,g);const o=lathe([[1.65,-4],[1.65,.15],[1.45,.3],[0,.3]],mat('#55534f',{roughness:.45,envMapIntensity:.2}),28);g.add(o);P(id,g,3.4);const q=o.material;k.screens.push(s=>{const v=s[key];q.color.copy(lin(v?on:'#55534f')).multiplyScalar(v?.55:.42);q.emissive.copy(lin(v?on:'#000000'));q.emissiveIntensity=v?.6:0})};
 led('txled',LD[0],'#ff2f2a','tx');led('over',LD[1],'#ff2f2a','over');led('norm',LD[2],'#12c768','norm');
 {const t=(...a)=>fit(F,fp,...a),l=(...a)=>seg(F,fp,...a);t('Level Adjust',413,609,313,1.75);t('Receive',325,449,474,1.75);t('Transmit',570,707,474,1.75);t('Transmit',803,941,312,1.75);t('On',849,893,357,1.75);t('Audio Level',1130,1318,311,1.75);t('Over',1135,1211,356,1.75);t('Norm',1231,1317,356,1.75);t('TW-47',1470,1600,431,2.3,{w:'italic 700'});t('Clear-Com Encore',1190,1587,481,2.05);
  l(722,479,872,479,.25);l(872,479,872,455,.25);for(const x of [871,1172,1273])l(x,375,x,396,.25)}
 /* ---- rear ---- */
 {const sh=poly(wf,hf);{const [a,b]=rp(460,303);hole(sh,a,b-cy,11)}{const [a,b]=rp(1238,392);rect(sh,a,b-cy,20.5,11.5)}const o=uv(k.ext(sh,m(1.4),paint(),0));o.position.set(0,m(cy),-m(1.4));R.add(o)}
 for(const [x,y] of [[327,141],[593,472]]){const q=new T.Group;at(R,rp,x,y,q);q.add(lathe([[3.05,0],[3.05,.35],[2.6,.6],[1.7,.6]],mat('#dcdedc',{metalness:.35,roughness:.4,side:T.DoubleSide}),32));q.add(lathe([[1.75,.55],[1.6,1.1],[1.15,1.15],[1,.8],[1,-.5]],nick(),24));const d=k.cyl(m(1),m(.05),mat('#8d9092'));d.position.z=m(.5);q.add(d)}
 {const g=new T.Group;at(R,rp,460,303,g);g.add(lathe([[11.8,0],[11.8,1.4],[11.4,2],[9.2,2],[9,1.5]],blk({color:lin('#24272a').multiplyScalar(.5)}),64));const wl=lathe([[9.05,1.6],[8.8,-12],[0,-12]],new T.MeshBasicMaterial({color:lin('#141618'),side:T.DoubleSide}),56);wl.castShadow=false;g.add(wl);
  const s=k.shape([...Array.from({length:49},(_,i)=>{const a=(133+i/48*274)*PI/180;return [7.3*Math.cos(a),Math.min(5.4,7.3*Math.sin(a))]}),[1.45,5.4],[1.45,7.4],[-1.45,7.4],[-1.45,5.4]].map(p=>p.map(m))),e=k.ext(s,m(11.5),blk({color:lin('#26292c').multiplyScalar(.6)}),m(.25));e.position.z=-m(11.6);g.add(e);
  for(const [a,b,n] of [[-4,-.65,'2'],[4,-.65,'1'],[0,-4.5,'3']]){const c=lathe([[1.9,-.1],[1.8,.35],[1.45,.35],[1.4,-3]],gold(),24);c.position.set(m(a),m(b),0);g.add(c);const h=k.cyl(m(1.45),m(.05),dark());h.position.set(m(a),m(b),m(.25));g.add(h);const t=k.text(n,{h:m(1.7),w:500,color:'#4a4f53'});t.position.set(m(a?a*1.36:0),m(b+(a?2.7:3.1)),m(.02));g.add(t)}
  const kk=k.cyl(m(1.5),m(.05),dark());kk.position.set(0,m(1.3),m(.02));g.add(kk);for(const [y,w,h] of [[10.4,5,2.4],[-10.5,2,2]]){const n=k.box(m(w),m(h),m(.3),blk({color:lin('#0b0c0d')}));n.position.set(0,m(y),m(1.95));g.add(n)}
  const bd=k.box(m(23),m(24),m(20),blk({color:lin('#1b1d1f').multiplyScalar(.6)}));bd.position.set(0,-m(1),-m(22));g.add(bd);P('intercom',g,5.4)}
 {const g=new T.Group;at(R,rp,1238,392,g);const rd=(a,b,h,r)=>{const P0=[[-a,h/2],[a,h/2],[b,-h/2],[-b,-h/2]],o=[];P0.forEach((p,i)=>{const q=P0[(i+3)%4],n=P0[(i+1)%4],u=(c)=>{const l=Math.hypot(c[0]-p[0],c[1]-p[1]);return [p[0]+(c[0]-p[0])/l*r,p[1]+(c[1]-p[1])/l*r]},s=u(q),e=u(n);for(let j=0;j<=5;j++){const t=j/5;o.push([(1-t)**2*s[0]+2*t*(1-t)*p[0]+t*t*e[0],(1-t)**2*s[1]+2*t*(1-t)*p[1]+t*t*e[1]])}});return k.shape(o.map(p=>p.map(m)))};
  const fl=k.ext(rd(9.9,8.9,10.9,2.4),m(.7),mat('#8f897c',{metalness:.8,roughness:.55}),m(.25));g.add(fl);const sh=k.ext(rd(8.9,7.8,8.6,2),m(5.6),nick(),m(.3));sh.position.z=m(.4);g.add(sh);const f=k.ext(rd(7.5,6.4,6.5,1.4),m(.12),blk({color:lin('#2b3440')}),0);f.position.z=m(5.95);g.add(f);
  for(let i=0;i<9;i++){const y=m(i<5?1.42:-1.42),r=k.ring(m(.85),m(.5),m(.05),mat('#0e1012'));r.position.set(m(i<5?(2-i)*2.77:(6.5-i)*2.77),y,m(6.07));g.add(r);const h=k.cyl(m(.5),m(.04),mat('#8a6a2c',{metalness:.6}));h.position.copy(r.position);g.add(h)}
  for(const s of [-1,1]){const q=new T.Group;q.position.x=m(s*12.5);q.add(k.cyl(m(2.75),m(4.8),nick(),{seg:6}));const t=lathe([[1.9,4.75],[1.9,5.3],[1.3,5.3],[1.2,3]],nick(),24);q.add(t);const h=k.cyl(m(1.25),m(.1),dark());h.position.z=m(4.85);q.add(h);g.add(q)}
  const bd=k.box(m(31),m(12.5),m(10),mat('#33383c'));bd.position.set(0,0,-m(6.6));g.add(bd);P('radio',g,5)}
 fit(R,rp,'INTERCOM',340,570,69,2.4);fit(R,rp,'TWO-WAY RADIO',1052,1412,257,2.4);
 for(const x of [-50.5,50.5])for(const z of [-22.1,-130.5]){const s=new T.CylinderGeometry(m(6.2)*Math.SQRT2,m(4.9)*Math.SQRT2,m(2.6),4,1);s.rotateY(PI/4);const g=s.toNonIndexed();g.computeVertexNormals();k.put(k.scene,k.mesh(g,blk()),m(x),-m(hf/2-cy+1.3),m(z))}
 /* ---- circuit board: a and b are pixels of the drawing (a from front to back, b from left to right) ---- */
 {const I=new T.Group;k.scene.add(I);I.rotation.x=-PI/2;I.position.y=m(-14);const ip=(a,b)=>[(b-636)*.1168,-ZP+(a-153)*.1058],B=(o,a,b,z=0)=>{const [x,y]=ip(a,b);o.position.set(m(x),m(y),m(z));I.add(o);return o};
  const G1='#75797c',G2='#3d4145',G3='#a9acad';
  const pcb=k.box(m(94.8),m(125),m(1.6),mat('#565d61',{roughness:.7}));B(pcb,773,636,-.8);
  const bx=(a0,b0,a1,b1,h,c=G2)=>B(k.box(m((b1-b0)*.1168),m((a1-a0)*.1058),m(h),mat(c)),(a0+a1)/2,(b0+b1)/2,h/2),cy2=(a,b,d,h,c=G1)=>{const o=lathe([[d/2,0],[d/2,h-.4],[d/2-.4,h],[0,h]],mat(c),32);return B(o,a,b)};
  /* controls and lights at the front edge */
  for(const b of [333,497]){bx(205,b-43,290,b+43,9.5);}for(const b of [650,846,911])bx(178,b-19,248,b+19,5.5,'#2a2d30');
  /* capacitors, transformers, relay, coils, trimmer base */
  cy2(348,732,11,12);cy2(470,732,11,12);cy2(402,401,6.6,8);cy2(467,369,5.2,7);bx(440,840,606,991,1.2);cy2(523,915,17,17);bx(647,593,747,682,1);cy2(697,637,10,10);bx(200,693,285,770,1);cy2(242,731,8.6,9);bx(550,615,605,667,1);cy2(577,641,5.6,6);bx(1000,517,1055,569,1);cy2(1027,543,5.6,6);bx(637,848,693,896,1);cy2(665,872,5,6);bx(663,704,716,743,1);cy2(689,724,4.4,5.5);bx(1247,718,1297,758,1);cy2(1272,738,4.4,5.5);
  bx(988,302,1108,365,10);bx(1023,273,1071,394,12,G1);bx(1050,602,1194,710,12);bx(1092,573,1151,740,14,G1);bx(810,381,896,507,9);bx(819,527,891,559,2.4);
  for(const [a,b] of [[1072,813],[1024,879],[1084,944]]){const o=lathe([[0,-5.1],[3,-5.1],[3.3,-4.6],[2.7,-3.6],[2.7,3.6],[3.3,4.6],[3,5.1],[0,5.1]],mat(G1),28);o.rotation.x=PI/2;B(o,a,b,3.6)}
  for(const [a,b] of [[356,339],[378,524],[656,389],[410,806],[682,783],[829,814],[347,880]])bx(a-24,b-15,a+24,b+15,1.7,'#24272a');
  for(const [a,b] of [[256,259],[280,259],[313,253],[313,274],[313,296],[348,290],[385,290],[418,257],[418,295],[448,270],[480,277],[316,338],[396,332],[424,332],[418,361],[346,382],[346,404],[346,432],[307,432],[310,461],[334,461],[357,461],[310,493],[334,493],[334,525],[390,475],[424,448],[424,484],[424,517],[424,549],[463,413],[487,413],[487,445],[458,502],[485,502],[368,568],[415,575],[453,574],[490,554],[490,575],[415,596],[417,654],[441,654],[465,654],[613,388],[638,437],[674,437],[627,464],[651,464],[675,464],[627,497],[651,497],[675,497],[834,571],[871,571],[921,350],[957,350],[965,319],[1131,300],[1131,333],[1131,366],[1264,335],[1264,352],[1264,369],[1264,387],[1264,405],[1264,422],[1264,440],[1264,457],[1027,660],[1027,698],[1219,612],[1219,645],[1219,678],[1219,711],[1249,618],[1249,640],[1249,693],[783,712],[783,745],[783,777],[783,810],[783,843],[815,726],[815,748],[827,768],[869,780],[893,780],[869,815],[893,815],[952,745],[979,745],[952,779],[979,779],[809,870],[833,870],[545,703],[545,728],[545,786],[545,808],[606,738],[615,815],[672,829],[582,790],[455,804],[303,843],[303,879],[355,933],[379,933],[403,933],[406,887]])bx(a-13,b-8,a+13,b+8,.8,G3);
  /* trimmer for the 20 kHz call signal, test point */
  {const g=new T.Group;B(g,884,697);g.add(lathe([[5.7,0],[5.7,4.2],[5.2,4.6],[0,4.6]],mat(G2),36));const w=lathe([[3.4,4.5],[3.4,5.4],[0,5.4]],mat(G3),30);g.add(w);const s=k.box(m(5),m(.8),m(.1),dark());s.position.z=m(5.42);g.add(s);P('trim',g,5,{el:-.3});const h=new T.Group;B(h,893,850);h.add(lathe([[.8,0],[.8,4],[.5,4.4],[0,4.4]],nick(),16));h.add(k.box(m(2.6),m(2.6),m(.6),mat(G2)));P('trim',h,5,{el:-.3})}
  /* slide switches; the handle moves from front to back */
  const sw=(id,a,key)=>{const g=new T.Group;B(g,a,977);const c=k.box(m(7.6),m(17.3),m(6),mat('#9aa0a3',{metalness:.5,roughness:.45}));c.position.z=m(3);g.add(c);const s=k.box(m(3.4),m(7.4),m(.1),dark());s.position.z=m(6.05);g.add(s);const h=k.box(m(3),m(3.4),m(5),mat('#22262a'));h.position.z=m(8);g.add(h);const u=v=>h.position.y=m((v[key]?1:-1)*1.9);u({});k.screens.push(u);P(id,g,5,{el:-.3})};
  sw('compat',699,'s1');sw('twch',904,'s2');
  const jump=(id,b,key,d)=>{const g=new T.Group;B(g,1314,b);const q=k.box(m(2.5),m(7.7),m(2.5),mat('#26292c'));q.position.z=m(1.25);g.add(q);for(const j of [-1,0,1]){const p=k.box(m(.64),m(.64),m(8),gold());p.position.set(0,m(j*2.54),m(4));g.add(p)}const c=k.rbox(m(2.5),m(5),m(5),m(.25),mat('#4a5a7a',{roughness:.5}),m(.15));c.position.z=m(2.6);g.add(c);const u=v=>c.position.y=m(((v[key]??d)?-1:1)*1.27);u({});k.screens.push(u);P(id,g,4,{el:-.3})};
  jump('j8',606,'j8',0);jump('j7',650,'j7',0);jump('j6',693,'j6',1);
  const tx=(s,a,b,h,r=PI/2)=>{const e=k.text(s,{h:m(h),w:600,color:'#eef1f3'});e.rotation.z=r;B(e,a,b,.06)};
  for(const [n,b] of [['J8',585],['J7',629],['J6',672]]){tx('ON',1284,b,1.4);tx(n,1311,b,1.4);tx('OFF',1346,b,1.4)}
  tx('INTERCOM',703,909,1.6);tx('COMPATIBILITY',704,929,1.6);tx('CHANNEL',898,909,1.6);tx('TW INTERCOM',904,929,1.6);tx('C-C',648,1025,1.7);tx('TW',754,1025,1.7);tx('PIN 2',845,1025,1.7);tx('PIN 3',971,1025,1.7);tx('TP1',893,872,1.3);
  k.extra('cover',lid);k.extra('cover',I,1)}
}