/* FreeSpeak II beltpack, 3D model. All sizes in mm, scale 1 unit = 12 mm. Body 129.5 wide, 99 high, 45.7 deep with clip (datasheet).
   Placement measured from Clear-Com's square-on product pictures. x right, y up from the lowest point, z towards you (front, the side with POWER, REPLY, MENU). */
function buildFreeSpeak2(k,model){
 const T=k.T,U=1/12,m=v=>v*U,Y0=49.5,V=(x,y,z)=>new T.Vector3(x*U,(y-Y0)*U,z*U),g24=model=='bp24';
 const C={rub:'#24282b',blue:'#43566f',hi:'#586c87',lo:'#36475d',plate:g24?'#2a45a0':'#3f526b',key:'#1d2022',ink:'#e8edf0'};
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.46),envMapIntensity:o.metalness>.5?.9:.55,roughness:.62,metalness:.05,side:T.DoubleSide,...o});
 const steel=()=>mat('#c3c5c2',{metalness:.85,roughness:.33}),nick=()=>mat('#c9c4b8',{metalness:.85,roughness:.3});
 const lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};

 /* ---- plan outline (seen from below), starting at the back centre and going round by the battery door ---- */
 const half=[[0,517],[250,522],[500,545],[650,580],[760,625],[845,697],[893,770],[910,840],[895,920],[850,1002],[790,1062],[720,1092],[655,1098],[560,1088],[400,1068],[200,1050]].map(([x,y])=>[x*.0711,(800-y)*.0711]);
 const rc=[0,(800-1045)*.0711],P=[rc,...half.slice(1).reverse().map(([x,z])=>[-x,z]),half[0],...half.slice(1)];
 const crv=new T.CatmullRomCurve3(P.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal');crv.arcLengthDivisions=2400;
 const L=crv.getLength(),N=1200,O=[];for(let i=0;i<=N;i++){const u=(i%N)/N,p=crv.getPointAt(u),t=crv.getTangentAt(u);O.push({s:i/N*L,x:p.x,z:p.z,nx:-t.z,nz:t.x})}
 const at=s=>{s=((s%L)+L)%L;const f=s/L*N,i=Math.min(N-1,Math.floor(f)),t=f-i,a=O[i],b=O[i+1];return {x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),nx:lerp(a.nx,b.nx,t),nz:lerp(a.nz,b.nz,t)}};
 const scan=(ok,key,v)=>{let best=0,bd=1e9;for(const o of O){if(!ok(o))continue;const d=Math.abs(o[key]-v);if(d<bd){bd=d;best=o.s}}return best};
 const sF=x=>scan(o=>o.nz>.02,'x',x),sR=x=>x<=0?scan(o=>o.nz<-.02&&o.s<L*.4,'x',x):scan(o=>o.nz<-.02&&o.s>L*.6,'x',x),sE=(sd,z)=>scan(o=>o.x*sd>52,'z',z);
 const off={};const ring=i=>off[i]??=O.map(o=>[o.x-o.nx*i,o.z-o.nz*i]);
 const zm=new Map,zAt=(x,i,f)=>{const key=i+(f?'f':'b')+x.toFixed(3);let b=zm.get(key);if(b!=null)return b;const r=ring(i);b=f?-1e9:1e9;for(let n=0;n<N;n++){const x0=r[n][0],x1=r[n+1][0];if((x0-x)*(x1-x)<=0){const z=x1==x0?r[n][1]:lerp(r[n][1],r[n+1][1],(x-x0)/(x1-x0));b=f?Math.max(b,z):Math.min(b,z)}}if(Math.abs(b)>1e8)b=0;zm.set(key,b);return b};
 const xMax=i=>Math.max(...ring(i).map(p=>p[0]));

 /* ---- mesh helpers ---- */
 const grid=(nu,nv,f,mt,uv)=>{const p=[],q=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const r=f(i/nu,j/nv,i,j);p.push(r[0]*U,(r[1]-Y0)*U,r[2]*U);if(uv)q.push(...uv(r,i/nu,j/nv))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(q,2));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mt)};
 const add=o=>{k.scene.add(o);return o};
 /* a patch that follows the outline between two inset curves, closed over the middle */
 const fill=(i,y,mt)=>{const X=xMax(i)-.05;return grid(140,30,(u,v)=>{const x=-X*Math.cos(u*Math.PI),z=lerp(zAt(x,i,false),zAt(x,i,true),v);return [x,y(x,z),z]},mt)};
 const lathe=(pts,mt,seg=48)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const spot=(s,y,o=0)=>{const a=at(s),g=new T.Group;g.position.copy(V(a.x+a.nx*o,y,a.z+a.nz*o));g.rotation.y=Math.atan2(a.nx,a.nz);k.scene.add(g);return g};
 const front=(x,y,o)=>spot(sF(x),y,o),back=(xb,y,o)=>spot(sR(-xb),y,o);
 const txt=(g,s,h,x=0,y=0,z=.35,c=C.ink,o={})=>k.put(g,k.text(s,{h:m(h),color:c,...o}),m(x),m(y),m(z));

 /* pictures: pixel positions to mm */
 const Fx=p=>(p-841)*.0868,Fy=p=>(1250-p)*.0868,Bx=p=>(p-843)*.0863,By=p=>(1268-p)*.0863,Sy=p=>(1550-p)*.0669,Lz=p=>-21.2+(p-716)*.0669;

 /* ---- painted skin: colour, relief and rubber grain on one unrolled sheet ---- */
 const Q=9,HT=80,LO=8,W=Math.round(L*Q),H=(HT+LO)*Q,cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d',{willReadFrequently:true})};
 const cc=cv(),ch=cv(),cb=cv(),X=s=>s*Q,Y=y=>(HT-y)*Q,Fp=(a,b)=>[sF(Fx(a)),Fy(b)],Bp=(a,b)=>[sR(-Bx(a))||(Bx(a)<0?L:0),By(b)];
 const poly=(g,pts,round=true)=>{g.beginPath();pts=pts.map(([s,y])=>[X(s),Y(y)]);const n=pts.length;if(!round){pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p))}else{const md=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];g.moveTo(...md(pts[n-1],pts[0]));for(let i=0;i<n;i++)g.quadraticCurveTo(...pts[i],...md(pts[i],pts[(i+1)%n]))}g.closePath()};
 const dense=pts=>{const r=[];pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length];r.push(a);if(Math.hypot(a[0]-b[0],a[1]-b[1])>12)for(const t of [.12,.5,.88])r.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])});return r};
 const seam=sE(-1,3),rs=sE(1,3);
 cc.fillStyle=C.blue;cc.fillRect(0,0,W,H);ch.fillStyle='rgb(128,128,128)';ch.fillRect(0,0,W,H);cb.fillStyle='#808080';cb.fillRect(0,0,W,H);
 const rubber=[[seam,62.3],[seam+4,62.3],Fp(120,540),Fp(150,546),Fp(180,572),Fp(203,630),Fp(203,800),Fp(203,1050),Fp(212,1110),Fp(250,1150),Fp(330,1164),Fp(500,1165),Fp(620,1150),Fp(760,1092),Fp(880,1010),Fp(960,935),Fp(1050,880),Fp(1150,850),Fp(1250,838),Fp(1350,838),Fp(1450,850),Fp(1540,859),[rs,34.2],Bp(100,871),Bp(170,882),Bp(225,912),Bp(250,970),Bp(262,1040),Bp(300,1112),Bp(360,1158),Bp(430,1180),Bp(770,1180),Bp(815,1165),Bp(833,1120),[L-.3,14],[L+3,8],[L+3,-20],[seam,-20]];
 const field=[Fp(240,1085),Fp(240,640),Fp(262,590),Fp(300,562),Fp(560,558),Fp(841,556),Fp(1100,552),Fp(1300,545),Fp(1540,538),[rs,62.5],Bp(110,541),Bp(162,537),Bp(185,520),Bp(260,490),Bp(330,470),Bp(640,466),Bp(822,466),Bp(828,520),Bp(828,1090),Bp(812,1135),Bp(770,1158),Bp(420,1158),Bp(350,1130),Bp(300,1075),Bp(272,1000),Bp(255,930),Bp(225,880),Bp(180,855),Bp(110,850),[rs,36.5],Fp(1540,832),Fp(1400,818),Fp(1250,812),Fp(1130,826),Fp(1030,862),Fp(950,915),Fp(860,995),Fp(740,1070),Fp(600,1125),Fp(500,1140),Fp(300,1140),Fp(262,1122)];
 poly(cc,dense(rubber));cc.fillStyle=C.rub;cc.fill();poly(ch,dense(rubber));ch.fillStyle='rgb(150,150,150)';ch.fill();cc.lineWidth=3;cc.strokeStyle='#15181a';poly(cc,dense(rubber));cc.stroke();
 const fd=dense(field);poly(cc,fd);cc.fillStyle=C.lo;cc.fill();cc.strokeStyle=C.hi;cc.lineWidth=4;cc.stroke();poly(ch,fd);ch.fillStyle='rgb(74,74,74)';ch.fill();
 cc.save();poly(cc,fd);cc.clip();ch.save();poly(ch,fd);ch.clip();
 for(let s=sF(Fx(290)),e=sR(61);s<L;s+=s<e?5.5:4.6){cc.fillStyle=C.blue;cc.fillRect(X(s)-9,0,18,H);cc.fillStyle=C.hi;cc.fillRect(X(s)-4,0,7,H);ch.fillStyle='rgb(100,100,100)';ch.fillRect(X(s)-9,0,18,H);ch.fillStyle='rgb(130,130,130)';ch.fillRect(X(s)-5,0,10,H)}
 cc.restore();ch.restore();
 const rect=(g,s0,y0,s1,y1,r,f,st,lw)=>{const x=X(Math.min(s0,s1)),y=Y(Math.max(y0,y1)),w=Math.abs(X(s1)-X(s0)),h=Math.abs(Y(y1)-Y(y0)),c=typeof r=='number'?[r,r,r,r]:r;g.beginPath();g.moveTo(x+c[0]*Q,y);g.arcTo(x+w,y,x+w,y+h,c[1]*Q);g.arcTo(x+w,y+h,x,y+h,c[2]*Q);g.arcTo(x,y+h,x,y,c[3]*Q);g.arcTo(x,y,x+w,y,c[0]*Q);g.closePath();if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw||3;g.stroke()}};
 /* battery side: fixed panel, door, latch plate */
 for(const [g,c] of [[cc,C.rub],[ch,'rgb(150,150,150)']]){g.fillStyle=c;g.fillRect(0,Y(9.2),X(seam)+2,H)}
 const dE=sE(-1,2),dS=sR(-19.2),yT=66.7,yB=8.9;
 rect(cc,0,yB,dE,yT,.01,C.rub);rect(ch,0,yB,dE,yT,.01,'rgb(146,146,146)');rect(cc,.3,yB,dE,yT,.01,null,'#090b0c',5);rect(ch,.3,yB,dE,yT,.01,null,'rgb(112,112,112)',5);
 rect(cc,sR(-17),64.4,dE-.4,yT-.4,.01,'#12151a');cc.fillStyle='#0d0f11';cc.fillRect(X(seam)-2,0,4,H);cc.fillRect(X(rs)-1,0,3,Y(2));
 const slot=(a,b,c,d,r,col,h)=>{rect(cc,sR(-Bx(a)),By(b),sR(-Bx(c)),By(d),r,col,'#0d1013',2);rect(ch,sR(-Bx(a)),By(b),sR(-Bx(c)),By(d),r,h)};
 slot(1215,638,1282,1032,1.2,'#141a25','rgb(100,100,100)');for(const y of [638,836,1027])slot(1110,y-44,1156,y+44,1,'#1b212b','rgb(122,122,122)');
 const lS=sR(-Bx(1370)),lE=sE(-1,-6);rect(cc,lS,59.8,lE,15.2,[.4,6.7,6.7,.4],C.blue,'#0a0c0e',8);rect(ch,lS,59.8,lE,15.2,[.4,6.7,6.7,.4],'rgb(172,172,172)');
 for(const y of [718,950]){slot(1378,y-83,1532,y+83,4,C.lo,'rgb(140,140,140)');rect(cc,sR(-Bx(1420)),By(y-50),sR(-Bx(1512)),By(y+50),4.2,'#1a222e')}
 cc.fillStyle='#7f94b0';for(const [y,a] of [[770,802],[1190,1190]]){cc.save();cc.translate(X(sE(-1,Lz(812))),Y(Sy(y)));cc.rotate(-Math.PI/2);cc.font='500 '+2.9*Q+'px Arial,sans-serif';cc.textAlign='center';cc.textBaseline='middle';if('letterSpacing' in cc)cc.letterSpacing='4px';cc.fillText('SLIDE',0,0);cc.restore();
  cc.save();cc.translate(X(sE(-1,Lz(858))),Y(Sy(a)));cc.beginPath();cc.moveTo(-18,0);cc.lineTo(0,-15);cc.lineTo(0,-6);cc.lineTo(17,-6);cc.lineTo(17,6);cc.lineTo(0,6);cc.lineTo(0,15);cc.closePath();cc.fill();cc.restore()}
 for(const [x,h] of [[828,12],[850,60],[874,112],[897,162],[919,214]]){const s=sE(-1,Lz(x));rect(cc,s-.45,Sy(995)-h*.0335,s+.45,Sy(995)+h*.0335,.01,C.hi);rect(ch,s-.45,Sy(995)-h*.0335,s+.45,Sy(995)+h*.0335,.01,'rgb(188,188,188)')}
 cc.strokeStyle=C.hi;cc.lineWidth=5;cc.beginPath();cc.arc(X(lE)-6,Y(Sy(995)),9.3*Q,Math.PI*.5,Math.PI*1.5);cc.stroke();
 /* open hole in the rubber, back left */
 for(const [g,c] of [[cc,'#050607'],[ch,'rgb(84,84,84)']]){g.beginPath();g.arc(X(sR(-Bx(238))),Y(By(985)),3.2*Q,0,7);g.fillStyle=c;g.fill()}
 /* grain where the colour sheet is rubber */
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,cd=cc.getImageData(0,0,W,H).data,rr=[0x24,0x28,0x2b];
 const worms=(g,w,h,n,ok)=>{g.lineCap='round';for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h;if(ok&&!ok(x|0,y|0))continue;const a=rnd()*6.3,l=4+rnd()*9;g.strokeStyle=rnd()<.5?'#3c3c3c':'#d0d0d0';g.lineWidth=2+rnd()*2.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l,y+Math.sin(a)*l,x+Math.cos(a+.9)*l*1.6,y+Math.sin(a+.9)*l*1.6);g.stroke()}};
 worms(cb,W,H,42000,(x,y)=>{const o=(y*W+x)*4;return Math.abs(cd[o]-rr[0])+Math.abs(cd[o+1]-rr[1])+Math.abs(cd[o+2]-rr[2])<9});
 const tex=(c,s)=>{const t=new T.CanvasTexture(c.canvas||c);if(s)t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
 const skin=mat('#ffffff',{map:tex(cc,1),bumpMap:tex(cb),bumpScale:.018,roughness:.66});
 const gc=document.createElement('canvas');gc.width=gc.height=512;{const g=gc.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,512,512);worms(g,512,512,3600)}
 const gt=tex(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;const rub=()=>mat(C.rub,{bumpMap:gt,bumpScale:.018,roughness:.7});

 /* ---- lower body: one skin with real ribs, split so that the battery door is its own part ---- */
 const hd=ch.getImageData(0,0,W,H).data,rel=(s,y)=>{const x=Math.max(0,Math.min(W-1,Math.round(X(s)))),v=Math.max(0,Math.min(H-1,Math.round(Y(y))));return (hd[(v*W+x)*4]-128)*.022};
 const arch=x=>Math.max(0,3*(1-(x/58)**2)),rows=[[5.5,1.3],[5.2,.15],[4.2,0]];for(let i=1;i<=6;i++){const a=i/6*Math.PI/2;rows.push([4.2*(1-Math.sin(a)),5*(1-Math.cos(a))])}
 for(let y=5.7;y<64.6;y+=.72)rows.push([0,y]);const nb=rows.length;for(let i=0;i<=10;i++)rows.push([null,i/10]);
 const nu=Math.round(L/.55),dA=Math.round(dS/L*nu),dB=Math.round(dE/L*nu);
 const lower=grid(nu,rows.length-1,(u,v,i,j)=>{const s=u*L,a=at(s);let [n,y]=rows[j],e=0;if(n!=null)e=n;else{const y0=64.7+6*ss(.72,.93,Math.abs(a.nz)),t=y*Math.PI/2;n=11*(1-Math.cos(t));y=lerp(y0,77.7,Math.sin(t))}
  y+=arch(a.x)*Math.max(0,1-y/77.7);const h=j>5&&j<nb+3?rel(Math.min(L-.2,Math.max(.2,s)),y):0;return [a.x-a.nx*(n-h),y,a.z-a.nz*(n-h),s,e]},skin,r=>[r[3]/L,Math.max(.002,(r[1]-r[4]+LO)/(HT+LO))]);
 {const g=lower.geometry,n=g.attributes.normal,a=new T.Vector3,b=new T.Vector3;for(let j=0;j<rows.length;j++){const p=j*(nu+1),q=p+nu;a.fromBufferAttribute(n,p).add(b.fromBufferAttribute(n,q)).normalize();n.setXYZ(p,a.x,a.y,a.z);n.setXYZ(q,a.x,a.y,a.z)}
  const j0=rows.findIndex(r=>r[0]===0&&r[1]>=yB-2),bi=[],di=[],ix=g.index.array;for(let j=0;j<rows.length-1;j++)for(let i=0;i<nu;i++){const o=(j*nu+i)*6,y=rows[j][1],d=i>=dA&&i<dB&&j>=j0&&j<nb&&y<yT;for(let q=0;q<6;q++)(d?di:bi).push(ix[o+q])}
  g.setIndex(bi);add(lower);const dg=new T.BufferGeometry;for(const w of ['position','normal','uv'])dg.setAttribute(w,g.attributes[w]);dg.setIndex(di);
  /* keep only the door's own points, so that its centre is right */
  const flat=dg.toNonIndexed(),door=k.mesh(flat,skin),dp=new T.Group;k.scene.add(dp);dp.add(door);
  const q=spot(sR(-Bx(1455)),40,0);k.scene.remove(q);k.part('battery',dp,{n:[Math.sin(q.rotation.y),0,Math.cos(q.rotation.y)],at:[q.position.x,q.position.y,q.position.z],zoom:12});
  for(const [px,py] of [[1452,700],[1442,965]]){const l=back(Bx(px),By(py),.9),b=k.rbox(m(9.9),m(9.9),m(2.3),m(2.6),mat(C.blue),m(.7));l.add(b);k.part('battery',b,{zoom:12})}
  const hy=[505,592,685,787,880,978,1075,1160].map(By);for(let i=0;i<7;i++){const h=back(Bx(1038),(hy[i]+hy[i+1])/2,.1),c=k.cyl(m(2.15),m(hy[i]-hy[i+1]-.25),i%2?mat('#a4aab4',{metalness:.8,roughness:.3}):mat(C.blue));c.rotation.x=-Math.PI/2;c.position.y=-m(hy[i]-hy[i+1])/2;h.add(c);k.part('battery',c,{zoom:12})}}
 add(fill(11,()=>77.7,mat(C.blue)));
 {const s=back(Bx(922),By(1122),.3);s.add(k.cyl(m(2.1),m(.7),mat('#17191b')));for(const r of [0,1]){const c=k.box(m(2.1),m(.5),m(.1),'#4c5254');c.position.z=m(.75);c.rotation.z=r*Math.PI/2+.5;s.add(c)}}

 /* ---- neck block between the two knobs ---- */
 const KX=48.7,KZ=1.2,Xf=y=>lerp(46,37.4,(y-69.4)/20.9),Xr=y=>lerp(64,58.3,Math.max(0,Math.min(1,(y-71)/19))),KR=y=>lerp(10.9,15.4,Math.max(0,Math.min(1,(y-78)/12))),yv=v=>lerp(69.8,92.4,v),nk=mat(C.blue);
 add(grid(60,14,(u,v)=>{const y=yv(v),x=lerp(-Xf(y),Xf(y),u);return [x,y,zAt(x,0,true)+.05]},nk));
 add(grid(70,14,(u,v)=>{const y=yv(v),x=lerp(-Xr(y),Xr(y),u);return [x,y,zAt(x,0,false)-.05]},nk));
 for(const sd of [-1,1])add(grid(31,14,(u,v,i)=>{const y=yv(v),R=KR(y),a0=Math.acos(Math.max(-1,Math.min(1,(Xf(y)-KX)/R))),cp=a=>[KX+R*Math.cos(a),KZ+R*Math.sin(a)],p0=[Xf(y),zAt(Xf(y),0,true)+.05],p4=[Xr(y),zAt(Xr(y),0,false)-.05];
  let p;if(i<6){const q=cp(a0);p=[lerp(p0[0],q[0],i/5),lerp(p0[1],q[1],i/5)]}else if(i<26)p=cp(lerp(a0,Math.PI*1.5,(i-5)/20));else{const q=cp(Math.PI*1.5);p=[lerp(q[0],p4[0],(i-25)/6),lerp(q[1],p4[1],(i-25)/6)]}return [sd*p[0],y,p[1]]},nk));

 /* ---- rubber cap with the sunken top panel ---- */
 const bend=x=>-3.4*(x/57)**2,top=(x,z)=>96.6+2.6*(20-z)/41+bend(x),yb=x=>92.3+bend(x);
 const prof=[[1.6,0],[.4,.25],[0,1],[0,-1.7],[.5,-.6],[1.5,-.05],[2.7,-.05],[3.4,-.5],[3.6,-1.1]];
 add(grid(420,prof.length-1,(u,v,i,j)=>{const s=u*L,a=at(s),[n,h]=prof[j],x=a.x-a.nx*n,z=a.z-a.nz*n;return [x,j<3?yb(x)+h:top(x,z)+h,z,s,j]},rub(),r=>[r[3]/22,(r[4]*2)/22]));
 add(fill(1.6,x=>yb(x),mat('#6d7f97')));
 const tp=(x,z)=>top(x,z)-1;add(fill(3.6,tp,mat(C.plate,{roughness:.5})));
 /* things on the top panel: text reads for the wearer, so local x points to -x and local y to the front */
 const topAt=(lx,z,o=0)=>{const x=-lx,n=new T.Vector3(2*3.4*x/57**2,1,2.6/41).normalize(),r=new T.Vector3(-1,0,0);r.addScaledVector(n,-r.dot(n)).normalize();const f=new T.Vector3().crossVectors(n,r),g=new T.Group;g.position.copy(V(x,tp(x,z),z)).addScaledVector(n,o*U);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r,f,n));k.scene.add(g);return g};
 const TN=[0,-.5,.86];
 const talk=(id,x,z,r,h)=>{const g=topAt(x,z),b=new T.Group;g.add(lathe([[r+.45,.02],[r+.45,.3],[r,.35]],mat('#101214')));b.add(lathe([[r,0],[r,1.6],[r-.5,2.1],[r-1.8,2.4],[0,2.55]],mat(C.key,{roughness:.8})));txt(b,id.toUpperCase(),h,0,0,2.75,'#c9d6d8');g.add(b);k.part(id,b,{press:1,n:TN,zoom:7})};
 talk('a',-48.4,.8,9.2,6);talk('b',48.2,1.2,9.2,6);talk('c',-30.1,-4.4,6.9,4.6);talk('d',30,-4.3,6.9,4.6);
 {const g=topAt(0,2.1,.05),d=new T.Group;d.add(k.rbox(m(34.9),m(22.2),m(.5),m(1.5),mat('#0b0d10',{roughness:.25}),0));k.put(d,k.screen(m(29.8),m(14.9),512,fs2Lcd),0,m(1.8),m(.6));g.add(d);k.part('lcd',d,{n:TN,zoom:6});
  const t=topAt(27.3,9.3,.1);txt(t,g24?'FS II-BP24':'FS II-BP',2.5,0,0,.1)}

 /* ---- front panel ---- */
 {const hi=x=>87.3-2.1*(x/39)**2,lo=x=>68.5+.9*(x/39)**2,x0=-38.7,x1=40.7,R=7.5;add(grid(80,10,(u,v)=>{const x=lerp(x0,x1,u),e=Math.min(x-x0,x1-x),c=e<R?R-Math.sqrt(R*R-(R-e)**2):0;return [x,lerp(lo(x)+c,hi(x)-c,v),zAt(x,0,true)+.2]},mat(C.plate,{roughness:.42})));}
 const ruby=()=>mat(C.key,{roughness:.55});
 {const g=front(-27.5,78.1,.2),b=new T.Group;g.add(lathe([[5.9,0],[5.9,.4],[5.3,.6],[4.9,.5],[4.7,.1],[0,.1]],ruby()));b.add(lathe([[4.4,.05],[4.4,.5],[4,.8],[0,.85]],ruby()));
  const s=new T.Mesh(new T.RingGeometry(m(2.1),m(2.75),40,1,Math.PI/2+.62,Math.PI*2-1.24),new T.MeshBasicMaterial({color:'#e8edf0',toneMapped:false}));s.userData.ink=1;k.put(b,s,0,0,m(.92));const l=new T.Mesh(new T.PlaneGeometry(m(.65),m(2.6)),s.material);l.userData.ink=1;k.put(b,l,0,m(1.75),m(.92));g.add(b);k.part('power',b,{press:1,zoom:7});k.part('power',g.children[0],{zoom:7})}
 const sq=(id,x,y,w,h,s,th)=>{const g=front(x,y,.2),z=new T.Group,b=new T.Group;z.add(k.rbox(m(w),m(h),m(.45),m(1.8),ruby(),m(.15)));g.add(z);b.add(k.rbox(m(w-2.6),m(h-2.6),m(.4),m(1),mat('#25292b',{roughness:.5}),m(.3)));txt(b,s,th,0,0,.48);k.put(g,b,0,0,m(.45));k.part(id,b,{press:1,zoom:7});k.part(id,z,{zoom:7})};
 sq('reply',1.4,79.4,14.1,11.1,'REPLY',2.8);sq('menu',30,77.9,12.4,10.2,'MENU',2.6);
 txt(front(1.1,64.1,0),g24?'FreeSpeak II™ -24':'FreeSpeak II™',3.7,0,0,.45);
 /* round badge: the maker's emblem is left out on purpose */
 {const g=front(28.7,20.4,.2);g.add(lathe([[10.6,0],[10.6,.7],[10,.9]],mat('#15181a')));g.add(lathe([[10,.3],[9.7,1],[6,1.75],[0,2]],mat('#2b3f9c',{roughness:.18})))}

 /* ---- side knobs: 24 fine grooves under B, 12 wide grooves under A ---- */
 const knob=(id,sd,n)=>{const p=new T.Group;p.position.copy(V(sd*KX,78.1,KZ));p.rotation.x=-Math.PI/2;k.scene.add(p);const pr=[[0,0],[9.6,0],[10.3,.5],[10.8,1.8],[11.5,3.3],[12.2,5],[12.9,6.7],[13.6,8.4],[14.1,9.4],[14.5,10.2],[14.5,11],[14,11.5],[0,11.6]],nu=n*10,v=[],ix=[];
  pr.forEach(([r,z],j)=>{for(let i=0;i<=nu;i++){const f=(i%10)/10,in_=j>=3&&j<=8,w=n>20?.3:.19,d=in_?.9*(1-ss(w*.55,w,Math.abs(f-.5))):0,a=i/nu*Math.PI*2;v.push(Math.cos(a)*(r-d)*U,Math.sin(a)*(r-d)*U,z*U)}});
  for(let j=0;j<pr.length-1;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Group;o.add(k.mesh(g,mat('#1f2225',{roughness:.6})));p.add(o);const sh=k.cyl(m(3),m(1.2),nick());sh.position.z=-m(.9);p.add(sh);k.part(id,o,{turn:1,n:[sd*.62,-.77,.12],zoom:9})};
 knob('right',-1,24);knob('left',1,12);

 /* ---- belt clip, strap bar and D-rings ---- */
 {const CS=back(0,0,0),pl=(pts,holes=[])=>{const s=k.shape(pts.map(([a,b])=>[m(Bx(a)),m(By(b)-Y0)]));for(const [a,b,t] of holes){const h=new T.Path,cx=m(Bx(a)),cy=m(By(b)-Y0),R=m(4.15),r=m(2.15),q=Math.acos(r/R),ty=m(By(t)-Y0)-r;h.moveTo(cx+r,ty);h.absarc(cx,ty,r,0,Math.PI,false);h.lineTo(cx-r,cy+Math.sin(q)*R);h.absarc(cx,cy,R,Math.PI-q,Math.PI*2+q,false);h.closePath();s.holes.push(h)}
   const g=new T.ExtrudeGeometry(s,{depth:m(.9),bevelEnabled:false,curveSegments:20});return g};
  CS.position.y=0;const out=y=>7-.9-(94-y)*.066,tilt=(g,f)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+m(f(p.getY(i)/U+Y0)));g.computeVertexNormals();return g},c=new T.Group;CS.add(c);
  c.add(k.mesh(tilt(pl([[633,175],[1045,175],[1040,400],[1030,600],[1013,850],[668,850],[650,600],[638,400]],[[712,303,206],[966,303,206],[839,412,314]]),out),steel()));
  const lip=[[668,850],[1013,850],[1004,905],[994,940],[975,962],[950,972],[730,972],[706,962],[687,940],[677,905]];c.add(k.mesh(tilt(pl(lip),y=>out(36.07)+(36.07-y)*.12),steel()));
  /* top fold and inner leg, in world mm */
  const z0=rc[1];add(grid(1,16,(u,v)=>{const x=lerp(-17.7,17.7,u),a=v*Math.PI;return [x,93+2.4*Math.sin(a),z0-4.1-2.9*Math.cos(a)]},steel()));add(grid(1,1,(u,v)=>[lerp(-17.7,17.7,u),lerp(72.5,93,v),z0-1.2],mat('#6f7473',{metalness:.8,roughness:.45})));
  k.part('clip',c,{zoom:13});
  const bar=add(grid(50,1,(u,v)=>{const x=lerp(-33.4,33.4,u);return [x,lerp(74,84.2,v),zAt(x,0,false)-1.1]},steel())),bg=new T.Group;k.scene.add(bg);bg.add(bar);const bq=back(-33,79,0);k.part('strap',bg,{n:[0,0,-1],at:V(30,79,-20).toArray(),zoom:10});
  for(const sd of [-1,1]){const g=back(sd*32.3,79,2),d=new T.Group,q=k.cyl(m(1.7),m(10.2),steel());q.rotation.x=-Math.PI/2;q.position.y=-m(5.1);d.add(q);const pts=[[0,-6.6],[0,6.6],[6.5,6.5],[11.5,4.6],[14.2,0],[11.5,-4.6],[6.5,-6.5]].map(([x,y])=>new T.Vector3(m(x*sd),m(y),m(.3-Math.max(0,x)*.02))),cv=new T.CatmullRomCurve3(pts,true,'catmullrom',.35);d.add(k.mesh(new T.TubeGeometry(cv,90,m(.85),10,true),nick()));g.add(d);k.part('strap',d,{zoom:10});
   const r=back(sd*38.6,79,-.4);r.add(k.rbox(m(8.6),m(9.4),m(1.4),m(3.6),mat(C.blue),m(.4)))}
  const s=back(Bx(839),By(412),1.2);s.add(k.cyl(m(2.4),m(1),mat('#17191b')));k.put(s,k.cyl(m(1),m(.05),'#4c5254',{seg:6}),0,0,m(1))}

 /* ---- bottom plate ---- */
 const by=x=>arch(x)+1.25,hx=17.2,hz=.7;
 {const o=fill(5.4,x=>by(x),mat(C.blue)),g=o.geometry,p=g.attributes.position,q=g.index.array,ix=[];for(let i=0;i<q.length;i+=3){const c=[0,1,2].map(j=>Math.hypot(p.getX(q[i+j])/U-hx,p.getZ(q[i+j])/U-hz));if(Math.min(...c)>8.45)ix.push(q[i],q[i+1],q[i+2])}g.setIndex(ix);add(o)}
 const bot=(x,z,o=.1)=>{const g=new T.Group;g.position.copy(V(x,by(x)-o,z));g.quaternion.setFromAxisAngle(new T.Vector3(0,0,1),Math.atan(-6*x/3364)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));k.scene.add(g);return g},BN=[0,.45,.89],Px=p=>(p-1001)*.0711,Pz=p=>(800-p)*.0711;
 {const g=bot(Px(849),Pz(758)),d=new T.Group;d.add(lathe([[2.7,0],[2.7,1.1],[2.2,1.5],[1.7,1.2]],nick()));const l=new T.Mesh(new T.SphereGeometry(m(1.6),20,12),new T.MeshBasicMaterial({color:'#cfd6d2',toneMapped:false}));l.userData.ink=1;k.put(d,l,0,0,m(.6));g.add(d);k.part('torch',d,{n:BN,zoom:6});k.screens.push(s=>{l.material.color.set(s.torch?'#ffffff':'#8d9896')});
  txt(bot(Px(858),Pz(672)),'LIGHT',2.5)}
 {const g=bot(Px(994),Pz(678)),b=new T.Group;g.add(lathe([[3.1,0],[3.1,.4],[2.8,.4]],mat('#101214')));b.add(lathe([[2.7,0],[2.7,1.4],[2.3,1.8],[0,1.9]],ruby()));g.add(b);k.part('torchkey',b,{press:1,n:BN,zoom:6})}
 {const g=bot(hx,hz),d=new T.Group;g.add(d);d.add(lathe([[8.4,-12],[8.4,-.2],[8.7,.6],[9.4,1],[11,1],[11.6,.6],[11.7,-.4]],nick()));const fl=k.cyl(m(8.4),m(.4),mat('#121416'));fl.position.z=-m(9);d.add(fl);
  for(const [x,y,n] of [[-4.1,.2,1],[-2.2,-3.2,2],[1.9,-2.6,3],[3.9,1.1,4]]){const q=lathe([[1.05,0],[1.05,7],[.7,7.8],[0,8]],nick(),20);q.position.set(m(x),m(y),-m(8.6));d.add(q);txt(d,String(n),1.5,x*1.05,y+2,-8.5,'#8d9698')}
  const key=k.box(m(1.6),m(1.6),m(9),nick());key.position.set(m(5.6),m(5.6),-m(4.6));key.rotation.z=Math.PI/4;d.add(key);const tab=k.box(m(2.4),m(1.6),m(3),nick());tab.position.set(0,m(7.2),-m(1.8));d.add(tab);k.part('headset',d,{n:BN,zoom:7});
  'HEADSET'.split('').forEach((c,i)=>{const a=(196-i*11.6)*Math.PI/180,r=14.3,t=bot(hx+Math.cos(a)*r,hz+Math.sin(a)*r);t.rotation.order='XYZ';const w=new T.Group;w.rotation.z=a-Math.PI/2+Math.PI*0;t.add(w);txt(w,c,2.4)})}
 /* rubber cover over the jack and the USB port; the sockets and the opened cover are measured from the picture on page 58 of the Base II guide */
 {const cvr=bot(0,0,0);cvr.position.y=m(by(Px(1600))-1.1-Y0+.1);const mm=pts=>pts.map(([a,b])=>[m(Px(a)),m(Pz(b))]),L1=k.plate(mm([[1450,633],[1690,633],[1745,655],[1790,695],[1812,740],[1820,805],[1572,805],[1572,845],[1560,875],[1535,893],[1509,897],[1483,893],[1458,875],[1447,845],[1447,636]]),m(1.2),mat('#26292c'),m(.25));cvr.add(L1);
  const f=k.frame(m(18.8),m(8),m(.35),m(.5),m(.7),mat('#191c1e'));f.position.set(m(Px(1613)),m(Pz(705)),m(1.05));cvr.add(f);const jr=k.ring(m(2.3),m(1.9),m(.25),mat('#34383b'));jr.position.set(m(Px(1555)),m(Pz(708)),m(1.1));cvr.add(jr);const ur=k.frame(m(6.8),m(3.3),m(.25),m(.4),m(.3),mat('#34383b'));ur.position.set(m(Px(1667)),m(Pz(712)),m(1.1));cvr.add(ur);k.extra('cover',cvr);
  const Qx=p=>hx+(p-755)*.1146,Qz=p=>hz+(230-p)*.1146,o=.25;
  const rc=bot(Qx(985),Qz(181),.1);rc.add(k.rbox(m(21.8),m(11.7),m(.2),m(.6),mat(C.lo),0));
  const jg=bot(Qx(933),Qz(182),o),a=new T.Group;a.add(lathe([[2.75,0],[2.75,.55],[1.85,.55],[1.85,.05],[0,.05]],mat('#0b0c0d')));jg.add(a);k.part('jack',a,{n:BN,zoom:6});
  const ug=bot(Qx(1018),Qz(177),o),b=new T.Group;b.add(k.frame(m(8),m(3.8),m(.5),m(.5),m(.5),steel()));const hole=k.box(m(7),m(2.8),m(.1),'#050606');hole.position.z=m(.1);b.add(hole);const tg=k.box(m(5),m(.7),m(.2),'#3a3f42');tg.position.set(0,m(.3),m(.25));b.add(tg);ug.add(b);k.part('usb',b,{n:BN,zoom:6});
  const op=bot(0,0,0);op.position.y=cvr.position.y-m(1.2);op.add(k.plate([[1083,140],[1120,125],[1258,88],[1272,92],[1296,232],[1290,255],[1260,267],[1232,255],[1222,215],[1100,238],[1083,225]].map(([x,y])=>[m(Qx(x)),m(Qz(y))]),m(1.2),mat('#26292c'),m(.25)));const kn=lathe([[2.6,0],[2.6,.7],[1.7,1.1],[1.6,2.2],[0,2.4]],mat('#191c1e'));kn.position.set(m(Qx(1214)),m(Qz(153)),m(1.1));op.add(kn);k.extra('cover',op,1)}
 /* labels, charging contacts, foot recesses */
 const lab=(a,b,w,h,ls)=>{const g=bot(Px(a),Pz(b),.05);g.add(k.rbox(m(w*.0711),m(h*.0711),m(.15),m(.8),'#dfe4e6',0));ls.forEach(([s,y,q])=>txt(g,s,q,0,y,.25,'#20262a'))};
 lab(605,702,325,90,[]);
 lab(590,853,355,178,g24?[]:[['FSII-BP19-X4',4,1.6],['MODEL: BP1G9',1.6,1.6],['Only use adapter/batteries',-1,1.35],['listed in the user manual',-3.3,1.35]]);lab(903,905,230,72,[]);
 {const g=bot(Px(313),Pz(892)),c=new T.Group;g.add(c);for(const y of [-42,0,42])k.put(c,k.rbox(m(6.5),m(1.95),m(.3),m(.4),k.mat('#d8a03a',{metalness:.7,roughness:.35}),0),0,m(y*.0711),0);k.part('contacts',c,{n:BN,zoom:7})}
 for(const [a,b,r] of [[317,680,45],[218,745,42],[1788,862,40]])bot(Px(a),Pz(b)).add(k.cyl(m(r*.0711),m(.2),mat(C.lo)));
 const ln=bot(Px(400),Pz(846));ln.add(k.box(m(.3),m(22),m(.08),'#1a222d'));
}
