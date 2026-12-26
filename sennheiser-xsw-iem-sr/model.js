/* XSW IEM SR. Sizes in mm from the dimension drawing in Sennheiser's product specification v1.1, p. 3. y = 0 is the underside of the case, without the feet. */
var XIS0=null;
function buildXIS(k){const N=SN(k),T=k.T,W=200,H=42,D=120.5,zf=D/2,g=N.root();g.position.y=-H/2*N.U;const dk=N.paint('#262728'),rim=k.mat('#4a4d4f',{roughness:.6,metalness:.2,envMapIntensity:.35}),X=x=>x-W/2;
 k.put(g,k.rbox(W,H,D-5,3,dk,.4),0,H/2,-zf);k.put(g,k.rbox(W,H,5.2,4.5,rim,.9),0,H/2,zf-5.2);k.put(g,k.rbox(W-2.6,H-2.6,.5,3.6,N.paint('#131415'),.1),0,H/2,zf-.3);
 for(const z of [zf-24,zf-94])for(const s of [1,-1]){const c=N.screw(4,'#3a3b3b');c.rotation.y=s*Math.PI/2;c.position.set(s*(W/2-.2),21,z);g.add(c)}
 for(const x of [-78,78])for(const z of [zf-20,-zf+20]){const c=k.cyl(8.5,2,'#121213',{top:8});c.rotation.x=-Math.PI/2;c.position.set(x,0,z);c.rotation.x=Math.PI/2;g.add(c)}
 const f=k.face(null,'left',0,0,zf+.2),r=k.face(null,'right',0,0,-zf);g.add(f,r);const P=(id,ob,x,y,q={})=>k.part(id,k.put(f,ob,x,y,q.z??0),{zoom:5,n:[0,0,1],...q});
 /* front */
 P('phones',N.jack(5.3,{h:1.4}),X(22),19.4);{const q=N.knob(5.3,11.5,'#1d1e1f',{n:40,mark:Math.PI/2});P('volume',q,X(40),19.4,{turn:1,az:.35,el:.2})}
 N.t(f,'PHONES',X(22),9.4,.1,2);N.t(f,'VOLUME',X(40),9.4,.1,2);k.put(f,k.cyl(.35,.05,'#e8eae9'),X(35.6),12.9,.02);k.put(f,k.cyl(.75,.05,'#e8eae9'),X(43.9),13.1,.02);
 {const q=new T.Group;q.add(k.rbox(57.6,18.6,.25,.5,'#060708',.05));k.put(q,k.screen(57,18,1140,(c,w,h,s)=>xisDraw(c,w/570,s||XIS0)),0,0,.3);P('display',q,X(84),21,{zoom:8})}
 P('ir',k.rbox(6.5,18.6,.3,.5,k.mat('#170e12',{roughness:.2,envMapIntensity:.5}),.05),X(115.75),21,{zoom:5});
 const key=(id,s,x,y,ic)=>{const b=N.key(4,2.2,s,{h:s=='SYNC'?1.9:2.1});if(ic)k.put(b,k.mesh(new T.ShapeGeometry(k.shape([[-1.5,-.7*ic],[1.5,-.7*ic],[0,.9*ic]])),k.mat('#e8eae9',{side:2})),0,0,2.26);P(id,b,X(x),y,{press:1})};
 key('up','',138,28,1);key('down','',138,14,-1);key('set','SET',152,28);key('sync','SYNC',152,14);
 {const b=N.key(4,2.2);N.power(b,0,-.2,2.26,1.6,'#b3202a');P('standby',b,X(191),21,{press:1})}
 N.t(f,'XSW IEM',X(170.5),5,.1,2.2,{w:500});
 /* back, seen from behind: x runs from the strain relief to the antenna */
 k.put(r,k.rbox(W-1,H-1,.4,2.6,dk,.1),0,H/2,-.2);k.put(r,k.rbox(W-10.5,H-5,.3,1.5,N.paint('#1a1b1c'),.05),0,(H-4.6)/2+.2,.1);const z=.42,B=(id,ob,x,y,q={})=>k.part(id,k.put(r,ob,x,y,z),{zoom:5,n:[0,0,1],...q}),bt=(s,x,y,h=1.8)=>N.t(r,s,x,y,z+.1,h);
 {const q=new T.Group;q.add(k.rbox(9.5,8.6,.7,2,dk,.1));k.put(q,k.cyl(3,.6,'#1c1d1e'),0,-1,.6);k.put(q,N.screw(2.3,'#5b5d5e'),0,-1,.5);k.put(r,q,0,36,.2)}
 {const q=new T.Group,m=k.mat('#161617',{roughness:.8,envMapIntensity:.3});k.put(q,k.rbox(5,21.6,9,1,m,.4),0,0,0);k.put(q,k.box(5,3,6,m),0,9.3,12);k.put(q,k.box(5,21.6,1.6,m),0,0,14.2);k.put(q,k.box(5,3,3,m),0,-9.3,10.5);B('relief',q,-W/2+22,17.5,{az:-.5,el:.2,zoom:6})}
 {const j=new T.Group;j.add(k.ring(3.6,2.7,.8,'#0a0a0a'));j.add(k.cyl(2.8,.05,'#060606'));j.add(k.ring(2.7,1.7,.9,N.met('#c2c6c8')));k.put(j,k.cyl(.5,1,N.met('#d3d6d7',.85,.25)),0,0,.1);B('dc',j,-60,10.4)}
 N.box(r,-69.5,4,-50.5,32.6,z,'#c9cccb',1,.2);bt('DC In',-60,29.4,2);{const q=k.group(r,-60,23.6,z+.05);k.put(q,k.ring(1.1,.85,.05,'#e9eceb'));k.put(q,k.cyl(.45,.05,'#e9eceb'));for(const s of [1,-1])k.put(q,k.box(1.8,.2,.05,'#e9eceb'),s*2,0,0);N.t(q,'+',-3.9,0,.06,1.8);N.t(q,'-',3.9,0,.06,1.8)}bt('12V',-58.2,20.2,1.7);{const q=k.group(r,-62.6,20.2,z+.05);k.put(q,k.box(3,.2,.05,'#e9eceb'),0,.35,0);for(const i of [-1,0,1])k.put(q,k.box(.8,.2,.05,'#e9eceb'),i*1.1,-.3,0)}bt('500mA',-59.6,17,1.7);
 N.box(r,-36,2,36,32.6,z,'#c9cccb',1,.2);
 for(const [id,x,n] of [['inl',-20,'Left / Mono'],['inr',20,'Right Input']]){const q=new T.Group,bl=c=>k.mat(c,{roughness:.65,envMapIntensity:.3});q.add(k.ring(11.2,9.8,3,N.met('#9fa3a5',.5,.45)));q.add(k.ring(9.8,7.6,1.8,bl('#1b1c1d')));q.add(k.cyl(8,.4,bl('#0e0f0f')));k.put(q,k.ring(5,3.2,1.3,N.met('#8f9496')),0,0,.2);k.put(q,k.cyl(3.2,.3,'#030303'),0,0,.35);for(const a of [30,150,270]){const u=a*Math.PI/180;k.put(q,k.cyl(1.5,.3,'#030303'),6.1*Math.cos(u),6.1*Math.sin(u),1);k.put(q,k.ring(1.8,1.4,.4,N.met('#8f9496')),6.1*Math.cos(u),6.1*Math.sin(u),.9)}
  k.put(q,k.rbox(10.5,5.4,5.8,2,N.met('#9da1a3',.4,.5),.5),0,14.2,0);N.t(q,'PUSH',0,14.2,5.95,1.6,{color:'#54585a',w:600});B(id,q,x,19.4,{el:.15});for(const [a,b] of [[-10,-10],[10,10]])k.put(r,N.screw(1.5,'#5d6061'),x+a,19.4+b,z);bt(n,x,5.2,1.9)}
 bt('BAL',0,24,1.8);bt('AF In',0,20.6,1.8);
 N.box(r,58,4,82,32.6,z,'#c9cccb',1,.2);bt('Antenna',70,28.6,2);{const b=N.bnc({hex:6.6});b.scale.z=.96;k.put(r,k.cyl(10,.5,'#111213'),70,13.2,z-.1);B('rf',b,70,13.2)}
 /* supplied rod antenna, bent upwards */
 {const q=new T.Group,m=k.mat('#1a1b1c',{roughness:.7,envMapIntensity:.3});k.put(q,k.cyl(4.7,11,N.met('#8f9496',.6,.4)),0,0,0);for(let i=0;i<22;i++){const a=i/22*Math.PI*2,c=k.box(.9,.5,6,N.met('#7f8486'));c.position.set(Math.cos(a)*4.7,Math.sin(a)*4.7,5);c.rotation.z=a+Math.PI/2;q.add(c)}k.put(q,k.cyl(4.65,18,m,{top:4.2}),0,0,11);const v=k.group(q,0,0,29);v.rotation.x=-Math.PI/2;k.put(v,k.cyl(4.65,22,m),0,0,-5);k.put(v,k.cyl(4.65,20,m,{top:3.9}),0,0,17);k.put(v,k.cyl(3.9,43,m),0,0,37);k.put(v,k.ring(4,3.4,.7,'#050505'),0,0,71);k.put(v,k.cyl(3.9,2,m),0,0,80);const s=k.mesh(new T.SphereGeometry(3.9,20,12),m);k.put(v,s,0,0,82);const p=k.put(r,q,70,13.2,3.5);k.part('ant',p,{zoom:13,n:[0,0,1],az:-.5,el:.15});k.extra('ant',p)}
 return g}
