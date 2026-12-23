/* Panasonic AW-UE100, 3D model.
   Scale: 1 unit = 24 mm. Everything is built in millimetres inside one group that is scaled by 1/24.
   Overall 169.2 x 204.6 x 167.9 mm, as on the maker's dimension drawing (AW-UE100_cad.pdf).
   The numbers in pairs are positions measured on that drawing, turned into millimetres here:
     FX FY front   SZ SY side   (5.9055 px per mm)   B underside   R rear panel (11.4)   A attachment plate (4.7244)   C cable cover, from above (3.937)
   x to the right as seen from the front, y up from the feet, z towards the lens. The pan axis is x = 0, z = 0. */
window.UE100_BUILD=(k,model)=>{
 const white=model=='white',t=PAN_TOOLS(k,white),{T,mt,BODY,PANEL,BLK,GLOSS,DEEP,SEAM,SIL,NI,STEEL,GOLD,WH,MILK,RUB,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,hdmi,rj,jack,big,arcTx,lz}=t;
 const P=5.9055,PI=Math.PI,FX=u=>(u-521.5)/P,FY=v=>(1239-v)/P,SZ=u=>(538.5-u)/P;
 const B=(u,v)=>[-(v-538)/P,(538.5-u)/P],R=(u,v)=>[(u-985)/11.4,2.5+(704-v)/11.4],A=(u,v)=>[(u-400.5)/4.7244,(389-v)/4.7244];
 const M=new T.Group;M.scale.setScalar(1/24);M.position.set(0,-4.3,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),hyp=(r,x)=>Math.sqrt(Math.max(0,r*r-x*x));

 let strapEnd=[];
 /* ================= pedestal ================= */
 const rad=y=>84.6-(y-3.2)*.0694,zr=y=>-74.3+(y-3)*.0545;
 put(lathe([[84,2.5],[84.6,3.2],[rad(58.8),58.8],[80.2,59.4],[75.6,59.4]],BODY,-PI/2,PI/2));
 /* the rim round the turning part, at the rear */
 put(lathe([[79.9,56.8],[80.6,57.4],[80.6,58.8],[80.2,59.4],[75.6,59.4]],BODY,PI/2,PI*1.5));
 const hoodZ=x=>-83.2+11.6*(x/78)**2;
 /* side walls with a rounded shoulder, flat top and hood */
 {const st=[];for(let i=0;i<=18;i++){const f=i/18,z0=-73*f,e=Math.min(1,f*2),s=1-(1-e)**1.6,xt=mix(80.7,mix(72.3,69.6,Math.max(0,f*2-1)),s),yt=mix(57.6,57.2,s),row=[];
   for(const y of [2.5,3.2,20,35,46,49.6])row.push([y<3?84:rad(y),y,Math.max(zr(y),z0)]);const xw=rad(49.6);
   for(let j=1;j<=8;j++){const a=j/8*PI/2,x=xt+(xw-xt)*Math.cos(a),y=49.6+(yt-49.6)*Math.sin(a);row.push([x,y,Math.max(-71.6-(1-Math.cos(a))*.0,z0)])}st.push(row)}
  for(const s of [1,-1]){const f=p=>[s*p[0],p[1],p[2]];put(skin(st.map(r=>r.map(f)),BODY,{lim:.86,flip:s<0}))}
  /* flat top, out to the curved lip */
  const lip=[],mid=[];for(let i=0;i<=40;i++){const x=mix(-69.6,69.6,i/40);mid.push([x,57.2,-Math.min(71.6,hyp(78,x))]);lip.push([x,57.2,hoodZ(x)])}
  put(skin([mid.map(([x,y])=>[x,y,-Math.min(20,hyp(79,x))]),mid,lip],BODY,{flip:true}));
  put(skin([lip,lip.map(([x,y,z])=>[x,54,z]),lip.map(([x,y,z])=>[x*.98,54,-70])],BODY,{lim:.8,flip:true}));
  /* frame round the connector panel */
  const half=[];for(const y of [2.6,12,24,36,44,49.6])half.push([[rad(y),y,zr(y)],[mix(81.8,75.6,(y-2.6)/47),y,zr(y)],[mix(81,74.9,(y-2.6)/47),y,-69]]);
  for(let j=1;j<=8;j++){const a=j/8*PI/2;half.push([[69.6+(81.4-69.6)*Math.cos(a),49.6+7.6*Math.sin(a),-71.6],[68.4+7*Math.cos(a),49.4+4.6*Math.sin(a),-71.6],[69.4+5.4*Math.cos(a),49.2+4.7*Math.sin(a),-69]])}
  for(const s of [1,-1])put(skin(half.map(r=>r.map(([x,y,z])=>[s*x,y,z])),BODY,{lim:.8,flip:s<0}));
  /* wings: the short bevelled ends of the hood */
  for(const s of [1,-1]){const o=[[69.6,57.2,-71.6],[76.5,54.6,-71.9],[80.4,51,-72.2]],i=[[69.6,57.2,hoodZ(69.6)],[72.5,56.4,hoodZ(72.5)],[76,54,hoodZ(76)]];put(skin([o.map(([x,y,z])=>[s*x,y,z]),i.map(([x,y,z])=>[s*x,y,z])],BODY,{flip:s>0}))}}
 /* dark gap under the turning part */
 put(lathe([[75.6,58],[75.6,62]],DEEP));
 for(const a of [.62,-.62,PI-.62,PI+.62]){const b=k.box(3,1.5,1.2,BLK);b.rotation.y=a;put(b,Math.sin(a)*76,60.2,Math.cos(a)*76)}
 /* ventilation slots in the right-hand side wall (the left as seen from the front) */
 {const g=new T.Group;for(let i=0;i<8;i++){const y=47-i*5.2,x=-rad(y)-.05;for(const [z0,z1] of [[-2,-22.6],[-24.2,-44.8]]){const w=z0-z1,o=G([rect(w,3.3,.06,white?'#4a4f50':'#050506')]);o.rotation.y=-PI/2;k.put(g,o,x,y,(z0+z1)/2);const b=k.box(.9,2.5,w-.6,BODY);b.rotation.z=-.5;k.put(g,b,x+.35,y+.7,(z0+z1)/2)}}k.part('vent',put(g),{zoom:9,n:[-1,0,0],at:[-84,29,-23]})}
 /* dark window round the front, lamp */
 {const w=(r0,h,m)=>{const a0=mix(0,1,37.2/180)*PI,rows=[];for(let i=0;i<=72;i++){const a=mix(a0,PI-a0,i/72),s=Math.min(a-a0,PI-a0-a)*83,d=s<1.6?1.6-Math.sqrt(Math.max(0,1.6*1.6-(1.6-s)**2)):0;rows.push([-1,1].map(e=>{const y=26+e*(h/2-d),r=rad(y)+r0;return [Math.cos(a)*r,y,Math.sin(a)*r]}))}return skin(rows,m,{flip:true})};
  put(w(.05,13,mt(white?'#9aa0a0':'#050506')));k.part('window',put(w(.14,12.1,GLOSS)),{at:[30,26,78],zoom:7});
  const onr=(o,x,y)=>{const a=Math.asin(x/83),r=rad(y)+.35,g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
  onr(tx('POWER',2.2),-7.2,27.9);onr(tx('STANDBY',2.2),8.3,27.9);k.part('lamp',onr(rb(9,2.7,.5,.5,'#2fbf5a',.1),0,24.2),{zoom:4.5})}

 /* ================= underside ================= */
 {const D=[];for(let i=0;i<=48;i++){const a=PI*i/48;D.push([Math.cos(a)*82,Math.sin(a)*82])}D.push([-82,-69],[82,-69]);const u=k.face(M,'bottom',0,2.7,0),pc=(o,p,z=0)=>k.put(u,o,...p,z);
  pc(k.ext(k.shape(D),.3,PANEL,0),[0,0],-.3);
  put(skin([[84,2.5],[82,2.5],[82,2.8]].map(([r,y])=>[...Array(49)].map((_,i)=>{const a=PI*i/48;return [Math.cos(a)*r,y,Math.sin(a)*r]})),BODY));for(const s of [1,-1])put(k.box(2.2,.5,73,BODY),s*83,2.7,-36.5);
  for(const p of [[261,243],[261,833],[863,213],[863,863]])pc(G([k.cyl(6.4,2.7,RUB,{top:6.1})]),B(...p));
  for(const p of [[87,538],[922,90],[922,987]])pc(G([k.ring(1.9,1.25,.35,STEEL)],[k.cyl(1.25,.05,DEEP)]),B(...p));
  for(const p of [[143,320],[143,757],[834,84],[834,993]]){const c=B(...p),e=[];for(let i=0;i<48;i++){const a=i/48*PI*2;let x=c[0]+Math.cos(a)*9.4,y=c[1]+Math.sin(a)*9.4;x=Math.max(-81.8,Math.min(81.8,x));const q=Math.hypot(x,y);if(y>0&&q>81.8)x*=81.8/q,y*=81.8/q;e.push([x,y])}pc(k.ext(k.shape(e),.1,'#2b2d30',0),[0,0],.01);pc(G([screw(2.9,SIL,.8)]),c)}
  for(const p of [[539,346],[372,634],[705,634]])pc(G([k.ring(8.4,5,.12,'#2b2d30')],[screw(3.2,SIL,.8)]),B(...p));
  k.part('tripod',pc(G([k.ring(4.3,3.17,.35,STEEL)],[k.ring(3.17,2.75,.1,'#5d6365')],[k.cyl(2.75,.04,DEEP)]),B(539,538)),{zoom:6});k.part('tripod',pc(G([k.ring(3.9,3.17,.35,STEEL)],[k.ring(3.17,2.75,.1,'#5d6365')],[k.cyl(2.75,.04,DEEP)]),B(459,538)),{zoom:6});
  pc(k.cyl(1.1,.1,DEEP),B(308,538));for(const v of [456,621])pc(rect(9,3,.1,DEEP),B(538,v));
  /* curved pockets for the hooks of the bracket */
  for(const [a0,a1] of [[127,152],[2,29],[247,270]]){const s=new T.Shape,m=x=>x*PI/180;s.absarc(0,0,35.4,m(a0),m(a1),false);s.absarc(0,0,28.4,m(a1),m(a0),true);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false,curveSegments:12}),DEEP);o.rotation.z=PI/2;pc(o,[0,0],.02)}
  /* well with the drop-prevention wire */
  const q=(a,b,c,d,m,z)=>{const [x0,y0]=B(a,b),[x1,y1]=B(c,d);pc(rect(Math.abs(x1-x0),Math.abs(y1-y0),.1,m),[(x0+x1)/2,(y0+y1)/2],z)};q(782,444,944,631,'#0b0c0d',.02);q(792,500,840,575,STEEL,.1);
  pc(screw(3,SIL,.5),B(816,538),.2);pc(screw(2.2,SIL,.4),B(816,480),.1);
  const w=G([tube([[...B(866,586),1.1],[...B(868,555),1.1],[...B(869,500),1.1],[...B(866,470),1.1]],.6,STEEL)],[tube([[...B(866,596),1.1],[...B(846,590),1.1],[...B(862,556),1.1],[...B(882,556),1.1],[...B(886,590),1.1],[...B(866,596),1.1]],.6,STEEL,.5)],[rect(3,6,1.6,STEEL),...B(868,533),.4],[rect(3,6,1.6,STEEL),...B(867,482),.4],[screw(3,SIL,1.2),...B(866,582),.2]);k.part('wire',pc(w,[0,0],.1),{zoom:6})}

 /* ================= rear panel ================= */
 {const f=k.face(M,'right',0,0,-69),at=(o,u,v,z=0)=>k.put(f,o,...R(u,v),z),lab=(s,u,v,h=1.95,o)=>at(tx(s,h,o),u,v,.25),Q=(u,v,r=0)=>[...R(u,v),r];
  k.put(f,plate([Q(60,699),Q(818,699),Q(818,652,1),Q(1148,652,1),Q(1148,699),Q(1909,699),Q(1842,165,5),Q(1780,117,5),Q(190,117,5),Q(130,165,5)],1,PANEL,0),0,0,-1);
  k.put(f,rect(29,3.4,.1,DEEP),...R(983,678),-2);
  k.part('rs422',at(G([rj(16,12.2)],[rect(5.4,1.2,1.4,SIL),0,6.6]),380,234));lab('RS-422',223,253);
  k.part('gl',at(bnc(false,14.4),643,245));lab('G/L IN',643,158);k.part('sdi3',at(bnc(false,14.4),437,462));lab('3G SDI OUT',437,365);k.part('sdi12',at(bnc(true,14.4),643,462));lab('12G SDI OUT',643,365);
  k.part('audio',at(jack(3),870,271),{zoom:5});lab('AUDIO IN',870,210);
  k.part('hdmi',at(hdmi(16,6.6),916,480));lab('HDMI',930,556,2);
  k.part('sensor2',at(rb(9,9.5,.35,1,mt('#1b1416',{roughness:.12}),.1),1127,431),{zoom:5});
  k.part('lan',at(rj(17.5,14.3,1),1326,440));lab('LAN',1326,300);lab('LINK',1269,331);lab('ACT',1388,331);
  const dip=(n,w)=>{const g=G([k.frame(w,5,.4,.4,.7,'#8f9698')],[rb(w-.7,4.3,.2,.4,DEEP,0)]);const xs=n==2?[-1.2,1.2]:[-4.9,-2.5,2.5,4.9];for(const x of xs)k.put(g,rect(1.5,3.4,.25,'#3a3d40'),x,0,.1),k.put(g,rect(1.3,1.4,.8,WH),x,-.9,.2);return g};
  k.part('irid',at(dip(2,6),277,468),{zoom:5});lab('IR  ID',277,412);k.part('service',at(dip(4,13.5),1580,468),{zoom:5});lab('SERVICE',1580,412);
  /* DC jack with its cable clamp */
  k.part('dc',at(G([rb(12.4,13.6,1.4,.8,BLK,.3)],[k.ring(5.6,4.4,.9,'#1c1e20'),0,0,1.2],[k.cyl(4.4,.1,DEEP),0,0,1.41],[k.cyl(1.1,1.2,SIL,{top:.9}),0,0,1.4]),1531,228));lab('DC IN 12 V',1366,199);
  {const g=G([tube([[-3.2,0,0],[3.2,0,0]],.1,WH)]);for(const [x,s] of [[-3.8,'−'],[0,''],[3.8,'+']]){k.put(g,k.ring(1.25,1.02,.08,WH),x);if(s=='−'||s=='+')k.put(g,rect(1.3,.2,.08,WH),x);if(s=='+')k.put(g,rect(.2,1.3,.08,WH),x);if(!s)k.put(g,k.cyl(.45,.08,WH),x)}at(g,1387,233,.1)}
  {const g=G([rb(5.6,16.2,1.6,.6,BLK,.2)],[rb(3,8,2.4,.4,BLK,.2)],[k.box(2.2,5.3,52,BLK),0,0,28]);for(let i=0;i<19;i++)k.put(g,k.box(.5,3.6,1.2,'#24262a'),-1.2,0,12+i*2.2);const far=k.box(2.2,5.3,20,BLK);k.put(g,far,0,0,64);const tip=k.box(1.8,3.4,5,BLK);k.put(g,tip,0,0,75.5);strapEnd=[tip,far];k.put(g,rb(9,9,7.4,1,BLK,.4),1.2,0,41);const c=k.mesh(new T.TorusGeometry(5.4,1.1,10,36,PI*1.72),BLK);c.rotation.z=PI*.6;k.put(g,c,-7,-1.3,44);const c2=c.clone();k.put(g,c2,-7,-1.3,46.6);k.part('clamp',at(g,1648,228),{at:[0,0,45],zoom:7})}
  /* ground screw on its bare metal tongue */
  k.put(f,plate([Q(1150,699),Q(1150,577,1),Q(1300,557,4),Q(1362,575,4),Q(1364,699)],.35,mt('#d3d7d7',{metalness:.5,roughness:.45}),.05),0,0,0);k.part('gnd',at(G([k.cyl(4.4,.6,SIL,{seg:16})],[screw(3.8,SIL,2.2),0,0,.6]),1309,612,.35),{zoom:5});lab('SIGNAL GND',968,622);
  {const g=G([rect(.3,3.4,.06,WH),0,1.4],[rect(4.6,.3,.06,WH),0,-.3]);for(const x of [-1.9,0,1.9]){const l=rect(.3,2.2,.06,WH);l.rotation.z=-.45;k.put(g,l,x-.5,-1.3)}at(g,1106,607,.1)}
  at(rb(7.7,3.5,.1,1.4,DEEP,0),1497,618,.02);
  for(const [u,s] of [[160,-1],[1808,1]]){at(G([k.cyl(5.6,.3,mt('#d3d7d7',{metalness:.5,roughness:.45}))],[k.cyl(1.5,.32,DEEP)]),u,390);at(rect(3.6,4.4,.3,mt('#d3d7d7',{metalness:.5,roughness:.45})),u+s*48,432)}
  for(const [u,v] of [[232,177],[1737,177],[916,376],[207,633],[1761,633]])at(big(),u,v);for(const [u,v] of [[721,200],[516,417],[721,417]])at(screw(2.6,SIL,1.2),u,v);
  for(const u of [554,1414])at(G([rb(11.2,1.4,2,.3,mt('#d9dcda'),.1),0,1],[rb(5.6,2.2,2,.6,mt('#d9dcda'),.1),0,-.6]),u,118);
  /* tab with the securing hole */
  const s=k.shape(rc([[-5,0],[5,0],[5,-18.4,5],[-5,-18.4,5]],10)),h=new T.Path;h.absarc(0,-13.2,1.9,0,PI*2);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),STEEL);o.rotation.x=PI/2;k.part('m3',put(G([o]),57.2,3.8,-67.6),{at:[0,-.5,-13],zoom:6,n:[0,-.35,-1]})}

 /* ================= turning part: base ring and two arms in one piece ================= */
 const cone=y=>80.5-(y-60.9)*.0711,cy=161;
 {const g=new T.Group;put(g);
  g.add(lathe([[76,60.9],[80.5,60.9],[cone(70.9),70.9],[67.2,87.6],[66.6,87.9],[0,87.9]],BODY));
  const deg=PI/180,CB=[[60.9,90],[70.9,66.7],[73.5,57.6],[77.7,50],[83,46],[88.7,42.6],[96,39.6],[103.6,38]],phi=y=>lerp(y,CB)*deg,on=(y,a)=>{const r=cone(y);return [-Math.cos(a)*r,y,Math.sin(a)*r]};
  const wI=y=>lerp(y,[[87.9,61.5],[89.6,57.8],[93,54],[98.9,50.5],[105.3,47.8],[167.8,35.6]]),wC=y=>lerp(y,[[103.6,47.6],[105.3,47.2],[167.8,34.4]]),wM=y=>lerp(y,[[103.6,38.4],[167.8,26.5]]),xM=(y,z)=>-hyp(cone(y),z);
  /* inner edge, second edge, third edge */
  const cr=(l,n)=>{const c=new T.CatmullRomCurve3(l.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal'),o=[],m=l.length-1;for(let i=0;i<=m*n;i++){const v=c.getPoint(i/(m*n));o.push([v.x,v.y])}return o};
  const I=cr([[-26.5,87.9],[-34.1,89.6],[-39.2,93],[-42.6,98.9],[-43.4,105.3]],5).map(([x,y])=>[x,y,wI(y)]).concat([[-43.4,107,wI(107)]]),cy0=cr([[0,70.9],[1,73.5],[2,77.7],[3,88.7],[4,103.6]],5).map(p=>p[1]),low=cy0.map(y=>on(y,phi(y))).concat([[-61.2,106.9,46.9]]);
  const up=[];for(const y of [106.9,125,145,167.8])up.push([[mix(-43.4,-43.9,(y-107)/60.8),y,wI(y)],[-61.2,y,wC(y)],[xM(y,wM(y)),y,wM(y)]]);up[0][2]=on(103.6,Math.atan2(38.4,67.3));
  for(let i=1;i<=18;i++){const a=mix(10.8,90,i/18)*deg,e=i/18;up.push([[-43.9,cy+Math.sin(a)*36.4,Math.cos(a)*36.4],[-61.2,cy+Math.sin(a)*35.3,Math.cos(a)*35.3],[mix(-68.1,-69.4,e),cy+Math.sin(a)*mix(27.5,29,e),Math.cos(a)*mix(27.5,29,e)]])}
  const arm=new T.Group,mz=([x,y,z])=>[x,y,-z],bothZ=(rows,o={})=>{arm.add(skin(rows,BODY,o));arm.add(skin(rows.map(r=>r.map(mz)),BODY,{...o,flip:!o.flip}))};
  bothZ(I.map((p,i)=>[p,low[i]]),{lim:.86});bothZ(up.map(r=>[r[0],r[1]]),{lim:.93});bothZ(up.map(r=>[r[1],r[2]]),{lim:.93});
  bothZ([[on(103.6,38*deg),[-61.2,106.9,46.9]],[on(103.6,38*deg),up[0][2]]]);
  /* outer skin follows a cone round the pan axis */
  const K=14,ys=cy0;bothZ(ys.map(y=>[...Array(K+1)].map((_,i)=>on(y,phi(y)*i/K))),{lim:.8,flip:true});
  bothZ([103.6,115,125,135,145,155,167.8].map(y=>{const a=Math.atan2(wM(y),-xM(y,wM(y)));return [...Array(K+1)].map((_,i)=>on(y,a*i/K))}),{lim:.8,flip:true});
  /* rounded top of the arm */
  const cap=up.slice(3).map(r=>r[2]),O=on(167.8,0);bothZ(cap.map(p=>[...Array(9)].map((_,j)=>{const s=j/8,z=p[2]*(1-s),y=mix(p[1],167.8,s),base=mix(p[0],O[0],1-(1-s)**2),e=(p[1]-167.8)/22.2;return [mix(-hyp(cone(167.8),z),base,Math.max(0,Math.min(1,e))),y,z]})),{lim:.8});
  /* inner side */
  const ins=[...I,...up.slice(1).map(r=>r[0])];arm.add(skin(ins.map(([x,y,z])=>[-1,-.5,0,.5,1].map(s=>[x,y,-s*z])),BODY,{lim:.9}));
  arm.add((()=>{const c=k.cyl(27,1.4,DEEP);c.rotation.y=PI/2;c.position.set(-44.2,cy,0);return c})());
  g.add(arm);const a2=arm.clone();a2.scale.x=-1;g.add(a2);
  /* seam of the front cover and centre seam at the rear, laid on the surface */
  k.scene.updateMatrixWorld(true);const ray=new T.Raycaster,hit=(x,y,s)=>{const o=M.localToWorld(new T.Vector3(x,y,s*150)),d=M.localToWorld(new T.Vector3(x,y,0)).sub(o).normalize();ray.set(o,d);const h=ray.intersectObject(g,true)[0];return h?M.worldToLocal(h.point.clone()).z+s*.05:s*50};
  const line=(l,s)=>{const pts=[];for(let i=0;i<l.length-1;i++)for(let j=0;j<4;j++)pts.push([mix(l[i][0],l[i+1][0],j/4),mix(l[i][1],l[i+1][1],j/4)]);pts.push(l.at(-1));return tube(pts.map(([x,y])=>[x,y,hit(x,y,s)]),.18,SEAM,.02)};
  const L=[[216.5,877],[219,780],[256,688],[246,665],[238,630],[236,594],[261,591]].map(([u,v])=>[FX(u),FY(v)]);const sm=[line(L,1),line(L.map(([x,y])=>[-x,y]),1),line([[0,61.2],[0,70.7]],-1),line([[0,71.2],[0,87.6]],-1)];sm.forEach(o=>g.add(o));
  /* round plug on the floor, behind the head */
  {const o=G([k.cyl(5.5,.15,SEAM)],[k.cyl(5.1,.4,BODY)]);o.rotation.x=-PI/2;k.put(g,o,0,87.9,-60.4)}
  k.part('pan',g,{at:[0,78,72],zoom:15,n:[0,.3,1]})}

 /* ================= camera head ================= */
 {const H=new T.Group;put(H,0,cy,0);const n=72,ring=(rx,ry,z)=>[...Array(n)].map((_,i)=>{const a=i/n*PI*2;return [Math.cos(a)*rx,Math.sin(a)*ry,z]});
  const rows=[[41.6,47.4],[42.1,47],[42.7,30],[43.2,10],[43.3,0],[43.2,-10],[42.8,-30],[42.2,-50],[41.4,-51.8]].map(([r,z])=>ring(r,r,z));rows.push(ring(32.6,33.6,-56.3),ring(31.4,32.6,-56.9));for(let j=1;j<=6;j++){const q=1-j/6;rows.push(ring(31.4*q+.01,32.6*q+.01,-57-2*(1-q*q)))}
  const head=G([skin(rows,BODY,{ring:true,lim:.9,flip:true})]);const hub=k.cyl(36.5,85.4,BODY,{seg:96});hub.rotation.y=PI/2;hub.position.x=-42.7;head.add(hub);
  /* seam halfway up the sides and across the back */
  head.add(tube([[42.75,0,46],[43.35,0,10],[43.35,0,-10],[42.3,0,-50],[41.4,0,-52],[32.6,0,-56.4],[25,0,-57.8],[12,0,-58.8],[0,0,-59.05],[-12,0,-58.8],[-25,0,-57.8],[-32.6,0,-56.4],[-41.4,0,-52],[-42.3,0,-50],[-43.35,0,-10],[-43.35,0,10],[-42.75,0,46]],.18,SEAM,.02,200));
  H.add(head);k.part('head',head,{at:[0,30,-20],zoom:12,n:[.8,.35,.7]});
  const fr=new T.Group;fr.add(lz([[41,46.9],[41,47.8]],DEEP),lz([[41.4,47.6],[42,47.8],[41.8,50.6],[41.4,51],[36.7,54.8],[36,54.9],[34.6,54.6],[34.4,53.8]],BODY),lz([[34.4,54],[29.5,54],[29.3,53.5],[28.4,53.4],[20.2,49.5]],BLK));
  const st=[];for(let i=0;i<6;i++){const r=20.1-i*.55;st.push([r,49.5-i*.9],[r-.45,49.3-i*.9])}st.push([16.8,44]);fr.add(lz(st,mt('#17181b',{roughness:.3})));
  arcTx(fr,'UHD/FHD',32,90,2.1,54.15);arcTx(fr,'24× OPTICAL ZOOM',32,-26,2,54.15);arcTx(fr,'f=4.12-98.9mm 1:1.8-4.0',32,-154,2,54.15);
  k.put(fr,G([k.ring(1.9,1.3,.4,'#2c2e31')],[k.cyl(1.3,.1,DEEP)]),0,-26.2,52.4);k.put(fr,k.cyl(.8,.1,'#3a3d40'),0,-29.9,53.9);
  const cap=(r,a,m,z)=>{const g=k.mesh(new T.SphereGeometry(r,48,24,0,PI*2,0,a),m);g.geometry.rotateX(PI/2);return k.put(fr,g,0,0,z)};
  cap(32,.553,mt('#0d1a1c',{roughness:.03,metalness:.55,transparent:true,opacity:.55}),16.6);fr.add(lz([[16.8,44],[15.6,40],[15.4,33],[12,32],[11.8,29]],mt('#101214',{roughness:.3})));k.put(fr,k.cyl(16.8,.2,DEEP),0,0,26);cap(24,.53,mt('#1f5a49',{roughness:.05,metalness:.75}),10.4);k.put(fr,k.ring(12.1,11.2,.5,'#7a6630'),0,0,32);
  H.add(fr);k.part('lens',fr,{at:[0,0,54],zoom:8,az:-.35});
  /* tally lamp */
  {const s=new T.Shape,a=7*PI/180;s.absarc(0,0,43.7,PI/2+a*.86,PI/2-a*.86,true);s.absarc(0,0,38.8,PI/2-a,PI/2+a,false);const o=k.ext(s,4.7,MILK,.5);k.part('tally',k.put(H,o,0,0,46.6),{zoom:6,n:[0,.5,1]})}}

 /* ================= bracket, supplied accessory ================= */
 {const g=new T.Group,u=k.face(g,'bottom',0,-2,0),c=(p,o,z=0)=>k.put(u,o,...A(...p),z),q=(x,y,r=0)=>[...A(x,y),r/4.72],out=[];
  for(let i=0;i<=40;i++){const a=PI*i/40;out.push([Math.cos(a)*78,Math.sin(a)*78])}
  out.push(q(40,500),q(52,600),q(66,696,10),q(370,696,16),q(370,760),q(379,775),q(379,811,20),q(421,811,20),q(421,758),q(436,758),q(436,696,16),q(647,696,10),q(647,796,23),q(694,796,23),q(694,696,8),q(735,696,10),q(749,600),q(761,500));
  const s=k.shape(rc(out,8)),hole=l=>s.holes.push(new T.Path(rc(l).map(p=>new T.Vector2(...p)))),round=(x,y,r)=>{const p=new T.Path;p.absarc(...A(x,y),r,0,PI*2);s.holes.push(p)};
  for(const [x,y] of [[203,281],[598,281],[203,498],[598,498]])round(x,y,2.25);round(671,772,1.5);
  k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:20}),STEEL),0,0,0);
  /* raised three-armed carrier with the hooks */
  const car=[],pol=(d,r)=>[Math.cos(d*PI/180)*r,Math.sin(d*PI/180)*r];for(const m of [60,-60,180]){for(let i=0;i<=8;i++)car.push(pol(m+20-i*5,49.5));for(let i=0;i<=8;i++)car.push(pol(m-32-i*7,36))}
  k.put(u,k.ext(k.shape(car.reverse()),1.6,mt('#b6bbbd',{metalness:.8,roughness:.4}),.3),0,0,-3.4);
  k.put(u,G([k.ring(25.4,23.4,1,STEEL)],[rb(36,34,1,4,'#8f9698',.2),0,0,-.4],[rb(20,12,1.2,.8,SIL,.2),0,0,-.8]),0,0,-4.2);for(const p of [[339,338],[462,338],[339,442],[462,442]])c(p,G([k.cyl(3,.8,SIL)],[k.cyl(1.4,.9,DEEP)]),-5);
  for(const d of [57,-61,180]){const p=pol(d,34),h=G([k.box(1.4,9,6,STEEL),0,0,-3],[k.box(4,9,1.4,STEEL),-1.4,0,-5.6]);h.rotation.z=d*PI/180;k.put(u,h,...p,-3.4)}
  c([400,740],G([rb(12,6.4,1,1,SIL,.2)],[k.cyl(1.2,2,SIL),3,0]),-1.2);
  put(g);k.extra('bracket',g);k.part('bracket',g,{at:[0,-2,-40],zoom:15,n:[.3,-1,-.5]})}

 /* ================= cable cover, supplied accessory ================= */
 {const g=new T.Group,N=120,top=z=>lerp(-z,[[73,56.6],[100,55.4],[130,52.6],[155,49.8],[166,48.2]]),cr=z=>lerp(-z,[[73,49.6],[110,47.6],[140,44.4],[174.8,40.7]]),bot=(x,z)=>lerp(-z,[[73,2.7],[84,2.9],[92,4.6],[174.8,9.2]]);
  const E=(i,a,b)=>{const t=PI*i/N;return [Math.cos(t)*a,-73-Math.sin(t)*b]};
  const taper=y=>1-(y-2.7)*.0008,wall=(y0,y1)=>{const rows=[];for(let j=0;j<=6;j++)rows.push([...Array(N+1)].map((_,i)=>{const [x,z]=E(i,84.6,101.8),a=y0(x,z),b=y1(x,z),y=mix(a,b,j/6),k1=1-Math.max(0,y-3)*.0007;return [x*(1-Math.max(0,y-3)*.0008*(1-Math.min(1,(-z-73)/100)*.4)),y,-73+(z+73)*k1]}));return rows};
  /* the rear opening: an oval for the plugs, with a slot down to the edge */
  const oh=x=>Math.abs(x)<21?25+(Math.abs(x)<10?11:Math.sqrt(Math.max(0,121-(Math.abs(x)-10)**2))):0,ol=x=>Math.abs(x)<21?25-(Math.abs(x)<10?11:Math.sqrt(Math.max(0,121-(Math.abs(x)-10)**2))):0;
  const part=(i0,i1,rows)=>rows.map(r=>r.slice(i0,i1+1)),idx=(lim)=>{let a=0;while(E(a,84.6,101.8)[0]>lim)a++;return a},a0=idx(21),a1=N-a0,b0=idx(7),b1=N-b0,full=wall((x,z)=>bot(x,z),(x,z)=>cr(z));
  const add=o=>g.add(o);add(skin(part(0,a0,full),BODY,{flip:true}));add(skin(part(a1,N,full),BODY,{flip:true}));
  const hi=wall((x)=>oh(x)||25,(x,z)=>cr(z)),lo=wall((x,z)=>bot(x,z),(x)=>ol(x)||25);add(skin(part(a0,a1,hi),BODY,{flip:true}));add(skin(part(a0,b0,lo),BODY,{flip:true}));add(skin(part(b1,a1,lo),BODY,{flip:true}));
  /* rounded edge and top */
  const wt=full.at(-1),ed=[wt];for(let j=1;j<=7;j++){const a=j/7*PI/2;ed.push(wt.map(([x,y,z],i)=>{const [ix,iz]=E(i,70.5,91);return [mix(ix,x,Math.cos(a)),mix(y,top(iz),Math.sin(a)),mix(iz,z,Math.cos(a))]}))}add(skin(ed,BODY,{flip:true,lim:.8}));
  const inn=ed.at(-1),tp=[inn];for(let j=1;j<=8;j++)tp.push(inn.map(([x,y,z])=>{const e=1-j/8,zz=mix(-73-(70.5-Math.abs(x))*0,z,e);return [x,top(zz)+.0,Math.min(zz,hoodZ(x)*Math.min(1,1))]}));add(skin(tp,BODY,{flip:true,lim:.6}));
  /* finger grips and screw recesses */
  for(const s of [1,-1]){const pts=[];for(let i=0;i<48;i++){const a=i/48*PI*2,z=-113+Math.cos(a)*(20.8),y=27.6+Math.sin(a)*7.8*Math.min(1,Math.abs(Math.cos(a))<.85?1:1);const x=84.6*Math.sqrt(1-((z+73)/101.8)**2)*(1-(y-3)*.0006);pts.push([s*(x+.1),y,z])}g.add(fan([...pts,pts[0]],[s*(84.6*Math.sqrt(1-(40/101.8)**2)-1.6),27.6,-113],BODY,s<0));g.add(tube([...pts,pts[0]],.2,SEAM,.5));
   const zx=x=>-73-101.8*Math.sqrt(1-(x/84.6)**2)-.05;const o=G([k.ring(4.2,3.4,.2,SEAM)],[screw(3.1,SIL,.7)]);o.rotation.y=PI-s*.95;k.put(g,o,s*72.6,29.7,zx(72.6)+.6)}
  put(g);k.extra('cover',g);
  /* the strap is tucked in when the cover is on */
  for(const o of strapEnd)Object.defineProperty(o,'visible',{get:()=>!g.parent,set(){}});k.part('cover',g,{at:[0,50,-140],zoom:14,n:[0,.5,-1],az:.3})}
};
