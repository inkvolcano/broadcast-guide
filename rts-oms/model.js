/* 3D model of the RTS OMS main station. S = 0.025 units per mm. 482.6 mm over the rack ears, 446.1 mm without, 43.7 mm high (technical manual p. 163).
   Front measured from the maker's square-on photo (6.216 px/mm), back from the square-on back photo (6.3 px/mm at the connector panel).
   Depth, side holes and the shape of the front were measured from the maker's angled photo with a fitted camera, so depth is within a few millimetres.
   Needs HDParts and OMSLCD. */
function OMSModel(k){
const T=k.T,S=.025,P=HDParts(k,S),H=43.7,hh=H/2,FZ=17,DEP=152,{cy,bx,rb,rg,put}=P;
const FX=(i,X)=>(i*1000+X/1.9)/6.216-241.3,FY=(i,Y)=>hh-((Y-i*568.6)/1.9-10)/6.27; // points read from the enlarged front photo, in three parts
const HOLE=new T.MeshBasicMaterial({color:'#050505'}),INKF='#b9b8b6',
 BODY=k.mat('#201f21',{metalness:.35,roughness:.62}),KEY=P.dark(P.C('#121213'),.5),KNOB=k.mat('#3b3a3b',{metalness:.1,roughness:.5}),BEZ=P.dark(P.C('#1d1d1e'),.45),BEZIN=P.dark(P.C('#141415'),.5),
 ZINC=k.mat('#38393b',{metalness:.45,roughness:.5}),SLATE=k.mat('#1b2023',{metalness:.15,roughness:.6}),BLACK=P.dark(P.C('#161718'),.6),NICK=k.mat('#625e59',{metalness:.55,roughness:.35}),SHELL=k.mat('#44413d',{metalness:.6,roughness:.4});
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const F=k.face(null,'left',0,0,(DEP/2-FZ)*S);
/* ---------- front profile: rounded over at the top and bottom, two areas lean back towards the top ---------- */
const rim=y=>y>19?2.6*(1-Math.sqrt(Math.max(0,1-((y-19)/2.86)**2))):y<-18?3.5*(1-Math.sqrt(Math.max(0,1-((-y-18)/3.86)**2))):0;
const flat=(x,y)=>FZ-rim(y),lean=a=>(x,y)=>FZ-rim(y)-a*ss(-3,21,y),leanM=lean(3.4),leanK=lean(2.1);
const LEV=[];for(let y=-18;y<=19;y+=1.5)LEV.push(y);for(const t of [.3,.55,.75,.88,.96,.995]){LEV.push(19+2.85*t);LEV.push(-18-3.85*t)}LEV.sort((a,b)=>a-b);
function skin(outline,holes,zf,mat,back=0,seam=0){
 const v2=l=>l.map(p=>new T.Vector2(p[0],p[1])),dense=l=>{const o=[];l.forEach((p,i)=>{const q=l[(i+1)%l.length];o.push(p);const c=LEV.filter(y=>y>Math.min(p[1],q[1])+1e-3&&y<Math.max(p[1],q[1])-1e-3);if(p[1]>q[1])c.reverse();for(const y of c)o.push([p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]),y])});return o};
 let O=dense(outline),Hs=holes.map(dense);if(T.ShapeUtils.isClockWise(v2(O)))O.reverse();Hs=Hs.map(h=>T.ShapeUtils.isClockWise(v2(h))?h:h.reverse());
 const pos2=[],all=[...O,...Hs.flat()],tris=T.ShapeUtils.triangulateShape(v2(O),Hs.map(v2)).map(t=>t.map(i=>all[i])),pos=[],nor=[];
 const N=(x,y)=>{const e=.02,a=(zf(x,y+e)-zf(x,y-e))/(2*e),l=Math.hypot(a,1);return Math.abs(y)>hh-e?[0,Math.sign(y)*.97,.24]:[0,-a/l,1/l]};
 const add=(p,n)=>{pos.push(p[0]*S,p[1]*S,p[2]*S);nor.push(...n)};
 const cut=(poly,y,up)=>{const o=[];poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],a=up?p[1]>=y-1e-6:p[1]<=y+1e-6,b=up?q[1]>=y-1e-6:q[1]<=y+1e-6;if(a)o.push(p);if(a!=b){const t=(y-p[1])/(q[1]-p[1]);o.push([p[0]+(q[0]-p[0])*t,y])}});return o};
 for(const t of tris){const lo=Math.min(...t.map(p=>p[1])),hi=Math.max(...t.map(p=>p[1])),L=[-1e3,...LEV.filter(y=>y>lo+1e-3&&y<hi-1e-3),1e3];for(let i=0;i<L.length-1;i++){let q=t;if(L[i]>-1e3)q=cut(q,L[i],true);if(L[i+1]<1e3)q=cut(q,L[i+1],false);for(let j=1;j<q.length-1;j++)for(const p of [q[0],q[j],q[j+1]])add([p[0],p[1],zf(...p)],N(...p))}}
 for(const l of [O,...Hs])l.forEach((p,i)=>{const q=l[(i+1)%l.length],dx=q[0]-p[0],dy=q[1]-p[1],m=Math.hypot(dx,dy)||1,n=[dy/m,-dx/m,0],a=[...p,zf(...p)],b=[...q,zf(...q)],c=[...p,back],d=[...q,back],dk=seam&&l==O&&Math.abs(dy)>1e-6;for(const r of [a,c,b,b,c,d])dk?pos2.push(r[0]*S,r[1]*S,r[2]*S):add(r,n)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const m=k.mesh(g,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;if(pos2.length){const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(pos2,3));m.add(new T.Mesh(q,new T.MeshBasicMaterial({color:'#0a0a0a',side:T.DoubleSide})))}return m}
const circ=(x,y,r,n=48)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]),rr=(x,y,w,h,r,n=6)=>P.rr(w,h,r,x,y,n);
/* polygon with rounded corners, radius per corner */
const rpoly=(p,r)=>p.flatMap((c,i)=>{const n=p.length,a=p[(i+n-1)%n],b=p[(i+1)%n],R=c[2]??r;if(!R)return [[c[0],c[1]]];const e=q=>{const d=Math.hypot(q[0]-c[0],q[1]-c[1]),t=Math.min(R,d*.48)/d;return [c[0]+(q[0]-c[0])*t,c[1]+(q[1]-c[1])*t]},u=e(a),v=e(b);return [0,.25,.5,.75,1].map(t=>[(1-t)**2*u[0]+2*t*(1-t)*c[0]+t*t*v[0],(1-t)**2*u[1]+2*t*(1-t)*c[1]+t*t*v[1]])});
/* thin printed line along a path */
const ribbon=(p,w,c)=>{const a=[],b=[];p.forEach((q,i)=>{const u=p[Math.max(0,i-1)],v=p[Math.min(p.length-1,i+1)],dx=v[0]-u[0],dy=v[1]-u[1],l=Math.hypot(dx,dy)||1;a.push([q[0]-dy/l*w/2,q[1]+dx/l*w/2]);b.push([q[0]+dy/l*w/2,q[1]-dx/l*w/2])});const m=k.mesh(new T.ShapeGeometry(P.shape([...a,...b.reverse()])),P.ink(c));m.material.side=T.DoubleSide;return P.flat(m)};
const YS=[];for(let i=0;i<=40;i++)YS.push(-hh+H*i/40);
const g1=.2,col=(a,b)=>[...YS.map(y=>[a(y)+g1,y]),...YS.slice().reverse().map(y=>[b(y)-g1,y])],at=x=>()=>x;
const bow=y=>1-ss(9,19,Math.abs(y)),s0=at(FX(0,241)),s1=at(FX(0,617)),s2=at(FX(1,225)),s3=at(FX(2,320)),s4=y=>FX(2,945)-6.1*bow(y),s5=y=>FX(2,1218)+6.1*bow(y),s6=at(FX(2,1660));
/* parts of the four channel groups, read from the first group; the groups repeat every 366 px of the enlarged photo */
const G4=[0,1,2,3].map(i=>i*366/11.81),q=(X,Y,r)=>[FX(0,X),FY(0,Y),...(r==null?[]:[r])];
const arcTo=(a,c,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return [(1-t)**2*a[0]+2*t*(1-t)*c[0]+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*c[1]+t*t*b[1],0]});
const TALK=rpoly([...arcTo(q(706,303),q(745,331),q(806,331)),q(815,332,.7),q(815,479,.8),q(695,479,.8),q(695,300,1)],0),
 LIST=rpoly([...arcTo(q(886,331),q(935,331),q(970,303)),q(980,299,1),q(980,479,.8),q(877,479,.8),q(877,332,.7)],0),
 CALL=rpoly([q(877,105,.8),q(980,105,.8),q(980,196,.7),...arcTo(q(978,202),q(955,258),q(892,268)),q(877,270,.8)],0);
