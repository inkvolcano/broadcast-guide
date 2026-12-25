/* EM 300-500 G4. Sizes in mm from the dimension drawing in Sennheiser's product specification SP 1122b v2.0, p. 3. */
/* front with the large display; the SR IEM G4 transmitter has the same one */
function g4Front(k,F,first,draw=oled){
 const {N,f}=F,T=k.T;
 F.P('phones',N.jack(5.3,{h:1}),-91.5,20.5);F.phonesIcon(-91.5,10.6);F.P('volume',N.knob(5.2,12.8,'#1f2020',{mark:-2.1}),-72,20.5,{turn:1});k.put(f,k.cyl(.6,.05,'#2b2a29'),-76.2,10.8,.05);k.put(f,k.cyl(1,.05,'#2b2a29'),-68.3,10.8,.05);
 /* window with the infrared field, the warning light and the display */
 k.put(f,k.frame(89.6,29,.5,.8,1.5,'#cdc4b9'),-17.1,20.5,-.05);k.put(f,k.rbox(88.4,27.8,.4,1,k.mat('#060707',{roughness:.35,envMapIntensity:.35}),.05),-17.1,20.5,-.05);k.put(f,k.frame(68.4,25.4,.1,.5,1,'#1b1c1d'),-8.1,20.6,.34);
 {const q=k.screen(62,22.6,1240,(c,w,h,s)=>draw(c,w/OW,s.s||s.on===false?s:first(),h/OH));const g=new T.Group;g.add(q);F.P('display',g,-8.2,20.9,{z:.42})}
 const lamp=(id,w,h,x,y,pick,off)=>{const m=k.rbox(w,h,.1,.6,off,.01);m.material=new T.MeshBasicMaterial({color:off});k.screens.push(s=>{const c={blue:'#2f7bff',red:'#ff2a1f'}[(pick(s)||'').split('!')[0]];m.material.color.set(c||off).convertSRGBToLinear()});const g=new T.Group;g.add(m);F.P(id,g,x,y,{z:.36,zoom:5})};
 lamp('warn',12.3,2.6,-50.9,31.4,s=>s.led?.warn,'#141111');lamp('ir',12.3,12.6,-50.9,21.6,s=>s.led?.ir,'#0e1013');
 k.put(f,k.ring(1.5,1.1,.05,'#f0f2f2'),-56,11.4,.4);k.put(f,k.cyl(.55,.05,'#f0f2f2'),-56,11.4,.4);F.t('SYNC',-49.8,11.4,2,{z:.45,color:'#f0f2f2'});
 F.P('jog',N.knob(8,15.1,'#1f2020',{n:60}),47,20.5,{turn:1});F.arc(47,20.5,10.4);F.esc('esc',67,27.4,'ESC');F.esc('sync',67,13.5,'SYNC');F.standby(90,20.5);F.t('ew G4',74,5.2,2.3,{w:500})}
function buildEM35(k){
 const F=G4case(k),{N,f,r}=F,T=k.T;g4Front(k,F,()=>EMS0);
 /* back */
 for(const [id,x,n] of [['ant2',-93,'II'],['ant1',-12.1,'I']]){F.B(id,N.bnc({hex:7.9}),x,14.2);F.bt('ANT '+n,x,24.6,2.3);F.bt('RF IN',x,3.6,2)}
 F.bl(-88.5,-67.4,3.8,.4);F.bl(-38.6,-17.4,3.8,.4);F.bt('DC IN',-62.6,3.6,2);F.ds(-56,3.6);F.bt('12V/300mA',-46.8,3.6,2);k.put(r,k.rbox(43.9,27,.1,1.4,'#0c0c0c',.02),-52.4,19.6,F.z);
 F.B('unbal',N.jack(5.3,{h:1.2}),13.4,15.2);F.bt('AF OUT',19,27.6,2.3);F.bt('UNBAL/BAL',15.2,24.6,2.3);F.bl(24.4,28.2,24.6,.35);F.bv(13.4,21.2,22.8);
 {const x=N.xlrM({r:11,c:'#151616'});x.rotation.z=-Math.PI/2;const g=new T.Group;g.add(x);F.B('bal',g,39.4,19.5)}for(const [x,y] of [[49.2,29.5],[29.4,9.8]])k.put(r,N.screw(2.7,'#1e1f1f'),x,y,F.z);F.bt('+18dBu MAX',26,3.6,2);
 k.put(r,k.cyl(2.6,.7,'#6e7070'),55,11.1,F.z);F.B('lan',N.rj45(17,14.4),69.6,15.2);F.bt('ETHERNET RJ-45',69.6,3.6,2);
 F.relief(95.3,27);F.pol(91.35,18);F.dc(91.35,12.1);F.bt('DC IN',91.35,6.4,2);F.ds(84,3.6,2.8);F.bt('12V/300mA',92.8,3.6,2);
 return F.g}
var EMS0=null;
