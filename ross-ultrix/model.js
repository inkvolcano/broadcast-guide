/* Ross Ultrix routers. Everything is drawn in millimetres and scaled by S: 1 unit = 44 mm.
   Sizes: 17.5 x 7.9 in, 1.74 / 3.48 / 8.7 in high (Installation Guide, page 79).
   Rear positions: measured from Figures 8 to 11 and 56 to 76. The drawings squeeze the height, so heights are stretched to the published size.
   Front positions: measured from the maker's square-on product photos. */
const UX_S=1/44,UX_W=444.5,UX_BW=415.4,UX_BH=22.1;
const UX_FR={
 fr1:{h:44.2,ns:1,slots:['1'],rear:'small',
  edge:[[230.4,.965],[232.2,.895],[235,.826],[238.7,.756],[239.7,.686],[239.7,.616],[238.7,.547],[236.9,.453],[235,.384],[232.2,.314],[228.5,.244],[221.1,.174],[208.1,.105],[189.5,.035]],
  lcd:[318.5,.52],joy:[354.7,.52],led:[402,411.3,9.6],logo:[104,.5,22],ear:[-15.9,15.9],fans:[[0]]},
 fr2:{h:88.4,ns:1,slots:['1','2','3'],rear:'small',
  edge:[[224.8,.984],[225.7,.941],[229.5,.887],[230.4,.844],[233.2,.801],[236.9,.758],[240.7,.704],[241.4,.661],[241.6,.618],[241.6,.565],[240.7,.522],[239.7,.478],[238.8,.435],[236,.382],[234.1,.339],[231.3,.296],[226.7,.242],[222,.199],[215.5,.156],[205.2,.113],[185.6,.059],[167,.016]],
  lcd:[318,.5],joy:[354.4,.5],led:[401,410.4,11],logo:[104,.48,24],ear:[-38.1,38.1],fans:[[-21,21]]},
 fr5:{h:221,ns:0,slots:['FLEX','1','2','3','4','5','6','7','8'],rear:'big',psu:[51.7,62.1,72.5,82.9],pwr:108.5,stud:[19.5,26.7]},
 nsfr5:{h:221,ns:1,slots:['FLEX','1','2','3','4','5','6','7','8'],rear:'big',psu:[41.4,52,62.4,72.9,84.7,95,105.4,115.9],pwr:122.6,stud:[12.4,19.6]}
};
for(const i of ['fr5','nsfr5'])Object.assign(UX_FR[i],{
  edge:[[189,.99],[192.1,.961],[194.9,.932],[198.8,.902],[201.7,.873],[203.6,.844],[210.3,.815],[217,.786],[218.9,.757],[219.9,.728],[220.8,.699],[221.1,.67],[221.2,.641],[221.1,.612],[220.8,.583],[219.9,.554],[218.9,.525],[217.2,.496],[216,.471],[213.1,.442],[211.2,.413],[208.4,.384],[204.9,.355],[201.3,.326],[196.9,.297],[192.1,.268],[186.3,.239],[179.6,.21],[172,.18],[162.4,.151],[150.9,.122],[138.4,.093],[120.2,.064],[94.4,.035],[88.6,.006]],
  lcd:[319.5,.502],joy:[358.7,.502],led:[401,411.4,12],logo:[99.6,.489,24],ear:[-104.15,-59.7,59.7,104.15],fans:[[-86,-43,0,43,86]]});

