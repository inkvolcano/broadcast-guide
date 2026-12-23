/* 3D model of the JVC RM-LP250S (joystick) and RM-LP250M (iris wheel).
   Scale: 1 unit = 36 mm. Panel: x to the right, y towards the rear, z out of the plate, 0 in the middle of the 102 x 355 mm plate.
   Places on the panel from the drawings on pages 5 and 6 (panel.js), side outline from page 16, back from page 7. */
const U=1/36;
function buildLp(k,id){
 const T=k.T,PI=Math.PI,S=id=='s',root=k.group(null,0,-60*U,0),X=LP.X,Y=LP.Y;
 const M=(c,r=.5,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0});
 const cyc=o=>{o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));return o};
 const body=M('#0a0b0c',.7,.25),blk=M('#050606',.7,.2),dark=M('#070808',.55,.4),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),red=k.mat('#6d0f0b',{metalness:.3,roughness:.45,envMapIntensity:.4});
 const put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 /* normals: smooth inside 32 degrees, sharp beyond */
 const geo=(pos,idx,m)=>{if(pos.some(v=>!(v==v)))console.log('NaN skin',pos.length,pos.slice(0,3).join());const n=idx.length/3,fn=[],near={};const key=i=>[0,1,2].map(d=>Math.round(pos[i*3+d]*50)).join();const A=new T.Vector3,B=new T.Vector3,C=new T.Vector3;
  for(let f=0;f<n;f++){const [a,b,c]=[idx[f*3],idx[f*3+1],idx[f*3+2]];A.fromArray(pos,a*3);B.fromArray(pos,b*3);C.fromArray(pos,c*3);const v=B.sub(A).cross(C.sub(A));fn.push(v.clone());for(const i of [a,b,c])(near[key(i)]??=[]).push(f)}
  const u=fn.map(v=>v.clone().normalize()),P2=[],N=[],cos=Math.cos(32*PI/180);
  for(let f=0;f<n;f++){if(fn[f].lengthSq()<1e-9)continue;for(let j=0;j<3;j++){const i=idx[f*3+j],s=new T.Vector3;for(const q of near[key(i)])if(u[q].dot(u[f])>cos)s.add(fn[q]);s.normalize();P2.push(pos[i*3]*U,pos[i*3+1]*U,pos[i*3+2]*U);N.push(s.x,s.y,s.z)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P2,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return k.mesh(g,m)};
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const txt=(s,h,o={})=>k.text(s,{h:h*1.2*U,...o});

 const ext=(pts,d,m,holes=[])=>{const s=new T.Shape(pts.map(([a,b])=>new T.Vector2(a*U,b*U)));for(const h of holes)s.holes.push(h);return k.mesh(new T.ExtrudeGeometry(s,{depth:d*U,bevelEnabled:false,curveSegments:24}),m)};
 const circle=(x,y,r)=>{const p=new T.Path;p.absarc(x*U,y*U,r*U,0,2*PI);return p};
 const rrect=(w,h,r)=>{const o=[];for(const [cx,cy,a0] of [[w/2-r,h/2-r,0],[-w/2+r,h/2-r,PI/2],[-w/2+r,-h/2+r,PI],[w/2-r,-h/2+r,3*PI/2]])for(let i=0;i<=5;i++){const t=a0+i/10*PI;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return o};

 /* ---------- housing: side outline on page 16, in mm from the rear edge and above the table ---------- */
 {const side=[[21.6,67],[17.9,34.2],[77.4,29.7],[80.3,0],[330,0],[332.6,45.6]],g=ext(side,93.4,body);g.rotation.y=-PI/2;const w=new T.Group;w.add(g);put(root,w,46.7,0,-177);P('housing',w,{at:[-50*U,30*U,60*U],n:[-.8,.3,.6],zoom:13})}
 const pl=new T.Group;root.add(pl);pl.rotation.x=-PI/2+Math.atan(25/354);pl.position.set(0,59.5*U,0);
 const on=(o,x,y,z)=>put(pl,o,x,y,z);
 {const hs=[circle(X(311),Y(136),2.75),circle(X(315.5),Y(1817),2.75)],g=ext(rrect(102,355,2),3,body,hs);on(g,0,0,-3);P('plate',g,{at:[30*U,-150*U,0],n:[0,0,1],zoom:12})}

 /* ---------- main display in its slanted frame ---------- */
 {const g=new T.Group,yT=Y(156),yB=Y(370),L=Math.hypot(yT-yB,17.5),a=Math.atan2(17.5,yT-yB),f=new T.Group;on(g,0,yB,0);g.add(f);f.position.z=2.6*U;f.rotation.x=a;const q=y=>(Y(y)-yB)/(yT-yB)*L;
  const win=new T.Path([[X(102),q(327)],[X(527),q(327)],[X(527),q(188)],[X(102),q(188)]].map(([x,y])=>new T.Vector2(x*U,y*U)));
  put(f,ext([[X(80),0],[X(545),0],[X(560),L],[X(65),L]],3,body,[win]),0,0,-3);put(f,ext([[X(82),1],[X(543),1],[X(557),L-1],[X(68),L-1]],.6,blk),0,0,-3.2);
  /* bevel of the window */
  const pos=[],idx=[],o=[[102,327],[527,327],[527,188],[102,188]],n=[[112,314],[516.5,314],[516.5,204.5],[112,204.5]];o.forEach(([x,y],i)=>{pos.push(X(x),q(y),0);pos.push(X(n[i][0]),q(n[i][1]),-2)});for(let i=0;i<4;i++){const a=i*2,b=(i*2+2)%8;idx.push(a,b,a+1,b,b+1,a+1)}f.add(geo(pos,idx,M('#26292b',.5)));
  const d=LP.disp.main,sc=k.screen(d[2]/5.108*U,(q(204.5)-q(314))*U,1200,(c,W,H,s)=>lpScreen(c,'main',W,H,s.lp||lpStart(id)));put(f,sc,X(d[0]),(q(204.5)+q(314))/2,-1.9);
  put(f,txt('CONNECTED CAM STUDIO',4.2,{color:'#c5c9cc'}),0,q(345),.1);
  /* foot behind the frame */
  const ft=ext([[6,0],[6,.9],[28,9.9],[28,0]],84,dark);cyc(ft);const h=new T.Group;h.add(ft);put(g,h,-42,0,0);P('main',g,{at:[0,20*U,14*U],n:[0,-.35,1],zoom:8})}

 /* ---------- small displays ---------- */
 const ids={d1:'dm',d2:'dm',d3:'dm',d4:'dm',d5:'dm',d6:'dm',rec:'rec',blk:'black',id:'camid',d7:'shift',d8:'status',iris:'irisd',b9:'irisd'};
 for(const n in LP.disp){if(n=='main')continue;const [x,y,w,h]=LP.disp[n],W=w/5.108,H=h/5.054,g=new T.Group;g.add(k.frame(W*U,H*U,.35*U,.25*U,.5*U,blk));put(g,k.screen(W*U,H*U,Math.round(W*22),(c,A,B,s)=>lpScreen(c,n,A,B,s.lp||lpStart(id))),0,0,.12);on(g,X(x),Y(y),.02);if(ids[n])P(ids[n],g,{zoom:6})}

 /* ---------- keys, lit as in the product photo ---------- */
 const lit=[],keyM=()=>M('#808080',.55,.25),paint=(o,c,f=.17)=>o.traverse(q=>q.isMesh&&q.material.color.set(c).convertSRGBToLinear().multiplyScalar(f));   /* the kit gives each part its own copy of a material */
 const kid={M1:'m12',M2:'m12',M3:'m3',M4:'m46',M5:'m46',M6:'m46',M7:'shift',M8:'status',B7:'rec',B8:'stream',B9:'active',B10:'irispush',B11:'irismode',B13:'preview'};
 for(const n in LP.keys){const [x,y,w,h,r]=LP.keys[n],big=w>60,o=rbox(w/5.108,h/5.054,big?4.2:3.2,r/5.1,keyM(),.5);on(o,X(x),Y(y),0);lit.push(s=>paint(o,LCOL[lpKey(s,n)]));P(/^C/.test(n)?'cbtn':kid[n],o,{press:1,zoom:6})}
 {const [x,y,w,h,r]=LP.tally,o=rbox(w/5.108,h/5.054,.9,r/5.1,keyM(),.2);on(o,X(x),Y(y),0);lit.push(s=>paint(o,s.tally?LCOL.R:LCOL.w,s.tally?.2:.42));P('tally',o,{zoom:7})}
 for(let i=0;i<10;i++){const [x,y,w,h,r]=LP.led(i),o=rbox(w/5.108,h/5.054,.6,r/5.1,keyM(),.12);on(o,X(x),Y(y),0);lit.push(s=>paint(o,10-i<=s.leds?'#e6dcde':LCOL.off,.42));P('led',o,{at:[0,0,0],zoom:6})}
 {const g=new T.Group,pr=[[14.7,0],[14.7,3.6],[14.2,4.4],[13.4,4.7],[8.6,4.6],[7.6,4],[4,3.3],[0,3.2]].map(([a,b])=>new T.Vector2(a*U,b*U)),o=k.mesh(new T.LatheGeometry(pr,64),M('#8f8c8b',.6,.25));o.rotation.x=PI/2;g.add(o);on(g,X(LP.pad[0]),Y(LP.pad[1]),0);P('pad',g,{press:1,zoom:6})}
 /* knobs: skirt, ribbed cap and lit ring */
 for(const n in LP.knobs){const g=new T.Group,rg=ring(9,7.9,.5,M('#777777',.7,.2));g.add(rg);put(g,cyl(7.6,1.2,dark),0,0,.9);put(g,cyl(7.8,3.4,dark,{top:5.7}),0,0,2.1);put(g,cyl(5.5,9.2,M('#08090a',.5,.45),{top:4.9}),0,0,5.5);put(g,cyl(4.9,.5,dark,{top:4.4}),0,0,14.7);
  for(let i=0;i<18;i++){const t=i/18*2*PI,b=box(.5,.6,8.2,M('#0e0f10',.6,.4));b.rotation.z=t;put(g,b,5.25*Math.cos(t),5.25*Math.sin(t),10)}
  const [x,y]=LP.knobs[n];on(g,X(x),Y(y),0);lit.push(s=>paint(rg,lpRing(s,n),.3));P(n=='BLK'?'black':'knobs',g,{turn:1,zoom:6})}
 k.screens.push(q=>{const s=q&&q.lp;if(s&&s.model==id)lit.forEach(f=>f(s))});{const s=lpStart(id);lit.forEach(f=>f(s))}

 /* ---------- iris control ---------- */
 const [cx,cy,cw,ch]=LP.ctl,hw=cw/5.108/2,hh=ch/5.054/2,R=(hh*hh+100)/20,ctl=new T.Group;on(ctl,X(cx),Y(cy),0);
 /* arched block: from y0 to y1 on the arc, w wide */
 const arch=(x0,x1,m,y0=-hh,y1=hh,dr=0)=>{const p=[[y0,-.5]];for(let i=0;i<=72;i++){const y=y0+(y1-y0)*i/72;p.push([y,Math.sqrt((R+dr)**2-y*y)-(R-10)])}p.push([y1,-.5]);const g=ext(p,x1-x0,m),h=new T.Group;cyc(g);h.add(g);h.position.x=x0*U;return h};
 if(!S){ctl.add(arch(-hw,-10.2,red));ctl.add(arch(9.8,hw,red));ctl.add(arch(-10.2,9.8,red,-hh,-22.2));ctl.add(arch(-10.2,9.8,red,22.2,hh));for(const s of [-1,1])put(ctl,box(13,1.6,1.2,red),0,s*(hh+.6),.6);
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#1a1c1d';g.fillRect(0,0,64,64);g.strokeStyle='#4b5053';g.lineWidth=7;for(const q of [-64,0,64]){g.beginPath();g.moveTo(q,0);g.lineTo(q+64,64);g.moveTo(q+64,0);g.lineTo(q,64);g.stroke()}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(90,9);t.anisotropy=8;const wh=k.mesh(new T.CylinderGeometry((R+.1)*U,(R+.1)*U,19*U,120,1,true),k.mat('#4a4a4a',{map:t,roughness:.55,metalness:.2,envMapIntensity:.4}));wh.rotation.z=PI/2;const wg=new T.Group;wg.add(wh);const lim=new T.Plane(new T.Vector3(0,0,1),0);
  /* only the part above the plate is drawn */
  wh.geometry=new T.CylinderGeometry((R+.1)*U,(R+.1)*U,19*U,60,1,true,-.62,1.24);wh.rotation.set(0,0,PI/2);wh.geometry.computeBoundingSphere();const holder=new T.Group;holder.add(wh);holder.rotation.x=0;put(ctl,holder,-.2,0,10-R);
  t.repeat.set(16,9);k.screens.push(q=>{const s=q&&q.lp;if(s&&s.model==id)wh.material.map.offset.x=(s.leds-7)*.7})}
 else{const b2=M('#090a0b',.45,.5);ctl.add(arch(-hw,-6.6,b2));ctl.add(arch(-6.2,-2.4,b2,-hh,hh,-.8));ctl.add(arch(2.4,6.2,b2,-hh,hh,-.8));ctl.add(arch(-2.4,2.4,blk,-hh,hh,-3));ctl.add(arch(6.6,hw,b2));for(const s of [-1,1])put(ctl,box(13,1.6,1.2,b2),0,s*(hh+.6),.6);
  const st=new T.Group;put(ctl,st,0,0,10-R);const up=(o,z)=>put(st,o,0,0,z+R-10);
  up(box(4.4,12,14,b2),14);up(cyl(15.7,3.4,b2),18.5);for(let i=0;i<60;i++){const t=i/60*2*PI,q=box(.7,.8,3.2,dark);q.rotation.z=t;put(st,q,15.75*Math.cos(t),15.75*Math.sin(t),20.2+R-10)}
  up(cyl(14.5,33.5,M('#090a0a',.32,.7)),21.9);up(cyl(14.5,1.6,M('#090a0a',.32,.7),{top:12.6}),55.4);up(ring(8.3,6.6,.5,dark),57);up(cyl(6.6,.2,blk),57);up(cyl(5.7,.8,M('#1c1e20',.4)),57.1);up(box(1.2,3,.1,M('#c9cccd')),57.9);
  for(const [x,y] of [[.4,10.3],[-4.5,-9.7],[6.1,-9.7]])put(st,cyl(.7,.15,met),x,y,56.9+R-10);
  k.screens.push(q=>{const s=q&&q.lp;if(s&&s.model==id)st.rotation.x=(s.leds-7)*-.06})}
 P(S?'joystick':'wheel',ctl,{at:[0,0,(S?40:10)*U],n:[0,-.3,1],zoom:7});

 /* ---------- back: drawing on page 7, seen from behind ---------- */
 {const rp=new T.Group;put(root,rp,0,50.6,-177+19.75);rp.rotation.set(-Math.atan2(3.7,32.8),PI,0,'YXZ');const BX=p=>(p-827)/14,BY=p=>(300-p)/14,at=(i,o,x,y)=>{put(rp,o,BX(x),BY(y),.05);P(i,o,{zoom:4.5});return o};
  for(const x of [322.5,567])put(rp,(()=>{const g=new T.Group;g.add(ring(6,5.6,.1,M('#4a4e51',.6)));return g})(),BX(x),BY(315.5),.05);
  const plate=(pts,d,m)=>k.plate(pts.map(([a,b])=>[a*U,b*U]),d*U,m,.1*U);
  let g=new T.Group;g.add(rbox(12,30.7,.8,.8,met,.15));{const o=[[-3.7,8.2],[-2.6,8.4],[2.6,7.3],[3,6.7],[3,-6.7],[2.6,-7.3],[-2.6,-8.1],[-3.7,-7.6]];put(g,plate(o,5,met),-.1,0,.8);put(g,plate(o.map(([a,b])=>[a*.84,b*.93]),.15,M('#15171a',.7)),-.1,0,5.8)}
  for(let i=0;i<5;i++)put(g,cyl(.55,.12,blk),-1.55,5.95-i*2.9,5.95);for(let i=0;i<4;i++)put(g,cyl(.55,.12,blk),1.35,4.5-i*2.9,5.95);for(const s of [-1,1]){const h=cyl(3.1,4.6,met,{seg:6});h.rotation.z=PI/6;put(g,h,0,s*13,.8);put(g,cyl(1.6,.1,blk),0,s*13,5.4)}at('db9',g,811,302);
  g=new T.Group;g.add(cyl(4.5,.8,M('#1f4fa0',.5)));put(g,cyl(2,.9,M('#e8e8e4',.5)),0,0,.8);{const a=new T.Group;a.add(plate([[-.35,-1.2],[.35,-1.2],[.35,.2],[.95,.1],[0,1.6],[-.95,.1],[-.35,.2]],.15,blk));a.rotation.z=2.75;put(g,a,0,0,1.65)}
  '0123456789ABCDEF'.split('').forEach((c,i)=>{const t=-PI/2-i/16*2*PI,q=txt(c,1.15,{color:'#eef2f1'});q.rotation.z=t+PI/2+PI*0;put(g,q,3.2*Math.cos(t),3.2*Math.sin(t),.85)});at('selector',g,1004.5,141.5);
  g=new T.Group;g.add(rbox(8.5,3.6,.4,.8,met,.1));put(g,plate([[-3.6,0],[-2.9,1.1],[2.9,1.1],[3.6,0],[2.9,-1.1],[-2.9,-1.1]],.12,blk),0,0,.38);put(g,box(3.8,.25,.2,gold),0,0,.55);at('usb',g,1004.5,405);
  g=new T.Group;g.add(rbox(16,14,1,.6,met,.15));put(g,plate([[-6.5,5.6],[6.5,5.6],[6.5,-4.2],[2.2,-4.2],[2.2,-5.2],[-2.2,-5.2],[-2.2,-4.2],[-6.5,-4.2]],.15,blk),0,0,.95);for(let i=0;i<8;i++)put(g,box(.45,2.2,.12,gold),-3.5+i,4.2,1.12);at('lan',g,1196.5,322);
  g=new T.Group;{const h=cyl(5.2,1.8,met,{seg:6});h.rotation.z=PI/6*0;h.rotation.z=PI/2;g.add(h)}put(g,cyl(3.4,2.6,met),0,0,1.6);put(g,cyl(3.1,.1,blk),0,0,4.2);put(g,cyl(.75,.4,met),0,0,4.2);at('dc',g,1388.5,305);
  g=new T.Group;g.add(cyl(.8,.4,k.mat('#c7ced0',{roughness:.3})));at('led6',g,1346.5,415);g=new T.Group;g.add(rbox(3.3,1.6,.12,.75,blk,.03));at('reset',g,1411.5,419);g=new T.Group;g.add(cyl(.55,.1,blk));at('prog',g,1411.5,453);
  {const h=new T.Group;h.add(cyl(2.7,1.4,met));put(h,cyl(1.3,.1,blk,{seg:6}),0,0,1.4);put(rp,h,BX(991),BY(323),.05)}}
}
