/* TriCaster Vizion in its three housings, in inches: r2 = rack of 2 units, tw = tower (HP Z4 G5), r1 = rack of 1 unit (HP Z4 Rack G5).
   Sizes from Vizrt's tech specs. Fronts and backs measured in product photos (Coremicro, Creation Networks, Markertek, Avacab): c(x, y) are dots of each photo. */
const vzM=k=>{const m={},T=k.T;return (c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:'#111111',shininess:30,...o});q.color.convertSRGBToLinear();return q})()};
const vzMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));return q};
const vzHex=(k,r,n=6,up=0)=>{const g=new k.T.CylinderGeometry(r,r,.012,n);if(up)g.rotateY(Math.PI/n);g.rotateX(Math.PI/2);return g};

function vzUnit(k,V){
 const T=k.T,P=vzM(k),R=new T.Group;R.scale.setScalar(V=='tw'?.2:.25);k.scene.add(R);
 const K='#040505',MET=k.mat('#7e8284',{metalness:.7,roughness:.32}),ZN=k.mat('#777c80',{metalness:.35,roughness:.45}),ZD=k.mat('#4b5053',{metalness:.45,roughness:.45}),CARD=k.mat('#847a6c',{metalness:.35,roughness:.45}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),WM=k.mat('#e4e4e0'),
  SH=P('#17191b'),DK=P('#0c0d0e'),PLT=P('#17191b'),BL=P('#010101',{specular:'#000000'}),BLU=k.mat('#1c49b8'),PUR=k.mat('#5a58b0'),TEA=k.mat('#6fa9bb'),Wt='#e8eaea';
 /* a side of the box: its own group, its own scale, and helpers that take dots of the photo */
 const side=(g,c)=>{const S={g,c,
  pr:(id,o,p,z=.01,x={})=>k.part(id,k.put(g,o,p[0],p[1],z),{zoom:3.4,az:-.12,el:.1,...x}),
  tx:(s,p,h,o={})=>k.put(g,k.text(s,{h,color:o.c||Wt,...(o.w?{w:o.w}:{})}),p[0],p[1],o.z||.02),
  scr:(p,z=.012,r=.1)=>k.put(g,k.screw(r),p[0],p[1],z),
  rec:(x0,y0,x1,y1,m,z=.004,t=.01)=>{const a=c(x0,y0),d=c(x1,y1);return k.put(g,k.box(d[0]-a[0],a[1]-d[1],t,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  rr:(x0,y0,x1,y1,r,m,z=.004,t=.02)=>{const a=c(x0,y0),d=c(x1,y1);return k.put(g,k.rbox(d[0]-a[0],a[1]-d[1],t,r,m,Math.min(.01,t/3)),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  edge:(x0,y0,x1,y1,m,t=.04,z=.004,dp=.02,r=.03)=>{const a=c(x0,y0),d=c(x1,y1);return k.put(g,k.frame(d[0]-a[0],a[1]-d[1],t,r,dp,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  holes:(id,pts,geo,z,at,zoom=7,m=BL)=>{const q=new T.Group;q.add(vzMany(k,geo,pts.map(p=>c(...p)),m));k.put(g,q,0,0,z);if(id)k.part(id,q,{at:[...c(...at),.02],n:[0,0,1],zoom});return q}};return S};
 /* connectors */
 const hb=()=>{const g=new T.Group;g.add(k.ring(.13,.1,.05,MET));g.add(k.ring(.105,.08,.32,MET));g.add(k.ring(.08,.035,.27,WM));g.add(k.cyl(.018,.28,GOLD));for(const x of [-1,1]){const p=k.cyl(.02,.045,MET);p.rotation.x=x*Math.PI/2;k.put(g,p,0,-x*.1,.24)}return g},
  usb=m=>{const g=new T.Group;g.add(k.frame(.55,.25,.05,.025,.02,MET));g.add(k.box(.5,.2,.02,K));k.put(g,k.box(.44,.08,.035,m),0,.035,.01);return g},
  jk=()=>{const g=new T.Group;g.add(k.cyl(.34,.05,MET,{seg:6}));g.add(k.ring(.3,.2,.13,'#a8a9a6'));g.add(k.ring(.2,.115,.2,MET));g.add(k.ring(.115,.1,.2,'#1a1c1d'));k.put(g,k.cyl(.1,.012,'#000000'),0,0,.05);return g},
  mj=col=>{const g=new T.Group;g.add(k.ring(.14,.07,.05,k.mat(col)));g.add(k.cyl(.07,.012,'#000000'));return g},
  dpS=[[-.32,-.115],[.32,-.115],[.32,.115],[-.24,.115],[-.32,.03]],dpU=dpS.map(([x,y])=>[-x,-y]),hdS=[[-.29,.12],[.29,.12],[.29,-.02],[.2,-.12],[-.2,-.12],[-.29,-.02]],
  port=(s,w)=>{const g=new T.Group;g.add(k.plate(s,.06,MET,.01));k.put(g,k.plate(s.map(([x,y])=>[x*.84,y*.8]),.012,K,0),0,0,.06);k.put(g,k.box(w,.03,.012,'#6a6f72'),0,0,.07);return g},
  mdp=()=>{const g=new T.Group;g.add(k.frame(.21,.34,.03,.03,.04,MET));g.add(k.box(.16,.29,.012,K));k.put(g,k.box(.03,.2,.012,'#6a6f72'),.01,0,.01);return g},
  iec=()=>{const g=new T.Group;g.add(k.rbox(1.12,.86,.05,.04,'#0b0c0d',.01));const o=[[-.47,-.34],[.47,-.34],[.47,.14],[.3,.33],[-.3,.33],[-.47,.14]];k.put(g,k.plate(o,.012,K,0),0,0,.05);k.put(g,k.box(.6,.24,.02,'#141617'),0,-.03,.06);for(const [x,y] of [[-.26,-.05],[.26,-.05],[0,.1]])k.put(g,k.box(.06,.17,.08,MET),x,y,.06);return g},
  rj=(col)=>{const g=new T.Group;if(col)g.add(k.box(.64,.58,.02,k.mat(col)));const u=k.rj45();u.scale.set(.82,.78,1);k.put(g,u,0,0,col?.012:0);return g},
  pwr=(r)=>{const g=new T.Group;g.add(k.rbox(r*2,r*2,.04,r*.35,'#141617',.01));k.put(g,k.ring(r*.42,r*.32,.004,'#c9cbcc'),0,-.01,.04);k.put(g,k.box(r*.1,r*.4,.004,'#c9cbcc'),0,r*.35,.042);return g};
 /* one SDI card, lying: REF at 0,0; upper row 2 4 6 8, lower row 1 3 5 7 (order from page 49 of the manual). up = card stands, REF at the bottom */
 const sdi=(S,p,up)=>{const at=(x,y)=>up?[p[0]-y,p[1]+x]:[p[0]+x,p[1]+y],o={zoom:up?2.6:2.4};S.pr('v-ref',hb(),at(0,0),.012,o);for(let i=0;i<4;i++){S.pr('v-sdi12',hb(),at(.5+.485*i,0),.012,o);S.pr('v-sdi3',hb(),at(.265+.485*i,-.23),.012,o)}};

 if(V=='r2'){
  const W=17,H=3.5,L=18.6,zf=L/2-.35,zb=-L/2,D=.3;
  {const g=new T.Group;k.put(g,k.box(W,H,L-.35-D,SH),0,0,(D-.35)/2);for(const s of [-1,1])k.put(g,k.box(.06,H*.8,D,SH),s*(W/2-.03),H*.1,zb+D/2);k.put(g,k.box(W,.06,D,SH),0,H/2-.03,zb+D/2);R.add(g);k.part('v-case',g,{at:[3,H/2,-1],n:[0,1,.2],zoom:18,el:.8})}
  /* front */
  const s=.010626,f=k.put(R,new T.Group,0,0,zf),F=side(f,(x,y)=>[(x-1024)*s,(1040-y)*s]);
  {const g=new T.Group;k.put(g,k.rbox(16.9,H,.3,.05,DK,.04),0,0,0);const bar=k.cyl(.17,16.9,P('#1d2023'));bar.rotation.y=Math.PI/2;k.put(g,bar,-8.45,H/2-.17,.13);
   const a=F.c(230.6,904),d=F.c(1817,1085),w=d[0]-a[0],h=a[1]-d[1];
   const sc=k.screen(w,h,2000,(c,A,B)=>{c.fillStyle='#020202';c.fillRect(0,0,A,B);c.save();c.scale(A/1693,B/193);c.translate(-150,-47);
     const poly=(q,col)=>{c.fillStyle=col;c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill()},
      art=(a,b)=>{c.fillStyle=a;c.fillRect(150,47,1700,193);const Q=(...x)=>poly(x,b);Q([815,47],[1190,47],[1293,115],[1293,165],[1185,240],[815,240],[704,165],[704,118]);Q([566,240],[655,176],[655,240]);Q([683,176],[683,240],[773,240]);Q([1227,47],[1425,47],[1327,118]);Q([1225,240],[1327,168],[1427,240]);Q([1472,47],[1843,47],[1843,240],[1472,240],[1362,165],[1362,118])};
     art('#020202','#8e969b');c.save();c.beginPath();c.moveTo(990,47);c.quadraticCurveTo(1120,130,1290,180);c.quadraticCurveTo(1400,205,1470,240);c.lineTo(1843,240);c.lineTo(1843,47);c.closePath();c.clip();art('#9ea7ab','#bcc8cd');c.restore();
     c.textBaseline='middle';c.font='700 48px Barlow,Arial';c.textAlign='center';c.shadowColor='#ff5a00';c.shadowBlur=26;c.fillStyle='#ffb000';c.fillText('vizrt',263,125);c.fillText('vizrt',263,125);c.shadowColor='transparent';c.fillStyle='#fff';c.font='600 46px Barlow,Arial';c.fillText('TriCaster',1705,123);c.restore()});
   k.put(g,sc,(a[0]+d[0])/2,(a[1]+d[1])/2,.312);k.put(g,k.box(16.7,.02,.01,K),0,F.c(0,1192)[1],.3);f.add(g);k.part('v-door',g,{at:[-2,.4,.34],n:[0,0,1],zoom:12})}
  for(const d of [-1,1]){const g=new T.Group,hh=H/2+.05;k.put(g,k.box(.24,hh*2,1.1,PLT),d*8.8,0,.2);const x=new T.Shape,a=(932-1148)*s/-2,r=.1;x.moveTo(-.4,-a+r);x.quadraticCurveTo(-.4,-a,-.4+r,-a);x.lineTo(.36,-a);x.lineTo(.36,a);x.lineTo(-.4+r,a);x.quadraticCurveTo(-.4,a,-.4,a-r);x.closePath();for(const y of [.88,-.88]){const h=new T.Path;h.absarc(.06,y,.13,-Math.PI/2,Math.PI/2,false);h.absarc(-.12,y,.13,Math.PI/2,Math.PI*1.5,false);x.holes.push(h)}const e=k.ext(x,.1,PLT,.01);if(d>0)e.rotation.z=Math.PI;k.put(g,e,d*9.1,0,-.25);f.add(g);k.part('v-ears',g,{at:[d*9.1,.2,0],n:[0,0,1],zoom:7})}
  /* back: the whole field lies a little deeper than the edge of the case */
  const b=k.put(R,new T.Group,0,0,zb+D);b.rotation.y=Math.PI;const q=.01042,B=side(b,(x,y)=>[(x-1023.5)*q,(1039-y)*q]),c=B.c;
  {const pp=[];[919,936,954,971,989].forEach((y,r)=>{for(let x=r%2?264:254;x<856;x+=20.1)pp.push([x,y])});for(let x=264;x<856;x+=20.1)pp.push([x,902]);B.holes('v-vents',pp,vzHex(k,.088),.006,[540,945])}
  B.rec(244,1006,855,1174,k.mat('#5f6e77',{metalness:.3,roughness:.5}),.01,.02);const z=.022,ink='#1b2226',t=(s,x,y,h,r)=>{const m=B.tx(s,c(x,y),h,{c:ink,z:.026});if(r)m.rotation.z=Math.PI/2;return m};
  B.pr('v-net',rj('#4b49a8'),c(308,1077),z);B.pr('v-net',rj('#2c3336'),c(668,1077),z);B.pr('v-net',rj('#b32230'),c(755,1072),z);
  for(const [x,ys,m] of [[308,[1118,1154],PUR],[577,[1081,1118],k.mat('#101112')],[668,[1118,1154],TEA],[755,[1118,1154],PUR]])for(const y of ys)B.pr('v-usb',usb(m),c(x,y),z);
  {const g=new T.Group,sh=[[-.36,.2],[.36,.2],[.29,-.2],[-.29,-.2]];g.add(k.box(1.22,.42,.03,MET));g.add(k.plate(sh,.14,MET,.02));k.put(g,k.plate(sh.map(([x,y])=>[x*.86,y*.78]),.012,k.mat('#7fa9b8'),0),0,0,.14);for(let r=0;r<2;r++)for(let i=0;i<5-r;i++)k.put(g,k.cyl(.022,.05,GOLD,{seg:8}),(i-2)*.11+r*.055,.05-r*.1,.145);for(const x of [-1,1])k.put(g,k.cyl(.09,.16,MET,{seg:6}),x*.5,0,0);B.pr('v-com',g,c(432.5,1068),z)}
  for(const [x,sh,w] of [[382.5,hdS,.34],[463,dpS,.4],[576.5,hdS,.34]])B.pr('v-mbv',port(sh,w),c(x,1155),z);
  for(const [y,col] of [[1058,'#4d8fd0'],[1102,'#8cc084'],[1140,'#d77f8c']])B.pr('v-mbaudio',mj(col),c(823.5,y),z);
  t('HDMI',382,1134,.09);t('DISPLAY PORT',463,1134,.09);t('HDMI',576,1134,.09);for(const [x,y] of [[263,1130],[537,1102],[633,1129],[717,1129]])t('USB',x,y,.09,1);
  /* small network drawings above the three network ports, and the mark of the serial port */
  for(const [x,y] of [[309,1037],[668,1037],[720,1037]])for(const [a,d] of [[0,.05],[-.09,-.06],[.09,-.06]])k.put(b,k.frame(.12,.08,.014,.01,.004,P(ink)),c(x,y)[0]+a,c(x,y)[1]+d,.022);
  k.put(b,k.frame(.28,.11,.014,.02,.004,P(ink)),...c(432,1037),.022);B.tx('IOIOI',c(432,1037),.06,{c:ink,z:.026});
  /* graphics card and the other card slots */
  B.rec(872,902,1246,1174,DK,.004,.008);B.rec(872,914,926,1112,P('#141617'),.012,.014);for(const y of [938,986,1033,1081])B.pr('v-mdp',mdp(),c(889,y),.02);
  {const g=B.edge(916,901,990,1105,P('#1d2022'),.04,.01,.05,.12),pp=[];for(let i=0;i<12;i++)for(const x of [956,973.5])pp.push([x,920+i*15]);for(let i=0;i<12;i++)if(i%4!=3)pp.push([907,922+i*15.6]);B.holes('v-vents',pp,new T.BoxGeometry(.125,.1,.012),.02,[960,1000])}
  B.rec(926,902,946,1174,P('#1a1d1f'),.012,.05);
  for(let i=0;i<2;i++){const x=76*i;B.rec(1011+x,904,1079+x,1137,P('#1a1d1f'),.01,.012);sdi(B,c(1044.5+x,1117),1);for(const y of [928,974,1021,1067])k.put(b,k.cyl(.05,.006,'#12351c'),...c(1066+x,y),.017)}
  {B.rec(1177,904,1233,1137,P('#1a1d1f'),.01,.012);const pp=[];for(let i=0;i<12;i++)(i%2?[1197.5]:[1188,1208]).forEach(x=>pp.push([x,926.6+i*17.3]));B.holes('v-slot',pp,vzHex(k,.082),.018,[1200,1020],5)}
  for(const x of [1205,1285,1356]){const g=k.plate([[-.26,.12],[.26,.12],[.26,-.06],[.18,-.12],[-.18,-.12],[-.26,-.06]],.03,P('#1f2224'),.005);k.put(b,g,...c(x,1149),.01)}
  B.rec(1257,904,1313,1137,P('#1a1d1f'),.01,.012);B.rec(1328,904,1384,1137,P('#1a1d1f'),.01,.012);
  for(const [x,ids,ls] of [[1285,['v-mic','v-ain','v-ain'],['','L - IN','R - IN']],[1356,['v-phones','v-aout','v-aout'],['','L - OUT','R - OUT']]]){[932,1004,1077].forEach((y,i)=>{B.pr(ids[i],jk(),c(x,y),.018);if(ls[i])B.tx(ls[i],c(x,y+38),.09,{z:.024})})}
  {const [x,y]=c(1285,969),g=new T.Group;g.add(k.rbox(.045,.08,.004,.02,Wt,0));k.put(g,k.box(.012,.05,.004,Wt),0,-.05,0);k.put(b,g,x,y,.02);const h=k.ring(.055,.042,.004,Wt);k.put(b,h,...c(1356,969),.02);for(const s of [-1,1])k.put(b,k.box(.025,.045,.006,Wt),c(1356,969)[0]+s*.05,c(1356,969)[1]-.03,.02)}
  B.scr(c(1418,1183),.012,.1);
  /* two power supplies */
  B.rec(1472,884,1760,1200,DK,.006,.01);
  for(let u=0;u<2;u++){const o=156*u,g=new T.Group,a=c(1476,888+o),d=c(1752,1036+o);k.put(g,k.box(d[0]-a[0],a[1]-d[1],.02,ZD),(a[0]+d[0])/2,(a[1]+d[1])/2,.012);
   const p=c(1559,963+o),pp=[];k.put(g,k.cyl(.74,.006,K),...p,.022);for(let r=-6;r<=6;r++)for(let i=-6;i<=6;i++){const x=i*.135+(r%2?.067:0),y=r*.117,l=Math.hypot(x,y);if(l<.71&&l>.42)pp.push([p[0]+x,p[1]+y,.032])}g.add(k.put(new T.Group,k.ring(.76,.7,.02,MET),...p,.022).parent);{const w=k.cyl(.73,.004,MET);k.put(g,w,...p,.026)}g.add(vzMany(k,vzHex(k,.058),pp,BL));k.put(g,k.cyl(.385,.02,MET),...p,.028);
   {const y=c(0,u?1190:892)[1],bar=k.cyl(.09,1.55,P('#0a0b0c'));bar.rotation.y=Math.PI/2;k.put(g,bar,p[0]-.775,y,.42);for(const s of [-1,1]){k.put(g,k.box(.1,.1,.42,P('#0a0b0c')),p[0]+s*.73,y,.21);k.put(g,k.box(.05,.75,.05,MET),p[0]+s*.73,y+(u?.38:-.38),.05)}}
   for(const x of [1500.6,1621])k.put(g,k.screw(.085),...c(x,(u?1057:1024)),.022);k.put(g,k.cyl(.075,.01,K),...c(1675,1026+o),.02);{const l=k.cyl(.07,.02,k.mat('#0c5a24'));k.put(g,l,...c(1728,1026+o),.022)}
   b.add(g);k.part('v-psu',g,{at:[...p,.05],n:[0,0,1],zoom:4.5});
   const e=iec();e.rotation.z=-Math.PI/2;B.pr('v-ac',e,c(1678.5,956+o),.022);const l=new T.Group;l.add(k.rbox(.33,.72,.3,.04,k.mat('#4f4ea6'),.02));B.pr('v-latch',l,c(1732,969+o),.02)}
  for(const p of [[243,893],[785,893],[838,905]])B.scr(c(...p),.01,.07);
 }

 if(V=='tw'){
  const W=6.65,H=15.2,L=17.5,cut=(w,h,x,y,x2,y2)=>[[-w/2+x,-h/2],[w/2-x,-h/2],[w/2,-h/2+y],[w/2,h/2-y2],[w/2-x2,h/2],[-w/2+x2,h/2],[-w/2,h/2-y2],[-w/2,-h/2+y]],FR=P('#101213');
  {const g=new T.Group,m=k.plate(cut(W,H,.42,.42,.42,.42),L-.9,P('#0b0c0d'),.03);k.put(g,m,0,0,-L/2);k.put(g,k.plate(cut(W-.2,H-.2,.5,.5,.5,.5),.12,K,0),0,0,L/2-.92);k.put(g,k.plate(cut(W,H,.9,.75,.9,.75),.7,FR,.06),0,0,L/2-.8);R.add(g);k.part('v-case',g,{at:[W/2,1,1],n:[1,0,.2],zoom:16})}
  const f=k.put(R,new T.Group,0,0,L/2-.04),F=side(f,(x,y)=>[(x-613)/138.6,H/2-(y-28)/129.8]),c=F.c;
  F.tx('hp',c(613,122),.42,{z:.03,c:'#c9cdcf'}).rotation.z=0;
  {const pp=[];for(let r=0,y=185;y<=343;y+=17.6,r++)for(let x=200+(r%2?19.5:0);x<=1028;x+=39)if(y>255||(Math.abs(x-613)<413-(255-y)*1.4))pp.push([x,y]);F.holes('v-fvents',pp,vzHex(k,.055,10),.012,[613,260],9);const q=[];for(let r=0,y=962;y<=1885;y+=17.6,r++)for(let x=180+(r%2?19.5:0);x<=1048;x+=39)if(y<1780||(Math.abs(x-613)<433-(y-1780)*1.2&&!(x<300)))q.push([x,y]);F.holes('v-fvents',q.filter(p=>!(p[0]<290&&p[1]>1670)),vzHex(k,.055,10),.012,[613,1400],9)}
  F.rr(200,370,1026,932,.05,P('#050606'),.012,.02);F.rr(208,380,1018,463,.03,P('#17191b'),.03,.02);for(const [a,d] of [[472,698],[706,926]]){const g=new T.Group,p=c(208,a),q=c(1018,d);g.add(k.rbox(q[0]-p[0],p[1]-q[1],.03,.03,P('#1b1d1f'),.01));f.add(k.put(g,new T.Group,0,0,0).parent);g.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,.03);k.part('v-bays',g,{at:[1.6,0,.04],n:[0,0,1],zoom:6})}
  F.tx('vizrt',c(612,585),.62,{c:'#ee6a35',z:.068});
  front(F,{p:[267,420],l:[324,420],h:[372,418],a:[[460,419],[570,419]],u:[[681,419],[790,419]],c:[920,419]},.05,.27);
  {const p=c(219,1738),s=k.screen(.75,.72,220,(g,A,B)=>{g.fillStyle='#1257a8';g.fillRect(0,0,A,B);g.fillStyle='#6fc7e6';g.fillRect(A*.74,0,A*.26,B*.55);g.fillRect(0,B*.76,A*.7,B*.24);g.fillStyle='#fff';g.font='600 34px Barlow,Arial';g.fillText('intel',14,38);g.font='600 58px Barlow,Arial';g.fillText('xeon',12,130)});k.put(f,s,...p,.02)}
  F.tx('Z4',c(615,1932),.3,{z:.03,c:'#dfe2e4'});
  /* back */
  const b=k.put(R,new T.Group,0,0,-L/2);b.rotation.y=Math.PI;const B=side(b,(x,y)=>[(x-155)/134.3-W/2,H/2-(y-30)/130]),d=B.c;
  k.put(b,k.plate(cut(W-.68,H-.68,.34,.34,.34,.34),.02,ZN,.004),0,0,0);
  for(const p of [[336,60],[823,60],[188,155],[188,383],[188,832],[188,1343],[188,1488],[188,1883],[336,1970],[729,1970]]){k.put(b,k.ring(.11,.06,.03,ZN),...d(...p),.01);k.put(b,k.cyl(.06,.012,K),...d(...p),.012)}
  const slant=(id,x0,y0,x1,y1,n,at)=>{const pp=[];for(let y=y0,r=0;y<=y1;y+=19,r++)for(let x=x0+(r%2?14:0);x<=x1;x+=28)pp.push([x,y]);const g=new T.BoxGeometry(.075,.2,.012);g.rotateZ(-.85);return B.holes(id,pp,g,.03,at)};
  B.rr(218,88,925,238,.12,ZD,.014,.012);slant('v-vents',240,128,785,228,0,[510,180]);B.edge(218,88,925,238,ZN,.05,.014,.09,.12);
  {const g=new T.Group,a=d(222,258),e=d(822,506);k.put(g,k.box(e[0]-a[0],a[1]-e[1],.05,ZN),(a[0]+e[0])/2,(a[1]+e[1])/2,.03);b.add(g);k.part('v-psu',g,{at:[...d(400,270),.06],n:[0,0,1],zoom:5})}slant('v-vents',240,302,520,478,0,[400,390]).position.z=.058;
  B.edge(545,330,810,440,ZN,.04,.05,.06,.1);{const g=iec();g.scale.setScalar(.95);B.pr('v-ac',g,d(692,382),.056)}k.put(b,k.cyl(.055,.02,k.mat('#0d5a26')),...d(571,380),.056);for(const x of [240,812])for(const y of [296,469])B.scr(d(x,y),.056,.12);
  B.tx('ANT',d(672,532),.14,{c:'#7d8386',z:.026});B.rec(725,527,778,578,k.mat(K),.024,.012);for(const p of [[555,530],[555,570],[608,528],[660,558]])k.put(b,k.cyl(.055,.012,K),...d(...p),.02);
  /* light plate with the computer ports */
  B.rr(215,530,362,1283,.04,k.mat('#c3c7ca',{metalness:.15,roughness:.5}),.018,.02);
  {const g=new T.Group;g.add(k.ring(.18,.15,.03,MET));g.add(k.cyl(.15,.05,'#8c9194'));k.put(g,k.ring(.07,.05,.004,'#23282b'),0,0,.05);B.pr('v-rpower',g,d(246,563),.036)}{const g=mj('#0c0d0e');g.scale.setScalar(1.25);B.pr('v-rheadset',g,d(243,641),.036)}
  B.rr(229,722,302,898,.06,P('#08090a'),.034,.03);{const u=rj();u.rotation.z=Math.PI/2;B.pr('v-net10',u,d(265,832),.062);const v=rj();v.rotation.z=Math.PI/2;v.scale.setScalar(.95);B.pr('v-net1',v,d(263,996),.038)}B.tx('AMT',d(322,996),.12,{c:'#23282b',z:.042}).rotation.z=-Math.PI/2;B.rec(340,960,362,1032,k.mat('#e8541d'),.036,.01);
  for(const y of [1108,1220])for(const x of [247,292,338]){const u=usb(BLU);u.rotation.z=Math.PI/2;B.pr('v-rusb',u,d(x,y),.04)}B.rec(215,1153,362,1176,k.mat('#1668c4'),.036,.01);
  /* fan */
  B.rr(365,600,1000,1240,.35,ZD,.022,.012);B.edge(365,600,1000,1240,ZN,.09,.02,.07,.35);{const pp=[];for(let r=0,y=634;y<=1235;y+=25.7,r++)for(let x=390+(r%2?15.25:0);x<=978;x+=30.5){const ex=Math.max(0,430-x,x-945),ey=Math.max(0,690-y,y-1185);if(ex/40+ey/56<1.02)pp.push([x,y])}B.holes('v-fan',pp,vzHex(k,.105),.03,[680,920],6)}
  /* card cage */
  B.rr(212,1284,784,1946,.1,ZD,.018,.01);B.edge(212,1284,784,1946,ZN,.05,.018,.08,.1);const yc=[1340,1440,1540,1640,1742,1843];
  for(const y of [1390,1492,1592,1693,1795,1893]){const a=d(235,y),e=d(765,y),r=k.cyl(.045,e[0]-a[0],ZN);r.rotation.y=Math.PI/2;k.put(b,r,a[0],a[1],.05)}
  for(const i of [0,2,3]){B.rec(222,yc[i]-34,768,yc[i]+34,ZD,.03,.012);const g=B.edge(290,yc[i]-24,735,yc[i]+24,ZN,.02,.034,.012,.17);}
  B.rec(222,1408,768,1474,P('#101112'),.03,.014);for(const x of [370,483,590,697])B.pr('v-dp',port(dpS,.4),d(x,1427),.038);{const pp=[];for(let x=325;x<745;x+=30)pp.push([x,1460]);B.holes('v-vents',pp,new T.BoxGeometry(.16,.11,.012),.042,[520,1460])}
  for(const y of [1742,1843]){B.rec(235,y-32,768,y+32,CARD,.03,.014);const q=side(b,d);sdi({...B,pr:(id,o,p,zz,x)=>B.pr(id,o,p,.04,x)},d(285,y-16));for(const s of [-22,22])k.put(b,k.cyl(.05,.012,K),...d(638,y+s),.034)}
  /* right edge: label, lock slot, latches */
  B.rec(868,280,1000,370,k.mat('#d9dbdc'),.022,.006);B.rec(886,430,922,462,k.mat(K),.02,.012);{const g=k.rbox(.62,.5,.12,.05,P('#0d0e0f'),.02);for(const y of [1366,1942]){const u=new T.Group;u.add(k.rbox(.62,.5,.12,.05,P('#0d0e0f'),.02));B.pr('v-panel',u,d(868,y),.02,{zoom:5})}}
  for(const p of [[830,1615],[830,1828]])k.put(b,k.cyl(.075,.012,K),...d(...p),.02);{const p=d(850,1695);k.put(b,k.screen(.29,1.19,60,(g,A,B)=>{g.fillStyle='#e8eaea';g.fillRect(0,0,A,B);g.fillStyle='#222';for(let y=14;y<B-14;y+=7)g.fillRect(12,y,A-24,y%3+1.5)}),...p,.024)}
 }

 if(V=='r1'){
  const W=17.25,H=1.69,L=24.7,TOP=k.mat('#7f8386',{metalness:.5,roughness:.4});
  {const g=new T.Group;k.put(g,k.box(W,H,L-.5,TOP),0,0,-.25);R.add(g);k.part('v-case',g,{at:[2,H/2,0],n:[0,1,.2],zoom:18,el:.8})}
  {const pp=[],t=k.put(R,new T.Group,0,H/2+.004,-L/2+.6);for(let r=0;r<3;r++)for(let i=0;i<38;i++)pp.push([-2.9+i*.155,r*.15,0]);t.rotation.x=-Math.PI/2;t.add(vzMany(k,new T.BoxGeometry(.1,.1,.012),pp,BL));k.part('v-topvent',t,{at:[0,.2,0],n:[0,0,1],zoom:8})}
  /* front */
  const f=k.put(R,new T.Group,0,0,L/2-.4),F=side(f,(x,y)=>[(x-499)/900*17.25,(606-y)/82*1.69]),c=F.c,ff=(x,y)=>[x/4,555+y/4],gg=(x,y)=>[490+x/3.92,555+y/3.92],N=P('#17191a'),N2=P('#1f2123');
  {const g=new T.Group;g.add(k.rbox(17.3,H,.36,.03,N,.02));f.add(g);k.part('v-front',g,{at:[-7.9,.3,.38],n:[0,0,1],zoom:8})}
  const zz=.36;F.tx('hp',c(...ff(290,128)),.3,{z:zz+.012,c:'#b9bdbf'});
  {const a=ff(362,55),d=ff(1595,190);F.rr(a[0],a[1],d[0],d[1],.04,N2,zz,.03)}
  const q=(x,y)=>ff(x,y);front(F,{p:q(456,122),l:q(543,122),h:q(615,122),a:[q(747,120),q(911,120)],u:[q(1077,122),q(1242,122)],c:q(1436,118)},zz+.03,.21);
  const cells=(S,id,x0,y0,nx,ny,px,py,w,h,z,at,skip)=>{const pp=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(!skip||!skip(i,j))pp.push([x0+i*px,y0+j*py]);return S.holes(id,pp,new T.BoxGeometry(w,h,.012),z,at)};
  for(const x of [260,948]){const g=new T.Group,a=c(...ff(x,218)),d=c(...ff(x+650,350)),w=d[0]-a[0],h=a[1]-d[1];g.add(k.rbox(w,h,.05,.04,N2,.01));k.put(g,k.box(w*.5,h*.5,.004,BL),-w*.1,0,.05);for(let i=1;i<14;i++)k.put(g,k.box(.02,h*.5,.01,N2),-w*.35+i*w*.5/14,0,.052);for(const y of [-1,1])k.put(g,k.box(w*.5,.02,.01,N2),-w*.1,y*h*.09,.052);k.put(g,k.rbox(w*.2,h*.72,.03,.03,P('#26292b'),.01),w*.32,0,.05);g.position.set((a[0]+d[0])/2,(a[1]+d[1])/2,zz);f.add(g);k.part('v-trays',g,{at:[0,0,.06],n:[0,0,1],zoom:4})}
  {const a=ff(1652,90);cells(F,'v-fvents',a[0],a[1],5,5,47/4,64/4,.17,.19,zz+.004,[a[0]+24,a[1]+32])}
  for(const [x,l] of [[218,38],[680,500]]){const g=new T.Group,p=c(...gg(x,196)),r=.62;g.add(k.rbox(1.95,H-.1,.05,.03,N2,.01));k.put(g,k.box(1.36,1.36,.006,K),0,0,.05);k.put(g,k.cyl(.3,.03,'#33373a'),0,0,.052);for(let i=0;i<7;i++){const a=i*2*Math.PI/7,b=k.box(.34,.14,.004,'#222628');b.rotation.z=a;k.put(g,b,Math.cos(a)*.44,Math.sin(a)*.44,.06)}
   for(let i=0;i<9;i++){k.put(g,k.box(.026,1.36,.02,N),-.68+i*.17,0,.08);k.put(g,k.box(1.36,.026,.02,N),0,-.68+i*.17,.08)}for(const u of [-1,1])for(const v of [-1,1])k.put(g,k.cyl(.07,.02,'#2d3133'),u*.62,v*.62,.09);k.put(g,k.rbox(.2,H-.25,.12,.03,P('#24272a'),.02),.93,0,.05);const e=c(...gg(l,320));k.put(g,k.cyl(.03,.012,'#8fa59a'),e[0]-p[0],e[1]-p[1],.05);k.put(f,g,...p,zz);k.part('v-psu',g,{at:[0,0,.1],n:[0,0,1],zoom:4})}
  {const a=gg(895,95),pp=[];cells(F,'v-fvents',a[0],a[1],19,5,48.3/3.92,52/3.92,.18,.2,zz+.004,[a[0]+100,a[1]+26])}
  for(const s of [-1,1]){const g=new T.Group;k.put(g,k.box(.9,.24,.7,N),s*9.05,.6,.12);k.put(g,k.box(.9,.24,.7,N),s*9.05,-.6,.12);k.put(g,k.box(.5,H,.5,N),s*8.8,0,.1);const n=k.cyl(.28,.3,P('#1f2224'));k.put(g,n,s*9.05,0,.3);const n2=k.cyl(.24,.34,P('#2b2f31'));k.put(g,n2,s*9.05,0,.3);for(const a of [0,Math.PI/2]){const x=k.box(.2,.045,.012,K);x.rotation.z=a;k.put(g,x,s*9.05,0,.645)}f.add(g);k.part('v-ears',g,{at:[s*9.05,0,.66],n:[0,0,1],zoom:4})}
  /* back */
  const b=k.put(R,new T.Group,0,0,-L/2);b.rotation.y=Math.PI;const B=side(b,(x,y)=>[(x-503)/948*17.25,(708.5-y)/99*1.69]),d=B.c,bb=(x,y)=>[20+x/3.92,650+y/3.92],cc=(x,y)=>[490+x/4,650+y/4],bq=(x,y)=>d(...bb(x,y)),cq=(x,y)=>d(...cc(x,y));
  k.put(b,k.box(W,H,.02,k.mat('#878b8e',{metalness:.3,roughness:.45})),0,0,0);
  {const a=bb(155,70),e=bb(1080,250);B.rec(...a,...e,ZD,.012,.01);B.edge(...a,...e,ZN,.05,.01,.06);const g=bb(180,65),h=bb(1055,185);B.rec(...g,...h,P('#121314'),.022,.014);for(const x of [308,480,652,836])B.pr('v-dp',port(dpS,.4),bq(x,145),.032);const pp=[];for(let x=245;x<=880;x+=42)pp.push(bb(x,88));B.holes('v-vents',pp,new T.BoxGeometry(.15,.13,.012),.034,bb(560,88));for(const x of [210,910])B.scr(bq(x,85),.03,.07)}
  {const a=bb(136,258),e=bb(722,408);B.rec(...a,...e,k.mat('#d4d7d9'),.014,.012);B.rec(...bb(140,370),...bb(527,408),k.mat('#1e93bd'),.022,.008);B.rec(...bb(530,258),...bb(567,405),k.mat('#e8641f'),.022,.008);for(const x of [273,457])B.pr('v-rusb',usb(BLU),bq(x,337),.022);const u=rj();u.scale.setScalar(.95);B.pr('v-net1',u,bq(643,325),.022)}
  {const a=bb(792,305),pp=[];for(let i=0;i<8;i++)for(let j=0;j<3;j++)pp.push(bb(792+i*48,300+j*50));for(const y of [188,245])pp.push(bb(1127,y));B.holes('v-vents',pp,new T.BoxGeometry(.18,.17,.012),.012,bb(960,340))}
  for(const [x,l] of [[1272,'2'],[1482,'1']]){const e=iec();e.rotation.z=-Math.PI/2;e.scale.set(.86,.86,1);B.pr('v-ac',e,bq(x,210),.012);B.tx(l,bq(x,392),.12,{c:'#a3a8ab',z:.016})}
  {const pp=[];for(let i=0;i<12;i++)for(let j=0;j<3;j++)if(!(j==2&&i>1))pp.push(bb(1650+i*52,110+j*62));for(let i=0;i<2;i++)for(let j=0;j<3;j++)pp.push(bb(1650+i*52,240+j*57));B.holes('v-vents',pp,new T.BoxGeometry(.19,.19,.012),.012,bb(1930,140));
   const q=[];for(let i=0;i<4;i++)for(const y of [217,302,360])q.push(cc(472+i*46,y));B.holes('v-vents',q,new T.BoxGeometry(.17,.17,.012),.012,cc(540,300))}
  B.rr(464,708,541,742,.08,P('#08090a'),.012,.04);B.pr('v-net10',rj(),d(513,723),.05);{const g=pwr(.19);B.pr('v-rpower',g,cq(347,325),.012)}
  k.put(b,k.box(.55,.45,.02,ZN),...cq(490,130),.012);for(const p of [[490,130],[385,125],[598,125],[678,335]])k.put(b,k.cyl(.06,.02,K),...cq(...p),.014);
  {const a=cc(760,62),e=cc(1690,382);B.rec(...a,...e,ZD,.012,.01);B.edge(...a,...e,ZN,.05,.01,.07);B.rec(...cc(785,70),...cc(1660,205),CARD,.022,.014);const r=k.cyl(.04,3.8,ZN);r.rotation.y=Math.PI/2;k.put(b,r,...cq(790,225),.05);sdi({pr:(id,o,p,z,x)=>B.pr(id,o,p,.036,x)},cq(845,112));for(const y of [105,180])k.put(b,k.cyl(.055,.012,K),...cq(1400,y),.032);
   const g=new T.Group,p=cq(1222,300);g.add(k.box(3.95,.55,.014,ZD));g.add(k.put(new T.Group,k.frame(3.3,.38,.03,.18,.012,ZN),0,0,.01).parent);k.put(b,g,...p,.022);k.part('v-slot2',g,{at:[0,0,.03],n:[0,0,1],zoom:4})}
  {const pp=[];for(let i=0;i<4;i++)for(let j=0;j<3;j++)pp.push(cc(1752+i*24,130+j*34));B.holes('v-vents',pp,new T.BoxGeometry(.07,.1,.012),.012,cc(1790,160));const g=new T.Group;g.add(k.rbox(.34,.5,.04,.06,k.mat('#d4d7d9'),.01));k.put(g,k.rbox(.14,.26,.012,.04,K,0),0,0,.04);B.pr('v-lock',g,cq(1795,330),.012);B.rec(...cc(1878,235),...cc(1902,295),k.mat(K),.012,.012)}
  for(const p of [[38,658],[38,722],[38,738],[989,660],[989,722]])B.scr(d(p[0]>500?965:p[0],Math.max(668,p[1])),.012,.07);
 }
 /* row of ports on the front of the two HP boxes */
 function front(F,o,z,r){const c=F.c,m=(id,g,p,x)=>F.pr(id,g,c(...p),z,x);m('v-power',pwr(r),o.p);
  {const g=new T.Group;g.add(k.cyl(.025,.012,'#7d8284'));k.put(g,k.frame(.09,.09,.012,.01,.004,'#9a9ea0'),0,-r-.06,0);m('v-drive',g,o.l)}
  {const g=new T.Group;g.add(k.ring(.1,.07,.02,'#0b0c0d'));g.add(k.cyl(.07,.012,'#000000'));m('v-headset',g,o.h)}
  o.a.forEach(p=>m('v-fusb',usb(k.mat('#101112')),p));o.u.forEach(p=>{const u=k.usbc();u.scale.setScalar(.95);m('v-usbc',u,p)});
  {const g=new T.Group;g.add(k.frame(1.02,.14,.025,.03,.02,'#2a2d2f'));g.add(k.box(.97,.09,.012,K));m('v-card',g,o.c)}}
}