function uxBuild(k,id){
 const T=k.T,F=UX_FR[id],H=F.h,root=k.group(null,0,0,0);root.scale.setScalar(UX_S);
 const BLK='#0e0f10',CH='#17181a',SIL=k.mat('#c9cccd',{metalness:.35,roughness:.5}),DRK=k.mat('#29282c',{metalness:.2,roughness:.6}),MET=k.mat('#c3c8ca',{metalness:.8,roughness:.3}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),HOLE='#08090a',WHT=k.mat('#e9ebea',{roughness:.7});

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
 const bnc=(r=3.68)=>{const g=new T.Group;g.add(k.cyl(r,1.6,MET,{seg:24}));g.add(k.cyl(r*.86,9,MET,{seg:24}));k.put(g,k.cyl(r*.58,.12,HOLE,{seg:20}),0,0,8.95);k.put(g,k.ring(r*.4,r*.24,.5,WHT),0,0,8.9);k.put(g,k.cyl(r*.15,1,GOLD,{seg:8}),0,0,8.6);for(const s of [-1,1])k.put(g,k.box(.7,1.1,1.2,MET),0,s*(r*.86+.45),6.4);return g};
 const row=(xs,y,r)=>{const g=new T.Group;for(const x of xs)k.put(g,bnc(r),x,y,0);return fuse(g)};
 const rj=(rot)=>{const g=new T.Group;g.add(k.frame(13,11.6,1.6,.9,.5,MET));g.add(k.box(11.6,10.2,.3,HOLE));k.put(g,k.box(4.2,1.8,.4,'#2a2c2e'),0,-4.2,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,3,.3,GOLD),-3.6+i*1.02,2.2,.2);const l=[];for(const s of [-1,1]){const m=k.box(2.4,1.5,.5,s<0?'#2fbf4a':'#d8a62a');k.put(g,m,s*4.3,4,1.2);l.push(m)}if(rot)g.rotation.z=rot;g.userData.l=l;return g};
 const usbA=(v,c)=>{const g=new T.Group;g.add(k.frame(10.3,5.7,1.6,.55,.4,MET));g.add(k.box(9.4,4.8,.3,HOLE));k.put(g,k.box(8,1.4,1.2,c||'#e6e8e8'),0,.8,.7);if(v)g.rotation.z=Math.PI/2;return g};
 const usbB=()=>{const g=new T.Group;g.add(k.frame(8,2.6,1.2,.35,.5,MET));g.add(k.rbox(7.4,2,.3,.4,HOLE,0));k.put(g,k.box(5,.5,.9,'#3b3f42'),0,0,.5);return g};
 const cage=(w=13.1,h=9.7,dark)=>{const g=new T.Group;g.add(k.frame(w,h,1.8,.5,.3,dark?'#6f7376':MET));g.add(k.box(w-1,h-1,.3,HOLE));k.put(g,k.box(w-3,.5,.6,'#33373a'),0,-h/2+1.7,.2);k.put(g,k.box(3,1,1.4,MET),0,-h/2+.9,.6);for(const s of [-1,1])for(let i=-1;i<2;i++)k.put(g,k.box(.35,2,.5,MET),s*(w/2+.15),i*2.7,1);return fuse(g)};
 const psu=()=>{const g=new T.Group;g.add(k.frame(9.4,9.6,7,.8,.4,WHT));k.put(g,k.box(4,3.2,5,WHT),0,6.2,3);k.put(g,k.box(2.4,.6,6,'#cfd2d1'),0,7.6,4);g.add(k.box(8,8.2,1,WHT));for(const x of [-1,1])for(const y of [-1,1]){k.put(g,k.frame(3.3,3.3,6,.35,(x*y>0)?.9:.15,WHT),x*1.75,y*1.75,.6);k.put(g,k.box(2.7,2.7,.3,HOLE),x*1.75,y*1.75,.6);k.put(g,k.cyl(.55,4.5,GOLD,{seg:8}),x*1.75,y*1.75,.6)}return fuse(g)};
 const bolt=()=>{const g=new T.Group;g.add(k.cyl(3.9,.5,'#8d9294'));g.add(k.cyl(3.2,3.6,MET,{seg:6}));k.put(g,k.cyl(1.5,.1,'#8d9294'),0,0,3.56);return fuse(g)};
 const scr=(r=1.45,m=MET)=>{const g=new T.Group;g.add(k.cyl(r,.9,m,{seg:20}));for(const a of [0,1]){const q=k.box(r*1.25,r*.26,.12,HOLE);q.rotation.z=.8+a*Math.PI/2;k.put(g,q,0,0,.88)}return fuse(g)};
 const slotScr=()=>{const g=new T.Group;g.add(k.cyl(2.1,2.4,MET,{seg:24}));k.put(g,k.box(3.6,.5,.15,HOLE),0,0,2.36);return fuse(g)};
 const lamp=(r,c)=>{const g=new T.Group;g.add(k.ring(r+.45,r,.8,'#3b3f42'));g.add(k.cyl(r,.7,c));return g};
 const P=(i,g,o,x,y,z=1.2,opt={})=>k.part(i,k.put(g,o,x,y,z),opt);

 /* ---- blades. x from the blade's left edge, y down from its top edge ---- */
 const OUT=Array.from({length:16},(_,i)=>104.5+i*9.838),IN=Array.from({length:16},(_,i)=>263.2+i*9.846);
 const shared={};const sheet=(n,draw)=>(shared[n]??=ink(UX_BW,UX_BH-.3,draw,9.8)).clone();
 const nums=(p,xs,y,c)=>xs.forEach((x,i)=>p(i+1,x,y,2.7,c));
 function blade(par,kind,top,X0=29.1){
  const g=k.group(par,X0-UX_W/2,H/2-top,0),dark=/sfp|ipx|ip$|modx/.test(kind),c=dark?DRK:SIL,ic=dark?'#eceeee':'#141617',at=(i,o,x,y,opt,z)=>P(i,g,o,x,-y,z,opt);
  k.put(g,k.rbox(UX_BW-.4,UX_BH-.35,1.2,.3,c,.12),UX_BW/2,-UX_BH/2,0);
  const pr=(n,d)=>k.put(g,sheet(n,(q,p)=>{warnInk(q,({hdx:94.2,hdbnc:94.2,sfp:93.9,ipx:88.1,ip:-9,modx:120})[kind],3.6,ic);d(q,p)}),UX_BW/2,-UX_BH/2,1.23);
  for(const x of [2.5,UX_BW-3])at('blade-screw',scr(),x,3.6);
  const bx={hdx:94.2,hdbnc:94.2,sfp:93.9,ipx:88.1,ip:94.3,modx:120}[kind];at('blade-bolt',bolt(),bx,11.4,{at:[0,0,4]});
  if(kind=='hdx'){
   pr('hdx',(q,p)=>{p('Ultrix HDX-IO',5.3,4,3.2,ic,'left',700);usbInk(q,24.4,19,ic);'ABCD'.split('').forEach((l,i)=>p(l,[40.6,54.7,68.5,82.6][i],19.1,2.8,ic));p('OUT',178.3,3.6,3.1,ic,'center',700);p('IN',337,3.6,3.1,ic,'center',700);nums(p,OUT,8.4,ic);nums(p,IN,8.4,ic)});
   at('hdx-usb',usbA(),24.4,11.8);[40.6,54.7,68.5,82.6].forEach((x,i)=>at('hdx-aux-'+'abcd'[i],cage(),x,9));
   at('hdx-out',row(OUT.map(x=>x-178.3),0,3.32),178.3,15.6,{zoom:6});at('hdx-in',row(IN.map(x=>x-337),0,3.32),337,15.6,{zoom:6});
  }
  if(kind=='hdbnc'){
   pr('hdbnc',(q,p)=>{p('Ultrix-HDBNC-IO',10,11,4.2,ic,'left',700);p('AUX A',69.3,19.4,2.6,ic);p('AUX B',83.2,19.4,2.6,ic);p('OUT',178.3,7.5,2.3,ic,'center',700);p('IN',337,7.5,2.3,ic,'center',700);nums(p,OUT,4.2,ic);nums(p,IN.slice(0,15),4.2,ic);p('16',IN[15]-3.6,7,2.7,ic)});
   at('hdb-aux',cage(),69.3,10,{});at('hdb-aux',cage(),83.2,10);
   at('hdb-out',row(OUT.map(x=>x-178.3),0),178.3,14.2,{zoom:6});at('hdb-in',row(IN.map(x=>x-337),0),337,14.2,{zoom:6});
  }
  if(kind=='sfp'){
   const X=[114.3,129.4,144.4,159.5,174.6,189.7,210.6,225.8,240.9,256,271.2,286.3,307.1,322.2,337.3,352.5,367.6,382.7];
   pr('sfp',(q,p)=>{p('Ultrix-SFP-IO',7,11,5,ic,'left',700);X.forEach((x,i)=>p(i<2?'AUX '+'AB'[i]:i-1,x,18.8,2.7,ic))});
   X.forEach((x,i)=>at(i<2?'sfp-aux':'sfp-ports',cage(13.6,10.6,1),x,9.3));at('blade-usb',usbB(),68.3,14.7);at('blade-usb',usbB(),401.9,14.7);
  }
  if(kind=='ipx'){
   const A=[38.7,51.9,64.7,77.8],Q=[161,179.8,198.4,217];
   pr('ipx',(q,p)=>{p('Ultrix IPX-IO',5,4,3.1,ic,'left',700);usbInk(q,23.6,18.6,ic);A.forEach((x,i)=>p('ABCD'[i],x,18,2.8,ic));Q.forEach((x,i)=>p(i+1,x,18,2.8,ic));p('100G',189.1,18,2.8,ic);q.strokeStyle=ic;q.lineWidth=.3;q.beginPath();for(const [a,b] of [[163.2,177.4],[182,185],[193.2,196.2],[200.7,214.8]]){q.moveTo(a,18);q.lineTo(b,18)}q.stroke()});
   at('ipx-usb',usbA(),23.6,11);A.forEach((x,i)=>at('ipx-aux',cage(12.5,11.8,1),x,8.9));Q.forEach(x=>at('ipx-ports',cage(12.5,12.2,1),x,8.9));at('ipx-psu',psu(),376.7,12.2);
  }
  if(kind=='ip'){
   const Q=[172.7,192.8,298.7,318.8],A=[238.7,252.7];
   pr('ip',(q,p)=>{p('Ultrix-IP-IO',7.4,11,4.4,ic,'left',700);[['PORT 1',164.8,'right'],['PORT 2',200.8,'left'],['AUX 1',230.4,'right'],['AUX 2',260.8,'left'],['PORT 3',290.8,'right'],['PORT 4',326.8,'left']].forEach(l=>p(l[0],l[1],10,2.5,ic,l[2]))});
   Q.forEach(x=>at('ip-ports',cage(13.2,13.2,1),x,10));A.forEach(x=>at('ip-aux',cage(13.2,13.2,1),x,10));at('blade-usb',usbB(),68.7,14);
   const d=new T.Group;d.add(k.box(8,3,1.4,'#1a1c1d'));for(const s of [1])k.put(d,k.box(3,1.6,1,WHT),1.4,0,.9);k.put(g,d,82.8,-13.6,1.6);
  }
  if(kind=='modx'){
   const f=.3578,A=[62.6,76.9,91.2,105.5],M=[[127,197.2],[197.5,267.6],[268,338],[338.8,408.6]],N=['ULTRIX-MOD-SFP','ULTRIX-MOD-SDI','ULTRIX-MOD-STRM','ULTRIX-MOD-SFP'];
   pr('modx',(q,p)=>{p('ULTRIX-MODX-IO',7.2,17.8,2.9,ic,'left',700);usbInk(q,18.2,3.2,ic);A.forEach((x,i)=>p('ABCD'[i],x,18.6,2.8,ic))});
   at('modx-usb',usbA(0,'#2f7fe0'),18.2,10);at('modx-psu',psu(),46.9,12.8);A.forEach((x,i)=>at('modx-aux',cage(13.6,12,1),x,9.2));
   M.forEach(([a,b],m)=>{const w=b-a,q=k.group(g,(a+b)/2,-UX_BH/2,1.2),y=v=>UX_BH/2-v;k.put(q,k.rbox(w,UX_BH-.8,1,.2,SIL,.1),0,0,0);
    k.put(q,ink(w,UX_BH-.8,(c,p)=>{const X=v=>v-a;p(N[m],6.6,2.5,2.3,'#141617','left');const n=m%3==0;
      if(m==1){[[78,86],[93,100]].forEach(()=>0);[204.3,211.8,219.6,227].forEach((x,i)=>p(i+1,X(x)+.2,19,2.5,'#141617'));p('OUT',X(215.7),19,2.5,'#141617');[234.7,242.2,250,257.6].forEach((x,i)=>p(i+1,X(x)+.2,19,2.5,'#141617'));p('IN',X(246.1),19,2.5,'#141617')}
      if(n)for(let i=0;i<4;i++)p(i+1,12.2+i*15.2,19.4,2.7,'#141617');if(m==2)p('ENET',15.2,19.6,2.6,'#141617')},14),0,0,1.03);
    for(const s of [-1,1]){P('modx-screws',q,slotScr(),s*(w/2-2.9),y(4.6),1);for(const v of [11.6,17])k.put(q,scr(1.2),s*(w/2-2.9),y(v),1)}
    if(m%3==0)for(let i=0;i<4;i++)P('mod-sfp',q,cage(13.6,13,1),-w/2+12.2+i*15.2,y(11.2),1);
    if(m==1){const z=(x,l)=>k.put(l,bnc(3.3),x,0,0);const o=new T.Group,n=new T.Group;[[207.2,14],[212.5,8.6],[222.2,14],[227.6,8.6]].forEach(([x,v])=>k.put(o,bnc(3.3),x-(a+b)/2,y(v),0));[[237.6,14],[242.6,8.6],[252.2,14],[258,8.6]].forEach(([x,v])=>k.put(n,bnc(3.3),x-(a+b)/2,y(v),0));k.part('mod-sdi-out',k.put(q,fuse(o),0,0,1));k.part('mod-sdi-in',k.put(q,fuse(n),0,0,1))}
    if(m==2)P('mod-strm',q,rj(),-w/2+15.2,y(11),1)});
  }
  return g}

 /* ---- chassis ---- */
 const zR=-100,zB=78,D=zB-zR,mid=(zR+zB)/2,steel=k.mat(CH,{metalness:0,roughness:.88});
 const wall=(w,h,d,x,y,z)=>k.put(root,k.box(w,h,d,steel),x,y,z);
 wall(UX_W,1.4,D,0,H/2-.7,mid);wall(UX_W,1.4,D,0,-H/2+.7,mid);wall(1.4,H,D,-UX_W/2+.7,0,mid);wall(1.4,H,D,UX_W/2-.7,0,mid);wall(UX_W-2,H-2,1,0,0,zR+1);
 /* rack ears */
 for(const s of [-1,1]){const e=new T.Group;e.add(k.rbox(19,H-.6,2.6,1,BLK,.3));for(const y of F.ear)k.put(e,k.rbox(10,6.6,2.8,3.3,HOLE,0),s*1.2,y,0);k.part('ears',k.put(root,e,s*(UX_W/2+9.5),0,zB-2.6),{at:[0,F.ear[0],3]})}
 /* fans: air goes in at the right side and out at the left side */
 const rs=k.face(root,'right',0,0,0);rs.rotation.y=Math.PI/2;rs.position.set(UX_W/2,0,0);
 const ls=k.face(root,'right',0,0,0);ls.rotation.y=-Math.PI/2;ls.position.set(-UX_W/2,0,0);
 const fan=()=>{const g=new T.Group;g.add(k.cyl(18.6,.3,HOLE,{seg:40}));for(let i=0;i<7;i++){const b=k.box(5,11,.2,'#26282a');b.position.set(Math.cos(i*.898)*11.5,Math.sin(i*.898)*11.5,.25);b.rotation.z=i*.898-.6;g.add(b)}k.put(g,k.ring(13.2,11.8,.7,steel),0,0,.1);g.add(k.cyl(6.6,.8,steel));for(let i=0;i<4;i++){const b=k.box(37,2.2,.8,steel);b.rotation.z=Math.PI/4+i*Math.PI/2;if(i<2){b.position.z=.4;g.add(b)}}return fuse(g)};
 for(const y of F.fans[0])for(const x of [-52,-10])k.part('intake',k.put(rs,fan(),x,y,.1),{at:[0,0,1]});
 {const g=new T.Group,n=[],p=5.4,rw=Math.floor((H-7)/(p*.866)),cl=Math.floor((D-14)/p),c=new T.CylinderGeometry(2.35,2.35,.3,6);c.rotateX(Math.PI/2);for(let r=0;r<rw;r++)for(let i=0;i<cl;i++)n.push([(i-(cl-1)/2+(r%2?.25:-.25))*p,(r-(rw-1)/2)*p*.866]);const m=new T.InstancedMesh(c,k.mat(HOLE),n.length),q=new T.Matrix4;n.forEach(([x,y],i)=>m.setMatrixAt(i,q.makeTranslation(x,y,0)));g.add(m);k.part('exhaust',k.put(ls,g,-mid*-1,0,.05),{at:[0,0,1]})}

 /* ---- rear ---- */
 const R=k.face(root,'right',0,0,zR),L=-UX_W/2,rY=mm=>H/2-mm,big=F.rear=='big';
 const pt=.9798,led2=(j)=>j.userData.l;
 if(!big){
  const o=H-44.2,y=m=>rY(o+m);
  k.put(R,k.rbox(UX_W-.4,H-.4,1,.3,SIL,.1),0,0,0);
  /* fixed lower half: ENET, USB, power, reference and slot with 16 x 16 SDI */
  const lowX=i=>(i-99.3)*pt;
  k.put(R,ink(UX_W,44.2,(g,p)=>{const c='#141617';p('ENET 1',9.6,3.4,2.8,c);p('ENET 2',9.6,42.2,2.8,c);usbInk(g,21.7,14.5,c,-Math.PI/2);if(F.h<50)earthInk(g,25,5,c);p('1',27.6,28.4,2.6,c);p('4',71,28.4,2.6,c);p('REF',83.4,24.6,2.6,c);p('A',76.6,28,2.7,c);p('B',90.2,28,2.7,c);p('AUX A',106.6,41.2,2.8,c);p('AUX B',120.7,41.2,2.8,c);p('OUT',207.5,29.3,2.3,c,'center',700);p('IN',365.8,29.3,2.3,c,'center',700);
   for(let i=0;i<16;i++){p(i+1,133.7+i*9.836,26,2.6,c);p(i+1,292+i*9.846,26,2.6,c)}
   g.strokeStyle='#5d6264';g.lineWidth=.35;g.beginPath();g.moveTo(29.1,22.3);g.lineTo(UX_W,22.3);g.moveTo(29.1,0);g.lineTo(29.1,22.3);g.stroke()},9.2),0,y(22.1),1.03);
  const at=(i,ob,x,yy,opt)=>P(i,R,ob,L+x,y(yy),1,opt);
  const e1=rj(Math.PI),e2=rj();at('enet1',e1,9.6,12.4);at('enet2',e2,9.6,32.4);[...led2(e1),...led2(e2)].forEach(m=>k.part('enet-lamps',m,{at:[0,0,1]}));
  at('usb',usbA(1),21.7,30);
  [33.8,44.1,54.4,64.7].forEach(x=>at('psu',psu(),x,35.3));
  at('refa',bnc(4.9),78.1,35.4);at('refb',bnc(4.9),88.7,35.4);const sw=new T.Group;sw.add(k.box(3.2,1.7,1.4,'#17191b'));k.put(sw,k.box(1.2,1,1,WHT),-.7,0,.8);at('ref-switch',sw,83.4,42);
  at('fix-aux',cage(),106.6,33);at('fix-aux',cage(),120.7,33);
  at('fix-out',row(Array.from({length:16},(_,i)=>(i-7.5)*9.836),0),207.5,35.4,{zoom:6});at('fix-in',row(Array.from({length:16},(_,i)=>(i-7.5)*9.846),0),365.8,35.4,{zoom:6});
  if(F.h>50){k.put(R,ink(29,44,(g)=>earthInk(g,13.6,6.5,'#141617')),L+14.6,H/2-22,1.03);const s=new T.Group;s.add(k.cyl(2,.8,MET));s.add(k.cyl(1.1,7,MET));P('earth',R,fuse(s),L+14,H/2-13.6,1)}
  else{const s=new T.Group;s.add(k.cyl(1.9,.8,MET));s.add(k.cyl(1,5,MET));P('earth',R,fuse(s),L+25,H/2-10.2,1)}
 }else{
  const at=(i,ob,x,yy,opt)=>P(i,R,ob,L+x*pt,rY(yy*H/163),1,opt),Y=v=>v*H/163;
  k.put(R,k.rbox(UX_W-.4,H-.4,1,.3,DRK,.1),0,0,0);
  const c='#eceeee',pw=F.pwr*pt;
  const pl=(a,b)=>k.put(R,k.rbox((b-a)*pt-.4,UX_BH-.4,1.2,.3,SIL,.12),L+(a+b)/2*pt,rY(UX_BH/2),0);pl(F.pwr,281.1);pl(281.1,367.4);pl(367.4,453.7);
  [F.pwr+2.2,277.7,370.8,451].forEach(x=>k.put(R,scr(),L+x*pt,rY(4.4),1.2));[284.5,363.9].forEach(x=>k.put(R,scr(),L+x*pt,rY(4.4),1.2));
  k.put(R,ink(UX_W,H,(g,p)=>{const X=v=>v*pt;earthInk(g,X(F.stud[1]),Y(10.1),c);p('PWR',X(F.psu[0]-(F.psu.length>4?9:12)),Y(10.1),3,c);
   if(F.psu.length>4)F.psu.forEach((x,i)=>p(i+1,X(x-3.2),Y(4.6),2.7,c));else{p('1',X(45.3),Y(4.8),2.7,c);p('4',X(89.4),Y(4.8),2.7,c)}
   p('FLEX',X(28.7),Y(23.1),2.8,c,'right');p('SLOT',X(28.7),Y(26.5),2.8,c,'right');p('ENET 1',X(16.4),Y(35.8),2.8,c);p('ENET 2',X(16.4),Y(68.5),2.8,c);usbInk(g,X(16.5),Y(88.6),c);
   for(const [n,y0] of [['A',105.2],['B',130.8]]){p('REF '+n,X(5.6),Y(y0+4),2.4,c);g.fillStyle=c;for(const s of [-1,1]){g.beginPath();const cy=Y(y0+4)+s*2.7;g.moveTo(X(10.2),cy+s*-.9);g.lineTo(X(12.2),cy+s*-.9);g.lineTo(X(12.2),cy+s*1);g.fill()}}
   p('LOOP A',X(12.2),Y(120),2.2,c,'right');p('B',X(12.2),Y(123.4),2.2,c,'right');p('TERM',X(22),Y(121.6),2.2,c,'left');p('ALARM',X(16.3),Y(147),2.8,c);
   p('Ultrix-UCCI',X(287.2),4.7,4.2,'#141617','left',700);usbInk(g,X(322.8),19.6,'#141617');
   ['STATUS','PRIM/SEC','ALARM','AUX'].forEach((t,i)=>{g.save();g.translate(X([331.6,337,342.4,347.8][i]),11);g.rotate(-.72);p(t,0,0,2.3,'#141617','left');g.restore()})},9.2),0,0,1.24);
  F.psu.forEach(x=>at('psu',psu(),x,9.4));
  const st=new T.Group;st.add(k.cyl(2,.8,MET));st.add(k.cyl(1.2,7,MET));at('earth',fuse(st),F.stud[0],10.1);
  const e1=rj(-Math.PI/2),e2=rj(-Math.PI/2);at('enet1',e1,16.4,44.2);at('enet2',e2,16.4,76.9);[...led2(e1),...led2(e2)].forEach(m=>k.part('enet-lamps',m,{at:[0,0,1]}));
  at('usb',usbA(),16.4,94.6);
  for(const y0 of [105.2,113.3])at('refa',bnc(3.68),16.9,y0);for(const y0 of [130.8,138.9])at('refb',bnc(3.68),16.9,y0);
  const dip=new T.Group;dip.add(k.box(7.9,7.6,2.4,'#1a1c1d'));for(const s of [1,-1]){k.put(dip,k.box(5.8,1.9,.2,'#050606'),0,s*1.8,1.2);k.put(dip,k.box(2.6,1.7,1.2,WHT),1.5,s*1.8,1.5)}at('dip',dip,17.2,121.7);
  const al=new T.Group;al.add(k.box(9.5,14.4,2,WHT));for(const s of [-1,1])k.put(al,k.box(3.8,2,6,WHT),2.8,s*6.2,3);k.put(al,k.box(1.3,8,6,WHT),4.1,0,3);for(const y of [-4.6,0,4.6]){k.put(al,k.cyl(1.25,.3,HOLE,{seg:16}),-2.4,y,1);k.put(al,k.cyl(.5,6,GOLD,{seg:8}),-2.4,y,1)}at('alarm',fuse(al),16.3,155.1);
  const uy=v=>v/163*H;const U=(i,ob,x,yy)=>P(i,R,ob,L+x*pt,rY(yy),1.2);
  const sd=new T.Group;sd.add(k.frame(15,3.2,.8,.4,.3,'#17191b'));sd.add(k.box(14,2.2,.2,HOLE));k.put(sd,k.box(11,.9,1.4,'#2f3336'),0,0,.5);U('ucci-sd',sd,303.6,15.6);k.put(R,k.cyl(.9,.1,HOLE,{seg:16}),L+316.4*pt,rY(15.6),1.2);
  U('ucci-usb',usbA(1),322.8,8.8);['#2fd05a','#2fd05a','#3a2020','#33373a'].forEach((q,i)=>U('ucci-leds',lamp(1.4,q),[330.7,336.1,341.5,346.9][i],15.4));
 }
 /* blades */
 const swap=big?['hdbnc','ip','modx']:['hdbnc','sfp','ipx','ip','modx'],x0=big?29.4:29.1;
 F.slots.forEach((s,i)=>{const y=big?UX_BH*(i+1):UX_BH*i;let kind='hdx';if(big&&s=='6')kind='sfp';if(big&&s=='7')kind='ipx';const b=blade(R,kind,y,x0);if(s=='FLEX')k.part('flex-slot',k.put(b,k.box(1,UX_BH-1,.6,'#3fb6e8'),-.9,-UX_BH/2,1.2));
  if(s=='1')for(const e of swap){k.extra(e,b,true);k.extra(e,blade(R,e,y,x0))}});

 /* ---- inside, behind the door ---- */
 const grn=k.mat('#0c3f1c',{roughness:.6}),bx=v=>-UX_W/2+v*UX_W,by=v=>H/2-v*H,br=big?.884:.899,I=k.group(root,0,0,58);
 {const w=UX_W*br-4,b=new T.Group;b.add(k.box(w,H-6,1.6,grn));
  k.part('mainboard',k.put(I,b,bx(br/2)+0,0,0),{at:[-60,0,2]});}
 const fm=(y,h,n)=>{const g=new T.Group,w=UX_W*(1-br)-6;g.add(k.box(w,h,4,'#1b1c1e'));k.put(g,k.rbox(w-6,h-5,3,2,'#26282a',.5),0,0,2);return k.put(I,g,bx((1+br)/2),y,-4)};
 if(!big){k.part('fanmod',fm(0,H-6));const tab=(s)=>{const g=new T.Group;g.add(k.rbox(UX_W*.05,H*.62,1.4,4,MET,.2));k.put(g,k.box(UX_W*.02,H*.8,1.4,MET),-s*UX_W*.016,0,.7);return g};k.put(I,tab(1),bx(.03),0,3);const t=k.put(I,tab(-1),bx(.93),0,3);k.put(I,k.rbox(9,9,1.4,2,MET,.2),bx(.89),by(.8),3);k.part('fan-screw',k.put(I,scr(2.6),bx(.89),by(.8),4.6));}
 else{for(let i=0;i<5;i++){const y=by(.1+i*.2);k.part('fanmod',fm(y,40));k.put(I,k.rbox(7,7,1.4,1.5,MET,.2),bx(.896),y-3,3);k.part('fanmod',k.put(I,scr(2.2),bx(.896),y-3,4.4))}
  const s=new T.Group;s.add(k.box(19,25,1.4,MET));k.put(s,k.plate([[-9,12],[9,12],[0,2]],.4,'#17191b',.05),0,0,.8);k.part('sd',k.put(I,s,bx(.567),by(.217),1.6));
  const c=new T.Group;c.add(k.box(30,31,2,WHT));k.put(c,k.cyl(10,3.2,MET),2,0,1);for(const y of [-7,0,7])k.put(c,k.box(11,3,1,WHT),9,y,4.4);k.part('battery',k.put(I,c,bx(.326),by(.843),1.6))}

 /* ---- door: white wing, wave light and black half ---- */
 const door=k.group(root,0,-H/2,zB),G=k.group(door,0,H/2,0),dx=v=>v-UX_W/2,dy=f=>(f-.5)*H;
 k.part('door',k.put(G,k.rbox(UX_W-.6,H-.8,19,1.2,k.mat('#101112',{roughness:.7,metalness:0}),.6),0,0,0),{at:[150,-H*.36,19]});
 const E=[[F.edge[0][0],1],...F.edge,[F.edge.at(-1)[0],0]].map(([x,f])=>[dx(x),(f-.5)*(H-1)]),cl=(H-1)/2;
 k.part('door',k.put(G,k.plate([[-UX_W/2+.4,cl],[-UX_W/2+.4,-cl],...E.slice().reverse()],3,k.mat('#e8eaeb',{roughness:.45}),.4),0,0,19),{at:[-200,0,3]});
 {const w=big?3.4:4.2,s=E.slice(1,-1),r=s.map(([x,y],i)=>{const a=s[Math.max(0,i-1)],b=s[Math.min(s.length-1,i+1)],nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1,t=Math.sin(Math.PI*(i+.6)/(s.length+.2));return [x+nx/l*w*t,y+ny/l*w*t]});
  const o=new T.Mesh(new T.ShapeGeometry(k.shape([...s,...r.reverse()])),new T.MeshBasicMaterial({color:new T.Color('#3cc6ff').convertSRGBToLinear(),toneMapped:false,side:T.DoubleSide}));const i=Math.floor(s.length*.5);k.part('wave',k.put(G,o,0,0,19.12),{at:[s[i][0]+2,s[i][1],0]});
  const m=new T.Mesh(new T.ShapeGeometry(k.shape([...s.map(([x,y])=>[x,y]),...s.map(([x,y],i)=>[r[s.length-1-i][0]*2-x,r[s.length-1-i][1]*2-y]).reverse()])),new T.MeshBasicMaterial({color:'#1b7fb8',transparent:true,opacity:.35,toneMapped:false,side:T.DoubleSide,depthWrite:false}));k.put(G,m,0,0,19.06)}
 /* name in plain type; the blue dot marks the NS frames */
 {const c=document.createElement('canvas').getContext('2d');c.font='700 44px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const h=F.logo[2],sc=h/34,w=c.measureText('Ultr\u0131x').width,p=c.measureText('Ultr').width+c.measureText('\u0131').width/2,X=dx(F.logo[0]),Y=dy(F.logo[1]);
  const tx=k.put(G,k.text('Ultr\u0131x',{h,w:700,color:'#1b1c1e'}),X,Y,22.1),wx=92/(w*sc);tx.scale.x=wx;const d=k.cyl(h*.1,.12,F.ns?'#1689cf':'#1b1c1e',{seg:24});k.put(G,d,X+(p-w/2)*sc*wx,Y+h*.52,22);if(F.ns)k.part('ns-dot',d,{at:[0,0,1]})}
 if(!big)for(const s of [-1,1])k.put(G,k.box(1.2,5,6,HOLE),s*(UX_W/2-.6),0,3);
 /* display, joystick and network lamps */
 {const [x,f]=F.lcd,g=new T.Group;g.add(k.frame(43,15.6,1.2,2.4,1.2,'#1a1b1d'));const s=k.screen(38,10.6,760,(c,w,h,st)=>{c.fillStyle='#2b6fd4';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 '+w/17.6/.6+'px "Courier New",monospace';c.textBaseline='middle';const l=st.lcd||['IP: ###.###.##.###',''];c.fillText(l[0],w*.03,h*.29);c.fillText(l[1],w*.03,h*.74)});k.put(g,s,0,0,.6);k.part('lcd',k.put(G,g,dx(x),dy(f),19),{at:[0,0,1.2]})}
 {const [x,f]=F.joy,g=new T.Group;g.add(k.ring(9.4,8.2,.5,'#101112'));g.add(k.cyl(8,1.2,'#1e2022'));k.put(g,k.cyl(6,3.4,'#141516',{top:5.4}),0,0,1);k.put(g,k.ring(5.2,4.7,.3,'#2f3235'),0,0,4.3);for(let i=0;i<4;i++){const t=k.plate([[-1.1,-.7],[1.1,-.7],[0,.8]],.2,WHT,.02);t.rotation.z=i*Math.PI/2;const a=i*Math.PI/2+Math.PI/2;k.put(g,t,Math.cos(a)*11.4,Math.sin(a)*11.4,.02)}k.part('joystick',k.put(G,g,dx(x),dy(f),19),{at:[0,0,5]})}
 F.led.slice(0,2).forEach((x,i)=>{const h=F.led[2],o=new T.Mesh(new T.BoxGeometry(4.4,h,.6),new T.MeshBasicMaterial({color:new T.Color(i?'#0c62a0':'#66d4ff').convertSRGBToLinear(),toneMapped:false}));k.part('enet-led',k.put(G,o,dx(x),H/2-h/2-.4,19.2),{at:[0,0,1]})});
 UX_DOOR.o=door;UX_DOOR.z=zB;UX_DOOR.y=-H/2;
}
/* Taking the door off: straight out first, then laid on its back in front of the router. */
const UX_DOOR={set(f){const d=UX_DOOR.o;if(!d)return;const a=Math.min(1,f/.4),b=Math.max(0,(f-.4)/.6);d.position.set(0,UX_DOOR.y,UX_DOOR.z+a*45+b*(-2*UX_DOOR.y+5));d.rotation.x=-b*Math.PI/2}};
