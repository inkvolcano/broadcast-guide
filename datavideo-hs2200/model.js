/* Datavideo HS-2200 in 3D. The case is that of the HS-1300: ../datavideo-hs1300/case.js (same outside measures, page 43).
   Buttons: drawing on page 11; strip under the screen: page 22 and product photo; rear: page 8. Colors: product photos. */
function buildHS2200(k){
 const C=HSCase(k,{flat:1,tc:113.8,tx:104}),{T,u,put,rb,cy,bx,rg,pl,top,st,tp,sp,cA,cB,on,col,dk,line,HOLE,BLK,STEEL,CHR,SEAM,INK,tx,sheet,group,re,RD}=C,P=C;
 const L=id=>S=>S.lamp?.[id]||0;
 /* a button with its own light when it is not active: y = the yellow-green of the photo, m = green of the intercom */
 const REST={y:['#ccd98c','#5d7016',.25,'#93a838'],m:['#eafff3','#0a8a4c',.35,'#17a564']};
 const button=(f,id,part,t,x,d,w,h,l,q={})=>{const g=C.button(f,id,part,t,x,d,w,h,l,q);if(q.rest)on.push(S=>{if(l(S))return;const off=q.rest=='y'&&S.bl=='Off',c=REST[q.rest],cap=g.children[1].material,face=g.children[2].material;cap.color.copy(col(off?'#b9bdc6':c[3]));face.color.copy(col(off?'#d9dbd2':c[0]));cap.emissive.copy(col(off?'#000':c[1]));cap.emissiveIntensity=off?0:c[2]});return g};
 /* X(a) = from the middle, D(b) = from the front edge, from the pixels of the panel drawing (4.29 px per mm) */
 const Q0=4.29,X=p=>(p-192)/Q0-179.2,D=p=>221.9-(p-76)/Q0,Y=d=>(d-100)/cA;
 const b=(id,part,t,x,y,q={})=>button(tp,id,part,t,X(x),D(y),q.w||13.4,q.w||13.4,L(id),{hs:1.7,rest:'y',...q}),R=[140,218,296];
 /* engraved lines around and between the sections */
 {const x0=X(192),x1=X(1816),d1=D(76),d0=D(745),dm=D(373),arcs=[[x1-5,d1-5,0],[x0+5,d1-5,90],[x0+5,d0+5,180],[x1-5,d0+5,270]].map(([x,d,s])=>{const p=[];for(let i=0;i<=6;i++){const t=(s+15*i)*Math.PI/180;p.push([x+5*Math.cos(t),d+5*Math.sin(t)])}return p});
  for(const c of arcs){const g=k.cable(c.map(p=>[u(p[0]),u(Y(p[1])),u(.02)]),u(.4),SEAM);g.castShadow=false;top.add(g)}
  const ln=(x,d,x2,d2)=>line(top,x,Y(d),x2,Y(d2),.03,.7);ln(x0,d0+5,x0,d1-5);ln(x1,d0+5,x1,d1-5);ln(x0+5,d1,x1-5,d1);ln(x0+5,d0,x1-5,d0);ln(x0,dm,x1,dm);ln(X(726),dm,X(726),d1);ln(X(1507),dm,X(1507),d1);ln(X(1293),d0,X(1293),dm)}
 b('pc','pc','PC\nCTRL',228,R[0]);b('ms','ms','MSCR\nPGM',228,R[1]);b('timer','timer','TIMER',228,R[2]);b('fs','fs','FS',319,R[0],{hs:2});b('xv','xpt','XPT\nVIDEO',397,R[0]);b('aux','aux','AUX',319,R[1],{hs:2});b('xa','xpt','XPT\nAUDIO',397,R[1]);b('fix','sound','AUDIO\nFIXED',319,R[2],{hs:1.6});b('afv','sound','AUDIO\nFOLLOW\nVIDEO',397,R[2],{hs:1.35});
 b('menu','menu','MENU',567,114);b('up','arrows','au',567,184,{icon:1});b('lt','arrows','al',489,253,{icon:1});b('enter','enter','ENTER',567,253);b('rt','arrows','ar',645,253,{icon:1});b('dn','arrows','ad',567,322,{icon:1});
 /* pictures on the wipe buttons, as drawn: [black pattern on white] or, with i, white on black */
 const wipe=n=>{const g=new T.Group,ink='#0c0c0e',wh='#f2f3f5',sq=(w,h,x,y,z,c)=>{const e=P.flat(rb(w,h,.02,.05,new T.MeshBasicMaterial({color:col(c),toneMapped:false})));put(g,e,x,y,z)};const [p,i]=SM.PAT[n],a=i?wh:ink;sq(7.4,7.4,0,0,0,ink);sq(6.2,6.2,0,0,.03,i?ink:wh);
  const s=3.1;if(p==1)sq(s,6.2,-s/2,0,.06,a);if(p==2)sq(6.2,s,0,s/2,.06,a);if(p==5)sq(2.3,6.2,0,0,.06,a);if(p==6)sq(6.2,2.3,0,0,.06,a);if(p==25)sq(s,s,-s/2,s/2,.06,a);if(p==26)sq(s,s,s/2,s/2,.06,a);if(p==27)sq(s,s,s/2,-s/2,.06,a);if(p==28)sq(s,s,-s/2,-s/2,.06,a);if(p==17)sq(3.3,3.3,0,0,.06,a);
  if(p==29||p==19)put(g,P.flat(cy(p==29?1.75:2.9,.02,new T.MeshBasicMaterial({color:col(a),toneMapped:false}),{seg:p==29?32:4})),0,0,.06);return g};
 const WX=[808,886,964,1042,1121,1199];for(let i=0;i<17;i++){const g=b('w'+(i+1),'wsel','',WX[i%6],R[i/6|0]);put(g,wipe(i+1),0,0,6.06)}b('bdr','bdr','BDR',1199,R[2],{hs:2});
 ['F1','F2','F3','F4'].forEach((t,i)=>b('f'+(i+1),'fn',t,i%2?1400:1322,R[i/2|0],{hs:2}));
 [['g1','pip','PIP 1\nPGM'],['g2','pip','PIP 2\nPGM'],['g3','dsk','DSK\nPGM'],['v1','pip','PIP 1\nPVW'],['v2','pip','PIP 2\nPVW'],['v3','dsk','DSK\nPVW'],['l1','logo','LOGO\n1'],['l2','logo','LOGO\n2'],['clock','clock','CLOCK']].forEach(([id,part,t],i)=>b(id,part,t,[1613,1691,1769][i%3],R[i/3|0]));
 ['BK',1,2,3,4,5,6,'BG'].forEach((t,i)=>{for(const [r,y,part] of [['p',468,'pgm'],['q',605,'pvw']])b(r+i,part,String(t),319+i*114.6,y,{w:18.8,hs:2.9})});
 b('ftb','ftb','FTB',1683,425,{w:16.4,hs:2.2});[1595,1683,1769].forEach((x,i)=>{b('s'+(i+1),'speed',String(i+1),x,519,{hs:2.3});b(['freeze','mix','wipe'][i],['freeze','mix','wipe'][i],['FREEZE','MIX','WIPE'][i],x,596,{hs:i?2:1.7})});b('cut','cut','CUT',1617,692,{w:16.4,hs:2.3});b('auto','auto','AUTO',1748,692,{w:16.4,hs:2.3});
 for(const [y,q] of [[455,1],[628,0]]){const e=P.flat(rb(5.2,2.9,.3,.4,new T.MeshBasicMaterial({color:'#123'})));tp(rb(6.6,4,.1,.6,HOLE),X(1518),D(y),.02);tp(e,X(1518),D(y),.1);k.part('barled',e);on.push(S=>e.traverse(o=>o.isMesh&&o.material.color.copy(col((S.bar||0)==q?'#3cff6a':'#1d3b28'))))}
 for(const [id,d] of [['lcd',160],['icom',145]])button(tp,id,'lcd','',-196,d,9.6,9.6,L(id),{H:4});C.jack('phones',183.7,4.4);C.jack('headset',112.3,3.4);

 /* sloping strip. Places of the HS-2800, which the product photo confirms: 2.514 px per mm */
 const x=p=>(p-554)/2.514,d=p=>273.4-(p-36.5)*.471,ck=(id,part,t,a,b,hs)=>button(sp,id,part,t,x(a),d(b),15,15,L(id),{H:4.6,hs,rest:'m'});
 [348,400,452.3,504.5].forEach((a,i)=>{ck('i'+(i+1),'chan',String(i+1),a,25.5,2.8);ck('i'+(i+5),'chan',String(i+5),a,63.5,2.8)});ck('iall','all','ALL',296,43.5,2.4);ck('imute','mute','MUTE',555,43.5,2);
 {const g=new T.Group;g.add(k.frame(u(6.6),u(14.2),u(1.1),u(.6),u(.6),STEEL));g.add(rb(5.8,13.4,.1,.3,HOLE));put(g,rb(2,11.4,.9,.2,k.mat('#e9ebec',{roughness:.5})),1.2,0,.1);sp(g,x(99.3),d(71));k.part('monusb',g)}
 {/* combined XLR and 6.3 mm jack socket */const g=new T.Group;g.add(rg(12.6,9.6,2.2,BLK));g.add(cy(9.6,.3,HOLE));put(g,cy(9.4,.8,dk('#17181b',.6)),0,0,.2);put(g,rg(4.6,3.2,.7,dk('#2b2d31',.5)),0,0,1);put(g,cy(3.2,.1,HOLE),0,0,1.05);for(let i=0;i<3;i++){const a=(i*120+90)*Math.PI/180;put(g,cy(1.3,.1,HOLE),Math.cos(a)*-7,Math.sin(a)*-7,1.02)}const t=rb(9.4,5,2,1,CHR,.3);put(g,t,0,11,.6);put(g,P.text('PUSH',1.7,{color:'#222'}),0,11,2.7);for(const q of [[-10,10.6],[10,-10.6]]){put(g,cy(3,1.4,BLK),q[0],q[1],0);put(g,P.cross(2.1),q[0],q[1],1.4)}sp(g,x(155),d(62));k.part('mic',g)}
 {const g=new T.Group;g.add(rb(8.4,10,1,.5,BLK,.2));put(g,rb(5.8,7.4,.1,.3,HOLE),0,0,1);put(g,rb(5.2,3.4,1.5,.3,dk('#33363c',.5),.2),0,1.6,1);sp(g,x(211.5),d(76));k.part('micmode',g)}
 C.monitor(L,id=>id=='mpwr'?'mpwr':/^m(up|down|menu|enter)$/.test(id)?'mnav':/^m(vd|vu|mute)$/.test(id)?'mvol':/^m(hdmi|mv|pgm)$/.test(id)?'msrc':/^m(blue|ptn)$/.test(id)?'mtest':'mview');
 {const f=1/2.514,x0=40,x1=290,h=90*.471/cB;sheet(st,(x1-x0)*f,h,.12,x((x0+x1)/2),(d(45)-248.7)/cB,g=>{const X=a=>(a-x0)*f,Y=b=>b*.471/cB,t=(q,a,b,o)=>tx(g,q,X(a),Y(b),1.75,o),ln=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.stroke()};g.lineWidth=.35;
  t('MIC',150,17,{w:7});t('USB LIGHT',96,46,{w:16.4});t('MONITOR',69,65,{w:14.4});t('F/ W',69,74,{w:6.4});t('UPGRADE',69,83,{w:14.4});t('MIC MODE',222,57,{w:17});t('DYNAMIC',249,69,{w:15.4});t('CONDENSER',252,81.5,{w:17});ln([221,69],[227,69]);ln([221,81.5],[227,81.5]);
  /* USB sign and lamp */ln([58,55],[78,55]);g.beginPath();g.arc(X(58),Y(55),.6,0,7);g.fill();ln([63,55],[67,51.5],[72,51.5]);ln([66,55],[70,58.5],[74,58.5]);
  g.save();g.translate(X(96),Y(32));g.fillRect(-1,-2.4,2,1);g.beginPath();g.moveTo(-2.4,.2);g.lineTo(-1.2,-1.4);g.lineTo(1.2,-1.4);g.lineTo(2.4,.2);g.fill();for(let i=0;i<5;i++){const a=(25+i*32.5)*Math.PI/180;g.beginPath();g.moveTo(Math.cos(a)*1.6,Math.sin(a)*1.6+.4);g.lineTo(Math.cos(a)*2.9,Math.sin(a)*2.9+.4);g.stroke()}g.restore();
  g.save();g.translate(X(168),Y(17));g.rotate(-.5);g.strokeRect(-2.6,-.7,3,1.4);g.beginPath();g.arc(1.2,0,1.2,0,7);g.stroke();for(const r of [2.6,3.6]){g.beginPath();g.arc(1.2,0,r,-.6,.6);g.stroke()}g.restore()},8)}

 /* printing on the console */
 {const x0=0,x1=1830,y0=60,y1=900;sheet(top,(x1-x0)/Q0,(y1-y0)/Q0/cA,.12,X((x0+x1)/2),Y(D((y0+y1)/2)),g=>{const x=a=>(a-x0)/Q0,y=b=>(b-y0)/Q0/cA,G=(a,b,c,d,n,w,q)=>group(g,x(a),y(b),x(c)-x(a),y(d)-y(b),n,w,q),low=(t,a,b,w)=>{g.clearRect(x(a)-w/2-1.4,y(b)-1.4,w+2.8,2.8);tx(g,t,x(a),y(b),1.75,{w})},seg=(...p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(x(q[0]),y(q[1])):g.moveTo(x(q[0]),y(q[1])));g.stroke()};
  const vx=x(192)-15,vy=(D(60)-209.4)/cA;tx(g,'VOL.',vx,vy+11.4,1.7,{w:7.2});tx(g,'-',vx-6.6,vy+7.4,2.2);tx(g,'+',vx+6.6,vy+7.4,2);g.save();for(let i=0;i<=30;i++){const a=(130+i*280/30)*Math.PI/180;g.beginPath();g.arc(vx+Math.cos(a)*8.6,vy+Math.sin(a)*8.6,.28,0,7);g.fill()}g.restore();
  const ly=d=>(D(60)-d)/cA;tx(g,'LCD',vx-1.6,ly(178),1.8,{w:7.6});tx(g,'INTERCOM',vx-1.6,ly(126.5),1.8,{w:20});for(const [t,e,w,o] of [['HEADPHONE',200,20.6,186.5],['HEADSET',124,15.4,112.6]]){tx(g,t,x(192)-35,ly(e),1.7,{w,r:Math.PI/2});g.lineWidth=.45;g.beginPath();g.arc(x(192)-34.8,ly(o),1.9,-Math.PI*.8,Math.PI*.8);g.stroke();for(const q of [-1,1])g.fillRect(x(192)-36.6,ly(o)+q*1.6-.6,1.4,1.2)}g.lineWidth=.32;
  G(280,98,436,257,'CROSSPOINT',23.4);
  /* circle around the arrows */g.save();g.beginPath();g.ellipse(x(567),y(238),122/Q0,125/Q0/cA,0,0,7);g.stroke();for(const [a,b] of [[567,114],[489,253],[645,253],[567,322]])g.clearRect(x(a)-7.6,y(b)-7.6,15.2,15.2);g.restore();
  G(770,98,1238,337,'WIPES',12.6);G(1573,98,1811,339,'PIP',6.8,{dx:-(1692-1652)/Q0});low('DSK',1771,98,8.6);seg([1573,257],[1811,257]);seg([1731,98],[1731,257]);low('LOGO',1693,339,11.4);
  G(268,414,1173,516,'PROGRAM',20.6);G(268,552,1173,653,'PRESET',16.4);G(1556,479,1811,557,'SPEED',13.6);G(1556,646,1811,739,'TAKE',10.4);
  tx(g,'HD/SD 6 CHANNEL',x(1640),y(786),3,{w:52});tx(g,'DIGITAL VIDEO SWITCHER',x(1640),y(808),3,{w:71});seg([1487,820],[1795,820]);tx(g,'4:2:2  FRAME SYNCHRONIZER',x(1640),y(832),2.1,{w:63})},6)}

 /* ---------- rear: picture of page 8, 4.16 px per mm ---------- */
 const Q=4.16,rx=p=>(p-951)/Q,ry=p=>(536-p)*.2468,rp=(e,a,b,z=0)=>put(re,e,rx(a),ry(b),RD+z);C.rear();
 {const m=bx(1818/Q,.5,.12,HOLE);m.castShadow=false;rp(m,951,216,.02)}
 sheet(re,440,131,.14+RD,0,66,g=>{const x=a=>rx(a)+220,y=b=>131.5-ry(b),t=(q,a,b,h=1.75,o)=>tx(g,q,x(a),y(b),h,o),box=(a,b,c,e)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(e)-y(b),1.2);g.stroke()},nm=(q,a,b,w)=>{g.clearRect(x(a)-w/2-1.4,y(b)-1.4,w+2.8,2.8);t(q,a,b,1.9,{w})},ln=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(x(a),y(b)):g.moveTo(x(a),y(b)));g.stroke()};g.lineWidth=.35;
  box(112,37,1123,205);nm('TO BELT PACK',617,37,29);for(let i=0;i<8;i++){const a=212+i*124.8;g.fillRect(x(a)-3.1,y(79)-3.3,6.2,6.6);t(i+1,a,79,3,{c:'#1c1e22'})}t('datavideo',1245,130,8.4,{w:49});
  t('MONITOR',1440,93,1.75,{w:15.4});t('FW UPGRADE',1440,107,1.75,{w:21});t('MONITOR',1698,99,1.75,{w:15.4});t('HDMI IN',1698,113,1.75,{w:12.6});t('LAN',547,267,1.75,{w:7});
  box(589,267,782,341);nm('RS-232/RS-422',686,267,28);t('(00)',654,278,1.5,{w:5.6});t('(10)',719,278,1.5,{w:5.4});t('0',633,300,1.4);t('1',633,307,1.4);t('GPI',770,362,1.75,{w:6});
  box(853,254,1610,403);ln([1357,254],[1357,403]);nm('AUDIO IN',1105,254,16.4);nm('AUDIO OUT',1483,254,20);[[963,1],[1088,2],[1212,3],[1337,4],[1463,1],[1588,2]].forEach(([a,n])=>t('CH'+n,a,291,1.9,{w:6.6}));
  t('POWER',1707,241,1.9,{w:13});t('DC IN 12V 50W',1707,335,1.9,{w:26});ln([1780,356],[1801,356]);ln([1784,360],[1797,360]);ln([1787,364],[1793,364]);ln([1790,364],[1790,384],[1802,384]);
  box(287,423,1505,509);ln([896,423],[896,509]);nm('VIDEO IN',591,423,15.8);nm('VIDEO OUT',1201,423,19.4);[322,390,463,530,605,672].forEach((a,i)=>t(i+1,a,446,1.75));[934,1000,1071,1137,1208].forEach((a,i)=>t(i+1,a,446,1.75));
  t('HDMI 5',755,464,1.75,{w:11.4});t('HDMI 6',850,464,1.75,{w:11.4});t('HDMI 2',1462,464,1.75,{w:11.4});ln([605,444],[605,437],[613,437]);ln([696,437],[735,437],[735,456]);t('(OPTION)',655,438,1.6,{w:17});ln([672,444],[672,430],[680,430]);ln([738,430],[832,430],[832,456]);t('(OPTION)',709,430.5,1.6,{w:12});
  t('SERVICE',1553,432,1.9,{w:15.4});t('FAST START',1633,504,1.75,{w:17.6});t('SWITCHER',1631,517,1.75,{w:16.4})},8);
 const bsc=(a,b,r=2.4,z=0)=>{rp(cy(r+1.2,.3,BLK),a,b,z);rp(P.cross(r),a,b,z+.3)};for(const [a,b] of [[180,35],[268,64],[492,35],[526,64],[1407,35],[1374,64],[1719,35],[1632,64],[1535,179],[139,232],[544,232],[950,232],[1355,232],[1761,232],[96,324],[96,428],[1804,324],[1804,428]])bsc(a,b);for(const [a,b] of [[355,464],[497,464],[638,464],[967,464],[1103,464],[1237,464],[755,444],[850,444],[1462,444]])rp(P.cross(1.9),a,b);for(const a of [73,1828])rp(rg(2.6,1.7,.4,BLK),a,263);
 for(let i=0;i<8;i++){const g=P.xlr('f3');g.children.slice(-2).forEach(c=>g.remove(c));put(g,bx(12,3,2.2,BLK),0,10.4,0);put(g,cy(6.4,.12,k.mat('#101113',{roughness:.45})),0,-.4,2.3);for(let j=0;j<5;j++){const a=Math.PI*(1+j/4),x=Math.cos(a)*4.4,y=Math.sin(a)*4.4+.6;put(g,cy(1.3,.05,HOLE),x,y,2.42);put(g,rg(1.05,.7,.12,P.GOLD),x,y,2.42)}rp(g,180+i*124.8,147);k.part('belt',g)}
 {/* 15 pins in three rows */const g=new T.Group,sh=(w,h,t)=>[[-w/2+1.4,h/2],[w/2-1.4,h/2],[w/2,h/2-1.6],[w/2-t,-h/2+1.6],[w/2-t-1.5,-h/2],[-w/2+t+1.5,-h/2],[-w/2+t,-h/2+1.6],[-w/2,h/2-1.6]];g.add(P.holed(P.shape(sh(18,10,1.4)),[sh(16,8.2,1.2).reverse()],3,CHR,.3));g.add(pl(sh(16.2,8.4,1.2),2.6,k.mat('#1f5fb4',{roughness:.6})));for(let r=0;r<3;r++)for(let i=0;i<5;i++)put(g,cy(.55,.1,HOLE),-4.6+i*2.3+(r==1?1.1:0),2.3-r*2.3,2.6);for(const a of [-1,1]){put(g,cy(2.9,2.4,STEEL,{seg:6}),a*12.6,0);put(g,cy(1.35,.1,HOLE),a*12.6,0,2.4)}rp(g,1437,138);k.part('monfw',g)}
 {const g=P.hdmi();rp(g,1697,138);k.part('monin',g);for(const a of [1642,1752])rp(P.cross(2),a,138)}
 for(let i=0;i<8;i++){const g=rb(14,2.6,.1,1.2,HOLE);rp(g,155,270+i*16.7,.05);k.part('vents',g)}
 {const g=P.rj45();rp(g,546,311);k.part('lan',g);const e=cy(1.5,.5,k.mat('#1f7a3d',{roughness:.4}));rp(e,487,319)}
 /* two-way DIP switch: blue block with two white levers */
 const dip=(a,b,id)=>{const g=new T.Group;g.add(rb(6.6,7,1.6,.3,k.mat('#2a7fc4',{roughness:.5,metalness:0}),.1));for(const q of [-1.4,1.4]){put(g,bx(1.7,4.2,.1,HOLE),q,.2,1.6);put(g,bx(1.5,1.9,.8,k.mat('#eceef0',{roughness:.5,metalness:0})),q,1.3,1.6)}rp(g,a,b);k.part(id,g)};dip(612,311,'mini');dip(1621,472,'dip');
 {const g=P.de9();rp(g,710,312);k.part('rs',g)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));rp(g,770,408);k.part('gpi',g)}
 for(const a of [917,1042,1167,1292]){const g=P.xlr('f3');rp(g,a,339);k.part('ain',g)}for(const a of [1416,1541]){const g=P.xlr('m3');rp(g,a,339);k.part('aout',g)}
 for(const [L0,id] of [[[322,390,463,530],'in14'],[[605,672],'in56'],[[934,1000,1071,1137,1208],'vout']])for(const a of L0){const g=P.bnc(10.2);rp(g,a,482);k.part(id,g)}for(const [a,id] of [[755,'in56'],[850,'in56'],[1462,'mvout']]){const g=P.hdmi();rp(g,a,486);k.part(id,g)}
 {const g=P.rj45();rp(g,1553,472);k.part('service',g)}
 {/* power plug on an upright plate */const g=new T.Group;g.add(rb(22.4,36,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const q of [-13.6,13.6])put(g,P.cross(2.6),0,q,1.4);rp(g,1707,419);k.part('dc',g)}
 {const g=new T.Group,q=k.mat('#6d1d1c',{roughness:.4,metalness:0});g.add(rb(21,15,1.6,.6,BLK,.3));put(g,rb(15.4,10.6,.1,.4,HOLE),0,0,1.6);const r=k.ext(new T.Shape([[-7.4,0],[7.4,0],[7.4,4.4],[-.2,2],[-7.4,1.2]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.8),q,u(.2));r.rotation.x=Math.PI/2;r.position.set(0,u(4.9),u(1.4));g.add(r);rp(g,1707,288);k.part('power',g)}
 {const g=new T.Group;g.add(cy(5,1.2,STEEL,{seg:6}));put(g,cy(4.8,7,STEEL),0,0,1.2);put(g,cy(2,4,STEEL),0,0,8.2);rp(g,1825,384);k.part('gnd',g)}

 /* the multiview: layout of page 7 and the product photo; the red border comes from the photo */
 C.screen((g,S)=>{const W=1280,H=720,L=S.ms===0?[['Program',0,0,1,1]]:HSMV;for(const [t,x,y,w,h] of L){g.fillStyle='#1b1e26';g.fillRect(x*W+2,y*H+2,w*W-4,h*H-4);g.fillStyle='#e8eaee';g.font=`600 ${h>.35?46:30}px Barlow,Arial`;g.textAlign='center';g.fillText(String(t),(x+w/2)*W,(y+h/2)*H+12);if(S.pgm===t){g.strokeStyle='#ee1c24';g.lineWidth=8;g.strokeRect(x*W+5,y*H+5,w*W-10,h*H-10)}}});
}
