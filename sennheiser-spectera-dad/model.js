/* Spectera DAD (UHF). All sizes in mm from Sennheiser's outline drawing 591314 (349 x 292.17 x 39.33 mm); dots of the drawing are turned into mm by X and Y. z: 0 = back of the panel. */
function buildDAD(k){
 const U=.02,N=SN(k,U),T=k.T,g=k.group(null,0,0,0);g.scale.setScalar(U);const q=.5946,X=x=>(x-523.5)*q,Y=y=>(756.5-y)*q;
 const M=(c,o={})=>k.mat(c,{roughness:.8,metalness:.1,envMapIntensity:.3,...o}),blk=M('#18191a'),pan=M('#141516',{roughness:.88}),dk=M('#080909',{envMapIntensity:.15}),met=M('#a9adaf',{metalness:.55,roughness:.4,envMapIntensity:.7}),w='#c9cdcf';
 /* corner points with a radius, in dots of the drawing */
 const round=(P,S)=>{P.forEach((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],r=p[2]||0,d=(u)=>{const l=Math.hypot(u[0]-p[0],u[1]-p[1]),t=Math.min(r,l*.48)/l;return [p[0]+(u[0]-p[0])*t,p[1]+(u[1]-p[1])*t]},s=d(a),e=d(b);i?S.lineTo(X(s[0]),Y(s[1])):S.moveTo(X(s[0]),Y(s[1]));S.quadraticCurveTo(X(p[0]),Y(p[1]),X(e[0]),Y(e[1]))});S.closePath();return S};
 const out=round([[230,662,32],[611,504,30],[700,566,60],[817,668,10],[817,844,3],[666,844,6],[628,984,50],[606,1010,26],[230,855,32]],new T.Shape);
 const SL=[[257,271,686,681],[288,302,672,667],[322,338,659,653],[360,378,642,636],[402,421,625,618],[448,469,606,599],[498,521,586,578],[554,579,563,555]];
 for(const [a,b,l,r] of SL)for(const f of [y=>y,y=>1518-y])out.holes.push(round([[a,f(l),5],[b,f(r),5],[b,f(729),5],[a,f(729),5]],new T.Path));
 {const h=new T.Path;h.absarc(X(741),Y(637),6.6,0,Math.PI*2,true);out.holes.push(h)}
 const P=new T.Group;P.add(k.ext(out,3,pan,.4));g.add(P);k.part('panel',P,{zoom:20,n:[0,0,1]});
 {const o=new T.Group;o.add(k.ring(7.4,6.6,.2,M('#2a2d2f')));k.put(g,o,X(741),Y(637),3);k.part('hole',o,{zoom:5,n:[0,0,1]})}
 {const o=new T.Group,s=new T.Shape;o.add(k.frame(26,6,.1,.35,.6,w));N.t(o,'MAIN DIRECTION',0,0,.1,2.6,{color:w});k.put(o,k.ext(k.shape([[-13.5,3],[-13.5,-3],[-17,0]]),.1,w,0));k.put(g,o,X(288),Y(759),3.05);k.part('dir',o,{zoom:6,n:[0,0,1]});
  const b=new T.Group;b.add(k.frame(26,6,.1,.35,.6,w));N.t(b,'MAIN DIRECTION',0,0,.1,2.6,{color:w});k.put(b,k.ext(k.shape([[13.5,3],[13.5,-3],[17,0]]),.1,w,0));const f=k.group(g,X(288),Y(759),-.05);f.rotation.y=Math.PI;f.add(b)}
 /* box with the electronics: section from the side view, slightly narrower towards the front */
 const x0=X(666.5),x1=X(816.5),yt=Y(673.5),yb=Y(844),ys=Y(779),zt=20.8,Z=37.2;
 {const sec=[[yb,3],[yt,3],[yt,zt-1.5],[yt-1,zt],[ys+2,Z-.6],[ys-1,Z],[yb+3,Z],[yb+.8,Z-1.4],[yb,Z-4]],n=sec.length,v=[],ix=[],W=z=>(z-3)/34*1.7;
  const cols=[[0,3],[.5,1],[1.6,.2],[3,0]],xs=[];for(const [a,i] of cols)xs.push([x0+a,i]);for(const [a,i] of [...cols].reverse())xs.push([x1-a,i]);
  const cy=(yt+yb)/2;for(const [x,i] of xs)for(const [y,z] of sec){const d=W(z)*(1-2*(x-x0)/(x1-x0));v.push(x+d,y+(z>4?Math.sign(cy-y)*i*.35:0),z>4?z-i*(z/Z):z)}
  for(let a=0;a<xs.length-1;a++)for(let b=0;b<n;b++){const p=a*n+b,r=a*n+(b+1)%n;ix.push(p,r,p+n,r,r+n,p+n)}
  for(let b=1;b<n-1;b++){ix.push(0,b+1,b);const e=(xs.length-1)*n;ix.push(e,e+b,e+b+1)}
  let G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setIndex(ix);G=G.toNonIndexed();G.computeVertexNormals();const m=blk.clone();m.side=2;const B=new T.Group;B.add(k.mesh(G,m));
  /* cooling fins on the slope */
  const L=Math.hypot(ys-yt,Z-zt),f=k.group(B,(x0+x1)/2,(yt+ys)/2,(zt+Z)/2-.1);f.rotation.x=-Math.atan2(Z-zt,yt-ys);k.put(f,k.rbox(82,L-7,.3,3,dk,.05),0,-1.5,-.1);for(let i=0;i<11;i++)k.put(f,k.rbox(4.6,L-8,1.2,1.4,blk,.4),-36.5+i*7.3,-1.5,.05);
  g.add(B);k.part('box',B,{zoom:10,n:[0,-.3,1]})}
 /* sockets underneath: x to the right, y of this frame towards the front */
 const bot=k.group(g,0,yb,0);bot.rotation.x=Math.PI/2;const bp=(o,x,z,h=0)=>k.put(bot,o,x,-0,h).position.set(X(x),z,h),zc=19;
 {const pl=(w0)=>k.rbox(w0,26,1.6,1.6,met,.3);const o=new T.Group;o.add(pl(33));k.put(o,k.cyl(11.6,1.4,'#101112'),1.2,0,1.2);k.put(o,k.ring(11.8,10.4,2.4,met),1.2,0,.4);k.put(o,N.rj45(),1.2,0,2.4);k.put(o,k.rbox(5,8,5,1,'#1a1b1c'),-13.4,0,.8);for(const [x,y] of [[13,9.5],[-13,-9.5]])k.put(o,N.screw(2),x,y,1.6);k.put(bot,o,X(715),zc,0);k.part('rj45',o,{zoom:4,n:[0,0,1]});
  const t=new T.Group;t.add(pl(28));k.put(t,k.ring(9,6.6,2.6,M('#b98a3a',{metalness:.65,roughness:.35})),0,0,.6);k.put(t,k.ring(6.6,5,2,M('#a27428',{metalness:.65,roughness:.4})),0,0,.6);k.put(t,k.cyl(5,.2,'#040404'),0,0,1.5);for(const x of [-10.4,10.4])for(const y of [-9.6,9.6])k.put(t,N.screw(1.9),x,y,1.6);k.put(bot,t,X(780),zc,0);k.part('stand',t,{zoom:4,n:[0,0,1]})}
 const col={green:'#35d04c',yellow:'#ffd21f',white:'#ffffff'};
 const lamp=(f,x,z,id)=>{const o=new T.Group;o.add(k.cyl(1.5,.3,M('#2a2c2d')));for(const c in col){const m=new T.MeshBasicMaterial;m.color.set(col[c]).convertSRGBToLinear();const b=new T.Mesh(new T.SphereGeometry(1.35,16,10),m);b.position.z=.35;const h=new T.Group;h.add(b);o.add(h);k.extra('l-'+c,h)}k.put(f,o,x,z,0);k.part(id,o,{zoom:3,n:[0,0,1]})};
 lamp(bot,X(750),14,'led');const top=k.group(g,0,yt,0);top.rotation.x=-Math.PI/2;lamp(top,X(741),-15,'led2');
 /* back */
 {const B=k.group(g,0,0,0);B.rotation.y=Math.PI;const bx=x=>-X(817-(x-1261));for(const [x,y] of [[1269,681],[1336,681],[1404,681],[1269,757],[1404,747],[1269,834],[1322,834],[1404,834]])k.put(B,N.screw(2.7,'#2b2d2e'),bx(x),Y(y),.2);k.put(B,k.rbox(52,34.5,.12,1,M('#1f2122')),bx(1331),Y(795),0)}
 return g}
