/* 3D model of the DirectOut ANDIAMO 2, 2.AD, 2.XT and 2.XT SRC. S = 0.024 units per mm, z = 0 at the front panel.
   Front and back: pictures on page 6 of the hardware guides; 3.68 (1RU) and 3.53 (2RU) picture points per mm, checked on the 482.6 mm width and the 47 mm between the screws of a 25-pin socket.
   Depth 254 mm: technical data. Needs HDParts, TWKit and panel.js. */
function ANDModel(k,kind){
const Q=ANDP(kind),{xt,src,ad,fx,fy}=Q,S=.024,DEP=254,H=xt?87.2:43.7,X=TWKit(k,S,{dep:DEP,case:'#4a4b4e',face:'#303134'}),{T,P,F,B,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P;
const FACE=m('#1f2022',.66),FACE2=m('#26272a',.66),CASE=m('#232427',.75),BLK=m('#0d0e0f',.42),PLA=m('#1b1c1e',.55),GRN='#4fc7a0',WH='#e9ecec',W=482.6;
/* ---------- front ---------- */
const sx=[-232.4,232.2],sy=xt?[37.9,-37.7]:[16.2,-15.6],slots=[];for(const x of sx)for(const y of sy)slots.push(rr(x,y,9.8,7.4,3.6,8));
{const g=new T.Group,a=W/2,b=H/2,w=22,h=13,c=5,o=[[-a+w,-b],[a-w,-b],[a-w,-b+h-c],[a-w+c,-b+h],[a,-b+h],[a,b-h],[a-w+c,b-h],[a-w,b-h+c],[a-w,b],[-a+w,b],[-a+w,b-h+c],[-a+w-c,b-h],[-a,b-h],[-a,-b+h],[-a+w-c,-b+h],[-a+w,-b+h-c]];
 put(g,holed(rr(0,0,W,H,.6,3),slots,3,FACE2,.3),0,0,-4.2);put(g,holed(o,[],1.2,FACE,.35),0,0,-1.2);F.add(k.part('ears',g,{zoom:14,at:[-228*S,0,0],n:[-.25,.2,1]}))}
const hd=xt?[[107,1382,138],[107,1540,132],[1600,1382,138],[1600,1543,126]]:[[116,127,143],[1672,127,143]];
{const g=new T.Group;for(const [x,y,h] of hd){const q=new T.Group,L=h/Q.k,w=13.6,D=26;const s=[[-L/2,0],[L/2,0],[L/2,D-9],[L/2-1.2,D-4.5],[L/2-4.5,D-1.2],[L/2-9,D],[-L/2+9,D],[-L/2+4.5,D-1.2],[-L/2+1.2,D-4.5],[-L/2,D-9]],i=[[-L/2+7,-1],[L/2-7,-1],[L/2-7,D-11],[L/2-11,D-7],[-L/2+11,D-7],[-L/2+7,D-11]];
  const u=holed(s,[i],w-2,BLK,1);u.rotation.set(Math.PI/2,Math.PI/2,0);put(q,u,-w/2+1,0,0);put(g,q,fx(x),fy(y),0)}F.add(k.part('handles',g,{zoom:9,at:[fx(hd[0][0])*S,0,20*S],n:[-.4,.3,1]}))}
X.on(F);X.ink(GRN);tx('DirectOut',xt?4.6:4.8,fx(xt?208:223),fy(xt?1322:68),{w:700});tx('TECHNOLOGIES',1.9,fx(xt?218:240),fy(xt?1334:78),{w:600});
X.ink('#'+P.C('#3fb48d').getHexString());{const p=(xt?[[92,1462],[200,1454],[340,1448],[520,1446.5],[760,1455],[960,1466],[1150,1472.5],[1290,1473],[1403,1470]]:[[142,184],[300,176],[460,172.5],[640,173],[820,180],[1020,193],[1200,199.5],[1330,200],[1500,195],[1645,185]]).map(q=>new T.Vector3(fx(q[0]),fy(q[1]),0));X.path(new T.CatmullRomCurve3(p).getPoints(90).map(v=>[v.x,v.y]),.6)}
X.ink(WH);{const n={a2:'ANDIAMO 2',ad:'ANDIAMO 2.AD',xt:'ANDIAMO 2.XT',src:'ANDIAMO 2.XT SRC'}[kind],s={a2:'32 CHANNEL MADI AD/DA CONVERTER',ad:'32 CHANNEL MADI AD CONVERTER',xt:'32 CHANNEL MADI AD/DA & AES CONVERTER'}[kind=='src'?'xt':kind];const y=fy(xt?1325:69),x=fx(xt?278:294),a=tx(n,2,0,y,{w:800}),w=o=>{o.geometry.computeBoundingBox();return (o.geometry.boundingBox.max.x-o.geometry.boundingBox.min.x)/S};const wa=w(a);a.position.x=(x+wa/2)*S;const b=tx('|  '+s,2,0,y,{w:500});b.position.x=(x+wa+2+w(b)/2)*S}
/* lights: dark lens, and a bright lens on top when lit */
const G0=new T.CircleGeometry(1.15*S,24),MD={},glow=new T.CircleGeometry(1.75*S,24);
const lamp=(g,x,y,c)=>{const o=put(g,cy(1.35,.35,MD[c]||(MD[c]=m({g:'#15301a',y:'#33290d',r:'#3a1512',b:'#15233a'}[c],.35)),{top:1.1}),x,y,0),a=new T.Mesh(glow,new T.MeshBasicMaterial({color:P.C(ANDC[c]),transparent:true,opacity:.28,depthWrite:false})),q=new T.Mesh(G0,new T.MeshBasicMaterial({color:P.C(ANDC[c]),toneMapped:false}));for(const e of [a,q])e.userData.ink=1;put(g,a,x,y,.3);put(g,q,x,y,.42);return v=>{q.visible=v>0;a.visible=v>1;if(v)q.material.color.copy(P.C(ANDC[c])).multiplyScalar(v>1?1:.32)}};
/* level lights */
const cols=xt?[162,461,760,1060].map(x=>[...Array(8)].map((_,i)=>x+i*35.2)):[172,484,796.5,1108].map(x=>[...Array(8)].map((_,i)=>x+i*36.7));
const strip=(id,t,rows,yb,at)=>{const g=new T.Group;X.on(g);const ls=[];cols.forEach((c,n)=>{const a=n*8+1,b=n*8+8,x0=fx(c[0]-9),x1=fx(c[7]+12),mid=(x0+x1)/2,s=t+' '+a+' - '+b,hw=s.length*.72+1.6,y=fy(yb);X.path([[x0,y-1.6],[x0,y],[mid-hw,y]],.22);X.path([[mid+hw,y],[x1,y],[x1,y-1.6]],.22);tx(s,2,mid,y,{w:600});
  rows.forEach(([lab,yy,col,fn])=>{c.forEach((x,i)=>{const ch=a+i,cc=typeof col=='function'?col(ch):col;if(cc)ls.push([lamp(g,fx(x),fy(yy),cc),fn,ch])});if(n<3)tx(lab,1.75,fx(c[7]+(xt?26:28)),fy(yy),{w:600})})});
 const s=st=>{const on=st?.on??1;ls.forEach(([f,fn,ch])=>f(on?fn(ch):0))};k.screens.push(s);s();F.add(k.part(id,g,{zoom:11,at:[fx(xt?700:760)*S,fy(at)*S,0]}));X.on(F)};
const hot=[7,8,11,12,25,26,31,32],low=[9,15,16,17,21,22],ov=c=>hot.includes(c)?2:0,sg=c=>low.includes(c)?0:hot.includes(c)||c%3==0?2:1,so=c=>c==22?0:[2,9,15,16,17].includes(c)?1:2;
const nums=y=>cols.forEach((c,n)=>c.forEach((x,i)=>tx(''+(n*8+i+1),2,fx(x),fy(y),{w:600})));
if(!xt){strip('meterin','INPUT',ad?[['OVR',106,'r',ov],['-6',124,'g',sg],['-18',151,'g',so]]:[['OVR',106,'r',ov],['SIG',124,'g',sg]],94,112);if(!ad)strip('meterout','OUTPUT',[['SIG',151,'g',so]],139,151);nums(166)}
else{strip('meteraes','AES IN',[['SYNC',1361,src?c=>c%2?'g':'b':c=>c%2?'g':0,c=>c%2?2:0],['SIG',1378,'g',sg]],1350,1366);strip('meteraeso','AES OUT',[['SIG',1404,'g',so]],1392,1404);nums(1419);strip('meterin','A/D IN',[['OVR',1517,'r',ov],['SIG',1534,'g',sg]],1507,1524);strip('meterout','D/A OUT',[['SIG',1560,'g',so]],1549,1560);nums(1574)}
/* status lights, in groups */
const gs={};for(const l of Q.L)(gs[l.g]||(gs[l.g]=[])).push(l);const hs=xt?1.5:1.85;
for(const [id,a] of Object.entries(gs)){const g=new T.Group,f={},xs=a.map(l=>fx(l.x)),ys=a.map(l=>fy(l.y)),cx=(Math.min(...xs)+Math.max(...xs))/2+3,cyy=(Math.min(...ys)+Math.max(...ys))/2;X.on(g);
 for(const l of a){const x=fx(l.x)-cx,y=fy(l.y)-cyy;f[l.id]=lamp(g,x,y,l.c);const o=tx(l.t,hs,0,y,{w:600});o.geometry.computeBoundingBox();const bw=o.geometry.boundingBox;o.position.x=(x+(xt?2.1:2.9))*S-bw.min.x}
 const s=st=>{const v=st?.l||AND0(kind);for(const i in f)f[i](v[i]||0)};k.screens.push(s);s();put(F,k.part(id,g,{zoom:id=='route'?4:3.6,at:[0,0,0]}),cx,cyy,0);X.on(F)}
for(const r of Q.R){const x0=fx(r.x0),x1=fx(r.x1),y=fy(r.y),o=tx(r.t,xt?1.4:1.8,0,y,{w:700});o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,w=(b.max.x-b.min.x)/S,d=r.down?1.4:-1.4;o.position.x=(x0+1.2)*S-b.min.x;X.path([[x0,y+d],[x0,y]],.2);X.path([[Math.min(x0+w+2,x1-.2),y],[x1,y],[x1,y+d]],.2)}
if(Q.rule)X.path([[fx(Q.rule[0]),fy(Q.rule[2])],[fx(Q.rule[1]),fy(Q.rule[2])]],.2);else for(const y of [1518,1534])X.path([[fx(1441),fy(y)],[fx(1459),fy(y)]],.2);
for(const [id,t,x,y,yl] of Q.btn){const g=new T.Group;put(g,cy(4.4,.06,HOLE),0,0,.02);put(g,cy(3.9,5.4,m('#26272a',.35),{top:3.5}),0,0,-.6);X.put(id,g,fx(x),fy(y),{zoom:3.6,press:.03});tx(t,1.9,fx(x),fy(yl),{w:700})}
/* ---------- case ---------- */
const BW=xt?430.6:432,BH=xt?85.6:41.6;{const g=new T.Group;put(g,bb(BW,BH,DEP-6,CASE),0,0,-DEP+1.6);root.add(k.part('case',g,{zoom:15,at:[0,BH/2*S,-120*S],n:[.2,1,.4]}))}
/* ---------- back ---------- */
const c0=xt?854:895.5,cy0=xt?1093:351.5,sc=xt?3.53:3.68,rx=x=>(x-c0)/sc,ry=y=>(cy0-y)/sc;put(B,rb(BW,BH,1.6,.5,m('#2b2c2f',.6),.2),0,0,-1.6);X.on(B);X.ink(WH);
const br=(x0,x1,y,t,h=1.9,d=-1)=>{const a=rx(x0),b=rx(x1),c=(a+b)/2,yy=ry(y),w=t.length*h*.36+1.2;X.path([[a,yy+d*1.6],[a,yy],[c-w,yy]],.22);X.path([[c+w,yy],[b,yy],[b,yy+d*1.6]],.22);tx(t,h,c,yy,{w:600})};
const inlet=(id,x,y)=>{const g=new T.Group,hx=[[-25,0],[-19,8],[-15,17.5],[15,17.5],[19,8],[25,0],[19,-8],[15,-17.5],[-15,-17.5],[-19,-8]];put(g,holed(hx,[],1.6,PLA,.4),0,0,0);const cav=[[-13.2,-1],[13.2,-1],[13.2,9],[9.5,12.8],[-9.5,12.8],[-13.2,9]];put(g,holed(cav.map(p=>[p[0]*1.07,p[1]*1.07-.4]),[cav],3.2,PLA,.3),0,0,1.4);put(g,holed(cav,[],.1,HOLE,0),0,0,1.65);
 for(const [a,b] of [[-7,4],[0,7.6],[7,4]])put(g,bb(2,4.4,3.6,NI),a,b,1.7);put(g,rb(24,14,2.6,.8,m('#232427',.5),.3),0,-9.6,1.5);put(g,bb(8,1,.6,HOLE),0,-15.2,4);
 for(const s of [-1,1]){const q=X.phil(g,s*20,0,1.6,3,CHR)}
 /* wire clip that holds the plug */
 const V=(a,b,c)=>new T.Vector3(a*S,b*S,c*S),cl=(s)=>new T.CatmullRomCurve3([V(s*19,1.5,3),V(s*17,2,7),V(s*15.4,6,9),V(s*14.6,11.5,9.5),V(s*10,13.6,9.6),V(0,13.6,9.6)],false,'catmullrom',.25);for(const s of [-1,1])g.add(k.mesh(new T.TubeGeometry(cl(s),40,.75*S,8),NI));
 X.put(id,g,rx(x),ry(y),{zoom:5})};
const rock=(id,x,y,key)=>{const g=new T.Group;put(g,rb(21,14.6,1.6,.6,PLA,.3),0,0,0);put(g,bb(16.4,11,.05,HOLE),0,0,1.62);const q=new T.Group;put(q,rb(15.8,10.4,3.2,.6,m('#101112',.4),.4),0,0,-1.4);X.on(q,1.85);tx('O',4,-4,0,{w:500});tx('I',4,4,0,{w:600});put(g,q,0,0,1.2);const s=st=>q.rotation.y=(st?.pw?.[key]??1)?.13:-.13;k.screens.push(s);s();X.on(B);X.put(id,g,rx(x),ry(y),{zoom:4})};
const db=(id,x,y)=>{const g=new T.Group,d=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};put(g,rb(53,12.4,.8,1.4,CHR,.2),0,0,0);put(g,holed(d(41.6,11,2,2.4),[d(38.6,8.2,1.7,1.8)],5.4,CHR,.3),0,0,.6);put(g,holed(d(38.8,8.4,1.7,1.8),[],4.8,m('#141414',.6),0),0,0,.6);
 for(let i=0;i<25;i++){const px=i<13?(i-6)*2.76:(i-18.5)*2.76,py=i<13?1.42:-1.42;put(g,rg(.95,.5,.2,GOLD),px,py,5.4);put(g,cy(.5,.08,HOLE),px,py,5.42)}
 for(const s of [-1,1]){put(g,cy(2.8,3,NI,{seg:6}),s*23.52,0,.8);put(g,rg(2,1.3,1.8,CHR),s*23.52,0,3.8);put(g,cy(1.3,.1,HOLE),s*23.52,0,3.85)}X.put(id,g,rx(x),ry(y),{zoom:5})};
const bnc=(id,x,y)=>X.put(id,P.bnc(12),rx(x),ry(y),{zoom:3.8});
const usb=(x,y)=>{const g=new T.Group,o=[[-4,-3.7],[4,-3.7],[4,1.8],[2.3,3.7],[-2.3,3.7],[-4,1.8]],q=o.map(p=>p.map(v=>v*1.28));put(g,rb(12.4,11.4,.6,.4,k.mat('#c5c7c9',{metalness:.7,roughness:.35}),.1),0,0,0);put(g,holed(q,[],.1,HOLE,0),0,0,.62);put(g,rb(5.4,3,.5,.2,m('#e4e4e0',.5)),0,-.3,.65);for(const s of [-1,1])for(const t of [-1,1])put(g,bb(1,.3,.2,GOLD),s*1.4,-.3+t*1.65,.8);X.put('usb',g,rx(x),ry(y),{zoom:4})};
const sc2=(id,x,y)=>{const g=new T.Group;put(g,holed(rr(0,0,25,9.8,.5,3),[rr(0,0,21.6,7,.3,2)],7,PLA,.3),0,0,0);put(g,bb(21.8,7.2,.1,HOLE),0,0,.1);const f=bb(19,5.6,1,m('#4a4a4b',.95));put(g,f,0,-.4,5);for(const s of [-1,1])put(g,bb(2.4,1.2,1,PLA),s*6.4,4,6.2);X.put(id,g,rx(x),ry(y),{zoom:4})};
if(!xt){const o=0;inlet('ac1',212,352);inlet('ac2',473,352);rock('pw1',342,317,0);rock('pw2',342,387,1);tx('PSU 1',1.9,rx(289),ry(292),{w:600});tx('PSU 2',1.9,rx(396),ry(411),{w:600});
 tx('CE',3.4,rx(143),ry(294),{w:700});{const a=tx('85-264 V~ AC | 47 Hz-63 Hz\nMAX. 0.4 A - 0.2 A | FUSE 4 AT / 250 V',1.5,rx(121),ry(352),{w:600});a.rotation.z=Math.PI/2}
 bnc('wckin',587,317);bnc('wckout',587,377);tx('IN',1.8,rx(559),ry(341),{w:600});tx('OUT',1.8,rx(562),ry(400),{w:600});X.path([[rx(553),ry(405)],[rx(553),ry(412)],[rx(570),ry(412)]],.22);X.path([[rx(597),ry(412)],[rx(613),ry(412)],[rx(613),ry(405)]],.22);tx('WCK',1.8,rx(583),ry(412),{w:600});
 usb(663,383);tx('USB',1.8,rx(663),ry(411),{w:600});sc2('madi1',748,383);
 const lab=(n,y,a=700,b=796)=>{X.path([[rx(a),ry(y-4)],[rx(a),ry(y+4)],[rx(b),ry(y+4)],[rx(b),ry(y-4)]],.2);tx('OUT',1.6,rx(a+12),ry(y-1),{w:600});tx('MADI '+n,1.6,rx((a+b)/2),ry(y+4),{w:600});tx('IN',1.6,rx(b-7),ry(y-1),{w:600})};lab(1,408);
 if(ad){bnc('madi2o',668,315);bnc('madi2i',747,315);lab(2,346,646,771);const p=rr(rx(794),ry(319),6.6,18.6,.4,2);X.path([...p,p[0]],.25)}else{sc2('madi2',748,317);lab(2,342);const p=rr(rx(655),ry(298),18.4,6.6,.4,2);X.path([...p,p[0]],.25)}
 const DX=[1571,1351,1132,913],N=['1..8','9..16','17..24','25..32'],row=(id,y,yt,t)=>{br(820,1664,yt,t);DX.forEach((x,i)=>{db(id+(i+1),x,y);tx(N[i],1.9,rx(x),ry(y+29),{w:600})})};
 if(!ad)row('ao',315,288,'ANALOG OUTPUT');row('ai',383,355,'ANALOG INPUT');
 const yl=ad?291:412,t=tx((ad?'INPUT LEVEL':'I/O LEVEL')+'   ☐ +15 dBu    ☐ +18 dBu    ☐ +24 dBu',1.8,rx(ad?917:910),ry(yl),{w:600});tx('MADE IN GERMANY',1.8,rx(1517),ry(yl),{w:600});tx('DirectOut',2.4,rx(1625),ry(yl),{w:700});
}else{inlet('ac1',201,1169);inlet('ac2',447,1169);rock('pw1',323,1139,0);rock('pw2',323,1205,1);tx('PSU 1',1.9,rx(273),ry(1114),{w:600});tx('PSU 2',1.9,rx(375),ry(1228),{w:600});for(const x of [200,447])tx('85-264 V~ AC | 47 Hz-63 Hz\nMAX. 0.4 A - 0.2 A\nFUSE 4 AT / 250 V',1.6,rx(x),ry(1089),{w:600});
 tx('DirectOut',5.4,rx(185),ry(967),{w:700});tx('TECHNOLOGIES',2.2,rx(203),ry(980),{w:500});tx('MADE IN GERMANY',1.7,rx(158),ry(1002),{w:600});tx('SERIAL NO.',1.7,rx(142),ry(1043),{w:600});{const p=rr(rx(153),ry(1022),18.8,7,.3,2);X.path([...p,p[0]],.25)}tx('CE',3.4,rx(207),ry(1022),{w:700});
 tx('I/O LEVEL\n☐ +15 dBu\n☐ +18 dBu\n☐ +24 dBu',1.6,rx(631),ry(1017),{w:600});tx('AES INPUT OPTION\n'+(src?'☒':'☐')+' SRC',1.6,rx(724),ry(1007),{w:600});
 bnc('wckin',560,1135);bnc('wckout',560,1195);tx('IN',1.7,rx(533),ry(1161),{w:600});tx('OUT',1.7,rx(536),ry(1217),{w:600});br(526,585,1100,'WCK',1.7);bnc('madi2o',637,1135);bnc('madi2i',712,1135);br(613,736,1100,'MADI 2',1.7);tx('OUT',1.6,rx(626),ry(1102),{w:600});tx('IN',1.6,rx(729),ry(1102),{w:600});usb(631,1200);tx('USB',1.7,rx(631),ry(1174),{w:600});sc2('madi1',713,1200);br(668,758,1171,'MADI 1',1.6);tx('OUT',1.6,rx(679),ry(1173),{w:600});tx('IN',1.6,rx(752),ry(1173),{w:600});
 const DX=[1503,1292,1082,872],N=['1..8','9..16','17..24','25..32'],row=(id,y,yt,yn,t)=>{br(782,1593,yt,t);DX.forEach((x,i)=>{db(id+(i+1),x,y);tx(N[i],1.8,rx(x),ry(yn),{w:600})})};row('ae',1052,1021,1029,'AES INPUT / OUTPUT');row('ao',1137,1104,1112,'ANALOG OUTPUT');row('ai',1198,1168,1177,'ANALOG INPUT')}
X.done()}
