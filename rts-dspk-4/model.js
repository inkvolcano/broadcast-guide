/* 3D model of the RTS DSPK-4 speaker station: desktop (d), wall (w) and flush (f). S = 0.05 units per mm.
   Front measured from the maker's square-on photo (8.62 px/mm); side, back and underside from the vector drawings in the technical manual (p. 10-11),
   the box of the flush model from the drawing on p. 17. Sizes from the data sheets. Needs HDParts and DSPKLCD.
   Face axes: x to the right, y up, z out of the front, z = 0 is the back edge of the front plate. */
function DSPKModel(k,id){
const T=k.T,S=.05,P=HDParts(k,S),{cy,bx,rb,rg,put,C}=P,F=id=='f',W=id=='w';
const HOLE=new T.MeshBasicMaterial({color:'#050505'}),INK='#c9cbcc';
const PANEL=k.mat('#151617',{metalness:.25,roughness:.72}),BEZ=k.mat('#0f1011',{metalness:.3,roughness:.5}),BODY=k.mat('#18191a',{metalness:.25,roughness:.62}),REAR=k.mat('#141516',{metalness:.2,roughness:.7}),EDGE=k.mat('#2c2d2f',{metalness:.4,roughness:.5}),
 KEY=P.dark(C('#0d0d0e'),.55),KNOB=P.dark(C('#121314'),.6),CAP=P.dark(C('#1a1b1c'),.7),PLUG=P.dark(C('#1e1f20'),.75),BLACK=P.dark(C('#0b0c0d'),.5),NICK=k.mat('#66686a',{metalness:.85,roughness:.32}),ZINC=k.mat('#55575a',{metalness:.7,roughness:.42}),WHITE=P.dark(C('#b9babb'),.55);
const root=k.group(null,0,0,0),face=new T.Group;
/* ---------- geometry helpers ---------- */
const CR=Math.cos(26*Math.PI/180);
/* triangles in mm to a mesh whose edges stay sharp above 26 degrees */
const solid=(tris,mat)=>{const pos=[],fn=[],at=new Map,key=p=>p.map(v=>Math.round(v*200)).join();tris.forEach((t,i)=>{const [a,b,c]=t,u=b.map((v,j)=>v-a[j]),w=c.map((v,j)=>v-a[j]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;fn.push([...n.map(v=>v/l),l]);for(const p of t){const q=key(p);at.has(q)||at.set(q,[]);at.get(q).push(i)}});
 const nor=[];tris.forEach((t,i)=>{for(const p of t){const n=[0,0,0];for(const j of at.get(key(p)))if(fn[j][3]>1e-9&&fn[i][0]*fn[j][0]+fn[i][1]*fn[j][1]+fn[i][2]*fn[j][2]>CR)for(let a=0;a<3;a++)n[a]+=fn[j][a]*fn[j][3];const l=Math.hypot(...n)||1;pos.push(...p.map(v=>v*S));nor.push(...n.map(v=>v/l))}});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const m=k.mesh(g,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;return m};
const loft=rings=>{const o=[];for(let r=0;r<rings.length-1;r++){const A=rings[r],B=rings[r+1],n=A.length;for(let i=0;i<n;i++){const j=(i+1)%n;o.push([A[i],A[j],B[j]],[A[i],B[j],B[i]])}}return o};
const cap=(r,flip)=>{const c=[0,1,2].map(a=>(Math.min(...r.map(p=>p[a]))+Math.max(...r.map(p=>p[a])))/2);return r.map((p,i)=>flip?[c,r[(i+1)%r.length],p]:[c,p,r[(i+1)%r.length]])};
const smooth=(l,n,closed)=>new T.CatmullRomCurve3(l.map(p=>new T.Vector3(p[0],p[1],0)),!!closed,'centripetal').getPoints(n).map(p=>[p.x,p.y]);
/* ---------- front plate ---------- */
const px=(x,y)=>[(x-1000)/8.62,(644-y)/8.587],mirX=l=>l.map(([x,y])=>[-x,y]).reverse();
const OUT=[[115.9,0],[115.8,7.6],[115.5,15.3],[115,23],[114.3,30.7],[113.5,38.7],[112.3,46.7],[111,55],[108.1,62.7],[101.7,68.2],[91.5,70.5],[81.1,71.4],[71.9,72.1],[63.6,72.8],[55.9,73.2],[49,73.6],[42.5,73.9],[36.4,74.2],[30.7,74.3],[25.2,74.4],[14.8,74.7],[4.9,74.8]];
const outL=(()=>{const q=[...OUT.slice(1),...mirX(OUT.slice(1)),[-115.9,0]];const lo=q.slice(0,-1).map(([x,y])=>[x,-y]).reverse();return [OUT[0],...q,...lo]})();
const PL=[[1000,57],[800,60],[650,65],[547,70],[400,81],[285,89],[212,95],[180,106],[155,122],[134,140],[119,155],[107,174],[100,193],[96,216],[93,245],[88,320],[87,386],[86,500],[90,599],[94,700],[100,798],[109,901],[116,955],[126,998],[139,1036],[155,1069],[176,1098],[200,1120],[224,1139],[251,1156],[285,1166],[322,1173],[399,1188],[547,1199],[670,1210],[805,1220],[1000,1227]].map(p=>px(...p));
const panL=[...PL,...mirX(PL.slice(1,-1))];
const ANG=[];for(let i=0;i<360;i+=1.5)ANG.push(i*Math.PI/180);
const polar=l=>{const c=smooth(l,900,true);return ANG.map(a=>{const d=[Math.cos(a),Math.sin(a)];let R=0;for(let i=0;i<c.length-1;i++){const p=c[i],q=c[i+1],ex=q[0]-p[0],ey=q[1]-p[1],D=d[0]*ey-d[1]*ex;if(Math.abs(D)<1e-9)continue;const t=(p[0]*ey-p[1]*ex)/D,u=(p[0]*d[1]-p[1]*d[0])/D;if(t>0&&u>=-1e-4&&u<=1.0001)R=Math.max(R,t)}return [d[0]*R,d[1]*R]})};
const OA=polar(outL),PA=polar(panL);
const zt=y=>21.1-3.3*(y/70)**2,zw=y=>15.4-1.9*(y/70)**2,ix=(l,m)=>l.map(p=>[p[0]*m,p[1]*m]);
{const L=(f,h)=>OA.map((p,i)=>{const q=PA[i],x=p[0]+(q[0]-p[0])*f,y=p[1]+(q[1]-p[1])*f;return [x,y,h(y)]}),r=[L(0,()=>0),L(0,zw)];for(let i=1;i<=10;i++){const a=i/10*Math.PI/2;r.push(L(.62*(1-Math.cos(a)),y=>zw(y)+(zt(y)-.45-zw(y))*Math.sin(a)))}r.push(L(.97,y=>zt(y)-.2),L(.985,y=>zt(y)-1.1),L(1,y=>zt(y)-1.1));
 face.add(solid(loft(r),BEZ));
 /* back of the plate, with the raised rim of the drawing */
 const B=(s,z)=>OA.map(p=>{const l=Math.hypot(...p);return [p[0]*(l-s)/l,p[1]*(l-s)/l,z]});face.add(solid([...loft([B(1.8,2),B(1.8,0),B(0,0)]),...cap(B(1.8,2),true)],BODY))}
/* curved skin with openings */
const LEV=[];for(let y=-74;y<=74;y+=2)LEV.push(y);
function skin(outline,holes,mat,depth=2.4){const v2=l=>l.map(p=>new T.Vector2(p[0],p[1])),orient=(l,cw)=>T.ShapeUtils.isClockWise(v2(l))==cw?l:l.slice().reverse(),O=orient(outline,false),H=holes.map(h=>orient(h,true)),all=[...O,...H.flat()],tr=[];
 const cut=(q,y,up)=>{const o=[];q.forEach((p,i)=>{const n=q[(i+1)%q.length],a=up?p[1]>=y-1e-7:p[1]<=y+1e-7,b=up?n[1]>=y-1e-7:n[1]<=y+1e-7;if(a)o.push(p);if(a!=b){const t=(y-p[1])/(n[1]-p[1]);o.push([p[0]+(n[0]-p[0])*t,y])}});return o};
 for(const t of T.ShapeUtils.triangulateShape(v2(O),H.map(v2))){const p=t.map(i=>all[i]),lo=Math.min(...p.map(a=>a[1])),hi=Math.max(...p.map(a=>a[1])),L=[-1e3,...LEV.filter(y=>y>lo+1e-3&&y<hi-1e-3),1e3];for(let i=0;i<L.length-1;i++){let q=p;if(L[i]>-1e3)q=cut(q,L[i],true);if(L[i+1]<1e3)q=cut(q,L[i+1],false);for(let j=1;j<q.length-1;j++)tr.push([q[0],q[j],q[j+1]].map(a=>[a[0],a[1],zt(a[1])]))}}
 for(const l of [O,...H])l.forEach((p,i)=>{const q=l[(i+1)%l.length],n=Math.max(1,Math.ceil(Math.abs(q[1]-p[1])/2));for(let j=0;j<n;j++){const m=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],a=m(j/n),b=m((j+1)/n);tr.push([[...a,zt(a[1])],[...a,zt(a[1])-depth],[...b,zt(b[1])]],[[...b,zt(b[1])],[...a,zt(a[1])-depth],[...b,zt(b[1])-depth]])}});
 return solid(tr,mat)}
const circ=(x,y,r,n=56)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]);
const JK=px(322.6,354),HS=px(320,605),PG=[[400,137,1],[1599,137,1],[397,865,-1],[1600,866,-1]].map(([x,y,s])=>[...px(x,y),s]),KN=[px(655,307),px(1342,307)],SCR=px(999,640),PIN=px(1434,1162);
const dcut=(r,c,s,n=40)=>{const a0=Math.asin(c/r),o=[];for(let i=0;i<=n;i++){const a=-a0+(Math.PI+2*a0)*i/n;o.push([Math.cos(a)*r,Math.sin(a)*r*s])}return s>0?o:o.reverse()};
const gp=(x,y)=>px(1000+x/1.553,y/1.553),GR=smooth([[945,407],[1050,413],[1160,423],[1205,434],[1240,458],[1265,490],[1281,530],[1286,600],[1286,720],[1282,850],[1276,980],[1266,1040],[1240,1088],[1205,1120],[1160,1136],[1060,1145],[950,1153],[912,1144],[885,1120],[871,1085],[868,1030],[868,950],[861,860],[850,770],[832,690],[804,620],[790,585],[785,550],[793,502],[812,462],[845,428],[890,410]].map(p=>gp(...p)),160,true).slice(0,-1);
const GRC=[(Math.min(...GR.map(p=>p[0]))+Math.max(...GR.map(p=>p[0])))/2,(Math.min(...GR.map(p=>p[1]))+Math.max(...GR.map(p=>p[1])))/2];
face.add(skin(PA.map(p=>{const l=Math.hypot(...p);return [p[0]*(l-.35)/l,p[1]*(l-.35)/l]}),[circ(...JK,9.7),circ(...HS,10.55),rrc(...SCR,59.4,47,3.6),GR,circ(...PIN,.95,16),...PG.map(([x,y,s])=>dcut(5.35,4.75,s).map(p=>[p[0]+x,p[1]+y]))],PANEL));
function rrc(x,y,w,h,r){return P.rr(w,h,r,x,y,8)}
/* a part that sits on the curved front */
const on=(g,x,y,dz=0)=>{put(face,g,x,y,zt(y)+dz);g.rotation.x=Math.atan(-6.6*y/4900);return g};
const tube=(l,r,m,dz=0,cl)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l.map(p=>new T.Vector3(p[0]*S,p[1]*S,(zt(p[1])+dz)*S)),!!cl,'centripetal'),l.length*2,r*S,6,!!cl),m);
/* the two curved lines */
{const l=[[848,108],[850,220],[850,330],[845,420],[825,520],[780,640],[740,760],[718,880],[712,980],[715,1080],[730,1170],[755,1270],[800,1390],[830,1490],[845,1590],[849,1700],[849,1862]].map(([x,y])=>px(x/1.553,y/1.553));for(const s of [1,-1]){const q=smooth(l.map(([x,y])=>[x*s,y]),70);face.add(tube(q,.3,HOLE,-.14));for(const d of [-.42,.42])face.add(tube(q.map(p=>[p[0]+d,p[1]]),.16,EDGE,-.02))}
 face.add(tube(PA.filter((_,i)=>i%2==0).map(p=>p.map(v=>v*.9985)),.22,EDGE,-.1,true))}
