/* Insta360 Pro 2, 3D model. Scale: 0.045 unit per mm.
   Official size: sphere of 143 mm. Everything else is measured from the maker's straight-on drawings of the front, back, both sides, top and bottom
   (manual, pages 12 and 13); the open battery hatch and the antennas come from its angled drawings (pages 6, 17 and 21).
   Inside: mm from the middle of the sphere, x to the right seen from the front, y up, +z is the side with the display and the buttons. */
const P2={door:{open:'Open the battery hatch',close:'Close the battery hatch',set(){}}};
P2.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,R=71.5,root=k.group(null,0,1,0);root.scale.setScalar(.045);const all=k.group(root,0,0,0);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.25,side:T.DoubleSide,shadowSide:T.DoubleSide,envMapIntensity:.6,...o});m.color.convertSRGBToLinear();return m};
 const SHELL=mk('#2c2d30'),BAND=mk('#232427',{roughness:.4}),FLOOR=mk('#1f2023',{roughness:.85,metalness:.05,envMapIntensity:.4}),SMOOTH=mk('#26272a',{roughness:.42}),METAL=mk('#8d9094',{roughness:.35,metalness:.85}),GOLD=mk('#b08a45',{roughness:.35,metalness:.8}),GLASS=mk('#060708',{roughness:.1,metalness:.1}),LINE='#0d0d0f',HOLE='#050506',INK='#b9bcc0';
 const rb=(w,h,d,r,m,b=.15)=>k.rbox(w,h,d,r,m,b),lathe=(p,m,n=72)=>k.mesh((()=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);l.rotateX(PI/2);return l})(),m);
 const line=(pts,r=.12,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(24,pts.length*2),r,5,!!closed),m);

 /* ---------- cutting: keep the part of a triangle list where f > 0; the edge is searched exactly ---------- */
 const clip=(tri,f)=>{const o=[],cut=(a,b)=>{let p=a,q=b;for(let i=0;i<14;i++){const m=p.map((v,j)=>(v+q[j])/2);f(m)>0?p=m:q=m}return p};
  for(const t of tri){const s=t.map(p=>f(p)>0),n=s.filter(Boolean).length;if(n==3)o.push(t);else if(n){const i=n==1?s.indexOf(true):s.indexOf(false),a=t[i],b=t[(i+1)%3],c=t[(i+2)%3],u=n==1?cut(a,b):cut(b,a),v=n==1?cut(a,c):cut(c,a);n==1?o.push([a,u,v]):o.push([u,b,c],[u,c,v])}}return o};
 const tris=g=>{const P=g.attributes.position,I=g.index.array,o=[],v=i=>[P.getX(i),P.getY(i),P.getZ(i)];for(let i=0;i<I.length;i+=3)o.push([v(I[i]),v(I[i+1]),v(I[i+2])]);return o};
 const solid=(tri,m,nor)=>{const g=new T.BufferGeometry,P=tri.flat();g.setAttribute('position',new T.Float32BufferAttribute(P.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(P.length*2).fill(0),2));if(nor)g.setAttribute('normal',new T.Float32BufferAttribute(P.flatMap(p=>{const n=nor(p),l=Math.hypot(...n)||1;return n.map(v=>v/l)}),3));else g.computeVertexNormals();return k.mesh(g,m)};
 const len=p=>Math.hypot(...p),lerp=(a,b,t)=>a+(b-a)*t;
 const tab=(L)=>y=>{if(y<=L[0][1])return L[0][0];for(let i=1;i<L.length;i++)if(y<=L[i][1])return lerp(L[i-1][0],L[i][0],(y-L[i-1][1])/(L[i][1]-L[i-1][1]));return L[L.length-1][0]};
 const rrsd=(x,y,cx,cy,w,h,r)=>{const a=Math.abs(x-cx)-w/2+r,b=Math.abs(y-cy)-h/2+r;return -(Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r)};

 /* ---------- body: sphere with four hollows, six flat lens seats and the battery hatch ---------- */
 const Y0=32.6,Y1=42.8;   /* start of the edge band, and the shelf of the hollows */
 const wo=tab([[38.5,32.6],[36,33.6],[34,35.5],[32.7,38],[32.2,40.5],[31.8,43],[31,45.5],[30.5,48],[30.2,50.5],[29.5,53],[28,58],[26.9,62],[25.6,66],[24,72]]);
 const IN=[[60,42.8],[46,42.8],[40,42.8],[37.4,43.1],[35.6,43.8],[34,44.8],[32.9,46.2],[31.9,48.2],[31.2,50.5],[30.5,53],[29.4,57.9],[28.2,62.9],[27.3,66],[25.9,71],[25.5,73]],wi=tab(IN.slice(2));
 const go=p=>Math.min(Math.abs(p[0])-wo(Math.abs(p[1])),Math.abs(p[1])-Y0),gi=p=>Math.min(Math.abs(p[0])-wi(Math.abs(p[1])),Math.abs(p[1])-Y1);
 const LENS=[30,90,150,210,270,330].map(a=>a*PI/180),axis=a=>[Math.sin(a),0,Math.cos(a)];
 const seat=p=>Math.min(...LENS.map(a=>{const n=axis(a),d=p[0]*n[0]+p[2]*n[2];return d<0?99:Math.sqrt(Math.max(0,p[0]**2+p[1]**2+p[2]**2-d*d))-19.6}));
 const HX=27,HY=74.2,HC=-3.2,hatch=p=>p[2]>0?-99:rrsd(p[0],p[1],0,HC,HX,HY,2);
 const ball=tris(new T.SphereGeometry(R,260,180));
 {let t=clip(ball,p=>-go(p));t=clip(t,seat);t=clip(t,p=>-hatch(p));t=clip(t,p=>70.7-Math.abs(p[1]));put(all,solid(t,SHELL,p=>p),0,0,0);
  for(const s of [1,-1])put(k.face(all,s>0?'top':'bottom',0,s*70.7,0),k.cyl(10.9,.02,SHELL),0,0,-.02);
  const drop=p=>1.5*Math.min(1,(Math.abs(p[1])-Y0)/(Y1-Y0),(Math.abs(p[0])-wo(Math.abs(p[1])))/.9),fine=tris(new T.SphereGeometry(R,520,360)).filter(q=>q.some(p=>go(p)>-1)&&q.some(p=>gi(p)<1.5));
  let b=clip(fine,go).map(q=>q.map(p=>{const f=(R-Math.max(0,drop(p)))/R;return p.map(v=>v*f)}));b=clip(b,p=>-gi(p));put(all,solid(b,BAND,p=>[p[0]*.93,p[1]*1.07,p[2]]),0,0,0);
  /* shelf and wall of the hollows */
  const N=90,row=[];for(let i=0;i<IN.length-1;i++){const m=i<2?6:3;for(let j=0;j<m;j++)row.push([lerp(IN[i][0],IN[i+1][0],j/m),lerp(IN[i][1],IN[i+1][1],j/m)])}row.push(IN[IN.length-1]);
  let nr=row.map((p,i)=>{const a=row[Math.max(0,i-1)],c=row[Math.min(row.length-1,i+1)];const l=Math.hypot(c[1]-a[1],a[0]-c[0]);return [(c[1]-a[1])/l,(a[0]-c[0])/l]});for(let q=0;q<6;q++)nr=nr.map((n,i)=>i<10?n:[0,1].map(j=>(nr[i-1][j]+2*n[j]+(nr[i+1]||n)[j])/4));const near=p=>{let b=0,d=1e9;const x=Math.abs(p[0]),y=Math.abs(p[1]);row.forEach((q,i)=>{const e=(q[0]-x)**2+(q[1]-y)**2;if(e<d){d=e;b=i}});const c=[b-1,b+1].filter(i=>row[i]).sort((i,j)=>(row[i][0]-x)**2+(row[i][1]-y)**2-(row[j][0]-x)**2-(row[j][1]-y)**2)[0],L=(row[c][0]-row[b][0])**2+(row[c][1]-row[b][1])**2||1,u=Math.max(0,Math.min(1,((x-row[b][0])*(row[c][0]-row[b][0])+(y-row[b][1])*(row[c][1]-row[b][1]))/L)),unit=q=>{const l=Math.hypot(...q)||1;return [q[0]/l,q[1]/l]},A=unit(nr[b]),B=unit(nr[c]),n=[lerp(A[0],B[0],u),lerp(A[1],B[1],u)];return [n[0]*Math.sign(p[0]),n[1]*Math.sign(p[1]),0]};
  for(const sx of [1,-1])for(const sy of [1,-1]){const q=[];for(let i=0;i<row.length-1;i++)for(let j=0;j<N;j++){const z0=-60+120*j/N,z1=-60+120*(j+1)/N,A=[sx*row[i][0],sy*row[i][1]],B=[sx*row[i+1][0],sy*row[i+1][1]];q.push([[...A,z0],[...B,z0],[...A,z1]],[[...B,z0],[...B,z1],[...A,z1]])}put(all,solid(clip(q,p=>70-len(p)),FLOOR,near),0,0,0)}
  /* line where the edge band starts */
  for(const sx of [1,-1])for(const sy of [1,-1]){const L=[];for(let y=66.2;y>Y0;y-=1.2){const x=wo(y),z2=R*R-x*x-y*y;if(z2>0)L.push([x,y,Math.sqrt(z2)])}for(let x=39;x<63.4;x+=1.6){const z2=R*R-x*x-Y0*Y0;if(z2>0)L.push([x,Y0,Math.sqrt(z2)])}L.push([Math.sqrt(R*R-Y0*Y0),Y0,0]);const M=[...L,...L.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])].map(p=>[p[0]*sx,p[1]*sy,p[2]]);all.add(line(M,.13))}}

 /* a piece that follows the sphere: f > 0 inside, box [x0,x1,y0,y1], height h above the sphere, skirt down to d */
 const onBall=(f,b,h,m,o={})=>{const n=o.n||28,s=o.s||1,q=[],P=(x,y)=>{const z=Math.sqrt(Math.max(0,R*R-x*x-y*y)),e=(R+h)/R;return [x*e,y*e,s*z*e]};for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x0=lerp(b[0],b[1],i/n),x1=lerp(b[0],b[1],(i+1)/n),y0=lerp(b[2],b[3],j/n),y1=lerp(b[2],b[3],(j+1)/n);q.push([[x0,y0],[x1,y0],[x1,y1]],[[x0,y0],[x1,y1],[x0,y1]])}
  return solid(clip(q,p=>f(p[0],p[1])).map(t=>t.map(p=>P(p[0],p[1]))),m,p=>p)};
 const rim=(cx,cy,w,h,r)=>{const o=[];for(const [x,y,a] of [[cx+w/2-r,cy-h/2+r,-PI/2],[cx+w/2-r,cy+h/2-r,0],[cx-w/2+r,cy+h/2-r,PI/2],[cx-w/2+r,cy-h/2+r,PI]]){for(let i=0;i<=8;i++)o.push([x+r*Math.cos(a+i*PI/16),y+r*Math.sin(a+i*PI/16)])}return o.flatMap((p,i)=>{const q=o[(i+1)%o.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/2));return Array.from({length:n},(_,j)=>[lerp(p[0],q[0],j/n),lerp(p[1],q[1],j/n)])})};
 const wall=(O,h0,h1,m,s=1,sh=.35)=>{const q=[],P=(p,h)=>{const e=(R+h)/R;return [p[0]*e,p[1]*e,s*Math.sqrt(R*R-p[0]**2-p[1]**2)*e]};O.forEach((a,i)=>{const b=O[(i+1)%O.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6)return;q.push([P(a,h0),P(b,h0),P(a,h1)],[P(b,h0),P(b,h1),P(a,h1)])});return solid(q,m)};
 const key=(cx,cy,w,h,r,H,m=SMOOTH)=>{const g=new T.Group,b=[cx-w/2,cx+w/2,cy-h/2,cy+h/2];g.add(onBall((x,y)=>rrsd(x,y,cx,cy,w,h,r),b,H,m));g.add(wall(rim(cx,cy,w,h,r),-.4,H,m));return g};
 const seam=(cx,cy,w,h,r,s=1,H=.03)=>line(rim(cx,cy,w,h,r).map(p=>{const e=(R+H)/R;return [p[0]*e,p[1]*e,s*e*Math.sqrt(R*R-p[0]**2-p[1]**2)]}),.14,LINE,1);

 /* ---------- display and buttons ---------- */
 {const g=new T.Group;g.add(onBall((x,y)=>rrsd(x,y,0,17.8,27,16.6,2.2),[-13.5,13.5,9.5,26.1],.08,GLASS));g.add(seam(0,17.8,27,16.6,2.2));
  const s=k.screen(23.6,11.8,1024,(c,w,h,st)=>P2S.draw(c,w,h,st||{screen:'home'})),q=[],uv=[],n=16,pos=[];const geo=new T.BufferGeometry;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=-11.8+23.6*i/n,y=11.9+11.8*j/n,e=(R+.2)/R;pos.push(x*e,y*e,Math.sqrt(R*R-x*x-y*y)*e);uv.push(i/n,j/n)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;q.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(q);geo.computeVertexNormals();s.geometry=geo;s.position.set(0,0,0);g.add(s);all.add(g);k.part('oled',g,{zoom:6.5,at:[0,17.8,69]})}
 const icon=(cx,cy,w,f)=>{const t=canvas(128,128,c=>{c.strokeStyle=c.fillStyle='#c4c7cb';c.lineWidth=9;c.lineCap=c.lineJoin='round';f(c)});const m=k.mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));m.castShadow=false;const n=new T.Vector3(cx,cy,Math.sqrt(R*R-cx*cx-cy*cy)).normalize();m.position.copy(n.clone().multiplyScalar(R+.95));m.lookAt(n.multiplyScalar(R*3));return m};
 for(const [id,x,y,r] of [['return-button',-6,-6.6,4.05],['setting-button',-6,-16.4,4.05],['power-button',6,-28,4.9]]){const g=key(x,y,r*2,r*2,r-.01,.7);all.add(g);all.add(seam(x,y,r*2+.7,r*2+.7,r+.34));k.part(id,g,{press:.5,zoom:6,at:[x,y,69]})}
 {const g=key(6,-11.7,8.1,18.2,4.04,.7);all.add(g);all.add(seam(6,-11.7,8.8,18.9,4.38));k.part('switch-button',g,{press:.5,zoom:6,at:[6,-11.7,70]})}
 {const g=onBall((x,y)=>.95-Math.hypot(x+6,y+28),[-7,-5,-29,-27],.12,k.mat('#f2f4f6',{emissive:'#e8eef2',emissiveIntensity:.9}),{n:8});all.add(g);k.part('power-indicator',g,{zoom:5,at:[-6,-28,65.7]})}

 /* ---------- six lenses, four microphones ---------- */
 const eye=canvas(256,256,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()};a(1.45,[[0,'#05080a'],[.4,'#0a1214'],[.62,'#101b1f'],[.68,'#060708'],[1,'#0b0c0d']]);a(.5,[[0,'#020303'],[.7,'#0c1518'],[1,'#1c2a30']]);a(.22,[[0,'#000'],[1,'#0a0f12']])});
 LENS.forEach(a=>{const g=k.group(all,0,0,0);g.rotation.y=a;g.add(lathe([[19.9,67.5],[19.9,70.2],[19.5,70.6],[16.1,70.6],[15.9,70.2],[15.2,70.2],[15.1,69.8]],SMOOTH));g.add(lathe([[20.05,68.2],[20.05,68.6],[19.9,68.9]],LINE));
  const d=new T.SphereGeometry(26.8,48,20,0,PI*2,0,Math.asin(15.1/26.8));d.rotateX(PI/2);const P=d.attributes.position,V=d.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,.5+P.getX(i)/30.2,.5+P.getY(i)/30.2);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.05,metalness:.2,envMapIntensity:1}));put(g,m,0,0,74.5-26.8);k.part('lenses',g,{zoom:9,n:[0,0,1],at:[0,0,73]})});
 for(const a of [60,120,240,300]){const g=k.group(all,0,0,0);g.rotation.y=a*PI/180;const m=new T.Group;m.add(k.ring(1.7,1.15,.1,SMOOTH));m.add(k.cyl(1.15,.05,k.mat('#dfe6ea',{emissive:'#d5e2e8',emissiveIntensity:.5})));put(g,m,0,0,R);k.part('microphones',m,{zoom:6})}

 /* ---------- hollows at the top: two sockets and the antennas ---------- */
 const onWall=(s,y,sy=1)=>{const g=k.group(all,s*(wi(y)+.05),sy*y,0),t=Math.atan2(wi(y-3)-wi(y+3),6);g.rotation.order='YXZ';g.rotation.y=s*PI/2;g.rotation.x=-sy*t;return g};
 const jack=(g,r=2.9)=>{g.add(k.ring(r,1.75,.35,METAL));g.add(k.cyl(1.75,.08,HOLE));return g};
 k.part('audio-in',jack(onWall(-1,57)),{zoom:6,n:[-1,.25,0],at:[0,0,.6]});
 {const g=onWall(1,57.6);g.add(rb(12.4,5.4,.3,.8,METAL,.05));put(g,rb(11.4,4.4,.1,.4,HOLE,.01),0,0,.27);put(g,rb(9.8,1.5,.12,.2,k.mat('#e9e9ea'),.02),0,.9,.3);k.part('usb2',g,{zoom:6,n:[1,.25,0],at:[0,0,.6]})}
 for(const [s,id] of [[-1,'gps-antenna'],[1,'wifi-antenna']]){const f=k.face(all,'top',s*41.8,Y1,24.2),g=new T.Group;f.add(k.cyl(4.6,.8,SMOOTH));g.add(k.cyl(3.5,5.6,GOLD));for(let i=1;i<7;i++)put(g,k.ring(3.62,3.3,.25,GOLD),0,0,.8+i*.7);put(f,g,0,0,.8);k.part(id,g,{zoom:7,n:[0,0,1]});
  const a=new T.Group;a.add(lathe([[5.2,0],[5.25,.4],[5.2,10.3],[5,10.6],[4.95,10.9],[4.1,70.3],[3.7,72.6],[2.5,74],[0,74.4]],mk('#1b1c1e',{roughness:.6})));put(f,a,0,0,1.1);k.part(id,a,{zoom:12,n:[.2,-1,.2],at:[0,0,40]});k.extra('antennas',f.children[f.children.length-1])}
 {const g=k.face(all,'top',0,70.7,0),q=new T.Group;q.add(k.ring(4.6,3.2,.3,METAL));q.add(k.cyl(3.2,.05,HOLE));g.add(q);k.part('mount',q,{zoom:7})}

 /* ---------- battery hatch at the back ---------- */
 const back=k.face(all,'right',0,0,0);   /* here x to the right seen from behind, z outward */
 const D0=55;{const m=[];const O=rim(0,HC,HX,HY,2);O.forEach((a,i)=>{const b=O[(i+1)%O.length],f=p=>[-p[0],p[1],-Math.sqrt(R*R-p[0]**2-p[1]**2)],e=p=>[-p[0],p[1],-D0];if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6)return;m.push([f(a),f(b),e(a)],[f(b),e(b),e(a)])});all.add(solid(m,FLOOR));all.add(seam(0,HC,HX+.3,HY+.3,2.1,-1));
  put(back,rb(HX,HY,.4,2,FLOOR,.02),0,HC,D0-.4);put(back,rb(21.6,46.4,.1,1,HOLE,.01),0,3.1,D0);
  const sd=new T.Group;sd.add(rb(26.6,10.4,1.2,.6,SMOOTH,.1));put(sd,rb(24.6,2.4,.1,.3,HOLE,.01),0,3.1,1.17);put(sd,rb(24,1.9,.5,.2,'#23262b',.05),0,3.1,1.1);put(sd,k.text('SD',{h:2.9,color:INK}),-1.8,-1.2,1.24);put(sd,k.plate([[-1.6,-2],[1.6,-2],[1.6,1.1],[.7,2],[-1.6,2]],.06,INK,0),3.6,-1.2,1.2);put(back,sd,0,-26.6,D0);k.part('sd-slot',sd,{zoom:7,at:[0,1,1.5]})}
 const bat=k.group(back,0,3.1,0);{put(bat,rb(20.6,45.4,95,1.4,mk('#303236',{roughness:.5}),.5),0,0,D0-94);put(bat,rb(16,2.2,.5,.5,LINE,.05),0,16,D0+1);put(bat,rb(10,8.5,3.4,.8,'#17181a',.3),0,-2,D0+1);const l=new T.Group;for(const s of [1,-1]){const f=k.group(l,s*10.35,0,D0-46);f.rotation.y=s*PI/2;put(f,rb(86,38,.08,.6,'#1a1b1c',.01),0,0,0);const w=k.text('Rechargeable Lithium Polymer Battery',{h:3.6,color:'#d8d9db'});put(f,w,0,9,.12);const v=k.text('5100 mAh',{h:3.2,color:'#c4c6c9'});put(f,v,0,2,.12)}bat.add(l);k.part('battery',bat,{zoom:12,n:[.4,.2,1],at:[0,0,D0+3]})}
 const piv=k.group(all,0,-40.2,-58.4),door=new T.Group;put(piv,door,0,40.2,58.4);
 {const t=clip(clip(tris(new T.SphereGeometry(R+.02,260,180)).filter(q=>q.some(p=>hatch(p)>-4)),hatch),p=>rrsd(p[0],p[1],0,24.9,11.6,9.2,1.2)*-1);door.add(solid(t,SHELL,p=>p));door.add(solid(clip(tris(new T.SphereGeometry(R-1.6,200,140)).filter(q=>q.some(p=>hatch(p)>-4)),hatch),FLOOR,p=>p));
  const O=rim(0,HC,HX,HY,2),q=[];O.forEach((a,i)=>{const b=O[(i+1)%O.length],f=(p,r)=>{const e=r/R;return [p[0]*(r==R?1:1),p[1],-Math.sqrt(r*r-p[0]**2-p[1]**2)]};if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6)return;q.push([f(a,R),f(b,R),f(a,R-1.6)],[f(b,R),f(b,R-1.6),f(a,R-1.6)])});door.add(solid(q,SHELL));
  /* blocks at the inside that hold the battery, as drawn */
  const f=k.face(door,'left',0,0,0);put(f,rb(17,13,5.5,.6,FLOOR,.2),0,14,-66);put(f,rb(17,11,5.5,.6,FLOOR,.2),0,-14,-66);
  const n=Math.atan2(24.9,Math.sqrt(R*R-24.9*24.9)),b=k.group(door,0,24.9,-Math.sqrt(R*R-24.9*24.9));b.rotation.order='YXZ';b.rotation.y=PI;b.rotation.x=-n;const g=new T.Group;put(b,rb(11.8,9.6,.2,1.2,HOLE,.02),0,0,-1.4);g.add(rb(10.2,4.4,1.7,.9,SMOOTH,.3));put(b,g,0,-1.4,-1.3);k.part('battery-release',g,{zoom:6,press:.6,at:[0,0,2.6]})}

 /* ---------- hollows at the bottom ---------- */
 {const f=k.face(all,'bottom',0,-Y1,0),P=(id,g,x,z,o={})=>{put(f,g,x,z,0);k.part(id,g,{zoom:6,...o});return g};
  {const g=new T.Group;for(const [x,y] of [[0,0],[-1.9,.4],[1.9,.4],[-1.1,-1.7],[1.3,-1.7],[0,1.8]])put(g,k.cyl(.55,.05,HOLE),x,y,.02);P('speaker',g,-38.7,30.8)}
  {const g=new T.Group,u=k.usbc();u.scale.set(8.94/.36,3.26/.15,10);u.rotation.z=PI/2;g.add(u);P('usb-c',g,-42.9,16.8)}
  {const g=new T.Group;g.add(rb(5.9,13.7,.3,.7,METAL,.05));put(g,rb(4.9,12.7,.1,.4,HOLE,.01),0,0,.27);put(g,rb(1.6,11,.12,.2,'#2f6fd0',.02),-1,0,.3);P('usb3',g,-41.5,0)}
  P('audio-in',jack(new T.Group,2.6),-42.3,-17);
  {const g=new T.Group;g.add(k.ring(1.3,.75,.06,SMOOTH));g.add(k.cyl(.75,.05,HOLE));P('reset',g,-43.6,-26.6,{zoom:5})}
  {const g=new T.Group;g.add(k.ring(3.6,2.75,.3,METAL));g.add(k.cyl(2.75,.06,HOLE));put(g,k.cyl(.8,.25,METAL),0,0,.04);P('dc-in',g,37.4,26)}
  {const g=new T.Group;g.add(k.plate([[-4.6,-6.8],[.8,-6.8],[.8,-4.1],[4.1,-4.1],[4.1,4.1],[.8,4.1],[.8,6.8],[-4.6,6.8]],.25,METAL,.05));put(g,k.plate([[-3.9,-6],[.1,-6],[.1,-3.4],[3.3,-3.4],[3.3,3.4],[.1,3.4],[.1,6],[-3.9,6]],.1,HOLE,0),0,0,.24);for(let i=0;i<8;i++)put(g,k.box(1.8,.45,.08,GOLD),-2.7,-3.6+i*1.03,.36);P('lan',g,40,0)}
  {const g=new T.Group;g.add(k.plate([[-1.8,-3.1],[-.6,-3.6],[1.8,-3.6],[1.8,3.6],[-.6,3.6],[-1.8,3.1]],.25,METAL,.05));put(g,k.plate([[-1.2,-2.6],[-.4,-3],[1.2,-3],[1.2,3],[-.4,3],[-1.2,2.6]],.1,HOLE,0),0,0,.24);put(g,k.box(.5,4.4,.08,'#8d9094'),.1,0,.36);P('hdmi',g,43,-17)}
  [[-47.4,17,6],[-47.4,0,5],[-47.4,-17,4],[47.6,17,1],[47.6,0,2],[47.6,-17,3]].forEach(([x,z,n])=>{const s=Math.sign(x),g=new T.Group;g.add(rb(1.9,12.2,.2,.3,METAL,.03));put(g,rb(1.2,11.4,.08,.2,HOLE,.01),0,0,.18);put(g,rb(.8,10.9,1.2,.15,'#202329',.05),0,0,.1);const a=[];for(let i=0;i<=10;i++){const t=-.9+1.8*i/10;a.push([s*(Math.cos(t)-.62)*4.6+s*.6,Math.sin(t)*5.2])}put(g,k.plate(a,.06,SMOOTH,0),0,0,.02);const w=k.text(String(n),{h:2.2,color:INK});w.rotation.z=-s*PI/2;put(g,w,s*4.3,-4.4,.08);P('microsd',g,x,z)})}

 /* ---------- base ---------- */
 {const b=k.group(all,0,0,0),f=k.face(b,'bottom',0,0,0);
  f.add(lathe([[13,70.6],[16.5,71.9],[16.5,75.2],[0,75.3]],SMOOTH));
  f.add(lathe([[0,106.5],[37.2,106.6],[37.6,107.2],[37.9,114.3],[37.6,114.7],[36,114.7],[35.9,115.1],[33.6,115.1],[33.4,114.4],[0,114.4]],SHELL));
  /* arch: depth of the outer and inner edge, and half the width, at each height */
  const A=[[-71.6,13.4,1,14.5],[-73.4,16.2,2.4,17.1],[-75.3,19.4,5.5,17.9],[-77,22,9.6,18.3],[-79.5,24.5,14.2,18.8],[-82,26.7,17.2,19.1],[-84.4,28.5,19.6,19.3],[-86.9,30.1,21.7,19.5],[-89.4,31.5,23.4,19.7],[-91.9,32.8,24.9,19.9],[-94.4,33.9,26.1,20.1],[-96.9,34.7,27.2,20.4],[-99.4,35.6,27.9,20.8],[-101.9,36.3,28.6,21.3],[-104.4,36.9,28.4,22.6],[-105.8,37.1,27.6,24],[-106.9,37.3,26,26]];
  const ring=([y,o,i,w])=>{const p=[],r=2.2,m=(o-i)/2;const c=Math.min(r,m*.9);for(const [x,z,a] of [[w-c,o-c,0],[-w+c,o-c,PI/2],[-w+c,i+c,PI],[w-c,i+c,PI*1.5]])for(let j=0;j<=4;j++)p.push([x+c*Math.cos(a+j*PI/8),y,z+c*Math.sin(a+j*PI/8)]);p.push(p[0]);return p},rows=A.map(ring),q=[];
  /* the front of the arch follows the round disc */
  const bow=p=>{const lim=Math.sqrt(Math.max(1,37.5**2-p[0]**2));return p[2]>lim?[p[0],p[1],lim]:p};
  const pos=rows.flat().map(bow),n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();b.add(k.mesh(g,SHELL));
  k.part('base',b,{zoom:14,at:[0,-110,37],el:.1});
  const t=k.group(b,0,0,0),bo=new T.Group;put(k.face(t,'bottom',0,-75.3,0),lathe([[10,0],[10,1.9],[9.4,2.4],[0,2.4]],METAL),0,0,0);const s=k.group(bo,0,0,0);s.rotation.y=PI/2;const pd=[[-6.1,-75.5],[6.1,-75.5],[7.05,-82.5],[7.05,-83.6]];for(let i=0;i<=16;i++){const a=-i*PI/16;pd.push([7.05*Math.cos(a),-83.7+7.05*Math.sin(a)])}pd.push([-7.05,-82.5]);put(s,k.plate(pd.reverse(),4.6,SMOOTH,.8),0,0,-2.3);t.add(bo);k.part('bolt',t,{zoom:8,n:[0,0,-1],at:[0,-84,-3]});
  const u=k.face(b,'bottom',0,-114.4,0);for(const [x,y] of [[27.3,0],[-27.3,0],[0,27.3],[0,-27.3]]){const h=new T.Group;h.add(k.ring(3.5,2.6,.15,METAL));h.add(k.cyl(2.6,.05,HOLE));put(u,h,x,y,.02);k.part('mount',h,{zoom:8,el:0})}
  const h=new T.Group;h.add(k.cyl(8.5,.3,METAL));put(h,k.cyl(2.6,.05,HOLE),0,0,.3);for(const y of [6.2,-6.2])put(h,k.cyl(1.5,.15,'#2a2b2e'),0,y,.3);put(u,h,0,0,.02);k.part('mount',h,{zoom:8,el:0});k.extra('base',b)}

 P2.door.set=v=>{piv.rotation.x=-Math.min(1,v*1.6)*97*PI/180;bat.position.z=62*Math.max(0,v-.5)/.5};P2.door.set(0)};