const mv=(l,d)=>l.map(p=>[p[0]+d,p[1]]),grow=(l,e)=>{const n=l.length,s=T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))?-1:1;return l.map((p,i)=>{const a=l[(i+n-1)%n],b=l[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;return [p[0]+s*dy/m*e,p[1]-s*dx/m*e]})};
const KV=q(746,167),MIC=q(437,278),E1=[FX(1,311),FY(1,735)],E2=[FX(2,235),FY(2,1302)],VOL=[FX(2,232),FY(2,1525)],SPK=[FX(2,1083),FY(2,1415)],HSC=[FX(2,1465),FY(2,1413)],RST=[FX(2,89),FY(2,1615)];
const kr=5.8,BR=9.9,spR=15.3;
/* bezel outline: long sides straight, short sides bowed out */
const bt=FY(1,672),bb=FY(1,1022),bm=(bt+bb)/2,bh=(bt-bb)/2,bl=FX(1,458),br=FX(2,78),side=(x,s)=>Array.from({length:15},(_,i)=>{const y=1-i/7;return [x+s*2.4*(1-y*y),bm+y*bh*.93]});
const BZO=[[br-1.8,bt],...side(br,1),[br-1.8,bb],[bl+1.8,bb],...side(bl,-1).reverse(),[bl+1.8,bt]];
/* modules */
const xs=FX(0,598),xe=FX(2,160);
F.add(skin(col(s0,at(xs+g1)),[circ(...MIC,BR)],leanM,BODY,0,0));F.add(skin([[xs,-hh],[s1()-g1,-hh],[s1()-g1,hh],[xs,hh]],[],flat,BODY,0,0));
F.add(skin(col(s1,s2),G4.flatMap(d=>[circ(KV[0]+d,KV[1],kr,40),...[TALK,LIST,CALL].map(b=>grow(mv(b,d),.3))]),flat,BODY,0,1));
F.add(skin(col(s2,at(xe+g1)),[BZO,circ(...E1,kr,40),circ(...RST,.9,16)],flat,BODY,0,0));
F.add(skin([[xe,-hh],[s3()-g1,-hh],[s3()-g1,hh],[xe,hh]],[circ(...E2,kr,40),circ(...VOL,kr,40)],leanK,BODY,0,0));
const KX=[412,561,711].map(x=>FX(2,x)),KY=[1249,1360,1470,1581].map(y=>FY(2,y)),kw=119/11.81,kh=81/11.9;
F.add(skin(col(s3,s4),KY.flatMap(y=>KX.map(x=>rr(x,y,kw+.5,kh+.5,1))),leanK,BODY,0,1));
F.add(skin(col(s4,s5),[circ(...SPK,spR,72)],(x,y)=>FZ-rim(y),BODY,0,1));
F.add(skin(col(s5,s6),[circ(...HSC,BR+.2)],flat,BODY,0,1));
put(F,bx(444,H-2,4,BLACK),0,0,2);
/* ---------- rack ears ---------- */
const slotY=[FY(0,91),FY(0,466)],slotX=241.3-102/11.81;
for(const sx of [-1,1]){const M=l=>l.map(([x,y])=>[sx*(241.3-x),y]),x0=241.3+s0()+.0,g=new T.Group;
 g.add(skin(rr(sx*(241.3-x0/2),0,x0-.4,H-.4,1.4),slotY.map(y=>rr(sx*slotX,y,10.4,7.3,3.6)),(x,y)=>FZ-2.4,BODY,FZ-7));
 const up=arcTo([9.3,FY(0,186)],[14.6,FY(0,186)],[17.4,FY(0,146)]),dn=arcTo([9.3,FY(0,362)],[19,FY(0,362)],[19.2,FY(0,482)],12),o=[[.5,FY(0,186)],...up,[x0-.3,18.8],[x0-.3,-hh],[19.8,-hh],...dn.slice().reverse(),[.5,FY(0,362)]];
 g.add(skin(M(rpoly(o,0)),[],(x,y)=>{const e=241.3-Math.abs(x);return Math.max(FZ-2.35,leanM(x,y))-(e<2?1.4*(1-Math.sqrt(1-((2-e)/2)**2)):0)},BODY,FZ-3));
 F.add(k.part('rack',g,{zoom:9}))}
