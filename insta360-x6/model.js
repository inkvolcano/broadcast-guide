/* Insta360 X6, 3D model. Scale: 0.1 unit per mm. Body 50 x 100 x 26.4 mm, 40 mm deep with lenses (maker's figures).
   All numbers below are millimetres, measured from the square-on pictures on page 2 of the manual.
   +z is the touchscreen side, +x the side with the power and shutter buttons. */
const X6={door:{open:'Open the covers',close:'Close the covers',set(){}}};
X6.build=k=>{
 const T=k.T,U=.1,R=11,BW=25,TOP=50,BOT=-49,root=k.group(null,0,0,0);root.scale.setScalar(U);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 /* finishes */
 const weave=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.moveTo(x,y-8);g.lineTo(x+8,y);g.lineTo(x,y+8);g.lineTo(x-8,y);g.fill()}});
 const grain=canvas(256,256,(g,w)=>{g.fillStyle='#777';g.fillRect(0,0,w,w);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<5200;i++){const v=r()*255|0;g.fillStyle=`rgba(${v},${v},${v},.5)`;g.beginPath();g.arc(r()*w,r()*w,1+r()*2.4,0,7);g.fill()}});
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.72,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const GRIP=mk('#27292c',{bumpMap:weave,bumpScale:.012}),SKIN=mk('#292b2e',{bumpMap:grain,bumpScale:.010}),PLAIN='#25272a',DARK='#0b0c0d',HOLE='#050506',KEY='#393b3f',LIGHT=k.mat('#0a7fa6',{emissive:'#0a9ed0',emissiveIntensity:.45});
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* ---- outline of the body, by arc length, starting at the middle of the top and going to +x ---- */
 const H=TOP-BOT,arc=Math.PI*R/2,sx=BW-R,sy=H-2*R,seg=[sx,arc,sy,arc,2*sx,arc,sy,arc,sx],P=seg.reduce((a,b)=>a+b),cy=(TOP+BOT)/2;
 const at=s=>{s=(s%P+P)%P;let i=0;while(i<8&&s>seg[i])s-=seg[i++];const a=s/R,S=Math.sin(a),C=Math.cos(a),y1=TOP-R,y0=BOT+R;
  return [[s,TOP,0,1],[sx+S*R,y1+C*R,S,C],[BW,y1-s,1,0],[sx+C*R,y0-S*R,C,-S],[sx-s,BOT,0,-1],[-sx-S*R,y0-C*R,-S,-C],[-BW,y0+s,-1,0],[-sx-C*R,y1+S*R,-C,S],[-sx+s,TOP,0,1]][i]};
 const sR=y=>sx+arc+(TOP-R-y),sL=y=>P-sR(y);                         /* s of a height on the right or left side */
 /* s where the bottom corner reaches |x| */
 const cR=x=>sx+arc+sy+R*Math.acos((x-sx)/R),cL=x=>P-cR(x);
 const cuts=(a,b,step,more)=>{const v=[a,b,...more.filter(q=>q>a&&q<b)];const n=Math.ceil((b-a)/step);for(let i=1;i<n;i++)v.push(a+(b-a)*i/n);return [...new Set(v.map(q=>+q.toFixed(4)))].sort((p,q)=>p-q)};
 const surf=(pos,uv,nor,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);if(nor)g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));else g.computeVertexNormals();return k.mesh(g,m)};
 /* patch of the side wall: s range x z range, minus rectangles, pushed out by off */
 const wall=(S,Z,m,{holes=[],off=0,pv=[0,0]}={})=>{const pos=[],uv=[],nor=[],idx=[],n=S.length;for(const z of Z)for(const s of S){const p=at(s);pos.push(p[0]+p[2]*off-pv[0],p[1]+p[3]*off-pv[1],z);uv.push(s/.85,z/.85);nor.push(p[2],p[3],0)}
  for(let j=0;j<Z.length-1;j++)for(let i=0;i<n-1;i++){const s=(S[i]+S[i+1])/2,z=(Z[j]+Z[j+1])/2;if(holes.some(h=>s>h[0]&&s<h[1]&&z>h[2]&&z<h[3]))continue;const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(pos,uv,nor,idx,m)};
 /* rounding between the side wall and a face: list of [z, inset] */
 const roll=(list,m)=>{const S=cuts(0,P,.8,[]),pos=[],uv=[],idx=[],n=S.length;for(const [z,i] of list)for(const s of S){const p=at(s);pos.push(p[0]-p[2]*i,p[1]-p[3]*i,z);uv.push(s/22,(z+i)/22)}
  for(let j=0;j<list.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(pos,uv,null,idx,m)};
 /* a face closed towards its middle, with a height for every point */
 const cap=(ins,f,m)=>{const S=cuts(0,P,1.2,[]),n=S.length,L=44,pos=[],uv=[],idx=[];for(let j=0;j<=L;j++)for(const s of S){const p=at(s),q=1-j/L,x=(p[0]-p[2]*ins)*q,y=(p[1]-p[3]*ins-cy)*q+cy;pos.push(x,y,f(x,y));uv.push(x/22,y/22)}
  for(let j=0;j<L;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(pos,uv,null,idx,m)};
 const line=(pts,r,m,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(60,pts.length*2),r,5,!!closed),m||'#0d0e10');
 const ring=(z,i=0,r=.13)=>{const S=cuts(0,P-.5,1.2,[]);return line(S.map(s=>{const p=at(s);return [p[0]-p[2]*i,p[1]-p[3]*i,z]}),r,'#0d0e10',true)};

 /* ---- covers and wells cut in the side wall ---- */
 const zf=10.5,zb=-8.2;
 const BAT={s:[cL(18.1),sL(10.2)],z:[-7.6,9.1]},USB={s:[sR(-30),cR(18.1)],z:[-7.8,9.2]};
 const well=(sd,y,w,h,z)=>{const c=sd(y);return [c-h/2,c+h/2,z-w/2,z+w/2]};
 const mR=well(sR,33.4,10,13.6,.5),mL=well(sL,33.4,10,13.6,.4),bW=well(sL,-26,10.3,10,.9),uW=well(sR,-36.3,9.2,9,.7);
 const holes=[[...BAT.s,...BAT.z],[...USB.s,...USB.z],mR,mL,[sx+arc+sy+arc+(sx-13.9),sx+arc+sy+arc+(sx+13.9),-6.2,6.8]];
 const hs=holes.flatMap(h=>[h[0],h[1]]),hz=holes.flatMap(h=>[h[2],h[3]]);
 root.add(wall(cuts(0,P,.7,hs),cuts(zb,zf,3,hz),GRIP,{holes}));
 root.add(roll([[zf,0],[zf,.25],[zf+.3,.25],[11.4,.3],[12.1,.55],[12.65,1],[13.02,1.7],[13.2,2.7]],SKIN));root.add(cap(2.7,()=>13.2,SKIN));root.add(ring(zf+.05,.1));
 const q=[];for(let i=0;i<=9;i++){const a=i/9*Math.PI/2;q.push([zb-4*Math.sin(a),3.2*(1-Math.cos(a))])}root.add(roll(q,GRIP));root.add(ring(-12.2,3.2,.12));
 /* back: the lower part stands out up to 1 mm, with sloping facets to the bottom corners */
 const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 const bh=(x,y)=>{const a=Math.abs(x),e=21.8-a,d=((-22-y)*.5+(a-21.8)*.866),g=sm(e/8),v=y>-20?1:sm((9-Math.max(-9,d*1.1+1))/9),b=sm((y+46)/6);return -12.2-1.05*Math.min(g,v)*b*(y>46?sm((46.6-y)/2):1)};
 root.add(cap(3.2,bh,SKIN));

 /* ---- faces ---- */
 const F=k.face(root,'left',0,0,13.2),B=k.face(root,'right',0,0,-13.2),RR=k.face(root,'rear',BW,0,0),LL=k.face(root,'front',-BW,0,0),BO=k.face(root,'bottom',0,-50,0);
 const put=k.put,rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);

 /* ---- lens, same on both sides ---- */
 const lens=(f,id,rid)=>{const g=k.group(f,0,27.4,0);
  g.add(k.ring(17.5,16.6,.06,'#0b0c0d'));
  /* decorative ring with three cut-outs that take a lens guard */
  const base=new T.Group,cut=[[90,22],[208,24],[330,24]],A=a=>a*Math.PI/180;g.add(base);base.add(k.ring(16.7,12.4,.75,PLAIN));
  const arcs=(r1,r0,a,b,d,m,z)=>{const s=new T.Shape;s.absarc(0,0,r1,A(a),A(b),false);s.absarc(0,0,r0,A(b),A(a),true);const o=k.ext(s,d,m,.1);return put(base,o,0,0,z)};
  cut.forEach(([c,w],i)=>{const n=cut[(i+1)%3],e=n[0]-n[1]/2+(i==2?360:0);arcs(16.7,14.6,c+w/2,e,.8,PLAIN,.7);arcs(16,14.6,c-w/2+3,c+w/2-3,.25,DARK,.7)});
  /* retaining ring: scalloped edge */
  const rt=new T.Group;put(g,rt,0,0,.75);const sc=new T.Shape,N=24;for(let i=0;i<=N*12;i++){const t=i/(N*12)*Math.PI*2,c=Math.cos(t*N),r=14.35-(c>.45?(c-.45)*.85:0);i?sc.lineTo(Math.cos(t)*r,Math.sin(t)*r):sc.moveTo(Math.cos(t)*r,Math.sin(t)*r)}const hp=new T.Path;hp.absarc(0,0,12.7,0,Math.PI*2);sc.holes.push(hp);
  const kn=k.ext(sc,2.1,'#1e2022',.22);kn.geometry.computeVertexNormals();rt.add(kn);put(rt,k.tube(13.6,12.95,12.6,.55,k.mat('#27292c',{roughness:.4})),0,0,2.1);
  /* optics */
  const o=new T.Group;put(g,o,0,0,0);const bk=k.mat('#08090b',{roughness:.35}),sh=k.mat('#15181b',{roughness:.25,metalness:.5});
  const prof=(pts,m)=>{const e=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),72);e.rotateX(Math.PI/2);const w=k.mesh(e,m);w.material=w.material.clone();w.material.side=T.DoubleSide;w.castShadow=false;o.add(w);return w};
  /* front element as you see it from outside: dark barrel, coated inner lens and the fine printed rings */
  const eye=canvas(512,512,(q,w)=>{const c=w/2,G=(r,st)=>{const e=q.createRadialGradient(c,c,0,c,c,r*c);st.forEach(([o,v])=>e.addColorStop(o,v));q.fillStyle=e;q.beginPath();q.arc(c,c,r*c,0,7);q.fill()};G(1.42,[[0,'#050607'],[.45,'#07080a'],[.6,'#12121b'],[.7,'#1b1a2a'],[1,'#0a0a10']]);G(.56,[[0,'#04100a'],[.5,'#0a2417'],[.85,'#0f2f20'],[1,'#081510']]);q.lineWidth=2;for(const [r,v] of [[.8,'#8088a0'],[.575,'#a9b6b4'],[.53,'#4d6a60'],[.33,'#1d2a28']]){q.strokeStyle=v;q.beginPath();q.arc(c,c,r*c,0,7);q.stroke()}G(.3,[[0,'#020303'],[.8,'#0c1012'],[1,'#22292c']])});
  const dome=(r,h,z,m)=>{const Q=(r*r+h*h)/(2*h),p=[];for(let i=0;i<=24;i++){const a=Math.asin(r/Q)*(1-i/24);p.push([Math.sin(a)*Q,z+h-Q+Math.cos(a)*Q])}const e=prof(p,m),P=e.geometry.attributes.position,V=e.geometry.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,.5+P.getX(i)/r/2,.5+P.getY(i)/r/2);return e};
  prof([[12.75,2.6],[12.55,3.3],[12.2,3.45]],bk);
  const em=mk('#ffffff',{map:eye,roughness:.16,metalness:.15,envMapIntensity:.35});eye.encoding=T.sRGBEncoding;dome(12.45,2.35,3.05,em);
  put(o,k.ring(3.7,3.1,.25,sh),0,0,5.2);dome(3.1,.55,5.2,k.mat('#040506',{roughness:.05,metalness:.6,envMapIntensity:.6}));put(o,k.cyl(.5,.03,k.mat('#1f6a75',{roughness:.1,metalness:.6})),0,0,5.74);
  const gl=dome(12.7,3.45,3.35,k.mat('#4d3f86',{roughness:.02,metalness:.1,transparent:true,opacity:.16,envMapIntensity:.55}));gl.renderOrder=3;gl.material.depthWrite=false;gl.receiveShadow=false;
  k.part(rid,rt,{turn:1,zoom:7,az:-.5});k.part(rid,base,{zoom:7,az:-.5});k.part(id,o,{zoom:7,az:-.35})};
 lens(F,'lens-front','lens-ring');const LB=k.group(B,0,0,0);lens(LB,'lens-rear','lens-ring');

 /* ---- touchscreen side ---- */
 const pad=(id,x,mic)=>{const g=new T.Group;g.add(rb(6.9,5.5,.05,1.9,'#141517',.01));g.add(put(g,rb(6.5,5.1,.12,1.7,mic?PLAIN:'#1c1d20',.04),0,0,0));if(mic){for(let r=0;r<5;r++)for(let i=0;i<7;i++){const X=(i-3)*.46+(r%2?.23:0),Y=(r-2)*.42;if(X*X/2.2+Y*Y<1)put(g,k.cyl(.13,.02,HOLE,{seg:8}),X,Y,.12)}}put(F,g,x,10.7,0);k.part(id,g,{zoom:5})};
 pad('mic-front',-16.2,1);pad('light-sensor-front',16.2,0);
 const glassShape=(w,h,a,b)=>{const s=new T.Shape,x=w/2,y=h/2;s.moveTo(-x+b,-y);s.lineTo(x-b,-y);s.absarc(x-b,-y+b,b,-Math.PI/2,0);s.lineTo(x,y-a);s.absarc(x-a,y-a,a,0,Math.PI/2);s.lineTo(-x+a,y);s.absarc(-x+a,y-a,a,Math.PI/2,Math.PI);s.lineTo(-x,-y+b);s.absarc(-x+b,-y+b,b,Math.PI,Math.PI*1.5);return s};
 const scr=new T.Group;put(F,scr,0,-20.2,0);put(scr,k.ext(glassShape(43.3,54.2,4.1,8.3),.05,'#0c0d0f',.01),0,0,0);scr.add(k.ext(glassShape(42.7,53.6,3.8,8),.4,k.mat('#060709',{roughness:.12,metalness:.3}),.18));
 const disp=k.screen(36.86,46.08,960,X6S.draw);put(scr,disp,0,-.8,.42);k.part('touchscreen',scr,{zoom:11,az:-.12,el:.05});
 const vb=(id,x)=>{const m=k.mesh(new T.PlaneGeometry(18,8),new T.MeshStandardMaterial({color:'#8a8d92',transparent:true,opacity:.05,depthWrite:false}));m.castShadow=m.receiveShadow=false;put(F,m,x,-39.6,.5);k.part(id,m,{zoom:8,az:-.1})};
 vb('virtual-shutter',-9.2);vb('virtual-mode',9.2);

 /* ---- back ---- */
 const y0=.02,hex=(s)=>[[-9.4*s,8.5*s],[9.4*s,8.5*s],[11.2*s,3.4*s],[5.2*s,-5.4*s],[-5.2*s,-5.4*s],[-11.2*s,3.4*s]];
 const soft=(p,r,d,m)=>{const s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [q[0]+(w[0]-q[0])*r/l,q[1]+(w[1]-q[1])*r/l]},e=u(b,a),f=u(b,c);i?s.lineTo(...e):s.moveTo(...e);s.quadraticCurveTo(b[0],b[1],f[0],f[1])}s.closePath();return k.ext(s,d,m,.03)};
 const mb=new T.Group;mb.add(soft(hex(1.02),1.7,.05,'#141517'));mb.add(soft(hex(1),1.6,.14,'#202225'));
 {const dots=[];for(let r=0;r<19;r++)for(let i=0;i<34;i++){const X=(i-16.5)*.62+(r%2?.31:0),Y=7.4-r*.6,a=Math.abs(X);if(Y<-3.9||(a<3.9&&Y<.1)||a>(Y>3.4?10.3-(Y-3.4)*.35:10.3-(3.4-Y)*.68))continue;dots.push([X,Y])}const g=new T.CircleGeometry(.15,8),im=new T.InstancedMesh(g,k.mat('#141517').clone(),dots.length),M=new T.Matrix4;dots.forEach((d,i)=>{M.setPosition(d[0],d[1],.15);im.setMatrixAt(i,M)});mb.add(im)}
 put(B,mb,0,0,y0);k.part('mic-rear',mb,{zoom:6});
 const ab=new T.Group;ab.add(rb(6.7,3.3,.05,1.4,'#141517',.01));ab.add(rb(6.3,2.9,.12,1.3,'#17181b',.04));put(B,ab,0,-2.3,y0+.14);k.part('light-sensor-rear',ab,{zoom:5});
 const nm=k.text('Insta360  X6',{h:2.1,color:'#b5b9bf'});nm.rotation.z=-Math.PI/2;put(B,nm,0,-18.6,.06);
 const qb=new T.Group,qs=[[-3.7,3.1],[3.7,3.1],[5.9,.4],[5.9,-3.1],[-5.9,-3.1],[-5.9,.4]];qb.add(soft(qs.map(([x,y])=>[x*1.06,y*1.08]),1.4,.06,'#121315'));qb.add(soft(qs,1.3,.75,KEY));qb.add(put(qb,soft(qs.map(([x,y])=>[x*.84,y*.8]),1,.12,'#35373b'),0,0,.7));put(B,qb,0,-34.7,-.02);k.part('quick-button',qb,{press:1,zoom:6});
 const lr=new T.Group;lr.add(rb(7,2,.06,1,'#101113',.01));lr.add(rb(6.5,1.55,.14,.77,LIGHT,.04));put(B,lr,0,-41.7,.03);k.part('indicator-light',lr,{zoom:6});

 /* ---- microphones on the sides: a well with a pad and a slot under it ---- */
 const rim=(w,h,W,Hh,r,m,d=.16,q=.7)=>{const s=glassShape(W,Hh,q,q),i=glassShape(w,h,r,r);s.holes.push(new T.Path(i.getPoints(10)));return k.ext(s,d,m,.07)};
 const pit=(g,w,h,d,m)=>{const e=new T.BoxGeometry(w,h,d);const o=k.mesh(e,mk(m||'#1d1e21',{side:T.BackSide,shadowSide:null}));put(g,o,0,0,-d/2);return o};
 const mic=(f,id,x)=>{const g=new T.Group;pit(g,10.9,14.5,2.2,'#2a2c2f');g.add(rim(9.6,13.2,11.4,15,2.6,PLAIN));const p=rb(8.4,9.4,1.9,2.3,'#2f3134',.35);put(g,p,0,1.35,-2.1);
  const c=new T.CircleGeometry(.17,8),d=[];for(let r=0;r<11;r++)for(let i=0;i<9;i++){const X=(i-4)*.62+(r%2?.31:0);if(Math.abs(X)<2.75)d.push([X,(r-5)*.54])}const im=new T.InstancedMesh(c,k.mat('#0c0d0f').clone(),d.length),M=new T.Matrix4;d.forEach((q,i)=>{M.setPosition(q[0],q[1]+1.35,-.17);im.setMatrixAt(i,M)});g.add(im);
  put(g,rb(6.2,2.5,.1,1,HOLE,.02),0,-5.1,-1.9);put(f,g,x,33.4,0);k.part(id,g,{zoom:6})};
 mic(RR,'mic-right',-.5);mic(LL,'mic-left',.4);

 /* ---- power and shutter ---- */
 const isl=rb(15.9,31.2,.1,4.6,'#101113',.02);put(RR,isl,-.5,0,0);put(RR,rb(15.3,30.6,.3,4.3,PLAIN,.12),-.5,0,0);
 const pw=new T.Group;pw.add(rb(12.6,12,.75,3.4,PLAIN,.24));put(pw,rb(9.4,9.3,.6,2.2,KEY,.25),0,0,.65);
 {const ic=new T.Mesh(new T.PlaneGeometry(6,6),new T.MeshBasicMaterial({map:canvas(192,192,g=>{g.clearRect(0,0,192,192);g.strokeStyle='#17181a';g.lineWidth=13;g.lineCap='round';g.beginPath();g.arc(96,102,58,-Math.PI/2+.55,Math.PI*1.5-.55);g.stroke();g.beginPath();g.moveTo(96,30);g.lineTo(96,88);g.stroke()}),transparent:true,depthWrite:false}));ic.userData.ink=1;put(pw,ic,0,0,1.27)}
 put(RR,pw,-.5,7.6,.2);k.part('power-button',pw,{press:1,zoom:6});
 const st=new T.Group;st.add(k.cyl(6.9,.75,PLAIN,{top:5.9,seg:60}));put(st,k.ring(4.95,4.4,.12,k.mat('#d0202a',{roughness:.4})),0,0,.72);put(st,k.cyl(4.4,.5,KEY,{top:4.25,seg:60}),0,0,.6);put(RR,st,-.5,-8.3,.2);k.part('shutter-button',st,{press:1,zoom:6});

 /* ---- speaker ---- */
 const sp=new T.Group;sp.add(rb(4.2,8,.02,1.4,PLAIN,.005));for(const x of [-1.1,1.1])for(let i=0;i<4;i++)put(sp,k.cyl(.62,.03,HOLE,{seg:20}),x,(1.5-i)*1.95,.01);put(LL,sp,.5,19.1,.01);k.part('speaker',sp,{zoom:6});

 /* ---- covers. Hinge at the top, they swing out and up ---- */
 const cover=(id,d,side,hy,w,ly,nub,mark)=>{const px=side*BW,g=k.group(root,px,hy,0),pv=[px,hy],S=cuts(d.s[0]+.16,d.s[1]-.16,.7,[w[0],w[1]]),Z=cuts(d.z[0]+.16,d.z[1]-.16,3,[w[2],w[3]]);
  g.add(wall(S,Z,GRIP,{off:.03,pv,holes:[w]}));g.add(wall(S,Z,'#17181a',{off:-1.3,pv}));
  /* edge of the cover */
  for(const z of [Z[0],Z.at(-1)]){const pos=[],uv=[],idx=[];S.forEach((s,i)=>{const p=at(s);for(const o of [.03,-1.3]){pos.push(p[0]+p[2]*o-px,p[1]+p[3]*o-hy,z);uv.push(0,0)}if(i)idx.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1)});g.add(surf(pos,uv,null,idx,mk('#2a2c2f')))}
  for(const s of [S[0],S.at(-1)]){const p=at(s),a=[p[0]+p[2]*.03-px,p[1]+p[3]*.03-hy],b=[p[0]-p[2]*1.3-px,p[1]-p[3]*1.3-hy];g.add(surf([...a,Z[0],...b,Z[0],...a,Z.at(-1),...b,Z.at(-1)],[0,0,0,0,0,0,0,0],null,[0,1,2,2,1,3],mk('#2a2c2f')))}
  /* rubber ring inside */
  {const m=[],n=[];const a=S.filter(s=>s>S[0]+1.6&&s<S.at(-1)-1.6);for(const s of a){const p=at(s);m.push([p[0]-p[2]*1.7-px,p[1]-p[3]*1.7-hy,Z[0]+1.5]);n.push([p[0]-p[2]*1.7-px,p[1]-p[3]*1.7-hy,Z.at(-1)-1.5])}g.add(line([...m,...n.reverse()],.42,'#0c0d0e',true))}
  const f=k.face(g,side>0?'rear':'front',0,ly-hy,0),zc=(w[2]+w[3])/2,W=w[3]-w[2],Hh=w[1]-w[0],x=side>0?-zc:zc,l=new T.Group;put(f,l,x,0,0);pit(l,W+.3,Hh+.3,1.25,'#1c1d20');l.add(rim(W-.5,Hh-.5,W+1,Hh+1,2.2,'#1b1c1f',.1));
  const nb=new T.Group;put(l,nb,0,-.2,-1.2);nb.add(k.loft([[-nub/2,.0],[nub/2,.0]].map(([X])=>({x:X,pts:[[-nub*.48,0],[nub*.48,0],[nub*.4,1.35],[nub*.05,1.75],[-nub*.42,.9]]})),'#35373b'));
  const tr=k.plate([[-.75,.45],[.75,.45],[0,-.5]],.04,'#141517',.005);put(nb,tr,0,nub*.24,1.53);
  k.part(id,g,{zoom:9,at:[0,ly-hy,zc],n:[side,0,0]});return g};
 const bg=cover('battery-cover',BAT,-1,10.2,bW,-26,7.4),ug=cover('usb-cover',USB,1,-30,uW,-36.3,6.4);
 /* seams of the covers */
 const seam=(d,flip)=>{const a=flip?d.s[1]:d.s[0],b=flip?d.s[0]:d.s[1],p=(s,z)=>{const q=at(s);return [q[0]+q[2]*.02,q[1]+q[3]*.02,z]},L=[],[z0,z1]=d.z,q=1.8,D=Math.sign(b-a),e0=a+D*q;for(let i=0;i<=40;i++)L.push(p(b+(e0-b)*i/40,z0));for(let i=1;i<=6;i++){const w=i/6*Math.PI/2;L.push(p(e0-D*q*Math.sin(w),z0+q*(1-Math.cos(w))))}for(let i=1;i<=6;i++)L.push(p(a,z0+q+(z1-z0-2*q)*i/6));for(let i=1;i<=6;i++){const w=i/6*Math.PI/2;L.push(p(e0-D*q*Math.cos(w),z1-q+q*Math.sin(w)))}for(let i=1;i<=40;i++)L.push(p(e0+(b-e0)*i/40,z1));for(let i=1;i<8;i++)L.push(p(b,z1+(z0-z1)*i/8));return line(L,.11,'#0b0c0d',true)};
 root.add(seam(BAT,1),seam(USB,0));

 /* ---- battery compartment ---- */
 const cav=(x0,x1,ya,yb,za,zb2,m)=>{const o=k.mesh(new T.BoxGeometry(x1-x0,ya-yb,zb2-za),mk(m,{side:T.BackSide,shadowSide:null}));return put(root,o,(x0+x1)/2,(ya+yb)/2,(za+zb2)/2)};
 cav(-24.9,13,9.6,-41,-7.4,8.9,'#0e0f10');root.add(wall(cuts(BAT.s[0],sL(-40.8),.7,[]),[-7.6,9.1],mk('#17181a'),{off:-2.2}));
 const bat=new T.Group;put(root,bat,-22.4,-13.6,2.1);{const b=k.box(34,43,11.6,'#121315');put(bat,b,17,0,0);const e=k.box(.12,42.2,10.8,'#1d1f22');put(bat,e,-.02,0,0);const tb=k.box(.35,9,6,'#26282c');tb.rotation.z=-.32;put(bat,tb,-.9,-11.4,0);}k.part('battery',bat,{zoom:9,n:[-1,0,0],at:[0,4,0]});
 const sd=new T.Group;put(root,sd,-23.6,-29.6,-5.5);{put(sd,k.box(1.2,14,2.4,'#3a3d41'),.6,0,0);put(sd,k.box(.1,11.4,1.1,HOLE),-.02,0,0);const c=k.box(1.4,11,.75,'#17181a');put(sd,c,-.35,0,0);put(sd,k.box(.1,11,.76,k.mat('#c9a552',{metalness:.6,roughness:.35})),-1.05,0,0)}k.part('microsd-slot',sd,{zoom:6,n:[-1,0,0]});
 for(const z of [-5.6,7])put(root,k.box(1.4,.9,1.6,k.mat('#e07a1c',{emissive:'#e07a1c',emissiveIntensity:.15})),-23.6,8.8,z);
 /* ---- USB port ---- */
 cav(17.5,24.9,-30.6,-43.2,-7.4,8.8,'#0e0f10');root.add(wall(cuts(sR(-43),USB.s[1],.7,[]),[-7.8,9.2],mk('#17181a'),{off:-2.2}));for(const z of [-5.4,6.8])put(root,k.box(1.4,.9,1.4,k.mat('#e07a1c',{emissive:'#e07a1c',emissiveIntensity:.15})),23.6,-31.2,z);
 {const f=k.face(root,'rear',18.2,-37.4,0),g=new T.Group;g.add(rb(13,9,.6,3,'#1b1c1f',.1));const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=8;put(g,u,0,0,.6);put(f,g,-.7,0,0);k.part('usb-port',g,{zoom:8,el:-.42,az:-.5})}

 /* ---- underside ---- */
 {const s=glassShape(36,20.9,5,5),pan=glassShape(31.4,13.2,4.4,4.4);s.holes.push(new T.Path(pan.getPoints(10)));put(BO,k.ext(s,1.05,GRIP,.18),0,-.05,-1.05);put(BO,rim(31.2,13,31.8,13.6,4.4,'#0f1012',.02,4.6),0,.3,-.02);
  const fl=glassShape(31.4,13.2,4.4,4.4),hole=(w,h,r,x,y)=>{const q=glassShape(w,h,r,r).getPoints(6).map(p=>new T.Vector2(p.x+x,p.y+y));fl.holes.push(new T.Path(q))};
  const qr=[];for(const x of [-11.5,11.5]){hole(3.5,3.9,.5,x,4.1);hole(3.5,3.9,.5,x,-4.1);hole(4.1,1.7,.85,x,0);qr.push(x)}const c=new T.Path;c.absarc(0,0,3.2,0,Math.PI*2);fl.holes.push(c);
  const base=new T.Group;base.add(k.ext(fl,1,'#33353a',.05));put(BO,base,0,.3,-1.7);
  const pk=new T.Group;for(const x of qr){for(const y of [-4.1,4.1]){const b=pit(pk,3.7,4.1,3,'#2b2d30');b.position.set(x,y,-1.6);const w=k.box(1,3.8,2.2,'#3e4045');w.rotation.y=x>0?-.5:.5;put(pk,w,x+(x>0?1.5:-1.5),y,-1.4)}put(pk,rb(4.4,2,.1,1,HOLE,.02),x,0,-1.2)}put(BO,pk,0,.3,-.7);k.part('quick-release-mount',base,{zoom:7,el:0,az:0});k.part('quick-release-mount',pk,{zoom:7});
  const th=new T.Group;put(th,k.tube(3.9,3.7,3.15,.25,'#303236'),0,0,-.1);const tu=k.mesh(new T.CylinderGeometry(3.2,3.2,6,40,1,true),mk('#2c2e31',{metalness:.7,roughness:.4}));tu.rotation.x=Math.PI/2;put(th,tu,0,0,-3);for(let i=0;i<5;i++)put(th,k.mesh(new T.TorusGeometry(3.1,.16,6,40),k.mat('#54575c',{metalness:.7,roughness:.35})),0,0,-.8-i*1.1);put(th,k.cyl(3.2,.1,HOLE),0,0,-6);put(BO,th,0,.55,-.68);k.part('tripod-mount',th,{zoom:6});
  const pin=(x,y)=>{const g=new T.Group;g.add(k.ring(1.12,.98,.05,'#1b1c1e'));g.add(k.cyl(.96,.16,k.mat('#6a6e74',{metalness:.7,roughness:.35})));return put(BO,g,x,y,-.7)};
  const pp=new T.Group;put(BO,pp,0,0,0);for(const [x,y] of [[-2.2,5.4],[2.2,5.4]])pp.add(pin(x,y));k.part('connector-pins',pp,{zoom:6});for(const [x,y] of [[-3.3,-4.8],[3.2,-4.8]])pin(x,y);
  const li=k.plate([[-5.35,.65],[5.35,.65],[4.2,-.65],[-4.2,-.65]],.95,LIGHT,.05);put(BO,li,0,9.85,-.9);k.part('indicator-light',li,{zoom:7})}
 X6.door.set=v=>{bg.rotation.z=-1.62*v;ug.rotation.z=1.45*v};X6.door.set(0)};

