// AJA BRIDGE LIVE IP, 3D model: the shared BRIDGE case with its own cards. Measured in the photo of the back in the manual (p. 12, Fig. 2).
// X and Y turn pixels of the right half of that photo, enlarged to 1900 pixels, into the measures of the shared case.
const IP_BUILD=k=>AJABridge(k,{
 name:['BRIDGE','LIVE IP',1462,null,1759],light:'#5cc4f5',dim:'#123a55',
 rows:[[402,1303],[386,1319],[369,1387],[195,1802],[178,1819]],
 cards:({dp,R,P,put,part,sq,bX,bY,plate,label,steel2,M,NI2,HOLE,rb,bx,cy,rg})=>{
  const X=x=>bX(x*.9618+42),Y=y=>bY(548+(y-826)*1.055),f=(a,b,c,d)=>[X(a),Y(d),X(c),Y(b)];
  // network card with two SFP28 cages
  plate(104,772,684,792,f);plate(104,794,612,902,f);put(R,rb(5.4,16.5,2.4,.4,M('#a4a7a9',.45),.2),X(68),Y(842),.2);put(R,rb(9,3,1.6,.4,M('#a4a7a9',.45),.2),X(80),Y(905),.2);
  R.add(sq(Array.from({length:9},(_,i)=>f(162+i*48,775,198+i*48,788)),HOLE,1.12));
  const hex=[];for(const [a,b] of [[156,196],[344,392],[544,600]])for(let r=0;r<7;r++)for(let c=0;c<4;c++){const x=a+c*13.4+(r%2)*6.7,y=804+r*13.2;if(x<=b&&!(r>4&&(a==156&&x<174||a==544&&x>566)))hex.push([X(x),Y(y)])}
  put(R,P.holes(hex,.62),0,0,1.06);
  [['sfp1',269],['sfp2',467]].forEach(([i,x])=>{const g=P.sfp(14.2,9.6);part(i,put(R,g,X(x),Y(851),1),{zoom:3.2})});
  label('1',X(162),Y(872));label('2',X(572),Y(872));for(const x of [162,572])R.add(sq([f(x-8,884,x+8,890)],HOLE,1.12));
  // upper right slot: cover with two rows of holes
  plate(786,792,1590,896,f);R.add(sq(Array.from({length:17},(_,i)=>[803,850].map(y=>f(790+i*48,y,825+i*48,y+35))).flat(),HOLE,1.12));
  R.add(sq(Array.from({length:10},(_,i)=>f(1055+i*49.5,771,1093+i*49.5,785)),HOLE,.2));
  put(R,rb(98,3.6,1.6,.3,M('#c2c5c7',.4),.15),X(1190),Y(920),.1);
  // graphics card with four DisplayPorts
  plate(780,936,1594,1046,f);[925,1110,1290,1462].forEach(x=>part('dp',put(R,dp(),X(x),Y(968),1),{zoom:3}));
  R.add(sq(Array.from({length:16},(_,i)=>f(880+i*41.3,1008,912+i*41.3,1037)),HOLE,1.12));for(const x of [848,1554])put(R,P.screw(2.1,.7,'#d6dadd'),X(x),Y(1022),1)}});
