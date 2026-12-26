/* Hollyland Mars T1000: base station (220 x 170 x 50 mm, 1 unit = 18 mm) and beltpack (100 x 58 x 22 mm, 1 unit = 11 mm). Sizes from PDF p. 22; positions measured from the drawings on PDF p. 11 (0.70 and 0.42 mm per pixel at 508 dpi); print, colors and the height of the battery plates from product photos. */
function t1Kit(k,U){const H=HL(k,U),T=k.T;H.C=(c,r=.55)=>k.mat(c,{roughness:r});H.lam=c=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear()});H.flat=c=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false});H.hole=(p,x,y,r=2)=>{H.put(p,H.ring(r,r*.72,.3,H.C('#0c0d0f')),x,y,0);H.put(p,H.cyl(r*.72,.12,'#000000',{seg:6}),x,y,0)};
 H.tri=(p,x,y,r,a,c='#d6dadd')=>{const q=H.plate(H.ccw([90,210,330].map(d=>[r*Math.cos((d+a)*Math.PI/180),r*Math.sin((d+a)*Math.PI/180)])),.34,H.flat(c),.01);return H.put(p,q,x,y,0)};
 H.keys=(f,L,r)=>{for(const [id,x,y] of L){const g=H.group(f,x,y);g.add(H.ring(r+.45,r,.35,H.C('#08090a')));g.add(H.lathe([[0,1.5],[r*.8,1.4],[r,1],[r,0]],H.C('#1c1f22',.7),32));k.part(id,g,{zoom:4.5,n:[0,0,1],press:1})}};return H}
