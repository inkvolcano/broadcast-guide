/* Hollyland Mars 300 Pro: transmitter Enhanced (106 x 61 x 21.8 mm), standard transmitter (110 x 61 x 21) and receiver (110 x 62 x 21), sizes without battery plate from PDF p. 12. Positions measured from the drawings on PDF p. 7 (0.2111 mm per pixel at 720 dpi); vents, prints and colors from product photos. 1 unit = 11 mm. */
function mars300Screen(tx){return (c,W,H)=>{const q=W/96,F=(t,x,y,s,b='500',al='center')=>{c.fillStyle='#f4f6f6';c.font=b+' '+s*q+'px Arial,Helvetica,sans-serif';c.textAlign=al;c.textBaseline='middle';c.fillText(t,x*q,y*q)};c.fillStyle='#050607';c.fillRect(0,0,W,H);c.fillStyle='#f4f6f6';[4,7,10,13].forEach((h,i)=>c.fillRect((5+i*4)*q,(25-h)*q,(i<2?1.2:2)*q,h*q));F('9102654',91,18.5,16.5,'500','right');F('8.1V',91,44.5,16.5,'500','right');
 if(tx){c.save();c.translate(13.5*q,43*q);for(let i=0;i<3;i++){c.rotate(2*Math.PI/3);c.beginPath();c.ellipse(1.5*q,-4.6*q,3.1*q,4.2*q,.4,0,7);c.fill()}c.restore()}F('2',48,99,52,'700');F('1080P60',47,145.5,17)}}
