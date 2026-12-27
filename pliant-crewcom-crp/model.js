/* 3D model of the Pliant CrewCom CRP-22 and CRP-44: 116.1 mm wide, 114.3 high, 58.7 deep (manual, page 27). S = 0.07 units per mm.
   Top: measured from the drawings on pages 12 and 14, 7.28 picture points per mm. Back: read from the slanted pictures on pages 12 and 17. Front: dealer photos.
   x = to the right seen from the front, y = up (0 = middle), z = 0 at the front edge. Needs HDParts, TWKit and lcd.js. */
function CRPModel(k,two){
const S=.07,DEP=58,X=TWKit(k,S,{dep:DEP}),{T,P,m,bb,HOLE,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,CHR,GOLD}=P;
const RUB=m('#1f1e1c',.62),BLK=m('#0a0b0c',.6),BLK2=m('#0e0f10',.5),KEY=k.mat('#77797a',{roughness:.6,metalness:.08}),LX=m('#141516',.7);KEY.color=P.C('#3f4142');
/* smooth skin through closed loops of [x,y,z] in mm */
const skin=(L,mt,cap)=>{const v=[],I=[],n=L[0].length;for(const l of L)for(const p of l)v.push(p[0]*S,p[1]*S,p[2]*S);for(let l=0;l<L.length-1;l++)for(let i=0;i<n;i++){const j=(i+1)%n,a=l*n+i,b=l*n+j,c=a+n,d=b+n;I.push(a,b,c,b,d,c)}
 if(cap)for(const [l,f] of [[0,0],[L.length-1,1]]){const c=v.length/3,q=[0,1,2].map(e=>L[l].reduce((s,p)=>s+p[e],0)/n);v.push(...q.map(e=>e*S));for(let i=0;i<n;i++){const j=(i+1)%n;f?I.push(c,l*n+i,l*n+j):I.push(c,l*n+j,l*n+i)}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(I);g.computeVertexNormals();const o=k.mesh(g,mt);o.material.side=T.DoubleSide;return o};
/* line through points [z,y], t from 0 (back) to 1 (front, below) */
const line=P0=>{const c=new T.CatmullRomCurve3(P0.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal');c.arcLengthDivisions=300;return t=>{const q=c.getPointAt(Math.max(0,Math.min(1,t)));return [q.x,q.y]}};
const crest=line([[-57.4,54.6],[-40,55.6],[-20,56.6],[-9,55.4],[-2.2,49.5],[0,40],[-1,22],[-3.6,6],[-6,1]]),inner=line([[-53,53.6],[-40,54.6],[-20,55.4],[-10,54],[-4.6,48.5],[-2.6,40],[-3.4,22],[-5.8,9],[-7.6,5]]),floor=line([[-51.5,48],[-36,48],[-22,48],[-14.8,47],[-12.6,40],[-10.4,25],[-8.6,12],[-8.6,7]]);
/* rounded loop in (u, t): u = across, t = along the line; ru, rt = corner size */
const N=14,loop=(f,a0,a1,ru,rt,ins=0)=>{const o=[],half=t=>a0+(a1-a0)*t;const seg=(u,t)=>{const h=half(t);o.push([u*h,...(q=>[q[1],q[0]])(f(ins+t*(1-2*ins)))])};
 const E=24;for(let i=0;i<E;i++)seg(-1+ru+(2-2*ru)*i/E,0);for(let i=0;i<N;i++){const a=i/N*Math.PI/2;seg(1-ru+Math.sin(a)*ru,rt-Math.cos(a)*rt)}for(let i=0;i<2*E;i++)seg(1,rt+(1-2*rt)*i/2/E);for(let i=0;i<N;i++){const a=i/N*Math.PI/2;seg(1-ru+Math.cos(a)*ru,1-rt+Math.sin(a)*rt)}
 for(let i=0;i<E;i++)seg(1-ru-(2-2*ru)*i/E,1);for(let i=0;i<N;i++){const a=i/N*Math.PI/2;seg(-1+ru-Math.sin(a)*ru,1-rt+Math.cos(a)*rt)}for(let i=0;i<2*E;i++)seg(-1,1-rt-(1-2*rt)*i/2/E);for(let i=0;i<N;i++){const a=i/N*Math.PI/2;seg(-1+ru-Math.cos(a)*ru,rt-Math.sin(a)*rt)}return o};
const mix=(A,B,t)=>A.map((p,i)=>p.map((q,j)=>q+(B[i][j]-q)*t));
{const g=new T.Group,c=loop(crest,58,54,.22,.12),i1=loop(inner,53.4,49.4,.2,.11),fl=loop(floor,48.6,48,.16,.09),low=line([[-56.5,-9],[-40,-8],[-24,-5],[-12,-2],[-8,0]]),bot=line([[-54,-14.6],[-40,-13.6],[-26,-9],[-15,-4],[-11,-2]]);
 const c2=c.map((p,i)=>[p[0]*.985,p[1]+.35,p[2]*.995-.1]),out=loop(low,58,53,.22,.2),ob=loop(bot,55,50,.2,.18);
 /* widest just below the edge */
 const mid=mix(c,out,.18).map(p=>[p[0]*1.001,p[1],p[2]]);
 put(g,skin([fl,mix(fl,i1,.5),i1,mix(i1,c2,.55),c2,c,mid,mix(c,out,.5),mix(c,out,.8),out,mix(out,ob,.6),ob],RUB,1),0,0,0);
 /* lower part with the battery: plan is wide at the back and narrower at the front */
 const plan=[[-31,-57.4],[49,-57.4],[56.4,-49],[56.6,-24],[50,-13],[2,-12],[-7,-15],[-28,-46]],rp=(y,q,dx=0,dz=0)=>{const c0=[14,-35],V=plan.map(p=>[c0[0]+(p[0]-c0[0])*q+dx,c0[1]+(p[1]-c0[1])*q+dz]),o=[];V.forEach((p,i)=>{const a=V[(i+7)%8],b=V[(i+1)%8],cut=(e)=>{const l=Math.hypot(e[0]-p[0],e[1]-p[1]),r=Math.min(5,l*.42);return [p[0]+(e[0]-p[0])/l*r,p[1]+(e[1]-p[1])/l*r]},A=cut(a),B=cut(b);for(let j=0;j<=6;j++){const t=j/6;const f=(u,v,w)=>(1-t)*(1-t)*u+2*t*(1-t)*v+t*t*w;o.push([f(A[0],p[0],B[0]),y,f(A[1],p[1],B[1])])}});return o};
 put(g,skin([rp(4,1),rp(-10,1),rp(-35,.995),rp(-47,.98,0,-.6),rp(-53,.93,0,-1.6),rp(-56.4,.84,0,-3),rp(-57.1,.74,0,-4)],RUB,1),0,0,0);
 root.add(k.part('case',g,{zoom:9,at:[56*S,-20*S,-35*S],n:[1,.1,.3]}))}
/* ---------- top: b = up in the drawing = towards the front ---------- */
const G=new T.Group;G.rotation.set(Math.PI/2,Math.PI,0,'XYZ');{const e=new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0));G.setRotationFromMatrix(e)}put(root,G,0,48,-28.85);
const u=x=>(x-582)/7.28,v=y=>(282-y)/7.28;X.on(G);
{/* black plate that carries keys and display, with the pictured curved outline */
 const o=[[228,150],[936,150],[936,205],[925,240],[900,262],[866,292],[866,437],[298,437],[298,292],[264,262],[239,240],[228,205]].map(p=>[u(p[0]),v(p[1])]);put(G,holed(o,[],1.4,BLK2,.4),0,0,0);
 for(const s of [-1,1])put(G,rb(9.2,24,.5,1.4,LX,.2),s*43.2,-9.6,0)}
X.on(G,1.4);{const g=new T.Group;put(g,holed(rr(0,0,76,20,.6,3),[rr(0,0,69.6,15.9,.4,2)],1.1,BLK,.4),0,0,0);put(g,bb(75,19,.1,HOLE),0,0,.05);const q=k.screen(69.4*S,15.86*S,1120,(c,a,b,s)=>RPLCD(c,a,b,s.lcd||(two?{v:{t:'home',b:[['Prod'],['Rig',1]]}}:{})));put(g,q,0,0,.4);X.put('lcd',g,0,v(365),{zoom:4.4,at:[0,0,2*S]})}
const pill=(id,x,cut)=>{const g=new T.Group,w=18.6,h=7.5;let o=rr(0,0,w,h,h/2,8);if(cut)o=[...rr(0,0,w,h,h/2,8).filter(p=>p[0]*cut<w/2-3.8),].concat(cut>0?[[w/2-3.4,-h/2],[w/2-.6,-.6],[w/2-.6,1.2],[w/2-3,h/2]]:[]),o=cut<0?rr(0,0,w,h,h/2,8).filter(p=>p[0]>-w/2+3.8).concat([[-w/2+3,h/2],[-w/2+.6,1.2],[-w/2+.6,-.6],[-w/2+3.4,-h/2]]):o;
 o=o.slice().sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]));put(g,holed(o.map(p=>[p[0]*1.05,p[1]*1.12]),[],.1,HOLE,0),0,0,0);put(g,holed(o,[],2.4,KEY,.9),0,0,0);X.put(id,g,u(x),v(236),{zoom:2.8,press:.03})};
