// AJA T-TAP Pro, 3D model. Positions in mm from the upper left corner of each side, measured in the photos of the manual (p. 7 and 9). The print on the top is read from the same photos, taken at a low angle.
const TTP_BUILD=k=>{const s=.075,P=AJAParts(k,s),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,u=P.u,W=127,D=127,H=21.3,INK='#e9ebec',root=k.group(null,0,0,0);
 const coat=P.paint('#222427',.72),coat2=P.paint('#1f2023',.74),blk=P.dk('#0c0d0e',.6),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=y=>H/2-y;
 const cs=G();root.add(cs);const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2)),U=k.face(root,'top',0,u(H/2),0),B=k.face(root,'bottom',0,u(-H/2),0);
 // cover: front, top and sides from one bent plate. The rear plate lies inside its edge
 {const c=k.face(cs,'left',0,0,0);put(c,P.holed(P.rr(W,H,1.2),[P.rr(W-2.6,H-1.3,.5,0,-.66)],D-1.6,coat,.35),0,0,-D/2);put(c,rb(W,H,1.8,1.2,coat,.5),0,0,D/2-1.8);const r=k.face(cs,'right',0,0,0);put(r,rb(W-3.1,H-1.7,1.4,.4,coat2,.15),0,-.8,D/2-1.8);put(r,bx(W-2.4,H-1.2,.3,HOLE),0,-.7,D/2-2.2);const b=k.face(cs,'bottom',0,0,0);put(b,rb(W-3,D-4,1.4,.6,coat2,.1),0,0,H/2-1.45)}
 // rubber feet
 for(const x of [-1,1])for(const y of [-1,1]){const g=G(),o=cy(5.6,3.1,blk,{top:4.9});g.add(o);put(g,cy(4.9,1,blk,{top:4.1}),0,0,3.1);put(B,g,x*53.2,y*53.2,-.05);cs.attach?.(g)}
 part('case',cs,{zoom:9});
 const tx=(f,t,x,y,h,w,z=.12)=>{const o=P.text(t,h,{color:INK,w:700});if(w){const b=new T.Box3().setFromObject(o);o.scale.x*=w/((b.max.x-b.min.x)/s)}put(f,P.flat(o),x,y,z)},f=(t,x,y,h,w)=>tx(F,t,X(x),Y(y),h,w),r=(t,x,y,h,w)=>tx(R,t,X(x),Y(y),h,w);
 const lights=[],lamp=(face,id,x,y,rad,q,off='#0b0c0d')=>{const m=P.ink(off),g=G();g.add(P.flat(rg(rad+.18,rad,.05,P.ink('#15171a'))));g.add(P.flat(cy(rad,.07,m)));put(face,g,X(x),Y(y),.03);lights.push([m,q,off]);if(id)part(id,g,{zoom:2.6});return g};
 // ---- front
 {const g=G();g.add(rg(4,2.9,2,P.dk('#0e0f10',.42)));g.add(cy(2.95,.15,HOLE));put(g,rg(2.9,2,1.3,P.dk('#141516',.5)),0,0,.1);put(g,rg(2.02,1.8,.4,GOLD),0,0,.12);part('phones',put(F,g,X(17.65),Y(9.4)),{zoom:3.2})}
 {const g=P.flat(k.mesh(new T.RingGeometry(u(2.25),u(2.85),40,1,0,Math.PI),P.ink(INK)));put(F,g,X(17.7),Y(17.2),.05);for(const q of [-1,1])put(F,P.flat(rb(1.55,2.7,.03,.45,P.ink(INK),0)),X(17.7+q*2.1),Y(18.3),.04)}
 part('safe',put(F,(()=>{const g=G();g.add(P.flat(cy(.8,.05,HOLE)));return g})(),X(29.4),Y(12.7),.03),{zoom:2.6});
 f('L',40.75,15.6,1.55);f('R',40.85,18,1.55);
 {const g=G();put(F,g,X(63.2),Y(16.8));const xs=[43.9,50.5,56.7,63.2,69.6,76.2,82.5],C=['green','green','green','green','yellow','yellow','red'];xs.forEach((x,i)=>[15.6,18].forEach((y,j)=>{const m=P.ink('#0b0c0d'),o=G();o.add(P.flat(rg(.98,.8,.05,P.ink('#15171a'))));o.add(P.flat(cy(.8,.07,m)));put(g,o,x-63.2,16.8-y,.03);lights.push([m,'vu'+j+i,'#0b0c0d'])}));part('meter',g,{zoom:3.6})}
 put(F,AJA_LOGO(k,P,39,{r:1}),X(63.4),Y(8),.12);
 // volume knob: flat ring with a slope, ribbed grip
 const kn=G();{const L=(p,m,sg=64)=>{const o=k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(u(q[0]),u(q[1]))),sg),m);o.rotation.x=Math.PI/2;o.material.side=T.DoubleSide;return o},m=P.dk('#121314',.4),m2=P.dk('#17181a',.42);kn.add(L([[8,0],[8,1.6],[7.7,2.4],[5.9,4.2]],m));const n=24,pts=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n,rr=i%2?5.75:5.35;pts.push([rr*Math.cos(a),rr*Math.sin(a)])}put(kn,pl(pts,6.6,m2,.2),0,0,3);put(kn,cy(5.1,.9,m2,{top:4.75}),0,0,9.6);const w=G();w.add(kn);put(F,w,X(108.6),Y(9.4));part('knob',w,{zoom:4,press:0})}
 f('VOLUME',108.6,19.05,1.75,10.3);lamp(F,'con',118.6,15.6,.8,'con');
 // ---- rear, seen from behind
 lamp(R,'pled',8.2,15.3,.8,'pwr');lamp(R,'bled',118.7,15,.8,'bit');
 {const g=G(),b=P.dk('#131415',.6),op=[[-5.45,-4.5],[5.45,-4.5],[5.45,4.5],[2.33,4.5],[2.33,7.1],[-2.33,7.1],[-2.33,4.5],[-5.45,4.5]];g.add(pl(op,.08,HOLE));put(g,P.holed(P.rr(6.75,6.6,.4,0,.05),[[-1.6,1.6],[1.6,1.6],[-1.6,-1.6],[1.6,-1.6]].map(([x,y])=>P.rr(2.75,2.75,.35,x,y+.05)),1.2,b,.08),0,0,.08);put(g,bx(1.35,1.8,1.1,b),0,4.15,.08);for(const q of [-1,1])for(const y of [2.4,-.5,-2.7])put(g,bx(1.15,1.3,.7,P.dk('#1c1d1f',.6)),q*4,y,.08);for(const x of [-1.6,1.6])for(const y of [1.65,-1.55])put(g,bx(.55,.55,.7,GOLD),x,y,.08);part('power',put(R,g,X(18.7),Y(12.4),.02),{zoom:3.4})}
 part('hdmi',put(R,P.hdmi(),X(44.8),Y(12.3)),{zoom:3.4});
 {const g=G();g.add(cy(7.85,.9,NI2));put(g,P.holed(Array.from({length:6},(_,i)=>[7.4*Math.cos(i*Math.PI/3),7.4*Math.sin(i*Math.PI/3)]),[P.rr(9,9,4.5)],2.2,NI,.3),0,0,.9);put(g,rg(4.85,4.05,8.6,NI),0,0,2.4);put(g,rg(5.1,4.05,.7,NI),0,0,10.6);put(g,cy(4.1,.3,P.dk('#151515',.6)),0,0,2.6);put(g,cy(1.7,3.4,P.dk('#1b1a18',.6)),0,0,2.8);put(g,cy(.7,2.4,GOLD),0,0,6);for(const q of [1,-1]){const h=G(),p=cy(1,1.2,NI,{seg:16});h.add(p);p.rotation.x=-q*Math.PI/2;put(g,h,0,q*4.7,8.6)}part('sdi',put(R,g,X(75.8),Y(9.8)),{zoom:3.6})}
 {const g=G();g.add(rb(8.8,3.2,.1,1.55,HOLE,0));g.add(P.holed(P.rr(8.6,3,1.45),[P.rr(8,2.4,1.18)],.5,P.dk('#3a3b3c',.35),.06));put(g,rb(6.3,.8,.5,.3,P.dk('#232426',.5),.05),0,0,.06);for(let i=0;i<8;i++)put(g,bx(.3,.06,.35,GOLD),-2.45+i*.7,.42,.08);part('tb',put(R,g,X(101.2),Y(14)),{zoom:2.8})}
 r('POWER',18.95,18.95,1.75,9.5);r('HDMI OUT',44.7,18.95,1.75,12.3);r('SDI OUT',75.75,18.95,1.75,10);put(R,AJA_BOLT(P,6.8),X(101.4),Y(7.4),.08);
 // ---- top print, seen from the front; z from the rear edge
 const Z=z=>D/2-z,t=(s2,x,z,h,w)=>tx(U,s2,X(x),Z(z),h,w,.06),tri=x=>{put(U,P.flat(pl([[-2,-2.2],[2,-2.2],[0,2.6]],.03,P.ink(INK))),X(x),Z(9),.05)};
 put(U,AJA_LOGO(k,P,48,{r:1}),X(62.5),Z(63),.06);put(U,AJA_TTAP(k,P,4.3,1),X(63),Z(82),.06);t('Thunderbolt 3 to 12G-SDI/HDMI',63,89.5,2.6,50);t('AUDIO OUT',17.6,120,2,13.2);t('VOLUME',108.6,120,2,11.4);
 t('POWER',108.2,15,2,9.6);t('HDMI OUT',82.2,15,2,12.3);t('SDI OUT',51.2,15,2,10);tri(82.2);tri(51.2);put(U,AJA_BOLT(P,6.6),X(25.8),Z(10.5),.05);
 const C={green:'#37e04f',amber:'#ff9d1f',yellow:'#ffb21f',red:'#ff3b2a'},VC=['green','green','green','green','yellow','yellow','red'];
 root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const L=st.L||{pwr:'green',bit:'green',con:'green'},v=st.vu||[0,0];for(const [m,q,off] of lights){const c=q.startsWith('vu')?+q[3]<v[+q[2]]&&VC[+q[3]]:L[q];m.color.set(C[c]||off).convertSRGBToLinear()}if(st.kn!=null)kn.rotation.z=-(st.kn*4.7-2.35)}));
 P.backlight(root);return root};
