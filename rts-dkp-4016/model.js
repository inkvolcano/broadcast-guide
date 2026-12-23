/* 3D model of the RTS DKP-4016 desktop keypanel and the DKP-4016W wall version.
   Scale: S = 0.025 units per mm. 270.1 W x 237.6 D x 91.5 H mm (manual p. 13).
   The top is traced from the maker's square-on photo (6.653 px/mm), the back from the photo of the back (6.65 px/mm), the slope and the
   sides from the photo of the right side (7.576 px/mm), the underside from the drawing on p. 277. Needs HDParts and KPLCD. */
function DKPModel(k,id){
const T=k.T,S=.025,P=HDParts(k,S),W=id=='d4w';
const cy=P.cy,bx=P.bx,rb=P.rb,rg=P.rg,put=P.put,rr=(x,y,w,h,r,n=6)=>P.rr(w,h,r,x,y,n),circ=(x,y,r,n=48)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]);
const LID=P.dark(P.C('#17181a'),.62),PLATE=P.dark(P.C('#2b2c2d'),.62),CASE=P.dark(P.C('#424345'),.66),BACK=P.dark(P.C('#3f4042'),.7),SEAM=new T.MeshBasicMaterial({color:P.C('#26272a')}),
 GREY=k.mat('#5d6064',{metalness:.05,roughness:.5}),KEY=P.dark(P.C('#1b1c1e'),.45),HOLE=new T.MeshBasicMaterial({color:'#050505'}),BEZIN=P.dark(P.C('#2c2d2f'),.5),SILV=k.mat('#b9b9b6',{metalness:.7,roughness:.32}),STEEL=k.mat('#7a7d7f',{metalness:.85,roughness:.35}),DK=P.dark(P.C('#1c1d1f'),.5),DK2=P.dark(P.C('#2a2b2d'),.55);
const TH=12.2*Math.PI/180,tan=Math.tan(TH),YL=67.3;           // slope of the top, height of its middle above the table
/* W: the same case, with the top turned round so that it reads upright on a wall */
const all=k.group(),C=k.group(all,0,(W?0:-42)*S,(W?0:0)*S);
if(W){all.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));C.position.set(0,-40*S,0)}
const F=k.group(C,0,YL*S,0);F.rotation.x=-(Math.PI/2-TH);     // the lid: x right, y to the back, z out of the panel
const A=k.group(F);if(W)A.rotation.z=Math.PI;                  // everything printed or mounted on it
/* smooth skin through rings of points. A ring repeated twice makes a sharp edge. */
const loft=(L,mat,o={})=>{const g=new T.Group,n=L[0].length;let a=0;for(let e=1;e<=L.length;e++)if(e==L.length||L[e]===L[e-1]){if(e-a>1){const R=L.slice(a,e),v=[],ix=[];R.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));for(let q=0;q<R.length-1;q++)for(let i=0;i<n;i++){const j=(i+1)%n,b=q*n;ix.push(b+i,b+j,b+n+i,b+n+i,b+j,b+n+j)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();const m=k.mesh(ge,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;g.add(m)}a=e}
 for(const [r,q] of [[L[0],o.first],[L[L.length-1],o.last]])if(q){const c=[0,1,2].map(d=>r.reduce((s,p)=>s+p[d],0)/n),v=[];r.forEach((p,i)=>{for(const t of [c,p,r[(i+1)%n]])v.push(...t.map(e=>e*S))});const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();const m=k.mesh(ge,q===true?mat:q);m.material=m.material.clone();m.material.side=T.DoubleSide;g.add(m)}return g};
