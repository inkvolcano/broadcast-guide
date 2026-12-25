/* AJA FSG module in 3D on its host card. Places in mm from the top left corner of the module, measured on a straightened photo of AJA (GenLock_1.png on the product page).
   The scale comes from the two screws: they fit the two metal rings on the R20AD and R20CE cards. Needs parts.js, ogcard.js, r-cards-data.js, r-cards.js. */
const FSG={L:74,H:54.6,scr:[[8.95,41.9],[67.95,5.5]],org:{r20ad:[82.05,20.4],r20ce:[98,2.1]},gap:8.5,t:0,put:null};
{const C=(x,y,v,k=1)=>v?[x-.65,y-.7,1.3,1.4,k]:[x-.7,y-.65,1.4,1.3,k],R=(x,y,v)=>C(x,y,v,0);
FSG.card={L:FSG.L,H:FSG.H,gold:0,tab:0,outline:[[0,0],[74,0],[74,54.6],[0,54.6]],
 smd:[R(4.6,1.9),R(4.6,4.3),C(4.2,6.7),R(4.2,9),C(4,11.4),C(10.2,13.8),C(10.2,16.5),C(4.1,18),R(23,43),R(23,45.3),R(43.5,45.8),C(47.5,45.8),C(43.5,48.2),R(47.5,48.2),C(15,3.6,1),C(17.5,3.6,1),C(28.3,4.1,1),C(33.4,4.2,1),C(60.2,4.3,1),R(15.1,8,1),R(17.6,8,1),C(27.8,12,1),R(27.7,17,1),C(3.5,48.9,1),C(63.3,48.4,1)],
 parts:[{t:'trace',x:37,y:27.3},{t:'so',x:10.9,y:7.1,w:4,h:10,n:8,d:'h'},{t:'so',x:23.3,y:4.8,w:4.4,h:5.4,n:7,d:'h'},{t:'so',x:23.3,y:49.5,w:3.9,h:4.9,n:4,d:'h'},{t:'so',x:31,y:26.8,w:1.4,h:2,n:3,d:'h'},{t:'so',x:16.3,y:15,w:3.2,h:1.6,n:4,d:'w'},
  {t:'tsop',x:47,y:9.3,w:22.2,h:10.3,id:'sdram'},{t:'tqfp',x:46.4,y:31.8,w:20,h:20,id:'fpga'},{t:'clk',x:23.8,y:14.3,w:5,h:7},{t:'clk',x:68.8,y:46.9,w:5,h:7},
  {t:'btant',x:26,y:22.7,w:7.6,h:4.2,b:'r'},{t:'btant',x:57.8,y:49.8,w:7.6,h:4.2,b:'r'},{t:'btant',x:5.8,y:26.3,w:4.2,h:7.6,b:'u'},{t:'btant',x:16.7,y:49.2,w:4.2,h:7.6,b:'u'},
  {t:'fb',x:15,y:19.7},{t:'fb',x:8.4,y:35.7},{t:'fb',x:17,y:40.2},{t:'smc',x:5.8,y:14.8,w:3.8,h:3},{t:'reg',x:8.8,y:49.2},{t:'jtag',x:34.2,y:49.4,id:'j1',zoom:4},{t:'tag',x:69,y:26,w:7.8,h:29,id:'tag'}],
 silk:{mw:1,rect:[[28,46.7,40.6,51.9],[35,20.2,57.9,43.4]],text:[['AJA VIDEO',66,9.6,1.7,0,'center'],['MODEL FSG',61.7,12,1.2,0,'left'],['1004',61.7,13.8,1.2,0,'left'],
  ...[['R1',1.6,2],['R2',1.6,4.3],['C1',1.6,6.7],['R3',1.6,9.1],['C2',1.6,11.4],['C3',1.7,18],['U1',9.9,1],['C6',15,1],['C7',17,1],['U2',22.7,1],['C10',28,1.6],['C13',31.2,4.3],['C16',60,1.4],['C5',12.9,13.1],['RN1',17.3,12.1],['R4',15.1,11],['R5',17.9,10.6],['C11',27.6,9.6],['R8',29.3,17.1],['U3',22.9,19],['U6',58.7,15.3],['U8',34.3,20.3],['C12',24.8,25.9],['U7',30.9,28.5],['FB1',16.8,22.4],['C4',2.7,32],['FB2',12.6,34],['FB3',14.3,37.6],['C9',15.2,43.3],['C8',3.5,46.3],['U4',11.4,46.3],['R6',25.6,42.8],['R7',25.6,45.3],['U5',22.6,53.1],['J1',27.2,53],['R9',40.7,45.7],['C15',50.3,45.8],['C14',44.5,50.1],['R10',48.4,50.1],['C17',56.9,46.2],['C18',63.3,51.3],['U9',68.1,41.9],['+',1.9,21.3],['+',29.6,20.2],['+',13,43.6],['+',61.3,47]].map(([t,x,y])=>[t,x,y,.95,0,'center'])]}};
}
function FSG_BUILD(k,id){
 const a=RCARD(k,id,{rear:1}),live=RCARD.live,s=.04,old=OGCard.more,L=261.6,HH=78.7;
 OGCard.more=q=>{const {P,M,G,col}=q,{put,rb,cy,bx,rg,NI,GOLD,HOLE}=P,T=k.T,u=P.u,tin=M.tin,mark=(g,t,h,x,y,z,r,c='#8c8570')=>{const m=P.flat(P.text(t,h,{color:c,w:600}));m.rotation.z=r;put(g,m,x,y,z)},legs=(l,m)=>{const g=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m||M.leg,l.length),o=new T.Matrix4;l.forEach((p,i)=>{o.makeScale(u(p[2]),u(p[3]),u(p[4]));o.setPosition(u(p[0]),u(p[1]),u(p[4]/2));g.setMatrixAt(i,o)});return g};
  return {...old(q),
  // memory: 27 pins on each long side
  tsop(p){const g=G(),l=[];for(let i=0;i<27;i++)for(const v of [-1,1])l.push([(i-13)*.8,v*(p.h/2+.4),.36,.95,.4]);g.add(legs(l));put(g,rb(p.w,p.h,1,.15,M.ic,.08),0,0,.1);put(g,cy(.6,.02,M.blk,{seg:20}),p.w/2-1.6,p.h/2-1.5,1.1);mark(g,'SAMSUNG 640',1.25,1.2,-2.6,1.13,Math.PI);mark(g,'K4S641632H-UC75',1.25,1.2,0,1.13,Math.PI);return g},
  // 144 pins, 36 on each side
  tqfp(p){const g=G(),l=[];for(let i=0;i<36;i++){const o=(i-17.5)*.5;for(const v of [-1,1]){l.push([o,v*(p.h/2+.45),.22,1.1,.4],[v*(p.w/2+.45),o,1.1,.22,.4])}}g.add(legs(l));const c=1.2,w=p.w/2,h=p.h/2;put(g,P.holed([[-w+c,-h],[w-c,-h],[w,-h+c],[w,h-c],[w-c,h],[-w+c,h],[-w,h-c],[-w,-h+c]],[],1.4,M.ic,.1),0,0,.1);put(g,cy(.5,.02,M.blk,{seg:20}),-w+2.3,h-2.3,1.5);mark(g,'XILINX',2.1,5.2,-.4,1.53,-Math.PI/2);mark(g,'SPARTAN',2.1,2.2,.2,1.53,-Math.PI/2);['XC2S30','TQG144AMS0705','A3065593A','5C'].forEach((t,i)=>mark(g,t,1.2,-.4-i*2,[4.6,1.6,3,6.6][i],1.53,-Math.PI/2));return g},
  // oscillator in a ceramic case with a metal lid
  clk(p){const g=G();g.add(rb(p.w,p.h,.9,.2,M.blk));put(g,rb(p.w-.1,p.h-.1,.4,.5,GOLD,.05),0,0,.9);put(g,rb(p.w-.7,p.h-.7,.25,.5,col('#c9c6c0',{metalness:.55,roughness:.45}),.06),0,0,1.25);for(const x of [-1,1])for(const y of [-1,1])put(g,bx(.9,1.2,.3,tin),x*(p.w/2-.2),y*p.h*.36,.15);return g},
  btant(p){const g=G(),r=p.b=='r',c=G(),w=r?p.w:p.h,h=r?p.h:p.w;c.add(rb(w,h,2.7,.25,M.ic,.18));put(c,bx(1.1,h*.96,.04,col('#7f9fce')),w/2-.8,0,2.72);for(const v of [-1,1])put(c,bx(1.3,h*.62,.9,tin),v*(w/2+.15),0,.45);if(r){mark(c,'100',1.25,1.1,0,2.75,-Math.PI/2,'#a9c0e6');mark(c,'10v',1.25,-1.2,0,2.75,-Math.PI/2,'#a9c0e6')}else{mark(c,'100',1.25,.9,0,2.75,-Math.PI/2,'#a9c0e6');mark(c,'10v',1.25,-1.3,0,2.75,-Math.PI/2,'#a9c0e6');c.rotation.z=Math.PI/2}g.add(c);return g},
  fb(){const g=G();g.add(rb(4.4,1.9,1.5,.15,M.ic,.1));for(const [x,y] of [[-2.6,0],[0,1.2],[2.6,0]])put(g,bx(x?1:1.2,x?1.5:.9,.7,tin),x,y,.35);return g},
  reg(){const g=G();g.add(rb(6.6,3.6,1.7,.2,M.ic,.15));put(g,bx(3.1,1.9,.35,tin),0,2.6,.3);for(const x of [-1,0,1])put(g,bx(.75,1.7,.35,tin),x*2.3,-2.5,.3);return g},
  jtag(){const g=G();for(let i=0;i<5;i++)for(let j=0;j<2;j++){const x=(i-2)*2.54,y=(j-.5)*-2.54;if(!i&&j)put(g,bx(1.5,1.5,.05,tin),x,y,.03);else put(g,rg(.78,.45,.05,tin),x,y,.02);put(g,cy(.45,.03,HOLE,{seg:18}),x,y,.05)}return g},
  // copper lines and through holes, about as in the photo
  trace(){const g=G(),m=P.paint('#0f5236',.5),l=[],seg=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),o=bx(n,.16,.03,m);o.rotation.z=Math.atan2(-dy,dx);put(g,o,(a[0]+b[0])/2-37,27.3-(a[1]+b[1])/2,.02)};
   for(let i=0;i<11;i++){const y=24+i*.62,z=31.4+i*.56;seg([8.8,y],[14.5,y]);seg([14.5,y],[14.5+z-y,z]);seg([14.5+z-y,z],[34.8,z])}for(let i=0;i<14;i++){const x=39+i*1.1;seg([x,16.2],[x,20])}seg([12,41],[27,41]);seg([27,41],[30.5,44.5]);seg([30.5,44.5],[41,44.5]);
   for(const [x,y] of [[8,23.2],[8,24.2],[8,26.2],[8,27.5],[8,28.6],[8,29.7],[8,31],[12.4,23.6],[13.8,25.7],[12,26.7],[13.8,28.3],[12,29],[12,30.7],[9.3,31.8],[7.8,18],[7.7,20],[8.9,21.2],[35.6,17.2],[41.5,17.2],[44,17.2],[46.3,17.2],[50.2,17.2],[56.7,17.2],[46,19.3],[62.5,25.8],[62.5,27.3],[62.5,28.9],[62.5,30.5],[62.5,32],[58.6,31.6],[58.6,32.8],[61.4,38.2],[58.7,36.5],[33.8,30.6],[33.8,35],[33.8,39.3],[33.8,40.9],[28.7,26.2],[28.7,27.6],[28.7,30.1]]){put(g,rg(.42,.2,.04,tin),x-37,27.3-y,.03);put(g,cy(.2,.02,HOLE,{seg:12}),x-37,27.3-y,.05)}return g},
  tag(p){const g=G();g.add(rb(p.w,p.h,.12,1,M.wht));mark(g,'AJA',4.6,1.4,7.2,.15,-Math.PI/2,'#3a4048');mark(g,'www.aja.com    TEL: 530-274-2048',1.35,-2,-.4,.15,-Math.PI/2,'#3a4048');return g}}};
 const b=OGCard(k,{card:FSG.card,pcb:'#07402b',s});OGCard.more=old;RCARD.live=live;
 const P=AJAParts(k,s),{put,rb,cy,bx,rg,NI,HOLE}=P,T=k.T,u=P.u,G=()=>new T.Group,Z=1.6+FSG.gap,x=v=>v-FSG.L/2,y=v=>FSG.H/2-v,mod=k.group(a.root,0,0,0);mod.add(b.root);
 const cream=k.mat('#cfc297',{roughness:.6,metalness:0});
 for(const [n,[sx,sy]] of FSG.scr.entries()){const g=G();put(g,cy(3.1,.7,NI,{seg:40}),0,0,1.6);const d=k.mesh(new T.SphereGeometry(u(4.05),40,14,0,Math.PI*2,0,.87),NI);d.rotation.x=Math.PI/2;put(g,d,0,0,-.35);for(const r of [.3,.3+Math.PI/2]){const c=bx(3,.75,.7,HOLE);c.rotation.z=r;put(g,c,0,0,3.42)}
  put(mod,g,x(sx),y(sy),0);k.part('scr'+(n+1),g,{zoom:4,press:0});
  const f=G();put(f,cy(2.5,FSG.gap-2.2,NI,{seg:6}),0,0,-(FSG.gap-2.2));put(f,cy(1.3,3.4,NI,{seg:18}),0,0,-FSG.gap-1.4);put(mod,f,x(sx),y(sy),0)}
 // plugs under the module that go into the two connectors of the card
 for(const sx of [8.95,67.95]){const g=G();g.add(bx(4.6,20.6,3.2,cream));g.children[0].position.z=u(-1.6);put(g,bx(2,18.4,4,cream),0,0,-5);put(mod,g,x(sx),y(24),0)}
 k.part('fsg',mod,{zoom:7,press:0,at:[0,0,u(2)]});
 const [ox,oy]=FSG.org[id],hx=ox+FSG.L/2-L/2,hy=HH/2-(oy+FSG.H/2);
 // the two connectors on the card
 const mz=k.group(a.root,u(hx),u(hy),u(1.6));for(const sx of [8.95,67.95]){const o=bx(6,22.5,5.2,k.mat('#000000',{transparent:true,opacity:0}));o.castShadow=false;put(mz,o,x(sx),y(24),2.6)}k.part('mez',mz,{zoom:6,press:0,at:[u(-29.5),u(3),u(5)]});
 FSG.put=t=>{const l=Math.min(1,t*2),v=Math.max(0,t*2-1);mod.position.set(u(hx),u(hy+(FSG.H/2+HH/2+9-hy)*v),u(Z+22*l))};FSG.put(FSG.t);
 return a}
