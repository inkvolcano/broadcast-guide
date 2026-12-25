/* 3D model shared by the Panasonic AW-UE70, AW-HE42 and AW-HE40 (same body). HE42_BUILD(k,{id:'ue70'|'un70'|'he42'|'he40h'|'he40s',white:true|false}).
   Scale: 1 unit = 24 mm, built in millimetres. Measured from the maker's drawings cad_data/AW-UE70_cad.pdf, AW-UN70_cad.pdf (the same) and AW-HE42_cad.pdf (160 x 187 x 179 mm); the rear of the AW-HE40 from page 40 of its Basics manual. Colours: brochure aw-ue70.pdf.
   x to the right as seen from the front, y up from the bottom edge of the pedestal, z towards the lens; the pan axis is x = 0, z = 0. Rear panel positions (a, b): a to the right as seen from behind, b up. */
window.HE42_BUILD=(k,{id,white})=>{
 const E0=/^he40/.test(id),SD=id=='he40s',t=PAN_TOOLS(k,white),{T,mt,BODY,PANEL,BLK,GLOSS,DEEP,SEAM,SIL,STEEL,WH,MILK,RUB,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,hdmi,rj,jack,lz}=t;
 const PI=Math.PI,AX=129,PZ=-70.8,M=new T.Group;M.scale.setScalar(1/24);M.position.set(0,-4,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),hyp=(r,x)=>Math.sqrt(Math.max(0,r*r-x*x)),lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),arc=(cx,cy,rx,ry,a0,a1,n=8)=>lin(a0,a1,n).map(a=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]);

 /* ================= pedestal ================= */
 const rad=y=>lerp(y,[[0,79.5],[.6,80],[20.3,78.2],[32.6,77],[33.4,76.4],[36.6,72.2],[43,64.2]]),drop=y=>lerp(y,[[0,9.4],[20,10.1],[33,11],[36.6,10],[43,9.8]]),zr=y=>76.4-.0465*y;
 const at3=(u,y,o=0)=>{/* u: 0 rear right, 1 start of the round front, 2 its end, 3 rear left; o: outwards */const r=rad(y)+o;if(u>=1&&u<=2){const a=(u-1)*PI;return [Math.cos(a)*r,y,Math.sin(a)*r]}const f=u<1?1-u:u-2,s=u<1?1:-1;return [s*(r-drop(y)*f**1.8),y,-f*zr(y)]};
 const U=[...lin(0,1,20),...lin(1,2,96).slice(1),...lin(2,3,20).slice(1)];
 put(skin([0,.6,10,20.3,27,32.6,33.4,36.6,40,43].map(y=>U.map(u=>at3(u,y))),BODY,{lim:.93,flip:true}));
 put(skin(lin(0,1,24).map(f=>{const x=64.2-9.8*f**1.8;return lin(-x,x,24).map(v=>[v,43,-f*74.4])}),BODY,{flip:true}));
 put(lathe([[64.6,42.9],[64,43.2],[63.4,43.9],[63.1,45],[63.1,46.6],[60,46.65]],BODY));put(lathe([[60.3,46.5],[60.3,48.2]],DEEP));
 /* rear edge: a rim round the panel */
 {const ys=[0,.6,20.3,33,36.6,43],O=ys.map(y=>at3(0,y)),I2=[[65.8,.3],[65.7,.8],[65.2,20],[64.8,31.4],[60.4,34.6],[53.6,39.5]].map(p=>[...p,PZ]),I1=O.map(([x,y,z],i)=>[mix(x,I2[i][0],.3),mix(y,I2[i][1],.3),z-.3]);
  for(const s of [1,-1])put(skin(O.map((o,i)=>[o,I1[i],I2[i]].map(([x,y,z])=>[s*x,y,z])),BODY,{lim:.8,flip:s<0}));
  put(skin([[O[5],1],[I1[5],1],[I2[5],1]].map(([p])=>lin(-p[0],p[0],20).map(x=>[x,p[1],p[2]])),BODY,{lim:.8,flip:true}))}
 /* glossy band round the front and the sides, with the lamp */
 {const u0=1-72.8/75.4,w=(o,y0,y1,e,m)=>skin(lin(0,1,12).map(q=>{const y=mix(y0,y1,q),d=Math.min(y-y0,y1-y),c=d<2?(2-Math.sqrt(Math.max(0,4-(2-d)**2)))/75:0,a=u0+e/75+c;return [...lin(a,1,20),...lin(1,2,96).slice(1),...lin(2,3-a,20).slice(1)].map(u=>at3(u,y,o))}).map((r,i,l)=>r),m,{lim:.95,flip:true});
  const rows=[20.3,20.5,21,22,26,30,32.6,33.4,34.6,35.8,36.4,36.6],band=(o,g,m)=>skin(rows.map(y=>{const Y=mix(20.3+g,36.6-g,(y-20.3)/16.3),d=Math.min(Y-20.3-g,36.6-g-Y),c=d<2&&Y<30?(2-Math.sqrt(Math.max(0,4-(2-d)**2)))/75:0,a=u0+g/75+c;return [...lin(a,1,20),...lin(1,2,96).slice(1),...lin(2,3-a,20).slice(1)].map(u=>at3(u,Y,o))}),m,{lim:.95,flip:true});
  put(band(.05,0,mt(white?'#8b9292':'#050506')));k.part('window',put(band(.12,.35,GLOSS)),{at:[34,26,69],zoom:8});
  const onr=(o,x,y,d=.2)=>{const r=rad(y)+d,a=Math.asin(x/r),g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
  onr(tx('POWER',2.1),-7.3,28.9);onr(tx('STANDBY',2.1),8.1,28.9);k.part('lamp',onr(rb(10,2.1,1,.4,mt('#b6e02c',{emissive:'#5f7a10',roughness:.3}),.1),0,33,-.5),{zoom:4.5})}

 /* ================= underside; view coordinates: x as in the model, z towards the lens is up ================= */
 {const e=[],r=77.7;for(let i=0;i<=48;i++){const a=PI*i/48;e.push([Math.cos(a)*r,Math.sin(a)*r])}for(const f of lin(0,1,10).slice(1))e.push([-(r-9.4*(f*.944)**1.8),f*PZ]);for(const f of lin(1,0,10).slice(0,-1))e.push([r-9.4*(f*.944)**1.8,f*PZ]);
  const u=k.face(M,'bottom',0,.3,0),pc=(o,x,z,d=0)=>k.put(u,o,x,z,d),PL=mt('#1b1c1f',{roughness:.7});
  pc(k.ext(k.shape(e),.3,PL,0),0,0,-.3);
  put(skin([[79.5,0],[r,0],[r,.35]].map(([q,y])=>U.map(v=>{const p=at3(v,0);const g=q/79.5;return [p[0]*g,y,v>=1&&v<=2?p[2]*g:Math.max(p[2],q<79?PZ:-99)]})),BODY));
  for(const [x,z] of [[50,45],[-50,45],[50,-55],[-50,-55]])pc(k.cyl(6.5,3.1,RUB,{top:6.2}),x,z);
  for(const [x,z] of [[20,58.5],[-20,58.5],[60.2,-16],[-60.2,-16]])pc(G([k.ring(7.8,7.4,.08,'#2f3236')],[k.ring(4,3,.5,'#2f3236')],[screw(2.9,SIL,.6)]),x,z);
  const hole=(x,z,q)=>pc(G([k.ring(q+.5,q,.25,STEEL)],[k.cyl(q,.05,DEEP)]),x,z);hole(0,40,.8);
  const trip=q=>G([k.ring(q,3.17,.35,STEEL)],[k.ring(3.17,2.75,.1,'#5d6365')],[k.cyl(2.75,.04,DEEP)]);k.part('tripod',pc(trip(5.2),0,0),{zoom:6});pc(G([k.ring(4.5,2.4,.35,STEEL)],[k.cyl(2.4,.04,DEEP)]),0,13.5);
  for(const s of [14,-14])pc(rect(9,3,.1,DEEP),s,0);for(const s of [71.8,-71.8])pc(rb(4.2,1.4,.1,.6,DEEP,0),s,0);pc(rb(1.2,3.4,.1,.5,DEEP,0),0,75.6);
  for(const [a0,a1] of [[32,60],[152,180],[271,300]]){const s=new T.Shape,q=x=>x*PI/180;s.absarc(0,0,35.4,q(a0),q(a1),false);s.absarc(0,0,28.4,q(a1),q(a0),true);k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false,curveSegments:12}),DEEP),0,0,.02)}
  /* four finger-shaped dents at the edge */
  for(const [x,z,w] of [[-68.2,32,-.45],[68.2,32,.45],[-70,-49.6,.15],[71.6,-40.4,-.15]]){const o=G([k.ring(5,4.3,.12,'#3a3d40'),0,0,0],[rb(5.4,7,.08,2.4,'#101113',0)]);o.scale.set(.75,1.15,1);o.rotation.z=w;pc(o,x-Math.sign(x)*2.4,z)}
  /* service switches in their well */
  {const g=G([k.frame(10.3,28.6,.5,3,.8,'#2f3236')],[rb(8.6,26.8,.15,2,DEEP,0)]);for(const c of [17.8-10.8,3.9-10.8])k.put(g,rb(5.6,11.2,.5,.4,mt('#1c1e21'),.1),0,c,.1);for(const z of [21.7,19,16.5,14,7.8,5.3,2.6,.1]){k.put(g,rect(3.6,1.35,.12,'#4a4f53'),0,z-10.8,.6);k.put(g,rect(1.4,1.1,.4,WH),-.9,z-10.8,.65)}k.part('service',pc(g,58.8,10.8),{zoom:5})}
  pc(k.frame(6,5,.7,1,.5,'#3a3d40'),36.5,-59.3);
  /* well with the drop-prevention wire */
  const q=(x0,x1,z0,z1,m,d)=>pc(rect(x1-x0,z1-z0,.1,m),(x0+x1)/2,(z0+z1)/2,d);q(-13.8,16,-70.4,-49.8,'#0b0c0d',.02);
  const wp=l=>tube(l.map(([x,z])=>[x,z,1.1]),.6,STEEL,.4);k.part('wire',k.put(u,G([wp([[12,-54.6],[8,-55],[1,-55.6],[-1,-55.8]])],[wp([[-1.6,-55.8],[-7.6,-52.3],[-10,-52.8],[-10.8,-55.6],[-10,-58.4],[-7.6,-58.8],[-1.6,-55.8]])],[rect(5.6,2.4,1.6,STEEL),9,-55,.4],[rect(5,2.2,1.6,STEEL),.8,-55.8,.4],[screw(3,SIL,1.2),-7.5,-55.4,.2]),0,0,.1),{zoom:6});
  /* tongue with the securing hole */
  const s=k.shape(rc([[-5,0],[5,0],[5,-18,5],[-5,-18,5]],10)),h=new T.Path;h.absarc(0,-13.2,2,0,PI*2);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),STEEL);o.rotation.x=PI/2;k.part('m3',put(G([o]),57.2,1.5,-68),{at:[0,-.5,-13],zoom:6,n:[0,-.35,-1]})}

 /* ================= rear panel ================= */
 {const f=k.face(M,'right',0,0,PZ),at=(o,a,b,z=0)=>k.put(f,o,a,b,z),lab=(s,a,b,h=2.45,o)=>at(tx(s,h,o),a,b,.2),RIM=mt('#8f9aa0',{metalness:.4,roughness:.5});
  at(plate([[14.2,.3],[14.2,3.4,1.6],[-16.3,3.4,1.6],[-16.3,.3],[-65.7,.3],[-65.2,20],[-64.8,31.4],[-53.6,39.5],[53.6,39.5],[64.8,31.4],[65.2,20],[65.7,.3]].map(p=>p),1,PANEL,0),0,0,-1);at(rect(30.4,3.1,.1,DEEP),-1,1.8,-2);
  const sc=(a,b)=>at(G([k.ring(3.6,3.2,.2,RIM)],[screw(2.7,mt('#2a2c2f',{metalness:.6,roughness:.4}),1.2)]),a,b);
  k.part('lan',at(rj(17.8,14.6,1),-56,22));lab('LINK',-59.2,31.1);lab('ACT',-50.8,31.1);lab('10BASE-T/',-56.6,12.4);lab('100BASE-TX',-56.6,9.4);
  /* RS-232C: two 8-pin mini DIN sockets, each with its screw below */
  for(const [n,a] of [['rsin',-39.1],['rsout',-22.6]]){const g=G([k.ring(6.4,5.6,.3,RIM)],[k.ring(5.6,4.1,2,BLK)],[k.cyl(4.1,.1,DEEP)],[rect(1.9,1.2,1.9,BLK),0,5.2],[rect(1.9,2,.6,'#26282a'),0,-3.6]);for(const [y,l] of [[2.1,[-.9,.9]],[.2,[-2.1,0,2.1]],[-1.7,[-1.8,0,1.8]]])for(const x of l)k.put(g,rect(1.2,1.2,.5,'#5a5f63'),x,y,.05);k.part(n,at(g,a,27.6),{zoom:5});sc(a,18.1)}
  lab('IN–RS-232C–OUT',-30.6,36.7);
  if(!SD){sc(-4,27.5);const y=k.mesh(new T.ConeGeometry(.9,1.1,3),WH);y.rotation.z=PI;y.scale.z=.05;at(y,-4,22.6,.1);k.part('hdmi',at(hdmi(17,6.5),-4,18.6));lab('HDMI',-4,12.6,2.4,{weight:700})}
  k.part('audio',at(jack(3.1),6.9,32),{zoom:5});lab('AUDIO IN',7.3,36.7);
  k.part('usb',at(G([k.frame(8.7,4.9,1.8,.7,.6,SIL)],[rb(7.6,3.9,.2,1.1,DEEP,0)],[rb(5.2,1.1,.9,.2,'#26282a',.05)]),25.4,32),{zoom:5});
  {const g=new T.Group,ln=(p,r=.13)=>k.put(g,tube(p.map(q=>[...q,0]),r,WH,.02,12));ln([[-3,0],[3,0]]);ln([[-1.6,0],[-.5,1.2],[1.1,1.2]]);ln([[-.5,0],[.6,-1.2],[1.4,-1.2]]);k.put(g,k.cyl(.7,.08,WH),-3.2);k.put(g,k.cyl(.5,.08,WH),1.4,1.2);k.put(g,rect(.9,.9,.08,WH),1.8,-1.2);k.put(g,k.mesh(new T.ConeGeometry(.55,1.3,3),WH),3.5).rotation.z=-PI/2;at(g,25.8,37,.15)}
  k.part('sd',at(G([k.frame(12.2,2.1,.35,.2,.3,'#4a4f53')],[rect(11.5,1.4,.1,DEEP)]),44.9,33.4),{zoom:5});lab('micro SD',45.3,36.7);
  at(plate([[-.5,-1.2],[.5,-1.2],[.5,.2],[1.1,.2],[0,1.4],[-1.1,.2],[-.5,.2]],.08,WH,0),43.3,30.2,.1);{const s=[[-1.3,-1.8],[1.3,-1.8],[1.3,1.8],[-.5,1.8],[-1.3,1]];at(holed(s,[s.map(([x,y])=>[x*.8,y*.86])],.08,WH),46.6,29.7,.1)}
  const dot=(a,b,r,ring)=>at(G([k.cyl(r,.06,DEEP)],...(ring?[[k.ring(r+.55,r,.12,RIM)]]:[[k.ring(r+.12,r,.08,'#2c2f32')]])),a,b,.05);dot(33.6,37.2,1);dot(34.1,32.1,.8,1);dot(54.6,34,.8,1);dot(57.9,31.7,.9);dot(33.9,7,.9);dot(60.4,9.1,.8,1);
  const vid=(n,a,b,l,la,lb)=>{const p=Math.atan2(4,6.9),o=G([k.ring(3.4,2.9,.2,RIM),6.9,4],[screw(2.5,mt('#2a2c2f',{metalness:.6,roughness:.4}),1),6.9,4]);at(o,a,b);k.part(n,at(bnc(false,12.8),a,b));lab(l,la,lb)};
  if(id!='he40h')vid('sdi',17,20,'SDI OUT',15.7,27.6);if(!E0)vid('gl',33.9,20,'G/L IN',32.8,27.6);
  k.part('rs422',at(G([rj(16,12.4)],[rect(5.4,1.3,1.2,SIL),0,6.6]),55.3,20.8));lab('RS-422',55.7,12.8);
  /* DC jack with its cable clamp */
  k.part('dc',at(G([rb(12.2,13,1.2,.5,BLK,.2)],[k.ring(4,3.1,.4,'#1c1e20'),-.2,-.8,1.2],[k.cyl(3.1,.1,DEEP),-.2,-.8,1.21],[k.cyl(1.2,1,SIL,{top:1}),-.2,-.8,1.2]),-36.4,8),{zoom:5});lab('12V     IN',-23.7,9.4);at(rect(2.3,.22,.06,WH),-23.2,9.8,.1);for(const x of [-.8,0,.8])at(rect(.5,.22,.06,WH),-23.2+x,9.1,.1);
  {const g=G([tube([[-3.4,0,0],[3.4,0,0]],.12,WH)]);for(const [x,s] of [[-3.5,'−'],[0,''],[3.5,'+']]){if(s){k.put(g,k.cyl(1.25,.05,PANEL),x);k.put(g,k.ring(1.3,1.05,.1,WH),x);k.put(g,rect(1.2,.2,.12,WH),x);if(s=='+')k.put(g,rect(.2,1.2,.12,WH),x)}else{k.put(g,k.cyl(1.1,.05,PANEL),x);k.put(g,k.ring(1.15,.9,.1,WH),x);k.put(g,k.cyl(.5,.12,WH),x)}}at(g,-23.8,6.2,.1)}
  {const B=mt('#101113',{roughness:.5}),g=G([rb(5.6,15.8,2.4,.4,B,.2),0,0],[rb(3.4,7,3,.4,B,.2)],[k.box(1,5.7,66,B),.7,0,35],[k.box(.9,3.4,5,B),.7,0,70]);for(let i=0;i<17;i++)k.put(g,k.box(.4,3.8,1.2,'#26282c'),1.3,0,17+i*2.6);k.put(g,rb(9,8,8,1,B,.4),.4,0,44);for(const z of [46,50]){const o=k.mesh(new T.TorusGeometry(6.2,1,10,36,PI*1.68),B);o.rotation.z=.55;k.put(g,o,7.6,0,z)}k.part('clamp',at(g,-46.9,7.5),{at:[2,0,46],zoom:7,n:[-.7,.35,1]})}
  /* ground screw on its bare metal tongue */
  at(plate([[39.8,.4],[39.8,8.6,.8],[53,10.6,6],[58.8,9,5],[58.8,.4]],.35,mt('#c9d2d4',{metalness:.4,roughness:.5}),.05),0,0);k.part('gnd',at(G([k.cyl(4.2,.6,SIL,{seg:32})],[screw(3.6,SIL,2),0,0,.6]),53.8,5.8,.35),{zoom:5});lab('SIGNAL GND',30.8,2.1);
  {const g=G([rect(.25,2.6,.06,WH),0,1.3],[rect(4.4,.25,.06,WH),0,0]);for(const x of [-1.6,.1,1.8]){const l=rect(.25,2.2,.06,WH);l.rotation.z=-.45;k.put(g,l,x-.5,-1)}at(g,26.2,6.1,.1)}
  /* fixing point for an anti-theft wire: a slot on the AW-HE40, an upright plate on the others */
  if(E0)k.part('lock',at(G([k.frame(7.5,3.6,.3,.5,.3,'#5a5f63')],[rb(7,3.1,.1,.5,DEEP,0)]),...(SD?[-4,12.5]:[21,8.4]),.05),{zoom:5});
  else{const s=k.shape(rc([[0,0],[21,0],[27.6,0,6],[27.6,14,6],[0,14]],8)),hl=(x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,PI*2);s.holes.push(p)};for(const [x,y] of [[12.9,11.8],[21.3,11.8],[12.9,3.4],[21.3,3.4]])hl(x,y,1);s.holes.push(new T.Path(rc([[13.6,6,.6],[20.8,6,.6],[20.8,9,.6],[13.6,9,.6]]).map(p=>new T.Vector2(...p))));
   const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.4,bevelEnabled:false}),STEEL);o.rotation.y=-PI/2;k.part('lock',at(G([o]),66,.2),{at:[-.7,7,17],zoom:6,n:[-1,.2,.7]})}}

 /* ================= turning part ================= */
 const A=y=>64-.0495*(y-48),B=y=>64-.0785*(y-48),cy=(x,y)=>B(y)*Math.sqrt(Math.max(0,1-(x/A(y))**2)),XO=26.4,SX=41;
 const edge=y=>lerp(y,[[74,47.6],[97.6,46.1],[102,46],[112,47.2],[122,48.7],[129,49.4],[140,49.4]]),arm=(x,y)=>{x=Math.abs(x);return x>=40||y<74?cy(x,y):mix(edge(y),cy(40,y),Math.max(0,(x-XO)/(40-XO)))};
 const xd=y=>y<74?30+10*Math.sqrt(Math.max(0,1-((74-y)/13.4)**2)):lerp(y,[[74,40],[97.6,26.4]]);
 const front=(x,y)=>{x=Math.abs(x);if(y<=60.6)return cy(x,y);if(y<97.6){const d=xd(y);if(x<d)return Math.min(cy(x,y),mix(63-.928*(y-60.6),arm(d,y),(x/d)**2))}return arm(x,y)};
 const Hs=new T.SplineCurve([[0,59.95],[2.4,59.6],[5,59.2],[10,58.2],[16,56.5],[22,54.2],[28,51],[33,47.6],[38,43.3],[42,38.8],[45,34.8],[47,31.7],[49,28],[49.8,XO]].map(([h,x])=>new T.Vector2(x,h))).getPoints(44).map(p=>[p.x,p.y]);
 {const g=new T.Group;put(g);const add=o=>(g.add(o),o),BZ=x=>cy(x,129),FZ=x=>arm(x,129),ball=(x,h,q)=>{const c=Math.cos(q);return [x,AX+Math.sin(q)*h,c*(c>0?mix(BZ(x),FZ(x),c*c):BZ(x))]};
  add(lathe([[58,47.95],[63.6,48],[64,48.4]],BODY));
  for(const s of [1,-1]){/* side shells, and the rounded tops of the two arms */
   add(skin([48.4,60.6,74,88,102,115,122,129].map(y=>{const a=Math.acos(SX/A(y));return lin(-a,a,30).map(q=>[s*Math.cos(q)*A(y),y,Math.sin(q)*B(y)])}),BODY,{lim:.8,flip:s<0}));
   add(skin(Hs.map(([x,h])=>lin(0,PI,48).map(q=>{const p=ball(x,h,q);return [s*p[0],p[1],p[2]]})),BODY,{lim:.8,flip:s<0}))}
  /* front: the scooped panel with the opening for the head */
  const ro=y=>y>=98?XO:y<=89.2?0:15.4+(XO-15.4)*Math.sqrt(1-((98-y)/8.8)**2),cols=(d,n)=>[-SX,-40.5,...lin(-40,-d,6),...lin(-d,d,n).slice(1),...lin(d,40,6).slice(1),40.5,SX];
  add(skin([48.4,54,60.6,61.6,63,65,67,69,71.5,74,76.5,79,81.5,84,86.5,89.2].map(y=>cols(y>60.6?Math.min(xd(y),39.95):39.95,36).map(x=>[x,y,front(x,y)])),BODY,{lim:.86}));
  for(const s of [1,-1]){add(skin([89.2,89.5,90,90.8,91.8,93,94.4,96,97.6,98.2,102,107,112,117,122,129].map(y=>[...lin(ro(y),Math.max(ro(y)+.05,y<97.6?xd(y):XO+1),10),...lin(Math.max(ro(y)+.05,y<97.6?xd(y):XO+1),40,8).slice(1),40.5,SX].map(x=>[s*x,y,front(x,y)])),BODY,{lim:.86,flip:s<0}));
   /* rear panel beside the opening */
   const rr=y=>y>=127?XO:y<=122.2?0:23.4+3*Math.sqrt(1-((127-y)/4.8)**2);add(skin([122.2,122.5,123,124,125.4,127,129].map(y=>lin(rr(y),SX,18).map(x=>[s*x,y,-cy(x,y)])),BODY,{lim:.9,flip:s>0}))}
  add(skin([48.4,70,90,110,121.4].map(y=>lin(-SX,SX,48).map(x=>[x,y,-cy(x,y)])),BODY,{lim:.9,flip:true}));
  /* the rear edge under the head slopes inwards */
  {const e=lin(-SX,SX,48);add(skin([e.map(x=>[x,121.4,-cy(x,121.4)]),e.map(x=>[x,122.2,-cy(x,122)+.5])],BODY,{lim:.8,flip:true}));const w=lin(-XO,XO,30);add(skin([w.map(x=>[x,122.2,-cy(x,122)+.5]),w.map(x=>[x,124,-cy(x,122)+4]),w.map(x=>[x,125,-cy(x,122)+4.2])],BODY,{lim:.8,flip:true}))}
  /* inner sides of the arms, and the bottom of the well */
  const wl=[...lin(0,PI,40).map(q=>{const p=ball(XO,49.8,q);return [p[2],p[1]]}),[-cy(XO,122.4),122.4],[-46,87],[34,87],[front(0,89.2),89.2]];for(const y of [92,95,98,102,112,122])wl.push([front(XO,y),y]);
  for(const s of [1,-1])add(fan([...wl,wl[0]].map(([z,y])=>[s*XO,y,z]),[s*XO,AX,0],mt(white?'#c9cdcd':'#141518',{roughness:.7})));
  add(skin([[-48,122.4],[-46,87],[34,87],[front(0,89.2),89.2]].map(([z,y])=>[[-XO,y,z],[XO,y,z]]),DEEP));
  /* joints between the scooped panel, the side shells and the rounded tops; the groove low in each side */
  const sm=l=>add(tube(l,.15,SEAM,.02,120));
  for(const s of [1,-1]){sm(lin(48.6,130.8,14).map(y=>{const x=lerp(y,[[48,42],[131,40.5]]);return [s*x,y,(y<=129?cy(x,y):cy(x,129))+.05]}));{const y=131.2;sm(lin(XO+.4,40.5,8).map(x=>[s*x,y,arm(x,129)+.02]))}
   const gr=(m,o,e)=>{const r=[];for(const y of [48.6,60,70,80,84.4,86,87.4,88.6,89.3,89.7].map(v=>v-e)){const w0=lerp(y,[[48,7.15],[84.4,5.3]])-e,w=y>84.4-e?Math.max(.05,w0*Math.sqrt(Math.max(0,1-((y-84.4+e)/5.35)**2))):w0;r.push(lin(-w,w,8).map(z=>[s*(A(y)*Math.sqrt(1-(z/B(y))**2)+o),y,z]))}return add(skin(r,m,{flip:s>0}))};gr(mt(SEAM),.04,0);gr(mt(white?'#d3d7d7':'#17191c',{roughness:.6}),.09,.35)}
  /* edge of the scoop */
  sm([...lin(60.8,73,8).map(y=>[-xd(y),y]),[0,0]].slice(0,-1).map(([x,y])=>[x,y,front(x,y)+.03]));sm(lin(60.8,73,8).map(y=>[xd(y),y,front(xd(y),y)+.03]));
  if(/^u/.test(id))add(k.put(new T.Group,(()=>{const o=tx('4K',4.6,{color:white?'#8b9195':'#aab0b4',weight:600});o.rotation.x=-Math.atan(.928);return o})(),0,69.6,front(0,69.6)+.25));
  k.part('tally',k.put(g,rb(10,2,1.6,.4,mt(white?'#26282b':'#0b0c0e',{roughness:.2}),.15),0,60.4,B(60.4)-1.2),{zoom:6,n:[0,.35,1]});
  k.part('pan',g,{at:[0,68,54],zoom:15,n:[.6,.25,1]})}