/* ---------- traced outlines: distance from the middle, every 2.5 degrees from straight down to straight up, right half ---------- */
const LIDR=[121.6,121.7,122.0,122.4,123.0,123.9,124.8,126.1,127.5,129.0,130.8,132.9,135.3,137.8,140.7,143.7,147.2,151.0,155.1,158.5,159.8,159.5,157.4,154.1,151.1,148.5,146.1,144.0,142.2,140.5,139.1,137.8,136.7,135.9,135.3,134.9,134.8,134.9,135.3,135.9,136.7,137.8,139.1,140.5,142.2,144.0,146.1,148.5,151.1,154.1,157.4,159.5,159.8,158.5,155.1,151.0,147.2,143.7,140.7,137.8,135.3,132.9,130.8,129.0,127.5,126.1,124.8,123.9,123.0,122.4,122.0,121.7,121.6],SEAMR=[106.7,106.9,107.1,107.4,108.0,108.7,109.6,110.7,112.0,113.4,115.1,117.0,119.1,121.4,124.0,126.9,130.0,133.4,136.5,138.3,138.5,137.2,134.7,132.0,129.8,127.8,126.2,124.6,123.1,122.0,121.1,120.4,119.7,119.3,119.1,119.1,119.2,119.5,119.9,120.7,121.7,122.9,124.2,125.8,127.6,129.5,131.8,134.3,137.1,139.7,140.5,140.4,141.0,139.4,135.6,131.9,128.5,125.4,122.5,120.0,117.8,115.7,113.9,112.2,110.8,109.6,108.6,107.7,106.9,106.4,106.0,105.7,105.7];
const ring=R=>{const o=[];for(let i=0;i<144;i++){const q=i<=72?i:144-i,a=(q-36)/144*2*Math.PI,s=i<=72?1:-1;o.push([s*Math.cos(a)*R[q],Math.sin(a)*R[q]])}return o};   // starts at the bottom middle, runs over the right side
const inset=(o,d)=>o.map((p,i)=>{const a=o[(i+143)%144],b=o[(i+1)%144],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [p[0]-dy/l*d,p[1]+dx/l*d]});
const OUT=ring(LIDR),SEA=ring(SEAMR),at=(o,z)=>o.map(p=>[p[0],p[1],z]),SX=-.5;
/* ---------- the rim of the top ---------- */
{const l=[[2.6,-9.6],[.9,-9.2],[.15,-8.2],[0,-6.6],[0,-5.3]].map(([d,z])=>at(inset(OUT,d),z)),g1=at(inset(OUT,.45),-5.2),g2=at(inset(OUT,.45),-4.9),u=[[0,-4.8],[.25,-3.4],[1.1,-1.9],[2.5,-.75],[4.4,-.15],[6.5,0]].map(([d,z])=>at(inset(OUT,d),z)),SE=W?SEA.map((p,i)=>SEA[(i+72)%144].map(v=>-v)):SEA,s0=at(inset(SE,-.22),0),s1=at(inset(SE,-.22),-7);
 F.add(k.part('case',loft([...l,l[4],g1,g1,g2,g2,u[0],u[0],...u.slice(1),s0,s0,s1],LID,{first:true,last:HOLE}),{zoom:13}))}
/* photo coordinates to millimetres on the top */
const X=x=>(x-896.5)/6.653,Y=y=>(879.5-y)/6.653;
const stad=(x,y,w,h)=>rr(x,y,w,h,h/2,16);
const LX=[296,396,497,597,697,797,898,998].map(X),RY=[803,1247].map(Y),EX=X(1181);
const slot=(x,y)=>rr(x,y,11.2,8.8,4);
/* recess of the display: the sides bow out a little */
const BZ=(()=>{const o=[],c=(x,y,r,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*Math.PI/2;o.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}},m=X(646),t=Y(874),b=Y(1177),R=2.2;c(m+64.9-R,t-R,R,0);c(m-64.9+R,t-R,R,Math.PI/2);for(const [f,w] of [[.25,66.6],[.5,67.5],[.75,67]])o.push([m-w,t+(b-t)*f]);c(m-66+R,b+R,R,Math.PI);c(m+66-R,b+R,R,Math.PI*1.5);for(const [f,w] of [[.75,67],[.5,67.5],[.25,66.6]])o.push([m+w,t+(b-t)*f]);return o})();
const SP=[X(894),Y(533),145,44.2],MC=[X(259),Y(630)],KN=[[X(1347),Y(803)],[X(1519),Y(803)]],RS=[X(1083),Y(1247)];
const holes=[...RY.flatMap(y=>[...LX,EX].map(x=>slot(x,y))),BZ,stad(...SP),circ(...MC,8.6),...KN.map((p,i)=>circ(...p,i?6.5:5.6,36)),circ(...RS,.75,14)];
{const o=P.holed(P.shape(inset(SEA,.22)),holes.map(h=>h.slice().reverse()),6.4,PLATE,.22);put(A,o,0,0,-6.4)}
/* seams in the plate, left one measured, right one is its mirror in the photo */
{const line=(pts,w)=>{const v=[],n=pts.length,N=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [-dy/l*w/2,dx/l*w/2]});for(let i=0;i<n-1;i++){const [p,q,s,t]=[pts[i],pts[i+1],N[i],N[i+1]],a=[p[0]+s[0],p[1]+s[1]],b=[p[0]-s[0],p[1]-s[1]],c=[q[0]+t[0],q[1]+t[1]],d=[q[0]-t[0],q[1]-t[1]];for(const e of [a,b,c,c,b,d])v.push(e[0]*S,e[1]*S,0)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshBasicMaterial({color:P.C('#303134'),side:T.DoubleSide}));return P.flat(m)};
 const c=new T.CatmullRomCurve3([[552,199],[552,245],[540,283],[505,318],[455,342],[400,385],[360,450],[346,530],[354,590],[378,640],[402,676],[407,705],[397,725],[378,734],[340,735.5]].map(([x,y])=>new T.Vector3(x,y,0)),false,'centripetal').getPoints(90).map(p=>[p.x,p.y]);c.push([98,735.5]);
 put(A,line(c.map(([x,y])=>[X(x),Y(y)]),.45),0,0,.04);put(A,line(c.map(([x,y])=>[X(1788-x),Y(y)]),.45),0,0,.04)}
