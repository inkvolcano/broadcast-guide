/* EW-D ASA. Sizes in mm from the dimension drawing in Sennheiser's product specification v1.2, p. 3. y = 0 is the underside of the case, without the feet. */
function buildASA(k){
 const N=SN(k),T=k.T,W=212.1,H=41,D=168,zf=D/2,g=N.root();g.position.y=-H/2*N.U;const dk=N.paint('#2a2a29'),L=k.mat('#b9aea2',{roughness:.6,metalness:.15,envMapIntensity:.5});
 k.put(g,k.rbox(W,H,D-9.6,2.8,dk,.4),0,H/2,-zf);
 {const fr=k.rbox(W,H,10,2.8,L,1.1);k.put(g,fr,0,H/2,zf-10)}
 for(const z of [zf-38.4,zf-38.4-117.5])for(const s of [1,-1]){const c=N.screw(4.1,'#3a3b3b');c.rotation.y=s*Math.PI/2;c.position.set(s*(W/2-.2),19.3,z);g.add(c)}
 for(const x of [-85,85])for(const z of [zf-39,-zf+25]){const c=k.cyl(6.6,2.2,'#171717',{top:7.9});c.rotation.x=-Math.PI/2;c.position.set(x,-2.2,z);g.add(c)}
 const f=k.face(null,'left',0,0,zf),r=k.face(null,'right',0,0,-zf);g.add(f,r);
 {const b=N.key(4.1,2.2);N.power(b,0,-.2,2.26,1.7,'#a81b20');k.put(f,b,90,20.5,-.05);k.part('standby',b,{zoom:6,n:[0,0,1],press:1})}
 {const b=new T.Group;b.add(k.ring(1.75,1.4,.3,'#1b6b2c'));const m=k.cyl(1.4,.7,'#fff');m.material=new T.MeshBasicMaterial({color:new T.Color('#2fd65a').convertSRGBToLinear()});b.add(m);k.put(f,b,90,10,-.05);k.part('led',b,{zoom:5,n:[0,0,1]})}
 N.t(f,'EW DIGITAL',74.5,4.3,.1,2,{w:500,color:'#2b2a29'});
 /* back: the cover folds round a sunk black panel */
 k.put(r,k.rbox(W-8.2,H-5.6,.6,.5,N.paint('#1b1b1a'),.1),0,(H-4.2)/2+.3,-.25);{const c=new T.Group;c.add(k.cyl(3.4,.8,dk));k.put(c,N.screw(2.9,'#9b9ea0'),0,0,.6);k.put(r,c,0,36,.2)}
 const z=.42,ln=P=>k.put(r,k.cable(P.map(p=>[p[0],p[1],0]),.16,'#e9eceb'),0,0,z),pl=P=>{for(let i=1;i<P.length;i++)ln([P[i-1],P[i]])},X=p=>(p-1102)/10.08,Y=p=>(450.4-p)/10.26;
 const rd=(P,q=1.6)=>{const o=[],n=P.length;for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],u=(s,t)=>{const l=Math.hypot(t[0]-s[0],t[1]-s[1]);return [s[0]+(t[0]-s[0])*q/l,s[1]+(t[1]-s[1])*q/l]},A=u(b,a),B=u(b,c);for(let j=0;j<=4;j++){const t=j/4;o.push([(1-t)**2*A[0]+2*t*(1-t)*b[0]+t*t*B[0],(1-t)**2*A[1]+2*t*(1-t)*b[1]+t*t*B[1]])}}const s=new T.Shape;o.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return o.concat([o[0]])};
 const box=P=>{const o=rd(P);pl(o)};
 box([[X(84),Y(87)],[X(1070),Y(87)],[X(838),Y(434)],[X(84),Y(434)]]);box([[X(1090),Y(87)],[X(1918),Y(87)],[X(1918),Y(434)],[X(854),Y(434)]]);box([[81.7,36.2],[96.7,36.2],[96.7,12.2],[81.7,12.2]]);
 const t=(s,x,y,h=2.6)=>N.t(r,s,x,y,z+.12,h);
 const ds=(x,y,w=3.6)=>{const q=k.group(r,x,y,z);k.put(q,k.box(w,.2,.05,'#e9eceb'),0,.35,0);for(const i of [-1,0,1])k.put(q,k.box(w*.27,.2,.05,'#e9eceb'),i*w*.365,-.3,0)};
 t('RF in A/B: DC out',X(452),Y(104),1.9);ds(X(576),Y(105));t('12V/320mA',X(666),Y(104),1.9);t('A 1/2/3/4: DC out',X(1404),Y(104),1.9);ds(X(1526),Y(105));t('12V/500mA',X(1617),Y(104),1.9);
 const al=N.met('#c3c7c9',.45,.5);for(const [x,y] of [[-23.8,24.6],[70.7,24.6]])k.put(r,k.cyl(9.5,.12,al),x,y,z);for(const x of [-71.1,-39.6])k.put(r,k.cyl(8.4,.08,al),x-.5,9,z);
 for(const [id,x,y,s,lx] of [['b4',-86.8,24.6,'B4',X(115)],['b2',-55.3,24.6,'B2',X(433)],['inB',-23.8,24.6],['a4',7.7,24.6,'A4',X(1067)],['a2',39.2,24.6,'A2',X(1381)],['outA',70.7,24.6],['b3',-71.1,9,'B3',X(273)],['b1',-39.6,9,'B1',X(594)],['inA',-8.1,9],['a3',23.4,9,'A3',X(1451)],['a1',54.9,9,'A1',X(1767)]]){k.part(id,k.put(r,N.bnc({hex:7.9}),x,y,z),{zoom:6,n:[0,0,1]});if(s)t(s,lx,y)}
 t('ANT',X(728),Y(187));t('RF in B',X(708),Y(219));t('ANT',X(1147),Y(350));t('RF in A',X(1167),Y(382));t('RF',X(1689),Y(165));t('out',X(1689),Y(198));t('A',X(1691),Y(230));
 {const s=(x,y)=>[89.3+(x-242)/16,21.1+(398-y)/16];for(const [a,x,y,h] of [['use only',240,186,1.7],['NT 12-35 CS',240,219,1.7],['DC in',174,474,1.7],['12V/5A',188,510,1.7]])t(a,...s(x,y),h);ds(...s(243,263),4);const q=k.group(r,...s(242,300),z);k.put(q,k.ring(1.1,.85,.05,'#e9eceb'),0,0,0);k.put(q,k.ring(.55,.35,.05,'#e9eceb'),0,0,0);k.put(q,k.box(2.2,.2,.05,'#e9eceb'),2.1,0,0);k.put(q,k.box(1.3,.2,.05,'#e9eceb'),-1.6,0,0);N.t(q,'+',-3.6,0,.06,1.8);
  const j=new T.Group;j.add(k.ring(3.2,2.2,.5,'#0a0a0a'));j.add(k.cyl(2.3,.05,'#060606'));j.add(k.ring(2.1,1.35,1.4,N.met('#c2c6c8')));j.add(k.cyl(1.35,.6,'#0b0b0b'));j.add(k.cyl(.5,1.4,N.met('#d3d6d7',.85,.25)));k.put(r,j,89.3,21.1,z);k.part('dc',j,{zoom:5,n:[0,0,1]})}
 {const q=new T.Group,m=k.mat('#161616',{roughness:.8,envMapIntensity:.3});k.put(q,k.rbox(5.2,14,20,.8,m,.3),-1.6,0,0);k.put(q,k.rbox(3.4,12,14,.6,m,.3),2.5,0,0);k.put(q,k.rbox(10.8,5,2.4,.6,'#1e1e1e',.2),-9.6,0,13);k.put(q,k.rbox(1.6,5,5,.5,'#1e1e1e',.2),-14.2,0,10.4);k.put(r,q,95.3,9,.35);k.part('relief',q,{zoom:7,n:[0,0,1],az:-.35})}
 return g}
