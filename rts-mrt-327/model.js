/* 3D model of the RTS MRT-327. Front and rear measured from the drawings in the data sheet (6.29 and 5.59 px/mm), depth and assembly from sheets OD6916, AS6591 and AS6593 in the manual, colors and print from the maker's photo. Needs TWKit. */
function MRT327Model(k){
const X=TWKit(k),{T,S,P,F,B,m,bb,HOLE,BLACK,KNOB}=X,{put,cy,rg,rb}=P,tx=X.tx;
const x=v=>(v-845)/6.29,y=v=>(355.5-v)/6.12,GR=m('#3c3c3a',.9),VIO=m('#39345a',.55),TEAL='#0d7f7f';
const cols=[315.5,421,526.5,632,737.5],cuts=[368,474,579,685,792];
X.body();X.front([X.rr((x(259)+x(792))/2,y(297.5),x(792)-x(262),13,.2,2),X.circ(x(1114),y(326),9),X.circ(x(1312),y(317),8.1),X.circ(x(977),y(407),1.35)],cuts.slice(0,5).map(x));
put(F,bb(86,14.4,.2,m('#2c2c2b',.9)),(x(259)+x(792))/2,y(297.5),-2.4);
/* the vertical grooves run through the pocket of the buttons */
X.on(F);
const key=(id,cx,l,st)=>{const g=new T.Group,q=new T.Group;put(q,rb(15.5,10.5,5.2,1.4,VIO,.9),0,0,-2);l.forEach((t,i)=>{const o=X.lift(P.text(t,2.55,{color:'#ecebf4',w:700,align:'left'}));o.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));put(q,o,-6.6,2.3-i*3.6,3.32)});g.add(q);const s=e=>{q.position.z=st(e||{})?-1.9*S:0};k.screens.push(s);s();X.put(id,g,x(cx),y(298.5),{press:1,zoom:4})};
key('ch',cols[0],['CHANNEL','1—2'],s=>s.ch==2);key('call',cols[1],['CALL'],s=>s.callin);key('pm',cols[2],['PANEL','MIC'],s=>s.pm);key('sp',cols[3],['SPKR','ON'],s=>s.sp);key('mic',cols[4],['MIC','ON'],s=>s.micin);
for(const [t,b] of [['CH 1—Out',378],['CH 2—In',398]])tx(t,2.5,x(279),y(b),{color:TEAL,it:1,align:'left'});
X.lamp('callled',x(380.5),y(405.5),2.3,9.2,'#5c5d59',s=>s.call?'#7be02a':0);X.lamp('micled',x(697),y(405.5),2.3,9.2,'#5c5d59',s=>s.mic?'#ff3527':0);
X.knob('vol',x(884),y(376),s=>45,{r:8.7,part:{turn:1}});tx('VOLUME',2.9,x(882),y(296),{it:1});
{const g=new T.Group;put(g,cy(1.3,.1,HOLE),0,0,0);put(g,cy(1.15,.3,m('#5a5c5e')),0,0,-4);put(g,bb(1.9,.35,.06,HOLE),0,0,-3.68);put(F,k.part('side',g,{zoom:3}),x(977),y(407),-1);tx('Sidetone',2.6,x(984),y(445),{it:1})}
/* 6-pin headset socket, set back in its hole */
{const g=new T.Group;put(g,cy(9,.1,HOLE),0,0,-6);put(g,rg(9,8.5,6,m('#2a2a2a',.8)),0,0,-6);put(g,rg(7.9,7.1,6,P.CHR),0,0,-5.6);const D=[];for(let i=0;i<=32;i++){const a=2.45+i/32*4.525;D.push([Math.cos(a)*6.3,Math.sin(a)*6.3])}put(g,cy(7.1,.1,HOLE),0,0,-5);put(g,X.holed(D,[],4.6,m('#17181a',.55),.2),0,0,-5);for(const [a,b] of [[-3.7,.6],[0,-.2],[3.9,.8],[-2.9,-2.4],[0,-3.7],[3.4,-2.3]]){put(g,rg(1,.62,.1,m('#303236')),a,b,-.4);put(g,cy(.62,.06,HOLE),a,b,-.39)}X.put('hset',g,x(1114),y(326),{zoom:4})}
['DYN MIC','HEADSET'].forEach((t,i)=>tx(t,2.6,x(1183),y(373+i*20),{it:1,align:'left'}));
/* optional microphone jack and the plug that covers it */
{const g=new T.Group;put(g,cy(8,.1,HOLE),0,0,-3.2);put(g,rg(5.2,3.3,1.6,P.CHR),0,0,-3);put(g,cy(3.3,.06,HOLE),0,0,-2.6);put(F,k.part('pmic',g,{zoom:4}),x(1312),y(317),0);
 const c=new T.Group;put(c,cy(8.1,2.2,KNOB,{seg:60,top:7.7}),0,0,-.7);const s=bb(15.6,2,.06,m('#2f3844',.7));put(c,s,0,0,1.49);put(c,bb(15.4,.35,.05,m('#8b97a5',.6)),0,-1.05,1.5);c.rotation.z=-.2;const q=k.part('plug',c,{zoom:4});put(F,q,x(1312),y(317),0);k.extra('plug',q)}
tx('RTS SYSTEMS',3,44.3,-18.2,{w:900});tx('MRT327 User Station',2.9,73.2,-18.3,{it:1,color:TEAL});
/* ---------- rear ---------- */
const u=v=>(v-845)/5.585,w=v=>(671.7-v)/5.52;
X.rear([],[[u(306),w(600),2.6],[u(327),w(653),2.4],[u(306),w(738),2.6],[u(1391),w(599),2.6],[u(1370),w(652),2.4],[u(1391),w(737),2.6]]);X.on(B);
const xl=(id,kind,a)=>{const g=new T.Group;g.add(X.shell(kind));X.phil(g,-9.5,11.4);X.phil(g,9.5,-11.4);X.put(id,g,u(a),w(678),{zoom:5})};xl('line','f3',444);xl('loop','m3',597);
{const g=new T.Group;put(g,cy(7,1.8,P.NI,{seg:6}),0,0,0);put(g,rg(5,3.3,3.6,P.CHR),0,0,0);put(g,cy(3.3,.06,HOLE),0,0,1.9);X.put('spk',g,u(978),w(690),{zoom:4})}
for(const [t,h,a,b] of [['Line Input',2.3,408,560],['Line Loop',2.3,588,560],['Speaker',2,1051,680],['8Ω MIN.',2,1051,697],['J4',2.1,383,756],['J5',2.1,526,756],['J3',2.1,925,730],['MRT327 USER STATION',2.5,1220,592]])tx(t,h,u(a),w(b),{it:1,w:500});
tx('RTS',3.6,u(986),w(592),{w:900,it:1});tx('TW Series',2.7,u(1073),w(592),{w:500});
X.done()}
