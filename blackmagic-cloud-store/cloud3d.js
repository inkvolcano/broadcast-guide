/* 3D models of the Cloud Store family. Every position is in pixels of Blackmagic's own square-on pictures and drawings (technical specifications pages). Cloud Store Ultra uses HG_BUILD of the 100G converters, which have the same front. */
{
const LED={read:'#1be23c',write:'#ff1f1f',idle:null};
/* ring of light: a path in px, drawn as a tube of w px. returns set(colour) */
const ring=(k,f,pts,w,s,z,off='#23292c')=>{const T=THREE,sh=[],m=new T.MeshBasicMaterial({color:new T.Color(off).convertSRGBToLinear()}),g=new T.Group;for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),o=new T.Mesh(new T.PlaneGeometry(l,w*s),m);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,0);g.add(o)}for(const p of pts){const o=new T.Mesh(new T.CircleGeometry(w/2*s,14),m);o.position.set(p[0],p[1],0);g.add(o)}g.position.z=z;f.add(g);return c=>m.color.set(c||off).convertSRGBToLinear()};
const rrect=(x1,y1,x2,y2,r,n=6)=>{const o=[];for(const [cx,cy,a] of [[x2-r,y1+r,-Math.PI/2],[x2-r,y2-r,0],[x1+r,y2-r,Math.PI/2],[x1+r,y1+r,Math.PI]])for(let i=0;i<=n;i++){const t=a+i/n*Math.PI/2;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return o};
const usbSign=(k,b,s,c='#050607')=>{const T=THREE,g=new T.Group,m=new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear()}),A=(o,x,y)=>{o.position.set(x*s,y*s,0);g.add(o)},L=(x1,y1,x2,y2)=>{const l=Math.hypot(x2-x1,y2-y1),o=new T.Mesh(new T.PlaneGeometry(l*s,1.6*s),m);o.rotation.z=Math.atan2(y2-y1,x2-x1);A(o,(x1+x2)/2,(y1+y2)/2)};A(new T.Mesh(new T.CircleGeometry(3*s,18),m),-11,0);L(-11,0,10,0);A(new T.Mesh(new T.ShapeGeometry(k.shape([[9,-3.4],[15,0],[9,3.4]].map(p=>p.map(v=>v*s)))),m),0,0);L(-6,0,-1,5);L(-1,5,3,5);A(new T.Mesh(new T.CircleGeometry(2*s,14),m),4,5);L(-2,0,3,-5);L(3,-5,6,-5);A(new T.Mesh(new T.PlaneGeometry(4*s,4*s),m),7.5,-5);return g};
/* row of rear parts. u = px per mm */
const rear=(k,b,C,r,P,list,u,part)=>{const B={},q=u/2.7435,h=5.9*q;for(const [t,x,y,id,l,h2] of list){const at=(g,z=0)=>part(r,g,P(x,y),id,z);
  if(t=='iecf')at(b.iecf(l,h2));else if(t=='iec')at(b.iec(l,h2));else if(t=='xlr4')at(C.xlrm(4),1);else if(t=='rj')at(b.rj45(46.5*q,38*q));else if(t=='qsfp')at(HG_QSFP(k,b,b.s*u));else if(t=='led')b.put(r,C.led(),P(x,y),.4);
  else if(t=='bnc')(B[id]??=[]).push(P(x,y));else if(t=='hdmi')at(C.hdmi());else if(t=='usbc')at(C.usbc());else if(t=='dc')at(b.dc(l));else if(t=='tx')b.text(r,id,P(x,y),(l||h/q)*q);else if(t=='br')b.bracket(r,P,x,y,id,l,{h,end:7*q,up:true,tw:l.length*3.55*q+12})}
 for(const id in B){const g=b.bncs(B[id],q);r.add(g);k.part(id,g,{zoom:5})}};
/* 2.5 inch disk bay. x,y = middle, z0 = surface, in units of the 1U drawing times q */
const bay=(k,b,f,P,x,y,q,z0,set)=>{const T=THREE,s=b.s*q,g=new T.Group,S=(p)=>k.shape(p.map(v=>v.map(n=>n*s)).reverse());
 g.add(k.ext(S(rrect(-120.5,-40,120.5,40,15)),1.2*s,b.body('#1b1f21'),.3*s));k.put(g,k.ext(S([[-101,-23],[-101,24],[-62,24],[-46,32],[46,32],[62,24],[101,24],[101,-23],[62,-23],[46,-30],[-46,-30],[-62,-23]].map(([a,c])=>[a,c]).reverse()),.5*s,b.body('#07090a'),0),0,0,1.8*s);
 const disk=k.rbox(195*s,23*s,5*s,3*s,k.mat('#c9cdcf',{metalness:.35,roughness:.45,envMapIntensity:.5}),1*s);k.put(g,disk,0,.5*s,2.4*s);k.put(g,k.box(186*s,13*s,.6*s,k.mat('#eef0f1',{roughness:.5,envMapIntensity:.4})),0,.5*s,7.6*s);
 set.push(ring(k,g,rrect(-116.5,-36,116.5,36,12).concat([[ -104.5,-36]]).map(p=>p.map(v=>v*s)),7.4,s,2*s));b.put(f,g,P(x,y),z0/1);return g};