const label=(t,h,x,y,o={})=>{const m=P.text(t,h,{color:INK,...o});m.traverse(q=>{if(q.material){q.material.polygonOffset=true;q.material.polygonOffsetFactor=-3;q.material.polygonOffsetUnits=-3}});return on(m,x,y,.3)};
label('RTS',6.6,...px(294,223),{w:700});label('DSPK-4',5,...px(1700,223.4),{w:600});
/* rubber plugs over the four screw holes */
for(const [x,y,s] of PG){const g=new T.Group;put(g,k.plate(dcut(5.05,4.45,s).map(p=>p.map(v=>v*S)),3*S,PLUG,.35*S),0,0,-3.1);on(k.part('plugs',g,{zoom:5}),x,y)}
on(k.part('pinhole',(()=>{const g=new T.Group;put(g,cy(1,.1,HOLE),0,0,-2);put(g,rg(1.1,.93,.1,EDGE),0,0,-.05);return g})(),{zoom:4}),...PIN);
/* microphone jack */
{const g=new T.Group;put(g,cy(9.7,.2,HOLE),0,0,-3);const pr=[[9.45,-3],[9.45,.7],[9.1,1.1],[6.4,1.1],[5.4,.2],[4.9,-1.4],[4.2,-2.2],[4.2,-3]].map(p=>new T.Vector2(p[0]*S,p[1]*S)),m=k.mesh(new T.LatheGeometry(pr,64),NICK);m.rotation.x=Math.PI/2;m.material=m.material.clone();m.material.side=T.DoubleSide;g.add(m);put(g,rg(4.3,3.35,1.4,ZINC),0,0,-3);put(g,cy(3.4,.1,HOLE),0,0,-2.7);on(k.part('micjack',g,{zoom:5}),...JK)}
/* headset connector, the female one of the photo, five pins around one in the middle */
{const g=new T.Group;put(g,cy(10.5,.2,HOLE),0,0,-3.2);put(g,rg(10.45,9.7,3,BLACK),0,0,-3.1);const r=k.mesh(new T.TorusGeometry(7.45*S,.5*S,10,60),NICK);put(g,r,0,0,-1.1);put(g,rg(7.7,6.9,2,NICK),0,0,-3.1);const D=[];for(let i=0;i<=44;i++){const a=(-138+276*i/44)*Math.PI/180;D.push([Math.cos(a)*6.75,Math.sin(a)*6.75])}
 put(g,k.plate(D.map(p=>p.map(v=>v*S)),1.8*S,KEY),0,0,-3.1);for(const [x,y] of [[482,887],[528,895],[551,940],[531,983],[479,995]])put(g,cy(.85,.08,HOLE),(x-497)/13.4,(940-y)/13.4,-1.28);put(g,rg(2,1.75,.1,PLUG),-.2,0,-1.3);put(g,cy(.8,.08,HOLE),-.2,0,-1.28);on(k.part('headset',g,{zoom:5}),...HS)}
