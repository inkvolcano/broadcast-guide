// Shure battery chargers with eight slots: SBC800, SBC840 (networked) and SBC840M (networked, small batteries). 3D models and guides. No display.
// Models, millimetres. Sizes: the guides. Shapes and positions: measured from Shure's photos (straightened), bottom of the SBC800: drawings on p. 5 and 6 of its guide.
// y = 0 is the table, front (+z) = the side towards you when the numbers read upright.
const S8=(k,s)=>{const P=SHParts(k,s),T=k.T,u=P.u,G=()=>new T.Group,rr=P.rr;
 // closed outline with the long sides cut in short pieces, height per point
 const ring=(w,l,r,y,cz=0)=>{const p=rr(w,l,r,0,-cz),o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],n=Math.hypot(a[0]-b[0],a[1]-b[1])>30?40:1;for(let j=0;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return o.map(q=>[u(q[0]),u(typeof y=='function'?y(-q[1]):y),u(-q[1])])};
 const lofts=(g,L,m)=>{for(let n=1;n<L.length;n++)g.add(SHLoft(k,[L[n-1],L[n]],m))};
 const led=c=>{const g=G();g.add(P.cy(1.15,.06,P.HOLE,{seg:20}));g.add(P.flat(P.cy(.92,.12,P.ink(c||'#4b4e51'),{seg:20})));return g};
 return {P,T,u,G,rr,ring,lofts,led,put:P.put}};
