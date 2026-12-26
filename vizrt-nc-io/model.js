/* NewTek NC1 I/O, NC1 I/O IP and NC2 I/O. Inches. The backs follow the pictures on the manual pages (NC1 p. 7, IP p. 4, NC2 p. 7),
   the cases the size drawings (NC1 p. 30, IP p. 21, NC2 p. 30 and 31). Numbers are dots of those pictures. */
/* 1RU case of the NC1 modules and of the TalkShow (vizrt-talkshow uses it too): 16.75 x 1.70 x 16.19 inches, door on the front.
   draw(ctx, w, h) paints the door plate of 16.5 x o.h inches at o.y; o.name = part number for the print */
function ncCase(k,L,R,o){
 const {T,P,K,Wt,MET}=L,G=()=>new T.Group;let door=null;
  const W=16.75,H=1.7,Dp=16.19,SH=P('#17191b'),DK=P('#0c0d0e'),zf=Dp/2,zb=-Dp/2;
  {const g=G();k.put(g,k.box(W,H,Dp,SH),0,0,0);for(const [x,z] of [[-8.1,7.6],[-8.1,2.6],[-8.1,-2.6],[-8.1,-7.6],[8.1,7.6],[8.1,2.6],[8.1,-2.6],[8.1,-7.6],[-3,7.6],[3,7.6]]){const s=k.screw(.09);s.rotation.x=-Math.PI/2;k.put(g,s,x,H/2,z)}for(const s of [-1,1])for(const z of [-7.4,-3,1.5]){const q=k.screw(.08);q.rotation.y=s*Math.PI/2;k.put(g,q,s*W/2,0,z)}R.add(g);k.part('n-case',g,{at:[2,H/2,0],n:[0,1,.2],zoom:19,el:.8})}
  /* rack ears */
  for(const s of [-1,1]){const g=G();k.put(g,k.box(.1,1.62,1.5,DK),s*(W/2+.06),0,-.35);k.put(g,k.box(.55,1.62,.1,DK),s*(W/2+.3),0,.42);k.put(g,k.box(.1,1.62,.3,DK),s*(W/2+.53),0,.32);const e=k.frame(.95,.6,.1,.17,.25,DK);k.put(g,e,s*(W/2+.55),0,-.35);k.put(R,g,0,0,zf);k.part('n-ears',g,{at:[s*(W/2+.4),.1,.5],n:[0,0,1],zoom:6})}
  /* plate behind the door, with the switch */
  const f=k.put(R,G(),0,0,zf);k.put(f,k.box(W-.1,H-.1,.05,P('#1f2224')),0,0,0);
  {const g=G();g.add(k.ring(.3,.23,.06,MET));g.add(k.cyl(.23,.09,P('#2a2d30')));k.put(g,k.ring(.15,.11,.02,k.mat('#2f8bff',{emissive:'#1a6cff',emissiveIntensity:.8})),0,0,.08);k.put(f,g,-W/2+1.06,.02,.05);k.part('n-power',g,{at:[0,0,.1],n:[0,0,1],zoom:4.5})}
  {const h=k.put(f,G(),0,-H/2+.04,.12),g=G();h.add(g);const fx=x=>(x-960)/98.5;k.put(g,k.rbox(W-.06,H-.1,.24,.06,P('#1b1d1f'),.04),0,H/2-.05,0);
   k.put(g,k.screen(16.5,o.h,1600,o.draw),0,H/2+o.y,.25);
   k.part('n-door',g,{at:[1,H/2+.1,.3],n:[0,0,1],zoom:9});if(o.name)k.part('n-name',k.put(g,k.box(o.name[0],.24,.002,k.mat('#000',{transparent:true,opacity:0})),o.name[1],H/2+o.name[2],.26),{at:[0,0,0],n:[0,0,1],zoom:6});
   door={set:v=>{h.rotation.x=v*1.75}}}
 return {door,W,H,zb}}
