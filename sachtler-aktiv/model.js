/* Sachtler aktiv fluid heads. Sizes in mm, scaled by 1/14. x = rear, y = up, z = left-hand side; y 0 = top of the camera plate, x and z 0 = pan axis.
   Side view: the drawing on PDF p. 15 of the aktiv6/8/8T/10 manual, scaled with the 186 mm height from the specification (its 0 to 120 scale then measures 118 mm, the ball 73 mm).
   Depths and the Touch & Go tops: the parallel projections on PDF p. 10 to 12, and p. 10 and 11 of the aktiv12T/14T manual. */
window.AKT_BUILD=(k,id)=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,G,W,S}=Q,RED='#b3141d',PI=Math.PI,SI=m('#aab0b2',.3);
 const NM={a6:'6',a8:'8',a8t:'8T',a10:'10',a12t:'12T',a14t:'14T'}[id],tg=id=='a8t'?1:id=='a12t'||id=='a14t'?2:0,big=id=='a10'||tg==2,ND=id=='a6'?3:7;
 const root=k.group(null,0,8,0);root.scale.setScalar(1/14);
 const AY=-64,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0),U=root.userData,r14=15*PI/180;
 const star=(p,r,x,y,z)=>{k.put(p,k.cyl(r,.4,m('#5c6265',.4)),x,y,z);k.put(p,k.cyl(r*.55,.3,m(R),{seg:6}),x,y,z+.35)};
 const slot=(p,r,h,x,y,z,a=0)=>{k.put(p,k.cyl(r,h,m('#8f9698',.35),{top:r-.6}),x,y,z);const s=k.box(r*2.1,1.5,.5,m(R));k.put(p,s,x,y,z+h);s.rotation.z=a};
 /* black grip lever for brakes and clamp: hub at 0, blade along -x */
 const grip=(mt,mg,pts,w,hr)=>{const g=new T.Group,i=new T.Group;g.add(k.cyl(hr*.8,6,m(R)));g.add(k.ring(hr,hr*.8,2.4,m(B)));k.put(i,k.plate(sm(pts,70),w,mt,2.6),0,0,5);k.put(i,k.cyl(3.9,.5,m(S,.4)),0,0,5+w);k.put(i,k.cyl(2,.2,m(R),{seg:6}),0,0,5.5+w);g.add(i);g.userData.i=i;g.userData.mg=mg;return g};
 const BL=[[-13.6,-2],[-13,5],[-10.4,8.8],[0,9.2],[12,6],[20.6,-1],[23.8,-5.6],[22.4,-8.6],[14,-7.4],[5,-6.8],[0,-8.6],[-6,-6.6]];
 const ribs=(i,w)=>{for(let j=0;j<5;j++){const b=k.box(.9,2.6,w-4,m('#070808'));k.put(i,b,11+j*2.3,6.3-j*1.75,5+w/2);b.rotation.z=-.62}};
 /* ---- cradle: tilts, carries the sliding plate ---- */
 {const c=k.group(V,0,0,0),mA=m(A);
  for(const s of [1,-1]){const u=s,g=k.group(c,0,0,s*(tg?28:22));g.rotation.y=s>0?0:PI;
   const p=(tg?[[-32,-20],[-33,-37],[58,-39],[58,-28],[52,-20]]:[[-55,-9],[-55.4,-21],[-53,-24.6],[-28,-25.4],[-26,-31],[40,-31],[42,-26],[57,-26.6],[58,-13],[68.5,-12],[69,-9]]).map(([x,y])=>[x*u,y]);const q=s<0?p.reverse():p;const w=tg?16:20;
   const b=k.plate(q.slice().reverse(),w,mA,2.2);if(T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y)))>0){b.geometry.dispose&&0;const b2=k.plate(q,w,mA,2.2);g.add(b2)}else g.add(b);
   /* hollows with the screws, 52 mm apart */
   const y0=tg?-28:-15.5;for(const x of [-23.2,29.2]){k.put(g,k.cyl(4.6,.3,m(R)),x*u,y0,w+.05);star(g,3.4,x*u,y0-.8,w+.15)}}
  k.put(c,k.box(90,6,70,m(B)),6,tg?-34:-27,0);if(tg)k.put(c,k.box(86,13,54,m(B)),12,-25,0);
  k.part('head',c,{n:[0,0,1],at:[-40,tg?-30:-18,43],zoom:12})}
 /* camera top */
 const pl=k.group(V,0,0,0),top=k.face(pl,'top',0,0,0),lbl=[];
 const pad=(p,x,y,l,w)=>k.put(p,k.rbox(l,w,1.2,Math.min(w/2-.1,4.6),m('#101112',.95),.4),x,y,-.2);
 const scr=(p,x,y,r,h)=>{k.put(p,k.cyl(r,h,SI,{top:r-.5}),x,y,0);for(let i=1;i<h-1;i+=1.1)k.put(p,k.ring(r+.12,r-.3,.35,m('#6d7476',.4)),x,y,i)};
 if(!tg){/* sideload plate: 139 x 41, dovetail, 0 to 120 on both edges */
  const b=k.group(pl,0,0,0),L=139,xc=9.5;const prof=[[-20.5,0],[20.5,0],[24.5,-8.5],[24.5,-12],[21,-14.5],[-21,-14.5],[-24.5,-12],[-24.5,-8.5]].reverse();
  const h=k.group(b,-60,0,0);h.rotation.y=PI/2;h.add(k.plate(prof,L-3,m('#1f2225',.7),1));
  const t=k.group(top,0,0,.4);k.put(t,k.box(104,7.4,.4,m(R)),6,0,-.2);for(const e of [-46,58])k.put(t,k.cyl(3.7,.4,m(R)),e,0,-.2);
  for(const s of [1,-1]){pad(t,-23,s*13.4,58,7.6);pad(t,41,s*13.4,58,7.6)}
  for(const s of [1,-1]){const u=s,f=k.group(b,0,-4.4,s*22.6);f.rotation.order='YXZ';f.rotation.y=s>0?0:PI;f.rotation.x=-.44;for(let i=0;i<=24;i++){const x=(68.9-i*4.93)*u;k.put(f,k.box(.45,i%2?1.6:2.1,.12,m(W)),x,-2.7,.12);if(!(i%2))k.put(f,k.text(i*5,{h:3}),x,.9,.1)}if(s>0)k.part('scale',f,{n:[0,0,1],at:[-30,0,1],zoom:10})}
  const dr=k.face(b,'front',-60.2,-7,0);k.put(dr,k.plate([[-3,-2],[3,-2],[0,3]],.3,m(W),0),0,0,0);
  k.part('plate',b,{n:[0,1,0],at:[50,0,-13],zoom:12});
  const g=k.group(top,0,0,.5);k.put(g,k.rbox(26,8.6,.8,4,m('#2b2f31',.5),.2),-24,0,0);scr(g,-31.6,0,2.3,4.6);scr(g,-18,0,3.1,5.6);scr(g,59.6,0,4.7,5.8);k.part('screws',g,{n:[0,0,1],at:[-18,0,5],zoom:7});
  /* two spare screws in the right-hand side */
  const sf=k.group(V,0,0,-41);sf.rotation.y=PI;for(const x of [-4,8.6])slot(sf,6,2.6,-x,-14.5,.4,.5);k.part('spare',sf,{n:[0,0,1],at:[-2.3,-14.5,3],zoom:7});
  /* safety lock under the rear edge */
  const l=k.group(V,58,-18.5,22);l.rotation.y=PI/2;l.add(k.rbox(17,9,12,3.6,m(B),1.6));for(let i=0;i<5;i++)k.put(l,k.box(1,7,.5,m(R)),-5+i*2.5,0,12);k.part('safety',l,{n:[0,0,1],at:[0,0,12],zoom:7});U.sf=l}
 else{/* Touch & Go balance plate */
  const z2=tg==2,x0=z2?-96:-82,L=z2?166:145,H=(z2?76:57)/2,px=z2?-.5:2.5,pw=z2?63:41,pL=z2?75:65,x1=x0+L,s0=z2?-4:5,ns=z2?7:6;
  const b=k.group(top,0,0,0),o=[...arc(x1-3,H-3,3,0,PI/2,5),...arc(x0+4,H-4,4,PI/2,PI,6),...arc(x0+4,-H+4,4,PI,PI*1.5,6),...arc(x1-3,-H+3,3,PI*1.5,PI*2,5)];k.put(b,k.plate(o,13,m(A),1.6),0,0,-18);
  /* deck: front part, side rails, lower channel at the rear */
  const fl=px-pL/2-x0;k.put(b,k.rbox(fl,H*2,5.2,3,m(A),1),x0+fl/2,0,-5.2);for(const s of [1,-1])k.put(b,k.rbox(L-fl,(H*2-pw)/2,5.2,1.2,m(A),1),x0+fl+(L-fl)/2,s*(H+pw/2)/2,-5.2);
  const rx=px+pL/2;k.put(b,k.box(x1-rx-1,pw-1,2.2,m(B)),(rx+x1)/2,0,-2.4);k.part('platform',b,{n:[0,0,1],at:[(rx+x1)/2,0,0],zoom:12});
  const cp=k.group(top,px,0,0);k.put(cp,k.rbox(pL-.8,pw-.8,2.4,1.6,m('#202326',.7),.3),0,0,-1.6);for(const s of [1,-1])pad(cp,0,s*(pw/2-6.5),pL-11,8.2);
  for(const [x,l] of [[-15,11],[13,14]])k.put(cp,k.rbox(l,7.4,.3,3.6,m(R),.05),x,0,.72);if(z2){k.put(cp,k.ring(5,3.8,.4,m(S,.4)),0,0,.7);k.put(cp,k.cyl(3.8,.2,m(R)),0,0,.75)}else{k.put(cp,k.cyl(2.4,.3,m(R)),-26,0,.72);scr(cp,-26,0,2.1,3.4)}
  k.part('plate',cp,{n:[0,0,1],at:[4,pw/2-6.5,1],zoom:9});
  const g=k.group(top,px,0,.8);const w=z2?-1:1;scr(g,-15,0,z2?4.7:3.1,6);scr(g,14,0,z2?3.1:4.7,6.2);k.part('screws',g,{n:[0,0,1],at:[14,0,6],zoom:6});
  const q=k.group(top,x0+(z2?26:29.6),z2?0:8.7,0);if(z2)k.put(q,k.rbox(45,13.6,.3,6.6,m(R),.05),0,0,.02);for(const x of z2?[-15.5,0,15.5]:[-5.8,5.8])slot(q,z2?6.4:5.4,.8,x,0,z2?-.2:0,.9);k.part('spare',q,{n:[0,0,1],at:[0,0,1],zoom:7});
  for(const s of [1,-1]){const u=s,f=k.face(pl,s>0?'left':'right',0,-8,s*(H+.06));for(let i=0;i<=ns;i++){const x=(s0-i*10)*u;k.put(f,k.box(.6,2.4,.12,m(W)),x,-2.4,.05);k.put(f,k.text(i,{h:4}),x,2.2,.08);if(i<ns)k.put(f,k.box(.4,1.5,.12,m(W)),x-5*u,-2.6,.05)}if(s>0)k.part('scale',f,{at:[s0-30,0,1],zoom:10});
   const mk=k.face(V,s>0?'left':'right',s0,-22,s*44.1);k.put(mk,k.box(.8,3,.15,m(W)),0,0,0)}
  /* lock lever and safety button under the rear edge */
  const l=k.group(pl,x1-14,-19,-4),a=k.rbox(12,H*.95,6,4,m(RED,.5),1);a.rotation.x=PI/2;k.put(l,a,2,0,H*.45);const hb=k.cyl(10,6,m(RED,.5));hb.rotation.x=PI/2;k.put(l,hb,0,0,0);for(let i=0;i<7;i++)k.put(l,k.box(.7,5,1.1,m('#7d0e15')),8.2,-3,H*.45+i*2);k.part('tglever',l,{n:[1,0,0],at:[9,-3,H*.5],zoom:7});
  const s=k.group(pl,x1-10,-26,H*.32),c=k.cyl(8.4,3,m(RED,.5),{top:7.4});c.rotation.x=PI/2;s.add(c);const st=k.cyl(3,6,m(R));st.rotation.x=PI/2;k.put(s,st,0,5,0);k.part('safety',s,{n:[0,-1,0],at:[0,-3,0],zoom:6,el:-.2});U.sf=s;U.tg=l}
 /* red clamp knob on the left */
 {const g=k.group(V,9.6,tg?-29:-18.5,42),i=k.group(g,0,0,0);g.add(k.cyl(5.4,7,m(R)));i.add(k.put(i,k.plate(sm([[0,11.4],[4.6,9],[6.3,2],[5.4,-6],[2,-10.6],[-1,-10.6],[-4.6,-6],[-6.6,2],[-4.8,9.4]],50),16,m(RED,.5),2.4),0,0,5));k.put(i,k.cyl(3.6,.4,m('#8b1017',.5)),0,0,21);k.put(i,k.cyl(2,.2,m(R),{seg:6}),0,0,21.4);for(let j=0;j<4;j++){const e=k.box(.8,1,12,m('#7d0e15'));k.put(i,e,-5.9+j*.45,2.4+j*2,13);}k.part('clamp',g,{at:[0,0,20],zoom:7});U.cl=i}
 /* ---- covers and pan bar mounts ---- */
 for(const s of [1,-1]){const u=s,c=k.group(V,0,0,s*33);c.rotation.y=s>0?0:PI;
  let p=[...arc(0,AY,40.4,-PI,PI*.06,50),[41.5,-50],[46,-40],[44,-26],[-28,-26],[-34.5,-45]].map(([x,y])=>[x*u,y]);if(s<0)p.reverse();c.add(k.plate(p,9,m(A),2));
  let q=arc(0,AY,37,-PI,PI*.985,72).map(([x,y])=>[x*u,y]);if(s<0)q.reverse();k.put(c,k.plate(q,6,m(A),3.4),0,0,7.4);
  const d=k.group(c,0,AY,13.2);d.add(k.cyl(23,1,m(R)));d.add(k.ring(23,21.8,1.3,m(W,.4)));k.put(d,k.cyl(21.6,.3,m('#0b0c0d',.35)),0,0,1);
  if(s<0){const n=k.text('aktiv',{h:5.4}),z=k.text(NM,{h:5.6,color:"#d0202b"});const L=k.group(c,12,AY+29.4,13.6);k.put(L,n,-6,0,0);k.put(L,z,8.5,0,0);k.part('badge',L,{n:[0,0,1],at:[-2,0,1],zoom:8});}
  const h=k.group(c,36.7*u,-40.5,0);h.add(k.cyl(15.6,17,m(A)));k.put(h,k.rbox(16,14,13,3,m(A),1.5),-6*u,8,0);const r=Q.rosette(14.6,0);r.add(k.ring(9,4.2,3,m(B)));r.add(k.cyl(4,1.6,m(R)));k.put(h,r,0,0,16.6);
  if(tg==2)for(const o of [1,-1])star(r,2.6,o*8*u,o*6,2.8);k.part('mount',r,{zoom:7,az:s>0?.3:-.3})}
 /* tilt brake on the left cover */
 const tb=grip(m(B),0,BL,14,8.4);ribs(tb.userData.i,14);k.put(V,tb,-17,-37,45);k.part('tiltbrake',tb,{at:[4,0,20],zoom:7});
 /* pan bar on the right, as in the maker's photo: clamp body, lever, cranked tube, foam grip */
 {const g=k.group(V,36.7,-40.5,-52),c=k.group(g,0,0,0);c.rotation.y=PI;c.add(k.cyl(14.4,6,m(A)));k.put(c,k.rbox(26,24,20,6,m(A),2),0,4,5);const e=k.group(c,0,14,15);e.rotation.x=0;const w=k.group(c,0,-3,25);w.add(k.cyl(7,7,m(B)));k.put(w,k.rbox(15,17,16,3,m(B),2),1,0,6);k.part('barclamp',w,{n:[0,0,1],at:[1,0,22],zoom:7});
  const b=k.group(g,0,0,0),z=-15,wide=tg==2,r1=wide?9:8,r2=wide?16:14;b.add(k.cable([[8,10,z],[30,13,z],[50,8,z],[66,-6,z],[150,-92,z]],r1,m('#1a1c1e',.55)));const d=new T.Vector3(84,-86,0).normalize(),o=new T.Vector3(150,-92,z);
  const rod=(r,l,at,mt)=>{const h=k.cyl(r,l,mt);h.position.copy(o).addScaledVector(d,at);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(h);return h};
  if(id=='a14t'){rod(11,150,-90,m('#2a2d2f',.5));rod(13,14,54,m(B));rod(r1,90,50,m('#3b4043',.4))}else rod(r1,104,-2,m('#1a1c1e',.55));rod(r2-1.5,16,98,m(B));rod(r2,112,112,m('#3a3f42',.95));rod(r2-2,4,223,m(B));
  k.part('bar',b,{n:[0,0,-1],at:[190,-133,z-8],zoom:18})}
 /* ---- middle: stays level ---- */
 const md=k.group(head,0,0,0);
 {const f=k.group(md,0,0,-33);f.add(k.plate([...arc(0,AY,42.6,0,PI,48),[-42.6,-98],[-36,-104],[36,-104],[42.6,-98]],52,m(A),1.6))}
 const td=k.group(md,0,AY,19.6);{td.add(k.cyl(44.8,5.4,m(B)));k.put(td,k.cyl(41.6,12,m(R)),0,0,5);for(let i=0;i<24;i++){const p=k.group(td,0,0,11);p.rotation.z=(i+.5)*r14;k.put(p,k.rbox(3,4.6,11.6,1.2,m(B),.4),42.8,0,-5.8)}
  for(const e of [0,PI])for(let n=0;n<=ND;n++){const a=e-n*r14,o=k.group(td,Math.cos(a)*44.85,Math.sin(a)*44.85,2.7);o.rotation.z=a;const f=k.group(o,0,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:3.8}),-.9,0,0);k.put(f,k.plate([[1.2,1.1],[1.2,-1.1],[2.7,0]],.25,m(W),0),0,0,0)}
  k.part('tiltdrag',td,{n:[-1,0,0],at:[-44,9,9],zoom:7,az:-.5})}
 for(const s of [1,-1]){const f=k.face(md,s>0?'rear':'front',s*42.8,AY,14.4);k.put(f,k.box(4.4,.8,.2,m(W)),0,0,0)}
 /* counterbalance knob, 0 to 15 */
 {const f=k.face(md,'rear',42.4,-87,-6),kn=k.group(f,0,0,0);kn.add(k.cyl(26.5,5.4,m(B)));for(let n=0;n<=15;n++){const a=-PI/2-n*PI/8-0,o=k.group(kn,0,0,2.8);o.rotation.z=a+PI;const t=k.group(o,26.6,0,0);t.rotation.y=PI/2;const x=k.text(n,{h:3.4});x.rotation.z=PI/2;k.put(t,x,.6,0,.05);}
  /* grip: a flat bar with a domed back */
  k.put(kn,k.plate([...arc(0,0,25.2,PI*.32,PI*.68,16),...arc(0,0,25.2,PI*1.32,PI*1.68,16)],7.8,m(B),3),0,0,4.6);k.put(kn,k.cyl(25,3.4,m(B),{top:22}),0,0,5.2);star(kn,3.4,0,0,12.3);
  k.part('balance',kn,{at:[0,10,12],zoom:8});U.kn=kn}
 /* control lights: one above the knob, one oval beside it, one over the pan ring */
 {const g=k.group(md,0,0,0),lm=()=>k.mat('#c9d3d6',{roughness:.2,emissive:'#fff2c8',emissiveIntensity:0});U.leds=[];const f=k.face(g,'rear',41,-60.6,10);const h=k.rbox(6.4,7,3,2,m(B),1);f.add(h);const a=k.box(3.4,1,.4,lm());k.put(f,a,0,-3,3);U.leds.push(a.material);
  const o=k.group(g,37.6,-93.4,24);o.rotation.y=PI/4;o.add(k.rbox(5.6,9.4,1.4,2.7,m(R),.3));const e=k.rbox(3.8,7.4,.5,1.8,lm(),.1);k.put(o,e,0,0,1.3);U.leds.push(e.material);const w=k.face(g,'rear',46.2,-124,-12);const c=k.rbox(12,3,.6,1.2,lm(),.1);w.add(c);U.leds.push(c.material);k.part('leds',o,{n:[0,0,1],at:[0,0,2],zoom:6})}
 /* SpeedLevel lever, front: hinged under the front mark */
 {const h=k.group(md,-43,-70,-1),i=k.group(h,0,0,0);U.sl=i;const f=k.face(h,'front',0,0,0);k.put(f,k.rbox(15,32,2,1.4,m(R),.4),0,-7,-1.2);
  const st=k.group(i,0,0,0);st.rotation.y=-PI/2;k.put(st,k.plate([[-5.6,8],[5.6,8],[5.6,-22],[7,-28],[-7,-28],[-5.6,-22]],4,m(B),1),0,0,-.6);
  const pd=k.group(st,0,-26,3);const P=sm([[-29,12],[-30,8],[-26,-8],[-15,-20],[2,-24],[16,-21],[26,-10],[30,0],[27,5],[14,13],[0,16],[-16,16]],80);const ge=k.plate(P,5,m(B),2.2);pd.add(ge);pd.rotation.x=-.06;for(let j=0;j<3;j++){const a=k.mesh(new T.TorusGeometry(11+j*3.4,.5,6,20,1.1),m('#070808'));k.put(pd,a,-8,-1,5.1);a.rotation.z=PI*.98}
  k.part('speedlevel',i,{n:[-1,0,0],at:[-9,-26,-14],zoom:8})}
 /* ---- base: turns with the pan ---- */
 {const b=k.group(head,0,0,0);b.add(lathe([[0,-126.6],[43.6,-126.6],[44.2,-124.6],[43.6,-117],[39,-109],[35,-102],[33.6,-95],[0,-95]],m(A)));
  /* shoulder with the bubble, rear left */
  const p=sm([[2,-6],[34,2],[47,10],[47,24],[38,33],[24,36],[4,40]].map(([x,z])=>[x,-z]),60);const g=k.plate(p.slice().reverse(),21,m(A),2.4),g2=k.group(b,0,-126.4,0);const o=k.plate(T.ShapeUtils.area(p.map(([x,y])=>new T.Vector2(x,y)))>0?p:p.slice().reverse(),21,m(A),2.4);o.rotation.x=-PI/2;g2.add(o);
  for(const z of [-14]){const kx=k.rbox(28,22,10,4,m(A),2);const f=k.face(b,'rear',34,-114,z);f.add(kx)}
  k.part('base',b,{n:[-.5,0,.8],at:[4,-104,37],zoom:12})}
 {const f=k.face(head,'top',31,-105,20);f.add(k.ring(9,7.2,.9,m(R)));const l=k.cyl(7.2,.7,k.mat('#a6cf3f',{roughness:.15,emissive:'#3c5a08'}));f.add(l);k.put(f,k.ring(3.7,3.2,.12,m('#0c0d0e')),0,0,.7);k.put(f,k.cyl(2.1,.12,m('#eefad2',.1)),.3,.2,.72);U.l=l;k.part('bubble',f,{at:[0,0,1],zoom:5});
  const g=k.group(head,41.6,-115.6,27.4);g.rotation.y=PI*.27;g.add(k.cyl(7.6,2,m(R)));const w=k.cyl(6.2,.8,k.mat('#cfe08e',{roughness:.12,emissive:'#3c5a08'}));k.put(g,w,0,0,1.8);k.put(g,k.box(11,.5,.2,m('#33401a')),0,0,2.6);U.p=w;k.part(tg==2?'touch':'prism',g,{n:[0,0,1],at:[0,0,3],zoom:5})}
 /* pan brake on the left of the base */
 {const g=k.group(head,.7,-118.6,42);const b=grip(m(B),0,BL,14,8.4);ribs(b.userData.i,14);g.add(b);U.pbk=b.userData.i;k.part('panbrake',b,{at:[4,0,20],zoom:7})}
 /* ---- pan drag ring: stays with the ball while the head pans ---- */
 const pd=k.group(root,0,-127,0);{pd.add(lathe([[0,0],[43.6,0],[43.6,-14],[45.6,-15],[45.6,-19.4],[44.6,-20.6],[0,-20.6]],m(B)));for(let i=0;i<24;i++){const g=k.group(pd,0,-7.6,0);g.rotation.y=(i+.5)*r14;const f=k.group(g,43,0,0);f.rotation.y=PI/2;k.put(f,k.plate([[-2,7],[2,7],[1.7,-6.8],[-1.7,-6.8]].reverse(),2.8,m(B),.7),0,0,0);const w=k.group(pd,0,-7.6,0);w.rotation.y=i*r14;const h=k.group(w,43.1,0,0);h.rotation.y=PI/2;k.put(h,k.rbox(8,12.6,.5,2,m(R),.1),0,0,.3)}
  for(const e of [0,PI])for(let n=0;n<=ND;n++){const g=k.group(pd,0,0,0);g.rotation.y=e-PI/2-n*r14;const f=k.group(g,45.7,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:3.4}),0,-15.8+.4,.02);k.put(f,k.plate([[-1.5,1],[0,-1.4],[1.5,1]],.3,m(W),0),0,-18.6,.02)}
  k.part('pandrag',pd,{n:[-.5,0,.8],at:[-24,-8,38],zoom:8})}
 /* ---- ball ---- */
 {const g=k.group(root,0,0,0),Rb=big?50:37.5,cy=big?-149:-153,yb=big?-188:-186,q=[];const y0=big?-150:-154.5;for(let i=0;i<=16;i++){const y=y0+(yb-y0)*i/16;q.push([Math.sqrt(Math.max(0,Rb*Rb-(y-cy)**2)),y])}
  const pts=big?[[0,-147.6],[46,-147.6],[49.2,-148.4],...q,[0,yb]]:[[0,-147.6],[45,-147.6],[45,-150],[37.4,-154.4],...q,[0,yb]];g.add(lathe(pts,m(A)));
  /* recesses: six, measured on the side view (75 mm) and the parallel projection (100 mm) */
  for(let i=0;i<6;i++){const v=k.group(g,0,cy,0);v.rotation.y=i*PI/3;const w=k.mesh(new T.SphereGeometry(Rb+.18,20,14,big?-.36:-.19,big?.72:.38,PI/2+(big?.3:.12),.42),m('#060708',.9));w.material=w.material.clone();w.material.side=T.DoubleSide;v.add(w);w.rotation.y=PI}
  for(const e of [0,PI]){const v=k.group(g,0,-149,0);v.rotation.y=e-PI/2;const f=k.group(v,big?49.4:45.1,0,0);f.rotation.y=PI/2;f.add(k.box(1.2,2.4,.3,m(W)))}
  k.part('ball',g,{n:[-.5,0,.8],at:[-14,big?-172:-168,big?38:30],zoom:10});
  if(tg==2){const s=k.group(root,0,0,0);s.add(lathe([[0,-186],[7,-186],[7,-207],[5.6,-209],[0,-209]],m('#8f9698',.35)));k.part('stud',s,{n:[0,0,1],at:[0,-198,7],zoom:7})}}
 /* bowl connector, drawn below the head: in use its stud sits inside the ball */
 {const c=k.group(root,0,tg==2?-32:-8,0),w=big?1.22:1;c.add(lathe([[0,-196],[5,-196],[8.6,-197.4],[9.2,-200],[8,-203],[7.4,-205],[8.6,-207],[9.2,-216],[8.6,-219],[11.6,-228],[0,-228]],m('#5b6164',.4)));
  c.add(lathe([[0,-226],[24*w,-226],[30*w,-229],[31*w,-231.5],[29*w,-234],[21*w,-238],[20*w,-243],[0,-243]],m(A)));for(let i=0;i<4;i++){const v=k.group(c,0,0,0);v.rotation.y=i*PI/2+.4;const f=k.face(v,'top',19*w,-225.8,0);f.add(k.rbox(7*w,12*w,.3,2.4,m(R),.05))}
  const kn=k.group(c,0,0,0);kn.add(lathe([[0,-242],[20*w,-242],[20.6*w,-246],[17*w,-249],[16.6*w,-264],[15*w,-266],[0,-266]],m(B)));for(let i=0;i<8;i++){const v=k.group(kn,0,-256.5,0);v.rotation.y=i*PI/4;const f=k.group(v,16.8*w,0,0);f.rotation.y=PI/2;f.add(k.box(1.4,13,1,m(R)))}k.part('connector',c,{n:[0,0,1],at:[0,-234,31*w],zoom:9});U.con=kn}
 k.screens.push(s=>{const x=(s&&s.x)||{},on=x.lit||0;up.rotation.z=(x.ang||0)*PI/180;head.rotation.y=-(x.pan||0)*PI/180;tb.userData.i.rotation.z=x.tb===0?.75:0;U.pbk.rotation.z=x.pb===0?.75:0;td.rotation.z=(x.td||0)*r14;pd.rotation.y=(x.pd||0)*r14;U.kn.rotation.z=(x.bal||0)*PI/8;U.sl.rotation.z=-(x.sp||0)*PI/180;U.l.material.emissive.set(on?'#7fd61a':'#3c5a08');U.l.material.emissiveIntensity=on?1.6:.4;U.p.material.emissive.set(on?'#7fd61a':'#3c5a08');U.p.material.emissiveIntensity=on?1.4:.4;for(const e of U.leds)e.emissiveIntensity=on>1?1.6:0;U.cl.rotation.z=-(x.cl||0)*1.2;pl.position.x=tg?(x.sl||0)*25+0:(x.sl||0)*25;if(U.tg)U.tg.rotation.y=(x.tg||0)*.7});k.screens.at(-1)({});
};
