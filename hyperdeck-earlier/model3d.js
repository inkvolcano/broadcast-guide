/* 3D models of the earlier HyperDecks, in millimetres. s = scene units per mm.
   Every position is measured in the square-on drawings of the 2012, 2014 and 2020 HyperDeck manuals. Rack width 482.6 x 44 mm. */
function HE_BUILD(k,id){
 const M=HE_M[id],rack=M.kind=='rack',s=rack?.025:M.kind=='mini'?.07:.066,T=k.T,P=HDParts(k,s),{u,put}=P,C=P.C,root=k.group(null,0,0,0),part=(i,g,o={})=>k.part(i,g,{zoom:rack?4.6:6,...o});
 const bnc=()=>{const g=P.bnc(11.5);g.remove(g.children[0]);g.remove(g.children[0]);g.add(P.cy(6.5,1.9,P.NI));return g};
 const S0=new HESim(M),wh='#e6e9ec',txt=(f,t,x,y,h=1.6,z=.06,o={})=>put(f,P.text(t,h,{color:wh,...o}),x,y,z);
 const lamp=(m,a,b,key)=>P.lit.push(L=>m.color.copy(C(L[key]?b:a)));
 const brk=(f,x1,x2,y,t,z=.05)=>{const m=k.mat('#c5c9cc'),c=(x1+x2)/2,w=t.length*.62+1.6;for(const x of [x1,x2])put(f,P.bx(.25,2.2,.05,m),x,y+1,z);for(const q of [-1,1]){const e=q<0?x1:x2,i=c+q*w;put(f,P.bx(Math.abs(e-i),.25,.05,m),(e+i)/2,y,z)}txt(f,t,c,y,1.45,z)};
 const usbI=(f,x,y,z=.06)=>{const g=new T.Group,m=k.mat(wh);g.add(P.bx(7,.4,.05,m));put(g,P.cy(.8,.05,m),-3.6,0);const a=P.pl([[0,-.7],[1.4,0],[0,.7]],.05,m);put(g,a,3.4,0);const d=P.bx(2.4,.35,.05,m);d.rotation.z=.8;put(g,d,-.6,.8);put(g,P.cy(.6,.05,m),.4,1.7);const e=P.bx(2.4,.35,.05,m);e.rotation.z=-.8;put(g,e,.8,-.8);put(g,P.bx(1,1,.05,m),1.8,-1.7);put(f,g,x,y,z)};
 /* mains inlet with the fuse drawer below, w x h */
 const iecf=(w,h)=>{const g=new T.Group,b=k.mat('#121416',{roughness:.75,metalness:0,envMapIntensity:.25}),d=k.mat('#050606',{roughness:1,metalness:0});g.add(P.rb(w,h,3.2,1.6,b,.5));const o=[[-11.9,-7],[-11.9,3.2],[-7.2,8],[7.2,8],[11.9,3.2],[11.9,-7]],t=w/30;put(g,P.pl(o.map(p=>p.map(v=>v*t)).reverse(),.15,d),0,h*.17,3.2);for(const [x,y] of [[0,3],[-7,-1.6],[7,-1.6]])put(g,P.bx(2*t,4.6*t,1.6,P.NI),x*t,h*.17+y*t,3.2);
  put(g,P.rb(w*.8,h*.29,.5,.6,k.mat('#1c1f21',{roughness:.7,metalness:0,envMapIntensity:.25}),.1),0,-h*.3,3.2);put(g,P.bx(w*.34,h*.1,.3,d),0,-h*.3,3.7);put(g,P.bx(w*.58,.35,.2,k.mat('#3a3e41')),0,-h*.3,3.8);return g};
 const usbmini=()=>{const g=new T.Group,o=[[-4,2],[4,2],[4,-.2],[3,-2],[-3,-2],[-4,-.2]].reverse(),i=o.map(p=>p.map(v=>v*.84));g.add(P.rb(9.4,5.2,.1,.5,P.HOLE));g.add(P.holed(P.shape(o),[i.slice().reverse()],1.6,P.CHR,.1));put(g,P.bx(4.6,1,1.2,k.mat('#17181a')),0,.3,.2);return g};
 const usbb=()=>{const g=new T.Group;g.add(P.holed(P.shape(P.rr(12.2,11.1,.5)),[[[-4.4,-4],[-4.4,2.6],[-2.9,4.1],[2.9,4.1],[4.4,2.6],[4.4,-4]]],2,k.mat('#a9acae',{metalness:.9,roughness:.35}),.2));put(g,P.bx(9,8.4,.1,P.HOLE),0,0,.05);put(g,P.bx(5.4,3,1.7,k.mat('#d9dbd8')),0,-.3,.2);return g};
 const tbolt=()=>{const g=new T.Group,o=[[-4.4,2.9],[4.4,2.9],[4.4,-1],[2.9,-2.9],[-2.9,-2.9],[-4.4,-1]].reverse();g.add(P.holed(P.shape(o),[o.map(p=>p.map(v=>v*.82)).reverse()],1.3,P.CHR,.1));put(g,P.bx(7.6,4.8,.1,P.HOLE),0,.1,.05);put(g,P.bx(5.6,1.3,1,k.mat('#17181a')),0,.6,.1);return g};
 const din=()=>{const g=new T.Group;put(g,P.cy(4.4,1.2,P.GOLD,{seg:6}));put(g,P.rg(3.5,2.7,5.6,P.GOLD),0,0,1.2);put(g,P.rg(3.7,2.7,.6,P.GOLD),0,0,5);put(g,P.cy(2.6,.2,P.WHT),0,0,2.4);put(g,P.cy(.45,3,P.GOLD),0,0,2.4);return g};
 const rca=c=>{const g=new T.Group;put(g,P.cy(5,1,P.NI,{seg:6}));put(g,P.rg(4.1,3.5,7.6,P.NI),0,0,1);put(g,P.rg(3.45,1.7,7,k.mat(c,{roughness:.45})),0,0,1);put(g,P.cy(1.7,.2,P.HOLE),0,0,3);return g};
 const dc=()=>{const g=new T.Group;g.add(P.rg(4.4,3.2,1.4,P.CHR));put(g,P.cy(3.2,.2,P.HOLE));for(const a of [.6,2.17,3.74,5.31]){const b=P.bx(1.4,.6,.3,P.HOLE);b.rotation.z=a;put(g,b,Math.cos(a)*3.8,Math.sin(a)*3.8,1.4)}put(g,P.cy(.9,1.4,P.NI),0,0,.2);return g};
 const screen=(w,h)=>{const g=new T.Group;g.add(P.rb(w+1.4,h+1.4,.5,1,k.mat('#0b0c0d',{roughness:.35}),.2));put(g,k.screen(u(w),u(h),640,(c,cw,ch,st)=>{if(st.t!=null)Object.assign(S0,st);c.save();c.scale(cw/640,ch/480);S0.draw(c);c.restore();const L=S0.lights();P.lit.forEach(f=>f(L,S0))}),0,0,.54);return g};
 const bolt=(f,x,y,z=.06)=>{const m=k.mat(wh);put(f,P.pl([[.5,2.4],[-1.3,-.3],[-.1,-.3],[-.7,-2.4],[1.3,.5],[.1,.5]],.05,m),x,y,z)};
 if(rack){
  const old=id=='st12',ears=!old&&id!='x',D={st12:88,st14:88,pro:128,g12:163}[id],FT=4,W=432,H=43;
  const face=k.mat('#5d6266',{metalness:.3,roughness:.62,envMapIntensity:.5}),skin=k.mat('#3a3e41',{metalness:.2,roughness:.75,envMapIntensity:.4}),line=k.mat('#1b1d1f',{roughness:.8,metalness:0});
  part('body',put(root,P.bx(W,H,D-1,skin),0,0,-(FT+(D-1)/2)),{zoom:12});
  const F=k.face(root,'left',0,0,-u(FT)),R=k.face(root,'right',0,0,-u(FT+D-1)),Z=FT;
  const holes=[];for(const x of [-232.4,232.4])for(const y of [-15.9,15.9])holes.push(P.rr(10.2,7.2,3.4,x,y).reverse());
  put(F,P.holed(P.shape(P.rr(482.6,44,5.8)),holes,FT,face,.4));part('ears',put(F,P.rb(.1,.1,.1,.02,face),-232.4,0,Z),{at:[0,0,0]});
  if(ears)for(const x of [-216.5,216.5])put(F,P.bx(.35,43.4,.06,P.HOLE),x,0,Z);
  const A=(i,g,x,y,o)=>part(i,put(F,g,x,y,Z),o),X=v=>(v-1967.5)*.1242,Y=v=>(259.5-v)*.1242;
  A('ssd1',P.ssd('ssd1'),X(688.5),0,{zoom:4.6});A('ssd2',P.ssd('ssd2'),X(1520.5),0,{zoom:4.6});
  const G={off:'#b9bdc6',ic:'#25282b',icOn:'#25282b'},key=(i,sym,c,y,o={})=>A(i,P.big(sym,{...G,on:'#ffffff',...o}),X(c),Y(y),{press:1});
  [['disp','',2043,187,{text:'DISP'}],['prev','prev',2196,187],['rec','rec',2349,187,{lamp:'rec',on:'#ff2a1f',icOn:'#ffffff'}],['next','next',2502,187],['input','',2656,187,{text:'INPUT'}],['rem','',2809,187,{text:'REM',lamp:'rem'}],['set','',2043,328,{text:'SET'}],['rev','rew',2196,328,{lamp:'rev'}],['play','play',2349,328,{lamp:'play'}],['fwd','ffwd',2502,328,{lamp:'fwd'}],['stop','stop',2656,328,{lamp:'stop'}],['jog','',2809,328,{text:'JOG',lamp:'jog'}]].forEach(a=>key(...a));
  A('lcd',screen(45.1,33.8),X(3143.5),0,{zoom:3.4,az:0,el:0});
  const wl=new T.Group;wl.add(P.rg(17.8,16.9,.4,P.HOLE));const dl=P.dial(16.8,11,{n:0,t:.93,c:'#131517'});wl.add(dl);const dm=P.cy(5.4,.3,k.mat('#0b0c0d',{roughness:.35}));put(wl,dm,9.2,-.2,9.3);A('wheel',wl,X(3543),Y(257),{turn:1,zoom:4});
  if(old||id=='pro'){const g=new T.Group,x=X(3787.5);g.add(P.fr(15,old?7.2:7.6,.08,.35,1,k.mat(wh)));g.add(P.text('SSD',4.4,{color:wh,w:700}));put(F,g,x,old?0:4.2,Z+.02);if(!old)txt(F,'4K',x,-4.6,7,Z+.06,{w:700})}
  if(id=='g12')txt(F,'12G SDI',-225.5,0,3,Z+.06,{w:700});
  /* screws on the top cover, near the front edge; side screw and side vent as pictured for the 12G */
  const tp=k.face(root,'top',0,u(H/2),0);for(const x of [-150,-50,50,150])put(tp,P.cross(3),x,FT+9,0);
  for(const sd of [1,-1]){const g=k.group(root,sd*u(W/2),0,-u(FT));g.rotation.y=sd*Math.PI/2;if(id=='g12'){put(g,P.vent(38,17),sd*122,6,.05);put(g,P.cross(3.2),sd*138,-9,0)}}
  /* rear */
  put(R,P.rb(W-1,H-1,.8,.5,k.mat('#4d5256',{metalness:.3,roughness:.65,envMapIntensity:.45}),.2));const q=.85,B=(i,g,x,y)=>part(i,put(R,g,x,y,q)),t=(a,x,y,h)=>txt(R,a,x,y,h||1.5,q+.05);
  if(old){const x=v=>(v-1967.5)*.1242,y=v=>(259.5-v)*.1242;put(R,P.fr(420,39.5,.25,.5,.6,line),0,0,q);B('dc',dc(),x(334),y(333));t('+12V POWER',x(334),y(395));B('remote',P.de9(),x(521),y(324));t('REMOTE',x(521),y(395));B('eth',P.rj45(),x(736),y(319));t('ETHERNET',x(736),y(395));
   [['sdiin','IN',880],['loop','LOOP OUT',1009],['out1','OUT 1',1138],['out2','OUT 2',1267],['mon','MON OUT',1396],['ref','REF IN',1525]].forEach(a=>{B(a[0],bnc(),x(a[2]),y(322));t(a[1],x(a[2]),y(258))});brk(R,x(828),x(1458),y(397),'SD/HD/3GHD-SDI',q+.05);
   B('hdmiin',P.hdmi(),x(1685),y(347));B('hdmiout',P.hdmi(),x(1869),y(347));t('IN',x(1685),y(306));t('OUT',x(1869),y(306));brk(R,x(1621),x(1933),y(397),'HDMI',q+.05);B('usb',usbmini(),x(2026),y(359));usbI(R,x(2026),y(306),q+.05)}
  else if(id!='pro'){const x=v=>(v-1677.5)*.15623,y=v=>(758.5-v)*.15623;put(R,P.fr(429,40.5,.25,.5,.6,line),0,0,q);B('iec',iecf(29.7,32.8),x(444),y(764));B('remote',P.de9(),x(680),y(808));t('REMOTE',x(680),y(866));B('eth',P.rj45(),x(850),y(806));t('ETHERNET',x(850),y(866));
   [['sdiin','IN',965],['loop','LOOP OUT',1067],['out1','OUT 1',1170],['out2','OUT 2',1272],['mon','MON OUT',1374],['ref','REF IN',1477]].forEach(a=>{B(a[0],bnc(),x(a[2]),y(808));t(a[1],x(a[2]),y(757))});brk(R,x(924),x(1423),y(866),id=='g12'?'SD/HD/3G/6G/12G-SDI':'SD/HD/3GHD-SDI',q+.05);
   B('hdmiin',P.hdmi(),x(1604),y(829));B('hdmiout',P.hdmi(),x(1750),y(829));t('IN',x(1604),y(796));t('OUT',x(1750),y(796));brk(R,x(1554),x(1801),y(866),'HDMI',q+.05);B('usb',usbmini(),x(1875),y(837));usbI(R,x(1875),y(798),q+.05)}
  else{const x=v=>(v-1967.5)*.12435,y=v=>(260-v)*.12435;B('iec',iecf(31.8,35.4),x(355),y(272));t('POWER',x(355),y(112));B('usb',usbb(),x(699),y(181));usbI(R,x(699),y(256),q+.05);B('tb',tbolt(),x(699),y(330));bolt(R,x(699),y(385),q+.05);B('eth',P.rj45(),x(573),y(330));t('ETHERNET',x(573),y(266));B('remote',P.de9(),x(931),y(180));t('REMOTE',x(931),y(113));
   B('hdmiin',P.hdmi(),x(842),y(345));B('hdmiout',P.hdmi(),x(1021),y(345));t('IN',x(842),y(303));t('OUT',x(1021),y(303));brk(R,x(776),x(1088),y(410),'HDMI',q+.05);
   [['yin','Y IN',1172],['yin','B-Y IN',1318],['yin','R-Y IN',1464],['yout','Y OUT',1757],['yout','B-Y OUT',1902],['yout','R-Y OUT',2048],['ref','REF IN',2341]].forEach(a=>{B(a[0],bnc(),x(a[2]),y(179));t(a[1],x(a[2]),y(112))});
   [['sdiin','IN A',1172],['sdiin','IN B',1318],['sdiin','IN C',1464],['sdiin','IN D',1610],['out1','OUT A',1757],['out1','OUT B',1902],['out1','OUT C',2048],['out1','OUT D',2194],['mon','MON OUT',2341]].forEach(a=>{B(a[0],bnc(),x(a[2]),y(327));t(a[1],x(a[2]),y(250),1.3)});brk(R,x(1119),x(1664),y(411),'SD/HD/3G/6G-SDI IN',q+.05);brk(R,x(1704),x(2247),y(411),'SD/HD/3G/6G-SDI OUT',q+.05);
   t('STEREO IN',x(2463),y(140));B('rca',rca('#d9dcda'),x(2463),y(205));B('rca',rca('#a3201c'),x(2463),y(321));t('L',x(2463)-7.2,y(205));t('R',x(2463)-7.2,y(321));
   [['tcin','f3','IN',2655],['tcout','m3','OUT',2845],['ain','f3','CH 1',3036],['ain','f3','CH 2',3226],['aout','m3','CH 1',3416],['aout','m3','CH 2',3605]].forEach(a=>{const g=P.xlr(a[1]);g.scale.setScalar(1.02);B(a[0],g,x(a[3]),y(272));t(a[2],x(a[3]),y(388))});brk(R,x(2564),x(2937),y(411),'TIMECODE',q+.05);brk(R,x(2945),x(3317),y(411),'ANALOG AUDIO IN',q+.05);brk(R,x(3326),x(3696),y(411),'ANALOG AUDIO OUT',q+.05)}
 }else if(M.kind=='mini'){
  const W=140,H=42,FT=6.2,D=143,skin=P.dark('#17191b',.85),face=k.mat('#202326',{metalness:.3,roughness:.6,envMapIntensity:.45});part('body',put(root,P.bx(W,H,D-1,skin),0,0,-(FT+(D-1)/2)),{zoom:9});
  const F=k.face(root,'left',0,0,-u(FT)),R=k.face(root,'right',0,0,-u(FT+D-1)),X=v=>(v-1011)*.0755,Y=v=>(431.5-v)*.0755;put(F,P.rb(W,H,FT,1.6,face,.8));const A=(i,g,x,y,o)=>part(i,put(F,g,x,y,FT),o);
  for(const [i,x,n] of [['sd1',210,'1'],['sd2',327,'2']]){A(i,P.sd(i),X(x),Y(433.5));A(i,P.led(i,1),X(x),Y(221));txt(F,n,X(x),Y(630),2.2,FT+.06)}
  const keyc=(i,kind,t,x,y,o={})=>{const g=new T.Group;g.add(P.rb(13.7,7.4,.35,1.4,P.HOLE));g.add(P.rb(12.8,6.5,1.9,1.1,k.mat('#24272a',{roughness:.5,metalness:0,envMapIntensity:.4}),.4));if(kind){const y0=P.sym(kind,o.c||'#d8dcdf',1.95,.9);g.add(y0);if(o.lamp){const ms=[];y0.traverse(m=>m.material&&ms.push(m.material));P.lit.push(L=>ms.forEach(m=>m.color.copy(C(L[o.lamp]?o.on:o.c||'#d8dcdf'))))}}else{const lb=P.text(t,2.1,{color:'#d8dcdf'});put(g,lb,0,0,1.95)}A(i,g,X(x),Y(y),{press:1})};
  [['play','play','',554,249,{lamp:'play',on:'#ffffff'}],['stop','stop','',754,249,{lamp:'stop',on:'#ffffff'}],['rec','rec','',554,366,{c:'#b81a16',lamp:'rec',on:'#ff3a30'}],['jog','','JOG',754,366],['prev','prev','',554,489],['next','next','',754,489],['disp','','MENU',554,605],['set','','SET',754,605]].forEach(a=>keyc(...a));
  A('lcd',screen(43.2,32.4),X(1244),Y(431),{zoom:4.4,az:0,el:0});const wl=new T.Group;wl.add(P.rg(8.9,8.3,.3,P.HOLE));wl.add(P.dial(8.2,10,{n:0,t:.93,c:'#131517'}));put(wl,P.cy(2.8,.3,k.mat('#0b0c0d',{roughness:.35})),4.4,-.2,8.4);A('wheel',wl,X(1759),Y(425),{turn:1,zoom:4});
  for(const sd of [1,-1]){const g=k.group(root,sd*u(W/2),0,-u(FT));g.rotation.y=sd*Math.PI/2;for(const [v,y] of [[7,10],[7,-10],[34,0],[118,0]])put(g,P.cross(2.8),sd*v,y,0)}
  const rm=k.mat('#1f2224',{metalness:.2,roughness:.7,envMapIntensity:.4});put(R,P.rb(W-1,H-1,.8,.6,rm,.2));const q=.85,x=v=>(v-581)*.0875,y=v=>(335-v)*.0875,B=(i,g,a,b)=>part(i,put(R,g,x(a),y(b),q)),t=(a,b,c,h)=>txt(R,a,x(b),y(c),h||1.6,q+.05);
  B('iec',iecf(27.8,35.9),-15,320);B('usb',P.usbc(),281,269);t('USB-C',281,310);B('eth',P.rj45(),281,440);t('ETHERNET PoE+',281,532);put(R,P.cy(1.05,.1,P.HOLE),x(400),y(511),q);B('refout',bnc(),493,203);t('REF OUT',493,310);B('ref',bnc(),493,417);t('REF IN',493,532);B('hdmiout',P.hdmi(),790,243);t('HDMI OUT',790,310);B('remote',P.de9(),790,416);t('REMOTE IN',790,532);B('out1',bnc(),1015,204);B('out1',bnc(),1223,204);t('SDI OUT',1119,310);t('A',925,130);t('B',1133,130);B('sdiin',bnc(),1223,417);t('SDI IN',1223,532);
 }else{
  const W=155.6,D=110.6,H=27.1,q=v=>D-v,L=-W/2,Rr=W/2,ex=(pts,h,y,m)=>{const g=new T.Group,o=k.ext(P.shape(pts),u(h),m,0);o.rotation.x=-Math.PI/2;g.add(o);g.position.set(0,u(y),0);root.add(g);return g};
  const blk=P.dark('#101214',.6),gry=k.mat('#6a7075',{metalness:.35,roughness:.6,envMapIntensity:.45}),inn=new T.MeshLambertMaterial({color:'#2a2d30'});
  /* plan: x, distance from the front. The notch is in the left side */
  const nt=[[L+22.7,q(42.5)],[L+22.7,q(70)]],r=2.2,out=[[L+r,0],[Rr-r,0],[Rr,r],[Rr,D-r],[Rr-r,D],[L+r,D],[L,D-r],[L,q(25.7)],...nt,[L,q(82.7)],[L,r]],inset=(d)=>[[L+d+r,d],[Rr-d-r,d],[Rr-d,d+r],[Rr-d,D-d-r],[Rr-d-r,D-d],[L+d+r,D-d],[L+d,D-d-r],[L+d,q(25.7)-d*.6],[L+22.7+d,q(42.5)-d*.6],[L+22.7+d,q(70)+d*.6],[L+d,q(82.7)+d*.6],[L+d,d+r]];
  const yb=-H/2,sl=6.45,fr=9.65;
  const bd=new T.Group;root.add(bd);const lay=(p,h,y,m)=>{const g=ex(p,h,y,m);bd.add(g)};
  lay(out,H/2-sl,sl,blk);lay(out,H/2-sl,yb,blk);
  /* middle layer, with the pocket for the SSD */
  const a=q(18.4),b=q(92.2),pk=L+104;lay([[L+r,0],[Rr-r,0],[Rr,r],[Rr,D-r],[Rr-r,D],[L+r,D],[L,D-r],[L,a],[pk,a],[pk,b],[L,b],[L,r]],2*sl,-sl,blk);
  /* grey panel along the left side and into the notch */
  const gz=(x0,pts)=>{for(const [h,y] of [[fr-sl,sl],[fr-sl,-fr]])lay(pts,h,y,gry)};const e=.12;gz(0,[[L-e,q(102.2)],[L+3,q(102.2)],[L+3,q(83.5)],[L+24,q(71)],[L+24,q(41.5)],[L+3,q(24.9)],[L+3,q(8.3)],[L-e,q(8.3)],[L-e,q(25.7)],[L+22.7-e,q(42.5)],[L+22.7-e,q(70)],[L-e,q(82.7)]]);
  for(const [v0,v1] of [[8.3,18.4],[92.2,102.2]])lay([[L-e,q(v1)],[L+1,q(v1)],[L+1,q(v0)],[L-e,q(v0)]],2*sl,-sl,gry);
  part('body',bd,{zoom:9,at:[u(20),u(H/2),-u(50)],n:[0,1,0]});
  /* rubber mat on the base */
  const mat=ex(inset(2),1.4,yb-1.4,k.mat('#3a3d3f',{roughness:.95,metalness:0,envMapIntensity:.35}));part('mat',mat,{n:[0,-1,0],zoom:9});
  /* slot: connector at the end, SSD */
  const sg=new T.Group;put(sg,P.bx(.6,2*sl,b-a>0?1:a-b,inn),pk-.4,0,-(a+b)/2);put(sg,P.bx(4,5,34,k.mat('#15171a')),pk-2.6,-1.5,-(a+b)/2-8);const ssd=new T.Group;put(ssd,P.rb(100,69.85,9.5,1,k.mat('#8b9094',{metalness:.5,roughness:.5,envMapIntensity:.5}),.5));ssd.children[0].rotation.x=-Math.PI/2;ssd.children[0].position.y=-u(4.75);put(ssd,P.bx(62,.1,44,k.mat('#5b6064',{metalness:.2,roughness:.7,envMapIntensity:.4})),0,5.3,0);put(sg,ssd,L+53,-.6,-(a+b)/2);root.add(sg);P.lit.push((x,S)=>ssd.visible=S.slots.ssd1.on);part('ssd1',sg,{n:[-1,0,0],at:[-u(W/2-24),0,-u(55)],az:-62,el:24,zoom:7});
  const F=k.face(root,'left',0,0,0),R=k.face(root,'right',0,0,-u(D)),Le=k.face(root,'front',-u(W/2),0,0),X=v=>(v-1003)*.0834,Y=v=>(329-v)*.0834;
  const sb=(f,x,y,z)=>{const g=new T.Group;g.add(P.fr(6.6,3.6,.06,.25,.7,k.mat('#c9cdd0')));g.add(P.text('SSD',2.1,{color:'#c9cdd0',w:700}));put(f,g,x,y,z)};sb(Le,-(q(13.3)),0,.15);
  put(F,P.rb(133,13.6,.25,1.4,k.mat('#5b6165',{metalness:.35,roughness:.6,envMapIntensity:.45}),.05));
  const key=(i,kind,x,o={})=>{const g=new T.Group;g.add(P.rb(9.6,9.6,.3,1.5,P.HOLE));g.add(P.rb(8.9,8.9,1.3,1.3,k.mat('#666c71',{roughness:.55,metalness:.1,envMapIntensity:.4}),.3));let y0;if(kind=='pw'){y0=new T.Group;const c=P.ink('#e2e5e7'),ri=k.mesh(new T.RingGeometry(u(1.15),u(1.5),30,1,Math.PI*.66,Math.PI*1.68),c),b2=k.mesh(new T.PlaneGeometry(u(.36),u(1.5)),c);y0.add(P.flat(ri),P.flat(b2));b2.position.y=u(1.1);y0.position.z=u(1.35)}else if(kind)y0=P.sym(kind,'#e2e5e7',1.35,.95);else y0=null;if(y0){g.add(y0);const ms=[];y0.traverse(m=>m.material&&ms.push(m.material));if(o.lamp)P.lit.push(L=>ms.forEach(m=>m.color.copy(C(L[o.lamp]?o.on:'#e2e5e7'))))}else put(g,P.text('DISP',2,{color:'#e2e5e7'}),0,0,1.35);part(i,put(F,g,X(x),0,.25),{press:.05,zoom:5})};
  [['rec','rec',298,{lamp:'rec',on:'#ff3a30'}],['prev','prev',460],['stop','stop',622,{lamp:'stop',on:'#ffffff'}],['play','play',784,{lamp:'play',on:'#3cff6a'}],['next','next',946],['disp','',1107],['power','pw',1269]].forEach(a=>key(...a));
  const led=(i,x,f)=>{const g=new T.Group;g.add(P.cy(.65,.1,P.HOLE));const m=P.ink('#24292b'),d=P.flat(k.mesh(new T.CircleGeometry(u(.5),18),m));put(g,d,0,0,.12);P.lit.push(L=>m.color.copy(C(f(L)||'#24292b')));part(i,put(F,g,X(x),Y(310),.32))},GR='#2dff62';
  led('vled',1433,L=>L.vid&&GR);led('sled',1537,L=>L.ssd==1&&GR);[1638,1662,1686,1710].forEach((x,i)=>led('bled',x,L=>L.bat>i&&GR));txt(F,'VIDEO',X(1433),Y(349),1.7,.32);{const g=new T.Group;g.add(P.rb(5.6,2.4,.05,.5,k.mat(wh)));put(g,P.text('SSD',1.7,{color:'#33373a',w:700}),0,0,.1);put(F,g,X(1537),Y(349),.3)}{const g=new T.Group,m=k.mat(wh);g.add(P.fr(4,1.9,.06,.25,.2,m));put(g,P.bx(.4,.9,.06,m),2.25,0,.03);put(g,P.pl([[-1.7,-.7],[.6,-.7],[-.6,.7],[-1.7,.7]],.05,m),0,0,0);put(F,g,X(1674),Y(349),.3)}
  const x=v=>(v-576.5)*.1486,y=v=>(184-v)*.1486,q0=.05,B=(i,g,a,b)=>part(i,put(R,g,x(a),y(b),q0),{zoom:5}),t=(a,b,c)=>txt(R,a,x(b),y(c),1.5,.06);
  B('dc',dc(),231,201);t('+12V POWER',231,151);B('hdmiin',P.hdmi(),362,211);t('HDMI IN',362,151);B('hdmiout',P.hdmi(),519,211);t('HDMI OUT',519,151);put(R,P.rb(23.2,12.3,.12,1.6,k.mat('#050607',{roughness:1,metalness:0}),0),x(689),y(208.5),0);B('sdiin',din(),652,211);t('SDI IN',652,151);B('out1',din(),726,211);t('SDI OUT',726,151);B('usb',usbmini(),903,221);usbI(R,x(903),y(151));
  k.screens.push(st=>{if(st.t!=null)Object.assign(S0,st);const L=S0.lights();P.lit.forEach(f=>f(L,S0))});
 }
 P.backlight(root);P.finish(root);
}