/* ---------- display ---------- */
{const g=new T.Group,m=X(646),w=[m,(Y(900)+Y(1148))/2],win=[123.2,37.3],n=BZ.length,c=[BZ.reduce((s,p)=>s+p[0],0)/n,BZ.reduce((s,p)=>s+p[1],0)/n];
 const f=(p,a,b)=>[Math.max(w[0]-a/2,Math.min(w[0]+a/2,p[0])),Math.max(w[1]-b/2,Math.min(w[1]+b/2,p[1]))],L=[BZ.map(p=>[...p,-.2]),BZ.map(p=>{const q=f(p,win[0]+4,win[1]+3.4);return [q[0],q[1],-1.6]}),BZ.map(p=>[...f(p,win[0],win[1]),-3])];
 g.add(loft([L[0],L[1],L[1],L[2]],BEZIN));put(g,bx(win[0]+3,win[1]+3,.3,DK),...w,-3.4);k.put(A,k.part('bezel',g,{zoom:9}),0,0,0);
 const st=KPLCD.start(),s=k.screen(120.1*S,35.86*S,1728,(q,a,b,e)=>KPLCD.draw(q,a,b,e&&e.keys?e:st));put(A,k.part('display',s,{zoom:6.5}),w[0],w[1],-3+.02)}
/* ---------- lever keys ---------- */
const lever=()=>{const g=new T.Group,R=[[6,3.6,-6.2],[6.4,3.8,-1],[7,4.1,4],[7,4.1,7.6],[6.6,3.7,9],[5.6,2.9,9.5]].map(([w,h,z])=>P.rr(w,h,1.2,0,0,4).map(p=>[...p,z]));g.add(loft([...R,R[5]].slice(0,6),GREY,{last:true}));return g};
RY.forEach((y,r)=>{LX.forEach(x=>put(A,k.part('keys',lever(),{press:1,zoom:5}),x,y,0));put(A,k.part(r?'cwwkey':'mickey',lever(),{zoom:5}),EX,y,0)});
/* ---------- printing on the top ---------- */
const Wt='#f1f1ec',tx=(t,h,x,y,o={})=>put(A,P.text(t,h,{color:Wt,...o}),X(x),Y(y),.08);
{const g=new T.Group,d=[];for(let i=0;i<48;i++){const a=i/48*6.28318,r=.95+1.95*Math.pow(Math.abs(Math.cos(2*a)),5);d.push([Math.cos(a)*r,Math.sin(a)*r])}const s=P.shape(d);s.holes.push(new T.Path(circ(0,0,.6,16).reverse().map(p=>new T.Vector2(p[0]*S,p[1]*S))));put(g,P.flat(k.mesh(new T.ShapeGeometry(s),P.ink(Wt))),0,0,0);for(const [t,x,y] of [['LISTEN',0,4.35],['TALK',0,-4.25],['VOL-',-6,0],['VOL+',6.6,0]])put(g,P.text(t,1.75,{color:Wt}),x,y,0);
 put(g,k.mesh(new T.CircleGeometry(.6*S,16),PLATE),0,0,.01);put(A,k.part('marker',g,{zoom:5}),X(174),Y(803),.08)}