/* keys: outline in photo pixels, symbol drawn by the display file so it lights with the working copy */
const key=(pid,pts,sym,w,o={})=>{const q=pts.map(p=>px(p[0],p[1])),mm=a=>[Math.min(...q.map(p=>p[a])),Math.max(...q.map(p=>p[a]))],[x0,x1]=mm(0),[y0,y1]=mm(1),c=[(x0+x1)/2,(y0+y1)/2],l=q.map(p=>[p[0]-c[0],p[1]-c[1]]),ccw=T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))?l.slice().reverse():l,g=new T.Group,gr=e=>ccw.map((p,i)=>{const a=ccw[(i+ccw.length-1)%ccw.length],b=ccw[(i+1)%ccw.length],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;return [(p[0]+dy/m*e)*S,(p[1]-dx/m*e)*S]});
 on(k.plate(gr(.35),.12*S,HOLE),...c,-.02);put(g,k.plate(gr(-.05),3*S,KEY,.55*S),0,0,-.5);
 const s=k.screen(w*S,w*S,200,(G,a,b,st)=>{G.clearRect(0,0,a,b);const col=(st&&st.leds&&st.leds[o.led||pid])||'#ffffff';if(sym.length==1||sym=='SHIFT'){G.fillStyle=col;G.textAlign='center';G.textBaseline='middle';G.font=`${sym=='SHIFT'?600:700} ${b*(sym=='SHIFT'?.36:.94)}px "Open Sans","Noto Sans","DejaVu Sans",sans-serif`;G.fillText(sym,a/2,b*.54,a*.92)}else{G.save();G.scale(a/36,b/36);DSPKLCD.sym(G,sym,col);G.restore()}});
 s.material.transparent=true;s.material.polygonOffset=true;s.material.polygonOffsetFactor=-2;const sp=px(...(o.at||[(Math.min(...pts.map(p=>p[0]))+Math.max(...pts.map(p=>p[0])))/2,(Math.min(...pts.map(p=>p[1]))+Math.max(...pts.map(p=>p[1])))/2]));put(g,s,sp[0]-c[0],sp[1]-c[1],2.54);
 on(k.part(pid,g,{press:1,zoom:5}),...c)};
