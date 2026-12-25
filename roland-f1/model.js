/* Edirol by Roland F-1 in 3D. All numbers are millimetres, scale 1/22. Body 111 x 61 x 179 mm (dimension drawing, Owner's Manual p. 69).
   Front: straight drawing on page 16 (10.73 dots per mm). Rear: drawings on pages 18 and 69. Top: page 69. Sides: Roland's straight photos (9.39 dots per mm). Behind the rear cover: Roland's angled photo and the drawing on page 18. */
function buildF1(k){
 const A=SmallKit(k,1/22),{T,P,u,root,on,col,ink,flat,dk,HOLE,GLOSS,BLK,CHR,NI,NI2,SCR,INS,fc,screw,sheet,tx,box,ln,dot,isign,fw,xlr,lamp,part,arcs,rb,cy,bx,rg,pl,put}=A,G=()=>new T.Group;
 const Q=10.73,ZF=89.5,CASE=dk('#1d1f22',.62,.12),CAP=dk('#17181b',.55,.12),PAN=dk('#1a1b1e',.5,.13),RUB=dk('#1a1b1d',.7,.08),BTN=dk('#202327',.45,.16),STEEL=k.mat('#a9acae',{metalness:.75,roughness:.34}),W='#e6e9ea';
 const F=fc('left',0,0,ZF),B=fc('right',0,0,-ZF),TP=fc('top',0,30.5,0),BT=fc('bottom',0,-30.5,0),L=fc('front',-55.5,0,0),R=fc('rear',55.5,0,0);
 const fx=p=>(p-621.5)/Q,fy=p=>(363-p)/Q,fr=(x0,y0,x1,y1)=>[(x1-x0)/Q,(y1-y0)/Q,fx((x0+x1)/2),fy((y0+y1)/2)];
 /* cross-section of the body, with rounded bevels; q = inset */
 const OUT=(q=0)=>{const c=[[26,92,9],[88,36,9],[1155,36,9],[1217,92,9],[1217,428,0],[1204,456,0],[1193,640,9],[1146,690,9],[97,690,9],[50,640,9],[39,456,0],[26,428,0]].map(([x,y,r])=>[fx(x),fy(y),r?3:0]),o=[],n=c.length;for(let i=0;i<n;i++){const [x,y,r]=c[i];if(!r){o.push([x,y]);continue}const a=c[(i+n-1)%n],b=c[(i+1)%n],d=(p)=>{const l=Math.hypot(p[0]-x,p[1]-y);return [x+(p[0]-x)/l*r,y+(p[1]-y)/l*r]},s=d(a),e=d(b);for(let t=0;t<=5;t++){const v=t/5;o.push([(1-v)**2*s[0]+2*v*(1-v)*x+v*v*e[0],(1-v)**2*s[1]+2*v*(1-v)*y+v*v*e[1]])}}return o.reverse().map(([x,y])=>[x*(1-q/55.5),y*(1-q/30.5)])};
 /* ---------- body: middle sleeve, 161 mm; open at the rear behind the cover ---------- */
 {const g=G();put(g,P.holed(P.shape(OUT()),[OUT(1.6).reverse()],161.4,CASE,0),0,0,-169.2);put(g,pl(OUT(1.4),4,CASE),0,0,-13);put(F,g,0,0,0)}
 /* front cap with its two sunken fields */
 const R4=(a,r)=>{const [w,h,x,y]=fr(...a);return P.rr(w,h,r,x,y)};
 {const g=G();put(g,P.holed(P.shape(OUT()),[R4([82,92,1163,402],1.4).reverse(),R4([77,428,1168,654],1.4).reverse()],7.6,CAP,.7),0,0,-7.6);{const [w,h,x,y]=fr(82,92,1163,402);put(g,rb(w,h,4,1.4,PAN,.1),x,y,-4.5)}{const [w,h,x,y]=fr(77,428,1168,654);put(g,rb(w,h,3,1.4,CAP,.1),x,y,-5)}put(F,g,0,0,0)}
 const f1=-.5,f2=-2;
 sheet(F,109,60,f1+.06,Q,621.5,363,g=>{const t=(s,x,y,h,w)=>tx(g,s,x,y,h,{w,b:700});t('POWER',194,111,19,93);t('HDV',167,274,18,46);t('DV',175,317,18,29);t('CH3/4',157,360,18,67);t('DISPLAY',692,135,17,88);t('STOP',858,111,19,66);t('REC',1051,111,19,49);t('MENU',714,288,19,75);t('ENTER',1077,288,19,83);const tr=(x,d)=>{g.beginPath();g.moveTo(x,288-d*9);g.lineTo(x-11,288+d*9);g.lineTo(x+11,288+d*9);g.closePath();g.fill()};tr(831,1);tr(960,-1)},W,12);
 sheet(F,109,60,f2+.06,Q,621.5,363,g=>{const t=(s,x,y,h,w)=>tx(g,s,x,y,h,{w,b:700});t('i.LINK',199,632,18,68);t('HOST',375,466,16,60);t('PC',408,548,17,30);t('USB',346,632,17,46);t('AUDIO IN',670,464,18,101);t('PHONES',944,464,18,91);t('CH3',579,632,17,44);t('CH4',762,632,17,44);
  const l=(...a)=>ln(g,3,...a);l(328,464,341,464);l(546,464,612,464);l(727,464,797,464);l(995,464,1074,464);l(283,618,283,631,318,631);l(374,631,408,631,408,618);for(const x of [545,614,727,796,909,978])dot(g,x,600,5);isign(g,207,538,42);g.lineWidth=4;g.beginPath();g.arc(1099,466,12,Math.PI,0);g.stroke();box(g,1084,466,1091,486,3,1);box(g,1107,466,1114,486,3,1)},W,12);
 /* lamps on the top corners: they run from the front over the edge */
 {const lampc=(id,x0,x1,off,lit)=>{const w=(x1-x0)/Q,x=fx((x0+x1)/2),g=G(),m=flat(new T.BoxGeometry(u(w),u(4),u(6.2)),ink(off));const m2=m;g.add(m2);for(let i=0;i<6;i++){const s=flat(new T.BoxGeometry(u(w*.8),u(.12),u(.35)),ink('#000000'));s.material.transparent=true;s.material.opacity=.18;put(g,s,0,2.02,-2+i*.8)}put(F,g,x,fy(36)-1.75,-2.95);k.part(id,g);on.push(l=>m.material.color.copy(col(l[id=='lpower'?'power':'rec']?lit:off)))};
  lampc('lpower',129,259,'#5b7479','#35cfe0');lampc('lrec',986,1116,'#7d6260','#ff4a3d')}
 /* status lights */
 {const g=G();for(const [n,y] of [['hdv',273],['dv',317],['ch',360]]){const m=flat(new T.BoxGeometry(u(27/Q),u(20/Q),u(.25)),ink('#7c8387'));put(g,m,fx(215.5),fy(y),0);on.push(l=>m.material.color.copy(col(l[n]?'#ff8a6c':'#7c8387')))}part(F,'status',g,0,0,f1+.1)}
 /* display: 128 x 64 dots */
 {const [w,h,x,y]=fr(304,137,609,302),g=G();g.add(rb(w,h,.7,.4,GLOSS,.2));const c=document.createElement('canvas');c.width=1024;c.height=512;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const pw=(609-304)/Q-2.2;put(g,flat(new T.PlaneGeometry(u(pw),u(pw/2)),new T.MeshBasicMaterial({map:t,toneMapped:false})),0,0,.74);const S0={...F1M.init(),ext:0};k.screens.push(S=>{F1D.lcd(q,0,0,1024,512,S&&S.V?S:S0);t.needsUpdate=true});part(F,'display',g,x,y,f1)}
 /* buttons */
 const well=(...a)=>{const [w,h,x,y]=fr(...a);put(F,rb(w,h,.18,.35,dk('#0b0c0d',.6,.08),.05),x,y,f1)};well(134,127,256,224);well(797,128,1132,224);well(660,306,1131,371);
 const key=(id,a,sg,h=1.7)=>{const [w,hh,x,y]=fr(...a),g=G();g.add(k.ext(P.shape(P.rr(w,hh,.8)),u(h),BTN,u(.25)));if(sg){const s=G();sheet(s,w,hh,h+.32,Q,0,0,sg,W,20);g.add(s)}part(F,id,g,x,y,f1+.15)};
 const tri=(g,x,d,s=8)=>{g.beginPath();g.moveTo(x+d*s,0);g.lineTo(x-d*s,-s);g.lineTo(x-d*s,s);g.closePath();g.fill()};
 key('power',[146,140,242,211],g=>{g.lineWidth=2.6;g.beginPath();g.arc(0,1,11,-1.05,4.19);g.stroke();ln(g,2.6,0,-14,0,-1)});
 key('stop',[810,140,907,212],g=>g.fillRect(-13,-13,26,26));key('rec',[1002,140,1100,212],g=>{g.fillStyle='#c0263a';dot(g,0,0,16)});
 for(const x of [985.5,1113.5]){const [w,h,X,Y]=fr(x-7,142,x+7,210);put(F,rb(w,h,2.6,.6,BTN,.3),X,Y,f1+.1)}
 key('menu',[677,319,749,354],null,1.3);key('prev',[796,319,867,354],g=>{g.fillRect(-20,-8,3.5,16);tri(g,-7,-1);tri(g,10,-1)},1.3);key('next',[925,319,995,354],g=>{g.fillRect(16.5,-8,3.5,16);tri(g,7,1);tri(g,-10,1)},1.3);key('enter',[1042,319,1113,354],g=>{tri(g,-14,1);ln(g,3,-4,9,4,-9);g.fillRect(9,-8,3.5,16);g.fillRect(16,-8,3.5,16)},1.3);
 {const g=G();g.add(cy(23/Q,1.5,BTN));g.add(rg(27/Q,23/Q,.2,dk('#0b0c0d',.6,.08)));part(F,'disp',g,fx(692),fy(177),f1)}
 /* lower field: sockets and knobs */
 {const g=G(),c=fw();c.scale.set(.92,.94,1);g.add(c);part(F,'ilink',g,fx(146),fy(544),f2)}
 {const g=G();g.add(rb(7.4,14.4,.5,.4,NI,.1));put(g,rb(5.3,12.6,.1,.2,HOLE),0,0,.5);put(g,bx(1.8,11,.6,k.mat('#202225')),1,0,.5);for(let i=0;i<4;i++)put(g,bx(.25,1.1,.4,P.GOLD),-.1,-3.6+2.4*i,.55);part(F,'usbh',g,fx(281),fy(533),f2)}
 {const g=G(),o=(a,b)=>[[-a,b],[a,b],[a,0],[a*.78,-b],[-a*.78,-b],[-a,0]];g.add(pl(o(4,2.1).reverse(),.5,NI));put(g,pl(o(3.4,1.55).reverse(),.1,HOLE),0,0,.5);put(g,bx(4.2,.7,.4,k.mat('#202225')),0,.2,.55);part(F,'usbp',g,fx(407.5),fy(588),f2)}
 for(const x of [488,852])screw(F,fx(x),fy(589),1.7,f2,SCR);
 for(const [id,x,n] of [['ch3',579,'c3'],['ch4',762,'c4'],['phl',943,'ph']]){const g=G(),r=G();g.add(r);r.add(cy(5.1,.8,GLOSS));put(r,cy(4.7,8,k.mat('#17181a',{roughness:.5}),{top:4.4}),0,0,.4);for(let i=0;i<16;i++){const a=(i+.5)/16*Math.PI*2,b=bx(.6,.9,6.8,k.mat('#0d0e0f',{roughness:.6}));b.rotation.z=a+Math.PI/2;put(r,b,Math.cos(a)*4.5,Math.sin(a)*4.5,.6)}const t=pl([[-.95,1],[.95,1],[0,4]],.06,ink('#eef0f1'));t.traverse(o=>o.userData.ink=1);put(r,t,0,0,8.4);k.screens.push(S=>{r.rotation.z=(.5-(S?.kn?.[n]??.5))*4.7});part(F,id,g,fx(x),fy(541),f2)}
 {const g=G();g.add(rg(4,2.4,1.1,k.mat('#141517',{roughness:.45})));put(g,rg(2.5,1.9,.9,NI2));put(g,cy(2,.1,HOLE),0,0,.2);part(F,'phones',g,fx(1099),fy(541),f2)}
 /* ---------- top (dots of page 69, 5.51 per mm) ---------- */
 const X=p=>(p-347)/5.51,Y=p=>(937-p)/5.51;
 {const g=G(),RB=dk('#16181a',.6,.12);for(let i=0;i<17;i++){const x=X(127+27.55*i),b=(a,c)=>put(g,rb(2,(c-a)/5.51,.6,1,RB,.35),x,Y((a+c)/2),0);if(i<2||i>14)b(525,1284);else{b(525,830);b(981,1284)}}put(TP,g,0,0,0)}
 for(const x of [96,598])for(const y of [708,1177]){put(TP,rg(3.6,2.7,.12,HOLE),X(x),Y(y),0);screw(TP,X(x),Y(y),2.3,-.7,SCR)}
 {const w=506/5.51,h=49/5.51,g=G();g.add(rb(w,h,.12,.7,dk('#0f1012',.45,.14),.05));sheet(g,w,h,.16,5.51,347,1336.5,g=>{const lab=(s,x0,x1)=>{g.fillStyle='#c9cdcf';box(g,x0,1327,x1,1347,1,1);tx(g,s,(x0+x1)/2,1337,11,{w:x1-x0-7,c:'#101214',b:700,i:1,f:'Barlow'})};lab('HDV',102,142);lab('DV',148,182);lab('2+2ch AUDIO',188,283);const o={b:600,i:1,f:'Barlow',c:'#c9cdcf'};tx(g,'Video Field Recorder',400,1338,14,{...o,w:176});tx(g,'F-1',555,1337,24,{...o,b:700,w:62})},'#c9cdcf',16);put(TP,g,0,Y(1336.5),0)}
 for(const x of [-41,41])for(const z of [59.8,-59.8])put(BT,rb(17,9,1,.8,k.mat('#101112',{roughness:.85}),.2),x,z,0);
 /* ---------- sides (dots of the photos, 9.39 per mm) ---------- */
 const sx=p=>(p-840)/9.39,sy=p=>(287-p)/9.39;
 const ribs=(f,x0,x1,a,b,y0)=>{const g=G(),w=(x1-x0)/9.39,h=(560-y0)/9.39;put(g,k.ext(P.shape(P.rr(w,h,1.6)),u(1),RUB,u(.4)),0,0,0);for(const y of [433,478,523])put(g,rb((b-a)/9.39,2.4,.45,1.1,dk('#232528',.6,.12),.2),sx((a+b)/2)-sx((x0+x1)/2),sy(y)-sy((y0+560)/2),1.2);put(f,g,sx((x0+x1)/2),sy((y0+560)/2),-1.9)};
 ribs(R,316,1342,355,1302,396);ribs(L,333,1363,375,1320,392);
 const seam=(f,...a)=>{for(let i=0;i<a.length-1;i++){const [x0,y0]=a[i],[x1,y1]=a[i+1];put(f,bx(Math.abs(x1-x0)/9.39+.3,Math.abs(y1-y0)/9.39+.3,.05,HOLE),sx((x0+x1)/2),sy((y0+y1)/2),0)}};
 seam(R,[80,195],[207,195],[207,138],[577,138],[577,195],[1583,195]);seam(L,[100,192],[1600,192]);
 for(const [f,l] of [[R,[[127,108],[1529,108],[127,279],[1531,278]]],[L,[[147,107],[847,107],[1550,107],[147,273],[847,273],[1550,277]]]])for(const [x,y] of l){put(f,rg(2.5,2,.08,HOLE),sx(x),sy(y),0);screw(f,sx(x),sy(y),1.9,-.5,SCR)}
 /* right side: VGA, two XLR sockets, 4-pin power, four slide switches */
 sheet(R,160,58,.08,9.39,840,287,g=>{const t=(s,x,y,h,w)=>tx(g,s,x,y,h,{w,b:700});t('DISPLAY OUT',391,67,17,134);t('CH3',800,68,16,40);t('CH4',1039,68,16,40);t('DC IN',1240,68,17,57);t('AUDIO IN',725,324,17,92);t('AUDIO IN',964,324,17,92);t('9-16V/2A',1242,324,17,106);t('HOLD',226,325,16,57);t('GAIN',337,325,16,51);t('+48V',448,325,16,56);t('CH3/4',550,325,16,64);
   const a=(s,x,y,w)=>tx(g,s,x,y,15,{w,b:700,r:-.85});for(const [x,p] of [[211,239],[434,462],[537,565]]){dot(g,x,255,4);dot(g,p,255,4);a('ON',x+1,232,24);a('OFF',p+12,229,32)}for(const x of [318,337,356])dot(g,x,255,4);a('MIC',317,225,33);a('-20dB',352,222,46);a('LINE',380,229,38);
   g.lineWidth=3;g.beginPath();g.arc(1431,134,33,-.55,5.45);g.stroke();for(const [x,y] of [[1411,134],[1452,132],[1421,151],[1442,149]]){g.lineWidth=2.4;g.beginPath();g.arc(x,y,4.5,0,7);g.stroke()}t('1',1388,134,14);t('4',1474,132,14);t('2',1395,168,14);t('3',1462,168,14);g.lineWidth=3;g.strokeRect(1382,234,105,56);ln(g,3,1382,262,1487,262);ln(g,3,1452,234,1452,290);t('pin 1',1417,248,14,40);t('pin 4',1417,276,14,40);t('–',1469,247,14);t('+',1469,276,15)},W,12);
 const DS=(w,h,r,c)=>{const a=w/2,b=h/2;return [[-a,b-r],[-a+r,b],[a-r,b],[a,b-r],[a-c*.4,-b+r],[a-c*.4-r,-b],[-a+c*.4+r,-b],[-a+c*.4,-b+r]].reverse()};
 {const g=G();g.add(rb(31,11.6,.8,2,k.mat('#8d8f8e',{metalness:.7,roughness:.35}),.15));put(g,P.holed(P.shape(DS(17,8.6,1.7,1.8)),[DS(16,7.7,1.5,1.7).reverse()],4,CHR,.2),0,0,.6);g.add(pl(DS(16.2,7.9,1.5,1.7),4,dk('#101113',.5,.1)));for(let r=0;r<3;r++)for(let c=0;c<5;c++)put(g,cy(.5,.1,HOLE),-4.6+2.3*c+(r==1?-1.1:0),2.1-2.1*r,4);for(const q of [-12.3,12.3]){put(g,cy(2.4,3.6,NI),q,0,0);put(g,cy(1.4,.1,HOLE),q,0,3.6)}part(R,'vga',g,sx(393),sy(137),.05)}
 const F3=[[-4.1,0],[4.2,0],[0,-4]];for(const [id,x] of [['in3',726],['in4',967]]){const g=xlr(0,F3,10.4);put(g,rg(10.7,9.6,2,NI));part(R,id,g,sx(x),sy(195),.05);for(const [a,b] of [[-92,-93],[92,93]])screw(R,sx(x+a),sy(195+b),1.9,.05,SCR)}
 {const g=xlr(1,[[-4.1,-.2],[3.7,.7],[-2.2,-3.9],[2.2,-2.7]],10.2);put(g,rg(11.1,8.4,3.4,NI));part(R,'dc',g,sx(1243),sy(195),.05);for(const [x,y] of [[1148,105],[1339,289]])screw(R,sx(x),sy(y),2.5,.05,SCR)}
 for(const [id,x,w,n] of [['hold',226,5.2,'hold'],['gain',337,6.6,'gain'],['p48',450,5.2,'p48'],['ch34',551,5.2,'ch']]){const g=G();g.add(rb(w,3.8,.1,.2,HOLE));const b=G();b.add(bx(2.2,3.2,.9,dk('#26282b',.5,.12)));for(let i=-1;i<2;i++)put(b,bx(.2,3.1,.12,HOLE),i*.6,0,.9);g.add(b);k.screens.push(S=>{const v=S?.sw?.[n];b.position.x=u(n=='gain'?({MIC:-2.1,'-20dB':0,LINE:2.1}[v]??0):v?-1.4:1.4)});part(R,id,g,sx(x),sy(289),.06)}
 /* left side: LAN, fan opening */
 {const g=P.rj45(1);g.scale.set(1,.95,1);part(L,'lan',g,sx(278),sy(250),-.4);const f=G();f.add(arcs(11.7,7.4,2));part(L,'fan',f,sx(1400),sy(188),.03)}
 /* ---------- rear: cover on a hinge at the bottom, drive and batteries behind it ---------- */
 const bX=p=>(p-332)/5.39,bY=p=>(217-p)/5.39,D=10;
 {const pv=G(),c=G();c.add(P.holed(P.shape(OUT()),[OUT(1.6).reverse()],D-1.6,CAP,0));put(c,k.ext(P.shape(OUT(1)),u(1),CAP,u(.6)),0,0,D-1.8);
  const o=[[82,87],[587,87],[602,103],[602,240],[597,253],[590,352],[77,352],[71,253],[67,240],[67,103]].map(([x,y])=>[bX(x),bY(y)]);const ring=G();put(ring,P.holed(P.shape(o.slice().reverse()),[o.map(([x,y])=>[x*.985,y*.97])],.12,HOLE,0),0,0,D-.18);c.add(ring);
  for(const [x0,n,y] of [[86,8,202],[451,8,202],[204,13,299]])for(let i=0;i<n;i++)put(c,rb(2.1,5,.1,1,HOLE),bX(x0+(n==13?21.4:18.3)*i),bY(y),D-.15);
  const lk=G();lk.add(rb(111/5.39,110/5.39,.14,1,dk('#111214',.5,.12),.05));put(lk,rb(84/5.39,30/5.39,.1,.4,HOLE),0,bY(213)-bY(215),.12);const sl=G();sl.add(bx(80/5.39,17/5.39,.9,BTN));for(let i=0;i<3;i++)put(sl,bx(76/5.39,.25,.15,HOLE),0,-.9+.9*i,.9);lk.add(sl);sheet(lk,20,18,.18,5.39,332,215,g=>{g.beginPath();g.moveTo(306,178);g.lineTo(299,192);g.lineTo(313,192);g.closePath();g.fill();tx(g,'LOCK',341,185,13,{b:700,w:48})},W,16);
  put(c,lk,0,bY(215),D-.12);k.part('lock',sl);k.part('cover',c);
  c.position.set(0,u(30.5),0);pv.add(c);put(B,pv,0,-30.5,-D+.2);k.screens.push(S=>{const o=S?.cover;pv.rotation.x=o?1.75:0;sl.position.y=u(o?-1.2:1.2)})}
 {const g=G(),H=P.rr;put(g,P.holed(P.shape(OUT(1.8)),[H(76,20.5,.4,6,16.5).reverse(),H(80,25,.4,0,-14.5).reverse()],1.2,STEEL,.05),0,0,-D-1.4);
  for(let i=0;i<8;i++)for(const x of [-47,17.5])put(g,rb(1.5,3.6,.08,.7,HOLE),x+3.9*i,1.8,-D-.15);for(const [x,y] of [[-50.5,22],[-16.5,4.6],[13.5,4.6],[51,22],[-49,-22],[49,-22]])put(g,screw(G(),0,0,1.6,0,NI),x,y,-D-.18);
  const sw=G();sw.add(bx(3.4,1.6,.6,BLK));put(sw,bx(1,1,1.4,BTN),0,0,.4);put(g,sw,38,-.9,-D-.2);k.part('detect',sw);
  const bay=G();bay.add(k.mesh(new T.BoxGeometry(u(76),u(20.5),u(60)),HOLE));put(g,bay,6,16.5,-D-32);const b2=G();b2.add(k.mesh(new T.BoxGeometry(u(80),u(25),u(130)),HOLE));put(g,b2,0,-14.5,-D-67);
  const bat=G();bat.add(rb(74.6,19.4,2.6,.5,dk('#141517',.6,.1),.3));put(bat,bx(50,14,3,BLK),-4,1.4,1);put(bat,bx(9,12,2.4,BTN),31,0,2);put(g,bat,6,16.5,-D-3);k.part('battery',bat);
  const dr=G();dr.add(k.mesh(new T.BoxGeometry(u(78),u(22),u(126)),dk('#1b1c1e',.42,.2)));dr.children[0].position.z=u(-63);for(const x of [-26,26])put(dr,bx(.7,.3,100,HOLE),x,11,-104);
  put(dr,rb(79,9,3,.6,BLK,.3),0,-7,0);for(let i=0;i<16;i++)put(dr,bx(2,11,3.6,BLK),-30+3.2*i,3.5,-1);const hd=G();for(const x of [-37,37])put(hd,bx(4,5,8,BLK),x,-1,0);put(hd,rb(78,5,2.6,1.2,BLK,.4),0,-1,7);dr.add(hd);put(g,dr,0,-14.5,-D-1);k.part('drive',dr);
  k.screens.push(S=>{const o=S?.cover,d=S?.disk??1;dr.visible=!!d||!o;dr.position.z=u(-D-1+(o&&d?0:-9.5));dr.traverse(()=>{});bat.position.z=u(o?-D-3:-D-5)});put(B,g,0,0,0)}
 A.done()}
