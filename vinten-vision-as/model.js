/* Vinten Vision AS pan and tilt heads. All sizes in mm; the whole model is scaled by 1/15.
   x = rear, y = up, z = left-hand side, y 0 = top of the slide plate, x and z 0 = pan axis.
   Overall size from the technical specification (p. 5 and 6). Places measured in Fig. 1 and Fig. 2 (p. 8 and 9): both views were solved as parallel projections. */
window.VAS_BUILD=(k,id)=>{
 const T=k.T,big=id=='8as'||id=='10as',L=big?151:138,fx=L/151,H=big?160:151,A='#1b1d1f',B='#24272a',R='#0d0e0f',G='#3a3e41',W='#d9dcdc';
 const root=k.group(null,0,6.4,0);root.scale.setScalar(1/15);
 const m=(c,r=.62)=>k.mat(c,{roughness:r,metalness:.12});
 const lathe=(pts,mt,n=56,a=0,l=Math.PI*2)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n,a,l),o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 /* wheel edge with grips: n rounded grips on radius r */
 const star=(r,d,n,h,mt)=>{const p=[];for(let i=0;i<n*14;i++){const a=i/(n*14)*Math.PI*2,q=r-d*Math.pow(.5-.5*Math.cos(a*n),2.2);p.push([Math.cos(a)*q,Math.sin(a)*q])}return k.plate(p,h,mt,1)};
 /* smooth outline through points */
 const sm=(p,n=60)=>{const c=new T.CatmullRomCurve3(p.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal');return c.getPoints(n).slice(0,-1).map(v=>[v.x,v.y])};
 const head=k.group(root,0,0,0);               /* turns with the pan */
 const up=k.group(head,0,-64,0),V=k.group(up,0,64,0); /* tilts about the drum axis */
 /* ---- platform ---- */
 const X0=-68*fx,X1=68*fx,hw=x=>43+8*(1-Math.pow(x/(68*fx),2)),side=(a,b,s,zi)=>{const p=[];for(let i=0;i<=16;i++){const x=a+(b-a)*i/16;p.push([x,s*hw(x)])}return [...p,[b,s*zi],[a,s*zi]]};
 const plat=k.group(V,0,0,0),top=k.face(plat,'top',0,0,0);
 {const o=[];for(let i=0;i<=16;i++){const x=X0+(X1-X0)*i/16;o.push([x,-hw(x)+1.5])}for(let i=16;i>=0;i--){const x=X0+(X1-X0)*i/16;o.push([x,hw(x)-1.5])}k.put(top,k.plate(o,8,m(A),2),0,0,-16);
  k.put(top,k.plate(side(X0,X1,-1,24.6),7.5,m(A),1.2),0,0,-9.5);k.put(top,k.plate(side(X0,X1,1,24.6).reverse(),7.5,m(A),1.2),0,0,-9.5)}
 /* pan bar arms and the two mounts */
 const xr=63*fx,yr=-27;
 for(const s of [1,-1]){const f=k.group(plat,xr,yr,s*30);f.rotation.y=s>0?0:Math.PI;
  const arm=k.plate((q=>s<0?q.reverse():q)(sm([[-46,15],[-20,17],[2,17.4],[13,12],[17.4,0],[12,-12.6],[0,-17.4],[-11,-13.5],[-18,-5],[-30,3],[-44,8]].map(([x,y])=>[s*x,y]))),19,m(A),2);k.put(f,arm,0,0,0);k.put(f,k.cyl(17.5,24,m(A)),0,0,1);
  const ro=k.group(f,0,0,25);ro.add(k.cyl(19.4,1.6,m(B)));for(let i=0;i<48;i++){const a=i/48*Math.PI*2,q=k.box(10.4,1.25,1.9,m('#4a4f52',.45));q.position.set(Math.cos(a)*14,Math.sin(a)*14,2);q.rotation.z=a;ro.add(q)}ro.add(k.cyl(8.4,6.2,m(B)));k.put(ro,k.cyl(7.2,1.4,m(B),{top:5.6}),0,0,6.2);k.put(ro,k.cyl(4.2,.5,m(R)),0,0,7.4);
  k.part('barmount',ro,{zoom:6,az:s>0?.35:-.35})}
 /* ---- right-hand arm down to the tilt axis ---- */
 {const f=k.face(plat,'right',0,0,-38),p=[[62*fx,-13],[52*fx,-16.5],[43*fx,-22],[35,-30.5],[30,-40],[26.6,-47]];for(let i=0;i<=20;i++){const a=.45-i/20*(Math.PI+.9);p.push([Math.cos(a)*26,-64+Math.sin(a)*26])}p.push([-26.6,-47],[-30,-40],[-35,-30.5],[-43*fx,-22],[-52*fx,-16.5],[-62*fx,-13]);
  k.put(f,k.plate(p,12,m(A),2.5),0,0,0);k.put(f,k.ring(24.2,21.6,3,m(A)),0,-64,12);k.put(f,k.cyl(21.4,2.4,m(B,.4)),0,-64,12);
  const rib=k.plate([[-1.6,0],[1.6,0],[.5,-34],[-.5,-34]],3,m(A),.6);rib.rotation.z=.5;k.put(f,rib,-20,-17,10.5)}
 /* ---- drum ---- */
 const dr=k.group(V,0,-64,0),cy=(r,z,h,mt,o)=>k.put(dr,k.cyl(r,h,mt,{seg:72,...o}),0,0,z);
 cy(50,-38,59,m(A));cy(48.6,21,4,m(R));cy(50.6,25,17,m(A));for(const s of [1,-1])k.put(dr,k.box(2,1.8,57,m(R)),s*49.6,0,-9);
 /* left-hand cover with the opening for the tilt drag control */
 {const p=[];for(let i=0;i<=44;i++){const a=.95+i/44*(Math.PI*2-1.95);p.push([Math.cos(a)*50.4,Math.sin(a)*50.4])}p.push([25,-34],[31,-24],[24,-14],[22,0],[24,14],[27,30]);k.put(dr,k.plate(p,13,m(A),2.6),0,0,42);
  const sw=k.plate([[-42,-9],[-30,4],[-14,14],[4,22],[24,29],[4,20],[-14,10.5],[-28,0]],.7,m('#2b2f32'),.2);k.put(dr,sw,0,8,54.7)}
 const td=k.group(dr,0,0,43);{const w=star(47,6,11,9,m(G,.5));td.add(w);td.add(k.put(td,k.cyl(36,11,m(B)),0,0,0));k.put(td,k.text('1',{h:6}),31,-3,11.2);k.part('tiltdrag',td,{zoom:6.5,at:[41,-9,8],az:.5,el:.1})}
 {const b=k.group(dr,9,-4,55);b.add(k.cyl(12.6,2.2,m(B,.4)));b.add(k.put(b,k.ring(12.6,11.6,.5,m('#8b9294',.35)),0,0,2.2));k.put(b,k.text('Vision\n'+{'3as':'3 AS','5as':'5 AS','8as':'8 AS','10as':'10 AS'}[id],{h:4.6}),0,0,2.5);k.part('badge',b,{zoom:6})}
 /* brake levers: hub along +z, blade, cap */
 const lever=(len,turn)=>{const g=new T.Group,i=new T.Group;g.add(k.cyl(12,3,m(A)));i.add(k.cyl(10.4,17,m(B),{top:9.2}));const b=k.plate(sm([[-8,-3],[0,-6],[8,-3],[6.6,len*.6],[4.6,len-1.5],[0,len],[-4.6,len-1.5],[-6.6,len*.6]],48),11,m(B),2);k.put(i,b,0,0,4);k.put(i,k.cyl(8.6,1.3,m('#c9cfd0',.3)),0,0,17);k.put(i,k.cyl(7.4,1.2,m(G,.4)),0,0,17.4);i.rotation.z=turn;g.add(i);g.userData.l=i;return g};
 const tb=lever(25,-.12);k.put(dr,tb,-31,17,55);k.part('tiltbrake',tb,{zoom:6});
 /* ---- slide plate ---- */
 const sp=k.group(top,3*fx,0,0),PL=128*fx;
 {const s=k.rbox(PL,46,9,3,m('#2a2d30'),1.6);k.put(sp,s,0,0,-9);k.put(sp,k.rbox(100*fx,8.6,.5,4.2,m(R),0),1,0,.02);k.put(sp,k.cyl(6.2,.55,m(R)),48*fx,0,.02);
  for(const [x,w] of [[-31,54],[32,52]])for(const z of [1,-1])k.put(sp,k.rbox(w*fx,8.4,1,4.1,m('#121314',.9),.3),x*fx,z*14.5,0);
  k.put(sp,k.plate([[-2.4,0],[2.4,0],[0,4]],.5,m(W),.1),0,-23,-.4);for(const x of [-1])for(const z of [8,-8])k.put(sp,k.box(3,7,3,m(R)),x*(PL/2-1),z,-6);for(const z of [8,-8])k.put(sp,k.box(3,7,3,m(R)),PL/2-1,z,-6);k.part('plate',sp,{n:[0,0,1],at:[-52*fx,16,0],zoom:9,el:.1})}
 {const g=k.group(sp,0,0,0);for(const x of [-47,-25]){const s=k.group(g,x*fx,0,0);s.add(k.cyl(5,6.4,m('#8a9092',.4),{seg:28}));k.put(s,k.cyl(6.4,.8,m('#8f9698',.4)),0,0,0)}k.part('screws',g,{n:[0,0,1],at:[-36*fx,0,5],zoom:6})}
 /* scale in centimetres, 0 above the pan axis */
 {const g=k.group(top,0,0,-1.9);k.put(g,k.rbox(110*fx,13.5,.3,2,m('#101112'),0),-6*fx,-34.6,0);const n=big?5:4;for(let i=-n;i<=4;i+=.5){const x=i*10,f=i%1;k.put(g,k.box(.9,f?3.2:5.2,.2,W),x,f?-30.6:-31.4,.35);if(!f)k.put(g,k.text(Math.abs(i),{h:3.6}),x,-37.6,.5)}k.part('scale',g,{n:[0,0,1],at:[0,-34,0],zoom:7})}
 /* storage compartment on the right-hand side */
 {const g=k.group(top,8*fx,35,-2.2);g.add(k.rbox(78*fx,12.4,1.1,3.5,m('#2a2d30'),.4));for(const x of [-17,3]){k.put(g,k.ring(4.6,4.1,.2,W),x*fx,0,1.15);k.put(g,k.box(1.1,8.4,.2,W),x*fx,0,1.15)}k.put(g,k.plate([[17,2.4],[23,2.4],[26,0],[26,-1.2],[22,1],[17.5,.6],[17.5,-1.6],[13,1.6],[17,4.4]],.25,m(W),0),0,0,1.1);k.put(g,k.box(6,8,1.2,m(G)),42*fx,0,0);k.part('store',g,{n:[0,0,1],at:[-20,0,1],zoom:7})}
 /* clamp and release on the left-hand edge */
 {const g=k.group(plat,-10*fx,-11,hw(-10*fx)-2),i=new T.Group;i.add(k.cyl(8,11,m(B)));k.put(i,k.plate(sm([[-7,2],[0,5],[7,2],[5.6,-12],[4,-19.5],[0,-21],[-4,-19.5],[-5.6,-12]],48),10,m(B),2),0,0,4);for(let q=0;q<6;q++)k.put(i,k.box(8,.5,.5,m('#8f9698')),0,-10-q*1.6,14);i.rotation.z=-.75;g.add(i);k.part('clamp',g,{zoom:6});root.userData.cl=i}
 {const g=k.group(plat,-37*fx,-8,hw(-37*fx)-3);g.add(k.plate([[-7,2],[7,2],[7,-15],[4,-17],[-6,-15],[-7,-12]],8,m(G),1.6));k.put(g,k.box(.8,15,.4,m(R)),0,-6.5,8);k.part('release',g,{zoom:6});root.userData.rl=g}
 /* ---- pan bar, right-hand side ---- */
 {const g=k.group(plat,xr,yr,-64),f=k.group(g,0,0,0);f.rotation.y=Math.PI;const c=k.group(f,0,0,0);c.add(k.cyl(19.4,6,m(A)));k.put(c,k.cyl(16,8,m(A),{top:13}),0,0,6);
  const so=k.group(g,-13,7,-17);so.rotation.y=Math.PI/2;so.add(k.cyl(13.2,42,m(A)));k.put(so,k.cyl(8,1.4,m(G,.4)),0,0,-1.2);k.put(so,k.box(5,1,.6,m(R)),0,0,-1.4);k.put(so,k.box(1,5,.6,m(R)),0,0,-1.4);
  const P=[[24,7,-17],[62,7,-17],[84,5,-17],[106,-2,-17],[130,-11.5,-17],[id=='10as'?178:268,id=='10as'?-31:-67.5,-17]],bar=k.group(g,0,0,0);bar.add(k.cable(P,10.4,m('#17191a',.35)));
  const dir=Math.atan2(-19.5,48),at=(d,r,h,mt,o)=>{const q=k.group(bar,130+Math.cos(dir)*d,-11.5+Math.sin(dir)*d,-17);q.rotation.set(0,Math.PI/2,0);q.rotation.order='ZYX';q.rotation.z=dir;const e=k.cyl(r,h,mt,o);q.add(e);return q};
  if(id=='10as'){const q=at(46,13,24,m(A));k.put(q,k.box(8,14,16,m(A)),0,-13,12);const s=k.cyl(5.5,16,m(G,.4));s.rotation.y=Math.PI/2;k.put(q,s,-8,-15,12);at(66,8.3,110,m('#17191a',.35));at(150,15,128,m('#2d3032',.95))}else at(128,15,140,m('#2d3032',.95));
  k.part('bar',bar,{n:[0,0,-1],at:[120,-8,-22],zoom:15});
  const w=k.group(f,0,0,24),i=new T.Group;i.add(k.cyl(10.5,15,m(B),{top:12}));k.put(i,k.plate(sm([[-11.5,3],[0,10],[11.5,3],[9.5,-20],[7,-35],[0,-39],[-7,-35],[-9.5,-20]],60),11,m(B),2.5),0,0,9);w.add(i);k.part('barclamp',w,{zoom:7})}
 /* ---- base: rings of [height, half length, half width, squareness]; the level bubble sits in a notch of it ---- */
 const RG=[[-139.7,54.5,54.5,2],[-138.5,56.7,56.7,2],[-132,56.7,56.7,2],[-130.5,54.5,54.5,2.2],[-121,50.6,51.6,2.55],[-120.9,50.6,51.6,2.55],[-108,46,48.5,2.8],[-105.5,43.5,46,2.8]],BX=20,BZ=46.5;
 const rad=(c,s,[y,a,b,n],cut)=>{let r=Math.pow(Math.pow(Math.abs(c)/a,n)+Math.pow(Math.abs(s)/b,n),-1/n);if(cut&&y>-120.95){const d=c*BX+s*BZ,q=d*d-(BX*BX+BZ*BZ-170);if(d>0&&q>0)r=Math.min(r,d-Math.sqrt(q))}return r};
 const bs=k.group(head,0,0,0);bs.rotation.z=Math.PI/2;bs.add(k.loft([...RG.map(q=>({x:q[0],pts:Array.from({length:180},(_,i)=>{const t=i/180*Math.PI*2,c=Math.cos(t),s=Math.sin(t),r=rad(c,s,q,1);return [-c*r,s*r]}).reverse()})),{x:-105.4,pts:Array.from({length:180},(_,i)=>{const t=-i/180*Math.PI*2;return [-Math.cos(t)*.1,Math.sin(t)*.1]})}],m(A)));
 /* a patch that lies on the wall of the base: middle angle, half widths at the bottom and the top, heights, how far it stands off */
 const patch=(par,mid,w0,w1,y0,y1,off,mt)=>{const g=new T.BufferGeometry,v=[],ix=[],N=28,M=6;for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const y=y0+(y1-y0)*j/M,w=w0+(w1-w0)*j/M,t=mid+(-w+2*w*i/N)/52,c=Math.cos(t),s=Math.sin(t);let u=3;while(u<6&&RG[u+1][0]<y)u++;const A0=RG[u],A1=RG[u+1],f=(y-A0[0])/(A1[0]-A0[0]),q=A0.map((e,z)=>e+(A1[z]-e)*f),r=rad(c,s,q)+off;v.push(c*r,y,s*r)}
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;par.add(o);return o};
 const wall=(sd,x,z,y,t)=>{const f=k.face(head,sd,x,y,z);f.rotation.order='YXZ';f.rotation.x=-t;return f};
 {patch(head,-Math.PI/2,27,24,-127.5,-113.5,.25,m('#030404',.95));const f=wall('right',0,-50.4,-116,.17);k.put(f,k.text('PERFECT BALANCE',{h:1.9}),0,0,.9);const h=k.group(head,0,-126,-27),s=star(31.5,5.5,9,6.5,m(G,.5));s.rotation.x=-Math.PI/2;h.add(s);k.part('balance',h,{n:[0,0,-1],at:[0,3,-31],zoom:7})}
 {patch(head,0,26,23,-127.5,-113.5,.25,m('#030404',.95));const f=wall('rear',49.6,0,-117,.3);k.put(f,k.text('9',{h:4.2}),-7,0,1);const h=k.group(head,27,-126,0),s=star(31.5,5.5,9,6.5,m(G,.5));s.rotation.x=-Math.PI/2;h.add(s);k.part('pandrag',h,{n:[1,0,0],at:[31,3,0],zoom:7})}
 {const g=k.group(head,0,0,0);patch(g,Math.PI,24,21.5,-127.5,-113,.8,m('#7b8386',.4));patch(g,Math.PI,22.4,20,-126.4,-114,1.1,m(B,.4));patch(g,Math.PI,8,8,-129.6,-127.4,.9,m('#7b8386',.4));k.part('battery',g,{n:[-1,0,0],at:[-53,-120,0],zoom:7})}
 {const g=k.group(head,20,-120,46.5);const c=lathe([[0,-19],[9.6,-19],[9.6,-.8],[8.6,0],[0,0]],m(A));g.add(c);const f=k.face(g,'top',0,.1,0);f.add(k.ring(8.2,6.4,.8,m('#8f9698',.35)));f.add(k.cyl(6.4,.5,k.mat('#b9d36a',{roughness:.15,emissive:'#50661a'})));k.put(f,k.ring(3.6,3.1,.1,m('#0c0d0e')),0,0,.5);k.put(f,k.cyl(2.2,.1,m('#eef6cf',.1)),.6,.3,.52);root.userData.bub=f;k.part('bubble',g,{n:[0,1,0],zoom:5});
  const b=k.face(head,'bottom',20,-139,46.5);b.add(k.cyl(5.4,1.8,m(G,.5)));b.add(k.ring(7,5.8,.6,m(R)));k.part('light',b,{n:[0,0,1],zoom:5,el:-.2})}
 const pb=lever(19,1.75);k.put(head,pb,2,-126,57);k.part('panbrake',pb,{zoom:6});
 /* ---- ball and bowl clamp: do not turn ---- */
 {const y0=-139.7,y1=-H,r0=big?47.5:36,r1=big?36:27,R0=big?50:37.5,g=k.group(root,0,0,0),q=[];for(let i=0;i<=8;i++){const t=i/8;q.push([Math.sqrt(Math.max(0,R0*R0-Math.pow((R0*R0-r0*r0)**.5+(t*(y0-y1)),2)))||r1,y0+(y1-y0)*t])}
  const s=(q[8][0]-r1)/1;q.forEach((p,i)=>p[0]-=s*Math.pow(i/8,2));g.add(lathe([[0,y0],...q.map(([a,b])=>[a-2.6,b]),[0,y1]],m(R)));g.add(lathe(q.slice(0,3),m(A)));g.add(lathe([...q.slice(7),[q[8][0]-6,y1]],m(A)));for(let i=0;i<12;i++)g.add(lathe(q,m(A),6,(i+.5)/12*Math.PI*2-.115,.23));g.add(lathe([[0,-139],[big?52:44,-139],[big?52:44,-140.6],[0,-140.6]],m(A)));k.part('ball',g,{at:[0,y0-10,r0-3],zoom:9})}
 {const e=big?0:9,g=k.group(root,0,e,0);g.add(lathe([[4.8,-158],[4.8,-184],[0,-184]],m('#a4abad',.3)));g.add(lathe([[0,-184],[22,-181],[25,-177.5],[28.7,-177.5],[28.7,-184],[27,-187],[16,-194],[14.6,-196],[14.6,-207],[0,-207]],m(A)));g.add(lathe([[0,-206],[10.2,-206],[10.6,-236],[13.5,-238],[0,-238]],m(B)));
  const p=[];for(let i=0;i<96;i++){const a=i/96*Math.PI*2,r=21.5+6*Math.cos(3*a);p.push([Math.cos(a)*r,Math.sin(a)*r])}const n=k.plate(p,12.5,m(B),3.5);n.rotation.x=-Math.PI/2;k.put(g,n,0,-249.5,0);k.part('bowl',g,{at:[0,-200,14],zoom:11})}
 /* ---- follows the practice panel ---- */
 let ang=0,pan=0,raf=0,want={a:0,p:0};
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 k.screens.push(s=>{const x=(s&&s.x)||{};up.rotation.z=(x.ang||0)*Math.PI/180;head.rotation.y=-(x.pan||0)*Math.PI/180;tb.userData.l.rotation.z=-.12-(x.tb||0)*1.15;pb.userData.l.rotation.z=1.75-(x.pb||0)*1.15;td.rotation.z=(x.td||0)*-.9;const bub=root.userData.bub.children[1];bub.material.emissiveIntensity=x.lit?2.4:.55;root.userData.cl.rotation.z=-.75+(x.cl||0)*1.5;sp.position.x=3*fx-(x.sl||0)*18*fx;for(const [i,v] of [['pandrag',x.pd],['balance',x.bal]])k.parts[i][0].obj.children[0].rotation.z=(v||0)*(i=='pandrag'?.9:-.02)});k.screens.at(-1)({});
};