const d3=l=>l.map(([x,y])=>[x/1.553,y/1.553]),mx=l=>l.map(([x,y])=>[1997-x,y]);
const KA=d3([[920,768],[1074,768],[1081,775],[1081,857],[1076,863],[942,954],[932,957],[794,957],[787,950],[787,862],[792,855]]),KC=d3([[794,1025],[930,1025],[940,1028],[1074,1114],[1080,1122],[1080,1210],[1073,1217],[922,1217],[912,1213],[791,1122],[787,1115],[787,1032]]);
key('keys',KA,'A',10.2,{led:'A',at:[599,549]});key('keys',mx(KA),'B',10.2,{led:'B',at:[1396,549]});key('keys',KC,'C',10.2,{led:'C',at:[596,724]});key('keys',mx(KC),'D',10.2,{led:'D',at:[1398,724]});
const KB=d3([[1355,360],[1442,360],[1470,388],[1470,412],[1467,420],[1418,488],[1408,494],[1372,494],[1334,456],[1334,381]]);key('clr',KB,'clr',7.2,{at:[898,270]});key('sel',mx(KB),'sel',7.4,{at:[1102,272]});
key('shift',[[989,259],[996,256],[1004,256],[1011,259],[1058,328],[1060,336],[1060,347],[1047,361],[953,361],[937,347],[937,336],[939,328]],'SHIFT',9.4,{at:[999,322]});
key('call',[[942,917],[1055,917],[1068,931],[1068,948],[1066,955],[1014,1034],[1006,1038],[991,1038],[983,1034],[931,955],[928,948],[928,931]],'call',8.4,{at:[1000,966]});
const KM=d3([[1257,1466],[1345,1466],[1356,1471],[1424,1563],[1428,1572],[1428,1632],[1405,1655],[1265,1655],[1238,1630],[1238,1486]]);key('mic',KM,'mic',7.6,{at:[850,1002]});key('mute',KM.map(([x,y])=>[1998-x,y]),'mute',7.6,{at:[1147,1003]});
/* two volume knobs */
KN.forEach(([x,y],i)=>{const n=16,o=Array.from({length:n*8},(_,j)=>{const a=j/(n*8)*6.28318,f=j%8,d=f==0?.75:f==1||f==7?.45:0;return [Math.cos(a)*(10.9-d)*S,Math.sin(a)*(10.9-d)*S]}),g=new T.Group;put(g,k.plate(o,6.4*S,KNOB,1.5*S),0,0,2);const pr=[[0,1.2],[4,1.05],[7.3,.35],[7.4,0]].map(p=>new T.Vector2(p[0]*S,p[1]*S)),m=k.mesh(new T.LatheGeometry(pr,56),CAP);m.rotation.x=Math.PI/2;m.material=m.material.clone();m.material.side=T.DoubleSide;put(g,m,0,0,8.8);
 const b=new T.Group;put(b,rg(11,9.2,2.6,BEZ),0,0,-1);put(b,cy(9.3,.2,HOLE),0,0,.9);put(b,cy(3,2,HOLE),0,0,.9);on(b,x,y);on(k.part(i?'bdknob':'acknob',g,{turn:1,press:1,zoom:6}),x,y)});
/* display: raised frame, sloping edge, dark glass */
{const g=new T.Group,q=(w,h,r)=>P.rr(w,h,r,0,0,6),A=q(59.2,46.8,3.4),B=q(51.7,39.4,.9),r=(l,z)=>l.map(p=>[...p,z]);g.add(solid(loft([r(A,-2.4),r(A,.45),r(A.map(p=>[p[0]*.985,p[1]*.985]),.7),r(q(56.4,44,2.6),.55),r(B,-1.9),r(B,-2.4)]),PANEL));put(g,rb(52,39.7,.3,.9,P.dark(C('#040405'),.22)),0,0,-2.4);k.part('display',g,{zoom:5});on(g,...SCR);
 const s=k.screen(48.96*S,36.72*S,960,(G,w,h,st)=>DSPKLCD.draw(G,w,h,st&&st.t?st:DSPKLCD.start()));on(k.part('display',s,{zoom:5}),SCR[0],SCR[1],-2.03)}