/* square end chassis with a rack front */
const RACK=m=>k=>{
 const T=THREE,W=1324,s=11/W,b=BM(k,s),C=b.io(2.7435),H=m.H,DP=m.DP,root=k.group(null,0,0,0),P=b.map(0,0,W,H),zF=DP/2*s,set=[],keys={};
 const F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,zF),part=(f,g,p,id,z=0,o={})=>{b.put(f,g,p,z);if(id)k.part(id,g,{zoom:4,...o})};
 k.put(root,k.box(1168*s,(H-3)*s,(DP-6)*s,b.body('#1f2325')),0,0,0);
 b.rack(F,P,W,H,m.u==1?[17,104.5]:m.u==2?[17,226]:[17,H-16.5],'#1c2022',{d:8,z:-9});
 if(m.f=='max'){b.dome(F,P,70,1254,H,12,8,'#1c1f22').position.z=22*s;
  const nm=(t,x,x2,y,h,c)=>{const q=k.text(t,{h:h*s,color:c,align:'left',w:600});q.scale.x=(x2-x)*s/q.geometry.parameters.width;b.put(F,q,P(x,y),21.4)};nm('Blackmagic',80,148,17,12.5,'#f29a1c');nm('Cloud Store Max',79,203,33,15.5,'#f4f6f6');nm('24TB',208,247,33,15.5,'#8f9699');
  {const g=new T.Group;g.add(k.rbox(53*s,57*s,1*s,5*s,b.black(),.2*s));k.put(g,k.rbox(49*s,53*s,3*s,4*s,b.body('#1b1f21'),.8*s),0,0,.6*s);k.put(g,usbSign(k,b,s),0,0,4.6*s);part(F,g,P(106,85.5),'usb',18.5)}
  for(const [t,y,id] of [['MENU',27.5,'menu'],['SET',61,'set'],['LOCK',94,'lock']]){const g=b.tile(35,26,t,{c:'#121516',tc:'#eef1f1',h:7.4,d:5});keys[t]=g;part(F,g,P(991,y),id,19.4,{press:1})}
  part(F,b.display(129,97,(c,a,z,st)=>IPC_LCD(c,a,z,st?.lcd||{cloud:{n:'Cloud Store Max'}})),P(1099.5,59.5),'lcd',20.5);part(F,b.spin(24.5,20),P(1202,60),'knob',21.4,{turn:1});
  k.screens.push(st=>{const l=st?.lit||{};for(const t in keys)keys[t].userData.lit(l[t]=='red'?'#c5221c':l[t]?'#4b5558':null)})}
 else if(m.f=='dock4'){b.dome(F,P,70,1254,H,8,8,'#1c1f22').position.z=20*s;const G=new T.Group;[234,503,820.5,1089.5].forEach((x,i)=>{const g=bay(k,b,F,P,x,60,1,17,set);k.part('bays',g,{zoom:5})})}
 else if(m.f=='backup'){b.dome(F,P,70,1254,H,8,8,'#1c1f22').position.z=20*s;for(let i=0;i<8;i++){const g=new T.Group,S=(p)=>k.shape(p.map(v=>v.map(n=>n*s)));
   g.add(k.ext(S(rrect(-62,-166,62,166,14)),1.2*s,b.body('#1a1e20'),.3*s));k.put(g,k.ext(S([[-40,-146],[40,-146],[40,-72],[50,-58],[50,62],[40,78],[40,146],[-40,146],[-40,78],[-50,62],[-50,-58],[-40,-72]]),.5*s,b.body('#060809'),0),0,0,1.8*s);
   k.put(g,k.box(38*s,270*s,4*s,b.body('#0d1011')),-22*s,1*s,2.4*s);const mt=k.mat('#a4a9ac',{metalness:.45,roughness:.42,envMapIntensity:.55});k.put(g,k.rbox(40*s,281*s,7*s,5*s,mt,1.4*s),16*s,0,2.4*s);k.put(g,k.box(7*s,252*s,1*s,k.mat('#d3d6d7',{metalness:.4,roughness:.6,envMapIntensity:.4})),2*s,0,10*s);
   for(const y of [78,-68])k.put(g,k.rbox(12*s,42*s,3*s,3*s,b.body('#1a1e20'),.4*s),-26*s,y*s,6*s);
   set.push(ring(k,g,rrect(-59,-163,59,163,12).concat([[47,-163]]).map(p=>p.map(v=>v*s)),7,s,2*s));part(F,g,P(159.8+143.45*i,183),'bays',17,{zoom:4})}
  for(const x of [24.5,1299.5])b.put(F,k.mesh(new T.CircleGeometry(4*s,20),b.black()),P(x,182),.2);
  /* security bar, an optional part from the box */
  {const g=new T.Group;k.put(g,k.rbox(1202*s,21*s,8*s,2*s,b.body('#2a2f32'),.6*s),0,0,26*s);for(const q of [-1,1]){k.put(g,k.rbox(38*s,31*s,8*s,3*s,b.body('#23282b'),.6*s),q*640*s,0,.6*s);k.put(g,k.box(24*s,31*s,32*s,b.body('#23282b')),q*612*s,0,17*s);k.put(g,b.screw(12,1,'#30363a'),q*637.5*s,0,8.8*s)}b.put(F,g,P(662,182),0);k.part('bar',g,{zoom:9});k.extra('bar',g)}}
 else{/* media docks: three octagonal bays */
  const dy=m.ug?60:0,Y=y=>y+dy,top=m.ug?57:0,front=18;
  if(!m.ug)b.dome(F,P,70,1254,H,14,8,'#22272a').position.z=26*s;
  else{k.put(F,k.ext(k.shape([[70,57],[1254,57],[1254,306],[70,306]].reverse().map(p=>P(...p))),20*s,b.body('#22272a'),1*s),0,0,2*s);
   /* slanted bars over a hexagon mesh, above and below the bays */
   const cv=document.createElement('canvas');cv.width=2368;cv.height=226;const g=cv.getContext('2d');g.fillStyle='#24292c';g.fillRect(0,0,2368,226);for(let r=-1;r<8;r++)for(let i=-1;i<82;i++){const x=(i+(r&1?.5:0))*30,y=r*26+12;g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;g.lineTo(x+13.6*Math.cos(t),y+13.6*Math.sin(t))}g.closePath();g.fillStyle='#030404';g.fill();g.strokeStyle='#3a4145';g.lineWidth=1.5;g.stroke()}
   const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;
   for(const q of [0,1]){const y0=q?307:1,y1=q?362:56;k.put(F,new T.Mesh(new T.PlaneGeometry(1184*s,55*s),new T.MeshBasicMaterial({map:t,toneMapped:false})),0,P(0,(y0+y1)/2)[1],3*s);
    const bars=[];for(const sx of [-1,1])for(let n=-1;n<14;n++){const X=h=>n*49-6+(1-h)*55*.97,pts=[];const at=(u,h)=>[u,h];let p=[[X(1),1],[X(1)+21,1],[X(0)+21,0],[X(0),0]];const cl=(poly,lim,sg)=>{const o=[];poly.forEach((a,i)=>{const c=poly[(i+1)%poly.length],ia=sg*(a[0]-lim)<=1e-6,ic=sg*(c[0]-lim)<=1e-6;if(ia)o.push(a);if(ia!=ic){const t=(lim-a[0])/(c[0]-a[0]);o.push([lim,a[1]+(c[1]-a[1])*t])}});return o};p=cl(cl(p,0,-1),589,1);if(p.length<3)continue;
      /* h = 1 is the edge of the case: on top the bars run down towards the middle */
      const w=p.map(([u,h])=>{const v=589-u;return P(662+sx*v,q?y1-(1-h)*(-1)*0-(h?0:55):y0+(h?0:55))});let a=0;w.forEach((c,i)=>{const d=w[(i+1)%w.length];a+=c[0]*d[1]-d[0]*c[1]});if(a<0)w.reverse();bars.push([new T.ExtrudeGeometry(k.shape(w),{depth:13*s,bevelEnabled:false})])}
    F.add(b.merge(bars.map(([g])=>[g,0,0,3*s]),b.body('#24292c')))}
   for(const y of [1.2,361.8])k.put(F,k.box(1184*s,2.4*s,16*s,b.body('#1c2022')),0,P(0,y)[1],8*s);for(const x of [71.5,1252.5])k.put(F,k.box(3*s,H*s,16*s,b.body('#1c2022')),P(x,0)[0],0,8*s)}
  const oct=(a,h1,h2,cx,cy)=>[[-a+cx,-h2],[-a+cx,h2],[-a+cx+(a-cy),h1],[a-cx-(a-cy),h1],[a-cx,h2],[a-cx,-h2],[a-cx-(a-cy),-h1],[-a+cx+(a-cy),-h1]];
  [284.5,662,1039.5].forEach((x,i)=>{const g=new T.Group,S=p=>k.shape(p.map(v=>v.map(n=>n*s)).reverse()),z0=m.ug?23:24,mid=121.5,E=(a,c,h1,h2,d,col,z)=>k.put(g,k.ext(S([[-a,-h2],[-a,h2],[-c,h1],[c,h1],[a,h2],[a,-h2],[c,-h1],[-c,-h1]].reverse()),d*s,b.body(col),.8*s),0,0,z*s);
   E(174,112,117,64,2,'#191d1f',0);E(162,106,110,72,2,'#2a3033',2.2);E(136,92,94,58,.6,'#0b0e0f',4.4);
   const q=(X,Yy)=>[(X-284.5)*s,(mid-Yy)*s],path=[[240,17],[183,17],[132.5,50],[132.5,191],[183,226],[386,226],[436.5,191],[436.5,50],[386,17],[329,17]];set.push(ring(k,g,path.map(p=>q(...p)),5.6,s,5.4*s,'#3a4246'));
   /* release latch */
   {const l=new T.Group;l.add(k.ext(S([[-29,-14],[29,-14],[20,14],[-20,14]].map(([a,c])=>[a,-c])),4*s,b.body('#22282a'),.6*s));k.put(l,k.rbox(42*s,17*s,4*s,2*s,b.body('#303639'),.8*s),0,3*s,3.6*s);const tri=k.mesh(k.shape?new T.ShapeGeometry(k.shape([[-5,-2.4],[5,-2.4],[0,3]].map(p=>p.map(v=>v*s)))):0,new T.MeshBasicMaterial({color:new T.Color('#c9cdcd').convertSRGBToLinear()}));k.put(l,tri,0,4*s,8.6*s);k.put(g,l,0,(mid-25)*s,5*s);if(i==1)k.part('latch',l,{zoom:3});else k.part('latch',l)}
   const load=m.ug||i==1;
   if(load){/* a Media Module in the bay, as in the product picture */
    const M=new T.Group,bd=(w,h,d,c,r=3)=>k.rbox(w*s,h*s,d*s,r*s,b.body(c),1*s),y=v=>(mid-v)*s;k.put(M,k.ext(S([[-130,-90],[130,-90],[130,66],[104,88],[-104,88],[-130,66]].reverse()),4*s,b.body('#1c2022'),1*s),0,-2*s,5*s);k.put(M,bd(216,98,6,'#16191b'),0,y(108),9*s);
    k.put(M,k.ext(S([[-106,-44],[-106,34],[-96,44],[-34,44],[-22,38],[22,38],[34,44],[96,44],[106,34],[106,-44]].reverse()),9*s,b.body('#2a2f32'),2*s),0,y(110),14*s);k.put(M,bd(42,72,2,'#202527'),0,y(112),24*s);
    for(const q2 of [-1,1]){const l=new T.Group;l.add(k.rbox(21*s,38*s,.6*s,2*s,k.mat('#e99a16',{roughness:.6,envMapIntensity:.3}),0));const tx=k.text('M.2',{h:15*s,color:'#1a1206',w:700});tx.rotation.z=Math.PI/2;tx.position.z=1*s;l.add(tx);k.put(M,l,q2*59*s,y(111),25.4*s);const t2=k.text('PCIe SSD',{h:5*s,color:'#e99a16',w:600});t2.rotation.z=Math.PI/2;k.put(M,t2,(q2*59+15)*s,y(111),25.6*s);for(let j=0;j<6;j++)k.put(M,k.box(14*s,2*s,1.4*s,b.body('#15191a')),q2*96*s,y(82+j*10),25*s)}
    k.put(M,bd(214,30,5,'#121516'),0,y(199),8*s);for(let j=0;j<15;j++)k.put(M,k.box(3.4*s,22*s,4*s,b.body('#3a4144')),(j-7)*13.8*s,y(199),13*s);g.add(M);if(!m.ug||i==0)k.part('module',M,{zoom:4});else k.part('module',M)}
   else{const y=v=>(mid-v)*s;k.put(g,k.box(246*s,96*s,1.5*s,b.body('#141819')),0,y(113),5*s);k.put(g,k.box(262*s,34*s,1*s,b.body('#101314')),0,y(45),5*s);for(const X of [181,390]){k.put(g,b.screw(7,0,'#1c2123'),(X-284.5)*s,y(50),6*s)}for(const X of [160,409])k.put(g,k.rbox(20*s,32*s,5*s,2*s,b.body('#1a1f21'),.6*s),(X-284.5)*s,y(151),5*s);for(let j=0;j<16;j++)k.put(g,k.box(5*s,46*s,3*s,b.body('#23292b')),(j-7.5)*12.6*s,y(190),5*s)}
   part(F,g,P(x,Y(mid)),'bays',z0,{zoom:5})})}
 /* rear plate */
 k.put(R,k.box(1166*s,(H-5)*s,1*s,b.body('#1b1e20')),0,0,-.5*s);const r=k.group(R,0,0,0);b.line(r,P,[[76,4.5],[1248,4.5]],'#0b0c0d',1.6);
 if(m.rv){const cv=document.createElement('canvas'),z=4096/1180;cv.width=4096;cv.height=Math.round(H*z);const g=cv.getContext('2d');for(const [y,x0,x1,n] of m.rv)for(let i=0;i<Math.round(n);i++){const x=(x0+(x1-x0)*i/(Math.round(n)-1)-662+590)*z,yy=y*z;g.beginPath();for(const [a,c] of [[0,-5.9],[5.2,-3],[5.2,3],[0,5.9],[-5.2,3],[-5.2,-3]])g.lineTo(x+a*z,yy+c*z);g.closePath();g.fillStyle='#010202';g.fill();g.strokeStyle='#33383b';g.lineWidth=z*.5;g.stroke()}const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;k.put(r,new T.Mesh(new T.PlaneGeometry(1180*s,H*s),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false})),0,0,.2*s)}
 rear(k,b,C,r,P,m.rear,2.7435,part);
 /* sides: x = px behind the front of the ears */
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,584*s),A=(o,x,y,z)=>b.put(g,o,[(DP/2-x)*s*n,(H/2-y)*s],z),e=m.u==3&&m.ug?130:m.f=='max'?116:130;
  k.put(g,k.box(e*s,(H-1)*s,7*s,b.body('#1c2022')),(DP/2-e/2)*s*n,0,3.5*s);for(const [x,y] of m.scr)A(b.screw(12,0,'#25292b'),x-(m.ug?28:m.f=='max'?48:8),y,7);for(const [x,y,c] of m.rs)A(b.screw(c?8:5.5,c,'#121516'),x-(m.ug?28:m.f=='max'?48:8),y,.2);
  if(m.vent){const [x,,w,h,p]=m.vent;A(b.vent(w,h,p),x-(m.f=='max'?48:8),m.f=='max'?62:m.f=='dock4'?63:m.f=='media'?155:187,.3)}}
 k.screens.push(st=>set.forEach((f,i)=>f(LED[st?.led?.[i]]??null)));
 return b};
