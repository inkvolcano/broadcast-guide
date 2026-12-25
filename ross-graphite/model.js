/* Ross Graphite: 4RU rack version, portable PPC and Audio Breakout Module. Drawn in millimetres, scaled by GR_S.
   What sits where: the QuickStart sheets 4850DR-200 (4RU, module) and 4850DR-201 (PPC). Outer sizes: Configuration Guide 4850DR-100, p. 28.
   Holes, keys and card holes: layout.js. Colours: Ross's drawings, for the PPC also the photos on rossvideo.com. */
const GR_S=1/44;
function grTools(k){
 const T=k.T,phong=(c,o={})=>{const m=new T.MeshPhongMaterial({color:c,specular:0x0b0b0b,shininess:12,...o});m.color.convertSRGBToLinear();return m};
 const MET=k.mat('#c3c8ca',{metalness:.8,roughness:.3}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),WHT=k.mat('#e9ebea',{roughness:.7}),SIL=k.mat('#b3b7b9',{metalness:.35,roughness:.5}),HOLE='#060708',BLK=phong('#141517'),DRK=phong('#2c2d30');
 /* many small pieces become one mesh per material, so the model stays fast */
 const fuse=g=>{g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map;g.traverse(o=>{if(o.isMesh)(by.get(o.material)||by.set(o.material,[]).get(o.material)).push(o)});
  const out=new T.Group;out.position.copy(g.position);out.rotation.copy(g.rotation);
  for(const [m,l] of by){const P=[],N=[];for(const o of l){const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(inv.clone().multiply(o.matrixWorld));P.push(q.attributes.position.array);N.push(q.attributes.normal.array)}
   const cat=a=>{const r=new Float32Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){r.set(x,i);i+=x.length}return r};
   const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(cat(P),3));b.setAttribute('normal',new T.BufferAttribute(cat(N),3));const e=new T.Mesh(b,m);e.castShadow=e.receiveShadow=true;out.add(e)}
  return out};
 /* printing: one see-through sheet, drawn in millimetres from the top left corner */
 const ink=(w,h,draw,ppm=9)=>{const c=document.createElement('canvas');c.width=Math.min(4096,Math.round(w*ppm));const s=c.width/w;c.height=Math.round(h*s);const g=c.getContext('2d');g.scale(s,s);g.textBaseline='middle';draw(g,(t,x,y,z,col='#141617',o={})=>{g.font=(o.w||700)+' 40px "Barlow Semi Condensed",Barlow,Arial,sans-serif';g.save();g.translate(x,y);if(o.r)g.rotate(o.r);g.scale(z/29,z/29);g.textAlign=o.al||'center';g.fillStyle=col;g.fillText(t,0,0);g.restore()});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;return m};
 /* flat holes: six-sided (l = x,y,...) or round (l = x,y,r,...). ox, oy: the place of the drawing's top left corner */
 const holes=(l,r,ox=0,oy=0)=>{const n=l.length/(r?2:3),c=new T.CylinderGeometry(1,1,.3,r?6:20);c.rotateX(Math.PI/2);if(r)c.rotateZ(Math.PI/6);const m=new T.InstancedMesh(c,k.mat(HOLE,{roughness:1}),n),q=new T.Matrix4;for(let i=0;i<n;i++){const j=i*(r?2:3),R=r||l[j+2];m.setMatrixAt(i,q.makeScale(R,R,1).setPosition(ox+l[j],oy-l[j+1],0))}m.receiveShadow=true;return m};
 const some=(l,f)=>{const o=[];for(let i=0;i<l.length;i+=2)if(f(l[i],l[i+1]))o.push(l[i],l[i+1]);return o};
 /* connectors, seen from the front, back at z=0 */
 const bnc=(r=3.3,h=9)=>{const g=new T.Group;g.add(k.cyl(r,1.6,MET,{seg:24}));g.add(k.cyl(r*.86,h,MET,{seg:24}));k.put(g,k.cyl(r*.58,.12,HOLE,{seg:20}),0,0,h-.05);k.put(g,k.ring(r*.4,r*.24,.5,WHT),0,0,h-.1);k.put(g,k.cyl(r*.15,1,GOLD,{seg:8}),0,0,h-.4);for(const s of [-1,1])k.put(g,k.box(.7,1.1,1.2,MET),0,s*(r*.86+.4),h*.7);return fuse(g)};
 const rj=(w=13.4,h=11.6)=>{const g=new T.Group;g.add(k.frame(w,h,1.6,.8,.4,MET));g.add(k.box(w-1.6,h-1.6,.3,HOLE));k.put(g,k.box(4.4,1.8,.5,'#2a2c2e'),0,h/2-1.8,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,3,.3,GOLD),-3.6+i*1.02,-h/2+2.9,.2);for(const s of [-1,1])k.put(g,k.box(2.2,1.4,.6,s<0?'#3f7d4c':'#a88a3a'),s*(w/2-2.2),h/2-1.7,1.2);return fuse(g)};
 const usb=(w=12.4,h=5.2)=>{const g=new T.Group;g.add(k.frame(w,h,1.6,.5,.3,MET));g.add(k.box(w-.8,h-.8,.3,HOLE));k.put(g,k.box(w-3,1.3,1.2,WHT),0,h*.16,.4);return fuse(g)};
 const slot=(pts,tw,th,ty)=>{const g=new T.Group,big=pts.map(([x,y])=>[x*1.05,y*1.14]);g.add(k.plate(big,1.6,MET,.15));k.put(g,k.plate(pts,.14,HOLE,.02),0,0,1.55);k.put(g,k.box(tw,th,.3,'#9a9fa1'),0,ty,1.6);return fuse(g)};
 const hdmi=(w=15.4,h=6.1)=>slot([[-w/2,h/2],[w/2,h/2],[w/2,-h*.1],[w/2-2,-h*.34],[w/2-2.4,-h/2],[-w/2+2.4,-h/2],[-w/2+2,-h*.34],[-w/2,-h*.1]],10.1,.8,.2);
 const dp=(w=15.2,h=6.1)=>slot([[-w/2,h/2],[w/2,h/2],[w/2,-h/2],[-w/2+2.8,-h/2],[-w/2,-h*.1]],10.1,.8,.2);
 const scr=(r=3.35,m=MET)=>{const g=new T.Group;g.add(k.cyl(r,1.2,m,{seg:24}));for(const a of [0,1]){const q=k.box(r*1.25,r*.26,.12,HOLE);q.rotation.z=a*Math.PI/2;k.put(g,q,0,0,1.18)}return fuse(g)};
 const dsub=(w,h,rows,r=.55)=>{const g=new T.Group,sh=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2-h*.2,-h/2],[-w/2+h*.2,-h/2]];g.add(k.plate(sh(w,h),4,MET,.3));k.put(g,k.plate(sh(w*.92,h*.78),.2,'#1d2023',.05),0,0,3.95);rows.forEach((n,j)=>{const st=w*.8/Math.max(...rows);for(let i=0;i<n;i++)k.put(g,k.cyl(r,.2,'#b9bcbd',{seg:10}),(i-(n-1)/2)*st,(rows.length>1?(rows.length-1)/2-j:0)*h*.27,4.05)});return fuse(g)};
 const nut=(r=2.3)=>{const g=new T.Group;g.add(k.cyl(r,4,MET,{seg:6}));k.put(g,k.cyl(r*.5,.1,HOLE,{seg:14}),0,0,3.97);return fuse(g)};
 const iec=(w=27.1,h=18.9)=>{const g=new T.Group,a=w/2,b=h/2,p=[[-a,b],[a,b],[a,-b+5],[a-4.5,-b],[-a+4.5,-b],[-a,-b+5]];g.add(k.rbox(w+4.6,h+4.4,2.4,3,'#3a3c3e',.3));k.put(g,k.plate(p,.3,HOLE,.05),0,0,2.35);k.put(g,k.plate(p.map(([x,y])=>[x*.72,y*.62]),1.2,'#1c1e20',.1),0,0,2.4);for(const [x,y] of [[0,-3.8],[-7,2.4],[7,2.4]])k.put(g,k.box(2,4.4,1.8,MET),x,y,3);return fuse(g)};
 /* one card of the PC, standing up: x from the middle of the slot, y down from the top of the plate */
 const card=(kind,id,o={})=>{const g=new T.Group,W=o.w||11.5,H=o.h||99.5,dy=o.dy||0,put=(i,ob,x,y,z=1.1,op={})=>k.part(i,k.put(g,ob,x,-y-dy,z),op);
  const pl=new T.Group;k.put(pl,k.rbox(W,H,1.1,.2,SIL,.12),0,-H/2,0);const hl=(l,d=0)=>k.put(pl,holes(l),0,-d,1.0);
  if(kind=='sdi1')hl(GR_L.slot[2].flatMap((v,i,a)=>i%3||a[i+2]<1?[]:[v,a[i+1],a[i+2]]),dy);if(kind=='sdi2')hl(GR_L.slot[3].flatMap((v,i,a)=>i%3||a[i+2]<1?[]:[v,a[i+1],a[i+2]]),dy);if(kind=='holes')hl(o.l||GR_L.slot[4]);
  k.part(id,k.put(g,pl),{at:[0,-H*.5,1.1]});
  const print=(d)=>k.put(g,ink(W,H,d,14),0,-H/2,1.14);
  if(kind=='sdi1'){const n=['O-5','O-4','I-4','O-3','I-3','O-2','I-2','O-1','I-1','LTC','REF'],y=[14.1,21.8,29.4,37.1,44.8,52.4,60.1,67.7,75.4,83.1,91.3];n.forEach((t,i)=>put({'O-5':'c-omv','O-1':'c-obp','O-3':'c-obp','I-1':'c-ibp','I-3':'c-ibp','LTC':'c-ltc','REF':'c-ref'}[t]||(t[0]=='O'?'c-out':'c-in'),bnc(),-2.2,y[i],1.1,{at:[0,0,9],zoom:4}));print((q,p)=>n.forEach((t,i)=>{p(t,W/2+3.45,y[i]+dy,2.1)}))}
  if(kind=='sdi2'){const n=['O-6','I-12','I-11','I-10','I-9','I-8','I-7','I-6','I-5'];put('c-eth',(()=>{const e=rj(16.4,12.8);e.rotation.z=-Math.PI/2;return e})(),0,14.4,1.1,{zoom:4});n.forEach((t,i)=>put(i?'c-in':'c-omv',bnc(),-2.2,29.4+i*7.67+(i==8?.5:0),1.1,{at:[0,0,9],zoom:4}));print((q,p)=>{p('ETH',W/2+2.4,24.6+dy,2.3);n.forEach((t,i)=>p(t,W/2+3.5,29.4+i*7.67+(i==8?.5:0)+dy,2.1))})}
  const V=ob=>{ob.rotation.z=Math.PI/2;return ob};
  if(kind=='hdmi'){put('c-usb',V(usb(13.5,6.4)),-1.2,17,1.1,{zoom:4});put('c-hin',V(hdmi()),-1.4,35.9,1.1,{zoom:4});put('c-hout',V(hdmi()),-1.4,57.5,1.1,{zoom:4});put('c-hout',V(hdmi()),-1.4,78.9,1.1,{zoom:4});const u=new T.Group;u.add(k.cyl(2.65,.3,HOLE,{seg:24}));u.add(k.box(3,3,1,'#8f9395'));put('c-upg',u,-1,91.3,1.1,{zoom:4});
   print((q,p)=>[['USB',17],['HDMI IN',35.9],['HDMI OUT2',57.5],['HDMI OUT1',78.4],['UPGRADE',93.4]].forEach(([t,y])=>p(t,W/2+3.8,y+dy,1.95,'#141617',{r:-Math.PI/2})))}
  if(kind=='dp')[22,46.1,69.1,90.5].forEach(y=>put('b-dp',V(dp()),-.9,y,1.1,{zoom:4}));
  return g};
 return {T,k,MET,GOLD,WHT,SIL,HOLE,BLK,DRK,phong,fuse,ink,holes,some,bnc,rj,usb,hdmi,dp,scr,dsub,nut,iec,card,L:GR_L}}

