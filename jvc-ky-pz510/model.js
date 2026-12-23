/* 3D model of the JVC KY-PZ510 and its infrared remote control.
   Scale: 1 unit = 28 mm. Millimetres: x to the camera's left as seen from the front (right on screen), y up from the table, z towards the viewer, 0 at the pan axis.
   Outlines measured from the dimension drawing on page 56 (223 x 166.4 x 163 mm), connectors and lamps from page 17, underside from page 23, remote from page 19. */
const U=1/28,OX=-34,OY=78;
function buildCam(k,id){
 const T=k.T,PI=Math.PI,white=/^[n]?wu$/.test(id),root=k.group(null,OX*U,-OY*U,0);
 const M=(c,r=.5,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0});
 const body=white?M('#b4b4b0',.55):M('#141517',.5,.7),low=white?M('#94979a',.6):M('#2b2d30',.6),dark=M('#101113',.45,.7),bez=white?dark:M('#25282b',.45),line=white?M('#7e8385',.5):M('#565b60',.45),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),blk=M('#050606',.7,.2);
 const put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 /* normals: smooth inside 32 degrees, sharp beyond */
 const geo=(pos,idx,m)=>{if(pos.some(v=>!(v==v)))console.log('NaN skin',pos.length,pos.slice(0,3).join());const n=idx.length/3,fn=[],near={};const key=i=>[0,1,2].map(d=>Math.round(pos[i*3+d]*50)).join();const A=new T.Vector3,B=new T.Vector3,C=new T.Vector3;
  for(let f=0;f<n;f++){const [a,b,c]=[idx[f*3],idx[f*3+1],idx[f*3+2]];A.fromArray(pos,a*3);B.fromArray(pos,b*3);C.fromArray(pos,c*3);const v=B.sub(A).cross(C.sub(A));fn.push(v.clone());for(const i of [a,b,c])(near[key(i)]??=[]).push(f)}
  const u=fn.map(v=>v.clone().normalize()),P2=[],N=[],cos=Math.cos(32*PI/180);
  for(let f=0;f<n;f++){if(fn[f].lengthSq()<1e-9)continue;for(let j=0;j<3;j++){const i=idx[f*3+j],s=new T.Vector3;for(const q of near[key(i)])if(u[q].dot(u[f])>cos)s.add(fn[q]);s.normalize();P2.push(pos[i*3]*U,pos[i*3+1]*U,pos[i*3+2]*U);N.push(s.x,s.y,s.z)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P2,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return k.mesh(g,m)};
 /* closed rings [x,y,z], all with the same number of points; caps 1 first, 2 last */
 const skin=(R,m,caps=3)=>{const pos=[],idx=[],n=R[0].length;R.forEach(r=>r.forEach(p=>pos.push(...p)));for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const q=(j+1)%n,a=i*n,b=a+n;idx.push(a+j,a+q,b+j,a+q,b+q,b+j)}
  const cap=(i,f)=>{const pl=R[i],ax=pl.every(p=>Math.abs(p[1]-pl[0][1])<.01)?[0,2]:[0,1];const c=pl.map(p=>new T.Vector2(p[ax[0]],p[ax[1]]));T.ShapeUtils.triangulateShape(c,[]).forEach(t=>{const q=t.map(v=>i*n+v);const [A,B,C]=q.map(v=>new T.Vector3().fromArray(pos,v*3));const N=B.clone().sub(A).cross(C.clone().sub(A)),d=ax[1]==2?N.y:N.z;idx.push(...((d>0)==f?q:[q[0],q[2],q[1]]))})};
  if(caps&1)cap(0,false);if(caps&2)cap(R.length-1,true);return geo(pos,idx,m)};
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const txt=(s,h,o={})=>k.text(s,{h:h*1.2*U,...o});
 const FF=k.face(root,'left',0,0,0),FR=k.face(root,'right',0,0,0),FU=k.face(root,'bottom',0,0,0);
 const F=(o,x,y,z)=>put(FF,o,x,y,z),R=(o,x,y,z)=>put(FR,o,x,y,z),UN=(o,x,y,z)=>put(FU,o,x,z,y);   /* R: x as seen from behind. UN: y = distance below 0 */

 /* ---------- base ---------- */
 const E=5;
 const cutW=y=>{const lo=4,hi=33.5,r=9;if(y<lo||y>hi)return 0;const d=Math.max(0,lo+r-y,y-(hi-r));return 86-r+Math.sqrt(Math.max(0,r*r-d*d))};
 /* ring with the rear recess: the straight rear run is replaced by the pocket. Same number of points at every height. */
 const ringAt=(y,a,b,w)=>{const e2=E+1.5,zr=x=>-b*(1-(Math.abs(x)/a)**e2)**(1/e2),o=[],tr=Math.acos(Math.min(.97,87/a)**(e2/2)),n=60;   /* tr: angle where the rear edge reaches x = 87 */
  for(let i=0;i<=n;i++){const t=-tr+i/n*(PI+2*tr),c=Math.cos(t),s=Math.sin(t),e=s>0?E:e2;o.push([a*Math.sign(c)*Math.abs(c)**(2/e),y,b*Math.sign(s)*Math.abs(s)**(2/e)])}
  const W=w||80;[-W-.02,-W,-60,-40,-20,0,20,40,60,W,W+.02].forEach((x,i)=>o.push([x,y,i>0&&i<10&&w?-68.6:zr(x)]));return o.reverse()};
 const L=[[1.4,107.4,73.5],[2.2,108,74.2],[3.98,108.4,74.6]],lowR=[...L.map(([y,a,b])=>ringAt(y,a,b,0))];
 const ys=[4,5,6.5,8.5,11,13,14.5];ys.forEach(y=>{const f=(y-1.4)/13.1;lowR.push(ringAt(y,107.4+f*3.4,73.5+f*3.4,cutW(y)))});lowR.push(ringAt(20.3,111,77.2,cutW(20.3)));
 root.add(skin(lowR,low));
 const upR=[[20.6,111.5,77.5],[24.5,111.5,77.5],[27,111.5,77.5],[29.5,111.5,77.5],[31.5,111.5,77.5],[32.8,111.5,77.5],[33.5,111.5,77.5],[33.52,111.5,77.5],[35.6,111.5,77.5]].map(([y,a,b],i)=>ringAt(y,a,b,i==7?0:cutW(y)));
 root.add(skin(upR,body));
 root.add(skin([[35.6,110.6,76.6],[36.6,110.4,76.4],[38.3,109.4,75.4],[39.8,107.6,73.6],[40.7,104.5,70.8],[41.5,97,66],[42.4,90,58]].map(([y,a,b])=>ringAt(y,a,b,0)),body));
 /* vents, both sides */
 for(const s of [-1,1])for(const y of [32.3,29,25.7]){const g=new T.Group;put(g,rbox(62,2,1.2,1,blk,.05),0,0,0);for(let i=-6;i<7;i++)put(g,box(.7,2,.5,line),i*4.7,0,1);g.rotation.y=s*PI/2;put(root,g,s*111*(1-(35/77.5)**5*.12),y,-18);if(s>0&&y==29)P('vents',g,{zoom:9});else P('vents',g,{zoom:9})}
 /* front: window, lamps, microphones */
 {const w=new T.Group;put(w,rbox(71,11,.8,2,M('#0b0c10',.2,1),.2),0,0,0);const sc=k.screen(56*U,8*U,560,(g,W,H)=>{g.fillStyle='#2f35a8';g.fillRect(0,0,W,H);g.fillStyle='#aeb8ff';g.font='600 58px "Courier New",Courier,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('0 192.16',W/2,H/2+3)});put(w,sc,0,0,1.15);F(w,0,28.4,77.1);P('lcd',w,{zoom:8});
  const lamp=(c,x,i)=>{const g=new T.Group;g.add(cyl(1.1,.5,k.mat(c,{emissive:c,emissiveIntensity:.9})));F(g,x,28.4,78.2);P(i,g,{zoom:6})};lamp('#1d5b2c',-31,'standby');lamp('#9fc4ff',31,'power');
  for(const x of [-72,72]){const g=new T.Group;g.add(cyl(.9,.5,blk));g.add(ring(1.4,.9,.35,line));const z=77.5*(1-(72/111.5)**E)**(1/E);g.rotation.y=(x<0?-1:1)*Math.atan((77.5/111.5)*(72/111.5)**4/(z/77.5)**4);F(g,x,28.4,z-.1);P('mic',g,{zoom:7})}
  const t=txt('4K',4.6,{color:white?'#a7abab':'#a9afb2'});t.scale.x*=1.35;t.rotation.y=.07;F(t,54.5,28.4,77.25)}

 /* ---------- yoke: turns with pan ---------- */
 const pan=k.group(root,0,0,0);
 {const g=new T.Group;pan.add(g);const c=cyl(67.4,1.3,line,{seg:96});c.rotation.x=-PI/2;put(g,c,0,42.2,0);const d=cyl(67.2,3.4,body,{seg:96});d.rotation.x=-PI/2;put(g,d,0,43.5,0);
  const Zw=y=>y<50?66.7:y<85?(()=>{const t=(y-50)/35;const pts=[66.7,59,51.5,45.5,41,38,36.2,35.4];const f=t*7,i=Math.min(6,Math.floor(f));return pts[i]+(pts[i+1]-pts[i])*(f-i)})():y<128.5?35.4-.8*(y-85)/43.5:Math.sqrt(Math.max(.05,34.6**2-(y-128.5)**2));
  const X=y=>y<128?66.9-1.2*(y-43)/85:65.7-10.7*((y-128)/35)**1.9;
  /* cross-section: circle clipped at +-z, corners eased */
  const sect=(y)=>{const r=X(y),z=Math.min(Zw(y),r-.01),a=Math.asin(Math.min(1,z/r));return {r,z,a}};
  const k0=(i,b)=>Math.max(-b,Math.min(b,(i/22-1)*1.54));   /* fixed columns, cut off at the edge */
  const ez=(p,c,q)=>[1,2,3,4,5].map(i=>{const t=i/6,u=1-t;return [0,1,2].map(d=>u*u*p[d]+2*u*t*c[d]+t*t*q[d])});
  const full=y=>{const {r,z,a}=sect(y),o=[],f=Math.min(3.5,r*Math.cos(a)*.45),b=a-Math.min(3.5/r,a*.2),at=t=>[r*Math.cos(t),y,r*Math.sin(t)];
   for(const q of [0,1]){const w=q?-1:1,add=[];for(let i=0;i<=44;i++)add.push(at(k0(i,b)));add.push(...ez(at(b),at(a),[r*Math.cos(a)-f,y,z]));const x0=r*Math.cos(a)-f;for(let i=0;i<=8;i++)add.push([x0*(1-i/4),y,z]);add.pop();add.push(...ez([-x0,y,z],at(PI-a),at(PI-b)));o.push(...add.map(p=>[w*p[0],y,w*p[2]]))}return o.reverse()};
  const lv=[46.9,47.6,48.3,49,49.6,50.2,51,52,53,54,55,56,57,58,59,60,61,62,63,64];g.add(skin(lv.map(full),body));
  const inn=y=>y<84?21+Math.sqrt(Math.max(0,400-(84-y)**2)):41;
  const arm=(y,s)=>{const {r,z,a}=sect(y),q=inn(y),o=[],e=2.2,f=2.5,b=a-Math.min(2.5/r,a*.2),at=t=>[Math.max(r*Math.cos(t),q+e+f+.3),y,r*Math.sin(t)];for(let i=0;i<=44;i++)o.push(at(k0(i,b)));const c=at(a),m=[c[0]-f,y,z];o.push(...ez(at(b),c,m),m,[q+e,y,z],...ez([q+e,y,z],[q,y,z],[q,y,z-e]),[q,y,z-e],[q,y,-z+e],...ez([q,y,-z+e],[q,y,-z],[q+e,y,-z]),[q+e,y,-z],[m[0],y,-z],...ez([m[0],y,-z],[c[0],y,-z],at(-b)));return s>0?o.reverse():o.map(p=>[-p[0],p[1],p[2]])};
  const la=[64,64.5,65.5,67,69,72,76,80,84,90,100,115,128,134,140,146,151,155,158,160.5,162,162.8];for(const s of [-1,1])g.add(skin(la.map(y=>arm(y,s)),body));
  P('yoke',g,{at:[0,54*U,57*U],n:[0,0,1],zoom:11})}

 /* ---------- head: turns with tilt ---------- */
 const tilt=k.group(pan,0,126.9*U,0),H=new T.Group;tilt.add(H);
 const rr=(h,r,z,y0=0)=>{const o=[];for(const [cx,cy,a0] of [[h-r,h-r,0],[-h+r,h-r,PI/2],[-h+r,-h+r,PI],[h-r,-h+r,3*PI/2]])for(let i=0;i<=10;i++){const t=a0+i/10*PI/2;o.push([cx+r*Math.cos(t),y0+cy+r*Math.sin(t),z])}return o};
 {const sh=new T.Group;H.add(sh);sh.add(skin([[-61.2,30.6,14],[-60.2,31.4,14.6],[-58,32.2,15.4],[-57.6,33.2,16],[-54,35,18],[-49,37.4,20.5],[-45,38.6,21.6],[-42,39.1,22],[-.35,39.2,22]].map(([z,h,r])=>rr(h,r,z)),body));sh.add(skin([[-.35,38.7,21.6],[.0,38.7,21.6]].map(([z,h,r])=>rr(h,r,z)),blk,0));sh.add(skin([[0,39.2,22],[52,39.2,22],[57.6,39.2,22]].map(([z,h,r])=>rr(h,r,z)),body,1));
  for(const s of [-1,1]){const d=new T.Group;d.add(cyl(36,4,body,{top:32.6,seg:64}));d.rotation.y=s*PI/2;put(sh,d,s*36.9,0,0)}P('head',sh,{at:[0,39.3*U,-20*U],n:[0,.6,.5],zoom:10})}
 {const b=new T.Group;H.add(b);b.add(skin([[57.6,39,21.8],[59.2,38.9,21.7],[60.8,37.8,20.8],[61.8,36,19.4]].map(([z,h,r])=>rr(h,r,z)),bez,0));
  const s=new T.Shape(rr(36,19.4,0).map(p=>new T.Vector2(p[0]*U,p[1]*U))),h=new T.Path;h.absarc(0,0,31*U,0,2*PI,true);s.holes.push(h);const g=new T.ShapeGeometry(s,48);put(b,k.mesh(g,bez),0,0,61.8);
  const pr=[[31,61.8],[31,60.2],[29.8,60.2],[29.8,58.4],[28.6,58.4],[28.6,56.4],[27.5,56.4],[26.8,52],[24.6,52],[23.8,48],[21.6,48],[21,44]],lg=new T.LatheGeometry(pr.map(([r,z])=>new T.Vector2(r*U,z*U)),72);lg.rotateX(PI/2);const lm=k.mesh(lg,M('#0a0b0c',.35,.8));lm.material=lm.material.clone();lm.material.side=T.DoubleSide;b.add(lm);
  const gs=k.mat('#0b1614',{roughness:.05,metalness:.3,envMapIntensity:1.5});const sp=new T.SphereGeometry(34*U,48,20,0,2*PI,0,.66);sp.rotateX(PI/2);const gl=k.mesh(sp,gs);put(b,gl,0,0,17.5);put(b,ring(12.5,11.9,.3,M('#1a2a26',.3)),0,0,49.8);P('lens',b,{at:[0,-20*U,60*U],n:[0,0,1],zoom:9})}
 {const t=new T.Group,c=k.mat('#b02a10',{roughness:.6,envMapIntensity:.3});put(t,rbox(15,.8,9,1,c,.1),0,0,-9);put(t,rbox(15,4.6,.7,1,c,.1),0,-1.9,0);put(H,t,0,39.1,61.4);P('tally',t,{zoom:7,n:[0,.5,1]})}
 /* the working menu turns the camera */
 k.screens.push(s=>{const q=s?.ptz;if(!q)return;pan.rotation.y=-q.pan*PI/180;tilt.rotation.x=-q.tilt*PI/180});

 /* ---------- connectors, seen from behind ---------- */
 {const z=68.7,at=(i,g,x,y,o={})=>{R(g,x,y,z);P(i,g,{zoom:6,...o})};let g;
  g=new T.Group;g.add(cyl(1.3,.3,blk));g.add(ring(1.9,1.3,.3,line));at('restore',g,-81.5,15.4);
  const shell=(pts,d,m)=>k.plate(pts.map(([x,y])=>[x*U,y*U]),d*U,m,.1*U);
  g=new T.Group;{const o=[[-7.6,3],[7.6,3],[7.6,-.6],[5.6,-3],[-5.6,-3],[-7.6,-.6]];g.add(shell(o,.9,met));put(g,shell(o.map(([x,y])=>[x*.9,y*.8]),.3,blk),0,0,.85);put(g,box(10.6,1.3,.5,M('#26282a')),0,.4,1.1);for(let i=0;i<10;i++)put(g,box(.45,.3,.5,gold),-4.5+i,1.2,1.15)}at('hdmi',g,-67.5,15);
  g=new T.Group;g.add(cyl(6.3,1.2,met,{seg:48}));put(g,cyl(4.8,15.4,met,{seg:40}),0,0,1);put(g,cyl(3.9,.4,blk),0,0,16.3);put(g,cyl(1.7,.7,k.mat('#ece9e0')),0,0,16.4);put(g,cyl(.6,.9,gold),0,0,16.5);for(const s of [-1,1]){const p=cyl(1,1.6,met);p.rotation.y=s*PI/2;put(g,p,s*4.6,0,11.6)}at('sdi',g,-45.7,18.6);
  g=new T.Group;g.add(ring(2.6,1.8,.8,met));g.add(cyl(1.8,.2,blk));at('linein',g,-30.6,14.2);
  g=new T.Group;g.add(rbox(13,7.6,1,.6,M('#1b1d1f'),.1));for(let i=-1;i<2;i++){put(g,box(3.5,5.4,.3,blk),i*4,0,1.05);put(g,box(1.9,.7,.3,met),i*4,-.5,1.25)}at('rs485',g,-16.2,15);
  g=new T.Group;g.add(skin([rr2(4.5,1.7,0),rr2(4.5,1.7,1)],met));g.add(put(new T.Group,skin([rr2(3.9,1.15,0),rr2(3.9,1.15,.3)],blk),0,0,.8).parent);put(g,box(5.6,.7,.5,M('#3a3d40')),0,0,1.1);at('usb',g,-1.1,13.2);
  const din=()=>{const g=new T.Group;g.add(rbox(14.4,12.8,.7,.8,M('#17191b'),.1));put(g,ring(5.3,4.5,1.1,met),0,0,.7);put(g,cyl(4.5,.4,blk),0,0,.7);const pin=(x,y)=>put(g,cyl(.42,.4,gold,{seg:10}),x,y,1.1);for(const x of [-2.7,-.95,.95,2.7])pin(x,0);for(const x of [-1.6,1.6])pin(x,2.2);for(const x of [-1.3,1.3])pin(x,-2.2);put(g,box(1.7,1.1,.4,M('#2a2d30')),0,-3.6,1.1);return g};
  at('rs232out',din(),14.2,18);at('rs232in',din(),29,18);
  g=new T.Group;g.add(rbox(17.2,13.4,.8,.5,met,.1));put(g,box(12.2,8.8,.4,blk),0,-.6,.75);put(g,box(6.4,2.4,.4,blk),0,4.7,.75);for(let i=0;i<8;i++)put(g,box(.5,3,.3,gold),-3.6+i*1.03,-3,1);for(const [x,c] of [[-6.4,'#4fae52'],[6.4,'#d9a53a']])put(g,box(3,1.7,.5,k.mat(c)),x,5.2,.8);at('lan',g,48.4,17.2);
  g=new T.Group;g.add(rbox(9,10.6,1,1,M('#1b1d1f'),.1));put(g,ring(3.2,2.7,.3,line),0,0,1);put(g,cyl(2.7,.2,blk),0,0,1);put(g,cyl(.8,.8,met),0,0,1);at('dc',g,65.3,16.8);
  g=new T.Group;g.add(rbox(8.6,14,1,.8,M('#1b1d1f'),.1));{const r=rbox(6.4,11.4,1.8,.5,M('#0e0f10',.4,.8),.2);r.rotation.x=.12;put(g,r,0,0,.8);const a=box(.5,2.6,.1,'#e9eceb');a.rotation.x=.12;put(g,a,0,3,2.4);const b=ring(1.2,.8,.1,'#e9eceb');b.rotation.x=.12;put(g,b,0,-3,3.2)}at('switch',g,77.8,17.4)}
 function rr2(a,b,z){const o=[];for(const [c,t0] of [[a-b,-PI/2],[-(a-b),PI/2]])for(let i=0;i<=10;i++){const t=t0+i/10*PI;o.push([c+b*Math.cos(t),b*Math.sin(t),z])}return o}

 /* ---------- underside ---------- */
 {for(const s of [-1,1]){const f=new T.Group;const p=skin([rr2(48,7.4,0),rr2(48,7.4,1.8)],M('#0c0d0e',.9,.3));p.rotation.z=PI/2;f.add(p);UN(f,s*71,-1.2,-5);P('feet',f,{zoom:10})}
  for(const s of [-1,1])for(const z of [-32,40]){const h=new T.Group;h.add(ring(2.4,1.5,.3,line));h.add(cyl(1.5,.15,blk));UN(h,s*34,-1.35,z);P('m3',h,{zoom:8})}
  const t=new T.Group;t.add(ring(4.6,3.2,.35,met));t.add(cyl(3.2,.2,blk));UN(t,0,-1.35,6);P('tripod',t,{zoom:8});const h=new T.Group;h.add(cyl(1.7,.3,blk));UN(h,0,-1.35,19);root.add(h.parent==FU?new T.Group:h)}

 /* ---------- infrared remote control, standing next to the camera ---------- */
 const rem=k.group(root,163,0,0);rem.position.set(163*U,0,20*U);k.extra('remote',rem);
 {const cs=M('#1b1d20',.5),kb=M('#d9dcdc',.6),ink='#15181a',W='#e9eceb',r2=(hw,hh,r,z)=>{const o=[];for(const [cx,cy,a0] of [[hw-r,hh-r,0],[-hw+r,hh-r,PI/2],[-hw+r,-hh+r,PI],[hw-r,-hh+r,3*PI/2]])for(let i=0;i<=6;i++){const t=a0+i/6*PI/2;o.push([cx+r*Math.cos(t),84.05+cy+r*Math.sin(t),z])}return o};
  const c=new T.Group;rem.add(c);c.add(skin([r2(20,81,2.5,-20.8),r2(22.6,83.6,3,-16),r2(23,84.05,3,-6),r2(23,84.05,3,-1.2),r2(22.2,83.2,2.6,0)],cs));P('remote',c,{at:[0,8*U,0],zoom:9});
  const px=p=>(p-424.5)/3.15,py=p=>84.05+(270.5-p)/3.15;    /* drawing on page 19, picture pixels to mm */
  const K=(i,s,x,y,w,h,o={})=>{const g=new T.Group;g.add(rbox(w,h,1.6,o.r??.9,o.m||kb,.25));if(s)put(g,txt(s,o.h||2.6,{color:o.c||ink}),0,0,1.95);put(rem,g,px(x),py(y),0);P(i,g,{press:1,zoom:5.5});return g},lab=(s,x,y,h=1.7)=>{const t=txt(s,h,{color:W});put(rem,t,px(x),py(y),.15);return t};
  {const g=K('r-standby','',385,34,10,4.6);put(g,ring(1.25,.95,.1,ink),0,-.1,1.9);put(g,box(.35,1.3,.12,ink),0,.95,1.95)}{const l=cyl(.9,.4,k.mat('#5a1512'));put(rem,l,px(467),py(34),0)}
  lab('CAMERA SELECT',424,51,1.5);[380,409,438,467].forEach((x,i)=>K('r-select',String(i+1),x,63,7,3.4,{h:2}));
  lab('STD',385,76,1.4);lab('REV',423,76,1.4);[[1,385,89],[2,423,89],[3,462,89],[4,385,112],[5,423,112],[6,462,112],[7,385,135],[8,423,135],[9,462,135],[0,423,160]].forEach(([n,x,y])=>K('r-number',String(n),x,y,10,5.2,{h:3.4}));
  K('r-star','*',385,160,10,5.2,{h:4.4});K('r-hash','#',462,160,10,5.2,{h:3.4});
  ['F1','F2','F3','F4'].forEach((s,i)=>K('r-f',s,380+i*29.3,184,7,4.4,{h:2.4}));lab('AUTO TRACKING',424,214,1.4);lab('OFF',468,203,1.4);
  /* the cross and the four corner keys */
  {const poly=(i,p,s,x,y,h)=>{const g=new T.Group;g.add(k.plate(p.map(([a,b])=>[(px(a)-px(x))*U,(py(b)-py(y))*U]),1.6*U,kb,.2*U));if(s)put(g,txt(s,h,{color:ink}),0,0,1.95);put(rem,g,px(x),py(y),0);P(i,g,{press:1,zoom:5.5})};
   poly('r-pan',[[404,257],[444,257],[466,238],[448,219],[400,219],[382,238]],'▲',424,240,3);poly('r-pan',[[404,296],[444,296],[464,315],[448,332],[400,332],[384,315]],'▼',424,313,3);
   poly('r-pan',[[406,260],[406,293],[386,312],[367,293],[367,259],[381,240]],'◀',387,276,3);poly('r-pan',[[442,260],[442,293],[462,312],[481,293],[481,259],[467,240]],'▶',461,276,3);
   poly('r-home',[[411,263],[437,263],[437,290],[411,290]],'HOME',424,276,2);
   poly('r-preset',[[369,221],[397,221],[370,250]],'',378,230,2);poly('r-reset',[[479,221],[451,221],[478,250]],'',470,230,2);poly('r-return',[[369,331],[395,331],[370,305]],'',378,323,2);poly('r-menu',[[479,331],[453,331],[478,305]],'',470,323,2);
   const l=(s,x,y,h=1.6)=>put(rem,txt(s,h,{color:ink}),px(x),py(y),1.95);l('PRESET',384,226,1.3);l('RESET',465,226,1.3);l('↩',377,324,2.4);l('MENU',467,326,1.3)}
  lab('SLOW',383,360);lab('ZOOM',424,360);lab('FAST',464,360);for(const x of [385,462]){const g=K('r-zoom','',x,393,10,17);put(g,txt('+',4.4,{color:ink}),0,5.2,1.95);put(g,txt('−',4.4,{color:ink}),0,-5.4,1.95);put(g,ring(1.1,.75,.1,ink),.2,.3,1.9);const b=box(.4,1.4,.1,ink);b.rotation.z=-.8;put(g,b,-1,-1,1.95)}
  lab('L/R SET',380,432,1.6);lab('BACKLIGHT',424,432,1.6);lab('P/T RST',467,432,1.6);K('r-lr','',381,443,7,4.4);K('r-back','',424,443,16.4,4.4);K('r-ptrst','',467,443,7,4.4);
  ['AUTO','FAR','NEAR','MANUAL'].forEach((s,i)=>K('r-focus',s,380+i*29.3,465,7,4.4,{h:i==3?1.25:1.7}));lab('FOCUS',424,478,1.7)}
}
