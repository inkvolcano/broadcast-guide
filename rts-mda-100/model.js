/* 3D model of the RTS MDA-100. S = 0.05 units per mm, z = 0 at the front. Needs TWKit.
   Size 483 x 44 x 213 mm (manual p. 8). Positions measured from straight photos of a used unit, front and rear 482.6 mm wide. */
function MDAModel(k){
const X=TWKit(k,.05,{dep:213,case:'#3f4246',face:'#6a6b6c'}),{T,P,F,B,S,m,bb,HOLE,BLACK,ZN,root,DEP}=X,{put,cy,rg,rb}=P;
const fit=(o,w)=>{o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;o.scale.x=w*S/(b.max.x-b.min.x);return o},L=(t,h,x,y,w,o={})=>fit(X.tx(t,h,x,y,{align:'left',w:600,...o}),w),C=(t,h,x,y,w,o={})=>{const q=X.tx(t,h,x,y,{w:600,...o});return w?fit(q,w):q},R=(t,h,x,y,w)=>L(t,h,x-w,y,w);
const W=482.6,H=43.7,BW=445,slot=(s=1)=>[-1,1].flatMap(a=>[-1,1].map(b=>X.rr(a*234.3,b*15.6,9.6,6.8,3.3,8)));
/* brushed metal and yellow zinc surfaces */
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;return t};let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;
const ALU=k.mat('#5c5e60',{metalness:.55,roughness:.46}),GR=k.mat('#5f5b45',{metalness:.45,roughness:.5});
const brush=tex(1024,96,q=>{for(let y=0;y<96;y++)for(let i=0;i<7;i++){const v=205+rn()*50|0;q.fillStyle=`rgba(${v},${v},${v+2},.55)`;if(!i){q.fillStyle=`rgb(${v},${v},${v+2})`;q.fillRect(0,y,1024,1)}else q.fillRect(rn()*1024,y,80+rn()*400,1)}});
const zinc=tex(1024,96,q=>{q.fillStyle='#d8d2b4';q.fillRect(0,0,1024,96);for(let i=0;i<46;i++){const x=rn()*1024,y=rn()*96,r=40+rn()*70,e=q.createRadialGradient(x,y,0,x,y,r),c=['#e0bfae','#bfd0a2','#e2dcc0','#c9bfa0','#d6b9a8'][i%5];e.addColorStop(0,c+'aa');e.addColorStop(1,c+'00');q.fillStyle=e;q.fillRect(0,0,1024,96)}});
/* flat skin in front of a panel, with the same holes */
const skin=(G,o,holes,map,mt)=>{const v=l=>l.map(p=>new T.Vector2(p[0]*S,p[1]*S)),sh=new T.Shape(v(o));sh.holes=holes.map(h=>new T.Path(v(h)));const g=new T.ShapeGeometry(sh),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/(W*S)+.5,p.getY(i)/(H*S)+.5);const q=k.mesh(g,mt);mt.map=map;q.castShadow=false;put(G,q,0,0,.02)};
/* front */
const outX=[-129.7,-110,-90.2,-70.5,-50.6,-30.7,-10.8,9.4],inX=[41.3,61.8,82.1,102.6,123.2,143.9,164.8,186.1],ho=[...slot(),...[...outX,...inX].map(x=>X.circ(x,-10,2.45,24)),X.circ(-162.1,-8.9,1.9,20)],fp=new T.Group;
put(fp,X.holed(X.rr(0,0,W,H,1,3),ho,3,ALU,.15),0,0,-3);skin(fp,X.rr(0,0,W-.7,H-.7,.9,3),ho,brush,k.mat('#6d6f72',{metalness:.45,roughness:.5}));for(const x of [-210.4,209.8])for(const y of [12.2,-12.7])X.phil(fp,x,y,0,3.6);F.add(k.part('panel',fp,{zoom:14,at:[-120*S,2*S,0],n:[0,0,1]}));
X.on(F,.05);X.ink('#101113');C('RTS',6.2,-193.4,14.7,15.2,{w:900,it:1});L('by',3,-184.6,13,4,{it:1});L('TELEX',3.2,-179.7,13.2,12.9,{w:800});L('MDA-100',3.5,-196.1,6,24.5);L('POWER',3.6,-186,-8.9,19);
const br=(a,b,c,d,t,x,w)=>{X.path([[a,3],[a,7.8],[b,7.8]],.75);X.path([[c,7.8],[d,7.8],[d,3]],.75);C(t,3.9,x,8.5,w)};br(-129.7,-86,-36.8,9.5,'OUTPUT LEVEL',-62.7,39.4);br(41.3,88.6,137,186.3,'INPUT LEVEL',112.5,35.4);
[['olev',outX],['ilev',inX]].forEach(([id,l])=>l.forEach((x,i)=>{X.on(F,.05);C(String(i+1),3.7,x,-2.7);const g=new T.Group;put(g,cy(2.4,.05,HOLE),0,0,-2.6);put(g,cy(2.2,6.4,BLACK,{seg:28,top:2}),0,0,-2.5);put(g,cy(2,.5,BLACK,{seg:28,top:1.3}),0,0,3.9);put(g,cy(.5,.06,m('#8a8c8e',.4),{seg:14}),0,0,4.4);X.put(id,g,x,-10,{zoom:4})}));
{const g=new T.Group;put(g,cy(1.75,2.6,m('#121315',.35),{seg:24,top:1.2}),0,0,-2.2);X.put('pwr',g,-162.1,-8.9,{zoom:4})}
/* housing: chassis, cover and rear plate with ears */
{const g=new T.Group,D=DEP-3-1.6,CV=X.CASE,SB=m('#1a1b1d',.5);for(const s of [1,-1]){put(g,rb(BW,1.2,D,.4,CV,.15),0,s*20.9,-DEP+1.6);
  const sh=X.holed(X.rr(0,0,D,40.6,.3,2),[X.rr(s*45,2,30,17,4,6)],1.2,CV,.1),q=new T.Group;q.add(sh);q.rotation.y=s*Math.PI/2;put(g,q,s*(BW/2-1.3),0,-3-D/2);
  put(g,bb(.3,.35,D-1,HOLE),s*(BW/2),17.6,-DEP+2)}
 for(const x of [-214.5,214.5])for(const z of [-14,-78,-203]){const q=X.phil(g,x,21.4,z,1.9,SB);q.rotation.x=-Math.PI/2}
 put(g,bb(BW-3,40.6,1,CV),0,0,-4);root.add(k.part('case',g,{zoom:20,at:[-90*S,21.5*S,-90*S],n:[0,.9,.45]}))}
