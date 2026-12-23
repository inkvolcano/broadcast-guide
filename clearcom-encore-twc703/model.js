/* Clear-Com Encore TWC-703 adapter, 3D model. 1 unit = 20 mm. Body 101 wide, 43.5 high, 118.7 deep; feet and connectors come on top.
   Positions are pixels of Clear-Com's square-on photos: front 0.0528 mm per pixel, rear 0.0572, top 0.071 (enlarged copies). z = 0 is the front edge of the roof.
   The inside follows the one photo on page 16 of the user guide: places are close, heights are estimates. */
function buildTWC(k){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,W=101,H=43.5,ZP=-1.7,ZR=-118.7,ZQ=-117;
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
 const fp=(x,y)=>[(x-977)*.0528,(431-y)*.0528],rp=(x,y)=>[(x/1.1+90-991)*.0572,(776-y/1.1-380)*.0572],WH='#f1f4f4';
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=4,x={})=>k.part(i,o,{zoom:z,...x});
 const txt=(p,q,s,x,y,h,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:WH,...o}),.07);
 /* text as wide as in the photo: a and b are the left and right pixel */
 const fit=(p,q,s,a,b,y,h,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,o),w=new T.Box3().setFromObject(e.children.length?e:e).getSize(new T.Vector3).x,to=m(Math.abs(q(b,0)[0]-q(a,0)[0]));if(w>0)e.scale.x*=to/w;return e};
 const seg=(p,q,x1,y1,x2,y2,t=.35)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2),o=k.box(m(Math.hypot(a-d,b-e)+t*.6),m(t),m(.04),new T.MeshBasicMaterial({color:lin(WH)}));o.castShadow=false;o.rotation.z=Math.atan2(e-b,d-a);return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.04))};
 const poly=(w,h)=>k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};

 /* Torx screw, seen from outside */
 const torx=(r=2.45,h=1.3)=>{const g=new T.Group;g.add(lathe([[r,0],[r,h*.45],[r*.8,h*.85],[r*.55,h],[r*.42,h]],mat('#b9b7b0',{metalness:.8,roughness:.32,side:T.DoubleSide}),30));const s=k.shape(Array.from({length:36},(_,i)=>{const a=i/36*PI*2,q=r*(.46+.09*Math.cos(6*a));return [m(q*Math.cos(a)),m(q*Math.sin(a))]}));const d=k.ext(s,m(.05),mat('#5a5a57',{metalness:.5}),0);d.position.z=m(h*.9);g.add(d);const e=k.cyl(m(r*1.12),m(.05),dark());g.add(e);return g};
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
  const lb=k.box(m(92.6),m(29.9),m(.12),mat('#2a3554',{roughness:1,envMapIntensity:.03,metalness:0}));at(top,tp,744,1401.5,lb,.06);
  {const [x0,y0]=tp(92,1191),[x1,y1]=tp(1396,1612);for(const [a,b,w,h] of [[(x0+x1)/2,y0,x1-x0,.16],[(x0+x1)/2,y1,x1-x0,.16],[x0,(y0+y1)/2,.16,y0-y1],[x1,(y0+y1)/2,.16,y0-y1]]){const e=k.box(m(w),m(h),m(.05),new T.MeshBasicMaterial({color:lin('#c5ccd8')}));e.castShadow=false;k.put(top,e,m(a),m(b),m(.13))}}
  const L=(s,a,b,y,h,o={})=>{const e=fit(top,tp,s,a,b,y,h,{w:600,...o});e.position.z=m(.24)};
  L('TWC-703',115,360,1353,2.6,{w:'italic 700'});L('TW',236,307,1502,2.4);L('Channel',560,732,1505,2.4);L('B',631,660,1560,2.4);L('Channel',928,1100,1505,2.4);L('A',1000,1032,1562,2.4);L('Power',1240,1370,1290,2.3);L('Short',1244,1355,1451,2.3);
  for(const [y,q] of [[1352,'#19e08f'],[1510,'#ff5a5a']]){const d=k.cyl(m(1.6),m(.05),new T.MeshBasicMaterial({color:lin(q)}));d.castShadow=false;at(top,tp,1298,y,d,.14)}
  lid.add(c);P('case',c,13,{el:.5})}
 /* ---- chassis: front, floor, back ---- */
 const wf=W-3.9,hf=H-2.8,cy=-.35;
 const XF=[348,858,1363],XY=472,RV=[[155,239],[535,703],[666,237],[1037,698],[1175,231],[1546,698]];
 {const sh=poly(wf,hf);for(const x of XF){const [a,b]=fp(x,XY);hole(sh,a,b-cy,11.6)}{const [a,b]=fp(1726,631);hole(sh,a,b-cy,2.8)}const o=uv(k.ext(sh,m(1.4),paint(),0));o.position.set(0,m(cy),-m(1.4));F.add(o);
  const f=uv(k.box(m(wf),m(1.4),m(ZP-ZQ-1),paint()));k.put(k.scene,f,0,-m(hf/2-cy-.7),m((ZP+ZQ)/2));
  const s=torx(2.3,2);s.rotation.x=PI/2;k.put(k.scene,s,m(6),-m(hf/2-cy),m(-69.7));
  const b=k.box(m(W-8),m(H-10),m(100),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));k.put(lid,b,0,0,m(-59))}
 for(const [x,y] of RV){const q=new T.Group;at(F,fp,x,y,q);q.add(lathe([[3.15,0],[3.15,.35],[2.7,.6],[1.75,.6]],mat('#dcdedc',{metalness:.35,roughness:.4,side:T.DoubleSide}),32));q.add(lathe([[1.8,.55],[1.7,1.1],[1.25,1.15],[1.05,.8],[1.05,-.5]],nick(),24));const d=k.cyl(m(1.05),m(.05),mat('#6d7072'));d.position.z=m(.2);q.add(d)}
 /* XLR connectors */
 const flange=()=>lathe([[12.15,0],[12.15,1.5],[11.8,2.1],[9.9,2.1],[9.7,1.6]],blk({color:lin('#1d2022').multiplyScalar(.5)}),64);
 const body=g=>{const o=lathe([[12,-1.5],[12,-17],[11.4,-18],[0,-18]],blk({color:lin('#1b1d1f').multiplyScalar(.6)}),48);g.add(o);for(const x of [-3.2,3.2,0]){const p=k.cyl(m(.55),m(5),gold());p.position.set(m(x),x?m(2):-m(3),-m(23));g.add(p)}};
 const slits=g=>{const a=(w,h,x,y,r)=>{const e=k.box(m(w),m(h),m(.5),satin());e.position.set(m(x),m(y),m(1.95));e.rotation.z=r;g.add(e)};a(3.9,.95,0,-9.75,0);a(.8,3.1,-8.3,5,-.45);a(.8,3.1,8.3,5,.45)};
 const wall=(g,d)=>{const wl=lathe([[9.75,1.7],[9.5,-d],[0,-d]],new T.MeshBasicMaterial({color:lin('#141618'),side:T.DoubleSide}),56);wl.castShadow=false;g.add(wl)};
 {const g=new T.Group;at(F,fp,XF[0],XY,g);g.add(flange());body(g);wall(g,13);slits(g);const cup=lathe([[8.1,-1],[8.1,-12],[0,-12]],new T.MeshBasicMaterial({color:lin('#0b0c0d'),side:T.DoubleSide}),48);cup.castShadow=false;g.add(cup);g.add(lathe([[9.6,-1],[8.1,-1]],blk(),48));
  for(const [a,b] of [[-4,.1],[4,.1],[0,-3.7]]){const p=lathe([[1.2,-12],[1.2,-1.6],[.8,-.7],[0,-.5]],mat('#a3a199',{metalness:.75,roughness:.35}),20);p.position.set(m(a),m(b),0);g.add(p)}
  const h=k.cyl(m(1.2),m(.05),dark());h.position.set(m(1.2),m(3.4),-m(11.9));g.add(h);const la=k.box(m(3.1),m(2.8),m(.6),satin());la.position.set(0,m(9.6),m(1.7));la.rotation.x=.25;g.add(la);P('tw',g,5)}
 const female=(id,x)=>{const g=new T.Group;at(F,fp,x,XY,g);g.add(flange());body(g);wall(g,13);slits(g);
  const s=k.shape(Array.from({length:49},(_,i)=>{const a=(140+i/48*260)*PI/180;return [m(7.9*Math.cos(a)),m(Math.min(5.6,7.9*Math.sin(a)))]})),e=k.ext(s,m(12.4),blk({color:lin('#24282b').multiplyScalar(.6)}),m(.3));e.position.z=-m(12);g.add(e);
  for(const [a,b,n] of [[-4.15,-.5,'2'],[4.15,-.5,'1'],[0,-4.2,'3']]){const c=lathe([[1.9,.5],[1.8,.95],[1.45,.95],[1.4,-2]],gold(),24);c.position.set(m(a),m(b),0);g.add(c);const h=k.cyl(m(1.45),m(.05),dark());h.position.set(m(a),m(b),m(.85));g.add(h);const t=k.text(n,{h:m(1.7),w:500,color:'#4a4f53'});t.position.set(m(a?a*1.32:0),m(b+(a?2.6:3.1)),m(.8));g.add(t)}
  const kk=k.cyl(m(1.5),m(.05),dark());kk.position.set(0,m(1.6),m(.72));g.add(kk);const sl=k.box(m(3.9),m(4),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));sl.position.set(0,m(7.9),m(.4));g.add(sl);
  const st=k.box(m(5.8),m(1.5),m(1.2),satin());st.position.set(0,m(11.3),m(2.6));g.add(st);const n2=k.box(m(4),m(2),m(.7),satin());n2.position.set(0,m(12.2),m(3.4));n2.rotation.x=.4;g.add(n2);
  const oval=(a,b)=>k.shape(Array.from({length:48},(_,i)=>{const t=i/48*PI*2,c=Math.cos(t),s=Math.sin(t);return [m(a*Math.sign(c)*Math.abs(c)**.75),m(b*Math.sign(s)*Math.abs(s)**.75)]})),tb=k.ext(oval(5.15,2.85),m(.9),satin(),m(.2));tb.position.set(0,m(14.7),m(3.7));g.add(tb);const fc=k.ext(oval(4.65,2.4),m(.05),mat('#77766f',{metalness:.6,roughness:.45}),0);fc.position.set(0,m(14.7),m(4.78));g.add(fc);const t=k.text('PUSH',{h:m(1.95),w:500,color:'#f4f2ec'});t.position.set(0,m(14),m(4.88));g.add(t);P(id,g,5)};
 female('chb',XF[1]);female('cha',XF[2]);
 /* light */
 {const g=new T.Group;at(F,fp,1726,631,g);const o=lathe([[2.6,-3],[2.6,.7],[2.3,1.6],[1.4,2.2],[0,2.4]],mat('#a9a9a8',{roughness:.3,envMapIntensity:.35}),32);g.add(o);const d=k.cyl(m(2.8),m(.1),dark());d.position.z=-m(1.6);g.add(d);P('led',g,3.4);const q=o.material;k.screens.push(s=>{const v=s.led,c=v=='g'?'#12c768':v=='r'?'#ff2f2a':0;q.color.copy(lin(c||'#a9a9a8')).multiplyScalar(c?.55:.5);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.6:0})}
 /* ---- rear ---- */
 {const sh=poly(wf,hf);for(const x of [465,1226.5]){const [a,b]=rp(x,298.5);rect(sh,a,b-cy,12.2,6.7)}{const [a,b]=rp(1752,396);hole(sh,a,b-cy,3.9)}const o=uv(k.ext(sh,m(1.4),paint(),0));o.position.set(0,m(cy),-m(1.4));R.add(o)}
 for(const x of [180,744,945,1510])at(R,rp,x,299,torx());
 const slide=(id,x,key)=>{const g=new T.Group;at(R,rp,x,298.5,g);const bk=k.box(m(13.6),m(8),m(.3),dark());bk.position.z=-m(4.2);g.add(bk);
  const fr=poly(13,7.5);rect(fr,0,0,11.8,6.3);const f=k.ext(fr,m(.5),mat('#8b98a4',{metalness:.5,roughness:.5}),0);f.position.z=-m(1.9);g.add(f);
  const s=new T.Group,q=(a,w,z,c)=>{const e=k.box(m(w),m(6),m(z+3.6),mat(c,{roughness:.55,envMapIntensity:.08}));e.position.set(m(a),0,m((z-3.6)/2));s.add(e)};q(-2.42,3.2,-.7,'#24282a');q(0,1.7,-1.8,'#0c0d0e');q(2.42,3.2,-.7,'#24282a');g.add(s);const u=v=>s.position.x=m((v[key]??1)?-2:2);u({});k.screens.push(u);
  const bx=k.box(m(16),m(8.5),m(6),mat('#5b4334'));bx.position.z=-m(7.5);g.add(bx);P(id,g,4)};
 slide('cta',465,'cta');slide('ctb',1226.5,'ctb');
 {const g=new T.Group;at(R,rp,1752,396,g);const n=k.cyl(m(5.9),m(1.8),nick(),{seg:6});n.rotation.z=.26;g.add(n);g.add(lathe([[4.9,1.7],[4.9,2.2],[3.6,2.3]],nick(),32));const pr=[[3.4,1.6]];for(let z=2;z<6;z+=.8)pr.push([3.75,z],[3.45,z+.4]);pr.push([3.6,6.2],[3.3,6.6],[2.75,6.6],[2.75,-6]);g.add(lathe(pr,nick(),36));const b=k.cyl(m(2.8),m(.1),dark());b.position.z=-m(5);g.add(b);const wl=lathe([[2.7,6.3],[2.7,-5]],new T.MeshBasicMaterial({color:lin('#1a1c1d'),side:T.DoubleSide}),30);wl.castShadow=false;g.add(wl);const p=lathe([[1.05,-5],[1.05,3.4],[.7,4],[0,4]],gold(),18);g.add(p);
  const sv=k.cyl(m(5),m(12),blk());sv.position.z=-m(18);g.add(sv);P('dc',g,4)}
 {const t=(...a)=>fit(R,rp,...a),l=(...a)=>seg(R,rp,...a);t('CALL TRANSLATION',587,1100,158,2.1);t('ON',303,363,423,1.65);t('OFF',556,636,423,1.65);t('CHANNEL A',318,615,499,2);t('ON',1068,1127,422,1.65);t('OFF',1320,1400,421,1.65);t('CHANNEL B',1080,1378,497,2);t('D.C. IN',1673,1842,247,2.05);t('30V',1683,1727,534,1.1);t('0.45A MAX',1752,1880,534,1.1);
  l(462,210,462,160);l(462,160,560,160);l(1128,158,1228,158);l(1228,158,1228,208);
  l(1730,531,1750,531,.14);for(const x of [1731,1738,1745])l(x,536,x+4,536,.14);
  /* plug symbol: middle contact to plus */
  const w=()=>new T.MeshBasicMaterial({color:lin(WH)}),q=(o,x,y)=>{o.castShadow=false;at(R,rp,x,y,o,.05)};q(k.cyl(m(.42),m(.04),w()),1647,515);q(k.ring(m(.95),m(.72),m(.04),w()),1647,515);l(1647,515,1647,548,.22);l(1647,550,1665,567,.22);l(1665,567,1647,586,.22);l(1647,586,1629,567,.22);l(1629,567,1647,550,.22);l(1640,567,1654,567,.3);l(1647,560,1647,574,.3)}
 /* rubber feet */
 for(const x of [-38.8,38.8])for(const z of [-12.1,-107.8]){const s=new T.CylinderGeometry(m(6.3)*Math.SQRT2,m(3.6)*Math.SQRT2,m(3.5),4,1);s.rotateY(PI/4);const g=s.toNonIndexed();g.computeVertexNormals();k.put(k.scene,k.mesh(g,blk()),m(x),-m(hf/2-cy+1.75),m(z))}
 /* ---- inside, seen with the lid off: x and y are pixels of the photo in the user guide, seen from the back ---- */
 {const I=new T.Group;k.scene.add(I);I.rotation.x=-PI/2;const Y0=-14.6;I.position.set(0,m(Y0),0);
  const ip=(x,y)=>[-(x-(447+.076*y+(1212-.068*y))/2)*90/(765-.144*y),69.7-(465-y)*.125];
  const B=(o,x,y,z=0)=>{const [a,b]=ip(x,y);o.position.set(m(a),m(b),m(z));I.add(o);return o};
  const pcb=k.box(m(90),m(73.5),m(1.6),mat('#17375c',{roughness:.5}));pcb.position.set(0,m(49.2),-m(.8));I.add(pcb);
  const cap=(x,y,r,h,top='#c9c7be',st='#17191b')=>{const g=new T.Group;const b=k.box(m(r*2.06),m(r*2.06),m(1.2),blk());b.position.z=m(.6);g.add(b);g.add(lathe([[r,1.2],[r,h-.5],[r-.5,h],[0,h]],mat('#c2c0b8',{metalness:.7,roughness:.35}),36));const d=k.cyl(m(r-.55),m(.05),mat(top,{metalness:.3,roughness:.5}));d.position.z=m(h);g.add(d);if(st){const s=k.plate(Array.from({length:13},(_,i)=>{const a=(-55+i/12*110)*PI/180;return [m((r-.6)*Math.cos(a)),m((r-.6)*Math.sin(a))]}),m(.05),mat(st),0);s.position.z=m(h+.04);g.add(s)}B(g,x,y)};
  cap(655,345,6.2,13,'#c9c7be',0);cap(898,280,6.2,13,'#c9c7be',0);cap(545,195,5,10);cap(655,240,4,10);cap(755,215,4,10);cap(1003,222,4,10);cap(1068,232,3.1,7,'#dcd8d4','#8c1f22');cap(1138,232,3.1,7,'#dcd8d4','#8c1f22');cap(1157,312,4,10);cap(1148,380,4,10);cap(1143,447,4,10);cap(1135,517,4,10);cap(1010,435,3.1,7);
  const box=(x,y,w,h,z,c)=>{const e=k.box(m(w),m(h),m(z),mat(c));B(e,x,y,z/2);return e};
  for(const [x,y] of [[825,205],[785,405],[788,580]]){box(x,y,7,6.5,6,'#e3e0d8');const e=k.box(m(4.6),m(3),m(.1),dark());B(e,x,y,6.05)}
  for(const [x,y] of [[1070,430],[1075,372],[1040,312],[940,357],[1067,522],[720,260]])box(x,y,2.6,1.6,1,'#cfcabd');
  for(const [x,y] of [[575,300],[575,325],[575,352],[1050,280],[1010,170],[775,360],[815,362]])box(x,y,2,2,1,'#15171a');
  {const w=lathe([[4.8,.1],[4.8,.4],[1.6,.4]],gold(),36);B(w,790,465);const s=torx(2.2,1.8);B(s,790,465,.4);
   const rs=lathe([[1.6,-4.5],[1.9,-4],[1.7,-2.5],[1.7,2.5],[1.9,4],[1.6,4.5],[0,4.5]],mat('#9fb0a0'),20);rs.rotation.x=PI/2;B(rs,493,130,2.2)}
  /* heat sink */
  {const g=new T.Group,al=()=>mat('#c4c6c6',{metalness:.55,roughness:.45}),X=47.4,b=k.box(m(1.6),m(35),m(18),al());b.position.set(m(X),0,m(11));g.add(b);for(const s of [-1,1])for(let i=0;i<5;i++){const f=k.box(m(17-i*.2),m(1.5),m(3),al());f.position.set(m(X-8),s*m(16.8),m(3.6+i*3.7));g.add(f)}const tr=k.box(m(4.6),m(16),m(15),mat('#2b2d30'));tr.position.set(m(X-3.2),0,m(9));g.add(tr);const sc=lathe([[3,0],[2.8,1.2],[1.6,1.9],[0,2]],nick(),24);sc.rotation.y=-PI/2;sc.position.set(m(X-5.6),0,m(12));g.add(sc);const [,y]=ip(0,375);g.position.y=m(y);I.add(g)}
  /* jumpers: three pins, a white cap on two of them */
  const jump=(id,x,y,hz,key)=>{const g=new T.Group;B(g,x,y);const inr=new T.Group;g.add(inr);if(hz)inr.rotation.z=PI/2;const b=k.box(m(2.6),m(7.6),m(2.4),mat('#e6e2d8'));b.position.z=m(1.2);inr.add(b);for(const j of [-1,0,1]){const p=k.box(m(.64),m(.64),m(6),gold());p.position.set(0,m(j*2.54),m(3));inr.add(p)}
   const c=new T.Group;c.add(k.rbox(m(3.1),m(5.2),m(4.4),m(.3),mat('#f0ede4',{roughness:.5}),m(.15)));const l=k.box(m(3.12),m(.35),m(.06),mat('#8d7d74'));l.position.z=m(4.56);c.add(l);c.position.z=m(2.3);inr.add(c);const u=s=>c.position.y=m((s[key]??(hz?0:1))?-1.27:1.27);u({});k.screens.push(u);
   P(id,g,6,{az:PI,el:-.25})};
  jump('j9',756,310,0,'j9');jump('j8',808,310,0,'j8');jump('j10',941,178,1,'j10');
  /* printing by the jumpers */
  const tx=(s,x,y,h,r)=>{const e=k.text(s,{h:m(h),w:600,color:'#e8ecef'});e.rotation.z=r;B(e,x,y,.08)};
  tx('J9',778,312,1.7,-PI/2);tx('J8',832,312,1.7,-PI/2);tx('J10',941,152,1.7,PI);tx('ON',758,262,1.7,-PI/2);tx('ON',812,262,1.7,-PI/2);tx('ON',932,200,1.8,PI)
  /* wires, twisted in pairs */
  const wire=(pts,c1,c2,n)=>{const cv=new T.CatmullRomCurve3(pts.map(([x,y,z])=>{const [a,b]=ip(x,y);return new T.Vector3(m(a),m(b),m(z))})),N=90,fr=cv.computeFrenetFrames(N,false);[c1,c2].forEach((c,j)=>{const q=Array.from({length:N+1},(_,i)=>{const p=cv.getPointAt(i/N),a=i/N*n*PI*2+j*PI;return p.addScaledVector(fr.normals[i],m(1)*Math.cos(a)).addScaledVector(fr.binormals[i],m(1)*Math.sin(a))});I.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q),160,m(.85),8),mat(c,{roughness:.45})))})};
  wire([[828,212,6],[770,185,13],[665,205,14],[620,300,15],[625,400,14],[700,490,12],[800,540,11],[930,565,10],[1060,575,9],[1105,690,10],[1130,740,14]],'#c01f22','#141516',4);
  wire([[785,405,6],[860,385,14],[960,400,12],[1025,470,11],[1015,560,10],[980,640,9],[968,750,12]],'#141516','#141516',4);
  wire([[788,580,6],[770,500,11],[690,465,12],[610,510,11],[595,590,10],[630,680,9],[640,750,12]],'#141516','#141516',4);
  k.extra('cover',lid);k.extra('cover',I,1)}
}