/* ARRI cforce mini RF 3D model. mm; y up along the motor (0 = middle), z to the user (display side), x to the right of the user. Sizes: the three drawings on p. 30 of the manual, measured at 12.26 px per mm; colors from ARRI's product photo. P(px,py) = a point of the side drawing. */
const CFM=(()=>{
const WH='#eceeed',GOLD='#c9a95a';
function tools(k,s){const T=k.T,root=k.group(null,0,0,0);root.scale.setScalar(s);
 const metal=k.mat('#b9bfc1',{metalness:.8,roughness:.32}),dark=k.mat('#3a3f42',{metalness:.6,roughness:.4}),gold=k.mat('#9a9fa1',{metalness:.5,roughness:.45}),brass=k.mat(GOLD,{metalness:.8,roughness:.3})/* sockets inside: plain gray where no color photo shows them */;
 const at=(p,o,x=0,y=0,z=0)=>k.put(p,o,x,y,z),grp=(p,x=0,y=0,z=0)=>k.group(p,x,y,z);
 /* smooth body from cross-sections along x: rings[i]=[[x,y,z],...], all of the same length. Normals are averaged only where faces bend less than 35 degrees. */
 const skin=(R,m)=>{const v=[],n=R[0].length,tri=(a,b,c)=>v.push(a,b,c);for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=R[r][i],b=R[r][j],c=R[r+1][i],d=R[r+1][j];tri(a,c,b);tri(b,c,d)}
  for(const [r,f] of [[R[0],1],[R.at(-1),0]]){const q=r.map(p=>new T.Vector2(p[2],p[1])),t=T.ShapeUtils.triangulateShape(q,[]);for(const [a,b,c] of t)f?tri(r[a],r[b],r[c]):tri(r[a],r[c],r[b])}
  const V=v.map(p=>new T.Vector3(...p)),FN=[],key=p=>p.map(q=>q.toFixed(2)).join(),M=new Map;for(let i=0;i<v.length;i+=3){const f=V[i+1].clone().sub(V[i]).cross(V[i+2].clone().sub(V[i]));FN.push(f);for(let j=0;j<3;j++){const K=key(v[i+j]);(M.get(K)||M.set(K,[]).get(K)).push(f)}}
  const N=[];v.forEach((p,i)=>{const f=FN[i/3|0],L=f.length()||1,o=new T.Vector3;for(const g of M.get(key(p)))if(g.lengthSq()>1e-9&&g.dot(f)/(g.length()*L)>.82)o.add(g);o.normalize();N.push(o.x,o.y,o.z)});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 const shape=(pts,holes=[])=>{const q=k.shape(pts);for(const h of holes){const c=new T.Path;h.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();q.holes.push(c)}return q};
 const rr=(w,h,r,cx=0,cy=0,n=6)=>{const o=[];for(const [sx,sy,a] of [[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]])for(let i=0;i<=n;i++){const t=(a+i*90/n)*Math.PI/180;o.push([cx+sx*(w/2-r)+Math.cos(t)*r,cy+sy*(h/2-r)+Math.sin(t)*r])}return o};
 const plate=(pts,d,m,holes,b=.25)=>k.ext(shape(pts,holes),d,m,b),line=(pts,w,m='#0a0b0c')=>{const g=grp(null);k.scene.remove(g);pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.01)return;const b=k.box(L+w,w,.12,m);b.castShadow=false;b.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,.04);b.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);g.add(b)});return g};
 const torx=(r=1.9)=>{const g=new T.Group;g.add(k.cyl(r,.7,metal));at(g,k.cyl(r*.5,.75,'#0c0d0e',{seg:6}));return g};
 /* round multi-pin sockets: r = outer radius, pins = [[x,y],...] as fractions, seen by the user */
 const lemo=(r,pins,o={})=>{const g=new T.Group;g.add(k.cyl(r,o.f||1.2,dark));g.add(k.tube(r*.86,r*.82,r*.62,o.h||3.4,metal));at(g,k.cyl(r*.62,o.in||1.6,o.ins||'#4c4f51'));if(o.key!==0)at(g,k.box(r*.2,r*.12,o.h||3.4,metal),Math.cos(o.key??2.3)*r*.58,Math.sin(o.key??2.3)*r*.58,(o.h||3.4)/2).rotation.z=o.key??2.3;for(const [x,y] of pins)at(g,k.cyl(r*(o.pr||.065),.5,o.pin||gold,{seg:12}),x*r*.5,y*r*.5,o.in||1.6);return g};
 const sma=(h=9.4)=>{const g=new T.Group;g.add(k.cyl(4.5,1.6,metal,{seg:6}));at(g,k.tube(2.9,2.9,1.9,h-1.6,k.mat('#c9a95a',{metalness:.8,roughness:.35})),0,0,1.6);at(g,k.cyl(1.9,h-3,'#17191b'),0,0,1);at(g,k.cyl(.5,.4,gold),0,0,h-2);return g};
 const bnc=(L=12.5)=>{const g=new T.Group;g.add(k.cyl(7,1.3,dark));g.add(k.tube(5,5,3.9,L,metal));at(g,k.cyl(3.9,L-3.5,'#7c8082'));at(g,k.cyl(.9,L-1.5,gold));for(const y of [-1,1])at(g,k.box(1.6,1.6,1.6,metal),y*5.4,0,L-2.9);return g};
 const btn=(w,h,s,o={})=>{const g=new T.Group;at(g,plate(rr(w+1.6,h+1.6,(h+1.6)/2.6),.35,'#0b0c0d',[],.05));at(g,plate(rr(w,h,h/2.6),1,'#2d3133',[],.3),0,0,.2);if(o.led!=null)at(g,k.cyl(.75,.2,'#dfe5e6'),o.led,0,1.15);at(g,k.text(s,{h:o.h||4,color:WH}),o.tx||0,0,1.3);return g};
 const wifi=(h=4,c=WH)=>{const g=new T.Group,m=()=>new T.MeshBasicMaterial({color:c});at(g,new T.Mesh(new T.CircleGeometry(h*.12,16),m()));for(const r of [.38,.66,.94])at(g,new T.Mesh(new T.RingGeometry(h*(r-.08),h*(r+.05),24,1,Math.PI*.25,Math.PI*.5),m()));g.traverse(q=>q.userData.ink=1);return g};
 return {T,root,metal,dark,gold,brass,at,grp,skin,shape,rr,plate,line,torx,lemo,sma,bnc,btn,wifi}}