const C4=two?[['ka','ta',328],['kd','td',841]]:[['ka','ta',328,0],['kb','tb',496,1],['kc','tc',670,-1],['kd','td',841,0]];X.on(G,1.4);for(const [,id,x,c] of C4)pill(id,x,c);
{const g=new T.Group,q=[[-3.6,-2.4],[3.6,-2.4],[0,3.2]];put(g,holed(q.map(p=>p.map(e=>e*1.12)),[],.1,HOLE,0),0,0,0);put(g,holed(q,[],2.6,KEY,.7),0,0,0);X.put('menu',g,0,v(268),{zoom:2.6,press:.03})}
X.on(G,.5);for(const s of [-1,1]){const g=new T.Group,o=[];for(let i=0;i<=16;i++){const a=Math.PI/2+i/16*Math.PI;o.push([-.3+Math.cos(a)*3.8,Math.sin(a)*3.8])}o.push([4,-3.8],[4,3.8]);const q=o.map(p=>[p[0]*-s*-1,p[1]]);put(g,holed(q.map(p=>[p[0]*1.08,p[1]*1.1]),[],.1,HOLE,0),0,0,0);put(g,holed(q,[],2.8,KEY,.8),0,0,0);X.put(s<0?'f1':'f2',g,s*u(882.5)*1,v(390),{zoom:2.6,press:.03})}
/* ---------- front slope with knobs: 8 degrees ---------- */
const Q=new T.Group;Q.rotation.set(-8*Math.PI/180,0,0);put(root,Q,0,30,-11.9);
put(Q,rb(97,43,1.2,9,BLK2,.5),0,-2.5,-.4);X.on(Q);
for(const [id,,x] of C4){const g=new T.Group,q=new T.Group;put(g,cy(11.2,.6,HOLE,{seg:48}),0,0,.4);put(q,cy(10.9,7.6,BLK,{seg:56,top:9}),0,0,.8);put(q,rg(9,7.4,1.5,BLK,),0,0,8.4);for(let i=0;i<12;i++){const a=i/12*6.2832,b=bb(1.3,1,6.6,m('#26272a',.5));b.rotation.z=a+Math.PI/2;put(q,b,Math.cos(a)*9.7,Math.sin(a)*9.7,1)}put(q,cy(7.4,.4,m('#1e1f21',.6)),0,0,8.6);put(q,cy(4.2,.2,m('#38393b',.5)),0,0,9);g.add(q);const s=st=>q.rotation.z=((st.vol?.[id]??10)-10)*13*Math.PI/180*-1;k.screens.push(s);s({});X.put(id,g,-u(x),6.5,{zoom:3})}
X.ink('#85888a');X.on(Q,.95);tx('CREWCOM',3.6,6,-12.2,{w:700});tx('2400',3.2,24,-12.2,{w:500});
/* ---------- black panel on the lower front ---------- */
{const g=new T.Group;put(g,rb(56,40,1.4,5,BLK2,.5),0,0,0);X.on(g,1.4);X.ink('#9a9c9e');tx('P L I A N T',5,0,-3,{w:700});tx('TECHNOLOGIES',2,0,-9,{w:500});X.on(Q);root.add(k.part('front',g,{zoom:6}));g.position.set(24.5*S,-27*S,-12.9*S);g.rotation.x=.05}
/* ---------- back: viewer coordinates ---------- */
const B=new T.Group;B.rotation.y=Math.PI;put(root,B,0,0,-57.3);X.on(B);
{const o=[[-44,34],[46,34],[46,10],[22,10],[22,-41],[17,-49],[-37,-49],[-42,-42],[-44,-30]],g=new T.Group;put(g,holed(o,[],.7,LX,.3),0,0,0);X.put('door',g,0,0,{zoom:6,at:[-20*S,-35*S,1*S]});const r=new T.Group;put(r,rb(16,3.4,1.4,.8,BLK,.3),0,0,0);for(let i=-2;i<3;i++)put(r,bb(.7,2.2,.5,RUB),i*2,0,1.3);X.put('release',r,-8,-51.4,{zoom:3})}
for(const [x,y] of [[-25,41],[27,41]]){put(B,cy(5.6,1.6,LX,{top:5}),x,y,0);X.phil(B,x,y,1.4,3,CHR)}
for(const s of [-1,1]){put(B,holed([[-3.6,9],[3.6,9],[1.6,-9],[-1.6,-9]],[],.6,BLK,.1),s*44.5,36,.2);X.phil(B,s*44.5,41.6,.6,1.9,NI)}
{const g=new T.Group;put(g,cy(5.2,.9,BLK,{top:4.8}),0,0,0);put(g,rg(5.2,4.4,1.3,RUB),0,0,0);put(g,cy(3.7,1.5,m('#2a2b2d',.5),{top:3.4}),0,0,.3);X.on(g,1.85);X.ink('#dfe2e2');const a=[...Array(21)].map((_,i)=>{const q=(130+i/20*280)*Math.PI/180;return [Math.cos(q)*1.6,Math.sin(q)*1.6]});X.path(a,.4);X.path([[0,.4],[0,2]],.4);X.on(B);X.put('power',g,44,0,{zoom:2.8})}
put(B,cy(3,.8,BLK,{top:2.7}),31,-3,0);
/* belt clip on its hinge, opens a little away from the pack */
{const g=new T.Group,o=[[-18,2],[18,2],[20,0],[19.6,-8],[11.5,-66],[9,-71],[5,-73],[-5,-73],[-9,-71],[-11.5,-66],[-19.6,-8],[-20,0]],h=[...rr(0,-7,25,3.4,1.7,6)];const c=holed(o,[h],2.4,BLK,.8);c.rotation.x=.045;put(g,c,0,0,5.6);const c2=holed([[-14,-14],[14,-14],[8,-64],[5,-68],[-5,-68],[-8,-64]],[],.5,LX,.3);c2.rotation.x=.045;put(g,c2,0,0,8.1);put(g,bb(30,9,5.6,BLK),0,-14,0);for(const s of [-1,1])put(g,bb(3,7,7,LX),s*16.5,-14,0);X.put('clip',g,0,53,{zoom:6,at:[0,-30*S,8*S]})}
/* USB cover on the side that is at the right seen from the back */
{const g=new T.Group;put(g,rb(8,16.5,1.6,4,LX,.6),0,0,0);put(g,rb(6,14,.4,3,BLK,.1),0,0,1.6);const q=k.part('usb',g,{zoom:3});q.rotation.y=-Math.PI/2;q.position.set(-57.3*S,19*S,-33*S);root.add(q)}
/* headset connector under the wide part */
{const g=new T.Group;put(g,cy(11,1.6,BLK,{top:10.4,seg:48}),0,0,0);put(g,rg(9.3,8,1.6,k.mat('#3b3d40',{metalness:.5,roughness:.4})),0,0,1);put(g,cy(8,.1,HOLE),0,0,1.65);for(const [a,b] of [[-4.1,-.2],[-1.9,-3.6],[2,-3.1],[4.1,.9]])put(g,cy(1.1,1.6,GOLD,{top:.8}),a,b,1.7);const q=k.part('hs',g,{zoom:3.4,n:[0,-1,0],at:[0,0,2*S]});q.rotation.x=Math.PI/2;q.position.set(-39*S,-11.4*S,-34*S);root.add(q)}
X.done()}
