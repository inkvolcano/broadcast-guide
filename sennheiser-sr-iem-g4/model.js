/* SR IEM G4. Sizes in mm from Sennheiser's outline drawing 578106. The front is the same as on the EM 300-500 G4. */
function buildSR(k){
 const F=G4case(k),{N,r}=F,T=k.T;g4Front(k,F,()=>SRS0,srDraw);
 F.relief(-90.6,26.8,-1);k.put(r,k.rbox(64.7,14.9,.1,1.4,'#0c0c0c',.02),-43.5,29.2,F.z);
 F.pol(-66.7,16.8);F.dc(-66.7,10);k.put(r,k.cyl(2.5,.6,'#6e7070'),-59.7,9.4,F.z);F.B('lan',N.rj45(17,14.4),-47.6,13.2);F.bt('ETHERNET RJ-45',-47.6,3.6,1.9);
 F.bt('USE NT 2-3 ONLY',-83.6,6.5,1.9);F.bt('DC IN',-91.4,3.6,1.9);F.ds(-85.6,3.6,2.8);F.bt('12V/350mA',-76.4,3.6,1.9);
 for(const [id,x,n] of [['loopl',-28.7,'L (I)'],['loopr',-9.7,'R (II)']]){F.B(id,N.jack(5.3,{h:1.2}),x,13);F.bt(n,x,3.6,1.9)}F.bt('LOOP OUT',-19.2,19.6,1.9);F.bt('BAL',-19.2,16.8,1.9);F.bl(-22.4,-16,13);F.bt('+22dBu',-19.2,7,1.8);F.bt('MAX',-19.2,4.2,1.8);
 /* XLR and jack combo socket with its PUSH tab */
 for(const [id,x,n] of [['inl',15.3,'L (I) + MONO'],['inr',50.8,'R (II)']]){const g=new T.Group;g.add(k.ring(12.2,10.6,2.6,k.mat('#1a1b1b',{roughness:.6,envMapIntensity:.3})));g.add(k.ring(10.6,8.6,1.6,k.mat('#242525',{roughness:.7,envMapIntensity:.3})));g.add(k.cyl(8.6,.3,'#0c0d0d'));k.put(g,k.ring(5.4,3.2,1.1,N.met('#aeb2b3')),0,0,.2);k.put(g,k.cyl(3.2,.2,'#030303'),0,0,.35);for(const a of [30,150,270]){const q=a*Math.PI/180;k.put(g,k.cyl(1.3,.3,'#030303'),6.2*Math.cos(q),6.2*Math.sin(q),1.05);k.put(g,k.ring(1.75,1.3,.35,N.met('#aeb2b3')),6.2*Math.cos(q),6.2*Math.sin(q),1)}
  k.put(g,k.rbox(11.2,6.6,3.2,2.2,N.met('#c3c7c8',.4,.45),.4),0,13.4,.2);N.t(g,'PUSH',0,13.2,3.5,1.7,{color:'#6d7172',w:600});F.B(id,g,x,21.5);F.bt(n,x,3.6,1.9)}
 for(const [x,y] of [[5.1,33.4],[25,10.2],[40.7,33.4],[60.7,10.2]])k.put(r,N.screw(2.6,'#8d9192'),x,y,F.z);
 F.bt('BAL',34,9.6,1.9);F.bt('AF IN',34,6.6,1.9);F.bt('+22dBu MAX',34,3.6,1.9);
 k.put(r,N.screw(2.6,'#8d9192'),92.3,27.5,F.z);F.B('rf',N.bnc({hex:7.9}),92.3,12.2);F.bt('ANT',92.3,22.4,2);F.bt('RF OUT',93,3,1.8);F.bt('DC IN',77.4,6.5,1.9);F.ds(70.4,3.6,2.8);F.bt('12V/350mA',79,3.6,1.9);
 return F.g}
var SRS0=null;
