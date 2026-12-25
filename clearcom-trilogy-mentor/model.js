/* Trilogy Mentor RG and Mentor CX, 3D models. 1 unit = 25 mm. 483 x 44 x 433 mm (RG manual page 120, CX manual page 36).
   Fronts measured on the drawings on page 16 (RG) and 15 (CX), rears on page 11 (RG) and 9 (CX). Colours from Clear-Com's product photos. */
function buildMEN(k,model){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,txt,shp,rr,circ,ink,line,cs,glow}=L,A=k.scene,cx=model=='cx';
 const W=483,H=44,D=433,BW=440,F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;
 const P=(i,o,z=4,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),face=(o={})=>mat('#1d2a3d',{roughness:.5,envMapIntensity:.12,...o}),WH='#eef2f6';
 const u=cx?.2573:.4211,f=cx?(x,y)=>[(x-948.5)*u,(94.5-y)*u]:(x,y)=>[(x-732.5)*u,(556.5-y)*u],Z=4.05;
 /* a text made as wide as in the picture, in mm */
 const fit=(t,w,wt)=>{const o=k.text(t,{h:1,color:WH,w:wt});return k.text(t,{h:m(w)/o.geometry.parameters.width,color:WH,w:wt})};
 /* ---- front ---- */
 {const sl=[],Y=[1,-1].map(s=>s*(cx?16:15.5)),X=cx?232.7:233;for(const s of [-1,1])for(const y of Y)sl.push(rr(s*X,y,10.6,7.4,3.6));const p=k.ext(shp(rr(0,0,W,H-.4,.6),sl),m(3),face(),m(.3));p.position.z=-m(3);F.add(p);
  for(const s of [1,-1]){const g=new T.Group;at(F,g,s*X,0);for(const y of Y)at(g,k.frame(m(10.6),m(7.4),m(.05),m(.5),m(3.4),mat('#2b3648')),0,y,.02);if(s>0)P('ear',g,8)}
  const x0=cx?f(68,0)[0]:f(207,0)[0],x1=cx?f(1829,0)[0]:f(1257,0)[0],plate=(a,b,hs=[],mt)=>k.ext(shp(rr((a+b)/2,0,b-a,H-.6,.5),hs),m(3.7),mt||face(),m(.35));
  const na=cx?f(1678.5,0)[0]:f(1170,0)[0],nb=cx?f(1803.5,0)[0]:f(1245,0)[0];
  if(cx){const xs=f(753,0)[0],hs=[];for(let r=0;r<2;r++)for(let i=0;i<20;i++){const [a,b]=f(276+i*19.55,r?139:51.5),dx=3.75,h=2.35*1;/* slanted slot, 10 x 52 px */const c=Math.cos(1.293),s=Math.sin(1.293),pt=[];for(const e of [1,-1])for(let j=0;j<=8;j++){const t=1.293-Math.PI/2+(e>0?0:Math.PI)+j/8*Math.PI;pt.push([a-e*c*5.4+1.25*Math.cos(Math.PI-t),b+e*s*5.4+1.25*Math.sin(Math.PI-t)])}hs.push(pt)}
   const cov=k.group(F,0,0,0),q=plate(x0,xs-.15,hs);cov.add(q);at(F,k.box(m(xs-x0-6),m(H-5),m(.4),flat('#05070a')),(x0+xs)/2,0,.25);P('cover',cov,11);
   const [a,b]=f(753,95.5);const pts=[];for(let i=0;i<=16;i++){const t=-Math.PI/2+i/16*Math.PI;pts.push([a+1.9*Math.cos(t),b+8.4*Math.sin(t)])}F.add(plate(xs+.15,x1));ink(F,pts,'#101823',Z);
   at(F,fit('Mentor',26.9,700),...f(315,96),Z+.06);at(F,fit('Automatic Changeover',56.6,600),...f(490,98),Z+.06)}
  else F.add(plate(x0,x1));
  for(const x of [na,nb])line(F,x,-21,x,21,.35,'#0e1622',Z);at(F,k.text('trilogy',{h:m(cx?8.6:8),color:WH,w:700}),(na+nb)/2,0,Z+.06);}
 const lbl=(t,x,y,h=1.85,o={})=>txt(F,t,...f(x,y),h,{color:WH,z:Z+.05,...o});
 /* light bar */
 {const g=new T.Group,[x,y]=cx?f(224.5,95):f(301,557);at(F,g,x,y,Z-.1);const o=k.ext(shp(rr(0,0,3.3,35,.6)),m(.5),mat('#30ff7c',{roughness:.35}),m(.15));g.add(o);const q=s=>glow(o.material,s.pwr===0?null:s.bar=='r'?'#f0263c':'#2fe070','#6d7a78',.45);q({});k.screens.push(q);P('bar',g,6)}
 /* push button with a light in the middle, as in the photos */
 const btn=(i,x,y,act,lit,o={})=>{const g=new T.Group;at(F,g,...f(x,y),Z);g.add(turn([[4.1,0],[4.1,.18],[3.75,.2]],blk({roughness:.4}),40));const b=new T.Group;g.add(b);const c=turn([[3.6,0],[3.6,1.7],[3.3,2.1],[1.75,1.9],[0,1.9]],mat('#15181c',{roughness:.45}),40);b.add(c);const l=turn([[1.7,1.92],[1.5,2.05],[0,2.1]],mat('#23272d',{roughness:.3}),28);b.add(l);if(lit){const q=s=>glow(l.material,s.pwr!==0&&lit(s)?'#3f6bff':null,'#23272d',1);q({});k.screens.push(q)}k.part(i,g,{n:[0,0,1],zoom:3.4,press:act?.6*S:0});return g};
 const led=(i,x,y,col,g0)=>{const g=g0||new T.Group,h=new T.Group;at(F,h,...f(x,y),Z);h.add(turn([[1.95,0],[1.95,.2],[1.5,.25]],blk(),26));const o=turn([[1.5,.1],[1.35,.6],[.7,.95],[0,1.05]],mat('#7fd63a',{roughness:.3}),24);h.add(o);const q=s=>{const c=s.pwr===0?null:col(s);glow(o.material,c?{g:'#6fe02c',r:'#f02233',y:'#f5c518'}[c]:null,'#59605f',.5)};q({});k.screens.push(q);if(i)k.part(i,h,{n:[0,0,1],zoom:3});return h};
 if(!cx){
  /* oval window with the display */
  const g=new T.Group;at(F,g,...f(532.5,557),Z);const ov=(a,b,n=72)=>Array.from({length:n},(_,i)=>{const t=i/n*6.28318,c=Math.cos(t),s=Math.sin(t);return[a*Math.sign(c)*Math.pow(Math.abs(c),.86),b*Math.sign(s)*Math.pow(Math.abs(s),1.12)]});
  g.add(k.ext(shp(ov(90,14.6)),m(1.2),mat('#06070a',{roughness:.18,envMapIntensity:.4}),m(.6)));at(g,fit('Mentor',25.4,700),0,11.3,1.9);at(g,fit('Reference Generator',48,400),0,-10.3,1.9);
  const sc=k.screen(m(147.5),m(14.4),1440,(c,w,h,s)=>RG.draw(c,w,h,s));at(g,sc,0,.4,1.9);P('lcd',g,8);
  const on=n=>s=>s.act==n;btn('left',768,557,1);btn('right',826,557,1);btn('ok',797,540,1);btn('cancel',797,574,1);lbl('OK',797,523);lbl('Cancel',797,591);lbl('<',755.5,557,3);lbl('>',838.5,557,3);
  {const g=new T.Group;at(F,g,...f(873,557),Z);g.add(turn([[7.6,0],[7.6,.3],[7,.4]],blk({roughness:.35}),60));const b=turn([[6.9,.3],[6.9,10.5],[6.2,11.6],[4.6,11.6],[3.8,10.8],[0,10.5]],mat('#0b0c0e',{roughness:.35}),64);g.add(b);P('knob',g,4,{turn:1});lbl('Adjust',873,585)}
  btn('sdi',920,540,1,on('sdi'));btn('av',920,574,1,on('av'));lbl('SDI',920,523);lbl('Video',920,557);lbl('Analogue',920,591);line(F,...f(920,550),...f(920,552.5),.25,WH,Z+.05);line(F,...f(920,561.5),...f(920,564),.25,WH,Z+.05);
  for(const [i,x,t] of [['aud',955,'Audio'],['opt',990,'Options'],['lk',1025.5,''],['set',1060.5,'Setup'],['stat',1096,'Status']]){btn(i,x,557,1,on(i));if(t)lbl(t,x,541)}lbl('Lock',1025.5,534);lbl('Mode',1025.5,541);
  for(const [i,y,t] of [['lgen',531,'Genlock'],['lgps',548,'GPS'],['lp1',565.5,'PSU1'],['lp2',583,'PSU2']]){led(i,1131,y,s=>s[i]??'g');const o=k.text(t,{h:m(1.95*1.27),color:WH,w:600});at(F,o,f(1137,0)[0]+({Genlock:4.1,GPS:2.4,PSU1:2.9,PSU2:2.9})[t],f(0,y)[1],Z+.05)}
 }else{
  const lit=(q)=>s=>q(s);btn('lock',782,52,1,s=>s.lock??1);btn('reset',782,138.5,1);btn('auto',860.5,52,1,s=>s.mode=='auto');btn('man',860.5,95,1,s=>(s.mode??'man')=='man');btn('gpi',860.5,138.5,1,s=>s.mode=='gpi');btn('sA',938.5,73.5,1,s=>(s.out??'A')=='A');btn('sB',938.5,116.5,1,s=>s.out=='B');
  lbl('Panel',782,29);lbl('Lock',813,52);lbl('Fault',782,115);lbl('Reset',816,138.5);lbl('Mode',860.5,29);lbl('Auto',890,54);lbl('Man.',891,95);lbl('GPI',889,138.5);lbl('Select',938.5,52.5);
  const X=[1017,1056,1076,1115,1134.5,1173.5,1193,1212.5,1232,1251.5,1271,1310.5,1330,1359.5,1379,1408,1427.5,1457,1476.5,1506,1525.5,1555,1574.5],N=['','1','2','1','2',...Array.from({length:18},(_,i)=>String(i+1))];
  for(const [r,y,t,y0] of [[0,80.5,'A',73.5],[1,110,'B',116.5]]){line(F,...f(959,y0+(r?-1:1)*0),...f(966,y),.45,WH,Z+.04);line(F,...f(966,y),...f(974,y),.45,WH,Z+.04);lbl(t,981,y,2.2);line(F,...f(988,y),...f(1008,y),.45,WH,Z+.04);for(let j=1;j<X.length;j++)if(X[j]-X[j-1]>21)line(F,...f(X[j-1]+9,y),...f(X[j]-9,y),.45,WH,Z+.04)}
  const G={cfault:[0],caes:[1,2],cltc:[3,4],cmain:[5,6,7,8,9,10],copt:[11,12,13,14,15,16,17,18,19,20,21,22]};for(const i in G){const g=k.group(F,0,0,0);for(const j of G[i])for(const r of [0,1])g.add(led(0,X[j],r?110:80.5,s=>s.ch?s.ch[r][j]:'g'));k.part(i,g,{n:[0,0,1],zoom:i=='copt'?8:5})}
  N.forEach((t,j)=>t&&lbl(t,X[j],130.5));for(const [t,x] of [['Fault',1017],['AES',1066],['LTC',1124],['Main',1222],['Options',1442]])lbl(t,x,60);
  for(const [i,y,t] of [['las',51,'A-SYNC'],['lbs',80.5,'B-SYNC'],['lp1',110,'PSU1'],['lp2',139.5,'PSU2']]){led(i,1613.5,y,s=>s[i]??'g');at(F,k.text(t,{h:m(1.95*1.27),color:WH,w:600}),f(1624,0)[0]+(t.length>4?4.3:2.9),f(0,y)[1],Z+.05)}
 }
 /* ---- case ---- */
 const shell=()=>mat('#8d9193',{metalness:.35,roughness:.5,envMapIntensity:.4}),sb=(w,h,d,x,y,z)=>at(A,k.box(m(w),m(h),m(d),shell()),x,y,z);sb(BW,1,D-3,0,H/2-1,-1.5);sb(BW,1,D-3,0,-H/2+1,-1.5);for(const s of [-1,1])sb(1,H-1.6,D-3,s*(BW/2-.5),0,-1.5);
 /* ---- rear ---- */
 const q=cx?.2635:.376,r=cx?(x,y)=>[(x-920.5)*q,(86.5-y)*q]:(x,y)=>[(x-755)*q,(561.5-y)*q],DK='#1a1d1f',R=(t,x,y,h=1.75,o={})=>txt(B,t,...r(x,y),h,{color:DK,z:.32,...o}),rl=(x0,y0,x1,y1,w=.3)=>line(B,...r(x0,y0),...r(x1,y1),w,DK,.3),add=(i,o,x,y,z=4)=>{const g=k.group(B,0,0,0);for(const [a,b,c] of Array.isArray(o)?o:[[o,x,y]])at(g,a,...r(b,c),.3);k.part(i,g,{n:[0,0,1],zoom:z});return g};
 at(B,k.ext(shp(rr(0,0,BW-1,H-2.6,.6)),m(1.4),mat('#c3c6c6',{metalness:.3,roughness:.5,envMapIntensity:.4}),m(.1)),0,0,-1.3);
 const stud=(x,y)=>{const g=new T.Group;g.add(L.hex(3.4,2.4));g.add(turn([[1.9,2.4],[1.9,8],[1.5,8.6],[0,8.7]],nk(),24));for(let i=0;i<7;i++)at(g,turn([[2.02,0],[2.02,.25]],nk(),20),0,0,3+i*.72);add('earth',g,x,y,3);const [a,b]=r(x,y);line(B,a,b-3.4,a,b-5.2,.35,DK,.3);line(B,a-2.2,b-5.2,a+2.2,b-5.2,.35,DK,.3);for(const s of [-1.8,0,1.8])line(B,a+s,b-5.2,a+s-.8,b-6.6,.3,DK,.3)};
 if(!cx){
  const top=527.5,bot=580,bn=(i,x,y)=>add(i,L.bnc(),x,y,4.2),br=(xs,y,t)=>{const a=xs[0],b=xs[xs.length-1],w=(b-a)*q,tw=t.length*1.75*.43;/* bracket under a group */const c=(a+b)/2;rl(a,y-5,a,y);rl(b,y-5,b,y);rl(a,y,c-tw/q,y);rl(c+tw/q,y,b,y);R(t,c,y+.4)};
  stud(215,526);{const [a,b]=r(184,562);ink(B,rr(a,b,17*q,90*q,.2),DK,.29);ink(B,rr(a,b,17*q-.6,90*q-.6,.2),'#eceded',.31)}
  add('ctl',L.rj(1,{w:15.4,h:12.6,d:.5,y:.4}),217,581,3.4);add('ptp',L.rj(1,{w:15.4,h:12.6,d:.5,y:.4}),261,581,3.4);R('CONTROL',217,558,1.7);R('PTP',261,558,1.7);R('ETHERNET',240,608,1.8);
  const T3=[286,336,386,436],SD=[307,357,406],TS=[561,610,660,710];T3.forEach((x,j)=>{bn('tls'+(4-j),x,top);R(String(4-j),x+18,546,1.7)});br(T3,552,'TRI-LEVEL SYNCS');SD.forEach((x,j)=>{bn('sdi'+(3-j),x,bot);R(String(3-j),x+18,599,1.7)});br(SD,607.5,'SD/HD SDI');
  add('rem',L.dsub(38.9,25,0),506,581,5);R('ANALOGUE AUDIO/REMOTES',507,608,1.75);
  TS.forEach((x,j)=>{bn('ts'+(4-j),x,top);R(String(4-j),x+18,546,1.7)});br(TS,552,'TEST SIGNALS');
  [606,656].forEach((x,j)=>{bn('out'+(5-j),x,bot);R(String(5-j),x+18,599,1.7)});br([606,656],607.5,'TLS/BB');[706,756,806].forEach((x,j)=>{bn('out'+(3-j),x,bot);R(String(3-j),x+18,599,1.7)});br([706,756,806],607.5,'BB/ANALOGUE TEST');
  ['TRILOGY','COMMUNICATIONS LTD','MADE IN THE UK','SPG/TSG TYPE 360'].forEach((t,j)=>R(t,772,514+j*11.2,1.75));
  bn('au1',834,top);bn('au2',885,top);R('AES 1',836,554);R('AES 2',885,554);
  {const g=new T.Group;g.add(turn([[7,0],[7,1],[5.9,1.4],[5.9,6.4],[5.5,6.9],[4.9,6.9],[4.8,2.6]],nk(),52));g.add(turn([[4.8,2.6],[0,2.6]],mat('#17191b'),36));for(let i=0;i<8;i++){const a=(i+.5)/8*6.283,rd=i<8?3:0;at(g,k.cyl(m(.5),m(.1),steel('#d9c48e'),{seg:10}),rd*Math.cos(a),rd*Math.sin(a),2.68)}for(const x of [-1,1])at(g,k.cyl(m(.5),m(.1),steel('#d9c48e'),{seg:10}),x,0,2.68);add('gpss',g,935,top,3.6)}
  bn('gpsa',985,top);br([935,985],553,'GPS');
  bn('clk',856,bot);R('10/27/WC OUT',856,608);add('gen',[[L.bnc(),906,bot],[L.bnc(),956,bot]],0,0,5);R('LOOP',931,601,1.75);rl(906,600,906,607);rl(956,600,956,607);R('GENLOCK',931,608);bn('ref',1006,bot);R('5/10 REF IN',1006,608);
  add('daes',L.dsub(16.9,9,0),1081,541,3.8);R('AES',1081,514);add('dltc',L.dsub(16.9,9,0),1081,582,3.8);R('LTC',1081,607.5);
  for(const [i,x] of [['ac1',1174],['ac2',1273]]){const g=L.iec(1,Math.PI);g.rotation.z=Math.PI/4;const h=new T.Group;h.add(g);h.scale.set(.98,.98,1);add(i,h,x,561,5);R('100-240V',x-23,513.5,1.5);R('2A-1A',x-26,522,1.5);R('50-60Hz',x+31,601,1.5);R('AC ONLY',x+28,609,1.5)}
 }else{
  /* rear flanges with the rack slots, seen behind the front ears */
  stud(109,113);R('GPIO',165,28,2.4);add('gpio',L.dsub(16.9,9,0),165,56,3.6);add('lan',L.rj(1,{w:17.1,h:15,d:.5,y:.5}),165,115,3.4);
  for(const [x,y] of [[221,106],[211,125],[231,125]]){const [a,b]=r(x,y);ink(B,rr(a,b,3.2,2.4,.2),DK,.3,[rr(a,b,2.3,1.5,.1)])}rl(221,111,221,115,.4);rl(205,115,237,115,.4);rl(211,115,211,120,.4);rl(231,115,231,120,.4);
  const micro=()=>{const g=new T.Group;g.add(turn([[3.9,0],[3.9,1.2],[3.4,1.5],[3.05,1.5],[3.05,6.4],[2.8,6.7],[2.4,6.7],[2.35,2]],nk(),36));at(g,k.cyl(m(2.4),m(.2),flat('#0a0b0b')),0,0,1.9);g.add(turn([[1.5,1.9],[1.5,4.6],[.7,4.7],[.65,4.3],[0,4.3]],mat('#e8e4da'),24));at(g,k.cyl(m(.4),m(.1),steel('#d9b765'),{seg:12}),0,0,4.4);for(const s of [-1,1]){const p=k.cyl(m(.6),m(.8),nk(),{seg:12});p.rotation.x=0;const h=new T.Group;p.rotation.x=Math.PI/2;h.add(p);at(g,h,0,s*3.3,5)}return g};
  const C=[[270,306,342.5],[388.5,425,461],[576,612,648],[694,730.5,767],[881.5,917.5,954],[1000,1036,1072.5]],Y=[140,96,51.5];
  C.forEach((x,c)=>{['A','OUT','B'].forEach((t,j)=>{R(t,x[j],27,2.3);rl(x[j],32,x[j],36,.35);rl(x[j],66,x[j],82,.45);rl(x[j],110,x[j],126,.45)});Y.forEach((y,w)=>{const n=c+1+w*6;R(String(n),x[0]-(n>9?23:20.5),y+1.5,2.3);add('ch'+n,x.map(v=>[micro(),v,y]),0,0,4)})});
  for(const x of [520.5,826])for(const y of [51,74,96,118,140])ink(B,rr(...r(x,y),51*q,12*q,6*q),'#0a0b0c',.28);
  for(const [t,x,ma] of [['A',1196,1],['OUT',1330,0],['B',1464,1]])for(const [n,y,ly] of [['AES',56.5,28],['LTC',117,89]]){add(n.toLowerCase()+t,L.dsub(16.9,9,ma),x,y,3.6);R(n+' '+t,x,ly,2.4)}
  R('TRILOGY COMMUNICATIONS LTD.  MADE IN THE UK. CO TYPE 331-00-',1305,151,2.1);{const [a,b]=r(1515,151);ink(B,rr(a,b,3.6,2.3,.1),'#eceded',.3)}
  for(const [i,x] of [['ac1',1579],['ac2',1674]]){const g=new T.Group;g.add(k.ext(shp([[-12,16],[-9.4,18.8],[9.4,18.8],[12,16],[12,-16],[9.4,-18.8],[-9.4,-18.8],[-12,-16]]),m(2.4),blk({roughness:.55}),m(.4)));const n=new T.Group;at(g,n,0,0,2.7);const s=[[-10,12.6],[5.2,12.6],[10,8],[10,-8],[5.2,-12.6],[-10,-12.6]];at(n,k.ext(shp(s),m(.1),flat('#030404'),0),0,0,.1);at(n,k.ext(shp(s.map(([a,b])=>[a*.78,b*.8])),m(1),blk(),m(.1)),0,0,.2);for(const [a,b] of [[-2,7],[-2,-7],[2,0]])at(n,k.box(m(4.4),m(1.8),m(1.8),steel('#cfcac0')),a,b,1);add(i,g,x,89.5,4.4)}
  for(const [t,x] of [['100-240VAC 50/60Hz 2A-1A',1733],['FUSED INTERNALLY',1745]]){const o=k.text(t,{h:m(2.5),color:DK,w:600});o.rotation.z=Math.PI/2;at(B,o,...r(x,86.5),.32)}
 }
}
