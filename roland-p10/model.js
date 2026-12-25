/* Roland P-10 in 3D, millimetres, scale 1/22. 215 x 300 x 91 mm (specifications in the Owner's Manual; the sockets, the knobs and the feet are part of that). There is no dimension drawing: places come from Roland's straight photos of the top and the rear, the slope and the height of the front from a camera fit on the angled photo. d = distance from the front, h = height above the bottom plate. */
function buildP10(k){
 const K=SmallKit(k,1/22),{T,P,u,root,on,col,ink,flat,dk,HOLE,GLOSS,BLK,CHR,NI,fc,sheet,tx,box,ln,dot,usbb,RCA,part,rb,cy,bx,rg,pl,put}=K,W='#e2e5e6',CS=dk('#1a1b1d',.6,.12),IN=dk('#141517',.6,.1),RUB=dk('#0b0b0c',.9,.03),BL='#0d1011',GR='#2b2d2f';
 const DP=287,HR=71.4,HF=41.2,Y0=38,ZD=d=>DP/2-d,Yh=h=>h-Y0,SL=Math.atan((HR-HF)/DP),L=fc('front',0,0,0);
 const lay=(o,w,m,b)=>put(L,pl(o.map(([d,h])=>[ZD(d),Yh(h)]).reverse(),w,m,b),0,0,-w/2);
 /* inside with the side plates, 211 mm wide, and the bent cover: front, top and rear in one sheet, 215 mm */
 lay([[2,3],[2,HF-3],[DP-2,HR-3],[DP-2,3]].reverse(),211.6,CS,.2);lay([[4,0],[4,3],[DP-3,3],[DP-3,0]].reverse(),208,k.mat('#8c8f91',{metalness:.7,roughness:.45}),.2);
 {const t=1.3,R=4,c=(cx,cy,a0,a1,r)=>Array.from({length:9},(_,i)=>{const a=a0+(a1-a0)*i/8;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]}),H=Math.PI/2,f=[R,HF-R+.3],q=[DP-R,HR-R-.45],o=[[0,2],...c(...f,Math.PI,H+SL,R),...c(...q,H+SL,0,R),[DP,2]],n=[[DP-t,2],...c(...q,0,H+SL,R-t),...c(...f,H+SL,Math.PI,R-t),[t,2]];lay([...o,...n],215,CS)}
 const cross=(g,r,z)=>{for(const [w,l] of [[r*1.05,r*.28],[r*.28,r*1.05]])put(g,bx(w,l,.1,HOLE),0,0,z)},scr=(f,x,y,r=2.75,m=GLOSS)=>{const g=new T.Group;g.add(cy(r,.4,m));put(g,cy(r*.98,1,m,{top:r*.6}),0,0,.4);cross(g,r,1.4);put(f,g,x,y,0);return g};
 for(const x of [-79,79])for(const d of [35,252])put(fc('bottom',x,-Y0,ZD(d)),cy(9.5,3.2,RUB),0,0,0);
 scr(fc('rear',105.8,Yh(HF+190*Math.tan(SL)-11),ZD(190)),0,0,2.6);
 /* ---------- front ---------- */
 {const g=new T.Group;g.add(rg(5.2,3.3,1.8,GLOSS));put(g,rg(4.4,3.3,.6,BLK),0,0,1.8);put(g,cy(3.4,.1,HOLE),0,0,.1);part(fc('left',0,Yh(21),ZD(0)),'phones',g,-65.6,0)}
 /* ---------- top, dots of the photo ---------- */
 const tp=fc('top',0,Yh((HF+HR)/2+.15),0),TP=new T.Group;TP.rotation.x=SL;tp.add(TP);const X=x=>(x-384.5)/3.577,Y=y=>144.3-(y-22)/3.546;
 sheet(TP,214,286,.06,3.5615,384.5,22+144.3*3.546,g=>{const F='"Barlow"',t=(s,x,y,h,w,o)=>tx(g,s,x,y,h,{f:F,b:700,c:W,w,...o}),py=(c,...p)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.fill()},R=(a,b,c,d,r,co)=>{g.fillStyle=co;box(g,a,b,c,d,r,1)};
  R(28,121,741,308,8,BL);R(64,353,705,507,9,BL);R(241,374,528,491,8,GR);R(64,515,705,955,9,BL);py(GR,240,512,529,512,509,532,262,532);
  R(236,538,539,609,7,GR);py(BL,326,536,447,536,430,554,343,554);R(107,620,539,669,7,GR);R(568,612,671,832,7,GR);py(BL,572,610,667,610,652,629,587,629);
  t('INPUT/OUTPUT',147,52,8.5,88);t('USB',349,52,8.5,24);t('MEMORY CARD',440,52,8.5,87);t('DC IN',608,52,8.5,32);t('POWER',672,52,8.5,42);
  g.strokeStyle=W;ln(g,1.6,309,50,331,50);dot(g,310,50,2.6);py(W,331,46.5,331,53.5,336,50);ln(g,1.2,316,50,320,45.5,325,45.5);dot(g,326,45.5,1.8);ln(g,1.2,320,50,324,54.5,327,54.5);g.fillRect(326,53,3.4,3.4);
  py(W,658,86,741,86,735,101,652,101);t('V-LINK',697,93.5,10.5,72,{i:1,c:'#17191a'});t('VALUE',661,145,9.5,46);
  R(88,376,211,391,1,W);t('AUDIO VOLUME',149.5,383.5,9.5,113,{c:'#101213'});t('MIN',111,492,8.5,21);t('MAX',189,492,8.5,25);t('SPEED',307,396,10,48);t('COLOR',462,396,10,50);t('VIDEO OUTPUT FADE',619,384,9.8,134);t('SLOW',265.5,411.5,9,33);t('FAST',348,411.5,9,27);t('B&W',422,411.5,9,26);t('VIVID',503,411.5,9,29);t('BLACK',575,411.5,9,38);t('WHITE',664.5,411.5,9,36);
  for(const x of [308,462,620]){g.lineWidth=2;g.beginPath();g.arc(x,451,39.5,2.62,.52);g.stroke();g.fillRect(x-2,406,4,10);for(const q of [-1,1])py(W,x+q*39,469,x+q*33.5,469,x+q*28,480)}
  for(let i=0;i<=10;i++){const a=(-140+28*i)*Math.PI/180;ln(g,i%5?1.3:2,148+Math.sin(a)*37,451-Math.cos(a)*37,148+Math.sin(a)*(i%5?42:45),451-Math.cos(a)*(i%5?42:45))}
  g.lineWidth=1.6;g.strokeRect(597,484,7,5);g.fillStyle=W;g.fillRect(636,483,9,7);
  t('MOVIE/STILL',385,522,14.5,147);t('CAPTURE',385,547,11.5,76);t('UNDO (EXIT+ PAD PARAM)',151,612,7,87,{b:600});t('BANK',146,644,11.5,45);t('EFFECTS',619.5,621.5,10.5,65);t('MOVIE ONLY',620,689,7,55);
  t('BANK NUMBER',101,882,7,56,{b:600});R(74,893,128,904,1,W);t('BANK',101,898.5,7,27,{c:'#101213'});t('+',101,911.5,9);R(74,916,92,934,2,W);R(110,916,129,934,2,W);t('1',83,925,8,0,{c:'#101213'});t('12',119.5,925,8,10,{c:'#101213'});g.fillStyle=W;g.fillRect(94,924,14,2);
  t('PHONES',150.5,999,8.5,53);t('VISUAL SAMPLER',507,998,11.5,184,{i:1});t('P-10',656,990,25,97,{i:1})},W,9);
 /* display housing: nearly level while the panel slopes down, with a bevel to the front */
 {const g=new T.Group,H=new T.Group,y0=Y(375),y1=Y(85),w=329/3.577,o=[[y0+1.5,0],[y0,1],[y0+.6,2.2],[y0+13,8],[y1-3,2.6],[y1-.4,1.6],[y1,0]];const b=pl(o.map(([y,z])=>[z,y]),w,dk('#08090a',.42,.13),.6);const q=new T.Group;b.rotation.y=-Math.PI/2;b.rotation.order='YXZ';q.add(b);q.position.x=u(w/2);H.add(q);
  const a=Math.atan((8-2.6)/((y1-3)-(y0+13))),D=new T.Group;D.rotation.x=-a;D.position.set(0,u((Y(121)+Y(314))/2),u(2.6+Math.tan(a)*((y1-3)-(Y(121)+Y(314))/2)));H.add(D);put(D,bx(75,58,.1,HOLE),0,0,.05);
  const c=document.createElement('canvas');c.width=640;c.height=480;const cg=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const s=flat(new T.PlaneGeometry(u(71.3),u(54)),new T.MeshBasicMaterial({map:t,toneMapped:false}));put(D,s,0,0,.2);
  let last='';on.push((LL,S)=>{const d=S.D||{t:'menu',i:0},j=JSON.stringify(d);if(j==last)return;last=j;P10Draw(cg,d);t.needsUpdate=true});document.fonts?.ready.then(()=>{last='';k.screens.forEach(f=>f(on.cur||{}))});on.push((LL,S)=>{on.cur=S});
  g.add(H);part(TP,'display',g,0,0,0,{at:[0,u(Y(217)),u(7)]});}
 /* knobs: wide skirt, slim column, metal cap */
 const knob=(id,x,y,key,mk)=>{const g=new T.Group,n=new T.Group,m=dk('#141517',.6,.1);n.add(cy(9,2.6,m));put(n,cy(9,3,m,{top:6.6}),0,0,2.6);put(n,cy(5.7,11.4,m,{top:4.7}),0,0,5.4);put(n,cy(4.3,.7,k.mat('#c4c9cb',{metalness:.75,roughness:.28}),{top:3.8}),0,0,16.8);
  if(mk){const w=flat(new T.BoxGeometry(u(1.5),u(3),u(.15)),ink('#e6e9ea'));w.position.set(0,u(7.75),u(4.2));w.rotation.x=-Math.atan(3/2.4);n.add(w);on.push((LL,S)=>{const v=S.k?.[key]??0;n.rotation.z=-(key=='vol'?v*280-140:v*140)*Math.PI/180})}put(g,rg(9.6,9,.15,HOLE));g.add(n);part(TP,id,g,X(x),Y(y),0,{at:[0,0,u(17)]})};
 knob('value',661,195,'',0);knob('vol',148,451,'vol',1);knob('spd',308,451,'spd',1);knob('col',462,451,'col',1);knob('fade',620,451,'fade',1);
 /* buttons: black frame with a light cap */
 const OFF='#6b7787',btn=(id,f,c,txt,key,o={})=>{const g=new T.Group,x=(f[0]+f[2])/2,y=(f[1]+f[3])/2,w=(f[2]-f[0])/3.577,h=(f[3]-f[1])/3.546,cw=(c[2]-c[0])/3.577,ch=(c[3]-c[1])/3.546,zc=o.z||2.6;g.add(rb(w,h,o.fz||1.3,1,GLOSS));put(g,rb(cw+1.2,ch+1.2,.05,.8,HOLE),0,0,o.fz||1.3);if(w-cw>8)for(const q of [-1,1])put(g,rb(1.6,h-1.6,.5,.2,BLK),q*(w/2-1.7),0,1.3);
  const m=ink(o.off||OFF),b=pl(P.rr(cw,ch,o.r||.7),zc,m,.25);b.traverse(q=>q.userData.ink=1);g.add(b);if(o.dark)put(g,rb((c[2]-c[0]-14)/3.577,(c[3]-c[1]-14)/3.546,.1,.3,dk('#15171a',.5,.1)),0,0,zc+.3);
  sheet(g,cw,ch,zc+.55,3.56,x,y,G=>{for(const [s,yy,hh,ww] of txt)tx(G,s,x,yy,hh,{f:'"Barlow"',b:700,c:o.tc||'#22282f',w:ww})},'#22282f',14);
  if(o.in)put(g,rb((o.in[2]-o.in[0])/3.577,(o.in[3]-o.in[1])/3.546,.1,.3,ink(o.ic)),0,0,zc+.32).userData.ink=1;
  on.push(LL=>m.color.copy(col(LL[key]||o.off||OFF)));part(TP,id,g,X(x),Y(y),0,{at:[0,0,u(zc+.6)]})};
 btn('menu',[107,250,168,291],[113,256,162,286],[['MENU',270.5,10,38]],'-');btn('exit',[594,250,656,291],[600,256,650,286],[['EXIT',271,10,28]],'-');btn('enter',[666,250,727,291],[672,256,721,286],[['ENTER',271,10,42]],'-');
 btn('pp',[106,563,196,602],[118,569,183,598],[['PAD',578.5,9.5,26],['PARAM',590,9.5,45]],'pp');btn('delete',[445,563,532,602],[456,569,520,598],[['DELETE',584.5,10,48]],'-');btn('copy',[577,563,663,602],[587,569,651,598],[['PAD',578.5,9.5,26],['COPY',590,9.5,36]],'copy');
 btn('still',[245,563,318,603],[250,568,314,599],[['STILL',584,10,35]],'still',{in:[263,576,301,592],ic:'#2b3f9a',tc:'#c3d3ff'});btn('movie',[348,563,422,603],[352,568,418,599],[['MOVIE',584,10,41]],'movie',{in:[364,576,406,592],ic:'#a01c2c',tc:'#ff9aa4'});
 btn('rep',[577,639,661,678],[582,644,655,673],[['REPEAT',653.5,9.5,48],['A◀▶B',664.5,9.5,37]],'rep');btn('rev',[577,714,661,759],[582,720,655,753],[['REVERSE',733,10,59],['/SLIDE SHOW',745,8.5,60]],'rev');btn('str',[577,776,661,821],[582,782,655,815],[['STROBE',799.5,11.5,62]],'str');
 btn('ext',[577,862,659,933],[584,869,653,927],[['EXT',891,11,28],['SOURCE',904,11,53]],'ext',{off:'#565f69',dark:1,tc:'#8d959c',z:3});
 'ABCDEF'.split('').forEach((c,i)=>{const x=202+60.4*i;btn('b'+c,[x-18.5,625,x+18.5,664],[x-14.5,630,x+14.5,659],[[c,645,10]],'b'+c)});
 for(let i=1;i<=12;i++){const x=176+103.7*((i-1)%4),y=[897,811.5,725][Math.floor((i-1)/4)];btn('p'+i,[x-42,y-36,x+42,y+36],[x-37.5,y-31.5,x+37.5,y+31.5],[[''+i,y,20]],'p'+i,{z:3.4,fz:1.8,r:1,off:'#8a939f'})}
 /* ---------- rear, dots of the photo: 7.81 = 1 mm, bottom edge at 655 ---------- */
 const B=fc('right',0,Yh(0),ZD(DP)),bX=x=>(x-840)/7.81,bY=y=>(655-y)/7.81;
 for(const [x,y] of [[166,192],[370,192],[96,495],[468,495],[950,300],[1235,310],[1452,310]])scr(B,bX(x),bY(y));{const g=new T.Group;for(const x of [578,641,806,861])scr(g,(x-720)/7.81,0);part(B,'cover',g,bX(720),bY(342))}
 sheet(fc('right',0,Yh(bY(390)),ZD(DP)),213,66,.06,7.81,840,390,g=>{const t=(s,x,y,h,w,o)=>tx(g,s,x,y,h,{f:'"Barlow"',b:600,c:W,w,...o});g.fillStyle=W;g.beginPath();g.moveTo(218,147);g.lineTo(332,147);g.lineTo(324,167);g.lineTo(210,167);g.fill();t('V-LINK',271,157,15,102,{i:1,b:700,c:'#17191a'});t('OUT/',103,187,17,56);t('THRU',103,207,17,59);t('MIDI',269,188,17,53);t('IN',417,198,17,20);g.fillRect(200,194,37,2.5);g.fillRect(301,194,37,2.5);
  t('POWER',214,387,18,88);t('ON',189,416,17,31);t('OFF',274,416,17,42);g.fillRect(146,420,24,4);g.fillRect(151,415,13,6);g.fillRect(227,420,24,4);g.fillRect(232,406,13,15);t('DC IN',356,416,18,65);t('USE ROLAND PSB-1U',481,411,11,141);t('ADAPTOR ONLY',463,426.5,11,105);
  t('MEMORY CARD',720,264,18,188);t('USB',950,264,18,50);t('INPUT',1066,264,18,72);t('LEVEL',1067,288,18,74);t('INPUT',1362,182,18,74);t('OUTPUT',1362,463,18,100);g.fillRect(1135,187,187,2.5);g.fillRect(1402,187,187,2.5);g.fillRect(1135,454,172,2.5);g.fillRect(1417,454,172,2.5);t('R-AUDIO-L',1231,433,16,139);t('VIDEO',1396,433,16,67);t('S-VIDEO',1536,433,16,90);t('MODEL: P-10  SER.NO.',1254,529,14,181);g.fillRect(1165,543,187,2);
  g.strokeStyle=W;g.beginPath();g.moveTo(840,398);g.lineTo(840,386);g.lineTo(875,386);g.lineTo(875,425);g.lineTo(849,425);g.lineTo(840,416);g.fill();g.fillStyle='#2a2c2e';g.fillRect(850,404,18,12);g.fillStyle=W;
  ln(g,2.5,930,434,965,434);dot(g,928,434,5);g.beginPath();g.moveTo(965,428);g.lineTo(965,440);g.lineTo(975,434);g.fill();ln(g,2,938,434,945,425,954,425);dot(g,956,425,3.5);ln(g,2,944,434,951,443,957,443);g.fillRect(955,440,6,6);
  ln(g,2.5,76,580,50,580,50,605);ln(g,2.5,34,605,64,605);for(const x of [36,48,60])ln(g,2,x+4,605,x-4,617);
  box(g,1574,548,1598,572,2,1);g.lineWidth=4;g.beginPath();g.arc(1586,546,8,Math.PI,0);g.stroke();tx(g,'K',1586,560,15,{f:'"Barlow"',b:700,c:'#2a2c2e'})},W,14);
 {const midi=id=>{const g=new T.Group;g.add(rg(7.9,6.7,1.1,GLOSS));put(g,cy(6.8,.1,HOLE));put(g,cy(5.9,.7,dk('#1d1e20',.6,.08)),0,0,.1);for(const a of [0,45,90,135,180]){const q=(180+a)*Math.PI/180;put(g,cy(.75,.1,HOLE),Math.cos(q)*3.7,Math.sin(q)*3.7,.8)}put(g,bx(1.9,1.6,.1,HOLE),0,5.6,.8);part(B,id,g,id=='mout'?bX(168):bX(370),bY(294))};midi('mout');midi('min')}
 {const g=new T.Group,r=new T.Group;g.add(rb(8.4,13.6,.5,.5,GLOSS));r.add(rb(6.6,11.6,2.6,.6,dk('#18191b',.42,.16)));put(g,r,0,0,.3);part(B,'power',g,bX(215),bY(487))}
 {const g=new T.Group;g.add(rb(9.8,11.4,.9,.4,GLOSS));put(g,cy(3.3,.1,HOLE),0,0,.95);put(g,cy(1.05,1.2,k.mat('#b3aa96',{metalness:.8,roughness:.35})),0,0,1);part(B,'dc',g,bX(355),bY(485))}
 {const g=new T.Group,a=13.3,b=6.8,c=2.8,d=6.7,o=[[-a,-c],[-b-.6,-c],[-b,-c-.6],[-b,-d],[b,-d],[b,-c-.6],[b+.6,-c],[a,-c],[a,c],[b+.6,c],[b,c+.6],[b,d],[-b,d],[-b,c+.6],[-b-.6,c],[-a,c]];g.add(pl(o,.5,GLOSS));put(g,bx(24.2,2.9,.1,HOLE),0,0,.55);put(g,bx(12.3,3.4,.1,dk('#151618',.7,.05)),0,4.5,.55);put(g,bx(12.3,3.4,.1,dk('#151618',.7,.05)),0,-4.5,.55);for(const x of [-8,-3,2,7])put(g,bx(1.7,.9,.12,k.mat('#6b6a62',{metalness:.6,roughness:.5})),x,-.4,.6);part(B,'card',g,bX(720),bY(401))}
 {const g=new T.Group,m=dk('#101113',.6,.08);g.add(rb(23.4,8.6,5.5,.5,m));put(g,cy(1.4,5.5,m),0,4.8,0);put(g,cy(3.2,.8,GLOSS),0,0,5.5);cross(g,2.8,6.3);part(B,'hook',g,bX(717),bY(560))}
 {const g=usbb();g.scale.set(.86,.86,1);part(B,'usb',g,bX(951),bY(370))}
 {const g=new T.Group;put(g,rg(4.1,3.7,.1,HOLE));g.add(cy(3.7,4.6,dk('#151618',.55,.1),{top:3.5}));part(B,'level',g,bX(1069),bY(362))}
 for(const [r,y] of [['i',251],['o',364]])for(const [i,x,c] of [['r',1182,'#b8201c'],['l',1290,'#d9d6cd'],['v',1393,'#d99a14']]){const g=RCA(c);part(B,r+i,g,bX(x),bY(y))}
 {put(B,rb(8.6,12,.35,.4,GLOSS),bX(1536),bY(308),0);for(const [id,y] of [['is',254],['os',362]]){const g=new T.Group;g.add(rg(6.6,4.7,.9,GLOSS));put(g,cy(4.75,.12,HOLE));put(g,cy(4.1,.4,dk('#1b1c1e',.6,.08)),0,0,.1);for(const [px,py] of [[-1.7,1.1],[1.7,1.1],[-1.2,-1.3],[1.2,-1.3]])put(g,cy(.48,.1,HOLE),px,py,.5);put(g,bx(2.6,.9,.1,HOLE),0,-2.9,.5);part(B,id,g,bX(1536),bY(y),.1)}}
 {const g=new T.Group;g.add(rb(2.9,6.7,.1,.8,HOLE));part(B,'lock',g,bX(1547),bY(546),.05)}
 {const g=new T.Group;g.add(cy(3,.5,NI));put(g,cy(2.9,1.3,NI,{top:2}),0,0,.5);cross(g,2.6,1.82);part(B,'gnd',g,bX(97),bY(580))}
 K.done();
}
