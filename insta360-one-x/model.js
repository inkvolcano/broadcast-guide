/* Insta360 ONE X, 3D model. Scale: 0.1 unit per mm. 48 x 115 mm, 28 mm deep with both lenses (maker's figures).
   Positions on the front come from the square-on drawing in the manual ("Standalone Use"), sides, back and bottom from Insta360's photos.
   All numbers are millimetres. +z is the side with the screen, +x the side with the battery door. */
const OX={};
OX.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.62,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const noise=canvas(256,256,(g,w,h)=>{const d=g.createImageData(w,h);let s=7;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=110+s%70;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)});
 const SKIN=mk('#17181a',{bumpMap:noise,bumpScale:.012}),DARK='#0b0c0d',PIT=k.mat('#020203',{roughness:1,metalness:0,envMapIntensity:0}),SEAM='#08090a',GREEN=k.mat('#3fe08a',{emissive:'#2fd07a',emissiveIntensity:.55});

 /* ---- body: an outline that moves inwards towards the front and the back ---- */
 const ZF=10.25,E=7,HX=12.5,CT=44.5,CB=-45.2,BOT=-57.5,AT=20.5,AB=23,HF=12.5,HB=10,SD=CT-CB,HP=HF+AT+SD+AB+HB,PP=2*HP,N=2.35;
 const cor=(t,a,b)=>{const S=Math.sin(t*PI/2),C=Math.cos(t*PI/2),q=(S**N+C**N)**(-1/N);return [a*q*S,b*q*C,(q*S)**(N-1)/a,(q*C)**(N-1)/b]};
 const half=s=>{if(s<HF)return [s,57.5,0,1];s-=HF;                                   /* s runs from the middle of the top over the right side to the middle of the bottom */
  if(s<AT){const p=cor(s/AT,11.5,13),l=Math.hypot(p[2],p[3]);return [HX+p[0],CT+p[1],p[2]/l,p[3]/l]}s-=AT;
  if(s<SD)return [24,CT-s,1,0];s-=SD;
  if(s<AB){const p=cor(1-s/AB,14,14.5),l=Math.hypot(p[2],p[3]);return [10+p[0],CB-p[1],p[2]/l,-p[3]/l]}s-=AB;return [HB-s,-59.7,0,-1]};
 const at=s=>{s=(s%PP+PP)%PP;if(s<=HP)return half(s);const p=half(PP-s);return [-p[0],p[1],-p[2],p[3]]};
 const eZ=z=>E*(1-Math.sqrt(Math.max(0,1-(z/ZF)**2)));
 const pt=(s,z,off=0)=>{const p=at(s),o=off-eZ(z);return [p[0]+p[2]*o,Math.max(p[1]+p[3]*o,BOT),z]};
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs,skip)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){if(skip?.(j,i))continue;const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const cuts=(a,b,step,more=[])=>{const v=[a,b,...more.filter(q=>q>a&&q<b)],n=Math.ceil((b-a)/step);for(let i=1;i<n;i++)v.push(a+(b-a)*i/n);return [...new Set(v.map(q=>+q.toFixed(4)))].sort((p,q)=>p-q)};
 const line=(pts,r=.1,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 const rr=(s,z,h,w,r,sq)=>{const o=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=8;i++){const t=(q+i/8)*PI/2,C=Math.cos(t),S=Math.sin(t),e=sq?1/Math.max(Math.abs(C),Math.abs(S)):1;o.push([s+a*(h/2-r)+r*C*e,z+b*(w/2-r)+r*S*e])}o.push(o[0]);return o};
 const mixr=(a,b,n)=>[...Array(n+1)].map((_,j)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*j/n,p[1]+(b[i][1]-p[1])*j/n]));
 const fill=(s,z,h,w,r,off,m)=>{const C=[];for(let i=0;i<=6;i++)C.push([-h/2+r-r*Math.cos(i/6*PI/2),r-r*Math.sin(i/6*PI/2)]);const M=cuts(-h/2+r,h/2-r+1e-3,1.5).slice(1,-1).map(q=>[q,0]),L=[...C,...M,...C.map(([a,b])=>[-a,b]).reverse()].reverse(),rows=L.map(([ds,i])=>[...Array(41)].map((_,c)=>pt(s+ds,z+(w/2-i)*(c/20-1),off)));return grid(rows,m)};
 const sR=y=>HF+AT+CT-y,sL=y=>PP-sR(y);                                             /* s of a height on the straight part of the right and left side */

 /* skin, with an opening for the USB recess and without the flat bottom */
 const UY=57.5-88,UH=23.4,UW=4.6,hole=[sL(UY)-UH/2,sL(UY)+UH/2,-UW/2,UW/2],S=cuts(0,PP,1.05,[hole[0],hole[1]]),Z=[];for(let i=0;i<=44;i++){const a=(i/44-.5)*PI;Z.push(ZF*Math.sin(a))}for(const h of [-UW/2,UW/2])Z.push(h);Z.sort((a,b)=>a-b);
 const inBot=(s,z)=>pt(s,z)[1]<=BOT+1e-6;
 root.add(grid(Z.map(z=>S.map(s=>pt(s,z))),SKIN,Z.map(z=>S.map(s=>[s/9,z/9])),(j,i)=>{const s=(S[i]+S[i+1])/2,z=(Z[j]+Z[j+1])/2;return s>hole[0]&&s<hole[1]&&z>hole[2]&&z<hole[3]||inBot(S[i],Z[j])&&inBot(S[i+1],Z[j])&&inBot(S[i],Z[j+1])&&inBot(S[i+1],Z[j+1])}));
 /* the two flat faces */
 for(const q of [1,-1]){const base=S.map(s=>pt(s,q*ZF)),R=[1,.8,.55,.3,.02].map(u=>base.map(p=>[p[0]*u,p[1]*u,q*ZF]));root.add(grid(q>0?R:[...R].reverse(),SKIN,(q>0?R:[...R].reverse()).map(r=>r.map(p=>[p[0]/9,p[1]/9]))))}
 const F=k.face(root,'left',0,0,ZF),B=k.face(root,'right',0,0,-ZF),L=k.face(root,'front',-24,0,0),BO=k.face(root,'bottom',0,BOT,0);

 /* ---- lenses: a flat ring and the glass. The depth is what is left of 28 mm ---- */
 const lens=(f,id)=>{const g=k.group(f,0,57.5-23.3,0),lathe=(p,m)=>{const e=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),96);e.rotateX(PI/2);const w=k.mesh(e,m);w.castShadow=false;g.add(w);return w};
  const RING=mk('#1b1d1f',{roughness:.35,metalness:.5}),BK=mk('#070809',{roughness:.3,metalness:.3});
  lathe([[12.35,-.6],[12.35,.25],[12.1,.5],[10.75,.62],[10.5,.42]],RING);lathe([[10.5,.42],[9.9,.7],[9.5,.9]],BK);
  const dome=(r,h,z,m)=>{const Q=(r*r+h*h)/(2*h),p=[];for(let i=0;i<=26;i++){const a=Math.asin(r/Q)*(1-i/26);p.push([Math.sin(a)*Q,z+h-Q+Math.cos(a)*Q])}return lathe(p,m)};
  dome(9.4,1.5,.7,mk('#060708',{roughness:.16,metalness:.3,envMapIntensity:.4}));for(const [r,z,c] of [[4.4,1.95,'#08090a'],[2.3,2.15,'#0c0e11']])put(g,k.ring(r,r-.35,.04,mk(c,{metalness:.6,roughness:.3})),0,0,z);
  const gl=dome(9.5,2.85,.88,k.mat('#3b4a63',{roughness:.02,metalness:.1,transparent:true,opacity:.2,envMapIntensity:.6}));gl.renderOrder=3;gl.material.depthWrite=false;gl.receiveShadow=false;k.part(id,g,{zoom:7,az:-.3})};
 lens(F,'lens-front');lens(B,'lens-back');

 /* ---- screen side ---- */
 const dot=(f,id,y,r)=>{const g=new T.Group;g.add(k.ring(r+.2,r,.05,'#141517'));g.add(k.cyl(r,.05,PIT));put(f,g,0,y,.03);k.part(id,g,{zoom:5});return g};
 const zc=y=>{let e=57.5-y;return e>=E?0:ZF*Math.sqrt(1-((E-e)/E)**2)-ZF};
 dot(F,'mic-top',57.5-6.3,.5).position.z=zc(57.5-6.3)+.05;dot(F,'hole-low',57.5-110.7,.5).position.z=.05;
 {const g=new T.Group;g.add(k.ring(9.95,9.55,.1,mk('#0d0e0f')));put(g,k.mesh(new T.CircleGeometry(9.6,96),k.mat('#050607',{roughness:.12,metalness:0,envMapIntensity:.35})),0,0,.06);const d=k.screen(17.6,17.6,640,OXS.draw);d.traverse(o=>{if(o.geometry?.type==='PlaneGeometry')o.geometry=new T.CircleGeometry(8.8,96)});put(g,d,0,0,.1);put(F,g,0,57.5-52.7,.03);k.part('screen',g,{zoom:7,az:-.1,el:.04})}
 const key=(id,y,d)=>{const g=new T.Group,r=d/2;g.add(k.ring(r+.02,r-.22,.05,SEAM));const p=[[r-.24,-.2],[r-.24,.06],[r-.42,.16],[r*.5,.12],[0,.1]],e=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),72);e.rotateX(PI/2);g.add(k.mesh(e,mk('#151618',{bumpMap:noise,bumpScale:.01})));put(F,g,0,y,.02);k.part(id,g,{press:1,zoom:6})};
 key('large-button',57.5-76.3,13.4);key('small-button',57.5-93.9,8.2);
 {const g=new T.Group;g.add(k.rbox(6.7,1.6,.06,.8,'#101113',.02));g.add(k.rbox(6.1,1.05,.12,.52,GREEN,.03));put(F,g,0,57.5-105.2,.03);k.part('status-light',g,{zoom:6})}

 /* ---- back: the mark, the name (plain letters) and the small dot ---- */
 {const g=new T.Group,t=k.text('Insta360 ONE X',{h:3.1,color:'#6d7176'});t.rotation.z=-PI/2;put(g,t,0,-12,.04);put(g,k.box(.35,1.9,.04,'#6d7176'),0,13,.03);put(B,g,0,0,.02);k.part('name-back',g,{zoom:9})}
 dot(B,'hole-back',57.5-110.7,.5).position.z=.05;

 /* ---- battery door: seams on the right side, reaching onto the front, and the finger grip ---- */
 {const y0=57.5-36.7,y1=57.5-79.4,zE=(()=>{let a=0,b=ZF;for(let i=0;i<40;i++){const m=(a+b)/2;eZ(m)<5.4?a=m:b=m}return a})(),zz=q=>q*zE,g=new T.Group;
  /* corner points: height, share of the depth */
  const C=[];for(let i=0;i<=10;i++){const t=i/10;C.push([y0-2.2*t*t,Math.min(1,.62+.38*Math.sin(t*PI/2))])}const up=[...cuts(-.62,.62,.08).map(q=>[y0,q]),...C],dn=[...cuts(-.62,.62,.08).map(q=>[y1,q]),...C.map(([y,q])=>[y1+(y0-y),q])];
  const all=[...up,...cuts(y1+2.2,y0-2.2,1.5).reverse().map(y=>[y,1]),...dn.slice().reverse()];const right=all.filter(([y,q])=>q>=-.62);
  const left=[...C.map(([y,q])=>[y1+(y0-y),-q]),...cuts(y1+2.2,y0-2.2,1.5).map(y=>[y,-1]),...C.slice().reverse().map(([y,q])=>[y,-q])];
  g.add(line([...right,...left].filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],(p[1]-a[i-1][1])*zE)>.02).map(([y,q])=>pt(sR(y),zz(q),.05)),.13,SEAM,1));
  const gr=new T.Group;for(let i=0;i<3;i++){const y=57.5-71.9-i*1.95,p=cuts(-4,4,.8).map(z=>pt(sR(y),z,.08));gr.add(line(p,.42,'#0e0f11'))}g.add(gr);root.add(g);
  g.add(fill(sR((y0+y1)/2),0,y0-y1-.8,2*zE-3,2,.07,mk('#161719',{bumpMap:noise,bumpScale:.012})));k.part('battery-door',g,{zoom:12,n:[1,0,.15],at:[24,(y0+y1)/2,0]})}

 /* ---- USB recess on the left side, port in the middle ---- */
 {const g=new T.Group,s=sL(UY),d=.9,a=rr(s,0,UH,UW,UW/2-.02),b=rr(s,0,UH,UW,UW/2-.02,1);g.add(grid(mixr(b,a,2).map(q=>q.map(p=>pt(...p))),SKIN));g.add(grid([0,-d].map(o=>a.map(p=>pt(...p,o))),mk('#3a3d41')));g.add(fill(s,0,UH,UW,UW/2-.02,-d,mk('#45494e',{roughness:.5,metalness:.3})));root.add(g);
  const u=new T.Group,sh=q=>[[-3.4*q,1.1*q],[3.4*q,1.1*q],[3.4*q,-.1*q],[2.5*q,-1.1*q],[-2.5*q,-1.1*q],[-3.4*q,-.1*q]];u.add(k.plate(sh(1.12),.1,'#7d8288',0));put(u,k.plate(sh(1),.1,PIT,0),0,0,.04);put(u,k.box(4.4,.5,.1,'#1a1b1d'),0,.25,.12);u.rotation.z=PI/2;put(L,u,0,UY,-d+.02);
  k.part('usb-port',u,{zoom:6});k.part('usb-port',g,{zoom:6,n:[-1,0,0],at:[-24,UY,0]})}

 /* ---- flat bottom with the 1/4" thread ---- */
 {const O=[],zm=(()=>{let a=0,b=ZF;for(let i=0;i<40;i++){const m=(a+b)/2;eZ(m)<2.2?a=m:b=m}return a})(),xb=z=>{let a=HF+AT+SD,b=HP;for(let i=0;i<40;i++){const m=(a+b)/2;pt(m,z)[1]>BOT+1e-5?a=m:b=m}return pt(b,z)[0]};
  const V=[...Array(41)].map((_,i)=>-zm*Math.cos(i/40*PI));for(const z of V)O.push([xb(z*.99999),z]);for(const z of V.slice().reverse())O.push([-xb(z*.99999),z]);
  const sh=new T.Shape(O.map(([x,z])=>new T.Vector2(x,-z)));const h=new T.Path;h.absarc(0,0,4.3,0,2*PI);sh.holes.push(h);const m=k.mesh(new T.ShapeGeometry(sh,24),mk('#121315',{roughness:.6}));const g=new T.Group;m.position.z=.03;g.add(m);BO.add(g);
  put(g,k.tube(4.3,4.2,3.35,.08,'#50545a'),0,0,-.05);const tu=k.mesh(new T.CylinderGeometry(3.3,3.3,6,40,1,true),mk('#101112',{metalness:.2,roughness:.8,envMapIntensity:.2}));tu.rotation.x=PI/2;put(g,tu,0,0,-3);for(let i=0;i<5;i++)put(g,k.mesh(new T.TorusGeometry(3.2,.17,6,40),k.mat('#2a2c2f',{metalness:.6,roughness:.5})),0,0,-.7-i*1.1);put(g,k.cyl(3.3,.1,PIT),0,0,-6);
  k.part('tripod-thread',g,{zoom:7,n:[0,0,1],at:[0,0,0]})}
};
