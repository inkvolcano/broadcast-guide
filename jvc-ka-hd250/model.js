/* 3D model of the JVC KA-HD250. Scale: 1 unit = 20 mm.
   Measured in millimetres from the drawings on page 15 of JVC's instructions LST0445-001B-H, parts from pages 7 and 8. Colours from JVC's GY-HD250 brochure.
   x goes to the right as seen from the front (the left side of the unit is at +x), 0 is the middle of the viewfinder holder. y up from the bottom, z back from the front. */
const U=1/20;
const LOOK={holder:[-.4,.8,.6],shoe:[-.4,.8,.6],lever:[-.5,.9,.45],clip:[-.5,1,.5],pin:[-.3,1,.75],vf20:[.2,1,.4],prompt:[.2,.25,1],vfcable:[-.6,.7,.9],breaker:[-.4,1,.3],bnc:[-1,.15,.2],tout:[-1,.1,.2],tin:[-1,.1,.2],rm:[-.75,-.3,-1],tally:[.1,.2,-1],icom:[.1,.15,-1],mic:[.1,.15,-1],level:[.1,.15,-1],call:[.1,.15,-1],dc:[.1,.15,-1],holes:[-.15,-1,.2],bottom:[-.2,-1,.2],door:[-1,.3,.5],scr:[-1,.15,.25],gen:[-1,.7,.6],vid:[-1,.7,.6],dcc:[-1,.7,.6],comp:[-1,.7,.6],studio:[-1,.7,.6],remote:[-1,.7,.6],col:[1,.35,.6],base:[.8,.6,.9],floor:[-.2,1,.5],panel:[-1,.2,.3],rear:[0,.15,-1]};
function buildKah(k){
 const T=k.T,PI=Math.PI,root=k.group(null,14*U,-118*U,165*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
 const body=DK('#131518',.62),front=DK('#17191b',.7),dark=DK('#0a0b0c',.75),blk=DK('#050506',.8),key=DK('#131416',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.3}),metD=k.mat('#7f8487',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.7,roughness:.35}),wht=k.mat('#dfe3e2',{roughness:.6}),ink='#e4e7e6',LINE=k.mat('#c9cdcc');
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.3)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||28}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,(z||0)*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o});
 const P=(i,o,q)=>{const w=LOOK[i];if(w){root.updateMatrixWorld(true);q={...q,n:new T.Vector3(...w).normalize().applyQuaternion(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).toArray(),az:0,el:.1}}return k.part(i,o,q)};
 const F=(o,x,y,z=0)=>put(FR,o,x,y,-z),G=(o,x,y,z)=>put(RE,o,x,y,z);
 const cross=(r,m=metD)=>{const g=new T.Group;g.add(cyl(r,1.2,m,18));for(const [w,h] of [[r*1.15,r*.28],[r*.28,r*1.15]])put(g,box(w,h,.12,blk),0,0,1.2);return g};
 const pts=(L,S=new T.Shape)=>{L.forEach(([x,y],i)=>i?S.lineTo(x*U,y*U):S.moveTo(x*U,y*U));S.closePath&&S.closePath();return S},rect=(x,y,w,h)=>pts([[x-w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2]],new T.Path),hole=(x,y,r)=>{const p=new T.Path;p.absarc(x*U,y*U,r*U,0,PI*2,true);return p};

 /* polygon with a rounded corner at each point [x,y,r] */
 const rp=(L,S=new T.Shape)=>{const n=L.length;L.forEach(([x,y,r=0],i)=>{const [ax,ay]=L[(i+n-1)%n],[bx,by]=L[(i+1)%n],da=Math.hypot(ax-x,ay-y),db=Math.hypot(bx-x,by-y),q=Math.min(r,da/2,db/2),p1=[(x+(ax-x)/da*q)*U,(y+(ay-y)/da*q)*U],p2=[(x+(bx-x)/db*q)*U,(y+(by-y)/db*q)*U];i?S.lineTo(...p1):S.moveTo(...p1);if(q)S.quadraticCurveTo(x*U,y*U,...p2)});S.closePath();return S},PT=()=>new T.Path;
 const rrect=(x,y,w,h,r,S)=>rp([[x-w/2,y-h/2,r],[x-w/2,y+h/2,r],[x+w/2,y+h/2,r],[x+w/2,y-h/2,r]],S);
 /* extruded outline, front face at depth z1, rear at z2 (seen from the front) */
 const slab=(sh,z1,z2,m,b=0)=>{const o=k.ext(sh,(z2-z1-2*b)*U,m,b*U);return F(o,0,0,z2-b)};
 /* side profile [z,y] extruded over x */
 const prof=(p,x1,x2,m,g=root)=>{const o=k.ext(rp(p.map(([z,y,r])=>[-z,y,r])),(x2-x1)*U,m,0),q=new T.Group;o.rotation.y=PI/2;/* local x -> -z */o.scale.x=-1;o.position.x=x1*U;q.add(o);g.add(q);return q};
 /* surface through rows of points, flat shaded */
 const loft=(rows,m,ends)=>{const V=[],t=(...p)=>p.forEach(([x,y,z])=>V.push(x*U,y*U,-z*U));for(let j=0;j<rows.length-1;j++)for(let i=0;i<rows[j].length-1;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i],d=rows[j+1][i+1];t(a,b,c,b,d,c)}if(ends)for(const r of [rows[0],rows[rows.length-1]])for(let i=1;i<r.length-1;i++)t(r[0],r[i],r[i+1]);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const q=m.clone();q.side=T.DoubleSide;const o=new T.Mesh(g,q);o.castShadow=o.receiveShadow=true;root.add(o);return o};
 const scr=k.mat('#3a3d42',{metalness:.6,roughness:.45});
 const zcyl=(r,z1,z2,m,x,y,s)=>F(cyl(r,z2-z1,m,s),x,y,z2);
 const lamp=(w,h,f)=>k.screen(w*U,h*U,64,(c,a,b,st)=>{c.fillStyle=f(st);c.fillRect(0,0,a,b)});

 const plan=(p,y1,y2,m,bv=0)=>{const o=k.ext(rp(p),(y2-y1-2*bv)*U,m,bv*U),q=new T.Group;o.rotation.x=-PI/2;o.position.y=(y1+bv)*U;q.add(o);root.add(q);return q};
 const lathe=(p,m,x,y)=>{const o=new T.Mesh(new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*U,z*U)),64),m);o.rotation.x=-PI/2;o.position.set(x*U,y*U,0);o.castShadow=o.receiveShadow=true;root.add(o);return o};
 const rub=DK('#0e0f11',.85);rub.side=T.DoubleSide;const rib=DK('#101114',.6);
 const top=k.face(root,'top',0,0,0),place=(f,o,x,y,z)=>{f.add(o);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(x*U,y*U,-z*U));f.worldToLocal(w);o.position.copy(w);return o},onT=(o,x,y,z)=>place(top,o,x,y,z),bot=k.face(root,'bottom',0,0,0);
 const sx=(o,x,y,z,s=1)=>{const g=new T.Group;g.add(o);g.rotation.y=s*PI/2;g.position.set(x*U,y*U,-z*U);root.add(g);return g};


 /* closed solid through loops of points [x,y,z] */
 const solid=(rows,m)=>loft(rows.map(r=>[...r,r[0]]),m,true);
 const screw=(r,m)=>{const g=new T.Group;g.add(cyl(r,.7,m||DK('#1b1c1e',.45),22));for(const [w,h] of [[r*1.2,r*.24],[r*.24,r*1.2]])put(g,box(w,h,.1,blk),0,0,.72);return g},boss=(r=3.5,h=3.2)=>{const g=new T.Group;g.add(ring(r,1.5,h,rub));put(g,cyl(1.5,.3,dark),0,0,h-1.6);return g};


 const silver=k.mat('#b4b2ac',{metalness:.75,roughness:.38}),pins=(g,L,r,h,z,m=gold)=>L.forEach(([x,y])=>put(g,cyl(r,h,m,12),x,y,z)),G0=()=>{const g=new T.Group;root.add(g);return g};
 /* rounds the shading of a loft where neighbouring faces meet at less than 42 degrees */
 const smooth=o=>{const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,M=new Map,c=[];for(let i=0;i<p.count;i++){const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();(M.get(key)||M.set(key,[]).get(key)).push(i)}for(let i=0;i<p.count;i+=3){const a=new T.Vector3().fromBufferAttribute(p,i),b=new T.Vector3().fromBufferAttribute(p,i+1).sub(a),d=new T.Vector3().fromBufferAttribute(p,i+2).sub(a);const x=b.cross(d);c.push(x,x,x)}for(const L of M.values())for(const i of L){const f=c[i],u=f.clone().normalize(),v=new T.Vector3;for(const j of L)if(c[j].clone().normalize().dot(u)>.74)v.add(c[j]);if(v.lengthSq()>0){v.normalize();n.setXYZ(i,v.x,v.y,v.z)}}n.needsUpdate=true;return o};
 const S=(rows,m=body)=>smooth(solid(rows,m)),R=(y,a,b,c,d,e=0)=>{const X=Math.min(a,b),W=Math.max(a,b);return e?[[X,y,c+e],[X+e,y,c],[W-e,y,c],[W,y,c+e],[W,y,d-e],[W-e,y,d],[X+e,y,d],[X,y,d-e]]:[[X,y,c],[W,y,c],[W,y,d],[X,y,d]]};
 const lampS=(r,f)=>{const s=k.screen(2*r*U,2*r*U,64,(c,a,b,st)=>{c.clearRect(0,0,a,b);c.fillStyle=f(st);c.beginPath();c.arc(a/2,b/2,a*.49,0,7);c.fill()});s.material.transparent=true;return s};
 const bnc=(h=14)=>{const g=new T.Group;g.add(ring(7,4.8,1.4,silver));put(g,ring(4.8,3.7,h,silver),0,0,.2);put(g,cyl(3.7,h-5,wht),0,0,.2);put(g,cyl(1,h-2,gold,14),0,0,.2);for(const a of [-1,1])put(g,box(2,1.6,1.6,silver),a*5.2,0,h-4);return g};
 const lab=(s,h,w,H)=>{const g=new T.Group;g.add(txt(s,h));put(g,k.frame(w*U,H*U,.28*U,.6*U,.06*U,wht),0,0,0);return g};

 /* ---------- base ---------- */
 {const g=G0(),A=o=>g.attach(o),arc=[];for(let i=0;i<=14;i++){const t=i/14;arc.push([-96+43*Math.sin(t*PI/2),302-176*(t*.62+.38*(1-Math.cos(t*PI/2)))])}
  /* right half with the hollow for the RM connector, left half plain */
  const a=[[80,4,4],[80,321,4],[-96,321,4],[-96,302],...arc.slice(1),[-96,119.6,3],[-96,4,4]];const lower=k.ext(rp(a),44*U,body,.6*U),q=new T.Group;lower.rotation.x=-PI/2;lower.scale.y=1;q.add(lower);q.position.y=.6*U;root.add(q);A(q);
  q.traverse(m=>{if(m.isMesh){const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)/U<12)p.setY(i,p.getY(i)+(9-9*(p.getZ(i)/U)/45)*U);p.needsUpdate=true;m.geometry.computeVertexNormals()}});
  A(plan([[-96,0,4],[80,0,4],[80,325,4],[-96,325,4]],44.4,49.6,body,.6));
  /* left wall: high at the front, low in the middle */
  A(prof([[3,49,1],[3,59.6,1.5],[108,59.6,4],[130,44,4],[224,44,6],[232,52],[232,40],[20,40]],48,79.6,body));
  A(prof([[3,49,1],[3,59.6,1.5],[226,59.6,1],[226,49]],-93,-46,body));A(prof([[3,49],[3,59.6,1.5],[14,59.6],[14,49]],-47,49,body));P('base',g,{zoom:13})}
 {const g=G0(),A=o=>g.attach(o);A(plan([[-46.5,14],[48.5,14],[48.5,322],[-46.5,322]],49.4,50.4,dark));A(plan([[-31,250,8],[31,250,8],[31,302,4],[-31,302,4]],50,56,body,.8));P('floor',g,{zoom:11})}
 {const g=G0(),A=o=>g.attach(o);A(plan([[-40,18],[40,18],[40,158,8],[-40,158,8]],50,53.4,body,.5));for(const s of [-1,1]){A(plan([[s*40,18],[s*40,156,4],[s*32,156,3],[s*32,112,6],[s*16,72,4],[s*16,18]],53,62,body,.8));A(plan([[s*37,18],[s*37,110],[s*33.6,110],[s*33.6,18]],61.6,64,key,.3))}P('mount',g,{zoom:8})}
 {const g=G0();g.attach(onT(k.cyl(4.4*U,7*U,met,{seg:24}),0,53.4,48));g.attach(onT(rb(11,9,2,1.6,metD,.3),0,53.4,36));P('clip',g,{zoom:4.5})}
 {const g=G0(),A=o=>g.attach(o);A(prof([[158,50,2],[156,60,4],[172,66,4],[196,62,4],[200,50,2]],42,46,key));A(prof([[160,50,1],[158,62,2],[166,64,2],[172,52,1]],47,51,key));A(onT(cyl(3.4,2,met,20),44.5,62,186));P('lever',g,{zoom:4.5})}
 {const g=G0();g.attach(onT(cyl(4,4,met,24),0,55.6,278));g.attach(onT(cyl(7,2.4,met,28),0,59.4,278));g.attach(onT(box(10,1.4,.3,blk),0,61.9,278));P('pin',g,{zoom:4})}

 /* ---------- column ---------- */
 const lerp=(t,y)=>{for(let i=1;i<t.length;i++)if(y<=t[i][0]){const [a,b]=[t[i-1],t[i]],q=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*q}return t[t.length-1][1]};
 const RA=[[50,0],[196,25],[206,22],[214,13],[219,-4],[223,-7.5],[235,-7.5],[243,-2.5]],XC=[[50,80],[150,80],[180,77.5],[205,73],[225,67.5],[240,62],[243,59]],XB=[[50,96],[68,124],[173,124],[179,121],[184,113],[192,104],[208,89],[221,87],[235,83],[243,77]],FR0=y=>213+(50-y)*.0675*1+13-13*(1);
 const fz=y=>226-(y-50)*.0675,rz=y=>325-lerp(RA,y);
 const YS=[50,68,90,110,130,150,166,173,179,184,192,200,206,211,215,219,223,229,235,239.5,243];
 {const g=G0(),A=o=>g.attach(o);
  A(S(YS.filter(y=>y!=173&&y!=184).map(y=>{const x=lerp(XC,y);return [[48,y,325],[x-9,y,rz(y)],[x,y,rz(y)-(y<213?9:4)],[x,y,fz(y)+3],[x-3,y,fz(y)],[48,y,fz(y)]]})));
  A(S([222,243].map(y=>[[48.2,y,rz(y)],[-59,y,rz(y)],[-59,y,fz(y)],[48.2,y,fz(y)]])));
  A(F(box(107,108,2,dark),-5.5,165,322));A(F(box(107,3,8,body),-5.5,112,322));for(const [x,y] of [[42.6,181],[-42.6,181],[42.6,124],[-42.6,124]])A(G(cyl(1.6,.3,metD,14),-x,y,322.1));
  for(let i=0;i<9;i++)A(prof([[fz(121-i*4)+1.5,120.6-i*4],[fz(121-i*4)+1.5,122.2-i*4],[rz(121-i*4)-11,122.2-i*4],[rz(121-i*4)-11,120.6-i*4]],79.8,80.25,blk));
  A(sx(rb(27,10,.4,1.4,dark,.1),80,79,268));A(sx(txt('JVC',6.4,{w:800}),80.7,79,268));P('col',g,{zoom:12})}
 {const g=G0(),A=o=>g.attach(o);A(onT(rb(40,94,1.6,6,key,.3),0,243,270));const o=k.ext(rp([[-6,244.6],[6,244.6],[12.6,250],[12.6,253],[5,253],[5,251],[-5,251],[-5,253],[-12.6,253],[-12.6,250]]),73.4*U,dark,.2*U);A(F(o,0,0,306));A(onT(cyl(3.2,3.4,metD,20),9,253,239));A(onT(rb(9,14,.2,4,blk,0),0,251,266));P('holder',g,{zoom:5.5})}
 {const g=G0();g.attach(G(ring(6,4.4,2,key),-30,230,rz(230)));g.attach(G(lampS(4.4,s=>s.tl=='PVW'?'#2fe06a':s.tl=='PGM'?'#ff2a1c':'#3b2a2a'),-30,230,rz(230)+1));P('tally',g,{zoom:3.6})}

 /* ---------- door with a hinge at the rear ---------- */
 const list=[];
 {const g=G0(),A=o=>g.attach(o);A(S(YS.map(y=>{const o=-lerp(XB,y),c=-Math.min(lerp(XC,y)+16,Math.abs(o)),b=y<70?14:y<179?lerp([[70,14],[179,34]],y):lerp(RA,y)+4,m=Math.max(Math.abs(c)-1,64);return [[-60,y,325],[-m,y,rz(y)],[o,y,Math.min(325-b,rz(y))],[o,y,fz(y)+(Math.abs(o)>100?8:3)],[-m,y,fz(y)],[-60,y,fz(y)]]})));
  for(let i=0;i<9;i++){const y=121-i*4;A(prof([[fz(y)+8,y-.4],[fz(y)+8,y+1.2],[rz(y)-11,y+1.2],[rz(y)-11,y-.4]],-124.3,-123.8,blk))}
  A(sx(rb(27,10,.4,1.4,dark,.1),-124,79,268,-1));A(sx(txt('JVC',6.4,{w:800}),-124.7,79,268,-1));
  A(sx(rb(82,150,.4,4,dark,.1),-59.6,140,272));for(const y of [80,110,140,170,200])A(prof([[236,y],[236,y+2.4],[308,y+2.4],[308,y]],-59.8,-55,front));list.push(['door',g,{zoom:12}])}
 {const g=G0();g.attach(sx(ring(10,8.6,3,dark),-84.4,229,234,-1));const c=new T.Group;c.add(cyl(8.4,4,key,36));put(c,box(16,1.8,.3,blk),0,0,4);g.attach(sx(c,-84,229,234,-1));list.push(['scr',g,{zoom:4}])}
 {const D=G0(),W=G0();W.position.set(-61*U,0,-322*U);for(const [,g] of list)D.add(g.clone());root.updateMatrixWorld(true);W.attach(D);W.rotation.y=-PI*.56;k.extra('open',W);for(const [,g] of list)k.extra('open',g,true);for(const [i,g,o] of list)P(i,g,o)}

 /* ---------- connectors at the front ---------- */
 {const g=G0(),o=new T.Group;o.add(ring(10,8,.8,metD));put(o,cyl(8,.2,blk),0,0,.1);const L=[];for(let i=0;i<12;i++)L.push([Math.cos(i/12*PI*2)*5.6,Math.sin(i/12*PI*2)*5.6]);for(let i=0;i<7;i++)L.push([Math.cos(i/7*PI*2)*3,Math.sin(i/7*PI*2)*3]);L.push([0,0]);pins(o,L,.55,.6,.2);g.attach(onT(o,63,59.6,70));P('vf20',g,{zoom:4})}
 {const g=G0(),A=o=>g.attach(o);const o=new T.Group;o.add(rb(36,38,.4,2,dark,.1));put(o,bnc(11),0,-4,.4);A(F(o,56,21,2.8));P('prompt',g,{zoom:4})}
 {const g=G0();g.attach(onT(ring(3.6,2.4,.6,metD),-70,59.6,82));g.attach(onT(cyl(2.4,1.2,DK('#2a2c2e',.5)),-70,59.6,82));P('breaker',g,{zoom:4})}
 const cable=(pts,r,m)=>{const t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x,y,z])=>new T.Vector3(x*U,y*U,-z*U))),60,r*U,12),m||rub);t.castShadow=true;root.add(t);return t},dirP=(o,x,y,z,to)=>{const g=new T.Group;g.add(o);g.position.set(x*U,y*U,-z*U);g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(to[0],to[1],-to[2]).normalize());root.add(g);return g};
 {const g=G0(),A=o=>g.attach(o);A(onT(ring(6.4,3.4,1,rub),-76,59.6,14));A(cable([[-76,56,14],[-76,78,13],[-82,86,2],[-92,70,-14],[-98,40,-24],[-112,22,-34],[-122,21,-40]],3.1));const o=new T.Group;o.add(cyl(5,16,rub,20));A(dirP(o,-116,21.5,-36.5,[-1,0,-.6]));A(place(top,cyl(8.6,16,rub,28),-134,13,-47));A(place(top,ring(7.6,6.4,9,silver),-134,29,-47));const c=new T.Group;c.add(cyl(6.4,1,blk));const L=[];for(let i=0;i<12;i++)L.push([Math.cos(i/12*PI*2)*4.8,Math.sin(i/12*PI*2)*4.8]);for(let i=0;i<7;i++)L.push([Math.cos(i/7*PI*2)*2.6,Math.sin(i/7*PI*2)*2.6]);pins(c,L,.45,4,.6);A(place(top,c,-134,30,-47));P('vfcable',g,{zoom:7});k.extra('cables',g)}

 /* ---------- right side ---------- */
 {const g=G0(),A=o=>g.attach(o);A(sx(rb(83,41,.6,1.5,dark,.1),-96,22.6,57,-1));for(const [z,y] of [[95,40],[95,6],[19,40],[19,6]])A(sx(screw(2.6,metD),-96.7,y,z,-1));A(sx(k.frame(66*U,19*U,.5*U,1*U,.08*U,wht),-96.7,33,57,-1));A(sx(box(20,3.6,.7,dark),-96.9,42.4,57,-1));A(sx(txt('VF OUTPUT',2.6),-97.7,42.4,57,-1));for(const [t,z] of [['G/Y',69],['B/PB',50.6],['R/PR',32.6]])A(sx(txt(t,2.2),-97,25.4,z,-1));A(sx(txt('TALLY INPUT',2.4),-97,21,75,-1));A(sx(txt('TALLY OUTPUT',2.4),-97,21,39,-1));P('panel',g,{zoom:6})}
 {const g=G0();for(const z of [75,57,39])g.attach(sx(bnc(13),-96.6,33,z,-1));P('bnc',g,{zoom:5})}
 const dsub=(m)=>{const g=new T.Group,sh=(a,h)=>rp([[-a,h/2,1.6],[a,h/2,1.6],[a-1.6,-h/2,1.6],[-a+1.6,-h/2,1.6]]);g.add(rb(30.8,12.5,.9,1.4,silver,.15));put(g,k.ext(sh(9,9),5*U,silver,.2*U),0,0,.8);put(g,k.ext(sh(8,7.6),.3*U,m,0),0,0,5.95);for(let i=0;i<5;i++)put(g,cyl(.55,.2,m==blk?metD:blk,10),(i-2)*2.76,1.5,6.3);for(let i=0;i<4;i++)put(g,cyl(.55,.2,m==blk?metD:blk,10),(i-1.5)*2.76,-1.5,6.3);for(const x of [-12.5,12.5]){put(g,k.cyl(2.5*U,5*U,metD,{seg:6}),x,0,.8);put(g,cyl(1.3,.2,blk,14),x,0,5.9)}return g};
 {const g=G0();g.attach(sx(dsub(blk),-96.6,13,75,-1));P('tin',g,{zoom:4})}{const g=G0();g.attach(sx(dsub(DK('#d8d6cd',.6)),-96.6,13,39,-1));P('tout',g,{zoom:4})}
 {const g=G0(),o=new T.Group;o.add(rb(29,29,2.4,2,metD,.2));for(const x of [-11.6,11.6])for(const y of [-11.6,11.6])put(o,screw(1.6),x,y,2.4);put(o,ring(13,11.4,15,silver),0,0,2);put(o,cyl(11.4,4,blk),0,0,2);const L=[];for(let i=0;i<14;i++)L.push([Math.cos(i/14*PI*2)*9,Math.sin(i/14*PI*2)*9]);for(let i=0;i<9;i++)L.push([Math.cos(i/9*PI*2)*5.6,Math.sin(i/9*PI*2)*5.6]);for(let i=0;i<3;i++)L.push([Math.cos(i/3*PI*2)*2.2,Math.sin(i/3*PI*2)*2.2]);pins(o,L,.6,7,6);put(o,cyl(1.4,14,DK('#a8322c',.5),12),0,13,2);g.attach(dirP(o,-73.4,23,122.8,[-.15,0,.99]));P('rm',g,{zoom:5})}

 /* ---------- cables to the camera ---------- */
 {const O=[-84,57,224],fan=[['remote',-196,70,214,2.4],['studio',-204,52,196,2.8],['comp',-196,34,172,2.2],['comp',-190,26,162,2.2],['comp',-184,18,152,2.2],['dcc',-166,8,128,3.4],['vid',-142,6,108,1.9],['gen',-128,5,92,1.9]],GR={};
  {const g=G0(),h=onT(ring(9,6,1,rub),-84,50,222);g.attach(h);k.extra('cables',g);GR.hub=g}
  for(const [i,x,y,z,r] of fan){const g=GR[i]??=G0(),A=o=>g.attach(o),d=[x+84,0,z-224],n=Math.hypot(d[0],d[2]),u=[d[0]/n,0,d[2]/n],s=(l,e=0)=>[x+u[0]*l,y+e,z+u[2]*l];
   A(cable([O,[-92,60,218],[O[0]+d[0]*.42,Math.max(y+14,44),O[2]+d[2]*.42-6],[x-u[0]*24,y+2,z-u[2]*24],[x,y,z]],r));const o=new T.Group,q=(m,dd)=>put(o,m,0,0,dd);
   if(i=='remote'){q(cyl(4,14,rub,20),-2);const v=new T.Group;v.add(cyl(7.4,13,rub,26));put(v,ring(6.6,5.6,6,silver),0,0,13);put(v,cyl(5.6,.6,blk),0,0,13);for(let j=0;j<6;j++)put(v,cyl(.6,4,gold,10),Math.cos(j/6*PI*2)*3.4,Math.sin(j/6*PI*2)*3.4,13.4);A(place(top,v,...[x+u[0]*17,y-7,z+u[2]*17]))}
   if(i=='studio'){q(cyl(4,12,rub,20),-2);q(cyl(7,16,key,28),10);q(ring(7.8,7,8,metD),15);q(ring(6.4,5.6,9,silver),26);q(cyl(5.6,1,blk),26);const L=[];for(let j=0;j<8;j++)L.push([Math.cos(j/8*PI*2)*4,Math.sin(j/8*PI*2)*4]);L.push([1.3,0],[-1.3,0]);pins(o,L,.55,5,27)}
   if(i=='comp'||i=='gen'){q(cyl(3.4,12,rub,18),-2);q(cyl(5.2,9,metD,20),10);q(ring(7.2,5.4,11,silver),19);q(cyl(5.3,8,wht),19);q(cyl(.8,10.5,gold,10),19)}
   if(i=='dcc'){q(cyl(5,16,rub,20),-4);q(cyl(9.6,34,key,30),12);q(ring(9.4,8,16,silver),46);q(cyl(8,14,blk),46);for(const [a,b] of [[-3.4,2.6],[3.4,2.6],[-3.4,-2.6],[3.4,-2.6]])put(o,cyl(1.2,.2,DK('#444',.8),12),a,b,60)}
   if(i=='vid'){q(cyl(3,10,rub,18),-2);q(cyl(5,18,key,22),8);q(ring(4.6,3.8,8,silver),26);q(cyl(1.6,12,silver,14),26)}
   A(dirP(o,x,y,z,u))}
  for(const [i,g] of Object.entries(GR))if(i!='hub'){k.extra('cables',g);P(i,g,{zoom:i=='dcc'?6:5})}}

 /* ---------- rear panel ---------- */
 const rr=(o,x,y,d=0)=>G(o,-x,y,325+d);
 {const g=G0(),A=o=>g.attach(o);A(rr(rb(165,44,.8,2,dark,.2),-8,27.6));A(rr(rb(48,6,.8,1,dark,.2),-66,51));for(const x of [46,-84.5])A(rr(cyl(1.8,.2,blk,16),x,45,.9));A(rr(lab('INTERCOM',2.5,20,4.2),60.6,45,1));A(rr(lab('DC INPUT',2.5,20,4.2),-67,45,1));
  for(const [x,t] of [[28,'INTERCOM MIC'],[-7,'INTERCOM LEVEL']]){A(rr(k.frame(30*U,21.6*U,.5*U,.6*U,.06*U,wht),x,21,1));A(rr(box(29,.4,.06,wht),x,28.4,1));A(rr(txt(t,2.3),x,30.2,1.05))}
  A(rr(txt('ON',2),28,25.8,1));A(rr(txt('OFF',2),28,13.6,1));A(rr(txt('MIN',2),-3,13.6,1));A(rr(txt('MAX',2),-11.4,13.6,1));A(rr(lab('CALL',2.4,13.4,4.2),-35.6,30.6,1));P('rear',g,{zoom:8})}
 {const o=new T.Group;o.add(rb(25,30,.8,1.2,DK('#26282a',.5),.2));put(o,ring(10.2,7.8,1,metD),0,0,.7);put(o,cyl(7.6,1.2,blk),0,0,.7);for(const [x,y] of [[-4.6,2],[4.6,2],[-4,-2.4],[4,-2.4],[0,-4.8]])put(o,cyl(1.1,.12,metD,14),x,y,1.95);put(o,rb(10,5.4,2.6,1.2,metD,.3),0,15.6,.8);put(o,txt('PUSH',2.1),0,15.6,3.45);for(const [x,y] of [[-9.2,11.4],[9.2,-11.6]])put(o,screw(1.9,metD),x,y,.8);const g=G0();g.attach(rr(o,60.6,23.7,1));P('icom',g,{zoom:4})}
 {const o=new T.Group;o.add(rb(24,29,.8,1.2,DK('#26282a',.5),.2));put(o,ring(9.4,8.2,1,metD),0,0,.7);put(o,cyl(8.2,.3,blk),0,0,.7);for(const [x,y] of [[-4.6,0],[-1.6,-3.6],[1.8,-2.8],[4.4,1]])put(o,cyl(1.1,5,silver,14),x,y,.9);for(const [x,y] of [[8.6,10.8],[-8.6,-10.8]])put(o,screw(1.9,metD),x,y,.8);const g=G0();g.attach(rr(o,-67,23.7,1));P('dc',g,{zoom:4})}
 {const o=new T.Group;o.add(rb(5.4,7.2,.4,1,blk,.1));put(o,rb(3,3,3.4,.4,metD,.3),0,1.4,.4);const g=G0();g.attach(rr(o,28,19.6,1));P('mic',g,{zoom:3.4})}
 {const o=new T.Group;o.add(ring(5,4,.3,metD));put(o,cyl(3.9,9,key,30),0,0,0);put(o,box(.7,3.4,.15,wht),0,2,9);const g=G0();g.attach(rr(o,-7,19.8,1));P('level',g,{zoom:3.4})}
 {const o=new T.Group;o.add(rb(13.4,13.4,3,.8,DK('#c9cdc8',.45),.35));put(o,k.screen(11.6*U,11.6*U,64,(c,a,b,s)=>{c.fillStyle=s.cl=='red'?'#ff3a26':s.cl=='green'?'#35d566':s.cl=='amber'?'#ffb02e':'#c3c9c4';c.fillRect(0,0,a,b)}),0,0,3.05);const g=G0();g.attach(rr(o,-35.6,20,1));P('call',g,{zoom:3.4,press:.5*U})}

 /* ---------- bottom ---------- */
 const B=(o,x,r)=>place(bot,o,x,0,325-r);
 {const g=G0(),A=o=>g.attach(o);for(const r of [67,99,131,163,201,233]){A(B(ring(5.2,3.8,.4,met),0,r));A(B(cyl(3.8,.2,blk,24),0,r))}for(const r of [83,115,147,185,217]){A(B(ring(3.2,2.2,.4,met),0,r));A(B(cyl(2.2,.2,blk,20),0,r))}P('holes',g,{zoom:7})}
 {const g=G0(),A=o=>g.attach(o);for(const r of [65,145,225])for(const x of [29,-29]){const o=new T.Group;o.add(ring(5.2,3.2,1.2,rub));put(o,cyl(3.2,.3,metD,20));A(B(o,x,r))}A(B(rb(26,124,.2,2,blk,0),61,153.5));A(B(k.frame(26*U,124*U,.5*U,2*U,.2*U,key),61,153.5));P('bottom',g,{zoom:9})}
 return root;
}
