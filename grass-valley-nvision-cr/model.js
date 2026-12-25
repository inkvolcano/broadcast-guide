/* 3D models of the NVISION CR compact routers, remote panel modules and control panels. 1 unit = 30 mm.
   Every place is measured in the photos of the manual (PDF pages 93 to 104). Each device below gives the left edge, the width in picture points of the 483 mm rack front, and the top edge of its photo. Depth: data sheet. */
const CR_DEV=(()=>{const L=[537,594,650,708,764,821,878,935],R=[1138,1195,1252,1308,1365,1422,1479,1535],L2=[550,606,663,718,775,830,885,940],R2=[1138,1195,1250,1307,1362,1417,1472,1527],n=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),row=(id,y,x,a,o={})=>({id,y,x,a,...o});
return{
d16:{ru:1,name:'CR1616-SD',sub:'Digital Video Router',v:[25,1640,205],ps:[160,256,322],ctrl:[209,284],eth:[284,300],gnd:[371,280,338],ref:[440,253,325],eN:'10/100 BT',
 b:[row('r-in',253,L,1),row('r-in',253,R,9),row('r-out',325,L,1),row('r-out',325,R,9)],t:[['IN',1036,250],['OUT',1034,323]],line:[515,1555,289]},
d32:{ru:2,name:'CR3232-HD',sub:'Digital Video Router',v:[50,1600,382],ps:[185,439,520],ctrl:[233,466],eth:[303,476],gnd:[150,590,645],ref:[458,432,501],eN:'10/100 BT',
 b:[row('r-in',434,L2,1),row('r-in',434,R2,9),row('r-in',501,L2,17),row('r-in',501,R2,25),row('r-out',572,L2,1),row('r-out',572,R2,9),row('r-out',640,L2,17),row('r-out',640,R2,25)],t:[['IN',1036,465],['OUT',1034,605]],line:[520,1545,537]},
av16:{ru:1,name:'CR1616-AV',v:[15,1617,12],ps:[152,50,120],ctrl:[204,84],eth:[274,92],gnd:[360,75,120],ref:[458,50,120],eN:'ETHERNET',blk:[[527,24,750,146],[1298,24,1545,146]],
 b:[[50,0],[120,4]].flatMap(([y,o])=>[row('r-out',y,[552,607,663,718],1+o,{w:1}),row('r-in',y,[775,830,885,940],1+o),row('r-in',y,[1105,1160,1216,1270],9+o),row('r-out',y,[1325,1382,1437,1493],9+o,{w:1})]),t:[['OUTPUTS',636,85,1],['INPUTS',1022,85],['OUTPUTS',1408,85,1]]},
av32:{ru:2,name:'CR3232-AV',v:[17,1617,190],ps:[153,238,322],ctrl:[205,260],eth:[275,272],gnd:[190,390,437],ref:[430,228,298],eN:'ETHERNET',blk:[[495,205,718,466],[1298,205,1522,466]],
 b:[[230,0],[298,4],[372,8],[440,12]].flatMap(([y,o])=>[row('r-out',y,[525,580,635,690],1+o,{w:1}),row('r-in',y,[745,800,855,910],1+o),row('r-in',y,[1107,1163,1218,1273],17+o),row('r-out',y,[1325,1382,1437,1493],17+o,{w:1})]),t:[['OUTPUTS',605,335,1],['INPUTS',1006,335],['OUTPUTS',1410,335,1]]},
aa16:{ru:1,name:'CR1616-AA',dep:57,v:[15,1617,515],ps:[150,548,618],ctrl:[203,582],eth:[270,565],gnd:[432,547,595],ref:[330,550,618],eN:'ETHERNET',blk:[[457,588,912,642],[1067,588,1522,642]],fan:[992,583],
 d:[['r-din',550,[598,790,1175,1367]],['r-dout',618,[598,790,1175,1367]]],lb:[[584,['1-8','9-16','17-24','25-32']]],t:[['INPUTS',497,574],['INPUTS',1467,574],['OUTPUTS',491,632,1],['OUTPUTS',1473,632,1]]},
aa32:{ru:2,name:'CR3232-AA',dep:57,v:[28,1594,695],ps:[158,745,828],ctrl:[210,768],eth:[280,772],gnd:[427,732,783],ref:[340,735,803],eN:'ETHERNET',blk:[[465,712,915,769],[1070,712,1522,769],[465,915,915,972],[1070,915,1522,972]],fan:[992,842],
 d:[['r-dout',737,[602,795,1172,1367]],['r-din',802,[602,795,1172,1367]],['r-din',883,[602,795,1172,1367]],['r-dout',948,[602,795,1172,1367]]],lb:[[769,['1-8','9-16','33-40','41-48']],[915,['17-24','25-32','49-56','57-64']]],t:[['OUTPUTS',498,759,1],['OUTPUTS',1473,759,1],['INPUTS',503,818],['INPUTS',1467,818],['INPUTS',503,868],['INPUTS',1467,868],['OUTPUTS',498,926,1],['OUTPUTS',1473,926,1]]},
pr16:{ru:1,name:'CR16-PR',v:[30,1590,1025],ps:[162,1065,1135],ctrl:[213,1097],eth:[282,1110],gnd:[368,1088,1138],eN:'10/100 BT',pt:[[1085,0,0,1123]],t:[['PORTS',1010,1120]],line:[522,1503,1135]},
pr32:{ru:2,name:'CR32-PR',v:[25,1595,1214],ps:[157,1262,1345],ctrl:[209,1285],eth:[278,1297],gnd:[190,1415,1462],eN:'ETHERNET',pt:[[1273,0,-5,1318],[1455,16,-5,1414]],t:[['PORTS',1008,1360]],line:[520,1500,1330],line2:[520,1500,1392]},
cqx:{ru:1,name:'CR1602-3Gig-CQX',sub:'Clean and Quiet Switch',cq:1,v:[30,1642,728],ps:[140,770,843],ctrl:[195,806],eth:[270,822],gnd:[333,762,815],ref:[465,770,843],eN:'ETHERNET',
 b:[row('r-in',770,[565,623,682,740,798,857,915,975],1),row('r-byp',770,[1031,1090],1,{pre:'BYP '}),row('r-in',770,[1147,1205,1265,1323,1382,1440,1500,1557],9),row('r-cqx',843,[1147,1205],1),row('r-aux',843,[1265,1323,1382,1440,1500,1557],1)],gpi:[955,843],t:[['IN',520,770],['OUT',1085,840],['CQX',1176,808,2],['AUX',1411,808,2],['GPI-O',955,814,2]]},
rp16:{ru:1,name:'RP16',sub:'Remote Panel Module',rp:1,v:[12,1468,1394],ps:[133,1426,1489],ctrl:[182,1458],eth:[245,1467],gnd:[456,1444,1490],eN:'10/100 BT',cfg:[708,1432]},
rp32:{ru:2,name:'RP32',sub:'Remote Panel Module',rp:1,v:[18,1457,1560],ps:[140,1604,1678],ctrl:[187,1625],eth:[251,1635],gnd:[172,1740,1783],eN:'10/100 BT',cfg:[710,1598]},
c16:{ru:1,panel:'CP1616',v:[48,1549,35],b0:222,dx:61.7,src:[79],dst:[141],dlk:[1364,79],plk:[1425,79],fn:[[1241,141],[1303,141],[1364,141],[1425,141]],led:[1490,63,89],scr:[[135,112],[1513,115]],logo:[1267,72],nm:[1270,97],lab:[[158,75],[168,141]]},
c32:{ru:2,panel:'CP3232',v:[63,1352,68],b0:215,dx:53.9,src:[110,163],dst:[226,280],dlk:[1214,110],plk:[1267,110],fn:[[1106,163],[1160,163],[1214,163],[1267,163]],un:[[1214,226],[1267,226],[1106,280],[1160,280],[1214,280],[1267,280]],led:[1325,92,113],scr:[[138,198],[1345,198]],logo:[1128,98],nm:[1131,120],lab:[[160,136],[168,253]]},
ccq:{ru:1,panel:'CP1602-CQX',cq:1,v:[30,1590,213],b0:212,dx:62.9,src:[255],dst:[317],dlk:[1376,255],plk:[1440,255],un:[[1155,317],[1250,317],[1313,317],[1376,317],[1440,317]],led:[1507,239,266],scr:[[124,285],[1527,287]],logo:[1278,248],nm:[1283,272],lab:[[147,253],[157,319]]}}})();
function NvisionCR(k,id){
const bx=(w,h,d,m)=>{const o=k.box(w,h,d,m);o.geometry.translate(0,0,d/2);return o};
const D=CR_DEV[id]||CR_DEV.d16,T=k.T,S=k.scene,M=k.mat,put=k.put,u=1/30,RH=(D.ru==2?87:43.6)*u,W=483*u,dep=(D.dep||35)*u;
const AL=M('#777d80',{metalness:.35,roughness:.5}),EAR=M('#8b9193',{metalness:.35,roughness:.5}),BLK=M('#070809',{roughness:.6}),SL=M(D.cq?'#66616f':'#23262f',{roughness:.6}),CU=M('#7a3a1c',{metalness:.55,roughness:.4}),CH=M('#9da3a4',{metalness:.7,roughness:.3}),INK='#0b0c0d',WHT='#eef0f0';
const G=k.group(S,0,0,0),F=k.face(G,'left',0,0,dep/2),B=k.face(G,'right',0,0,-dep/2);
/* place an object by the picture points of the photo */
const s=483/D.v[1],P=(f,o,x,y,z=0)=>put(f,o,((x-D.v[0])*s-241.5)*u,RH/2-(y-D.v[2])*s*u,z),Q=(f,o,x,y,z=0)=>put(f,o,(x-241.5)*u,RH/2-y*u,z);
const part=(i,o,zoom=6)=>k.part(i,o,{zoom}),tx=(t,h,c=INK)=>k.text(t,{h:h*u,color:c});
const ears=(m,bk)=>{for(const f of [F])for(const a of [-1,1]){const w=21*u,o=k.shape([[-w/2,-RH/2],[w/2,-RH/2],[w/2,RH/2],[-w/2,RH/2]]);for(const y of D.ru==2?[-38,0,38]:[-16,16]){const q=new T.Path,c=y*u*.98,r=2.6*u,e=2.4*u;q.moveTo(-e,c-r);q.lineTo(e,c-r);q.absarc(e,c,r,-Math.PI/2,Math.PI/2);q.lineTo(-e,c+r);q.absarc(-e,c,r,Math.PI/2,Math.PI*1.5);o.holes.push(q)}const g=k.ext(o,.07,m,.01);put(f,g,a*(W/2-w/2),0,-.09);part('i-ear',g,20)}};
const logo=(w)=>{const g=new T.Group,e=k.cyl(w/2*u,.01,'#2a0733',{seg:48});e.scale.y=.24;g.add(e);const t=tx('Miranda',w*.13,WHT);put(g,t,0,0,.016);return g};
const led=()=>{const g=new T.Group;g.add(k.cyl(.07,.03,'#5e6a4e',{seg:18}));return g};
const rot=()=>{const g=new T.Group;g.add(k.cyl(5*u,.05,'#a9aeac',{seg:30}));put(g,k.cyl(3.4*u,.02,'#c9cdca',{seg:30}),0,0,.05);put(g,bx(5*u,1.1*u,.012,INK),0,0,.07);for(let i=0;i<16;i++){const a=i*Math.PI/8;put(g,bx(.012,.03,.006,INK),Math.sin(a)*4.3*u,Math.cos(a)*4.3*u,.05).rotation.z=-a}return g};
if(D.panel){/* control panel */
 const d=k.rbox(441*u,RH,.5,.02,SL,.01);put(F,d,0,0,-.5);part('i-panel',d,24);const bk=bx(436*u,RH-.12,dep*.55,'#1a1c1e');put(F,bk,0,0,-.5-dep*.55);part('i-panel',bk,24);ears(BLK);
 const mk=()=>{const g=new T.Group;put(g,k.rbox(13.4*u,13.4*u,.1,.03,'#1b1d20',.01),0,0,0);put(g,k.rbox(11.8*u,11.8*u,.22,.03,M('#8a9092',{roughness:.35}),.02),0,0,.02);return g};
 const fam={},add=(i,x,y,t)=>{const g=fam[i]??=new T.Group,b=mk();P(g,b,x,y,0);if(t){const l=typeof t=='string'?k.text(t,{h:(t.includes('\n')?3.1:t.length>2?4:5)*u,color:INK}):t;put(b,l,0,0,.25)}return b};
 const X=i=>D.b0+i*D.dx;
 const sym=j=>{const g=new T.Group,A=[[[-4,2.5,4,2.5],[0,2.5,0,-3]],[[-4,2.5,-2,2.5],[-2,2.5,0,-3],[0,-3,2,2.5],[2,2.5,4,2.5]],[[-4,2.5,0,2.5],[0,2.5,0,-3],[0,-3,2.2,2.5],[2.2,2.5,4,2.5]],[[-4,2.5,-2.2,2.5],[-2.2,2.5,0,-3],[0,-3,0,2.5],[0,2.5,4,2.5]]][j];for(const [a,b,c,d] of A){const l=Math.hypot(c-a,d-b),m=bx((l+.8)*u,.8*u,.006,INK);m.rotation.z=Math.atan2(d-b,c-a);put(g,m,(a+c)/2*u,(b+d)/2*u,0)}return g};
 if(D.cq)for(const [a,b,t] of [[688,932,'Transition Type'],[938,1120,'Transition Rate']]){P(F,k.rbox((b-a)*s*u,62*s*u,.012,.03,'#0b1216'),(a+b)/2,314,0);P(F,tx(t,2.3,WHT),(a+b)/2,290,.016)}
 D.src.forEach((y,r)=>{for(let i=0;i<16;i++){add('b-src',X(i),y,D.cq?''+(i+1):0);P(F,tx(''+(i+1+r*16),2.1,D.cq?INK:WHT),X(i)+(D.cq?26:0),y+(D.cq?18:25/(D.ru==2?1.05:.98)),.006)}});
 D.dst.forEach((y,r)=>{for(let i=0;i<(D.cq?15:16);i++)add(!D.cq?'b-dst':i<2?'b-cq':i<8?'b-ax':i<12?'b-type':'b-rate',X(i),y,!D.cq?0:i<2?'CQ'+(i+1):i<8?'a'+(i-1):i<12?sym(i-8):['S','M','F'][i-12])});
 if(D.ru==2)for(const y of D.dst)for(let i=0;i<16;i++)P(F,tx(''+(i+1+(y==D.dst[1]?16:0)),2.1,WHT),X(i),y+24,.006);
 add('b-dlk',...D.dlk,D.cq?'DST\nLCK':0);add('b-plk',...D.plk,D.cq?'PNL\nLCK':0);(D.fn||[]).forEach(q=>add('b-lev',...q));(D.un||[]).forEach(q=>add('b-un',...q));
 for(const i in fam){F.add(fam[i]);k.part(i,fam[i],{press:.05,zoom:fam[i].children.length>12?16:fam[i].children.length>3?9:5})}
 P(F,logo(D.ru==2?42:41),...D.logo,.004);P(F,tx(D.panel,3.6,D.cq?'#8f8a99':WHT),...D.nm,.006);D.lab.forEach(([x,y],i)=>P(F,tx(i?'Dest':'Source',4.8,D.cq?'#1c1440':'#2a0f45'),x,y,.006));
 [1,2].forEach((n,i)=>{const l=led();P(F,l,D.led[0],D.led[i+1],0);part('b-led',l,4);P(F,tx('PS'+n,2.2,D.cq?INK:WHT),D.led[0]-(D.ru==2?16:19),D.led[i+1],.006)});
 for(const q of D.scr){const g=new T.Group;g.add(k.cyl(4.3*u,.2,CH,{seg:28}));put(g,bx(7*u,1.2*u,.012,INK),0,0,.2);P(F,g,...q,0);part('b-scr',g,4)}
 return}
/* router or remote panel module */
const body=bx(441*u,RH,dep-.1,AL);put(G,body,0,0,-(dep-.1)/2);part('i-body',body,24);
const fr=k.rbox((D.cq?371:441)*u,RH-.03,.06,.02,SL,.01);put(F,fr,(D.cq?35:0)*u,0,-.06);part('i-body',fr,24);ears(BLK);
{const y2=D.ru==2;const big=D.name.length>10?7:8.5;const n=tx(D.name,big,D.cq?'#c9c4d2':WHT),w=n.geometry.parameters.width/2/u;Q(F,n,(D.cq?101:51)+w,y2?14:13,.004);if(D.sub){const q=tx(D.sub,4.2,D.cq?'#c9c4d2':WHT),z=q.geometry.parameters.width/2/u;Q(F,q,(D.cq?101:51)+z,y2?22:21,.004)}
 Q(F,logo(41),y2?375:379,13,.002);[1,2].forEach((n,i)=>{const l=led();Q(F,l,447,(y2?10:6.5)+i*8,0);part('f-led',l,4);Q(F,tx('PS'+n,2.4,WHT),439,(y2?10:6.5)+i*8,.004)});
 const id=rot();Q(F,id,y2?417:418.5,y2?33:30.5,0);part('f-id',id,4);Q(F,tx('FRAME ID',2.3,WHT),y2?417:418.5,y2?41:38.5,.004);
 if(D.cq){const m=rot();Q(F,m,392,30.5,0);part('f-mode',m,4);Q(F,tx('MODE',2.3,WHT),392,38.5,.004);const r=new T.Group;r.add(bx(53*u,RH-.03,.05,'#040505'));put(r,bx(18*u,9*u,.12,'#15171a'),-11*u,-1*u,.03);put(r,bx(9*u,9*u,.05,'#24272a'),-13*u,-1*u,.15);Q(F,r,61.5,21.8,-.1);part('f-rec',r,7)}
 const px=y2?192:id&&186,py=y2?65:34;if(D.rp&&!y2){const g=new T.Group;g.add(k.rbox(21*u,7*u,.03,.02,'#0c3a14'));put(g,bx(16*u,4*u,.08,'#15171a'),0,0,.02);for(let i=0;i<10;i++)put(g,bx(.6*u,1*u,.006,'#d9b45a'),(i-4.5)*1.5*u,0,.1);for(const x of [-23,23])put(g,k.screw(2*u),x*u,0,0);Q(F,g,187.5,py,0);part('f-con',g,5)}else{const g=new T.Group;g.add(k.rbox(56*u,10*u,.05,.03,D.cq?'#17191b':'#4d5255'));for(const x of [-23,23])put(g,k.screw(2.4*u),x*u,0,.05);Q(F,g,px,py,0);part('f-con',g,5)}
 for(const [x,y] of y2?[[29,43],[454,43]]:[[29,21.5],[455,21.5]])if(!D.cq||x>100)Q(F,k.screw(2*u),x,y,0)}
/* back */
const E=(o,x,y,z)=>P(B,o,x,y,z);
for(const [a,b,c,d] of D.blk||[])E(k.rbox((c-a)*s*u,(d-b)*s*u,.006,.04,'#040505',0),(a+c)/2,(b+d)/2,0);
{const [x,a,b]=D.ps;[a,b].forEach((y,i)=>{const g=new T.Group;g.add(bx(10.6*u,10.6*u,.3,BLK));put(g,bx(4*u,4*u,.25,BLK),-6*u,0,0);for(const p of [-1,1])for(const q of [-1,1]){put(g,bx(3.6*u,3.6*u,.006,'#000'),p*2.3*u,q*2.3*u,.3);put(g,bx(1.4*u,1.4*u,.01,'#8d9394'),p*2.3*u,q*2.3*u,.3)}E(g,x,y,0);part('r-ps',g,5);E(tx('PS'+(i+1),2.6),x-27,y+(i?18:-20),.004)});E(tx('DC\nIN\n+12V',2.4),x-38,(a+b)/2,.004)}
{const [x,y]=D.ctrl,g=k.dsub(17*u,8*u,9);g.rotation.z=Math.PI/2;E(g,x,y,0);part('r-ctrl',g,5);E(tx('CTRL',2.5),x,y-52,.004)}
{const [x,y]=D.eth,g=k.rj45();g.add(put(new T.Group,bx(.6,.17,.05,'#9da3a4'),0,-.36,0));E(g,x,y-4,0);part('r-eth',g,5);E(tx(D.eN,2.5),x,y-(D.ru==2&&D.v[2]>600&&D.v[2]<900?42:46),.004)}
{const [x,a,b]=D.gnd,g=new T.Group,h=Math.abs(b-a)*s;put(g,bx(8*u,(h+9)*u,.16,CU),0,0,0);const c=k.cyl(3.4*u,.1,'#3d4244',{seg:20});put(g,c,0,h/2*u,.16);put(g,k.cyl(1.6*u,.02,INK,{seg:6}),0,h/2*u,.26);put(g,k.cyl(3*u,.06,'#a98a4c',{seg:20}),0,-h/2*u,.16);put(g,bx(5*u,.8*u,.012,INK),0,-h/2*u,.22);E(g,x,(a+b)/2,0);part('r-gnd',g,5)}
const bnc=()=>k.bnc();
if(D.ref){const [x,a,b]=D.ref,g=new T.Group;[a,b].forEach(y=>put(g,bnc(),0,((a+b)/2-y)*s*u,0));put(g,bx(.03,Math.abs(b-a)*s*u,.01,INK),0,0,0);E(g,x,(a+b)/2,0);part('r-ref',g,6);const r=D.dep?1:-1;E(tx('VIDEO\nREF',2),x+r*44,a-6+(D.dep?36:0),.004);E(tx('LOOP\nTHRU',1.6),x+r*42,(a+b)/2+8+(D.dep?24:0),.004)}
{const fam={};for(const r of D.b||[])r.x.forEach((x,i)=>{const g=fam[r.id]??=new T.Group;P(g,bnc(),x,r.y,0);const n=(r.pre||'')+(r.a+i);E(tx(n,2.1,r.w?WHT:INK),r.pre?x:x-(D.cq?22:0),D.cq?r.y+(r.pre?34:-26):r.y+(D.ru==2?33:D.v[2]==205?33:31),.012)});for(const i in fam){B.add(fam[i]);part(i,fam[i],fam[i].children.length>8?15:7)}}
for(const [t,x,y,m] of D.t||[])E(tx(t,m==2?2.4:D.d||D.blk?2.8:t=='PORTS'?6:7,m==1?WHT:INK),x,y,.012);
for(const L of [D.line,D.line2])if(L)E(bx((L[1]-L[0])*s*u,.012,.004,INK),(L[0]+L[1])/2,L[2],0);
{const fam={};for(const [i,y,X] of D.d||[])for(const x of X){const g=fam[i]??=new T.Group,q=k.dsub(38*u,8.4*u,25);P(g,q,x,y,0)}for(const i in fam){B.add(fam[i]);part(i,fam[i],14)}for(const [y,L] of D.lb||[])L.forEach((t,i)=>{const X=D.d[0][2][i];E(k.rbox(10*u,3.6*u,.008,.05,WHT),X,y,.008);E(tx(t,2.4),X,y,.02)})}
if(D.fan){const g=new T.Group,w=37*u;g.add(bx(w,w,.05,'#6d7274'));const h=k.cyl(15*u,.02,'#060707');put(g,h,0,0,.045);for(let r=0;r<3;r++)for(let i=0;i<4+r*4;i++){const a=i/(4+r*4)*Math.PI*2+r*.3,R=(4+r*4.6)*u;put(g,bx(1.5*u,3.4*u,.02,'#7d8385'),Math.cos(a)*R,Math.sin(a)*R,.06).rotation.z=a}for(const [x,y] of [[14,14],[-14,-14]]){put(g,k.cyl(3.4*u,.12,CH,{seg:20}),x*u,y*u,.05)}E(g,...D.fan,0);part('r-fan',g,6)}
if(D.pt){const g=new T.Group;for(const [y,o,dx,ny] of D.pt)[[550,595,640,686],[767,812,857,903],[1124,1170,1214,1260],[1340,1385,1430,1476]].forEach((X,j)=>{P(g,bx(56*u,15.5*u,.22,'#8d9394'),(X[0]+X[3])/2+dx,y,0);X.forEach((x,i)=>{const q=new T.Group;q.add(bx(11.6*u,10*u,.012,'#020202'));put(q,bx(6*u,3*u,.012,'#020202'),0,-6*u,0);for(let c=0;c<8;c++)put(q,bx(.5*u,3*u,.006,'#d9b45a'),(c-3.5)*1.1*u,3*u,.012);P(g,q,x+dx,y,.22);E(tx(''+(1+o+j*4+i),2.8),x+dx,ny,.004)})});B.add(g);part('r-port',g,15)}
if(D.gpi){const q=k.dsub(38*u,8.4*u,25);E(q,...D.gpi,0);part('r-gpi',q,6)}
if(D.cfg){const g=new T.Group;g.add(bx(22*u,5.6*u,.1,'#0b0c0e'));for(let i=0;i<8;i++){put(g,bx(1.6*u,3.6*u,.006,'#8d9394'),(i-3.5)*2.5*u,0,.1);put(g,bx(1.5*u,1.5*u,.03,'#d9dcda'),(i-3.5)*2.5*u,-.9*u,.1)}E(g,...D.cfg,0);part('r-cfg',g,5);E(tx('CONFIG',2.6),D.cfg[0],D.cfg[1]-(D.ru==2?17:17),.004)}
for(const [t,x,y] of D.b||D.pt||D.d?[]:[])E(tx(t,3),x,y,0);
}