/* ---------- microphone jack ---------- */
{const g=new T.Group,z=FZ;put(g,cy(BR,.3,HOLE),0,0,4);put(g,rg(BR-.1,8.6,z-6.6,BEZIN),0,0,5);put(g,k.tube(8.9*S,8*S,4.8*S,(z+1.4-6)*S,NICK),0,0,6);put(g,cy(4.8,.2,HOLE),0,0,8);put(F,k.part('panelmic',g,{zoom:5}),...MIC,0)}
/* ---------- knobs ---------- */
const knob=()=>{const g=new T.Group,n=10,o=Array.from({length:n*8},(_,i)=>{const a=i/(n*8)*6.28318,f=i%8,d=f==0?.42:f==1||f==7?.2:0;return [Math.cos(a)*(4.85-d),Math.sin(a)*(4.85-d)]});g.add(cy(3,10,BLACK));put(g,k.plate(o.map(p=>p.map(v=>v*S)),(FZ+12.6-9)*S,KNOB,.9*S),0,0,9);return g};
const well=(x,y)=>put(F,cy(kr,.2,HOLE),x,y,6);
G4.forEach((d,i)=>{well(KV[0]+d,KV[1]);put(F,k.part('kvol',knob(),{turn:1,zoom:5}),KV[0]+d,KV[1],0)});
for(const [id,p] of [['enc1',E1],['enc2',E2],['volume',VOL]]){well(...p);put(F,k.part(id,knob(),{turn:1,press:id!='volume',zoom:5}),...p,0)}
/* ---------- channel buttons ---------- */
const btn=(id,o,i,kind,dots)=>{const xs=o.map(p=>p[0]),ys=o.map(p=>p[1]),c=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2],l=o.map(p=>[(p[0]-c[0])*S,(p[1]-c[1])*S]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),g=new T.Group,top=FZ+2.4;
 put(g,k.plate(l,(top-6)*S,KEY,.5*S),0,0,6);const s=k.screen((w-1.2)*S,(h-1.2)*S,220,(G,cw,ch,st)=>OMSLCD.btn(G,cw,ch,kind,(st&&st.lights||OMSLCD.start().keys)[i],w-1.2,h-1.2));s.material.transparent=true;s.material.polygonOffset=true;s.material.polygonOffsetFactor=-2;put(g,s,0,0,top+.03);
 for(const [X,Y] of dots){const p=q(X,Y);put(g,k.mesh(new T.SphereGeometry(.5*S,14,8,0,6.3,0,1.57).rotateX(Math.PI/2),KEY),p[0]-c[0],p[1]-c[1],top-.05)}
 put(F,k.part(id,g,{press:1,zoom:5}),c[0]+G4[i],c[1],0);put(F,k.plate(grow(mv(o,G4[i]),.6).map(p=>p.map(v=>v*S)),.2*S,HOLE),0,0,5)};
