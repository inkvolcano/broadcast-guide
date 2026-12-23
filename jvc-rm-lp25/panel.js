/* Front panel of the JVC RM-LP25: places from the drawing on page 7 of the instructions LST0594-001A (drawing units), light logic from
   pages 7 to 22, features of a connected GY-HD250 from page 25. Used by the working copy and by the 3D model. */
const LQ={U:9.75,X:p=>(p-545)/9.75,Y:p=>155-(p-29)/9.745,
 sq:{operate:[179,336],bars:[930,336],gamma:[320,1288],detail:[627,1288],knee:[939,1288],wpaint:[676,1708],awhite:[876,1708],bpaint:[676,1912],ablack:[876,1912],call:[178,2792],preview:[393.5,2792]},
 ov:{sc1:[150,541],sc2:[282,541],sc3:[413,541],sc4:[545,541],sc5:[676,541],shN:[142,741],sh100:[273,741],sh250:[405,741],sh500:[537,741],sh1000:[668,741],sh2000:[804,741],shV:[947,737],
  g0:[147,923],g3:[278,923],g6:[410,923],g9:[542,923],g12:[674,923],g15:[809,923],g18:[942,923],'g-3':[142,1088],'g-6':[273,1088],gA:[405,1088],gL:[537,1088],gV:[668,1088],
  bC:[149,1523],bS:[281,1523],wM:[412,1523],wP:[544,1523],wF:[676,1523],wA:[807,1523],wB:[939,1523]},
 kn:{kSpeed:[905,541,0,'#a9adb0'],kGain:[905,1086,0,'#a9adb0'],kGamma:[178,1289,1,'#a9adb0'],kDetail:[485,1289,1,'#a9adb0'],kKnee:[793,1289,1,'#a9adb0'],kWR:[177,1708,1,'#c8343a'],kWB:[485,1708,1,'#2350c4'],kBR:[177,1912,1,'#c8343a'],kBB:[485,1912,1,'#2350c4'],kPre:[178,2418,1,'#a9adb0']},
 lock:[545,336],guards:[102,257,462,627],disp:[328,2143,280,161],win:[328,2145,210,100],mode:[403,2415],tally:[286,2655,70,42],base:[788.5,2417,293,722],slot:[788.5,2417,117,612],lever:[788,2417]};
const NA={shV:1,'g-3':1,'g-6':1,gL:1,gV:1,ablack:1};          /* page 25: not available with a GY-HD250 */
const FV=['CL','16.0','11.0','8.0','5.6','4.0','2.8','2.0','OP'];  /* page 11, display examples */
const lqStart=()=>({op:0,lock:0,bars:0,sc:[0,0,0,0,0],cur:0,sh:'shN',g:'g0',gamma:0,detail:0,knee:0,blk:'',wb:'wP',wpaint:0,bpaint:0,mode:0,lev:4,pre:4,mb:0,tally:0,call:0,preview:0,rot:{}});
const autoIris=s=>s.mode==2||s.g=='gA';
/* light of a button: '' off, g green, o orange */
function lqLight(s,k){if(k=='operate')return s.op?'o':'';if(k=='preview')return s.preview?'o':'';if(!s.op)return '';if(/^sc/.test(k)){const i=+k[2];return s.cur==i?'o':s.sc[i-1]?'g':''}
 if(NA[k])return '';if(/^sh/.test(k))return s.g=='gA'?'':s.sh==k?'o':'g';if(/^g(-?\d|A)/.test(k))return s.g==k?'o':'g';if(k=='bC'||k=='bS')return s.blk==k?'o':'g';if(/^w[MPFAB]$/.test(k))return s.wb==k?'o':'g';
 if(k=='wpaint')return s.wb=='wM'?'o':/w[AB]/.test(s.wb)?(s.wpaint?'o':'g'):'';if(k=='awhite')return /w[AB]/.test(s.wb)&&!s.bars?'g':'';return s[k]?'o':'g'}
