/* RSP-1216HL and ESP-1216HL: two panels in the same 1 rack unit housing. Millimeters, 1 unit = 40 mm (S).
   Official size RSP-1216HL 483 x 44 x 138 mm, 95 mm behind the rack ears; ESP-1216HL 483 x 44 x 131 mm, 102 mm behind the ears.
   Front measured from the straight-on figure "RSP-1216HL_front" in the manual: 5.135 px per mm at 2560 px wide, centre (1283, 123).
   Rear measured from the rear figures in "Operating Elements", straightened to 445 x 44 mm at 6 px per mm. */
window.RIEDEL_1U=esp=>k=>{
 const R=RIEDEL(k),{T,S,b,L,put,body,dark,shell,blk,gloss,rb,cyl,text,grey}=R,F=(x,y)=>[(x-1283)/5.135,(123-y)/5.135],Q=(x,y)=>[x/6-222.5,22-y/6],D=esp?102:95,FD=esp?29:43,Z=2.2;
 k.put(k.scene,k.box(441*S,42.8*S,(D-4)*S,shell),0,0,(-D/2-1.9)*S);
 const f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-D*S),tp=k.face(null,'top',0,21.4*S,0),blue=k.mat('#23283a',{roughness:.6,metalness:.1,envMapIntensity:.4});
 R.rackFront(f,{H:44,ys:[16.4,-16.1],yc:8.4,hh:17,hw:esp?[7,16,9.4]:[10,24,9.4],D:FD,slot:[10.6,6.4],cast:esp?[blue,blue]:null});
 {const a=F(298,0)[0],c=F(2313,0)[0];put(f,rb(c-a,42.6,2.2,.6,gloss),[(a+c)/2,0],0)}
 /* two key displays, 8 keys each */
 [[290,1175,315,1136],[1190,2073,1212,2032]].forEach(([x0,x1,a,c],d)=>R.display(f,'keydisp',[F(x0,0)[0],F(x1,0)[0],F(0,133)[1],F(0,12)[1]],[F(a,0)[0],F(c,0)[0],F(0,105)[1],F(0,18)[1]],1640,(cx,W,H,s)=>L.keys(cx,W,H,s,d),Z));
 R.levers(f,[370,472,574,676,777,878,980,1082,1264,1366,1468,1570,1672,1773,1874,1975].map(x=>F(x,186)),Z);
 if(esp)text(f,'ESP-1216HL',[186,15.4],2.1,{z:Z+.1});
 else{
  R.display(f,'info',[F(2110,0)[0],F(2300,0)[0],F(0,150)[1],F(0,22)[1]],[F(2121,0)[0],F(2278,0)[0],F(0,143)[1],F(0,35)[1]],620,L.info,Z,{zoom:3.6});
  for(const [id,o,x,y] of [['light',R.lightSensor,2054,148],['panelmic',R.panelMic,2073,213],['nfc',R.nfc,2092,50],['bt',R.bt,2092,99]])k.part(id,put(f,o(),F(x,y),Z),{zoom:3});
  R.encoder(f,'small',F(2126,184),Z,4.7,12,'mic','#6d7073');R.encoder(f,'big',F(2292,184),Z,4.7,12,'spk');
  k.part('usba',put(f,R.usbA(),F(2205,186),Z),{zoom:3.2});put(f,R.usbSign(),F(2205,215),Z+.12);
  k.part('speaker',put(f,R.grille(16,37,19,i=>i%2?7:6,null),F(2363,118),Z),{zoom:3.6});
  {const t=k.text('RSP-1216HL',{h:2.1*S,color:'#d7dcdd'});t.rotation.z=-Math.PI/2;put(f,t,F(2421,160),Z+.1)}
  k.part('micjack',put(f,R.micJack(),F(205,60),Z),{zoom:3});R.micLight(f,F(245,60),Z);k.part('xlr',put(f,R.xlr4(),F(212,167),Z),{zoom:3.2});R.goose(f,F(205,60),Z)}
 /* top screws, as far as the front figure shows them */
 for(const [x,z] of esp?[[0,35]]:[[0,35],[197,22],[208,30]])put(tp,b.screw(6,1),[x,z],0);

 /* ---- rear ---- */
 put(r,rb(445,43.6,1.2,.3,dark),[0,0],0);const z=1.2,rt=(t,x,y,h=2,o={})=>text(r,t,Q(x,y),h,{z:z+.1,...o});
 for(const x of [102,405,814,2569])put(r,rb(13,1.5,.2,.2,body('#0d1a10'),.03),Q(x,58),z);
 for(const [x,y,q] of [[37,132,2.6],[92,140,3.6],[2627,132,2.9]])put(r,R.scw(q),Q(x,y),z);
 k.part('power',put(r,R.iec(28,22),Q(222,160),z),{zoom:3.6});rt('INPUT\n100-240V AC\n50-60 Hz\nmax 2 A',351,173,2,{a:'left'});
 k.part('sd',put(r,(()=>{const g=new T.Group;g.add(rb(16.6,3.7,.8,.3,body('#17191a'),.1));k.put(g,R.flat(k.box(12.5*S,1.5*S,.1*S,k.mat('#6f7376'))),0,0,.82*S);k.put(g,R.flat(k.box(11*S,.6*S,.1*S,blk)),0,0,.9*S);return g})(),Q(1212,75),z),{zoom:3});rt('MICRO SD',1211,101);
 for(const [x,l,t] of [[1192,1190,'S1'],[1235,1233,'S2']]){k.part('s1s2',put(r,cyl(.6,.2,k.mat('#f0f2f2')),Q(x,48),z),{zoom:3});rt(t,l,26)}
 /* fan opening: three curved slots, traced from the rear figure */
 const c=[[[[-34,-195],[-90,-200],[-165,-112],[-200,-45],[-200,35],[-125,75]],[[-125,75],[-109,15],[-103,-45],[-74,-115],[-25,-165],[35,-195]]],[[[-200,70],[-160,135],[-100,195],[-20,212],[65,208]],[[65,208],[65,118],[0,118],[-80,105],[-140,82],[-200,70]]],[[[85,-185],[150,-135],[200,-55],[203,35],[165,145]],[[165,145],[150,105],[139,25],[104,-45],[50,-95],[-18,-113],[85,-185]]]].map(q=>q.map(e=>e.map(([x,y])=>[x/10.54,-y/10.54])));c[0][0][0]=[35/10.54,195/10.54];
 {const g=R.fanSwirl(c);for(const [x,y] of [[-16,15.7],[16,15.7],[-16,-17],[16,-17]])k.put(g,cyl(1.6,.8,k.mat('#c9cbcc',{metalness:.5,roughness:.4,envMapIntensity:.6}),{seg:20}),x*S,y*S,0);k.part('fan',put(r,g,Q(1395,125),z),{zoom:3.8})}
 const {rj,LED,dsub}=R,turn=g=>{const o=new T.Group;g.rotation.z=Math.PI;o.add(g);return o};
 if(esp){k.part('expio',put(r,rj(18,12.9,1,LED),Q(1719,102.5),z),{zoom:3});k.part('expio',put(r,rj(18,12.9,0,LED),Q(1719,179.5),z),{zoom:3});rt('EXP I/O',1718,52);rt('EXP I/O',1718,226);return}
 k.part('sfp',put(r,R.sfp(),Q(960,95),z),{zoom:3.2});rt('ETH 3',925,141);rt('ETH 4',1016,141);
 k.part('usbc',put(r,R.usbC(),Q(1094,73),z),{zoom:2.8});rt('USB',1096,101);
 for(const [x,a,c2,ia,ic,l] of [[1594,'ETH 1','ETH 2','eth','eth',LED],[1719,'EXP','MGNT','exp','mgnt',LED],[2290,'AUDIO A','AUDIO B','audio','audio',0],[2417,'HEADSET A','HEADSET B','headset','headset',0]]){k.part(ia,put(r,rj(18,12.9,1,l),Q(x,102.5),z),{zoom:3});k.part(ic,put(r,rj(18,12.9,0,l),Q(x,179.5),z),{zoom:3});rt(a,x,45);rt(c2,x,239)}
 k.part('mx1',put(r,rj(16.8,14.4,1,0),Q(1847,107),z),{zoom:3});rt('MATRIX 1',1845,45);k.part('mx2',put(r,b.bncs([[0,0]],.93),Q(1841,204),z),{zoom:3});rt('MATRIX 2',1845,239);
 k.part('dp',put(r,R.dport(),Q(1967,83),z),{zoom:2.8});rt('DP',1967,45);
 k.part('gpiin',put(r,turn(dsub(false)),Q(2131,101),z),{zoom:3.2});rt('GPI-IN',2038,143);k.part('gpiout',put(r,turn(dsub(true)),Q(2131,196),z),{zoom:3.2});rt('GPI-OUT',2030,239);
};
