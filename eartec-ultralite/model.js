/* Eartec UltraLITE HD headsets, The HUB and its interface module. 1 unit = 14 mm.
   Headset: front outline of the ear cup from the line drawing in the UltraLITE manual (5-13-21) p. 2, places of the buttons from the photo on the same page, the rest measured in Eartec's product photos. Eartec gives no size, so the scale is an estimate.
   The HUB: 5.5 x 3.75 x 1.5 inch (Markertek's data), places from the straight photo in the HUB manual (Rev 8-25-21) p. 2. Interface module: Eartec's photos, no size given. */
function buildEA(k,id){
 const g24=id.startsWith('u24');const slide=id=='u24n';if(g24)id='single';/* UltraLITE 2.4 GHz: same housing, other print (manual ET_UltraLITE_Inst_24G p. 2) */
 const H=HL(k,1/14),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null);
 const bl='#050607',body=()=>k.mat('#0f1214',{roughness:.5}),blue=()=>k.mat('#0c1b2b',{roughness:.42}),pad=()=>k.mat('#050607',{roughness:.38}),foam=()=>k.mat('#050506',{roughness:1}),key=()=>k.mat('#8d9797',{roughness:.55}),W='#e9edee';
 const phil=(r=1.6)=>{const g=new T.Group;g.add(H.cyl(r,.5,k.mat('#5b6062',{metalness:.8,roughness:.35})));for(const a of [0,Pi/2]){const b=k.box(m(r*1.3),m(r*.28),m(.1),bl);b.rotation.z=a;H.put(g,b,0,0,.5)}return g};
 const logo=(w,frame=true)=>k.screen(m(w),m(w),256,(c,a,h)=>{c.fillStyle='#000';c.fillRect(0,0,a,h);if(frame){c.strokeStyle='#fff';c.lineWidth=a*.02;c.strokeRect(a*.01,a*.01,a*.98,h*.98)}const R=(x,y,b,d,f)=>{c.fillStyle=f;c.fillRect(a*x,h*y,a*b,h*d)};R(.26,.2,.5,.56,'#f0451c');R(.2,.17,.3,.075,'#ffe11a');R(.1,.29,.3,.075,'#ffe11a');R(.2,.41,.3,.075,'#ffe11a');R(.58,.5,.32,.1,'#ffe11a');R(.69,.5,.1,.36,'#ffe11a')});
 const words=(f,parts,x,y,h,z=.06)=>{const g=H.group(f,x,y,z);k.put(g,k.screen(m(h*parts.w),m(h*1.5),h*60>200?1024:512,(c,a,b)=>{c.clearRect(0,0,a,b);c.textBaseline='middle';let X=0;for(const [t,col,st] of parts.t){c.fillStyle=col;c.font=`${st||'800'} ${b*.86}px Arial,Helvetica,sans-serif`;c.fillText(t,X,b*.54);X+=c.measureText(t).width}}),0,0,0);g.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.castShadow=false}});return g};

 if(id=='single'||id=='double'){
  const S=.131,X=x=>(x-447)*S,Y=y=>(510-y)*S,CX=73,mir=l=>[...l,...l.slice().reverse().filter(([x])=>x!=447).map(([x,y])=>[894-x,y])].map(([x,y])=>[X(x),Y(y)]);
  const dense=(p,n=4)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];for(let j=0;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return o};
  const cush=(g,z)=>{const n=64,egg=(a,b,c)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Pi,y=Math.sin(t);return [Math.cos(t)*a*(1+.09*y),y*b+c]}),q=H.group(g,0,-3,z);
   const R=[[0,40,49],[-2,42,51.5],[-4.5,42.6,52.2],[-6,41.6,51],[-7,42.4,52],[-12,41.6,51.2],[-16,38.4,48],[-18.5,33.5,43],[-19,29,38.5],[-18,25.5,35],[-15,23,32],[-9,22.2,31]].map(([a,b,c])=>[a,egg(b,c,0)]).reverse();
   const o=H.loft(R,pad(),{back:false})[0];q.add(o);H.put(q,H.plate(egg(22.6,31.4,0),.5,foam(),.1),0,0,-9.4);k.part('pads',q,{zoom:14,n:[0,0,-1]})};
  /* band */
  const cy=74,arc=(rx,ry,a0,a1,n=60)=>Array.from({length:n+1},(_,i)=>{const t=(a0+(a1-a0)*i/n)*Pi/180,c=Math.cos(t),s=Math.sin(t),e=.86;return [Math.sign(c)*rx*Math.abs(c)**e,cy+ry*Math.abs(s)**e]}),slab=(p,w,mt,b)=>{const g=H.plate(H.ccw(p),w,mt,b);g.position.z=m(-w/2);return g};
  const B=H.group(root);B.add(slab([...arc(81,79,0,180),...arc(76.5,74.5,0,180).reverse()],25,body(),1.2));for(const z of [-11.9,11.9]){const e=slab([...arc(80.4,78.4,3,177),...arc(75,73,3,177).reverse()],2.6,body(),.9);e.position.z+=m(z);B.add(e)}
  B.add(slab([...arc(76.6,74.6,24,156),...arc(70.5,68.2,30,150).reverse()],19.5,foam(),2));k.part('band',B,{zoom:15,n:[0,1,0]});
  /* control cup, wearer's right side: x = to the front, z = outwards */
  const C=H.frame(root,[-CX,0,0],[0,0,1],[0,1,0]),face=H.group(C);
  const O=dense(mir([[447,872],[380,858],[315,820],[262,760],[215,690],[178,620],[158,565],[150,512],[196,503],[205,430],[222,345],[250,290],[295,238],[350,200],[400,184],[447,179]]).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.05),3),P=H.ccw(O);
  const hw=y=>{const yy=510-y/S;return (yy<345?229:229-(yy-345)*(75/287))*S},top=P.map(([x,y])=>{const h=hw(y);return [Math.max(-h,Math.min(h,x*.985)),y*.985]});
  face.add(H.loft([[0,H.inset(P,1)],[1,P],[12,P],[13.5,H.inset(P,.5)],[21,top.map(([x,y])=>[x,y])],[21.8,top.map(([x,y])=>[x*.97,y*.975])]],body())[0]);k.part('cup',face,{zoom:13,n:[0,0,1]});
  const F=H.group(C,0,0,21.8);
  /* pocket line round the keys */
  {const p=[[447,290],[485,305],[500,345],[530,372],[565,385],[584,425],[570,475],[525,492]],l=H.curve([...p,...p.slice(0).reverse().map(([x,y])=>[894-x,y]),p[0]].map(([x,y])=>[X(x),Y(y),0]),90);F.add(H.sweep(l.map(q=>[...q,.35,.22]),[0,0,1],k.mat('#030404'),6))}
  const btn=(pid,x,y,r,up)=>{const g=H.group(F,X(x),Y(y),0);g.add(H.ring(r+.5,r,.35,bl));g.add(H.lathe([[0,1.5],[r*.7,1.45],[r*.93,1.1],[r,.2],[r,0]].reverse(),key(),36));if(up!=null){const s=up?1:-1;H.put(g,H.plate(H.ccw([[-2.3,-1.7*s],[2.3,-1.7*s],[0,2.3*s]]),.12,W,.02),0,0,1.48)}k.part(pid,g,{press:.04,zoom:5,n:[0,0,1]});return g};
  const pw=btn('power',447,337,2.9);{const l=H.cyl(1.7,.1,new T.MeshBasicMaterial({color:'#2b7bff',toneMapped:false}));H.put(pw,l,0,0,1.5);k.extra('led',l)}
  btn('voldn',379,430,5.2,false);btn('volup',516,430,5.2,true);H.put(F,H.text('VOL',2.1,W,{w:600}),0,Y(428),.05);
  words(F,{w:6.3,t:[['Ultra',W],['LITE','#c5e614','italic 800']]},1.2,Y(545),6);if(g24)H.put(F,H.text('by EARTEC',2,W,{w:700}),11.5,Y(586),.05);else H.put(F,H.text('HD',3.4,W,{w:800}),12.5,Y(592),.05);
  cush(C,0);
  /* fork with neck */
  const neck=mir([[447,34],[355,34],[352,100],[338,150],[295,186],[250,218],[210,272],[186,320],[166,395],[154,450],[150,498],[156,503],[186,503],[194,440],[214,352],[238,292],[284,234],[340,196],[395,179],[447,174]]).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.05),Y0=H.group(C),NP=H.ccw(neck),yt=(y,a,b)=>a+(b-a)*Math.max(0,Math.min(1,(y-34)/20));
  Y0.add(H.loft([[0,NP.map(([x,y])=>[x,y,yt(y,1,1.5)])],[0,NP.map(([x,y])=>[x,y,yt(y,14,8)])],[0,H.inset(NP,1.3).map(([x,y])=>[x,y,yt(y,16,10)])]],blue())[0]);k.part('fork',Y0,{zoom:12,n:[0,0,1]});
  const sl=H.group(root);for(const s of id=='double'||id=='single'?[-1]:[])sl.add(slab([[s*79.6,60],[s*80.6,76],[s*75.6,76],[s*74.6,60]],26,body(),1));k.part('slider',sl,{zoom:11,n:[-1,0,.3]});
  /* boom: pivot low on the cup */
  const boom=(ang,ex,off)=>{const g=new T.Group;C.add(g);g.position.set(0,m(Y(700)),m(20.5));g.rotation.z=ang;const a=[[792,30],[786,46],[776,58],[760,68],[740,74],[690,78],[620,78],[570,78],[500,79],[440,74],[395,56],[350,45],[300,50],[230,58],[170,50],[110,34],[80,26],[72,18]],U=v=>(700-v)*S,P2=a.map(([v,h],i)=>[0,U(v),4.5-(i>11?(i-11)*.5:0),h*S,Math.min(4.6,h*S*.62)]);
   const q=H.group(g);q.add(H.sweep(P2,[1,0,0],body(),24));q.add(H.cyl(8.5,2,body()));k.part('boom',q,{zoom:12,n:[0,0,1]});
   const G=H.goose([[0,U(76),1.8],[0,U(76)+20,1.5],[0,U(76)+45,-1.5],[0,U(76)+76,-7]],2.3,'#0b0d0e',k.mat('#17191b',{metalness:.4,roughness:.5}),52);q.add(G);
   const M=H.frame(g,[0,U(76)+74,-6.6],[1,0,0],[0,.985,-.17]);const h=H.loft([[0,H.circ(4.8)],[1,H.circ(5.4)],[17,H.circ(6.8)],[19,H.circ(6.6)]],body())[0];h.rotation.x=-Pi/2;M.add(h);
   const f=H.lathe([[0,-1],[8,-1],[11,1],[12.6,6],[13.4,14],[13.6,26],[12.4,34],[8.5,39.5],[4,41.5],[0,42]],foam(),40);f.rotation.x=-Pi/2;f.position.y=m(17);M.add(f);k.part('mic',M,{zoom:9,n:[0,0,1]});k.extra(ex,g,off);return g};
  boom(-1.92,'up',true);boom(0,'up');
  /* other side */
  const D=H.frame(root,[CX,0,0],[0,0,-1],[0,1,0]),dbl=id=='double',zb=dbl?7:-12,br=H.group(D,0,0,dbl?1:-1);
  if(dbl){const E=Array.from({length:60},(_,i)=>{const t=i/60*2*Pi,y=Math.sin(t);return [Math.cos(t)*39*(1+.09*y),y*47-3]});face.parent;const sh=H.group(D);sh.add(H.loft([[0,H.inset(E,.8)],[1,E],[5,E],[8,H.inset(E,4)]],body())[0]);k.part('cup2',sh,{zoom:13,n:[0,0,1]});cush(D,0)}
  br.add(H.plate(H.ccw(dbl?[[-13,75],[13,75],[13,62],[15,54],[19,40],[-19,40],[-15,54],[-13,62]]:[[-12.6,46],[12.6,46],[13.4,40],[18,33],[21,27],[-21,27],[-18,33],[-13.4,40]]),7,dbl?blue():body(),1));if(!dbl)B.add(slab([[81,76],[76.5,76],[74.5,45],[79.5,45]],25,body(),1.2));
  {const s=H.frame(root,[CX-(dbl?-1:1)+(dbl?0:0),0,0],[0,0,1],[0,1,0]);for(const x of [-6.5,6.5])H.put(s,phil(1.7),x,dbl?66:41,.1)}k.part('bracket',br,{zoom:10,n:[0,0,1]});
  const w2=36.5,h2=dbl?31:26.5,oc=dbl?-4:3,hs=Array.from({length:57},(_,i)=>{const t=(-Pi/2+Pi*i/56);return [Math.cos(t)*17+w2-17,Math.sin(t)*h2]}),full=H.ccw([...hs,...hs.map(([x,y])=>[-x,-y])]),xs=17,left=[],right=[];
  for(const p of full)(p[0]<=xs?left:right).push(p);
  const h0=H.group(D,0,oc,zb),bodyP=H.ccw([...left.filter(p=>p[0]<xs-.1),[xs,h2],[xs,-h2]].sort((a,b)=>Math.atan2(a[1],a[0]+8)-Math.atan2(b[1],b[0]+8)));
  if(slide){/* second version of the battery door: slides to the right (photo in the 24G manual p. 2) */
   h0.add(H.loft([[0,H.inset(full,.6)],[1,full],[15,full],[18,H.inset(full,.8)],[19,H.inset(full,2.6)]],body())[0]);k.part('cell',h0,{zoom:11,n:[0,0,1]});
   const dr=()=>{const g=new T.Group;g.add(H.box(55,41,1,2,body(),.4));H.put(g,logo(22),-4.5,-1.6,1.05);const t=H.text('MAIN',3.6,W,{w:700});H.put(g,t,-4.5,13.4,1.05);k.extra('mainset',t);const L=(a,b,c,d)=>{const q=H.capsule(a,b,c,d,.35,.3,'#5b6569');q.position.z=m(1);g.add(q)};for(const x of [11.5,14,16.5])L(x,-7,x,4);L(19,-7,19,4);L(19,4,24.5,-1.5);L(24.5,-1.5,19,-7);return g};
   {const g=H.group(h0,1,0,18.7);g.add(dr());k.part('door',g,{zoom:9,n:[0,0,1]});k.extra('batt',g,true)}
   {const g=H.group(h0,1,0,18.7);g.add(H.box(52,38,.4,1.5,'#000000',.05));const b=H.group(g,-2,0,.3);b.add(H.box(44,33,1.2,1.4,k.mat('#141c22',{roughness:.5}),.4));k.part('battery',b,{zoom:9,n:[0,0,1]});const d=H.group(g,46,0,1.4);d.add(dr());k.part('door',d,{zoom:9,n:[0,0,1]});k.extra('batt',g)}
  }else{
  h0.add(H.loft([[0,H.inset(bodyP,.6)],[1,bodyP],[15,bodyP],[18,H.inset(bodyP,.8)],[19,H.inset(bodyP,2.6)]],body())[0]);
  {const L=H.group(h0,-4.5,-2.5,19.05);L.add(logo(29));k.part('label',L,{zoom:8,n:[0,0,1]});const t=H.group(h0,-4.5,17,19.1);t.add(H.text('BASE SET',3.6,W,{w:800}));k.part('main',t,{zoom:6,n:[0,0,1]});k.extra('mainset',t)}
  k.part('cell',h0,{zoom:11,n:[0,0,1]});
  /* blue battery door and battery */
  const door=()=>{const g=new T.Group,p=H.ccw([[0,h2-1],[0,-h2+1],...hs.filter(q=>q[0]>xs+.6).map(([x,y])=>[x-xs,y])]);g.add(H.loft([[0,H.inset(p,.6)],[1,p],[14,p],[17.5,H.inset(p,1.4)],[18.4,H.inset(p,4)]],blue())[0]);return g};
  {const c=H.group(h0,xs+.3,0,0),d=door();c.add(d);k.part('door',c,{zoom:9,n:[1,0,.6]});k.extra('batt',c,true);
   const o=H.group(h0,xs+.3,h2-1,0),d2=door();d2.position.y=m(-h2+1);o.add(d2);o.rotation.z=.95;k.part('door',o,{zoom:9,n:[1,0,.6]});k.extra('batt',o);
   const b=H.group(h0,xs+4,-h2*.1,5);b.rotation.z=.5;H.put(b,H.box(34,45,5.6,1.4,k.mat('#141c22',{roughness:.5}),.4),9,-6,0);H.put(b,H.box(34,3.2,5.8,.8,k.mat('#6d7a82',{roughness:.5}),.3),9,-30,0);{const t=words(b,{w:5.2,t:[['EARTEC',W]]},13,-4,5.6,5.75);t.rotation.z=-Pi/2}{const t=H.text('800-399-5994',2.4,W,{w:700});t.rotation.z=-Pi/2;H.put(b,t,-1,-11,5.75)}k.part('battery',b,{zoom:9,n:[0,0,1]});k.extra('batt',b)}
  }
  /* underside: switch of the MAIN and release button */
  const U0=H.frame(h0,[0,-h2,9],[1,0,0],[0,0,1]);{const g=H.group(U0,-10,0,0);g.add(H.box(7,3.4,.3,.6,'#000000',.05));H.put(g,H.box(3,2.2,1.4,.3,k.mat('#1c2022'),.15),-1.4,0,.2);for(const [t,x] of [['ON',-3.2],['OFF',2.6]])H.put(g,H.text(t,2,W,{w:700}),x,3.4,.1);k.part('mainsw',g,{zoom:4.6,n:[0,0,1]});k.extra('mainset',g)}
  if(!slide){const g=H.group(U0,11.5,0,0);g.add(H.lathe([[0,1.1],[1.6,.9],[2.3,0]].reverse(),body(),24));k.part('release',g,{zoom:4.6,n:[0,0,1]})}
  if(!dbl){const p=H.group(D,0,oc,zb);const f=H.rr(68,49,20);p.add(H.loft([[-6,H.inset(full,3.4)],[-4.6,H.inset(full,2)],[0,H.inset(full,1.8)]],foam())[0]);k.part('offpad',p,{zoom:11,n:[0,0,-1]})}
 }

 if(id=='hub'){
  const f=H.face(root,'top',0,-19,0),L=69.85,hh=47.62,r=14,re=5,A=12,grey=()=>k.mat('#1b1f22',{roughness:.42,metalness:.15}),rub=()=>k.mat('#0b1a27',{roughness:.7}),top=x=>38-A*(x/L)**2,q=re-0;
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
  {const g=H.group(f),[s,x,y]=sheet(PX(838),PX(1094),PY(288),PY(178),1024,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#4a5058';rr(c,2,2,w-4,h-4,14);c.fill();c.strokeStyle='#272b30';c.lineWidth=3;c.stroke();const t=(s,x,y,z,col,f='800',al='left')=>{c.font=`${f} ${z}px Arial,Helvetica,sans-serif`;c.fillStyle=col;c.textAlign=al;c.fillText(s,x,y);return c.measureText(s).width};const e=t('EAR',44,78,56,'#f3e413');t('TEC',44+e,78,56,'#f08a24');const b=t('HUB',w-54,338,104,'#f3e413','italic 800','right');t('The',w-60-b,338,100,'#fff','800','right');t('MINI BASE STATION',w-60,392,34,'#fff','600','right')});H.put(g,s,x,y,0);k.part('label',g,{zoom:9,n:[0,0,1]})}
  {const g=H.group(f),[s,x,y]=sheet(PX(1107),PX(1231),PY(289),PY(180),512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#454b50';c.strokeStyle='#23272a';c.lineWidth=3;c.beginPath();c.moveTo(w-2,3);c.lineTo(h*.48,3);c.arc(h*.48,h/2,h/2-3,-Pi/2,Pi/2,true);c.lineTo(w-2,h-3);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.font='700 34px Arial,Helvetica,sans-serif';c.textAlign='center';c.fillText('CONFERENCE',w*.70,h*.905)});H.put(g,s,x,y,0);
   k.part('confarea',g,{zoom:7,n:[0,0,1]});
   const xl=PX(1198),l=H.group(f,xl,PY(214),top(xl)+.8);l.rotation.y=Math.atan(2*A*xl/L/L);l.add(H.lathe([[0,.7],[1.1,.5],[1.4,0]].reverse(),k.mat('#dfe6e6',{roughness:.3}),20));{const a=H.lathe([[0,.8],[1.15,.55],[1.45,0]].reverse(),new T.MeshBasicMaterial({color:'#ff2a1f',toneMapped:false}),20);l.add(a);k.extra('conf',a)}k.part('led',l,{zoom:4.6,n:[0,0,1]});
   const b=H.group(f,xl,PY(250),top(xl)+.7);b.rotation.y=l.rotation.y;b.add(H.ring(5.3,4.9,.4,bl));b.add(H.lathe([[0,1.5],[3.6,1.4],[4.5,.9],[4.8,0]].reverse(),k.mat('#0a7a26',{roughness:.45}),36));k.part('confbtn',b,{press:.04,zoom:5,n:[0,0,1]})}
  /* right end: symbols, openings; front corner: dial */
  {const x=62.5,g=H.group(f,x,2,top(x)+.45);g.rotation.y=Math.atan(2*A*x/L/L);const s=k.screen(m(9),m(34),512,(c,w,h)=>{c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.rotate(-Pi/2);c.scale(4,4);h/=4;c.strokeStyle=c.fillStyle='#fff';c.lineWidth=5;c.font='700 40px Arial,Helvetica,sans-serif';c.textAlign='center';const a=-h*.24;c.beginPath();c.arc(a,14,30,Pi,0);c.stroke();c.fillRect(a-38,8,16,34);c.fillRect(a+22,8,16,34);c.beginPath();c.moveTo(a-44,26);c.lineTo(a-74,26);c.lineTo(a-74,50);c.moveTo(a+44,26);c.lineTo(a+74,26);c.lineTo(a+74,50);c.stroke();const b=h*.2;c.fillText('LINK',b,-14);c.beginPath();c.moveTo(b-90,34);c.quadraticCurveTo(b-70,18,b-40,24);c.stroke();c.fillRect(b-40,10,46,28);c.fillRect(b+8,16,14,16);c.fillRect(b+25,16,14,16);c.fillRect(b+42,18,22,12);c.restore()});s.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.castShadow=false}});g.add(s)}
  const side=(s)=>H.frame(f,[s*(L+.05),0,13],[0,s,0],[0,0,1]);
  {const R=side(1);R.add(H.box(36,10.5,.3,2.4,'#030404',.1));H.put(R,H.box(34,8.6,.4,1.6,k.mat('#6e7475',{roughness:.6}),.1),0,0,.05);
   const a=H.group(R,-9,0,.45);a.add(H.box(15,8,.7,1.2,rub(),.25));for(const x of [-2.8,2.8])H.put(a,H.cyl(1.9,.12,'#000000'),x,0,.7);k.part('hsjack',a,{zoom:5,n:[0,0,1]});
   const b=H.group(R,9.5,0,.45);b.add(H.box(9,8,.7,2,rub(),.25));H.put(b,H.cyl(1.9,.12,'#000000'),0,0,.7);k.part('link',b,{zoom:5,n:[0,0,1]})}
  {const R=side(-1),g=H.group(R,8,0,0);g.add(H.box(38,10.5,.3,2.4,'#030404',.1));H.put(g,H.box(36,8.6,.4,1.4,k.mat('#55595a',{roughness:.6}),.1),0,0,.05);H.put(g,H.ring(2.2,1.5,.5,k.mat('#8a8f90',{metalness:.6,roughness:.4})),-1,1,.45);H.put(g,H.cyl(1.5,.1,'#000000'),-1,1,.45);H.put(g,H.box(5.6,9,1.2,2,rub(),.3),14,0,.3);k.part('charge',g,{zoom:6,n:[0,0,1]})}
  {const x=56,g=H.frame(f,[x-1.2,-hh+.55,top(x)-16],[1,.25,-.33],[.16,.12,.98]);const o=H.group(g);o.scale.set(1.75,1,1);o.add(H.ring(5.4,4.7,.8,rub()));o.add(H.cyl(4.9,.35,'#020303'));const w=H.group(g,0,-.6,-1.9);const c0=k.cyl(m(6.8),m(4.6),k.mat('#0c0f11',{roughness:.5}));c0.rotation.x=-Pi/2;c0.position.y=m(-2.3);c0.scale.set(1,.42,1);w.add(c0);for(let i=-7;i<=7;i++){const a=i*.17;H.put(w,k.box(m(.55),m(4.2),m(.7),k.mat('#23282b')),6.7*Math.sin(a),0,2.85*Math.cos(a)+.1)}k.part('dial',g,{zoom:6,n:[0,0,1]})}
  /* underside */
  const U=H.face(root,'bottom',0,-19+A,0);{const g=H.group(U,0,0,.7);g.add(H.box(38,56,.5,5,'#020303',.1));H.put(g,H.box(35,53,.3,4,k.mat('#8b8a80',{roughness:.6}),.1),0,0,.3);H.put(g,H.box(35,17,.2,.4,'#07080a',.05),0,2,.6);k.part('pocket',g,{zoom:10,n:[0,0,1]});
   [['prog1','1',-3.2],['prog2','2',5.8]].forEach(([p,t,y])=>{const b=H.group(U,-2,y,1.5);b.add(H.lathe([[0,1],[1.8,.9],[2.2,0]].reverse(),k.mat('#a5907a',{metalness:.5,roughness:.4}),24));k.part(p,b,{press:.03,zoom:5,n:[0,0,1]});H.put(U,H.text(t,2.6,W,{w:700}),-7.5,y,1.55);H.put(U,H.cyl(.9,.15,k.mat('#5a4a3c')),8,y,1.45)})}
  {const g=H.group(U,0,0,2.4),cl=H.ccw([[-21.5,32],[21.5,32],[21.5,11],[19,7],[18.6,-34],[-18.6,-34],[-19,7],[-21.5,11]]),mt=k.mat('#12191a',{roughness:.6});g.add(H.plate(cl,3.6,mt,.9));const ln=(p)=>g.add(H.sweep(H.curve(p.map(([x,y])=>[x,y,3.65]),40).map(q=>[...q,.35,.2]),[0,0,1],k.mat('#030404'),6));
   ln([[-12,31],[-12,22],[-7,16.5],[0,15],[7,16.5],[12,22],[12,31]]);for(const [a,b] of [[27,8],[23,6]]){const c=H.capsule(-b,a,b,a,.8,.5,mt);H.put(g,c,0,a,3.5)}for(const x of [-14.4,-4.9,4.9,14.4])g.add((()=>{const r0=H.rr(7.6,Math.abs(x)<9?42:60,1.4,x,Math.abs(x)<9?-11.5:-3);return H.sweep([...r0,r0[0]].map(([a,b])=>[a,b,3.65,.3,.2]),[0,0,1],k.mat('#030404'),6)})());k.part('clip',g,{zoom:10,n:[0,0,1]});k.extra('noclip',g,true)}
 }

 if(id=='ifd'||id=='ifb'){
  const w=75,h=121,t=28,D=id=='ifd',f=H.group(root,0,0,t/2),cs=k.mat(D?'#1d2730':'#41494b',{roughness:.6}),o=H.rr(w,h,11,0,0,10);
  const g=H.group(root);g.add(H.loft([[-t/2,H.inset(o,3)],[-t/2+3,o],[t/2-4,o],[t/2-1.2,H.inset(o,1.4)],[t/2,H.inset(o,4)]],cs)[0]);if(D)for(const s of [-1,1])for(let i=0;i<22;i++){const b=H.capsule(0,-t/2+5,0,t/2-5,1,.9,cs);b.rotation.set(0,s*Pi/2,0);const q=H.frame(g,[s*(w/2-.4),33-i*4,0],[0,0,-s],[0,1,0]);q.add(H.box(t-9,1.8,1.1,.9,cs,.3))}k.part('case',g,{zoom:13,n:[0,0,1]});
  /* two cables */
  [[-12,'xlr'],[13.5,'hub2']].forEach(([x],i)=>{const c=H.group(root,x,h/2,0),b=H.group(c);const L=H.lathe([[5,0],[5,3],[4.2,3.4],[4.2,5],[4.6,5.4],[4.6,7],[3.8,7.4],[3.8,9],[4.2,9.4],[4.2,11],[3.2,11.4],[3,13],[0,13]],k.mat('#060707',{roughness:.6}),28);L.rotation.x=-Pi/2;b.add(L);b.add(H.sweep(H.curve([[0,12,0],[0,22,0],[-2.5,36,0],[-6.5,50,-2]],30).map(p=>[...p,1.9,1.9]),[0,0,1],k.mat('#060707',{roughness:.5}),14));k.part(i?'cable2':'cable1',c,{zoom:11,n:[0,0,1]})});
  if(D){H.put(f,H.box(58,102,.5,4,k.mat('#050607',{roughness:.8}),.2),0,1,0);const F=H.group(f,0,1,.52);H.put(F,H.text('Wireless Interface',2.8,W,{w:600}),0,41,.03);H.put(F,H.text('Volume',2.8,W,{w:600}),.5,12,.03);
   [[-14.3,'wired','Wired',-1.05],[14.3,'wireless','Wireless',-2.05]].forEach(([x,p,n,a])=>{const K=H.group(F,x,25,0);const s=k.screen(m(29),m(29),512,(c,w,h)=>{c.clearRect(0,0,w,h);c.translate(w/2,h/2);c.strokeStyle='#cfd4d5';c.lineWidth=w*.045;c.beginPath();c.arc(0,0,w*.335,Pi,0);c.stroke();c.fillStyle='#e6eaea';c.font=`600 ${w*.075}px Arial`;c.textAlign='center';c.textBaseline='middle';for(let i=0;i<15;i++){const t=(225-i*270/14)*Pi/180,X=Math.cos(t),Y=-Math.sin(t);if([0,4,9,14].includes(i))c.fillText(String(i+1),X*w*.455,Y*w*.455);else{c.beginPath();c.arc(X*w*.42,Y*w*.42,w*.011,0,7);c.fill()}}});s.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.castShadow=false}});H.put(K,s,0,0,.03);
     const kn=H.group(K);kn.rotation.z=(x<0?.95:-2.05);const q=[];for(let i=0;i<48;i++){const t=i/48*2*Pi,R=i%4<2?8.2:7.6;q.push([R*Math.cos(t),R*Math.sin(t)])}kn.add(H.cyl(8.9,2.4,'#070808'));H.put(kn,H.plate(q,9,k.mat('#0a0b0c',{roughness:.45}),.3),0,0,2);H.put(kn,H.cyl(6.4,1,k.mat('#0d0f10',{roughness:.35})),0,0,11);H.put(kn,k.box(m(1),m(4.4),m(.25),'#cfd4d5'),0,5.2,12.1);k.part(p,kn,{zoom:5.5,n:[0,0,1]});H.put(F,H.text(n,2.8,W,{w:600}),x,8.6,.03)});
   const L=H.group(F,0,-23,0);L.add(H.box(46,11.6,.2,.4,'#0b0807',.03));H.put(L,logo(11),-17.4,0,.25);const e=words(L,{w:5.9,t:[['EAR','#f3e413','italic 800'],['TEC','#f0591c','italic 800']]},9,0,6.3,.25);k.part('label',L,{zoom:7,n:[0,0,1]});H.put(F,H.text('eartec.com',2.6,W,{w:500}),0,-33,.03)}
  else{const q=H.ccw([[-23,52],[23,52],[29,-44],[27,-49],[-27,-49],[-29,-44]]);f.add(H.plate(q,.5,k.mat('#101213',{roughness:.6}),.15));const F=H.group(f,0,0,.55);
   [[-15.5,40,'wlup','#7a0e0c'],[-15.5,24,'wldn','#c3c8b4'],[15,40,'wup','#7a0e0c'],[16,25,'wdn','#c3c8b4']].forEach(([x,y,p,c])=>{const g=H.group(F,x,y,0);g.add(H.cyl(5,3,'#070808'));H.put(g,H.lathe([[0,2.4],[3,2.2],[3.8,1.4],[3.9,0]].reverse(),k.mat(c,{roughness:.5}),28),0,0,3);k.part(p,g,{press:.05,zoom:5,n:[0,0,1]})});
   const L=H.group(F,0,-1,0);L.add(H.plate(H.ccw([[-23.4,16],[23.4,16],[25,-16],[-25,-16]]),.2,'#020202',.03));H.put(L,logo(15),0,5.5,.25);words(L,{w:5.9,t:[['EAR','#f3e413','italic 800'],['TEC','#f0591c','italic 800']]},5.2,-9.6,8.4,.25);k.part('label',L,{zoom:8,n:[0,0,1]})}
 }
 return root}
