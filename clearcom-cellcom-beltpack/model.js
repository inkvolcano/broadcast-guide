/* CellCom beltpack CEL-BP, 3D model. Sizes in mm, 1 unit = 10 mm.
   Outline, ribs, display, buttons: measured on the straight front photo (manual page 104, 5.4 dots per mm). Rear: page 105. Top: page 102. Bottom: page 106.
   Colours and the belt clip: photo on page 27. Depth: 38 mm (page 193); how it narrows to the bottom is estimated from the photos at an angle. */
function buildCBP(k){
 const S=.1,L=TL(k,S),{T,m,mat,steel,blk,flat,at,turn,rr,shp,circ,cs}=L,Q=.1852,HP=Math.PI/2;
 const ip=(t,x)=>{if(x<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(x<=t[i][0]){const [a,b]=t[i-1],[c,d]=t[i];return b+(d-b)*(x-a)/(c-a)}return t[t.length-1][1]};
 /* half width by height, both in dots of the photo */
 const HW=[[18,176],[20,186],[25,196],[31,203],[37,208],[44,213],[51,217],[58,221],[65,224],[80,226],[120,229],[150,231],[175,234],[200,235],[225,235],[250,233.5],[275,229.5],[300,226],[325,221],[350,217.5],[375,215.5],[400,214],[450,213.5],[500,214.5],[550,215],[575,211],[600,206],[625,200],[650,192],[675,185],[700,176],[725,166],[750,160],[770,156],[785,150],[790,143],[792,136]],
  ZF=[[18,16.4],[20,17.2],[25,17.8],[60,18.4],[300,18.6],[480,17.6],[620,16],[740,13.8],[785,12.8],[792,11.6]],ZB=[[18,18],[20,18.8],[25,19.2],[400,19.4],[600,18.4],[740,16.2],[785,15.2],[792,14]],
  RB=[[150,189],[200,189],[250,185],[280,177],[320,157],[350,142],[400,107],[450,77],[500,59],[540,50],[570,57],[600,67],[650,78],[700,82],[740,79],[765,78]];
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hw=y=>ip(HW,y)*Q,wy=(x,y)=>{const u=Math.abs(x)/Q;return (400-(y+57*(u/225)**2*clamp((150-y)/85,0,1)-42*(u/150)**2.4*clamp((y-690)/90,0,1)))*Q};
 const zAt=(x,y,back)=>{const u=clamp(Math.abs(x)/hw(y),0,1);return back?-ip(ZB,y)*(1-u**4)**.6:ip(ZF,y)*(1-u**5)**.42},yp=Y=>400-Y/Q;
 const body=()=>mat('#1b2027',{roughness:.7}),dark=()=>mat('#0d0f12',{roughness:.6}),BL='#33498a',root=k.group(null,0,0,0);
 const geo=(pos,idx)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.map(m),3));g.setIndex(idx);g.computeVertexNormals();return g};
 /* ==== case ==== */
 const WIN=[[78,132],[118,118],[160,111],[200,108],[237,107],[275,108],[316,111],[360,118],[400,132],[405,160],[407,195],[405,230],[396,264],[355,277],[300,285],[237,287],[175,285],[122,277],[80,264],[71,230],[69,195],[71,160]].map(([x,y])=>[(x-237.5)*Q,(400-y)*Q]);
 const inP=(p,x,y)=>{let c=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[d,e]=p[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c^=1}return c};
 {const ys=[18,19,20.5,23,27,33,40,48,57,62,62.8,65.6,66.4,72,80,90,100,110,120,130,140];const N=57,p0=(765-150)/N;for(let i=0;i<N;i++)for(const f of [0,.52,.66,.9])ys.push(150+(i+f)*p0);ys.push(765,768,772,776,780,784,787,789.5,791,792);
  const A=64,th=[];for(let i=0;i<=A;i++){const u=i/A;th.push(Math.sin(u*HP*(1-.0)))}
  /* one ring: front from left to right, then rear from right to left */
  const xs=[];for(let i=-A;i<=A;i++)xs.push([Math.sign(i)*th[Math.abs(i)],0]);for(let i=A-1;i>-A;i--)xs.push([Math.sign(i)*th[Math.abs(i)],1]);
  const M=xs.length,pos=[],idx=[];
  ys.forEach((y,r)=>{const seam=y>62.5&&y<66?.55:0,rib=y>=150&&y<765&&((y-150)/p0%1)>.6?.6:0,h=hw(y),zf=ip(ZF,y),zb=ip(ZB,y);xs.forEach(([u,b])=>{const a=Math.abs(u),px=a*h/Q;let d=seam;if(rib&&(b?a>.93:px>ip(RB,y)))d=rib;const e=b?(1-a**4)**.6*zb:(1-a**5)**.42*zf,l=Math.hypot(u*h,e)||1,s=1-d/l;const x=u*h*s;let z=(b?-e:e)*s;if(a>.985)z*=1;pos.push(x,wy(x,y),z)})});
  for(let r=0;r+1<ys.length;r++)for(let i=0;i<M;i++){const j=(i+1)%M,a=r*M+i,b=r*M+j,c=a+M,d=b+M;const cx=(pos[a*3]+pos[b*3])/2,cy=(pos[a*3+1]+pos[c*3+1])/2;if(pos[a*3+2]>5&&[a,b,c,d].some(q=>inP(WIN,pos[q*3],pos[q*3+1])))continue;idx.push(a,c,b,b,c,d)}
  /* top and bottom faces, in rings towards the middle */
  for(const [r,up] of [[0,1],[ys.length-1,0]]){let o=r*M;for(const f of [.8,.55,.3,.08]){const n=pos.length/3;xs.forEach((q,i)=>{const x=pos[(r*M+i)*3]*f,z=pos[(r*M+i)*3+2]*f;pos.push(x,wy(x,ys[r]),z)});for(let i=0;i<M;i++){const j=(i+1)%M,a=o+i,b=o+j,c=n+i,d=n+j;up?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}o=n}const n=pos.length/3;pos.push(0,wy(0,ys[r]),0);for(let i=0;i<M;i++){const j=(i+1)%M;up?idx.push(o+i,o+j,n):idx.push(o+i,n,o+j)}}
  const c=k.mesh(geo(pos,idx),body());root.add(c);
  /* line where the two halves meet */
  for(const s of [-1,1]){const pts=[];for(let y=70;y<=768;y+=12)pts.push(new T.Vector3(m(s*(hw(y)-.28)),m(wy(hw(y),y)),0));const t=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),90,m(.42),6),flat('#050607'));t.castShadow=false;root.add(t)}}
 /* frame round the display */
 const g0=k.group(root,0,0,0),W0=[(110-237.5)*Q,(368-237.5)*Q],H0=[(243-0-400)*-Q,(168-400)*-Q],GZ=15.6;
 {const n=WIN.length,sub=[];for(let i=0;i<n;i++){const [a,b]=WIN[i],[c,d]=WIN[(i+1)%n];for(let j=0;j<4;j++)sub.push([a+(c-a)*j/4,b+(d-b)*j/4])}
  const cy=31.6,zs=(x,y)=>zAt(x,yp(y),0),ring=[sub.map(([x,y])=>[x*1.075,cy+(y-cy)*1.13]).map(([x,y])=>[x,y,zs(x,y)+.03]),sub.map(([x,y])=>[x,y,zs(x,y)+.12]),sub.map(([x,y])=>{const t=Math.max(Math.abs(x)/((W0[1]-W0[0])/2),Math.abs(y-(H0[0]+H0[1])/2)/((H0[1]-H0[0])/2)),X=x/t,Y=(H0[0]+H0[1])/2+(y-(H0[0]+H0[1])/2)/t;return[X,Y,GZ]})];
  const pos=[],idx=[],q=sub.length;ring.forEach(r=>r.forEach(p=>pos.push(...p)));for(let r=0;r<2;r++)for(let i=0;i<q;i++){const j=(i+1)%q,a=r*q+i,b=r*q+j,c=a+q,d=b+q;idx.push(a,b,c,b,d,c)}
  const M=()=>mat('#1b2027',{roughness:.7,side:T.DoubleSide});root.add(k.mesh(geo(pos.slice(0,q*6),idx.slice(0,q*6)),M()));const g=geo(pos,idx.slice(q*6)).toNonIndexed();g.computeVertexNormals();root.add(k.mesh(g,mat('#2b323c',{roughness:.75,side:T.DoubleSide})))}
 const w=W0[1]-W0[0],h=H0[1]-H0[0],cx=(W0[0]+W0[1])/2,cy=(H0[0]+H0[1])/2;at(g0,k.box(m(w+1),m(h+1),m(.4),flat('#1c210c')),cx,cy,GZ-.35);
 const HOME={k:'main',p:1,l:['KATIE','LTCTL','MTRS'],n:'ANGLO'};at(g0,k.screen(m(w-.8),m(h-.6),1024,(c,a,b,s)=>{cbDraw(c,a,b,s.scr===undefined?HOME:s.scr)}),cx,cy,GZ+.02);k.part('lcd',g0,{zoom:9});
 /* ==== buttons ==== */
 const oval=(id,x,y,a,b,dots,n)=>{const X=(x-237.5)*Q,Y=(400-y)*Q,z=zAt(X,y,0),g=k.group(root,m(X),m(Y),m(z-.25));const e=(p,mt)=>{const o=turn(p,mt,48);o.scale.set(1,b/a,1);g.add(o)};e([[a+.7,0],[a+.7,.34],[a+.1,.3]],mat('#07080a'));e([[a,0],[a,1],[a*.94,1.5],[a*.6,1.9],[0,2]],mat(BL,{roughness:.5}));for(const d of dots)at(g,turn([[1.35,0],[1.2,.5],[.6,.8],[0,.85]],mat(BL,{roughness:.5}),20),d,0,1.75);k.part(id,g,{press:1,zoom:8})};
 oval('left',148,315,7.5,3.7,[0]);oval('right',336,315,7.5,3.7,[-2.5,2.5]);oval('enter',242,385,11.5,6,[]);
 /* badge without the maker's mark */
 {const X=(242-237.5)*Q,Y=(400-676)*Q,g=k.group(root,m(X),m(Y),m(zAt(X,676,0)-.2)),o=turn([[10.6,0],[10.6,.5],[10.1,.8],[10,.7]],mat('#07080a'),56),p=turn([[10,.6],[9.6,1.1],[6,1.7],[0,2]],mat('#2450b4',{roughness:.3,envMapIntensity:.5}),56);o.scale.y=p.scale.y=.92;g.add(o);g.add(p)}
 /* ==== top ==== lights, knobs, print. X to the right and Y to the front, seen from above with the front up */
 const TY=y=>wy(y,18),top=k.group(root,0,0,0);top.rotation.order='YXZ';top.rotation.set(-HP,Math.PI,0);
 const onTop=(g,o,x,z,h=.05)=>{const a=Math.atan(2*57*Q*x/(225*Q)**2);at(g,o,x,z,TY(x)+h);o.rotation.y=a;return o},PT=(x,y)=>[(x-772)/6.09,18-(y-122)/6.09];
 const lamp=(g,x,y,w,h,ang,on,off,f)=>{const q=k.group(g,0,0,0),o=k.rbox(m(w),m(h),m(.5),m(.3),mat(off,{roughness:.35}),m(.12)),[X,Z]=PT(x,y);onTop(q,o,X,Z,.12);o.rotation.z=ang;k.screens.push(s=>L.glow(o.material,s.pwr!==0&&f(s)?on:null,off));return q};
 const G='#46e04a',R='#ff2a20',Y='#ffb21e',O='#6b675c';
 const vo=(s,c,n)=>{const v=s.vol?.[c]??5;return n==0?v<10:n==1?v>3&&v<10:v>=10};
 for(const [c,t,v,kx] of [['B',[[593,184,.55],[617,177,.2]],[[597,311,-.45],[626,315,0],[653,311,.4]],625],['A',[[921,178,-.1],[944,184,-.5]],[[886,309,-.4],[916,315,0],[939,310,.4]],920]]){
  const gt=k.group(top,0,0,0);t.forEach(([x,y,a],i)=>lamp(gt,x,y,2.6,2.8,a,i?R:G,O,s=>i?s.talk?.[c]:s.talk?.[c]||s.inc?.[c]));k.part('tl'+c,gt,{zoom:7});
  const gv=k.group(top,0,0,0);v.forEach(([x,y,a],i)=>lamp(gv,x,y,3.6,2,a,[G,Y,R][i],O,s=>vo(s,c,i)));k.part('vl'+c,gv,{zoom:7});
  /* knob: fluted, with a line on top */
  const [X,Z]=PT(kx,245),g=k.group(top,m(X),m(Z),m(TY(X)-1.4)),q=new T.Group,p=Array.from({length:180},(_,i)=>{const a=i/180*6.28318,d=Math.max(0,Math.cos(a*18))**6;return [(9-.42*d)*Math.cos(a),(9-.42*d)*Math.sin(a)]}),km=()=>mat('#1d1c1b',{roughness:.6});g.add(turn([[9.7,0],[9.7,1.9],[9.2,1.9]],flat('#050506'),48));g.add(q);
  q.add(k.put(q,k.ext(shp(p),m(9.2),km(),m(.25)),0,0,m(1.2)));q.add(at(q,turn([[8.7,0],[8.3,.6],[7.6,.85],[0,1]],km(),56),0,0,10.3));at(q,k.rbox(m(1.5),m(6.2),m(.7),m(.6),mat('#121110'),m(.2)),0,4.2,10.9);k.screens.push(s=>{q.rotation.z=-((s.vol?.[c]??5)-5)*.28});k.part('talk'+c,g,{press:1,turn:1,zoom:7})}
 {const g=k.group(top,0,0,0);for(const [i,x] of [[0,759],[1,784]]){const X=(x-772)/6.09,o=k.rbox(m(3),m(7.4),m(4.6),m(.3),mat(O,{roughness:.35}),m(.15));at(g,o,X,14.6,TY(0)-4.45);k.screens.push(s=>L.glow(o.material,s.pwr!==0&&(s.ans||(s.call&&!i))?(i?R:G):null,O))}k.part('anslight',g,{zoom:7})}
 const pr=(t,x,y,h=2.5)=>{const [X,Z]=PT(x,y);onTop(top,k.text(t,{h:m(h*1.27),color:'#b9bdc2',w:500}),X,Z,.12)};pr('Talk B',681,178);pr('Answer',774,185);pr('Talk A',866,178);pr('Vol B',695,309);pr('Vol A',842,309);
 /* ==== bottom ==== */
 {const bt=k.group(root,0,0,0);bt.rotation.x=HP;const e=x=>-wy(x,792),P=(x,y)=>[(x-390)/8.6,12.6-(y-25)/11.6];
  {const g=k.group(bt,0,m(-1),m(e(0)-1.5));g.add(turn([[12.9,-3],[12.9,3.1],[12.3,3.7],[10.8,3.7],[10.3,3],[10.2,-6]],mat(BL,{roughness:.45}),64));const f=k.cyl(m(10.2),m(.3),mat('#27382c',{roughness:.6}));f.position.z=m(-6);g.add(f);
   for(const [x,y] of [[340,157],[437,150],[362,203],[409,195]]){const o=turn([[1.15,0],[1.15,7],[.7,7.9],[0,8]],steel('#d8d2c2'),18);at(g,o,(x-390)/8.6,(157-y)/8.6,-5.8)}
   at(g,k.box(m(5),m(4.6),m(7),dark()),0,7.6,-2.5);at(g,k.box(m(6.4),m(1),m(7.2),steel('#b9b4a8')),0,5,-2.6);k.part('headset',g,{zoom:7})}
  {const x=-20.6,g=k.group(bt,m(x),m(3.4),m(e(x)-.6));g.add(turn([[4.2,-1],[4.2,.7],[3.8,1.1],[2.2,1.1],[2,.6],[1.95,-6]],steel('#97907c'),44));const f=k.cyl(m(1.95),m(.1),flat('#000'));f.position.z=m(-3);g.add(f);g.rotation.y=-.42;k.part('data',g,{zoom:6})}
  {const [x]=P(560,125),g=k.group(bt,m(x),m(3),m(e(x)-.6));g.add(k.ext(shp(rr(0,0,7.6,9.6,.5),[circ(0,-.6,2.8)]),m(1.6),mat('#101113',{roughness:.5}),m(.15)));const f=k.cyl(m(2.8),m(.1),flat('#000'));f.position.set(0,m(-.6),m(-1));g.add(f);at(g,turn([[.75,0],[.75,2.6],[.3,3],[0,3]],steel(),16),0,-.6,-1);g.rotation.y=.42;k.part('charger',g,{zoom:6})}
  for(const [t,x] of [['Data',-20.6],['Chgr',19.6]]){const o=k.text(t,{h:m(3.2),color:'#b9bdc2',w:500});at(bt,o,x,-7,e(x)+.12);o.rotation.y=Math.sign(x)*.46}}
 /* ==== rear ==== positions from the photo on page 105 */
 const back=k.group(root,0,0,0);back.rotation.y=Math.PI;const BP=(x,y)=>[(y-408)/5.34,(x-5)/5.34-72.6],zb=(x,Y)=>-zAt(x,yp(Y),1);
 /* a thin plate that follows the rear: f(x,Y) says what belongs to it */
 const patch=(x0,x1,y0,y1,off,mt,f,n=44)=>{const pos=[],idx=[],q=n+1;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*j/n,[X,Y]=f?f(x,y):[x,y];pos.push(X,Y,zb(X,Y)+off)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*q+i;idx.push(a,a+1,a+q,a+1,a+q+1,a+q)}return k.mesh(geo(pos,idx),mt)};
 const half=(X0,Y0,r,cut,sgn)=>(x,y)=>{const t=sgn>0?Y0-r+(cut-Y0+r)*y:cut+(Y0+r-cut)*y,w=Math.sqrt(Math.max(0,r*r-(t-Y0)**2));return [X0+x*w,t]};
 {const g=k.group(back,0,0,0),plate=()=>mat('#5a6069',{metalness:.3,roughness:.45});g.add(patch(-1,1,0,1,.16,plate(),half(-1.2,-15.1,23.2,-6.4,1)));const t=(s,y,h,c='#d5d9de',x=0)=>at(g,k.text(s,{h:m(h),color:c,w:600}),x,y,zb(0,y)+.3);t('CEL-BP',-11,3);t('CellCom Digital Wireless Beltpack',-14.6,1.9);at(g,k.rbox(m(15),m(4.4),m(.1),m(.4),flat('#cfcdc4'),0),0,-20,zb(0,-20)+.2);k.part('label',g,{zoom:9})}
 {const [x,y]=BP(110,325),g=k.group(back,m(x),m(y),m(zb(x,y)));g.add(turn([[8.2,.1],[7.6,.15],[5,.12],[4.4,.1]],mat('#101318',{roughness:.6}),40));g.add(turn([[4.1,0],[4,.5],[3.2,.8],[0,.9]],mat('#222c44',{roughness:.5}),36));k.part('power',g,{press:1,zoom:7})}
 for(const [a,c] of [[172,284],[178,531],[72,401]]){const [x,y]=BP(a,c);cs(back,x,y,zb(x,y)-.3,2.2)}
 for(const [a,c] of [[697,218],[703,590]]){const [x,y]=BP(a,c);cs(back,x,y,zb(x,y)-.2,1.9)}
 /* battery case, 4 AA cells behind a window */
 {const g=k.group(back,0,0,0),X=[-32.8,30.4],Y0=-6,Y1=55.6,wx=[-16.8,15],wy0=3.8,wy1=19.6,bm=()=>mat('#15191f',{roughness:.65});
  for(const [a,b,c,d] of [[X[0],wx[0],Y0,Y1],[wx[1],X[1],Y0,Y1],[wx[0],wx[1],Y0,wy0],[wx[0],wx[1],wy1,Y1]])g.add(patch(a,b,c,d,.95,bm(),0,14));
  const wall=(p)=>{const pos=[],idx=[];p.forEach(([x,y])=>pos.push(x,y,zb(x,y)-.4,x,y,zb(x,y)+.95));for(let i=0;i+1<p.length;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.add(k.mesh(geo(pos,idx),bm()))},ln=(a,b,c,d)=>Array.from({length:15},(_,i)=>[a+(c-a)*i/14,b+(d-b)*i/14]);
  wall(ln(X[0],Y0,X[1],Y0));wall(ln(X[1],Y0,X[1],Y1));wall(ln(X[1],Y1,X[0],Y1));wall(ln(X[0],Y1,X[0],Y0));
  /* window with raised rim, two cells visible */
  const zw=zb(0,11)+.95;at(g,k.frame(m(wx[1]-wx[0]+3),m(wy1-wy0+3),m(1.6),m(2.4),m(2.4),bm()),(wx[0]+wx[1])/2,(wy0+wy1)/2,zw-1.1);at(g,k.box(m(31),m(15.4),m(.3),flat('#08090a')),-.9,11.7,zw-7.5);
  for(const y of [7.4]){}for(const [x,c] of [[-8.6,'#8d9196'],[6.8,'#8d9196']]){const o=k.cyl(m(7),m(15.4),mat(c,{metalness:.4,roughness:.4}));o.rotation.x=-HP;at(g,o,x,4,zw-7.2)}
  g.add(patch(-1,1,0,1,1.1,mat('#5a6069',{metalness:.3,roughness:.45}),half(-1.2,38.6,24.2,23.4,0)));
  for(let i=0;i<7;i++){const o=k.box(m([22,30,33,27,31,30,20][i]),m(.35),m(.04),flat('#8f959c'));o.castShadow=false;at(g,o,-1.2,45.5-i*2.6,zb(0,45.5-i*2.6)+1.25)}
  /* side catches */
  for(const s of [-1,1]){const p=[];for(let i=0;i<=24;i++){const u=i/12-1;p.push([s*(39+3.6*(1-u*u)),23+u*9.6])}p.push([s*36,32.6],[s*36,13.4]);const o=k.ext(shp(p),m(9),dark(),m(.5));at(g,o,0,0,zb(36,23)-6)}
  k.part('battery',g,{zoom:10})}
 {const [x,y]=BP(708,395);at(back,turn([[2.3,0],[2.3,.5],[1.3,.5],[1.2,-.6]],steel('#d1a748'),24),x,y,zb(x,y));at(back,k.cyl(m(1.2),m(.05),flat('#000')),x,y,zb(x,y)+.05)}
 /* belt clip */
 {const g=k.group(back,0,0,0),z=zb(0,58)+.2,cm=()=>mat('#0c0e11',{roughness:.45});at(g,k.ext(shp(rr(0,58.5,42,15,3)),m(2.2),cm(),m(.4)),0,0,z);for(const x of [-17,-12,12,17])at(g,k.rbox(m(2),m(6),m(7),m(1),cm(),m(.3)),x,64,z+4.6);
  const pin=k.cyl(m(.9),m(38),steel('#c9b27a'));pin.rotation.y=HP;at(g,pin,-19,64.5,z+6.2);for(const x of [-9,9]){for(let i=0;i<4;i++){const o=k.mesh(new T.TorusGeometry(m(1.7),m(.38),8,20),steel('#c9a45e'));o.rotation.y=HP;at(g,o,x+i*.8*Math.sign(-x)*-1,64.5,z+6.2)}}
  const wire=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-9,65,7.6],[-9,72,9.6],[-7,75,10.6],[7,75,10.6],[9,72,9.6],[9,65,7.6]].map(([a,b,c])=>new T.Vector3(m(a),m(b),m(z+c))),false,'catmullrom',.1),50,m(.42),8),steel('#c9a45e'));g.add(wire);
  const arm=new T.Group;arm.add(k.ext(shp(rr(0,-22,40,48,5)),m(2.2),cm(),m(.6)));at(arm,k.rbox(m(38),m(3),m(3),m(1.2),cm(),m(.5)),0,-44,-.6);at(g,arm,0,62,z+7);arm.rotation.x=.07;const th=new T.Group;th.add(k.ext(shp(rr(0,10,48,22,5)),m(2.2),cm(),m(.6)));at(g,th,0,63,z+7);th.rotation.x=.42;
  k.part('clip',g,{zoom:11});k.extra('clip',g)}
}
