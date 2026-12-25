// AJA KONA 3 (board 102058-05) and K3-Box, 3D model. The board comes from a straight photo of a real card, made exactly straight with the edge contacts (1 mm apart), the tabs and the edges of the board. 10 points = 1 mm. The end plate and the shape of the coolers also from AJA's photo of the first version; the box from AJA's straight photo of its front.
const KN3_BUILD=k=>{const q=10,S={parts:[],smd:[],txt:[],rect:[],line:[]},L=KONA_FILL(S,0,0,1),{p,s,row,t,r}=L,BK='#0c0d0f',MT='#a9abaa';
 const brn=(x0,y0,x1,y1,v=0,z=1.6,c='#5b412c')=>{const w=x1-x0,h=y1-y0;p('box',x0,y0,x1,y1,{z:z-.05,col:c});if(v){p('box',x0,y0,x1,y0+h*.22,{z,col:MT,met:1});p('box',x0,y1-h*.22,x1,y1,{z,col:MT,met:1})}else{p('box',x0,y0,x0+w*.22,y1,{z,col:MT,met:1});p('box',x1-w*.22,y0,x1,y1,{z,col:MT,met:1})}},tan=(a,b,c,d,v=1)=>brn(a,b,c,d,v,2.2,'#8a6b3a'),dk=(a,b,c,d,v=1)=>brn(a,b,c,d,v,2,'#1d1e21');
 // black capacitor with a light stripe at one end: e = t(op), b(ottom), r(ight)
 const cap=(x0,y0,x1,y1,e='t',c='#c9ccd2',z=2.8)=>{KLH_YEL(L,x0,y0,x1,y1,{r:e=='r'?0:1,z,col:BK});const h=(y1-y0)*.22,w=(x1-x0)*.22;p('box',e=='r'?x1-w*1.6:x0,e=='b'?y1-h*1.8:y0,x1,e=='t'?y0+h:e=='b'?y1-h*.6:y1,{z:z+.04,col:c})};
 // ---- left top: sound chips, transformers
 for(const y of [18,115])p('so',192,y,278,y+80,{n:12});p('so',320,72,396,160,{n:6,d:'h'});for(const y of [15,120])p('so',432,y,482,y+75,{n:4});
 for(const y of [16,124]){p('box',518,y,572,y+70,{z:2.5,col:'#e6e3d8'});p('box',524,y-5,566,y,{z:1.4,col:MT,met:1});p('box',524,y+70,566,y+75,{z:1.4,col:MT,met:1})}
 brn(150,134,168,182,1,1.6,'#24272a');cap(195,210,262,250,'r');for(const y of [267,312,356])KLH_YEL(L,197,y,257,y+36,{z:2.8,col:'#a87014'});p('box',318,210,395,243,{z:3,col:BK});p('box',395,214,416,240,{z:1.6,col:'#c9ccc9',met:1});p('box',332,243,370,262,{z:1,col:'#17181a'});p('box',368,246,408,283,{z:2,col:'#dfe0dc'});
 p('so',316,293,392,373,{n:14,d:'h'});row(1,7,449,267,0,20,24,9);row(1,3,173,290,0,45,9,20);row(0,4,150,225,9,0,6,30);p('so',200,406,276,508,{n:8,d:'h'});for(const y of [435,475,515])for(const x of [172,190,288,306])s(x%4?1:0,[x,y,10,20]);
 s(1,[163,38,10,18],[181,38,10,18],[360,28,26,9],[360,42,26,9],[362,170,26,9],[362,188,26,9],[205,103,26,9],[290,135,10,18],[290,172,10,18],[452,210,24,10],[455,102,22,9],[497,280,9,24],[300,298,9,24],[300,372,9,24],[298,394,24,10],[498,35,10,16],[498,135,10,16],[498,158,10,16]);s(0,[338,388,22,9],[368,388,22,9],[350,405,24,11],[417,100,9,18],[417,140,9,18]);p('box',490,210,520,242,{z:1.2,col:'#1b1c1e'});
 p('qfp',486,276,620,403,{});for(const x of [404,445])row(x>420?0:1,8,x,462,0,15.8,24,8);s(1,[503,455,10,20],[520,455,10,20],[555,422,24,10]);p('so',498,474,551,566,{n:8});
 // ---- left bottom: SDI chips
 row(0,4,215,528,20,0,9,24);p('so',200,572,276,680,{n:8,d:'h'});p('so',198,700,274,808,{n:8,d:'h'});p('so',198,832,270,895,{n:4,d:'h'});p('so',198,912,270,970,{n:4,d:'h'});
 for(const [x,Y] of [[168,[571,590,612,628,646,668]],[292,[571,592,616,632,655]],[167,[703,722,740,757,773,797]],[290,[703,722,745,760,785]],[288,[822,843,866,880,905,925,946,960]],[158,[840,857,873,889,922,938,955,970]],[132,[613,642,742,772]],[124,[862,942]],[210,[822,905]],[245,[822,905]]])Y.forEach((y,i)=>s(i%3==2?0:1,[x,y,24,9]));for(const [x,y] of [[132,627],[132,757],[158,873],[158,955]])p('box',x-7,y-4.5,x+7,y+4.5,{z:.7,col:'#173c78'});
 for(const [a,b,c,d] of [[118,602,146,652],[118,732,146,782],[144,830,172,900],[144,912,172,980]])r([a,b,c,d]);
 cap(349,612,392,682,'t');s(1,[373,722,24,10],[373,748,24,10],[373,918,24,10]);brn(350,936,395,956,0,1.4,'#6e675c');p('chip',434,718,500,892,{});S.parts.pop();p('so',403,716,552,894,{n:14,d:'h'});p('box',435,784,500,850,{z:2.72,col:'#e3e5ea'});
 const reg=(x,y,a,b)=>{p('box',x,y,x+66,y+33,{z:2.3,col:BK});for(let i=0;i<5;i++)p('box',x+2+i*13.4,y-24,x+10+i*13.4,y,{z:.5,col:'#b9bcbd',met:1});p('box',x+12,y+33,x+54,y+56,{z:.6,col:'#b58a63',met:1});if(a)tan(...a);if(b)tan(...b)};
 reg(444,638,[412,624,432,678],[516,624,536,678]);s(1,[455,596,24,10]);dk(470,950,492,1005);
 // ---- middle top: clocks, reset button, diodes
 for(const [y,h] of [[18,68],[95,55],[172,56]]){p('box',598,y,668,y+h,{z:1.5,col:'#9a8676',met:1});p('box',603,y+4,663,y+h-4,{z:1.55,col:'#8d7a6c',met:1})}for(const y of [35,120,200])for(const x of [580,685,707])s(x<600?0:1,[x,y,10,20]);
 for(const y of [98,133,173])p('so',728,y,753,y+23,{n:3});p('so',796,128,822,165,{n:3});r([790,125,827,168]);p('so',860,108,947,182,{n:7});p('so',910,16,945,48,{n:3});p('box',812,16,870,50,{z:1.4,col:'#9b8f80',met:1});s(1,[840,148,10,24],[958,148,10,24],[910,192,24,10],[912,83,24,10],[770,34,10,18],[788,34,10,18],[895,32,10,18],[960,32,10,18],[978,32,10,18]);
 dk(987,100,1013,205);dk(1025,100,1053,205);cap(1075,108,1117,180,'t');s(1,[1110,202,24,9]);
 // ---- big chip with a metal lid, chips below it
 p('box',705,232,976,503,{z:.8,col:'#0d5a40'});p('box',705,232,976,503,{z:2.6,col:'#9da3a3',met:1});s(1,[775,222,24,9],[905,222,24,9],[695,282,9,24],[988,300,9,24],[986,453,9,24],[780,513,24,9],[895,513,24,9],[637,332,10,26],[573,258,28,10]);row(0,4,695,415,0,24,9,18);
 for(const y of [443,468])p('pads',586,y-9,604,y+9,{c:1,r:1});dk(623,443,645,490);r([582,432,608,480]);brn(612,539,656,557,0,1,'#26272a');brn(668,539,712,557,0,1,'#3f4348');tan(722,540,770,557,0);tan(790,540,837,557,0);dk(878,535,936,556,0);
 dk(994,612,1011,668);dk(1030,612,1047,668);for(const y of [690,765,838,898])tan(980,y,1003,y+50);for(const y of [697,718,772,793,908,929])for(const x of [1019,1041])s(y%2,[x,y,12,17]);tan(1032,836,1052,884);p('sot',1058,902,1087,927);s(0,[1072,945,26,11]);
 // ---- three voltage regulators
 reg(1095,240,[1063,230,1083,290],[1168,232,1188,290]);reg(1093,398,[1061,388,1081,445],[1166,385,1186,445]);reg(1088,585,[1056,575,1076,632],[1160,570,1180,628]);dk(1080,503,1150,527,0);s(1,[1110,361,24,10],[1102,545,24,10],[1117,675,26,11],[1072,372,20,8]);
 // ---- memory, two chips under coolers
 for(const x of [1070,1182,1592,1698])p('chip',x,700,x+97,826);for(const [x,y] of [[1638,225],[1638,402],[1748,225],[1748,402]]){p('chip',x,y,x+80,y+120);r([x-5,y-6,x+86,y+128])}
 for(let i=0;i<4;i++)p('qfp',1139+i*153,35,1272+i*153,166,{});s(1,[1182,183,24,10],[1489,183,24,10],[1668,183,24,10],[1660,202,24,10],[1767,202,24,10],[1648,367,24,10],[1702,379,24,10],[1756,367,24,10],[1812,379,24,10],[1227,520,20,8],[1227,532,20,8],[1228,652,26,11],[1228,675,26,11],[1225,847,26,11],[1632,634,20,8],[1632,653,20,8],[1632,673,26,11],[1632,848,26,11],[1741,675,26,11],[1741,848,26,11],[1787,543,24,10],[1660,543,22,9],[1700,543,22,9]);row(0,6,1622,400,0,24,8,16);for(const x of [1730,1838])row(0,3,x,262,0,24,9,18);row(0,3,1730,430,0,24,9,18);
 p('box',1258,190,1610,552,{z:2.1,col:'#6b5a2c'});p('box',1280,620,1572,914,{z:2.1,col:'#3b3c40'});
 p('box',1628,565,1695,617,{z:1.5,col:'#a99384',met:1});s(1,[1715,590,10,22],[1730,590,10,22],[1797,590,10,22]);p('so',1748,555,1788,618,{n:3});
 // ---- connector places, lights
 for(let i=0;i<7;i++)for(const y of [26,45])p('pads',1741+i*19.7,y-6,1753+i*19.7,y+6,{c:1,r:1});r([1735,13,1880,58]);for(const x of [2080,2142,2207,2272])p('sled',x-22,14,x+22,34,{part:'leds',zoom:4});
 // ---- right end: flash, control chips, power
 s(1,[1778,140,10,26],[1943,92,14,26],[2005,92,14,26]);cap(1793,98,1840,186,'b');p('so',1935,112,2006,162,{n:4,d:'h'});cap(1957,182,1995,214,'t','#5a78b0',2);
 p('box',2040,112,2102,182,{z:2.3,col:BK});p('box',2042,104,2100,112,{z:.6,col:'#b58a63',met:1});for(const x of [2044,2084])p('box',x,182,x+14,228,{z:.8,col:'#c3c6c5',met:1});p('box',2068,182,2076,196,{z:.8,col:'#c3c6c5',met:1});
 const pw=(y0,y1,l0)=>{p('box',2222,y0,2318,y1,{z:4.4,col:BK});p('box',2222,y0-6,2318,y0,{z:1.3,col:'#b58a63',met:1});for(let i=0;i<7;i++)p('box',2165,l0+i*13.4,2222,l0+6.5+i*13.4,{z:1.1,col:'#b9bcbd',met:1})};pw(232,340,240);pw(512,617,520);pw(780,882,786);
 for(const [y,c0,c1] of [[140,122,208],[410,395,485],[675,655,745]]){p('box',2116,y,2146,y+55,{z:2.4,col:'#a9abaa',met:1});cap(2274,c0,2316,c1,'t')}
 for(const y of [262,533,800]){for(const x of [2054,2094])cap(x,y+4,x+31,y+50,'t','#4d69a0',2);tan(2137,y+2,2155,y+50)}tan(2048,405,2066,458);dk(2076,405,2101,470);dk(2075,662,2101,735);dk(2060,880,2114,900,0);
 p('so',1892,300,1970,378,{n:12});p('so',1892,860,1970,938,{n:12});p('so',1876,402,1998,616,{n:24});p('qfp',1868,652,2000,785,{});s(1,[1880,337,10,26],[1989,340,10,26],[1852,520,10,26],[1852,565,10,26],[1852,628,10,26],[1852,668,10,26],[1852,705,10,26],[1882,900,10,26],[1995,877,10,24],[1995,920,10,24],[1912,632,26,10],[1950,632,26,10],[1988,632,26,10],[1993,811,10,26]);[505,545,585,622,660,700,740].forEach((y,i)=>s(i%2,[2017,y,10,26]));row(0,5,1890,811,20,0,10,26);
 t(['102058-05',2122,934,15],['FAN',597,422,12],['-',562,443,14],['+',562,468,14],['U1',290,22,9],['U3',398,300,9],['U13',477,706,9],['C128',400,594,10],['+',352,598,14],['U29',1118,308,10],['U30',1118,466,10],['U35',1118,652,10],['U36',1062,692,9],['U45',1978,298,10],['U49',2006,412,10],['U50',1862,646,10],['U51',1982,852,10],['U52',2168,352,10],['U53',2168,628,10],['U54',2168,896,10],['TP3',2056,396,10],['FB17',2085,870,10],['FB5',482,940,10],['J6',540,1032,9],['FD2',2232,918,10],['PCI',2100,8,8],['PCM VX',2150,8,8],['PCM VX1',2215,8,8],['VX2',2290,8,8]);
 const C=KONA_CARD(k,{s:.05,q,px:[0,0],L:232.5,H:98,pcb:'#0a4a42',
  outline:[[0,0],[2325,0],[2325,980],[797,980],[797,1103],[792,1108],[593,1108],[588,1103],[588,1033],[583,1026],[577,1024],[571,1026],[566,1033],[566,1103],[561,1108],[464,1108],[459,1103],[459,1002],[452,990],[438,984],[424,990],[417,1002],[417,1061],[343,1061],[343,980],[156,980],[156,1052],[25,1052],[25,980],[0,980]],
  hole:[[2289,943,17],[80,105,15]],fid:[[2235,942]],pads:[],fing:[[460,566,1055,1105],[589,796,1055,1105]],parts:S.parts,smd:S.smd,silk:{text:S.txt,rect:S.rect,line:S.line,logo:[[1743,922,231]]},
  brk:{x:-22,y0:52,len:120,cut:[[5.8,349,10.6,28,3.6]]}});
 const {P,at,br,bt,cd,mx,my,api}=C,Q=KONA_PART(k,P),O=KONA_PART4(k,P,Q,C),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,NI,NI2,GOLD,HOLE}=P,ink=(t,h,c,w=600)=>P.flat(P.text(t,h,{color:c,w}));
 // ---- coolers. pin cooler: plate with n x m flat pins
 const dm=P.dk('#08080a',.62),pins=(x,y,w,h,n,m,a,b,z=9)=>{const g=G(),N=n*m,I=new T.InstancedMesh(new T.BoxGeometry(P.u(a),P.u(b),P.u(z)),dm,N),M=new T.Matrix4;at(g,x,y,2.1);put(g,rb(w,h,2,.3,dm,.1));for(let i=0;i<N;i++){M.makeTranslation(P.u((i%n-(n-1)/2)*(w-a)/(n-1)),P.u((Math.floor(i/n)-(m-1)/2)*(h-b)/(m-1)),P.u(2+z/2));I.setMatrixAt(i,M)}g.add(I);k.part('sink',g,{zoom:5,press:0})};
 pins(1434,370,35,35.4,11,11,1.9,1.9);pins(1427,767,28.8,29,8,8,1.3,2.6);
 // big cooler with a flat middle; the fins around it are cut in blocks. Two spring pins hold it
 {const g=G(),cx=776,cy0=757,R=[[562,582],[602,622],[642,662],[680,828],[848,868],[888,908],[928,952]],Z=9.5;at(g,cx,cy0,1.6);const X=x=>(x-cx)/10,Y=y=>(cy0-y)/10,bl=(x0,y0,x1,y1,z,z0=0)=>put(g,bx((x1-x0)/10,(y1-y0)/10,z,dm),X((x0+x1)/2),Y((y0+y1)/2),z0+z/2);bl(577,562,975,952,2.4);bl(698,680,842,828,Z,2.4);R.forEach(([a,b],i)=>{if(i!=3)bl(716,a,842,b,Z,2.4);for(const x of [580,612,650,690,850,884,918,954])bl(x,a,x+17,b,Z,2.4)});
  for(const [x,y,a] of [[556,974,1],[999,541,-1]]){put(g,cy(4.2,2.4,dm,{seg:36}),X(x),Y(y),0);const l=rb(9,6,2.4,.4,dm,.1);l.rotation.z=Math.PI/4;put(g,l,X(x+a*30),Y(y-a*30),0);put(g,cy(1.6,9,P.dk('#c9cbc6',.5),{seg:20}),X(x),Y(y),2);put(g,cy(2.8,2.6,P.ink('#e8e9ec'),{seg:36}),X(x),Y(y),9.4)}k.part('sink',g,{zoom:5,press:0})}
 // coils
 for(const [x,y,w,h,l] of [[2207,152,12.4,12.4,'150'],[2205,439,12.2,12.2,'220'],[2201,707,12.2,11.8,'220'],[1888,134,8,6.8,'270']]){const g=G(),b=P.dk('#141518',.42),sm=w<9;at(g,x,y,0);put(g,rb(w,h,sm?3.6:7.4,sm?1.2:2.6,b,.4));put(g,cy(sm?2.6:4.3,.14,P.paint('#51484a',.6),{seg:50}),0,0,sm?3.6:7.4);const o=ink(l,sm?1.6:2.8,'#1a1718');o.rotation.z=Math.PI;put(g,o,0,0,sm?3.8:7.6);if(sm)put(g,bx(3,1.2,1.4,NI),0,-4.2,.7)}
 // crystal can, names on chips, sticker
 {const g=G();at(g,366,833,0);put(g,rb(4.6,11.6,3.6,2.2,k.mat('#a88a7c',{metalness:.75,roughness:.35}),.5),0,0,.4);put(g,rb(5.4,12.4,.7,2.6,NI2,.15),0,0,0)}
 ['CYV1560204TRB-','BGXC TWN0925','C 04 706007'].forEach((s,i)=>at(ink(s,1.75,'#1f2326',500),842,346+i*23,2.68));at(ink('1-1',2.6,'#32353b',500),467,817,2.8);{const o=ink('XILINX',1.1,'#a8adb2');o.rotation.z=-Math.PI/2;at(o,1972,718,1.7)}
 at(rb(16.5,6.3,.08,3.1,P.ink('#f1f0ee'),.02),1939,259,.02);at(ink('KONA 3',2.6,'#d9402e',700),1939,259,.14);
 // push button at the top edge
 {const g=G();at(g,1052,22,0);put(g,rb(7.4,5.6,5.6,.3,P.BLK,.1));const c=cy(1.7,2.4,P.BLK,{seg:28});c.rotation.x=-Math.PI/2;put(g,c,0,2.6,3);put(g,bx(1.6,.5,2,NI),0,2.4,4.6);for(const e of [-1,1])put(g,bx(.7,2,.4,NI),e*2.3,-1.4,5.6);k.part('btn',g,{zoom:4,press:0})}
 // 14 pin connector: black frame with two rows
 {const g=G(),w=16.4,h=6.8;at(g,1967,27,0);put(g,P.holed(P.rr(w,h,.3),[P.rr(w-1.4,h-1.4,.2)],6.2,P.BLK,.12));put(g,bx(w-1,h-1,1.2,P.BLK),0,0,.6);for(let i=0;i<7;i++)for(const y of [-1,1])put(g,bx(.5,.5,4.6,GOLD),(i-3)*2,y,3.4);k.part('j14',g,{zoom:4,press:0})}
 // body of the 60 pin connector, open at the top so that its contacts show
 {const g=G(),B=P.dk('#1b1c1f',.62);at(g,55,330,0);put(g,rb(4.2,38,10.6,.4,B,.12),-4.6,0,0);put(g,rb(10,31,8.2,.4,B,.12),2.4,-.8,0);for(let i=0;i<13;i++)put(g,bx(5.8,.7,.5,NI),.6,i<10?10.1-i*1.96:-10.8-(i-10)*1.2,8.35);for(const e of [-1,1])put(g,rb(5,4,4,.5,NI2,.2),1,e*17,0)}
 // blocks of the four SDI sockets on the board
 const YS=[625,730,834,938];YS.forEach(y=>{const g=G();at(g,30,y,0);put(g,rb(7.2,7.4,7.6,.3,P.dk('#3a3c42',.55),.12));const c=cy(1.9,4,GOLD,{seg:24});c.rotation.y=-Math.PI/2;put(g,c,-3.4,0,4)});
 // bent foot of the end plate with a screw
 {const g=G();at(g,40,1012,0);put(g,rb(12.6,6.4,1,.6,NI,.1),0,0,0);put(g,cy(1.9,1.4,NI2,{seg:28}),1.4,0,1);put(g,cy(1,.1,HOLE,{seg:20}),1.4,0,2.36)}
 // ---- end plate: one wide socket and four small gold ones, names stamped in the metal
 const n=(id,o,z,y,zo=3)=>{const g=G();o.rotation.z=-Math.PI/2;g.add(o);put(br,g,z,my(y),.4);k.part(id,g,{zoom:zo})},V={r:-Math.PI/2,c:'#3a3c3e'};
 n('multi',O.lfh(),5.8,349,3.4);[['sdiin1','In','1/A'],['sdiin2','In','2/B'],['sdiout1','Out','1/A'],['sdiout2','Out','2/B']].forEach(([id,a,b],i)=>{n(id,O.sdin(),4,YS[i],3);bt(a,12.9,YS[i],2.1,V);bt(b,10,YS[i],2.1,V)});
 // ---- the two cables, drawn short, order as in the drawing on p. 14
 const d='#1a1b1d';KLH_CABLE(k,P,Q,O,C,{x0:-165,y0:-160,px:-120,py:-92,N:[['rs422',d],['vout',d,'Y/G','CVBS'],['vout',d,'Pb/B/Y'],['vout',d,'Pr/R/C'],['refin',d,'Ref In'],...['1/2','3/4','5/6','7/8'].map(c=>['aesout',d,'AES Ch',c+' Out']),...['1/2','3/4','5/6','7/8'].map(c=>['aesin',d,'AES Ch',c+' In'])]});
 {const g=G();cd.add(g);['SDI Out 1/A','SDI Out 2/B','SDI In 1/A','SDI In 2/B'].forEach((s,i)=>{const x=142+i*17,w=s.split(/ (?=\d)/),o=Q.plug(w,1),h=G();o.rotation.z=Math.PI;h.add(o);h.position.set(P.u(x),P.u(-164),0);g.add(h);const m=G(),up=(a,y)=>{const e=G();e.add(a);e.rotation.x=-Math.PI/2;e.position.y=P.u(y);m.add(e)};up(rg(2.9,2.2,7,GOLD),9);const kn=G();kn.add(cy(3.6,9,NI,{seg:32}));for(let j=0;j<20;j++){const a=j*Math.PI/10,b=bx(.5,.4,7,NI2);b.rotation.z=a+Math.PI/2;put(kn,b,3.65*Math.cos(a),3.65*Math.sin(a),4.5)}up(kn,0);up(cy(2.6,7,P.dk('#141516',.72),{seg:28}),-7);m.position.set(P.u(x),P.u(-78),0);g.add(m);g.add(Q.tube([[x,-85,0],[x,-100,0],[x+(i-1.5)*1.5,-118,1],[x,-136,0],[x,-147,0]],1.35,d))});k.part('sdicab',g,{zoom:7,press:0})}
 KN3_BOX(k,P,api.root);
 return api.root};
