// AJA BRIDGE LIVE, LIVE 3G-8 and LIVE 12G-4, 3D models: the shared BRIDGE case with their own cards (manual p. 16 and 17).
// X and Y turn pixels of the enlarged photos on p. 17 into the measures of the shared case.
const BL_MODELS={live:{n:'BRIDGE LIVE',ch:4},g8:{n:'BRIDGE LIVE 3G-8',ch:8},g4:{n:'BRIDGE LIVE 12G-4',ch:4}};
const BL_BUILD=id=>k=>AJABridge(k,{
 name:{live:['BRIDGE','LIVE',1504,null,1759],g8:['BRIDGE','LIVE 3G-8',1413,null,1757],g4:['BRIDGE','LIVE 12G-4',1403,null,1768]}[id],
 light:'#5cc4f5',dim:'#123a55',
 rows:{live:[[402,1296],[386,1310],[379,1388],[196,1804],[179,1820]],g8:[[393,1357],[377,1373],[361,1388],[186,1796],[170,1814]],g4:[[394,1359],[378,1374],[362,1390],[188,1796],[172,1812]]}[id],
 cards:({dpCard,R,P,put,part,sq,sb,grid,bX,bY,din,plate,label,steel2,M,NI2,HOLE,T})=>{
  const old=id=='live',top=id=='g8'?577:id=='g4'?1017:122,dx=x=>old?141+(x-257)*.99:141+(x-265)*.985,dy=y=>540+(y-top)*(old?1.058:.984),X=x=>bX(dx(x)),Y=y=>bY(dy(y)),f=(a,b,c,d)=>[X(a),Y(d),X(c),Y(b)],y0=top-(old?122:137);
  const slot=(y,xs,L)=>{plate(old?905:930,y-(old?48:50),1735,y+(old?50:52),f);L(y,xs)},ru=(xs,y,n,dy,flip,turn)=>n.forEach((t,i)=>{const g=P.text(t,1.7,{color:'#15171a',w:600});g.rotation.z=turn?-Math.PI/2:flip?Math.PI:0;put(R,g,X(xs[i]+(turn?50:0)),Y(y)+dy,1.12)});
  // left slot: empty cover with holes, or the first card of the 3G-8
  put(R,P.rb(5.6,18.4,3,.4,M('#8f9294',.5),.2),bX(116),bY(562),.2);
  if(id=='g8'){plate(268,558,765,668,f);const xs=[389,462,533,606,678];xs.forEach((x,i)=>part(i<4?'c1':'r1',put(R,din(1),X(x),Y(635),1),{zoom:3}));ru(xs,590,['1','2','3','4','R'],0)}
  else{const a=old?134:1031,b=old?174:1079;plate(262,a-28,752,b+28,f);R.add(sq(Array.from({length:10},(_,i)=>[a,b].map(y=>f(old?266+i*47.4:274+i*47.6,y-19,old?302+i*47.4:310+i*47.6,y+19))).flat(),HOLE,1.15))}
  // right side: upper and lower slot
  const bnc=(y,xs)=>{xs.forEach((x,i)=>part(i?'sdi':'ref',put(R,P.bnc(12,'#40342a'),X(x),Y(y),1),{zoom:3}));ru(xs,y-46,['R','4','3','2','1'],0,0,1)};
  if(id=='g8')slot(605,[1066,1137,1208,1280,1352],(y,xs)=>{xs.forEach((x,i)=>part(i?'c2':'r2',put(R,din(1),X(x),Y(583),1),{zoom:3}));ru(xs,629,['R','4','3','2','1'],0,1);const g=P.dsub(9,18,12.1,1);g.rotation.z=Math.PI;part('rs422',put(R,g,X(1555),Y(601),1),{zoom:3.2});label('RS-422',X(1555),Y(653),{flip:1})});
  if(id=='g4')slot(1045,[1102,1224,1347,1470,1590],bnc);
  if(old)slot(290,[1058,1183,1310,1437,1562],bnc);
  const dyc=old?124:id=='g8'?733:1172,xs=old?[1055,1232,1407,1587]:[1069,1247,1424,1602];slot(dyc+(old?22:24),xs,()=>dpCard(X,Y,xs,dyc,part));
  // row of small vents above the slots
  R.add(sq(Array.from({length:10},(_,i)=>f((old?1190:1202)+i*49.3,(old?82:id=='g8'?533:973)-7,(old?1226:1238)+i*49.3,(old?82:id=='g8'?533:973)+7)),HOLE,.2));
  put(R,P.rb(98,4,.8,.3,M('#97999b',.45),.15),X(1320),Y(old?218:id=='g8'?680:1120),.2)}});
