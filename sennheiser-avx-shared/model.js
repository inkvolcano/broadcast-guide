/* 3D models of the AVX devices. Sizes in mm: outside from the manual (p. 91 to 94), the rest measured on Sennheiser's photos. */
const avxMats=k=>({met:k.mat('#1c1d1e',{roughness:.85,metalness:.1,envMapIntensity:.28}),pl:k.mat('#111213',{roughness:.7,metalness:0,envMapIntensity:.28}),dk:k.mat('#060707',{roughness:.6,envMapIntensity:.25})});
function avxLamp(k,w,h,pick,off='#3a3e40'){const g=k.rbox(w,h,.5,.5,off,.1),m=new k.T.MeshBasicMaterial({color:off});g.material=m;const o=new k.T.Group,f=s=>{const c=pick(s)||off;o.traverse(x=>x.isMesh&&x.material.color.set(c).convertSRGBToLinear())};o.add(g);f({});k.screens.push(f);return o}
const avxSt=s=>s.led?avxC(s.led.st):'#35e04f';
/* the battery on and off the device is one part, so that it can always be tapped */
function avxBatt(k,r,p0,p1,o){r.add(p0,p1);k.part('batt',p0,o);k.part('batt',p1,o);for(const id of ['usb','charge','catch'])for(const p of k.parts[id]||[])p.obj.traverse(m=>{m.userData.part=id});k.extra('out',p0,true);k.extra('out',p1)}
function rrect(x0,y0,x1,y1,r){const [a,b,c,d]=Array.isArray(r)?r:[r,r,r,r],p=[],q=(cx,cy,R,t)=>{for(let i=0;i<=6;i++){const u=(t+i/6*90)*Math.PI/180;p.push([cx+R*Math.cos(u),cy+R*Math.sin(u)])}};q(x1-a,y0+a,a,270);q(x1-b,y1-b,b,0);q(x0+c,y1-c,c,90);q(x0+d,y0+d,d,180);return p}
function buildEKP(k){const U=.09,N=SN(k,U),T=k.T,M=avxMats(k),r=k.group(null,-36*U,-10*U,14*U);r.scale.setScalar(U);const D=21,R=new T.Group;R.rotation.x=-Math.PI/2;r.add(R);
 /* case: x along the receiver, y towards the XLR side, z up */
 const body=k.ext(k.shape(rrect(0,0,61.6,28,[1,1,6,4])),13.4,M.met,.9);k.put(R,body,0,0,7.4);k.put(R,k.ext(k.shape(rrect(0,0,20.6,28,[.4,.4,6,4])),8,M.met,.9),0,0,0);k.put(R,k.rbox(38,24,7,1,M.pl),40.6,14,1);k.part('case',body,{zoom:12,n:[0,-.3,1]});
 /* turning XLR plug */
 {const g=new T.Group;g.rotation.x=-Math.PI/2;/* z of this group: along +y of R */const t=new T.Group;t.add(k.cyl(8.6,1.2,'#0a0b0b'));k.put(t,k.cyl(9.4,8,M.met),0,0,1);k.put(t,k.ring(9.4,8.2,15,M.met),0,0,9);k.put(t,k.cyl(8.2,.3,'#050606'),0,0,9);for(const a of [90,210,330]){const q=a*Math.PI/180;k.put(t,k.cyl(1.15,11,N.met('#d9d4c4',.85,.25)),4.2*Math.cos(q),4.2*Math.sin(q),9)}
  for(let i=0;i<2;i++)for(let j=0;j<6;j++){const a=(i?-.35:.35)+(i?-1:1)*j*.09-Math.PI/2,b=k.box(.9,.12,1.5,'#dfe2e2');k.put(t,b,9.42*Math.cos(a),9.42*Math.sin(a),4.6);b.rotation.z=a+Math.PI/2}
  g.add(t);g.position.set(10.8,28,10.5);g.rotation.x=-Math.PI/2;R.add(g);k.part('xlr',t,{zoom:7,n:[.3,-.55,.8]});k.put(R,k.rbox(1.1,3.5,.12,.5,'#dfe2e2',.02),10.8,24.6,21.72)}
 /* accupack BA 20 */
 const pack=()=>{const g=new T.Group,bl=k.mat('#0d6da3',{roughness:.8,metalness:0,envMapIntensity:.25});k.put(g,k.rbox(41,27.2,6.4,1.4,M.pl,.5),41.2,14,0);
  k.put(g,k.ext(k.shape(rrect(61.8,0,68.6,28,[4,4,.6,.6])),19.6,bl,.9),0,0,.6);k.put(g,k.ext(k.shape(rrect(66,2.6,81,25.1,[2.6,2.6,.5,.5])),17,bl,1.2),0,0,1.6);k.put(g,k.ext(k.shape(rrect(57.7,6.9,63,22,[.5,.5,3,3])),.8,bl,.2),0,0,20.7);return g};
 const p1=pack();p1.position.x=34;avxBatt(k,R,pack(),p1,{zoom:9,n:[.6,-.5,.7]});
 {const e=new T.Group;for(let i=0;i<5;i++)k.put(e,k.box(1.2,.2,4,N.met('#c9b36a',.8,.3)),0,0,0);e.children.forEach((c,i)=>c.position.set(41+i*3,28.02,4));}
 /* USB under the flap at the blue end */
 {const e=k.face(null,'rear',81,0,0),g=new T.Group;R.add(g);const h=new T.Group;h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));h.position.set(81.05,13.8,10);g.add(h);h.add(k.rbox(16,11,.3,1.6,'#032a40',.05));const u=new T.Group;u.add(k.frame(7.6,2.6,.7,.4,.8,N.met('#c4c8ca')));u.add(k.rbox(6.8,1.9,.1,.6,'#050505',.01));k.put(h,u,0,-1,.3);k.part('usb',u,{zoom:6,n:[0,0,1]});const l=avxLamp(k,2.2,1.2,()=>'#35e04f');k.put(h,l,0,3,.2);k.part('charge',l,{zoom:6,n:[0,0,1]});const f=k.rbox(16,11,1.2,1.6,'#0d6da3',.3),w=new T.Group;k.put(w,f,0,5.5,0);w.position.set(0,5.5,.3);w.rotation.x=.9;h.add(w);k.extra('usb',g)}
 /* buttons and lights on the side */
 const F=k.face(null,'left',0,0,0);r.add(F);F.add(k.put(F,k.rbox(42.6,8.2,.9,2.6,M.pl,.3),40.7,13.4,0));const P=(id,o,x,q={})=>{k.put(F,o,x,13.4,.8);k.part(id,o,{zoom:5.5,n:[0,0,1],...q})},gr='#55595b';
 P('af',(()=>{const g=new T.Group;g.add(k.rbox(3.2,3.4,1,.5,gr,.3));return g})(),22.8,{press:.4});{const g=new T.Group;for(let i=0;i<4;i++)k.put(g,avxLamp(k,1.7,5.4,s=>s.bars&&s.bars[i]?avxC(s.bars[i]):'#3a3e40'),-4.5+3*i,0,0);P('bars',g,31.7)}
 {const g=new T.Group;g.add(k.rbox(7.2,4.4,1.1,.7,'#8a0f18',.35));N.power(g,0,0,1.12,1.1,'#fff');P('power',g,44.4,{press:.4})}P('led',avxLamp(k,1.8,5.4,avxSt),50.5);{const g=new T.Group;g.add(k.rbox(4.8,3.4,1,.5,gr,.3));P('pair',g,55.4,{press:.4})}
 for(const [s,x] of [['AF Out',23.4],['Check',44.4],['Pair',55.4]])k.put(F,k.text(s,{h:2.1,w:600,color:'#e4e7e7'}),x,7.6,.55);
 return r}
