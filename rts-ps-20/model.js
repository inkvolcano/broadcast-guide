/* 3D model of the RTS PS-20. Front measured from the maker's square-on photo (5.0 px/mm), rear from its square-on photo (5.19 px/mm). Needs TWKit. */
function PS20Model(k){
const X=TWKit(k),{T,P,F,B,m,bb,HOLE,BLACK}=X,{put,cy,rg,rb}=P,tx=X.tx;
const fx=x=>(x-540)/5,fy=y=>(107.5-y)/5,vents=[30,56,81,106,131,157,183].map((y,i)=>[fx(698),fy(y),i%6?33.6:21,2.2]);
X.body();X.front([X.circ(fx(252),fy(113),10.6),X.circ(fx(924),fy(111),11),...vents.map(([x,y,w,h])=>X.rr(x,y,w,h,1.1,6))]);
X.on(F);tx('RTS',5.6,fx(141),fy(33),{w:900,it:1});
const L=n=>s=>s.off?0:s['over'+n]?'#ff2e22':'#37dd5c';[[124.5,1],[163,2]].forEach(([x,n])=>{X.lamp('led'+n,fx(x),fy(153.5),1.9,8.8,'#1c1d1e',L(n));tx(String(n),3.3,fx(x)-.4,fy(117),{w:700})});
X.put('mon',X.shell('m3'),fx(252),fy(113),{zoom:5});tx('RTS\nMonitor',2.7,fx(249),fy(189),{w:500});
X.knob('sel',fx(385),fy(127),s=>[-38,0,38][s.sel??0]);tx('1',3.2,fx(348),fy(89),{w:600});tx('2',3.2,fx(384),fy(79),{w:600});tx('1&2',3.2,fx(426),fy(90),{w:600});tx('Channel\nSelect',2.6,fx(380),fy(186),{it:1,w:600});
X.knob('lev',fx(532),fy(124),s=>s.lev==null?0:-135+s.lev*27);tx('Level',3.2,fx(532),fy(185),{w:600});
{const g=new T.Group;for(const [x,y,w,h] of vents)put(g,rb(w-.1,h-.1,.1,1,HOLE),x-vents[0][0],y-vents[3][1],0);put(F,k.part('vent',g,{zoom:5}),vents[0][0],vents[3][1],-2.7)}
{const g=new T.Group,r=new T.Group;g.add(rg(11.6,8.1,2,BLACK));put(g,rg(11,8.4,.5,m('#1d1e21',.5)),0,0,2);put(g,cy(8.1,.1,HOLE),0,0,.1);const d=X.holed(X.circ(0,0,7.8,56),[],4,m('#212226',.4),.5);put(r,d,0,0,-2.6);put(r,X.lift(bb(.6,3.6,.05,P.ink('#e8e8e6'))),0,4,1.42);put(r,X.lift(rg(1.7,1.15,.05,P.ink('#e8e8e6'))),0,-3,1.42);put(g,r,0,0,2.4);const s=st=>{r.rotation.x=st&&st.off?.17:-.17};k.screens.push(s);s();X.put('pwr',g,fx(924),fy(111),{press:1,zoom:5})}
tx('Power',2.9,fx(927),fy(41),{w:500});tx('PS-20 Power Supply',3.4,fx(902),fy(189),{it:1,w:700});
/* ---------- rear, measured in a view 9.62 px/mm wide ---------- */
const x=v=>(v-1000)/9.62,y=v=>(212-v)/9.62,slots=[494,738,981,1225,1469,1712].flatMap(a=>[[a,55],[a,372]]);
X.rear([...slots.map(([a,b])=>X.rr(x(a),y(b),20,2.3,1.1,5)),X.circ(x(1740),y(119),4.9),X.circ(x(1740),y(278),4.9),X.rr(x(427),y(280),4.5,7.4,.2,2),X.rr(x(506),y(280),4.5,7.4,.2,2)],[[x(45),y(92)],[x(59),y(241),2.6],[x(42),y(339)],[x(1955),y(84)],[x(1943),y(183),2.6],[x(1958),y(331)]]);
X.on(B);const port=(id,g,a,b,z=5)=>X.put(id,g,x(a),y(b),{zoom:z}),t=(s,h,a,b,o)=>tx(s,h,x(a),y(b),{w:500,...o}),br=l=>X.path(l.map(([a,b])=>[x(a),y(b)]),.42);
port('ac',P.iec(),266.5,215);t('90-240 VAC',2.6,275,34);X.path([...Array(17)].map((_,i)=>[x(354+i*2.4),y(34)+Math.sin(i/16*6.283)*.85]),.3);t('50/60 Hz',2.6,247,380);
t('MODE',2.7,454,96);t('CC',2.3,430,126,{align:'left'});t('RTS/4',2.3,430,156,{align:'left'});t('RTS/2',2.3,430,187,{align:'left'});br([[424,125],[407,125],[407,248]]);br([[407,156],[424,156]]);br([[407,186],[424,186]]);
const slide=(id,a,pos)=>{const g=new T.Group,q=new T.Group;put(g,bb(4.6,7.5,.05,HOLE),0,0,-1.4);put(q,rb(4.2,3.4,2.6,.2,BLACK,.15),0,0,-1.4);for(let i=0;i<4;i++)put(q,bb(4,.22,.12,m('#2a2b2d')),0,-1.1+i*.73,1.2);g.add(q);const s=st=>{q.position.y=pos(st||{})*X.S};k.screens.push(s);s();port(id,g,a,280,3.6)};
slide('mode',427,s=>({cc:1.9,r4:0,r2:-1.9})[s.mode||'r2']);slide('imp',506,s=>s.imp==400?-1.9:1.9);t('200Ω',2.1,510,232);t('400Ω',2.1,511,342);
{const g=new T.Group,D=m('#17181a',.55);g.add(rg(10.9,8.7,2.2,BLACK));put(g,cy(8.7,1.5,D),0,0,0);put(g,bb(3.4,2.2,.1,HOLE),0,8.3,2.15);for(const [a,b] of [[-4,.2],[4,.2],[0,-3.8]]){put(g,cy(1.35,.08,HOLE),a,b,1.5);put(g,rg(1.05,.7,.12,P.GOLD),a,b,1.5)}port('pgm',g,648,222)}t('BALANCED',2.7,664,100);t('PGM IN',2.6,644,345);
[871,1095,1319,1543].forEach((a,i)=>port('out'+(i<2?'a':'b'),X.shell('m3'),a,221));
for(const [a,b] of [[551,131],[777,128],[1000,128],[1224,128],[1448,128],[743,318],[966,316],[1190,316],[1414,315],[1640,314]])X.phil(B,x(a),y(b),0,2.6);
t('CC CH 1',2.5,975,25);t('CC CH 2',2.5,1471,23);t('RTS/4 CH 1&2',2.4,978,84);t('RTS/4 CH 3&4',2.4,1470,83);t('4 OUTPUTS RTS/2 EACH CONNECTOR CH 1&2',2.35,1229,400);
br([[903,23],[855,23],[855,116]]);br([[1060,24],[1102,24],[1102,116]]);br([[1385,22],[1335,22],[1335,116]]);br([[1550,22],[1600,22],[1600,140]]);br([[917,402],[855,402],[855,328]]);br([[1543,401],[1597,401],[1597,312]]);
for(const [a,b] of [[119,1],[278,2]]){const g=new T.Group;put(g,rg(4.9,3.6,.9,BLACK),0,0,0);put(g,cy(3.6,.05,HOLE),0,0,.05);put(g,rg(3.5,3,.3,m('#232427')),0,0,.1);port('link'+b,g,1740,a,4)}
t('TIP',1.8,1812,104);t('CH 1',1.8,1864,104);t('RING',1.8,1818,128);t('CH 2',1.8,1880,128);t('TIP',1.8,1816,263);t('CH 3',1.8,1868,263);t('RING',1.8,1822,287);t('CH 4',1.8,1884,287);
X.feet();X.done()}
