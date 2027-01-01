/* 3D model of the first DirectOut D.O.TEC ANDIAMO, with optical (sc) or coaxial (bnc) MADI. S = 0.024 units per mm, z = 0 at the front panel.
   Front and back: pictures on page 6 of the manual at 300 dpi; 3.374 (front) and 3.573 (back) picture points per mm. Depth 254 mm: technical data. Needs HDParts, TWKit and panel.js. */
function AN1Model(k,ver){
const Q=AN1P(),{fx,fy}=Q,S=.024,DEP=254,H=44.2,opt=ver!='bnc',X=TWKit(k,S,{dep:DEP,case:'#4a4b4e',face:'#303134'}),{T,P,F,B,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P;
const ALU=(c,r)=>k.mat(c,{metalness:.35,roughness:r}),FACE=ALU('#a3a6a9',.55),FACE2=ALU('#96999d',.55),HAN=ALU('#aeb2b8',.35),CASE=k.mat('#141416',{roughness:.95,metalness:.1}),BLK=m('#0d0e0f',.42),PLA=m('#1b1c1e',.55),TEAL='#0c8c7d',INKD='#1b1c1e',WH='#e9ecec',W=482.6;
/* ---------- front ---------- */
const sx=[-232.4,232.2],sy=[15.8,-15.9],slots=[];for(const x of sx)for(const y of sy)slots.push(rr(x,y,9.8,7.4,3.6,8));
{const g=new T.Group,a=W/2,b=H/2,w=22,h=13,c=5,o=[[-a+w,-b],[a-w,-b],[a-w,-b+h-c],[a-w+c,-b+h],[a,-b+h],[a,b-h],[a-w+c,b-h],[a-w,b-h+c],[a-w,b],[-a+w,b],[-a+w,b-h+c],[-a+w-c,b-h],[-a,b-h],[-a,-b+h],[-a+w-c,-b+h],[-a+w,-b+h-c]];
 put(g,holed(rr(0,0,W,H,.6,3),slots,3,FACE2,.3),0,0,-4.2);put(g,holed(o,[],1.2,FACE,.35),0,0,-1.2);F.add(k.part('ears',g,{zoom:14,at:[-228*S,0,0],n:[-.25,.2,1]}))}
const hd=[[588,909,134],[2012,909,134]];
{const g=new T.Group;for(const [x,y,h] of hd){const q=new T.Group,L=h/Q.k,w=13.6,D=26;const s=[[-L/2,0],[L/2,0],[L/2,D-9],[L/2-1.2,D-4.5],[L/2-4.5,D-1.2],[L/2-9,D],[-L/2+9,D],[-L/2+4.5,D-1.2],[-L/2+1.2,D-4.5],[-L/2,D-9]],i=[[-L/2+7,-1],[L/2-7,-1],[L/2-7,D-11],[L/2-11,D-7],[-L/2+11,D-7],[-L/2+7,D-11]];
  const u=holed(s,[i],w-2,HAN,1);u.rotation.set(Math.PI/2,Math.PI/2,0);put(q,u,-w/2+1,0,0);put(g,q,fx(x),fy(y),0)}F.add(k.part('handles',g,{zoom:9,at:[fx(hd[0][0])*S,0,20*S],n:[-.4,.3,1]}))}
X.on(F);X.ink(TEAL);const wid=o=>{o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;return (b.max.x-b.min.x)/S};const left=(t,h,x,y,o)=>{const q=tx(t,h,0,fy(y),o);q.position.x=(fx(x)+wid(q)/2)*S;return q};
left('32 channel MADI AD/DA Converter',2.2,624,852,{w:700});left('DirectOut Technologies',2.2,624,971,{w:700});tx('ANDIAMO',2.3,fx(1954),fy(971),{w:700});X.path([[fx(736),fy(971.5)],[fx(1922),fy(971.5)]],.55);X.path([[fx(1876),fy(866.5)],[fx(1976),fy(866.5)]],.5);
for(const [x0,y0,x1,y1] of Q.R)X.path([[fx(x0),fy(y0)],[fx(x1),fy(y0)],[fx(x1),fy(y1)],[fx(x0),fy(y1)],[fx(x0),fy(y0)]],.32);X.path([[fx(1832),fy(860)],[fx(1832),fy(872)]],.25);
X.ink(INKD);for(const [t,x,y] of Q.T)tx(t,1.75,fx(x),fy(y),{w:600});
/* lights: dark lens, and a bright lens on top when lit */
const G0=new T.CircleGeometry(1.15*S,24),MD={},glow=new T.CircleGeometry(1.75*S,24);
const lamp=(g,x,y,c)=>{const o=put(g,cy(1.35,.35,MD[c]||(MD[c]=m({g:'#74804a',y:'#8a7a3c',r:'#7c3a34'}[c],.35)),{top:1.1}),x,y,0),a=new T.Mesh(glow,new T.MeshBasicMaterial({color:P.C(ANDC[c]),transparent:true,opacity:.28,depthWrite:false})),q=new T.Mesh(G0,new T.MeshBasicMaterial({color:P.C(ANDC[c]),toneMapped:false}));for(const e of [a,q])e.userData.ink=1;put(g,a,x,y,.3);put(g,q,x,y,.42);return v=>{q.visible=v>0;a.visible=v>1;if(v)q.material.color.copy(P.C(ANDC[c])).multiplyScalar(v>1?1:.32)}};
/* level lights */
const cols=Q.cols,hot=[7,8,11,12,26,31,32],low=[9,15,16,17,21,22],ov=c=>hot.includes(c)?2:0,sg=c=>low.includes(c)?0:hot.includes(c)||c%3==0?2:1,so=c=>c==22?0:[9,15,16,17].includes(c)?1:2,barM=new T.MeshStandardMaterial({color:P.C(TEAL),roughness:.7});
const strip=(id,t,rows,y0,y1,fill)=>{const g=new T.Group;X.on(g);const ls=[];cols.forEach((c,n)=>{const a=n*8+1,x0=fx(c[0]-17),x1=fx(c[7]+17),Y0=fy(y0),Y1=fy(y1),s=t+' '+a+'-'+(a+7);if(fill){const q=put(g,holed([[x0,Y1],[x1,Y1],[x1,Y0],[x0,Y0]],[],.05,barM,0),0,0,.03);q.castShadow=false}else{X.ink(TEAL);X.path([[x0,Y0],[x1,Y0],[x1,Y1],[x0,Y1],[x0,Y0]],.3)}X.ink(INKD);tx(s,2.3,(x0+x1)/2,(Y0+Y1)/2,{w:700});
 rows.forEach(([lab,yy,col,fn])=>{c.forEach((x,i)=>ls.push([lamp(g,fx(x),fy(yy),col),fn,a+i]));if(n<3)tx(lab,1.7,fx(c[7]+25),fy(yy),{w:600})})});
 const s=st=>{const on=st?.on??1;ls.forEach(([f,fn,ch])=>f(on?fn(ch):0))};k.screens.push(s);s();F.add(k.part(id,g,{zoom:11,at:[fx(1190)*S,fy(rows[0][1])*S,0]}));X.on(F)};
strip('meterin','INPUT',[['OVR',890,'r',ov],['SIG',905.7,'g',sg]],865,878.3,1);strip('meterout','OUTPUT',[['SIG',930,'g',so]],943.3,957.3,0);cols.forEach((c,n)=>c.forEach((x,i)=>tx(''+(n*8+i+1),1.8,fx(x),fy(918),{w:600})));
/* status lights, in groups */
const gs={};for(const l of Q.L)(gs[l.g]||(gs[l.g]=[])).push(l);const hs=1.8;
for(const [id,a] of Object.entries(gs)){const g=new T.Group,f={},xs=a.map(l=>fx(l.x)),ys=a.map(l=>fy(l.y)),cx=(Math.min(...xs)+Math.max(...xs))/2+3,cyy=(Math.min(...ys)+Math.max(...ys))/2;X.on(g);
 for(const l of a){const x=fx(l.x)-cx,y=fy(l.y)-cyy;f[l.id]=lamp(g,x,y,l.c);const o=tx(l.t,hs,0,y,{w:600});o.geometry.computeBoundingBox();const bw=o.geometry.boundingBox;o.position.x=(x+3.1)*S-bw.min.x}
 const s=st=>{const v=st?.l||AN10;for(const i in f)f[i](v[i]||0)};k.screens.push(s);s();put(F,k.part(id,g,{zoom:3.6,at:[0,0,0]}),cx,cyy,0);X.on(F)}
for(const [id,t,x,y,yl] of Q.btn){const g=new T.Group;put(g,cy(4.1,.06,HOLE),0,0,.02);put(g,cy(3.6,4.6,m('#1b1a1a',.4),{top:3.3}),0,0,-.6);X.put(id,g,fx(x),fy(y),{zoom:3.6,press:.03});tx(t,1.9,fx(x),fy(yl),{w:700})}
/* ---------- case ---------- */
const BW=432,BH=42.5;{const g=new T.Group;put(g,bb(BW,BH,DEP-6,CASE),0,0,-DEP+1.6);const q=P.text('D·O·TEC',34,{color:'#5b5b5f',w:700}),r=new T.Group;r.add(q);r.rotation.set(-Math.PI/2,0,Math.PI);q.scale.x=2;put(g,r,0,BH/2+.1,-DEP/2);
 for(const s of [-1,1])for(const yy of [11,-10.5]){const c=new T.Group;put(c,cy(3.4,2.4,BLK,{top:2.5}),0,0,0);put(c,cy(1.3,.05,HOLE,{seg:6}),0,0,2.4);c.rotation.y=s*Math.PI/2;put(g,c,s*BW/2,yy,-DEP+9)}
 root.add(k.part('case',g,{zoom:15,at:[0,BH/2*S,-120*S],n:[.2,1,.4]}))}
/* ---------- back ---------- */
const c0=1299.8,cy0=1532.8,rx=x=>(x-c0)/3.573,ry=y=>(cy0-y)/3.573;put(B,rb(BW,BH,1.6,.5,m('#1a1b1e',.6),.2),0,0,-1.6);X.on(B);X.ink(WH);
const inlet=(id,x,y)=>{const g=new T.Group,hx=[[-25,0],[-19,8],[-15,17.5],[15,17.5],[19,8],[25,0],[19,-8],[15,-17.5],[-15,-17.5],[-19,-8]];put(g,holed(hx,[],1.6,PLA,.4),0,0,0);const cav=[[-13.2,-1],[13.2,-1],[13.2,9],[9.5,12.8],[-9.5,12.8],[-13.2,9]];put(g,holed(cav.map(p=>[p[0]*1.07,p[1]*1.07-.4]),[cav],3.2,PLA,.3),0,0,1.4);put(g,holed(cav,[],.1,HOLE,0),0,0,1.65);
 for(const [a,b] of [[-7,4],[0,7.6],[7,4]])put(g,bb(2,4.4,3.6,NI),a,b,1.7);put(g,rb(24,14,2.6,.8,m('#232427',.5),.3),0,-9.6,1.5);put(g,bb(8,1,.6,HOLE),0,-15.2,4);
 for(const s of [-1,1]){const q=X.phil(g,s*18.7,0,1.6,3,CHR)}
 /* wire clip that holds the plug */
 const V=(a,b,c)=>new T.Vector3(a*S,b*S,c*S),pts=[[-18.7,0,3],[-14.8,-1.5,4.4],[-14.4,-5,4.6],[-14.4,-25,4.6],[-13.4,-26.8,4.6],[-9,-26.8,4.6],[-8,-25.8,4.6],[-7.6,-24.4,4.6],[0,-24.2,4.6]],all=[...pts,...pts.slice(0,-1).reverse().map(p=>[-p[0],p[1],p[2]])];g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(all.map(p=>V(...p)),false,'catmullrom',.15),160,.75*S,8),NI));
 X.put(id,g,rx(x),ry(y),{zoom:5})};
