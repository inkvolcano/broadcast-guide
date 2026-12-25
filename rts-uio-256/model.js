/* 3D model of the RTS UIO-256. Front and back measured from figure 1 of the manual (page 4): front 0.28 mm per px, scaled to the rack holes; back 0.2376 mm per px, scaled to the connector contacts. Colors, sides and connectors from photos of a used unit. Needs HDParts, TWKit and RUKit. */
function UIO256Model(k){
const R=RUKit(k,{dep:181,bw:437,case:'#8f8d86',face:'#a09e92'}),{T,S,P,F,B,m,bb,HOLE,tx,rr,BLK,X}=R,{put,cy,rg,NI}=P,INK='#2a2a2c',ph=R.phil;
const x=v=>(v-988)*.28,y=v=>(204.5-v)*.28,CHROME=k.mat('#a89a5c',{metalness:.7,roughness:.42}),WH=m('#b9b9b4',.55),TIN=k.mat('#a3a19a',{metalness:.7,roughness:.42});
/* case: folded metal with ten slots in both sides near the back and six screws in the lid */
{const g=new T.Group;put(g,bb(437,43,178,TIN),0,0,-181);for(const s of [-1,1]){put(g,bb(.12,.5,176,m('#4b4a46')),s*218.52,18.6,-180);for(let i=0;i<10;i++)put(g,bb(.12,25,2.4,HOLE),s*218.55,-.4,-169.5+i*5.6);for(const z of [-24,-88,-150]){const q=new T.Group;ph(q,0,0,0,2.6);q.rotation.x=-Math.PI/2;put(g,q,s*212,21.5,z)}}R.root.add(k.part('case',g,{zoom:18,at:[0,21.5*S,-90*S],n:[0,.9,.45]}))}
R.plate([rr(x(850),y(213),80.6,10.1,2,5)],232.7,16.1,10,7);R.on(F);R.ink(INK);
for(const v of [229,1746])for(const w of [158,250])ph(F,x(v),y(w),0,3.6);
tx('UIO-256',3.4,x(324),y(154),{it:1,w:500});tx('RTS',6.2,x(330),y(250),{w:900,it:1});tx('OUTPUT STATUS',3.1,x(861),y(183),{it:1,w:500});tx('INPUT STATUS',3.1,x(852),y(242),{it:1,w:500});tx('1',3.2,x(695),y(212),{w:500});tx('16',3.2,x(1009),y(213),{w:500});
{const g=new T.Group;put(g,bb(81.4,10.8,.2,BLK),0,0,-2.8);const at=h=>i=>[x(721)+i*4.2+Math.floor(i/4)*2.95-x(850),h];put(g,R.leds(16,at(2.7),1.6,[['#5a0f10','#ff3f33']],(s,i)=>s.out&&s.out[i]),0,0,-2.4);put(g,R.leds(16,at(-2.6),1.6,[['#1b5a40','#4dffa0']],(s,i)=>s.inp&&s.inp[i]),0,0,-2.4);for(let i=0;i<3;i++)put(g,bb(2.2,10.6,.3,HOLE),x(778.5+i*71)-x(850),0,-2.6);R.put('leds',g,x(850),y(213),{zoom:7})}
R.ink(INK);R.put('rst',R.push(1.7,.5,'rst'),x(1551),y(195),{zoom:4,press:1});tx('RESET',2.9,x(1551),y(168),{it:1,w:500});
/* ---------- back ---------- */
const u=v=>(v-967.5)*.2376,w=v=>(125-v)*.2376;R.on(B);for(const a of [70,1866])for(const b of [57,193])ph(B,u(a),w(b),0,2.8);
/* 50-pin telephone style socket */
const telco=()=>{const g=new T.Group,D=(a,b,c)=>[[-a+1.5,b],[a-1.5,b],[a,b-1.5],[a-c,-b+1.5],[a-c-1.6,-b],[-a+c+1.6,-b],[-a+c,-b+1.5],[-a,b-1.5]],PL=k.mat('#b9b7b0',{metalness:.8,roughness:.32});put(g,R.holed(rr(0,0,68.4,16.2,.4,2),[rr(0,0,58,9.6,.4,2)],1.1,PL,.2),0,0,0);put(g,R.holed(D(31.4,5.9,2.4),[D(30.2,4.9,2)],6.4,PL,.3),0,0,1);put(g,bb(60,9.4,.1,HOLE),0,0,.3);put(g,k.ext(P.shape(D(29.8,4.6,1.9)),2.6*S,BLK,0),0,0,.3);put(g,bb(55,2.1,3.4,BLK),0,0,2.8);for(let i=0;i<25;i++)for(const s of [-1,1])put(g,bb(.95,.8,3.4,P.GOLD),(i-12)*2.16,s*1.75,2.5);for(const s of [-1,1]){put(g,cy(2.9,3,NI,{seg:6}),s*37.3,-.4,0);put(g,rg(2.1,1.3,1.6,NI),s*37.3,-.4,3);put(g,cy(1.3,.1,HOLE,{seg:18}),s*37.3,-.4,4)}return g};
const ds=n=>{const g=R.dsub(n,0,{nut:TIN});g.traverse(o=>{if(o.material===BLK)o.material=WH;else if(o.material===NI)o.material=CHROME});return g};
R.put('gpo',telco(),u(279),w(116),{zoom:6});R.put('data',ds(9),u(532),w(122),{zoom:4.5});R.put('gpi',telco(),u(785),w(116),{zoom:6});R.put('j3',ds(15),u(1064),w(122),{zoom:4.5});R.put('j4',ds(15),u(1250),w(122),{zoom:4.5});
R.put('sw1',R.dip(8,s=>s.dip1||[0,1,0,0,0,0,0,1],{h:8.6}),u(1396),w(126),{zoom:4.5});R.put('sw2',R.dip(8,s=>s.dip2,{h:8.6}),u(1490),w(126),{zoom:4.5});
for(const [t,a,b] of [['J5',283,61],['J2',532,61],['J7',785,61],['J3',1064,61],['J4',1250,61],['SW1',1399,95],['SW2',1486,95]])tx(t,2.9,u(a),w(b),{w:500});
tx('TELEX',4.8,u(276),w(184),{w:800});R.path([[u(227),w(171)],[u(329),w(171)]],.35);R.path([[u(227),w(197)],[u(329),w(197)]],.35);tx('TELEX COMMUNICATIONS, INC.',2.1,u(476),w(177),{w:500});tx('Minneapolis, MN U.S.A.',2.1,u(476),w(191),{w:500});
/* mains inlet, fuse drawer and voltage selector in one black block */
{const g=new T.Group,G=m('#1d1f24',.5),H=[[-8.3,9],[8.3,9],[12.5,5.5],[12.5,-5.5],[8.3,-9],[-8.3,-9]].map(([a,b])=>[-b*0+a,b]),X0=u(1627)-u(1691.5),oct=[[-12.6,8.6],[8.4,8.6],[12.6,4.8],[12.6,-4.8],[8.4,-8.6],[-12.6,-8.6]].map(([a,b])=>[a+X0,b]);
 put(g,R.holed(rr(0,0,67.2,27.3,1.6,4),[oct],3.4,G,.5),0,0,0);put(g,bb(65,25,.1,HOLE),0,0,.05);for(const [a,b] of [[-6.5,2.2],[6.5,2.2],[0,-2.6]])put(g,bb(1.9,5,2.6,NI),X0+a,b,.1);
 const fx=u(1700)-u(1691.5);put(g,bb(6.4,22.6,.7,m('#26282e',.5)),fx,0,3.4);put(g,bb(3.8,15,.5,m('#15161a',.5)),fx,0,4.1);const vx=u(1767)-u(1691.5);put(g,rg(9.5,9.1,.2,m('#34363c')),vx,.1,3.4);put(g,cy(9,.5,m('#23252a',.5),{seg:48}),vx,.1,3.4);{const s=R.rr(0,0,6,1.5,.7,4);const q=k.ext(P.shape(s),.1*S,HOLE,0);q.rotation.z=-.75;put(g,q,vx,.1,3.92)}
 R.on(g,3.95);R.ink('#d9dadc');tx('110',1.5,vx,-4.7,{w:500});tx('220',1.5,vx-6,-1.5,{w:500});R.on(B);R.put('ac',g,u(1691.5),0,{zoom:5})}
R.done()}
