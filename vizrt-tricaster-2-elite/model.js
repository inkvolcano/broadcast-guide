/* TriCaster 2 Elite (3 rack units) and TriCaster 1 Pro (2 rack units), in inches. Sizes from the tech specs of NewTek: 19 x 5.25 x 19.57 and 19 x 3.5 x 19.57 with rack ears.
   Fronts and backs measured in NewTek's product photos (Markertek, refocus.store). c(x, y) are dots of the photo of the back, enlarged 3 times. */
const tcM=k=>{const m={},T=k.T;return (c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:'#111111',shininess:30,...o});q.color.convertSRGBToLinear();return q})()};
const tcMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));return q};
const tcHex=(k,r,n=6)=>{const g=new k.T.CylinderGeometry(r,r,.012,n);g.rotateX(Math.PI/2);return g};

function tcUnit(k,E){
 const T=k.T,P=tcM(k),R=new T.Group;R.scale.setScalar(.25);k.scene.add(R);
 const W=16.8,H=E?5.25:3.5,L=18.6,K='#040505',MET=k.mat('#7e8284',{metalness:.7,roughness:.32}),STL=k.mat('#b9bcbc',{metalness:.35,roughness:.45}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),
  SH=P('#17191b'),DK=P('#0c0d0e'),PLT=P('#17191b'),BL=P('#010101',{specular:'#000000'}),Wt='#e8eaea',zf=L/2-.35,zb=-L/2;
 {const g=new T.Group;R.add(g);k.put(g,k.box(W,H,L-.35,SH),0,0,-.175);k.part('u-case',g,{at:[3,H/2,-1],n:[0,1,.2],zoom:18,el:.8})}
 /* air holes along the back edge of the top */
 {const pp=[];for(let r=0;r<4;r++)for(let i=0;i<100;i++)pp.push([-W/2+.45+i*.16+(r%2?.08:0),r*.15,0]);const t=k.put(R,new T.Group,0,H/2+.004,zb+.75);t.rotation.x=-Math.PI/2;t.add(tcMany(k,tcHex(k,.05,8),pp,BL));k.part('u-topvent',t,{at:[0,.2,0],n:[0,0,1],zoom:8})}
 /* sides: a block of short slots near the back, and two screws */
 for(const d of [1,-1]){const s=k.put(R,new T.Group,d*W/2,0,0);s.rotation.y=d*Math.PI/2;const q=new T.Group,pp=[],n=E?27:16,h=E?4.15:2.5;for(let r=0;r<n;r++)for(let i=0;i<8;i++)pp.push([d*(L/2-.62-i*.235-(r%2?.1:0)),h/2-r*h/(n-1),.004]);q.add(tcMany(k,new T.BoxGeometry(.17,.085,.012),pp,BL));s.add(q);k.part('u-sidevent',q,{at:[d*(L/2-1.4),0,.02],n:[0,0,1],zoom:6,az:d*.5});for(const x of [-6.2,-1.2])k.put(s,k.cyl(.08,.02,'#0a0b0c'),d*x,.1,0)}
 /* front: door with the window, two handle plates and the ears. y positions from the front photo */
 const f=k.put(R,new T.Group,0,0,zf),yT=E?2.66:1.72,wy=E?.82:.31,wh=E?3.13:1.86,ln=E?.862:.79;
 {const g=new T.Group;k.put(g,k.rbox(16.9,H-.3,.3,.05,DK,.04),0,-.02,0);const bar=k.cyl(.16,16.9,P('#26292c'));bar.rotation.y=Math.PI/2;k.put(g,bar,-8.45,yT-.18,.14);
  k.put(g,k.rbox(17.0,wh+.12,.08,.1,P('#0a0b0c'),.02),0,wy,.29);
  const sc=k.screen(16.85,wh,2000,(c,a,b)=>{c.fillStyle='#040506';c.fillRect(0,0,a,b);const x=v=>v*a,q=c.createLinearGradient(x(.28),0,x(.78),0);q.addColorStop(0,'#040506');q.addColorStop(1,'#5c6a73');c.fillStyle=q;c.beginPath();c.moveTo(x(.26),0);c.lineTo(x(.785),0);c.lineTo(x(.67),b);c.lineTo(x(.26),b);c.fill();c.fillStyle='#1d8ccb';c.fillRect(0,b*ln-2,a,4);
   const big=E?54:48,yy=b*(E?.435:.42);c.textBaseline='middle';c.textAlign='left';c.fillStyle='#f2f4f4';c.font='600 38px Barlow,Arial';c.fillText('NewTek',105,yy);c.font='500 '+big+'px Barlow,Arial';const m=E?'2 Elite':'1 Pro',w=c.measureText(m).width;c.textAlign='right';c.fillStyle='#1d9ad8';c.fillText(m,1938,yy);c.fillStyle='#f2f4f4';c.fillText('TriCaster',1938-w-12,yy);c.font='500 '+(E?21:19)+'px Barlow,Arial';c.fillText('Live Production System',1938,b*(ln+(1-ln)*.52))});k.put(g,sc,0,wy,.375);
  f.add(g);k.part('u-door',g,{at:[-2,wy,.4],n:[0,0,1],zoom:12})}
 for(const s of [-1,1]){const g=new T.Group,hh=H/2+.08,a=E?1.92:1.2;{const v=new T.Shape,h=new T.Path;v.moveTo(-.65,-hh);v.lineTo(.47,-hh);v.lineTo(.47,hh);v.lineTo(-.65,hh);h.moveTo(-.3,-a);h.lineTo(-.3,a);h.lineTo(.12,a);h.lineTo(.12,-a);v.holes.push(h);const m=k.ext(v,.14,PLT,.015);m.rotation.y=-Math.PI/2;k.put(g,m,s*8.62+.07,0,.42)}
  for(const y of [hh-.38,-hh+.38])for(const z of [-.08,-.02+.2]){const q=k.screw(.075);q.rotation.y=s*Math.PI/2;k.put(g,q,s*8.71,y,z)}
  const eh=E?2.0:1.13,x=new T.Shape,o=(a,b,c,d,r)=>{x.moveTo(a+r,b);x.lineTo(c-r,b);x.quadraticCurveTo(c,b,c,b+r);x.lineTo(c,d-r);x.quadraticCurveTo(c,d,c-r,d);x.lineTo(a+r,d);x.quadraticCurveTo(a,d,a,d-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b)};o(-.4,-eh,.4,eh,.1);for(const y of E?[-1.74,0,1.74]:[-.86,.86]){const h=new T.Path;h.absarc(.1,y,.14,-Math.PI/2,Math.PI/2,false);h.absarc(-.08,y,.14,Math.PI/2,Math.PI*1.5,false);x.holes.push(h)}
  k.put(g,k.ext(x,.1,PLT,.01),s*9.1,0,-.12);f.add(g);k.part('u-ears',g,{at:[s*9.1,.3,.1],n:[0,0,1],zoom:E?9:7})}
 /* back */
 const b=k.put(R,new T.Group,0,0,zb);b.rotation.y=Math.PI;const q=H/(E?1200:804),X=1920,c=(x,y)=>[(x-1920)*q,((E?600:402)-y)*q],
  pr=(id,o,p,z=.01,x={})=>k.part(id,k.put(b,o,p[0],p[1],z),{zoom:3.4,az:-.12,el:.1,...x}),tx=(s,p,h,o={})=>k.put(b,k.text(s,{h,color:o.c||Wt,...(o.w?{w:o.w}:{})}),p[0],p[1],o.z||.02),
  scr=(p,z=.012,r=.1)=>k.put(b,k.screw(r),p[0],p[1],z),
  rec=(x0,y0,x1,y1,m,z=.004,t=.01)=>{const a=c(x0,y0),d=c(x1,y1);k.put(b,k.box(d[0]-a[0],a[1]-d[1],t,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  edge=(x0,y0,x1,y1,m,t=.04,z=.004,dp=.02)=>{const a=c(x0,y0),d=c(x1,y1);k.put(b,k.frame(d[0]-a[0],a[1]-d[1],t,.02,dp,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  box=(x0,y0,x1,y1)=>{for(const [a,e,d,h] of [[x0,y0,x1,y0],[x0,y1,x1,y1],[x0,y0,x0,y1],[x1,y0,x1,y1]]){const p=c(a,e),r=c(d,h);k.put(b,k.box(Math.max(.022,r[0]-p[0]),Math.max(.022,p[1]-r[1]),.004,Wt),(p[0]+r[0])/2,(p[1]+r[1])/2,.006)}},
  hexes=(id,rows,r,z,at)=>{const pp=[];for(const [y,x0,n,s=56.8] of rows)for(let j=0;j<n;j++)pp.push([...c(x0+j*s,y),0]);const g=new T.Group;g.add(tcMany(k,tcHex(k,r),pp,BL));k.put(b,g,0,0,z);k.part(id,g,{at:[...c(...at),.02],n:[0,0,1],zoom:7})};
 /* connectors that both boxes have */
 const WM=k.mat('#e4e4e0'),bnc=()=>{const g=new T.Group;g.add(k.ring(.215,.15,.06,MET));g.add(k.ring(.19,.15,.36,MET));g.add(k.ring(.15,.05,.3,WM));g.add(k.cyl(.03,.31,GOLD));for(const x of [-1,1]){const p=k.cyl(.035,.09,MET);p.rotation.x=x*Math.PI/2;k.put(g,p,0,-x*.17,.27)}return g},RED=k.mat('#b0151c'),
  usb=m=>{const g=new T.Group;g.add(k.frame(.55,.25,.05,.025,.02,MET));g.add(k.box(.5,.2,.02,K));k.put(g,k.box(.44,.08,.035,m),0,.035,.01);return g},
  jk=nut=>{const g=new T.Group;if(nut){g.add(k.cyl(.27,.05,MET,{seg:6}));g.add(k.ring(.23,.165,.16,'#c2c0b8'));g.add(k.ring(.165,.1,.17,'#101112'))}else{g.add(k.ring(.225,.13,.16,'#0f1011'));g.add(k.ring(.13,.1,.17,'#2a2c2e'))}k.put(g,k.cyl(.1,.012,'#000000'),0,0,.05);return g},
  xf=()=>{const g=new T.Group;g.add(k.ring(.46,.39,.14,'#0d0e0f'));g.add(k.cyl(.39,.02,'#000000'));g.add(k.cyl(.31,.1,'#26282a'));for(const [a,d] of [[-.155,.02],[.155,.02],[0,-.14]])k.put(g,k.cyl(.05,.012,'#000000'),a,d,.095);k.put(g,k.rbox(.38,.2,.16,.09,k.mat('#d2d0ca',{metalness:.4,roughness:.4}),.03),0,.54,0);return g},
  xm=()=>{const g=new T.Group;g.add(k.ring(.46,.31,.14,'#232527'));g.add(k.cyl(.31,.012,'#000000'));for(const [a,d] of [[-.155,.02],[.155,.02],[0,-.14]])k.put(g,k.cyl(.04,.1,k.mat('#c9cccc',{metalness:.7,roughness:.3})),a,d,.01);k.put(g,k.box(.07,.07,.04,'#050505'),.17,.24,.012);return g},
  gen=(x0,y0,x1,y1,cx,cy)=>{const a=c(x0,y0),d=c(x1,y1),w=d[0]-a[0],h=a[1]-d[1],s=k.screen(w,h,300,(g,A,H)=>{g.fillStyle='#0c0d0e';g.fillRect(0,0,A,H);g.strokeStyle='#e9eaec';g.lineWidth=7;for(let i=-H;i<A;i+=21){g.beginPath();g.moveTo(i,H);g.lineTo(i+H,0);g.stroke()}g.lineWidth=8;g.strokeRect(4,4,A-8,H-8);g.fillStyle='#0c0d0e';g.fillRect(40,H-42,A-80,42);g.beginPath();g.arc(A*(cx-x0)/(x1-x0),H*(cy-y0)/(y1-y0),92,0,7);g.fill();g.fillStyle='#fff';g.font='600 38px "Barlow Semi Condensed",Arial';g.textAlign='center';g.fillText('GENLOCK',A/2,H-10)});k.put(b,s,(a[0]+d[0])/2,(a[1]+d[1])/2,.012);pr('u-gen',bnc(),c(cx,cy),.014)},
  tally=(x,y)=>{const g=new T.Group,s=[[-.36,.2],[.36,.2],[.29,-.2],[-.29,-.2]];g.add(k.plate(s,.12,MET,.02));k.put(g,k.plate(s.map(([x,y])=>[x*.85,y*.75]),.012,E?'#5d6062':'#c9cbcb',0),0,0,.12);for(let r=0;r<3;r++)for(let i=0;i<5;i++)k.put(g,k.cyl(.022,.01,'#000000',{seg:8}),(i-2)*.1+(r-1)*-.03,.08-r*.08,.13);for(const x of [-1,1])k.put(g,k.cyl(.09,.14,MET,{seg:6}),x*.5,0,0);pr('u-tally',g,c(x,y));tx('TALLY',c(x,y+74),.1)},
  hd=[[-.29,.12],[.29,.12],[.29,-.02],[.2,-.12],[-.2,-.12],[-.29,-.02]],dp=[[-.32,-.115],[.32,-.115],[.32,.115],[-.24,.115],[-.32,.03]],
  port=(s,w)=>{const g=new T.Group;g.add(k.plate(s,.06,MET,.01));k.put(g,k.plate(s.map(([x,y])=>[x*.84,y*.8]),.012,K,0),0,0,.06);k.put(g,k.box(w,.03,.012,'#6a6f72'),0,0,.07);return g},
  iec=up=>{const g=new T.Group;g.add(k.rbox(1.24,.92,.05,.04,'#1b1d1f',.01));const o=[[-.5,-.35],[.5,-.35],[.5,.15],[.32,.35],[-.32,.35],[-.5,.15]],s=up?1:-1;k.put(g,k.plate(s>0?o:o.map(([x,y])=>[x,-y]).reverse(),.03,K,0),0,0,.03);for(const [x,y] of [[-.28,-.06],[.28,-.06],[0,.1]])k.put(g,k.box(.06,.17,.08,MET),x,s*y,.05);return g};
 /* panel of the computer inside. o = left and top of the plate; positions are dots of each photo */
 const mb=(o)=>{const t=(s,x,y,h)=>tx(s,c(x,y),h,{z:.024}),z=.016;
  t('CLEAR',o.bt,o.cy,.09);t('CMOS',o.bt,o.cy+31,.09);t('Flash BIOS',o.bt,o.fy,.09);t('Button',o.bt,o.fy+31,.09);
  for(const [y,id] of [[o.b1,'u-cmos'],[o.b2,'u-flash']]){const g=new T.Group;g.add(k.rbox(.38,.36,.04,.03,'#1e2022',.01));const r=k.ring(.12,.1,.008,'#8b9093');k.put(g,r,0,0,.04);pr(id,g,c(o.bt,y),z)}
  {const g=new T.Group;g.add(k.ring(.25,.2,.07,E?'#17191a':MET));g.add(k.cyl(.2,.03,E?'#050505':'#c3272c'));if(E)k.put(g,k.cyl(.165,.004,RED),0,0,.03);k.put(g,k.box(.06,.12,.01,K),0,.03,.038);for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.022,.01,K),Math.cos(a)*.12,Math.sin(a)*.12,.038)}pr('u-ps2',g,c(o.ps[0],o.ps[1]),z)}
  pr('u-usb2',usb('#101112'),c(o.u2,o.uy[2]-(E?0:2)),z);{const p=c(o.u2+(E?-1:4),o.uy[3]);k.put(b,k.frame(.6,.38,.05,.02,.01,'#dfe0de'),p[0],p[1],z);pr('u-usb2',usb('#101112'),p,z+.008)}
  t('USB',o.u2-(E?86:80),o.uy[2],.07);
  for(const y of o.uy)pr('u-usb3',usb(RED),c(o.ua,y),z);t('SS USB',o.ua,o.uy[0]-(E?56:48),.08);
  for(const [x,id] of [[o.n1,'u-net'],[o.n2,'u-net10']]){const u=k.rj45();u.scale.set(.86,.8,1);pr(id,u,c(x,o.ny),z)}
  if(E){const p=c(o.n2,875);k.put(b,k.box(.72,.82,.006,k.mat('#c9c9c6')),p[0],p[1],.013)}
  t('LAN',o.n1,o.ny-(E?88:104),.08);
  pr('u-usb3',usb(RED),c(o.n1,o.uy[2]),z);pr('u-usb3',usb(RED),c(o.n2,o.uy[2]),z);pr('u-usb3',usb(RED),c(o.n2,o.uy[3]),z);
  {const p=c(o.n1+(E?0:4),o.uy[3]+(E?6:3));if(E)k.put(b,k.box(.72,.42,.006,k.mat('#c9c9c6')),p[0],p[1],.012);const u=k.usbc();u.scale.setScalar(.95);pr('u-usbc',u,p,z)}
  for(const [x,y,m] of [[o.a1,o.ay[0],0],[o.a1,o.ay[1],0],[o.a2,o.ay[0],0],[o.a2,o.ay[1],1],[o.a2,o.ay[2],0]]){if(m){const p=c(x,y);k.put(b,k.box(.46,.42,.006,k.mat('#c9c9c6')),p[0],p[1],.012)}const g=new T.Group;g.add(k.ring(.15,.07,.07,m?RED:E?'#1a1c1d':k.mat('#7d6a4a',{metalness:.5,roughness:.4})));g.add(k.cyl(.07,.012,'#000000'));pr('u-mbaudio',g,c(x,y),z+(m?.004:0))}
  {const g=new T.Group;g.add(k.rbox(.4,.38,.06,.03,'#17191a',.01));k.put(g,k.rbox(.24,.2,.01,.03,'#050505',0),0,0,.062);pr('u-spdif',g,c(o.a1,o.ay[2]+(E?6:8)),z)}
  };
 if(E){
  /* thin seam round the back, air holes */
  hexes('u-vents',[...Array(13)].map((_,r)=>[75+r*49.6,r%2?104:78,r%2?4:5]),.115,.008,[190,350]);
  hexes('u-vents',[[520,335,23],[570,306,23],[620,335,23],[670,306,23],[720,1548,2],[768,1576,1],[818,1548,10],[867,1576,9],[917,1548,10],[967,1576,9],[1016,1548,10],[1065,1576,9],[1115,1548,10]],.115,.008,[950,600]);
  /* graphics card */
  edge(444,62,1469,438,P('#2a2d30'),.03);hexes('u-vents',[[115,526,16],[165,498,17],[217,526,16],[268,498,17]],.11,.008,[950,190]);for(const p of [[396,107],[396,392],[1519,107],[1519,392]])scr(c(...p));
  for(const [x,s,id,w] of [[702,dp,'u-dp1',.4],[889,hd,'u-hdmi',.34],[1093,dp,'u-dp1',.4],[1281,dp,'u-dp1',.4]]){scr(c(x+2,316),.012,.09);{const p=c(x,378);k.put(b,k.box(.76,.3,.008,'#040505'),p[0],p[1],.008)}pr(id,port(s,w),c(x,378),.014)}
  /* computer panel */
  rec(42,764,1476,1163,P('#0c0d0e'));edge(42,764,1476,1163,P('#33363a'),.03);for(const p of [[88,868],[88,1020],[1443,868],[1443,1020]])scr(c(...p),.014,.08);
  for(const y of [895,1056])k.put(b,k.cyl(.19,.012,'#000000'),...c(308,y),.012);
  mb({bt:184,cy:816,fy:1090,b1:922,b2:1024,ps:[450,908],u2:448,uy:[862,939,1015,1093],ua:646,n1:875,n2:1078,ny:905,a1:1243,a2:1352,ay:[868,967,1069]});
  /* SDI */
  box(1644,46,2268,772);box(1644,409,2268,409);const V=[1705,1873,2040,2208];
  for(let r=0;r<4;r++)V.forEach((x,i)=>{pr(r<2?'u-sdiin':'u-sdiout',bnc(),c(x,[145,331,518,704][r]));tx((r%2?5:1)+i+'',c(x-(i>1?4:0),[78,261,443,626][r]),.1)});tx('SDI IN',c(1955,80),.1);tx('SDI OUT',c(1957,445),.1);
  gen(2291,80,2446,252,2377,145);tally(2450,702);
  /* audio */
  box(2590,46,3348,612);box(2590,321,3062,321);box(3064,46,3350,785);box(3064,612,3350,612);
  [[2718,'Ch1',2616],[2948,'Ch2',2846]].forEach(([x,l,lx])=>{pr('u-xin',xf(),c(x,205));pr('u-xout',xm(),c(x,450));for(const [a,d] of [[-90,-95],[85,85]]){k.put(b,k.screw(.08),...c(x+a,205+d),.01);k.put(b,k.screw(.08),...c(x+a,450+d),.01)}tx(l,c(lx,296),.09);tx(l,c(lx,547),.09)});
  tx('AUDIO IN 1',c(2826,67),.068);tx('AUDIO OUT 1',c(2826,597),.09);tx('AUDIO IN',c(3206,67),.09);tx('AUDIO OUT 2',c(3206,632),.09);
  for(const [y,id,l] of [[152,'u-jin',2],[336,'u-jin',3],[519,'u-jin',4],[702,'u-jout',0]])for(const [x,n] of [[3135,'Ch1'],[3278,'Ch2']]){pr(id,jk(),c(x,y));tx(n,c(x-38,y+72),.075);if(l&&n=='Ch1')tx('– '+l+' –',c(3206,y-60),.09)}
  pr('u-phones',jk(),c(2945,702));tx('PHONES',c(2943,777),.09);tx('CE',c(2780,702),.22);
  /* empty slot */
  edge(2212,812,3320,1042,P('#2a2d30'),.03);hexes('u-vents',[[878,2280,18],[927,2308,17],[978,2280,18]],.11,.008,[2770,930]);for(const p of [[2160,857],[2160,995],[3317,1088],[3426,95],[3697,95],[3426,1122],[3697,1122]])scr(c(...p),.012,.1);
  /* two power supplies with a handle each */
  for(const [y0,y1,ac,h] of [[130,597,297,449],[618,1086,775,935]]){const a=c(3371,y0),d=c(3743,y1),g=new T.Group;k.put(g,k.box(d[0]-a[0],a[1]-d[1],.03,STL),(a[0]+d[0])/2,(a[1]+d[1])/2,.01);{const p=c(3560,h),r=.07,w=1.62,bar=k.cyl(r,w,STL);bar.rotation.y=Math.PI/2;k.put(g,bar,p[0]-w/2,p[1],.42);for(const s of [-1,1])k.put(g,k.cyl(r,.42,STL),p[0]+s*(w/2-r),p[1],.02)}b.add(g);k.part('u-psu',g,{at:[...c(3560,h),.5],n:[0,0,1],zoom:5});pr('u-ac',iec(true),c(3546,ac),.026)}
  k.put(b,k.cyl(.12,.012,'#000000'),...c(3590,90),.008);
 }else{
  hexes('u-vents',[[73,78,19],[123,106,18],[175,78,19],[222,106,18],[272,78,19]],.115,.008,[600,170]);scr(c(1202,183));
  rec(1265,62,1535,330,DK);hexes('u-vents',[[118,1316,2],[168,1344,2],[218,1316,2],[268,1344,2]],.11,.012,[1345,190]);for(const p of [[1487,116],[1487,297]])scr(c(...p),.012);
  /* computer panel in a bright frame */
  rec(72,366,1478,750,P('#1c1d20'));edge(72,366,1478,750,MET,.035,.004,.03);for(const p of [[112,475],[112,621],[1446,475],[1446,621]])scr(c(...p),.014,.09);for(const x of [165,702,1244])k.put(b,k.box(.1,.16,.05,MET),...c(x,768),.01);
  mb({bt:207,cy:427,fy:692,b1:525,b2:624,ps:[470,508],u2:468,uy:[465,540,616,690],ua:663,n1:885,n2:1083,ny:515,a1:1248,a2:1355,ay:[468,566,662]});
  /* graphics card */
  rec(1560,66,2492,410,P('#08090a'));k.put(b,k.box(.04,1.2,.03,MET),...c(1557,205),.01);
  {const g=new T.Group;g.add(k.rbox(.98,.3,.09,.05,MET,.02));k.put(g,k.rbox(.92,.24,.02,.04,k.mat('#d5d6d6'),0),0,0,.09);for(let r=0;r<3;r++)for(let i=0;i<8;i++)k.put(g,k.box(.045,.045,.01,'#15120c'),-.12+i*.074,.07-r*.07,.108);k.put(g,k.box(.16,.02,.01,'#15120c'),-.33,0,.108);for(const s of [-1,1])k.put(g,k.cyl(.09,.12,MET,{seg:6}),s*.64,0,0);pr('u-dvi',g,c(1822,155),.014)}
  pr('u-hdmi',port(hd,.34),c(2146,143),.014);pr('u-dp1',port(dp.map(([x,y])=>[-x,y]).reverse(),.4),c(2346,143),.014);
  hexes('u-vents',[[258,1620,2],[308,1650,1],[358,1620,2],[258,1735,13],[308,1763,13],[358,1735,13]],.105,.014,[2000,310]);for(const p of [[2554,112],[2554,376]])scr(c(...p));for(const p of [[2502,56],[2502,440]]){const z=c(...p);k.put(b,k.box(.2,.03,.004,Wt),z[0],z[1],.006);k.put(b,k.box(.03,.2,.004,Wt),z[0],z[1],.006)}
  /* SDI */
  [1718,1883,2050,2215].forEach((x,i)=>{pr('u-sdiin',bnc(),c(x,517));pr('u-sdiout',bnc(),c(x,702));tx(i+1+'',c(x,607),.14)});tx('VIDEO',c(1616,607),.13);tx('IN',c(1645,530),.08);tx('OUT',c(1633,693),.08);for(const p of [[1597,481],[1597,735]])scr(c(...p));
  gen(2305,443,2457,612,2382,517);tally(2465,702);
  /* audio */
  box(2602,42,3364,612);box(2602,318,3077,318);box(3077,42,3364,783);box(3077,612,3364,612);
  [[2729,'Ch1',2629],[2958,'Ch2',2859]].forEach(([x,l,lx])=>{pr('u-xin',xf(),c(x,200));pr('u-xout',xm(),c(x,450));for(const [a,d] of [[-90,-95],[85,85]]){k.put(b,k.screw(.08),...c(x+a,200+d),.01);k.put(b,k.screw(.08),...c(x+a,450+d),.01)}tx(l,c(lx,293),.09);tx(l,c(lx,545),.09)});
  tx('AUDIO IN 1',c(2839,62),.068);tx('AUDIO OUT 1',c(2839,596),.09);tx('AUDIO IN',c(3220,62),.09);tx('AUDIO OUT 2',c(3220,632),.09);
  for(const [y,id,l] of [[150,'u-jin',2],[334,'u-jin',3],[517,'u-jin',4],[702,'u-jout',0]])for(const [x,n] of [[3148,'Ch1'],[3292,'Ch2']]){pr(id,jk(1),c(x,y));tx(n,c(x-39,y+71),.075);if(l&&n=='Ch1')tx('– '+l+' –',c(3220,y-61),.09)}
  pr('u-phones',jk(1),c(2958,702));tx('PHONES',c(2956,776),.09);tx('CE',c(3612,78),.22);
  /* power supply with a fan opening */
  {const g=new T.Group,pt=[[3445,140],[3685,140],[3725,195],[3725,790],[3438,790],[3438,490],[3386,438],[3386,195]].map(([x,y])=>c(x,y));g.add(k.plate(pt.reverse(),.03,STL,.004));const p=c(3555,315);for(let i=0;i<4;i++){const s=new T.Shape,a0=i*Math.PI/2+.93,a1=a0+1.28,r0=.42,r1=.7;s.absarc(0,0,r1,a0,a1,false);s.absarc(0,0,r0,a1,a0,true);k.put(g,k.ext(s,.012,BL,0),p[0],p[1],.028)}k.put(g,k.cyl(.17,.012,BL),p[0],p[1],.028);k.put(b,g,0,0,.006);k.part('u-psu',g,{at:[...p,.05],n:[0,0,1],zoom:5});for(const v of [[3420,103],[3708,103],[3412,654]])scr(c(...v),.012,.11);pr('u-ac',iec(true),c(3586,662),.036)}
 }
}
