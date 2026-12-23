/* Intensity Shuttle case and connectors, and the breakout cable of the Intensity Pro 4K. Sizes in mm.
   Shuttle: outline and connector places from the drawing on the specification sheet (1283 px long), shape from its photo. */
const ISH_BUILD=m=>k=>{
 const T=THREE,M=.06,u=2.7434,s=M/u,b=BM(k,s),io=b.io(u),L=176,W=72.2,H=19.5,PT=3.2,R=5.2,root=k.group(null,0,0,0),mt=(c,o={})=>k.mat(c,{roughness:.6,metalness:.05,envMapIntensity:.4,...o}),
  dark=mt('#1b1e20',{roughness:.62}),white=mt('#dcdedf',{roughness:.45}),liner=mt('#cfd2d3',{roughness:.5,side:T.DoubleSide}),bk=mt('#08090a',{envMapIntensity:.08}),chrome=k.mat('#a9adae',{metalness:.9,roughness:.25,envMapIntensity:.7}),X=px=>(px/1283-.5)*L;
 dark.side=T.DoubleSide;
 /* lower case: rings from top to bottom, pulled in at the connector bays and pushed out around the computer port */
 const st=(a,z,t)=>{t=Math.min(1,Math.max(0,(t-a)/(z-a)));return t*t*(3-2*t)},ring=h=>{const e=h<2.4?0:h<18?(h-2.4)/15.6*9.8:9.8+(1-Math.sqrt(1-((h-18)/1.5)**2))*1.6;return{hl:L/2-e,hw:W/2-e}};
 const rows=[];for(const h of [0,.6,1.2,1.8,2.4,3.5,5,7,9,11,13,14.5,16,17,17.4,17.7,18,18.5,19,19.3,19.499]){const r=ring(h),e=[],hl=r.hl,hw=r.hw,add=(x,z)=>e.push([x,z]);
  const bay=(x,z)=>{const q=st(-70+h*.35,-65+h*.35,x)*(1-st(61,63.5,x));return Math.sign(z)*Math.min(Math.abs(z),W/2-9.1*q)};
  for(let i=0;i<=170;i++){const x=-(hl-R)+2*(hl-R)*i/170;add(x,bay(x,hw))}
  for(let i=1;i<9;i++){const t=Math.PI/2*(1-i/9);add(hl-R+Math.cos(t)*R,hw-R+Math.sin(t)*R)}
  for(let i=0;i<=80;i++){const z=(hw-R)*(1-2*i/80);let x=hl;if(h<17.6){const bw=11.4-h*.2,q=1-st(bw,bw+2.6,Math.abs(z));x=hl+Math.max(0,L/2-.9-hl)*q}add(x,z)}
  for(let i=1;i<9;i++){const t=-Math.PI/2*i/9;add(hl-R+Math.cos(t)*R,-(hw-R)+Math.sin(t)*R)}
  for(let i=0;i<=170;i++){const x=(hl-R)-2*(hl-R)*i/170;add(x,bay(x,-hw))}
  for(let i=1;i<9;i++){const t=-Math.PI/2-Math.PI/2*i/9;add(-(hl-R)+Math.cos(t)*R,-(hw-R)+Math.sin(t)*R)}
  for(let i=0;i<=20;i++)add(-hl,-(hw-R)+2*(hw-R)*i/20);
  for(let i=1;i<9;i++){const t=Math.PI-Math.PI/2*i/9;add(-(hl-R)+Math.cos(t)*R,hw-R+Math.sin(t)*R)}
  rows.push([h,e])}
 const pos=[],ix=[],n=rows[0][1].length;for(const [h,e] of rows)for(const [x,z] of e)pos.push(x*M,-h*M,z*M);
 for(let r=0;r<rows.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,c=r*n+(i+1)%n;ix.push(a,a+n,c,c,a+n,c+n)}
 const g0=new T.BufferGeometry;g0.setAttribute('position',new T.Float32BufferAttribute(pos,3));g0.setIndex(ix);g0.computeVertexNormals();
 const C=k.group(root,0,0,0);C.add(k.mesh(g0,dark));{const e=rows[rows.length-1][1],q=k.mesh(new T.ShapeGeometry(k.shape(e.map(([x,z])=>[x*M,z*M]))),dark);q.rotation.x=Math.PI/2;q.position.y=-H*M;C.add(q)}
 {const e=rows[0][1],q=k.mesh(new T.ShapeGeometry(k.shape(e.map(([x,z])=>[x*M,z*M]))),dark);q.rotation.x=Math.PI/2;q.position.y=-.02*M;C.add(q)}
 k.part('case',C,{zoom:9});
 /* white top plate */
 const top=k.group(root,0,0,0),pl=k.rbox(L*M,W*M,PT*M,R*M,white,.35*M);pl.rotation.x=-Math.PI/2;pl.position.y=PT/2*M;const box=new T.Box3().setFromObject(pl);pl.position.y+=(.1*M)-box.min.y;top.add(pl);k.part('top',top,{zoom:9});
 const TY=new T.Box3().setFromObject(pl).max.y,t=k.group(k.face(root,'top',0,0,0),0,0,TY+.04*M),lab=(x,px,y,h=1.35)=>k.put(t,k.text(x,{h:h*M,w:600,color:'#54595c'}),X(px)*M,y*M,0);
 for(const [d,y,q] of [['IN',-(495-263)/1283*L,[270,390,485,581,692,814,892,955,1020]],['OUT',(263-33)/1283*L,[270,393,485,579,697,808,894,958,1021]]])['HDMI ','Y ','Pb ','Pr ','S-VIDEO ','VIDEO ','L','AUDIO ','R'].forEach((x,i)=>lab(x.length>1?x+d:x,q[i],y));
 /* sign of the computer port */
 {const g=k.group(t,X(1232)*M,0,0),c=new T.MeshBasicMaterial({color:'#4b5053',side:T.DoubleSide});if(m.tb){const q=k.mesh(new T.ShapeGeometry(k.shape([[2.4,9],[-3.6,.4],[-.6,.4],[-2.6,-6.4],[-4.2,-5.6],[-3.6,-10],[.2,-7.8],[-1.2,-7.2],[3.8,2],[.6,2],[4.4,9]].map(p=>p.map(v=>v*.2*M)))),c);q.rotation.z=Math.PI/2;g.add(q)}
  else{g.rotation.z=Math.PI/2;const r=k.text('SS',{h:2*M,w:700,color:'#4b5053'});k.put(g,r,-2.6*M,0,0);const ln=(a,d,w=.3)=>{const o=k.mesh(new T.PlaneGeometry(Math.hypot(d[0]-a[0],d[1]-a[1])*M,w*M),c);o.rotation.z=Math.atan2(d[1]-a[1],d[0]-a[0]);k.put(g,o,(a[0]+d[0])/2*M,(a[1]+d[1])/2*M,0)};ln([-.8,0],[4,0]);ln([.6,0],[1.6,1.1]);ln([1.6,1.1],[2.6,1.1]);ln([1.2,0],[2,-1]);ln([2,-1],[2.9,-1]);k.put(g,k.mesh(new T.CircleGeometry(.5*M,16),c),-.6*M,0,0);k.put(g,k.mesh(new T.CircleGeometry(.38*M,14),c),2.8*M,1.1*M,0);k.put(g,k.box(.7*M,.7*M,.01*M,c),3*M,-1*M,0);k.put(g,k.mesh(new T.ShapeGeometry(k.shape([[4,-.55],[5,0],[4,.55]].map(p=>p.map(v=>v*M)))),c),0,0,0)}}
 /* connectors, the same on both long sides */
 const rca=c=>{const g=new T.Group;g.add(k.mesh(b.lathe([[5.6,-1],[5.6,1.4],[5.1,1.6]].map(p=>p.map(v=>v*u)),36),bk));g.add(k.mesh(b.lathe([[4.9,0],[4.9,1.6],[4.45,8],[4.3,8.7],[3.9,9],[3.45,8.8],[3.4,8.2]].map(p=>p.map(v=>v*u)),40),chrome));g.add(k.mesh(b.lathe([[3.42,8.2],[3.1,8.4],[1.8,8.4],[1.65,8.1],[1.65,3]].map(p=>p.map(v=>v*u)),36),mt(c,{roughness:.4})));k.put(g,k.mesh(new T.CircleGeometry(1.7*M,20),bk),0,0,3.1*M);return g},
  sv=()=>{const g=new T.Group;g.add(k.mesh(b.lathe([[6.7,-1],[6.7,6.2],[6.3,6.7],[5.1,6.7],[5,5.2]].map(p=>p.map(v=>v*u)),44),mt('#0e1011')));g.add(k.mesh(b.lathe([[5,5],[4.95,6.1],[4.65,6.1],[4.6,3]].map(p=>p.map(v=>v*u)),44),chrome));k.put(g,k.mesh(new T.CircleGeometry(4.65*M,36),mt('#121415')),0,0,4.4*M);const h=[];for(const [x,y] of [[-1.65,1.1],[1.65,1.1],[-2.35,-.9],[2.35,-.9]])h.push([new T.CircleGeometry(.5*M,14),x*M,y*M,4.45*M]);h.push([new T.PlaneGeometry(1.9*M,.8*M),0,-3.1*M,4.45*M]);g.add(b.merge(h,k.mat('#000000',{roughness:1,envMapIntensity:0})));return g};
 for(const [d,o] of [['left','in'],['right','out']]){const f=k.group(k.face(root,d,0,0,0),0,0,(W/2-9.1)*M),dir=o=='in'?1:-1;
  /* light lining that curves from the plate down behind the connectors */
  const cur=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI/2;cur.push([.12+8.5*(1-Math.sin(a)),-.1-8*(1-Math.cos(a))])}const lp=[],li=[];cur.forEach(([z,y],r)=>{const x0=-66.5-y*.45+.4,x1=61.4;for(const x of [x0,x1])lp.push(dir*x*M,y*M,z*M);if(r)li.push(2*r-2,2*r-1,2*r,2*r-1,2*r+1,2*r)});const lg=new T.BufferGeometry;lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));lg.setIndex(li);lg.computeVertexNormals();f.add(k.mesh(lg,liner));
  const put=(i,x,y,q,p={})=>{const w=k.group(f,dir*x*M,y*M,.05*M);w.add(q);k.part(i+o,q,{zoom:3.2,...p})},hump=x=>{const q=k.mesh(new T.CylinderGeometry(6.3*M,6.3*M,2.4*M,30,1,true,-Math.PI/2,Math.PI),liner);q.rotation.x=Math.PI/2;q.rotation.order='XYZ';k.put(f,q,dir*x*M,-8.2*M,1.3*M)};
  put('hdmi',X(270),-8.6,(()=>{const g=new T.Group,q=io.hdmi();q.position.z=.2*M;g.add(q);return g})());
  [['y',X(390),'#04522a'],['pb',X(485),'#0a1f86'],['pr',X(580),'#960610'],['v',X(811),'#c9ae00'],['al',37.3,'#c9cbcb'],['ar',X(1020),'#960610']].forEach(([i,x,c])=>{put(i,x,-8.2,rca(c))});put('sv',X(694),-8.4,sv())}
 /* computer port on the right end */
 {const f=k.group(k.face(root,'rear',0,0,0),0,0,(L/2-.9)*M),g=new T.Group;if(m.tb){k.put(g,b.tbolt(),0,0,.05*M);k.put(f,g,0,-9.4*M,0)}
  else{const sh=k.mat('#b9bcbc',{metalness:.75,roughness:.3,envMapIntensity:.7}),bx=(w,h,d,c,x,y,z)=>k.put(g,k.box(w*M,h*M,d*M,c),x*M,y*M,z*M);bx(11.6,14.2,.3,bk,0,0,.05);const o=k.shape([[-5.2,-6.5],[5.2,-6.5],[5.2,6.5],[-5.2,6.5]].map(p=>p.map(v=>v*M))),h=new T.Path;[[-4.2,-5.2],[4.2,-5.2],[4.2,1.1],[3.3,1.9],[3.3,5.4],[-3.3,5.4],[-3.3,1.9],[-4.2,1.1]].forEach(([x,y],i)=>i?h.lineTo(x*M,y*M):h.moveTo(x*M,y*M));h.closePath();o.holes.push(h);k.put(g,k.mesh(new T.ExtrudeGeometry(o,{depth:.5*M,bevelEnabled:false}),sh),0,0,.2*M);bx(5.4,3.2,.25,mt('#1c1f21'),0,-2,.3);bx(4.6,1.3,.25,mt('#1c1f21'),0,3.4,.3);k.put(f,g,0,-9.3*M,0)}k.part('port',g,{zoom:3.4})}
};
/* breakout cable, shown when the switch is on: plug in the card, eleven sockets in the order of Blackmagic's picture */
const ICAB=({k,b,mm,mid,zF,pf})=>{const T=THREE,G=k.group(null,0,0,0),f=k.group(k.face(G,'left',0,0,zF),0,0,0),pc=(c,o={})=>k.mat(c,{roughness:.6,metalness:0,envMapIntensity:.35,...o}),bk=pc('#121314'),bk2=pc('#1b1d1e'),ch=k.mat('#d3d6d7',{metalness:.85,roughness:.22,envMapIntensity:.9}),cy=28,h=8,u=2.744,s=mm/u,V=(y,z,e=0)=>new T.Vector3((y-mid)*mm,(h+e)*mm,z*mm);
 const pg=k.group(f,...pf(cy,h),0),bx=(w,H,d,c,x,z,r=1.2)=>{const q=k.rbox(w*mm,H*mm,d*mm,r*mm,c,.3*mm);k.put(pg,q,x*mm,0,z*mm);return q};
 bx(40,13,24,bk2,0,19,2);bx(23,12.4,16,bk2,0,38,2);bx(20,.6,9,bk,0,36);pg.children[2].position.y=6.3*mm;for(let i=0;i<4;i++)bx(20.5-i*.4,11.4-i*.5,2.2,bk,0,47.4+i*3.2,1.5);bx(17,9.6,13,bk,0,52,2);for(const e of [-1,1]){const q=k.mesh(new T.CylinderGeometry(2.6*mm,3.4*mm,22*mm,18),bk);q.rotation.x=Math.PI/2;k.put(pg,q,e*16.7*mm,0,41*mm);const w=k.cyl(1.2*mm,8*mm,ch);k.put(pg,w,e*16.7*mm,0,4*mm)}
 k.part('cplug',pg,{zoom:9,el:.6,az:.5});
 const row=148,cs=['r','g','b','r','g','b','r','w','r','w','k'],col={r:'#a00b12',g:'#0a6420',b:'#0b2188',w:'#d6d7d6',k:'#131415'},grp={cvin:[0,1,2],cvout:[3,4,5],cain:[6,7],caout:[8,9],cspdif:[10]};
 for(const id in grp){const g=k.group(f,0,0,0);for(const i of grp[id]){const c=pc(col[cs[i]],{roughness:.45}),y=-7+i*15.7,e=(i%3-1)*3,q=k.group(g,(y-mid)*mm,h*mm,row*mm),Z=(v)=>v*u,lt=(p,mat)=>q.add(k.mesh(b.lathe(p.map(a=>a.map(Z)),28),mat));
   lt([[3.2,0],[3.6,.3],[3.9,12],[5.6,16],[5.8,19],[5.8,32],[4.2,32]],c);for(let j=0;j<5;j++)lt([[3.72+j*.05,1.6+j*2.1],[3.78+j*.05,1.6+j*2.1],[3.78+j*.05,2.3+j*2.1],[3.72+j*.05,2.3+j*2.1]],bk);for(const a of [1,-1])for(let j=0;j<7;j++){const w=k.box(4.2*mm,.35*mm,.7*mm,c);k.put(q,w,0,a*5.85*mm,(20.6+j*1.5)*mm)}
   lt([[4.15,31.8],[4.15,40],[3.8,40.3],[3.4,40]],ch);lt([[3.4,39.9],[1.8,39.9],[1.7,35]],c);const d=k.mesh(new T.CircleGeometry(1.75*mm,18),k.mat('#000000',{roughness:1,envMapIntensity:0}));k.put(q,d,0,0,35.1*mm);
   const x0=cy+(i-5)*.95,cv=new T.CatmullRomCurve3([V(x0,56,e*.7),V(x0,72,e*.8),V(x0+(y-x0)*.12,90,e*.9),V(x0+(y-x0)*.62,116,e*.8),V(y-(y-x0)*.05,136,0),V(y,row+1,0)]);g.add(k.mesh(new T.TubeGeometry(cv,48,1.65*mm,10),bk))}
  k.part(id,g,{zoom:id=='cspdif'?8:12,el:.7,az:.2,at:[(-7+(grp[id][0]+grp[id].at(-1))/2*15.7-mid)*mm,h*mm,(row+20)*mm]})}
 k.extra('cable',G)};
INT.find(m=>m.id=='pro-4k').addon=ICAB;
