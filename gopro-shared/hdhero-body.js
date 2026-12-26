/* Body of the HD HERO (v 1: 1080, 960, Naked, Motorsports) and the HD HERO2 (v 2). 60 x 42 x 30 mm, lens on top of that.
   HDHERO(k,g,P,{v,part,lcd}) builds it in group P: x right seen from the front, y up, z to the front. part(id,object,options) can be left out to draw a camera without parts to tap */
const HDHERO=(k,g,P,o={})=>{const {T,S,put,rb}=g,v=o.v||1,part=o.part||(()=>{}),led=o.led||(()=>{}),B=new T.Group;P.add(B);
 const M=k.mat(v==1?'#aaa89c':'#b0aba1',{metalness:.25,roughness:.48,envMapIntensity:.8}),F=k.mat(v==1?'#bfbfba':'#b9b4ad',{metalness:.1,roughness:.5,envMapIntensity:.8}),DK=k.mat('#5c5b56',{roughness:.9}),BK=k.mat('#0b0b0c',{roughness:.6}),INK=k.mat('#2a2a2a',{roughness:.9}),MET=k.mat('#b7b9ba',{metalness:.85,roughness:.3}),Q=s=>k.face(B,s,(s=='rear'?30:s=='front'?-30:0)*S,(s=='top'?21:s=='bottom'?-21:0)*S,(s=='right'?-15:0)*S);
 const rim=(z,r,dir,w,h,x,rad)=>Array.from({length:9},(_,i)=>{const a=i/8*Math.PI/2,c=dir>0?r*(1-Math.cos(a)):r*(1-Math.sin(a));return [z+(dir>0?Math.sin(a)*r:-Math.cos(a)*r),w-2*c,h-2*c,Math.max(.6,rad-c),x,0]});
 /* front part up to the seam, 13 mm from the front; rear part; the last 3 mm have a groove on the left side */
 const lx=v==1?11.6:14.6,ly=v==1?3.6:3.9;
 B.add(g.shell([[2,59.6,41.6,2.8],[2.15,60,42,3],...rim(15-1.8,1.8,1,60,42,0,3)],F,{front:1}));
 B.add(g.shell([[-10.6,60,42,3],[1.85,60,42,3],[2,59.6,41.6,2.8]],M,{back:1}));
 {const r=1.5,rr=rim(-15+r,r,-1,57.6,42,1.2,3);B.add(g.shell([[-15,57.6-2*r,42-2*r,1.5,1.2,0],...rr.slice(1),[-10.6,57.6,42,3,1.2,0]],M,{back:1}))}
 for(const s of [-1,1]){const p=[[-30,s*17.4],[-23.5,s*17.4],[-23.5,s*21],...(g.arc(-27,s*18,3,90*s,180*s,10))];B.add((()=>{const q=new T.Group;g.slab(q,p,-14.2,-10.6,M);return q})())}
 put(B,k.box(.5*S,34.6*S,3.4*S,k.mat('#3a3935',{roughness:.9})),-27.55,0,-12.4);
 /* seam lines */
 {const l=[];for(const s of [1,-1]){l.push([k.box(54*S,.08*S,.2*S,DK),0,s*21,2]);l.push([k.box(.08*S,36*S,.2*S,DK),s*30,0,2])}for(const [e,x,y,z] of l)put(B,e,x,y,z)}
 const ra=Q('right');
 /* battery door: lines on the back and over the top */
 {const d=new T.Group;put(d,k.rbox(47.2*S,38.8*S,.1*S,.4*S,M,.002),0,0,-.02);for(const x of [-23.6,23.6])put(d,k.box(.14*S,38.8*S,.12*S,DK),x,0,.03);put(ra,d,.6,0,0);
  const L=(s,x,y,h,w)=>put(d,k.text(s,{h:h*S,color:'#3f3e3a',w,align:'left'}),x,y,.14);
  if(v==1){L('Resolutions:\nr1 = WVGA @ 60fps\nr2 = 720p @ 30fps\nr3 = 720p @ 60fps\nr4 = 960p @ 30fps\nr5 = 1080p @ 30fps',-14.2,9.8,1.8,500);L('For best sound in high wind use:\n<100mph use non-waterproof door\n>100mph use waterproof door',-10.5,-3.6,1.55,500);put(d,k.text('GoPro',{h:4*S,color:'#262626',w:600}),12.5,-12.6,.14);put(d,k.text('gopro.com',{h:1.9*S,color:'#262626',w:500}),15,-15.8,.14)}
  else{const t=(s,x,y,h,w)=>put(d,k.text(s,{h:h*S,color:'#2b2b2a',w}),x,y,.14);t('GoPro',6,-1,3.4,600);t('gopro.com',-14,-2.2,1.6,500);for(let i=0;i<4;i++)put(d,k.box(1.9*S,1.9*S,.05*S,INK),4.6+i*2.4,-4.6,.1)}
  part('door',d,{})}
 /* HERO Port: long contact slot behind the right edge */
 {const p=new T.Group;p.add(k.frame(3.2*S,24*S,.14*S,.35*S,.8*S,MET));p.add(k.rbox(2.5*S,23.3*S,.08*S,.4*S,BK,.001));put(p,k.box(.7*S,20.5*S,.3*S,'#1d1d1f'),.1,0,.05);for(let i=0;i<30;i++)put(p,k.box(.9*S,.3*S,.06*S,k.mat('#a98a4d',{metalness:.7,roughness:.4})),-.25,(i-14.5)*.68,.3);put(ra,p,-26.6,v==1?0:-2.6,0);part('bus',p,{})}
 const dot=(q,x,y,r,id)=>{const e=new T.Group;e.add(k.cyl(r*S,.3*S,k.mat(id=='x'?'#9b2a26':'#8f8f8d',{roughness:.25}),{seg:28}));put(e,k.ring((r+.35)*S,r*S,.12*S,DK),0,0,0);put(q,e,x,y,0);return e};
 const jack=(q,id,y,r)=>{const e=new T.Group;e.add(k.ring((r+.55)*S,r*S,.18*S,k.mat('#4a4a48',{metalness:.5,roughness:.4})));e.add(k.cyl(r*S,.06*S,'#030303',{seg:28}));put(q,e,id.x,y,0);part(id.n,e,{})};
 /* right side (from the front): ports, 9 mm (v 1) or 7.5 mm (v 2) from the front */
 const R=Q('rear'),px=v==1?-6:-7;
 jack(R,{n:v==1?'hdtv':'composite',x:px},14,v==1?1.75:1.25);jack(R,{n:v==1?'tv':'mic',x:px},-13.8,v==1?1.25:1.75);
 {const u=new T.Group,s=k.shape([[-1.6,4],[1,4],[1.6,3],[1.6,-3],[1,-4],[-1.6,-4]].map(p=>[p[0]*S,p[1]*S]));u.add(k.mesh(new T.ExtrudeGeometry(s,{depth:.16*S,bevelEnabled:false}),MET));const i=k.shape([[-1.2,3.6],[.8,3.6],[1.25,2.8],[1.25,-2.8],[.8,-3.6],[-1.2,-3.6]].map(p=>[p[0]*S,p[1]*S]));put(u,k.mesh(new T.ExtrudeGeometry(i,{depth:.06*S,bevelEnabled:false}),BK),0,0,.13);put(u,k.box(.7*S,5*S,.1*S,'#33322f'),-.2,0,.16);put(R,u,px,-1.5,0);part('usb',u,{})}
 /* left side: card slot, HDMI (v 2), three small openings (v 1, not named in the manual) */
 const L=Q('front');{const s=new T.Group;s.add(k.rbox(2.5*S,26*S,.08*S,.3*S,'#050506',.001));put(s,k.box(1.1*S,23.6*S,.1*S,'#26262a'),-.3,0,.04);put(L,s,6.6,-3.4,0);part('sd',s,{})}
 if(v==1)for(let i=0;i<3;i++)put(L,k.rbox(1.7*S,1.1*S,.06*S,.5*S,'#0a0a0a',.001),-3,(1-i)*2.3-1.6,0);
 else{const h=new T.Group,s=k.shape([[-1.6,6],[.5,6],[1.6,4.7],[1.6,-4.7],[.5,-6],[-1.6,-6]].map(p=>[p[0]*S,p[1]*S])),i=k.shape([[-1.2,5.6],[.35,5.6],[1.2,4.5],[1.2,-4.5],[.35,-5.6],[-1.2,-5.6]].map(p=>[p[0]*S,p[1]*S]));h.add(k.mesh(new T.ExtrudeGeometry(s,{depth:.2*S,bevelEnabled:false}),MET));put(h,k.mesh(new T.ExtrudeGeometry(i,{depth:.06*S,bevelEnabled:false}),BK),0,0,.17);put(h,k.box(.7*S,8.4*S,.1*S,'#2c2c2e'),0,0,.2);put(L,h,.6,0,0);part('hdmi',h,{})}
 /* top: oval shutter button across the seam, dots, light (v 2). Local y of the top face: up = back */
 const top=Q('top');{const mk=(w,h,d,m)=>{const e=k.cyl(S,d*S,m,{seg:48});e.scale.set(w/2,h/2,1);return e},b=new T.Group;b.add(mk(8.6,6.4,.9,k.mat(v==1?'#8b8c88':'#6a6e72',{metalness:.2,roughness:.45})));put(top,mk(9.6,7.4,.08,DK),-15.6,-2,0);put(top,b,-15.6,-2,0);part('shutter',b,{press:.05})}
 {const m=new T.Group;for(let i=-1;i<2;i++)put(m,k.cyl(.45*S,.06*S,'#4c4b47',{seg:14}),i*1.7,0,0);put(top,m,23,3,0);if(v==2)part('micin',m,{})}
 if(v==2){const l=dot(top,-6.4,-10,1.5);led(l,'ledt',{});const b=dot(ra,-26.6,14,1.5);led(b,'ledb',{})}
 /* front */
 const fr=(x,y)=>{const e=new T.Group;put(B,e,x,y,15);return e};
 {const W=v==1?12.4:13,H=v==1?16.6:15.8,e=fr(v==1?-19:-17.6,v==1?6.4:6.9);e.add(k.rbox((W+1)*S,(H+1)*S,.06*S,1*S,k.mat('#8b8a86',{roughness:.5}),.001));put(e,k.rbox(W*S,H*S,.1*S,.5*S,'#6f7a68',.001));put(e,k.screen((W-.6)*S,(H-.6)*S,384,o.lcd),0,0,.12);part('lcd',e,{})}
 {const e=fr(-18.6,v==1?-9.9:-9.4);e.add(k.ring(4.1*S,3.15*S,.1*S,k.mat(v==1?'#807f7a':'#8d8882',{roughness:.5})));const b=k.cyl(3*S,.9*S,k.mat(v==1?'#a3a39f':'#5f5d5b',{metalness:.3,roughness:.4}),{seg:40});e.add(b);part('power',e,{press:.03})}
 {const e=fr(v==1?-7.4:-5,v==1?-10.4:-10.4),r=v==1?3.3:4.9;e.add(k.ring((r+.5)*S,r*S,.12*S,k.mat('#a9a8a3',{roughness:.5})));const d=k.cyl(r*S,.3*S,k.mat(v==1?'#566059':'#7d5a58',{roughness:.15,metalness:.2}),{seg:40});e.add(d);if(o.red)d.traverse(m=>{if(m.isMesh)m.material=new T.MeshBasicMaterial({color:'#e8352c'})});led(e,'led',{})}
 {const t=k.text('HERO',{h:4*S,color:'#262626',w:700});t.rotation.z=0;put(B,t,v==1?12.5:12.6,-15.6,15.06);if(v==2)put(B,k.text('2',{h:4.2*S,color:'#8d8b88',w:700}),21.8,-15.5,15.06)}
 /* lens */
 {const e=fr(lx,ly),lathe=(p,m)=>{const q=k.mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(a[0]*S,a[1]*S)),72),m);q.rotation.x=Math.PI/2;return q},db=m=>{const c=m.clone();c.side=T.DoubleSide;return c};
  if(v==1){e.add(lathe([[12.6,-.05],[12.2,.35],[11.2,2.4],[10.7,5.8],[10.4,6.3],[9.9,6.5]],db(F)));e.add(lathe([[9.9,6.5],[9.7,6.7],[8.6,6.7],[8.4,6.4],[8.2,4.6]],db(k.mat('#77777a',{metalness:.6,roughness:.35}))))}
  else e.add(lathe([[11,-.05],[10.9,6.2],[10.5,7.1],[9.9,7.4],[9.2,7.4],[8.6,6.8],[8.2,4.6]],db(k.mat('#141415',{roughness:.45}))));
  e.add(lathe([[8.2,4.6],[7,4.5],[6.6,3.7],[5.2,3.6],[4.9,3],[0,3]],db(k.mat('#08080a',{roughness:.5}))));
  const gl=lathe(Array.from({length:14},(_,i)=>{const a=i/13*.95;return [Math.sin(a)*8.6,2.2+Math.cos(a)*4.6*(v==1?.95:1.05)]}).reverse(),new T.MeshPhysicalMaterial({color:'#1b1a2a',roughness:.03,transparent:true,opacity:.42,clearcoat:1}));e.add(gl);put(e,k.ring(3.4*S,2.4*S,.1*S,k.mat('#3a3450',{roughness:.2,metalness:.5})),0,0,3.1);part('lens',e,{op:0})}
 return {B,Q}};
