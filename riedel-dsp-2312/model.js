/* DSP-2312 in millimeters, 1 unit = 40 mm (S). Official size 262 x 84 x 179 mm. z runs from the front edge (0) to the rear (-179).
   Side outline from the photos of the air filter (manual p. 32), top from figure 28 and rear from figure 29, both corrected for the angle of the photo, underside from figure 41. */
window.DSP23_BUILD=k=>{
 const M=RIEDEL_23(k),{R}=M,{T,S,b,L,put,body,glow,blk,steel,gold,rb,cyl,ring,text,flat,lathe,ext,poly,rrs}=R,root=new T.Group,W=262,FT=4;root.position.y=-42*S;k.scene.add(root);
 const top=k.mat('#232a35',{roughness:.62,metalness:.15,envMapIntensity:.3}),shell=k.mat('#212a34',{roughness:.62,metalness:.15,envMapIntensity:.3}),panel=glow('#2a2e3a','#2b2f3b'),strip=k.mat('#3b3f50',{roughness:.6,metalness:.1,envMapIntensity:.3}),pol=k.mat('#cfd2d3',{metalness:.7,roughness:.28,envMapIntensity:.8}),w8='#eef1f2';
 /* side outline: [z from the front, height] */
 const nose=[];{const c=[6.500,29.500],r=6.300;for(let i=0;i<=8;i++){const a=(108+i*(228-108)/8)*Math.PI/180;nose.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r])}}
 const cheek=[...nose,[26.8,0],[177,0],[179,3.8],[177.700,15.300],[150,78.500],[147,80]],core=[...nose,[26.800,0],[172.500,0],[172,45],[169.500,47.500],[147.500,66],[147.500,80]];
 const solid=(P,w,x,m)=>{const s=new T.Shape;P.forEach(([z,y],i)=>s[i?'lineTo':'moveTo'](z*S,(y+FT)*S));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:w*S,bevelEnabled:false});g.rotateY(Math.PI/2);const o=k.mesh(g,m);o.position.x=(x-w/2)*S;root.add(o);return o};
 const bd=new T.Group;root.add(bd);bd.add(solid(core,W-24,0,shell));for(const d of [-1,1])bd.add(solid(cheek,12,d*(W/2-6),shell));k.part('body',bd,{zoom:12,at:[-1.6*S*40,46*S,-20*S],n:[0,.9,.4]});
 /* ---- sloped top. v runs up the slope from the front edge ---- */
 const A=Math.atan2(80-35.6,148.4-4.3),LEN=150.8,hold=new T.Group;hold.position.set(0,(35.6+FT)*S,-4.3*S);hold.rotation.x=A;root.add(hold);const f=k.face(null,'top',0,0,0);hold.add(f);
 const F=(x,y)=>{const w=1250+(y-120)*.3615,v=(1/w-.0006954)/6.936e-7;return[(x-753-(y-120)*.0154)/(w/W),v]},V=y=>F(753,y)[1];
 put(f,rb(W-3,LEN-V(520)-3,.6,1.2,top,.2),[0,(LEN+V(520))/2-1.5],0);{const p=[];for(let i=0;i<=20;i++){const x=-129+i*12.9;p.push(new T.Vector3(x*S,(V(537)+(V(500)-V(537))*Math.pow(x/129,2))*S,.5*S))}const g=new T.TubeGeometry(new T.CatmullRomCurve3(p),40,.35*S,5);const s=new T.Shape;s.moveTo(-129*S,V(520)*S);p.forEach(q=>s.lineTo(q.x,q.y));s.lineTo(129*S,V(520)*S);s.closePath();const m=flat(new T.Mesh(new T.ShapeGeometry(s),top));m.position.z=.58*S;f.add(m);f.add(k.mesh(g,blk))}
 put(f,k.box((W-4)*S,.5*S,.1*S,blk),[0,V(316)],.62);
 const Z=.65;put(f,rb(228,V(333)-V(478),.4,.8,strip,.1),[0,(V(333)+V(478))/2],Z-.1);
 const X=(x,y)=>F(x,y)[0],D=[[X(483,404),X(262,398),X(706,398)],[X(1034,404),X(810,398),X(1255,398)]],y0=(V(350)+V(462))/2;
 M.block(f,D,[y0+10.900,y0,y0-10.900],Z+.3,{y:y0,kh:4,bw:62,bh:37});
 k.part('micjack',put(f,(()=>{const g=new T.Group;g.add(lathe([[8,0],[8,.6],[7.500,.9],[6,.9],[5.800,.2]],pol));g.add(flat(cyl(5.800,.12,body('#55585d'))));g.add(ring(4.800,3.500,.5,pol));k.put(g,flat(cyl(3.500,.1,blk)),0,0,.1*S);return g})(),F(271,232),Z),{zoom:3});R.goose(f,F(271,232),Z);text(f,'MIC ON',F(265,294),2.500,{c:w8,z:Z+.1});
 M.lamp(f,'leds',F(261,316),Z,l=>l.mic);M.lamp(f,'leds',F(964,316),Z,l=>l.spk);
 k.part('speaker',put(f,(()=>{const g=new T.Group;g.add(k.rbox(43.5*S,(V(175)-V(303))*S*1,3*S,1.200*S,body('#1b1c20'),.5*S));const n=Math.floor((V(175)-V(303)-3)/1.780);k.put(g,R.grille(1,1,n,i=>i%2?22:23,null,1.78,1.78,.62),0,0,2.95*S);return g})(),F(880,239),Z-.3),{zoom:4});
 M.enc(f,F(1233,233),Z,8,17,12);text(f,'DSP-2312',[F(1245,163)[0],V(163)],3,{c:w8,z:Z+.1});
 [['bank',1060,1054,'fbank',l=>l.shift],['menu',1151,1146,'fmenu',l=>l.menu],['hs',1242,1238,'fhs',l=>l.hs]].forEach(([ic,x,lx,id,on])=>{k.part(id,put(f,(()=>{const g=M.fkey(ic,14.200,6.800);g.scale.z=1.800;return g})(),F(x,290),Z),{zoom:3});M.lamp(f,id,F(lx,316),Z,on)});
 /* ---- side grilles with the air filters ---- */
 for(const d of [-1,1]){const sd=k.face(null,d>0?'rear':'front',d*W/2*S,FT*S,0);root.add(sd);const P=(x,y)=>{const z=(x-118)*.1329,h=(556-y)*.1447;return[d>0?z:-z,h]},g=new T.Group,pl=pts=>{const q=pts.map(p=>P(...p));let a=0;q.forEach((p,i)=>{const n=q[(i+1)%q.length];a+=p[0]*n[1]-n[0]*p[1]});return a<0?q.reverse():q};
  g.add(ext(poly(pl([[142,345],[765,150],[1186,535],[318,532]])),.12,blk,0));const s=poly(pl([[152,346],[763,158],[1172,529],[322,526]]));
  for(const [a,b2,c,e] of [[245,352,395,492],[318,330,490,492],[395,305,588,492],[462,285,683,492],[533,262,778,492],[603,240,873,492],[672,220,968,492],[738,200,1060,492]]){const u=P(a,b2),v=P(c,e),dx=v[0]-u[0],dy=v[1]-u[1],l=Math.hypot(dx,dy),nx=-dy/l*1.700,ny=dx/l*1.700,h=new T.Path;const q=[];for(const [o,t0] of [[u,1],[v,-1]])for(let i=0;i<=6;i++){const t=i/6*Math.PI,cs=Math.cos(t)*t0,sn=Math.sin(t)*t0;q.push([o[0]+nx*cs-dx/l*1.700*sn,o[1]+ny*cs-dy/l*1.700*sn])}q.forEach((p,i)=>h[i?'lineTo':'moveTo'](p[0]*S,p[1]*S));h.closePath();s.holes.push(h)}
  k.put(g,ext(s,.8,shell,.15),0,0,.1*S);k.part('filter',put(sd,g,[0,0],0),{zoom:7,at:[(d>0?1:-1)*85*S,32*S,0]})}
 /* ---- rear ---- */
 const r=k.face(null,'right',0,FT*S,-172*S);root.add(r);const z=1,Q=(x,y)=>[(x-757)/5.57,(700-y)/5.57],rt=(t,x,y,h=2.400,o={})=>text(r,t,Q(x,y),h,{z:z+.05,c:w8,...o});
 put(r,rb(221,43.500,1,1.500,panel,.2),[0,24.200],0);
 /* vents on the slope above the connectors; the ones on the right are open */
 {const h=new T.Group,dz=22,dy=18.500,a=Math.atan2(dy,dz);h.position.set(0,(56.750+FT)*S,-158.500*S);h.rotation.x=-a;root.add(h);const t=k.face(null,'top',0,0,0);h.add(t);const g=new T.Group;for(let i=0;i<31;i++){const x=Q(1305-i*36.600,0)[0],open=i>1&&i<14;k.put(g,flat(k.rbox(3.200*S,21*S,.15*S,1.500*S,open?blk:glow('#1f242e','#20252f'),0)),-x*S,0,.35*S)}k.part('vent',put(t,g,[0,0],0),{zoom:6,n:[0,.4,-1]})}
 for(const x of [215,1298])put(r,R.scw(3),Q(x,463),z);
 k.part('acin',put(r,M.inlet(22.600,28.500),Q(240,585),z),{zoom:3.6});rt('INPUT',270,479);{const t=k.text('100-240 V AC / 50-60 Hz / 1 A',{h:1.800*S,color:w8});t.rotation.z=Math.PI/2;put(r,t,Q(161,580),z+.05);const t2=k.text('10/100/1000',{h:1.500*S,color:w8});t2.rotation.z=Math.PI/2;put(r,t2,Q(313,583),z+.05)}
 k.part('eth1',put(r,R.rj(17.800,13.600,1,R.LED),Q(377,548),z),{zoom:3});rt('ETH 1',371,479);k.part('eth2',put(r,(()=>{const g=new T.Group;g.add(rb(17.800,13.600,2.400,.3,steel,.15));k.put(g,k.rbox(13.500*S,11*S,.8*S,.5*S,body('#26282c'),.2*S),0,0,2.300*S);return g})(),Q(377,622),z),{zoom:3});rt('ETH 2',373,672);
 for(const [id,m,y,t,ty] of [['gpiin',0,541,'GPI-IN',479],['gpiout',1,625,'GPI-OUT',672]]){k.part(id,put(r,(()=>{const g=R.dsub(!!m);g.scale.set(.95,.95,1);return g})(),Q(529,y),z),{zoom:3.2});rt(t,527,ty)}
 for(const [id,x,t,tx] of [['hsa',691,'HEADSET A',686],['hsb',908,'HEADSET B',906]]){k.part(id,put(r,(()=>{const g=R.xlr4();return g})(),Q(x,566),z),{zoom:3.2});put(r,R.scw(2.200),Q(x-50,520),z);put(r,R.scw(2.200),Q(x+48,616),z);rt(t,tx,479)}
 k.part('sd',put(r,M.sd(26),Q(798,675),z),{zoom:3});rt('SDHC',706,673);M.cable(r,Q(892,658),z+.05);
 k.part('mx2',put(r,b.bncs([[0,0]],.95),Q(1037,630),z),{zoom:3});rt('MATRIX 2',1034,550);
 k.part('audioa',put(r,R.rj(17.800,13.600,1,0),Q(1152,556),z),{zoom:3});rt('AUDIO A',1150,479);k.part('mx1',put(r,R.rj(17.800,13.600,0,0),Q(1152,626),z),{zoom:3});rt('MATRIX 1',1147,672);
 put(r,rb(22,34,.4,.4,glow('#22262f','#23272f'),.1),Q(1290,586),z-.2);for(const y of [543,634])k.part('usb',put(r,R.usbA(),Q(1289,y),z),{zoom:3});{const s=R.usbSign();put(r,s,Q(1250,480),z+.05)}
 /* ---- underside. local x is world x ---- */
 const u=k.face(null,'bottom',0,FT*S,0);root.add(u);const P=(x,q)=>[-x,-q];
 for(const [x,q] of [[91,162.500],[-91,162.500],[106.300,41.500],[-106.300,41.500]])put(u,cyl(9.300,FT,blk),P(x,q),0);
 for(const [x0,x1] of [[46,103],[-31,31],[-104.500,-46]]){const x=(x0+x1)/2,w=x1-x0;put(u,flat(k.box(w*S,56*S,.4*S,glow('#262e37','#28313a'))),P(x,85),0);for(let i=0;i<22;i++)put(u,flat(k.box(w*S,1.300*S,.35*S,glow('#38424e','#3a4450'))),P(x,58.300+i*2.550),.4)}
 for(const [x,q] of [[0,75.700],[68.500,100],[-70,100]])k.part('thread',put(u,(()=>{const g=new T.Group;g.add(ring(4.200,3.200,.9,pol));g.add(flat(cyl(3.200,.5,blk)));return g})(),P(x,q),0),{zoom:4});
 for(const [x,q] of [[13.300,165.700],[-26,165.600],[122,166.700],[-122,166.700],[120,122],[-120,122]])put(u,(()=>{const g=new T.Group;g.add(ring(3,2,.2,shell));g.add(flat(cyl(2,.15,blk)));return g})(),P(x,q),0);
};
