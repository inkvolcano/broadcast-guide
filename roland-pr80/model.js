/* Edirol by Roland PR-80 in 3D. All numbers are millimetres, scale 1/38. Body 360 x 420 x 130 mm (Owner's Manual p. 142).
   Front: measured in the straight drawing on page 8 (5.05 dots per mm at 300 dpi), colours from Roland's photo. Rear: measured in Roland's straight photo (4.65 dots per mm). */
function buildPR80(k){
 const s=1/38,A=SmallKit(k,s),{T,P,u,root,on,col,ink,flat,dk,HOLE,GLOSS,BLK,CHR,NI,NI2,fc,screw,sheet,tx,box,ln,dot,isign,RCA,lamp,part,rb,cy,bx,rg,pl,put}=A;
 const Q=5.05,W=4.65,ZF=210,SIL=k.mat('#92969c',{metalness:.35,roughness:.42}),RIB=k.mat('#a4a8ae',{metalness:.5,roughness:.32}),TOPM=k.mat('#1f2124',{metalness:.12,roughness:.72}),REAR=k.mat('#8b9499',{metalness:.35,roughness:.5}),WARM=k.mat('#8f8e87',{metalness:.35,roughness:.5}),PLA=dk('#17181b',.55,.12),PLB=dk('#0c0d0f',.6,.1);
 const F=fc('left',0,0,ZF),B=fc('right',0,0,-ZF),G=()=>new T.Group,fx=p=>(p-918)/Q,fy=p=>(341.5-p)/Q,bX=p=>(p-840)/W,bY=p=>(302-p)/W,H=(w,h,r=.4)=>rb(w,h,.12,r,HOLE);
 const phil=(f,x,y,r=2.6,z=0,m=NI)=>{const g=G();g.add(cy(r,1.4,m,{top:r*.75}));put(g,bx(r*1.05,r*.26,.12,HOLE),0,0,1.4);put(g,bx(r*.26,r*1.05,.12,HOLE),0,0,1.4);put(f,g,x,y,z);return g};
 const rca=c=>{const g=RCA(c);put(g,rg(3.45,1.72,7.6,dk(c,.45,.12)),0,0,.4);return g};
 /* ---------- case ---------- */
 {const g=rb(357,127.5,398,1.2,TOPM,.5);put(root,g,0,0,-ZF+2);k.part('case',g)}
 put(B,rb(357,127,1.4,1,REAR,.2),0,0,-2.6);put(B,bx(358,1.4,5,TOPM),0,63.6,-5);for(const q of [-1,1])put(B,bx(1.4,127,5,TOPM),q*178.6,0,-5);
 /* ---------- front plate: top part, ribbed band, lower part ---------- */
 const fr=(x0,y0,x1,y1)=>[(x1-x0)/Q,(y1-y0)/Q,fx((x0+x1)/2),fy((y0+y1)/2)],hole=(...a)=>{const [w,h,x,y]=fr(...a);return P.rr(w,h,.8,x,y).reverse()};
 {const g=G(),up=[],x0=-180,x1=180,yt=64.8,yb=fy(278),r=5;for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;up.push([x1-r+Math.cos(a)*r,yt-r+Math.sin(a)*r])}for(let i=0;i<=10;i++){const a=Math.PI/2+i/10*Math.PI/2;up.push([x0+r+Math.cos(a)*r,yt-r+Math.sin(a)*r])}up.push([x0,yb],[x1,yb]);
  put(g,P.holed(P.shape(up),[hole(166,84,834,171),hole(1001,88,1669,277.5)],16,SIL,1.6),0,0,-16);
  const y0=fy(406),y1=fy(669),lo=[[x1,y0],[x0,y0],[x0,y1+1],[x0+1,y1],[x1-1,y1],[x1,y1+1]];put(g,P.holed(P.shape(lo),[hole(512,473,834,618)],16,SIL,1.6),0,0,-16);
  put(g,rb(354,(411-272)/Q,12,.6,k.mat('#5c6066',{metalness:.4,roughness:.5}),.2),0,fy(341.5),-14.5);put(F,g,0,0,0);k.part('case',g)}
 {const g=G();for(let i=0;i<5;i++){const y=295+23.3*i,b=(a,c)=>{const [w,,x]=fr(a,0,c,0);put(g,rb(w,3.9,3.4,1.2,RIB,1.1),x,fy(y),-2.6)};b(9,1002);b(1669,1827)}
  for(let i=0;i<8;i++)for(const y of [353.5,377])put(g,rb(26/Q,13/Q,.3,.3,HOLE),fx(476+50.4*i),fy(y),1);put(F,g,0,0,0);k.part('ribs',g)}
 {const [w,h,x,y]=fr(171,301,367,382);put(F,rb(w,h,2.6,1,PLB,.3),x,y,-1)}
 /* CD-ROM drive */
 {const [w,h,x,y]=fr(166,84,834,171),g=G();g.add(H(w,h));const t=G();t.add(rb(w-1.6,h-1.6,3,.5,PLA,.3));const X=p=>fx(p)-x,Y=p=>fy(p)-y;
  const led=flat(new T.BoxGeometry(u(24/Q),u(10/Q),u(.2)),ink('#8d9296'));put(t,led,X(578),Y(131),3);put(t,cy(.7,.1,HOLE),X(636),Y(141.5),3);
  const e=G();e.add(rb(70/Q,21/Q,1.1,.3,PLB,.2));put(t,e,X(487),Y(126.5),2.7);
  const bed=G();put(bed,bx(128,2,124,k.mat('#2a2c2f',{roughness:.5,metalness:.2})),0,-3.4,-60);const d=cy(60,.3,k.mat('#1b1c1e',{roughness:.6}));d.rotation.x=-Math.PI/2;put(bed,d,0,-2.3,-60);const hb=cy(7.4,1.6,k.mat('#8f9396',{metalness:.6,roughness:.4}));hb.rotation.x=-Math.PI/2;put(bed,hb,0,-2.3,-60);t.add(bed);bed.visible=false;
  g.add(t);put(F,g,x,y,-5);k.part('cd',t);k.part('eject',e);k.screens.push(S=>{bed.visible=!!S.tray;t.position.z=S.tray?u(118):0})}
 /* hard disk bay with its cover */
 {const [w,h,x,y]=fr(1001,88,1669,277.5),g=G();g.add(H(w,h));put(g,rb(w-1,h-1,3,.5,PLA,.3),0,0,.1);put(F,g,x,y,-5.4);k.part('hddbay',g)}
 /* black panel with the sound connections */
 {const [w,h,x,y]=fr(1003,286,1669,399);const g=rb(w,h,3.4,.4,PLB,.2);put(F,g,x,y,-2.6);k.part('case',g);
  const sh=G();sheet(sh,w,h,.86,Q,1336,342.5,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,{f:'Barlow',b:700,...o});g.fillStyle='#d8352f';g.fillRect(1005,336,662,5);g.fillStyle='#e8eaec';t('REALTIME',1123,306,12,{i:1,w:93});t('VIDEO PRESENTER',1123,321,11,{i:1,w:171});t('PR-80',1123,364,25,{b:600,w:156});for(const [a,b] of [['LEVEL',1264],['PHONES',1376],['LEVEL',1487],['MIC IN',1597]])t(a,b,300,9,{w:a=='PHONES'?57:43});ln(g,1.6,1292,300,1340,300);ln(g,1.6,1514,300,1570,300);t('BALANCE',1597,380,8.5,{w:56});for(const x of [1246,1284,1461,1512]){g.beginPath();g.arc(x,371,3,0,7);g.fill()}},'#e8eaec',12);put(F,sh,x,y,0)}
 const knob=()=>{const g=G();g.add(cy(5.6,1,GLOSS));put(g,cy(5.2,9,k.mat('#18191b',{roughness:.5}),{top:4.6}),0,0,.6);for(let i=0;i<20;i++){const a=i/20*Math.PI*2,b=bx(.5,.7,7.6,k.mat('#0c0d0e',{roughness:.6}));b.rotation.z=a;put(g,b,Math.cos(a)*5,Math.sin(a)*5,.8)}put(g,flat(new T.BoxGeometry(u(.7),u(2.4),u(.1)),ink('#e6e8ea')),0,2.6,9.62);return g},jack=()=>{const g=G();g.add(rg(5.8,3.4,2,k.mat('#141517',{roughness:.45})));put(g,rg(3.6,3.1,1.2,NI2));put(g,cy(3.2,.1,HOLE),0,0,.3);return g};
 part(F,'phl',knob(),fx(1264),fy(338.5),.8);part(F,'ph',jack(),fx(1376),fy(338.5),.8);part(F,'micl',knob(),fx(1487),fy(338.5),.8);part(F,'mic',jack(),fx(1597),fy(338.5),.8);
 /* lights, power button */
 {const g=G();sheet(g,40,8,.12,Q,1460,518,g=>{tx(g,'HDD',1416,518,13,{f:'Barlow',w:37});tx(g,'POWER',1502,518,13,{f:'Barlow',w:61})},'#4d5258',14);put(F,g,fx(1460),fy(518),1.6-1.5)}
 for(const [id,x,off,c] of [['lhdd',1416,'#23272a','#eef3e6'],['lpwr',1502,'#4a5a1c','#c4f03a']]){const g=lamp(F,fx(x),fy(550),1.7,off,L=>L[id.slice(1)]&&c,.2);put(g,rg(3.1,1.9,.7,k.mat('#5d6166',{metalness:.5,roughness:.4})),0,0,-.1);k.part(id,g)}
 {const g=G();g.add(rg(12.1,10.6,.9,k.mat('#4c5056',{metalness:.6,roughness:.35})));put(g,cy(10.3,3.4,k.mat('#c8cacc',{metalness:.75,roughness:.26}),{top:9.4}));const m=ink('#9da1a5'),q=flat(new T.TorusGeometry(u(2.3),u(.2),8,28,4.6),m);q.rotation.z=1.98;put(g,q,0,0,3.42);put(g,flat(new T.BoxGeometry(u(.4),u(2.6),u(.12)),m),0,1.5,3.42);part(F,'power',g,fx(1611),fy(550),.1)}
 /* front flap, opens upward (drawing on page 8), with DV 2 and two USB ports */
 const dv4=()=>{const g=G();g.add(P.holed(P.shape(P.rr(7.4,6,.5)),[[[-2.4,1.7],[2.4,1.7],[2.4,-.8],[1.6,-1.7],[-1.6,-1.7],[-2.4,-.8]]],1.1,CHR,.1));g.add(H(6,4.4));put(g,bx(3,.9,.7,BLK),0,.5,.2);for(let i=0;i<4;i++)put(g,bx(.25,.2,.6,P.GOLD),-1.05+.7*i,0,.3);return g};
 const usb1=()=>{const g=G();g.add(rb(13.4,6.4,1,.4,NI,.12));put(g,H(12,5.1),0,0,1);put(g,rb(10.8,1.9,.5,.2,k.mat('#2b2d30')),0,.9,1);for(let i=0;i<4;i++)put(g,bx(1,.25,.5,P.GOLD),-3.7+2.45*i,-.1,1.05);return g};
 {const [w,h,x,y]=fr(512,473,834,618),g=G();g.add(rb(w,h,.4,.6,SIL,.1));sheet(g,w,h,.5,Q,673,545.5,c=>{const t=(s,x,y,o)=>tx(c,s,x,y,11,{f:'Barlow',...o});t('IN/OUT',617,524,{w:52});t('DV 2',617,594,{w:34});t('USB 3',780,532,{w:46});t('USB 4',780,572,{w:46});isign(c,577,556,24);c.lineWidth=2;c.beginPath();c.moveTo(760,552);c.lineTo(792,552);c.stroke();dot(c,790,552,3.4)},'#33373b',14);put(F,g,x,y,-9);
  const d=dv4();part(F,'dv2',d,fx(617),fy(559),-8.7);const b=G();for(const q of [1,-1])put(b,usb1(),0,q*4.3,0);part(F,'usbf',b,fx(700),fy(554),-8.7);
  const pv=G(),D=G();D.add(rb(w-1,h-1,2.6,.8,SIL,.3));put(D,rb(9.8,1.6,.5,.3,k.mat('#6c7076',{metalness:.4,roughness:.5})),w/2-9,-h/2+1.6,2.5);D.position.set(0,u(-h/2),0);pv.add(D);put(F,pv,x,y+h/2,-1.4);k.part('flap',D);k.screens.push(S=>{pv.rotation.x=S.door?-Math.PI/2:0;pv.position.z=S.door?u(2.4):u(-1.4)})}
 /* ---------- rear ---------- */
 sheet(B,357,127,-1.1,W,840,302,g=>{
  /* holes of the power supply */
  g.fillStyle='#17191b';for(let r=0;r<61;r++){const y=70+8.55*r;for(let c=0;c<17;c++){const x=117+16+16*(c-1)+(r%2?8:0);if(x<112||x>366||y>578)continue;const top=150-Math.sqrt(Math.max(0,1-((x-239)/134)**2))*84;if(y<top)continue;if(y>372&&x>152&&x<326)continue;if(Math.hypot(x-231,y-567)<22)continue;g.beginPath();g.arc(x,y,5.1,0,7);g.fill()}}
  /* punched fan openings */
  const X=[625,672,718,764,810,858],Y=[37,82,128,175,220,266];for(let r=0;r<6;r++)for(let c=0;c<6;c++){if((r%5==0)&&(c%5==0))continue;if(r>1&&r<4&&c>1&&c<4)continue;const q=g.createLinearGradient(X[c],Y[r],X[c]+37,Y[r]+37);q.addColorStop(0,'#4b5256');q.addColorStop(1,'#7c868b');g.fillStyle=q;g.fillRect(X[c],Y[r],36,36)}g.fillStyle='#24282a';for(const x of [731,759,787])for(const y of [142,170,198]){g.beginPath();g.arc(x,y,9.5,0,7);g.fill()}
  g.fillStyle=g.strokeStyle='#2a2e31';for(const y of [52,158])ln(g,3,26,y,46,y);for(const y of [52,158])ln(g,3,1631,y,1651,y);g.fillRect(510,192,33,14);for(const y of [157,240]){g.lineWidth=1.4;g.beginPath();g.arc(526,y,24,0,7);g.stroke();g.fillRect(508,y-4,36,8)}
  g.lineWidth=2;g.beginPath();g.roundRect(1024,105,12,11,1);g.stroke();g.beginPath();g.arc(1030,104,4.5,Math.PI,0);g.stroke();g.beginPath();g.roundRect(962,176,14,10,1);g.stroke();g.beginPath();g.arc(958,176,4.5,Math.PI,0);g.stroke();
  /* card labels */
  const t=(s,x,y,h,o)=>tx(g,s,x,y,h,{f:'Barlow',b:700,...o});g.fillRect(1308,58,94,22);g.fillStyle='#e4e8ea';g.fillRect(1402,58,95,22);g.fillStyle='#2a2e31';g.lineWidth=2;g.strokeRect(1497,58,97,22);t('OUTPUT',1355,69,12,{w:66,c:'#eef1f2'});t('INPUT',1545,69,12,{w:50})},'#2a2e31',10);
 for(const [x,y] of [[108,45],[350,45],[231,567]])phil(B,bX(x),bY(y),3.8,-1.2);for(const [x,y] of [[870,57],[641,288],[33,105],[564,303],[1012,303],[1157,130],[1319,40],[1530,40],[1642,103]])phil(B,bX(x),bY(y),3,-1.2,NI2);
 for(const x of [538,1083]){const g=G();g.add(rb(98/W,62/W,.5,2.4,k.mat('#7d868b',{metalness:.35,roughness:.5}),.15));put(g,bx(98/W,2.6,1.6,BLK),0,27/W,.2);phil(g,-.5,0,3.2,.4,NI2);put(B,g,bX(x),bY(42),-1.2)}
 {const g=G();g.add(cy(6.4,.5,REAR));put(g,H(6.4,1.7),0,0,.5);put(g,H(1.7,6.4),0,0,.5);part(B,'screwlock',g,bX(963),bY(110),-1.2)}
 {const g=G();g.add(rb(172/W,182/W,.6,.6,WARM,.1));put(B,g,bX(240),bY(480),-1.2);const i=P.iec();part(B,'ac',i,bX(218),bY(472),-.6);const v=G();v.add(rb(33/W,60/W,.9,.5,k.mat('#8d949a',{metalness:.5,roughness:.4}),.1));put(v,rb(29/W,54/W,.5,.4,dk('#9c111c',.5,.1),.1),0,0,.6);put(v,rb(12/W,16/W,1.6,.3,dk('#c01624',.5,.1),.2),0,-.6,.9);put(v,P.text('115',1.7,{color:'#f0dcdc'}),0,3.6,1.15);part(B,'volt',v,bX(304),bY(471),-.6);for(const y of [393,550])phil(B,bX(304),bY(y),2.8,-.6)}
 /* connector field: a sunken plate with a raised metal cover */
 put(B,rb(742/W,238/W,.4,1,k.mat('#6d7478',{metalness:.35,roughness:.5}),.1),bX(840),bY(452),-1.2);
 {const o=[[675,336],[1207,336],[1207,564],[1003,564],[1003,466],[690,466],[675,452]].map(([x,y])=>[bX(x),bY(y)]).reverse();put(B,pl(o,.9,WARM,.15),0,0,-.8);for(const x of [728,942])phil(B,bX(x),bY(437),2.6,.2)}
 {const g=G();sheet(g,742/W,238/W,.24,W,840,452,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,{f:'Barlow',b:600,...o}),L=(s,x,y)=>t(s,x,y,11,{a:'left'});L('LAN',738,371);L('USB 1',738,396);L('USB 2',738,414);L('RS-232C',755,455);t('DISPLAY OUT',1103,522,12,{w:92});t('1024 x 768',1103,537,11,{w:69});
   const ar=(x,y,d)=>{g.beginPath();if(d=='l'){g.moveTo(x-4,y);g.lineTo(x+4,y-4);g.lineTo(x+4,y+4)}else{g.moveTo(x,y+4);g.lineTo(x-4,y-4);g.lineTo(x+4,y-4)}g.closePath();g.fill()};ar(729,371,'l');ar(729,396,'l');ar(729,414,'l');ar(745,455,'d');ar(1015,528,'l');
   g.lineWidth=2;g.strokeRect(685,357,36,28);g.strokeRect(685,388,36,34);g.fillRect(691,364,24,14);g.fillRect(690,393,26,10);g.fillRect(690,408,26,10);g.strokeRect(1027,518,22,15);ln(g,2,1023,541,1053,541);
   g.beginPath();g.ellipse(538,390,7,10,0,0,7);g.fill();ln(g,1.6,538,380,534,372,541,366);for(const [x,y] of [[624,372],[613,392],[635,392]])g.strokeRect(x-6,y-5,12,9);ln(g,1.6,624,377,624,383,613,383,613,387);ln(g,1.6,624,383,635,383,635,387);for(let r=0;r<3;r++)for(let c=0;c<7;c++)g.fillRect(475+5*c,478+5*r,3.6,3.6);for(const x of [700,932]){g.lineWidth=1.6;g.beginPath();g.roundRect(x-17,470,34,16,3);g.stroke();t('IOIOI',x,478,7)}t('/',959,478,12);g.strokeRect(970,470,22,15);for(const y of [492,533]){ln(g,1.6,581,y+12,581,y-12);dot(g,581,y+12,2.6)}},'#2a2e31',12);put(B,g,bX(840),bY(452),0)}
 const ps2=c=>{const g=G();g.add(rg(6.4,5.6,1.6,NI));g.add(cy(5.7,1,dk(c,.5,.1)));for(const [x,y] of [[-1.7,2.6],[1.7,2.6],[-3,0],[3,0],[-1.3,-2.6],[1.3,-2.6]])put(g,cy(.55,.1,HOLE),x,y,1);put(g,bx(1.6,2.4,.12,HOLE),0,.3,1);return g};
 part(B,'mouse',ps2('#0b6e44'),bX(541),bY(452),-.8);part(B,'kbd',ps2('#3f3a92'),bX(541),bY(523),-.8);
 {const g=P.rj45(1);g.scale.set(.76,1.05,1);part(B,'lan',g,bX(624),bY(438),-.8);const b=G();put(b,usb1(),0,0,0);put(b,usb1(),0,bY(533)-bY(492),0);part(B,'usbr',b,bX(627),bY(492),-.8)}
 {const g=P.de9();part(B,'rs',g,bX(753),bY(525),-.6)}
 const DS=(w,h,r,c)=>{const a=w/2,b=h/2;return [[-a,b-r],[-a+r,b],[a-r,b],[a,b-r],[a-c*.4,-b+r],[a-c*.4-r,-b],[-a+c*.4+r,-b],[-a+c*.4,-b+r]].reverse()};
 {const g=G();g.add(rb(30.5,11.8,.9,1.2,CHR,.15));put(g,P.holed(P.shape(DS(17,8.6,1.7,1.8)),[DS(16,7.7,1.5,1.7).reverse()],4,CHR,.2),0,0,.7);g.add(pl(DS(16.2,7.9,1.5,1.7),4.2,dk('#173a9c',.5,.1)));for(let r=0;r<3;r++)for(let c=0;c<5;c++)put(g,cy(.5,.1,HOLE),-4.6+2.3*c+(r==1?-1.1:0),2.1-2.1*r,4.2);for(const q of [-12.3,12.3]){put(g,cy(2.4,3.4,NI,{}),q,0,0);put(g,cy(1.3,.1,HOLE),q,0,3.4)}part(B,'disp',g,bX(913),bY(525),-.6)}
 /* card brackets */
 put(B,rb(388/W,486/W,.3,1,dk('#1d1f21',.7,.08),.05),bX(1406),bY(328),-1.25);
 for(const [x,w] of [[1265,58],[1355,58],[1447,62],[1541,58]]){put(B,rb(w/W,470/W,.5,.3,WARM,.1),bX(x),bY(328),-1)}
 for(const x of [1308,1401,1494]){put(B,rb(21/W,420/W,1.5,1.6,REAR,.5),bX(x),bY(318),-1);for(const y of [94,553])put(B,rb(18/W,18/W,1.2,.3,NI,.1),bX(x),bY(y),-1)}
 {const g=G();sheet(g,62/W,470/W,.1,W,1447,328,g=>{g.fillStyle='#e3e7e9';g.fillRect(1422,120,50,396);g.fillStyle=g.strokeStyle='#2a2e31';const t=(s,x,y,h=8,o)=>tx(g,s,x,y,h,{f:'Barlow',b:600,...o});for(const y of [192,262,399])ln(g,1.4,1422,y,1472,y);g.lineWidth=2;g.beginPath();g.arc(1445,150,14,0,7);g.stroke();for(const a of [.4,1.2,1.95,2.75,3.9,5.5])dot(g,1445+Math.cos(a)*8,150+Math.sin(a)*8,2);t('S-VIDEO',1447,178,8,{w:42});t('VIDEO',1447,227,8.5,{w:33});t('L',1447,296,9);t('AUDIO',1447,330,8.5,{w:34});t('R',1447,364,9);t('DV 1',1447,410,7.5,{w:21});t('IN/OUT',1447,422,7.5,{w:39});isign(g,1445,442,22)},'#2a2e31',14);put(B,g,bX(1447),bY(328),-.5)}
 {const g=G();sheet(g,46/W,100/W,.1,W,1260,318,g=>{const t=(s,y,c)=>tx(g,s,1260,y,9,{f:'Barlow',b:700,w:s=='VIDEO'?42:32,c});g.fillStyle='#e3e7e9';g.fillRect(1236,274,50,88);g.fillStyle='#1d2022';g.fillRect(1236,306,50,25);t('OUT 1',293,'#1d2022');t('VIDEO',319,'#eef1f2');t('OUT 2',344,'#1d2022');g.fillStyle='#1d2022';g.beginPath();g.moveTo(1261,277);g.lineTo(1256,284);g.lineTo(1266,284);g.closePath();g.fill();g.beginPath();g.moveTo(1261,359);g.lineTo(1256,352);g.lineTo(1266,352);g.closePath();g.fill()},'#1d2022',14);put(B,g,bX(1260),bY(318),-.5)}
 for(const y of [227,402]){part(B,'bnc',A.bnc(12),bX(1255),bY(y),-.5);phil(B,bX(1271),bY(y+31),2,-.4,k.mat('#b08d3a',{metalness:.8,roughness:.35}))}
 const sv=()=>{const g=G();g.add(rg(6.2,5.4,1.8,CHR));g.add(cy(5.5,.8,PLB));for(const [x,y] of [[-1.7,-2.4],[1.7,-2.4],[-2.9,.6],[2.9,.6]])put(g,cy(.6,.1,HOLE),x,y,.8);put(g,bx(3,1.3,.1,HOLE),0,2.8,.8);return g};
 for(const [io,x] of [['o',1355],['i',1541]]){part(B,io+'sv',sv(),bX(x),bY(162),-.5);part(B,io+'vid',rca('#c9a800'),bX(x),bY(232),-.5);part(B,io+'aud',rca('#d5d8d8'),bX(x),bY(300),-.5);part(B,io+'aud',rca('#a30d16'),bX(x),bY(370),-.5)}
 part(B,'dv1',(()=>{const g=dv4();g.rotation.z=-Math.PI/2;return g})(),bX(1543),bY(433),-.5);
 {const g=new T.Group;g.add(new T.Mesh(new T.PlaneGeometry(u(268/W),u(264/W)),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})));put(B,g,bX(759),bY(168),-.9);k.part('vent',g);const h=new T.Group;h.add(new T.Mesh(new T.PlaneGeometry(u(256/W),u(290/W)),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})));put(B,h,bX(240),bY(222),-.9);k.part('psuvent',h)}
 A.done()}