function buildAvxSKM(k,m){const mute=m!='n',U=.04,N=SN(k,U),T=k.T,M=avxMats(k),r=k.group(null,0,-137*U,0);r.scale.setScalar(U);const F=N_face(k,0);r.add(F);
 const body=k.mat('#1a1b1c',{roughness:.6,metalness:.2,envMapIntensity:.35}),grille=k.mat('#1a1b1c',{roughness:.9,metalness:.25});
 /* body with a flat for the display */
 const hi=mute?189.4:189.4,lo=mute?157.5:170.4;r.add(txTurn(k,[[45.3,0],[45.3,14.6],[46.2,15.4],[90,15.9],[134.8,16.6],[163,17.3],[182.7,18.6],[200,19.4],[207,19.6],[207,15]],body,[{s:1,y0:lo,y1:hi,hw:12.2,z:y=>14.2+(y-157)*.03}]));r.add(txTurn(k,[[54.6,15.5],[55.2,15.5]],M.dk));
 /* window */
 const cy=(hi+lo)/2,zf=y=>14.2+(y-157)*.03;{const p=k.rbox(23.4,hi-lo-.6,.9,2.4,M.dk,.2);k.put(F,p,0,cy,zf(cy)-.2);const g=new T.Group;g.add(k.screen(18.3,9.9,900,(c,w,h,s)=>avxLcd(c,w/AW,s.led?s:{on:true,scr:'home'},h/AH)));k.put(F,g,0,180.2,zf(180.2)+.8);k.part('display',g,{zoom:4.4,n:[0,0,1]});
  if(mute){const q=new T.Group;q.add(k.frame(7.4,11.6,.7,.8,2,'#2b2d2f'));q.add(k.rbox(6.4,10.6,.1,1.6,'#0b0c0c',.01));const n=new T.Group;n.add(k.rbox(5.2,5.6,1.2,1,'#1f2122',.3));for(let i=0;i<4;i++)k.put(n,k.box(4.2,.35,.3,'#4a4e50'),0,-1.5+i,1.2);k.put(q,n,0,2.3,.2);k.screens.push(s=>{n.position.y=s.mu?-2.3:2.3});k.put(F,q,-2.4,164.8,zf(165)+.7);k.part('mute',q,{zoom:4,n:[0,0,1]});for(const [s,y] of [['Mic',167.2],['Mute',162.4]])k.put(F,k.text(s,{h:1.7,w:500,color:'#cfd3d3'}),5.6,y,zf(y)+.75)}}
 /* transmitter end: inner tongue, On/Off slide with the status light, Pair */
 k.put(r,k.box(13,26,9,M.dk),0,33,.5);const Z=9.6;{const pit=k.rbox(12.6,20,.2,1.4,'#0b0c0c',.02);k.put(F,pit,0,39.4,Z);const s=new T.Group;s.add(k.rbox(7.4,5.4,1.1,.7,'#26282a',.3));const l=avxLamp(k,6.4,3.4,avxSt);k.put(s,l,0,.3,.9);k.put(F,s,0,46.6,Z);k.part('power',s,{zoom:4,n:[0,0,1]});const b=k.rbox(3.9,3.9,1,.5,'#2c2e30',.25),g=new T.Group;g.add(b);k.put(F,g,0,40.8,Z);k.part('pair',g,{zoom:4,n:[0,0,1],press:.4});const t=k.text('Pair',{h:1.4,w:500,color:'#b9bdbd'});t.rotation.z=Math.PI/2;k.put(F,t,0,35.4,Z+.25);const pw=k.group(F,0,57.4,15.55);N.power(pw,0,0,0,1.2,'#cfd3d3')}
 /* accupack BA 10 with the antenna */
 const pack=stick=>{const g=new T.Group,d=9.4,sh=k.shape([[1.5,-8.6],[0,-6],[0,6],[1.6,8.6],[27,9.4],[30.4,9.4],[33,8],[45.2,8],[45.2,-9.6],[27,-9.4]]),e=k.ext(sh,18.8,M.pl,1.2);e.applyMatrix4(new T.Matrix4().set(0,0,1,-d,1,0,0,0,0,1,0,0,0,0,0,1));g.add(e);
  for(const s of [-1,1]){k.put(g,k.box(2.9,20,3.4,M.pl),s*7.9,39.4,7.8);const c=k.rbox(1.4,7,6,.5,'#2a2c2e',.2);k.put(g,c,s*9.6,37,-2);if(stick==0)k.part('catch',c,{zoom:5,n:[s,0,.7]})}
  if(stick){k.put(g,k.rbox(17,72,15,2,M.pl,.6),0,80,-8);k.put(g,k.rbox(13,11,.4,1,'#25282a',.1),0,110,6.9);for(let i=0;i<4;i++)k.put(g,k.box(1.5,6,.3,N.met('#c9b36a',.8,.3)),-4.5+3*i,108,7.3);const u=new T.Group;u.add(k.frame(7.6,2.6,.7,.4,.8,N.met('#c4c8ca')));u.add(k.rbox(6.8,1.9,.1,.6,'#050505',.01));const tp=k.face(null,'top',0,116,0);g.add(tp);k.put(tp,u,0,0,.1);k.part('usb',u,{zoom:5,n:[0,-.5,.85]});const l=avxLamp(k,2.4,1.2,()=>'#35e04f');k.put(tp,l,0,4.4,.1);k.part('charge',l,{zoom:5,n:[0,-.5,.85]})}return g};
 const p0=pack(0),p1=pack(1);p1.position.x=52;avxBatt(k,r,p0,p1,{zoom:9,n:[0,0,1],az:.3});
 /* microphone head */
 {const hd=new T.Group;r.add(hd);const G=[[206.8,17],[207,21],[214,22.3],[221,23.2],[227,23.6]],D=[[238,24.1],[246,23.9],[253,23.2],[259,22],[264,20.3],[268,17.6],[271,14],[273.4,9],[274.6,5],[275,0]];hd.add(txTurn(k,G,grille),txTurn(k,D,grille),txTurn(k,[[226.8,23],[227,25.2],[227.6,25.6],[237.4,25.6],[238,25.2],[238.2,23]],body));
  const R=(P,y)=>{for(let i=1;i<P.length;i++)if(y<=P[i][0]){const [a,c]=[P[i-1],P[i]];return a[1]+(c[1]-a[1])*(y-a[0])/(c[0]-a[0])}return 0},wire=k.mat('#2d2f30',{roughness:.75,metalness:.35});for(const [P,a,z] of [[G,207.8,226.8],[D,238.6,273]])for(let y=a;y<z;y+=1.5){const t=new T.Mesh(new T.TorusGeometry(R(P,y)+.03,.2,5,80),wire);t.rotation.x=Math.PI/2;t.position.y=y;hd.add(t)}for(const [P,a,z] of [[G,207.8,226.9],[D,238.2,272.5]])for(let i=0;i<72;i++){const v=[];for(let j=0;j<=8;j++){const y=a+(z-a)*j/8,q=R(P,y)+.05,t=i/72*2*Math.PI;v.push([q*Math.cos(t),y,q*Math.sin(t)])}hd.add(k.cable(v,.18,wire))}k.part('head',hd,{zoom:7,n:[0,0,1],y:240})}
 return r}