const J=[['j1',-193,3,-207.2,'J1'],['j2',-146.8,6,-166.6,'J2'],['j3',-95.8,6,-115.8,'J3'],['j4',-38,3,-53,'J4'],['j5',7.6,6,-12.5,'J5'],['j6',58.5,6,38.2,'J6'],['j7',102.6,3,88.4,'J7']],cw=n=>n*4.2+5,cut=J.flatMap(([,x,n])=>[[[x-2.5,-4],[x+2.5,-4],[x+2.5,.4],[x-2.5,.4]],X.rr(x,-10.55,cw(n)-.6,11.1,.3,2)]).concat([X.rr(170.5,-1.2,29,24,1,2)]),rh=[...slot(),...cut],rp=new T.Group;
const RO=X.rr(0,0,W,H,1,3);put(rp,X.holed(RO,rh,1.6,GR,.12),0,0,-1.6);skin(rp,X.rr(0,0,W-.4,H-.4,.9,3),rh,zinc,k.mat('#6b6758',{metalness:.35,roughness:.5}));put(rp,bb(BW-4,40,.3,m('#0b0c0d',.9)),0,0,-6);
for(const y of [1,-1]){put(rp,bb(BW-1,.35,.05,HOLE),0,y*20.2,.04);for(const s of [1,-1])put(rp,bb(2,1.6,.05,HOLE),s*222,y*19.9,.05)}
for(const x of [-228,227.9])for(const y of [13,-14]){put(rp,rg(4.4,2,.7,ZN),x,y,0);X.phil(rp,x,y,.7,3.9)}B.add(k.part('rear',rp,{zoom:14,at:[-60*S,12*S,0],n:[0,0,1]}));
X.on(B,.06);L('TELEX COMMUNICATIONS, INC.',4.8,-219.2,14.8,72,{w:700});L('Made in the U.S.A.',4,-219.2,8.7,36,{w:700,it:1});L('SERIAL NO.',3.3,-60.6,11.4,20.6);
const WH=m('#a9acae',.6);[[-219.2,-2.2,10.7,13],[-25.1,9.6,28.6,10.2],[-14.9,2.7,12.8,5.6],[25.1,6.8,28,19.3]].forEach(([x,y,w,h],i)=>put(B,rb(w,h,.12+i*.02,1,WH,.03),x,y,.05));
/* connectors: square cells with a pin each, latch at the top */
const GN=m('#53645a',.6),GD=m('#121714',.9),MP=k.mat('#c9c6b8',{metalness:.7,roughness:.35});
J.forEach(([id,x,n,lx,t])=>{X.on(B,.06);C(t,3.9,lx,-11.3,0,{w:700});const g=new T.Group,w=cw(n),h=11.7,cl=[];for(let i=0;i<n;i++)for(const s of [1,-1])cl.push([(i-(n-1)/2)*4.2,s*2.35]);
 put(g,X.holed(X.rr(0,0,w,h,.5,2),cl.map(([a,b])=>X.rr(a,b,3.5,3.9,.35,2)),7,GN,.2),0,0,-1);put(g,bb(w-.6,h-.6,.3,GD),0,0,-1);cl.forEach(([a,b])=>{put(g,cy(.75,5.4,MP,{seg:12,top:.5}),a,b,-.8)});put(g,bb(3.2,1,4.5,GN),0,6.2,0);X.put(id,g,x,-10.55,{zoom:4.5})});