for(let i=0;i<4;i++){btn('call',CALL,i,'call',[[899,245],[925,237]]);btn('talk',TALK,i,'talk',[[716,328],[739,335],[716,352]]);btn('listen',LIST,i,'listen',[[958,330]]);
 const L=q(668,76),R=q(995,76),d=G4[i],c=(a,b)=>[a[0]+d,b],r=1.1,p=[[L[0]+d,FY(0,462)],[L[0]+d,L[1]-r],...arcTo([L[0]+d,L[1]-r],[L[0]+d,L[1]],[L[0]+d+r,L[1]],5).map(e=>e.slice(0,2)),...arcTo([R[0]+d-r,L[1]],[R[0]+d,L[1]],[R[0]+d,L[1]-r],5).map(e=>e.slice(0,2)),[R[0]+d,FY(0,203)]];
 put(F,ribbon(p,.4,INKF),0,0,FZ+.06)}
/* ---------- display ---------- */
const dz=FZ-3.4,WL=FX(1,487),WR=FX(2,47),WT=FY(1,731),WB=FY(1,968);
{const g=new T.Group,cx=(WL+WR)/2,c=(WT+WB)/2,w=WR-WL,h=WT-WB,qf=(e,f)=>P.rr(w+e,h+f,1.2,cx,c,4),A=qf(4.6,5),B=qf(.2,.2),v=[];
 put(g,P.holed(P.shape(grow(BZO,-.25)),[A.slice().reverse()],FZ-7-.7,BEZ,.4),0,0,7);
 A.forEach((a,i)=>{const j=(i+1)%A.length,a1=[...a,FZ-.8],a2=[...A[j],FZ-.8],b1=[...B[i],dz-.1],b2=[...B[j],dz-.1];for(const t of [a1,b1,a2,a2,b1,b2])v.push(...t.map(e=>e*S))});
 const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();const m=k.mesh(ge,BEZIN);m.material=m.material.clone();m.material.side=T.DoubleSide;g.add(m);
 put(g,rb(w+.4,h+.4,.2,.6,P.dark(P.C('#050506'),.25)),cx,c,dz-.4);F.add(k.part('bezel',g,{zoom:12}));
 const s=k.screen(120.1*S,18.77*S,1728,(G,W,Hh,st)=>OMSLCD.draw(G,W,Hh,st&&st.keys?st:OMSLCD.start()));put(F,k.part('display',s,{zoom:7}),(FX(1,508)+FX(2,36))/2,(FY(1,738)+FY(1,958))/2,dz+.02)}