/* desk models: Cloud Store Mini and Cloud Dock 2 */
const MINI=m=>k=>{const T=THREE,D=m.bays,W=D?1190:1324,H=D?250:277,DP=D?1088:894,u=D?1190/210.3:1324/210.8,s=8/W,b=BM(k,s),C=b.io(u),q=u/2.7435,root=k.group(null,0,0,0),P=b.map(0,0,W,H),set=[];
 const F=k.group(k.face(root,'left',0,0,0),0,0,DP/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,DP/2*s),part=(f,g,p,id,z=0,o={})=>{b.put(f,g,p,z);if(id)k.part(id,g,{zoom:3,...o})};
 k.put(root,k.box((W-12)*s,(H-10)*s,DP*s,b.body('#1f2325')),0,3*s,0);b.dome(F,P,0,W,H,D?18:20,D?30:34,'#1d2123').position.z=(D?48:53)*s;
 for(const x of [D?225:140,D?970:1185])for(const z of D?[-1,1]:[-1,1]){const g=k.mesh(b.lathe([[58,0],[52,10],[34,12],[0,12]],36),b.body('#0c0e0f'));g.rotation.x=Math.PI/2;g.position.set((x-W/2)*s,-(H/2-2)*s,z*(D?378:275)*s);root.add(g)}
 const z=D?47:52;
 if(D){[317,872.5].forEach(x=>{const g=bay(k,b,F,P,x,125,2.068,z-2,set);k.part('bays',g,{zoom:4})})}
 else{const nm=(t,x,x2,y,h,c)=>{const o=k.text(t,{h:h*s,color:c,align:'left',w:600});o.scale.x=(x2-x)*s/o.geometry.parameters.width;b.put(F,o,P(x,y),z-1)};nm('Blackmagic',24,178,36,27,'#f29a1c');nm('Cloud Store Mini',22,306,72,35,'#f4f6f6');nm('16TB',316,400,72,35,'#8f9699');
  const g=new T.Group;g.add(k.rbox(122*s,131*s,2*s,12*s,b.black(),.4*s));k.put(g,k.rbox(116*s,113*s,7*s,10*s,b.body('#1f2426'),1.6*s),0,-7*s,1*s);k.put(g,(()=>{const o=usbSign(k,b,2.2*s);return o})(),0,-7*s,9.8*s);part(F,g,P(84,195),'usb',z-11);
  const l=k.mesh(new T.CircleGeometry(6*s,24),new T.MeshBasicMaterial({color:'#ffffff'}));part(F,l,P(1284,233),'light',z-8)}
 k.put(R,k.box((W-26)*s,(H-22)*s,1*s,b.body('#1b1e20')),0,4*s,-.4*s);const r=k.group(R,0,0,0),off=D?362:393;b.line(r,P,[[10,9],[W-10,9]],'#0a0b0c',4);
 rear(k,b,C,r,P,(D?[['iec',87,451,'power',134,172],['rj',254,494,'eth10'],['rj',376,494,'eth10'],['usbc',521,557,'usb'],['hdmi',660,545,'hdmi'],['br',189,441,582,'10G ETHERNET'],['tx',521,582,'ETHERNET VIA USB'],['tx',660,582,'MONITOR OUT']]
  :[['iec',94,520,'power',149,193],['dc',239,571,'dc',32],['rj',354,568,'eth10'],['rj',482,568,'eth1'],['usbc',625,602,'usbb'],['hdmi',769,590,'hdmi'],['tx',239,633,'+12V DC'],['tx',354,633,'10G ETHERNET'],['tx',482,633,'1G ETHERNET'],['tx',625,633,'ETHERNET VIA USB'],['tx',769,633,'MONITOR OUT']]).map(v=>{v=v.slice();if(v[0]=='br')v[3]-=off;else v[2]-=off;return v}),u,part);
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,(W/2-6)*s),A=(o,x,y,zz)=>b.put(g,o,[((D?592:500)-x)*s*n,(H/2-y)*s],zz);A(b.vent(D?775:492,D?182:200,D?20.7:23.5),D?628:515,D?122:138,.4);for(const x of D?[203,1053]:[226,800])A(b.screw(19,1,'#121516'),x,D?123:137,.2)}
 k.screens.push(st=>set.forEach((f,i)=>f(LED[st?.led?.[i]]??null)));return b};
