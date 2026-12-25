// AJA KONA 2 and K-Box, 3D model. The card comes from AJA's photo of the card inside the computer (p. 37 of the manual), made straight with the edge contacts (1.27 mm apart) and the header places at the top edge (2.54 mm apart). Heights and the end plate come from two photos at an angle (p. 9 and 36). 10 points = 1 mm. The box comes from AJA's straight photos of its front and back (p. 21).
const KN2_BUILD=k=>{const q=10,S={parts:[],smd:[],txt:[],rect:[],line:[]},PX=[0,-14],L=KONA_FILL(S,0,0,1),{p,s,row,t,r}=L,M='#a9abaa',BK='#0b0c0e';
 const brn=(x0,y0,x1,y1,v=0,z=1.6,c='#5b412c')=>{const w=x1-x0,h=y1-y0;p('box',x0,y0,x1,y1,{z:z-.05,col:c});if(v){p('box',x0,y0,x1,y0+h*.24,{z,col:M,met:1});p('box',x0,y1-h*.24,x1,y1,{z,col:M,met:1})}else{p('box',x0,y0,x0+w*.24,y1,{z,col:M,met:1});p('box',x1-w*.24,y0,x1,y1,{z,col:M,met:1})}},bei=(x0,y0,x1,y1,v=1,z=1.7)=>brn(x0,y0,x1,y1,v,z,'#a89a88');
 const blk=(x,y,w=34,h=58)=>{KLH_YEL(L,x,y,x+w,y+h,{r:1,z:2.6,col:BK});p('box',x,y,x+w,y+12,{z:2.64,col:'#d3d6d4'})},res=(x,y)=>{for(let i=0;i<4;i++)s(1,[x+i*9,y,6,10],[x+i*9,y+17,6,10])},osc=(x0,y0,x1,y1)=>{p('box',x0,y0,x1,y1,{z:1.3,col:'#b98f3c',met:1});p('box',x0+4,y0+4,x1-4,y1-4,{z:1.42,col:'#9d968e',met:1})};
 // ---- left top: hole, wide chip, black power module, two crystals
 s(1,[82,8,14,9],[82,24,14,9],[98,8,10,14]);brn(124,14,140,44,1,1.6);p('sot',126,96,148,136);s(1,[137,76,18,22],[96,132,10,12]);r([14,52,152,170]);row(1,2,218,14,44,0,22,14);
 p('so',163,80,336,150,{n:14});r([338,58,488,192]);osc(602,34,668,76);osc(602,160,668,202);row(1,3,612,18,24,0,16,14);
 for(const x of [512,532,552])row(0,5,x,12,0,13,13,9);for(const x of [512,532,556])row(x%4?0:1,6,x,86,0,14,13,9);row(1,5,612,96,14,0,9,18);row(0,4,612,126,16,0,10,14);p('sot',502,206,540,240);brn(546,188,562,240,1,1.6);
 for(const x of [694,716,738,760,784,808])row(x%3?1:0,8,x,12,0,17,13,9);p('sot',690,60,712,92);p('sot',692,178,716,200);brn(728,60,744,92,1,1.4);p('box',770,122,812,140,{z:1.8,col:'#cfd2cf',met:1});p('box',762,158,838,200,{z:4,col:BK});for(const x of [752,838])p('box',x,164,x+10,192,{z:.8,col:M,met:1});
 p('so',828,82,898,128,{n:8});row(1,7,910,66,0,12,14,8);row(0,7,930,66,0,12,14,8);bei(956,92,980,148);p('box',1008,84,1040,124,{z:1.5,col:'#dfe0da'});p('sot',1012,146,1040,166);row(1,4,1064,106,0,14,12,8);bei(1090,92,1114,150);bei(1196,92,1218,150,1,1.4);
 // ---- rows round the round connector, yellow relay, sound chips
 row(1,14,168,186,13,0,8,16);row(0,20,168,208,16,0,10,14);row(1,20,170,230,16,0,10,14);row(0,9,172,262,0,20,14,9);p('box',193,272,258,428,{z:4.4,col:'#eaa92e'});row(1,8,272,268,0,20,12,9);row(1,2,188,270,72,0,8,12);
 p('qfp',310,292,378,398,{});p('box',382,258,412,296,{z:1.4,col:'#e3e4de'});for(const x of [418,434,450])row(1,8,x,296,0,14,10,8);row(0,7,430,250,8,0,5,20);row(1,8,320,268,14,0,9,12);
 p('qfp',492,300,580,384,{});for(const [x,c] of [[508,'#3e6ea0'],[526,'#a37a4a'],[544,'#3e6ea0'],[562,'#a37a4a']])p('box',x-8,266,x+8,284,{z:1.2,col:c});row(1,2,620,310,0,34,14,20);
 row(0,5,508,408,12,0,8,14);row(1,5,508,430,12,0,8,14);brn(578,400,596,440,1,1.4);row(1,6,372,410,14,0,8,22);r([210,448,248,492]);row(1,2,220,470,16,0,8,20);for(const d of [218,242])for(let i=0;i<6;i++)s(1,[d,510+i*12,18,6]);
 for(const x of [286,322])row(1,17,x,440,0,12.6,14,8);row(0,17,304,440,0,12.6,12,8);
 for(const [x,y] of [[356,486],[470,486],[356,596],[470,596]]){p('so',x,y,x+88,y+42,{n:12});row(1,5,x+8,y+58,18,0,9,14)}
 p('so',152,500,182,608,{n:8,d:'h'});row(0,5,148,476,14,0,9,16);row(1,2,176,470,14,0,9,20);
 // ---- left bottom: sound inputs and outputs
 for(const [x,y] of [[228,720],[444,712]])p('so',x,y,x+34,y+74,{n:6,d:'h'});for(const x of [130,150,170,188])row(x%4?1:0,9,x,632,0,16,12,8);for(const x of [206,276,292,310,330])row(x%4?1:0,8,x,660,0,17,12,8);for(const x of [352,372,392,410,428])row(x%4?0:1,11,x,652,0,14,12,8);for(const x of [498,514,532,550])row(x%4?0:1,11,x,662,0,14,12,8);
 for(const x of [118,136,154,172,190,208,290,310,330,350,368])row(x%4?1:0,11,x,812,0,14,12,8);p('so',232,832,262,898,{n:5,d:'h'});p('so',292,862,318,930,{n:5,d:'h'});brn(124,776,146,812,1,1.6);brn(172,950,202,972,0,1.8,'#a36a22');brn(394,798,416,832,1,1.6);p('sot',394,846,414,872);s(1,[402,896,16,20]);
 KLH_YEL(L,438,842,474,898,{r:1,z:2.6,col:BK});p('box',440,842,472,870,{z:2.64,col:'#dcdedb'});for(const x of [496,519,542])p('box',x-6,860,x+6,884,{z:1.4,col:M,met:1});p('box',488,884,550,924,{z:4,col:BK});KLH_YEL(L,572,842,606,898,{r:1,z:2.6,col:BK});p('box',574,842,604,868,{z:2.64,col:'#dcdedb'});brn(578,736,596,790,1,1.6);p('sot',576,800,600,830);s(0,[578,930,14,20],[596,930,14,20]);
 // regulators with light blocks, four times
 for(const y of [230,550,862]){const x=y==230?660:630;bei(x,y+(y==230?12:4),x+22,y+58);bei(y==230?762:754,y+(y==230?12:4),(y==230?762:754)+22,y+58);for(let i=0;i<5;i++)p('box',690+i*12.6-(y==230?0:10),y,697+i*12.6-(y==230?0:10),y+22,{z:1,col:M,met:1});p('so',684-(y==230?0:10),y+32,748-(y==230?0:10),y+56,{n:3})}
 // ---- eight memory chips round the two large chips
 for(const [x,y] of [[670,356],[784,356],[664,688],[778,688],[1184,356],[1298,356],[1180,688],[1296,688]]){p('chip',x+4,y+4,x+72,y+136);r([x-4,y-4,x+80,y+144]);t([y<500?'U2':'U4',x+38,y-22,12])}
 for(const [x,y] of [[768,366],[762,700],[1278,366],[1276,700]]){row(1,4,x-1,y+6,0,34,11,16);row(0,3,x-1,y+24,0,34,11,14)}for(const [x,y] of [[656,392],[650,722],[1390,392],[1388,722]])row(1,3,x,y,0,36,12,18);
 for(let i=0;i<12;i++){const x=924+i*20.4;if(i!=4)s(1,[x,208,11,18],[x,247,12,28]);s(0,[x+10,226,8,12])}row(1,5,844,236,12,0,8,20);row(1,4,848,268,0,14,14,8);row(0,4,830,268,0,14,12,8);row(1,2,782,224,0,18,14,10);p('box',800,212,824,238,{z:1,col:'#3c3f43'});row(1,5,838,516,0,13,22,7);row(0,4,806,516,0,14,12,8);
 p('box',886,294,1152,600,{z:1,col:'#0e4636'});p('box',904,314,1134,566,{z:2.2,col:'#17181a'});r([882,290,1156,604]);p('box',888,296,902,310,{z:1.05,col:'#d8b34a',met:1});
 p('box',886,622,1146,888,{z:1.2,col:'#5c5b42'});p('box',886,622,1146,888,{z:2,col:'#b9b7ae',met:1});p('box',906,642,1126,868,{z:3,col:'#c8c6bd',met:1});
 osc(1196,544,1256,592);brn(1278,540,1298,574,1,1.6);row(1,3,1348,560,11,0,7,24);row(1,3,1168,630,0,14,13,9);row(0,3,1190,630,0,14,13,9);
 // ---- header places and header
 r([826,-9,1030,56],[1032,-9,1235,56]);
 // ---- eight driver chips and their resistors
 for(const [i,x] of [1262,1376,1492,1604].entries()){p('so',x,54,x+88,96,{n:11});p('so',x,164,x+88,204,{n:11});row(1,3,x+24,14,22,0,16,12);for(const y of [116,132])s(1,[x+112-(i==3?6:0),y,14,9]);for(const e of [0,1])res(x+38+e*30,238);row(1,3,x+8,234,0,18,14,10)}
 row(1,8,1712,14,0,18,12,9);row(0,8,1730,14,0,18,12,9);p('box',1742,52,1776,90,{z:.06,col:'#c9cfcb'});row(1,3,1720,170,0,18,12,9);
 // ---- control chips on the right
 p('so',1456,336,1504,416,{n:7,d:'h'});for(const y of [482,590,694])p('so',1456,y,1508,y+76,{n:10,d:'h'});p('qfp',1604,352,1650,424,{});for(const [x,c] of [[1586,'#b06a50'],[1612,'#3e6ea0'],[1636,'#b98a50'],[1672,'#b06a50']])p('box',x-10,448,x+10,470,{z:1.2,col:c});
 p('box',1562,482,1690,640,{z:1.2,col:'#1b1c1e'});r([1552,476,1700,650]);p('qfp',1572,718,1664,790,{});for(const [x,c] of [[1592,'#b9b48a'],[1618,'#3e6ea0'],[1646,'#b98a50']])p('box',x-10,686,x+10,704,{z:1.2,col:c});
 for(const [x,n] of [[1428,16],[1530,30],[1546,12],[1704,34]])row(x%4?1:0,n,x,x==1704?300:314,0,x==1704?15:15.6,12,8);row(1,8,1580,664,14,0,9,12);for(const y of [832,850,868])row(y%4?1:0,8,1580,y,15,0,10,9);p('sot',1470,812,1496,850);r([1462,804,1504,880]);row(1,5,1520,800,0,15,12,8);row(1,3,1424,498,0,54,14,18);for(const y of [530,556,584,612])s(1,[1732,y,22,6]);p('box',1722,700,1742,724,{z:1,col:'#1a1b1d'});p('box',1722,764,1746,810,{z:1,col:'#1a1b1d'});
 // ---- right end: power supply
 for(const x of [1758,1838,1914,1976]){p('box',x-12,2,x+12,18,{z:1.6,col:'#eceee8'});p('box',x-17,16,x+17,32,{z:.5,col:'#c9ccca',met:1})}
 blk(1756,118);blk(1758,234);blk(1758,412);blk(1812,412);blk(1762,532);blk(1748,732);for(const y of [230,532]){blk(1812,y);p('box',1818,y+66,1842,y+84,{z:3,col:'#8f7a52'})}for(const [x,y] of [[1764,192],[1818,192],[1764,490],[1818,490],[1764,346],[1764,644],[1764,824]])row(1,3,x,y,13,0,8,16);
 p('box',1900,414,1952,460,{z:.8,col:'#d9d7cd',met:1});p('box',1880,430,1966,486,{z:2.4,col:BK});s(1,[1920,360,16,12],[1940,376,20,12],[1956,352,14,12],[1940,670,20,14],[1964,680,16,12],[1932,734,14,12]);r([1808,42,1990,160],[1880,408,1994,600]);
 for(let i=0;i<7;i++)p('box',1822+i*22,140,1832+i*22,156,{z:.8,col:M,met:1});
 p('box',1208,868,1378,938,{z:.1,col:'#eceeec'});for(let i=0;i<26;i++)p('box',1232+i*5,872,1232+i*5+[2.4,1.2,3,1.6][i%4],892,{z:.13,col:'#202224'});
 t(['49',1010,936,14],['52',1052,936,14],['62',1182,946,14],['MADE IN USA',1468,920,13],['COPYRIGHT AJA',1614,920,13]);
 const C=KONA_CARD(k,{s:.05,q,px:PX,L:200,H:99.3,pcb:'#06291f',fp:12.7,
  outline:[[0,-14],[2000,-14],[2000,979],[1618,979],[1618,1046],[1608,1056],[1212,1056],[1212,985],[1206,975],[1200,972],[1194,975],[1188,985],[1188,1056],[1041,1056],[1041,985],[1036,975],[1031,972],[1026,975],[1021,985],[1021,1056],[564,1056],[557,1046],[557,985],[552,975],[546,972],[541,975],[535,985],[535,1046],[528,1056],[385,1056],[375,1046],[375,979],[0,979]],
  hole:[[73,92,14]],pads:[[73,92,28,14],[42,26,12,3],...Array.from({length:32},(_,i)=>[(i<16?834:1041)+(i%8)*25.4,i%16<8?14:39.4,7.5,4])],fing:[[396.5,536.2,986,1038],[561.6,1018.8,986,1038],[1044.2,1183.9,986,1038],[1209.3,1615.7,986,1038]],parts:S.parts,smd:S.smd,silk:{text:S.txt,rect:S.rect,line:S.line,logo:[[1815,922,215]]},
  brk:{x:-22,y0:52,len:120,cut:[[8.2,355,9.4,18.4,2.4],[6.3,853,10.6,28,3.6],[4.8,554,2.6,2.6,1.29],[5.9,1126,5.4,5.4,2.69]]}});
 const {P,at,br,cd,mx,my,api}=C,Q=KONA_PART(k,P),O=KONA_PART4(k,P,Q,C),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,pl,NI,NI2,GOLD,HOLE}=P,ink=(s,h,c,w=600)=>P.flat(P.text(s,h,{color:c,w})),B=P.dk('#121315',.6);
 // header with 2 x 8 long pins
 {const g=G();at(g,1129.9,26.7,0);put(g,rb(20.4,5,2.5,.2,B,.08));for(let i=0;i<8;i++)for(const e of [-1,1])put(g,bx(.64,.64,11,GOLD),(i-3.5)*2.54,e*1.27,5.5);k.part('hdr',g,{zoom:4,press:0})}
 // black power module next to the wide chip
 {const g=G();at(g,415,85,0);put(g,rb(13.6,10.6,5.6,.3,B,.15));for(const x of [-1.8,2.9])put(g,rb(1.2,2,.8,.2,NI2,.1),x,6,0)}
 // connector or module that stands on its edge at the top right corner
 {const g=G();at(g,1884,82,0);put(g,rb(16.6,6.2,8.6,.3,B,.12));put(g,bx(14.8,3.6,.1,HOLE),0,0,8.62);for(let i=0;i<7;i++)put(g,bx(1,.3,6,NI2),(i-3)*2.2,-3.2,3.2)}
 // two coils that stand upright: a square ring with wire inside
 for(const [x,y] of [[1935,224],[1935,528]]){const g=G(),r0=G();at(g,x,y,0);r0.rotation.set(Math.PI/2,Math.PI/2,0,'YXZ');const f=P.holed(P.rr(11.6,11,2.4),[P.rr(6.4,6,1.4)],8.4,B,.3);r0.add(f);const h=G();h.rotation.z=Math.PI/2;h.add(r0);r0.rotation.set(Math.PI/2,0,0);put(g,h,-4.2,0,5.5);h.rotation.z=Math.PI/2;
  const w=cy(2.6,7.6,P.paint('#d9dee3',.35),{seg:30}),e=G();e.add(w);e.rotation.y=Math.PI/2;put(g,e,-3.6,0,5.4)}
 // two black blocks at the lower right
 for(const [x,w] of [[1852,6.4],[1938,8.6]]){const g=G();at(g,x,772,0);put(g,rb(w,10.8,w>7?7.4:4.6,.4,B,.2));put(g,bx(2.2,1.2,.6,NI2),0,5.8,.3)}
 // housings behind the end plate
 {const g=G();at(g,72,355,0);put(g,rb(14.2,31,12.6,.5,B,.2));for(const e of [-1,1])put(g,rb(6,4.6,5,.5,NI2,.2),-3.4,e*12.5,12.4)}
 {const g=G();at(g,40,853,0);put(g,rb(8,33,11,.5,B,.2));for(let i=0;i<14;i++)put(g,bx(5.2,.7,.5,NI),2.6,14.4-i*2.02,11.1);for(let i=0;i<14;i++)put(g,bx(.6,.7,10.6,NI),5.2,14.4-i*2.02,5.6)}
 // ---- end plate
 const n=(id,o,z,y,zo,d=.4)=>{const g=G();o.rotation.z=-Math.PI/2;g.add(o);put(br,g,z,my(y),d);k.part(id,g,{zoom:zo})};
 n('mon',P.dsub(15,16.4,12.4,0,1),8.2,355,3,.9);n('multi',O.lfh(),6.3,853,3.4);
 // ---- two cables, drawn short, order as on p. 20 and in AJA's drawing of the cables
 const d='#1a1b1d',ch=['1/2','3/4','5/6','7/8'];
 KLH_CABLE(k,P,Q,O,C,{x0:-60,y0:-160,px:-62,py:-92,N:[['rs422',d],['csdiout',d,'SDI Out 1','Link A'],['csdiout',d,'SDI Out 2','Link B'],['csdiin',d,'SDI In 1','Link A'],['csdiin',d,'SDI In 2','Link B'],['refin',d,'Ref In'],...ch.map(c=>['aesin',d,'AES','Ch. '+c]),...ch.map(c=>['aesout',d,'AES','Ch. '+c])]});
 {const c=G();cd.add(c);const h=Q.d9();h.position.set(P.u(-128),P.u(-88),0);c.add(h);const x0=-128;put(c,rb(13,22,8,2.6,B,.6),x0,-136,-4);c.add(Q.tube([[x0,-116,0],[x0,-120,0],[x0,-128,0]],3.6,d));
  const g=G();c.add(g);[['#12357e',-1],['#0a6a4a',0],['#a01424',1]].forEach(([col,i])=>{const o=Q.plug([],1),w=G(),x=x0+i*18;o.rotation.z=Math.PI;w.add(o);w.position.set(P.u(x),P.u(-186),0);g.add(w);c.add(Q.tube([[x0+i*3.4,-146,0],[x0+i*4,-151,0],[x,-160,0],[x,-168,0]],1.7,col))});k.part('vout',g,{zoom:6,press:0})}
 KN2_BOX(k,P,O,api.root);
 return api.root};
