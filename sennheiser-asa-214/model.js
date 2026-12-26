/* ASA 214. Sizes in mm from Sennheiser's outline drawing 578129 (2018); printing and colours from its photos. y = 0 is the underside of the case, without the feet. */
function buildASA214(k){
 const N=SN(k),T=k.T,W=212.1,H=41,D=168,zf=D/2,g=N.root();g.position.y=-H/2*N.U;const dk=N.paint('#2a2a29'),L=k.mat('#a39a90',{roughness:.7,metalness:.05,envMapIntensity:.5});
 k.put(g,k.rbox(W,H,D-9.6,2.8,dk,.4),0,H/2,-zf);
 {const fr=k.rbox(W,H,10,2.8,L,1.1);k.put(g,fr,0,H/2,zf-10)}
 for(const z of [zf-38.4,zf-38.4-117.5])for(const s of [1,-1]){const c=N.screw(4.1,'#3a3b3b');c.rotation.y=s*Math.PI/2;c.position.set(s*(W/2-.2),19.3,z);g.add(c)}
 for(const x of [-85,85])for(const z of [zf-39,-zf+25]){const c=k.cyl(6.6,2.2,'#171717',{top:7.9});c.rotation.x=-Math.PI/2;c.position.set(x,-2.2,z);g.add(c)}
 const f=k.face(null,'left',0,0,zf),r=k.face(null,'right',0,0,-zf);g.add(f,r);
 {const b=N.key(4.1,2.2);N.power(b,0,-.2,2.26,1.7,'#a81b20');k.put(f,b,90,20.5,-.05);k.part('standby',b,{zoom:6,n:[0,0,1],press:1})}
 {const b=new T.Group;b.add(k.ring(1.75,1.4,.3,'#1b6b2c'));const m=k.cyl(1.4,.7,'#fff');m.material=new T.MeshBasicMaterial({color:new T.Color('#2fd65a').convertSRGBToLinear()});b.add(m);k.put(f,b,90,10,-.05);k.part('led',b,{zoom:5,n:[0,0,1]})}
 N.t(f,'ASA 214',72.4,4.4,.1,2,{w:500,color:'#2b2a29'});
 /* back: the cover folds round a sunk black panel */
 k.put(r,k.rbox(W-8.2,H-5.6,.6,.5,N.paint('#1b1b1a'),.1),0,(H-4.2)/2+.3,-.25);{const c=new T.Group;c.add(k.cyl(3.4,.8,dk));k.put(c,N.screw(2.9,'#9b9ea0'),0,0,.6);k.put(r,c,0,36,.2)}
const z=.42,X=p=>(p-1000)/9.43,Y=p=>(388.5-p)/9.6,ln=(a,b)=>k.put(r,k.cable([[X(a[0]),Y(a[1]),0],[X(b[0]),Y(b[1]),0]],.25,'#e9eceb'),0,0,z),t=(s,x,y,h=2.1,a='center')=>N.t(r,s,X(x),Y(y),z+.12,h,{align:a});
 const u=152,d=302;for(const [a,b] of [[[186,u],[778,u]],[[186,u],[333,d]],[[333,d],[628,d]],[[628,d],[778,u]],[[926,d],[1075,u]],[[1075,u],[1668,u]],[[926,d],[1520,d]],[[1520,d],[1668,u]]])ln(a,b);
 const ds=(x,y)=>{const q=k.group(r,X(x),Y(y),z+.05);k.put(q,k.box(3.1,.2,.05,'#e9eceb'),0,.35,0);for(const i of [-1,0,1])k.put(q,k.box(.82,.2,.05,'#e9eceb'),i*1.13,-.3,0)};
 t('ANT',655,64,2.3);t('RF IN B',636,95,2.3);t('A 1/2/3/4: DC OUT',1160,60,2);ds(1290,60);t('12V/350mA',1374,60,2);t('RF OUT A',1541,64,2.3);t('USE NT 1-1 ONLY',1836,60,1.9);t('DC IN',1776,85,1.9);ds(1835,85);t('13,8V/2A',1904,85,1.9);
 t('RF IN A/B:',772,307,2);t('DC OUT',770,332,2);ds(702,357);t('12V/180mA',779,357,2);t('ANT',1032,325,2.3);t('RF IN A',1051,355,2.3);
 const al=N.met('#c3c7c9',.45,.5);for(const x of [-23.8,70.7])k.put(r,k.cyl(9.3,.12,al),x,24.6,z);
 for(const [id,x,y,s,lx,ly] of [['b4',-86.8,24.6,'B 4',93,101],['b2',-55.3,24.6,'B 2',390,101],['inB',-23.8,24.6],['a4',7.7,24.6,'A 4',980,101],['a2',39.2,24.6,'A 2',1277,101],['outA',70.7,24.6],['b3',-71.1,9,'B 3',235,339],['b1',-39.6,9,'B 1',531,339],['inA',-8.1,9],['a3',23.4,9,'A 3',1316,339],['a1',54.9,9,'A 1',1612,339]]){k.part(id,k.put(r,N.bnc({hex:7.9}),x,y,z),{zoom:6,n:[0,0,1]});if(s)t(s,lx,ly,2.3)}
 {const q=k.group(r,X(1840),Y(126),z);k.put(q,k.ring(1.15,.9,.05,'#e9eceb'),0,0,0);k.put(q,k.cyl(.5,.05,'#e9eceb'),0,0,0);k.put(q,k.box(2.4,.22,.05,'#e9eceb'),1.9,0,0);k.put(q,k.box(1.6,.22,.05,'#e9eceb'),-1.9,0,0);N.t(q,'+',-4.1,0,.06,2);N.t(q,'–',4.4,0,.06,2);
  const j=new T.Group;j.add(k.ring(3.2,2.2,.5,'#0a0a0a'));j.add(k.cyl(2.3,.05,'#060606'));j.add(k.ring(2.1,1.35,1.4,N.met('#c2c6c8')));j.add(k.cyl(1.35,.6,'#0b0b0b'));j.add(k.cyl(.5,1.4,N.met('#d3d6d7',.85,.25)));k.put(r,j,89.3,21.1,z);k.part('dc',j,{zoom:5,n:[0,0,1]})}
 {const q=new T.Group,m=k.mat('#161616',{roughness:.8,envMapIntensity:.3});k.put(q,k.rbox(5.2,14,20,.8,m,.3),-1.6,0,0);k.put(q,k.rbox(3.4,12,14,.6,m,.3),2.5,0,0);k.put(q,k.rbox(10.8,5,2.4,.6,'#1e1e1e',.2),-9.6,0,13);k.put(q,k.rbox(1.6,5,5,.5,'#1e1e1e',.2),-14.2,0,10.4);k.put(r,q,95.3,9,.35);k.part('relief',q,{zoom:7,n:[0,0,1],az:-.35})}
 return g}
