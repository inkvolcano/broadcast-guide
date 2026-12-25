/* 3D models of the RTS SSA-424, SSA-424A (id a, b) and SSA-324 (c). Fronts and backs measured from the figures in the manuals: SSA-424 figure 1 (0.2016 mm per px), SSA-324 figures 3-1 and 2-1 (0.1385 and 0.1392 mm per px). Colors and small parts from photos. Needs TWKit and RUKit. */
function SSAModel(k,id){
const old=id=='c',X=RUKit(k,{s:.05,dep:202.7,case:old?'#8d8c88':'#9a9a95',face:old?'#93918d':'#a09d92'}),{T,S,P,F,B,m,bb,HOLE,BLK}=X,{put,cy,rg,rb,NI}=P,tx=X.tx,TEAL='#0b7472',SIL=k.mat('#b9bcbe',{metalness:.8,roughness:.35});
/* power light in a slot */
const bar=(x,y,w,h,off,lit)=>{const g=new T.Group;put(g,bb(w+.5,h+.5,.05,HOLE),0,0,.01);put(g,bb(w,h,.3,m(off,.45)),0,0,.02);const f=new T.Mesh(new T.PlaneGeometry(w*.92*S,h*.96*S),new T.MeshBasicMaterial({color:P.C(lit),toneMapped:false}));put(g,f,0,0,.36);const s=st=>f.visible=!(st&&st.pw===0);k.screens.push(s);s();X.put('pw',g,x,y,{zoom:3.4})};
/* white slotted trimmer at the bottom of a hole; ang(state) in degrees, clockwise */
const slot=(r,mt,ang,z,o={})=>{const g=new T.Group,q=new T.Group;put(g,rg(r+.45,r,.1,m('#4a4a46')),0,0,.01);put(g,cy(r,.05,HOLE),0,0,z-1);put(q,cy(r*.93,1,mt),0,0,z-.9);put(q,bb(r*1.75,r*.3,.06,o.ink||m('#3b3d3e')),0,0,z+.12);if(o.half)put(q,bb(r*.3,r*.5,.07,o.ink||m('#3b3d3e')),0,r*.5,z+.12);g.add(q);const s=st=>{q.rotation.z=-ang(st||{})*Math.PI/180};k.screens.push(s);s();return g};
const xl=(pid,x,y,B2)=>{const g=new T.Group;g.add(X.shell('f3'));X.phil(g,B2[0],B2[1]);X.phil(g,B2[2],B2[3]);X.put(pid,g,x,y,{zoom:5})};
if(!old){
 const q=.2016,x=v=>(v-971.5)*q,y=v=>(498-v)*q,D=[0,494],SY=['a','b'],WH=m('#a9a9a2',.6);
 const cuts=D.flatMap((d,i)=>[X.circ(x((i?1049:555)),y(448),1.55,28),X.circ(x(i?1049:555),y(498),1.55,28),X.circ(x(632+d),y(543),2.45,32),X.circ(x(726+d),y(543),2.45,32)]);
 X.body();X.front(cuts,[]);X.on(F);
 bar(x(555),y(543),2.8,7.7,'#2c6e63','#35e08a');
 X.ink('#55585a');tx('POWER',2.3,x(554),y(577),{w:500});
 SY.forEach((c,i)=>{const d=D[i],U=c.toUpperCase(),tr=i?1049:555,mx=(i?1226:732);
  X.ink(TEAL);['LEVEL','SET'].forEach((t,n)=>tx(t,1.95,x(i?1054:556),y(414+n*14),{w:500}));tx('SYSTEM '+U,2.35,x(mx),y(419),{w:500});
  [['TO','4W',441],['TO','2W',491]].forEach(([a,b,v])=>{tx(a,1.95,x(i?1397:902),y(v),{w:500});tx(b,1.95,x(i?1397:902),y(v+14),{w:500})});
  ['-15','-12','-9','-6','-3','0','+3','+6','+9','+12'].forEach((t,n)=>tx(t,1.9,x(mx-135+n*30),y(473),{w:500}));
  [['4',447.5,448],['2',498.5,498]].forEach(([w,v,ty])=>{
   X.put(c+'t'+w,slot(1.55,m('#77777a',.4),s=>(s[c+'t'+w]||0)*11,-3.2,{ink:HOLE}),x(tr),y(ty),{zoom:3,turn:1});
   const g=new T.Group,on=[];put(g,bb(308*q,29*q,.12,m('#14110f',.35)),0,0,.02);
   for(let n=0;n<10;n++){const X0=(n*30-135)*q;put(g,bb(26*q,20*q,.1,m(n<8?'#143a37':n<9?'#4c4b3a':'#440c12',.35)),X0,0,.14);const l=new T.Mesh(new T.PlaneGeometry(26*q*S,20*q*S),new T.MeshBasicMaterial({color:P.C(n<8?'#2ee6a0':n<9?'#ffb52e':'#ff3a36'),toneMapped:false}));put(g,l,X0,0,.28);on.push(l)}
   const s=st=>{const z=(st&&st.lv||{})[c+w]||0;on.forEach((l,n)=>l.visible=n<z)};k.screens.push(s);s();X.put(c+'m'+w,g,x(mx),y(v),{zoom:5})});
  X.ink('#55585a');
  X.put(c+'ref',slot(2.45,WH,s=>((s[c+'ref']??3)-2)*40,-1.2,{half:1}),x(632+d),y(543),{zoom:3.4,turn:1});
  X.put(c+'ch',slot(2.45,WH,s=>((s[c+'ch']??0)-2)*40,-1.2,{half:1}),x(726+d),y(543),{zoom:3.4,turn:1});
  [['-10dB',607,552],['0dB',606,537],['+4dB',632,524],['+8dB',659,537],['+12dB',660,552]].forEach(([t,a,b],n)=>tx(t,1.75,x(a+d-(n==0?6:0)),y(b),{w:500}));
  ['4W LEVEL','REF SEL'].forEach((t,n)=>tx(t,1.75,x(637+d),y(576+n*10.5),{w:500}));
  [['OFF',699,552],['1',709,535],['2',726,524],['BAL',748,535],['OFF',754,552]].forEach(([t,a,b])=>tx(t,1.75,x(a+d),y(b),{w:500}));
  tx('2W CHAN SEL',1.8,x(830+d),y(526),{w:500});
  const g=new T.Group;[1,2,3].forEach((n,j)=>{const a=(j-1)*31.5*q;const l=X.lamp(1.35,'#1f6b43','#4dff8e',s=>(s[c+'ch']??0)==n);put(g,l,a,0,0);tx(['1','2','BAL'][j],1.8,x(830+d)+a,y(562),{w:500})});X.put(c+'led',g,x(830+d),y(543),{zoom:3.6})});
 X.ink('#26282a');tx('RTS',3.6,x(1303),y(583),{w:900,it:1});X.ink(TEAL);tx(id=='b'?'SSA-424A':'SSA-424',3,x(id=='b'?1377:1374),y(583),{w:500});
 /* ---------- rear ---------- */
 const v=a=>(821-a)*q;X.rear([],[[x(478),v(757),2.6],[x(478),v(885),2.6],[x(485),v(835),1.7],[x(1463),v(757),2.6],[x(1463),v(885),2.6],[x(1456),v(806),1.7]]);X.on(B);X.ink('#55585a');
 const ds=(pid,a,b,male)=>X.put(pid,X.dsub(9,male),x(a),v(b),{zoom:5}),rj=(pid,a,b)=>{const g=new T.Group;put(g,X.holed(X.rr(0,0,14.3,13.3,.4,2),[[[-4.9,3.4],[-1.6,3.4],[-1.6,4.9],[1.6,4.9],[1.6,3.4],[4.9,3.4],[4.9,-3.8],[-4.9,-3.8]]],2.2,BLK,.2),0,0,0);put(g,bb(13.4,12.4,.05,HOLE),0,0,.02);for(let i=0;i<6;i++)put(g,bb(.42,2.4,.12,P.GOLD),(i-2.5)*1.02,-2.4,.1);X.put(pid,g,x(a),v(b),{zoom:4})};
 ds('auxb',616,777,1);ds('dbb',616,854,0);rj('rjb',731,856);xl('xb',x(841),v(813),[-10.1,11.3,9.9,-11.5]);xl('xa',x(981),v(813),[-10.1,11.3,9.9,-11.5]);rj('rja',1087,856);ds('auxa',1204,777,1);ds('dba',1204,856,0);
 {const g=new T.Group;put(g,rg(8.5,6.2,2.6,SIL),0,0,0);put(g,rg(7.6,6.2,.5,NI),0,0,2.6);put(g,cy(6.2,.4,BLK),0,0,0);put(g,cy(4.9,2,m('#1b1c1e',.5)),0,0,.3);for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/4;put(g,cy(.75,.06,HOLE),Math.cos(a)*3.2,Math.sin(a)*3.2,2.31)}X.put('j5',g,x(1344),v(838),{zoom:4.5})}
 for(const [t,a,b,h] of [['AUX',616,740,2],['J4B',616,809,1.9],['J3B',616,889,1.9],['J2B',731,899,1.9],['J1B',841,881,1.9],['J1A',981,881,1.9],['J2A',1087,899,1.9],['AUX',1204,740,2],['J4A',1204,809,1.9],['J3A',1204,889,1.9],['Telex Communications, Inc., Made in U.S.A.',911,729,1.8],['4 WIRE SYSTEM',677,914,2],['4 WIRE SYSTEM',1160,914,2],['2 WIRE SYSTEM',911,904,2],['J5 POWER',1344,745,1.9],['+5V 3A',1344,759,1.7],['+15V 1.6A',1344,773,1.7],['-15V 0.3A',1344,787,1.7],['+5V',1282,841,1.7],['RTN',1405,841,1.7],['+15V',1288,881,1.7],['-15V',1401,881,1.7],['RTN',1344,898,1.7]])tx(t,h,x(a),v(b),{w:500});
}else{
 const q=.13849,x=v=>(v-1026.5)*q,y=v=>(729-v)*q,VIO=m('#39345a',.55),SY=[['a',485,540],['b',847,902]],TN=['to','fr','du','lo','me','hi'];
 X.body();const cuts=SY.flatMap(([,a])=>[X.rr(x(a+55),y(674.5),16.1,11.1,1.4,4),X.rr(x(a+179),y(674.5),16.1,11.1,1.4,4),...TN.map((_,i)=>X.circ(x(a+55*i),y(796),1.75,28))]);X.front([...cuts,X.circ(x(1282),y(689),11.7),X.circ(x(1471),y(753),5.6)]);X.on(F);
 SY.forEach(([c,a],i)=>{const key=(pid,X0,l,st)=>{const g=new T.Group,u=new T.Group;put(u,rb(15.4,10.3,5.2,1.6,VIO,.9),0,0,-2);l.forEach((t,n)=>{const o=X.lift(P.text(t,2.5,{color:'#ecebf4',w:700,align:'left'}));o.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));put(u,o,-6.2,(l.length>1?1.2:1.2)-n*3.1,3.32)});g.add(u);const s=e=>{u.position.z=st(e||{})?-1.9*S:0};k.screens.push(s);s();X.put(pid,g,x(X0),y(674.5),{press:1,zoom:4})};
  key(c+'ch',a+55,['Channel','Select'],s=>s[c+'ch']==2);key(c+'test',a+179,['Test'],s=>s[c+'test']);
  X.ink(TEAL);tx(i?'S y s t e m  B':'S y s t e m  A',2.5,x(a+115),y(607),{it:1});
  X.ink('#26282a');tx('L e v e l',2.2,x(a+55),y(763),{it:1});tx('N u l l',2.2,x(a+219),y(763),{it:1});
  TN.forEach((t,n)=>X.put(c+t,slot(1.75,m('#5c5e60',.5),s=>((s[c+t]??[50,50,100,50,50,0][n])-50)*2.7,-4,{ink:HOLE}),x(a+55*n),y(796),{zoom:3,turn:1}));
  [['to',0,827],['RTS',0,845],['from',55,827],['RTS',55,845],['Duck',110,827],['Low',165,827],['Med',220,827],['Hi',275,827]].forEach(([t,d,b])=>tx(t,2.2,x(a+d-2),y(b),{it:1}))});
 X.ink(TEAL);tx('CH 1 – Out',2.2,x(384),y(661),{it:1,align:'left'});tx('CH 2 – In',2.2,x(384),y(683),{it:1,align:'left'});tx('SSA324 System Interface',2.7,x(1543),y(848),{it:1});
 X.ink('#26282a');tx('RTS SYSTEMS',2.9,x(1322),y(848),{w:900});tx('Dyn Mic',2.3,x(1374),y(776),{it:1});tx('Headset',2.3,x(1374),y(799),{it:1});tx('Volume',2.3,x(1533),y(800),{it:1});
 bar(x(419.5),y(796),2.1,8.9,'#22261f','#59e02a');
 {const g=new T.Group,D=[];put(g,rg(12.1,8.7,1.6,BLK),0,0,0);put(g,rg(11.4,9,.5,m('#232427')),0,0,1.6);put(g,cy(8.7,.05,HOLE),0,0,-4);for(let i=0;i<=32;i++){const a=2.45+i/32*4.525;D.push([Math.cos(a)*7.4,Math.sin(a)*7.4])}put(g,X.holed(D,[],4.2,m('#17181a',.55),.2),0,0,-4);for(const d of [150,95,40,205,265,325]){const a=d*Math.PI/180;put(g,rg(1.05,.7,.1,m('#303236')),Math.cos(a)*4.4,Math.sin(a)*4.4,.45);put(g,cy(.7,.06,HOLE),Math.cos(a)*4.4,Math.sin(a)*4.4,.46)}X.phil(g,12.7,10.4,0,3.1,m('#1c1d1f',.4));X.phil(g,-12.7,-10.1,0,3.1,m('#1c1d1f',.4));X.put('hset',g,x(1282),y(689),{zoom:4.5})}
 {const g=new T.Group,u=new T.Group,KB=m('#53627c',.55);put(g,rg(6.1,5.6,.15,m('#7f7e7a')),0,0,.01);put(u,cy(5,8,KB,{seg:48,top:4.8}),0,0,-1);put(u,cy(4.8,.6,KB,{seg:48,top:4.3}),0,0,7);put(u,cy(.7,.08,m('#8795ab')),0,3.2,7.6);g.add(u);const s=st=>{u.rotation.z=-((st&&st.vol)??-60)*Math.PI/180};k.screens.push(s);s();X.put('vol',g,x(1471),y(753),{zoom:4,turn:1})}
 /* ---------- rear ---------- */
 const e=.1392,u=a=>(a-978)*e,v=a=>(752-a)*e;X.rear([],[[u(261),v(661),2.8],[u(271),v(775),2.2],[u(261),v(845),2.8],[u(1697),v(660),2.8],[u(1687),v(731),2.2],[u(1697),v(844),2.8]]);X.on(B);
 const sc=[-9.6,12.1,9.6,-12];xl('xb',u(445),v(741),sc);xl('xa',u(637),v(741),sc);
 {const g=new T.Group;put(g,rg(10.1,7.9,1.6,SIL),0,0,0);put(g,rg(9,7.9,3.6,SIL),0,0,1.6);put(g,cy(7.9,.4,BLK),0,0,0);for(const [a,b] of [[-1.2,3.2],[2.9,1.6],[1.6,-2.9],[-2.8,-1.4]])put(g,cy(1.05,4,SIL,{top:.8}),a,b,.4);X.put('j104',g,u(823),v(696),{zoom:4.5})}
 for(const [pid,a,key] of [['s102',788,'s102'],['s101',853,'s101']]){const g=new T.Group,c=rb(4.7,4.7,4,.3,m('#0d5670',.5),.2);put(g,bb(5.3,5.3,.05,HOLE),0,0,.02);put(g,c,0,0,0);const s=st=>c.position.z=(st&&st[key]?-2.6:0)*S;k.screens.push(s);X.put(pid,g,u(a),v(813),{zoom:3.4,press:1})}
 X.put('j103',X.dsub(25,0),u(1086),v(804),{zoom:6});
 {const g=new T.Group,GR=m('#1c5a34',.6),OR=m('#a8461c',.55);put(g,bb(41.2,10.2,4,GR),0,0,0);for(let i=0;i<8;i++){const a=(i-3.5)*5.08;put(g,bb(4.4,2.6,5,OR),a,3.6,0);put(g,cy(1.35,.06,HOLE),a,-.2,4.02);put(g,bb(.8,4.4,.06,OR),a+2.3,-.3,4)}put(g,bb(41.2,.4,.08,m('#123c23')),0,-2.6,4);X.put('tb1',g,u(1450),v(790),{zoom:5})}
 {const g=new T.Group;put(g,rg(8.5,6.2,3,BLK),0,0,0);put(g,cy(6.1,3.2,m('#6d7072',.5)),0,0,0);const l=bb(8,1.1,.06,m('#2f3133'));l.rotation.z=.55;put(g,l,0,0,3.2);X.put('f1',g,u(1529),v(683),{zoom:4.5})}
 X.ink('#26282a');const L=(t,h,a,b,o={})=>tx(t,h,u(a),v(b),{it:1,w:500,...o}),l={align:'left'};
 L('System B',2.2,448,620);L('System A',2.2,641,618);L('J102',2,516,650);L('J101',2,710,650);for(const a of [441,634]){L('2-Wire',2.1,a,842);L('In / Out',2.1,a,861)}
 L('J104',2,917,652);L('Power',2,928,681);L('Input',2,923,700);['1 - Earth','2 - AC','3 - AC','4 - NC'].forEach((t,i)=>L(t,2.1,971,652+i*20.5,l));L('S102',2,766,781);L('S101',2,877,781);
 for(const [a,t] of [[786,'Sys B'],[851,'Sys A']]){L(t,2.1,a,846);L('Unbal',2.1,a,867);X.path([[u(a)-3,v(877)],[u(a)+3,v(877)]],.25);L('BAL',2.1,a,890)}L('In = Bal',2.1,923,891);
 X.path([[u(1140),v(609)],[u(1447),v(609)],[u(1447),v(736)],[u(1140),v(736)],[u(1140),v(609)]],.25);L('TB 1 Connections',2.1,1293,624);L('System A',2,1227,642);L('System B',2,1375,642);
 ['1 - 4-Wire In Hi','2 - 4-Wire In Lo','3 - 4-Wire Out Hi','4 - 4-Wire Out Lo'].forEach((t,i)=>L(t,1.9,1155,664+i*18,l));['5 - 4-Wire In Hi','6 - 4-Wire In Lo','7 - 4-Wire Out Hi','8 - 4-Wire Out Lo'].forEach((t,i)=>L(t,1.9,1300,664+i*18,l));
 L('F1',2.1,1608,652);L('Fuse',2,1622,681);L('1A SB',2,1624,700);L('TB 1',2,1625,766);for(let i=0;i<8;i++)L(String(8-i),2,1318+i*37,844);L('J103',2,1120,862);L('I/O',2,1174,862);
 L('TELEX COMMUNICATIONS, INC., Made in the U.S.A.',2.1,340,890,l);L('TW Intercom System   Model SSA324 System Interface',2.1,1414,888);
}
X.done()}
