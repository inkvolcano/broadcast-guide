/* TriCaster 300 (TCXD300). Sizes in inches in a group that is scaled .4. Outside 10.4 x 8.5 x 17.5 in, feet included (brochure of 2010).
   Front: dots of a straightened press photo, 1560 x 1178 for the 10.4 x 7.85 in panel, checked against the close-ups in the manual (pages 21 and 23).
   Top and right side: straightened from the product photo of dvsdirect.com. The back and the left side are in no photo. */
function t3Build(k){
 const T=k.T,L=obLib(k),{MET,P,BL}=L,R=new T.Group;R.scale.setScalar(.4);k.scene.add(R);
 const W=10.4,H=7.85,D=17.1,zf=8.55,zb=zf-D,CP=.85,G=new T.Group;R.add(G);G.position.y=.3;
 const grey=P('#343336',{specular:'#1a1a1a',shininess:12}),blk=P('#0b0c0d',{specular:'#2c2c2c'}),AL=k.mat('#9fa4a8',{metalness:.75,roughness:.28}),Wt='#e9ebeb';
 {const g=new T.Group;k.put(g,k.box(W-.1,H-.08,D-CP,grey),0,0,-CP/2);G.add(g);k.part('case',g,{at:[1.5,H/2,-1],n:[0,1,.2],el:.8,zoom:16})}
 /* front cover with round edges */
 {const g=new T.Group;k.put(g,k.rbox(W,H,CP,.32,blk,.09),0,0,zf-CP);G.add(g);k.part('frame',g,{at:[0,H/2,zf-.4],n:[0,.6,1],zoom:14})}
 /* round holes in the right side, over the whole length */
 {const g=new T.Group,p=[];for(let r=0;r<14;r++)for(let c=0;c<52;c++)p.push([-7.65+c*.3,1.4-r*.215]);const q=new T.CylinderGeometry(.095,.095,.012,14);q.rotateX(Math.PI/2);g.add(obMany(k,q,p,BL));g.position.set(W/2-.048,-1.75,-.45);g.rotation.y=Math.PI/2;G.add(g);k.part('holes',g,{at:[2,0,.05],zoom:9})}
 /* two blocks of square holes in the top */
 {const g=new T.Group,p=[];for(const v of [6.95,13.65])for(let i=0;i<10;i++)for(let j=0;j<10;j++)p.push([-W/2+.42+i*.29,-(zf-CP-v-j*.3)]);g.add(obMany(k,new T.BoxGeometry(.19,.19,.012),p,BL));g.rotation.x=-Math.PI/2;g.position.y=H/2-.038;G.add(g);k.part('tvents',g,{at:[-3.4,.7,.05],n:[0,0,1],el:.9,zoom:9})}
 {const t=k.text('No photo shows this side',{h:.3,color:'#e0b860'});t.rotation.y=-Math.PI/2;k.put(G,t,-W/2+.04,0,-.6)}
 /* back: only what the manual says */
 {const g=new T.Group;g.add(k.box(W-.1,H-.08,.02,P('#2c2c2f')));['No photo of the back was found.','The manual names a DVI port, the network port','and the power connector here. Their places are not known.'].forEach((s,i)=>k.put(g,k.text(s,{h:i?.27:.36,color:'#e0b860'}),0,.7-i*.55,.03));g.rotation.y=Math.PI;g.position.z=zb-.01;G.add(g);k.part('back',g,{at:[0,1.6,.04],zoom:12})}
 /* feet */
 {const g=new T.Group;for(const [x,z] of [[-2.6,7.05],[3.6,7.05],[-2.6,-6.6],[3.6,-6.6]]){const f=new T.Group;f.add(k.mesh(new T.CylinderGeometry(.82,.82,.3,40),AL));k.put(f,k.mesh(new T.CylinderGeometry(.75,.75,.04,40),'#0b0b0b'),0,-.17,0);k.put(g,f,x-.5,-H/2-.13,z)}G.add(g);k.part('feet',g,{at:[-3.1,-H/2-.2,7.8],n:[0,.1,1],zoom:14})}
 /* ---- front ---- */
 const F=k.put(G,new T.Group,0,0,zf),c=(x,y)=>[(x-780)/150,(589-y)/150],pf=(id,o,x,y,q={})=>k.part(id,k.put(F,o,...c(x,y),q.z??.012),{zoom:4.2,az:-.12,el:.1,...q});
 k.put(F,k.screen(W-.4,H-.42,1800,(g,A,B)=>{const s=A/1500,X=x=>(x-30)*s,Y=y=>(y-31.5)*s;g.fillStyle='#0a0b0c';g.fillRect(0,0,A,B);g.strokeStyle=g.fillStyle=Wt;g.lineWidth=5*s;g.textBaseline='middle';
  const t=(q,x,y,h,a='center',f='600')=>{g.font=`${f} ${h*s}px Barlow,Arial`;g.textAlign=a;g.fillText(q,X(x),Y(y))};
  const bx=(x0,y0,x1,y1,n)=>{g.beginPath();const r=14*s,a=X(x0),b=Y(y0),d=X(x1),e=Y(y1);g.moveTo(a+r,b);g.arcTo(d,b,d,e,r);g.arcTo(d,e,a,e,r);g.arcTo(a,e,a,b,r);g.arcTo(a,b,d,b,r);g.stroke();g.font=`700 ${25*s}px Barlow Semi Condensed,Arial Narrow,Arial`;const w=g.measureText(n).width;g.fillStyle='#0a0b0c';g.fillRect(X(x0+20),b-9*s,w+12*s,18*s);g.fillStyle=Wt;g.textAlign='left';g.fillText(n,X(x0+20)+6*s,b)};
  bx(62,66,617,495,'VIDEO IN');bx(62,513,617,920,'VIDEO OUT');bx(628,66,893,495,'DIGITAL AUDIO IN');bx(628,513,893,775,'DIGITAL AUDIO OUT');bx(628,797,893,920,'GENLOCK IN');bx(902,66,1437,495,'ANALOG AUDIO IN');bx(902,513,1437,920,'ANALOG AUDIO OUT');
  t('TALLY',100,100,18);[['SDI',172],['Y',306],['Pb',436],['Pr',570]].forEach(([n,x])=>{t(n,x,100,20);t(n,x,540,20)});
  for(const y of [98,540]){t('CH 1-2',707,y,20);t('CH 3-4',840,y,20)}
  [162,298,434].forEach((y,i)=>{t(i+1,100,y+50,18);t(i+1,652,y,20);t(i+1,918,y+[12,28,18][i],20);t(i+1,112,[598,735,872][i],20)});
  t('CH 1',1058,92,20);t('CH 2',1219,92,20);t('CH 3',1255,267,20);t('CH 4',1381,267,20);[1005,1130,1255,1381].forEach((x,i)=>t('CH '+(i+1),x,541,20));t('PGM',938,597,18);t('AUX',938,722,18);t('PHONES',1381,795,20);
  g.lineWidth=4*s;for(const d of [-1,1]){g.beginPath();g.moveTo(X(503+d*66),Y(208));g.quadraticCurveTo(X(503+d*66),Y(227),X(503+d*46),Y(227));g.lineTo(X(503+d*28),Y(227));g.stroke()}t('Y/C',503,227,20);
  L.logo(g,X(92),Y(1112),36*s);t('TriCaster',742,1112,56,'center','italic 700');t('™',890,1098,16);t('TCXD300',1411,1118,28,'center','700');
  /* signs of the lights: power and drive */
  g.lineWidth=3.5*s;g.beginPath();g.arc(X(347),Y(1098),8*s,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(X(347)+Math.cos(a)*10*s,Y(1098)+Math.sin(a)*10*s);g.lineTo(X(347)+Math.cos(a)*15*s,Y(1098)+Math.sin(a)*15*s);g.stroke()}
  g.beginPath();g.rect(X(435),Y(1083),20*s,28*s);g.moveTo(X(435),Y(1089));g.lineTo(X(455),Y(1089));g.stroke();
  for(const x of [1069,1172]){g.beginPath();g.moveTo(X(x-24),Y(1113));g.lineTo(X(x+20),Y(1113));g.moveTo(X(x-12),Y(1113));g.lineTo(X(x-3),Y(1104));g.lineTo(X(x+4),Y(1104));g.moveTo(X(x-6),Y(1113));g.lineTo(X(x+3),Y(1122));g.lineTo(X(x+9),Y(1122));g.stroke();g.beginPath();g.arc(X(x-24),Y(1113),5*s,0,7);g.arc(X(x+5),Y(1104),3*s,0,7);g.fill();g.fillRect(X(x+8),Y(1119),7*s,7*s);g.beginPath();g.moveTo(X(x+28),Y(1113));g.lineTo(X(x+18),Y(1107));g.lineTo(X(x+18),Y(1119));g.fill()}
 }),0,0,.004);
 const bnc=()=>{const g=L.bnc();g.scale.setScalar(.98);return g},VX=[172,306,436,570];
 [162,298,434].forEach(y=>{pf('insdi',bnc(),172,y);VX.slice(1).forEach(x=>pf('inan',bnc(),x,y));[707,840].forEach(x=>pf('aesin',bnc(),x,y));
  const j=new T.Group;j.add(k.cyl(.115,.03,MET,{seg:24}));j.add(k.ring(.1,.062,.05,k.mat('#c2c0b8',{metalness:.5,roughness:.35})));j.add(k.cyl(.062,.034,'#000000'));k.put(j,k.cyl(.05,.02,'#6c7174'),.0,.31,0);pf('tally',j,100,y+18,{zoom:3})});
 [598,735].forEach((y,i)=>{const id='pgm'+(i+1);VX.forEach(x=>pf(id,bnc(),x,y));[707,840].forEach(x=>pf(i?'aesaux':'aespgm',bnc(),x,y))});VX.forEach(x=>pf('aux',bnc(),x,872));pf('gen',bnc(),707,872);
 /* XLR with a jack in the middle */
 for(const x of [998,1159]){const g=new T.Group,q=P('#141618');g.add(k.cyl(.46,.03,q));g.add(k.ring(.46,.36,.16,q));g.add(k.cyl(.36,.05,'#08090a'));g.add(k.cyl(.27,.1,P('#1d2022')));g.add(k.cyl(.125,.104,'#000000'));for(const [a,b] of [[-.17,.03],[.17,.03],[0,-.17]])k.put(g,k.cyl(.052,.105,'#000000'),a,b,0);k.put(g,k.rbox(.34,.17,.17,.05,k.mat('#b3aea3',{metalness:.4,roughness:.4}),.02),0,.52,0);k.put(g,k.text('PUSH',{h:.07,color:'#33302b'}),0,.52,.176);for(const s of [-1,1])k.put(g,k.screw(.065),s*.44,-s*.42*-1*-1,.012);pf('xlr',g,x,174)}
 const jk=()=>{const g=L.jk();g.scale.setScalar(1.02);return g};[1005,1130,1255,1381].forEach(x=>{pf('jin',jk(),x,326);pf('jin',jk(),x,452);pf('jpgm',jk(),x,597);pf('jaux',jk(),x,722)});pf('phones',jk(),1381,850);
 {const g=new T.Group;g.add(k.ring(.4,.33,.04,'#050607'));const b=new T.Group;b.add(k.cyl(.32,.42,P('#17191b',{specular:'#3a3a3a'})));k.put(b,k.cyl(.28,.012,k.mat('#5b5f62',{metalness:.7,roughness:.35})),0,0,.42);g.add(b);pf('power',g,230,1018,{press:.03,zoom:3.6})}
 {const g=new T.Group;for(const [x,m] of [[-.33,'#1f3f8c'],[.33,'#3b4043']]){const q=k.cyl(.062,.03,m);k.put(g,k.ring(.085,.062,.02,'#050607'),x,0,0);k.put(g,q,x,0,0)}pf('leds',g,396,1020,{zoom:3.4})}
 for(const x of [1068,1173]){const g=new T.Group;g.add(k.frame(.58,.67,.06,.04,.025,MET));g.add(k.box(.53,.62,.02,'#050505'));k.put(g,k.box(.53,.12,.055,k.mat('#8f8878',{metalness:.5,roughness:.4})),0,0,0);for(const y of [-.19,.19])k.put(g,k.box(.4,.08,.05,'#1b1c1e'),0,y+.02,0);pf('usb',g,x,1037,{zoom:3.4})}
 /* handles */
 for(const x of [32,1512]){const g=new T.Group,r=.14,a=2.08,z=1.25,b=.42,cv=new T.CurvePath,v=(y,q)=>new T.Vector3(0,y,q);cv.add(new T.LineCurve3(v(a,0),v(a,z-b)));cv.add(new T.QuadraticBezierCurve3(v(a,z-b),v(a,z),v(a-b,z)));cv.add(new T.LineCurve3(v(a-b,z),v(b-a,z)));cv.add(new T.QuadraticBezierCurve3(v(b-a,z),v(-a,z),v(-a,z-b)));cv.add(new T.LineCurve3(v(-a,z-b),v(-a,0)));g.add(k.mesh(new T.TubeGeometry(cv,90,r,16,false),AL));pf('handles',g,x,602,{at:[0,0,z+.15],zoom:9})}
}
