// Rack case of the AJA FS4 and FS-HDR, 3D model. Case 444.5 x 406.4 x 44.45 mm (manual), 482.6 mm wide with the rack ears.
// Positions are read from AJA's front and back photos: 0.256 mm per photo pixel in front, 0.238 mm at the back. s = scene units per millimetre.
// o.name = the name printed on the front, o.badge = draws another name on the front (0) and the back (1)
function FS1RU(k,o){
 const s=.0245,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD,WHT}=P,T=k.T,u=P.u,TX=(t,{h,...o})=>P.text(t,h,o),W=444.5,H=44.45,D=406.4,part=(id,g,q={})=>k.part(id,g,{zoom:4.6,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),blue=M('#1c222b',.62),back=M('#2a2f3b',.65),top=P.paint('#39424e',.75),INK='#f0f2f4';
 const root=k.group(null,0,0,0);root.add(k.put(new T.Group,new T.Group));
 // photo pixel to millimetres, front and back
 const fx=X=>(X-994)*.2562,fy=Y=>(272-Y)*.2615,rx=X=>(X-1014.5)*.23846,ry=Y=>(263.5-Y)*.251;
 // ---- case
 put(root,rb(W,H,D-6,1,top,.4),0,0,-D/2);
 const ear=q=>{const x0=fx(142.5),x1=-241.3,w=x0-x1,cx=(x0+x1)/2,hx=fx(87.5),g=P.holed(P.rr(w,H-.4,3.2),[P.rr(9.6,6.3,3.1,hx-cx,fy(210.5)),P.rr(9.6,6.3,3.1,hx-cx,fy(335))],3,blue,.35);const h=k.group(root,0,0,u(D/2-3));if(q>0)h.scale.x=-1;put(h,g,cx,0,0);part('ears',h,{zoom:6,at:[u(q*(241.3-w/2)),0,u(D/2)]})};ear(-1);ear(1);
 {const w=fx(1846.5)-fx(142.5);put(root,rb(w-.5,H-.2,5.5,.7,blue,.45),(fx(1846.5)+fx(142.5))/2,0,D/2-5.5);put(root,bx(W-4,H-3,2.6,HOLE),0,0,D/2-4.8)}
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2-1)),fp=(id,g,X,Y,z=0,q)=>part(id,put(F,g,fx(X),fy(Y),z),q),con=(id,g,X,Y,q)=>part(id,put(R,g,rx(X),ry(Y),0),q);
 const lab=(t,X,Y,h=1.9,q={})=>put(F,TX(t,{h:h,color:INK,w:600,...q}),fx(X),fy(Y),.12),tag=(t,X,Y,h=2,q={})=>put(R,TX(t,{h:h,color:INK,...q}),rx(X),ry(Y),.14);
 // ---- front: name and display
 o.badge?o.badge(F,TX,P,fx,fy,0):put(F,TX(o.name,{h:6,color:'#1b8fdc',w:700}),fx(265),fy(269),.12);
 const cxD=(323.5+635)/2,w=fx(635)-fx(323.5),h=fy(214)-fy(330);put(F,rb(w,h,1.1,.9,P.dk('#04052a',.35),.3),fx(cxD),fy(272),0);
 const S0=new FsSim,lcd=k.screen(u(69),u(21.6),1280,(c,a,b,st)=>{Object.assign(S0,st);S0.draw(c);P.setLights(S0.lights())});{const g=k.group(F,u(fx(484)),u(fy(273.5)),u(1.25));g.add(lcd);part('lcd',g,{zoom:4.6,az:0,el:0});part('lcd',put(F,rb(w,h,.05,.9,HOLE),fx(cxD),fy(272),.02),{zoom:4.6,az:0,el:0})}
 // ---- knobs: ribbed skirt, dished cap
 const knob=(id,t,X)=>{const g=new T.Group,m=P.dk('#15161a',.5),e=k.mat('#1d222a',{metalness:.5,roughness:.4});g.add(cy(8.1,1,P.dk('#0c0d10',.7)));put(g,cy(6.4,12.5,m,{top:6.1}),0,0,1);for(let i=0;i<9;i++){const a=(i+.2)*Math.PI*2/9,p=[];for(let j=0;j<=6;j++){const q=a-.27+j*.09;p.push([Math.cos(q)*7.6,Math.sin(q)*7.6])}for(let j=6;j>=0;j--){const q=a-.27+j*.09;p.push([Math.cos(q)*6,Math.sin(q)*6])}put(g,pl(p,11,e,.3),0,0,1.2)}put(g,rg(6.1,5.2,.7,m),0,0,13.5);put(g,cy(5.2,.3,P.dk('#0b0c0e',.55)),0,0,13.5);fp(id,g,X,273,0,{turn:1,press:1,zoom:4});lab(t,X,230.5,1.75)};knob('sel','SELECT',745);knob('adj','ADJUST',883.5);
 // ---- lit white keys and lights
 const key=(id,sim,t,X,Y,kw,kh,th)=>{const g=new T.Group,off='#d9dcdf';g.add(rb(kw+1,kh+1,.3,1.6,HOLE));const cap=rb(kw,kh,2.2,1.4,k.mat('#e9ebec',{roughness:.45,metalness:0}).clone(),.45);g.add(cap);const f=P.flat(rb(kw-1.1,kh-1.1,2.24,1.1,P.ink(off)));g.add(f);const gl=P.flat(rb(kw+4,kh+4,.12,3,P.ink('#dbe9f2')));gl.material.transparent=true;gl.material.opacity=.55;g.add(gl);put(g,TX(t,{h:th,color:'#1b1d20',w:600}),0,0,2.32);P.lit.push(L=>{const on=L.btn?.[sim];f.material.color.set(!L.on?'#8d9196':on?'#ffffff':off).convertSRGBToLinear();gl.visible=!!on});fp(id,g,X,Y,0,{press:1,zoom:3.8})};
 const COL={b:'#5cc4ff',r:'#ff2a2a',p:'#b26bff'},led=(id,n,X,Y,f=F,x,y)=>{const g=new T.Group;g.add(rg(1.75,1.35,.35,P.dk('#1b2026',.5)));const c=P.flat(cy(1.35,.6,P.ink('#3c444e'),{top:1}));g.add(c);if(f==F)fp(id,g,X,Y,0,{zoom:3.4});P.lit.push(L=>c.material.color.set(COL[L.led?.[n]]||'#3c444e').convertSRGBToLinear())};
 [['STATUS',1009],['VIDEO',1073],['AUDIO',1135.5]].forEach(([t,X])=>key('s'+t.toLowerCase(),'S'+t,t,X,249,11.5,11.5,2.25));[['REMOTE',1009.5],['CONFIG',1073],['PRESET',1135.5]].forEach(([t,X])=>key('s'+t.toLowerCase(),'S'+t,t,X,312,11.5,11.5,2.25));
 for(const [id,sim,t,X,Y] of [['vid','VID1','VID 1',1244.5,249],['vid','VID2','VID 2',1308.5,249],['embed','EMBED','EMBED',1371.5,249],['vid','VID3','VID 3',1244.5,309],['vid','VID4','VID 4',1308.5,309],['aes','AES','AES',1371.5,309]]){key(id,sim,t,X,Y,11.6,7.7,2.25);led('chled',sim,X,Y+28.5)}
 [['INPUT','FORMAT','TIMING','LEVEL'],['ANC','SCALE','TSTGEN','DELAY'],['COLOR','KEYER','FREEZE','MAP']].forEach((r,j)=>r.forEach((t,i)=>key('m'+t.toLowerCase(),t,t,[1462,1525,1588,1652][i],[229,278.5,328][j],11.6,7.7,2.25)));
 [['PS1','ps',221],['PS2','ps',244],['2SI','l2si',266.5],['REF','lref',289.5],['ID','lid',312],['REMOTE','lrem',335]].forEach(([n,id,Y])=>{led(id,n,1725,Y);put(F,TX(n,{h:1.8,color:INK,w:600,align:'left'}),fx(1740),fy(Y+1.5),.12)});
 lab('SYSTEM',1074.5,205,1.7);lab('CHANNEL SELECT',1310.5,205,1.7);lab('VIDEO',1526,205,1.7);lab('AUDIO',1652.5,205,1.7);for(const [a,b] of [[1439,1508],[1543,1613]])put(F,bx(fx(b)-fx(a),.28,.05,P.ink(INK)),(fx(a)+fx(b))/2,fy(205),.05);
 // ---- back. The photo gives X from the left as you look at the back
 put(R,rb(W-.6,H-.6,1.5,.8,back,.3),0,0,-1.5);
 const XA=c=>70+c/2,YA=c=>150+(c-820)/2,XB=c=>960+c/2,YB=c=>150+c/2; // two halves of the photo, measured at double size
 const box=(x0,x1,y0,y1,t,tx,ty)=>{const a=rx(x0),b=rx(x1),c=ry(y1),d=ry(y0),l=P.outline(b-a,d-c,2.6,(a+b)/2,(c+d)/2,.35);put(R,l,0,0,.1);const q=k.text(t,{h:u(2.1)}),wd=t.length*1.05+2;put(R,bx(wd,1,.03,back),rx(tx),d-.18,.11);put(R,TX(t,{h:2.1,color:INK}),rx(tx),ry(ty),.16)};
 box(XA(356),XA(832),YA(902),YA(1219),'AES/EBU Audio',XA(592),YA(902));box(XA(930),XA(1529),YA(903),YA(1055),'MADI',XA(1274),YA(903));box(XA(1557),XA(1912),YA(903),YA(1221),'SDI',XA(1737),YA(903));
 box(XB(407),XB(1009),YB(82),YB(402),'SDI',XB(703),YB(82));box(XB(1291),XB(1472),YB(82),YB(402),'Monitor Out',XB(1384),YB(82));box(XB(1476),XB(1636),YB(82),YB(402),'Ref Loop',XB(1553),YB(82));
 // mains inlet, turned so its two cut corners are on the right
 const iec=()=>{const g=new T.Group,B=P.dk('#101114',.55),c=[[-7.4,12.6],[4.6,12.6],[9.2,8],[9.2,-8],[4.6,-12.6],[-7.4,-12.6]].reverse();g.add(P.holed(P.rr(26,33,2),[c],5,B,.7));g.add(pl(c,.2,HOLE,0));for(const [x,y] of [[-1.5,8.1],[2.8,0],[-1.5,-8.1]])put(g,bx(4,1.6,4.6,NI),x,y,.1);return g};
 con('ac',iec(),XA(221),YA(1075));con('ac',iec(),XB(1777),YB(256));tag('P/S 1',XA(151),YA(915),2.8);tag('100-240V~\n50/60Hz 0.7A',XA(256),YA(919),1.9);tag('P/S 2',XB(1703),YB(95),2.8);tag('100-240V~\n50/60Hz 0.7A',XB(1808),YB(94),1.9);
 for(const [X,Y] of [[XA(78),YA(970)],[XA(83),YA(1143)],[XB(1917),YB(152)],[XB(1914),YB(326)]])put(R,cy(1.5,.1,HOLE),rx(X),ry(Y),.05),put(R,rg(2.6,1.5,.12,back),rx(X),ry(Y),0);
 const tri=(X,Y,m)=>{const g=new T.Group,q=P.ink(INK),sh=k.shape([[-4,-3.2],[4,-3.2],[0,3.8]].map(p=>p.map(u)));sh.holes.push(new T.Path([[0,2.5],[2.9,-2.6],[-2.9,-2.6]].map(p=>new T.Vector2(...p.map(u)))));const o=k.mesh(new T.ShapeGeometry(sh),q);P.flat(o);g.add(o);const z=p=>{const n=k.mesh(new T.ShapeGeometry(k.shape(p.map(a=>a.map(u)))),q);P.flat(n);n.material.side=T.DoubleSide;g.add(n)};if(m){z([[-.35,1.1],[.35,1.1],[.2,-1],[-.2,-1]]);z([[-.3,-1.4],[.3,-1.4],[.3,-2],[-.3,-2]])}else{z([[.4,1.4],[-.7,-.5],[0,-.4]]);z([[-.1,-.1],[.7,0],[-.4,-2.1]])}put(R,g,rx(X),ry(Y),.12)};
 tri(XA(78),YA(1030),1);tri(XA(78),YA(1094),0);tri(XB(1919),YB(212),1);tri(XB(1916),YB(276),0);
 con('aesin',P.dsub(25,39,24.1),XA(588),YA(970));con('aesout',P.dsub(25,39,24.1),XA(591),YA(1132));tag('Ch. 1-16 In',XA(593),YA(1029));tag('Ch. 1-16 Out',XA(595),YA(1191));
 {const g=new T.Group;g.add(rg(1.75,1.25,.4,HOLE));g.add(P.flat(cy(1.25,.45,P.ink('#173a22'))));con('idr',g,XA(885),YA(1001),{zoom:3.4});tag('ID',XA(885),YA(972))}
 for(const X of [992,1167])con('madibnc',P.bnc(15.5),XA(X),YA(975));tag('Out',XA(1064),YA(920));tag('In',XA(1112),YA(920));
 // ST fibre jack: round housing with a bayonet slot, dust-dark inside
 for(const X of [1357,1466]){const g=new T.Group,B=P.dk('#0d0e10',.5);g.add(cy(4.9,1.2,B));put(g,rg(4.4,3.1,7,B),0,0,1.2);g.add(cy(3.1,.4,HOLE));put(g,rg(1.5,.9,5,P.dk('#1c1d20',.5)),0,0,1);for(const a of [-1,1]){const q=bx(1,1.3,1.6,B);put(g,q,a*4.7,0,4.8)}con('madifib',g,XA(X),YA(989))}tag('Out',XA(1359),YA(930));tag('In',XA(1467),YA(930));
 con('gpi',P.dsub(25,39,24),XA(1084),YA(1134));tag('GPI',XA(1088),YA(1203));
 {const j=P.rj45(17.3,14.6,'#0f5a42','#0f5a42');con('lan',j,XA(1413),YA(1126));tag('10/100/1000 LAN',XA(1413),YA(1203))}
 con('hole',(()=>{const g=new T.Group;g.add(cy(1.05,.1,HOLE));return g})(),XA(1537),YA(1150),{zoom:3.4});
 for(const [X,Y,id] of [[1651,991,'sfpin'],[1819,991,'sfpin'],[1651,1144,'sfpout'],[1819,1144,'sfpout']])con(id,P.sfp(15.6,11),XA(X),YA(Y));
 for(const [t,X,Y] of [['6',1617,935],['5',1683,935],['8',1786,935],['7',1852,935],['In',1737,1058],['Out',1737,1085],['5',1617,1085],['6',1683,1085],['7',1787,1085],['8',1853,1085]])tag(t,XA(X),YA(Y),2.1);
 for(const X of [488,632,779,922])con('sdiin',P.bnc(15.5),XB(X),YB(179)),con('sdiout',P.bnc(15.5),XB(X),YB(334));
 [['1',443],['2',586],['3',730],['4',875]].forEach(([t,X])=>tag(t,XB(X),YB(116),2.3));for(const X of [558,702,847]){tag('In',XB(X),YB(244));tag('Out',XB(X),YB(269))}
 con('sdimon',P.bnc(15.5),XB(1386),YB(179));tag('SDI',XB(1383),YB(104));con('hdmi',P.hdmi(),XB(1381),YB(334));tag('HDMI',XB(1385),YB(293));
 for(const Y of [155,291])con('ref',P.bnc(15.5),XB(1566),YB(Y));
 if(o.badge)o.badge(R,TX,P,rx,ry,1);
 P.backlight(root);return {P,root,F,R}}