/* what the display shows: stops from the examples on page 11; empty when the camera sets the iris */
const lqDisp=s=>!s.op||autoIris(s)?'':s.mode==1?FV[Math.max(0,Math.min(8,Math.round(Math.max(1,Math.min(7,s.pre))+(s.lev-4)/2)))]:FV[s.lev];
const LQC={g:'#7fe08a',o:'#ffb04a','':'#dfe3e4'};
const SEG={0:'abcdef',1:'bc',2:'abdeg',4:'bcfg',5:'acdfg',6:'acdefg',8:'abcdefg',C:'adef',L:'def',O:'abcdef',P:'abefg','-':'g'};
function lqSeg(g,x,y,w,h,t,c){g.save();g.translate(x,y);g.transform(1,0,-.12,1,h*.06,0);const W=w/3,D=t.replace('.','').padStart(3,' '),dot=t.includes('.');for(let i=0;i<3;i++){const a=i*W+W*.2,b=a+W*.56,u=h*.17,v=h*.5,z=h*.83,q=SEG[D[i]]||'',L={a:[a,u,b,u],b:[b,u,b,v],c:[b,v,b,z],d:[a,z,b,z],e:[a,v,a,z],f:[a,u,a,v],g:[a,v,b,v]};
  for(const s in L){g.strokeStyle=q.includes(s)?c:'#1f2a22';g.lineWidth=h*.075;g.lineCap='round';const [p,r,m,n]=L[s],k=h*.05;g.beginPath();p==m?(g.moveTo(p,r+k),g.lineTo(m,n-k)):(g.moveTo(p+k,r),g.lineTo(m-k,n));g.stroke()}
  if(dot&&i==1){g.fillStyle=c;g.beginPath();g.arc(b+W*.2,z,h*.05,0,7);g.fill()}}g.restore()}
