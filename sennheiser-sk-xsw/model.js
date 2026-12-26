/* SK-XSW. Outside size 71 x 96 x 28 mm from the manual 05/2026 p. 88; places of the parts measured in the drawings on p. 66 to 78 and Sennheiser's photo.
   Millimetres: x to the right, y up from the underside, z from the back (0) to the front (28). */
function buildSKX(k){const S=.04,N=SN(k,S),T=k.T,r=k.group(null,0,-64*S,-14*S);r.scale.setScalar(S);const m=(c,o={})=>k.mat(c,{roughness:.72,metalness:0,envMapIntensity:.3,...o}),gy=m('#353f46'),blk=m('#17191a'),dk=m('#0e0f10'),in_=m('#2b2f32'),INK='#e3e6e5';
 const w=y=>34.7+.8*(1-((y-48)/50)**2),out=(y0,y1,ins=0,rt=0,rb=0)=>{const R=[],n=14,ya=y0+rb,yb=y1-rt;for(let i=0;rb&&i<6;i++){const a=i/6*Math.PI/2;R.push([w(y0)-ins-rb+rb*Math.sin(a),y0+rb-rb*Math.cos(a)])}for(let i=0;i<=n;i++){const y=ya+(yb-ya)*i/n;R.push([w(y)-ins,y])}for(let i=1;rt&&i<=6;i++){const a=i/6*Math.PI/2;R.push([w(y1)-ins-rt+rt*Math.cos(a),y1-rt+rt*Math.sin(a)])}return k.shape([...R,...R.slice().reverse().map(q=>[-q[0],q[1]])])};
 const ext=(y0,y1,z0,z1,mat,b=1,rt=0,rb=0,ins=0)=>{const e=k.ext(out(y0,y1,ins,rt,rb),z1-z0,mat,b);e.position.z=z0;return e};
 r.add(ext(0,96,0,14.4,gy,2,3,3));r.add(ext(60.8,96,12.4,28,gy,2.4,3,0));r.add(ext(61,93.5,9,20,gy,.3,0,0,.6));r.add(ext(3,61.4,9,14.6,gy,.3,0,0,.6));
 for(const s of [1,-1])k.put(r,k.box(.1,92,.25,'#22292d'),s*35.35,48,14.1);k.put(r,k.box(62,.1,.25,'#22292d'),0,95.98,14.1);
 /* window with the display */
 {const p=[],hw=15.3,q=5;p.push([-hw,60.8],[hw,60.8]);for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([hw-q+q*Math.cos(a),87.5-q+q*Math.sin(a)])}for(let i=8;i>=0;i--){const a=i/8*Math.PI/2;p.push([-hw+q-q*Math.cos(a),87.5-q+q*Math.sin(a)])}
  const g=k.group(r,0,0,28.02);g.add(k.ext(k.shape(p),.35,k.mat('#060708',{roughness:.35,envMapIntensity:.45}),.05));k.put(g,k.rbox(15.3,16.8,.1,1.2,'#20262a',.02),0,74.6,.32);k.put(g,k.screen(14.5,16,1000,(c,W)=>xsLcd(c,W/145)),0,74.6,.46);k.part('display',g,{zoom:4,n:[0,0,1],y:74})}
 /* inside */
 {const f=k.group(r,0,0,14.6);k.put(f,k.box(64,57,.4,in_),0,31.4,0);for(const s of [1,-1])k.put(f,k.box(6,10,3,m('#1c1f21')),s*28.4,55,0);
  k.put(f,k.rbox(49,13.4,.6,1.2,blk,.1),5,42,.2);const z=.85,P=(id,c,x,ic)=>{const b=k.cyl(2.2,1.5,c,{top:2});k.put(f,b,x,39.2,z-.1);k.part(id,b,{zoom:2.7,n:[0,0,1],press:.7})};
  P('power','#b01520',-11.3);P('sync','#6c7274',-.2);N.t(f,'Power',-11.3,44.6,z,1.9,{color:INK,w:500});N.t(f,'syn',-2,44.6,z,1.9,{color:INK,w:500});const tr=k.mesh(new T.ShapeGeometry(k.shape([[0,-1.3],[2,0],[0,1.3]])),k.mat(INK,{side:2}));k.put(f,tr,-.2,44.6,z);
  const sw=new T.Group;sw.add(k.box(10.5,2.8,.5,'#050606'));const kn=k.group(sw,-1.2,0,.4);kn.add(k.box(2.6,2.5,1.4,'#6a6f72'));for(const x of [-.7,0,.7])k.put(kn,k.box(.25,2.4,.2,'#d5d9d9'),x,0,.75);k.put(f,sw,17.5,38.6,z);k.part('sens',sw,{zoom:2.7,n:[0,0,1]});
  for(const [s,x,y,q] of [['0',10,42.2,0],['10',13,45,1],['20',21,45,2],['30',25.6,42.6,3]]){N.t(f,s,x,y,z,1.8,{color:INK,w:500});const X=13.4+q*2.7;k.put(f,k.box(.22,(y-1.4)-40.6,.04,INK),X,((y-1.4)+40.6)/2+.5,z);k.put(f,k.box(1,.22,.04,INK),X+(q<2?-.5:.5),y-.4,z)}N.t(f,'dB',26,38.6,z,1.8,{color:INK,w:500});
  const bay=k.group(f,0,0,0);for(const y of [12,28]){k.put(bay,k.box(57,15,.5,m('#3a3f42')),0,y,.2);for(const s of [-1,1])k.put(bay,k.box(1.6,15,7,in_),s*28.8,y,3.4)}
  const cell=(y,s)=>{const h=new T.Group;h.add(k.cyl(7,49,m('#4b5053',{roughness:.5})));k.put(h,k.cyl(7.05,9,m('#8a8e8c',{roughness:.5})),0,0,40);k.put(h,k.cyl(2.7,1.4,N.met('#b9bdbe')),0,0,49);k.put(h,k.cyl(5.5,.3,N.met('#b9bdbe')),0,0,-.2);h.rotation.y=s*Math.PI/2;h.position.set(-s*24.6,y,5.6);return h};
  const g=new T.Group;g.add(cell(12,-1),cell(28,1));bay.add(g);k.part('batt',g,{zoom:4.4,n:[0,0,1],y:20});
  for(const [y,s] of [[12,1],[28,-1]]){const p=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*8;p.push([s*(25+i/40*2.4),y+3.4*Math.cos(a),5.6+3.4*Math.sin(a)])}f.add(k.cable(p,.35,N.met('#b9bdbe')))}}
 /* lid, hinged at the underside */
 const lid=open=>{const h=k.group(r,0,1.5,15.5),q=k.group(h,0,-1.5,-15.5);if(open)h.rotation.x=1.95;q.add(ext(0,60.4,24.4,28,blk,1,0,3));for(const s of [-1,1]){k.put(q,k.box(1.5,55,11,blk),s*34,29.5,20);const c=k.rbox(1.8,10,5.4,.7,dk,.3);k.put(q,c,s*35.6,49.5,17.2);for(let i=-2;i<3;i++)k.put(q,k.box(.4,.5,4.6,blk),s*36.6,49.5+i*1.7,20)}k.put(q,k.box(62,1.6,11,blk),0,1.6,20);
  const p=[],H=15.3;p.push([-H,60.3]);for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([-H+3-3*Math.cos(a),48.5-3*Math.sin(a)])}for(let i=8;i>=0;i--){const a=i/8*Math.PI/2;p.push([H-3+3*Math.cos(a),48.5-3*Math.sin(a)])}p.push([H,60.3]);k.put(q,k.ext(k.shape(p),.35,blk,.15),0,0,27.95);N.t(q,'XS WIRELESS',0,16,28.06,2.4,{w:500,color:INK});return h};
 {const c=lid(0),o=lid(1);k.part('lid',c,{zoom:6,n:[0,0,1],az:.3});k.part('lid',o,{zoom:7,n:[0,.6,.8]});k.extra('open',o);k.extra('open',c,true)}
 /* top: the front of the case is at the lower side of this face */
 {const t=k.face(null,'top',0,96,0);r.add(t);const Y=-14;
  {const g=new T.Group,mt=N.met('#b4b8ba');g.add(k.cyl(4.4,.9,mt));g.add(k.ring(3.5,1.9,5.6,mt));for(let i=0;i<5;i++)k.put(g,k.ring(3.75,3.3,.45,mt),0,0,1.4+i*.85);k.put(g,k.cyl(1.95,.1,'#020202'),0,0,5.2);k.put(t,g,-20.8,Y,0);k.part('input',g,{zoom:3.4,n:[0,-.45,.9]})}
  {const l=k.cyl(1.1,.4,'#12a02a');l.material=new T.MeshBasicMaterial({color:'#12a02a'});const g=new T.Group;g.add(k.ring(1.5,1.1,.2,'#1c2225'));g.add(l);k.put(t,g,-1.5,Y+5.6,0);k.part('led',g,{zoom:3.2,n:[0,-.45,.9]})}
  {const g=new T.Group;g.add(k.rbox(12.4,5.4,.25,1.2,'#0b0c0d',.03));const c=k.rbox(5.2,4.2,.25,.4,'#0f8a5e',.02);k.put(g,c,3.2,0,.1);const i=xsMic(k,.95);k.put(g,i,3.6,0,.4);const n=k.group(g,-2.7,0,.2);n.add(k.box(6,4.4,1.2,'#1f2122'));for(let j=-2;j<3;j++)k.put(n,k.box(.5,4.3,.5,'#3a3e40'),j*1.15,0,.8);k.put(t,g,-1.5,Y-.6,0);k.part('mute',g,{zoom:3.2,n:[0,-.45,.9]})}
  {const q=new T.Group;q.add(k.cyl(5.4,1.3,dk,{top:4.9}));k.put(q,k.cyl(4.2,15,dk,{top:2.3}),0,0,1.2);k.put(q,k.cyl(1.25,54,dk),0,0,16);k.put(q,k.cyl(2.2,13,dk),0,0,69);k.put(q,k.mesh(new T.SphereGeometry(2.2,16,10),dk),0,0,82);k.put(t,q,21.9,Y,0);k.part('ant',q,{zoom:9,n:[0,-.8,.35]})}}
 return r}