/* Cloud Pod */
const POD=m=>k=>{const T=THREE,W=998,s=5.2/W,u=998/127,b=BM(k,s),C=b.io(u),root=k.group(null,0,0,0),D=1267,X=x=>(D/2-(x-15))*s,Y=y=>(102-y)*s,bm=c=>b.body(c),P=(x,y)=>[(x-499)*s,(102-y)*s];
 const slab=(pts,w,c,bv=0)=>{const g=new T.ExtrudeGeometry(k.shape(pts.map(([x,y])=>[X(x),Y(y)])),{depth:w*s,bevelEnabled:false});g.translate(0,0,-w/2*s);g.rotateY(-Math.PI/2);const o=k.mesh(g,bm(c));root.add(o);return o};
 /* lid with round corners, dark body with a slanted front, and the taller rear end */
 {const g=k.ext(k.shape(rrect(-W/2,-D/2,W/2,D/2,34).map(p=>p.map(v=>v*s))),78*s,bm('#1b1e20'),3*s);g.rotation.x=-Math.PI/2;g.position.y=Y(82)+2*s;root.add(g)}
 slab([[17,80],[1060,80],[1180,197],[130,197]],W-30,'#0c0e0f');slab([[1060,80],[1279,80],[1279,197],[1180,197]],W-8,'#1a1d1f');slab([[150,196],[1262,196],[1262,204],[150,204]],W-40,'#0a0b0c');
 for(const q of [-1,1]){const g=new T.Group;for(let i=0;i<8;i++){const x=640+i*47,sh=k.shape([[x-30,170],[x-12,170],[x+30,103],[x+8,103]].map(([a,c])=>[X(a),Y(c)]));const o=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({color:'#000000',side:T.DoubleSide}));o.rotation.y=-Math.PI/2;g.add(o)}g.position.x=q*(W/2-14.4)*s;root.add(g);k.part('vent',g,{zoom:3})}
 const m1=new T.MeshBasicMaterial({color:new T.Color('#2b0b0b').convertSRGBToLinear()}),gl=k.mesh(k.rbox(760*s,11*s,1*s,5*s,m1,0).geometry,m1);gl.rotation.x=-Math.PI/2;gl.position.set(0,Y(0)+3.2*s,(D/2-150)*s);root.add(gl);k.part('light',gl,{zoom:2.4});
 const R=k.group(k.face(root,'right',0,0,0),0,0,(D/2-1)*s),r=k.group(R,0,0,0),part=(f,g,p,id,z=0,o={})=>{b.put(f,g,p,z);if(id)k.part(id,g,{zoom:2.4,...o})};b.line(r,P,[[58,195],[66,86],[92,86],[120,86]],'#0a0b0c',2);b.line(r,P,[[345,111],[770,111]],'#0a0b0c',2);
 rear(k,b,C,r,P,[['dc',130,84,'dc',43],['rj',272,84,'eth10'],['usbc',444,125,'usb1'],['usbc',626,125,'usb2'],['hdmi',828,110,'hdmi'],['tx',130,168,'+12V DC',5.2],['tx',272,168,'10G ETHERNET',5.2],['tx',444,168,'DISK 1',5.2],['tx',626,168,'DISK 2',5.2],['tx',828,168,'MONITOR OUT',5.2]],u,part);
 k.screens.push(st=>{const a=st?.led?.some(v=>v=='read'||v=='write');m1.color.set(a?'#ff1f1f':'#2b0b0b').convertSRGBToLinear()});return b};
