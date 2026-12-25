/* Datavideo HS-2800 in 3D, with eight inputs, as the drawings show it. The case is that of the HS-2850: ../datavideo-hs2850/case.js.
   Buttons: drawing on page 7; strip under the screen: page 14; rear: page 11. Positions were measured in the pictures of the PDF. */
function buildHS2800(k){
 const C=HSCase(k),{T,u,put,rb,cy,bx,rg,pl,top,tp,sp,RZ,cA,cB,on,col,dk,HOLE,BLK,STEEL,CHR,tx,sheet,group,button,re,RD,st}=C,P=C;
 const L=id=>S=>S.lamp?.[id]||0,GREY=new T.MeshBasicMaterial({color:col('#a3a8b1'),toneMapped:false});
 const mark=(g,r,h)=>{const e=P.flat(new T.Mesh(new T.RingGeometry(u(r-.16),u(r+.16),40),GREY));e.position.z=u(h);g.add(e);return g};
 /* control panel: picture of page 7, 2.143 px per mm across, 0.4745 mm per px from front to back */
 const X=p=>(p-471.8)/2.143,D=p=>101.8+(267-p)*.4745,A=72,B=121,up=(id,part,t,a,b,q={})=>mark(button(tp,id,part,t,X(a),D(b),17.1,17.1,L(id),{z:RZ,...q}),6.4,6.05);
 up('fs','fs','FS',117,A,{hs:2.4});up('aux','aux','AUX',117,B,{hs:2.4});up('lu','level','au',190.7,A,{icon:1});up('ld','level','ad',190.7,B,{icon:1});
 up('pc','pc','PC\nCONTROL',244,A,{hs:1.6});up('up','arrows','au',286.5,A,{icon:1});up('enter','enter','ENTER',329,A,{hs:1.9});up('lt','arrows','al',244,B,{icon:1});up('dn','arrows','ad',286.5,B,{icon:1});up('rt','arrows','ar',329,B,{icon:1});
 [['h1',382,A],['v1',424.5,A],['c2',467,A],['m2',382,B],['circle',424.5,B],['diamond',467,B]].forEach(([t,a,b],i)=>up('w'+(i+1),'wipes',t,a,b,{icon:1}));up('inv','inv','INV',509.5,A,{hs:2.2});up('mix','mix','MIX',509.5,B,{hs:2.2});up('fix','fix','FIX\nA+V',552,A);up('freeze','freeze','FREEZE',552,B,{hs:1.7});
 up('l1','logo','LOGO\n1',604.6,A);up('l2','logo','LOGO\n2',647.5,A);up('timer','timer','TIMER',604.6,B);up('clock','clock','CLOCK',647.5,B);
 [735,776.5].forEach((a,i)=>{up('g'+(i+1),'pip','PIP '+(i+1),a,A);up('v'+(i+1),'pip','PIP '+(i+1),a,B)});[819,862].forEach((a,i)=>{up('g'+(i+3),'dsk','DSK '+(i+1),a,A);up('v'+(i+3),'dsk','DSK '+(i+1),a,B)});
 for(const [r,b,part] of [['p',267,'pgm'],['q',346,'pvw']]){tp(rb(245,21,.1,1,HOLE),X(346.4),D(b),.02);for(let i=1;i<14;i++)mark(button(tp,r+i,part,i<13?String(i):'BG',X(107+(i-1)*39.92),D(b),17.8,17.8,L(r+i),{hs:2.6}),6.6,6.05)}
 [788,830.5,873].forEach((a,i)=>mark(button(tp,'s'+(i+1),'speed',String(i+1),X(a),D(250),13.8,13.8,L('s'+(i+1)),{hs:2.4}),5,6.05));
 mark(button(tp,'ftb','ftb','FTB',X(830),D(296),19,19,L('ftb'),{hs:2.2}),6.6,6.05);mark(button(tp,'cut','cut','CUT',X(788),D(346),19,19,L('cut'),{hs:2.4}),6.6,6.05);mark(button(tp,'auto','auto','AUTO\nTAKE',X(873),D(346),19,19,L('auto'),{hs:2}),6.6,6.05);
 for(const [b,hi] of [[278.5,1],[355.5,0]]){const m=new T.MeshBasicMaterial({color:'#123'}),e=P.flat(rb(5,2.6,.3,.4,m));tp(rb(6.4,3.8,.1,.6,HOLE),X(748),D(b),.02);tp(e,X(748),D(b),.1);k.part('barled',e);on.push(S=>e.traverse(o=>o.isMesh&&o.material.color.copy(col((hi?S.bar>=1:!(S.bar>0))?'#3cff6a':'#1d3b28'))))}
 button(tp,'lcd','lcd','',X(54),D(138.5),9.6,9.6,L('lcd'),{H:4});button(tp,'icom','lcd','',X(54),D(169),9.6,9.6,L('icom'),{H:4});

 /* sloping strip: picture of page 14, 2.514 px per mm */
 const x=p=>(p-554)/2.514,d=p=>273.4-(p-36.5)*.471,ck=(id,part,t,a,b,hs)=>mark(button(sp,id,part,t,x(a),d(b),14.2,14.2,L(id),{H:4.6,hs}),5.6,4.65);
 [348,400,452.3,504.5].forEach((a,i)=>{ck('i'+(i+1),'chan',String(i+1),a,25.5,2.8);ck('i'+(i+5),'chan',i?'AUX\n'+i:'5',a,63.5,i?2:2.8)});ck('iall','all','ALL',296,43.5,2.4);ck('imute','mute','MUTE',555,43.5,2);
 {const g=new T.Group;g.add(k.frame(u(6.6),u(14.2),u(1.1),u(.6),u(.6),STEEL));g.add(rb(5.8,13.4,.1,.3,HOLE));put(g,rb(2,11.4,.9,.2,k.mat('#e9ebec',{roughness:.5})),1.2,0,.1);sp(g,x(99.3),d(71));k.part('monusb',g)}
 {/* combined XLR and 6.3 mm jack socket */const g=new T.Group;g.add(rg(12.6,9.6,2.2,BLK));g.add(cy(9.6,.3,HOLE));put(g,cy(9.4,.8,dk('#17181b',.6)),0,0,.2);put(g,rg(4.6,3.2,.7,dk('#2b2d31',.5)),0,0,1);put(g,cy(3.2,.1,HOLE),0,0,1.05);for(let i=0;i<3;i++){const a=(i*120+90)*Math.PI/180;put(g,cy(1.3,.1,HOLE),Math.cos(a)*-7,Math.sin(a)*-7,1.02)}const t=rb(9.4,5,2,1,CHR,.3);put(g,t,0,11,.6);put(g,P.text('PUSH',1.7,{color:'#222'}),0,11,2.7);for(const q of [[-10,10.6],[10,-10.6]]){put(g,cy(3,1.4,BLK),q[0],q[1],0);put(g,P.cross(2.1),q[0],q[1],1.4)}sp(g,x(155),d(62));k.part('mic',g)}
 {const g=new T.Group;g.add(rb(8.4,10,1,.5,BLK,.2));put(g,rb(5.8,7.4,.1,.3,HOLE),0,0,1);put(g,rb(5.2,3.4,1.5,.3,dk('#33363c',.5),.2),0,1.6,1);sp(g,x(211.5),d(76));k.part('micmode',g)}
 [['mhdmi','HDMI',684,0,'msrc'],['mblue','BLUE',723,0,'mtest'],['mptn','PTN',773.7,0,'mtest'],['mup','UP\n\u25b2',814.5,0,'mnav'],['mmenu','MENU',854.3,0,'mnav'],['maspect','ASPECT',893.5,0,'mview'],['mmute','MUTE',944.5,0,'mvol'],['mmv','PVW',684,1,'msrc'],['mpgm','PGM',723,1,'msrc'],['mpip','PIP',773.7,1,'mview'],['mdown','DOWN\n\u25bc',814.5,1,'mnav'],['menter','ENTER',854.3,1,'mnav'],['mvd','VOL-',893.5,1,'mvol'],['mvu','VOL+',944.5,1,'mvol'],['mpwr','PWR',994.5,.5,'mpwr']].forEach(([id,t,a,r,part])=>button(sp,id,part,t,x(a),d(36.5+r*30.6),11.8,11.8,L(id),{H:4.4,hs:1.55,cap:'#8d9097',face:'#a9acb3'}));
 C.jack('phones',D(86),4.4);C.jack('headset',D(238),3.4);

 /* printing on the strip */
 {const f=1/2.514,x0=60,x1=600,h=90*.471/cB;sheet(st,(x1-x0)*f,h,.12,x(330),(d(45)-248.7)/cB,g=>{const X=a=>(a-x0)*f,Y=b=>b*.471/cB,t=(q,a,b,o)=>tx(g,q,X(a),Y(b),1.75,o),ln=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.stroke()};g.lineWidth=.35;
  t('MIC',150,22,{w:7});t('USB LIGHT',99.6,48.5,{w:16.4});t('MIC MODE',224.6,57,{w:18.6});t('DYNAMIC',249,69,{w:15.4});t('CONDENSER',252,81.5,{w:17});ln([221,69],[227,69]);ln([221,81.5],[227,81.5]);t('MUTE',555,19.5,{w:9});
  group(g,X(270.5),Y(11.5),X(529.5)-X(270.5),Y(81.5)-Y(11.5),'CALL',8.6,{dx:X(306.5)-X(400)});g.clearRect(X(326),Y(11.5)-.6,X(521)-X(326),1.2);
  /* USB sign, small lamp, microphone */ln([87,38],[108,38]);g.beginPath();g.arc(X(87),Y(38),.7,0,7);g.fill();ln([92,38],[96,34],[101,34]);ln([95,38],[99,42],[103,42]);
  g.save();g.translate(X(75),Y(71));for(let i=0;i<5;i++){const a=(30+i*30)*Math.PI/180;g.beginPath();g.moveTo(Math.cos(a)*2,Math.sin(a)*2);g.lineTo(Math.cos(a)*3.1,Math.sin(a)*3.1);g.stroke()}g.beginPath();g.moveTo(-1.8,0);g.lineTo(0,-1.8);g.lineTo(1.8,0);g.lineTo(0,1.8);g.fill();g.restore();
  g.save();g.translate(X(168),Y(21));g.rotate(-.5);g.strokeRect(-2.6,-.7,3,1.4);g.beginPath();g.arc(1.2,0,1.2,0,7);g.stroke();for(const r of [2.6,3.6]){g.beginPath();g.arc(1.2,0,r,-.6,.6);g.stroke()}g.restore()},8)}
 /* printing on the raised part and the console */
 const S1=(x0,y0,x1,y1,z,draw)=>{const f=1/2.143,v=.4745/cA;sheet(top,(x1-x0)*f,(y1-y0)*v,z,X((x0+x1)/2),(D((y0+y1)/2)-100)/cA,g=>{const xx=a=>(a-x0)*f,yy=b=>(b-y0)*v;draw(g,xx,yy,(a,b,c,e,n,w,q)=>group(g,xx(a),yy(b),xx(c)-xx(a),yy(e)-yy(b),n,w,q))})};
 S1(84,26,895,160,RZ+.12,(g,x,y,G)=>{g.save();g.strokeStyle='#4b4f59';g.beginPath();g.roundRect(x(90),y(40),x(143)-x(90),y(150)-y(40),4);g.stroke();g.restore();
  G(165.5,35,216,152.5);g.clearRect(x(190.7)-7.6,y(35)-3,15.2,6);tx(g,'AUDIO',x(190.7),y(33),1.9,{w:12.6});tx(g,'LEVEL',x(190.7),y(41.5),1.9,{w:11});G(219.5,35,353.5,152.5,'MENU',11.4);G(357.5,35,576,152.5,'WIPES',11.6);[382,424.5,467].forEach((a,i)=>{tx(g,i+1,x(a),y(44.5),1.8);tx(g,i+4,x(a),y(144.5),1.8)});
  G(709.5,36,887,152,'PROGRAM',20);g.beginPath();g.moveTo(x(709.5),y(94));g.lineTo(x(887),y(94));g.stroke();g.clearRect(x(798)-8.6,y(152)-1.4,17.2,2.8);tx(g,'PRESET',x(798),y(152),1.8,{w:13.4})});
 S1(4,10,936,390,.14,(g,x,y,G)=>{tx(g,'VOL',x(29),y(36),1.8,{w:5.6});tx(g,'+',x(33),y(22),2);tx(g,'-',x(33),y(49),2.2);g.lineWidth=.4;for(const q of [-1,1]){g.beginPath();g.arc(x(56),y(37),9.8,Math.PI+q*.2,Math.PI+q*.92,q<0);g.stroke()}
  tx(g,'LCD',x(40),y(104),1.9,{w:7.6});tx(g,'INTERCOM',x(54),y(216),1.9,{w:20});for(const [t,b,w,c] of [['HEADPHONE',88,20.6,120.5],['HEADSET',243,15.4,268]]){tx(g,t,x(12.5),y(b),1.7,{w,r:Math.PI/2});g.lineWidth=.45;g.beginPath();g.arc(x(14),y(c),2,-Math.PI*.8,Math.PI*.8);g.stroke();for(const q of [-1,1])g.fillRect(x(14)-1.9,y(c)+q*1.7-.7,1.5,1.4)}
  g.lineWidth=.32;G(79,237,612,293.5,'PROGRAM',20.6);G(79,317.5,612,373.5,'PRESET',13.4);G(767,227,892,270,'SPEED',12)});

 /* ---------- rear: picture of page 11, 2.41 px per mm ---------- */
 const Q=2.41,rx=p=>(p-548)/Q,ry=p=>14.3+(286-p)*.4246,rp=(e,a,b,z=0)=>put(re,e,rx(a),ry(b),RD+z);C.rear();
 const seam=(a,b,c,e)=>{const m=bx(Math.abs(c-a)/Q+.4,Math.abs(e-b)*.4246+.4,.12,HOLE);m.castShadow=false;rp(m,(a+c)/2,(b+e)/2,.02)};seam(27,134,1072,134);
 const plate=(a,b,c,e,h,id)=>{const g=rb((c-a)/Q,(e-b)*.4246,h,.3,C.REAR,.15);rp(g,(a+c)/2,(b+e)/2);if(id)k.part(id,g);for(const [p,q,r,s] of [[a,b,c,b],[a,e,c,e],[a,b,a,e],[c,b,c,e]])seam(p,q,r,s)};
 const H=.9;plate(121,145,406,205.5,H);plate(121,232,406,292.5,H);plate(429.5,145,714.5,205.5,H,'in3');plate(426,206.5,748.5,293,H);
 sheet(re,440,131,H+.14+RD,0,66,g=>{const x=a=>rx(a)+220,y=b=>131.5-ry(b),t=(q,a,b,h=2,o)=>tx(g,q,x(a),y(b),h,o),box=(a,b,c,e,q,cx,w)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(e)-y(b),1.4);g.stroke();g.clearRect(x(cx)-w/2-1.4,y(e)-1.4,w+2.8,2.8);t(q,cx,e,2,{w})};g.lineWidth=.35;
  [148.2,186.8,225.5,264.4].forEach((a,i)=>{t(i+1,a,141.5,1.7);t(i+5,a,228.5,1.7)});[457,495.6,534,573].forEach((a,i)=>t(i+9,a,141.5,1.7));
  box(717.5,137,861.5,198.5,'AUDIO OUT',746,17);[[1,723.7],[2,795.3]].forEach(([q,a])=>{t('CH',a,182.5);t(q,a,190)});box(760.8,202.7,1031.5,268.8,'AUDIO IN',898,14);[769.3,834,899.5,964.5].forEach((a,i)=>{t('CH',a,219);t(i+1,a,226.8)});
  t('DC IN',965,182.5,2.1,{w:8.8});t('12V 80W',970,190,2.1,{w:13.2});t('POWER',1023.3,158.2,2.1,{w:11.4});t('TALLY OUT',828.6,304.5,2.1,{w:15.4});t('GPI',905.7,279,2,{w:5});t('RS-422',956.5,304.5,2,{w:10});
  /* ground sign */g.beginPath();g.moveTo(x(1056),y(231));g.lineTo(x(1072.5),y(231));g.lineTo(x(1072.5),y(243));g.stroke();[[6,243],[3.8,245.5],[1.6,248]].forEach(([w,b])=>{g.beginPath();g.moveTo(x(1072.5)-w/2,y(b));g.lineTo(x(1072.5)+w/2,y(b));g.stroke()})},8);
 const bsc=(a,b,r=2.6,z=0)=>{rp(cy(r+1.4,.3,BLK),a,b,z);rp(P.cross(r),a,b,z+.3)};for(const [a,b] of [[103,29],[153.5,46],[283.6,29],[303,46],[795,46],[814.5,29],[944.5,46],[995,29],[888,113],[79,143],[54,197],[54,257],[1019.3,143],[1044,197],[1044,257.5],[133,302.5],[393.5,302.5],[432,302.5],[742,302.5]])bsc(a,b);
 for(const a of [40.3,1058])rp(rg(2.6,1.7,.4,BLK),a,161);
 for(let i=0;i<8;i++){const g=P.xlr('f3');g.children.slice(-2).forEach(c=>g.remove(c));put(g,bx(12,3,2.2,BLK),0,10.4,0);put(g,cy(6.4,.12,k.mat('#101113',{roughness:.45})),0,-.4,2.3);for(let j=0;j<5;j++){const a=Math.PI*(1+j/4),x=Math.cos(a)*4.4,y=Math.sin(a)*4.4+.6;put(g,cy(1.3,.05,HOLE),x,y,2.42);put(g,rg(1.05,.7,.12,P.GOLD),x,y,2.42)}rp(g,102.6+i*72.35,93.7);k.part('belt',g)}
 {/* 15 pins in three rows */const g=new T.Group,sh=(w,h,t)=>[[-w/2+1.4,h/2],[w/2-1.4,h/2],[w/2,h/2-1.6],[w/2-t,-h/2+1.6],[w/2-t-1.5,-h/2],[-w/2+t+1.5,-h/2],[-w/2+t,-h/2+1.6],[-w/2,h/2-1.6]];g.add(P.holed(P.shape(sh(18,10,1.4)),[sh(16,8.2,1.2).reverse()],3,CHR,.3));g.add(pl(sh(16.2,8.4,1.2),2.6,k.mat('#17181b',{roughness:.6})));for(let r=0;r<3;r++)for(let i=0;i<5;i++)put(g,cy(.55,.1,HOLE),-4.6+i*2.3+(r==1?1.1:0),2.3-r*2.3,2.6);for(const a of [-1,1]){put(g,cy(2.9,2.4,STEEL,{seg:6}),a*12.6,0);put(g,cy(1.35,.1,HOLE),a*12.6,0,2.4)}rp(g,890.8,83.7);k.part('monfw',g)}
 {const g=P.hdmi();rp(g,982.8,83.7);k.part('monin',g);for(const a of [950.6,1014.6])rp(P.cross(2),a,83.7)}
 for(let i=0;i<8;i++){const g=rb(14,2.4,.1,1.2,HOLE);rp(g,88.4,165.6+i*9.65,.05);k.part('vents',g)}
 for(const [e,id] of [[0,'in1'],[87,'in2']]){for(const a of [148.2,186.8,225.5,264.4]){const g=P.bnc(10.2);rp(g,a,173+e,H);k.part(id,g)}const g=P.hdmi();rp(g,332.7,175.5+e,H);k.part(id,g);for(const [a,b] of [[133,148],[393.5,148],[167.5,163.5],[244.6,163.5],[374,174]])rp(P.cross(1.9),a,b+e,H);for(const a of [296,387.4])rp(rb(1.7,12,.1,.8,HOLE),a,177.6+e,H+.03)}
 for(const a of [441.7,702.3])rp(P.cross(1.9),a,148,H);
 {const g=P.bnc(10.2);rp(g,446.3,259.8,H);k.part('ref',g)}{const g=new T.Group;g.add(rg(6.8,5,1.4,STEEL));g.add(P.bnc(10.2));rp(g,607.6,227.2,H);k.part('ref',g)}for(const a of [523.7,562.2]){const g=P.bnc(10.2);rp(g,a,259.8,H);k.part('vout',g)}for(const [a,b] of [[463,250],[541.8,250],[432.3,233],[741.8,233]])rp(P.cross(1.7),a,b,H);
 for(const a of [451.2,465.7,480.1,494.8,509.3,523.7,538.2,552.9,639.3,654,668.6,683,697.5,712.2,726.3]){const g=rb(2,7,.1,1,HOLE);rp(g,a,221.7,H+.03);k.part('vents',g)}
 {const g=P.hdmi();rp(g,662.8,262.5,H);k.part('mvout',g)}{const g=P.rj45();rp(g,711.3,254.4,H);k.part('lan',g)}
 for(const a of [753.5,825.5]){const g=P.xlr('m3');rp(g,a,165.3);k.part('aout',g)}for(const a of [801,866.4,931.5,996.6]){const g=P.xlr('f3');rp(g,a,232.5);k.part('ain',g)}
 {const g=new T.Group;g.add(rb(36.3,22.8,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const q of [-13.6,13.6])put(g,P.cross(2.6),q,0,1.4);rp(g,906,166.8);k.part('dc',g)}
 {const g=new T.Group,q=k.mat('#1a1b1e',{roughness:.4,metalness:0});g.add(rb(21,15,1.6,.6,BLK,.3));put(g,rb(15.4,10.6,.1,.4,HOLE),0,0,1.6);const r=k.ext(new T.Shape([[-7.4,0],[7.4,0],[7.4,4.4],[-.2,2],[-7.4,1.2]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.8),q,u(.2));r.rotation.x=Math.PI/2;r.position.set(0,u(4.9),u(1.4));g.add(r);rp(g,980,157.5);k.part('power',g)}
 {const g=new T.Group;g.add(cy(5,1.2,STEEL,{seg:6}));put(g,cy(4.8,7,STEEL),0,0,1.2);put(g,cy(2,4,STEEL),0,0,8.2);rp(g,1055.6,231);k.part('gnd',g)}
 {/* 25 pins, female */const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(41,11.6,2,2.6)),[sh(38.2,8.7,1.7,1.8).reverse()],3.6,P.CHR,.35));g.add(pl(sh(38.4,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let i=0;i<25;i++){const a=i<13?-16.6+i*2.77:-15.2+(i-13)*2.77,b=i<13?1.5:-1.4;put(g,rg(.8,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3.1)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*23.6,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*23.6,0,2.6);put(g,cy(1.35,.2,HOLE),a*23.6,0,3.2)}rp(g,828.3,286.5);k.part('tally',g)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));rp(g,905.5,295);k.part('gpi',g)}{const g=P.de9();rp(g,956.6,286.5);k.part('rs422',g)}

 /* the multiview: layout chosen in the practice panel */
 C.screen((g,S)=>{const W=1280,H=720;for(const [t,x,y,w,h] of HSMV[S.mv||'C'][0]){g.fillStyle='#1b1e26';g.fillRect(x*W+2,y*H+2,w*W-4,h*H-4);g.fillStyle='#e8eaee';g.font=`600 ${h>.35?46:30}px Barlow,Arial`;g.textAlign='center';g.fillText(String(t),(x+w/2)*W,(y+h/2)*H+12);const c=typeof t=='number'?(S.pgm==t?'#ee1c24':S.pst==t?'#ffd400':0):0;if(c){g.strokeStyle=c;g.lineWidth=8;g.strokeRect(x*W+5,y*H+5,w*W-10,h*H-10)}}});
}
