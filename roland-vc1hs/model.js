/* Roland VC-1-SH and VC-1-HS in 3D: what is on these models, on the shared case of case.js. The two folders hold the same file. */
function buildVC1SHHS(k){
 const SH=VC1.id=='SH',C=VC1Case(k,{shell:'#6d6860'}),{T,P,u,put,rb,cy,F,B,R,TP,BT,cross,sheet,tx,box,path,arrow,led,HOLE,NI,SCR,INK}=C,part=(f,id,g,x,y,at)=>{put(f,g,x,y,0);k.part(id,g,at?{at:[0,0,u(at)]}:{})};
 /* front, from the drawing on page 26: 4.333 px = 1 mm */
 for(const [id,x] of [[SH?'sdiin':'sdiout',-45.5],['sdiout',-26]]){part(F,id,C.bnc(),x,-1.7,12);put(F,cross(1.85,NI,.7),x+7,2.3,0)}for(const x of [11.4,28.4])part(F,SH?'audin':'audout',C.jack(),x,0,8);part(F,'usb',C.usbb(),45.9,-.7);put(F,cross(3),45.9,7.3,0);
 for(const [x,q,id] of [[-53.7,SH?'si':'s1','lsdi'],[-34,SH?'so':'s2','lsdi'],[20,SH?'ai':'ao','laud']])led(F,x,-4.4,q,id);
 /* rear, seen from behind */
 part(B,'gnd',C.ground(),-48.9,-2);part(B,'dc',C.dcin(),-36,-.9);for(const x of [-21,-3.9])part(B,SH?'audout':'audin',C.jack(),x,0,8);for(const [id,x] of SH?[['hdmiout',18]]:[['hdmiout',18],['hdmiin',42]]){const g=new T.Group;put(g,P.hdmi(),0,0,.02);part(B,id,g,x,-3.2);put(B,cross(3),x,6,0)}
 for(const [x,q,id] of [[-42.1,'dc','ldc'],[-12.5,SH?'ao':'ai','laud'],[5.9,'ho','lhdmi'],...SH?[]:[[30,'hi','lhdmi']]])led(B,x,-4.4,q,id);
 /* side: the switches. Pixels of the photo: 11.8 px = 1 mm */
 sheet(R,120,25,11.8,11.8,840,178.5,g=>{const t=(a,x,y,h,w,o)=>tx(g,a,x,y,h,w,o);path(g,[[738,118],[600,118],[578,118,578,140,20],[578,269],[578,291,600,291,20],[1068,291],[1090,291,1090,269,20],[1090,140],[1090,118,1068,118,20],[934,118]],3);
  t('MODE SW',836,119,24,184);t('1',751,267,20,0);t('10',1036,267,20,31);t('OFF',623,168,19,60);t('ON',696,168,19,45);
  g.fillRect(594,190,21,20);box(g,597,218,614,236,1,0,3.4);box(g,670,194,688,210,1,0,3.4);g.fillRect(668,217,22,20);path(g,[[636,238],[636,206]],7);arrow(g,636,190,0,-1,19,15);path(g,[[710,190],[710,222]],7);arrow(g,710,238,0,1,19,15)});
 const mm=(x,y)=>[(x-840)/11.8,(178.5-y)/11.8,0];
 put(R,rb(26.5,7.1,.06,.5,HOLE),...mm(891,198.5));for(const x of [508,1071])put(R,cy(.65,.05,HOLE),...mm(x,199));for(const x of [173,1508])put(R,cross(3.1,SCR,1),...mm(x,178));
 {const g=C.dip2();put(R,g,...mm(893,198.5));k.part('dip',g,{press:1})}part(R,'hook',C.hook(),46.7,0);
 /* top */
 sheet(TP,142,129,8.2,8.13,610,525,g=>{const t=(a,x,y,h,w,o)=>tx(g,a,x,y,h,w,o),Q=Math.PI/2,D={r:Q},U={r:-Q},bx1=(x0,y0,x1,y1,l,w)=>{box(g,x0,y0,x1,y1,3,0,3);l.forEach((q,i)=>t(q,(x0+x1)/2,(y0+y1)/2+(i-(l.length-1)/2)*24.5,18,w[i]))},ar=(p,dx,dy)=>{path(g,p,2.6);const e=p.at(-1);arrow(g,e[0]+dx*3,e[1]+dy*3,dx,dy,15,7)},dot=(x,y)=>{g.beginPath();g.arc(x,y,6,0,7);g.fill()};
  const au=(l)=>t(l,63,684,18,l.includes('OUT')?230:222,D);
  if(SH){box(g,48,115,111,211,3,0,3);t('SDI',94,163,18,42,D);t('IN',63,163,18,24,D);box(g,48,226,111,387,3,0,3);t('SDI',94,307,18,42,D);t('THRU/OUT',63,307,18,142,D);box(g,1103,308,1166,469,3,0,3);t('HDMI',1121,389,18,68,U);t('OUT',1150,389,18,52,U)}
  else{box(g,48,114,111,358,3,0,3);t('SDI',95,236,18,42,D);t('OUT 1',64,165,18,75,D);t('OUT 2',64,305,18,77,D);for(const [a,b,l,w] of [[115,268,'IN',24],[295,449,'THRU/OUT',142]]){box(g,1105,a,1168,b,3,0,3);t('HDMI',1122,(a+b)/2,18,68,U);t(l,1152,(a+b)/2,18,w,U)}}
  box(g,48,554,111,815,3,0,3);t('Analog/AES3',94,684,18,160,D);au(SH?'L — AUDIO IN — R':'L — AUDIO OUT — R');box(g,48,855,111,935,3,0,3);t('USB',63,895,18,52,D);
  box(g,1103,492,1166,752,3,0,3);t('Analog/AES3',1121,622,18,160,U);t(SH?'L – AUDIO OUT – R':'L — AUDIO IN — R',1150,621,18,215,U);t('DC IN',1151,815,18,70,U);
  if(SH){bx1(258,119,444,194,['Audio','Embed'],[70,86]);bx1(819,119,1004,194,['Audio','De-Embed'],[70,130]);ar([[111,156],[255,156]],1,0);dot(179,156);ar([[179,156],[179,294],[118,294]],-1,0);ar([[444,156],[815,156]],1,0);ar([[111,734],[305,734],[305,198]],0,-1);ar([[959,194],[959,389],[1099,389]],1,0);dot(959,327);ar([[959,327],[118,327]],-1,0);ar([[910,194],[910,673],[1099,673]],1,0)}
  else{bx1(231,156,418,231,['Audio','De-Embed'],[70,130]);bx1(800,156,987,231,['Audio','Embed'],[70,86]);ar([[1105,194],[991,194]],-1,0);dot(1037,194);ar([[1037,194],[1037,336],[1100,336]],1,0);ar([[800,194],[422,194]],-1,0);ar([[231,194],[117,194]],-1,0);dot(184,194);ar([[184,194],[184,310],[983,310],[983,402],[1100,402]],1,0);ar([[323,231],[323,734],[117,734]],-1,0);ar([[1103,672],[893,672],[893,235]],0,-1)}
  C.plug(g,174,560,Q);C.plug(g,1041,661,-Q);
  for(const [x0,x1,l] of [[426,484,'3G'],[493,551,'HD'],[559,616,'SD']]){box(g,x0,388,x1,425,4,1);t(l,(x0+x1)/2,407,22,l=='3G'?44:45,{c:'#77736b',b:700})}
  g.save();g.fillStyle='#15161d';box(g,363,434,856,565,65,1);g.restore();t(SH?'SDI to HDMI':'HDMI to SDI',608,499,46,401,{b:700});t('VIDEO CONVERTER',518,730,20,274);t(VC1.name,765,729,22,140,{b:700});path(g,[[381,750],[835,750]],3);
  bx1(234,855,380,897,['MEMORY'],[128]);bx1(485,855,730,897,['CONTROL'],[140]);bx1(424,941,792,983,['MODE SW'],[140]);ar([[380,876],[478,876]],1,0);ar([[608,941],[608,904]],0,-1);ar([[160,876],[120,876]],-1,0);ar([[160,876],[226,876]],1,0)});
 /* bottom */
 sheet(BT,129,142,7.12,7.21,SH?458:462,514,g=>{const o=SH?-4:0,c=(a,x,y,h,w,q={})=>tx(g,a,x+o,y,h,w,q),U={r:Math.PI},ln=(a,b,y)=>path(g,[[a+o,y],[b+o,y]],2);
  c('DC IN',206,35,15,62,U);c('L',316,35,15,9,U);c('R',437,35,15,13,U);c(SH?'AUDIO OUT':'AUDIO IN',376,61,15,SH?126:102,U);ln(297,312,55);ln(445,462,55);c('HDMI',598,61,15,60,U);c(SH?'OUT':'THRU/OUT',598,35,15,SH?46:124,U);if(!SH){c('HDMI',770,60,15,60,U);c('IN',770,33,15,21,U)}
  c(SH?'SDI to HDMI':'HDMI to SDI',467,229,39,353,{b:700});g.save();g.translate(SH?0:3,0);
  C.table(g,275,[[10,'CONTROL','MODE SW','MEMORY'],SH?[9,'HDCP Encrypt','OFF','ON']:[9,'3G-SDI Type','Level A','Level B'],[8,SH?'SDI THRU/OUT':'HDMI THRU/OUT','THRU','OUT'],[7,6,['AUDIO OUT','De-Embedded Ch Sel'],['1 + 2','3 + 4','5 + 6','7 + 8']],[5,'SDI Audio Group','G1/G2','G3/G4'],[4,3,['AUDIO IN','Embedded Ch Sel'],['1 + 2','3 + 4','5 + 6','7 + 8']],[2,'AUDIO IN Embedding','OFF','ON',202],[1,'AUDIO IN/OUT Type','Analog','AES3',192]]);g.restore();
  c('VIDEO CONVERTER',395,848,16,216);c(VC1.name,591,846,18,113,{b:700});ln(287,647,865);
  c('USB',135,990,15,45);c('R',261,990,15,13);c('L',384,990,15,9);c(SH?'AUDIO IN':'AUDIO OUT',322,965,15,SH?102:126);ln(SH?254:240,SH?267:252,972);ln(SH?379:391,SH?392:403,972);c('SDI',654,965,15,36);c(SH?'THRU/OUT':'OUT 2',654,990,15,SH?124:64);c('SDI',793,965,15,36);c(SH?'IN':'OUT 1',SH?794:788,990,15,SH?21:62)});
 C.screws([[148,251],[1071,251],[148,786],[1071,786],[282,955],[938,955]].map(([x,y])=>[x-25,y]),[[232,106],[703,106],[84,224],[84,803],[233,919],[703,919]].map(([x,y])=>[x-1,y+22]));
 C.finish();
}
