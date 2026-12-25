/* EW-DP SKP. Sizes in mm from the dimension drawing in Sennheiser's product specification EW-DP ENG SET v1.2, p. 5. */
function buildSKP(k){
 const U=.1,N=SN(k,U),T=k.T,W=42.4,L=77.7,r=k.group(null,0,0,0);r.scale.setScalar(U);const f=107.6/2,b=f-L;/* front face at +f, XLR towards -z */
 const body=k.mat('#1c1d1e',{roughness:.7,metalness:.1,envMapIntensity:.35}),dark=k.mat('#101112',{roughness:.6});
 k.put(r,k.rbox(W,W,72.5,4.5,body,.4),0,0,f-72.5);k.put(r,k.rbox(W-1,W-1,2.2,5,body,1),0,0,f-74.6);k.put(r,k.rbox(W-5,W-5,3.2,8,body,1.5),0,0,b);
 const F=new T.Group;F.position.z=f;r.add(F);F.add(k.rbox(38,38,.3,2,'#121314',.05));
 const P=(id,g,x,y,o={})=>{k.put(F,g,x,y,.3);k.part(id,g,{zoom:6.9,n:[0,0,1],...o})};
 {const g=N.key(3.2,.9);k.put(g,k.ring(2.55,2.1,.08,'#f2f3f3'),0,0,.9);P('sync',g,-11.2,8.6,{press:.4})}P('p48',N.key(3.2,.9,'48V',{h:1.7}),0,8.6,{press:.4});{const g=N.key(3.2,.9);N.power(g,0,0,.96,1.6);P('power',g,11,8.6,{press:.4})}
 for(const [id,x,c] of [['ldata',-11.2,''],['lp48',0,''],['lpwr',11,'green']])P(id,N.led(.6,()=>c,{off:'#8b8d8e'}),x,14.2,{zoom:6});
 {const g=N.key(3.2,.9);k.put(g,k.cyl(1,.08,'#8b8d8e'),0,0,.9);P('rec',g,-11.2,-1.6,{press:.4});N.t(F,'REC',-11.2,-6.1,.36,1.6)}
 {const g=new T.Group;g.add(k.rbox(8.4,6.4,.15,3.1,'#050606',.02));const n=k.cyl(2.9,1,'#26282a');k.put(g,n,-1.2,0,.1);for(const x of [-.55,.55])k.put(g,k.box(.35,5.2,.5,'#5a5e60'),-1.2+x,0,1);k.put(g,k.cyl(.45,.1,'#e58a1f'),3,0,.15);P('mute',g,10.4,-1.6);N.t(F,'MUTE',10.4,-6.1,.36,1.6)}
 {const g=new T.Group;g.add(k.rbox(19.6,6,.7,2.9,'#2a2c2d',.2));N.t(g,'microSD',-.6,0,.75,1.6);k.put(g,k.frame(3,4.4,.3,.35,1.4,'#6b6f71'),7.6,0,.6);P('sd',g,-4.6,-11.8)}
 {const g=new T.Group;g.add(k.ring(4.1,1.8,2.4,N.met('#b4b8ba')));k.put(g,k.cyl(1.8,.1,'#050506'),0,0,.05);for(let i=0;i<2;i++)k.put(g,k.ring(4.2,3.4,.3,N.met('#a7acae')),0,0,1+i*.8);P('mic',g,11,-11.6);N.t(F,'MIC',11,-17.2,.36,1.6)}
 /* battery door on top, with its release on the right side */
 {const g=new T.Group;g.add(k.rbox(33,60.5,.5,1.5,k.mat('#232526',{roughness:.7,envMapIntensity:.35}),.15));const t=k.face(null,'top',0,W/2-.1,f-6.2-30.2);r.add(t);t.add(g);k.part('door',g,{zoom:13.5,n:[0,0,1]});k.extra('open',g,true);
  const o=new T.Group;t.add(o);k.extra('open',o);const c=new T.Group;c.add(k.frame(33,60.5,.4,1.2,1.5,dark));c.add(k.rbox(30.6,58,.2,1,'#070808',.05));const bt=new T.Group;bt.add(k.rbox(29,54,.5,3,'#26282a',.1));k.put(bt,k.rbox(24,44,.2,2,'#2b5f8d',.03),0,0,.5);k.put(c,bt,0,0,.15);o.add(c);k.part('batt',c,{zoom:13.5,n:[0,0,1]});const w=new T.Group,d=k.rbox(33,60.5,2.2,1.5,body,.4);k.put(w,d,16.5,0,0);w.position.set(-16.5,0,.6);w.rotation.y=-1.9;o.add(w)}
 {const R=k.face(null,'rear',W/2,0,0);r.add(R);/* x runs to the back */const g=new T.Group;g.add(k.rbox(10,5.8,.4,1.6,'#0d0e0e',.05));k.put(g,k.rbox(8.4,3,1.4,1,'#2b2d2e',.3),0,.8,.2);k.put(R,g,36.2-f,8,0);k.part('release',g,{zoom:9,n:[0,0,1]});k.put(R,N.screw(2.4,'#8a8e90'),69-f,.3,-.6)}
 /* XLR with its locking ring */
 {const B=k.face(null,'right',0,0,b);r.add(B);const g=new T.Group;k.put(g,k.cyl(10.6,1.2,dark),0,0,0);k.put(g,k.cyl(12,14.6,k.mat('#151617',{roughness:.8})),0,0,1);for(let i=0;i<60;i++){const a=i/60*2*Math.PI,q=k.box(.55,.55,7.4,'#232526');q.position.set(Math.cos(a)*12,Math.sin(a)*12,9.6);q.rotation.z=a;g.add(q)}k.put(B,g,0,0,0);k.part('ring',g,{zoom:10.5,n:[0,0,1]});
  const x=new T.Group,m=k.mat('#1a1b1c',{roughness:.45,metalness:.5});x.add(k.ring(7.85,6.5,14.3,m));k.put(x,k.cyl(6.5,13.6,'#0c0d0d'),0,0,0);k.put(x,k.box(3.4,2.2,.6,'#000000'),0,5.4,13.7);for(const [px,py,s] of [[3.9,.7,'1'],[-3.9,.7,'2'],[0,-3.6,'3']]){k.put(x,k.cyl(1.25,.1,'#000000'),px,py,13.62);k.put(x,k.ring(1.3,1.05,.12,N.met('#c9b98a')),px,py,13.62);N.t(x,s,px,py+2.5,13.7,1.2)}k.put(x,k.box(2.2,.6,5,N.met('#9ca1a3')),0,7.9,5);k.put(B,x,0,0,15.6);k.part('xlr',x,{zoom:9,n:[0,0,1]});N.t(B,'◂ UNFIX — FIX ▸',0,-14.6,3.1,1.5)}
 return r}