tx('MIC MUTE',2.5,1190,747);tx('MIC SEL',2.5,1178,855);tx('CLR',2.5,1180,1192);tx('CWW',2.5,1183,1299);
for(const [t,x] of [['AUX',1387],['MAIN',1573]]){tx(t,2.5,x,834,{align:'left'});tx('VOLUME',2.5,x,858,{align:'left'})}
tx('DKP-4016',5.1,1537,379,{w:600});tx('RTS',9.2,259,378,{w:700});
/* ---------- volume knobs: ten grooves, tapered ---------- */
KN.forEach(([x,y],i)=>{const r=i?6.25:5.35,g=new T.Group,n=100,rg1=(q,z)=>Array.from({length:n},(_,j)=>{const a=j/n*6.28318,f=j%10==0?.55:(j%10==1||j%10==9)?.2:0;return [Math.cos(a)*(q-f),Math.sin(a)*(q-f),z]}),R=[rg1(r,-4),rg1(r,1),rg1(r-.35,11),rg1(r-.7,11.9),rg1(r-1.5,12.4)];g.add(loft(R,GREY,{last:true}));put(A,k.part(i?'main':'aux',g,{turn:1,zoom:5}),x,y,0)});
/* ---------- keypad ---------- */
{const cap=(q,w,h)=>{const g=new T.Group;g.add(k.rbox(w*S,h*S,1.9*S,1*S,KEY,.4*S));const s=k.screen((w-.9)*S,(h-.9)*S,192,(G,cw,ch,st)=>KPLCD.legend(G,cw,ch,q,st));s.material.polygonOffset=true;s.material.polygonOffsetFactor=-2;put(g,s,0,0,1.93);return g},one=(q,x,y,w,h)=>{put(A,rb(w+.7,h+.7,.12,1.2,HOLE),X(x),Y(y),.01);put(A,k.part('k_'+q[0],cap(q,w,h),{press:1,zoom:4.5}),X(x),Y(y),.12)};
 KPLCD.KEYS.pad.forEach((r,j)=>r.forEach((q,i)=>one(q,[1383,1467.5,1551.5][i],[916.5,988.5,1061,1133][j],10.1,8.3)));KPLCD.KEYS.side.forEach((q,j)=>one(q,1298,[910,967.5,1025,1084,1141][j],10.1,6.2))}
/* ---------- speaker ---------- */
{const g=new T.Group,[x,y,w,h]=SP;put(g,k.plate(stad(0,0,w-.1,h-.1).map(p=>p.map(v=>v*S)),1*S,P.dark(P.C('#121314'),.55),.05*S),0,0,-2.4);
 const hs=[],px=2.14,py=1.92,a=(w-h)/2,R=h/2-2.3;for(let j=-11;j<=11;j++)for(let i=-36;i<=36;i++){const u=(i+(j&1?.5:0))*px,v=j*py;if(Math.hypot(Math.max(0,Math.abs(u)-a),v)<R)hs.push([u,v])}
 const M=new T.Matrix4,im=new T.InstancedMesh(new T.CircleGeometry(.8*S,12),new T.MeshBasicMaterial({color:'#020202'}),hs.length);hs.forEach(([u,v],i)=>{M.makeTranslation(u*S,v*S,0);im.setMatrixAt(i,M)});put(g,im,0,0,-1.37);put(A,k.part('speaker',g,{zoom:9}),x,y,0)}
/* ---------- microphone socket ---------- */
{const g=new T.Group,q=(r,z)=>circ(0,0,r).map(p=>[...p,z]),a=[q(9.6,0),q(9.6,.5),q(7.9,3.1),q(7.4,3.4),q(4.9,3.4),q(4.9,1.6)];g.add(loft([a[0],a[1],a[1],a[2],a[2],a[3],a[4],a[4],a[5]],SILV));put(g,rg(4.9,3.3,.5,STEEL),0,0,1.4);put(g,rg(3.3,2.9,6,DK),0,0,-4.4);put(g,cy(3.3,.2,HOLE),0,0,-4.6);put(A,k.part('panelmic',g,{zoom:5}),...MC,0)}
{const g=new T.Group;g.add(rg(1.2,.75,.12,DK2));put(g,cy(.75,.1,HOLE),0,0,-3);put(A,k.part('reset',g,{zoom:4}),...RS,.02)}
/* ---------- the case below ---------- */
const lp=(y,ins,top)=>{const w=251-2*ins,zf=98+6*Math.min(1,(y-4.2)/32)-ins,zb=-112+.1034*((top?83:y)-4.2)+ins;return P.rr(w,zf-zb,19-ins,0,(zf+zb)/2,8).map(([x,z])=>[x,top?YL-z*tan-9:y,z])};
{const L=[lp(4.2,4),lp(4.7,1.9),lp(6.2,.5),lp(8.4,0),lp(20,0),lp(40,0)];
 /* keep every ring below the sloped lid */
 const cl=L.map(r=>r.map(([x,y,z])=>[x,Math.min(y,YL-z*tan-9),z]));cl.push(lp(66,0,true));C.add(k.part('case',loft(cl,CASE,{first:true}),{zoom:13}))}
