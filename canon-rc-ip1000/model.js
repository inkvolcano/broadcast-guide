/* Canon RC-IP1000: 3D model. All sizes are in mm, measured from the dimension drawing in the user manual (page 103); labels from the drawings on pages 9 and 17.
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). Origin: middle of the outline, on the table. Front is +z, up is +y.
   Drawing points (px) are kept as in the enlarged top view: 4.406 px per mm, x 776 = middle, y 60 = rear edge, y 1137 = front edge. */
window.RCIP1000_BUILD=k=>{
const T=k.T,S=.04,PI=Math.PI,Q=4.406,sc=k.group(k.scene,0,-1.6,0);
const blk=k.mat('#0c0c0d',{roughness:.8}),dk=k.mat('#050506',{roughness:.9}),pnl=k.mat('#070708',{roughness:.75}),gls=k.mat('#07080a',{roughness:.14,metalness:.2}),kn=k.mat('#08090a',{roughness:.7}),
 met=k.mat('#c3c8c9',{metalness:.85,roughness:.3}),nik=k.mat('#9aa0a2',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#dfe3e2';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>{const t=k.text(s,{h:h*S,color:ink,...o});t.scale.x*=.84;return t};
const flat=(c)=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const line=(p,pts,w,z=.06,c=ink)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),flat(c));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
/* Surface through rings of points [x,y,z], smooth except at edges sharper than `crease` degrees. */
const loft=(rs,m,{c0=1,c1=1,crease=32}={})=>{const v=[],n=rs[0].length,tri=(a,b,c)=>v.push(a,b,c);
 for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=rs[r][i],b=rs[r][j],c=rs[r+1][i],d=rs[r+1][j];tri(a,b,d);tri(a,d,c)}
 const cap=(q,f)=>{const g=T.ShapeUtils.triangulateShape,flat=q.map(p=>p),ax=Math.max(...q.map(p=>p[1]))-Math.min(...q.map(p=>p[1]))<1e-3?[0,2]:[0,1],s=q.map(p=>new T.Vector2(p[ax[0]],p[ax[1]]));for(const t of g(s,[]))f?tri(flat[t[0]],flat[t[1]],flat[t[2]]):tri(flat[t[2]],flat[t[1]],flat[t[0]])};
 if(c0)cap(rs[0],0);if(c1)cap(rs.at(-1),1);
 const P=v.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),F=[],M=new Map,key=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<P.length;i+=3){const f=new T.Vector3().crossVectors(P[i+1].clone().sub(P[i]),P[i+2].clone().sub(P[i]));F.push(f);for(let j=0;j<3;j++){const q=key(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const lim=Math.cos(crease*PI/180),pos=[],nor=[];P.forEach((p,i)=>{const f=F[i/3|0],u=f.clone().normalize(),s=new T.Vector3;for(const q of M.get(key(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>lim)s.add(q);if(!s.lengthSq())s.copy(u);s.normalize();pos.push(p.x,p.y,p.z);nor.push(s.x,s.y,s.z)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};

const at=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]||1)}return L.at(-1)[1]};
const X=p=>(p-776)/Q,Z=p=>(p-598.5)/Q;
/* ================= housing: height of the top surface and of the lower rim, by place from rear to front ================= */
const TOP=[[60,60.5],[87,102.6],[95,109],[103,112.4],[113,114.6],[125,114.9],[545,70.9],[575,67.9],[600,66.1],[630,65.1],[650,64.7],[1080,56.5],[1094,55.6],[1137,55.2]],RIM=y=>58.8-(y-60)/1077*20.4;
const HW=y=>{const r=75,f=48,e=y<60+r?753.5-r+Math.sqrt(Math.max(0,r*r-(60+r-y)**2)):y>1137-f?753.5-f+Math.sqrt(Math.max(0,f*f-(y-1137+f)**2)):753.5;return e/Q};
{const ys=[60,61.5,65,72,80,87,95,103,113,125,135,170,230,300,380,460,530,545,560,575,600,630,650,750,860,960,1060,1089,1105,1118,1128,1134,1137],rs=ys.map(y=>{const w=HW(y),b=RIM(y),h=at(TOP,y),d=h-b,lean=.072*Math.max(0,d-14),r=Math.min(d*.45,at([[60,3],[113,11],[300,9],[560,4],[650,3],[1137,3]],y)),p=[],z=Z(y);
 p.push([-w,b,z],[-w,b+Math.min(12,d*.4),z]);for(let i=0;i<=6;i++){const a=PI-PI/2*i/6;p.push([-w+lean+r+r*Math.cos(a),h-r+r*Math.sin(a),z])}const q=p.map(([x,y,z])=>[-x,y,z]).reverse();return[...p,...q]});
 const o=loft(rs,blk,{crease:26});sc.add(o);k.part('body',o,{zoom:18,at:[-150*S,60*S,60*S]})}
/* lower box */
{const w=158.6,g=(a,b,h)=>[[-w,3.2,Z(a)],[-w,h,Z(b)],[w,h,Z(b)],[w,3.2,Z(a)]],o=loft([g(83,83,58),g(1068,1080,41)],k.mat('#0b0c0d',{roughness:.85}),{crease:10});sc.add(o);k.part('box',o,{zoom:18,at:[0,20*S,109*S],n:[0,0,1]})}
for(const x of [147.5,1404.5])for(const y of [200.5,949.5]){const f=G(sc,X(x),0,Z(y));f.rotation.x=-PI/2;const c=cyl(6,3.3,kn);f.add(c);k.part('feet',c,{zoom:8,n:[0,0,-1]})}
/* ---- the two working planes: A = sloping part with the screen, B = front part ---- */
const plane=(y0,y1,yo)=>{const h0=at(TOP,y0),h1=at(TOP,y1),a=Math.atan2(h0-h1,(y1-y0)/Q),hh=h0+(h1-h0)*(yo-y0)/(y1-y0),g=G(sc,0,hh,Z(yo));g.rotation.x=-(PI/2-a);const c=Math.cos(a);return{g,P:(x,y)=>[X(x),(yo-y)/Q/c],put:(o,x,y,z=0)=>put(g,o,X(x),(yo-y)/Q/c,z)}};
const A=plane(125,545,340),B=plane(650,1080,865);
/* label places, measured from the drawing on page 9 (left and right half) */
const la=(x,y)=>[233+(x-265)*.8795,366+(y-352)*.79],lb=(x,y)=>[233+(x-265)*.8795,670+(y-720)*.932],ra=(x,y)=>[1318+(x-649)*.8795,197+(y-138)*.79],rbb=(x,y)=>[1318+(x-649)*.8795,670+(y-720)*.932];
const LA=(s,x,y,h=2.6,o)=>A.put(txt(s,h,o),...la(x,y),.62),RA=(s,x,y,h=2.6,o)=>A.put(txt(s,h,o),...ra(x,y),.62),LB=(s,x,y,h=2.6,o)=>B.put(txt(s,h,o),...lb(x,y),.32),RB=(s,x,y,h=2.6,o)=>B.put(txt(s,h,o),...rbb(x,y),.32);
const ln=(P,f,q,w=.35,z=.4,c)=>line(P.g,q.map(p=>P.P(...f(...p))),w,z,c);
/* panels */
const poly=(P,q,d,m,z=0)=>{const o=plate(q.map(p=>P.P(...p)),d,m,.15);o.position.z=z*S;P.g.add(o);return o};
poly(A,[[58,565],[70,180],[82,152],[112,138],[395,138],[405,148],[405,566],[396,575],[68,575]],.5,pnl);poly(A,[[1147,566],[1147,148],[1157,138],[1440,138],[1470,152],[1482,180],[1494,565],[1484,575],[1156,575]],.5,pnl);
poly(A,[[420,160],[432,145],[1121,145],[1133,160],[1133,552],[1121,566],[432,566],[420,552]],.6,blk);poly(A,[[428,168],[436,160],[1117,160],[1125,168],[1125,540],[1117,547],[436,547],[428,540]],1,gls);
poly(B,[[60,632],[70,621],[409,621],[418,626],[438,655],[1115,655],[1131,626],[1140,621],[1482,621],[1492,632],[1492,1022],[1476,1056],[1434,1071],[118,1071],[78,1056],[60,1022]],.22,pnl);
/* raised rests left and right, drawn as in the top view */
const rest=(q)=>{const o=poly(B,q,.5,blk);k.part('body',o,{zoom:18})};
rest([[64,814],[70,806],[108,807],[140,816],[345,934],[438,985],[457,1006],[462,1034],[462,1062],[456,1066],[126,1066],[82,1050],[64,1016]].reverse());rest([[1488,812],[1480,805],[1440,806],[1400,824],[1310,880],[1176,952],[1112,988],[1096,1006],[1090,1032],[1090,1060],[1096,1066],[1430,1066],[1472,1050],[1488,1016]]);
/* camera and preset field: light and dark grey as in the maker's photo */
poly(B,[[577,676],[973,676],[973,926],[577,926]].reverse(),.28,k.mat('#46484a',{roughness:.9}));poly(B,[[577,926],[973,926],[973,1070],[577,1070]].reverse(),.28,k.mat('#363839',{roughness:.9}));poly(B,[[601,688],[946,688],[946,726],[601,726]].reverse(),.36,k.mat('#0f1011',{roughness:.9}));
/* ================= buttons ================= */
const lit=()=>k.mat('#9ba1a3',{roughness:.45}),glow=(o,id)=>{const h={o:'#c23c00',g:'#0f8a2c',b:'#1c5fd6',r:'#d8160c'};k.screens.push(s=>{const c=h[s.lit?.[id]]||'#9ba1a3';o.traverse(m=>{if(m.isMesh)m.material.color.set(c).convertSRGBToLinear()})})};
const lamp=(P,id,part,x,y,w=3.4,hh=1.7)=>{const g=new T.Group,m=flat('#6d7173'),h={o:'#ff9b22',g:'#3ddc5c',b:'#4a8dff',r:'#ff3a30'};const q=rb(w,hh,.3,hh/2-.05,dk,0);q.material=m;q.userData.ink=1;g.add(rb(w+.9,hh+.9,.15,hh/2+.3,dk,0));g.add(q);k.screens.push(s=>m.color.set(h[s.lit?.[id]]||'#8a8f91'));P.put(g,x,y,.35);k.part(part,g,{zoom:6});return g};
const button=(P,id,part,x,y,kind,label)=>{const g=new T.Group,m=lit(id),z=P==A?.5:.25;let c;if(kind=='oval'){g.add(rb(14.6,9.6,.7,4.7,dk,.2));c=rb(12,7.2,2.3,3.5,m,.6)}else if(kind=='round'){g.add(cyl(5.9,.7,dk));c=cyl(4.7,2.3,m)}else if(kind=='rect'){g.add(rb(14.6,9.2,.7,1.7,dk,.2));c=rb(12.4,7,2.1,1,m,.5)}
 else{const q=[[-9.3,-5.6],[-9.3,2],[-6.4,5.4],[6.4,5.4],[9.3,2],[9.3,-5.6],[7.2,-5.6],[7.2,1],[5.3,3.3],[-5.3,3.3],[-7.2,1],[-7.2,-5.6]];g.add(rb(18,10.6,.5,2,dk,0));g.add(put(g,plate(q,3.4,kn,.4)));c=put(g,rb(12.4,7.2,1.9,1,m,.5),0,-1.7,.3)}
 g.add(c);if(label){const t=txt(label,label.length>2?2.5:3.4,{color:'#1b1d1f'});put(g,t,0,0,kind=='round'?2.36:2.45)}P.put(g,x,y,z);k.part(part,g,{press:1,zoom:8});glow(c,id);return g};
const knob=(P,part,x,y,r,h,opt={})=>{const g=new T.Group,t=new T.Group;g.add(cyl(r,1.3,dk));put(t,cyl(r*.93,h,kn,{top:r*.8}),0,0,1);const n=Math.round(r*4.2);for(let i=0;i<n;i++){const a=i/n*2*PI,b=box(.55,.6,h*.86,kn);b.rotation.z=a;put(t,b,Math.cos(a)*r*.87,Math.sin(a)*r*.87,1+h*.5)}put(t,cyl(r*.74,.25,k.mat('#0f1011',{roughness:.6})),0,0,1+h);if(opt.mark)put(t,box(.7,r*.42,.1,ink),0,r*.42,1.3+h);g.add(t);P.put(g,x,y,P==A?.5:.25);k.part(part,g,{turn:t,zoom:8});return g};
/* camera settings area */
for(const [id,x,n] of [['cwb',128],['abb',234,'ABB'],['bars',339,'BARS']])button(A,id,id,x,233,'cup');
button(A,'seta','setab',128,297,'oval');button(A,'setb','setab',234,297,'oval');button(A,'awb','awb',340,297,'oval');button(A,'shutter','shutter',128,366,'oval');button(A,'agc','agc',234,366,'oval');button(A,'fullauto','fullauto',340,366,'oval');
for(const [t,x,y] of [['ABB',265,221],['BARS',386,221],['A',145,300],['B',265,300],['AWB',387,300],['WHITE BALANCE',264,318],['SHUTTER',146,389],['AGC',266,389],['FULL AUTO',388,389],['GAIN',206,488],['BLACK',206,517],['R',104,503],['B',304,503],['MASTER PED.',387,602],['POWER',407,88],['ALARM',408,126]])LA(t,x,y);
ln(A,la,[[90,322],[196,322]],.35,.62);ln(A,la,[[333,322],[438,322]],.35,.62);ln(A,la,[[121,502],[295,502]],.35,.62);
{const f=(x,y)=>la(x,y);ln(A,f,[[130,216],[143,229],[130,229],[130,216]],.5,.62);ln(A,f,[[160,216],[147,229],[160,229],[160,216]],.5,.62);A.put(rb(2.2,1.7,.05,.4,k.mat(ink),0),...la(145,218),.62)}
const encl=(P,x,y,w,h)=>{const o=frame(w,h,.25,1,3,k.mat(ink,{roughness:.6}));P.put(o,x,y,P==A?.45:.2)};
const EN=[[A,'cenable',340,437,la,387,480],[A,'menable',1213,357,ra,529,380],[B,'ienable',525,728,lb,602,823],[B,'penable',1027,728,rbb,318,823]];for(const [P,id,x,y,f,tx,ty] of EN){encl(P,x,y+6,24,17.5);button(P,id,id,x,y+(P==A?0:-3),'cup');P.put(txt('ENABLE',2.4),...f(tx,ty),P==A?.62:.32)}
for(const [x,y,c] of [[128,445,'#a00a12'],[234,445,'#0b3f94'],[128,533,'#a00a12'],[234,533,'#0b3f94']]){const r=ring(9.6,8.2,.3,k.mat(c,{roughness:.5}));A.put(r,x,y,.45);knob(A,y<500?'gain':'black',x,y,6.6,10)}knob(A,'mped',340,533,6.6,10);
lamp(A,'power','power',...la(357,88),5.6,2.6);lamp(A,'alarm','alarm',...la(357,125),5.6,2.6);
/* menu area */
{const m=k.screen(153*S,91*S,1200,(c,w,h,s)=>{c.fillStyle='#050608';c.fillRect(0,0,w,h);if(!s?.lcd)return;const q=w/800,v=h/480;c.textBaseline='middle';c.textAlign='left';for(const [x,y,a,b,bg,bd,t,f,co] of s.lcd){if(bg){c.fillStyle=bg;c.fillRect(x*q,y*v,a*q,b*v)}if(bd){c.strokeStyle=bd;c.lineWidth=q;c.strokeRect((x+.5)*q,(y+.5)*v,(a-1)*q,(b-1)*v)}if(t){c.fillStyle=co;c.font=`500 ${f*q}px "Barlow Semi Condensed","Arial Narrow",Arial`;c.fillText(t,x*q,(y+b/2)*v,(a+2)*q)}}});A.put(m,777,353.5,1.06);k.part('lcd',m,{zoom:13})}
for(const [id,y] of [['msystem',197],['mpreset',263],['mcamera',329]])button(A,id,id,1318,y,'oval');
for(const [id,x,y,l] of [['nav',1318,395,'▲'],['nav',1241,461,'◀'],['nav',1396,461,'▶'],['nav',1318,527,'▼']])button(A,id,'set',x,y,'round',l);button(A,'nav','set',1318,461,'oval','SET');button(A,'back','back',1424,527,'round');button(A,'picture','picture',1213,522,'cup');
{const m=k.mat('#1b1c1d',{roughness:.9}),r=ring(15.6,9,.12,m);A.put(r,1318,461,.45);const f=rb(13,66,.12,1,k.mat('#303234',{roughness:.9}),0);A.put(f,1424,302,.45)}
for(let i=0;i<4;i++){button(A,'user'+(i+1),'user',1424,197+66*i,'round');RA('USER '+(i+1),770,179+83*i,2.3)}
for(const [t,x,y,h] of [['SYSTEM',649,178],['PRESET/TRACE',648,262],['CAMERA',650,345],['USB',528,262],['PICTURE',528,589],['BACK',770,596],['REMOTE CAMERA CONTROLLER  RC-IP1000',646,88,2.1]])RA(t,x,y,h);
{const g=new T.Group;g.add(rb(16,26,2.2,2,kn,.5));put(g,rb(12.4,22,.5,1.2,dk,.2),-.4,0,2.2);put(g,rb(2.4,12.4,3,1,kn,.4),8.6,-2.6,0);put(g,txt('USB',2.6),-.4,0,2.75);A.put(g,1213,229,.5);k.part('usbf',g,{zoom:8})}
/* F1 to F4 */
[525,692,860,1027].forEach((x,i)=>{knob(B,'fdials',x,625,7.2,10);LB('F '+(i+1),597+i*191.5,722,2.8)});for(const x of [609,776,943])line(B.g,[B.P(x,664),B.P(x,680)],.35,.32);
/* iris, zoom, focus */
knob(B,'iris',123,670,9,11.5);button(B,'irisauto','irisauto',233,670,'oval');
const arc=(P,x,y,r,a0,a1,w,z=.32,c)=>{const q=[],[cx,cy]=P.P(x,y);for(let i=0;i<=18;i++){const a=(a0+(a1-a0)*i/18)*PI/180;q.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}line(P.g,q,w,z,c)};
for(const [id,x,y] of [['zspeed',339,670],['fspeed',525,989],['pspeed',1027,989]]){knob(B,id,x,y,6.4,10,{mark:1});arc(B,x,y,8.6,-50,230,.9)}
for(const [t,x,y,h] of [['OPEN',211,681],['IRIS',140,778],['AUTO',266,754],['LOW',350,775],['HIGH',424,775],['SPEED',387,797],['T',199,871,4],['ZOOM',268,914],['W',349,955,4],['FOCUS',480,961],['NEAR',406,981],['FAR',513,1017],['AUTO',600,905],['ONE-SHOT AF',598,995],['LOW',562,1118],['HIGH',636,1118],['SPEED',598,1141]])LB(t,x,y,h);
ln(B,lb,[[186,720],[229,720]],.3,.32);ln(B,lb,[[338,720],[321,720],[321,809]],.3,.32);ln(B,lb,[[506,1057],[538,1057],[538,870],[561,870]],.3,.32);ln(B,lb,[[538,960],[561,960]],.3,.32);ln(B,lb,[[538,1057],[553,1057]],.3,.32);arc(B,123,670,10.6,20,70,.35);arc(B,375,993,16.6,28,88,.35);
/* zoom rocker */
{const g=new T.Group;g.add(rb(50.5,18,1.2,2.6,dk,.3));const n=14,rs=[];for(let i=0;i<=n;i++){const u=i/n*2-1,x=u*22.6,h=3.2+3.4*Math.abs(u)**1.8-(Math.abs(u)>.93?1.6:0),w=6.9;rs.push([[x,-w,1],[x,-w,h-1],[x,-w+1.2,h],[x,w-1.2,h],[x,w,h-1],[x,w,1]].reverse())}const r=loft(rs,kn,{crease:30});g.add(r);g.rotation.z=-30.4*PI/180;const o=new T.Group;o.add(g);B.put(o,269,795,.25);k.part('zoom',o,{zoom:9})}
button(B,'fauto','fauto',525,807,'oval');button(B,'oneshot','oneshot',525,891,'oval');knob(B,'focus',375,993,14.8,12);
/* camera and preset field */
const nx=[617,696.5,776,855.5,935];lamp(B,'cg','modelamps',...lb(796,775));lamp(B,'pg','modelamps',...rbb(119,775));line(B.g,[B.P(712,721),B.P(842,721)].map(([x])=>[x,B.P(0,721)[1]]),.35,.42);
B.put(txt('CAMERA/\nGROUP',2.3),638,706,.42);B.put(txt('PRESET/\nGROUP',2.3),908,706,.42);
for(let i=0;i<10;i++){const x=nx[i%5],y=i<5?808:891;button(B,'n'+(i+1),'sel10',x,y,'rect',String(i+1));lamp(B,'l'+(i+1),'statlamps',x,y-39.5)}
line(B.g,[B.P(585,930),B.P(965,930)],.35,.34,'#26282a');
{const h={g:'#3ddc5c'};for(let i=0;i<10;i++){const x=lb(702+(i%5)*52.8,0)[0],y=lb(0,i<5?1029:1077)[1],g=new T.Group,m=flat('#d8dcdc');const q=rb(8.4,4.3,.2,1.1,dk,0);q.material=m;q.userData.ink=1;g.add(q);put(g,txt(String(i+1),2.3,{color:'#1b1d1f'}),0,0,.24);k.screens.push(s=>m.color.set(h[s.lit?.['g'+(i+1)]]||'#d8dcdc'));const e=rb(8.4,4.3,.2,1.1,k.mat('#3a3b3d'),0);put(g,e,0,-5.1);put(g,txt(String(i+11),2.3),0,-5.1,.24);B.put(g,x,y,.3);k.part('grplamps',g,{zoom:7})}
 lamp(B,'g1120','grplamps',...rbb(119,1052));B.put(txt('11-20',2.4,{color:'#17191a'}),...rbb(120,1077),.34);B.put(txt('GROUP',2.6,{color:'#17191a'}),...lb(834,1134),.34)}
button(B,'select','select',926,985,'cup');B.put(txt('CAMERA◀▶PRESET',1.9,{color:'#17191a'}),926,952,.34);B.put(txt('SELECT',2.6,{color:'#17191a'}),...rbb(199,1101),.34);
/* pan and tilt */
for(const [t,x,y] of [['PAN/TILT',363,979],['LOW',279,1118],['HIGH',354,1118],['SPEED',316,1141],['F 5',719,718],['USER 5',770,854]])RB(t,x,y,t=='F 5'?3.2:undefined);ln(B,rbb,[[402,960],[317,960],[317,1018]],.3,.32);arc(B,1234.5,803,38.5,25,58,.4);
{const x=1234.5,y=803,g=new T.Group;g.add(cyl(35.9,1.5,kn));put(g,frame(50,50,1.4,2,5,blk),0,0,1.2);g.add(put(g,rb(46,46,.8,4,dk,.1),0,0,1.2));for(const [a,b] of [[0,128],[0,-128],[128,0],[-128,0]]){put(g,cyl(2.5,.4,dk),a/Q,b/Q,1.5);put(g,cyl(1.5,.5,nik),a/Q,b/Q,1.5)}for(const a of [-1,1])for(const b of [-1,1])put(g,cyl(2.2,.5,nik),a*18,b*18,2);B.put(g,x,y,.25);k.part('lever',g,{zoom:12});
 /* stick: heights and radii from the side view, upright as in the drawing */
 const st=G(sc,X(x),0,Z(y));st.rotation.x=-PI/2;const lat=(q,m)=>{const o=new T.Mesh(new T.LatheGeometry(q.map(([r,h])=>new T.Vector2(r*S,h*S)),64),m);o.rotation.x=PI/2;o.castShadow=true;const h=new T.Group;h.add(o);st.add(h);return h};
 const bel=lat([[24,62],[24.9,66],[24.9,71],[23,73.4],[14,76],[14,77.5],[19,80],[19.8,83],[19.2,86],[11.5,87.8],[11.5,89],[14.6,90.4],[15.6,92.5],[15,95],[8,96.5],[6,99.5],[6,103]],k.mat('#0c0d0e',{roughness:.85}));k.part('lever',bel,{zoom:12});
 const low=lat([[8.4,95],[9,95.2],[10.2,101],[16.6,102.5],[17.5,104],[17.6,116.4],[0,116.4]],blk);k.part('lever',low,{zoom:12});
 const gr=new T.Group,t=new T.Group;t.add(put(t,cyl(17.2,19.6,kn,{top:16.3}),0,0,116.6));for(let i=0;i<72;i++){const a=i/72*2*PI,b=box(.75,.8,18.6,kn);b.rotation.z=a;put(t,b,16.9*Math.cos(a),16.9*Math.sin(a),126.2)}gr.add(t);st.add(gr);k.part('f5',gr,{turn:t,zoom:9,n:[1,0,0]});
 const cap=lat([[15,136],[15,142],[14.4,143],[11.6,144],[0,144]],blk);k.part('lever',cap,{zoom:12});const u=cyl(10.6,.7,k.mat('#0f1011',{roughness:.6}));put(st,u,0,0,143.9);k.part('user5',u,{press:1,zoom:8})}
/* ================= rear ================= */
const rf=G(sc,0,0,Z(83));rf.rotation.y=PI;const R=(o,x,y,z=0)=>put(rf,o,-X(x),(y-20)/Q,z),RL=(s,x,y,h=2.6,o)=>R(txt(s,h,o),x,y,.9),rln=(q,w=.35)=>line(rf,q.map(([a,b])=>[-X(a),(b-20)/Q]),w,.9);
{const q=[[90,47],[1318,47],[1318,162],[1461,162],[1461,272],[90,272]].map(([x,y])=>[-X(x),(y-20)/Q]),p=plate(q.reverse(),.8,k.mat('#17181a',{roughness:.7}),.15);rf.add(p);k.part('panel',p,{zoom:14})}
const scr=(x,y,r=1.9,z=.8)=>{const g=new T.Group;g.add(cyl(r,.7,k.mat('#4a4e50',{metalness:.6,roughness:.4})));for(const a of [0,PI/2]){const c=box(r*1.1,r*.3,.1,'#000000');c.rotation.z=a+.3;put(g,c,0,0,.72)}R(g,x,y,z);return g};
for(const [n,y] of [[1,105],[2,200]]){const g=new T.Group,d=(w,h,e)=>[[-w/2,h/2],[w/2,h/2],[w/2-e,-h/2],[-w/2+e,-h/2]];g.add(rb(54,12.5,.8,2,met,.2));put(g,plate(d(40,9.4,1.8),4.4,met,.4),0,0,.5);put(g,plate(d(37.4,7.2,1.6),.2,k.mat('#17181a'),0),0,0,4.9);for(let i=0;i<13;i++)put(g,cyl(.55,.1,gold),(i-6)*2.76,1.5,5.1);for(let i=0;i<12;i++)put(g,cyl(.55,.1,gold),(i-5.5)*2.76,-1.5,5.1);for(const s of [-1,1]){put(g,cyl(3,3.4,nik,{seg:6}),s*23.5,0,.8);put(g,cyl(1.3,.1,'#0a0a0a'),s*23.5,0,4.2)}R(g,249,y,.8);k.part('gpio',g,{zoom:8});RL('GPIO '+n,249,y+41)}
for(const [id,x,n] of [['sdiin',473,'SDI IN'],['sdiout',582,'SDI OUT']]){const g=new T.Group;g.add(cyl(6.2,1.2,met));g.add(k.tube(4.8*S,4.8*S,3.6*S,13*S,met));put(g,cyl(3.6,.2,'#0a0a0a'),0,0,1.2);put(g,k.tube(2*S,2*S,1*S,9*S,k.mat('#f0f1ef')),0,0,1);put(g,cyl(.7,10,gold),0,0,1);for(const s of [-1,1]){const p=cyl(1.05,1.4,met);p.rotation.x=-s*PI/2;put(g,p,0,s*4.6,9.8)}R(g,x,97,.8);k.part(id,g,{zoom:8});scr(x+29,112);RL(n,x+3,139)}
{const hd=(w,h,e)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2+e],[w/2-e*1.3,-h/2],[-w/2+e*1.3,-h/2],[-w/2,-h/2+e]],g=new T.Group;g.add(plate(hd(16.2,7,2.2),1,met));put(g,plate(hd(14.4,4.8,1.7),.1,'#000000',0),0,0,1);put(g,box(10.4,1,.6,k.mat('#2b2d2f')),0,.1,1);R(g,820,91,.8);k.part('hdmi',g,{zoom:8});R(cyl(3.3,.4,met),820,130,.8);scr(820,130,2.1,1.1);RL('HDMI OUT',820,155)}
{const g=new T.Group;g.add(frame(14.8,7,1.2,1,1,met));g.add(rb(13,5.2,.2,.4,k.mat('#050505'),0));put(g,box(10.6,1.9,.8,k.mat('#e8eaea')),0,.9,.2);R(g,988,95,.8);k.part('usbr',g,{zoom:8});RL('USB',988,124)}
const rj=(w,h,leds)=>{const g=new T.Group;g.add(frame(w,h,1.4,1.5,.8,met));g.add(put(g,box(w-3,h-3,.2,'#050505'),0,0,.15));const q=[[-6,-4.6],[6,-4.6],[6,1.4],[3.2,1.4],[3.2,3.4],[1.9,3.4],[1.9,4.9],[-1.9,4.9],[-1.9,3.4],[-3.2,3.4],[-3.2,1.4],[-6,1.4]];const f=k.shape([[-w/2+1.4,-h/2+1.4],[w/2-1.4,-h/2+1.4],[w/2-1.4,h/2-1.4],[-w/2+1.4,h/2-1.4]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.7*S,dk,0),0,0,.3);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-3,.3);if(leds)for(const s of [-1,1])put(g,box(2.6,1.5,.3,k.mat(s<0?'#3b5b3f':'#6b5a2a')),s*5.4,h/2-2.7,1);return g};
{const g=rj(18.4,15,1);R(g,1230,106,.8);k.part('lan',g,{zoom:8});RL('LAN',1230,152);const c=1168;for(const [a,b] of [[c,118],[c-12,96],[c+12,96]])rln([[a-7,b-5],[a+7,b-5],[a+7,b+5],[a-7,b+5],[a-7,b-5]],.3);rln([[c,113],[c,107]],.3);rln([[c-12,107],[c+12,107]],.3);for(const s of [-12,12])rln([[c+s,107],[c+s,101]],.3)}
[674,763,851,939,1028].forEach((x,i)=>{const g=rj(17.4,14.8);R(g,x,202,.8);k.part('rs422',g,{zoom:9});RL(String(i+1),x,243)});RL('RS-422',1102,202);
{const g=new T.Group,wh=k.mat('#d9dcdb',{roughness:.7}),bk='#151719';g.add(rb(36,7.2,.12,1,wh,0));const b=(w,h,x,y,r=0)=>{const o=box(w,h,.05,bk);o.rotation.z=r;put(g,o,x,y,.13)};b(3.6,.5,-10.5,0);b(2.6,.5,0,0);put(g,plate([[-17,0],[-13.1,1.7],[-13.1,-1.7]],.05,k.mat(bk),0),0,0,.13);put(g,ring(3,2.5,.05,bk),-7.4,0,.13);b(5.4,.5,-7.4,0,-PI/4);b(5,2.6,5,-.1,.2);b(5,.7,9.3,-.6,-.25);put(g,txt('PoE',2.7,{color:bk}),14.4,0,.16);R(g,540,202,.82);k.part('nopoe',g,{zoom:8})}
{const g=new T.Group;g.add(ring(6.5,3.6,.3,met));g.add(cyl(3.6,3.4,nik));for(const a of [0,PI/2]){const c=box(4,.9,.2,'#22272a');c.rotation.z=a;put(g,c,0,0,3.4)}R(g,1376,220,.8);k.part('gnd',g,{zoom:8});RL('GND',1376,258)}
{const g=new T.Group,al=k.mat('#c9cdce',{metalness:.75,roughness:.35});g.add(rb(23.6,22,1.8,1.2,al,.3));const c=G(g,0,0,1.8);c.add(ring(9.1,8,1.1,al));c.add(cyl(8,.15,'#0a0b0c'));for(const [n,x,y] of [[1,1376,91],[2,1359,100],[3,1363,118],[4,1380,127]])put(c,cyl(.85,4,gold),-(x-1376)/Q,(y-108)/Q,.2);for(const [x,y] of [[1336,73],[1414,144]])put(g,cyl(2.2,.5,nik),-(x-1376)/Q,(y-108)/Q,1.8);R(g,1376,109,.8);k.part('dcin',g,{zoom:8});RL('DC IN 12V',1376,170)}
/* power switch and vent on the sloping rear face of the housing */
const uf=G(sc,0,60.5,Z(60)+.1);uf.rotation.order='YXZ';uf.rotation.y=PI;uf.rotation.x=-Math.atan2(27/Q,42);const U=(o,x,y,z=0)=>put(uf,o,-X(x),((y-20)/Q-60.5)*1.01,z);
{const g=new T.Group,t=new T.Group;g.add(rb(26,21.4,2.2,1.4,kn,.5));put(g,rb(21.4,16.4,.2,.6,'#050505',0),0,0,2.2);const a=box(9.6,10.4,3,k.mat('#101112',{roughness:.6})),b=box(9.6,10.4,3,k.mat('#101112',{roughness:.6}));a.rotation.y=.24;b.rotation.y=.24;put(t,a,-4.6,0,2.4);put(t,b,4.6,0,1);g.add(t);U(g,313,407,.4);k.part('psw',g,{zoom:9});U(txt('POWER',2.4),313,468,.6);U(txt('ON',2.4),389,407,.6);U(txt('OFF',2.4),237,407,.6)}
{const g=new T.Group;g.add(rb(57.8,10,.4,4,kn,.1));g.add(rb(56,8.6,.5,3.6,k.mat('#020202'),0));for(let i=0;i<10;i++)put(g,box(1.9,8.8,.9,kn),(i-4.5)*5.4,0,.1);U(g,960,395,.3);k.part('exhaust',g,{zoom:9});U(txt('EXHAUST VENT',2.4),960,438,.6)}
for(const x of [185,776,1367]){const g=new T.Group;g.add(ring(3.4,2.5,.4,kn));g.add(cyl(2.5,.7,nik));for(const a of [0,PI/2]){const c=box(2.6,.6,.1,'#101214');c.rotation.z=a;put(g,c,0,0,.72)}U(g,x,480,.3)}
/* sides: fan on the left, threaded holes for the desk brackets */
{const f=G(sc,-158.7,26.3,-122.2+88);f.rotation.y=-PI/2;const g=new T.Group;g.add(cyl(19.4,.3,'#030303'));put(g,cyl(6,1.2,k.mat('#c79f4d',{metalness:.4,roughness:.5})),0,0,.3);for(let i=0;i<7;i++){const b=box(11,5,.4,'#0e0f10');b.rotation.set(.4,0,i/7*2*PI);put(g,b,11*Math.cos(i/7*2*PI),11*Math.sin(i/7*2*PI),.7)}for(const r of [19,13.5,8]){const t=new T.Mesh(new T.TorusGeometry(r*S,.75*S,8,48),nik);put(g,t,0,0,4)}for(const a of [1,3,5,7]){const b=box(20,1.4,1,nik);b.rotation.z=a*PI/4;put(g,b,13.5*Math.cos(a*PI/4),13.5*Math.sin(a*PI/4),3.8);put(g,cyl(2.4,4.6,nik),23*Math.cos(a*PI/4),23*Math.sin(a*PI/4))}f.add(g);k.part('intake',g,{zoom:10});put(f,txt('AIR INTAKE',2.4),36,0,.1)}
for(const s of [-1,1]){for(const [y,h] of [[290,33],[904.5,21]]){const f=G(sc,s*158.7,h,Z(y));f.rotation.y=s*PI/2;const g=new T.Group;g.add(ring(2,1.45,.2,kn));g.add(cyl(1.5,.1,'#000000'));f.add(g);k.part('desk',g,{zoom:8})}const f=G(sc,s*170.9,65.6,Z(275));f.rotation.y=s*PI/2;f.rotateX(-.05);const g=new T.Group;g.add(ring(3.3,2.5,.5,kn));g.add(cyl(2.5,.6,nik));for(const a of [0,PI/2]){const c=box(2.6,.6,.1,'#101214');c.rotation.z=a;put(g,c,0,0,.62)}f.add(g)}
};
