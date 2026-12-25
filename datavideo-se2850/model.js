/* Datavideo SE-2850 in 3D: keyboard and main unit, the version with twelve inputs. The two cases are in case.js. Panel: drawing on page 14; rear: page 10; sizes: page 71. */
function buildSE2850(k){
 const K=[[-202,238.5,202,238.5],[-202,173.7,202,173.7],[-202,75.7,202,75.7],[-165,173.7,-165,238.5],[97.4,173.7,97.4,238.5],[61.8,75.7,61.8,173.7]];
 const C=SECase(k,{lines:K}),{T,u,put,rb,cy,bx,rg,pl,kb,kr,re,tp,krp,fp,rp,on,col,dk,HOLE,BLK,UNIT,STEEL,CHR,INK,tx,sheet,group,button,kx,ky,rx,ry,D0}=C,P=C,L=id=>S=>S.lamp?.[id]||0;
 /* control panel: position in the drawing on page 14 at 2000 px page width, 4.126 px per mm */
 const X=p=>(p-1065.5)/4.126,D=p=>311.7-(p-13)/4.126,A=410,B=505.5,up=(id,part,t,a,b,q={})=>button(tp,id,part,t,X(a),D(b),15.4,15.4,L(id),{hs:1.75,...q});
 up('fs','fs','FS',308,A,{hs:2.3});up('aux','aux','AUX',308,B,{hs:2.3});up('xv','xpt','XPT\nVIDEO',474,A);up('xa','xpt','XPT\nAUDIO',474,B);
 up('pc','pc','PC\nCTRL',578,A);up('up','arrows','au',661,A,{icon:1});up('enter','enter','ENTER',744,A);up('lt','arrows','al',578,B,{icon:1});up('dn','arrows','ad',661,B,{icon:1});up('rt','arrows','ar',744,B,{icon:1});
 [['h1',847,A],['v1',930,A],['c2',1013,A],['m2',847,B],['circle',930,B],['diamond',1013,B]].forEach(([t,a,b],i)=>up('w'+(i+1),'wipes',t,a,b,{icon:1}));up('inv','inv','INV',1096,A,{hs:2.2});up('mix','mix','MIX',1096,B,{hs:2.2});up('fix','fix','FIX\nA+V',1179,A);up('freeze','freeze','FREEZE',1179,B,{hs:1.7});
 up('l1','logo','LOGO\n1',1282,A);up('l2','logo','LOGO\n2',1366,A);up('timer','timer','TIMER',1282,B,{hs:1.9});up('clock','clock','CLOCK',1366,B,{hs:1.9});
 [1577,1660].forEach((a,i)=>{up('g'+(i+1),'pip','PIP\n'+(i+1),a,A);up('v'+(i+1),'pip','PIP\n'+(i+1),a,B)});[1742,1825].forEach((a,i)=>{up('g'+(i+3),'dsk','DSK\n'+(i+1),a,A);up('v'+(i+3),'dsk','DSK\n'+(i+1),a,B)});
 for(const [r,b,part] of [['p',684,'pgm'],['q',841,'pvw']]){tp(rb(247,20.8,.1,1,HOLE),X(775.5),D(b),.02);for(let i=1;i<14;i++)button(tp,r+i,part,i<13?String(i):'BG',X(308+(i-1)*77.9),D(b),17.5,17.5,L(r+i),{hs:2.9,well:0})}
 [1660,1742,1825].forEach((a,i)=>button(tp,'s'+(i+1),'speed',String(i+1),X(a),D(655),12.4,12.4,L('s'+(i+1)),{hs:2.5,well:2.2}));
 button(tp,'ftb','ftb','FTB',X(1742),D(744),17.5,17.5,L('ftb'),{hs:2.5});button(tp,'cut','cut','CUT',X(1660),D(841),17.5,17.5,L('cut'),{hs:2.5});button(tp,'auto','auto','AUTO\nTAKE',X(1825),D(841),17.5,17.5,L('auto'),{hs:2.1});
 for(const [b,hi] of [[711,1],[865,0]]){const m=new T.MeshBasicMaterial({color:'#123'}),e=P.flat(rb(5,2.8,.3,.4,m));tp(rb(7,4.4,.1,.6,HOLE),X(1580),D(b),.02);tp(e,X(1580),D(b),.1);k.part('barled',e);on.push(S=>m.color.copy(col((hi?S.bar>=1:!(S.bar>0))?'#b6f03a':'#33363c')))}

 /* printing on the panel */
 {const x0=-202,d0=70,w=404,h=172,f=(cx,cy)=>[X(cx)-x0,h-(D(cy)-d0)];sheet(kb,w,h,.1,0,d0+h/2-D0,g=>{const x=a=>X(a)-x0,y=b=>h-(D(b)-d0),G=(a,b,c,e,n,q,o)=>group(g,x(a),y(b),x(c)-x(a),y(e)-y(b),n,q,o);
  G(425,341,523,570);g.clearRect(x(474)-9.4,y(341)-1.6,18.8,3.2);tx(g,'CROSS',x(474),y(337),1.7,{w:13.4});tx(g,'POINT',x(474),y(356),1.7,{w:13});G(530,341,792,570,'MENU',12.6);G(800,341,1226,570,'WIPES',13.6);[847,930,1013].forEach((a,i)=>{tx(g,i+1,x(a),y(361),1.7);tx(g,i+4,x(a),y(556),1.7)});
  G(1522,341,1880,570,'PROGRAM',21);g.clearRect(x(1701)-10.6,y(570)-1.4,21.2,2.8);tx(g,'PRESET',x(1701),y(570),1.75,{w:16.6});G(259,628,1296,739,'PROGRAM',21);G(259,787,1296,898,'PRESET',16.6);G(1603,609,1892,692,'SPEED',14)},8)}
 /* the raised part at the back: name in plain letters, model name */
 sheet(kb,404,30,10.12,0,285-D0,g=>{const y=b=>15-(D(b)-285);tx(g,'datavideo',X(363)+202,y(112),8,{w:42});g.fillStyle='#8fd0f0';g.fillRect(X(1371)+202,y(119),X(1502)-X(1371),4.8);tx(g,'SE-2850',X(1436)+202,y(128.5),2.9,{w:24,c:'#1a1c22'});tx(g,'DIGITAL VIDEO SWITCHER',X(1662)+202,y(128.5),2.9,{w:70})},8);

 /* rear of the keyboard */
 {const g=P.de9();krp(g,370,260);k.part('kcon',g,{el:.75});for(let i=0;i<8;i++){const v=rb(2.4,15.2,.1,1.2,HOLE);krp(v,558+i*23,225,.05);k.part('kvent',v,{el:.75})}krp(P.cross(3),1047,166);
  const q=new T.Group;q.add(cy(5.6,1.2,STEEL,{seg:6}));put(q,cy(4.6,9,k.mat('#2a2b2f',{roughness:.5})),0,0,1.2);krp(q,1850,261);k.part('kgnd',q,{el:.75});
  sheet(kr,120,40,.1,kx(520),ky(240),g=>{const x=a=>kx(a)-kx(520)+60,y=b=>20-(ky(b)-ky(240));tx(g,'CONSOLE',x(370),y(221),2.1,{w:20})})}

 /* front of the main unit, after the photo; the name is in plain letters */
 sheet(C.fg,150,60,.1,(690-1000)/4.135,(366-160)/4.125,g=>{const x=a=>(a-690)/4.135+75,y=b=>30+(b-160)/4.125;tx(g,'POWER',x(290),y(68),2.3,{w:16});tx(g,'datavideo',x(684),y(160),21,{w:116});g.fillRect(x(433),y(219),(937-433)/4.135,.3);g.fillStyle='#8fd0f0';g.fillRect(x(441),y(237),(586-441)/4.135,6.6);tx(g,'SE-2850',x(513),y(251),3.5,{w:27,c:'#1a1c22'});tx(g,'DIGITAL VIDEO SWITCHER',x(769),y(251),3.4,{w:79})},8);

 /* ---------- rear of the main unit: drawing on page 10, 4.63 px per mm ---------- */
 const seam=(a,b,c,e,z=0)=>{const m=bx(Math.abs(c-a)/4.63+.35,Math.abs(e-b)/4.63+.35,.12,HOLE);m.castShadow=false;rp(m,(a+c)/2,(b+e)/2,z+.02)},plate=(a,b,c,e,h)=>{rp(rb((c-a)/4.63,(e-b)/4.63,h,.3,UNIT,.15),(a+c)/2,(b+e)/2);for(const q of [[a,b,c,b],[a,e,c,e],[a,b,a,e],[c,b,c,e]])seam(...q)},H=.9;
 const MD=[[0,0,[1,2,3,4],'in1'],[0,167,[5,6,7,8],'in2'],[590.5,0,[9,10,11,12],'in3']];for(const [a,b] of MD)plate(62+a,73+b,608+a,188+b,H);plate(647,189,1265,355,H);
 sheet(re,432,88,H+.14,0,44,g=>{const x=a=>rx(a)+216,y=b=>88-ry(b),t=(q,a,b,h=1.75,o)=>tx(g,q,x(a),y(b),h,o),box=(a,b,c,e,r=1.4)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(e)-y(b),r);g.stroke()},gap=(a,b,w,nm)=>{g.clearRect(x(a)-w/2-1.4,y(b)-1.4,w+2.8,2.8);t(nm,a,b,1.75,{w})},ln=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(x(a),y(b)):g.moveTo(x(a),y(b)));g.stroke()},thick=(a,b,c,e,w=1.4)=>{g.save();g.lineWidth=w;ln([a,b],[c,e]);g.restore()};g.lineWidth=.3;
  for(const [a,b,N] of MD){N.forEach((q,i)=>t(q,113+a+i*74,56+b,2));box(82+a,85+b,530+a,172+b);gap(305+a,85+b,8.6,'INPUT');thick(130+a,126+b,326+a,126+b);thick(370+a,103+b,424+a,103+b,.7);t('(OPTION)',397+a,95+b,1.6,{w:11});ln([351+a,126+b],[386+a,126+b],[386+a,103+b]);ln([408+a,103+b],[408+a,126+b],[432+a,126+b]);t('HDMI',470+a,107+b,1.75,{w:7.4})}
  ln([818,236],[818,253],[862,253]);t('CONSOLE',901,252,1.75,{w:14.4});t('REF',947,196,1.75,{w:5.2});t('LOOP',948,209,1.75,{w:8});ln([966,196],[994,196],[994,210]);t('REF',1031,196,1.75,{w:5.2});t('IN',1031,209);ln([1047,196],[1067,196],[1067,210]);
  box(652,262,1147,327);ln([949,262],[949,327]);gap(800,327,11.4,'SDI OUT');thick(704,291,910,291);[[1,714],[2,789],[3,864],[4,938]].forEach(([q,a])=>t(q,a,307,1.6));g.clearRect(x(1052)-8.6,y(262)-1.4,17.2,2.8);t('MULTI-VIEW',1052,264,1.75,{w:15.6});t('OUT',1052,274,1.5);t('HDMI 1',987,276,1.6,{w:8.6});t('HDMI 2',1110,276,1.6,{w:8.8});t('LAN',1193,327,1.75,{w:5.8});
  box(1205,26,1706,170);gap(1456,26,16.2,'AUDIO IN');[1312,1438,1563,1687].forEach((a,i)=>t('CH'+(i+1),a,61,1.75,{w:6.8}));box(1339,179,1624,300);gap(1492,179,19.4,'AUDIO OUT');t('CH1',1460,204,1.75,{w:6.6});t('CH2',1601,204,1.75,{w:6.8});
  t('TALLY OUT',1402,314,1.75,{w:16.4});t('GPI',1551,335,1.75,{w:5.4});thick(1550,344,1550,362,.5);t('RS-422 REMOTE',1649,314,1.75,{w:26});t('DC IN 12V',1937,312,1.75,{w:16.4});ln([1937,348],[1937,380]);[[0,24],[4,14],[8,6]].forEach(([q,w])=>ln([1937-w/2,380+q],[1937+w/2,380+q]))},8);
 const sc=(a,b,r=2.5,z=0)=>rp(C.screw(r),a,b,z);for(const [a,b] of [[86,372],[585,372],[659,372],[1252,372]])sc(a,b);for(const [a,b] of [[86,77],[585,77],[86,244],[585,244],[677,77],[1176,77],[659,240],[1252,240]])sc(a,b,2.4,H);for(const a of [721,870])sc(a,272,2,H);
 for(const [a,b,,id] of MD){for(const p of [115,189,264,337]){const g=P.bnc(12);rp(g,p+a,126+b,H);k.part(id,g)}const g=P.hdmi();rp(g,468+a,131+b,H);k.part(id,g);for(const p of [152,300])sc(p+a,106+b,2,H);sc(547+a,127+b,2.6,H);for(const p of [398,573])rp(rb(1.6,11.4,.1,.8,HOLE),p+a,135+b,H+.03);
  /* bracket under the HDMI connector */{const t=rb(21,1.2,16,.3,UNIT,.1);rp(t,468+a,163+b,H);const f=rb(21,5,1.2,.4,UNIT,.2);rp(f,468+a,173+b,H);for(const p of [440,495])sc(p+a,174+b,2,H+1.2);k.part(id,t)}}
 {const g=P.de9();put(g,pl([[-8,3.6],[8,3.6],[7.8,1],[6.6,-3.6],[-6.6,-3.6],[-7.8,1]],.03,k.mat('#1e7fb4',{roughness:.5})),0,0,3);rp(g,818,219,H);k.part('console',g)}for(const a of [994,1067]){const g=P.bnc(12);rp(g,a,229,H);k.part('ref',g)}for(const a of [685,760,833,907]){const g=P.bnc(12);rp(g,a,292,H);k.part('vout',g)}
 for(const [a] of [[993],[1099]]){const g=P.hdmi();rp(g,a,297,H);k.part('mvout',g);const t=rb(21,1.2,16,.3,UNIT,.1);rp(t,a,326,H);k.part('mvout',t);rp(rb(21,5,1.2,.4,UNIT,.2),a,338,H);for(const p of [-28,28])sc(a+p,340,2,H+1.2)}{const g=P.rj45();rp(g,1192,281,H);k.part('lan',g)}
 for(const a of [695,722,1111,1138,1166,1193,1221]){const g=rb(1.7,7.2,.1,.8,HOLE);rp(g,a,218,H+.03);k.part('vents',g)}
 for(const a of [1265,1390,1515,1640]){const g=P.xlr('f3');rp(g,a,115);k.part('ain',g)}for(const a of [1400,1539]){const g=P.xlr('m3');rp(g,a,243);k.part('aout',g)}
 {const g=C.fan();rp(g,1843,162);k.part('fan',g);for(const [a,b] of [[1728,45],[1958,45],[1728,277],[1958,277]])sc(a,b,2.8)}
 {const g=new T.Group;g.add(rb(35.6,22,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const q of [-13.4,13.4])put(g,C.screw(2.6),q,0,1.4);rp(g,1810,345);k.part('dc',g)}
 {const g=new T.Group;g.add(cy(5.6,1.2,STEEL,{seg:6}));put(g,cy(4.8,7,STEEL),0,0,1.2);put(g,cy(2,4,STEEL),0,0,8.2);rp(g,1937,346);k.part('gnd',g)}
 {/* 25 pins, female */const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(41,11.6,2,2.6)),[sh(38.2,8.7,1.7,1.8).reverse()],3.6,CHR,.35));g.add(pl(sh(38.4,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let i=0;i<25;i++){const a=i<13?-16.6+i*2.77:-15.2+(i-13)*2.77,b=i<13?1.5:-1.4;put(g,rg(.8,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3.1)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*23.6,0,0);put(g,rg(2.3,1.35,1.5,CHR),a*23.6,0,2.6);put(g,cy(1.35,.2,HOLE),a*23.6,0,3.2)}rp(g,1402,350);k.part('tally',g)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));rp(g,1550,367);k.part('gpi',g)}{const g=P.de9();rp(g,1648,350);k.part('rs422',g)}
}
