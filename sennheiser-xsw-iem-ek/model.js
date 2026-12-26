/* XSW IEM EK. Sizes in mm from the dimension drawing in Sennheiser's product specification v1.1, p. 3.
   x to the right, y up from the underside, z from the back (0) to the front. */
var XIE0=null;
function buildXIE(k){const S=.04,N=SN(k,S),T=k.T,r=k.group(null,0,-62*S,-13*S);r.scale.setScalar(S);const m=(c,o={})=>k.mat(c,{roughness:.75,metalness:0,envMapIntensity:.28,...o}),blk=m('#1c1d1e'),dk=m('#101112'),in_=m('#232425'),lt=m('#3a3c3d'),INK='#e3e6e5';
 const w=y=>34.2+.8*(1-((y-45)/50)**2),out=(y0,y1,ins=0,rt=0,rb=0)=>{const R=[],n=14,ya=y0+rb,yb=y1-rt;for(let i=0;rb&&i<6;i++){const a=i/6*Math.PI/2;R.push([w(y0)-ins-rb+rb*Math.sin(a),y0+rb-rb*Math.cos(a)])}for(let i=0;i<=n;i++){const y=ya+(yb-ya)*i/n;R.push([w(y)-ins,y])}for(let i=1;rt&&i<=6;i++){const a=i/6*Math.PI/2;R.push([w(y1)-ins-rt+rt*Math.cos(a),y1-rt+rt*Math.sin(a)])}return k.shape([...R,...R.slice().reverse().map(q=>[-q[0],q[1]])])};
 const ext=(y0,y1,z0,z1,mat,b=1,rt=0,rb=0,ins=0)=>{const e=k.ext(out(y0,y1,ins,rt,rb),z1-z0,mat,b);e.position.z=z0;const g=new T.Group;g.add(e);g.userData.e=e;return g};
 r.add(ext(0,95,0,12.6,blk,2,2,2));r.add(ext(60.6,95,11,24.2,blk,2.2,2,0));r.add(ext(60.5,93,8,16,blk,.3,0,0,.6));r.add(ext(3,61,8,12.6,blk,.3,0,0,.6));r.add(ext(60.5,66,11,23.4,blk,.3,0,0,.7));
 /* raised window round the display */
 {const s=(wd,y0,y1,rad,top=1)=>{const p=[],h=wd/2;p.push([-h,y0],[h,y0]);for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([h-rad+rad*Math.cos(a),y1-rad+rad*Math.sin(a)])}for(let i=8;i>=0;i--){const a=i/8*Math.PI/2;p.push([-h+rad-rad*Math.cos(a),y1-rad+rad*Math.sin(a)])}return k.shape(p)};
  const a=k.ext(s(40.8,60.6,92.6,8),1.6,blk,.8);k.put(r,a,0,0,23.8);const q=k.group(r,0,0,26.45);q.add(k.mesh(new T.ShapeGeometry(s(32.4,60.7,88.7,4.5)),k.mat('#050607',{roughness:.25,envMapIntensity:.5,side:2})));k.put(q,k.screen(25,19,1000,(c,W,h,st)=>xieDraw(c,W/250,st||XIE0)),0,75,.06);k.part('display',q,{zoom:3.6,n:[0,0,1]})}
 /* inside: control field and batteries */
 k.put(r,k.box(61,55,.4,in_),0,31,12.7);
 {const P=(id,s,x,y,ic)=>{const b=new T.Group;b.add(k.cyl(2.7,1.8,lt,{top:2.5}));if(s)N.t(b,s,0,0,1.86,1.7);if(ic)k.put(b,k.mesh(new T.ShapeGeometry(k.shape([[-1.2,-.6*ic],[1.2,-.6*ic],[0,.8*ic]])),k.mat('#eef0ef',{side:2})),0,0,1.86);k.put(r,b,x,y,12.9);k.part(id,b,{zoom:2.6,n:[0,0,1],press:1})};
  P('up','',-3.2,54.4,1);P('down','',-3.2,44.6,-1);P('set','SET',7.6,54.4);const b=k.cyl(3,.8,k.mat('#120b0e',{roughness:.2,envMapIntensity:.5}));k.put(r,b,7.6,44.6,12.9);k.part('ir',b,{zoom:2.6,n:[0,0,1]})}
 {const bay=new T.Group;for(const y of [11.6,28.6]){k.put(bay,k.box(56,15.6,.5,m('#2c2e2f')),0,y,12.9);for(const s of [-1,1])k.put(bay,k.box(1.6,15.6,6,in_),s*28.2,y,15.6)}r.add(bay);
  const cell=(y,s)=>{const c=new T.Group,q=k.cyl(7,49,m('#4d5254',{roughness:.5}));const h=new T.Group;h.add(q);k.put(h,k.cyl(7.05,9,m('#8a6a3c',{roughness:.5})),0,0,40);k.put(h,k.cyl(2.7,1.4,N.met('#b9bdbe')),0,0,49);k.put(h,k.cyl(5.5,.3,N.met('#b9bdbe')),0,0,-.2);h.rotation.y=s*Math.PI/2;h.position.set(-s*25,0,0);c.add(h);return k.put(bay,c,0,y,14.6)};
  const g=new T.Group;g.add(cell(11.6,-1));g.add(cell(28.6,1));bay.add(g);k.part('batt',g,{zoom:4.4,n:[0,0,1]});
  for(const [y,s] of [[11.6,1],[28.6,-1]]){const p=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*8;p.push([s*(25.2+i/40*2.2),y+3.4*Math.cos(a),14.8+3.4*Math.sin(a)])}r.add(k.cable(p,.35,N.met('#b9bdbe')))}}
 /* lid, hinged at the underside */
 const lid=(open)=>{const h=k.group(r,0,1.5,13.2),q=k.group(h,0,-1.5,-13.2);if(open)h.rotation.x=1.95;const e=ext(0,60.4,20.4,24.2,blk,.9,0,2);q.add(e);
  for(const s of [-1,1]){k.put(q,k.box(1.5,56,8.2,blk),s*33.4,29,17.2);const c=k.rbox(1.6,9.6,5,.7,blk,.3);k.put(q,c,s*35.2,51,16.2)}k.put(q,k.box(60,1.6,8,blk),0,1.8,17);
  const p=[],H=20.4;p.push([-H,60.2]);for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([-H+8-8*Math.cos(a),50-8*Math.sin(a)])}for(let i=8;i>=0;i--){const a=i/8*Math.PI/2;p.push([H-8+8*Math.cos(a),50-8*Math.sin(a)])}p.push([H,60.2]);k.put(q,k.ext(k.shape(p),1.6,blk,.8),0,0,23.8);
  if(open)for(let i=0;i<4;i++)k.put(q,k.box(1,40,1.2,in_),-22+i*14.6,28,19.8);N.t(q,'XSW IEM',0,7,24.26,1.9,{w:600,color:INK});return h};
 {const c=lid(0),o=lid(1);k.part('lid',c,{zoom:6,n:[0,0,1],az:.3});k.part('lid',o,{zoom:7,n:[0,.6,.8]});k.extra('open',o);k.extra('open',c,true)}
 /* top, read with the back towards you */
 const t=k.group(r,0,95,0);t.matrixAutoUpdate=true;t.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));const Y=12.7;
 {const q=N.knob(5.25,13.2,'#1a1b1c',{n:36,mark:Math.PI*1.22});k.put(t,q,21,Y,0);k.part('volume',q,{zoom:4,n:[0,-.45,.9],turn:1});for(let i=0;i<7;i++){const a=(-1/4-i/6*1.5)*Math.PI;k.put(t,k.cyl(.3+(6-i)*.1,.05,INK),21+7.3*Math.cos(a),Y+7.3*Math.sin(a),.02)}}
 {const j=new T.Group;j.add(k.ring(3.3,1.8,.5,'#0a0a0b'));j.add(k.ring(2,1.7,.55,N.met('#8f9496')));j.add(k.cyl(1.8,.05,'#020202'));k.put(t,j,4.1,Y,0);k.part('phones',j,{zoom:3.4,n:[0,-.45,.9]})}
 {const q=new T.Group,l=k.cyl(1.05,.5,'#4a4d4e');q.add(k.ring(1.4,1.05,.2,'#0b0b0c'));q.add(l);k.put(t,q,-8.9,Y,0);k.part('led',q,{zoom:3.4,n:[0,-.45,.9]});k.screens.push(s=>{const v=(s||XIE0)?.led?.link||'',c=({green:'#17a62f',yellow:'#e0a800',red:'#e0241a'})[v.split('!')[0]];q.traverse(o=>{if(o.isMesh&&o.geometry===l.geometry||o===l){o.material.color.set(c||'#4a4d4e').convertSRGBToLinear();}})})}
 for(const [s,x] of [['LINK',-8.9],['PHONES',4.1],['VOLUME',21]])N.t(t,s,x,3.4,.06,1.7,{color:INK});
 {const q=new T.Group;q.add(k.cyl(5.6,1.6,dk,{top:5}));k.put(q,k.cyl(4.3,13,dk,{top:2.6}),0,0,1.5);for(let i=0;i<5;i++)k.put(q,k.ring(4.5-i*.32,3.3-i*.2,1,'#080809'),0,0,3+i*2.2);k.put(q,k.cyl(1.35,77.5,dk),0,0,14);k.put(q,k.cyl(1.35,1,dk,{top:2.05}),0,0,90.6);k.put(q,k.cyl(2.05,8.4,dk),0,0,91.6);const e=k.mesh(new T.SphereGeometry(2.05,16,10),dk);k.put(q,e,0,0,100);k.put(t,q,-20,Y,0);k.part('ant',q,{zoom:9,n:[0,-.8,.35]})}
 /* back: cover plate, two screws and the wire clip */
 {const b=k.group(r,0,0,0);b.rotation.y=Math.PI;k.put(b,k.rbox(25.5,42.5,.7,1,blk,.2),0,63.2,-.1);k.put(b,k.ring(2.4,2.1,.1,dk),0,63.4,.62);k.put(b,N.screw(2.2,'#4c4e4f'),0,48.6,-.2);for(const s of [-1,1]){k.put(b,N.screw(1.7,'#4c4e4f'),s*29,87.6,-.6);k.put(b,k.box(9,1.8,.8,dk),s*19.6,62,.3);k.put(b,k.box(1.8,5.2,.9,dk),s*22,75,.3);k.put(b,k.rbox(11,5.2,.8,.6,dk,.2),s*20.5,3.4,-.1)}
  const c=new T.Group,mt=N.met('#5c6062',.7,.4),L=[[24,62,1],[24,76,1.4],[22.5,79.5,1.7],[18,79.5,2.4],[15.2,77,2.9],[15,70,3.3],[15,50,1.9],[15,33,.9],[13,30.6,.8],[0,30.6,.8]];c.add(k.cable([...L.map(p=>[...p]),...L.slice(0,-1).reverse().map(p=>[-p[0],p[1],p[2]])],.85,mt));b.add(c);k.part('clip',c,{zoom:6,n:[0,0,1],az:.4})}
 return r}