/* a dark core, so that no light falls through the shells */
 {const c=k.cyl(50,70,DEEP);c.rotation.x=-PI/2;put(c,0,2,0);const d=k.cyl(40,40,DEEP);d.rotation.x=-PI/2;put(d,0,44,0);put(k.box(110,34,60,DEEP),0,19,-38)}

 /* ================= camera head ================= */
 {const H=new T.Group;put(H,0,AX,0);const Rh=x=>53.7-(94.5-hyp(94.5,x)),HW=25.2,HH=23.3,zf=(x,h)=>Math.min(hyp(Rh(x),h),50.6-h*h/201),xs=[-HW,-HW+.1,-HW+.4,...lin(-23.6,23.6,24),HW-.4,HW-.1,HW],rr=x=>Math.abs(x)>HW-.05?Rh(25)-1.6:Math.abs(x)>HW-.2?Rh(25)-.6:Rh(x),a0=r=>Math.asin(HH/r);
  const hd=G([skin(xs.map(x=>lin(a0(rr(x)),PI*2-a0(rr(x)),110).map(a=>{const r=rr(x);return [x,Math.sin(a)*r,Math.cos(a)*r]})),BODY,{lim:.85,flip:true})]);
  const N=96,ed=a=>{const c=Math.cos(a),s=Math.sin(a),q=Math.min(HW/Math.abs(c||1e-9),HH/Math.abs(s||1e-9));return [c*q,s*q]};
  hd.add(skin(lin(0,PI*2,N).map(a=>{const e=ed(a),c=[Math.cos(a)*23.15,Math.sin(a)*23.15],o=[];for(const t of [0,.25,.5,.75,1]){const x=mix(c[0],e[0],t),h=mix(c[1],e[1],t),ax=Math.min(HW,Math.abs(x));o.push([x,h,Math.min(zf(ax,h),hyp(rr(ax),h))])}return o}),BODY,{lim:.8,flip:true}));
  for(const s of [1,-1])hd.add(fan(lin(0,PI*2,96).map(a=>{const r=Rh(25)-1.6,z=Math.cos(a)*r,h=Math.sin(a)*r;return [s*HW,h,Math.min(z,zf(25,h))]}),[s*HW,0,0],BODY));
  H.add(hd);k.part('head',hd,{at:[0,38,-36],zoom:12,n:[.4,.8,-.5]});
  /* lens surround and glass; the depth inside is an estimate */
  const fr=new T.Group,st=[[23.2,47],[23.2,50.7],[22.7,51],[22.1,50.9]];for(let i=0;i<6;i++){const r=22-i*.95;st.push([r,50.8-i*.45],[r-.7,50.6-i*.45])}st.push([16.4,47.6],[16.1,47.8],[15.6,47.7],[15.4,43]);{/* the ring follows the curve of the face */const o=lz(st,mt('#1a1b1e',{roughness:.5})),q=o.geometry.attributes.position;for(let i=0;i<q.count;i++){const h=q.getY(i),R=Math.hypot(q.getX(i),h);if(R>16)q.setZ(i,q.getZ(i)-h*h/201*Math.min(1,(R-16)/6))}q.needsUpdate=true;fr.add(o)}
  const cap=(r,a,m,z)=>{const g=k.mesh(new T.SphereGeometry(r,48,24,0,PI*2,0,a),m);g.geometry.rotateX(PI/2);return k.put(fr,g,0,0,z)};
  cap(30,.538,mt('#0d1a1c',{roughness:.03,metalness:.55,transparent:true,opacity:.5}),16.8);fr.add(lz([[15.4,43],[14.2,40],[14,34],[11,33],[10.8,29]],mt('#101214',{roughness:.3})));k.put(fr,k.cyl(15.4,.2,DEEP),0,0,26);cap(22,.53,mt('#1f5a49',{roughness:.05,metalness:.75}),12);k.put(fr,k.ring(11.1,10.3,.5,'#7a6630'),0,0,33);
  H.add(fr);k.part('lens',fr,{at:[0,0,50],zoom:8,az:-.3})}

 /* ================= bracket, supplied accessory ================= */
 {const g=new T.Group,u=k.face(g,'bottom',0,-2.9,0),e=[];for(const a of lin(0,PI,48))e.push([Math.cos(a)*78,Math.sin(a)*78]);
  const sd=[[76.7,-20],[75.7,-30],[74.4,-40],[73,-50],[71.4,-60]];
  for(const [x,z] of sd)e.push([-x,z]);e.push([-70.6,-65,2],[-6.5,-65,4],[-6.5,-78.4],[-4.4,-81],[-4.4,-89.2,4.4],[4.5,-89.2,4.4],[4.5,-78],[7.5,-78,1],[7.5,-65,4],[52.1,-65,2],[52.1,-86,5],[62.1,-86,5],[62.1,-65,2],[70.6,-65,2]);for(const [x,z] of sd.slice().reverse())e.push([x,z]);
  const s=k.shape(rc(e,8)),rd=(x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,PI*2);s.holes.push(p)};for(const x of [-41.75,41.75])for(const y of [-23,23])rd(x,y,2.25);rd(57.1,-81,1.5);s.holes.push(new T.Path(rc([[-1.5,-79,1.4],[1.5,-79,1.4],[1.5,-86,1.4],[-1.5,-86,1.4]]).map(p=>new T.Vector2(...p))));{const p=new T.Path(rc([[-20.5,62.6,.6],[-18.7,69.5,.6],[-13.7,64.6,.6]]).map(p=>new T.Vector2(...p)));s.holes.push(p)}
  k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:20}),STEEL),0,0,0);
  /* raised three-armed carrier with the hooks */
  const pol=(d,r)=>[Math.cos(d*PI/180)*r,Math.sin(d*PI/180)*r],car=[];for(const m of [60,-60,180]){for(let i=0;i<=8;i++)car.push(pol(m+21-i*5.25-18*0,48));for(let i=0;i<=8;i++)car.push(pol(m-32-i*7,38))}
  k.put(u,k.ext(k.shape(car.reverse()),1.6,mt('#b6bbbd',{metalness:.8,roughness:.4}),.3),0,0,-2.6);
  k.put(u,G([k.ring(25.4,23.4,1,STEEL)],[rb(36,34,1,5,'#8f9698',.2),0,0,-.2],[rb(20,12,.8,.8,SIL,.2),0,0,-.5]),0,0,-3);for(const x of [-13,13])for(const y of [-11,11])k.put(u,G([k.cyl(3,.8,SIL)],[k.cyl(1.4,.9,DEEP)]),x,y,-3.6);
  for(const d of [60,-60,180]){const p=pol(d,32),h=G([k.box(1.4,8,3,STEEL),0,0,-1.5],[k.box(4,8,1.2,STEEL),-1.4,0,-3]);h.rotation.z=d*PI/180;k.put(u,h,...p,-2)}
  k.put(u,G([rb(12,6.8,1,1,SIL,.2)],[k.cyl(1.5,2,SIL),3,0]),0,-74.4,-1.2);
  put(g);k.extra('bracket',g);k.part('bracket',g,{at:[0,-4,-40],zoom:15,n:[.3,-1,-.5]})}
};
