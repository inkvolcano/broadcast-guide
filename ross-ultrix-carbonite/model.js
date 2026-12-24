/* Ross Ultrix Carbonite: SDPE switcher blades in an Ultrix FR5-NS or FR2 frame. Drawn in millimetres, scaled by S.
   What sits where: the Installation and Cabling sheet 4843DR-200 (both rear sides and the SDPE blade).
   Distances: the frame drawings in the Ultrix Installation Guide 2101DR-003 and in the HyperMax Configuration Guide 4849DR-100, which shows the same blade.
   The front and the case are the ones from the guide ross-ultrix (sizes from the Ultrix Installation Guide, photos of the maker). */
const UC_S=1/44,UC_W=444.5,UC_BW=415.4;
const UC={
 fr5:{h:221,ns:1,big:1,slots:['hdbnc','hdbnc','hdbnc','hdbnc','hdbnc','sdpe','sdpe','sdpe','sdpe'],lcd:[319.5,.502],joy:[358.7,.502],led:[401,411.4,12],logo:[99.6,.489,24],ear:[-104.15,-59.7,59.7,104.15],fans:[[-86,-43,0,43,86]],
  edge:[[189,.99],[192.1,.961],[194.9,.932],[198.8,.902],[201.7,.873],[203.6,.844],[210.3,.815],[217,.786],[218.9,.757],[219.9,.728],[220.8,.699],[221.1,.67],[221.2,.641],[221.1,.612],[220.8,.583],[219.9,.554],[218.9,.525],[217.2,.496],[216,.471],[213.1,.442],[211.2,.413],[208.4,.384],[204.9,.355],[201.3,.326],[196.9,.297],[192.1,.268],[186.3,.239],[179.6,.21],[172,.18],[162.4,.151],[150.9,.122],[138.4,.093],[120.2,.064],[94.4,.035],[88.6,.006]]},
 fr2:{h:88.4,ns:1,slots:['sdpe','hdbnc','sdpe'],
  edge:[[224.8,.984],[225.7,.941],[229.5,.887],[230.4,.844],[233.2,.801],[236.9,.758],[240.7,.704],[241.4,.661],[241.6,.618],[241.6,.565],[240.7,.522],[239.7,.478],[238.8,.435],[236,.382],[234.1,.339],[231.3,.296],[226.7,.242],[222,.199],[215.5,.156],[205.2,.113],[185.6,.059],[167,.016]],
  lcd:[318,.5],joy:[354.4,.5],led:[401,410.4,11],logo:[104,.48,24],ear:[-38.1,38.1],fans:[[-21,21]]}
};
/* everything the two frames share. BH: height of one blade */
function ucTools(k,BH){
 const T=k.T;
 const BLK='#0e0f10',SIL=k.mat('#c9cccd',{metalness:.35,roughness:.5}),DRK=k.mat('#29282c',{metalness:.2,roughness:.6}),MET=k.mat('#c3c8ca',{metalness:.8,roughness:.3}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),HOLE='#08090a',WHT=k.mat('#e9ebea',{roughness:.7});

 /* merge the pieces of a group into one mesh per material, so hundreds of connectors stay fast */
 const fuse=g=>{g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map;g.traverse(o=>{if(o.isMesh)(by.get(o.material)||by.set(o.material,[]).get(o.material)).push(o)});
  const out=new T.Group;out.position.copy(g.position);out.rotation.copy(g.rotation);
  for(const [m,l] of by){const P=[],N=[];for(const o of l){const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(inv.clone().multiply(o.matrixWorld));P.push(q.attributes.position.array);N.push(q.attributes.normal.array)}
   const cat=a=>{const r=new Float32Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){r.set(x,i);i+=x.length}return r};
   const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(cat(P),3));b.setAttribute('normal',new T.BufferAttribute(cat(N),3));const e=new T.Mesh(b,m);e.castShadow=e.receiveShadow=true;out.add(e)}
  return out};
 /* printing on a panel: one see-through sheet, drawn in millimetres from the top left corner */
 const ink=(w,h,draw,ppm=9)=>{const c=document.createElement('canvas');c.width=Math.min(4096,Math.round(w*ppm));const s=c.width/w;c.height=Math.round(h*s);const g=c.getContext('2d');g.scale(s,s);g.textAlign='center';g.textBaseline='middle';draw(g,(t,x,y,z,col='#141617',al='center',wt=600)=>{g.font=wt+' 40px "Barlow Semi Condensed",Barlow,Arial,sans-serif';g.save();g.translate(x,y);g.scale(z/29,z/29);g.textAlign=al;g.fillStyle=col;g.fillText(t,0,0);g.restore()});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;return m};
 const usbInk=(g,x,y,c,a=0)=>{g.save();g.translate(x,y);g.rotate(a);g.strokeStyle=g.fillStyle=c;g.lineWidth=.3;g.beginPath();g.moveTo(-2.6,0);g.lineTo(2.2,0);g.moveTo(-1.4,0);g.lineTo(-.4,-1.1);g.lineTo(.6,-1.1);g.moveTo(-.4,0);g.lineTo(.6,1.1);g.lineTo(1.2,1.1);g.stroke();g.beginPath();g.moveTo(2,-.8);g.lineTo(3.4,0);g.lineTo(2,.8);g.fill();g.beginPath();g.arc(-2.7,0,.65,0,7);g.arc(.7,-1.1,.6,0,7);g.fill();g.fillRect(1,.6,1.1,1.1);g.restore()};
 const warnInk=(g,x,y,c)=>{g.strokeStyle=g.fillStyle=c;g.lineWidth=.3;g.lineJoin='round';g.beginPath();g.moveTo(x,y-1.7);g.lineTo(x+1.8,y+1.3);g.lineTo(x-1.8,y+1.3);g.closePath();g.stroke();g.fillRect(x-.16,y-.8,.32,1.1);g.fillRect(x-.16,y+.55,.32,.32)};
 const earthInk=(g,x,y,c)=>{g.strokeStyle=c;g.lineWidth=.32;g.beginPath();g.arc(x,y,2.1,0,7);g.moveTo(x,y-1.4);g.lineTo(x,y+.2);for(const [w,d] of [[1.4,.2],[1,.7],[.5,1.2]]){g.moveTo(x-w,y+d);g.lineTo(x+w,y+d)}g.stroke()};

 /* ---- connectors, all seen from the front, back at z=0 ---- */
 const bnc=(r=3.68,MT=MET)=>{const g=new T.Group;g.add(k.cyl(r,1.6,MT,{seg:24}));g.add(k.cyl(r*.86,9,MT,{seg:24}));k.put(g,k.cyl(r*.58,.12,HOLE,{seg:20}),0,0,8.95);k.put(g,k.ring(r*.4,r*.24,.5,WHT),0,0,8.9);k.put(g,k.cyl(r*.15,1,GOLD,{seg:8}),0,0,8.6);for(const s of [-1,1])k.put(g,k.box(.7,1.1,1.2,MT),0,s*(r*.86+.45),6.4);return g};
 const row=(xs,y,r)=>{const g=new T.Group;for(const x of xs)k.put(g,bnc(r),x,y,0);return fuse(g)};
 const rj=(rot,la='#2fbf4a',lb='#d8a62a')=>{const g=new T.Group;g.add(k.frame(13,11.6,1.6,.9,.5,MET));g.add(k.box(11.6,10.2,.3,HOLE));k.put(g,k.box(4.2,1.8,.4,'#2a2c2e'),0,-4.2,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,3,.3,GOLD),-3.6+i*1.02,2.2,.2);const l=[];for(const s of [-1,1]){const m=k.box(2.4,1.5,.5,s<0?la:lb);k.put(g,m,s*4.3,4,1.2);l.push(m)}if(rot)g.rotation.z=rot;g.userData.l=l;return g};
 const usbA=(v,c)=>{const g=new T.Group;g.add(k.frame(10.3,5.7,1.6,.55,.4,MET));g.add(k.box(9.4,4.8,.3,HOLE));k.put(g,k.box(8,1.4,1.2,c||'#e6e8e8'),0,.8,.7);if(v)g.rotation.z=Math.PI/2;return g};
 const cage=(w=13.1,h=9.7,dark)=>{const g=new T.Group;g.add(k.frame(w,h,1.8,.5,.3,dark?'#6f7376':MET));g.add(k.box(w-1,h-1,.3,HOLE));k.put(g,k.box(w-3,.5,.6,'#33373a'),0,-h/2+1.7,.2);k.put(g,k.box(3,1,1.4,MET),0,-h/2+.9,.6);for(const s of [-1,1])for(let i=-1;i<2;i++)k.put(g,k.box(.35,2,.5,MET),s*(w/2+.15),i*2.7,1);return fuse(g)};
 const psu=()=>{const g=new T.Group;g.add(k.frame(9.4,9.6,7,.8,.4,WHT));k.put(g,k.box(4,3.2,5,WHT),0,6.2,3);k.put(g,k.box(2.4,.6,6,'#cfd2d1'),0,7.6,4);g.add(k.box(8,8.2,1,WHT));for(const x of [-1,1])for(const y of [-1,1]){k.put(g,k.frame(3.3,3.3,6,.35,(x*y>0)?.9:.15,WHT),x*1.75,y*1.75,.6);k.put(g,k.box(2.7,2.7,.3,HOLE),x*1.75,y*1.75,.6);k.put(g,k.cyl(.55,4.5,GOLD,{seg:8}),x*1.75,y*1.75,.6)}return fuse(g)};
 const bolt=()=>{const g=new T.Group;g.add(k.cyl(3.9,.5,'#8d9294'));g.add(k.cyl(3.2,3.6,MET,{seg:6}));k.put(g,k.cyl(1.5,.1,'#8d9294'),0,0,3.56);return fuse(g)};
 const scr=(r=1.45,m=MET)=>{const g=new T.Group;g.add(k.cyl(r,.9,m,{seg:20}));for(const a of [0,1]){const q=k.box(r*1.25,r*.26,.12,HOLE);q.rotation.z=.8+a*Math.PI/2;k.put(g,q,0,0,.88)}return fuse(g)};
 const lamp=(r,c)=>{const g=new T.Group;g.add(k.ring(r+.45,r,.8,'#3b3f42'));g.add(k.cyl(r,.7,c));return g};
 const P=(i,g,o,x,y,z=1.2,opt={})=>k.part(i,k.put(g,o,x,y,z),opt),GRY=k.mat('#2a2c2e',{metalness:.15,roughness:.62});
 const tab=(w=9)=>k.box(w,2.8,2.6,'#8f9496');                                     /* the grey grips on the small cards */
 /* three-pin block, pins in a row */
 const three=(w=11.9,h=9.2)=>{const g=new T.Group;g.add(k.frame(w,h,6,.4,.8,'#17191b'));g.add(k.box(w-1,h-1,.6,'#0c0d0e'));for(const x of [-1,0,1]){k.put(g,k.ring(1.45,1.1,1,'#2b2e30'),x*3.4,h*.12,.6);k.put(g,k.cyl(.62,5,GOLD,{seg:10}),x*3.4,h*.12,.6)}return fuse(g)};
 /* 25-pole D connector, female: 13 holes above, 12 below, wide side up */
 const db25=()=>{const g=new T.Group,sh=(w,h,s)=>[[-w,h],[w,h],[w-s,-h],[-w+s,-h]];g.add(k.plate(sh(20.3,4.7,2),1.2,'#1a1c1e',.3));k.put(g,k.plate(sh(19.5,4,1.7),4,MET,.2),0,0,1);k.put(g,k.plate(sh(18.7,3.3,1.5),.3,'#232527',.05),0,0,5);
  const hole=(x,y)=>{k.put(g,k.cyl(.62,.12,'#a7aaab',{seg:10}),x,y,5.3);k.put(g,k.cyl(.36,.14,HOLE,{seg:8}),x,y,5.32)};for(let i=0;i<13;i++)hole((i-6)*2.76,1.42);for(let i=0;i<12;i++)hole((i-5.5)*2.76,-1.42);return fuse(g)};
 const post=()=>{const g=new T.Group;g.add(k.cyl(2.5,4.6,MET,{seg:6}));k.put(g,k.cyl(1.3,.1,HOLE,{seg:14}),0,0,4.56);return fuse(g)};
 const dip=n=>{const g=new T.Group,w=n*2.54+.2;g.add(k.box(w,5.2,2.6,'#15171a'));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.54;k.put(g,k.box(1.5,3.9,.12,'#050606'),x,0,2.55);k.put(g,k.box(1.4,1.8,1,WHT),x,1,2.5)}return fuse(g)};

 /* ---- blades, lying down. x from the left edge, y down from the top edge, in mm ---- */
 const OUT=Array.from({length:16},(_,i)=>104.5+i*9.838),IN=Array.from({length:16},(_,i)=>263.2+i*9.846),SB=[333,342.7,352.3,361.9,371.5,381.1,390.6,400.3];
 const shared={};const sheet=(n,draw)=>(shared[n]??=ink(UC_BW,BH-.3,draw,9.8)).clone();
 const nums=(p,xs,y,c)=>xs.forEach((x,i)=>p(i+1,x,y,2.7,c));
 function blade(g,kind){
  const sd=kind=='sdpe',ic=sd?'#eceeee':'#141617',at=(i,o,x,y,opt,z)=>P(i,g,o,x,-y,z,opt);
  k.put(g,k.rbox(UC_BW-.4,BH-.35,1.2,.3,sd?GRY:SIL,.12),UC_BW/2,-BH/2,0);
  const pr=(n,d)=>k.put(g,sheet(n,(q,p)=>{warnInk(q,sd?102.8:94.2,sd?4.4:3.6,ic);d(q,p)}),UC_BW/2,-BH/2,1.23);
  if(!sd){for(const x of [2.5,UC_BW-3])at('h-screw',scr(),x,3.6);at('h-bolt',bolt(),94.2,11.4,{at:[0,0,4]});
   pr('hdbnc',(q,p)=>{p('Ultrix-HDBNC-IO',10,11,4.2,ic,'left',700);p('AUX A',69.3,19.4,2.6,ic);p('AUX B',83.2,19.4,2.6,ic);p('OUT',178.3,7.5,2.3,ic,'center',700);p('IN',337,7.5,2.3,ic,'center',700);nums(p,OUT,4.2,ic);nums(p,IN.slice(0,15),4.2,ic);p('16',IN[15]-3.6,7,2.7,ic)});
   at('h-aux',cage(),69.3,10,{});at('h-aux',cage(),83.2,10);
   at('h-out',row(OUT.map(x=>x-178.3),0),178.3,14.2,{zoom:6});at('h-in',row(IN.map(x=>x-337),0),337,14.2,{zoom:6});
  }else{
   for(const x of [5.2,409.8])at('s-screw',scr(1.9),x,4.7);at('s-bolt',bolt(),102.8,10.4,{at:[0,0,4]});
   pr('sdpe',(q,p)=>{const L=[['SDPE',15,6.4,3.1],['PWR',18.2,16.6,2.3],['SD',51.4,9.9,2.4],['UPGD',72.4,17.4,2.1],['8-10in-lbs',101.9,17.6,1.45],['ETHERNET',119.6,17.8,2.2],['EDITOR',143.9,17.8,2.6],['AES1',161.9,17.8,2.6],['AES2',176.1,17.8,2.6],['LTC',190.3,17.8,2.6],['TALLY',227.3,17.8,2.6],['GPIO',292.3,17.8,2.6],['OUTPUT',347.6,4.2,2.9],['INPUT',385.8,4.2,2.9]];for(const [t,x,y,z] of L)p(t,x,y,z+.25,ic,'center',700);
    [1,2,3,4].forEach((n,i)=>p(n,83.8+i*2.54,12.6,2.3,ic));SB.forEach((x,i)=>p(i%4+1,x,8.5,2.5,ic));usbInk(q,68,5.4,ic)});
   at('s-pwr',psu(),28.2,11.2);
   {const h=new T.Group;h.add(k.box(9.1,6.9,1.6,'#2fae4e'));for(let i=0;i<4;i++)for(const y of [-1.6,1.6])k.put(h,k.box(1.35,1.35,.1,HOLE),(i-1.5)*2.1,y,1.58);at('s-block',fuse(h),39,12)}
   {const h=new T.Group;h.add(k.frame(13.3,2.6,.7,.3,.35,'#1a1c1e'));h.add(k.box(12.6,1.9,.2,HOLE));at('s-sd',h,51.4,13.3)}
   at('s-usb',usbA(),68.3,10.4);
   {const h=new T.Group;k.put(h,k.cyl(.55,.3,'#2f8d44',{seg:12}),0,3.4,0);k.put(h,k.cyl(1,.12,HOLE,{seg:16}),0,0,0);at('s-upgd',h,78.6,17.4)}
   at('s-dip',dip(4),87.6,7.9);
   const j=rj(0,'#7fd02a','#ecd92f');at('s-enet',j,118.7,8.7);j.userData.l.forEach(m=>k.part('s-enet',m,{at:[0,0,1]}));
   {const e=rj();e.userData.l.forEach(m=>e.remove(m));k.put(e,k.box(8.6,3.4,2.4,MET),0,2.6,-.4);at('s-edit',e,143.9,8.8)}
   [['s-aes1',161.9],['s-aes2',176.1],['s-ltc',190.3]].forEach(([i,x])=>at(i,three(),x,10.1));
   [['s-tally',227.3],['s-gpio',292.3]].forEach(([i,x])=>{at(i,db25(),x,8,{zoom:4});for(const s of [-1,1])k.part(i,k.put(g,post(),x+s*23.6,-8,1.2),{at:[0,0,4]})});
   const rowOf=a=>{const h=new T.Group;for(const x of a)k.put(h,bnc(3.45),x-(a[0]+a[3])/2,0,0);return fuse(h)};
   at('s-out',rowOf(SB.slice(0,4)),347.45,14.2,{zoom:4});at('s-in',rowOf(SB.slice(4)),385.9,14.2,{zoom:4});
  }
  return g}

 return {BLK,SIL,DRK,MET,GOLD,HOLE,WHT,GRY,fuse,ink,usbInk,earthInk,bnc,row,rj,usbA,cage,psu,scr,lamp,P,blade,tab};
}
/* ======== the frames ======== */
function ucBuild(k,id){
 const T=k.T,F=UC[id],big=F.big,H=F.h,BH=big?21.4:22.1,root=k.group(null,0,0,0);root.scale.setScalar(UC_S);
 const {BLK,SIL,DRK,MET,GOLD,HOLE,WHT,GRY,fuse,ink,usbInk,earthInk,bnc,row,rj,usbA,cage,scr,psu,lamp,P,blade,tab}=ucTools(k,BH),CH='#17181a';

 /* ---- chassis ---- */
 const zR=-100,zB=78,D=zB-zR,mid=(zR+zB)/2,steel=k.mat(CH,{metalness:0,roughness:.88});
 const wall=(w,h,d,x,y,z)=>k.put(root,k.box(w,h,d,steel),x,y,z);
 wall(UC_W,1.4,D,0,H/2-.7,mid);wall(UC_W,1.4,D,0,-H/2+.7,mid);wall(1.4,H,D,-UC_W/2+.7,0,mid);wall(1.4,H,D,UC_W/2-.7,0,mid);wall(UC_W-2,H-2,1,0,0,zR+1);
 /* rack ears */
 for(const s of [-1,1]){const e=new T.Group;e.add(k.rbox(19,H-.6,2.6,1,BLK,.3));for(const y of F.ear)k.put(e,k.rbox(10,6.6,2.8,3.3,HOLE,0),s*1.2,y,0);k.part('f-ears',k.put(root,e,s*(UC_W/2+9.5),0,zB-2.6),{at:[0,F.ear[0],3]})}
 /* fans: air goes in at the right side and out at the left side */
 const rs=k.face(root,'right',0,0,0);rs.rotation.y=Math.PI/2;rs.position.set(UC_W/2,0,0);
 const ls=k.face(root,'right',0,0,0);ls.rotation.y=-Math.PI/2;ls.position.set(-UC_W/2,0,0);
 const fan=()=>{const g=new T.Group;g.add(k.cyl(18.6,.3,HOLE,{seg:40}));for(let i=0;i<7;i++){const b=k.box(5,11,.2,'#26282a');b.position.set(Math.cos(i*.898)*11.5,Math.sin(i*.898)*11.5,.25);b.rotation.z=i*.898-.6;g.add(b)}k.put(g,k.ring(13.2,11.8,.7,steel),0,0,.1);g.add(k.cyl(6.6,.8,steel));for(let i=0;i<4;i++){const b=k.box(37,2.2,.8,steel);b.rotation.z=Math.PI/4+i*Math.PI/2;if(i<2){b.position.z=.4;g.add(b)}}return fuse(g)};
 for(const y of F.fans[0])for(const x of [-52,-10])k.part('f-intake',k.put(rs,fan(),x,y,.1),{at:[0,0,1]});
 {const g=new T.Group,n=[],p=5.4,rw=Math.floor((H-7)/(p*.866)),cl=Math.floor((D-14)/p),c=new T.CylinderGeometry(2.35,2.35,.3,6);c.rotateX(Math.PI/2);for(let r=0;r<rw;r++)for(let i=0;i<cl;i++)n.push([(i-(cl-1)/2+(r%2?.25:-.25))*p,(r-(rw-1)/2)*p*.866]);const m=new T.InstancedMesh(c,k.mat(HOLE),n.length),q=new T.Matrix4;n.forEach(([x,y],i)=>m.setMatrixAt(i,q.makeTranslation(x,y,0)));g.add(m);k.part('f-exh',k.put(ls,g,-mid*-1,0,.05),{at:[0,0,1]})}

 /* ---- rear: all x in mm from the left edge, y from the top ---- */
 const R=k.face(root,'right',0,0,zR),L=-UC_W/2,at=(i,ob,x,y,opt)=>P(i,R,ob,L+x,H/2-y,1,opt),Y=v=>v*H/163,c='#eceeee',PS=[44.1,56,68,80,98.1,110,122,134.1];
 k.put(R,k.rbox(UC_W-.4,H-.4,1,.3,DRK,.1),0,0,0);
 if(big){
  const card=(a,b,y0,y1,m)=>k.put(R,k.rbox(b-a,y1-y0,1.2,.3,m,.12),L+(a+b)/2,H/2-(y0+y1)/2,0);
  {const u=card(286.5,366,4,25.4,SIL);k.part('u-card',u,{at:[0,0,1.2]});k.part('blank',card(367.6,443.2,4,25.4,SIL),{at:[0,0,1.2]});
   for(const x of [292,362])k.put(R,scr(1.9),L+x,H/2-9.7,1.2);for(const x of [372.8,442-1.6])k.put(R,scr(1.9),L+x,H/2-9.7,1.2);for(const x of [294.3,358.6])k.put(R,tab(),L+x,H/2-17.6,1.2)}
  k.put(R,ink(UC_W,H,(g,p)=>{const X=v=>v*.9798;earthInk(g,18.6,13,c);p('PWR',34.3,13.2,3,c);PS.forEach((x,i)=>p(i+1,x-3.9,5.4,2.8,c));
   p('FLEX',29,33,2.7,c,'right');p('SLOT',29,37,2.7,c,'right');for(let i=1;i<9;i++)p(i,28.6,26.4+i*BH+4,2.7,c,'right');
   p('ENET 1',X(16.4),Y(35.8),2.8,c);p('ENET 2',X(16.4),Y(68.5),2.8,c);usbInk(g,X(16.5),Y(88.6),c);
   for(const [n,y0] of [['A',105.2],['B',130.8]]){p('REF '+n,X(5.6),Y(y0+4),2.4,c);g.fillStyle=c;for(const s of [-1,1]){g.beginPath();const cy=Y(y0+4)+s*2.7;g.moveTo(X(10.2),cy+s*-.9);g.lineTo(X(12.2),cy+s*-.9);g.lineTo(X(12.2),cy+s*1);g.fill()}}
   p('LOOP A',X(12.2),Y(120),2.2,c,'right');p('B',X(12.2),Y(123.4),2.2,c,'right');p('TERM',X(22),Y(121.6),2.2,c,'left');p('ALARM',X(16.3),Y(147),2.8,c);
   p('Ultrix-UCCI',297.6,9.6,3.3,'#141617','left',700);usbInk(g,328.5,21,'#141617');
   ['Status','Prim/Sec','Alarm','Aux'].forEach((t,i)=>{g.save();g.translate([337.6,342.8,347.8,352.6][i],13.6);g.rotate(-.8);p(t,0,0,2.3,'#141617','left');g.restore()})},9.2),0,0,1.24);
  PS.forEach(x=>at('r-psu',psu(),x,14));
  {const s=new T.Group;s.add(k.cyl(2,.8,MET));s.add(k.cyl(1.2,7,MET));at('r-earth',fuse(s),9.7,13)}
  {const pt=.9798,b=(i,o,x,y,opt)=>at(i,o,x*pt,Y(y),opt),e1=rj(-Math.PI/2),e2=rj(-Math.PI/2);b('r-enet1',e1,16.4,44.2);b('r-enet2',e2,16.4,76.9);e1.userData.l.forEach(m=>k.part('r-enet1',m,{at:[0,0,1]}));e2.userData.l.forEach(m=>k.part('r-enet2',m,{at:[0,0,1]}));
   b('r-usb',usbA(),16.4,94.6);for(const y of [105.2,113.3])b('r-refa',bnc(3.68),16.9,y);for(const y of [130.8,138.9])b('r-refb',bnc(3.68),16.9,y);
   const d=new T.Group;d.add(k.box(7.9,7.6,2.4,'#1a1c1d'));for(const s of [1,-1]){k.put(d,k.box(5.8,1.9,.2,'#050606'),0,s*1.8,1.2);k.put(d,k.box(2.6,1.7,1.2,WHT),1.5,s*1.8,1.5)}b('r-dip',d,17.2,121.7);
   const al=new T.Group;al.add(k.box(9.5,14.4,2,WHT));for(const s of [-1,1])k.put(al,k.box(3.8,2,6,WHT),2.8,s*6.2,3);k.put(al,k.box(1.3,8,6,WHT),4.1,0,3);for(const y of [-4.6,0,4.6]){k.put(al,k.cyl(1.25,.3,HOLE,{seg:16}),-2.4,y,1);k.put(al,k.cyl(.5,6,GOLD,{seg:8}),-2.4,y,1)}b('r-alarm',fuse(al),16.3,155.1)}
  /* control card UCCI */
  {const sd=new T.Group;sd.add(k.plate([[-8.5,-2.7],[-8.5,.6],[-6,2.7],[6,2.7],[8.5,.6],[8.5,-2.7]],.7,'#4a4e51',.1));k.put(sd,k.box(14,2.2,.2,HOLE),0,-1.4,.7);k.put(sd,k.box(11,.9,1.4,'#2f3336'),0,-1.4,.6);at('u-sd',sd,310,16.4);k.put(R,k.cyl(1.1,.1,HOLE,{seg:16}),L+321.6,H/2-18.7,1.22);
   at('u-usb',usbA(1),328.6,12.6);['#2fd05a','#2fd05a','#2fd05a','#2fd05a'].forEach((q,i)=>at('u-leds',lamp(1.7,q),[336,341.3,346.4,351.4][i],16.7))}
  /* blank plate beside the power inputs */
  {k.part('blank',card(155.8,285.4,4,25,GRY),{at:[0,0,1.2]});for(const x of [160.2,281])k.put(R,scr(1.7),L+x,H/2-9.5,1.2)}
 }else{
  /* bottom 1 RU: network, USB, power, reference and slot 4, which is fixed */
  const y=m=>44.2+m;
  k.put(R,ink(UC_W,44.2,(g,p)=>{p('ENET 1',9.6,3.4,2.8,c);p('ENET 2',9.6,42.2,2.8,c);usbInk(g,21.7,14.5,c,-Math.PI/2);p('1',27.6,28.4,2.6,c);p('4',71,28.4,2.6,c);p('REF',83.4,24.6,2.6,c);p('A',76.6,28,2.7,c);p('B',90.2,28,2.7,c);p('AUX A',106.6,41.2,2.8,c);p('AUX B',120.7,41.2,2.8,c);
   g.strokeStyle='#0c0d0e';g.lineWidth=.5;g.beginPath();g.moveTo(0,.3);g.lineTo(29.1,.3);g.moveTo(29.1,0);g.lineTo(29.1,22.3);g.lineTo(UC_W,22.3);g.stroke()},9.2),0,H/2-y(22.1),1.03);
  const e1=rj(Math.PI),e2=rj();at('r-enet1',e1,9.6,y(12.4));at('r-enet2',e2,9.6,y(32.4));e1.userData.l.forEach(m=>k.part('r-enet1',m,{at:[0,0,1]}));e2.userData.l.forEach(m=>k.part('r-enet2',m,{at:[0,0,1]}));
  at('r-usb',usbA(1),21.7,y(30));for(const x of [33.8,44.1,54.4,64.7])at('r-psu',psu(),x,y(35.3));
  at('r-refa',bnc(),78.1,y(35.4));at('r-refb',bnc(),88.7,y(35.4));
  {const s=new T.Group;s.add(k.box(3.2,1.7,1.4,'#17191b'));for(const q of [-.8,.8])k.put(s,k.box(1.2,1,1,WHT),q,0,.8);at('r-dip',s,83.4,y(42))}
  at('h-aux',cage(),106.6,y(33));at('h-aux',cage(),120.7,y(33));
  at('h-out',row(Array.from({length:16},(_,i)=>(i-7.5)*9.836),0),207.5,y(35.4),{zoom:6});at('h-in',row(Array.from({length:16},(_,i)=>(i-7.5)*9.846),0),365.8,y(35.4),{zoom:6});
  k.put(R,scr(),L+441,H/2-y(26),1);
  {const s=new T.Group;s.add(k.cyl(2,.8,MET));s.add(k.cyl(1.1,7,MET));at('r-earth',fuse(s),16.2,27.7)}
 }
 /* blades, as in Ross's drawing */
 F.slots.forEach((s,i)=>blade(k.group(R,(big?29.4:29.1)+L,H/2-(big?26.4:0)-i*BH,0),s));

 /* ---- door: white wing, wave light and black half ---- */
 const door=k.group(root,0,-H/2,zB),G=k.group(door,0,H/2,0),dx=v=>v-UC_W/2,dy=f=>(f-.5)*H;
 k.part('f-door',k.put(G,k.rbox(UC_W-.6,H-.8,19,1.2,k.mat('#101112',{roughness:.7,metalness:0}),.6),0,0,0),{at:[150,-H*.36,19]});
 const E=[[F.edge[0][0],1],...F.edge,[F.edge.at(-1)[0],0]].map(([x,f])=>[dx(x),(f-.5)*(H-1)]),cl=(H-1)/2;
 k.part('f-door',k.put(G,k.plate([[-UC_W/2+.4,cl],[-UC_W/2+.4,-cl],...E.slice().reverse()],3,k.mat('#e8eaeb',{roughness:.45}),.4),0,0,19),{at:[-200,0,3]});
 {const w=big?3.4:4.2,s=E.slice(1,-1),r=s.map(([x,y],i)=>{const a=s[Math.max(0,i-1)],b=s[Math.min(s.length-1,i+1)],nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1,t=Math.sin(Math.PI*(i+.6)/(s.length+.2));return [x+nx/l*w*t,y+ny/l*w*t]});
  const o=new T.Mesh(new T.ShapeGeometry(k.shape([...s,...r.reverse()])),new T.MeshBasicMaterial({color:new T.Color('#3cc6ff').convertSRGBToLinear(),toneMapped:false,side:T.DoubleSide}));const i=Math.floor(s.length*.5);k.part('f-door',k.put(G,o,0,0,19.12),{at:[s[i][0]+2,s[i][1],0]});
  const m=new T.Mesh(new T.ShapeGeometry(k.shape([...s.map(([x,y])=>[x,y]),...s.map(([x,y],i)=>[r[s.length-1-i][0]*2-x,r[s.length-1-i][1]*2-y]).reverse()])),new T.MeshBasicMaterial({color:'#1b7fb8',transparent:true,opacity:.35,toneMapped:false,side:T.DoubleSide,depthWrite:false}));k.put(G,m,0,0,19.06)}
 /* name in plain type; the blue dot marks the NS frames */
 {const c=document.createElement('canvas').getContext('2d');c.font='700 44px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const h=F.logo[2],sc=h/34,w=c.measureText('Ultr\u0131x').width,p=c.measureText('Ultr').width+c.measureText('\u0131').width/2,X=dx(F.logo[0]),Y=dy(F.logo[1]);
  const tx=k.put(G,k.text('Ultr\u0131x',{h,w:700,color:'#1b1c1e'}),X,Y,22.1),wx=92/(w*sc);tx.scale.x=wx;const d=k.cyl(h*.1,.12,F.ns?'#1689cf':'#1b1c1e',{seg:24});k.put(G,d,X+(p-w/2)*sc*wx,Y+h*.52,22);if(F.ns)k.part('f-door',d,{at:[0,0,1]})}
 if(!big)for(const s of [-1,1])k.put(G,k.box(1.2,5,6,HOLE),s*(UC_W/2-.6),0,3);
 /* display, joystick and network lamps */
 {const [x,f]=F.lcd,g=new T.Group;g.add(k.frame(43,15.6,1.2,2.4,1.2,'#1a1b1d'));const s=k.screen(38,10.6,760,(c,w,h,st)=>{c.fillStyle='#2b6fd4';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 '+w/17.6/.6+'px "Courier New",monospace';c.textBaseline='middle';const l=st.lcd||['IP: ###.###.##.###',''];c.fillText(l[0],w*.03,h*.29);c.fillText(l[1],w*.03,h*.74)});k.put(g,s,0,0,.6);k.part('f-lcd',k.put(G,g,dx(x),dy(f),19),{at:[0,0,1.2]})}
 {const [x,f]=F.joy,g=new T.Group;g.add(k.ring(9.4,8.2,.5,'#101112'));g.add(k.cyl(8,1.2,'#1e2022'));k.put(g,k.cyl(6,3.4,'#141516',{top:5.4}),0,0,1);k.put(g,k.ring(5.2,4.7,.3,'#2f3235'),0,0,4.3);for(let i=0;i<4;i++){const t=k.plate([[-1.1,-.7],[1.1,-.7],[0,.8]],.2,WHT,.02);t.rotation.z=i*Math.PI/2;const a=i*Math.PI/2+Math.PI/2;k.put(g,t,Math.cos(a)*11.4,Math.sin(a)*11.4,.02)}k.part('f-joy',k.put(G,g,dx(x),dy(f),19),{at:[0,0,5]})}
 F.led.slice(0,2).forEach((x,i)=>{const h=F.led[2],o=new T.Mesh(new T.BoxGeometry(4.4,h,.6),new T.MeshBasicMaterial({color:new T.Color(i?'#0c62a0':'#66d4ff').convertSRGBToLinear(),toneMapped:false}));k.part('f-led',k.put(G,o,dx(x),H/2-h/2-.4,19.2),{at:[0,0,1]})});
}
