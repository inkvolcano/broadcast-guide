// AJA FS1-X, 3D model. Case 444.5 x 44.4 mm, 482.6 mm wide with the rack ears; 406.5 mm deep with knobs and connectors (manual p. 117).
// Positions are measured in AJA's product photos of the front (0.344 mm per pixel) and the back (0.2315 mm per pixel). s = scene units per millimetre.
const build=k=>{
 const s=.0245,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI}=P,T=k.T,u=P.u,TX=(t,{h,...o})=>P.text(t,h,o),W=444.5,H=44.4,D=377,part=(id,g,q={})=>k.part(id,g,{zoom:4.6,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),grey=M('#1f232d',.7),back=M('#1d2129',.72),top=P.paint('#232832',.78),INK='#f0f2f4';
 const root=k.group(null,0,0,0);root.add(k.put(new T.Group,new T.Group));
 // photo pixels to millimetres. a, b, c: three enlarged parts of the front photo; L, N, Z: left, middle and right part of the back photo; y: height in those
 const a=X=>X/4,b=X=>480+X/4,c=X=>940+X/4,fx=X=>(X-716.25)*.344,fy=Y=>(82.6-Y/4)*.352,L=X=>30+X*.34,N=X=>690+X*.34,Z=X=>1290+X*.34,rx=X=>(X-1000)*.2315,ry=Y=>(102-Y*.34)*.2337;
 // ---- case
 put(root,rb(W,H,D-6,.8,top,.3),0,0,-D/2);
 const ear=q=>{const x0=-W/2,x1=-241.3,w=x0-x1,cx=(x0+x1)/2,hx=fx(a(160)),g=P.holed(P.rr(w,H-.4,3.2),[P.rr(10,6.8,3.3,hx-cx,fy(145)),P.rr(10,6.8,3.3,hx-cx,fy(514))],3,grey,.35),h=k.group(root,0,0,u(D/2-3));if(q>0)h.scale.x=-1;put(h,g,cx,0,0);part('ears',h,{zoom:6,at:[u(q*(241.3-w/2)),0,u(D/2)]})};ear(-1);ear(1);
 put(root,rb(W-.6,H-.2,5.5,.7,grey,.45),0,0,D/2-5.5);put(root,bx(W-2,H-3,2.6,HOLE),0,0,D/2-4.8);
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2-1)),fp=(id,g,X,Y,z=0,q)=>part(id,put(F,g,fx(X),fy(Y),z),q),con=(id,g,X,Y,q)=>part(id,put(R,g,rx(X),ry(Y),0),q);
 const lab=(t,X,Y,h=1.9,q={})=>put(F,TX(t,{h,color:INK,w:600,...q}),fx(X),fy(Y),.12),tag=(t,X,Y,h=2,q={})=>put(R,TX(t,{h,color:INK,...q}),rx(X),ry(Y),.14);
 // ---- front: name, remote light, buttons
 lab('FS1-X',a(706),349,4.5,{color:'#1c9ad6',w:700});
 const COL={b:'#5cb4ff',r:'#ff2a2a',g:'#35e05a',a:'#ffb020'},led=(id,n,X,Y)=>{const g=new T.Group;g.add(rg(2.6,2.05,.5,P.dk('#1d1f22',.5)));const m=k.mat('#5c6270',{roughness:.12,metalness:0}).clone(),q=k.mesh(new T.SphereGeometry(u(2),24,12,0,Math.PI*2,0,Math.PI/2),m);q.rotation.x=Math.PI/2;q.scale.y=.6;put(g,q,0,0,.4);const f=P.flat(cy(1.5,.1,P.ink('#ffffff'),{top:1.5}));f.material.transparent=true;f.material.opacity=.85;put(g,f,0,0,1.55);fp(id,g,X,Y,0,{zoom:3.4});P.lit.push(L=>{const v=COL[L.led?.[n]];m.color.set(v||'#4d5260').convertSRGBToLinear();f.visible=!!v;if(v)f.material.color.set(v).convertSRGBToLinear()})};
 led('lrem','REMOTE',a(593),435);lab('Remote',a(589),499,1.9);
 const key=(id,sim,t,X,Y)=>{const g=new T.Group,off='#dcdcda';g.add(rb(11.5,11.5,.25,2.2,HOLE));const cap=rb(10.7,10.7,3.4,1.9,k.mat('#e9e9e7',{roughness:.42,metalness:0}).clone(),.6);g.add(cap);const f=P.flat(rb(9.3,9.3,3.45,1.5,P.ink(off)));g.add(f);const gl=P.flat(rb(13.6,13.6,.12,3.4,P.ink('#dbe9f2')));gl.material.transparent=true;gl.material.opacity=.5;g.add(gl);const w=t.split(' ');put(g,TX(w[0],{h:1.7,color:'#1b1d20',w:600}),0,w[1]?1.1:0,3.55);if(w[1])put(g,TX(w[1],{h:1.7,color:'#1b1d20',w:600}),0,-1.5,3.55);P.lit.push(L=>{const on=L.btn?.[sim];f.material.color.set(!L.on?'#96999c':on?'#ffffff':off).convertSRGBToLinear();gl.visible=!!on});fp(id,g,X,Y,0,{press:1,zoom:3.8})};
 FS_BTNS.forEach((q,i)=>q&&key('b'+q.k.toLowerCase(),q.k,q.t,a([923,1107,1292,1476,1660][i%5]),i<5?248:433));
 // ---- display
 {const x0=fx(b(137)),x1=fx(b(1082)),y0=fy(513),y1=fy(163);put(F,rb(x1-x0,y1-y0,.9,1.4,P.dk('#05070f',.3),.25),(x0+x1)/2,(y0+y1)/2,0);const S0=new Fs1xSim,lcd=k.screen(u(69),u(21.6),1280,(g,w,h,st)=>{Object.assign(S0,st);S0.draw(g);P.setLights(S0.lights())}),g=k.group(F,u(fx(b(608.5))),u(fy(335)),u(1.05));g.add(lcd);part('lcd',g,{zoom:4.6,az:0,el:0})}
 // ---- knobs: ribbed skirt and dished cap
 const knob=(id,t,X,L)=>{const g=new T.Group,m=P.dk('#17181a',.6),e=P.dk('#25272a',.5);g.add(cy(7.4,.8,P.dk('#0c0d10',.7)));put(g,cy(6,12.5,m,{top:5.7}),0,0,.8);for(let i=0;i<9;i++){const q=(i+.2)*Math.PI*2/9,p=[];for(let j=0;j<=6;j++){const z=q-.27+j*.09;p.push([Math.cos(z)*6.9,Math.sin(z)*6.9])}for(let j=6;j>=0;j--){const z=q-.27+j*.09;p.push([Math.cos(z)*5.6,Math.sin(z)*5.6])}put(g,pl(p,10.6,e,.3),0,0,1)}put(g,rg(5.7,4.9,.7,m),0,0,13.3);put(g,cy(4.9,.3,P.dk('#0b0c0e',.6)),0,0,13.3);fp(id,g,X,347,0,{turn:1,press:1,zoom:4});lab(t,L,202,1.95)};
 knob('sel','SELECT',833,832.5);knob('adj','ADJUST',961,957.5);
 // ---- lights
 [['VIN1','vin','VID IN 1','UFC','ufc','UFC','PROC','proc','PROC AMP','FMT1','fmt','FMT ERR 1'],['VIN2','vin','VID IN 2','FRCP','frcp','FRC PRES','FRCA','frca','FRC ACTIVE','FMT2','fmt','FMT ERR 2'],['REF','lref','REF','KEYER','keyer','KEYER','LAN','llan','LAN','EXT','lext','EXT'],['PWR1','ps','PWR 1','PWR2','ps','PWR 2','ID','lid','ID','ALARM','alarm','ALARM']].forEach((r,x)=>{for(let i=0;i<4;i++){const Y=[197,286,374,462][i];led(r[i*3+1],r[i*3],c([532,790,1047,1304][x]),Y);lab(r[i*3+2],c([574,832,1092,1351][x]),Y,1.95,{align:'left'})}});
 // ---- back. The photo gives X from the left as you look at the back
 put(R,rb(W-.6,H-.6,1.5,.8,back,.3),0,0,-1.5);
 const word=(t,X,Y,h=2.1)=>{put(R,bx(t.length*1.32+2,1,.03,back),rx(X),ry(Y),.11);put(R,TX(t,{h,color:INK}),rx(X),ry(Y),.16)},box=(x0,x1,y0,y1,t,tx)=>{const l0=rx(x0),l1=rx(x1),h0=ry(y1),h1=ry(y0);put(R,P.outline(l1-l0,h1-h0,2.4,(l0+l1)/2,(h0+h1)/2,.35),0,0,.1);word(t,tx,y0+2)};
 box(L(537),L(1245),63,540,'AES/EBU Audio',L(890));box(L(1247),L(1950),63,540,'Bal Analog Audio',L(1617));
 box(N(920),N(1197),63,540,'SDI Fiber',N(1057));box(N(1199),N(1642),63,540,'SDI',N(1410));box(N(1645),Z(320),207,540,'HDMI',N(1865));
 box(Z(325),Z(1007),63,540,'Component',Z(664));box(Z(1009),Z(1235),63,540,'Composite',Z(1120));box(Z(1238),Z(1465),63,540,'Ref Loop',Z(1347));
 // the MADI outline is wider at the bottom
 {const X=x=>rx(N(x)),line=(e,rad)=>{const q=[[X(42)+e,ry(540)+e],[X(472)-e,ry(540)+e],[X(472)-e,ry(285)-e],[X(413)-e,ry(285)-e],[X(413)-e,ry(63)-e],[X(102)+e,ry(63)-e],[X(102)+e,ry(285)-e],[X(42)+e,ry(285)-e]],o=[];q.forEach((p,i)=>{const a=q[(i+7)%8],b=q[(i+1)%8],to=n=>{const l=Math.hypot(n[0]-p[0],n[1]-p[1]),R=Math.min(rad,l/2);return [p[0]+(n[0]-p[0])/l*R,p[1]+(n[1]-p[1])/l*R]},A=to(a),B=to(b);for(let t=0;t<=6;t++){const v=t/6,w=1-v;o.push([w*w*A[0]+2*w*v*p[0]+v*v*B[0],w*w*A[1]+2*w*v*p[1]+v*v*B[1]])}});return o},sh=k.shape(line(0,2.4).map(p=>p.map(u)));sh.holes.push(new T.Path(line(.35,2.1).reverse().map(p=>new T.Vector2(...p.map(u)))));put(R,P.flat(k.mesh(new T.ShapeGeometry(sh),P.ink('#f2f2ee'))),0,0,.1);word('MADI',N(252),65)}
 // mains inlet: q = 1 has its cut corners on the right, -1 on the left
 const iec=q=>{const g=new T.Group,B=P.dk('#141518',.55),o=[[-7.4,12.4],[4.4,12.4],[9,7.8],[9,-7.8],[4.4,-12.4],[-7.4,-12.4]].map(p=>[p[0]*q,p[1]]);if(q>0)o.reverse();g.add(P.holed(P.rr(24.2,31,2),[o],5,B,.7));g.add(pl(o,.2,HOLE,0));for(const [x,y] of [[-1.6,7.6],[2.9,0],[-1.6,-7.6]])put(g,bx(4,1.6,4.6,NI),x*q,y,.1);return g};
 con('ac',iec(-1),L(325),331);con('ac',iec(1),Z(1680),332);tag('P/S 1',L(224),93,2.8);tag('P/S 2',Z(1562),95,2.8);for(const X of [L(382),Z(1718)])tag('100-240V~\n50/60Hz 0.7A',X,95,1.9);
 for(const [X,Q] of [[L(118),167],[L(118),448],[Z(1887),167],[Z(1887),448]])put(R,cy(1.35,.1,HOLE),rx(X),ry(Q),.05),put(R,rg(2.2,1.35,.12,back),rx(X),ry(Q),0);
 const tri=(X,Q,m)=>{const g=new T.Group,q=P.ink(INK),sh=k.shape([[-4,-3.2],[4,-3.2],[0,3.8]].map(p=>p.map(u)));sh.holes.push(new T.Path([[0,2.5],[2.9,-2.6],[-2.9,-2.6]].map(p=>new T.Vector2(...p.map(u)))));const o=k.mesh(new T.ShapeGeometry(sh),q);P.flat(o);g.add(o);const z=p=>{const n=k.mesh(new T.ShapeGeometry(k.shape(p.map(v=>v.map(u)))),q);P.flat(n);n.material.side=T.DoubleSide;g.add(n)};if(m){z([[-.35,1.1],[.35,1.1],[.2,-1],[-.2,-1]]);z([[-.3,-1.4],[.3,-1.4],[.3,-2],[-.3,-2]])}else{z([[.4,1.4],[-.7,-.5],[0,-.4]]);z([[-.1,-.1],[.7,0],[-.4,-2.1]])}put(R,g,rx(X),ry(Q),.12)};
 tri(L(114),262,1);tri(L(112),358,0);tri(Z(1889),262,1);tri(Z(1887),358,0);
 con('aesin',P.dsub(25,38.6,24,1,1),L(887),172);con('aesout',P.dsub(25,38.6,24,1,1),L(887),420);con('anain',P.dsub(25,38.6,24,1,1),L(1600),172);con('anaout',P.dsub(25,38.6,24,1,1),L(1600),420);
 tag('Ch. 1-16 In',L(877),263);tag('Ch. 1-16 Out',L(890),511);tag('Ch. 1-8 In',L(1607),263);tag('Ch. 1-8 Out',L(1607),511);
 {const g=new T.Group;g.add(rg(1.75,1.25,.4,HOLE));g.add(P.flat(cy(1.25,.45,P.ink('#173a22'))));con('idr',g,N(64),237,{zoom:3.4});tag('ID',N(64),190)}
 for(const X of [175,337]){const g=new T.Group,B=P.dk('#0d0e10',.5);g.add(cy(4.9,1.2,B));put(g,rg(4.4,3.1,7,B),0,0,1.2);g.add(cy(3.1,.4,HOLE));put(g,rg(1.5,.9,5,P.dk('#1c1d20',.5)),0,0,1);for(const a of [-1,1]){const q=bx(1,1.3,1.6,B);put(g,q,a*4.7,0,4.8)}g.scale.set(.88,.88,1);con('madifib',g,N(X),202)}
 for(const X of [152,366])con('madibnc',P.bnc(15.5,'#0c0d0e'),N(X),428);
 con('gpi',P.dsub(15,17.2,12.7,0,1),N(715),163);tag('GPI',N(705),72);con('lan',P.rj45(17.3,14.3,'#2e6b4c','#2e6b4c'),N(643),410);tag('10/100/1000 LAN',N(640),543);
 con('hole',(()=>{const g=new T.Group;g.add(cy(1.05,.1,HOLE));return g})(),N(878),447,{zoom:3.4});
 con('sfpin',P.sfp(15,10.4),N(1060),212);con('sfpout',P.sfp(15,10.4),N(1060),438);
 const io=(X,Y,d)=>{put(R,bx(5.4,(d*2+24)*.0795,.03,back),rx(X),ry(Y+d/2),.12);tag('In',X,Y);tag('Out',X,Y+d)};io(N(917),290,38);io(N(1195),290,38);io(Z(1005),268,40);
 for(const X of [1303,1536])con('sdiin',P.bnc(15.5,'#0c0d0e'),N(X),192),con('sdiout',P.bnc(15.5,'#0c0d0e'),N(X),425);tag('1',N(1371),297,2.2);tag('2',N(1450),297,2.2);
 tag('www.aja.com',N(1865),170,2);con('hdmiin',P.hdmi(),N(1866),313);con('hdmiout',P.hdmi(),N(1866),455);tag('In',N(1863),248);tag('Out',N(1863),392);for(const X of [N(1692),Z(282)])put(R,P.screw(2.7,1.2,'#c9ced2'),rx(X),ry(314),0);
 for(const X of [437,672,897])con('cmpin',P.bnc(15.5,'#4a4843'),Z(X),182),con('cmpout',P.bnc(15.5,'#4a4843'),Z(X),390);tag('Y/G',Z(416),512);tag('Pb/B',Z(653),515);tag('Pr/R',Z(872),512);
 con('cvin',P.bnc(15.5,'#4a4843'),Z(1128),182);con('cvout',P.bnc(15.5,'#4a4843'),Z(1128),390);for(const Q of [182,390])con('ref',P.bnc(15.5,'#4a4843'),Z(1360),Q);
 P.backlight(root)};