/* ---------- headset sockets on the sides ---------- */
const hset=n=>{const g=new T.Group,dn=P.dark(P.C('#121315'),.5);put(g,rg(12.6,10.6,.8,dn));put(g,rg(10.6,8.4,.3,DK2));put(g,cy(8.6,.1,HOLE),0,0,.02);for(const a of [22,160,278]){const b=bx(2.2,4,.5,dn);b.rotation.z=a*Math.PI/180-Math.PI/2;put(g,b,Math.cos(a*Math.PI/180)*9.4,Math.sin(a*Math.PI/180)*9.4,.3)}put(g,cy(8,.55,DK2),0,0,.1);put(g,rb(6.6,2,.75,.4,HOLE),-1.7,9.4,.1);put(g,cy(1.75,.1,HOLE),-.7,2.4,.66);
 const five=[[-4.8,.5],[-3.2,-3.4],[.8,-4.4],[4,-2],[4,1.9]],four=[[-4.4,.9],[-2.6,-3.3],[1.6,-4.2],[4.1,-.4]];for(const [x,y] of n==5?five:four){if(n==5){put(g,rg(1.75,1.15,.16,dn),x,y,.65);put(g,cy(1.1,.05,HOLE),x,y,.68);put(g,rg(.95,.6,.05,P.GOLD),x,y,.72)}else put(g,cy(.95,1,P.GOLD,{top:.6}),x,y,.6)}return g};
/* right and left as the user sees them; on the wall version the case is the other way round */
for(const sd of ['rear','front']){const right=(sd=='rear')!=W,half=125.6,f=k.face(C,sd,(sd=='rear'?1:-1)*half*S,30.5*S,-7.2*S);f.add(k.part(right?'hsr':'hsl',hset(right?5:4),{zoom:6}));
 if(sd=='rear'&&!W){const g=k.face(C,sd,half*S,22*S,-70*S);g.rotation.x=0;const q=new T.Group;q.add(rb(45,14,.35,1.5,k.mat('#c9cac8',{metalness:0,roughness:.7}),.1));put(q,k.screen(42.5*S,11.4*S,512,(c,w,h)=>{c.fillStyle='#e6e7e4';c.fillRect(0,0,w,h);c.fillStyle='#a7aaab';c.fillRect(6,6,h-12,h-12);for(let i=0;i<3;i++)c.fillRect(h+10,14+i*42,w-h-40-(i==2?90:0),18)}),0,0,.37);g.add(k.part('label',q,{zoom:6}))}}