put(F,k.part('reset',(()=>{const g=new T.Group;put(g,cy(.9,.1,HOLE),0,0,FZ-4);put(g,rg(1.2,.88,.06,BLACK),0,0,FZ-.03);return g})(),{zoom:4}),...RST,0);
/* ---------- keypad ---------- */
const slope=Math.atan(.1);OMSLCD.KEYS.forEach((Q,n)=>{const x=KX[n%3],y=KY[Math.floor(n/3)],z0=leanK(x,y),g=new T.Group;g.add(k.rbox(kw*S,kh*S,(FZ+2.4-6)*S,.9*S,KEY,.5*S));const s=k.screen((kw-.8)*S,(kh-.8)*S,200,(G,w,h,st)=>OMSLCD.legend(G,w,h,Q,st));s.material.transparent=true;s.material.polygonOffset=true;s.material.polygonOffsetFactor=-2;put(g,s,0,0,FZ+2.4-6+.03);put(F,rb(kw+.6,kh+.6,.2,1,HOLE),x,y,5);put(F,k.part('k_'+Q.id,g,{press:1,zoom:4.5}),x,y,6)});
/* ---------- printing on the front ---------- */
const tx=(t,h,x,y,zf,o={})=>{const m=P.text(t,h,{color:INKF,...o});put(F,m,x,y,zf(x,y)+.12);const a=(zf(x,y+.5)-zf(x,y-.5));m.rotation.x=Math.atan(a)*1;return m};
tx('RTS',6.4,FX(0,430),FY(0,98),leanM,{w:700});tx('OMS',3.6,FX(2,1531),FY(2,1220),flat,{w:600});tx('ENC1',2.2,FX(1,311),FY(1,823),flat);tx('ENC2',2.2,FX(2,232),FY(2,1391),leanK);tx('VOLUME',2.2,FX(2,234),FY(2,1615),leanK);
/* ---------- speaker ---------- */
{const g=new T.Group,z=FZ-.4;put(g,cy(spR+.2,.3,HOLE),0,0,4);put(g,rg(spR,14.4,z-4.6,BEZIN),0,0,3.6);const c=k.mesh(new T.CylinderGeometry(13.6*S,14.4*S,1.1*S,72).rotateX(Math.PI/2),P.dark(P.C('#1c1c1e'),.55));put(g,c,0,0,z-.7);put(g,cy(14.4,z-6,BEZIN),0,0,4.6);
 const hs=[],p=2.22,hr=.86;const row=[5,8,9,10,11,12,11,12,11,10,9,8,5];row.forEach((n,j)=>{for(let i=0;i<n;i++)hs.push([(i-(n-1)/2)*p,(6-j)*p*.866])});
 const im=new T.InstancedMesh(new T.CircleGeometry(hr*S,16),new T.MeshBasicMaterial({color:'#020202'}),hs.length),M=new T.Matrix4;hs.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M)});put(g,im,0,0,z-.13);put(F,k.part('speaker',g,{zoom:6}),...SPK,0)}
/* ---------- headset connector, 5-pin female as in the photo ---------- */
{const g=new T.Group,z=FZ-1.6,D=(r,f)=>{const o=[];for(let i=0;i<=40;i++){const a=(-90+f+(360-2*f)*i/40)*Math.PI/180;o.push([Math.cos(a)*r,Math.sin(a)*r])}return o};put(g,cy(BR+.2,.3,HOLE),0,0,3);const sh=P.shape(circ(0,0,7.8,64));put(g,P.holed(sh,[D(6.05,46).reverse()],z-5,NICK,.15),0,0,5);put(g,rb(1.4,1.1,z-5.4,.2,NICK),5.6,-5.4,5);
 put(g,k.plate(D(6,46).map(p=>p.map(v=>v*S)),(z-5.8)*S,BLACK),0,0,5);put(g,rg(2,1.75,.12,BEZ),0,0,z-.8);for(const [X,Y] of [[1418,1424],[1428,1382],[1466,1364],[1505,1381],[1515,1429]])put(g,cy(.85,.1,HOLE),(X-1466)/11.81,(1414-Y)/11.9,z-.75);
 put(F,k.part('fronths',g,{zoom:5}),...HSC,0)}
