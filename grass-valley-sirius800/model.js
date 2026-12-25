/* 3D model of the Snell (now Grass Valley) Sirius 830, 840 and 850 frames. 1 unit = 30 mm.
   Sizes: manual pages 277 to 280. Doors: pixels of the photo on page 21. Backs: pixels of the drawings on pages 35, 38 and 41.
   Modules next to the frame: order from pages 55, 90, 92, 95, 97 and 99, lamps from pages 148, 155, 220, 222, 228, 238 and 270. */
function Sirius800Model(k,id){
const T=k.T,S=k.scene,put=k.put,M=k.mat,ST=M('#7f8688',{metalness:.4,roughness:.5}),S2=M('#62696c',{metalness:.4,roughness:.5}),WH=M('#c9cbc8',{roughness:.45,side:T.DoubleSide}),BK='#0c0d0e',CH=M('#c9cfd0',{metalness:.8,roughness:.25}),PCB='#1b5a2b',P2='#3b8a4c',BL='#1d35b8',NM='#eef1f0',FB='#1c7fb4';
const Q={
s830:{H:668.1,D:540.2,W:481,f:[241,721,836,1551],r:[610,1403,83,1262]},
s840:{H:1198,D:546.7,W:482,f:[760,1238,376,1551],r:[172,843,104,1850]},
s850:{H:1511,D:545,W:482,f:[1273,1751,54,1551],r:[107,656,82,1952]}}[id],N3=id=='s830',EX=id=='s850';
const w=447/30,wd=Q.W/30,H=Q.H/30,D=527.5/30,Z=D/2;
const pill=(p,s,x,y,z,h,r=0,al)=>{const g=new T.Group,t=k.text(s,{h,color:NM}),q=t.geometry.parameters,W=q.width+h*.7,L=q.height+h*.1;g.add(k.rbox(W,L,.02,Math.min(.08,L/3),'#2b2f32',0));put(g,t,0,0,.026);g.rotation.z=r;return put(p,g,al?x+al*W/2:x,y,z)};
/* ---------- body ---------- */
put(S,k.box(w,H,D-.1,ST),0,0,0);
/* mounting ears, just behind the door */
for(const s of [-1,1])put(S,k.box((wd-w)/2+.1,H,.08,S2),s*(w/2+(wd-w)/4-.05),0,Z-.2);
/* vents on the side that the drawings show: [z0,z1,y0,y1] in pixels of page 277 to 279 */
{const V={s830:{b:[184,326,529,707],v:[[229,278,533,551],[229,278,560,586]]},s840:{b:[886,1022,460,767],v:[[925,981,463,496],[925,981,604,657]]},s850:{b:[1553,1675,452,800],v:[[1590,1634,500,555],[1590,1634,655,698]]}}[id],g=new T.Group,zz=p=>-Z+(p-V.b[0])/(V.b[1]-V.b[0])*D,yy=p=>H/2-(p-V.b[2])/(V.b[3]-V.b[2])*H;
 for(const [a,b,c,d] of V.v){const z0=zz(a),z1=zz(b),y0=yy(d),y1=yy(c),W=z1-z0,L=y1-y0,e=new T.Group;e.add(k.box(.04,L,W,S2));for(let i=0;i<14;i++)for(let j=0,n=Math.round(L/.36);j<n;j++)put(e,k.box(.02,L/n*.74,W/14*.74,BK),-.03,(j-(n-1)/2)*L/n,(i-6.5)*W/14);put(g,e,-w/2-.02,(y0+y1)/2,(z0+z1)/2)}
 k.part('d-vent',(S.add(g),g),{az:-90,el:4,zoom:26,n:[-1,0,0]})}
/* ---------- door ---------- */
const [fx0,fx1,fy0,fy1]=Q.f,X=p=>((p-fx0)/(fx1-fx0)-.5)*wd,Y=p=>(.5-(p-fy0)/(fy1-fy0))*H,zc=x=>.95+.62*(1-(2*x/wd)**2);
/* window: x0,x1, top at the sides, top in the middle, bottom at the sides, bottom in the middle, corner kept free for the lock */
const WN={s830:[[267,697,905,885,1003,992,'tr',663,928],[267,697,1018,1003,1122,1107],[267,697,1382,1394,1490,1503,'br',663,1462]],
s840:[[787,1213,433,415,535,520],[787,1213,545,528,645,632,'bl',870,597],[787,1213,897,912,1003,1016],[787,1213,1013,1027,1120,1133],[787,1213,1129,1142,1236,1247,'bl',870,1190],[787,1213,1285,1297,1388,1401],[787,1213,1398,1412,1505,1520]],
s850:[[1300,1727,113,93,213,198],[1300,1727,340,323,443,430],[1300,1727,455,440,560,546],[1300,1727,818,832,922,937],[1300,1727,935,950,1041,1055],[1300,1727,1052,1065,1158,1172],[1300,1727,1284,1297,1388,1402],[1300,1727,1398,1412,1505,1520]]}[id];
{const R=9,e=.02,xs=[];for(let i=0;i<=48;i++)xs.push(fx0+(fx1-fx0)*i/48);
 const a=WN[0][0],b=WN[0][1];for(const t of [0,.06,.2,.45,.75,1]){xs.push(a+e+R*t,b-e-R*t)}xs.push(a-e,b+e);for(const q of WN)if(q[6])xs.push(q[7]-e,q[7]+e);xs.sort((p,q)=>p-q);
 const win=(q,x)=>{const m=(q[2]+q[4])/2;if(x<q[0]||x>q[1])return[m,m];const u=(2*x-q[0]-q[1])/(q[1]-q[0]),d=Math.min(x-q[0],q[1]-x),c=d<R?R-Math.sqrt(R*R-(R-d)**2):0;let t=q[2]+(q[3]-q[2])*(1-u*u)+c,l=q[4]+(q[5]-q[4])*(1-u*u)-c;if(q[6]=='tr'&&x>q[7])t=Math.max(t,q[8]);if(q[6]=='br'&&x>q[7])l=Math.min(l,q[8]);if(q[6]=='bl'&&x<q[7])l=Math.min(l,q[8]);return[t,l]};
 const col=xs.map(x=>[fy0,...WN.flatMap(q=>win(q,x)),fy1]),P=[],I=[],strip=f=>{const o=P.length/3;xs.forEach((x,i)=>{for(const v of f(X(x),col[i]))P.push(...v)});for(let i=0;i<xs.length-1;i++){const j=o+i*2;I.push(j,j+1,j+2,j+2,j+1,j+3)}};
 for(let j=0;j<=WN.length;j++)strip((x,c)=>[[x,Y(c[2*j]),zc(x)],[x,Y(c[2*j+1]),zc(x)]]);
 for(let j=1;j<=2*WN.length;j++)strip((x,c)=>[[x,Y(c[j]),zc(x)],[x,Y(c[j]),zc(x)-.3]]);
 strip((x,c)=>[[x,H/2,zc(x)],[x,H/2,0]]);strip((x,c)=>[[x,-H/2,zc(x)],[x,-H/2,0]]);
 for(const s of [-1,1]){const o=P.length/3,x=s*wd/2;P.push(x,H/2,zc(x),x,H/2,0,x,-H/2,zc(x),x,-H/2,0);I.push(o,o+1,o+2,o+2,o+1,o+3)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();k.part('d-door',put(S,k.mesh(g,WH),0,0,Z),{zoom:H*2,n:[0,0,1]});
 /* perforated sheet behind the windows */
 const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#8b9092';x.fillRect(0,0,32,32);x.fillStyle='#17191b';for(const [a,b] of [[8,8],[24,24]]){x.beginPath();x.arc(a,b,6.6,0,7);x.fill()}
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;const gs=new T.Group;for(const q of WN){const p=[],uv=[],ii=[];for(let i=0;i<=24;i++){const xx=X(q[0]-3)+(X(q[1]+3)-X(q[0]-3))*i/24;for(const y of [Y(Math.min(q[2],q[3])-3),Y(Math.max(q[4],q[5])+3)]){p.push(xx,y,zc(xx)-.27);uv.push(xx/.26,y/.26)}if(i<24){const j=i*2;ii.push(j,j+1,j+2,j+2,j+1,j+3)}}const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ii);e.computeVertexNormals();const m=new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.3});gs.add(k.mesh(e,m))}
 k.part('d-win',put(S,gs,0,0,Z),{zoom:H*1.6,n:[0,0,1]})}
