/* Spectera SEK. Sizes in mm from Sennheiser's outline drawing 597143, looks from the product photos. x to the right, y up from the underside, z from the back (0) to the front (21). */
function buildSEK(k,m1){
 const U=.05,N=SN(k,U),T=k.T,G4=m1=='1g4',r=k.group(null,0,-74*U,-10*U);r.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.78,metalness:.06,envMapIntensity:.3,side:2,...o}),body=M('#242628'),low=M('#131415'),dk=M('#0b0c0c',{envMapIntensity:.2}),gloss=M('#050606',{roughness:.2,envMapIntensity:.4}),steel=k.mat('#8b8f91',{roughness:.38,metalness:.55,envMapIntensity:.55}),gold=k.mat('#c9a04a',{metalness:.6,roughness:.35}),wire=M('#141516',{roughness:.45});
 /* plan section between two depths, extruded upwards */
 const sec=(z0,z1,w,rf,rb)=>{const p=[],arc=(cx,cz,R,a)=>{if(!R)return p.push([cx,-cz]);for(let i=0;i<=8;i++){const t=(a+i*11.25)*Math.PI/180;p.push([cx+R*Math.cos(t),-(cz+R*Math.sin(t))])}};arc(w-rf,z1-rf,rf,0);arc(-w+rf,z1-rf,rf,90);arc(-w+rb,z0+rb,rb,180);arc(w-rb,z0+rb,rb,270);return k.shape(p.reverse())};
 const up=(y0,y1,s,m,b=.5)=>{const g=new T.Group,e=k.ext(s,y1-y0,m,b);e.rotation.x=-Math.PI/2;e.position.y=y0;g.add(e);return g};
 const turn=(p,m)=>{const e=k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),40),m);const g=new T.Group;e.rotation.x=Math.PI/2;g.add(e);return g};
 r.add(up(47.7,83.5,sec(0,21,31,4.6,6),body,.9));
 {const m=k.ext(sec(1.6,19.4,29.4,3.6,4.6),.12,low,.04);m.rotation.x=-Math.PI/2;m.position.y=83.45;r.add(m)}
 r.add(up(0,47.3,sec(0,10,31,0,6),body,.4));r.add(up(1,83,sec(9.5,10.7,30.6,0,0),dk,.1));
 for(const e of [1,-1]){const s=N.screw(1.5,'#1c1d1e');s.rotation.y=e*Math.PI/2;k.put(r,s,0,0,0);s.position.set(e*30.6,3.4,4.6)}
 /* door of the battery compartment */
 const door=()=>{const g=new T.Group;g.add(up(0,47.3,sec(10.4,20.2,31,4.6,0),low,.6));for(const e of [1,-1])k.put(g,k.rbox(1.6,9.2,5.6,.5,M('#222426'),.3),e*31.1,42,10.6);return g};
 const d1=new T.Group;d1.add(door());r.add(d1);k.part('door',d1,{zoom:9,n:[0,0,1]});k.extra('open',d1,true);
 {const o=new T.Group;/* open: compartment */
  k.put(o,k.box(58,46,1,dk),0,23.6,11);const band=k.group(o,0,0,0);k.put(band,k.rbox(54,10.6,6.6,.8,low,.4),0,41.8,11);for(const e of [1,-1])k.put(band,k.rbox(7,9.6,7.4,.6,dk,.3),e*26,41.8,10.8);
  const b=new T.Group;b.add(k.ring(3.3,2.8,.25,dk));b.add(k.cyl(2.8,.5,M('#1f2123')));N.power(b,0,-.25,.53,1.35,'#8d9193');k.put(o,b,0,42.4,17.6);k.part('power',b,{zoom:4,n:[0,0,1],press:.25});
  const bt=new T.Group;bt.add(k.rbox(49.5,31,8.4,2.6,M('#17181a'),1.4));k.put(bt,k.rbox(40,21,.12,1,M('#101112')),1.2,-.4,8.35);k.put(bt,k.text('BA 70',{h:2.4,w:600,color:'#c4c8c9'}),-8,5,8.55);k.put(o,bt,1,20.4,11.4);k.part('batt',bt,{zoom:7,n:[0,0,1]});
  for(const y of [12,28])k.put(o,k.box(1.8,6,5,steel),-26.4,y,13.6);
  for(const e of [1,-1])k.put(o,k.box(1.6,37,9,low),e*29.8,18.5,14.8);
  /* the door turned forwards about its lower edge */
  const h=k.group(o,0,1,11.4),q=k.group(h,0,-1,-11.4);h.rotation.x=1.72;q.add(up(0,47.3,sec(18.8,20.2,31,.6,0),low,.3));for(const e of [1,-1]){k.put(q,k.box(1.3,46.6,9,low),e*30.3,23.6,15);k.put(q,k.rbox(1.6,9.2,5.6,.5,M('#222426'),.3),e*31.1,42,10.6);for(let i=0;i<4;i++)k.put(q,k.box(.8,14,5.6,low),e*(12+i*3),8.4,16.4)}k.put(q,k.box(60,1.3,9,low),0,46.5,15);k.put(q,k.box(16,6,2,dk),0,22,18.2);
  r.add(o);k.extra('open',o)}
 /* display window and lights */
 {const F=k.group(r,.44,65,21);k.put(F,k.frame(54.2,27.5,.3,1.1,3.2,dk),0,0,-.05);k.put(F,k.rbox(52.2,25.5,.3,2.4,gloss,.08),0,0,-.1);
  const g=new T.Group;g.add(k.rbox(36.4,15.9,.08,.3,'#0b0c0c',.02));k.put(g,k.screen(35.5,15.1,1062,(c,w,h,st)=>seDraw(c,w/SEW,st.v?st:{on:true,light:true,k:'home',link:'iem',vol:-20})),0,0,.12);k.put(F,g,-.3,-1.05,.2);k.part('display',g,{zoom:4.6,n:[0,0,1]});
  const s=new T.Group;s.add(k.put(new T.Group,seLed(k,.75),0,0,0)&&seLed(k,.75));k.put(s,k.ring(1,.78,.08,'#17181a'),0,0,0);k.put(F,s,-22.2,8.9,.2);k.part('led',s,{zoom:2.6,n:[0,0,1]});
  const l=new T.Group;[4.7,2,-.9,-3.9,-6.6].forEach(y=>k.put(l,k.cyl(.75,.2,'#d4d7d6'),0,y,0));k.put(F,l,-22.2,0,.2);k.part('level',l,{zoom:3,n:[0,0,1]})}
 /* top */
 {const P=k.face(null,'top',0,83.5,0);r.add(P);P.position.set(0,83.5,0);const tp=(id,o,x,z,h=0,q={})=>{k.put(P,o,x,-z,h);return id?k.part(id,o,{zoom:3.6,n:[0,0,1],...q}):o};
  const tx=k.text('PHONES',{h:1.75,w:500,color:'#c9cdce'});tx.rotation.z=Math.PI;tp(0,tx,-21.8,17.2,.16);
  const j=new T.Group;j.add(k.cyl(3.9,.7,steel));for(let i=0;i<40;i++){const a=i*Math.PI/20;k.put(j,k.box(.25,.25,.6,steel),Math.cos(a)*3.9,Math.sin(a)*3.9,.4)}k.put(j,k.ring(3,1.9,.7,steel),0,0,.6);k.put(j,k.cyl(1.85,.05,'#030303'),0,0,.72);tp('phones',j,-21.8,10.5);
  const sock=n=>{const g=new T.Group;g.add(k.cyl(5.1,.9,steel));for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;const q=k.box(1.1,1.6,1,dk);q.rotation.z=a-Math.PI/2;k.put(g,q,Math.cos(a)*4.8,Math.sin(a)*4.8,.5)}k.put(g,k.ring(4,2.7,4.4,steel),0,0,.8);for(let i=0;i<6;i++)k.put(g,k.ring(4.15,3.9,.25,steel),0,0,2+i*.5);k.put(g,k.cyl(2.7,.1,'#050505'),0,0,1.6);const m=k.ring(2.68,2.1,.2,'#c02318');k.put(g,k.box(1.5,.5,1.4,'#c02318'),0,-2.4,4.4);if(n)for(let i=0;i<3;i++){const a=i*2.094+Math.PI/2;k.put(g,k.cyl(.5,1.6,steel),Math.cos(a)*.95,Math.sin(a)*.95,1.7)}else{k.put(g,k.cyl(1.2,1.4,'#cfc7b4'),0,0,1.7);k.put(g,k.ring(.6,.25,1.6,gold),0,0,1.7)}return g};
  const s1=sock(3);tp('audio',s1,-6.4,10.5);
  const c=new T.Group;c.add(turn([[0,.2],[4.5,.2],[4.6,1],[4.6,5.4],[4.3,6],[0,6.1]],low));for(let i=0;i<36;i++){const a=i*Math.PI/18;k.put(c,k.box(.35,.35,3.9,low),Math.cos(a)*4.6,Math.sin(a)*4.6,3.2)}const cp=new T.Group;k.put(cp,c,0,0,.4);tp('cap',cp,-6.4,10.5);k.extra('cap',cp);
  const kn=new T.Group;kn.add(k.cyl(5.8,.6,steel));kn.add(turn([[0,.6],[6.35,.6],[6.55,1],[6.4,3],[5.7,12.6],[5.2,14.2],[4.4,14.8],[0,15]],M('#242628',{roughness:.9})));tp('knob',kn,8,10.5,0,{zoom:4.6,z:8,press:.4});
  const A=new T.Group,bk=M('#121314');A.add(sock());A.add(turn([[0,3],[4.55,3],[4.6,3.4],[4.6,5.6],[4.1,6],[4.1,6.4],[4.45,6.6],[4.45,11.6],[4,11.9],[0,12]],steel));for(let i=0;i<7;i++)k.put(A,k.ring(4.58,4.4,.3,steel),0,0,7+i*.65);
  const e=G4?49.6:121.6,b=e-15;A.add(turn([[0,11.9],[3.7,11.9],[3.7,16],[3.3,17],[1.5,24.6],[1.15,25],[1.1,b-.6],[1.1,b],[1.65,b+.6],[1.65,e-1.4],[1.2,e-.3],[0,e]],bk));tp('ant',A,22.1,10.5,0,{zoom:G4?7:12,z:G4?24:58,az:.3})}
 /* back */
 {const B=k.face(null,'right',0,0,0);r.add(B);for(const x of [-14.7,14.7])for(const y of [78.5,39.8]){k.put(B,k.cyl(2.7,.1,dk),x,y,0);k.put(B,N.screw(2.2,'#25272a'),x,y,-.3)}
  k.put(B,k.frame(26.8,31,.12,.5,1,dk),0,59.7,-.02);k.put(B,k.rbox(26,30.2,.06,.8,M('#27292b')),0,59.7,-.01);
  const c=new T.Group;c.add(k.rbox(18.4,8,.12,1.4,dk));for(let i=0;i<6;i++)k.put(c,k.box(1.8,5.4,.2,gold),-6.9+i*2.76,-.2,.15);k.put(B,c,0,5,0);k.part('contacts',c,{zoom:4,n:[0,0,1]});
  const g=new T.Group;const w=[];for(const e of [-1,1]){const s=[[31,47.2,3],[32,47.6,3],[32.1,52,3.3],[31.9,68,4.6],[31.5,71,4.4],[30,71.9,2.4],[26,72,-.6],[19,72,-1.8],[17,71,-1.9],[16.6,68,-1.7],[16.4,46,-1],[15.6,26,-1.6],[15.3,21.6,-3.8]].map(q=>[e*q[0],q[1],q[2]]);w.push(e<0?s:s.reverse())}
  g.add(k.cable([...w[0],[-14.4,20.2,-4.6],[-12,19.8,-4.8],[0,19.8,-4.8],[12,19.8,-4.8],[14.4,20.2,-4.6],...w[1]],.85,wire));r.add(g);k.part('clip',g,{zoom:9,n:[0,0,-1],y:46})}
 return r}
