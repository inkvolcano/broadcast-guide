/* EM 100 G4. Sizes in mm from the dimension drawing in Sennheiser's product specification SP 1117 v2.0, p. 3. */
function buildEM1(k){
 const F=G4case(k),{N,f,r}=F,T=k.T;
 /* window with the infrared field and the display */
 k.put(f,k.frame(89.8,29,.5,.8,1.5,'#cdc4b9'),-17.2,20.4,-.05);k.put(f,k.rbox(88.6,27.8,.4,1,k.mat('#060707',{roughness:.35,envMapIntensity:.35}),.05),-17.2,20.4,-.05);k.put(f,k.frame(66.4,25,.1,.5,1,'#1b1c1d'),-7.4,20.4,.34);
 {const q=k.screen(62.4,22.85,1240,(c,w,h,s)=>oled1(c,w/OW1,s.s||s.on===false?s:EMS1,h/OH1));const g=new T.Group;g.add(q);F.P('display',g,-7.4,20.4,{z:.42})}
 {const m=k.rbox(12.3,16,.1,.6,'#0e1013',.01);m.material=new T.MeshBasicMaterial({color:'#0e1013'});k.screens.push(s=>m.material.color.set(s.led&&s.led.ir?'#2f7bff':'#0e1013').convertSRGBToLinear());const g=new T.Group;g.add(m);F.P('ir',g,-51.2,24.2,{z:.36,zoom:5})}
 k.put(f,k.ring(1.6,1.15,.05,'#f0f2f2'),-55.2,11.3,.4);k.put(f,k.cyl(.6,.05,'#f0f2f2'),-55.2,11.3,.4);F.t('SYNC',-48.9,11.3,2,{z:.45,color:'#f0f2f2'});
 const K=(id,x,y,t)=>{const g=N.key(4.1,2,t||undefined,{h:t=='SYNC'?1.9:2.1});if(!t)k.put(g,k.mesh(new T.ShapeGeometry(k.shape(id=='up'?[[-1.75,-1.1],[1.75,-1.1],[0,1.7]]:[[-1.75,1.1],[1.75,1.1],[0,-1.7]])),new T.MeshBasicMaterial({color:'#e9eceb',side:2})),0,0,2.06);F.P(id,g,x,y,{press:1})};
 K('up',38.9,27.6);K('down',38.9,13.4);K('esc',53.1,27.6,'ESC');K('sync',53.1,13.4,'SYNC');K('set',67,27.6,'SET');F.standby(89.9,20.5);F.t('ew G4',74,5.2,2.3,{w:500});
 /* back */
 {const q=new T.Group,m=k.mat('#161616',{roughness:.8,envMapIntensity:.3});k.put(q,k.rbox(5.2,14,20.3,.8,m,.3),1.6,0,0);k.put(q,k.rbox(3.4,12,12,.6,m,.3),-2.5,0,0);k.put(q,k.rbox(10.8,5,2.4,.6,'#1e1e1e',.2),9.6,0,8);k.put(q,k.rbox(1.6,5,5,.5,'#1e1e1e',.2),14.2,0,4.4);k.put(r,q,-94.6,27,.35);k.part('relief',q,{zoom:7,n:[0,0,1],az:.35})}
 F.pol(-89.8,17.6);F.dc(-89.8,11.5);F.bt('DC IN',-96.4,3.4,2);F.ds(-90.2,3.4,2.8);F.bt('12V/300mA',-80.8,3.4,2);
 {const x=N.xlrM({r:11,c:'#151616'});x.rotation.z=-Math.PI/2;const g=new T.Group;g.add(x);F.B('bal',g,-68.3,19.2)}for(const [x,y] of [[-58.6,29.2],[-78.3,9.2]])k.put(r,N.screw(2.7,'#1e1f1f'),x,y,F.z);
 F.B('unbal',N.jack(5.3,{h:1.2}),-46.5,14.7);F.bt('AF OUT',-46.5,26.4,2.2);F.bt('BAL/UNBAL',-46.5,23.4,2.2);F.bl(-55.4,-51.6,26.4,.3);F.bv(-46.5,20.6,22);F.bt('+18dBu MAX',-56.8,3.4,2);
 for(const [id,x] of [['data1',-29.4],['data2',-8.4]]){const g=new T.Group;g.add(k.rbox(12.3,12.6,.7,.5,'#17191a',.15));k.put(g,k.box(8.8,7.4,.12,'#040404'),0,1.5,.7);k.put(g,k.box(6.4,2.2,.12,'#040404'),0,-3.3,.7);k.put(g,k.box(4.4,1.6,.12,'#040404'),0,-5.2,.7);for(let i=0;i<4;i++)k.put(g,k.box(.5,3.4,.15,'#d9b45a'),-1.9+i*1.27,3.4,.74);for(const q of [1,-1])k.put(g,k.box(1.4,1.4,.2,'#5d6163'),q*3.2,-4.9,.76);F.B(id,g,x,13.9);F.bt('DATA',x,23.4,2.2)}
 for(const [id,x,n] of [['ant2',11,'II'],['ant1',92.1,'I']]){F.B(id,N.bnc({hex:7.9}),x,14.2);F.bt('ANT '+n,x,24.7,2.3);F.bt('RF IN',x,3.4,2)}
 F.bl(15.6,37,3.6,.4);F.bl(65,87.4,3.6,.4);F.bt('DC IN',41.6,3.4,2);F.ds(48,3.4);F.bt('12V/300mA',57.3,3.4,2);k.put(r,k.rbox(43.9,26.8,.1,1.6,'#0c0c0c',.02),51.6,19.5,F.z);
 return F.g}
var EMS1=null;
