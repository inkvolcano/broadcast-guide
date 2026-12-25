/* Datavideo HS-1200 in 3D. The case is in case.js. Buttons: measured in the larger panel drawing of the HS-1300 manual, page 10, which shows the same panel as page 12 here; places on the case: top view on page 54; rear: page 9 (manual edition E3). Colours: product photos. */
function buildHS1200(k){
 const C=HSCase(k,{flat:1,tc:103.6,tx:103.3}),{T,P,u,put,rb,cy,bx,rg,pl,top,st,tp,sp,cA,cB,on,col,dk,line,HOLE,BODY,BLK,STEEL,SEAM,INK,tx,sheet,group,button,re}=Object.assign(C,{P:C});
 /* X(a) = from the middle, D(b) = from the front edge, from the pixels of the panel drawing (4.55 px per mm) */
 const X=p=>(p-186)/4.55-179.2,D=p=>221.9-(p-70)/4.56,Y=d=>(d-100)/cA;
 const RED=/^(menu|bdr|mix|wipe|s\d|w\d+|rev|mute)$/,L=id=>S=>S.L?.[id]?(RED.test(id)?'r':/^(setup|dauto)$/.test(id)?'o':id=='ftb'?'b':'n'):0;
 const b=(id,part,t,x,y,f=L(id),q={})=>button(tp,id,part,t,X(x),D(y),q.w||13.4,q.w||13.4,f,{hs:1.7,...q});
 /* thin engraved frame and its sections */
 {const a=(x,d,r,s,e)=>{const p=[];for(let i=0;i<=6;i++){const t=(s+(e-s)*i/6)*Math.PI/180;p.push([x+r*Math.cos(t),d+r*Math.sin(t)])}return p},x0=-210.7,x1=199.3,xm=-179.2,d1=221.9,d0=55.9,dm=129.2,arcs=[a(x1-5,d1-5,5,0,90),a(x0+8,d1-8,8,90,180),a(x0+8,dm+8,8,180,270),a(xm+5,d0+5,5,180,270),a(x1-5,d0+5,5,270,360)];
  for(const c of arcs){const g=k.cable(c.map(p=>[u(p[0]),u(Y(p[1])),u(.02)]),u(.4),SEAM);g.castShadow=false;top.add(g)}
  const ln=(x,d,x2,d2)=>line(top,x,Y(d),x2,Y(d2),.03,.7);ln(xm,d0+5,xm,d1);ln(x0+8,dm,xm,dm);ln(x0,dm+8,x0,d1-8);ln(x0+8,d1,x1-5,d1);ln(x1,d0+5,x1,d1-5);ln(xm+5,d0,x1-5,d0);ln(xm,142.8,x1,142.8);ln(-52,142.8,-52,d1);ln(126,142.8,126,d1);ln(71.8,d0,71.8,142.8)}
 /* user memories, menu */
 [[1,245,188],[2,340,188],[3,421,188],[4,245,270],[5,340,270],[6,421,270]].forEach(([n,x,y])=>b('u'+n,'user','USER\n'+n,x,y));b('shift','shift','SHIFT',245,351);b('save','save','SAVE',340,351,()=>0);b('norm','norm','NORM',421,351,()=>0);
 b('menu','menu','MENU',597,161);b('up','arrows','au',597,235,()=>0,{icon:1});b('lt','arrows','al',516,307,()=>0,{icon:1});b('enter','enter','ENTER',597,307,()=>0);b('rt','arrows','ar',678,307,()=>0,{icon:1});b('dn','arrows','ad',597,379,()=>0,{icon:1});
 /* keyers, picture in picture, background, border, wipes */
 [['KEY 1',848,1],['KEY 2',929,2],['DSK 1',1011,5],['DSK 2',1092,6]].forEach(([t,x,n])=>{b('g'+n,'keypgm',t+'\nPGM',x,188);b('v'+n,'keypvw',t+'\nPVW',x,270);b('k'+n,'ksel',t,x,351)});
 b('pip','pip','PIP',1173,188);b('lite','lite','PIP\nLITE',1254,188);b('bg','bg','TRANS\nBG',1173,270);b('grab','grab','GRAB',1254,270,()=>0);b('setup','setup','KEYER\nSETUP',1173,351);b('dauto','dauto','DSK\nAUTO',1254,351);
 b('bdr','bdr','BDR\nON/OFF',1383,188,L('bdr'),{hs:1.55});b('bsoft','bsoft','BDR\nSOFT',1464,188,()=>0);b('bcolor','bcolor','BDR\nCOLOR',1383,270,()=>0);b('bsize','bsize','BDR\nSIZE',1464,270,()=>0);
 /* pictures on the wipe buttons: black is the picture that comes in */
 const wipe=n=>{const g=new T.Group,K=(w,h,x,y,z,c)=>{const e=P.flat(rb(w,h,.02,.05,new T.MeshBasicMaterial({color:col(c),toneMapped:false})));put(g,e,x,y,z)},ink='#0c0c0e',w='#f2f3f5',sh=(p,c=ink)=>{const e=P.flat(pl(p,.02,new T.MeshBasicMaterial({color:col(c),toneMapped:false}),0));put(g,e,0,0,.08)};K(7.4,7.4,0,0,0,ink);K(6.2,6.2,0,0,.03,w);
  if(n==1)K(2.9,6.2,-1.65,0,.06,ink);if(n==5)K(2.4,6.2,0,0,.06,ink);if(n==25)K(3.1,3.1,-1.55,1.55,.06,ink);if(n==17)K(3.4,3.4,0,0,.06,ink);if(n==19)sh([[0,2.9],[2.9,0],[0,-2.9],[-2.9,0]]);if(n==29)put(g,P.flat(cy(1.9,.02,new T.MeshBasicMaterial({color:col(ink),toneMapped:false}))),0,0,.06);
  if(n==20)for(const q of [-1,1])sh([[-q*3.1,-3.1],[-q*3.1+q*1.1,-3.1],[q*3.1,3.1],[q*3.1-q*1.1,3.1]]);
  if(n==32)sh(Array.from({length:40},(_,i)=>{const t=i/40*Math.PI*2;return [.165*16*Math.sin(t)**3,.165*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]}));return g};
 [[1,1685,188],[5,1766,188],[25,1848,188],[17,1685,270],[19,1766,270],[29,1848,270],[20,1685,351],[32,1766,351]].forEach(([n,x,y])=>{const g=b('w'+n,'wsel','',x,y);put(g,wipe(n),0,0,6.06)});b('rev','rev','REV',1848,351,L('rev'),{hs:2});
 /* the two rows */
 ['BLK',1,2,3,4,5,6,'BKG'].forEach((t,i)=>{const x=[339,459,577,697,816,935,1054,1174][i];for(const [r,y,part,c] of [['p',528,'pgm','P'],['q',671,'pst','Q']])b(r+i,part,String(t),x,y,S=>S[c]?.[i]||0,{w:18.8,hs:2.9})});
 /* transition */
 b('ftb','ftb','FTB',1758,485,L('ftb'),{w:16.4,hs:2.2});[1668,1758,1849].forEach((x,i)=>{b('s'+(i+1),'speed',String(i+1),x,583,L('s'+(i+1)),{hs:2.3});b(['pt','mix','wipe'][i],['pvwt','mix','wipe'][i],['PVW\nTRANS','MIX','WIPE'][i],x,663,L(['pt','mix','wipe'][i]),{hs:i?2:1.7})});b('cut','cut','CUT',1690,764,()=>0,{w:16.4,hs:2.3});b('auto','auto','AUTO',1826,764,L('auto'),{w:16.4,hs:2.3});
 for(const [y,q] of [[517,1],[697,0]]){const m=new T.MeshBasicMaterial({color:'#123'}),e=P.flat(rb(5.2,2.9,.3,.4,m));tp(rb(6.6,4,.1,.6,HOLE),X(1586),D(y),.02);tp(e,X(1586),D(y),.1);k.part('barled',e);on.push(S=>m.color.copy(col((S.bar||0)==q?'#3cff6a':'#1d3b28')))}
 button(tp,'mute','mute','',X(114),D(349),9.6,9.6,L('mute'),{H:4});C.jack('phones',183.7,4.4);C.jack('headset',112.3,3.4);

 /* sloping strip */
 /* USB port for a lamp; its symbols from page 17 */
 {const g=new T.Group;g.add(rb(6.8,14.4,.12,.4,HOLE));g.add(k.frame(u(6.8),u(14.4),u(.8),u(.5),u(.6),STEEL));put(g,rb(2.2,11.6,.9,.2,k.mat('#e9ebec',{roughness:.5})),.9,0,.1);for(let i=0;i<4;i++)put(g,bx(.2,1.2,.1,P.GOLD),-.4,-3.8+i*2.5,.9);sp(g,-181.3,257.4,.03);k.part('usb2',g)}
 {const x0=-180,w=225,h=44;sheet(st,w,h,.1,x0+w/2,h/2,g=>{const x=a=>a-x0,y=d=>h-(d-248.7)/cB;
  /* battery with a flash, and a lamp */g.lineWidth=.35;g.strokeRect(x(-174.6),y(260.6),2.6,5);g.fillRect(x(-173.8),y(261.4),1,.8);g.beginPath();g.moveTo(x(-173),y(259.6));g.lineTo(x(-173.9),y(257.9));g.lineTo(x(-172.8),y(258.2));g.lineTo(x(-173.5),y(256.4));g.stroke();
  g.fillRect(x(-169.4),y(260.8),1.2,1.4);g.beginPath();g.arc(x(-168.8),y(257.6),2.6,Math.PI,0);g.closePath();g.fill();for(const q of [-1,0,1]){g.beginPath();g.moveTo(x(-168.8+q*1.6),y(257.2));g.lineTo(x(-168.8+q*2.4),y(255.6));g.stroke()}
  g.save();g.font='italic 600 8.6px Georgia,"Times New Roman",serif';g.textAlign='center';const s='Mobile Cast',n=g.measureText(s).width;g.translate(x(-57),y(268.2));g.scale(64/n,1);g.fillText(s,0,0);g.restore();
  tx(g,'HD 6 CHANNEL',x(-71),y(259.6),2.2,{w:34});g.fillStyle='#8fd0ee';g.fillRect(x(-51),y(261.6),26,y(257.4)-y(261.6));tx(g,'HS-1200',x(-38),y(259.5),2.5,{w:22,c:'#1a1c22'})},8)}
 C.monitor(id=>S=>id=='mmv'&&S.mon!='pgm'&&S.mon!='hdmi'||id=='mpgm'&&S.mon=='pgm'||id=='mhdmi'&&S.mon=='hdmi'?'r':0,id=>id=='mpwr'?'mpwr':/^m(up|down|menu|enter)$/.test(id)?'mnav':/^m(vd|vu|mute)$/.test(id)?'mvol':/^m(hdmi|mv|pgm)$/.test(id)?'msrc':/^m(blue|ptn)$/.test(id)?'mtest':'mview');

 /* printing on the console */
 {const x0=14,x1=1960,y0=70,y1=945;sheet(top,(x1-x0)/4.55,(y1-y0)/4.56/cA,.12,X((x0+x1)/2),Y(D((y0+y1)/2)),g=>{const x=a=>(a-x0)/4.55,y=b=>(b-y0)/4.56/cA,G=(a,b,c,d,n,w,q)=>group(g,x(a),y(b),x(c)-x(a),y(d)-y(b),n,w,q),seg=(...p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(x(q[0]),y(q[1])):g.moveTo(x(q[0]),y(q[1])));g.stroke()};
  tx(g,'VOL.',x(116),y(172),1.7,{w:7.2});tx(g,'-',x(84),y(158),2.2);tx(g,'+',x(147),y(158),2);g.save();for(let i=0;i<=30;i++){const a=(130+i*280/30)*Math.PI/180;g.beginPath();g.arc(x(116)+Math.cos(a)*8.4,y(125)+Math.sin(a)*8.4,.28,0,7);g.fill()}g.restore();
  tx(g,'MUTE',x(114),y(385),1.8,{w:10.5});tx(g,'HEADPHONE',x(26),y(228),1.7,{w:21,r:Math.PI/2});g.lineWidth=.45;g.beginPath();g.arc(x(27),y(292),1.9,-Math.PI*.8,Math.PI*.8);g.stroke();for(const q of [-1,1])g.fillRect(x(27)-1.8,y(292)+q*1.6-.6,1.4,1.2);g.lineWidth=.32;
  G(205,134,465,307,'USER',12.4);G(205,307,465,400,'',0);
  /* circle around the arrows */g.save();g.beginPath();g.ellipse(x(599),y(287),x(726)-x(599),y(414)-y(287),0,0,7);g.stroke();g.clearRect(x(597)-7.4,y(161)-7.4,14.8,14.8);for(const [a,b] of [[516,307],[678,307],[597,379]])g.clearRect(x(a)-7.4,y(b)-7.4,14.8,14.8);g.restore();
  G(811,134,1297,400,'KEYER ENABLE',33,{dx:-17.9});g.clearRect(x(1216)-6,y(134)-1.4,12,2.8);tx(g,'PIP',x(1216),y(134),1.75,{w:7});g.clearRect(x(973)-17.5,y(400)-1.4,35,2.8);tx(g,'KEYER SELECT',x(973),y(400),1.75,{w:32});seg([1133,134],[1133,400]);seg([811,310],[1133,310]);seg([1133,228],[1297,228]);
  G(1341,134,1509,316,'BORDER',17);G(1645,134,1890,396,'WIPE',10.6);G(279,465,1238,583,'PROGRAM',22.6);G(278,608,1237,725,'PRESET',17.6);G(1627,541,1889,621,'SPEED',14.6);G(1637,714,1882,812,'TAKE',10.8);
  tx(g,'HD 6 CHANNEL',x(1730),y(873),3,{w:43});tx(g,'DIGITAL VIDEO SWITCHER',x(1729),y(895),3,{w:71});seg([1555,910],[1903,910]);tx(g,'4:2:2  FRAME SYNCHRONIZER',x(1729),y(924),2.1,{w:63})},6)}

 /* ---------- rear, page 9. x and y = pixels of the drawing; 3.148 px per mm ---------- */
 const A=p=>(p-729.9)/3.148,V=p=>(420-p)/3.148,RD=C.RD,rp=(e,x,p,z=0)=>put(re,e,A(x),V(p),RD+z);
 const cut=[[62,420],[62,288],[868,288],[916,238],[1052,238],[1100,288],[1323,288],[1323,420]].map(([a,b])=>[A(a),Math.max(V(b),1.6)]);C.rear([cut]);re.add(pl(cut,10.3,C.REAR,.1));const lp=(e,x,p,z=0)=>put(re,e,A(x),V(p),10.4+z);
 {const e=P.flat(bx(427,.7,.1,HOLE));put(re,e,A(722),V(177),RD+.02)}
 sheet(re,440,131,.12+RD,0,66,g=>{const x=a=>A(a)+220,y=p=>131.5-V(p),t=(q,a,p,h=1.75,o)=>tx(g,q,x(a),y(p),h,o),clr=(a,p,w)=>g.clearRect(x(a)-w/2,y(p)-1.5,w,3),pth=(L,r=1.6)=>{g.beginPath();g.moveTo(x(L[0][0]),y(L[0][1]));for(let i=1;i<L.length-1;i++)g.arcTo(x(L[i][0]),y(L[i][1]),x(L[i+1][0]),y(L[i+1][1]),r);const e=L[L.length-1];g.lineTo(x(e[0]),y(e[1]));g.stroke()};g.lineWidth=.35;
  t('datavideo',516,222,9.4,{w:65});t('SWITCHER',698,202,1.75,{w:18.8});t('F/W UPGRADE',698,213,1.75,{w:24.6});t('MONITOR',827,202,1.75,{w:17});t('HDMI IN',827,213,1.75,{w:14.4});
  pth([[177,290],[177,264],[857,264],[857,290]]);g.beginPath();g.moveTo(x(598),y(264));g.lineTo(x(598),y(290));g.stroke();clr(427,264,20.6);t('VIDEO IN',427,264,1.9,{w:17.4});clr(735,264,25);t('VIDEO OUT',735,264,1.9,{w:21.4});
  [['HDMI 1',207],['HDMI 2',286],['SDI 1',365],['SDI 2',428],['SDI 3',491],['SDI 4',554],['SDI 1',632],['SDI 2',695],['HDMI 1',774]].forEach(([q,a])=>t(q,a,276,1.75,{w:q[0]=='H'?12:9}));
  pth([[894,268],[894,218],[1075,218],[1075,268]]);clr(985,218,20);t('AUDIO IN',985,218,1.9,{w:17});t('CH1',937,232,1.75,{w:7});t('CH2',1032,232,1.75,{w:7.6});
  t('DC IN 12V',1187,190,1.75,{w:16.6});t('POWER',1303,212,1.75,{w:13});t('GPI',1111,276,1.75,{w:6});t('ETHERNET',1171,276,1.75,{w:19.6});t('TALLY',1351,368,1.75,{w:10.2})});
 {const g=new T.Group;g.add(k.frame(u(14.4),u(6.8),u(1.1),u(.6),u(.6),STEEL));g.add(rb(13.6,6,.1,.3,HOLE));put(g,rb(11.4,2.2,.9,.2,k.mat('#e9ebec',{roughness:.5})),0,1.1,.1);for(let i=0;i<4;i++)put(g,bx(1.2,.2,.1,P.GOLD),-3.8+i*2.5,.02,.9);rp(g,698,234);k.part('usb',g)}for(const a of [653,743,785,869])rp(P.cross(2.3),a,233);
 {const g=P.hdmi();rp(g,827,233);k.part('monin',g)}
 {const g=new T.Group;g.add(rb(36.5,22.4,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const q of [-13.6,13.6])put(g,P.cross(2.6),q,0,1.4);rp(g,1187,233);k.part('dc',g)}
 {const g=new T.Group,q=k.mat('#7d1a18',{roughness:.35,metalness:0});q.color.convertSRGBToLinear?.();g.add(rb(21,15,1.6,.6,BLK,.3));put(g,rb(15.4,10.6,.1,.4,HOLE),0,0,1.6);const r=k.ext(new T.Shape([[-7.4,0],[7.4,0],[7.4,4.4],[-.2,2],[-7.4,1.2]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.8),q,u(.2));r.rotation.x=Math.PI/2;r.position.set(0,u(4.9),u(1.4));g.add(r);const W=new T.MeshBasicMaterial({color:'#e8e8e8'});put(g,P.flat(rg(1.9,1.3,.1,W)),-3.6,0,3.1);const d=P.flat(bx(3.4,.7,.1,W));d.rotation.y=-.3;put(g,d,3.8,0,5);rp(g,1303,241);k.part('power',g)}
 for(let i=0;i<8;i++){const g=rb(14,2.4,.1,1.2,HOLE);rp(g,129,220+i*12.6,.05);k.part('vents',g)}for(let i=0;i<10;i++){const g=rb(2.2,15,.1,1.1,HOLE);rp(g,226+i*15.7,236,.05);k.part('vents',g)}
 for(const [a,p] of [[147,42],[213,64],[383,42],[408,64],[1051,64],[1075,42],[1246,64],[1312,42],[84,260],[84,338],[1376,260],[1376,338]])rp(P.cross(3.3),a,p);for(const a of [65,1394])rp(rg(2.6,1.7,.4,BLK),a,214);for(const a of [116,525,934,1343])rp(cy(1.7,.5,C.SCREW),a,190);
 /* lower connector plate */
 [207,286].forEach(a=>{const g=P.hdmi();lp(g,a,376);k.part('hin',g)});{const g=P.hdmi();lp(g,819,376);k.part('hout',g)}[207,286,819].forEach(a=>lp(P.cross(2.2),a,345));[365,428,491,553].forEach(a=>{const g=P.bnc(10.2);lp(g,a,367);k.part('sin',g)});[632,695].forEach(a=>{const g=P.bnc(10.2);lp(g,a,367);k.part('sout',g)});
 [938,1032].forEach(a=>{const g=P.xlr('f3');lp(g,a,347);k.part('ain',g)});
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));lp(g,1101,380);k.part('gpi',g)}{const g=P.rj45();lp(g,1156,366);k.part('lan',g)}
 {/* 15 pins in three rows, female */const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(20,11.6,2,2.6)),[sh(17,8.7,1.7,1.8).reverse()],3.6,P.CHR,.35));g.add(pl(sh(17.2,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){const a=-4.6+i*2.3-(r==1?1.15:0),c=2.1-r*2.05;put(g,rg(.75,.4,.2,P.GOLD),a,c,3);put(g,cy(.4,.1,HOLE),a,c,3)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*12.45,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*12.45,0,2.6);put(g,cy(1.35,.2,HOLE),a*12.45,0,3.2)}lp(g,1255,367);k.part('tally',g)}
 /* the multiview: places of the windows as in the product photos of the HS-1300 */
 C.screen((g,S)=>{const W=1280,H=720;for(const [t,x,y,w,h] of HSMV){g.fillStyle='#1b1e26';g.fillRect(x*W+2,y*H+2,w*W-4,h*H-4);const c=typeof t=='number'?S.pgm==t?'#ee1c24':S.pst==t?'#22b14c':0:0,n=typeof t=='number'?'Input '+t:t;g.fillStyle='#e8eaee';g.font=`600 ${h>.4?44:30}px Barlow,Arial`;g.textAlign='center';g.fillText(n,(x+w/2)*W,(y+h/2)*H+12);if(c){g.strokeStyle=c;g.lineWidth=8;g.strokeRect(x*W+5,y*H+5,w*W-10,h*H-10)}}});
}
