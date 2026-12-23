/* Panasonic AK-UCX100, 3D model.
   Built in millimetres inside one group that is scaled by 1/30. Measured on the maker's full-size drawing (AK-UCX100_lemo_cad.pdf, LEMO version).
   x runs from the lens flange (0) to the rear, y up from the underside, z from the optical axis: + is the left side of the camera, - the right side. */
window.UCX_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,G,tx,mix,lerp,screw,bnc,rj,lz}=t,PI=Math.PI,A=Math.atan2;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-178/30,-130/30,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),SW=mt('#9da2a4',{metalness:.7,roughness:.35}),LAMP=mt('#3b4145',{roughness:.25}),BTN=mt('#303337',{roughness:.6}),GRIP=rough('#141518','grip',{roughness:.95,metalness:0});
 /* faces: local x to the right and y up as you look at that side */
 const face=(x,y,z,ry,rx=0)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.order='YXZ';g.rotation.set(rx,ry,0);M.add(g);return g};
 const L=face(0,0,0,0),F=face(0,0,0,-PI/2),B=face(314.6,0,0,PI/2),TOP=(()=>{const g=new T.Group;g.rotation.x=-PI/2;M.add(g);return g})(),BOT=(()=>{const g=new T.Group;g.rotation.x=PI/2;M.add(g);return g})(),R=face(0,0,0,PI);

 /* BNC that ends level with its panel, as on the drawing */
 const flat=()=>G([k.ring(8.1,6.9,2,SIL)],[k.cyl(6.9,.2,DEEP)],[k.ring(4.8,3.9,1.9,NI)],[k.ring(3.3,2.5,1.7,NI)],[k.cyl(2.5,1.4,WH)],[k.cyl(.7,1.7,GOLD)],[rect(1.4,2.2,1.6,NI),0,5],[rect(1.4,2.2,1.6,NI),0,-5]);
 /* put something at p, looking along n, with its own up as close to u as possible */
 const at=(o,p,n,u=[0,1,0],roll=0)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),X=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,X);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,U,N));if(roll)o.rotation.z=roll;h.add(o);M.add(h);return h};
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* the camera flies to the front of a part, which is its own z direction */
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const cap=(r=3.6)=>G([k.ring(r+.9,r,.3,BODY)],[k.cyl(r,.15,DARK)],[screw(r-.3,SIL,.9),0,0,.15]);

 /* ================= body: core and the two side frames ================= */
 const roof=[[4.5,172],[12,176],[60,180.6],[84,182.7],[165,188.6],[209,190.4],[331,191.6]],top=x=>lerp(x,roof);
 const arch=[[54,10],[60,14],[65,23],[75,38],[88,49.5],[102,55],[112,56.3],[172,56.3],[190,53.5],[205,47],[219,34],[233,12.5],[240,6],[247,3]];
 const core=[[33,14],...arch.slice(1).map(([x,y])=>[x,y+1]),[314.5,4],[314.5,88],[318,93],[350.3,111.8],[336,168.6],[315.5,170],[315.5,189.4],[209,189.2],[165,187.4],[84,181.5],[33,177.2]];
 {const c=k.mesh(new T.ExtrudeGeometry(k.shape(core),{depth:86,bevelEnabled:false}),BODY);t.lay(c.geometry);add(M,c,0,0,-43)}
 const rear=[[314.5,3],[314.5,82,6],[320,93.4,5],[351,111,5],[359,122,7],[343,184,8],[331,191.6,6]];
 const frameL=[[4.5,10],...arch,...rear,...[...roof].reverse().slice(1,-1),[8,175,3],[4.5,169,3]],frameR=[[33,14],[54,14],...arch.slice(1),...rear,...[...roof].reverse().slice(1,-1),[8,175,3],[4.5,169,3],[4.5,78],[33,78]];
 add(M,plate(frameL,6.2,BODY,.6),0,0,43);add(M,plate(frameR,6.2,BODY,.6),0,0,-49.2);

 /* front block with the V-shaped notch for the lens terminal */
 /* the dials sit in shallow pockets, so the panel depends on y and z */
 const fx=(y,z=0)=>y<(z>-8.5&&z<17.5?22:37.4)?lerp(y,[[10,3],[14,-.4],[37,-.6]]):lerp(y,[[22,-4.2],[36,-4.6],[50,-3],[64,0],[76,3],[165,3],[171,5.4],[175,11]]);
 {const sec=[[43,10.6],[43,20],[43,28],[43,37.2],[43,37.6],[43,50],[43,64],[43,76],[43,110],[43,150],[43,165],[43,171],[43,175],[-43,175],[-43,171],[-43,165],[-43,120],[-43,77.8],[-34,67.4],[-17,52.6],[-17,51],[-31,35],[-31,28],[-31,20],[-31,10.6]];
  M.add(skin([sec.map(([z,y])=>[fx(y,z),y,z]),sec.map(([z,y])=>[33,y,z])],BODY,{ring:true,lim:.8}));
  const zs=[-43,-31,-24,-17,-9,-8,8,17,18,43],ys=[10.6,14,17,21.6,22.4,28,33,37,37.8,43,50,57,64,70,76,110,150,165,168,171,173,175],zl=y=>lerp(y,[[10,-31],[35,-31],[51,-17],[52.6,-17],[67.4,-34],[77.8,-43],[176,-43]]);
  M.add(skin(ys.map(y=>zs.map((z,i)=>{const a=zl(y);const q=y<78?Math.max(a,z):z;return [fx(y,q),y,q]})),BODY,{lim:.9}));
  M.add(poly([[[11,175,-43],[33,177.2,-43],[33,177.2,43],[11,175,43]]],BODY))}

 /* ================= left covers ================= */
 {const o=[[6,69],[6,174,3],[60,179,0],[120,183.5,0],[180,186.3,0],[244,187.2,5],[302.5,97,5],[296,92,3],[243,98.8,2]],i=[[8,78.5],[8.4,157],[60,163.4],[120,167.4],[170,169.3],[200,170],[239,107],[238.6,106.6],[237,106.4]];
  const O=o.map(([x,y])=>[x,y,49.2]),O2=o.map(([x,y])=>[x,y,50.6]),I=i.map(([x,y])=>[x,y,60]);
  M.add(skin([O,O2,I],BODY,{ring:true,lim:.96}));M.add(k.put(new T.Group,k.ext(k.shape(i),.01,BODY,0),0,0,59.98))}
 /* lower cover, following the arch over the shoulder */
 {const xs=[70,78,90,102,112,130,150,172,190,205,219,233,247,262,290,314],seam=x=>lerp(x,[[6,67],[243,95.4],[314.5,86.4]]),bot=x=>lerp(x,arch.concat([[314.5,3]]));
  const row=x=>{const s=seam(x),b=bot(x),far=lerp(x,[[60,60],[90,53],[185,52.6],[215,55],[262,57.6],[314,57.6]]),tp=lerp(x,[[60,62],[80,59.6],[240,59.6],[262,58.6],[314,58]]);return [[x,s,49],[x,s,tp-.8],[x,s-1,tp],[x,mix(s,b,.55),mix(tp,far,.55)],[x,b+5,far],[x,b+.8,far-.9],[x,b,far-3],[x,b,43]]};
  const rows=xs.map(row);M.add(skin(rows,BODY,{lim:.93}));for(const r of [rows[0],rows.at(-1)])M.add(poly([r],BODY))}
 /* the block with the switches: a facet for the switches and one for MENU and USER 2 */
 const S1=[[8,66.4,64.6],[77,73.6,64],[66,57.5,70.8],[8,50.5,70.8]];
 {const [a,b,c,d]=S1,e=[53,18,58.2],f=[8,18,58.2],g=[50.5,14.4,56],h=[8,14.4,56];
  const A0=[6,68,49],B0=[80,74.8,49],C0=[70,57,49],E0=[55,15,49],G0=[52,11.4,49],H0=[6,11.4,49];
  M.add(poly([[a,b,c,d],[d,c,e,f],[f,e,g,h],[A0,B0,b,a],[B0,C0,c,b],[C0,E0,e,c],[E0,G0,g,e],[G0,H0,h,g],[H0,A0,a,d,f,h]],BODY,.97))}

 /* ================= right covers ================= */
 const zr=x=>-lerp(x,[[22,65.5],[110,74],[199,80],[238,81.5]]),vent=(x,y)=>-62+(904*(x-245)+660*(y-179))/2668;
 const door=[[112,78.4,-71.6],[234,93.2,-78.4],[238.4,101.6,-81.4],[200,167.6,-80],[190,181.8,-66.8],[113.2,178.2,-61.6],[112,165.6,-74.1]];
 {const V=(x,y)=>[x,y,vent(x,y)],Q=[];const [d0,d1,d2,d3,d4,d5,d6]=door;
  const b0=[22,159,-65.5],b1=d6,b4=[112,84.8,-74.6],b5=[22,77.5,-65.8],c0=[22,172.6,-56],e0=[34,66.4,-58];
  Q.push([b0,b1,b4,b5],[c0,d5,b1,b0],[b5,b4,d0,e0]);                                   /* front half */
  Q.push([[18.6,176,-49],[113.2,184,-49],d5,c0],[[113.2,184,-49],[190,187.4,-49],d4,d5]);     /* along the top */
  Q.push([[18.6,176,-49],c0,b0,b5,[18.6,81,-49]],[[18.6,81,-49],b5,e0,[33,66,-49]]);        /* front end */
  Q.push([e0,d0,[112,76.6,-49],[33,66,-49]],[d0,d1,[234,91.6,-49],[112,76.6,-49]]);         /* underneath */
  const v1=V(250,187),v2=V(204,168.6),v3=V(240,103),v4=V(300,95.4);
  Q.push([[190,187.4,-49],[250,188.4,-49],v1,d4],[d4,v1,v2,d3],[d3,v2,v3,d2],[d2,v3,v4,d1],[d1,v4,[298,92.4,-49],[234,91.6,-49]],[v1,[250,188.4,-49],[303,97,-49],v4],[v4,[303,97,-49],[298,92.4,-49]]);
  M.add(poly(Q,BODY,.985));
  /* air outlet with its slats: the slats run across the slanted opening */
  const n=[904,660,-2668],fr=[[247.6,181.6],[210.6,165.8],[243.6,107.4],[291.8,99.6]],inn=[[245,178.8],[209.4,165.4],[241.6,109],[290.6,101.6]],sh=(p,d)=>{const l=Math.hypot(...n);return V(...p).map((v,i)=>v+n[i]/l*d)};
  M.add(poly([[...inn.map(p=>sh(p,.15))]],DEEP));
  for(let i=0;i<4;i++){const j=(i+1)%4;M.add(poly([[sh(fr[i],.9),sh(fr[j],.9),sh(inn[j],.9),sh(inn[i],.9)],[sh(fr[i],0),sh(fr[j],0),sh(fr[j],.9),sh(fr[i],.9)],[sh(inn[i],0),sh(inn[j],0),sh(inn[j],.9),sh(inn[i],.9)]],PLATE,.99))}
  for(let i=0;i<9;i++){const u=(i+.55)/9,a=[mix(245.6,288,u),mix(176,103.6,u)],c=[mix(210.6,241.6,u),mix(163.4,110.4,u)],w=[1.6,2.5];
   const p=[[a[0]-w[0],a[1]+w[1]],[c[0]-w[0]*.8,c[1]+w[1]*.8],[c[0]+w[0]*.8,c[1]-w[1]*.8],[a[0]+w[0],a[1]-w[1]]];M.add(poly([[sh(p[0],1.5),sh(p[1],1.5),sh(p[2],.7),sh(p[3],.7)],[sh(p[0],1.5),sh(p[1],1.5),sh(p[1],.1),sh(p[0],.1)],[sh(p[3],.7),sh(p[2],.7),sh(p[2],.1),sh(p[3],.1)],[sh(p[1],1.5),sh(p[2],.7),sh(p[2],.1),sh(p[1],.1)]],BODY,.99))}}
 /* lower right cover */
 {const xs=[33.2,50,66,85,98,110,122,150,185,205,219,232,245,258,280,302];const seam=x=>lerp(x,[[33,64.6],[110,75.4],[185,84.4],[235,89],[302,80]]),bt=x=>lerp(x,[[33,14.6],[50,14.6],[58,18],[66,28],[80,46.5],[100,56.5],[122,60],[185,60],[205,57],[218,50],[232,33],[245,13.4],[255,6.4],[302,5]]);
  const zt=x=>-lerp(x,[[33,74],[85,79.6],[100,72],[150,72.5],[205,78],[243,81],[302,81]]),zm=x=>-lerp(x,[[33,69.6],[85,76],[110,67],[185,67],[232,78],[302,80.6]]),zb=x=>-lerp(x,[[33,64.6],[85,69],[118,65],[185,65],[245,68],[302,66]]);
  const rows=xs.map(x=>{const s=seam(x),b=bt(x);return [[x,s,-49],[x,s,zt(x)+1.4],[x,s-1.4,zt(x)],[x,mix(b,s,.3),zm(x)],[x,b+.8,zb(x)-.4],[x,b,zb(x)+1.4],[x,b,-43]]});
  M.add(skin(rows,BODY,{lim:.95}));for(const r of [rows[0],rows.at(-1)])M.add(poly([[...r,[r[0][0],14.6,-43]]],BODY))}

 /* ---- side panel, closed and open, with the terminals behind it ---- */
 {const dn=door.map(([x,y,z])=>[x,y,z]),inw=(q,d)=>q.map(([x,y,z])=>[x,y,z+d]),sk=(g,q,m)=>{g.add(poly([[q[0],q[1],q[2],q[3],q[6]],[q[6],q[3],q[4],q[5]]],m,.985))};
  const mk=open=>{const g=new T.Group;sk(g,dn,BODY);sk(g,inw(dn,2),PLATE);g.add(skin([dn,inw(dn,2)],BODY,{ring:true,lim:.98}));
   if(open){for(const [a,b,c,d] of [[128,88,140,164],[150,90,155,164]]){const r=k.cable([[a,b,-68],[c,d,-68]],.7,PLATE);g.add(r)}g.add(G([rb(17,20,3,1.5,PLATE),0,0,0]).translateX(154).translateY(160).translateZ(-73))}
   else{const lk=G([holed([[-8.6,4.6,1],[8.6,4.6,1],[8.6,-4.6,1],[-8.6,-4.6,1]],[[[-7,3,1],[7,3,1],[7,-3.6,1],[-7,-3.6,1]]],1,PLATE)],[rect(14,6.6,.2,DEEP),0,-.3],[rb(13,3,1.3,.6,BTN),0,-1.8,.1]);lk.position.set(154.6,169.6,-73.6);lk.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(-.05,.55,-.83).normalize());g.add(lk);part('lock',lk,{zoom:7})}
   return g};
  const shut=mk(false);M.add(shut);k.extra('open',shut,true);
  /* the opened panel turns down on its lower edge */
  const op=new T.Group,p=new T.Vector3(112,80,-72.6),ax=new T.Vector3(122,15,-6.8).normalize(),o=mk(true);o.position.copy(p).negate();const piv=new T.Group;piv.position.copy(p);piv.quaternion.setFromAxisAngle(ax,-147*PI/180);piv.add(o);op.add(piv);M.add(op);k.extra('open',op);
  /* what is behind it */
  const g=new T.Group,r1=[[116,82,-69],[232,96,-75],[235,102,-77],[197,166,-76],[189,178,-66],[117,175,-62],[116,165,-70]],r2=[[116.4,100,-69],[190.4,100,-71.6],[191,110,-72],[191,150,-73],[186,167,-72],[117,169.6,-66],[116.4,160,-69]],r3=r2.map(([x,y])=>[x,y,-51]);
  g.add(skin([inw(dn,.4),r1,r2,r3],PLATE,{ring:true,lim:.93}));g.add(poly([r3],PLATE));
  const wall=(o,y,z)=>{const h=face(116.6,y,z,PI/2);M.remove(h);h.add(o);g.add(h);return h};
  const sfp=()=>{const q=G([holed([[-5.6,7.6],[5.6,7.6],[5.6,-7.6],[-5.6,-7.6]],[[[-4.8,6.8],[4.8,6.8],[4.8,-6.8],[-4.8,-6.8]]],1.6,SIL)],[rect(9.6,13.6,.2,DEEP)],[rect(1,10,1,'#26282a'),3.4,0,.1]);return q};
  part('sfp1',wall(sfp(),153,-59),{az:.8,zoom:7});part('sfp2',wall(sfp(),136.4,-59),{az:.8,zoom:7});{const q=rj(13.4,16,true);const h=new T.Group;q.rotation.z=PI/2;h.add(q);part('lan',wall(h,112.3,-60.4),{az:.8,zoom:7})}
  const lb=face(0,0,-51.2,PI);M.remove(lb);g.add(lb);for(const [s,y] of [['SFP 1',161.5],['SFP 2',144.8],['LAN',120.8]]){const q=tx(s,3.2,{align:'left'});add(lb,q,-137,y,.05);add(lb,rect(9,.25,.05,'#e9eceb'),-130,y-8.4,.02);add(lb,rect(.25,6,.05,'#e9eceb'),-134.4,y-5.4,.02)}
  for(const y of [147,130]){const c=G([holed([[-4.6,7.4,1],[4.6,8.6,1],[4.6,-6.6,1],[-4.6,-8,1]],[[[-3,5.6,1],[3,6.4,1],[3,-4.6,1],[-3,-5.6,1]]],1.2,BLK)]);c.rotation.y=PI;c.position.set(186,y,-51.4);g.add(c);part('fclamp',c,{az:.5,zoom:7})}
  {const c=G([rb(13.6,13.4,3,1,BLK)],[screw(2,SIL),0,0,3]);c.rotation.y=PI;c.position.set(184.4,109,-51.4);g.add(c);part('lclamp',c,{az:.5,zoom:7})}
  M.add(g);k.extra('open',g)}

 /* ================= carrying handle ================= */
 {const o=[[25,206],[25,238,6],[21,248,6],[10.4,250,3],[10.4,255,.6],[35,255],[35,258.4,.6],[140,266,14],[154,265.6,12],[166,252,8],[190,210,4],[197,198,6],[209,190.6,2],[165.6,188.6,2],[166,192.8,1],[169,195,3],[168,200,4],[157,217,6],[154.6,223,4],[158,231,8],[156,241,8],[145,244,3],[77,239,4],[70,236,5],[64,239,3],[57,246,8],[45,245,9],[42,235,6],[59,206]];
  M.add(add(new T.Group,plate(o,28.6,BODY,.7),0,0,-14.3));
  const gr=[[53,246.6],[57,246],[64,239.4,3],[70,236.4,5],[77,239.4,4],[145.6,243.8],[145.6,262.4],[53,256]];M.add(add(new T.Group,plate(gr,29.6,GRIP,.8),0,0,-14.8));
  for(const s of [1,-1])for(const d of [0,1]){const r=k.box(67-d*3,.7,.3,'#050506');r.rotation.z=A(4.6,67);r.position.set(109.5+d,243.8-d*2.2,s*15.7);M.add(r)}
  M.add(add(new T.Group,plate([[23,205.4],[23,203],[18.4,192,4],[18.4,176],[86,181],[84,184,1],[74,185.4,2],[62,204,4],[58,205.4]],62,BODY,.6),0,0,-31));                              /* foot under the viewfinder */
  M.add(add(new T.Group,plate([[60,186],[84.6,183.8,1],[86.6,181.4],[60,180]],73,BODY,.4),0,0,-36.5));for(const s of [1,-1])add(TOP,screw(3.6,SIL,1.4),76,-s*29.4,185.2);
  M.add(add(new T.Group,plate([[165,189],[166.4,193.2,1],[205.6,195,1.4],[210,190]],56.6,BODY,.5),0,0,-28.3));for(const s of [1,-1])add(TOP,G([screw(4,SIL,1.6)]),187.6,s*21,194.3)}
 /* light shoe */
 {const g=G([holed([[10.4,-14.4,1],[34.6,-14.4,1],[34.6,14.4,1],[10.4,14.4,1]],[[[10.41,-9],[31,-9,.6],[31,9,.6],[10.41,9]]],3.6,BODY),0,0,255.1],[k.ring(3.4,1.6,.4,SIL),23,0,255.1],[k.cyl(1.6,.1,DEEP),23,0,255.1]);for(const x of [15.4,30.4])for(const y of [-3.5,3.5])add(g,k.cyl(.9,.12,DEEP),x,y,255.1);part('shoe',add(TOP,g),{zoom:6})}
 const dome=(r,o={})=>G([k.ring(r*1.7,r*1.28,.35,BODY)],[k.cyl(r*1.3,.1,DARK)],[k.cyl(r*1.12,1.5,o.m||BTN,{top:r}),0,0,.1],[k.ring(r*.52,r*.4,.12,DARK),0,0,1.55]);
 const hs=y=>lerp(y,[[35,259],[140,266.2]]);
 part('ptt',add(TOP,dome(4.2),47,0,hs(47)),{zoom:6});part('ret',add(TOP,dome(4.2),67,0,hs(67)),{zoom:6});
 for(const [s,x] of [['PTT',56.6],['RET',76.6]]){const q=G([k.frame(11,4.6,.5,.7,.12,WH)],[tx(s,2.8),0,0,.05]);q.rotation.z=PI/2;add(TOP,q,x,0,hs(x)+.35)}
 for(const [x,y] of [[38.4,10],[38.4,-10],[100,0],[145,0]])add(TOP,G([k.ring(2.4,1.9,.2,BODY)],[k.cyl(1.9,.1,SIL)],[k.cyl(.9,.15,DEEP,{seg:6})]),x,y,hs(x)+.35);
 {const g=G([rb(22.6,16.4,.9,3,PLATE,.3)],[k.ring(3.8,2.9,.5,SIL),0,0,.9],[k.cyl(2.9,.95,DEEP)]);part('acc',add(TOP,g,127.6,0,265.2),{zoom:7})}

 /* back tally on the slope of the handle */
 {const n=[.827,.562,0],c=[173.7,241.4,0],g=new T.Group;
  add(g,plate([[-10.5,-19,3],[10.5,-19,3],[10.5,21,4],[-10.5,21,4]],3,BODY,.8));const q=at(g,c,n);
  part('tally',add(g,G([k.frame(14.2,6.6,.7,.6,.5,BLK)],[rb(13,5.4,.7,.4,mt('#3a1417',{roughness:.3}),.15)]),0,8,3),{zoom:6});
  add(g,rb(19.6,12,.4,1.4,PLATE,.2),0,-7.5,3);const s=G([k.ring(4.2,3.4,.4,BODY)],[k.cyl(3.4,.1,DEEP)],[k.cyl(1.2,2.4,SW,{top:1.6}),-1.2]);part('tallysw',add(g,s,0,-9.6,3.4),{zoom:5});add(g,tx('OFF',2.6),-4.7,-4,3.45);add(g,tx('ON',2.6),4.4,-4,3.45)}

 /* ================= viewfinder support ================= */
 {const g=new T.Group;M.add(g);const sec=[[-38,212.4,0],[-38,204.4,8],[38,204.4,8],[38,220.8,8],[-38,220.8,8]];const X=G([plate([[-30,204.4],[30,204.4],[38.2,204.4,8],[38.2,221,8],[-38.2,221,8],[-38.2,204.4,8]],9.4,BODY,.6)]);X.rotation.y=-PI/2;add(g,X,23.4,0,0);
  for(const s of [1,-1]){const b=G([plate([[-8,0,7],[8,0,7],[8,17.6,1],[-8,17.6,1]],16.6,BODY,.5)]);b.rotation.y=-PI/2;add(g,b,40,204.4,s*30);
   const rod=G([k.cyl(4,30,STEEL)],[k.cyl(5,1.4,STEEL),0,0,30]);rod.rotation.y=PI/2;add(g,rod,40,212.4,s*30);const sc=screw(4,SIL,1.2);sc.rotation.y=-PI/2;add(g,sc,14,212.4,s*30);
   const lv=G([k.cyl(6.6,1,DARK),0,0,-.8],[k.cyl(6.6,6,BTN),0,0,.2],[plate([[-19,-2.6,1.6],[-19,2.6,1.6],[-6,5,2],[2,6.4],[2,-6.4],[-6,-5,2]],6.8,BTN,.6)]);for(let i=0;i<4;i++)add(lv,rect(.7,4.6,.5,BODY),-16+i*2.2,0,7.3);const w=tx('LOCK',2.1);add(lv,w,1,1.6,6.3);lv.rotation.x=-PI/2;add(g,lv,31.6,223,s*30);part('vffb',lv,{zoom:7})}
  const ring=new T.Group,rk=k.cyl(16.8,13.4,BLK);ring.add(rk);for(let i=0;i<30;i++){const a=i/30*2*PI,q=rb(2.2,1.6,12.6,.4,BLK,.2);q.position.set(Math.cos(a)*17.2,Math.sin(a)*17.2,.4);q.rotation.z=a+PI/2;ring.add(q)}add(ring,k.cyl(18,1.6,BLK),0,0,13.2);add(ring,k.cyl(17.4,1.5,BLK),0,0,-1.5);const rg=add(g,ring,11.4,215.8,0);rg.rotation.y=-PI/2;part('vflr',rg,{zoom:7});
  const d=G([k.cyl(16.6,4,BLK),0,0,0],[plate([[-14.8,-13.6],[14.8,-13.6],[14.8,13.6],[-14.8,13.6]],2.6,STEEL,.3),0,0,4],[plate([[-14.8,-13.6],[14.8,-13.6],[14.8,-9.4],[-14.8,-9.4]],2,STEEL,.2),0,0,6.6],[plate([[-14.8,9.2],[14.8,9.2],[14.8,13.6],[-14.8,13.6]],2,STEEL,.2),0,0,6.6]);for(const [x,y,r] of [[0,5,3.6],[0,-5,3.6]])add(d,G([k.cyl(r,.5,SIL)],[k.cyl(r*.5,.55,DEEP,{seg:6})]),x,y,6.6);for(const x of [-9,9])add(d,k.ring(2.3,1.4,.3,SIL),x,-2,6.6);d.rotation.y=-PI/2;add(g,d,-1.4,215.8,0)}

 /* ================= left side ================= */
 {const lo=G([rb(4.8,2.4,.5,1.2,DARK,0)],[rb(4,1.6,.7,.8,LAMP,0)]);part('local',add(L,lo,43,202.6,31.4),{zoom:6});part('flocal',add(L,dome(3.4),43,194.4,31.4),{zoom:6});add(L,tx('FILTER',2.6),31.6,195.6,31.65);add(L,tx('LOCAL',2.6),31.6,192.6,31.65)}
 for(const [x,y] of [[39,167.4],[176,176.6]]){const s=cap(3.4);at(s,[x,y,57.6],[0,.42,.9])}
 for(const [x,y] of [[319.4,183.6],[337.4,116.6]])add(L,cap(3.3),x,y,49.4);
 /* filter table */
 {const g=new T.Group;add(L,g,36,138,60.05);add(g,k.frame(35.6,23.6,.4,1.4,.1,'#d5d9da'));add(g,tx('ND',2.2),-14.4,9.2,.05);add(g,tx('FX',2.2),14.6,9.2,.05);add(g,G([k.frame(14,3.6,.3,.6,.1,'#d5d9da')],[tx('FILTER',2.2),0,0,.05]),0,9.2,0);
  [['1','CLEAR','CLEAR','A'],['2','1/2ND','CLEAR(OP)','B'],['3','1/4ND','CROSS','C'],['4','1/16ND','DF0','D'],['5','1/64ND','CAP','E']].forEach(([a,b,c,d],i)=>{const y=5.4-3.54*i;for(const [s,x] of [[a,-14.9],[d,14.9]])add(g,G([k.frame(3,3,.25,.3,.08,'#d5d9da')],[tx(s,2),0,0,.05]),x,y);add(g,tx(b,2.1,{align:'left'}),-12.6,y,.05);add(g,tx(c,2.1,{align:'right'}),12.6,y,.05)})}
 {const g=G([k.ring(1.9,1.5,.12,WH)],[rect(.35,6,.12,WH)]);part('focal',add(L,g,47.9,104.8,60.02),{zoom:6})}
 add(L,rb(5,1.2,.4,.5,WH,.1),10,146.6,60);
 /* ND and FX dials */
 {const wheel=(r,h,n)=>{const g=new T.Group;add(g,k.cyl(r*.97,h,BLK));for(let i=0;i<n;i++){const a=i/n*2*PI,q=k.box(r*.05,r*.075,h*.94,'#1b1d1f');q.position.set(Math.cos(a)*r*.98,Math.sin(a)*r*.98,h/2);q.rotation.z=a;g.add(q)}return g};
  const f=wheel(11.2,6,70);part('fx',add(F,f,46.9,146.8,-4.2),{zoom:6});const n=wheel(8,6,60);add(n,k.cyl(7.6,.3,PLATE),0,0,6);part('nd',add(F,n,46.9,146.8,2),{zoom:6})}
 /* switches */
 const slot=(n,at0,h=11)=>G([k.ring(1,.9,.01,DARK)],[rb(5.6,h+2,.5,2.8,PLATE,.2)],[rb(3.4,h-1,.56,1.7,DEEP,0)],[k.cyl(1.35,3.4,SW,{top:1.7}),0,at0*(h/2-3.6),.4]);
 {const a=new T.Vector3(...S1[3]),b=new T.Vector3(...S1[2]),c=new T.Vector3(...S1[0]),e=b.clone().sub(a),n=e.clone().cross(c.clone().sub(a)).normalize(),X=new T.Vector3(1,.117,0).normalize(),P=(x,y)=>{const z=a.z-(n.x*(x-a.x)+n.y*(y-a.y))/n.z;return [x,y,z]};
  const put=(o,x,y,h=.05)=>{const p=P(x,y);const g=at(o,[p[0]+n.x*h,p[1]+n.y*h,p[2]+n.z*h],n.toArray());g.rotateZ(.117);return g},gl=(s,x,y,h=2.3,o)=>put(tx(s,h,o),x,y,.12);
  for(const [id,x,y,p] of [['disp',15,59.8,.4],['gain',29.4,61.6,0],['output',42.4,63.2,0],['whitebal',57.4,64.8,0]])part(id,put(slot(3,p),x,y),{zoom:6});
  gl('OFF',22.6,64);gl('ON',22.4,61.2);gl('CHK',23.6,58.4);gl('L',35,65.2);gl('M',35.6,62.8);gl('H',36,60.4);gl('CAM',50.6,67);gl('BARS',51,64.6);gl('TEST',51,62.2);gl('B',63.6,69);gl('A',64,66.6);gl('PRST',66.6,64.4);
  /* names on the slope above */
  const N=new T.Vector3(0,-.76,.65).normalize();const up=(s,x,y,h=2.5)=>{const z=60-(78.6+(x-8)*.121-y)*.95;const g=at(tx(s,h),[x,y,Math.min(60,z)+.25],[0,-.7,.72]);g.rotateZ(.117)};up('DISP/',13.6,76.4);up('MODE CHK',17.6,74.2);up('GAIN',32,76);up('OUTPUT',45,77.8);up('WHITE BAL',62,80);
  const m=[0,-.366,.93],z=y=>58.2+(y-18)*.3877,B2=(o,x,y,h=0)=>at(o,[x,y-h*.36,z(y)+h*.93],m);
  part('menu',B2(dome(3.9),23.5,31.8),{zoom:6});part('user2',B2(dome(3.9),42.4,34),{zoom:6});B2(tx('MENU',2.6),23.8,42,.1);B2(tx('USER 2',2.6),42.6,44.4,.1);B2(cap(3),13.6,41.4)}
 at(cap(3.3),[90,63,53.4],[0,.1,1]);at(cap(3.3),[214,55.6,56],[0,-.05,1]);at(cap(3.3),[295.6,10.4,57.4],[0,-.1,1]);
 /* power switch */
 {const g=G([k.frame(20.2,15.8,1,1.4,1.2,BODY)],[rb(19,14.6,.2,.8,PLATE,0)],[rb(1.8,13,1.2,.8,BODY,.2),7.4],[rect(.3,14.2,.4,DEEP),5.4]);add(L,g,260.2,31.6,57.6);
  part('plamp',add(g,G([k.ring(1.9,1.5,.4,BODY)],[k.cyl(1.5,.5,LAMP)]),0,4.8,.2),{zoom:6});const s=G([rb(6.6,4,.3,2,DEEP,0)],[k.cyl(1.5,2.6,SW,{top:1.7}),0,0,.2]);part('power',add(g,s,0,-1.6,.2),{zoom:6});
  add(L,tx('POWER',2.6),260.2,41.8,57.85);add(L,tx('CCU',2.5),253,21.6,57.85);add(L,tx('EXT',2.5),267.4,21.6,57.85)}
 /* panel with DC OUT and USER 4 to 6 */
 {add(L,plate([[264.6,170.6,4],[330,170.6,4],[341,128.4,4],[303.4,106.4,4]],.8,PLATE,.25),0,0,49.4);const Z=50.4;for(const [x,y] of [[267.4,167.4],[327.6,167.4],[337.8,129],[303.4,109.2]])add(L,G([k.cyl(1.8,.25,SIL)],[k.cyl(.8,.3,DEEP,{seg:6})]),x,y,Z);
  add(L,plate([[281,162,3],[308,162,3],[315,137,3],[301,127,3]],.5,BODY,.2),0,0,Z-.1);
  for(const [i,x,y,lx,ly] of [[4,321.8,155.6,320,164.4],[5,327,136.4,325.4,145],[6,312.7,122.4,324.6,125]]){part('user'+i,add(L,dome(4.2),x,y,Z),{zoom:7});add(L,tx('USER '+i,2.5),lx,ly,Z+.1)}
  const d=G([holed([[-8,12.4,1],[8,12.4,1],[8,-12.4,1],[-8,-12.4,1]],[[[-6.4,10.8,1],[6.4,10.8,1],[6.4,-10.8,1],[-6.4,-10.8,1]]],2,BLK)],[rect(12.6,21.4,.2,DEEP)],[holed([[-4.6,8,3],[3.2,8,1],[5,6,1],[5,-6,1],[3.2,-8,1],[-4.6,-8,3]],[[[-3.4,6.6,1.4],[2.8,6.6,1],[2.8,-6.6,1],[-3.4,-6.6,1.4]]],1.8,BLK)],[k.cyl(1.7,2,SIL),-.4,3.8,.1],[k.cyl(1.7,2,SIL),-.4,-3.8,.1]);d.rotation.z=.262;part('dcout25',add(L,d,302.4,146.6,Z+.3),{zoom:7});
  add(L,tx('+',3),312.8,153.2,Z+.1);add(L,tx('−',3),314.8,146,Z+.1);const s=tx('DC OUT 12V 2.5A',2.2);s.rotation.z=-1.03;add(L,s,287,141.6,Z+.1)}
 /* strap studs */
 const stud=()=>G([k.cyl(7,4.4,BODY,{top:6.6})],[k.cyl(3.4,5,STEEL),0,0,4.4],[k.cyl(5.6,2.6,STEEL),0,0,9.2],[k.cyl(2.3,.2,DEEP,{seg:6}),0,0,11.75]);
 part('strap',add(L,stud(),304.4,181,49.6),{zoom:7});{const s=add(R,G([k.cyl(7.2,6,BODY)],[stud(),0,0,2.6]),-32.6,246.6,14.4);part('strap',s,{zoom:7})}
 {const s=G([k.cyl(4.8,2.6,BODY)],[k.cyl(3.4,3.2,STEEL),0,0,2.6],[k.cyl(4.8,1.8,STEEL),0,0,5.8],[rect(1.4,9,.15,DEEP),0,0,7.6]);add(R,s,-170.2,225.6,14.4)}

 /* ================= front ================= */
 {const g=G([holed([[-36.6,20],[-36.6,-20],[-32,-27],[-23,-36,8],[0,-43,34],[23,-36,8],[32,-27],[36.6,-20],[36.6,20],[32,27],[23,36,8],[0,43,34],[-23,36,8],[-32,27]],[Array.from({length:48},(_,i)=>[Math.cos(i/24*PI)*30,Math.sin(i/24*PI)*30])],2.4,BODY)]);add(F,g,0,104.8,-3);
  const m=new T.Group;add(F,m,0,104.8,-1);add(m,k.ring(33.6,29.6,8.6,BLK));for(let i=0;i<120;i++){const a=i/60*PI,q=k.box(.9,.8,8,'#17191b');q.position.set(Math.cos(a)*33.8,Math.sin(a)*33.8,4.4);q.rotation.z=a;m.add(q)}
  const fl=G([k.ring(30,20.6,3.4,SIL)],[k.ring(29.8,27.4,5.4,SIL)],[k.cyl(20.8,1,BLK)]);for(const a of [95,215,335]){const seg=k.shape([...Array.from({length:13},(_,i)=>{const b=(a-27+i*4.5)*PI/180;return [Math.cos(b)*28,Math.sin(b)*28]}),...Array.from({length:13},(_,i)=>{const b=(a+27-i*4.5)*PI/180;return [Math.cos(b)*24.6,Math.sin(b)*24.6]})]);add(fl,k.ext(seg,1.2,STEEL,.1),0,0,4.6)}
  add(fl,rect(10.6,5,2,STEEL),0,23.4,3.4);for(const x of [-3.5,3.5])add(fl,screw(1.5,SIL,.6),x,25,5.4);for(const [x,y] of [[-15.6,8.8],[15.6,8.8],[0,-18.2]])add(fl,screw(1.9,SIL,.6),x,y,1);
  add(fl,k.ext(k.shape([[-7.4,12.4],[7.4,12.4],[13.4,6.4],[14.6,0],[13.4,-6.4],[7.4,-12.6],[-7.4,-12.6],[-13.4,-6.4],[-14.6,0],[-13.4,6.4]]),.2,k.mat('#1a2a33',{roughness:.05,metalness:.4}),.05),0,0,1);part('mount',add(m,fl),{zoom:10});
  const lv=G([plate([[26.4,-5.4,1],[38,-14.6,2],[45,-22,3],[42.6,-27.6,3],[33,-27.6,3],[18,-20.6,1],[23,-14,3]],5,BLK,.7)]);for(let i=0;i<6;i++){const q=rb(1,1.8,5.4,.3,BLK,.1);q.position.set(37.6+i*1.5,-13.6-i*1.7,.2);q.rotation.z=-.85;lv.add(q)}for(const [x,y] of [[28,-10.4],[23.2,-19.2]])add(lv,screw(1.9,SIL,.8),x,y,5.6);part('lever',add(m,lv,0,0,2.4),{zoom:8});
  for(const [x,y,h] of [[-21,140.8,0],[21,140.8,1],[21,68.7,1]])add(F,G([k.cyl(4,5,BODY)],[k.cyl(3,5.2,h?SIL:BLK)],[k.cyl(1.2,5.5,DEEP)]),x,y,-3);for(const x of [-27,27])for(const y of [131.8,77.8])add(F,G([k.cyl(2.8,3.6,SIL)],[k.cyl(1.3,3.7,DEEP,{seg:6})]),x,y,-3)}
 for(const [x,y,z] of [[-41,128.5,-3],[41,128.5,-3],[-41,80.7,-3]])add(F,screw(3.1,SIL,1),x,y,z);
 {const v=plate([[-33.6,175],[33.6,175],[37,178],[33,189.6,3],[-33,189.6,3],[-37,178]],6,BODY,.5);add(F,v,0,0,-17.6);const w=plate([[-33.4,175.2],[33.4,175.2],[30,189,2],[-30,189,2]],6,BODY,.4);add(F,w,0,0,-11.9);for(const s of [-1,1])add(F,screw(3.3,SIL,1.1),s*23.6,180.4,-5.6)}
 /* cable clamp: two spring loops, open at the front, on a small block (front and top view of the drawing) */
 {const arc=[];for(let i=0;i<=30;i++){const a=(156+252*i/30)*PI/180;arc.push([Math.cos(a)*3.25,Math.sin(a)*3.25])}const inr=arc.map(([x,y])=>[x*.74,y*.74]).reverse(),loop=s=>{const g=new T.Group,up=(pts,h)=>{const m=plate(pts.map(([x,y])=>[s*x,-y]),h,BLK,.12);m.rotation.x=-PI/2;return m};
   add(g,up([...arc,...inr].map(([x,y])=>[x+3.25,y+7]),12.6),0,-6.3,0);const b=k.cyl(.95,12.6,BLK,{seg:16});b.rotation.x=-PI/2;add(g,b,s*5.2,-6.3,9.7);return g};
  const g=G([rb(7,13,2.6,.6,BODY,.2),0,0,.9],[loop(1)],[loop(-1)],[screw(2.3,SIL,1.2),0,0,3.4]);part('cclamp',add(F,g,-40,160,-2.6),{zoom:6})}
 /* lower front panel */
 const N=(y,z)=>{const d=(fx(y+1,z)-fx(y-1,z))/2;return [-1,-d,0].map((v,i)=>i==1?d:v)},on=(o,z,y,h=0)=>{const n=N(y,z),l=Math.hypot(...n);return at(o,[fx(y,z)+n[0]/l*h,y+n[1]/l*h,z],n)};
 {const s=G([k.frame(15.6,26,1.2,2,.9,BODY)],[rb(14,24.6,.25,1.4,DEEP,0)],[rb(12.4,15.4,1.6,1,BTN),0,3.6,.2],[rb(12.4,3,1.2,.6,BTN),0,-5.6,.2],[rb(1.8,3,1.6,.5,BLK),-5,-9,.2],[rb(1.8,3,1.6,.5,BLK),5,-9,.2]);part('shutter',on(s,0,43),{zoom:6});on(tx('SHUTTER',2.6),0,57.8,.15);on(tx('OFF',2.3),12.4,43.8,.15);on(tx('ON',2.3),12.2,40,.15);on(tx('SEL',2.3),12.4,36.4,.15)}
 part('user1',on(dome(4.7),-17.5,28,0),{zoom:6});on(tx('USER 1',2.6),-17.4,39.2,.15);
 {const s=G([rb(17.6,20.4,.6,8,BODY,.3)],[rb(12.6,15,.65,6,PLATE,0)],[rb(4.6,8,.8,2.2,DEEP,0)],[k.cyl(1.4,2.4,SW,{top:1.7}),0,0,.4]);part('wbbal',on(s,33,51),{zoom:6});on(tx('AUTO',2.4),32.6,66,.15);on(tx('W/B BAL',2.4),33,63.2,.15);on(tx('AWB',2.3),18.6,54.6,.15);on(tx('ABB',2.3),18.8,47.6,.15)}
 {const g=k.knob(7.6,4.4,{n:26,m:BLK,mark:0});add(g,k.cyl(4.8,.5,BTN),0,0,4.3);const h=on(G([k.ring(8.8,7.9,.5,BODY)],[g]),33,28);part('select',h,{zoom:6});on(tx('SELECT',2.5),32.8,39.4,.15)}
 {const h=on(new T.Group,13,18.4),w=new T.Group;h.children[0].add(rect(14.6,6,.2,DEEP));const c=k.cyl(7,2.6,BLK);w.add(c);for(let i=0;i<30;i++){const a=PI+i/29*PI,q=k.box(.7,.7,2.6,'#1b1d1f');q.position.set(Math.cos(a)*7,Math.sin(a)*7,1.3);q.rotation.z=a;w.add(q)}[['1',-128],['2',-102],['3',-76],['4',-50]].forEach(([s,a])=>{const q=tx(s,2);const r=a*PI/180;q.position.set(Math.cos(r)*5,Math.sin(r)*5,2.7);q.rotation.z=r+PI/2;w.add(q)});w.position.set(0,5.2,.2);h.add(w);
  part('incom',w,{zoom:6});on(tx('INCOM LEVEL',2.3),12.6,24.6,.15);on(tx('0',2.2),13,13.6,.3)}
 for(const x of [-9,26])on(cap(3),x,15.2,-.2);
 /* front microphone and lens terminal, in the notch */
 const xlrF=(r,as,h=.14)=>{const g=G([k.ring(r,r*.88,1.4,BLK)],[k.ring(r*.9,r*.76,2,NI)],[k.cyl(r*.78,.3,DEEP)],[k.cyl(r*.68,1.4,'#1f2224')]);for(const a of as)add(g,k.cyl(r*h,.1,'#000000'),Math.cos(a*PI/180)*r*.37,Math.sin(a*PI/180)*r*.37,1.4);return g};
 {const g=G([xlrF(10.8,[0,90,270])],[rb(6,9.4,2.6,1.4,NI,.4),-14.4,0,.4],[rect(5,4,1.4,NI),-10,0,.3],[cap(2.6),-11.2,-8.6],[cap(2.6),11,8.4]);const h=face(32.8,33.6,-43,-PI/2);h.add(g);part('fmic',h,{zoom:6});const s=tx('MIC',2.4);add(R,s,-38,33.6,69.9)}
 {const n=[0,.659,-.752],g=G([rb(26,19,.5,1,PLATE,.2)],[k.ring(6.4,4.9,6,BLK),0,0,.4],[k.cyl(4.9,2,DEEP),0,0,.4],[k.cyl(2.2,4.2,'#1f2224'),0,0,.4],[screw(2,SIL,1),-7,7,.5],[screw(2,SIL,1),7,-7,.5]);for(let i=0;i<12;i++){const a=i<9?i/9*2*PI+PI/2:(i-9)/3*2*PI+PI/2,r=i<9?3.6:1.25;add(g,k.cyl(.35,1.7,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,i<9?2.4:2.7)}part('lens',at(g,[14.4,43.4,-24.4],n),{az:.5,el:-.35,zoom:6});
  const u=[0,-.657,-.754];at(G([k.frame(14,5.8,.3,.8,.12,WH)],[tx('LENS',2.4),0,.9,.05],[tx('▽',2),0,-1.6,.05]),[14,67,-34.6],u);at(cap(3.2),[14,59.4,-25.6],u);add(R,cap(3.2),-13.8,165.8,49.4)}

 /* ================= right side ================= */
 {const g=G([k.frame(31,31,1,1.4,.7,BODY)],[rb(29.6,29.6,.12,.8,PLATE,0)],[rect(.8,9,.8,BODY),-14.8],[rect(.8,9,.8,BODY),14.8]);add(g,rb(30.6,30.6,1.4,1.4,BODY,.1),0,0,-1.3);part('camno',at(g,[48,115.8,zr(48)-1],[-.096,0,-.995]),{zoom:8})}
 {const g=dome(4.2);const h=at(g,[53.8,54.2,-75.2],[-.08,.06,-1]);part('user3',h,{zoom:7});at(tx('USER 3',2.6),[65.6,54.2,-76.9],[-.08,-.1,-1]);at(cap(3),[75,55.8,-77],[-.08,.05,-1]);at(cap(3),[214.6,55.8,-77.4],[.02,-.2,-1]);at(cap(3.2),[296,10.4,-68.6],[0,-.9,-1])}
 {const g=G([rb(13.4,11,2.6,1,BLK,.4)],[rb(11,2,1.4,.6,PLATE),0,3.8,2.6]);part('sclamp',at(g,[276.4,86.4,-73],[0,.1,-1]),{zoom:8})}
 for(const [x,y] of [[320,183.6],[338,116.6]])add(R,cap(3.3),-x,y,49.4);
 /* viewfinder terminal */
 {const g=G([k.ring(11,8.8,1.4,BODY)],[k.ring(8.8,7.4,3,STEEL)],[k.cyl(7.6,.3,DEEP)],[plate([[-5.4,3.8,1.4],[-3.8,5.4,1.4],[3.8,5.4,1.4],[5.4,3.8,1.4],[5.4,-5,1],[2,-5],[2,-6.6],[-2,-6.6],[-2,-5],[-5.4,-5,1]],1.6,'#1f2224',.2)],[rb(4.4,1.4,2,.3,BLK,.1),0,6.4,.2]);for(let r=0;r<4;r++)for(let c=0;c<5;c++)add(g,k.cyl(.45,.1,GOLD,{seg:8}),(c-2)*1.9,(r-1.5)*2.1+.3,1.85);part('vf',add(R,g,-43.2,192.6,31.4),{zoom:7});add(R,tx('VF',3.6),-58.4,192.4,31.65)}
 /* optical fibre connector on its swivel */
 {const g=new T.Group;add(R,g,-303.6,158,49.4);add(g,k.cyl(23,1.4,BODY));add(g,k.cyl(21.4,3.6,BODY));const w=new T.Group;add(g,w,0,0,4);w.rotation.z=-.424;               /* 24 degrees, as drawn */
  add(w,plate([...Array.from({length:19},(_,i)=>[Math.cos(i/18*PI)*19,Math.sin(i/18*PI)*19]),[-16.4,-31,1.6],[16.4,-31,1.6]],32,BODY,1.4));add(w,rb(30.6,3.4,28,1.4,BODY,.4),0,-33.4,1.6);for(const [x,z] of [[-12,5],[12,5],[-12,26],[12,26]]){const s=screw(2.7,SIL,1.6);s.rotation.x=PI/2;add(w,s,x,-35,z)}
  add(w,tx('OPT FIBER',3.2),0,-25.6,33.5);
  const c=new T.Group;c.rotation.x=PI/2;add(w,c,0,-34.4,16.4);add(c,k.cyl(11.4,15.5,STEEL));for(const [r,z,h,m] of [[12,15.1,4,STEEL],[11.4,19.1,1.4,BLK],[12,20.5,2,STEEL],[11.2,22.5,1.2,BLK],[12,23.7,2,STEEL]])add(c,k.cyl(r,h,m),0,0,z);add(c,k.ring(11.8,8.6,6.6,STEEL,{}),0,0,25.7);add(c,k.cyl(8.6,3,DEEP),0,0,25.7);add(c,k.cyl(5.4,5.6,BLK),0,0,25.7);for(const [x,y,r] of [[0,2.4,1],[0,-2.4,1],[2.6,0,.7],[-2.6,0,.7]])add(c,k.cyl(r,.2,GOLD),x,y,31.3);
  part('opt',g,{zoom:9})}

 /* ================= rear, upper panel ================= */
 {const th=A(14.3,56.8),P=face(343.2,140.4,0,PI/2,-th),c=Math.cos(th),V=y=>(y-140.4)/c,p=(o,x,y,z=.9)=>add(P,o,x,V(y),z),w=(s,x,y,h=2.4,o)=>p(tx(s,h,o),x,y,.97);
  add(P,plate([[-42.4,V(113)],[42.4,V(113)],[42.4,V(168)],[-42.4,V(168)]],.6,PLATE,.2),0,0,.1);add(P,rb(85,2.4,8,.6,BODY,.3),0,V(169),0);
  for(const [x,y] of [[-40,166],[40,166],[-40,115],[40,115]])p(G([k.cyl(1.9,.3,SIL)],[k.cyl(.8,.35,DEEP,{seg:6})]),x,y);
  for(const s of [-1,1]){const q=[[s*.8,147],[s*36.6,147,1.4],[s*36.6,113.8,1.4],[s*.8,113.8]];for(let i=0;i<3;i++){const [a,b]=q[i],[d,e]=q[i+1],W=Math.abs(d-a),H=Math.abs(e-b);p(rect(Math.max(W,.25),Math.max(H/c,.25),.05,'#8f9698'),(a+d)/2,(b+e)/2)}p(rect(.25,12,.05,'#8f9698'),s*.8,140.8)}
  const lamp=()=>G([k.ring(1.9,1.45,.4,BLK)],[k.cyl(1.45,.6,LAMP)]),Z={zoom:6};
  const rot=()=>{const g=k.cyl(5.7,2,BLK),q=G([g],[k.cyl(5,3,BLK),0,0,1.6]),b=G([rb(9.6,3.4,4.4,1,BTN,.3),0,0,3.6],[rect(4,.6,.1,WH),-2.2,0,8.2]);b.rotation.z=-.5;q.add(b);return q};
  const kn=(r,h)=>{const g=k.knob(r,h,{n:30,m:BLK,mark:0});add(g,k.cyl(r*.8,1,BTN,{top:r*.7}),0,0,h);add(g,k.cyl(.55,.1,WH),0,r*.45,h+1);return g};
  const tg=()=>{const s=k.cyl(1.1,8.6,SIL,{top:1.7});return G([k.cyl(2.6,1,SIL,{seg:6})],[k.cyl(2.1,1.8,SIL)],[s,0,0,1])};
  part('optl',p(lamp(),-28,164.2),Z);w('OPT',-22.4,164.2);part('light',p(slot(2,-.6,8),-28,156.5,.8),Z);w('ON',-21.6,157.8,2.1);w('OFF',-21.2,155,2.1);w('LIGHT',-28,148.8);
  for(const [id,x,s] of [['reta',-9.8,'RET A'],['retb',9.8,'RET B']]){part(id,p(rot(),x,156.5),Z);w(s,x,148.8);[['1',-7.6,160.6],['2',-3.2,164.6],['3',3,164.6],['4',7.6,160.6]].forEach(([n,a,y])=>w(n,x+a,y,2.2))}
  part('calll',p(lamp(),28,164.2),Z);part('call',p(dome(3.9),28,156.6),Z);w('CALL',28,148.8);
  for(const [id,x,s] of [['i1pgm1',-28,'PGM 1'],['i1pgm2',-9.8,'PGM 2'],['i2pgm1',9.8,'PGM 1'],['i2pgm2',28,'PGM 2']]){part(id,p(kn(5,8),x,138.2),Z);w(s,x,145.2,2.1)}
  part('talkl1',p(lamp(),-25.2,126.6),Z);w('TALK',-32,126.6,2.2);part('talkl2',p(lamp(),25.2,126.6),Z);w('TALK',32,126.6,2.2);
  part('level1',p(kn(5.2,8.4),-16.8,118.8),Z);part('level2',p(kn(5.2,8.4),16.8,118.8),Z);w('LEVEL',-16.8,126.4,2.1);w('LEVEL',16.8,126.4,2.1);
  part('talk1',p(tg(),-32.5,119),Z);part('talk2',p(tg(),32.5,119),Z);for(const s of [-1,1]){w('ON',s*25.4,121.2,1.9);w('OFF',s*25.4,118.8,1.9);w('PTT',s*25.4,116.6,1.9)}
  {const q=slot(3,0,8.6);q.rotation.z=PI/2;part('incsel',p(q,0,127.6,.8),Z);w('REAR',0,132.6,2);w('INC1',-8,128.8,1.8);w('FRONT',-9,126.6,1.8);w('INC2',8,128.8,1.8);w('FRONT',9,126.6,1.8)}
  part('dest1',p(slot(3,0,7),-6.5,119,.8),Z);part('dest2',p(slot(3,0,7),6.5,119,.8),Z);w('PROD',0,121.4,1.7);w('BOTH',0,119,1.7);w('ENG',0,116.6,1.7)}
 /* pillars and the terminal for the rear viewfinder */
 for(const s of [1,-1])M.add(add(new T.Group,plate([[306,170],[306,189.6,1],[333,184,2],[336,170]],10,BODY,.4),0,0,s>0?32.8:-42.8));
 {const g=G([rb(41,18,4,2,BODY,.5)],[screw(2.8,SIL,1),-16.7,.4,4],[screw(2.8,SIL,1),16.7,.4,4],[holed([[-12,4.4,2],[12,4.4,2],[10.4,-4.4,2],[-10.4,-4.4,2]],[[[-11,3.5,1.6],[11,3.5,1.6],[9.6,-3.5,1.6],[-9.6,-3.5,1.6]]],5,SIL),0,.1,4],[plate([[-10.6,3.2,1.6],[10.6,3.2,1.6],[9.2,-3.2,1.6],[-9.2,-3.2,1.6]],2.6,'#1f2224',.1),0,.1,4]);[[10,1.8,0],[9,0,.0],[10,-1.8,0]].forEach(([n,y])=>{for(let i=0;i<n;i++)add(g,k.cyl(.42,.1,GOLD,{seg:8}),(i-(n-1)/2)*2,y+.1,6.8)});part('rvf',add(B,g,0,178.6,1),{zoom:7})}

 /* ================= rear, facet with the headset terminals, and the bar ================= */
 {const g=new T.Group,n=[.505,-.863,0],P=at(g,[333.4,102,0],n,[.863,.505,0]);
  add(g,rect(84,37,.3,PLATE),0,0,.1);
  for(const [id,s] of [['inter1',-1],['inter2',1]]){const q=G([rb(29.6,23.6,2,1.4,BLK,.3)],[xlrF(9.6,[90,162,234,306,18],.11),0,0,2],[rb(6.4,8.4,1.4,.8,BODY,.3),0,0,.1]);q.children[2].position.set(s*17.6,-4,.1);for(const [x,y] of [[-11.7,-11],[11.3,7]])add(q,screw(1.7,SIL,.8),x,y,2);part(id,add(g,q,s*20.8,-3.4,.3),{el:.55,zoom:7});add(g,tx('INTERCOM '+(s<0?1:2),2.4),s*20,14,.45)}
  part('ear',add(g,G([k.ring(3.9,1.9,2.6,BLK)],[k.cyl(1.9,.2,DEEP)],[k.ring(5,3.9,.6,BODY)]),0,-3,.3),{el:.55,zoom:6});add(g,tx('EARPHONE',2.2),0,11.4,.45);
  /* guard bar */
  const r=2.1,bar=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[345.6,107,-29.6],[350,99.6,-31.4],[356,98.4,-32.6],[361.4,98.4,-31],[362,98.4,-26],[362,98.4,0],[362,98.4,26],[361.4,98.4,31],[356,98.4,32.6],[350,99.6,31.4],[345.6,107,29.6]].map(p=>new T.Vector3(...p)),false,'catmullrom',.3),120,r,12),BODY);M.add(bar);for(const s of [-1,1])at(k.cyl(3.2,3,BODY),[347,108.6,s*29.6],n)}

 /* ================= rear, terminal panel ================= */
 {const b=(o,x,y,z=.6)=>add(B,o,x,y,z),w=(s,x,y,h=2.4,o)=>b(tx(s,h,o),x,y,.68),Z={zoom:6};
  add(B,plate([[-52,8,2],[-52,70,8],[-43,88,6],[-42,89.4],[42,89.4],[43,88,6],[51.4,70,8],[51.4,8,2]],.5,PLATE,.1));
   /* contacts as in the pin drawings of the manual, p. 198-201 */
  const around=(n,r,a0)=>Array.from({length:n},(_,i)=>[Math.cos((a0-360*i/n)*PI/180)*r,Math.sin((a0-360*i/n)*PI/180)*r]),rowsOf=(c,w,h)=>c.flatMap((n,j)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*w,((c.length-1)/2-j)*h]));
  const hir=(r,pins)=>{const g=G([k.ring(r,r*.8,1,SIL)],[k.ring(r*.8,r*.62,3.4,SIL)],[k.cyl(r*.63,.4,DEEP)],[k.cyl(r*.54,2,'#1f2224')]);for(const [x,y] of pins)add(g,k.cyl(Math.min(.7,r*.05),.1,GOLD,{seg:10}),x*r,y*r,2);return g};
  const lm=()=>G([k.frame(10,6,.7,.4,.3,BLK)],[rect(9.4,5.4,.15,DEEP)],[rb(3.6,4.4,1.6,.4,BTN,.2),0,0,.2],[rect(1,3.6,.1,DARK),0,0,2]);
  const bolt=(x,y,r)=>b(cap(r),x,y,.2),boss=(x,y,r=2)=>b(G([k.ring(r+.5,r,.4,BODY)],[k.cyl(r,.2,SIL)]),x,y,.4);
  part('dcout1',b(hir(6.2,[[-.2,.16],[.2,.16],[-.2,-.16],[.2,-.16]]),-36,71.8),Z);w('DC OUT',-36.8,82.4);w('12V 1A',-35.8,79.8);part('extio',b(hir(9.7,rowsOf([4,6,6,4],.16,.19)),-.5,68.3),Z);w('EXT I/O',-.5,79.8);part('retctrl',b(hir(5.7,around(6,.32,90)),-36,52.7),Z);w('RET CTRL',-39.4,60.8,2.3);
  {const g=G([rb(22.6,24,1,1,BLK,.2)],[k.ring(9,8.2,2,NI),0,-.4,1],[k.cyl(8.2,.15,DEEP),0,-.4,1],[screw(2,SIL,.8),8,9,1],[screw(2,SIL,.8),-8,-9,1],[rect(2,1,1.6,NI),7,5.2,1]);for(const [x,y] of [[-4.1,-.4],[-2,-4.1],[2.2,-3.2],[4.2,.6]])add(g,k.cyl(.9,3,GOLD),x,y,1);part('dcin',b(g,-36,28),Z);w('DC IN',-36,42)}
  part('frontrear',b(G([k.frame(6,8,.7,.4,.3,BLK)],[rect(5.4,7.4,.15,DEEP)],[rb(4.6,3.4,1.6,.4,BTN,.2),0,1.8,.2]),-22.5,53.7),Z);w('FRONT',-22.4,59.2);w('REAR',-22.6,48.2);
  part('mic1sel',b(lm(),-7.8,52.7),Z);part('mic2sel',b(lm(),15.8,52.7),Z);for(const [a,m,v] of [[-14,-8.4,-1.6],[11.2,15.8,20.4]]){w('LINE',a,m<0?57.2:58.6,2.1);w('MIC',m,m<0?58.8:61,2.1);w('+48V',m<0?-1.2:19.2,m<0?57:58.6,2.1)}
  for(const [id,x] of [['mic1',-11.8],['mic2',12.3]]){const g=G([xlrF(11.2,[180,0,270])],[rb(9.4,5.4,3,1,NI,.4),0,14.4,.4],[rect(4.6,4,1.6,NI),0,10.4,.3],[screw(2.7,SIL,1),-8.4,11.2,.1],[screw(2.7,SIL,1),8.4,-11.2,.1]);part(id,b(g,x,29.8),Z)}w('MIC 1',-11.8,16.2);w('MIC 2',12.3,16.2);
  {const g=G([rb(10,13.8,.7,1.4,BLK,.2)],[rb(14,8,.7,3,BLK,.2),-1.4],[rb(14,8,.7,3,BLK,.2),2.6],[k.cyl(1.4,.9,SIL),6.8],[screw(2.2,SIL,.8),-7.4,0,.6]),c=G([k.ring(1,1,.01,SIL)],[rb(3.4,9.2,1.3,1.7,SIL,.1),0,0,.7],[rb(2.5,8.3,1.4,1.2,DEEP,0),0,0,.7],[rect(.7,6,1.4,GOLD),0,0,.8]);g.add(c);part('usb',b(g,35.4,63.2),Z);w('USB 3.0 HOST',36,72.2,2.2)}
  part('remote',b(hir(7.7,[...around(8,.38,67.5),[-.12,0],[.12,0]]),35.4,42.2),Z);w('REMOTE',38,51.8);{const g=flat();part('genlock',b(g,35.4,23.3),Z);w('G/L IN/',35.4,12.6);w('REF OUT',35.4,9.8)}
  bolt(-20.5,78.2,3.2);bolt(20,77.3,3.2);bolt(10,77.2,2.2);bolt(-30.2,61.2,2.2);bolt(29.4,51.7,2.2);bolt(43.4,31.3,2);bolt(27.4,15.3,2);for(const [x,y] of [[-48.3,51.7],[-48,13.2],[46,51.7],[46,13.2],[5.5,10],[-29.5,85.7],[29.5,85.7]])boss(x,y);boss(-34,86.7,1);boss(34,86.7,1)}
 /* SDI terminals at the side */
 {M.add(add(new T.Group,plate([[302.2,5],[315.4,5,1],[315.4,79.6,1],[302.2,79.6]],6.4,BODY,.3),0,0,-55.4));const S=face(302.3,0,0,PI/2);[['sdi1',62.2],['sdi2',43.2],['trunk',24.1]].forEach(([id,y])=>part(id,add(S,flat(),63.8,y,0),{zoom:7}));for(const y of [55.2,36.3,17.4])add(S,screw(2,SIL,.8),67.6,y,.1);
  add(R,k.frame(9.2,57,.3,.8,.1,'#8f9698'),-308.4,37,55.45);const w=(s,y)=>add(R,tx(s,2.2,{align:'left'}),-312.2,y,55.55);w('SDI',55.6);w('OUT 1',52.8);w('SDI',36.6);w('OUT 2',33.8);w('TRUNK',17.6);w('IN',14.8);for(const y of [62.2,43.2,24.1])add(R,rect(5.6,.25,.05,'#e9eceb'),-307.4,y,55.5)}

 /* ================= top deck ================= */
 {for(const [x,y] of [[107,39],[176,39],[176,-39]])add(TOP,G([k.ring(2.5,2,.5,BODY)],[k.cyl(2,.3,SIL)],[k.cyl(1,.35,DEEP,{seg:6})]),x,y,top(x)-1);
  for(const [x,y] of [[263,39],[263,-39],[321,39],[321,-39]])add(TOP,G([k.cyl(4.8,1.6,BODY)],[screw(3.8,SIL,2),0,0,1.5]),x,y,190.4);
  const m=G([rb(44.6,22,.8,1.6,PLATE,.2)],[screw(3.8,SIL,2.4),-14,-5,.7],[screw(3.8,SIL,2.4),14,-5,.7]);m.rotation.y=-.06;part('micholes',add(TOP,m,121.4,30,184.6),{zoom:8});const e=rb(44.6,22,.5,1,PLATE,.2);e.rotation.y=-.06;add(TOP,e,121.4,-25.6,184.6);
  const v=new T.Group;add(TOP,v,0,0,187);add(v,rb(49,48,2.2,4,BODY,.4),287,1);add(v,plate([[265.4,-22],[302,-22],[302,21.4],[265.4,21.4]],2.4,PLATE,.3),0,0,2);add(v,plate([[266,8],[297,16.6],[297,21],[266,21]],1.9,STEEL,.2),0,0,4.4);add(v,plate([[266,-8.4],[297,-16.6],[297,-21.4],[266,-21.4]],1.9,STEEL,.2),0,0,4.4);add(v,rb(10,43,2.6,1.6,BODY,.4),303.4,0,3.6);for(const [x,y] of [[269,17.6],[269,-17.4],[292,0]])add(v,screw(3,SIL,1.4),x,y,x>280?4.4:6.2);part('vgroove',v,{zoom:9});
  const l=G([rb(20,22,3,1,BODY,.4),0,2.6],[k.cyl(1.9,.3,SIL),-7.6,7.4,3],[k.cyl(1.9,.3,SIL),7.6,7.4,3],[rb(17,6,4,1.6,BTN,.5),0,-7.6,1],[tx('△',3),0,-7.4,5.15]);part('vlock',add(TOP,l,279.4,-35.2,188.6),{zoom:6});const s=tx('SEE MANUAL',2.6);s.rotation.z=PI/2;add(TOP,s,313.4,-12,189.6)}

 /* ================= underside ================= */
 {const g=G([rb(48,65,8,1.6,PLATE,.6),0,0,0]);add(BOT,g,30,0,-10.4);const pt=new T.Group;add(BOT,pt,30,0,-2.4);add(pt,rb(50,7,2.4,1.4,PLATE,.4),0,29);add(pt,rb(50,7,2.4,1.4,PLATE,.4),0,-29);add(pt,plate([[-22.6,-8],[20,-19],[20,-11,3],[6,-8,3],[-2,0,6],[6,8,3],[20,11,3],[20,18.6],[-22.6,8]],1.8,STEEL,.2));for(const [x,y] of [[-18,-13.4],[-18,13.4],[9,-22.6],[9,22.4],[15.4,-11.6],[15.4,11.4],[-14.8,0]])add(pt,screw(3,SIL,.8),x,y,1.9);add(pt,G([k.ring(5.6,4.7,2,SIL)],[k.cyl(4.7,.2,DEEP)]),12.6,0);part('tripod',add(BOT,pt,30,0,-2.4),{zoom:8});
  const f=new T.Group;add(BOT,f,0,0,-6.2);add(f,plate([[291,-31,2],[318,-31,2],[327,-28,2],[327,28,2],[318,31,2],[291,31,2]],5.4,GRIP,.5));for(let i=0;i<10;i++)for(const s of [0,1])add(f,rb(s?14:11,3.4,.5,.6,PLATE,.1),s?316.6:301,-26.4+i*5.8,5.3);for(const y of [-25,25])add(f,screw(3.2,SIL,1),306.4,y,5.3);
  M.add(add(new T.Group,plate([[217.4,10],[217.4,40],[232,40],[236,10]],80,BODY,.4),0,0,-40));const b=G([rb(17,80,4,1.2,PLATE,.4)],[rect(6,46,.3,DEEP),-3,0,4],[rect(3.4,44,1.4,'#1f2224'),-3,0,4]);for(let i=0;i<22;i++)add(b,rect(.5,1,.2,GOLD),-3,(i-10.5)*1.9,5.4);for(const s of [-1,1])add(b,G([rb(13,13.6,1,.8,BODY,.2)],[screw(1.4,SIL,.5),0,3.6,1],[screw(1.4,SIL,.5),0,-3.6,1]),0,s*31.4,4);part('buildup',add(BOT,b,227,0,-10),{zoom:8});for(const y of [-15,15])add(BOT,screw(3,SIL,1.4),238.8,y,-7.4)}
 /* shoulder pad and its lever */
 {const o=[[68,15],[69,11,2],[82,10.4,3],[96,20],[110,27.4],[124,31.6],[138,33],[154,32],[170,27.4],[183,20],[190,15.8,4],[208,15.6,4],[213,21,4],[205,36,4],[196,50,8],[186,54.2],[100,54.2],[88,49,4],[82,40]];const g=new T.Group;add(g,plate(o,99,RUB,1),0,0,-49.5);for(const [x,y,l] of [[131,34.4,9],[141,37.6,10],[153,34.6,10]])for(const s of [1,-1]){const q=rb(l,.9,.3,.4,DEEP,0);q.rotation.z=x==141?0:(x<140?.08:-.08);if(s<0)q.rotation.y=PI;add(g,q,x,y,s*50.5)}M.add(g);part('pad',g,{zoom:10})}
 {const g=G([k.frame(16,13.6,1.6,2,3,PLATE)],[rb(10.4,6,3.4,1,BTN,.4),0,-2.6,.4],[screw(2.2,SIL,1),0,4.4,.6]);part('slide',add(R,g,-140.8,47.4,50.4),{zoom:7})}
 return M};
