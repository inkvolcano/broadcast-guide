// AJA BRIDGE NDI 3G, 3D model: the shared BRIDGE case with two video cards of nine small jacks each (manual p. 9 and 10).
const BNDI_BUILD=k=>AJABridge(k,{name:['BRIDGE','NDI  3G',1461,1696],cards:({R,P,put,part,sq,sb,grid,bX,bY,din,plate,label,steel2,M,NI2,HOLE,T})=>{
 const j=(id,x,y)=>part(id,put(R,din(),bX(x),bY(y),1),{zoom:3}),scr=(x,y)=>put(R,P.screw(1.5,.8,'#d6dadd'),bX(x),bY(y),1);
 // left card: 1 to 8 and R
 plate(137,508,632,634,sb);put(R,P.rb(5.6,18.4,3,.4,M('#8f9294',.5),.2),bX(116),bY(562),.2);
 [[272,547],[365,547],[453,547],[545,547]].forEach((p,i)=>j('b2',...p));[[225,594],[318,594],[407,594],[497,594]].forEach(p=>j('b1',...p));j('r1',588,594);
 [['5',242,532],['6',332,532],['7',422,532],['8',512,532],['1',200,611],['2',288,611],['3',378,611],['4',467,611],['R',558,611]].forEach(([t,x,y])=>label(t,bX(x),bY(y)));[[316,548],[498,548],[272,594],[541,594]].forEach(p=>scr(...p));
 // right card: the same card, upside down
 plate(832,514,1594,622,sb);j('r2',858,544);[948,1038,1130,1218].forEach(x=>j('b3',x,544));[911,1000,1092,1182].forEach(x=>j('b4',x,593));
 [['R',883,525],['4',973,525],['3',1063,525],['2',1153,525],['1',1242,525],['8',935,608],['7',1025,608],['6',1115,608],['5',1207,608],['RS-422',1403,612]].forEach(([t,x,y])=>label(t,bX(x),bY(y),{flip:1}));[[904,544],[1174,544],[953,593],[1133,593]].forEach(p=>scr(...p));
 {const g=P.dsub(9,18,12.1,1);g.rotation.z=Math.PI;part('rs422',put(R,g,bX(1402),bY(567),1),{zoom:3.2})}
 // empty lower slot
 R.add(sq([...grid(sb,Array.from({length:17},(_,i)=>797+i*45.7),[675,725],36,38),...grid(sb,Array.from({length:10},(_,i)=>1060+i*48.4),[490],38,14)],HOLE,.2));put(R,P.rb(100,4.6,.8,.3,M('#97999b',.45),.15),bX(1194),bY(642),.2)}});
