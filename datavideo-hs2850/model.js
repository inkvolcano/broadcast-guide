/* Datavideo HS-2850 in 3D, the version with twelve inputs. The case is in case.js. Buttons: drawing on page 14; strip under the screen: page 27; rear: page 10; case: page 78. */
function buildHS2850(k){
 const C=HSCase(k),{T,u,put,rb,cy,bx,rg,pl,top,tp,sp,RZ,cA,cB,on,col,dk,HOLE,BLK,STEEL,CHR,INK,tx,sheet,group,button,re,RD,st}=C,P=C;
 const L=id=>S=>S.lamp?.[id]||0;
 /* control panel: position in the drawing on page 14, 2.474 px per mm; the middle and front screws give the zero points */
 const X=p=>(p-709.5)/2.474,D=p=>19.3+(790-p)/2.474,up=(id,part,t,a,b,q={})=>button(tp,id,part,t,X(a),D(b),17.1,17.1,L(id),{z:RZ,...q}),A=357,B=413;
 up('fs','fs','FS',300,A,{hs:2.4});up('aux','aux','AUX',300,B,{hs:2.4});up('xv','xpt','XPT\nVIDEO',385,A);up('xa','xpt','XPT\nAUDIO',385,B);
 up('pc','pc','PC\nCTRL',448,A);up('up','arrows','au',497,A,{icon:1});up('enter','enter','ENTER',546,A,{hs:2});up('lt','arrows','al',448,B,{icon:1});up('dn','arrows','ad',497,B,{icon:1});up('rt','arrows','ar',546,B,{icon:1});
 [['h1',606,A],['v1',655,A],['c2',704,A],['m2',606,B],['circle',655,B],['diamond',704,B]].forEach(([t,a,b],i)=>up('w'+(i+1),'wipes',t,a,b,{icon:1}));up('inv','inv','INV',754,A,{hs:2.4});up('mix','mix','MIX',754,B,{hs:2.4});up('fix','fix','FIX\nA+V',803,A);up('freeze','freeze','FREEZE',803,B,{hs:1.8});
 up('l1','logo','LOGO\n1',864,A);up('l2','logo','LOGO\n2',913,A);up('timer','timer','TIMER',864,B,{hs:2});up('clock','clock','CLOCK',913,B,{hs:2});
 [1013,1062].forEach((a,i)=>{up('g'+(i+1),'pip','PIP\n'+(i+1),a,A);up('v'+(i+1),'pip','PIP\n'+(i+1),a,B)});[1111,1160].forEach((a,i)=>{up('g'+(i+3),'dsk','DSK\n'+(i+1),a,A);up('v'+(i+3),'dsk','DSK\n'+(i+1),a,B)});
 for(const [r,b,part] of [['p',586,'pgm'],['q',680,'pvw']]){tp(rb(245,21,.1,1,HOLE),X(562.5),D(b),.02);for(let i=1;i<14;i++)button(tp,r+i,part,i<13?String(i):'BG',X(286+(i-1)*46.1),D(b),17.8,17.8,L(r+i),{hs:3})}
 [1075,1124,1173].forEach((a,i)=>button(tp,'s'+(i+1),'speed',String(i+1),X(a),D(569),13.8,13.8,L('s'+(i+1)),{hs:2.6}));
 button(tp,'ftb','ftb','FTB',X(1124),D(622),19,19,L('ftb'),{hs:2.6});button(tp,'cut','cut','CUT',X(1075),D(680),19,19,L('cut'),{hs:2.6});button(tp,'auto','auto','AUTO\nTAKE',X(1173),D(680),19,19,L('auto'),{hs:2.2});
 for(const [b,hi] of [[603,1],[693,0]]){const m=new T.MeshBasicMaterial({color:'#123'}),e=P.flat(rb(5.6,3,.3,.4,m));tp(rb(7,4.2,.1,.6,HOLE),X(1029),D(b),.02);tp(e,X(1029),D(b),.1);k.part('barled',e);on.push(S=>m.color.copy(col((hi?S.bar>=1:!(S.bar>0))?'#3cff6a':'#1d3b28')))}
 button(tp,'lcd','lcd','',-195,160.8,9.6,9.6,L('lcd'),{H:4});button(tp,'icom','lcd','',-195,145.8,9.6,9.6,L('icom'),{H:4});

 /* sloping strip: intercom and monitor */
 const x=p=>(p-642.6)/2.968,d=p=>273.4-(p-277)*.3244,G='#6fcf97';
 for(let i=0;i<8;i++)button(sp,'i'+(i+1),'chan',String(i+1),x([429,490,551,612][i%4]),d(i<4?263:316),16.2,16,L('i'+(i+1)),{H:4.6,hs:2.8});button(sp,'iall','all','ALL',x(367),d(288),16.2,16,L('iall'),{H:4.6,hs:2.5});button(sp,'imute','mute','MUTE',x(673),d(288),16.2,16,L('imute'),{H:4.6,hs:2.2});
 {const g=new T.Group;g.add(k.frame(u(6.6),u(14.2),u(1.1),u(.6),u(.6),STEEL));g.add(rb(5.8,13.4,.1,.3,HOLE));put(g,rb(2,11.4,.9,.2,k.mat('#e9ebec',{roughness:.5})),1.2,0,.1);sp(g,x(136),d(330));k.part('monusb',g)}
 {/* combined XLR and 6.3 mm jack socket */const g=new T.Group;g.add(rg(12,9.6,2.2,BLK));g.add(cy(9.6,.3,HOLE));put(g,cy(9.4,.8,dk('#17181b',.6)),0,0,.2);put(g,rg(4.6,3.2,.7,dk('#2b2d31',.5)),0,0,1);put(g,cy(3.2,.1,HOLE),0,0,1.05);for(let i=0;i<3;i++){const a=(i*120+90)*Math.PI/180;put(g,cy(1.3,.1,HOLE),Math.cos(a)*-7,Math.sin(a)*-7,1.02)}const t=rb(9,5,2,1,CHR,.3);put(g,t,0,11,.6);put(g,P.text('PUSH',1.5,{color:'#222'}),0,11,2.7);for(const q of [[-10,10],[10,-10]]){put(g,cy(3,1.4,BLK),q[0],q[1],0);put(g,P.cross(2.1),q[0],q[1],1.4)}sp(g,x(201),d(313));k.part('mic',g)}
 {const g=new T.Group;g.add(rb(7.7,9.4,1,.5,BLK,.2));put(g,rb(5.4,7,.1,.3,HOLE),0,0,1);put(g,rb(5,3.2,1.5,.3,dk('#33363c',.5),.2),0,-1.6,1);sp(g,x(269),d(335));k.part('micmode',g)}
 C.monitor(L,id=>id=='mpwr'?'mpwr':/^m(up|down|menu|enter)$/.test(id)?'mnav':/^m(vd|vu|mute)$/.test(id)?'mvol':/^m(hdmi|mv|pgm)$/.test(id)?'msrc':/^m(blue|ptn)$/.test(id)?'mtest':'mview');
 C.jack('phones',D(400),4.4);C.jack('headset',D(588),3.4);

 /* printing on the strip */
 {const f=1/2.968,x0=60,y0=240,w=(360-x0)*f,h=(360-y0)*.3244/cB;sheet(st,w,h,.12,x(210),(d(300)-248.7)/cB,g=>{const X=a=>(a-x0)*f,Y=b=>(b-y0)*.3244/cB,t=(q,a,b,o)=>tx(g,q,X(a),Y(b),1.7,o),ln=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.stroke()};g.lineWidth=.3;
  t('MIC',192,262,{w:5.6});t('MONITOR',98,325,{w:15.4});t('F/W',98,335,{w:5});t('UPGRADE',98,344,{w:15.6});t('MIC MODE',282,313,{w:15.8});t('DYNAMIC',312,328,{w:14.6});t('CONDENSER',321,343,{w:20.4});ln([281,328],[288,328]);ln([281,343],[288,343]);
  /* USB sign */ln([85,312],[108,312]);g.beginPath();g.arc(X(85),Y(312),.7,0,7);g.fill();ln([92,312],[96,308],[101,308]);ln([95,312],[99,316],[103,316])})}
 /* printing on the raised part and the console */
 const S1=(x0,y0,x1,y1,z,draw)=>{const f=1/2.474;sheet(top,(x1-x0)*f,(y1-y0)*f/cA,z,X((x0+x1)/2),(D((y0+y1)/2)-100)/cA,g=>{const xx=a=>(a-x0)*f,yy=b=>(b-y0)*f/cA;draw(g,xx,yy,(a,b,c,e,n,w,q)=>group(g,xx(a),yy(b),xx(c)-xx(a),yy(e)-yy(b),n,w,q))})};
 S1(262,310,1200,462,RZ+.12,(g,x,y,G)=>{g.save();g.strokeStyle='#4b4f59';g.beginPath();g.roundRect(x(269),y(321),x(331)-x(269),y(449)-y(321),4);g.stroke();g.restore();
  G(357,322,413,454);g.clearRect(x(385)-9.6,y(322)-3,19.2,6);tx(g,'CROSS',x(385),y(317.5),1.75,{w:13.4});tx(g,'POINT',x(385),y(327),1.75,{w:13});G(418,318,573,454,'MENU',12.4);G(579,318,830,454,'WIPES',13.4);[606,655,704].forEach((a,i)=>{tx(g,i+1,x(a),y(330),1.7);tx(g,i+4,x(a),y(443),1.7)});
  G(985,318,1189,454,'PROGRAM',20.6);g.beginPath();g.moveTo(x(985),y(385));g.lineTo(x(1189),y(385));g.stroke();g.clearRect(x(1087)-9.8,y(454)-1.4,19.6,2.8);tx(g,'PRESET',x(1087),y(454),1.75,{w:16})});
 S1(170,296,1248,790,.14,(g,x,y,G)=>{tx(g,'VOL.',x(200),y(319),1.7,{w:6.4});tx(g,'+',x(203),y(304),2);tx(g,'-',x(203),y(335),2.2);g.lineWidth=.4;for(const q of [-1,1]){g.beginPath();g.arc(X(229)-X(170),y(319),10.6,Math.PI+q*.2,Math.PI+q*.92,q<0);g.stroke()}
  tx(g,'LCD',x(211),y(399),1.9,{w:7.6});tx(g,'INTERCOM',x(227),y(530),1.9,{w:20});for(const [t,b,w,c] of [['HEADPHONE',381,20.6,418],['HEADSET',567,15.4,588]]){tx(g,t,x(179),y(b),1.7,{w,r:Math.PI/2});g.lineWidth=.45;g.beginPath();g.arc(x(181),y(c),2,-Math.PI*.8,Math.PI*.8);g.stroke();for(const q of [-1,1])g.fillRect(x(181)-1.9,y(c)+q*1.7-.7,1.5,1.4)}
  g.lineWidth=.32;G(255,555,872,615,'PROGRAM',20.6);G(255,647,872,712,'PRESET',16);G(1051,543,1198,594,'SPEED',13.6);tx(g,'DIGITAL VIDEO SWITCHER',x(1104),y(747),3,{w:71});g.beginPath();g.moveTo(x(1009),y(755));g.lineTo(x(1198),y(755));g.stroke();tx(g,'4:2:2  FRAME SYNCHRONIZER',x(1104),y(763),2.1,{w:62})});

 /* ---------- rear: position in the drawing on page 10, 7.26 px per mm (page at 520 dpi) ---------- */
 const Q=7.26,rx=p=>(p-1696)/Q,ry=p=>(1107-p)/Q*1.02,rp=(e,a,b,z=0)=>put(re,e,rx(a),ry(b),RD+z),n=(a,b)=>[a,b];C.rear();
 const seam=(a,b,c,e)=>{const m=bx(Math.abs(c-a)/Q+.4,Math.abs(e-b)/Q+.4,.12,HOLE);m.castShadow=false;rp(m,(a+c)/2,(b+e)/2,.02)};seam(107,544,3285,544);
 const plate=(a,b,c,e,h)=>{const m=C.REAR;rp(rb((c-a)/Q,(e-b)/Q*1.02,h,.3,m,.15),(a+c)/2,(b+e)/2);for(const [p,q,r,s] of [[a,b,c,b],[a,e,c,e],[a,b,a,e],[c,b,c,e]])seam(p,q,r,s)};
 const MD=[[404,579,[1,2,3,4],'in1'],[404,841,[5,6,7,8],'in2'],[1335,579,[9,10,11,12],'in3']],H=.9;for(const [a,b] of MD)plate(a,b,a+860,b+183,H);plate(1325,765,2295,1024,H);
 sheet(re,440,131,H+.14+RD,0,66,g=>{const x=a=>rx(a)+220,y=b=>131.5-ry(b),t=(q,a,b,h=1.75,o)=>tx(g,q,x(a),y(b),h,o),box=(a,b,c,e,nm,cx,w,r=1.4)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(e)-y(b),r);g.stroke();if(nm){g.clearRect(x(cx)-w/2-1.4,y(b)-1.4,w+2.8,2.8);t(nm,cx,b,1.75,{w})}},ln=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(x(a),y(b)):g.moveTo(x(a),y(b)));g.stroke()},gap=(a,b,w,nm)=>{g.clearRect(x(a)-w/2-1.4,y(b)-1.4,w+2.8,2.8);t(nm,a,b,1.75,{w})};g.lineWidth=.35;
  box(234,224,1998,519,'TO BELT PACK',1115,29,1.6);for(let i=0;i<8;i++){const a=409+i*218;g.fillRect(x(a)-3.1,y(300)-3.3,6.2,6.6);t(i+1,a,300,3,{c:'#1c1e22'})}
  t('datavideo',2355,384,8,{w:64});t('MONITOR',3002,310,1.75,{w:15.4});t('HDMI IN',3002,333,1.75,{w:12.6});
  for(const [a,b,N] of MD){const X=v=>v-404+a,Y=v=>v-579+b;N.forEach((q,i)=>t(q,X(488+i*116.4),Y(569),1.7));box(X(437),Y(599),X(1140),Y(738),'INPUT',X(787),9);g.save();g.lineWidth=1;ln([X(488),Y(664)],[X(837),Y(664)]);g.lineWidth=.6;ln([X(889),Y(627)],[X(972),Y(627)]);g.restore();t('(OPTION)',X(930),Y(615),1.6,{w:11.2});ln([X(860),Y(664)],[X(915),Y(664)],[X(915),Y(627)]);ln([X(949),Y(627)],[X(949),Y(664)],[X(985),Y(664)]);t('HDMI',X(1045),Y(634),1.75,{w:7.6})}
  box(1333,879,1716,981);gap(1566,981,11.6,'SDI OUT');g.save();g.lineWidth=1;ln([1385,922],[1619,922]);g.restore();[[1,1440],[2,1557],[3,1675]].forEach(([q,a])=>t(q,a,952,1.6));
  t('REF',1799,775,1.75,{w:5.4});t('LOOP',1799,794,1.75,{w:7.8});ln([1826,772],[1871,772],[1871,800]);t('REF',1931,775,1.75,{w:5.4});t('IN',1931,794);ln([1956,772],[1987,772],[1987,800]);t('MULTI-VIEW OUT',2038,969,1.75,{w:26});t('HDMI',2038,991,1.75,{w:7});t('LAN',2184,983,1.75,{w:6});
  box(2200,556,2626,743);gap(2290,743,19,'AUDIO OUT');[[1,2223],[2,2440]].forEach(([q,a])=>{t('CH',a,692);t(q,a,711)});t('POWER',3127,620,1.75,{w:13});t('DC IN',2943,692,1.75,{w:9.2});t('12V',2943,712,1.75,{w:6});
  box(2333,756,3147,952);gap(2738,952,16.4,'AUDIO IN');[2358,2553,2750,2945].forEach((a,i)=>{t('CH',a,805);t(i+1,a,825)});t('TALLY OUT',2536,1063,1.75,{w:16.6});t('GPI',2769,990,1.75,{w:5.6});t('RS-422 REMOTE',2923,1063,1.75,{w:26.4})},8);
 const bsc=(a,b,r=2.6,z=0)=>{rp(cy(r+1.4,.3,BLK),a,b,z);rp(P.cross(r),a,b,z+.3)};
 for(let i=0;i<8;i++){const g=P.xlr('f3');put(g,cy(6.4,.12,k.mat('#101113',{roughness:.45})),0,-.4,2.3);for(let j=0;j<5;j++){const a=Math.PI*(1+j/4),x=Math.cos(a)*4.4,y=Math.sin(a)*4.4+.6;put(g,cy(1.3,.05,HOLE),x,y,2.42);put(g,rg(1.05,.7,.12,P.GOLD),x,y,2.42)}rp(g,352+i*218,416);k.part('belt',g)}
 for(const [a,b] of [[353,221],[898,221],[506,272],[956,272],[2496,221],[2438,272],[2888,272],[3040,221],[2718,475],[279,574],[204,737],[204,918],[3111,574],[3186,737],[3186,918],[442,1054],[1226,1054],[1342,1054],[2275,1054]])bsc(a,b);for(const a of [162,3227])rp(rg(2.6,1.7,.4,BLK),a,629);
 {const g=P.hdmi();rp(g,3002,387);k.part('monin',g);for(const a of [2906,3099])rp(P.cross(2),a,387)}
 for(let i=0;i<8;i++){const g=rb(13.8,2.6,.1,1.3,HOLE);rp(g,307,641+i*29.2,.05);k.part('vents',g)}
 for(const [a,b,,id] of MD){const X=v=>v-404+a,Y=v=>v-579+b;for(let i=0;i<4;i++){const g=P.bnc(10.2);rp(g,X(488+i*116.4),Y(664),H);k.part(id,g)}const g=P.hdmi();rp(g,X(1043),Y(673),H);k.part(id,g);for(const [p,q] of [[442,589],[1226,589],[546,634],[779,634],[1168,665],[1000,741],[1087,741]])rp(P.cross(1.9),X(p),Y(q),H);for(const p of [932,1208])rp(rb(1.7,10.8,.1,.8,HOLE),X(p),Y(677),H+.03)}
 for(const a of [1385,1501,1619]){const g=P.bnc(10.2);rp(g,a,925,H);k.part('vout',g)}for(const a of [1443,1677])rp(P.cross(1.7),a,895,H);for(const a of [1871,1987]){const g=P.bnc(10.2);rp(g,a,826,H);k.part('ref',g)}
 for(const a of [1401,1444,2054,2097,2141,2185,2229]){const g=rb(1.9,7,.1,.9,HOLE);rp(g,a,810,H+.03);k.part('vents',g)}for(const a of [1342,2275])rp(P.cross(1.9),a,845,H);
 {const g=P.hdmi();rp(g,2038,930,H);k.part('mvout',g)}{const g=P.rj45();rp(g,2184,908,H);k.part('lan',g)}
 for(const a of [2310,2528]){const g=P.xlr('m3');rp(g,a,640);k.part('aout',g)}for(const a of [2453,2650,2846,3042]){const g=P.xlr('f3');rp(g,a,845);k.part('ain',g)}
 {const g=new T.Group;g.add(rb(36.5,22.4,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const q of [-13.6,13.6])put(g,P.cross(2.6),q,0,1.4);rp(g,2770,645);k.part('dc',g)}
 {const g=new T.Group,q=k.mat('#6d1d1c',{roughness:.4,metalness:0});g.add(rb(21,15,1.6,.6,BLK,.3));put(g,rb(15.4,10.6,.1,.4,HOLE),0,0,1.6);const r=k.ext(new T.Shape([[-7.4,0],[7.4,0],[7.4,4.4],[-.2,2],[-7.4,1.2]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.8),q,u(.2));r.rotation.x=Math.PI/2;r.position.set(0,u(4.9),u(1.4));g.add(r);rp(g,2993,618);k.part('power',g)}
 {/* ground post */const g=new T.Group;g.add(cy(5.6,1.2,STEEL,{seg:6}));put(g,cy(4.8,7,STEEL),0,0,1.2);put(g,cy(2,4,STEEL),0,0,8.2);rp(g,3220,840);k.part('gnd',g)}
 {/* 25 pins, female */const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(41,11.6,2,2.6)),[sh(38.2,8.7,1.7,1.8).reverse()],3.6,P.CHR,.35));g.add(pl(sh(38.4,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let i=0;i<25;i++){const a=i<13?-16.6+i*2.77:-15.2+(i-13)*2.77,b=i<13?1.5:-1.4;put(g,rg(.8,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3.1)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*23.6,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*23.6,0,2.6);put(g,cy(1.35,.2,HOLE),a*23.6,0,3.2)}rp(g,2536,1005);k.part('tally',g)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));rp(g,2768,1033);k.part('gpi',g)}{const g=P.de9();rp(g,2922,1003);k.part('rs422',g)}

 /* the multiview, one of the layouts on pages 55 and 56, with the red and yellow box of page 56 */
 C.screen((g,S)=>{const W=1280,H=720;for(const [t,x,y,w,h] of HSMV[S.mv||'B'][0]){g.fillStyle='#1b1e26';g.fillRect(x*W+2,y*H+2,w*W-4,h*H-4);g.fillStyle='#e8eaee';g.font=`600 ${h>.35?46:30}px Barlow,Arial`;g.textAlign='center';g.fillText(String(t),(x+w/2)*W,(y+h/2)*H+12);const c=typeof t=='number'?(S.pgm==t?'#ee1c24':S.pst==t?'#ffd400':0):0;if(c){g.strokeStyle=c;g.lineWidth=8;g.strokeRect(x*W+5,y*H+5,w*W-10,h*H-10)}}});
}
