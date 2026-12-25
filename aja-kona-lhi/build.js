// AJA KONA LHi and KLHi-Box, 3D model. The card comes from AJA's photo at an angle, turned back to a straight view on the scale of the KONA LHe Plus photo, because both boards share the same places for their contacts, screw holes and many parts (6.36 points = 1 mm); the end plate and the box from AJA's straight photos.
const KLHI_BUILD=k=>{const q=6.36,S={parts:[],smd:[],txt:[],rect:[],line:[]},PX=[430,45],L=KONA_FILL(S,0,0,1),{p,s,row,t,r}=L,J=[];
 const brn=(x0,y0,x1,y1,v=0,z=1.6)=>{const w=x1-x0,h=y1-y0,m='#a9abaa';p('box',x0,y0,x1,y1,{z:z-.05,col:'#5b412c'});if(v){p('box',x0,y0,x1,y0+h*.24,{z,col:m,met:1});p('box',x0,y1-h*.24,x1,y1,{z,col:m,met:1})}else{p('box',x0,y0,x0+w*.24,y1,{z,col:m,met:1});p('box',x1-w*.24,y0,x1,y1,{z,col:m,met:1})}};
 const yel=(a,b,c,d,o)=>KLH_YEL(L,a,b,c,d,o);
 const xt=(a,b,c,d)=>{p('box',a,b,c,d,{z:1.1,col:'#4a3d2c'});p('box',a+3,b+3,c-3,d-3,{z:1.7,col:'#6b6863',met:1});for(const x of [a+2,(a+c)/2-4,c-10])for(const y of [b-3,d-1])p('box',x,y,x+8,y+4,{z:.5,col:'#a9abaa',met:1})};
 // ---- left top
 brn(532,62,552,74,0,1.4);brn(530,84,552,102,0,2);s(1,[560,90,8,18],[519,70,7,14]);const blk=(a,b,c,d,o)=>KLH_YEL(L,a,b,c,d,{col:'#0a0b0c',...o});
 p('so',580,67,634,95,{n:14});p('so',655,67,687,95,{n:8});p('so',748,86,812,112,{n:12});p('so',816,86,872,112,{n:12});p('so',883,86,915,112,{n:7});for(const y of [70,106])brn(921,y,933,y+22,1,1.2);brn(680,96,692,106,0,1);
 row(1,4,730,82,0,12,14,7);row(1,3,728,70,16,0,10,8);row(0,5,820,68,12,0,8,7);row(1,3,890,64,14,0,9,8);row(0,4,884,128,10,0,7,8);
 p('so',524,130,558,158,{n:8});p('so',606,130,638,154,{n:4});row(0,5,574,120,0,9,16,5);row(1,4,594,126,0,9,6,6);row(1,4,646,122,0,9,6,6);s(0,[541,172,10,10]);
 p('so',544,192,568,222,{n:7,d:'h'});p('sot',556,236,568,248);row(1,7,592,170,0,11,10,6);row(0,6,606,186,0,8,12,5);row(1,6,632,172,0,9,9,5);row(0,8,642,176,0,9,6,6);row(0,5,583,240,0,9,8,5);s(1,[612,262,16,8]);
 p('qfp',665,146,751,238,{});r([657,143,756,247]);for(const [y,e] of [[255,1],[284,1],[313,1]])yel(522,y,557,y+24,{e:0,z:2.8});p('so',582,285,610,317,{n:7,d:'h'});row(1,4,634,268,0,11,14,6);row(0,4,650,268,0,11,8,6);s(1,[646,322,14,7],[610,328,14,8],[626,345,18,8]);s(0,[655,350,16,6]);
 p('qfp',666,267,730,330,{});r([659,264,736,339]);p('so',767,266,792,322,{n:6,d:'h'});p('so',578,340,602,372,{n:4,d:'h'});row(1,3,560,382,14,0,10,6);row(0,3,592,382,12,0,8,6);s(1,[620,386,12,6]);for(const y of [145,170,196,216])brn(801,y,831,y+14,0,2.4);
 p('so',842,150,872,174,{n:4});p('so',842,200,872,224,{n:4});p('so',884,172,916,198,{n:4});brn(922,169,946,178);brn(922,194,946,203);row(1,5,888,146,13,0,10,6);row(0,5,888,157,13,0,10,5);row(0,5,888,214,13,0,10,5);row(1,5,888,226,13,0,10,6);
 p('hdr',857,248,960,286,{n:7,part:'jtag',zoom:4});p('so',898,304,922,353,{n:12,d:'h'});p('so',810,374,834,398,{n:4,d:'h'});blk(806,414,828,438,{r:1,z:2});blk(806,604,830,628,{r:1,z:2});s(0,[812,543,14,8],[836,570,10,5],[836,580,10,5]);
 // ---- middle top
 p('so',951,62,984,96,{n:8,d:'h'});row(0,3,1000,75,12,0,8,14);row(0,4,1016,104,10,0,7,8);p('so',1058,86,1076,97,{n:3});s(1,[1065,70,16,7],[1065,118,18,8]);row(0,4,1024,86,10,0,7,8);p('qfp',979,138,1045,202,{});r([973,134,1050,211]);row(1,4,1064,140,0,11,14,6);row(0,4,952,98,0,10,8,6);
 blk(1108,136,1136,186,{r:1,z:4.2});blk(1141,136,1162,188,{r:1,z:2.9});brn(1112,112,1136,124);p('so',1200,106,1228,170,{n:7,d:'h'});row(0,4,1180,100,0,13,12,6);row(0,3,1180,150,0,14,12,6);s(0,[1202,92,12,8],[1224,92,12,8],[1224,182,12,8]);
 for(const y of [100,158]){p('so',1265,y,1296,y+26,{n:4});row(0,4,1252,y-6,0,9,14,5);row(0,2,1316,y,0,14,10,6);p('box',1332,y-12,1356,y+37,{z:3.4,col:'#c9c7c3'});xt(1372,y-2,1414,y+28)}xt(1438,98,1481,128);xt(1438,154,1481,184);
 for(const x of [1070,1134]){p('sot',x,222,x+24,270);row(1,5,x-10,228,0,8.5,14,4);p('box',x+26,234,x+38,259,{z:.9,col:'#a9abaa',met:1});brn(x,208,x+24,219);brn(x,273,x+24,284)}
 p('so',984,266,1006,284,{n:4});row(0,4,984,218,18,0,12,7);row(0,4,1034,226,0,10,10,5);row(0,3,1034,266,0,9,10,5);
 for(const x of [1200,1235,1270])brn(x,281,x+26,293);for(const x of [1303,1345,1383,1421])p('sled',x-15,50,x+15,63,{part:'leds',zoom:4});row(0,4,1300,74,40,0,16,6);
 row(1,16,1014,303,5,0,3,7);row(1,16,1014,347,5,0,3,7);r([970,302,1134,349]);for(const x of [1019,1036,1052,1067,1083])p('pads',x-3,323,x+3,329,{c:1,r:1});p('pads',1117,319,1130,332,{c:1,r:1});xt(864,370,906,400);
 p('qfp',1168,330,1226,390,{});p('box',1177,341,1219,383,{z:1.9,col:'#e6e7e4'});p('so',1248,336,1314,382,{n:9});p('box',1263,340,1303,380,{z:2,col:'#e6e7e4'});row(1,3,1322,350,0,13,8,8);s(0,[1174,302,18,10],[1234,303,30,7]);r([1140,318,1240,402]);
 // ---- three power chips with round coils
 for(const y of [258,360,465]){p('so',1362,y-20,1398,y+21,{n:8,d:'h'});brn(1336,y,1348,y+25,1,1.3);brn(1414,y,1426,y+25,1,1.3);brn(1352,y+34,1376,y+43);brn(1386,y+34,1410,y+43);row(1,4,1342,y-26,0,7,10,5);row(1,3,1420,y-24,0,8,10,6);s(1,[1362,y-28,12,6],[1398,y-28,12,6]);s(0,[1444,y-30,14,12]);J.push([1458,y+10])}
 // ---- left bottom: two HDMI chips and two SDI chips
 p('qfp',643,370,769,495,{});r([635,360,782,508]);p('qfp',689,545,779,625,{});r([680,530,790,638]);
 for(const [i,y] of [[0,558],[1,636]]){p('qfn',560,y-14,583,y+14);s(1,[600,y-2,16,16]);row(1,3,562,y+20,14,0,10,6);row(0,3,540,y-12,0,12,10,6);s(1,[572,y-24,14,8])}s(1,[632,602,14,8],[646,602,12,8],[632,614,14,8],[586,606,8,14],[606,602,12,10]);row(1,4,612,626,0,9,10,6);row(0,4,626,626,0,9,10,6);
 s(1,[672,518,18,8]);row(1,3,660,531,0,9,12,6);row(0,3,672,531,0,9,8,6);row(1,6,668,552,0,13,14,6);p('sot',658,638,678,652);s(1,[646,646,8,14],[740,686,26,10]);
 // ---- right bottom: memory, power
 r([1136,431,1200,518],[1136,539,1200,626]);row(0,4,1206,436,0,18,8,7);row(0,4,1206,544,0,18,8,7);p('chip',1140,436,1193,514);p('chip',1140,544,1193,622);p('chip',1084,544,1132,622);for(const x of [963,1038,1101])blk(x,641,x+24,658,{z:2});brn(1194,636,1204,661,1,1.2);
 p('sot',1252,440,1292,464);row(1,5,1256,471,8,0,4,12);p('box',1258,424,1284,440,{z:.9,col:'#a9abaa',met:1});brn(1233,440,1246,462,1);brn(1298,440,1309,462,1);blk(1257,486,1281,503,{z:2.4});
 yel(1222,522,1249,567,{r:1,z:5.6});yel(1263,522,1290,567,{r:1,z:5.6});yel(1222,596,1249,641,{r:1,z:5.6});blk(1263,596,1290,641,{r:1,z:4.2});s(1,[1306,552,8,12],[1306,572,8,16]);
 p('box',1322,543,1384,608,{z:5.8,col:'#45413f'});for(const y of [534,608])p('box',1338,y,1368,y+9,{z:1.6,col:'#a9abaa',met:1});blk(1330,626,1378,652,{z:4});blk(1388,600,1418,622,{z:2.8});p('so',1436,560,1466,592,{n:8,d:'h'});brn(1434,534,1458,543);s(1,[1482,560,7,18],[1464,601,16,7]);
 p('box',818,662,922,690,{z:.08,col:'#e6e7e4'});
 // printed names that can be read in the photo
 t(['LHi',1180,200,13],['PWR GOOD',1296,77,6],['TP3',806,554,6],['TP2',610,592,6]);
 const C=KONA_CARD(k,{s:.05,q,px:PX,L:167.8,H:98,pcb:'#0b4424',
  outline:[[430,45],[1497,45],[1497,668],[937,668],[937,746],[933,750],[808,750],[804,746],[804,702],[801,698],[797,696],[793,698],[790,702],[790,746],[786,750],[726,750],[722,746],[722,682],[718,675],[708,671],[699,675],[695,682],[695,720],[648,720],[648,668],[530,668],[530,720],[430,720]],
  hole:[[1476,71,9],[1479,648,9]],pads:[],fing:[[722,790,716,748],[804,936,716,748]],parts:S.parts,smd:S.smd,silk:{text:S.txt,rect:S.rect,line:S.line,logo:[[1218,62,104]]},
  brk:{x:416,y0:78,len:120,cut:[[5.8,268,10.6,28,3.6],[5.9,434,11.2,3.2,.8],[5.9,490,11.2,3.2,.8]]}});
 const {P,at,br,bt,cd,mx,my,api}=C,Q=KONA_PART(k,P),O=KONA_PART4(k,P,Q,C),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,NI,NI2,GOLD,HOLE}=P,ink=(t,h,c,w=600)=>P.flat(P.text(t,h,{color:c,w}));
 // round coils 4R7, flat coil 3R3, labels
 for(const [x,y] of J){const g=G(),b=P.dk('#1c1d20',.55);put(g,cy(7.6/2,5.6,b,{seg:48}));put(g,rb(8,8,1,2.2,b,.2));for(const e of [-1,1])put(g,rb(2.8,2,1.2,.2,NI,.1),0,e*4.3,0);const n=ink('4R7',1.7,'#6f7277');n.rotation.z=Math.PI/2;put(g,n,0,0,5.65);at(g,x,y)}
 {const n=ink('3R3',2.4,'#2b2928');n.rotation.z=Math.PI/2;at(n,1353,576,5.85)}
 // body of the 60 pin connector with its bracket, nuts and long contacts
 {const g=G(),B=P.dk('#1f2023',.62);at(g,456,268,0);put(g,rb(12.6,38,10.6,.6,B,.15),.2,0,0);put(g,rb(8.4,19,11,.5,B,.1),1.6,0,0);for(let i=0;i<15;i++)put(g,bx(5.6,.5,.4,NI2),.9,(i-7)*1.27,11.1);for(const e of [-1,1]){const a=rb(3.4,1.6,1.2,.3,NI,.1);a.rotation.z=e*-.35;put(g,a,.6,e*16.6,10.6);put(g,cy(1.4,1.2,NI,{seg:20}),-2.4,e*16.2,10.6)}}
 // clamp at the top corner: strip of the end plate on the board, with a screw on a bare copper field
 {const g=G();at(rg&&bx(16,8.2,.08,GOLD),461,116,.04);at(g,454,116,0);put(g,rb(13,6.6,.9,1.4,NI,.1),0,0,.1);const w=cy(2.5,1.4,NI,{seg:32});put(g,w,2.4,0,1);put(g,bx(3.4,.6,.1,HOLE),2.4,0,2.42);put(g,bx(.6,3.4,.1,HOLE),2.4,0,2.42)}
 // BNC bodies behind the end plate: tube with a round end
 [568,670].forEach(y=>{const g=G();at(g,430,y,5.6-1.6);const o=G();o.rotation.y=Math.PI/2;g.add(o);put(o,cy(4.9,10.4,NI,{seg:44}),0,0,-3);const d=k.mesh(new T.SphereGeometry(P.u(4.9),40,20,0,Math.PI*2,0,Math.PI/2),NI);d.rotation.x=Math.PI/2;put(o,d,0,0,7.4);for(const e of [-1,1])put(g,cy(1.1,2,NI2,{seg:18}),10.6,e*3.8,-4)});
 at(rb(124/q,48/q,14,.2,P.dk('#121315',.6),.1),1248,248);
 // button that points to the top edge
 {const g=G();at(g,1115,86,0);put(g,rb(6.6,6.4,6.4,.3,P.BLK,.1),0,.2,0);const c=cy(1.7,2.4,P.BLK,{seg:28});c.rotation.x=-Math.PI/2;put(g,c,0,3.4,3.4);for(const e of [-1,1]){put(g,bx(.6,6.6,6.4,NI),e*3.5,.1,3.2);put(g,cy(1,.6,NI,{seg:18}),e*3.7,-3.8,0)}k.part('btn',g,{zoom:4,press:0})}
 // fan in a silver frame, two spring screws and the wires
 {const g=G(),gm=k.mat('#77746f',{metalness:.65,roughness:.45}),al=k.mat('#8f9191',{metalness:.7,roughness:.4}),B=P.dk('#1e1f23',.62);at(g,971,510,0);put(g,P.holed(P.rr(36.6,35,1.6),[P.rr(35.2,33.6,1)],8.9,al,.15),0,0,.6);put(g,rb(35.4,33.8,2,1,al,.1),0,0,.6);
  put(g,KONA_FAN(k,P,{w:35.4,h:33.8,z:7.6,R:14.2,hub:7.8,n:13,col:B,rim:B,lab:l=>{put(l,P.flat(cy(7.7,.05,k.mat('#0f8a34',{roughness:.6}),{seg:60})),0,0,0);const o=G();o.rotation.z=Math.PI;put(l,o,0,0,.06);put(o,P.flat(bx(13.4,.22,.03,P.ink('#101113'))),0,1.6,0);for(const [t,y,h] of [['ADDA',4,1.7],['DC 5V',-1.1,1.1]])put(o,ink(t,h,'#101113'),0,y,0)}}),0,0,2.6);
  for(const x of [-1,1])for(const y of [-1,1])put(g,P.screw(2.5,1),x*15.6,y*14.8,10.2);
  for(const [x,y] of [[1034,429],[841,627]]){const X=(x-971)/q,Y=(510-y)/q;put(g,rb(6,6,4,1.6,al,.3),X,Y,5);put(g,KONA_POST(k,P,14),X,Y,8);put(g,cy(1.6,5,GOLD,{seg:20}),X,Y,0)}
  k.part('fan',g,{zoom:5,press:0})}
 // two small upright boards with the HDMI sockets
 for(const y of [434,490]){const g=G(),b=P.holed(P.rr(26.6,14.6,.6),[],1.2,P.paint('#174a18',.5),.05);at(g,516,y+18,0);b.rotation.x=Math.PI/2;put(g,b,0,.6,7.4);put(g,rb(7.6,3.2,11,.4,NI,.15),-10.6,2.4,.4);for(let i=0;i<8;i++)put(g,bx(.5,2,.4,NI2),-4+i*1.2,-1.4,.2)}
 {const g=G();at(g,1167,647,0);put(g,rb(5.4,3.4,4.6,.3,P.BLK,.1),0,0,0);put(g,rb(5.4,.8,7,.2,P.BLK,.05),0,1.6,0);for(const [c,e] of [['#b3202c',0],['#1b1c1e',1]])cd.add(Q.tube([[mx(1082),my(600),6],[mx(1084+e*4),my(622+e*6),6],[mx(1096),my(632+e*7),5],[mx(1120),my(633+e*5),5.8],[mx(1162),my(652-e*8),6.4]],.6,c))}
 // ---- end plate
 const n=(id,o,z,y,zo=3)=>{const g=G();o.rotation.z=-Math.PI/2;g.add(o);put(br,g,z,my(y),.4);k.part(id,g,{zoom:zo})},V={r:-Math.PI/2};
 n('multi',O.lfh(),5.8,268,3.4);{const g=G();for(const [i,y] of [[2,434],[3,490]]){put(g,O.mhdmi(),5.9,my(y),.4);bt('J'+i,14,y-24,2.4,V)}br.add(g);k.part('hdmi',g,{zoom:3})}[['sdiin',568],['sdiout',670]].forEach(([id,y],i)=>{n(id,P.bnc(14),5.6,y,3);bt('J'+(i+4),14,y-38,2.4,V)});bt('J1',14,268,2.4,V);
 KLH_CABLE(k,P,Q,O,C,{x0:-140,y0:-160,px:-124,py:-92,ref:'Ref In|or LTC'});
 // ---- KLHi-Box. Points of the picture in the manual, p. 11; right half: x + 1500, y - 402
 KLH_BOX(k,P,api.root,{y:-16.4,f:5.886,cx:1500,cy:182,col:'#33353a'},H=>{const {X,Y,F,R:RR,G,line,tx,bnc,xlr,ds,rca,led,logo,part}=H,R=x=>x+1500;
  line(270,69,858,287);tx('Analog Audio',781,97);xlr('k_ain',[[350,191],[495,191]]);xlr('k_aout',[[639,191],[783,191]],1);[['Ch. 1 In',347],['Ch. 2  In',491],['Ch. 1 Out',635],['Ch. 2 Out',779]].forEach(([s,x])=>tx(s,x,271));led(258,263);
  line(908,69,1375,287);tx('AES/EBU',1202,97);tx('Audio',1202,114);xlr('k_aesin',[[985,191]]);xlr('k_aesout',[[1129,191]],1);bnc('k_aesb',[[1301,121],[1299,215]]);[['Ch. 1/2 In',983],['Ch. 1/2 Out',1126],['Ch. 1/2',1297]].forEach(([s,x])=>tx(s,x,271));tx('In',1351,154);tx('Out',1349,173);
  logo(R(208),96,37);line(1426,151,R(286),287);tx('HDMI',R(109),163);tx('In',R(32),175);tx('Out',R(194),175);{const g=G();for(const x of [32,194])H.put(g,P.hdmi(),X(R(x)),Y(243),0);F.add(g);part('k_hdmi',g)}
  line(R(311),151,R(586),287);tx('SDI',R(445),163);tx('In',R(384),175);tx('Out',R(504),175);bnc('k_sdiin',[[R(385),234]]);bnc('k_sdiout',[[R(508),234]]);
  line(R(647),70,R(749),287);bnc('k_ref',[[R(703),121],[R(702),217]]);tx('Ref Loop',R(698),274);
  line(R(751),70,R(1060),287);bnc('k_vin',[[R(807),121],[R(910),121],[R(1012),121]]);bnc('k_vout',[[R(807),217],[R(908),217],[R(1010),217]]);[['Y/CVBS',800],['Pb/Y',901],['Pr/C',1005]].forEach(([s,x])=>tx(s,R(x),267));for(const x of [854,956]){tx('In',R(x),154);tx('Out',R(x),173)}
  line(R(1063),70,R(1266),176);ds('k_rs',R(1163),126);tx('RS-422',R(1161),163);line(R(1063),180,R(1266),287);rca('k_rca',R(1118),R(1207),222);tx('Ch. 1(L)',R(1118),267);tx('Ch. 2(R)',R(1208),267);
  // rear, from AJA's small photo (2.07 points = 1 mm)
  const rx=x=>(x-920)/2.07,ry=y=>(1489-y)/2.07;line(617,1464,941,1532,RR,rx,ry);logo(515,1468,36,RR,rx,ry);tx('CONNECT TO HOST',662,1472,1.9,RR,rx,ry);tx('KLHi-Box',577,1470,1.9,RR,rx,ry);tx('www.aja.com',515,1480,1.9,RR,rx,ry);
  {const g=O.lfh();H.put(RR,g,rx(664),ry(1507),0);part('r_host',g)}{const g=G();for(const x of [743,788])H.put(g,P.bnc(15.5),rx(x),ry(1512),0);RR.add(g);part('r_sdi',g)}{const g=G();for(const x of [858,917])H.put(g,P.hdmi(),rx(x),ry(1514),0);RR.add(g);part('r_hdmi',g)}
  tx('SDI',766,1489,1.8,RR,rx,ry);tx('Out',743,1492,1.8,RR,rx,ry);tx('In',788,1492,1.8,RR,rx,ry);tx('HDMI',888,1489,1.8,RR,rx,ry);tx('Out',858,1492,1.8,RR,rx,ry);tx('In',917,1492,1.8,RR,rx,ry)});
 return api.root};
