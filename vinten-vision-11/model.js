/* Vinten Vision 11 pan and tilt head (3442-3 grey, 3842-3 black). Sizes in mm, scaled by 1/15. x = rear, y = up, z = left-hand side; y 0 = mounting face, x and z 0 = pan axis.
   Places solved from the two drawings on PDF p. 5 and 6 as parallel projections; the scale is that of the 3/8 in. camera screws. Check: the platform comes out 140 mm long and the ball 100 mm, as in the specification (p. 3).
   Rear and battery cover also from the drawing on PDF p. 16. */
window.V11_BUILD=(k,id)=>{
 const grey=id=='g',T=k.T,PI=Math.PI,Q=window.SUP(k),{lathe,star,sm,arc}=Q,A=grey?'#565c5f':Q.A,A2=grey?'#4c5255':'#1f2224',{B,R,G,W,S}=Q,m=Q.m,ST='#a4abad',TX=grey?'#1a1c1e':undefined;
 const root=k.group(null,0,7.6,0);root.scale.setScalar(1/15);const U=root.userData,AY=-64;
 const head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0);
 const XY=(p,q,z0,z1,mt,b=1)=>{const o=k.plate(q,z1-z0,mt,b);o.position.z=z0;p.add(o);return o};
 const ZY=(p,q,x0,x1,mt,b=.8)=>{const f=k.face(p,'rear',x0,0,0);f.add(k.plate(q.map(([z,y])=>[-z,y]).reverse(),x1-x0,mt,b));return f};
 /* ---------- platform: flat slab with sloping flanks ---------- */
 const pf=k.group(V,0,0,0);
 ZY(pf,[[-54,-13.5],[-54,-3.6],[-51,-2.6],[-29,-1.6],[-24.8,-1.6],[-29,-8.4],[29,-8.4],[24.8,-1.6],[29,-1.6],[51,-2.6],[54,-3.6],[54,-13.5],[38,-18],[-38,-18]],-63,77,m(A),1);
 for(const x of [-47.5,62])for(const s of [1,-1]){const f=k.face(pf,'top',x,-3,s*48);f.add(k.ring(5.4,4.3,.8,m(A2)));f.add(k.cyl(4.3,.5,m(R)))}
 k.part('platform',pf,{n:[0,1,0],at:[-20,-3,42],zoom:10});
 /* flanks that hold the platform on the tilt axis */
 XY(V,[...arc(0,AY,37,PI*1.03,PI*1.97,26),[37,-52],[30,-34],[26,-14],[-52,-14],[-46,-26],[-38,-40],[-37,-52]],36,57,m(A),2.4);
 XY(V,[...arc(0,AY,37,PI*1.03,PI*1.97,26),[37,-52],[32,-34],[28,-14],[-50,-14],[-44,-26],[-38,-40],[-37,-52]],-46,-32,m(A),2.2);
 const xr=51,yr=-36;
 for(const s of [1,-1]){const q=[...arc(xr,yr,19.6,PI*.3,-PI*.62,22),[34,-46],[20,-30],[16,-14],[62,-14]];XY(V,q.slice().reverse(),s>0?40:-60,s>0?60:-40,m(A),2.4);const f=k.group(V,xr,yr,s*60);f.rotation.y=s>0?0:PI;const ro=Q.rosette(19.2);f.add(ro);if(s>0)k.part('barmount',ro,{zoom:6,az:.35})}
 /* badge on the left-hand flank */
 {const b=k.group(V,-6,-72,57);k.put(b,k.text('Vision',{h:7,color:TX}),0,7.5,.2);k.put(b,k.box(21,.7,.2,m(grey?'#1a1c1e':W)),0,1.8,.1);k.put(b,k.text('11',{h:11,color:TX}),0,-5,.2);k.part('badge',b,{zoom:8})}
 /* ---------- slide plate ---------- */
 const sp=k.group(V,0,0,0);U.sp=sp;
 ZY(sp,[[-26.5,-8],[26.5,-8],[21.9,0],[-21.9,0]],-63,76.6,m('#2a2d30'),.5);{const f=k.face(sp,'top',0,0,0);for(const s of [1,-1])k.put(f,k.rbox(127,2,.7,1,m(R),.1),6,s*18.4,0);k.put(f,k.cyl(6.6,.35,m(R)),-42,0,0);for(const [x,w] of [[12,50],[55,31]])k.put(f,k.rbox(w,9.6,.35,4.7,m(R),.05),x,0,0);k.part('plate',f,{n:[0,0,1],at:[-50,-12,0],zoom:9});
  const sc=k.group(f,0,0,0);for(const x of [-28,25]){const g=k.group(sc,x,0,0);g.add(k.cyl(4.76,9.4,m(ST,.35)));for(let i=0;i<4;i++)k.put(g,k.ring(4.95,4.4,.8,m('#6f7678',.4)),0,0,1.4+i*1.9)}k.part('screws',sc,{n:[0,0,1],at:[-28,0,9],zoom:6})}
 {const f=k.face(V,'left',21,-21,56);f.rotation.z=-.32;f.add(k.rbox(23,12.4,1.2,6,m(A2),.4));f.add(k.rbox(19,9,6,4.4,m(B),1.6));k.part('release',f,{at:[0,0,6],zoom:6})}
 {const g=k.group(V,10,-10,-54);g.rotation.y=PI;g.add(k.cyl(8,3,m(A)));const i=k.group(g,0,0,3);i.add(k.cyl(7.4,8,m(B),{top:6.6}));k.put(i,k.plate(sm([[-6.2,2],[0,6.6],[6.2,2],[4.4,-11],[3,-18],[0,-19.5],[-3,-18],[-4.4,-11]],48),7,m(B),1.8),0,0,3);U.cl=i;k.part('clamp',g,{at:[0,0,12],zoom:6});const p=k.group(V,-6,-11,-54);p.rotation.y=PI;p.add(k.cyl(3.6,5,m(S,.4)))}
 /* tilt drag: grooved wheel behind the right-hand cover, seen at the front and through the window */
 {const g=k.group(V,-2,-48,0),w=k.group(g,0,0,-55);w.add(star(33,3.4,12,8.4,m(G,.5),2.2));U.td=w;
  XY(g,arc(0,0,30.5,0,PI*2,60).slice(0,-1),-63,-55.4,m(A),1.6);const f=k.face(g,'right',0,0,-63);const win=arc(0,0,24,PI*.30,PI*.70,18).concat(arc(0,0,17.6,PI*.70,PI*.30,18));f.add(k.plate(win,.5,m(R),.05));
  const z=k.group(f,0,0,.55);for(let i=0;i<10;i++){const a=i*PI/5,o=k.text(String(i),{h:5}),h=k.group(z,Math.sin(a)*20.8,Math.cos(a)*20.8,0);h.rotation.z=-a;h.add(o);h.userData.a=a}U.tz=z;
  const b=k.group(f,0,-5,.2);k.put(b,k.text('Vision',{h:6,color:TX}),0,5.6,0);k.put(b,k.box(19,.6,.15,m(grey?'#1a1c1e':W)),0,1,0);k.put(b,k.text('11',{h:9.4,color:TX}),0,-5.4,0);
  k.part('tiltdrag',w,{n:[-1,0,0],at:[-32,-6,4],zoom:7,az:-.5})}
 const knob=()=>{const g=new T.Group,i=new T.Group;g.add(k.cyl(13.4,3,m(A)));i.add(k.put(i,k.cyl(11.8,10,m(B),{top:11.2}),0,0,3));k.put(i,k.plate(sm([[-8,-8],[0,-10.6],[8,-8],[8.4,6],[6.4,15],[0,18],[-6.4,15],[-8.4,6]],50),13,m(B),3.2),0,0,10);g.add(i);g.userData.i=i;return g};
 const tb=knob();k.put(V,tb,-25,-51,57);k.part('tiltbrake',tb,{at:[0,0,24],zoom:6});
 /* ---------- fixed housing between the flanks ---------- */
 const H=k.group(head,0,0,0);
 {const o=k.group(H,0,AY,0);k.put(o,k.cyl(39,68,m(A)),0,0,-32);const c=k.group(o,0,0,0);/* battery cover, on top at the rear */ c.rotation.z=.62;const f=k.face(c,'top',0,38.2,0);f.add(k.rbox(27,44,2.4,3,m(B),.8));k.put(f,k.rbox(4,12,.5,1.4,m(R),.1),10,0,2.4);k.part('battery',f,{n:[1,0,0],at:[13.5,0,1],zoom:7})}
 {const f=k.face(H,'rear',36,-56,17);f.add(k.cyl(21.5,8,m(A)));k.put(f,k.ring(21.5,19.6,.7,m(A2)),0,0,8);const kn=k.group(f,0,0,8);kn.add(k.cyl(18.6,2.4,m(R)));kn.add(k.cyl(15,14,m(B),{top:12.8}));for(const s of [0,PI]){const w=k.plate(sm([[-10,7],[-8.6,16],[-4.2,25.4],[0,27.4],[4.2,25.4],[8.6,16],[10,7],[0,3]],50),10,m(B),2.6);w.rotation.z=s+PI/2;kn.add(w)}U.kn=kn;k.part('balance',kn,{at:[0,0,14],zoom:7})}
 /* ---------- lower housing: sloping rear with display and bubble, slot for the pan drag ---------- */
 const pr=[[-44,-126],[52,-126],[52,-99],[38,-74],[-36,-74],[-46,-96]];XY(H,pr,-42,49,m(A),4);
 XY(H,sm([[-32,-124],[-34,-104],[-20,-92],[0,-90],[14,-98],[20,-124]],60),40,66,m(A),2);
 {const an=Math.atan2(14,25),pl=(z,t)=>{const f=k.face(H,'rear',52-t*Math.sin(an)+.3,-99+t*Math.cos(an),z);f.rotation.order='YXZ';f.rotation.x=-an;return f};
  const d=pl(20,13.5);d.add(k.rbox(25,15,.7,2,m('#101213',.3),.1));const lc=k.mat('#7d8a84',{roughness:.3,emissive:'#c8e6c0',emissiveIntensity:0});k.put(d,k.rbox(21,11.6,.3,1.4,lc,.05),0,0,.7);U.lc=lc;
  U.sg=[-1,1].map(s=>{const g=k.group(d,s*4.4,0,1.05),o={};const b=(n,w,h,x,y)=>{o[n]=k.box(w,h,.12,k.mat('#0b0d0c',{roughness:.6}));k.put(g,o[n],x,y,0)};b('a',3.4,.95,0,3.9);b('g',3.4,.95,0,0);b('d',3.4,.95,0,-3.9);b('f',.95,3,-2.1,1.95);b('b',.95,3,2.1,1.95);b('e',.95,3,-2.1,-1.95);b('c',.95,3,2.1,-1.95);return o});k.part('display',d,{at:[0,0,1],zoom:5});
  const g=k.group(H,50,-84,-3);const cup=k.cyl(8.2,13,m(A),{top:9.2});cup.rotation.x=-PI/2;k.put(g,cup,-1,-12.4,0);const f=k.face(g,'top',-1,.8,0);f.add(k.ring(9.2,7,1,m(B)));const gl=k.mat('#b9d36a',{roughness:.15,emissive:'#7fae2a',emissiveIntensity:.1});f.add(k.cyl(7,.6,gl));k.put(f,k.ring(3.7,3.2,.1,m('#0c0d0e')),0,0,.6);k.put(f,k.cyl(2.4,.12,m('#eef7d2',.1)),.5,.2,.6);U.gl=gl;k.part('bubble',g,{n:[0,1,0],at:[-1,2,0],zoom:5})}
 {/* slot in the rear face with the grooved pan drag wheel */
  const f=k.face(H,'rear',52,-111,3);f.add(k.rbox(62,17,.4,2.4,m('#050606',.95),.05));const w=k.group(head,18,-117.5,3),s=star(37.4,4,11,8,m(G,.5),2.2);s.rotation.x=-PI/2;w.add(s);const z=k.group(w,0,0,0);w.add(lathe([[0,12.4],[35.6,12.4],[35.6,8],[0,8]],m(B)));for(let i=0;i<10;i++){const a=(i-1)*.42,q=k.group(z,Math.cos(a)*35.8,10.2,-Math.sin(a)*35.8);q.rotation.y=PI/2+a;q.add(k.text(String(i),{h:4.2}))}U.pd=w;k.part('pandrag',w,{n:[1,0,0],at:[37,4,0],zoom:7})}
 {const f=k.face(H,'left',34,-108,48.6);f.add(k.cyl(6,1.6,m(A2)));const b=k.group(f,0,0,1.6);b.add(k.cyl(3.8,3.4,m(S,.45)));k.part('light',b,{at:[0,0,3.4],zoom:5});U.sw=b}
 const pb=knob();k.put(H,pb,-4,-111,66);k.part('panbrake',pb,{at:[0,0,24],zoom:6});
 /* ---------- ball with its flutes, clamp ---------- */
 {const g=k.group(root,0,0,0),q=[];for(let i=0;i<=18;i++){const y=-128-32*i/18;q.push([Math.sqrt(50**2-(y+122.5)**2),y])}g.add(lathe([[0,-125],[49,-125],...q,[0,-160]],m(A),72));for(let i=0;i<8;i++){const a=i*PI/4+PI/8,s=k.group(g,0,0,0);s.rotation.y=a;const p=k.rbox(17,19,1,3,m(A2),.3),h=k.group(s,46.6,-141,0);h.rotation.set(0,PI/2,0);const t=k.group(h,0,0,0);t.rotation.x=.4;t.add(p)}
  k.part('ball',g,{at:[0,-136,48],zoom:9});const c=Q.bowlClamp(-160);root.add(c);k.part('bowl',c,{at:[0,-200,14],zoom:11})}
 /* ---------- telescopic pan bar ---------- */
 {const g=k.group(V,xr,yr,-60),w=Q.vintenBar(g,19.2);k.part('barclamp',w,{zoom:7});const b=k.group(g,0,0,0),P=[[24,7,-17],[62,7,-17],[84,9,-17],[106,16,-17],[128,24,-17],[150,29,-17],[290,40,-17]];b.add(k.cable(P,10.2,m('#17191a',.35)));const d=new T.Vector3(140,11,0).normalize(),t=(a,o)=>{o.position.set(290+d.x*a,40+d.y*a,-17);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(o)};t(-30,k.cyl(13,42,m(B)));t(8,k.cyl(8.6,150,m('#8f9698',.3)));t(80,k.cyl(13.6,104,m('#2d3032',.95)));k.part('bar',b,{n:[0,0,-1],at:[180,32,-28],zoom:17})}
 const SG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',H:'fgbec',I:'bc',L:'fed',O:'abcdef',C:'afed',A:'efabcg',E:'afged',r:'eg'};
 k.screens.push(s=>{const x=(s&&s.x)||{},rad=PI/180;up.rotation.z=(x.ang||0)*rad;head.rotation.y=-(x.pan||0)*rad;tb.userData.i.rotation.z=.5-(x.tb??1)*1.2;pb.userData.i.rotation.z=.5-(x.pb??1)*1.2;U.td.rotation.z=(x.td||0)*PI/5;U.tz.rotation.z=(x.td||0)*PI/5;U.tz.children.forEach(h=>{const a=((h.userData.a-(x.td||0)*PI/5)%(2*PI)+3*PI)%(2*PI)-PI;h.visible=Math.abs(a)<.56});U.pd.rotation.y=-(x.pd||0)*.42;U.kn.rotation.z=-(x.bal||0)*PI/25;U.cl.rotation.z=-.85+(x.cl||0)*1.5;U.sp.position.x=(x.sl||0)*12;U.sw.position.z=1.6;
  const d=x.disp||'';U.sg.forEach((o,i)=>{const c=SG[d[i]]||'';for(const n in o)o[n].visible=c.includes(n)});U.lc.emissiveIntensity=d?.6:0;U.gl.emissiveIntensity=x.lit?1.6:.1});k.screens.at(-1)({});
 return root;
};
