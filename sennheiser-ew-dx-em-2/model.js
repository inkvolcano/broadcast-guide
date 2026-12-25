/* EW-DX EM 2 and EM 2 Dante. 1 unit = 20 mm. Sizes in mm from Sennheiser's product specifications, p. 3 (dimension drawing). */
var EM2S0=null;
function buildEM2(k,dante){
 const N=SN(k),F=ewCase(k,N,{W:212.1,D:169,bay:[-66.5,-59.3],panel:[-59.9,103.9,-18.2,17.9],cover:[5.9,15,.3],feet:1,screws:[[13.3,-.5],[131,-.5]]});
 F.phones(-91.38,-72.88);
 for(const [i,y] of [[1,7],[2,-7]]){F.led('led'+i,-39.4,y,s=>s.led?.[i]??'green');F.key('ch'+i,-33.13,y,''+i,{h:3})}
 F.lcd('display',12.2,(c,w,h,s)=>em2Lcd(c,w/EM2W,s.view||s.on===false?s:EM2S0));
 F.dial('jog',59.63);F.key('esc',79.5,7,'ESC');F.key('sync',79.5,-7,'SYNC');F.power(92.75);F.t('EW DIGITAL',71.5,-14.6,2,{w:500});
 /* back */
 const y=h=>h-23.2,R=dante?F.R((a,b)=>[(a-1035)/6.154,(524-b)/6.154-23.2]):F.R((a,b)=>[(a-922)/8.42,(489-b)/8.42-23.2]);
 if(dante){
  R.box(432,282,687,497);R.part('lan',N.rj45(17.1,13.4),-87.95,y(17.3));R.part('lan3',N.rj45(17.5,13),-67,y(29.7),{});R.part('lan2',N.rj45(17.5,13),-67,y(17));
  R.t('I / PoE',494,474);R.t('III',623,290);R.t('II',623,473);R.t('Ethernet / Dante',562,490);
  R.box(691,282,790,497);R.t('1',708,346,2.9);R.t('2',708,447,2.9);R.t('AF out',740,369);R.t('Unbalanced',740,473,1.6);R.t('+12dBu max',740,489,1.6);
  R.box(795,282,1110,497);R.screw([[817,319],[968,319],[939,441],[1090,441]]);R.t('AF out',952,293);R.t('Balanced',952,473,1.6);R.t('+18dBu max',950,489,1.6);R.t('2',878,481,3.3);R.t('1',1029,481,3.3);
  R.box(1115,346,1221,497);R.box(1539,346,1645,497);R.box(1334,282,1425,497);R.t('RF in',1168,359);R.t('RF in',1592,359);R.t('B',1168,481,3.2);R.t('A',1592,481,3.2);R.dcs(1380,393);R.dash(1380,409);R.t('DC in',1380,473);R.t('12V/1A',1380,489,1.6);R.label(1431,282,1654,344,['EW-DX EM 2 Dante','2 Ch Diversity Receiver'])}
 else{
  R.box(98,157,269,452);R.part('lan',N.rj45(17.1,13.4),-88,y(17.3));R.t('I / PoE',184,419);R.t('Ethernet',184,440);
  R.box(451,157,588,452);R.t('1',475,243,2.9);R.t('2',475,383,2.9);R.t('AF out',519,277);R.t('Unbalanced',519,419,1.6);R.t('+12dBu max',519,440,1.6);
  R.box(595,157,1024,452);R.screw([[624,208],[829,208],[790,375],[996,375]]);R.t('AF out',809,172);R.t('Balanced',809,419,1.6);R.t('+18dBu max',806,440,1.6);R.t('2',708,430,3.3);R.t('1',914,430,3.3);
  R.box(1031,245,1176,452);R.box(1609,245,1755,452);R.box(1330,157,1455,452);R.t('RF in',1103,264);R.t('RF in',1682,264);R.t('B',1103,430,3.2);R.t('A',1682,430,3.2);R.dcs(1392,309);R.dash(1392,331);R.t('DC in',1392,419);R.t('12V/1A',1392,440,1.6);R.label(1462,157,1766,242,['EW-DX EM 2','2 Ch Diversity Receiver'])}
 R.part('unbal1',N.jack(5,{h:2}),-48,y(33.95));R.part('unbal2',N.jack(5,{h:2}),-48,y(17.45));R.part('bal2',N.xlrM({r:11.3}),-25.5,y(23.45));R.part('bal1',N.xlrM({r:11.3}),-1,y(23.45));
 R.part('antB',N.bnc({hex:8}),21.5,y(17.5));R.part('antA',N.bnc({hex:8}),90.5,y(17.5));R.relief('relief',56,y(31.2));R.part('dc',N.dc({r:3.7}),56,y(14))}
