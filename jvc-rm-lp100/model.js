/* 3D model of the JVC RM-LP100 remote camera controller. Scale: 1 unit = 30 mm.
   Millimetres: x to the right seen from the front, h up from the table, d backwards from the front edge.
   Outline from the dimension drawing on page 23 (350 x 177 x 62 mm, 182 with the switch, 110 with the lever); parts measured from the drawings on page 8; finish and print from product photos. */
const U=1/30;
function buildDesk(k){
 const T=k.T,PI=Math.PI,root=k.group(null,0,-45*U,0);
 const M=(c,r=.5,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0});
 const body=M('#101114',.6,.35),side=M('#0e0f12',.6,.35),low=M('#121315',.6),dark=M('#08090a',.5,.4),knob=M('#08090a',.45,.45),rub=M('#0e0f10',.75,.3),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),blk=M('#050606',.7,.2),ink='#dfe3e4';
 const put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 /* normals: smooth inside 32 degrees, sharp beyond */
 const geo=(pos,idx,m)=>{if(pos.some(v=>!(v==v)))console.log('NaN skin',pos.length,pos.slice(0,3).join());const n=idx.length/3,fn=[],near={};const key=i=>[0,1,2].map(d=>Math.round(pos[i*3+d]*50)).join();const A=new T.Vector3,B=new T.Vector3,C=new T.Vector3;
  for(let f=0;f<n;f++){const [a,b,c]=[idx[f*3],idx[f*3+1],idx[f*3+2]];A.fromArray(pos,a*3);B.fromArray(pos,b*3);C.fromArray(pos,c*3);const v=B.sub(A).cross(C.sub(A));fn.push(v.clone());for(const i of [a,b,c])(near[key(i)]??=[]).push(f)}
  const u=fn.map(v=>v.clone().normalize()),P2=[],N=[],cos=Math.cos(32*PI/180);
  for(let f=0;f<n;f++){if(fn[f].lengthSq()<1e-9)continue;for(let j=0;j<3;j++){const i=idx[f*3+j],s=new T.Vector3;for(const q of near[key(i)])if(u[q].dot(u[f])>cos)s.add(fn[q]);s.normalize();P2.push(pos[i*3]*U,pos[i*3+1]*U,pos[i*3+2]*U);N.push(s.x,s.y,s.z)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P2,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return k.mesh(g,m)};
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const txt=(s,h,o={})=>k.text(s,{h:h*1.2*U,...o});
 const lathe=(p,m)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*U,z*U)),72);g.rotateX(PI/2);const q=k.mesh(g,m.clone());q.material.side=T.DoubleSide;return q};
 const wire=(p,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q.map(v=>v*U))),false,'centripetal'),p.length*4,r*U,6),m);
 const screw=(r=2.4,m=dark,cross=true)=>{const g=new T.Group;g.add(cyl(r,.7,m,{top:r*.8}));if(cross)for(const a of [0,PI/2]){const b=box(r*1.2,r*.28,.1,blk);b.rotation.z=a+PI/4;put(g,b,0,0,.72)}return g};
 /* side outline (d,h) pulled along x; the ends are eased by e */
 const prism=(q,x0,x1,m,e=.5)=>{const n=q.length,ar=q.reduce((s,p,i)=>{const r=q[(i+1)%n];return s+p[0]*r[1]-r[0]*p[1]},0),sg=ar>0?1:-1;
  const nor=q.map((p,i)=>{const a=q[(i+n-1)%n],b=q[(i+1)%n],u=[p[1]-a[1],a[0]-p[0]],v=[b[1]-p[1],p[0]-b[0]],lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1;const w=[u[0]/lu+v[0]/lv,u[1]/lu+v[1]/lv],l=Math.hypot(...w)||1;return [sg*w[0]/l,sg*w[1]/l]});
  const at=(x,o)=>q.map((p,i)=>[x,p[1]-nor[i][1]*o,88.5-(p[0]-nor[i][0]*o)]),R=[at(x0,e),at(x0+e,0),at(x1-e,0),at(x1,e)],pos=[],idx=[];
  R.forEach(r=>r.forEach(p=>pos.push(...p)));for(let i=0;i<3;i++)for(let j=0;j<n;j++){const z=(j+1)%n,a=i*n,b=a+n,t=[a+j,b+j,a+z,a+z,b+j,b+z];idx.push(...(sg<0?t:t.reverse()))}
  for(const [i,s] of [[0,-1],[3,1]])T.ShapeUtils.triangulateShape(R[i].map(p=>new T.Vector2(p[2],p[1])),[]).forEach(t=>{const c=t.map(v=>i*n+v),[A,B,C]=c.map(v=>new T.Vector3().fromArray(pos,v*3)),N=B.clone().sub(A).cross(C.clone().sub(A)).x;idx.push(...(N*s>0?c:c.reverse()))});return geo(pos,idx,m)};
 const bez=(a,b,c,d,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])});
 const nose=bez([0,20],[1.4,24.5],[13,36.3],[26.7,38.6]),top=bez([166.3,61.2],[172,62.3],[177,60.6],[177,53],10);

 /* ---------- body ---------- */
 const cheek=[[2.7,12.4],[.6,13],[0,15],...nose,...top,[177,18],...bez([177,16.5],[177,13.5],[175.5,12.4],[172.5,12.4],6)];
 for(const s of [-1,1]){const g=prism(cheek,s>0?168.5:-175,s>0?175:-168.5,side,.7);root.add(g)}
 const mid=[[3.2,12.9],[1.1,13.4],[.5,15.2],...nose.map(([d,h])=>[d+.5*(1-d/60),h-.4]),...top.map(([d,h])=>[d-.6,h-.4]),[176.4,51.2],[175.8,51],[175.8,12.9]];
 root.add(prism(mid,-168.3,168.3,body,.25));
 root.add(prism([[3.4,13.2],[22,.9],[175.6,.9],[175.6,13.2]],-170.4,170.4,low,.4));
 for(const s of [-1,1])for(const d of [32,154]){const f=k.face(root,s>0?'rear':'front',0,0,0);const q=screw(3.4,low);put(f,q,s>0?d-88.5:88.5-d,8,170.2)}

 /* ---------- control slope: x right, y up the slope, z out of it ---------- */
 const A=Math.atan(.162),S=k.group(root,0,38.25*U,(88.5-26.7)*U);S.rotation.x=-(PI/2-A);
 const sl=d=>(d-26.7)/Math.cos(A),on=(o,x,d,z=0,g=S)=>put(g,o,x,sl(d),z),lab=(s,x,d,h=2.5,o={})=>on(txt(s,h,{color:ink,...o}),x,d,.12);
 {const w=336.4,y0=sl(148.1),y1=sl(160.8),m=(y0+y1)/2;const st=box(w,y1-y0,.12,k.mat('#030304',{roughness:.35,envMapIntensity:.4}));put(S,st,0,m,.03);const g=k.plate([[-2.4,y0],[-1.9,y0],[10.4,y1],[9.9,y1]].map(p=>p.map(v=>v*U)),.05*U,M('#3c3f45'),0);put(S,g,0,0,.09)}
 const lamp=(i,x,w,h,c,l,lit)=>{const g=new T.Group;g.add(rbox(w,h,.6,.5,k.mat(c,{emissive:c,emissiveIntensity:lit?.45:0}),.1));on(g,x,152,0);P(i,g,{zoom:4});lab(l,x,156.4,2.1)};
 lamp('alarm',-63,6.6,2.4,'#2a0a08','ALARM',0);lamp('power',45.3,4,2.8,'#1f9a35','POWER',1);
 lab('REMOTE CAMERA CONTROLLER RM-LP100',117,154.6,2.5);

 /* F1 and F2 knobs */
 for(const [i,d,l] of [['f1',116.5,'F1'],['f2',86.8,'F2']]){const g=new T.Group;g.add(lathe([[7.5,0],[7.5,.5],[7.1,.9],[5.4,.9],[5.4,.3]],dark));g.add(cyl(4.6,7.2,knob,{top:4.3}));g.add(cyl(4.3,.5,knob,{top:3.8}));g.children[2].position.z=7.2*U;for(let j=0;j<18;j++){const a=j/18*2*PI,b=box(.55,.55,6.2,knob);b.rotation.z=a;put(g,b,4.6*Math.cos(a),4.6*Math.sin(a),3.9)}on(g,-146.7,d);P(i,g,{zoom:4,turn:1});lab(l,-146.7+10.5,d+7,2.3)}
 /* USER buttons */
 for(const [i,d,l] of [['user1',116.5,'USER1'],['user2',86.8,'USER2']]){const f=k.frame(20.7*U,20.7*U,1.1*U,2.9*U,3*U,dark);on(f,-116.5,d);const g=new T.Group;g.add(rbox(14.4,14.4,3.6,1.2,M('#07080a',.5,.4),.6));on(g,-116.5,d);P(i,g,{zoom:4,press:1});lab(l,-116.5,d+13,2.3)}
 /* zoom lever: a saddle with ribbed ends */
 {const o=new T.Group;o.add(rbox(47,9,.5,4,blk,.1));const L=[],hh=x=>6.4+4.6*Math.abs(x/27)**1.8;for(let i=0;i<=30;i++){const x=-27+54*i/30;L.push([x,hh(x)-(Math.abs(x)>26?1.2:0)])}
  const s=new T.Shape;s.moveTo(-25*U,2.2*U);s.lineTo(-27*U,4*U);L.forEach(([x,y])=>s.lineTo(x*U,y*U));s.lineTo(27*U,4*U);s.lineTo(25*U,2.2*U);s.lineTo(8*U,1*U);s.lineTo(-8*U,1*U);
  const e=k.ext(s,13*U,knob,.9*U);e.rotation.x=PI/2;const w=new T.Group;w.add(e);e.position.y=6.5*U;o.add(w);
  for(const q of [-1,1])for(let j=0;j<6;j++){const x=q*(16+j*1.75),r=box(.7,12,.8,knob);r.rotation.y=-q*.2;put(w,r,x,0,hh(x)+.1)}
  for(const [t,x] of [['W',-9],['T',9]]){const q=txt(t,3.4,{color:ink});q.rotation.y=-Math.sign(x)*.09;put(w,q,x,0,hh(x)+.35)}
  o.rotation.z=-8*PI/180;on(o,-130.7,43.9);P('zoom',o,{zoom:5})}
 /* touch screen */
 {const f=k.frame(157.5*U,103.6*U,.9*U,4.5*U,7*U,dark);on(f,-14.15,80.4);const g=new T.Group;g.add(box(151,91.5,.3,blk));const q=k.screen(149.8*U,90*U,1200,(c,W,H,s)=>drawPanel(c,W,H,s.panel||panelStart()));put(g,q,0,0,.22);on(g,-14.1,80.4,.2);P('panel',g,{zoom:7})}
 /* control lever */
 {const g=new T.Group;on(g,120.3,106.6);const base=new T.Group;g.add(base);
  base.add(lathe([[34.9,0],[34.9,.8],[28.8,3.6],[28.4,3.7],[19.6,3.7],[19.1,3.3],[19.1,.1]],body));for(const x of [-16.5,16.5])for(const y of [-16.5,16.5])put(base,screw(1.9,dark),x,y,3.65);
  const rip=[[19.1,.4]];for(let r=18.6,i=0;r>3;r-=.35,i++)rip.push([r,1.5+(18.6-r)*.16+1.05*Math.sin((18.6-r)*2.15)]);rip.push([2.6,6]);base.add(lathe(rip,rub));
  const h=new T.Group;g.add(h);put(h,cyl(2.4,13,met),0,0,1);put(h,cyl(6.6,9.3,knob,{top:7.6}),0,0,11.5);
  h.add(lathe([[0,20.8],[13.6,20.8],[15.7,22.2],[17.6,30.2],[17.6,30.6],[17.9,30.7],[17.9,37.8],[17.5,37.9],[17.5,38.7],[17.9,38.8],[17.9,45.8],[17.5,45.9],[16.2,55.4],[15.6,56.2],[14.9,56.5],[0,56.5]],knob));
  for(const z of [34.2,42.3])for(let j=0;j<72;j++){const a=j/72*2*PI,b=box(.5,.6,6.6,rub);b.rotation.z=a;put(h,b,17.95*Math.cos(a),17.95*Math.sin(a),z)}
  for(const y of [-12,12])put(h,cyl(1.3,.12,blk),0,y,56.46);
  P('lever',g,{zoom:7})
  /* printed arrow round the ring, F3 */
  const ap=(a,r)=>[120.3+r*Math.cos(a),r*Math.sin(a)+sl(106.6),.15],a0=-72*PI/180,a1=-34*PI/180,wh=M(ink,.6);S.add(wire(Array.from({length:12},(_,i)=>ap(a0+(a1-a0)*i/11,38.6)),.28,wh));
  for(const [a,s] of [[a0,-1],[a1,1]]){const c=ap(a+s*.03,38.6),t=a+s*PI/2,q=k.plate([[2.2*U,0],[-1.2*U,1.3*U],[-1.2*U,-1.3*U]],.05*U,wh,0);q.rotation.z=t;put(S,q,...c)}
  const m=(a0+a1)/2,q=ap(m,43);put(S,txt('F3',2.4,{color:ink}),...q)}
 /* focus knob */
 {const g=new T.Group;g.add(lathe([[8.7,0],[8.7,.4],[8.3,.8],[7.6,.8],[7.6,.1]],dark));g.add(lathe([[7,0],[7,9.3],[7.15,9.5],[7.05,11.2],[6.5,12.3],[4.6,12.9],[0,13.1]],knob));for(let j=0;j<40;j++){const a=j/40*2*PI,b=box(.4,.45,7.8,knob);b.rotation.z=a;put(g,b,7*Math.cos(a),7*Math.sin(a),5)}on(g,99,43.9);P('focus',g,{zoom:4,turn:1})}

 /* ---------- rear, x as seen from behind ---------- */
 const B=k.face(root,'right',0,0,-87.32*U),R=(o,x,h,z=0)=>put(B,o,x,h,z),rl=(s,x,h,z=2.4)=>R(txt(s,z,{color:ink}),x,h,.12);
 {const g=new T.Group;g.add(rbox(19.6,25.6,2,2.6,dark,.5));put(g,rbox(12.4,18.6,.4,.8,blk,.1),0,0,1.9);const q=rbox(11.6,17.6,3,.8,M('#1b1c1f',.35,.8),.4);q.rotation.x=.12;put(g,q,0,0,1);const w=cyl(.75,.1,M('#fff'));put(q,w,0,5.2,3);R(g,-132.8,27.9);P('switch',g,{zoom:4});rl('POWER',-132.8,44.4);rl('I',-147.5,33);rl('O',-147.5,22.5)}
 R(cyl(1.2,.12,blk),-112.9,21.8);
 {const g=new T.Group,c=new T.Group;c.add(rbox(9.6,19,1,4.6,M('#3a3d42'),.2));put(c,box(9.6,7,3.4,M('#3a3d42')),0,-7.6,2.2);put(c,screw(2.7,met),0,4.8,1);put(g,c,0,0,0);R(g,-112.9,17);P('clamp',g,{zoom:4});k.extra('clamp',g)}
 {const g=new T.Group;g.add(k.frame(10*U,11.7*U,.9*U,1*U,.8*U,dark));put(g,box(8.4,10,.2,blk),0,0,.1);g.add(ring(3.9,3,1.2,M('#2b2d30')));g.add(cyl(1,1.3,met));R(g,-67.6,21.9);P('dc',g,{zoom:3});rl('DC 12V',-67.6,37)}
 const rj=(i,x,l)=>{const g=k.rj45();g.scale.setScalar(17*U/.6);R(g,x,22.2);P(i,g,{zoom:3});rl(l,x,33)};rj('lan',-49.5,'LAN');rj('serial',106.8,'SERIAL');
 {const g=new T.Group;g.add(k.frame(13.6*U,6.8*U,.7*U,.5*U,.4*U,met));put(g,box(12.6,5.8,.2,blk),0,0,.1);put(g,box(11,1.8,.6,M('#e6e8e8')),0,1.1,.3);R(g,-27.7,19.6);P('service',g,{zoom:3});rl('SERVICE',-27.7,33);R(screw(1.7,dark,false),-27.7,27)}
 R(box(7,4,.1,blk),-11,20.5);
 {const g=k.dsub(17*U,9*U,9);for(const s of [-1,1]){const q=cyl(2.4,2.4,met,{seg:6});put(g,q,s*12.6,0,0);put(g,cyl(1.2,.05,blk),s*12.6,0,2.41)}R(g,15.3,22.2);P('tally',g,{zoom:3.5});rl('TALLY',15.3,33)}
 {const g=new T.Group;g.add(box(23.4,7.5,1.4,M('#15171a',.5)));for(let j=0;j<8;j++){const x=(j-3.5)*2.8;put(g,box(1.7,5,.12,blk),x,0,.72);put(g,box(1.5,2,.9,M('#eceeee',.4)),x,1.3,.9)}R(g,48.8,21.9);P('setting',g,{zoom:3});rl('SETTING',48.8,33);for(let j=0;j<8;j++)rl(String(j+1),48.8+(j-3.5)*2.8,28.2,2);rl('ON',67,20.6);const wh=M(ink,.6);R(box(.35,5,.05,wh),62.4,21.6,.08);R(k.plate([[0,-1.6*U],[1*U,.6*U],[-1*U,.6*U]],.05*U,wh,0),62.4,19.2,.06);for(const s of [-1,1]){R(box(5.6,.25,.05,wh),48.8+s*8.9,33,.08);R(box(.25,2.4,.05,wh),48.8+s*11.7,31.9,.08)}}
 for(const [x,h] of [[-40,45],[55,45],[-154,7.5],[-2.4,7.5],[155,7.5]])R(screw(1.9,low),x,h);R(screw(1.9,low),145,20);R(cyl(2,.1,blk),149,30.5);

 /* ---------- underside: y is towards the front ---------- */
 const D=k.face(root,'bottom',0,.9*U,0),N=(o,x,d,z=0)=>put(D,o,x,88.5-d,z);
 {const g=new T.Group;for(const x of [-136.7,136.7])for(const d of [146,38.5])put(g,cyl(12.2,.9,rub,{top:11.9}),x,88.5-d,0);D.add(g)}
 for(const [x,d] of [[84.3,149.5],[84.3,45.6],[-71.8,137.8],[-71.8,46.8]]){N(ring(3.6,2.9,.15,dark),x,d);N(screw(2.6,met),x,d,-.3)}
 {const g=rbox(94.6,50.1,.15,.6,M('#8f9496',.6),.02);N(g,-9.6,46);P('rating',g,{zoom:7});const m=rbox(55,14.9,.15,.6,M('#8f9496',.6),.02);N(m,-84.4,28.4);P('mac',m,{zoom:6})}
}
