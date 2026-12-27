/* Panasonic AG-HCK10G, 3D model. Scale: 1 unit = 13 mm, built in millimetres.
   Measured on the maker's AG-HMR10 brochure (page 13 of the print, page 6 of the file: photos from the side, below and behind, with sizes), on the photo on its page 10,
   and for the other side on the drawing on page E-8 of the operating instructions.
   z towards the front of the lens, y up from the bottom, +x is the side with the three slots (left when you stand behind the camera). */
window.HCK10_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,GOLD,skin,rc,plate,rb,rect,holed,G,tx,lz,tube}=t,PI=Math.PI,W='#dfe3e3';
 const BODY=rough('#15171a','body',{roughness:.55,metalness:.12,envMapIntensity:.4}),BAR=rough('#121416','barrel',{roughness:.5,metalness:.15,envMapIntensity:.4}),IN=mt('#060708',{roughness:.85,envMapIntensity:.2}),HOLE=mt('#020202',{roughness:1,envMapIntensity:0}),LINE=mt('#030404',{roughness:.9,envMapIntensity:.1}),RING=mt('#1a1b20',{roughness:.22,metalness:.7,envMapIntensity:.8}),CHR=mt('#6d7072',{metalness:.85,roughness:.3}),STL=mt('#7b7d7c',{metalness:.8,roughness:.35}),RUB=mt('#101214',{roughness:.9,envMapIntensity:.25});
 const M=new T.Group;M.scale.setScalar(1/13);M.position.y=-28/13;k.scene.add(M);const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),part=(id,o,p)=>k.part(id,o,p),mix=(a,b,u)=>a+(b-a)*u,A0=30.4,R=26.6;
 const at=(L,v)=>{let i=1;while(i<L.length-1&&v>L[i][0])i++;const [a,x]=L[i-1],[b,y]=L[i];let u=Math.max(0,Math.min(1,(v-a)/(b-a)));u=u*u*(3-2*u);return mix(x,y,u)};

 /* ---- body: slices from the seam to the rear ---- */
 const W0=z=>at([[-61.9,24.9],[-51,25.4],[-42,24.9],[23.5,24.9],[31.5,26.6],[42.7,26.6]],z),LOW=24.7,RB=3;
 /* outline of one slice: from the middle of the bottom, up over the +x side and back; d = how far the edge is drawn in */
 const half=(z,d)=>{const w=W0(z)-d,r=R-d,b=d,lo=Math.min(LOW-d,w),p=[];for(let i=0;i<=5;i++)p.push([(lo-RB)*i/5,b]);for(let i=1;i<=6;i++){const a=PI/2*i/6;p.push([lo-RB+RB*Math.sin(a),b+RB-RB*Math.cos(a)])}
  const x=y=>{const q=r*r-(y-A0)**2,c=q>0?Math.sqrt(q):0;return y<A0?Math.max(lo,Math.min(w,c)):Math.min(w,c)};for(let i=1;i<=26;i++){const y=mix(b+RB,A0+9.4,i/26);p.push([x(y),y])}const y1=A0+9.4,x1=x(y1);for(let i=1;i<=24;i++){const a0=Math.atan2(9.4,Math.sqrt(Math.max(.01,r*r-9.4*9.4))),a=mix(a0,PI/2,i/24);p.push([Math.min(w,r*Math.cos(a)),A0+r*Math.sin(a)])}return p};
 const ring=(z,d)=>{const h=half(z,d);return h.concat(h.slice(1,-1).reverse().map(([x,y])=>[-x,y]))},lean=(z,y)=>Math.max(0,Math.min(1,(-40-z)/21))*2.4*Math.max(0,38-y)/38,p3=(z,d)=>ring(z,d).map(([x,y])=>[x,y,z+lean(z,y)]);
 const S=[];for(let z=40.9;z>=-52;z-=2.9)S.push([z,0]);for(let i=0;i<=9;i++){const a=PI/2*i/9;S.push([-52.6-8.9*Math.sin(a),8.9*(1-Math.cos(a))])}
 put(skin(S.map(([z,d])=>p3(z,d)),BODY,{ring:true,lim:.75}));{const e=S.at(-1),s=k.mesh(new T.ShapeGeometry(k.shape(ring(...e))),BODY);const q=s.geometry.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,e[0]+lean(e[0],q.getY(i)));s.material=s.material.clone();s.material.side=T.DoubleSide;s.geometry.computeVertexNormals();put(s)}
 /* foot below the barrel, a little further forward than the upper seam */
 const foot=ring(41,0).filter(([x,y])=>y<=17.5);{const F=[...foot].sort((a,b)=>Math.atan2(b[0],20-b[1])-Math.atan2(a[0],20-a[1])).map(p=>p);put(k.ext(k.shape(F),1.9,BODY,.35),0,0,40.8);put(k.ext(k.shape(F.map(([x,y])=>[x*1.003,y+(y<1?-.05:0)])),.25,LINE,0),0,0,40.7)}
 /* seam and the line down the middle */
 const on=(d,z)=>half(z,d).filter(([x,y])=>y>=17.5);{const h=on(-.03,40.9);put(tube([...h,...h.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,40.9]),.2,LINE,.05,200))}
 put(tube([[0,57.02,21.4],[0,57.02,-50]],.1,LINE,.1,8));{const L=[];for(const [z,d] of S.slice(-10))L.push([0,A0+R-d+.02,z-.02]);L.push([0,46,-61.6]);put(tube(L,.1,LINE,.2,40));const L2=[[0,26,0],[0,14,0],[0,9.3,0]].map(([x,y])=>[x,y,-61.55+lean(-61.5,y)]);for(const [z,d] of S.slice(-10).reverse())L2.push([0,d-.02,z+lean(z,d)-.02]);L2.push([0,-.02,-21]);put(tube(L2,.1,LINE,.1,60));put(tube([[0,-.02,15.6],[0,-.02,42]],.1,LINE,.1,6))}

 /* ---- barrel, hood and lens ---- */
 const L=new T.Group;L.position.set(0,A0,0);M.add(L);const l=(o,x=0,y=0,z=0)=>k.put(L,o,x,y,z);
 l(lz([[26.62,40.9],[26.2,48],[25.75,54.6],[25.4,55.1],[24.3,55.2]],BAR));
 const hood=G([lz([[24.2,55.1],[24.9,55.3],[25,57],[24.95,59.6],[24.6,60.9],[23.8,61.7],[23.1,61.9],[22.6,61.5],[22.4,60.4],[22.4,58.4]],RING)]);for(const z of [55.45,55.9])k.put(hood,k.ring(25.12,24.8,.18,LINE),0,0,z);
 {const n=150,I=new T.InstancedMesh(new T.BoxGeometry(.5,.42,1.5),RING,n),m=new T.Matrix4,q=new T.Quaternion,e=new T.Euler;for(let i=0;i<n;i++){const a=i/n*2*PI;q.setFromEuler(e.set(0,0,a));m.compose(new T.Vector3(25*Math.cos(a),25*Math.sin(a),59),q,new T.Vector3(1,1,1));I.setMatrixAt(i,m)}hood.add(I)}
 const circ=(r,n=72)=>Array.from({length:n},(_,i)=>[r*Math.cos(i/n*2*PI),r*Math.sin(i/n*2*PI)]),win=(a,b,c)=>[[-a+c,b,.6],[a-c,b,.6],[a,b-c*1.1,1.5],[a,-b+c*1.1,1.5],[a-c,-b,.6],[-a+c,-b,.6],[-a,-b+c*1.1,1.5],[-a,b-c*1.1,1.5]];
 k.put(hood,holed(circ(22.6),[win(18.6,11.6,3)],1,BAR),0,0,57.8);
 {const f=(a,b)=>rc(win(a,b,3)),st=[[18.6,11.6,58.2],[16.4,9.8,52.5],[16.2,9.6,52.4],[14.8,9.2,47]];k.put(hood,skin(st.map(([a,b,z])=>f(a,b).map(([x,y])=>[x,y,z])),IN,{ring:true,lim:.8}))}
 const lt=(s,y,h)=>k.put(hood,tx(s,h,{color:W}),0,y,58.95);lt('12 x OPTICAL ZOOM  ø43mm',-14.1,1.85);lt('f=4.0 - 48.0mm  1:1.8 - 2.8',-16.3,1.85);
 part('hood',l(hood),{n:[0,0,1],zoom:8,at:[0,20,61]});
 {const g=mt('#101319',{roughness:.05,metalness:.3,transparent:true,opacity:.4,envMapIntensity:1.3}),gl=lz([[14.6,43.6],[12,45.2],[8,46.7],[4,47.5],[.001,47.8]],g),b=G([lz([[17.5,46.9],[16.4,46.6],[15.2,45],[14.6,43.5]],mt('#4b4d50',{metalness:.6,roughness:.4}))],[lz([[14.6,43.4],[12.8,40],[11.5,39.6],[11,36.5],[8.6,35.8],[8.4,33],[6,32.6],[5.8,30],[.001,29.8]],IN)],[k.ring(9.4,8.6,.3,mt('#2a2d31',{metalness:.5,roughness:.4})),0,0,36.6],[k.cyl(5.6,.2,mt('#0c1420',{roughness:.08,metalness:.5,envMapIntensity:1.2})),0,0,30.4],[gl]);part('lens',l(b),{n:[0,0,1],zoom:7,at:[0,0,48]})}

 /* ---- microphone on top ---- */
 {const g=new T.Group,arc=(r,a)=>[r*Math.sin(a),r*Math.cos(a)],am=Math.asin(13.2/26.6),z0=39.6,z1=22.2,row=(z,e)=>Array.from({length:25},(_,i)=>{const a=mix(-am+e/26.6,am-e/26.6,i/24),[x,y]=arc(27.1,a);return [x,y,z]});const rows=[row(z0,0),row(26,0)];for(let i=0;i<=5;i++){const a=PI/2*i/5;rows.push(row(z1+3.4-3.4*Math.sin(a),3.4*(1-Math.cos(a))))}
  g.add(skin(rows,BODY,{flip:true}));const edge=[];for(let i=0;i<25;i++){const [x,y]=arc(26.85,mix(-am,am,i/24));edge.push([x,y,z0+.05])}for(const r of rows.slice(1))edge.push([r.at(-1)[0]*.993,r.at(-1)[1]*.993,r.at(-1)[2]]);for(const p of rows.at(-1).slice().reverse())edge.push([p[0]*.993,p[1]*.993,p[2]]);for(const r of rows.slice(1).reverse())edge.push([r[0][0]*.993,r[0][1]*.993,r[0][2]]);edge.push(edge[0]);g.add(tube(edge,.22,LINE,.02,260));
  /* two fields of small holes */
  const P=[];for(const q of [-1,1])for(let i=0;i<9;i++)for(let j=0;j<11;j++)P.push([q*(1.7+i*.95),38.3-j*.95]);const I=new T.InstancedMesh(new T.CircleGeometry(.33,10),HOLE,P.length),m=new T.Matrix4,q=new T.Quaternion,e=new T.Euler(0,0,0,'ZXY');P.forEach(([s,z],i)=>{const a=s/27.1,[x,y]=arc(27.14,a);e.set(-PI/2,0,-a,'ZXY');q.setFromEuler(e);m.compose(new T.Vector3(x,y,z),q,new T.Vector3(1,1,1));I.setMatrixAt(i,m)});g.add(I);part('mic',l(g),{n:[0,.9,.3],zoom:6,at:[0,27,31]})}
 const sc=(r,m='#24272a')=>G([k.ring(r+.35,r,.1,LINE)],[k.cyl(r,.06,HOLE)],[k.cyl(r*.62,.12,mt(m,{metalness:.6,roughness:.5}),{seg:16})],[rect(r*.9,.28,.18,LINE)],[rect(.28,r*.9,.18,LINE)]);
 const onR=(o,a,z)=>{const g=new T.Group;g.rotation.z=a-PI/2;g.position.z=z;L.add(g);o.rotation.x=-PI/2;k.put(g,o,0,26.62,0)};onR(sc(1.6),Math.atan2(40.8-A0,24.4),36.6);onR(sc(1),PI/2-.18,16);onR(sc(1),PI/2-.18,-27);

 /* ---- sides ---- */
 const side=q=>{const g=new T.Group;g.rotation.y=q*PI/2;M.add(g);return (o,z,y,h=0)=>k.put(g,o,-q*z,y,24.9+h)},X=side(1),N=side(-1);
 const ridge=()=>skin([[-1.7,0],[-.7,.55],[0,1.1],[.35,.9],[1.3,0]].map(([y,h])=>Array.from({length:21},(_,i)=>{const u=i/10-1,f=Math.pow(Math.max(0,1-u*u),.7);return [u*35.6,y*f,h*f-.02]})),BODY,{flip:true,lim:.6});
 X(ridge(),-12.7,21.2);N(ridge(),-10.7,22);
 const slot=(w,h)=>G([rb(w+.5,h+.5,.08,.35,LINE,0)],[rb(w,h,.1,.25,HOLE,0),0,0,.04],[rect(w-.6,.18,.16,mt('#1a1c1e')),0,-h*.32,0]);
 part('inlet',X(G([slot(15.9,1.8),0,3.6],[slot(15.9,1.8),0,0],[slot(15.9,1.8),0,-3.4]),-31.3,33.4,.02),{n:[0,0,1],zoom:6});part('outlet',N(G([slot(18,1.5),0,2.2],[slot(18,1.5),0,-2.2]),-30.5,14.2,.02),{n:[0,0,1],zoom:6});

 /* ---- rear connector ---- */
 const K=new T.Group;K.rotation.y=PI;K.position.set(0,35,-61.5+lean(-61.5,35));M.add(K);
 {const g=G([lz([[9.2,.02],[8.6,.35],[7.6,.4],[7,.1],[6.9,-3]],BODY)],[k.cyl(6.9,.1,HOLE),0,0,.02],[k.ring(5.6,4.7,1,CHR)],[k.cyl(4.7,.3,IN)],[rb(1.3,.8,.9,.2,CHR,0),0,4.2,.1]);for(const [y,xs] of [[3,[0]],[2,[-2,-.7,.7,2]],[.7,[-2.8,-1.4,0,1.4,2.8]],[-.7,[-2.8,-1.4,0,1.4,2.8]],[-2,[-2,-.7,.7,2]],[-3,[0]]])for(const x of xs)k.put(g,k.cyl(.27,.2,GOLD,{seg:10}),x,y,.25);part('conn',k.put(K,g,0,0,0),{n:[0,0,1],zoom:6})}
 {const g=G([lz([[4.6,.4],[4.6,2],[6.5,2.2],[6.6,3],[6.6,11],[6.3,11.4],[5.9,11.6]],STL)],[lz([[6,11.5],[6.2,12],[6.2,24],[5.9,25.5],[5.4,28],[4.9,40],[4.3,43.5],[3.3,44]],RUB)]);for(let i=0;i<40;i++){const a=i/40*2*PI,b=k.box(.35,.6,7,STL);b.rotation.z=a;k.put(g,b,6.6*Math.cos(a),6.6*Math.sin(a),7)}for(let i=0;i<6;i++)k.put(g,k.ring(5.75-i*.13,4.4,1.1,RUB),0,0,27.5+i*2.5);const c=tube([[0,0,43],[0,0,56],[0,-3,72],[4,-14,88],[14,-26,98],[28,-33.4,102],[46,-34.4,100]],3.1,RUB,.5,90);g.add(c);part('cable',k.put(K,g,0,0,0),{n:[.4,.3,.85],zoom:12,at:[0,0,20]});k.extra('cable',g)}

 /* ---- underside ---- */
 const B=new T.Group;B.rotation.x=PI/2;M.add(B);const b=(o,x,z,h=0)=>k.put(B,o,x,z,h),nb=[0,.2,.98];/* local x = x, local y = z, local z = down */
 {const o=[[-11.1,13.2,.5],[-8.8,15.4,.5],[8.8,15.4,.5],[11.1,13.2,.5],[11.1,-18.4,.5],[8.8,-20.6,.5],[-8.8,-20.6,.5],[-11.1,-18.4,.5]];b(k.ext(k.shape(rc(o)),.06,LINE,0),0,0);b(plate(o.map(([x,y,r])=>[x*.965,(y+2.6)*.975-2.6,r]),.1,mt('#0d0e10',{roughness:.75,envMapIntensity:.3}),0),0,0,.02);
  const h=()=>{const g=G([lz([[4.2,0],[4.1,.45],[3.4,.45],[3.15,.1],[3.15,-.2]],STL)],[k.cyl(3.15,.05,HOLE),0,0,.12]);for(let i=0;i<2;i++)k.put(g,k.ring(3.15-i*.35,2.95-i*.35,.03,mt('#3c3e3f',{metalness:.7,roughness:.4})),0,0,.18+i*.03);return g};part('tripod',b(G([h(),0,6.45],[h(),0,-7.55]),0,0,.1),{n:nb,zoom:7})}
 for(const [z,x] of [[34.7,16.7],[31.8,-11],[19.4,2.7],[-24.6,2.7],[-50.1,2.7]])b(sc(1.6),x,z,.02);
};
