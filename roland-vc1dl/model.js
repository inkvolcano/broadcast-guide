/* Roland VC-1-DL in 3D: what is on this model, on the shared case of case.js. */
function buildVC1DL(k){
 const C=VC1Case(k,{shell:'#6d6860'}),{T,P,u,put,rb,cy,F,B,R,TP,BT,cross,sheet,tx,box,path,arrow,led,HOLE,NI,SCR,INK}=C,part=(f,id,g,x,y,at)=>{put(f,g,x,y,0);k.part(id,g,at?{at:[0,0,u(at)]}:{})};
 /* front, from the drawing on page 27: 4.333 px = 1 mm */
 for(const [id,x] of [['sdiin',-45.5],['sdiout',-26],['refin',-6.5]]){part(F,id,C.bnc(),x,-1.7,12);put(F,cross(1.85,NI,.7),x+7,2.3,0)}for(const x of [11.4,28.4])part(F,'audin',C.jack(),x,0,8);part(F,'usb',C.usbb(),45.9,-.7);put(F,cross(3),45.9,7.3,0);
 for(const [x,q,id] of [[-53.7,'si','lsdi'],[-34,'so','lsdi'],[-14.2,'ref','lref'],[20,'ai','laud']])led(F,x,-4.4,q,id);
 /* rear, seen from behind */
 part(B,'gnd',C.ground(),-48.9,-2);part(B,'dc',C.dcin(),-36,-.9);for(const x of [-21,-3.9])part(B,'audout',C.jack(),x,0,8);for(const [id,x] of [['hdmiout',18],['hdmiin',42]]){const g=new T.Group;put(g,P.hdmi(),0,0,.02);part(B,id,g,x,-3.2);put(B,cross(3),x,6,0)}
 for(const [x,q,id] of [[-42.1,'dc','ldc'],[-12.5,'ao','laud'],[5.9,'ho','lhdmi'],[30,'hi','lhdmi']])led(B,x,-4.4,q,id);
 /* side: dials and switches. Pixels of the photo: 11.8 px = 1 mm */
 sheet(R,120,25,11.8,11.8,840,178.5,g=>{const t=(a,x,y,h,w,o)=>tx(g,a,x,y,h,w,o);
  path(g,[[566,118],[520,118],[498,118,498,140,20],[498,270],[498,291,518,291,20],[713,291],[733,291,733,271,18],[733,241]],3);path(g,[[666,118],[713,118],[733,118,733,138,18],[733,156]],3);
  path(g,[[886,118],[753,118],[733,118,733,138,18],[733,156]],3);path(g,[[733,241],[733,271],[733,290,753,290,18],[1211,290],[1233,290,1233,268,20],[1233,140],[1233,118,1211,118,20],[1078,118]],3);
  t('Delay',616,120,24,88);t('MODE SW',984,119,24,183);t('Video',581,267,20,79);t('Audio',679,267,20,81);t('1',751,267,20,0);t('10',1036,267,20,31);t('OFF',1117,168,19,60);t('ON',1190,168,19,45);
  g.fillRect(1088,190,21,20);box(g,1091,218,1108,236,1,0,3.4);box(g,1163,194,1181,210,1,0,3.4);g.fillRect(1162,217,22,20);path(g,[[1129,238],[1129,206]],7);arrow(g,1129,190,0,-1,19,15);path(g,[[1207,190],[1207,222]],7);arrow(g,1207,238,0,1,19,15)});
 const mm=(x,y)=>[(x-840)/11.8,(178.5-y)/11.8,0];
 put(R,rb(43.5,7.1,.06,.5,HOLE),...mm(790,198.5));for(const x of [511,1071])put(R,cy(.65,.05,HOLE),...mm(x,199));for(const x of [173,1510])put(R,cross(3.1,SCR,1),...mm(x,179));
 for(const [id,x,q] of [['dvid',584,'dv'],['daud',678,'da']]){const g=C.dial(q);put(R,g,...mm(x,199));k.part(id,g,{press:1})}
 {const g=C.dip2();put(R,g,...mm(893,198.5));k.part('dip',g,{press:1})}part(R,'hook',C.hook(),46.7,0);
 /* top */
 sheet(TP,142,129,8.2,8.13,610,525,g=>{const t=(a,x,y,h,w,o)=>tx(g,a,x,y,h,w,o),Q=Math.PI/2,D={r:Q},U={r:-Q},bx1=(x0,y0,x1,y1,l,w)=>{box(g,x0,y0,x1,y1,3,0,3);l.forEach((q,i)=>t(q,(x0+x1)/2,(y0+y1)/2+(i-(l.length-1)/2)*24.5,18,w[i]))},ar=(p,dx,dy)=>{path(g,p,2.6);const e=p.at(-1);arrow(g,e[0]+dx*3,e[1]+dy*3,dx,dy,15,7)};
  for(const [a,b,l] of [[115,211,['SDI','IN']],[258,354,['SDI','OUT']],[419,515,['REF','IN']]]){box(g,48,a,111,b,3,0,3);t(l[0],94,(a+b)/2,18,l[0]=='SDI'?42:47,D);t(l[1],63,(a+b)/2,18,l[1]=='IN'?24:52,D)}
  box(g,48,554,111,815,3,0,3);t('Analog/AES3',94,684,18,160,D);t('L — AUDIO IN — R',63,684,18,222,D);box(g,48,855,111,935,3,0,3);t('USB',63,895,18,52,D);
  for(const [a,b,l] of [[115,260,['HDMI','IN']],[299,444,['HDMI','OUT']]]){box(g,1103,a,1166,b,3,0,3);t(l[0],1121,(a+b)/2+2,18,68,U);t(l[1],1150,(a+b)/2,18,l[1]=='IN'?24:52,U)}
  box(g,1103,492,1166,752,3,0,3);t('Analog/AES3',1121,622,18,160,U);t('L – AUDIO OUT – R',1150,621,18,210,U);t('DC IN',1151,815,18,70,U);
  bx1(208,115,396,190,['Audio','Embed'],[70,86]);bx1(513,171,699,270,['Frame Sync','Audio/Video','Delay'],[144,155,68]);bx1(819,268,1005,343,['Audio','De-Embed'],[70,130]);
  ar([[111,153],[200,153]],1,0);ar([[1103,153],[404,153]],-1,0);ar([[343,190],[343,221],[505,221]],1,0);ar([[699,221],[913,221],[913,260]],0,1);ar([[819,306],[120,306]],-1,0);ar([[952,343],[952,371],[1095,371]],1,0);ar([[913,343],[913,672],[1095,672]],1,0);ar([[111,734],[261,734],[261,198]],0,-1);
  C.plug(g,173,560,Q);C.plug(g,1040,661,-Q);
  for(const [x0,x1,l] of [[425,483,'3G'],[492,550,'HD'],[558,615,'SD']]){box(g,x0,387,x1,424,4,1);t(l,(x0+x1)/2,406,22,l=='3G'?44:45,{c:'#77736b',b:700})}
  g.save();g.fillStyle='#15161d';box(g,364,433,856,564,65,1);g.restore();t('FS Delay',609,499,44,283,{b:700});t('VIDEO CONVERTER',518,729,20,274);t('VC-1-DL',764,727,22,140,{b:700});path(g,[[381,748],[833,748]],3);
  bx1(234,855,380,897,['MEMORY'],[128]);bx1(485,855,730,897,['CONTROL'],[140]);bx1(424,941,791,983,['MODE SW'],[140]);ar([[380,876],[478,876]],1,0);ar([[608,941],[608,904]],0,-1);ar([[160,876],[120,876]],-1,0);ar([[160,876],[226,876]],1,0)});
 /* bottom */
 sheet(BT,129,142,7.12,7.21,462,514,g=>{const c=(a,x,y,h,w,o={})=>tx(g,a,x,y,h,w,o),U={r:Math.PI},ln=(a,b,x)=>path(g,[[a,x],[b,x]],2);
  c('DC IN',206,36,15,62,U);c('L',314,36,15,9,U);c('R',437,36,15,13,U);c('OUT',597,36,15,46,U);c('IN',770,36,15,21,U);c('AUDIO OUT',376,62,15,126,U);c('HDMI',684,62,15,60,U);ln(293,308,56);ln(443,460,56);ln(554,648,56);ln(720,814,56);
  c('FS Delay',468,150,38,250,{b:700});C.table(g,196,[[10,'CONTROL','MODE SW','MEMORY'],[9,'3G-SDI Type','Level A','Level B'],[8,'Input Select','SDI IN','HDMI IN'],[7,6,['AUDIO OUT','De-Embedded Ch Sel'],['1 + 2','3 + 4','5 + 6','7 + 8']],[5,'SDI Audio Group','G1/G2','G3/G4'],[4,3,['AUDIO IN','Embedded Ch Sel'],['1 + 2','3 + 4','5 + 6','7 + 8']],[2,'AUDIO IN Embedding','OFF','ON',202],[1,'AUDIO IN/OUT Type','Analog','AES3',192]],[['Audio Delay','x0.5 Frame (x1.0 Field)'],['Video Delay','x0.5 Frame (x1.0 Field)']]);
  c('VIDEO CONVERTER',396,857,16,216);c('VC-1-DL',593,855,18,111,{b:700});ln(288,648,873);
  c('USB',135,993,15,45);c('R',262,993,15,13);c('L',385,993,15,9);c('AUDIO IN',323,966,15,102);ln(253,266,973);ln(379,392,973);c('REF',515,966,15,43);c('IN',515,993,15,21);c('SDI',655,966,15,36);c('OUT',655,993,15,46);c('SDI',796,966,15,36);c('IN',796,993,15,21)});
 C.screws([[148,251],[1071,251],[148,786],[1071,786],[282,955],[938,955]].map(([x,y])=>[x-25,y]),[[232,106],[703,106],[84,224],[84,803],[233,919],[703,919]].map(([x,y])=>[x-1,y+22]));
 C.finish();
}