/* ---------- back ---------- */
const TB=Math.atan(6/58),B=k.face(C,'right',0,43*S,-(108.1)*S);B.rotation.order='YXZ';B.rotation.x=-TB;
const K=6.65,bX=x=>(x-902)/K,bY=y=>(1138-y)/K*.95-43,bp=(id,o,x,y,z=0,q={})=>put(B,id?k.part(id,o,{zoom:5,...q}):o,bX(x),bY(y),z+PZ),PZ=1.1,wh='#eceeee',bt=(t,h,x,y,o={},rot)=>{const m=P.text(t,h,{color:wh,...o});if(rot)m.rotation.z=Math.PI/2;return bp(null,m,x,y,.1)},ln=(x0,y0,x1,y1)=>put(B,P.flat(bx(Math.max(.25,Math.abs(x1-x0)/K),Math.max(.25,Math.abs(y1-y0)/K*.95),.03,P.ink(wh))),bX((x0+x1)/2),bY((y0+y1)/2),PZ+.08);
put(B,rb(227,72,1.6,2.5,BACK,.3),0,bY(823),-.5);
for(const x of [228,902,1577])bp(null,P.cross(3.1),x,603);
/* mains inlet */
{const g=new T.Group,PL=P.dark(P.C('#232427'),.5),o=P.holed(P.shape(P.rr(32,22.4,2.6)),[[[-12.8,8.4],[12.8,8.4],[12.8,-3.4],[8,-8.2],[-8,-8.2],[-12.8,-3.4]]],3.2,PL,.5);g.add(o);put(g,rb(27,17,.2,.5,HOLE),0,0,.05);put(g,k.plate([[-11.8,5],[11.8,5],[11.8,-3.6],[7.4,-7.8],[-7.4,-7.8],[-11.8,-3.6]].map(p=>p.map(v=>v*S)),1.2*S,DK2,.1*S),0,0,.1);for(const [x,y] of [[-7.2,-.4],[7.6,-.4],[0,-3.7]])put(g,bx(1.7,6,1.8,STEEL),x,y,1);put(g,P.cross(3),-21.2,0,0);put(g,P.cross(3),21,0,0);bp('power',g,399,737)}
bt('100-240 VAC ∿',2.5,393,642);
/* air holes */
{const g=new T.Group,pt=[];for(let i=0;i<64;i++)for(let j=0;j<10;j++)pt.push([(581+16.35*i-1096)/K,(724.5-(637.5+18.5*j+(i&1?9.3:0)))/K*.95]);const M=new T.Matrix4,im=new T.InstancedMesh(new T.CircleGeometry(.92*S,12),new T.MeshBasicMaterial({color:'#020202'}),pt.length),ed=new T.InstancedMesh(new T.RingGeometry(.92*S,1.08*S,12),P.dark(P.C('#5a5b5d'),.6),pt.length);pt.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M);ed.setMatrixAt(i,M)});put(g,im,0,0,.03);put(g,ed,0,0,.035);bp('vents',g,1096,724.5,0,{zoom:8})}
/* bin symbol */
{const g=new T.Group,l=(w,h,x,y,r=0)=>{const o=P.flat(bx(w,h,.03,P.ink(wh)));o.rotation.z=r;put(g,o,x,y,0)};l(5,.3,0,2.6);l(.3,5,-1.9,-.2,.09);l(.3,5,1.9,-.2,-.09);l(3.4,.3,0,-2.7);l(9.6,.3,0,0,.78);l(9.6,.3,0,0,-.78);l(6.7,1.7,0,-5.8);bp(null,g,205,772,.08)}
/* XLR sockets, black, round */
const xl=male=>{const g=new T.Group,a=P.dark(P.C('#1f2022'),.5),b=P.dark(P.C('#2a2b2d'),.5);put(g,rg(11.6,male?8.2:9.9,2.2,b));if(!male){put(g,cy(9.9,.2,HOLE));put(g,rg(9.9,8.3,1.2,a));put(g,cy(8.2,1.9,b),0,0,.1)}else put(g,cy(8.2,.3,a));
 for(const [x,y] of [[-4.2,0],[4.2,0],[0,-4]])if(male)put(g,cy(1.2,2.1,P.GOLD,{top:.9}),x,y,.3);else put(g,cy(1.25,.06,HOLE),x,y,2);for(const [x,y] of [[-10.5,10],[10.5,-10]])put(g,P.cross(2.8),x,y,0);return g};
