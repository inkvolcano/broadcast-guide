/* EW-DP EK. Sizes in mm from the dimension drawing in Sennheiser's product specification EW-DP ENG SET v1.2, p. 4. */
function buildEK(k){
 const U=.085,N=SN(k,U),T=k.T,W=85.8,H=26.5,D=66.6,r=k.group(null,0,-3.1,0);r.scale.setScalar(U);
 const body=k.mat('#1b1c1d',{roughness:.7,metalness:.1,envMapIntensity:.35}),dark=k.mat('#0f1011',{roughness:.6}),f=D/2;
 const box=k.rbox(W-1.2,H,D-1,4,body,.5);k.put(r,box,-.6,0,-f);const cover=k.rbox(1.6,H-3,D-6,.8,body,.3);
 const F=new T.Group;F.position.z=f-1;r.add(F);F.add(k.rbox(82,23.5,.9,3,'#0b0c0c',.15));k.part('case',box,{zoom:19.2});
 const P=(id,g,x,y,o={})=>{k.put(F,g,x,y,.9);k.part(id,g,{zoom:7.36,n:[0,0,1],...o});return g};
 P('display',(()=>{const g=new T.Group;g.add(k.screen(43.7,43.7*EKH/EKW,1400,(c,cw,ch,s)=>ekLcd(c,cw/EKW,s)));g.children[0].position.z=.1;return g})(),-10.75,-.3,{zoom:8.64});
 P('link',N.led(.75,s=>s.led?s.led.link:'green'),15.3,-2.2,{zoom:6.4});P('data',N.led(.75,s=>s.led?.data),15.3,-5.2,{zoom:6.4});
 const tri=m=>{const g=N.key(3.1,1);k.put(g,k.mesh(new T.ShapeGeometry(k.shape([[-1.6,-m],[1.6,-m],[0,m*1.2]])),new T.MeshBasicMaterial({color:'#f1f2f2',side:2})),0,0,1.06);return g};
 P('up',tri(1),20.3,4,{press:.5});P('down',tri(-1),20.3,-4,{press:.5});P('set',N.key(3.1,1,'SET',{h:1.5}),28.4,4,{press:.5});
 {const g=N.key(3.1,1,'SYNC',{h:1.25});k.put(g,k.ring(2.9,2.65,.06,'#dfe2e2'),0,0,1);P('sync',g,28.4,-4,{press:.5})}{const g=N.key(3.1,1);N.t(g,'ESC',0,.9,1.06,1.25,{color:'#e8eae9'});N.power(g,0,-1.1,1.06,.75);P('esc',g,36.4,0,{press:.5})}
 /* left side: sockets */
 const L=k.face(null,'front',-W/2,0,0);r.add(L);/* x runs to the front of the receiver */
 L.add(k.rbox(40.6,17.8,.25,2.6,'#0b0c0c',.05));const J=(id,x,s)=>{const g=new T.Group;g.add(k.ring(4.1,1.8,2.4,N.met('#b4b8ba')));k.put(g,k.cyl(1.8,.1,'#050506'),0,0,.05);for(let i=0;i<2;i++)k.put(g,k.ring(4.25,3.4,.3,N.met('#a7acae')),0,0,1+i*.8);k.put(L,g,x,-.65,.25);k.part(id,g,{zoom:7.36,n:[0,0,1]});if(s)N.t(L,s,x,5.6,.3,1.7)};
 J('out',-13,'MIC OUT');J('phones',0);{const h=new T.Group;const a=new T.Mesh(new T.RingGeometry(1,1.28,20,1,0,Math.PI),new T.MeshBasicMaterial({color:'#f0f1f1'}));a.userData.ink=1;h.add(a);for(const s of [-1,1])k.put(h,k.box(.6,1.1,.05,'#f0f1f1'),s*1.1,-.5,0);k.put(L,h,0,5.4,.3)}
 {const g=new T.Group;g.add(k.frame(9.4,3.7,1,.6,1.8,N.met('#aab0b2')));g.add(k.rbox(8.2,2.5,.1,1.2,'#050505',.01));k.put(g,k.box(6.2,.7,.8,'#3c4042'),0,0,.05);k.put(L,g,12.5,5.8,.25);k.part('usb',g,{zoom:7.36,n:[0,0,1]});N.t(L,'USB',12.5,.4,.3,1.7);N.t(L,'POWER',12.5,-2,.3,1.7)}
 /* right side: battery cover and catches */
 const cl=new T.Group;k.put(cl,cover,W/2-1,0,-f+3);r.add(cl);k.part('cover',cover,{zoom:9.6,n:[1,0,.4]});k.extra('open',cl,true);cover.position.y=-.4;
 for(const [z,nz] of [[f-5.2,.6],[-f+.7,-.6]]){const c=k.rbox(2.6,7.7,4.6,.6,k.mat('#2a2c2d',{roughness:.6}),.2);k.put(r,c,W/2-.9,-6.6,z);k.part('catch',c,{zoom:8,n:[1,0,nz]})}
 const op=new T.Group;r.add(op);k.extra('open',op);{const R=k.face(null,'rear',W/2-.3,0,0);op.add(R);R.add(k.box(58,21,.6,'#08090a'));const b=new T.Group;b.add(k.rbox(30,15,9,3,'#26282a',.4));k.put(b,k.rbox(26,11.5,.3,2,'#2b5f8d',.05),0,0,9);k.put(R,b,0,0,.2);k.part('batt',b,{zoom:9.6,n:[0,0,1]});const c=k.rbox(D-6,H-3,1.6,.8,body,.3),w=new T.Group;k.put(w,c,0,(H-3)/2,0);w.position.set(0,H/2-1,1);w.rotation.x=.35;R.add(w)}
 /* feet with magnets */
 {const B=k.face(null,'bottom',0,-H/2,0);r.add(B);for(const x of [-32,32])for(const z of [-22,22]){const g=new T.Group;g.add(k.ring(5.4,2.6,1.5,'#111213'));g.add(k.cyl(2.7,.4,N.met('#8b8f91')));k.put(g,k.cyl(1,.5,'#1a1a1a',{seg:6}),0,0,0);k.put(B,g,x,z,0);k.part('feet',g,{zoom:11.2,n:[0,0,1]})}}
 /* antennas, folded up at their hinge */
 for(const x of [-30.2,30.2]){const g=new T.Group,m=k.mat('#141516',{roughness:.75}),B=k.face(null,'right',0,0,0);g.add(B);B.add(k.cyl(3.6,3,m,{top:3.1}));k.put(B,k.cyl(3.1,5.9,m),0,0,3);for(const s of [-1,1])k.put(g,k.box(1.6,5.4,5.6,m),s*2.3,1.6,-8.9);
  const h=k.cyl(1.2,6.4,N.met('#8d9193'));h.rotation.y=Math.PI/2;k.put(g,h,-3.2,0,-8.9);const L1=115.5,t=txTurn(k,[[0,2.4],[5,3.3],[13,3.3],[17.6,2.7],[17.7,1.9],[L1-10,1.9],[L1-9.9,2.9],[L1-3,2.9],[L1-1,2],[L1,0]],m);k.put(g,t,0,0,-8.9);k.put(r,g,x,1.6,-f+.4);k.part('ant',g,{zoom:19.2,n:[0,0,-1]})}
 return r}
