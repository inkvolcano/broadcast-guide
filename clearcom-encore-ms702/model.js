/* Encore MS-702 main station, 3D model. 1 unit = 20 mm. 483 x 44 x 165 mm (datasheet).
   Positions are read straight off Clear-Com's line drawing (2000 px wide): 1814 px = 483 mm. Shapes and colours come from its photos. */
function buildMS702(k,id){const im=id=='ms802';
 const T=k.T,U=.05,S=.26626,m=v=>v*U,D=165,FT=3.2;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.75,metalness:.05,...o});
 const nick=()=>mat('#d3cec3',{metalness:.85,roughness:.3,side:T.DoubleSide}),zinc=()=>mat('#8d9496',{metalness:.72,roughness:.5,envMapIntensity:.7,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide});
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const F=k.group(null,0,0,0),R=k.group(null,0,0,-m(D));R.rotation.y=Math.PI;
 /* drawing pixels to mm on each side */
 const fp=(x,y)=>[(x-1000)*S,(705.5-y)*S],rp=(x,y)=>[(x-1000)*S,(915.5-y)*S],at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))};
 const txt=(p,q,s,x,y,h,c,o={})=>at(p,q,x,y,k.text(s,{h:m(h*(p==F?1.27:1.18)),w:700,color:c,...o}),o.z??.06),W='#f1f4f4',INK='#22262a';
 const line=(p,q,x1,y1,x2,y2,c,t=.5)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2);const o=k.box(m(Math.abs(a-d)+t),m(Math.abs(b-e)+t),m(.04),new T.MeshBasicMaterial({color:lin(c)}));o.castShadow=false;return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.03))};
 const slot=(sh,x,y,w,h,q)=>{const [a,b]=q(x,y),r=Math.min(w,h)/2,p=new T.Path,X=m(a),Y=m(b),l=m((w-h)/2),v=m((h-w)/2),rr=m(r);if(w>=h){p.absarc(X+l,Y,rr,-Math.PI/2,Math.PI/2);p.absarc(X-l,Y,rr,Math.PI/2,Math.PI*1.5)}else{p.absarc(X,Y+v,rr,0,Math.PI);p.absarc(X,Y-v,rr,Math.PI,Math.PI*2)}p.closePath();sh.holes.push(p)},hole=(sh,x,y,r,q)=>{const [a,b]=q(x,y),p=new T.Path;p.absarc(m(a),m(b),m(r),0,Math.PI*2);sh.holes.push(p)};

 /* ---- front panel, with real openings ---- */
 const V=[...[1542,1587,1633,1680,1726].flatMap(x=>[[x,672],[x,742.5]]),...[1517,1563,1610,1656,1703,1749].map(x=>[x,708])];
 {const w=241.5,h=22,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));for(const x of [127,1874])for(const y of [648,766])slot(sh,x,y,10.1,7,fp);
  V.forEach(([x,y])=>slot(sh,x,y,3.2,15.6,fp));for(const x of [554,1412])slot(sh,x,673,5.4,10.2,fp);for(const x of [697,1192])slot(sh,x,728,3.2,10.2,fp);
  hole(sh,411,703,10.4,fp);for(const x of [735,826,1065,1156])hole(sh,x,724,2.75,fp);
  const o=k.ext(sh,m(FT),mat('#2a374c',{roughness:.7,envMapIntensity:.2}),m(.25));o.position.z=-m(FT);F.add(o)}
 /* what is behind the openings */
 at(F,fp,1633,707,k.box(m(66),m(38),m(.6),mat('#17191b',{roughness:1})),-FT-1.2);
 for(const [x,w,h] of [[554,9,14],[1412,9,14],[697,7,14],[1192,7,14]])at(F,fp,x,x==554||x==1412?673:728,k.box(m(w),m(h),m(.4),dark()),-FT-2.6);

 /* ---- front texts ---- */
 {const t=(s,x,y,h=2.35)=>txt(F,fp,s,x,y,h,W);t('Panel Mic',287,646);t('Headset',410,646);t('Panel Mic',519,646);t('Headset',526,704);t('Announce',609,693);t('Party Line',609,759);t('Link (A + B)',609,775);t('Channel A',803,634);t('Channel B',1092,634);t('Volume',720,677);t('Volume',1174,677);t('Talk',946,684);t('Call',946,750);
  for(const [x,a] of [[684,'right'],[1204,'left']])['On','Off','Intrpt'].forEach((s,i)=>at(F,fp,x+(a=='right'?3:0),714+i*14.5,k.text(s,{h:m(2.2),w:700,color:W,align:a}),.06));
  t('Level',732,746);t('Program',718,763);t('Sidetone',827,746);t('Null',827,762);t('Sidetone',1070,746);t('Null',1070,762);t('Level',1158,746);t('Program',1177,763);t('Program',1291,634);t('Level',1291,720);t('Tone Alert',1291,772);t('Ch. A',1374,666,2.1);t('Ch. B',1374,688,2.1);t('Short',1349,706);t('On',1437,666,2.1);t('Off',1438,682,2.1);t('Speaker',1413,706);t('Remote Mic Kill',1414,772);if(im)[['2-Channel',736.3,18.6],['Main Station',752.8,22.5],['MS-802-IM',769,20.5]].forEach(([s,y,w])=>{const o=k.text(s,{h:m(3.6),w:'italic 600',color:W,align:'right'}),q=w*U/o.geometry.parameters.width;o.scale.x=Math.min(1,q);at(F,fp,1846.8,y,o,.06)});else t('MS-702',1800,768,2.6);
  for(const [a,b,c,d] of [[675,933,762,847],[964,1222,1051,1136]]){line(F,fp,a,634,c-2,634,W);line(F,fp,d+2,634,b,634,W);line(F,fp,a,634,a,647,W);line(F,fp,b,634,b,647,W)}}
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});

 /* microphone bushing with thread */
 {const g=new T.Group;at(F,fp,288,703,g);const th=[];for(let z=6.4;z>-9;z-=.7)th.push([5.9,z],[6.35,z-.35]);g.add(lathe([[12,0],[12,2.2],[11.2,3.4],[8.6,6.6],[6.6,7],...th],nick(),56));const c=k.cyl(m(6.2),m(.3),dark());c.position.z=-m(8.6);g.add(c);const j=lathe([[4.4,-8],[3.4,-7.6],[3.2,-8.2]],blk());g.add(j);P('panelmic',g)}
 /* headset: 4-pin male */
 {const g=new T.Group;at(F,fp,411,703,g);g.add(lathe([[12,0],[12,.9],[11.4,1.6],[10.2,1.6],[9.7,1.1],[9.6,.2]],nick(),56));g.add(lathe([[9.7,.9],[9.3,.7],[9.1,-11]],blk(),48));const c=k.cyl(m(9.4),m(.4),blk());c.position.z=-m(11);g.add(c);
  for(const [x,y] of [[-3.5,-.6],[3.5,-.6],[-1.9,-4.5],[1.9,-4.5]]){const q=lathe([[1.05,-10.6],[1.05,-3],[.6,-2],[0,-1.9]],nick(),18);q.position.x=m(x);q.position.y=m(y);g.add(q)}const kw=k.box(m(1.9),m(2.4),m(9),blk());kw.position.set(m(5.9),m(5.9),-m(5.6));kw.rotation.z=-.78;g.add(kw);P('headset',g)}
 /* slide switches: a round metal knob that moves up and down */
 const slide=(id,x,y,r,step,pos)=>{const g=new T.Group;at(F,fp,x,y,g);const n=new T.Group;n.add(lathe([[r,-2],[r,4.4],[r-.25,4.7],[0,4.7]],nick(),28));for(let i=-2;i<3;i++)if(r>2)k.put(n,k.box(m(Math.sqrt(r*r-(i*.8)**2)*1.7),m(.35),m(.1),'#4a5054'),0,m(i*.8),m(4.72));g.add(n);const f=s=>{n.position.y=m(pos(s)*step)};f({});k.screens.push(f);P(id,g,4.5)};
 slide('micsel',554,673,2.45,2.2,s=>s.mic=='panel'?1:-1);slide('spksw',1412,673,2.45,2.2,s=>s.spk?1:-1);
 for(const [c,x] of [['A',697],['B',1192]])slide('prog'+c,x,728,1.25,3.6,s=>({on:1,off:0,int:-1})[s.prog?.[c]||'off']);
 /* round buttons */
 const btn=(id,x,y,r,col)=>{const g=new T.Group;at(F,fp,x,y,g);const b=lathe([[r,0],[r,2],[r*.93,2.7],[r*.6,3.05],[0,3.15]],mat('#c3c9cc',{roughness:.4}),36);g.add(b);g.add(lathe([[r+.35,0],[r+.3,.25],[r,.25]],blk()));P(id,g,4.5,{press:1});const q=b.material;k.screens.push(s=>{const c=col?.(s);q.color.copy(lin(c||'#c3c9cc')).multiplyScalar(c?.7:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.75:0})};
 btn('announce',609,668,3.85);btn('link',609,737,3.85,s=>s.link&&'#ffa526');btn('tone',1291,745,3.85,s=>s.tone&&'#3f8dff');btn('rmk',1413,745,3.85);
 for(const [c,x] of [['A',883],['B',1008]]){btn('call'+c,x,750,4.75,s=>s.call?.[c]&&'#ff3426');
  /* talk: clear square cap over a white insert */
  const g=new T.Group;at(F,fp,x,682,g);g.add(k.rbox(m(16.6),m(16.6),m(1.2),m(1),blk(),m(.2)));const cap=k.rbox(m(14.6),m(14.6),m(7),m(1.1),mat('#cfd8e6',{roughness:.25,envMapIntensity:.4}),m(.9));k.put(g,cap,0,0,m(.6));const pad=k.rbox(m(11.2),m(11.2),m(.5),m(.8),mat('#eef1f6',{roughness:.5}),m(.15));k.put(g,pad,0,0,m(7.35));P('talk'+c,g,5,{press:1});
  const a=cap.material,b=pad.material;k.screens.push(s=>{const l=s.pwr==null?null:s.pwr?(s.talk?.[c]?'#ffd21c':'#3a78ff'):null;a.color.copy(lin(l||'#cfd8e6')).multiplyScalar(l?.4:.42);b.color.copy(lin(l||'#eef1f6')).multiplyScalar(l?.8:.55);b.emissive.copy(lin(l||'#000000'));b.emissiveIntensity=l?.8:0;a.emissive.copy(lin(l||'#000000'));a.emissiveIntensity=l?.25:0})}
 /* screwdriver controls */
 const trim=(p,q,id,x,y,r,z,c='#15181b',s='#050607')=>{const g=new T.Group;at(p,q,x,y,g);const c1=k.cyl(m(r*.96),m(.5),blk({color:lin(c).multiplyScalar(.6)}));c1.position.z=-m(z);g.add(c1);const w=k.box(m(r*1.7),m(r*.38),m(.1),s=='#050607'?dark():s);w.position.z=-m(z-.52);w.rotation.z=1.75;g.add(w);P(id,g,3.6)};
 trim(F,fp,'plevA',735,724,2.7,1.6);trim(F,fp,'sideA',826,724,2.7,1.6);trim(F,fp,'sideB',1065,724,2.7,1.6);trim(F,fp,'plevB',1156,724,2.7,1.6);
 /* knobs: black, notched skirt, white cap with a line */
 for(const [id,x] of [['volA',783],['volB',1112],['pgmvol',1291]]){const o=new T.Group;at(F,fp,x,675,o);const n=120,v=[],ix=[],pr=[[8.55,.6],[8.55,5],[8.2,8],[7.6,11.6],[7,12.2],[6.1,12.3]];
  pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+Math.PI/2,f=((i+n/12)%(n/6))/(n/6),d=j<4&&Math.abs(f-.5)<.1?.9:0;v.push(Math.cos(a)*m(r-d),Math.sin(a)*m(r-d),m(z))}});for(let j=0;j<pr.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();o.add(k.mesh(g,blk({color:lin('#1b1d1f').multiplyScalar(.6)})));o.add(lathe([[6.2,12.2],[6,12.7],[0,12.8]],mat('#e9e9e2',{roughness:.45}),48));const l=k.box(m(.55),m(5.6),m(.06),dark());l.position.set(m(.2),m(3.1),m(12.84));o.add(l);P(id,o,5,{turn:1})}
 /* short lights */
 for(const [c,y] of [['A',666],['B',688]]){const g=new T.Group;at(F,fp,1347,y,g);const b=lathe([[1.7,0],[1.6,.6],[1.1,1.2],[0,1.4]],mat('#7a1218',{roughness:.3,envMapIntensity:.4}),24);g.add(b);P('short'+c,g,4)}

 /* ---- case ---- */
 const CW=437.2,CH=43,zc=mt=>mt||zinc();
 {const t=1.2,b=(w,h,d,x,y,z,mt)=>k.put(k.scene,k.box(m(w),m(h),m(d),zc(mt)),m(x),m(y),m(z)),L=D-FT-1.4,mz=-FT-1.2-L/2;
  b(CW,t,L,0,CH/2-t/2,mz,mat('#6d7476',{metalness:.7,roughness:.65,envMapIntensity:.5,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}));b(CW,t,L,0,-CH/2+t/2,mz);
  /* sides with the two round holes seen in the photos */
  for(const s of [-1,1]){const sh=k.shape([[-L/2,-CH/2],[L/2,-CH/2],[L/2,CH/2-1],[-L/2,CH/2-1]].map(p=>p.map(m)));for(const z of [-26,56]){const p=new T.Path;p.absarc(m(z),m(-1.5),m(3),0,Math.PI*2);sh.holes.push(p)}const o=k.ext(sh,m(t),zinc(),0);o.rotation.y=s*Math.PI/2;o.position.set(m(s*(CW/2-t)),0,m(mz));if(s<0)o.position.x=-m(CW/2-t);k.scene.add(o);const bk=k.box(m(.5),m(12),m(L-20),dark());bk.position.set(m(s*(CW/2-9)),-m(1.5),m(mz));k.scene.add(bk);
   /* panel nuts */
   for(const y of [14,-14]){const n=k.cyl(m(4.2),m(3.6),nick(),{seg:6});n.position.set(m(s*(CW/2+4.6)),m(y),-m(FT+4.4));k.scene.add(n);const q=k.cyl(m(1.9),m(3.4),nick());q.position.set(m(s*(CW/2+4.6)),m(y),-m(FT+7.6));k.scene.add(q)}
   const fl=k.box(m(10),m(40),m(1),zinc());fl.position.set(m(s*(CW/2+5)),0,-m(FT+.8));k.scene.add(fl)}
  /* cover screws, eight as the manual says */
  for(const [x,z] of [[-205,-14],[-75,-14],[75,-14],[205,-14],[-205,-154],[-75,-154],[75,-154],[205,-154]]){const g=new T.Group;g.rotation.x=-Math.PI/2;g.position.set(m(x),m(CH/2),m(z));g.add(lathe([[2.6,0],[2.4,.6],[1.6,1],[0,1.05]],nick(),20));for(const a of [0,Math.PI/2]){const c=k.box(m(2.4),m(.45),m(.08),dark());c.position.z=m(1.06);c.rotation.z=a;g.add(c)}k.scene.add(g)}}
 /* ---- rear plate with openings ---- */
 const XL=[['lineA',566,915],['lineA',666,915.5],['lineA',767,915],['lineB',962,919],['lineB',1062,919.5],['lineB',1161,919],['pgmin',1331,914],['annc',1431,915]];
 {const w=CW/2-1.2,h=CH/2-1.2,sh=k.shape([[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>p.map(m)));XL.forEach(([,x,y])=>hole(sh,x,y,9.6,rp));for(const x of [462,848])slot(sh,x,940,8,4.6,rp);hole(sh,1241,937,3,rp);
  const [a,b]=rp(1714,941),p=new T.Path;[[-12.4,-2.9],[12.4,-2.9],[12.4,2.9],[-12.4,2.9]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p);
  const o=k.ext(sh,m(1.2),zinc(),0);o.position.z=-m(1.2);R.add(o);
  /* folded edge round the plate */
  for(const y of [1,-1])k.put(R,k.box(m(CW),m(1.2),m(3),zinc()),0,m(y*(CH/2-.6)),-m(1.5))}
 {const t=(s,x,y,h=2.1,o={})=>txt(R,rp,s,x,y,h,INK,o),l=(a,b,c,d)=>line(R,rp,a,b,c,d,INK,.35);
  t('Term',464,888);t('A',464,903);t('Off',446,965,1.9);t('On',485,965,1.9);t('Term',854,888);t('B',854,903);t('Off',836,965,1.9);t('On',875,965,1.9);
  for(const x of [435,823]){l(x,857,x+50,857);l(x,857,x,976);l(x,976,x+50,976)}l(500,848,725,848);l(975,848,1201,848);t('Output: 30V, 1.2A Continuous, 2A Peak',850,848,2);t('MS-702',222,987,2.1);
  t('Intercom Channel A',648,987,2.1);t('Intercom Channel B',1062,987,2.1);t('Intercom',1241,852,1.9);t('Wiring',1241,863,1.9);t('1 - Gnd',1241,875,1.6);t('2 - Pwr',1241,885,1.6);t('3 - Audio',1241,895,1.6);t('Tone',1241,912);t('Alert',1241,964);t('Volume',1241,978);t('Prgm Input',1329,987);t('Annc Out',1433,987);t('Relay',1545,877);t('Out',1545,891);t('Hot Mic/',1613,863);t('C-C IFB',1613,877);t('System',1613,891);
  ['Ring','Tip','Sleeve'].forEach((s,i)=>at(R,rp,1543,967+i*10.5,k.text(s,{h:m(1.9),w:700,color:INK,align:'right'}),.06));for(const [s,y] of [['N.C.',967],['N.O.',988]])at(R,rp,1572,y,k.text(s,{h:m(1.9),w:700,color:INK,align:'left'}),.06);l(1549,967,1562,967);l(1549,988,1562,988);l(1549,977.5,1562,977.5);['Ring-Ext.IFB','Tip-Audio','Sleeve-GND'].forEach((s,i)=>t(s,1621,967+i*10.5,1.6));
  ['Mom Talk A','Mom Talk B','Call On Talk A','Call On Talk B','Intrpt Annc','Intrpt Ext.IFB','Long Line A','Long Line B'].forEach((s,i)=>{const x=1678+i*10.3,q=k.text(s,{h:m(1.6),w:700,color:INK,align:'left'});q.rotation.z=.78;at(R,rp,x,897+i*3.2,q,.06);l(x,900+i*3.2,x,926)});t('Off',1777,925,1.7);t('(Default)',1785,935,1.7);t('On',1772,956,1.7)}
 const RP=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 /* power rocker and mains inlet */
 {const g=new T.Group;at(R,rp,237,910,g);g.add(k.rbox(m(13),m(22),m(1.6),m(1),blk(),m(.3)));const r=k.box(m(8.6),m(16),m(3.6),blk({color:lin('#26292c').multiplyScalar(.6)}));r.position.z=m(1.9);g.add(r);const tt=new T.Group;tt.position.z=m(3.75);const i=k.box(m(.5),m(3),m(.06),W);i.position.y=m(4.6);tt.add(i);const o=k.ring(m(1.5),m(1.05),m(.05),W);o.position.y=-m(4.6);tt.add(o);r.add(tt);tt.position.z=m(1.85);const f=s=>{r.rotation.x=(s.pwr===0?1:-1)*.2};f({});k.screens.push(f);RP('power',g)}
 {const g=new T.Group;at(R,rp,337,922,g);g.add(k.frame(m(20.4),m(28.6),m(2),m(2.2),m(.8),blk()));const w=[[-7.4,-11],[7.4,-11],[7.4,11],[-7.4,11]];k.put(g,k.box(m(17),m(25),m(.4),dark()),0,0,m(.1));const sh=k.shape([[-8.2,-12.4],[8.2,-12.4],[8.2,12.4],[-8.2,12.4]].map(p=>p.map(m))),p=new T.Path;[[-6.5,-10.6],[6.9,-10.6],[6.9,10.6],[-6.5,10.6],[-6.9,8],[-6.9,-8]].forEach(([x,y],i)=>i?p.lineTo(m(x),m(y)):p.moveTo(m(x),m(y)));p.closePath();sh.holes.push(p);const f=k.ext(sh,m(1.4),blk(),0);g.add(f);for(const [x,y] of [[1.8,6.6],[-1.8,.1],[1.8,-6.6]]){const q=k.box(m(4.2),m(1.5),m(1.2),nick());q.position.set(m(x),m(y),m(.6));g.add(q)}RP('ac',g)}
 /* termination switches */
 for(const [c,x] of [['A',462],['B',848]]){const g=new T.Group;at(R,rp,x,940,g);k.put(g,k.box(m(10),m(7),m(.4),dark()),0,0,-m(3.4));const n=lathe([[2.15,-3],[2.15,4.6],[1.9,4.9],[0,4.9]],nick(),26);g.add(n);for(let i=-2;i<3;i++){const b=k.box(m(.3),m(Math.sqrt(4.4-(i*.75)**2)*1.7),m(.08),'#4a5054');b.position.set(m(i*.75),0,m(4.92));n.add(b)}const f=s=>{n.position.x=m((s.term?.[c]??1)?1.6:-1.6)};f({});k.screens.push(f);RP('term'+c,g,4.5)}
 /* line connectors: black XLR sockets and their two screws */
 XL.forEach(([id,x,y])=>{const g=new T.Group;at(R,rp,x,y,g);const fe=id=='pgmin';g.add(lathe([[10.7,0],[10.7,.5],[10.3,1],[9.4,1],[9.1,.6],[9,-11]],blk(),48));const c=k.cyl(m(9.2),m(.4),blk());c.position.z=-m(11);g.add(c);
  if(fe){const f=k.cyl(m(7.7),m(10.6),blk({color:lin('#1d2023').multiplyScalar(.6)}));f.position.z=-m(10.8);g.add(f);for(const [a,b] of [[-3.7,.5],[3.7,.5],[0,-3.9]]){const r=lathe([[1.75,-.15],[1.6,.05],[1.15,.05],[1.1,-3]],mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide}),20);r.position.set(m(a),m(b),0);g.add(r);const h=k.cyl(m(1.15),m(.05),dark());h.position.set(m(a),m(b),-m(.17));g.add(h)}const kk=k.cyl(m(1.3),m(.06),dark());kk.position.set(0,m(4.6),-m(.18));g.add(kk)}
  else{for(const [a,b] of [[-3.5,.3],[3.5,.3],[0,-3.4]]){const q=lathe([[1.15,-10.6],[1.15,-2.6],[.65,-1.6],[0,-1.5]],nick(),18);q.position.set(m(a),m(b),0);g.add(q)}const kw=k.box(m(1.9),m(2.6),m(9.4),blk());kw.position.set(0,m(7.6),-m(5.4));g.add(kw)}
  for(const s of [-1,1]){const q=new T.Group;q.position.set(m(s*9.5),-m(s*11.9),0);q.add(lathe([[2.75,0],[2.75,.5],[1.9,.6],[0,.6]],mat('#e6e8e6',{roughness:.5}),28));const h=lathe([[1.7,.6],[1.5,1.5],[.8,1.6],[0,1.2]],nick(),20);q.add(h);g.add(q)}
  RP(id,g,5)});
 trim(R,rp,'tonevol',1241,937,2.9,.7,'#c9cdd0','#202428');
 /* jacks with hexagonal nuts */
 for(const [id,x] of [['relay',1545],['hotmic',1615]]){const g=new T.Group;at(R,rp,x,929,g);const n=k.cyl(m(7.5),m(2.6),nick(),{seg:6});g.add(n);g.add(lathe([[5.4,2.6],[5.4,3.8],[4.6,4],[4.4,3.4]],nick()));g.add(lathe([[4.6,3.7],[3.5,3.7],[3.3,2.8]],blk()));const c=k.cyl(m(3.4),m(.05),dark());c.position.z=m(2.75);g.add(c);RP(id,g,4.5)}
 /* option switches: off is up */
 {const g=new T.Group;at(R,rp,1714,941,g);const b=k.box(m(24.2),m(5.6),m(3),mat('#d5202a',{roughness:.5}));b.position.z=-m(2.4);g.add(b);for(let i=0;i<8;i++){const x=(i-3.5)*2.74,h=k.box(m(1.7),m(4.4),m(.06),mat('#7d0f16'));h.position.set(m(x),0,-m(.88));g.add(h);const n=k.box(m(1.6),m(2.2),m(1),mat('#f1f1ec',{roughness:.5}));n.position.set(m(x),m(1.05),-m(.5));g.add(n);const f=s=>{n.position.y=m(s.dip?.[i]?-1.05:1.05)};k.screens.push(f)}RP('options',g,4)}
}