[['aux1',263,0,'AUX1','J3'],['extmic',441,0,'EXT MIC','J6'],['lineout',619,1,'MIC OUT','J7']].forEach(([i,x,m,t,j])=>{bp(i,xl(m),x,947);bt(t,2.5,x+4,849);bt(j,1.9,x,1047)});
/* RJ-45 in a round metal shell with a latch */
{const g=new T.Group,q=(r,z)=>circ(0,0,r).map(p=>[...p,z]),a=[q(11.6,0),q(11.6,2.6),q(11.1,3.1),q(10.2,3.1),q(9.2,1.2)];g.add(loft([a[0],a[1],a[2],a[3],a[3],a[4]],SILV));put(g,cy(9.3,1.1,P.dark(P.C('#1a1b1d'),.5)));put(g,k.plate([[-6.1,3.6],[6.1,3.6],[6.1,-3.4],[3.3,-3.4],[3.3,-5.2],[1.9,-5.2],[1.9,-6.6],[-1.9,-6.6],[-1.9,-5.2],[-3.3,-5.2],[-3.3,-3.4],[-6.1,-3.4]].map(p=>p.map(v=>v*S)),.06*S,HOLE,0),0,0,1.11);for(let i=0;i<8;i++)put(g,bx(.5,2.6,.1,P.GOLD),-3.57+i*1.02,2,1.14);put(g,rb(10.4,5.4,1.1,2.4,SILV,.3),0,13.6,2.2);put(g,bx(5,3,1,SILV),0,10.8,2.1);for(const [x,y] of [[-10.5,10],[10.5,-10]])put(g,P.cross(2.8),x,y,0);bp('frame',g,797,947)}
bt('FRAME',2.5,868,849);bt('J8',1.9,797,1047);
/* speaker terminals */
{const g=new T.Group;put(g,rb(9.4,8,1.6,.3,DK,.15));for(const x of [-1.9,1.9]){put(g,bx(3.1,5,.1,HOLE),x,-.9,1.6);put(g,cy(.55,.8,STEEL),x,-.9,1.3)}bp('spkout',g,931,1010)}
bt('SPEAKER',2,931,930);bt('SPK+',1.8,918,957,{},1);bt('SPK-',1.8,943,957,{},1);bt('J2',1.9,929,1048);
/* control terminals */
{const g=new T.Group;put(g,rb(30.4,11.2,1.8,.3,DK,.15));for(let r=0;r<2;r++)for(let i=0;i<6;i++){put(g,rb(3,3.4,.1,.8,HOLE),(1016+24.6*i-1078)/K,r?-2.7:2.8,1.8);put(g,bx(.8,.8,1,STEEL),(1016+24.6*i-1078)/K,r?-2.7:2.8,1.4)}for(const x of [-12.8,12.8])put(g,cy(1.2,.1,HOLE),x,-2.4,1.8);bp('gpio',g,1078,997);
 for(const x of [1004,1028.6,1053.3,1078,1102.6,1127.3,1152])ln(x,877,x,906);for(const y of [877,891.5,906])ln(1004,y,1152,y);for(let r=0;r<2;r++)for(let i=0;i<6;i++)put(B,P.flat(cy(.32,.03,P.ink(wh))),bX(1016+24.6*i),bY(r?899:884),PZ+.08);
 ['⏚','K-','A+','NO','NC','C'].forEach((t,i)=>{if(!i)return;bt(t,1.75,1016+24.6*i,863,{},1);bt(t,1.75,1016+24.6*i,920,{},1)});for(const [y,s] of [[862,1],[919,-1]]){ln(1008,s>0?870:911,1024,s>0?870:911);ln(1016,s>0?853:911,1016,s>0?870:930);for(const x of [1008,1016,1024])ln(x-2,s>0?874:915,x,s>0?874:915)}
 for(const [a,b] of [[1031,1076],[1080,1149]])for(const [y,q] of [[849,1],[934,-1]]){ln(a,y,b,y);ln(a,y,a,y+4*q);ln(b,y,b,y+4*q)}bt('OPT 1',1.9,1053,839);bt('RLY 1',1.9,1121,839);bt('OPT 2',1.9,1053,944);bt('RLY 2',1.9,1121,944);bt('J10',1.9,1075,1048)}