function buildMars300(k,id){const H=HL(k,1/11),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),S=.2111,rx=id=='rx',en=id=='txe',HH=en?53:55.8,hw=rx?31:30.5,CX=243.5;
 const Y=y=>(1064-y)*S-HH,X=x=>(x-CX)*S,C=(c,r=.55)=>k.mat(c,{roughness:r}),lam=c=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear()}),bd=()=>C('#17191d'),dk=()=>C('#0a0b0d',.7),ink='#d6dadd';
 const flat=c=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false});
 /* housing: cross-section with sloping sides, narrower at both ends */
 const sec=w=>{const fp=Math.min(17.7,w-.6),bp=Math.min(20.7,w-.5),zf=10.9-3.8*Math.max(0,w-17.7)/12.8,zb=-10.9+1.7*Math.max(0,w-20.7)/9.8;return [[-fp,-10.9],[fp,-10.9],[w,-zf],[w,-zb],[bp,10.9],[-bp,10.9],[-w,-zb],[-w,-zf]]};
 const topY=HH,R=H.frame(root,[0,0,0],[1,0,0],[0,0,-1]),i=.9,rings=[[-HH,19.4],[Y(1025),hw],[Y(946),hw],[Y(938),hw-i],[Y(690),hw-i],[Y(680),hw],[topY-9,hw],[topY,en?18.6:21.3]];
 {const g=H.group(root),r=H.frame(g,[0,0,0],[1,0,0],[0,0,-1]);r.add(H.loft(rings.map(([y,w])=>[y,sec(w)]),bd())[0]);k.part('body',g,{zoom:18,n:[-.3,.2,1]})}
 const f=H.face(root,'left',0,0,10.9);
 {const p=a=>H.ccw(a.map(([x,y])=>[X(x),y]));const t=topY;H.put(f,H.plate(p([[164,t-.4],[222,t-6],[236,t-19.8],[251,t-19.8],[265,t-6],[323,t-.4]]),.45,dk(),.12),0,0,-.1);H.put(f,H.plate(p([[164,-HH+.4],[222,Y(1040)],[236,Y(982)],[251,Y(982)],[265,Y(1040)],[323,-HH+.4]]),.45,dk(),.12),0,0,-.1)}
 /* grips on the slopes */
 {const an=Math.atan2(3.8,12.8);for(const s of [-1,1]){const g=H.frame(root,[s*24.1,0,9],[Math.cos(an),0,-s*Math.sin(an)],[0,1,0]),u=x=>s*((x-CX)*S-24.1);
  const pl=(a)=>H.put(g,H.plate(H.ccw(a.map(([x,y])=>[u(x),y])),.8,dk(),.2),0,0,-.25);pl([[342,topY-6.4],[366,topY-3.4-6],[371,topY-11],[371,topY-25],[365,topY-27],[365,topY-36],[342,topY-30]]);pl([[342,Y(790)],[365,Y(768)],[370,Y(776)],[370,Y(1024)],[364,Y(1030)],[342,Y(1021)]])}}
 if(!en){const g=H.group(f);for(const [a,b] of [[[184,697],[199,727]],[[199,727],[288,727]],[[288,727],[303,697]]]){const x0=X(a[0]-0),y0=Y(a[1]),x1=X(b[0]),y1=Y(b[1]),L=Math.hypot(x1-x0,y1-y0),q=H.box(L+.4,.5,.12,.1,'#000000',.02);q.rotation.z=Math.atan2(y1-y0,x1-x0);H.put(g,q,(x0+x1)/2,(y0+y1)/2,0)}
  for(const s of [-1,1]){H.put(g,H.box(3.6,.5,.12,.1,'#000000',.02),s*(16),Y(697),0);H.put(H.face(root,s<0?'front':'rear',s*(hw-.86),0,0),H.box(14,.5,.1,.1,'#000000',.02),0,Y(697),0)}k.part('builtin',H.put(g,H.plate(H.ccw([[X(166),Y(700)],[X(186),Y(700)],[X(201),Y(724)],[X(286),Y(724)],[X(301),Y(700)],[X(321),Y(700)],[X(321),topY-22],[X(166),topY-22]]),.1,bd(),.02),0,0,-.16),{zoom:12,n:[0,0,1],at:[0,m(topY-24),m(11)]})}
 {const g=H.group(f);for(const y of [790,960]){H.put(g,H.ring(2.3,1.9,.12,C('#33373c')),0,Y(y),0);H.put(g,H.cyl(1.9,.05,rx?C('#8f9498',.35):'#000000'),0,Y(y),0)}k.part('holes',g,{zoom:12,n:[0,0,1]})}
 {const g=H.group(f);[[rx?'RECEIVER':'TRANSMITTER',15.3],['MARS 300 PRO',12.2]].forEach(([t,x])=>{const q=H.text(t,2.5,ink,{w:700});q.rotation.z=-Pi/2;H.put(g,q,x,-HH+15.6,.36)})}
 /* connector side, +x : front is on the viewer's left */
 const r=H.face(root,'rear',hw-i,0,0),rxx=x=>(x-573.5)*S,rt=(f,t,x,y,h=1.7,a=Pi/2)=>{const q=H.text(t,h,ink,{w:600});q.rotation.z=a;H.put(f,q,x,y,.32)};
 const hd=(id,x,y)=>{const g=H.group(r,rxx(x),Y(y)),o=H.hdmi(15,6);o.rotation.z=Pi/2;g.add(o);k.part(id,g,{zoom:6,n:[1,0,0]})};
 if(rx){const g=H.group(r);for(const y of [776,898]){const o=H.hdmi(15,6);o.rotation.z=Pi/2;H.put(g,o,rxx(563.5),Y(y),0)}k.part('hdmiout',g,{zoom:8,n:[1,0,0]})}
 else{hd('loop',564,779);hd('hdmiin',564,901);rt(r,'HDMI LOOPOUT',rxx(598),Y(764));rt(r,'HDMI IN',rxx(598),Y(907))}
 for(const [x,y] of [[574,838],[586,825],[598,825],[586,856],[598,856]])H.put(r,H.box(1.1,5.9,.08,.5,'#000000',.02),rxx(x),Y(y),0);
 {const g=H.group(H.face(root,'rear',hw,0,0),rxx(571),Y(1003)),o=H.usbc(9.4,3.6);o.rotation.z=Pi/2;g.add(o);k.part('usbc',g,{zoom:5,n:[1,0,0]})}if(!rx)rt(H.face(root,'rear',hw,0,0),'USB 5-12V',rxx(596),Y(1003),1.6);
 /* display side, -x : front is on the viewer's right */
 const l=H.face(root,'front',-(hw-i),0,0),lx=x=>(x-1001.5)*S;
 {const g=H.group(l,lx(999),Y(785));g.add(H.box(12.7,28.5,.5,1,'#050607',.15));H.put(g,k.screen(m(10.4),m(18.4),300,mars300Screen(!rx)),0,0,.56);k.part('oled',g,{zoom:6,n:[-1,0,0]})}
 for(const y of [899,928])H.put(l,H.box(1.2,5.5,.08,.5,'#000000',.02),lx(976),Y(y),0);
 {const g=H.group(l,lx(1006),Y(913));g.add(k.frame(m(7.6),m(14.4),m(.35),m(.5),m(1.6),C('#22252a')));g.add(H.box(5.6,12.4,.06,1,'#000000',.02));const w=H.cyl(5.4,2.9,C('#1b1e22',.7),{seg:36});w.rotation.y=Pi/2;w.position.set(m(-1.45),0,m(-3.6));g.add(w);for(let j=0;j<22;j++){const a=j/22*Pi*2;if(Math.cos(a)<.55)continue;const b=H.box(2.9,.55,.35,.1,C('#30343a'),.05);b.position.set(0,m(5.35*Math.sin(a)),m(-3.6+5.35*Math.cos(a)));b.rotation.x=-a;g.add(b)}k.part('wheel',g,{zoom:4.5,n:[-1,0,0],press:1})}
 ['▲','■','▼'].forEach((t,j)=>H.put(l,H.text(t,1.3,ink),lx(1032),Y(890+j*23),.32));
 {const L=H.face(root,'front',-hw,0,0),g=H.group(L,lx(998),Y(994));g.add(k.frame(m(8),m(13),m(.4),m(.7),m(.8),C('#0e1012')));g.add(H.box(6.6,11.6,.06,.4,'#050607',.02));H.put(g,H.box(3,5,1.6,.4,C('#23272b'),.2),0,-1.4,0);for(const y of [-2.4,-1.4,-.4])H.put(g,H.box(2.6,.35,.2,.1,C('#3a3f44'),.03),0,y,1.55);k.part('power',g,{zoom:4.5,n:[-1,0,0]});const q=H.group(L,lx(1029),Y(1002));q.add(k.frame(m(1.9),m(4.4),m(.32),m(.15),m(.15),flat(ink)));H.put(q,H.text('I',1.4,ink),0,1,.32);H.put(q,H.text('O',1.4,ink),0,-1,.32);if(!rx)rt(L,'TX',lx(1001),topY-14,1.8,0)}
 /* back: vents, screws, NP-F plate */
 const b=H.face(root,'right',0,0,-10.9);for(const [n,y,h] of [[7,11,7.2],[9,22.5,7.2]])for(let j=0;j<n;j++)H.put(b,H.box(1,h,.06,.45,'#000000',.02),(j-(n-1)/2)*3.3,topY-y,0);
 for(const sx of [-1,1])for(const y of [topY-8,-HH+8]){const g=H.group(b,sx*24.6,y,-.75);g.add(H.ring(2.1,1.6,.25,dk()));g.add(H.cyl(1.6,.15,'#000000'))}
 {const g=H.group(b),W=43.4,top=Y(700),mid=(top-HH)/2,hh=top+HH;H.put(g,H.box(W,hh,1.6,.8,bd(),.2),0,mid,0);
  for(const s of [-1,1]){H.put(g,H.box(3.6,hh-1.5,6.1,1.2,bd(),.4),s*(W/2-1.8),mid-.3,0);for(const y of [top-7,Y(890)])H.put(g,H.box(2.6,5,1.6,.3,bd(),.2),s*(W/2-4.2),y,4.3)}
  const ft=H.frame(g,[-W/2,0,0],[0,0,1],[0,1,0]);const o=H.plate(H.ccw([[0,-HH],[8.7,-HH],[8.7,-HH+8.5],[6.1,-HH+13.5],[0,-HH+13.5]]),W,bd(),.3);o.position.x=0;const fr=H.frame(g,[W/2,0,0],[0,0,1],[0,1,0]);fr.add(o);void ft;
  H.put(g,H.box(W-8,1.2,.4,.2,'#000000',.05),0,-HH+13.7,5);
  for(const x of [-13,-9,-5,5,9,13])H.put(g,H.box(1.6,hh-26,1.2,.7,C('#101215'),.3),x,mid+4,1.5);for(const x of [-11,11])for(const y of [mid+18,mid-14]){H.put(g,H.cyl(1.9,1.2,C('#2c3035')),x,y,1.6);H.put(g,H.cyl(.9,.05,'#000000',{seg:6}),x,y,2.82)}
  for(const x of [-14.5,14.5]){const p=H.cyl(.95,7,H.gold());p.rotation.x=-Pi/2;H.put(g,p,x,-HH+13.5,4)}k.part('batt',g,{zoom:15,n:[0,0,-1],at:[m(0),m(mid),m(-13)]});
  const q=H.group(b,-25.6,Y(848),1);H.put(q,H.cyl(4.3,5.2,bd(),{seg:6}),0,0,-2);q.add(H.put(q,H.lathe([[0,7.6],[3.2,7.6],[3.7,7.1],[3.7,2.6],[0,2.6]],C('#1f2226')),0,0,0));H.put(q,H.box(6,5,3,.8,bd(),.3),4,0,1);k.part('latch',q,{zoom:6,n:[.3,0,-1]})}
 /* top and bottom */
 {const u=H.face(root,'bottom',0,-HH,0),g=H.group(u,0,-.4);g.add(H.ring(5.5,3.4,.25,C('#26292d')));g.add(H.thread(3.15));k.part('thread',g,{zoom:6,n:[0,-1,0]});for(const s of [-1,1])for(let j=0;j<4;j++){const e=H.frame(root,[s*25,-HH+3.9,0],[s*Math.cos(.66),Math.sin(.66),0],[0,0,1]);const o=H.box(6,.9,.1,.4,'#000000',.02);o.position.set(0,m((j-1.5)*2.4),0);if(s>0)o.rotation.y=Pi;e.add(o)}}
 if(en){const t=H.face(root,'top',0,topY,0);{const p=H.frame(root,[0,topY,-3.4],[1,0,0],[0,1,0]);p.add(H.plate(H.ccw([[-8.7,0],[8.7,0],[8.7,3.2],[6.9,4.9],[-6.9,4.9],[-8.7,3.2]]),5,bd(),.3));for(const s of [-1,1])p.add(H.plate(H.ccw([[s*20.4,-1.6],[s*20.4,4.9],[s*22.5,4.9],[s*30.5,-9],[s*30.5,-10.6]]),4.6,bd(),.3))}
  const g=H.group(t);for(const x of [-14.6,14.6])H.put(g,H.sma(3,4.9),x,1,0);k.part('sma',g,{zoom:8,n:[0,1,0]});
  const a=H.group(root);for(const s of [-1,1]){const q=H.group(a,s*14.6,topY+.8,-1);const v=H.lathe([[0,0],[4.4,0],[4.4,9],[3.6,10.5],[0,10.5]],dk());v.rotation.x=-Pi/2;q.add(v);for(let j=0;j<10;j++){const e=j/10*Pi*2,z=H.box(.7,8,.7,.2,C('#1a1c1f'),.1);z.position.set(m(4.4*Math.cos(e)),m(4.6),m(4.4*Math.sin(e)));z.rotation.y=-e;q.add(z)}const j=H.group(q,0,14,0);j.rotation.z=-s*.42;const n=H.cyl(3,6.6,dk());n.position.z=m(-3.3);j.add(n);H.put(j,H.box(4.6,7,5.6,.8,dk(),.4),0,-1.4,-2.8);const bl=H.lathe([[0,0],[3.3,0],[3.5,3],[4.1,50],[4.2,60],[3.5,62.5],[0,63]],dk());bl.rotation.x=-Pi/2;j.add(bl)}k.part('ant',a,{zoom:16,n:[0,.3,1],at:[m(26),m(topY+45),0]});k.extra('ant',a)}
 return root}
