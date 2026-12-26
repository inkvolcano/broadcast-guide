/* SR 2050 IEM (two transmitters) and SR 2000 IEM (one) in the same 19-inch case. Sizes in mm: outside from the specifications (483 x 43 x 217), the front measured on Sennheiser's photo, the back on the drawing in the manual, p. 59.
   x = 0 the middle, y = 0 the underside. */
function buildSR2(k,m,O={}){
 const twin=m!='one',U=.028,N=SN(k,U),T=k.T,W=422.8,H=42.6,D=205,zf=D/2,g=k.group(null,0,-H/2*U,0);g.scale.setScalar(U);
 const blk=N.paint('#1b1c1d'),fr=k.mat('#202122',{roughness:.7,metalness:.1,envMapIntensity:.32}),GR=O.stripe||'#3a8573',teal=k.mat(GR,{roughness:.7,metalness:0,envMapIntensity:.4}),INK='#e4e8e7';
 k.put(g,k.rbox(W,H-1,D-4,1.2,blk,.4),0,H/2,-zf);k.put(g,k.rbox(W,H,4,1,fr,.6),0,H/2,zf-4);k.put(g,k.box(W,.5,.2,'#0b0c0c'),0,4.4,zf+.02);
 const f=k.face(null,'left',0,0,zf),r=k.face(null,'right',0,0,-zf);g.add(f,r);const t=(p,s,x,y,h,q={})=>N.t(p,s,x,y,.1,h,{color:INK,...q});
 /* rack ears with a grip */
 for(const s of [1,-1]){const e=new T.Group,sh=k.shape([[0,0],[31,0],[31,43],[0,43]]);const hole=(x,y,w,h)=>{const p=new T.Path,q=h/2,a=w/2-q;p.absarc(x+a,y,q,-Math.PI/2,Math.PI/2,false);p.absarc(x-a,y,q,Math.PI/2,Math.PI*1.5,false);p.closePath();sh.holes.push(p)};hole(9.1,37.2,10.3,6.9);hole(9.1,5.4,10.3,6.9);const c=new T.Path;c.absarc(17,21,7.9,0,Math.PI*2,true);sh.holes.push(c);
  const pl=k.ext(sh,3,fr,.4);e.add(pl);k.put(e,k.rbox(8.4,44,13,3,fr,1.2),26,21.4,0);k.put(e,k.box(2.6,38,150,fr),30.4,21.4,-74);if(s>0){e.scale.x=-1;e.traverse(o=>{if(o.isMesh)o.material=k.mat('#202122',{roughness:.7,metalness:.1,envMapIntensity:.32,side:2})})}k.put(f,e,s*241.5,0,-3);if(s<0)k.part('ears',e,{zoom:9,n:[0,0,1]})}
 /* one transmitter: x of the middle of its parts, measured from the left transmitter */
 const unit=(dx,b)=>{const put=(id,o,x,y,q={})=>{k.put(f,o,x+dx,y,q.z??.02);if(!b)k.part(id,o,{zoom:6,n:[0,0,1],...q})};
  /* green line and field */
  k.put(f,k.box(158.2,1.2,.1,teal),-118.5+dx,5.7,.02);{const L=[],R=[];for(let i=0;i<=20;i++){const y=5.1+37.1*i/20,u=(y-23.4)/18.5;L.push([-33.2-6.4*u*u,y]);R.push([-17-4.2*u*u,y])}const s=k.mesh(new T.ShapeGeometry(k.shape([...L,...R.reverse()])),teal);k.put(f,s,dx,0,.06)}
  put('phones',N.jack(5.3,{h:1}),-198.1,14);{const q=k.group(f,-188.7+dx,19.4,.1),mt=new T.MeshBasicMaterial({color:INK}),a=new T.Mesh(new T.RingGeometry(1.8,2.2,24,1,0,Math.PI),mt);k.put(q,a,0,.4,0);for(const s of [-1,1])k.put(q,k.box(1.1,2,.05,INK),s*1.7,-1,0)}
  put('volume',N.knob(6.4,13.5,'#1f2021',{mark:-2.4}),-178.6,14.6,{turn:1});k.put(f,k.cyl(.65,.05,INK),-185.3+dx,7.6,.08);k.put(f,k.cyl(1.05,.05,INK),-171+dx,7.6,.08);
  /* SYNC key with an orange ring */
  {const o=new T.Group,rg=k.ring(4.5,3.2,.5,'#ff7a14');rg.material=new T.MeshBasicMaterial({color:'#ff7a14'});k.screens.push(s=>rg.material.color.set(s.on===false?'#6b3d17':'#ff7a14').convertSRGBToLinear());o.add(rg);o.add(k.cyl(3.1,1.1,'#1d1e20',{top:2.9}));put('sync',o,-152.4,19.6,{press:.6})}
  t(f,'sync',-153.4+dx,27.8,2.9,{w:700});{const a=new T.Mesh(new T.ShapeGeometry(k.shape([[-1.2,-2],[-1.2,2],[1.6,0]])),new T.MeshBasicMaterial({color:INK}));k.put(f,a,-147.6+dx,27.7,.1)}k.put(f,k.box(2.4,.4,.05,INK),-146.4+dx,19.6,.08);
  /* window: infrared field with the blue light on the left, display on the right */
  k.put(f,k.rbox(78.1,27.4,.3,.8,k.mat('#050505',{roughness:.3,envMapIntensity:.4}),.05),-105.7+dx,21,0);
  {const q=k.screen(61.4,25.2,1240,(c,w,h,s)=>(O.draw||sr2Draw)(c,w/OW,s.s||s.on===false?s:SRS0,h/OH));const o=new T.Group;o.add(q);put('display',o,-98.2,21.1,{z:.34})}
  {const q=k.rbox(11.5,22,.08,.6,'#0b0b0c',.01);q.material=new T.MeshBasicMaterial({color:'#0b0b0c'});if(!b)k.screens.push(s=>q.material.color.set(s.led?.ir=='blue'?'#2f7bff':'#0b0b0c').convertSRGBToLinear());const o=new T.Group;o.add(q);put('ir',o,-137,21,{z:.32})}
  put('jog',N.knob(6.8,15,'#1f2021',{n:8}),-45.7,17.6,{turn:1});{const q=k.group(f,-45.7+dx,29.8,.1),mt=new T.MeshBasicMaterial({color:INK,side:2});const a=new T.Mesh(new T.RingGeometry(12,12.5,24,1,Math.PI*.36,Math.PI*.28),mt);k.put(q,a,0,-10.6,0);k.put(q,k.cyl(.75,.05,INK),0,1.7,0);for(const s of [1,-1]){const h=new T.Mesh(new T.ShapeGeometry(k.shape([[0,-1],[0,1],[s*2.6,0]])),mt);h.rotation.z=-s*.5;k.put(q,h,s*5,.4,0)}k.put(q,k.box(.4,2.4,.05,INK),0,.2,0);const h=new T.Mesh(new T.ShapeGeometry(k.shape([[-.9,0],[.9,0],[0,-1.4]])),mt);k.put(q,h,0,-.8,0)}
  /* round key: esc and standby */
  t(f,'esc',-26.2+dx,30.6,2.6,{w:700});{const o=new T.Group,rg=k.ring(7.2,5.2,.6,'#f01832');rg.material=new T.MeshBasicMaterial({color:'#f01832'});o.add(rg);o.add(k.cyl(5.1,1.2,'#1a1b1d',{top:4.9}));put('standby',o,-26.3,19.6,{press:.7})}{const q=k.group(f,-26.2+dx,8.8,.1),mt=new T.MeshBasicMaterial({color:'#f4f7f6'});q.add(new T.Mesh(new T.RingGeometry(1.4,1.8,28,1,Math.PI*.68,Math.PI*1.64),mt));k.put(q,k.box(.4,1.9,.05,'#f4f7f6'),0,1.2,0)}};
 if(O.right&&!twin)unit(212.2,0);else unit(0,0);if(twin)unit(212.2,1);t(f,O.name||'Stereo Transmitter '+(twin?'SR 2050 IEM':'SR 2000 IEM'),13.9,31.4,2.5,{w:500});
 /* back */
 const z=.02,B=(id,o,x,y,q={})=>{k.put(r,o,x,y,z);id&&k.part(id,o,{zoom:6,n:[0,0,1],...q});return o},bt=(s,x,y,h=1.9)=>N.t(r,s,x,y,.1,h,{color:'#e6eae9'});
 {const o=new T.Group;o.add(k.rbox(43,20,1.2,8,'#141516',.3));const I=k.rbox(24,16.5,1.6,2,'#0a0a0b',.3);k.put(o,I,0,0,.1);k.put(o,k.frame(24,16.5,1.4,1.6,2,'#232526'),0,0,1.1);for(const [x,y] of [[-7,1],[0,-2.4],[7,1]])k.put(o,k.box(1.6,5,2.4,N.met('#c9cdce')),x,y,2);for(const s of [-1,1])k.put(o,N.screw(2.2,'#8d9192'),s*17,0,1.1);B('mains',o,-182.8,20.5)}bt('~100 - 240V',-182.8,7,2);
 {const o=new T.Group,m=k.mat('#2b2d2e',{roughness:.7,metalness:.15,envMapIntensity:.35});k.put(o,k.rbox(47,8,2,.8,m,.3),0,2.4,0);for(const [x,w] of [[-19,7],[-1,8],[19,6]]){k.put(o,k.rbox(w,13,2,.8,m,.3),x,0,0);k.put(o,k.rbox(w,4,7,.8,m,.4),x,-4.6,1)}k.put(o,N.screw(2.4,'#8d9192'),10.4,2.6,2);B('relief',o,-134,29.5,{zoom:7})}
 if(O.back){O.back({k,N,r,B,bt,z,twin});return g}
 const jack=(id,x)=>B(id,N.jack(6,{h:1.4}),x,14),combo=(id,x)=>{const o=new T.Group;o.add(k.ring(10.8,9.4,2,k.mat('#1a1b1b',{roughness:.6,envMapIntensity:.3})));o.add(k.ring(9.4,7.6,1.2,k.mat('#242525',{roughness:.7,envMapIntensity:.3})));o.add(k.cyl(7.6,.3,'#0c0d0d'));k.put(o,k.ring(4.9,3.1,1,N.met('#aeb2b3')),0,0,.2);k.put(o,k.cyl(3.1,.2,'#030303'),0,0,.35);for(const a of [30,150,270]){const q=a*Math.PI/180;k.put(o,k.cyl(1.2,.3,'#030303'),5.7*Math.cos(q),5.7*Math.sin(q),1)}k.put(o,k.rbox(6,3.6,2.4,1.4,N.met('#c3c7c8',.4,.45),.3),0,12.6,.1);N.t(o,'PUSH',0,12.5,2.6,1.1,{color:'#5d6162',w:600});B(id,o,x,23.4);k.put(r,N.screw(1.9,'#8d9192'),x-6.6,35,z)};
 const side=(L,o)=>{const b=o.b,q=twin&&b?'b':'a',n=twin?(b?' B':' A'):'';B('led'+q,(()=>{const q=new T.Group;q.add(k.ring(2.5,2,.5,'#0d0e0e'));q.add(k.cyl(2,.7,'#c9a52c',{top:1.6}));return q})(),o.led,9.4,{zoom:5});if(twin)bt(b?'B':'A',o.led,14.6,2.1);B('lan'+q,N.rj45(17,15),o.lan,14.8);bt('ETHERNET RJ-45',o.lan,3.4,1.7);
  jack('ll'+q,o.l[0]);jack('lr'+q,o.l[1]);bt('Loop Out'+n,(o.l[0]+o.l[1])/2,22.8,2.1);bt('BAL',(o.l[0]+o.l[1])/2,19.7,2);k.put(r,k.box(12,.25,.05,'#e6eae9'),(o.l[0]+o.l[1])/2,14.4,z);bt('+22dBu',(o.l[0]+o.l[1])/2,11.2,1.9);bt('MAX',(o.l[0]+o.l[1])/2,8.2,1.9);bt('L (I)',o.l[0],4.4,1.8);bt('R (II)',o.l[1],4.4,1.8);
  combo('il'+q,o.i[0]);combo('ir'+q,o.i[1]);const c=(o.i[0]+o.i[1])/2;bt('BAL',c+1,9.8,2);bt('AF IN'+n,c+1,6.6,2);bt('L (I)',o.i[0],6,1.8);bt('R (II)',o.i[1],6,1.8);k.put(r,N.screw(1.9,'#8d9192'),c-7.4,10.4,z);
  B('rf'+q,N.bnc({hex:8.2}),o.a,13);bt('ANT'+n,o.a+(b?-13:0),b?22.6:27.6,2);if(!b)k.put(r,N.screw(1.9,'#8d9192'),o.a,32,z);bt('RF OUT',o.a,2.6,1.7)};
 side(0,{b:1,led:-134.4,lan:-121.9,l:[-97.2,-72.4],i:[-45.2,-11],a:24.5});if(twin)side(1,{b:0,led:44.9,lan:57.2,l:[76.9,101.5],i:[123.1,157.3],a:196.7});
 k.put(r,k.rbox(108,13.4,.1,.6,'#0d0e0e',.01),55,31.3,z);bt('Stereo Transmitter '+(twin?'SR 2050 IEM':'SR 2000 IEM'),52,34.6,2);
 return g}
var SRS0=null;