/* ======== 4RU rack version ======== */
function grRack(t){
 const {T,k,MET,SIL,HOLE,BLK,phong,fuse,ink,holes,some,bnc,rj,usb,scr,dsub,nut,iec,card,L}=t,root=k.group(null,0,0,0);root.scale.setScalar(GR_S);
 const W=430,H=176,D=592,zF=D/2,GR=phong('#2b2c2e'),FR=phong('#303234'),FR2=phong('#3a3c3f'),CS=k.mat('#8b8e91',{metalness:.35,roughness:.55});
 const wall=(w,h,d,x,y,z,m=GR)=>k.put(root,k.box(w,h,d,m),x,y,z);
 wall(W,1.4,D-8,0,H/2-.7,-3);wall(W,1.4,D-8,0,-H/2+.7,-3);wall(1.4,H,D-8,-W/2+.7,0,-3);wall(1.4,H,D-8,W/2-.7,0,-3);wall(W-2,H-2,1,0,0,zF-9);
 /* ---- front: x from the left edge, y down from the top, as in the sheet ---- */
 const F=k.group(root,-W/2,H/2,zF-7),f=(o,x,y,z=0)=>k.put(F,o,x,-y,z),P=(i,o,x,y,z,op={})=>k.part(i,f(o,x,y,z),op);
 f(k.box(W,H,2,FR),W/2,H/2,0);
 P('a-frame',k.rbox(W,12.4,6.6,.5,BLK,.4),W/2,6.2,0);P('a-frame',k.rbox(W,12.4,6.6,.5,BLK,.4),W/2,H-6.2,0);
 const doorL=k.rbox(150.6,125.6,3.4,.6,FR2,.3);P('a-left',doorL,85,77.1,1,{at:[-55,55,3.4]});
 for(const y of [35.2,77.1,119])P('a-doors',k.rbox(150.6,41.6,3.4,.6,FR2,.3),345,y,1,{at:[-66,-14,3.4]});
 for(const x of [85,345])f(k.rbox(99.6,23.4,2.6,.5,FR2,.3),x,151.6,.6);
 const hx=q=>holes(some(L.front,q),2.32,0,0);
 P('a-left',hx((x,y)=>x<150),0,0,4.35,{at:[85,-77,0]});P('a-doors',hx((x,y)=>x>280),0,0,4.35,{at:[345,-77,0]});P('a-vent',hx((x,y)=>x>150&&x<280),0,0,.95,{at:[184,-90,0]});
 /* the middle column */
 {const b=()=>{const g=new T.Group;g.add(k.ring(8.55,6.5,3.2,'#8d9092'));g.add(k.cyl(6.3,4.4,SIL));return g},p=b();k.put(p,ink(9,9,q=>{q.strokeStyle='#17191b';q.lineWidth=.75;q.lineCap='round';q.beginPath();q.arc(4.5,4.9,1.95,-Math.PI/2+.6,Math.PI*1.5-.6);q.moveTo(4.5,2.4);q.lineTo(4.5,5);q.stroke()},30),0,0,4.45);P('a-power',p,215,30,1,{zoom:4});P('a-reset',b(),215,54.7,1,{zoom:4});
  for(const y of [71.8,85.4,97.2,108.9]){const g=new T.Group;g.add(k.ring(3.6,3,1.4,'#8d9092'));g.add(k.cyl(3,1.2,'#d4d7d8'));P('a-lights',g,215,y,1,{zoom:4})}
  const u=new T.Group;u.add(k.box(12.4,14.1,1.2,MET));for(const s of [-1,1]){k.put(u,k.box(11.3,4.4,.3,HOLE),0,s*3.7,1.1);k.put(u,k.box(9.7,1.6,.8,'#e9ebea'),0,s*3.7+.6,1.1)}k.put(u,k.box(11.3,2.4,.4,HOLE),0,0,1);k.put(u,k.box(11.3,1.6,.5,MET),0,0,1);P('a-usb',u,215,129,1,{zoom:4})}
 {const g=new T.Group;g.add(k.rbox(128.7,16.2,3,.6,phong('#2b2d2f'),.3));k.put(g,k.box(126,.35,.2,HOLE),0,-7.1,2.95);k.put(g,ink(20,9,(q,p)=>{q.fillStyle='#0c0d0e';p('DVD',10,3.3,5.6,'#0c0d0e',{w:700});q.beginPath();q.ellipse(10,7,8.4,1.15,0,0,7);q.fill();q.fillStyle='#34363a';q.beginPath();q.ellipse(10,7,2,.4,0,0,7);q.fill()},20),-30.9,.4,3.05);P('a-dvd',g,215,152.6,1)}
 /* rack ears with the cut-outs of the size drawing */
 for(const s of [-1,1]){const E=25.5,sh=new T.Shape,y=v=>H/2-v;sh.moveTo(0,y(0));sh.lineTo(E,y(0));sh.lineTo(E,y(41.5));sh.bezierCurveTo(E-13,y(62),E-13,y(108),E,y(129));sh.lineTo(E,y(176));sh.lineTo(0,y(176));sh.closePath();
  for(const v of [19,157]){const p=new T.Path;p.absellipse(9.5,y(v),4.2,4.6,0,Math.PI*2);sh.holes.push(p)}for(const v of [38.5,137.5]){const p=new T.Path;p.absellipse(15.5,y(v),5.6,3.5,0,Math.PI*2);sh.holes.push(p)}
  const e=k.ext(sh,3,BLK,.2);e.position.set(0,0,0);const g=new T.Group;g.add(e);if(s<0){e.geometry.scale(-1,1,1);const ix=e.geometry.attributes,p=ix.position.array,n=ix.normal.array;for(let i=0;i<p.length;i+=9)for(const a of [p,n])for(let j=0;j<3;j++){const z=a[i+j];a[i+j]=a[i+3+j];a[i+3+j]=z}}
  k.part('a-ears',k.put(root,g,s*W/2,0,zF-3.4),{at:[s*8,0,3]})}
 /* ---- rear: x from the left edge seen from behind ---- */
 const R=k.face(root,'right',0,0,-D/2+1),B=k.group(R,-W/2,H/2,0),b=(o,x,y,z=0)=>k.put(B,o,x,-y,z),Q=(i,o,x,y,z=0,op={})=>k.part(i,b(o,x,y,z),op);
 b(k.box(W,H,1,CS),W/2,H/2,-.5);
 {const l=k.plate([[0,0],[W,0],[W,-11.5],[118,-11.5],[118,-4],[0,-4]],1.4,CS,.2);b(l,0,0,.5)}
 for(const x of [152.6,372]){const g=new T.Group;g.add(k.cyl(4.7,5.5,MET));for(let i=0;i<20;i++){const a=i/20*Math.PI*2;k.put(g,k.box(.5,.8,5,'#8f9395'),Math.cos(a)*4.7,Math.sin(a)*4.7,2.8).rotation.z=a}Q('b-ground',fuse(g),x,5.7,1.8,{at:[0,0,5]})}
 for(const [x,y] of [[6.6,43.9],[102.4,43.9],[6.6,155.5],[102.4,155.5],[116.8,18.6],[189,18.6],[116.8,90.1],[189,90.1],[198.2,18.6],[270.4,18.6],[198.2,90.1],[270.4,90.1]])b(scr(),x,y,.4);
 for(const [i,q] of [['b-fan',(x,y)=>x<275&&y<95],['b-vent',(x,y)=>x>275]])Q(i,holes(some(L.rear,q),2.31),0,0,.45,{at:i=='b-fan'?[152,-54,0]:[330,-29,0]});
 /* power supplies */
 b(k.rbox(86.8,32.6,2,.4,SIL,.15),54.5,40.5,.4);
 for(const x of [32.6,76.3]){Q('b-psu',k.rbox(42.9,117.6,2.4,.4,SIL,.15),x,115.7,.4,{at:[0,56,2.4]});
  for(const y of [81.9,123.3]){const g=new T.Group;g.add(k.cyl(17.25,.5,'#8d9193'));g.add(k.cyl(16.6,.7,SIL));for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,s=new T.Shape;s.absarc(0,0,14.9,a-.31,a+.31,false);s.absarc(0,0,10.6,a+.27,a-.27,true);k.put(g,k.ext(s,.3,HOLE,0),0,0,.55)}Q('b-psufan',fuse(g),x,y,2.8,{at:[0,0,1]})}
  Q('b-iec',iec(),x,159.2,2.8,{zoom:5})}
 {const g=new T.Group;g.add(dsub(17,8.3,[5,4]));for(const s of [-1,1])k.put(g,nut(),s*11.65,-.2,0);Q('b-gpi',g,131.1,105.7,.4,{at:[0,0,4],zoom:5})}
 /* the opening for the cards and the connector plate of the PC */
 {const s=new T.Shape,p=[[114.4,121.2],[119.4,116.2],[273.5,116.2],[278.5,111.2],[278.5,60],[283.5,55],[416.4,55],[421.4,60],[421.4,162.6],[416.4,167.6],[119.4,167.6],[114.4,162.6]];p.forEach(([x,y],i)=>i?s.lineTo(x,-y):s.moveTo(x,-y));s.closePath();b(k.ext(s,.5,phong('#3e4043'),.05),0,0,.1);
  b(k.rbox(157.2,43.9,.8,.4,phong('#26272a'),.1),199.7,140.8,.5);b(k.frame(157.2,43.9,.7,.5,.3,MET),199.7,140.8,1)}
 const J=(i,x,y,up)=>{const e=rj(16.4,12.4);if(!up)e.rotation.z=Math.PI;Q(i,e,x,y,1.3,{zoom:4})};
 J('b-xnet',149.3,141.6,1);J('b-lan',149.3,154.4,0);J('b-lan',168.1,137.9,1);J('b-lan',188,137.9,1);J('b-lan',238.5,154.4,1);
 for(const [x,y] of [[132.7,148.7],[132.7,156],[168.1,148.7],[168.1,156],[188,148.7],[188,156]])Q('b-usb',usb(11.6,4.8),x,y,1.3,{zoom:4});
 {const g=new T.Group;g.add(dsub(17,8.3,[5,4]));for(const s of [-1,1])k.put(g,nut(1.9),s*11.6,-.2,0);Q('b-com',g,213.4,138.1,1.3,{at:[0,0,4],zoom:4});const v=new T.Group;v.add(dsub(16.6,8.1,[5,5,5],.5));for(const s of [-1,1])k.put(v,nut(1.9),s*11.6,-.2,0);Q('b-vga',v,213.4,154.4,1.3,{at:[0,0,4],zoom:4})}
 [['dp','b-dpcard'],['plain','b-dpcard'],['sdi1','c-card'],['sdi2','c-card'],['holes','b-blank'],['hdmi','c-card2'],['holes','b-blank']].forEach(([q,i],n)=>b(card(q,i,{l:n==6?L.slot[6]:L.slot[4]}),290.6+20.07*n,55,.7));
 return root}