/* network sockets */
for(const [i,x,j] of [['eth1',1259,'J11'],['eth2',1399,'J12']]){const g=new T.Group,sh=k.mat('#d8d3c4',{metalness:.3,roughness:.4}),op=[[-6.2,-3.4],[6.2,-3.4],[6.2,3.6],[3.8,3.6],[3.8,5],[2.2,5],[2.2,6.3],[-2.2,6.3],[-2.2,5],[-3.8,5],[-3.8,3.6],[-6.2,3.6]];put(g,P.holed(P.shape(P.rr(18.4,15.3,.5)),[op.slice().reverse()],1.3,sh,.12));put(g,rb(15,12,.2,.2,HOLE),0,1,.05);for(let n=0;n<8;n++)put(g,bx(.5,3.4,.5,P.GOLD),-3.57+n*1.02,-1.6,.3);put(g,rb(2.6,1.5,.12,.2,k.mat('#8a7a1e',{roughness:.4})),-5,4.7,1.28);put(g,rb(2.6,1.5,.12,.2,k.mat('#2f8a3a',{roughness:.4})),5,4.7,1.28);bp(i,g,x,984);bt(j,1.9,x+(j=='J12'?8:-2),1049)}
{const g=new T.Group;g.add(rg(2.2,1.7,.3,DK));put(g,P.flat(cy(1.7,.7,P.ink('#96ea1a'),{top:1.4})));bp('sfpled',g,1487,999)}
{const g=new T.Group;put(g,k.frame(16.2*S,10.3*S,2.4*S,.6*S,.5*S,STEEL));put(g,rb(15.2,9.4,.2,.2,HOLE),0,0,.05);put(g,bx(10.4,3.2,1.4,DK2),-1.4,-2,.2);for(const x of [-5.4,2.4])put(g,bx(3.2,3,.6,DK2),x,2.6,.2);bp('sfp',g,1568,1000)}
bt('OMNEO',2.9,1409,875,{w:700});ln(1198,875,1352,875);ln(1198,875,1198,917);ln(1467,875,1622,875);ln(1622,875,1622,917);bt('ETHERNET',2.5,1330,912);bt('OPTICAL',2.5,1568,945);bt('OPTICAL',1.7,1478,946,{},1);bt('DETECT',1.7,1495,947,{},1);bt('J13',1.9,1566,1049);
for(const x of [481,902,1322])bp(null,bx(11.4,1.4,.12,HOLE),x,1067,0);
/* ---------- underside: feet and pads from the photos, the rest from the drawing on p. 277, which shows the wall version ---------- */
{const U=k.face(C,'bottom',0,4.2*S,0),q=(r,h,m)=>cy(r,h,m,{top:r*.86});
 for(const [x,z] of [[102,57.7],[-102,57.7],[102,-89.3],[-102,-89.3]])put(U,k.part('feet',q(6.2,4.2,P.dark(P.C('#141517'),.85)),{zoom:9}),x,z*1,0);
 const pad=(z0,z1,w)=>{const c=(z0+z1)/2,d=z1-z0,R=[[0,0],[1.4,1.6],[2.6,2.8]].map(([i,h])=>P.rr(w-2*i,d-2*i,5,0,0,5).map(p=>[...p,h]));return [loft(R,CASE,{last:true}),c]};
 const kh=()=>{const g=new T.Group,s=[];for(let i=0;i<=24;i++){const a=(110+i/24*320)*Math.PI/180;s.push([Math.cos(a)*6.6,Math.sin(a)*6.6])}s.push([2.7,9],[2.7,13.4],[1.3,16],[1.3,19.3],[-1.3,19.3],[-1.3,16],[-2.7,13.4],[-2.7,9]);g.add(P.flat(k.mesh(new T.ShapeGeometry(P.shape(s)),HOLE)));g.add(k.mesh(new T.TorusGeometry(6.6*S,.25*S,8,40),STEEL));return g};
 for(const [x,a,b,w,z] of [[-60,33,76,26,44.2],[60,33,76,26,44.2],[0,-88,-47,31,-76.5]]){const [o,c]=pad(a,b,w);put(U,k.part('pads',o,{zoom:9}),x,c,0);if(W)put(U,k.part('keyhole',kh(),{zoom:8}),x,z,2.86)}
 if(W){for(const x of [-111.3,111.3]){put(U,P.cross(3.6),x,79,0);put(U,rg(4.3,3.9,.15,HOLE),x,-103,0)}put(U,rg(4.5,4.2,.15,HOLE),0,-12.6,0);put(U,rb(11.6,17,.6,5,CASE,.2),0,-98.6,0);put(U,P.cross(2),0,-95.4,.6)}
 else{const s=k.screen(120*S,34*S,1024,(g,w,h)=>{g.fillStyle='#424345';g.fillRect(0,0,w,h);g.strokeStyle='#66696d';g.lineWidth=6;for(let x=-h;x<w;x+=36){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.stroke()}g.fillStyle='#424345';g.fillRect(w/2-330,h/2-30,660,60);g.fillStyle='#dcdfe0';g.font='600 34px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Rest of the underside not confirmed',w/2,h/2+2)});put(U,k.part('under',s,{zoom:12}),0,-12,.15)}}
/* rest position of every pressable part, taken once everything is in place */
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
