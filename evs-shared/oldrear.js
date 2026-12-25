/* Rear panels of the older EVS servers, for oldmodel.js. Numbers are pixels of the rear drawing in each manual. */
window.EVSOLDREAR=(()=>{
const BL='#0a63b0',GR='#0a7434',B4='#2b4fb8',G4='#2fae55';
/* codec modules: three rows of two BNC per module, input on the left */
const ID=[['in','out'],['inb','out'],['char','outb']];
const codecs=(e,n,X,Y,W,rows,big,noB)=>{const {d3,part}=e;for(let i=0;i<n;i++)for(let r=0;r<3;r++)for(let c=0;c<2;c++){if(noB&&r==2&&c)continue;part(ID[r][c],d3.bnc(),X(i,c),rows[r],.1,8)}};
const six=(audio)=>e=>{const {d3,part,panel,K,W,PL,at,psu,psuX,screw,o}=e,xs=audio=='xs';
 const S=[25,223,413,602,793,984,1172],CX=[[77,174],[269,363],[459,555],[650,745],[841,937],[1031,1127]],cx=(i,c)=>CX[i][c];
 panel(d=>{
  d.r(25,136,1172,153,'#b9bcbc');for(let i=0;i<6;i++){const a=S[i],b=S[i+1],m=(CX[i][0]+CX[i][1])/2-(i?0:-3),n=6-i,x1=a+(i?92:100);d.t('CODEC '+(i+1),(a+b)/2,144.5,12);if(i)d.r(a-1.5,136,a+1.5,153,BL);
   d.r(a,153,b,488,BL);d.r(a,170,x1,256,K);d.r(a,272,x1,290,GR);d.r(a,290,x1,373,K);d.p(GR,[a,373],[x1,373],[b-2,488],[a,488]);d.t('IN '+n,(a+x1)/2,162,12.5,W);d.t('OUT '+(i+1),(x1+b)/2,162,12.5,W);d.t(`IN ${n}B`,a+46,264.5,12.5,W);d.t('(J5)',x1-2,263.5,8,W);d.t('CHAR. SD',a+46,281.5,9.5,W);d.t('(J1)',x1-2,281.5,8,W);d.t('CHAR. OUT',(a+x1)/2+4,382.5,12.5,W);d.t('SD/HD',(a+x1)/2,396.5,9,W);d.t(`OUT ${i+1}B`,(x1+b)/2,382.5,12.5,W);d.r(CX[i][1]-1.8,214,CX[i][1]+1.8,328,W);
   for(const [t,x,y] of [['J8',a+10,248],['J7',x1+9,248],['J6',x1+9,366],['J4',a+10,480],['J3',x1+9,480]])d.t(t,x,y,9,W)}
  const bx=(a,b,c,q,f,t,s=13)=>{d.r(a,b,c,b+17,f);d.b(a+1.5,b+1.5,c-1.5,q-1.5,3,f);if(t)d.t(t,(a+c)/2,b+8.5,s,W)};
  if(xs){bx(25,505,602,660,BL,'DIGITAL AUDIO INPUTS');bx(600,505,1174,660,BL,'DIGITAL AUDIO OUTPUTS');for(const o0 of [0,561])['1/2','3/4','5/6','7/8','9/10','11/12','13/14','15/16'].forEach((t,i)=>d.t(t,o0+[77,144,217,285,357,426,497,566][i],i%2?575:613,14));
   bx(25,668,602,825,K,'ANALOG AUDIO INPUTS');bx(600,668,1174,825,K,'ANALOG AUDIO OUTPUTS');[['1/2  3/4',189],['5/6  7/8',465],['1/2  3/4',741],['5/6  7/8',1018]].forEach(([t,x])=>d.t(t,x,709,14))}
  else{bx(25,505,602,660,BL,'DIGITAL AUDIO INPUTS');bx(600,505,1174,660,BL,'DIGITAL AUDIO OUTPUTS');[['1/2  3/4  5/6  7/8',188],['9/10  11/12  13/14  15/16',465],['1/2  3/4  5/6  7/8',741],['9/10  11/12  13/14  15/16',1018]].forEach(([t,x])=>d.t(t,x,547,14));
   bx(27,671,312,818,BL,'MADI  INPUTS');bx(310,671,598,818,BL,'MADI  OUTPUTS');bx(602,671,886,818,K,'ANALOG  INPUTS');bx(884,671,1174,818,K,'ANALOG  OUTPUTS');for(const [t,x] of [['1',65],['2',200],['1',348],['2',483]])d.t(t,x,715,13);for(const x of [740,1016])d.t('1/2     3/4',x,715,14)}
  bx(25,837,304,932,BL,'XNet[2]');d.t('IN',60,867,14);d.t('OUT',183,867,14);d.h(310,837,386,932,BL,'#dfe2e2',12,6);d.r(310,837,386,854,BL);d.t('LOOP',348,845.5,13,W);bx(392,837,651,932,BL,'MULTIVIEWER');d.t(xs?'1':'2',417,867,14);d.t(xs?'2':'1',546,867,14);
  bx(25,937,202,1035,K,'RS232');bx(208,937,386,1035,K,'MULTIVIEWER');bx(392,937,651,1035,K,'GPI');bx(655,837,880,1035,K,'PC LAN');bx(878,837,1173,1035,K,'CONSOLE');d.t('1',740,917,14);d.t('2',829,917,14);d.t('VGA',940,917,14);d.t('KEYBOARD',1066,917,14);
  d.b(26,1042,1172,1106);d.r(25,1041,90,1107,K);d.t('RS422',57,1067,14,W);d.t('(CONTROL)',57,1081,9,W);[111,291,471,651,831,1016].forEach((x,i)=>d.t(i+1,x,1053,14));
  bx(25,1113,289,1286,K,'TIMECODE');bx(294,1113,403,1286,K,'REF VIDEO');d.t('IN',136,1146,14);d.t('OUT',267,1146,14);d.t('IN',378,1146,14);d.t('OUT',317,1268,14);d.l(370,1168,381,1168);d.l(381,1168,381,1160);d.l(322,1253,322,1246);d.l(322,1246,333,1246);
 },0,131,1200,1301,.05,3000);
 codecs(e,6,cx,0,0,[213,330,449]);
 if(xs){[77,144,215,284,356,424,495,564].forEach((x,i)=>part('aesin',d3.bnc(),x,i%2?619:565));[638,706,777,844,917,985,1057,1125].forEach((x,i)=>part('aesout',d3.bnc(),x,i%2?619:565));[[188,'anin',0],[465,'anin',0],[741,'anout',1],[1018,'anout',1]].forEach(([x,id,m])=>part(id,d3.ds(15,26,m),x,767))}
 else{[[188,'dain',0],[465,'dain',0],[741,'daout',1],[1018,'daout',1]].forEach(([x,id,m])=>part(id,d3.ds(15,26,m),x,603));[[104,'madiin'],[238,'madiin'],[388,'madiout'],[520,'madiout']].forEach(([x,id])=>part(id,d3.bnc(),x,752));part('anin',d3.ds(15,26,0),739,768);part('anout',d3.ds(15,26,1),1016,768)}
 [[100,'xnetin'],[231,'xnetout'],[347,'loop'],[456,'mvsdi'],[588,'mvsdi']].forEach(([x,id])=>part(id,d3.bnc(),x,896,.1,7));
 part('rs232',d3.ds(9,18.5,1),114,994,.1,7);part('mvan',d3.ds(9,18.5,0),296,994,.1,7);part('gpi',d3.ds(25,40,1),521,994,.1,7);
 part('pclan',d3.rj(),745,972,.1,7);part('pclan',d3.rj(),824,972,.1,7);part('vga',d3.ds(15,18.5,0,3),939,974,.1,7);part('usb',d3.usb(),1066,985,.1,7);
 [181,361,541,721,902,1082].forEach((x,i)=>part(i?'rs':'rs1',d3.ds(9,18.5,0),x,1075,.1,7));
 part('tcin',d3.xlr('f'),95,1206,.1,7);part('tcout',d3.xlr('m'),220,1206,.1,7);part('refin',d3.bnc(),334,1168,.1,7);part('refout',d3.bnc(),365,1245,.1,7);
 if(!xs)e.gbe(447,1168,1174,1289);
 else k0(e,'gbeplate',413,1171,1199,1296);
 /* upper right */
 panel(d=>{d.b(1262,151,1968,467,3);d.r(1262,151,1401,164,K);d.t('GIGABIT-H3X',1333,157.5,10,W);d.r(1400,151,1403,467,K);d.t('GbE-1',1288,295,13);d.t('GbE-2',1288,450,13);
  d.t('www.evs.com',1474,189,9);d.t('MADE IN BELGIUM',1474,201.5,8);d.t('PN:',1421,227,12);d.t('SN:',1421,262,12);d.b(1436,213,1538,246,1.4);d.b(1436,246,1538,280,1.4);
  d.t('CAUTION',1654,169,15);d.t('This apparatus must be earthed.',1806,170,10.5);d.t('Do not block ventilation slots. To prevent electric shocks,',1757,184,10);d.t('do not remove the back panel. Turn power off before',1757,198,10);d.t('connecting peripheral equipment or circuit boards.',1757,212,10);
  d.r(1546,230,1838,244,K);d.t('SAS-HDX',1691,237,10.5,W);d.r(1836,230,1838,306,K);d.t('SPECIFICATIONS',1903,243,11.5);['VAC 115-240v +/-10 %','Ia= 8 - 4A','F= 47 - 60Hz','T= 10 - 45\u00b0C'].forEach((t,i)=>d.t(t,1852,258+i*12.5,7.5,'#111','left'));
  d.r(1403,306,1968,321,K);d.t('AUDIO MONITORING OUTPUTS',1685,313.5,12.5,W);[1,2,3,4].forEach((n,i)=>d.t(n,[1530,1670,1811,1951][i],343,14))},1232,139,1996,479,5,2000);
 for(const y of [232,386])part('gbeh',d3.xlr(xs?'rj':'cap'),1334,y,5.1,8);
 part('sas',d3.sasC(),1691,270,5.1,7);[1474,1613,1755,1898].forEach(x=>part('audmon',d3.xlr('m'),x,392,5.1,8));for(const [x,y] of [[1245,241],[1985,241],[1245,428]])screw(x,y,2.6,5.05);
 at(e.k.box(178*e.u,178*e.u,2*e.u,e.sheet),1604,906,-3);
 for(const dy of [0,389]){if(xs){const f=v=>v*1.1111,g=v=>(v-121)*1.1132+131,d1=dy*358/389;psuX(1262,512+dy,1966,902+dy,f(1551),g(623+d1),37,[f(1262),g(547+d1)],[[1405,478],[1696,478],[1405,768],[1696,768]].map(([x,y])=>[f(x),g(y+d1)]),[f(1361),f(1740),g(640+d1),g(771+d1)])}
  else psu(1264,519+dy,1952,908+dy,1507,716+dy,40,[1811,638+dy],[1811,753+dy],[1299,1715,732+dy,861+dy],[[1343,551+dy],[1672,551+dy],[1343,881+dy],[1672,881+dy]])}
 for(const x of [1235,1973])for(const y of [716,1105])screw(x,y,2.8,1)};
/* a plain cover plate where the drawing shows an empty network module */
const k0=(e,id,x0,y0,x1,y1)=>{const w=(x1-x0)*e.FR.sx,h=(y1-y0)*e.FR.sy;e.k.part(id,e.at(e.k.box(w*e.u,h*e.u,2*e.u,e.zinc),(x0+x1)/2,(y0+y1)/2,.6),{zoom:10})};
const four=kind=>e=>{const {d3,part,panel,K,W,at,psu,screw,k}=e,nano=kind=='nano',xs=kind=='xs',S=[55,220,385,549,715],CX=[[97,180],[262,344],[426,509],[591,674]];
 panel(d=>{const bx=(a,b,c,q,f,t,s=12)=>{d.r(a,b,c,b+15,f);d.b(a+1.2,b+1.2,c-1.2,q-1.2,2.4,f);if(t)d.t(t,(a+c)/2,b+7.5,s,W)};
  if(nano)d.r(55,332,632,430,'#a4a8a8');
  for(let i=0;i<4;i++){const a=S[i],b=S[i+1],x1=a+83,n=4-i;d.r(a,132,b,nano?328:430,B4);d.r(a+4,133,b-1,146,'#c3c6c6');d.t('CODEC '+(i+1),(a+b)/2,140,12.5);d.r(a,160,x1,223,K);d.r(a,244,x1,262,G4);d.r(a,262,x1,327,K);if(nano)d.r(a,328,x1,430,G4);else d.p(G4,[a,327],[x1,327],[x1,362],[b-2,430],[a,430]);
   d.t('IN '+n,CX[i][0],153.5,10.5,W);d.t('OUT '+(i+1),CX[i][1],153.5,10.5,W);d.t(`IN ${n}B`,CX[i][0]-6,234,10.5,W);d.t('(J5)',x1-6,234,8,W);d.t('CHAR. SD (J1)',CX[i][0],254,8,W);d.t('CHAR. OUT',CX[i][0]-2,344,11,W);d.t('SD/HD',CX[i][0],360,10.5,W);if(!nano)d.t(`OUT ${i+1}B`,CX[i][1],351,11,W);d.r(CX[i][1]-.8,222,CX[i][1]+.8,266,K);
   for(const [t,x,y] of [['J8',a+10,218],['J7',x1+8,219],['J6',x1+8,322],['J4',a+10,423]])d.t(t,x,y,8,W);if(!nano)d.t('J3',x1+8,423,8,W)}
  if(nano){d.h(724,132,873,226,B4,'#d5d8d8',11,4);d.r(760,132,832,149,B4);d.t('LOOP',796,141,12,W);bx(724,231,874,327,B4,'MULTIVIEWER');d.t('2',730,257,11);d.t('1',811,257,11);bx(637,332,874,428,K,'');d.t('GPI',755,340,12,W);
   bx(880,132,1044,282,K,'ANALOG AUDIO IN');d.t('1/2 3/4',962,156,10.5);d.t('5/6 7/8',962,225,10.5);bx(880,282,1044,434,K,'ANALOG AUDIO OUT');d.t('1/2 3/4',962,306,10.5);d.t('5/6 7/8',962,375,10.5)}
  else{d.h(724,132,799,228,B4,'#d5d8d8',11,4);d.r(730,132,786,149,B4);d.t('LOOP',758,140.5,12,W);bx(803,132,1045,228,K,'SAS HDX');
   if(xs){bx(724,234,884,331,B4,'MULTIVIEWER');d.t('1',734,264,11);d.t('2',817,264,11);bx(886,234,1045,331,B4,'XNet[2]');d.t('IN',898,264,11);d.t('OUT',975,264,11);bx(724,336,1045,431,K,'GPI')}
   else{d.r(724,234,1045,249,B4);d.t('MULTIVIEWER',800,241.5,12,W);d.t('XNet[2]',969,241.5,12,W);d.b(725,235,1044,430,2.4,B4);d.r(882,234,884.5,331,B4);d.r(800,328.5,1045,331,B4);d.r(799,328.5,801.5,431,B4);[['OUT 2',759],['OUT 1',841],['IN',925],['OUT',1007]].forEach(([t,x])=>d.t(t,x,260,11));d.t('IN 1',759,351,11);bx(803,336,1045,431,K,'GPI')}}
  const aw=nano||xs;if(!nano)bx(55,438,188,524,K,'RS232');
  if(aw){bx(193,438,534,524,B4,'DIGITAL AUDIO INPUTS');bx(532,438,873,524,B4,'DIGITAL AUDIO OUTPUTS');[['1/2 3/4 5/6 7/8',276],['9/10 11/12 13/14 15/16',447],['1/2 3/4 5/6 7/8',617],['9/10 11/12 13/14 15/16',788]].forEach(([t,x])=>d.t(t,x,463,10))}
  else{bx(193,438,364,524,B4,'MADI  INPUTS');bx(362,438,533,524,B4,'MADI  OUTPUTS');bx(534,438,705,524,K,'ANALOG  INPUTS');bx(703,438,873,524,K,'ANALOG  OUTPUTS');for(const [t,x] of [['1',206],['2',289],['1',373],['2',455]])d.t(t,x,463,10.5);for(const x of [617,788])d.t('1/2    3/4',x,463,10.5)}
  bx(880,438,1045,524,K,'AUDIO MONITOR');bx(55,531,654,624,K,'RS422 (CONTROL)');bx(652,531,814,624,K,'PC LAN');bx(812,531,1045,624,K,'CONSOLE');[72,226,379,533].forEach((x,i)=>d.t(i+1,x,560,12));d.t('1',698,553,11);d.t('2',766,553,11);d.t('VGA',881,560,11);d.t('KEYBOARD',1001,560,11);
  bx(55,632,278,784,K,'TIMECODE');bx(282,632,377,784,K,'REF VIDEO');d.t('IN',146,661,11);d.t('OUT',258,661,11);d.t('IN',361,661,11);d.t('OUT',300,763,11);d.l(344,680,361,680);d.l(361,680,361,673);d.l(303,754,303,747);d.l(303,747,319,747);
 },0,122,1090,824,.05,2700);
 codecs(e,4,(i,c)=>CX[i][c],0,0,[191,294,397],0,nano);
 const a=xs?1:0;
 if(nano){part('loop',d3.bnc(),792,192,.1,7);part('mvsdi',d3.bnc(),758,295,.1,7);part('mvsdi',d3.bnc(),840,295,.1,7);part('gpi',d3.ds(25,40,1),754,388,.1,7);[[186,'anin',0],[254,'anin',0],[335,'anout',1],[403,'anout',1]].forEach(([y,id,m])=>part(id,d3.ds(15,26,m),962,y))}
 else{if(xs){const g=new e.T.Group;g.add(k.cyl(7*e.u,.4*e.u,'#d3d6d6'));k.part('loop',at(g,759,192,.1),{zoom:7})}else part('loop',d3.bnc(),758,192,.1,7);part('sas',d3.sasC(),925,192,.1,7);for(const x of [851,998])screw(x,187,2,.1);
  if(xs){part('mvsdi',d3.bnc(),759,295,.1,7);part('mvsdi',d3.bnc(),841,295,.1,7);part('gpi',d3.ds(25,40,1),883,394,.1,7)}else{part('mvsdi',d3.bnc(),759,296,.1,7);part('mvsdi',d3.bnc(),841,296,.1,7);part('mvin',d3.bnc(),759,397,.1,7);part('gpi',d3.ds(25,40,1),924,393,.1,7)}
  part('xnetin',d3.bnc(),924,295,.1,7);part('xnetout',d3.bnc(),1007,295,.1,7);part('rs232',d3.ds(9,18.5,1),121,496,.1,7)}
 if(nano||xs)[[276,'dain',0],[447,'dain',0],[617,'daout',1],[788,'daout',1]].forEach(([x,id,m])=>part(id,d3.ds(15,26,m),x,497));
 else{[[238,'madiin'],[320,'madiin'],[404,'madiout'],[487,'madiout']].forEach(([x,id])=>part(id,d3.bnc(),x,489));part('anin',d3.ds(15,26,0),617,496);part('anout',d3.ds(15,26,1),788,496)}
 part('audmon',d3.ds(15,26,1),961,496);[123,276,430,584].forEach((x,i)=>part(i?'rs':'rs1',d3.ds(9,18.5,0),x,593,.1,7));part('pclan',d3.rj(),699,590,.1,7);part('pclan',d3.rj(),767,590,.1,7);part('vga',d3.ds(15,18.5,0,3),881,593,.1,7);part('usb',d3.usb(),1000,604,.1,7);
 part('tcin',d3.xlr('f',11.6),109,715,.1,7);part('tcout',d3.xlr('m',11.6),221,715,.1,7);part('refin',d3.bnc(),313,680,.1,7);part('refout',d3.bnc(),347,748,.1,7);
 if(xs){const x0=417,x1=1028,y0=680,y1=785;panel(d=>{d.r(x0,y0,x1,y1,'#5a6474');for(const [t,x] of [['1GbE-1',598],['1GbE-2',740]]){d.t(t,x,693,10.5);d.t('(H3X)',x,705,8.5)}},x0,y0,x1,y1,2.4,1400);for(const x of [651,795]){const g=new e.T.Group;g.add(k.cyl(10.4*e.u,.3*e.u,'#d3d6d6'));k.part('gbeh',at(g,x,735,2.5),{zoom:7})}for(const [x,y] of [[694,702],[838,700],[609,769],[752,768]])screw(x,y,2,2.5)}
 else e.gbe(417,682,1052,786);
 at(k.box(153*e.u,170*e.u,2*e.u,e.sheet),1445,470,-3);
 for(const dy of [0,341.5])psu(1139,131+dy,1748,468+dy,1359,299+dy,39.5,[1626,231+dy],[1626,332+dy],[1177,1541,313+dy,427+dy],[[1214,155+dy],[1504,155+dy],[1214,445+dy],[1504,445+dy]]);
 for(const x of [1120,1768])for(const y of [299,641])screw(x,y,2.6,1)};
/* XT2+: small drawing with holes only; the numbers are of the drawing with the V3X boards, the other one lies 309 px lower */
const two=v3=>e=>{const {d3,part:p0,panel:pn0,K,W,at:at0,psuX,screw,k}=e,o=v3?0:309,part=(id,q,x,y,z=.1,zoom=8)=>p0(id,q,x,y+o,z,zoom),B='#0a63b0';
 const S=[200,284,364,444,525,605,686],C=[[223,264],[303,343],[384,424],[464,505],[544,585],[625,666]];
 pn0(D=>{const d={...D};for(const f of ['r','b','h','l'])d[f]=(a,b,c,q,...r)=>D[f](a,b+o,c,q+o,...r);d.t=(t,x,y,...r)=>D.t(t,x,y+o,...r);d.v=(t,x,y,...r)=>D.v(t,x,y+o,...r);d.p=(f,...p)=>D.p(f,...p.map(([x,y])=>[x,y+o]));
  for(let i=0;i<6;i++){const a=S[i],b=S[i+1],x1=a+(i?39:42),n=6-i,[l,r]=C[i];
   if(v3){d.r(a,367,b,516,B);d.r(a,367,b,374,'#b9bcbc');d.t('CODEC '+(i+1),(a+b)/2,370.7,5);d.r(a,381,x1,418,K);d.r(a,426,x1,433,GR);d.r(a,433,x1,468,K);d.p(GR,[a,468],[x1,468],[b-1,516],[a,516]);d.t('IN '+n,l,378,5.4,W);d.t('OUT '+(i+1),r,378,5.4,W);d.t(`IN ${n}B (J5)`,l+3,422,5,W);d.t('CHAR. SD (J1)',l+3,430,4,W);d.t('CHAR. OUT',l+1,471.5,5,W);d.t('SD/HD',l,477.5,4,W);d.t(`OUT ${i+1}B`,r,471.5,5.4,W);d.r(r-.7,400,r+.7,450,W);[['J8',a+4.5,414],['J7',x1+4,414],['J6',x1+4,464],['J4',a+4.5,513],['J3',x1+4,513]].forEach(([t,x,y])=>d.t(t,x,y,4,W))}
   else{d.r(a,370,b,468,B);d.r(a,379,x1,426,K);d.r(a,426,x1,468,GR);d.r(a,469,b,516,K);d.r(a,475,x1,516,'#a4a8a8');d.t('IN '+n,l,375,5.4,W);d.t('OUT '+(i+1),r,375,5.4,W);d.t('SD/HD IN',l,385,5.2,W);d.t('SD OUT',l,433.5,5.2,W);d.t('SD/HD OUT',r,433.5,5,W);d.t('CHARACTER OUTS',(a+b)/2,473.5,5.2,W);d.t('CVBS/SDI',l,482,5,'#222');d.t('SD/HD',r,482,5.2,W);d.r(r-.7,403,r+.7,452,W)}}
  const bx=(a,b,c,q,f,t,x)=>{d.r(a,b,c,b+8,f);d.b(a+.5,b+.5,c-.5,q-.5,1,f);if(t)d.t(t,x||(a+c)/2,b+4,5.6,W)};
  bx(200,521,443,587,B,'DIGITAL AUDIO INPUTS');bx(442,521,686,587,B,'DIGITAL AUDIO OUTPUTS');
  if(v3)[['1/2  3/4  5/6  7/8',269],['9/10  11/12  13/14  15/16',386],['1/2  3/4  5/6  7/8',502],['9/10  11/12  13/14  15/16',620]].forEach(([t,x])=>d.t(t,x,541,5.6));else for(const q of [0,236])['3/4','7/8','11/12','15/16'].forEach((t,i)=>d.t(t,q+[252,310,371,429][i],551,5.6)),['1/2','5/6','9/10','13/14'].forEach((t,i)=>d.t(t,q+[222,282,340,399][i],568,5.6));
  bx(200,590,443,712,K,'ANALOG AUDIO INPUTS');bx(442,590,686,712,K,'ANALOG AUDIO OUTPUTS');for(const q of [0,242])for(let i=0;i<8;i++)d.t(i+1,q+[252,312,374,434][i%4],i<4?604:657,5.4);for(const x of [322,564])for(let y=600;y<710;y+=9)d.r(x-.5,y,x+.5,y+5,K);
  bx(200,716,269,783,K,'REF VIDEO');bx(271,716,334,783,B,'XNet[2] 540/1500');bx(333,716,404,783,B,'MULTIVIEWER');d.h(405,716,440,783,B,'#cfd3d3',4,1.6);d.r(405,716,440,724,B);d.t('LOOP',422,720,5.6,W);d.r(416,758,429,768,W);d.t('IN',422.5,763,5.2);
  d.t('IN',228,762,5.6);d.t('OUT',251,744,5.6);d.l(233,746,239,751,1);d.t('IN',290,762,5.6);d.t('OUT',317,744,5.6);d.l(288,751,288,757,1);d.t('SD SDI',355,762,5.4);d.t('HD SDI',385,744,5.4);
  d.b(441,716.5,685.5,782.5,1);d.r(441,716,460,783,K);d.v('RS422 PORTS',446.5,750,5.4,W);d.v('(REMOTE)',454.5,750,5.4,W);[[469,723,1],[544,723,2],[619,723,3],[469,758,4],[544,758,5],[619,758,6]].forEach(([x,y,t])=>d.t(t,x,y,5.6));
  bx(200,786,308,853,K,'TIMECODE',252);bx(306,786,415,853,K,'GIGABIT ETHERNET');d.t('IN',245,801,5.6);d.t('OUT',300,801,5.6);d.t('1',352,801,5.6);d.t('2',407,801,5.6);
  d.b(416,786.5,563,852.5,1);d.r(415,786,424,853,K);d.v('RS232',419.8,803,5.2,W);d.v('GPI',419.8,837,5.2,W);d.r(424,820,563,821,K);d.r(491,786,501,820,K);d.v('MULTI',496.3,803,5,W);d.t('(T)',432,793,5);
  bx(566,786,686,853,K,'CONSOLE');d.t('VGA',600,801,5.6);d.t('KEYBOARD',663,801,5.6)},187,364+o,700,857+o,.05,2900);
 codecs({d3,part},6,(i,c)=>C[i][c],0,0,v3?[400,450,500]:[403,453,503]);
 if(v3)[[269,'dain',0],[386,'dain',0],[502,'daout',1],[620,'daout',1]].forEach(([x,id,m])=>part(id,d3.ds(15,26,m),x,563));
 else{[221,252,281,311,340,370,399,429].forEach((x,i)=>part('aesin',d3.bnc(),x,i%2?570:546));[458,487,517,546,577,606,635,664].forEach((x,i)=>part('aesout',d3.bnc(),x,i%2?570:546))}
 for(const y of [623,684]){[233,293,353,414].forEach(x=>part('anin',d3.xlr('f'),x,y));[474,534,595,656].forEach(x=>part('anout',d3.xlr('m'),x,y))}
 part('refin',d3.bnc(),221,740,.1,7);part('refout',d3.bnc(),251,764,.1,7);part('xnetin',d3.bnc(),288,740,.1,7);part('xnetout',d3.bnc(),318,764,.1,7);part('mvsdi',d3.bnc(),355,740,.1,7);part('mvsdi',d3.bnc(),384,764,.1,7);part('loop',d3.bnc(),422,740,.1,7);
 [[499,732],[576,732],[652,732],[499,768],[576,768],[652,768]].forEach(([x,y],i)=>part(i?'rs':'rs1',d3.ds(9,18.5,0),x,y,.1,7));
 part('tcin',d3.xlr('f',11.8),228,823,.1,7);part('tcout',d3.xlr('m',11.8),281,823,.1,7);part('gbeh',d3.xlr('rj',11.8),335,823,.1,7);part('gbeh',d3.xlr('rj',11.8),388,823,.1,7);
 part('rs232',d3.ds(9,18.5,1),458,803,.1,7);part('mvan',d3.ds(9,18.5,0),531,803,.1,7);part('gpi',d3.ds(25,40,1),494,837,.1,7);part('vga',d3.ds(15,18.5,0,3),601,833,.1,7);
 {const g=new e.T.Group;g.add(k.ring(8.6*e.u,6.6*e.u,1.2*e.u,e.steel));g.add(k.cyl(6.6*e.u,.3*e.u,'#1b1c1e'));part('usb',e.merge(g),660,822,.1,7)}
 pn0(D=>{const d={...D};for(const f of ['r','b'])d[f]=(a,b,c,q,...r)=>D[f](a,b+o,c,q+o,...r);d.t=(t,x,y,...r)=>D.t(t,x,y+o,...r);d.b(717,379,1024,512,1);d.r(717,441,1024,449,K);d.t('PC LAN',747,445,5.6,W);d.t('AUDIO MONITORING OUTPUTS',902,445,5.6,W);for(let y=451;y<510;y+=8)d.r(777,y,778,y+4,K);d.t('w w w . e v s . t v',795,386,5);d.t('MADE IN BELGIUM',795,398,5);d.t('PN:',762,408,5.4);d.t('SN:',762,419,5.4);d.b(769,403,817,413,.8);d.b(769,413,817,424,.8);d.r(826,379,827,441,K);d.r(957,379,958,441,K);
  d.t('CAUTION',859,385,5.6);d.t('This apparatus must be earthed.',911,386,4);['Do not block ventilation slots. To prevent electric shocks,','do not remove the back panel. Turn power off before','connecting peripheral equipment or circuit boards.'].forEach((t,i)=>d.t(t,892,392.5+i*6,4));d.r(827,408,957,416,K);d.t('SAS-HDX',896,412,5,W);d.t('SPECIFICATIONS:',991,391,5.6);['VAC = 115-240V +/-10%','Ia= 8 - 4 A','F= 47- 60Hz','T=10-50\u00b0C'].forEach((t,i)=>d.t(t,963,402+i*9,4.4,'#111','left'));[828,892,955,1016].forEach((x,i)=>d.t(i+1,x,456,5.6))},712,374+o,1029,517+o,5,1900);
 part('pclan',d3.xlr('rj'),747,479,5.1,8);part('sas',d3.sasC(),897,426,5.1,7);[809,870,932,994].forEach(x=>part('audmon',d3.xlr('m'),x,479,5.1,8));
 at0(k.box(156*e.u,176*e.u,2*e.u,e.sheet),871,690+o,-3);
 for(const dy of [0,168])psuX(722,524+dy+o,1021,688+dy+o,918,604+dy+o,37,[782,570+dy+o],[[848,535],[989,535],[848,677],[989,677]].map(([x,y])=>[x,y+dy+o]),[829,1005,613+dy+o,675+dy+o])};
return{'xt3-6':six('xt3'),'xs-6':six('xs'),'xt3-4':four('xt3'),'xs-4':four('xs'),nano:four('nano'),'xt2-v':two(1),'xt2-c':two(0)};
})();
