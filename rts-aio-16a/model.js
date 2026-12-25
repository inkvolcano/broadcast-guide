/* RTS AIO-16A card with its three backcards, TBX-Tribus and DBX front plates, DBX backcard.
   AIO-16A: board from the photos on page 10 of its manual (0.507 mm per px, 145 mm high), front plate from the photo beside it (0.193 mm per px), MDR and SCSI backcards from page 14 (0.2835 mm per px), RJ-45 backcard from pages 37 and 39 (sockets 14 mm apart).
   TBX and DBX: front plates from the LED drawings in their manuals; both leave out sizes, so lights and buttons sit where the same light board has them on the TBX-2. DBX backcard from page 37 of its manual. */
function AIOModel(k,id){
const TB=id=='d'||id=='e',RJ=id=='c',A=ACard(k,{dep:TB?200:470}),{T,S,P,F,B,m,bb,HOLE,holed,rr,circ,BLK,PCB,LEAD,tx}=A,{put,cy,rg,rb,NI,GOLD}=P,INK='#101113',RED=['#4a0b10','#ff2d2a'],GRN=['#174a2e','#36ff86'],WHITE=m('#8f908d',.6),MET=k.mat('#7d7f7f',{metalness:.35,roughness:.55}),GP=m('#7f8784',.6),STL=k.mat('#8a8784',{metalness:.6,roughness:.4});
/* ---------- front plate ---------- */
const X0=.6,X1=5.6,Y0=43.4;
{const g=new T.Group,H=[rr(3.1,Y0-43.7,10,93,1.6,5),circ(-2.3,67.5,2.7,26),circ(2.7,-56.5,2.7,26),circ(2.7,-67.5,2.7,26)];H.push(TB?rr(-2.3,57.9,4.4,8.4,1.4,4):circ(-3.1,57.9,3.4,28));put(g,holed(rr(0,0,22.8,TB?150:146,.4,2),H,2,WHITE,.2),0,0,-2);F.add(k.part('plate',g,{zoom:7,at:[-7*S,-52*S,0],n:[0,0,1]}))}
A.on(F);A.ink(INK);for(let i=0;i<24;i++)tx(String(23-i),2.5,-5,Y0-i*3.8,{w:500});tx('1',3,7.6,-57,{w:500});tx('2',3,7.6,-68,{w:500});tx('RESET',3,5.4,67.2,{w:500});
if(!TB){tx('FAULT',3,5.4,58,{w:500});tx('RTS',4.6,-.6,50.6,{w:900,it:1});tx('AIO-16A',3,-2.6,-62.4,{w:500})}
{const g=new T.Group;put(g,bb(9.8,92.8,.2,BLK),3.1,Y0-43.7,-3);put(g,A.leds(24,(i,q)=>[q?X1:X0,Y0-i*3.8],1.5,[RED,GRN],(s,i,q)=>s.led&&s.led[i]&(q?2:1)),0,0,-1.6);F.add(k.part('leds',g,{zoom:4.6,at:[3.1*S,0,0],n:[0,0,1]}))}
A.put('rst',A.push(2.3,1,'rst'),-2.3,67.5,{zoom:3,press:1});for(const [i,y] of [['b1',-56.5],['b2',-67.5]])A.put(i,A.push(2.3,1,i),2.7,y,{zoom:3,press:1});
if(TB){const g=new T.Group;put(g,bb(4.2,8.2,.2,BLK),0,0,-3);put(g,A.leds(2,i=>[0,1.9-i*3.8],1.5,[RED],(s,i)=>s.extra&&(i?s.extra.l2:s.extra.l1)),0,0,-1.6);A.put('init',g,-2.3,57.9,{zoom:3})}
else A.put('fault',A.lamp(3,'#5a0d12','#ff2d2a',s=>s.extra&&s.extra.fault),-3.1,57.9,{zoom:3});
if(id=='d'){A.done();return}
if(id=='e'){/* ---------- DBX backcard ---------- */
 const y=p=>(724-p)*.2207,g=new T.Group;put(g,holed(rr(0,0,20,166,.4,2),[circ(0,y(369),1.9,24),circ(0,y(1079),1.9,24),...[473,557,849,933].map(p=>circ(0,y(p),5.2,30))],1.6,MET,.2),0,0,-1.6);B.add(k.part('bplate',g,{zoom:7,at:[0,y(640)*S,0],n:[0,0,1]}));
 A.on(B);A.ink(INK);[['J1 TX-A',422],['J2 RX-A',592],['J3 TX-B',798],['J4 RX-B',968]].forEach(([t,p])=>tx(t,2.6,0,y(p),{w:500}));['ADAM','DUAL BUS','EXPANDER'].forEach((t,i)=>tx(t,2.4,0,y(668+i*16),{w:500}));
 [['txa',473],['rxa',557],['txb',849],['rxb',933]].forEach(([i,p])=>A.put(i,A.bnc(),0,y(p),{zoom:3.4}));A.done();return}
{const g=new T.Group,L=m('#8a897f',.65),R=m('#6f6c68',.55);put(g,A.lever(22,1,L,R),0,2.2,0);put(g,A.lever(22,-1,L,R),0,-2.2,0);F.add(k.part('grip',g,{zoom:8,at:[0,-79*S,12*S],n:[.3,.2,1]}))}
/* ---------- board; at() takes pixels of the enlarged photo ---------- */
const G=A.side(-9,-2.5),q=.507,at=(X,Y)=>[(X/2.303+.4-84)*q,(194.5-Y/2.303)*q],mm=(X,Y)=>at(X,Y);
{const g=new T.Group,p=[[195,781],[1857,781],[1862,518],[1473,518],[1478,127],[195,114]].map(([x,y])=>mm(x,y));put(g,k.ext(P.shape(p),1.6*S,PCB,.01),0,0,-1.6);
 const L=[['F',938,243,1062,370],['Q',590,165,642,222],['Q',1323,157,1389,226],['Q',1323,334,1389,403],['V',928,152,970,224],['V',1013,152,1051,224],['Q',1272,245,1322,315],['V',1352,248,1393,312],['S',1199,175,1241,207],['S',1195,218,1243,249],['S',1196,264,1237,293],['S',1185,314,1209,343],['S',1218,314,1242,343],['P',230,120,272,240],['P',406,303,467,343],['P',539,303,601,343],['P',475,203,511,232],['V',476,156,506,190],['V',390,186,421,219],['S',397,247,418,277],['V',750,332,804,376],['Q',861,275,894,306],['J',757,262,838,308],['L',1384,695,1464,738],['V',316,312,352,362],['Q',363,324,388,355],['V',666,303,697,342],['V',852,162,876,186],['V',855,206,875,234],['X',1122,176,1154,200],['V',1437,421,1461,446],['V',1321,430,1351,450],['S',318,178,338,193],['M',199,160,212,184],['M',199,192,224,225],
  ...[[550,188],[443,262],[497,323],[626,307],[680,262],[835,336],[1336,516],[393,657],[515,657],[640,657],[762,657],[886,657],[1010,657]].map(([x,y])=>['E',x-20,y-20,x+20,y+20]),
  ...[[274,295],[274,378],[274,414],[274,452],[274,489],[274,535],[370,387],[400,398],[373,435],[400,435],[400,472],[400,508],[373,537],[400,554],[1272,506]].map(([x,y])=>['E',x-11,y-11,x+11,y+11]),
  ...[[1258,423,1293,452],[1258,457,1293,487],...[433,468,504,538,573].map(y=>[1372,y,1406,y+31]),[1321,573,1354,605]].map(e=>['I',...e]),['Y',894,160,914,197],['Y',1086,163,1109,198],['Y',1080,203,1114,224],['Y',1126,143,1160,165],['Y',563,232,584,270]];
 for(let i=0;i<7;i++){const x=122.5*i,l=i==6;L.push(['S',444+x,387,477+x,433],['V',490+x,393,513+x,419],['V',453+x,436,470+x,456],['S',453+x,470,471+x,487],...[492,518,544].map(y=>['V',448+x,y,472+x,y+25]),['V',449+x,592,471+x,618],['V',448+x,644,473+x,669],['V',425+x,701,451+x,728]);for(const [a,b] of l?[[506,444],[506,479],[506,555]]:[[528,400],[499,440],[528,436],[499,479],[528,475],[528,510],[499,555],[528,553]])L.push(['E',a+x-11,b-11,a+x+11,b+11])}
 L.push(['V',324,384,342,399],['V',322,456,346,481],['V',323,492,345,517],['V',323,519,345,545],['V',324,573,345,599],['V',324,623,349,649],['V',335,691,361,718]);
 for(let i=0;i<8;i++)for(const y of [541,585])L.push(['V',1431+i*46,y-14,1457+i*46,y+14]);
 const r=[];for(let i=-1;i<7;i++){const x=460+122.5*i;for(const [a,b] of [[-28,578],[-22,578],[-28,588],[-28,598],[-20,600],[-14,578],[-6,578],[2,578],[10,578],[18,578],[26,578],[34,578],[34,588],[34,598],[-24,460],[-24,470],[18,470],[-14,366],[2,366],[43,376],[50,376]])r.push(['R',x+a-2.6,b-3.4,x+a+2.6,b+3.4])}
 for(const [x,y] of [[286,168],[300,170],[288,205],[288,216],[290,236],[300,226],[616,235],[616,247],[646,235],[600,262],[660,228],[846,144],[862,142],[880,150],[886,190],[892,238],[904,250],[876,324],[886,324],[896,324],[993,226],[1072,170],[1076,160],[1132,208],[1144,208],[1330,424],[1350,424],[1366,420],[1390,424],[995,382],[1108,381],[1226,373],[502,378],[555,381],[680,378],[735,378],[874,373],[370,308],[384,308],[324,302],[338,302],[545,238],[545,268]])r.push(['R',x-4,y-3,x+4,y+3]);
 A.parts(g,at,L.concat(r));
 for(const y of [140,757])put(g,rg(3.6,1.6,5,m('#8a6a1c',.5)),...mm(215,y),0);
 {const a=mm(1424,268);A.hm(g,a[0],a[1],240/2.303*q,0,'',{w:23})}{const a=mm(1810,643);A.hm(g,a[0],a[1],227/2.303*q,null,'',{w:23})}
 put(G,k.part('board',g,{zoom:10,at:[180*S,20*S,1*S],n:[-.12,.12,1]}),0,0,0)}
/* jumpers */
{const g=new T.Group,J={J34:[677,172],J31:[710,172],J32:[742,172],J37:[776,172],J33:[677,212],J35:[710,212],J29:[742,212],J36:[776,212],J30:[722,251]},w=[],au=[],le=[],O=mm(726,206);const c=p=>{const a=mm(...p);return[a[0]-O[0],a[1]-O[1]]};
 for(const n in J){const [x,y]=c(J[n]);w.push([x,y+1.5,6,.18],[x,y-1.5,6,.18],[x-3,y,.18,3],[x+3,y,.18,3]);put(g,rb(2,2.6,1.6,.15,BLK,.08),x,y,0);au.push([x,y+.64,.4,.4],[x,y-.64,.4,.4]);le.push([x+1.7,y+.64,1.4,.5],[x-1.7,y-.64,1.4,.5])}
 g.add(A.many(w,.05,m('#a9b0ab',.8),.01));g.add(A.many(au,3.4,GOLD,1.4));g.add(A.many(le,.4,LEAD,.05));const cap=rb(1.9,2.7,3.6,.15,BLK,.1);put(g,cap,0,0,1.8);const set=s=>{const a=c(J[['J32','J30','J36','J37'][(s||{}).jsel||0]]);cap.position.x=a[0]*S;cap.position.y=a[1]*S};k.screens.push(set);set();
 put(G,k.part('jump',g,{zoom:3}),...O,0)}
{const g=new T.Group;A.ledcard(g,17,{l0:Y0});for(const [a,b] of [[7,-66],[30,-66],[30,66],[7,66]])put(g,cy(2,17,LEAD,{seg:18}),a,b,0);for(const [x,y,w,h] of [[25,20,6,20],[25,-14,11,30]])put(g,bb(w,h,.1,m('#8f918f',.8)),x,y,18.6);put(G,k.part('ledc',g,{zoom:6,at:[22*S,20*S,19*S],n:[-.1,.1,1]}),0,0,0)}
/* ---------- MDR and SCSI backcards, seen lying in the photo with J1 at the left ---------- */
A.on(B);A.ink(INK);
if(!RJ){const v=.2835,M=id=='a',D=M?{h:[[27,59],[598,73]],s:[[72,69],[558,68]],c:[207,421],j:[313,526],m:65}:{h:[[27,303],[598,314]],s:[[73,313],[555,310]],c:[212,425],j:[316,527],m:309},p=(X,Y)=>[(Y-D.m)*v,(X-307.5)*v];
 const g=new T.Group;put(g,holed(rr(0,0,19.3,167,.3,2),[...D.h.map(h=>{const a=p(...h);return circ(a[0],a[1],1.8,24)}),...D.c.map(x=>rr(...p(x,D.m+4),11,51.6,.8,3))],1.6,GP,.2),0,0,-1.6);for(const s of D.s){const a=p(...s);A.phil(g,a[0],a[1],0,2.6)}B.add(k.part('bplate',g,{zoom:7,at:[0,0,0],n:[0,0,1]}));
 D.j.forEach((x,i)=>{const a=p(x,D.m+4);tx('J'+(i+1),3,a[0],a[1]+.4,{w:500})});
 D.c.forEach((x,i)=>{const h=new T.Group,o=P.shape([[-17.6,3.6],[17.6,3.6],[17.6,-1],[15.4,-3.6],[-15.4,-3.6],[-17.6,-1]]),n=P.shape([[-16.8,2.9],[16.8,2.9],[16.8,-.8],[15,-2.9],[-15,-2.9],[-16.8,-.8]]);put(h,bb(53,12,.3,BLK),0,0,-2);put(h,rb(51,10.4,1.2,.5,STL,.2),0,0,-.6);o.holes.push(n);put(h,k.ext(o,5*S,STL,.004),0,0,.6);const f=k.ext(n,(M?3.4:4)*S,M?m('#8a7f66',.6):BLK,.002);put(h,f,0,0,.6);
  if(M){put(h,bb(29.5,2.5,.2,HOLE),0,0,4.1);const L=[];for(let j=0;j<25;j++)for(const s of [-1,1])L.push([(j-12)*1.15,s*1,.55,.7]);h.add(A.many(L,.2,GOLD,4.3))}else{const L=[];for(let j=0;j<25;j++)for(const s of [-1,1])L.push([(j-12)*1.27,s*.9,.4,.4]);h.add(A.many(L,.08,HOLE,4.7))}
  for(const s of [-1,1]){put(h,bb(1.4,8.2,4.4,STL),s*19.4,0,.6);A.phil(h,s*23,0,.6,1.5)}h.rotation.z=Math.PI/2;const a=p(x,D.m+4);A.put(i?'j2':'j1',h,a[0],a[1],{zoom:4.4})});A.done();return}
/* ---------- RJ-45 backcard; the whole set lies flat, as in an ADAM-M ---------- */
{const v=.1667,xs=[155,240,322,404,486,571,658,742,857,941,1023,1106,1189,1271,1355,1438].map(x=>(x-801)*v),g=new T.Group;
 put(g,holed(rr(0,0,20,253,.4,2),[rr(-1,(454-801)*v,14,117,.3,2),rr(-1,(1152-801)*v,14,116,.3,2)],1.6,MET,.2),0,0,-1.6);
 const d=62,co=P.shape([[-126*S,-1.8*S],[126*S,-1.8*S],[126*S,-14*S],[96*S,-d*S],[-104*S,-d*S],[-126*S,-22*S]].map(([a,b])=>[a/S,b/S])),e=k.ext(co,1.4*S,m('#8b8c89',.6),.003),w=new T.Group;w.add(e);w.matrixAutoUpdate=false;w.matrix.set(0,0,1,-9.6*S,1,0,0,0,0,1,0,0,0,0,0,1);g.add(w);const wh=m('#7d7a70',.65);put(g,rb(15,50,20,.4,wh,.25),0,-65,-d-18);
 B.add(k.part('bplate',g,{zoom:9,at:[7.5*S,0,0],n:[0,0,1]}));
 const h=new T.Group,py=xs.map((y,i)=>[y,'J'+(i+1)]);for(const [y,L] of [[(454-801)*v,117],[(1152-801)*v,116]]){put(h,bb(13.8,L,.4,STL),-1,y,-.9)}
 for(const [y] of py){const j=A.jack(12.6,13.4);j.rotation.z=-Math.PI/2;put(h,j,-1,y,-.4)}B.add(k.part('rj',h,{zoom:8,at:[-1*S,xs[7]*S,0],n:[0,0,1]}));
 for(const [y,t] of py)tx(t,2.4,8,y,{w:600}).rotation.z=Math.PI/2;
 const s=new T.Group;for(const [x,y] of [[1,-127],[4,127.5]]){put(s,cy(4.4,6,STL,{seg:40}),x,y,4);put(s,cy(2,4,STL,{seg:20}),x,y,0);put(s,bb(8,.9,.06,HOLE),x,y,10)}B.add(k.part('thumb',s,{zoom:5,at:[4*S,127.5*S,10*S],n:[0,0,1]}))}
A.root.rotation.z=Math.PI/2;A.done()}
