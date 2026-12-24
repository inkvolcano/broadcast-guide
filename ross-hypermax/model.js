/* Ross Carbonite HyperMax: SDPE switcher blades in an Ultrix FR5-NS or FR12 frame. Drawn in millimetres, scaled by S.
   Rear positions: measured from the frame drawings on page 25 of the Configuration Guide v11.0, checked against the photo of the FR12 in the brochure.
   The two frames themselves are the ones from the guides ross-ultrix and ross-ultrix-fr12 (sizes from the Ultrix Installation Guides). */
const HX5_S=1/44,HX5_W=444.5,HX_BW=415.4,HX_BH=21.4;
const HX5={h:221,ns:1,lcd:[319.5,.502],joy:[358.7,.502],led:[401,411.4,12],logo:[99.6,.489,24],ear:[-104.15,-59.7,59.7,104.15],fans:[[-86,-43,0,43,86]],
 edge:[[189,.99],[192.1,.961],[194.9,.932],[198.8,.902],[201.7,.873],[203.6,.844],[210.3,.815],[217,.786],[218.9,.757],[219.9,.728],[220.8,.699],[221.1,.67],[221.2,.641],[221.1,.612],[220.8,.583],[219.9,.554],[218.9,.525],[217.2,.496],[216,.471],[213.1,.442],[211.2,.413],[208.4,.384],[204.9,.355],[201.3,.326],[196.9,.297],[192.1,.268],[186.3,.239],[179.6,.21],[172,.18],[162.4,.151],[150.9,.122],[138.4,.093],[120.2,.064],[94.4,.035],[88.6,.006]]};
