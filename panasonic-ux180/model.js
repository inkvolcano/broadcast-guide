/* Panasonic AG-UX180, 3D model.
   Built in millimetres inside one group that is scaled by 1/30. There is no separate drawing, so it is measured on the figures in the operating
   instructions (pages 17 to 20), scaled to the dimensions on page 227, and on the photos on pages 2, 3, 5, 7, 11 and 12 of the maker's brochure:
   x = distance from the front of the lens hood towards the rear, y up from the underside, z from the lens axis: + is the control side, - the grip side. */
window.CX_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-197/30,-94/30,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#26292c',{roughness:.55}),RIB=mt('#17191b',{roughness:.7}),RED=mt('#a5102a',{roughness:.34,metalness:.45}),LAMP=mt('#4a1c1c',{roughness:.25}),PAD=rough('#1b1d20','pad',{roughness:.95,metalness:0}),BAND=mt('#8d9093',{roughness:.34,metalness:.6}),FACET=rough('#33363a','facet',{roughness:.5,metalness:.25}),REDB=mt('#a3282a',{roughness:.45}),W1='#e9eceb';
 /* black body, as in the photos */
 for(const [q,f] of [[BODY,.5],[PLATE,.62],[NI,.72],[FACET,.75]])q.color.multiplyScalar(f);
 const face=(x,y,z,ry)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.y=ry;M.add(g);return g};
 const F=face(0,0,0,-PI/2);                                   // seen from the front: local x = z, local z = -x
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* put something at p, looking along n, with its own up as close to u as possible */
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),X=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,X);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 /* a prism along x: outline in [z,y], from x0 to x1 */
 const px=(pts,x0,x1,m,b=.6)=>{const g=add(F,plate(pts,x1-x0,m,b),0,0,-x1);return g};
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP);
 /* outline moved inwards by d */
 const inset=(p,d)=>{const n=p.length,dir=p.reduce((a,q,i)=>{const b=p[(i+1)%n];return a+q[0]*b[1]-b[0]*q[1]},0)>0?1:-1,e=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return [(v[0]-u[0])/l,(v[1]-u[1])/l]};return p.map((q,i)=>{const s=e(p[(i+n-1)%n],q),t=e(q,p[(i+1)%n]),c=dir*d/Math.max(.3,1+s[0]*t[0]+s[1]*t[1]);return [q[0]-(s[1]+t[1])*c,q[1]+(s[0]+t[0])*c]})};
 const X=[1,0,0],Z=[0,0,1],Y=[0,1,0];


 /* ================= main body ================= */
 const zw=(x,y)=>lerp(y,[[0,34],[20,40],[32,43.4],[45,45.6],[62,46.8],[80,45.8],[93.6,43.4],[113,22]])-(x<203.4&&y<94?1.4:0)-Math.max(0,x-296)**2/62;
 /* the same wall with the recesses of the card slots and the audio panel */
 const zh=(x,y)=>zw(x,y)-(y>32&&y<92.1&&x>227.7&&x<248.7?5:0)-(y>38.1&&y<86.5&&x>249.3&&x<304.5?3.6:0);
 const tilt=(x,y)=>{const e=.5,d=(zw(x,y+e)-zw(x,y-e))/(2*e);return [0,-d,1]};
 const wall=(o,x,y,d=0)=>at(o,[x,y,zw(x,y)+d],tilt(x,y));
 const strip=(xs,ys,d,m,lim=.8)=>{const g=skin(xs.map(x=>ys.map(y=>[x,y,zw(x,y)+d])),m,{lim});M.add(g);return g};
 const seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>mix(a,b,i/n));
 const bent=(x0,x1,y0,y1,d,m,n=1)=>{const ys=seq(y0,y1,12),xs=seq(x0,x1,n),g=new T.Group,P=(x,y,e)=>[x,y,zw(x,y)+e];g.add(skin([ys.map(y=>P(x0,y,d-1)),...xs.map(x=>ys.map(y=>P(x,y,d))),ys.map(y=>P(x1,y,d-1))],m,{lim:.8}));for(const y of [y0,y1])for(let i=0;i<n;i++)g.add(poly([[P(xs[i],y,d-1),P(xs[i+1],y,d-1),P(xs[i+1],y,d),P(xs[i],y,d)]],m));M.add(g);return g};
 {/* front part around the lens and the control wall, one hull */
  const ys=[14,20,26,31.9,32.1,38,38.2,45,52,58,64,70,76,82,86.4,86.6,92,92.2,93.6,100,107,113],ring=(x,e=0)=>{const zi=x<206?-26:lerp(x,[[206,-30],[214,-55]]);const lo=x<172?16.6:0,Q=y=>Math.max(lo,y);return [...ys.map(Q).map(y=>[x,mix(y,60,e),mix(zh(x,y),0,e)]),...[[113.6,12],[113.6,-12],[112.6,zi+3],[109,zi],[60,zi],[3,zi],[0,zi+4],[0,0],[0,22],[4,30]].map(([y,z])=>[x,mix(Q(y),60,e),mix(z,0,e)])]};
  const xs=[149,150.4,155.4,171.9,172,175,193,193.2,203.3,203.5,206,212,220,227.6,227.8,240,248.6,248.8,249.2,249.4,258,264];M.add(skin(xs.map((x,i)=>ring(x,i?i==1?.004:0:.03)),BODY,{ring:true,lim:.8}));
  const f=ring(149,.03);M.add(solid(f.flatMap((p,i)=>[...p,...f[(i+1)%f.length],149,60,0]),BODY));
  /* control-side cover beside the battery */
  const cy=[13,18,26,32,38,38.2,45,52,58,64,70,76,82,86.4,86.6,93.6,100,107,113],xe=y=>lerp(y,[[13,306],[20,315],[34,321],[62,323.6],[90,321],[104,314],[113,304]]),row=(x,d=0)=>cy.map(y=>[Math.min(x,xe(y)-d),y,zh(Math.min(x,xe(y)-d),y)]),rows=[264,280,296,302,304.4,304.6,308,313,318,322,324].map(x=>row(x));
  M.add(skin(rows,BODY,{lim:.8}));M.add(skin([rows[9],cy.map((y,i)=>[xe(y)+.4,y,Math.min(33,rows[9][i][2]-1.4)]),cy.map(y=>[xe(y)-1,y,Math.min(29,zw(290,y)-4)]),cy.map(y=>[264,y,Math.min(29,zw(290,y)-4)])],BODY,{lim:.8}));
  M.add(poly([[[264,13,zw(264,13)],[306,13,zw(306,13)],[306,13,29],[264,13,29]]],BODY))}
 /* sloping field above the controls, lighter in the photos */
 strip([206.5,300],[94.6,100,106,111.6],.35,FACET);strip([155.6,192.6],[94.6,100,106],.3,BODY);
 /* silver band between the lens part and the control wall */
 {const ys=seq(24,96,20),r=(x,d)=>ys.map(y=>[x,y,zw(200,y)+.5+d]);M.add(skin([r(194.4,-1),r(195,.9),r(199.4,1.3),r(201.6,1),r(202.4,1.5),r(203.6,1.8)],BAND,{lim:.7}))}
 const btn=(w=10.4,h=7.6)=>G([k.frame(w,h,1,1.1,2.6,PLATE)],[rb(w-2.6,h-2.6,1.7,1.5,BTN,.35),0,0,.1]);
 const lab=(s,x,y,h=1.8,o)=>wall(tx(s,h,o),x,y,.98);

 /* ---- ND, iris and focus panel ---- */
 bent(156,175.3,31,93.2,.75,PLATE,2);bent(176,193.2,31,93.2,.75,PLATE,2);bent(175.2,176.1,31,93.2,.3,DEEP);
 {const g=G([k.frame(10.6,26,1.1,1.1,3,PLATE)],[rb(8.4,23.8,.4,2,DARK,.1)],[rb(7.8,17.4,.5,1,BLK,.1)],[rb(8,4.4,2.6,1,BTN,.4),0,-6.4,.4]);for(const i of [-.7,.7])add(g,rect(6.8,.3,.15,DEEP),0,-6.4+i,3);part('nd',wall(g,161.9,69.4,.4),{zoom:5});lab('ND FILTER',163.4,86,1.9);['1/64','1/16','1/4','OFF'].forEach((s,i)=>{lab(s,172,74.6-i*4.7,1.7);wall(rect(.7,.7,.1,W1),168.5+(i>1?.6:0),74.6-i*4.7,.8)})}
 part('iris',wall(btn(),161.9,43.6,.4),{zoom:5});lab('IRIS',161.9,49.6);
 part('fassist',wall(btn(),184.4,77,.4),{zoom:5});lab('FOCUS\nASSIST',184.4,84.2,1.7);
 {const g=G([k.frame(10.6,12.4,1.1,1.1,2.6,PLATE)],[rb(8.2,10,.4,1.4,DARK,.1)],[rb(8,4.2,2.4,.9,BTN,.4),0,2,.3]);for(const i of [-.6,.6])add(g,rect(6.6,.3,.15,DEEP),0,2+i,2.7);part('focus',wall(g,183.6,62.2,.4),{zoom:5});lab('FOCUS',184.4,70.4);['A','M','∞'].forEach((s,i)=>{lab(s,191.4,66-i*(i>1?3.8:3.4),1.7);wall(rect(.5,.5,.1,W1),189.7,66-i*(i>1?3.8:3.4),.82)});wall(rect(.25,1,.1,W1),191.4,60.5,.82)}
 {const g=btn();for(const i of [-1.6,0,1.6])add(g,k.cyl(.35,.3,SIL),i,0,1.75);part('pushaf',wall(g,184.4,46.6,.4),{zoom:5});lab('PUSH AUTO',185,53.2,1.6)}
 for(const [w,h,x,y] of [[.3,15.4,177.2,51.6],[1.2,.3,177.7,59.2],[1.2,.3,177.7,44]])wall(rect(w,h,.08,W1),x,y,.82);

 /* ---- USER column ---- */
 bent(207,226.8,31,92.8,.5,PLATE);lab('USER',216.4,88);
 [['user1','1',81.6,1],['user2','2',69.2],['user3','3',56.5,1],['disp','',40.6]].forEach(([id,s,y,d])=>{const g=btn(10.8,7.6);if(d)add(g,k.cyl(.45,.3,SIL),0,0,1.75);part(id,wall(g,215.9,y,.2),{zoom:5});if(s)lab(s,223.6,y,1.8)});lab('DISP/\nMODE CHK',216.4,48.6,1.6);

 /* ---- card compartment, seen through its cover ---- */
 const on=(o,x,y,d=0)=>at(o,[x,y,zw(x,y)-3.3+d],tilt(x,y));
  {const g=new T.Group;add(M,k.frame(21,59,3.4,1,2.4,PLATE),238.2,62,42.4)}
 [['slot1',75,1],['slot2',47,2]].forEach(([id,y,n])=>{part(id,at(G([k.frame(4.4,26,1.4,.6,.8,PLATE)],[rb(3.2,24.8,.3,.4,DEEP,.02)],[rect(1.2,24,.4,RIB),.4]),[242.6,y,41.6],Z),{zoom:4.4});part('led'+n,at(rb(1.4,2.4,.6,.6,k.mat(n<2?'#c9871e':'#6b3a14',{roughness:.3}),.2),[238,y,41.8],Z),{zoom:3.6})});
 {const cl=k.mat('#1a1c20',{roughness:.12,metalness:0,transparent:true,opacity:.32,depthWrite:false}),q=k.mesh(new T.ShapeGeometry(k.shape(rc([[228.6,33.2,2],[228.6,91.2,2],[247.8,91.2,1],[247.8,33.2,1]]))),cl);q.castShadow=false;q.renderOrder=3;q.raycast=()=>{};add(M,q,0,0,46.7);
  /* hinge, with the finger recess in the middle */
  for(const [y,h] of [[78,12],[44.6,12]])add(M,rb(4.4,h,3,.8,PLATE,.3),250.6,y,44.6);add(M,rb(4,15,2.4,.8,BLK,.3),250.2,61.4,44.2);
  for(const [n,y] of [[1,86],[2,38]]){at(rect(2.4,2.8,.1,W1),[244.6,y+(n<2?-5:5),46.9],Z);at(k.text(String(n),{h:1.9,color:'#14171a'}),[244.6,y+(n<2?-5:5),47],Z);at(k.frame(2,2.6,.1,.25,.3,W1),[244.6,y,46.9],Z)}}

 /* ---- audio panel under its clear cover ---- */
 bent(249.6,304.2,38.4,86.2,-3.3,DARK,4);
 {/* INPUT and CH SELECT switches, three positions each */
  [[72.3,80.6,'INT(L)',1],[49,57.4,'INT(R)',2]].forEach(([y,yt,s,n])=>{const sw=()=>{const g=G([k.frame(4.2,9.2,.6,.5,.7,PLATE)],[rb(3.2,8.2,.3,.4,DEEP,.05)],[rb(2.8,2.7,1.5,.4,BTN,.2),0,2.6,.2]);for(const i of [-.5,.5])add(g,rect(2,.22,.1,DEEP),0,2.6+i,1.75);return g};
   part('in'+n,on(sw(),266,y,.1),{zoom:3.6});part('sel'+n,on(sw(),279.6,y,.1),{zoom:3.6});
   on(tx('INPUT '+n,1.5),260.4,yt,.12);on(tx('CH'+n,1.5),275.4,yt+2.2,.12);on(tx('SELECT',1.5),275.4,yt,.12);
   ['LINE','MIC','+48V'].forEach((q,i)=>on(tx(q,1.3),i?259.8:260.2,y+2.7-i*2.7,.12));[s,'INPUT1','INPUT2'].forEach((q,i)=>on(tx(q,1.3),272.9,y+2.7-i*2.7,.12));
   for(const x of [263.1,276.6])for(const i of [-1,0,1])on(rect(.5,.4,.05,W1),x,y+i*2.7,.1);
   on(rect(.25,3.4,.05,W1),256,y-1.4,.1);for(const q of [.3,-3.1])on(rect(.7,.25,.05,W1),256.4,y+q,.1)});
  [[73.6,1],[50.8,2]].forEach(([y,n])=>{const x=293.6,g=G([k.ring(7.2,6.5,1,PLATE)],[k.cyl(6.5,.3,DEEP)],[k.cyl(5.6,2.8,BTN),0,0,.2],[k.ring(5.6,5.2,.12,DEEP),0,0,3],[k.ring(2.7,2.4,.12,DEEP),0,0,3],[rect(.45,2.6,.12,W1),0,4,3]);part('lv'+n,on(g,x,y,.1),{zoom:3.8});
   for(let i=0;i<=10;i++){const a=(225-i*27)*PI/180;on(k.cyl(i==5?.42:.3,.08,W1),x+Math.cos(a)*8,y+Math.sin(a)*8,.12)}
   on(tx(n<2?'CH 1':'CH 2',1.5),n<2?285.6:286,n<2?82:41.4,.12)});
  on(tx('AUDIO\nLEVEL',1.4),293.6,62.2,.12);
  /* clear cover with its catch */
  const cl=k.mat('#cfd6dc',{roughness:.12,metalness:0,transparent:true,opacity:.09,depthWrite:false}),sh=[[252.6,38.6],[252.6,86.2],[301,86.2,3.4],[303,82],[303,42.6],[301,38.6,3.4]],q=k.mesh(new T.ShapeGeometry(k.shape(rc(sh))),cl);q.castShadow=false;q.renderOrder=3;q.raycast=()=>{};add(M,q,0,0,46.9);
  add(M,holed(sh,[[[254,40],[254,84.8],[300,84.8,2.4],[301.6,81],[301.6,43.6],[300,40,2.4]]],2.8,BLK),0,0,44.4);add(M,rb(2.8,14.6,2.4,1,PLATE,.5),303.6,62.4,44)}
 /* USER4 to USER7 above and below the audio panel */
 for(const [y0,y1] of [[88.2,99.4],[25,36.4]])bent(260.6,288.4,y0,y1,.5,PLATE);
 [['user6','6',266.8,93.8,'O.I.S.'],['user7','7',281.5,93.8,'LCD/EVF'],['user4','4',266.8,30.2,'WFM'],['user5','5',281.5,30.2,'ZEBRA']].forEach(([id,n,x,y,s])=>{part(id,wall(btn(9.8,6.4),x,y,.3),{zoom:4.6});lab(s,x,y>60?y+5:y+5,1.3);lab(n,x+(x<270?-7.4:7.4),y>60?y-1.8:y,1.7)});
 /* raised end of the control wall */
 {const xs=[304.6,306,309,312,315],ys=seq(24,98,14);M.add(skin(xs.map((x,i)=>ys.map(y=>[x,y,zw(x,y)+(i?.9:-1)])),BODY,{lim:.8}))}

 /* ================= lower strip ================= */
 const zs=y=>lerp(y,[[0,36],[3,40.6],[8,44],[14,44.6],[24,43.4],[29.6,41.4]]);
 {const sec=[[-8,0],[-8,29.6],[20,29.6],[41.4,29.6],[43.4,24],[44.4,19],[44.6,14],[44,8],[40.6,3],[36,0]],r=(f,s=1)=>sec.map(([z,y])=>{const Y0=15+(y-15)*s;return [f(z,y),Y0,z]}),fx=(z,y)=>166+lerp(y,[[0,8.6],[14,3.4],[29.6,0]])+Math.max(0,22-z)*.1,xe=y=>lerp(y,[[0,271],[14,283],[29.6,291]]);
  const a=r(fx),b=r((z,y)=>xe(y));M.add(skin([a,r(()=>180),r(()=>240),r((z,y)=>xe(y)-4),b],BODY,{ring:true,lim:.85}));for(const e of [a,b])M.add(solid(e.flatMap((p,i)=>[...p,...e[(i+1)%e.length],e===a?172:282,15,10]),BODY));
  k.part('user9',at(G([k.ring(5.4,4,1,PLATE)],[k.cyl(3.6,1.6,BTN)]),[169.4,12.6,34],[-1,-.12,.28]),{n:[-.8,-.02,.6],zoom:6});at(tx('AWB',1.7),[171.8,22,zs(22)+.25],[0,.16,1]);at(tx('9',1.8),[176,5.6,zs(5.6)+.3],[0,-.5,1])}
 const low=(o,x,y=13.4,d=0)=>add(M,o,x,y,44.5+d);
 {add(M,plate([[176,4.6,4],[174.6,22.6,4],[277,22.6,4],[270,4.6,4]],1,PLATE,.3),0,0,43.8)}
 [['gain','GAIN',182.2,1.6],['wb','WHITE BAL',195.8,1.5],['menu','MENU',233.7,1.6],['shutter','SHUTTER',247.3,1.6]].forEach(([id,s,x,h])=>{const g=btn(10,7.8);if(id=='wb')add(g,k.cyl(.45,.3,SIL),0,0,1.75);part(id,low(g,x,12.4,.2),{zoom:4.6});low(tx(s,h),x+(id=='wb'?1:0),19.2,.42)});
 low(tx('SEL/\nPUSH\nSET',1.2),205.4,13,.42);
 {const g=G([k.frame(13.4,13.8,1.4,1.2,2,PLATE)],[rb(11,11.4,.3,1.2,DARK,.05)]),w=k.cyl(6.6,6.2,BTN);w.rotation.y=PI/2;add(g,w,-3.1,0,-2.2);for(let i=0;i<34;i++){const a=i/34*PI*2;for(const x of [-2,0,2]){const b=k.box(1.7,.5,.5,'#1a1c1e');add(g,b,x,Math.sin(a)*6.7,-2.2+Math.cos(a)*6.7);b.rotation.x=-a}}part('dial',low(g,218.4,12.2,.1),{zoom:4.6})}
 {const g=G([k.frame(13.6,7.6,1,1.1,2.6,PLATE)],[rb(11.2,5.2,.3,1.4,DARK,.05)],[rb(4.8,4.8,2.3,.9,BTN,.3),0,0,.2]);for(const i of [-1,0,1])add(g,rect(.3,3.6,.15,DEEP),i,0,2.5);part('auto',low(g,264.6,12.4,.2),{zoom:4.6});low(rb(6.8,2.3,.1,.3,W1,0),259.8,19.2,.42);low(k.text('AUTO',{h:1.4,color:'#14171a'}),259.8,19.2,.56);low(tx('MANU',1.5),269.6,19.2,.42);for(const s of [-1.6,1.6])low(rect(.5,.7,.06,W1),264.6+s,17.2,.42)}

 /* ================= lens ================= */
 const ly=62;
 {const L=add(F,new T.Group,0,ly,0),ribs=(id,x0,x1,r,n,m)=>{const g=new T.Group;g.add(lz([[r-1.2,-x1],[r-.6,-x1],[r-.6,-x0],[r-1.2,-x0]],m));for(let i=0;i<n;i++){const a=i/n*PI*2,b=k.box(1.5,2*PI*r/n*.52,x1-x0-.6,m);add(g,b,Math.cos(a)*(r-.55),Math.sin(a)*(r-.55),-(x0+x1)/2);b.rotation.z=a}L.add(g);k.part(id,g,{n:[1,.1,.12],zoom:9})};
  L.add(lz([[36,-150],[42.6,-149],[42.6,-145.2],[41.4,-145],[41.4,-139.8],[42.8,-139.6],[42.8,-127],[42,-126.6],[42,-120.2],[43,-119.8],[43.4,-108.4],[45,-102.6],[45,-102],[44,-101.6],[44,-82.4],[45,-82],[45.2,-78.4],[45,-76],[44.8,-70],[43.6,-66.4],[42,-66]],BLK,.85));
  ribs('irisr',140,144.8,42.8,130,RIB);ribs('zoomr',120.4,126.4,43.8,96,RIB);ribs('focusr',83,101,45.8,92,RIB);
  L.add(lz([[45,-82.4],[45.7,-82.2],[45.7,-81.2],[45,-81]],RED,.9));
  for(const [s,q,h] of [['20x',-13,2.4],['OPTICAL',-3.4,2],['ZOOM',6.2,2],['ø67',13.6,2],['mm',18.4,2],['f=8.8',25.4,2],['-176',31.6,2],['mm',36.6,2]]){const a=q*PI/180,o=s=='20x'?k.text(s,{h,color:'#d8203a'}):tx(s,h);at(o,[114.6,ly+Math.sin(a)*43.5,Math.cos(a)*43.5],[0,Math.sin(a),Math.cos(a)],[-1,0,0])}
  /* front with the bayonet for the hood and the filter thread */
  L.add(lz([[43,-66.4],[39.4,-66.8],[39.2,-69],[34.6,-69],[34.6,-66.6],[33.4,-66.6],[33.2,-71],[27.2,-74],[27,-78]],PLATE,.9));
  for(let i=0;i<5;i++){const a=.35+i*PI*2/5,pts=[];for(let j=0;j<=10;j++)pts.push([Math.cos(a+j*.09)*39,Math.sin(a+j*.09)*39]);for(let j=10;j>=0;j--)pts.push([Math.cos(a+j*.09)*36,Math.sin(a+j*.09)*36]);add(L,plate(pts,1.6,BLK,.2),0,0,-68.6)}
  k.part('lens',add(L,lz([[27,-78],[22,-75.6],[14,-73.4],[7,-72.3],[0,-72]],k.mat('#0f2a24',{roughness:.05,metalness:.35}),.5)),{n:[0,0,1],zoom:9});L.add(lz([[18,-73.9],[17.4,-73.7]],k.mat('#3f7a66',{roughness:.1})))}

 /* ================= lens hood ================= */
 {const H=new T.Group;M.add(H);const oct=(w,y0,y1,c)=>[[w-c,y1],[w,y1-c],[w,(y0+y1)/2],[w,y0+c],[w-c,y0],[0,y0],[c-w,y0],[-w,y0+c],[-w,(y0+y1)/2],[-w,y1-c],[c-w,y1],[0,y1]];
  const dense=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return [0,.25,.5,.75].map(u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)])}),row=(x,p)=>p.map(([z,y])=>[x,y,z]);
  const O=[[16,78.6,-1.4,119.4,16],[28,77.8,-.8,118.8,16],[28.4,75.8,.6,117.2,16],[42,74.6,2.4,115,16],[53,72,4,113.4,18]].map(([x,...a])=>[x,dense(oct(...a))]);
  const base=O[0][1],cir=(r,p=base)=>p.map(([z,y])=>{const a=Math.atan2(y-ly,z);return [Math.cos(a)*r,ly+Math.sin(a)*r]});
  const rows=[row(14,dense(oct(77.6,-.2,118.2,16))),...O.map(([x,p])=>row(x,p))],c=cir(46.6);for(const [x,u,v] of [[59,.3,.08],[64,.58,.22],[69,.82,.5],[74,.96,.85],[76,1,1]])rows.push(O[4][1].map(([z,y],i)=>[x,mix(y,c[i][1],v),mix(z,c[i][0],u)]));
  H.add(skin(rows,BODY,{ring:true,lim:.86}));
  /* front rim, stepped funnel and window with the two leaves of the lens cover behind it */
  const win=dense(oct(42,38,86,4)),inr=dense(oct(67,8.6,109.4,11));H.add(skin([rows[0],row(14,inr)],PLATE,{ring:true}));const FN=k.mat('#0a0b0c',{roughness:.95}),fr=[row(14,inr)];for(let i=0;i<14;i++){const u=i/14,v=(i+1)/14,p=inr.map((a,j)=>[mix(a[0],win[j][0],v),mix(a[1],win[j][1],v)]);fr.push(row(14+u*24+1.7,inr.map((a,j)=>[mix(a[0],win[j][0],u),mix(a[1],win[j][1],u)])),row(14+v*24+.2,p))}H.add(skin(fr,FN,{ring:true,lim:.8}));H.add(skin([row(38.2,win),row(41,win),row(66,cir(43,win))],DEEP,{ring:true}));
  for(const [z,y] of [[62,109.6],[-62,109.6],[62,8.6],[-62,8.6]])add(H,at(G([k.cyl(1.9,.3,DEEP)],[screw(1.4,SIL,.4)]),[14,y,z],[-1,0,0]));
  /* recess and lever of the lens cover */
  const zc=x=>lerp(x,[[53,72],[59,64.6],[64,57],[69,51],[76,46.6]]),n=[.8,0,.6],w=(o,x,y,d=0)=>at(o,[x+n[0]*d,y,zc(x)+n[2]*d],n,Y,H);
  w(holed([[-7,40],[8,26,2],[8,-26,2],[-7,-40]],[[[-4.6,30,1],[5.4,21,1],[5.4,-21,1],[-4.6,-30,1]]],1,PLATE),60.6,60,-.1);w(rb(7,18,.8,1,DEEP,.1),62.4,60,.1);k.part('cover',w(G([rb(6,7,4.6,1.2,BTN,.6)],[rect(4.8,.4,.2,DEEP),0,-1.4,4.6],[rect(4.8,.4,.2,DEEP),0,0,4.6],[rect(4.8,.4,.2,DEEP),0,1.4,4.6]),62.4,55.6,.6),{n:[.5,0,.86],zoom:6});w(tx('OPEN',1.7),62,72,.4);w(tx('CLOSE',1.7),62,47.8,.4);
  /* release button of the hood, on the grip side */
  k.part('hoodrel',at(rb(5.4,10,2.6,1.6,BTN,.7),[70,99,-34],[.6,.55,-.58],[1,0,0],H),{zoom:6,n:[.4,.5,-.75]});
  k.extra('nohood',H,true);k.part('hood',H,{n:[-1,.1,.5],zoom:16})}

 /* ================= hand grip ================= */
 const gs=[[118,[[-38,64],[-44,70],[-50,70],[-54,60],[-55,38],[-52,20],[-47,12],[-31,10]]],[124,[[-30,82],[-44,88],[-55,84],[-60,68],[-60,38],[-56,14],[-47,7],[-28,6]]],[131,[[-26,92],[-45,98],[-60,92],[-66,74],[-65,40],[-59,12],[-48,6],[-26,6]]],[140,[[-26,100],[-47,107],[-64,100],[-71,82],[-65,50],[-60,9],[-48,5],[-26,5]]],[152,[[-26,108],[-49,115],[-68,107],[-76,88],[-66,56],[-60,7],[-48,1],[-26,1]]],[168,[[-26,113],[-50,121],[-71,112],[-80,93],[-67,60],[-60,6],[-48,0],[-26,0]]],[186,[[-26,116],[-52,125],[-74,115],[-83,98],[-68,62],[-60,6],[-48,0],[-26,0]]],[204,[[-26,117],[-53,127],[-75,117],[-84,100],[-68,64],[-59,6],[-48,0],[-26,0]]],[216,[[-26,117],[-53,126],[-74,116],[-83,99],[-67,64],[-59,6],[-48,0],[-26,0]]]];
 const gy=(x,z)=>{const p=i=>lerp(x,gs.map(([a,q])=>[a,q[i][1]])),q=i=>lerp(x,gs.map(([a,r])=>[a,r[i][0]]));return z>q(1)?mix(p(1),p(0),(z-q(1))/(q(0)-q(1))):mix(p(2),p(1),(z-q(2))/(q(1)-q(2)))},gn=(x,z)=>{const e=1;return [-(gy(x+e,z)-gy(x-e,z))/2,1,-(gy(x,z+e)-gy(x,z-e))/2]};
 {const rows=gs.map(([x,p])=>p.map(([z,y])=>[x,y,z]));rows.push([[221,114,-28],[224,122,-52],[224,112,-71],[221.4,95,-79],[222,62,-69],[227,8,-59],[230,0,-48],[230,0,-28]],[[225,110,-34],[229,116,-52.6],[229.4,107,-67],[228.4,94,-70],[228,70,-60],[234,8,-55.4],[236,0,-48],[236,0,-34]]);M.add(skin(rows,BODY,{ring:true,lim:.45}));M.add(solid(rows[0].flatMap((p,i)=>[...p,...rows[0][(i+1)%8],118,40,-47]),BODY));const e=rows[rows.length-1];M.add(solid(e.flatMap((p,i)=>[...p,...e[(i+1)%8],226,60,-50]),BODY));
  /* palm pad below */
  M.add(skin([[146,0],[166,0],[186,0],[206,0]].map(([x])=>[[12,.6],[26,.6],[40,.5],[50,.5]].map(([y,d])=>{const q=i=>lerp(x,gs.map(([a,r])=>[a,r[i][0]])),h=i=>lerp(x,gs.map(([a,r])=>[a,r[i][1]]));return [x,y,mix(q(5),q(4),(y-h(5))/(h(4)-h(5)))-d]})),PAD,{lim:.7}))}
 /* outlet of the fan, at the front below the zoom lever */
 {const f=new T.Group;M.add(f);const X=z=>lerp(z,[[-53,116.9],[-30,116.9],[-28,118]]);for(let i=0;i<13;i++){const y=66-i*3.9,a=lerp(y,[[12,-47],[20,-51],[40,-53.4],[66,-49]]),b=lerp(y,[[12,-31],[24,-32],[40,-38],[50,-42],[66,-44]]);for(let j=0;j<3;j++){const p=mix(a,b,j/3),q=mix(a,b,(j+1)/3);f.add(poly([[[X(p),y-2.6,p],[X(q),y-2.6,q],[X(q),y,q],[X(p),y,p]]],DEEP));f.add(poly([[[X(p)-.2,y-2.6,p],[X(q)-.2,y-2.6,q],[X(q)-.9,y-1.8,q],[X(p)-.9,y-1.8,p]]],PLATE))}}k.part('fanout',f,{n:[-.7,-.7,-.4],zoom:7})}
 /* zoom lever and REC CHECK on top of the grip */
 {const zc=-46.6,n=[-.16,1,-.03],p=[166,120.4,zc],g=new T.Group;add(g,rb(59,19,16,4.6,BODY,.3),0,0,-15.8);add(g,k.frame(60,20,2,1.6,5,PLATE));add(g,rb(57,17,.8,4,BODY,.2));add(g,k.frame(37,12.6,1.2,1.2,3,PLATE),-1,0,.8);add(g,rb(35,10.6,.4,2.2,DARK,.1),-1,0,.8);const s=[[-16.4,5],[-15,6.6],[-11,6.4],[-7,4.4],[0,3.4],[7,4.4],[11,6.4],[15,6.6],[16.4,5]];const w=add(g,plate([[-16.4,.6],...s.map(q=>[q[0],q[1],1]),[16.4,.6]],9.4,BTN,.8),-1,4.7,.8);w.rotation.x=PI/2;const q=at(g,p,n,[0,0,-1]);k.part('zoomg',w,{n:[0,.85,-.5],zoom:7});
  add(g,tx('T',2.2),20.6,-5,.9);add(g,tx('W',2.2),-23.6,-5,.9);part('user8',add(g,G([k.frame(7.4,9.4,1.4,1.1,2.8,PLATE)],[rb(5,7,2,2,BTN,.4)]),24.6,2,.6),{n:[0,0,1],zoom:5});add(g,tx('REC CHECK',1.2),24.4,-7.4,.9)}
 /* power switch around the REC button, status lamp above it */
 {const g=G([k.cyl(11,1.2,DARK)],[k.ring(11.6,10.8,1.7,PLATE)]);const w=plate([[-6,3.2,3],[-3.2,6.8,3],[3,7.6,2],[9.2,8.2,1.4],[10.6,0,5],[7.8,-6.8,1.4],[2.4,-7.4,2],[-3.2,-6.4,3],[-6,-3.2,3]],3.4,BTN,.7);add(g,w,0,0,1);for(const i of [-1.6,0,1.6])add(g,rect(3,.4,.3,DEEP),7.4,i,4.3);k.part('power',g,{n:[.93,.15,-.33],zoom:5});const n=[.93,.15,-.33],c=[227.6,100,-65.4],o=at(g,c,n);add(o,tx('ON',1.5),6,9.6,1.8);add(o,tx('OFF',1.5),7,-9.6,1.8);
  const r=G([k.ring(4.8,4.2,1,PLATE)],[k.cyl(4.1,1.8,REDB)]),h=at(r,c,n);r.position.z=4.2;part('rec1',h,{zoom:5});k.parts.power.forEach(p=>p.obj=o);
  k.part('status',at(rb(2.2,2.2,.8,.6,k.mat('#2f7d46',{roughness:.3}),.2),[226.6,114.4,-60.8],n),{zoom:4})}
 /* hand strap */
 {const st=[[208,92,214,58,-85],[200,93,208,50,-91.6],[190,89,198,38,-97],[176,83,184,30,-100],[160,76,168,25,-100],[144,69,152,20,-97],[128,62,136,15,-92],[115,54,122,14,-86],[105,46,111,18,-79]],L=st.length-1;
  const pr=[[0,-2.6],[.02,-.6],[.09,.5],[.13,.2],[.17,.9],[.33,1.7],[.5,2],[.67,1.7],[.83,.9],[.87,.2],[.91,.5],[.98,-.6],[1,-2.6],[.7,-2.2],[.5,-2],[.3,-2.2]],P=(q,u,b)=>[mix(q[0],q[2],u),mix(q[1],q[3],u),q[4]-b+(2*u-1)**2*3];
  const B=new T.Group;B.add(skin(st.map(q=>pr.map(([u,b])=>P(q,u,b))),PAD,{ring:true,lim:.7}));B.add(poly([pr.map(([u,b])=>P(st[0],u,b)),pr.map(([u,b])=>P(st[L],u,b))],PAD));
  for(const u of [.22,.78])for(let i=1;i<L-1;i++)for(let j=0;j<8;j++){const e=v=>P(st[i].map((n,m)=>mix(n,st[i+1][m],v)),u,1.35),a=new T.Vector3(...e((j+.2)/8)),b=new T.Vector3(...e((j+.75)/8)),c=k.box(.35,.35,a.distanceTo(b),'#4b5155');c.position.copy(a).lerp(b,.5);c.up.set(0,1,0);c.lookAt(b);B.add(c)}
  /* loose end of the belt */
  const bl=[[140,51,146.6,31.6,-102.6],[124,43.6,131.6,24.4,-97.6],[106,36,114,16.6,-93],[90,29.6,98,10.6,-89.6],[72,24,80,5.6,-89]];B.add(skin(bl.map(([a,b,c,d,z])=>[[a,b,z],[a,b,z-1.7],[c,d,z-1.7],[c,d,z]]),PLATE,{ring:true,lim:.8}));B.add(poly([[[72,24,-89],[72,24,-90.7],[80,5.6,-90.7],[80,5.6,-89]]],PLATE));
  B.add(at(G([k.frame(7,24,2.6,1.6,2,BLK)]),[212,78,-81],[.3,0,-1],[-.2,1,0]));B.add(at(G([k.frame(7,23,2.6,1.6,2,BLK)]),[108,34,-80],[-.3,0,-1],[-.38,.92,0]));B.add(at(G([k.frame(6,8,14,1.4,2,BLK)]),[110,32,-66],[-.3,0,-1],[-.38,.92,0]));
  M.add(B);k.part('belt',B,{n:[-.1,.1,-1],zoom:10})}

 /* ================= handle ================= */
 const Hy=176;
 {const o=[[126,143],[156,119],[178,109],[186,107],[278,107],[284,112],[290,141,4],[292,153,8],[288,166,8],[279,173.6,6],[270,Hy,4],[191,Hy,4],[179.4,182.6,4],[126,182.6]],h=[[154.6,144.4,3],[155.6,150,4],[161,153.4,4],[169,155,4],[179.4,153,4],[217,152.6],[227,153.6,6],[248,152.8],[257,152.4,5],[261.6,145.8,4],[252,129,6],[245,123.8,5],[236,122.6],[189,123],[180,126.4,5],[160.6,136,5]];
  const w=new T.Shape(rc(o).map(p=>new T.Vector2(...p)));w.holes.push(new T.Path(rc(h).map(p=>new T.Vector2(...p))));const g=new T.ExtrudeGeometry(w,{depth:21,bevelEnabled:true,bevelSize:3,bevelThickness:3,bevelOffset:-3,bevelSegments:4,curveSegments:12});t.soften(g.index?g.toNonIndexed():g,.8);t.lay(g);add(M,k.mesh(g,BODY),0,0,-10.5);
  /* the raised lines along the sides */
  for(const s of [1,-1]){const z=s*13.4;M.add(tube([[182,167.4,z],[220,167.4,z],[262,167.2,z],[270,164.6,z],[273.6,157,z],[271,148.6,z],[264,134,z],[258.4,122,z]],.7,PLATE,.2,60));M.add(tube([[176,115.4,z],[162,121,z],[150,127,z],[140,132.6,z]],.7,PLATE,.2,20))}
  /* foot in the top of the body */
  M.add(skin([[176,108],[180,113.8],[282,113.8],[292,108]].map(([x,y])=>[[x,y-6,15.4],[x,y,14.6],[x,y,-14.6],[x,y-6,-15.4]]),BODY,{lim:.8}))}
 const top=(id,o,x,z,y,q={})=>{const h=at(o,[x,y,z],Y,[0,0,-1]);if(id)k.part(id,h,{n:Y,zoom:5,...q});return h};
 {/* wavy plate with the four mounting holes */
  const g=new T.Group,c=[[210.2,3.6,2.2],[224.2,6,3.7],[240.4,3.6,2.2],[254.4,6,3.7]];for(const [x,r,q] of c)g.add(at(G([k.ring(r,q,.7,PLATE)],[k.ring(q+.5,q-.1,.9,SIL)],[k.cyl(q,.12,DEEP)]),[x,Hy,-.4],Y,[0,0,-1]));for(let i=0;i<3;i++)g.add(at(rb(c[i+1][0]-c[i][0]-c[i][1]-c[i+1][1]+2,5,.5,1,PLATE,.1),[(c[i][0]+c[i][1]+c[i+1][0]-c[i+1][1])/2,Hy,-.4],Y,[0,0,-1]));M.add(g);k.part('hholes',g,{n:Y,zoom:6});top(0,G([k.ring(1.7,1.2,.3,PLATE)],[screw(1.2,SIL,.3)]),264.6,-.4,Hy)}
 {/* head: octagonal nose, then the wide part that carries the controls */
  const oc=(x,w,y0,y1,c)=>[[x,y0,-w+c],[x,y0+c,-w],[x,y1-c,-w],[x,y1,-w+c],[x,y1,w-c],[x,y1-c,w],[x,y0+c,w],[x,y0,w-c]],R=[oc(29,24,146,177,10),oc(30.4,26.6,143.6,179.4,11),oc(41,28.8,142.8,180.6,11),oc(42.6,30.4,141.6,182.2,10),oc(50,30.6,141,182.8,9),oc(60,28,141,182.8,7),oc(108,27,141,182.8,7),oc(124,30,144,182.8,6),oc(154,30,160,182.8,5),oc(166,26,164,182.4,5),oc(174,18,166,181.6,4),oc(181,13.4,168,180.6,3)];
  M.add(skin(R,BODY,{ring:true,lim:.86}));const f=R[0];M.add(solid(f.flatMap((p,i)=>[...p,...f[(i+1)%8],29,161.4,0]),PLATE));M.add(poly([R[11]],BODY));
  /* microphone behind an eight-sided grille */
  const m=new T.Group;for(let y=148.6;y<=175;y+=1.85)for(let z=-22;z<=22;z+=1.85){const a=Math.abs(z),e=y-161.4;if(a+Math.max(0,Math.abs(e)-5.4)>23)continue;if(Math.abs(e)<3&&a<12)continue;if(e<-11&&a<2.4)continue;add(m,k.cyl(.62,.3,DEEP,{seg:10}),z,y)}k.part('mic',add(F,m,0,0,-28.8),{n:[.15,.1,1],zoom:7});
  k.part('tallyf',at(rb(3,1.8,.7,.8,LAMP,.2),[28.9,148.2,0],[-1,0,0]),{n:[-1,0,0],zoom:5});
  k.part('speaker',at((()=>{const g=G([rb(26,22,.4,3,PLATE,.1)]);for(let i=-4;i<5;i++)add(g,rb(1.1,15-Math.abs(i),.15,.5,DEEP,0),i*2.4,0,.4);return g})(),[76,141,0],[0,-1,0],[0,0,1]),{n:[-.2,-.3,-1],zoom:8})}
 /* accessory shoe */
 {const g=G([rb(25,24,1,1.4,PLATE,.2)],[rb(21,20.6,.3,.6,STEEL,.05),0,0,1]);for(const s of [1,-1]){add(g,rect(20,1.4,3.2,STEEL),0,s*9.8,1);add(g,rb(18.6,4,1.1,1,STEEL,.2),-.6,s*8.4,3.3)}for(const [x,y] of [[-6,0],[5.4,4],[5.4,-4]])add(g,G([k.ring(1.5,1.1,.2,SIL)],[screw(1.1,SIL,.2)]),x,y,1.3);top('ashoe',g,74.2,.2,182.6)}
 /* sub REC button with its slide cover (open), sub zoom lever */
 top('rec2',G([k.frame(30,17.6,1,1,2.4,PLATE)],[rb(28,15.6,.5,2,DARK,.1)],[k.ring(5,4.2,1.2,BLK),-2],[k.cyl(4.1,1.6,REDB),-2],[rb(6.4,15,1.6,1.2,PLATE,.4),10.4,0,.4]),137,-9.6,182.8,{zoom:6});
 {const z=G([k.frame(40,17.6,1.1,1.4,6,PLATE)],[rb(36,14,.5,4,BODY,.1)],[k.frame(24,9.4,.9,1,3,PLATE)],[rb(21.6,7,.6,2.4,DARK,.1)],[plate([[-9.6,-3,2],[-9.6,3,2],[9.6,3,2],[9.6,-3,2]],1.9,BTN,.5),0,0,.5]);top('zoomh',z,148.6,9.4,182.8,{zoom:6})}
 for(let i=0;i<7;i++)top(0,rect(.45,3.2,.1,W1),141+i*3.3,24.6,182.6);const u=(s,x,z,h=1.4,y=183)=>at(tx(s,h),[x,y,z],Y,[-1,0,0]);u('T',139.4,9.4,1.9,185.3);u('W',157.6,9.4,1.9,185.3);u('+',139.4,21.2,1.6);u('VOL',149.8,20.8,1.4);u('−',162.4,21.2,1.6);
 for(const [x,z] of [[124,20],[168,-8],[128,-22],[168.6,18]])top(0,G([k.ring(1.8,1.3,.2,PLATE)],[screw(1.3,SIL,.2)]),x,z,182.6);
 /* housing of the monitor, with the four buttons on top */
 {const s=[[56,30],[56,48,2],[60,50.6,3],[133,50.6,3],[136,47,2],[136,26],[60,26]],y0=147.4,y1=173.4;const g=plate(s.map(([x,z,r])=>[x,-z,r||.01]),y1-y0,BODY,1);g.rotation.x=-PI/2;add(M,g,0,y0,0);
  /* mouth of the slot the monitor slides in and out of */
  add(M,k.frame(68,18.4,1.6,1.6,2,PLATE),97,157,50.2);
  [['thumb','THUMBNAIL',74.4],['counter','COUNTER',88.4],['reset','RESET/TC SET',102.4],['bars','BARS',116.4]].forEach(([id,n,x])=>{top(id,G([k.frame(7,10,.9,1,2,PLATE)],[rb(4.8,7.6,1.5,1.2,BTN,.3)]),x,34,y1,{zoom:4.6});u(n,x-5.6,34,1.25,y1+.1)});
  {const w=(a,b,x,z)=>top(0,rect(a,b,.08,W1),x,z,y1+.02);w(14,.25,95.4,42);w(.25,2,88.4,41);w(.25,2,102.4,41)}
  top('tallyr',rb(4,2.4,.9,.8,LAMP,.2),130.4,40,y1,{zoom:4.4});for(const [x,z] of [[64,44],[128,30]])top(0,G([k.ring(1.8,1.3,.2,PLATE)],[screw(1.3,SIL,.2)]),x,z,y1);
  /* the monitor, pulled out and turned up */
  const L=new T.Group;M.add(L);L.position.set(98,157,0);const hinge=k.cyl(5.4,12,BLK);add(L,hinge,0,0,48);
  const p=new T.Group;L.add(p);p.position.z=108;const b=G([rb(98,60,11,4,BODY,1.6),0,0,-5.5],[rb(92,54,.6,2,GLOSS,.1),0,0,5.4]);const sc=k.screen(77.5,43.6,900,(c,w,h)=>{c.fillStyle='#050607';c.fillRect(0,0,w,h)});add(b,sc,-2,0,6.15);const e=G([rb(5,60,12.4,2,PLATE,.6),0,0,-6.4]);for(const s of [1,-1])add(b,G([k.ring(1.7,1.2,.2,PLATE)],[screw(1.2,SIL,.3)]),-44.6,s*24,5.9);b.rotation.y=PI/2;p.add(b);const e2=k.part('lcdtab',e,{n:[0,0,1],zoom:7});e.rotation.y=PI/2;p.add(e);e.position.set(0,0,46.6);k.part('lcd',b,{n:[.35,0,1],zoom:12});p.rotation.y=-.12;
  /* the monitor pushed in */
  const I=add(M,G([rb(64,15.4,10,2,PLATE,1.2),0,0,-.4]),97,157,50.6);at(plate([[-3.6,2],[3.6,2],[0,-3]],.1,W1,0),[97,164.9,56],Y,[0,0,-1]).visible=false;k.extra('lcdin',I);k.extra('lcdin',L,true)}
 /* strap mount behind the monitor housing */
 k.part('strap',(()=>{const g=new T.Group;M.add(g);const h=[[129,26],[129,36.6,2],[154,36.6,4],[160,26]],q=holed(h.map(([x,z,r])=>[x,-z,r]),[[[135.6,-29.6,1.4],[150,-29.6,1.4],[150,-33.2,1.4],[135.6,-33.2,1.4]]],8,BODY);q.rotation.x=-PI/2;add(g,q,0,161,0);return g})(),{n:[0,.6,1],zoom:6});

 /* ================= AUDIO INPUT 1 box, microphone holder mount ================= */
 const xlr=(a,lev,sc=2.25)=>{const g=G([k.ring(11.2,9.6,1.2,NI)],[k.ring(9.6,8,2.2,NI)],[k.cyl(8,.6,BLK)],[k.ring(8,7.4,1.8,BLK)]);for(const i of [0,1,2]){const b=a+PI+(i-1)*PI/2;add(g,k.ring(1.7,1.05,1,SIL),Math.cos(b)*4.2,Math.sin(b)*4.2,.5);add(g,k.cyl(1.05,.2,DEEP),Math.cos(b)*4.2,Math.sin(b)*4.2,.6)}const l=G([rb(9.6,5,2.6,2,PLATE,.8),0,13.6,.2],[rb(4.4,5,1.4,.6,SIL,.3),0,10,.6],[k.text('PUSH',{h:1.7,color:'#8d9294'}),0,13.8,2.85]);l.rotation.z=lev;g.add(l);for(const s of [0,1]){const c=screw(2,SIL,.6);const b=sc+s*PI;add(g,rb(5,5,.8,2.4,NI,.2),Math.cos(b)*13,Math.sin(b)*13);add(g,c,Math.cos(b)*13.4,Math.sin(b)*13.4,.8)}return g};
 {const q=(x0,x1)=>0,s=[[-33,161],[-33,176],[-37,181,2],[-44,197,3],[-68,197,4],[-74.6,178,2],[-74.6,163,3],[-71,160]],lo=(x,f,dy=0)=>rc(s).map(([z,y])=>[x,161+(y-161)*f+dy,-54+(z+54)*(f*.15+.85)]);
  M.add(skin([lo(98,.45),lo(99,.5),lo(112,.97),lo(114,1),lo(134.6,1),lo(136,.97)],BODY,{ring:true,lim:.8}));for(const [x,f] of [[98,.45],[136,.97]]){const r=lo(x,f);M.add(solid(r.flatMap((p,i)=>[...p,...r[(i+1)%r.length],x,161+14*f,-54]),BODY))}
  px([[-26,158],[-26,176],[-40,176,2],[-40,146,3],[-26,146]],100,140,BODY,.8);add(M,rb(30,20,1,3,PLATE,.3),117,176,-73.6);
  part('xlr1',at(xlr(-PI/2,PI/2),[136,176,-55],X),{zoom:6});at(tx('AUDIO INPUT 1',1.7),[136.1,163,-54],X);
  /* mount with its two threaded holes */
  add(M,plate([[62,161.4],[62,173,2],[97,173,2],[97,161.4]],5.6,BODY,.8),0,0,-32.4);for(const x of [70,88.4])k.part('mholder',at(G([k.ring(2.6,1.9,.3,PLATE)],[k.ring(1.9,1.5,.35,SIL)],[k.cyl(1.5,.1,DEEP)]),[x,168,-32.4],[0,0,-1]),{n:[0,.1,-1],zoom:6});
  /* clamp for the microphone cable */
  const C=G([rb(13.2,13.4,.9,1,PLATE,.3)]);for(const s of [1,-1]){const p=[];for(let i=0;i<=20;i++){const a=.62+i/20*(2*PI-1.24);p.push([Math.cos(a)*3.5,Math.sin(a)*3.5])}for(let i=20;i>=0;i--){const a=.7+i/20*(2*PI-1.4);p.push([Math.cos(a)*2.6,Math.sin(a)*2.6])}const l=plate(p,13,BLK,.2);l.rotation.y=-PI/2;C.add(l);l.position.set(6.5,s*3.4,4.4)}
  k.part('cclamp',at(C,[122,153,-40],[0,0,-1]),{n:[.3,.2,-1],zoom:5})}

 /* ================= viewfinder ================= */
 {const V=new T.Group;M.add(V);V.position.set(14,14.8,0);const N=48,se=(x,w,h,cy,e)=>Array.from({length:N},(_,i)=>{const a=i/N*PI*2,c=Math.cos(a),s=Math.sin(a);return [x,cy+Math.sign(s)*Math.abs(s)**(2/e)*h,Math.sign(c)*Math.abs(c)**(2/e)*w]});
  const box=[se(277.6,13,18.4,142.4,5),se(279.4,15,20.4,142.4,5),se(283,18,21.2,142.4,5),se(289,22.6,21.2,142.4,5.4),se(296,26.4,21.2,142.4,5.4),se(301,28.2,21.2,142.4,5.4),se(325.4,28.2,21.2,142.4,4.6)];V.add(skin(box,BODY,{ring:true,lim:.8}));
  const E=G();V.add(E);E.add(skin([se(325.2,27,20,142.2,4),se(325.4,29,22,142.2,3.6),se(327.4,30,23.2,142.2,3.2),se(347.4,30,23.2,142.2,2.7),se(348,27,20.6,142.2,2.6),se(341,26.4,20.4,142.2,2.4)],BODY,{ring:true,lim:.8}));
  E.add(solid(se(341,26.4,20.4,142.2,2.4).flatMap((p,i,a)=>[...p,...a[(i+1)%N],341,142.2,0]),DARK));k.part('eyepiece',E,{n:[.35,.1,-1],zoom:8});
  at(G([rb(25,17,1,2,PLATE,.2)],[rb(20.6,12.6,.4,1.4,GLOSS,.05),0,0,1]),[341,142.6,0],X,Y,V);k.part('vf',at(rb(20.4,12.4,.3,1.2,k.mat('#0b1a24',{roughness:.08,metalness:.3}),.05),[342.3,142.6,0],X,Y,V),{n:X,zoom:5});k.part('eyes',at(G([rb(4.4,11.6,.8,2.1,GLOSS,.2)],[rb(2.6,9,.3,1.2,k.mat('#2a1016',{roughness:.15}),.05),0,0,.8]),[341,143,17.2],X,Y,V),{n:X,zoom:4.5});
  at(rb(1.8,3.6,.4,.8,'#e9eceb',.05),[323.6,163.7,0],Y,Z,V);at(k.cyl(.8,.2,'#e9eceb'),[330.4,165.2,0],Y,Z,V);
  k.part('diop',at(G([rb(13,22,.8,5,DARK,.2)],[rb(5,8,2.6,1.8,BTN,.6),0,0,.4]),[316,121.4,1.6],[0,-1,0],[0,0,1],V),{n:[0,-1,.3],zoom:5});
  /* eye cup: rim measured on the rear view, its depth on the side and top views */
  const rim=[[0,181],[-12,181],[-25,179],[-35,174],[-43,166],[-48,156],[-51,143],[-49,133],[-45,121],[-38,112],[-28,107],[-12,104.4],[0,104.2],[12,105.8],[22,110],[29,117],[34,125],[40,133],[42.6,142],[42,152],[38,160],[31,167.6],[20,174],[10,178.6]],xz=[[-51,395.6],[-45,390],[-40,385],[-30,377],[-20,369],[-10,365],[0,362],[10,360],[20,358],[28,357.4],[35,359],[43,363.4]];
  const ang=rim.map(([z,y])=>[Math.atan2(y-142.2,z),z,y]).sort((a,b)=>a[0]-b[0]);ang.push([ang[0][0]+2*PI,ang[0][1],ang[0][2]]);ang.unshift([ang[ang.length-2][0]-2*PI,ang[ang.length-2][1],ang[ang.length-2][2]]);
  const rp=Array.from({length:N},(_,i)=>{let a=i/N*PI*2;if(a>PI)a-=2*PI;const z=lerp(a,ang.map(q=>[q[0],q[1]])),y=lerp(a,ang.map(q=>[q[0],q[2]]));return [lerp(z,xz)-6,y,z]});
  const b=se(347.6,30.2,23.4,142.2,2.7),inn=se(349,25,19.4,142.2,2.3),row=(u,bow)=>rp.map((p,i)=>{const q=b[i],g=1-(1-u)**bow;return [mix(q[0],p[0],u),mix(q[1],p[1],g),mix(q[2],p[2],g)]}),ir=u=>rp.map((p,i)=>{const q=inn[i],g=1-(1-u)**1.25;return [mix(q[0],p[0],u)+.2,mix(q[1],142.2+(p[1]-142.2)*.955,g),mix(q[2],p[2]*.955,g)]});
  const C=new T.Group;V.add(C);C.add(skin([b,row(.15,1.4),row(.32,1.4),row(.5,1.4),row(.68,1.4),row(.85,1.4),row(1,1),ir(1),ir(.8),ir(.6),ir(.4),ir(.2),ir(0),se(346,24,18.4,142.2,2.3),se(342,24,18.4,142.2,2.3)],RUB,{ring:true,lim:.6}));k.part('eyecup',C,{n:[1,.1,.6],zoom:10})}


 /* ================= connector block and battery holder ================= */
 const zb=-68;
 {const s=[[4.4,-20],[4.4,-50],[8,-60],[18,-66.4],[24,zb],[37.8,zb],[37.8,zb+5],[104,zb+5],[111.6,-61],[115.6,-55],[117,-48],[117,-19]],xe=(y,z)=>lerp(y,[[4,298],[8,316],[12,322],[20,328.4],[28,331],[94,331],[106,328.6],[113,322],[117,314]])-Math.max(0,-z-60)**2/16,r=x=>s.map(([y,z])=>[x===1?xe(y,z):x,y,z]);
  M.add(skin([r(258),r(259.4),r(300),r(1)],BODY,{lim:.86}));M.add(poly([r(258)],BODY));
  /* rear face, left open in the middle for the terminals */
  const e=r(1);M.add(solid(e.flatMap((p,i)=>i<e.length-1?[...p,...e[i+1],329.6,60,-40]:[]),BODY));
  M.add(poly([[[264,20,-19],[328.4,20,-19],[331,30,-19],[331,94,-19],[322,113,-19],[316,117,-19],[264,117,-19]]],BODY));M.add(poly([[[264,4.4,-20],[298,4.4,-20],[322,12,-20],[328.4,20,-19],[264,20,-19]]],BODY));
  /* deck above the battery */
  M.add(skin([[264,117.4],[300,117.4],[312,115.6],[318,111],[319,106]].map(([x,y])=>[21,16,0,-19.4].map(z=>[x,y-(z>20?.8:0),z])),BODY,{lim:.8}));M.add(skin([[264,113.4],[264,106],[319,106]].map(([x,y])=>[21,-19.4].map(z=>[x,y,z])),DARK));M.add(poly([[[264,116,21],[312,114,21],[319,105,21],[264,105,21]]],BODY));
  M.add(poly([[[264,14,31],[318,14,31],[318,20,31],[264,20,31]],[[264,20,31],[318,20,31],[318,20,20],[264,20,20]],[[264,20,20],[318,20,20],[318,12,20],[264,12,20]],[[318,20,31],[318,12,31],[318,12,20],[318,20,20]]],BODY))}
 const rear=(o,z,y,x=331)=>at(o,[x,y,z],X),sq=(o,x,y,z=zb)=>at(o,[x,y,z],[0,0,-1]);
 {/* holder: guide rails, contacts, release button */
  const P=new T.Group;M.add(P);P.add(at(rb(48,92,.6,2,DARK,.1),[264,62,5],X,Y,P));P.add(at(rb(40,70,2.6,2,PLATE,.5),[264.4,62,5],X,Y,P));for(const y of [88,64,40])for(const s of [1,-1])P.add(at(rb(5,6.4,6,.8,BLK,.6),[266.6,y,5+s*18],X,Y,P));P.add(at(rb(19,4.4,7,.6,BLK,.3),[266.6,28,5],X,Y,P));for(let i=0;i<5;i++)P.add(at(rect(1,3,.4,GOLD),[273.6,28,12-i*3.5],X,Y,P));k.part('batt',P,{n:X,zoom:9});
  k.part('battrel',at(G([k.frame(14,11,2,1.6,3,PLATE)],[rb(10.6,8,4.4,2,BTN,.8)],[k.text('PUSH',{h:1.8,color:'#9aa0a3'}),0,0,4.5]),[309,100.6,14],X),{n:X,zoom:5});M.add(at(rb(20,13.4,42,1.6,BODY,.6),[266.4,100.4,14],X))}
 /* terminals on the rear: USB DEVICE and HDMI */
 rear(rb(33,75.6,.7,1.6,PLATE,.2),-36.4,65.4);rear(rb(5,75,2.2,1,BODY,.5),-54,65.4);
 part('usbdev',rear(G([k.frame(4.6,16,1.4,.6,1.4,SIL)],[rb(3.4,14.8,.2,1,DEEP,.05)],[rb(.9,6.6,1.1,.3,BLK,.05),0,-3],[rb(.9,3.4,1.1,.3,BLK,.05),0,4.4]),-31.4,76.6,331.7),{zoom:4});rear(tx('USB\nDEVICE',1.7),-41,77.4,331.75);
 part('hdmi',rear((()=>{const h=t.hdmi(15,6.6);h.rotation.z=-PI/2;return G([rb(8.6,17,.5,1,BLK,.1)],[h,0,0,.3])})(),-32.8,42,331.7),{zoom:4});rear(tx('HDMI',2),-33.6,53.4,331.75);
 for(const [z,y] of [[-26,94],[-37,70.4],[-26,64.6],[-26,20.6]])rear(G([k.ring(2.5,1.9,.5,BLK)],[screw(1.8,DARK,.4)]),z,y,y>30?331.7:328.6);rear(rb(2.6,7.6,.4,.4,DEEP,.05),-22.4,57.6,331.7);
 /* fan inlets: slots at the rear corner, grille on the side wall */
 {const f=new T.Group;M.add(f);for(let i=0;i<23;i++)f.add(at(rb(9.6,2.1,.3,.3,DEEP,.02),[330.8,100-i*3.2,-57.6],[1,0,-.06],Y,f));k.part('fanin1',f,{n:[1,0,-.35],zoom:6});
  const g=new T.Group;M.add(g);for(let i=0;i<8;i++){const y=79-i*3.9;for(const [a,b] of [[244.6,255],[lerp(i,[[0,232],[3,232.6],[5,236],[7,242]]),243.6]])if(b-a>2)g.add(at(rb(b-a,2.7,.3,.4,DEEP,.02),[(a+b)/2,y,-55.1],[0,0,-1],Y,g))}k.part('fanin2',g,{n:[.1,0,-1],zoom:6})}
 {const g=holed([[-11,-4,2],[-11,4,2],[11,4,2],[11,-4,2]],[[[-7.4,-1.6,1.4],[-7.4,1.6,1.4],[7.4,1.6,1.4],[7.4,-1.6,1.4]]],2.4,PLATE);k.part('strap',at(G([g],[rb(14.6,3,.1,1.4,DEEP,0)]),[245,103.6,-55],[0,0,-1]),{n:[0,.2,-1],zoom:6})}
 /* terminals on the side, the cover is an extra */
 {const sq=(o,x,y,z=zb+5)=>at(o,[x+5,y,z],[0,0,-1]),zc=zb+5;const pn=[[326,38.4],[326,60],[322,60],[322,74],[326,74],[326,112,3],[266,112,2],[266,38.4]];sq(plate(pn.map(([x,y,r])=>[-(x-296),y-75,r||.01]),.7,PLATE,.2),296,75);
  part('dcin',sq(G([k.ring(4.6,3.4,1.6,BLK)],[dot(3.4,.2)],[k.ring(1.9,1.2,1.2,BLK)],[k.cyl(.7,1.3,GOLD)]),304.2,101.6,zc-.7),{zoom:4});part('phones',sq(G([k.ring(4.2,3,1.4,SIL)],[jack(3),0,0,.2]),290.2,102.4,zc-.7),{zoom:4});
  part('sdi',sq(bnc(false,12),290.2,80.6,zc-.7),{zoom:4});part('tc',sq(bnc(false,12),290,53.8,zc-.7),{zoom:4});part('avout',sq(jack(3),309,81.6,zc-.7),{zoom:4});part('focir',sq(jack(3),309,67.2,zc-.7),{zoom:4});part('zoomss',sq(jack(2.3),308.4,53.8,zc-.7),{zoom:4});
  const l=(s,x,y,h=1.6)=>sq(tx(s,h),x,y,zc-.78);l('DC IN 12.0 V',304.2,95);l('AV OUT',308.6,87);l('SDI OUT',290.2,90.8);l('FOCUS\nIRIS',309,73.4,1.5);l('ZOOM\nS/S',308.4,60,1.5);l('CAM REMOTE',308.8,48,1.5);l('TC PRESET\nIN/OUT',290.2,65.4,1.5);sq(k.frame(13,27.4,.1,.25,1.4,W1),309,63.4,zc-.75);
  {const g=new T.Group;add(g,k.ring(1.1,.85,.08,W1));add(g,k.cyl(.4,.09,W1));for(const s of [-1,1]){const d=k.frame(1.6,1.6,.08,.22,.1,W1);d.rotation.z=PI/4;add(g,d,s*3.2);add(g,rect(1,.22,.08,W1),s*1.6);add(g,rect(.7,.2,.09,W1),s*3.2);if(s>0)add(g,rect(.2,.7,.09,W1),3.2)}sq(g,304.2,107.6,zc-.75)}
  {const g=G([k.ring(2,1.65,.08,W1)],[rect(4.2,1.8,.1,PLATE),0,-1.4],[rect(1,1.6,.1,W1),-1.9,-.8],[rect(1,1.6,.1,W1),1.9,-.8]);sq(g,283.4,105.4,zc-.75)}
  for(const [x,y] of [[297,88.6],[283,88.6],[297,74.4],[283,74.4],[282.8,45.4],[311.4,44]])sq(G([k.ring(1.8,1.3,.3,BLK)],[screw(1.3,DARK,.3)]),x,y,zc-.7);
  part('xlr2',sq(xlr(PI,PI/2),291,24.6,zb+1),{zoom:6});sq(tx('AUDIO\nINPUT 2',1.6),314.6,24.6,zb-.3)}
 /* covers of both terminal fields, closed */
 {const D=new T.Group;M.add(D);D.add(at(rb(34,76,3.4,2,BODY,1),[331.2,65.4,-36],X,Y,D));const p=rb(64,74.6,6,2,BODY,1);D.add(at(p,[301,75.4,zb+5],[0,0,-1],Y,D));D.add(at(rb(24,52,12,11.4,BODY,3.4),[298,65.4,zb+1.6],[0,0,-1],Y,D));for(const y of [104,57])D.add(at(rb(10,y>60?10:36,2,1,PLATE,.4),[274,y,zb-.6],[0,0,-1],Y,D));k.extra('covers',D)}
 /* top: USB HOST under its lid, cable holder, focal plane mark */
 top('usbhost',G([k.frame(31,19,1,1.2,2,PLATE)],[rb(28.6,16.6,.5,1.4,BODY,.1)],[rb(8,4,1.4,1.2,PLATE,.4),3,6.4,.2]),281,-31,117,{n:[0,1,-.12]});at(tx('USB HOST',1.5),[281,117.15,-43.4],Y,[0,0,-1]);
 {const g=new T.Group;M.add(g);const c=rc([[-46,117],[-48.4,121],[-48.4,126,2.4],[-37.4,127.6,3],[-33.6,121.4,2.6],[-29.4,125.6]],5),o=c.map((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/l*.75,-(b[0]-a[0])/l*.75]});const q=px([...c.map((p,i)=>[p[0]+o[i][0],p[1]+o[i][1]]),...c.map((p,i)=>[p[0]-o[i][0],p[1]-o[i][1]]).reverse()],304.8,318.2,BLK,.2),h=new T.Group;h.rotation.y=-PI/2;h.add(q);g.add(h);const e=k.cyl(1.7,13.4,BLK);e.rotation.y=PI/2;add(g,e,304.8,126.4,-29);g.add(at(rb(15,20,1.2,1.6,PLATE,.3),[311.4,117,-37],Y,[0,0,-1],g));k.part('cable',g,{n:[.25,.75,-1],zoom:6})}
 k.part('focal',at(G([k.ring(1.75,1.35,.1,W1)],[rect(.35,5.6,.12,W1)]),[219,113.4,-22.4],Y,[0,0,-1]),{n:Y,zoom:4});

 /* ================= underside ================= */
 {const dn=(o,x,z,y=0)=>at(o,[x,y,z],[0,-1,0],[0,0,1]);dn(rb(71,36,.7,3,PLATE,.2),214.6,2.4);const hole=(r,x)=>dn(G([k.ring(r+1.8,r,.6,SIL)],[k.ring(r,r-.5,.3,STEEL)],[k.cyl(r-.4,.12,DEEP)]),x,-1.2,-.7);const g=G();M.add(g);for(const [r,x] of [[4.4,189.4],[2.4,202.6],[3,216.4]])g.add(hole(r,x));k.part('tripod',g,{n:[0,-1,.3],zoom:7});
  dn(rb(62,24,.6,.8,DARK,.05),215,-29.6,-.1);for(const [x,z] of [[249,31],[274,-37.6]])dn(rb(26,7.4,1.6,3.6,RUB,.6),x,z,x>260?4.4:0);for(const [x,z] of [[182,28.6],[150,-38]])dn(G([k.ring(1.9,1.4,.2,PLATE)],[screw(1.4,SIL,.2)]),x,z,x<160?1:0)}
 return M};
