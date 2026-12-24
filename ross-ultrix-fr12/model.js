/* Ross Ultrix FR12 router. Everything is drawn in millimetres and scaled by S: 1 unit = 60 mm.
   Size: 21 in high, 15.91 in deep (Installation Guide, page 57); body 17.5 in wide (brochure), 18.9 in over the rack ears.
   Rear positions: measured from the vector drawing in Figure 3 (page 17). That drawing squeezes the height, so heights are stretched to the published size.
   Middle column of the rear: page 25 of the HyperMax Configuration Guide v11.0, the larger drawing.
   Front positions: measured from the maker's square-on product photo. */
const U12={S:1/60,W:444.5,H:533.4,D:404.1,BW:415.4,BH:22.2,base:459.4,
 X:p=>(p-129.5)*1.2192,Y:p=>44+(p-120.5)*.8773,                                  /* points in the drawing to mm from the top left */
 slots:[129.5,147.5,165.7,183.9,202,220.2,238.4,274.8,348,366.8,385.1,403.1,421.3,439.5,457.6,475.8]};
function u12Build(k){
 const T=k.T,H=U12.H,W=U12.W,root=k.group(null,0,0,0);root.scale.setScalar(U12.S);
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
 const bnc=(r=3.68,MT=MET)=>{const g=new T.Group;g.add(k.cyl(r,1.6,MT,{seg:24}));g.add(k.cyl(r*.86,9,MT,{seg:24}));k.put(g,k.cyl(r*.58,.12,HOLE,{seg:20}),0,0,8.95);k.put(g,k.ring(r*.4,r*.24,.5,WHT),0,0,8.9);k.put(g,k.cyl(r*.15,1,GOLD,{seg:8}),0,0,8.6);for(const s of [-1,1])k.put(g,k.box(.7,1.1,1.2,MT),0,s*(r*.86+.45),6.4);return g};
 const row=(xs,y,r)=>{const g=new T.Group;for(const x of xs)k.put(g,bnc(r),x,y,0);return fuse(g)};
 const rj=(rot)=>{const g=new T.Group;g.add(k.frame(13,11.6,1.6,.9,.5,MET));g.add(k.box(11.6,10.2,.3,HOLE));k.put(g,k.box(4.2,1.8,.4,'#2a2c2e'),0,-4.2,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,3,.3,GOLD),-3.6+i*1.02,2.2,.2);const l=[];for(const s of [-1,1]){const m=k.box(2.4,1.5,.5,'#2fbf4a');k.put(g,m,s*4.3,4,1.2);l.push(m)}if(rot)g.rotation.z=rot;g.userData.l=l;return g};
 const usbA=(v,c)=>{const g=new T.Group;g.add(k.frame(10.3,5.7,1.6,.55,.4,MET));g.add(k.box(9.4,4.8,.3,HOLE));k.put(g,k.box(8,1.4,1.2,c||'#e6e8e8'),0,.8,.7);if(v)g.rotation.z=Math.PI/2;return g};
 const usbB=()=>{const g=new T.Group;g.add(k.frame(8,2.6,1.2,.35,.5,MET));g.add(k.rbox(7.4,2,.3,.4,HOLE,0));k.put(g,k.box(5,.5,.9,'#3b3f42'),0,0,.5);return g};
 const cage=(w=13.1,h=9.7,dark)=>{const g=new T.Group;g.add(k.frame(w,h,1.8,.5,.3,dark?'#6f7376':MET));g.add(k.box(w-1,h-1,.3,HOLE));k.put(g,k.box(w-3,.5,.6,'#33373a'),0,-h/2+1.7,.2);k.put(g,k.box(3,1,1.4,MET),0,-h/2+.9,.6);for(const s of [-1,1])for(let i=-1;i<2;i++)k.put(g,k.box(.35,2,.5,MET),s*(w/2+.15),i*2.7,1);return fuse(g)};
 const psu=()=>{const g=new T.Group;g.add(k.frame(9.4,9.6,7,.8,.4,WHT));k.put(g,k.box(4,3.2,5,WHT),0,6.2,3);k.put(g,k.box(2.4,.6,6,'#cfd2d1'),0,7.6,4);g.add(k.box(8,8.2,1,WHT));for(const x of [-1,1])for(const y of [-1,1]){k.put(g,k.frame(3.3,3.3,6,.35,(x*y>0)?.9:.15,WHT),x*1.75,y*1.75,.6);k.put(g,k.box(2.7,2.7,.3,HOLE),x*1.75,y*1.75,.6);k.put(g,k.cyl(.55,4.5,GOLD,{seg:8}),x*1.75,y*1.75,.6)}return fuse(g)};
 const bolt=()=>{const g=new T.Group;g.add(k.cyl(3.9,.5,'#8d9294'));g.add(k.cyl(3.2,3.6,MET,{seg:6}));k.put(g,k.cyl(1.5,.1,'#8d9294'),0,0,3.56);return fuse(g)};
 const scr=(r=1.45,m=MET)=>{const g=new T.Group;g.add(k.cyl(r,.9,m,{seg:20}));for(const a of [0,1]){const q=k.box(r*1.25,r*.26,.12,HOLE);q.rotation.z=.8+a*Math.PI/2;k.put(g,q,0,0,.88)}return fuse(g)};
 const slotScr=()=>{const g=new T.Group;g.add(k.cyl(2.1,2.4,MET,{seg:24}));k.put(g,k.box(3.6,.5,.15,HOLE),0,0,2.36);return fuse(g)};
 const lamp=(r,c)=>{const g=new T.Group;g.add(k.ring(r+.45,r,.8,'#3b3f42'));g.add(k.cyl(r,.7,c));return g};
 const P=(i,g,o,x,y,z=1.2,opt={})=>k.part(i,k.put(g,o,x,y,z),opt);
 const tab=(w=9)=>k.box(w,2.8,2.6,'#8f9496');                                     /* the grey grips on the small cards */
 /* three-pin block, pins in a row */
 const three=(w=11.9,h=9.2)=>{const g=new T.Group;g.add(k.frame(w,h,6,.4,.8,'#17191b'));g.add(k.box(w-1,h-1,.6,'#0c0d0e'));for(const x of [-1,0,1]){k.put(g,k.ring(1.45,1.1,1,'#2b2e30'),x*3.4,h*.12,.6);k.put(g,k.cyl(.62,5,GOLD,{seg:10}),x*3.4,h*.12,.6)}return fuse(g)};
 const dip=n=>{const g=new T.Group,w=n*2.54+.2;g.add(k.box(w,5.2,2.6,'#15171a'));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.54;k.put(g,k.box(1.5,3.9,.12,'#050606'),x,0,2.55);k.put(g,k.box(1.4,1.8,1,WHT),x,1,2.5)}return fuse(g)};

 /* ---- blades. They stand upright: x runs from the blade's lower end to its upper end, y from its left edge to its right edge ---- */
 const OUT=Array.from({length:16},(_,i)=>104.5+i*9.838),IN=Array.from({length:16},(_,i)=>263.2+i*9.846);
 const shared={};const sheet=(n,draw)=>(shared[n]??=ink(U12.BW,U12.BH-.3,draw,9.8)).clone();
 const nums=(p,xs,y,c)=>xs.forEach((x,i)=>p(i+1,x,y,2.7,c));
 function blade(par,kind,x){
  const g=k.group(par,x-U12.W/2,U12.H/2-U12.base,0);g.rotation.z=Math.PI/2;const dark=/sfp|ipx|ip$|modx/.test(kind),c=dark?DRK:SIL,ic=dark?'#eceeee':'#141617',at=(i,o,x,y,opt,z)=>P(i,g,o,x,-y,z,opt);
  k.put(g,k.rbox(U12.BW-.4,U12.BH-.35,1.2,.3,c,.12),U12.BW/2,-U12.BH/2,0);
  const pr=(n,d)=>k.put(g,sheet(n,(q,p)=>{warnInk(q,({hdx:94.2,hdbnc:94.2,sfp:93.9,ipx:88.1,ip:-9,modx:120})[kind],3.6,ic);d(q,p)}),U12.BW/2,-U12.BH/2,1.23);
  for(const x of [2.5,U12.BW-3])at('blade-screw',scr(),x,3.6);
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
   M.forEach(([a,b],m)=>{const w=b-a,q=k.group(g,(a+b)/2,-U12.BH/2,1.2),y=v=>U12.BH/2-v;k.put(q,k.rbox(w,U12.BH-.8,1,.2,SIL,.1),0,0,0);
    k.put(q,ink(w,U12.BH-.8,(c,p)=>{const X=v=>v-a;p(N[m],6.6,2.5,2.3,'#141617','left');const n=m%3==0;
      if(m==1){[[78,86],[93,100]].forEach(()=>0);[204.3,211.8,219.6,227].forEach((x,i)=>p(i+1,X(x)+.2,19,2.5,'#141617'));p('OUT',X(215.7),19,2.5,'#141617');[234.7,242.2,250,257.6].forEach((x,i)=>p(i+1,X(x)+.2,19,2.5,'#141617'));p('IN',X(246.1),19,2.5,'#141617')}
      if(n)for(let i=0;i<4;i++)p(i+1,12.2+i*15.2,19.4,2.7,'#141617');if(m==2)p('ENET',15.2,19.6,2.6,'#141617')},14),0,0,1.03);
    for(const s of [-1,1]){P('modx-screws',q,slotScr(),s*(w/2-2.9),y(4.6),1);for(const v of [11.6,17])k.put(q,scr(1.2),s*(w/2-2.9),y(v),1)}
    if(m%3==0)for(let i=0;i<4;i++)P('mod-sfp',q,cage(13.6,13,1),-w/2+12.2+i*15.2,y(11.2),1);
    if(m==1){const z=(x,l)=>k.put(l,bnc(3.3),x,0,0);const o=new T.Group,n=new T.Group;[[207.2,14],[212.5,8.6],[222.2,14],[227.6,8.6]].forEach(([x,v])=>k.put(o,bnc(3.3),x-(a+b)/2,y(v),0));[[237.6,14],[242.6,8.6],[252.2,14],[258,8.6]].forEach(([x,v])=>k.put(n,bnc(3.3),x-(a+b)/2,y(v),0));k.part('mod-sdi-out',k.put(q,fuse(o),0,0,1));k.part('mod-sdi-in',k.put(q,fuse(n),0,0,1))}
    if(m==2)P('mod-strm',q,rj(),-w/2+15.2,y(11),1)});
  }
  return g}


 /* ---- chassis ---- */
 const zR=-U12.D/2,zF=U12.D/2,steel=k.mat('#0c0d0e',{metalness:0,roughness:.88}),PLT=k.mat('#2a2c2e',{metalness:.3,roughness:.55});
 k.put(root,k.box(W,H,U12.D-22,steel),0,0,0);
 const hexes=(par,w,h,p,r,x,y,z,skip)=>{const n=[],rw=Math.floor((h-2*r)/(p*.866)),c=new T.CylinderGeometry(r,r,.3,6),cl=Math.floor((w-2*r)/p);c.rotateX(Math.PI/2);for(let i=0;i<=rw;i++)for(let j=0;j<=cl;j++){const a=(j-cl/2+(i%2?.25:-.25))*p,b=(i-rw/2)*p*.866;if(!skip||!skip(a,b))n.push([a,b])}const m=new T.InstancedMesh(c,k.mat(HOLE),n.length),q=new T.Matrix4;n.forEach(([a,b],i)=>m.setMatrixAt(i,q.makeTranslation(a,b,0)));const g=new T.Group;g.add(m);return k.put(par,g,x,y,z)};
 /* rack ears: ten slots a side, as in the photo */
 const fx=p=>(p-777)*.7311,fy=p=>H/2-(p-66)*.7337;
 for(const s of [-1,1]){const e=new T.Group;e.add(k.rbox(17.6,502.6,2.6,1,BLK,.3));for(const y of [119,180,239,300,361,498,559,621,681,742])if(s>0||!/^(119|180|559|621)$/.test(y))k.put(e,k.rbox(9.6,6.8,2.8,3.3,'#e6e9ea',0),s*1.2,fy(y)-fy(430.5),0);k.part('ears',k.put(root,e,s*(W/2+8.8),fy(430.5),zF-24),{at:[s*2,60,3]})}

 /* ---- rear ---- */
 const R=k.group(root,0,0,zR+11);R.rotation.y=Math.PI;
 const X=p=>U12.X(p)-W/2,Y=p=>H/2-U12.Y(p),mmY=v=>H/2-v,up=Math.PI/2;
 const plate=(x0,x1,y0,y1,m,d=1.2)=>k.put(R,k.rbox(x1-x0-.4,y1-y0-.4,d,.3,m,.12),(x0+x1)/2-W/2,mmY((y0+y1)/2),0);
 k.put(R,k.rbox(W-.4,H-.4,1,.3,k.mat('#0b0c0d',{roughness:.85,metalness:0}),.1),0,0,-1.05);
 k.part('rear-grille',hexes(R,W-6,42,6.4,2.7,0,mmY(22),.05),{at:[-110,0,1]});
 for(const x of [256.6,330.6])k.part('reserved',plate(U12.X(x),U12.X(x)+22.1,44,U12.base,SIL));
 const xP=U12.X(293),xC=U12.X(311.7),xE=U12.X(330.5);
 const u=.128,ww=xE-xC,wh=xC-xP,stand=x=>{const g=k.group(R,x-W/2,mmY(U12.base),0);g.rotation.z=up;return g},pl=(g,a,b,h)=>k.put(g,k.rbox((b-a)*u-.4,h-.4,1.2,.3,PLT,.12),(a+b)/2*u,-h/2,0),c='#eceeee';
 k.part('exhaust',hexes(R,wh-2,52,6.4,2.7,(xP+xC)/2-W/2,mmY(72),.05),{at:[0,0,1]});hexes(R,ww-2,30,6.4,2.7,(xC+xE)/2-W/2,mmY(61),.05);
 /* middle column: positions measured in the larger frame drawing of the HyperMax Configuration Guide (page 25), which agrees with Ross's photo. x runs up, y to the right */
 {const g=stand(xP);for(let m=0;m<4;m++){const o=m*710;pl(g,o,o+702,wh);k.put(g,scr(1.7),(o+33)*u,-6,1.2);[148,282,417,552].forEach(x=>P('psu',g,psu(),(o+x)*u,-7.9))}
  k.put(g,ink(2840*u,wh,(q,p)=>{for(let m=0;m<4;m++)[1,2,3,4].forEach((n,i)=>p(n,(m*710+[148,282,417,552][i]-54)*u,4.1,2.7,c))},9),1420*u,-wh/2,1.24)}
 {const g=stand(xC),A=(i,o,x,y,opt)=>P(i,g,o,(x-52)*u,-y,1.2,opt);pl(g,0,1041,ww);
  pl(g,1052,2121,ww);pl(g,2129,2991,ww);
  for(const x of [85,1048,1135,2129,2211,2997])k.put(g,scr(1.7),(x-52)*u,-5.4,1.2);for(const x of [1163,2112,2240,2983])k.put(g,tab(),(x-52)*u,-15.3,1.2);
  k.put(g,ink(1939*u,ww,(r,p)=>{const V=(t,x,y,z=2.5)=>p(t,(x-1104)*u,y,z,c);V('ENET 1',1296,18.6);V('ENET 2',1456,18.6);usbInk(r,(1576-1104)*u,18.6,c);V('LTC',1664,5.4);V('ALARM',1773,5.4);V('micro SD',1890,5.2);V('R-OUT',2031,10.4);
    V('SFP 1',2360,5.2);V('SFP 2',2494,5.2);V('REF A',2648,8);V('REF B',2855,8);V('A LOOP B',2751,6.6,2);V('TERM',2751,19,2);r.strokeStyle=c;r.lineWidth=.3;r.beginPath();for(const [a,b] of [[2628,2607],[2668,2687],[2835,2815],[2876,2894]]){r.moveTo((a-1104)*u,9.8);r.lineTo((b-1104)*u,12.4)}r.stroke()},9.4),(1052+1939/2)*u,-ww/2,1.24);
  for(const [i,x] of [['enet1',1296],['enet2',1456]]){const j=rj();A(i,j,x,8.9);j.userData.l.forEach(m=>k.part('enet-lamps',m,{at:[0,0,1]}))}
  A('usb',usbA(1),1571,9.4);A('ltc',three(11.9,9),1664,12.3);A('alarm',three(11.9,9),1773,12.3);
  {const s=new T.Group;s.add(k.box(14.6,2.6,.4,'#17191b'));k.put(s,k.box(13,1.4,.2,HOLE),0,0,.25);A('sd',s,1891,8.6)}
  A('rout',bnc(3.4,GOLD),2030,16.6);A('ctl-sfp',cage(13.6,10),2360,12.4);A('ctl-sfp',cage(13.6,10),2494,12.4);
  for(const x of [2607,2687])A('refa',bnc(3.4,GOLD),x,17);for(const x of [2815,2894])A('refb',bnc(3.4,GOLD),x,17);A('dip',dip(2),2751,12.8)}
 k.put(R,ink(60,40,g=>earthInk(g,10,10,'#eceeee'),7.6),U12.X(148.7)-W/2+20,H/2-U12.Y(612)-10,.05);
 {const s=new T.Group;s.add(k.cyl(3.4,.8,MET,{seg:24}));s.add(k.cyl(1.9,8,MET,{seg:16}));P('earth',R,fuse(s),X(148.7),Y(620.9),0)}
 /* blades: the example in Figure 3 */
 U12.slots.forEach((p,i)=>{const n=i+1,x=U12.X(p),b=blade(R,n==6?'sfp':n==8?'ip':n==11?'ipx':'hdx',x);if(n==1){k.extra('modx',b,true);k.extra('modx',blade(R,'modx',x))}});

 /* ---- front: grille below, door above ---- */
 const G=k.group(root,0,0,zF-11),yb=fy(672);
 {const g=k.put(G,k.rbox(W-.6,yb+H/2-1.2,9.5,1.2,k.mat('#0c0d0e',{roughness:.8,metalness:0}),.6),0,(yb-H/2)/2,0);k.part('grille',g,{at:[0,0,10]});
  k.part('grille',hexes(G,W-12,(yb+H/2)-8,6.55,2.85,0,(yb-H/2)/2,9.55,(a,b)=>Math.abs(a)>W/2-19&&b>22),{at:[0,0,1]});
  for(const s of [-1,1]){const c=new T.Group;c.add(k.cyl(6.6,1.6,'#232526',{seg:28}));for(const a of [0,1]){const q=k.box(6.4,1.3,.2,HOLE);q.rotation.z=.8+a*up;k.put(c,q,0,0,1.55)}k.part('grille-screws',k.put(G,c,s*214.2,fy(683),9.5),{at:[0,0,2]})}}
 const dh=H/2-yb,dc=(H/2+yb)/2,dark=k.mat('#0d0e0f',{roughness:.7,metalness:0});
 k.part('door',k.put(G,k.rbox(W-.6,dh-1,10,1.2,dark,.6),0,dc,0),{at:[150,-60,10]});
 /* white part, up to the black corner at the top and the hollow black curve at the bottom */
 const curve=[[617,608],[606,613],[590,620],[570,628],[549,635],[528,642],[508,647],[490,650.5],[479,653],[473,657.5]],topc=[[749,66.8],[751.5,69],[752,73],[754,78],[758,84],[764,90]],pt=([x,y])=>[fx(x)+.4,fy(y)-.3];
 k.part('door',k.put(G,k.plate([[473.4,66.8],...topc,[619,92],[619,606],...curve].map(pt).reverse(),1.4,k.mat('#e8eaeb',{roughness:.45}),.2),0,0,10),{at:[-190,40,2]});
 {const lit=new T.MeshBasicMaterial({color:new T.Color('#3cc6ff').convertSRGBToLinear(),toneMapped:false,side:T.DoubleSide}),strip=(l,w,sx,sy)=>{const q=l.map((p,i)=>[p[0]+sx*w*Math.sin(Math.PI*(i+.5)/l.length),p[1]+sy*w*Math.sin(Math.PI*(i+.5)/l.length)]);return new T.Mesh(new T.ShapeGeometry(k.shape([...l.map(pt),...q.map(pt).reverse()])),lit)};
  k.part('wave',k.put(G,strip(curve,7,-.25,-1),0,0,11.52),{at:[fx(550),fy(632),1]});k.part('wave',k.put(G,strip(topc,7,-1,.1),0,0,11.52),{at:[fx(748),fy(76),1]})}
 /* name in plain type, reading upwards */
 {const t=k.text('Ultr\u0131x',{h:46,w:700,color:'#1b1c1e'});const o=k.group(G,fx(541),fy(369),11.6);o.rotation.z=up;o.add(t)}
 /* touchscreen */
 {const w=(937-617)*.7311,h=(651-87)*.7337,cx=fx(777),cy=fy(369),b=k.group(G,cx,cy,10);b.add(k.rbox(w,h,2.6,.8,'#060708',.3));
  const sw=312*.7311,sh=554*.7337,s=k.screen(sw,sh,1400,(c,cw,ch)=>u12Paint(c,cw,ch));k.put(b,s,0,0,2.7);k.part('touch',b,{at:[0,90,3]})}
 /* handle hollow, USB port and network lamps on the black part */
 {const g=k.group(G,fx(1017),fy(397),10);g.add(k.rbox(48.3,102.7,.7,4,HOLE,0));k.put(g,k.rbox(15,99,1.4,.6,dark,.1),-15.4,0,0);k.put(g,k.rbox(10.6,93,.6,2,k.mat('#3f4244',{metalness:.2,roughness:.6}),.1),-2.6,-4.6,.6);k.part('handle',g,{at:[8,0,1]})}
 {const g=k.group(G,fx(1022.5),fy(634.5),10);g.add(k.rbox(20.5,12.6,.5,3.4,HOLE,.1));k.put(g,usbA(),0,0,.4);k.part('front-usb',g,{at:[0,0,2]})}
 [1018,1029.5].forEach((x,i)=>{const o=new T.Mesh(new T.BoxGeometry(4.6,11.4,.6),new T.MeshBasicMaterial({color:new T.Color(i?'#0c62a0':'#66d4ff').convertSRGBToLinear(),toneMapped:false}));k.part('enet-led',k.put(G,o,fx(x),fy(73.6),10.2),{at:[0,0,1]})});
 /* hinges, half on the ear and half on the door */
 for(const [a,b] of [[90,183],[553,643]]){const h=(b-a)*.7337,g=k.group(G,0,fy((a+b)/2),0);k.put(g,k.rbox(17,h,17,1.4,dark,.6),fx(488),0,0);k.put(g,k.rbox(17,h,17,1.4,dark,.6),fx(461),0,0);k.put(g,k.box(9.5,h-1,12,dark),fx(474.6),0,0);k.part('hinge',g,{at:[fx(488),0,17]})}
}
