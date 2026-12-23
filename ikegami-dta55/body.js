/* Ikegami DTA-55 triax adapter, in millimetres from the dimension drawings on PDF pages 20 and 21 (138.5 x 225 x 193.5 mm).
   X runs from the camera side (0) to the rear, Y is height above the foot. Across, W() turns a distance from the operator's edge (0 to 138.5, as in the rear view) into z. */
window.DTA_BODY=k=>{
 const T=k.T,q=1/30,OX=95,OY=110,K=BodyKit(k,q,OX,OY,k.scene),{add,v3,sh,ex,slab,rod,L,R,F,Rr,lean,at,poly,tx,cy,bx,rb,ring,screw,kn,sl,S}=K,W=w=>62.5-w;
 const B=k.mat('#111314',{roughness:.55,metalness:.15}),B1=k.mat('#0d0f10',{roughness:.62}),B2='#08090a',P=k.mat('#191c1e',{roughness:.7,metalness:.05}),P1=k.mat('#202427',{roughness:.7}),DK=k.mat('#1e2224',{metalness:.45,roughness:.45}),INK='#e9eceb',SC='#23272a',M=k.mat('#b9b8ad',{metalness:.7,roughness:.42});
 const Z=(pts,w0,w1,m,r=2,b=1.2)=>slab(pts,W(w1),W(w0),m,r,b);
 /* cover: outlines in x and y joined across the width, closed at the last one */
 const skin=(rings,m)=>{const R=rings.map(([w,pts,r])=>({z:W(w)*q,p:sh(pts,r).getPoints(8)})),n=R[0].p.length,pos=[],s=R[1].z>R[0].z,tri=(a,b,c)=>pos.push(...(s?[...a,...b,...c]:[...a,...c,...b])),pt=(r,i)=>[r.p[i%n].x-OX*q,r.p[i%n].y-OY*q,r.z];
  const cw=T.ShapeUtils.area(R[0].p)<0;for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const a=pt(R[j],i),b=pt(R[j],i+1),c=pt(R[j+1],i+1),d=pt(R[j+1],i);cw?(tri(a,c,b),tri(a,d,c)):(tri(a,b,c),tri(a,c,d))}
  const e=R[R.length-1],f=T.ShapeUtils.triangulateShape(e.p.slice(0,-1),[]);for(const t of f){const [a,b,c]=t.map(i=>pt(e,i));(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])>0==s?pos.push(...a,...b,...c):pos.push(...a,...c,...b)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return add(k.mesh(g,m))};

 // ---- housing
 Z([[.5,57.5],[.5,197],[124,197],[128,180],[131,125],[127,64],[116,57.5]],23,101,B1,3);
 Z([[2,56.5],[2,198.5],[110,198.5],[126,187],[132,130],[130,76],[116,56.5]],20.5,25,B,8,1);Z([[2,56.5],[2,198.5],[110,198.5],[126,187],[132,130],[130,76],[116,56.5]],100,105.5,B,8,1);
 Z([[115,103],[115,197.5],[180,197.5],[193.5,123.5,6],[160,104.5]],22,91,B,3,2);
 Z([[115,60],[115,104],[158.8,104],[152.2,66]],20,95,B,1,2);Z([[115,60],[115,94],[157,94],[152.2,66]],14.5,99,B,1,3);
 Z([[76,56.5],[116,56.5],[129,63,10],[131,69.5],[152.6,69.5],[142.6,11.5],[112,11.5]],8,112,B,1.5,2.5);
 for(const s of [1,0]){const f=s?L(W(14.4)):R(-W(99.1)),g=s?L(W(7.9)):R(-W(112.1));poly(f,[[131.5,70],[148.5,70],[148.5,76],[131.5,76]],1,B1,1,.3);at(f,screw(2.1,SC),[140,72.8],1);at(g,screw(2.1,SC),[82,53]);at(s?L(W(24)):R(-W(100)),screw(2,SC),[129.5,8])}
 // top deck with the raised plate that carries accessories
 Z([[0,199.5],[0,206],[158,206],[158,199.5]],22.5,102.5,B1,1.5,2.6);Z([[120,196.5],[120,206],[172,206],[178,201.5],[180,196.5]],23.5,90,B1,2,1.4);
 for(const [a,b] of [[16,45],[56,85],[95,125]])for(const w of [22.4,102.6])at(w<50?L(W(w)):R(-W(w)),rb(b-a,2.2,.3,.6,B2),[(a+b)/2,201.3]);
 {const g=new T.Group,G=(pts,a,b,m,r,v)=>{const o=ex(pts,b-a,m,r,v);o.position.set(-OX*q,-OY*q,W(b)*q);g.add(o)};
  G([[1.5,205.5],[2.5,217],[66,217.5],[80,211.3],[125,211.5],[141,205.5]],31,93.5,B,3,2.2);G([[5,216],[6,224.8],[9,224.8],[47,216.5]],36,89.5,B1,1.5,1.4);
  const t=k.face(g,'left',0,0,W(30.9)*q),u=k.face(g,'right',0,0,-W(93.6)*q);for(const [x,w,y,h] of [[15,9.5,209,6],[55.5,9,209,6],[72,16,208.5,5]]){k.put(t,rb(w,h,.3,1,B2),(x-OX)*q,(y-OY)*q,0);k.put(u,rb(w,h,.3,1,B2),(OX-x)*q,(y-OY)*q,0)}
  // ribs on the sloping top, seen from the rear
  const a=Math.atan2(8.3,38);for(let i=0;i<11;i++){const o=bx(38,1.1,2,B);o.rotation.z=-a;o.position.set((28-OX)*q,(220.5-OY)*q,W(39.5+i*4.7)*q);g.add(o)}
  const r=k.face(g,'rear',(127-OX)*q,0,0);k.put(r,rb(38,4.4,8,1,B2),(62.8-62.5)*q,(209-OY)*q,-3*q);
  add(g);k.part('shoe',g,{n:[.4,1,0],az:.6,el:.5,zoom:9})}
 // upper setscrews, upright, in front of the housing
 {const g=new T.Group;for(const w of [34,91]){const y0=196.5;slab([[-11,199],[-11,205.5],[3,205.5],[3,199]],W(w+6.5),W(w-6.5),DK,1.5,1);const v=(a,b,r,m)=>g.add(rod(v3(-5.5,a,W(w)),v3(-5.5,b,W(w)),r,m));v(196,209,5,S);v(207.5,208.8,4,DK);v(191,197,2,S)}add(g);k.part('screws',g,{n:[-.6,1,0],az:-1,el:.4,zoom:9})}

 // ---- operator side cover
 {const O=(t,b,x,l=0)=>[[l,b],[l,t],[x-19,t,12],[x-4,t-17,14],[x,125,40],[x-3,b+13,12],[x-13,b,10]];
  skin([[21,O(197.5,57.5,130.5),0],[20,O(197.5,57.5,130.5),0],[15,O(195,60,127),0],[10,O(185,68,124),0],[7.6,O(170,74.5,121),0],[7,O(167,77,118),0]],P);
  Z([[.3,94],[46,94,4],[50.5,97.5,3],[50.5,105,4],[56,110,4],[93,110,10],[102.5,117,10],[103,128,20],[98.5,176,10],[90,184.5,8],[.3,184.5]],1.8,13,P,3,2.6);
  const l=L(W(1.8)),l7=L(W(7));for(const y of [153,143,133,123]){const o=ex([[-.0+.5,y-2.5],[81.5,y-2.5,2.5],[81.5,y+2.5,2.5],[.5,y+2.5]],3,P1,0,1);o.position.set(-OX*q,-OY*q,W(2.9)*q);add(o)}
  at(l7,k.text('Ikegami',{h:9.5*q}),[84.5,99.5],.3);poly(l7,[[50.5,87.8],[50.5,90],[116,89.8],[116,86.6]],1,k.mat('#2f8fbe',{roughness:.5}),.2,.2);
  for(const [x,y,w] of [[10.5,190.5,14],[113,190.5,14],[10.5,65,12],[116,65,12]]){at(L(W(w)),rb(8,8.5,2,3.4,B2),[x,y],-1);at(L(W(w)),screw(3,SC),[x,y],1)}}
 // ---- far side cover
 {const O=(t,b,x)=>[[0,b],[0,t],[x-19,t,12],[x-4,t-17,14],[x,125,40],[x-3,b+13,12],[x-13,b,10]];
  skin([[104,O(197.5,57.5,131.5),0],[106,O(197.5,57.5,131.5),0],[111,O(195,60,127.5),0],[126,O(178,73,121),0],[127,O(177,74,120),0]],P);
  Z([[.3,74],[101,74,8],[111,81,7],[112.5,120,40],[109.5,168,8],[101,176,8],[.3,168]],110,138.3,P,3,3);
  Z([[.3,166],[.3,173],[93.5,180.5],[93.5,174]],116,128,P1,.8,.8);
  const r=R(-W(137.6));at(r,rb(31,30,.9,2.5,P1),[95.5,96]);at(r,k.text('3',{h:19*q}),[95,96.5],1);
  for(const [x,y,w] of [[11,190,112],[114,190,112],[11,64,113],[117,64,113]]){const f=R(-W(w));at(f,rb(8,8.5,4,3.4,B2),[x,y],-3);at(f,screw(3,SC),[x,y],1)}}

 // ---- front, the side that goes against the camera head
 {const f=F(.5),p=(w,y)=>[W(w),y];poly(f,[[91,83],[91,156],[83,164],[42,164],[42,65],[83,65],[83,75]].map(a=>p(...a)),.8,B,1,.2);
  const c=new T.Group;c.add(rb(15,76.5,3,1.4,DK));at(c,rb(10,55,2,.6,B2),[0,.4],3);at(c,bx(6.5,48,.6,'#1a1c1d'),[0,.4],5);const pins=[];for(const x of [-2,2])for(let i=0;i<24;i++)pins.push({p:[x*q,(-22.6+i*2)*q,5.7*q]});c.add(K.inst(new T.BoxGeometry(1.6*q,.9*q,.5*q),k.mat('#cfae5a',{metalness:.6,roughness:.4}),pins));
  for(const y of [-43.8,43])at(c,screw(2.4,S),[0,y]);k.part('headconn',at(f,c,p(62.5,112),.8),{zoom:8});
  at(f,rb(8,85,1.4,1,DK),p(38,119.5),.6);for(const y of [157.5,80.5])at(f,cy(1.1,.2,B2),p(35.5,y),2);
  for(const w of [71.5,53.5]){const o=new T.Group;o.add(ring(5,3.9,1.4,DK));o.add(cy(3.9,.5,B2));at(o,cy(1.5,.8,S),[0,0],.4);at(f,o,p(w,182.5))}for(const y of [174,76])at(f,cy(1.6,.2,B2),p(88.3,y))}
 // perforated housing underneath
 {Z([[52,57],[52,49.5],[86,7],[94,7],[94,31],[80,47],[64,54]],35,88.5,B,.6,.6);Z([[60,57],[78,57],[114,13],[116,6.5],[90,6.5],[90,34],[78,49]],37,87,B1,.6,.6);Z([[4,54],[4,57.5],[66,57.5],[66,54]],36,87.5,B1,.6,.5);
  const H=[[58.5,50],[63,50],[67,49],[71,48.5],[62.5,45.5],[66.5,45],[71,44.5],[75,44],[66,40.5],[70.5,40],[74.5,39.5],[79,39],[70,36],[74,35.5],[78.5,35],[82.5,34.5],[73.5,31],[77.5,30.5],[82,30.5],[86.5,30],[77.5,26.5],[81.5,26],[86,25.5],[90,25],[81,21.5],[85.5,21.5],[89.5,21],[85,17],[89,16.5],[88.5,12.5]];
  for(const f of [L(W(34.9)),R(-W(88.6))])for(const p of H)at(f,cy(1.55,.12,'#4a4f52'),p);
  const a=Math.atan2(34,42.5),n=k.face(k.scene,'front',(69-OX)*q,(28.25-OY)*q,0),i=k.group(n,0,0,0);i.rotation.x=a;at(i,rb(33,38,.6,.6,B2),[0,0],.3);for(const x of [-21,21])for(const y of [-22,22])at(i,screw(2,SC),[x,y]);
  Z([[7,52.5],[7,57],[20,57],[20,53.5]],56,69,DK,.6,.5)}
 // foot with the lower setscrews
 {Z([[119.8,3],[121,.5],[138.5,.5],[139.5,2],[139.5,12],[119.8,12]],24.5,99.5,B1,1,.8);const g=new T.Group;for(const w of [29,94.5]){g.add(rod(v3(110,7,W(w)),v3(120,7,W(w)),2.1,S));const f=k.face(g,'rear',(139.6-OX)*q,(7-OY)*q,-W(w)*0);k.put(f,cy(5,3,DK),-W(w)*q,0,0);k.put(f,screw(4,SC),-W(w)*q,0,3*q)}add(g);k.part('screwl',g,{n:[1,0,0],az:1.57,el:-.1,zoom:8})}

 // ---- operator side of the rear
 {const l=L(W(21.9));const h=new T.Group;h.add(cy(6,4,S));at(h,cy(4.2,8,S),[0,0],4);at(h,cy(6,2,S),[0,0],10);at(h,cy(1.8,.2,B2,{seg:6}),[0,0],12);k.part('hook',at(l,h,[153.3,191.5]));at(l,rb(11.5,3,.3,1.4,B2),[139,186]);
  poly(l,[[135,110],[135,181.5],[174.5,181.5],[177.5,178],[186.5,123.5],[157,110]],1,B1,3,.4);for(const c of [[138.5,179],[174,179],[183.3,126],[138.5,113]])at(l,screw(1.7,SC),c,1);
  const p=L(W(7.9)),o=new T.Group;o.add(rb(13,16,.8,3.6,B1));at(o,rb(8.6,11.4,.2,2.6,B2),[0,0],.8);at(o,sl(3.6,7.4,{at:0}),[0,0],-1);k.part('power',at(p,o,[108.8,35.6]),{zoom:5});
  const d=new T.Group;d.add(ring(3.5,2.6,.9,B2));d.add(cy(2.6,1.3,'#7d6f6a'));k.part('pled',at(p,d,[108.6,47]),{zoom:5});at(p,cy(1.2,.2,'#3fae5c'),[114,49]);at(p,cy(1.2,.2,'#c23a40'),[114,45]);
  tx(p,'ACTIVE',[122.6,49],2.6);tx(p,'STANDBY',[124.6,45],2.6);tx(p,'• BS',[120,39.3],2.6);tx(p,'• EXT',[121,31.4],2.6);tx(p,'POWER',[117,23],3)}
 // ---- far side: triax connector on its elbow, clamp
 {const g=new T.Group,D=new T.Vector3(.262,-.965,0),N=new T.Vector3(.965,.262,0),c=(t,s=0,w=113)=>v3(154+D.x*t+N.x*s,172.5+D.y*t+N.y*s,W(w)),bodyM=B,sl2=(pts,a,b,m,r,v)=>{const o=ex(pts,b-a,m,r,v);o.position.set(-OX*q,-OY*q,W(b)*q);g.add(o)},P2=(t,s)=>[154+D.x*t+N.x*s,172.5+D.y*t+N.y*s];
  g.add(rod(v3(154,172.5,W(90)),v3(154,172.5,W(95)),24.2,DK));
  const cap=[];for(let i=0;i<=16;i++){const a=Math.PI*i/16;cap.push([...P2(-Math.sin(a)*17,-Math.cos(a)*17),0])}sl2([...cap,[...P2(24,18.4),0],[...P2(30,18.4),0],[...P2(30,-18.4),0],[...P2(24,-18.4),0]],94.5,125,bodyM,0,2.5);
  // the part near the flange is deeper
  {const e=ex([[2,96],[2,123.5],[8,125],[30,131,4],[30,96]],34.8,bodyM,1.5,2),m4=new T.Matrix4().makeBasis(D,new T.Vector3(0,0,-1),N);m4.setPosition(v3(154-N.x*17.4,172.5-N.y*17.4,62.5));e.applyMatrix4(m4);g.add(e)}
  const f=k.face(g,'right',(154-OX)*q,(172.5-OY)*q,W(125)*q);k.put(f,cy(12.8,1,B1),0,0,0);for(const [x,y] of [[-2.5,9.5],[9.7,-2.2],[-7,-6.5]])k.put(f,screw(1.4,SC,0),-x*q,y*q,q);
  const e=k.face(g,'right',0,0,W(95)*q);for(const [x,y] of [[147.5,191],[174.2,168],[140.5,156]])k.put(e,screw(2.8,SC),(OX-x)*q,(y-OY)*q,0);
  const fl=k.box(37*q,3.4*q,37*q,M);fl.position.copy(c(31.4));fl.position.z=W(114.5)*q;fl.rotation.z=Math.atan2(D.y,D.x)+Math.PI/2;g.add(fl);
  for(const s of [-15,15])for(const w of [98,131]){const a=c(33,s,w);g.add(rod(a,c(35,s,w),2.8,S))}
  const cc=(t0,t1,r,m,r2)=>g.add(rod(c(t0,0,115),c(t1,0,115),r,m,r2));cc(33,35.5,13.4,M);cc(35.5,38.5,17.3,M);cc(38.5,41,16,M);cc(41,44,17,M);cc(44,49,14.8,M,13.6);cc(49,76.5,11.7,M);
  const ax=k.group(g,0,0,0);ax.position.copy(c(76.5,0,115));ax.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),D);const o=ring(11.7,9.6,1.8,M);ax.add(o);k.put(ax,cy(9.6,.2,B2),0,0,0);k.put(ax,ring(5.4,4.4,1.4,'#c9b98e'),0,0,0);k.put(ax,cy(1.3,1.6,'#d9b45a'),0,0,0);
  add(g);k.part('camera',g,{n:[0,0,-1],zoom:9,az:2.6,el:-.15});
  const u=R(-W(91.1));at(u,rb(10.5,14,8,.8,B1),[139.2,118]);at(u,screw(1.7,SC),[142,118],8);for(const y of [103,97.5]);
  const h=R(-W(112.1));at(h,ring(7.9,7.3,.5,B2),[105.3,37.6]);at(h,cy(7.3,.4,B1),[105.3,37.6]);at(h,cy(1.6,.2,B2),[92.8,47.8]);
  const m=new T.Group,bar=(pts,a,b,mt,r,v)=>{const s=ex(pts,b-a,mt,r,v);s.position.set(-OX*q,-OY*q,W(b)*q);m.add(s)};
  bar([[114.5,12],[114.5,44],[133.5,44],[133.5,12]],112,120.5,B1,1.2,.8);bar([[114.5,11.5],[114.5,30],[133.5,30],[133.5,11.5]],119,128.5,B1,1.2,.8);
  {const O=new T.Shape;O.absarc(0,0,8.8*q,0,Math.PI*2);const w=new T.Path;for(let i=0;i<48;i++){const a=-i/48*Math.PI*2,R=(i%4<2?6.6:4.9)*q;i?w.lineTo(Math.cos(a)*R,Math.sin(a)*R):w.moveTo(Math.cos(a)*R,Math.sin(a)*R)}w.closePath();O.holes.push(w);const r=k.mesh(new T.ExtrudeGeometry(O,{depth:19.5*q,bevelEnabled:false,curveSegments:24}),k.mat('#060707',{roughness:.9}));r.rotation.y=Math.PI/2;r.position.copy(v3(114.2,38.2,W(126.5)));m.add(r)}
  for(const x of [118,122,126,130]){const b=bx(.8,16,.6,B2);b.position.copy(v3(x,38,W(135.2)));m.add(b)}
  m.add(rod(v3(125,22,W(128)),v3(125,22,W(133.6)),6.3,DK));{const r=k.face(m,'right',0,0,W(133.6)*q);k.put(r,ring(6.3,5.6,.5,B2),(OX-125)*q,(22-OY)*q,0)}
  add(m);k.part('clamp',m,{n:[0,0,-1],zoom:8,az:2.6})}

 // ---- rear, upper panel
 const f0=Rr(177.6),lens=(id,w,c)=>{const o=rb(13.2,4.4,2.6,2,k.mat(c,{roughness:.35}));k.part(id,at(f0,o,[W(w),201.6]),{zoom:5,el:.25})};lens('gtally',41.8,'#7f938a');lens('rtally',71.7,'#98858a');
 {const y0=160,a=Math.atan2(12.5,73),C=Math.cos(a),U=lean(187.35,y0,-a),p=(w,y)=>[W(w),(y-y0)/C],u=(id,o,w,y,opt)=>k.part(id,at(U,o,p(w,y),1),{zoom:4.5,...opt}),t=(s,w,y,h=1.7,o)=>tx(U,s,p(w,y),h,1.15,o),ln=(w0,y0,w1,y1)=>at(U,bx(Math.abs(w1-w0)+.45,Math.abs(y1-y0)+.45,.1,INK),p((w0+w1)/2,(y0+y1)/2),1.05);
  at(U,rb(58.5,65,1,2.4,B1),p(56.8,163));at(U,rb(58.5,9.5,1,1.6,B1),p(56.8,125.2));
  for(const w of [30.5,83.5])for(const y of [192.3,134.5,126.5])at(U,screw(2.3,SC),p(w,y),1);
  for(const y of [191.6,136.6]){const z=p(0,y)[1],c=[[-21,0],[-20.4,7],[-15,11.4],[-8,12],[8,12],[15,11.4],[20.4,7],[21,0]].map(b=>new T.Vector3((b[0]-5.4)*q,z*q,b[1]*q));U.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c),44,1.8*q,10),k.mat('#0b0c0d',{roughness:.35})))}
  u('retsel',kn(4.6,5.4,{n:20,at:0}),37.7,176,{turn:1});t('RET SELECT',37.6,185.2,1.5);[['1',31,176],['2',32,179.4],['3',34.4,182],['4',37.8,183.1]].forEach(b=>t(b[0],b[1],b[2],1.4));
  t('INCOM\nFRONT VR',51.4,183,1.3);u('fvr',sl(3,6.2,{at:0}),51.4,176);[['1',178.6],['OFF',176],['2',173.6]].forEach(([s,y])=>t(s,53.6,y,1.35,{align:'left'}));
  t('REAR\nTALLY',65.3,183,1.3);u('rtsw',sl(3,6.2,{at:0}),65.3,176);t('ACT',67.5,178.6,1.35,{align:'left'});t('OFF',67.5,173.6,1.35,{align:'left'});
  t('CALL',77.7,182.1,1.7);ln(72.7,171.3,72.7,182);ln(82.8,171.3,82.8,182);ln(72.7,171.3,82.8,171.3);ln(72.7,182,74,182);ln(81.4,182,82.8,182);u('call',cy(3.8,3,'#1c1f21'),77.7,176.3,{press:1});
  ln(30,168,84.5,168);
  const hs=()=>{const g=new T.Group,s=sl(3,5.8,{at:0});s.rotation.z=-Math.PI/2;g.add(s);return g};u('lsi',hs(),37.7,161);u('lsp',hs(),51.6,161);t('L – B – R',37.6,164,1.5);t('L – B – R',51.6,164,1.5);
  ln(37.7,159,37.7,153);ln(51.6,159,51.6,153);ln(51.6,156.6,65.6,156.6);ln(65.6,156.6,65.6,153);
  for(const [id,w,s] of [['vinc',37.7,'INCOM'],['vp1',51.7,'PGM1'],['vp2',65.6,'PGM2']]){u(id,kn(4.4,8.4,{n:20,mark:'#e9eceb'}),w,149.7,{turn:1});t(s,w,141.2,1.9)}
  u('mic',sl(3,6.2,{at:0}),77.8,149);t('AUTO',80,151.6,1.35,{align:'left'});t('OFF',80,146.7,1.35,{align:'left'});t('MIC',77.8,144,1.4);t('HDST-1',43.2,126.2,2.3);t('HDST-2',69,126.2,2.3)}
 // headset connectors on the sloping face below
 {const V=lean(176.4,113.2,Math.atan2(32,17)),b=(m,n)=>{const g=new T.Group;g.add(ring(12,10.2,1.6,S));at(g,k.xlr(n,{r:10.2*q,male:m,m:S}),[0,0],0);return g};at(V,rb(58.5,33,.8,2,B1),[W(56.8),0]);for(const [id,w,m,n] of [['hd1',43.2,1,4],['hd2',69.2,0,5]]){k.part(id,at(V,b(m,n),[W(w),0],.8),{zoom:5,el:-.55,az:1.57});for(const s of [-1,1])at(V,screw(2,SC),[W(w+s*8.8),-s*11],.8)}}
 // ---- rear, lower panel
 {const y0=55,a=Math.atan2(16.4,94),C=Math.cos(a),U=lean(150.75,y0,a),p=(w,y)=>[W(w),(y-y0)/C],u=(id,o,w,y,opt)=>k.part(id,at(U,o,p(w,y),2),{zoom:5,...opt}),t=(s,w,y,h=1.9,o)=>tx(U,s,p(w,y),h,2.15,o),sc=(w,y,r=2.3)=>at(U,screw(r,SC),p(w,y),2),ln=(w0,y0,w1,y1)=>at(U,bx(Math.abs(w1-w0)+.45,Math.abs(y1-y0)+.45,.1,'#c9cfce'),p((w0+w1)/2,(y0+y1)/2),2.05);
  poly(U,[[14.5,69],[14.5,92],[20.5,96.5],[93.5,96.5],[98.5,92],[98.5,69],[106,69],[110.5,64.5],[110.5,15],[107,12.6],[96.5,12.6],[95.6,22.6],[28,22.6],[27,12.6],[12,12.6],[9,15],[9,64.5],[13.5,69]].map(b=>p(...b)),2,B,1.5,.6);
  for(const c of [[20,92.5],[93.5,92.5],[13.7,63.8],[107.3,63.8],[13.7,16.5],[107.3,16.5],[85.3,49],[85.3,26.2]])sc(...c);
  at(U,cy(1.3,.15,B2),p(66.5,85.6),2);at(Rr(158.9),screw(2.2,SC),[W(30.5),101],-.6);at(Rr(158.9),screw(2.2,SC),[W(83.5),101],-.6);
  const bn=()=>{const g=new T.Group;g.add(ring(8.2,7,1.4,B2));g.add(cy(7,1.8,S));{const o=k.bnc();o.scale.set(q*24,q*24,q*15);at(g,o,[0,0],1.6)};return g};
  u('qtv',bn(),28,77.6);t('Q-TV',28,88.5);u('monsdi',bn(),73,56.2);t('MON SDI',73,67);u('retsdi',bn(),73,38.6);t('RET / SDI-OUT',73,28.1,1.8);
  {const g=new T.Group;g.add(ring(5,2.6,2,DK));g.add(ring(2.9,1.8,3,S));g.add(cy(1.8,.4,B2));u('ear',g,58.6,77.6);t('EARPHONE',57.8,84.2,1.5)}
  const D3=[[-.31,.3],[.31,.3],[0,-.27]],D8=[[-.2,.52],[.2,.52],[-.55,.06],[.55,.06],[0,.1],[-.3,-.33],[.3,-.33],[0,-.6]];
  u('dcout',K.mp(6.3,D3,.13,6),87,77.6);t('DC OUT',87,87.1);u('rem',K.mp(7.9,D8,.08,6),96.3,56);t('REM',91,66);
  for(const [id,w,s] of [['mp1',38.2,-1],['mp2',45.8,1]]){const g=new T.Group;g.add(rb(4.8,7.8,.4,.3,B2));at(g,bx(4,3.4,2.2,'#2a5f9e'),[0,0],.4);u(id,g,w,60.6,{zoom:4});[['+12V',63.6],['OFF',60.6],['+48V',57.6]].forEach(([l,y])=>t(l,w+s*3.6,y,1.35,{align:s<0?'right':'left'}))}
  ln(38.2,56.4,38.2,53.4);ln(27.6,53.4,38.2,53.4);ln(45.8,56.4,45.8,54.6);
  for(const [id,w,s] of [['mic1',22.5,'MIC-1'],['mic2',45.2,'MIC-2']]){const g=new T.Group;g.add(ring(10.8,9,2,DK));at(g,k.xlr(3,{r:9*q,m:S}),[0,0],0);const l=rb(9.6,5.8,3,1.4,S);at(g,l,[0,13.8]);u(id,g,w,38);sc(w-8,48,2);sc(w+7.5,26.8,2);t(s,w+.6,25)}
  {const g=new T.Group;g.add(rb(22,24,1.2,1.6,M));at(g,k.xlr(4,{r:9*q,male:1,m:S}),[0,0],1);at(g,screw(2,S),[8.5,8.7],1.2);at(g,screw(2,S),[-8,-8.7],1.2);u('dcin',g,99.5,34.5);t('DC IN',102.6,20.6)}
  {const g=ex([[-31.5,9.5],[31.5,9.5],[31.5,2],[26,2],[26,-9.5],[-26,-9.5],[-26,2],[-31.5,2]],3,B1,.8,.5);k.part('flap',at(U,g,p(62,12.8),-1.6),{zoom:7})}}
};
