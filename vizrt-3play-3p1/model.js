/* 3Play 3P1 models.
   Control panel in millimetres (layout.js, vizrt-shared/replay.js): 12.7 x 11.7 in. The metal sides, their screws and the two bars are measured in the product photos.
   Box in inches: 19 x 3.5 x 19.57 in. It has the case and the right half of the back of the TriCaster TC1; the front and the left part of the back come from the photos of the 3P1. */
function p3Panel(k){
 R3.s=.0225;R3.tilt=4.6;R3.lift=25.5;R3.init={lit:{ch:[1],stop:[0],link:[]},tb:.55,tc:'#12a8e0',tl:1,jog:0};
 R3.shell=({k,T,s,P,O,top,root,F})=>{const {rb,bx,pl,put}=P,MET=k.mat('#83878b',{metalness:.5,roughness:.42}),BK=P.dark('#0c0d0f',.5);
  {const g=new T.Group;put(g,rb(306,268,3,.6,P.dark('#050608',.16),.2),0,134,-3);put(top,g,0,0,0);k.part('plate',g,{...F,at:[-104*s,222*s,0],zoom:12})}
  /* front bar with a rounded top edge, bar at the back, floor */
  {const g=new T.Group,b=rb(306,24,4,1.6,BK,1.2);put(g,b,0,-12.4,-4.2);put(top,g,0,0,0);k.part('front',g,{...F,at:[60*s,-12*s,0],zoom:12})}
  {const b=rb(306,9,3.4,1,BK,.6);put(top,b,0,272.8,-3)}
  /* sides: profile in depth (from the back) and height, standing on the table */
  const Z0=134,prof=[[-Z0-9,0],[-Z0-9,49.6],[-Z0-6.5,50.4],[Z0+17,28.6],[Z0+22,27.4],[Z0+25,23.6],[Z0+25,9.5],[Z0+23.4,7.4],[Z0+16,7.4],[Z0+16,0]];
  for(const x of [-1,1]){const g=new T.Group,sh=new T.Shape;prof.forEach(([z,y],i)=>i?sh.lineTo(-z*s,y*s):sh.moveTo(-z*s,y*s));const m=k.ext(sh,8.2*s,MET,.7*s);m.rotation.y=Math.PI/2;put(g,m,x>0?153.1:-161.3,0,0);
   for(const [z,y] of [[-96,24],[60,16]]){const q=P.cross(2.6);q.rotation.y=x*Math.PI/2;put(g,q,x*161.2,y,z)}
   root.add(g);k.part('sides',g,{at:[x*158*s,38*s,20*s],n:[x*.6,1,.4],zoom:12,az:x*.6,el:.5})}
  const body=pl([[-153,-Z0-8],[153,-Z0-8],[153,Z0+22],[-153,Z0+22]],20,BK,.4);body.rotation.x=Math.PI/2;const w=new T.Group;put(w,body,0,23,0);root.add(w);{const b=bx(306,40,1,BK);put(root,b,0,24,-Z0-7.6)}const fr=bx(306,14,1.2,BK);put(root,fr,0,14,Z0+22)};
 R3.art=(d,x,y,u,font)=>{const g=d.createLinearGradient(x(-153),y(268),x(60),y(60));g.addColorStop(0,'rgba(190,200,205,.13)');g.addColorStop(1,'rgba(190,200,205,.02)');d.fillStyle=g;d.beginPath();d.moveTo(x(-153),y(268));d.lineTo(x(-20),y(268));d.lineTo(x(-153),y(118));d.fill();
  d.fillStyle='rgba(40,72,92,.34)';for(const [a,b,w,h] of R3.zones)d.fillRect(x(a),y(b+h),w*u,h*u);d.fillStyle='#1c6f8f';d.fillRect(x(R3.line[0]),y(R3.line[1])-.25*u,R3.line[2]*u,.5*u);
  for(const [t,a,b,h,c] of R3.txt){font(d,h*u,500);d.fillStyle=c;d.textAlign='left';d.fillText(t,x(a),y(b))}
  d.fillStyle='#f1f4f5';d.textAlign='left';d.font=`500 ${19*u}px Barlow,Arial,sans-serif`;d.fillText('3Play',x(-129),y(224));
  d.fillStyle='#1d9ad6';d.beginPath();d.ellipse(x(92),y(8.6),3.4*u,4.6*u,.2,0,7);d.fill();d.fillStyle='#fff';d.textAlign='center';d.font=`700 ${6*u}px Barlow,Arial`;d.fillText('N',x(92),y(8.2));d.fillRect(x(97),y(12.6),.4*u,8*u);d.textAlign='left';d.font=`600 ${8.2*u}px Barlow,Arial`;d.fillText('NewTek',x(98.6),y(8.2))};
 R3.rear=o=>VZRear3(k,o,-143.4);
 VZReplay(k,R3)}