const rock=(id,x,y,key)=>{const g=new T.Group;put(g,rb(21,14.6,1.6,.6,PLA,.3),0,0,0);put(g,bb(16.4,11,.05,HOLE),0,0,1.62);const q=new T.Group;put(q,rb(15.8,10.4,3.2,.6,m('#101112',.4),.4),0,0,-1.4);X.on(q,1.85);tx('O',4,-4,0,{w:500});tx('I',4,4,0,{w:600});put(g,q,0,0,1.2);const s=st=>q.rotation.y=(st?.pw?.[key]??1)?.13:-.13;k.screens.push(s);s();X.on(B);X.put(id,g,rx(x),ry(y),{zoom:4})};
const db=(id,x,y)=>{const g=new T.Group,d=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};put(g,rb(53,12.4,.8,1.4,CHR,.2),0,0,0);put(g,holed(d(41.6,11,2,2.4),[d(38.6,8.2,1.7,1.8)],5.4,CHR,.3),0,0,.6);put(g,holed(d(38.8,8.4,1.7,1.8),[],4.8,m('#141414',.6),0),0,0,.6);
 for(let i=0;i<25;i++){const px=i<13?(i-6)*2.76:(i-18.5)*2.76,py=i<13?1.42:-1.42;put(g,rg(.95,.5,.2,GOLD),px,py,5.4);put(g,cy(.5,.08,HOLE),px,py,5.42)}
 for(const s of [-1,1]){put(g,cy(2.8,3,NI,{seg:6}),s*23.52,0,.8);put(g,rg(2,1.3,1.8,CHR),s*23.52,0,3.8);put(g,cy(1.3,.1,HOLE),s*23.52,0,3.85)}X.put(id,g,rx(x),ry(y),{zoom:5})};
