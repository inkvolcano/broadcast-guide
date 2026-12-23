// AJA FS2, 3D model. Case 438.1 x 368.3 x 44.4 mm (manual p. 107), 482.6 mm wide with the rack ears (19 inch rack).
// Positions are read from the photos in the manual, p. 13 (front, 0.245 mm per pixel) and p. 19 (back, 0.223 mm per pixel). s = scene units per millimetre.
const build=k=>{
 const s=.0245,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,T=k.T,u=P.u,TX=(t,{h,...o})=>P.text(t,h,o),W=438.1,H=44.4,D=368.3,part=(id,g,q={})=>k.part(id,g,{zoom:4.6,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),grey=M('#333430',.72),back=M('#272624',.72),top=P.paint('#343531',.78),INK='#f0f2f4';
 const root=k.group(null,0,0,0);root.add(k.put(new T.Group,new T.Group));
 // photo pixels to millimetres. a, b: left and right half of the front photo; c, d: of the back photo
 const fx=X=>(X-999.85)*.24497,fy=Y=>(100.7-Y)*.2455,a=X=>X*.51,b=X=>1020+X*.51,ya=Y=>Y*.51,yb=Y=>Y*.51-207.5,rx=X=>(X-998.5)*.22261,ry=Y=>(118.2-Y)*.226,c=X=>X/2,d=X=>1000+X/2,yd=Y=>(Y-470)/2;
 // ---- case
 put(root,rb(W,H,D-6,.8,top,.3),0,0,-D/2);
 const ear=q=>{const x0=-W/2,x1=-241.3,w=x0-x1,cx=(x0+x1)/2,hx=fx(51.5),g=P.holed(P.rr(w,H-.4,3.2),[P.rr(9.2,6,2.95,hx-cx,fy(35.2)),P.rr(9.2,6,2.95,hx-cx,fy(165.8))],3,grey,.35),h=k.group(root,0,0,u(D/2-3));if(q>0)h.scale.x=-1;put(h,g,cx,0,0);part('ears',h,{zoom:6,at:[u(q*(241.3-w/2)),0,u(D/2)]})};ear(-1);ear(1);
 put(root,rb(W-.6,H-.2,5.5,.7,grey,.45),0,0,D/2-5.5);put(root,bx(W-2,H-3,2.6,HOLE),0,0,D/2-4.8);
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2-1)),fp=(id,g,X,Y,z=0,q)=>part(id,put(F,g,fx(X),fy(Y),z),q),con=(id,g,X,Y,q)=>part(id,put(R,g,rx(X),ry(Y),0),q);
 const lab=(t,X,Y,h=1.9,q={})=>put(F,TX(t,{h,color:INK,w:600,...q}),fx(X),fy(Y),.12),tag=(t,X,Y,h=2,q={})=>put(R,TX(t,{h,color:INK,...q}),rx(X),ry(Y),.14);
 // ---- front: name, remote light, buttons
 lab('FS2',a(498),ya(205),4.5,{color:'#6aa9dc',w:700});
 const COL={b:'#5cb4ff',r:'#ff2a2a',g:'#35e05a',a:'#ffb020'},led=(id,n,X,Y)=>{const g=new T.Group;g.add(rg(2.45,1.95,.5,P.dk('#1d1f22',.5)));const m=k.mat('#5c6270',{roughness:.12,metalness:0}).clone(),q=k.mesh(new T.SphereGeometry(u(2),24,12,0,Math.PI*2,0,Math.PI/2),m);q.rotation.x=Math.PI/2;q.scale.y=.6;put(g,q,0,0,.4);const f=P.flat(cy(1.5,.1,P.ink('#ffffff'),{top:1.5}));f.material.transparent=true;f.material.opacity=.85;put(g,f,0,0,1.55);fp(id,g,X,Y,0,{zoom:3.4});P.lit.push(L=>{const v=COL[L.led?.[n]];m.color.set(v||'#4d5260').convertSRGBToLinear();f.visible=!!v;if(v)f.material.color.set(v).convertSRGBToLinear()})};
 led('lrem','REMOTE',a(401),ya(266));lab('Remote',a(400),ya(312),1.9);
 const key=(id,sim,t,X,Y)=>{const g=new T.Group,off='#dcdcda';g.add(rb(11.2,11.2,.25,2.2,HOLE));const cap=rb(10.4,10.4,3.4,1.9,k.mat('#e9e9e7',{roughness:.42,metalness:0}).clone(),.6);g.add(cap);const f=P.flat(rb(9,9,3.45,1.5,P.ink(off)));g.add(f);const gl=P.flat(rb(13.6,13.6,.12,3.4,P.ink('#dbe9f2')));gl.material.transparent=true;gl.material.opacity=.5;g.add(gl);const w=t.split(' ');put(g,TX(w[0],{h:1.7,color:'#1b1d20',w:600}),0,w[1]?1.1:0,3.55);if(w[1])put(g,TX(w[1],{h:1.7,color:'#1b1d20',w:600}),0,-1.5,3.55);P.lit.push(L=>{const on=L.btn?.[sim];f.material.color.set(!L.on?'#96999c':on?'#ffffff':off).convertSRGBToLinear();gl.visible=!!on});fp(id,g,X,Y,0,{press:1,zoom:3.8})};
 FS_BTNS.forEach((q,i)=>key('b'+q.k.toLowerCase(),q.k,q.t,a([629,757,884,1011,1138][i%5]),ya(i<5?137:263)));
 // ---- display
 {const x0=fx(a(1409)),x1=fx(b(53)),y0=fy(ya(318)),y1=fy(ya(77)),cx=(x0+x1)/2,cy0=(y0+y1)/2;put(F,rb(x1-x0,y1-y0,.9,1.4,P.dk('#05070f',.3),.25),cx,cy0,0);const S0=new Fs2Sim,lcd=k.screen(u(69),u(21.6),1280,(g,w,h,st)=>{Object.assign(S0,st);S0.draw(g);P.setLights(S0.lights())}),g=k.group(F,u((fx(740.5)+fx(1022))/2),u(fy(105)),u(1.05));g.add(lcd);part('lcd',g,{zoom:4.6,az:0,el:0})}
 // ---- knobs: ribbed skirt and dished cap
 const knob=(id,t,X,L)=>{const g=new T.Group,m=P.dk('#17181a',.6),e=P.dk('#25272a',.5);g.add(cy(7.4,.8,P.dk('#0c0d10',.7)));put(g,cy(6,12.5,m,{top:5.7}),0,0,.8);for(let i=0;i<9;i++){const q=(i+.2)*Math.PI*2/9,p=[];for(let j=0;j<=6;j++){const z=q-.27+j*.09;p.push([Math.cos(z)*6.9,Math.sin(z)*6.9])}for(let j=6;j>=0;j--){const z=q-.27+j*.09;p.push([Math.cos(z)*5.6,Math.sin(z)*5.6])}put(g,pl(p,10.6,e,.3),0,0,1)}put(g,rg(5.7,4.9,.7,m),0,0,13.3);put(g,cy(4.9,.3,P.dk('#0b0c0e',.6)),0,0,13.3);fp(id,g,X,103,0,{turn:1,press:1,zoom:4});lab(t,L,54,1.95)};
 knob('sel','SELECT',b(289),b(281));knob('adj','ADJUST',b(631),b(623));
 // ---- lights
 const Y=[516,577,637,698].map(yb);
 [['VIN','vin','VID IN',993,1062],['UFC','ufc','UFC',1000,1050],['PROC','proc','PROC AMP',978,1080],['FMT','fmt','FMT ERR',988,1075]].forEach(([n,id,t,l,r],i)=>{led(id,n+1,b(937),Y[i]);led(id,n+2,b(1115),Y[i]);lab(t,b(1028),Y[i]-1.3,1.95);for(const [x0,x1] of [[958,l],[r,1096]])put(F,bx(fx(b(x1))-fx(b(x0)),.3,.05,P.ink(INK)),(fx(b(x0))+fx(b(x1)))/2,fy(Y[i]-1),.05)});
 [['REF','lref','PWR1','ps','PWR 1'],['KEYER','keyer','PWR2','ps','PWR 2'],['LAN','llan','ID','lid','ID'],['EXT','lext','ALARM','alarm','ALARM']].forEach(([n,id,m,jd,t],i)=>{led(id,n,b(1292),Y[i]);led(jd,m,b(1470),Y[i]);lab(n,b(1327),Y[i]-1,1.95,{align:'left'});lab(t,b(1509),Y[i]-1,1.95,{align:'left'})});
 // ---- back. The photo gives X from the left as you look at the back
 put(R,rb(W-.6,H-.6,1.5,.8,back,.3),0,0,-1.5);
 const box=(x0,x1,y0,y1,t,tx)=>{const l0=rx(x0),l1=rx(x1),h0=ry(y1),h1=ry(y0);put(R,P.outline(l1-l0,h1-h0,2.4,(l0+l1)/2,(h0+h1)/2,.35),0,0,.1);put(R,bx(t.length*1.12+2,1,.03,back),rx(tx),h1-.18,.11);put(R,TX(t,{h:2.1,color:INK}),rx(tx),h1-.18,.16)};
 box(c(383),c(878),c(68),c(398),'AES/EBU Audio',c(629));box(c(880),c(1371),c(68),c(398),'Bal Analog Audio',c(1138));
 for(const [x0,x1,t,tx] of [[5,196,'Fiber',101],[198,505,'SDI',343],[508,814,'HDMI',660],[817,1292,'Component',1052],[1294,1452,'Composite',1372],[1454,1612,'Ref Loop',1531]])box(d(x0),d(x1),yd(535),yd(864),t,d(tx));
 // mains inlet: q = 1 has its cut corners on the right, -1 on the left
 const iec=q=>{const g=new T.Group,B=P.dk('#141518',.55),o=[[-7.4,12.4],[4.4,12.4],[9,7.8],[9,-7.8],[4.4,-12.4],[-7.4,-12.4]].map(p=>[p[0]*q,p[1]]);if(q>0)o.reverse();g.add(P.holed(P.rr(24.2,31,2),[o],5,B,.7));g.add(pl(o,.2,HOLE,0));for(const [x,y] of [[-1.6,7.6],[2.9,0],[-1.6,-7.6]])put(g,bx(4,1.6,4.6,NI),x*q,y,.1);return g};
 con('ac',iec(-1),c(238),c(262));con('ac',iec(1),d(1757),yd(730));tag('P/S 1',c(158),c(92),2.8);tag('100-240V~\n50/60Hz 0.9A',c(271),c(95),1.9);tag('P/S 2',d(1681),yd(554),2.8);tag('100-240V~\n50/60Hz 0.9A',d(1790),yd(554),1.9);
 for(const [X,Q] of [[c(88),c(105)],[c(88),c(241)],[c(88),c(376)],[d(1906),yd(573)],[d(1906),yd(707)],[d(1906),yd(842)]])put(R,cy(1.35,.1,HOLE),rx(X),ry(Q),.05),put(R,rg(2.2,1.35,.12,back),rx(X),ry(Q),0);
 const tri=(X,Q,m)=>{const g=new T.Group,q=P.ink(INK),sh=k.shape([[-4,-3.2],[4,-3.2],[0,3.8]].map(p=>p.map(u)));sh.holes.push(new T.Path([[0,2.5],[2.9,-2.6],[-2.9,-2.6]].map(p=>new T.Vector2(...p.map(u)))));const o=k.mesh(new T.ShapeGeometry(sh),q);P.flat(o);g.add(o);const z=p=>{const n=k.mesh(new T.ShapeGeometry(k.shape(p.map(v=>v.map(u)))),q);P.flat(n);n.material.side=T.DoubleSide;g.add(n)};if(m){z([[-.35,1.1],[.35,1.1],[.2,-1],[-.2,-1]]);z([[-.3,-1.4],[.3,-1.4],[.3,-2],[-.3,-2]])}else{z([[.4,1.4],[-.7,-.5],[0,-.4]]);z([[-.1,-.1],[.7,0],[-.4,-2.1]])}put(R,g,rx(X),ry(Q),.12)};
 tri(c(75),c(180),1);tri(c(78),c(328),0);tri(d(1911),yd(641),1);tri(d(1914),yd(790),0);
 con('aesin',P.dsub(25,38.6,23.9,1),c(630),c(146));con('aesout',P.dsub(25,38.6,23.9,1),c(630),c(322));con('anain',P.dsub(25,38.6,23.9,1),c(1128),c(146));con('anaout',P.dsub(25,38.6,23.9,1),c(1128),c(322));
 tag('Ch. 1-16 In',c(620),c(206));tag('Ch. 1-16 Out',c(630),c(377));tag('Ch. 1-8 In',c(1132),c(206));tag('Ch. 1-8 Out',c(1132),c(377));
 con('rs422',P.dsub(15,17.2,12.5),c(1546),c(147));con('gpi',P.dsub(15,17.2,12.5),c(1546),c(320));tag('RS-422',c(1542),c(82));tag('GPI',c(1539),c(251));
 tag('www.aja.com',c(1830),c(144),2);
 {const g=new T.Group;g.add(rg(1.75,1.25,.4,HOLE));const f=P.flat(cy(1.25,.45,P.ink('#173a22')));g.add(f);con('idr',g,c(1976),c(187),{zoom:3.4});tag('ID',c(1935),c(180))}
 con('lan',P.rj45(17.1,14.4,'#2e6b4c','#2e6b4c'),c(1813),c(312));tag('10/100/1000 LAN',c(1810),c(222));
 con('hole',(()=>{const g=new T.Group;g.add(cy(1.05,.1,HOLE));return g})(),c(1976),c(338),{zoom:3.4});
 con('sfpin',P.sfp(15,10.4),d(104),yd(642));con('sfpout',P.sfp(15,10.4),d(104),yd(806));
 // the lines between In and Out are open where the words stand
 const io=(X)=>{put(R,bx(5.4,6.4,.03,back),rx(d(X)),ry(yd(690)),.12);tag('In',d(X),yd(676),2,{});tag('Out',d(X),yd(703),2,{})};io(195);io(1291);
 for(const X of [272,431])con('sdiin',P.bnc(15.5),d(X),yd(632)),con('sdiout',P.bnc(15.5),d(X),yd(792));tag('1',d(317),yd(695),2.2);tag('2',d(372),yd(695),2.2);
 con('hdmiin',P.hdmi(),d(660),yd(705));con('hdmiout',P.hdmi(),d(660),yd(812));for(const X of [541,782])put(R,P.screw(2.5,1.2),rx(d(X)),ry(yd(714)),0);
 for(const X of [893,1054,1216])con('cmpin',P.bnc(15.5),d(X),yd(624)),con('cmpout',P.bnc(15.5),d(X),yd(771));tag('Y/G',d(880),yd(846));tag('Pb/B',d(1045),yd(846));tag('Pr/R',d(1196),yd(846));
 con('cvin',P.bnc(15.5),d(1374),yd(624));con('cvout',P.bnc(15.5),d(1374),yd(771));for(const Q of [624,771])con('ref',P.bnc(15.5),d(1534),yd(Q));
 P.backlight(root)};
