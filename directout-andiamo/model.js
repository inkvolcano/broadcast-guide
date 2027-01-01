/* 3D model of the third DirectOut ANDIAMO (2022). S = 0.024 units per mm, z = 0 at the front panel.
   Front and back: pictures on page 6 of the hardware guide, 4.134 picture points per mm, checked on the 482.6 mm width, the 44.5 mm height and the 47 mm between the screws of a 25-pin socket.
   Top and sides: product photos of DirectOut. Depth 254 mm: technical data. Needs HDParts, TWKit and panel.js. */
function AN3Model(k){
const Q=AN3P(),{fx,fy}=Q,S=.024,DEP=254,H=44.2,X=TWKit(k,S,{dep:DEP,case:'#4a4b4e',face:'#303134'}),{T,P,F,B,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P;
const FACE=m('#1f2022',.66),FACE2=m('#26272a',.66),CASE=k.mat('#141518',{roughness:.95,metalness:.1}),BLK=m('#0d0e0f',.42),PLA=m('#1b1c1e',.55),GRN='#4fc7a0',WH='#e9ecec',W=482.6;
/* ---------- front ---------- */
const sx=[-232.4,232.2],sy=[15.8,-15.8],slots=[];for(const x of sx)for(const y of sy)slots.push(rr(x,y,9.8,7.4,3.6,8));
{const g=new T.Group,a=W/2,b=H/2,w=22,h=13,c=5,o=[[-a+w,-b],[a-w,-b],[a-w,-b+h-c],[a-w+c,-b+h],[a,-b+h],[a,b-h],[a-w+c,b-h],[a-w,b-h+c],[a-w,b],[-a+w,b],[-a+w,b-h+c],[-a+w-c,b-h],[-a,b-h],[-a,-b+h],[-a+w-c,-b+h],[-a+w,-b+h-c]];
 put(g,holed(rr(0,0,W,H,.6,3),slots,3,FACE2,.3),0,0,-4.2);put(g,holed(o,[],1.2,FACE,.35),0,0,-1.2);F.add(k.part('ears',g,{zoom:14,at:[-228*S,0,0],n:[-.25,.2,1]}))}
const hd=[[132,819,159],[1877,819,159]];
{const g=new T.Group;for(const [x,y,h] of hd){const q=new T.Group,L=h/Q.k,w=13.6,D=26;const s=[[-L/2,0],[L/2,0],[L/2,D-9],[L/2-1.2,D-4.5],[L/2-4.5,D-1.2],[L/2-9,D],[-L/2+9,D],[-L/2+4.5,D-1.2],[-L/2+1.2,D-4.5],[-L/2,D-9]],i=[[-L/2+7,-1],[L/2-7,-1],[L/2-7,D-11],[L/2-11,D-7],[-L/2+11,D-7],[-L/2+7,D-11]];
  const u=holed(s,[i],w-2,BLK,1);u.rotation.set(Math.PI/2,Math.PI/2,0);put(q,u,-w/2+1,0,0);put(g,q,fx(x),fy(y),0)}F.add(k.part('handles',g,{zoom:9,at:[fx(hd[0][0])*S,0,20*S],n:[-.4,.3,1]}))}
X.on(F);X.ink(GRN);tx('DirectOut',4.4,fx(248),fy(751.5),{w:700});tx('TECHNOLOGIES',1.75,fx(268),fy(765),{w:600});
{const p=[[157,884],[300,876.7],[500,871],[700,870.5],[950,880],[1180,892],[1400,899],[1540,898.7],[1700,893],[1850,884]].map(q=>new T.Vector3(fx(q[0]),fy(q[1]),0));X.ink('#'+P.C('#3fb48d').getHexString());X.path(new T.CatmullRomCurve3(p).getPoints(90).map(v=>[v.x,v.y]),.6)}
X.ink(WH);const width=o=>{o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;return (b.max.x-b.min.x)/S};
{const x=fx(329),y=fy(754),a=tx('ANDIAMO',2,0,y,{w:800}),wa=width(a);a.position.x=(x+wa/2)*S;const b=tx('|  ANALOG AUDIO CONVERTER',2,0,y,{w:500});b.position.x=(x+wa+2+width(b)/2)*S}
/* lights: dark lens, and a bright lens on top when lit */
const G0=new T.CircleGeometry(1.15*S,24),MD={},glow=new T.CircleGeometry(1.75*S,24);
const lamp=(g,x,y,c)=>{const o=put(g,cy(1.35,.35,MD[c]||(MD[c]=m({g:'#15301a',y:'#33290d',r:'#3a1512',w:'#2a2d33'}[c],.35)),{top:1.1}),x,y,0),a=new T.Mesh(glow,new T.MeshBasicMaterial({color:P.C(ANDC[c]),transparent:true,opacity:.28,depthWrite:false})),q=new T.Mesh(G0,new T.MeshBasicMaterial({color:P.C(ANDC[c]),toneMapped:false}));for(const e of [a,q])e.userData.ink=1;put(g,a,x,y,.3);put(g,q,x,y,.42);return v=>{q.visible=v>0;a.visible=v>1;if(v)q.material.color.copy(P.C(ANDC[c])).multiplyScalar(v>1?1:.32)}};
/* level lights */
const cols=Q.cols;
const strip=(id,t,rows,yb,at)=>{const g=new T.Group;X.on(g);const ls=[];cols.forEach((c,n)=>{const a=n*8+1,b=n*8+8,x0=fx(c[0]-14),x1=fx(c[7]+15),mid=(x0+x1)/2,s=t+' '+a+' - '+b,hw=s.length*.72+1.6,y=fy(yb);X.path([[x0,y-1.6],[x0,y],[mid-hw,y]],.22);X.path([[mid+hw,y],[x1,y],[x1,y-1.6]],.22);tx(s,1.9,mid,y-.9,{w:600});
  rows.forEach(([lab,yy,col,fn])=>{c.forEach((x,i)=>{const ch=a+i,cc=typeof col=='function'?col(ch):col;if(cc)ls.push([lamp(g,fx(x),fy(yy),cc),fn,ch])});if(n<3)tx(lab,1.8,fx(c[7]+30),fy(yy),{w:600})})});
 const s=st=>{const on=st?.on??1;ls.forEach(([f,fn,ch])=>f(on?fn(ch,st):0))};k.screens.push(s);s();F.add(k.part(id,g,{zoom:11,at:[fx(840)*S,fy(at)*S,0]}));X.on(F)};
const hot=[7,8,11,12,26,31,32],low=[9,15,16,17,21,22],ov=(c,st)=>st?.ip?(st.ip.includes(c)?2:0):hot.includes(c)?2:0,sg=(c,st)=>st?.ip||low.includes(c)?0:hot.includes(c)||c%3==0?2:1,so=(c,st)=>st?.ip||c==22?0:[9,15,16,17].includes(c)?1:2;
strip('meterin','INPUT',[['OVR',796.7,'r',ov],['SIG',816,'g',sg]],779.3,806);strip('meterout','OUTPUT',[['SIG',846.7,'g',so]],829,846.7);cols.forEach((c,n)=>c.forEach((x,i)=>tx(''+(n*8+i+1),2,fx(x),fy(863.3),{w:600})));
/* status lights, in groups */
const gs={};for(const l of Q.L)(gs[l.g]||(gs[l.g]=[])).push(l);const hs=1.85;
for(const [id,a] of Object.entries(gs)){const g=new T.Group,f={},xs=a.map(l=>fx(l.x)),ys=a.map(l=>fy(l.y)),cx=(Math.min(...xs)+Math.max(...xs))/2+3,cyy=(Math.min(...ys)+Math.max(...ys))/2;X.on(g);
 for(const l of a){const x=fx(l.x)-cx,y=fy(l.y)-cyy;f[l.id]=lamp(g,x,y,l.c);const o=tx(l.t,hs,0,y,{w:600});o.geometry.computeBoundingBox();const bw=o.geometry.boundingBox;o.position.x=(x+3.4)*S-bw.min.x}
 const s=st=>{const v=st?.l||AN30;for(const i in f)f[i](v[i]||0)};k.screens.push(s);s();put(F,k.part(id,g,{zoom:3.6,at:[0,0,0]}),cx,cyy,0);X.on(F)}
for(const r of Q.R){const x0=fx(r.x0),x1=fx(r.x1),y=fy(r.y),o=tx(r.t,1.75,0,y-1.45,{w:600});o.geometry.computeBoundingBox();o.position.x=(x0+.5)*S-o.geometry.boundingBox.min.x;X.path([[x0,y-2.3],[x0,y],[x1,y],[x1,y-2.3]],.2)}
for(const [id,t,x,y,yl] of Q.btn){const g=new T.Group;put(g,cy(4.4,.06,HOLE),0,0,.02);put(g,cy(3.9,5.4,m('#26272a',.35),{top:3.5}),0,0,-.6);X.put(id,g,fx(x),fy(y),{zoom:3.6,press:.03});tx(t,1.9,fx(x),fy(yl),{w:700})}
/* ---------- case: smooth top with print that reads from behind, sides full of small holes ---------- */
const BW=430.6,BH=41.2;{const g=new T.Group;put(g,bb(BW,BH,DEP-6,CASE),0,0,-DEP+1.6);
 const flat=(txt,h,x,z,o)=>{const q=P.text(txt,h,{color:WH,...o}),r=new T.Group;r.add(q);r.rotation.set(-Math.PI/2,0,Math.PI);put(g,r,x,BH/2+.12,z);return q};
 flat('DirectOut',14,8,-178,{w:700});flat('TECHNOLOGIES',5.6,-4,-190,{w:600});flat('DirectOut GmbH\n09648 Mittweida | Germany\nwww.directout.eu',3.4,165,-214,{w:500});flat('Made in Germany   CE',3.6,-75,-205,{w:500});
 for(const x of [-150,0,150])for(const z of [-9,-DEP+9]){const s=new T.Group;put(s,cy(3.1,.05,HOLE),0,0,.02);put(s,cy(2.7,.1,m('#3a3c40',.5)),0,0,.03);put(s,cy(1.1,.02,HOLE,{seg:6}),0,0,.14);s.rotation.x=-Math.PI/2;put(g,s,x,BH/2,z)}
 const px=[];for(let i=0;i<72;i++)for(let j=0;j<11;j++)px.push([-16-i*3-(j%2)*1.5,(j-5)*2.7]);
 const hole=new T.CircleGeometry(.95*S,10),im=new T.InstancedMesh(hole,HOLE,px.length*2),M=new T.Matrix4,E=new T.Euler,q=new T.Quaternion,one=new T.Vector3(1,1,1);let n=0;for(const s of [-1,1]){q.setFromEuler(E.set(0,s*Math.PI/2,0));for(const [z,yy] of px)im.setMatrixAt(n++,M.compose(new T.Vector3(s*(BW/2+.06)*S,yy*S,z*S),q,one))}im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;g.add(im);
 for(const s of [-1,1])for(const yy of [10,-10]){const c=new T.Group;put(c,cy(3.4,2.4,BLK,{top:2.5}),0,0,0);put(c,cy(1.3,.05,HOLE,{seg:6}),0,0,2.4);c.rotation.y=s*Math.PI/2;put(g,c,s*BW/2,yy,-DEP+9)}
 root.add(k.part('case',g,{zoom:15,at:[0,BH/2*S,-120*S],n:[.2,1,.4]}))}
/* ---------- back ---------- */
const c0=1005,cy0=1115,sc=4.134,rx=x=>(x-c0)/sc,ry=y=>(cy0-y)/sc;put(B,rb(BW,BH,1.6,.5,m('#2b2c2f',.6),.2),0,0,-1.6);X.on(B);X.ink(WH);
const br=(x0,x1,y,t,h=1.9,d=-1)=>{const a=rx(x0),b=rx(x1),c=(a+b)/2,yy=ry(y),w=t.length*h*.36+1.2;X.path([[a,yy+d*1.6],[a,yy],[c-w,yy]],.22);X.path([[c+w,yy],[b,yy],[b,yy+d*1.6]],.22);tx(t,h,c,yy,{w:600})};
const inlet=(id,x,y)=>{const g=new T.Group;put(g,rb(31.6,34.6,1.6,3.4,PLA,.5),0,0,0);put(g,rb(28,31,1.4,2.4,m('#232427',.5),.4),0,0,1.4);
 const cav=[[-12.2,-8],[12.2,-8],[12.2,4.6],[8,8.4],[-8,8.4],[-12.2,4.6]],up=5;put(g,holed(rr(0,up-.1,26,18.2,.8,4),[cav.map(p=>[p[0],p[1]+up])],2.4,PLA,.2),0,0,2.6);put(g,holed(cav.map(p=>[p[0],p[1]+up]),[],.1,HOLE,0),0,0,2.72);
 for(const [a,b] of [[-7,-1.6],[0,2.6],[7,-1.6]])put(g,bb(1.9,4.4,3,NI),a,b+up,2.8);put(g,rb(24.4,8.8,1.6,.5,m('#2a2b2e',.5),.3),0,-9.4,2.8);put(g,bb(6,2.4,.5,HOLE),0,-4.4,2.9);X.ink('#c9cccd');const on=B;X.on(g,4.4);['Use only with a 250V fuse','Employer uniquement avec','un fusible de 250V'].forEach((t,i)=>tx(t,1.05,0,-7.1-i*2.3,{w:500}));X.on(B);X.ink(WH);
 X.put(id,g,rx(x),ry(y),{zoom:5})};
const rock=(id,x,y,key)=>{const g=new T.Group;put(g,rb(21,15.2,1.6,.6,PLA,.3),0,0,0);put(g,bb(16.4,11,.05,HOLE),0,0,1.62);const q=new T.Group;put(q,rb(15.8,10.4,3.2,.6,m('#101112',.4),.4),0,0,-1.4);X.on(q,1.85);tx('O',4,-4,0,{w:500});tx('I',4,4,0,{w:600});put(g,q,0,0,1.2);const s=st=>q.rotation.y=(st?.pw?.[key]??1)?.13:-.13;k.screens.push(s);s();X.on(B);X.put(id,g,rx(x),ry(y),{zoom:4})};
const db=(id,x,y)=>{const g=new T.Group,d=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};put(g,rb(53,12.4,.8,1.4,CHR,.2),0,0,0);put(g,holed(d(41.6,11,2,2.4),[d(38.6,8.2,1.7,1.8)],5.4,CHR,.3),0,0,.6);put(g,holed(d(38.8,8.4,1.7,1.8),[],4.8,m('#141414',.6),0),0,0,.6);
 for(let i=0;i<25;i++){const px=i<13?(i-6)*2.76:(i-18.5)*2.76,py=i<13?1.42:-1.42;put(g,rg(.95,.5,.2,GOLD),px,py,5.4);put(g,cy(.5,.08,HOLE),px,py,5.42)}
 for(const s of [-1,1]){put(g,cy(2.8,3,NI,{seg:6}),s*23.52,0,.8);put(g,rg(2,1.3,1.8,CHR),s*23.52,0,3.8);put(g,cy(1.3,.1,HOLE),s*23.52,0,3.85)}X.put(id,g,rx(x),ry(y),{zoom:5})};
const bnc=(id,x,y)=>X.put(id,P.bnc(12),rx(x),ry(y),{zoom:3.8});
const sfp=(id,x,y)=>{const g=new T.Group;put(g,holed(rr(0,0,15.4,10.8,.4,2),[rr(0,0,14.2,9.4,.2,2)],1.5,NI,.15),0,0,0);put(g,bb(14.3,9.5,.1,HOLE),0,0,.05);put(g,bb(13.6,6.2,.4,m('#2f3236',.5)),0,1.4,.2);put(g,bb(13.6,2,.4,m('#2f3236',.5)),0,-3.7,.2);for(const e of [-4.4,0,4.4])for(const f of [-1,1])put(g,bb(2.4,.5,1.2,CHR),e,f*5.1,1);X.put(id,g,rx(x),ry(y),{zoom:4})};
const rj=(id,x,y)=>{const j=P.rj45(0);j.scale.set(.9,1.2,1);const g=new T.Group;g.add(j);X.put(id,g,rx(x),ry(y),{zoom:4})};
inlet('ac1',239.5,1113);inlet('ac2',503,1113);rock('pw1',372,1075,0);rock('pw2',372,1153,1);const tri=(x,y,d)=>put(B,holed([[-1.1*d,-1],[1.1*d,0],[-1.1*d,1]],[],.05,new T.MeshBasicMaterial({color:WH}),0),rx(x),ry(y),.06);tri(314,1074,-1);tx('1',1.9,rx(323),ry(1074),{w:600});tx('PSU',1.8,rx(372),ry(1113),{w:600});tx('2',1.9,rx(420),ry(1152.5),{w:600});tri(430,1152.5,1);
{const a=tx('85-264 V ~ AC | 47 Hz-63 Hz\nMAX. 0.4 A - 0.2 A | FUSE 4 AT / 250 V',1.75,rx(136),ry(1113),{w:600});a.rotation.z=Math.PI/2}tx('CE',3.2,rx(160),ry(1049),{w:700});
{const x=rx(161),y=ry(1172);X.path([...X.circ(x,y,2.4,30),X.circ(x,y,2.4,30)[0]],.35);X.path([[x,y+1.7],[x,y]],.35);for(const [d,w] of [[0,1.7],[.6,1.1],[1.2,.5]])X.path([[x-w,y-d],[x+w,y-d]],.3)}
{const x=rx(160),y=ry(1077);X.path([[x-1.5,y+2.4],[x+1.5,y+2.4],[x+1.1,y-2.4],[x-1.1,y-2.4],[x-1.5,y+2.4]],.3);X.path([[x-2.4,y+3],[x+2.4,y-3]],.3);X.path([[x+2.4,y+3],[x-2.4,y-3]],.3);X.path([[x-1.9,y-4.3],[x+1.9,y-4.3]],1.1)}
{const p=rr(rx(592),ry(1144.5),7.3,19,.2,2);X.path([...p,p[0]],.28)}
bnc('wckin',644,1074.5);bnc('wckout',710,1074.5);tx('IN',1.7,rx(618),ry(1103),{w:600});tx('OUT',1.7,rx(683),ry(1103),{w:600});
br(613,746,1041,'WCK',1.7);sfp('madi2',785,1071.5);sfp('madi1',861.5,1071.5);br(749,896,1041,'MADI',1.7);tx('2',1.7,rx(784),ry(1098),{w:600});tx('1',1.7,rx(861),ry(1098),{w:600});
rj('mgmt',678,1143);rj('net2',784.5,1143);rj('net1',861.5,1143);br(749,896,1105.5,'AUDIO NETWORK',1.7);tx('MGMT',1.8,rx(678),ry(1180.5),{w:600});tx('PORT 2',1.8,rx(784.5),ry(1180.5),{w:600});tx('PORT 1',1.8,rx(861.5),ry(1180.5),{w:600});
const DX=[1765.5,1519.7,1273,1026];DX.forEach((x,i)=>{db('ao'+(i+1),x,1072.7);db('ai'+(i+1),x,1147.3);tx(['1..8','9..16','17..24','25..32'][i],1.8,rx(x),ry(1105),{w:600})});br(921,1869,1041,'ANALOG OUTPUT',1.8);br(921,1869,1115.5,'ANALOG INPUT',1.8);
tx('I/O LEVEL   ☐ +15 dBu    ☐ +18 dBu    ☐ +24 dBu',1.8,rx(1023),ry(1180.5),{w:600});tx('MADE IN GERMANY',1.8,rx(1704),ry(1180.5),{w:600});tx('DirectOut',2.6,rx(1822),ry(1179),{w:700});tx('TECHNOLOGIES',1,rx(1838),ry(1186),{w:600});
X.done()}