/* ======== portable PPC ======== */
function grPPC(t){
 const {T,k,MET,GOLD,WHT,SIL,HOLE,BLK,phong,fuse,ink,holes,bnc,rj,usb,hdmi,dp,scr,iec,card,L}=t,root=k.group(null,0,0,0);root.scale.setScalar(GR_S);
 /* x: 0 to 434.3 across the front, y: 0 (top of the corners) to 346.5 down, z: 0 (back) to 230 (front, keyboard closed) */
 const G=k.group(root,-217.15,173.25,-115),g=(o,x,y,z)=>k.put(G,o,x,-y,z),P=(i,o,x,y,z,op={})=>k.part(i,g(o,x,y,z),op);
 const CS=phong('#242528'),FR=phong('#1f2022'),RB=phong('#2b2c2f'),PL=phong('#2f3033'),DK=phong('#0e0f10'),zf=209.7;
 /* case, front rails and corner protectors */
 g(k.box(424.2,333,162,CS),217.15,173.2,91.5);
 const rail=(w,h,x,y)=>g(k.rbox(w,h,37.2,2.6,FR,.8),x,y,172.5);
 rail(424.2,10.4,217.15,12.1);rail(424.2,10.4,217.15,334.2);rail(16.3,333,13.2,173.2);rail(16.3,333,421.1,173.2);
 const ze=186;g(k.box(394,314,1,FR),217.15,173.1,ze-1);
 const rib=(sh,d,z,x,y,rot,n,at)=>{const q=new T.Group;q.add(k.ext(sh(0),d,RB,.8));for(let i=0;i<n;i++)k.put(q,k.ext(sh(.22),1.4,DK,0),0,0,5+i*4.02);return q};
 /* L-shaped rubber: arm across the top, arm down the side */
 const LS=(aw,ah,vw,vh,r)=>e=>{const s=new T.Shape;s.moveTo(-e,-vh);s.lineTo(-e,-r+e);s.quadraticCurveTo(-e,e,r-e,e);s.lineTo(aw,e);s.lineTo(aw,-ah);s.lineTo(vw,-ah);s.lineTo(vw,-vh);s.closePath();return s};
 const flip=(o,sx,sy)=>{const h=new T.Group;o.traverse(m=>{if(!m.isMesh)return;m.geometry=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();m.geometry.scale(sx,sy,1);if(sx*sy<0){const p=m.geometry.attributes.position.array;for(let i=0;i<p.length;i+=9)for(let j=0;j<3;j++){const z=p[i+j];p[i+j]=p[i+3+j];p[i+3+j]=z}}m.geometry.computeVertexNormals();if(m.position.z)m.position.set(m.position.x*sx,m.position.y*sy,m.position.z)});h.add(o);return h};
 for(const [sx,sy,x,y] of [[1,1,0,0],[-1,1,434.3,0],[1,-1,0,346.5],[-1,-1,434.3,346.5]]){
  P('p-pads',flip(rib(LS(56.5,9,6.6,39,7),53.4,0,0,0,0,11),sx,sy),x,y,176.6,{at:[sx*20,-sy*3,53]});
  /* rear corners: seen from the side an arm along the top with grooves and an arm down the back */
  const q=new T.Group,s=new T.Shape;s.moveTo(3.8,-56.8);s.lineTo(3.8,-6);s.quadraticCurveTo(3.8,-1,9,-1);s.lineTo(50,-1);s.lineTo(50,-8);s.lineTo(18,-8);s.lineTo(18,-56.8);s.closePath();const e=k.ext(s,56,RB,.8);q.add(e);e.rotation.y=-Math.PI/2;e.position.set(56,0,0);
  const a=k.rbox(5,48,31.8,1,RB,.4);k.put(q,a,2.5,-32,18.1);a.scale.set(1,.33,1);a.position.set(2.7,-8.2,18.1);for(let i=0;i<7;i++)k.put(q,k.box(5.3,13.2,1.4,DK),2.7,-7.7,21.9+i*4.02);for(const d of [5.7,7.4,9,11])k.put(q,k.box(56.2,55,.5,DK),28,-29,d-2.6);
  const w=new T.Group;w.add(q);const old=[];q.traverse(m=>{if(m.isMesh)old.push(m)});q.updateMatrixWorld(true);const f=new T.Group;for(const m of old){const n=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();m.updateMatrix();n.applyMatrix4(m.matrix);n.scale(sx,sy,1);if(sx*sy<0){const p=n.attributes.position.array;for(let i=0;i<p.length;i+=9)for(let j=0;j<3;j++){const z=p[i+j];p[i+j]=p[i+3+j];p[i+3+j]=z}}n.computeVertexNormals();f.add(k.mesh(n,m.material))}
  P('p-pads',f,x,y,0,{at:[sx*3,-sy*8,34],n:[-sx,0,0]})}
 /* ---- front ---- */
 const Y=v=>v-31.8;
 P('p-screen',(()=>{const s=new T.Group;s.add(k.box(382.7,215.5,1,phong('#050607',{specular:0x222222,shininess:60})));return s})(),217.1,Y(193.6),ze,{at:[0,0,1],zoom:14});
 for(const [x,q] of [[70.2,'#49b35f'],[84.2,'#7c7f80']]){const l=new T.Group;l.add(k.ring(2.45,1.7,.8,'#0b0c0d'));l.add(k.cyl(1.7,.6,q));P('p-lights',l,x,Y(329.3),ze,{zoom:5})}
 const btn=r=>{const o=new T.Group;o.add(k.ring(r,r*.72,1,'#050606'));o.add(k.cyl(r*.7,1.8,'#4d4f51'));return o};
 P('p-power',btn(3.1),122.5,Y(329.4),ze,{zoom:5});for(const x of [260,274.1,288.1,302])P('p-btns',btn(3),x,Y(329.3),ze,{zoom:5});
 for(const x of [162.3,174.3]){const u=usb(13,5.3);u.rotation.z=Math.PI/2;P('p-usb',u,x,Y(329.2),ze,{zoom:5})}
 {const j=rj(17.1,15.2);j.rotation.z=-Math.PI/2;P('p-kbport',j,363.8,Y(329.3),ze,{zoom:5})}
 for(const x of [63.7,368]){P('p-latch',k.rbox(9.3,2.5,.4,.8,HOLE,0),x,Y(59.5),ze,{at:[0,0,1]})}
 for(const s of [0,1]){const m=v=>s?434.3-v:v,o=new T.Group;o.add(k.rbox(26.9,3.4,13,1,RB,.3));for(let i=0;i<4;i++)k.put(o,k.box(1.7,4.4+i*.35,12,DK),-(s?-1:1)*(1.9-3.4*i)*1,.4,.5);P('p-latch',o,m(72.6),Y(35.9),190,{at:[0,2,6],n:[0,1,0]});
  /* hinge */
  for(const [y,h,q] of [[347.9,9.6,'#292b2d'],[355.9,6,'#202224'],[360,1.9,'#0c0d0e']])g(k.box(33.3,h,zf-ze,phong(q)),m(24.5),Y(y),(zf+ze)/2);
  /* fold-out foot */
  const f=new T.Group,q=s?-1:1;f.add(k.box(11.9,5.2,14,DK));k.put(f,k.box(25.7,5,12,DK),q*18.8,0,0);k.put(f,k.plate([[-20.9*q,2.7],[20.9*q,2.7],[-14*q,-2.7],[-20.9*q,-2.7]].sort(()=>0),12,DK,.1),q*42.8,0,-6);k.put(f,k.box(5.6,1.8,8,DK),0,-3.4,0);P('p-feet',f,m(69.3),Y(373.8),186,{at:[q*15,0,6]})}
 /* ---- carrying handle ---- */
 {const h=new T.Group,m=k.cable([[-96,-1,0],[-84,6,0],[-55,19,0],[0,25,0],[55,19,0],[84,6,0],[96,-1,0]],4.6,RB);h.add(m);m.scale.z=1.9;for(const s of [-1,1])k.put(h,k.rbox(22,17,4,2,RB,.4),s*97,0,0).rotation.x=-Math.PI/2;P('p-handle',h,217.15,6.7,112,{at:[0,25,5]})}
 /* ---- left side: x from the back edge, y from the top, as in the drawing ---- */
 const SD=k.face(G,'front',5.1,0,0),s=(o,x,y,z=0)=>k.put(SD,o,x,-y,z),Q=(i,o,x,y,z=0,op={})=>k.part(i,s(o,x,y,z),op);
 s(k.rbox(108.9,148.2,.6,3,phong('#0c0d0e'),0),111.7,95.4,-.1);s(k.rbox(44.5,157.8,.8,3,PL,.1),144.2,248.6,0);
 [['hdmi','c-card2'],['sdi2','c-card'],['sdi1','c-card'],['holes','b-blank'],['plain','b-dpcard'],['dp','b-dpcard'],['holes','b-blank']].forEach(([q,i],n)=>{const c=card(q,i,{w:15.5,h:107,dy:5,l:L.blank});c.rotation.z=Math.PI/2;s(c,54.2,34.1+20.27*n,.5)});
 Q('p-psu',k.rbox(84.2,138.9,1,3,PL,.2),66.5,251.1,0,{at:[-30,50,1]});Q('p-psu',holes(L.side,1.37),0,0,.95,{at:[66,-215,0]});
 for(const [x,y] of [[29.2,195.2],[103.3,195.3],[29.2,305.3],[103.3,305.4],[114,177.9],[171.8,59.1],[171.8,289.5]])s(scr(2.3),x,y,.6);
 {const o=k.rbox(38.1,59,1.6,3.5,phong('#3a3c3f'),.3);s(o,70.4,289.8,1);const sw=new T.Group;sw.add(k.box(21.3,14.2,1.6,phong('#2b2d2f')));k.put(sw,k.box(13.8,10.3,3,'#101112'),0,0,.8);const r=k.box(3.8,9.8,1.6,'#2b2d30');r.rotation.y=.3;k.put(sw,r,4.7,0,2.7);k.put(sw,ink(13.8,10.3,(q,p)=>{p('OFF',2.6,5.1,2.4,'#e9ebea',{r:Math.PI/2});p('ON',7.2,5.1,2.4,'#e9ebea',{r:Math.PI/2})},20),0,0,2.35);Q('p-switch',sw,69.2,274.8,2.6,{zoom:5});const i=iec(26.1,18.2);i.rotation.z=Math.PI/2;Q('p-inlet',i,69.4,299.3,2.6,{zoom:5})}
 const jk=c=>{const o=new T.Group;o.add(k.ring(2.95,2,1.6,c));o.add(k.cyl(2,.5,HOLE));return o};
 for(const [x,y,c] of [[137.7,178.7,'#00aeef'],[147.9,178.7,'#00a651'],[158.1,178.7,'#ec008c'],[137.7,190.4,'#d8cf1e'],[147.9,190.4,'#cccccc']])Q('p-audio',jk(c),x,y,.8,{zoom:4});
 {const o=new T.Group;o.add(k.box(10.5,10.3,2,'#4a4c4f'));k.put(o,k.plate([[-3.4,3.4],[2.2,3.4],[3.6,2],[3.6,-2],[2.2,-3.4],[-3.4,-3.4]],.3,HOLE,.02),0,0,1.9);Q('p-optical',o,158,190.5,.8,{zoom:4})}
 {const j=rj(16,12.1);j.rotation.z=Math.PI/2;Q('b-xnet',j,140.5,230.4,.8,{zoom:4})}
 for(const y of [230.4,251.2,312.1]){const o=new T.Group;o.add(k.rbox(16.3,14.7,1.2,1.5,WHT,.1));for(const x of [-3.6,3.6]){const u=usb(11.2,4.5);u.rotation.z=Math.PI/2;k.put(o,u,x,0,1.15)}Q('b-usb',o,156,y,.8,{zoom:4})}
 {const a=hdmi();a.rotation.z=Math.PI/2;Q('p-video',a,159.7,272.4,.8,{zoom:4});const b=dp();b.rotation.z=Math.PI/2;Q('p-video',b,150.6,273.1,.8,{zoom:4});const u=usb(11.1,4.5);u.rotation.z=Math.PI/2;Q('b-usb',u,152.6,292.8,.8,{zoom:4});const c=new T.Group;c.add(k.rbox(2.9,9.8,1.2,1.4,MET,0));k.put(c,k.rbox(2.3,9,.1,1.1,HOLE,0),0,0,1.18);k.put(c,k.box(.7,6.6,.6,WHT),0,0,.7);Q('p-usbc',c,159.3,292.8,.8,{zoom:4})}
 {const o=new T.Group;o.add(k.ring(5.95,4.9,1.8,'#7d8183'));o.add(k.cyl(5,.6,'#d2d5d6'));for(const a of [.5,1.35,1.8,2.65,3.7,5.7])k.put(o,k.cyl(.7,.2,HOLE,{seg:10}),Math.cos(a)*3.1,Math.sin(a)*3.1,.55);k.put(o,k.box(1.6,2.6,.25,HOLE),0,-1.2,.5);Q('p-ps2',o,140.5,312.1,.8,{zoom:4})}
 /* the two cables that the drawing shows */
 {const o=new T.Group;k.put(o,k.rbox(14.3,8.8,8,1,'#2e3032',.4),128.5,-136.5,3);for(const x of [116.7,119.3])k.put(o,k.box(1.4,6,5.5,'#2e3032'),x,-136.5,6.8);o.add(k.cable([[121,-136.5,7],[104,-135,8],[86,-132.5,8],[66,-130.3,7],[52,-130,5],[44,-131,.5]],2.9,'#232527'));k.part('p-cable',k.put(SD,o,0,0,0),{at:[128,-136.5,11]});
  const a=new T.Group;const pg=k.rbox(17,9,8,4,'#2e3032',.6);pg.rotation.z=-.85;k.put(a,pg,144.5,-175.6,2.5);a.add(k.cable([[138,-168,7],[128,-160,7],[114,-157,6],[90,-158,6],[66,-158.5,5],[52,-158.5,4],[44,-158.5,.5]],1.4,'#232527'));k.part('p-cable',k.put(SD,a,0,0,0),{at:[144.5,-175.6,10]})}
 /* ---- keyboard unit: x across, d away from the case, top at z=0 ---- */
 const kb=()=>{const u=new T.Group,q=1.01,X=v=>v*q-212.1,D=v=>(v-301.4)*q,put=(o,x,y,z=0)=>k.put(u,o,x,-y,z),TK=19.8,KP=(i,o,x,y,z,op)=>k.part(i,put(o,x,y,z),op);
  put(k.rbox(406,283,TK,3,FR,1),0,D(461.7),-TK);put(k.rbox(351,20.4,9,1,FR,.5),0,D(311.5),-12);
  /* rubber corners with their grooves */
  for(const sx of [-1,1])for(const [y,sy] of [[334.6,1],[589.2,-1]]){const c=new T.Group;c.add(k.rbox(32.5,32.5,TK+2.4,7,RB,1));for(const d of [-6,2,10]){k.put(c,k.box(1.2,33,TK+2.7,DK),d*sx*.9,0,(TK+2.4)/2);k.put(c,k.box(33,1.2,TK+2.7,DK),0,-d*sy*.9,(TK+2.4)/2)}k.part('p-kbd',put(fuse(c),sx*192,D(y),-TK-1.2),{at:[0,0,TK+2]})}
  /* keys */
  const cap=[],KM=phong('#6b6e71'),base=phong('#4c4f52');GR_L.keys.forEach(([x,y,w,h])=>{const c=new T.Group;c.add(k.rbox(w-1,h-1,3.2,1.2,base,.4));k.put(c,k.rbox(w-4.6,h-4.6,2.2,1.6,KM,.5),0,1,3);cap.push([c,x,y])});
  const ko=x=>x-212.1,ky=y=>y-127.5*1.0,Kg=new T.Group,y0=301.4*q-(173.91-173.91);for(const [c,x,y] of cap)k.put(Kg,c,ko(x),-(y-301.4*q),0);
  const all=k.put(u,new T.Group,0,0,0);all.add(fuse(Kg));const ys=GR_L.keys.map(a=>a[1]),t0=Math.min(...ys)-12,t1=Math.max(...ys)+22;
  all.add(k.put(new T.Group,ink(424.2,t1-t0,(g2,p)=>{for(const [x,y,w,h,t] of GR_L.keys){const l=t.split('|'),X0=x-w/2+3.4;l.forEach((v,i)=>p(v,X0,y-t0-h/2+4.6+i*(l.length>1?5.8:0),v.length>4?2.6:3.1,'#101112',{al:'left',w:600}))}},9),0,-(t0+(t1-t0)/2-301.4*q),5.28));k.part('p-keys',all,{at:[-80,-150,5],n:[0,0,1]});
  /* touchpad */
  {const o=new T.Group;o.add(k.rbox(76.8,75.8,.8,4,phong('#1f2022'),.1));k.put(o,k.rbox(62.8,47,.7,2.5,phong('#35373a'),.1),0,7.4,.5);for(const s of [-1,1])k.put(o,k.rbox(20.4,9.5,1.6,1.5,phong('#101112'),.3),s*19,-25.7,.6);KP('p-touch',o,X(140.9),D(538.7),0,{at:[0,7,1]})}
  KP('p-lead',k.rbox(177.5,14.9,.4,.6,phong('#050506'),0),X(285.8),D(338.3),0,{at:[-70,0,0]});
  for(const [x,s] of [[46,1],[374.2,-1]]){const o=new T.Group;k.put(o,k.rbox(14.4,4.4,.3,2,phong('#050506'),0),s*5,0,0);o.add(k.cyl(4.9,2.4,'#6a6d70'));k.put(o,k.box(2.1,9.8,1.4,'#1a1b1c'),0,0,1.6);KP('p-lever',o,X(x),D(307.8),-2.9,{at:[0,0,3],zoom:5})}
  for(const x of [59.6,360.6])put(k.rbox(14.8,3.7,.3,1.8,HOLE,0),X(x),D(595.4),0);
  return u};
 {const o=kb(),h=k.group(G,217.15,-326.7,zf);h.rotation.x=-Math.PI/2;h.add(o);k.extra('closed',h,true);
  const c=k.group(G,0,0,0);c.add(k.cable([[366,-297.5,ze+14],[352,-299,ze+22],[330,-305,ze+30],[300,-316,ze+38],[270,-322,ze+46],[245,-325,ze+58],[226,-325.5,ze+62]],2.2,'#101112'));const pl=k.rbox(12,11,13,1,'#1a1b1c',.4);k.put(c,pl,364.3,-297.5,ze+1);k.part('p-lead',c,{at:[330,-305,ze+32]});k.extra('closed',c,true)}
 {const w=new T.Group,u=new T.Group,rods=phong('#2f3134');u.add(k.rbox(398,303,17,4,FR,1.2));for(const s of [-1,1]){for(const [dx,r] of [[4,4.2],[-4,4.2]])k.put(u,k.box(2,240,7,rods),s*200,0,8.5+dx)}w.add(u);k.put(G,w,217.15,-(20+303/2),zf);k.part('p-kbd',w,{at:[0,0,17]});k.extra('closed',w)}
 return root}

