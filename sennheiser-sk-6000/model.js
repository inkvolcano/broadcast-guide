/* SK 6000. Sizes in mm from the dimension drawings in Sennheiser's product specification SP 1193 v11.0 (with the BA 61 battery and with the B 61 battery holder).
   x to the right, y up from the underside, z from the back (0) to the front (20.4). */
/* q0: draw = other display, name = other name on top, body = other colour (all for the SK 9000) */
function buildSK6(k,q0={}){
 const U=.05,N=SN(k,U),T=k.T,r=k.group(null,0,-78*U,-10*U);r.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.72,metalness:.08,envMapIntensity:.32,side:2,...o}),body=M(q0.body||'#17181a',q0.body?{roughness:.5,metalness:.3}:{}),pack=M('#141517'),dk=M('#070808',{envMapIntensity:.2}),gloss=M('#050606',{roughness:.22,envMapIntensity:.5}),steel=k.mat('#6f7273',{roughness:.45,metalness:.55,envMapIntensity:.5});
 const H=75.8,hw=31.05,cor=(d,R)=>d>=R?0:R-Math.sqrt(R*R-(R-d)**2);
 const S=(y0,y1,z0,mat,o)=>{/* front skin between two heights that may depend on x; o: {b: lowest y, top, zf, cap} */
  const HW=y=>hw-cor(y-o.b,5)-cor(H-y,5),CH=o.ch||2.9,ZF=y=>{const d=Math.min(y-o.b,o.up?99:H-y);return o.zf-(d<CH?(CH-d)*(o.sl||.95):0)};
  const sec=y=>{const w=HW(y),f=ZF(y),c=.9,p=[[-w,z0],[-w,(z0+f)/2],[-w+.4,f-c-2.4]],q=26;for(let i=0;i<=q;i++){const x=(-w+CH)+(2*(w-CH))*i/q;p.push([x,f-c*(x/28)**2])}p.push([w-.4,f-c-2.4],[w,(z0+f)/2],[w,z0]);return p};
  const m=sec(40).length,n=30,v=[],ix=[],at=[];for(let i=0;i<=n;i++)for(let j=0;j<m;j++){let x=sec(40)[j][0],y=0;for(let t=0;t<4;t++){const a=typeof y0=='function'?y0(x):y0,b=typeof y1=='function'?y1(x):y1;const u=.5-.5*Math.cos(Math.PI*i/n);y=a+(b-a)*u;x=sec(y)[j][0]}const q=sec(y)[j];v.push(q[0],y,q[1])}
  for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const p=i*m+j;ix.push(p,p+1,p+m+1,p,p+m+1,p+m)}
  /* closed at both ends and at the back */
  for(const i of [0,n]){const p=v.length/3;for(let j=0;j<m;j++)v.push(v[(i*m+j)*3],v[(i*m+j)*3+1],v[(i*m+j)*3+2]);for(let j=0;j<m;j++)v.push(v[(i*m+j)*3],v[(i*m+j)*3+1],z0);for(let j=0;j<m-1;j++){const a=p+j,b=p+m+j;ix.push(a,b,a+1,a+1,b,b+1)}}
  {const p=v.length/3;for(let i=0;i<=n;i++)v.push(v[i*m*3],v[i*m*3+1],z0,v[(i*m+m-1)*3],v[(i*m+m-1)*3+1],z0);for(let i=0;i<n;i++){const a=p+i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mat)};
 const itp=(P,x)=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const [a,b]=[P[i-1],P[i]],t=(x-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return a[1]+(b[1]-a[1])*s}return P.at(-1)[1]},lid=x=>itp([[0,38.9],[11.8,39.1],[17.6,41.2],[40,41.7]],Math.abs(x)),zs=x=>20.4-.9*(x/28)**2;
 /* back shell and the two grooves around the pack */
 {const rr=(d)=>{const w=hw-d,s=new T.Shape,R=5,b=d,t=H-d;s.moveTo(-w+R,b);s.lineTo(w-R,b);s.absarc(w-R,b+R,R,-Math.PI/2,0);s.lineTo(w,t-R);s.absarc(w-R,t-R,R,0,Math.PI/2);s.lineTo(-w+R,t);s.absarc(-w+R,t-R,R,Math.PI/2,Math.PI);s.lineTo(-w,b+R);s.absarc(-w+R,b+R,R,Math.PI,Math.PI*1.5);return s},L=(d,z,h,m,b)=>k.put(r,k.ext(rr(d),h,m,b),0,0,z);L(.5,0,7.6,body,2);L(1,7,1.4,dk,.1);L(0,8.1,1.7,body,.3);L(1,9.6,1,dk,.1)}
 r.add(S(x=>lid(x)+.16,H,10.5,body,{b:0,zf:20.4,up:0}));
 /* battery: BA 61, or the thicker B 61 holder */
 const ba=()=>S(0,x=>lid(x)-.16,10.5,pack,{b:0,zf:20.4,up:1}),bb=()=>{const g=new T.Group;g.add(S(-9.1,x=>lid(x)-.16,8.2,pack,{b:-9.1,zf:22.8,up:1,ch:5,sl:.62}));return g};
 const pk=new T.Group;pk.add(ba());r.add(pk);k.part('batt',pk,{zoom:9,n:[0,0,1],y:0});k.extra('b61',pk,true);k.extra('open',pk,true);
 const p2=new T.Group;p2.add(bb());r.add(p2);k.extra('b61',p2);k.part('b61',p2,{zoom:10,n:[0,0,1]});
 {const o=new T.Group;o.add(ba());o.position.set(0,-46,0);const c=k.group(o,0,0,0);k.put(c,k.box(13,.5,3.4,'#2a2c2e'),0,38.9,14.6);for(let i=0;i<5;i++)k.put(c,k.box(1.7,.2,2.6,'#c9b06a'),-4.8+i*2.4,39.3,14.6);r.add(o);k.extra('open',o);
  const f=k.group(r,0,0,0);k.put(f,k.rbox(56,36,.4,2,'#35383b',.1),0,20,10.45);k.put(f,k.box(12,2,3,'#25282a'),0,40,13.5);k.extra('open',f)}
 const F=k.group(r,0,0,0),at=(id,o,x,y,dz=0,q={})=>{k.put(F,o,x,y,zs(x)+dz);return id?k.part(id,o,{zoom:3.6,n:[0,0,1],...q}):o};
 /* display panel */
 {const sh=(w,t,a,b,c)=>{const s=new T.Shape;s.moveTo(-w+1,t);s.lineTo(w-1,t);s.quadraticCurveTo(w,t,w,t-1);s.lineTo(w,a[1]);s.lineTo(b[0],b[1]);s.quadraticCurveTo(c[0]+1.2,b[1]-.6,c[0],c[1]);s.lineTo(-c[0],c[1]);s.quadraticCurveTo(-c[0]-1.2,b[1]-.6,-b[0],b[1]);s.lineTo(-w,a[1]);s.lineTo(-w,t-1);s.quadraticCurveTo(-w,t,-w+1,t);return s},bend=m=>{m.geometry=m.geometry.clone();return m};
  k.put(F,k.ext(sh(23.2,69.6,[0,46.4],[14.4,44.4],[11.5,42]),.8,body,.35),0,0,19.68);k.put(F,k.ext(sh(22,68.5,[0,47.4],[13.4,45.7],[11.4,43.1]),.5,gloss,.1),0,0,20.05);
  const g=new T.Group;g.add(k.rbox(27,13,.12,.6,'#0b0c0c',.02));k.put(g,k.screen(26.2,12.2,1100,q0.draw||((c,w,h,st)=>t6Draw(c,w/T6W,st.v?st:{on:true,k:'home',v:{fr:637250,lock:true,display:'Frequency'}},h/T6H))),0,0,.16);k.put(F,g,0,58.9,20.55);k.part('display',g,{zoom:4.4,n:[0,0,1]});
  const w=new T.Group;w.add(k.rbox(5.2,12.6,.06,.5,'#0c0708',.01));k.put(F,w,17.9,60,20.55);k.part('ir',w,{zoom:4,n:[0,0,1]});
  const key=(id,x,s)=>{const q=new T.Group,sk=s=='o'?0:Math.sign(x)*.7,P=(a,b)=>k.shape([[-a-(sk<0?.7:0),b],[a+(sk>0?.7:0),b],[a-(sk>0?.5:0),-b],[-a+(sk<0?.5:0),-b]]);q.add(k.ext(P(3.7,1.75),.3,dk,.1));k.put(q,k.ext(P(3.05,1.15),.9,M('#232527'),.25),0,0,.1);if(s=='o'){k.put(q,k.ring(.75,.5,.05,'#a4a8aa'),0,0,1.02)}else k.put(q,txIcon4(k,s,1.7,'#a4a8aa'),0,0,1.04);k.put(F,q,x,46.1,20.5);k.part(id,q,{zoom:3,n:[0,0,1],press:.3})};key('down',-8.5,'d');key('set',0,'o');key('up',8.6,'u')}
 /* blue light */
 {const g=new T.Group;g.add(k.ext(k.shape([[-3.9,1.5],[3.9,1.5],[2.3,-1.5],[-2.3,-1.5]]),1.2,dk,.2));const m=k.ext(k.shape([[-2.9,.7],[2.9,.7],[1.8,-1.1],[-1.8,-1.1]]),.5,'#4d9bff',.15);m.material=new T.MeshBasicMaterial({color:'#4d9bff'});k.screens.push(s=>m.material.color.set(s.led&&!s.led.on?'#1b2430':'#4d9bff').convertSRGBToLinear());k.put(g,m,0,0,.9);g.rotation.x=-.3;k.put(F,g,0,72.4,19.1);k.part('led',g,{zoom:3,n:[0,0,1]})}
 /* catches of the battery */
 {const g=new T.Group;for(const e of [1,-1]){k.put(g,k.rbox(1.6,8.2,5.2,.5,dk,.2),e*30.6,46.6,14.1);k.put(g,k.rbox(1.6,6.4,3.6,.4,M('#1e2022'),.3),e*31,46.6,14.9);for(let i=-1;i<2;i++)k.put(g,k.box(.4,.4,3.2,'#35383a'),e*31.9,46.6+i*1.6,16.7)}r.add(g);k.part('catch',g,{zoom:7,n:[1,0,.6]})}
 /* top: sockets and button */
 const U2=k.face(null,'top',0,H,0);r.add(U2);U2.position.set(0,H-.1,0);const tp=(id,o,x,z,h=0,q={})=>{k.put(U2,o,x,-z,h);return id?k.part(id,o,{zoom:4,n:[0,0,1],...q}):o};
 {const a=new T.Shape;a.moveTo(-27,3.2);a.bezierCurveTo(-24,1,-14,1,-12,4.6);a.bezierCurveTo(-11,6.6,-10,6.8,-8,6.8);a.lineTo(8,6.8);a.bezierCurveTo(10,6.8,11,6.6,12,4.6);a.bezierCurveTo(14,1,24,1,27,3.2);a.bezierCurveTo(28,8,26,13,21,15.6);a.lineTo(-21,15.6);a.bezierCurveTo(-26,13,-28,8,-27,3.2);const m=k.ext(a,.35,q0.body?body:pack,.12);m.rotation.x=Math.PI;m.position.z=.35;U2.add(m);
  tp(0,k.text(q0.name||'DIGITAL 6000',{h:2.3,w:600,color:q0.body?'#2a2a2a':'#c9cdce'}),0,4.6,.18);
  const sock=()=>{const g=new T.Group;g.add(k.cyl(5,2.2,steel,{seg:8}));k.put(g,k.cyl(4.4,.4,steel),0,0,2.2);k.put(g,k.ring(3.6,2.6,2.7,steel),0,0,2.2);for(let i=0;i<4;i++)k.put(g,k.ring(3.75,3.5,.2,steel),0,0,2.7+i*.5);k.put(g,k.cyl(2.6,.2,'#070707'),0,0,2.6);return g};
  const s1=sock();for(let i=0;i<3;i++){const a=i*2.094+.5;k.put(s1,k.cyl(.35,1.4,k.mat('#d9b45a',{metalness:.7,roughness:.3})),Math.cos(a)*1.15,Math.sin(a)*1.15,2.7)}tp('audio',s1,-19,8.6);
  const s2=sock(),A=new T.Group,bk=M('#101112'),c=(rr,z,h,m,t)=>k.put(A,k.cyl(rr,h,m,t!=null?{top:t}:{}),0,0,z);c(4.6,2.3,3.4,steel);c(4.05,5.7,5.3,steel);for(let i=0;i<8;i++)k.put(A,k.ring(4.2,3.95,.25,steel),0,0,6+i*.6);c(3.45,11,4,bk);c(3.45,15,2.2,bk,2.5);c(2.5,17.2,7.5,bk,1.7);c(1.08,24.7,40.7,bk);c(1.65,65.2,14,bk);const e=k.mesh(new T.SphereGeometry(1.65,20,10),bk);k.put(A,e,0,0,79);const G=new T.Group;G.add(s2,A);tp('ant',G,19,8.6,0,{zoom:9,z:40,az:.3});
  const b=new T.Group;b.add(k.rbox(12.4,5.1,.5,2.5,dk,.15));k.put(b,k.ext(k.shape([[-5.3,0],[-3.6,1.5],[3.6,1.5],[5.3,0],[3.6,-1.5],[-3.6,-1.5]]),.8,M('#26282a'),.25),0,0,.1);N.power(b,0,-.1,.95,.75,'#c9cdce');tp('power',b,0,11.4,.2,{press:.2})}
 /* back: clip and screws */
 {const B=k.face(null,'right',0,0,0);r.add(B);for(const x of [-26,26])for(const y of [69,42,4.8])k.put(B,N.screw(2.2,'#a2a6a8'),x,y,-.4);
  const g=new T.Group;for(const e of [1,-1]){g.add(k.cable([[e*31.6,38.4,3.6],[e*32.4,39.2,3.7],[e*32.4,50,4.4],[e*32.4,62.5,5.2],[e*32.2,64.8,3.6],[e*31.2,65.4,1],[e*28.4,65.4,-.9],[e*22,65.4,-.95],[e*18.6,65,-1.1],[e*17.6,63,-1.2],[e*17.5,44,-1.95],[e*17.5,22,-2.7]],.75,steel))}
  const t=k.ext((()=>{const s=new T.Shape;s.moveTo(-19.4,24);s.lineTo(-15.8,24);s.lineTo(-13.6,20);s.lineTo(13.6,20);s.lineTo(15.8,24);s.lineTo(19.4,24);s.lineTo(19.4,16);s.quadraticCurveTo(18.6,13.6,16.5,13.4);s.lineTo(-16.5,13.4);s.quadraticCurveTo(-18.6,13.6,-19.4,16);s.closePath();return s})(),3.4,pack,.8);k.put(g,t,0,0,-4.4);r.add(g);k.part('clip',g,{zoom:9,n:[0,0,-1],y:42})}
 return r}
