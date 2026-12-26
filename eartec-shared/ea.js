/* Eartec headsets with the radio in the cup, and the CMod. 1 unit = 14 mm.
   evs, evd: EVADE single and double. xt: EVADE XTreme. p16s, p16d, p16x: PRO16 single, double and switching.
   Shapes and places measured in Eartec's product photos and the photos and drawings in the manuals. Eartec gives no sizes of the headsets: cups are taken 90 mm high.
   td9s, td9d: TD900 single and double. css, csd: ComSTAR XT single and double. Both have the EVADE housing, seen in Eartec's photos.
   CMod: housing of The HUB (5.5 x 3.75 x 1.5 inch in dealer data), places from the straight photo in the CMod manual. */
function buildEX(k,id){
 const H=HL(k,1/14),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),cs=id=='css'||id=='csd',td=id=='td9s'||id=='td9d',ev=id=='evs'||id=='evd'||cs||td,p16=id.startsWith('p16'),dbl=id=='evd'||id=='csd'||id=='td9d'||id=='p16d'||id=='p16x',W='#e9edee',bl='#050607';
 const M=(c,r=.5)=>k.mat(c,{roughness:r}),navy=()=>M(cs?'#4d5455':td?'#0d0e10':p16?'#0b1526':'#11161f',.42),gray=()=>M(p16?'#2c2f33':'#17191c',.5),foam=()=>M('#050506',1),fk=()=>M(cs?'#4d5455':td?'#25282d':'#17191c',.5),pad=()=>M('#070708',.42),key=()=>M(cs?'#434a4b':'#8d9395',.5),glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
 const clear=g=>{g.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.material.depthWrite=false;o.castShadow=false;o.receiveShadow=false}});return g};
 const sign=(w,h,px,draw)=>clear(k.screen(m(w),m(h),px,(c,a,b)=>{c.clearRect(0,0,a,b);draw(c,a/w,a,b)}));
 const et=(c,x,y,s,frame)=>{const R=(u,v,b,d,f)=>{c.fillStyle=f;c.fillRect(x+s*u,y+s*v,s*b,s*d)};R(0,0,1,1,'#0a0a0b');if(frame){c.strokeStyle=frame;c.lineWidth=s*.022;c.strokeRect(x+s*.05,y+s*.05,s*.9,s*.9)}R(.26,.2,.48,.6,'#f0541c');R(.2,.17,.3,.08,'#ffe11a');R(.12,.3,.3,.08,'#ffe11a');R(.2,.43,.3,.08,'#ffe11a');R(.56,.5,.3,.1,'#ffe11a');R(.66,.5,.1,.34,'#ffe11a')};
 const eartec=(w)=>sign(w,w*.27,768,(c,q,a,b)=>{et(c,0,0,b,'#fff');c.font=`italic 800 ${b*.61}px Arial,Helvetica,sans-serif`;c.textBaseline='middle';c.fillStyle='#f3e413';c.fillText('EAR',b*1.1,b*.54);const u=c.measureText('EAR').width;c.fillStyle='#f0661c';c.fillText('TEC',b*1.1+u,b*.54)});
 const evx=(w,sub=true)=>sign(w,w*.62,512,(c,q,a,b)=>{const h=sub?b*.62:b*.9;c.textBaseline='alphabetic';c.font=`italic 900 ${h*1.25}px Arial,Helvetica,sans-serif`;c.fillStyle='#f0501c';c.fillText('E',a*.1,h);c.fillStyle='#fff';c.fillText('V',a*.36,h);c.font=`italic 900 ${h*.8}px Arial,Helvetica,sans-serif`;c.fillText('x',a*.66,h);if(sub){c.font=`700 ${b*.2}px Arial,sans-serif`;c.textAlign='center';c.fillText('Full Duplex',a/2,b*.9)}});
 const phil=(r=1.6)=>{const g=new T.Group;g.add(H.cyl(r,.5,k.mat('#3c4043',{metalness:.7,roughness:.4})));for(const a of [0,Pi/2]){const b=k.box(m(r*1.3),m(r*.28),m(.1),bl);b.rotation.z=a;H.put(g,b,0,0,.5)}return g};
 const dense=(p,n=4)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];for(let j=0;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return o};
 const sm=(p,n=120)=>new T.CatmullRomCurve3(p.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal').getSpacedPoints(n).slice(0,n).map(q=>[q.x,q.y]);
 const slab=(p,w,mt,b)=>{const g=H.plate(H.ccw(p),w,mt,b);g.position.z=m(-w/2);return g};
 const mirR=r=>[...r,...r.slice().reverse().filter(([x])=>Math.abs(x)>.05).map(([x,y])=>[-x,y])];
 const dn='volume';
 const keys=(F,z,py,vy,gap,r,o={})=>{const btn=(pid,x,y,r,up,zz)=>{const g=H.group(F,x,y,zz);g.add(H.ring(r+.5,r,.35,bl));g.add(H.lathe([[0,1.5],[r*.7,1.45],[r*.93,1.1],[r,.2],[r,0]].reverse(),key(),36));if(up!=null){const s=up?1:-1;H.put(g,H.plate(H.ccw([[-2.2,-1.7*s],[2.2,-1.7*s],[0,2.1*s]]),.12,W,.02),0,0,1.48)}k.part(pid,g,{press:.04,zoom:5,n:[0,0,1]});return g};
  const pw=btn('power',o.px||0,py,2.8,null,z(0,py));for(const [c,ex] of cs?[['#2b7bff','led']]:[['#27d84c','led'],['#ff2a22','red']]){const l=H.lathe([[0,1.62],[1.9,1.55],[2.65,1.1],[2.8,.3]].reverse(),glow(c),30);H.put(pw,l,0,0,ex=='red'?.06:0);k.extra(ex,l)}
  btn('voldn',(o.px||0)-gap,vy,r,false,z(gap,vy));btn('volup',(o.px||0)+gap,vy,r,true,z(gap,vy))};
 /* egg-shaped ear cushion; z = 0 is the cup side */
 const cush=(g,rx,ry,mt)=>{const n=72,egg=(a,b)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Pi,y=Math.sin(t);return [Math.cos(t)*a*(1+.05*y),y*b]}),q=H.group(g,0,0,0),e=(x,y)=>egg(rx+x,ry+y);
  const pl=p16?.8:0;/* folds in the PRO16 cushion */
  const R=[[0,-2,-2],[-2,0,0],[-5,.8,.8],[-9,1,1],[-14,0,0],[-18,-3,-3],[-20.4,-7,-7],[-20.8,-11,-11],[-19.6,-14.5,-14.5],[-16,-17,-17],[-10,-17.6,-17.6]].map(([z,a,b],j)=>[z,e(a,b).map(([x,y],i)=>{const w=j>1&&j<7&&i%3==0?1-pl*.028:1;return [x*w,y*w]})]).reverse();
  q.add(H.loft(R,mt||pad(),{back:false})[0]);H.put(q,H.plate(egg(rx-17,ry-17),.5,foam(),.1),0,0,-10.6);if(!p16){for(let i=-4;i<=4;i++){q.add((()=>{const c=H.capsule(i*4,-Math.sqrt(Math.max(1,1-(i*4/(rx-18))**2))*(ry-20)*.8,i*4,Math.sqrt(Math.max(.05,1-(i*4/(rx-18))**2))*(ry-20)*.8,.35,.5,'#1a1f27');c.position.z=m(-11);return c})());if(Math.abs(i)<5)q.add((()=>{const c=H.capsule(-(rx-20)*.85*Math.sqrt(1-(i/5.2)**2),i*4.6,(rx-20)*.85*Math.sqrt(1-(i/5.2)**2),i*4.6,.35,.5,'#1a1f27');c.position.z=m(-11);return c})())}}
  k.part('pads',q,{zoom:14,n:[0,0,-1]})};
 const micHead=(M0)=>{const h=H.loft([[0,H.circ(4.2)],[1,H.circ(5.2)],[17,H.circ(6.6)],[19,H.circ(6.4)]],gray())[0];h.rotation.x=-Pi/2;M0.add(h);const f=H.lathe([[0,-1],[8,-1],[11,1],[12.6,6],[13.4,14],[13.6,26],[12.4,34],[8.5,39.5],[4,41.5],[0,42]],foam(),40);f.rotation.x=-Pi/2;f.position.y=m(17);M0.add(f);k.part('mic',M0,{zoom:9,n:[0,0,1]})};

 const bat=(w,h,d)=>{const g=new T.Group;g.add(H.box(w,h,d,1.2,M('#101214',.45),.35));H.put(g,sign(w*.8,h*.8,512,(c,q,a,b)=>{c.strokeStyle='#e8d21a';c.lineWidth=a*.012;c.strokeRect(a*.02,b*.02,a*.96,b*.96);const s=Math.min(a,b)*.84;c.save();et(c,(a-s)/2,(b-s)/2,s);c.restore()}),0,0,d+.05);return g};
 if(ev||p16){
  const CX=73,S=.131,cy=ev?72:74,X=x=>(x-447)*S,Y=y=>(510-y)*S;
  /* headband */
  const arc=(rx,ry,a0,a1,n=60)=>Array.from({length:n+1},(_,i)=>{const t=(a0+(a1-a0)*i/n)*Pi/180,c=Math.cos(t),s=Math.sin(t),e=.86;return [Math.sign(c)*rx*Math.abs(c)**e,cy+ry*Math.abs(s)**e]});
  const bw=ev?31:25,B=H.group(root);B.add(slab([...arc(81,79,0,180),...arc(76.5,74.5,0,180).reverse()],bw,gray(),1.6));
  if(ev)for(let i=0;i<4;i++){const a=26+i*32.6,s=slab([...arc(76.6,74.6,a,a+31,14),...arc(67.5,65.2,a+2.6,a+28.4,14).reverse()],27,foam(),2.2);B.add(s)}else B.add(slab([...arc(76.6,74.6,24,156),...arc(70.5,68.2,30,150).reverse()],19.5,foam(),2));k.part('band',B,{zoom:15,n:[0,1,0]});
  const outer=ev?sm([[0,45.4],[14,43.5],[26,36],[34.5,24],[39,8],[39.6,-6],[37,-20],[31,-32],[20,-42],[8,-45.6],[-8,-45.6],[-20,-42],[-31,-32],[-37,-20],[-39.6,-6],[-39,8],[-34.5,24],[-26,36],[-14,43.5]]):null;
  const mir=l=>mirR(l.map(([x,y])=>[X(x),Y(y)]));
  const cup=(G,which)=>{const face=H.group(G);let zf;
   if(ev){const P=H.ccw(outer),dome=(x,y)=>22.6-5.4*Math.min(1,Math.hypot(x/38,y/44))**3.2,sc=(q)=>[0,P.map(([x,y])=>[x*q,y*q,dome(x*q,y*q)])];zf=dome;
    face.add(H.loft([[0,H.inset(P,1)],[1,P],[12.5,P],[15.4,H.inset(P,.6)],...[.955,.92,.87,.8,.72,.62,.5,.38,.25,.12,.01].map(sc)],navy(),{front:false})[0]);
    /* seam of the face plate and the two shaded panels at the bottom */
    const on=(p,mt,a=.4,b=.22)=>H.sweep(p.map(([x,y])=>[x,y,dome(x,y)+.02,a,b]),[0,0,1],mt,6),L=M('#020303');
    face.add(on(H.curve(H.circ(1,0,0,40).map(([x,y])=>[x*22,y*25+4,0]).concat([[22,4,0]]),90),L,.3,.18));
    for(const s of [-1,1]){const a=H.curve([[37.5,-10.5,0],[28,-12.5,0],[20,-19,0],[14.5,-30,0],[12,-42,0]],24),b=H.curve([[37.6,-10.5,0],[36.6,-17,0],[33,-25.6,0],[27.6,-33.4,0],[20,-39.6,0],[12.2,-42.8,0]],24),v=[];for(let i=0;i<a.length-1;i++)for(let j=0;j<8;j++){const q=(i,j)=>{const t=j/8,x=a[i][0]*(1-t)+b[i][0]*t,y=a[i][1]*(1-t)+b[i][1]*t;return [s*x,y,dome(x,y)+.12]},Z=[q(i,j),q(i,j+1),q(i+1,j+1),q(i,j),q(i+1,j+1),q(i+1,j)];v.push(...(s>0?Z.slice().reverse():Z).flat())}const mt=M(cs?'#1d2122':td?'#3a3f45':'#24272b',.32);mt.side=T.DoubleSide;face.add(H.tris(v,mt))}
    for(const s of [-1,1]){const p=H.curve([[s*37.5,-10.5,0],[s*28,-12.5,0],[s*20,-19,0],[s*14.5,-30,0],[s*12,-42,0]],40);face.add(on(p,L,.35,.2))}
   }else{zf=()=>21.8;const O=dense(mir([[447,872],[380,858],[315,820],[262,760],[215,690],[178,620],[158,565],[150,512],[196,503],[205,430],[222,345],[250,290],[295,238],[350,200],[400,184],[447,179]]),3),P=H.ccw(O);
    const hw=y=>{const yy=510-y/S;return (yy<345?229:229-(yy-345)*(75/287))*S},top=P.map(([x,y])=>{const h=hw(y);return [Math.max(-h,Math.min(h,x*.985)),y*.985]});
    face.add(H.loft([[0,H.inset(P,1)],[1,P],[12,P],[13.5,H.inset(P,.5)],[21,top],[21.8,top.map(([x,y])=>[x*.97,y*.975])]],navy())[0]);
    /* dark rim that carries the cushion */
    const rim=Array.from({length:72},(_,i)=>{const t=i/72*2*Pi;return [Math.cos(t)*42.5,Math.sin(t)*50-2]});const r=H.loft([[-3,H.inset(rim,1)],[-2,rim],[.5,rim],[1.6,H.inset(rim,1.2)]],foam())[0];face.add(r)}
   k.part(which,face,{zoom:13,n:[0,0,1]});
   /* fork */
   const yt=(y,a,b,y1)=>a+(b-a)*Math.max(0,Math.min(1,(y1-y)/5)),Fk=H.group(G);
   if(ev){const N=[[0,64],[15.4,64],[15.9,56],[17.6,50],[21,44],[26.5,38.6],[32,31.4],[36.6,22],[39.6,10],[40.8,-3],[40.4,-10.5],[36,-11],[36,0],[34,12],[30,23.5],[23,33.5],[13,40.8],[0,43.4]],cu=(p,n)=>H.curve(p.map(([x,y])=>[x,y,0]),n).map(q=>[q[0],q[1]]),Nn=[[15.4,64],...cu(N.slice(2,11),40),...cu(N.slice(11),36)],Q=[...Nn,...Nn.slice().reverse().slice(1).map(([x,y])=>[-x,y])].filter((p,i,a)=>i==0||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.05),NP=H.ccw(Q);
    Fk.add(H.loft([[0,NP.map(([x,y])=>[x,y,yt(y,2,4,64)])],[0,NP.map(([x,y])=>[x,y,yt(y,11,15.5,64)+Math.max(0,3-Math.abs(y-40)*.12)])],[0,H.inset(NP,1.2).map(([x,y])=>[x,y,yt(y,13,18.2,64)+Math.max(0,3-Math.abs(y-40)*.12)])]],fk())[0]);
    if(!cs&&!td){const s=evx(15);H.put(Fk,s,.6,54,21.1);k.part('evx',s,{zoom:7,n:[0,0,1]})}
   }else{const NP=H.ccw(mir([[447,34],[355,34],[352,100],[338,150],[295,186],[250,218],[210,272],[186,320],[166,395],[154,450],[150,498],[156,503],[186,503],[194,440],[214,352],[238,292],[284,234],[340,196],[395,179],[447,174]]).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.05));
    Fk.add(H.loft([[0,NP.map(([x,y])=>[x,y,yt(y,1,1.5,62)])],[0,NP.map(([x,y])=>[x,y,yt(y,14,8,62)])],[0,H.inset(NP,1.3).map(([x,y])=>[x,y,yt(y,16,10,62)])]],gray())[0])}
   k.part('fork',Fk,{zoom:12,n:[0,0,1]});cush(G,ev?37.5:42.5,ev?43.5:50,null);return {face,zf}};
  /* control cup on the wearer's right: x = to the front, z = outwards */
  const C=H.frame(root,[-CX,0,0],[0,0,1],[0,1,0]),{zf}=cup(C,'cup'),F=H.group(C);
  if(ev){{const p=[[0,28],[5,26],[8,20],[13,17.5],[17,13],[15.5,7],[10,5.5]],l=H.curve([...p,...p.slice().reverse().map(([x,y])=>[-x,y]),p[0]].map(([x,y])=>[x,y,0]),90);F.add(H.sweep(l.map(q=>[q[0],q[1],zf(q[0],q[1])+.05,.35,.22]),[0,0,1],M('#020303'),6))}
   keys(F,zf,21.4,12.6,10,4.9);H.put(F,H.text('VOL',2.1,W,{w:600}),0,12.4,zf(0,12)+(cs||td?.4:.1));if(cs){const t=sign(38,7,768,(c,q,a,b)=>{c.fillStyle='#fff';c.textBaseline='middle';c.font=`800 ${b*.74}px Arial,Helvetica,sans-serif`;const u=c.measureText('digital').width;c.font=`italic 800 ${b*.74}px Arial,Helvetica,sans-serif`;const v=c.measureText('wireless').width,x=(a-u-v-b*.08)/2;c.fillText('wireless',x+u+b*.08,b*.5);c.font=`800 ${b*.74}px Arial,Helvetica,sans-serif`;c.fillText('digital',x,b*.5)});H.put(F,t,0,1.5,zf(10,2)+.35);k.part('text',t,{zoom:7,n:[0,0,1]});
    const g=H.group(F,0,-11.4,zf(6,12));g.add(H.box(12.6,11.8,.35,2,M('#2f3536'),.05));g.add(H.box(11,10.4,1.5,1.4,key(),.4));H.put(g,H.text('MIC',3.4,'#16191a',{w:700}),0,0,1.54);k.part('micbtn',g,{press:.04,zoom:5,n:[0,0,1]});for(const s of [-1,1])for(let i=0;i<8;i++)for(const e of [0,1.9])H.put(F,H.cyl(.35,.12,M('#5d6566')),s*(8.6+e*Math.max(0,1-i/6)),-16+i*1.35,zf(9,12)-.02)}
  else if(td){const t=sign(35,15,768,(c,q,a,b)=>{c.textBaseline='alphabetic';c.font=`italic 900 ${b*.36}px Arial,Helvetica,sans-serif`;c.fillStyle='#f5ee2a';c.fillText('TD',a*.015,b*.36);c.font=`italic 900 ${b*.8}px Arial,Helvetica,sans-serif`;c.fillStyle='#c6e61e';c.fillText('900',a*.2,b*.86)});H.put(F,t,0,-7,zf(12,8)+.35);k.part('label',t,{zoom:7,n:[0,0,1]})}
  else{const s=eartec(29);H.put(F,s,1.5,-3,zf(9,3)+.25);k.part('label',s,{zoom:7,n:[0,0,1]})}
  }else{{const p=[[447,290],[485,305],[500,345],[530,372],[565,385],[584,425],[570,475],[525,492]],l=H.curve([...p,...p.slice(0).reverse().map(([x,y])=>[894-x,y]),p[0]].map(([x,y])=>[X(x),Y(y),0]),90);F.add(H.sweep(l.map(q=>[q[0],q[1]-1,21.8,.35,.22]),[0,0,1],M('#020303'),6))}
   keys(F,zf,Y(345),Y(436),9,5);H.put(F,H.text('VOL',2,W,{w:600}),0,Y(434),21.85);
   const n=sign(15,5,512,(c,q,a,b)=>{c.fillStyle='#fff';c.textBaseline='alphabetic';let x=a*.04;for(const [t,z] of [['P',1],['RO',.78],['16',1]]){c.font=`800 ${b*.95*z}px Arial,Helvetica,sans-serif`;c.fillText(t,x,b*.85);x+=c.measureText(t).width}});H.put(F,n,0,Y(258),21.9);
   const s=eartec(27);H.put(F,s,.5,Y(542),21.9);k.part('label',s,{zoom:7,n:[0,0,1]});
   const cb=(c,ex)=>{const g=H.group(F,0,Y(822),21.8);g.add(H.box(11.5,4.6,.3,.9,bl,.05));g.add(H.box(10.4,3.5,1.1,.7,M(c,.4),.3));k.part(ex,g,{press:.03,zoom:5,n:[0,0,1]});return g};
   if(id=='p16x')cb('#d8140c','switch');else k.extra('mainset',cb('#e8d800','confbtn'))}
  /* microphone arm */
  const boom=(ang,ex,off)=>{const g=new T.Group;C.add(g);
   if(ev){g.position.set(0,m(-28),m(zf(0,28)-1.6));g.rotation.z=ang;const q=H.group(g),bk=()=>M('#0a0b0c',.45);q.add(H.lathe([[0,3.2],[5,3.1],[8,2.4],[9.4,1],[9.6,0]].reverse(),bk(),36));
    q.add(H.sweep([[0,-4,2.6,3.4,2.2],[0,-1,4,4.6,3.2],[0,5,5,4.9,3.6],[0,14,4.6,4.6,3.6],[0,26,3.4,4.1,3.6],[0,40,1.4,3.9,3.7],[0,50,-.4,3.8,3.7]],[1,0,0],bk(),20));k.part('boom',q,{zoom:12,n:[0,0,1]});
    q.add(H.goose([[0,48,-.1],[0,68,-3],[0,90,-7],[0,108,-11]],2.4,'#0b0d0e',k.mat('#17191b',{metalness:.4,roughness:.5}),44));micHead(H.frame(g,[0,106,-10.6],[1,0,0],[0,.978,-.21]))
   }else{g.position.set(0,m(Y(700)),m(20.5));g.rotation.z=ang;const a=[[792,30],[786,46],[776,58],[760,68],[740,74],[690,78],[620,78],[570,78],[500,79],[440,74],[395,56],[350,45],[300,50],[230,58],[170,50],[110,34],[80,26],[72,18]],U=v=>(700-v)*S,P2=a.map(([v,h],i)=>[0,U(v),4.5-(i>11?(i-11)*.5:0),h*S,Math.min(4.6,h*S*.62)]),q=H.group(g);
    q.add(H.sweep(P2,[1,0,0],gray(),24));q.add(H.cyl(8.5,2,navy()));const r=H.rr(12,43,5.6,0,U(600)+2);q.add(H.sweep([...r,r[0]].map(([x,y])=>[x,y,9.05,.3,.2]),[0,0,1],M('#17191b'),6));k.part('boom',q,{zoom:12,n:[0,0,1]});
    q.add(H.goose([[0,U(76),1.8],[0,U(76)+20,1.5],[0,U(76)+45,-1.5],[0,U(76)+76,-7]],2.3,'#0b0d0e',k.mat('#17191b',{metalness:.4,roughness:.5}),52));micHead(H.frame(g,[0,U(76)+74,-6.6],[1,0,0],[0,.985,-.17]))}
   k.extra(ex,g,off)};
  boom(-1.92,'up',true);boom(0,'up');
  /* size slides */
  const sl=H.group(root);for(const s of dbl?[-1,1]:[-1])sl.add(slab([[s*79.6,58],[s*80.6,76],[s*75.6,76],[s*74.6,58]],bw+.8,gray(),1));if(cs||td){for(const s of dbl?[-1,1]:[-1]){const w=H.frame(root,[s*81,86,0],[0,0,-s],[0,1,0]);w.rotation.z=0;for(const x of [-6.6,6.6]){const q=H.group(w,x,3.5,0);q.add(H.box(10,12,.5,.8,bl,.1));H.put(q,H.box(3,8,1,.6,M('#4b5054',.4),.2),0,-.5,.2)}sl.add(w);const c=H.sweep(H.curve([[s*77.5,66,-16],[s*79,69,-20.5],[s*79.5,60,-24],[s*77,50,-21],[s*74,46,-15]],40).map(p=>[...p,1.5,1.5]),[1,0,0],M('#0a0b0c'),10);sl.add(c)}
   if(cs){const L=H.frame(root,[-81.25,67.5,0],[0,0,1],[0,1,0]);H.put(L,sign(15.5,15.5,384,(c,q,a)=>et(c,0,0,a,'#fff')),0,0,.15);k.part('label',L,{zoom:7,n:[0,0,1]})}}
  k.part('slider',sl,{zoom:11,n:[-1,0,.3]});
  /* other side */
  const D=H.frame(root,[CX,0,0],[0,0,-1],[0,1,0]);
  const arrow=(g,z)=>{for(let i=0;i<4;i++)g.add((()=>{const c=H.capsule(-5.4,10.5-i*2.5,5.4,10.5-i*2.5,.45,.25,M('#1c2940'));c.position.z=m(z);return c})());for(const s of [-1,1]){const c=H.capsule(s*4.6,.6,0,-4.2,.35,.25,M('#1c2940'));c.position.z=m(z);g.add(c)}{const c=H.capsule(-4.6,.6,4.6,.6,.35,.25,M('#1c2940'));c.position.z=m(z);g.add(c)}};
  if(dbl){const r=cup(D,'cup2');
   if(cs||td){}else if(ev){const z=20.8,c=H.group(D,0,-7,0);H.put(c,H.box(29,41,3,1.6,M('#030404'),.3),0,0,z-2.2);const b=bat(27,39,2);H.put(c,b,0,0,z);k.part('battery',c,{zoom:8,n:[0,0,1]});k.extra('batt',c,true);
    const c2=H.group(D,0,-7,0);H.put(c2,H.box(29,41,3,1.6,'#000000',.3),0,0,z-2);const b2=bat(27,39,7);b2.rotation.x=.5;H.put(c2,b2,0,-3,z+12);k.part('battery',c2,{zoom:9,n:[0,0,1]});k.extra('batt',c2);
    const t=H.group(D,0,19,z-.6);t.add(H.box(15,12,2,2.4,navy(),.5));for(const y of [2,-.6,-3.2]){const l=H.capsule(-3.6,y,3.6,y,.35,.3,M('#040506'));l.position.z=m(2);t.add(l)}k.part('release',t,{press:.04,zoom:5,n:[0,0,1]})
   }else{const pts=[[-15.4,17.5],[15.4,17.5],[14.4,-28],[7,-34],[0,-35],[-7,-34],[-14.4,-28]],mk=()=>{const g=new T.Group;g.add(H.plate(H.ccw(pts),1.1,navy(),.35));arrow(g,1.1);H.put(g,sign(17,17,384,(c,q,a)=>et(c,0,0,a,'#fff')),0,-16.5,1.25);return g};
    const a=H.group(D,0,0,21.6);a.add(mk());k.part('door',a,{zoom:9,n:[0,0,1]});k.extra('batt',a,true);
    const w=H.group(D,0,0,21.4);w.add(H.plate(H.ccw(pts.map(([x,y])=>[x*.97,y*.98])),.5,'#000000',.1));const b=new T.Group;b.add(H.box(25,34,4,1,M('#101214',.45),.3));{const s=H.plate([[-1.2,-9],[1.2,-9],[1.2,4],[3.8,4],[0,10],[-3.8,4],[-1.2,4]],.06,'#e8d21a',0);H.put(b,s,0,0,4)}H.put(w,b,0,-3,.6);k.part('battery',b,{zoom:8,n:[0,0,1]});const d=mk();H.put(w,d,0,-37,2);k.part('door',d,{zoom:9,n:[0,0,1]});k.extra('batt',w);
    for(const [t,off] of id=='p16x'?[['REMOTE',null]]:[['REMOTE',true]]){const s=H.group(D,0,24.4,21.9);s.add(H.text(t,3.1,W,{w:800}));k.part('role',s,{zoom:6,n:[0,0,1]});if(off!=null)k.extra('mainset',s,off)}}
   const hb=H.group(D,0,58,-1.6);for(const x of [-6.8,6.8]){const s=phil(1.5);s.rotation.y=Pi;H.put(hb,s,x,4,-.2)}
  }else{
   const br=H.group(D,0,0,ev?-2:-1);br.add(H.plate(H.ccw(ev?[[-15,66],[15,66],[15.6,56],[20,45],[28,33],[31,20],[-31,20],[-28,33],[-20,45],[-15.6,56]]:[[-12.6,66],[12.6,66],[13.2,46],[17,37],[23,30],[-23,30],[-17,37],[-13.2,46]]),ev?8:6,ev?M('#0c0d0f'):navy(),1));B.add(slab([[81,74],[76.5,74],[74.5,62],[79.5,62]],bw,gray(),1.2));k.part('bracket',br,{zoom:11,n:[0,0,1]});
   {const s=H.frame(root,[CX+(ev?1.9:.9),0,0],[0,0,1],[0,1,0]);for(const x of [-9,9])H.put(s,phil(1.7),x,60,.1)}
   if(ev){const P=H.ccw(sm([[0,34],[14,31],[25,22],[31,8],[34,-8],[31,-20],[20,-23],[8,-18.5],[0,-17.5],[-8,-18.5],[-20,-23],[-31,-20],[-34,-8],[-31,8],[-25,22],[-14,31]])),q=H.group(D,0,2,0);
    q.add(H.loft([[-22,H.inset(P,8)],[-20.5,H.inset(P,4)],[-17,H.inset(P,1.2)],[-12,P],[0,H.inset(P,.6)]],M('#08090a',.45))[0]);k.part('offpad',q,{zoom:11,n:[0,0,-1]});
    const shl=()=>cs?navy():gray();const h=H.group(D,0,2,0),A=H.ccw(sm([[0,33],[13,32],[22,26],[27,12],[33,-8],[33.5,-19],[27,-24],[0,-25],[-27,-24],[-33.5,-19],[-33,-8],[-27,12],[-22,26],[-13,32]]));h.add(H.loft([[0,H.inset(A,.6)],[1.4,A],[9,A],[12,H.inset(A,1.4)],[13,H.inset(A,3.4)]],shl())[0]);for(const s of [-1,1])for(let i=0;i<5;i++)h.add((()=>{const c=H.capsule(s*(29-i*.9),-9+i*4.2,s*(33.4-i*1.6),-9+i*4.2,.6,1,shl());c.position.z=m(5);return c})());k.part('cell',h,{zoom:11,n:[0,0,1]});
    const lab=(g,w,z)=>{if(td)return;if(cs){H.put(g,sign(24,24,384,(c,q,a)=>et(c,0,0,a,'#fff')),0,-1,z);return}H.put(g,sign(19,19,384,(c,q,a)=>et(c,0,0,a,'#fff')),0,2,z);H.put(g,sign(24,5,512,(c,q,a,b)=>{c.font=`italic 800 ${b*.95}px Arial,sans-serif`;c.textBaseline='middle';c.fillStyle='#f3e413';c.fillText('EAR',a*.06,b*.55);const u=c.measureText('EAR').width;c.fillStyle='#f0661c';c.fillText('TEC',a*.06+u,b*.55)}),0,-13,z)},BP=H.ccw([[-17,17],[17,17],[21,-20],[-21,-20]]);
    const b=H.group(D,0,0,13);b.add(H.plate(BP,4,shl(),.8));lab(b,0,4.05);k.part('battery',b,{zoom:9,n:[0,0,1]});k.extra('batt',b,true);
    const b2=H.group(D,0,0,13);b2.add(H.plate(H.inset(BP,1),.3,'#000000',.05));const u=H.group(b2,0,-4,13);u.rotation.x=.5;u.add(H.plate(BP,7,shl(),.8));lab(u,0,7.05);k.part('battery',b2,{zoom:9,n:[0,0,1]});k.extra('batt',b2);
    const t=H.group(D,0,25,12.6);t.add(H.box(17,12,2.2,3,shl(),.6));if(cs){t.add(H.sweep([[-4.2,-1.8,2.25],[0,1.8,2.25],[4.2,-1.8,2.25],[-4.2,-1.8,2.25]].map(q=>[...q,.28,.2]),[0,0,1],M('#15181a'),6))}else for(const y of [2.4,-.4,-3.2]){const l=H.capsule(-4,y,4,y,.35,.3,M('#040506'));l.position.z=m(2.2);t.add(l)}k.part('release',t,{press:.04,zoom:5,n:[0,0,1]})
   }else{const P=H.rr(62,48,17),q=H.group(D,0,6,0);q.add(H.loft([[-9,H.inset(P,1.4)],[-8,P],[-2.6,P],[-1.6,H.inset(P,1)]].map(([z,p])=>[z,p]),M('#202224',.95))[0]);k.part('offpad',q,{zoom:11,n:[0,0,-1]});
    const h=H.group(D,0,6,-1.6);h.add(H.loft([[0,H.inset(P,1)],[1,P],[14,H.inset(P,.6)],[18,H.inset(P,2.4)],[19,H.inset(P,4.6)]],navy())[0]);k.part('cell',h,{zoom:11,n:[0,0,1]})}
  }
 }

 if(id=='xt'){
  const CX=76,skin=()=>M('#0e0f14',.42),shell=[[-44,-14],[-36,16],[-20,42],[8,50],[34,43],[42,26],[44,-4],[40,-36],[24,-46.5],[4,-49.5],[-22,-41],[-38,-28]].map(([x,y])=>[x,y]);
  const cupX=(G,which,flip)=>{const P=H.ccw(dense(shell.map(([x,y])=>[flip?-x:x,y]),6)),Q=H.ccw(sm(shell.map(([x,y])=>[flip?-x:x,y]),P.length)),mix=(q,s)=>P.map(([x,y],i)=>[x*s,y*s]),g=H.group(G);
   g.add(H.loft([[-1,H.inset(P,1.6)],[0,P],[5,P],[6,H.inset(P,1.1)],[17,H.inset(P,2)],[22,H.inset(P,4.2)],[25,mix(0,.8)],[26,mix(0,.72)]],skin())[0]);k.part(which,g,{zoom:14,n:[0,0,1]});
   const c=H.group(G),I=t=>P.map(([x,y])=>[x*(1-t)+0,y*(1-t)]),hole=(s)=>P.map((_,i)=>{const a=Math.atan2(P[i][1],P[i][0]);return [Math.cos(a)*15*s,Math.sin(a)*25*s]});
   c.add(H.loft([[-1,H.inset(P,2)],[-3,H.inset(P,1)],[-10,H.inset(P,1.2)],[-18,H.inset(P,4)],[-22,H.inset(P,9)],[-22.6,H.inset(P,13)],[-20,hole(1.15)],[-14,hole(1)],[-11,hole(1)]].reverse(),pad(),{back:false})[0]);H.put(c,H.plate(H.ccw(H.circ(1).map(([x,y])=>[x*15,y*25])),.4,foam(),.05),0,0,-12);for(let i=-3;i<=3;i++){const v=H.capsule(i*3.6,-19,i*3.6,19,.35,.4,'#1b1f26');v.position.z=m(-11.5);c.add(v)}for(let i=-5;i<=5;i++){const v=H.capsule(-11.5,i*3.8,11.5,i*3.8,.35,.4,'#1b1f26');v.position.z=m(-11.5);c.add(v)}k.part('pads',c,{zoom:14,n:[0,0,-1]});return g};
  const D=H.frame(root,[CX,0,0],[0,0,-1],[0,1,0]),C=H.frame(root,[-CX,0,0],[0,0,1],[0,1,0]);cupX(D,'cup',false);cupX(C,'cup2',true);
  const F=H.group(D,0,0,26);{const s=evx(21,false);H.put(F,s,12,14,.12);k.part('label',s,{zoom:7,n:[0,0,1]})}
  {const g=H.group(F,-15,-13.5,-.2);g.add(H.box(11.4,11.4,.5,2,bl,.1));g.add(H.box(8.8,8.8,2.2,1.6,M('#8f9696',.5),.45));H.put(g,H.text('MIC',2.7,'#15181a',{w:600}),0,0,2.24);k.part('micbtn',g,{press:.04,zoom:5,n:[0,0,1]})}
  {const pl=H.ccw(sm([[-19,-31],[-12,-24],[-4,-20.5],[5,-22],[12,-27.5],[17,-34],[12,-37.5],[0,-38.5],[-12,-36.5]],60));H.put(F,H.plate(pl,.5,M('#050506',.8),.2),0,0,-.1);keys(F,()=>.4,-25.2,-32,6.6,4.1,{px:-1})}
  const st=k.mat('#b3b8ba',{metalness:.85,roughness:.3}),bolt=(G,x,y)=>{const g=H.group(G,x,y,25.8);g.add(H.lathe([[0,1.2],[6.5,1],[8.5,0]].reverse(),skin(),30));H.put(g,H.cyl(4.4,1.2,st),0,0,1.1);H.put(g,H.cyl(3.6,2.6,st,{seg:6}),0,0,2.2);H.put(g,H.cyl(2.2,1.6,st),0,0,4.6);return g};
  /* neck band: from bolt to bolt behind the head */
  const N=H.group(root),pts=[[-CX-28.4,-13,-14],[-CX-28.8,-13,-34],[-CX-26,-12,-58],[-CX+2,-10,-88],[-38,-8,-104],[0,-8,-109],[38,-8,-104],[CX-2,-10,-88],[CX+26,-12,-58],[CX+28.8,-13,-34],[CX+28.4,-13,-14]];
  N.add(H.sweep(H.curve(pts,90).map(p=>[...p,7,.8]),[0,1,0],M('#0b0c0e',.6),14));for(const G of [D,C]){const s=G==D?1:-1;bolt(G,14*s,-13);N.add((()=>{const q=bolt(G,14*s,-13);G.remove(q);const w=H.group(G,14*s,-13,28.6);w.add(H.cyl(4.4,1.4,st));w.add((()=>{const c=H.cyl(3.4,3.4,st,{seg:6});return c})());return new T.Group})())}
  {const s=H.frame(root,[CX+29.75,-13,-29],[0,0,-1],[0,1,0]);H.put(s,sign(18,5,512,(c,q,a,b)=>{c.font=`800 ${b*.76}px Arial,sans-serif`;c.textBaseline='middle';c.fillStyle='#f3e413';c.fillText('EAR',a*.03,b*.55);const u=c.measureText('EAR').width;c.fillStyle='#e0483a';c.fillText('TEC',a*.03+u,b*.55)}),0,0,0)}
  k.part('neck',N,{zoom:18,n:[0,.3,-1]});
  /* fabric strap over the head */
  const S=H.group(root),sp=[[-CX-4,46,0],[-CX-3,62,0],[-66,92,0],[-42,116,0],[0,127,0],[42,116,0],[66,92,0],[CX+3,62,0],[CX+4,46,0]],cv=H.curve(sp,120);S.add(H.sweep(cv.map(p=>[...p,13,1.1]),[0,0,1],M('#14161c',.95),16));
  cv.forEach((p,i)=>{if(i%2||i<4||i>116)return;const a=cv[i-1],b=cv[i+1],t=Math.atan2(b[1]-a[1],b[0]-a[0]),r=k.box(m(.7),m(.35),m(24),M('#262a34',.95));r.position.set(m(p[0]-Math.sin(t)*1.1),m(p[1]+Math.cos(t)*1.1),0);r.rotation.z=t;S.add(r)});
  S.add(H.sweep(H.curve([[24,124.6,0],[36,120.8,0],[47,114.2,0]],20).map(p=>[...p,14,1.3]),[0,0,1],M('#101217',.95),16));k.part('strap',S,{zoom:18,n:[0,1,0]});
  /* microphone arm at the lower front of the control cup */
  const bm=H.group(D,-34,-30,14);bm.add(H.sweep([[6,6,0,5,4],[0,0,0,4.6,4],[-7,-8,-.5,3.8,3.4],[-12,-14,-1,3.2,3]],[0,0,1],skin(),18));bm.add(H.goose([[-11,-13,-1],[-20,-27,-3],[-36,-43,-8],[-58,-52,-15],[-78,-50,-22]],2.5,'#0b0d0e',k.mat('#17191b',{metalness:.4,roughness:.5}),64));k.part('boom',bm,{zoom:15,n:[0,0,1]});
  {const a=H.frame(bm,[-76,-50.2,-21.4],[0,0,1],[-.93,.16,-.32]);micHead(a)}
  /* battery compartment, seen only close up in the manual */
  const R=H.group(C,11,4,26);const box=()=>H.box(33,46,6,2,M('#0b0c0f',.5),.5);
  {const g=H.group(R);g.add(box());const d=H.group(g,0,0,6);d.add(H.box(30,43,2.2,1.6,M('#0e1013',.45),.5));for(const y of [15,12.6,10.2]){const l=H.capsule(-5,y,5,y,.4,.3,M('#2a2e33'));l.position.z=m(2.2);d.add(l)}k.part('door',d,{zoom:9,n:[0,0,1]});k.extra('batt',g,true)}
  {const g=H.group(R);g.add(box());H.put(g,H.box(29,40,.3,1,'#000000',.05),0,0,6);const b=bat(27,36,6);b.rotation.x=.35;H.put(g,b,0,-3,11);k.part('battery',b,{zoom:8,n:[0,0,1]});const h=H.group(g,0,22,7);h.rotation.x=-1.75;H.put(h,H.box(30,43,2.2,1.6,M('#0e1013',.45),.5),0,-21.5,0);k.part('door',h,{zoom:9,n:[0,0,1]});k.extra('batt',g)}
 }

 if(id=='cmod'){
  const f=H.face(root,'top',0,-19,0),L=69.85,hh=47.62,r=14,re=5,A=12,grey=()=>new T.MeshLambertMaterial({color:new T.Color('#20262f').convertSRGBToLinear()}),rub=()=>new T.MeshLambertMaterial({color:new T.Color('#141516').convertSRGBToLinear()}),top=x=>38-A*(x/L)**2,q=re-0;
  const wx=y=>{const a=Math.abs(y)-(hh-r);return a>0?L-r+Math.sqrt(Math.max(0,r*r-a*a)):L},dist=(x,y)=>{const a=Math.abs(x)-(L-r),b=Math.abs(y)-(hh-r);return a>0&&b>0?r-Math.hypot(a,b):Math.min(L-Math.abs(x),hh-Math.abs(y))},drop=(d,e=re)=>d>=e?0:e-Math.sqrt(Math.max(0,e*e-(e-Math.max(0,d))**2));
  const grid=(R,mt)=>{const v=[];for(let i=0;i<R.length-1;i++)for(let j=0;j<R[i].length-1;j++){const a=R[i][j],b=R[i][j+1],c=R[i+1][j],d=R[i+1][j+1];v.push(...a,...b,...d,...a,...d,...c)}return H.tris(v,mt)};
  const N=44,sn=(n)=>Array.from({length:n+1},(_,i)=>Math.sin(-Pi/2+Pi*i/n)),ys=sn(N).map(v=>v*hh*.9999),g=H.group(f);
  g.add(grid(ys.map(y=>sn(N).map(u=>{const x=u*wx(y);return [x,y,top(x)-drop(dist(x,y))]})),rub()));g.add(grid(ys.map(y=>sn(N).map(u=>{const x=u*wx(y);return [x,y,A-A*(x/L)**2+drop(dist(x,y),2)]})),rub()));
  {const e=H.rr(L*2*.9999,hh*2*.9999,r,0,0,12),d=[];e.forEach((a,i)=>{const b=e[(i+1)%e.length],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4);for(let j=0;j<n;j++)d.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});g.add(H.loft([[0,d.map(([x,y])=>[x,y,A-A*(x/L)**2+2])],[0,d.map(([x,y])=>[x,y,top(x)-re])]],rub(),{back:false,front:false})[0])}
  k.part('case',g,{zoom:16,n:[0,0,1]});
  /* skin that follows the curved case: list of [y, half width], o = height above the case */
  const path=(y0,dr0,y1,dr1,n=60)=>{/* from the front wall (drop dr0) over the top to the back wall */const p=[];for(let d=dr0;d>re;d-=2)p.push([-hh,d,0]);for(let i=0;i<=8;i++){const t=i/8*Pi/2;p.push([-hh+re-re*Math.cos(t),re-re*Math.sin(t),1-i/8*1])}return p};
  const skin=(rows,o,mt)=>grid(rows.map(([y,dz,h,ny])=>{const c=[],nn=ny||0,nz=Math.sqrt(1-nn*nn);c.push([-h-.3,y,top(-h)-dz-.4]);for(let j=0;j<=36;j++){const x=-h+2*h*j/36;c.push([x,y+nn*o,top(x)-dz+nz*o])}c.push([h+.3,y,top(h)-dz-.4]);return c}),mt);
  const edge=(s,dr,h)=>{const p=[];p.push([s*hh,dr+.1,h,0]);for(let d=dr;d>re+.01;d-=1.5)p.push([s*hh,d,h,s]);for(let i=0;i<=10;i++){const t=i/10*Pi/2;p.push([s*(hh-re+re*Math.cos(t)),re-re*Math.sin(t),h,s*Math.cos(t)])}return p};
  const gw=y=>{const a=y>0?20.7:17.5,b=Math.abs(y);return b<a?55.2-(b/a)**2*1.6:Math.max(46.3,53.6-(b-a)*2.4)};
  const c=H.group(f);c.add(skin([...edge(-1,20,46.3),...Array.from({length:81},(_,i)=>{const y=-hh+re+(2*hh-2*re)*i/80;return [y,0,gw(y),0]}),...edge(1,14,46.3).reverse()],.7,grey()));k.part('cover',c,{zoom:15,n:[0,0,1]});
  const d=H.group(f);d.add(skin([...edge(-1,19.6,21.6),[-hh+re+3,0,21.6,0],[-hh+re+4.8,0,21.4,0]],1.25,grey()));{const a=H.frame(d,[0,-hh-1.3,top(0)-14],[1,0,0],[0,0,1]);a.add((()=>{const t=new T.Group;for(const s of [-1,1])t.add(H.capsule(s*6,2.6,0,5.4,.35,.12,'#050607'));for(const y of [.6,-1.4])t.add(H.capsule(-4,y,4,y,.35,.12,'#050607'));return t})())}k.part('battery',d,{zoom:9,n:[0,-1,.3]});
  /* printing: one curved label sheet */
  const sheet=(x0,x1,y0,y1,px,draw,o=.85)=>{const w=x1-x0,h=y1-y0,cx=(x0+x1)/2,s=k.screen(m(w),m(h),px,draw),G=new T.PlaneGeometry(m(w),m(h),48,1),p=G.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,m(top(p.getX(i)/m(1)+cx)+o));p.needsUpdate=true;const M=s.isMesh?s:s.children.find(q=>q.isMesh);M.geometry=G;M.castShadow=false;M.material.transparent=true;return [s,cx,(y0+y1)/2]};
  const PX=x=>(x-1034.5)*.2692,PY=y=>(237-y)*.2692,rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  {const g=H.group(f),[s,x,y]=sheet(PX(838),PX(1094),PY(288),PY(178),1024,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#17191b';rr(c,2,2,w-4,h-4,14);c.fill();c.strokeStyle='#050607';c.lineWidth=3;c.stroke();const X0=w*.085,Y0=h*.17,S0=h*.5;c.fillStyle='#3a4653';c.fillRect(X0+S0,Y0,w*.915-X0-S0,S0);et(c,X0,Y0,S0,'#fff');const t=(s,x,y,z,col,f='800')=>{c.font=`${f} ${z}px Arial,Helvetica,sans-serif`;c.fillStyle=col;c.fillText(s,x,y);return c.measureText(s).width};c.textAlign='left';const e=t('EAR',X0+S0+w*.03,Y0+S0*.74,h*.33,'#f3e413','italic 800');t('TEC',X0+S0+w*.03+e,Y0+S0*.74,h*.33,'#f0661c','italic 800');let q=w*.44;const v=h*.86;q+=t('E',q,v,h*.11,'#f0501c','italic 900');q+=t('Vx',q,v,h*.1,'#fff','italic 900')+8;q+=t('HD',q,v,h*.12,'#f0501c')+10;t('FULL DUPLEX MODULE',q,v,h*.068,'#fff','700')});H.put(g,s,x,y,0);k.part('label',g,{zoom:9,n:[0,0,1]})}
  {const g=H.group(f),[s,x,y]=sheet(PX(1107),PX(1231),PY(289),PY(180),512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#17191b';c.strokeStyle='#050607';c.lineWidth=3;c.beginPath();c.moveTo(w-2,3);c.lineTo(h*.48,3);c.arc(h*.48,h/2,h/2-3,-Pi/2,Pi/2,true);c.lineTo(w-2,h-3);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.font='700 34px Arial,Helvetica,sans-serif';c.textAlign='center';c.fillText('CONFERENCE',w*.70,h*.905)});H.put(g,s,x,y,0);
   k.part('confarea',g,{zoom:7,n:[0,0,1]});
   const xl=PX(1198),l=H.group(f,xl,PY(214),top(xl)+.8);l.rotation.y=Math.atan(2*A*xl/L/L);l.add(H.lathe([[0,.7],[1.1,.5],[1.4,0]].reverse(),k.mat('#dfe6e6',{roughness:.3}),20));{const a=H.lathe([[0,.8],[1.15,.55],[1.45,0]].reverse(),new T.MeshBasicMaterial({color:'#ff2a1f',toneMapped:false}),20);l.add(a);k.extra('conf',a)}k.part('led',l,{zoom:4.6,n:[0,0,1]});
   const b=H.group(f,xl,PY(250),top(xl)+.7);b.rotation.y=l.rotation.y;b.add(H.ring(5.3,4.9,.4,bl));b.add(H.lathe([[0,1.5],[3.6,1.4],[4.5,.9],[4.8,0]].reverse(),new T.MeshLambertMaterial({color:new T.Color('#0e8a1c').convertSRGBToLinear()}),36));k.part('confbtn',b,{press:.04,zoom:5,n:[0,0,1]})}
  /* right end: symbols, openings; front corner: dial */
  {const x=62.5,g=H.group(f,x,2,top(x)+.45);g.rotation.y=Math.atan(2*A*x/L/L);const s=k.screen(m(9),m(34),512,(c,w,h)=>{c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.rotate(-Pi/2);c.scale(4,4);h/=4;c.strokeStyle=c.fillStyle='#fff';c.lineWidth=5;c.font='700 40px Arial,Helvetica,sans-serif';c.textAlign='center';const a=-h*.24;c.beginPath();c.arc(a,14,30,Pi,0);c.stroke();c.fillRect(a-38,8,16,34);c.fillRect(a+22,8,16,34);c.beginPath();c.moveTo(a-44,26);c.lineTo(a-74,26);c.lineTo(a-74,50);c.moveTo(a+44,26);c.lineTo(a+74,26);c.lineTo(a+74,50);c.stroke();const b=h*.2;c.fillText('LINK',b,-14);c.beginPath();c.moveTo(b-90,34);c.quadraticCurveTo(b-70,18,b-40,24);c.stroke();c.fillRect(b-40,10,46,28);c.fillRect(b+8,16,14,16);c.fillRect(b+25,16,14,16);c.fillRect(b+42,18,22,12);c.restore()});s.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.castShadow=false}});g.add(s)}
  const side=(s)=>H.frame(f,[s*(L+.05),0,13],[0,s,0],[0,0,1]);
  {const R=side(1);R.add(H.box(36,10.5,.3,2.4,'#030404',.1));H.put(R,H.box(34,8.6,.4,1.6,k.mat('#2a2d2f',{roughness:.6}),.1),0,0,.05);
   const a=H.group(R,-9,0,.45);a.add(H.box(15,8,.7,1.2,rub(),.25));for(const x of [-2.8,2.8])H.put(a,H.cyl(1.9,.12,'#000000'),x,0,.7);k.part('hsjack',a,{zoom:5,n:[0,0,1]});
   const b=H.group(R,9.5,0,.45);b.add(H.box(9,8,.7,2,rub(),.25));H.put(b,H.cyl(1.9,.12,'#000000'),0,0,.7);k.part('link',b,{zoom:5,n:[0,0,1]})}
  {const R=side(-1),g=H.group(R,8,0,0);g.add(H.box(38,10.5,.3,2.4,'#030404',.1));H.put(g,H.box(36,8.6,.4,1.4,k.mat('#26292b',{roughness:.6}),.1),0,0,.05);H.put(g,H.ring(2.2,1.5,.5,k.mat('#8a8f90',{metalness:.6,roughness:.4})),-1,1,.45);H.put(g,H.cyl(1.5,.1,'#000000'),-1,1,.45);H.put(g,H.box(5.6,9,1.2,2,rub(),.3),14,0,.3);k.part('charge',g,{zoom:6,n:[0,0,1]})}
  {const x=56,g=H.frame(f,[x-1.2,-hh+.55,top(x)-16],[1,.25,-.33],[.16,.12,.98]);const o=H.group(g);o.scale.set(1.75,1,1);o.add(H.ring(5.4,4.7,.8,rub()));o.add(H.cyl(4.9,.35,'#020303'));const w=H.group(g,0,-.6,-1.9);const c0=k.cyl(m(6.8),m(4.6),k.mat('#0c0f11',{roughness:.5}));c0.rotation.x=-Pi/2;c0.position.y=m(-2.3);c0.scale.set(1,.42,1);w.add(c0);for(let i=-7;i<=7;i++){const a=i*.17;H.put(w,k.box(m(.55),m(4.2),m(.7),k.mat('#23282b')),6.7*Math.sin(a),0,2.85*Math.cos(a)+.1)}k.part('dial',g,{zoom:6,n:[0,0,1]})}
  /* underside */
  const U=H.face(root,'bottom',0,-19+A,0);{const g=H.group(U,0,0,.7);g.add(H.box(38,56,.5,5,'#020303',.1));H.put(g,H.box(35,53,.3,4,k.mat('#8b8a80',{roughness:.6}),.1),0,0,.3);H.put(g,H.box(35,17,.2,.4,'#07080a',.05),0,2,.6);k.part('pocket',g,{zoom:10,n:[0,0,1]});
   [['prog1','1',-3.2],['prog2','2',5.8]].forEach(([p,t,y])=>{const b=H.group(U,-2,y,1.5);b.add(H.lathe([[0,1],[1.8,.9],[2.2,0]].reverse(),k.mat('#a5907a',{metalness:.5,roughness:.4}),24));k.part(p,b,{press:.03,zoom:5,n:[0,0,1]});H.put(U,H.text(t,2.6,W,{w:700}),-7.5,y,1.55);H.put(U,H.cyl(.9,.15,k.mat('#5a4a3c')),8,y,1.45)})}
  {const g=H.group(U,0,0,2.4),cl=H.ccw([[-21.5,32],[21.5,32],[21.5,11],[19,7],[18.6,-34],[-18.6,-34],[-19,7],[-21.5,11]]),mt=k.mat('#12191a',{roughness:.6});g.add(H.plate(cl,3.6,mt,.9));const ln=(p)=>g.add(H.sweep(H.curve(p.map(([x,y])=>[x,y,3.65]),40).map(q=>[...q,.35,.2]),[0,0,1],k.mat('#030404'),6));
   ln([[-12,31],[-12,22],[-7,16.5],[0,15],[7,16.5],[12,22],[12,31]]);for(const [a,b] of [[27,8],[23,6]]){const c=H.capsule(-b,a,b,a,.8,.5,mt);H.put(g,c,0,a,3.5)}for(const x of [-14.4,-4.9,4.9,14.4])g.add((()=>{const r0=H.rr(7.6,Math.abs(x)<9?42:60,1.4,x,Math.abs(x)<9?-11.5:-3);return H.sweep([...r0,r0[0]].map(([a,b])=>[a,b,3.65,.3,.2]),[0,0,1],k.mat('#030404'),6)})());k.part('clip',g,{zoom:10,n:[0,0,1]});k.extra('noclip',g,true)}
 }
 return root}
