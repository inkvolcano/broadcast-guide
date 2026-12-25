/* Panasonic AU-EVA1, 3D model.
   Built in millimetres inside one group scaled by 1/20. Measured on the dimension drawing (operating instructions page 182: front, side and top),
   the part figures (pages 21 to 28) and the photos in the maker's brochure (pages 2, 9 and 14).
   x = distance from the front of the foot towards the rear, y up from the underside, z from the lens axis: + is the control side, - the grip side. */
window.EVA_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,DEEP,SIL,NI,STEEL,GOLD,GLOSS,RUB,solid,skin,rc,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/20);M.position.set(-72/20,-98/20,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.6,metalness:.15}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#26292c',{roughness:.55}),RED=mt('#b0182c',{roughness:.42,metalness:.3}),LAMP=mt('#4a1c1c',{roughness:.25}),LED=mt('#5b4a2a',{roughness:.3}),GRIP=rough('#1b1d20','grip',{roughness:.9,metalness:0}),BELT=rough('#202226','belt',{roughness:1,metalness:0});
 for(const [q,f] of [[BODY,.75],[PLATE,.72]])q.color.multiplyScalar(f);
 const OR={color:'#e8a33a'},X=[1,0,0],Z=[0,0,1],Y=[0,1,0];
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),A=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,A);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(A,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP);
 /* slab: outline in [x,y], from z0 to z1 */
 const slab=(pts,z0,z1,m=BODY,b=.5,home=M)=>add(home,plate(pts,z1-z0,m,b),0,0,z0);

 /* ================= body ================= */
 /* middle part, open at the rear for the battery and the USB connectors */
 slab([[14,3],[14,105,2],[9.4,112],[9.4,126,2],[14,133,2],[135,133],[138,131.4],[140,130],[140,115],[166,115],[166.4,107],[139,106],[133,90],[132,30],[167,30],[167,16],[133,15],[133,0],[22,0]],-24,22.5);
 for(const [a,b] of [[-24,-11.6],[11.4,22.5]])slab([[132,0],[132,16],[165,16],[168,6,3],[160,1.4,3]],a,b,BODY,.8);
 /* control side slab with the HDMI recess and the card compartment */
 slab([[14,3],[14,105,2],[9.4,112],[9.4,126,2],[14,133,2],[135,133],[138,131.4],[140,130],[140,101],[168,101],[169,95.8],[159,96],[159,40],[169,40],[169.4,10],[158,3],[128,0],[22,0]],22.4,38);
 slab([[126,133],[135,133],[168.6,113.4],[169.4,100],[169,95.8],[159,96],[159,40],[169,40],[169.4,10],[158,3],[128,0],[120,60]],37.4,40.4);
 /* grip side slab, with the terminal panel at an angle behind it */
 slab([[14,3],[14,105,2],[9.4,112],[9.4,126,2],[14,133,2],[130,133],[146,124],[150,113],[150,14],[144,2],[128,0],[22,0]],-36,-23.8);
 {const r=(f,z)=>[[14,8],[14,104],[10,111],[10,124],[14,130],[128,130],[146,120],[150,111],[150,16],[143,4],[128,2],[22,2]].map(([x,y])=>[mix(82,x,f[0]),mix(66,y,f[1]),z]);
  const a=r([1,1.02],-36),b=r([.985,.9],-41),c=r([.965,.8],-44.8);M.add(skin([a,b,c],BODY,{ring:true,lim:.8,flip:true}));M.add(poly([c.slice().reverse()],BODY))}
 /* foot under the lens */
 M.add((()=>{const s=(x,w,h)=>[[x,h,-w],[x,h,w+4],[x,3,w+6],[x,0,w],[x,0,-w+4],[x,3,-w-2]];const a=s(0,22,11),b=s(14.4,30,24);a.forEach((p,i)=>{if(i>1)p[0]=i==3||i==4?3:1});const g=new T.Group;g.add(skin([a,b],BODY,{ring:true,lim:.8}));g.add(poly([a.slice().reverse()],BODY));return g})());

 /* control side: raised plate with sloping edges (outline at the edge, outline of the flat face) */
 const P=[[23.1,131],[135.4,131],[170,112.6],[170,97],[159.4,96],[159.4,41],[170,40],[170,17.7],[131,1.6],[23.1,1.6],[12,11],[18.9,28.1],[18.9,105.3],[12.5,113],[12.5,122.4]],Q=[[40,115.7],[121.2,115.7],[157,95.5],[157,95],[157,94],[157,43],[157,42],[157,33.4],[114,14],[31,14],[24.6,20.4],[29.5,30],[29.5,104.6],[35.2,112],[36.6,113.6]],ZO=[38.4,38.4,41,41,40.4,40.4,41,41,39.4,39.4,40.4,42,42,40,39];
 const on=(f,d=0)=>P.map((p,i)=>[mix(p[0],Q[i][0],f),mix(p[1],Q[i][1],f),mix(ZO[i],55,f)+d]);
 {const back=P.map((p,i)=>[p[0],p[1],36.5]),fl=on(1).map(p=>[...p]);M.add(skin([back,on(0),fl],BODY,{ring:true,lim:.86}));
  add(M,plate(Q,.5,BODY,.1),0,0,54.5);
  /* red line along the upper and the lower edge */
  const L=(ids,f0,f1)=>{const a=on(f0,.35),b=on(f1,.35);M.add(skin([ids.map(i=>a[i]),ids.map(i=>b[i])],RED,{lim:.98}))};
  L([12,13,14,0,1,2],.1,.2);L([7,8,9,10,11],.1,.2);
  const S=(x0,x1,e,f0,f1,m,d)=>{const w=(x,f)=>{const [i,j]=e?[8,9]:[0,1],q=on(f,d),u=(x-q[i][0])/(q[j][0]-q[i][0]);return [x,mix(q[i][1],q[j][1],u),mix(q[i][2],q[j][2],u)]};return poly([[w(x0+3,f0),w(x1-3,f0),w(x1,f1),w(x0,f1)]],m)};
  for(const e of [0,1]){M.add(S(62,118,e,.12,e?.72:.5,e?DARK:RED,.4));for(let i=0;i<(e?6:3);i++)M.add(S(66,114,e,.2+i*.09,.25+i*.09,e?RED:DARK,.6))}}

 /* ---- control side: everything stands on the flat face at z = 55 ---- */
 const fx=p=>(p-1102)/3.376,fy=p=>(859-p)/3.361;
 const wall=(o,px,py,d=0)=>add(M,o,fx(px),fy(py),55+d),lab=(s,px,py,h=1.9,o)=>wall(tx(s,h,o),px,py,.12);
 const rnd=()=>G([k.ring(7.6,6.2,1,PLATE)],[k.cyl(6.2,.3,DEEP)],[k.cyl(5.4,2.4,BTN,{top:4.9}),0,0,.1]);
 const sq=(w=11,h=7.6)=>G([k.frame(w,h,.9,1,2.2,PLATE)],[rb(w-2.6,h-2.6,1.8,1.2,BTN,.4),0,0,.1]);
 {const n=[0,.74,.67];part('rec',at(G([k.ring(6.8,5.4,1.2,BLK)],[k.ring(5.4,3.6,1.6,RED)],[k.cyl(3.6,1.4,BLK)]),[fx(1285),fy(457),46.6],n,Y),{zoom:7})}
 {const g=G([k.frame(10.6,27,1,1,2.6,PLATE)],[rb(8.6,25,.3,2,DARK,.05)]);add(M,g,fx(1300),fy(544),55);for(const [id,s,y] of [['ndp','+',519],['ndm','−',569]])part(id,wall(G([rb(8,8.4,2.2,1.4,BTN,.5)],[tx(s,3.4),0,s=='+'?-1:0,2.25]),1300,y,.1),{zoom:6});lab('ND\nFILTER',1300,488,1.8)}
 [['user1','1',519,'USER',487],['user2','2',582,'VIEW',551,OR],['user3','3',647,'INFO',615,OR]].forEach(([id,s,y,n,l,o])=>{part(id,wall(G([rnd()],[tx(s,2.6),0,0,2.55]),1360,y),{zoom:6});lab(n,1360,l,1.9,o)});
 wall(rb(2.2,1.2,1.2,.5,BTN,.2),1389,582);
 [['user4','E.I.S.',519,501],['user5','WFM',571,552],['thumb','THUMBNAIL',621,603,OR]].forEach(([id,n,y,l,o])=>{part(id,wall(sq(),1419,y),{zoom:6});lab(n,1419,l,1.8,o)});lab('4',1444,519,1.9);lab('5',1444,571,1.9);
 part('home',wall(G([k.frame(14.4,11,1.4,1.4,3.2,PLATE)],[rb(10,6.4,1.8,1.4,BTN,.4)],[rb(2.6,1.2,.3,.5,BLK,.05),0,0,1.8]),1419,672),{zoom:6});lab('HOME',1419,649,1.9,OR);
 /* iris dial */
 const dial=(w,h,r)=>{const g=G([k.frame(w+3,h+3,1.2,1.1,1.6,PLATE)],[rb(w+1,h+1,.3,1,DEEP,.05)]),c=k.cyl(r,w,BTN);c.rotation.y=PI/2;add(g,c,-w/2,0,2.6-r);for(let i=0;i<34;i++){const a=i/34*PI*2,b=k.box(w+.1,r*.09,.5,'#141618');add(g,b,0,Math.sin(a)*r,2.6-r+Math.cos(a)*r);b.rotation.x=-a}
  g.traverse(o=>{if(o.isMesh&&o.geometry.type!='x'){}});return g};
 wall(k.frame(25.6,23,.6,.8,2,PLATE),1281,644);part('iris',wall(dial(11.4,17,9.4),1293,643),{zoom:6});lab('IRIS',1258,643,2);lab('PUSH\nAUTO/MANU',1284,694,1.8);
 /* menu, function switch, multidial and exit share one frame */
 wall(plate([[-5.8,-11,2],[-5.8,28,2],[5.8,28,2],[5.8,5,1.6],[13,5.8],[20,5.4,1.6],[20,-5,1.6],[13,-5.4],[5.8,-4.6,1.6],[5.8,-11,2]],.7,PLATE,.2),1360,754);
 part('menu',wall(sq(10.6,7.4),1360,695,.6),{zoom:6});lab('MENU',1397,700,1.8);
 part('dial',wall(dial(5,13.4,7.6),1360,752,.4),{zoom:6});lab('SEL/\nPUSH SET',1404,781,1.7);
 part('exit',wall(sq(10.6,7.4),1404,750,.6),{zoom:6});lab('EXIT',1404,729,1.8);
 part('func',wall(G([k.frame(13,16,1.6,1.2,2.6,PLATE)],[rb(10.6,13.6,.3,2,DARK,.05)],[k.ring(2.3,1.6,.8,BLK)],[k.cyl(1.4,4.6,SIL,{top:1.2}),0,0,.2]),1300,752),{zoom:6});['WB','USER','ISO/dB'].forEach((s,i)=>{const l=tx(s,1.7);wall(l,1258,741+i*11,.12);wall(rect(1.4,.35,.08,'#e9eceb'),1275,741+i*11,.08)});
 /* lock switch */
 {const g=G([k.frame(17,12.4,1.2,1.1,6,PLATE)],[rb(14.6,10,.3,4.8,DARK,.05)],[rb(8.6,5.6,1.8,2.7,BTN,.5),-2,0,.2]);for(const i of [-.7,.7])add(g,rect(.4,3.6,.2,DEEP),-2+i,0,2);part('lock',wall(g,1493,519),{zoom:6});lab('LOCK',1493,494,2);
  const pad=(o)=>G([rb(1.9,1.6,.08,.2,'#e9eceb',0)],[(()=>{const a=[];for(let i=0;i<=10;i++){const u=i/10*PI;a.push([Math.cos(u)*.65,Math.sin(u)*.75,0])}return tube(o?[...a.slice(0,9)]:a,.17,mt('#e9eceb'),.5,16)})(),o?-.9:0,.8,.04]);wall(pad(1),1464,507,.08);wall(pad(0),1526,506,.08)}
 /* audio panel behind a clear door */
 {const a=(o,x,y,d=0)=>add(M,o,x,y,55+d),sh=[[108.6,42,1.6],[108.6,92,1.6],[133,92,2],[151.6,83.4,2],[151.6,80],[157,73,1],[157,54,1],[151.6,48],[151.6,46,2],[139,42,2]];
  a(plate(sh,.4,DARK,.1),0,0);
  [[1,121,78.4,141.4,77],[2,121,55,141.4,56.6]].forEach(([n,sx,sy,kx,ky])=>{const w=G([k.frame(5.4,9.2,.7,.6,.7,PLATE)],[rb(4.2,8,.2,.4,DEEP,.02)],[rb(3.6,2.9,1.5,.4,BTN,.2),0,1.4,.2]);part('ch'+n,a(w,sx,sy,.4),{zoom:5});for(const i of [-1,1])a(k.cyl(.45,.1,'#e9eceb'),sx+4.8,sy+i,.4);
   a(tx('AUTO',1.7),kx-18.8,ky+7.4,.45);a(tx('MANU',1.7),kx-18.8,ky-6.8,.45);a(tx('CH '+n,1.8),kx-10,ky+(n<2?12:-10),.45);
   const g=G([k.ring(7.7,6.4,.8,PLATE)],[k.cyl(6.2,3.6,BTN,{top:5.8})],[k.ring(2.8,2.5,.12,DEEP),0,0,3.6],[rect(.6,2.8,.12,'#e9eceb'),0,4.2,3.6]);for(let i=0;i<20;i++){const u=i/20*PI*2,b=k.box(.5,.5,2.6,'#141618');add(g,b,Math.cos(u)*6.1,Math.sin(u)*6.1,1.9);b.rotation.z=u}part('lv'+n,a(g,kx,ky,.4),{zoom:5});
   for(let i=0;i<=8;i++){const u=(210-i*30)*PI/180;a(k.cyl(i==4?.5:.35,.08,'#e9eceb'),kx+Math.cos(u)*9.4,ky+Math.sin(u)*9.4,.45)}});
  a(tx('AUDIO LEVEL',1.7),138.4,66.8,.45);
  const cl=k.mat('#b9c0cc',{roughness:.1,metalness:0,transparent:true,opacity:.12,depthWrite:false}),lid=k.mesh(new T.ShapeGeometry(k.shape(rc(sh))),cl);lid.castShadow=false;lid.renderOrder=3;lid.raycast=()=>{};a(lid,0,0,4.4);
  a(holed(sh,[sh.map(([x,y,r])=>[mix(133,x,.95),mix(67,y,.95),r])],.7,BLK),0,0,4);for(const y of [84,67,50])a(rb(4.4,9,4.6,.8,PLATE,.5),109.6,y);
  a(rb(1.8,8,4.8,.6,PLATE,.4),157,63.4)}
 part('plamp',wall(G([k.ring(1.5,1,.3,PLATE)],[k.cyl(1,.4,LAMP)]),1484,722),{zoom:4});
 part('power',wall(G([plate([[-10.4,6.6,2],[10.6,6.6,2],[10.6,-1,2],[2,-7.4,2],[-10.4,-7.4,2]],.8,PLATE,.3)],[rb(13,5,.3,2.4,DARK,.05),-1,1,.8],[k.cyl(1.6,1.6,STEEL),-4,1,.9],[k.cyl(1.2,4.4,SIL,{top:1}),-4,1,1]),1493,751),{zoom:6});lab('I',1447,744,2.6);
 {const g=new T.Group;const a=[];for(let i=0;i<=16;i++){const u=PI/2+.7+i/16*(2*PI-1.4);a.push([Math.cos(u)*1.2,Math.sin(u)*1.2,0])}g.add(tube(a,.2,mt('#e9eceb'),.5,30));add(g,rect(.4,1.6,.1,'#e9eceb'),0,1);wall(g,1547,744,.1)}
 {const g=new T.Group;for(let i=-2;i<=2;i++){const b=rb(10-Math.abs(i)*1.6,.7,.3,.3,DEEP,.05);add(g,b,i*.5,i*1.4,0)}const n=[.52,-.42,.74],h=at(g,[fx(1568),fy(766),52.2],[.27,-.53,.8]);h.position.z=52.7;part('speaker',h,{zoom:7})}

 /* ================= front: mount, microphones, inlet ================= */
 const F=(o,x,y,z)=>at(o,[x,y,z],[-1,0,0]);
 const LC=[0,60.8,0];
 {const g=new T.Group;add(g,lz([[43,0],[43,6.4],[42,7.6],[36.6,8.6]],BODY));add(g,k.ring(36.8,28,8.4,BLK));add(g,k.ring(33.4,27.2,1.6,STEEL),0,0,8.2);add(g,lz([[28,9],[27.4,-6],[25,-14],[24,-22]],DARK));
  for(const [a,r,c] of [[90,30.4,RED],[38,29.6],[142,29.6],[218,29.6],[322,29.6],[0,29.6]])add(g,c?k.cyl(1.4,.5,c):screw(1.5,SIL,.7),Math.cos(a*PI/180)*r,Math.sin(a*PI/180)*r,9.7);
  for(const a of [30,150,270])add(g,screw(2,BLK,.8),Math.cos(a*PI/180)*38.6,Math.sin(a*PI/180)*38.6,8);
  add(g,rect(60,60,.4,DEEP),0,0,-13.6);add(g,k.frame(39,26,2,2.2,3,BLK),0,0,-13);add(g,rect(24.6,13,.2,k.mat('#23343a',{roughness:.15,metalness:.4})),0,0,-12.9);
  for(let i=0;i<8;i++)add(g,k.cyl(.7,.8,GOLD),Math.cos((248+i*6)*PI/180)*25.6,Math.sin((248+i*6)*PI/180)*25.6,3);
  k.part('mount',F(g,14.4,LC[1],0),{n:[-1,0,0],zoom:9});
  /* mount cap */
  const c=G([lz([[33.4,0],[33.4,3],[31,8],[29,8.6],[24.6,8.6],[24,7.8],[0,7.6]],PLATE)]);for(let i=0;i<40;i++){const a=i/40*PI*2,b=rb(1.6,3,6,.6,PLATE,.4);add(c,b,Math.cos(a)*31.4,Math.sin(a)*31.4,1.6);b.rotation.z=a}add(c,k.cyl(1,.3,'#e9eceb'),18,20.6,8);const h=F(c,4.6,LC[1],0);k.extra('cap',h);k.part('cap',h,{n:[-1,0,0],zoom:9})}
 {const g=G([k.frame(50.4,23.4,1.6,1.2,2.6,PLATE)],[rb(47.6,20.6,.6,1.6,PLATE,.2)]);F(g,9.4,119.4,0);
  /* seen from the front the control side is on the right: local +x = -z of the world after F, so mirror */
  const f=(o,z,y,d=.6)=>F(o,9.4-d,y,z);
  for(const s of [-1,1]){const q=new T.Group;for(let r=0;r<5;r++)for(let c=0;c<6;c++)add(q,dot(.75,.15),(c-2.5)*2.1+(r%2?.5:-.5),(r-2)*2.1);k.part(s<0?'micr':'micl',f(q,s*11,119.2,.7),{n:[-1,0,0],zoom:5})}
  const tz=(up)=>plate(up?[[-5.4,2.2],[5.4,2.2],[3.6,-2,.6],[-3.6,-2,.6]]:[[-5.4,-2.2],[5.4,-2.2],[3.6,2,.6],[-3.6,2,.6]],1,BLK,.2);
  part('sensor',f(G([tz(1)],[rb(5.4,1.9,.4,.5,GLOSS,.1),0,.2,1]),0,126.4),{zoom:5});part('tallyf',f(G([tz(0)],[rb(5.4,1.9,.4,.5,LAMP,.1),0,-.2,1]),0,112.2),{zoom:5});for(const s of [-1,1])f(k.frame(2.6,2.6,.4,.4,.4,BLK),s*21.4,119.4)}
 {const g=G([rb(38,16,.4,1.4,DEEP,.1)]);for(let i=0;i<8;i++)add(g,rb(1.5,15.6,4,.4,PLATE,.3),(i-3.5)*4.8,0,0);add(g,rb(37,1.4,3.4,.3,PLATE,.2),0,-4.4);k.part('fanin',at(g,[6.2,13.8,0],[-1,.35,0]),{n:[-1,.3,0],zoom:6})}
 /* lens release button and AWB button on the front corner */
 {const s=(d,w)=>[[-9.6+d,-11.4+d],[9-d,-11.4+d],[9.8-d,-8],[9.8-d,8],[9-d,11.4-d],[-9.6+d,11.4-d]].map(([x,y])=>[x,y,w]);const g=G([skin([s(0,0),s(0,4.4),s(1.6,6)],PLATE,{ring:true,lim:.8})],[poly([s(1.6,6)],PLATE)]);k.part('lensrel',at(g,[17,LC[1],45.6],[-.5,0,.86]),{n:[-.6,0,.8],zoom:6})}
 {const h=at(G([k.ring(6.6,5,3,PLATE)],[k.cyl(4.6,3.4,BTN)]),[22.4,36.8,47],[-.8,0,.6]);k.part('user6',h,{n:[-.75,0,.66],zoom:6});at(tx('AWB\n6',1.7),[23.4,46.6,48.6],[-.8,0,.6])}

 /* ================= rear ================= */
 const R=(o,x,y,z)=>at(o,[x,y,z],X),zz=p=>55-(p-225)/4.95,yy=p=>(1042-p)/4.89,rr=(o,px,py,x)=>R(o,x,yy(py),zz(px));
 /* HDMI, USB and service connectors under two hinged covers */
 {rr(rb(13.6,28,.5,.6,PLATE,.1),349,476,140);const h=t.hdmi(15,6.4);h.rotation.z=-PI/2;part('hdmi',rr(G([rb(8.6,17,.5,1,BLK,.1)],[h,0,0,.4]),351,481,140.4),{zoom:5});for(const y of [425,535])rr(screw(1.9,BLK,.8),350,y,140.4);
  rr(rb(43,14,.5,.6,PLATE,.1),495,442,140);
  part('usb',rr(G([k.frame(14.6,6.6,.8,.5,1.6,SIL)],[rect(13,5,.2,DEEP)],[rect(11,1.8,1.5,'#33373a'),0,1]),484,448,140.4),{zoom:5});
  part('service',rr(G([plate([[-3.9,1.9,.5],[3.9,1.9,.5],[3.9,-.4,.5],[2.9,-1.9,.4],[-2.9,-1.9,.4],[-3.9,-.4,.5]],1.4,SIL,.1)],[plate([[-3.2,1.3],[3.2,1.3],[3.2,-.3],[2.4,-1.3],[-2.4,-1.3],[-3.2,-.3]],.2,DEEP,0),0,0,1.35],[rect(4.4,.8,.5,'#33373a'),0,.1,1.3]),564,458,140.4),{zoom:5});rr(screw(1.7,BLK,.8),579,416,140.4);
  rr(tx('USB 2.0 HOST',1.7,{color:'#6c7173'}),484,424,140.55);rr(tx('SERVICE',1.5,{color:'#6c7173'}),564,440,140.55);
  const cv=(z0,z1,s,h)=>{const w=z1-z0,g=G([rb(w-.8,h,3.4,1,PLATE,.7),0,h/2],[tx(s,2.6,{color:'#5d6264'}),0,h*.58,3.45],[rb(9,2,1.4,.6,PLATE,.3),0,h-1,3]);return at(g,[137.4,134,(z0+z1)/2],[.8,-.6,0],[.6,.8,0])};cv(22.7,37.8,'HDMI',16);cv(-21.8,22.4,'USB 2.0',16)}
 rr(rb(9.4,2.4,.8,.5,DARK,.2),501,498,166.2);
 /* air outlet and battery bay */
 {const g=new T.Group;g.add(at(rb(44,16,.5,.5,DEEP,.1),[139.4,98,-.8],X,Y,g));for(let i=0;i<8;i++)g.add(at(rb(1.3,15,8,.3,PLATE,.2),[138.6,98,20-i*5],X,Y,g));g.add(at(rb(38,1.2,7,.3,PLATE,.2),[138.6,97,3],X,Y,g));k.part('fanout',g,{n:X,zoom:6});
  k.part('battrel',R(rb(14.6,14.4,24,2.6,BTN,1.2),140,98.4,-16.6),{n:X,zoom:6});
  const b=new T.Group,q=(o,x,y,z)=>b.add(at(o,[x,y,z],X,Y,b));q(rb(44,60,.6,.6,DARK,.1),132.6,60,-.8);
  for(const y of [75.6,47])for(const s of [-1,1])q(rb(5.8,5.6,8,.6,PLATE,.4),133,y,s*18.8-.8);for(const s of [-1,1])q(G([k.frame(4.4,7,1.6,.8,.6,PLATE)],[rb(2.8,5,.6,.4,BLK,.1)]),133,81.6,s*20-.8);
  q(G([k.frame(8.6,9.4,1.6,1.2,.8,PLATE)],[rb(6,3,.8,.5,BLK,.2),0,-2]),133,84.6,-.4);q(k.ring(2.3,1.8,.4,PLATE),133,70,-.6);
  for(let i=0;i<4;i++)q(rect(.8,3,1.6,GOLD),133,28,2.4-i*1.8);q(rb(23,4.4,.8,.5,BLK,.2),132.6,28,-1);k.part('batt',b,{n:X,zoom:9});
  for(const p of [404,587])rr(screw(1.9,BLK,.8),p,936,167.4);for(const y of [989,1006])R(rb(11.4,1.2,.5,.6,PLATE,.2),133.4,yy(y),0)}
 /* memory cards */
 {rr(rb(22.6,55.6,.4,1.2,PLATE,.1),319,708,160);rr(rb(20.6,19.6,.4,.6,BLK,.1),321,708,160.3);
  const s=(id,px,y0,y1)=>part(id,rr(G([k.frame(3.2,(y1-y0)/4.89+1.4,.8,.5,.6,BLK)],[rect(1.8,(y1-y0)/4.89-.2,.2,DEEP)]),px,(y0+y1)/2,160.7),{zoom:5});s('slot1',310,608,743);s('slot2',337,671,805);
  const l=(id,px,py)=>part(id,rr(G([k.ring(1.7,1.2,.4,BLK)],[k.cyl(1.2,.4,LED)]),px,py,160.4),{zoom:4});l('led1',332,623);l('led2',316,792);
  for(const [s2,px,py] of [['1',345,606],['2',303,811]])rr(G([rb(2.8,3,.1,.5,'#e9eceb',0)],[k.text(s2,{h:2.1,color:'#14171a'}),0,0,.15]),px,py,160.7);
  for(const [x,y] of [[283,631],[284,783]])rr(screw(1.8,BLK,.7),x,y,160.4);
  /* the door, open */
  const d=new T.Group;d.add(at(rb(13,73,3,3,PLATE,.8),[164.5,67,63.6],X,Y,d));d.add(at(rb(6,50,.6,1,DEEP,.1),[166,67,63.8],X,Y,d));for(const y of [92,42])d.add(at(screw(1.8,BLK,.6),[166,y,63.4],X,Y,d));M.add(d);k.part('carddoor',d,{n:[1,0,.1],zoom:8});for(const y of [97,41.4])M.add(tube([[160.4,y,40],[165,y,48],[165,y,57]],.35,STEEL))}
 part('user7',rr(sq(10.6,7),341,935,169.4),{zoom:5});rr(tx('SLOT SEL',1.7),341,908,169.5);rr(tx('7',1.9),312,943,169.5);part('tallyr',rr(G([k.frame(7.4,3.6,.8,.6,1.4,PLATE)],[rb(5,1.6,.5,.7,LAMP,.1)]),341,972,169.4),{zoom:5});
 /* panel with headphone, SDI, time code and power */
 {const n=[.955,0,-.3],xs=z=>164-(-24-z)*.314,o=(q,z,y,d=0)=>at(q,[xs(z)+n[0]*d,y,z+n[2]*d],n),xw=z=>xs(z);
  const sec=(y,i)=>[[149,y,-24],[164-i,y,-24],[xw(-49.6)-i,y,-49.6],[146,y,-52],[140,y,-44]];const a=sec(18,3),b=sec(21,0),c=sec(109,0),d=sec(114,5);M.add(skin([a,b,c,d],BODY,{ring:true,lim:.8}));M.add(poly([a.slice().reverse(),d],BODY));
  o(rb(23,84,.5,2,PLATE,.1),-37.2,64,-.2);
  part('phones',o(G([k.ring(4,3,1.6,NI)],[jack(3)]),-38.3,95),{zoom:5});part('sdi',o(bnc(true,12.4),-43,76.5),{zoom:5});part('tc',o(bnc(true,12.4),-43,58.5),{zoom:5});
  o(k.frame(13.6,33.6,.9,.8,6.4,PLATE),-43,67.5,.1);
  part('dcin',o(G([k.ring(4.1,3.1,1.2,BLK)],[dot(3.1,.2)],[k.ring(1.7,1,.9,BLK)],[k.cyl(.6,1,GOLD)]),-37,39),{zoom:5});
  o(tx('SDI\nOUT',1.8),-32.4,80,.4);o(tx('TC\nIN/OUT',1.8),-32.4,54.6,.4);o(tx('DC IN 12V',1.7),-37,47,.4);
  {const g=new T.Group,a2=[];for(let i=0;i<=12;i++){const u=i/12*PI;a2.push([Math.cos(u)*1.4,Math.sin(u)*1.5,0])}g.add(tube(a2,.2,mt('#e9eceb'),.5,20));for(const s of [-1,1])add(g,rb(.7,1.5,.1,.3,'#e9eceb',0),s*1.4,-.5);o(g,-38.3,102,.4)}
  for(const [z,y] of [[-30,105.6],[-48,90],[-30,67.6],[-48,45.4],[-30,27]])o(screw(1.7,BLK,.7),z,y,.3);
  /* block with the two XLR connectors */
  const N=[.973,0,-.23],bx=(y,i)=>[[104.5,y,-43],[109.7+i,y,-54.4],[117+i,y,-73.9+i*2],[141.6-i,y,-80+i*2],[148.6-i,y,-51],[150,y,-43]],B=[bx(31,7),bx(35,1),bx(96,1),bx(102,8)];M.add(skin(B,BODY,{ring:true,lim:.78}));M.add(poly([B[0].slice().reverse(),B[3]],BODY));
  const Q2=(q,y,z,d=0)=>at(q,[141.6+(z+80)*.236+N[0]*d,y,z+N[2]*d],N);
  const xlr=()=>{const g=G([k.ring(9.9,8.4,1.4,NI)],[k.ring(8.4,7.4,1.8,BLK)],[k.cyl(7.4,.6,BLK)]);for(const i of [0,1,2]){const b=PI+(i-1)*PI/2;add(g,k.ring(1.7,1,.8,SIL),Math.cos(b)*3.8,Math.sin(b)*3.8,.6);add(g,dot(1,.2),Math.cos(b)*3.8,Math.sin(b)*3.8,.6)}add(g,rb(7,8.4,2.4,1.4,STEEL,.6),12,0,.2);return g};
  [['xlr1',77,'AUDIO INPUT 1',88.6],['xlr2',53,'AUDIO INPUT 2',41.2]].forEach(([id,y,s,l])=>{part(id,Q2(xlr(),y,-62.6,.8),{zoom:6});Q2(tx(s,1.8),l,-65,1);for(const [dz,dy] of [[-10.6,9.4],[9,-9.4]])Q2(screw(1.4,BLK,.5),y+dy,-65+dz,.8)})}

 /* ================= grip side ================= */
 const Lx=p=>(1298-p)/4.72,Ly=p=>(1240-p)/4.774,W=-44.8,S=(o,px,py,d=0)=>at(o,[Lx(px),Ly(py),W-d],[0,0,-1]);
 {const q=[[1038,625],[1038,688],[904,800],[868,800],[866,745],[752,668],[752,625]].map(([x,y])=>[-Lx(x),Ly(y)]);const h=new T.Group;h.rotation.y=PI;M.add(h);
  /* recess with the LCD connector */
  const n=[0,.42,-.9];const pt=(px,py,d=0)=>{const y=Ly(py);return [Lx(px),y,-lerp(y,[[90,44.6],[108,44.2],[118.6,41],[128,35.6],[134,34]])-d]};
  M.add(poly([[[1034,632],[1034,686],[904,796],[872,796],[868,742],[756,664],[756,632]].map(([x,y])=>pt(x,y,.5))],DARK));
  const c=G([rb(26,7.4,3,1.6,PLATE,.5)],[rb(22,3.6,.3,.8,DEEP,.05),0,0,3]);for(let i=0;i<20;i++)add(c,rect(.4,.8,.3,GOLD),(i-9.5)*1,.8,3.2);const p=pt(806,714,0);k.part('lcdterm',at(c,p,[-.55,.5,-.67],[.82,.57,0]),{n:[-.3,.5,-.8],zoom:7})}
 {const n=[0,.6,-.8];k.part('hook',at(G([k.ring(4.8,2.4,.8,PLATE)],[k.cyl(2,6,SIL)],[screw(4.2,SIL,2.4),0,0,5.6]),[43,125.4,-41.4],n),{n:[-.2,.6,-.8],zoom:6})}
 {/* grip mount */
  const g=G([k.ring(29,27.8,.8,PLATE)],[k.ring(27.6,20,3.2,PLATE)],[k.cyl(20,.6,DARK)]);for(const a of [45,135,225,315])add(g,screw(1.6,SIL,.4),Math.cos(a*PI/180)*23.6,Math.sin(a*PI/180)*23.6,3.1);for(const a of [0,130,235])add(g,screw(3,SIL,.6),Math.cos(a*PI/180)*12.6,Math.sin(a*PI/180)*12.6,.6);for(const a of [88,205,330]){const b=rb(12,4,2.2,.6,PLATE,.4);add(g,b,Math.cos(a*PI/180)*18.6,Math.sin(a*PI/180)*18.6,.8);b.rotation.z=a*PI/180-PI/2}add(g,rb(2,4,.4,.8,'#e9eceb',.05),0,25.4,3.1);
  part('gripmount',S(g,992,1016),{zoom:8})}
 {const g=G([rb(16.4,33,.4,1,DEEP,.1)]);for(let i=0;i<13;i++)add(g,rb(16,1.2,2,.3,PLATE,.2),0,(i-6)*2.6,0);S(g,1158,1095)}
 part('griprel',S(G([k.ring(5.6,4.4,1.2,PLATE)],[k.cyl(4.2,2.2,BTN)]),885,1120),{zoom:6});
 k.part('remote',at(G([rb(12,7,1,1,PLATE,.2)],[k.ring(2.6,1.3,1.4,BLK)],[dot(1.3,.3)]),[113.4,9.6,-42.4],[0,-1,-.35],[0,0,1]),{n:[.1,-.8,-.6],zoom:6});
 part('gclamp',S(G([rb(12.4,3.4,5,1,BLK,.5),0,2],[rb(12.4,5,1.4,1,BLK,.4),0,0,4]),989,1220),{zoom:6});
 /* cable clamps on the rear corner */
 {const b=new T.Group,q=new T.Group,n=[.45,.5,-.74],u=[.4,.7,.6],home=at(new T.Group,[131,113,-42],n,u);home.add(b);home.add(q);b.add(G([rb(13,24,2,1,PLATE,.4),0,0,0],[screw(2.7,SIL,.8),0,-2,2]));
  const cc=(r)=>{const a=[];for(let i=0;i<=14;i++){const v=-.5+i/14*(PI+1);a.push([Math.cos(v)*r,Math.sin(v)*r])}const w=[];const rows=[-6,6].map(z=>a.map(([x,y])=>[z,y,x]));return skin(rows,BLK,{lim:.5})};
  const h1=add(b,cc(4),0,10,6),h2=add(q,cc(3.6),0,-13,6);add(b,rb(13,2.4,6,.6,BLK,.4),0,10,1);add(q,rb(13,2.4,6,.6,BLK,.4),0,-13,1);k.part('hdmiclamp',b,{n,zoom:6});k.part('micclamp',q,{n,zoom:6})}

 /* ================= top and underside ================= */
 const U=(o,x,z,y=133)=>at(o,[x,y,z],Y,[-1,0,0]),hole=r=>G([k.ring(r+1.4,r,.7,STEEL)],[dot(r,.2)]);
 slab([[24,133],[24,134.2],[131,134.2],[131,133]],-36.6,37,PLATE,.2);
 {const g=new T.Group;for(const x of [56.3,82,107.4])for(const z of [-25.6,25.6])g.add(at(hole(3.2),[x,134.2,z],Y,[-1,0,0],g));for(const x of [73.6])for(const z of [-25.6,25.6])g.add(at(k.ring(2,1.2,.3,PLATE),[x,134.2,z],Y,[-1,0,0],g));M.add(g);k.part('tophole',g,{n:Y,zoom:8})}
 for(const [x,z] of [[13,-19],[107,19.4]])k.part('strap',U(G([k.frame(7,18,4.6,1.6,2,STEEL)]),x,z,132.8),{n:[0,1,Math.sign(z)*.6],zoom:6});
 {const D=(o,x,z)=>at(o,[x,0,z],[0,-1,0],[1,0,0]);D(rb(44,40,.6,1,BODY,.1),100,-13.6);const g=new T.Group;for(const [x,r] of [[39.3,3.2],[53.6,3.2],[68.2,4.8]])g.add(at(hole(r),[x,0,0],[0,-1,0],[1,0,0],g));M.add(g);k.part('tripod',g,{n:[0,-1,.2],zoom:8});D(k.frame(5.6,26,.8,1,2.6,PLATE),120.6,24.6);
  for(const [x,z] of [[21.6,21.4],[21.6,-23],[32.6,11.4],[74.4,11.4],[125,12],[74.4,-8.4],[125,2],[129.6,-23],[38.3,30.6],[38.3,-30.6]])D(screw(1.8,BLK,.4),x,z)}

 /* ================= handle ================= */
 const H=new T.Group;M.add(H);const hx=p=>(p-711)/4.718,hy=p=>(1015-p)/4.78,hp=a=>a.map(([x,y,r])=>[hx(x),hy(y),r]);
 {const o=hp([[523,155,3],[552,97,2],[1275,97,8],[1434,240,8],[1388,368,4],[1355,376],[882,376],[720,296,8],[676,250,6],[666,231,2],[552,184,3]]),h=hp([[741,214,10],[768,190,8],[806,177,10],[846,188],[1255,192,12],[1333,268,16],[1337,304,16],[1302,352,6],[938,352,6],[747,261,4]]);
  const s=k.shape(rc(o));s.holes.push(new T.Path(rc(h).map(p=>new T.Vector2(...p))));const m=k.mesh(new T.ExtrudeGeometry(s,{depth:26.4,bevelEnabled:true,bevelSize:1.8,bevelThickness:1.8,bevelOffset:-1.8,bevelSegments:3,curveSegments:18}),BODY);t.lay(m.geometry);const g=new T.Group;add(g,m,0,0,-13.2);H.add(g);k.part('handle',g,{n:[0,.3,1],zoom:13});
  for(const s2 of [-1,1]){const n=[0,0,s2],q=(e,px,py,d=0)=>at(e,[hx(px),hy(py),s2*(15+d)],n,Y,H);const w=(a,b,c,d2,r=3)=>{const [x0,y0,x1,y1]=[hx(a),hy(b),hx(c),hy(d2)],L=Math.hypot(x1-x0,y1-y0),f=k.frame(L,r,.8,.5,1.4,PLATE),h2=q(f,(a+c)/2,(b+d2)/2,-.2);f.rotation.z=s2*Math.atan2(y1-y0,x1-x0)};w(664,126,1150,126,4);w(1280,146,1366,220,4);if(s2>0)w(1166,122,1262,122,2.6);
   const ros=(id,px,py)=>{const g2=G([k.ring(8.8,8.2,2,PLATE)],[k.cyl(8.2,1.8,BLK)],[k.ring(3.6,2.9,2,SIL)],[dot(2.9,1.9)]);for(let i=0;i<8;i++){const a=i*PI/4;add(g2,dot(1.3,1.9),Math.cos(a)*5.9,Math.sin(a)*5.9);add(g2,k.ring(1.5,1.3,1.95,PLATE),Math.cos(a)*5.9,Math.sin(a)*5.9)}k.part(id,q(g2,px,py),{n,zoom:6})};ros(s2>0?'lcdmount':'micmount',606,148);ros('hacc',1390,262);if(s2<0)for(const x of [556,656])q(dot(1.6,.2),x,140)}}
 {const c=(id,x0,x1)=>{const y=hy(97),g=new T.Group,q=(o,dx,dz,d=0)=>g.add(at(o,[(x0+x1)/2+dx,y+d,dz],Y,[-1,0,0],g));q(rb(21,x1-x0+1,.8,1,PLATE,.2),0,0,-.2);for(const s of [-1,1]){q(rb(2,x1-x0,3.2,.4,SIL,.3),0,s*9.6);q(rb(4,x1-x0,1,.4,SIL,.3),0,s*8.2,2.4)}for(const [a,b] of [[-6,0],[5,4],[5,-4]])q(screw(1.5,SIL,.4),a,b,.6);H.add(g);k.part(id,g,{n:Y,zoom:6})};c('shoe',-17.5,3);c('shoe',99.4,124.6);
  const y=hy(97),g=new T.Group;g.add(at(rb(17,33,.5,1.4,PLATE,.2),[73,y-.1,0],Y,[-1,0,0],g));g.add(at(hole(3.2),[65.7,y+.3,0],Y,[-1,0,0],g));g.add(at(hole(4.8),[79.8,y+.3,0],Y,[-1,0,0],g));H.add(g);k.part('hhole',g,{n:Y,zoom:6})}
 for(const x of [58.2,107]){const g=G([k.cyl(12.2,9,PLATE,{top:11.6})],[k.cyl(9,.5,DARK),0,0,8.8]);for(let i=0;i<44;i++){const a=i/44*PI*2,b=k.box(.7,.7,8,'#141618');add(g,b,Math.cos(a)*12,Math.sin(a)*12,4.4);b.rotation.z=a}k.part('hscrew',at(g,[x,hy(352),0],Y,[-1,0,0],H),{n:[0,.6,1],zoom:7})}
 {const g=new T.Group;for(const s of [-1,1]){const a=[];for(let i=0;i<=16;i++){const v=.9+i/16*(2*PI-1.8)-PI/2;a.push([Math.cos(v)*3.4,Math.sin(v)*3.4])}g.add(add(new T.Group,skin([-6.5,6.5].map(z=>a.map(([x,y])=>[x,y,z])),BLK,{lim:.4}),s*4.2,0,0))}g.add(rb(4,5,13,.6,BLK,.3));g.children.at(-1).position.set(0,3.6,-6.5);g.rotation.z=-.47;g.position.set(hx(745),hy(337),0);const w=new T.Group;w.add(g);H.add(w);k.part('lcdclamp',w,{n:[-.1,-.1,-1],zoom:6})}

 /* ================= LCD monitor unit ================= */
 {const L=new T.Group;M.add(L);const A=new T.Group;L.add(A);
  A.add(at(plate([[-11,12],[11,12],[10,-34,4],[-10,-34,4]],5,PLATE,.6),[-22.3,183,17],Z,Y,A));
  A.add(at((()=>{const g=G([k.cyl(12,12,BLK,{top:11.4})],[k.cyl(9,.4,PLATE),0,0,12]);for(let i=0;i<40;i++){const a=i/40*PI*2,b=k.box(.8,.8,11,'#141618');add(g,b,Math.cos(a)*11.8,Math.sin(a)*11.8,6);b.rotation.z=a}return g})(),[-22.3,183,22],Z,Y,A));
  A.add(at(k.cyl(11.4,15,PLATE,{top:9.6}),[-24,159.6,21],Z,Y,A));A.add(at(G([k.cyl(11.4,27.6,PLATE)],[k.ring(9.6,8.6,1,BLK),0,0,27.4],[k.cyl(8.4,3,BLK),0,0,27.4]),[-24,159.6,35],Z,Y,A));
  A.add(add(new T.Group,rb(22,22,24,1.4,PLATE,.8),-35.6,159.8,35.4));A.add(add(new T.Group,rb(22.4,1.2,24.4,.3,DEEP,0),-35.8,160.4,35.2));
  A.add(at((()=>{const g=G([k.cyl(9.6,16,BLK,{top:10.4})]);for(let i=0;i<36;i++){const a=i/36*PI*2,b=k.box(.8,.8,14.6,'#141618');add(g,b,Math.cos(a)*10,Math.sin(a)*10,7.6);b.rotation.z=a}return g})(),[-35,133,47.3],Y,X,A));A.add(at(k.cyl(10,2.4,STEEL),[-35,170.6,47.3],Y,X,A));
  k.part('lcdatt',A,{n:[-.6,.2,.8],zoom:8});
  /* turning head and monitor: local x = away from the head, screen on local -z */
  const J=new T.Group;J.position.set(-35,0,47.3);J.rotation.y=window.EVA_POSE?0:-PI/2;L.add(J);
  J.add(plate([[-10.4,173,1],[-10.4,192,2],[9,221.6,3],[16,221.6],[16,173]],17,PLATE,1.4));J.children.at(-1).position.z=-8.5;J.children.at(-1).name='head';k.part('lcdatt',J.children[0],{n:[-.6,.2,.8],zoom:8});
  {const s=k.mesh(new T.SphereGeometry(9.4,32,20),PLATE);s.position.set(10.6,204,0);J.add(s)}{const c=k.cyl(7,5,BLK);c.rotation.y=PI/2;c.position.set(14,204,0);J.add(c)}
  const N=new T.Group;J.add(N);N.position.set(0,0,0);
  const w=105.4,h=65,cx=18+w/2,cy=203.6;const bz=(o,x,y,z,b)=>{const e=new T.Group;e.position.set(x,y,z);if(b)e.rotation.y=PI;e.add(o);N.add(e);return e};
  bz(rb(w,h,13.6,5,PLATE,2.4),cx,cy,-6.6);bz(plate([[-w/2+4,-h/2+14],[-w/2+4,h/2-16],[w/2-6,h/2-16],[w/2-6,-h/2+14]],.4,PLATE,.1),cx,cy,6.8);
  bz(k.frame(w-3,h-3,3,4,4,BLK),cx,cy,-6.4,1);bz(rb(w-9,h-9,1.2,1.4,BLK,.2),cx,cy,-6.4,1);
  const scr=bz(rb(76.2,45.7,.4,.4,GLOSS,.05),cx,cy-1,-7.6,1);
  k.part('lcd',N,{n:window.EVA_POSE?[0,0,-1]:X,zoom:9});
  bz(k.mesh(new T.SphereGeometry(.01,4,4),BLK),cx,cy,0);
  /* hood, folded open */
  const hd=new T.Group;J.add(hd);const B=-9.6,E=-58;hd.add(poly([[[cx-51,cy+31,B],[cx-51,cy+35,E],[cx+51,cy+35,E],[cx+51,cy+31,B]],[[cx-51,cy+33,B],[cx+51,cy+33,B],[cx+51,cy+37,E],[cx-51,cy+37,E]],[[cx-51,cy+35,E],[cx-51,cy+37,E],[cx+51,cy+37,E],[cx+51,cy+35,E]]],BLK));
  for(const s of [-1,1])hd.add(poly([[[cx+s*50,cy+31,B],[cx+s*50,cy+35,E],[cx+s*49,cy+4,E+8],[cx+s*49,cy-28,B]]],BLK));if(!window.EVA_POSE){k.extra('nohood',hd,true);k.part('hood',hd,{n:[.8,.5,0],zoom:10})}else hd.visible=false;
  const mr=new T.Group;J.add(mr);mr.add(at(G([k.frame(16,5,.8,.7,1,PLATE)],[rb(13.6,3,.3,.6,DEEP,.05)],[rb(4.6,2.6,1.4,.4,BTN,.2),-3.6,0,.2]),[96,171.2,0],[0,-1,0],Z,mr));k.part('mirror',mr,{n:[.4,-.8,.2],zoom:6});
  /* cable */
  const cb=new T.Group;J.add(cb);cb.add(plate([[51.6,176],[84.6,176],[78.6,158.6,1.4],[55,155.4,1.4]],11,PLATE,1));cb.children[0].position.z=-5.5;const bt=at(G([k.cyl(5.6,3,PLATE)],[k.cyl(5,11,RUB,{top:3.8}),0,0,2]),[55.4,161.4,0],[-1,-.24,0],Y,cb);for(let i=0;i<4;i++)add(bt,k.ring(5.3-i*.3,4,1.2,BLK),0,0,4+i*2.2);
  cb.updateMatrixWorld(true);J.updateMatrixWorld(true);const e=M.worldToLocal(J.localToWorld(new T.Vector3(42.6,158.3,0))).toArray(),e2=M.worldToLocal(J.localToWorld(new T.Vector3(34,155,0))).toArray();
  const cbl=tube([e,e2,window.EVA_POSE?[-20,150,40]:[-33,146,68],[-20,142,34],[-2,137.6,12],[6,141.6,0],[6,141,-14],[14,140,-34],[44,146,-48],[74,142,-52],[90,126,-50],[97,117.4,-48.6]],2.7,RUB,.5,200);L.add(cbl);
  L.add(at(G([k.cyl(4.6,8,RUB,{top:4}),0,0,8],[rb(17,9,9,2,PLATE,1)]),[104,109.6,-45.6],[-.62,.66,-.42],[.7,.7,0]));
  k.part('lcdcable',cbl,{n:[-.5,.3,-.8],zoom:10});if(!window.EVA_POSE)k.extra('nolcd',L,true)}

 /* ================= grip ================= */
 {const V=new T.Group;M.add(V);const C=[42,-84],n=72,OUT=[[-3.7,-83],[-1,-90],[6.6,-99],[26,-105.4],[45.5,-111.7],[51,-117],[57,-121.4],[68,-126],[79,-128.4],[87,-126.4],[97.4,-115.4],[96,-112.4],[91.4,-110.4],[78,-104],[68,-99.6],[64.4,-95],[65,-90],[74,-84],[84,-77.4],[89.6,-71.6],[90,-60],[89.4,-52],[73,-50.8],[57,-51.6],[38,-55.6],[18,-62.8],[6,-70],[-.6,-76.4]];
  const ray=a=>{const c=Math.cos(a),s=Math.sin(a);let b=0;OUT.forEach((p,i)=>{const q=OUT[(i+1)%OUT.length],x1=p[0]-C[0],z1=p[1]-C[1],dx=q[0]-p[0],dz=q[1]-p[1],d=c*dz-s*dx;if(Math.abs(d)<1e-9)return;const r=(x1*dz-z1*dx)/d,u=(x1*s-z1*c)/d;if(u>=-1e-6&&u<=1.000001&&r>0)b=Math.max(b,r)});return b};
  const R0=Array.from({length:n},(_,i)=>ray(i/n*PI*2)),st=(y)=>{const cx=lerp(y,[[2,37],[30,36],[60,34],[84,36]]),rx=lerp(y,[[2,23],[8,27.4],[30,29],[60,28],[84,33]]),z0=lerp(y,[[2,-100.6],[14,-106.4],[40,-111],[60,-112.4],[84,-110]]),z1=lerp(y,[[2,-77],[8,-69.4],[30,-68.6],[69,-68],[84,-62]]),cz=(z0+z1)/2,rz=(z1-z0)/2;return Array.from({length:n},(_,i)=>{const a=i/n*PI*2,c=Math.cos(a),s=Math.sin(a),e=.82;return [cx+Math.sign(c)*Math.abs(c)**e*rx,cz+Math.sign(s)*Math.abs(s)**e*rz]})};
  const hd=(f,y)=>R0.map((r,i)=>{const a=i/n*PI*2;return [C[0]+Math.cos(a)*r*f,C[1]+Math.sin(a)*r*f]});
  const hy2=(p,y)=>{const tip=Math.max(0,Math.min(1,(-104-p[1])/22));return y-tip*10*Math.max(0,(y-86)/28)};
  const rows=[];const push=(y,p,tilt)=>rows.push(p.map(q=>[q[0],tilt?hy2(q,y):y,q[1]]));
  push(114,hd(.02),1);push(114,hd(.9),1);push(113,hd(.965),1);push(110.6,hd(.99),1);push(106,hd(1),1);push(98,hd(1),1);push(92,hd(.985),1);
  for(const [y,f] of [[88,.82],[84.6,.55],[80,.25],[74,.06]]){const a=hd(.97),b=st(y);push(y,a.map((q,i)=>[mix(b[i][0],q[0],f),mix(b[i][1],q[1],f)]))}
  for(const y of [68,60,50,40,30,20,12,7,4])push(y,st(y));push(2.4,st(2).map(q=>[mix(37,q[0],.9),mix(-89,q[1],.9)]));push(2.3,st(2).map(q=>[mix(37,q[0],.02),mix(-89,q[1],.02)]));
  const g=skin(rows,GRIP,{ring:true,lim:.6,flip:true});V.add(g);k.part('grip',g,{n:[0,.2,-1],zoom:13});
  const q=(id,o,p,nn,u=Y)=>k.part(id,at(o,p,nn,u,V),{n:nn,zoom:7}),rb2=(r,m=BTN)=>G([k.ring(r+1.4,r,1,PLATE)],[k.cyl(r-.2,1.6,m)]);
  q('user8',rb2(4.6),[7.3,113.4,-87.4],Y,[-1,0,0]);at(tx('EXIT',1.6),[7.4,114.2,-95.4],Y,[-1,0,0],V);at(tx('8',1.6),[13.6,114.2,-87.4],Y,[-1,0,0],V);
  q('grec',G([k.ring(8,6.4,1.4,PLATE)],[k.ring(6.4,4.4,1.8,RED)],[k.cyl(4.4,1.6,BLK)]),[48.6,113,-68],[-.1,.96,.26],[-1,0,0]);q('gmenu',rb2(4.4),[59.4,113,-60.8],[-.1,.96,.26],[-1,0,0]);
  {const d=dial(10.4,13,6.4),h=new T.Group;d.rotation.z=PI/2;h.add(d);q('gdial',h,[-2.6,96,-87.4],[-1,.05,-.1])}
  q('user9',rb2(5),[17.6,46,-72.4],[-.62,0,.78]);at(tx('9',1.6),[16,54,-72.6],[-.62,0,.78],Y,V);
  /* collar with rotation lever */
  {const c=G([k.cyl(22.6,17,GRIP)],[k.ring(23.4,21,3,PLATE),0,0,16.4],[k.cyl(20,3.6,PLATE),0,0,17]);for(const a of [40,160,280]){const b=rb(12,4,1.6,.6,STEEL,.3);add(c,b,Math.cos(a*PI/180)*19.6,Math.sin(a*PI/180)*19.6,18.8);b.rotation.z=a*PI/180-PI/2}k.part('collar',at(c,[64.8,47.4,-69],Z,Y,V),{n:[.5,.3,-.3],zoom:8});
   const a=35*PI/180,p=[64.8+Math.cos(a)*22.8,47.4+Math.sin(a)*22.8,-61],nn=[Math.cos(a),Math.sin(a),0];q('lever',G([k.frame(11,11,1.4,1.4,1,PLATE)],[rb(8.2,8.2,.3,.6,DEEP,.05)],[plate([[-3.6,-3.6],[-3.6,3.6],[3.2,3.6],[1.6,-3.6]],2.6,BTN,.4)]),p,nn,[-Math.sin(a),Math.cos(a),0]);at(tx('UNLOCK',1.5),[64.8+Math.cos(1.25)*23,47.4+Math.sin(1.25)*23,-60.6],[Math.cos(1.25),Math.sin(1.25),0],[0,0,-1],V)}
  /* cable to the REMOTE connector */
  {const c=new T.Group;c.add(tube([[50,24,-70],[42,14,-64],[48,7,-54],[65,5.4,-48.6],[90,6,-47],[104,5.4,-45.4]],1.6,RUB,.5,90));c.add(at(G([k.cyl(2.6,9,RUB,{top:3.4})],[rb(6.4,7,6.4,2,RUB,1),0,0,8]),[101,5.2,-45.6],[1,0,0.02],Y,c));V.add(c);k.part('gcable',c,{n:[0,-.4,-1],zoom:8})}
  /* belt */
  {const pt=[[82,108,-119],[88,106,-131],[82,92,-141],[66,66,-144],[50,38,-136],[40,18,-124],[37,6,-108],[37,3,-98]],cv=new T.CatmullRomCurve3(pt.map(p=>new T.Vector3(...p))),r=[[],[],[],[]];for(let i=0;i<=60;i++){const u=i/60,p=cv.getPoint(u),w=lerp(u,[[0,7],[.14,8],[.3,19],[.6,19],[.85,9],[1,8]]),d=new T.Vector3(.8,.25-.25*u,.15).normalize();for(const [j,s,o] of [[0,-1,0],[1,1,0],[2,1,2.6],[3,-1,2.6]])r[j].push([p.x+d.x*s*w,p.y+d.y*s*w-(u<.12?o*.3:0),p.z+d.z*s*w-o])}const b=skin([...r,r[0]],BELT,{lim:.8});V.add(b);k.part('belt',b,{n:[.2,.1,-1],zoom:12})}
  k.extra('nogrip',V,true)}
 return M};