// K3-Box front. X in points of AJA's photo, four times enlarged (7.23 points = 1 mm)
const KN3_BOX=(k,P,root)=>KLH_BOX(k,P,root,{y:-16.4,f:7.23,cx:1800,cy:172,col:'#393b3b',ear:[437.5,482.6]},H=>{const {line,tx,bnc,xlr,ds,rca,led,logo}=H;
 const xi=[391,567,742,919],xo=[1095,1271,1447,1622],xb=[1912,2037,2161,2286],Y0=99,Y1=213;xlr('k_aesin',xi.map(x=>[x,182]),0);xlr('k_aesout',xo.map(x=>[x,184]),1);line(298,40,2343,306);['1/2','3/4','5/6','7/8'].forEach((c,i)=>{tx(`Ch. ${c} In`,xi[i],289);tx(`Ch. ${c} Out`,xo[i],289);tx('Ch. '+c,xb[i],290)});
 bnc('k_aesbin',xb.map(x=>[x,Y0]));bnc('k_aesbout',xb.map(x=>[x,Y1]));tx('AES/EBU',1790,115);tx('Audio',1790,135);for(const x of [1976,2099,2224,2472]){tx('In',x,147);tx('Out',x,169)}
 line(2348,42,2593,306);bnc('k_sdiin',[[2410,Y0],[2534,Y0]]);bnc('k_sdiout',[[2410,Y1],[2534,Y1]]);tx('SDI 1/A',2406,291);tx('SDI 2/B',2531,291);
 line(2598,42,2718,306);bnc('k_ref',[[2661,98],[2661,Y1]]);tx('Ref Loop',2655,291);logo(2910,74,36);line(2722,116,3096,306);tx('Video Monitor Out',2907,132);bnc('k_vout',[[2784,228],[2911,228],[3036,228]]);['Y/G/CVBS','Pb/B/Y','Pr/R/C'].forEach((s,i)=>tx(s,[2780,2906,3031][i],156));
 line(3101,42,3349,173);ds('k_rs',3220,99);tx('RS-422',3222,156);line(3101,175,3349,306);rca('k_rca',3166,3276,222);tx('Ch. 1(L)',3168,284);tx('Ch. 2(R)',3276,284);led(278,268)});