/* print and coloured fields, in drawing units */
function lqPrint(g){const rr=(x0,y0,x1,y1,r)=>{g.beginPath();g.moveTo(x0+r,y0);g.arcTo(x1,y0,x1,y1,r);g.arcTo(x1,y1,x0,y1,r);g.arcTo(x0,y1,x0,y0,r);g.arcTo(x0,y0,x1,y0,r);g.closePath()};
 const F='#4a5259',D='#24272b',fill=(c,...a)=>{g.fillStyle=c;rr(...a);g.fill()},T=(t,x,y,z=34,a='center')=>{g.font='600 '+z+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=a;g.textBaseline='middle';g.fillStyle='#eef0f0';g.fillText(t,x,y,t.length*z*.49+6)},L=(...p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
 g.fillStyle='#15171a';g.fillRect(33,29,1024,3021);
 fill(F,67,413,771,609,18);fill(F,67,628,875,812,14);fill(D,788,413,1023,812,18);g.fillStyle=F;g.fillRect(780,650,93,162);fill(F,67,816,1023,1155,14);fill(D,611,984,1023,1155,14);
 for(const a of [[67,1174,387,1378],[391,1174,699,1378],[703,1174,1023,1378],[67,1383,350,1591],[356,1383,1023,1591],[67,1596,1023,1796],[67,1801,1023,2003]])fill(F,...a,14);
 g.fillStyle=F;g.beginPath();g.moveTo(85,2022);g.arcTo(1023,2022,1023,2878,18);g.arcTo(1023,2878,526,2878,18);g.arcTo(526,2878,526,2548,18);g.arcTo(526,2548,67,2548,36);g.arcTo(67,2548,67,2022,18);g.arcTo(67,2022,1023,2022,18);g.closePath();g.fill();g.strokeStyle='#e9ecec';g.lineWidth=5;g.stroke();
 fill(F,67,2568,508,2878,18);g.stroke();
 g.beginPath();g.moveTo(85,628);g.lineTo(745,628);g.arcTo(788,628,788,585,40);g.arcTo(788,413,1023,413,18);g.arcTo(1023,413,1023,1155,18);g.arcTo(1023,1155,67,1155,18);g.arcTo(67,1155,67,628,18);g.arcTo(67,628,745,628,18);g.closePath();g.stroke();
 g.strokeStyle='#15171a';g.lineWidth=4;L([70,814],[1020,814]);
 g.fillStyle='#15171a';g.fillRect(216,612,96,32);T('PART',260,629,30);g.fillStyle=F;g.fillRect(497,2006,96,34);T('PART',546,2024,30);g.fillStyle='#15171a';g.fillRect(240,2552,92,34);T('FULL',286,2570,30);
 T('RM-LP25',1016,142,30,'right');T('REMOTE CONTROL PANEL',1010,171,30,'right');T('OPERATE',175,261);T('BARS',930,261);T('LOCK',545,261);T('PART',545,290,30);T('OFF',504,387,30);T('FULL',575,387,30);g.strokeStyle='#eef0f0';g.lineWidth=3;L([519,364],[519,372]);L([570,364],[570,372]);
 T('SCENE FILE',401,443);[150,282,413,545,676].forEach((x,i)=>T(String(i+1),x-3,490));T('SPEED',902,449);
 T('NORMAL',139,696,30);T('1/100',271,667,30);T('1/120',271,696,30);T('1/250',403,696,30);T('SHUTTER',536,656);T('1/500',536,696,30);T('1/1000',667,696,30);T('1/2000',802,696,30);T('VARIABLE',945,687,30);
 T('GAIN',539,841);['0dB','3dB','6dB','9dB','12dB','15dB','18dB'].forEach((t,i)=>T(t,[147,281,411,543,669,804,946][i],875,30));['-3dB','-6dB','ALC','LOLUX'].forEach((t,i)=>T(t,[138,270,408,533][i],1042,30));T('VARIABLE',669,1043,30);T('LEVEL',905,1006,30);
 T('LEVEL',180,1197,30);T('GAMMA',315,1197,30);T('LEVEL',480,1197,30);T('DETAIL',625,1197,30);T('KNEE POINT',788,1197,30);T('AUTO',938,1196,30);T('KNEE',938,1226,30);
 T('BLACK',201,1412);T('COMPRESS',141,1476,29);T('STRETCH',279,1476,29);T('WHITE BALANCE MODE',666,1412);T('MANUAL',412,1476,29);T('PRESET',542,1476,29);T('FAW',675,1476,29);T('AW A',806,1476,29);T('AW B',937,1474,29);
 T('WHITE PAINT',314,1621);T('R',114,1648);T('B',424,1648);T('PAINT',671,1632);T('AUTO WHITE',831,1632);T('BLACK PAINT',316,1825);T('R',115,1857);T('B',418,1857);T('PAINT',671,1837);T('AUTO BLACK',834,1837);
 T('PRESET',178,2289,30);T('LEVEL',178,2325,30);T('IRIS MODE',402,2308,30);T('FULL',404,2358,30);T('PRE-',336,2399,28);T('SET',336,2435,28);T('AUTO',407,2476,30);T('OVER',598,2078,30);T('OPEN',977,2078,30);T('AUTO',578,2386,26);T('IRIS',578,2416,26);T('LEVEL',578,2447,26);T('IRIS',985,2417,30);T('UNDER',595,2748,30);T('CLOSE',977,2758,30);T('MASTER',812,2814,29);T('BLACK',812,2843,29);T('TALLY',283,2613,30);T('CALL',176,2720);T('PREVIEW',389,2720);
 g.lineWidth=3;for(const [x0,y,x1] of [[256,1289,272],[564,1289,580],[260,1708,394],[566,1708,624],[260,1912,404],[566,1912,624],[256,2418,302]])L([x0,y],[x1,y]);L([794,1652],[794,1708],[824,1708]);L([794,1857],[794,1912],[824,1912]);L([976,1209],[1003,1209],[1003,1289],[988,1289]);L([457,2476],[501,2476],[501,2430]);
 g.fillStyle='#eef0f0';for(const p of [[[598,2100],[586,2206],[594,2206],[594,2330],[603,2330],[603,2206],[611,2206]],[[598,2728],[586,2626],[594,2626],[594,2504],[603,2504],[603,2626],[611,2626]],[[948,2105],[1010,2105],[994,2398],[966,2398]],[[967,2437],[993,2437],[979,2730]]]){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()}
 g.lineWidth=7;g.beginPath();g.arc(720,2832,28,.75*Math.PI,2.25*Math.PI);g.stroke();
 for(const k in LQ.kn){const [x,y,d]=LQ.kn[k];if(d)for(let i=0;i<11;i++){const a=(-210+i*24-0)*Math.PI/180;g.beginPath();g.arc(x+68*Math.cos(a),y+68*Math.sin(a),i==5?7:5,0,7);g.fill()}}}
