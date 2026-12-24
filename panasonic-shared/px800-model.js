/* Panasonic AJ-PX800 and AJ-PX380, 3D model: both cameras have the same body, the memory card compartment differs.
   Built in millimetres inside one group that is scaled by 1/30. The control side and the front are measured on the dimension drawing in the
   operating instructions (AJ-PX800 page 214, AJ-PX380 page 220); the grip side, the rear and the top are worked out from the perspective figures
   of the parts chapter; print and colours follow the photographs in the brochure.
   x = distance from the front of the lens mount towards the rear, y up from the underside, z from the lens axis: + is the control side.
   PX800_BUILD(k, {micro}) : micro = two microP2 slots and one P2 slot (AJ-PX380) in place of two P2 slots. */
window.PX800_BUILD=(k,opt={})=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,INK,solid,skin,rc,rb,rect,holed,G,tx,mix,lerp,screw,bnc,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-175/30,-134/30,0);k.scene.add(M);
 const BODY=rough('#141615','body8',{roughness:.6,metalness:.15}),PLATE=rough('#1a1c1c','plate',{roughness:.55,metalness:.15}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#2b2e32',{roughness:.55}),RIB=mt('#17191b',{roughness:.7}),PAD=rough('#141517','pad',{roughness:.95,metalness:0}),RED=mt('#b92c12',{roughness:.45}),LAMP=mt('#4a1c1c',{roughness:.25}),TEAL=mt('#1f9c86',{roughness:.5}),GREEN=mt('#3d9a55',{roughness:.4}),ORANGE=mt('#d98a2b',{roughness:.4}),TE='#17b596',OR='#e2933a';
 const X=[1,0,0],Z=[0,0,1],Y=[0,1,0],FW=[-1,0,0],NZ=[0,0,-1];
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),A=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,A);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(A,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97,home=M)=>{const o=solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);home.add(o);return o};
 const cap=(ring,c,m)=>M.add(solid(ring.flatMap((p,i)=>[...p,...ring[(i+1)%ring.length],...c]),m,.8));
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP),bar=(w,h,m=INK)=>rect(w,h,.08,m);
 const well=(r,m=PLATE)=>G([k.ring(r+.7,r,.5,m)],[screw(r*.8,BLK,.4)]);
 const line=(p,w=.35,m=DEEP,home=M)=>home.add(t.tube(p,w,m,.02,Math.max(40,p.length*6)));

 /* ================= upper body ================= */
 const W=x=>lerp(x,[[14,45],[18,47],[20,48.6],[27,57.6],[33,58.8],[60,59.2],[220,61.4],[326,62],[327.5,58],[330,53],[333.4,45]]);
 const zg=x=>lerp(x,[[14,-44],[18,-46],[21,-47.4],[27,-53],[36,-55.4],[160,-57.6],[300,-56],[326,-53.6],[329,-50],[333.4,-45]]);
 const yt=x=>lerp(x,[[14,157.5],[16,161.6],[20,165],[25,166.4],[100,175.6],[160,184.2],[218,192.8],[243,196.6],[265,198.4],[326,199],[333.4,198]]),ysh=x=>lerp(x,[[14,152],[24,157.4],[100,167],[218,184.4],[243,188],[270,190.3],[326,190.3],[333.4,190]]);
 const ring=x=>{const w=W(x),g=-zg(x),s=ysh(x),T_=yt(x),e=Math.min(43,w-1.5),eg=Math.min(43,g-1);return [[0,56],[w-2,56],[w,58],[w,82],[w,s],[w-1.2,s+(T_-s)*.36],[Math.max(e+.6,w-4.4),s+(T_-s)*.8],[Math.max(e+.4,w-8),T_-.3],[e,T_],[-eg,T_],[-eg-Math.min(1.6,(g-eg)*.4),T_-3],[-mix(eg,g,.72),T_-4.6],[-mix(eg,g,.94),T_-7.4],[-g,T_-12],[-g,72],[-g,64],[-g+2,56]].map(([z,y])=>[x,y,z])};
 {const R=[14,16,18,20,22,24,27,30,33,36,48,60,80,100,120,140,160,180,200,218,230,243,254,265,280,300,315,326,327.5,329,330.6,332.2,333.4].map(ring);M.add(skin(R,BODY,{ring:true,lim:.88}));cap(R[0],[14,110,0],BODY);cap(R[R.length-1],[333.4,130,0],BODY)}
 const wn=()=>[-.008,0,1],cw=(o,x,y,d=0,home=M)=>at(o,[x,y,W(x)+d],wn(),Y,home),lab=(s,x,y,h=1.9,o)=>cw(tx(s,h,o),x,y,.12),xy=(id,o,x,y,q={})=>part(id,cw(o,x,y,q.d??.1),{zoom:4,...q});

 /* ================= lower body ================= */
 const yb=x=>lerp(x,[[92,45],[96,51],[101,53],[180,53],[190,52],[200,49.6],[210,46],[220,41],[230,35],[240,26],[246,19],[251,13.6],[257,9.4],[265,7],[320,6],[326,4.6],[350,4.6]]);
 const ys=x=>x<209?Math.min(56.4,60):lerp(x,[[209,77],[240,73.4],[300,64.6],[326,59.4],[333,57]]),fold=x=>lerp(x,[[50,66],[168,64],[262,55],[335,41],[350,38]]);
 const low=x=>{const b=yb(x),w=W(Math.min(x,326)),s=ys(x),a=x>=209.1,r=x>326,bul=a?Math.min(2.4,(x-209)*.2):0,zl=w+bul,h=s-b,G1=lerp(x,[[56,-66],[168,-66],[300,-69.6],[350,-70]]),f=fold(x),c=r?lerp(x,[[326,0],[331,1],[350,1]]):0;
  const A=[[44,b],[w-6,b+Math.min(1,h*.1)],[zl-1,b+Math.min(5,h*.3)],[zl,b+Math.min(9,h*.45)],[zl,s-Math.min(5,h*.25)],[w+.6,s-.6],[w-.6,s]],B=[[44,b],[58,b+2],[61,b+8],[61.4,31],[56,36.6],[48,40],[44,46]],P=A.map((p,i)=>[mix(p[0],B[i][0],c),mix(p[1],B[i][1],c)]),top=mix(s,55.4,c);
  const gt=x<200?68:lerp(x,[[200,66],[333,61.4],[337,55.4],[350,55.4]]);
  return [[0,b],...P,[mix(w-3,43.4,c),top],[r?-mix(50,54,c):-50,gt],[r?-mix(56.6,60,c):-56.8,mix(gt,50.6,c)],[G1+.6,f+1],[G1-.4,f-3.4],[G1-1,mix(f,b,.55)],[G1,b+Math.min(9,(f-b)*.3)],[-61,b+Math.min(2.4,(f-b)*.1)],[-46,b]].map(([z,y])=>[x,y,z])};
 {const R=[];for(const x of [62,70,78])R.push(low(96).map(([,y,z])=>{const b=lerp(x,[[62,14],[70,17],[78,25]]);return [x,y<60?mix(b,y,Math.max(0,(y-51)/(60-51))):y,z>0?Math.min(z,44):z]}));for(const x of [86,92,97,102,112,130,150,168,180,190,200,208.9,209.1,215,222,232,240,246,251,257,265,280,300,315,325.9,327.5,329.5,331,334,337,342,347.4])R.push(low(x));const e=low(349.4).map(([x,y,z])=>[x,mix(30,y,.965),z*.98]);R.push(e);
  M.add(skin(R,BODY,{ring:true,lim:.86}));cap(R[0],[62,40,-20],BODY);cap(e,[349.4,30,-10],BODY)}
 /* seams of the control side: under the upper wall, along the shoulder line, over the shoulder arch */
 line(Array.from({length:18},(_,i)=>{const x=211+i*6.7;return [x,ys(x)+.3,W(x)+.35]}),.3);line(Array.from({length:22},(_,i)=>{const x=24+i*14.2;return [x,yt(x)-.6,Math.max(43.6,W(x)-7.4)]}),.28);line([[21.6,79.6,50],[21.6,111,50.2],[24,112,54.2],[30,112,58.6],[60,111,W(60)],[108,111,W(108)],[209,111,W(209)]],.25);line([[211,111,W(211)],[326,111,W(326)]],.2);
 line([[98,55,59.9],[140,55,59.8],[176,54.6,60.6],[190,54,61],[210,51.6,62.6],[222,49,64],[240,44.8,64.2],[264,35.4,64.3],[285,24,64.4],[295.6,16.4,64.2],[297,9.4,61.6]],.25);

 /* ================= control side, front section ================= */
 for(const [x,y] of [[50,158.2],[188,177.6]])cw(well(3.7),x,y,.1);cw(well(3.7),320.8,188.2,.1);cw(well(3.7),321.3,66.1,.1);at(well(3.7),[261.6,20.2,W(262)+2.35],Z);
 /* index of the filter dial on the front corner */
 at(k.ext(k.shape(rc([[-3.2,8],[0,11.2],[3.4,8],[3.4,-8],[0,-11.2],[-3.2,-8]])),2.6,PLATE,.4),[23.4,146.2,52.4],[-.76,0,.65]);at(k.ext(k.shape([[-1.6,0],[1.4,1.3],[1.4,-1.3]]),.1,INK,0),[21.5,146.2,54.7],[-.76,0,.65]);
 {const s=k.screen(16.6,13.6,420,(c,w,h)=>{c.fillStyle='#24272b';c.fillRect(0,0,w,h);const H=h/5;c.fillStyle='#e9eceb';c.fillRect(0,0,w,H);c.textBaseline='middle';c.font='600 50px Barlow,Arial';c.fillStyle='#1b1d20';c.textAlign='center';c.fillText('FILTER',w/2,H*.54);c.textAlign='left';['CLEAR','1/4 ND','1/16 ND','1/64 ND'].forEach((q,i)=>{const y=H*(i+1.55);c.fillStyle='#e9eceb';c.fillRect(12,y-22,44,44);c.fillText(q,80,y);c.fillStyle='#1b1d20';c.font='600 42px Barlow,Arial';c.fillText(String(i+1),24,y);c.font='600 50px Barlow,Arial'})});
  cw(k.frame(18.6,15.6,.4,.7,.8,PLATE),38.8,145.9,.05);cw(s,38.8,145.9,.32)}
 xy('focal',G([k.ring(2.2,1.75,.08,INK)],[bar(.45,8)]),59.6,146.6,{zoom:3.6});
 /* audio level dial, focus assist, monitor dial */
 const wellR=(r,d=3)=>lz([[r+.6,0],[r+.2,.5],[r-.6,.4],[r-2.6,-d]],PLATE);
 {const s=rc([[-9.4,9.8,9.6],[9.4,9.8,9.6],[9.4,-9.8,9.6],[-9.4,-9.8,9.6]],10);cw(rb(28,19.6,.25,9.6,DARK,.05),35.6,121.3,.05);
  const g=G([k.cyl(9.1,4.6,BLK,{top:8.8})],[k.ring(5.8,5.4,.15,PLATE),0,0,4.6],[k.cyl(3.4,.3,PLATE),0,0,4.6],[dot(1,.1),0,0,4.9]);for(let i=0;i<54;i++){const a=i/54*2*PI,b=k.box(.5,.55,4,'#26292c');add(g,b,Math.cos(a)*9,Math.sin(a)*9,2.4);b.rotation.z=a+PI/2}for(let i=0;i<=10;i++){const a=(-54-i*26)*PI/180;const q=tx(String(i),1.6);add(g,q,Math.cos(a)*7.2,Math.sin(a)*7.2,4.72);q.rotation.z=a-PI/2}
  xy('faudio',g,40,121.3,{d:-.9,zoom:4.4});cw(k.frame(3,2,.25,.35,.5,INK),27,121.3,.1);lab('F.AUDIO LEVEL',36.6,133.4,2)}
 const btn=(r,m=BTN)=>G([k.cyl(r,1.6,m,{top:r*.94})],[k.ring(r*.62,r*.54,.15,BLK),0,0,1.6]);
 xy('focus',G([wellR(9.2)],[dot(6.7,.15),0,0,.05],[k.cyl(4.6,1.4,BTN),0,0,.1],[k.ring(2.9,2.3,.3,BLK),0,0,1.4],[k.cyl(1.4,.3,BLK),0,0,1.4]),60.4,121.4);lab('FOCUS ASSIST',60.8,133.4,2);
 {cw(rb(27,19.4,.25,9.6,DARK,.05),84.6,121.4,.05);const g=G([k.cyl(7.9,5.4,BLK,{top:7.5})],[k.cyl(6.2,.2,BTN),0,0,5.4],[k.ext(k.shape([[-.8,3.6],[0,5.4],[.8,3.6]]),.08,INK,0),0,0,5.62]);for(let i=0;i<44;i++){const a=i/44*2*PI,b=k.box(.5,.5,4.2,'#26292c');add(g,b,Math.cos(a)*7.8,Math.sin(a)*7.8,2.8);b.rotation.z=a+PI/2}xy('monitor',g,88.8,121.4,{d:-.6,zoom:4.4});lab('MONITOR',87.4,133.4,2)}
 for(const x of [81.2,98.8])cw(dot(.9,.1),x,109.8,.05);
 xy('usermain',G([wellR(8.8)],[dot(6.3,.15),0,0,.05],[btn(4.2),0,0,.1]),40,98);lab('USER MAIN',41,108.8,2);
 {const o=k.shape(rc([[-18.9,8.8,8.8],[18.9,8.8,8.8],[18.9,-8.8,8.8],[-18.9,-8.8,8.8]],12));cw(k.ext(o,.1,DEEP,0),70.6,98,.02);cw(k.frame(37.8,17.6,.6,.9,8.7,PLATE),70.6,98,0);xy('user1',btn(3.9),60.5,98,{d:.1});xy('user2',btn(3.9),80.4,98,{d:.1});lab('1',58.4,108.8,2);lab('USER',70.4,108.8,2);lab('2',82.4,108.8,2)}

 /* ---- shelf with the four toggle switches, MENU, POWER and the jog dial ---- */
 {const sec=(x,s=1)=>{const w=W(x)-2,q=(z,y)=>[x,y,mix(Math.min(w,z),z,s)],b=lerp(x,[[20,17.6],[56,17.6],[63,18.6],[72,28],[80,40],[91,58],[108,62]]),yl=(z0,y0)=>[z0,Math.max(y0,b+(y0-17)*.2)];return [q(w,80),q(58,79.6),q(63.6,77.2),q(69.4,73.6),q(73.6,71),q(74.6,69.4),q(74,66),q(72.4,60),q(...yl(68.6,46)),q(...yl(64.6,32.4)),q(...yl(62,21.4)),q(...yl(58,17.8)),q(w-4,Math.max(17,b)),q(w-5,b)]};
  const R=[sec(20.6,.02),sec(21.6,.9),sec(23),sec(26),sec(40),sec(56),sec(63),sec(72),sec(80),sec(88),sec(91.4),sec(94,.9),sec(98,.55),sec(103,.2),sec(108,.02)];M.add(skin(R,BODY,{lim:.86}));cap([...sec(20.6,.02)],[20.6,50,46],BODY);
  /* the base under the shelf: the nose down to the foot */
  const ns=x=>{const b=lerp(x,[[18,14.6],[22,12.2],[56,12.2],[64,14],[72,19.6],[80,29],[92,46]]),z=lerp(x,[[18,42.6],[21,49],[30,58],[92,59]]);return [[44,b],[z-6,b],[z-1.4,b+2.6],[z,b+7],[z,Math.max(b+9,62)],[44,Math.max(b+9,62)]].map(([a,y])=>[x,y,a])};const N=[18,19.4,21,24,30,42,56,60,64,68,72,76,80,86,92,97].map(ns);M.add(skin(N,BODY,{lim:.9}));cap(N[0],[18,40,43],BODY);
  const n=[0,.86,.51],sl=(o,x,u=0,d=0)=>at(o,[x,75.2-u*.51,66.4+u*.86+d*.6],n,[0,.51,-.86]);
  sl(rb(67,14.6,.3,2,DARK,.05),57.6,0,.6);
  for(const [x,w] of [[25,4],[39,7.6],[58.2,5],[71.8,8.4],[88,6.4]]){const b=k.ext(k.shape(rc([[-7.6,0],[-7,3.4,3],[0,5.4,6],[7,3.4,3],[7.6,0]])),w,PLATE,.4);const g=new T.Group;add(g,b,0,0,-w/2);b.rotation.y=0;sl(k.put(new T.Group,(g.rotation.set(PI/2,PI/2,0,'YXZ'),g)),x,0,1)}
  const tog=()=>G([rb(6.4,9.6,.4,3.1,BLK,.1)],[k.ring(2.3,1.8,.9,STEEL)],[k.cyl(1.05,6.6,SIL,{top:1.4}),0,0,.4],[k.cyl(1.4,.4,WH),0,0,6.8]);
  [['disp',31.2],['gain',47.5],['output',64.2],['wbal',82]].forEach(([id,x])=>part(id,sl(tog(),x,0,1),{n:[0,.55,1],zoom:4.4}));
  const f=[0,-.24,.97],lb=(s,x,y,h=2)=>at(tx(s,h),[x,y,72.4+(y-60)*.27+.35],f);at(rb(63.4,8.2,.2,.8,DARK,.03),[57.4,62.8,73],f);lb('DISP/\nMODE CHK',33.6,63);lb('GAIN',47.6,64.4);lb('OUTPUT',63.6,64.4);lb('WHITE BAL',81.4,64.4);
  /* marks beside the switches, as in the parts list */
  const m=(s,x,u)=>sl(tx(s,1.35),x,u,2.4);
  const zf=y=>lerp(y,[[21,62],[32,64.6],[46,68.6],[60,72.4]]),fr=(o,x,y,d=.1)=>at(o,[x,y,zf(y)+d],[0,-.28,.96]);
  part('menu',fr(G([wellR(8)],[dot(5.5,.15),0,0,.05],[k.cyl(4,1.4,BTN,{top:3.7}),0,0,.1],[k.ring(2.6,2,.2,BLK),0,0,1.5]),44.5,46),{zoom:4});fr(tx('MENU',2.1),44.4,56.4,.15);
  {const o=rc([[-10.4,8.2,6],[8,8.2,6],[13,3,5],[10,-6,5],[5,-9.4,4],[-7,-9.4,5],[-11.6,-4,5]]);const g=G([k.ext(k.shape(o),.5,PLATE,.3)],[k.ext(k.shape(o.map(([x,y])=>[x*.88,y*.88])),.12,DEEP,0),0,0,.85],[k.cyl(5,1.4,BLK),-1,0,.8],[k.ring(4,2.6,1.2,STEEL),-1,0,1.4],[k.cyl(1.7,7,SIL,{top:2.3}),-1,0,1.6]);part('power',fr(g,58.6,32.6,.1),{zoom:4.4});fr(tx('POWER',2.1),59.6,43.6,.15);fr(tx('OFF',1.6),50.6,39,1.1);fr(tx('ON',1.8),68.4,41,.2)}
  at(well(3.6),[28.5,24.6,62.9],[0,-.28,.96]);
  /* the jog dial sits in a pocket at the front of the shelf, its rim to the front */
  at(k.ext(k.shape(rc([[-8,-13],[-8,13],[8,14.6,1.4],[2.4,-14,1.4]])),.3,DARK,.05),[21.5,46.6,58.4],FW);
  const j=G([k.cyl(7.2,4.8,BLK)],[k.cyl(3,.3,PLATE),0,0,4.8],[k.ring(5.2,4.8,.15,PLATE),0,0,4.8]);for(let i=0;i<34;i++){const a=i/34*2*PI,b=k.box(.7,1.1,4.4,'#2b2f33');add(j,b,Math.cos(a)*7.2,Math.sin(a)*7.2,2.4);b.rotation.z=a+PI/2}part('jog',at(j,[23,46.3,54.4],Z),{n:[-1,.1,.35],zoom:4.6})}

 /* ---- speaker panel, card door, display panel ---- */
 {const o=[[-3,79.6,1],[3.4,1.6,5],[8,0,1],[98,0,1],[103.6,2,5],[103,78.4]].map(([x,y,r])=>[x,y,r]);const e=[[100.4,173],[108,114,4],[112,111.6,2],[206,111.6,2],[211,115,4],[210,189]];line(e.flatMap((p,i)=>i?[p]:[p]).map(([x,y])=>[x,y,W(x)+.1]),.35);
  xy('speaker',G([rb(22,4,.4,1.9,PLATE,.1),0,3.2],[rb(22,4,.4,1.9,PLATE,.1),0,-2.8],[rb(20,2,.5,1,DEEP,.02),0,3.2],[rb(20,2,.5,1,DEEP,.02),0,-2.8]),150.6,166)}
 cw(k.frame(103.4,52.6,.9,1.5,4,PLATE),159.6,82.6,-.1);
 {const IN=new T.Group,CL=new T.Group,UP=new T.Group;M.add(IN,CL,UP);const c=(o,x,y,d=0,h=IN)=>cw(o,x,y,d,h),D=.6,ip=(id,o,x,y,q={})=>part(id,c(o,x,y,q.d??D),{zoom:3.6,...q});
  /* inside, as drawn on the parts page */
  c(rb(99,47.4,.5,2,DARK,.05),159.6,82.4,0);c(k.frame(76,43,.5,.8,1.4,BLK),148,81.6,D);for(const [x,y] of [[115.4,98],[203,98],[115.4,64.8],[203,64.8]])c(well(2.4,BLK),x,y,D);
  ip('busy',G([k.ring(1.7,1.3,.3,BLK)],[k.cyl(1.25,.5,'#6f767b')]),129.6,opt.micro?94:93);c(tx('BUSY',1.7),130,97.4,D+.1);
  ip('sd',G([rb(29.4,6.2,.5,1,BLK,.1)],[rb(26.6,4,.5,.6,DEEP,.05),0,0,.4],[rb(24,.9,.7,.3,BLK,.05),0,-.5,.5]),154,93);c(tx('SD CARD',1.6),154,97.6,D+.1);
  const p2=()=>G([rb(56,8.6,.4,.8,DEEP,.05)],[plate([[-28,-3],[-28,3],[-24,3],[-22.4,4.4,1],[22.4,4.4,1],[24,3],[28,3],[28,-3],[24,-3],[22.4,-4.4,1],[-22.4,-4.4,1],[-24,-3]],1,BLK,.2)],[rb(47,2.2,.4,.4,DEEP,.03),0,0,1.1]),mp=w=>G([rb(w,4.4,1.2,.6,BLK,.2)],[rb(w-2,2,.2,.4,DEEP,.02),0,0,1.3]),led=(i,x,y,m)=>ip('lamp'+i,G([k.frame(3.6,5,.5,.4,.3,BLK)],[rb(2.8,4.2,.6,.3,m,.1)],[tx(String(i),2.2,{color:'#1b1d12'}),0,0,.72]),x,y),ej=(i,y)=>ip('eject'+i,G([k.frame(15,7,.6,.8,.8,BLK)],[rb(12.6,4.6,1.8,.6,BTN,.3)],[rb(7,4.6,.4,.4,PLATE,.1),-1.6,0,1.8]),190.6,y);
  if(opt.micro){ip('slot1',mp(27.4),136,83.4);ip('slot2',mp(27.4),172.6,83.4);led(1,119.8,83.4,GREEN);led(2,156,83.4,GREEN);ip('slot3',p2(),152.4,71.6,{zoom:4});led(3,121.6,72.4,GREEN);ej(3,73.6)}
  else{ip('slot1',p2(),154,82.4,{zoom:4});ip('slot2',p2(),154,71.6,{zoom:4});led(1,121.6,82.2,ORANGE);led(2,121.6,71.6,GREEN);ej(1,82.4);ej(2,72.8)}
  /* the door slides up behind the panel above it */
  c(rb(99,5,2,1.2,GLOSS,.3),159.6,104.4,.3,UP);c(rb(26,2,2.8,.6,PLATE,.3),159.6,101,.3,UP);
  const cz=(o,x,y,d=0)=>c(o,x,y,d,CL);cz(rb(99.6,48.4,2,1.8,GLOSS,.4),159.6,82.4,-.2);const gl=mt('#111418',{roughness:.2});cz(rb(94,44,.1,1.2,gl,.02),159.6,82.4,1.85);
  /* the lamps, cards and their slots show through the dark window */
  if(opt.micro){for(const [x,w] of [[136,26],[172.6,26]])cz(rb(w,1.8,.1,.3,'#262b30',.02),x,83.4,2);cz(rb(46,2.2,.1,.4,'#262b30',.02),152.4,71.6,2)}else for(const y of [82.4,71.6])cz(rb(46,2.4,.1,.4,'#262b30',.02),154,y,2);
  k.extra('open',CL,true);k.extra('open',IN);k.extra('open',UP);k.part('door',CL,{n:[0,0,1],zoom:7});
  at(rb(30,3.4,2.4,.9,PLATE,.4),[159.4,58.4,W(159)-.4],Z);cw(rb(50,3,2,1.2,DARK,.3),135.6,48.6,-6)}
 line([[219.6,192,W(219)-1],[219.6,184,W(219)+.1],[219.6,150,W(219)+.1],[219.6,76.4,W(219)+.1]],.55);
 {const px=273.6,g=cw(plate([[-52.6,-36.6,4],[-52.6,36.6,4],[52.6,36.6,4],[52.6,-36.6,4]],1,PLATE,.4),px,146.8,-.2);cw(rb(101.4,69.6,.25,3,GLOSS,.03),px,146.8,1);const d=1.3,L=(s,x,y,h=2,o)=>cw(tx(s,h,o),x,y,d+.1),key=(id,x,y)=>part(id,cw(G([k.frame(13,6.6,.5,.5,1.2,BLK)],[rb(12.1,5.7,2,1.1,BTN,.4)]),x,y,d),{zoom:3.8});
  [['hold',240,'HOLD'],['counter',256.6,'COUNTER'],['reset',273.3,'RESET'],['monsel',289.9,'MONITOR SEL'],['light',315,'LIGHT']].forEach(([id,x,s])=>{key(id,x,174.2);L(s,x+(id=='monsel'?.8:0),179.8,1.9,{color:TE})});
  [['rew',240,'◀◀/REW'],['stop',256.6,'STOP'],['ff',273.3,'FF/▶▶'],['play',289.9,'PLAY/PAUSE']].forEach(([id,x,s])=>{key(id,x,119.8);L(s,x,114.4,1.9,{color:TE})});
  cw(k.frame(16.6,43.6,.15,.5,1.8,INK),315,148.6,d);[['cam',160.6,'CAM'],['audio',147,'AUDIO'],['setup',133.4,'SETUP']].forEach(([id,y,s])=>{cw(rb(16,3,.12,.4,WH,.02),315,y+5.6,d);cw(tx(s,2.2,{color:'#1b1d20'}),315,y+5.6,d+.2);key(id,315,y)});cw(k.frame(16.6,12.6,.15,.5,1.8,TE),315,121.6,d);L('HOME',315,125.2,2,{color:TE});key('home',315,119.8);
  /* the display with the HOME screen as drawn on the parts page of the manual */
  const HOME=(c,w,h)=>{const u=w/238,I='#14202c',T_=(s,x,y,z=12,a='left',f=I)=>{c.fillStyle=f;c.font=`700 ${z*u}px Barlow,Arial`;c.textAlign=a;c.textBaseline='alphabetic';c.fillText(s,x*u,y*u)},R=(x,y,a,b,f=I)=>{c.fillStyle=f;c.fillRect(x*u,y*u,a*u,b*u)},B=(x,y,a,b)=>{c.strokeStyle=I;c.lineWidth=1.2*u;c.strokeRect(x*u,y*u,a*u,b*u)};R(0,0,238,h/u,'#5fa9ee');T_('TCG',7,16,13);T_('DF R-RUN',70,16,13);R(5,20,166,1.4);
   const S=[[1,0,1,0],[1,0,1,1],[1,1,0,1]];const seg=(n,x,y)=>{const P={a:[1.5,0,8,1.8],b:[9.6,1.4,1.8,8.6],c:[9.6,12,1.8,8.6],d:[1.5,20.2,8,1.8],e:[-.4,12,1.8,8.6],f:[-.4,1.4,1.8,8.6],g:[1.5,10.1,8,1.8]};c.save();c.transform(1,0,-.12,1,(x+2)*u,y*u);c.fillStyle=I;for(const q of n?'bc':'abcdef')c.fillRect(P[q][0]*u,P[q][1]*u,P[q][2]*u,P[q][3]*u);c.restore()};
   for(let i=0;i<8;i++)seg(0,10+i*18+(i>>1)*5,27);for(const i of [1,2,3]){const x=5.6+i*41;R(x,34,2.2,2.6);R(x-.6,43,2.2,2.6)}R(5,56,166,1.4);R(77,56,1.4,66);
   for(const [s,y] of [['MEDIA',69],['BATT',100]]){T_(s,38,y,12,'center');c.textAlign='center';c.fillStyle='#5fa9ee';R(4,y-12,72,14,'#5fa9ee');T_(s,39,y,12,'center');R(10,y+2.4,58,1);T_('E',5,y+15,10);T_('F',66,y+15,10);for(let i=0;i<7;i++)i<5?R(16+i*7,y+6.4,4.6,8):B(16+i*7,y+6.6,4.2,7.4)}
   for(const [s,y] of [['CH1',60],['CH2',92]]){T_(s,82,y+11,13);B(114,y,52,27);R(116,y+2,12,12);T_('A',122,y+12,11,'center','#5fa9ee');for(let i=0;i<8;i++)R(124+i*4.6,y+25-i*2.6,2.8,i*2.6)}
   for(const i of [0,1]){const x=184+i*27;B(x,24,18,8);for(let j=0;j<20;j++)if(j>5)R(x+1,36+j*3.7,16,2);for(const y of [36,52,64,68,86,108])R(x-4,y,4,1.2);R(x,110,18,14);T_(String(i+1),x+9,121.6,12,'center','#5fa9ee')}};
  xy('lcd',G([rb(74,43.4,.1,.6,DEEP,.02)],[k.screen(72,40.6,1200,HOME),0,0,.2]),269.2,146.8,{d:d,zoom:5.4});[['0',161.6],['-10',155.4],['-18',151.6],['-20',149],['-30',141.8],['dB',136]].forEach(([s,y])=>L(s,306.4,y,1.2));
  xy('warning',G([k.ring(3,2,.6,BLK)],[k.cyl(1.9,.9,'#7a6a5a',{top:1.3})]),289,186.8,{d:.1});lab('WARNING',297,186.8,1.9)}
 /* key lock, USB cover, menu keys */
 cw(rb(31.4,8.6,.3,2,DARK,.05),242.4,99.2,.05);cw(k.frame(31.4,8.6,.7,.7,2,PLATE),242.4,99.2,0);xy('lock',G([rb(17.4,5.6,.3,.4,DEEP,.02)],[rb(12.6,4.6,1.8,.4,BTN,.2),1.6],[rb(1.6,3.8,.5,.3,PLATE,.1),1.2,0,1.8]),242.6,99.2,{d:.3});lab('KEY LOCK',242.4,105.4,1.9);
 {const pad=op=>G([rb(4.2,3.2,.1,.4,INK,.02),0,-1],[k.put(new T.Group,k.ring(1.4,1,.1,INK),op?-1.6:0,.8)]);cw(pad(1),229.6,99.4,.1);cw(pad(0),256,99.4,.1)}
 {const CL=new T.Group,IN=new T.Group;M.add(CL,IN);const c=(o,x,y,d,h)=>at(o,[x,y,lerp(y,[[56,W(242)+2.4],[70,W(242)+2.2],[75,W(242)+.7],[92,W(242)+.4]])+d],Z,Y,h);const o=rc([[-18.4,-16.8,4],[-18.4,17,4],[-8,17],[-8,20.6,1.4],[8,20.6,1.4],[8,17],[18.4,17,4],[18.4,-16.8,4]]);
  c(k.ext(k.shape(o),2.4,PLATE,.4),242.4,73.4,-.8,CL);c(rb(15,3,1.4,.9,BTN,.3),242.4,91,1.4,CL);c(tx('USB2.0',1.9),242.4,83,1.95,CL);
  c(k.ext(k.shape(o),.3,DARK,.05),242.4,73.4,.1,IN);
  part('usbdev',c(G([k.ext(k.shape(rc([[-5.4,-4.6,.6],[-5.4,3,.4],[-3.2,5,.4],[3.2,5,.4],[5.4,3,.4],[5.4,-4.6,.6]])),1.6,SIL,.2)],[k.ext(k.shape(rc([[-4.4,-3.8],[-4.4,2.6],[-2.8,4.1],[2.8,4.1],[4.4,2.6],[4.4,-3.8]])),.12,DEEP,0),0,0,1.8],[rb(5.4,2.8,.8,.3,BLK,.05),0,0,1.8]),234.2,76,.5,IN),{zoom:3.8});part('usbhost',c(G([k.frame(14.4,7,2,.5,.4,SIL)],[rb(13.4,5.8,.2,.2,DEEP,.02)],[rb(11.6,2,1.9,.2,'#2c4fc0',.05),0,1.1]),252.4,75.4,.5,IN),{zoom:3.8});c(tx('DEVICE',1.7),234,85,.6,IN);c(tx('HOST',1.7),252.4,85,.6,IN);
  k.extra('flaps',CL,true);k.extra('flaps',IN)}
 {const xs=[289,302,315],ysn=[102.2,89.3,76.2],rd=()=>G([k.ring(4.4,3.9,.5,BLK)],[k.cyl(3.4,1.9,BTN,{top:3.1})]),tri=a=>{const p=[[-2,3.6,1],[2,3.6,1],[3.4,-3.2,1],[-3.4,-3.2,1]].map(([x,y,r])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),r]);return G([plate(p.map(([x,y,r])=>[x*1.28,y*1.22,r]),.4,BLK,.05)],[plate(p.map(([x,y,r])=>[x*.94,y*.94,r]),1.8,BTN,.3)])},l=(s,x,y,c=INK,h=1.75)=>lab(s,x,y,h,{color:c});
  const p=(id,o,i,j)=>xy(id,o,xs[i],ysn[j],{zoom:3.6});p('thumb',rd(),0,0);p('cup',tri(0),1,0);p('shift',G([k.ring(5.4,5,.12,mt(OR))],[rd()]),2,0);p('cleft',tri(PI/2),0,1);p('set',G([rb(8.6,8.6,.4,1.2,BLK,.05)],[rb(6.6,6.6,1.8,.8,BTN,.3)]),1,1);p('cright',tri(-PI/2),2,1);p('exit',rd(),0,2);p('cdown',tri(PI),1,2);p('menu2',rd(),2,2);
  cw(rb(17,2.6,.08,.4,WH,.01),289.4,108.6,.06);lab('THUMBNAIL',289.4,108.6,1.7,{color:'#1b1d20'});cw(rect(24,.25,.06,INK),310.4,108.6,.1);cw(rect(.25,26,.06,INK),322.4,95.6,.1);
  l('SET',294.4,96);l('TOP',302,95.9,OR);l('SHIFT',315,95.9,OR);l('EXIT',289,82.9);l('MULTI SEL',302,82.9,OR);cw(rb(8.6,2.6,.08,.4,WH,.01),315,82.9,.06);lab('MENU',315,82.9,1.7,{color:'#1b1d20'});l('CANCEL',289,69.8,OR);l('BOTTOM',303.6,69.8,OR)}
 at(tx('PHONES',1.8),[312,48.6,W(312)+2.6],Z);

 /* ================= front ================= */
 const fr=(o,z,y,x=13.9,home=M)=>at(o,[x,y,z],FW,Y,home),fp=(id,o,z,y,x,q={})=>part(id,fr(o,z,y,x),{zoom:4.6,...q});
 /* gasket plate with four screws, locking ring, bayonet, sensor window */
 {const o=[];for(let i=0;i<128;i++){const a=i/128*2*PI,d=Math.abs((((a+PI/4)%(PI/2))+PI/2)%(PI/2)-PI/4),e=PI/4-Math.abs(((a%(PI/2))+PI/2)%(PI/2)-PI/4),q=PI/4-e;o.push(0)}
  const lob=Array.from({length:128},(_,i)=>{const a=i/128*2*PI,q=Math.abs(((a)%(PI/2))-PI/4);const r=q<.3?39+4.4*Math.cos(q/.3*PI/2)**.7:39;return new T.Vector2(Math.cos(a)*r,Math.sin(a)*r)});const s=new T.Shape(lob);s.holes.push(new T.Path(Array.from({length:64},(_,i)=>new T.Vector2(Math.cos(-i/64*2*PI)*28,Math.sin(-i/64*2*PI)*28))));
  const g=new T.Group;add(g,k.mesh(new T.ExtrudeGeometry(s,{depth:1.4,bevelEnabled:false}),BLK));for(const a of [1,-1])for(const b of [1,-1])add(g,G([k.ring(3.7,3,.5,PLATE)],[k.cyl(2.6,1,SIL)],[k.cyl(1.3,.1,DEEP,{seg:6}),0,0,1]),a*27,b*27,1.4);
  add(g,lz([[28,-4],[28,13.4],[27.4,13.8],[24.4,13.8],[24.4,9],[21,6],[21,-6]],SIL));for(const [a,b] of [[.5,.9],[1.75,.9],[3,.8],[4.1,.5],[4.9,.6]]){const q=k.mesh(new T.RingGeometry(24.6,27.6,20,1,a,b),BLK);q.position.z=13.86;g.add(q)}
  add(g,rb(13.6,6,1.2,1,BLK,.2),0,22.6,11.4);for(const x of [-4,4])add(g,screw(1.7,SIL,.6),x,24.4,12.6);add(g,k.cyl(21,.4,BLK),0,0,-5.6);add(g,k.ext(k.shape(rc([[-7.4,12.8],[7.4,12.8],[14.6,5,4],[14.6,-5,4],[7.4,-12.4],[-7.4,-12.4],[-14.6,-5,4],[-14.6,5,4]])),.5,mt('#1b2430',{roughness:.05,metalness:.4}),.05),0,0,-5);for(const [x,y] of [[-15.6,9.4],[15.6,9.4],[0,-17.6]])add(g,G([k.ring(2,1.5,.4,STEEL)],[k.cyl(1.4,.5,SIL)]),x,y,-5.2);add(g,k.cyl(1.5,1,SIL),-25.2,-14.2,13.4);
  part('mount',fr(g,0,96,14),{zoom:7});
  const L=new T.Group;add(L,lz([[30,1.4],[32.2,2],[32.2,13.4],[31.4,14],[28.8,14],[28.4,13],[28.4,1.4]],BLK));for(let i=0;i<30;i++){const a=i/30*2*PI,b=k.box(5.4,.9,10.6,'#1a1c1e');add(L,b,Math.cos(a)*32.1,Math.sin(a)*32.1,7.6);b.rotation.z=a+PI/2}add(L,plate([[23,-22.4,1],[31.6,-8.4,1],[35.6,-10.6,1],[37,-13.4,1],[42.8,-19.4,2],[42,-21.6,1],[38.6,-27,2],[31,-25]],6.6,BLK,.6),0,0,7);for(let i=0;i<4;i++){const b=rb(1,5.4,1,.3,RIB,.2);add(L,b,36.6+i*1.7,-13.6-i*1.7,13.4);b.rotation.z=-.8}part('lever',fr(L,0,96,14),{zoom:7});
  const C=new T.Group;add(C,lz([[0,14],[5.6,14],[5.8,20],[5,20.6],[0,20.6]],BLK));add(C,k.cyl(18.4,1,BLK),0,0,12);add(C,k.ring(26,18.4,1.6,BLK),0,0,14);for(let i=0;i<3;i++){const h=new T.Group;add(h,rb(2,13.4,5,.4,PLATE,.3),0,11.6,13);h.rotation.z=i*2*PI/3+.12;C.add(h)}for(let i=0;i<3;i++){const h=new T.Group;add(h,plate([[-7,24],[-7,30,1],[7,30,1],[7,24]],1.8,BLK,.2),0,0,14);h.rotation.z=i*2*PI/3-.1;C.add(h)}const c=fr(C,0,96,14);k.extra('nocap',c,true);part('cap',c,{zoom:7})}
 /* hood with the viewfinder connector */
 {const o=rc([[-42.4,158.4],[-42.4,166.8,1],[-38,166.8,1],[-30.4,178.4,3],[-22,178.8,5],[-14.6,187,4],[14.6,187,4],[22,178.8,5],[30.4,178.4,3],[38,166.8,1],[42.4,166.8,1],[42.4,158.4]]);at(k.ext(k.shape(o),13,PLATE,1.2),[29.4,0,0],FW);
  fp('vfconn',G([lz([[11.2,-.4],[11.2,2],[10.4,2.6],[9.4,2.4],[8.8,-4]],BLK)],[dot(9,.3),0,0,-3],[k.ring(8.4,7.5,3,SIL),0,0,-3],[k.cyl(7,1,BLK),0,0,-3],...Array.from({length:20},(_,i)=>{const o=i<12,a=(o?i/12:(i-12)/8)*2*PI,r=o?5.4:2.9;return [k.cyl(.42,.5,GOLD),Math.cos(a)*r,Math.sin(a)*r,-2]})),0,171.4,15.9,{n:[-1,.1,0]});for(const z of [-30,30])fr(G([lz([[4.4,0],[4.2,.6],[3.4,.4]],PLATE)],[dot(3.4,.2)],[screw(2.2,BLK,.5)]),z,162.6,15.6);fr(tx('VF',3.4),0,152.8,13.8)}
 /* filter dial */
 {fr(lz([[12.2,-1],[12,1.2],[10.4,2],[9.4,.2]],PLATE),32,146.4,13.8);const g=G([k.cyl(8.6,1.8,BLK),0,0,1],[k.cyl(6.8,10,BLK,{top:6.5}),0,0,2.6],[k.cyl(5.8,.4,BTN,{top:5.4}),0,0,12.6]);for(let i=0;i<24;i++){const a=i/24*2*PI,b=rb(.9,8.8,1,.3,PLATE,.2);at(b,[Math.cos(a)*6.7,Math.sin(a)*6.7,7.4],[Math.cos(a),Math.sin(a),0],Z,g)}['1','2','3','4'].forEach((s,i)=>{const p=i*PI/2+PI/2;at(rb(3.4,5.4,.6,.4,BLK,.1),[Math.sin(p)*7,Math.cos(p)*7,10],[Math.sin(p),Math.cos(p),0],Z,g);at(tx(s,3),[Math.sin(p)*7.75,Math.cos(p)*7.75,10],[Math.sin(p),Math.cos(p),0],Y.map((v,j)=>[-Math.cos(p),Math.sin(p),0][j]),g)});fp('nd',g,32,146.4,14,{n:[-1,.2,.5]})}
 /* clamps for the lens and microphone cables */
 {const hold=()=>G([rb(13,13.4,1.6,1,BLK,.4)],[rb(2.6,13.4,7,.8,BLK,.4),-5.2],[rb(2.6,13.4,5.6,.8,BLK,.4),5.2],[rb(4.6,13.4,2,.8,BLK,.4),3.8,0,5.4],[screw(2,SIL,.8),0,0,1.6]);fp('clamp1',hold(),-41.2,141.6,13.9);const g=new T.Group,h=hold();h.rotation.z=.27;g.add(h);fp('clamp2',g,-39.6,83.4,13.9)}
 /* lower front: REC, SHUTTER, AUTO W/B BAL */
 {const X0=8.6,s=[[14.4,60],[14.2,56,1],[9.2,50.8,3],[8.7,22,3],[11,15.4,4],[18,12,3],[56,12],[56,60]];const g=k.ext(k.shape(rc(s)),73,PLATE,.6);t.lay(g.geometry||g);const h=at(g,[0,0,42.4],NZ,Y);h.quaternion.identity();h.position.set(0,0,-31);
  const w=(id,o,z,y,q={})=>fp(id,o,z,y,X0-.3+(q.x||0),q),l=(s,z,y,h=2)=>fr(tx(s,h),z,y,X0-.62);
  w('rec',G([lz([[7.4,0],[7.2,1.2],[6.4,1.4],[5.8,.2]],BLK)],[k.cyl(5.6,.2,DEEP)],[k.cyl(4.4,2.4,mt('#8f1f1b',{roughness:.5}),{top:4})]),-19.6,33.6);l('REC',-19.6,43.4);
  w('shutter',G([k.frame(16,26,.9,1,2,BLK)],[rb(14,24,.25,1,DEEP,.05)],[k.ext(k.shape(rc([[-6.6,-6.4,1],[-6.6,8,1],[-4.4,8],[-4.4,11.6,1],[4.4,11.6,1],[4.4,8],[6.6,8,1],[6.6,-6.4,1]])),2.6,BTN,.5),0,-.4,.2],[rb(12.6,.5,.5,.2,PLATE,.05),0,-3,3]),6.2,37.6);l('SHUTTER',6,53.2,1.9);[['OFF',43.6],['ON',40],['SEL',36.4]].forEach(([s,y])=>l(s,-5,y,1.7));
  w('awb',G([k.frame(12.6,20,.9,.8,2.4,BLK)],[rb(11.2,18.6,.25,1.8,DEEP,.05)],...[-2.6,0,2.6].map(y=>[k.cyl(1.55,4.6,SIL,{top:1.4}),0,y,.2])),28,34.6);l('AUTO W/B BAL',28,53.2,1.9);l('AWB',19,41.6,1.7);l('ABB',19,28,1.7);
  for(const z of [-23,33])fr(G([k.ring(4.4,3.4,.6,PLATE)],[screw(2.3,SIL,.5)]),z,15.8,12.4)}
 /* microphone and lens connectors: they face the front, set back on the grip side */
 {const F=55.6,o=[[-18.6,-28,7],[-20.4,18],[-20,23,2],[-14,28,2],[15,24.6,5],[16.6,20],[16.6,-24,2],[14,-27,1]];const f=(q,z,y,x=F)=>at(q,[x,y,z],FW);f(k.ext(k.shape(rc(o)),9,PLATE,.6),-46,42.4,F+8.4);
  const m=G([k.ring(10.4,8.6,2,BLK)],[k.cyl(8.6,.3,DEEP)],[k.cyl(7.6,1.6,BLK)],[rect(.8,13,1.7,DEEP),-4.4],[rb(6.4,9.8,2.4,1.2,BLK,.4),-13]);for(const [a,b] of [[0,4.6],[0,-4],[4.2,.2]]){add(m,k.ring(1.8,1.3,.2,GOLD),a,b,1.6);add(m,dot(1.3,.12),a,b,1.6)}part('micin',f(m,-47.4,50,F-1),{zoom:4.6,az:-.3});
  const c=G([k.ring(7.4,5.6,3,SIL)],[k.cyl(5.6,.4,DEEP)],[k.cyl(4.9,1.2,BLK)]);for(let i=0;i<12;i++){const q=i<9,a=(q?i/9:(i-9)/3)*2*PI,r=q?3.6:1.4;add(c,k.cyl(.42,.4,GOLD),Math.cos(a)*r,Math.sin(a)*r,1.2)}part('lens',f(c,-46.2,28.2,F-1),{zoom:4.6,az:-.3});for(const [z,y] of [[-36.6,57.6],[-58.2,42],[-54.6,33.2],[-37.4,23]])f(screw(2,SIL,.6),z,y,F-1);
  at(tx('MIC IN',2),[44,49.6,-31.75],NZ);at(tx('LENS',2),[44,28,-31.75],NZ);at(well(2.8),[31.4,22.3,-31.7],NZ);at(rb(42,3.4,6,.8,BLK,.3),[41,13.2,-31],NZ)}

 /* ================= top, handle, viewfinder mount ================= */
 {/* raised deck between the side edges, foot plates, wireless slot cover */
  const dk=x=>lerp(x,[[26,177.2],[80,177.8],[100,180.7],[155,188.3],[213,196.6],[222,198.4]]),r=x=>{const y=dk(x),b=yt(x)-1,e=x>79?39:32;return [[x,b,e+.4],[x,y-1,e],[x,y,e-1],[x,y,-e+1],[x,y-1,-e],[x,b,-e-.4]]};const R=[27,40,60,78.9,79.1,100,130,160,190,213].map(r);M.add(skin(R,PLATE,{lim:.93}));for(const [i,x] of [[0,27],[9,213]])poly([R[i].map(p=>[x,p[1],p[2]])],PLATE);
  const lid=(a,b,za,zb,m)=>{const y=x=>dk(x)+.12;poly([[[a,y(a),za],[b,y(b),za],[b,y(b),zb],[a,y(a),zb]]],m,.97)};lid(157,207,25,-26,DARK);line([[86,dk(86)+.1,34],[86,dk(86)+.1,-34]],.3);
  for(const [x,z] of [[85.6,-35],[120,-37]])at(G([k.cyl(4.4,.7,PLATE)],[screw(3.4,BLK,1.6),0,0,.6]),[x,dk(x)+(x<100?.4:-.2),z],[-.14,1,0],X);
  /* wireless slot */
  const g=G([plate([[-35,-14,2],[-35,14,2],[35,14,2],[35,-14,2]],1.6,PLATE,.4)],[rb(52,17,.4,1.4,BODY,.1),0,2,1.8]);for(const x of [-25,25])add(g,G([rb(12,8,.3,1.4,DEEP,.02)],[screw(2.6,SIL,.8)]),x,-6,2);const c=at(g,[288.6,199,-1],Y,NZ);c.quaternion.identity();c.rotation.set(-PI/2,0,PI/2,'YXZ');const h=new T.Group;M.add(h);
  part('wireless',c,{n:[0,1,0],zoom:7});for(const [x,z] of [[262,40],[262,-39],[325,33],[325,-20],[319.6,-38]])at(G([k.cyl(4.2,.6,PLATE)],[screw(3,BLK,1.6),0,0,.5]),[x,yt(x)-.1,z],Y,X)}
 const waves=[];for(let i=0;i<=52;i++){const x=199-i*2.54,p=(x-79)/23.8;waves.push([x,240.4+(x-79)*.036-2.4*Math.abs(Math.sin(p*PI/1))**1.4+0])}
 {const O=[[28.4,176],[28,228],[28.4,246,2],[34,256,3],[40,259.4,3],[92,259.4,2],[103,266,4],[211,266.2,6],[226,261,4],[254,229.6,2],[259,224,4],[265,213,6],[268.4,199]],I=[[221,199.6],[227.4,202.6,5],[231.4,210,5],[229.4,216.6,4],[216.4,234.4,4],[209,241,5],...waves.map(p=>[...p]),[58,238.4,5],[50,235.8,6],[46.8,229,4],[48.4,221.6,3],[60.6,182.6,3],[65,177.6,3],[68,176]];
  M.add(k.put(new T.Group,plate([...O,...I],25,BODY,1.8),0,0,-12.5));
  for(const s of [1,-1])add(M,plate([[67,257.4],[199,257.4],[199,243.6],...waves.slice(1,-2),[67,239.4]],1.4,PAD,.5),0,0,s>0?13.4:-14.8);
  for(const s of [1,-1])for(const x of [66.4,199.4])line([[x,240,s*14.2],[x,257.6,s*14.2]],.35);
  const foot=(y,x0,x1,z,r=5,sl=0)=>rc([[x0,-z,r],[x1,-z,r],[x1,z,r],[x0,z,r]],5).map(([x,z])=>[x,y+(x-(x0+x1)/2)*sl,z]);
  M.add(skin([foot(228,229,254,14.2,3),foot(217,231,261,17),foot(210,228,266,23.4,6,.05),foot(205.6,224,267.6,31,6,.09),foot(201.4,221,268.4,32,6,.14)],BODY,{ring:true,lim:.7}));
  M.add(skin([foot(222,29,49,14.2,3),foot(200,29,55,14.6,3),foot(188,28.6,60,15.4,3),foot(181,28.4,66,24,5),foot(178,28.4,77,31,5)],BODY,{ring:true,lim:.7}));
  for(const [x,y] of [[52.4,178.4],[246.6,203.6]])for(const s of [1,-1]){at(k.ext(k.shape(rc([[-6,-3],[-6,3,3],[0,6.6,4],[6,3,3],[6,-3]])),5,DEEP,.1),[x,y-.6,s*(x<100?24:25)],[0,0,s]);at(screw(3.8,BLK,1.6),[x,y-.8,s*30],Y,X)}
  for(const s of [1,-1])at(well(2.6),[43,253.8,s*14.35],[0,0,s]);fr(tx('LOCK',2.6),0,241.2,27.6);fr(k.ext(k.shape([[-5,-.4],[-1.8,1.6],[-1.8,.4],[5,.2],[5,-.5],[-1.8,-.5]]),.08,INK,0),0,236.6,27.6);fr(well(2.6),0,251.8,29.6)}
 {const shoe=G([rb(24.4,24,3.4,1.2,PLATE,.4)],[k.ring(4,3.2,.4,SIL),0,0,3.4],[dot(3.2,.2),0,0,3.4]);for(const [x,z] of [[-8.4,8],[8.4,8],[-8.4,-8],[8.4,-8]])add(shoe,screw(1.6,SIL,.5),x,z,3.4);part('shoe',at(shoe,[53.4,259.4,0],Y,NZ),{zoom:5});
  const rk=G([rb(9,22,3.6,1.4,BLK,.4)]);for(let i=0;i<4;i++)add(rk,rb(1,18,.6,.4,PLATE,.1),-3+i*2,0,3.6);part('rec2',at(G([rb(11,22,1.6,4,PLATE,.4),0,0,-1],[k.cyl(6,2,mt('#8f1f1b',{roughness:.5}),{top:5.6})],[rb(4.4,24,3.2,1,BLK,.4),-9]),[82,259.6,0],Y,NZ),{zoom:4.6,n:[-.2,1,.2]});
  const hole=r=>G([k.ring(r+1.2,r,.5,SIL)],[dot(r,.15)]);part('acc',at(G([rb(38,15,.8,5,PLATE,.3)],[hole(4.75),-9.4,0,.8],[hole(3.2),9.6,0,.8]),[175,266,0],Y,NZ),{zoom:6});for(const x of [128,204])at(screw(2,BLK,.4),[x,266,0],Y,X)}
 {const pin=()=>G([k.cyl(7.6,6.4,BLK,{seg:8})],[k.cyl(6.6,2.4,SIL),0,0,6.2],[k.cyl(3.8,4,SIL),0,0,8.4],[k.cyl(5.2,2.6,SIL),0,0,10.6],[rect(9.6,1.4,.2,DEEP),0,0,13.1]);part('strap2',at(pin(),[217,248.8,14.2],Z),{zoom:5});part('strap1',at(pin(),[36.6,247.2,-14.2],NZ),{zoom:5})}
 /* rear slope of the handle: tally lamp, switch */
 {const u=[-.66,.75,0],n=[.75,.66,0],p=s=>[226+s*28,262-s*32.4,0],o=(q,s,d=0)=>{const a=p(s);return at(q,[a[0]+n[0]*d,a[1]+n[1]*d,0],n,u)};o(rb(20,42,1.4,2,PLATE,.4),.44,-.6);part('btally',o(rb(16,12.4,2.6,2.4,LAMP,1),.16,.8),{zoom:4});part('tallysw',o(G([rb(15,13,.6,1,BLK,.1)],[k.ring(3.6,2.8,.6,PLATE),0,0,.6],[k.cyl(2.7,1.3,BLK),0,0,.6],[rb(.9,4,.4,.2,SIL,.05),0,0,1.9]),.57,.8),{zoom:4});o(k.ext(k.shape(rc([[-7.4,-4.6,1],[-7.4,1,4],[0,5,6],[7.4,1,4],[7.4,-4.6,1]])),1.8,BLK,.5),.93,.8)}
 /* viewfinder slide */
 {const Y0=213.6;at(k.cyl(14.2,20,BODY),[29,Y0,0],FW);const lv=G([rb(17,16,4.4,2.4,PLATE,.8)]);at(lv,[32,Y0+.4,13.6],Z);at(lv.clone(),[32,Y0+.4,-13.6],NZ);
  const r=G([k.cyl(18,11.6,BLK)],[k.cyl(20,7.6,BLK),0,0,11.4],[k.cyl(18.6,1.6,PLATE),0,0,19]);for(let i=0;i<34;i++){const a=i/34*2*PI;at(rb(2,10.8,1.4,.5,PLATE,.4),[Math.cos(a)*17.9,Math.sin(a)*17.9,5.8],[Math.cos(a),Math.sin(a),0],Z,r)}part('vfring',at(r,[14.4,Y0,0],FW),{n:[-1,.2,.35],zoom:6});
  const h=()=>G([k.ring(2.6,1.9,.3,STEEL)],[dot(1.9,.1)]);fr(G([k.ext(k.shape(rc([[-14.5,-13.4,1.4],[-14.5,11.6,1],[-3.8,11.6],[-3.8,13.6,.6],[14.5,13.6,1],[14.5,-13.4,1.4]])),2.8,SIL,.3)],[rb(29,4,2.6,.5,SIL,.3),0,6,2.8],[rb(29,3.4,2.6,.5,SIL,.3),0,-10,2.8],[h(),-9,-2,3.1],[h(),9,-2,3.1]),0,Y0,-6.2)}
 /* cable holders on the grip-side edge */
 {const c=()=>G([rb(20,8,1.2,.8,BLK,.3)],[rb(18,1.8,6,.7,BLK,.4),0,3.4],[rb(18,6,1.6,.7,BLK,.3),0,1.4,5]);part('cable1',at(c(),[168,dkY(168),-39.6],[-.14,1,-.2],NZ),{n:[0,.9,-.6],zoom:5});part('cable2',at(c(),[264,198.6,-40.4],[0,1,-.2],NZ),{n:[0,.9,-.6],zoom:5})}
 function dkY(x){return yt(x)+.4}

 /* ================= rear ================= */
 const re=(o,z,y,x=349.5,home=M)=>at(o,[x,y,z],X,Y,home),rp=(id,o,z,y,x,q={})=>part(id,re(o,z,y,x),{zoom:4.6,...q});
 {/* battery holder: a tilted plate; local x = -z, local y along the plate */
  const n=[1,.0785,0],bx=y=>342.4-(y-76)*.0785,P=new T.Group;M.add(P);const b=(o,z,y,d=0,h=P)=>at(o,[bx(y)+n[0]*d,y+n[1]*d,z],n,Y,h);
  b(plate([[-47,-68.4,3],[-47,66,3],[44,66,3],[44,-68.4,3]],6,PLATE,.8),0,129,0);b(plate([[-9.6,-59,2],[-9.6,59,2],[37.6,59,2],[37.6,-59,2]],13.4,BLK,1.2),0,129,0);b(plate([[-40,-58.6,4],[-40,58.6,4],[-10.6,58.6],[-10.6,-58.6]],10.4,BLK,.8),0,129,0);
  b(G([k.ring(8.4,6.6,.5,PLATE)],[k.cyl(6.6,.2,DEEP)],[rb(13,5.6,.4,2.7,DEEP,.05),-7,2.4,.1]),-15,127,13.5);
  b(rb(27,49,1,1,DEEP,.1),35.4,128.4,9.8);for(const y of [142.8,114.4])b(rb(12,2.2,3,.6,GOLD,.3),29,y,10.6);
  for(const y of [171.4,82.8])b(G([rb(17,9,4.6,3,BLK,.6)],[rb(6.4,11,8,2,BLK,.6),-6]),33,y,10.4);
  for(const [z,y,d] of [[34.8,156,10.6],[34.6,99.2,10.6],[-30,183,13.8],[-31.6,75,13.8]])b(screw(2.7,SIL,.8),z,y,d);
  k.part('batt',P,{n:[1,.06,0],zoom:9});
  const L=G([plate([[-4.6,-13,2],[-6,12,2],[5.6,13.6,2],[4,-4,3],[5,-13,3]],8,BLK,.7)]);for(let i=0;i<5;i++)add(L,rb(8,1,.8,.3,RIB,.2),-.6,2+i*2.2,8);part('battrel',at(L,[340.4,181,49.4],[.6,0,.8]),{n:[.7,.1,.8],zoom:5});
  /* light output on the grip-side edge of the holder */
  part('lightout',at(G([rb(9,25,2,1,BLK,.4)],[k.ring(1.6,1.2,.3,GOLD),0,4.6,2],[dot(1.2,.2),0,4.6,2],[k.ring(1.6,1.2,.3,GOLD),0,-1.4,2],[dot(1.2,.2),0,-1.4,2]),[338.4,155,-46.6],NZ),{zoom:4.6});
  for(const [z,y] of [[33.4,193.4],[-26.6,192.8]])re(G([rb(8.4,8.4,.5,1,PLATE,.1)],[screw(2.8,SIL,.6),0,0,.4]),z,y,333.5);
  /* strip between holder and connector block */
  re(rb(98,10,10,1.4,PLATE,.6),0,60,331);for(const [z,y] of [[23,60],[-30.6,59.6]])re(screw(2.7,SIL,.8),z,y,341.2);part('lightsw',re(G([rb(4.4,9.6,.6,1.2,DEEP,.1)],[rb(3,4,2,.8,SIL,.3),0,1.6,.4]),-22.6,60,341.4),{zoom:4})}
 /* phones jack in the corner behind the control side */
 {const g=G([lz([[6,0],[5.8,1.4],[4.4,1.2],[3.6,-1]],BLK)],[k.ring(3.4,1.75,2,SIL),0,0,-.4],[dot(1.75,.3)]);part('phones',at(G([rb(11,14,2,3,PLATE,.4),0,0,-2.2],[g]),[331.4,51.4,55.6],[.92,0,.4]),{zoom:4.4})}
 /* connector block */
 const xf=()=>{const g=G([k.ring(9.8,8.2,1.6,STEEL)],[k.cyl(8.2,1.1,BLK)],[rb(8.6,7.4,2.4,1,STEEL,.4),0,11.4],[rb(5.4,3.4,.4,.6,DEEP,.05),0,12,2.4]);for(const [a,b] of [[-3.8,.8],[3.8,.8],[0,-4.2]])add(g,G([k.ring(1.7,1.25,.2,GOLD)],[dot(1.25,.1)]),a,b,1.1);return g};
 [['1',8.5],['2',-15.2]].forEach(([i,z])=>{rp('xlr'+i,xf(),z,22.4,349.5,{zoom:5});rp('lm'+i,G([k.frame(7.4,4.6,.6,.6,.6,BLK)],[rb(6.2,3.4,.2,.4,DEEP,.02)],[rb(2.6,3,1.4,.4,WH,.15),-1.4]),z+3,47.4);rp('pw'+i,G([k.frame(4.8,8,.6,.6,1.6,BLK)],[rb(3.6,6.8,.2,1,DEEP,.02)],[rb(3.2,2.6,1.4,.6,WH,.15),0,1.6]),z-8.8,43.4);re(tx('LINE',1.5),z+6,51,349.6);re(tx('MIC',1.5),z,51,349.6);re(tx('+48V',1.5),z-8.8,49,349.6);re(tx('OFF',1.5),z-8.8,37.4,349.6);for(const [a,b] of [[8.6,11],[-8.8,11.4]])re(screw(1.8,STEEL,.6),z+(a<0?a:a),a<0?b:34,349.5)});
 re(tx('CH 1/3',1.8),9.4,8.6,349.6);re(tx('AUDIO IN',1.8),-3.2,8.6,349.6);re(tx('CH 2/4',1.8),-15.8,8.6,349.6);re(k.frame(3.4,8,.4,.4,1,BLK),32.8,11.4,349.5);rp('rtally',G([k.frame(3.6,10,.6,.5,1.4,BLK)],[rb(2.6,9,1,1,LAMP,.3)]),32.8,11.4);
 {const g=G([k.ring(6.4,5,1.6,BLK)],[k.cyl(5,.3,DEEP)],[k.cyl(4.3,1,BLK)]);for(let i=0;i<4;i++){const a=(45+i*90)*PI/180;add(g,k.ring(.8,.5,.2,GOLD),Math.cos(a)*2.2,Math.sin(a)*2.2,1)}rp('dcout',g,29.6,39.4);re(tx('DC OUT\n12V 1.5A',1.6),30.4,27.6,349.6)}
 {const g=G([k.ring(7,5.4,2,BLK)],[k.cyl(5.4,.4,DEEP)],[k.cyl(4.7,1.2,BLK)]);for(let i=0;i<10;i++){const q=i<7,a=(q?i/7:(i-7)/3)*2*PI,d=q?3.3:1.2;add(g,k.cyl(.4,.4,GOLD),Math.cos(a)*d,Math.sin(a)*d,1.2)}rp('remote',g,-41.3,30);re(tx('REMOTE',1.8),-41.3,17,349.6)}
 {const h=t.hdmi(15,5.6);h.rotation.z=PI/2;rp('hdmi',G([rb(7.4,17.4,.3,1,BLK,.05)],[h,0,0,.3]),-57.6,29.8);re(tx('HDMI',1.8),-57,12.2,349.6);for(const y of [41.4,17.4])re(screw(1.9,STEEL,.5),-57.4,y)}
 {const CL=new T.Group,IN=new T.Group;M.add(CL,IN);const c=(o,z,y,h)=>at(o,[349.5,y,z],X,Y,h);c(plate([[-9,-9.6,3],[-9,9.6,3],[10,9.6,3],[10,-9.6,3]],3,PLATE,.8),46.8,19.4,CL);for(const [z,y] of [[37.6,29],[54.6,9.6]])c(screw(1.8,SIL,.6),z,y,IN);
  const g=G([rb(21,22,1.4,1.2,SIL,.3)],[k.ring(8.4,7.2,2.6,SIL),0,0,1],[k.cyl(7.2,.3,BLK),0,0,1.4]);for(let i=0;i<4;i++){const a=(45+i*90)*PI/180;add(g,k.cyl(.95,3.6,GOLD,{top:.7}),Math.cos(a)*4.2,Math.sin(a)*4.2,1.6)}add(g,rb(2.2,1.4,1.8,.3,BLK,.1),0,-6.4,1.5);part('dcin',c(g,46.8,19.4,IN),{zoom:5});k.part('dccover',CL,{n:[1,0,.1],zoom:4.6});k.extra('flaps',CL,true);k.extra('flaps',IN);re(tx('DC IN',1.8),45,6.6,349.6)}

 /* ================= grip side ================= */
 {const g=(o,x,y,z=zg(x)-.05,home=M,n=NZ)=>at(o,[x,y,z],n,Y,home);
  for(const [x,y] of [[39.4,157.2],[165.6,167],[327,183],[327,74]])g(well(3.7),x,y,x>320?-53.4:undefined);at(well(3.7),[244.6,32.5,-70.2],NZ);at(well(3.7),[90.2,61.4,-66.5],NZ);
  /* box over the connectors: rounded front edge, slanted face with the flap at the rear */
  const row=(x,z,r=0)=>{const w=-z,d=w-55,u=lerp(x,[[150,176.6],[296,175.2],[320,177]]),h=lerp(x,[[150,185],[296,190.6],[322,191.6]]),lo=lerp(x,[[150,81],[296,75],[322,74]]);return [[x,64,-55.4],[x,lo-1.2,-(w-1)],[x,lo+1,-w],[x,u-7,-w],[x,u-2,-(w-1.4)],[x,u,-(w-4)],[x,mix(u,h,.55),-(55+d*.45)],[x,h,-55]]};
  const R=[row(149.6,-57.4),row(150.6,-64),row(152.6,-70),row(156,-75),row(161,-78.4),row(167,-79.8),row(175,-80),...[200,230,260,284].map(x=>row(x,-80)),row(294,-79.6),row(296.4,-78.6)];M.add(skin(R,BODY,{lim:.86}));
  const E=R[R.length-1],e2=row(321.4,-63.4);/* lips above and below the flap */
  poly([[E[5],E[6],E[7],e2[7],e2[6],e2[5]],[E[4],E[5],e2[5],e2[4]]],BODY,.8);poly([[E[0],E[1],e2[1],e2[0]],[E[1],E[2],e2[2],e2[1]]],BODY,.8);poly([[e2[0],e2[1],e2[2],e2[3],e2[4],e2[5],e2[6],e2[7]].map(p=>[322,p[1],p[2]])],BODY);
  const FA=[296.6,-78.4],FB=[321.6,-63.2],dx=FB[0]-FA[0],dz=FB[1]-FA[1],L=Math.hypot(dx,dz),n=[-dz/L*-1,0,-dx/L],N=[.52,0,-.854];
  const CL=new T.Group,IN=new T.Group;M.add(CL,IN);const f=(o,u,y,d,h)=>at(o,[mix(FA[0],FB[0],u)+N[0]*d,y,mix(FA[1],FB[1],u)+N[2]*d],N,Y,h);
  f(rb(L,98,2,1.4,PLATE,.5),.5,125.4,-1.6,CL);for(let i=0;i<5;i++)f(rb(3,14,1.6,.6,BLK,.3),.94,[171,151.6,132.8,113.2,84][i],.6,CL);
  f(rb(L-1,99,1,.4,DARK,.1),.5,125.4,-9,IN);poly([[[FA[0],174.6,FA[1]],[FA[0]-N[0]*9,174.6,FA[1]-N[2]*9],[FA[0]-N[0]*9,76,FA[1]-N[2]*9],[FA[0],76,FA[1]]]],BLK,.9,IN);
  (opt.bnc||[['sdi',171],['genlock',151.6],['tc',132.8],['monout',113.2]]).forEach(([id,y])=>part(id,f(bnc(false,12),.46,y,-7.8,IN),{zoom:4.6}));
  {const l=t.rj(16,14);l.rotation.z=PI/2;part('lan',f(l,.42,84.6,-7.4,IN),{zoom:4.6})}for(const y of [161.6,103.4,96])f(screw(1.7,BLK,.4),.16,y,-7.9,IN);
  /* the flap folded back towards the rear, with its rubber caps */
  {const q=at(G([rb(26,98,2,1.4,PLATE,.5)],...[171,151.6,132.8,113.2].flatMap(y=>[[k.ring(8.4,6.6,3,BLK),0,y-125.4,2],[k.cyl(6.6,1,DEEP),0,y-125.4,2]]),[rb(17,20,3,2,BLK,.4),0,-40.8,2]),[335.4,125.4,-59],[-.12,0,-1],Y,IN)}
  k.extra('flaps',CL,true);k.extra('flaps',IN);k.part('gripflap',CL,{n:[.5,0,-.85],zoom:8});
  (opt.names||['SDI OUT/IN(OP)','GENLOCK IN','TC IN/OUT','MON OUT','LAN']).forEach((s,i)=>{const q=tx(s,2),y=[171,151.6,132.8,113.2,84.6][i];k.put(q,new T.Group);const b=new T.Box3().setFromObject(q),w=(b.max.x-b.min.x);at(q,[291-w/2,y,-80.1],NZ)});
  line([[220,176.4,-76.6],[220,170,-80.05],[220,79,-80.05],[220,75.6,-77]],.3);line([[219.6,155,-80.05],[161,157.4,-78.6],[152,158,-69]],.3);
  part('usbsub',g(G([rb(39,30,.4,1.8,BLK,.1)],[k.frame(38.6,29.6,.7,.7,1.8,PLATE)],[rb(36.4,27.4,.5,1.2,GLOSS,.1)],[tx('USB 2.0  HOST',2.4),0,-10,.65]),194,137.4,-80.05),{zoom:4.6});
  part('aout',at(G([k.ext(k.shape(rc([[-18,-11.8,11],[-18,11.8,11],[18,11.8,11],[18,-11.8,11]],10)),.4,BLK,.1)]),[295,31,-70.5],NZ),{zoom:4.6});
  const c2=new T.Group,i2=new T.Group;M.add(c2,i2);at(k.ext(k.shape(rc([[-17.4,-11.2,10.6],[-17.4,11.2,10.6],[17.4,11.2,10.6],[17.4,-11.2,10.6]],10)),2,PLATE,.6),[295,31,-70.7],NZ,Y,c2);for(const x of [-8.6,8.6])at(G([k.ring(5.4,4.2,.6,BLK)],[k.ring(4.1,3.4,6,NI)],[k.cyl(3.4,.6,WH)],[dot(1,.8)]),[295-x,31,-70.9],NZ,Y,i2);k.extra('flaps',c2,true);k.extra('flaps',i2);
  at(tx('AUDIO OUT',2),[295,46,-70.6],[0,.12,-1]);at(tx('CH1',1.9),[317.6,31,-71],NZ);at(tx('CH2',1.9),[272,31,-70.8],NZ);at(G([rb(24,11,1.6,1,BLK,.3)],[screw(2.6,SIL,.6),6,0,1.6]),[336,33.4,-70.6],NZ)}

 /* ================= shoulder pad, foot, underside ================= */
 {const tp=x=>yb(x)-.4,A=x=>lerp(x,[[72,5],[84,9],[95,20],[102,28.5],[108,32],[114,34],[120,34.9],[180,34.9],[188,34],[197,32],[206,28.5],[214,24],[221,18],[226,13],[231,5],[233,4],[246,4.4]]),B=x=>lerp(x,[[72,2],[80,2],[86,8],[95,20],[101,23],[177,23],[187,22],[196,20],[205,16],[212,11.5],[220,5],[222,4],[246,4]]),top=x=>lerp(x,[[72,16.5],[80,26],[95,45],[105,51],[113,53],[180,53],[196,50.6],[213,44],[226,37],[240,25],[246,16]]);
  const r=x=>{const a=Math.min(A(x),top(x)-3),b=Math.min(B(x),a),u=top(x);return [[x,u,56],[x,u-1.6,58.4],[x,a+2,58],[x,a,56],[x,mix(a,b,.6),46],[x,b,32],[x,b,-38],[x,mix(a,b,.6),-52],[x,a,-62],[x,a+2,-64],[x,u-1.6,-64.4],[x,u,-62]]};const R=[72,75,80,84,90,95,101,108,114,120,140,160,177,187,196,206,214,221,226,232,240,246].map(r);M.add(skin(R,PAD,{lim:.85}));for(const i of [0,R.length-1])poly([R[i]],PAD);
  for(const [z,s] of [[58.7,1],[-64.7,-1]])line(Array.from({length:30},(_,i)=>{const x=84+i*5.4;return [x,top(x)-1.1,z]}),.7,TEAL)}
 {add(M,plate([[20,11.8],[20.6,3,3],[24,0,2],[64,0,3],[68.6,5,2],[69.4,11.8]],84,BLK,1),0,0,-42);/* the manual does not show this side: plain, with a text that says so */const g=G([rb(42,34,1,1.4,BLK,.2)],[k.text('Not confirmed: the manual\ndoes not show this side',{h:2.6,color:'#e9eceb'}),0,0,1.15]);part('tripod',at(g,[45,.6,0],[0,-1,0],Z),{n:[0,-1,.2],zoom:8});add(M,plate([[305,7],[305,1.6,1],[320,.6,1],[346,1,2],[349,5,2],[349,8]],96,BLK,.8),0,0,-50);add(M,plate([[247.6,12],[248.6,2.6,2],[320,2.2,1],[320,9]],100,BLK,.8),0,0,-52)}
 return M};