/* ---------- case: full height behind the front, lower box at the back ---------- */
const ZF=DEP/2,zc=z=>(ZF+z)*S,box=(w,y0,y1,z0,z1,m,r=.6)=>{const o=k.rbox(w*S,(y1-y0)*S,(z0-z1)*S,r*S,m,.2*S);const g=k.group(null,0,(y0+y1)/2*S,zc(z1));g.add(o);return g};
box(446.1,-21.4,21.7,-FZ,-85,ZINC);box(434.8,-20.1,16.6,-84,-DEP,ZINC,.3);box(430,-21.75,-20.1,-85,-DEP+.4,BLACK,.2);
{const f=k.face(null,'right',0,0,zc(-85));put(f,rb(437,40.5,.3,.4,SLATE),0,.2,0)}
const B=k.face(null,'right',0,0,zc(-DEP));put(B,rb(434.6,36.6,.3,.3,SLATE),0,-1.75,0);
for(const sx of [-1,1]){const f=k.face(null,sx>0?'rear':'front',sx*217.4*S,0,zc(0)),e=k.face(null,sx>0?'rear':'front',sx*223.05*S,0,zc(0)),dir=1,zx=z=>-z*(sx>0?1:-1)*dir,g=new T.Group,pts=[],big=[];
 [5,2.4,-.2,-2.8,-5.4,-8,-10.6,-13.1].forEach((y,j)=>{for(let i=0;i<22;i++)pts.push([-88-i*2.86-(j%2?1.43:0),y])});for(const y of [11.4,7.45,3.5,-1.2,-5.3,-9.3])for(const z of [-53.7,-57.3,-60.9])big.push([z,y]);for(const y of [3.5,-1.2])for(const z of [-65.6,-69.3,-73])big.push([z,y]);
 const dots=(l,r)=>{const im=new T.InstancedMesh(new T.CircleGeometry(r*S,16),new T.MeshBasicMaterial({color:'#070707'}),l.length),M=new T.Matrix4;l.forEach(([z,y],i)=>{M.makeTranslation(zx(z)*S,y*S,0);im.setMatrixAt(i,M)});return im};
 put(f,k.part('vents',dots(pts,.95),{zoom:8}),0,0,.05);put(e,k.part('vents',dots(big,1.55),{zoom:8}),0,0,.05);
 for(const z of [-99.2,-143.9]){const t=P.torx(2.6);put(f,t,zx(z),11,0)}for(const [z,y] of [[-71.5,12.9],[-77.8,-10.7]]){put(e,rg(3.1,2.6,.25,ZINC),zx(z),y,0);put(e,cy(1.35,.08,HOLE),zx(z),y,0)}}
