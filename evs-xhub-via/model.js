/* EVS XHub-VIA v2, 1U switch. Scale: u = 0.03 units per mm.
   Sizes: drawings in the XHub-VIA v2 technical reference 1.5, page 2 (481.2 wide over the ears, 446.8 body, 43.6 high, 324 deep; hole distance 465.3 and 31.7).
   Rear: measured from the square-on picture on page 13 (px of that picture, see P). Front: from the picture on page 4 (px at 180%, see Q). */
window.XHmodel=k=>{
 const T=k.T,u=.03,HH=21.8,B=223.4,ZF=162,ZR=-162;
 const root=k.group(null,0,0,0),M=(c,r,m,e)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:e});
 const grey=M('#3d3e40',.6,.25,.4),ear=M('#7d8296',.45,.4,.5),blk=M('#0d0e0f',.6,.1,.25),dark=M('#050506',.9,0,.05),steel=M('#8b90a0',.35,.7,.8),zinc=M('#4a4740',.5,.5,.5),gun=M('#4d5557',.45,.6,.6),gold=M('#a8853a',.35,.8,.8);
 const box=(w,h,d,m,x,y,z,p=root)=>k.put(p,k.box(w*u,h*u,d*u,m),x*u,y*u,z*u);
 const rb=(w,h,d,r,m,b)=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([x,y,a])=>{for(let i=0;i<=6;i++){const t=(a+i*15)*Math.PI/180;p.push([(x*(w/2-r)+Math.cos(t)*r)*u,(y*(h/2-r)+Math.sin(t)*r)*u])}});return k.plate(p,d*u,m,b)};
 const art=(w,h,px,draw)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),px/w);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*u,h*u),new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.15,envMapIntensity:.35}));o.receiveShadow=true;return o};
 const BG='#4b4c4e',INK='#a9abad';
 const txt=(g,s,x,y,h,q,c=INK)=>{g.font=`600 ${h*1.35*q}px "Barlow Semi Condensed","Arial Narrow",Arial`;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x*q,y*q)};
 /* case */
 k.part('case',box(446.8,43.6,322,grey,0,0,0));
 /* screws on the top cover, from the top view */
 {const tp=k.face(root,'top',0,(HH+.02)*u,0);for(const [x,y] of [[127,747],[189,747],[265,747],[71,765],[412,765],[71,853],[412,853],[71,942],[412,942],[110,918],[157,918],[220,918],[285,918]]){const s=new T.Group;s.add(k.cyl(2.6*u,.6*u,M('#2c2d2f',.5,.4,.5),{seg:20}));k.put(s,k.cyl(1.2*u,.1*u,dark,{seg:6}),0,0,.6*u);
  /* the drawing has the rear at the top; the front edge at the bottom */
  k.part('case',k.put(tp,s,(x-242)*1.277*u,(869.5-y)*1.271*u,0))}
  k.put(tp,k.box(446.8*u,.5*u,.12*u,dark),0,-(162-26)*u,0)}
 /* rack ears at the rear edge */
 for(const s of [-1,1]){const w=16.4,sh=k.shape([[-w/2,-HH],[w/2,-HH],[w/2,HH],[-w/2,HH]].map(p=>p.map(v=>v*u)));for(const y of [-15.85,15.85]){const h=new T.Path,a=3.6,b=1.5;h.absarc(-b*u,y*u,a*u,Math.PI/2,Math.PI*1.5);h.absarc(b*u,y*u,a*u,-Math.PI/2,Math.PI/2);sh.holes.push(h)}
  k.part('ears',k.put(root,k.ext(sh,2*u,ear,.01),s*232.4*u,0,ZR*u),{zoom:9,az:s<0?-150:150,at:[s*232.4*u,0,ZR*u]});
  k.part('ears',box(2,31,33,ear,s*224.6,0,ZR+16.5));for(const [y,z] of [[8,28],[-9,28],[0,9]]){const c=k.cyl(2.8*u,.8*u,steel,{seg:20}),g=k.group(root,s*225.6*u,y*u,(ZR+z)*u);g.rotation.y=s*Math.PI/2;k.part('ears',c);g.add(c)}}
 /* ---- front ---- */
 {const F=k.group(root,0,0,161*u),Q=(x,y)=>[(x-969.5)*.25,(409-y)*.25],W=443.5,at=(o,x,y,z=0)=>{const [a,b]=Q(x,y);return k.put(F,o,a*u,b*u,z*u)};
  const pl=art(W,43.3,3600,(g,q)=>{g.fillStyle=BG;g.fillRect(0,0,W*q,44*q);const X=x=>(x-82)*.25,Y=y=>(y-322)*.25;
   /* hexagon grid: 19.5 px apart sideways per half step, rows 22.6 px */
   const r=2.35*q;for(let i=0;i<61;i++)for(let j=0;j<(i%2?5:6);j++){const x=(X(119)+i*4.83)*q,y=(Y(348)+j*5.65+(i%2?2.82:0))*q;g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3;g.lineTo(x+Math.cos(t)*r,y+Math.sin(t)*r)}g.closePath();g.fillStyle='#0b0c0d';g.fill()}
   txt(g,'XHub',X(1571),Y(441),5,q);txt(g,'VIA',X(1626),Y(441),3.6,q)});
  k.part('vents',k.put(F,pl,0,0,1.02*u),{zoom:15,at:[-65*u,0,162*u]});box(W,43.4,1,grey,0,0,.5,F);
  [['errled',1395,'#7a0a0a','#5a0000'],['statled',1432,'#7d7a10','#4a4600'],['onled',1468,'#0c1288','#00065a']].forEach(([id,x,c,e])=>{const g=new T.Group;g.add(k.box(6*u,3*u,.5*u,dark));k.put(g,k.box(5.2*u,2.2*u,.4*u,k.mat(c,{emissive:e,emissiveIntensity:.5})),0,0,.5*u);k.part(id,at(g,x,367,1),{zoom:5})});
  {const g=new T.Group;g.add(k.ring(2.1*u,1.7*u,.3*u,dark));g.add(k.cyl(1.7*u,.25*u,blk));k.part('reset',at(g,1504,367,1),{zoom:5,press:.004})}
  {const g=new T.Group;g.add(rb(21,29,2,1,blk,.006));k.put(g,rb(15.6,22,1,.8,M('#17181a',.5,.1,.3),.004),0,0,2*u);const r=rb(10.8,16.4,4,.8,M('#1e2022',.35,.1,.4),.01);r.rotation.x=.1;k.put(g,r,0,0,2.4*u);k.part('power',at(g,1778.5,408,1),{zoom:6})}}
 /* ---- rear ---- */
 const R=k.face(root,'right',0,0,-161*u),P=(x,y)=>[(x-2358)*.10204,(216.5-y)*.1007],at=(o,x,y,z=0)=>{const [a,b]=P(x,y);return k.put(R,o,a*u,b*u,z*u)};
 {/* printed plate from the right of the power supplies to the edge */
  const x0=1316,x1=4533,w=(x1-x0)*.10204,h=42.6,X=x=>(x-x0)*.10204,Y=y=>21.3-(216.5-y)*.1007;
  const COLS=[1704,2040,2379,2716,3054,3392],QS=[3735,3979,4224];
  const pl=art(w,h,3600,(g,q)=>{g.fillStyle=BG;g.fillRect(0,0,w*q,h*q);
   const skip=(x,y)=>y>78&&y<350&&(COLS.some(c=>x>c-14&&x<c+305)||QS.some(c=>x>c-12&&x<c+204));
   for(let x=1679;x<4470;x+=30.7)for(const y of [40,68,97,127,156,185,214,244,273,302,331,365,392]){if(skip(x,y))continue;g.beginPath();g.arc(X(x)*q,Y(y)*q,1.02*q,0,7);g.fillStyle='#0b0c0d';g.fill()}
   const lab=(s,x,y)=>{g.fillStyle=BG;g.fillRect((X(x)-2.6)*q,(Y(y)-1.7)*q,5.2*q,3.4*q);txt(g,s,X(x),Y(y),2.9,q)};
   COLS.forEach((c,i)=>{lab(4*i+1,c+67,70);lab(4*i+3,c+222,70);lab(4*i+2,c+67,365);lab(4*i+4,c+222,365)});QS.forEach((c,i)=>{lab(25+2*i,c+93,70);lab(26+2*i,c+93,365)});
   txt(g,'CSL',X(1456),Y(63),3.1,q);txt(g,'MGMT',X(1534),Y(381),3.1,q)});
  at(pl,(x0+x1)/2,216.5,.06);
  k.part('csl',at((()=>{const g=new T.Group;g.add(k.ring(3*u,1.75*u,2*u,steel));g.add(k.cyl(1.75*u,.2*u,dark));return g})(),1534,63),{zoom:5});
  {const g=new T.Group;g.add(k.frame(15.6*u,12.6*u,1.6*u,1.2*u,.3*u,steel));g.add(k.box(13.4*u,10.4*u,.2*u,dark));for(let i=0;i<8;i++)k.put(g,k.box(.5*u,2.4*u,.2*u,gold),(i-3.5)*1.05*u,-3*u,.25*u);for(const [s,c,e] of [[-1,'#1c9a2c','#0a7a1c'],[1,'#c9b41c','#8a7600']])k.put(g,k.box(3.2*u,1.3*u,.5*u,k.mat(c,{emissive:e,emissiveIntensity:.6})),s*5.6*u,4.3*u,.9*u);k.part('mgmt',at(g,1535,190),{zoom:5})}
  {const g=new T.Group;g.add(k.frame(15.6*u,7*u,1.6*u,1*u,.3*u,steel));g.add(k.box(13.6*u,5*u,.2*u,dark));k.put(g,k.box(11*u,1.6*u,1*u,'#d9dcdc'),0,.8*u,.2*u);k.part('usb',at(g,1535,303),{zoom:5})}
  /* SFP28 cages: 2 x 2 per block */
  const slot=(w,h,m)=>{const g=new T.Group;g.add(k.frame(w*u,h*u,2.4*u,.7*u,.2*u,m));g.add(k.box((w-1.2)*u,(h-1.2)*u,.2*u,dark));k.put(g,k.box((w-4.5)*u,2.2*u,1*u,'#2c2f36'),0,0,.2*u);for(let i=0;i<9;i++)k.put(g,k.box(.35*u,1.4*u,.1*u,gold),(i-4)*(w-6)/9*u,0,1.2*u);return g};
  const low=(a,b)=>p=>p>=a&&p<=b;
  COLS.forEach((c,i)=>{for(let j=0;j<4;j++){const n=4*i+j+1,g=slot(14.5,9.2,steel);k.part(n<9?'sfpa':n<17?'sfpb':'sfpc',at(g,c+(j<2?72:218),j%2?296:134),{zoom:7})}
   const mid=k.box(29.4*u,5.4*u,1.6*u,steel);k.put(at(new T.Group,c+145,215),mid,0,0,0);for(const s of [0,1])for(const t of [0,1]){const tr=k.plate([[-1.2,-1.1],[1.2,-1.1],[0,1.1]].map(p=>p.map(v=>v*u)),.12*u,dark,0);if(t)tr.rotation.z=Math.PI;at(tr,c+72+146*s+(t?18:-18),215,1.62)}});
  QS.forEach((c,i)=>{for(let j=0;j<2;j++)k.part(i<2?'qa':'qb',at(slot(19.4,9.2,gun),c+96,j?296:134),{zoom:7});k.put(at(new T.Group,c+96,215),k.box(19.4*u,6*u,1.6*u,gun),0,0,0);for(const t of [0,1]){const tr=k.plate([[-1.2,-1.1],[1.2,-1.1],[0,1.1]].map(p=>p.map(v=>v*u)),.12*u,dark,0);if(t)tr.rotation.z=Math.PI;at(tr,c+96+(t?68:-68),215,1.62)}for(let a=0;a<4;a++)for(let b=0;b<2;b++)at(k.box(1.7*u,1*u,.12*u,'#23282a'),c+63+a*22,207+b*15,1.6)});}
 /* two power supplies: 514 px apart */
 at(k.box(112*u,42*u,.4*u,dark),760,216.5,-.2);box(10.4,42,1.2,blk,216.5+0,0,-161.4);
 for(const dx of [0,514]){const x0=290+dx,x1=784+dx,w=(x1-x0)*.10204,cx=(x0+x1)/2,g=new T.Group,o=(m,x,y,z=0)=>k.put(g,m,(x+dx-cx)*.10204*u,(216.5-y)*.1007*u,z*u);
  g.add(art(w,40,1500,(c,q)=>{c.fillStyle='#625e55';c.fillRect(0,0,w*q,40*q);const X=x=>(x-290)*.10204*q,Y=y=>(20-(216.5-y)*.1007)*q;
   const sq=(x,y,s=28)=>{c.fillStyle='#0b0c0d';c.fillRect(X(x-s/2),Y(y-s/2),s*.102*q,s*.1007*q)};for(let i=0;i<4;i++)for(let j=0;j<8;j++)if(!(i<1&&j<1))sq(388+i*39,68+j*39+(j>6?0:0),i==3?22:28);for(const x of [574,612,652])sq(x,73);sq(350,300);sq(350,335);sq(350,375);sq(350,210,24);c.beginPath();c.arc(X(340),Y(254),2.3*q,0,7);c.fillStyle='#0b0c0d';c.fill()}));
  k.part('psu',at(k.put(new T.Group,g,0,0,.4*u).parent,cx,216.5),{zoom:7});
  const lt=box(5.8,11.8,5,blk,0,0,0,new T.Group);k.part('psulatch',at(lt,309+dx,126,.4),{zoom:6});lt.position.z+=2.5*u;
  /* handle, sticks out 27 mm */
  const y0=80,y1=377,c=new T.CatmullRomCurve3([[0,14.9,0],[0,14.9,20],[0,10,27],[0,-10,27],[0,-14.9,20],[0,-14.9,0]].map(p=>new T.Vector3(...p.map(v=>v*u))),false,'catmullrom',.15),hd=new T.Group;hd.add(k.mesh(new T.TubeGeometry(c,90,2.3*u,14),M('#0c0d0e',.35,.2,.6)));for(const s of [-1,1])k.put(hd,k.cyl(3.2*u,2*u,blk),0,s*14.9*u,0);k.part('psuhandle',at(hd,500+dx,(y0+y1)/2,.4),{zoom:7,at:[(500+dx-2358)*-.10204*u,0,-185*u]});
  /* mains inlet, turned a quarter */
  const ie=new T.Group;ie.add(rb(23.6,30.4,3,1.5,blk,.01));k.put(ie,k.plate([[-8.2,11.8],[3.6,11.8],[8,6.6],[8,-6.6],[3.6,-11.8],[-8.2,-11.8]].map(p=>p.map(v=>v*u)),.2*u,'#000',0),0,0,3*u);for(const [x,y] of [[-2,7],[2.2,0],[-2,-7]])k.put(ie,k.box(4*u,1.8*u,1.4*u,M('#c9c5b8',.3,.8,.8)),x*u,y*u,3*u);k.part('mains',at(ie,654+dx,252,.5),{zoom:6});
  const ld=new T.Group;ld.add(k.ring(2.7*u,1.6*u,.8*u,dark));ld.add(k.cyl(1.6*u,1*u,k.mat('#128a26',{emissive:'#0a7a1c',emissiveIntensity:.6})));k.part('psuled',at(ld,719+dx,73,.6),{zoom:5})}
};