function buildT1Base(k){const H=t1Kit(k,1/18),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),S=.7,X=x=>(x-608)*S,Y=y=>(838-y)*S,Zp=y=>(y-540.5)*S,W=110,D=77.5,hh=25,C=H.C,ink='#d6dadd';
 const rr=H.rr(2*W,2*hh,4);
 {const g=H.group(root);g.add(H.loft([[-D,H.inset(rr,.6)],[-D+.6,rr],[D-.8,rr],[D,H.inset(rr,.8)]],H.lam('#2b2e32'))[0]);k.part('case',g,{zoom:26,n:[0,.8,.6],at:[m(60),m(hh),0]})}
 for(const x of [-88,88])for(const z of [-60,60])H.put(H.face(root,'bottom',x,-hh,z),H.cyl(7,1.6,C('#101113',.9)),0,0,0);
 const t=H.face(root,'top',0,hh,0);for(const x of [490,726])for(const z of [436,635])H.hole(t,X(x),-Zp(z),2.4);
 /* two NP-F plates on the top */
 {const g=H.group(t);for(const [cx,n] of [[508,0],[575,1]]){const q=H.group(g,X(cx),-Zp(545.5));q.add(H.box(46,96,4,1.2,C('#15171a'),.3));for(const s of [-1,1]){H.put(q,H.box(3,96,12,1,C('#15171a'),.3),s*21.5,0,0);for(const y of [34,-4])H.put(q,H.box(3.2,6,2.2,.4,C('#15171a'),.2),s*18.6,y,9.6)}
   H.put(q,H.box(46,14,12,1,C('#15171a'),.3),0,-41,0);H.put(q,H.box(38,3.6,1,.3,C('#050607'),.1),0,-32.4,4);for(const x of [-14,14]){const p=H.cyl(.95,7,H.gold());p.rotation.x=-Pi/2;H.put(q,p,x,-34,8)}
   H.put(q,H.plate(H.ccw([[-5,33],[-5,38],[-2.6,38],[-2.6,42],[2.6,42],[2.6,38],[5,38],[5,33],[2.6,33],[2.6,20],[-2.6,20],[-2.6,33]]),.2,C('#08090a'),.03),0,0,4);H.put(q,H.box(21,8,5,1,C('#1b1e21'),.4),0,51.4,2);for(const x of [-13,13])for(const y of [8,-18])H.hole(q,x,y,1.8)}k.part('batt',g,{zoom:16,n:[0,1,.2],at:[m(X(541)),m(hh+8),m(0)]})}
 /* front */
 const F0=H.face(root,'left',0,0,D-.1),bz=k.ext((()=>{const s=k.shape(H.rr(2*W-2.4,2*hh-2.4,3.4).map(([a,b])=>[m(a),m(b)]));s.holes.push(new T.Path(H.rr(213,43,2.4).map(([a,b])=>new T.Vector2(m(a),m(b)))));return s})(),m(2.4),C('#141619'),m(.4));F0.add(bz);H.put(F0,H.box(213.6,43.6,1,2.4,C('#101214'),.1),0,0,0);
 const f=H.group(F0,0,0,1),tx=(s,x,y,h=2.5)=>H.put(f,H.text(s,h,ink,{w:600}),x,y,.32);
 {const g=H.group(f,X(482),Y(838));g.add(H.ring(9.6,8.4,1.2,C('#0b0c0e')));g.add(H.lathe([[0,.9],[5.6,1],[8.4,2.2],[8.6,1.6],[8.6,0]],k.mat('#2a2e32',{metalness:.5,roughness:.3}),40));const o=H.flat('#eef3f8');{const a=k.mesh(new T.TorusGeometry(m(3.9),m(.4),8,40,Pi*1.66),o);a.rotation.z=Pi*.5+Pi*.17;H.put(g,a,0,0,1.5)}H.put(g,H.box(.9,4,.5,.3,o,.05),0,3.1,1.2);k.part('power',g,{zoom:6,n:[0,0,1],press:1})}tx('ON/OFF',X(482),Y(857));
 {const g=H.group(f,X(551),Y(838.5));g.add(H.box(51.6,38.4,.4,1.6,'#030404',.1));H.put(g,k.screen(m(48.6),m(36.4),640,(c,w,h,s)=>T1Screen.draw('base')(c,w,h,s?.base||T1Screen.base0())),0,0,.46);k.part('lcd',g,{zoom:8,n:[0,0,1]})}
 H.keys(f,[['up',X(608.5),Y(823)],['menu',X(608.5),Y(838.5)],['down',X(608.5),Y(854)]],3.9);H.tri(f,X(621.5),Y(823.5),1.7,0);H.put(f,H.box(2.5,2.5,.34,.1,H.flat(ink),.01),X(621.5),Y(838.5),0);H.tri(f,X(621.5),Y(853.5),1.7,180);
 {const g=H.group(f,X(657),Y(841));g.add(H.ring(6.2,5.2,.8,C('#08090a')));g.add(H.lathe([[0,1.8],[4.7,1.7],[5.2,1.2],[5.2,0]],C('#1b1e21')));const a=H.ring(3.5,2.7,.12,H.flat('#8f979c'));H.put(g,a,0,0,1.75);k.extra('kill',H.put(g,H.ring(3.6,2.6,.3,H.flat('#f0252b')),0,0,1.8));k.part('kill',g,{zoom:5,n:[0,0,1],press:1})}tx('REMOTE MIC KILL',X(657),Y(857),2.2);
 {const g=H.group(f,X(689.5),Y(843));g.add(H.lathe([[1.75,.2],[1.75,1.3],[2.9,1.3],[3.3,.8],[3.3,0]],k.mat('#3a3f43',{metalness:.5,roughness:.4})));g.add(H.cyl(1.75,.1,'#000000'));k.part('headset',g,{zoom:4.5,n:[0,0,1]})}tx('HEADSET',X(689.5),Y(857),2.2);
 {const g=H.group(f,X(730),Y(838));g.add(H.lathe([[0,1.5],[10.4,1.5],[10.6,.6],[10.6,0]],C('#0c0d0f')));g.add(H.lathe([[0,12],[6.8,11.9],[7.5,11.2],[8.3,2],[8.3,1.5]],k.mat('#202327',{metalness:.35,roughness:.4}),44));for(let i=0;i<36;i++){const a=i/36*2*Pi,b=H.box(.5,.7,8.4,.15,C('#181a1d'),.08);b.rotation.z=a;H.put(g,b,8*Math.cos(a),8*Math.sin(a),2)}H.put(g,H.box(1,3.2,.2,.3,H.flat(ink),.04),4.4,4.4,11.85).rotation.z=-Pi/4;k.part('vol',g,{zoom:6,n:[0,0,1]})}
 for(let i=0;i<17;i++){const a=(-215+i/16*250)*-Pi/180,l=.8+i*.13,b=H.box(l+.7,1,.32,.1,H.flat(ink),.01),q=(-125+0)*0;const an=(215-i/16*250)*Pi/180;b.rotation.z=an;H.put(f,b,X(730)+13.4*Math.cos(an),Y(838)+13.4*Math.sin(an),0);void a;void q}tx('−',X(730)-15.5,Y(857.5),3);tx('+',X(730)+15.2,Y(857.5),3);tx('VOLUME',X(730),Y(861.5),2.2);
 /* left side: power and 4-wire. local x = z */
 const l=H.face(root,'front',-W,0,0);H.put(l,H.box(118,11.5,.7,.6,C('#1b1e21'),.15),(Zp(640)+Zp(480))/2+0,0,0);for(const z of [434,633])for(const y of [-10,10])H.hole(l,Zp(z),y,2.5);
 const pl=(id,z,fn)=>{const g=H.group(l,Zp(z),0);g.add(H.box(30.5,33,2.2,2.4,C('#121416'),.4));for(const s of [-1,1])H.put(g,H.hexScrew(2),s*11.4,s*-12.2,2.2);fn(H.group(g,0,0,2.2));k.part(id,g,{zoom:8,n:[-1,0,0]})};
 pl('dc',457.5,g=>{g.add(H.ring(11,8.4,2,C('#17191b',.4)));g.add(H.cyl(8.4,.1,'#08090a'));for(const [a,b] of [[-4.4,2],[-2.4,-4],[2.4,-4],[4.4,2]])H.put(g,H.lathe([[0,5],[.8,4.8],[1.1,4.2],[1.1,0]],H.gold(),16),a,b,.1)});
 pl('w4',502,g=>{g.add(H.ring(11,9.6,2,C('#17191b',.4)));g.add(H.cyl(9.6,.1,'#0c0d0f'));const q=H.group(g);q.rotation.z=-Pi/2;q.add(H.plate(H.ccw([[-5.9,-5],[5.9,-5],[5.9,3],[3.2,3],[3.2,4.6],[-3.2,4.6],[-3.2,3],[-5.9,3]]),.3,'#000000',.05));for(let i=0;i<8;i++)H.put(q,k.box(m(.45),m(2.4),m(.15),H.gold()),(i-3.5)*1.05,-3.4,.45)});
 /* right side: USB. local x = -z */
 const r=H.face(root,'rear',W,0,0);H.put(r,H.box(57,26,.7,2,C('#1b1e21'),.15),-Zp(496),0,0);H.put(r,H.box(74,10,.7,.6,C('#1b1e21'),.15),-Zp(588),0,0);for(const z of [441,632.5])for(const y of [-10,10])H.hole(r,-Zp(z),y,2.5);
 {const g=H.group(r);for(const z of [470,500]){const q=H.group(g,-Zp(z),2.8,.7);q.add(k.frame(m(15.4),m(17.4),m(1),m(.8),m(.5),H.steel()));q.add(H.box(13.9,15.9,.1,.2,'#07080a',.02));for(const y of [4,-4]){H.put(q,H.box(12.4,1.9,.7,.2,'#eef0f0',.05),0,y+1,0);H.put(q,H.box(13.6,.9,.9,.1,H.steel(),.05),0,y-3.4,0)}}k.part('usba',g,{zoom:8,n:[1,0,0]})}
 {const g=H.group(r,-Zp(525),-3.9,.7);g.add(H.usbc(9.2,3.5));k.part('usbc',g,{zoom:5,n:[1,0,0]})}
 /* back: antennas */
 const b=H.face(root,'right',0,0,-D);{const g=H.group(b);for(const x of [512,704])H.put(g,H.sma(3.1,9),-X(x),0,0);k.part('antsock',g,{zoom:16,n:[0,0,-1]})}
 {const g=H.group(root);for(const x of [512,704]){const q=H.group(g,X(x),0,-D-3.4),n=H.lathe([[0,0],[4.8,0],[4.8,9],[4,9.8],[0,9.8]],C('#0c0d0e'));n.rotation.y=Pi;q.add(n);const v=H.lathe([[0,-6],[4.6,-5.4],[5.4,-2],[5.4,150],[4.8,152],[0,152]],C('#0c0d0e'));v.rotation.x=-Pi/2;v.position.z=m(-13);q.add(v)}k.part('ant',g,{zoom:36,n:[0,.2,1],at:[m(X(704)),m(80),m(-D-17)]});k.extra('ant',g)}
 return root}