X.on(B,.06);['SYSTEM/','CHASSIS','GROUND'].forEach((t,i)=>C(t,3.2,103.7,14.3-i*4.3,16.8,{w:700}));[['DISCONNECT',26],['POWER',15.6],['BEFORE',17],['OPENING',19.4]].forEach(([t,w],i)=>C(t,3.5,131.6,15.1-i*4.2,w,{w:700}));R('110/220 V AC',3.1,145.4,-6,22.6);R('50/60 Hz',3.1,145.4,-10.3,16.6);R('20 VA',3.1,145.4,-14.6,9.5);
/* power entry block: inlet, fuse drawer, voltage switch */
{const E=m('#17181a',.62),E2=m('#101113',.55),g=new T.Group,cx=185,o=[[-12.4,9.6],[12.4,9.6],[12.4,-3.8],[6.6,-9.6],[-6.6,-9.6],[-12.4,-3.8]].map(([a,b])=>[a-14.5,b-.2]);put(g,X.holed(X.rr(0,0,68.6,32.2,1.4,4),[o],8,E,.6),0,0,-3.4);put(g,k.ext(P.shape(o),.4*S,E2,0),0,0,-9);
 for(const [a,b] of [[-7,2.6],[7,2.6],[0,-2.4]])put(g,bb(1.9,4,11,ZN),a-14.5,b,-9);X.put('ac',g,cx,-1,{zoom:6});
 const f=new T.Group;put(f,rb(9.2,24.4,.05,.6,HOLE),0,0,0);put(f,rb(8.7,24,.5,.5,E,.2),0,0,.02);put(f,bb(3,5.4,.9,m('#2b2d30',.5)),-4.6,0,.1);put(f,rb(1,11,.05,.4,HOLE),1,1.5,.53);put(f,cy(1.4,.05,HOLE),1.4,-7.2,.53);X.on(B,5.25);X.put('fuse',f,189,-.9,{zoom:4});
 const v=new T.Group,oc=r=>Array.from({length:8},(_,i)=>[Math.cos((i+.5)*Math.PI/4)*r,Math.sin((i+.5)*Math.PI/4)*r]);put(v,rb(17.4,19,.05,1,HOLE),0,0,0);put(v,rb(17,18.6,.35,.9,E,.15),0,0,.02);put(v,cy(8.2,.05,HOLE),0,0,.4);put(v,k.ext(P.shape(oc(8)),.7*S,E2,.1*S),0,0,.42);for(const [a,b] of [[1.6,3.2],[-3.4,.8],[-.5,-2.9]])put(v,cy(1.45,.7,ZN,{seg:20,top:1.2}),a,b,1.2);X.put('vsel',v,204.2,-1,{zoom:4})}
X.done()}
