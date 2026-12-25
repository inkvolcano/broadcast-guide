/* Roland VC-30HD in 3D, millimetres, scale 1/20. Case 146 x 41.8 mm, 189.6 mm deep. Sizes and places: dimension drawing (page 32) and the straight drawings on pages 10, 14 and 16 of the Owner's Manual.
   Colours and the printing on the top: Roland's photos. */
function buildVC30(k){
 const K=SmallKit(k,1/20),{T,P,u,root,on,dk,HOLE,GLOSS,BLK,CHR,NI,NI2,SCR,fc,screw,sheet,tx,box,ln,dot,isign,bnc,fw,usbb,RCA,xlr,lamp,part,rb,cy,bx,rg,pl,put}=K;
 const D2=94.8,H=20.9,F=fc('left',0,0,D2),B=fc('right',0,0,-D2),TP=fc('top',0,H,0),BT=fc('bottom',0,-H,0),L=fc('front',-73,0,0),R=fc('rear',73,0,0),LX=d=>D2-d,RX=d=>d-D2;
 const SIL=k.mat('#a3a5a6',{metalness:.35,roughness:.5}),BOX=dk('#1a1b1c',.75,.08),INK='#101113',W='#dfe3e5';
 /* case: a silver plate bent over the top and the front, a black box below it */
 put(F,rb(145,40.4,186,.6,BOX,.1),0,-.7,-187.4);put(F,rb(146,41.8,1.4,.7,SIL,.35),0,0,-1.4);put(TP,rb(146,189.6,1,.5,SIL,.15),0,0,-1);
 /* ---------- front ---------- */
 const fx=p=>(p-1003)/12.41,fy=p=>(624-p)/12.34;
 sheet(F,145,41,.04,12.38,1003,624,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,o),C='"Barlow Semi Condensed"';
  g.fillStyle=INK;for(const [a,b] of [[328,836],[848,1227],[1239,1859]])box(g,a,387,b,575,16,1);g.fillRect(532,560,100,30);g.fillRect(1623,560,100,30);box(g,124,452,310,497,6,1);t('VC-30HD',217,475,29,{c:'#d5d7d8',w:166,i:1,b:700,f:'Barlow'});t('VIDEO',173,524,27,{w:92,b:700});t('CONVERTER',217,562,27,{w:183,b:700});
  g.fillStyle='#d5d7d8';for(const [a,b,y] of [[333,477,471],[853,1021,471],[1244,1388,471]]){g.beginPath();g.moveTo(a,y);g.lineTo(a,402);g.quadraticCurveTo(a,392,a+10,392);g.lineTo(b,392);g.lineTo(b,y-12);g.quadraticCurveTo(b,y,b-12,y);g.closePath();g.fill()}
  for(const [s,x,y,w] of [['VIDEO',402,415,120],['INPUT',402,450,120],['OUTPUT',935,415,138],['FORMAT',935,450,140],['AUDIO',1315,415,124],['INPUT',1315,450,120]])t(s,x,y,28,{c:INK,w,b:700,f:'Barlow'});
  const l=(s,x,y,w)=>t(s,x,y,27,{c:W,a:'left',w,b:600,f:C});for(const a of [['i.LINK',541,414,82],['THRU',541,444,76],['HDMI',541,485,72],['HDMI',541,526,72],['+AUDIO',535,556,105],['COMPO-',709,414,112],['NENT',709,444,72],['S-VIDEO',709,485,114],['VIDEO',709,538,83],['HDV',1086,432,57],['DV',1086,485,38],['MPEG-2',1086,538,109],['RCA',1452,485,57],['XLR',1452,538,54],['PEAK',1601,485,68],['SIG',1601,538,46]])l(...a);
  t('SENS',1622,415,28,{c:W,w:104,b:700,f:'Barlow'});g.fillStyle=W;dot(g,1701,553,6.5);dot(g,1819,553,6.5);
  /* the two frames */
  g.fillStyle=g.strokeStyle=INK;g.lineWidth=5;const fr=(x0,x1,gaps)=>{g.beginPath();g.moveTo(x0+20,854);g.quadraticCurveTo(x0,854,x0,834);g.lineTo(x0,607);g.quadraticCurveTo(x0,587,x0+20,587);g.lineTo(x1-20,587);g.quadraticCurveTo(x1,587,x1,607);g.lineTo(x1,834);g.quadraticCurveTo(x1,854,x1-20,854);g.stroke();let x=x0+20;for(const [a,b] of [...gaps,[x1-20,0]]){ln(g,5,x,854,a,854);x=b}};
  fr(126,1475,[[206,732],[832,1004],[1092,1211],[1278,1444]]);fr(1489,1858,[[1601,1741]]);
  for(const [s,x,w] of [['COMPOSITE/COMPONENT',470,515],['S-VIDEO',917,160],['HDMI',1152,102],['i.LINK',1381,112],['AUDIO',1673,124]])t(s,x,844,30,{w,b:700,f:'Barlow'});isign(g,1299,828,62);
  g.fillRect(247,686,446,34);g.fillRect(1586,703,174,36);for(const x of [247,470,693]){g.beginPath();g.arc(x,702,85,0,7);g.fill()}for(const [x,s,w] of [[247,'VIDEO/Y',119],[470,'Pb/Cb',72],[693,'Pr/Cr',66]]){ln(g,5,x,780,x,808,x+16,808);t(s,x+20,808,24,{a:'left',w,b:700,f:'Barlow'})}
  g.beginPath();g.moveTo(901,619);g.lineTo(933,619);g.lineTo(917,634);g.fill();t('L',1586,811,27,{b:700,f:'Barlow'});t('R',1760,811,27,{b:700,f:'Barlow'})},INK);
 for(const x of [247,470,693])part(F,'comp',bnc(11.8),fx(x),fy(702),0,{at:[0,0,u(11)]});for(const [x,y] of [[358,640],[581,640],[1003,634],[1152,649],[1672,634]])screw(F,fx(x),fy(y),3,.05,SCR);
 {const g=new T.Group,X=x=>(x-917)/12.41,Y=y=>(720-y)/12.34;g.add(cy(6.35,1.1,BLK));put(g,rg(5.75,5.35,.5,NI2),0,0,1.1);put(g,cy(5.3,.1,HOLE),0,0,1.1);put(g,cy(4.4,.9,dk('#3a3b3d',.7,.06)),0,0,1.1);for(const [x,y] of [[889,698],[943,698],[882,724],[950,724]])put(g,cy(.62,.12,HOLE),X(x),Y(y),2);put(g,bx(1.5,1.9,.14,HOLE),0,Y(674),1.95);put(g,bx(2.8,1.1,.14,HOLE),0,Y(750),1.95);for(const q of [-1,1])put(g,bx(1.1,1.1,.14,HOLE),q*3.3,Y(750),1.95);part(F,'svideo',g,fx(917),fy(720))}
 part(F,'hdmi',P.hdmi(),fx(1152),fy(758),.05);part(F,'ilin',fw(),fx(1375),fy(722),.05);part(F,'rca',RCA('#96948c'),fx(1586),fy(720),.05);part(F,'rca',RCA('#a01208'),fx(1760),fy(720),.05);
 for(const [id,x] of [['bvin',402],['bout',922],['bain',1313]]){const g=new T.Group;g.add(rg(2.3,1.85,.35,NI2));g.add(cy(1.85,.1,HOLE));const c=new T.Group;put(c,cy(1.65,1.1,dk('#33342f',.6,.1)),0,0,0);g.add(c);part(F,id,g,fx(x),fy(515),.05,{press:1,at:[0,0,u(1.2)]})}
 const GN='#4fe04a',lit=(ids,x,y,key,c=GN,off='#24402a')=>{const g=lamp(F,fx(x),fy(y),.98,off,l=>l[key]&&c,.05);k.part(ids,g)};
 [[513,431],[513,484],[513,537],[681,431],[681,484],[681,537]].forEach(([x,y],i)=>lit('lvin',x,y,'v'+i));[431,484,537].forEach((y,i)=>lit('lout',1058,y,'o'+i));lit('lain',1424,484,'a0');lit('lain',1424,537,'a1');lit('lsens',1573,484,'pk','#ff2a22','#4a1d1b');lit('lsens',1573,537,'sg');
 {const g=new T.Group,q=[[0,0],[5.7,0],[5.6,1],[5,8.3],[4.6,8.9],[0,9.3]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),M=dk('#232425',.7,.1),b=k.mesh(new T.LatheGeometry(q,48),M);b.rotation.x=Math.PI/2;g.add(b);for(let i=0;i<34;i++){const a=i/34*Math.PI*2,r=bx(.45,.35,6.4,M);r.rotation.z=a;put(g,r,Math.cos(a)*5.05,Math.sin(a)*5.05,1.6)}const w=bx(.6,3.4,.5,k.mat('#e8e8e4'));put(g,w,0,3,8.75);part(F,'sens',g,fx(1760),fy(484),0,{turn:1,at:[0,0,u(9)]});on.push((L_,S)=>{g.rotation.z=-((S.sens??50)-50)/50*2.5})}
 /* ---------- rear, dots of the drawing on page 16 ---------- */
 const rx=p=>(p-980)/12.36,ry=p=>(319-p)/12.3,rr=(id,g,x,y,z=.05,o)=>part(B,id,g,rx(x),ry(y),z,o),GY='#c9ccce';
 put(B,rb(145,40.4,.5,.4,BOX),0,-.7,-.5);for(const q of [-1,1])put(B,pl([[72.6,19.8],[66.6,19.8],[66.6,-14.5],[71.4,-20.6],[72.6,-20.6]].map(([x,y])=>[q*x,y]).sort(()=>0)[q>0?'slice':'reverse'](),1.1,BOX,.15),0,0,0);
 sheet(B,132,40,.06,12.33,980,319,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,o),f='Barlow';t('Roland Corporation',427,104,20,{a:'left',w:336,b:500,f});t('MODEL : VC-30HD',427,139,22,{a:'left',w:260,b:500,f});t('MADE IN JAPAN',427,174,22,{a:'left',w:230,b:500,f});
  t('USE ROLAND',510,261,25,{w:174});t('PSB-1U',510,291,25,{w:102});t('ADAPTOR ONLY',510,321,25,{w:208});t('ON',230,368,26,{w:42});t('OFF',303,368,26,{w:56});dot(g,250,393,6.5);dot(g,275,393,6.5);
  for(const [s,x,w] of [['POWER',262,144],['DC IN',510,106],['USB',708,80],['i.LINK OUT',905,204]])t(s,x,534,29,{w,b:700,f});isign(g,828,475,62);
  ln(g,3.4,745,228,745,256);ln(g,3.4,716,258,772,258);for(const q of [722,744,766])ln(g,3.4,q,258,q-8,274);
  box(g,826,160,877,206,3,1);g.lineWidth=8;g.beginPath();g.arc(851.5,152,15,Math.PI,0);g.stroke();ln(g,8,836.5,150,836.5,164);ln(g,8,866.5,150,866.5,164);g.save();g.fillStyle='#1c1d1e';tx(g,'K',851,184,28,{b:700,f});g.restore();
  t('AES/EBU',1339,111,28,{w:180,b:600,f});t('TIMECODE',1636,111,28,{w:206,b:600,f});ln(g,3.4,1067,304,1067,118,1075,109,1244,109);ln(g,3.4,1440,109,1522,109);t('AES/EBU',1083,328,26,{w:142});t('TIMECODE',1083,368,26,{w:158});dot(g,1067,393,6.5);dot(g,1092,473,6.5);t('ANALOG',1091,498,26,{w:126});ln(g,3.4,1092,516,1092,526,1100,533,1322,533);t('R',1339,534,27,{b:600,f});ln(g,3.4,1357,533,1419,533);t('AUDIO',1487,534,27,{w:125,b:600,f});ln(g,3.4,1556,533,1620,533);t('L',1636,534,27,{b:600,f})},GY);
 /* cord hook */
 {const g=new T.Group,M=dk('#161718',.7,.1);g.add(rb(3.2,7.6,.1,1.6,HOLE));g.children[0].position.y=u(-3.6);for(const q of [-3.2,3.2])put(g,bx(3,9.6,5,M),q,0,0);put(g,P.holed(P.shape(P.rr(24.2,9.6,.8)),[Array.from({length:28},(_,i)=>{const a=-i/14*Math.PI;return [Math.cos(a)*3.3,Math.sin(a)*3.3-.1]})],2,M,.15),0,0,5);for(const q of [-1,1])put(g,rb(1.2,9.6,2.2,.4,M),q*11.5,0,2.9);put(g,cy(3.3,.1,HOLE),0,-.1,4);const c=new T.Group;c.add(cy(2.8,.9,SCR));for(const w of [[3,.8],[.8,3]])put(c,bx(w[0],w[1],.1,HOLE),0,0,.9);put(g,c,0,-.1,4.1);rr('hook',g,262,182)}
 const sw=(id,x,y,f)=>{const g=new T.Group,l=new T.Group;g.add(rb(5.5,4,.12,.2,HOLE));l.add(rb(2.6,3.1,1.8,.25,BLK,.2));for(const q of [-.7,0,.7])put(l,bx(.25,2.9,.25,dk('#4b4c4e',.6,.1)),q,0,1.75);g.add(l);l.position.z=u(.1);rr(id,g,x,y);on.push((L_,S)=>{l.position.x=u(f(S)?-1.25:1.25)})};sw('power',263,433,S=>S.pw!==0);sw('sel',1080,433,S=>S.sel);
 {const g=new T.Group;g.add(P.holed(P.shape(P.rr(9.4,11.3,.4)),[Array.from({length:32},(_,i)=>{const a=-i/16*Math.PI;return [Math.cos(a)*3.7,Math.sin(a)*3.7+.4]})],1,GLOSS,.12));put(g,cy(3.75,.1,HOLE),0,.4,0);put(g,cy(1.2,.85,k.mat('#a99c86',{metalness:.8,roughness:.3})),0,.4,.1);rr('dc',g,510,427)}
 {const g=usbb();rr('usb',g,708,425);screw(B,rx(708),ry(326),3,.05,SCR)}rr('ilout',fw(),906,417);
 {const g=new T.Group;g.add(cy(4,.6,NI));put(g,cy(3.2,1.8,CHR,{top:2.4}),0,0,.6);for(const w of [[3.2,.8],[.8,3.2]])put(g,bx(w[0],w[1],.1,HOLE),0,0,2.42);rr('gnd',g,745,177)}
 rr('lock',rb(3.2,7.2,.1,1.6,HOLE),937,183);
 for(const [id,x] of [['aes',1339],['tc',1636]]){rr(id,xlr(0,[[-4,0],[4,0],[0,-4.6]],11),x,341);screw(B,rx(x-117),ry(217),2.7,.05,SCR);screw(B,rx(x+127),ry(462),2.7,.05,SCR)}
 /* ---------- sides, bottom ---------- */
 for(const [f,q] of [[L,LX],[R,RX]])for(const d of [52.4,131.7]){const g=new T.Group;for(const h of [-5.9,5.9]){put(g,rg(1.75,1.5,.12,dk('#2a2b2d',.5,.15)),0,h,0);put(g,cy(1.5,.1,HOLE),0,h,0)}part(f,'holes',g,q(d),20.9-25.1,-.45)}
 for(const x of [-54.6,54.6])for(const d of [31.6,170]){const g=new T.Group;g.add(cy(6.4,2.4,dk('#101111',.95,.03),{top:6}));part(BT,'feet',g,x,D2-d,0)}
 for(const [x,d] of [[-35.3,5.7],[36,5.7]])screw(BT,x,D2-d,2.2,-.1,SCR);
 /* ---------- top. The photo from behind, flattened: 9 dots per mm, rear edge = 0 ---------- */
 const X=p=>(p-657)/9,Y=p=>(853-p)/9;for(const [x,y] of [[657,34],[48,364],[1266,364],[48,1352],[1266,1352]])screw(TP,X(x),Y(y),2.1,0,NI);
 {const g=new T.Group;k.part('diag',g);const h=k.mesh(new T.PlaneGeometry(u(120),u(140)),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.userData.ink=1;put(g,h,0,0,0);put(TP,g,0,0,.05)}
 sheet(TP,146,189,.04,9,657,853,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,o),f='Barlow',B2=(a,b,c,d,r=1)=>box(g,a,b,c,d,r,0,2.4),ar=(x0,y0,x1,w=0)=>{if(w){ln(g,2.2,x0,y0-4,x1-13,y0-4);ln(g,2.2,x0,y0+4,x1-13,y0+4);g.lineWidth=2.2;g.beginPath();g.moveTo(x1-14,y0-9);g.lineTo(x1,y0);g.lineTo(x1-14,y0+9);g.closePath();g.stroke()}else{ln(g,2.2,x0,y0,x1-8,y0);g.beginPath();g.moveTo(x1-12,y0-4);g.lineTo(x1,y0);g.lineTo(x1-12,y0+4);g.fill()}};
  /* XLR sign, readable from behind */
  g.lineWidth=2.6;for(const r of [33,26]){g.beginPath();g.arc(171,86,r,0,7);g.stroke()}for(const [x,y] of [[157,84],[185,84],[171,68]]){g.lineWidth=2;g.beginPath();g.arc(x,y,5,0,7);g.stroke()}ln(g,2,138,84,128,84);ln(g,2,204,84,214,84);ln(g,2,171,54,171,44);for(const [s,x,y,w] of [['GND',108,84,38],['HOT',231,84,34],['COLD',171,35,48]])t(s,x,y,12,{r:Math.PI,w,f});
  g.fillRect(111,150,1074,6);g.beginPath();g.moveTo(111,156);g.lineTo(111,210);g.lineTo(634,210);g.lineTo(664,156);g.fill();t('VC-30HD BLOCK DIAGRAM',371,187,22,{c:'#b6b8b9',w:486,b:700,f});
  const sd=(s,x,y0,y1,w,fill)=>{if(fill){box(g,x-18,y0,x+18,y1,6,1)}else box(g,x-15,y0,x+15,y1,6,0,2.4);t(s,x,(y0+y1)/2,17,{r:fill?Math.PI/2:-Math.PI/2,w,b:600,f,...(fill?{c:'#b6b8b9'}:{})})};
  sd('i.LINK IN',127,246,372,92);sd('VIDEO IN',127,422,676,92);sd('HDMI IN',127,746,872,88);sd('AUDIO IN',129,952,1218,100);sd('i.LINK OUT',1167,222,354,110,1);sd('USB OUT',1169,976,1108,94,1);
  /* socket signs */
  for(const [x,y] of [[192,304],[1097,288]]){box(g,x-16,y-24,x+16,y+24,4,0,2.4);box(g,x-10,y-17,x+10,y+17,3,0,2);ln(g,2,x,y-10,x,y+10)}
  const ci=(y,r,p)=>{g.lineWidth=2.2;for(const q of [r,r*.62]){g.beginPath();g.arc(194,y,q,0,7);g.stroke()}for(let i=0;i<p;i++){const a=i/p*6.283+.5;dot(g,194+Math.cos(a)*r*.35,y+Math.sin(a)*r*.35,1.9)}};for(const a of [[448,22,4],[530,18,0],[586,18,0],[642,18,0],[983,18,0],[1036,18,0],[1122,22,3],[1184,22,3]])ci(...a);
  box(g,163,798,223,818,3,0,2.4);box(g,170,803,216,813,2,1);box(g,1076,1014,1124,1064,2,0,2.4);box(g,1085,1024,1115,1054,2,0,2);box(g,1093,1033,1107,1045,1,1);
  ar(214,304,284);for(const y of [448,530,586,642])ar(218,y,284);ar(226,808,284);ar(1017,288,1076);ar(1020,1040,1074);
  /* blocks */
  B2(286,246,409,358);t('i.LINK',347,291,16,{w:66,f});t('Rx',347,314,16,{f});B2(285,416,307,675);B2(347,414,409,526);t('A/D',378,470,18,{w:46,f});B2(450,414,471,781);B2(286,722,409,893);t('HDMI',347,797,16,{w:62,f});t('Rx',347,820,16,{f});B2(511,832,533,1338);
  B2(410,953,472,1070);t('A/D',441,1011,18,{w:46,f});B2(410,1087,472,1203);t('A/D',441,1146,18,{w:46,f});B2(410,1222,472,1338);t('AES/',441,1258,15,{w:48,f});t('EBU',441,1280,15,{w:40,f});t('Rx',441,1302,15,{f});
  B2(631,410,758,969);['HDV/','DV/','MPEG','Encode'].forEach((s,i)=>t(s,695,656+i*22,16,{w:[62,42,70,84][i],f}));B2(804,235,826,522);B2(890,233,1017,347);t('i.LINK',953,280,16,{w:68,f});t('Tx',953,303,16,{f});
  B2(583,1034,646,1150);t('Audio',615,1082,15,{w:50,f});t('Delay',615,1106,15,{w:50,f});B2(767,1034,831,1150);t('Audio',799,1082,15,{w:50,f});t('Delay',799,1106,15,{w:50,f});B2(891,925,1019,1154);ln(g,2.4,996,925,996,1154);ln(g,2.4,891,1036,996,1036);['USB','Video'].forEach((s,i)=>t(s,944,970+i*24,16,{w:[50,66][i],f}));['USB','Audio'].forEach((s,i)=>t(s,944,1084+i*25,16,{w:[50,66][i],f}));B2(606,1252,732,1356);t('TIMECODE',669,1288,16,{w:112,f});t('Rx',669,1310,16,{f});
  /* lines */
  ar(409,297,804,1);ar(307,470,347,1);ar(409,470,450,1);ar(471,524,631,1);ar(409,750,450,1);ar(409,862,511);ar(758,465,804,1);ar(826,291,890,1);dot(g,851,291,9);ln(g,2.2,846,295,846,990);ln(g,2.2,856,295,856,981);ar(846,985,891,1);
  for(const y of [983,1036,1112,1176]){ln(g,2.2,y>1100?290:216,y,338,y);ar(360,y,410);g.lineWidth=2.2;g.beginPath();g.moveTo(338,y-10);g.lineTo(361,y);g.lineTo(338,y+10);g.closePath();g.stroke()}t('SENS',347,911,12,{w:50,f});g.beginPath();g.arc(347,942,12,0,7);g.stroke();ln(g,2.2,339,951,355,933);ln(g,2,347,954,347,1166);
  for(const y of [1122,1184]){ln(g,2.2,218,y,262,y);ln(g,2.2,266,y,290,y-9);dot(g,264,y,3.4);dot(g,296,y-10,3.4);dot(g,296,y+12,3.4)}g.setLineDash([6,5]);ln(g,2,256,1100,256,1160);g.setLineDash([]);ln(g,2.2,298,1134,320,1134,320,1378,669,1378);ln(g,2.2,298,1196,367,1196,367,1280,398,1280);ar(390,1280,410);g.beginPath();g.moveTo(664,1368);g.lineTo(669,1356);g.lineTo(674,1368);g.fill();ln(g,2.2,669,1364,669,1378);
  for(const y of [1011,1146,1280])ar(472,y,511);ar(533,1092,583);ar(646,1092,767);ar(831,1092,891);dot(g,722,1092,9);for(const x of [717,727])ln(g,2.2,x,1092,x,986);g.beginPath();g.moveTo(713,986);g.lineTo(722,971);g.lineTo(731,986);g.closePath();g.stroke();ln(g,2.2,669,1252,669,980);g.beginPath();g.moveTo(664,984);g.lineTo(669,971);g.lineTo(674,984);g.fill();
  /* name strip at the front */
  t('VIDEO CONVERTER',623,1482,34,{w:344,b:700});t('VC-30HD',1005,1478,56,{w:370,i:1,b:700,f});g.fillRect(111,1510,1079,3.5);
  const bl=(s,a,b,y,w)=>{g.fillStyle=INK;g.fillRect(a,y-17,b-a,34);t(s,(a+b)/2,y,20,{c:'#b6b8b9',w,b:700,f})};bl('COMPONENT',111,295,1541,150);bl('VIDEO',303,417,1543,74);bl('Y/C',426,542,1544,46);bl('HDMI',550,667,1546,66);bl('i.LINK',676,794,1548,72);bl('TIMECODE',373,524,1588,126);bl('AES/EBU',532,667,1590,112);bl('AUDIO',676,794,1594,78);bl('i.LINK',939,1060,1558,72);bl('USB',1069,1190,1560,54);
  g.fillStyle=g.strokeStyle=INK;ln(g,8,800,1552,892,1555);ln(g,8,800,1594,826,1594,846,1558);g.beginPath();g.moveTo(886,1539);g.lineTo(925,1556);g.lineTo(886,1572);g.fill();t('HDV / DV / MPEG-2',1066,1606,22,{w:244,b:700,f})},INK,11);
 K.done();
}