/* speaker grille */
{const g=new T.Group,v=GR.map(p=>[p[0]-GRC[0],p[1]-GRC[1]]);
 const sh=k.plate(v.map(p=>p.map(a=>a*S*.985)),.5*S,P.dark(C('#141516'),.45),.2*S);put(g,k.plate(v.map(p=>p.map(a=>a*S)),.1*S,HOLE),0,0,-2.2);put(g,sh,0,0,-1.5);const inside=(x,y)=>{let r=false;for(let i=0,j=v.length-1;i<v.length;j=i++){const a=v[i],b=v[j];if(a[1]>y!=b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r},hs=[],p=2.24;
 for(let j=-30;j<=30;j++)for(let i=-20;i<=20;i++){const x=i*p+(j%2?p/2:0),y=j*p*.866;if([[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>inside(x+a*.75,y+b*.75)))hs.push([x,y])}
 const im=new T.InstancedMesh(new T.CircleGeometry(.84*S,14),new T.MeshBasicMaterial({color:'#020202'}),hs.length),M=new T.Matrix4;hs.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M)});put(g,im,0,0,-.78);on(k.part('speaker',g,{zoom:6}),...GRC)}
/* ---------- connector row, seen from behind: x to the right, y = height above the bottom ---------- */
function row(R0,zy,oy,full){const R=new T.Group;put(R0,R,0,0,.09);const X=x=>(x-995)*.122,Y=y=>(858-y)*zy-oy,ink='#c4c6c8',bp=(pid,o,x,y,z=.1,e={})=>put(R,pid?k.part(pid,o,{zoom:4.5,...e}):o,X(x),Y(y),z),lab=(t,h,x,y,r)=>{const m=P.text(t,h,{color:ink,w:600});put(R,m,X(x),Y(y),.12);if(r)m.rotation.z=Math.PI/2;return m},ln=(x0,y0,x1,y1)=>{const a=X(x0),b=Y(y0),c=X(x1),d=Y(y1);put(R,P.flat(bx(Math.max(.3,Math.abs(c-a)),Math.max(.3,Math.abs(d-b)),.03,P.ink(ink))),(a+c)/2,(b+d)/2,.1)};
 const gnd=(x,y,s=1)=>{const g=new T.Group,l=(w,h,a,b,r=0)=>{const o=P.flat(bx(w*s,h*s,.03,P.ink(ink)));o.rotation.z=r;put(g,o,a*s,b*s,0)};l(.3,2.6,0,1.1);l(2.6,.3,0,-.2);for(const a of [-1.1,0,1.1])l(.3,1.4,a-.3,-.8,-.5);put(R,g,X(x),Y(y),.12)};
 /* USB symbol and socket */
 {const g=new T.Group,l=(x0,y0,x1,y1)=>{const o=P.flat(bx(Math.hypot(x1-x0,y1-y0),.35,.03,P.ink(ink)));o.rotation.z=Math.atan2(y1-y0,x1-x0);put(g,o,(x0+x1)/2,(y0+y1)/2,0)};l(-4.4,0,4,0);l(-2.4,0,-.6,1.6);l(-.6,1.6,1.4,1.6);l(-1,0,.8,-1.6);l(.8,-1.6,1.8,-1.6);put(g,P.flat(cy(.9,.03,P.ink(ink))),-4.4,0,0);put(g,P.flat(cy(.7,.03,P.ink(ink))),2,-1.6,0);put(g,P.flat(bx(1.2,1.2,.03,P.ink(ink))),1.6,1.6,0);put(g,P.flat(k.mesh(new T.ShapeGeometry(P.shape([[4,-.9],[5.6,0],[4,.9]])),P.ink(ink))),0,0,0);put(R,g,X(447),Y(657),.12)}
 {const g=new T.Group;g.add(rb(15.8,8.4,.1,1,HOLE));put(g,P.fr(14.6,7.4,1.4,.75,1.1,ZINC),0,0,0);put(g,rb(13.1,5.9,.1,.4,HOLE),0,0,.1);put(g,bx(11.6,2.2,.9,k.mat('#a81410',{roughness:.45})),0,1.5,.1);for(const x of [-3.6,-1.2,1.2,3.6])put(g,bx(1.1,.3,.9,P.GOLD),x,.2,.1);for(const x of [-3,3])put(g,bx(2.2,1.4,1,ZINC),x,-2.5,.1);for(const x of [-7.4,7.4])put(g,bx(.6,3,1.7,ZINC),x,0,0);bp('usb',g,447,729)}
 /* spring terminal blocks */
 const term=(n,w)=>{const g=new T.Group;g.add(rb(w,9.3,1.5,.3,BLACK,.1));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*5.02;put(g,bx(2.6,2.9,.1,HOLE),x,-2.4,1.5);put(g,rg(1.75,1.35,.1,KEY),x,-2.4,1.5);put(g,bx(3.9,1.5,2.2,WHITE),x,1.7,.6);put(g,bx(2.2,1.4,1.7,WHITE),x,3,.6)}return g};
 bp('gpio',term(6,30.6),670,731);lab('RLY',2.2,608,624);lab('OPT',2.2,733,624);ln(554,640,668,640);ln(675,640,790,640);for(const x of [554,668,675,790])ln(x,640,x,650);
 ['C','NC','NO','A+','K-'].forEach((t,i)=>lab(t,2,568+41*i,664,1));gnd(773,662);
 {const g=new T.Group;put(g,rg(3.75,3.45,.05,P.ink(ink)),0,0,0);for(const [a,b,r] of [[-1.9,1,.8],[1.6,1.3,.45],[1,-1.7,.8]])put(g,P.flat(cy(r,.05,P.ink(ink))),a,b,0);bp('pindia',g,943,750,.08);lab('+24VDC',1.8,872,732);lab('GND',1.9,993,777);gnd(986,718,.9)}
 {const g=new T.Group;g.add(cy(7.1,.1,HOLE));put(g,rg(7,5.4,1.6,BLACK),0,0,0);put(g,cy(5.4,.5,KEY),0,0,0);for(const a of [90,-30,-150]){const h=new T.Group;put(h,bx(1.4,1.2,1.7,KEY),5,0,0);h.rotation.z=a*Math.PI/180;g.add(h)}for(const [a,b] of [[-1.5,1.4],[1.7,1.2],[.6,-1.7]])put(g,cy(.8,.1,HOLE),a,b,.5);bp('dcin',g,1073,703);lab('POWER',2.3,1072,624)}
 bp('dcterm',term(3,15.5),1213,731);gnd(1170,664);lab('GND',2.2,1212,651,1);lab('+24VDC',2.2,1253,636,1);
 /* two Ethernet sockets in round metal shells */
 const eth=()=>{const g=new T.Group;put(g,cy(11.9,.1,HOLE),0,0,0);put(g,rg(11.8,10.6,2.4,ZINC),0,0,0);put(g,rg(10.6,8.8,1.9,BLACK),0,0,0);put(g,cy(9,.6,KEY),0,0,0);const o=[[-5.9,3.7],[-5.9,-3.3],[-3.2,-3.3],[-3.2,-4.7],[-1.7,-4.7],[-1.7,-5.6],[1.7,-5.6],[1.7,-4.7],[3.2,-4.7],[3.2,-3.3],[5.9,-3.3],[5.9,3.7]];put(g,k.plate(o.map(p=>p.map(v=>v*S)),.1*S,HOLE),0,0,.6);for(let i=0;i<8;i++)put(g,bx(.4,.1,2.6,P.GOLD),-3.5+i,3.2,.1);for(const x of [-6.6,6.6])put(g,bx(.9,3,1.2,ZINC),x,0,.6);
  put(g,k.plate(P.rr(10,5.1,2.4,0,13.6,8).map(p=>p.map(v=>v*S)),.8*S,NICK,.2*S),0,0,3.6);put(g,bx(5,4,2.6,ZINC),0,11.2,1.2);put(g,P.text('PUSH',1.8,{color:'#4b4e50'}),0,13.6,4.85);for(const [a,b] of [[-9.9,10.1],[9.9,-9.9]])put(g,P.torx(2.7),a,b,0);return g};
 bp('etha',eth(),1377,660);bp('ethb',eth(),1587,660);if(full){lab('A',2,1319,546);lab('B',2,1528,546);lab('OMNEO',2.8,1482,521);ln(1261,519,1414,519);ln(1550,519,1683,519);ln(1261,519,1261,534);ln(1683,519,1683,534)}lab('PoE',2.2,1377,768);
 [['J1',447,782],['J2',670,788],['J3',1073,776],['J4',1213,786],['J5',1377,790],['J6',1587,782]].forEach(([t,x,y])=>lab(t,1.7,x,y))}
