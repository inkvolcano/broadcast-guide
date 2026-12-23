/* EVS XT4K and XS4K, 6U servers. Scale: u = 0.02 units per mm.
   Sizes: dimension drawings in the XT4K and XS4K technical references 17.0, pages 4 and 5 (482.6 wide over the ears, 445 body, 265.9 high, 675 deep, 691.75 with the power supply handles).
   Rear panel: measured from the square-on drawing of the rear in the same manual (left part in px of that drawing, see at4). Its right side, GbE module and lower rows sit at the same places as on the XT-VIA drawing, so those keep the px of that drawing, see P. Front: measured from the square-on photo on page 1 of the same manuals.
   Connector shapes and finish: the drawings, and photos of the XT-VIA. */
window.K4model=(k,model)=>{
 const T=k.T,u=.02,ip=model.id!='sdi',da=model.id=='da',HH=132.95,ZF=336,ZE=282,ZR=-339;   // mm: half height, front edge, ears, rear edge
 const root=k.group(null,0,0,0);
 const grey=k.mat('#96989a',{roughness:.62,metalness:.1,envMapIntensity:.35}),sheet=k.mat('#7c8080',{roughness:.5,metalness:.3,envMapIntensity:.4}),blue=k.mat(model.s=='xs'?'#1c1c1c':'#0a1626',{roughness:.6,metalness:.15,envMapIntensity:.2}),blk=k.mat('#0b0c0d',{roughness:.6,metalness:.1,envMapIntensity:.2}),zinc=k.mat('#8f9294',{roughness:.5,metalness:.35,envMapIntensity:.5}),steel=k.mat('#9da2a4',{roughness:.3,metalness:.8,envMapIntensity:.8}),gold=k.mat('#a87719',{roughness:.3,metalness:.75}),dark=k.mat('#050506',{roughness:.7,metalness:0,envMapIntensity:.1});
 const rb=(w,h,d,r,m,b)=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([x,y,a])=>{for(let i=0;i<=6;i++){const t=(a+i*15)*Math.PI/180;p.push([x*(w/2-r)+Math.cos(t)*r,y*(h/2-r)+Math.sin(t)*r])}});return k.plate(p,d,m,b)};
 const box=(w,h,d,m,x,y,z,p=root)=>k.put(p,k.box(w*u,h*u,d*u,m),x*u,y*u,z*u);
 /* one mesh per finish, so that 60 connectors stay light */
 const merge=g=>{const out=new T.Group,by={};g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),keep=[];
  g.traverse(o=>{if(!o.isMesh)return;if(o.userData.ink){keep.push(o);return}const met=o.material.metalness>.5?1:0,b=by[met]??={p:[],n:[],c:[],m:o.material};const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)),P=q.attributes.position.array,N=q.attributes.normal.array,c=o.material.color;for(let i=0;i<P.length;i++){b.p.push(P[i]);b.n.push(N[i])}for(let i=0;i<P.length/3;i++)b.c.push(c.r,c.g,c.b)});
  for(const met in by){const b=by[met],q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(b.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));q.setAttribute('color',new T.Float32BufferAttribute(b.c,3));const m=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:met==1?.32:.6,metalness:met==1?.75:.1,envMapIntensity:met==1?.9:.3}));m.castShadow=m.receiveShadow=true;out.add(m)}
  for(const o of keep){const m=inv.clone().multiply(o.matrixWorld);out.add(o);m.decompose(o.position,o.quaternion,o.scale)}return out};
 const art=(w,h,px,draw,m={})=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),c.width,c.height);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*u,h*u),new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.1,envMapIntensity:.35,...m}));o.receiveShadow=true;return o};

 /* ---- chassis: open at the back ---- */
 const L=ZE-ZR,zc=(ZE+ZR)/2,B=445/2;
 {const s=1.6;k.part('case',box(445,s,L,sheet,0,HH-s/2,zc));k.part('case',box(445,s,L,sheet,0,-HH+s/2,zc));
  /* perforated sides: 203 to 584 mm from the rear edge, 20 mm from the top */
  const side=art(L,265.9,1552,(g,W,H)=>{const q=W/L;g.fillStyle='#84888a';g.fillRect(0,0,W,H);g.fillStyle='#17191a';const r=2.3*q,st=6.1*q;let j=0;for(let y=20*q+r;y<246*q;y+=st*.866,j++)for(let x=203*q+r+(j%2?st/2:0);x<584*q;x+=st){g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
  const lp=box(1.6,265.9,L,sheet,-B+.8,0,zc),rp=box(1.6,265.9,L,sheet,B-.8,0,zc);k.part('vents',lp);k.part('vents',rp);
  const F=k.face(root,'front',(-B-.15)*u,0,zc*u),R=k.face(root,'rear',(B+.15)*u,0,zc*u);k.part('vents',k.put(F,side,0,0,0),{zoom:17});const s2=side.clone();s2.material=side.material.clone();s2.geometry=side.geometry.clone();const uv=s2.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));k.part('vents',k.put(R,s2,0,0,0),{zoom:17})}

 /* ---- front ---- */
 {const F=k.group(root,0,0,0);
  /* rack ears with four holes each: 465 apart, 5.95 / 31.75 / 190.5 / 31.75 */
  for(const s of [-1,1]){const w=17.8,sh=k.shape([[-w/2,-HH],[w/2,-HH],[w/2,HH],[-w/2,HH]].map(p=>p.map(v=>v*u)));for(const y of [-127,-95.25,95.25,127]){const h=new T.Path;const a=3.3,b=1.7;h.absarc((s*(232.5-232.4)-b)*u,y*u,a*u,Math.PI/2,Math.PI*1.5);h.absarc((s*.1+b)*u,y*u,a*u,-Math.PI/2,Math.PI/2);sh.holes.push(h)}k.part('ears',k.put(F,k.ext(sh,2.5*u,grey,0),s*232.4*u,0,(ZE-2.5)*u),{zoom:12})}
  /* side handles: 54 deep, slot 26 x 209 mm */
  for(const s of [-1,1]){const D=54,p=[];const r=8;p.push([0,-HH],[D-r,-HH]);for(let i=1;i<=6;i++){const a=-90+i*15;p.push([D-r+Math.cos(a*Math.PI/180)*r,-HH+r+Math.sin(a*Math.PI/180)*r])}for(let i=0;i<=6;i++){const a=i*15;p.push([D-r+Math.cos(a*Math.PI/180)*r,HH-r+Math.sin(a*Math.PI/180)*r])}p.push([0,HH]);
   const sh=k.shape(p.map(q=>q.map(v=>v*u))),h=new T.Path,cx=(D-6.8-13)*u,R=13*u;h.absarc(cx,(HH-28-13)*u,R,0,Math.PI);h.absarc(cx,(-HH+30+13)*u,R,Math.PI,Math.PI*2);sh.holes.push(h);
   const m=k.ext(sh,7.5*u,grey,.012);m.rotation.y=-Math.PI/2;const g=new T.Group;g.add(m);k.part('handles',k.put(F,g,(s<0?-216:223.5)*u,0,ZE*u),{zoom:12,az:s*30})}
  /* door */
  const door=art(420,184,1680,(g,W,H)=>{const q=W/420,xs=model.s=='xs';g.fillStyle=xs?'#272727':'#0f1e34';g.fillRect(0,0,W,H);const X=mm=>(mm+210)*q,Y=mm=>(77.6-mm)*q;g.textBaseline='middle';g.textAlign='left';g.fillStyle='#e8eaec';g.font=`700 ${q*20}px "Barlow Semi Condensed",Arial`;g.fillText(xs?'XS':'XT',X(-184),Y(-79),q*29);g.strokeStyle='#22a6cc';g.lineWidth=q;g.beginPath();g.roundRect(X(-152.5),Y(-71.5),q*25,q*15,q*2.6);g.stroke();g.textAlign='center';g.font=`400 ${q*14}px "Barlow Semi Condensed",Arial`;g.fillText('4K',X(-140),Y(-79.6),q*19)},{roughness:.5,metalness:.2});
  const dg=new T.Group;k.put(dg,k.box(430*u,232*u,6*u,blue),0,10*u,-3.2*u);k.put(dg,door,0,(-14.4)*u,.02);k.part('door',k.put(F,dg,0,0,300*u),{zoom:15});
  /* vent row in the shadow of the top cover: only its middle shows in the photo of the XT4K */
  if(model.s!='xs')for(let i=0;i<14;i++)box(4,2.6,.6,dark,-45+i*6.9,100.4,300.2,F);
  /* top cover: its lower edge measured in EVS's front photo */
  const xs=model.s=='xs',edge=xs?[[-215.8,108],[-107,108],[-88,107.5],[-74,106.5],[-58,103],[-46,98.5],[-38,95],[-32,93],[36,93],[42,95],[50,98.5],[62,103],[78,106.5],[92,107.5],[111,108],[215.8,108]]:Array.from({length:25},(_,i)=>{const x=-215.8+i*431.6/24;return[x,102-17.3*(x/215.8)**2]});
  const tc=k.plate([[215.8,HH-.5],[-215.8,HH-.5],...edge].map(p=>p.map(v=>v*u)),24*u,grey,.03);k.part('door',k.put(F,tc,0,0,305*u));box(431.6,2,24,grey,0,HH-1.2,294,F);
  /* bar along the bottom */
  const br=k.cyl(11.5*u,431*u,blue,{seg:40});br.rotation.y=Math.PI/2;br.position.x=-215.5*u;const bg=new T.Group;bg.add(br);k.put(bg,k.box(431*u,21*u,20*u,k.mat('#0b0c0f',{roughness:.9,metalness:0,envMapIntensity:.05})),0,-1.5*u,-10*u);k.part('door',k.put(F,bg,0,-119*u,318*u));
  /* power switch */
  const pw=new T.Group;pw.add(rb(22*u,30*u,2.5*u,2*u,blk,.006));const rk=rb(16*u,24*u,6*u,1.5*u,k.mat('#141517',{roughness:.4}),.012);const rg=new T.Group;rg.add(rk);k.put(rg,k.ring(2.2*u,1.5*u,.004,'#e9ebeb'),0,6.5*u,6*u);k.put(rg,k.box(1*u,4.6*u,.004,'#e9ebeb'),0,-6.5*u,6*u);rg.rotation.x=.12;k.put(pw,rg,0,0,2*u);k.part('power',k.put(F,pw,190.5*u,-71*u,300*u+.022),{zoom:7})}

 box(441,262,2,sheet,0,0,ZR+32);
 /* ---- rear: px of the drawing on page 43 ---- */
 const RZ=-(ZR+24),R=k.face(root,'right',0,0,-RZ*u),P=(x,y)=>[(x-896.5)*.2858,(617.5-y)*.2919];   // panel sits 24 mm inside the edge
 const at=(o,x,y,z=0)=>{const [a,b]=P(x,y);return k.put(R,o,a*u,b*u,z*u)};
 const rect=(x0,y0,x1,y1)=>[(x1-x0)*.2858,(y1-y0)*.2919,(x0+x1)/2,(y0+y1)/2];
 const BL='#16307f',OR='#c24c0e',GR='#0a5c33',PL='#a4a8a8';
 const pen=(g,x0,y0,q)=>{const X=x=>(x-x0)*q,Y=y=>(y-y0)*q*1.0213;return {r:(a,b,c,d,f)=>{g.fillStyle=f;g.fillRect(X(a),Y(b),(c-a)*q,(d-b)*q*1.0213)},b:(a,b,c,d,w=1.6)=>{g.strokeStyle='#0a0a0a';g.lineWidth=w*q;g.strokeRect(X(a),Y(b),(c-a)*q,(d-b)*q*1.0213)},t:(s,x,y,h=13,f='#0a0a0a',al='center',w=600)=>{g.font=`${w} ${h*q*1.18}px "Barlow Semi Condensed","Arial Narrow",Arial`;g.fillStyle=f;g.textAlign=al;g.textBaseline='middle';g.fillText(s,X(x),Y(y)+q,String(s).length*h*q*.54+4)},v:(s,x,y,d)=>{g.save();g.translate(X(x),Y(y));g.rotate(d*Math.PI/2);g.font=`600 ${12*q}px "Barlow Semi Condensed",Arial`;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0);g.restore()},c:(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(X(x),Y(y),r*q,0,7);g.fill()}}};
 /* px of the 4K drawing (2559 x 1819) */
 const VX=x=>896.5+(x-1279.5)*.6085,VY=y=>617.5+(y-862.5)*.6085,at4=(o,x,y,z)=>at(o,VX(x),VY(y),z);
 const MY=[172,320,468,615],SP=116.2;   // tops of the codec modules; connector pitch of the SDI panel
 {const [w,h,cx,cy]=rect(118,162,1053,1073);
  const pl=art(w,h,2600,(g,W,H)=>{const q=W/1536.6,d=pen(g,0,114,q),K='#0a0a0a';g.fillStyle=PL;g.fillRect(0,0,W,H);
   for(const y of [795,1003])d.r(0,y,1536,y+1.6,'#8b8f90');
   g.strokeStyle='#7f8384';g.lineWidth=1.4*q;for(const [x,y] of [[14,211],[14,481],[14,721],[1518,211],[1518,481],[1518,721],[14,929],[1518,929],[14,1077],[1518,1077],[14,1287],[1518,1287],[14,1497]]){g.beginPath();g.roundRect((x-8)*q,(y-114-16)*q*1.0213,16*q,33*q,8*q);g.stroke()}
   const HD=[['HD-7 / UHD-4','HD-1 / UHD-1','HD-8','HD-2'],['HD-5 / UHD-3','HD-3 / UHD-2','HD-6','HD-4'],['HD-3 / UHD-2','HD-5 / UHD-3','HD-4','HD-6'],['HD-1 / UHD-1','UHD-4','HD-2','']];
   MY.forEach((y,n)=>{const b=y+144,h=y+23,x1=ip?808:55+SP*8;d.r(32,y-1,x1,b+2,K);d.r(35,y+1,52,b,OR);d.v('CODEC '+(n+1),43.5,(y+b)/2,-1);
    if(ip){d.r(166,h,285,b,BL);d.r(407,h,529,b,BL);for(const [a,c] of [[55,284],[287,528]]){d.r(a,y+1,c,h,'#fff');d.r(c,y,c+3,b,K)}d.t('IN',106,y+13,19);d.t('A',166,y+12,21,OR);d.t('OUT',227,y+13,19);d.t('IN',347,y+13,19);d.t('B',407,y+12,21,OR);d.t('OUT',467,y+13,19);
     for(const [a,c,l] of [[532,667,'C'],[670,806,'D']]){d.r((a+c)/2+4,h,c,b,BL);d.r(a,y+1,c,h,'#fff');d.r(c,y,c+3,b,K);d.t('SFP',a+56,y+13,19);d.t(l,a+86,y+12,21,OR);d.c(c-3,y+79,6,'#a8d03a')}
     HD[n].forEach((t,i)=>t&&d.t(t,[111,226,347,468][i],y+32,12.5,'#fff'))}
    else for(let i=0;i<4;i++){const a=55+i*SP*2;d.r(a+SP,h,a+SP*2,b,BL);d.r(a,y+1,a+SP*2-3,h,'#fff');d.r(a+SP-1,h,a+SP+1,b,'#d8dada');d.r(a+SP*2-3,y,a+SP*2,b,K);d.t('IN',a+56,y+13,19);d.t('ABCD'[i],a+SP,y+12,21,OR);d.t('OUT',a+SP+58,y+13,19)}});
   d.r(995,171,1504,317,K);d.r(998,174,1501,196,'#fff');d.t('UHD MONITORING',1248,186,17);d.r(998,196,1501,314,GR);for(let i=0;i<4;i++){if(i)d.r(1009+i*120.4,196,1011+i*120.4,314,'#063');d.t(i+1,1026+i*120.4,213,18)}
   d.r(32,800,1503,822,BL);d.b(32,800,1503,998,2.5);g.strokeStyle=BL;g.lineWidth=2.6*q;g.strokeRect(32*q,(800-114)*q*1.0213,1471*q,198*q*1.0213);d.r(767,800,769,998,BL);d.t('DIGITAL AUDIO INPUTS',400,811.5,19,'#fff');d.t('DIGITAL AUDIO OUTPUTS',1142,811.5,19,'#fff');
   if(da)[[215,'1/2  3/4  5/6  7/8'],[570,'9/10  11/12  13/14  15/16'],[922,'1/2  3/4  5/6  7/8'],[1275,'9/10  11/12  13/14  15/16']].forEach(([x,t])=>d.t(t,x,853,18));
   else for(const o of [0,717])['1/2','3/4','5/6','7/8','9/10','11/12','13/14','15/16'].forEach((t,i)=>d.t(t,o+[98,186,277,365,457,545,636,722][i],i%2?891:939,19));
   const bx=(x0,y0,x1,y1,f,t,tx)=>{d.r(x0,y0,x1,y1,f);d.r(x0+3,y0+(f==K?23:24),x1-3,y1-3,PL);d.t(t,tx||(x0+x1)/2,y0+12.5,19,'#fff')};
   bx(32,1017,299,1141,BL,'XNet[2]',165);d.t('IN',63,1055,19);d.t('OUT',177,1055,19);
   d.r(303,1017,398,1141,BL);d.t('LOOP',350,1029.5,19,'#fff');g.save();g.beginPath();g.rect(306*q,(1042-114)*q*1.0213,89*q,97*q*1.0213);g.clip();g.fillStyle='#e8eaea';g.fillRect(300*q,900*q,100*q,160*q);g.strokeStyle=BL;g.lineWidth=7*q;for(let i=-8;i<14;i++){g.beginPath();g.moveTo((300+i*13)*q,(1041-114)*q*1.02);g.lineTo((400+i*13)*q,(1141-114)*q*1.02);g.stroke()}g.restore();
   bx(403,1017,1140,1141,BL,'MULTIVIEWER',773);d.r(890,1041,892,1141,BL);['O1','O2','O3','O4'].forEach((t,i)=>d.t(t,[422,542,662,782][i],1055,19));d.t('I1',907,1055,19);d.t('I2',1028,1055,19);
   bx(1148,1017,1500,1262,BL,'MADI',1324);d.t('I1',1193,1063,19);d.t('I2',1347,1063,19);d.t('O1',1193,1166,19);d.t('O2',1347,1166,19);
   d.r(32,1147,455,1170,K);d.t('RS422 (CONTROL)',244,1159,19,'#fff');d.r(32,1147,34,1359,K);d.r(454,1147,456,1267,K);d.r(454,1265,859,1267,K);d.r(857,1265,859,1409,K);
   bx(461,1147,859,1259,K,'GPI',660);bx(864,1147,1141,1259,K,'RS232',1003);
   [[64,1184,1],[272,1184,2],[66,1285,3],[272,1285,4],[478,1285,5],[685,1285,6]].forEach(([x,y,n])=>d.t(n,x,y,19));
   d.r(864,1265,1500,1267,K);for(const x of [864,1144,1498])d.r(x,1265,x+2,1409,K);d.r(1041,1350,1043,1409,K);d.t('1',911,1372,19);d.t('2',1001,1372,19);d.t('VGA',1249,1372,19);d.t('KEYBOARD',1424,1372,19);
   [[524,858,'RS422 (CONTROL)'],[866,1040,'PC LAN'],[1046,1141,'EVS LNK'],[1149,1500,'CONSOLE']].forEach(([a,b,t])=>{d.r(a,1385,b,1409,K);d.t(t,(a+b)/2,1397.5,19,'#fff')});
   bx(32,1368,369,1592,K,'TIMECODE',200);bx(376,1368,517,1592,K,'REF VIDEO',446);d.t('IN',177,1410,19);d.t('OUT',343,1410,19);d.t('IN',491,1414,19);d.t('OUT',405,1570,19)});
  k.put(R,k.box(w*u,h*u,2*u,sheet),(cx-896.5)*.2858*u,(617.5-cy)*.2919*u,-1.1*u);at(pl,cx,cy,.05);}

 /* connectors */
 const bnc=(m,hx=m)=>{const g=new T.Group;g.add(k.cyl(9.2*u,1.6*u,hx,{seg:6}));g.add(k.cyl(7.4*u,3*u,m));g.add(k.tube(5.6*u,5.6*u,4.4*u,14.5*u,m));k.put(g,k.cyl(4.4*u,.2*u,'#e6dcc4'),0,0,7*u);k.put(g,k.cyl(2.2*u,4*u,'#efe9da'),0,0,7*u);k.put(g,k.cyl(.8*u,5*u,dark),0,0,7*u);for(const s of [-1,1])k.put(g,k.cyl(1*u,2.2*u,m,{seg:12}),s*5.4*u,0,9.6*u).rotation.y=s*Math.PI/2;return merge(g)};
 const sfp=scr=>{const g=new T.Group;g.add(k.frame(15.6*u,11.2*u,3*u,1.1*u,.4*u,steel));g.add(k.box(13.6*u,9.4*u,.2*u,dark));if(scr){k.put(g,k.ring(3.6*u,2*u,2*u,steel),0,-10.6*u,0);k.put(g,k.cyl(2*u,.3*u,dark),0,-10.6*u,0)}return merge(g)};
 const ds=(n,W,male,rows=2)=>{const g=new T.Group,h=10,s=1.5,q=(w,hh)=>[[-w/2,hh/2],[-w/2+s,-hh/2],[w/2-s,-hh/2],[w/2,hh/2]].map(p=>p.map(v=>v*u));g.add(rb((W+13)*u,11*u,1*u,2*u,steel,.004));g.add(k.plate(q(W,h),5*u,steel,.012));k.put(g,k.plate(q(W-1.8,h-1.8),.4*u,male?'#3a3d40':'#101113',0),0,0,4.8*u);let i=0;const c=rows==3?[5,5,5]:[Math.ceil(n/2),Math.floor(n/2)];c.forEach((m,r)=>{for(let j=0;j<m;j++)k.put(g,k.cyl(.62*u,(male?1.6:.15)*u,male?gold:dark,{seg:8}),((j-(m-1)/2)*(rows==3?2.3:2.77)+(rows==3&&r==1?.8:0))*u,(rows==3?(1-r)*2.3:(r?-1.5:1.5))*u,5.15*u)});for(const x of [-1,1])k.put(g,k.cyl(2.6*u,4.6*u,steel,{seg:6}),x*(W/2+4.6)*u,0,0);return merge(g)};
 const rj=()=>{const g=new T.Group;g.add(k.frame(15.6*u,14*u,2.5*u,1.6*u,.6*u,steel));g.add(k.box(12.6*u,11*u,.2*u,dark));for(let i=0;i<8;i++)k.put(g,k.box(.5*u,2.6*u,.2*u,gold),(i-3.5)*1.1*u,3.4*u,.25*u);return merge(g)};
 const xlr=(male,r=12.6)=>{const g=new T.Group;g.add(k.ring(r*u,(r-1.7)*u,2.4*u,steel));g.add(k.cyl((r-1.6)*u,.3*u,'#121314'));if(male){k.put(g,k.ring((r-1.7)*u,(r-3)*u,1.4*u,'#0a0a0b'),0,0,0)}else{k.put(g,k.cyl((r-3.2)*u,2*u,'#1d1f21'),0,0,.2*u);k.put(g,rb(9*u,6*u,3*u,1*u,steel,.006),0,(r+.6)*u,0)}for(const a of male?[150,30,270]:[150,30,270]){const t=a*Math.PI/180;k.put(g,k.cyl(1.2*u,(male?4:.2)*u,male?gold:dark,{seg:14}),Math.cos(t)*5*u,(Math.sin(t)*5+.6)*u,(male?.3:2.2)*u)}for(const s of [-1,1])k.put(g,k.cyl(2.6*u,.9*u,steel,{seg:18}),s*r*.8*u,-s*r*.95*u,0);return merge(g)};
 for(let i=0;i<4;i++)k.part('mon',at4(bnc(gold,steel),1070+120.4*i,258),{zoom:8});
 MY.forEach((y0,n)=>{const y=y0+87.5,o=n>1?2:0;
  if(ip){[['ina',108],['outa',229],['inb',349],['outb',469]].forEach(([c,x])=>k.part(c,at4(bnc(gold,steel),x+o,y),{zoom:9}));for(const x of [603,733])k.part('sfpcd',at4(sfp(1),x,y0+61),{zoom:9})}
  else ['ina','outa','inb','outb','sdicd','sdicd','sdicd','sdicd'].forEach((c,i)=>k.part(c,at4(bnc(gold,i<4?gold:steel),55+SP*(i+.5),y),{zoom:9}))});
 if(da)[[239,0],[592,0],[946,1],[1300,1]].forEach(([x,q])=>k.part(q?'daout':'dain',at4(ds(15,26,q),x,926),{zoom:8}));
 else for(const o of [0,717])[98,186,276,363,455,543,634,722].forEach((x,i)=>k.part(o?'aesout':'aesin',at4(bnc(steel),x+o,i%2?945:877),{zoom:8}));
 [[110,'xnetin'],[231,'xnetout'],[348,'loop'],[470,'mvout'],[590,'mvout'],[709,'mvout'],[832,'mvout'],[951,'mvin'],[1072,'mvin']].forEach(([x,id])=>k.part(id,at4(bnc(steel),x,1091),{zoom:7}));
 for(const [x,y,id] of [[1249,1105,'madiin'],[1402,1105,'madiin'],[1249,1205,'madiout'],[1402,1205,'madiout']])k.part(id,at4(bnc(steel),x,y),{zoom:7});
 [[143,1215,'rs1'],[350,1215,'rs'],[143,1316,'rs'],[350,1316,'rs'],[556,1316,'rs'],[763,1316,'rs']].forEach(([x,y,id])=>k.part(id,at4(ds(9,18.5,0),x,y),{zoom:7}));
 k.part('gpi',at4(ds(25,40,1),663,1215),{zoom:7});k.part('rs232',at4(ds(9,18.5,1),1002,1215),{zoom:7});
 k.part('pclan',at4(rj(),921,1316),{zoom:7});k.part('pclan',at4(rj(),1004,1316),{zoom:7});k.part('evslnk',at4(rj(),1087,1316),{zoom:7});
 k.part('vga',at4(ds(15,18.5,0,3),1249,1316),{zoom:7});
 {const g=new T.Group;g.add(k.frame(15*u,7.4*u,2.4*u,1*u,.4*u,steel));g.add(k.box(13*u,5.6*u,.2*u,dark));k.put(g,k.box(11*u,1.8*u,1.4*u,'#33373a'),0,1.2*u,.2*u);k.part('usb',at4(merge(g),1424,1333),{zoom:7})}
 k.part('tcin',at4(xlr(0),124,1493),{zoom:7});k.part('tcout',at4(xlr(1),286,1493),{zoom:7});k.part('refin',at4(bnc(steel),426,1442),{zoom:7});k.part('refout',at4(bnc(steel),467,1540),{zoom:7});
 {/* GbE module, slightly in front of the panel */
  const [w,h,cx,cy]=rect(463,968,1033,1065),pl=art(w,h,1700,(g,W,H)=>{const q=W/570,d=pen(g,463,968,q);g.fillStyle='#9da1a1';g.fillRect(0,0,W,H);for(const [x0,x1] of [[468,628],[766,1028]])for(let j=0;j<4;j++)for(let i=0;i<20;i++){const x=x0+8+i*14.6+(j%2?7.3:0),y=977+j*13;if(x>x1-6)continue;if(Math.hypot(x-540,y-991)<20||(x>505&&x<575&&j>1)||(x>640&&x<766)||(x>828&&x<985&&j>0)||(x>985&&j>1))continue;d.c(x,y,5.6,'#141516')}
   d.r(463,1050,1033,1065,'#141516');d.t('SD Card',567,1057.5,12.5,'#fff');d.t('1GbE',698,1057.5,12.5,'#fff');d.t('10GbE',922,1057.5,12.5,'#fff');d.r(628,968,630,1050,'#0a0a0a');d.r(801,968,803,1050,'#0a0a0a');d.t('1GbE-1',668,983);d.t('1GbE-2',730,983);d.r(832,990,888,1004,'#9da1a1');d.r(916,990,972,1004,'#9da1a1');d.t('SFP+ 1',859,997);d.t('SFP+ 2',943,997);d.b(464,969,1032,1064)});
  at(k.box((587)*.2858*u,h*u,2*u,sheet),748,cy,1);at(pl,cx,cy,2.05);
  for(const x of [453,1040]){const g=new T.Group;g.add(k.cyl(4.4*u,8*u,steel,{seg:28}));at(merge(g),x,1002,1)}
  {const g=new T.Group;g.add(k.box(31*u,3.4*u,.6*u,dark));k.put(g,k.box(27*u,1.2*u,1.6*u,'#33373a'),0,-.4*u,0);k.part('sd',at(merge(g),567,1037,2.1),{zoom:7})}
  at(merge((()=>{const g=new T.Group;g.add(k.ring(4.6*u,3*u,1.4*u,steel));g.add(k.cyl(3*u,.2*u,dark));return g})()),540,991,2.1);
  for(const x of [668,730])k.part('gbe1',at(rj(),x,1019,2.1),{zoom:7});for(const x of [859,943])k.part('gbe10',at(sfp(0),x,1025,2.1),{zoom:7})}

 /* right side: label plate, audio, disk array */
 {const [w,h,cx,cy]=rect(1077,162,1675,432);k.put(R,k.box(w*u,h*u,2*u,sheet),(cx-896.5)*.2858*u,(617.5-cy)*.2919*u,3*u);
  const q0=rect(1101,177,1652,423),pl=art(q0[0],q0[1],1500,(g,W,H)=>{const q=W/551,d=pen(g,1101,177,q);g.fillStyle='#a8acac';g.fillRect(0,0,W,H);d.b(1102,178,1651,297);d.r(1320,178,1322,297,'#0a0a0a');d.r(1549,178,1551,297,'#0a0a0a');d.t('www.evs.com',1262,190,9);d.t('MADE IN BELGIUM',1262,204,8);d.t('PN:',1198,237);d.t('SN:',1198,264);d.b(1210,226,1312,250,1.2);d.b(1210,253,1312,277,1.2);d.t('CAUTION',1329,190,14,'#0a0a0a','left');d.t('This apparatus must be earthed.',1545,193,8.6,'#0a0a0a','right');['Do not block ventilation slots. To prevent electric shocks,','do not remove the back panel. Turn power off before','connecting peripheral equipment or circuit boards.'].forEach((t,i)=>d.t(t,1436,204.5+i*10.8,6.9));d.r(1322,238,1549,249,'#0a0a0a');d.t('SAS-HDX',1435,243.5,11,'#fff');d.t('SPECIFICATIONS',1600,205,12);['VAC 115-240v +/-10%','Ia= 8 - 4A','F= 47 - 60 Hz','T= 10 - 45\u00b0C'].forEach((t,i)=>d.t(t,1556,225+i*15,8.5,'#0a0a0a','left'));d.r(1101,298,1652,312,'#0a0a0a');d.t('AUDIO MONITORING OUTPUTS',1430,305,13,'#fff');d.b(1102,298,1651,422);d.r(1209,312,1211,422,'#0a0a0a');[1,2,3,4].forEach((n,i)=>d.t(n,1309+110*i,326))});at(pl,q0[2],q0[3],5.1);
  [1265,1374,1484,1596].forEach(x=>k.part('audmon',at(xlr(1),x,365,5.1),{zoom:8}));
  const g=new T.Group;g.add(k.frame(22*u,9.4*u,2.4*u,1*u,.5*u,steel));g.add(k.box(20*u,7.4*u,.2*u,dark));k.put(g,k.box(16*u,1.6*u,1.4*u,'#26292b'),0,0,.2*u);for(const s of [-1,1])k.put(g,k.cyl(2.6*u,3*u,steel,{seg:20}),s*18.6*u,1.2*u,0);k.part('sas',at(merge(g),1434,269,5.1),{zoom:7})}
 /* two power supplies: drawn 304 px apart */
 at(k.box(618*.2858*u,640*.2919*u,2*u,sheet),1366,753,-2);
 for(const dy of [0,304]){const y0=463+dy,y1=768+dy-3,[w,h,cx,cy]=rect(1098,y0,1638,y1),g=new T.Group,o=(m,x,y,z=0)=>{const [a,b]=P(x,y+dy),[c,e]=P(cx,cy);return k.put(g,m,(a-c)*u,(b-e)*u,z*u)};
  /* plate with a round opening for the fan */
  const sh=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*u))),ho=new T.Path,[fx,fy]=P(1292,617+dy),[c0,c1]=P(cx,cy);ho.absarc((fx-c0)*u,(fy-c1)*u,39.5*u,0,Math.PI*2);sh.holes.push(ho);const plate=k.ext(sh,1.6*u,zinc,0);g.add(plate);
  o(k.cyl(39.5*u,.4*u,'#0a0b0c'),1292,617,-9);const hub=o(k.cyl(15*u,7*u,'#c9ccc9'),1292,617,-8.6);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,bl=k.box(23*u,11*u,1*u,'#17191a');bl.position.set((fx-c0+Math.cos(a)*26)*u,(fy-c1+Math.sin(a)*26)*u,-5*u);bl.rotation.set(.35,0,a);g.add(bl)}
  /* guard: rings and spokes as in the drawing */
  for(const [ro,ri] of [[32.2,28],[20,17.6]])o(k.ring(ro*u,ri*u,1.6*u,zinc),1292,617);const cg=o(k.ring(13*u,10*u,1.6*u,zinc),1292,617);for(let i=0;i<4;i++){const a=(45+i*90)*Math.PI/180,b=k.box(28*u,3*u,1.6*u,zinc);b.position.set((fx-c0+Math.cos(a)*26)*u,(fy-c1+Math.sin(a)*26)*u,.8*u);b.rotation.z=a;g.add(b)}for(let i=0;i<8;i++){const a=i*45*Math.PI/180+.39,b=k.box(9*u,2.6*u,1.6*u,zinc);b.position.set((fx-c0+Math.cos(a)*35.6)*u,(fy-c1+Math.sin(a)*35.6)*u,.8*u);b.rotation.z=a;g.add(b)}
  for(const [x,y] of [[1163,489],[1420,489],[1163,745],[1420,745]])o(k.cyl(3.4*u,1.2*u,steel,{seg:20}),x,y,1.6);
  const G=merge(g);k.part('psu',at(G,cx,cy,9.1),{zoom:10});
  /* handle: reaches 17 mm past the edge */
  const hd=new T.Group,a0=P(1130,630+dy),a1=P(1454,730+dy),z1=36.5,pts=[[a0[0],a0[1],0],[a0[0],a0[1],z1-6],[a0[0],a0[1]-6,z1],[a0[0],a1[1]+9,z1],[a0[0]+9,a1[1],z1],[a1[0]-9,a1[1],z1],[a1[0],a1[1]+9,z1],[a1[0],a0[1]-6,z1],[a1[0],a0[1],z1-6],[a1[0],a0[1],0]].map(p=>new T.Vector3(...p.map(v=>v*u)));
  hd.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',.12),120,3.6*u,12),k.mat('#1d1e1f',{metalness:.1,roughness:.5})));for(const a of [a0,a1])k.put(hd,k.cyl(5*u,2*u,steel),(a===a0?a0[0]:a1[0])*u,a0[1]*u,0);k.put(R,hd,0,0,10.7*u);k.part('psuhandle',hd,{zoom:10,at:[(a0[0]+a1[0])/2*u,a1[1]*u,z1*u]});
  /* mains inlet and lamp */
  const ie=new T.Group;ie.add(k.plate([[-26.5,0],[-14.5,12.6],[14.5,12.6],[26.5,0],[14.5,-12.6],[-14.5,-12.6]].map(p=>p.map(v=>v*u)),4*u,blk,.02));k.put(ie,k.plate([[-12,8],[12,8],[12,-3],[7,-8],[-7,-8],[-12,-3]].map(p=>p.map(v=>v*u)),.3*u,'#000000',0),0,0,4*u);for(const [x,y] of [[-7,2.4],[7,2.4],[0,-2]])k.put(ie,k.box(2*u,5.5*u,2*u,k.mat('#c9c2a6',{metalness:.8,roughness:.3})),x*u,y*u,4*u);for(const s of [-1,1])k.put(ie,k.cyl(2.8*u,.6*u,steel,{seg:20}),s*20*u,0,4*u);k.part('mains',at(merge(ie),1529,557+dy,10.7),{zoom:7});
  const ld=new T.Group;ld.add(k.ring(4.2*u,3*u,1*u,'#6b6f6e'));const lm=k.cyl(3*u,1.4*u,k.mat('#0c5a1c',{emissive:'#0a6a1c',emissiveIntensity:.5}));ld.add(lm);k.part('psuled',at(ld,1529,646+dy,10.7),{zoom:7})}
 /* rivets on the power supply frame */
 for(const x of [1078,1656])for(const y of [496,745,845,1012])at(k.cyl(2.4*u,1*u,steel,{seg:16}),x,y,9);
};
