/* Riedel Artist-128, -64 and -32 matrix frames and the rear plates of their cards. Millimeters, 1 unit = 40 mm (S).
   Official size (manual 4.04 p. 9): 482.6 mm wide, 390 mm deep (380 without connectors, V8.5 p. 9), 264 / 132 / 88 mm high.
   Shape sources: figures 4.2-1 to 4.4-6 and the card figures in the manual; photos of the three frames on the cover of edition V8.5;
   straight-on photos of the open Artist-128 (front and rear) in Riedel's Artist brochure of 2005, 4.016 px per mm.
   A card is built once, standing up as in the Artist-128. In the 64 and 32 it lies on its side: the lower end points left (rear view). */
window.ARTIST=(k,model)=>{
 const R=RIEDEL(k),{T,S,b,put,body,blk,rb,cyl,ring,text,scw,glow,ext,rrs,poly,holeR,steel,gold,flat,lathe}=R;
 const alu=k.mat('#777a7c',{metalness:.3,roughness:.55,envMapIntensity:.4}),alu2=k.mat('#8b8e90',{metalness:.3,roughness:.5,envMapIntensity:.45}),olive=k.mat('#22251f',{roughness:.75,metalness:.1,envMapIntensity:.35}),pcb=glow('#123c22','#0d2a18'),red=glow('#7d1420','#5c0e18'),dred=glow('#b0161c','#5a0a0e'),lab=glow('#e4e6e2','#77797a'),green=glow('#bcd79a','#6a7a55'),dim=glow('#1b1d1e','#141516');
 const led={r:glow('#4a0d0d','#3a0808'),g:glow('#b8e02a','#a9d020'),y:glow('#8a6d08','#6b5406'),Y:glow('#ffd21c','#d8a800'),o:glow('#ff9a1c','#d87a00'),G:glow('#57d63a','#3fae28')};
 const dot=(m,r=1.5)=>{const g=new T.SphereGeometry(r*S,12,8,0,6.3,0,1.6);g.rotateX(Math.PI/2);return flat(k.mesh(g,m))};
 const turn=(o,a)=>{const g=new T.Group;o.rotation.z=a;g.add(o);return g};
 const part=(id,o,q)=>k.part(id,o,q);
 const dark=(w,h,r)=>flat(k.rbox(w*S,h*S,.12*S,r*S,blk,0));

 /* ---------- connectors ---------- */
 const jack=()=>turn(R.rj(16.2,16.4,1),-Math.PI/2);                    /* contacts left, latch right */
 const bnc=()=>b.bncs([[0,0]],.8);
 /* D-sub with n pins, standing up. male: pins */
 const dsub=(n,male,blue)=>{const L={9:16.6,25:38.6,37:55.2}[n],g=new T.Group,D=(q,m,z,d)=>{const a=L/2*q,c=4.2*q;put(g,ext(poly([[-a,c],[-a+1.6,-c],[a-1.6,-c],[a,c]]),d,m,.25),[0,0],z)},rows=[Math.ceil(n/2),Math.floor(n/2)],l=[],sh=blue?glow('#1c55b8','#123a80'):steel;
  g.add(rb(L+14,12.4,1,2.6,sh,.2));D(1.04,sh,1,4.6);D(.95,male?glow('#25272a','#202225'):glow('#1a1b1d','#161719'),5.4,.3);
  rows.forEach((c,r)=>{for(let i=0;i<c;i++){const q=new T.CylinderGeometry((male?.5:.62)*S,(male?.5:.62)*S,(male?1.6:.1)*S,8);q.rotateX(Math.PI/2);l.push([q,(i-(c-1)/2)*2.76*S*(male?1:-1),(r?-1.42:1.42)*S,(5.8+(male?.8:.05))*S])}});g.add(b.merge(l,male?gold:blk));
  for(const x of [-1,1]){put(g,cyl(2.5,2.2,steel,{seg:6}),[x*(L/2+4.2),0],1);put(g,flat(cyl(1.2,.1,blk)),[x*(L/2+4.2),0],3.2)}return turn(g,-Math.PI/2)};
 /* cage for a fiber module, with its dust cover */
 const cage=(w=9.2,h=25.6)=>{const g=new T.Group;g.add(k.frame((w+1)*S,(h+1)*S,1.2*S,.3*S,.6*S,steel));g.add(rb(w,h,.8,.4,dim,.1));put(g,k.box(.5*S,h*.8*S,.2*S,blk),[1.4,0],.9);return g};
 const xlr3=()=>{const g=new T.Group;g.add(lathe([[11,0],[11,1.6],[10.2,2.2],[9.4,2]],glow('#202224','#1c1e20')));g.add(cyl(9.5,.8,glow('#26282b','#222427')));for(const a of [30,150,270]){const t=a*Math.PI/180;put(g,flat(cyl(1.35,.1,blk)),[Math.cos(t)*4.3,Math.sin(t)*4.3],.85)}put(g,rb(8,5,2.4,1,steel,.3),[0,11.6],0);return g};
 /* mains inlet standing up, earth pin on the right, with its fixing plate and wire clip */
 const inlet=()=>{const g=new T.Group;put(g,ext(poly([[-11,-16],[-4,-24],[4,-24],[11,-16],[11,16],[4,24],[-4,24],[-11,16]]),2.2,glow('#17181a','#17181a'),.4),[0,0]);put(g,turn(R.iec(28,20),Math.PI/2),[0,0],2);for(const y of [-20.2,20.2])put(g,scw(3),[0,y],2.4);return g};
 const clip=()=>{const p=[[0,20,3],[-14,14,8],[-33,14,16],[-34,8,18],[-34,-8,18],[-33,-14,16],[-14,-14,8],[0,-20,3]].map(q=>q.map(v=>v*S));return k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),false,'catmullrom',.15),70,.7*S,8),steel)};

 /* ---------- rear plate of a card, standing up: 161 mm high, 20.32 mm wide (CPU 25.4). y = mm from its top ---------- */
 const RJ=[16.7,34.6,52.3,69.7,91.9,109.6,127.5,145];
 const plate=(w,cpu)=>{const g=new T.Group,s=rrs(w-.5,160.6,2.4);g.add(ext(s,1.4,alu2,.25));for(const y of [-77,77])for(const x of cpu?[-4.5]:[-4.6,3.8])put(g,scw(1.9),[x,y],1.5);return g};
 const at=(g,o,x,y,z=1.6)=>put(g,o,[x,80.5-y],z);
 const tx=(g,t,x,y,h=1.7,a=Math.PI/2)=>{const o=k.text(t,{h:h*S,color:'#26282a'});o.rotation.z=a;at(g,o,x,y,1.75)};
 const REAR={
  cpu:g=>{for(const [id,t,y] of [['down','Downstream',28.4],['upst','Upstream',58.8]]){part(id,at(g,cage(),-1.4,y),{zoom:4});tx(g,t,-9.6,y)}part('alarm',at(g,dsub(9,1),1.2,99.6),{zoom:4});tx(g,'Alarm',-9.6,99.6);part('hdlc',at(g,jack(),0,125),{zoom:3.6});tx(g,'HDLC',-10.6,125);part('net',at(g,jack(),0,143.7),{zoom:3.6});tx(g,'Network',-10.6,143.7)},
  rj:(g,id)=>{part(id,(()=>{const q=new T.Group;RJ.forEach(y=>at(q,jack(),0,y));g.add(q);return q})(),{zoom:6});at(g,flat(cyl(1.3,.1,blk)),4.2,80.6,1.5)},
  coax:g=>{part('coax',(()=>{const q=new T.Group;RJ.forEach(y=>at(q,bnc(),-1,y));g.add(q);return q})(),{zoom:6});at(g,flat(cyl(1.3,.1,blk)),4.2,80.6,1.5)},
  gpi:g=>{part('gpiin',at(g,dsub(37),-.6,41.5),{zoom:5});part('gpiout',at(g,dsub(37,1),-.6,117.5),{zoom:5});at(g,flat(cyl(1.3,.1,blk)),3.4,79.5,1.5)},
  aiod:g=>{part('aiodin',at(g,dsub(25,1),-1.6,43),{zoom:5});part('aiodout',at(g,dsub(25),-1.6,118.4),{zoom:5});at(g,flat(cyl(1.3,.1,blk)),2.2,80.7,1.5)},
  madi:g=>{for(const [n,y0,x] of [['MADI-UP',0,-.2],['MADI-DN',75.8,1.5]]){tx(g,n,-.6,14.5+y0,1.5,0);part('madif',at(g,cage(10.8,16),x,28.4+y0),{zoom:4});for(const [t,y] of [['RX',52],['TX',70]]){const yy=y+(y0?y0-.6:0);part('madib',at(g,bnc(),-.2,yy),{zoom:4});tx(g,t,5.4,yy-9.4,1.4,0)}}at(g,flat(cyl(1.3,.1,blk)),4.2,80.7,1.5)},
  voip:g=>{part('voipnet',at(g,jack(),-1.2,34.6),{zoom:4});tx(g,'Network',-4.4,53);at(g,flat(cyl(1.3,.1,blk)),2.2,80.7,1.5)},
  avb:g=>{const Y=y=>(y-1105)/1.416,X=x=>(x-1358.5)/1.416;at(g,dot(led.G,1.1),X(1363),Y(1131));tx(g,'WCLK',X(1351),Y(1128),1.4);tx(g,'Lock',X(1369),Y(1125),1.3);part('avbwclk',at(g,bnc(),X(1358),Y(1145)),{zoom:3.6});
   part('avbfn',at(g,cyl(1.5,2.2,dred),X(1357.5),Y(1168)),{zoom:3});['Locate','AVB','Level'].forEach((t,i)=>{at(g,dot(led.G,1),X(1350+i*7.3),Y(1187));tx(g,t,X(1350+i*7.3),Y(1178.5),1.2)});tx(g,'Function',X(1364.5),Y(1168.5),1.1);
   const q=new T.Group;for(let i=0;i<8;i++){for(const x of [1352.5,1360])at(q,dot(led.y,1),X(x),Y(1199.5+i*13.4));tx(g,String(8-i),X(1356.2),Y(1199.5+i*13.4),1.2)}g.add(q);part('avbled',q,{zoom:4});tx(g,'AVB-108',X(1369),Y(1282),1.7);part('avbnet',at(g,jack(),X(1358.5),Y(1312)),{zoom:3.6})}};
 const rear=(type,id)=>{const g=plate(type=='cpu'?25.4:20.32,type=='cpu');REAR[type](g,id);return g};
 const blank=()=>{const g=plate(20.32);const l=[];for(let i=0;i<4;i++)for(let j=0;j<3;j++)if(!(j==1&&i==3)){const q=new T.CircleGeometry(1.5*S,14);l.push([q,((j-1)*4.6)*S,(60+i*5.2+(j==1?2.6:0))*-S,1.75*S])}g.add(b.merge(l,blk));return g};
 /* sync module, 28 x 80 mm */
 const asm=()=>{const g=new T.Group;g.add(rb(28,80,1.4,.8,alu2,.25));for(const y of [-36.6,36.6])put(g,scw(2.2),[-3,y],1.5);const a=new T.Group;part('asmxlr',put(g,xlr3(),[0,15.5],1.5),{zoom:3.6});const q=new T.Group;['G','r','G'].forEach((c,i)=>put(q,dot(led[c],1.7),[0,-1.4-i*4.6],0));part('asmled',put(g,q,[0,0],1.5),{zoom:3});part('asmbnc',put(g,bnc(),[0,-22.4],1.5),{zoom:3.6});return g};

 /* ---------- all card plates side by side ---------- */
 if(model=='cards'){
  const f=k.face(null,'left',0,0,0),L=[['cpu','CPU-128F G2'],['rj','AIO-108/109 G2','aio'],['aiod','AIO-108 G2 D-sub'],['rj','CAT5-108 G2','cat5'],['rj','AES-108 G2','aes'],['coax','COAX-108 G2'],['madi','MADI-108 G2'],['voip','VoIP-108 G2'],['gpi','GPI-116 G2'],['avb','AVB-108 G2']],N=L.length+1,X=i=>(i-(N-1)/2)*43;
  L.forEach(([t,n,id],i)=>{put(f,rear(t,id),[X(i),0],0);put(f,k.box(.1*S+1.6*S,150*S,62*S,pcb),[X(i)-3,0],-34);const w=n.split(' G2');text(f,w[0],[X(i),-88],3.6,{c:'#1a2426',z:1});text(f,'G2'+w[1],[X(i),-93.4],3.6,{c:'#1a2426',z:1})});
  put(f,asm(),[X(N-1),40],0);text(f,'ASM G2',[X(N-1),-88],3.6,{c:'#1a2426',z:1});
  put(k.face(null,'top',0,-102*S,0),k.rbox(N*43*S,90*S,3*S,3*S,k.mat('#c9d3d2',{roughness:.7}),.3*S),[0,16],0);return}

 /* ---------- the frame ---------- */
 const H={128:264,64:132,32:88}[model],D=380,big=model=='128',f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-D*S),W=big?441:441,tp=k.face(null,'top',0,(H/2-1)*S,0);
 const box=(w,h,d,m,x,y,z)=>{const o=k.box(w*S,h*S,d*S,m);o.position.set(x*S,y*S,z*S);k.scene.add(o);return o};
 for(const y of [-1,1])box(W,2,D-2,alu,0,y*(H/2-1),-D/2);for(const x of [-1,1])box(2,H,D-2,alu,x*(W/2-1),0,-D/2);box(W-4,H-4,2,dim,0,0,-165);
 /* rack ears with their slots; the bent edge runs back along the frame */
 const eh=H-2,ys=big?95:model=='64'?30.8:34.4;
 for(const d of [-1,1]){const s=rrs(25.4,eh,2.2);holeR(s,d*5,ys,10,6.8,3.3);holeR(s,d*5,-ys,10,6.8,3.3);if(big)for(const y of [127.2,6.2,-6.7,-127.5])holeR(s,d*-1.6,y,4.4,4.4,2.1);part('ears',put(f,ext(s,3,olive,.4),[d*228.6,0],-3),{zoom:11});box(2,eh,30,olive,d*(W/2+.6),0,-17)}
 /* a card seen from the front, standing up: two red ejectors and the status lights on the edge of the board */
 const LEDS={gpi:['r','g','Y'],cl:['r','g','y'],cpu:['r','g','y','y','Y','Y']};
 const card=(id,t,name)=>{const w=new T.Group,g=new T.Group;put(w,k.box(1.6*S,146*S,150*S,pcb),[0,0],-88);const m=t=='cpu'?dred:red;for(const y of [50,-50]){put(g,rb(7,46,9,.8,m,.5),[0,y],-14);if(t!='cpu')put(g,rb(3.8,t=='gpi'?32:36,.2,.2,t=='gpi'?green:lab,.03),[0,y-(y>0?3:0)],-4.9)}
  const n=LEDS[t];put(g,rb(5.4,n.length*7.7,5,.4,dim,.2),[4.5,30.8-n.length*3.85-.2],-13);const q=new T.Group;n.forEach((c,i)=>put(q,dot(led[c],2),[4.6,23.2-i*7.7],0));put(g,q,[0,0],-8);
  if(name){const o=k.text(name,{h:2.3*S,color:'#2a2c2e'});o.rotation.z=Math.PI/2;put(g,o,[0,-60],-4.6)}w.add(g);part(id,g,{zoom:13});part(t=='cpu'?'cpuled':t=='gpi'?'gpiled':'clled',q,{zoom:3.4});return w};
 const inside=new T.Group;f.add(inside);k.extra('cover',inside,true);
 const cover=new T.Group;f.add(cover);k.extra('cover',cover);
 const holes=(id,list,P)=>{const q=new T.Group;for(const [x,y,c] of list){const [a,e]=P(x,y);if(c=='x')put(q,flat(cyl(1.35,.1,blk)),[a,e],0);else{put(q,flat(cyl(1.5,.1,blk)),[a,e],0);put(q,dot(led[c],1.2),[a,e],.05)}}part(id,put(cover,q,[0,0],3.1),{zoom:5});return q};
 const knurl=()=>{const g=new T.Group;g.add(cyl(3.6,7,steel,{seg:20}));put(g,k.box(4.6*S,.8*S,.3*S,blk),[0,0],7);return g};
 const vents=(f2,list,r,z,m=blk)=>{const l=list.map(([x,y])=>[new T.CircleGeometry(r*S,10),x*S,y*S,z*S]);const o=flat(b.merge(l,m));f2.add(o);return o};

 if(big){
  const F=(x,y)=>[(x-1004)/4.016,(566-y)/4.016],P=(x,y)=>[(x-711)/2.918,(1244.5-y)/2.93],Q=(x,y)=>[(x-921.5)/4.015,(570-y)/4.015];
  /* front, panel off */
  for(const [y,h] of [[66,60],[698,26]])put(inside,rb(431,h/4.016,8,.5,alu2,.3),F(1004,y),-9);
  for(let i=0;i<18;i++){const gp=i<2;put(inside,card(gp?'cgpi':'ccl',gp?'gpi':'cl',gp?'GPI-116':['COAX-108','AIO-108','AIO-108','AIO-108','AIO-108','AIO-108','AIO-108','AIO-108','COAX-108','CAT5-108','CAT5-108','AES-108','COAX-108','CAT5-108','COAX-108','CAT5-108'][i-2]),[-204.2+20.32*i,43.6],0)}
  for(const x of [163.9,189.4])put(inside,card('ccpu','cpu'),[x,43.6],0);
  put(inside,rb(32,86,2,.4,alu,.2),F(204,888),-4);for(const x of [166,247])put(inside,scw(2.2),F(x,728),-2);
  for(const [d,n] of [[0,2],[795,1]]){const g=new T.Group,w=(x0,x1,y0,y1,z,m,dd=1.4,rr=.6)=>put(g,rb((x1-x0)/4.016,(y1-y0)/4.016,dd,rr,m,.2),F((x0+x1)/2+d,(y0+y1)/2),z);
   w(272,1046,745,1058,-60,alu2,50);w(272,1046,712,782,-9,alu2,2);w(280,974,778,1050,-10,glow('#141515','#121313'),6,1);
   {const l=[],rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);for(let i=0;i<900;i++){const q=new T.CircleGeometry((.5+rnd()*.6)*S,6),[x,y]=F(286+rnd()*680+d,786+rnd()*256);l.push([q,x*S,y*S,-3.9*S])}g.add(flat(b.merge(l,glow('#3a3c3c','#2c2e2e'))))}
   w(443,873,776,808,-3.5,alu2);w(478,838,1018,1052,-3.5,alu2);w(277,308,885,969,-3.5,alu2,1.4,1.5);w(974,1040,782,1052,-7,alu2);w(980,988,972,1050,-5.5,alu2,3);
   for(const x of [313,898])w(x,x+104,709,754,-6.5,alu2,5,1.6);for(const [x,y] of [[468,728],[852,728]])put(g,scw(2.2),F(x+d,y),-7);for(const y of [860,997])put(g,scw(2.8),F(1015+d,y),-5.6);
   const q=new T.Group;for(const y of [910,928,946])put(q,dot(led.Y,2),F(1006+d,y),0);put(g,q,[0,0],-5.6);inside.add(g);part('psu',g,{zoom:9});part('psuled',q,{zoom:4})}
  {const g=new T.Group;put(g,rb(431,7,6,.4,alu,.2),F(1004,1078),-9);vents(g,[...Array(74)].map((_,i)=>[(204+i*21.8-1004)/4.016,(566-1082)/4.016]),1.4,-2.9);for(const x of [161,1004,1845]){put(g,rb(14,9,8,.6,olive,.4),F(x,1083),-8);put(g,scw(2),F(x,1080),.1)}inside.add(g)}
  /* front panel */
  const slab=rb(431,253.4,3,1,olive,.4);part('panel',put(cover,slab,P(711,1233),0),{zoom:13});const strip=put(cover,rb(431,8.4,2.4,.5,olive,.3),P(711,1618),0);k.part('panel',strip);
  for(const x of [97,711,1323])put(cover,scw(1.6),P(x,1618),2.4);for(const x of [107,705,1315])put(cover,knurl(),P(x,871),2);
  text(cover,'ARTIST 128',P(1187,936),9,{c:'#15181a',z:3.1});
  const LX=[127,186,245,305,364,424,483,543,602,661,720,780,839,898,958,1017,1077,1136];
  holes('gpiled',LX.slice(0,2).flatMap(x=>[[x,1048,'x'],[x,1071,'g'],[x,1094,'Y']]),P);holes('clled',LX.slice(2).flatMap(x=>[[x,1048,'x'],[x,1072,'g'],[x,1094,'x']]),P);
  holes('cpuled',[[1203,['x','g','x','x','x','x']],[1278,['x','g','x','x','Y','Y']]].flatMap(([x,c])=>c.map((q,i)=>[x,1049+i*22.6,q])),P);
  {const l=[];for(let j=0;j<15;j++)for(let i=0;i<65;i++){const x=133+i*17.9+(j%2?0:8.9);if(x<1294)l.push(P(x,1369+j*15.3))}part('pvent',(()=>{const g=new T.Group;vents(g,l,2.05,3.12);cover.add(g);return g})(),{zoom:10})}
  holes('psuled',[713,1291].flatMap(x=>[1490,1505,1520].map(y=>[x,y,'o'])),P);
  /* rear */
  put(r,rb(441,264,1.6,1,alu,.3),[0,0],0);const z=1.6;
  const row=['cpu','cpu','rj:cat5','coax','rj:cat5','coax','rj:aes','rj:cat5','rj:cat5','coax',...Array(7).fill('rj:aio'),'coax','gpi','gpi'];
  row.forEach((t,i)=>{const [a,id]=t.split(':');put(r,rear(a,id),Q(i<2?[128,232][i]:324+82*(i-2),391.5),z)});
  const hex=(x0,x1,y0,y1,skip=()=>0)=>{const l=[];let j=0;for(let y=y0;y<=y1;y+=15.45,j++)for(let x=x0+(j%2?9.3:0);x<=x1;x+=18.6)if(!skip(x,y))l.push(Q(x,y));return l};
  part('rvent',(()=>{const g=new T.Group;vents(g,[...hex(88,672,806,1056),...hex(1173,1756,804,1056,(x,y)=>x>1500&&y<1000&&(x<1614||x>1664))],1.75,z+.08);r.add(g);return g})(),{zoom:12});
  for(const [x,n] of [[1557,1],[1725,2]]){const g=put(r,inlet(),Q(x,903),z);g.add(clip());part('mains',g,{zoom:5});text(r,'PSU '+n,Q(x-(n>1?0:0),1035),2.4,{c:'#3a3d40',z:z+.4})}
  part('asm',put(r,asm(),Q(837,903),z),{zoom:5});{const g=put(r,rb(29.5,80,1.4,.8,alu2,.25),Q(963,903),z);for(const y of [-36.6,36.6])put(g,scw(2.2),[-4.5,y],1.5)}
  part('psual1',put(r,dsub(9,1),Q(957,833),z+1.5),{zoom:4});part('psual2',put(r,dsub(9,1),Q(957,968),z+1.5),{zoom:4});for(const [n,y] of [[1,833],[2,968]]){const o=k.text('Alarm '+n,{h:2*S,color:'#3a3d40'});o.rotation.z=Math.PI/2;put(r,o,Q(1000,y),z+1.7)}
  for(const [x,y] of [[185,780],[387,779],[590,777],[1249,775],[1452,775],[1655,773],[622,730],[1216,727],[623,1088],[1218,1086],[694,912],[1146,909]])put(r,scw(2.5),Q(x,y),z);
  for(const [x,y] of [[67,58],[619,54],[1213,51],[1768,49],[60,111],[1776,102],[59,297],[1777,288],[59,491],[1778,483],[61,677],[1778,668],[68,731],[1773,723],[755,783],[755,905],[755,1025],[1044,783],[1044,903],[1044,1024],[68,1090],[1775,1083]])put(r,(()=>{const g=new T.Group;g.add(cyl(1.9,.5,blk));return g})(),Q(x,y),z);
 }else{
  const s4=model=='64',P=s4?(x,y)=>[(x-849)/3.444,(596.5-y)/3.5]:(x,y)=>[(x-845.5)/3.43,(167-y)/3.6];
  const Ly=s4?[434,508,582,656,730]:[78,152,228],Ry=s4?[434,508,582]:[78],C=s4?[667,755]:[152,254],lx=[400,429,454],rx=[956,985,1010,1037,1064,1092],px=s4?[1475,1500,1525]:[1485,1510,1535],py=s4?[589,756]:[152,254];
  /* cards lie on their side: red light at the left */
  const lay=(o,x,y)=>put(inside,turn(o,Math.PI/2),[P(x,0)[0]+15,P(0,y)[1]-4.6],0);
  Ly.forEach((y,i)=>lay(card(i==0?'cgpi':'ccl',i==0?'gpi':'cl'),429,y));if(s4){}Ry.forEach(y=>lay(card('ccl','cl'),985,y));C.forEach(y=>lay(card('ccpu','cpu'),985,y));
  part('fan',put(inside,rb(33,H-8,150,.8,alu2,.4),[-200,0],-156),{zoom:7});text(inside,'FAN',[-200,0],7,{c:'#3a3d40',z:-5.8});
  py.forEach((y,i)=>{const h=H/2-5,g=new T.Group,Y=(i?-1:1)*(H/4-.8);put(g,rb(86,h,150,1,alu2,.5),[172,Y],-157);const e=k.mesh(new T.TorusGeometry(6*S,1.1*S,8,20,Math.PI),steel);e.rotation.z=Math.PI/2;put(g,e,[133,Y],-6);text(g,'PSU '+(i+1),[158,Y-h/2+7],5,{c:'#3a3d40',z:-6.8});const q=new T.Group;px.forEach(x=>put(q,dot(led.G,1.6),P(x,y),0));put(g,q,[0,0],-7);inside.add(g);part('psu',g,{zoom:7});part('psuled',q,{zoom:3.4})});
  for(const y of [-1,1])put(inside,rb(431,4,8,.4,alu2,.3),[0,y*(H/2-3)],-9);
  part('panel',put(cover,rb(431,H-5,3,1,olive,.4),[0,0],0),{zoom:s4?12:11});for(const [x,y] of s4?[[450,387],[1267,387],[450,812],[1267,812]]:[[451,36],[1260,34],[451,303],[1260,303]])put(cover,knurl(),P(x,y),2);
  text(cover,'ARTIST '+model,s4?P(1395,455):P(1390,100),8,{c:'#15181a',z:3.1});
  holes('clled',[...Ly.flatMap(y=>lx.map((x,i)=>[x,y,'xgx'[i]])),...Ry.flatMap(y=>rx.slice(0,3).map((x,i)=>[x,y,'xgx'[i]]))],P);
  holes('cpuled',C.flatMap((y,n)=>rx.map((x,i)=>[x,y,s4&&!n?'xgxxYY'[i]:'xgxxxx'[i]])),P);holes('psuled',py.flatMap(y=>px.map(x=>[x,y,'Y'])),P);
  /* rear. photo scale 4.03 px per mm */
  put(r,rb(441,H,1.6,1,alu,.3),[0,0],0);const z=1.6,X=x=>(x-887)/3.943,Y=s4?y=>(593-y)/4.03+6.3:y=>(167-y)/4.03+3,rc=(o,x,y)=>put(r,turn(o,-Math.PI/2),[X(x),Y(y)],z);
  const L=663,G=1301;
  if(s4){[[()=>rear('coax'),L,413],[()=>rear('rj','rjany'),L,496],[()=>rear('rj','rjany'),L,577],[()=>rear('cpu'),L,665],[()=>rear('cpu'),L,766],[()=>rear('gpi'),G,415],[blank,G,496],[()=>rear('coax'),G,577],[()=>rear('coax'),G,657],[()=>rear('coax'),G,738]].forEach(([o,x,y])=>rc(o(),x,y))}
  else[[()=>rear('rj','rjany'),L,67],[()=>rear('cpu'),L,157],[()=>rear('cpu'),L,258],[()=>rear('gpi'),G,65],[()=>rear('rj','rjany'),G,146],[()=>rear('coax'),G,227]].forEach(([o,x,y])=>rc(o(),x,y));
  part('asm',rc(asm(),172,s4?757:256),{zoom:5});
  [2,1].forEach((n,i)=>{const y=s4?[628,758][i]:[118,246][i],p=[X(1677),Y(y)];part('psual'+n,put(r,dsub(9,1,1),p,z),{zoom:4});const o=k.text('Alarm '+n,{h:2*S,color:'#3a3d40'});o.rotation.z=Math.PI/2;put(r,o,[p[0]+10.5,p[1]],z+.1)});
  [[-194,1],[-155.5,2]].forEach(([x,n])=>{const y=s4?2:18.5,g=turn(turn(R.iec(28,20),0),.62);part('mains',put(r,g,[x,y],z),{zoom:4.5});text(r,'PSU '+n,[x+(s4?-2:-2),s4?y+21:y+17.5],2.4,{c:'#3a3d40',z:z+.1})});
  for(const x of [70,188,306,388,568,757,935])put(r,scw(1.6),[X(x),-H/2+4.5],z);for(const x of [1022,1200,1388,1568])put(r,scw(1.6),[X(x),Y(s4?793:285)],z);
 }
};
