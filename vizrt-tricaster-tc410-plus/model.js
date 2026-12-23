/* TriCaster TC410 Plus 3D model, in inches. 19 x 3.5 x 19.57 in with rack ears. Front and both sides from the Adorama product photos.
   Right half of the back: same part as on the TC1 (manual page 19 has one drawing for both), measured in the photo of the TC1. Left half: measured in the photo of the back of the TC410 Plus. */
const tcM=k=>{const m={},T=k.T;return (c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:'#111111',shininess:30,...o});q.color.convertSRGBToLinear();return q})()};
const tcMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));return q};
const tcHex=(k,r,n=6)=>{const g=new k.T.CylinderGeometry(r,r,.012,n);g.rotateX(Math.PI/2);return g};

function tcUnit(k){
 const T=k.T,P=tcM(k),R=new T.Group;R.scale.setScalar(.25);k.scene.add(R);const W=16.82,H=3.5,L=18.6,K='#050606',MET=k.mat('#7e8284',{metalness:.7,roughness:.32}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),SH=P('#26282b'),DK=P('#131416'),Wt='#e8eaea';
 const zf=L/2-.35,zb=-L/2;
 {const g=new T.Group;R.add(g);k.put(g,k.box(W,H,L-.35,SH),0,0,-.175);k.part('u-case',g,{at:[3,H/2,-1],n:[0,1,.2],zoom:18,el:.8})}
 /* thin air holes along the back edge of the top */
 {const pp=[];for(let r=0;r<4;r++)for(let i=0;i<100;i++)pp.push([-W/2+.45+i*.16+(r%2?.08:0),r*.15,0]);const t=k.put(R,new T.Group,0,H/2+.004,zb+.75);t.rotation.x=-Math.PI/2;t.add(tcMany(k,tcHex(k,.05,8),pp,P('#010101')));k.part('u-topvent',t,{at:[0,.2,0],n:[0,0,1],zoom:8})}
 /* both sides: two columns of slots near the back, and small screws */
 {const g=new T.Group;for(const d of [1,-1]){const s=k.put(R,new T.Group,d*W/2,0,0);s.rotation.y=d*Math.PI/2;const q=new T.Group;for(let r=0;r<13;r++)for(const x of [L/2-1.55,L/2-.75])k.put(q,k.box(.68,.09,.012,P('#010101',{specular:'#000000'})),d*x,.98-r*.17,.004);s.add(q);k.part('u-sidevent',q,{at:[d*(L/2-1.1),0,.02],n:[0,0,1],zoom:6,az:d*.5});for(const x of [.6,3.6])k.put(s,k.cyl(.07,.02,'#0a0b0c'),d*x,.05,0)}}
 /* front */
 const f=k.put(R,new T.Group,0,0,zf),e=.010133,fx=x=>(x-953)*e,fy=y=>(243.5-y)*e;
 {const g=new T.Group;g.add(k.put(new T.Group,k.rbox(16.9,3.2,.3,.05,DK,.04),0,-.1,0));const bar=k.cyl(.17,16.9,P('#2c2f32'));bar.rotation.y=Math.PI/2;k.put(g,bar,-8.45,fy(90),.14);
  k.put(g,k.rbox(17.0,1.92,.08,.08,P('#0b0c0d'),.02),0,fy(202),.29);
  const sc=k.screen(16.7,1.72,2000,(c,a,b)=>{c.fillStyle='#050607';c.fillRect(0,0,a,b);const x=v=>(v-128)/1650*a,q=c.createLinearGradient(x(600),0,x(1330),0);q.addColorStop(0,'#050607');q.addColorStop(1,'#6b7c88');c.fillStyle=q;c.beginPath();c.moveTo(x(560),0);c.lineTo(x(1355),0);c.lineTo(x(1238),b);c.lineTo(x(560),b);c.fill();c.fillStyle='#1d86c4';c.fillRect(0,b*.78,a,b*.018);c.textBaseline='middle';c.textAlign='left';c.fillStyle='#f2f4f4';c.font='600 40px Barlow,Arial';c.fillText('NewTek',x(210),b*.4);c.fillStyle='#f2f4f4';c.textAlign='right';c.font='500 48px Barlow,Arial';c.fillText('TriCaster',x(1740),b*.4);c.font='500 19px Barlow,Arial';c.fillText('TC410 Plus | Live Production System',x(1740),b*.915)});k.put(g,sc,0,fy(202),.375);
  f.add(g);k.part('u-door',g,{at:[-2,fy(202),.4],n:[0,0,1],zoom:12})}
 for(const s of [-1,1]){const g=new T.Group;{const v=new T.Shape,h=new T.Path;v.moveTo(-.47,-1.75);v.lineTo(.47,-1.75);v.lineTo(.47,1.75);v.lineTo(-.47,1.75);h.moveTo(-.3,-1.2);h.lineTo(-.3,1.2);h.lineTo(-.02,1.2);h.lineTo(-.02,-1.2);v.holes.push(h);const m=k.ext(v,.14,P('#1b1d1f'),.015);m.rotation.y=-Math.PI/2;k.put(g,m,s*8.7+.07,-.02,.42)}const x=new T.Shape,o=(a,b,c,d,r)=>{x.moveTo(a+r,b);x.lineTo(c-r,b);x.quadraticCurveTo(c,b,c,b+r);x.lineTo(c,d-r);x.quadraticCurveTo(c,d,c-r,d);x.lineTo(a+r,d);x.quadraticCurveTo(a,d,a,d-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b)};o(-.37,-1.13,.37,1.13,.1);for(const y of [-.86,.86]){const h=new T.Path;h.absarc(.08,y,.125,-Math.PI/2,Math.PI/2,false);h.absarc(-.08,y,.125,Math.PI/2,Math.PI*1.5,false);x.holes.push(h)}
  k.put(g,k.ext(x,.1,P('#1b1d1f'),.01),s*9.13,0,-.1);f.add(g);k.part('u-ears',g,{at:[s*9.1,.3,.1],n:[0,0,1],zoom:7})}
 /* back: c(crop, x, y) are dots of the photo, cut in three pieces and enlarged 5 times */
 const b=k.put(R,new T.Group,0,0,zb);b.rotation.y=Math.PI;const q=.014706,c=(i,x,y)=>[(50+387*i+x/5-638)*q,(640-510-y/5)*q],sz=v=>v/5*q,
  pr=(id,o,p,z=.01,x={})=>k.part(id,k.put(b,o,p[0],p[1],z),{zoom:3.4,az:-.12,el:.1,...x}),tx=(s,p,h,o={})=>k.put(b,k.text(s,{h,color:o.c||Wt}),p[0],p[1],o.z||.02),
  scr=(p,z=.01)=>k.put(b,k.screw(.1),p[0],p[1],z),rec=(i,x0,y0,j,x1,y1,m,z=.004,t=.012)=>{const a=c(i,x0,y0),d=c(j,x1,y1);k.put(b,k.box(d[0]-a[0],a[1]-d[1],t,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z);return [a,d]},
  edge=(i,x0,y0,j,x1,y1,m,t=.05,z=.004)=>{const a=c(i,x0,y0),d=c(j,x1,y1);k.put(b,k.frame(d[0]-a[0]+.06,a[1]-d[1]+.06,t,.03,.03,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  hexes=(id,rows,r,m,z,at)=>{const pp=[];for(const [i,y,x0,n,s] of rows)for(let j=0;j<n;j++)pp.push([...c(i,x0+j*s,y),0]);const g=new T.Group;g.add(tcMany(k,tcHex(k,r),pp,P(m||'#010101')));k.put(b,g,0,0,z);k.part(id,g,{at:[...at,.02],n:[0,0,1],zoom:7})};
 hexes('u-vents',[[0,145,183,19,85.7],[0,225,227,18,85.7],[0,305,183,19,85.7],[0,380,227,18,85.7],[0,460,183,19,85.7]],.115,0,.008,c(0,950,300));scr(c(0,1870,315));
 /* narrow empty card slot */
 rec(1,20,130,1,415,520,DK);hexes('u-vents',[[1,190,105,2,85],[1,260,145,2,85],[1,335,105,2,85],[1,405,145,2,85],[1,480,105,2,85]],.1,0,.02,c(1,150,330));scr(c(1,355,440),.02);
 /* panel of the computer inside: a bare metal plate. d(x, y) are dots of the left half of the TC410 Plus photo, enlarged */
 const d=(x,y)=>[(x/8.444-1.2)*.03757-8.41,1.75-(y-10)*.00445],PL=P('#4b4d46');
 {const a=d(150,378),e=d(1505,748),g=new T.Group;k.put(g,k.box(e[0]-a[0],a[1]-e[1],.012,PL),0,0,0);g.add(k.frame(e[0]-a[0]+.06,a[1]-e[1]+.06,.05,.04,.03,MET));k.put(b,g,(a[0]+e[0])/2,(a[1]+e[1])/2,.006)}
 const RED=k.mat('#a01218'),BLU=k.mat('#0a3fa8'),usb=m=>{const g=new T.Group;g.add(k.frame(.53,.24,.05,.025,.02,MET));g.add(k.box(.48,.19,.02,K));k.put(g,k.box(.42,.08,.035,m),0,.035,.01);return g};
 for(const y of [483,553])pr('u-usb2',usb('#191b1d'),d(270,y),.014);tx('USB',d(262,437),.09);
 {const g=new T.Group;g.add(k.ring(.2,.155,.07,MET));g.add(k.cyl(.155,.03,'#4a3f8a'));k.put(g,k.box(.155,.3,.004,k.mat('#2f8f78')),.078,0,.03).scale.x=.9;k.put(g,k.box(.06,.1,.01,K),0,.03,.035);for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.02,.01,K),Math.cos(a)*.1,Math.sin(a)*.1,.035)}pr('u-ps2',g,d(283,650),.014)}
 const dsub=(w,h,m,n,r)=>{const g=new T.Group,s=[[-w/2,h/2],[w/2,h/2],[w/2-.05,-h/2],[-w/2+.05,-h/2]];g.add(k.plate(s,.1,MET,.02));k.put(g,k.plate(s.map(([x,y])=>[x*.9,y*.8]),.012,m,0),0,0,.1);for(let q=0;q<r;q++)for(let i=0;i<n;i++)k.put(g,k.cyl(.018,.01,'#000000',{seg:8}),(i-(n-1)/2)*.1+(q-1)*-.03,(1-q)*.08,.112);for(const x of [-1,1])k.put(g,k.cyl(.085,.12,MET,{seg:6}),x*(w/2+.13),0,0);return g};
 pr('u-vga',dsub(.7,.34,'#17191b',5,3),d(507,498),.014);
 {const g=new T.Group;g.add(k.rbox(1.06,.34,.09,.05,MET,.02));k.put(g,k.rbox(.96,.25,.02,.04,k.mat('#b9b196'),0),0,0,.09);for(let r=0;r<3;r++)for(let i=0;i<8;i++)k.put(g,k.box(.045,.045,.01,'#15120c'),-.36+i*.088,.07-r*.07,.108);k.put(g,k.box(.14,.02,.01,'#15120c'),.39,0,.108);for(const s of [-1,1])k.put(g,k.cyl(.09,.12,MET,{seg:6}),s*.64,0,0);pr('u-dvi',g,d(512,674),.014);tx('DVI',d(632,592),.08)}
 {const h=[[-.29,.12],[.29,.12],[.29,-.02],[.2,-.12],[-.2,-.12],[-.29,-.02]],p=[[-.32,-.115],[.32,-.115],[.32,.03],[.24,.115],[-.32,.115]];
  for(const [id,s,y,w] of [['u-dp',p,577,.4],['u-hdmi',h,690,.34]]){const g=new T.Group;g.add(k.plate(s,.06,MET,.01));k.put(g,k.plate(s.map(([x,y])=>[x*.84,y*.84]),.012,K,0),0,0,.06);k.put(g,k.box(w,.03,.012,'#6a6f72'),0,0,.07);pr(id,g,d(780,y),.014)}tx('DisplayPort',d(775,512),.08)}
 pr('u-usb31',usb(RED),d(955,605),.014);{const u=k.usbc();u.scale.setScalar(.95);pr('u-usbc',u,d(960,688),.014)}
 for(const x of [1125,1305]){const u=k.rj45();u.scale.set(.86,.8,1);pr('u-net',u,d(x,515),.014);for(const y of [605,677])pr('u-usb3',usb(BLU),d(x,y),.014)}
 for(const [y,m] of [[480,'#4f9cc4'],[570,'#7fa04a'],[660,'#b0503f']]){const g=new T.Group;g.add(k.ring(.135,.07,.07,k.mat(m)));g.add(k.cyl(.07,.012,'#000000'));pr('u-mbaudio',g,d(1450,y),.014)}
 /* graphics card */
 rec(1,440,130,1,1850,640,P('#0c0d0e'));edge(1,440,130,1,1850,640,P('#34383b'));hexes('u-vents',[[1,392,550,15,82.5],[1,460,590,15,82.5],[1,540,550,15,82.5]],.105,0,.02,c(1,1125,465));
 for(const x of [201.4,234])k.put(b,k.screw(.08),(x-1.2)*.03757-8.41,1.02,.02);k.put(b,k.box(.98,.3,.006,P('#121416')),.02,1.02,.016);
 for(const x of [254.8,275.4]){const g=new T.Group;g.add(k.frame(.6,.26,.05,.03,.02,P('#1f2224')));g.add(k.box(.56,.22,.012,'#000000'));pr('u-gfx',g,[(x-1.2)*.03757-8.41,1.02],.016)}
 /* TriCaster connectors */
 rec(1,440,690,1,2000,1225,P('#1b1c1e'),.002,.008);for(const p of [[1,520,765],[1,525,1135],[1,1935,205],[1,1935,605]])scr(c(...p),.012);
 const bnc=()=>{const g=k.bnc();g.scale.setScalar(.95);return g},V=[705,950,1198,1440];V.forEach((x,i)=>{pr('u-sdiin',bnc(),c(1,x,815));pr('u-sdiout',bnc(),c(1,x,1095));tx(i+1+'',c(1,x,950),.14)});
 {const p=c(1,1677,832);const s=k.screen(.69,.78,300,(g,a,h)=>{g.fillStyle='#e9eaec';g.fillRect(0,0,a,h);g.strokeStyle='#23243a';g.lineWidth=7;for(let i=-h;i<a;i+=22){g.beginPath();g.moveTo(i,h);g.lineTo(i+h,0);g.stroke()}g.fillStyle='#e9eaec';g.fillRect(45,h-42,a-90,42);g.fillStyle='#111';g.font='600 36px "Barlow Semi Condensed",Arial';g.textAlign='center';g.fillText('GENLOCK',a/2,h-10)});k.put(b,s,p[0],p[1],.014);pr('u-gen',bnc(),c(1,1690,815),.016)}
 tx('VIDEO',c(1,550,950),.14);tx('IN',c(1,590,832),.1);tx('OUT',c(1,578,1078),.1);
 {const g=new T.Group,s=[[-.36,.2],[.36,.2],[.29,-.2],[-.29,-.2]];g.add(k.plate(s,.12,MET,.02));k.put(g,k.plate(s.map(([x,y])=>[x*.85,y*.75]),.012,'#17191b',0),0,0,.12);for(let r=0;r<3;r++)for(let i=0;i<5;i++)k.put(g,k.cyl(.022,.01,'#000000',{seg:8}),(i-2)*.1+(r-1)*-.03,.08-r*.08,.13);for(const x of [-1,1])k.put(g,k.cyl(.09,.14,MET,{seg:6}),x*.5,0,0);pr('u-tally',g,c(1,1800,1098));tx('TALLY',c(1,1800,1207),.11)}
 /* audio */
 const LN=(i,x0,y0,x1,y1)=>{const a=c(i,x0,y0),d=c(i,x1,y1);k.put(b,k.box(Math.max(.02,d[0]-a[0]),Math.max(.02,a[1]-d[1]),.004,Wt),(a[0]+d[0])/2,(a[1]+d[1])/2,.006)};
 LN(2,70,98,1215,98);LN(2,70,98,70,960);LN(2,777,98,777,1220);LN(2,1215,98,1215,1220);LN(2,70,515,777,515);LN(2,70,960,1215,960);LN(2,777,1220,1215,1220);
 for(const [x,l] of [[260,'Ch1'],[600,'Ch2']]){
  {const g=new T.Group;g.add(k.ring(.46,.39,.14,'#0d0e0f'));g.add(k.cyl(.39,.02,'#000000'));g.add(k.cyl(.31,.1,'#26282a'));for(const [a,d] of [[-.165,0],[.165,0],[0,-.16]])k.put(g,k.cyl(.055,.012,'#000000'),a,d,.095);k.put(g,k.rbox(.38,.22,.16,.1,k.mat('#c9c6bd',{metalness:.5,roughness:.4}),.03),.07,.55,0);pr('u-xin',g,c(2,x,335));for(const [a,d] of [[-130,-145],[135,130]])k.put(b,k.screw(.075),...c(2,x+a,335+d),.01);tx(l,c(2,x-150,475),.1)}
  {const g=new T.Group;g.add(k.ring(.46,.34,.14,'#26282a'));g.add(k.cyl(.34,.012,'#000000'));for(const [a,d] of [[-.165,.02],[.165,.02],[0,-.15]])k.put(g,k.cyl(.04,.1,GOLD),a,d,.01);k.put(g,k.box(.08,.05,.05,MET),0,-.3,.02);pr('u-xout',g,c(2,x-5,705));for(const [a,d] of [[-130,-130],[135,135]])k.put(b,k.screw(.075),...c(2,x-5+a,705+d),.01);tx(l,c(2,x-150,858),.1)}}
 const jk=()=>{const g=new T.Group;g.add(k.cyl(.27,.05,MET,{seg:6}));g.add(k.ring(.23,.165,.16,'#c2c0b8'));g.add(k.ring(.165,.1,.17,'#101112'));k.put(g,k.cyl(.1,.012,'#000000'),0,0,.05);return g};
 for(const [y,id,l] of [[260,'u-jin','2'],[540,'u-jin','3'],[815,'u-jin','4'],[1085,'u-jout','']])for(const [x,n] of [[905,'Ch1'],[1120,'Ch2']]){pr(id,jk(),c(2,x,y));tx(n,c(2,x-80,y+118),.1);if(l&&n=='Ch1')tx('– '+l+' –',c(2,1000,y-95),.1)}
 pr('u-phones',jk(),c(2,605,1080));tx('AUDIO IN 1',c(2,432,125),.1);tx('AUDIO OUT 1',c(2,422,935),.1);tx('AUDIO IN',c(2,1000,125),.1);tx('AUDIO OUT 2',c(2,995,990),.095);tx('PHONES',c(2,598,1210),.11);
 /* power supply */
 {const g=new T.Group,pt=[[1330,245],[1680,245],[1755,320],[1755,870],[1325,870],[1325,785],[1250,690],[1250,325]].map(([x,y])=>c(2,x,y));g.add(k.plate(pt.reverse(),.02,k.mat('#b4b6b4',{metalness:.3,roughness:.5}),.004));const pp=[];for(let r=0;r<14;r++){const y=262+r*42;for(let i=0;i<11;i++){const x=1283+i*48.5+(r%2?24:0);if(x>1740||(r==0&&(x<1335||x>1690))||(r==1&&(x<1300||x>1720))||(r>10&&x<1335))continue;pp.push([...c(2,x,y),.022])}}g.add(tcMany(k,tcHex(k,.052,14),pp,P('#010101')));b.add(g);k.part('u-psu',k.put(b,g,0,0,.006),{at:[...c(2,1500,550),.03],n:[0,0,1],zoom:5});for(const p of [[1300,195],[1745,190],[1283,1020]])k.put(b,k.screw(.13),...c(2,...p),.01)}
 {const g=new T.Group;g.add(k.rbox(1.24,.96,.05,.04,'#1b1d1f',.01));const o=[[-.5,-.35],[.5,-.35],[.5,.15],[.32,.35],[-.32,.35],[-.5,.15]];k.put(g,k.plate(o,.03,K,0),0,0,.03);for(const [x,y] of [[-.28,-.06],[.28,-.06],[0,.1]])k.put(g,k.box(.06,.17,.08,MET),x,y,.05);pr('u-ac',g,c(2,1555,1035),.006)}
}
const tcBuild=k=>tcUnit(k);
