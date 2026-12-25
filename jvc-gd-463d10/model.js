/* 3D model of the JVC GD-463D10. Scale: 1 unit = 100 mm.
   Measured in millimetres from the drawings in JVC's instructions LCT2574-001A-H (pages 7, 10 and 28). Colours of the front from JVC's press photo.
   x counts from the middle (to the right as seen from the front on the front, as seen from the rear on the rear), y from the bottom edge of the case, z from the front to the rear. */
const U=1/100;
const LOOK={};for(const i of ['hdmi1','hdmi2','hdmi3','service'])LOOK[i]=[.1,-1,-1.2];
function buildMon(k){
 const T=k.T,PI=Math.PI,Y0=317,root=k.group(null,0,-Y0*U,.37),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const gloss=k.mat('#060708',{roughness:.16,metalness:.05,envMapIntensity:.45}),base=k.mat('#0b0d0e',{roughness:.42,metalness:0,envMapIntensity:.35}),body=DK('#141516',.55),back=DK('#1d1e20',.72),rib=DK('#0c0d0e',.8),blk=DK('#050606',.8),pan=DK('#2c2e30',.7),lab=DK('#25272a',.75),silver=k.mat('#8d9093',{metalness:.75,roughness:.3}),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7f8487',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.7,roughness:.35}),ink='#e4e7e6';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||24}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,(z||0)*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o});
 const P=(i,o,q)=>{const w=LOOK[i];if(w){root.updateMatrixWorld(true);q={...q,n:new T.Vector3(...w).normalize().applyQuaternion(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).toArray(),az:0,el:.1}}return k.part(i,o,q)};
 const F=(o,x,y,z=0)=>put(FR,o,x,y,-z),G=(o,x,y,z=39.5)=>put(RE,o,x,y,z);
 const boxes=(L,m)=>{const o=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,L.length),q=new T.Matrix4,s=new T.Matrix4;L.forEach(([x,y,z,w,h,d],i)=>o.setMatrixAt(i,q.makeTranslation(x*U,y*U,z*U).multiply(s.makeScale(w*U,h*U,d*U))));o.instanceMatrix.needsUpdate=true;return o};
 const cross=(r,m=metD)=>{const g=new T.Group;g.add(cyl(r,1.2,m,18));for(const [w,h] of [[r*1.15,r*.28],[r*.28,r*1.15]])put(g,box(w,h,.12,blk),0,0,1.2);return g};
 /* a side profile [z,y] made w mm wide, middle at x */
 const prof=(p,w,m,x=0,b=0)=>{const s=new T.Shape;p.forEach(([z,y],i)=>i?s.lineTo(z*U,y*U):s.moveTo(z*U,y*U));const o=k.ext(s,w*U,m,b*U),g=new T.Group;o.rotation.y=PI/2;o.position.set((x-w/2)*U,0,0);g.add(o);root.add(g);return g};

 /* ---------- case ---------- */
 const cs=new T.Group;root.add(cs);
 cs.add(prof([[3,29],[3,678],[24,680],[39.5,670],[39.5,1],[20,0]],1071,body));
 {const s=new T.Shape,W=535.5;s.moveTo(-W*U,26*U);s.lineTo(W*U,26*U);s.lineTo(W*U,679*U);s.lineTo(-W*U,679*U);s.closePath();const h=new T.Path;h.moveTo(-511.5*U,77.6*U);h.lineTo(-511.5*U,657.6*U);h.lineTo(511.5*U,657.6*U);h.lineTo(511.5*U,77.6*U);h.closePath();s.holes.push(h);const o=k.ext(s,2.6*U,gloss,.3*U);put(FR,o,0,0,-3);cs.attach(o)}
 /* sloping glossy strip at the bottom */
 {const a=Math.atan2(17.5,27),o=box(1069,32,1.2,gloss),g=new T.Group;g.add(o);put(FR,g,0,14.4,-11.4);g.rotation.x=a;cs.attach(g)}
 {const o=box(1066,10.4,1,silver);put(FR,o,0,32.2,-.6);cs.attach(o)}
 {const o=txt('JVC',13.5,{w:700});put(FR,o,0,56,.1);cs.attach(o)}
 /* rear: raised middle with an opening for the terminals */
 const X1=-22.5,X2=105,Q1=207,Q2=293;
 {const s=new T.Shape,p=(x,y)=>[x*U,y*U];s.moveTo(...p(-225,131));s.lineTo(...p(225,131));s.lineTo(...p(225,587));s.lineTo(...p(-225,587));s.closePath();const h=new T.Path;h.moveTo(...p(X1,Q1));h.lineTo(...p(X1,Q2));h.lineTo(...p(X2,Q2));h.lineTo(...p(X2,Q1));h.closePath();s.holes.push(h);const o=k.ext(s,34*U,back,0);G(o,0,0,39.5);cs.attach(o)}
 cs.add(prof([[39.5,649],[39.5,587],[73.5,587]],456,back));
 for(const a of [-1,1]){cs.add(prof([[39.5,0],[73.5,0],[73.5,131],[39.5,131]],28,back,a*211));cs.add(prof([[39.5,131],[73,131],[39.5,119]],7,back,a*228.5))}
 cs.add(prof([[39.5,1],[60,1],[56,14],[46,33],[39.5,33]],394,back));
 const L=[],D=[];
 /* ribs of the middle and of the two side fields */
 const cut=(x)=>{let r=[[133,587]];const c=(a,b)=>r=r.flatMap(([p,q])=>b<=p||a>=q?[[p,q]]:[[p,a],[b,q]].filter(([m,n])=>n-m>2));if(x>-166&&x<-59)c(189,378);if(x>X1-3&&x<X2+3)c(Q1-2,Q2+2);if(x>-196&&x<-122)c(130,169);return r};
 for(let i=-24;i<=24;i++){const x=i*9;for(const [a,b] of cut(x))L.push([x,(a+b)/2,73.6,3.4,b-a,1]);
  const g=(x>-222&&x<-176)||(x>-147&&x<-24)||(x>23&&x<148)||(x>176&&x<219);if(g)for(let y=404;y<580;y+=21)D.push([x+4.5,y,73.6,2.4,13,.5])}
 for(const a of [-1,1])for(let i=0;i<13;i++){const x=a*(266.5+i*7);L.push([x,337,39.7,2.6,624,1]);if(i>5)for(let y=40;y<640;y+=(y>236&&y<440)?204:21)D.push([x+a*3.5,y,39.6,2.2,13,.5])}
 {const g=new T.Group;put(RE,g,0,0,0);g.add(boxes(L,rib));g.add(boxes(D,blk));cs.attach(g)}
 {const g=new T.Group,a=Math.atan2(34,62),q=[];put(RE,g,0,618,56.9);g.rotation.x=-a;for(let i=-24;i<=24;i++)q.push([i*9,0,0,3.4,66,1]);g.add(boxes(q,rib));cs.attach(g)}
 {const q=[];for(let y=136;y<586;y+=7)for(const a of [-1,1])q.push([a*225.4,y,56,3.6,3.2,32]);const g=new T.Group;put(RE,g,0,0,0);g.add(boxes(q,back));cs.attach(g)}
 /* recess at the bottom: air slots, power cable clip, bumps, blind cover */
 {const g=new T.Group,q=[];put(RE,g,0,0,0);for(let i=0;i<17;i++)q.push([-168+i*7,61,39.6,2.6,18,.4]);for(let i=0;i<16;i++)q.push([63+i*7,70,39.6,2.6,36,.4]);g.add(boxes(q,blk));
  put(g,rb(83,51,32,3,back,1),-152.7,105.5,39.5);put(g,rb(64,87,3,3,back,1),-157,123.5,71.5);put(g,cross(3.6),-153,88,73.8);
  put(g,k.frame(7*U,16*U,5*U,1.6*U,1*U,back),-68,83,39.5);put(g,cyl(3.2,6,back),-78,88,39.5);
  put(g,rb(36,32,9,5,back,1),35.4,61,39.5);put(g,rb(26,23,.4,2,blk,0),35.4,61,48.5);put(g,box(5,20,3,back),35.4,57,48.6);
  for(const x of [-109.5,109.5])put(g,rb(40,19,8,4,back,1),x,37.5,47);
  cs.attach(g)}
 {const S=[[-50,106],[35,104],[0,661]],ALL=[[210,80],[210,30],[237.5,186],[237.5,387],[519,629],[519,345],[519,107],[267,15],[514,15],[297,634],[400.5,553],[400.5,142.5]],g=new T.Group;put(RE,g,0,0,0);
  for(const [x,y] of S)put(g,cross(4.4),x,y,39.5);for(const [x,y] of ALL)for(const a of [-1,1])put(g,cross(x==210?7:x==400.5?4:4.8),a*x,y,x==210?73.5:39.5);for(const a of [-1,1]){put(g,rb(13,13,.6,1,blk,0),a*191.5,634,48.4);put(g,cross(4.5),a*191.5,634,48.6)}
  put(g,rb(104,185,.8,1,lab,0),-112.5,283.5,73.6);for(let j=1;j<4;j++)put(g,box(103,.6,.1,blk),-112.5,191+j*46.2,74.5);put(g,box(.6,184,.1,blk),-112.5,283.5,74.5);put(g,rb(36,27,.4,2,lab,0),-453,46,39.6);
  cs.attach(g)}
 P('case',cs,{zoom:14,n:[.3,.2,1]});

 /* ---------- front ---------- */
 {const s=k.screen(1018*U,573*U,1536,(c,a,b,st)=>drawScreen(c,a,b,st.cam||{src:0}));F(box(1023,580,.6,blk),0,367.6,3);F(s,0,367.6,2.3);P('screen',s,{zoom:12})}
 {const o=cyl(4.4,.3,k.mat('#190a0c',{roughness:.15}));F(o,-357,32.2,.1);P('irsens',o,{zoom:3})}
 {const g=new T.Group,o=rb(34,3.6,.5,1.7,k.mat('#1a2a38',{roughness:.2}),.1);g.add(o);const lit=k.screen(34*U,3.6*U,128,(c,a,b,st)=>{const on=st.on!==false&&st.lamp!==false;c.clearRect(0,0,a,b);const q=c.createLinearGradient(0,0,a,0);if(on){q.addColorStop(0,'rgba(40,120,255,.15)');q.addColorStop(.5,'#9fd4ff');q.addColorStop(1,'rgba(40,120,255,.15)')}else q.addColorStop(0,'#16202a');c.fillStyle=q;c.fillRect(0,0,a,b)});lit.material.transparent=true;put(g,lit,0,0,.65);F(g,0,34.6,.1);P('lamp',g,{zoom:3})}
 for(const [i,x,w,l] of [['tv',331.5,24,'TV/VIDEO'],['menu',362,23,'MENU/OK'],['chm',384,11,'−\n▽'],['chp',415,11,'+\n△'],['vm',443,11,'−\n◁'],['vp',474,11,'+\n▷'],['power',495.6,10,'']]){const g=new T.Group;g.add(rb(w,8.4,.3,1,silver,.1));const [a,b]=l.split('\n');if(l&&!b)put(g,txt(a,3.3,{color:'#0b0c0d',w:600}),0,.6,.5);else if(b){put(g,txt(a,4,{color:'#0b0c0d',w:600}),0,1.4,.5);put(g,txt(b,2.6,{color:'#0b0c0d'}),0,-2.4,.5)}else{put(g,k.ring(2.3*U,1.9*U,.1*U,blk),0,-.2,.35);put(g,box(1.1,2.2,.1,silver),0,1.8,.36);put(g,box(.45,2.6,.1,blk),0,1.6,.48)}F(g,x,32.2,-.3);P(i,g,{zoom:2.6})}
 for(const [x,l] of [[399.5,'∘∘∘CH∘∘∘'],[458.5,'∘∘∘VOL∘∘∘']]){const o=txt(l,3,{color:'#0b0c0d',w:600});F(o,x,33.6,-.75)}

 /* ---------- terminals behind the lid ---------- */
 {const g=new T.Group,MX=41.25,MY=250;put(RE,g,MX,MY,0);const Z=50;put(g,rb(127,86,1.4,1,pan,0),0,0,Z-1.4);
  const X=p=>(p-386.5)/6.1,Y=p=>(1234-p)/6.1,A=(o,x,y,z=0)=>put(g,o,X(x),Y(y),Z+z);
  const col={R:k.mat('#b8352c'),L:k.mat('#e8ebea'),V:k.mat('#e0b52b'),Pr:k.mat('#b8352c'),Pb:k.mat('#2f5fc0'),Y:k.mat('#2f9a54')},lb=(s,x,y,h=2.1)=>A(txt(s,h),x,y,.15);
  const set=(id,L)=>{const o=new T.Group;put(g,o,0,0,Z);for(const [c,x,y] of L){const r=new T.Group;r.add(cyl(4.3,.8,col[c]));put(r,cyl(3.3,8,met),0,0,0);put(r,cyl(2.7,.2,col[c]),0,0,8);put(r,cyl(1.5,.2,blk,14),0,0,8.2);put(o,r,X(x),Y(y),0)}P(id,o,{zoom:4});for(const [c,x,y] of L)lb(c,x-36,y-20,1.9)};
  set('video1',[['Pr',304,1036],['Pb',390,1036],['Y',476,1036],['R',304,1096],['L',390,1096],['V',476,1096]]);set('video2',[['R',304,1169],['L',390,1169],['V',476,1169]]);set('output',[['R',304,1241],['L',390,1241],['V',476,1241]]);set('dviaudio',[['L',153,1108],['R',153,1168]]);
  {const o=new T.Group;o.add(ring(5,4.1,1.6,metD));put(o,cyl(4.1,.3,blk),0,0,.4);for(const [x,y] of [[-1.4,1.2],[1.4,1.2],[-2.3,-1],[2.3,-1]])put(o,cyl(.5,.2,gold,8),x,y,.7);put(o,box(2,1,.5,back),0,-2.8,.6);A(o,554,1169);P('svideo',o,{zoom:3})}
  {const o=new T.Group;o.add(ring(3.4,1.9,2.4,metD));put(o,cyl(1.9,.3,blk),0,0,1.2);A(o,152,1325);P('pcaudio',o,{zoom:3})}
  {const o=new T.Group,r=new T.Group;o.add(rb(10,31,.8,.6,metD,.1));r.rotation.z=PI/2;o.add(r);put(r,k.dsub(16*U,8.4*U,0),0,0,.7);for(const y of [-12.5,12.5])put(o,k.cyl(2.4*U,4.4*U,met,{seg:6}),0,y,.8);A(o,467,1384);P('pcin',o,{zoom:3.4})}
  lb('VIDEO-1',650,1066);lb('VIDEO-2',650,1169);lb('S-VIDEO',590,1221,1.9);lb('OUTPUT',392,1281);lb('HDMI-1',160,1002,2.2);lb('DVI (ANALOG AUDIO)',160,1030,1.3);lb('PC AUDIO',156,1358,1.9);lb('PC IN',560,1400);
  const ln=(x1,y1,x2,y2)=>A(box(Math.max(.25,Math.abs(X(x2)-X(x1))),Math.max(.25,Math.abs(Y(y2)-Y(y1))),.05,k.mat(ink)),(x1+x2)/2,(y1+y2)/2,.1);ln(237,1000,237,1262);ln(237,1132,620,1132);ln(262,1209,543,1209);ln(543,1209,543,1275);ln(85,1000,85,1280)}
 /* lid */
 {const g=new T.Group;put(RE,g,41.25,250,0);const q=[];g.add((()=>{const o=rb(126,84.6,3,1,back,.3);o.position.z=70.4*U;return o})());for(let i=-7;i<=7;i++)if(Math.abs(i*9)<61)q.push([i*9-5.25+4.5,0,73.6,3.4,82,1]);g.add(boxes(q,rib));put(g,rb(4,16,1.6,1,back,.3),60,0,73.4);k.extra('lid',g);P('lid',g,{zoom:5})}

 /* ---------- below the raised part: HDMI and service ---------- */
 {const sh=rb(208,14,30,1.5,pan,.3);G(sh,82.7,124,41);const bt=k.face(root,'bottom',0,117*U,0),bz=60;
  const H=(id,x)=>{const o=new T.Group,s=new T.Shape,p=[[-7.5,2.6],[7.5,2.6],[7.5,-.6],[5.4,-2.6],[-5.4,-2.6],[-7.5,-.6]];p.forEach(([a,b],i)=>i?s.lineTo(a*U,b*U):s.moveTo(a*U,b*U));o.add(rb(19,8,.6,1,back,.1));put(o,k.ext(s,.5*U,metD,0),0,0,.5);put(o,k.ext(s,.2*U,blk,0),0,0,.95);o.children[2].scale.set(.88,.8,1);put(o,box(10,1.2,.3,k.mat('#3a3c3e')),0,.3,1.1);put(bt,o,0,0,0);
   root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(-x*U,117*U,-bz*U));bt.worldToLocal(w);o.position.copy(w);P(id,o,{zoom:3.4});const t=txt(id.toUpperCase().replace(/(\d)/,'-$1'),4);G(t,x,124,71.4)};
  H('hdmi1',56);H('hdmi2',88);H('hdmi3',119);
  {const o=rb(25,5,.5,1,blk,.1),w=root.localToWorld(new T.Vector3(-26*U,117*U,-bz*U));put(bt,o,0,0,0);bt.worldToLocal(w);o.position.copy(w);P('service',o,{zoom:3.4})}}
 /* mains, headphones, screw holes */
 {const g=new T.Group;g.add(rb(46,46,8,9,back,1));put(g,rb(38,38,.4,6,blk,0),0,0,8);for(const [x,y,w,h] of [[-10,11.5,5,9],[-10,-11,5,9],[12,.5,10,4.6]])put(g,box(w,h,3,met),x,y,8);G(g,-19,61);P('acin',g,{zoom:4})}
 {const g=new T.Group;g.add(rb(57,16,.8,8,pan,.2));put(g,ring(4.4,1.9,2,metD),19.6,0,.6);put(g,cyl(1.9,.2,blk),19.6,0,1.6);put(g,rb(14,7,.3,1,blk,0),-14,0,.8);G(g,468.5,17);P('phones',g,{zoom:3})}
 {const g=new T.Group;put(RE,g,0,0,0);for(const x of [-200,200])for(const y of [281,481]){put(g,ring(5.2,3.2,.8,metD),x,y,73.8);put(g,cyl(3.2,.3,blk,16),x,y,73.9)}P('vesa',g,{zoom:9})}

 /* ---------- stand ---------- */
 {const g=new T.Group;root.add(g);const a=k.cyl(46.5*U,27*U,met,{seg:64});a.rotation.x=-PI/2;put(g,a,0,-26.5,-73);const b=prof([[-118,-35],[-117,-30.5],[-105,-28],[27,-25.5],[157,-25.5],[157,-35]],450,base,0);g.add(b);g.add(prof([[-108,-45],[-108,-35],[150,-35],[150,-45]],436,body));
  for(const s of [-1,1]){const h=new T.Group,c=new T.CatmullRomCurve3([[4,0],[12,11],[30,8],[46,-2],[48,-14],[40,-18]].map(([x,y])=>new T.Vector3(s*x*U,y*U,0)));h.add(new T.Mesh(new T.TubeGeometry(c,24,3*U,10),body));const f=k.face(g,'right',0,0,0);put(f,h,0,30,88)}
  {const f=k.face(g,'right',0,0,0);put(f,box(98,5,34,body),0,12,90)}
  P('stand',g,{zoom:9,n:[.3,.2,1]});
  const h=new T.Group;h.add(rb(30,9,1,1,body,.2));put(h,rb(22,5,.3,1,blk,0),0,0,1);G(h,0,-40,150.4);P('belt',h,{zoom:4})}
 return root;
}