/* everything the two frames share */
function hxTools(k){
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
 const usbB=()=>{const g=new T.Group;g.add(k.frame(8,2.6,1.2,.35,.5,MET));g.add(k.rbox(7.4,2,.3,.4,HOLE,0));k.put(g,k.box(5,.5,.9,'#3b3f42'),0,0,.5);return g};
 const cage=(w=13.1,h=9.7,dark)=>{const g=new T.Group;g.add(k.frame(w,h,1.8,.5,.3,dark?'#6f7376':MET));g.add(k.box(w-1,h-1,.3,HOLE));k.put(g,k.box(w-3,.5,.6,'#33373a'),0,-h/2+1.7,.2);k.put(g,k.box(3,1,1.4,MET),0,-h/2+.9,.6);for(const s of [-1,1])for(let i=-1;i<2;i++)k.put(g,k.box(.35,2,.5,MET),s*(w/2+.15),i*2.7,1);return fuse(g)};
 const psu=()=>{const g=new T.Group;g.add(k.frame(9.4,9.6,7,.8,.4,WHT));k.put(g,k.box(4,3.2,5,WHT),0,6.2,3);k.put(g,k.box(2.4,.6,6,'#cfd2d1'),0,7.6,4);g.add(k.box(8,8.2,1,WHT));for(const x of [-1,1])for(const y of [-1,1]){k.put(g,k.frame(3.3,3.3,6,.35,(x*y>0)?.9:.15,WHT),x*1.75,y*1.75,.6);k.put(g,k.box(2.7,2.7,.3,HOLE),x*1.75,y*1.75,.6);k.put(g,k.cyl(.55,4.5,GOLD,{seg:8}),x*1.75,y*1.75,.6)}return fuse(g)};
 const bolt=()=>{const g=new T.Group;g.add(k.cyl(3.9,.5,'#8d9294'));g.add(k.cyl(3.2,3.6,MET,{seg:6}));k.put(g,k.cyl(1.5,.1,'#8d9294'),0,0,3.56);return fuse(g)};
 const scr=(r=1.45,m=MET)=>{const g=new T.Group;g.add(k.cyl(r,.9,m,{seg:20}));for(const a of [0,1]){const q=k.box(r*1.25,r*.26,.12,HOLE);q.rotation.z=.8+a*Math.PI/2;k.put(g,q,0,0,.88)}return fuse(g)};
 const lamp=(r,c)=>{const g=new T.Group;g.add(k.ring(r+.45,r,.8,'#3b3f42'));g.add(k.cyl(r,.7,c));return g};
 const P=(i,g,o,x,y,z=1.2,opt={})=>k.part(i,k.put(g,o,x,y,z),opt),GRY=k.mat('#2a2c2e',{metalness:.15,roughness:.62});
 const tab=(w=9)=>k.box(w,2.8,2.6,'#8f9496');                                     /* the grey grips on the small cards */
 const usbC=()=>{const g=new T.Group;g.add(k.rbox(9.4,3.2,1,1.5,MET,.1));k.put(g,k.rbox(8.3,2.2,.2,1.05,HOLE,0),0,0,1);k.put(g,k.box(6,.6,.2,'#54585b'),0,0,1.1);return fuse(g)};
 const hdmi=()=>{const g=new T.Group,s=(a,m,z,d)=>k.put(g,k.plate([[-8,3],[8,3],[8,-.5],[5.6,-3],[-5.6,-3],[-8,-.5]].map(([x,y])=>[x*a,y*(a-(1-a))]),d,m,.05),0,0,z);s(1,MET,0,1.4);s(.93,k.mat(HOLE),1.4,.1);k.put(g,k.box(11,.9,.3,'#54585b'),0,.2,1.5);return fuse(g)};
 /* three-pin block, pins in a row */
 const three=(w=11.9,h=9.2)=>{const g=new T.Group;g.add(k.frame(w,h,6,.4,.8,'#17191b'));g.add(k.box(w-1,h-1,.6,'#0c0d0e'));for(const x of [-1,0,1]){k.put(g,k.ring(1.45,1.1,1,'#2b2e30'),x*3.4,h*.12,.6);k.put(g,k.cyl(.62,5,GOLD,{seg:10}),x*3.4,h*.12,.6)}return fuse(g)};
 /* 25-pole D connector, female: 13 holes above, 12 below, wide side up */
 const db25=()=>{const g=new T.Group,sh=(w,h,s)=>[[-w,h],[w,h],[w-s,-h],[-w+s,-h]];g.add(k.plate(sh(20.3,4.7,2),1.2,'#1a1c1e',.3));k.put(g,k.plate(sh(19.5,4,1.7),4,MET,.2),0,0,1);k.put(g,k.plate(sh(18.7,3.3,1.5),.3,'#232527',.05),0,0,5);
  const hole=(x,y)=>{k.put(g,k.cyl(.62,.12,'#a7aaab',{seg:10}),x,y,5.3);k.put(g,k.cyl(.36,.14,HOLE,{seg:8}),x,y,5.32)};for(let i=0;i<13;i++)hole((i-6)*2.76,1.42);for(let i=0;i<12;i++)hole((i-5.5)*2.76,-1.42);return fuse(g)};
 const post=()=>{const g=new T.Group;g.add(k.cyl(2.5,4.6,MET,{seg:6}));k.put(g,k.cyl(1.3,.1,HOLE,{seg:14}),0,0,4.56);return fuse(g)};
 const dip=n=>{const g=new T.Group,w=n*2.54+.2;g.add(k.box(w,5.2,2.6,'#15171a'));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.54;k.put(g,k.box(1.5,3.9,.12,'#050606'),x,0,2.55);k.put(g,k.box(1.4,1.8,1,WHT),x,1,2.5)}return fuse(g)};

 /* ---- blades, lying down. x from the left edge, y down from the top edge, in mm ---- */
 const OUT=Array.from({length:16},(_,i)=>104.5+i*9.838),IN=Array.from({length:16},(_,i)=>263.2+i*9.846),SB=[333,342.7,352.3,361.9,371.5,381.1,390.6,400.3];
 const shared={};const sheet=(n,draw)=>(shared[n]??=ink(HX_BW,HX_BH-.3,draw,9.8)).clone();
 const nums=(p,xs,y,c)=>xs.forEach((x,i)=>p(i+1,x,y,2.7,c));
 function blade(g,kind){
  const sd=kind=='sdpe',ic=sd?'#eceeee':'#141617',at=(i,o,x,y,opt,z)=>P(i,g,o,x,-y,z,opt);
  k.put(g,k.rbox(HX_BW-.4,HX_BH-.35,1.2,.3,sd?GRY:SIL,.12),HX_BW/2,-HX_BH/2,0);
  const pr=(n,d)=>k.put(g,sheet(n,(q,p)=>{warnInk(q,sd?102.8:94.2,sd?4.4:3.6,ic);d(q,p)}),HX_BW/2,-HX_BH/2,1.23);
  if(!sd){for(const x of [2.5,HX_BW-3])at('h-screw',scr(),x,3.6);at('h-bolt',bolt(),94.2,11.4,{at:[0,0,4]});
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

 /* ---- CPU card. o holds the positions, because the two frames space the parts a little differently ---- */
 const cpu=(g,o)=>{const at=(i,ob,[x,y],opt)=>P(i,g,ob,x,-y,1.2,opt),c='#eceeee';
  k.put(g,k.rbox(o.w-.4,o.h-.4,1.2,.3,GRY,.12),o.w/2,-o.h/2,0);
  for(const s of o.screw)at('c-card',scr(1.7),s);for(const s of o.tab)at('c-card',tab(),s);
  k.put(g,ink(o.w,o.h,(q,p)=>{const sl=(t,[x,y])=>{q.save();q.translate(x+.6,y-2.4);q.rotate(-.8);p(t,0,0,2.3,c,'left');q.restore()};sl('Status',o.st);sl('Alarm',o.al);
   p('CPU',o.btn[0],o.btn[1]+3.3,2.2,c);p('Power',o.btn[0],o.btn[1]+6,2.2,c);p('ENET',o.enet[0],o.enet[1]+8,2.4,c);usbInk(q,o.usb[1],o.enet[1]+(o.ul||7.8),c);p('CPU',o.t[0],o.t[1],3.3,c,'center',700)},12),o.w/2,-o.h/2,1.23);
  at('c-status',lamp(1.7,'#2fd05a'),o.st);at('c-alarm',lamp(1.7,'#2fd05a'),o.al);
  {const h=new T.Group;h.add(k.ring(2,1.6,.6,'#1b1d1f'));h.add(k.cyl(1.7,.4,'#232628'));k.put(h,k.box(1.9,1.9,.9,'#55595c'),0,0,.2);at('c-btn',fuse(h),o.btn)}
  {const e=rj(0,'#7fd02a','#ecd92f');at('c-enet',e,o.enet);e.userData.l.forEach(m=>k.part('c-enet',m,{at:[0,0,1]}))}
  for(const x of o.usb)at('c-usb',usbA(1),[x,o.uy]);at('c-hdmi',hdmi(),o.hdmi);at('c-usbc',usbC(),o.usbc);return g};
 return {BLK,SIL,DRK,MET,GOLD,HOLE,WHT,GRY,fuse,ink,usbInk,warnInk,earthInk,bnc,rj,usbA,cage,psu,scr,lamp,P,blade,cpu,tab,three,dip,bolt};

}
/* ======== Ultrix FR5-NS, 5 rack units ======== */
function hxFr5(k){
 const T=k.T,F=HX5,H=F.h,root=k.group(null,0,0,0);root.scale.setScalar(HX5_S);
 const {BLK,SIL,DRK,MET,GOLD,HOLE,WHT,GRY,fuse,ink,usbInk,warnInk,earthInk,bnc,rj,usbA,scr,psu,lamp,P,blade,cpu,tab}=hxTools(k),CH='#17181a',big=1;

 /* ---- chassis ---- */
 const zR=-100,zB=78,D=zB-zR,mid=(zR+zB)/2,steel=k.mat(CH,{metalness:0,roughness:.88});
 const wall=(w,h,d,x,y,z)=>k.put(root,k.box(w,h,d,steel),x,y,z);
 wall(HX5_W,1.4,D,0,H/2-.7,mid);wall(HX5_W,1.4,D,0,-H/2+.7,mid);wall(1.4,H,D,-HX5_W/2+.7,0,mid);wall(1.4,H,D,HX5_W/2-.7,0,mid);wall(HX5_W-2,H-2,1,0,0,zR+1);
 /* rack ears */
 for(const s of [-1,1]){const e=new T.Group;e.add(k.rbox(19,H-.6,2.6,1,BLK,.3));for(const y of F.ear)k.put(e,k.rbox(10,6.6,2.8,3.3,HOLE,0),s*1.2,y,0);k.part('f-ears',k.put(root,e,s*(HX5_W/2+9.5),0,zB-2.6),{at:[0,F.ear[0],3]})}
 /* fans: air goes in at the right side and out at the left side */
 const rs=k.face(root,'right',0,0,0);rs.rotation.y=Math.PI/2;rs.position.set(HX5_W/2,0,0);
 const ls=k.face(root,'right',0,0,0);ls.rotation.y=-Math.PI/2;ls.position.set(-HX5_W/2,0,0);
 const fan=()=>{const g=new T.Group;g.add(k.cyl(18.6,.3,HOLE,{seg:40}));for(let i=0;i<7;i++){const b=k.box(5,11,.2,'#26282a');b.position.set(Math.cos(i*.898)*11.5,Math.sin(i*.898)*11.5,.25);b.rotation.z=i*.898-.6;g.add(b)}k.put(g,k.ring(13.2,11.8,.7,steel),0,0,.1);g.add(k.cyl(6.6,.8,steel));for(let i=0;i<4;i++){const b=k.box(37,2.2,.8,steel);b.rotation.z=Math.PI/4+i*Math.PI/2;if(i<2){b.position.z=.4;g.add(b)}}return fuse(g)};
 for(const y of F.fans[0])for(const x of [-52,-10])k.part('f-intake',k.put(rs,fan(),x,y,.1),{at:[0,0,1]});
 {const g=new T.Group,n=[],p=5.4,rw=Math.floor((H-7)/(p*.866)),cl=Math.floor((D-14)/p),c=new T.CylinderGeometry(2.35,2.35,.3,6);c.rotateX(Math.PI/2);for(let r=0;r<rw;r++)for(let i=0;i<cl;i++)n.push([(i-(cl-1)/2+(r%2?.25:-.25))*p,(r-(rw-1)/2)*p*.866]);const m=new T.InstancedMesh(c,k.mat(HOLE),n.length),q=new T.Matrix4;n.forEach(([x,y],i)=>m.setMatrixAt(i,q.makeTranslation(x,y,0)));g.add(m);k.part('f-exh',k.put(ls,g,-mid*-1,0,.05),{at:[0,0,1]})}

 /* ---- rear: all x in mm from the left edge, y from the top ---- */
 const R=k.face(root,'right',0,0,zR),L=-HX5_W/2,at=(i,ob,x,y,opt)=>P(i,R,ob,L+x,H/2-y,1,opt),Y=v=>v*H/163,c='#eceeee',PS=[44.1,56,68,80,98.1,110,122,134.1];
 k.put(R,k.rbox(HX5_W-.4,H-.4,1,.3,DRK,.1),0,0,0);
 const card=(a,b,y0,y1,m)=>k.put(R,k.rbox(b-a,y1-y0,1.2,.3,m,.12),L+(a+b)/2,H/2-(y0+y1)/2,0);
 {const u=card(286.5,366,4,25.4,SIL);k.part('u-card',u,{at:[0,0,1.2]});k.part('blank',card(367.6,443.2,4,25.4,SIL),{at:[0,0,1.2]});
  for(const x of [292,362])k.put(R,scr(1.9),L+x,H/2-9.7,1.2);for(const x of [372.8,442-1.6])k.put(R,scr(1.9),L+x,H/2-9.7,1.2);for(const x of [294.3,358.6])k.put(R,tab(),L+x,H/2-17.6,1.2)}
 k.put(R,ink(HX5_W,H,(g,p)=>{const X=v=>v*.9798;earthInk(g,18.6,13,c);p('PWR',34.3,13.2,3,c);PS.forEach((x,i)=>p(i+1,x-3.9,5.4,2.8,c));
  p('FLEX',29,33,2.7,c,'right');p('SLOT',29,37,2.7,c,'right');for(let i=1;i<9;i++)p(i,28.6,26.4+i*HX_BH+4,2.7,c,'right');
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
 /* CPU card */
 {const g=k.group(R,L+155.6,H/2-4,.1);cpu(g,{w:130,h:21,screw:[[4.3,5.5],[127.2,5.5]],tab:[[9.6,14],[123.5,14]],st:[17.8,12.4],al:[22.6,12.4],btn:[29.3,11.7],enet:[43.6,9.9],usb:[58.8,68.1,77.6],uy:8.2,ul:8.2,hdmi:[92.6,12.3],usbc:[109.9,14.2],t:[114,5.2]})}
 /* blades: the example on page 25 */
 for(let i=0;i<9;i++)blade(k.group(R,29.4+L,H/2-26.4-i*HX_BH,0),i<5?'hdbnc':'sdpe');

 /* ---- door: white wing, wave light and black half ---- */
 const door=k.group(root,0,-H/2,zB),G=k.group(door,0,H/2,0),dx=v=>v-HX5_W/2,dy=f=>(f-.5)*H;
 k.part('f-door',k.put(G,k.rbox(HX5_W-.6,H-.8,19,1.2,k.mat('#101112',{roughness:.7,metalness:0}),.6),0,0,0),{at:[150,-H*.36,19]});
 const E=[[F.edge[0][0],1],...F.edge,[F.edge.at(-1)[0],0]].map(([x,f])=>[dx(x),(f-.5)*(H-1)]),cl=(H-1)/2;
 k.part('f-door',k.put(G,k.plate([[-HX5_W/2+.4,cl],[-HX5_W/2+.4,-cl],...E.slice().reverse()],3,k.mat('#e8eaeb',{roughness:.45}),.4),0,0,19),{at:[-200,0,3]});
 {const w=big?3.4:4.2,s=E.slice(1,-1),r=s.map(([x,y],i)=>{const a=s[Math.max(0,i-1)],b=s[Math.min(s.length-1,i+1)],nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1,t=Math.sin(Math.PI*(i+.6)/(s.length+.2));return [x+nx/l*w*t,y+ny/l*w*t]});
  const o=new T.Mesh(new T.ShapeGeometry(k.shape([...s,...r.reverse()])),new T.MeshBasicMaterial({color:new T.Color('#3cc6ff').convertSRGBToLinear(),toneMapped:false,side:T.DoubleSide}));const i=Math.floor(s.length*.5);k.part('f-door',k.put(G,o,0,0,19.12),{at:[s[i][0]+2,s[i][1],0]});
  const m=new T.Mesh(new T.ShapeGeometry(k.shape([...s.map(([x,y])=>[x,y]),...s.map(([x,y],i)=>[r[s.length-1-i][0]*2-x,r[s.length-1-i][1]*2-y]).reverse()])),new T.MeshBasicMaterial({color:'#1b7fb8',transparent:true,opacity:.35,toneMapped:false,side:T.DoubleSide,depthWrite:false}));k.put(G,m,0,0,19.06)}
 /* name in plain type; the blue dot marks the NS frames */
 {const c=document.createElement('canvas').getContext('2d');c.font='700 44px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const h=F.logo[2],sc=h/34,w=c.measureText('Ultr\u0131x').width,p=c.measureText('Ultr').width+c.measureText('\u0131').width/2,X=dx(F.logo[0]),Y=dy(F.logo[1]);
  const tx=k.put(G,k.text('Ultr\u0131x',{h,w:700,color:'#1b1c1e'}),X,Y,22.1),wx=92/(w*sc);tx.scale.x=wx;const d=k.cyl(h*.1,.12,F.ns?'#1689cf':'#1b1c1e',{seg:24});k.put(G,d,X+(p-w/2)*sc*wx,Y+h*.52,22);if(F.ns)k.part('f-door',d,{at:[0,0,1]})}
 if(!big)for(const s of [-1,1])k.put(G,k.box(1.2,5,6,HOLE),s*(HX5_W/2-.6),0,3);
 /* display, joystick and network lamps */
 {const [x,f]=F.lcd,g=new T.Group;g.add(k.frame(43,15.6,1.2,2.4,1.2,'#1a1b1d'));const s=k.screen(38,10.6,760,(c,w,h,st)=>{c.fillStyle='#2b6fd4';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 '+w/17.6/.6+'px "Courier New",monospace';c.textBaseline='middle';const l=st.lcd||['IP: ###.###.##.###',''];c.fillText(l[0],w*.03,h*.29);c.fillText(l[1],w*.03,h*.74)});k.put(g,s,0,0,.6);k.part('f-lcd',k.put(G,g,dx(x),dy(f),19),{at:[0,0,1.2]})}
 {const [x,f]=F.joy,g=new T.Group;g.add(k.ring(9.4,8.2,.5,'#101112'));g.add(k.cyl(8,1.2,'#1e2022'));k.put(g,k.cyl(6,3.4,'#141516',{top:5.4}),0,0,1);k.put(g,k.ring(5.2,4.7,.3,'#2f3235'),0,0,4.3);for(let i=0;i<4;i++){const t=k.plate([[-1.1,-.7],[1.1,-.7],[0,.8]],.2,WHT,.02);t.rotation.z=i*Math.PI/2;const a=i*Math.PI/2+Math.PI/2;k.put(g,t,Math.cos(a)*11.4,Math.sin(a)*11.4,.02)}k.part('f-joy',k.put(G,g,dx(x),dy(f),19),{at:[0,0,5]})}
 F.led.slice(0,2).forEach((x,i)=>{const h=F.led[2],o=new T.Mesh(new T.BoxGeometry(4.4,h,.6),new T.MeshBasicMaterial({color:new T.Color(i?'#0c62a0':'#66d4ff').convertSRGBToLinear(),toneMapped:false}));k.part('f-led',k.put(G,o,dx(x),H/2-h/2-.4,19.2),{at:[0,0,1]})});
}
/* ======== Ultrix FR12, 12 rack units ======== */
const U12={S:1/60,W:444.5,H:533.4,D:404.1,base:459.4,
 X:p=>(p-129.5)*1.2192,Y:p=>44+(p-120.5)*.8773,                                  /* points in the drawing to mm from the top left */
 slots:[129.5,147.5,165.7,183.9,202,220.2,238.4,274.8,348,366.8,385.1,403.1,421.3,439.5,457.6,475.8]};
function hxFr12(k){
 const T=k.T,H=U12.H,W=U12.W,root=k.group(null,0,0,0);root.scale.setScalar(U12.S);
 const {BLK,SIL,DRK,MET,GOLD,HOLE,WHT,GRY,fuse,ink,usbInk,warnInk,earthInk,bnc,rj,usbA,cage,scr,psu,lamp,P,blade,cpu,tab,three,dip}=hxTools(k);

 /* ---- chassis ---- */
 const zR=-U12.D/2,zF=U12.D/2,steel=k.mat('#0c0d0e',{metalness:0,roughness:.88}),PLT=k.mat('#54585a',{metalness:.3,roughness:.55});
 k.put(root,k.box(W,H,U12.D-22,steel),0,0,0);
 const hexes=(par,w,h,p,r,x,y,z,skip)=>{const n=[],rw=Math.floor((h-2*r)/(p*.866)),c=new T.CylinderGeometry(r,r,.3,6),cl=Math.floor((w-2*r)/p);c.rotateX(Math.PI/2);for(let i=0;i<=rw;i++)for(let j=0;j<=cl;j++){const a=(j-cl/2+(i%2?.25:-.25))*p,b=(i-rw/2)*p*.866;if(!skip||!skip(a,b))n.push([a,b])}const m=new T.InstancedMesh(c,k.mat(HOLE),n.length),q=new T.Matrix4;n.forEach(([a,b],i)=>m.setMatrixAt(i,q.makeTranslation(a,b,0)));const g=new T.Group;g.add(m);return k.put(par,g,x,y,z)};
 /* rack ears: ten slots a side, as in the photo */
 const fx=p=>(p-777)*.7311,fy=p=>H/2-(p-66)*.7337;
 for(const s of [-1,1]){const e=new T.Group;e.add(k.rbox(17.6,502.6,2.6,1,BLK,.3));for(const y of [119,180,239,300,361,498,559,621,681,742])if(s>0||!/^(119|180|559|621)$/.test(y))k.put(e,k.rbox(9.6,6.8,2.8,3.3,'#e6e9ea',0),s*1.2,fy(y)-fy(430.5),0);k.part('f-ears',k.put(root,e,s*(W/2+8.8),fy(430.5),zF-24),{at:[s*2,60,3]})}

 /* ---- rear ---- */
 const R=k.group(root,0,0,zR+11);R.rotation.y=Math.PI;
 const mmY=v=>H/2-v,up=Math.PI/2,u=.128,XX=p=>U12.X(p)-W/2,stand=(x)=>{const g=k.group(R,x-W/2,mmY(U12.base),0);g.rotation.z=up;return g};   /* stand: x runs up, y runs to the right */
 k.put(R,k.rbox(W-.4,H-.4,1,.3,k.mat('#0b0c0d',{roughness:.85,metalness:0}),.1),0,0,-1.05);
 k.part('r-grille',hexes(R,W-6,42,6.4,2.7,0,mmY(22),.05),{at:[-110,0,1]});
 for(const x of [256.6,330.6]){const g=stand(U12.X(x));k.part('blank',k.put(g,k.rbox(HX_BW-.4,HX_BH-.4,1.2,.3,SIL,.12),HX_BW/2,-HX_BH/2,0),{at:[0,0,1.2]});for(const a of [2.5,HX_BW-3])k.put(g,scr(),a,-3.6,1.2);const q=ink(20,HX_BH,(c)=>warnInk(c,10,3.6,'#141617'));k.put(g,q,94.2,-HX_BH/2,1.23);k.put(g,scr(3),94.2,-11.4,1.2)}
 const xP=U12.X(293),xC=U12.X(311.7),xE=U12.X(330.5),ww=xE-xC,pl=(g,a,b,h)=>k.put(g,k.rbox((b-a)*u-.4,h-.4,1.2,.3,GRY,.12),(a+b)/2*u,-h/2,0),c='#eceeee';
 k.part('r-exh',hexes(R,xC-xP-2,52,6.4,2.7,(xP+xC)/2-W/2,mmY(72),.05),{at:[0,0,1]});hexes(R,ww-2,30,6.4,2.7,(xC+xE)/2-W/2,mmY(61),.05);
 /* four power cards, 1 at the bottom */
 {const g=stand(xP),h=xC-xP;for(let m=0;m<4;m++){const o=m*710;pl(g,o,o+702,h);k.put(g,scr(1.7),(o+33)*u,-6,1.2);[148,282,417,552].forEach(x=>P('r-psu',g,psu(),(o+x)*u,-7.9))}
  k.put(g,ink(2840*u,h,(q,p)=>{for(let m=0;m<4;m++)[1,2,3,4].forEach((n,i)=>p(n,(m*710+[148,282,417,552][i]-54)*u,4.1,2.7,c))},9),1420*u,-h/2,1.24)}
 /* CPU card, control card, reference card, from bottom to top */
 {const g=stand(xC),q=(x,y)=>[x*u,y],A=(i,o,x,y,opt)=>P(i,g,o,(x-52)*u,-y,1.2,opt);
  cpu(k.group(g,0,0,0),{w:1041*u,h:ww,screw:[q(33,5.4),q(996,5.4)],tab:[q(81,15),q(985,15)],st:q(147,13.2),al:q(186,13.2),btn:q(241,12.3),enet:q(358,10.6),usb:[474*u,550*u,625*u],uy:8.6,ul:8.3,hdmi:q(749,13),usbc:q(889,15.2),t:q(924,5.2)});
  pl(g,1052,2121,ww);pl(g,2129,2991,ww);
  for(const x of [1135,2129,2211,2997])k.put(g,scr(1.7),(x-52)*u,-5.4,1.2);for(const x of [1163,2112,2240,2983])k.put(g,tab(),(x-52)*u,-15.3,1.2);
  k.put(g,ink(1939*u,ww,(r,p)=>{const V=(t,x,y,z=2.5)=>p(t,(x-1104)*u,y,z,c);V('ENET 1',1296,18.6);V('ENET 2',1456,18.6);usbInk(r,(1576-1104)*u,18.6,c);V('LTC',1664,5.4);V('ALARM',1773,5.4);V('micro SD',1890,5.2);V('R-OUT',2031,10.4);
    V('SFP 1',2360,5.2);V('SFP 2',2494,5.2);V('REF A',2648,8);V('REF B',2855,8);V('A LOOP B',2751,6.6,2);V('TERM',2751,19,2);r.strokeStyle=c;r.lineWidth=.3;r.beginPath();for(const [a,b] of [[2628,2607],[2668,2687],[2835,2815],[2876,2894]]){r.moveTo((a-1104)*u,9.8);r.lineTo((b-1104)*u,12.4)}r.stroke()},9.4),(1052+1939/2)*u,-ww/2,1.24);
  for(const [i,x] of [['r-enet1',1296],['r-enet2',1456]]){const j=rj(0,'#e7d52c','#5fc36a');A(i,j,x,8.9);j.userData.l.forEach(m=>k.part(i,m,{at:[0,0,1]}))}
  A('r-usb',usbA(1),1571,9.4);A('r-ltc',three(11.9,9),1664,12.3);A('r-alarm',three(11.9,9),1773,12.3);
  {const s=new T.Group;s.add(k.box(14.6,2.6,.4,'#17191b'));k.put(s,k.box(13,1.4,.2,HOLE),0,0,.25);A('r-sd',s,1891,8.6)}
  A('r-rout',bnc(3.4,GOLD),2030,16.6);A('r-sfp',cage(13.6,10),2360,12.4);A('r-sfp',cage(13.6,10),2494,12.4);
  for(const x of [2607,2687])A('r-refa',bnc(3.4,GOLD),x,17);for(const x of [2815,2894])A('r-refb',bnc(3.4,GOLD),x,17);A('r-dip',dip(2),2751,12.8)}
 /* blades: the example on page 25. Slots 1 to 8 hold video cards, slots 9 to 16 switcher blades */
 k.put(R,ink(W,28,(g,p)=>{U12.slots.forEach((s,i)=>p(i+1,U12.X(s)+11,6,4.2,c,'center',700));earthInk(g,U12.X(148.7),16,c)},7.6),0,mmY(U12.base+14.5),.05);
 U12.slots.forEach((s,i)=>blade(stand(U12.X(s)),i<8?'hdbnc':'sdpe'));
 {const s=new T.Group;s.add(k.cyl(3.4,.8,MET,{seg:24}));s.add(k.cyl(1.9,8,MET,{seg:16}));P('r-earth',R,fuse(s),XX(148.7),mmY(U12.base+25),0)}

 /* ---- front: grille below, door above ---- */
 const G=k.group(root,0,0,zF-11),yb=fy(672);
 {const g=k.put(G,k.rbox(W-.6,yb+H/2-1.2,9.5,1.2,k.mat('#0c0d0e',{roughness:.8,metalness:0}),.6),0,(yb-H/2)/2,0);k.part('f-grille',g,{at:[0,0,10]});
  k.part('f-grille',hexes(G,W-12,(yb+H/2)-8,6.55,2.85,0,(yb-H/2)/2,9.55,(a,b)=>Math.abs(a)>W/2-19&&b>22),{at:[0,0,1]});
  for(const s of [-1,1]){const c=new T.Group;c.add(k.cyl(6.6,1.6,'#232526',{seg:28}));for(const a of [0,1]){const q=k.box(6.4,1.3,.2,HOLE);q.rotation.z=.8+a*up;k.put(c,q,0,0,1.55)}k.part('f-grille',k.put(G,c,s*214.2,fy(683),9.5),{at:[0,0,2]})}}
 const dh=H/2-yb,dc=(H/2+yb)/2,dark=k.mat('#0d0e0f',{roughness:.7,metalness:0});
 k.part('f-door',k.put(G,k.rbox(W-.6,dh-1,10,1.2,dark,.6),0,dc,0),{at:[150,-60,10]});
 /* white part, up to the black corner at the top and the hollow black curve at the bottom */
 const curve=[[617,608],[606,613],[590,620],[570,628],[549,635],[528,642],[508,647],[490,650.5],[479,653],[473,657.5]],topc=[[749,66.8],[751.5,69],[752,73],[754,78],[758,84],[764,90]],pt=([x,y])=>[fx(x)+.4,fy(y)-.3];
 k.part('f-door',k.put(G,k.plate([[473.4,66.8],...topc,[619,92],[619,606],...curve].map(pt).reverse(),1.4,k.mat('#e8eaeb',{roughness:.45}),.2),0,0,10),{at:[-190,40,2]});
 {const lit=new T.MeshBasicMaterial({color:new T.Color('#3cc6ff').convertSRGBToLinear(),toneMapped:false,side:T.DoubleSide}),strip=(l,w,sx,sy)=>{const q=l.map((p,i)=>[p[0]+sx*w*Math.sin(Math.PI*(i+.5)/l.length),p[1]+sy*w*Math.sin(Math.PI*(i+.5)/l.length)]);return new T.Mesh(new T.ShapeGeometry(k.shape([...l.map(pt),...q.map(pt).reverse()])),lit)};
  k.part('f-door',k.put(G,strip(curve,7,-.25,-1),0,0,11.52),{at:[fx(550),fy(632),1]});k.part('f-door',k.put(G,strip(topc,7,-1,.1),0,0,11.52),{at:[fx(748),fy(76),1]})}
 /* name in plain type, reading upwards */
 {const t=k.text('Ultr\u0131x',{h:46,w:700,color:'#1b1c1e'});const o=k.group(G,fx(541),fy(369),11.6);o.rotation.z=up;o.add(t)}
 /* touchscreen */
 {const w=(937-617)*.7311,h=(651-87)*.7337,cx=fx(777),cy=fy(369),b=k.group(G,cx,cy,10);b.add(k.rbox(w,h,2.6,.8,'#060708',.3));
  const sw=312*.7311,sh=554*.7337,s=k.screen(sw,sh,1400,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#18b4ee');g.addColorStop(1,'#0a86d2');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#e9f7ff';c.textAlign='center';c.textBaseline='middle';c.font='700 '+w*.24+'px "Barlow Semi Condensed",Barlow,Arial,sans-serif';c.fillText('Ultr\u0131x',w/2,h/2)});k.put(b,s,0,0,2.7);k.part('f-touch',b,{at:[0,90,3]})}
 /* handle hollow, USB port and network lamps on the black part */
 {const g=k.group(G,fx(1017),fy(397),10);g.add(k.rbox(48.3,102.7,.7,4,HOLE,0));k.put(g,k.rbox(15,99,1.4,.6,dark,.1),-15.4,0,0);k.put(g,k.rbox(10.6,93,.6,2,k.mat('#3f4244',{metalness:.2,roughness:.6}),.1),-2.6,-4.6,.6);k.part('f-handle',g,{at:[8,0,1]})}
 {const g=k.group(G,fx(1022.5),fy(634.5),10);g.add(k.rbox(20.5,12.6,.5,3.4,HOLE,.1));k.put(g,usbA(),0,0,.4);k.part('f-usb',g,{at:[0,0,2]})}
 [1018,1029.5].forEach((x,i)=>{const o=new T.Mesh(new T.BoxGeometry(4.6,11.4,.6),new T.MeshBasicMaterial({color:new T.Color(i?'#0c62a0':'#66d4ff').convertSRGBToLinear(),toneMapped:false}));k.part('f-led',k.put(G,o,fx(x),fy(73.6),10.2),{at:[0,0,1]})});
 /* hinges, half on the ear and half on the door */
 for(const [a,b] of [[90,183],[553,643]]){const h=(b-a)*.7337,g=k.group(G,0,fy((a+b)/2),0);k.put(g,k.rbox(17,h,17,1.4,dark,.6),fx(488),0,0);k.put(g,k.rbox(17,h,17,1.4,dark,.6),fx(461),0,0);k.put(g,k.box(9.5,h-1,12,dark),fx(474.6),0,0);k.part('f-hinge',g,{at:[fx(488),0,17]})}}
function hxBuild(k,id){return id=='fr12'?hxFr12(k):hxFr5(k)}
