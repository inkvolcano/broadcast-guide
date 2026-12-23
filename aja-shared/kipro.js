// Case shared by the half-rack Ki Pro recorders (Ultra 12G and GO2): housing, screen block, buttons on the right, back panel, underside and handle.
// Real size 219.4 x 84.1 x 268.9 mm (width, height, depth over knob and BNCs), plus the side handle and 7.1 mm feet. Read from the dimension drawings in both manuals.
// X from the left, Y from the bottom, D = depth behind the side parts of the front. s = scene units per millimetre.
// o: rear = vent rows, under = small holes [x,D], plate = label on the underside [width, height, x, D],
// pocket = outline of a recess in the left side part
function KiPro(k,o){
 const s=.0433,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI2}=P,T=k.T,u=P.u,W=219.4,H=84.1,part=(id,g,o={})=>k.part(id,g,{zoom:5,...o});
 const skin=P.paint('#1e1e1f'),skin2=P.paint('#19191a'),rub=P.dk('#161718',.8);
 const root=k.group(null,u(-W/2),u(-H/2),u(112)); // inside root: x = X, y = Y, z = -D
 // ---- case
 const out=(y0,x0=0,x1=W)=>P.rr(x1-x0,H-y0,1.4,(x0+x1)/2,(H+y0)/2);
 const at=(o,x,y,D)=>put(root,o,x,y,-D);
 // outline with the two air intakes cut out of the bottom edge
 const notch=[[1.2,0],[3.6,0],[5,2],[7,5.2],[8,5.8],[44,5.8],[46,4],[46.4,1.4],[173,1.4],[173.4,4],[175.4,5.8],[211.4,5.8],[212.4,5.2],[214.4,2],[215.8,0],[218.2,0],[219,.3],[W,1.2],[W,H-1.4],[219,H-.4],[W-1.4,H],[1.4,H],[.4,H-.4],[0,H-1.4],[0,1.2],[.4,.3]];
 at(o.pocket?P.holed(notch,[o.pocket],9.2,skin,1.1):pl(notch,9.2,skin,1.1),0,0,9.2);                        // front bezel, side parts
 at(pl(notch.map(([x,y])=>[Math.min(W-.8,Math.max(.8,x)),Math.min(H-.8,y)]),1,HOLE),0,0,9.9); // shadow gap
 at(pl(notch,18,skin),0,0,27.7);
 at(P.holed(out(0),[],208.2,skin,0),0,0,235.9);
 // sloping intake floors with their round holes
 const tilt=(x0,x1,D0,y0,D1,y1,rows)=>{const L=Math.hypot(D1-D0,y0-y1),g=k.group(root,u((x0+x1)/2),u((y0+y1)/2),u(-(D0+D1)/2));g.rotation.x=Math.PI/2-Math.atan2(y0-y1,D1-D0);put(g,bx(x1-x0,L,.8,skin2),0,0,-.5);const h=[];for(const [D,xs] of rows)xs.forEach(x=>h.push([x-(x0+x1)/2,((D0+D1)/2-D)]));put(g,P.holes(h,2),0,0,.05);return g};
 const seq=(a,n)=>Array.from({length:n},(_,i)=>a+i*5.705),rowD=[3.5,8.2,12.9,17.6,22.3]; // hole rows, depth behind the front
 const side=v=>rowD.map((D,i)=>[D,seq(i%2?13+v:10.2+v,6)]);
 part('intake',tilt(5.5,45,.8,4.6,27,.2,side(0)),{zoom:7});part('intake',tilt(174.4,213.9,.8,4.6,27,.2,side(167.8+2.7)),{zoom:7});
 part('intake',tilt(48,171.4,-10,1.2,27,-.02,rowD.map((D,i)=>[D,i%2?seq(49.8,22):seq(52.6,21)])),{zoom:7});
 // ---- screen block, stands 12.9 mm proud
 const lv=(x0,x1,y0,y1,r,D)=>P.rr(x1-x0,y1-y0,r,(x0+x1)/2,(y0+y1)/2).map(p=>[...p,-D]);
 root.add(P.skin([lv(45.3,174.1,.9,84.05,1.4,9),lv(46.3,173.1,1.4,83.4,1.6,-10.2)],skin));
 // air slots where the block meets the side parts
 for(const y of [73.4,67.1,60.8,54.5,48.2,41.9,35.6,29.3,23,16.7,10.6])for(const q of [-1,1]){const X=q<0?45.75:173.65,g=k.group(root,u(X),u(y),u(3));g.rotation.y=q*Math.PI/2+q*.045;part('slots',put(g,rb(6.4,4.9,.35,.7,HOLE),0,0,-.05),{zoom:6});at(rb(2.6,4.9,.25,1.3,HOLE),q<0?45.9:173.5,y,-.02)}
 // ---- front controls
 const F=k.face(root,'left',0,0,0),B=k.face(root,'left',0,0,u(10.7)),fp=(id,g,x,y,z=0,o)=>part(id,put(F,g,x,y,z),o),bp=(id,g,x,y,o)=>part(id,put(B,g,x,y,0),o),lab=(f,t,x,y,h,o)=>put(f,P.text(t,h,o),x,y,.1);
 const wh=n=>L=>L[n]?['#f3f3ea','#17181a']:null;
 for(const [id,t,x,y] of [['disp','DISP',186.4,69.4],['status','STATUS',202.4,69.4],['config','CONFIG',186.4,56.9],['media','MEDIA',202.4,56.9]])fp(id,P.key(11.3,7,{t,h:1.75,d:1.6,lit:wh(id)}),x,y,0,{press:1,zoom:4.2});
 {const g=new T.Group,m=P.dk('#1b1c1d',.8);g.add(cy(8.1,.7,P.dk('#0e0f10',0.65)));put(g,cy(7,13.6,m,{top:6.6}),0,0,.7);for(let i=0;i<6;i++){const a=(i+.5)*Math.PI/3,p=[];for(let j=0;j<=8;j++){const t=a-.375+j*.09375;p.push([Math.cos(t)*7.55,Math.sin(t)*7.55])}for(let j=8;j>=0;j--){const t=a-.375+j*.09375;p.push([Math.cos(t)*6.4,Math.sin(t)*6.4])}put(g,pl(p,13.1,m,.25),0,0,.9)}put(g,rg(6.9,5.6,.7,m),0,0,13.9);put(g,cy(5.5,.8,P.dk('#242527',.75),{top:5.2}),0,0,14.3);fp('knob',g,194.4,37.9,0,{turn:1,zoom:4.2})}
 {const g=new T.Group;g.add(cy(5.3,.5,P.dk('#0a0b0c',0.65)));const c=cy(4.2,1.1,k.mat('#4a4c44').clone());g.add(c);const f=P.flat(cy(3.95,1.13,P.ink('#fdf9c8')));g.add(f);const h=P.flat(rg(4.25,3.85,1.14,P.ink('#c6ff12')));g.add(h);const sy=P.sym('power','#20210f');put(g,sy,0,-.1,1.2);P.lit.push(L=>{f.material.color.set(L.power?'#fdf9c8':'#55574c').convertSRGBToLinear();h.material.color.set(L.power?'#c6ff12':'#3c3e36').convertSRGBToLinear()});fp('power',g,182.4,15.4,0,{press:1,zoom:4})}
 {const g=new T.Group;g.add(rg(3.9,3.1,.9,P.dk('#0d0e0f',0.65)));put(g,rg(3.2,1.9,.6,P.dk('#2a2b2d',.5)));g.add(cy(1.9,.08,HOLE));fp('phones',g,194.4,14.8,0,{zoom:4});put(F,P.sym('phones','#ffffff'),194.4,21.2,.08)}
 {const g=new T.Group,m=P.dk('#17181a',.6);g.add(cy(5.4,.5,P.dk('#0a0b0c',0.65)));put(g,cy(4.6,1.5,m,{top:4.1}),0,0,.5);for(let i=0;i<30;i++){const a=i/30*Math.PI*2,q=bx(.45,.5,1.3,m);q.rotation.z=a;put(g,q,Math.cos(a)*4.55,Math.sin(a)*4.55,1.1)}const b=bx(.9,3.6,.08,P.ink('#ffffff'));P.flat(b);b.rotation.z=2;put(g,b,-2.2,-1,2.05);fp('vol',g,206.4,14.9,0,{turn:1,zoom:4});
  const p=[];for(let i=0;i<=14;i++){const a=2.55-i/14*1.55;p.push([Math.cos(a)*7.5,Math.sin(a)*7.5])}for(let i=14;i>=0;i--){const a=2.55-i/14*1.55;p.push([Math.cos(a)*(7.5-1.5*i/14),Math.sin(a)*(7.5-1.5*i/14)])}const c=k.mesh(new T.ShapeGeometry(k.shape(p.map(q=>q.map(u)))),P.ink('#ffffff'));P.flat(c);c.material.side=T.DoubleSide;put(F,c,206.4,14.9,.08)}
 // ---- top vent: 25 rows of holes
 {const t=k.face(root,'top',0,u(H),0),h=[];for(let r=0;r<25;r++){const n=r%2?38:37;for(let i=0;i<n;i++)h.push([(r%2?13.4:16)+i*5.203,188.6+r*1.504])}part('topvent',put(t,P.holes(h,.9),0,0,.04),{zoom:8});for(const [w,x,y] of [[W-2,W/2,234.9]])put(t,bx(w,.12,.03,HOLE),x,y,0)}
 // ---- back. X runs left to right as you look at the back
 const R=k.face(root,'right',u(W),0,u(-235.9)),con=(id,g,x,y,o)=>part(id,put(R,g,x,y,0),{zoom:4.4,...o}),tag=(t,x,y,h=1.5)=>lab(R,t,x,y,h);
 put(R,bx(W-1.5,H-1,.05,skin2),W/2,H/2,.02);{const h=[];for(const r of o.rear)for(let i=1;i<r.length;i+=2)for(let j=0;j<r[i+1];j++)h.push([r[i]+j*3.002,r[0]]);const g=P.holes(h,.92);put(R,g,0,0,.06);part('rearvent',g,{zoom:8})}
 const scr=[[9.3,77.1],[110.5,77.1],[211.4,77.1],[9.3,7.9],[211.4,7.9]],inner=[[5.6,1.5],[5.6,4.9],[9.6,4.9],[11.8,6.2],[12.2,8],[11.6,9.8],[9.6,10.7],[5.6,10.7],[5.6,75.5],[7,74.2],[9.6,74.2],[11.7,75.4],[12.2,79.1],[107.4,79.1],[107.6,76.6],[108.8,74.8],[110.5,74.2],[112.2,74.8],[113.4,76.6],[113.6,79.1],[208.4,79.1],[208.8,75.4],[211,74.2],[213.4,74.2],[214.9,75.5],[214.9,10.7],[211,10.7],[209,9.8],[208.4,8],[208.8,6.2],[211,4.9],[214.9,4.9],[214.9,1.5]].reverse();
 put(R,P.holed(P.rr(W,H,1.4,W/2,H/2),[inner],1.4,skin,.25),0,0,0);for(const [a,b,c] of [[2.9,81.7,-.785],[W-2.9,81.7,.785]]){const l=bx(.2,7,.05,HOLE);l.rotation.z=-c;put(R,l,a,b,1.42)}for(const [x,y] of scr)put(R,P.screw(2.9,1.7),x,y,1.4);
 for(const y of [58.8,26.8]){con('dc',P.xlrm([[-.7,4.4],[3.1,1.8],[3.7,-2],[-.1,-4.6]],[-5.9,5.7],[[9.9,9.8],[-9.9,-10]]),196.3,y);tag('12V - 18V',196.2,y+12.5)}
 // ---- underneath
 {const b=k.face(root,'bottom',0,0,0),y=D=>D; // on this face up runs towards the front, so y = -D
  for(const [x,D] of [[54.7,54.85],[164.7,54.85],[26.9,203.35],[192.5,203.35]])part('feet',put(b,P.foot(9.53,7.14),x,-D,0),{zoom:7});
  for(const x of [10.7,76.6,142.5,208.5])put(b,P.screw(2.9,.4),x,-33.2,0);for(const [x,D] of o.under){put(b,rg(2.7,1.5,.15,skin2),x,-D,0);put(b,cy(1.5,.1,HOLE),x,-D,0)}
  put(b,P.holed(P.rr(o.plate[0]+.6,o.plate[1]+.6,1.2,o.plate[2],-o.plate[3]),[P.rr(o.plate[0],o.plate[1],1,o.plate[2],-o.plate[3])],.08,HOLE),0,0,0);put(b,bx(W-3,.6,.05,HOLE),W/2,-27.5,.02)}
 // ---- side handle, on the right as you face the front. z on this face points away from the case, x = D
 {const g=k.face(root,'rear',u(W),0,0),h=new T.Group;g.add(h);
  // clamps: outline in [D,Y]; mirrored for the back one
  const sh=[[24.2,47.5],[25.3,50.6],[28.6,52.2],[66,53.4],[67.4,52.6],[67.9,50.8],[67.9,23.7],[67.4,21.9],[66,21.1],[28.6,22.3],[25.3,24],[24.2,27]],cp=(n)=>{const a=[[26,47.4],[26.9,49.5],[29,50.5],[65.6,51.4],[65.6,23.1],[29,24],[26.9,25],[26,27.1]];return a.map(([D,y])=>[n?46+(D-46)*n:D,n?37.25+(y-37.25)*n:y])};
  const mk=f=>{const q=a=>a.map(([D,y])=>[f?248.8-D:D,y]);const z=(a,h)=>q(a).map(p=>[...p,h]);const fix=a=>{let S=0;a.forEach((p,i)=>{const n=a[(i+1)%a.length];S+=p[0]*n[1]-n[0]*p[1]});return S<0?a.slice().reverse():a};h.add(pl(fix(q(sh)),.6,rub,.15));h.add(P.skin([fix(z(cp(),.5)),fix(z(cp(.97),7.2)),fix(z(cp(.92),8.76))],rub))};mk(0);mk(1);
  put(h,rb(119.4,19.8,3.6,1.2,rub,.5),124.4,37.3,2.7);for(let i=0;i<8;i++)put(h,bx(119,.55,.12,P.dk('#070808',0.65)),124.4,31.2+i*1.75,6.28);
  part('handle',h,{zoom:10,at:[u(124),u(37.3),u(6)]});k.extra('handle',h)}
 P.backlight(root);
 return {P,s,u,W,H,root,at,F,B,R,part,fp,bp,lab,con,tag,wh,skin,skin2,rub}}