/* ======== Audio Breakout Module ======== */
function grABM(t){
 const {T,k,MET,GOLD,WHT,HOLE,phong,fuse,ink,bnc,usb,scr,dsub,nut}=t,root=k.group(null,0,0,0);root.scale.setScalar(GR_S);
 const W=444.5,H=43.18,D=183.9,FW=480.06,C=phong('#5c5e61'),FR=k.mat('#77797c',{metalness:.3,roughness:.5}),RR=k.mat('#9c9ea1',{metalness:.3,roughness:.5});
 k.put(root,k.box(W,H-.8,D-4,C),0,0,-1.5);
 const F=k.group(root,-FW/2,H/2,D/2-3.4),P=(i,o,x,y,z=3,op={})=>k.part(i,k.put(F,o,x,-y,z),op);
 {const s=new T.Shape,a=FW/2,b=H/2,r=3;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);for(const x of [-1,1])for(const y of [-1,1]){const p=new T.Path,cx=x*(a-8.2),cy=y*(b-5.7),w=4.8,h=3.2;p.moveTo(cx-w+h,cy-h);p.lineTo(cx+w-h,cy-h);p.absarc(cx+w-h,cy,h,-Math.PI/2,Math.PI/2,false);p.lineTo(cx-w+h,cy+h);p.absarc(cx-w+h,cy,h,Math.PI/2,Math.PI*1.5,false);s.holes.push(p)}
  k.part('m-ears',k.put(F,k.ext(s,3,FR,.25),FW/2,-H/2,0),{at:[-a+16,0,3]})}
 const shell=(ring,core)=>{const g=new T.Group;g.add(k.cyl(11.1,1.2,k.mat('#d1d3d4',{metalness:.5,roughness:.35})));k.put(g,k.ring(9.9,8.2,2.2,ring),0,0,0);k.put(g,k.cyl(8.2,.4,core),0,0,1.1);return g};
 const tab=()=>{const g=new T.Group;g.add(k.rbox(10.1,5.4,2.4,2.4,k.mat('#d1d3d4',{metalness:.3,roughness:.5}),.4));k.put(g,ink(10,5,(q,p)=>p('PUSH',5,2.6,2.5,'#1b1d1f'),24),0,0,2.42);return g};
 const pin=[[-4.25,-.1],[4.25,-.1],[0,-4]];
 const combo=()=>{const g=shell('#17181a','#17181a');k.put(g,k.cyl(7.95,1.7,k.mat('#8f9194')),0,0,1.1);k.put(g,k.cyl(3.65,.15,HOLE,{seg:28}),0,-.1,2.75);for(const [x,y] of pin)k.put(g,k.cyl(1.65,.15,HOLE,{seg:18}),x,y,2.78);const o=fuse(g);k.put(o,tab(),0,14,0);return o};
 const xf=()=>{const g=shell('#17181a','#17181a');k.put(g,k.cyl(7.95,1.7,k.mat('#8f9194')),0,0,1.1);for(const [x,y] of pin)k.put(g,k.cyl(1.55,.15,HOLE,{seg:18}),x*.95,y,2.78);const o=fuse(g);k.put(o,tab(),0,14,0);return o};
 const xm=()=>{const g=shell(FR,HOLE);for(const [x,y] of pin)k.put(g,k.cyl(1.15,2.2,MET,{seg:14}),x,y,1);return fuse(g)};
 const ci=i=>39.9+23.5*i;
 for(let i=0;i<8;i++)P('m-ain',combo(),ci(i),22.8,3,{at:[0,0,3],zoom:4});for(let i=8;i<13;i++)P('m-aout',xm(),ci(i),22.8,3,{at:[0,0,2],zoom:4});P('m-aesin',xf(),ci(13),22.8,3,{at:[0,0,3],zoom:4});P('m-aesout',xm(),ci(14),22.8,3,{at:[0,0,2],zoom:4});
 for(let i=0;i<15;i++)k.put(F,scr(1.55,k.mat('#5f6264')),ci(i)-10,-12.9,3);for(const x of [73.5,167.5,261.4,355.4])k.put(F,scr(1.55,k.mat('#5f6264')),x,-32.8,3);
 {const o=new T.Group;o.add(k.box(36,10,.6,phong('#24262a',{specular:0x333333,shininess:50})));P('m-disp',o,408.2,23.6,3,{zoom:5});const n=new T.Group;n.add(k.ring(5.7,4.4,1.2,'#7e8082'));n.add(k.cyl(4,9,'#cdcbca',{seg:36}));for(let i=0;i<6;i++){const a=i*Math.PI/3;k.put(n,k.box(1.1,1.5,8.6,'#8f9091'),Math.cos(a)*4,Math.sin(a)*4,4.4).rotation.z=a}P('m-knob',n,444.1,23,3,{turn:1,at:[0,0,9],zoom:5})}
 k.put(F,ink(FW,H,(q,p)=>{for(let i=0;i<15;i++)p(i<8?i+1:i<13?i-7:1,ci(i),36.1,3);q.fillStyle='#1b1d1f';for(const [x,w] of [[69.5,75.9],[174.6,75.8],[237.6,36.1],[312.1,35.9]])q.fillRect(x-w/2,39.4,w,1.3);p('ANALOG IN',122,40.1,3);p('ANALOG OUT',275,40.1,3);p('AES IN',345,40.1,3);p('AES OUT',369,40.1,3)},8.5),FW/2,-H/2,3.05);
 /* rear */
 const R=k.face(root,'right',0,0,-D/2),B=k.group(R,-W/2,H/2,0),Q=(i,o,x,y,op={})=>k.part(i,k.put(B,o,x,-y,1),op);
 k.put(B,k.box(W,H,1.2,RR),W/2,-H/2,.4);const ky=y=>y*H/38.7;
 for(const x of [16.1,34]){const g=new T.Group;g.add(k.cyl(6,2,MET,{seg:6}));g.add(k.cyl(4.2,8,MET));k.put(g,k.cyl(2.95,.15,HOLE),0,0,7.95);k.put(g,k.cyl(.9,.8,GOLD,{seg:12}),0,0,7.6);Q('m-ps',fuse(g),x,ky(23.7),{at:[0,0,8],zoom:4})}
 {const g=new T.Group;g.add(k.box(12.2,12,3,'#6f7376'));k.put(g,k.plate([[-4.5,-3.6],[-4.5,1.9],[-2.8,3.6],[2.8,3.6],[4.5,1.9],[4.5,-3.6]],.2,HOLE,.02),0,0,2.95);k.put(g,k.box(5.4,3.2,1,WHT),0,0,2.9);Q('m-usb',fuse(g),55.1,ky(26.3),{zoom:4})}
 for(const [x,i] of [[125.6,'m-tally'],[191.7,'m-gpio']]){const g=new T.Group;g.add(dsub(42.5,8,[13,12],.75));for(const s of [-1,1])k.put(g,nut(),s*23.85,0,0);Q(i,g,x,ky(27.5),{at:[0,0,4],zoom:5})}
 for(const [x,i] of [[229.7,'m-ref'],[251.4,'m-frin'],[269.4,'m-frout'],[291.1,'m-sdiin'],[308.9,'m-sdiout']]){const g=new T.Group;g.add(k.cyl(4.4,1.6,MET,{seg:6}));g.add(bnc(3.45));Q(i,fuse(g),x,ky(27.9),{at:[0,0,9],zoom:4})}
 k.put(B,ink(W,H,(q,p)=>{const y=ky(19.8);for(const [n,x,v] of [['PS1',16.1,ky(15.6)],['PS2',34,ky(15.6)],['USB',55.1,ky(18.2)],['TALLY',125.6,y],['GPIO',191.7,y],['REF',229.7,y],['IN',251.4,y],['OUT',269.4,y],['IN',291.1,y],['OUT',308.9,y],['TO FRAME',260.4,ky(14)],['SDI 1',300,ky(14)]])p(n,x,v,3)},9),W/2,-H/2,1.05);
 return root}
const GR_BUILD={rack:grRack,ppc:grPPC,abm:grABM};
