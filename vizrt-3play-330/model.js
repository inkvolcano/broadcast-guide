/* 3Play 330. Sizes in inches in a group that is scaled .4. Outside 10.4 x 8.5 x 17.5 in (DVS Direct).
   Front: dots at 100 per inch, from the straightened product photo of DVS Direct, with the close-ups on pages 18, 20 and 22 of the manual for the three groups, the texts and the genlock connector.
   Top and right side: from the two photos of DVS Direct. The back and the left side are in no photo. The case has the same size as that of the TriCaster 300. */
function p330Box(k){
 const T=k.T,L=obLib(k),{MET,P,BL}=L,R=new T.Group;R.scale.setScalar(.4);k.scene.add(R);
 const W=10.4,H=7.85,D=17.1,zf=8.55,zb=zf-D,CP=.85,G=new T.Group;R.add(G);G.position.y=.3;
 const cs=P('#1b1b1d',{specular:'#1a1a1a',shininess:14}),blk=P('#0b0c0d',{specular:'#2c2c2c'}),AL=k.mat('#b3b7ba',{metalness:.75,roughness:.25}),Wt='#e9ebeb';
 {const g=new T.Group;k.put(g,k.box(W-.1,H-.08,D-CP,cs),0,0,-CP/2);G.add(g);k.part('b-case',g,{at:[1.5,H/2,-1],n:[0,1,.2],el:.8,zoom:16})}
 {const g=new T.Group;k.put(g,k.rbox(W,H,CP,.18,blk,.06),0,0,zf-CP);G.add(g);k.part('b-front',g,{at:[0,H/2,zf-.4],n:[0,.6,1],zoom:14})}
 {const g=new T.Group,p=[];for(let r=0;r<11;r++)for(let c=0;c<44;c++)p.push([-7.3+c*.33,1.5-r*.33]);const q=new T.CylinderGeometry(.1,.1,.012,14);q.rotateX(Math.PI/2);g.add(obMany(k,q,p,BL));g.position.set(W/2-.048,-1.1,-.5);g.rotation.y=Math.PI/2;G.add(g);k.part('b-holes',g,{at:[2,0,.05],zoom:9})}
 {const g=new T.Group,p=[];for(const v of [6.7,13.2])for(let i=0;i<10;i++)p.push([-W/2+.55+i*.28,-(zf-CP-v-1.35)]);g.add(obMany(k,new T.BoxGeometry(.16,2.7,.012),p,BL));g.rotation.x=-Math.PI/2;g.position.y=H/2-.038;G.add(g);k.part('b-tvents',g,{at:[-3.4,.7,.05],n:[0,0,1],el:.9,zoom:9})}
 {const t=k.text('No photo shows this side',{h:.3,color:'#e0b860'});t.rotation.y=-Math.PI/2;k.put(G,t,-W/2+.04,0,-.6)}
 {const g=new T.Group;g.add(k.box(W-.1,H-.08,.02,P('#202124')));['No photo of the back was found.','The manual names DVI and VGA ports, a network port, keyboard and','mouse ports and the power connector here. Their places are not known.'].forEach((s,i)=>k.put(g,k.text(s,{h:i?.2:.36,color:'#e0b860'}),0,.7-i*.5,.03));g.rotation.y=Math.PI;g.position.z=zb-.01;G.add(g);k.part('b-back',g,{at:[0,1.6,.04],zoom:12})}
 const F=k.put(G,new T.Group,0,0,zf),c=(x,y)=>[(x-520)/100,(392.5-y)/100],pf=(id,o,x,y,q={})=>k.part(id,k.put(F,o,...c(x,y),q.z??.012),{zoom:4.2,az:-.12,el:.1,...q});
 k.put(F,k.screen(W-.3,H-.3,2000,(g,A,B)=>{const s=A/1010,X=x=>(x-15)*s,Y=y=>(y-15)*s;g.fillStyle='#0a0b0c';g.fillRect(0,0,A,B);g.strokeStyle=g.fillStyle=Wt;g.lineWidth=3*s;g.textBaseline='middle';
  const t=(q,x,y,h,a='center',f='600')=>{g.font=`${f} ${h*s}px Barlow,Arial`;g.textAlign=a;g.fillText(q,X(x),Y(y))};
  const bx=(x0,y0,x1,y1,n)=>{g.beginPath();const r=8*s,a=X(x0),b=Y(y0),d=X(x1),e=Y(y1);g.moveTo(a+r,b);g.arcTo(d,b,d,e,r);g.arcTo(d,e,a,e,r);g.arcTo(a,e,a,b,r);g.arcTo(a,b,d,b,r);g.stroke();if(!n)return;g.font=`700 ${16.5*s}px Barlow,Arial`;const w=g.measureText(n).width;g.fillStyle='#0a0b0c';g.fillRect((a+d-w)/2-5*s,b-6*s,w+10*s,12*s);g.fillStyle=Wt;g.textAlign='center';g.fillText(n,(a+d)/2,b)};
  for(const [y0,y1,n,u] of [[62,338,'IN',86],[350,630,'OUT',374]]){bx(40,y0,410,y1,'VIDEO '+n);bx(420,y0,642,y1,'DIGITAL AUDIO '+n);bx(650,y0,982,y1,'ANALOG AUDIO '+n);
   [['SDI',108],['Y',199],['Pb',289],['Pr',380]].forEach(([q,x])=>t(q,x,u,13));t('CH 1-2',496,u,13);t('CH 3-4',588,u,13);[699,782,862,943].forEach((x,i)=>t('CH '+(i+1),x,u,13));
   [41,129,217].forEach((d,i)=>[58,439,663].forEach(x=>t(i+1,x,u+d-(x>600?8:0),20,'center','700')))}
  bx(420,640,642,714);t('GENLOCK',531,665,16,'left','700');t('IN',531,684,16,'left','700');
  L.logo(g,X(27),Y(745),21*s);t('3PLAY',497,744,50,'center','italic 700');t('™',578,728,9);
  g.lineWidth=2.4*s;g.beginPath();g.arc(X(232),Y(742),6*s,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(X(232)+Math.cos(a)*7*s,Y(742)+Math.sin(a)*7*s);g.lineTo(X(232)+Math.cos(a)*10.5*s,Y(742)+Math.sin(a)*10.5*s);g.stroke()}
  g.beginPath();g.rect(X(291),Y(733),13*s,19*s);g.moveTo(X(291),Y(737));g.lineTo(X(304),Y(737));g.stroke();
  for(const x of [733,805]){const q=.68,v=742;g.beginPath();g.moveTo(X(x-24*q),Y(v));g.lineTo(X(x+20*q),Y(v));g.moveTo(X(x-12*q),Y(v));g.lineTo(X(x-3*q),Y(v-6));g.lineTo(X(x+4*q),Y(v-6));g.moveTo(X(x-6*q),Y(v));g.lineTo(X(x+3*q),Y(v+6));g.lineTo(X(x+9*q),Y(v+6));g.stroke();g.beginPath();g.arc(X(x-24*q),Y(v),3.4*s,0,7);g.arc(X(x+5*q),Y(v-6),2*s,0,7);g.fill();g.fillRect(X(x+8*q),Y(v+4),4.6*s,4.6*s);g.beginPath();g.moveTo(X(x+28*q),Y(v));g.lineTo(X(x+18*q),Y(v-4));g.lineTo(X(x+18*q),Y(v+4));g.fill()}
 }),0,0,.004);
 const bnc=()=>{const g=L.bnc();g.scale.setScalar(.92);return g},jk=()=>L.jk();
 for(const [id,u] of [['in',86],['out',374]]){[41,129,217].forEach(d=>{const y=u+d;pf('b-'+id+'-sdi',bnc(),108,y);[199,289,380].forEach(x=>pf('b-'+id+'-an',bnc(),x,y));[496,588].forEach(x=>pf('b-'+id+'-aes',bnc(),x,y))});[38,126,214].forEach(d=>[699,782,862,943].forEach(x=>pf('b-'+id+'-jack',jk(),x,u+d)))}
 pf('b-gen',bnc(),496,674);
 {const g=new T.Group;g.add(k.ring(.33,.27,.04,'#050607'));const b=new T.Group;b.add(k.cyl(.265,.36,P('#17191b',{specular:'#3a3a3a'})));k.put(b,k.cyl(.23,.012,k.mat('#5b5f62',{metalness:.7,roughness:.35})),0,0,.36);g.add(b);pf('b-power',g,152,687,{press:.03,zoom:3.6})}
 {const g=new T.Group;for(const [x,m,e] of [[-.325,'#2f6bff',.5],[.325,'#23408c',.1]]){k.put(g,k.ring(.07,.05,.02,'#050607'),x,0,0);k.put(g,k.cyl(.05,.03,k.mat(m,{emissive:m,emissiveIntensity:e})),x,0,0)}pf('b-leds',g,265,690,{zoom:3.4})}
 for(const x of [733,805]){const g=new T.Group;g.add(k.frame(.55,.62,.06,.04,.025,MET));g.add(k.box(.5,.57,.02,'#050505'));k.put(g,k.box(.5,.1,.055,k.mat('#a8a498',{metalness:.5,roughness:.4})),0,0,0);for(const y of [-.17,.17])k.put(g,k.box(.38,.07,.05,'#e4e4df'),0,y+.02,0);pf('b-usb',g,x,690,{zoom:3.4})}
 for(const x of [18,1008]){const g=new T.Group,r=.12,a=2.12,z=1.2,b=.32,cv=new T.CurvePath,v=(y,q)=>new T.Vector3(0,y,q);cv.add(new T.LineCurve3(v(a,0),v(a,z-b)));cv.add(new T.QuadraticBezierCurve3(v(a,z-b),v(a,z),v(a-b,z)));cv.add(new T.LineCurve3(v(a-b,z),v(b-a,z)));cv.add(new T.QuadraticBezierCurve3(v(b-a,z),v(-a,z),v(-a,z-b)));cv.add(new T.LineCurve3(v(-a,z-b),v(-a,0)));g.add(k.mesh(new T.TubeGeometry(cv,90,r,16,false),AL));pf('b-handles',g,x,405,{at:[0,0,z+.15],zoom:9})}
}
