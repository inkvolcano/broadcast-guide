/* Insta360 ONE X2, 3D model. Scale: 0.1 unit per mm. Body 46.2 x 113 mm, 29.8 mm deep with lenses (maker's figures).
   All numbers are millimetres, measured from the square-on front, side and bottom drawings in the Quick Start Guide (pages 3, 4 and 6)
   and the button-side drawing on the manual page "Basic Use". +z is the touchscreen side, +x the side with the power button. */
const X2={door:{open:'Take the battery and the USB cover off',close:'Put the battery and the USB cover back',set(){}}};
X2.build=k=>{
 const T=k.T,put=k.put,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 /* ---- finishes ---- */
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.72,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const GRIP=mk('#232528',{roughness:.78}),FRAME=mk('#212326',{roughness:.55}),FACE=mk('#1d1f22',{roughness:.52,metalness:.25}),FACET=mk('#26282c',{roughness:.42,metalness:.3,flatShading:true}),PLAIN='#1c1e20',HOLE='#050506',PIT=k.mat('#020203',{roughness:1,metalness:0,envMapIntensity:0}),MATT={roughness:1,metalness:0,envMapIntensity:.1},KEY='#25272a',ORANGE=k.mat('#d8640c',{emissive:'#d8640c',emissiveIntensity:.1}),LIGHT=k.mat('#0a7fa6',{emissive:'#0a9ed0',emissiveIntensity:.45});
 const TOP=56.6,BOT=-56.5,ZF=8.7,ZK=8.7;

 /* ---- body skin. s runs round the body from the middle of the top, over the +x side, to the bottom and back.
    Two outlines are blended: A, the widest line in the middle of the side, and B, the edge of the front and back plate. ---- */
 const NN=3.1,HF=9,AR=23,CY=42.5,SD=85,P=2*(HF+AR+SD+AR+HF),HP=P/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),PI=Math.PI;
 /* corner: a squared-off curve, fitted to the front drawing. t from 0 (flat top) to 1 (side) */
 const cor=(t,a,b)=>{const S=Math.sin(t*PI/2),C=Math.cos(t*PI/2),q=(S**NN+C**NN)**(-1/NN);return [a*q*S,b*q*C,(q*S)**(NN-1)/a,(q*C)**(NN-1)/b]};
 const half=s=>{                                                   /* s in 0..HP -> [ax,ay,nx,ny,bx,by] */
  if(s<HF)return [s,TOP,0,1,s,53.3];s-=HF;
  if(s<AR){const p=cor(s/AR,14.1,14.1),q=cor(s/AR,10.46,10.8),l=Math.hypot(p[2],p[3]);return [HF+p[0],CY+p[1],p[2]/l,p[3]/l,HF+q[0],CY+q[1]]}s-=AR;
  if(s<SD)return [23.1,CY-s,1,0,19.46,CY-s];s-=SD;
  if(s<AR){const t=1-s/AR,p=cor(t,14.1,14.4),q=cor(t,10.46,11.35),l=Math.hypot(p[2],p[3]),y=-CY-p[1];return y<BOT?[HF+p[0],BOT,0,-1,HF+q[0],-CY-q[1]]:[HF+p[0],y,p[2]/l,-p[3]/l,HF+q[0],-CY-q[1]]}s-=AR;
  return [HF-s,BOT,0,-1,HF-s,-53.85]};
 const at=s=>{s=(s%P+P)%P;if(s<=HP)return half(s);const p=half(P-s);return [-p[0],p[1],-p[2],p[3],-p[4],p[5]]};
 /* cross-section: band to 7.35 mm from the middle, then the frame up to the plate */
 const wS=z=>{z=Math.abs(z);return z<=7.35?.53*(z/7.35)**2:.53+.4*Math.min(1,(z-7.35)/1.35)};
 const pt=(s,z,off=0)=>{const p=at(s),w=wS(z);return [p[0]+(p[4]-p[0])*w+p[2]*off,p[1]+(p[5]-p[1])*w+p[3]*off,z]};
 const sR=y=>{if(y<=CY)return HF+AR+CY-y;let a=HF,b=HF+AR;for(let i=0;i<30;i++){const m=(a+b)/2;half(m)[1]>y?a=m:b=m}return a},sL=y=>P-sR(y);     /* s of a height on the right and left side */

 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 /* grid of rows; each row a list of points */
 const grid=(rows,m,uvs,skip)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){if(skip?.(j,i))continue;const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const cuts=(a,b,step,more=[])=>{const v=[a,b,...more.filter(q=>q>a&&q<b)],n=Math.ceil((b-a)/step);for(let i=1;i<n;i++)v.push(a+(b-a)*i/n);return [...new Set(v.map(q=>+q.toFixed(4)))].sort((p,q)=>p-q)};
 /* where a part sits: root, or the face of one side (so a button can move straight in) */
 const I=p=>p,onR=(y,z=0)=>p=>[-(p[2]-z),p[1]-y,p[0]-23.1],onL=(y,z=0)=>p=>[p[2]-z,p[1]-y,-p[0]-23.1];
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
 const R=(s,z,h,w)=>[s-h/2,s+h/2,z-w/2,z+w/2],BY=-18.35,BH=59.5,UY=22.95,UH=18.1,BW=14.7;
 const holes=[R(sR(45.8),0,1,1),R(sL(45.8),0,1,1),R(sR(18.4),0,11,3.9),R(sR(-4.5),0,11,11.1),R(sL(UY),0,UH,BW),R(sL(BY),0,BH,BW),R(HP,0,31.3,9.8)];
 const hs=holes.flatMap(h=>[h[0],h[1]]),hz=holes.flatMap(h=>[h[2],h[3]]),SS=cuts(0,P,.8,hs),ZZ=cuts(-7.35,7.35,1.2,hz);
 root.add(wall(SS,ZZ,GRIP,{holes}));
 const S2=cuts(0,P,.8);for(const q of [1,-1]){const e=q*8.7,Z=[0,.25,.5,.75,1].map(t=>q*(7.35+1.35*t));root.add(wall(S2,Z,FRAME));root.add(line(cuts(0,P-.6,1).map(s=>pt(s,7.35*q,.01)),.08,'#0c0d0f',1));
  root.add(grid([0,1].map(t=>S2.map(s=>{const a=pt(s,e),p=at(s);return [a[0]+(p[4]-a[0])*t,a[1]+(p[5]-a[1])*t,e-q*.35*t]})),mk('#0c0d0e')))}
 /* outline of the speaker pad, and the seam below the battery cover */
 root.add(loop(sR(18.4),0,17.5,10.5,5.2,.02));
 root.add(line([-7.3,-5,-2.5,0,2.5,5,7.3].map(z=>pt(sL(-50.6),z,.01)),.08,'#0c0d0f'));

 /* ---- front and back plate: rounded edge, the touchscreen side dips 0.35 mm at the height of the screen ---- */
 const LY=34.4,SY=-2.4,ez=t=>{t=cl(t,0,1);return 1-(1-t)**2.4},dip=y=>{const t=cl(1-Math.abs(y-SY)/17,0,1);return .35*t*t*(3-2*t)},lift=(q,x,y)=>{const a=Math.abs(x),b=y>0?10.8:11.35,h=Math.abs(y);
   const e=a>HF&&h>CY?(1-(((a-HF)/10.46)**NN+((h-CY)/b)**NN)**(1/NN))*10.46:Math.min(19.46-a,CY+b-h,10.46);return .75*ez(e/1.1)+.6*ez(e/10.4)-(q>0?dip(y):0)};
 /* the touchscreen side is left open where the round screen sits */
 const RS=15.85,cap=q=>{const S=cuts(0,P,1.1),rows=[];for(let j=0;j<=70;j++){const u=1-(j/70)**1.4;rows.push(S.map(s=>{const p=at(s);let x=p[4]*u,y=p[5]*u;if(q>0){const l=Math.hypot(p[4],p[5]-SY),cx=p[4]/l*RS,cy=SY+(p[5]-SY)/l*RS;x=cx+(p[4]-cx)*u;y=cy+(p[5]-cy)*u}return [x,y,q*(8.7+lift(q,x,y)-(j?0:.35))]}))}return grid(rows,FACE)};
 root.add(cap(1),cap(-1));
 const F=k.face(root,'left',0,0,ZF),B=k.face(root,'right',0,0,-ZK),RR=k.face(root,'rear',23.1,0,0),LL=k.face(root,'front',-23.1,0,0),BO=k.face(root,'bottom',0,BOT,0),rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);

 /* ---- lens: raised ring, black inner edge, glass. The drawings show nothing behind the glass, so that part is plain dark ---- */
 const lens=(f,id)=>{const g=k.group(f,0,LY,1.1);
  const base=new T.Group,o=new T.Group;g.add(base);g.add(o);const bk=k.mat('#08090b',{roughness:.3,metalness:.2}),sh=k.mat('#15181b',{roughness:.25,metalness:.5});
  const prof=(pts,m,to=o)=>{const e=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),96);e.rotateX(PI/2);const w=k.mesh(e,m);w.material=w.material.clone();w.material.side=T.DoubleSide;w.castShadow=false;to.add(w);return w};
  prof([[12.25,-.5],[12.25,1.1],[12.1,1.26],[11.15,1.26],[11,1.1],[11,.9]],k.mat('#2c2f33',{roughness:.35,metalness:.6}),base);
  prof([[11,.9],[10.4,1.05],[9.95,1.25]],bk);
  const dome=(r,h,z,m)=>{const Q=(r*r+h*h)/(2*h),p=[];for(let i=0;i<=24;i++){const a=Math.asin(r/Q)*(1-i/24);p.push([Math.sin(a)*Q,z+h-Q+Math.cos(a)*Q])}const e=prof(p,m),V=e.geometry.attributes.uv,W=e.geometry.attributes.position;for(let i=0;i<W.count;i++)V.setXY(i,.5+W.getX(i)/r/2,.5+W.getY(i)/r/2);return e};
  dome(9.9,2.7,1.2,k.mat('#07090b',{roughness:.12,metalness:.3,envMapIntensity:.45}));
  const gl=dome(9.95,3.84,1.26,k.mat('#3f5a56',{roughness:.02,metalness:.1,transparent:true,opacity:.16,envMapIntensity:.55}));gl.renderOrder=3;gl.material.depthWrite=false;gl.receiveShadow=false;
  k.part(id,g,{zoom:7,az:-.35})};
 lens(F,'lens-front');lens(B,'lens-rear');

 /* ---- touchscreen side ---- */
 const zF=(q,y,x=0)=>lift(q,x,y);
 const dot=(f,q,id,y,rr)=>{const g=new T.Group;g.add(k.ring(rr+.18,rr,.05,'#17181b'));g.add(k.cyl(rr,.05,PIT));put(f,g,0,y,zF(q,y)+.03);k.part(id,g,{zoom:5})};dot(F,1,'mic-front',18.9,.48);
 const scr=new T.Group;put(F,scr,0,SY,zF(1,SY)+.02);{const z0=zF(1,SY)+.02,A=cuts(0,2*PI,.065),row=(r0,h)=>A.map(a=>{const x=r0*Math.cos(a),y=r0*Math.sin(a);return [x,y,h(zF(1,SY+y,x)-z0)]});
  scr.add(grid([row(13.9,()=>.1),row(14.2,()=>.1),row(15.5,z=>Math.max(z-.03,.1)),row(15.8,z=>z+.02),row(15.9,z=>z)],mk('#15171a',{roughness:.35,metalness:.4})))}
 put(scr,k.mesh(new T.CircleGeometry(14,120),k.mat('#07080a',{roughness:.22,metalness:0,envMapIntensity:.35})),0,0,.12);
 const disp=k.screen(26,26,880,X2S.draw);disp.traverse(o=>{if(o.geometry?.type==='PlaneGeometry'){o.geometry=new T.CircleGeometry(13,96)}});put(scr,disp,0,0,.16);k.part('touchscreen',scr,{zoom:9,az:-.12,el:.05});
 const sh=new T.Group;put(F,sh,0,-33.2,zF(1,-33.2));sh.add(k.ring(5.97,5.05,.06,'#0b0c0d'));{const p=[[5,-.3],[5,.14],[4.8,.26],[0,.3]],e=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),72);e.rotateX(PI/2);sh.add(k.mesh(e,mk('#2a2c30',{roughness:.5,metalness:.3})))}k.part('shutter-button',sh,{press:1,zoom:6});
 const lamp=(f,q,y)=>{const g=new T.Group;g.add(rb(6.4,1.4,.08,.7,'#101113',.02));g.add(rb(6,1.05,.14,.52,LIGHT,.03));put(f,g,0,y,zF(q,y)+.02);k.part('status-light',g,{zoom:6})};lamp(F,1,-45.4);lamp(B,-1,-33.3);

 /* ---- back plate ---- */
 dot(B,-1,'mic-rear',18.9,.48);dot(B,-1,'rear-hole',-45.4,.32);

 /* ---- sides: microphones and speaker slot ---- */
 const mic=(id,s,d)=>{const g=new T.Group;slot(g,s,0,1,1,.499,1,{floor:HOLE});g.add(line([...Array(36)].map((_,i)=>pt(s+2.05*Math.cos(i*PI/18),2.05*Math.sin(i*PI/18),.01)),.07,'#0c0d0f',1));root.add(g);const p=at(s);k.part(id,g,{zoom:5,n:[d,0,0],at:[p[0],p[1],0]})};
 mic('mic-right',sR(45.8),1);mic('mic-left',sL(45.8),-1);
 {const g=new T.Group;slot(g,sR(18.4),0,11,3.9,1.94,.6,{floor:'#141518'});for(let i=0;i<6;i++){const o=k.cyl(.38,.04,PIT);o.rotation.y=PI/2;put(g,o,22.55,18.4+(i-2.5)*1.44,0)}root.add(g);k.part('speaker',g,{zoom:6,n:[1,0,0],at:[23.1,18.4,0]})}

 /* ---- power / function button ---- */
 const ink=(w,f)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:canvas(192,192,g=>{g.clearRect(0,0,192,192);g.strokeStyle='#0c0d0e';g.lineWidth=13;g.lineCap='round';f(g)}),transparent:true,depthWrite:false}));m.userData.ink=1;return m};
 slot(root,sR(-4.5),0,11,11.1,2.7,.9,{floor:'#121315'});
 const but=(id,y,f)=>{const g=new T.Group;plate(g,sR(y),0,10.6,10.7,2.5,.12,.7,mk(KEY),onR(y),.3);put(g,ink(4.1,f),0,0,.17);put(RR,g,0,y,0);k.part(id,g,{press:1,zoom:6})};
 but('power-button',-4.5,g=>{g.beginPath();g.arc(96,102,58,-PI/2+.55,PI*1.5-.55);g.stroke();g.beginPath();g.moveTo(96,20);g.lineTo(96,84);g.stroke()});


 /* ---- battery: the cover is the outside of the battery itself ---- */
 const cav=(x0,x1,ya,yb,za,zb,m)=>{const o=k.mesh(new T.BoxGeometry(x1-x0,ya-yb,zb-za),mk(m,{side:T.BackSide,shadowSide:null,...MATT}));return put(root,o,(x0+x1)/2,(ya+yb)/2,(za+zb)/2)};
 slot(root,sL(BY),0,BH,BW,.3,3,{floor:null});cav(-20.2,15.5,11.25,-47.95,-7.2,7.2,'#0e0f10');
 const YEL=mk('#e8b90c',{emissive:'#e8b90c',emissiveIntensity:.12}),slides=[];
 const LK=(g,y,h,w,y2)=>{const q=sL(y),l=new T.Group;slot(g,q,0,h,w,1.05,1.1,{floor:'#1a1b1e'});g.add(fill(sL(y2),0,1.9,4.9,.4,-1,YEL,I));plate(l,sL(y2),0,2.25,5.5,.55,.05,.95,mk('#3a3d41'),I,.2);g.add(l);slides.push([l,2*(y-y2)*.93])};
 for(const y of [-48.05,11.35]){const Z=cuts(-7.3,7.3,1);root.add(grid([Z.map(z=>pt(sL(y),z,-.05)),Z.map(z=>[-17,y,z])],mk('#1b1c1f')))}
 /* the card slot: a narrow slit deep in the battery space, near its lower end */
 {const g=new T.Group;g.add(k.box(.5,12.2,1.5,'#6a6f75'));put(g,k.box(.2,11.4,.95,PIT),-.25,0,0);put(root,g,15.2,-38.5,-3);k.part('card-slot',g,{zoom:9,az:.02,el:.02,n:[-1,0,0],at:[-1,0,0]})}
 const bt=new T.Group;root.add(bt);{const g=bt,s=sL(BY),h=BH-.3,w=BW-.25,lh=[[-.4,.5],[-36.5,-37.4]],HH=lh.map(([y])=>R(sL(y),0,5.3,6.8)),S=cuts(s-h/2,s+h/2,1.6,HH.flatMap(q=>[q[0],q[1]])),Z=cuts(-w/2,w/2,1.2,HH.flatMap(q=>[q[2],q[3]]));
  g.add(wall(S,Z,GRIP,{off:.02,holes:HH}));const rim=rr(s,0,h,w,.3);g.add(grid([.02,-1.8].map(o=>rim.map(p=>pt(...p,o))),mk('#2a2c2f')));g.add(fill(s,0,h,w,.3,-1.8,mk('#17181a'),I));g.add(line(rr(s,0,h-2.4,w-2,1.4).slice(0,-1).map(p=>pt(...p,-2.3)),.5,'#0c0d0e',1));
  for(const [y,y2] of lh)LK(g,y,5.3,6.8,y2);
  put(g,k.box(34,54.6,12.4,k.mat('#17181a',MATT)),-4,BY,0);put(g,k.box(2.6,6.8,9,'#1f2124'),14.2,-40.6,0);
  /* UP and its arrow, printed on the flat side of the battery that faces the back */
  const up=k.text('UP',{h:3.2,color:'#c9cdd2'}),hd=k.plate([[-2.2,0],[2.2,0],[0,2.7]],.05,'#c9cdd2',0),t=k.group(g,8.6,0,-6.23);t.rotation.y=PI;put(t,up,0,-3.2,.03);put(t,k.box(3.8,.5,.04,'#c9cdd2'),0,-.8,.02);put(t,k.box(2.1,2.6,.04,'#c9cdd2'),0,1.5,.02);put(t,hd,0,2.7,.02)}
 k.part('battery',bt,{zoom:12,n:[-1,0,0],at:[-23.1,BY,0]});

 const loopF=(w,h)=>{const q=[];for(const [a,b,t] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=6;i++){const c=(t+i/6)*PI/2;q.push([a*(w/2-1.3)+1.3*Math.cos(c),b*(h/2-1.3)+1.3*Math.sin(c),.08])}return line(q,.12,'#08090a',1)};
 /* ---- USB port and its cover. The cover comes off straight; its plug goes in the small hole above the port ---- */
 slot(root,sL(UY),0,UH,BW,.3,1.6,{floor:'#1b1c1f'});root.add(line([-6.6,-3,0,3,6.6].map(z=>pt(sL(25.3),z,-1.55)),.12,'#0c0d0f'));
 {const g=k.group(root,0,0,0),s=sL(UY),h=UH-.25,w=BW-.25,lh=R(sL(19.6),0,4.9,6.5),S=cuts(s-h/2,s+h/2,1.2,[lh[0],lh[1]]),Z=cuts(-w/2,w/2,1.2,[lh[2],lh[3]]);
  g.add(wall(S,Z,GRIP,{off:.01,holes:[lh]}));const rim=rr(s,0,h,w,.3);g.add(grid([.01,-1.2].map(o=>rim.map(p=>pt(...p,o))),mk('#2a2c2f')));g.add(fill(s,0,h,w,.3,-1.2,mk('#17181a'),I));LK(g,19.6,4.9,6.5,19.2);
  X2.plug=new T.Group;g.add(X2.plug);put(X2.plug,rb(8.4,11.2,1.6,1.2,'#101113',.2),-20.9,19.2,0).rotation.y=PI/2;const pin=(rr,l,x)=>{const c=k.cyl(rr,l,'#0c0d0e');c.rotation.y=PI/2;put(X2.plug,c,x,21.2,-3.2)};pin(.55,3.4,-18.6);{const c=k.mesh(new T.CylinderGeometry(.15,1.15,2,24),mk('#0c0d0e'));c.rotation.z=-PI/2;put(X2.plug,c,-16.4,21.2,-3.2)}
  X2.usb=g;k.part('usb-cover',g,{zoom:8,at:[-23.1,UY,0],n:[-1,0,0]})}
 {const f=k.face(root,'front',-21.4,19.2,0),g=new T.Group;g.add(loopF(11.6,9));const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=4;put(g,u,0,-1.3,.12);const h=k.cyl(.85,.04,PIT);put(g,h,-3.2,2,.1);f.add(g);k.part('usb-port',g,{zoom:8,az:.5})}

 /* ---- underside: smooth pad with the tripod thread ---- */
 {slot(root,HP,0,31.3,9.8,4.8,.3,{floor:null});const S=cuts(HP-15.6,HP+15.6,1,[HP-4.1,HP+4.1]),Z=cuts(-4.9,4.9,1,[-4.1,4.1]),base=new T.Group,O=p=>[p[0],p[2],-(p[1]-BOT)],th0=R(HP,0,8.2,8.2);
  base.add(wall(S,Z,FRAME,{off:-.12,holes:[th0],f:I}));slot(base,HP,0,8.2,8.2,4.09,.7,{m:FRAME,off:-.12,floor:null});root.add(base);root.add(loop(HP,0,31.3,9.8,4.8,.0));k.part('tripod-mount',base,{zoom:7,n:[0,-1,0],at:[9,BOT,0]});
  const th=new T.Group;put(th,k.tube(4.09,4.09,3.15,.3,'#4a4d52'),0,0,-.1);const tu=k.mesh(new T.CylinderGeometry(3.2,3.2,6,40,1,true),mk('#2c2e31',{metalness:.7,roughness:.4}));tu.rotation.x=PI/2;put(th,tu,0,0,-3);for(let i=0;i<5;i++)put(th,k.mesh(new T.TorusGeometry(3.1,.16,6,40),k.mat('#54575c',{metalness:.7,roughness:.35})),0,0,-.8-i*1.1);put(th,k.cyl(3.2,.1,HOLE),0,0,-6);put(BO,th,0,0,-.7);k.part('tripod-mount',th,{zoom:6})}
 X2.door.set=v=>{bt.position.x=-44*v;bt.position.z=24*Math.max(0,2*v-1);X2.usb.position.x=-20*v;X2.plug.visible=v>.02;for(const [l,d] of slides)l.position.y=d*Math.min(1,v*4)};X2.door.set(0)};
