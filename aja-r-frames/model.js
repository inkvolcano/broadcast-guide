/* AJA FR1 and FR2 frames for R-series cards. Drawn in millimetres and scaled: 1 unit = 40 mm.
   Size: 19 x 1.75 x 14.75 inch and 19 x 3.5 x 13 inch (manual, pages 8 and 9). Rear: drawings on pages 4 and 5, at scale. Front, top and side: AJA's product photos, made straight. Inside of the FR2: photo on page 7. */
const FRS=1/40;
window.FR_BUILD=(k,id,D)=>{
 const T=k.T,two=id=='fr2',H=two?88.4:43.7,DP=two?330.2:374.65,BW=445,root=k.group(null,0,0,0);root.scale.setScalar(FRS);
 const zF=DP/2,zR=-DP/2,HOLE='#050606',up=Math.PI/2;
 const m=(c,o={})=>k.mat(c,{metalness:0,roughness:.6,...o}),SH=m('#262a31',{metalness:.15,roughness:.68}),FACE=m('#24272d',{metalness:.35,roughness:.5}),INN=m('#1a1c1e',{roughness:.9}),MET=m('#a7acaf',{metalness:.75,roughness:.32}),PLT=m('#6a6e71',{metalness:.3,roughness:.6}),BLK=m('#121315',{roughness:.75}),GRN=m('#0e4f2c',{roughness:.7}),WHT=m('#a9a595'),GOLD=m('#d2ad55',{metalness:.75,roughness:.35}),TIN=m('#6b5f4d',{metalness:.6,roughness:.45}),BRN=m('#4a3721',{roughness:.7});
 const P=(id,p,o,x=0,y=0,z=0,opt={})=>k.part(id,k.put(p,o,x,y,z),opt);
 const holes=(par,pts,r,z,o={})=>{const c=new T.CylinderGeometry(r,r,.3,o.seg||6);c.rotateX(up);const q=new T.InstancedMesh(c,new T.MeshBasicMaterial({color:o.c||'#020303'}),pts.length),M=new T.Matrix4;pts.forEach(([x,y],i)=>q.setMatrixAt(i,M.makeTranslation(x,y,0)));const g=new T.Group;g.add(q);return k.put(par,g,0,0,z)};
 const ink=(w,h,draw,ppm=9)=>{const c=document.createElement('canvas');c.width=Math.min(4096,Math.round(w*ppm));const s=c.width/w;c.height=Math.round(h*s);const g=c.getContext('2d');g.scale(s,s);g.textAlign='center';g.textBaseline='middle';draw(g,(t,x,y,z,col='#141617',wt=600,al='center')=>{g.save();g.translate(x,y);g.scale(z/29,z/29);g.font=wt+' 40px "Barlow Semi Condensed",Barlow,Arial,sans-serif';g.textAlign=al;g.fillStyle=col;g.fillText(t,0,0);g.restore()});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));q.userData.ink=1;return q};
 const phil=(r,q=MET)=>{const g=new T.Group;g.add(k.cyl(r,1.4,q,{seg:24}));for(const a of [0,1]){const b=k.box(r*1.2,r*.28,.15,HOLE);b.rotation.z=.785+a*up;k.put(g,b,0,0,1.4)}return g};

 /* ---- housing ---- */
 const L=DP-3,zc=0;
 for(const s of [-1,1]){const g=k.group(root,s*(BW/2-.6),0,0);k.put(g,k.box(1.2,H-1,L,SH),0,0,0);
  k.put(g,k.box(.5,two?12:3,L-6,SH),s*.7,H/2-(two?6.6:2),-1);
  k.part('case',g,{at:[s,-4,40],n:[s,0,0]});
  for(const [z,y] of two?[[156,38],[307,38],[316,-3]]:[[67,15],[170,15],[272,15],[361,14]]){const q=phil(2.6);q.rotation.y=s*up;P('case',root,q,s*(BW/2+(two?.3:.1)),y,zF-z,{at:[0,0,2]})}
  const pts=[],[nc,z0,dz,nr,y0,dy]=two?[13,248,6.2,12,28,5.75]:[7,276,6.3,6,12,5.4];for(let i=0;i<nc;i++)for(let j=0;j<nr;j++)pts.push([s*(z0+i*dz-(z0+(nc-1)*dz/2)),y0-j*dy-(i%2?dy/2:0)]);
  const v=holes(root,pts,1.75,0,{seg:14});v.rotation.y=s*up;v.position.set(s*(BW/2+.1),0,zF-(z0+(nc-1)*dz/2));k.part('vents',v,{at:[0,0,1]})}
 for(const s of [-1,1])k.part('case',k.put(root,k.box(BW,1.2,L,SH),0,s*(H/2-.8),0),{at:[60,s,30],n:[0,s,0]});
 if(two){const p=[];for(const z of [32,145,248])for(let i=0;i<10;i++)p.push([-198+i*33.7,zF-z]);const g=new T.Group;for(const [x,z] of p){const r=k.cyl(1.7,.7,m('#8c8f8e'),{seg:14});r.rotation.x=-up;k.put(g,r,x,0,z)}for(let i=0;i<6;i++){const q=phil(2.6);q.rotation.x=-up;k.put(g,q,-165+i*66,0,zR+9)}for(const x of [-25,138]){const q=phil(3);q.rotation.x=-up;k.put(g,q,x,0,zF-37)}P('case',root,g,0,H/2-.2,0,{at:[60,.5,30],n:[0,1,0]})}
 else{/* the lid is a little higher above the power supplies */const q=k.box(93,2.2,98,SH);P('case',root,q,BW/2-46.8,H/2+.7,zR+51,{at:[0,2,0],n:[0,1,0]});const p=k.group(root,0,H/2-.2,0);for(const [x,z] of [[-150,25],[-60,25],[30,25],[120,25],[-150,190],[-50,190],[60,190]]){const r=k.cyl(1.5,.5,MET,{seg:14});r.rotation.x=-up;k.put(p,r,x,0,zF-z)}k.part('case',p,{at:[-60,1,100],n:[0,1,0]})}
 /* rack ears */
 for(const s of [-1,1]){const q=new T.Shape,x0=216.5,x1=241.3,h=H/2,r=2;q.moveTo(x0,-h);q.lineTo(x1-r,-h);q.quadraticCurveTo(x1,-h,x1,-h+r);q.lineTo(x1,h-r);q.quadraticCurveTo(x1,h,x1-r,h);q.lineTo(x0,h);q.closePath();
  for(const y of two?[-38.1,38.1]:[-15.9,15.9]){const p=new T.Path,cx=232.7,w=1.9,e=3.3;p.moveTo(cx-w,y-e);p.absarc(cx+w,y,e,-up,up,false);p.absarc(cx-w,y,e,up,up*3,false);q.holes.push(p)}
  const e=k.ext(q,2.4,FACE,.3);if(s<0){e.scale.x=-1;e.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.side=T.DoubleSide}})}k.part('ears',k.put(root,e,0,0,zF-2.4),{at:[s*230,6,2.4]})}

 /* ---- inside ---- */
 if(two){const zB=zF-262-12,cx=i=>-198+i*33.7;
  const bp=k.group(root,-48,0,zB);k.put(bp,k.box(345,H-4,1.6,GRN),0,0,0);const dots=[];for(let i=0;i<10;i++)for(let c=0;c<4;c++)for(let j=0;j<11;j++)dots.push([cx(i)+48+8+c*4.2,(j-5)*5.6+(c%2?2.8:0)]);holes(bp,dots,.9,.9,{seg:10,c:'#9fb0a0'});k.part('back',bp,{at:[0,0,1]});
  for(let i=0;i<10;i++){const g=k.group(root,cx(i),0,0);k.put(g,k.rbox(11,51,14,.6,WHT,.3),0,2,zB+1);k.put(g,k.box(7,47,.3,'#5f5c50'),0,2,zB+15.2);
   for(const s of [-1,1]){const y=s*(H/2-3.2);k.put(g,k.box(9,1,190,MET),0,y,zF-140);for(const q of [-1,1])k.put(g,k.box(.8,3.4,190,MET),q*1.7,y-s*2,zF-140)}
   k.part('slots',g,{at:[0,-H/2+9,zF-50],zoom:7})}
  k.put(root,k.box(1.2,H-4,262,INN),122,0,zF-150);k.put(root,k.box(1.2,H-4,262,INN),209,0,zF-150);
  /* power supplies, page 7: front plate with round holes, connector and two folded handles */
  const psu=(id,x)=>{const g=k.group(root,x,0,zF-34),w=40.5,h=83,U=v=>(v-127)*.164,V=v=>(258-v)*.164;k.put(g,k.box(w,h,255,PLT),0,0,-128);k.put(g,k.rbox(w,h,1.2,.4,TIN,.2),0,0,0);
   const p=[];for(let j=0;j<15;j++)for(let i=0;i<4+(j%2?0:0);i++){const X=(j%2?63:38)+i*51,Y=26+j*22.2;p.push([U(X),V(Y)])}for(let j=5;j<15;j++)if(j%2==0)p.push([U(242-0),V(26+j*22.2)]);k.part(id,holes(g,p.filter(q=>q[0]<U(230)),1.6,1.35,{seg:16}),{at:[0,10,2]});
   for(const [a,b] of [[0,103],[355,515]]){const e=k.group(g,U(228),V((a+b)/2),0);k.put(e,k.rbox(5.6,(b-a)*.164-1,1.2,.5,TIN,.3),1,0,12);k.put(e,k.box(1.2,(b-a)*.164-1,12,TIN),3.4,0,6.4);k.part('handle',e,{at:[0,0,14],zoom:6})}
   const c=k.group(g,U(88),V(427),1.2);k.put(c,k.rbox(18,17,5,1,BRN,.4),0,0,0);k.put(c,k.box(20.5,8,2.5,BRN),0,0,1.4);for(const a of [-1,1])for(const b of [-1,1])k.put(c,k.box(3.3,3.3,.4,HOLE),a*2.2,b*2.2,5);k.part('pcon',c,{at:[0,0,5.4],zoom:6});
   k.part(id,g,{at:[0,10,2]})};psu('psu1',144.4);psu('psu2',186.6)}
 else k.put(root,k.box(BW-3,H-4,1.4,INN),0,0,zF-60);

 /* ---- rear, drawings on pages 4 and 5 ---- */
 const R=k.group(root,0,0,zR);R.rotation.y=Math.PI;const c0=two?895:952.5,cy=two?580:133.5,sy=two?.252:.243,X=x=>(x-c0)*.254,Y=y=>(cy-y)*sy;
 k.part('rear',k.put(R,k.box(BW-1,H-1.4,1.4,PLT),0,0,0),{at:[X(two?330:470),Y(two?690:60),1]});
 const bnc=(g,x,y)=>{const b=k.group(g,X(x),Y(y),.8);b.add(k.cyl(6.2,1.5,MET,{seg:24}));k.put(b,k.cyl(4.8,12,MET,{seg:24}),0,0,1);k.put(b,k.cyl(3.7,.1,HOLE,{seg:20}),0,0,13);k.put(b,k.ring(2.5,1.2,.6,WHT),0,0,13);k.put(b,k.cyl(.7,.8,GOLD,{seg:8}),0,0,13);for(const s of [-1,1])k.put(b,k.cyl(.9,1.4,MET,{seg:8}),s*5,0,9).rotation.y=up;return b};
 const lab=[];
 if(two){const ox=[1727,1590,1456,1327,1195,1063,931,798,665,533],ex=[1647,1512,1384,1251,1120,988,855,722,589,456],oy=[456,520,584,651,716],ey=[487,551,617,682];
  for(let c=0;c<10;c++){const g=k.group(R,0,0,0);for(let i=0;i<9;i++){const o=i%2==0,x=o?ox[c]:ex[c],y=o?oy[i/2]:ey[(i-1)/2];bnc(g,x,y);lab.push(['J'+(c?c:'')+(i+1),x+(o?-33:31),y+17])}k.part('c'+(c+1),g,{at:[X((ox[c]+ex[c])/2),0,14],zoom:9})}
  const p=[];for(const [a,b] of [[440,575],[690,800],[955,1060],[1225,1330],[1490,1590]])for(let i=0,x=a;x<=b;i++,x+=6.2)for(let y=428+(i%2?6:0);y<730;y+=12)if(![...ox.flatMap(u=>oy.map(v=>[u,v])),...ex.flatMap(u=>ey.map(v=>[u,v]))].some(([u,v])=>Math.hypot(u-x,v-y)<27)&&!lab.some(([,u,v])=>Math.abs(u-x)<17&&Math.abs(v-y)<9))p.push([X(x),Y(y)]);k.part('rvent',holes(R,p,.75,.75,{seg:8}),{at:[X(507),Y(520),1]})}
 else{const J=[[1698,1636,1576,1513,1757],[1385,1323,1263,1200,1444],[1072,1010,950,887,1131],[759,697,637,574,817]];J.forEach((q,c)=>{const g=k.group(R,0,0,0),n=i=>'J'+(c?c:'')+i;for(let i=0;i<4;i++){bnc(g,q[i],90);bnc(g,q[i],183);lab.push([n(i*2+2),q[i],122],[n(i*2+3),q[i],150])}bnc(g,q[4],137);lab.push([n(1),q[4],170]);k.part('c'+(c+1),g,{at:[X(q[2]),0,14],zoom:9})})}
 const iec=(id,x,y)=>{const g=k.group(R,X(x),Y(y),.7),b=k.mat('#0b0c0d',{roughness:.7,metalness:0});g.add(k.rbox(25.6,31,2,3,b,.4));const o=k.plate([[-9.4,12.6],[6.4,12.6],[9.4,9.4],[9.4,-9.4],[6.4,-12.6],[-9.4,-12.6]].reverse(),.4,'#030404',.1);k.put(g,o,0,0,2);for(const [a,c] of [[1.2,6.2],[-3.6,0],[1.2,-6.2]])k.put(g,k.box(4,1.5,.8,MET),a,c,2.6);k.part(id,g,{at:[0,0,3]})};
 const rj=(x,y)=>{const g=k.group(R,X(x),Y(y),.7);g.add(k.frame(15.4,12,2,.6,1.2,MET));g.add(k.box(13,10,.3,HOLE));k.put(g,k.box(5,2,.5,'#232527'),0,4,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,3.4,.3,GOLD),-3.6+i*1.02,-2.6,.2);k.part('rj45',g,{at:[0,0,2],zoom:6})};
 if(two){iec('ps2',95,485);iec('ps1',271,483);rj(386,563);k.part('ref',bnc(R,386,487),{at:[0,0,14],zoom:6});
  for(const [i,x] of [[2,101],[1,271]]){const g=k.group(R,X(x),Y(571),.7);g.add(k.rbox(20,9.6,1.4,1.6,MET,.3));k.put(g,phil(3.2),0,0,1.4);k.put(g,k.box(2.4,7,.2,'#6b6f72'),6.8,0,1.4);k.part('relief',g,{at:[0,0,3],zoom:6})}
  {const g=k.group(R,X(95)-13,Y(485),.7);k.put(g,k.rbox(8,10,2.4,.8,MET,.3),0,-34,0);k.put(g,phil(3.2),0,-34,2.4);k.put(g,k.rbox(8,16,1.6,.8,MET,.3),1.5,-48,0);k.put(g,k.cyl(3.4,6,MET,{seg:20}),-3,-53,1.4);k.part('gnd',g,{at:[0,-40,4],zoom:6})}
  k.put(R,k.rbox(29,8.2,.2,1,m('#f0f0ec'),0),X(95)+21.5,Y(485)-58,.7)}
 else{iec('ps2',250,131);iec('ps1',370,130);rj(511,156);k.part('ref',bnc(R,514,97),{at:[0,0,14],zoom:6});k.put(R,k.box(.6,H-1.6,.3,HOLE),X(448),0,.7)}
 k.put(R,ink(BW,H,(c,t)=>{const x=v=>X(v)+BW/2,y=v=>H/2-Y(v);if(!two){c.strokeStyle='#6d7276';c.lineWidth=.7;for(const [a,b,e] of [[1513,1698,1757],[1200,1385,1444],[887,1072,1131],[574,759,817]])for(const v of [87,180]){c.beginPath();c.moveTo(x(a),y(v));c.lineTo(x(b),y(v));c.lineTo(x(e),y(137));c.stroke()}}
  for(const [s,a,b] of lab)t(s,x(a),y(b),two?2.3:2.3,'#101213',700);
  if(two){t('A1',x(361),y(511),2.5,undefined,700);t('A2',x(343),y(564),2.5,undefined,700);t('PS2',x(100),y(602),2.4,undefined,700);t('PS1',x(270),y(602),2.4,undefined,700);const u=x(95)-4,v=y(485)+36;['AJA VIDEO SYSTEMS INC.','MODEL FR2','MADE IN USA','100-240V~  100 W','50/60 Hz 2A'].forEach((s,i)=>t(s,u,v+i*3.5,1.7,undefined,600,'left'));t('UL',x(271),v+3.5,3.2,undefined,700);c.lineWidth=.4;c.strokeStyle='#141617';c.beginPath();c.arc(x(271),v+3.5,4.2,0,7);c.stroke();t('LISTED',x(271),v+10.5,2)}
  else t('A1',x(474),y(98),2.5,undefined,700)}),0,0,.75);

 /* ---- front door ---- */
 const FX=x=>x/4-241.3,FY=y=>H/2-y/4,dr=k.group(root,0,0,zF),F=k.group(dr,0,0,0),W=431.6;
 k.part('door',k.put(F,k.box(W-6,H-5,28,INN),0,0,-14.5),{at:[80,H/2-3,-8],n:[0,1,0]});
 k.part('door',k.put(F,k.rbox(W,H-.8,3.4,1.2,FACE,.6),0,0,0),{at:[FX(900),FY(two?330:150),3.4]});
 {const s=[],add=(a,b,y)=>s.push([(FX(a)+FX(b))/2,FY(y),(b-a)/4]);const RY=two?[63,88,114,139,166,191,217,242,268,293]:[64,90,116];RY.forEach((y,j)=>{if(j%2==0)for(let n=0;n<(j?18:17);n++)add(169+n*88.9,244+n*88.9,y);else{add(169,199,y);for(let n=0;n<17;n++)add(212+n*88.9,287+n*88.9,y);add(1728,1758,y)}});
  const g=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:'#060708'}),s.length),M=new T.Matrix4;s.forEach(([x,y,w],i)=>{M.makeScale(w,3,.2);M.setPosition(x,y,0);g.setMatrixAt(i,M)});const h=new T.Group;h.add(g);k.part('grille',k.put(F,h,0,0,3.42),{at:[FX(900),FY(two?191:90),1]})}
 {const lw=two?37:32;k.put(F,ink(lw+2,lw*.26,c=>{const z=(pts)=>{c.beginPath();pts.forEach(p=>c.lineTo(1+p[0]*lw,1+p[1]*lw*.205));c.closePath();c.fill()};c.fillStyle='#3aa0e0';z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])},24),FX(two?314:303),FY(two?31:36),3.75)}
 const lens={};[['led1','PS1',two?1698:1692],['led2','PS2',two?1745:1740]].forEach(([i,t,x])=>{const g=k.group(F,FX(x),FY(two?61:59),3.4);g.add(k.ring(3.9,3,1.2,m('#20262a',{metalness:.4})));const e=new T.Mesh(new T.SphereGeometry(3,24,12),new T.MeshBasicMaterial({color:'#2fd08a',toneMapped:false}));e.scale.z=.55;k.put(g,e,0,0,.4);lens[i]=e;k.part(i,g,{at:[0,0,2],zoom:5});k.put(F,k.text(t,{h:1.9,w:600,color:'#4aa8e2'}),FX(x),FY(two?37:35),3.7)});
 const kn=[];for(const s of [-1,1]){const g=k.group(F,s*204.3,FY(two?177:90),3.4);g.add(k.cyl(5,9,MET,{seg:32}));const b=k.group(g,0,0,9);b.add(k.cyl(6.3,9,BLK,{seg:40}));for(let i=0;i<30;i++){const a=i*Math.PI/15;k.put(b,k.box(.5,.5,8.4,'#2a2c2f'),Math.cos(a)*6.3,Math.sin(a)*6.3,4.5)}k.put(b,k.box(7,.8,.2,'#34373a'),0,0,9);kn.push([b,s]);k.part('knobs',g,{at:[0,0,18],zoom:6})}
 k.put(root,k.screen(.01,.01,4,(c,w,h,st)=>{const o=st||{};for(const i of [1,2])lens['led'+i].material.color.set(o['ps'+i]===0?'#17403a':'#3fe0a0').convertSRGBToLinear()}),0,0,0);
 const set=t=>{const a=Math.min(1,t*3),b=Math.max(0,(t-.25)/.75);for(const [q,s] of kn)q.rotation.z=s*a*up;F.position.set(0,-(H*1.15+14)*b,150*b);F.rotation.x=-.12*b};D.set=set;set(0);return root};