/* underside and top were not pictured by the maker */
const na=(sideN,w,d,y,z,t)=>{const f=k.face(null,sideN,0,y*S,zc(z)),s=k.screen(w*S,d*S,1024,(g,W,h)=>{g.fillStyle='#3b3d40';g.fillRect(0,0,W,h);g.strokeStyle='#63666b';g.lineWidth=5;for(let x=-h;x<W;x+=34){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.stroke()}g.fillStyle='#3b3d40';g.fillRect(W/2-230,h/2-24,460,48);g.fillStyle='#d5d8da';g.font='600 28px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,h/2+2)});put(f,k.part('under',s,{zoom:14}),0,0,.15)};
na('bottom',420,124,-21.8,-86,'Underside not confirmed');
/* ---------- back ---------- */
const bX=(i,X)=>(i*1000+X/1.9-1500)/6.3,bY=(i,Y)=>-20.1+(555-(Y-606.6*i))/11.97,W='#c9ccce',bp=(id,o,i,X,Y,z=.3,e={})=>put(B,id?k.part(id,o,{zoom:5,...e}):o,bX(i,X),bY(i,Y),z),lab=(t,h,i,X,Y,o={})=>{const m=P.text(t,h,{color:W,w:600,...o});put(B,m,bX(i,X),bY(i,Y),.42);return m},line=(...p)=>put(B,ribbon(p.map(([i,X,Y])=>[bX(i,X),bY(i,Y)]),.22,W),0,0,.4);
const scr=()=>{const g=new T.Group;g.add(cy(2.8,1.2,BLACK,{top:2.2}));for(let a=0;a<4;a++){const b=bx(3,.42,.1,HOLE);b.rotation.z=a*Math.PI/4;put(g,b,0,0,1.2)}return g};
for(const [i,X,Y] of [[0,319,252],[0,822,500],[1,1635,1106],[2,1585,1497],[2,1472,1712]])bp(null,scr(),i,X,Y);
{const g=new T.Group,o=[[-12,8.6],[12,8.6],[12,-1.6],[7,-7.4],[-7,-7.4],[-12,-1.6]],r=rpoly(o,1.2);put(g,P.holed(P.shape(P.rr(32,24.8,3.6)),[P.rr(29.6,22.4,2.8).reverse()],1.6,NICK,.2));put(g,P.holed(P.shape(P.rr(29.4,22.2,2.7)),[r.slice().reverse()],2.6,BLACK,.5));put(g,k.plate(r.map(p=>p.map(v=>v*S)),.15*S,HOLE),0,0,.1);put(g,rb(19,11,.2,1,BEZIN),0,1,.2);
 for(const [X,Y] of [[497,352],[663,352],[580,400]]){put(g,bx(2.2,4.4,.15,HOLE),(X-580)/11.97,(380-Y)/11.97,.42);put(g,bx(.9,2.6,2,P.GOLD),(X-580)/11.97,(380-Y)/11.97,.4)}bp('mains',g,0,580,380)}
lab('100-240VAC',2.3,0,480,203);lab('50-60Hz',2.3,0,713,203);put(B,ribbon(Array.from({length:17},(_,i)=>[bX(0,597+i*43/16),bY(0,203)+Math.sin(i/16*6.283)*1]),.25,W),0,0,.4);
{const g=new T.Group,l=(w,h,x,y,r=0)=>{const o=P.flat(bx(w,h,.03,P.ink(W)));o.rotation.z=r;put(g,o,x,y,0)};l(3.8,.22,0,2.5);l(.22,4.6,-1.7,.1,.08);l(.22,4.6,1.7,.1,-.08);l(3,.22,0,-2.3);l(9,.22,0,0,.77);l(9,.22,0,0,-.77);l(6.4,1.7,0,-6);bp('weee',g,0,328,412,.4)}
const XL=[[0,999,'CH A','J1','twowire'],[0,1299,'CH B','J2','twowire'],[0,1600,'CH C','J3','twowire'],[1,0,'CH D','J4','twowire'],[1,395,'PGM1','J5','pgm'],[1,695,'PGM2','J6','pgm']];
for(const [i,X,a,j,id] of XL){bp(id,P.xlr('f3'),i,X,317+606.6*i);lab(a,2.3,i,X+(a[0]=='P'?109:99),156+606.6*i);lab(j,2.3,i,X,475+606.6*i)}
bp('sa',P.xlr('m3'),1,996,922);lab('SA',2.3,1,998,762);lab('J7',2.3,1,994,1081);
line([0,884,462],[0,884,519],[0,1308,519]);line([0,1592,519],[1,163,1125.6],[1,163,1069]);lab('2W PARTY LINE',2.4,0,1452,519);
/* RJ-45 opening: up = latch notch at the top */
const OPN=(x,y,up)=>{const s=up?1:-1,o=[[-5.9,-3.6],[5.9,-3.6],[5.9,2.2],[3.1,2.2],[3.1,3.6],[1.7,3.6],[1.7,4.5],[-1.7,4.5],[-1.7,3.6],[-3.1,3.6],[-3.1,2.2],[-5.9,2.2]].map(p=>[x+p[0],y+p[1]*s]);return up?o.reverse():o},pins=(g,x,y,up)=>{for(let n=0;n<8;n++)put(g,bx(.3,3,.2,P.GOLD),x-3.57+n*1.02,y-(up?1:-1)*1.9,.35)},tabs=(g,w,h,l)=>{for(const [x,y,v] of l)put(g,bx(v?1:1.8,v?1.8:1,.9,NICK),x,y,.1)};
{const g=new T.Group,ox=6.9,oy=7.3,c=[[-ox,oy,1],[ox,oy,1],[-ox,-oy,0],[ox,-oy,0]];g.add(rb(32,26,.12,.2,HOLE));put(g,P.holed(P.shape(P.rr(30.6,24.8,.3)),c.map(a=>OPN(...a)),1.4,SHELL,.15),0,0,.1);put(g,rb(30,24,.15,.2,HOLE),0,0,.12);c.forEach(a=>pins(g,...a));tabs(g,0,0,[...[-12.6,0,12.6].flatMap(x=>[[x,12.8,0],[x,-12.8,0]]),...[8.6,2.8,-3,-8.8].flatMap(y=>[[-15.8,y,1],[15.8,y,1]])]);bp('aio',g,1,1375,920)}
for(const [t,X,Y] of [['PORT1',1292,751],['PORT2',1457,751],['PORT3',1292,1092],['PORT4',1457,1092]])lab(t,1.7,1,X,Y);lab('J8',2.2,1,1200,1125);lab('AIO',2.3,1,1376,1125);
/* GPIO header, 2 rows of 12 */
{const g=new T.Group;put(g,P.holed(P.shape(P.rr(49.2,11.6,.4)),[P.rr(41.4,9.6,.3).reverse()],8,BLACK,.2));put(g,rb(41.6,9.8,.3,.2,HOLE));for(let r=0;r<2;r++)for(let i=0;i<12;i++){const x=(98+41.4*i-326)/11.97,y=r?-2.4:2.9;put(g,P.holed(P.shape(P.rr(3.1,4.3,.8)),[P.rr(1.7,1.9,.3).reverse()],5.4,BEZ,.2),x,y,.2);put(g,bx(.5,.5,4,P.GOLD),x,y,.3)}for(const e of [-1,1]){put(g,rb(3.2,8,1.6,.3,BEZ),e*22.4,-1,8);put(g,cy(1.1,.1,HOLE),e*22.3,-2.4,9.62)}bp('gpio',g,2,326,1612)}
['RLY1','RLY2','OPT1','OPT2','RLY3','RLY4','OPT3','OPT4'].forEach((t,n)=>{const j=n%4,dn=n>3,x=139+124.4*j,Y=dn?1735:1488,e=dn?-10:10;lab(t,1.7,2,x,dn?1751:1472);line([2,x-57,Y+e],[2,x-57,Y],[2,x+58,Y],[2,x+58,Y+e]);
 (j<2?['C','NC','NO']:['A+','K-','']).forEach((s,i)=>{const X=98+41.4*(j*3+i),y=dn?1709:1516;if(s){const m=lab(s,1.5,2,X,y);m.rotation.z=Math.PI/2}else{const g=new T.Group,l=(w,h,a,b,r=0)=>{const o=P.flat(bx(w,h,.03,P.ink(W)));o.rotation.z=r;put(g,o,a,b,0)};l(.2,2,.2,.7);l(2.2,.2,0,-.3);for(const a of [-.8,.1,1])l(.2,1.1,a-.25,-.8,-.5);bp(null,g,2,X,y,.42)}})});
lab('J9',2.3,2,46,1730);
const pair=(id,X)=>{const g=new T.Group,oy=6.9;g.add(rb(17.8,26.3,.12,.2,HOLE));put(g,P.holed(P.shape(P.rr(16.6,25.2,.3)),[OPN(0,oy,1),OPN(0,-oy,0)],1.4,SHELL,.15),0,0,.1);put(g,rb(16,24.6,.15,.2,HOLE),0,0,.12);pins(g,0,oy,1);pins(g,0,-oy,0);put(g,P.flat(k.frame(12.8*S,1.7*S,.05*S,.16*S,.8*S,NICK)),0,0,1.5);for(const y of [10.8,-10.8])for(const x of [-5,5])put(g,rb(3,1.9,.12,.2,k.mat('#a5a3a0',{roughness:.6})),x,y,1.5);tabs(g,0,0,[[-5,13,0],[5,13,0],[-8.7,6.6,1],[8.7,6.6,1],[-8.7,-6.4,1],[8.7,-6.4,1]]);bp(id,g,2,X,1525.5)};
pair('net',788);pair('omneo',1070);
{const g=new T.Group;g.add(rb(15.3,26,.12,.2,HOLE));for(const y of [6.9,-6.9]){put(g,k.frame(14.8*S,10.4*S,3*S,.45*S,.3*S,SHELL),0,y,0);put(g,rb(13.8,9.4,.2,.2,HOLE),0,y,.1)}put(g,rb(12.4,3.4,3.2,.3,SHELL,.15),0,0,0);for(const x of [-4.6,4.6]){const t=k.mesh(new T.ShapeGeometry(P.shape([[-.8,x<0?1:-1],[.8,x<0?1:-1],[0,x<0?-1.1:1.1]])),HOLE);t.material.side=T.DoubleSide;put(g,t,x,0,3.23)}tabs(g,0,0,[-4,0,4].flatMap(x=>[[x,13,0],[x,-13,0]]));bp('sfp',g,2,1314,1522)}
lab('CONTROL',2.3,2,582,1386);lab('RVON',2.2,2,788,1709);lab('J10',2.2,2,790,1745);lab('J11',2.2,2,1073,1745);lab('J12',2.2,2,1315,1745);lab('OMNEO',2.4,2,1199,1712,{w:700});lab('A',2.1,2,1430,1443);lab('B',2.1,2,1428,1610);
line([2,949,1645],[2,949,1712],[2,1103,1712]);line([2,1295,1712],[2,1421,1712],[2,1421,1645]);line([2,1177,1443],[2,1217,1443]);line([2,1177,1609],[2,1217,1609]);
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
