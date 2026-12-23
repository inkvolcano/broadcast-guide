/* Insta360 GO 2 with its Charge Case, 3D model. Scale: 0.1 unit per mm.
   Official sizes: camera 52.9 x 23.6 x 20.7 mm, Charge Case 68.1 x 48.54 x 26.5 mm closed and 132.5 x 26.0 x 26.6 mm open.
   Outlines and places measured in the vector drawings of the Quick Start Guide (PDF page 3): camera front, back and end, case end, case open from both sides.
   y = height in mm from the hinge, z = 0 on the faces that meet when the case is closed, +z towards the viewer. */
const GO2={door:{open:'Take out the camera',close:'Put the camera back',set(){}}};
GO2.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,Q=PI/2,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,0,8);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}
  const M=surf(rows.flat(),idx,m),N=M.geometry.attributes.normal,P=M.geometry.attributes.position;   /* joined seam where the loop closes */
  for(let j=0;j<rows.length;j++){const a=j*n,b=a+n-1;if(Math.hypot(P.getX(a)-P.getX(b),P.getY(a)-P.getY(b),P.getZ(a)-P.getZ(b))<1e-4){const v=new T.Vector3(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}}return M};
 const line=(pts,r=.07,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.42,metalness:.02,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.5,...o});m.color.convertSRGBToLinear();return m};
 const WHITE=mk('#b9bdc2'),GLOSS=mk('#c3c7cb',{roughness:.22}),INNER=mk('#a7acb2',{roughness:.5}),PAD=mk('#868c93',{roughness:.6}),MET=mk('#c9b26a',{metalness:.7,roughness:.35}),BK=mk('#1b1c1f',{roughness:.4,metalness:.25}),LINE='#83878d',HOLE='#0b0c0d',CYAN=k.mat('#1583c4',{emissive:'#1583c4',emissiveIntensity:.35}),CLEAR=k.mat('#000000',{transparent:true,opacity:0,depthWrite:false});
 const rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b),pill=(w,h,d,m)=>rb(w,h,d,Math.min(w,h)/2-.02,m,.05);
 const la=(p,m)=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),80);l.rotateX(Q);return k.mesh(l,m)};
 const lerp=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]||i==t.length-1){const [a,b]=t[i-1],[c,d]=t[i],u=Math.max(0,Math.min(1,(x-a)/(c-a)));return b+(d-b)*u}};
 /* long rounded outline: straight sides and rounded ends, a = half width, L = half length, B = length of the rounded end, n = roundness */
 const oval=(a,L,B,n)=>{const o=[],N=40,q=t=>{const c=Math.cos(t),s=Math.sin(t);return [a*Math.pow(Math.abs(c),2/n),B*Math.pow(Math.abs(s),2/n)]};
  for(const [sx,sy] of [[1,1],[-1,1],[-1,-1],[1,-1]])for(let i=0;i<=N;i++){const u=i/N,t=(sx*sy>0?u:1-u)*Q,[x,y]=q(t);o.push([sx*x,sy*(L-B+y)])}
  /* evenly spread points */
  const O=[...o,o[0]],l=[0];for(let i=1;i<O.length;i++)l.push(l[i-1]+Math.hypot(O[i][0]-O[i-1][0],O[i][1]-O[i-1][1]));const R=[],M=200;let j=0;for(let i=0;i<M;i++){const s=l[l.length-1]*i/M;while(l[j+1]<s)j++;const u=(s-l[j])/((l[j+1]-l[j])||1);R.push([O[j][0]+(O[j+1][0]-O[j][0])*u,O[j][1]+(O[j+1][1]-O[j][1])*u])}return R};
 const close=r=>[...r,r[0]],ins=(P,a,L,e,z,y0=0)=>close(P.map(p=>[p[0]*(1-e/a),y0+p[1]*(1-e/L),z]));
 const flat=(r,m,holes=[])=>{const s=new T.Shape(r.slice(0,-1).map(p=>new T.Vector2(p[0],p[1])));for(const h of holes)s.holes.push(new T.Path(h.map(p=>new T.Vector2(p[0],p[1]))));const c=k.mesh(new T.ShapeGeometry(s),m);c.position.z=r[0][2];return c};
 const pins=(r,m,h)=>{const g=new T.Group;for(let i=0;i<7;i++){const a=Q+i*2*PI/7;put(g,k.cyl(r,h,m),2.5*Math.cos(a),2.5*Math.sin(a),0)}return g};
 const mark=()=>{const g=new T.Group;g.add(k.ring(1.75,1.4,.03,'#8f959c'));g.add(k.cyl(.8,.03,'#8f959c'));return g};

 /* ================= Charge Case: two halves ================= */
 const A=13.25,HL=33.12,DP=24.27,CP=oval(A,HL,18,2.3);
 /* how far the outline has moved in, by depth from the outer face */
 const PR=[[0,10.3],[.1,9.2],[.3,8],[.55,7],[.76,6.33],[1.1,5.45],[1.5,4.72],[2.27,3.73],[3,2.98],[3.8,2.42],[4.5,1.99],[5.3,1.6],[6.8,1.1],[8.3,.73],[10.6,.37],[13.6,.12],[16.6,0],[DP-.35,.02],[DP-.1,.1],[DP,.3]],inset=d=>lerp(PR,d);
 const half=(par,s,dmin)=>{const y0=s*HL,rows=[];const ds=[DP,DP-.1,DP-.35,20,16.6,13.6,10.6,8.3,6.8,6,5.3,4.9,4.5,3.8,3.4,3,2.6,2.27,1.9,1.5,1.3,1.1,.92,.76,.65,.55,.42,.3,.2,.1,.04,0].filter(d=>d>=dmin-1e-6);for(const d of ds)rows.push(ins(CP,A,HL,inset(d),-(DP-d),y0));par.add(grid(rows.slice().reverse(),WHITE));const f=flat(rows[rows.length-1],WHITE);f.geometry.index.array.reverse();f.geometry.computeVertexNormals();par.add(f);return rows};
 /* depth of the outer surface behind a point of the case back */
 const depth=(x,y,y0)=>{const inside=e=>{const u=Math.abs(x)/(A*(1-e/A)),v=Math.abs(y-y0)/(1-e/HL);if(v>HL)return 0;if(v<=HL-18)return u<=1;const w=(v-HL+18)/18;return Math.pow(u,2.3)+Math.pow(w,2.3)<=1};let lo=0,hi=10.3;if(inside(hi))return DP;if(!inside(0))return 0;for(let i=0;i<30;i++){const m=(lo+hi)/2;inside(m)?lo=m:hi=m}let a=0,b=16.6;for(let i=0;i<30;i++){const m=(a+b)/2;inset(m)>lo?a=m:b=m}return DP-a};
 /* the end of a half, away from the hinge: y of the surface at x and depth z */
 const tip=(x,z,s)=>{const e=inset(DP+z),u=Math.min(1,Math.abs(x)/(A-e));return s*(HL+(HL-18+18*Math.pow(1-Math.pow(u,2.3),1/2.3))*(1-e/HL))};
 const onEnd=(par,pts,cx,cz,s,m,up=.04)=>{const R=[];for(let j=0;j<=6;j++){const t=1-j/6*.999;R.push(close(pts.map(([x,z])=>{const X=cx+x*t,Z=cz+z*t;return [X,tip(X,Z,s)+s*up,Z]})))}const g=grid(R,m);par.add(g);return g};
 const rpts=(w,h,r)=>{const o=[],fill=P=>{const R=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.4));for(let j=0;j<n;j++)R.push([p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n])});return R};for(const [sx,sy,a] of [[1,1,0],[-1,1,Q],[-1,-1,PI],[1,-1,-Q]])for(let i=0;i<=10;i++){const t=a+Q*i/10;o.push([sx*(w/2-r)+r*Math.cos(t),sy*(h/2-r)+r*Math.sin(t)])}return fill(o)};
 const outl=(par,pts,cx,cz,s,r=.07,m=LINE)=>par.add(line(pts.map(([x,z])=>[cx+x,tip(cx+x,cz+z,s)+s*.02,cz+z]),r,m,1));

 const seam=(par,s)=>par.add(line(CP.map(p=>[p[0]*(1-.05/A),s*HL+p[1],-.06]),.09,'#6d7177',1));
 const lid=k.group(all,0,0,0),base=k.group(all,0,0,0);
 /* ---- lid: holds the camera ---- */
 const CY=36.45,FL=-17.2,CW=11.8,CL=26.45,CO=oval(CW,CL,15,2.2),bay=CO.map(p=>[p[0]*(1+.2/CW),CY+p[1]*(1+.2/CL)]);
 {half(lid,1,0);seam(lid,1);
  /* the bay and the lower ledge around it are one opening in the face */
  const yb=17.4,rim=CP.map(p=>[p[0]*(1-1.1/A),HL+p[1]*(1-1.1/HL)]),top=bay.filter(p=>p[1]>yb),low=bay.filter(p=>p[1]<=yb),R=rim.filter(p=>p[1]<=yb&&(Math.abs(p[0])>5.7||p[1]>7)).sort((a,b)=>Math.atan2(a[1]-yb-8,a[0])-Math.atan2(b[1]-yb-8,b[0]));
  const srt=q=>q.sort((a,b)=>b[0]-a[0]);
  const T1=[...top].sort((a,b)=>Math.atan2(a[1]-CY+0,a[0])-Math.atan2(b[1]-CY,b[0]));
  /* order: from the lower right, over the top, to the lower left */
  const ang=p=>{let t=Math.atan2(p[1]-CY,p[0])+Q;return (t+2*PI)%(2*PI)};T1.sort((a,b)=>ang(a)-ang(b));
  const L=R.filter(p=>p[0]<0).sort((a,b)=>b[1]-a[1]),S=R.filter(p=>p[0]>0).sort((a,b)=>a[1]-b[1]),cut=[[-5.7,L[L.length-1][1]],[-5.7,7.2],[5.7,7.2],[5.7,S[0][1]]];
  const hole=[...T1,...L,...cut,...S],face=ins(CP,A,HL,.3,0,HL);lid.add(flat(face,INNER,[hole]));
  const lb=[...low].sort((a,b)=>ang(a)-ang(b)),lr=lb.filter(p=>p[0]>=0).sort((a,b)=>a[1]-b[1]),ll=lb.filter(p=>p[0]<0).sort((a,b)=>b[1]-a[1]);
  const ledge=[...L,...cut,...S,...lr.slice().reverse(),...ll.slice().reverse()];const lg=flat([...ledge.map(p=>[p[0],p[1],-.9]),[0,0,-.9]],INNER);lid.add(lg);
  lid.add(grid([[...L,...cut,...S].map(p=>[p[0],p[1],0]),[...L,...cut,...S].map(p=>[p[0],p[1],-.9])],INNER));
  const zs=p=>p[1]>yb?0:-.9,wall=[close(bay.map(p=>[p[0],p[1],zs(p)])),close(bay.map(p=>[p[0],p[1],FL+1.6]))];for(let i=1;i<=6;i++){const t=i/6*Q,e=1.6*(1-Math.cos(t));wall.push(close(bay.map(p=>[p[0]*(1-e/CW),CY+(p[1]-CY)*(1-e/CL),FL+1.6*(1-Math.sin(t))])))}
  lid.add(grid(wall,INNER));lid.add(flat(wall[wall.length-1],INNER));
  lid.add(line(face.slice(0,-1).map(p=>[p[0]*.955,HL+(p[1]-HL)*.982,.01]).filter(p=>Math.abs(p[0])>5.8||p[1]>9),.06,LINE));
  const g=new T.Group;g.add(k.cyl(3.62,.2,PAD));g.add(pins(.55,MET,.45));put(lid,g,0,CY+15.05,FL);k.part('charging-points-case',g,{zoom:6,n:[0,0,1],at:[0,0,.6]});
  const h=new T.Group;onEnd(h,rpts(2.1,2.1,.7),0,-9,1,'#b2b6bb',.03);outl(h,rpts(2.1,2.1,.7),0,-9,1);lid.add(h);k.part('lid-mark',h,{zoom:6,n:[0,1,0],at:[0,66.4,-9]})}

 /* ---- base: screen, buttons, port and thread ---- */
 {half(base,-1,DP-19.8);seam(base,-1);
  const RC=[];for(let i=0;i<72;i++){const a=i/72*2*PI;RC.push([11.85*Math.cos(a),-51.45+11.85*Math.sin(a)])}
  const face=ins(CP,A,HL,.3,0,-HL);base.add(flat(face,INNER,[RC]));base.add(line(face.slice(0,-1).map(p=>[p[0]*.955,-HL+(p[1]+HL)*.982,.01]).filter(p=>Math.abs(p[0])>5.8||p[1]<-9),.06,LINE));
  const rc=new T.Group;rc.add(la([[0,-4.1],[7.95,-4.1],[7.95,-3.85],[8.7,-3.7],[9.7,-3],[10.7,-1.8],[11.5,-.6],[11.85,0]],INNER));rc.add(k.ring(7.95,7.8,.05,LINE));rc.children[1].position.z=-3.86;put(base,rc,0,-51.45,0);k.part('lens-recess',rc,{zoom:8,n:[0,0,1]});
  const n=new T.Group;put(n,rb(6.7,2.4,.5,.3,PAD,.06),0,0,0);put(base,n,0,-62.9,.01);k.part('front-tab',n,{zoom:6});
  const s=new T.Group;put(s,rb(16.75,12.75,.25,3,k.mat('#070809',{roughness:.12,metalness:.1,envMapIntensity:.5}),.08),0,0,0);const c=k.screen(12.6,9.45,640,GO2S.draw);put(s,c,0,0,.27);put(base,s,0,-18.5,0);k.part('screen',s,{zoom:6,at:[0,0,.3]});
  for(const [id,x] of [['record-button',-6],['mode-button',6]]){const g=new T.Group;put(g,k.ring(5,4.8,.04,LINE),0,0,0);g.add(la([[4.75,-.2],[4.75,.35],[4.55,.55],[4,.6],[0,.55]],WHITE));if(x<0)put(g,k.cyl(1,.05,k.mat('#c8232c')),0,0,.56);put(base,g,x,-32.9,0);k.part(id,g,{press:.35,zoom:6})}
  /* end: USB-C, tripod thread and the finger cut above the legs */
  const u=new T.Group;onEnd(u,rpts(10,4.06,1.6),0,-7.55,-1,'#9a9ea4',.02);outl(u,rpts(10,4.06,1.6),0,-7.55,-1);onEnd(u,rpts(8.2,2.35,1),0,-7.55,-1,HOLE,.05);onEnd(u,rpts(6,.45,.2),0,-7.55,-1,'#5b5f64',.09);base.add(u);k.part('usb-port',u,{zoom:7,n:[0,-1,0],at:[0,-66.3,-7.55]});
  const w=new T.Group,ci=r=>Array.from({length:44},(_,i)=>[r*Math.cos(i/44*2*PI),r*Math.sin(i/44*2*PI)]);onEnd(w,ci(3.65),0,-14.55,-1,'#9a9ea4',.02);outl(w,ci(3.65),0,-14.55,-1);onEnd(w,rpts(5.2,5.2,1.9),0,-14.55,-1,HOLE,.05);outl(w,rpts(4.4,4.4,1.7),0,-14.55,-1,.12,'#6f7378');base.add(w);k.part('tripod-thread',w,{zoom:7,n:[0,-1,0],at:[0,-66,-14.55]});
  /* back below the legs */
  const F=k.face(base,'right',0,0,-19.8);const ov=oval(9.7,23,14,2.3);F.add(line(ov.map(p=>[p[0],p[1]-40,.02]),.06,LINE,1));put(F,mark(),0,-48,.02);
  /* fixed cap with the light */
  const cap=(x0,x1,yT,yB,N,M)=>{const rows=[];for(let j=0;j<=N;j++){const u=j/N,y=yT+(yB-yT)*u,X=x1(y),X0=x0(y),r=[];for(let i=0;i<=M;i++){const t=-Math.cos(PI*i/M)*.5+.5,x=X0+(X-X0)*t;r.push([x,y,-Math.max(19.75,depth(x,y,-HL))])}rows.push(r)}return rows};
  const W=y=>{const e=inset(DP-19.8),v=Math.min(1,Math.max(0,(Math.abs(y+HL)/(1-e/HL)-HL+18)/18));return (A-e)*Math.pow(1-Math.pow(v,2.3),1/2.3)};
  const yA=-HL+HL*(1-inset(DP-19.8)/HL)-.02,yZ=-17.6,ys=t=>t*t;
  const span=(yT,yB,N,f)=>Array.from({length:N+1},(_,j)=>{const u=j/N;return yT+(yB-yT)*f(u)});
  const build=(Y,x0,x1)=>Y.map(y=>{const a=x0(y),b=Math.max(a+.001,x1(y)),r=[];for(let i=0;i<=48;i++){const t=x0(0)<-1?.5-.5*Math.cos(PI*i/48):Math.sin(Q*i/48),x=a+(b-a)*t;r.push([x,y,-Math.max(19.75,depth(x,y,-HL))])}return r});
  const hood=k.group(base,0,0,0),HR=build(span(yA,yZ,30,u=>u*u),y=>-W(y),W);hood.add(grid(HR,WHITE));{const r=HR[HR.length-1];hood.add(grid([r,r.map(p=>[p[0],p[1],-19.7])],WHITE))}
  const li=new T.Group;put(k.face(li,'right',0,0,-DP-.01),k.cyl(.55,.05,CYAN),0,-11.75,0);put(k.face(li,'right',0,0,-DP-.02),k.cyl(2,.01,CLEAR),0,-11.75,0);base.add(li);k.part('light-case',li,{zoom:5,n:[0,0,-1],at:[0,-11.75,-DP]});
  /* legs: two halves of the back, each turning on its upper end */
  const legs=new T.Group;base.add(legs);const yE=-HL-HL*(1-inset(DP-19.8)/HL)+.02,PX=7,PY=-17.8,piv=[];
  for(const q of [1,-1]){const g=k.group(legs,q*PX,PY,0),h=k.group(g,-q*PX,-PY,0),x0=()=>.22;let R=build(span(yZ-.35,yE,46,u=>1-(1-u)*(1-u)),x0,y=>Math.max(.24,W(y)));if(q<0)R=R.map(r=>r.map(p=>[-p[0],p[1],p[2]]));h.add(grid(q<0?R.slice().reverse():R,WHITE));const b=R.map(r=>r.map(p=>[p[0],p[1],-19.88]));h.add(grid(b,INNER));h.add(grid([R.map(r=>r[0]),b.map(r=>r[0])],PAD));h.add(grid([R[0],b[0]],PAD));h.add(grid([R.map(r=>r[48]),b.map(r=>r[48])],WHITE));piv.push([g,q])}
  k.part('legs',legs,{zoom:14,n:[0,0,-1],at:[0,-42,-24]});
  const turn=v=>{for(const [g,q] of piv)g.rotation.z=q*v*35*PI/180};const o=new T.Object3D;o.addEventListener('added',()=>turn(1));o.addEventListener('removed',()=>turn(0));k.extra('legs',put(root,o))}

 /* ---- hinge: flat when open, over the end when closed ---- */
 const h1=k.group(all,0,0,0),h2=k.group(all,0,0,0);put(h1,rb(11.1,13.75,1.8,1.3,WHITE,.3),0,-.25,-1.45);{const g=k.group(h2,0,.02,0);g.rotation.x=-Q;put(g,rb(11.1,13.75,2.5,1.3,WHITE,.4),0,0,-.68)}k.part('hinge',h1,{zoom:9});

 /* ================= camera ================= */
 const cam=k.group(all,0,0,0);
 {const pr=[[5.2,.42],[3.75,.45],[3,.69],[2.4,1.07],[2,1.45],[1.63,1.8],[1.38,2.2],[1.2,2.6],[.75,2.96],[.57,3.3],[.38,3.7],[.25,4.5],[.12,5.2],[0,7.1],[0,9.75],[.12,10.9],[.25,12],[.38,12.8],[.63,13.5],[.94,14.3],[1.2,14.65],[1.57,15.03]],rows=pr.map(([e,z])=>ins(CO,CW,CL,e,z));
  cam.add(grid(rows,WHITE));const fr=[[1.6,15.05],[1.72,15.2],[2.05,15.45],[2.45,15.8],[2.9,16.15],[3.46,16.45],[4.4,16.75],[5.6,16.95],[7,17.05]].map(([e,z])=>ins(CO,CW,CL,e,z));cam.add(grid(fr,GLOSS));cam.add(flat(fr[fr.length-1],GLOSS));
  cam.add(line(ins(CO,CW,CL,1.58,15.05).slice(0,-1),.07,LINE,1));cam.add(line(ins(CO,CW,CL,1.18,2.6).slice(0,-1),.05,LINE,1));
  const B=k.group(cam,0,0,0);B.rotation.y=PI;const bk=[[4,-.45],[4,-.2],[5.2,-.02],[5.4,0]].map(([e,z])=>ins(CO,CW,CL,e,z));B.add(grid(bk,WHITE));B.add(flat(bk[bk.length-1],INNER));B.add(line(bk[2].slice(0,-1).map(p=>[p[0],p[1],0]),.05,LINE,1));
  const g=new T.Group;g.add(k.cyl(3.8,.05,PAD));g.add(k.ring(4.25,4.1,.06,LINE));g.add(pins(.65,MET,.08));put(B,g,0,15.05,0);k.part('charging-points-camera',g,{zoom:6,n:[0,0,1],at:[0,0,.1]});
  const m=new T.Group;put(m,k.cyl(.45,.03,HOLE),0,0,0);m.add(k.ring(.6,.45,.05,LINE));put(k.face(cam,'top',0,CL,8.9),m,0,0,0);k.part('microphone',m,{zoom:5});
  const l=new T.Group;l.add(k.cyl(.55,.03,CYAN));l.add(k.cyl(1.6,.01,CLEAR));put(cam,l,0,4.05,17.06);k.part('light-camera',l,{zoom:5});
  const b=new T.Group;b.add(k.cyl(5,.01,CLEAR));put(b,mark(),0,0,.01);put(cam,b,0,-17.5,17.06);k.part('action-button',b,{press:.25,zoom:6});
  const o=k.group(cam,0,15,0),G=k.group(o,0,0,0);G.add(la([[7.5,16.3],[7.5,17.35],[8.4,17.4],[8.65,17.6],[8.65,20.35],[8.5,20.6],[8.25,20.7],[7.95,20.65],[7.8,20.35],[7.7,19.3]],BK));G.add(la([[7.7,19.6],[7,19.45],[5.4,19.15]],mk('#2b2d31',{roughness:.45})));for(const r of [7.2,6.4])put(G,k.ring(r,r-.12,.03,'#3f4147'),0,0,19.5-(7.2-r)*.13);
  const eye=canvas(512,512,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()},o=(r,v,q)=>{c.strokeStyle=v;c.lineWidth=q;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.stroke()};a(1.45,[[0,'#04080a'],[.4,'#101318'],[.62,'#20232c'],[1,'#0a0b0f']]);a(.6,[[0,'#050709'],[.7,'#11151c'],[1,'#262a36']]);o(.6,'#484c5c',4);a(.34,[[0,'#030404'],[1,'#141922']]);o(.34,'#565c6e',4);a(.18,[[0,'#000'],[1,'#1c2530']]);o(.18,'#6c7890',3);a(.09,[[0,'#04090c'],[1,'#1a3a52']])});eye.encoding=T.sRGBEncoding;
  const rl=5.4,d=new T.SphereGeometry(rl*1.6,64,32,0,PI*2,0,Math.asin(1/1.6));d.rotateX(Q);d.translate(0,0,-rl*1.6*Math.sqrt(1-1/2.56));const p=d.attributes.position,V=d.attributes.uv;for(let i=0;i<p.count;i++)V.setXY(i,.5+p.getX(i)/rl/2,.5+p.getY(i)/rl/2);const e=k.mesh(d,mk('#ffffff',{map:eye,roughness:.08,metalness:.15,envMapIntensity:.8}));e.castShadow=false;e.scale.z=.3;put(G,e,0,0,19.15);
  const gl=k.cyl(7.8,.08,k.mat('#0c0d14',{transparent:true,opacity:.12,roughness:.05,metalness:.1,envMapIntensity:.7}));gl.castShadow=false;put(G,gl,0,0,20.35);k.part('lens',G,{zoom:7,n:[0,0,1],at:[0,0,20.6],az:-.25})}

 /* closing: the lid turns over the hinge onto the base, always with the camera inside */
 let shut=0,out=0;const s=t=>t*t*(3-2*t);
 const place=()=>{lid.rotation.x=shut?PI:0;h1.visible=!shut;h2.visible=!!shut;const v=shut?0:out,a=Math.min(1,v/.4),b=Math.max(0,(v-.3)/.7),z=FL+24*s(a)-14*s(b),y=CY-34*s(b);if(shut){cam.position.set(0,-CY,-FL);cam.rotation.set(PI,0,0)}else{cam.position.set(46*s(b),y,z);cam.rotation.set(0,0,0)}};
 const c=new T.Object3D;c.addEventListener('added',()=>{shut=1;place()});c.addEventListener('removed',()=>{shut=0;place()});k.extra('closed',put(root,c));
 GO2.door.set=v=>{out=v;place()};place()};
