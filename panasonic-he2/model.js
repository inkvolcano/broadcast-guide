/* 3D model of the Panasonic AW-HE2 and, with {vc:true}, its silver sister AW-VC2 (also loaded by panasonic-vc2/). Scale: 1 unit = 20 mm, built in millimetres.
   Sizes: 80 x 118 x 138 mm (Basics manual, page 49). Proportions measured from the side figure on page 10, the part figures on pages 8 and 9, the end view on page 20, and the maker's product photo (front, stand, colours).
   AW-VC2: size drawing on page 12, part figures on pages 5, 6, 14 and 15 of its manual, colours from a product photo.
   x to the right as seen from the front, y up from the bottom of the stand, z towards the lens; the post is at x = 0, z = 0. */
window.HE2_BUILD=(k,{vc=false}={})=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,PANEL,BLK,GLOSS,DEEP,SIL,STEEL,GOLD,skin,fan,rc,plate,rb,rect,tube,G,tx,screw,hdmi,lz}=t;
 const PI=Math.PI,AX=vc?88.4:89.4,R=27.7,M=new T.Group;M.scale.setScalar(1/20);M.position.set(0,-3,0);k.scene.add(M);
 const BODY=vc?rough('#a9adad','body',{roughness:.46,metalness:.35}):rough('#1e2022','body',{roughness:.52,metalness:.25}),CH=mt(vc?'#5d6164':'#2b2d30',{roughness:.6,metalness:.15}),MET=mt('#b4b8ba',{metalness:.8,roughness:.38}),lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z);
 const A=new T.Group;put(A,0,AX,0);
 const Z=d=>72-d,F0=Z(0),J1=Z(60.7),J2=Z(83.1),RE=Z(131.3),END=Z(138);

 /* ================= camera body ================= */
 A.add(lz([[25,F0-.6],[25.3,F0],[26.1,F0],[R-.35,F0-1.3],[R,F0-2.6],[R,Z(11)]],vc?mt('#e4e6e5',{roughness:.24,metalness:.55}):mt('#0c0d0f',{roughness:.16,metalness:.35})));
 A.add(lz([[R-.15,Z(11)],[R-.15,Z(11.25)],[R,Z(11.25)],[R,J1+.15],[R-.3,J1],[24,J1]],BODY));
 /* face: groove, plate with the microphone holes and the two lamps */
 A.add(lz([[25,F0-.6],[24.5,F0-1.6],[23.6,F0-1.6],[23.3,F0-1.1]],BLK));
 const face=lz([[23.3,F0-1.1],[23,F0-.95],[15.3,F0-1.6]],mt(vc?'#2c2f35':'#26282b',{roughness:.34,metalness:.45}));A.add(face);k.part('sensor',face,{at:[17,-9,F0-1],zoom:7});
 const f=k.face(A,'left',0,0,F0);
 {const g=G(),HOLE=mt('#050506',{roughness:1,metalness:0});let n=0;for(let i=-7;i<=7;i++)for(let j=0;j<7;j++){const x=i*1.85,y=13.4+j*1.95+(i%2?.98:0),r=Math.hypot(x,y);if(r<16.7||r>22.2||Math.abs(Math.atan2(x,y))>.66)continue;k.put(g,k.cyl(.6,.1,HOLE),x,y,-1.56+(r-15.3)*.084);n++}k.part('mic',k.put(f,g),{at:[0,19,0],zoom:7})}
 const dot=(id,x,c)=>k.part(id,k.put(f,G([k.cyl(1.05,.26,mt(c,{roughness:.2,metalness:.2}))],[k.ring(1.2,1.05,.22,'#101113')]),x,-18.4,-1.38),{zoom:4.5});dot('status',-5,'#3d3a36');if(!vc)dot('tally',5,'#33292b');
 /* lens: a wide funnel with fine steps, then the barrel and the glass */
 {const L=G();L.add(lz([[15.3,F0-1.6],[14.6,F0-1.3],[14,F0-1.7]],mt('#17181a',{roughness:.5})));
  const st=[[14,F0-1.7]];let r=14,z=F0-1.7;for(let i=0;i<8;i++){z-=.55;st.push([r,z]);r-=.42;st.push([r,z])}L.add(lz(st,mt('#141517',{roughness:.42}),.7));
  L.add(lz([[r,z],[r,z+.6],[10.2,z+1.1],[9.7,z+1.1],[9.3,z+.6],[9.1,z-.6],[8.5,z-.6],[8.3,z+.1],[7.8,z+.1],[7.5,z-.5],[7.1,z-1.4],[6.5,z-1.4],[6.2,z-.9],[5.7,z-.9],[5.4,z-1.6]],mt('#0e0f11',{roughness:.26,metalness:.2}),.8));
  for(const q of [9.9,8,5.95])L.add(k.put(new T.Group,k.ring(q+.08,q-.08,.06,'#3a3d40'),0,0,q>9?z+1.1:q>7?z+.1:z-.9));
  const cap=(rr,a,m,zz)=>{const g=k.mesh(new T.SphereGeometry(rr,48,24,0,PI*2,0,a),m);g.geometry.rotateX(PI/2);g.position.z=zz;L.add(g)};
  L.add(k.put(new T.Group,k.cyl(5.6,.2,DEEP),0,0,z-5));cap(7,.88,mt('#152026',{roughness:.03,metalness:.65,transparent:true,opacity:.55}),z-6);cap(4.4,.75,mt('#3f6a70',{roughness:.05,metalness:.85}),z-7.4);cap(2,.9,mt('#0a0d12',{roughness:.05,metalness:.5}),z-4.6);
  A.add(L);k.part('lens',L,{at:[0,0,F0],zoom:6.5})}
 {/* model name on the left side of the camera */const a=-.27,g=G([tx(vc?'AW-VC2':'AW-HE2',2.7,{weight:400,color:vc?'#4a4d50':'#b9bcbe'})]);g.rotation.set(-a,PI/2,0,'YXZ');A.add(g);g.position.set(Math.cos(a)*(R+.1),Math.sin(a)*(R+.1),Z(47))}
 const nub=(g,d)=>{const c=k.cyl(.85,.9,BODY,{top:.65});c.rotation.x=-PI/2;c.position.set(0,R-.1,Z(d));g.add(c)};nub(A,57.4);

 /* ================= rear of the body, under the ring and the cover ================= */
 const PZ=-7,B=k.face(A,'right',0,0,PZ),at=(o,a,b,z=0)=>k.put(B,o,a,b,z);/* a to the right as seen from behind, b up */
 {A.add(lz([[24,J1],[24,J1-1.5],[25.6,J1-1.5],[25.6,J1-5],[0,J1-5.01]],CH));
  /* drum, open on the side of the DC IN socket (left as seen from the front) */
  const a0=PI+.28,a1=PI*3-.72,rows=[J1-5,PZ].map(z=>lin(a0,a1,80).map(a=>[Math.cos(a)*25.6,Math.sin(a)*25.6,z]));A.add(skin(rows,CH,{lim:.9,flip:true}));
  const y0=Math.sin(a0)*25.6,y1=Math.sin(a1)*25.6,x0=Math.cos(a0)*25.6,x1=Math.cos(a1)*25.6,zf=J1-5;/* walls of the opening */
  const q=(a,b,c,d)=>A.add(skin([[a,b],[c,d]],CH));q([x0,y0,zf],[-13.2,y0,zf],[x0,y0,PZ],[-13.2,y0,PZ]);q([x1,y1,zf],[-13.2,y1,zf],[x1,y1,PZ],[-13.2,y1,PZ]);q([-13.2,y0,zf],[-13.2,y1,zf],[-13.2,y0,PZ],[-13.2,y1,PZ]);
  /* end panel */
  const e=lin(a0,a1,80).map(a=>[-Math.cos(a)*25.6,Math.sin(a)*25.6]);at(k.ext(k.shape([...e,[13.2,y1],[13.2,y0]].reverse()),.8,CH,0),0,0,-.8);
  /* the grooves that lock the ring, on the drum */
  for(const a of [.5,1.25,-1.1,-2.0]){const o=rect(7,1.1,.5,BLK),h=G([o,0,0,0]);h.rotation.set(0,PI/2,0);const w=new T.Group;w.add(h);h.position.set(25.45,0,J1-8.5);w.rotation.z=a;A.add(w)}
  /* DC IN socket, facing out and a little to the rear */
  const s=vc?G([k.cyl(6,5,CH),0,0,-5]):G([k.ring(5,4.2,.5,BLK)],[k.ring(4.2,2.7,2.6,mt('#1a1b1d',{roughness:.4}))],[k.cyl(2.7,.1,DEEP),0,0,.2],[k.cyl(.75,2.2,SIL)],[k.cyl(6,5,CH),0,0,-5]);s.rotation.y=-PI/2-.35;s.position.set(-17.2,3.4,-.9);A.add(s);if(!vc)k.part('dc',s,{zoom:5.5,n:[-1,.12,-.55],at:[0,0,2]});
 }
 /* LAN block with the lamp; the rear edge of the housing stands 25 mm behind the panel */
 {const g=G([rb(25.6,29,24.6,2.6,CH,.5)],[k.frame(26,29.4,.6,.4,2.7,'#1a1b1d'),0,0,vc?-9:20]);at(g,-.45,6.1);if(!vc){
  const w=17.9,h=15.7,l=G([k.frame(w,h,.5,1.6,.3,MET)],[rect(w-3.2,h-3.2,.2,mt('#8d9294',{metalness:.7,roughness:.5}))],[k.ext(k.shape([[-6.3,-5.2],[6.3,-5.2],[6.3,3.1],[3.6,3.1],[3.6,4.6],[2,4.6],[2,6],[-2,6],[-2,4.6],[-3.6,4.6],[-3.6,3.1],[-6.3,3.1]]),.3,DEEP,0)]);for(let i=0;i<8;i++)k.put(l,rect(.5,3.4,.3,GOLD),(i-3.5)*1.1,-3.2,.2);k.part('lan',at(l,-.55,5.5,24.6),{zoom:5.5});
  k.part('lanlamp',at(k.ext(k.shape(rc([[-1.5,1.5],[1.5,1.5],[1.5,-1.5,1.4],[-1.5,-1.5,1.4]])),.3,mt('#c9d4c6',{roughness:.3}),.05),-.7,-5.7,24.5),{zoom:4.5})}}
 /* wire mount: threaded boss above the LAN block */
 {const g=G([rb(14,4.2,13,.6,CH,.2),0,-1.2,3]);const c=G([k.cyl(5,1.2,MET)],[k.ring(3.4,2.6,.8,MET),0,0,1.2],[k.cyl(1.35,1.3,DEEP)]);c.rotation.x=-PI/2;k.put(g,c,0,.7,9.6);k.part('wiremount',at(g,.2,22.2),{at:[0,2,12],zoom:5.5,n:[.1,.75,.7]})}
 const cut=(id,a,b,o,z=5)=>k.part(id,at(o,a,b,.02),{zoom:z});
 cut('release',-16.4,9.2,G([k.frame(5.4,9,.4,.35,1,'#46494c')],[rb(4.7,8.3,.1,.8,DEEP,0)],[rb(3.8,3.4,1.8,.6,MET,.2),0,2.2]));
 {const o=[[-4.5,1.9,.7],[4.5,1.9,.7],[4.5,-.7,.7],[3.2,-1.9,.6],[-3.2,-1.9,.6],[-4.5,-.7,.7]],s=(q,d,m)=>k.ext(k.shape(rc(o.map(([x,y,r])=>[x*q,y*q,r*q]))),d,m,0);cut('usb',-19,-3.5,G([s(1.08,.3,MET)],[s(.92,.35,DEEP)],[rect(5,.7,.8,'#565b5f'),0,.3,.5]),4.8)}
 cut('hdmi',-6.4,-15.4,hdmi(17,6.8));
 {const g=G([rb(13.4,4.6,1,.3,MET,.15)],[rect(12,1.5,.3,DEEP),0,.7,1],[rect(11.4,.35,.3,'#6d7275'),0,-1,1]);k.part('sd',at(g,12.9,-10.6,.02),{zoom:5,n:[.45,-.45,1]})}
 k.part('init',at(G([k.ring(1.6,1.1,.3,BLK)],[k.cyl(1,.15,mt('#5b5f62'))],[k.cyl(.4,.2,DEEP)]),16,-16,.02),{zoom:4.5,n:[.25,-.35,1]});
 cut('power',8.6,-21,G([k.ring(2.2,1.8,.3,BLK)],[k.cyl(1.7,1,mt('#c7cbcc',{roughness:.4}),{top:1.5})]),4.5);
 {/* metal tongue at the bottom */const g=G([rb(6,4.6,16,.5,CH,.2),0,1.4]),s=k.shape(rc([[-5.4,0],[5.4,0],[5.4,12,3],[-5.4,12,3]])),h=new T.Path(rc([[-3.4,6.2,.5],[3.4,6.2,.5],[3.4,8.6,.5],[-3.4,8.6,.5]]).map(p=>new T.Vector2(...p)));s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}),MET);o.rotation.x=PI/2;k.put(g,o,0,-.6,12);at(g,.2,-24)}

 /* ================= middle ring with the post, and the stand ================= */
 {const S=new T.Group;M.add(S);const rg=G();S.add(rg);rg.position.y=AX;
  rg.add(lz([[25.9,J1-.1],[R-.3,J1-.1],[R,J1-.35],[R,J2+.35],[R-.3,J2+.1],[25.9,J2+.1],[25.9,J1-.1]],BODY));nub(rg,64);nub(rg,79.8);
  const cy=(p,m,a0=0,a1=PI*2,n=72)=>skin(p.map(([r,y])=>lin(a0,a1,n).map(a=>[Math.sin(a)*r,y,Math.cos(a)*r])),m,{lim:.9});
  /* neck, flared a little where it meets the ring */
  const nk=lin(0,PI*2,72).map(a=>{const x=Math.sin(a),z=Math.cos(a);return r=>[x*r,AX-Math.sqrt((R-.4)**2-(x*r)**2),z*r]});S.add(skin([nk.map(q=>q(11)),nk.map(q=>{const p=q(9.9);p[1]-=.9;return p}),...(vc?[56,49.6]:[56,52]).map((y,i)=>lin(0,PI*2,72).map(a=>[Math.sin(a)*(i?vc?9.1:9.5:9.6),y,Math.cos(a)*(i?vc?9.1:9.5:9.6)]))],BODY,{lim:.8,flip:true}));
  if(!vc){S.add(cy([[9.5,52],[8.6,51.8],[8.6,51.4],[9.1,51.2],[9.1,42.6],[8.3,42.5]],BODY));for(const s of [1,-1]){const b=k.box(.7,8.8,.5,DEEP);put(b,0,46.9,s*8.95,S)}
  /* the two cheeks of the joint, left and right */
  for(const s of [1,-1]){const H=.86,lo=q=>{const e=Math.abs(q)*H*9.1,c=H*9.1,r=4.5,d=e-(c-r);return d>0?30.6+1.2+r-Math.sqrt(Math.max(0,r*r-d*d))+0:30.6+1.2*(e/(c-r))**2};
   const A1=lin(-1,1,40),p=(q,y,r)=>{const a=q*H;return [s*Math.cos(a)*r,y,Math.sin(a)*r]};S.add(skin([0,.25,.5,.75,1].map(u=>A1.map(q=>p(q,42.7+(lo(q)-42.7)*u,9.1))),BODY,{lim:.85,flip:s>0}));S.add(skin([9.1,8.4].map(r=>A1.map(q=>p(q,lo(q),r))),BODY,{lim:.8}));for(const e of [-1,1])S.add(skin([9.1,8.4].map(r=>[42.7,lo(e)].map(y=>p(e,y,r))),BODY))}
  /* lower tube with its round top */
  {const lt=cy([[8.9,15],[8.9,30],[8.75,39.5],...lin(.08,1.2,10).map(a=>[8.75*Math.cos(a),39.5+8.75*Math.sin(a)])],BODY);S.add(lt);k.part('hole',lt,{at:[4,18,8],zoom:7,n:[.45,.05,1]})}S.add(cy([[8.92,15.1],[9.5,15.1],[9.5,14.4]],BODY));
  const scr=(y)=>{const g=G([k.cyl(3.7,.5,BODY,{top:3.6})],[screw(3.15,mt('#2a2c2e',{metalness:.6,roughness:.35}),2.6),0,0,.4]);g.rotation.y=PI/2;put(g,8.7,y,0,S);return g};
  k.part('perp',scr(38.6),{zoom:5.5});k.part('horiz',scr(23.4),{zoom:5.5});
  }else{/* AW-VC2: knurled ring, lower support with its hole, and the hand-turned screw */
   S.add(cy([[9.1,49.6],[8.5,49.5],[8.5,48.9]],CH));S.add(cy([[8.3,37.4],[8.3,36.3]],CH));
   const kn=G();kn.add(cy([[8.5,49],[8.75,48.6],[8.75,37.7],[8.3,37.3]],BODY));const N=80,tooth=new T.InstancedMesh(new T.BoxGeometry(.34,10.4,.3),BODY,N),o=new T.Object3D;for(let i=0;i<N;i++){const a=i/N*PI*2;o.position.set(Math.sin(a)*8.82,43.15,Math.cos(a)*8.82);o.rotation.y=a;o.updateMatrix();tooth.setMatrixAt(i,o.matrix)}kn.add(tooth);S.add(kn);k.part('knurl',kn,{at:[4,43,8],zoom:6.5,n:[.5,.1,1]});
   const lt=cy([[7.4,36.4],[8.3,34.2],[8.3,16.6],[7.9,16.4],[7.9,15.9],[8.4,15.7],[8.4,14.6]],BODY);S.add(lt);S.add(cy([[7.93,16.55],[7.93,15.95]],DEEP));k.part('hole',lt,{at:[4,18,8],zoom:7,n:[.45,.05,1]});
   const ks=G([k.cyl(2,3.6,STEEL),0,0,-2],[k.cyl(7.6,5.6,mt('#9a9d9e',{metalness:.75,roughness:.4}),{seg:64}),0,0,1.4],[k.cyl(6.9,.5,mt('#b9bcbc',{metalness:.7,roughness:.36}),{seg:64}),0,0,6.9]);{const n=72,q=new T.InstancedMesh(new T.BoxGeometry(.36,.4,5),mt('#8b8e90',{metalness:.75,roughness:.45}),n);for(let i=0;i<n;i++){const a=i/n*PI*2;o.position.set(Math.sin(a)*7.65,Math.cos(a)*7.65,4.2);o.rotation.set(0,0,-a);o.updateMatrix();q.setMatrixAt(i,o.matrix)}ks.add(q);const sl=k.box(1.5,13.2,.5,DEEP);sl.rotation.z=.8;k.put(ks,sl,0,0,7.22)}
   ks.rotation.y=PI/2;put(ks,8.1,24.4,0,S);k.part('fix',ks,{zoom:6,n:[.35,.1,1]})}
  k.part('ring',rg,{at:[8,-20,18],zoom:12,n:[.6,-.1,1]});
  /* stand cover: square with arched sides */
  const out=lin(0,PI*2,96).map(a=>{const c=Math.cos(a),n=Math.sin(a),q=11,e=40/Math.pow(Math.abs(c)**q+Math.abs(n)**q,1/q);return [c*e,n*e,c,n]}),hh=(x,z)=>3+4.8*(2-(x/40)**2-(z/40)**2);
  const rows=[...[0,1,2,3].map(i=>out.map(([x,z])=>{const h=hh(x,z),v=[[1,0],[1,h-.9],[.994,h-.25],[.985,h]][i];return [x*v[0],Math.max(0,v[1]),z*v[0]]})),...lin(.97,.03,16).map(u=>out.map(([x,z,c,n])=>{const X=c*13.2+(x-c*13.2)*u,Y=n*13.2+(z-n*13.2)*u;return [X,hh(X,Y),Y]})),...[[13,0],[11.2,.35],[10.2,1],[9.6,2.2]].map(([r,d])=>out.map(([,,c,n])=>[c*r,hh(c*r,n*r)+d,n*r]))];
  const sc=skin(rows,BODY,{lim:.8});S.add(sc);k.part('stand',sc,{at:[24,10,24],zoom:12,n:[.5,.8,1]});
  const un=k.face(S,'bottom',0,0,0);k.put(un,k.ext(k.shape(out.map(([x,z])=>[x*.985,z*.985])),.4,vc?BODY:mt('#141517'),0),0,0,-.45);for(const a of [-32.3,32.3])for(const b of [-32,32])k.put(un,rect(7.6,7.6,.7,'#6b6f71'),a,b,.05);
  const pl=G([k.cyl(37.4,1.2,MET,{seg:90})],[k.ring(19.3,18.9,.1,'#7d8285'),0,0,1.2],[k.cyl(9.7,.3,mt('#8b9092',{metalness:.8,roughness:.4})),0,0,1.2],[screw(4.6,SIL,1.2),0,0,1.3]);for(let i=0;i<3;i++){const a=PI/2+i*PI*2/3;k.put(pl,G([k.ring(3,2.3,.12,'#7d8285')],[k.cyl(2.3,.1,DEEP)]),Math.cos(a)*29,Math.sin(a)*29,1.2)}k.put(un,pl,0,0,-.9);k.part('plate',pl,{zoom:12});
  k.extra('ring',S)}

 /* ================= rear cover ================= */
 {const C=new T.Group;A.add(C);C.add(lz([[25.6,J2],[R-.3,J2],[R,J2-.35],[R,RE+3],[R-.5,RE+1.3],[R-1.9,RE+.2],[21.2,RE],[20.6,RE],[20.4,END+1.4],[19.6,END+.4],[18.6,END],[17.6,END+.8],[17.4,END+3],[17.4,RE+4]],BODY));C.add(lz([[17.4,RE+4],[25.4,RE+5],[25.4,J2],[25.6,J2]],CH));nub(C,86);
  /* eyelet for the band: a bar over a notch at the bottom of the collar */
  const e=G([rect(6.4,2.6,.4,DEEP)],[rect(1.9,2.7,.7,BODY)]);e.rotation.x=PI/2;C.add(e);e.position.set(0,-20.15,END+3.4);k.part('eyelet',e,{zoom:6,n:[.1,-.8,-1]});
  const h=G([rb(3.1,4.2,.2,.9,DEEP,0)],[k.frame(3.6,4.7,.25,.35,1,'#3a3d40')]);const a=-PI/2-.22;h.rotation.set(PI/2,0,0);const w=new T.Group;w.add(h);h.position.y=-R-.02;w.rotation.z=a+PI/2;w.position.z=Z(94);C.add(w);k.part('theft',w,{at:[0,-R,0],zoom:7,n:[-1,-.75,-1]});
  k.extra('cover',C);k.part('cover',C,{at:[12,10,RE+15],zoom:13,n:[.8,.4,-.9]})}
};