const zf=(x,o)=>Z+zc(x)+(o||0),on=(o,px,py,dz=0)=>{const x=X(px);o.rotation.y=Math.atan(.62*8*x/wd/wd);return put(S,o,x,Y(py),zf(x,dz))};
for(const [a,b] of {s830:[[677,909],[677,1478]],s840:[[827,620],[826,1217]],s850:[[1335,271],[1335,1220]]}[id]){const g=new T.Group;g.add(k.cyl(.42,.08,CH));put(g,k.cyl(.3,.16,CH),0,0,.06);if(!N3){const h=k.rbox(.78,.3,.2,.12,M('#a9afb1',{metalness:.6,roughness:.35}));put(g,h,0,0,.2);for(const s of [-1,1])put(g,k.cyl(.06,.02,BK),1.05,s*.19,0)}else put(g,k.box(.1,.34,.05,BK),0,0,.22);k.part('d-lock',on(g,a,b),{zoom:10})}
if(!N3){const [a,b,c,d]=EX?[1318,1718,621,757]:[805,1205,707,843];for(const x of [a,b]){const L=Y(c)-Y(d),g=new T.Group;put(g,k.rbox(.62,L*.8,.55,.27,'#17191b',.15),0,0,1);for(const s of [-1,1])put(g,k.rbox(.62,.8,1.3,.27,'#17191b',.12),0,s*(L/2-.4),0);k.part('d-grip',on(g,x,(c+d)/2),{zoom:16})}}
/* maker's name and model name on the door */
{const [a,b]={s830:[390,1236],s840:[907,762],s850:[1420,675]}[id],g=new T.Group,DB='#233f55';put(g,k.box(1.25,.42,.012,DB),.02,.5,0);put(g,k.box(.4,.7,.012,DB),-.42,.2,0);put(g,k.box(.95,.7,.012,DB),.92,-.12,0);put(g,k.box(1.2,.62,.012,'#77756f'),-.82,-.42,0);put(g,k.box(1.5,.36,.014,DB),.2,0,.001);put(g,k.text('snell',{h:.46,color:NM}),.2,.02,.016);put(g,k.text('Sirius '+id.slice(1),{h:.5,color:'#4a5054'}),0,-1.55,.01);on(g,a,b,.02)}
/* Door PC: 173.3 x 130 mm */
{const [a,b]={s830:[572.5,1252],s840:[1090,774.5],s850:[1603,688.5]}[id],g=new T.Group,W=173.3/30,L=130/30;g.add(k.frame?k.box(W+.14,L+.14,.06,'#2b2f32'):k.box(W+.14,L+.14,.06,'#2b2f32'));
 put(g,k.screen(W,L,800,(c,cw,ch)=>{c.fillStyle='#ccd5e8';c.fillRect(0,0,cw,ch);const box=(x,y,X,Y,t)=>{c.strokeStyle='#111';c.lineWidth=2;c.strokeRect(x,y,X-x,Y-y);c.fillStyle='#111';c.textAlign='left';c.font='13px Arial';c.fillText(t,x,y-6)},bt=(x,y,X,Y,t,f)=>{c.fillStyle=f||'#c4c4c6';c.fillRect(x,y,X-x,Y-y);c.strokeStyle='#777';c.lineWidth=1.5;c.strokeRect(x,y,X-x,Y-y);c.fillStyle='#111';c.textAlign='center';c.font='13px Arial';t.split('\n').forEach((s,i,l)=>c.fillText(s,(x+X)/2,(y+Y)/2+4+(i-(l.length-1)/2)*16))};
  box(31,20,450,131,'Signals');box(31,158,450,270,'Status');box(31,298,EX?317:182,410,'Redundant Crosspoint Control');box(31,438,450,549,'Miscellaneous');box(531,208,700,EX?460:380,'Alarms');
  [['Video Inputs','MADI Inputs','References',42],['Alarms','Modules','Temperature',182],['Crosspoint Video\nMain','Crosspoint Video\nExpansion','',322],['Catsii','Dial-Up Routing\n(Video)','Dial Up Monitor',461]].forEach(r=>[51,181,311].forEach((x,i)=>{if(r[i]&&(EX||i!=1||r[3]!=322))bt(x,r[3],x+120,r[3]+69,r[i])}));bt(EX?331:311,322,EX?450:431,391,'Nucleus Info');bt(551,222,609,281,'Fans','#0be02a');bt(618,222,680,281,'Power\nSupplies','#0be02a');bt(551,302,680,361,'Redundant\nCrosspoint - Video\n(Main)','#0be02a');if(EX)bt(551,382,680,441,'Redundant\nCrosspoint - Video\n(Expansion)','#0be02a');bt(671,521,790,590,'Exit');
  c.fillStyle='#111';c.font='22px Arial';c.textAlign='center';c.fillText('Sirius '+id.slice(1)+' Main Menu',645,37);c.fillStyle='#035f83';c.fillRect(562,53,86,28);c.fillRect(562,53,20,56);c.fillRect(640,102,60,58);c.fillRect(580,102,80,34);c.fillStyle='#a3b2b6';c.fillRect(522,116,86,55);c.fillStyle='#fff';c.font='bold 30px Arial';c.fillText('snell',620,130)}),0,0,.036);
 k.part('d-pc',on(g,a,b,.02),{zoom:16})}