/* Cloud Store: eight-sided tower. Drawing scale 97.2 px = 1 in */
const TOWER=m=>k=>{const T=THREE,u=97.2/25.4,s=4.6/680,b=BM(k,s),C=b.io(u),root=k.group(null,0,0,0),mid=572,Y=y=>(mid-y)*s,A=340,B=289,
 /* outline from above: the middle of every side stands out, the corners are cut */
 pt=[];for(let i=0;i<4;i++){const c=Math.cos(i*Math.PI/2),n=Math.sin(i*Math.PI/2);for(const [x,z] of [[-B+26,B+14],[0,A],[B-26,B+14],[B+4,B+4]])pt.push([x*c+z*n,-x*n+z*c])}
 const hi=i=>i%4==1?10:i%4==3?64:55,lo=i=>i%4==1?1020:i%4==3?1074:1064,geo=(R0,top,bot,flip)=>{const pos=[],N=pt.length;for(let i=0;i<N;i++){const j=(i+1)%N,a=pt[i],c=pt[j],v=(p,y)=>[p[0]*R0*s,Y(y),p[1]*R0*s],q=[v(a,bot(i)),v(c,bot(j)),v(c,top(j)),v(a,top(i))];for(const t of flip?[0,2,1,0,3,2]:[0,1,2,0,2,3])pos.push(...q[t])}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g},
 rim=(R0,R1,yf,up)=>{const pos=[],N=pt.length;for(let i=0;i<N;i++){const j=(i+1)%N,v=(p,r,y)=>[p[0]*r*s,Y(y),p[1]*r*s],q=[v(pt[i],R0,yf(i)),v(pt[j],R0,yf(j)),v(pt[j],R1,yf(j)),v(pt[i],R1,yf(i))];for(const t of up?[0,1,2,0,2,3]:[0,2,1,0,3,2])pos.push(...q[t])}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g};
 const al=k.mat('#8f8684',{metalness:.55,roughness:.42,envMapIntensity:.7}),dk=b.body('#101314'),put=(g,m)=>{const o=k.mesh(g,m);root.add(o);return o};
 put(geo(1,hi,lo),al);put(geo(.955,hi,lo,true),dk);put(rim(1,.955,hi,true),al);put(rim(1,.955,lo,false),al);
 /* top grille: hexagon mesh with bars that meet in an X */
 {const cv=document.createElement('canvas');cv.width=cv.height=1400;const g=cv.getContext('2d');g.fillStyle='#1c2022';g.fillRect(0,0,1400,1400);for(let r=0;r<62;r++)for(let i=0;i<56;i++){const x=(i+(r&1?.5:0))*26,y=r*22.6;g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;g.lineTo(x+11.6*Math.cos(t),y+11.6*Math.sin(t))}g.closePath();g.fillStyle='#030404';g.fill();g.strokeStyle='#343a3d';g.lineWidth=1.4;g.stroke()}const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;
  const sh=k.shape(pt.map(([x,z])=>[x*.955*s,-z*.955*s]).reverse()),q=new T.ShapeGeometry(sh),p=q.attributes.position,uv=q.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/(2*A*s)+.5,p.getY(i)/(2*A*s)+.5);const o=new T.Mesh(q,new T.MeshBasicMaterial({map:t,toneMapped:false,side:T.DoubleSide}));o.rotation.x=-Math.PI/2;o.position.y=Y(66);root.add(o);
  /* bars run at 45 degrees and turn on the lines through the middle of the sides */
  const L=[],In=(x,z)=>{let c=false;for(let i=0,j=pt.length-1;i<pt.length;j=i++){const a=pt[i],d=pt[j];if((a[1]>z)!=(d[1]>z)&&x<(d[0]-a[0])*(z-a[1])/(d[1]-a[1])+a[0])c=!c}return c};
  for(const sx of [-1,1])for(const sz of [-1,1])for(let n=0;n<7;n++)for(const w of [0]){const off=n*84;/* line x - z = off and mirrored */
    for(const f of n?[0,1]:[0]){let e=0;while(e<460&&In((f?0:off)+e+16,(f?off:0)+e+16)&&In((f?0:off)+e,(f?off:0)+e))e+=6;if(e<20)continue;const len=e*Math.SQRT2,bar=new T.BoxGeometry(len*s,14*s,26*s);bar.rotateY(Math.PI/4*(sx*sz>0?-1:1));const mx=((f?0:off)+e/2)*sx,mz=((f?off:0)+e/2)*sz;L.push([bar,mx*s,Y(50),mz*s])}}
  const G=b.merge(L,b.body('#1a1d1f'));root.add(G);k.part('grille',G,{zoom:6})}
 /* light under the case, pillars and the ring shaped foot */
 {const q=new T.ShapeGeometry(k.shape(pt.map(([x,z])=>[x*.95*s,-z*.95*s]).reverse())),lm=new T.MeshBasicMaterial({color:'#e9eef0',side:T.DoubleSide}),o=new T.Mesh(q,lm);o.rotation.x=-Math.PI/2;o.position.y=Y(1012);root.add(o);k.part('light',o,{zoom:7})}
 const ft=i=>i%4==1?1102:i%4==3?1050:1058,fb=()=>1144,G=new T.Group;for(const [g] of [[geo(1,ft,fb)],[geo(.76,i=>ft(i)-4,fb,true)],[rim(1,.76,i=>ft(i),true)]])G.add(k.mesh(g,b.body('#141719')));root.add(G);k.part('foot',G,{zoom:7});
 for(const x of [-1,1])for(const z of [-1,1])k.put(root,k.box(46*s,60*s,46*s,dk),x*(B-52)*s,Y(1056),z*(B-52)*s);
 /* connector plate: names and sockets stand on their side */
 const R=k.group(k.face(root,'right',0,0,0),0,0,(A-6)*s),P=(x,y)=>[(x-660)*s,Y(y)],part=(id,g,x,y,turn=1,z=9,o={})=>{const h=k.group(R,...P(x,y),z*s);if(turn)h.rotation.z=Math.PI/2;h.add(g);k.part(id,h,{zoom:3,...o})},v=(t,x,y,h=11)=>{const o=k.text(t,{h:h*s,color:'#e4e8e8',w:600});o.rotation.z=Math.PI/2;b.put(R,o,P(x,y),9)};
 {const o=k.ext(k.shape([[565,470],[580,447],[660,428],[740,447],[755,470],[755,895],[738,925],[660,944],[582,925],[565,895]].map(p=>P(...p)).reverse()),22*s,b.body('#191c1e'),2*s);k.put(R,o,0,0,-14*s)}
 part('ro',(()=>{const g=new T.Group;g.add(k.mesh(b.lathe([[14,0],[14,2],[12,2.6],[11.6,1]],30),b.nickel()));g.add(k.mesh(b.lathe([[11,0],[11,3.4],[0,3.8]],30),b.body('#202527')));return g})(),660,443,0);
 for(const [x,n,y] of [[619,'1',495],[703,'2',495]]){part('eth1',b.rj45(64,52),x,y);v(n,x-36,y)}v('1G ETHERNET',741,495);
 for(const [y,n] of [[574,'4'],[632,'3'],[690,'2'],[748,'1']]){part('eth10',b.rj45(56,50),703,y);v(n,667,y)}v('10G ETHERNET',742,661);b.line(R,(x,y)=>{const p=P(x,y);return p},[[736,545],[742,545],[742,618]],'#c9cdcd',1.4);b.line(R,P,[[742,704],[742,778],[736,778]],'#c9cdcd',1.4);
 for(const [y,t,id] of [[578,'INGEST','ingest'],[656,'BACKUP','backup']]){part(id,C.usbc(),635,y);v(t,619,y,10);const l=k.mesh(new T.RingGeometry(4*s,7*s,20),b.nickel());b.put(R,l,P(603,y),9.4);const g=new T.Group;for(const e of [[0,0,11,7]])g.add(k.frame(9*s,13*s,.4*s,1.2*s,4*s,new T.MeshBasicMaterial({color:'#c9cdcd'})));b.put(R,g,P(586,y),9.2);v(id=='ingest'?'←':'→',586,y-14,9)}
 part('hdmi',C.hdmi(),627,742);v('MONITOR OUT',602,742,10);part('power',b.iecf?b.iec(96,126):0,660,871,1);
 k.screens.push(st=>{});return b};
window.CS_BUILD=m=>m.f=='store'?TOWER(m):m.f=='mini'?MINI(m):m.f=='pod'?POD(m):m.f=='ultra'?HG_BUILD({...m.hg}):RACK(m);
}