function buildT1Belt(k){const H=t1Kit(k,1/11),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),S=.42,X=x=>(x-1401)*S,Y=y=>(574-y)*S,Z=x=>(x-1595)*-S,C=H.C,ink='#d6dadd',bd=()=>H.lam('#34383d');
 const R=H.frame(root,[0,0,0],[1,0,0],[0,0,-1]),sec=(w,d,r)=>H.ccw(H.rr(2*w,2*d,r,0,0,5)),hb=49.6;
 {const g=H.group(root),r=H.frame(g,[0,0,0],[1,0,0],[0,0,-1]);r.add(H.loft([[-hb,sec(26,8.4,3.4)],[-hb+6,sec(29,11,4.4)],[Y(655),sec(29,11,4.4)],[Y(645),sec(27.3,9.9,4)],[Y(508),sec(27.3,9.9,4)],[Y(503),sec(29,11,4.4)],[Y(470),sec(29,11,4.4)],[hb,sec(26,8.6,3.4)]],bd())[0]);k.part('case',g,{zoom:15,n:[0,0,1],at:[0,m(Y(672)),m(11)]});void R}
 const f=H.face(root,'left',0,0,9.9);H.put(f,H.plate(H.ccw(H.rr(49,57.4,2.6,0,Y(577))),.5,H.lam('#2f3337'),.15),0,0,-.1);const F=H.group(f,0,0,.4);
 for(const x of [1357,1444.5])H.put(F,H.box(1.6,56,.1,.7,C('#0b0c0e'),.02),X(x),Y(583),0);
 for(let i=0;i<8;i++)H.put(F,H.box(2.3,25.4,.1,.5,C('#0b0c0e'),.02),X(1368+i*9.5),Y(619),0);
 {const g=H.group(F,0,Y(533));g.add(H.box(30.4,16.2,.35,1.1,'#030404',.1));H.put(g,k.screen(m(28.8),m(14.4),560,(c,w,h,s)=>T1Screen.draw('belt')(c,w,h,s?.belt||T1Screen.belt0())),0,0,.4);k.part('lcd',g,{zoom:5.5,n:[0,0,1]})}
 H.keys(F,[['up',X(1374),Y(571)],['menu',0,Y(571)],['down',X(1427),Y(571)]],2.4);H.tri(F,X(1374),Y(582),1.05,90);H.put(F,H.box(1.6,1.6,.34,.05,H.flat(ink),.01),0,Y(582),0);H.tri(F,X(1427),Y(582),1.05,-90);
 /* top */
 const t=H.face(root,'top',0,hb,0);{const g=H.group(root);for(const s of [-1,1]){const v=H.lathe([[0,0],[5.5,0],[5.5,7.6],[5.1,8.2],[5,9],[4.1,25.5],[3.2,28],[0,28.8]],C('#0e1012'));v.rotation.x=-Pi/2;H.put(g,v,s*19.6,hb,.8)}k.part('ant',g,{zoom:8,n:[0,.3,1]})}
 {const g=H.group(t,X(1386),-.6);g.add(H.lathe([[0,8],[5,7.9],[5.6,7.3],[5.6,1.2],[5,1],[5,0]],C('#191c1f'),36));for(let i=0;i<16;i++){const a=i/16*2*Pi,b=H.box(.9,1.1,5.6,.3,C('#2b2f33'),.12);b.rotation.z=a;H.put(g,b,5.5*Math.cos(a),5.5*Math.sin(a),1.6)}k.part('vol',g,{zoom:4.5,n:[0,1,.3]})}
 {const g=H.group(t,X(1416),-1.3);g.add(H.lathe([[1.75,.2],[1.75,1.4],[2.7,1.4],[3,1],[3,0]],k.mat('#4b5054',{metalness:.5,roughness:.4})));g.add(H.cyl(1.75,.1,'#000000'));k.part('headset',g,{zoom:4.5,n:[0,1,.2]})}
 /* right side (+x): local x = -z, front on the viewer's left */
 const r=H.face(root,'rear',27.3,0,0),rx=x=>(x-1595)*S;{const g=H.group(r,rx(1593),Y(533));g.add(H.box(9.6,12.2,.2,2.2,C('#07080a'),.03));g.add(H.box(8.2,10.6,1.9,1.8,C('#1f2326',.7),.5));k.part('talk',g,{zoom:5,n:[1,0,0],press:1})}
 {const g=H.group(r,rx(1589),Y(580)),o=H.usbc(9,3.4);o.rotation.z=Pi/2;g.add(o);k.part('usbc',g,{zoom:4.5,n:[1,0,0]})}{const g=H.group(r,rx(1590),Y(626));g.add(H.lathe([[1.75,.1],[1.75,.5],[2.9,.5],[2.9,0]],k.mat('#4b5054',{metalness:.5,roughness:.4})));g.add(H.cyl(1.75,.08,'#000000'));k.part('tally',g,{zoom:4.5,n:[1,0,0]})}
 for(const s of ['front','rear'])H.hole(H.face(root,s,s=='rear'?29:-29,0,0),0,Y(484),2.3);
 /* belt clip */
 {const g=H.group(root),zc=x=>(x-1207)*S,p=[[1151,497],[1162,493],[1170,516],[1173,545],[1171,575],[1176,639],[1180,641],[1180,650],[1171,653],[1165,641],[1161,570],[1164,532]].map(([x,y])=>[zc(x),Y(y)]),q=H.frame(g,[12,0,0],[0,0,1],[0,1,0]);q.add(H.plate(H.ccw(p),24,C('#15171a',.6),.4));H.put(g,H.box(17,13,4.6,.8,C('#15171a',.6),.3),0,Y(531),-14);const c=H.cyl(1.3,25,H.steel());c.rotation.y=Pi/2;H.put(g,c,-12.5,Y(532),zc(1173));k.part('clip',g,{zoom:11,n:[0,0,-1],at:[0,m(Y(570)),m(-18)]})}
 /* bottom */
 {const u=H.face(root,'bottom',0,-hb,0),g=H.group(u,0,0,0);g.add(H.ring(5.4,3.3,.25,H.gold()));g.add(H.thread(3.15));k.part('thread',g,{zoom:5,n:[0,-1,0]});for(const s of [-1,1])H.hole(u,s*20,0,2.2)}
 return root}
