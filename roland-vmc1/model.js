/* EDIROL VMC-1 in 3D, millimetres, scale 1/22. Case 218 mm wide, 42.2 mm high and 152 mm deep.
   Places: straight drawings on pages 8, 10 and 11 of the Owner's Manual (218 mm = printed width). Top, left side and shape of the knobs: Roland's photo, straightened with the known places on the front. */
function buildVMC1(k){
 const K=SmallKit(k,1/22),{T,P,u,root,on,dk,HOLE,BLK,CHR,NI,NI2,SCR,col,ink,flat,fc,screw,sheet,tx,box,ln,dot,isign,RCA,lamp,part,rb,cy,bx,rg,pl,put}=K,H=21.1,D=152,N=()=>new T.Group;
 const F=fc('left',0,0,0),B=fc('right',0,0,-D+1),TP=fc('top',0,H,-D/2),BT=fc('bottom',0,-H,-D/2),LS=fc('front',-108.4,0,-D/2),SR=fc('rear',-109,0,0);
 const AL=k.mat('#aeaaa4',{metalness:.55,roughness:.42}),BOX=dk('#151617',.75,.09),f='Barlow',C='"Barlow Semi Condensed"';
 /* plate of brushed metal: top, rounded edge, front, short fold below; the black box sits inside it */
 {const arc=(cx,cy_,r,a0,a1,n=14)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [cx+Math.cos(a)*r,cy_+Math.sin(a)*r]}),Q=Math.PI/2,t=1.2,R1=4.6,R2=2;
  /* local x = depth towards the rear */
  const o=[[D,H],...arc(R1,H-R1,R1,Q,2*Q),...arc(R2,-H+R2,R2,2*Q,3*Q),[15.4,-H],[15.4,-H+t],...arc(R2,-H+R2,R2-t,3*Q,2*Q),...arc(R1,H-R1,R1-t,2*Q,Q),[D,H-t]];put(SR,pl(o,218,AL,0),0,0,0);
  put(SR,pl([...arc(4.6,H-4.6,3.35,2*Q,Q),[D-1,H-1.3],[D-1,-H],[15.5,-H],[15.5,-H+1.3],[1.3,-H+1.3]],216.8,BOX,0),0,0,.6)}
 /* ---------- front, dots of the drawing on page 8 ---------- */
 const fx=p=>(p-951)/8.43,fy=p=>(211-p)/8.43,pf=(id,g,x,y,z=.05,o)=>part(F,id,g,fx(x),fy(y),z,o),W='#ccd5dd';
 sheet(F,217,36,.04,8.43,951,211,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,{c:W,b:600,f,...o}),IK='#17181a',PL='#9fb0bf';g.fillStyle=IK;for(const [a,b] of [[367,517],[535,686],[691,1469]])box(g,a,73,b,362,5,1);
  g.fillStyle=PL;box(g,371,78,513,102,5,1);box(g,539,78,682,102,5,1);t('DV IN',442,90,17,{c:IK,w:66});t('ANALOG IN',610,90,17,{c:IK,w:132});
  g.strokeStyle=g.fillStyle=W;for(const x of [442,610]){ln(g,6,x,106,x,143);g.beginPath();g.moveTo(x-10,141);g.lineTo(x+10,141);g.lineTo(x,154);g.fill()}g.beginPath();g.moveTo(615,125);g.lineTo(633,117);g.lineTo(633,133);g.fill();for(const x of [640,652,664,676])g.fillRect(x-1,117,x==676?15:8,16);
  for(const x of [442,610]){box(g,x-61,155,x+61,206,5,0,2.6);t('ANALOG',x,170,17,{w:98});t('OUT',x,191,17,{w:48})}box(g,549,213,671,242,5,0,2.6);t('DV OUT',610,228,17,{w:92});
  for(const [s,x,y,w] of [['FRAME',762,90,78],['SYNC',762,111,62],['TBC',913,90,44],['3D Y/C (NTSC)',1065,90,170],['AGC',1217,90,47],['BRIGHT',762,194,83],['COLOR',914,194,77],['HUE',1065,194,47],['CONTRAST',1216,194,124],['AUDIO LEVEL',1385,90,155],['CLIP',1385,118,41],['SIG',1385,164,33],['L',1341,192,11],['R',1429,192,14]])t(s,x,y,18,{w});
  for(const x of [762,913,1065,1216])dot(g,x,210,4.4);ln(g,3,1301,104,1301,334);g.fillStyle='#a5a49e';for(const x of [1341,1429]){g.fillRect(x-9,130,18,7);g.fillRect(x-9,141,18,7)}
  t('−',719,346,15);t('+',804,346,15);for(const [a,b,x] of [['MIN','MAX',913],['PUR','GRN',1065],['MIN','MAX',1216],['MIN','MAX',1385]]){t(a,x-42,346,14,{w:a=='PUR'?37:32});t(b,x+43,346,14,{w:38})}
  const I={c:'#2a2c2e'};t('DV',195,237,17,{...I,w:27});g.fillStyle=I.c;box(g,216,227,235,246,3,1);t('2',225.5,237,13,{c:'#b9b7b0'});t('IN / OUT',206,313,17,{...I,w:92});g.fillStyle=I.c;isign(g,157,275,42);
  t('VMC-1',1785,93,30,{...I,w:115,b:500});t('VIDEO OPTIMIZER / MEDIA CONVERTER',1679,120,15,{...I,w:374,i:1});t('POWER',1608,190,18,{...I,w:82})},'#222');
 const dv4=(w=7.4,h=5.4)=>{const g=N(),o=[[-w/2+1,h/2-1],[w/2-1,h/2-1],[w/2-1,-h/2+2],[w/2-1.7,-h/2+1],[-w/2+1.7,-h/2+1],[-w/2+1,-h/2+2]];g.add(P.holed(P.shape(P.rr(w,h,.8)),[o],1,CHR,.1));g.add(pl(o.map(a=>[a[0]*1.02,a[1]*1.02]).reverse(),.12,HOLE,0));put(g,bx(3.4,.8,.8,BLK),0,.6,.1);for(let i=0;i<4;i++)put(g,bx(.3,.18,.75,P.GOLD),-1.2+.8*i,.1,.1);return g};
 pf('dv2',dv4(),206,274,.05);
 /* square lit buttons */
 const btn=(id,key,x,y,off,lit)=>{const g=N(),c=N();g.add(pl(P.rr(10.2,7,.8),.1,HOLE,0));const m=k.mat(off,{roughness:.45}).clone(),b=k.ext(P.shape(P.rr(8.2,5,.7)),u(1.6),m,u(.7));put(c,b,0,0,.6);g.add(c);pf(id,g,x,y,.05,{press:1,at:[0,0,u(3)]});on.push(L=>{const m=b.material;m.color.copy(col(L[key]?lit:off));m.emissive.copy(col(L[key]?lit:'#000000'));m.emissiveIntensity=L[key]?.5:0})};
 btn('dvin','dv',442,279,'#2a2c2e','#0b7a1c');btn('anin','an',610,279,'#2a2c2e','#b80802');for(const [id,x] of [['tbc',914],['yc',1065],['agc',1216]])btn(id,id,x,139,'#77766f','#c04e00');
 k.part('fs',lamp(F,fx(762),fy(140),1.55,'#16283c',L=>L.fs&&'#2f9dff',.05));for(const x of [1341,1429]){k.part('lev',lamp(F,fx(x),fy(117),1.55,'#4a0c10',L=>L.cp&&'#ff2a24',.05));k.part('lev',lamp(F,fx(x),fy(163),1.55,'#143518',L=>L.sg&&'#6be030',.05))}
 /* knobs: lit red ring, grey ribbed skirt that narrows, black cap, raised pointer */
 const GR=dk('#2b2e30',.75,.05),GP=k.mat('#8d9498',{roughness:.5}),CAP=dk('#101112',.45,.14);
 for(const [id,x] of [['bright',762],['color',913],['hue',1065],['contrast',1216],['level',1385]]){const g=N(),kn=N(),rm=new T.MeshBasicMaterial({color:col('#4a1215'),toneMapped:false});
  g.add(rg(7.1,6.6,.7,NI2));const r=new T.Mesh(new T.RingGeometry(u(4.8),u(6.65),48),rm);r.userData.ink=1;put(g,r,0,0,.25);put(g,cy(5,.2,HOLE),0,0,.05);
  kn.add(cy(5.1,11.6,GR,{top:4.05}));for(let i=0;i<20;i++){const a=i/20*Math.PI*2,q=bx(.55,.7,11.7,GR);const h=N();q.rotation.x=.088;put(h,q,0,4.6,5.85);h.rotation.z=a;kn.add(h)}put(kn,cy(4.2,.5,GP),0,0,11.4);put(kn,cy(3.55,.9,CAP,{top:3.1}),0,0,11.9);put(kn,bx(.95,4.6,1.1,GP),0,2.3,12.6);put(g,kn,0,0,.3);
  pf(id,g,x,279,.05,{turn:1,at:[0,0,u(13)]});on.push((L,S)=>{kn.rotation.z=-(((S.k||{})[id]??50)-50)*3*Math.PI/180;rm.color.copy(col(L.kn?'#e01522':'#4a1215'))})}
 /* power rocker */
 {const g=N(),c=N();g.add(pl(P.rr(10.9,16,2),.12,HOLE,0));c.add(k.ext(P.shape(P.rr(8.6,13.6,1.4)),u(1.6),BLK,u(.6)));for(const x of [-2.8,0,2.8])for(const y of [-3,0,3])put(c,cy(.42,.3,dk('#050505',.7,.05)),x,y,2.15);put(g,c,0,0,.7);pf('power',g,1608,279,.05,{press:1,at:[0,0,u(3)]});on.push((L,S)=>{c.rotation.x=S.pw===0?-.07:.07})}
 /* ---------- rear, dots of the drawing on page 10 ---------- */
 const rx=p=>(p-947.5)/8.344,ry=p=>(205-p)/8.344,pr=(id,g,x,y,z=.05,o)=>part(B,id,g,rx(x),ry(y),z,o);
 sheet(B,216,40,.05,8.344,947.5,205,g=>{const c='#c4c9cc',BG='#1d1e1f',t=(s,x,y,h,o)=>tx(g,s,x,y,h,{c,f,b:600,...o});g.fillStyle=g.strokeStyle=c;
  t('DC IN',293,68,14,{w:70});ln(g,2.6,257,130,332,130);for(const x of [249,341]){g.beginPath();g.arc(x,130,9.5,0,7);g.save();g.fillStyle=BG;g.fill();g.restore();g.lineWidth=2.4;g.stroke();ln(g,2.4,x-6,130,x+6,130)}ln(g,2.4,249,124,249,136);g.beginPath();g.arc(294,130,9,.7,5.6);g.stroke();dot(g,294,130,4.5);t('USE ROLAND',294,160,13,{w:142});t('PSB-1U',294,180,13,{w:73});t('ADAPTOR ONLY',294,200,13,{w:170});
  box(g,557,58,1138,352,8,0,2.6);ln(g,2.6,557,80,1138,80);ln(g,2.6,847,80,847,352);t('ANALOG OUTPUT',849,70,13,{w:218});box(g,1157,58,1439,352,8,0,2.6);box(g,1157,58,1439,80,[8,8,0,0],1);t('ANALOG INPUT',1307,70,13,{w:194,c:BG});box(g,1510,58,1650,352,8,0,2.6);box(g,1510,58,1650,105,[8,8,0,0],1);t('DV',1580,70,13,{w:32,c:BG});g.strokeStyle=BG;box(g,1513,82,1567,101,4,0,2.2);t('IN',1540,92,13,{c:BG,w:22});ln(g,2.4,1572,102,1588,80);g.fillStyle=BG;box(g,1590,82,1646,101,4,1);t('OUT',1618,92,13,{w:48});g.fillStyle=g.strokeStyle=c;
  for(const x of [622,922,1222]){t('VIDEO',x,93,14,{w:72});t('AUDIO-L',x+160,93,14,{w:97});t('S-VIDEO',x,332,14,{w:96});t('AUDIO-R',x+159,333,14,{w:100});g.beginPath();g.moveTo(x-10,212);g.lineTo(x+10,212);g.lineTo(x,221);g.fill()}for(const [n,x] of [['2',697],['1',997]]){box(g,x-13,85,x+13,110,4,1);t(n,x,98,14,{c:BG})}
  t('DV',1572,217,14,{w:31});box(g,1597,204,1623,230,4,1);t('1',1610,217,14,{c:BG});t('IN/OUT',1580,333,14,{w:84});isign(g,1534,269,40);
  box(g,1705,125,1740,157,2,1);g.lineWidth=5;g.beginPath();g.arc(1722.5,122,9,Math.PI,0);g.stroke();ln(g,5,1713.5,121,1713.5,128);ln(g,5,1731.5,121,1731.5,128);t('K',1722.5,143,19,{c:BG,b:700});
  ln(g,2.6,422,270,404,270,404,297);ln(g,2.6,388,297,420,297);for(const x of [391,405,419])ln(g,2.6,x,297,x-6,310)},'#c4c9cc');
 const DS=dk('#44474a',.4,.25),sv=()=>{const g=N();g.add(cy(5.6,.6,BLK));put(g,rg(5.35,4.75,1.2,NI2),0,0,.3);put(g,cy(4.7,.1,HOLE),0,0,.6);put(g,cy(3.9,.8,dk('#3a3b3d',.7,.06)),0,0,.6);for(const [x,y] of [[-2,1.2],[2,1.2],[-2.5,-.6],[2.5,-.6]])put(g,cy(.55,.12,HOLE),x,y,1.4);put(g,bx(1.4,1.7,.14,HOLE),0,3.6,1.4);put(g,bx(2.5,1,.14,HOLE),0,-2.3,1.4);for(const q of [-1,1])put(g,bx(1,1,.14,HOLE),q*2.9,-2.7,1.4);return g};
 for(const [id,x] of [['out2',622],['out1',922],['ain',1222]]){pr(id,RCA('#c98a00'),x,157);pr(id,RCA('#d2d0c8'),x+150,157);pr(id,RCA('#b01410'),x+150,271);pr(id,sv(),x,271);for(const q of [58,208])screw(B,rx(x+q),ry(214),2.9,.05,DS)}
 {const g=N();g.add(bx(9.2,11,1.1,BLK));put(g,rg(4,3.2,.9,dk('#0a0b0c',.5,.1)),0,.9,1.1);put(g,cy(3.2,.1,HOLE),0,.9,1.1);put(g,cy(1,2.4,NI),0,.9,1.1);pr('dc',g,296,279)}
 {const g=N();g.add(cy(3.9,.7,NI));put(g,cy(3.4,1.6,NI,{top:2.7}),0,0,.7);for(const w of [[3.2,.7],[.7,3.2]])put(g,bx(w[0],w[1],.1,HOLE),0,0,2.28);pr('gnd',g,455,270)}
 pr('dv1',dv4(7,4.8),1581,266);{const g=N();g.add(rb(3,6.9,.12,1.45,HOLE,0));pr('lock',g,1723,255)}
 /* ---------- top, dots of the straightened photo; its depth is 159 mm there, so it is pressed to 152 mm ---------- */
 const Z=.956,tX=p=>(p-872)/8,tY=p=>(554.5-p*Z)/8;
 sheet(TP,216,151,.05,8,872,554.5,g=>{g.scale(1,Z);const c='#55595c',t=(s,x,y,h,w,o)=>tx(g,s,x,y,h,{c,f:C,b:600,w,...o}),LG='#a5a39c',R=(x,y,q=15)=>{g.lineWidth=2.6;for(const r of [q+4,q-4]){g.beginPath();g.arc(x,y,r,0,7);g.stroke()}},SVs=(x,y)=>{g.lineWidth=2.6;g.beginPath();g.arc(x,y,21,0,7);g.stroke();g.lineWidth=2;g.beginPath();g.arc(x,y,16,0,7);g.stroke();for(const [a,b] of [[-6,-5],[6,-5],[-8,3],[8,3]])dot(g,x+a,y+b,2.3);g.fillRect(x-3,y+7,6,4)},O=(x,y)=>{g.lineWidth=2.6;g.beginPath();g.arc(x,y,10,0,7);g.stroke()},hz=(x0,x1,y)=>{for(const d of [-4,4])ln(g,2.2,x0,y+d,x1,y+d)},vt=(y0,y1,x)=>{for(const d of [-4,4])ln(g,2.2,x+d,y0,x+d,y1)},Bx=(a,b,c1,d)=>box(g,a,b,c1,d,1,0,2.6),Kn=(x,y)=>{g.lineWidth=2.6;g.beginPath();g.arc(x,y,19,0,7);g.stroke();ln(g,2.6,x-10,y+20,x+11,y-20)};
  g.fillStyle=g.strokeStyle=c;
  /* names of the rear sockets along the rear edge */
  box(g,210,-39,263,-15,1,0,2.2);t('IN',237,-27,14,22);ln(g,2.6,268,-14,282,-40);box(g,288,-40,341,-14,1,1);t('OUT',315,-27,14,40,{c:LG});box(g,210,-10,341,15,1,0,2.2);t('DV',276,2,14,28);box(g,424,-11,683,14,1,0,2.2);t('ANALOG INPUT',553,1,15,176);box(g,702,-12,1262,13,1,1);t('ANALOG OUTPUT',980,1,15,204,{c:LG});for(const [n,x] of [['1',837],['2',1127]]){box(g,x-13,-50,x+13,-24,2,1);t(n,x,-37,15,8,{c:LG})}t('DC IN',1514,3,15,66);
  ['THIS DEVICE COMPLIES WITH PART 15 OF THE FCC RULES. OPERATION IS|582','SUBJECT TO THE FOLLOWING TWO CONDITIONS:|393','(1) THIS DEVICE MAY NOT CAUSE HARMFUL INTERFERENCE, AND|518','(2) THIS DEVICE MUST ACCEPT ANY INTERFERENCE RECEIVED, INCLUDING|596','INTERFERENCE THAT MAY CAUSE UNDESIRED OPERATION.|478'].forEach((s,i)=>{const q=s.split('|');t(q[0],208,44+21.3*i,13,+q[1],{a:'left',b:600})});ln(g,2.4,818,34,818,134);
  ['THIS CLASS B DIGITAL APPARATUS MEETS ALL REQUIREMENTS OF THE|578','CANADIAN INTERFERENCE-CAUSING EQUIPMENT REGULATIONS.|520','CET APPAREIL NUMERIQUE DE LA CLASSE B RESPECTE TOUTES LES|554','EXIGENCES DU REGLEMENT SUR LE MATERIEL BROUILLEUR DU CANADA.|592'].forEach((s,i)=>{const q=s.split('|');t(q[0],834,44+[0,21,45,66][i],13,+q[1],{a:'left',b:600})});
  /* analog input */
  Bx(139,449,377,473);t('ANALOG INPUT',257,461,16,176);t('VIDEO',191,511,14,60);R(257,511);hz(276,350,511);O(361,511);t('S-VIDEO',182,577,14,78);SVs(257,577);hz(278,350,577);O(361,577);ln(g,2.6,370,519,400,540);O(409,545);hz(420,445,545);t('L',218,685,14,8);t('AUDIO',191,726,14,62);t('R',217,765,14,10);R(257,685);R(257,765);ln(g,2.4,276,685,313,685,313,765,276,765);hz(313,342,726);Kn(361,726);t('INPUT',361,667,14,58);t('LEVEL',361,687,14,60);hz(380,445,726);
  for(const [a,b,c1,d,s,w] of [[446,516,501,574,'AGC',42],[518,516,573,574,'A/D',36],[446,697,501,754,'A/D',36],[1237,549,1294,607,'D/A',36],[1236,664,1292,722,'D/A',36]]){Bx(a,b,c1,d);t(s,(a+c1)/2,(b+d)/2,15,w)}hz(501,518,545);hz(573,589,545);
  Bx(589,516,748,574);t('TBC',602,527,14,38,{a:'left'});t('FRAME SYNC',602,545,14,134,{a:'left'});t('3D Y/C',602,562,14,66,{a:'left'});for(const [s,x,y,kx,ex,w] of [['BRIGHT',573,367,573,606,66],['COLOR',637,392,637,650,62],['HUE',701,367,701,689,36],['CONTRAST',765,392,765,734,100]]){t(s,x,y,15,w);Kn(kx,434);ln(g,2.4,kx,454,kx,474,ex,474,ex,516)}
  hz(748,761,545);O(771,545);hz(782,798,545);Bx(798,516,894,574);t('DV',846,538,14,28);t('ENCODE',846,554,14,82);vt(555,606,771);hz(767,1153,610);O(1163,610);hz(894,913,545);vt(497,549,913);O(913,487);ln(g,2.4,909,478,886,446);O(881,436);
  /* DV block */
  box(g,887,238,959,262,1,0,2.2);t('IN',923,250,15,20);ln(g,2.6,964,262,978,238);box(g,984,238,1055,262,1,1);t('OUT',1019,250,15,44,{c:LG});Bx(884,268,1059,294);t('DV',971,281,16,30);for(const [n,x] of [['1',895],['2',1047]]){box(g,x-12,299,x+12,322,2,1);t(n,x,311,15,8,{c:LG});Bx(x-22,332,x+22,370);box(g,x-15,338,x+15,364,3,0,2.2);g.fillRect(x-9,348,18,6)}
  vt(370,426,884);O(946,436);O(993,436);O(1058,436);vt(370,410,906);hz(902,997,409);vt(405,426,993);vt(370,384,1037);hz(942,1041,386);vt(382,426,946);vt(370,426,1058);ln(g,2.4,998,446,1021,477);O(1026,487);vt(497,549,1026);hz(1022,1045,545);
  Bx(1045,516,1141,574);t('DV',1093,538,14,28);t('DECODE',1093,554,14,82);hz(1141,1153,545);O(1163,545);ln(g,2.4,1093,574,1093,660,1153,660);O(1163,660);ln(g,2.4,845,574,845,726);dot(g,845,726,6);hz(501,1153,726);O(1163,726);ln(g,2.6,1171,603,1203,583);O(1212,578);hz(1223,1237,578);ln(g,2.6,1171,719,1203,698);O(1212,693);hz(1223,1236,693);
  /* outputs */
  for(const [n,y0,Y,s] of [['1',217,[269,335,402,444,485],0],['2',898,[634,700,765,807,847],-6]]){g.fillStyle=c;box(g,1341+(s?-8:0),y0-14,1616+(s?-10:0),y0+13,1,1);t('ANALOG OUTPUT '+n,1478+(s?-9:0),y0,17,222,{c:LG});R(1477+s,Y[0]);SVs(1477+s,Y[1]);R(1475+s,Y[2]);R(1474+s,Y[4]);for(const [q,i,w] of [['VIDEO',0,62],['S-VIDEO',1,80],['L',2,8],['AUDIO',3,62],['R',4,11]])t(q,1518+s,Y[i],14,w,{a:'left'})}
  hz(1294,1366,567);O(1376,567);hz(1294,1397,592);O(1407,592);vt(265,557,1379);hz(1375,1458,269);vt(331,582,1410);hz(1406,1456,335);vt(577,638,1376);hz(1372,1452,634);vt(602,704,1407);hz(1403,1450,700);
  hz(1292,1318,687);hz(1292,1346,702);ln(g,2.4,1318,765,1318,402,1456,402);ln(g,2.4,1318,765,1450,765);ln(g,2.4,1345,847,1345,485,1454,485);ln(g,2.4,1345,847,1449,847);dot(g,1318,687,6);dot(g,1345,702,6);
  t('VMC-1',1448,1040,62,362,{f,b:500});t('VIDEO OPTIMIZER / MEDIA CONVERTER',1254,1100,28,750,{f,i:1,b:600})},'#55595c',11);
 for(const x of [713,880,1046])for(let i=0;i<6;i++)put(TP,rb(16.6,2,.07,.9,HOLE,0),tX(x),tY(768+32.6*i),0);
 for(const [x,y] of [[55,708],[1710,718],[387,-14],[1385,-14]]){const g=N();g.add(cy(3.1,.35,NI,{top:2.7}));for(const w of [[3.6,.8],[.8,3.6]])put(g,bx(w[0],w[1],.08,HOLE),0,0,.33);g.rotation.z=.5;put(TP,g,tX(x),tY(y),0)}
 /* left side: two rows of ten slots */
 for(let i=0;i<10;i++)for(const [y,h] of [[9.75,13.9],[-8.9,14.4]])put(LS,rb(2.4,h,.08,.4,HOLE,0),-23+4.9*i+8,y,0);
 /* ---------- bottom, dots of the drawing on page 11 ---------- */
 const bX=p=>(p-558.5)/4.6,bY=p=>D/2-(p-71)/4.6;
 {const g=N();g.add(rb(7.8,17.9,.15,.3,HOLE,0));put(g,rb(7.4,17.5,.3,.3,dk('#0c0d0e',.6,.1)),0,0,0);for(let i=0;i<6;i++){const w=N();w.add(bx(6.6,2.3,.12,k.mat('#d8d7d2',{roughness:.6})));const l=bx(2.3,2.3,.8,dk('#060607',.5,.12));w.add(l);put(g,w,0,7.05-2.82*i,.32);on.push((L,S)=>{l.position.x=u((S.dip||[])[i]?2.1:-2.1)})}part(BT,'dip',g,bX(223),bY(203),.05,{at:[0,0,u(1)]})}
 sheet(BT,216,150,.06,4.6,558.5,71+D/2*4.6,g=>{const c='#c4c7c8',t=(s,x,y,h,o)=>tx(g,s,x,y,h,{c,f,b:600,...o}),l=(s,x,y,w)=>t(s,x,y,8,{a:'left',w});g.fillStyle=g.strokeStyle=c;t('OFF',194,258,8,{w:20});t('ON',250,258,8,{w:15});ln(g,2,212,258,232,258);for(const [a,b] of [[209,216],[235,228]]){g.beginPath();g.moveTo(a,258);g.lineTo(b,254);g.lineTo(b,262);g.fill()}
  box(g,185,272,446,368,0,0,1.2);for(let i=1;i<7;i++)ln(g,1.2,185,272+13.75*i,446,272+13.75*i);for(const x of [199,307,377])ln(g,1.2,x,272,x,368);t('OFF',341,279,8,{w:20});t('ON',411,279,8,{w:15});
  [['Video Format',62,'NTSC',28,'PAL',20],['NTSC Setup Level',88,'0 IRE',25,'7.5 IRE',33],['Locked Audio Mode',98,'LOCKED',44,'UNLOCKED',60],['Audio Format',66,'48kHz /16bit',60,'32kHz /12bit',60],['Audio Mix Mode',78,'MAIN',26,'MAIN+SUB',54],['Reserved',46]].forEach((r,i)=>{const y=292.5+13.75*i;t(''+(i+1),192,y,8);l(r[0],204,y,r[1]);if(r[2]){l(r[2],312,y,r[3]);l(r[4],381,y,r[5])}});
  l('MODEL',482,287,37);t('VMC-1',555,286,11,{w:48});l('SER. NO.',482,304,43);ln(g,1.2,536,303,536,321);t('Roland Corporation',559,348,9,{w:154,b:500});t('MADE IN JAPAN',597,365,8,{w:81})},'#c4c7c8',16);
 k.part('print',(()=>{const g=N(),o=new T.Mesh(new T.PlaneGeometry(u(150),u(86)),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));g.add(o);put(TP,g,2,16,.03);return g})());
 K.done();
}