/* honeycomb of six-sided holes */
const comb=(l,r)=>{const g=new T.CylinderGeometry(r*S,r*S,.1*S,6);g.rotateX(Math.PI/2);const im=new T.InstancedMesh(g,k.mat('#040405',{roughness:1,metalness:0}),l.length),M=new T.Matrix4;l.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M)});return im};
const vent=l=>{const c=l[Math.floor(l.length*.42)];return k.part('vents',comb(l,1.62),{zoom:8,at:[c[0]*S,c[1]*S,0]})};
/* flat fold: a panel outline split at a bend */
const plateAt=(R,o,m,z,t=.3)=>put(R,k.plate(o.map(p=>p.map(v=>v*S)),t*S,m),0,0,z);
if(F){
 /* ---------- flush: the box behind the plate, 179 x 61 x 44 mm ---------- */
 const D=44,y0=-10.5,y1=50.5,w=179,b=k.rbox(w*S,(y1-y0)*S,D*S,.8*S,REAR,.3*S);put(face,b,0,(y0+y1)/2,-D);
 const R=new T.Group;R.rotation.x=Math.PI/2;put(face,R,0,y0,-D);               // bottom: connectors, up = towards the front
 row(R,.1235,3.7,false);
 const vp=(R,W0,H0,skip)=>{const l=[];const nx=Math.floor(W0/3.05),ny=Math.floor(H0/3.5);for(let c=0;c<=nx;c++)for(let r=0;r<=ny;r++){const x=(c-nx/2)*3.05,y=(r-ny/2)*3.5+(c%2?1.75:0)-.9;if(Math.abs(y)<=H0/2&&!(skip&&skip(x,y)))l.push([x,y])}return vent(l)};
 const bk=new T.Group;bk.rotation.y=Math.PI;put(face,bk,0,20,-D-.05);const tab=[-54.6,55.2];put(bk,vp(bk,168,52,(x,y)=>tab.some(t=>Math.abs(x-t)<15.5&&y>12)||[[-83,24],[83,24],[83,-20],[-33,-14]].some(([a,b])=>Math.hypot(x-a,y-b)<4.6)),0,0,0);
 for(const t of tab){put(bk,rb(27,15,.8,.4,REAR),t,23,0);put(bk,P.torx(2),t,24.5,.8)}for(const [a,b] of [[-83,24],[83,24],[83,-20],[-33,-14]]){put(bk,rg(2.4,1.4,.3,REAR),a,b,0);put(bk,cy(1.4,.1,HOLE),a,b,0)}
 const tp=new T.Group;tp.rotation.x=-Math.PI/2;put(face,tp,0,y1+.05,-D/2);tp.add(vp(tp,170,38));
 for(const s of [1,-1]){const sd=new T.Group;sd.rotation.y=s*Math.PI/2;put(face,sd,s*(w/2+.05),20,-D/2);put(sd,vp(sd,30,43),0,-3,0);put(sd,rb(11,14,.6,.3,REAR),-s*16,23.5,0);put(sd,P.torx(1.9),-s*17,22,.6)}
 for(const sx of [1,-1])for(const sy of [1,-1]){const h=(pid,x,y,r)=>{const g=new T.Group;g.rotation.y=Math.PI;put(g,cy(r,.1,HOLE),0,0,-1.9);put(g,rg(r+.5,r,.3,EDGE),0,0,-1.95);put(face,pid?k.part(pid,g,{zoom:5}):g,x*sx,y*sy,0)};h('screws',106,45,1.9);h(null,85,60,3.7);h('plugs',69.4,58.5,2.6)}
 root.add(face);
}else{
 /* ---------- desktop and wall: body with four corners cut, height y, front +z ---------- */
 const B=new T.Group,hp=z=>84.6-.3782*(z-1.97),arc=(a,c,b,n=9)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return [(1-t)**2*a[0]+2*t*(1-t)*c[0]+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*c[1]+t*t*b[1]]});
 const cor=[0,1,2,3,4,5,6].map(i=>{const a=i/6*Math.PI/2;return [95.1+6*Math.sin(a),6*(1-Math.cos(a))]}),lo=[...cor,[101.1,80.7],[93.9,113.7],...arc([93.9,113.7],[91.7,123.3],[82.7,123.3]).slice(1)],hi=[...cor.map(([x,z])=>[x+.2,z+8.8]),[101.4,104],[94.8,127],...arc([94.8,127],[92,136],[82.7,136]).slice(1)];
 const all=l=>[...l,...l.slice().reverse().map(p=>[-p[0],...p.slice(1)])],inset=(l,e)=>l.map(([x,z])=>{const cx=0,cz=61;return [x-Math.sign(x-cx)*e*(Math.abs(x)>90||1),z+(z<cz?e:-e)*(z<7||z>78?1:0)]}),lift=(l,h)=>l.map(([x,z])=>[x,h,z]);
 const top=hi.map(([x,z])=>[x,hp(z)+1,z]),mid=lo.map(([x,z],i)=>i<cor.length?[x+.1,54.8,z]:[(x+hi[i][0])/2,(3+top[i][1])/2,(z+hi[i][1])/2]);
 const rings=[lift(inset(lo,2.6),0),lift(inset(lo,1.2),.45),lift(inset(lo,.35),1.4),lift(lo,3),mid,top].map(all);
 const fl=rings.map(r=>r.slice().reverse());
 B.add(solid([...loft(fl),...cap(fl[0],true)],BODY));
 /* back panel, folded where the body leans in */
 const R=new T.Group;R.rotation.y=Math.PI;B.add(R);const U=new T.Group;U.rotation.y=Math.PI;U.rotation.order='YXZ';U.rotation.x=0;put(B,U,0,54.8,0);const U2=new T.Group;U2.rotation.x=-Math.atan2(8.8,27.4);U.add(U2);
 const w=92.6,c=(x,y,a0,r=3)=>Array.from({length:7},(_,i)=>{const a=(a0+i*15)*Math.PI/180;return [x+Math.cos(a)*r,y+Math.sin(a)*r]}),lowO=[...c(w-3,6.8,-90),[w,54.8],[-w,54.8],...c(-w+3,6.8,180)],upO=[[-w,0],[w,0],...c(w-3,20.2,0),...c(-w+3,20.2,90)],g1=(l,e,f)=>l.map(([x,y])=>[x*(1+e/92.6),y]);
 plateAt(R,g1(lowO,.55).map(([x,y])=>[x,y<10?y-.5:y]),HOLE,0,.08);plateAt(R,lowO,REAR,.02,.12);plateAt(U2,g1(upO,.55).map(([x,y])=>[x,y>15?y+.5:y]),HOLE,0,.08);plateAt(U2,upO,REAR,.02,.12);
 {const lw=[],up=[];for(let i=0;i<59;i++){const x=(273+i*24.93-995)*.122,o=i%2;for(let r=0;r<5;r++)if(x*8.2+995<1235||(o?r<1:r<2&&i<58))lw.push([x,(858-(447+(o?14:0)+r*29))*.1235]);
   for(let r=0;r<5;r++){const y=1.9+(4-r)*3.5+(o?-1.75:0)+2;if(![-60.4,0,60.1].some(s=>Math.hypot(x-s,y-18.4)<4.4))up.push([x,y])}}
  put(R,vent(lw),0,0,.16);put(U2,vent(up),0,0,.16);for(const x of [-60.4,0,60.1])put(U2,P.torx(3),x,18.6,.1)}
 row(R,.1235,0,true);for(const x of [583,995,1405]){const g=new T.Group;for(const [a,b,c0,d] of [[13.4,.3,0,1.2],[.3,2.6,-6.6,0],[.3,2.6,6.6,0]])put(g,bx(a,b,.05,HOLE),c0,d,0);put(R,g,(x-995)*.122,5.6,.15)}
 /* side connectors */
 for(const s of [-1,1]){const g=new T.Group;g.add(cy(12.3,.1,HOLE));put(g,rg(12.3,11.6,.35,BLACK),0,0,0);put(g,rg(11.6,10.4,.15,KEY),0,0,0);
  if(s<0){const D=[];for(let i=0;i<=44;i++){const a=(128+284*i/44)*Math.PI/180;D.push([Math.cos(a)*7.9,Math.sin(a)*7.9])}put(g,k.plate(D.map(p=>p.map(v=>v*S)),.2*S,PLUG),0,0,.05);for(const [x,y] of [[-4.1,.6],[4.1,-.2],[-1.9,-3.6],[2,-3.4]]){put(g,cy(1.35,.05,HOLE),x,y,.26);put(g,rg(1.05,.75,.06,NICK),x,y,.27)}put(g,cy(1.5,.05,HOLE),0,2.6,.26);for(const [x,y] of [[-2.6,5],[2.6,5],[-6,-3],[6,-3],[0,-6.4]])put(g,cy(.6,.05,HOLE),x,y,.26);put(g,k.plate([[-1.3,7.4],[1.3,7.4],[.8,9.6],[-.8,9.6]].map(p=>p.map(v=>v*S)),.1*S,NICK),0,0,.1)}
  else{put(g,rg(8.3,7.9,.1,EDGE),0,0,.02);for(const [x,y] of [[4.1,-.2],[1.9,-3.6],[-2,-3.1],[-4.1,.9]])put(g,cy(1.2,.35,NICK,{top:.8}),x,y,.05);put(g,k.plate([[-1.6,10.4],[1.6,10.4],[.8,7.6],[-.8,7.6]].map(p=>p.map(v=>v*S)),.12*S,NICK),0,0,.1);g.rotation.z=0}
  const q=new T.Group;q.rotation.y=s*Math.PI/2;q.add(g);k.part(s<0?'xlrf':'xlrm',g,{zoom:5});put(B,q,s*101.2,31.9,45)}
 /* underside */
 const N=new T.Group;N.rotation.x=Math.PI/2;B.add(N);const ux=x=>(x-944)/7.87,uy=y=>(1230-y)/7.87;
 for(const x of [394,1492])for(const y of [390,1096]){const f=new T.Group;f.add(cy(8.7,2.4,KEY,{top:8}));put(f,rg(6.6,5.2,.4,KEY),0,0,2.4);put(f,cy(2,.3,HOLE),0,0,2.4);put(N,k.part('feet',f,{zoom:6}),ux(x),uy(y),0)}
 for(const [x,y,a,b] of [[490,886,75.8,35],[1335.5,945,49.9,20]])put(N,k.part('labels',rb(a,b,.15,a<60?2:.2,P.dark(C('#38393a'),.85)),{zoom:7}),ux(x),uy(y),0);
 put(N,rg(5.5,5.2,.1,HOLE),0,uy(615),0);
 if(W)for(const [x,y] of [[629,524],[1257,524],[943,916]]){const g=new T.Group,o=P.rr(35.2,48,14,0,0,10),i2=P.rr(24,36.5,9.5,0,0,10);g.add(solid([...loft([o.map(p=>[...p,0]),P.rr(33,45.8,13,0,0,10).map(p=>[...p,2.1]),P.rr(31,43.6,12.4,0,0,10).map(p=>[...p,2.7]),i2.map(p=>[...p,2.7]),P.rr(23,35.5,9,0,0,10).map(p=>[...p,.4])]),...cap(P.rr(23,35.5,9,0,0,10).map(p=>[...p,.4]))],BODY));
  const kh=[...Array.from({length:25},(_,i)=>{const a=(140+i*260/24)*Math.PI/180;return [Math.cos(a)*6.5,-7.6+Math.sin(a)*6.5]}),[3.4,-.5],[3.4,4.5],[2.9,6.6],[1.4,8],[1.4,11.2],[.8,12.3],[-.8,12.3],[-1.4,11.2],[-1.4,8],[-2.9,6.6],[-3.4,4.5],[-3.4,-.5]];put(g,k.plate(kh.map(p=>p.map(v=>v*S)),.1*S,HOLE),0,0,.42);put(N,k.part('keyholes',g,{zoom:6}),ux(x),uy(y),0)}
 face.rotation.x=-69.3*Math.PI/180;put(B,face,0,58.05,72.2);if(W)face.rotateZ(Math.PI);
 if(W){const M=new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0));B.quaternion.setFromRotationMatrix(M);put(root,B,0,-66,-45)}else put(root,B,0,-48,-66)}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
