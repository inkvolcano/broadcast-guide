/* 3D model of the Pliant CrewCom CRT-2400 radio transceiver: 160 mm wide, 46 mm deep (manual, page 19). S = 0.028 units per mm.
   Top and bottom are measured from the drawings on pages 12 and 13, the back is read from the slanted pictures on page 15,
   the height of the case, the antennas and the colors from a dealer's front photo. x = to the right seen from the front, y = up, z = 0 at the front. */
function CRTModel(k){
const S=.028,W=160,H=174,D=46,X=TWKit(k,S,{dep:D}),{T,P,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P;
const CASE=m("#0b0c0d",.9),PL=m('#0e0f10',.66),BLK=m('#0a0b0c',.55),RUB=m('#17181a',.8),MET=k.mat('#4d5054',{metalness:.6,roughness:.42}),RING=k.mat('#3a3b3a',{metalness:.45,roughness:.5}),WH='#eef0f0';
const face=(ax,ay,az,p)=>{const g=new T.Group,M=new T.Matrix4().makeBasis(new T.Vector3(...ax),new T.Vector3(...ay),new T.Vector3(...az));g.quaternion.setFromRotationMatrix(M);g.position.set(p[0]*S,p[1]*S,p[2]*S);root.add(g);return g};
const FR=face([1,0,0],[0,1,0],[0,0,1],[0,0,0]),TOP=face([-1,0,0],[0,0,1],[0,1,0],[0,H/2,-D/2]),BOT=face([1,0,0],[0,0,1],[0,-1,0],[0,-H/2,-D/2]),RE=face([-1,0,0],[0,1,0],[0,0,-1],[0,0,-D]);
const add=(id,g,to,x,y,o)=>{const q=k.part(id,g,o||{zoom:4});q.position.set(x*S,y*S,0);to.add(q);return q};
/* ---------- case ---------- */
{const g=new T.Group,o=[];const c=(cx,cy0,r,a)=>{for(let i=0;i<=8;i++){const q=(a+i*90/8)*Math.PI/180;o.push([cx+Math.cos(q)*r,cy0+Math.sin(q)*r])}};c(W/2-3,D/2-3,3,0);c(-W/2+3,D/2-3,3,90);c(-W/2+.8,-D/2+2,.8,180);c(W/2-.8,-D/2+2,.8,270);
 const q=holed(o,[],H,CASE,0);q.position.z=-H*S;g.add(q);add('case',g,TOP,0,0,{zoom:12,at:[W/2*S*.6,0,-H*.4*S],n:[0,1,.4]});
 const u=new T.Group,hw=W/2-.4,hh=H/2-.2,f=8.5,U=[[-hw,-hh],[-hw,hh],[hw,hh],[hw,-hh],[hw-f,-hh],[hw-f,hh-f],[-hw+f,hh-f],[-hw+f,-hh]];put(u,holed(U,[],1.4,CASE,.15),0,0,-1.6);for(const s of [-1,1])put(u,bb(.3,f*1.38,.05,HOLE),0,0,-9);
 for(const [x,y] of [[-46,hh-f/2],[0,hh-f/2],[46,hh-f/2],[-hw+f/2,56],[-hw+f/2,-56],[hw-f/2,56],[hw-f/2,-56]])X.phil(u,x,y,-.2,2.4,MET);RE.add(u);k.extra('case',u)}
/* print on the front */
{const g=new T.Group;FR.add(g);X.on(g,.12);X.ink('#6a6c6e');tx('PLIANT',17,0,1.5,{w:600,s:.16});tx('TECHNOLOGIES',5.4,0,-13,{w:500,s:.16});tx('CREWCOM',9,2,-73,{w:600,s:.1});tx('CRT-2400',4.2,22,-80.5,{w:500,s:.08});k.extra('case',g)}
/* ---------- back: two threaded holes and the label ---------- */
{const g=new T.Group;for(const y of [16,-16]){put(g,rg(3.6,1.9,.5,MET),0,y,0);put(g,cy(1.9,.1,HOLE),0,y,.02)}add('mount',g,RE,0,0,{zoom:7,at:[0,0,1*S]});const l=new T.Group;put(l,rb(64,48,.15,1,m('#26282a',.6),0),0,0,0);add('label',l,RE,0,-50,{zoom:7})}
/* ---------- top ---------- */
{const t=x=>(x-494)/5.11,u=y=>(253-y)/5.11;X.on(TOP,.12);X.ink(WH);tx('L',3.4,t(169),u(309),{w:700});tx('R',3.4,t(820),u(309),{w:700});tx('PING',2.5,0,u(275),{w:600});
 const g=new T.Group;put(g,cy(2.9,.4,HOLE),0,0,0);put(g,cy(2.4,1.3,m('#d9dcdd',.35),{top:1.5}),0,0,.1);add('ping',g,TOP,t(494),u(308),{zoom:3.4});
 for(const [id,x,s] of [['antl',t(169),-1],['antr',t(820),1]]){const a=new T.Group;put(a,cy(8.1,2.6,MET,{seg:6,top:7.8}),0,0,0);put(a,cy(6.2,5,RING),0,0,2.4);for(let i=0;i<4;i++)put(a,rg(6.6,5.8,.6,RING),0,0,3+i*1.15);put(a,cy(4.7,4,NI),0,0,7);put(a,cy(6.6,4.6,RUB),0,0,8.4);put(a,cy(7.2,9,RUB,{top:7.1}),0,0,12.8);for(let i=0;i<18;i++){const q=i*Math.PI/9;const r=bb(.7,.5,7,BLK);r.rotation.z=q;put(a,r,Math.sin(q)*-7.1,Math.cos(q)*7.1,16.4)}
  put(a,cy(6.6,13,RUB,{top:6.4}),0,0,21.8);/* hinge */for(const e of [-1,1])put(a,bb(9.6,3,7,RUB),0,e*4.4,34.4);const pin=cy(5,11.6,RUB);pin.rotation.x=Math.PI/2;put(a,pin,0,5.8,41);const pn=cy(1.3,12.6,MET);pn.rotation.x=Math.PI/2;put(a,pn,0,6.3,41);
  const b=new T.Group;let z=0;put(b,bb(8,5.6,9,RUB),0,0,3);for(const [r0,r1,l] of [[6,5.3,39]])put(b,cy(r0,l,RUB,{top:r1}),0,0,5);z=44;for(let i=0;i<3;i++){put(b,cy(4.6,.8,BLK),0,0,z);put(b,cy(5.1,1.4,RUB),0,0,z+.8);z+=2.2}put(b,cy(4.9,33,RUB,{top:3.9}),0,0,z);z+=33;put(b,cy(3.9,1.6,RUB,{top:3}),0,0,z);z+=1.6;put(b,cy(3,26,RUB,{top:2.8}),0,0,z);z+=26;for(let i=0;i<2;i++){put(b,cy(2.4,.7,BLK),0,0,z);put(b,cy(2.8,1.2,RUB),0,0,z+.7);z+=1.9}put(b,cy(2.8,5.6,RUB,{top:2.6}),0,0,z);const tip=k.mesh(new T.SphereGeometry(2.6*S,20,14),RUB);put(b,tip,0,0,z+5.6);
  b.rotation.y=s*Math.PI/4;put(a,b,0,0,41);add(id,a,TOP,x,u(233),{zoom:9,at:[s*30*S,0,60*S],n:[0,1,.3]})}}
/* ---------- bottom ---------- */
{const x=v=>(v-487.5)/4.656,y=v=>(812-v)/4.656,w=4.656;X.on(BOT,.12);X.ink(WH);tx('2400',7.6,x(190),y(755),{w:700});
 const t=(s,h,a,b,o)=>tx(s,h,x(a),y(b),{w:700,...o});t('ERROR',2.5,181,883);t('NET',2.3,490,832);t('PWR',2.3,490,845);t('RX',2.5,656,842);t('TX',2.5,691,842);t('MODE',2.5,731,842);t('48VDC',2.2,794,882,{w:500});t('POWER',2.2,794,895,{w:500});
 const L=(p,c)=>X.path(p.map(q=>[x(q[0]),y(q[1])]),.32,!!c);
 L([[256,760],[256,726],[261,721],[499,721],[507,729],[515,721],[626,721],[631,726],[631,768]]);L([[256,862],[256,888],[261,893],[499,893],[507,885],[515,893],[626,893],[631,888],[631,840]]);L([[507,729],[507,885]]);L([[467,804],[490,804],[490,822]]);L([[795,832],[795,854]]);L([[324,884],[347,884]]);L([[371,884],[395,884]]);
 const pill=(s,a,b,l,rot,h=2.1)=>{const g=new T.Group;put(g,rb(l,3,.12,1.4,m('#e8eaea',.6),0),0,0,.02);X.on(g,.2);X.ink('#0b0c0d');tx(s,h,0,0,{w:700});X.on(BOT,.12);X.ink(WH);if(rot)g.rotation.z=-Math.PI/2;put(BOT,g,x(a),y(b),0)};pill('CREWNET IN',256,809,20.5,1);pill('RT LOOP',631,804,14,1);pill('OR',359,884,4.4,0,1.9);
 const led=(g,a,b,col)=>{put(g,cy(1.55,.25,HOLE),a,b,0);put(g,cy(1.2,.7,m(col||'#2c7a36',.4),{top:.7}),a,b,.1)},one=(id,a,b,col)=>{const g=new T.Group;led(g,0,0,col);add(id,g,BOT,x(a),y(b),{zoom:2.8})};
 one('err',181,862,'#4a4d50');one('net',490,862);one('rx',656,862);one('tx',693,862);one('mode',730,862);one('pled',795,862);
 {const g=new T.Group;for(const a of [292,316,403,426])led(g,x(a)-x(359),0);add('inled',g,BOT,x(359),y(884),{zoom:3.6})}{const g=new T.Group;for(const a of [554,578])led(g,x(a)-x(566),0);add('lpled',g,BOT,x(566),y(884),{zoom:3})}
 /* USB */{const g=new T.Group;put(g,rb(9.6,4.6,.1,.4,HOLE,0),0,0,0);put(g,holed([[-3.8,1.5],[3.8,1.5],[3.8,.1],[2.8,-1.3],[-2.8,-1.3],[-3.8,.1]],[[[-3.4,1.1],[3.4,1.1],[3.4,.1],[2.6,-.9],[-2.6,-.9],[-3.4,.1]]],.8,CHR,.05),0,0,.1);put(g,bb(4.8,.6,.6,m('#222427',.6)),0,.3,.1);add('usb',g,BOT,x(223),y(858),{zoom:3})}
 /* fiber */{const g=new T.Group,C=m('#1c4fc4',.45);put(g,rb(16.6,11.8,.15,.3,HOLE,0),0,0,0);put(g,holed(rr(0,0,14.6,10,.4,2),[rr(-3.4,.1,5,6.6,.3,2),rr(3.4,.1,5,6.6,.3,2)],2.4,C,.2),0,0,.1);put(g,bb(14,9.4,.1,HOLE),0,0,.12);for(const s of [-1,1])put(g,rg(1.25,.55,1.6,P.WHT),s*3.4,-.5,.2);add('fib',g,BOT,x(304),y(841),{zoom:3.4})}
 /* locking RJ-45 sockets */for(const [id,a] of [['rj',413],['loop',565]]){const g=new T.Group;put(g,rg(11.4,8.7,2,RING),0,0,0);put(g,cy(8.8,.9,BLK,{seg:48}),0,0,.1);const o=[[-6,3.6],[6,3.6],[6,-3.4],[3.4,-3.4],[3.4,-5],[2,-5],[2,-6.4],[-2,-6.4],[-2,-5],[-3.4,-5],[-3.4,-3.4],[-6,-3.4]];put(g,holed(o,[],.1,HOLE,0),0,0,1);for(let i=0;i<8;i++)put(g,bb(.5,2.6,.3,GOLD),(i-3.5)*1.05,2.1,1.05);
  put(g,holed([[-2.6,9.6],[2.6,9.6],[2.6,10.8],[5,13],[4.6,15.4],[3,16.4],[-3,16.4],[-4.6,15.4],[-5,13],[-2.6,10.8]],[],1.8,m('#3b3c3a',.6),.4),0,0,.6);X.phil(g,-9.9,9.9,0,2.5,MET);X.phil(g,9.9,-9.9,0,2.5,MET);add(id,g,BOT,x(a),y(806),{zoom:4})}
 /* power */{const g=new T.Group;put(g,cy(9.1,3,m('#1c1d1f',.5),{seg:6,top:8.8}),0,0,0);g.children[0].rotation.z=0;put(g,rg(5.4,4.2,7,MET),0,0,2.6);put(g,cy(4.2,.3,BLK),0,0,3);for(const s of [-1,1])put(g,cy(.75,3.4,GOLD,{top:.6}),s*1.7,0,3.2);add('dc',g,BOT,x(795),y(790),{zoom:3.6})}}
X.done()}
