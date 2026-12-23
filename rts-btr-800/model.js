/* 3D model of the RTS BTR-800 base station. Front measured from the maker's square-on photo (4.672 px/mm), rear from its square-on photo (8.39 px/mm). Needs BTRKit and BTRLCD. */
function BTR800Model(k){
const X=BTRKit(k),{T,S,P,F,B,m,bb,HOLE,KEY}=X,{put,cy,rg,rb}=P,tx=X.tx,ln=X.ln;
X.chassis([[115.5,14.3,25],[115.5,12,25],[142.5,14.3,19],[170.5,14.3,19],[197.3,14.3,25],[197.3,12,25]].map(([x,y,w])=>X.rr(x,y,w,1.3,.6,3)));
X.front([[-182,-7.2,-16.6,16.6],[13.8,175,-16.6,16.6]],[],[[-213.9,15.4],[-213.9,-15.4],[3.2,15.4],[3.2,-15.4],[212.6,15.2],[212.6,-15.4]]);
X.on(F,0);X.put('pwr',X.rocker(),-201.5,-.7,{zoom:5});
{const g=new T.Group;g.add(P.holed(P.shape(X.rr(0,0,25.6,31.6,2.6,6)),[X.circ(0,-.6,11).reverse()],1.3,KEY,.3));put(g,X.shell('m4'),0,-.6,.3);X.phil(g,-9.9,11.9,1.3,2.5);X.phil(g,9.6,-13.2,1.3,2.5);X.put('hset',g,193.9,-1,{zoom:5})}
/* left window */
X.on(F,X.WZ);X.btn('menu',-173.5,8.2);X.btn('set',-173.5,-7.8);X.btn('up',-77.4,8);X.btn('down',-77.4,-8);
{const g=new T.Group;put(g,bb(61.8,20.4,.1,m('#0b0c0c',.6)),0,0,0);const s=k.screen(60.5*S,19*S,1100,(c,a,b,st)=>BTRLCD.draw(c,a,b,(st&&st.lcd)||BTR_START));put(g,s,0,0,.16);X.put('lcd',g,-124.8,-.5,{zoom:7})}
tx('MENU',2.9,-173.4,13.7);tx('SET',2.9,-173.4,-12.2);tx('ClearScan',3.8,-172.3,.8,{w:700});tx('TM',1.2,-164.2,1.7);tx('RTS',7,-123.4,13,{w:900,color:'#dccf8c'});tx('UP',2.9,-76.4,13.2);tx('DOWN',2.9,-76.3,-13);tx('COPY',2.9,-124.8,-13.9);
X.path([[-170.3,8.5],[-166.7,8.5],[-166.7,3.6]]);X.path([[-170.3,-7.3],[-166.7,-7.3],[-166.7,-1.8]]);X.path([[-171.5,-9.4],[-167,-13.8],[-129.2,-13.8]]);X.path([[-120.4,-14],[-83.9,-14.2],[-79.6,-9.9]]);
for(const s of [1,-1]){X.path([[-71.8,s*6],[-71.8,s*9]],.7);const a=k.mesh(new T.ShapeGeometry(P.shape(s>0?[[-1.3,0],[1.3,0],[0,2.2]]:[[1.3,0],[-1.3,0],[0,-2.2]])),P.ink('#ddd3ac'));put(F,P.flat(a),-71.8,s*8,X.WZ+.1)}
tx('BTR-800',6.6,-37.6,12.1,{w:700});[[-54.6,-55.1],[-43.5,-43.9],[-32.4,-33],[-21.3,-21.7]].forEach(([a,b],i)=>{X.led('psc','p'+(i+1),a,4);X.btn('psc',b,-8.1);tx(String(i+1),3.4,a+.2,-1.7)});tx('PORTABLE STATION CONNECT',3.4,-36.7,-14.6);
/* right window */
const ic=(id,x,L)=>{X.trim(id+'in',x+24.4,8.9);X.trim(id+'out',x+24.5,-8.3);X.led(id+'sel',id+'2',x+37.5,9);X.led(id+'sel',id+'4',x+37.5,1.1);X.btn(id+'sel',x+37.2,-8.2);tx('IN',2.7,x+24.7,3.7);tx('OUT',2.7,x+24.8,-3);tx('2 WIRE',2.9,x+45.5,8.9);tx('4 WIRE',2.9,x+45.5,.9);tx('SELECT',2.9,x+46.4,-8.5);tx('INTERCOM '+L,3.4,x+33.4,-14.6);X.path([[x+34.2,8.9],[x+31.5,8.9],[x+31.5,-8.5],[x+34.4,-8.5]],.35);X.path([[x+31.5,.9],[x+34.2,.9]],.35)};
ic('a',0,'A');ic('b',35,'B');
X.trim('auxin',94.6,8.9);X.trim('auxout',94.8,-8.4);X.led('auxsel','aux',107.6,9.3);X.btn('auxsel',107.4,-8.2);tx('IN',2.7,94.8,3.9);tx('OUT',2.7,94.9,-3.3);tx('ON/O.M.',2.9,117.3,9.4);tx('ON/OFF',2.9,116.6,-8);tx('AUXILIARY',3.4,101.8,-14.6);
X.trim('vol',145.5,11.7);tx('VOLUME',2.9,146.2,7);X.led('hsel','ha',146.2,2.8);X.led('hsel','hb',146.2,-3.8);X.btn('hsel',146,-12);tx('A',2.7,151,2.5);tx('B',2.7,151.1,-3.7);tx('SELECT',2.9,137.2,-13.4);X.path([[143,2.7],[137,2.7],[137,-10.8]],.35);X.path([[137,-4],[143,-4]],.35);
X.led('om','talk',165.1,12.3);tx('TALK/O.M.',2.9,165.3,7.6);{const g=new T.Group;put(g,cy(1.6,.05,HOLE),0,0,.02);put(g,rg(1.5,1.1,.4,X.ZN),0,0,0);put(g,cy(1.1,.25,X.ZN),0,0,0);put(g,bb(1.8,.35,.05,HOLE),0,0,.26);X.put('mic',g,165,4.2,{turn:1})}tx('MIC GAIN',2.9,165.3,.9);
X.btn('talk',165.1,-7.8,{r:5.9,h:3.4,mt:m('#b9b9b5',.5),part:{zoom:5}});tx('TALK',2.9,156.6,-13.4);
/* ---------- rear ---------- */
X.ink('#d5d7d8');X.on(B,0);const port=(id,g,x,y,z)=>X.put(id,g,x,y,{zoom:z||5}),br=(p,w)=>X.path(p,w||.45);
port('antrx',X.tnc(),-206.6,4);port('anttx',X.tnc(),206.6,3);for(const [x,y,c] of [[-192.5,11.4,'#4f8f4e'],[194.1,7.2,'#6b3d36']])put(B,P.flat(cy(3.1,.1,m(c,.7))),x,y,.02);
tx('RECEIVE',4,-206.8,15.8,{w:700});tx('TRANSMIT',4,206.7,-8.1,{w:700});tx('MADE IN USA',3,207,-15);
{const g=new T.Group;put(g,bb(7.4,7.6,.1,m('#b5b2a8',.6)),0,0,.02);for(const y of [1.95,-1.95]){put(g,bb(5.2,2.9,.05,HOLE),0,y,.12);put(g,bb(2.3,2.6,1.1,KEY),-1,y,.15)}port('txsw',g,-202.7,-10.2,4)}
tx('HIGH',2.8,-212.2,-6.9);tx('NORM',2.8,-193.1,-6.7);tx('ON',2.8,-210.8,-13);tx('OFF',2.8,-194.6,-12.9);tx('TRANSMIT',3.3,-182.6,5.8,{w:700});tx('POWER',3.3,-185,2.1,{w:700});br([[-192.2,6],[-194.2,6],[-197,-2.6]],.3);{const a=k.mesh(new T.ShapeGeometry(P.shape([[-198.2,-4.9],[-198,-2.4],[-196.5,-2.9]])),P.ink('#d5d7d8'));a.material.side=T.DoubleSide;put(B,P.flat(a),0,0,.1)}
{const g=new T.Group;put(g,bb(11,6.2,.05,HOLE),0,0,.02);put(g,bb(5.4,5.8,1.6,KEY),-2.6,0,.05);for(let i=0;i<5;i++)put(g,bb(.35,5.8,.25,m('#26282a')),-4.6+i,0,1.6);port('ic',g,-181.2,-7.4,4)}tx('I/C',4.2,-171.2,-6.6,{w:700});tx('RTS',2.4,-181.3,-11.9);tx('TELEX',2.6,-187,-14.3);tx('CLEARCOM',2.6,-174.3,-14.3);br([[-186.3,-10.8],[-186.3,-12.6]],.25);br([[-176.3,-10.6],[-176.3,-11.7],[-174.1,-11.7],[-174.1,-12.8]],.25);
tx('BTR-800',3.2,-166,16.2,{w:700});tx('FCC ID: B5DM514',2.9,-166,13);tx('CANADA 1321231218A',2.9,-166,9.9);tx('BASE STATION',2.8,-155.3,4.7);tx('LINK',2.8,-155.4,1.9);
port('link',X.rj(14.8,8),-155,-8.5);port('relay',X.relay(),-134.3,-11.5);tx('RELAY',2.8,-134.4,.2);tx('CONTACT',2.8,-134.4,-2.4);
{const g=new T.Group;g.add(rb(13,9.6,.1,1,m('#a7a8a8',.7)));port('label',g,-134.8,11.3);const h=new T.Group;h.add(rb(22.4,6.4,.1,1,m('#a7a8a8',.7)));port('label',h,186,-13.6)}
const int=(id,x,L)=>{port(id+'xlr',X.xlr('m3'),x-111,-3.6);port(id+'xlr',X.xlr('f3'),x-83.6,-3.6);port(id+'4w',X.rj(12,6),x-62.5,-8.6);tx('INTERCOM '+L,4,x-89.3,15.1,{w:700});tx('2 WIRE',3.2,x-98.7,11.1);tx('4 WIRE',2.8,x-62.4,1.6);[...'LOOP'].forEach((c,i)=>tx(c,2.4,x-97.2,6.4-i*2.5));[...'THRU'].forEach((c,i)=>tx(c,2.4,x-97.2,-4.8-i*2.5));br([[x-122.5,10],[x-122.5,15.2],[x-103.8,15.2]]);br([[x-74.6,15.2],[x-56.1,15.2],[x-56.1,1.3]]);br([[x-111,9.5],[x-111,11.4],[x-105.7,11.4]],.35);br([[x-91.3,11.2],[x-87,11.2]],.35)};int('a',0,'A');int('b',76.1,'B');
port('auxi',X.xlr('f3'),40.1,-3.6);port('auxo',X.xlr('m3'),67.4,-3.6);port('sa',X.xlr('m3'),100,-3.8);tx('AUXILIARY AUDIO',4,53.7,15.1,{w:700});br([[29.4,9.6],[29.4,15.4],[34,15.4]]);br([[73.6,15.4],[78.9,15.4],[78.9,5.4]]);tx('INPUT',2.8,41.1,-15.9);tx('OUTPUT',2.8,68.8,-15.9);tx('OUTPUT',2.8,101.4,-15.9);tx('STAGE ANNOUNCE',2.6,107,9.8);
port('ac',X.iec(),156.4,-3);tx('100-240 VAC 50-60 Hz',3,157.7,11.2);tx('POWER',2.8,158.3,-15.5);X.phil(B,120.1,-1.8,0,2.5);X.phil(B,193,-1.6,0,2.4);
for(const x of [-206.6,206.6]){const a=k.part('ants',X.ant(),{zoom:9,at:[0,2.6,1]});put(B,a,x,x<0?4:3,1);k.extra('ants',a)}
X.done()}
