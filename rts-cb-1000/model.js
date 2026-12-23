/* 3D model of the RTS CB-1000 charging bay. S = 0.03 units per mm. The body comes from shape.js; every part on it is placed in mm.
   Front details measured from the drawing on p. 31 (tilted 14.5 degrees), back and underside from the drawings on p. 32. Needs HDParts and CB. */
function CB1000Model(k){
const T=k.T,S=.03,P=HDParts(k,S),{rb,rg,cy,put,C}=P;
const HOLE=new T.MeshBasicMaterial({color:'#050505'}),m=(c,r=.7)=>P.dark(C(c),r);
const TOPC=m('#232425',.78),RIBC=m('#161718',.85),RIM=m('#2c2d2e',.7),DK=m('#101112',.85),KEY=m('#0a0b0c',.5),BRASS=k.mat('#a8823a',{metalness:.9,roughness:.35}),STEEL=k.mat('#66686a',{metalness:.85,roughness:.32}),BLK=m('#0d0e0f',.45),PAPER=m('#b9babb',.8),EDG=m('#3a3c3e',.5);
const root=k.group(null,0,-1.85,-2.25);
const bb=(w,h,d,mt)=>rb(w,h,d,.01,mt),pl=(pts,d,mt,b=0)=>k.plate(pts.map(p=>p.map(v=>v*S)),d*S,mt,b*S),holed=(o,h,d,mt,b=0)=>P.holed(P.shape(o),h.map(l=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))?l:l.slice().reverse()),d,mt,b);
const circ=(x,y,r,n=28)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]);
const tube=(l,r,mt,cl)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),!!cl,'centripetal'),l.length*2,r*S,6,!!cl),mt);
const label=(t,h,o={})=>{const q=P.text(t,h,{color:'#d4d6d7',...o});q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});return q};
/* ---------- body ---------- */
{const q=CB_MESH(),g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(q.P.map(v=>v*S),3));g.setAttribute('normal',new T.BufferAttribute(q.N,3));g.setIndex(new T.BufferAttribute(q.T,1));
 /* deeper inside a bay = darker */
 const n=q.P.length/3,cl=new Float32Array(n*3),a=C('#252627'),d=C('#0c0c0d');for(let i=0;i<n;i++){const x=q.P[3*i],y=q.P[3*i+1],z=q.P[3*i+2],w=CB.vw(y,z)[1],c=a.clone();if(z>7.5&&w>1.5&&Math.abs(x)<181&&y>.5&&z<148.5)c.lerp(d,Math.min(1,(w-1.5)/18)*.8);cl.set([c.r,c.g,c.b],3*i)}
 g.setAttribute('color',new T.BufferAttribute(cl,3));const o=k.mesh(g,P.dark(new T.Color(1,1,1),.8,{vertexColors:true}));root.add(k.part('case',o,{zoom:17,at:[34*S,20*S,150*S],n:[0,.35,.94]}))}
{const g=new T.Group;put(g,label('RTS',12,{w:800}),0,0,0);const q=new T.Mesh(new T.PlaneGeometry(38*S,36*S),new T.MeshBasicMaterial({visible:false}));g.add(q);const o=k.part('case',g,{zoom:17,n:[0,.35,.94]});put(root,o,0,20,150.7);k.parts.case.reverse()}
/* ribbed band around the front and sides, up to the curved seam */
const half=CB.half,path=[];/* right half, from the middle of the front to the back: [x, z, nx, nz] */
for(let x=0;x<half(150)-26;x+=6)path.push([x,150,0,1]);for(let i=0;i<=14;i++){const a=i/14*Math.PI/2,h=half(125+25*Math.cos(a));path.push([h-25+25*Math.sin(a),125+25*Math.cos(a),Math.sin(a),Math.cos(a)])}for(let z=121;z>18;z-=5)path.push([half(z),z,1,.04]);path.push([half(18),18,1,0],[half(14)-.8,13.5,.92,-.39],[half(11)-2.6,10.4,.75,-.66]);
const off=(p,d)=>[p[0]+p[2]*d,p[1]+p[3]*d];
{const HP=[[0,18.8],[4,19.2],[10,21.8],[20,24.2],[29,22],[35,19.2],[40,18.8]],hp=y=>{let i=1;while(i<HP.length-1&&y>HP[i][0])i++;const a=HP[i-1],b=HP[i],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*(t*t*(3-2*t))};
 const band=new T.Group;for(const s of [1,-1]){const V=[],X=[],A=path.filter(p=>p[0]>24.5||p[1]<150),row=11;const col=(p,edge)=>{const top=CB.seam(p[1])-.5;for(let j=0;j<=row;j++){const y=.8+(top-.8)*j/row,q=off(p,.35);if(edge)q[0]=hp(y);V.push(s*q[0]*S,y*S,q[1]*S)}};col(A[0],1);A.forEach(p=>col(p));const n=A.length+1;for(let i=0;i<n-1;i++)for(let j=0;j<row;j++){const a=i*(row+1)+j,b=a+row+1;s>0?X.push(a,b,b+1,a,b+1,a+1):X.push(a,b+1,b,a,a+1,b+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(X);g.computeVertexNormals();band.add(k.mesh(g,RIBC));
  for(let i=0;i<34;i++){const y=3.2+i*3.03,l=[];if(y<37)l.push([s*(hp(y)+4.4),y,150.4]);for(const p of path){const q=off(p,.4);if((p[1]==150&&p[0]<hp(y)+7)||CB.seam(p[1])<y+2.4)continue;l.push([s*q[0],y,q[1]])}if(l.length>2)band.add(tube(l,.55,RIBC))}
  /* rim of the middle panel */
  const e=[];for(let y=.8;y<=39.5;y+=2.4)e.push([s*hp(y),y,150.6]);band.add(tube(e,.75,RIM));
  band.add(tube(path.map(p=>{const q=off(p,-.05);return [s*q[0],CB.seam(p[1])-.1,q[1]]}),.55,m('#1d1e1f',.8)))}
 root.add(k.part('case',band,{zoom:17,at:[34*S,20*S,150*S],n:[0,.35,.94]}));}
/* ---------- sloping front: x to the right, y up the slope from the front edge, z out of it ---------- */
const F=new T.Group;F.rotation.x=-46*Math.PI/180;put(root,F,0,40,146);
const led=(id,x,y,tx,ty,t,tick)=>{const g=new T.Group;put(g,rg(2.6,2.2,.2,HOLE),0,0,-.05);const d=k.mesh(new T.SphereGeometry(2.2*S,24,10,0,6.2832,0,Math.PI/2),m('#6f777c',.25));d.rotation.x=Math.PI/2;d.scale.y=.45;g.add(d);
 const s=k.screen(11*S,11*S,96,(G,a,b,st)=>{G.clearRect(0,0,a,b);const c=st&&st.leds&&st.leds[id];if(!c)return;const q=G.createRadialGradient(a/2,b/2,2,a/2,b/2,a/2);q.addColorStop(0,c);q.addColorStop(.36,c);q.addColorStop(.48,c+'66');q.addColorStop(1,c+'00');G.fillStyle=q;G.fillRect(0,0,a,b)});s.material.transparent=true;s.material.depthWrite=false;put(g,s,0,0,1.15);
 put(F,k.part('leds',g,{zoom:6}),x,y,0);put(F,label(t,5,{w:700}),x+tx,y+ty,.12);const l=P.flat(bb(.45,4,.05,P.ink('#0a0a0b')));l.rotation.z=tick;put(F,l,x-Math.sin(tick)*4.6,y+Math.cos(tick)*4.6,.06)};
led('b1',-152.5,69.4,-5.8,-.6,'B1',-.8);led('b2',-90.4,6.1,-5.8,0,'B2',-.8);led('b3',0,58.7,0,-6.6,'B3',0);led('b4',89.6,6.1,5.8,0,'B4',.8);led('b5',151.7,69.4,5.8,-.6,'B5',.8);
/* legend with the five light signals */
{const g=new T.Group,W=35.4,H=52.9;put(g,P.fr(W,H,.14,.35,1,m('#0c0d0d',.9)),0,0,-.03);const s=k.screen(W*S,H*S,420,(G,a,b)=>{G.clearRect(0,0,a,b);const u=a/35.4,wh='#d9dbdc';[['#19c76a',1],['#19c76a',0],['#ff7a1c',0],['#e8231b',0],['#e8231b',1]].forEach(([c,solid],i)=>{const y=b*[.126,.313,.504,.69,.878][i],x=a*(.31-.035*i/2);G.fillStyle=G.strokeStyle=c;G.beginPath();G.arc(x,y,2.1*u,0,7);G.fill();G.lineWidth=.7*u;for(let j=0;j<8;j++){const q=j*Math.PI/4;G.setLineDash(solid?[]:[.7*u,.5*u]);G.beginPath();G.moveTo(x+Math.cos(q)*2.7*u,y+Math.sin(q)*2.7*u);G.lineTo(x+Math.cos(q)*4.5*u,y+Math.sin(q)*4.5*u);G.stroke()}G.setLineDash([]);
  const X=a*(.71-.01*i);G.strokeStyle=G.fillStyle=wh;G.lineWidth=.6*u;if(i<3){G.strokeRect(X-5.5*u,y-2.7*u,10.4*u,5.4*u);G.strokeRect(X+4.9*u,y-1.3*u,1.3*u,2.6*u);for(let j=0;j<[4,3,1][i];j++)G.fillRect(X+(-4.8+j*2.45)*u,y-2*u,1.9*u,4*u)}
  else if(i==3)for(const [o,f] of [[-2.4,0],[2.4,1]]){G.beginPath();G.arc(X+o*u,y+1.7*u,1.3*u,-1,4.14);G.lineTo(X+(o-.7)*u,y-2.3*u);G.arc(X+o*u,y-2.3*u,.7*u,Math.PI,0);G.closePath();f?G.fill():G.stroke();for(const h of [-2,-.8,.4])G.fillRect(X+(o-2.9)*u,y+h*u,1.4*u,.45*u)}
  else{G.beginPath();G.moveTo(X,y-3*u);G.lineTo(X+3.6*u,y+2.9*u);G.lineTo(X-3.6*u,y+2.9*u);G.closePath();G.fill();G.fillStyle='#1b1c1d';G.fillRect(X-.35*u,y-1.2*u,.7*u,2.2*u);G.fillRect(X-.35*u,y+1.5*u,.7*u,.7*u)}})});s.material.transparent=true;s.material.polygonOffset=true;s.material.polygonOffsetFactor=-3;put(g,s,0,0,.08);g.rotation.z=0;put(F,k.part('legend',g,{zoom:7}),-142.3,36,0)}
/* power button; its symbol lights up green */
{const g=new T.Group;put(g,rg(9.3,8.7,.3,HOLE),0,0,-.05);put(g,cy(8.7,1.7,KEY,{top:8.1}),0,0,-.1);const s=k.screen(12*S,12*S,160,(G,a,b,st)=>{G.clearRect(0,0,a,b);const v=st&&st.leds&&st.leds.pwr;G.strokeStyle=v||'#d9dbdc';if(v){G.shadowColor=v;G.shadowBlur=14}G.lineWidth=a*.115;G.lineCap='round';G.beginPath();G.arc(a/2,b*.53,a*.33,-.98,Math.PI+.98);G.stroke();G.beginPath();G.moveTo(a/2,b*.12);G.lineTo(a/2,b*.48);G.stroke()});s.material.transparent=true;put(g,s,0,0,1.68);put(F,k.part('power',g,{press:1,zoom:5}),143.2,39.3,0)}
/* bays: number on the floor and the small raised bar on the left side */
CB.BAYS.forEach((b,i)=>{const g=new T.Group;put(g,label('B'+(i+1),10,{color:'#4b4e50',w:700}),-24.5,38,.15);put(g,rb(3.2,23,2,.8,DK,.4),-45.6,0,0);g.children[1].rotation.set(Math.PI/2,0,0);put(g,g.children[1],-46.4,27,24);
 const n=b.v>50?'bayr':'bayf';put(F,k.part(n,g,{zoom:10,at:[14*S,20*S,.5*S]}),b.c,b.v,-CB.D)});
/* ---------- back, seen from behind ---------- */
const B=new T.Group;B.rotation.y=Math.PI;put(root,B,0,0,7);const rx=x=>(x-979)/4.917,ry=y=>(695-y)/4.917;
const solid=(tris,mat)=>{const p=[];for(const t of tris)for(const v of t)p.push(...v.map(q=>q*S));const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();const o=k.mesh(g,mat);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
const REAR=m('#242526',.8);
{const rib=(x,t,b)=>{const a=8/4.917,c=18/4.917,y1=ry(t),y0=ry(b),X=rx(x),h=5.4;return solid([[[X-c,y0,0],[X+c,y0,0],[X+c*.7,y0,h],[X-c*.7,y0,h]],[[X-a,y1,0],[X+a,y1,0],[X+a*.8,y1,.7],[X-a*.8,y1,.7]]].reduce((A,q,i,l)=>{if(i)return A;const L=l[0],H=l[1];for(let j=0;j<4;j++){const n=(j+1)%4;A.push([L[j],L[n],H[n]],[L[j],H[n],H[j]])}A.push([L[0],L[1],L[2]],[L[0],L[2],L[3]],[H[0],H[1],H[2]],[H[0],H[2],H[3]]);return A},[]),REAR)};
 for(const [x,t,b] of [[298,427,550],[357,427,550],[416,371,622],[475,297,695],[770,297,557],[830,297,557],[889,371,557],[1066,371,557],[1125,297,557],[1184,297,557],[1480,297,695],[1540,371,695],[1598,427,695],[1657,427,695]])B.add(rib(x,t,Math.min(b,ry(b)<36&&Math.abs(rx(x))<84?518:b)));
 for(const [x,t,b,w] of [[209,230,550,11],[1746,230,695,11],[977,410,518,10]]){const h=(b-t)/4.917;const g=new T.Group;put(g,rb(w,h,3,2.6,REAR,.4),0,-h/2+4,0);put(g,cy(3.4,.1,HOLE),0,0,3);put(g,P.cross(2.7),0,0,2.6);put(B,g,rx(x),ry(t)-4,0)}
 /* feet with four hollow squares each */
 for(const X of [173.5,-173.5]){for(const [a,b] of [[368,447],[462,517],[530,587],[597,655]]){const h=(b-a)/4.917,y=ry((a+b)/2);put(B,rb(10,h,.1,1.2,HOLE),X,y,7);put(B,P.fr(11.4,h+1.4,.5,.8,1.8,REAR),X,y,6.9)}}
 /* hangers */
 const kh=(cx,cy0,R,w,top,n)=>{const o=[],a0=Math.asin(w/R);for(let i=0;i<=24;i++){const a=Math.PI/2+a0+(Math.PI*2-2*a0)*i/24;o.push([cx+Math.cos(a)*R,cy0+Math.sin(a)*R])}for(let i=0;i<=10;i++){const a=i/10*Math.PI;o.push([cx+Math.cos(a)*w,top-w+Math.sin(a)*w])}return o};
 const hang=(P0,id,x,y,R,w,top,z,up)=>{const g=new T.Group,o=kh(0,0,R,w,top);put(g,pl(o,.06,HOLE),0,0,.06);put(g,holed(o.map(([a,b])=>[a*1.16,(b-2)*1.1+2]),[o],.35,m('#303233',.6)),0,0,-.05);put(P0,k.part(id,g,{zoom:5}),x,y,z)};
 for(const X of [rx(122.5),rx(1830)])hang(B,'hangb',X,ry(280),6.5,3.5,17.6,0);
 /* slot for the locking plate */
 {const g=new T.Group;put(g,pl([[-12,-2.6],[12,-2.6],[11.4,2.6],[-11.4,2.6]],.1,HOLE),0,0,.05);put(g,holed([[-13.4,-3.8],[13.4,-3.8],[12.8,3.8],[-12.8,3.8]],[[[-12,-2.6],[12,-2.6],[11.4,2.6],[-11.4,2.6]]],.3,m('#303233',.6)),0,0,0);put(B,k.part('slot',g,{zoom:5}),0,15.2,-17)}
 /* mains inlet at the end of its channel, facing back */
 {const g=P.iec();g.rotation.z=Math.PI/2;const h=new T.Group;h.add(g);put(B,k.part('mains',h,{zoom:8,az:.12,el:.05}),-144,14.9,-84.9)}
 /* ---------- underside ---------- */
 const N=new T.Group;N.rotation.x=Math.PI/2;root.add(N);const ux=x=>(x-1024)/4.97,uz=y=>150-(y-72)/4.97,vent=[],vh=[];
 [279,339,458,518,577,637,697,756,816,876,935,995,1054,1114,1174,1234,1293,1353].forEach(x=>vent.push([x,251]));for(let i=0;i<22;i++)vent.push([219+i*59.65,430]);for(const x of [219,279,339,398])vent.push([x,609]);for(const x of [515,1166,1352])for(const y of [548,608,668])vh.push([x,y]);
 {const g=new T.Group,M=new T.Matrix4,im=(l,w,h)=>{for(const [mt,e,z] of [[m('#2e3031',.7),1.1,.03],[k.mat('#040405',{roughness:1,metalness:0}),0,.09]]){const q=new T.InstancedMesh(new T.PlaneGeometry((w+e)*S,(h+e)*S),mt,l.length);l.forEach(([x,y],i)=>{M.makeTranslation(ux(x)*S,uz(y)*S,z*S);q.setMatrixAt(i,M)});g.add(q)}};im(vent,4,19.8);im(vh,20.3,4);N.add(k.part('vents',g,{zoom:13,at:[ux(995)*S,uz(430)*S,0]}))}
 for(const [x,y] of [[227,166],[1822,166],[137,738],[1912,738]]){const g=new T.Group;put(g,cy(6.1,1.4,m('#070808',.95),{top:5.6}),0,0,0);put(g,cy(1.6,.1,HOLE),0,0,1.4);put(N,k.part('feet',g,{zoom:6}),ux(x),uz(y),0)}
 for(const [x,y] of [[230,270],[1820,270],[130,606],[1920,606]]){const g=new T.Group;put(g,rg(5.6,5.1,.25,m('#303233',.6)),0,0,0);put(g,rg(3.1,1.9,.6,BRASS),0,0,0);put(g,cy(1.9,.1,HOLE),0,0,.1);put(N,k.part('insert',g,{zoom:5}),ux(x),uz(y),0)}
 for(const [x,y] of [[167,155],[1024,155],[1882,155]]){put(N,cy(4.8,.1,HOLE),ux(x),uz(y),.05);put(N,rg(5.4,4.8,.3,m('#303233',.6)),ux(x),uz(y),0)}
 for(let i=0;i<4;i++)put(N,cy(.9,.08,HOLE),ux(1002+i*15),uz(542),.05);
 for(const x of [165,1885])hang(N,'hangu',ux(x),uz(408),6.6,3.4,20.5,0);
 const lab=(x0,y0,x1,y1,t)=>{const w=(x1-x0)/4.97,h=(y1-y0)/4.97,g=new T.Group;g.add(rb(w,h,.12,.3,PAPER));t.forEach(([s,z,X,Y,o])=>put(g,label(s,z,{color:'#17181a',w:700,...o}),X,Y,.16));put(N,k.part('labels',g,{zoom:6}),ux((x0+x1)/2),uz((y0+y1)/2),0)};
 lab(581,507,963,686,[['CB-1000',3.4,-28,6,{}],['Mat/N. F01U425738',3,-21.4,1.5,{w:500}]]);lab(1378,131,1760,312,[]);
 put(N,label('100-240V ~ 1.5A 50-60Hz',5,{}),137,95,.1);
 {const g=rb(68,20,.12,.3,PAPER),h=new T.Group;h.add(g);g.rotation.z=Math.PI/2;h.rotation.set(0,(90-56)*Math.PI/180+.0,0);const h2=new T.Group;h2.add(h);h.position.set(ux(1600)*S,uz(567)*S,-15*S);h.rotation.y=56*Math.PI/180;N.add(k.part('labels',h2,{zoom:6,at:[ux(1600)*S,uz(567)*S,-15*S]}))}
 /* ---------- accessories ---------- */
 /* bracket for plasterboard walls, against the underside as in the maker's photos */
 {const G=new T.Group,a=(cx,cy0,r,a0,a1)=>Array.from({length:9},(_,i)=>{const t=(a0+(a1-a0)*i/8)*Math.PI/180;return [cx+Math.cos(t)*r,cy0+Math.sin(t)*r]}),o=[[-199,-2],[-199,125],[199,125],[199,-2],[158,-2],...a(138,28.6,20,0,90),...a(-138,28.6,20,90,180),[-158,-2]];
  G.add(k.part('bracket',holed(o,[circ(180,42.6,1.7),circ(-180,42.6,1.7)],2,BLK,.2),{zoom:15,at:[60*S,90*S,2*S]}));
  for(const s of [-1,1]){put(G,holed(P.rr(19,127,7,s*208,61.5,6),[circ(s*209,114.5,3.6),circ(s*206,7.5,3.6)],2,BLK,.2),0,0,7);const w=bb(2,125,8.6,BLK);put(G,w,s*199.4,61.5,.3);const lg=rb(20,54,2,5,BLK,.2);lg.rotation.x=Math.PI/2;put(G,lg,s*173,-2,-25);
   const st=new T.Group;put(st,cy(4.4,1.6,STEEL),0,0,-3.2);put(st,cy(2.6,3.4,STEEL),0,0,-1.6);put(st,rg(5,2.6,.7,STEEL),0,0,2);put(G,st,s*177,97.3,0);const h=new T.Group;put(h,rg(5,3.6,.25,EDG),0,0,9);put(G,k.part('bholes',h,{zoom:7}),s*209,114.5,0);const h2=new T.Group;put(h2,rg(5,3.6,.25,EDG),0,0,9);put(G,k.part('bholes',h2,{zoom:7}),s*206,7.5,0)}
  const Q=new T.Group;put(Q,G,0,0,1.5);N.add(Q);k.extra('bracket',Q)}
 /* locking plate: a T-shaped strap in the slot, with a screw hole at its lower end */
 {const G=new T.Group,st=[[-11,-2],[11,-2],[11,2],[-11,2]];put(G,pl(st,3,BLK,.2),0,15.2,-19);const a=new T.Group;const s1=rb(9,22,1.6,.5,BLK,.2);put(a,s1,0,-10,0);a.rotation.x=.62;put(G,a,0,15,-16);
  const e=holed([...Array.from({length:17},(_,i)=>{const t=Math.PI+i/16*Math.PI;return [Math.cos(t)*5.2,-9+Math.sin(t)*5.2]}),[4.5,-1.5],[-4.5,-1.5]],[circ(0,-9,2.7)],1.6,BLK,.2);put(G,e,0,.5,-3);B.add(k.part('lock',G,{zoom:6,at:[0,-3*S,-1*S]}));k.extra('lock',G)}}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
