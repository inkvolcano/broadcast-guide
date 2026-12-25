/* SK 6212. Sizes in mm from the dimension drawing in Sennheiser's product specification of the SK 6212; surfaces and the display window from the photo in it.
   x to the right, y up from the underside, z from the back (0) to the front (19.6). */
function buildSK62(k){
 const U=.06,N=SN(k,U),T=k.T,r=k.group(null,0,-72*U,-9*U);r.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.62,metalness:.15,envMapIntensity:.34,side:2,...o}),body=M('#0f1113'),dk=M('#070808',{envMapIntensity:.2}),gloss=M('#030404',{roughness:.16,envMapIntensity:.55}),steel=k.mat('#777876',{roughness:.42,metalness:.55,envMapIntensity:.5}),pale=M('#8f9290',{roughness:.8,metalness:0}),hw=23.25,H=62.5;
 /* loft through rounded rectangles [half width, bottom, top, radius, z]; caps on both ends */
 const loft=(R,mat)=>{const q=9,n=4*(q+1),v=[],ix=[],ring=([w,b,t,R,z])=>{for(const [cx,cy,a] of [[w-R,t-R,0],[-w+R,t-R,1],[-w+R,b+R,2],[w-R,b+R,3]])for(let i=0;i<=q;i++){const u=(a+i/q)*Math.PI/2;v.push(cx+R*Math.cos(u),cy+R*Math.sin(u),z)}};
  R.forEach(ring);for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;ix.push(a,b,b+n,a,b+n,a+n)}
  for(const [i,f] of [[0,1],[R.length-1,0]]){const c=v.length/3,L=R[i];ring(L);v.push(0,(L[1]+L[2])/2,L[4]);for(let j=0;j<n;j++){const a=c+j,b=c+(j+1)%n;f?ix.push(c+n,b,a):ix.push(c+n,a,b)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mat)};
 const fr=[[hw,0,H,11.5,10.1]];for(let i=0;i<=16;i++){const a=i/16*Math.PI/2,s=1-Math.cos(a);fr.push([hw-9.2*s,12*s,H-14.4*s,11.5-4*s,14.7+4.9*Math.sin(a)])}
 const zf=y=>{const s=y>H-14.4?(y-H+14.4)/14.4:y<12?(12-y)/12:0,c=Math.min(1,s);return 14.7+4.9*Math.sqrt(1-c*c)};
 r.add(loft(fr,body));r.add(loft([[hw-.7,.7,H-.7,10.8,6],[hw-.7,.7,H-.7,10.8,10.4]],dk));r.add(loft([[hw,0,H,11.5,7.05],[hw,0,H,11.5,9.3]],body));
 /* back cover, hinged at the top, with its clip */
 const lid=()=>{const g=new T.Group,L=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2,s=1-Math.sin(a);L.push([hw-3.2*s,3.2*s,H-3.2*s,11.5-2*s,3.2-3.2*Math.cos(a)])}L.push([hw,0,H,11.5,6.3]);g.add(loft(L,body));
  k.put(g,k.box(32,.22,.1,dk),0,56.7,0);for(const x of [-16,-5.4,5.4,16])k.put(g,k.box(.22,2.6,.1,dk),x,58,0);k.put(g,k.box(10.6,1.5,.1,dk),0,58.4,0);
  for(const e of [1,-1]){const s=k.cyl(1.45,.5,dk);s.rotation.y=e*Math.PI/2;k.put(g,s,e*19.2,59.5,3);const p=k.cyl(.9,.5,steel);p.rotation.y=e*Math.PI/2;k.put(g,p,e*19.45,59.5,3)}return g};
 const clip=()=>{const g=new T.Group,C=[[24.2,29.8,5.3],[24.2,53,5.3],[24.2,53,-.75],[13.9,53,-.75],[13.9,19.8,-.75],[13.9,12.4,-3.95],[-13.9,12.4,-3.95],[-13.9,19.8,-.75],[-13.9,53,-.75],[-24.2,53,-.75],[-24.2,53,5.3],[-24.2,29.8,5.3]].map(p=>new T.Vector3(...p)),P=[C[0]];
  for(let i=1;i<C.length-1;i++){const R=i==4||i==7?1:2.4,a=C[i].clone().add(C[i-1].clone().sub(C[i]).setLength(R)),b=C[i].clone().add(C[i+1].clone().sub(C[i]).setLength(R));for(let j=0;j<=6;j++){const t=j/6;P.push(a.clone().multiplyScalar((1-t)**2).add(C[i].clone().multiplyScalar(2*t*(1-t))).add(b.clone().multiplyScalar(t*t)))}}P.push(C.at(-1));
  for(let i=1;i<P.length;i++){const d=P[i].clone().sub(P[i-1]),L=d.length();if(L<.01)continue;const m=k.mesh(new T.CylinderGeometry(.72,.72,L,14),steel);m.position.copy(P[i-1]).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());g.add(m);const b=k.mesh(new T.SphereGeometry(.72,14,8),steel);b.position.copy(P[i]);g.add(b)}return g};
 const L1=new T.Group;L1.add(lid());const c1=clip();L1.add(c1);r.add(L1);k.extra('open',L1,true);k.part('lid',L1.children[0],{zoom:8,n:[0,0,-1]});k.part('clip',c1,{zoom:7,n:[0,0,-1],y:32});
 /* opened: cover up, battery in its place */
 {const o=new T.Group,h=new T.Group;h.position.set(0,59.5,3);h.rotation.x=1.95;const L=lid(),i=k.rbox(41,54,.3,8,pale,.05);L.position.set(0,-59.5,-3);L.add(clip());k.put(L,i,0,31,6.25);h.add(L);o.add(h);
  const b=k.face(null,'right',0,0,0);o.add(b);k.put(b,k.rbox(42,57.5,.3,9,pale,.05),0,31.2,-6.7);
  const q=k.group(b,0,28,-6.4);q.add(k.rbox(36,43,.9,1.2,M('#26282a'),.2));k.put(q,k.text('BA 62',{h:3,w:600,color:'#c9cdce'}),0,-9,.95);for(let i=0;i<4;i++)k.put(q,k.box(1.6,1.9,.2,'#c9b06a'),4+i*2.7,19.8,.95);k.part('batt',q,{zoom:7,n:[0,0,1]});r.add(o);k.extra('open',o)}
 /* catches at the lower corners */
 {const g=new T.Group;for(const e of [1,-1]){const c=new T.Group,a=Math.PI/4;c.add(k.rbox(6.6,6.3,1.1,.6,dk,.25));for(let i=0;i<3;i++)k.put(c,k.box(5,.35,.35,'#33363a'),0,-1.7+i*1.7,1.15);const h=k.group(g,e*(hw-11.5+11.3*Math.SQRT1_2),11.5-11.3*Math.SQRT1_2,11);h.rotation.z=e*a;const t=k.group(h,0,0,0);t.rotation.x=Math.PI/2;t.add(c)}r.add(g);k.part('catch',g,{zoom:6,n:[.6,-1,.5]})}
 const F=k.group(r,0,0,0);
 /* the flat inset of the front */
 {for(const [x,y,w,h] of [[-13.75,23.5,.14,18],[13.75,23.5,.14,18],[0,13.3,25.5,.14]])k.put(F,k.box(w,h,.05,dk),x,y,19.6)}
 /* glass with the infrared window above the display */
 {k.put(F,k.rbox(28.6,17.4,.12,1.8,dk,.03),0,41,19.55);k.put(F,k.rbox(27.7,16.5,.3,1.5,gloss,.08),0,41,19.55);
  const g=new T.Group;g.add(k.rbox(23.6,5.9,.04,.3,'#020303',.01));k.put(g,k.screen(23,5.2,1088,(c,w,h,st)=>o2Draw(c,w/O2W,st.v?st:{on:true,h:0,v:{fr:637250,name:'SK 6212',lock:true,power:'Low'}},h/O2H)),0,0,.06);k.put(F,g,0,37.6,19.87);k.part('display',g,{zoom:3.6,n:[0,0,1]});
  const w=new T.Group;{const m=k.rbox(22,5.6,.04,.4,'#0b090a',.01);m.material=new T.MeshBasicMaterial({color:new T.Color('#0b0607').convertSRGBToLinear()});w.add(m)}k.put(F,w,0,45,19.87);k.part('ir',w,{zoom:3.4,n:[0,0,1]})}
 /* round buttons in their hollows */
 const key=(id,x,y,R,ri,ic,q={})=>{const g=new T.Group;g.add(k.ring(R,ri+.35,.12,M('#1e2123')));k.put(g,k.cyl(ri+.35,.05,dk),0,0,0);k.put(g,k.ring(ri,ri-.55,.5,M('#2a2d30')),0,0,.05);k.put(g,k.cyl(ri-.55,.38,M('#1f2224')),0,0,.05);const c='#8b9093';if(ic=='o'){k.put(g,k.ring(.85,.5,.05,c),0,0,.45)}else if(ic=='p')N.power(g,0,0,1.15,.45,c);else k.put(g,txIcon4(k,ic,1.35,c),0,0,.45);const z=zf(y),s=(zf(y-.5)-zf(y+.5));g.rotation.x=-Math.atan(s);k.put(F,g,x,y,z+.02);k.part(id,g,{zoom:3,n:[0,0,1],press:.25,...q})};
 key('down',-8.9,28.5,4.1,2.95,'d');key('set',0,28.5,4.1,2.95,'o');key('up',8.9,28.5,4.1,2.95,'u');key('power',0,54.1,3.8,2.75,'p');
 {const g=new T.Group;g.add(k.cyl(1.2,.12,dk));const m=k.mesh(new T.SphereGeometry(.85,16,10),new T.MeshBasicMaterial({color:'#59e04a'}));m.scale.z=.45;k.put(g,m,0,0,.12);k.screens.push(s=>m.material.color.set(!s.led?'#59e04a':{green:'#59e04a',red:'#ff3b30'}[s.led.on]||'#1c2a1c').convertSRGBToLinear());g.rotation.x=-.5;k.put(F,g,0,59.1,zf(59.1)+.02);k.part('led',g,{zoom:3,n:[0,0,1]})}
 /* sockets on top */
 const Q=k.face(null,'top',0,0,0);r.add(Q);Q.position.set(0,H-.4,0);const sock=(n)=>{const g=new T.Group;g.add(k.cyl(5,2.3,steel,{seg:n}));for(let i=0;i<8;i++){const a=i*Math.PI/4;k.put(g,k.box(1,.9,1.4,dk),Math.cos(a)*4.95,Math.sin(a)*4.95,1.6,0,0,a)}k.put(g,k.ring(3.7,2.7,3.7,steel),0,0,2.3);for(let i=0;i<4;i++)k.put(g,k.ring(3.85,3.6,.22,steel),0,0,3+i*.65);k.put(g,k.cyl(2.7,.2,'#070707'),0,0,2.8);return g};
 const s1=sock();for(let i=0;i<3;i++){const a=i*2.094+.5;k.put(s1,k.cyl(.35,1.5,k.mat('#d9b45a',{metalness:.7,roughness:.3})),Math.cos(a)*1.15,Math.sin(a)*1.15,2.9)}k.put(Q,s1,-10.5,-9.3);k.part('audio',s1,{zoom:4,n:[0,0,1],az:-.4});
 {const s=sock(),A=new T.Group,bk=M('#0b0c0c',{roughness:.35}),c=(R,z,h,m,t)=>k.put(A,k.cyl(R,h,m,t!=null?{top:t}:{}),0,0,z);c(4.7,2.7,4,steel);c(4.2,6.7,5.2,steel);for(let i=0;i<8;i++)k.put(A,k.ring(4.35,4.1,.25,steel),0,0,7+i*.6);c(3.5,11.9,4,bk);c(3.5,15.9,2.2,bk,2.5);c(2.45,18.1,7.4,bk,1.7);c(1.05,25.5,61,bk);c(1.65,86.1,13.3,bk);k.put(A,k.mesh(new T.SphereGeometry(1.65,20,10),bk),0,0,99.4);s.add(A);k.put(Q,s,10.5,-9.3);k.part('ant',s,{zoom:9,n:[0,0,1],z:44,az:.3})}
 return r}
