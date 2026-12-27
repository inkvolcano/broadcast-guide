/* EVS Dyvi switcher: Control Panel, Control Panel with extensions, and Processing Module.
   Sizes and places: drawings in the Dyvi technical reference manual 2.0.7.2, printed pages 11 to 16 and 25 to 35. All numbers in mm. */
window.DYVIBOX=(k,md)=>{
 const T=k.T,PM=md=='pm',u=PM?.027:md=='cp'?.0195:.0117,root=k.group(null,0,0,0);
 const M=(c,r,mt,e,o={})=>k.mat(c,{roughness:r,metalness:mt,envMapIntensity:e,...o});
 const plate=M('#08090a',.85,0,.05),shell=M('#8d9092',.5,.5,.5),keym=M('#d6d8d8',.42,.03,.35),sock=M('#08090a',.9,0,.05),oled=M('#0b0c12',.3,.05,.22),glass=M('#0c0d11',.22,.05,.3),steel=M('#b9bdc0',.28,.8,.8),black=M('#101214',.5,.15,.25),dark=M('#040405',.9,0,.03),white=M('#e6e7e4',.5,.03,.3),gold=M('#c9a44a',.3,.75,.7);
 const box=(w,h,d,q)=>k.box(w*u,h*u,d*u,q),rbox=(w,h,d,r,q)=>k.rbox(w*u,h*u,d*u,r*u,q),cyl=(r,h,q,o={})=>k.cyl(r*u,h*u,q,{...o,...(o.top!=null?{top:o.top*u}:{})}),ring=(a,b,h,q)=>k.ring(a*u,b*u,h*u,q),put=(f,q,x,y,z=0)=>k.put(f,q,x*u,y*u,z*u),grp=(f,x,y,z=0)=>k.group(f,x*u,y*u,z*u);
 const geo=(v,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(q=>q*u),3));g.computeVertexNormals();return k.mesh(g,m)};
 const text=(f,s,x,y,z,h,o={})=>put(f,k.text(s,{h:h*u,...o}),x,y,z);
 /* a flat field of round or six-sided holes as one shape */
 const holes=(f,pts,r,n,z,m=dark)=>{const v=[];for(const [x,y] of pts)for(let q=0;q<n;q++){const a=(q+.5)/n*Math.PI*2,b=(q+1.5)/n*Math.PI*2;v.push(x,y,z,x+Math.cos(a)*r,y+Math.sin(a)*r,z,x+Math.cos(b)*r,y+Math.sin(b)*r,z)}const o=geo(v,m);f.add(o);return o};
 if(!PM){
  /* the plate lies flat in its own group; the whole panel leans 7 degrees, as in the side drawing */
  const tilt=k.group(root,0,0,0);tilt.rotation.x=Math.atan(42/342);const top=k.face(tilt,'top');
  /* key caps of one group, as one shape: a cap with sloping sides on a dark socket */
  const keys=(f,id,L,w,o={})=>{const v=[],s=[],q=(V,a,b,c,d)=>V.push(...a,...b,...c,...a,...c,...d);for(const [x,y,ww] of L){const W=(ww||w)/2,H=W,t=W*.84,z0=.5,z1=6.2;const p=(a,b,z)=>[x+a,y+b,z];
    q(v,p(-t,-t,z1),p(t,-t,z1),p(t,t,z1),p(-t,t,z1));q(v,p(-W,-H,z0),p(W,-H,z0),p(t,-t,z1),p(-t,-t,z1));q(v,p(W,-H,z0),p(W,H,z0),p(t,t,z1),p(t,-t,z1));q(v,p(W,H,z0),p(-W,H,z0),p(-t,t,z1),p(t,t,z1));q(v,p(-W,H,z0),p(-W,-H,z0),p(-t,-t,z1),p(-t,t,z1));
    const S=W+1.1;q(s,p(-S,-S,.25),p(S,-S,.25),p(S,S,.25),p(-S,S,.25))}
   const g=new T.Group;g.add(geo(v,keym));g.add(geo(s,sock));f.add(g);return k.part(id,g,{press:0,n:[0,0,1],...o})};
  const disp=(f,id,x,y,w,h,o={})=>{const g=new T.Group;g.add(rbox(w+1.6,h+1.6,.35,.6,sock));put(g,rbox(w,h,.5,.4,id[0]=='t'?glass:oled),0,0,.25);return k.part(id,put(f,g,x,y,0),{press:0,...o})};
  const lathe=(pts,m)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(r*u,z*u)),36);g.rotateX(Math.PI/2);return k.mesh(g,m)};
  const knob=(f,id,x,y)=>{const g=new T.Group;g.add(lathe([[0,0],[8.3,0],[8.1,3],[6.6,9],[6.4,9.6],[0,9.6]],black));k.put(g,lathe([[0,0],[5.9,0],[5.7,8],[5.1,8.8],[0,8.8]],steel),0,0,9*u);for(let i=0;i<18;i++){const a=i/18*Math.PI*2,b=box(.7,.9,5.6,black);b.position.set(Math.cos(a)*7.7*u,Math.sin(a)*7.7*u,4*u);g.add(b)}return k.part(id,put(f,g,x,y,0),{zoom:8})};
  /* T-bar: from its foot (y0) to the handle (y1, height hz) */
  const tbar=(f,id,x,y0,y1,hz)=>{const g=new T.Group,dy=y1-y0,dz=hz-8,L=Math.hypot(dy,dz),a=k.put(g,rbox(9,L,2.6,1.6,steel),0,dy/2*u,(dz/2+1)*u);a.rotation.x=Math.atan2(dz,dy);k.put(g,box(11,20,1.4,sock),0,y0*0,0);k.put(g,box(9,12,2.2,steel),0,(dy>0?-3:3)*u,.6*u);
   const h=lathe([[0,-23],[5.2,-23],[5.6,-22],[7.4,-6],[6.6,-5],[6.6,5],[7.4,6],[5.6,22],[5.2,23],[0,23]],steel);h.rotation.y=Math.PI/2;k.put(g,h,0,dy*u,hz*u-7*u);const e=k.put(g,cyl(2.6,.4,dark),-23.1*u,dy*u,(hz-7)*u);e.rotation.y=-Math.PI/2;return k.part(id,put(f,g,x,y0,0),{zoom:9,n:[0,-.4,1]})};
  /* plate with a rounded back edge; b = how much lower the corners of the back are */
  const panel=(id,X,W,D,b,flat)=>{const P=[[X-W/2,-199],[X+W/2,-199]],n=20;for(let i=0;i<=n;i++){const t=1-i/n*2,s=Math.max(0,(Math.abs(t)-flat)/(1-flat));P.push([X+t*W/2,D-199-b*s*s])}
   const g=new T.Group;put(g,k.ext(k.shape(P.map(([x,y])=>[x*u,y*u])),3*u,plate,.01),0,0,-3);
   const w=W-(W>800?41:1),sh=k.ext(k.shape([[-182,-3],[-182,-24],[160,-66],[184-b,-66],[184-b,-3]].map(([x,y])=>[x*u,y*u])),w*u,shell,.01);sh.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));put(g,sh,X-w/2,0,0);
   for(const s of [-1,1]){const q=k.group(g,(X+s*w/2)*u,0,0);q.rotation.set(0,s*Math.PI/2,0);/* cover with two screws on the side */const e=new T.Group;e.add(k.rbox(9*u,30*u,1*u,3*u,M('#6f7274',.5,.5,.4)));k.put(e,cyl(2.4,1.6,steel),0,-21*u,0);k.put(e,cyl(2.4,1.6,steel),0,21*u,0);k.put(q,e,s*21*u,-53*u,.2*u)}
   top.add(g);return k.part(id,g,{press:0,zoom:20})};
  /* ---- main panel, places from the drawing on page 12 ---- */
  const main=X=>{const cx=x=>(x-856.5)*.516+X,cy=y=>(668.5-y)*.5217,cp=md=='cp';panel('case',X,cp?824:786,397,13,.32);
   if(cp)for(const s of [-1,1])put(top,box(.9,383,.3,dark),X+s*392,-7.5,0);
   const C=[136,306,478,648,819,988],K=[];for(const y of [419,511,615,659,712,803,909,960])for(const c of C)for(let i=0;i<4;i++)K.push([cx(c+i*41),cy(y),[419,511,712,803].includes(y)?14.5:16.5]);keys(top,'matrix',K,15,{zoom:15,at:[cx(539)*u,cy(637)*u,6*u]});
   for(const y of [460,563,753,855])for(const c of [198,368,539,710,880,1051])disp(top,'oled',cx(c),cy(y),156*.516,42*.5217,{zoom:12});
   disp(top,'ts1',cx(1397.5),cy(499.5),152,92,{zoom:10});disp(top,'ts2',cx(1351.5),cy(791.5),153,92,{zoom:10});
   for(const y of [429,477,525,573])knob(top,'knobs',cx(1580),cy(y));
   keys(top,'tk1',[...[1168,1199,1230].map(x=>[cx(x),cy(615),12.5]),[cx(1168),cy(657),16],[cx(1230),cy(657),16],...[615,657].flatMap(y=>[0,1,2,3,4,5].map(i=>[cx(1296+i*44.6),cy(y),16]))],16,{zoom:10,at:[cx(1350)*u,cy(636)*u,6*u]});
   keys(top,'tk2',[...[726,770,816,858].map(y=>[cx(1168),cy(y),13.5]),...[909,950].flatMap(y=>[0,1,2,3,4,5].map(i=>[cx(1229+i*44.8),cy(y),16])),...[1518,1549,1580].map(x=>[cx(x),cy(909),12.5]),[cx(1518),cy(950),16],[cx(1580),cy(950),16]],16,{zoom:10,at:[cx(1340)*u,cy(930)*u,6*u]});
   tbar(top,'tbar1',cx(1199.5),cy(520),cy(424),61);tbar(top,'tbar2',cx(1548),cy(770),cy(873),44);
   text(top,'DYVI',X+333,146,.4,11);
   /* air outlet in the back, page 12: 130 mm wide, starting 235 mm from one side */
   const b=k.group(top,(X+91.5)*u,171.4*u,-34*u);b.rotation.x=-Math.PI/2;b.rotation.z=0;const g=new T.Group;for(let i=0;i<20;i++)put(g,box(3,40,.8,dark),-62+i*6.5,0,.2);b.add(g);k.part('vent',g,{zoom:12,n:[0,0,1]})};
  if(md=='cp')main(0);else{
   const total=192*2+786+250+6,L=-total/2,xe=[L+96,L+96+194],xm=L+388+393,xf=total/2-125;main(xm);
   for(const X of xe){panel('exc',X,192,394,8,0);const cy=y=>(668.5-y)*.5217,K=[];for(const y of [419,511,615,659,712,803,909,960])for(const g of [-44.1,44.1])for(let i=0;i<4;i++)K.push([X+g+(i-1.5)*21.2,cy(y),[419,511,712,803].includes(y)?14.5:16.5]);keys(top,'exk',K,15,{zoom:12,at:[X*u,cy(637)*u,6*u]});for(const y of [460,563,753,855])for(const g of [-44.1,44.1])disp(top,'exo',X+g,cy(y),80,22,{zoom:10})}
   /* Multi-Function Module, page 15: the drawing lies on its side */
   const X=y=>xf+(1615-y)*.502,Y=x=>195-(x-157)*.5045;panel('mfc',xf,250,394,10.6,0);
   const K=[];for(const x of [286,384,427,524,567,664])for(const y of [1405,1447,1489,1531,1583,1625,1667,1709])K.push([X(y),Y(x),14.5]);keys(top,'mfk',K,14.5,{zoom:11,at:[X(1557)*u,Y(475)*u,6*u]});
   for(const x of [329.5,470,611])for(const y of [1468.5,1645])disp(top,'mfo',X(y),Y(x),83,22,{zoom:10});
   for(const x of [297,353,412,481,538,596,665,722,780])knob(top,'mfn',X(1758),Y(x));
   for(const x of [354,539,724])disp(top,'mfd',X(1802),Y(x),22,82,{zoom:10});
   keys(top,'mf5',[708,740,772,804,836].map(x=>[X(1557),Y(x),11.5]),11.5,{zoom:9});
   for(const y of [1469,1645])k.part('mfs',put(top,rbox(49,8,.6,.5,white),X(y),Y(698),0),{zoom:9});
   tbar(top,'mft',X(1645),Y(745),Y(860),44);
   {const g=new T.Group;g.add(cyl(24,1.6,black));for(let i=0;i<4;i++){const a=(i+.5)*Math.PI/2;put(g,cyl(1.7,2.2,steel),Math.cos(a)*21.5,Math.sin(a)*21.5,.4)}put(g,lathe([[17,0],[16.5,3],[14,4],[13.6,6.5],[11,7.5],[10.6,10],[8,11],[0,11]],M('#0c0d0f',.85,0,.1)),0,0,1.6);put(g,cyl(6,14,steel),0,0,8);const hd=lathe([[0,0],[12,0],[14.5,2],[14.5,35],[13,37.5],[0,37.5]],black);put(g,hd,0,0,31);for(let i=0;i<30;i++){const a=i/30*Math.PI*2;for(const z of [12,24,36]){const b=box(1.3,1.3,8,M('#2a2d31',.5,.2,.4));b.rotation.z=a;b.position.set(Math.cos(a)*14.6*u,Math.sin(a)*14.6*u,(26+z-4+6)*u);g.add(b)}}k.part('joy',put(top,g,X(1468),Y(780),0),{zoom:9,n:[0,-.5,1]})}
  }
  return{root}}
 /* ================= Processing Module: 444 x 87 x 620 mm ================= */
 const W=444,H=87,D=620,F=grp(root,0,0,D/2),R=k.face(root,'right',0,0,-D/2*u),gray=M('#a3a6a8',.45,.6,.5),lid=M('#2c2f33',.6,.3,.22),face=M('#2b2e33',.6,.3,.3),brk=M('#c3c6c8',.35,.7,.6);
 const c=(q,o={})=>k.part('chassis',q,{press:0,zoom:20,...o});
 c(put(root,box(W,H-1,D-4,lid),0,0,0));
 /* front, page 25 */
 c(put(F,rbox(W,H,4,1,face),0,0,-2));
 {const P=[],r=2.05;for(let j=0;j<17;j++)for(let i=0;i<86;i++){const x=-216+i*5.1+(j%2?2.55:0),y=-37+j*4.65;if(x>217||(x>97&&y<-2)||(x>94&&y<1))continue;P.push([x,y])}k.part('grille',holes(F,P,r,6,2.15),{press:0,n:[0,0,1],at:[-60*u,8*u,2*u],zoom:12})}
 c(put(F,rbox(122,38,.6,3,face),160,-23.5,2));
 for(const s of [-1,1]){const e=new T.Group;const sh=k.shape([[-10,-43.5],[10,-43.5],[10,43.5],[-10,43.5]].map(([x,y])=>[x*u,y*u]));for(const y of [-22,22]){const p=new T.Path;p.absellipse(s*2*u,y*u,5.2*u,3.6*u,0,Math.PI*2);sh.holes.push(p)}put(e,k.ext(sh,3*u,brk,.01),0,0,-3);put(e,rbox(5,84,26,2,brk),-s*7,0,0);c(put(F,e,s*232,0,0))}
 const fx=x=>241-(763-x)*.344,fy=y=>(1001.5-y)*.344;
 [['ssdled',421],['lanled',444],['lanled',467],['onled',490]].forEach(([id,x])=>k.part(id,put(F,rbox(5,2.4,.7,.4,M('#c7cbb4',.35,.05,.5)),fx(x),fy(1020),2.4),{zoom:7}));
 [['pwr',512],['rst',531]].forEach(([id,x])=>{const g=new T.Group;g.add(ring(2.4,1.8,.8,black));g.add(cyl(1.75,1.3,M('#8d2f33',.4,.05,.4)));k.part(id,put(F,g,fx(x),fy(1024),2.4),{zoom:7})});
 const usb=()=>{const g=new T.Group;g.add(k.frame(14.6*u,7.2*u,2*u,.7*u,.4*u,steel));g.add(box(13.4,6,.3,dark));k.put(g,box(11.4,2.2,1.6,M('#2f55c4',.5,.05,.4)),0,1*u,.3*u);return g};
 k.part('usbf',put(F,usb(),fx(627),fy(1030),2.4),{zoom:7});
 /* back, drawing on page 27 */
 const x=q=>(q-941.5)*.2736,y=q=>(345-q)*.2652,add=(id,q,a,b,o={})=>k.part(id,put(R,q,x(a),y(b),o.z||0),{zoom:7,...o});
 c(put(R,box(W,H,2,gray),0,0,-1.6));
 {const P=[];for(let i=0;i<27;i++)for(let j=0;j<11;j++){const a=627+i*13.7,b=217+j*14.6;if(a<650?b<370:a>945?b<335:b<280)P.push([x(a),y(b)])}for(let i=0;i<44;i++){const a=655+i*13.1;if(a<1230)P.push([x(a),y(340)])}for(let i=0;i<4;i++)for(let j=0;j<8;j++)P.push([x(1221+i*14),y(276+j*14.8)]);
  for(const b of [278,354,430])for(let i=0;i<22;i++)P.push([x(1325+i*16),y(b)]);for(const b of [270,346,422])for(let i=0;i<21;i++)P.push([x(225+i*16.6),y(b)]);c(holes(R,P,1.45,12,-.45),{n:[0,0,1],at:[0,0,0]})}
 const hd=()=>{const g=new T.Group;g.add(cyl(3,1,gold,{seg:6}));g.add(ring(2.5,1.7,7,gold));g.add(cyl(1.7,6,dark));k.put(g,cyl(.8,5,white),0,0,2*u);k.put(g,cyl(.35,1,gold),0,0,6.6*u);for(const s of [-1,1])k.put(g,box(1.4,.9,.9,gold),s*2.9*u,0,5*u);return g};
 [232,307,382,459].forEach((b,n)=>{const e=new T.Group;e.add(rbox(374*.2736,50*.2652,.8,.6,brk));for(let i=0;i<3;i++)put(e,box(9,1,.2,dark),41+(i==0?0:0),(i-1)*3,.8);c(put(R,e,x(387),y(b),-.6));
  const rf=new T.Group;rf.add(cyl(3.3,.6,M('#54585c',.5,.4,.3)));rf.add(cyl(1.6,1.4,M('#2a2c2f',.5,.2,.2)));add(n?'refout':'refin',rf,231,b+9,{z:.2});
  [281,325,369,413,457,501].forEach((a,i)=>add(i<2?'sout':'sin',hd(),a,b-10,{z:.2}));[260,304,348,392,436,480].forEach((a,i)=>add(i<2?'sout':'sin',hd(),a,b+12,{z:.2}))});
 const rj=()=>{const g=new T.Group;g.add(rbox(14.6,12,3,.4,steel));k.put(g,k.plate([[-5.2,-4.8],[-5.2,2.4],[-3,2.4],[-3,4.2],[3,4.2],[3,2.4],[5.2,2.4],[5.2,-4.8]].map(([a,b])=>[a*u,b*u]),.3*u,dark,0),0,0,3*u);for(const s of [-1,1])k.put(g,box(2.2,1.2,.4,M('#7d8f4a',.4,.05,.4)),s*5.3*u,4.8*u,3*u);return g};
 for(const a of [694,765])add('usb',usb(),a,309);
 {const g=new T.Group;g.add(k.dsub(18*u,8.4*u,15));add('vga',g,884,300);for(const a of [836,929])put(R,cyl(2.2,3,steel,{seg:6}),x(a),y(300),-.4)}
 add('ipmi',rj(),1025,299);add('lan1',rj(),1097,299);add('lan2',rj(),1166,299);
 for(const a of [1079,1161]){const g=new T.Group;g.add(rbox(21.4,11.6,3,.4,steel));k.put(g,rbox(19.4,9.4,.3,.3,dark),0,0,3*u);k.put(g,box(17,1.4,.6,M('#22262a',.5,.1,.2)),0,0,3.1*u);add('qsfp',g,a,231)}
 for(const s of [0,287]){const g=new T.Group,q=new T.Group;g.add(rbox(274*.2736,150*.2652,1.4,.6,brk));
  const fr=17.5;put(q,cyl(fr,.4,dark),0,0,1.4);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=box(11,7,.5,'#1b1d20');b.position.set(Math.cos(a)*9.5*u,Math.sin(a)*9.5*u,2.1*u);b.rotation.set(.3,0,a);q.add(b)}for(const [a,b] of [[17.5,15.6],[12.6,11],[7.8,6.4]])put(q,ring(a,b,1,M('#3a3d41',.4,.4,.4)),0,0,2.6);put(q,cyl(4,1.4,M('#3a3d41',.4,.4,.4)),0,0,2.6);for(let i=0;i<4;i++){const b=box(34,1.5,1,M('#3a3d41',.4,.4,.4));b.rotation.z=(i+.5)*Math.PI/4;put(q,b,0,0,2.7)}
  put(g,q,x(743)-x(797),y(420)-y(427),0);for(const a of [685,803])put(g,cyl(2.6,1.2,steel),x(a)-x(797),y(367)-y(427),1.4);
  /* pull handle */put(g,rbox(40,3,9,.8,black),x(743)-x(797),y(493)-y(427),1.4);for(const a of [677,811])put(g,rbox(2.6,10,9,.6,black),x(a)-x(797),y(478)-y(427),1.4);
  k.part('psu',put(R,g,x(797+s),y(427),-.4),{zoom:10});
  const m=new T.Group;m.add(rbox(24,28.4,2.4,1,black));k.put(m,k.plate([[-7.6,-9.4],[-7.6,5.8],[-4.4,9.4],[4.4,9.4],[7.6,5.8],[7.6,-9.4]].map(([a,b])=>[a*u,b*u]),.3*u,dark,0),0,0,2.4*u);for(const [a,b] of [[-3.6,-3.6],[3.6,-3.6],[0,3.4]])k.put(m,box(1.6,4,3,steel),a*u,b*u,1.6*u);add('mains',m,862+s,417,{z:1});
  c(put(R,rbox(3.6,16,5,.8,M('#1f9fb8',.45,.05,.4)),x(900+s),y(430),1));add('psuled',(()=>{const e=new T.Group;e.add(ring(2.7,2,.8,black));e.add(cyl(2,1.4,M('#3fae3a',.3,.05,.6)));return e})(),911+s,489,{z:1})}
 const strip=b=>c(put(R,rbox(376*.2736,50*.2652,.8,.6,brk),x(1490),y(b),-.6));[240,316,391,467].forEach(strip);
 [1366,1451,1536,1618].forEach((a,i)=>{const g=new T.Group;g.add(rbox(17,6.6,2.4,1,steel));k.put(g,k.plate([[-7,-2.2],[-7,2.2],[7,2.2],[7,-.6],[5.4,-2.2]].map(([p,q])=>[p*u,q*u]),.3*u,dark,0),0,0,2.4*u);k.put(g,box(11,1,.6,black),0,.3*u,2.5*u);add(i<2?'dp':'dpx',g,a,232)});
 {const g=new T.Group;g.add(rbox(25,8.6,3,1,white));k.put(g,rbox(22.6,6.6,.3,.6,dark),0,0,3*u);for(let r=0;r<3;r++)for(let i=0;i<8;i++)k.put(g,box(1,1,.4,gold),(-5.6+i*2)*u,(r-1)*2*u,3.2*u);k.put(g,box(3.6,.6,.4,gold),-9*u,0,3.2*u);add('dpx',g,1422,317);for(const a of [1363,1479])put(R,cyl(1.9,2.4,steel,{seg:6}),x(a),y(317),0)}
 {const P=[];for(let i=0;i<9;i++){P.push([x(1358+i*34.6),y(385)]);P.push([x(1341+i*35),y(400)])}c(holes(R,P.filter(p=>p[0]<x(1645)),1.8,14,.35),{n:[0,0,1],at:[x(1490)*u,y(391)*u,0]})}
 {const g=new T.Group;g.add(cyl(6.2,1.6,steel,{seg:6}));g.add(ring(4.8,3.6,9,steel));g.add(cyl(3.6,8,dark));k.put(g,cyl(1.9,7,white),0,0,1.6*u);k.put(g,cyl(.6,1,gold),0,0,8.4*u);for(const s of [-1,1])k.put(g,box(1.8,1.2,1.2,steel),s*5.4*u,0,6*u);add('ext',g,1384,467,{z:.2})}
 for(const a of [1438,1467]){const g=new T.Group;for(let i=0;i<4;i++)put(g,box(3.6,2.4,1,M('#6f7376',.35,.05,.5)),0,(i-1.5)*3,0);add('stat',g,a,467,{z:.2})}
 for(const a of [1527,1597])add('flock',rj(),a,467);
 for(const s of [-1,1]){const e=new T.Group;put(e,box(20,H,2,brk),0,0,-3);for(const v of [-22,22])holes(e,[[s*2,v]],0,3,0)}
 return{root}};