// K-Box. X and Y in points of AJA's photos of the front and the back (2.118 points = 1 mm)
const KN2_BOX=(k,P,O,root)=>KLH_BOX(k,P,root,{y:-17,f:2.118,cx:536,cy:52,col:'#3a4247',D:76.2,ear:[437.5,482.6]},H=>{const {line,tx,bnc,xlr,ds,rca,led,logo,put,R,G}=H,ch=['1/2','3/4','5/6','7/8'],xi=[123,173.5,225.5,277],xo=[328,379,430,481.5],xb=[564,600.5,637.5,674];
 line(95,14.5,691,91.5);xlr('k_aesin',xi.map(x=>[x,55.5]),0);xlr('k_aesout',xo.map(x=>[x,55.5]),1);ch.forEach((c,i)=>{tx(`Ch. ${c} In`,xi[i],86.5);tx(`Ch. ${c} Out`,xo[i],86.5);tx('Ch. '+c,xb[i],86.5)});tx('AES EBU',527.5,34.5);tx('Audio',527.5,40);line(513,46.8,542,47);led(92,81);
 const A=31,Z=65.5;bnc('k_aesbin',xb.map(x=>[x,A]));bnc('k_aesbout',xb.map(x=>[x,Z]));for(const x of [583,619.5,656]){tx('In',x,44);tx('Out',x,50)}
 line(692,14.5,765,91.5);bnc('k_sdiin',[[711.5,A],[749,A]]);bnc('k_sdiout',[[711.5,Z],[749,Z]]);tx('In',730,44);tx('Out',730,50);tx('SDI 1',710,86.5);tx('SDI 2',749,86.5);
 line(766,14.5,802,91.5);bnc('k_ref',[[785,A],[785,Z]]);tx('Ref Loop',784,86.5);logo(858,30,37);
 line(803,49.5,988,91.5);tx('A/V Monitor Out',858,53);bnc('k_vout',[[822,70],[858,70],[895,70]]);rca('k_rca',934,966,66);tx('Ch. 1(L)',934,86.5);tx('Ch. 2(R)',966,86.5);line(913,14.5,988,49);ds('k_rs',951,31);tx('RS-422',951,44.5);
 // back
 const fx=x=>(x-553)/2.115,fy=y=>(52-y)/2.115;for(const [a,b,id,o,c,j] of [[163,237,'k_j1',P.dsub(15,16.4,12.6,0,1),199,'J1'],[284,377,'k_j2',O.lfh(),328,'J2']]){line(a,59,b,93.5,R,fx,fy);const g=G();g.add(o);put(R,g,fx(c),fy(75.5),0);k.part(id,g,{zoom:4,press:0});tx(j,c,89.5,1.75,R,fx,fy)}
 logo(198,27.5,28.5,R,fx,fy);tx('www.aja.com',199,40.5,1.9,R,fx,fy);tx('101736',248,34,1.9,R,fx,fy)});
