/* Apantac TAHOMA MiniQ, in mm. Front and back measured in the photos of figures 1 to 4. The front plate is 133.4 mm long (table on p. 11), the case behind it about 122 mm.
   The module is drawn lying down; in the 3 RU frame the same module stands with PS 1 and PS 2 at the top. */
function MiniQModel(k,id){
 const fr=id=='frame',s=fr?.034:.1,P=AJAParts(k,s),A=ApantacParts(k,P),{u,put,rb,cy,bx,rg,flat,NI,HOLE}=P,G=A.G,z=v=>({zoom:u(v)}),AL=P.paint('#a0a3a5',.42),AL2=P.paint('#929598',.5),B='#1f2ea0',K='#26282a',L='#33363a';
 const part=(i,g,o,x,y,Z,o2)=>{k.part(i,o,o2);put(g,o,x,y,Z);return o},tx=(g,t,h,x,y,c=K,r=0,w=600)=>{const o=P.text(t,h,{color:c,w});o.rotation.z=r;return put(g,o,x,y,.1)},V=Math.PI/2,up=fr?1:0;
 /* front plate, origin = middle of the plate */
 const front=()=>{const g=G(),f=(x,y)=>[(x-901)*.0752,(308.5-y)*.0752],pl=rb(133.4,43.1,2.2,1.6,AL,.3);put(g,pl,0,0,-2.2);
  for(const x of[-63.2,62.9]){const q=G();q.add(cy(3.4,3.6,NI,{seg:40}));const b=bx(5.6,.7,.12,HOLE);b.rotation.z=.8;put(q,b,0,0,3.6);part('lock',g,q,x,0,0,z(70))}
  part('ps2',g,A.lens(3.3),...f(173,110),0,z(60));part('ps1',g,A.lens(3.3),...f(173,246),0,z(60));tx(g,'PS 2',2.3,...f(97,106),K,V);tx(g,'PS 1',2.3,...f(97,230),K,V);
  {const q=G();q.add(A.fan(19,{cut:18,z:2.4}));for(const[x,y]of[[292,97],[725,95],[294,528],[725,525]]){const p=f(x,y),c=f(510,308);put(q,A.cross(3.2),p[0]-c[0],p[1]-c[1],0)}part('fan',g,q,...f(510,308),0,z(110))}
  for(const[i,x,t,tX]of[['tin',917,'t-LINK IN',855],['tout',1159,'t-LINK OUT',1218]]){const q=G();q.add(P.holed(P.rr(5.6,16,.3),[P.rr(3.9,14.6,.2)],.7,NI,.1));put(q,bx(4,14.7,.1,HOLE),0,0,.06);for(const y of[-4.4,4.4])put(q,bx(1,5.4,.5,NI),-1.6,y,.1);put(q,A.cross(2.4,1),0,14.1,0);put(q,A.cross(2.4,1),0,-14.1,0);part(i,g,q,...f(x,300),0,z(70));tx(g,t,1.9,...f(tX,298),K,V)}
  {const q=G();put(q,flat(rb(8.1,19.9,.06,1.5,HOLE,0)),0,0,0);q.add(A.handle(33,16,2.9));part('handle',g,q,...f(1033,308),0,z(90))}
  tx(g,'MiniQ',2.6,...f(1365,100));tx(g,'APANTAC',2.5,...f(1475,533),B,0,700);return g};
 /* back, origin = middle of the case. dc = with the part for the 12 V plugs */
 const back=dc=>{const g=G(),f=(x,y)=>[(x-440.5)*.1437,(165-y)*.1437],l=(t,x,y,h=2,r=0)=>tx(g,t,h,...f(x,y),L,r);
  if(!dc)put(g,rb(99.6,41,1.6,.5,AL,.2),(23+710-881)/2*.1437,0,-1.5);
  [103,240,372,505].forEach((x,i)=>{part('in'+(i+1),g,P.bnc(15.5),...f(x,93),0,z(70));l((i+1)+' IN',x-50,38)});
  [['ip',112,'IP'],['gpi',247,'GPI'],['rs',381,'RS232'],['out',514,'OUT']].forEach(([i,x,t])=>{const q=i=='ip'?P.rj45(17,14,'#8a6a1c','#5f7f3a'):P.rj45(17,14,'#8b8d8f','#8b8d8f');if(i=='gpi'||i=='rs'){const c=P.dk('#1a1b1c',.6);put(q,rb(12.4,8.8,1.2,.4,c,.1),0,-.2,1.5);put(q,bx(12,.5,.1,HOLE),0,-.6,2.75)}part(i,g,q,...f(x,206),0,z(70));l(t,x,272)});
  {const j=G();j.add(rg(3.4,1.9,1.2,NI));put(j,cy(1.9,.1,HOLE),0,0,.03);part('aa',g,j,...f(643,72),0,z(50));l('AA-OUT',645,108)}
  for(const x of[618,672])put(g,flat(cy(1.5,.08,HOLE,{seg:24})),...f(x,137),0);l('SDI-OUT',648,186);part('sdi',g,P.bnc(15.5),...f(645,252),0,z(70));
  if(dc){put(g,bx(.35,41,.12,HOLE),...f(710,165),0);[['dc1',85,42],['dc2',212,166]].forEach(([i,y,ty],n)=>{part(i,g,A.dc(3.9),...f(780,y),0,z(60));l('12V DC '+(n+1),785,ty)})}return g};
 if(!fr){const D=200,root=k.group(null,0,u(-21.5),0),c=G();put(c,rb(122.3,42,D,.6,AL2,.2),0,21.5,-D/2);put(c,rb(122.5,1,D-1,.4,AL,.1),0,42.2,-D/2);k.part('case',c,z(260));root.add(c);put(root,front(),0,21.5,D/2+2.2);const b=back(1);b.rotation.y=Math.PI;put(root,b,0,21.5,-D/2-.05);return}
 /* ---- 3 RU frame, 445 x 132.5 mm ---- */
 const W=445,H=132.5,D=330,root=k.group(null,0,u(-H/2),0),c=G();
 {const sh=(w,h,d,x,y,q)=>put(c,bx(w,h,d,AL2),x,y,q);sh(W,1.4,D,0,H-.7,0);sh(W,1.4,D,0,.7,0);sh(1.4,H-2.8,D,-W/2+.7,H/2,0);sh(1.4,H-2.8,D,W/2-.7,H/2,0);sh(1.4,H-2.8,D-6,-130.4,H/2,0);
  put(c,rb(89,H-3,2,.4,AL2,.15),-175.6,H/2,D/2-3);const bp=P.holed(P.rr(W-2.8,H-2.8,.3),[...Array(8)].map((_,i)=>P.rr(41.5,97.5,.4,(75+i*109.6-577)*.3959,56.3-H/2)),1.6,AL2,.1);bp.rotation.y=Math.PI;put(c,bp,0,H/2,-D/2+1.6);k.part('case',c,z(560));root.add(c)}
 const f=G();put(root,f,0,0,D/2+1.8);for(let i=0;i<8;i++){const x=(339+i*124.4-646)*.3526,m=front();m.rotation.z=-V;put(f,m,x,H/2,0);const n=G();n.add(flat(rb(.01,.01,.01,.001,AL,0)));m.scale.set(.985,.985,1)}
 for(const[n,y]of[['a',103.4],['b',34.4]]){const g=G(),q=(x,py)=>[(x-149)*.3526,(95-py)*.3505];put(g,rb(88,56,1.8,.6,AL,.2),0,0,-1.8);put(g,A.lens(3),...q(54,56),0);const sw=G();sw.add(rb(10.6,22,1,.8,P.PLB,.2));const t=rb(7.4,16,2.4,.6,P.dk('#0d0e0f',.5),.3);t.rotation.x=.12;put(sw,t,0,0,.6);put(sw,P.text('I',3,{color:'#eceeee'}),0,4,3.8);put(sw,P.text('O',3.4,{color:'#eceeee'}),0,-4.4,3.1);part('sw',g,sw,...q(54,112),0,z(80));
  for(const x of[84,110,124,138])put(g,flat(rb(2.9,19.3,.06,1.4,HOLE,0)),...q(x,103),0);{const h=A.handle(30,20,2.8);put(g,h,...q(93,104),0)}{const w=G();w.add(A.fan(16.6,{z:2.2}));for(const[x,yy]of[[165,57],[254,57],[165,150],[254,150]])put(w,A.cross(2.8,1),(x-210)*.3526,(103-yy)*.3505,0);put(g,w,...q(210,103),0)}for(const x of[80,217])put(g,A.cross(2.2,.9),...q(x,22),0);k.part('psu',g,z(150));put(f,g,-175.2,y,.4)}
 for(const x of[50,249])put(f,A.cross(2.2,.9),(x-646)*.3526,(390-192)*.3505,-.9);
 const b=G();b.rotation.y=Math.PI;put(root,b,0,0,-D/2-.1);const bp=(x,y)=>[(x-577)*.3959,(355-y)*.3886];
 for(let i=0;i<8;i++){const m=back(0);m.rotation.z=V;put(b,m,(75+i*109.6-577)*.3959,67,.1);for(const y of[46,66])put(b,flat(rb(19,3,.06,1.5,HOLE,0)),...bp(86+i*108.4,y),.02)}
 for(const y of[29,52,208,232])for(const x of[948,1015,1083])put(b,flat(rb(20,3,.06,1.5,HOLE,0)),...bp(x,y),.02);for(const x of[925,1105])put(b,A.cross(2.2,.9),...bp(x,174),0);
 for(const[x,y]of[[1016,109],[1021,289]]){part('ac',b,A.iec(31,23,{d:21,up:26,r:3.4}),...bp(x,y),0,z(110));tx(b,'90-250 VAC',2.1,...bp(x,y-39),L)}
}
