/* Datavideo HS-3200 in 3D. The case is in case.js. Buttons, strip under the screen: drawing on page 14; rear: page 13; sizes: page 167 (manual edition E16). */
function buildHS3200(k){
 const C=HSCase(k),{T,P,u,put,rb,cy,bx,rg,pl,top,st,tp,sp,RZ,cA,cB,on,col,dk,HOLE,BODY,BLK,STEEL,INK,tx,sheet,group,button,re,rx,ry,rp}=Object.assign(C,{P:C});
 /* panel(a) = X, panelD(b) = D from the pixels of the panel drawing in the first edition (3.04 px per mm); page 14 of E16 has the same places */
 const X=p=>(p-690.5)/3.04,D=p=>248.7-(p-127.5)/3.04,L=id=>S=>S.L?.[id]?(/^(bg|rec|str|rs)$/.test(id)?'r':'n'):0;
 const hi=(id,part,t,a,b,f,q={})=>button(tp,id,part,t,X(a),D(b),17.1,17.1,f,{z:RZ,...q});
 const R1=294,R2=363.5;
 hi('u1','user','USER\n1',187.5,R1,L('u1'));hi('u2','user','USER\n2',187.5,R2,L('u2'));hi('shift','shift','SHIFT',293,R1,L('shift'),{hs:2});hi('fs','fs','AUX\nFS',293,R2,L('fs'),{hs:1.9});
 hi('menu','menu','MENU',368,R1,L('menu'),{hs:2});hi('enter','enter','ENTER',488.5,R1,()=>0,{hs:2});hi('up','arrows','au',428.5,R1,()=>0,{icon:1});hi('lt','arrows','al',368,R2,()=>0,{icon:1});hi('dn','arrows','ad',428.5,R2,()=>0,{icon:1});hi('rt','arrows','ar',488.5,R2,()=>0,{icon:1});
 [564,624,684.5,745].forEach((a,i)=>{const n=i+1;hi('g'+n,'keypgm',`KEY ${n}\nPGM`,a,R1,L('g'+n));hi('v'+n,'keypvw',`KEY ${n}\nPVW`,a,R2,L('v'+n))});
 hi('l1','logo','LOGO\n1',805,R1,L('l1'));hi('l2','logo','LOGO\n2',805,R2,L('l2'));
 [881,941].forEach((a,i)=>{const n=i+5;hi('g'+n,'dsk',`DSK ${i+1}\nPGM`,a,R1,L('g'+n));hi('v'+n,'dsk',`DSK ${i+1}\nPVW`,a,R2,L('v'+n))});
 hi('bg','bg','TRANS\nBG',1064,R1,L('bg'),{hs:1.8});[1124.5,1185,1245].forEach((a,i)=>{hi('e'+(100+i),'dve','DVE\n'+(i+1),a,R1,L('e'+(100+i)));hi('w'+[1,2,32][i],'wsel',['h1','v1','heart'][i],a,R2,L('w'+[1,2,32][i]),{icon:1})});hi('rev','rev','REV',1064,R2,L('rev'),{hs:2.2});
 /* the two rows */
 const NM=['BLK\nMATTE','1/\nSTILL 1','2/\nSTILL 2','3/\nFLEX',4,5,6,7,8,9,10,11,12],N2={4:'4/\nMULTIV',5:'5/\nMULTIV 2',6:'6/\nPGM',7:'7/\nPVW',8:'8/\nPG+DSK',9:'9/\nCLN PGM',10:'10/\nCLN PVW'};for(const [r,b,c] of [['p',575,'P'],['q',690,'Q']]){tp(rb(245,21,.1,1,HOLE),X(173+(857-173)/2),D(b),.02);NM.forEach((t,i)=>button(tp,r+i,r=='p'?'pgm':'pvw',String(r=='q'&&N2[i]||t),X(173+i*56.8),D(b),17.8,17.8,S=>S[c]?.[i]||0,{hs:i<4||r=='q'&&N2[i]?1.75:3}))}
 for(const [id,t,a] of [['clip','CLIP',1139.5],['mix','MIX',1200],['wipe','WIPE\nDVE',1260.5]])button(tp,id,id,t,X(a),D(554.5),13.8,13.8,L(id),{hs:1.8});
 button(tp,'ftb','ftb','FTB',X(1200),D(619),19,19,L('ftb'),{hs:2.6});button(tp,'cut','cut','CUT',X(1139.5),D(690),19,19,()=>0,{hs:2.6});button(tp,'auto','auto','AUTO',X(1260),D(690),19,19,L('auto'),{hs:2.6});
 for(const [b,hiend] of [[595,1],[706.5,0]]){const m=new T.MeshBasicMaterial({color:'#123'}),e=P.flat(rb(5.6,3,.3,.4,m));tp(rb(7,4.2,.1,.6,HOLE),X(1084.5),D(b),.02);tp(e,X(1084.5),D(b),.1);k.part('barled',e);on.push(S=>{const mv=S.bar>.01&&S.bar<.99||S.L?.auto,f=mv&&(S.dir>0?hiend:!hiend);m.color.copy(col(f?'#3cff6a':'#1d3b28'))})}
 /* small square button in the recess, page 14 */
 button(tp,'lcd','lcd','',-196.7,164.4,9.6,9.6,()=>0,{H:4});

 /* sloping strip */
 {const g=new T.Group;g.add(rb(9.4,25,.12,1,HOLE));g.add(k.frame(u(9.4),u(25),u(.7),u(.9),u(1),BLK));put(g,rb(3.4,23.4,1.6,.6,dk('#3a3d45'),.2),0,0,.05);sp(g,-158.3,264,.03);k.part('slot',g)}
 [['br','BITRATE',1.75],['rs','RECORD\n+\nSTREAM',1.7],['rec','RECORD',1.9],['str','STREAM',1.9]].forEach(([id,t,h],i)=>button(sp,id,id,t,-85.4+i*20.6,261.2,16.4,16.4,L(id),{H:4.6,hs:h}));
 /* lights for the data rate: high, mid, low */
 [284.7,279.7,274.7].forEach((d,i)=>{const e=P.flat(rb(2.6,1.7,.3,.3,new T.MeshBasicMaterial({color:'#33363c'})));sp(rb(3.6,2.7,.06,.5,HOLE),-89.7,d,.02);sp(e,-89.7,d,.06);k.part('brled',e);on.push(S=>e.material.color.copy(col(i==(S.br??1)?'#f2f4f6':'#33363c')))});
 /* printing on the strip, page 14; the model name stands on a light box */
 {const x0=-160,w=205,h=44;sheet(st,w,h,.1,x0+w/2,h/2,g=>{const x=a=>a-x0,y=d=>h-(d-248.7)/cB;g.lineWidth=.4;tx(g,'SD CARD',x(-145.2),y(269.5),1.9,{w:15});tx(g,'SLOT',x(-145.2),y(265.6),1.9,{w:9});
  /* card sign with an arrow */g.beginPath();[[-148,261.8],[-144,261.8],[-142.4,260.2],[-142.4,256.6],[-148,256.6]].forEach((p,i)=>i?g.lineTo(x(p[0]),y(p[1])):g.moveTo(x(p[0]),y(p[1])));g.closePath();g.stroke();g.beginPath();g.moveTo(x(-148),y(254.8));g.lineTo(x(-141.4),y(254.8));g.moveTo(x(-143.4),y(253.6));g.lineTo(x(-141.4),y(254.8));g.stroke();
  ['H','M','L'].forEach((t,i)=>tx(g,t,x(-85.4),y(284.7-i*5),1.7));tx(g,'MOBILE CAST',x(-6),y(277.7),5.4,{w:80});g.fillRect(x(37.4),y(286.5),.7,y(253.6)-y(286.5));g.fillStyle='#b9bdc2';g.fillRect(x(-12.2),y(267),24.2,y(263.3)-y(267));tx(g,'HS-3200',x(-.1),y(265.2),2.4,{w:20,c:'#1a1c22'});tx(g,'12-CH HD PORTABLE',x(-12.2),y(260),2,{a:'left',w:42.6});tx(g,'VIDEO STREAMING STUDIO',x(-12.2),y(256.2),2,{a:'left',w:48})},8)}
 C.monitor(id=>S=>id=='mmv'&&S.mon!='pgm'&&S.mon!='hdmi'||id=='mpgm'&&S.mon=='pgm'||id=='mhdmi'&&S.mon=='hdmi'?'r':0,id=>id=='mpwr'?'mpwr':/^m(up|down|menu|enter)$/.test(id)?'mnav':/^m(vd|vu|mute)$/.test(id)?'mvol':/^m(hdmi|mv|pgm)$/.test(id)?'msrc':/^m(blue|ptn)$/.test(id)?'mtest':'mview');
 C.jack('phones',D(325),4.4);C.jack('headset',D(542),3.4);

 /* printing: raised part, then console */
 {const x0=140,x1=1293,y0=160,y1=452;sheet(top,(x1-x0)/3.04,(y1-y0)/3.04/cA,RZ+.12,X((x0+x1)/2),(D((y0+y1)/2)-100)/cA,g=>{const x=a=>(a-x0)/3.04,y=b=>(b-y0)/3.04/cA,G=(a,b,c,d,n,w,q)=>group(g,x(a),y(b),x(c)-x(a),y(d)-y(b),n,w,q);
  g.save();g.strokeStyle='#4b4f59';g.beginPath();g.roundRect(x(150),y(250),x(225)-x(150),y(408)-y(250),4);g.stroke();g.restore();g.fillRect(x(225),y(R1)-1.3,x(265)-x(225),2.6);
  G(333.5,254,523.5,402,'MENU',12.6);G(529.5,254,839.5,402,'KEYER',14,{dx:-10.5});g.beginPath();g.moveTo(x(774.5),y(254));g.lineTo(x(774.5),y(402));g.stroke();g.clearRect(x(808)-6.6,y(254)-1.4,13.2,2.8);tx(g,'LOGO',x(808),y(254),1.75,{w:11.4});G(845.5,254,976.5,402,'DSK',9.2);G(1028.5,254,1281.5,402,'TRANS EFFECT',32)})}
 {const x0=30,x1=1350,y0=130,y1=836;sheet(top,(x1-x0)/3.04,(y1-y0)/3.04/cA,.14,X((x0+x1)/2),(D((y0+y1)/2)-100)/cA,g=>{const x=a=>(a-x0)/3.04,y=b=>(b-y0)/3.04/cA,G=(a,b,c,d,n,w,q)=>group(g,x(a),y(b),x(c)-x(a),y(d)-y(b),n,w,q);
  tx(g,'VOL.',x(64),y(246),1.7,{w:6.4});tx(g,'+',x(68),y(228),2);tx(g,'-',x(68),y(267),2.2);g.lineWidth=.4;for(const q of [-1,1]){g.beginPath();g.arc(x(100),y(247.5),10.6,Math.PI+q*.2,Math.PI+q*.92,q<0);g.stroke()}
  tx(g,'MUTE',x(92.5),y(408),1.7,{w:9.2});
  for(const [t,b,w,c] of [['HEADPHONE',324,20.6,369]]){tx(g,t,x(40),y(b),1.7,{w,r:Math.PI/2});g.lineWidth=.45;g.beginPath();g.arc(x(42),y(c),2,-Math.PI*.8,Math.PI*.8);g.stroke();for(const q of [-1,1])g.fillRect(x(42)-1.9,y(c)+q*1.7-.7,1.5,1.4)}
  g.lineWidth=.32;G(134,535.5,890.5,615.5,'PROGRAM',21.6,{dx:5});G(134,649.5,890.5,729.5,'PREVIEW',19.8,{dx:5});G(1104,521.5,1296.5,735.5,'TRANSITION',25.6);
  tx(g,'DIGITAL VIDEO SWITCHER',x(1174.5),y(771),3,{w:71});g.beginPath();g.moveTo(x(1057),y(781));g.lineTo(x(1290),y(781));g.stroke();tx(g,'4:2:2  FRAME SYNCHRONIZER',x(1174.5),y(791),2.1,{w:62})})}

 /* ---------- rear, page 13 ---------- */
 const cut=[[218,592],[218,450],[620,450],[620,390],[1355,390],[1355,450],[1830,450],[1830,592]].map(([a,b])=>[rx(a),Math.max(ry(b),1.6)]);C.rear([cut]);
 re.add(pl(cut,10.3,C.REAR,.1));const lp=(e,a,b,z=0)=>put(re,e,rx(a),ry(b),10.4+z);
 sheet(re,440,131,.12+C.RD,0,66,g=>{const x=a=>rx(a)+220,y=b=>131.5-ry(b),t=(q,a,b,h=1.75,o)=>tx(g,q,x(a),y(b),h,o),box=(a,b,c,d,r=1.4)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(d)-y(b),r);g.stroke()},clr=(a,b,w)=>g.clearRect(x(a)-w/2,y(b)-1.5,w,3),ln=(a,b,c,d)=>{g.beginPath();g.moveTo(x(a),y(b));g.lineTo(x(c),y(d));g.stroke()};g.lineWidth=.35;
  box(231,255,1065,379);ln(793,255,793,379);clr(505,379,21);t('AUDIO IN',505,379,2,{w:18});clr(931,379,26);t('AUDIO OUT',931,379,2,{w:22.4});
  [[365,1],[497,2],[628,3],[757,4],[914,1],[1045,2]].forEach(([a,n])=>{t('CH',a,267);t(n,a,281)});box(862,166,957,247);clr(910,166,18);t('STREAM',910,166,1.75,{w:15.4});box(1075,166,1382,298);clr(1226,166,23.6);t('PROGRAM',1226,166,1.75,{w:20.4});[1117,1226,1336].forEach((a,i)=>{t('HDMI',a,226);t(i+1,a,241)});
  t('MONITOR',1570,188);t('HDMI IN',1570,202);t('POWER',1793,188,1.75,{w:13.4});t('TALLY OUT',1577,308,1.75,{w:18.4});t('DC IN 12V',1793,308,1.75,{w:16.6});t('GPI IN',1441,308,1.75,{w:11});ln(1412,308,1386,308);ln(1386,308,1370,323);t('GPI',1131,352,1.75,{w:6});t('OUT',1131,366,1.75,{w:7.4})
  g.fillStyle=INK;tx(g,'datavideo',x(430),y(152),8,{w:64})});
 sheet(re,372,48,10.55,(1024-1000)/4.39,24.4,g=>{const x=a=>rx(a)-24/4.39+186,y=b=>48.4-ry(b),t=(q,a,b,h=1.75,o)=>tx(g,q,x(a),y(b),h,o),clr=(a,b,w)=>g.clearRect(x(a)-w/2,y(b)-1.5,w,3),pth=(L,ds)=>{g.save();if(ds)g.setLineDash([1.3,1]);g.beginPath();L.forEach((p,i)=>i?g.lineTo(x(p[0]),y(p[1])):g.moveTo(x(p[0]),y(p[1])));g.stroke();g.restore()};g.lineWidth=.35;
  pth([[635,465],[231,465],[231,569],[1459,569],[1459,465],[1272,465],[1272,402],[635,402],[635,465]]);pth([[635,465],[635,569]],1);pth([[729,402],[729,569]],1);pth([[1081,402],[1081,569]]);
  for(const [q,a,w] of [['VIDEO IN',434,17],['REF',680,8],['VIDEO IN',914,17],['VIDEO OUT',1271,21]]){clr(a,569,w+3);t(q,a,569,1.9,{w})}
  [[272,9],[374,10],[475,11],[575,12],[1392,1]].forEach(([a,n])=>{t('HDMI',a,492);t(n,a,508)});t('IN',719,415,1.75,{a:'right'});t('OUT',712,490,1.6);[[804,5],[893,6],[981,7],[1068,8],[1153,4],[1242,5]].forEach(([a,n])=>t(n,a,414));[[804,1],[893,2],[981,3],[1070,4],[1153,1],[1242,2],[1330,3]].forEach(([a,n])=>t(n,a,490));
  t('ETHERNET',1686,472,1.75,{w:17});t('F/W',1785,460);t('UPGRADE',1785,472,1.75,{w:15.6})});
 for(const [id,a] of [['ai1',318],['ai2',450],['ai3',581],['ai4',713]]){const g=P.xlr('f3');rp(g,a,315);k.part('ain',g)}for(const a of [866,998]){const g=P.xlr('m3');rp(g,a,315);k.part('aout',g)}
 {const g=P.rj45();rp(g,910,210);k.part('streamport',g)}[1117,1226,1336].forEach(a=>{const g=P.hdmi();rp(g,a,277);k.part('hpgm',g)});
 {const g=P.hdmi();rp(g,1570,233);k.part('monin',g);for(const a of [1511,1628])rp(P.cross(2),a,233)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));rp(g,1095,358);k.part('gpiout',g)}
 {const g=P.de9();rp(g,1366,342);k.part('gpiin',g)}
 {/* 25 pins, female */const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(41,11.6,2,2.6)),[sh(38.2,8.7,1.7,1.8).reverse()],3.6,P.CHR,.35));g.add(pl(sh(38.4,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let i=0;i<25;i++){const a=i<13?-16.6+i*2.77:-15.2+(i-13)*2.77,b=i<13?1.5:-1.4;put(g,rg(.8,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3.1)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*23.6,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*23.6,0,2.6);put(g,cy(1.35,.2,HOLE),a*23.6,0,3.2)}rp(g,1577,342);k.part('tally',g)}
 {const g=new T.Group,q=k.mat('#1a1b1e',{roughness:.4,metalness:0});g.add(rb(21,15,1.6,.6,BLK,.3));put(g,rb(15.4,10.6,.1,.4,HOLE),0,0,1.6);const r=k.ext(new T.Shape([[-7.4,0],[7.4,0],[7.4,4.4],[-.2,2],[-7.4,1.2]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.8),q,u(.2));r.rotation.x=Math.PI/2;r.position.set(0,u(4.9),u(1.4));g.add(r);rp(g,1793,233);k.part('power',g)}
 {const g=new T.Group;g.add(rb(36.5,22.4,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const q of [-13.6,13.6])put(g,P.cross(2.6),q,0,1.4);rp(g,1792,377);k.part('dc',g)}
 for(let i=0;i<8;i++){const g=rb(13.8,2.6,.1,1.3,HOLE);rp(g,160,308+i*17.4,.05);k.part('vents',g)}
 for(const [a,b] of [[187,59],[280,89],[516,59],[551,89],[1446,89],[1482,59],[1718,89],[1810,59],[476,221],[995,221],[1244,346],[98,365],[98,474],[1899,365],[1899,474]])rp(P.cross(3.3),a,b);for(const a of [73,1924])rp(rg(2.6,1.7,.4,BLK),a,300);
 /* lower connector plate */
 [[272,'9'],[374,'10'],[475,'11'],[575,'12']].forEach(([a,n])=>{const g=P.hdmi();lp(g,a,535);k.part('hin',g)});{const g=P.hdmi();lp(g,1391,535);k.part('vout',g)}
 [768,856,944,1032].forEach((a,i)=>{for(const b of [445,521]){const g=P.bnc(10.2);lp(g,a,b);k.part('sin',g)}});[[1119,445],[1207,445],[1119,521],[1207,521],[1295,521]].forEach(([a,b])=>{const g=P.bnc(10.2);lp(g,a,b);k.part('vout',g)});
 for(const b of [457,522]){const g=P.bnc(10.2);lp(g,680,b);k.part('ref',g)}
 {const g=P.rj45();lp(g,1685,521);k.part('lan',g)}lp(cy(1.1,.1,HOLE),1745,533,.05);
 {const g=new T.Group;g.add(k.frame(u(6.6),u(14.2),u(1.1),u(.6),u(.6),STEEL));g.add(rb(5.8,13.4,.1,.3,HOLE));put(g,rb(2,11.4,.9,.2,k.mat('#e9ebec',{roughness:.5})),1.2,0,.1);for(let i=0;i<4;i++)put(g,bx(.2,1.2,.1,P.GOLD),.1,-3.8+i*2.5,.9);lp(g,1784,514);k.part('usb',g)}

 /* the multiview, Preset 3 (page 58), with the red and green box of page 18 */
 C.screen((g,S)=>{const L=(HSMV[S.mv]||HSMV['Preset 3']),W=1280,H=720,cell=(x,y,w,h,t,c)=>{g.fillStyle='#1b1e26';g.fillRect(x*W+2,y*H+2,w*W-4,h*H-4);g.fillStyle='#e8eaee';g.font=`600 ${h>.35?46:30}px Barlow,Arial`;g.textAlign='center';g.fillText(t,(x+w/2)*W,(y+h/2)*H+12);if(c){g.strokeStyle=c;g.lineWidth=8;g.strokeRect(x*W+5,y*H+5,w*W-10,h*H-10)}};
  L.forEach(([t,x,y,w,h])=>cell(x,y,w,h,String(t),typeof t=='number'?(S.pgm==t?'#ee1c24':S.pst==t?'#22b14c':0):0))});
}
