/* 3D model shared by the Panasonic AW-UE80 and AW-UE50/UE40/UE30.
   Scale: 1 unit = 24 mm, built in millimetres. Measured from the maker's dimension drawings (cad_data/AW-UE80_cad.pdf, _UE50, _UE40, _UE30), which are drawn at real size.
   UE80: 170 x 211 x 171 mm, UE50: 160 x 192.1 x 166 mm with feet. All four share the same turning part: the tilt axis is 80.8 mm above its lower edge.
   x to the right as seen from the front, y up from the table, z towards the lens. The pan axis is x = 0, z = 0. Rear panel positions (a, b): a to the right as seen from behind, b up. */
window.PTZ80_BUILD=(M80='80',white0)=>(k,model)=>{
 const U=M80=='80',ID=U?'80':/^(\d\d)/.test(model)?model.slice(0,2):M80,white=/white/.test(model),sdi=U||ID=='50',t=PAN_TOOLS(k,white),{T,mt,BODY,PANEL,BLK,GLOSS,DEEP,SEAM,SIL,STEEL,WH,MILK,RUB,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,hdmi,rj,jack,big,lz}=t;
 const PI=Math.PI,AX=U?150:131.1,M=new T.Group;M.scale.setScalar(1/24);M.position.set(0,U?-4.4:-4,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),hyp=(r,x)=>Math.sqrt(Math.max(0,r*r-x*x)),lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),arc=(cx,cy,rx,ry,a0,a1,n=8)=>lin(a0,a1,n).map(a=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]);

 /* ================= pedestal ================= */
 const D=U?{R:85,
   prof:[[82,2.5],[84.6,2.5],[85,3],[80.6,53.5],[80.3,55],[78.9,56.4],[72.2,61],[70,63.2],[68.6,65.6],[68.1,67.6],[64.6,67.7]],join:[[79.2,56.1],[78.9,56.4],[72.2,61],[70,63.2],[68.6,65.6],[68.1,67.6],[64.6,67.7]],flare:[[79.4,56.6],[78.9,57],[72.2,61.2],[70,63.4],[68.6,65.8],[68.1,67.6],[64.6,67.7]],
   side:f=>[[85,2.5],[85,3],[mix(80.6,77.2,f),53.3],...arc(mix(78.9,73.3,f)-.2,53.3,mix(1.9,4,f),mix(3.1,3.7,Math.min(1,f*3.4)),PI/8,PI/2,6)],deck:f=>[mix(78.9,73.3,f),mix(56.4,57,Math.min(1,f*3.4))],
   O:[[85,2.5,-73],[85,3,-73.2],[77.2,53,-70.7],...arc(73.2,53.3,4,3.7,PI/8,PI/2,6).map(p=>[...p,-70.9])],I1:[[82,2.5,-74.2],[82,3,-74.3],[76.2,53,-71.6],...arc(72.8,53,3.4,3.6,PI/8,PI/2,6).map(p=>[...p,-72])],I2:[[81.2,2.6,-69.9],[81.2,3,-69.9],[75.4,49,-69.9],...arc(69.6,48.8,5.8,5.3,PI/8,PI/2,6).map(p=>[...p,-69.9])],
   zr:-71,hood:x=>-83.2+11.6*(x/73.3)**2,hx:73.2,lip:53.9,win:[50.6,20,32.3],lamp:24.2,txt:28,gap:67.7,turn:69.2}
  :{R:80,
   prof:[[78,2.5],[79.6,2.5],[80,3],[77.1,36.3],[76.8,37.4],[76.1,38.3],[70,44],[68.9,45.8],[68.2,47.6],[68.1,48.6],[64.6,48.7]],join:[[70.3,43.7],[70,44],[68.9,45.8],[68.2,47.6],[68.1,48.6],[64.6,48.7]],flare:[[70.6,45.3],[70,45.5],[68.9,46.4],[68.2,47.7],[68.1,48.6],[64.6,48.7]],
   side:f=>[[80,2.5],[80,3],[77.1,36.3],[76.8,37.4],[76.1,38.3],[70,44],[mix(70,66,Math.min(1,f*3)),mix(44,45.5,Math.min(1,f*3))]],deck:f=>[mix(70,66,Math.min(1,f*3)),mix(44,45.5,Math.min(1,f*3))],
   O:[[80,2.5,-75.8],[80,5,-75.9],[77.1,36.3,-73.4],[76.8,37.4,-73.4],[76.1,38.3,-73.4],[70,44,-73.6],[66,45.5,-73.8]],I1:[[77.6,2.5,-76.1],[77.6,5,-76.1],[74.4,36,-73.9],[74.2,36.6,-73.9],[73.8,37,-73.9],[68,42.2,-74],[65.8,43.4,-74]],I2:[[73.6,2.6,-70.3],[73.6,5,-70.3],[73.6,35,-70.3],[73.4,35.4,-70.3],[73,35.8,-70.3],[67,41.3,-70.3],[65.8,41.7,-70.3]],
   zr:-73.4,hood:x=>-78.1+4.3*(x/66)**2,hx:65.9,lip:43,win:[39.5,11,22.7],lamp:15.3,txt:18.5,gap:48.7,turn:50.3};
 const PZ=U?-69.9:-70.3;
 put(lathe(D.prof,BODY,-PI/2,PI/2));
 /* rear half of the collar: at the sides it meets the front half, towards the rear it meets the flat deck */
 put(skin(D.flare.map((p,i)=>lin(PI/2,PI*1.5,72).map(a=>{const f=Math.min(1,Math.max(0,-Math.cos(a))*68/24),q=D.join[i],R=mix(q[0],p[0],f);return [Math.sin(a)*R,mix(q[1],p[1],f),Math.cos(a)*R]})),BODY,{lim:.8}));
 put(lathe([[64.6,D.gap],[64.9,D.gap+.4],[64.4,D.turn+.2]],DEEP));
 {const st=lin(0,1,24).map(f=>D.side(f).map(([x,y])=>[x,y,D.zr*f*(y<30?(U?1.035:1.034):1)]));
  for(const s of [1,-1])put(skin(st.map(r=>r.map(([x,y,z])=>[s*x,y,z])),BODY,{lim:.86,flip:s<0}));
  const dk=lin(0,1,24).map(f=>{const [x,y]=D.deck(f);return lin(-x,x,40).map(v=>[v,y,D.zr*f])});const lip=lin(-D.hx,D.hx,40).map(x=>[x,D.deck(1)[1],D.hood(x)]);dk.push(lip);
  put(skin(dk,BODY,{lim:.9,flip:true}));put(skin([lip,lip.map(([x,y,z])=>[x,D.lip,z+.1]),lip.map(([x])=>[x*.99,D.lip,PZ])],BODY,{lim:.8,flip:true}));
  const O=D.O,fr=O.map((o,i)=>[o,D.I1[i],D.I2[i]]);for(const s of [1,-1]){put(skin(fr.map(r=>r.map(([x,y,z])=>[s*x,y,z])),BODY,{lim:.8,flip:s<0}));
   /* close the wall between the last station and the frame */
   const e=st.at(-1);put(skin([e.map(([x,y,z])=>[s*x,y,z]),O.slice(0,e.length).map(([x,y,z])=>[s*x,y,z])],BODY,{flip:s<0}))}}
 /* small key at the rear, on both parts */
 put(rb(2.2,2.4,1,.4,BODY,.2),0,D.turn+.6,-68.6);put(rb(2.2,1.6,1,.4,BODY,.2),0,D.gap-.7,-68.8);
 const rad=y=>lerp(y,[[3,D.R],D.prof[3].slice().reverse()]);
 /* dark window round the front, lamp */
 {const [ze,y0,y1]=D.win,c=(y0+y1)/2,w=(r0,h,m)=>{const a0=Math.asin(ze/hyp(1,0)/rad(c)),rows=[];for(let i=0;i<=80;i++){const a=mix(a0,PI-a0,i/80),s=Math.min(a-a0,PI-a0-a)*83,d=s<1.6?1.6-Math.sqrt(Math.max(0,1.6*1.6-(1.6-s)**2)):0;rows.push([-1,1].map(e=>{const y=c+e*(h/2-d),r=rad(y)+r0;return [Math.cos(a)*r,y,Math.sin(a)*r]}))}return skin(rows,m,{flip:true})},H=y1-y0;
  put(w(.05,H,mt(white?'#9aa0a0':'#050506')));k.part('window',put(w(.14,H-.8,GLOSS)),{at:[32,c,Math.sqrt(rad(c)**2-1024)],zoom:7});
  const onr=(o,x,y)=>{const a=Math.asin(x/D.R),r=rad(y)+.35,g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
  onr(tx('POWER',2.1),-7,D.txt);onr(tx('STANDBY',2.1),8,D.txt);k.part('lamp',onr(rb(9,2.4,.5,.5,'#2fbf5a',.1),0,D.lamp),{zoom:4.5})}
 /* ventilation slots, right-hand side as the camera sees it (UE80 only) */
 if(U){const g=new T.Group;for(let i=0;i<8;i++){const y=45.6-i*5.2;for(const [z0,z1] of [[-1.3,-22.3],[-23.7,-44.7]]){const wx=z=>-(mix(85,mix(80.6,77.2,z/D.zr),(y-3)/50.4))-.06,w=z0-z1,zc=(z0+z1)/2,o=G([rect(w,3.4,.06,white?'#4a4f50':'#050506')]);o.rotation.y=-PI/2-(wx(z0)-wx(z1))/w;k.put(g,o,wx(zc),y,zc);const b=k.box(.9,2.5,w-.6,BODY);b.rotation.z=-.5;b.rotation.y=o.rotation.y+PI/2;k.put(g,b,wx(zc)+.35,y+.7,zc)}}k.part('vent',put(g),{zoom:9,n:[-1,0,0],at:[-82,28,-23]})}
 else for(const s of [1,-1]){const o=G([k.cyl(5.35,.12,SEAM)],[k.cyl(5,.3,BODY)],[rb(1.6,3.4,.25,.3,BODY,.05),0,0]);o.rotation.x=-PI/2;o.children[2].position.set(0,0,0);put(o,s*58.5,45.5,-52);const n=rb(3.4,1.4,.3,.3,BODY,.05);n.rotation.x=-PI/2;put(n,s*58.5,45.45,-57.6)}

 /* ================= underside ================= */
 {const e=[],r=D.R-2.6;for(let i=0;i<=48;i++){const a=PI*i/48;e.push([Math.cos(a)*r,Math.sin(a)*r])}e.push([-r,PZ],[r,PZ]);const u=k.face(M,'bottom',0,2.7,0),pc=(o,z,b,d=0)=>k.put(u,o,-b,z,d);
  pc(k.ext(k.shape(e),.3,PANEL,0),0,0,-.3);
  put(skin([[D.R-.4,2.5],[r,2.5],[r,2.8]].map(([q,y])=>[...Array(49)].map((_,i)=>{const a=PI*i/48;return [Math.cos(a)*q,y,Math.sin(a)*q]})),BODY));for(const s of [1,-1])put(k.box(2.6,.5,73,BODY),s*(D.R-1.3),2.72,-36.5);
  const wells=(l,q,n)=>{for(const [z,b] of l)pc(G([k.ring(q,q*.58,.12,'#2b2d30')],[screw(n,SIL,.8)]),z,b)},hole=(z,b,q)=>pc(G([k.ring(q+.6,q,.3,STEEL)],[k.cyl(q,.05,DEEP)]),z,b);
  if(U){for(const p of [[47,50],[47,-50],[-55,55],[-55,-55]])pc(k.cyl(6.4,2.7,RUB,{top:6.1}),...p);wells([[0,-32.5],[28.2,16.3],[-28.2,16.3]],8.5,3.2);
   for(const [z,b] of [[67,37],[67,-37],[-50,77],[-50,-77]]){const q=[];for(let i=0;i<48;i++){const a=i/48*PI*2;let x=-b+Math.cos(a)*9.4,y=z+Math.sin(a)*9.4;x=Math.max(-r+.2,Math.min(r-.2,x));const h=Math.hypot(x,y);if(y>0&&h>r-.2)x*=(r-.2)/h,y*=(r-.2)/h;q.push([x,y])}k.put(u,k.ext(k.shape(q),.1,'#2b2d30',0),0,0,.01);pc(screw(2.9,SIL,.8),z,b)}
   for(const p of [[76.5,0],[-65,76],[-65,-76]])hole(...p,1.3)}
  else{for(const p of [[45,50],[45,-50],[-55,50],[-55,-50]])pc(k.cyl(6.3,2.7,RUB,{top:6}),...p);wells([[-16,60],[-16,-60],[58.5,20],[58.5,-20]],8.2,3);
   for(const p of [[0,69],[0,-69]])pc(k.ring(3.6,3.1,.12,'#3a3d40'),...p);for(const p of [[68,0],[-46.5,0]])hole(...p,1);for(const s of [1,-1]){pc(rb(2.8,2,.1,.4,DEEP,0),-37,s*74.5,.02);hole(-37,s*69,1)}}
  hole(U?39:40,0,.8);
  const trip=q=>G([k.ring(q,3.17,.35,STEEL)],[k.ring(3.17,2.75,.1,'#5d6365')],[k.cyl(2.75,.04,DEEP)]);k.part('tripod',pc(trip(U?4.4:5.2),0,0),{zoom:6});k.part('tripod',pc(trip(U?3.9:4.5),13.5,0),{zoom:6});
  for(const b of [14,-14])pc(rect(9,3,.1,DEEP),0,b);
  for(const [a0,a1] of [[127,152],[2,29],[247,270]]){const s=new T.Shape,m=x=>x*PI/180;s.absarc(0,0,35.4,m(a0),m(a1),false);s.absarc(0,0,28.4,m(a1),m(a0),true);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false,curveSegments:12}),DEEP);o.rotation.z=PI/2;k.put(u,o,0,0,.02)}
  /* well with the drop-prevention wire */
  const q=(z0,b0,z1,b1,m,d)=>pc(rect(Math.abs(b1-b0),Math.abs(z1-z0),.1,m),(z0+z1)/2,(b0+b1)/2,d);U?q(-41.3,-15.8,-69,15.6,'#0b0c0d',.02):q(-49.6,-16,-69,14,'#0b0c0d',.02);
  if(U){q(-43,-6.3,-51,6.3,STEEL,.1);pc(screw(3,SIL,.5),-47,0,.2);pc(screw(2.2,SIL,.4),-47,-10,.1)}
  const wp=l=>tube(l.map(([z,b])=>[-b,z,1.1]),.6,STEEL,.4);k.part('wire',k.put(u,G([wp([[-54.6,-12],[-55,-8],[-55.6,-1],[-55.8,1]])],[wp([[-55.8,1.6],[-52.3,7.6],[-52.8,10],[-55.6,10.8],[-58.4,10],[-58.8,7.6],[-55.8,1.6]])],[rect(2.4,5.6,1.6,STEEL),8.8,-55,.4],[rect(2.2,5,1.6,STEEL),1,-55.8,.4],[screw(3,SIL,1.2),-7.4,-55.4,.2]),0,0,.1),{zoom:6});
  /* tab with the securing hole */
  const s=k.shape(rc([[-5,0],[5,0],[5,-18,5],[-5,-18,5]],10)),h=new T.Path;h.absarc(0,-13,1.9,0,PI*2);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),STEEL);o.rotation.x=PI/2;k.part('m3',put(G([o]),57.2,3.8,-68),{at:[0,-.5,-13],zoom:6,n:[0,-.35,-1]})}

 /* ================= rear panel ================= */
 let strapEnd=[];
 {const f=k.face(M,'right',0,0,PZ),at=(o,a,b,z=0)=>k.put(f,o,a,b,z),lab=(s,a,b,h=1.9,o)=>at(tx(s,h,o),a,b,.25),w0=U?-14.2:-16,w1=U?14.6:14.2;
  const H=D.I2.map(([x,y])=>[x,y]),pan=[[w1,2.9],[w1,7],[w0,7],[w0,2.9],...H.map(([x,y])=>[-x,y]),...H.slice().reverse()].map(p=>[...p,0]);
  at(plate(pan,1,PANEL,0),0,0,-1);at(rect(w1-w0,4.4,.1,DEEP),(w0+w1)/2,4.8,-2);
  const usb=()=>G([k.frame(9.7,4,1.8,.6,.8,SIL)],[rb(8.6,3,.2,1.4,DEEP,0)],[rb(6.4,.9,.9,.3,'#26282a',.05)]);
  const dip=(n,w)=>{const g=G([k.frame(w,5,.4,.4,.7,'#8f9698')],[rb(w-.7,4.3,.2,.4,DEEP,0)]),xs=n==2?[-1.25,1.25]:[-4.9,-2.5,2.5,4.9];for(const x of xs)k.put(g,rect(1.5,3.4,.25,'#3a3d40'),x,0,.1),k.put(g,rect(1.3,1.4,.8,WH),x,-.9,.2);return g};
  const L=U?{rs:[-53,43.8],rsl:[-66.6,42],gl:[-30,42.5],gll:[-30,50.2],au:[-10,40.2],aul:[-10,45.6],sd:[-48,23.5],sdl:[-47,32.3],sv:[-27.7,23],svl:[-27.7,28],hd:[-6,22.2],hdl:[-6,15.4],se:[12.5,26.2],la:[30,25.5],lal:[30,37.7],lkl:[25,35.1],acl:[35.4,35.1],dc:[48,44],dcl:[33.5,46.5],pol:[35.3,43.6],gs:[28.5,10.4],gp:[[14.8,2.9],[14.8,13.5,1],[28.5,15.1,4],[33.2,13,4],[33.2,2.9]],gt:[-1.7,9.6],sy:[11,10.2],sl:[45,9.8],poe:[-47.5,12.3],big:[[-66,48.6],[66,48.6],[-6,31],[-68.2,8.5],[68.2,8.5]],sm:[[-23,46.5],[-41,27.5]],cl:1}
   :{rs:[51,21.5],rsl:[51,31.5],au:[67,18],aul:[66.8,23.4],sd:[-14,20.3],sdl:[-14,29],sv:[-68.5,20],svl:[-68.5,24.6],hd:[31,18.9],hdl:[31,13.5],se:[2,26.5],la:[-33,22.4],lal:[-33,35],lkl:[-38,31.6],acl:[-27.5,31.6],dc:[-51.5,22],dcl:[-54.5,37],pol:[-51.6,31.1],gs:[-45,8.8],gp:[[-49.7,2.9],[-49.7,11,4],[-45,13.4,4],[-31,11.7,1],[-31,2.9]],gt:[-60.5,8.6],sy:[-52.6,8.8],sl:[15,32],usb:[13,17.2],usl:[13,22.3],poe:[51,7.9],big:[[-47,37.5],[-12.5,37.5],[47,37.5],[31,28],[-69.5,8.5],[19.5,8.5],[69.5,8.5]],sm:sdi?[[-7,24.4]]:[],cl:-1};
  k.part('rs422',at(G([rj(16,12.2)],[rect(5.4,1.2,1.4,SIL),0,6.6]),...L.rs));lab('RS-422',...L.rsl);
  if(L.gl){k.part('gl',at(bnc(false,12.8),...L.gl));lab('G/L IN',...L.gll)}
  if(sdi){k.part('sdi3',at(bnc(false,12.8),...L.sd));lab('3G SDI OUT',...L.sdl)}
  k.part('audio',at(jack(3),...L.au),{zoom:5});lab('AUDIO IN',...L.aul);
  k.part('hdmi',at(hdmi(16,6.6),...L.hd));lab('HDMI',...L.hdl,2);
  if(L.usb){k.part('usb',at(usb(),...L.usb),{zoom:5});
   /* the USB sign: a fork */
   const g=new T.Group,ln=(p,r=.12)=>k.put(g,tube(p.map(q=>[...q,0]),r,WH,.02,12));ln([[-2.4,0],[2.6,0]]);ln([[-1.2,0],[-.3,.9],[1,.9]]);ln([[-.4,0],[.5,-.9],[1.2,-.9]]);k.put(g,k.cyl(.55,.08,WH),-2.7);k.put(g,k.cyl(.4,.08,WH),1.2,.9);k.put(g,rect(.7,.7,.08,WH),1.5,-.9);k.put(g,k.mesh(new T.ConeGeometry(.45,1,3),WH),3).rotation.z=-PI/2;at(g,...L.usl,.15)}
  k.part('sensor2',at(rb(9,9.4,.35,1,mt('#1b1416',{roughness:.12}),.1),...L.se),{zoom:5});
  k.part('lan',at(rj(17.3,14.2,1),...L.la));lab('LAN',...L.lal);lab('LINK',...L.lkl);lab('ACT',...L.acl);
  if(U){k.part('irid',at(dip(2,5.8),-62,23),{zoom:5});lab('IR  ID',-62,28)}k.part('service',at(U?dip(4,13.4):dip(2,5.8),...L.sv),{zoom:5});lab('SERVICE',...L.svl,U?1.9:1.7);
  /* DC jack with its cable clamp */
  k.part('dc',at(G([rb(12.3,13.6,1.4,.8,BLK,.3)],[k.ring(5.2,3.6,.9,'#1c1e20'),0,.4,1.2],[k.cyl(3.6,.1,DEEP),0,.4,1.41],[k.cyl(1.1,1.2,SIL,{top:.9}),0,.4,1.4]),...L.dc));if(U)lab('DC IN 12 V',...L.dcl);else{lab('DC IN',...L.dcl);lab('12 V',-53.5,34)}
  {const g=G([tube([[-3.2,0,0],[3.2,0,0]],.1,WH)]);for(const [x,s] of [[-3.4,'−'],[0,''],[3.4,'+']]){if(s){const q=k.frame(1.9,1.9,.1,.08,.18,WH);q.rotation.z=PI/4;k.put(g,q,x);k.put(g,rect(1.1,.18,.08,WH),x);if(s=='+')k.put(g,rect(.18,1.1,.08,WH),x)}else{k.put(g,k.ring(1.15,.95,.08,WH),x);k.put(g,k.cyl(.45,.08,WH),x)}}at(g,...L.pol,.1)}
  {const c=L.cl,B=mt('#101113',{roughness:.5}),g=G([rb(5.6,U?16.2:16.8,2,.6,B,.2)],[rb(3,8,2.6,.4,B,.2)],[k.box(1,5.3,58,B),0,0,31]);if(!U)g.children[0].position.x=0;for(let i=0;i<18;i++)k.put(g,k.box(.4,3.6,1.2,'#24262a'),-c*.6,0,12+i*2.2);const far=k.box(1,5.3,13,B),tip=k.box(.9,3.4,5,B);k.put(g,far,0,0,64);k.put(g,tip,0,0,72);strapEnd=[tip,far];k.put(g,rb(8,8,7,1,B,.4),c*.6,0,U?46:37.5);
   for(const z of U?[45,48.5]:[36,40]){const o=k.mesh(new T.TorusGeometry(5.4,1,10,36,PI*1.72),B);o.rotation.z=c>0?PI*.6:-PI*.32;k.put(g,o,-c*7.4,0,z+1.5)}const a=U?58.3:-62;k.part('clamp',at(g,a,U?43.8:23.4),{at:[0,0,U?48:42],zoom:7})}
  /* ground screw on its bare metal tongue */
  at(plate(L.gp,.35,mt('#d3d7d7',{metalness:.5,roughness:.45}),.05),0,0);k.part('gnd',at(G([k.cyl(4.2,.6,SIL,{seg:16})],[screw(3.6,SIL,2),0,0,.6]),...L.gs,.35),{zoom:5});if(U)lab('SIGNAL GND',...L.gt);else{lab('SIGNAL',-60.7,10.1);lab('GND',-58,7.3)}
  {const g=G([rect(.25,2.8,.06,WH),0,1.4],[rect(4.6,.25,.06,WH),0,0]);for(const x of [-1.6,.1,1.8]){const l=rect(.25,2.2,.06,WH);l.rotation.z=-.45;k.put(g,l,x-.5,-1)}at(g,...L.sy,.1)}
  at(k.frame(7.6,3.5,.5,1.4,.35,PANEL),...L.sl);at(rb(7,3,.1,1.2,DEEP,0),...L.sl,.02);
  /* warning label and its line to the RS-422 connector */
  {const [a,b]=L.poe;at(k.frame(27.2,6.4,.06,.9,.2,WH),a,b,.05);at(tx('Do not connect PoE',2),a,b+1.4,.12);at(rect(.25,U?22:3.8,.06,WH),U?-56.5:51,U?26.5:13.1,.03)}
  for(const p of L.big)at(big(),...p);for(const p of L.sm)at(G([k.ring(3,2.6,.15,'#3a3d40')],[screw(2.4,SIL,1.2)]),...p);
  if(U)at(plate([[-4,54.2],[-4,47,2.4],[4,47,2.4],[4,54.2]],.8,BODY,.1),0,0,0)}

 /* ================= turning part ================= */
 const Y=h=>AX+h,cone=h=>62-(h-4.3)*6/85.1,SX=41.6,wT=[[-35,0],[-30,.19],[-20.5,.43],[-10,.72],[0,.94],[4.3,1]];
 const front=(x,h)=>{const c=hyp(cone(h),x);if(h<=-74)return c;if(h<=-50.5){const w=(-50.5-h)/23.5,z=51+w*16.5;return Math.min(c,z-w*(cone(h)-c))}const f=hyp(cone(h),SX),w=lerp(h,wT);return f+w*(c-f)};
 {const g=new T.Group;put(g);const add=o=>(g.add(o),o);
  add(lathe([[60,-81],[67.6,-80.9],[68,-80.4]].map(([r,h])=>[r,Y(h)]),BODY));
  const hs=[-80.4,-74,-60,-50.5,-40,-30,-20,-10,0,4.3];
  for(const s of [1,-1]){/* side shells */add(skin(hs.map(h=>{const r=cone(h),a=Math.acos(SX/r);return lin(-a,a,26).map(q=>[s*Math.cos(q)*r,Y(h),Math.sin(q)*r])}),BODY,{lim:.8,flip:s<0}));
   /* rounded tops of the two arms: part of a ball */
   add(skin(lin(0,1,18).map(i=>{const x=mix(28,61.85,Math.sin(i*PI/2)),r=hyp(62,x),a=Math.asin(Math.min(1,4.3/r));return lin(a,PI-a,40).map(q=>[s*x,Y(Math.sin(q)*r),Math.cos(q)*r])}),BODY,{lim:.8,flip:s<0}))}
  /* front: a scooped panel with the opening for the lens */
  const xo=h=>h>=-34?27.6:h<=-42.7?0:17+10.6*Math.sqrt(1-((h+34)/8.7)**2);
  add(skin([-80.4,-77,-74,-72,-70,-67,-64,-61,-58,-55,-52.5,-50.5,-48,-45,-42.7].map(h=>lin(-SX,SX,56).map(x=>[x,Y(h),front(x,h)])),BODY,{lim:.72}));
  for(const s of [1,-1]){add(skin([-42.7,-42.5,-42.1,-41.4,-40.4,-39,-37.5,-36,-34,-32,-30,-26,-22,-18,-14,-10,-6,-2,1,4.3].map(h=>lin(xo(h),SX,18).map(x=>[s*x,Y(h),front(x,h)])),BODY,{lim:.9,flip:s<0}));
   /* rear panel beside the opening for the head */
   const xr=h=>h>=-10?27.6:h<=-14.2?0:24+3.6*Math.sqrt(1-((h+10)/4.2)**2);add(skin([-14.2,-14,-13.4,-12.5,-11.5,-10,-6,-2,2,4.3].map(h=>lin(xr(h),SX,18).map(x=>[s*x,Y(h),-hyp(cone(h),x)])),BODY,{lim:.9,flip:s>0}))}
  add(skin([-80.4,-60,-40,-25,-14.2].map(h=>lin(-SX,SX,48).map(x=>[x,Y(h),-hyp(cone(h),x)])),BODY,{lim:.9,flip:true}));
  /* the rear edge under the head */
  add(skin([lin(-27.6,27.6,30).map(x=>[x,Y(-14.2),-hyp(cone(-14.2),x)]),lin(-27.6,27.6,30).map(x=>[x,Y(-13),-hyp(cone(-14.2),x)+4.2])],BODY));
  /* inner sides of the arms */
  const wl=lin(asn(4.3/55.5),PI-asn(4.3/55.5),40).map(a=>[Math.cos(a)*55.5,Math.sin(a)*55.5]);wl.push([-55.4,4.3],[-56,-14.2],[-50,-44],[45,-44],[front(27.6,-42.7),-42.7]);for(const h of [-36,-30,-22,-14,-6,2])wl.push([front(27.6,h),h]);
  for(const s of [1,-1])add(fan([...wl,wl[0]].map(([z,h])=>[s*27.6,Y(h),z]),[s*27.6,Y(0),0],mt(white?'#c9cdcd':'#141518',{roughness:.7})));
  add(skin([[-50,-44],[45,-44],[front(0,-42.7),-42.7]].map(([z,h])=>[[-27.6,Y(h),z],[27.6,Y(h),z]]),DEEP));
  /* joints: the scooped panel, the side shells, the rear panel */
  const sm=l=>add(tube(l,.16,SEAM,.02,160)),fp=(x,h)=>[x,Y(h),front(x,h)+.05],bp=(x,h)=>[x,Y(h),-hyp(cone(h),x)-.05];
  for(const s of [1,-1]){sm([[28,4.2],[37,4],...arc(37.8,.2,3.8,3.8,PI*.42,0,6),[41.6,-20],[41.6,-40],[41.5,-58],...arc(28.2,-60.6,13.3,13.3,.12,-PI/2,12)].map(([x,h])=>fp(s*x,h)));sm([-59,-66,-73,-80.4].map(h=>fp(s*41.6,h)));sm([[28,4.2],[37,4],...arc(37.8,.2,3.8,3.8,PI*.42,0,6),[41.6,-20],[41.6,-50],[41.6,-80.4]].map(([x,h])=>bp(s*x,h)));
   sm([[Math.cos(.02)*62,4.3]].length?lin(-.735,.735,30).map(a=>[s*Math.cos(a)*62.05,Y(4.3),Math.sin(a)*62.05]):[]);
   /* round plug in the side */
   const o=G([k.cyl(5.4,.35,SEAM)],[k.cyl(5,.55,BODY)],[rb(3.4,1.5,.6,.3,BODY,.05),0,-5.8]);o.rotation.y=s*PI/2;k.put(g,o,s*(cone(-53)-.35),Y(-53),0);o.rotation.z=0}
  sm(lin(-28.2,28.2,40).map(x=>{const p=fp(x,-73.9);p[2]+=.08;return p}));
  /* tally lamp on the slope */
  {const o=rb(9,2.5,.6,.5,MILK,.15);o.rotation.x=-Math.atan(16.5/23.5);k.part('tally',k.put(g,o,0,Y(-69.4),front(0,-69.4)+.05),{zoom:6,n:[0,.35,1]})}
  k.part('pan',g,{at:[0,Y(-60),60],zoom:15,n:[.6,.25,1]})}
 function asn(x){return Math.asin(x)}

 /* ================= camera head ================= */
 {const H=new T.Group;put(H,0,AX,0);const Rh=x=>61-(77.4-hyp(77.4,x)),zf=(x,h)=>Math.min(hyp(Rh(x),h),57.1-(h/23.8)**2),xs=[-26.2,-26.1,-25.8,...lin(-24,24,24),25.8,26.1,26.2],rr=x=>Math.abs(x)>26.15?Rh(26)-1.6:Math.abs(x)>26?Rh(26)-.6:Rh(x),a0=Math.asin(23.9/57);
  const hd=G([skin(xs.map(x=>lin(a0,PI*2-a0,110).map(a=>{const r=rr(x);return [x,Math.sin(a)*r,Math.cos(a)*r]})),BODY,{lim:.85,flip:true})]);
  /* front face with the round opening for the lens */
  const N=96,ed=a=>{const c=Math.cos(a),s=Math.sin(a),q=Math.min(26.2/Math.abs(c||1e-9),23.85/Math.abs(s||1e-9));return [c*q,s*q]};
  hd.add(skin(lin(0,PI*2,N).map(a=>{const e=ed(a),c=[Math.cos(a)*23.8,Math.sin(a)*23.8],o=[];for(const t of [0,.25,.5,.75,1]){const x=mix(c[0],e[0],t),h=mix(c[1],e[1],t),ax=Math.min(26.2,Math.abs(x));o.push([x,h,Math.min(zf(ax,h),hyp(rr(ax),h))])}return o}),BODY,{lim:.8,flip:true}));
  for(const s of [1,-1])hd.add(fan(lin(0,PI*2,96).map(a=>{const r=Rh(26)-1.6,z=Math.cos(a)*r,h=Math.sin(a)*r;return [s*26.2,h,Math.min(z,55.6)]}),[s*26.2,0,0],BODY));
  const js=l=>hd.add(tube(l,.13,SEAM,.02,60));for(const h of [20,-20])for(const s of [1,-1])js(lin(13.5,25.8,6).map(x=>[s*x,h,zf(x,h)+.05]));for(const h of [20,2,-2])js(lin(-25.8,25.8,20).map(x=>[x,h,-hyp(Rh(x),h)-.05]));for(const h of [2,-2])for(const s of [1,-1])js([[s*24.1,h,zf(24.1,h)+.05],[s*25.9,h,zf(25.9,h)+.05]]);
  H.add(hd);k.part('head',hd,{at:[0,45,-35],zoom:12,n:[.4,.8,-.5]});
  /* stepped lens surround, the glass */
  const fr=new T.Group,st=[[24,56],[24,57.1],[23,57.2]];for(let i=0;i<8;i++){const r=22.9-i*.72;st.push([r,57-i*.75],[r-.5,56.8-i*.75])}st.push([17.3,50.5],[16.9,50.3],[16.8,46]);fr.add(lz(st,mt('#141518',{roughness:.38})));
  const cap=(r,a,m,z)=>{const g=k.mesh(new T.SphereGeometry(r,48,24,0,PI*2,0,a),m);g.geometry.rotateX(PI/2);return k.put(fr,g,0,0,z)};
  cap(32,.553,mt('#0d1a1c',{roughness:.03,metalness:.55,transparent:true,opacity:.55}),19.5);fr.add(lz([[16.8,46],[15.6,42],[15.4,35],[12,34],[11.8,31]],mt('#101214',{roughness:.3})));k.put(fr,k.cyl(16.8,.2,DEEP),0,0,28);cap(24,.53,mt('#1f5a49',{roughness:.05,metalness:.75}),12.4);k.put(fr,k.ring(12.1,11.2,.5,'#7a6630'),0,0,34);
  H.add(fr);k.part('lens',fr,{at:[0,0,56],zoom:8,az:-.3})}

 /* ================= bracket, supplied accessory ================= */
 {const g=new T.Group,u=k.face(g,'bottom',0,U?0:0,0),q=(x,y,r=0)=>[x,y,r],e=[];for(const a of lin(0,PI,40))e.push(q(Math.cos(a)*78,Math.sin(a)*78));
  e.push(q(-77.4,-15),q(-75,-40),q(-70.6,-65,2),q(-6.6,-65,4),q(-6.6,-78),q(-4.4,-81),q(-4.4,-89.2,4.4),q(4.6,-89.2,4.4),q(4.6,-78),q(7.6,-78,1),q(7.6,-65,4),q(52.3,-65,2),q(52.3,-86,5),q(62.3,-86,5),q(62.3,-65,2),q(70.6,-65,2),q(75,-40),q(77.4,-15));
  const s=k.shape(rc(e,8)),rd=(x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,PI*2);s.holes.push(p)};for(const x of [-41.75,41.75])for(const y of [-23,23])rd(x,y,2.25);rd(57.2,-81,1.5);s.holes.push(new T.Path(rc([[-1.5,-80,1.4],[1.5,-80,1.4],[1.5,-86.3,1.4],[-1.5,-86.3,1.4]]).map(p=>new T.Vector2(...p))));
  k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:20}),STEEL),0,0,0);
  /* raised three-armed carrier with the hooks */
  const pol=(d,r)=>[Math.cos(d*PI/180)*r,Math.sin(d*PI/180)*r],car=[];for(const m of [60,-60,180]){for(let i=0;i<=8;i++)car.push(pol(m+19-i*4.75,50));for(let i=0;i<=8;i++)car.push(pol(m-32-i*7,40))}
  k.put(u,k.ext(k.shape(car.reverse()),1.6,mt('#b6bbbd',{metalness:.8,roughness:.4}),.3),0,0,-3.4);
  k.put(u,G([k.ring(25.4,23.4,1,STEEL)],[rb(36,34,1,4,'#8f9698',.2),0,0,-.4],[rb(20,12,1.2,.8,SIL,.2),0,0,-.8]),0,0,-4.2);for(const x of [-13,13])for(const y of [-11,11])k.put(u,G([k.cyl(3,.8,SIL)],[k.cyl(1.4,.9,DEEP)]),x,y,-5);
  for(const d of [57,-61,180]){const p=pol(d,34),h=G([k.box(1.4,9,6,STEEL),0,0,-3],[k.box(4,9,1.4,STEEL),-1.4,0,-5.6]);h.rotation.z=d*PI/180;k.put(u,h,...p,-3.4)}
  k.put(u,G([rb(12,6.8,1,1,SIL,.2)],[k.cyl(1.5,2,SIL),3,0]),0,-74.4,-1.2);
  put(g);k.extra('bracket',g);k.part('bracket',g,{at:[0,-2,-40],zoom:15,n:[.3,-1,-.5]})}
};
