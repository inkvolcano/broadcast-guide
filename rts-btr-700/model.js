/* 3D model of the RTS BTR-700 base station. Front placed from figure 1 of the manual, back from figure 3, both checked against the maker's photos in the 2019 catalog (colors, labels, round level controls). Needs BTRKit and BTRLCD. */
function BTR700Model(k){
const X=BTRKit(k),{T,S,P,F,B,m,bb,HOLE,KEY}=X,{put,cy,rg,rb}=P,tx=X.tx,WH=m('#9c9b95',.55),LN='#6e6d78',GOLD='#dcb878';
const x=p=>(p-1645.5)/6.658,y=p=>(205-p)/6.658;/* figure 1 */
const slot=(a,b,n,h)=>Array.from({length:n},(_,i)=>[a,b-i*2,h]);
X.chassis([...slot(-(1720+708-1605)/7.105,16.9,3,24.5),[-(1720+897-1605)/7.105,16.9,24.5],[-(1720+1096-1605)/7.105,16.9,24.5],...slot(-(1720+1286-1605)/7.105,16.9,3,24.5)].map(([a,b,w])=>X.rr(-a,b,w,1.1,.5,3)));
X.front([[x(430),x(1660),y(319),y(87)],[x(1741),x(2862),y(319),y(87)]],[],[[216,103],[220,313],[1702,102],[1702,302],[3075,104],[3071,314]].map(([a,b])=>[x(a),y(b)]),16.7);
X.ink(GOLD);X.on(F,0);X.put('pwr',X.rocker(),x(311),y(204),{zoom:5});
{const g=new T.Group;g.add(P.holed(P.shape(X.rr(0,0,22.8,36,1.6,6)),[X.circ(0,-.4,11).reverse()],1.3,KEY,.3));put(g,X.shell('m4'),0,-.4,.3);X.phil(g,-6.2+0,10.3,1.3,2.2);X.phil(g,7.4,-12.6,1.3,2.2);X.put('hset',g,x(2958),0,{zoom:5})}
X.on(F,X.WZ);const btn=(id,a,b,o={})=>X.btn(id,x(a),y(b),{mt:WH,r:2.55,h:2.4,...o}),led=(id,key,a,b)=>X.led(id,key,x(a),y(b),{c:LN,r:2.3}),t=(s,h,a,b,o)=>tx(s,h,x(a),y(b),o),path=(l,w=.35)=>X.path(l.map(([a,b])=>[x(a),y(b)]),w);
/* round level control with a slot, white on the photo */
const trim=(id,a,b,r=3)=>{const g=new T.Group;put(g,cy(r+.5,.05,HOLE),0,0,.02);put(g,cy(r,3.6,WH,{top:r*.94}),0,0,0);const s=new T.Group;put(s,bb(r*.42,r*1.75,.05,m('#2c2d2f')),0,0,3.62);s.rotation.z=-.55;g.add(s);X.put(id,g,x(a),y(b),{turn:1})};
/* left window */
btn('menu',503,152);btn('set',503,254);btn('up',1155,152);btn('down',1155,254);
{const g=new T.Group;put(g,bb(61.8,19.4,.1,m('#0b0c0c',.6)),0,0,0);const s=k.screen(60.6*S,18.4*S,1100,(c,a,b,st)=>BTRLCD.draw(c,a,b,(st&&st.lcd)||BTR7_START));put(g,s,0,0,.16);X.put('lcd',g,x(831),y(211),{zoom:7})}
t('MENU',2.5,503,116);t('SET',2.5,503,287);t('ClearScan',3.8,522,201,{w:700});t('TM',1.1,592,195);t('RadioCom',5.2,838,121,{w:700});t('TM',1.3,922,113);t('UP',2.5,1157,116);t('DOWN',2.5,1157,289);t('COPY',2.5,831,295);
path([[528,151],[549,151],[549,184]]);path([[528,255],[549,255],[549,220]]);path([[518,269],[547,296],[800,296]]);path([[861,296],[1107,296],[1139,266]]);
for(const [a,b,s] of [[1199,148,1],[1200,256,-1]]){const g=k.mesh(new T.ShapeGeometry(P.shape(s>0?[[-2.3,-.6],[2.3,-.6],[0,3.2]]:[[2.3,.6],[-2.3,.6],[0,-3.2]])),P.ink(GOLD));put(F,P.flat(g),x(a),y(b),X.WZ+.1);path([[a,b],[a,b+s*20]],.6)}
[1305,1380,1455,1530].forEach((a,i)=>{led('psc','p'+(i+1),a,177);btn('psc',a,254);t(String(i+1),3,a+1,213)});t('PORTABLE STATION CONNECT',3,1428,295);
/* right window */
t('BTR-700',6.4,1916,197,{w:700});
for(const [id,a,L] of [['a',2075,'INTERCOM'],['aux',2310,'AUXILIARY']]){trim(id+'in',a,143);trim(id+'out',a,254);t('IN',2.4,a,175);t('OUT',2.4,a-1,id=='a'?219:223);t(L,3,id=='a'?2153:2354,295)}
led('asel','a2',2160,143);led('asel','a4',2160,194);btn('asel',2160,254);t('2 WIRE',2.5,2217,143);t('4 WIRE',2.5,2216,194);t('SELECT',2.5,2220,254);path([[2143,143],[2121,143],[2121,254],[2143,254]]);path([[2121,197],[2143,197]]);
led('auxsel','aux',2396,143);btn('auxsel',2396,254);t('ON/O.M.',2.5,2451,141);t('ON/OFF',2.5,2449,253);
trim('vol',2652,125,2);t('VOLUME',2.5,2654,151);led('om','talk',2781,125);t('TALK/O.M.',2.5,2783,155);
{const g=new T.Group;put(g,cy(1.6,.05,HOLE),0,0,.02);put(g,cy(1.35,.3,X.GREY),0,0,0);put(g,bb(2,.4,.05,HOLE),0,0,.31);X.put('mic',g,x(2781),y(177),{turn:1})}t('MIC GAIN',2.5,2781,199);
btn('talk',2781,254,{r:5.9,h:3.6,part:{zoom:5}});t('TALK',3,2697,253);
/* ---------- back, figure 3 ---------- */
const u=p=>(p-1605)/7.105,v=p=>(641-p)/7.105;X.ink('#d5d7d8');X.on(B,0);const port=(id,g,a,b,z)=>X.put(id,g,u(a),v(b),{zoom:z||5}),r=(s,h,a,b,o)=>tx(s,h,u(a),v(b),o),br=(l,w=.45)=>X.path(l.map(([a,b])=>[u(a),v(b)]),w);
port('antrx',X.tnc(),137,611);port('anttx',X.tnc(),3072,613);for(const [a,b,c] of [[239,562,'#4f8f4e'],[2972,592,'#6b3d36']])put(B,P.flat(cy(2.4,.1,m(c,.7))),u(a),v(b),.02);
r('RECEIVE',3.8,143,532,{w:700});r('TRANSMIT',3.8,3041,698,{w:700});r('TRANSMIT',3.3,306,600,{w:700});r('POWER',3.3,289,628,{w:700});
br([[238,601],[224,601],[208,650]],.3);{const a=k.mesh(new T.ShapeGeometry(P.shape([[190,647],[218,656],[199,678]].map(([a,b])=>[u(a),v(b)]))),P.ink('#d5d7d8'));a.material.side=T.DoubleSide;put(B,P.flat(a),0,0,.1)}
{const g=new T.Group;put(g,bb(9.6,8.8,.1,m('#b5b2a8',.6)),0,0,.02);for(const q of [2.15,-2.15]){put(g,bb(7.4,3,.05,HOLE),0,q,.12);put(g,bb(3.2,2.8,1.1,KEY),-2,q,.15)}port('txsw',g,159,715,4)}
r('HIGH',2.8,92,695);r('NORM',2.8,229,695);r('ON',2.8,101,731);r('OFF',2.8,218,729);
{const g=new T.Group;put(g,bb(10.4,6.4,.05,HOLE),0,0,.02);put(g,bb(5.2,5.8,1.6,KEY),-2.4,0,.05);for(let i=0;i<5;i++)put(g,bb(.35,5.8,.25,m('#26282a')),-4.4+i,0,1.6);port('ic',g,315,689,4)}r('I/C',4.2,375,688,{w:700});r('RTS',2.2,313,727);r('TELEX',2.3,280,743);r('CLEARCOM',2.3,363,743);br([[279,714],[279,735]],.25);br([[349,714],[349,726],[364,726],[364,735]],.25);
r('BTR-700',5,795,532,{w:700});r('FCC ID: B5DM516',3.2,794,567,{w:700});r('CANADA 1321231218A',3.2,794,597,{w:700});
/* two labels, from the photo; blank */
{const g=new T.Group;g.add(rb(37,22,.1,.8,m('#a7a8a8',.7)));X.put('label',g,-71.5,5.6);const h=new T.Group;h.add(rb(22.4,6.3,.1,1,m('#a7a8a8',.7)));X.put('label',h,183,-15.6)}
port('axlr',X.xlr('m3'),1355,662);port('axlr',X.xlr('f3'),1551,662);port('a4w',X.rj(12,6),1703,697);r('INTERCOM',4,1511,534,{w:700});r('2 WIRE',3.2,1445,564);r('4 WIRE',2.8,1703,629);
[...'LOOP'].forEach((c,i)=>r(c,2.4,1454,595+i*18));[...'THRU'].forEach((c,i)=>r(c,2.4,1454,675+i*18));br([[1277,573],[1277,535],[1410,535]]);br([[1616,535],[1745,535],[1745,632]]);br([[1357,575],[1357,561],[1393,561]],.35);br([[1497,564],[1512,564]],.35);
port('auxi',X.xlr('f3'),1892,662);port('auxo',X.xlr('m3'),2085,662);r('AUXILIARY AUDIO',4,1980,536,{w:700});br([[1809,573],[1809,535],[1838,535]]);br([[2122,535],[2157,535],[2157,604]]);r('INPUT',2.8,1891,753);r('OUTPUT',2.8,2086,753);
port('ac',X.iec(),2717,658);r('100-240 VAC 50-60 Hz',2.8,2719,552);r('POWER',2.8,2718,752);X.phil(B,u(2458),v(650),0,2.3);X.phil(B,u(2974),v(650),0,2.2);
for(const a of [137,3072]){const q=k.part('ants',X.ant(),{zoom:9,at:[0,2.6,1]});put(B,q,u(a),v(a<999?611:613),1);k.extra('ants',q)}
X.done()}
