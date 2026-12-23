/* Panasonic AG-CX350, 3D model.
   Built in millimetres inside one group that is scaled by 1/30. There is no separate drawing, so it is measured on the figures and the
   dimensions in the operating instructions (pages 21, 22, 24, 25, 26 and 227) and on the photos on pages 1, 3 and 8 of the maker's Japanese catalogue:
   x = distance from the front of the lens hood towards the rear, y up from the underside, z from the lens axis: + is the control side, - the grip side. */
window.CX_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-197/30,-94/30,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#26292c',{roughness:.55}),RIB=mt('#17191b',{roughness:.7}),RED=mt('#a5102a',{roughness:.34,metalness:.45}),LAMP=mt('#4a1c1c',{roughness:.25}),LED=mt('#5b4a2a',{roughness:.3}),PAD=rough('#1b1d20','pad',{roughness:.95,metalness:0});
 /* black body, as in the photos */
 for(const [q,f] of [[BODY,.5],[PLATE,.62],[NI,.72]])q.color.multiplyScalar(f);
 const face=(x,y,z,ry)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.y=ry;M.add(g);return g};
 const F=face(0,0,0,-PI/2);                                   // seen from the front: local x = z, local z = -x
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* put something at p, looking along n, with its own up as close to u as possible */
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),X=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,X);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 /* a prism along x: outline in [z,y], from x0 to x1 */
 const px=(pts,x0,x1,m,b=.6)=>{const g=add(F,plate(pts,x1-x0,m,b),0,0,-x1);return g};
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP);
 /* outline moved inwards by d */
 const inset=(p,d)=>{const n=p.length,dir=p.reduce((a,q,i)=>{const b=p[(i+1)%n];return a+q[0]*b[1]-b[0]*q[1]},0)>0?1:-1,e=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return [(v[0]-u[0])/l,(v[1]-u[1])/l]};return p.map((q,i)=>{const s=e(p[(i+n-1)%n],q),t=e(q,p[(i+1)%n]),c=dir*d/Math.max(.3,1+s[0]*t[0]+s[1]*t[1]);return [q[0]-(s[1]+t[1])*c,q[1]+(s[0]+t[0])*c]})};
 const X=[1,0,0],Z=[0,0,1],Y=[0,1,0];

 /* ================= main body ================= */
 const zf=y=>50-(y-60)**2/100,zr=y=>45.5-(y-60)**2/230,zw=(x,y)=>mix(zf(y),zr(y),lerp(x,[[184,0],[196,1]]));
 const tilt=(x,y)=>{const e=.5,d=(zw(x,y+e)-zw(x,y-e))/(2*e);return [0,-d,1]};
 const xr=y=>lerp(y,[[0,301],[8,303.6],[18,306],[30,308.6],[45,310.8],[60,311.4],[75,310.8],[88,309],[98,307],[106,304.6]]);
 const topY=x=>lerp(x,[[129,103],[177,103],[196,101.5],[206,103],[240,105],[305,106]]);
 {const ys=[29,33,35.6,35.8,40,46,52,58,64,70,76,82,84.7,84.9,88,93],xs=[129.5,132,140,149.8,150,160,178,184,187,190,193,196,204,206,227.6,227.8,245,265,287.2,287.4,300],rows=[];
  const ring=(x,end)=>{const h=topY(x),r=[...ys.map(y=>[y,zw(x,y)-(x<132?2:0)-(x>227.7&&x<287.3&&y>35.7&&y<84.8?3.6:0)]),[mix(93,h,.55),mix(zw(x,93),20,.45)],[h-.7,24],[h,20],[h,0],[h,-26],[h-2,-47],[h-7,-51],[60,-51],[4,-51],[0,-46],[0,x<150?8:20],[4,x<150?8:30],[28.4,x<150?8:38]];return r.map(([y,z])=>[end?(z<-50?Math.min(301.4,xr(y)):xr(y)):x,y,z])};
  for(const x of xs)rows.push(ring(x));rows.push(ring(0,true));M.add(skin(rows,BODY,{ring:true,lim:.85}));
  const f=rows[0];M.add(solid(f.flatMap((p,i)=>[...p,...f[(i+1)%f.length],129.5,60,0]),BODY))}
 /* ribbed column between the two panels */
 for(let i=0;i<9;i++){const x=195.8+i*.98;M.add(skin([-.42,0,.42].map((d,j)=>[31,40,50,60,70,80,90,99.5].map(y=>[x+d,y,(y>93?mix(zw(x,93),33,(y-93)/8):zw(x,y))+(j==1?.75:-.2)])),RED,{lim:.5}))}

 /* helper for something on the control side wall */
 const wall=(o,x,y,d=0)=>at(o,[x,y,zw(x,y)+d],tilt(x,y));
 const bent=(x0,x1,y0,y1,d,m)=>{const ys=Array.from({length:13},(_,i)=>mix(y0,y1,i/12)),s=(e)=>ys.map(y=>[e?x1:x0,y,zw((x0+x1)/2,y)+d]),b=e=>ys.map(y=>[e?x1:x0,y,zw((x0+x1)/2,y)+d-1]);const g=new T.Group;g.add(skin([b(0),s(0),s(1),b(1)],m,{lim:.8}));for(const y of [y0,y1]){const z=zw((x0+x1)/2,y);g.add(poly([[[x0,y,z+d-1],[x1,y,z+d-1],[x1,y,z+d],[x0,y,z+d]]],m))}M.add(g);return g};
 const btn=(w=10.4,h=7.6)=>G([k.frame(w,h,1,1.1,2.6,PLATE)],[rb(w-2.6,h-2.6,1.7,1.5,BTN,.35),0,0,.1]);
 const lab=(s,x,y,h=1.9,o)=>wall(tx(s,h,o),x,y,.95);

 /* ---- ND, iris and focus panel ---- */
 bent(134.6,183,32,95,.45,BODY);bent(136.4,181.2,34.8,93.2,.75,PLATE);bent(160.1,160.5,34.8,93.2,.85,DEEP);
 {const g=G([k.frame(10.6,26,1.1,1.1,3,PLATE)],[rb(8.4,23.8,.4,2,DARK,.1)],[rb(7.8,17.4,.5,1,BLK,.1)],[rb(8,4.2,2.6,1,BTN,.4),0,2.6,.4]);for(const i of [-.6,.6])add(g,rect(6.8,.3,.15,DEEP),0,2.6+i,3);part('nd',wall(g,147.1,70.6,0),{zoom:5});
  lab('ND\nFILTER',147.1,87.2,1.8);['1/64','1/16','1/4','CLR'].forEach((s,i)=>lab(s,155.9,77-i*4.1,1.9))}
 {const g=btn();const a=[];for(let i=0;i<=14;i++){const u=i/14*PI;a.push([-Math.cos(u)*6.2,-Math.sin(u)*.9])}add(g,plate([[-6.4,-.6],[-6.4,-2.4],[-4.6,-4.6],[-2.6,-5.2],[2.6,-5.2],[4.6,-4.6],[6.4,-2.4],[6.4,-.6],[5.7,-.6],[5.6,-2],[4.2,-3.9],[2.4,-4.4],[-2.4,-4.4],[-4.2,-3.9],[-5.6,-2],[-5.7,-.6]],1.2,BTN,.1));part('iris',wall(g,147.1,44.4,.1),{zoom:5});lab('IRIS',147.1,50.6)}
 part('fassist',wall(btn(),167.6,77.6,.1),{zoom:5});lab('FOCUS\nASSIST',167.6,83.9,1.65);
 {const g=G([k.frame(10.6,12,1.1,1.1,2.6,PLATE)],[rb(8.2,9.6,.4,1.4,DARK,.1)],[rb(8,4,2.4,.9,BTN,.4),0,0,.3]);for(const i of [-.6,.6])add(g,rect(6.6,.3,.15,DEEP),0,i,2.7);part('focus',wall(g,167.6,63.4,0),{zoom:5});lab('FOCUS',167.6,71.3);['A','M','∞'].forEach((s,i)=>{lab(s,177.4,66.6-i*3.2,1.9);wall(rect(1.1,.4,.1,'#e9eceb'),174.8,66.6-i*3.2,.8)})}
 part('pushaf',wall(btn(),167.6,49,.1),{zoom:5});lab('PUSH AUTO',168.6,54.6,1.6);
 {const o={color:'#e9eceb'};for(const [w,h,x,y] of [[.35,8.6,159.4,58.4],[1.4,.35,160,62.7],[1.4,.35,160,54.2]])wall(rect(w,h,.08,'#e9eceb'),x-.9,y,.82)}

 /* ---- rear panel: user buttons and audio controls ---- */
 for(const q of [[205.2,227.7,31,90.4],[227.7,287.3,31,35.7],[227.7,287.3,84.8,90.4],[287.3,299,31,90.4]])bent(...q,.45,BODY);bent(206,226.6,32,89.4,.7,PLATE);
 [['user1','O.I.S.',79.2],['user2','ZEBRA',66.6],['user3','WFM',54],['user4','A. IRIS LEVEL',41.2]].forEach(([id,s,y])=>{part(id,wall(btn(10.6,7.6),215.6,y,.05),{zoom:5});lab(s,215.6,y+5.5,s.length>8?1.6:1.8);lab(id[4],223.4,y,1.8)});
 {const D=zr(60)-3.6,A=y=>zr(y)-2.9,on=(o,x,y,d=0)=>at(o,[x,y,A(y)+d],tilt(260,y));bent(227.8,287.2,35.8,84.7,-3,DARK);
  /* INPUT and CH SELECT switches, three positions each */
  [[70.6,78.6,'INT(L)',1],[47.1,55.8,'INT(R)',2]].forEach(([y,yt,s,n])=>{const sw=()=>{const g=G([k.frame(4.2,9.2,.6,.5,.7,PLATE)],[rb(3.2,8.2,.3,.4,DEEP,.05)],[rb(2.8,2.7,1.5,.4,BTN,.2),0,2.6,.2]);for(const i of [-.5,.5])add(g,rect(2,.22,.1,DEEP),0,2.6+i,1.75);return g};
   part('in'+n,on(sw(),246.4,y,.1),{zoom:3.6});part('sel'+n,on(sw(),260.2,y,.1),{zoom:3.6});
   on(tx('INPUT '+n,1.6),242.4,yt,.12);on(tx('CH'+n,1.6),255.4,yt+2.1,.12);on(tx('SELECT',1.6),255.4,yt,.12);
   ['LINE','MIC','+48V'].forEach((q,i)=>on(tx(q,1.4),i?240.2:240.6,y+2.7-i*2.7,.12));[s,'INPUT1','INPUT2'].forEach((q,i)=>on(tx(q,1.4),253.4,y+2.7-i*2.7,.12));
   for(const x of [243.5,257.1])for(const i of [-1,0,1])on(rect(.5,.4,.05,'#e9eceb'),x,y+i*2.7,.1);
   on(rect(.25,3.4,.05,'#e9eceb'),236.4,y-1.4,.1);for(const q of [.3,-3.1])on(rect(.7,.25,.05,'#e9eceb'),236.8,y+q,.1)});
  [[275.3,72.8,1],[275.3,49.2,2]].forEach(([x,y,n])=>{const g=G([k.ring(6.7,6,1,PLATE)],[k.cyl(6,.3,DEEP)],[k.cyl(5.3,2.8,BTN),0,0,.2],[k.ring(5.3,4.9,.12,DEEP),0,0,3],[k.ring(2.6,2.3,.12,DEEP),0,0,3]);for(let i=0;i<24;i++){const a=i/24*PI*2,b=rect(.35,1.9,.12,i==6?'#e9eceb':'#0c0d0f');add(g,b,Math.cos(a)*3.8,Math.sin(a)*3.8,3);b.rotation.z=a-PI/2}
   part('lv'+n,on(g,x,y),{zoom:3.8});
   for(let i=0;i<=10;i++){const a=(225-i*27)*PI/180,b=rect(.28,i==5?1.6:.9,.06,'#e9eceb'),h=on(b,x+Math.cos(a)*7.7,y+Math.sin(a)*7.7,.1);b.rotation.z=a-PI/2}
   on(tx('CH '+n,1.6),270.4,n<2?81:y-8.6,.12)});
  on(tx('AUDIO\nLEVEL',1.6),275.3,61.6,.12);
  /* clear lid with its hinge and latch */
  const cl=k.mat('#b9b2dc',{roughness:.12,metalness:0,transparent:true,opacity:.12,depthWrite:false}),sh=[[228.6,35.6],[228.6,85,1],[281,85],[286.6,81,3],[287,39.4,3],[281,35.6]];
  const lid=k.mesh(new T.ShapeGeometry(k.shape(rc(sh))),cl);lid.castShadow=false;lid.renderOrder=3;lid.raycast=()=>{};add(M,lid,0,0,D+4.6);
  add(M,rb(5.6,49,4.4,1,PLATE,.4),230.8,60.4,D-.6);for(const y of [66.2,53.8])add(M,rb(4.6,.4,.2,.1,DEEP,0),231,y,D+3.8);add(M,rb(2.8,1,.6,.4,DEEP,.1),225.6,60.4,zr(60)+.9);
  add(M,holed(sh,[[[233,37.2],[233,83.6,1],[280.6,83.6],[284.6,80,2],[285,40,2],[280.6,37.2]]],1,BLK),0,0,D+3.6);
  add(M,rb(6.4,12.6,3,1.4,PLATE,.6),286.4,60.8,D+1.6);add(M,rb(2.2,1,.6,.4,DEEP,.1),297.2,60.4,zr(60)+.3)}
 bent(299.6,304.6,36.4,84.4,.55,BODY);

 /* ================= lower strip with the switches ================= */
 const zs=y=>lerp(y,[[0,31],[3,36],[8,41.4],[13,43.6],[17,44.2],[22,43.6],[26,42],[29.5,38.6]]);
 {const sec=[[-10,0],[-10,29.5],[20,29.5],[36,29.5],[38.6,29.2],[42,26],[43.6,22],[44.2,17],[43.6,13],[41.4,8],[36,3],[30,0]],fx=z=>143+(z-25)*.34,iz=x=>x>200?29:-10;
  const r=(f,s=1)=>sec.map(([z,y])=>{const x=f(z,y);return [x,14+(y-14)*s,z<0?iz(x):Math.max(iz(x),22+(z-22)*s)]});const a=r(z=>fx(z),.9),b=r(z=>fx(z)+1,1);M.add(skin([a,b,r(()=>175),r(()=>240),r(()=>290),r((z,y)=>xr(y)-1.2),r((z,y)=>xr(y)-.2,.96)],BODY,{ring:true,lim:.85}));M.add(solid(a.flatMap((p,i)=>[...p,...a[(i+1)%a.length],fx(15),14,15]),BODY));
  const e=r((z,y)=>xr(y)-.2,.96);M.add(solid(e.flatMap((p,i)=>[...p,...e[(i+1)%e.length],xr(14)-.2,14,36]),BODY));
  const awb=at(G([k.ring(5.8,4.2,1,PLATE)],[k.cyl(3.7,1.7,BTN)]),[fx(25)-.4,10.4,25],[-1,0,.34]);k.part('user7',awb,{n:[-.75,-.02,.65],zoom:6})}
 const low=(o,x,d=0,y=17)=>add(M,o,x,y,44.2+d);
 low(G([k.frame(23,13.4,1,.8,1.6,PLATE)],[rb(21.4,11.8,.6,1,DARK,.1)]),162.6,-.5);
 [['gain','GAIN',156.6,['L','M','H']],['wb','WHITE BAL',169.6,['B','A','PRST']]].forEach(([id,s,x,q])=>{const g=G([k.frame(4.2,6.6,.8,.5,1.6,PLATE)],[rb(3.2,5.4,.3,1.2,DEEP,.05)],[k.cyl(1.5,1.6,SIL,{top:1.3}),0,0,.2]);part(id,low(g,x,.2),{zoom:4.2});q.forEach((w,i)=>{low(rect(.9,.35,.06,'#e9eceb'),x+(id=='wb'?5.1:3),id=='wb'?.75:.2,18.8-i*1.9);low(tx(w,1.35),x+(id=='wb'?(i>1?7.9:6.5):4.5),id=='wb'?.75:.2,18.9-i*2)});at(tx(s,1.5),[x+(id=='wb'?1.8:.8),24.6,zs(24.6)+.35],[0,.42,1])});
 low(rb(.9,7,.3,.4,BTN,.05),164,.1);
 {const sh=[[182,17],[182.6,11,3],[187,7.6,3],[303.4,7.6],[305.6,26.4],[187,26.4,3],[182.6,23,3]];add(M,plate(sh,1.2,PLATE,.3),0,0,42.9)}
 [['shutter','SHUTTER',195.8],['menu','MENU',213.2],['exit','EXIT',235],['disp','DISP/\nMODE CHK',253],['user5','SLOT SEL',290]].forEach(([id,s,x])=>{const g=btn(9.6,7.6);if(id=='disp')add(g,rb(3,.8,.3,.35,DEEP,.05),0,0,1.7);part(id,low(g,x,-.1),{zoom:4.6});low(tx(s,id=='disp'?1.3:1.5),x,.1,id=='menu'||id=='exit'?11.1:id=='disp'?23.7:23.2)});low(tx('SEL/PUSH SET',1.4),224.3,.1,24.6);low(tx('5',1.6),297.2,.1,17);
 for(const x of [204.8,243.8])low(rb(1,8.6,.3,.45,BTN,.05),x,-.1);
 {const g=G([k.frame(10.8,13.6,1.2,1,2,PLATE)],[rb(8.8,11.6,.3,1.2,DARK,.05)]),w=k.cyl(5,5.2,BTN);w.rotation.y=PI/2;add(g,w,-2.6,0,-3.2);for(let i=0;i<28;i++){const a=i/28*PI*2,b=k.box(5.1,.45,.5,'#1a1c1e');add(g,b,0,Math.sin(a)*5.05,-3.2+Math.cos(a)*5.05);b.rotation.x=-a}part('dial',low(g,224.3,0,16.6),{zoom:4.6})}
 {const g=G([k.frame(14,7.6,1,1.1,2.6,PLATE)],[rb(11.6,5.2,.3,1.4,DARK,.05)],[rb(5,4.8,2.3,.9,BTN,.3),1.6,0,.2]);for(const i of [-1,0,1])add(g,rect(.3,3.6,.15,DEEP),1.6+i,0,2.5);part('auto',low(g,271.6,-.1),{zoom:4.6});low(rb(7,2.2,.1,.4,'#e9eceb',0),266.4,.1,23.2);low(k.text('AUTO',{h:1.4,color:'#14171a'}),266.4,.25,23.2);for(const s of [0,1])low(rect(.4,.4,.06,'#e9eceb'),270.8+s*1.7,.1,22.5);low(tx('MANU',1.4),277.4,.1,23.2)}

 /* ================= under the lens: foot, air outlet ================= */
 {const sec=(x,h,w)=>[[x,1,-40],[x,h*.6,-40],[x,h,-36],[x,h,w-8],[x,h*.7,w-2],[x,h*.35,w],[x,1.2,w-2],[x,0,w-5],[x,0,-38]];const rows=[sec(91,15.4,8).map(([x,y,z])=>[x+(15.4-y)*.52,y,z]),sec(101,16,11),sec(112,16.6,13.6),sec(120,17,15.4),sec(131,18,17)];M.add(skin(rows,BODY,{ring:true,lim:.8}));M.add(solid(rows[0].flatMap((p,i)=>[...p,...rows[0][(i+1)%9],95,8,-10]),BODY));
  add(M,G([plate([[-3.4,0],[-3.4,4.6],[-2.4,6.8,1.6],[0,7.8,1.6],[2.4,6.8,1.6],[3.4,4.6],[3.4,0]],2.4,PLATE,.3)],[k.ring(1.7,1.2,.3,STEEL),0,4.8,2.4],[dot(1.2),0,4.8,2.4]),117,0,13.4)}
 {const s=[[90,[[-37,7],[-35.6,19],[-42,31],[-48,45],[-58,46],[-68,42.5],[-73,34],[-74,24],[-71,14],[-62,6]]],[96,[[-37,2],[-35.4,19],[-41,32],[-47.6,56],[-60,55.6],[-70.6,50],[-76,41],[-77,28],[-74.6,9],[-63,1.4]]],[104,[[-37,0],[-34.6,19],[-41,32],[-47.6,58],[-60.6,57.4],[-71.6,53],[-77,45],[-78,29],[-76,9],[-64,0]]],[108.4,[[-37,0],[-34.4,19],[-41,32],[-47.6,60.4],[-60.8,60],[-72,56],[-77.6,48],[-78.4,29],[-76.4,9],[-64,0]]],[112,[[-37,0],[-34,19],[-41,32],[-46,71],[-61,70.6],[-72.4,65],[-78,55],[-78.6,30],[-77,9],[-64,0]]],[120,[[-37,0],[-34,19],[-41,32],[-44,77],[-62,76],[-73.6,71],[-79,62],[-79.4,33],[-77.6,9],[-64,0]]],[127,[[-37,0],[-34,19],[-41,32],[-42,92],[-63.4,88],[-74.6,82],[-79.6,72],[-80,36],[-78,8.6],[-64,0]]],[133,[[-37,0],[-34,19],[-41,32],[-42,95],[-64,90.6],[-75.4,84.6],[-80,74],[-80.6,38],[-78.4,8.6],[-64,0]]]];
  const rows=s.map(([x,p])=>p.map(([z,y])=>[x,y,z]));M.add(skin(rows,BODY,{ring:true,lim:.72}));M.add(solid(rows[0].flatMap((p,i)=>[...p,...rows[0][(i+1)%10],90,26,-56]),BODY));
  /* the louvres, as seen from the front */
  const xs=y=>lerp(y,[[6,89.6],[45,89.5],[50,92.6],[56,95.6],[62,102]]),sl=[];const f=new T.Group;M.add(f);
  for(const [a,b,c,d,y0,y1] of [[-75,-65,-75.6,-66,44,48],[-75.6,-64.4,-75.6,-63.6,38.8,42.2],[-75.6,-63.2,-75.6,-62,34,37.4],[-75.6,-61,-75.6,-59.6,29.4,32.8],[-75.6,-58.8,-75,-57,23.8,28],[-74.6,-52.4,-74,-48.6,13,17.4],[-73.6,-47,-71.6,-50,6.6,11.2],[-62.8,-53.8,-62.8,-53.8,57.6,61.2],[-62.4,-53.4,-62.2,-53,52.8,56.4],[-64,-53,-63.6,-52.4,48.2,51.8],[-63.4,-52,-62.4,-51,43.4,47.2],[-62,-50.8,-60.8,-49.4,38.6,42.2],[-60.4,-48.8,-59.2,-47,34,37.6],[-58.6,-46.4,-57,-43.8,29.2,32.8],[-56.4,-43,-54,-39.4,24.2,28],[-53.4,-38.6,-51,-36,19.8,23.4]]){
   /* a slot: dark hole with a sloping blade */
   const zin=(z,y)=>Math.max(z,-(lerp(y,[[6,68],[14,71],[24,73.8],[34,73],[42.5,68.4],[46,60]]))),A=zin(a,y0),B=zin(c,y1);f.add(poly([[[xs(y0)-.25,y0,A],[xs(y0)-.25,y0,b],[xs(y1)-.25,y1,d],[xs(y1)-.25,y1,B]]],DEEP));f.add(poly([[[xs(y0)-.4,y0,A+.6],[xs(y0)-.4,y0,b-.6],[xs(y0)-.4,y0+1,b-.6],[xs(y0)-.4,y0+1,A+.6]]],PLATE))}
  k.part('fanout',f,{n:[-1,0,-.25],zoom:7,az:.3})}

 /* ================= lens ================= */
 {const L=add(F,new T.Group,0,60.8,0),ribs=(id,x0,x1,r,n,m)=>{const g=new T.Group;g.add(lz([[r-1.2,-x1],[r-.6,-x1],[r-.6,-x0],[r-1.2,-x0]],m));for(let i=0;i<n;i++){const a=i/n*PI*2,b=k.box(1.5,2*PI*r/n*.52,x1-x0-.6,m);add(g,b,Math.cos(a)*(r-.55),Math.sin(a)*(r-.55),-(x0+x1)/2);b.rotation.z=a}L.add(g);k.part(id,g,{n:[1,.1,.12],zoom:9})};
  L.add(lz([[41,-131],[45.6,-130],[45,-128.4],[42.6,-125.6],[42,-122.2],[42,-117],[42.4,-108.8],[42.8,-106.8],[43,-96],[43.5,-85.4],[45,-80.4],[44,-80],[44,-59.6],[45.8,-59],[45.4,-57.4],[44.2,-57.2],[44.2,-56.6],[45.8,-56.4],[46,-50],[45.4,-49.6],[43,-49.6],[42.8,-51]],BLK,.85));
  ribs('irisr',117,121.8,43.6,120,RIB);ribs('zoomr',97,105.8,44.8,84,RIB);ribs('focusr',60,79,46.8,86,RIB);
  L.add(lz([[45.6,-59.6],[46.5,-59.3],[46.5,-58.3],[45.6,-58]],RED,.9));
  /* text on the barrel, as far as the photo can be read */
  for(const [s,q] of [['20x',-22.4],['OPTI',-10.1],['CAL',-3.9],['ZOOM',6.4],['ø67',16],['mm',21.6],['f=8.8',30.4],['-176',37.6],['mm',43.4]]){const a=q*PI/180,o=s=='20x'?k.text(s,{h:2.3,color:'#d8203a'}):tx(s,2);at(o,[92,60.8+Math.sin(a)*43.6,Math.cos(a)*43.6],[0,Math.sin(a),Math.cos(a)],[-1,0,0])}
  /* front with the bayonet for the hood */
  L.add(lz([[43,-51],[38.8,-51.4],[38.6,-54],[33.4,-54],[33.4,-52],[27.6,-55],[27.4,-60]],PLATE,.9));
  for(let i=0;i<5;i++){const a=.35+i*PI*2/5,pts=[];for(let j=0;j<=10;j++)pts.push([Math.cos(a+j*.09)*38.4,Math.sin(a+j*.09)*38.4]);for(let j=10;j>=0;j--)pts.push([Math.cos(a+j*.09)*35.4,Math.sin(a+j*.09)*35.4]);add(L,plate(pts,1.6,BLK,.2),0,0,-53.6)}
  const mk=rb(1,5.4,.3,.4,WH,.05);mk.rotation.z=.62;add(L,mk,-22,32.4,-51.2);
  L.add(lz([[27.4,-60],[22,-57.6],[14,-55.4],[7,-54.3],[0,-54]],k.mat('#10242e',{roughness:.05,metalness:.35}),.5));L.add(lz([[18,-55.9],[17.4,-55.7]],k.mat('#3a5f80',{roughness:.1})))}

 /* ================= lens hood ================= */
 {const H=new T.Group;M.add(H);const oct=(w,y0,y1,c)=>[[w-c,y1],[w,y1-c],[w,(y0+y1)/2],[w,y0+c],[w-c,y0],[0,y0],[c-w,y0],[-w,y0+c],[-w,(y0+y1)/2],[-w,y1-c],[c-w,y1],[0,y1]];
  const dense=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return [0,.25,.5,.75].map(u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)])}),row=(x,p)=>p.map(([z,y])=>[typeof x=='function'?x(z,y):x,y,z]);
  const O=[[1.6,82.4,5,117,14],[14.8,81,6.4,115.6,14],[15.2,80,7,115,14],[36,78.2,8.6,113,15],[46,73,9.6,111.6,18]].map(([x,...a])=>[x,dense(oct(...a))]);
  const base=O[0][1],cir=(r,p=base)=>p.map(([z,y])=>{const a=Math.atan2(y-60.8,z);return [Math.cos(a)*r,60.8+Math.sin(a)*r]});
  /* the sides run in towards the lens from x = 36, the top and bottom do so at the end */
  const rows=[row(0,dense(oct(81.6,5.8,116.2,14))),...O.slice(0,4).map(([x,p])=>row(x,p))];const c=cir(46.2);for(const [x,u,v] of [[42,.42,.06],[46,.72,.16],[48.4,.9,.5],[50,1,1]])rows.push(O[3][1].map(([z,y],i)=>[x,mix(y,c[i][1],v+(1-v)*0),mix(z,c[i][0],u)]));
  H.add(skin(rows,BODY,{ring:true,lim:.86}));
  /* front rim, dark funnel and window */
  const win=dense(oct(41.4,35,87,1.6)),inr=dense(oct(69,16,105.4,10));H.add(skin([rows[0],row(0,inr)],PLATE,{ring:true}));H.add(skin([row(0,inr),row(29,win),row(31,win)],k.mat('#0a0b0c',{roughness:.95}),{ring:true,lim:.8}));H.add(skin([row(31,win),row(49.6,cir(43,win))],DEEP,{ring:true}));
  for(const [z,y] of [[62.6,109.6],[-62.6,109.6],[62.6,12],[-62.6,12]])add(H,at(G([k.cyl(1.9,.3,DEEP)],[screw(1.4,SIL,.4)]),[0,y,z],[-1,0,0]));
  H.add(add(new T.Group,rb(3,3.4,44,.6,PLATE,.3),2,3.6,-20));
  /* lens cover lever in its recess */
  const zc=(x)=>lerp(x,[[36,78],[42,65],[46,56],[50,47.6]]),n=[.86,0,.5],w=(o,x,y,d=0)=>at(o,[x+n[0]*d,y,zc(x)+n[2]*d],n,Y,H);w(rb(15,24,.6,1.6,PLATE,.2),45.4,60.4,-.1);w(rb(5.4,15,.8,1,DEEP,.1),46.2,60.4,.1);k.part('cover',w(G([rb(6,6.4,4.6,1.2,BTN,.6)],[rect(.4,4.8,.2,DEEP),-1.4,0,4.6],[rect(.4,4.8,.2,DEEP),0,0,4.6],[rect(.4,4.8,.2,DEEP),1.4,0,4.6]),46.6,64.4,.6),{n:[.5,0,.86],zoom:6});
  /* release button of the hood */
  at(rb(5.4,9.6,2.4,1.6,BTN,.7),[47.6,103.6,-33],[.5,.8,-.5],[1,0,0],H);
  k.extra('nohood',H,true);k.part('hood',H,{n:[-1,.1,.5],zoom:16})}

 /* ================= hand grip ================= */
 const gs=[[126,[[-42,90],[-63,87.6],[-74.4,81.6],[-79.6,72],[-80,36],[-78,8.6],[-64,0],[-42,0]]],[133,[[-42,95],[-64.6,91.6],[-75.6,85.6],[-80.4,75],[-80.6,38],[-78.4,8.6],[-64,0],[-42,0]]],[150,[[-42,103],[-66,98.6],[-77.6,91.6],[-81.4,80],[-81.6,42],[-79,8.6],[-64,0],[-42,0]]],[166,[[-42,106],[-66.6,103],[-79,95.6],[-83.4,83],[-82.6,44],[-79.4,8.6],[-64,0],[-42,0]]],[180,[[-42,110],[-67,106.4],[-81,98.6],[-87,87],[-84.4,48],[-80,9],[-64,0],[-42,0]]],[192,[[-42,113.6],[-67,109.4],[-83.6,101],[-92,91],[-87,54],[-81,12],[-64,0],[-42,0]]],[202,[[-42,114.6],[-67,110.4],[-85,101],[-94.4,91.6],[-88.6,60],[-81.4,16],[-64,0],[-42,0]]],[211,[[-42,112],[-66,107.4],[-84.6,99],[-94,90],[-88.6,62],[-81,20],[-64,0],[-42,0]]]];
 const gy=(x,z)=>{const p=i=>lerp(x,gs.map(([a,q])=>[a,q[i][1]])),q=i=>lerp(x,gs.map(([a,r])=>[a,r[i][0]]));return z>q(1)?mix(p(1),p(0),(z-q(1))/(q(0)-q(1))):mix(p(2),p(1),(z-q(2))/(q(1)-q(2)))},gn=(x,z)=>{const e=1;return [-(gy(x+e,z)-gy(x-e,z))/2,1,-(gy(x,z+e)-gy(x,z-e))/2]};
 {const rows=gs.map(([x,p])=>p.map(([z,y])=>[x,y,z]));rows.push([[216,108,-46],[217,104,-64],[216.4,96,-83],[215.4,88.6,-92.4],[217,62,-86.6],[213.6,24,-79],[208.4,0,-63],[207,0,-42]],[[221,104,-50],[222.6,97,-54],[223,90,-54],[223.4,80,-53.6],[223.6,58,-53],[219.6,30,-52],[209,1,-51],[207,0,-42]]);M.add(skin(rows,BODY,{ring:true,lim:.8}));
  for(let i=0;i<5;i++)at(rb(6.6,1.1,1.3,.5,DEEP,.3),[210.6-i*.5+.4,89.4-i*2.7,-93.4+i*.75],[.1,.1,-1],[.5,.85,0]);
  /* accessory screw next to the belt */
  at(G([k.ring(3,2.4,.4,PLATE)],[screw(2.2,DARK,.6)]),[135.6,72.6,-80.9],[0,.05,-1])}
 /* zoom lever, IRIS and REC CHECK on top of the grip */
 {const n=[-.3,1,-.17],p=[156.4,gy(156.4,-59)+.2,-59],g=new T.Group;add(g,k.frame(53,15.6,1.6,1.4,4.4,PLATE));add(g,rb(50,12.6,.4,3.4,DARK,.1));const s=[[-24.6,6],[-23.6,7.4],[-19,7.4],[-15.6,5.6],[-8,4],[0,3.6],[8,5],[14,7.4],[18.6,8],[21.6,4],[22.4,1]];const w=add(g,plate([[-24.6,.6],...s.map(q=>[q[0],q[1],1]),[22.4,.6]],11,BTN,.8),0,5.5,0);w.rotation.x=PI/2;part('zoomg',at(g,p,n,[0,0,-1]),{n:[.3,.8,-.6],zoom:7});
  for(const [s,x] of [['T',128.6],['W',185]])at(tx(s,2.4),[x,gy(x,-59)+.35,-59],gn(x,-59),[-1,0,0]);
  part('user6',at(G([k.ring(4.4,2.9,.9,PLATE)],[k.cyl(2.5,1.6,BTN)]),[190,gy(190,-65.4),-65.4],gn(190,-63)),{zoom:5});at(tx('IRIS',1.8),[197.4,gy(197.4,-64)+.3,-64],gn(195,-63),[-1,0,0]);part('recchk',at(G([k.ring(3.3,2.3,.8,PLATE)],[k.cyl(2,1.4,BTN)]),[193.2,gy(193.2,-53.4),-53.4],gn(193,-53)),{zoom:5});at(tx('REC CHECK',1.6),[198.4,gy(198.4,-53.4)+.3,-53.4],gn(197,-53),[-1,0,0])}
 /* power switch around the REC button */
 {const g=G([k.cyl(10.4,1.2,DARK)],[k.ring(10.9,10.2,1.5,PLATE)]);const w=plate([[-5.6,3,3],[-3,6.4,3],[3,7.4,2],[8.8,8,1.4],[10,0,5],[7.4,-6.6,1.4],[2.4,-7.2,2],[-3,-6.2,3],[-5.6,-3,3]],3.4,BTN,.7);add(g,w,0,0,1);add(g,rb(3.4,1.7,.8,.8,PLATE,.2),6.4,0,4.3);k.part('power',g,{n:[.9,.12,-.42],zoom:5});const n=[.9,.12,-.42],c=[217.6,87,-72.4],o=at(g,c,n);o.updateMatrix();add(o,tx('|',2.6),-8.4,5.6,1.3);add(o,G([k.ring(1.2,.85,.1,'#e9eceb')],[rect(.35,1.5,.12,'#e9eceb'),0,.9]),-8.6,-3.6,1.2);
  const r=G([k.ring(4.4,3.8,1,PLATE)],[k.cyl(3.7,1.8,k.mat('#a3282a',{roughness:.45}))]);const h=at(r,c,n);r.position.z=4.2;part('rec1',h,{zoom:5});k.parts.power.forEach(p=>p.obj=o)}
 /* belt: a padded band from the rear loop to the front loop, with its loose end */
 {const st=[[205,88,211,62,-92],[198,88.4,209.4,54,-98],[190,87,205,45,-103.4],[176,81,194,29,-107.6],[160,73,172,20,-105.4],[144,65,153,12,-100.6],[128,57.5,135,8.4,-95.4],[114,49.5,119,9,-91],[104,40,108,13,-87.6],[100,31,101.6,21,-85.4]];
  const pr=[[0,-2.6],[.02,-.6],[.09,.5],[.13,.2],[.17,.9],[.33,1.7],[.5,2],[.67,1.7],[.83,.9],[.87,.2],[.91,.5],[.98,-.6],[1,-2.6],[.7,-2.2],[.5,-2],[.3,-2.2]],P=(q,u,b)=>[mix(q[0],q[2],u),mix(q[1],q[3],u),q[4]-b+(2*u-1)**2*3];
  const B=new T.Group;B.add(skin(st.map(q=>pr.map(([u,b])=>P(q,u,b))),PAD,{ring:true,lim:.7}));B.add(poly([pr.map(([u,b])=>P(st[0],u,b)),pr.map(([u,b])=>P(st[9],u,b))],PAD));
  /* stitching */
  for(const u of [.22,.78])for(let i=2;i<6;i++)for(let j=0;j<8;j++){const e=v=>{const a=st[i],b=st[i+1],q=a.map((n,m)=>mix(n,b[m],v));return P(q,u,1.35)},a=new T.Vector3(...e((j+.2)/8)),b=new T.Vector3(...e((j+.75)/8)),c=k.box(.35,.35,a.distanceTo(b),'#6b7175');c.position.copy(a).lerp(b,.5);c.up.set(0,1,0);c.lookAt(b);B.add(c)}
  /* belt with its buckle and loose end */
  const bl=[[140.6,46.6,147.6,27.4,-104.8],[137,46,144,28,-103.6],[118,35.6,124.4,18,-96.6],[100,25.8,107,8.6,-91.4],[80.6,15,88.6,1.4,-88.6]];B.add(skin(bl.map(([a,b,c,d,z])=>[[a,b,z],[a,b,z-1.7],[c,d,z-1.7],[c,d,z]]),PLATE,{ring:true,lim:.8}));B.add(poly([[[80.6,15,-88.6],[80.6,15,-90.3],[88.6,1.4,-90.3],[88.6,1.4,-88.6]]],PLATE));
  B.add(at(rb(42,5,3.4,1.8,BLK,.7),[99.4,26.6,-90.4],[-.13,.1,-1],[-.46,.88,0]));for(const [x,y] of [[108.6,8],[96.6,29.4]])B.add(at(G([k.frame(5,4,1.6,1,1,BLK)]),[x,y,-83],[0,0,-1],[-.46,.88,0]));
  B.add(at(G([k.frame(7,24,2.6,1.6,2,BLK)]),[208,75,-90],[-.2,0,-1],[-.2,1,0]));
  M.add(B);k.part('belt',B,{n:[-.1,.1,-1],zoom:10})}

 /* ================= handle ================= */
 {const o=[[130,100],[130,107,2],[128.6,117],[125,128,4],[120,137.4,3],[120,154],[134,168],[136,170],[167,170,4],[181,168,4],[195,164.6,4],[240.4,164.6],[240.4,161],[262.8,161],[262.8,162],[279,162,1],[276.6,155.6,3],[280,146.6,3],[296,123.6,3],[302,115,4],[306.4,104],[306.6,98]],h=[[144,131],[146,137.4],[151,141.6],[158,143.4],[166,141],[247,141,4],[256,138,4],[262.4,130],[269.4,119,3],[268.6,113.6,3],[262,111],[235,108],[152,107],[148.6,116]];
  const w=new T.Shape(rc(o).map(p=>new T.Vector2(...p)));w.holes.push(new T.Path(rc(h).map(p=>new T.Vector2(...p))));const g=new T.ExtrudeGeometry(w,{depth:25.4,bevelEnabled:true,bevelSize:2,bevelThickness:2.2,bevelOffset:-2,bevelSegments:4,curveSegments:12});t.soften(g.index?g.toNonIndexed():g,.8);t.lay(g);add(M,k.mesh(g,BODY),0,0,-12.5);
  add(M,plate([[139,139],[145,147,4],[155,152.4,6],[166,153],[181,152.4,4],[191.6,149.6],[191.6,141.6],[178,142.6],[164,141.6],[157,143.6,3],[150,141,3],[145.4,136]],31.6,PAD,1),0,0,-15.6);
  /* wide front part with REC and the zoom lever */
  const r=(x,a,b,h,y0)=>[[x,y0,a],[x,h-3,a],[x,h-.8,a+.8],[x,h,a+3],[x,h,b-3],[x,h-.8,b-.8],[x,h-3,b],[x,y0,b]],R=[r(128,-22,25,168.4,153),r(129,-22,25,170.2,153),r(156,-22,25,170.4,153),r(164,-19.6,24.6,170.4,153),r(171,-16.4,23,170,153),r(177,-15,17.4,169,153),r(184,-14.4,14.8,166.8,152.6)];M.add(skin(R,BODY,{ring:true,lim:.8}));M.add(poly([R[0],R[6]],BODY));
  for(const z of [-17,21])at(G([k.ring(2,1.5,.3,PLATE)],[screw(1.5,SIL,.3)]),[130.8,170.2,z],Y);
  /* screws at the foot */
  for(const s of [1,-1])add(M,G([plate([[130,103],[130,110],[139,110,4],[144.6,106,3],[145.4,103]],2,BODY,.4)],[k.cyl(1.5,2.4,DEEP),135.4,106.4]),0,0,s>0?14.6:-16.6)}
 {const Yh=170.4,g=G([k.frame(27.6,17.6,1,1,3,PLATE)],[rb(25.6,15.6,.5,2.4,DARK,.1)],[rb(24,13.4,.8,3,PLATE,.2),.4,0,.2],[k.ring(5.2,4.3,1.4,BLK),1.2],[k.cyl(4.2,1.8,k.mat('#a3282a',{roughness:.45})),1.2],[rb(.9,10.6,.4,.4,DEEP,.05),-8.8,0,.8]);k.part('rec2',at(g,[150.4,Yh,-10],Y,[0,0,-1]),{n:Y,zoom:6});
  const z=G([k.frame(33,14.8,.9,1.2,5,PLATE)],[rb(23.4,8.6,.6,2.4,DARK,.1)],[plate([[-10.6,-3.6,2],[-10.6,3.6,2],[10.6,3.6,2],[10.6,-3.6,2]],1.7,BTN,.5),0,0,.4]);k.part('zoomh',at(z,[156.6,Yh,11.2],Y,[0,0,-1]),{n:Y,zoom:6});for(let i=0;i<11;i++)at(rect(.3,3,.1,'#e9eceb'),[147+i*2,Yh+.1,21.4],Y,[0,0,-1]);at(tx('T',2),[142,Yh+1,11.2],Y,[-1,0,0]);at(tx('W',2),[171.2,Yh+1,11.2],Y,[-1,0,0]);at(k.cyl(2.1,.3,DEEP),[178.6,168.7,.2],[.3,1,0])}
 /* strap mounts */
 const ear=(x,z,s)=>{const o=holed([[-10,0],[-8.8,4.6,2.6],[-6,6.6,2],[6,6.6,2],[8.8,4.6,2.6],[10,0]],[[[-6.6,2,1.2],[-6.6,4.6,1.2],[6.6,4.6,1.2],[6.6,2,1.2]]],3.6,PLATE);k.part('strap',at(o,[x,155,z],Y,[0,0,s]),{n:[0,.5,s],zoom:7})};ear(149,24.4,1);ear(257.4,-14.4,-1);
 /* hole and shoe on the handle */
 k.part('hhole',at(G([rb(17,17,1.2,1.4,PLATE,.3)],[k.ring(5,3.3,.8,STEEL),0,0,1.2],[k.cyl(3.3,.15,DEEP),0,0,1.2]),[231.9,164.4,0],Y,[0,0,-1]),{n:Y,zoom:5});
 const shoe=(w=21,d=20.6)=>{const g=G([rb(w,d,1,.8,PLATE,.2)],[rb(w-1.6,d-1.6,.3,.6,STEEL,.05),0,0,1]);for(const s of [1,-1]){add(g,rect(w-1,1.4,3.4,STEEL),0,s*(d/2-.8),1);add(g,rb(w-2.4,4,1.1,1,STEEL,.2),-.6,s*(d/2-2.1),3.5)}for(const [x,y] of [[-w/2+3.6,0],[w/2-4.4,4.2],[w/2-4.4,-4.2]])add(g,G([k.ring(1.5,1.1,.2,SIL)],[screw(1.1,SIL,.2)]),x,y,1.3);return g};
 k.part('ashoe',at(shoe(),[251.6,161,0],Y,[0,0,-1]),{n:Y,zoom:5});for(const s of [1,-1])add(M,rb(22.4,3.8,3.6,.3,BODY,.3),251.6,162.7,s*12.6-1.8);at(rb(16.6,20.4,1.4,.8,PLATE,.3),[270.6,161.8,0],Y,[0,0,-1]);
 {const m=k.mat('#e9eceb');at(G([k.ring(1.7,1.4,.08,m)],[rect(.3,5.4,.1,m)]),[192.6,101.9,-24.6],Y,[0,0,-1]);const h=at(G([k.ring(1.75,1.35,.1,m)],[rect(.35,5.6,.12,m)]),[192.6,102,-24.6],Y,[0,0,-1]);k.part('focal',h,{n:Y,zoom:4})}
 /* headphone connector with its cover open to the side */
 {const g=G([k.ring(5.3,4,1.2,PLATE)],[k.cyl(4,.3,DARK)],[jack(3.1),0,0,.2]);const c=rb(4,12.4,1.6,1.9,RUB,.5);c.rotation.z=.62;add(g,c,5.2,-8,.1);const h=rb(5.2,4,1.6,1.2,RUB,.4);h.rotation.z=.5;add(g,h,-2.6,5.8,.1);k.part('phones',at(g,[285,121,15],Z),{n:Z,zoom:5});
  const s=G([k.ring(2,1.65,.08,'#e9eceb')],[rect(1,1.6,.1,'#e9eceb'),-1.9,-1],[rect(1,1.6,.1,'#e9eceb'),1.9,-1]);at(s,[276.4,125.6,15.15],Z)}

 /* ================= viewfinder ================= */
 {const V=new T.Group;M.add(V);const N=48,se=(x,w,h,cy,e)=>Array.from({length:N},(_,i)=>{const a=i/N*PI*2,c=Math.cos(a),s=Math.sin(a);return [x,cy+Math.sign(s)*Math.abs(s)**(2/e)*h,Math.sign(c)*Math.abs(c)**(2/e)*w]});
  const box=[se(277.6,13,3,157.6,5),se(279.4,15.4,7,155,5),se(283,18.6,11.4,151.6,5),se(289,23.4,16.6,146.6,5.4),se(296,27,20.4,142.8,5.4),se(301,28.2,21.2,142.4,5.4),se(325.4,28.2,21.2,142.4,4.6)];V.add(skin(box,BODY,{ring:true,lim:.8}));
  const E=G();V.add(E);E.add(skin([se(325.2,27,20,142.2,4),se(325.4,29,22,142.2,3.6),se(327.4,30,23.2,142.2,3.2),se(347.4,30,23.2,142.2,2.7),se(348,27,20.6,142.2,2.6),se(341,26.4,20.4,142.2,2.4)],BODY,{ring:true,lim:.8}));
  E.add(solid(se(341,26.4,20.4,142.2,2.4).flatMap((p,i,a)=>[...p,...a[(i+1)%N],341,142.2,0]),DARK));k.part('eyepiece',E,{n:[.35,.1,-1],zoom:8});
  at(G([rb(25,17,1,2,PLATE,.2)],[rb(20.6,12.6,.4,1.4,GLOSS,.05),0,0,1]),[341,142.6,0],X);k.part('vf',at(rb(20.4,12.4,.3,1.2,k.mat('#0b1a24',{roughness:.08,metalness:.3}),.05),[342.3,142.6,0],X),{n:X,zoom:5});k.part('eyes',at(G([rb(4.4,11.6,.8,2.1,GLOSS,.2)],[rb(2.6,9,.3,1.2,k.mat('#2a1016',{roughness:.15}),.05),0,0,.8]),[341,143,17.2],X),{n:X,zoom:4.5});
  at(rb(1.8,3.6,.4,.8,'#e9eceb',.05),[323.6,163.7,0],Y);at(k.cyl(.8,.2,'#e9eceb'),[330.4,165.2,0],Y);
  k.part('diop',at(G([rb(12,6,.8,2,DARK,.2)],[rb(5,3.6,2.4,1.2,BTN,.6),0,0,.4]),[316.6,121.4,1.6],[0,-1,0],[0,0,1]),{n:[0,-1,.3],zoom:5});
  /* eye cup: rim measured on the rear view, its depth on the side and top views */
  const rim=[[0,181],[-12,181],[-25,179],[-35,174],[-43,166],[-48,156],[-51,143],[-49,133],[-45,121],[-38,112],[-28,107],[-12,104.4],[0,104.2],[12,105.8],[22,110],[29,117],[34,125],[40,133],[42.6,142],[42,152],[38,160],[31,167.6],[20,174],[10,178.6]],xz=[[-51,395.6],[-45,390],[-40,385],[-30,377],[-20,369],[-10,365],[0,362],[10,360],[20,358],[28,357.4],[35,359],[43,363.4]];
  const ang=rim.map(([z,y])=>[Math.atan2(y-142.2,z),z,y]).sort((a,b)=>a[0]-b[0]);ang.push([ang[0][0]+2*PI,ang[0][1],ang[0][2]]);ang.unshift([ang[ang.length-2][0]-2*PI,ang[ang.length-2][1],ang[ang.length-2][2]]);
  const rp=Array.from({length:N},(_,i)=>{let a=i/N*PI*2;if(a>PI)a-=2*PI;const z=lerp(a,ang.map(q=>[q[0],q[1]])),y=lerp(a,ang.map(q=>[q[0],q[2]]));return [lerp(z,xz),y,z]});
  const b=se(347.6,30.2,23.4,142.2,2.7),inn=se(349,25,19.4,142.2,2.3),row=(u,bow)=>rp.map((p,i)=>{const q=b[i],g=1-(1-u)**bow;return [mix(q[0],p[0],u),mix(q[1],p[1],g),mix(q[2],p[2],g)]}),ir=u=>rp.map((p,i)=>{const q=inn[i],g=1-(1-u)**1.25;return [mix(q[0],p[0],u)+.2,mix(q[1],142.2+(p[1]-142.2)*.955,g),mix(q[2],p[2]*.955,g)]});
  const C=new T.Group;V.add(C);C.add(skin([b,row(.15,1.4),row(.32,1.4),row(.5,1.4),row(.68,1.4),row(.85,1.4),row(1,1),ir(1),ir(.8),ir(.6),ir(.4),ir(.2),ir(0),se(346,24,18.4,142.2,2.3),se(342,24,18.4,142.2,2.3)],RUB,{ring:true,lim:.6}));k.part('eyecup',C,{n:[1,.1,.6],zoom:10})}

 /* ================= head at the front of the handle ================= */
 /* microphones, front tally lamp, light shoe */
 {const o=[[-21,175],[21,175],[26.4,171.4,3],[29.4,160],[30,152.6,3],[27,147.4,3],[20,145.6],[0,144.6],[-20,145.6],[-27,147.4,3],[-30,152.6,3],[-29.4,160],[-26.4,171.4,3]];const g=px(o,37.4,69,BODY,1.8);
  const i=[[-19.4,173],[-16.6,173],[-15,166,2],[-12.6,162.6,2],[12.6,162.6,2],[15,166,2],[16.6,173],[19.4,173],[23.6,169.6,3],[27.4,158],[28,153,3],[24.6,149,3],[0,146.8],[-24.6,149,3],[-28,153,3],[-27.4,158],[-23.6,169.6,3]];add(F,plate(i,1.2,PLATE,.4),0,0,-37.9);
  for(const s of [-1,1]){const m=new T.Group;for(let r=0;r<11;r++){const y=149.6+r*2.1,a=r<6?6.4:lerp(r,[[6,13.6],[7,16.2],[10,17.8]]),b=lerp(y,[[149,24.6],[153,25.4],[160,24],[166,22.4],[171,20.4]]);for(let z=a;z<=b;z+=2.35)add(m,k.cyl(z<19.5&&r<6?.82:.6,.25,DEEP,{seg:14}),s*z,y+(z-6)*.06)}k.part('mic',add(F,m,0,0,-36.8),{n:[-1,0,0],zoom:6})}
  k.part('tallyf',at(rb(3.8,1.9,.8,.9,LAMP,.2),[36.9,154.9,-.4],[-1,0,0]),{n:[-1,0,0],zoom:5});
  const b=[[-12.4,174],[-11.6,181],[11.6,181],[12.4,174]];const w=add(M,plate([[39.4,174],[40.6,181,.6],[60,181,.6],[64.6,174]].map(([a,b,c])=>[a,Math.min(b,177.8),c]),24.4,BODY,.6),0,0,-12.2);k.part('lshoe',at(shoe(),[50.6,177.6,0],Y,[0,0,-1]),{n:Y,zoom:5});
  k.part('speaker',at((()=>{const g=G([rb(1,1,.01,.2,BODY,0)]);return g})(),[92,137.2,0],[0,-1,0],[0,0,1]),{n:[0,-1,.35],zoom:7})}
 add(M,plate([[56,146],[60,144],[69.6,137.8],[72,146]],30,BODY,.5),0,0,-15);
 /* block with the control pad, block with AUDIO INPUT 1 */
 px([[-45,158.8],[-45,138.4],[-16,139.8],[15,139.8],[42,142],[48.4,143],[48.4,158.8]],69,134,BODY,.8);
 for(const z of [-39])for(const x of [73.4,129.6])at(G([k.ring(2.2,1.7,.2,PLATE)],[screw(1.7,SIL,.3)]),[x,158.8,z],Y);
 {const o=[[-45.6,173],[-45.6,137.4],[-68,137.4,7],[-75.6,140.6,5],[-77.2,151,3],[-76.6,166,3],[-75,171.6,4],[-68,173.4,3]];px(o,70,113,BODY,1.4);
  const h=[[71,172],[71.4,183,4],[74,188.4,6],[103,188.4,6],[105.8,183,4],[106.6,172]],q=rc(h).map(([x,y])=>[x,y]);const hd=new T.Group;hd.add(skin([q.map(([x,y])=>[x,y,-67.6]),q.map(([x,y])=>[x,y,-68]).map(p=>p),q.map(([x,y])=>[x,y,-61.6]),q.map(([x,y])=>[x,172+(y-172)*.03,-51.6])].slice(1),BODY,{ring:true,lim:.8}));hd.add(poly([q.map(([x,y])=>[x,y,-68])],BODY));M.add(hd);
  for(const x of [78.3,96.4])k.part('mholder',at(G([k.ring(2.5,1.9,.3,PLATE)],[screw(1.9,SIL,.5)]),[x,181.6,-68],[0,0,-1]),{n:[0,.1,-1],zoom:6});
  for(const x of [77,106])at(G([k.ring(2.1,1.6,.2,PLATE)],[screw(1.6,SIL,.5)]),[x,155.7,-76.9],[0,0,-1]);
  /* clamp: two spring loops, open to the side */
  const C=G([rb(13.2,13.4,.9,1,PLATE,.3)],[screw(2,SIL,.8),0,0,.9]);for(const s of [1,-1]){const p=[];for(let i=0;i<=20;i++){const a=.62+i/20*(2*PI-1.24);p.push([Math.cos(a)*3.5,Math.sin(a)*3.5])}for(let i=20;i>=0;i--){const a=.7+i/20*(2*PI-1.4);p.push([Math.cos(a)*2.6,Math.sin(a)*2.6])}const l=plate(p,13,BLK,.2);l.rotation.y=-PI/2;const e=add(new T.Group,l);l.position.set(6.5,s*3.4,4.4);C.add(e)}
  k.part('cclamp',at(C,[87.4,156.3,-76.6],[0,0,-1]),{n:[.3,.2,-1],zoom:5})}
 /* 3-pin XLR, seen from the outside with the pins as in the rear view */
 const xlr=(a,lev,sc=2.25)=>{const g=G([k.ring(11.2,9.6,1.2,NI)],[k.ring(9.6,8,2.2,NI)],[k.cyl(8,.6,BLK)],[k.ring(8,7.4,1.8,BLK)]);for(const i of [0,1,2]){const b=a+PI+(i-1)*PI/2;add(g,k.ring(1.7,1.05,1,SIL),Math.cos(b)*4.2,Math.sin(b)*4.2,.5);add(g,k.cyl(1.05,.2,DEEP),Math.cos(b)*4.2,Math.sin(b)*4.2,.6)}const l=G([rb(9.6,5,2.6,2,PLATE,.8),0,13.6,.2],[rb(4.4,5,1.4,.6,SIL,.3),0,10,.6],[k.text('PUSH',{h:1.7,color:'#8d9294'}),0,13.8,2.85]);l.rotation.z=lev;g.add(l);for(const s of [0,1]){const c=screw(2,SIL,.6);const b=sc+s*PI;add(g,rb(5,5,.8,2.4,NI,.2),Math.cos(b)*13,Math.sin(b)*13);add(g,c,Math.cos(b)*13.4,Math.sin(b)*13.4,.8)}return g};
 part('xlr1',at(xlr(PI/2,0),[113,155,-60.2],X),{zoom:6});at(tx('AUDIO INPUT 1',1.7),[113.1,141,-60],X);
 /* control pad */
 {const P=(o,x,z,y=0)=>at(o,[x,159.2+y,z],Y,[-1,0,0]),u=(id,o,x,z)=>k.part(id,P(o,x,z,.5),{n:Y,zoom:5});const sh=[];for(let i=0;i<=20;i++){const v=i/20,z=lerp(v,[[0,-15.6],[1,15.6]]);sh.push([z,-(35-6*(1-(z/15.6)**2))])}
  /* local x = -z, local y = -x + 101; the notch faces the monitor */
  const s=[[39.6,24.5,2.4],[39.6,-24.5,2.4],[-26.6,-24.5],[-31,-24.2,1],[-35.8,-18.6,1.4]];for(let i=0;i<=16;i++){const y=-16+i*2;s.push([-34.8+5.8*(1-(y/16)**2),y])}s.push([-35.8,18.6,1.4],[-31,24.2,1],[-26.6,24.5]);const q=plate(s,.8,PLATE,.2);P(q,101,0,-.3);
  const rd=()=>G([k.ring(3.85,2.7,.8,BLK)],[k.cyl(2.5,1.5,BTN)]),ov=()=>G([k.frame(10.4,7.6,.8,1.4,3.7,BLK)],[rb(7.3,4.8,1.5,2.3,BTN,.3)]),l=(s,x,z,h=1.7)=>P(tx(s,h),x,z,.62);
  u('thumb',rd(),87.7,7.2);u('menu2',rd(),114.2,7.2);u('exit2',rd(),114.2,-19.4);u('bars',rd(),114.2,-31.4);u('counter',ov(),94.2,18);u('reset',ov(),107.6,18);
  l('THUMBNAIL',82.6,7.2);l('COUNTER',88.6,18);l('RESET',102,18);l('MENU',109,7.2);l('EXIT',109,-19.4);l('BARS',109,-31.4);l('AUDIO MON/ADV',82.4,-25.6,1.6);l('−',93,-19,2);l('+',93,-31,2);
  for(const [w,h,x,z] of [[.35,13.2,100.9,25.6],[1.3,.35,94.4,25],[1.3,.35,107.6,25]])P(rect(w,h,.08,'#e9eceb'),x,z,.52);
  /* volume rocker */
  u('vol',G([k.frame(20.4,7.6,.8,1.4,3.7,BLK)],[rb(17.6,4.9,.9,2.4,DARK,.2)],[rb(6.2,4.1,1.6,1.8,BTN,.4),-5.5],[rb(6.2,4.1,1.6,1.8,BTN,.4),5.5]),87.7,-25.6);
  /* cross: local x = -z, y = -x */
  P(plate([[-3,16,1.4],[3,16,1.4],[5.2,6.6,2],[6.6,5.2,2],[16,3,1.4],[16,-3,1.4],[6.6,-5.2,2],[5.2,-6.6,2],[3,-16,1.4],[-3,-16,1.4],[-5.2,-6.6,2],[-6.6,-5.2,2],[-16,-3,1.4],[-16,3,1.4],[-6.6,5.2,2],[-5.2,6.6,2]],.7,BLK,.2),101,-6,.4);
  const arm=(id,s,x,z,r)=>{const g=new T.Group,b=plate([[-1.7,3.1,.4],[1.7,3.1,.4],[3.2,-3.1,.4],[-3.2,-3.1,.4]],1.3,BTN,.3);b.rotation.z=r;g.add(b);add(g,typeof s=='string'?tx(s,1.7):s,0,0,1.32);k.part(id,P(g,x,z,.8),{n:Y,zoom:4.4})};
  const tri=(d,x=0)=>add(new T.Group,plate([[-.7*d,.85],[.8*d,0],[-.7*d,-.85]],.06,'#e9eceb',0),x),two=d=>G([tri(d),-.75],[tri(d),.75]);
  arm('play',G([tri(1),-1.3],[rect(.2,1.7,.06,'#e9eceb'),0],[rect(.4,1.6,.06,'#e9eceb'),.9],[rect(.4,1.6,.06,'#e9eceb'),1.7]),88.8,-6,0);arm('stop',rect(1.6,1.6,.06,'#e9eceb'),113.2,-6,PI);arm('rew',two(-1),101,6.2,PI/2);arm('ff',two(1),101,-18.2,-PI/2);k.part('set',P(G([rb(6.4,6.4,1.4,.7,BTN,.3)],[tx('SET',2),0,0,1.42]),101,-6,.8),{n:Y,zoom:4.4})}
 /* LCD monitor, folded open */
 {const h=[[48.4,172.6],[56,173.6,3],[62,171.6,4],[64.4,164,3],[64.4,153,3],[62,146,4],[56,143.4,3],[48.4,143]];px(h,69.4,79.8,BODY,.8);px(h,122.6,133,BODY,.8);px(h.map(([z,y])=>[48.4+(z-48.4)*.92,158+(y-158)*.92]),79.4,123,PLATE,.3);
  const g=G([rb(86,64,14,3,BODY,1.4),0,0,-14],[rb(79,58.4,.5,1.4,GLOSS,.1),0,0,-.1]);const s=k.screen(74.6,49.8,900,(c,w,h)=>{c.fillStyle='#050607';c.fillRect(0,0,w,h)});add(g,s,0,0,.45);k.part('lcd',at(g,[101.2,174,108],Y,[-1,0,0]),{n:[.35,1,0],zoom:9})}

 /* ================= rear ================= */
 const rear=(o,z,y,x=xr(y))=>at(o,[x,y,z],X);
 /* a compartment: rim that follows the rear wall, floor at x0; outline in [z,y] */
 const bay=(o,x0,m,w=1.4,rimM=BODY)=>{const a=rc(o,4),b=inset(a,w);M.add(skin([a.map(([z,y])=>[xr(y)-3,y,z]),a.map(([z,y])=>[xr(y)+.7,y,z]),b.map(([z,y])=>[xr(y)+.7,y,z]),b.map(([z,y])=>[x0,y,z])],rimM,{ring:true,lim:.7}));const f=k.mesh(new T.ShapeGeometry(k.shape(b.map(([z,y])=>[-z,y]))),m);f.material=f.material.clone();f.material.side=T.DoubleSide;f.rotation.y=PI/2;add(M,f,x0,0,0)};
 /* back wall, left open where the battery goes */
 {const B=y=>xr(y),pat=(z0,z1,ys)=>M.add(skin(ys.map(y=>[0,.5,1].map(u=>[B(y),y,mix(typeof z0=='function'?z0(y):z0,typeof z1=='function'?z1(y):z1,u)])),BODY,{lim:.8}));const ys=[0,6,12,20,30,40,50,60,70,80,90,99.5],zo=y=>y<29?zs(y)-3:(y>93?mix(zr(93),26,(y-93)/9):zr(y));const co=y=>y<30.8?lerp(y,[[4.4,27],[7.4,31.6]]):lerp(y,[[31.6,37],[34,40.4],[60,41],[89.6,39.6],[92,33.4],[105.4,23.6]]);pat(zo,co,[4.4,7.4,12,20,29.9]);pat(zo,12.6,[29.9,31.8]);pat(y=>y>93?mix(zr(93),20,(y-93)/12):zo(y),co,[31.8,34,40,50,60,70,80,89.6,92,96,100,105]);pat(zo,12.6,[0,4.4]);pat(13.4,12.4,ys);pat(-32.4,-35.4,ys);pat(-35.4,-51,[0,5,9.6]);pat(-35.4,-51,[88,94,99.5]);pat(12.9,-48,[98.6,102,topY(300)]);pat(12.6,-32.6,[0,4,8.4])}
 /* card compartment */
 bay([[13,31.6],[13,96,2],[17,106,3],[23.6,105.6,2],[33.6,92,3],[39.6,89.6,3],[41,60],[40.4,34,3],[36,31.6]],304,PLATE,1.6);
 for(const [z,y] of [[19.2,101],[35.4,85],[35.4,37],[19.2,37]])rear(G([k.ring(2.1,1.5,.5,PLATE)],[dot(1.5,.3)]),z,y,304);
 rear(rb(9,14.6,.7,1,BLK,.2),22.1,90.4,304);part('usbdev',rear(G([k.frame(3.9,9.4,1.6,.5,1.9,SIL)],[rb(3,8.5,.2,1.4,DEEP,.05)],[rb(.8,6.4,1.1,.3,BLK,.05)]),22.1,90.4,304.7),{zoom:4});
 rear(rb(16.4,41,.5,1,BLK,.1),24.7,61.6,304);
 for(const [id,z,y,lz2,ly,n] of [['slot1',27,67.4,22.4,77.4,1],['slot2',22.6,55.6,27,45.4,2]]){part(id,rear(G([k.frame(3.7,26.2,.7,.4,.5,PLATE)],[rb(2.9,25.4,.25,.3,DEEP,.02)],[rect(1.4,24.6,.3,'#17191b'),.3,0,.1]),z,y,304.5),{zoom:4.4});part('led'+n,rear(rb(1.6,2.8,.7,.7,k.mat(n<2?'#c9b51e':'#2f9a4a',{roughness:.3}),.2),lz2,ly,304.5),{zoom:3.6});}
 for(const [s,z,y] of [['1',20.2,78],['2',29.8,46.6]])rear(tx(s,2.2),z,y,304.6);
 {const g=new T.Group,c='#8d9294',b=(w,h,x,y)=>add(g,rect(w,h,.08,c),x,y);b(.35,5.6,0,0);add(g,k.cyl(.75,.08,c),0,-2.8);add(g,k.shape?k.ext(k.shape([[-.8,2.4],[.8,2.4],[0,3.8]]),.08,c):g,0,0);b(.3,1.6,-1.2,.2);b(1.2,.3,-.6,-.7);b(.3,1.6,1.2,1);b(1.2,.3,.6,.2);add(g,k.cyl(.5,.08,c),-1.2,1);b(1,1,1.2,2);rear(g,28.8,88.6,304.1)}for(const y of [42,52,64,71.6,76,82,86.6])rear(rb(1.6,3,1.6,.3,BLK,.2),14.8,y,304);
 /* HDMI and the wrap-round tally lamp */
 bay([[13.6,4.4],[13.6,30],[31.6,30,1],[31.6,7.4],[27,4.4]],302,PLATE,1.2);part('hdmi',rear((()=>{const h=t.hdmi(15,6.6);h.rotation.z=-PI/2;return G([rb(8.6,17,.6,1,BLK,.1)],[h,0,0,.4])})(),20.4,16.2,302),{zoom:4});for(const y of [27.4,6.6])rear(G([k.ring(1.7,1.2,.5,PLATE)],[dot(1.2,.3)]),17.4,y,302);rear(rb(1.6,9,.5,.8,DEEP,.1),29.2,17.6,302);
 {const m=[];for(let i=0;i<=8;i++){const z=32.4+i*1.1;m.push([z,lerp(z,[[32,xr(17)+.5],[37,xr(17)-.2],[41.4,xr(17)-3.6]])])}const g=new T.Group;g.add(skin([16.2,18.6].map(y=>m.map(([z,x])=>[x+.35,y,z])),LAMP));k.part('tallyr',(M.add(g),g),{n:X,zoom:5});k.part('tallys',at(rb(3.6,2,.8,.8,LAMP,.25),[303.4,17.4,43.6],Z),{n:[.3,0,1],zoom:5})}
 /* battery mount */
 {const o=[[12.4,8.4,1],[12.4,98.6,3],[-32.4,98.6,3],[-32.4,8.4,1]],x0=262;bay(o,x0,DARK,1.2);const b=(q,z,y,d=0)=>at(q,[x0+d,y,z],X);const P=new T.Group;M.add(P);
  P.add(at(rb(40,68,3,2,PLATE,.5),[x0,50.6,-9.7],X,Y,P));for(const y of [79,60,38])for(const s of [1,-1])P.add(at(rb(5,6.4,6,.8,BLK,.6),[x0+2,y-(y==60?-2:0),-9.7+s*18.6],X,Y,P));
  P.add(at(G([k.frame(9,13,2.6,1.2,1,BLK)],[screw(1.2,SIL,.6),0,-1.8,3]),[x0+2.6,78.4,-9.6],X,Y,P));P.add(at(G([k.ring(2.7,2.2,.4,BLK)],[dot(2.2,.2)]),[x0+3,59.6,-9.6],X,Y,P));P.add(at(k.frame(4.6,2,.4,.4,.2,BLK),[x0+3,37.4,-9.6],X,Y,P));
  const c=rb(19,4,8,.6,BLK,.3);P.add(at(c,[x0+2,17.4,-9.6],X,Y,P));for(let i=0;i<6;i++)P.add(at(rect(.9,2.8,.4,GOLD),[x0+10,17.4,-2.2-i*3],X,Y,P));k.part('batt',P,{n:X,zoom:8});
  for(const z of [7.4,-26.6])rear(G([k.ring(2.8,2,.6,PLATE)],[screw(1.9,SIL,.8)]),z,11.6,xr(11)-1.4);
  /* air inlet above the battery, with the release button beside it */
  const f=new T.Group;M.add(f);f.add(at(rb(28.6,11.4,.6,.8,DEEP,.1),[xr(92)-7,90.8,-1.6],X,Y,f));for(let i=0;i<6;i++)f.add(at(rb(1.2,11,6,.3,PLATE,.2),[xr(92)-7,90.8,10.8-i*4.9],X,Y,f));for(const y of [89.2,90.9])f.add(at(rb(28.4,.9,3.4,.2,PLATE,.1),[xr(92)-7,y,-1.6],X,Y,f));k.part('fanin',f,{n:X,zoom:5});
  M.add(at(rb(43,1.6,46,.4,BODY,.2),[x0+1,84.6,-10],X));k.part('battrel',rear(G([rb(14.4,12.2,7.4,2.6,BTN,1)],[k.text('PUSH',{h:1.8,color:'#6d7376'}),0,1.4,7.45]),-24.2,92,xr(92)-7),{n:X,zoom:5})}
 /* terminal panel: audio 3&4, remote, LAN and DC */
 bay([[-35.4,9.6,1],[-35.4,88],[-62.6,88],[-62.6,9.6]],303.4,PLATE,.9);
 for(const [z,y] of [[-38.3,80],[-38.3,19]])rear(G([k.ring(2.3,1.7,.6,BLK)],[dot(1.7,.3)]),z,y,303.4);rear(G([k.ring(2.3,1.8,.4,PLATE)],[screw(1.8,DARK,.4)]),-48.6,57.7,303.4);
 part('avout',rear(jack(3),-44.6,65.7,303.4),{zoom:4});part('remote',rear(G([k.ring(3,1.45,.8,BLK)],[dot(1.45,.2)]),-43.4,51,303.4),{zoom:4});
 {const g=G([k.frame(15.2,17,1.2,.6,.6,SIL)],[rb(14,15.8,.25,.3,BLK,.02)],[rect(7.4,12.2,.35,DEEP),-1.6,0],[rect(2.6,7,.35,DEEP),3.2,0],[rect(1.8,3.6,.35,DEEP),5,0]);for(let i=0;i<8;i++)add(g,rect(2.8,.5,.6,GOLD),-3.8,(i-3.5)*1.06,.3);part('lan',rear(g,-48.8,36.5,303.4),{zoom:4});rear(rb(7.4,2.4,.8,1,BLK,.2),-49.2,25.6,303.4)}
 part('dcin',rear(G([k.ring(4.3,3.2,1.2,BLK)],[dot(3.2,.2)],[k.ring(1.8,1.1,1,BLK)],[k.cyl(.6,1.1,GOLD)]),-46,18,303.4),{zoom:4});
 for(const [s,z,y] of [['AV OUT',-52.8,65.8],['REMOTE',-52.4,51.2],['LAN',-38.6,37.4],['DC IN\n12 V',-54.4,20.6]])rear(tx(s,1.6),z,y,303.55);for(const y of [42,59.8,78])rear(rb(3,5.4,1.6,.4,BLK,.2),-34,y,xr(y)-1);for(const y of [47,57,67])rear(rb(1.6,7,1.4,.4,BLK,.2),-61.4,y,xr(y)-.6);rear(rb(25,3.4,1,.6,BLK,.2),-48.6,8.2,xr(8)-.4);
 /* polarity sign of the DC connector */
 {const g=new T.Group,c='#e9eceb';add(g,k.ring(.95,.7,.08,c));add(g,k.cyl(.35,.08,c));for(const s of [-1,1]){const d=k.frame(1.5,1.5,.08,.22,.1,c);d.rotation.z=PI/4;add(g,d,s*3);add(g,rect(1,.22,.08,c),s*1.45);add(g,rect(.7,.2,.09,c),s*3);if(s>0)add(g,rect(.2,.7,.09,c),3)}g.scale.setScalar(.95);rear(g,-54.4,16.2,303.55)}
 /* side block with the angled connectors */
 {const fp=zm=>{const q=lerp(-zm,[[60,0],[70,2],[88,7.6],[95,10]]);return [[251.6,-50],[254.6,-53],[257,-60],[258.4,Math.min(-60,zm+16)],[261.4,Math.min(-61,zm+8.6)],[266,Math.min(-62,zm+5.6)],[290.8,zm-.1],[292.6,zm+1.4],[300,-62.4],[301.4,-61],[301.4,-50]]},S=[[0,-66],[2,-76],[5,-90],[8,-93.6],[12,-95],[34,-95],[36.6,-93.6],[37.4,-88.2],[60,-88.2],[84,-88],[87.6,-86.6],[90.4,-82],[92.4,-74],[94,-60]];
  M.add(skin(S.map(([y,z])=>fp(z).map(([x,w])=>[x,y,w])),BODY,{lim:.8}));const c=fp(-60);M.add(poly([c.map(([x,w])=>[x,94,w])],BODY));
  const n=[.956,0,-.296],xs=z=>300-(-62.4-z)*.31,o=(q,z,y,d=0)=>at(q,[xs(z)+n[0]*d,y,z+n[2]*d],n);
  o(k.ext(k.shape(rc([[-8.6,-24.6,6],[-8.6,24.6,6],[8.6,24.6,6],[8.6,-24.6,6]])),.9,DARK,.2),-72.4,59.8,-.2);o(k.frame(18.4,50.4,1.6,.8,7,PLATE),-72.4,59.8,-.2);
  [['sdi',76],['tc',59.8]].forEach(([id,y])=>{part(id,o(bnc(false,12),-72.4,y,-4.4),{zoom:4.6});o(rb(2.6,8.8,.9,1,BLK,.2),-83.4,y,0);});o(rb(2.6,8.8,.9,1,BLK,.2),-83.4,43.6,0);
  part('xlr2',o(xlr(0,-PI/2,.68),-78.6,19,.2),{zoom:6});
  /* side panels and the accessory holes */
  const m=[-.224,0,-.975],e=(q,x,y,d=0,z0=-88.2)=>at(q,[x+m[0]*d,y,z0+(290.8-x)*.23+m[2]*d],m);
  for(const y of [73.7,48.7])k.part('accm',e(G([k.ring(4.4,3.5,.4,PLATE)],[screw(3.3,SIL,.8)]),275.6,y,.1),{n:m,zoom:6});
  e(rb(33,29,.5,3,PLATE,.2),274.6,21,.1,-95.1)}
 /* USB host cover */
 {const r=(y,x0,x1,z0)=>[[x0,y,-22],[x0,y,z0+3],[x0+3,y,z0],[x1-3,y,z0],[x1,y,z0+3],[x1,y,-22]],g=new T.Group;g.add(skin([r(98,278,299,-51.4),r(99,276.6,300,-53),r(103,274,302.4,-53.6),r(109.6,278,298.6,-53),r(116,281,295.4,-51.4),r(117.2,282.4,294,-49)],BODY,{lim:.8}));g.add(poly([r(117.2,282.4,294,-49)],BODY));g.add(at(rb(18,1.6,1.6,.7,DARK,.4),[288.4,109,-53.2],[0,0,-1],Y,g));g.add(at(rb(8,1.4,.4,.6,DARK,.1),[288.2,117.2,-44],Y,[0,0,-1],g));g.add(at(tx('USB2.0 HOST',1.9),[288.2,104,-53.8],[0,.1,-1],Y,g));M.add(g);k.part('usbhost',g,{n:[.1,.3,-1],zoom:6})}

 /* ================= underside ================= */
 {const g=G([rb(44,28,1.2,2,PLATE,.4)]);const h=(r,q)=>G([k.ring(r+1,r,.5,SIL)],[k.cyl(r,.15,DEEP)]);for(const [x,r] of [[-11.6,3.2],[0,3.2],[12.4,4.75]])add(g,h(r),x,0,1);k.part('tripod',at(g,[141,.3,-4],[0,-1,0],[0,0,1]),{n:[0,-1,.2],zoom:8});at(rb(46,30,.4,3,BODY,.1),[214,.1,-6],[0,-1,0],[0,0,1])}
 return M};
