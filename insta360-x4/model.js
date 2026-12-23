/* Insta360 X4, 3D model. Scale: 0.1 unit per mm. Body 46 x 123.6 x 26.3 mm, 37.6 mm deep with lenses (maker's figures).
   All numbers are millimetres, measured from the five square-on drawings on page 4 of the manual (sharper copies: online manual, Introduction).
   +z is the touchscreen side, +x the side with the power and quick buttons. */
const X4={door:{open:'Take the battery out, open the USB cover',close:'Put the battery back, close the USB cover',set(){}}};
X4.build=k=>{
 const T=k.T,put=k.put,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 /* ---- finishes ---- */
 const weave=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.moveTo(x,y-8);g.lineTo(x+8,y);g.lineTo(x,y+8);g.lineTo(x-8,y);g.fill()}});
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.72,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const GRIP=mk('#1b1d1f',{bumpMap:weave,bumpScale:.012}),FRAME=mk('#1e2022',{roughness:.55}),FACE=mk('#24262a',{roughness:.5,metalness:.25}),FACET=mk('#26282c',{roughness:.42,metalness:.3,flatShading:true}),PLAIN='#1c1e20',HOLE='#050506',PIT=k.mat('#020203',{roughness:1,metalness:0,envMapIntensity:0}),MATT={roughness:1,metalness:0,envMapIntensity:.1},KEY='#25272a',ORANGE=k.mat('#d8640c',{emissive:'#d8640c',emissiveIntensity:.1}),LIGHT=k.mat('#0a7fa6',{emissive:'#0a9ed0',emissiveIntensity:.45});
 const TOP=61.8,BOT=-61.8,ZB=11.9;

 /* ---- body skin. s runs round the body from the middle of the top, over the +x side, to the bottom and back.
    Two outlines are blended: A, the widest line in the middle of the side, and B, the edge of the front and back plate. ---- */
 const AR=13*Math.PI/2,BR=16*Math.acos(10/16),seg=[10,AR,98.1,BR,17],P=2*seg.reduce((a,b)=>a+b),HP=P/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),PI=Math.PI;
 const half=s=>{                                                   /* s in 0..HP -> [ax,ay,nx,ny,bx,by,isBottom] */
  if(s<10)return [s,TOP,0,1,s*.99,58.9,0];s-=10;
  if(s<AR){const a=s/13,S=Math.sin(a),C=Math.cos(a);return [10+13*S,48.8+13*C,S,C,9.9+9.8*S,49.1+9.8*C,0]}s-=AR;
  if(s<98.1)return [23,48.8-s,1,0,19.7,49.1-s*98.4/98.1,0];s-=98.1;
  if(s<BR){const a=s/16,b=s/BR*Math.PI/2;return [7+16*Math.cos(a),-49.3-16*Math.sin(a),Math.cos(a),-Math.sin(a),9.9+9.8*Math.cos(b),-49.3-9.6*Math.sin(b),(s/BR)**2]}s-=BR;
  return [17-s,BOT,0,-1,9.9*(1-s/17),-58.9,1]};
 const at=s=>{s=(s%P+P)%P;if(s<=HP)return half(s);const p=half(P-s);return [-p[0],p[1],-p[2],p[3],-p[4],p[5],p[6]]};
 const wS=z=>{z=Math.abs(z);if(z<=9.4)return .5*(z/9.4)**2;const t=Math.min(1,(z-9.4)/(ZB-9.4));return .5+.5*(1-Math.sqrt(1-t*t))},wB=z=>{z=Math.abs(z);return z<=7.8?0:z<=9.4?.4*(z-7.8)/1.6:.4+.6*(1-Math.sqrt(Math.max(0,1-((z-9.4)/(ZB-9.4))**2)))};
 const pt=(s,z,off=0)=>{const p=at(s),w=wS(z)*(1-p[6])+wB(z)*p[6];return [p[0]+(p[4]-p[0])*w+p[2]*off,p[1]+(p[5]-p[1])*w+p[3]*off,z]};
 const sR=y=>10+AR+48.8-y,sL=y=>P-sR(y);     /* s of a height on the right and left side */

 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 /* grid of rows; each row a list of points */
 const grid=(rows,m,uvs,skip)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){if(skip?.(j,i))continue;const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const cuts=(a,b,step,more=[])=>{const v=[a,b,...more.filter(q=>q>a&&q<b)],n=Math.ceil((b-a)/step);for(let i=1;i<n;i++)v.push(a+(b-a)*i/n);return [...new Set(v.map(q=>+q.toFixed(4)))].sort((p,q)=>p-q)};
 /* where a part sits: root, or the face of one side (so a button can move straight in) */
 const I=p=>p,onR=(y,z=0)=>p=>[-(p[2]-z),p[1]-y,p[0]-23],onL=(y,z=0)=>p=>[p[2]-z,p[1]-y,-p[0]-23];
 const wall=(S,Z,m,{holes=[],off=0,f=I}={})=>grid(Z.map(z=>S.map(s=>f(pt(s,z,off)))),m,Z.map(z=>S.map(s=>[s/.85,z/.85])),(j,i)=>{const s=(S[i]+S[i+1])/2,z=(Z[j]+Z[j+1])/2;return holes.some(h=>s>h[0]&&s<h[1]&&z>h[2]&&z<h[3])});
 /* rounded rectangle as points [s,z] round a middle, and the plain rectangle around it with matching points */
 const rr=(s,z,h,w,r,sq)=>{const o=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=8;i++){const t=(q+i/8)*PI/2,C=Math.cos(t),S=Math.sin(t),e=sq?1/Math.max(Math.abs(C),Math.abs(S)):1;o.push([s+a*(h/2-r)+r*C*e,z+b*(w/2-r)+r*S*e])}o.push(o[0]);return o};
 const mixr=(a,b,n)=>[...Array(n+1)].map((_,j)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*j/n,p[1]+(b[i][1]-p[1])*j/n]));
 /* the flat of a rounded rectangle, in rows across the body so it follows the curve of the side */
 const fill=(s,z,h,w,r,off,m,f)=>{const rows=[],uv=[],C=[];for(let i=0;i<=6;i++)C.push([-h/2+r-r*Math.cos(i/6*PI/2),r-r*Math.sin(i/6*PI/2)]);const M=cuts(-h/2+r,h/2-r+1e-3,1.5).slice(1,-1).map(q=>[q,0]),L=[...C,...M,...C.map(([a,b])=>[-a,b]).reverse()].reverse();
  for(const [ds,i] of L){const a=[],b=[];for(let c=0;c<=10;c++){const q=z+(w/2-i)*(c/5-1);a.push(f(pt(s+ds,q,off)));b.push([(s+ds)/.85,q/.85])}rows.push(a);uv.push(b)}return grid(rows,m,uv)};
 /* a hole with rounded corners: corner filler, inner wall and floor */
 const slot=(g,s,z,h,w,r,d,{m=GRIP,f=I,floor='#0c0d0e',off=0,wallM='#1b1c1f',lip=0}={})=>{const a=rr(s,z,h,w,r),b=rr(s,z,h,w,r,1);g.add(grid(mixr(b,a,2).map(q=>q.map(p=>f(pt(...p,off)))),m,mixr(b,a,2).map(q=>q.map(p=>[p[0]/.85,p[1]/.85]))));
  g.add(grid([off,off-d].map(o=>a.map(p=>f(pt(...p,o)))),mk(wallM)));if(floor)g.add(fill(s,z,h,w,r,off-d,mk(floor),f));return a};
 /* a raised plate that follows the body, with a softened edge */
 const plate=(g,s,z,h,w,r,off,dep,m,f=I,e=.25)=>{const R=(i,o)=>rr(s,z,h-2*i,w-2*i,Math.max(.05,r-i)).map(p=>f(pt(...p,o)));g.add(grid([R(0,off-dep),R(0,off-e),R(e*.3,off-e*.3),R(e,off)],m));g.add(fill(s,z,h-2*e,w-2*e,Math.max(.05,r-e),off,m,f));return g};
 const line=(pts,r=.1,m='#0c0d0f',closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 const loop=(s,z,h,w,r,off=.02,f=I)=>line(rr(s,z,h,w,r).slice(0,-1).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.01).map(p=>f(pt(...p,off))),.1,'#0c0d0f',1);

 /* ---- openings in the side, [s0,s1,z0,z1] ---- */
 const R=(s,z,h,w)=>[s-h/2,s+h/2,z-w/2,z+w/2],BY=-21.05,BH=62.9,UY=20.75,UH=15.4;
 const holes=[R(sR(43.75),0,5.5,6.1),R(sR(20.6),0,7.2,1.2),R(sL(43.75),0,5.5,6.1),R(sL(22.65),0,19.2,13.8),R(sL(BY),0,BH,15.4),[HP-16.3,HP+16.3,-6.7,6.7]];
 const hs=holes.flatMap(h=>[h[0],h[1]]),hz=holes.flatMap(h=>[h[2],h[3]]),isl=[sR(7),sR(-25.4)],SS=cuts(0,P,.8,[...hs,...isl]),ZZ=cuts(-7.8,7.8,1.3,hz);
 root.add(wall(SS,ZZ,GRIP,{holes:[...holes,[...isl,-9,9],[HP-17,HP+17,-9,9]]}));
 root.add(wall(SS.filter(s=>s>=isl[0]-.01&&s<=isl[1]+.01),ZZ,FRAME));
 root.add(wall(SS.filter(s=>s>=HP-17.2&&s<=HP+17.2),ZZ,FRAME,{holes}));
 const S2=cuts(0,P,.8);for(const q of [1,-1]){const Z=[7.8,8.3,8.8,9.4,9.9,10.4,10.8,11.15,11.4,11.6,11.7,ZB].map(z=>z*q);root.add(wall(S2,Z,FRAME));for(const z of [7.8,9.4])root.add(line(cuts(0,P-.6,1).map(s=>pt(s,z*q,.01)),z==7.8?.07:.09,'#0c0d0f',1));root.add(line(cuts(0,P-.6,1).map(s=>{const p=at(s);return [p[4]-p[2]*.1,p[5]-p[3]*.1,ZB*q]}),.1,'#0c0d0f',1))}
 /* outlines of the pads: microphone pads on both sides, speaker pad, edge of the long panels */
 for(const [q,h,w] of [[sR(43.85),20.6,13.2],[sL(43.85),20.6,13.2],[sR(20.6),21.2,13.7]])root.add(loop(q,0,h,w,2.2,.06));
 for(const q of [sR(-55.8),sL(-55)])root.add(line(cuts(-7.4,7.4,1).map(z=>pt(q+(q<HP?-1:1)*Math.max(0,Math.abs(z)-4.4)**2/3,z,.02))));

 /* ---- front and back plate. Both stand out 1.25 mm; the front one lies lower around the screen ---- */
 const LY=41,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)},rise=y=>.35+.9*Math.max(sm((y-18.5)/8),sm((-42.6-y)/5.5)),bump=(q,y,e)=>(q>0?rise(y):1.25)*sm(e/3.3);
 /* back plate: slanted grooves, 3.66 mm apart, with a finer edge halfway, as in the drawing */
 const groove=hgt=>canvas(1024,3072,(g,w,h)=>{const M=w/40;g.fillStyle=hgt?'#fff':'#26282b';g.fillRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.scale(M,-M);
  const clip=new Path2D;clip.moveTo(-18.4,22.4);clip.lineTo(18.4,22.4);clip.lineTo(18.4,-49);clip.quadraticCurveTo(18.4,-57.9,8,-57.9);clip.lineTo(-8,-57.9);clip.quadraticCurveTo(-18.4,-57.9,-18.4,-49);clip.closePath();clip.rect(-3.7,-17.5,7.4,29.2);clip.rect(-3.7,-44.6,7.4,2.2);for(const [y,q] of [[19.8,1.9],[-50.7,2.1]]){clip.moveTo(q,y);clip.arc(0,y,q,0,7)}g.clip(clip,'evenodd');
  for(let n=-1;n<30;n++){const c=35.5-3.66*n,L=(d,wd,st)=>{g.strokeStyle=st;g.lineWidth=wd;g.beginPath();g.moveTo(-30,-30+c+d);g.lineTo(30,30+c+d);g.stroke()};
   for(let i=0;i<9;i++)L(-.45-i*.16,.14,hgt?`rgba(0,0,0,${.55-i*.06})`:`rgba(8,9,10,${.3-i*.033})`);L(-1.83,.1,hgt?'rgba(0,0,0,.5)':'rgba(8,9,10,.55)');L(0,.62,hgt?'#000':'#101113')}g.restore()});
 const BACK=mk('#ffffff',{map:groove(0),bumpMap:groove(1),bumpScale:.03,roughness:.55,metalness:.2});BACK.map.encoding=T.sRGBEncoding;
 const cap=(q,m)=>{const S=cuts(0,P,1.1),L=40,rows=[];for(let j=0;j<=L;j++)rows.push(S.map(s=>{const p=at(s),u=1-j/L,x=p[4]*u,y=p[5]*u,edge=Math.min(19.7-Math.abs(x),58.9-y);return [x,y,q*(ZB+bump(q,y,Math.min(edge,j*.9)))]}));return grid(rows,m,rows.map(r=>r.map(([x,y])=>[.5-x/40,.5+y/120])))};
 root.add(cap(1,FACE),cap(-1,BACK));
 const F=k.face(root,'left',0,0,ZB),B=k.face(root,'right',0,0,-ZB),RR=k.face(root,'rear',23,0,0),LL=k.face(root,'front',-23,0,0),BO=k.face(root,'bottom',0,BOT,0),rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);

 /* ---- lens, same on both sides ---- */
 const lens=(f,id,rid)=>{const g=k.group(f,0,LY,1.23);g.add(k.ring(16.55,16.25,.05,'#0b0c0d'));
  const base=new T.Group,A=a=>a*PI/180;g.add(base);base.add(k.ring(15.6,12.2,.3,PLAIN));
  const arcs=(r1,r0,a,b,d,m,z)=>{const s=new T.Shape;s.absarc(0,0,r1,A(a),A(b),false);s.absarc(0,0,r0,A(b),A(a),true);return put(base,k.ext(s,d,m,.1),0,0,z)};
  for(const [a,b] of [[-10,70],[110,190],[232,308]])arcs(14.2,12.2,a,b,1.35,'#212326',.2);for(const [a,b] of [[70.5,109.5],[190.5,231.5],[308.5,349.5]])arcs(13.2,12.2,a,b,1.1,'#17181a',.2);
  const o=new T.Group;g.add(o);const bk=k.mat('#08090b',{roughness:.35}),sh=k.mat('#15181b',{roughness:.25,metalness:.5});
  const prof=(pts,m,to=o)=>{const e=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),72);e.rotateX(PI/2);const w=k.mesh(e,m);w.material=w.material.clone();w.material.side=T.DoubleSide;w.castShadow=false;to.add(w);return w};
  prof([[12.95,1.3],[12.95,1.7],[12.8,1.85],[12.35,1.95],[12.2,2.25],[11.4,2.4],[11.1,2.35],[10.9,2]],k.mat('#1a1c1e',{roughness:.6,metalness:.2}),base);
  /* front element as you see it from outside: coated outer part, light ring, inner lens with fine rings */
  const eye=canvas(512,512,(q,w)=>{const c=w/2,G=(r,st)=>{const e=q.createRadialGradient(c,c,0,c,c,r*c);st.forEach(([o,v])=>e.addColorStop(o,v));q.fillStyle=e;q.beginPath();q.arc(c,c,r*c,0,7);q.fill()};G(1.42,[[0,'#050607'],[.45,'#07100f'],[.55,'#10231c'],[.62,'#1d2f28'],[.69,'#33272f'],[1,'#0a0a10']]);G(.6,[[0,'#0a0d08'],[.45,'#181c10'],[.8,'#1b2a18'],[1,'#0a1510']]);q.lineWidth=2;for(const [r,v,l] of [[.625,'#a9b6b4',7],[.5,'#3d5a48',2],[.44,'#2f4a3a',1.5],[.37,'#2a4034',1.5]]){q.strokeStyle=v;q.lineWidth=l;q.beginPath();q.arc(c,c,r*c,0,7);q.stroke()}G(.26,[[0,'#020303'],[.55,'#171210'],[.85,'#4a3a33'],[1,'#22292c']])});
  const dome=(r,h,z,m)=>{const Q=(r*r+h*h)/(2*h),p=[];for(let i=0;i<=24;i++){const a=Math.asin(r/Q)*(1-i/24);p.push([Math.sin(a)*Q,z+h-Q+Math.cos(a)*Q])}const e=prof(p,m),V=e.geometry.attributes.uv,W=e.geometry.attributes.position;for(let i=0;i<W.count;i++)V.setXY(i,.5+W.getX(i)/r/2,.5+W.getY(i)/r/2);return e};
  prof([[10.95,2],[10.8,2.4],[10.6,2.45]],bk);const em=mk('#ffffff',{map:eye,roughness:.16,metalness:.15,envMapIntensity:.35});eye.encoding=T.sRGBEncoding;dome(10.55,2.25,2.15,em);
  put(o,k.ring(3.1,2.6,.2,sh),0,0,4.2);dome(2.6,.45,4.2,k.mat('#040506',{roughness:.05,metalness:.6,envMapIntensity:.6}));
  const gl=dome(10.7,3.3,2.35,k.mat('#3f5a56',{roughness:.02,metalness:.1,transparent:true,opacity:.16,envMapIntensity:.55}));gl.renderOrder=3;gl.material.depthWrite=false;gl.receiveShadow=false;
  k.part(rid,base,{zoom:7,az:-.5,n:[0,0,1],at:[0,-13.4,1.4]});k.part(id,o,{zoom:7,az:-.35})};
 lens(F,'lens-front','lens-ring');lens(B,'lens-rear','lens-ring');

 /* ---- touchscreen side ---- */
 const mf=new T.Group;mf.add(k.ring(1,.8,.05,'#17181b'));mf.add(k.cyl(.8,.05,PIT));put(F,mf,0,23,.98);k.part('mic-front',mf,{zoom:5});
 const scr=new T.Group;put(F,scr,0,-12.2,.0);put(scr,k.box(39.3,61.5,.36,'#0b0c0d'),0,0,.18);put(scr,k.box(39,61.2,.4,k.mat('#07080a',{roughness:.22,metalness:0,envMapIntensity:.35})),0,0,.2);
 const disp=k.screen(33.9,53.7,880,X4S.draw);put(scr,disp,0,.85,.42);const nm=k.text('Insta360',{h:1.9,color:'#9a9ea4'});put(scr,nm,0,-28.5,.42);k.part('touchscreen',scr,{zoom:12,az:-.12,el:.05});
 const tap=(id,x,draw)=>{const g=new T.Group,pad=k.mesh(new T.PlaneGeometry(9,7),new T.MeshStandardMaterial({color:'#8a8d92',transparent:true,opacity:0,depthWrite:false}));pad.castShadow=pad.receiveShadow=false;put(g,pad,0,0,.03);draw(g);put(F,g,x,-50.6,1.27);k.part(id,g,{zoom:6,az:-.12})},WH=k.mat('#c9cdd2',{roughness:.5});
 tap('shutter-button',-9.75,g=>g.add(k.ring(1.6,1.32,.04,WH)));
 tap('lens-button',9.9,g=>{const fr=(w,h,r,t)=>{const s=new T.Shape,p=(q,w,h,r)=>{const x=w/2,y=h/2;q.moveTo(-x+r,-y);q.lineTo(x-r,-y);q.absarc(x-r,-y+r,r,-PI/2,0);q.lineTo(x,y-r);q.absarc(x-r,y-r,r,0,PI/2);q.lineTo(-x+r,y);q.absarc(-x+r,y-r,r,PI/2,PI);q.lineTo(-x,-y+r);q.absarc(-x+r,-y+r,r,PI,PI*1.5)};p(s,w,h,r);const i=new T.Path;p(i,w-2*t,h-2*t,Math.max(.05,r-t));s.holes.push(i);return k.ext(s,.04,WH,0)};
  put(g,fr(2.6,2,.55,.27),-.45,-.35,0);const L=[[-.75,.75],[-.45,1.15],[1.25,1.15],[1.62,.75],[1.62,-.55],[1.3,-.85]];for(let i=0;i<5;i++){const [a,b]=[L[i],L[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),m=k.box(d+.2,.27,.04,WH);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(g,m,(a[0]+b[0])/2,(a[1]+b[1])/2,.02)}});
 const lf=k.plate([[-3.3,-.68],[3.3,-.68],[2.55,.62],[-2.55,.62]],.14,LIGHT,.04);put(F,lf,0,-58.2,.12);k.part('indicator-light',lf,{zoom:6});

 /* ---- on the back plate: microphone hole, label, light and vent hole ---- */
 const dot=(id,y,rr)=>{const g=new T.Group;g.add(k.ring(rr+.2,rr,.05,'#17181b'));g.add(k.cyl(rr,.05,PIT));put(B,g,0,y,1.27);k.part(id,g,{zoom:5})};dot('mic-rear',19.8,.6);dot('vent-hole',-50.7,.5);
 const pl=new T.Group;pl.add(rb(6.2,27.7,.2,1.3,'#141517',.04));put(pl,rb(5.6,27.1,.12,1.1,'#2b2e31',.04),0,0,.14);const nb=k.text('Insta360  X4',{h:3.2,color:'#a4a9af'});nb.rotation.z=-PI/2;put(pl,nb,0,0,.28);put(B,pl,0,-2.85,1.24);
 const lr=new T.Group;lr.add(rb(6.6,1.75,.08,.87,'#101113',.02));lr.add(rb(6.1,1.25,.16,.62,LIGHT,.04));put(B,lr,0,-43.5,1.25);k.part('indicator-light',lr,{zoom:6});

 /* ---- sides: microphones and speaker slot ---- */
 const mic=(id,s,right)=>{const g=new T.Group,d=right?1:-1;slot(g,s,0,5.5,6.1,1.2,1.1,{floor:'#1d1f21'});slot(g,s+d*1.75,0,1.9,5.9,.94,.9,{off:-.5,floor:HOLE,m:mk('#202225')});root.add(g);const p=at(s);k.part(id,g,{zoom:5,n:[d,0,0],at:[p[0],p[1],0]})};
 mic('mic-right',sR(43.75),1);mic('mic-left',sL(43.75),0);
 {const g=new T.Group;slot(g,sR(20.6),0,7.2,1.2,.59,1.6,{floor:HOLE});root.add(g);k.part('speaker',g,{zoom:6,n:[1,0,0],at:[23,20.6,0]})}

 /* ---- power and quick button on one island ---- */
 /* the lower part of the island is the quick button; the drawing shows no seam between them */
 const ink=(w,f)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:canvas(192,192,g=>{g.clearRect(0,0,192,192);g.strokeStyle='#0c0d0e';g.lineWidth=13;g.lineCap='round';f(g)}),transparent:true,depthWrite:false}));m.userData.ink=1;return m};
 const qb=new T.Group;plate(qb,sR(-9.2),0,30.8,14.2,3.3,.35,.9,mk('#1f2124'),onR(-9.2));qb.add(line(rr(sR(-.65),0,12.6,12.9,2.6).slice(0,-1).map(p=>onR(-9.2)(pt(...p,.36))),.12,'#0c0d0f',1));put(qb,ink(3.4,g=>{g.beginPath();g.ellipse(96,90,40,50,0,0,7);g.stroke();g.beginPath();g.moveTo(104,146);g.lineTo(148,146);g.moveTo(104,146);g.lineTo(96,120);g.stroke()}),0,-8.1,.4);put(RR,qb,0,-9.2,0);k.part('quick-button',qb,{press:1,zoom:7,n:[0,0,1],at:[0,-8.1,.4]});
 const pw=new T.Group;plate(pw,sR(-.65),0,10.9,10.6,1.9,.85,.9,mk(KEY),onR(-.65));put(pw,ink(3.6,g=>{g.beginPath();g.arc(96,102,58,-PI/2+.55,PI*1.5-.55);g.stroke();g.beginPath();g.moveTo(96,30);g.lineTo(96,88);g.stroke()}),0,0,.88);put(RR,pw,0,-.65,0);k.part('power-button',pw,{press:1,zoom:6});

 /* ---- battery: the cover is the outside of the battery itself ---- */
 const cav=(x0,x1,ya,yb,za,zb,m)=>{const o=k.mesh(new T.BoxGeometry(x1-x0,ya-yb,zb-za),mk(m,{side:T.BackSide,shadowSide:null,...MATT}));return put(root,o,(x0+x1)/2,(ya+yb)/2,(za+zb)/2)};
 slot(root,sL(BY),0,BH,15.4,3.5,3,{floor:null,m:FRAME});cav(-21.7,13,9.8,-51.9,-7.7,7.7,'#0e0f10');
 const bt=new T.Group;root.add(bt);{const g=bt,s=sL(BY),h=BH-.3,w=15.1,lh=[[sL(-3.2),1],[sL(-38.6),-1]],HH=lh.map(([q])=>R(q,0,6.4,6.2)),S=cuts(s-h/2+3.5,s+h/2-3.5,1.6,HH.flatMap(q=>[q[0],q[1]])),Z=cuts(-w/2,w/2,1.2,HH.flatMap(q=>[q[2],q[3]]));
  g.add(wall(S,Z,GRIP,{off:.02,holes:HH}));for(const d of [1,-1]){const e=d>0?s+h/2-3.5:s-h/2+3.5,rows=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-3.5+3.5*Math.cos(a);rows.push(Z.map(z=>pt(e+d*3.5*Math.sin(a),z/(w/2)*wz,.02)))}if(d>0)rows.reverse();g.add(grid(rows,GRIP,rows.map(r=>r.map(p=>[p[1]/.85,p[2]/.85]))))}
  const rim=rr(s,0,h,w,3.5);g.add(grid([.02,-1.8].map(o=>rim.map(p=>pt(...p,o))),mk('#2a2c2f')));g.add(fill(s,0,h,w,3.5,-1.8,mk('#17181a'),I));g.add(line(rr(s,0,h-1.6,w-1.6,2.8).slice(0,-1).map(p=>pt(...p,-2.3)),.5,'#0c0d0e',1));
  for(const [q,d] of lh){slot(g,q,0,6.4,6.2,1.1,1.3,{floor:'#1a1b1e'});plate(g,q+(d>0?.2:-.4),0,2.2,5.4,.6,.1,1.3,mk('#37393d'),I,.3);plate(g,s-d*(h/2+.2),0,1.6,6,.4,-1,.7,mk('#2a2c2f'),I,.15)}
  put(g,k.box(33,58.6,12.6,k.mat('#141517',MATT)),-3.3,BY,0);put(g,k.box(20,44,12.7,'#1f2124'),-4,BY,0)}
 k.part('battery',bt,{zoom:12,n:[-1,0,0],at:[-23,BY,0]});
 const sd=new T.Group;{put(sd,k.box(1.2,9.4,2.4,'#3a3d41'),.6,0,0);put(sd,k.box(.1,7.6,1.1,HOLE),-.02,0,0)}put(root,sd,-17,-38.7,-2.4);k.part('microsd-slot',sd,{zoom:9,n:[-1,0,0],az:.8,el:.1});
 for(const y of [9.2,-51.3])put(root,k.box(1.2,.8,5,ORANGE),-21,y,0);

 /* ---- USB port and its cover, hinged at the top (the manual only says that a metal bar holds it) ---- */
 slot(root,sL(22.65),0,19.2,13.8,1.2,4.6,{floor:'#101113',m:FRAME});
 {const g=k.group(root,-22,30.4,0),f=p=>[p[0]+22,p[1]-30.4,p[2]],s=sL(UY),h=UH,w=13.5,q=1.3,lh=R(sL(19),0,6.3,6.2),S=cuts(s-h/2+q,s+h/2,1.2,[lh[0],lh[1]]),Z=cuts(-w/2,w/2,1.2,[lh[2],lh[3]]);
  g.add(wall(S,Z,GRIP,{off:.02,f,holes:[lh]}));{const e=s-h/2+q,rows=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-q+q*Math.cos(a);rows.push(Z.map(z=>f(pt(e-q*Math.sin(a),z/(w/2)*wz,.02))))}g.add(grid(rows,GRIP,rows.map(r=>r.map(p=>[p[1]/.85,p[2]/.85]))))}
  const rows=[[h/2,.02],[h/2+1.9,-1.1],[h/2+3.6,-1.25]].map(([d,o])=>Z.map(z=>f(pt(s+d,z,o)))).reverse();g.add(grid(rows,GRIP,rows.map(r=>r.map(p=>[p[1]/.85,p[2]/.85]))));g.add(line(cuts(-w/2,w/2,1).map(z=>f(pt(s+h/2,z,.03)))));
  const rim=rr(s,0,h,w,q);g.add(grid([.02,-1.4].map(o=>rim.map(p=>f(pt(...p,o)))),mk('#2a2c2f')));g.add(fill(s,0,h,w,q,-1.4,mk('#17181a'),f));g.add(line(rr(s-.4,0,h-4,w-3,2).slice(0,-1).map(p=>f(pt(...p,-1.9))),.5,'#0c0d0e',1));
  slot(g,sL(19),0,6.3,6.2,1.1,1.2,{floor:'#1a1b1e',f,off:.02});plate(g,sL(18.75),0,2.2,5.4,.6,.1,1.2,mk('#37393d'),f,.3);
  X4.usb=g;k.part('usb-cover',g,{zoom:8,at:[-1,-7,0],n:[-1,0,0]})}
 {const m=k.cyl(.45,12.6,k.mat('#8d9196',{metalness:.8,roughness:.35}));put(root,m,-19.6,30.6,-6.3);
  const f=k.face(root,'front',-18.2,21.2,0),g=new T.Group;g.add(rb(12.6,13.4,.6,1.4,'#1b1c1f',.1));const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=8;put(g,u,0,-.8,.6);f.add(g);k.part('usb-port',g,{zoom:8,az:.5})}

 /* ---- underside ---- */
 {const shp=(w,h,r)=>{const s=new T.Shape,x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,PI/2,PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,PI,PI*1.5);return s},hole=(s,w,h,r,x,y)=>s.holes.push(new T.Path(shp(w,h,r).getPoints(8).map(p=>new T.Vector2(p.x+x,p.y+y))));
  const fr=shp(32.8,13.6,.1);hole(fr,32.4,13.2,4.2,0,0);put(BO,k.ext(fr,1.6,FRAME,.05),0,0,-1.6);
  const fl=shp(32.4,13.2,6);for(const x of [-13.07,13.07])hole(fl,3.05,8.4,1.52,x,0);hole(fl,21.4,11.8,4.6,0,0);const base=new T.Group;base.add(k.ext(fl,1,'#303237',.05));put(base,k.box(32,13,.1,'#0d0e0f'),0,0,-.9);const cp=shp(21.2,11.6,4.5);hole(cp,7.1,7.1,3.54,0,0);put(base,k.ext(cp,1.1,'#36393e',.1),0,0,0);put(BO,base,0,0,-1.5);k.part('tripod-mount',base,{zoom:7,el:0,az:0});
  const th=new T.Group;put(th,k.tube(3.55,3.45,3.15,.3,'#4a4d52'),0,0,-.1);const tu=k.mesh(new T.CylinderGeometry(3.2,3.2,6,40,1,true),mk('#2c2e31',{metalness:.7,roughness:.4}));tu.rotation.x=PI/2;put(th,tu,0,0,-3);for(let i=0;i<5;i++)put(th,k.mesh(new T.TorusGeometry(3.1,.16,6,40),k.mat('#54575c',{metalness:.7,roughness:.35})),0,0,-.8-i*1.1);put(th,k.cyl(3.2,.1,HOLE),0,0,-6);put(BO,th,0,0,-.42);k.part('tripod-mount',th,{zoom:6})}
 X4.door.set=v=>{bt.position.x=-42*v;X4.usb.rotation.z=-1.5*v};X4.door.set(0)};