function ncBuild(k,id){
 const L=obLib(k),{T,P,K,Wt,MET,BL,GOLD}=L,G=()=>new T.Group,R=G();R.scale.setScalar(.25);k.scene.add(R);let door=null;
 const hd=m=>{const g=G();g.add(k.ring(.16,.1,.08,m));g.add(k.ring(.125,.085,.32,m));g.add(k.cyl(.085,.24,P('#8f8b80')));g.add(k.cyl(.022,.3,GOLD));for(const s of [-1,1])k.put(g,k.cyl(.022,.05,m),s*.13,0,.26);return g};
 const usb3=()=>{const g=G();g.add(k.frame(.57,.24,.05,.025,.02,MET));g.add(k.box(.52,.19,.02,K));k.put(g,k.box(.46,.08,.035,k.mat('#1183d6')),0,.03,.01);return g};
 const rj=()=>{const u=k.rj45();u.scale.set(.98,.95,1);return u};
 const hexes=(F,pts,r)=>{const g=new T.CylinderGeometry(r,r,.012,6);g.rotateX(Math.PI/2);return obMany(k,g,pts.map(p=>[...F.c(...p),.006]),BL)};
 const row=(y,x0,x1,s)=>{const a=[];for(let x=x0;x<=x1+.1;x+=s)a.push([x,y]);return a};
 const ce=(F,x,y)=>{F.tx('CE',F.c(x,y),.2,{w:500});};
 const bin=(F,x,y)=>{const p=F.c(x,y),b=(w,h,a,c,r=0)=>{const q=k.box(w,h,.004,Wt);q.rotation.z=r;k.put(F.b,q,p[0]+a,p[1]+c,.012)};b(.02,.17,-.055,.05,.12);b(.02,.17,.055,.05,-.12);b(.15,.02,0,.14);b(.1,.02,0,-.03);b(.02,.28,0,.05,.85);b(.02,.28,0,.05,-.85);b(.24,.06,0,-.16)};
 if(id!='nc2'){
  const IP=id=='ip',cs=ncCase(k,L,R,{h:.72,y:.17,name:IP&&[4.2,5.6,-.08],draw:(c,A,B)=>{c.fillStyle='#050607';c.fillRect(0,0,A,B);const q=c.createLinearGradient(A*.42,0,A*.7,0);q.addColorStop(0,'rgba(120,128,132,0)');q.addColorStop(1,'rgba(120,128,132,.55)');c.fillStyle=q;c.beginPath();c.moveTo(A*.3,0);c.lineTo(A*.708,0);c.lineTo(A*.683,B);c.lineTo(A*.3,B);c.fill();c.fillStyle='#1c5f9d';c.fillRect(0,B*.62,A,B*.05);
    if(IP){L.logo(c,A*.035,B*.36,B*.27);c.fillStyle='#dfe3e4';c.font=`500 ${B*.2}px Barlow,Arial`;c.textAlign='right';c.textBaseline='middle';c.fillText('NC1 I/O IP  |  Studio Input/Output Module',A*.968,B*.84)}}}),{W,H,zb}=cs;door=cs.door;
  /* back */
  const b=k.put(R,G(),0,0,zb);b.rotation.y=Math.PI;const F=L.side(b,978,111,116.8),{c,pr,tx,scr}=F;k.put(b,k.box(W,H,.02,P('#1c1e20')),0,0,-.008);
  k.put(b,hexes(F,[...row(42,157,430,29.2),...row(67,171,430,29.2),...row(93,157,345,29.2),...row(118,171,345,29.2),...row(143,157,345,29.2),...row(168,171,330,29.2)],.105),0,0,.004);
  for(const y of [55,170]){scr(c(43,y),.1);}
  for(const [x,w] of [[69,.03],[785,.05],[1326,.05]])k.put(b,k.box(w,1.55,.02,MET),...c(x,111),.004);
  for(const y of [64,101])pr('n-usb2',L.usb('#1c1e20'),c(106,y));pr('n-ps2',(()=>{const g=G();g.add(k.ring(.23,.18,.06,MET));const a=k.cyl(.18,.03,k.mat('#5fae62'));g.add(a);k.put(g,k.box(.17,.34,.012,k.mat('#8a63c9')),.09,0,.03);for(let i=0;i<6;i++){const t=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.02,.01,K),Math.cos(t)*.11,Math.sin(t)*.11,.045)}k.put(g,k.box(.05,.12,.01,K),0,.02,.045);return g})(),c(106,156));
  for(const y of [114,171])pr('n-hdmi',L.hdmi(),c(392,y));
  for(const x of [499,604]){pr('n-eth',rj(),c(x,75));for(const y of [130,168])pr('n-usb3',usb3(),c(x,y))}
  [['#e59a35',683,53,'n-mb'],['#3d4143',683,106,'n-mb'],['#8f9497',683,157,'n-mb'],['#7fc6d4',741,53,'n-mb'],['#c9d76a',741,106,'n-hp'],['#e2a48c',741,157,'n-mb']].forEach(([m,x,y,i])=>pr(i,L.mj(m),c(x,y)));
  if(!IP){k.put(b,hexes(F,[...row(46,1120,1180,29),...row(71,1134,1170,29),...row(98,1120,1180,29),...row(123,1134,1225,29),...row(148,1178,1240,29),...row(148,828,830,29),...row(173,814,1225,29)],.105),0,0,.004);
   const N=[['n-gl',851,88],['n-s1',905,88],['n-s2',960,88],['n-s3',1014,88],['n-s4',1069,88],['n-s5',877,114],['n-s6',932,114],['n-s7',987,114],['n-s8',1042,114]];N.forEach(([i,x,y])=>pr(i,hd(k.mat('#c79a35',{metalness:.7,roughness:.3})),c(x,y),.01,{zoom:2.8}));
   [1,2,3,4].forEach((n,i)=>tx(n+'',c(905+i*54.7,53),.12));[5,6,7,8].forEach((n,i)=>tx(n+'',c(877+i*55,147),.12));tx('INPUT',c(823,54),.12);tx('OUTPUT',c(1128,147),.12);tx('GL',c(812,88),.13);
   F.line([862,54],[876,54]);F.line([1075,147],[1092,147]);F.line([834,70],[799,70],[799,107],[834,107]);{const p=c(1222,70),q=k.text('N',{h:.27,color:'#050606',w:700});k.put(b,q,p[0],p[1],.015)}}
  else{const t=(x,y)=>[(x-107)*1.121,(y-587)*1.121+111];const pts=[];const r2=(y,x0,x1)=>{for(let x=x0;x<=x1;x+=26)pts.push(t(x,y))};r2(530,836,1206);r2(552,901,930);r2(552,1096,1180);r2(574,914,916);r2(574,1084,1230);r2(596,901,930);r2(596,1096,1240);r2(619,836,1206);r2(641,849,1218);k.put(b,hexes(F,pts,.105),0,0,.004);
   pr('n-res',hd(MET),c(...t(867,572)));tx('GL',c(...t(839,574)),.09);
   [['n-sfpa',975],['n-sfpb',1037]].forEach(([i,x])=>{const g=G();g.add(k.frame(.55,.45,.16,.03,.02,k.mat('#b9b198',{metalness:.6,roughness:.35})));g.add(k.box(.5,.4,.03,K));for(const s of [-1,1]){k.put(g,k.box(.2,.25,.02,'#000000'),s*.115,-.03,.12);k.put(g,k.frame(.23,.29,.13,.025,.01,k.mat('#8b8674',{metalness:.5,roughness:.4})),s*.115,-.03,.02)}k.put(g,k.box(.5,.05,.12,k.mat('#d8d2bb',{metalness:.5,roughness:.35})),0,.19,.05);pr(i,g,c(...t(x,573)),.01,{zoom:2.8})})}
  ce(F,1282,IP?68:72);bin(F,1282,142);
  /* power */
  {const g=G();for(const [x0,x1] of [[1374,1616],[1626,1866]]){const a=c(x0,111),d=c(x1,111);k.put(g,k.box(d[0]-a[0],1.58,.05,P('#222426')),(a[0]+d[0])/2,a[1],.005);const e=G(),o=[[-.3,-.47],[.12,-.47],[.3,-.3],[.3,.3],[.12,.47],[-.3,.47]].map(([x,y])=>[-x,y]).reverse();e.add(k.rbox(.92,1.16,.12,.06,P('#2b2e30'),.02));k.put(e,k.plate(o,.012,K,0),0,0,.12);for(const [x,y] of [[-.1,0],[.06,.27],[.06,-.27]])k.put(e,k.box(.14,.05,.04,MET),x,y,.125);k.put(g,e,...c((x0+x1)/2+40,105),.05);
    const q=k.cable([[0,-.62,0],[0,-.6,.38],[0,-.4,.52],[0,.4,.52],[0,.6,.38],[0,.62,0]],.1,k.mat('#d3d6d7',{metalness:.85,roughness:.2}));k.put(g,q,...c(x0+82,111),.05)}
   b.add(g);k.part('n-ac',g,{at:[...c(1620,111),.4],n:[0,0,1],zoom:5});for(const x of [1357,1882])for(const y of [43,181])k.put(b,k.cyl(.075,.012,'#000000'),...c(x,y),.004)}
 }else{
  const W=17.22,H=1.68,Dp=22.73,zf=Dp/2,zb=-Dp/2,SH=k.mat('#8d9294',{metalness:.35,roughness:.5}),SV=k.mat('#a4a8a9',{metalness:.35,roughness:.45}),LG=P('#26282a'),X2=1448;
  const cx=x=>(x-978)/113.6;
  {const g=G(),s=-cx(X2);/* the third with the power supplies ends .77 in earlier */
   k.put(g,k.box(W/2-s,H,Dp,SH),(W/2+s)/2,0,0);k.put(g,k.box(W/2+s,H,Dp-.77,SH),-(W/2-s)/2,0,.385);R.add(g);k.part('n-case',g,{at:[2,H/2,0],n:[0,1,.2],zoom:22,el:.8})}
  /* front bezel, 58.6 dots per inch */
  const f=k.put(R,G(),0,0,zf),fx=x=>(x-576)/58.6,fy=y=>(1529-y)/58.6;
  {const g=G();const sh=[],n=24;for(let i=0;i<=n;i++){const x=-9.485+18.97*i/n;sh.push([x,.46*(1-(x/9.485)**2)+.02])}sh.push([9.485,-.005],[-9.485,-.005]);const o=k.plate(sh.slice().reverse(),H,P('#111314'),.02);o.rotation.x=Math.PI/2;k.put(g,o,0,H/2,0);
   const zc=x=>.46*(1-(x/9.485)**2)+.05;
   for(const [a,b2,m] of [[20,53,'#2b2d2f'],[79,137,'#2b2d2f'],[1015,1073,'#2b2d2f'],[1099,1132,'#2b2d2f']]){const x=(fx(a)+fx(b2))/2,q=k.box(fx(b2)-fx(a),H-.02,.03,P(m));q.rotation.y=Math.atan(2*.46*x/9.485**2);k.put(g,q,x,0,zc(x))}
   f.add(g);k.part('n-bezel',g,{at:[0,.5,.5],n:[0,0,1],zoom:10});
   const pts=[],add=(x,y)=>pts.push([fx(x),fy(y),zc(fx(x))-.018]);[1493,1506.4,1519.8,1533.2,1546.6,1560].forEach((y,r)=>{const o=[0,-7,-14,-7,-14,-7][r];for(let i=0;i<24;i++){const x=177+o+i*13.8;if(x>478)continue;if(Math.hypot(x-198,y-1531)<20)continue;if(r==3&&(Math.abs(x-256)<8||Math.abs(x-356)<8||Math.abs(x-412)<8))continue;add(x,y)}
    for(let i=0;i<25;i++){const x=(r%2?675:682)+(r==4||r==2||r==0?0:0)+i*13.8;if(x>998)continue;if(r==0&&x>742&&x<988)continue;if(r==1&&x>748&&x<970)continue;add(x,y)}});
   const cg=new T.CylinderGeometry(.105,.105,.012,18);cg.rotateX(Math.PI/2);k.put(g,obMany(k,cg,pts,P('#5e6264')),0,0,.01);
   const pw=G();pw.add(k.cyl(.24,.03,P('#5e6264')));k.put(g,pw,fx(198),fy(1531),zc(fx(198))-.02);k.part('n-round',pw,{at:[0,0,.1],n:[0,0,1],zoom:4.5});
   const lg=k.screen(2.9,.8,500,(c,A,B)=>{c.fillStyle='#060707';c.fillRect(0,0,A,B);L.logo(c,A*.12,B*.5,B*.42)});k.put(g,lg,0,.02,zc(0)+.005)}
  for(const s of [-1,1]){const g=G();k.put(g,k.box(.85,H-.05,.9,LG),s*(W/2+.42),0,-.45);f.add(g);k.part('n-ears',g,{at:[s*(W/2+.5),.1,.1],n:[0,0,1],zoom:6})}
  /* back */
  const b=k.put(R,G(),0,0,zb);b.rotation.y=Math.PI;const F=L.side(b,978,972,113.6),{c,pr,tx,scr}=F,DG=P('#0a0b0c');
  const gr=(x0,x1,y0,y1,nx,ny,s=.12,z=.008)=>{const q=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)q.push([...c(nx>1?x0+(x1-x0)*i/(nx-1):x0,ny>1?y0+(y1-y0)*j/(ny-1):y0),z]);k.put(b,obMany(k,new T.BoxGeometry(s,s,.012),q,BL),0,0,.004)};
  const box=(x0,y0,x1,y1,m,z=.004,t=.02)=>F.rec(x0,y0,x1,y1,m,z,t);
  box(0,874,X2,1072,SV,0,.02);box(40,888,122,908,P('#4a4d4f'),.01,.12);box(94,948,136,1026,DG,.012);gr(38,82,996,1040,3,3);
  box(155,890,582,1050,P('#75797b'),.008);box(176,900,580,944,SV,.02);gr(213,567,911,934,17,2,.12,.034);box(176,980,582,1048,k.mat('#8b8f91',{metalness:.5,roughness:.4}),.02);
  for(const x of [190,208,296,311,326])k.put(b,k.rbox(.09,.42,.012,.04,K,0),...c(x,1008),.032);{const p=c(247,1014);k.put(b,k.ring(.24,.21,.02,MET),p[0],p[1],.03)}scr(c(277,998),.05,.03);
  const SL=k.mat('#c3c6c4',{metalness:.75,roughness:.28});[['n-s8',378,997],['n-s6',432,997],['n-s4',484,997],['n-s2',537,997],['n-s7',350,1024],['n-s5',403,1024],['n-s3',456,1024],['n-s1',510,1024],['n-gl',564,1024]].forEach(([i,x,y])=>pr(i,hd(SL),c(x,y),.03,{zoom:2.8}));
  k.put(b,k.rbox(.28,.13,.012,.05,K,0),...c(662,920),.012);gr(620,668,955,997,3,3);scr(c(626,1034),.09);scr(c(1215,926),.07);scr(c(1215,970),.07);
  box(722,884,1168,990,P('#8d9193'),.01,.04);box(738,908,1126,966,SV,.035);{const q=[];for(let i=0;i<17;i++)for(const y of [927,950])q.push([...c(758+i*21.8,y),.05]);b.add(obMany(k,new T.BoxGeometry(.13,.13,.012),q,BL))}
  gr(800,990,997,997,12,1,.07);gr(666,824,1018,1042,8,2,.11);
  box(840,1011,1032,1063,P('#2a2c2e'),.012);for(const x of [885,957])pr('n-usbc',(()=>{const u=k.usbc();u.scale.set(1.15,1.2,1);return u})(),c(x,1037),.025,{zoom:2.6});
  box(1034,1000,1144,1066,P('#c9cbca'),.012);pr('n-rem',(()=>{const g=G();g.add(k.rbox(.32,.3,.06,.02,P('#1a1c1d'),.01));k.put(g,k.box(.17,.14,.012,K),0,0,.06);return g})(),c(1090,1028),.022,{zoom:2.6});
  box(1146,992,1300,1064,k.mat('#1f9fb0'),.012);pr('n-ser',(()=>{const g=G(),s=[[-.36,.17],[.36,.17],[.29,-.17],[-.29,-.17]].reverse();g.add(k.plate(s,.12,MET,.02));k.put(g,k.plate(s.map(([x,y])=>[x*.85,y*.75]),.012,k.mat('#8a6a45'),0),0,0,.12);for(let i=0;i<9;i++)k.put(g,k.cyl(.02,.05,GOLD),(i<5?(i-2)*.115:(i-6.5)*.115),i<5?.055:-.055,.13);for(const x of [-1,1])k.put(g,k.cyl(.09,.14,MET,{seg:6}),x*.53,0,0);return g})(),c(1237,1027),.022,{zoom:2.8});
  gr(1250,1290,932,976,3,3);gr(1425,1425,932,1046,1,6);box(1322,926,1404,1046,P('#5a5e60'),.01);for(const y of [954,1018])pr('n-eth',rj(),c(1362,y),.02,{zoom:3});
  {const g=G();g.position.z=-.77;for(const [x0,x1,xi,xl] of [[1450,1676,1532,1495],[1688,1946,1786,1746]]){const a=c(x0,0)[0],d=c(x1,0)[0];k.put(g,k.box(d-a-.04,1.6,.05,k.mat('#9a9ea0',{metalness:.4,roughness:.45})),(a+d)/2,0,.0);const e=L.iec();e.rotation.z=-Math.PI/2;k.put(g,e,...c(xi,978),.03);k.put(g,k.rbox(.26,.62,.3,.1,P('#d9610c'),.05),...c(xl,982),.03);
    const y=.5,x=c(xi+112,0)[0];k.put(g,k.cable([[x,-y,.02],[x,-y,.5],[x,-y*.6,.66],[x,y*.6,.66],[x,y,.5],[x,y,.02]],.09,P('#2f3234')),0,0,0);const v=[];for(let i=0;i<2;i++)for(let j=0;j<5;j++)v.push([c(x0+16+i*14,0)[0],.55-j*.27,.03]);g.add(obMany(k,new T.BoxGeometry(.09,.14,.012),v,BL))}b.add(g);k.part('n-ac',g,{at:[...c(1690,972),.4],n:[0,0,1],zoom:5.5})}
 }
 return door}
