/* Riedel Bolero power supplies. Millimeters, S = 1/40 unit.
   EPS-1005: figure 235 of manual 3.1 (p. 192), 5.217 px per mm, seen from the front with the plugs down; heights and end face from figures 230 and 233 (p. 189, 191).
   EPS-1001: size on p. 188, shape from the photo in figure 228 (p. 187). */
window.BOLEPS=(k,kind)=>{
 const R=RIEDEL(k),{T,S,put,blk,rb,cyl,ring,text,glow,ext,poly,rrs,holeR,steel,gold,flat,lathe}=R,two=T.DoubleSide;
 const M=(c,o={})=>{const m=k.mat(c,{roughness:.6,metalness:.05,envMapIntensity:.4,...o});m.side=two;return m};
 const shell=M('#121314'),dk=M('#0b0c0d'),rub=M('#0e0f10',{roughness:.8}),f=new T.Group;k.scene.add(f);
 const mesh=(q,nu,m,close,flatS)=>{const v=[],ix=[],nv=q.length/nu;q.forEach(p=>v.push(...p.map(a=>a*S)));for(let j=0;j<nv-1;j++)for(let i=0;i<nu-(close?0:1);i++){const a=j*nu+i,c=j*nu+(i+1)%nu;ix.push(a,c,a+nu,c,c+nu,a+nu)}let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);if(flatS)g=g.toNonIndexed();g.computeVertexNormals();return k.mesh(g,m)};
 const xlrF=()=>{const g=new T.Group;g.add(lathe([[8.6,-2],[8.6,1],[7.9,1.2],[7.9,.4]],M('#17181a',{metalness:.3}),40));g.add(cyl(7.9,.5,blk));for(const [x,y] of [[-4.2,2.6],[4.2,2.6],[-2.6,-2.9],[2.6,-2.9]]){put(g,ring(1.5,1,.25,'#2a2c2f'),[x,y],.5);put(g,flat(cyl(1,.05,gold)),[x,y],.5)}put(g,k.box(3*S,1.7*S,.4*S,'#2a2c2f'),[0,6.4],.4);return g};
 if(kind=='1005'){
  f.position.y=-115*S;const X=p=>(p-403)/5.217,Y=p=>(1274-p)/5.217,ff=k.face(f,'left',0,0,0),BH=21,H=63;
  /* cover: rounded towards the front */
  const w=52,sec=(i,z)=>{const o=[[-w,BH-2],[-w,z-13]];for(let a=0;a<=10;a++){const t=Math.PI-a/10*Math.PI/2;o.push([-w+11+Math.cos(t)*11,z-13+Math.sin(t)*13])}const n=o.length;for(let j=n-1;j>=0;j--)o.push([-o[j][0],o[j][1]]);return o.map(([x,q])=>[x*(1-i/w),q])};
  const body=new T.Group,rows=[[Y(1178),H,1.5,-1.5],[Y(1172),H,0,0],[Y(268),H,0,0],[Y(248),H,1,-3],[Y(212),H,3.4,-26]],Q=[];for(const [y,z,i,d] of rows)sec(i,z+d).forEach(([x,q])=>Q.push([x,y,q]));const nu=Q.length/rows.length;body.add(mesh(Q,nu,shell));
  for(const [y,z,i,d] of [rows[0],rows[4]]){const s=new T.Shape(sec(i,z+d).map(([x,q])=>new T.Vector2(x*S,-q*S))),g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2);const m=k.mesh(g,shell);m.position.y=y*S;body.add(m)}
  /* base with the mounting tab at the top and the bridge at the bottom */
  const O=(s,x,y,a,c)=>holeR(s,x,y,a,c,Math.min(a,c)/2-.01),circ=(s,x,y,r)=>{const p=new T.Path;p.absarc(x*S,y*S,r*S,0,Math.PI*2,true);s.holes.push(p)};
  const base=poly([[-53,1],[53,1],[53,Y(245)],[44.3,Y(93)],[22,Y(80)],[0,Y(76)],[-22,Y(80)],[-44.3,Y(93)],[-53,Y(245)]]);circ(base,0,219,5.5);circ(base,0,12,5.5);for(const x of [-39,39])O(base,x,216.5,6.5,4.5);for(const x of [-43.5,43.5])O(base,x,11.5,6.5,4.5);
  for(const x of [-28,28]){const p=new T.Path,a=.49;p.absarc(x*S,202*S,5*S,Math.PI/2-a,Math.PI/2+a,true);p.absarc(x*S,210*S,2.35*S,Math.PI,0,true);p.closePath();base.holes.push(p)}for(const x of [-30,30])O(base,x,Y(1025),5.6,10.6);
  body.add((()=>{const m=ext(base,3,shell,.3);m.position.z=0;return m})());
  const side=(l,h,z=1)=>l.slice(1).forEach((q,i)=>{const p=l[i],n=Math.hypot(q[0]-p[0],q[1]-p[1]),b=k.box((n+.6)*S,2.2*S,(h-z)*S,shell);b.position.set((p[0]+q[0])/2*S,(p[1]+q[1])/2*S,(h+z)/2*S);b.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);body.add(b)});
  side([[-52,2],[-52,Y(245)],[-43.5,Y(95)],[-22,Y(83)],[0,Y(79)],[22,Y(83)],[43.5,Y(95)],[52,Y(245)],[52,2]],BH);
  const tab=poly([[-51,Y(230)],[51,Y(230)],[43.8,Y(95)],[22,Y(82)],[0,Y(78)],[-22,Y(82)],[-43.8,Y(95)]]);circ(tab,0,219,5.5);for(const x of [-39,39])O(tab,x,216.5,6.5,4.5);body.add((()=>{const m=ext(tab,2.4,shell,.3);m.position.z=(BH-2.4)*S;return m})());
  const lug=poly([[-53,1],[-43.5,1],[-37,5],[-29,14],[-25,15.5],[-15,15.5],[-13.5,14],[-13,2],[-12,1],[12,1],[13,2],[13.5,14],[15,15.5],[25,15.5],[29,14],[37,5],[43.5,1],[53,1],[53,20],[-53,20]]);circ(lug,0,12,5.5);for(const x of [-43.5,43.5])O(lug,x,11.5,6.5,4.5);const lz=ext(lug,2.4,shell,.3);lz.position.z=(BH-2.4)*S;body.add(lz);
  for(const y of [219,12]){const c=lathe([[5.5,0],[5.5,BH-.5],[7,BH-.5],[7,0]],shell,32);put(ff,c,[0,y],0)}
  f.add(body);k.part('body',body,{zoom:14,at:[0,115*S,H*S]});
  /* grooves around the two grip fields */
  for(const d of [-1,1]){const l=[[53,Y(415)],[34,Y(470)],[30.2,Y(488)],[28.6,Y(515)],[28.6,Y(858)],[30.2,Y(885)],[34,Y(903)],[53,Y(958)]],zc=x=>x<=w-11?H:H-13+13*Math.sqrt(Math.max(0,1-((x-(w-11))/11)**2)),pt=[];for(let i=0;i<l.length-1;i++)for(let t=0;t<12;t++){const x=Math.min(51.9,l[i][0]+(l[i+1][0]-l[i][0])*t/12),y=l[i][1]+(l[i+1][1]-l[i][1])*t/12;pt.push(new T.Vector3(d*x*S,y*S,(zc(x)+.02)*S))}pt.push(new T.Vector3(d*51.9*S,Y(956)*S,(H-12)*S));const m=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),160,.75*S,6),M('#050505'));f.add(m)}
  {const g=new T.Group,m=glow('#c9cdcf','#6b7073');g.add(rb(6.4,3.8,.3,.3,dk,.1));const o=rb(5,2.6,.3,.2,m,.1);o.userData.ink=1;o.traverse(q=>q.userData.ink=1);put(g,o,[0,0],.15);k.part('led',put(ff,g,[0,Y(1008)],H),{zoom:3})}
  /* end with the sockets. Local x = world x, local y = towards the front */
  const b=k.face(f,'bottom',0,(Y(1178)-.02)*S,0);
  {const g=new T.Group;g.add(rb(26,30,1.4,3,dk,.3));g.add(lathe([[12.4,1],[12.4,2],[11.4,2.6],[9.6,2.4],[9.2,1.4]],M('#17181a',{metalness:.3}),44));put(g,xlrF(),[0,0],1.2);g.children.at(-1).rotation.z=Math.PI;put(g,rb(6.4,4,1.8,1.2,steel,.4),[0,-12.2],1);for(const [x,y] of [[-9.8,12],[9.8,-12]]){const q=new T.Group;q.add(cyl(1.9,.4,dk));put(q,flat(cyl(.8,.05,blk,{seg:6})),[0,0],.42);put(g,q,[x,y],1.4)}k.part('xlr',put(b,g,[-22,41.5],0),{zoom:5,el:.1})}
  {const g=new T.Group;g.add(R.iec(30,23,1));for(const x of [-20,20]){put(g,rb(9,14,1.2,2,dk,.3),[x*.92,0]);const q=new T.Group;q.add(cyl(2.4,.5,steel));put(q,flat(cyl(1,.05,blk,{seg:6})),[0,0],.52);put(g,q,[x,0],1.2)}k.part('mains',put(b,g,[22,40],.1),{zoom:5,el:.1})}
  /* rear. Local x = -world x */
  const N=k.face(f,'right',0,0,0);
  {const g=new T.Group;for(let i=0;i<12;i++)for(const [x,wd] of [[-25.7,24],[0,25],[25.7,24]])put(g,flat(k.frame((wd+.8)*S,10.3*S,.8*S,.6*S,.9*S,shell)),[x,Y(291+55.7*i)],0);g.traverse(o=>{if(o.isMesh)o.position.z+=0});k.part('fins',put(N,g,[0,0],.1),{zoom:11,at:[0,Y(600)*S,0]})}
  for(const x of [-44,44])for(const y of [345,652,992]){const g=new T.Group;g.add(ring(4,3.4,.4,shell));g.add(cyl(3.3,.3,dk));put(g,flat(cyl(1.4,.05,blk,{seg:6})),[0,0],.32);put(N,g,[x,Y(y)],0)}
  for(const [y,h] of [[221,13.6],[998,22.6]])put(N,flat(k.frame(34.6*S,h*S,.4*S,.6*S,1.4*S,shell)),[0,Y(y)],0);
  {const g=new T.Group;put(g,rb(24,34.8,.6,.3,M('#2c2f31',{metalness:.5,roughness:.45}),.1),[0,Y(1159)],0);put(g,rb(24,17,.6,.3,M('#2c2f31',{metalness:.5,roughness:.45}),.1),[0,Y(130)],0);const t=new T.Group;t.add(lathe([[7.9,-.5],[7.9,.8],[8.8,.8],[8.8,0]],steel,40));t.add(flat(cyl(7.9,.1,blk)));put(g,t,[0,Y(1125)],.6);put(g,flat(cyl(5.5,.1,blk)),[0,12],.6);put(g,flat(cyl(5.5,.1,blk)),[0,219],.6);k.part('thread',put(N,g,[0,0],0),{zoom:6,at:[0,Y(1125)*S,0]})}
  const hol=new T.Group;for(const [x,y] of [[-28,202],[28,202]]){const h=new T.Mesh(new T.CircleGeometry(8*S,20),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.userData.ink=1;put(hol,h,[x,y],.6);put(hol,ring(5.9,5,.4,shell),[x,y],0)}k.part('mount',put(N,hol,[0,0],0),{zoom:9,at:[0,205*S,0]});return}
 /* ---------------- EPS-1001 ---------------- */
 const u=new T.Group;u.scale.setScalar(2);k.scene.add(u);u.position.set(0,-.2,0);const B=new T.Group;B.position.set(-62*S,0,-12*S);B.rotation.y=.5;u.add(B);
 {/* side profile: x along the length (81), y height (40.5) */
  const s=poly([[0,2],[2,0],[79,0],[81,2],[81,29],[79.5,31],[46,31],[41,33],[37.5,38.5],[35,40.5],[1.5,40.5],[0,39]]),g=new T.Group,m=ext(s,43,rub,1.4);m.position.z=-21.5*S;g.add(m);
  const seam=k.box(81.3*S,.5*S,43.3*S,blk);seam.position.set(40.5*S,17*S,0);g.add(seam);
  /* seat for the plugs */
  const t=k.face(g,'top',18*S,40.55*S,0),q=new T.Group;q.add(rb(33,30,.15,1,dk,.05));for(const x of [-14,14])put(q,rb(33,4.6,1.6,.6,rub,.4),[0,x*1.22],0);for(const y of [-7,7]){put(q,k.box(5*S,.8*S,6*S,steel),[-4,y-1.4],0);put(q,k.box(5*S,.8*S,6*S,steel),[-4,y+1.4],0)}const bt=new T.Group;bt.add(cyl(4.4,1,rub));put(q,bt,[11.5,0],.1);k.part('seat',put(t,q,[0,0],0),{zoom:3.2,el:.7});B.add(g);k.part('psu',g,{zoom:5,at:[40*S,20*S,0]});
  const lb=k.face(B,'top',63*S,31*S,0);put(lb,flat(k.box(30*S,34*S,.05*S,M('#1b1c1e'))),[0,0],.02);
  const rl=new T.Group;rl.rotation.y=Math.PI/2;rl.position.set(81*S,9*S,8*S);rl.add(lathe([[5,0],[5,3],[4,3.4],[3.2,16],[0,16]],rub,24));for(let i=0;i<4;i++)put(rl,ring(4.4-i*.25,2.5,1.6,rub),[0,0],4.5+i*3);B.add(rl)}
 {/* cable with loops, and the XLR plug */
  B.updateMatrix();const V=(x,y,z)=>new T.Vector3(x*S,y*S,z*S),st=V(96,9,8).applyMatrix4(B.matrix),p=[V(81,9,8).applyMatrix4(B.matrix),st,V(28,3,-32),V(52,1.6,-6)];const cx=62,cz=0;for(let i=0;i<=34;i++){const a=-1.9+i/34*Math.PI*2*3.35,r=24+Math.sin(i*1.7)*1.6;p.push(V(cx+Math.cos(a)*r*1.25,2+(i/34)*5,cz+Math.sin(a)*r*.8))}p.push(V(66,3,38),V(52,8,46),V(38,9.7,50),V(26,9.7,54));
  const c=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p,false,'centripetal'),420,1.7*S,8),rub);u.add(c);k.part('cable',c,{zoom:6,at:[62*S,4*S,0]});
  const x=new T.Group;x.position.set(28*S,9.7*S,53.4*S);x.rotation.y=-Math.PI/2+.28;x.add(lathe([[2.4,-4],[4,0],[7,14],[8.2,19],[9.2,20],[9.2,62],[8.8,63.5]],rub,40));put(x,lathe([[9.5,0],[9.5,34],[9.2,34.4]],M('#0c0d0e',{metalness:.5,roughness:.3}),40),[0,0],28);const end=xlrF();put(x,end,[0,0],62.6);const la=k.rbox(6*S,3*S,13*S,.8*S,steel,.3*S);put(x,la,[0,9.2],36);u.add(x);k.part('plug',x,{zoom:5,at:[0,0,45*S]})}
 /* the four mains plugs, lying on their backs */
 {const row=(id,x,z,o,ry=0)=>{const g=new T.Group;g.add(o);g.rotation.y=ry;g.position.set(x*S,0,z*S);u.add(g);k.part(id,g,{zoom:3.6,el:.7})},up=(o,x,z,y)=>{const w=new T.Group;w.rotation.x=-Math.PI/2;w.add(o);w.position.set(x*S,y*S,z*S);return w},plate=()=>{const g=new T.Group;g.add(up(rb(33,40,7,2,rub,.8),0,0,0));g.add(up(rb(29,5,3,1,rub,.5),0,18,0));return g},pin=(l,r)=>{const g=new T.Group;g.add(cyl(r*.95,l*.52,rub));put(g,cyl(r,l*.48,steel),[0,0],l*.52);return g};
  {const g=plate();g.add(up(ext(poly([[-17.5,0],[-13,-6.8],[13,-6.8],[17.5,0],[13,6.8],[-13,6.8]]),14,rub,1),0,-6,6));for(const d of [-1,1])g.add(up(pin(19,2),d*9.3,-6,20));row('eu',-84,92,g,.2)}
  {const g=plate();for(const d of [-1,1]){const b=new T.Group;put(b,k.box(1.5*S,6.3*S,17*S,steel),[0,0],8.5);const h=cyl(1.5,1.7,blk);h.rotation.y=Math.PI/2;put(b,h,[-.85,0],13);g.add(up(b,d*6.35,-4,7))}row('us',-36,102,g,-.1)}
  {const g=new T.Group,s=poly([[-12,25],[12,25],[17,22],[25.5,-6],[25.5,-15],[21,-19],[-21,-19],[-25.5,-15],[-25.5,-6],[-17,22]].reverse());g.add(up(ext(s,8,rub,1.6),0,0,0));g.add(up(rb(8,4,12.7,.3,rub,.3),0,0,8));g.children.at(-1).position.z=-13*S;const e=k.box(4*S,8*S,20*S,rub);g.add(up(e,0,-13,18));for(const d of [-1,1]){g.add(up(k.box(6.3*S,4*S,9*S,rub),d*11,9.3,12));g.add(up(k.box(6.3*S,4*S,9*S,steel),d*11,9.3,21))}row('uk',66,96,g,-.15)}
  {const g=new T.Group;g.add(up(lathe([[22,0],[22,9],[20.5,11],[0,11]],rub,48),0,0,0));g.add(up(rb(30,8,6,1,rub,.5),0,-22,0));for(const d of [-1,1]){const b=k.box(1.6*S,6.3*S,16*S,steel),w=new T.Group;w.add(b);w.rotation.z=d*Math.PI/6;g.add(up(w,d*6.9,0,19))}row('au',14,104,g,.1)}}
};
