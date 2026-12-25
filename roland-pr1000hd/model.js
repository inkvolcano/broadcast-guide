/* Roland PR-1000HD in 3D. All numbers are millimetres, scale 1/50. Body 482 x 500 x 177 mm (Owner's Manual p. 124).
   Every place is measured in Roland's straight photos of the front, the open front and the rear (3.485 dots per mm). The sides follow the drawing on page 13 and Roland's angled photo. */
function buildPR1000(k){
 const s=1/50,A=SmallKit(k,s),{T,P,u,root,on,col,ink,flat,dk,HOLE,GLOSS,BLK,CHR,NI,NI2,fc,screw,sheet,tx,box,ln,dot,isign,fw,RCA,xlr,lamp,part,rb,cy,bx,rg,pl,put}=A;
 const Q=3.485,ZF=250,SIL=k.mat('#a6a9ac',{metalness:.3,roughness:.42}),TOPM=k.mat('#8f9396',{metalness:.45,roughness:.5}),REAR=k.mat('#a2aaae',{metalness:.3,roughness:.5}),EAR=dk('#0f1011',.75,.08),DARK=k.mat('#1f2123',{metalness:.3,roughness:.6}),PLA=dk('#191b1e',.6,.1),PLB=dk('#0d0e10',.6,.1);
 const F=fc('left',0,0,ZF),B=fc('right',0,0,-ZF),TP=fc('top',0,88,0),L_=fc('front',-214,0,0),R_=fc('rear',214,0,0);
 const fx=p=>(p-840)/Q,fy=p=>(377.5-p)/Q,bX=p=>(p-840)/Q,bY=p=>(308.5-p)/Q,poly=(a,f,g)=>a.map(([x,y])=>[f(x),g(y)]);
 const G=()=>new T.Group,H=(w,h,r=.4)=>rb(w,h,.12,r,HOLE);
 const phil=(f,x,y,r=3,z=0,m=NI)=>{const g=G();g.add(cy(r,1.5,m,{top:r*.75}));put(g,bx(r*1.05,r*.26,.12,HOLE),0,0,1.5);put(g,bx(r*.26,r*1.05,.12,HOLE),0,0,1.5);put(f,g,x,y,z);return g};
 const tube=(pts,r,m)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(u(p[0]),u(p[1]),u(p[2])))),40,u(r),8),m);
 const at=(f,X,Y,...a)=>{const g=G();if(f===BY)put(f,g,ox(985),oy(a[6]));else put(f,g,fx(X),f===F?fy(Y):fy(Y)-fy(676));sheet(g,...a)};
 const BY=fc('left',0,0,ZF-20),ox=c=>fx(985+c/2),oy=c=>fy(90+c/2)+.6;
 const rca=c=>{const g=RCA(c);put(g,rg(3.45,1.72,7.6,dk(c,.45,.12)),0,0,.4);return g};
 /* ---------- case ---------- */
 {const g=rb(428,175.4,474,1.2,TOPM,.4);put(root,g,0,0,-ZF+3);k.part('case',g)}
 put(B,rb(431,176.4,1.4,.8,REAR,.2),0,0,-3);put(B,bx(431,1.6,12,TOPM),0,88,-13);
 {const g=G();for(const [x,y] of [[308,22],[1366,22]])phil(g,bX(x),bY(y),3);put(B,g,0,0,-1.6)}
 for(const [x,y] of [[211,145],[1140,147],[136,269],[517,269],[137,328],[140,551],[624,331],[540,590]])phil(B,bX(x),bY(y),3,-1.6);
 for(const f of [L_,R_])for(const z of [-150,0,150])for(const y of [62,-70])phil(f,z,y,2.6,.3,NI2);
 /* rack ears with the six screws on each side (drawing on page 13) */
 for(const q of [-1,1]){const g=G(),w=26.5,cx=q*(241-w/2),sl=y=>P.rr(10.2,6.9,3.4,q*(241-8.8)-cx,fy(y)).reverse(),hole=P.rr(3.2,3.2,1.6,q*(241-9.6)-cx,fy(378)).reverse();put(g,P.holed(P.shape(P.rr(w,175.4,1.2)),[sl(203),sl(553),hole],3,EAR,.25),cx,0,-20.5);put(F,g,0,0,0);k.part('ears',g);
  const f=q<0?L_:R_,e=G();e.add(rb(52,175,2,1,EAR,.2));for(const y of [72,0,-72])for(const x of [-14,14])phil(e,x,y,3.2,2,BLK);put(f,e,q<0?ZF-20-26:-(ZF-20-26),0,0);k.part('ears',e)}
 put(root,rb(432,175.2,2.2,.6,EAR,.2),0,0,ZF-22.4);
 /* ---------- left front panel with the dark connector panel ---------- */
 const notch=[[865,683],[822,588],[806,581],[302,581],[287,588],[243,683]];
 {const g=P.holed(P.shape(poly([[92,683],[92,72],[960,72],[960,683],...notch],fx,fy).reverse()),[],19,SIL,.5);put(F,g,0,0,-19.6);k.part('case',g);
  put(F,pl(poly(notch,fx,fy),16,DARK,.2),0,0,-19)}
 const strip=(f,x0,x1,ys,z)=>{const m=k.mat('#969a9d',{metalness:.35,roughness:.45});put(f,pl(poly([[x0,73],[x1,73],[x1,88],[x0,88]],fx,ys).reverse(),.3,m,.05),0,0,z)};
 {const g=G();for(let i=0;i<16;i++)put(g,rb(27/Q,4.6/Q,.2,.5,HOLE),fx(275.5+43.6*i),fy(85),.35);strip(g,238,958,fy,0);put(F,g,0,0,-.1);k.part('intake',g)}
 at(F,526.5,377.5,250,176,.12,Q,526.5,377.5,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,o),I={b:800,f:'Impact,"Barlow Semi Condensed"'};g.lineCap='round';t('MULTI-FORMAT',525,334,38,{...I,w:294});t('HD/SD/STILL',525,375,25,{...I,w:147});t('POWER',179,568,9,{w:44})},'#26282b',10);
 at(F,554,631,182,31,-2.5,Q,554,631,g=>{const W='#d5d8da',t=(s,x,y,h,o)=>tx(g,s,x,y,h,{f:'Barlow',c:W,...o});t('PWR',326,629,8,{w:21});t('HDD',326,646,8,{w:21});t('USB',375,667,8,{w:20});t('i.LINK',458,602,8,{w:25});t('HDV/DV',458,667,8,{w:39});t('PHONES',547,667,8,{w:39});t('LEVEL',620,667,8,{w:30});ln(g,1.6,570,667,602,667);t('MIN',597,651,8,{w:16});t('MAX',645,651,8,{w:20});isign(g,482,631,16)},'#d5d8da');
 {const g=G();g.add(rg(10.6,9.9,1,k.mat('#6e7275',{metalness:.7,roughness:.35})));put(g,cy(9.7,2.2,k.mat('#b9bcbe',{metalness:.35,roughness:.38}),{top:8.8}));const q=flat(new T.TorusGeometry(u(2.6),u(.22),8,28,4.6),ink('#85898c'));q.rotation.z=1.98;put(g,q,0,0,2.25);put(g,flat(new T.BoxGeometry(u(.45),u(3),u(.2)),ink('#85898c')),0,1.6,2.25);part(F,'power',g,fx(180),fy(621))}
 const Z=-2.8;
 k.part('lpwr',lamp(F,fx(307),fy(629),1.5,'#7f8b92',L=>L.pwr&&'#5cff7a',Z));k.part('lhdd',lamp(F,fx(307),fy(645.5),1.5,'#6d1511',L=>L.hdd&&'#ff3a28',Z));
 const usb2=()=>{const g=G();g.add(rb(15.6,16.4,1.2,.5,NI,.15));for(const y of [4,-4]){put(g,H(12.6,5.4),0,y,1.2);put(g,rb(11.4,2.1,.5,.2,k.mat('#3a3c3f')),0,y+1.2,1.2);for(let i=0;i<4;i++)put(g,bx(1,.25,.5,P.GOLD),-3.9+2.6*i,y+.05,1.25)}return g};
 part(F,'usbf',usb2(),fx(376),fy(626),Z);{const g=fw();g.scale.setScalar(.92);part(F,'linkf',g,fx(458),fy(632.5),Z)}
 {const g=G();g.add(rg(5.6,3.5,1.6,CHR));g.add(rg(3.6,3.1,1.2,NI2));put(g,cy(3.2,.1,HOLE),0,0,.3);part(F,'phones',g,fx(547),fy(631.5),Z)}
 {const g=G();g.add(cy(5.7,7,k.mat('#101113',{roughness:.55}),{top:5}));put(g,flat(new T.BoxGeometry(u(.7),u(3),u(.1)),ink('#d8dadc')),0,3,7.02);part(F,'level',g,fx(620),fy(630.5),Z,{hint:0})}
 /* ---------- drive bays behind the door (photo of the open unit) ---------- */
 for(const [x,y] of [[242,48],[836,48],[242,1062],[829,1062]])phil(BY,ox(x),oy(y),2.6,.1,BLK);
 for(const x of [121,964]){const g=G();g.add(H(10,5));for(const y of [-1.6,1.6])put(g,bx(4.5,.6,.5,NI),0,y,.1);put(BY,g,ox(x),oy(48),.15)}
 put(BY,H((1055-20)/2/Q,(1020-112)/2/Q),ox(538),oy(566),.1);
 {const g=G(),X=ox(538),Y=oy(264),w=(1052-24)/2/Q,h=(410-120)/2/Q;g.add(rb(w,h,3.4,.6,PLA,.3));const tray=G();const face=(tray);const ty=oy(214)-Y;put(face,rb((1000-85)/2/Q,(290-140)/2/Q,.4,1.6,PLB,.1),ox(542)-X,ty,3.2);put(face,rb((988-97)/2/Q,(278-150)/2/Q,1.2,1.2,PLA,.3),ox(542)-X,ty,3.3);
  const bed=G();put(bed,bx(125,3,128,k.mat('#55585b',{roughness:.6,metalness:.2})),ox(542)-X,ty-5,-61);const well=cy(60,.4,k.mat('#3b3e41',{roughness:.6}));well.rotation.x=-Math.PI/2;put(bed,well,ox(542)-X,ty-3.4,-61);const hub=cy(8,.5,k.mat('#25272a'));hub.rotation.x=-Math.PI/2;put(bed,hub,ox(542)-X,ty-3,-61);tray.add(bed);bed.visible=false;g.add(tray);k.screens.push(S=>{const o=S.tray&&S.door;bed.visible=!!o;tray.position.z=o?u(120):0});
  put(g,cy(.8,.1,HOLE),ox(713)-X,oy(329)-Y,3.4);put(g,rb(2.4*2,.9,.1,.3,k.mat('#1c2430')),ox(380)-X,oy(352)-Y,3.4);
  sheet(g,w,h,3.46,2*Q,538,264,c=>{c.beginPath();c.moveTo(890,318);c.lineTo(914,318);c.lineTo(902,304);c.closePath();c.fill();c.fillRect(890,320,24,3)},'#3c4146',10);put(BY,g,X,Y,.2);k.part('dvd',g);
  const e=G();e.add(rb(96/2/Q,34/2/Q,1.6,.8,PLB,.3));put(BY,e,ox(903),oy(350),3.5);k.part('eject',e)}
 for(const n of [0,1]){const g=G(),X=ox(538),Y=oy(568+297*n),x=c=>ox(c)-X,y=c=>oy(c+297*n)-Y,pq=(a)=>a.map(([c,d])=>[x(c),y(d)]),R=(x0,y0,x1,y1,z,d,m,r=.6)=>put(g,rb((x1-x0)/2/Q,(y1-y0)/2/Q,d,r,m,.2),x((x0+x1)/2),y((y0+y1)/2),z);
  R(22,425,1055,710,0,1.2,PLB);R(22,425,80,710,1,2.2,PLA);R(910,425,1055,710,1,2.2,PLA);R(86,430,900,456,1,1.6,PLA);R(86,468,900,708,1,1.4,PLA);
  put(g,pl(pq([[24,470],[46,492],[80,492],[80,427],[24,427]]),1,PLA,.2),0,0,3.2);put(g,pl(pq([[912,465],[985,462],[1052,440],[1052,427],[912,427]]),1,PLA,.2),0,0,3.2);
  R(130,472,852,660,2.2,3.4,PLA,1.6);for(const q of [[130,192],[790,856]])R(q[0],470,q[1],538,5,1.6,PLB,1);R(87,470,127,538,2.2,2.4,PLB);R(860,470,898,538,2.2,2.4,PLB);
  const gr=pq([[212,556],[218,540],[240,520],[742,520],[764,540],[772,556],[742,632],[722,650],[258,650],[240,632]]).reverse();put(g,pl(gr,.1,HOLE),0,0,5.7);
  for(let i=0;i<5;i++){const c=546+i*19.5,q=(c-556)/94*32;put(g,bx((540-2*Math.max(0,q))/2/Q,.95,.5,PLA),x(492),y(c),5.8)}for(const c of [274,382,490,597,704])put(g,bx(1.1,(c<300||c>690?110:130)/2/Q,.35,PLA),x(c),y(585),5.8);
  put(g,pl(pq([[102,658],[122,672],[330,674],[400,690],[490,694],[590,690],[650,674],[860,672],[878,658],[878,706],[102,706]]).reverse(),1.4,PLA,.2),0,0,2.2);for(let i=0;i<7;i++)put(g,bx(3.4,2.6,.1,HOLE),x(368+41*i),y(676),2.45);
  {const m=k.mat('#6f6a62',{metalness:.9,roughness:.35});for(let i=0;i<4;i++)put(g,bx(.5,2,.6,m),x(478+9*i),y(441),2.6)}
  put(BY,g,X,Y,.2);k.part('bay'+(n+1),g);
  const l=G();l.add(cy(8.2,.6,HOLE));put(l,cy(5.8,2.2,NI,{top:5.6}));put(l,rg(3.6,2.7,.3,HOLE),0,0,2.2);put(l,bx(1.6,2.2,.14,HOLE),0,-3.4,2.3);put(l,cy(2.4,.5,CHR),0,0,2.2);put(l,bx(5.2,.7,.1,HOLE),0,.1,2.28);put(BY,l,ox(985),oy(552+297*n),3.4);k.part('lock',l);
  const w=G();w.add(rb(56/2/Q,58/2/Q,.4,.8,PLB,.1));put(w,rb(42/2/Q,44/2/Q,.4,.5,PLA,.1),0,0,.3);put(BY,w,ox(1014),oy(650+297*n),3.4);
  const d=G(),o=flat(new T.BoxGeometry(u(34/2/Q),u(12/2/Q),u(.5)),ink('#4f8a68'));d.add(o);put(BY,d,ox(943),oy(672+297*n),3.6);k.part('bay'+(n+1),d);
  at(BY,0,0,18,10,3.5,2*Q,985,645+297*n,c=>{c.save();c.translate(944,634+297*n);for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.fillRect(-1.5,10,3,8)}c.beginPath();c.arc(0,0,7,0,7);c.lineWidth=2.5;c.stroke();c.restore()},'#3f4449',12)}
 for(const q of [86,1060]){const g=G();g.add(rb(178/2/Q,140/2/Q,3,.6,PLB,.2));phil(g,0,1,2.5,3,BLK);put(BY,g,ox(q),oy(1096),.1);k.part('door',g)}
 /* ---------- door: hinges at the bottom, opens forward (the open photo) ---------- */
 {const hy=fy(676),pv=G(),D=G(),X=0,yy=p=>fy(p)-hy,o=poly([[964,683],[964,72],[1585,72],[1585,683]],fx,yy).reverse();
  const tz=[0,1,2,3,4,5].map(i=>{const y=321+51.1*i;return poly([[1037,y],[1512,y],[1535,y+26.5],[1015,y+26.5]],fx,yy).reverse()});
  put(D,P.holed(P.shape(o),tz,2.4,SIL,.4),0,0,-2);put(D,rb(fx(1585)-fx(964)-1,174.8,8.4,.8,SIL,.2),(fx(964)+fx(1585))/2,yy(377.5),-13.6);for(const x of [1132,1412])put(D,cy(2.2,4,NI),fx(x),yy(600),-17.4);
  for(let i=0;i<6;i++){const y=321+51.1*i,b=k.mat('#c3c6c8',{metalness:.3,roughness:.4});put(D,bx(538/Q,28/Q,.3,b),fx(1275),yy(y+13.2),-5.2);for(let j=0;j<27;j++)put(D,bx(7.2/Q,18/Q,.14,HOLE),fx(1050+17.35*j),yy(y+10),-4.85);for(let j=0;j<27;j++)put(D,bx(7.2/Q,10/Q,.14,HOLE),fx(1050+17.35*j),yy(y+10),-13.75)}
  for(let i=0;i<10;i++)put(D,rb(27/Q,4.6/Q,.2,.5,HOLE),fx(995.5+43.6*i),yy(83),.85);strip(D,980,1428,yy,.45);
  at(D,1275,150,176,16,.95,Q,1275,150,g=>{tx(g,'MULTI-FORMAT VIDEO PRESENTER',1283,154,13,{i:1,b:700,w:232});tx(g,'PR-1000HD',1481,148,25,{b:800,w:142})},'#26282b',11);
  D.position.set(0,0,u(1));const z0=u(-2);pv.add(D);D.position.z=u(1);pv.position.set(0,u(hy),z0);F.add(pv);k.part('door',D);k.screens.push(S=>{pv.rotation.x=S.door?Math.PI/2:0;pv.position.z=S.door?u(-6):z0})}
 /* ---------- rear ---------- */
 sheet(B,428,176,-1.5,Q,840,308.5,g=>{const C='#17191b',t=(s,x,y,h,o)=>tx(g,s,x,y,h,{f:'Barlow',b:500,...o}),hd=(s,x0,y0,x1,y1,h=11)=>{box(g,x0,y0,x1,y1,4,0,1.4);box(g,x0,y0,x1,y0+h,2,1);tx(g,s,(x0+x1)/2,y0+h/2+.4,8.4,{f:'Barlow',b:700,c:'#e7ebed'})};
  hd('AUDIO OUTPUT',157,49,492,171);hd('CONTROL',497,49,622,171);hd('LAN',627,49,710,171);hd('USB',715,49,798,171);hd('i.LINK',803,49,879,171);hd('RGB OUTPUT',884,49,1125,171);hd('MIDI',158,179,348,302);hd('DISPLAY OUT',1465,387,1540,555);
  t('RS-232C',559,85,10,{w:44});t('HDV/DV',840,86,10,{w:44});t('DVI-I',971,86,10,{w:25});t('ANALOG',1099,112,8,{w:36});t('DIGITAL',1097,122,8,{w:33});ln(g,1.4,1041,143,1066,143);ln(g,1.2,1080,109,1077,109,1077,132);ln(g,1.2,1084,122,1084,132);t('R',244,158,10);t('L',332,158,10);t('L',418,110,10);t('R',418,158,10);t('OUT',207,287,10,{w:23});t('IN',299,287,10,{w:11});t('AC IN',577,587,10,{w:32});isign(g,863,140,18);
  g.lineWidth=1.3;for(const r of [16,12]){g.beginPath();g.arc(196,97,r,0,7);g.stroke()}for(const [x,y,n] of [[190,97,'1'],[202,97,'2'],[196,104,'3']]){g.beginPath();g.arc(x,y,2,0,7);g.stroke();t(n,x,y-6,5)}ln(g,1.2,180,97,188,97);ln(g,1.2,204,97,213,97);ln(g,1.2,196,106,196,113);t('GND',171,97,6.5,{w:16});t('HOT',222,97,6.5,{w:15});t('COLD',196,117,6.5,{w:20});
  /* warning print */
  const tri=(x,s)=>{g.beginPath();g.moveTo(x,195);g.lineTo(x+20,230);g.lineTo(x-20,230);g.closePath();g.fill();tx(g,s,x,217,18,{f:'Barlow',b:700,c:'#e0e5e8'})};tri(1090,'ϟ');tri(1301,'!');box(g,1124,195,1267,230,1,0,1.4);g.fillRect(1124,195,143,14);t('CAUTION',1195,202,10,{w:62,b:700,c:'#e7ebed'});t('RISK OF ELECTRIC SHOCK',1195,216,7,{w:122});t('DO NOT OPEN',1195,225,7,{w:62});
  for(const [y,a,h] of [[234,'注 意',30],[268,'警 告',42]]){box(g,1070,y,1320,y+h,1,0,1.4);g.fillRect(1070,y,250,14);t(a,1195,y+7,11,{b:700,c:'#e7ebed'})}t('感電の恐れがあります キャビネットをあけないでください',1195,256,9,{w:244});t('为了避免触电，请勿自行拆开机壳，内部无用户自行维修的',1195,291,8,{w:244});t('机件。请交乐兰公司指定维修点进行维修事宜。',1171,303,8,{w:200});
  const L=(s,y,w,h=7)=>t(s,1070,y,h,{a:'left',w});L('ATTENTION:',324,71,9);t('RISQUE DE CHOC ELECTRIQUE NE PAS OUVRIR',1146,325,6.5,{a:'left',w:175});L('WARNING:',344,61,9);t('TO REDUCE THE RISK OF FIRE OR ELECTRIC',1136,345,7,{a:'left',w:185});L('SHOCK, DO NOT EXPOSE THIS APPLIANCE TO RAIN OR MOISTURE.',356,251);L('THIS CLASS A DIGITAL APPARATUS MEETS ALL REQUIREMENTS OF',373,250);L('THE CANADIAN INTERFERENCE-CAUSING EQUIPMENT',382,196);L('REGULATIONS.',391,59);L('CET APPAREIL NUMÉRIQUE DE LA CLASSE B RESPECTE TOUTES',403,250);L('LES EXIGENCES DU RÈGLEMENT SUR LE MATÉRIEL',412,210);L('BROUILLEUR DU CANADA.',421,107);
  ln(g,1.2,1080,579,1267,579);ln(g,1.2,1173,527,1173,579)},'#1b1d1f',9);
 const pin=[[-4.6,1.4],[4.6,1.4],[0,-2.8]].map(([x,y])=>[x*.98,y]);
 {for(const x of [273,361]){const g=xlr(1,pin,11.2);part(B,'xlr',g,bX(x),bY(116.5),-1.6)}for(const [x,y] of [[239,82],[309,152],[327,82],[397,152],[464,115]])phil(B,bX(x),bY(y),2.9,-1.6,BLK);
  part(B,'rca',rca('#d5d8d8'),bX(438),bY(89),-1.6);part(B,'rca',rca('#a30d16'),bX(438),bY(139),-1.6)}
 const nut=(g,x)=>{put(g,cy(2.5,3,NI,{}),x,0,0);put(g,cy(1.4,.1,HOLE),x,0,3)};
 {const g=P.de9();part(B,'rs',g,bX(559),bY(140),-1.6)}
 {const g=P.rj45(0);part(B,'lan',g,bX(668),bY(138),-1.6)}
 part(B,'usbr',usb2(),bX(756.5),bY(134),-1.6);{const g=fw();part(B,'linkr',g,bX(840),bY(138),-1.6)}
 const DS=(w,h,r,c)=>{const a=w/2,b=h/2;return [[-a,b-r],[-a+r,b],[a-r,b],[a,b-r],[a-c*.4,-b+r],[a-c*.4-r,-b],[-a+c*.4+r,-b],[-a+c*.4,-b+r]].reverse()};
 const dvi=()=>{const g=G(),w=25;g.add(P.holed(P.shape(P.rr(27,9.8,1.2)),[P.rr(25.2,8,1.4).reverse()],1,CHR,.2));put(g,P.holed(P.shape(DS(w,8.4,.9,1.6)),[DS(w-1,7.4,.9,1.5).reverse()],4.6,CHR,.2),0,0,.6);g.add(pl(DS(w-.7,7.6,.9,1.5),4.6,k.mat('#c9c9c2',{roughness:.5,metalness:0})));for(let r=0;r<3;r++)for(let c=0;c<8;c++)put(g,bx(1.15,1.15,.1,HOLE),-10.2+1.95*c,2-2*r,4.6);put(g,bx(4.6,.5,.1,HOLE),8.4,0,4.6);for(const [a,b] of [[-1,1.3],[1,1.3],[-1,-1.3],[1,-1.3]])put(g,bx(1.05,1.05,.1,HOLE),8.4+a,b,4.6);nut(g,-17);nut(g,17);return g};
 part(B,'rgb',dvi(),bX(972),bY(145),-1.6);{const g=dvi();g.rotation.z=-Math.PI/2;part(B,'disp',g,bX(1503),bY(480),-1.6)}
 {const g=G();g.add(rb(6.4,4.2,.5,.3,BLK));put(g,rb(3,3.4,2.6,.3,GLOSS,.2),1.4,0,.4);part(B,'adsw',g,bX(1080),bY(143),-1.6)}
 for(const [id,x] of [['mout',207],['min',298]]){const g=G();g.add(rg(8,6.7,1.6,GLOSS));g.add(cy(6.8,.3,k.mat('#17181a',{roughness:.6})));put(g,bx(3,1.8,.1,HOLE),0,5.6,.4);for(let i=0;i<5;i++){const a=(180+45*i)*Math.PI/180;put(g,cy(1,.12,HOLE),Math.cos(a)*4.1,Math.sin(a)*4.1,.3);put(g,cy(.55,.1,NI),Math.cos(a)*4.1,Math.sin(a)*4.1,.42)}part(B,id,g,bX(x),bY(249),-1.6);phil(B,bX(x),bY(205),2.9,-1.6,BLK)}
 /* power supply */
 const out=poly([[157,322],[162,318],[602,318],[606,344],[630,346],[637,354],[637,566],[628,574],[517,576],[509,596],[500,602],[164,602],[157,596]],bX,bY).reverse();
 put(B,pl(out,1.2,PLB,.2),0,0,-1.6);
 {const g=G(),c=[300,462],o=P.rr(290/Q,278/Q,3,bX(304)-bX(300),bY(461)-bY(462));g.add(cy(37,.1,HOLE));
  for(let i=0;i<7;i++){const b=bx(24,11,.5,k.mat('#25282b',{roughness:.5}));b.rotation.x=.5;const h=G();put(h,b,20,0,1);h.rotation.z=i/7*Math.PI*2;g.add(h)}put(g,cy(15.6,1.2,k.mat('#2f7f72',{roughness:.5})),0,0,.6);
  const corner=P.holed(P.shape(o),[P.rr(72,72,35.6).reverse()],2.4,PLA,.2);put(g,corner,0,0,.2);for(const r of [35.6,30.6,23,15])put(g,rg(r+1.1,r-1.1,1.8,PLA),0,0,1.6);for(const q of [0,1])put(g,bx(q?72:2.4,q?2.4:72,1.2,PLA),0,0,1.8);
  put(g,tube([[4,-13,.8],[9,-24,1],[17,-37,1.2]],.7,k.mat('#c7a93c',{roughness:.6})),0,0,0);put(g,tube([[7,-13,.8],[12,-24,1],[21,-37,1.2]],.7,k.mat('#a9202c',{roughness:.6})),0,0,0);put(g,tube([[5.6,-13,.9],[10.5,-24,1.1],[19,-37,1.3]],.7,BLK),0,0,0);
  put(B,g,bX(300),bY(462),-.4);k.part('fan',g)}
 put(B,rb(158/Q,72/Q,.8,.6,PLA,.1),bX(526),bY(354),-.4);for(const x of [459,592])phil(B,bX(x),bY(369),2.7,.4,BLK);phil(B,bX(459),bY(440),2.9,-.3,BLK);
 {const g=G();g.add(fr2(118/Q,72/Q,4,2,2));const r=G();r.add(rb(51/Q,40/Q,3.4,.8,GLOSS,.5));sheet(r,15,11,3.46,Q,540,441,c=>{c.lineWidth=2.6;c.beginPath();c.arc(526,440,5.5,0,7);c.stroke();c.fillRect(550,432,2.6,16)},'#e9ecee',20);put(g,H(74/Q,52/Q),0,0,.2);put(g,r,2/Q,0,.4);put(B,g,bX(533),bY(440),-.3);k.part('psw',g);k.screens.push(S=>{r.rotation.y=S.sw===0?-.16:.16})}
 function fr2(w,h,d,t,r){return P.holed(P.shape(P.rr(w,h,r)),[P.rr(w-t*2,h-t*2,r*.6).reverse()],d,PLA,.2)}
 {const g=G(),o=poly([[498,490],[584,490],[588,496],[588,540],[572,556],[510,556],[494,540],[494,496]],x=>(x-541)/Q,y=>(520-y)/Q).reverse();g.add(P.holed(P.shape(o.map(p=>[p[0]*1.12,p[1]*1.14])),[o.slice().reverse()],3.2,PLA,.2));g.add(pl(o,.2,HOLE));for(const [x,y] of [[-7,5],[7,5],[0,-1.5]]){put(g,bx(2,6,2.4,NI),x,y,.2)}part(B,'ac',g,bX(541),bY(521),-.4);
  const c=G();for(const x of [467,610]){put(c,cy(3,2.6,NI,{top:2.4}),bX(x)-bX(541),0,1)}const w=k.mat('#1c1e21',{roughness:.5});for(const q of [-1,1])put(c,tube([[q*19,-.3,3.4],[q*17,.4,4.4],[q*16.6,-9,5],[q*17.4,-17,5.2],[q*14.4,-18.6,5.2],[q*11.6,-16,5.2],[q*11,-11,5.2],[q*8,-9.8,5.2],[0,-9.8,5.2]],.95,w),0,0,0);put(B,c,bX(539),bY(520),-.4);k.part('clamp',c)}
 {const g=G();for(let r=0;r<10;r++)for(let c=0;c<10;c++){if((r==0||r==9)&&(c==0||c==9))continue;if(r>2&&r<7&&c>2&&c<7)continue;put(g,bx(18.4/Q,18.4/Q,.12,HOLE),bX(714+27.3*c)-bX(836),bY(320.5+27.2*r)-bY(443),0)}put(B,g,bX(836),bY(443),-1.55);k.part('vent',g);for(const x of [710,962])for(const y of [318,569])phil(B,bX(x),bY(y),5,-1.6,BLK)}
 {const g=G();g.add(rb(47/Q,146/Q,1.8,.8,k.mat('#8f999e',{metalness:.4,roughness:.45}),.35));phil(g,0,bY(231)-bY(288),2.8,1.4);phil(g,0,bY(347)-bY(288),2.8,1.4);part(B,'cover',g,bX(1505),bY(288),-1.6)}
 A.done()}