const bnc=(id,x,y)=>X.put(id,P.bnc(12),rx(x),ry(y),{zoom:3.8});
const usb=(x,y)=>{const g=new T.Group,o=[[-4,-3.7],[4,-3.7],[4,1.8],[2.3,3.7],[-2.3,3.7],[-4,1.8]],q=o.map(p=>p.map(v=>v*1.28));put(g,rb(12.4,11.4,.6,.4,k.mat('#c5c7c9',{metalness:.7,roughness:.35}),.1),0,0,0);put(g,holed(q,[],.1,HOLE,0),0,0,.62);put(g,rb(5.4,3,.5,.2,m('#e4e4e0',.5)),0,-.3,.65);for(const s of [-1,1])for(const t of [-1,1])put(g,bb(1,.3,.2,GOLD),s*1.4,-.3+t*1.65,.8);X.put('usb',g,rx(x),ry(y),{zoom:4})};
const sc2=(id,x,y)=>{const g=new T.Group;put(g,holed(rr(0,0,25,9.8,.5,3),[rr(0,0,21.6,7,.3,2)],7,PLA,.3),0,0,0);put(g,bb(21.8,7.2,.1,HOLE),0,0,.1);const f=bb(19,5.6,1,m('#4a4a4b',.95));put(g,f,0,-.4,5);for(const s of [-1,1])put(g,bb(2.4,1.2,1,PLA),s*6.4,4,6.2);X.put(id,g,rx(x),ry(y),{zoom:4})};
inlet('ac1',640,1533);inlet('ac2',891.4,1533);rock('pw1',766.6,1498.8,0);rock('pw2',766.6,1567.8,1);tx('PSU 1',1.9,rx(712),ry(1476.5),{w:600});tx('PSU 2',1.9,rx(818.4),ry(1590.7),{w:600});tx('CE',3.4,rx(570),ry(1480),{w:700});
{const a=tx('85-264V ~ AC, 47Hz-63Hz\nFuse 4A T/250V   max. 0,4A-0,2A',1.7,rx(550),ry(1537),{w:600});a.rotation.z=Math.PI/2}
{const x=rx(709.3),y=ry(1583.4),c=X.circ(x,y,2.4,30);X.path([...c,c[0]],.35);X.path([[x,y+1.7],[x,y]],.35);for(const [d,w] of [[0,1.7],[.6,1.1],[1.2,.5]])X.path([[x-w,y-d],[x+w,y-d]],.3)}
{const x=rx(569),y=ry(1579);X.path([[x-1.5,y+2.4],[x+1.5,y+2.4],[x+1.1,y-2.4],[x-1.1,y-2.4],[x-1.5,y+2.4]],.3);X.path([[x-2.4,y+3],[x+2.4,y-3]],.3);X.path([[x+2.4,y+3],[x-2.4,y-3]],.3);X.path([[x-1.9,y-4.3],[x+1.9,y-4.3]],1.1)}
bnc('wckin',1004,1497);bnc('wckout',1003.5,1553);tx('WORDCLOCK',1.7,rx(1006),ry(1590.7),{w:600});tx('I/O LEVEL\n☐ +15 dBu\n☐ +18 dBu\n☐ +24 dBu',1.7,rx(1077.5),ry(1498),{w:600});usb(1075,1564.4);tx('USB',1.7,rx(1075),ry(1590.7),{w:600});
if(opt){tx('IN',1.6,rx(967),ry(1509),{w:600});tx('OUT',1.6,rx(966),ry(1573),{w:600});sc2('madi',1158,1563.5);tx('OUT',1.7,rx(1134),ry(1535),{w:600});tx('IN',1.7,rx(1180),ry(1535),{w:600});tx('MADI',1.7,rx(1158),ry(1590.7),{w:600})}
else{tx('IN',1.7,rx(1037),ry(1479.4),{w:600});tx('OUT',1.7,rx(1040),ry(1542.7),{w:600});bnc('madiin',1155,1497);bnc('madiout',1153,1553.4);tx('IN',1.7,rx(1117.7),ry(1479.4),{w:600});tx('OUT',1.7,rx(1113.3),ry(1542.7),{w:600});tx('MADI',1.7,rx(1152.7),ry(1590.7),{w:600})}
[1955.7,1742,1529,1317.7].forEach((x,i)=>{db('ao'+(i+1),x,1499);db('ai'+(i+1),x,1563.5);tx(['1..8','9..16','17..24','25..32'][i],1.8,rx(x),ry(1530.5),{w:600})});tx('SERIAL NO.',1.8,rx(1425.5),ry(1471.5),{w:600});tx('ANALOG OUTPUT',1.8,rx(1636.5),ry(1471.5),{w:600});tx('ANALOG INPUT',1.8,rx(1636.5),ry(1591.5),{w:600});tx('DirectOut Technologies . ANDIAMO',1.8,rx(1955),ry(1593.5),{w:600});{const p=rr(rx(1423.2),ry(1528),18.3,6.3,.2,2);X.path([...p,p[0]],.28)}
X.done()}