const ringPins=(n,a0=2.2,r=1,dir=1)=>Array.from({length:n},(_,i)=>{const a=a0+dir*i/n*Math.PI*2;return [Math.cos(a)*r,Math.sin(a)*r]});
function build(k){
 const Q=tools(k,1/13),{T,root,metal,at,grp,rr,plate,skin,lemo,shape}=Q,part=k.part;root.position.z=1;
 const blk=k.mat('#0b0c0d',{metalness:.25,roughness:.55}),rub=k.mat('#070808',{roughness:.85}),pl=k.mat('#0d0e0f',{metalness:.05,roughness:.6}),slot=k.mat('#030404',{roughness:.9}),chr=k.mat('#c6cacb',{metalness:.75,roughness:.3}),dkm=k.mat('#4a4e50',{metalness:.6,roughness:.4}),red=k.mat('#a01a14',{roughness:.5}),wht=k.mat('#c9cac5',{roughness:.6}),ink=c=>new T.MeshBasicMaterial({color:c}),S=12.26;
 const Y=px=>(1768-px)/S-62,Z=py=>(492-py)/S,P=(px,py)=>[-Z(py),Y(px)],arc=(cx,cy,r,a,b,n=14,ry=r)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cy-Math.sin(t)*ry]}),px=L=>L.map(p=>P(...p));
 /* flat part cut from the side drawing: from x = -h to +h */
 const cut=(p,L,h,m,holes=[],b=.3,x=0)=>at(k.face(p,'rear',x-h,0,0),plate(px(L),2*h,m,holes.map(px),b));
 const lathe=(pr,m,n=64)=>{const G=new T.Group;let run=[pr[0]];const turn=q=>{const g=new T.LatheGeometry(q.map(([r,a])=>new T.Vector2(r,a)),n);g.rotateX(Math.PI/2);const o=k.mesh(g,m);o.material=m.clone();o.material.side=T.DoubleSide;return o};for(let i=1;i<pr.length;i++){run.push(pr[i]);const a=pr[i-1],b=pr[i],c=pr[i+1];if(!c||Math.abs(Math.atan2((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]),(b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1])))>.3){G.add(turn(run));run=[pr[i]]}}return G};
 /* body from cross-sections; half = [[x,z] or [x,z,y]] from the display side to the back */
 const loft=(R,m)=>{const g=grp(root);g.rotation.z=Math.PI/2;const o=skin(R.map(([y,h])=>{const f=([x,z,q],s)=>[(q??y)-62,-s*x,z];return [...h.map(p=>f(p,1)),...h.slice().reverse().map(p=>f(p,-1))]}),m);o.geometry.deleteAttribute('normal');o.geometry.computeVertexNormals()/* flat faces, crisp edges */;g.add(o);return g};
 /* ---- motor body ---- */
 {const sq=q=>Math.sqrt(Math.max(0,1-q*q)),cp=z=>z>-11.9?Math.max(10.4,13.1-(-7.4-z)*.6):10.4,sec=y=>{let zu=-2.3,zl=-6.6,xl=10.4,zd=-11.9;
   if(y<23.5){zu=-7.4+5.1*sq((23.5-y)/9);zl=y>17.6?-11.9+5.3*sq((23.5-y)/5.9):-11.9+4.5*(17.6-y)/3.1;xl=y>17.6?10.4:10.4+2.7*(17.6-y)/3.1;if(y<17.6)zd=zl}
   if(y>70.4){const q=Math.min(y,77.3);zu=2.6-4.9*sq((q-70.4)/6.9);zl=-2.1-4.5*sq((Math.min(y,79.5)-70.4)/9.1)}
   const e=y>77.2?(y-77.2)/2.6:0,w=13.1-2.7*e,fr=y<37.4?[[9.7,17.3],[13.1,12.2]]:[[w-.2,8],[w,7.9]];return [y,[...fr,[w,zu],[Math.min(w,xl),zl],[Math.min(w,xl),zd+2.5*e*0],[7.1,-17.4+2.5*e]]]};
  const ys=[11.35,14.5,15,15.6,16.4,17.6,17.9,18.5,19.5,21,23.5,37.39,37.4,55,70.4,72,73.5,75,76,76.7,77.2,77.3,78.5,79.8];part('body',loft(ys.map(sec),blk),{zoom:9,az:1.2,el:.1});
  const o=d=>[[9.7+d*.667,17.3-d],[13.1,12.2],[13.1,-7.4],[7.1+d*.6,-17.4+d]];part('cap',loft([[0,o(2.4)],[2.4,o(0)],[11,o(0)]],blk),{zoom:7,el:-.2});
  loft([[10.9,o(.5).map(([x,z])=>[x-.4,z])],[11.5,o(.5).map(([x,z])=>[x-.4,z])]],slot);
  at(root,k.box(26.26,68.3,.5,slot),0,Y(790)-34.1,7.95)}
 /* ---- display housing ---- */
 const head=loft([[75.5,[[7.9,27.3,75.5],[8.3,24.4,76.2],[9.2,17,77.9],[9.2,16.9,77.9],[10.4,8.2,79.8]]],[71.9,[[11.2,27.9,71.9],[13.1,24.4,71.2],[13.1,17,74.1],[13.1,16.9,74.1],[13.1,8.2,77.2]]],[41.1,[[11.2,33.6,41.1],[15.1,26.7,39.9],[15.1,20.5,38.8],[13.1,17.2,38.2],[13.1,8.2,36.7]]]],blk);part('head',head,{zoom:7});
 const pn=k.face(root,'left',0,58.1-62,30.46);pn.rotation.x-=10.5*Math.PI/180;at(pn,plate(rr(20.9,34.1,4.1),.1,slot,[],.02));at(pn,plate(rr(20.1,33.2,3.7),.3,pl,[],.08));
 {const m=k.screen(13.1,6.8,420,(c,w,h,s)=>CFLCD.draw(c,w,h,s?.lcd||{t:'FOCUS'})),g=new T.Group;at(g,k.box(13.7,7.4,.06,slot),0,0,0);at(g,m,0,0,.06);part('lcd',at(pn,g,0,8.2,.4),{zoom:2.6,az:-.1,el:.1})}
 ['b1','b2'].forEach((id,i)=>{const g=new T.Group;g.add(k.cyl(3.05,.3,slot));at(g,k.cyl(2.95,.45,pl));const col=(c,w,h,s)=>{c.fillStyle=(s?.[id])||'#f2f4f3';c.fillRect(0,0,w,h)},r=k.screen(1,1,8,col),d=k.screen(1,1,8,col);r.geometry.dispose();r.geometry=new T.RingGeometry(2.3,2.8,48);d.geometry.dispose();d.geometry=new T.CircleGeometry(.72,24);at(g,r,0,0,.52);at(g,d,0,0,.52);part(id,at(pn,g,0,i?-9.85:-2.85,.3),{zoom:2.2,press:.25})});
 /* ---- sockets at the lower edge of the housing ---- */
 for(const s of [-1,1]){const f=k.face(root,'bottom',s*6.75,39.5-62,24.1);f.rotation.x-=9.9*Math.PI/180;const g=new T.Group,c=s<0?chr:red,h=[];for(let i=0;i<72;i++){const a=i/72*2*Math.PI,n=i%12<2;h.push([Math.cos(a)*(n?5.1:5.9),Math.sin(a)*(n?5.1:5.9)])}
  at(g,plate(h,3.1,c,[Array.from({length:40},(_,i)=>[4.4*Math.cos(i/20*Math.PI),4.4*Math.sin(i/20*Math.PI)])],.35),0,0,.2);const pin=s<0?[...ringPins(6,1.6).map(([x,y])=>[x*.85,y*.85]),[0,0]]:[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];at(g,lemo(4.4,pin,{h:4.6,in:2.2,f:1,pr:s<0?.075:.12,ins:'#4c4f51'}));
  part(s<0?'cam':'lbus',at(f,g),{zoom:2.8,el:.5});const t=k.text(s<0?'CAM':'LBUS',{h:3.6,color:WH,w:500});t.scale.x=.8;at(k.face(root,'left',s*5.4,30.2-62,17.36),t);
  const w=new T.Shape();w.moveTo(-2.6,3);w.lineTo(2.6,3);w.lineTo(1.4,.4);w.lineTo(-1.4,.4);const wm=new T.Mesh(new T.ShapeGeometry(w),ink('#030404'));at(k.face(root,'left',s*6.6,33-62,17.34),wm)}
 /* ---- antenna: 13 degrees to the user ---- */
 {const g=grp(root,0,77.9-62,17.3);g.rotation.x=-76.94*Math.PI/180;part('ring',at(g,lathe([[0,-1.5],[7,-1.5],[7,3.3],[0,3.3]],wht)),{zoom:3,az:0,el:-.9});
  const A=new T.Group,r=[[6.8,3.3],[7.2,3.7],[7.2,27],[5.3,39.1],[4.3,39.1],[4.3,40.2],[5.05,40.2],[4.95,41.8],[4.1,41.8],[4,43],[4.6,43],[4.5,44.6],[3.8,44.6],[3.7,46.4],[4.1,46.5],[2.75,54.6],[4.1,54.6],[4.1,63.1],[3.3,63.9],[0,63.9]];A.add(lathe(r,rub));part('ant',at(g,A),{zoom:7,az:0,el:-1.1})}
 /* ---- gear arm ---- */
 {const G=grp(root),fl=[[8.2,5.6],[10.3,2.4],[10.3,-11.7],[8.4,-14.7]],q=[...fl,...fl.slice().reverse().map(([x,z])=>[-x,z])];at(k.face(G,'top',0,Y(790),0),plate(q.map(([x,z])=>[x,-z]),3.1,blk,[],.25));
  for(const s of [-1,1]){const f=at(k.face(G,'top',s*7.75,Y(752),2.6),k.cyl(1.5,.25,dkm));at(f.parent,k.cyl(.75,.3,slot,{seg:6}))}
  const ax=490,ay=690,web=[[752,470],[400,492],...arc(ax,ay,140,150,360,30).map(p=>p),[700,665],[752,665]];cut(G,web,4.2,blk);
  cut(G,[[752,430],[390,464],...arc(387,506,43,95,180,8),[343,530],[372,530],...arc(392,532,20,180,90,6),[700,512],...arc(700,464,48,-90,0,8),[752,464]],6,blk,[],.35);
  cut(G,[...arc(ax,ay,147,0,360,72).slice(0,-1)],5.5,blk);cut(G,[[343,500],[362,500],[362,690],[343,690]],5.5,blk);
  cut(G,[[660,600],[700,598],...arc(700,645,47,90,0,8),[752,668],[690,672]],5.4,blk,[],.2);
  const f=k.face(G,'left',0,97-62,Z(448)+.75);f.rotation.x-=5.4*Math.PI/180;at(f,k.text('cforce',{h:2.7,color:WH,w:500}),0,1.2,.05);at(f,k.text('mini RF',{h:2.5,color:WH,w:500}),0,-1.4,.05);
  const e=k.face(G,'top',.2,Y(343),-5.3);e.add(k.cyl(3.5,.15,slot));at(e,k.cyl(3.2,.25,dkm));at(e,k.cyl(1.1,.3,slot),-.3,.7);part('arm',G,{zoom:6,az:.9,el:.15})
  /* drive shaft on the other side */
  const d=k.face(root,'rear',4,Y(ax),Z(ay)),g=new T.Group;g.add(k.cyl(5.2,4.6,dkm));for(let i=0;i<6;i++){const b=k.box(1.7,2.2,1.2,dkm);b.position.set(Math.cos(i*Math.PI/3)*4.1,Math.sin(i*Math.PI/3)*4.1,5.2);b.rotation.z=i*Math.PI/3;g.add(b)}at(g,k.cyl(2.2,.2,slot),0,0,4.6);part('shaft',at(d,g),{zoom:3})}
 /* ---- gear, module 0.8, 40 teeth ---- */
 {const f=k.face(root,'front',-6.6,Y(490),Z(690)),g=new T.Group,o=[];for(let i=0;i<40;i++)for(const [a,r] of [[-.42,14.95],[-.27,15.1],[-.13,16.5],[-.08,16.8],[.08,16.8],[.13,16.5],[.27,15.1],[.42,14.95]])o.push([r*Math.cos((i+a)/20*Math.PI),r*Math.sin((i+a)/20*Math.PI)]);
  const c=r=>Array.from({length:64},(_,i)=>[r*Math.cos(i/32*Math.PI),r*Math.sin(i/32*Math.PI)]);g.add(plate(o,7.7,pl,[],.15));at(g,plate(c(14.8),8,pl,[c(13.8)],.1));at(g,plate(c(7.4),8.1,pl,[c(5.5)],.1));at(g,k.cyl(5.5,7.8,slot));at(g,k.cyl(4.6,9.3,chr));const sl=k.box(9.3,1.5,.3,slot);at(g,sl,0,0,9.2).rotation.z=-.55;
  const word=(s,a0,st)=>[...s].forEach((ch,i)=>{const a=(a0-st*i-90)*Math.PI/180,t=k.text(ch,{h:3.1,color:'#4d5254',w:600});at(g,t,Math.cos(a)*10.6,Math.sin(a)*10.6,7.78).rotation.z=a-Math.PI/2});word('K2.0003753',186,10.2);word('ARRI',58,11);word('40t',-32,11);word('m0,8',-86,11);part('gear',at(f,g),{zoom:4,turn:0})}
 /* ---- type label on the CAM side; ARRI name on the LBUS side ---- */
 {const f=k.face(root,'front',-13.1,Y(1223),Z(459)),g=new T.Group;g.rotation.z=-Math.PI/2;g.add(plate(rr(57.6,8.8,1.6),.1,'#141617',[],.02));const l=(s,h,x,y)=>at(g,k.text(s,{h,color:'#b9bdbf',w:500}),x,y,.18);l('cforce mini RF',1.9,-20.5,2.9);l('Made in Austria',1.7,-10,-2.9);l('12-34V',1.8,11.5,.2);
  for(const [x,y,w] of [[-12,1.2,18],[-12,-.4,16],[-22,-2.9,9],[21,2.9,12],[21,1.2,11],[21,-.4,12],[21,-2.2,13]])at(g,k.box(w,.4,.05,'#6f7476'),x,y,.16);part('label',at(f,g),{zoom:4.5});
  const n=k.text('ARRI',{h:8.4,color:WH,w:800});at(k.face(root,'rear',13.14,22.7-62,3.3),n).rotation.z=Math.PI/2}
 /* ---- clamp console with 19/15 mm insert ---- */
 {const G=grp(root),cx=1396,cy=1062,R=148,H=116.5;
  cut(G,[[987,707],[987,835],...arc(1045,835,58,180,270,8),[1200,893],...arc(1200,945,48,90,0,8),...arc(cx,cy,R,180,236,16),[1364,1226],[1391,1200],...arc(cx,cy,H,267,93,40),[1390,766],...arc(1350,711,55,270,180,8)],6.5,blk);
  cut(G,[[1402,766],[1462,766],[1470,774],[1470,900],...arc(1540,900,70,180,235,6),...arc(cx,cy,R,38,-56,24),[1428,1226],[1401,1200],...arc(cx,cy,H,-87,87,40)],6.5,blk);
  cut(G,arc(1396,1207,33,0,360,30).slice(0,-1),6.5,blk,[arc(1396,1207,16,0,360,20).slice(0,-1)],.1);cut(G,arc(1396,1207,15,0,360,20).slice(0,-1),6.3,chr,[],.1);
  part('clamp',G,{zoom:6,az:-2,el:.2});
  const I=grp(root);for(const s of [0,180])cut(I,[...arc(cx,cy,146,112+s,248+s,30),...arc(cx,cy,92,248+s,112+s,30)],8.1,blk,[],.3);part('insert',I,{zoom:4,az:-1.9,el:.1});
  for(const s of [-1,1]){const f=k.face(root,s<0?'front':'rear',s*6.5,Y(1210),Z(840));f.add(k.ring(3.3,2.6,.12,slot));at(f,k.cyl(2.6,.1,dkm));const b=k.box(.35,14.6,.06,slot);at(k.face(root,s<0?'front':'rear',s*6.52,Y(1121),Z(800)),k.box(14.6,.3,.05,slot));at(k.face(root,s<0?'front':'rear',s*6.52,Y(1145),Z(800)),k.box(14.6,.3,.05,slot))}
  {const f=k.face(root,'top',0,Y(987),Z(845)-.2);f.add(k.cyl(3.4,.1,slot));at(f,k.cyl(3.1,.5,chr));at(f,k.cyl(1.5,.55,slot,{seg:6}))}
  const L=grp(root);at(k.face(L,'bottom',0,Y(1465),Z(840)),k.cyl(4.1,5,chr));cut(L,[[1520,795],[1660,795],[1662,797],[1662,1109],[1660,1111],[1560,1111],[1558,1109],[1558,1010],...arc(1518,1000,40,0,75,6),[1520,955]],4.1,blk);at(k.face(L,'bottom',0,Y(1662),Z(840)),k.cyl(2.2,.35,chr));part('lever',L,{zoom:4,az:-1.9,el:0});
  const U=grp(root),zz=-22.4,f=k.face(U,'rear',6.5,58.8-62,zz);f.add(k.cyl(3.8,13.4,blk));at(f,k.cyl(2.4,13.7,chr));at(f,k.cyl(1.2,13.75,slot,{seg:6}));at(k.face(U,'rear',12.4,(58.8+42.7)/2-62,zz),plate(rr(7.6,16.1,.8),7.5,blk,[],.3));part('ulev',U,{zoom:4,az:1.8,el:.15})}
}
return {build}})();