const tcM=k=>{const m={},T=k.T;return (c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:'#111111',shininess:30,...o});q.color.convertSRGBToLinear();return q})()};
const tcMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));return q};
const tcHex=(k,r,n=6)=>{const g=new k.T.CylinderGeometry(r,r,.012,n);g.rotateX(Math.PI/2);return g};

function p3Unit(k){
 const T=k.T,P=tcM(k),R=new T.Group;R.scale.setScalar(.25);k.scene.add(R);const W=16.82,H=3.5,L=18.6,K='#050606',MET=k.mat('#7e8284',{metalness:.7,roughness:.32}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),SH=P('#26282b'),DK=P('#131416'),Wt='#e8eaea';
 const zf=L/2-.35,zb=-L/2;
 {const g=new T.Group;R.add(g);k.put(g,k.box(W,H,L-.35,SH),0,0,-.175);k.part('u-case',g,{at:[3,H/2,-1],n:[0,1,.2],zoom:18,el:.8})}
 /* thin air holes along the back edge of the top */
 {const pp=[];for(let r=0;r<4;r++)for(let i=0;i<100;i++)pp.push([-W/2+.45+i*.16+(r%2?.08:0),r*.15,0]);const t=k.put(R,new T.Group,0,H/2+.004,zb+.75);t.rotation.x=-Math.PI/2;t.add(tcMany(k,tcHex(k,.05,8),pp,P('#010101')));k.part('u-topvent',t,{at:[0,.2,0],n:[0,0,1],zoom:8})}
 /* right side: two columns of slots near the back, and small screws */
 {const s=k.put(R,new T.Group,W/2,0,0);s.rotation.y=Math.PI/2;const g=new T.Group;for(let r=0;r<13;r++)for(const x of [L/2-1.55,L/2-.75])k.put(g,k.box(.68,.09,.012,P('#010101',{specular:'#000000'})),x,.98-r*.17,.004);s.add(g);k.part('u-sidevent',g,{at:[L/2-1.1,0,.02],n:[0,0,1],zoom:6,az:.5});for(const x of [.6,3.6])k.put(s,k.cyl(.07,.02,'#0a0b0c'),x,.05,0)}
 /* front */
 const f=k.put(R,new T.Group,0,0,zf),e=.010133,fx=x=>(x-953)*e,fy=y=>(243.5-y)*e;
 {const g=new T.Group;g.add(k.put(new T.Group,k.rbox(16.9,3.2,.3,.05,DK,.04),0,-.1,0));const bar=k.cyl(.17,16.9,P('#2c2f32'));bar.rotation.y=Math.PI/2;k.put(g,bar,-8.45,fy(90),.14);
  k.put(g,k.rbox(17.0,1.92,.08,.08,P('#0b0c0d'),.02),0,fy(202),.29);
  const sc=k.screen(16.7,1.72,2000,(c,a,b)=>{c.fillStyle='#050607';c.fillRect(0,0,a,b);const x=v=>(v-128)/1650*a,q=c.createLinearGradient(x(600),0,x(1330),0);q.addColorStop(0,'#050607');q.addColorStop(1,'#55626a');c.fillStyle=q;c.beginPath();c.moveTo(x(560),0);c.lineTo(x(1355),0);c.lineTo(x(1238),b);c.lineTo(x(560),b);c.fill();c.fillStyle='#1d86c4';c.fillRect(0,b*.8,a,b*.018);c.textBaseline='middle';c.textAlign='left';c.fillStyle='#1d86c4';c.beginPath();c.ellipse(x(178),b*.39,11,27,.25,0,7);c.fill();c.fillStyle='#fff';c.font='700 30px Barlow,Arial';c.textAlign='center';c.fillText('N',x(178),b*.41);c.fillStyle='#f2f4f4';c.fillRect(x(196),b*.22,2,b*.34);c.textAlign='left';c.font='600 42px Barlow,Arial';c.fillText('NewTek',x(200),b*.4);c.textAlign='right';c.font='500 48px Barlow,Arial';c.fillText('3Play',x(1740),b*.4);c.font='500 19px Barlow,Arial';c.fillText('3P1 | Video Replay System',x(1740),b*.915)});k.put(g,sc,0,fy(202),.375);
  f.add(g);k.part('u-door',g,{at:[-2,fy(202),.4],n:[0,0,1],zoom:12})}
 for(const s of [-1,1]){const g=new T.Group;{const v=new T.Shape,h=new T.Path;v.moveTo(-.47,-1.75);v.lineTo(.47,-1.75);v.lineTo(.47,1.75);v.lineTo(-.47,1.75);h.moveTo(-.3,-1.2);h.lineTo(-.3,1.2);h.lineTo(-.02,1.2);h.lineTo(-.02,-1.2);v.holes.push(h);const m=k.ext(v,.14,P('#1b1d1f'),.015);m.rotation.y=-Math.PI/2;k.put(g,m,s*8.7+.07,-.02,.42)}const x=new T.Shape,o=(a,b,c,d,r)=>{x.moveTo(a+r,b);x.lineTo(c-r,b);x.quadraticCurveTo(c,b,c,b+r);x.lineTo(c,d-r);x.quadraticCurveTo(c,d,c-r,d);x.lineTo(a+r,d);x.quadraticCurveTo(a,d,a,d-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b)};o(-.37,-1.13,.37,1.13,.1);for(const y of [-.86,.86]){const h=new T.Path;h.absarc(.08,y,.125,-Math.PI/2,Math.PI/2,false);h.absarc(-.08,y,.125,Math.PI/2,Math.PI*1.5,false);x.holes.push(h)}
  k.put(g,k.ext(x,.1,P('#1b1d1f'),.01),s*9.13,0,-.1);f.add(g);k.part('u-ears',g,{at:[s*9.1,.3,.1],n:[0,0,1],zoom:7})}
 /* back: c(crop, x, y) are dots of the photo, cut in three pieces and enlarged 5 times */
 const b=k.put(R,new T.Group,0,0,zb);b.rotation.y=Math.PI;const q=.014706,c=(i,x,y)=>[(50+387*i+x/5-638)*q,(640-510-y/5)*q],sz=v=>v/5*q,
  pr=(id,o,p,z=.01,x={})=>k.part(id,k.put(b,o,p[0],p[1],z),{zoom:3.4,az:-.12,el:.1,...x}),tx=(s,p,h,o={})=>k.put(b,k.text(s,{h,color:o.c||Wt}),p[0],p[1],o.z||.02),
  scr=(p,z=.01)=>k.put(b,k.screw(.1),p[0],p[1],z),rec=(i,x0,y0,j,x1,y1,m,z=.004,t=.012)=>{const a=c(i,x0,y0),d=c(j,x1,y1);k.put(b,k.box(d[0]-a[0],a[1]-d[1],t,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z);return [a,d]},
  edge=(i,x0,y0,j,x1,y1,m,t=.05,z=.004)=>{const a=c(i,x0,y0),d=c(j,x1,y1);k.put(b,k.frame(d[0]-a[0]+.06,a[1]-d[1]+.06,t,.03,.03,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  hexes=(id,rows,r,m,z,at)=>{const pp=[];for(const [i,y,x0,n,s] of rows)for(let j=0;j<n;j++)pp.push([...c(i,x0+j*s,y),0]);const g=new T.Group;g.add(tcMany(k,tcHex(k,r),pp,P(m||'#010101')));k.put(b,g,0,0,z);k.part(id,g,{at:[...at,.02],n:[0,0,1],zoom:7})};
 const m=(x,y)=>[(x/8-304)*.02739,(69-y/8)*.02778]; /* dots of the enlarged photo of the left part */
 {const pp=[];for(const [y,x0,n,g0,g1] of [[142,105,19,1,0],[207,140,18,1117,1265],[270,105,19,1085,1300],[330,140,18,1117,1265],[395,105,19,1,0]])for(let j=0;j<n;j++){const x=x0+j*72.5;if(x>g0&&x<g1)continue;pp.push([...m(x,y),0])}const g=new T.Group;g.add(tcMany(k,tcHex(k,.115),pp,P('#010101')));k.put(g,k.text('N',{h:.3,color:'#050505'}),...m(1192,268),.004);k.put(b,g,0,0,.008);k.part('u-vents',g,{at:[...m(760,270),.02],n:[0,0,1],zoom:7});scr(m(1530,278))}
 /* narrow empty card slot */
 rec(1,20,130,1,415,520,DK);hexes('u-vents',[[1,190,105,2,85],[1,260,145,2,85],[1,335,105,2,85],[1,405,145,2,85],[1,480,105,2,85]],.1,0,.02,c(1,150,330));scr(c(1,355,440),.02);
 /* panel of the computer inside */
 {const [x0,y1]=m(30,470),[x1,y0]=m(1950,1035);k.put(b,k.box(x1-x0,y1-y0,.012,P('#0d0e0f')),(x0+x1)/2,(y0+y1)/2,.004)}
 const usb=t=>{const g=new T.Group;g.add(k.frame(.53,.24,.05,.025,.02,MET));g.add(k.box(.48,.19,.02,K));k.put(g,k.box(.42,.08,.035,t),0,.035,.01);return g},BLUE=k.mat('#0f4f8c'),
  box=(x0,y0,x1,y1,c,mid)=>{const a=m(x0,y0),d=m(x1,y1),w=d[0]-a[0],h=a[1]-d[1],M=P(c);k.put(b,k.frame(w,h,.02,.04,.04,M),(a[0]+d[0])/2,(a[1]+d[1])/2,.014);if(mid)k.put(b,k.box(w-.06,.075,.012,M),(a[0]+d[0])/2,(a[1]+d[1])/2,.014)};
 /* two older USB ports in a white frame, with the socket for a keyboard or mouse below */
 {const a=m(122,610),d=m(305,965);k.put(b,k.box(d[0]-a[0],a[1]-d[1],.012,P('#3d4042')),(a[0]+d[0])/2,(a[1]+d[1])/2,.01)}box(112,608,320,800,'#c9cdcf');for(const y of [655,742])pr('u-usb2',usb('#191b1d'),m(215,y),.024);
 {const g=new T.Group;g.add(k.ring(.235,.185,.07,MET));for(const [c,x] of [['#4d8a52',-1],['#6d4796',1]]){const s=new T.Shape;s.absarc(0,0,.185,x*-Math.PI/2,x*Math.PI/2,false);k.put(g,k.ext(s,.03,P(c),0),0,0,0)}k.put(g,k.box(.07,.12,.01,K),0,0,.032);for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.022,.01,K),Math.cos(a)*.12,Math.sin(a)*.12,.032)}pr('u-ps2',g,m(215,880),.024)}
 tx('USB 2.0',m(217,588),.09);tx('PS/2',m(84,880),.09).rotation.z=Math.PI/2;
 {const g=new T.Group;g.add(k.ring(.12,.085,.04,'#1f2224'));g.add(k.cyl(.08,.05,'#0a0b0c'));pr('u-cmos',g,m(460,938),.014);tx('CLR\nCMOS',m(462,872),.085)}
 box(598,785,805,975,'#c9cdcf',1);for(const y of [830,926])pr('u-usb2b',usb(BLUE),m(702,y),.024);tx('USB 2.0',m(702,764),.085);
 {const g=new T.Group;g.add(k.box(.6,.2,.02,K));k.put(g,k.box(.4,.04,.03,'#1d2022'),0,.02,.01);box(815,900,1035,985,'#b3261a');pr('u-esata',g,m(925,943),.02);tx('eSATA',m(925,885),.075)}
 for(const x of [1150,1412]){box(x-103,785,x+103,975,'#2f8fb8',1);for(const y of [830,926])pr('u-usb3',usb(BLUE),m(x,y),.024);const u=k.rj45();u.scale.set(.98,.86,1);pr('u-net',u,m(x,700),.016);const q=m(x,575);for(const [a,c] of [[0,.075],[-.12,-.07],[0,-.07],[.12,-.07]])k.put(b,k.frame(.085,.06,.006,.012,.005,P(Wt)),q[0]+a,q[1]+c,.018);k.put(b,k.box(.25,.012,.006,Wt),q[0],q[1],.018);k.put(b,k.box(.012,.07,.006,Wt),q[0],q[1]+.01,.018)}
 tx('USB 3.0',m(1282,880),.085).rotation.z=Math.PI/2;
 {const plate=(x0,y0,x1,y1,c)=>{const a=m(x0,y0),d=m(x1,y1);k.put(b,k.box(d[0]-a[0],a[1]-d[1],.014,P(c)),(a[0]+d[0])/2,(a[1]+d[1])/2,.012)};plate(1527,562,1698,708,'#a8701c');plate(1700,562,1856,708,'#0f7288');plate(1700,712,1856,840,'#4f7a3c');plate(1700,844,1856,978,'#983a50');plate(1560,712,1698,838,'#17191b');plate(1560,842,1698,972,'#1b1d1f');
  const mj=c=>{const g=new T.Group;g.add(k.ring(.155,.07,.05,K));g.add(k.ring(.125,.065,.08,P(c)));g.add(k.cyl(.065,.012,'#000000'));return g};for(const [x,y,c] of [[1628,640,'#c08a5a'],[1770,640,'#8fc3cf'],[1770,772,'#c9c47c'],[1770,902,'#c08a80'],[1628,772,'#1d1f21']])pr('u-mbaudio',mj(c),m(x,y),.022)}
 {const g=new T.Group;g.add(k.rbox(.32,.33,.05,.02,'#1b1d1f'));k.put(g,k.box(.2,.2,.02,P('#8b9094')),0,0,.045);pr('u-spdif',g,m(1628,902),.022);tx('S/PDIF',m(1628,990),.075);tx('REAR',m(1545,745),.07).rotation.z=Math.PI/2}
 /* graphics card */
 rec(1,440,130,1,1850,640,P('#0c0d0e'));edge(1,440,130,1,1850,640,P('#34383b'));hexes('u-vents',[[1,392,550,15,82.5],[1,460,590,15,82.5],[1,540,550,15,82.5]],.105,0,.02,c(1,1125,465));
 {const g=new T.Group;g.add(k.rbox(.96,.34,.09,.05,MET,.02));k.put(g,k.rbox(.86,.25,.012,.04,K,0),0,0,.09);for(let r=0;r<3;r++)for(let i=0;i<8;i++)k.put(g,k.box(.035,.04,.01,'#3a3e41'),-.14+i*.073,.07-r*.07,.1);k.put(g,k.box(.14,.02,.01,'#3a3e41'),-.31,0,.1);for(const s of [-1,1]){k.put(g,k.cyl(.09,.12,MET,{seg:6}),s*.615,0,0);k.put(g,k.cyl(.045,.01,K),s*.615,0,.12)}pr('u-dvi',g,c(1,858,238),.012)}
 {const o=(p,s)=>p.map(([x,y])=>[x*s,y*s]),h=[[-.29,.12],[.29,.12],[.29,-.02],[.2,-.12],[-.2,-.12],[-.29,-.02]].map(([x,y])=>[x,-y]),d=[[-.32,-.115],[.32,-.115],[.32,.03],[.24,.115],[-.32,.115]];
  for(const [id,s,x,w] of [['u-hdmi',h,1305,.34],['u-dp',d,1600,.4]]){const g=new T.Group;g.add(k.plate(s,.06,MET,.01));k.put(g,k.plate(o(s,.84),.012,K,0),0,0,.06);k.put(g,k.box(w,.03,.012,'#6a6f72'),0,0,.07);pr(id,g,c(1,x,216),.012)}}
 /* TriCaster connectors */
 rec(1,440,690,1,2000,1225,P('#1b1c1e'),.002,.008);for(const p of [[1,520,765],[1,525,1135],[1,1935,205],[1,1935,605]])scr(c(...p),.012);
 const WM=k.mat('#e4e4e0'),bnc=()=>{const g=new T.Group;g.add(k.ring(.215,.15,.06,MET));g.add(k.ring(.19,.15,.36,MET));g.add(k.ring(.15,.05,.3,WM));g.add(k.cyl(.03,.31,GOLD));for(const x of [-1,1]){const p=k.cyl(.035,.09,MET);p.rotation.x=x*Math.PI/2;k.put(g,p,0,-x*.17,.27)}return g},V=[705,950,1198,1440];V.forEach((x,i)=>{pr('u-sdiin',bnc(),c(1,x,815));pr('u-sdiout',bnc(),c(1,x,1095));tx(i+1+'',c(1,x,950),.14)});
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
 tx('CE',c(2,362,1085),.2);{const p=c(2,212,1085),q=(w,h,x,y,r=0)=>{const o=k.box(w,h,.004,Wt);o.rotation.z=r;k.put(b,o,p[0]+x,p[1]+y,.018)};q(.16,.02,0,.13);q(.02,.2,-.06,.03,.15);q(.02,.2,.06,.03,-.15);q(.09,.02,0,-.07);q(.015,.3,0,.03,.75);q(.015,.3,0,.03,-.75);q(.2,.05,0,-.16)}
 /* power supply */
 {const g=new T.Group,pt=[[1330,245],[1680,245],[1755,320],[1755,870],[1325,870],[1325,785],[1250,690],[1250,325]].map(([x,y])=>c(2,x,y));g.add(k.plate(pt.reverse(),.02,k.mat('#b4b6b4',{metalness:.3,roughness:.5}),.004));const pp=[];for(let r=0;r<14;r++){const y=262+r*42;for(let i=0;i<11;i++){const x=1283+i*48.5+(r%2?24:0);if(x>1740||(r==0&&(x<1335||x>1690))||(r==1&&(x<1300||x>1720))||(r>10&&x<1335))continue;pp.push([...c(2,x,y),.022])}}g.add(tcMany(k,tcHex(k,.052,14),pp,P('#010101')));b.add(g);k.part('u-psu',k.put(b,g,0,0,.006),{at:[...c(2,1500,550),.03],n:[0,0,1],zoom:5});for(const p of [[1300,195],[1745,190],[1283,1020]])k.put(b,k.screw(.13),...c(2,...p),.01)}
 {const g=new T.Group;g.add(k.rbox(1.24,.96,.05,.04,'#1b1d1f',.01));const o=[[-.5,-.35],[.5,-.35],[.5,.15],[.32,.35],[-.32,.35],[-.5,.15]];k.put(g,k.plate(o,.03,K,0),0,0,.03);for(const [x,y] of [[-.28,-.06],[.28,-.06],[0,.1]])k.put(g,k.box(.06,.17,.08,MET),x,y,.05);pr('u-ac',g,c(2,1555,1035),.006)}
}