/* ---------- back ---------- */
const [rx0,rx1,ry0,ry1]=Q.r,f=k.face(null,'right',0,0,-Z+.04),x=p=>((p-rx0)/(rx1-rx0)-.5)*w,y=p=>(.5-(p-ry0)/(ry1-ry0))*H,ux=w/(rx1-rx0),uy=H/(ry1-ry0),P=(o,a,b,z=.05)=>put(f,o,x(a),y(b),z),RB=(p,a,b,c,d,z,t,m,r=.02)=>put(p,k.rbox((b-a)*ux,(d-c)*uy,t,r,m,.01),x((a+b)/2),y((c+d)/2),z),PT=(i,o,a,b,o2)=>k.part(i,P(o,a,b),{zoom:7,...o2});
/* one mesh with many copies of simple round parts */
const many=(list,m)=>{const pos=[],nor=[],idx=[];for(const [g0,px,py,pz] of list){const o=pos.length/3,a=g0.attributes.position.array,n=g0.attributes.normal.array;for(let i=0;i<a.length;i+=3){pos.push(a[i]+px,a[i+1]+py,a[i+2]+pz);nor.push(n[i],n[i+1],n[i+2])}for(const i of g0.index.array)idx.push(i+o)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return[g,typeof m=='string'?M(m):m]};
const cy=(r,h,n=14)=>{const g=new T.CylinderGeometry(r,r,h,n);g.rotateX(Math.PI/2);g.translate(0,0,h/2);return g},bx=(a,b,c)=>new T.BoxGeometry(a,b,c);
const inst=(p,q)=>{const m=k.mesh(q[0],q[1]);p.add(m)};
const NI=M('#b58f4a',{metalness:.7,roughness:.35});
let G24={};
const bncCol=(ys,key)=>G24[key]??=[many(ys.map(v=>[cy(.17,.5),0,v,.06]),NI),many(ys.map(v=>[cy(.235,.12,6),0,v,.05]),'#26292b'),many(ys.map(v=>[cy(.125,.02),0,v,.555]),BK),many(ys.map(v=>[cy(.035,.05,8),0,v,.555]),CH),many(ys.flatMap(v=>[-.19,.19].map(s=>[bx(.07,.06,.06),s,v,.46])),NI)];
/* a rear panel with 24 BNCs: x centre, y of the first and last BNC, y range of the panel, three square openings that are not used */
const col=(part,cx,a,b,c,d,sq,pw)=>{const g=new T.Group,W=pw*ux*.94,mid=(c+d)/2;put(g,k.rbox(W,(d-c)*uy-.04,.05,.02,S2,.005),0,0,0);const ys=Array.from({length:24},(_,i)=>y(a+(b-a)*i/23)-y(mid));bncCol(ys,part+c).forEach(q=>inst(g,q));if(sq)inst(g,many(sq.map(v=>[bx(W*.66,.4,.03),0,y(v)-y(mid),.05]),BK));for(const s of [-1,1])put(g,k.cyl(.06,.04,CH,{seg:10}),0,s*((d-c)*uy/2-.13),.04);put(f,g,x(cx),y(mid),.02);k.part(part,g,{zoom:12,n:[0,0,1],at:[0,ys[6],.5]});return g};
const rj=(i,a,b,s=.5,o2)=>{const o=new T.Group;o.add(k.rbox(s,s*.92,.14,.02,'#c9cdce',.01));put(o,k.box(s*.74,s*.4,.02,BK),0,s*.06,.14);put(o,k.box(s*.26,s*.14,.02,BK),0,-s*.2,.14);for(let j=0;j<8;j++)put(o,k.box(.014,.05,.01,'#d9b45a'),(j-3.5)*s*.08,s*.2,.152);o.rotation.z=-Math.PI/2;return PT(i,o,a,b,o2)},
 ds=(i,n,a,b,l)=>{const o=k.dsub(l,.3,n);o.rotation.z=-Math.PI/2;return PT(i,o,a,b)},bn=(i,a,b)=>{const o=k.bnc();o.scale.set(.82,.82,.95);return PT(i,o,a,b)},
 fuse=(a,b)=>{const o=new T.Group;o.add(k.cyl(.27,.16,'#1b1d1f'));put(o,k.cyl(.19,.12,'#2b2f32'),0,0,.16);put(o,k.box(.24,.05,.02,BK),0,0,.28);return PT('r-fuse',o,a,b)};
const pwr=(a,b,W,L,lever)=>{const o=new T.Group,q=W*ux,l=L*uy;o.add(k.rbox(q,l,.5,.08,'#24282a',.03));put(o,k.rbox(q*.72,l*.7,.12,.06,BK),0,0,.5);for(const s of [-1,1]){put(o,k.cyl(l*.2,.1,'#3a4043'),s*q*.15,0,.6);put(o,k.cyl(l*.1,.06,'#c98a3a'),s*q*.15,0,.68);for(const t of [-1,1])put(o,k.screw(.06),s*q*.42,t*l*.38,.5)}if(lever)for(const t of [-1,1])put(o,k.box(.5,.1,.3,CH),q/2+.2,t*l*.2,.12);return PT('r-pwr',o,a,b,{zoom:12})};
/* 48 DIN 1.0/2.3 connectors on one wide panel */
const mv=(a,b,c,d,x0,x1,off)=>{const g=new T.Group,m=(a+b)/2,mm=(c+d)/2,st=(x1-x0)/23,L=[];put(g,k.rbox((b-a)*ux,(d-c)*uy-.04,.06,.02,S2,.005),0,0,0);for(let i=0;i<24;i++){L.push([x(x0+st*i)-x(m),(d-c)*uy*.23]);L.push([x(x0+off+st*i)-x(m),-(d-c)*uy*.23])}inst(g,many(L.map(([p,q])=>[cy(.1,.34,12),p,q,.05]),NI));inst(g,many(L.map(([p,q])=>[cy(.07,.01,10),p,q,.39]),BK));for(const s of [-1,1])put(g,k.cyl(.17,.12,CH),s*((b-a)*ux/2-.4),s*-(d-c)*uy*.18,.05);put(f,g,x(m),y(mm),.02);k.part('r-mv',g,{zoom:18})};
/* fan tray: two fans in a blue case */
const tray=(a,b,c,d,cs,r)=>{const g=new T.Group,m=(a+b)/2,mm=(c+d)/2,W=(b-a)*ux,L=(d-c)*uy;const s=k.shape([[-W/2,-L/2],[W/2,-L/2],[W/2,L/2],[-W/2,L/2]]);for(const q of cs){const p=new T.Path;p.absarc(x(q)-x(m),0,r*uy,0,Math.PI*2);s.holes.push(p)}g.add(k.ext(s,.5,FB,.02));
 for(const q of cs){const e=new T.Group,R=r*uy;e.add(k.cyl(R,.02,BK));const h=new T.Group;for(let i=0;i<7;i++){const v=k.box(R*.62,R*.42,.05,'#2b2f32');const t=new T.Group;put(t,v,R*.6,0,0);v.rotation.x=.5;t.rotation.z=i/7*Math.PI*2;h.add(t)}put(e,h,0,0,.2);put(e,k.cyl(R*.32,.3,'#1b1d1f'),0,0,.05);
  if(N3)for(let i=1;i<=5;i++)put(e,k.mesh(new T.TorusGeometry(R*(.2+i*.155),.028,6,40),CH),0,0,.53);if(N3)for(const z of [Math.PI/4,-Math.PI/4]){const v=k.box(R*2.35,.05,.04,CH);v.rotation.z=z;put(e,v,0,0,.5)}for(const u of [-1,1])for(const v of [-1,1])put(e,k.screw(.08),u*R*.86,v*L*.42,.5);put(g,e,x(q)-x(m),0,.01)}
 const hx=x((cs[0]+cs[1])/2)-x(m);put(g,k.box(W*.09,L*.36,.12,CH),hx,0,.5);for(const v of [-.4,-.24,.24,.4])put(g,k.cyl(.07,.04,BK),hx,v*L,.5);put(f,g,x(m),y(mm),.02);k.part('r-fan',g,{zoom:22})};
const box=(part,a,b,c,d,rows,n)=>{const g=new T.Group,W=(b-a)*ux,L=(d-c)*uy,p=W/n;put(g,k.rbox(W,L-.03,.05,.02,S2,.005),0,0,0);const o=[];for(let i=0;i<n;i++)for(let j=0;j<rows;j++)o.push([bx(p*.6,L/rows*.62,.03),(i-(n-1)/2)*p,((rows-1)/2-j)*L/rows,.05]);inst(g,many(o,BK));put(f,g,x((a+b)/2),y((c+d)/2),.02);k.part(part,g,{zoom:16,n:[0,0,1]})};
if(N3){
 for(const [c,d] of [[100,135],[137,171],[173,208]])mv(616,1397,c,d,666,1358,-15);
 for(const a of [667.5,790.5,914,1037.5])pwr(a,240,85,56,1);
 {const g=new T.Group,m=1248.5,mm=235.5;g.add(k.rbox(263*ux,37*uy,.07,.02,S2));for(const s of [-1,1])put(g,k.cyl(.17,.14,CH),s*(263*ux/2-.24),0,.05);const q=(o,a)=>put(g,o,x(a)-x(m),0,.06);const e=new T.Group;e.add(k.rbox(.46,.42,.14,.02,'#c9cdce'));put(e,k.box(.34,.2,.02,BK),0,.02,.14);q(e,1154);[1181,1198,1216,1234].forEach(a=>{const c=new T.Group;c.add(k.cyl(.11,.34,NI));put(c,k.cyl(.07,.01,BK),0,0,.34);q(c,a)});[1258,1286,1314,1342].forEach(a=>{const c=k.bnc();c.scale.set(.82,.82,.95);q(c,a)});P(g,m,mm,.02);k.part('r-1237',g,{zoom:12})}
 tray(623,994,276,445,[706,909],79);tray(1020,1393,276,445,[1104,1308],79);
 RB(f,970,1044,471,1250,0,.06,S2);
 for(let i=0;i<24;i++){const cx=i<12?1370-i*28.36:952-(i-12)*28.27;col(i%2?'r-out':'r-in',cx,498,1150,471,1248,i%2?[1178,1200,1222]:[1200],28.2)}
 ds('r-psua',25,985,560,1.55);ds('r-psub',25,1018,560,1.55);ds('r-alm',25,985,665,1.55);[649,706,763,820].forEach(b=>ds('r-485',9,1023,b,.75));fuse(985,814);fuse(985,853);rj('r-door',988,895);for(let i=0;i<8;i++)bn('r-ref',1022,867+i*28.3);rj('r-eth',1018,1113);rj('r-eth',1018,1143);ds('r-aesb',9,1023,1187,.75);bn('r-aesu',1022,1230);
 pill(S,'BACK: INPUTS AND OUTPUTS SIDE BY SIDE',0,-H/2-.45,-Z-.3,.32).rotation.y=Math.PI;
}else{
 const K=EX?{mv:[[543,562],[565,584]],mx:[110,656,142,625,-10],pc:[144,230,317,421,508,595],pw:[612.5,60,38],fan:[481,698,1336],fh:[115,53],tr:[[113,370,170,313],[392,652,449,591]],nu:[757,785],i:[800,1257,788,1274],o:[1417,1874,1405,1891],ex:[1893,1948],L:342,R:638,st:19.7,cw:[110,357,412,659],ct:[364,406]}
 :{mv:[[115,146],[147,177],[179,205]],mx:[178,838,219,805,-13],pc:[221,325,430,557,662,767],pw:[235,75,42],fan:[336,1107],fh:[139,66],tr:[[181,497,254,427],[520,838,589,764]],nu:[410,447],i:[457,1015,449,1031],o:[1197,1753,1182,1773],ex:[1776,1839],L:462,R:821,st:24,cw:[180,475,540,838],ct:[477,538]};
 for(const [c,d] of K.mv)mv(K.mx[0],K.mx[1],c,d,K.mx[2],K.mx[3],K.mx[4]);K.pc.forEach(a=>pwr(a,K.pw[0],K.pw[1],K.pw[2]));
 for(const c of K.fan)for(const t of K.tr)tray(t[0],t[1],c-K.fh[0]/2,c+K.fh[0]/2,[t[2],t[3]],K.fh[1]);
 box('r-nu',K.cw[0],K.cw[1],K.nu[0],K.nu[1],1,12);box('r-nu',K.cw[2],K.cw[3],K.nu[0],K.nu[1],1,12);
 for(let i=0;i<24;i++){const cx=i<12?K.R-i*K.st:K.L-(i-12)*K.st;col('r-in',cx,...K.i,null,K.st);col('r-out',cx,...K.o,null,K.st)}
 for(const j of [0,2])box(EX?'r-expin':'r-nu',K.cw[j],K.cw[j+1],K.ex[0],K.ex[1],3,12);
 RB(f,K.ct[0],K.ct[1],K.nu[0],K.i[3],0,.06,S2);RB(f,K.ct[0],K.ct[1],K.o[2],K.ex[1],0,.06,S2);
 const A=EX?{rj:[378,794,813,832,852],alm:[377,923],b:[377,992],a:[377,1064],id:[379,1113],d:[371,1147],f:[392,1211,1236],u:[392,1412],bl:[392,1442],e:[390,1473,1494],r:[1513,19.85],s:[392,1684,1722,1762,1801],n:[390,1833],x:[392,1853],m:[1870,1889.5,1909,1929]}
 :{rj:[504,448,472,497,522],alm:[503,607],b:[505,685],a:[505,775],id:[506,837],d:[494,878],f:[521,955,985],u:[521,1197],bl:[521,1233],e:[517,1271,1297],r:[1320,24],s:[521,1525,1572,1620,1668],n:[517,1706],x:[521,1730],m:[1752,1775.5,1799,1823]};
 A.rj.slice(1).forEach(b=>rj('r-net',A.rj[0],b));ds('r-alm',25,...A.alm,1.55);ds('r-psub',25,...A.b,1.55);ds('r-psua',25,...A.a,1.55);
 {const o=new T.Group;o.add(k.cyl(.2,.1,'#c9cdce'));put(o,k.cyl(.13,.05,'#3a4043'),0,0,.1);put(o,k.box(.04,.18,.02,NM),0,0,.15);PT('r-id',o,...A.id)}
 rj('r-door',...A.d);fuse(A.f[0],A.f[1]);fuse(A.f[0],A.f[2]);bn('r-aesu',...A.u);ds('r-aesb',9,...A.bl,.75);rj('r-eth',A.e[0],A.e[1]);rj('r-eth',A.e[0],A.e[2]);for(let i=0;i<8;i++)bn('r-ref',A.u[0],A.r[0]+i*A.r[1]);A.s.slice(1).forEach(b=>ds('r-485',9,A.s[0],b,.75));rj('r-enu',...A.n);{const o=k.port(.42,.34,'#a4abad');PT('r-enu',o,...A.x)}A.m.forEach(b=>bn('r-mon',A.u[0],b));
 if(EX){for(const j of [0,1])for(let i=0;i<12;i++){const cx=(j?638:345)-i*19.75,g=new T.Group,W=19.75*ux*.94,L=(410-92)*uy;g.add(k.rbox(W,L,.05,.02,S2,.005));for(const v of [125,150,174]){put(g,k.box(W*.72,.36,.16,'#aeb4b6'),0,y(v)-y(251),.1);put(g,k.box(W*.5,.2,.02,BK),0,y(v)-y(251),.19)}P(g,cx,251,.02);k.part('r-exp',g,{zoom:14,n:[0,0,1],at:[0,y(150)-y(251),.2]})}RB(f,355,410,92,410,0,.06,S2)}
 const cap=(s,b)=>{const g=pill(S,s,-w/2-2.2,y(b),-Z-.2,.42,0,-1);g.rotation.y=Math.PI};
 cap('INPUTS',(K.i[0]+K.i[1])/2);cap('OUTPUTS',(K.o[0]+K.o[1])/2);if(EX)cap('EXPANSION\nOUTPUTS',250);
}
/* ---------- the modules, seen from the front with door and fans taken away; they stand next to the frame ---------- */
{const LC={r:'#e23b2e',g:'#2fd14a',y:'#f2cf33',b:'#4a7dff'},gx=wd/2+2.4+w/2,g=k.group(S,gx,0,Z-1),WD=w-.5,BD=380/30;
 const lamp=(p,c,a,b)=>put(p,k.cyl(.055,.05,M(LC[c],{emissive:LC[c],emissiveIntensity:.45}),{seg:10}),a,b,.02);
 const hz=(part,yy,a,b,lp,sd)=>{const e=new T.Group,L=b-a;put(e,k.box(L,.09,BD,PCB),0,0,-BD/2);for(const s of [-1,1]){put(e,k.rbox(L*.24,.2,.16,.04,CH),s*L*.38,0,-.1);put(e,k.box(.12,.34,.3,CH),s*(L/2-.12),0,-.02)}put(e,k.box(L*.5,.05,.04,P2),0,-.05,0);lp.split('').forEach((c,i)=>c!=' '&&lamp(e,c,-L*.235+i*Math.min(.36,L*.036),.04));if(sd)put(e,k.box(.8,.07,.06,'#2b2f32'),L*.16,.05,.02);put(g,e,(a+b)/2,yy,0);k.part(part,e,{zoom:L>9?18:11,n:[0,0,1],at:[-L*.12,0,0]})};
 const vt=(part,xx,a,b,lp,m)=>{const e=new T.Group,L=a-b;put(e,k.box(.08,L-.1,BD,m||PCB),0,0,-BD/2);for(const s of [-1,1]){put(e,k.rbox(.18,L*.16,.16,.04,CH),0,s*L*.41,-.1);put(e,k.box(.32,.12,.3,CH),0,s*(L/2-.1),-.02)}lp.split('').forEach((c,i)=>c!=' '&&lamp(e,c,0,L*.3-i*.24));put(g,e,xx,(a+b)/2,0);k.part(part,e,{zoom:12,n:[0,0,1],at:[0,L*.22,0]});return e};
 const XV='rggg yrybryr',MO='gyr',MX='gyrygr',XA='ggyrrg',FO=N3?'gyrg':'gyryrg',half=(yy,part)=>{hz(part,yy,-WD/2,-.1,XA,1);hz(part,yy,.1,WD/2,XA,1)};
 const ctl=(xx,a)=>{const L=3.6,e=new T.Group;put(e,k.box(.08,L,9,P2),0,0,-4.5);put(e,k.box(.4,.12,.3,CH),0,L/2-.1,0);put(e,k.box(.26,.5,.16,'#aeb4b6'),0,L*.27,0);put(e,k.box(.14,.38,.02,BK),0,L*.27,.09);for(let i=0;i<8;i++)lamp(e,i==0?'g':i<3?'g':'gggyy'[i-3]||'g',0,L*.1-i*.24);put(e,k.cyl(.05,.05,'#d9dcda'),.12,L*.1,.0);put(g,e,xx,a-L/2,0);k.part('c-ctl',e,{zoom:15,n:[0,0,1]})};
 const TX=(s,a)=>pill(g,s,WD/2+.7,a,0,.42,0,1);
 const slots=(a,b,fn)=>{for(let i=0;i<24;i++){const xx=i<12?-WD/2+.3+i*.555:WD/2-.3-(23-i)*.555;fn(i,xx,a,b)}};
 if(N3){const Y0=H/2-.5;[0,1,2].forEach(i=>hz('c-mv',Y0-i*.75,-WD/2,WD/2,MO));hz('c-mvx',Y0-2.5,-WD/2,WD/2,MX);hz('c-xvr',Y0-3.6,-WD/2,WD/2,XV,1);hz('c-xv',Y0-4.5,-WD/2,WD/2,XV,1);half(Y0-5.5,'c-xa');
  const a=Y0-6.7,b=-H/2+.5;slots(a,b,(i,xx)=>vt(i%2?'c-out':'c-in',xx,a,b,'gyr',i%2?P2:PCB));for(const s of [-.26,.26]){vt('c-fan',s*1.1,a,a-5,FO,BL);ctl(s*1.1,a-5.4)}
  TX('MULTIVIEWER',Y0-.75);TX('MULTIVIEWER CROSSPOINT\nOR MONITORING',Y0-2.5);TX('VIDEO CROSSPOINTS',Y0-4.05);TX('AUDIO CROSSPOINTS',Y0-5.5);TX('INPUTS AND OUTPUTS\nIN TURN',(a+b)/2)}
 else{const io=(p,a,b)=>slots(a,b,(i,xx)=>vt(p,xx,a,b,p=='c-in'?'gyryr':'gyryr',p=='c-in'?PCB:P2)),yr=v=>y(v);
  let ta,tb,ia,ib,xa,oa,ob;
  if(EX){slots(0,0,(i,xx)=>vt('c-exp',xx,yr(92),yr(405),'gyryr'));const t=yr(425);for(let i=0;i<5;i++)hz('c-xe',t-i*.62,-WD/2,WD/2,XV,1);TX('EXPANSION OUTPUTS',yr(250));TX('EXPANSION CROSSPOINTS',t-1.2);const m=yr(560);[0,1].forEach(i=>hz('c-mv',m-i*.75,-WD/2,WD/2,MO));hz('c-mvx',m-1.9,-WD/2,WD/2,MX);TX('MULTIVIEWER',m-.4);TX('MULTIVIEWER CROSSPOINT\nOR INPUT MONITOR',m-1.9);ia=yr(700);ib=yr(1262);xa=yr(1282);oa=yr(1405);ob=yr(1930)}
  else{const m=yr(125);[0,1,2].forEach(i=>hz('c-mv',m-i*.75,-WD/2,WD/2,MO));hz('c-mvx',m-2.6,-WD/2,WD/2,MX);TX('MULTIVIEWER',m-.75);TX('MULTIVIEWER CROSSPOINT\nOR INPUT MONITOR',m-2.6);ia=yr(420);ib=yr(1020);xa=yr(1042);oa=yr(1180);ob=yr(1832)}
  io('c-in',ia,ib);for(const s of [-.32,.32])vt('c-fan',s,ia,ib,FO,BL);half(xa,'c-xa');for(let i=0;i<5;i++)hz(i==2?'c-xvr':'c-xv',xa-.7-i*.6,-WD/2,WD/2,XV,1);io('c-out',oa,ob);ctl(-.6,oa);ctl(-.12,oa);{const e=vt('c-mon',.55,oa,ob,'gyr rrrr','#a8937f')}
  TX('INPUTS',(ia+ib)/2);TX('AUDIO CROSSPOINTS',xa+.05);TX('VIDEO CROSSPOINTS\n1, 2, R, 3, 4',xa-2);TX('OUTPUTS',(oa+ob)/2)}
 pill(g,'MODULES, SEEN FROM THE FRONT',0,H/2+.55,0,.42)}
/* ---------- power supply shelf: 482.6 x 88 mm, 2U ---------- */
{const g=k.group(S,0,-H/2-2.9,0),h=88/30,W=445.8/30,b=527.5/30,fr=74.5/30;put(g,k.box(W,h,b,ST),0,0,-b/2+Z);put(g,k.box(449.2/30,h,fr,ST),0,0,Z+fr/2);for(const s of [-1,1]){put(g,k.box(.62,h,.08,S2),s*(482.6/60-.3),0,Z);for(const t of [-1,1])put(g,k.cyl(.11,.02,BK),s*(482.6/60-.22),t*.9,Z+.04)}
 const c=document.createElement('canvas');c.width=52;c.height=90;const q=c.getContext('2d');q.fillStyle='#8b9092';q.fillRect(0,0,52,90);q.fillStyle='#121415';const hex=(a,b)=>{q.beginPath();for(let i=0;i<6;i++)q.lineTo(a+25*Math.sin(i*Math.PI/3),b+25*Math.cos(i*Math.PI/3));q.fill()};hex(26,45);for(const a of [0,52])for(const b of [0,90])hex(a,b);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(44,5);t.anisotropy=8;put(g,k.mesh(new T.PlaneGeometry(W-.1,h-.12),new T.MeshStandardMaterial({map:t,roughness:.5,metalness:.3})),0,0,Z+fr+.01);
 pill(g,'POWER SUPPLY SHELF',0,h/2+.32,Z+.6,.34);k.part('s-psu',g,{zoom:26,n:[0,0,1]})}
}