const OFF=0,GRN='#35e05a',RED='#ff2a2a',AMB='#ffa21c',WHT='#ffffff';
// ---------- SBC800
const build800=k=>{
 const s=.05,{P,T,u,G,rr,ring,lofts,led,put}=S8(k,s),{cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const W=189.5,D=181,H=40,root=k.group(null,0,u(-H/2),0),blk=P.paint('#2b2d2f',.68),in1=P.paint('#1b1d1e',.35),INK='#eef0f0';
 const yt=z=>z<52?H:H-3.2*Math.pow((z-52)/(D/2-52),2),rows=[-40.6,20.2],xs=[-66.5,-22.2,22.2,66.5],TW=176,TL=55.6;
 const on=(par,o,x,z,d=0)=>{const g=G();put(par,g,x,yt(z),z);g.rotation.x=-Math.PI/2+(z<52?0:Math.atan(6.4*(z-52)/Math.pow(D/2-52,2)));put(g,o,0,0,d);return g};
 {const g=G();lofts(g,[ring(W-8,D-8,6,0),ring(W-7,D-7,6,1),ring(W-3,D-3,6,z=>yt(z)-14),ring(W-1.4,D-1.4,6,z=>yt(z)-13.4),ring(W,D,6.5,z=>yt(z)-12.4),ring(W,D,6.5,z=>yt(z)-1.2),ring(W-.7,D-.7,6.2,z=>yt(z)-.35),ring(W-2.4,D-2.4,5.4,z=>yt(z))],blk);
  const TF=k.face(g,'top',0,u(H),0),trough=z=>rr(TW,TL,2,0,-z).concat([]),f0=49;
  put(TF,P.holed([[-W/2+1.2,D/2-6],[-W/2+6,D/2-1.2],[W/2-6,D/2-1.2],[W/2-1.2,D/2-6],[W/2-1.2,-f0],[-W/2+1.2,-f0]].reverse(),rows.map(trough),.6,blk),0,0,-.6);
  // front part of the top in strips, follows the bend
  const v=[],ix=[],m=16;for(let j=0;j<=m;j++){const z=f0+(D/2-1.2-f0)*j/m,w=W/2-1.2-Math.max(0,z-(D/2-6))*.9;for(const q of [-1,1])v.push(u(q*w),u(yt(z)),u(z))}for(let j=0;j<m;j++)ix.push(2*j,2*j+2,2*j+1,2*j+1,2*j+2,2*j+3);const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();g.add(k.mesh(ge,blk));
  part('body',g,{zoom:7});root.add(g)}
 // two troughs, four places each, round finger notch behind every battery
 const bats=G(),slots=G(),TF=put(root,G(),0,H,0);TF.rotation.x=-Math.PI/2;TF.add(slots,bats);
 rows.forEach((z,r)=>{const t=put(slots,G(),0,-z,0),L=[[0,0],[3.2,-6.5]].map(([d,h])=>rr(TW-2*d,TL-2*d,2).map(p=>[u(p[0]),u(p[1]),u(h)]));t.add(SHLoft(k,[L[1],L[0]],in1));
  const hl=xs.map(x=>rr(34.5,46.5,3.2,x,-.4)),wd=[-44.35,0,44.35].map(x=>rr(8,15,1,x,-6));put(t,P.holed(rr(TW-6.4,TL-6.4,2),[...hl,...wd],2,in1,.2),0,0,-8.5);
  xs.forEach(x=>{const c=put(t,G(),x,-.4,0);for(const q of [-1,1]){put(c,bx(.6,46.5,12,in1),q*17.4,0,-14.4);put(c,bx(35.4,.6,12,in1),0,q*23.4,-14.4)}put(c,rb(35,47,.8,2,in1),0,0,-21);
   for(let i=0;i<4;i++)put(c,rb(1,5,1,.2,GOLD),(i-1.5)*2.1,18,-20.2);
   const n=cy(9.4,1.2,P.paint('#36393b',.4),{seg:36});put(t,n,x,24.4,-7.4);
   const b=put(bats,G(),x,-z-.4,-17.4);b.add(rb(31.6,45.2,14.6,4.6,P.paint('#202224',.5),2.6));put(b,rb(15,2.4,12,1,P.paint('#151617',.5),.3),0,22.6,0);put(b,pl(rr(19.4,33,1.2),.12,P.paint('#d2d3d1',.7)),-1.2,-.6,14.62);for(const [q,w] of [[-12,'+'],[12,'+']])put(b,P.text(w,{h:3,color:'#8d9194',w:500}),q,17,14.66);
   const l=put(b,P.text('SB900',{h:3.2,color:'#26282a',w:700}),-7.8,-8.5,14.78);l.rotation.z=Math.PI/2})});
 part('slots',slots,{zoom:6});part('bat',bats,{zoom:6});k.extra('emp',bats,true);
 // lights: one row for the back bays 1 to 4, one for 5 to 8, the signs between them
 {const cx=[-74.4,-28.9,16.7,62.2],full=G(),chg=G(),emp=G();root.add(full,chg,emp);const zz=[153-D/2,161.4-D/2],col={green:GRN,red:RED};
  const mk=(id,dx,n)=>{const g=G();root.add(g);const a=G(),b=G(),c=G();g.add(a,b,c);cx.forEach((x,i)=>zz.forEach((z,r)=>{on(a,led(n==0?GRN:0),x+dx,z,.05);on(b,led(n==1?RED:0),x+dx,z,.05)}));part(id,g,{zoom:4});return [a,b]};
  const R=mk('lr',0,0),C=mk('lc',6.1,1),Q=mk('lw',12.2,2);for(const [a,b] of [R,C,Q]){k.extra('chg',a,true);k.extra('chg',b)}
  const w=P.ink(INK);cx.forEach((x,i)=>{zz.forEach((z,r)=>on(root,P.text(String(i+1+r*4),{h:3.3,color:INK,w:500}),x-4.6,z,.2));const zc=(zz[0]+zz[1])/2;
   const ck=G();for(const [a,l,X,Y] of [[-.75,1.5,-.85,-.35],[.9,3,.55,.1]]){const o=bx(l,.55,.05,w);o.rotation.z=a;put(ck,o,X,Y,0)}on(root,ck,x+.2,zc,.06);
   const bt=G();const o=P.outline(4.1,1.9,.25,0,0,.28);o.material=w;bt.add(o);put(bt,bx(.4,.9,.05,w),2.3,0,0);for(let q=0;q<3;q++)put(bt,bx(.6,1.1,.05,w),-1.3+q*.95,0,0);on(root,bt,x+6.1,zc,.06);
   on(root,P.flat(pl([[-1.15,-.95],[1.15,-.95],[0,1.1]],.05,w)),x+12.2,zc,.06)})}
 // bottom: cable channels along the edges, power jack in a corner block
 {const B=k.face(root,'bottom',0,0,0);const e=.02;B.add(pl(rr(W-8,D-8,6),.4,blk));const ch=P.paint('#0d0e0f',.8);put(B,bx(11,150,.2,ch),-W/2+12,-4,.35);put(B,bx(150,8,.2,ch),4,-D/2+10,.35);
  const j=G();put(j,rb(14,14,5,1,blk,.4),0,0,0);const q=put(j,G(),0,-7,2.4);q.rotation.x=Math.PI/2;q.add(cy(3.4,1,NI2,{seg:6}));put(q,rg(2.6,1.9,6,NI),0,0,1);put(q,cy(.6,5,GOLD,{seg:16}),0,0,1.4);put(j,cy(1.8,.1,HOLE,{seg:20}),0,2,5);part('dc',put(B,j,-W/2+12,D/2-14,-3),{zoom:3});
  for(const x of [-W/2+26,W/2-12])for(const y of [D/2-14,-D/2+22])put(B,cy(3,.5,P.dk('#0a0b0c',.9),{seg:24}),x,y,.3)}
 P.backlight(root)};
// ---------- SBC840
const build840=k=>{
 const s=.038,{P,T,u,G,rr,ring,lofts,led,put}=S8(k,s),{cy,bx,rg,pl,rb,HOLE,GOLD}=P,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const W=397.3,D=137.27,H=34.57,root=k.group(null,0,u(-H/2),0),blk=P.paint('#2b2b2c',.72),gl=P.paint('#0d0e0f',.18),INK='#eef0f0';
 const zf=46,yt=z=>z<zf?H:H-6*Math.pow((z-zf)/(D/2-zf),2.2),an=z=>z<zf?0:Math.atan(13.2*Math.pow((z-zf)/(D/2-zf),1.2)/(D/2-zf)),OW=380,OL=93,OZ=-4.5,X=n=>-163.5+46.7*(n-1);
 const on=(par,o,x,z,d=0)=>{const g=G();put(par,g,x,yt(z),z);g.rotation.x=-Math.PI/2+an(z);put(g,o,0,0,d);return g};
 {const g=G();lofts(g,[ring(W-10,D-10,9,0),ring(W-8,D-8,10,.6),ring(W-1.5,D-1.5,13,z=>yt(z)-7),ring(W,D,14,z=>yt(z)-2.4),ring(W-.8,D-.8,14,z=>yt(z)-.8),ring(W-3,D-3,13,z=>yt(z)),ring(OW,OL,6,H,OZ)],blk);
  lofts(g,[ring(OW,OL,6,H,OZ),ring(OW-.8,OL-.8,5.6,H-.5,OZ),ring(OW-2.4,OL-2.4,5,H-22,OZ)],gl);put(k.face(g,'bottom',0,0,0),pl(rr(W-10,D-10,9),.5,blk),0,0,0);root.add(g);part('body',g,{zoom:7})}
 const TF=put(root,G(),0,H,OZ);TF.rotation.x=-Math.PI/2;const sl=G(),bats=G();TF.add(sl,bats);
 // insert: eight places, batteries in turn at the back and at the front, a narrow finger channel on the other side of each
 const L=OW/2-3,A=OL/2-3,hol=[];for(let n=1;n<=8;n++){const c=X(n),q=n%2?1:-1,l=n==1?-L:c-15,r=n==8?L:c+15;const l1=Math.max(-L,c-28.6),r1=Math.min(L,c+28.6),p=[[l1,q*A],[r1,q*A],[r1,q*3],[r1-2,q*.6],[r+2,q*.6],[r,-q*2],[r,-q*A],[l,-q*A],[l,-q*2],[l-(n==1?0:2),q*.6],[l1+(n==1?0:2),q*.6],[l1,q*3]];hol.push(q>0?p.reverse():p)}
 put(sl,P.holed(rr(OW-1,OL-1,5.4),hol,9,gl,.8),0,0,-11);put(sl,pl(rr(OW-2,OL-2,5),.6,gl),0,0,-20.4);
 for(let n=1;n<=8;n++){const q=n%2?1:-1,c=put(sl,G(),X(n),q*22.5,-19.8);for(let i=0;i<4;i++)put(c,rb(1.2,5,.8,.2,GOLD),(i-1.5)*2.6,-q*14,0);put(c,rb(3,30,6,1,gl,.4),-24,0,0);put(c,rb(3,30,6,1,gl,.4),24,0,0);
  if(n%2){const b=put(bats,G(),X(n),23,-14);b.add(rb(55,43.5,11,5.5,P.paint('#c9c9c6',.5),1.6));put(b,rb(4,14,8,1,P.paint('#1a1b1c'),.4),-27.6,8,1);put(b,pl(rr(41,35,1),.14,P.paint('#3c3e42',.6)),2,1.4,11);put(b,P.text('SB920',{h:3.6,color:INK,w:700}),-9,15.4,11.2)}}
 part('slots',sl,{zoom:6});part('bat',bats,{zoom:6});k.extra('emp',bats,true);
 {const z=54.6,mk=(id,dx,f)=>{const g=G(),a=G(),b=G(),c=G();root.add(g);g.add(a,b);for(let n=1;n<=8;n++){on(a,led(f&&n%2?GRN:0),X(n)+dx,z,.05);on(b,led(f&&n%2?AMB:0),X(n)+dx,z,.05)}part(id,g,{zoom:5});k.extra('sto',a,true);k.extra('sto',b)};mk('lc',-3.3,1);mk('le',3.3,0);
  for(let n=1;n<=8;n++)on(root,P.text(String(n),{h:4,color:INK,w:600}),X(n),z,.4);const p=G(),a=G(),b=G();root.add(p);p.add(a,b);on(a,led(WHT),-183,z+.6,.05);on(b,led(RED),-183,z+.6,.05);part('lp',p,{zoom:3});k.extra('sto',a,true);k.extra('sto',b);
  const t=G();put(t,P.text('SBC',{h:4.3,color:INK,w:500}),-5.6,0,0);put(t,P.text('840',{h:4.3,color:INK,w:700}),4.6,0,0);on(root,t,176,60.6,.4)}
 P.backlight(root)};
// ---------- SBC840M
const build840M=k=>{
 const s=.045,{P,T,u,G,rr,ring,lofts,led,put}=S8(k,s),{cy,bx,rg,pl,rb,HOLE,GOLD}=P,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const W=88.22,D=250.54,H=52.06,DK=26,x1=-19,x2=-7,yc=40,root=k.group(null,0,u(-H/2),0),blk=P.paint('#38393a',.6),gl=P.paint('#0c0d0e',.25),INK='#eef0f0',Z=n=>80-26*(8-n);
 {const g=G(),B=k.face(g,'top',0,0,0),R=9,O=rr(W,D,R);
  // lower block with the eight slots
  const S=n=>[[x2-6,-Z(n)-4.6],[25,-Z(n)-4.6],[27.5,-Z(n)-2],[27.5,-Z(n)+4.6],[x2-6,-Z(n)+4.6]];
  const nn=[1,2,3,4,5,6,7,8];put(B,pl(O,4,blk,.05),0,0,0);put(B,P.holed(O,nn.map(S),DK-4,blk,.7),0,0,4);
  // raised part: cut into nine pieces by the slots; top strip runs through behind them
  const lft=[[x1,-D/2],[-W/2+R,-D/2],...[1,2,3,4,5].map(q=>[-W/2+R-R*Math.sin(q*Math.PI/12),-D/2+R-R*Math.cos(q*Math.PI/12)]),[-W/2,-D/2+R],[-W/2,D/2-R],...[1,2,3,4,5].map(q=>[-W/2+R-R*Math.cos(q*Math.PI/12),D/2-R+R*Math.sin(q*Math.PI/12)]),[-W/2+R,D/2],[x1,D/2]].reverse();
  put(B,pl(lft,H-DK-.4,blk,.05),0,0,DK);put(B,pl(lft.map(p=>[p[0]*.997,p[1]*.998]),.5,gl),0,0,H-.5);
  const F=k.face(g,'left',0,0,0),pr=[[x1,DK-.2],[x2,DK-.2],[x2,yc],[x1,H]],cut=[-D/2,...nn.flatMap(n=>[Z(n)-4.6,Z(n)+4.6]),D/2];
  for(let i=0;i<cut.length;i+=2)put(F,pl(pr,cut[i+1]-cut[i],blk),0,0,cut[i]);
  root.add(g);part('body',g,{zoom:7})}
 {const g=G(),B=k.face(g,'top',0,0,0);for(let n=1;n<=8;n++){const y=-Z(n);put(B,bx(34,8.6,.3,gl),10,y,4.2);put(B,rb(23,3,9,.8,P.paint('#1c1d1e',.4),.4),6,y-2.6,4.2);for(let i=0;i<4;i++)put(B,rb(.9,3,.7,.2,GOLD),1+i*2.6,y+1.6,4.5)}root.add(g);part('slots',g,{zoom:6})}
 {const TF=put(root,G(),0,H,0);TF.rotation.x=-Math.PI/2;const mk=(id,dx,f)=>{const g=G(),a=G(),b=G();TF.add(g);g.add(a,b);for(let n=1;n<=8;n++){put(a,led(f?GRN:0),dx,-Z(n)-7,.05);put(b,led(f?AMB:0),dx,-Z(n)-7,.05)}part(id,g,{zoom:5});k.extra('sto',a,true);k.extra('sto',b)};mk('lc',-35.5,1);mk('le',-28,0);
  for(let n=1;n<=8;n++)put(TF,P.text(String(n),{h:5,color:INK,w:600}),-28,-Z(n),.1);const p=G(),a=led(WHT),b=led(RED);TF.add(p);p.add(a,b);p.position.set(u(-35.5),u(-112),u(.05));part('lp',p,{zoom:3});k.extra('sto',a,true);k.extra('sto',b);
  const t=put(root,G(),18,DK,105);t.rotation.x=-Math.PI/2;put(t,P.text('SBC',{h:5.2,color:INK,w:500}),-9.6,0,.9);put(t,P.text('840M',{h:5.2,color:INK,w:700}),6.2,0,.9)}
 P.backlight(root)};
function SBC800_GUIDE(){const url='https://pubs.shure.com/view/guide/SBC800/en-US.pdf';
const controls=[
{id:'slots',n:'Eight charging bays',g:'top',what:'Each bay takes one battery from the Shure SB900 series.',use:'Put the slotted side down. Do not carry the charger around with batteries in it.',spec:[['Charge time','1 hour for 50%, 3 hours for 100%'],['Charge current','750 mA']],p:[4,6,7],k:'laden opladen batterij accu SB900'},
{id:'bat',n:'SB900 batteries',g:'top',what:'The model shows eight batteries in the charger. They are not included.',x:0,p:[4,5],k:'accu batterijen'},
{id:'lr',n:'Ready lights (check mark)',g:'led',what:'Green when a battery can be used. One light per bay, bays 1 to 4 above and 5 to 8 below.',spec:[['Green','Full, 99 to 100%'],['Green, and red next to it','90 to 99%, still charging']],p:6,k:'led lamp groen vol klaar'},
{id:'lc',n:'Charging lights (battery sign)',g:'led',what:'Red while a battery charges.',spec:[['Red','0 to 90%'],['Red and green','90 to 99%, ready for use']],p:6,k:'led lamp rood laden'},
{id:'lw',n:'Warning lights (triangle)',g:'led',what:'Yellow when a battery cannot be charged. It may be too hot or too cold.',p:6,k:'led lamp geel storing fout waarschuwing'},
{id:'dc',n:'Power input',g:'under',what:'On the bottom. Connect the PS60 power supply here before you put the charger in place.',use:'Turn the lock nut tight by hand, never with pliers. Press the cable into one of the channels. Put the plug in the mains last.',spec:[['Power','15 V DC, 3.33 A at most'],['Switch','None, it is on when plugged in']],p:[5,6,7],k:'voeding stroom adapter DC PS60'},
{id:'body',n:'Housing',g:'top',what:'Made to fit in a rack drawer. It also works on a table with enough air around it.',spec:[['Size','40 x 189.5 x 181 mm (H x W x D)'],['Weight','540 g']],p:[4,7,8],k:'maat gewicht rack lade'}];
Guide({title:'SBC800',maker:'Shure',intro:'Charger for eight Shure SB900 batteries, made to fit in a rack drawer. Turn the model and tap a part.',example:'charge, red light, power',
 manual:{name:'SBC800 guide (PDF)',url,date:'version 4.0, 2025-H'},sources:[{n:'Shure product page of the SBC800: photo, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/accessories/sbc800'}],
 dist:15,center:[0,0,0],floor:-40/2*.05,extras:[{id:'chg',n:'Charging (red)',on:false},{id:'emp',n:'No batteries',on:false}],views:{front:{n:'Overview',az:-22,el:48,d:16},top:{n:'Top',az:0,el:80,d:16},lights:{n:'Lights',az:0,el:62,d:11,y:-1},under:{n:'Bottom',az:150,el:-58,d:16}},
 groups:[{id:'top',n:'Top'},{id:'led',n:'Lights'},{id:'under',n:'Bottom'}],start:{n:'Tap any part',what:'Drag to turn the charger. Tap a part to read what it does.'},controls,build:build800,
 tasks:[{n:'Charge batteries',say:'laden, opladen, accu, batterij, charge, SB900',steps:['Put a battery in a bay with the slotted side down.','Red: charging. Green: full.','Full takes about 3 hours, half about 1 hour.'],c:['slots','lc','lr'],p:[6,7]},
 {n:'See if a battery is ready to use',say:'klaar, vol, groen, ready, status, lampje',steps:['Find the number of the bay next to the lights.','The light above the check mark is green from 90%.','Green without red means full.'],c:['lr','lc'],p:6},
 {n:'Solve a yellow warning light',say:'geel lampje, storing, laadt niet, warning, error, not charging',steps:['The battery cannot be charged now.','It may be too hot or too cold. Let it reach a normal temperature and try again.'],c:['lw'],p:6},
 {n:'Connect the power',say:'stroom, voeding, aansluiten, kabel, DC, PS60',steps:['Turn the charger over and connect the DC cable to the input on the bottom.','Tighten the lock nut by hand.','Press the cable into a channel.','Put the charger in place, then plug the power supply in.'],c:['dc'],p:[5,6]},
 {n:'Store batteries safely',say:'bewaren, opbergen, transport, store, carry',steps:['Leave them in the charger or use a proper battery container.','Never put them in a box or pocket with metal objects.','Take them out before you move the charger.'],c:['slots'],p:[4,6]}],
 modelNote:'The 3D model follows the size in the guide and Shure’s photo from above. It shows full batteries, or charging ones.',
 unsure:['The bottom comes from close-up drawings in the guide. They show the power input in a corner block with a cable channel next to it, but not which corner. The model puts it in one corner.','The drawing on page 5 shows two lights per bay, the photo and the light table show three signs. The model follows the photo.'],
 gaps:['The battery labels are left plain.','Shure’s logo is left off on purpose.']})}
const NET8=C=>{const url=`https://pubs.shure.com/view/guide/${C.t}/en-US.pdf`,g=C.pg,no='The drawings are missing in every copy of the guide we found, so we do not know where they are.';
const controls=[
{id:'slots',n:'Eight charging slots',g:'top',what:C.fit,use:'Do not carry the charger around with batteries in it.',spec:[['Charge time','1 hour for 50%, 3 hours for 100%'],['Charge current',C.amp]],p:g.slots,k:'laden opladen batterij accu'},
...(C.bat?[{id:'bat',n:'Batteries',g:'top',what:'The model shows four batteries, in slots 1, 3, 5 and 7, as in Shure’s photo.',p:g.bat,k:'accu SB910 SB920'}]:[]),
{id:'lp',n:'Power light',g:'led',what:'Shows that the charger is on. There is no power switch.',spec:[['White','On'],['Red','Storage mode'],['Flashing white','Firmware is being updated']],p:g.lp,k:'led lamp stroom'},
{id:'lc',n:'Charging lights 1 to 8',g:'led',what:'One light per slot, left of the error light.',spec:[['Red','Charging'],['Green','Full'],['Amber','Storage mode: battery ready to put away'],['Flashing red','Storage mode: almost ready']],p:g.lc,k:'led lamp laden vol groen rood'},
{id:'le',n:'Error lights 1 to 8',g:'led',what:'Flash amber when a battery does not charge properly. Look at the charging light next to it as well.',spec:[['Flashing','Charging stopped: dirty contacts, wrong temperature or worn-out battery'],['Flashing, charging light red','Battery too warm, stops at 80%'],['Flashing, charging light green','Full, but the battery is too warm or too cold']],p:g.lc,k:'storing fout error led amber'},
{id:'body',n:'Housing',g:'top',what:C.house,spec:[['Size',C.size],['Weight',C.kg],['Works from','-18 to 50 °C']],p:g.body,k:'maat gewicht'}];
Guide({title:C.t,maker:'Shure',intro:C.intro,example:'charge, storage, reset, network',
 manual:{name:`${C.t} guide (PDF)`,url,date:C.date},sources:[{n:`Shure product page of the ${C.t}: photo, used for shape, colors and positions`,url:`https://www.shure.com/en-US/products/accessories/${C.t.toLowerCase()}`}],
 dist:C.dist,center:[0,0,0],floor:C.floor,extras:[{id:'sto',n:'Storage mode',on:false},...(C.bat?[{id:'emp',n:'No batteries',on:false}]:[])],views:C.views,groups:[{id:'top',n:'Top'},{id:'led',n:'Lights'}],
 start:{n:'Tap any part',what:'Drag to turn the charger. Tap a part to read what it does.'},controls,build:C.build,
 tasks:[{n:'Charge batteries',say:'laden, opladen, accu, batterij, charge',steps:[C.put,'Red: charging. Green: full.','Full takes about 3 hours, half about 1 hour.'],c:['slots','lc'],p:g.slots},
 {n:'Prepare batteries for storage',say:'opslaan, bewaren, storage mode, lang niet gebruiken, 3.8 volt',steps:['Use this when you put batteries away for longer than 8 days.','Hold the storage button for 3 seconds until the power light turns red.','Wait, it can take several hours. Amber charging light: the battery is ready to store.','Keep batteries between 10 and 25 °C. Repeat this every 6 months.','Hold the storage button again to go back to charging.'],c:['lp','lc'],p:g.sto},
 {n:'Solve a flashing error light',say:'storing, laadt niet, oranje, amber, error, not charging',steps:['Check that the battery contacts are clean and not damaged.','Check the temperature: it must be between 0 and 60 °C. Below 45 °C it charges to full again.','If that does not help, the battery may be worn out. Replace it.'],c:['le','lc'],p:g.lc},
 {n:'Connect the power',say:'stroom, voeding, aansluiten, PS60, DC',steps:['Connect the DC cable of the PS60 power supply to the power input.','Tighten the lock nut by hand, never with pliers.','Plug the power supply in. The power light turns white.'],c:['lp'],p:g.pow},
 {n:'See the batteries on a computer',say:'wireless workbench, netwerk, network, IP, health, cycles, ethernet',steps:['Connect a shielded Cat 5 cable or better to the network port.','Open Wireless Workbench and choose the network it is on.','Open the Inventory tab. You see the charge, health, cycles and temperature of every battery.'],c:['body'],p:g.wwb},
 {n:'Set the IP address',say:'IP adres, DHCP, handmatig, manual, network settings',steps:['Open the charger properties in Wireless Workbench.','Click the gear icon.','Set the IP mode to Automatic or Manual.'],c:['body'],p:g.ip},
 {n:'Read the network lights',say:'netwerk lampjes, link, speed, ethernet led',steps:['Amber: off is 10 Mbps, on is 100 Mbps.','Green: off is no connection, on is connected, flashing is active.'],c:['body'],p:g.net},
 {n:'Control it from AMX or Crestron',say:'AMX, Crestron, control system, port 2202, besturing',steps:['Connect the charger to the network.','Use TCP port 2202. The commands are on Shure’s product page.'],c:['body'],p:g.amx},
 {n:'Charge with the network off',say:'power save, stroom besparen, netwerk uit',steps:['Unplug the power supply.','Hold the storage button while you plug it in again.','Let go when the charging and error lights flash amber.',C.save],c:['lc','le'],p:g.save},
 {n:'Reset to factory settings',say:'reset, fabrieksinstellingen, herstellen, factory',steps:['Hold the reset button.','All lights flash and go out.','The charger restarts, with an automatic IP address.'],c:['lp'],p:g.reset},
 ...(C.more||[])],
 modelNote:'The 3D model follows the size in the guide and Shure’s photo. The green lights mean full batteries. The storage mode button on this page shows the other colors.',
 unsure:['The depth of the slots is estimated from the photo.',...(C.un||[])],
 gaps:['The reset button, the storage button, the network port with its two lights and the power input are not on the model. '+no,'The back and the bottom are not in any picture, so they are plain on the model.','Shure’s logo is left off on purpose.']})};
function SBC840_GUIDE(){NET8({t:'SBC840',build:build840,bat:1,date:'version 2.2, 2021-E',dist:19,floor:-34.57/2*.038,intro:'Charger with a network connection for eight Shure SB910 or SB920 batteries. It fits in a 1RU drawer. Turn the model and tap a part.',
 fit:'Each slot takes one SB910 or SB920 battery. You can mix them.',put:'Put a battery in a slot with the slotted side down.',amp:'1.25 A at most',house:'Fits in a rack drawer of 1 rack unit.',size:'34.57 x 397.3 x 137.27 mm (H x W x D)',kg:'0.91 kg without batteries',save:'It stays this way until you unplug it.',
 pg:{slots:[4,6,7,10,11],bat:[4,10],lp:[5,8],lc:[6,7,8],body:[5,11],sto:[6,8],pow:[6,7],wwb:[9,10],ip:10,net:6,amx:10,save:7,reset:[6,9]},
 views:{front:{n:'Overview',az:-20,el:46,d:20},top:{n:'Top',az:0,el:82,d:19},near:{n:'Slots',az:-24,el:42,d:14},back:{n:'Back',az:180,el:30,d:20}}})}
function SBC840M_GUIDE(){NET8({t:'SBC840M',build:build840M,date:'version 1.2, 2021-E',dist:17,floor:-52.06/2*.045,intro:'Charger with a network connection for eight small Shure SB910M batteries, the ones of the ADX1M bodypack. Turn the model and tap a part.',
 fit:'Each slot takes one SB910M battery.',put:'Put a battery in a slot with the contacts down.',amp:'575 mA at most',house:'Stands on a table or hangs on a hard surface.',size:'52.06 x 88.22 x 250.54 mm (H x W x D)',kg:'425 g without batteries',save:'The charger switches off 30 minutes after the batteries are full. Press reset or storage to switch it on.',
 pg:{slots:[7,8,13],bat:13,lp:[6,8,9],lc:[7,8,9],body:[12,13],sto:[6,9],pow:7,wwb:[10,11],ip:11,net:7,amx:12,save:12,reset:[6,9]},
 more:[{n:'Mount it on a wall',say:'muur, wand, monteren, schroeven, vertical mounting, mount',steps:['The bottom has three mounting points for #6 round or pan head screws.','Turn the charger so that the two mounting points are at the top.','Use three screws that are long enough.'],c:['body'],p:12},{n:'Connect several chargers',say:'meerdere laders, serie, daisy chain, switch, star network',steps:['Use an Ethernet switch and one cable per charger. That also works best for updates.','In a small setup you can link chargers one after the other.'],c:['body'],p:[9,10]}],
 un:['The height of the raised part and the place of the slots are measured from one photo.'],
 views:{front:{n:'Overview',az:35,el:38,d:17},top:{n:'Top',az:0,el:84,d:17},near:{n:'Slots',az:70,el:32,d:14},back:{n:'Left side',az:-80,el:24,d:16}}})}
