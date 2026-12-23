/* 3D model of the JVC KM-IP6000 and KM-IP4100. Scale: 1 unit = 30 mm. Size 430 x 88.1 x 457.2 mm from JVC's product page.
   Front positions measured in JVC's front photo: 1 pixel = 0.4127 mm, centre line at pixel 594, lower edge at pixel 212. */
const U=1/30,FX=p=>(p-594)*.4127,FY=p=>(212.5-p)*.4127;
function buildIp(k,id){
 const T=k.T,PI=Math.PI,M=(c,r=.5,e=.5,m=0)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:m});
 const plateM=M('#0d0e10',.5,.5,.25),blk=M('#050606',.7,.25),ear=M('#17191b',.62,.45),grip=M('#1c1e20',.72,.4),steel=M('#626668',.6,.55,.35),steel2=M('#666a6c',.62,.55,.35),edge=M('#d5d3cc',.35,1,.8),scr=M('#d9dbd9',.3,1,.75),hexM=M('#5b6062',.45,.8,.5),W='#eceeee';
 const root=k.group(null,0,0,228.6*U),put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const F=new T.Group;root.add(F);F.position.y=-44.05*U;const on=(o,x=0,y=0,z=0)=>put(F,o,x,y,z),P=(i,o,x)=>k.part(i,o,x),TX=(g,s,x,y,h,z=.06,w)=>put(g,k.text(s,{h:h*U,color:W,w:w||600}),x,y,z);
 const pts=a=>a.map(([x,y])=>new T.Vector2(x*U,y*U));

 /* ---------- openings of the front plate, in photo pixels (left half) ---------- */
 const L=[[[120,35],[260,35],[288,64.5],[120,64.5]],[[120,81.5],[338,81.5],[294,35],[360,35],[431,106],[360,177.5],[294,177.5],[338,130.5],[120,130.5]],[[120,148],[288,148],[260,177.5],[120,177.5]]];
 const R=L.map(a=>a.map(([x,y])=>[1188-x,y]).reverse()),V=[L,R].map(s=>s.map(a=>a.map(([x,y])=>[FX(x),FY(y)])));

 /* ---------- front plate ---------- */
 {const g=new T.Group,W2=215,s=new T.Shape(pts([[-W2,1.2],[-W2+1.2,0],[W2-1.2,0],[W2,1.2],[W2,86.9],[W2-1.2,88.1],[-W2+1.2,88.1],[-W2,86.9]]));for(const v of V.flat())s.holes.push(new T.Path(pts(v)));
  s.holes.push(new T.Path(pts([[FX(503.5),FY(182.5)],[FX(534),FY(182.5)],[FX(534),FY(169)],[FX(503.5),FY(169)]])),new T.Path(pts([[FX(559),FY(182.5)],[FX(590),FY(182.5)],[FX(590),FY(169)],[FX(559),FY(169)]])));
  put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:3*U,bevelEnabled:false}),plateM),0,0,-3);
  const line=(a,m=edge,r=.38)=>{for(let i=0;i<a.length;i++){const p=a[i],q=a[(i+1)%a.length],d=Math.hypot(q[0]-p[0],q[1]-p[1]),c=cyl(r,d,m,{seg:8}),o=new T.Group;o.add(c);c.rotation.y=PI/2;o.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);put(g,o,p[0],p[1],-.12);put(g,k.mesh(new T.SphereGeometry(r*U,8,6),m),p[0],p[1],-.12)}};
  for(const v of V.flat())line(v);line([[-W2+.3,.3],[W2-.3,.3],[W2-.3,87.8],[-W2+.3,87.8]],edge,.3);
  TX(g,'CONNECTED CAM',0,FY(59),7);TX(g,'STUDIO',0,FY(86),7);put(g,box((714-472)*.4127,.7,.12,M('#a8070d',.6,.2)),0,FY(106),.04);TX(g,'LIVE PRODUCTION SUITE',0,FY(124),4.2);
  on(g);P('front',g,{at:[0,FY(40)*U,.1*U],n:[0,0,1],zoom:15})}

 /* ---------- honeycomb ---------- */
 {const r=3.1,cw=4.65,rh=5.37,rr=2.72;V.forEach((side,si)=>{const g=new T.Group,x0=si?FX(757):FX(118),x1=si?FX(1070):FX(431),y0=FY(180),y1=FY(33),s=new T.Shape(pts([[x0-1,y0-1],[x1+1,y0-1],[x1+1,y1+1],[x0-1,y1+1]]));let c=0;for(let x=x0+r;x<x1-r+1;x+=cw,c++)for(let y=y0+rh/2+(c%2?rh/2:0);y<y1-rh/2+1;y+=rh){const h=[];for(let i=0;i<6;i++)h.push([x+rr*Math.cos(i*PI/3),y+rr*Math.sin(i*PI/3)]);s.holes.push(new T.Path(pts(h)))}
  put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:1.2*U,bevelEnabled:false}),hexM),0,0,-5.2);put(g,box(x1-x0+4,y1-y0+4,.6,blk),(x0+x1)/2,(y0+y1)/2,-13);for(const [a,b,w,h] of [[(x0+x1)/2,y0-2,x1-x0+4,.8],[(x0+x1)/2,y1+2,x1-x0+4,.8],[x0-2,(y0+y1)/2,.8,y1-y0+4],[x1+2,(y0+y1)/2,.8,y1-y0+4]])put(g,box(w,h,8.8,blk),a,b,-8);
  on(g);P('vents',g,{at:[(si?FX(870):FX(318))*U,FY(106)*U,-3*U],n:[0,0,1],zoom:8})})}

 /* ---------- screws ---------- */
 for(const [x,y] of [[94.5,19.5],[1094,19],[95,199.5],[1092.5,199.5],[494,20],[688,20],[494,200],[688,200]]){const g=new T.Group;g.add(cyl(3.7,.7,scr,{top:3.4}));put(g,ring(3.5,2.6,.12,M('#b9bbb8',.4,1,.7)),0,0,.68);put(g,cyl(2.1,.12,M('#8f9291',.4,.9,.7)),0,0,.7);const h=k.mesh(new T.CylinderGeometry(1.15*U,1.15*U,.14*U,6),blk);h.rotation.x=PI/2;put(g,h,0,0,.8);on(g,FX(x),FY(y));P('screws',g,{zoom:5})}

 /* ---------- USB ---------- */
 for(const x of [518.7,574.5]){const g=new T.Group,w=12.4,h=5.4,met=M('#c9ccca',.3,1,.8);put(g,box(w,h,.4,blk),0,0,-9.4);for(const [a,b,c,d] of [[0,h/2-.15,w,.3],[0,-h/2+.15,w,.3],[-w/2+.15,0,.3,h],[w/2-.15,0,.3,h]])put(g,box(c,d,9.4,met),a,b,-4.7);put(g,box(10.6,1.9,8.4,M('#0f3a86',.5,.4)),0,1,-5);for(let i=0;i<4;i++)put(g,box(1,.14,6.6,M('#d9c27a',.3,1,.8)),-3.75+i*2.5,-.02,-4.4);for(let i=0;i<5;i++)put(g,box(.6,.14,1.6,M('#d9c27a',.3,1,.8)),-4+i*2,-.02,-8.2);for(const s of [-1,1])put(g,box(1.6,.25,3,met),s*2.6,-h/2+.4,-3);
  /* USB sign */
  const u=new T.Group,wh=M(W,.7,.3),bar=(x0,y0,x1,y1,t=.32)=>{const b=box(Math.hypot(x1-x0,y1-y0),t,.06,wh);b.rotation.z=Math.atan2(y1-y0,x1-x0);put(u,b,(x0+x1)/2,(y0+y1)/2,.03)};bar(-2.4,0,2.3,0);put(u,cyl(.62,.06,wh),-2.6,0,0);bar(-1.4,0,-.5,.9);bar(-.5,.9,.6,.9);put(u,cyl(.36,.06,wh),.7,.9,0);bar(-.7,0,.1,-.9);bar(.1,-.9,1,-.9);put(u,box(.66,.66,.06,wh),1.2,-.9,.03);put(u,k.mesh(new T.ShapeGeometry(new T.Shape(pts([[2.2,.55],[3.3,0],[2.2,-.55]]))),wh),0,0,.06);put(g,u,0,FY(189.5)-FY(175.8),0);on(g,FX(x),FY(175.8));P('usb',g,{zoom:4.5,at:[0,2*U,0],n:[0,0,1]})}

 /* ---------- reset, lamps, power ---------- */
 const wh=M(W,.7,.3),ico=(g,k2)=>{const y=FY(189.7)-FY(176.4),u=new T.Group;put(g,u,0,y,.02);const b=(x,y,w,h,m=wh,z=0)=>put(u,box(w,h,.05,m),x,y,z+.025),c=(x,y,r,m=wh,z=0)=>put(u,cyl(r,.05,m),x,y,z),arc=(ro,ri,a0,a1)=>{const s=new T.Shape;s.absarc(0,0,ro*U,a0,a1,false);s.absarc(0,0,ri*U,a1,a0,true);u.add(k.mesh(new T.ShapeGeometry(s,24),wh))};
  if(k2=='c'){arc(1.45,.95,PI*.28,PI*1.72);put(u,k.mesh(new T.ShapeGeometry(new T.Shape(pts([[.5,1.5],[1.7,1.3],[1.2,.3]]))),wh),0,0,0)}
  if(k2=='disk'){b(0,0,2.8,2.5);const e=k.mesh(new T.CircleGeometry(1.4*U,24),wh);e.scale.y=.45;put(u,e,0,1.25,.05);const f=e.clone();put(u,f,0,-1.25,.05);const q=k.mesh(new T.RingGeometry(1*U,1.2*U,24),plateM);q.scale.y=.35;put(u,q,0,1.2,.08);b(0,-.35,1.5,1.4,plateM,.05)}
  if(k2=='lamp'){c(0,.1,1.1);c(0,.15,.62,plateM,.06);b(0,-1.25,.9,.8);for(let i=0;i<7;i++){const a=-.35+i*(PI+.7)/6,q=box(.55,.4,.05,wh);q.rotation.z=a;put(u,q,1.45*Math.cos(a),.1+1.45*Math.sin(a),.025)}}
  if(k2[0]=='n'){b(0,1,1.3,1);b(-.95,-.9,1.3,1);b(.95,-.9,1.3,1);b(0,.2,.18,.8);b(0,-.1,2,.18);b(-.95,-.3,.18,.4);b(.95,-.3,.18,.4);TX(u,k2[1],1.25,1.15,1.1,.06)}
  if(k2=='p'){arc(1.35,.9,PI*.68,PI*2.32);b(0,1,.42,1.5)}};
 {const g=new T.Group;put(g,ring(1.25,.8,.12,M('#0c0d0e',.7,.3)),0,0,0);put(g,cyl(.85,.2,'#000000'),0,0,-.1);ico(g,'c');on(g,FX(605.6),FY(175.6));P('reset',g,{zoom:3.6})}
 for(const [id2,x,col,i2] of [['ldisk',622.6,'#b8a21a','disk'],['lpower',635.7,'#f2f4ee','lamp'],['lan',648.5,'#3f9a2c','n1'],['lan',661.7,'#3f9a2c','n2']]){const g=new T.Group;g.add(ring(1.75,1.42,.25,blk));const c=k.mesh(new T.SphereGeometry(1.42*U,22,16),k.mat(col,{roughness:.25,envMapIntensity:.9,emissive:col,emissiveIntensity:.25}));c.scale.z=.7;put(g,c,0,0,.15);ico(g,i2);on(g,FX(x),FY(176.4));P(id2,g,{zoom:3.6})}
 {const g=new T.Group;put(g,ring(2.6,2.15,.15,blk),0,0,0);put(g,cyl(2.12,.9,M('#33373a',.55,.5),{top:2}),0,0,0);ico(g,'p');on(g,FX(679.2),FY(175.6));P('power',g,{press:1,zoom:3.6})}

 /* ---------- rack ears and handles ---------- */
 for(const s of [-1,1]){const e=new T.Group,sh=new T.Shape(pts([[213,1.5],[243,1.5],[243,86.6],[213,86.6]].map(([x,y])=>[x*s,y])));for(const y of [FY(38),FY(175)]){const p=new T.Path,r=3.1*U,a=2.4*U,cx=s*(594-49)*.4127*U;p.absarc(cx+a,y*U,r,-PI/2,PI/2,false);p.absarc(cx-a,y*U,r,PI/2,PI*1.5,false);sh.holes.push(p);const q=new T.Path;q.absarc(s*217.8*U,(y+(y>44?-7:7))*U,1.5*U,0,PI*2);sh.holes.push(q)}
  put(e,k.mesh(new T.ExtrudeGeometry(sh,{depth:2.5*U,bevelEnabled:false,curveSegments:14}),ear),0,0,-5.6);put(e,box(2.2,60.5,36,ear),s*215.9,FY(106.5),-23);on(e);P('ears',e,{at:[s*224*U,44*U,-3*U],n:[0,.1,1],zoom:7});
  const h=new T.Group,o=[[0,.4],[0,87.7],[31,87.7],[39,79.5],[39,8.6],[31,.4]],i=[[0,15.5],[17,15.5],[23,21.5],[23,66.6],[17,72.6],[0,72.6]],sp=new T.Shape([...o.slice(0,2),...o.slice(2)].map(([z,y])=>new T.Vector2(z*U,y*U)));sp.holes.push(new T.Path(i.map(([z,y])=>new T.Vector2((z+1.2)*U,y*U))));
  const m=k.mesh(new T.ExtrudeGeometry(sp,{depth:13.4*U,bevelEnabled:true,bevelSize:.9*U,bevelThickness:.9*U,bevelOffset:-.9*U,bevelSegments:2}),grip);m.rotation.y=-PI/2;put(h,m,s*235.5+6.7,0,-3);
  for(const y of [FY(94),FY(120)]){put(h,box(15.4,.5,.3,blk),s*235.5,y,36.05);put(h,box(.3,.5,20,blk),s*235.5+7.7,y,26);put(h,box(.3,.5,20,blk),s*235.5-7.7,y,26)}
  on(h);P('handles',h,{at:[s*235.5*U,44*U,37*U],n:[s*.3,.1,1],zoom:8})}

 /* ---------- case ---------- */
 const D=457.2,B0=-3,B1=-D+3;
 {const g=new T.Group;put(g,box(424,84,1,steel2),0,43,B1);put(g,box(424,1,D-8,steel2),0,1.2,(B0+B1)/2);on(g);P('rear',g,{at:[0,44*U,B1*U-.02],n:[0,0,-1],zoom:16})}
 {const hole=[],q=[[80,347],[318,468],[318,709],[82,452]],sol=(()=>{const A=[],S=[[1,1],[0,1],[0,0],[1,0]];q.forEach(([X,Y],i)=>{const [u,v]=S[i];A.push([X,Y,1,0,0,0,-u*X,-u*Y,u],[0,0,0,X,Y,1,-v*X,-v*Y,v])});for(let c=0;c<8;c++){let p=c;for(let r=c;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];for(let r=0;r<8;r++)if(r!=c){const f=A[r][c]/A[c][c];for(let j=c;j<9;j++)A[r][j]-=f*A[c][j]}}return A.map((r,i)=>r[8]/r[i])})();
  for(const [X,Y,r] of [[128,407,1.6],[175,422,1.9],[180,437,1.9],[205,414,1.9],[198,457,2.1],[172,518,1.9],[203,490,2.1],[206,515,1.9],[116,415,1.5],[124,430,1.5]]){const w=sol[6]*X+sol[7]*Y+1;hole.push([(sol[0]*X+sol[1]*Y+sol[2])/w,(sol[3]*X+sol[4]*Y+sol[5])/w,r])}
  for(const s of [-1,1]){const g=new T.Group;put(g,box(1,84,D-8,steel2),s*212.4,43,(B0+B1)/2);for(const [u,v,r] of hole){const c=cyl(r,.12,blk);c.rotation.y=s*PI/2;put(g,c,s*212.9,Math.min(74,Math.max(5,v*84)),-u*D)}on(g);P('side',g,{at:[s*213*U,40*U,-250*U],n:[s,0,0],zoom:16})}}
 {const g=new T.Group,c=(w,h,d,x,y,z)=>put(g,box(w,h,d,steel),x,y,z);c(429,1.2,D-4.5,0,87.3,-3.2-(D-4.5)/2);for(const s of [-1,1])c(1.2,10,D-4.5,s*213.9,82.3,-3.2-(D-4.5)/2);c(429,10,1.2,0,82.3,-D+2);
  for(const s of [-1,1]){const x=s*178,z=-.4675*D,dk=M('#4f5355',.6,.6,.35);put(g,box(30,.1,22,dk),x,87.92,z);put(g,box(22,.12,15,M('#5d6163',.55,.6,.35)),x,87.95,z-1);for(const [a,b,w,d] of [[0,11,30,.6],[0,-11,30,.6],[-15,0,.6,22],[15,0,.6,22]])put(g,box(w,.25,d,M('#8d9193',.4,.9,.5)),x+a,87.98,z+b)}
  on(g);P('cover',g,{at:[-70*U,88*U,-150*U],n:[0,1,0],zoom:18})}
}