function buildAvxSK(k){const U=.085,N=SN(k,U),T=k.T,M=avxMats(k),D=17,r=k.group(null,0,-50*U,0);r.scale.setScalar(U);const W=30.9,H=77.8,F=N_face(k,0),zf=D/2;r.add(F);
 const lip=[[-W,42.3],[-24.2,42.3],[-21.6,41.2],[-18.6,38.7],[-16.5,37.8],[16.8,37.8],[19.4,39.2],[22.5,41.5],[25.5,42.3],[W,42.3]];
 /* upper half and accupack */
 const up=k.ext(k.shape([...lip,[W,H-1.6],[W-1.6,H],[-W+1.6,H],[-W,H-1.6]]),D,M.met,.9);k.put(r,up,0,0,-zf);
 const pack=()=>{const g=new T.Group,q=[...lip].reverse().map(([x,y])=>[x,y-.35]),a=[];for(let i=0;i<=8;i++){const t=Math.PI+i/8*Math.PI/2;a.push([-W+9+9*Math.cos(t),9+9*Math.sin(t)])}for(let i=0;i<=8;i++){const t=Math.PI*1.5+i/8*Math.PI/2;a.push([W-9+9*Math.cos(t),9+9*Math.sin(t)])}k.put(g,k.ext(k.shape([...q,...a]),D,k.mat('#17181a',{roughness:.75,metalness:.05,envMapIntensity:.3}),1.1),0,0,-zf);return g};
 const p1=pack();p1.position.y=-32;avxBatt(k,r,pack(),p1,{zoom:10,n:[0,0,1]});
 {const o=new T.Group;k.put(o,k.box(56,24,12,M.pl),0,30.4,-1);for(let i=0;i<4;i++)k.put(o,k.box(2,5,.3,N.met('#c9b36a',.8,.3)),-6+4*i,24,5.1);r.add(o);k.extra('out',o)}
 {const B=k.face(null,'bottom',0,-.1,0),g=new T.Group;g.add(B);r.add(g);B.add(k.rbox(12,6,.4,1,'#0a0b0b',.05));const u=new T.Group;u.add(k.frame(7.6,2.6,.7,.4,.8,N.met('#c4c8ca')));u.add(k.rbox(6.8,1.9,.1,.6,'#050505',.01));k.put(B,u,0,-.6,.3);k.part('usb',u,{zoom:5,n:[0,.5,.85]});const f=k.rbox(5,14,.9,.6,'#26282a',.2);f.rotation.x=1.2;k.put(B,f,0,-3.4,.3);const l=avxLamp(k,1.8,1.1,()=>'#35e04f');k.put(B,l,0,2,.35);k.part('charge',l,{zoom:5,n:[0,.5,.85]});k.extra('usb',g)}
 /* front window with the display */
 k.put(F,k.ext(k.shape(rrect(-11.3,43.9,11.7,H+.2,[2.4,.3,.3,2.4])),.5,k.mat('#040505',{roughness:.25,envMapIntensity:.45}),.1),0,0,zf+.7);{const g=new T.Group;g.add(k.screen(18.7,10.3,900,(c,w,h,s)=>avxLcd(c,w/AW,s.led?s:{on:true,scr:'home'},h/AH)));k.put(F,g,.2,58.5,zf+1.35);k.part('display',g,{zoom:5,n:[0,0,1]})}
 /* top: socket, mute switch, light, antenna */
 const V=k.face(null,'top',0,H,0);r.add(V);const j=(()=>{const g=new T.Group,m=N.met('#b9bdbf',.8,.3);g.add(k.cyl(3.9,1,m,{seg:24}));k.put(g,k.ring(2.8,1.75,2.4,m),0,0,.8);for(let i=0;i<4;i++)k.put(g,k.ring(2.95,1.75,.2,m),0,0,1.2+i*.5);k.put(g,k.cyl(1.75,.1,'#050506'),0,0,1);return g})();k.put(V,j,-17.7,0,.7);k.part('input',j,{zoom:4.6,n:[0,-.4,.9]});
 {const g=new T.Group;g.add(k.rbox(19.6,7.4,.3,2,'#0b0c0c',.05));const n=new T.Group;n.add(k.rbox(13,3.8,1.2,.8,'#5b5f61',.3));for(let i=0;i<6;i++)k.put(n,k.box(.7,3.4,.4,'#8a8f91'),-5+2*i,0,1.2);k.put(g,n,1.6,.8,.2);k.screens.push(s=>{n.position.x=s.mu?-1.6:1.6});k.put(V,g,.2,1.6,.7);k.part('mute',g,{zoom:4.6,n:[0,-.4,.9]});k.put(V,k.text('Mute',{h:1.5,w:500,color:'#cfd3d3'}),-12.4,1.8,.95);const l=avxLamp(k,4.6,1.4,avxSt);k.put(V,l,.2,-4.4,.6);k.part('led',l,{zoom:4.6,n:[0,-.4,.9]})}
 {const a=k.ext(k.shape([[11.9,H],[13.2,100],[22.5,100],[28.2,94.3],[29.1,H]]),10,M.pl,1.4);k.put(r,a,0,0,-5);k.part('ant',a,{zoom:7,n:[0,0,1]})}
 /* left side: On/Off and Pair */
 const L=k.face(null,'front',-W-.8,0,0);r.add(L);for(const [id,y,h,c] of [['power',65.8,6.6,'#8a0f18'],['pair',56.6,5,'#3b3e40']]){const g=new T.Group;g.add(k.rbox(3.6,h,.9,.8,c,.3));k.put(L,g,1,y,0);k.part(id,g,{zoom:5,n:[0,0,1],az:.35,press:.3})}
 for(const s of [-1,1]){const c=k.rbox(3.6,8.4,9,.6,'#26282a',.3);k.put(r,c,s*(W-.8),48.2,-2);k.part('catch',c,{zoom:6,n:[s,0,.6]})}
 /* belt clip of bent wire */
 {const g=new T.Group,m=N.met('#9a9ea1',.85,.3);for(const s of [-1,1])g.add(k.cable([[s*32,44.6,-3],[s*32.2,57,-4],[s*32.1,69.4,-5],[s*30.4,71,-7.6],[s*25,70.4,-11.6],[s*22,66,-13],[s*21,40,-13],[s*20,20,-12],[s*19,13.4,-14.6]],.6,m));k.put(g,k.box(38.4,1.2,1.2,m),0,13.4,-14.6);r.add(g);k.part('clip',g,{zoom:8,n:[0,0,-1]})}
 return r}
