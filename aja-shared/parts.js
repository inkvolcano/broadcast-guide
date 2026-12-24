// Detailed hardware shared by the AJA guides. Sizes in millimetres; s = scene units per millimetre.
function AJAParts(k,s){
 const T=k.T,u=v=>v*s,P={u};
 const NI=k.mat('#7e8082',{metalness:.95,roughness:.3}),NI2=k.mat('#626466',{metalness:.95,roughness:.38}),GOLD=k.mat('#d8a63c',{metalness:.95,roughness:.28}),dk=(c,r)=>{const m=new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:0,reflectivity:.15,envMapIntensity:.6});m.color.convertSRGBToLinear();return m},BLK=dk('#0b0c0d',.7),PLB=dk('#18191b',.55),HOLE=dk('#010101',1),WHT=k.mat('#ecebe6',{roughness:.5,metalness:0});
 P.dk=dk;P.matt=c=>{const m=new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();return m};Object.assign(P,{NI,NI2,GOLD,BLK,PLB,HOLE,WHT});
 // black powder coat: low reflectivity, so it stays black under bright light
 P.paint=(c,r=.8)=>{const m=new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:0,reflectivity:.1,envMapIntensity:.25});m.color.convertSRGBToLinear();return m};
 const put=P.put=(g,o,x=0,y=0,z=0)=>k.put(g,o,u(x),u(y),u(z)),G=()=>new T.Group;
 const rb=P.rb=(w,h,d,r,m,b=0)=>k.rbox(u(w),u(h),u(d),u(r),m,u(b)),cy=P.cy=(r,h,m,o={})=>k.cyl(u(r),u(h),m,{seg:40,...o,...(o.top!=null?{top:u(o.top)}:{})}),bx=P.bx=(w,h,d,m)=>k.box(u(w),u(h),u(d),m),rg=P.rg=(a,b,h,m)=>k.ring(u(a),u(b),u(h),m),fr=P.fr=(w,h,d,t,r,m)=>k.frame(u(w),u(h),u(d),u(t),u(r),m),pl=P.pl=(pts,d,m,b=0)=>k.plate(pts.map(p=>p.map(u)),u(d),m,u(b));
 const flat=P.flat=o=>{o.userData.ink=1;o.castShadow=false;return o};
 const ink=P.ink=c=>{const m=new T.MeshBasicMaterial({color:c,toneMapped:false});m.color.convertSRGBToLinear();return m};
 P.glow=(w,h,d,r,c)=>flat(rb(w,h,d,r,ink(c)));
 P.text=(t,h,o={})=>k.text(t,{h:u(h),...o});
 P.holed=(pts,holes,d,m,b=0)=>{const sh=k.shape(pts.map(p=>p.map(u)));holes.forEach(h=>sh.holes.push(new T.Path(h.slice().reverse().map(p=>new T.Vector2(u(p[0]),u(p[1]))))));return k.ext(sh,u(d),m,u(b))};
 P.rr=AJAParts.rr;
 // closed body through a stack of outlines [[x,y,z],...], back to front, counter-clockwise seen from the front
 P.skin=(L,m)=>{const v=[],n=L[0].length,q=(a,b,c)=>v.push(...a.map(u),...b.map(u),...c.map(u));for(let l=0;l<L.length-1;l++)for(let i=0;i<n;i++){const j=(i+1)%n,a=L[l][i],b=L[l][j],c=L[l+1][i],d=L[l+1][j];q(a,b,c);q(b,d,c)}
  const cap=(R,f)=>{const c=[0,1,2].map(k=>R.reduce((s,p)=>s+p[k],0)/n);for(let i=0;i<n;i++)f?q(c,R[i],R[(i+1)%n]):q(c,R[(i+1)%n],R[i])};cap(L[0],0);cap(L[L.length-1],1);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return k.mesh(g,m)};
 // many round holes, drawn as one mesh
 P.holes=(pts,r)=>{const geo=new T.CircleGeometry(u(r),14),m=new T.InstancedMesh(geo,HOLE,pts.length),q=new T.Matrix4;pts.forEach((p,i)=>{q.makeTranslation(u(p[0]),u(p[1]),0);m.setMatrixAt(i,q)});return m};
 P.screw=(r=2.9,h=1.3,c='#26272a')=>{const g=G();g.add(cy(r,h,k.mat(c,{metalness:.6,roughness:.38}),{top:r*.72}));for(const a of [0,Math.PI/2]){const b=bx(r*1.05,r*.3,.12,HOLE);b.rotation.z=a+.3;put(g,b,0,0,h-.03)}return g};
 // BNC jack: washer, flatted nut, barrel with two bayonet pins, white insulator, gold contact. L = reach from the panel
 P.bnc=(L=16.5,core)=>{const g=G();g.add(cy(7.1,1.6,NI2,{seg:32}));const nut=P.holed(P.rr(12.4,12.4,3.6),[P.rr(9,9,4.5)],3.4,NI,.3);put(g,nut,0,0,1.6);put(g,rg(4.85,4.1,L-1.6,NI),0,0,1.6);put(g,rg(5.1,4.1,.7,NI),0,0,L-.7);put(g,cy(4.1,.3,k.mat('#4b4c4d',{metalness:.6,roughness:.5})),0,0,5);if(core)put(g,cy(4.05,L-7,dk(core,.55)),0,0,5.2),put(g,cy(.95,.12,GOLD),0,0,L-1.8),put(g,cy(.45,.05,HOLE),0,0,L-1.68);else{put(g,rg(3.9,3.2,L-7,NI2),0,0,5.2);put(g,cy(3.05,L-7.2,WHT),0,0,5.2);put(g,rg(1.2,.5,1.1,GOLD),0,0,L-2.2);put(g,cy(.5,.2,HOLE),0,0,L-1.9)}
  for(const a of [1,-1]){const p=cy(1,1.2,NI,{seg:16}),h=G();h.add(p);p.rotation.x=-a*Math.PI/2;put(g,h,0,a*4.7,L-4)}return g};
 // male XLR on a round flange with two screws. pins = [[x,y],...]
 P.xlrm=(pins,key,sc,dark)=>{const g=G(),NF=dark?k.mat('#131416',{metalness:.5,roughness:.45}):NI;g.add(rg(11.1,8.1,1.8,NF));put(g,rg(10.2,8.1,.7,NF),0,0,1.8);g.add(cy(8.1,.2,BLK));put(g,rg(8.05,7.5,1.7,PLB));if(key){const b=bx(2,2,1.8,PLB);b.rotation.z=.75;put(g,b,key[0],key[1],0)}for(const p of pins)put(g,cy(1.15,2.4,GOLD,{top:.9}),p[0],p[1],.2);for(const q of sc)put(g,P.screw(2.8,1.6),q[0],q[1],0);return g};
 const dpts=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]].reverse()};
 // D-sub socket. n pins in two rows (15 = high density, three rows), w = shell width, post = distance of the jack posts from the middle, dark = black posts
 P.dsub=(n,w,post,dark,plain)=>{const g=G(),h=9.6,hd=n==15,rows=hd?[5,5,5]:[Math.ceil(n/2),n-Math.ceil(n/2)],pit=hd?2.29:2.77,dy=hd?1.98:2.84;g.add(P.holed(dpts(w,h,2,2.6),[dpts(w-2.2,h-2.2,1.8,1.8)],4,NI,.3));g.add(pl(dpts(w-2,h-2,1.8,1.8),3.4,dk('#101112',.6)));rows.forEach((c,r)=>{for(let i=0;i<c;i++){const x=(i-(c-1)/2)*pit+(hd?(1-r)*.38*(r==1?0:1)+(r==1?-.55:0):0),y=((rows.length-1)/2-r)*dy;if(!plain)put(g,rg(hd?.75:.95,hd?.42:.55,.12,GOLD),x,y,3.4);put(g,cy(plain?hd?.6:.8:hd?.42:.55,.06,plain?dk('#000000',1):HOLE),x,y,3.4)}});
  const A=dark?dk('#1a1b1d',.45):NI2,B=dark?A:NI;for(const q of [-1,1]){const p=cy(2.75,3.6,A,{seg:6});p.rotation.z=.2;put(g,p,q*post,0,0);put(g,rg(2,1.25,.7,B),q*post,0,3.6);put(g,cy(1.25,.1,HOLE),q*post,0,3.6)}return g};
 const hd=(w,h,c)=>{const a=w/2,b=h/2;return [[-a,b],[-a,-b+c+1],[-a+c*1.1,-b+1],[-a+c*1.4,-b],[a-c*1.4,-b],[a-c*1.1,-b+1],[a,-b+c+1],[a,b]]};
 P.hdmi=()=>{const g=G();g.add(P.holed(hd(16.2,6.9,1.5),[hd(14.4,5.1,1.2)],1.3,NI2,.12));g.add(pl(hd(14.6,5.3,1.2),.1,HOLE));put(g,bx(10.6,1.3,1,k.mat('#1b1c1e')),0,.1,.1);for(let i=0;i<10;i++)put(g,bx(.45,.2,1,GOLD),-4.5+i,-.6,.1);return g};
 // RJ45 in a metal shell, latch at the top, contacts at the bottom
 P.rj45=(w=17.2,h=13.8,l1='#6b7f2a',l2='#8a5a1c')=>{const g=G(),op=[[-6,-4.6],[6,-4.6],[6,2.9],[3,2.9],[3,4.4],[1.8,4.4],[1.8,5.4],[-1.8,5.4],[-1.8,4.4],[-3,4.4],[-3,2.9],[-6,2.9]];g.add(P.holed(P.rr(w,h,.6),[op],1.6,NI,.15));put(g,bx(12.2,10.2,.2,HOLE),0,.4,.12);for(let i=0;i<8;i++)put(g,bx(.55,3,.4,GOLD),-3.57+i*1.02,-2.6,.5);for(const q of [-1,1])put(g,rb(3.6,1.8,.15,.2,k.mat(q<0?l1:l2,{roughness:.4})),q*5.6,4.7,1.6);return g};
 // SFP cage, open. up: 1 = spring tabs at the top
 P.sfp=(w=15.4,h=10.6)=>{const g=G();g.add(P.holed(P.rr(w,h,.4),[P.rr(w-1.4,h-1.4,.2)],2.2,NI,.12));g.add(bx(w-1.2,h-1.2,.1,HOLE));for(const q of [-1,1]){const t=bx(4.6,3.2,.3,NI2);t.rotation.x=.35;put(g,t,q*4.3,h/2-2.4,.8)}put(g,bx(9.8,3,.8,BLK),0,-1.6,.1);for(let r=0;r<2;r++)for(let i=0;i<10;i++)put(g,bx(.4,.35,.85,GOLD),-3.6+i*.8,-1.1-r*1.2,.1);return g};
 P.rca=c=>{const g=G();g.add(cy(4.9,.9,NI2));put(g,cy(4.7,1.6,P.dk(c,1)),0,0,.9);put(g,rg(4.15,3.2,8,NI),0,0,2);put(g,cy(3.2,6,P.dk(c,1)),0,0,2);put(g,rg(1.6,.8,.8,NI2),0,0,8);put(g,cy(.8,.1,HOLE),0,0,8);return g};
 // USB-A socket seen from the front, tongue at the top. blue = USB 3
 P.usba=(blue=1,tc)=>{const g=G(),t=tc||(blue?'#1f55c4':'#e4e4e0');g.add(P.holed(P.rr(13.8,6.4,.9),[P.rr(12.6,5.2,.5)],1.1,NI,.12));g.add(bx(13,5.6,.1,blue?dk('#0a1a48',.8):HOLE));put(g,bx(11,1.7,1,k.mat(t,{roughness:.55,metalness:0})),0,1.2,.1);for(let i=0;i<4;i++)put(g,bx(1,.5,.9,GOLD),[-3.5,-1,1,3.5][i],.1,.1);if(blue)for(let i=0;i<5;i++)put(g,bx(.45,.45,.06,GOLD),-4+i*2,1.2,1.12);for(const x of [-3,3]){put(g,bx(1.7,.6,.4,NI2),x,-2.3,.8);put(g,bx(1.7,.35,.4,NI2),x,2.45,.8)}return g};
 // a plain USB stick, L = how far it sticks out
 P.stick=(L=22)=>{const g=G(),m=P.paint('#1c1c1e'),o=(w,h,c,z)=>[[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c],[-w/2,-h/2+c],[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c]].map(p=>[...p,z]);put(g,bx(12.2,4.7,1.6,NI),0,0,.6);g.add(P.skin([o(16.8,8,1.8,1.4),o(16.8,8,1.8,L-1),o(15.6,7,1.6,L)],m));put(g,bx(13.6,.12,.05,HOLE),0,0,L);return g};
 // female XLR with a PUSH latch and two screws
 P.xlrf=sc=>{const g=G(),B=dk('#121314',.5),E=k.mat('#5a5c5f',{metalness:.7,roughness:.4});g.add(P.holed(P.rr(11.8,18.4,2.2,0,8.8),[P.rr(1,1,.3,0,2)],.8,B,.2));g.add(rg(11.3,9.7,1.6,B));put(g,rg(10.1,9.6,.5,E),0,0,1.6);g.add(cy(9.7,.15,HOLE));g.add(cy(7.3,2.6,dk('#26272a',.6)));put(g,bx(4,3,2.4,HOLE),0,8.2,.2);for(const [x,y] of [[-4.05,.1],[4.05,.1],[0,-3.95]]){put(g,rg(1.35,1.1,.08,E),x,y,2.6);put(g,cy(1.15,.06,HOLE),x,y,2.62)}
  const l=P.rr(9.8,5.2,2,0,14.1);put(g,pl(l,1.1,B,.3),0,0,.8);const t=P.text('PUSH',1.9,{color:'#c9ccd0'});put(g,t,0,14.1,2.02);put(g,bx(4.4,2.6,1,B),0,10.7,.7);for(const q of sc)put(g,P.screw(2.4,1.3),q[0],q[1],0);return g};
 // slide switch, n positions, at = position from the top. Ticks beside it are printed by the caller
 P.slide=(w=4.9,h=8.2,n=3,pos=2)=>{const g=G();g.add(P.holed(P.rr(w,h,.2),[P.rr(w-1,h-1,.1)],.9,NI2,.08));g.add(bx(w-1,h-1,.1,HOLE));const a=(h-1)/2,c=G();c.add(rb(w-1.1,a,2.6,.25,dk('#17181a',.55)));for(let i=0;i<5;i++)put(c,bx(w-1.2,.25,.2,HOLE),0,-a/2+.6+i*(a-1.1)/4,2.6);put(g,c,0,(h-1)/2-a/2-pos*(h-1-a)/(n-1),.1);return g};
 // printed outline
 P.outline=(w,h,r,x,y,t=.35)=>{const s=k.shape(P.rr(w,h,r,x,y).map(p=>p.map(u)));s.holes.push(new T.Path(P.rr(w-2*t,h-2*t,r-t,x,y).reverse().map(p=>new T.Vector2(...p.map(u)))));const m=k.mesh(new T.ShapeGeometry(s),ink('#f2f2ee'));return flat(m)};
 // shapes printed on buttons, r in mm
 P.sym=(kind,c,f=1)=>{const g=G(),q=pts=>{const o=k.mesh(new T.ShapeGeometry(k.shape(pts.map(p=>p.map(v=>u(v*f))))),ink(c));flat(o);o.material.side=T.DoubleSide;g.add(o)};
  if(kind=='play')q([[-1.9,-1.7],[2.1,0],[-1.9,1.7]]);if(kind=='ffwd'){q([[-3.9,-1.7],[0,0],[-3.9,1.7]]);q([[.1,-1.7],[4,0],[.1,1.7]])}if(kind=='rev'){q([[3.9,-1.7],[3.9,1.7],[0,0]]);q([[-.1,-1.7],[-.1,1.7],[-4,0]])}if(kind=='stop')q([[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]]);
  if(kind=='rec')g.add(flat(k.mesh(new T.CircleGeometry(u(1.75*f),32),ink(c))));
  if(kind=='power'){g.add(flat(k.mesh(new T.RingGeometry(u(1.75*f),u(2.3*f),40,1,Math.PI/2+.55,Math.PI*2-1.1),ink(c))));q([[-.27,0],[.27,0],[.27,2.7],[-.27,2.7]])}
  if(kind=='phones'){g.add(flat(k.mesh(new T.RingGeometry(u(1.05*f),u(1.45*f),30,1,-.15,Math.PI+.3),ink(c))));for(const x of [-1.2,1.2])q([[x-.35,-1.15],[x+.35,-1.15],[x+.35,.1],[x-.35,.1]])}
  return g};
 // backlit rubber key: dark surround, cap, symbol or word. o.lit(L) returns [cap colour, print colour] or null
 P.lit=[];
 P.key=(w,h,o)=>{const g=G(),off=o.off||'#2a2b2d',pr=o.print||'#f2f2ee';g.add(rb(w+1,h+1,.25,1.4,HOLE));const cap=rb(w,h,o.d||1.5,1.1,dk(off,.6),.35);g.add(cap);const f=flat(rb(w-.9,h-.9,(o.d||1.5)+.03,.8,ink(off)));g.add(f);const t=o.sym?P.sym(o.sym,pr,o.f||1):P.text(o.t,o.h||1.75,{color:'#ffffff'});put(g,t,0,0,(o.d||1.5)+.08);
  const C=c=>new T.Color(c).convertSRGBToLinear();if(o.lit)P.lit.push(L=>{const v=o.lit(L);f.material.color.copy(C(v?v[0]:off));cap.material.color.copy(C(v?v[0]:off));t.traverse(m=>m.material&&m.material.color.copy(C(v?v[1]:pr)))});return g};
 P.setLights=L=>P.lit.forEach(f=>f(L));
 P.foot=(r,h)=>{const g=G(),o=cy(r,h-1.1,dk('#0d0e0f',.9));g.add(o);put(g,cy(r,1.1,dk('#0d0e0f',.9),{top:r-1.1}),0,0,h-1.1);put(g,rg(5,3.2,.1,k.mat('#1d1f20')),0,0,h);put(g,cy(3.2,.1,HOLE),0,0,h);return g};
 P.backlight=root=>{for(const [x,y,z,i] of [[-9,1,-16,.4],[9,1,-16,.4],[16,.5,-2,.4],[-16,.5,-2,.4]]){const l=new T.PointLight('#ffffff',i,0,0);l.position.set(x,y,z);root.add(l)}};
 return P}
// rounded rectangle outline, counter-clockwise
AJAParts.rr=(w,h,r,cx=0,cy=0,n=6)=>{const a=w/2,b=h/2,o=[];r=Math.min(r,a,b);[[a-r,b-r],[-a+r,b-r],[-a+r,-b+r],[a-r,-b+r]].forEach(([x,y],q)=>{for(let i=0;i<=n;i++){const t=(q+i/n)*Math.PI/2;o.push([cx+x+Math.cos(t)*r,cy+y+Math.sin(t)*r])}});return o};
/* Blue AJA logo, traced from AJA's product photo. AJA_LOGO(k,P,w,{r}) gives a flat print, w = width of the letters in mm, r = with the ring and R behind it. */
const AJA_LOGO=(k,P,w,o={})=>{const W=1100,H=240,c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d'),s=1000/1519,pt=(x,y)=>[(x-23)*s+4,(y-46)*s+4],f=(p,d)=>{q.beginPath();p.forEach(([x,y])=>q.lineTo(...pt(x+d,y)));q.closePath();q.fill()},A=[[23,335],[300,46],[400,46],[675,335],[538,335],[348,124],[275,210],[345,210],[388,260],[230,260],[160,335]];
 q.fillStyle=o.c||'#0a9ee0';f(A,0);f(A,867);q.beginPath();q.moveTo(...pt(766,50));q.lineTo(...pt(870,50));q.lineTo(...pt(870,295));q.bezierCurveTo(...pt(870,350),...pt(800,390),...pt(727,390));q.lineTo(...pt(684,338));q.bezierCurveTo(...pt(740,346),...pt(766,335),...pt(766,295));q.closePath();q.fill();
 if(o.r){q.font='700 30px Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('R',1040,173);q.strokeStyle=q.fillStyle;q.lineWidth=5;q.beginPath();q.arc(1040,171,21,0,7);q.stroke()}
 const t=new k.T.CanvasTexture(c);t.encoding=k.T.sRGBEncoding;t.anisotropy=8;const m=new k.T.Mesh(new k.T.PlaneGeometry(P.u(w*W/1000),P.u(w*H/1000)),new k.T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));P.flat(m);const g=new k.T.Group;P.put(g,m,w*(W/2-504)/1000,-w*.02,0);return g};
/* Thunderbolt sign as AJA prints it: lightning with an arrow head. h = height in mm */
const AJA_BOLT=(P,h,c='#e6e8ea')=>P.flat(P.pl([[265,50],[352,50],[205,268],[332,268],[180,508],[218,533],[68,622],[100,455],[146,487],[248,312],[120,312]].reverse().map(([x,y])=>[(x-210)/572*h,(336-y)/572*h]),.02,P.ink(c)));
/* T-TAP word mark, traced from the same photo. h = height of the letters in mm; pro = with the line and the word Pro */
const AJA_TTAP=(k,P,h,pro)=>{const W=pro?1040:640,H=200,c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');q.fillStyle='#fff';const R=(x,y,w,h)=>q.fillRect(x-546,y-505,w,h),L=(p,cl)=>{q.beginPath();p.forEach(([x,y])=>q.lineTo(x-546,y-505));q.closePath();q.fill();if(cl){q.lineWidth=16;q.stroke()}};
 R(556,525,110,28);R(594,525,35,140);R(692,525,110,28);R(729,525,35,140);L([[780,665],[826,525],[866,525],[908,665],[872,665],[861,630],[828,630],[817,665]]);q.globalCompositeOperation='destination-out';L([[834,606],[845,562],[855,606]]);q.globalCompositeOperation='source-over';
 q.font='800 196px Barlow,"Myriad Pro",Arial,sans-serif';q.textBaseline='alphabetic';R(921,525,34,140);q.lineWidth=28;q.strokeStyle='#fff';q.beginPath();q.moveTo(940-546,539-505);q.lineTo(968-546,539-505);q.arc(968-546,570-505,31,-Math.PI/2,Math.PI/2);q.lineTo(940-546,601-505);q.stroke();
 q.globalCompositeOperation='destination-out';q.strokeStyle='#000';L([[645,595],[688,595],[685,568],[737,608],[685,650],[688,622],[645,622]],1);q.globalCompositeOperation='source-over';q.fillStyle='#fff';L([[645,595],[688,595],[685,568],[737,608],[685,650],[688,622],[645,622]]);q.font='700 46px Arial,sans-serif';q.fillText('TM',1026-546,560-505);
 if(pro){R(1130,505,9,180);q.font='600 178px "Barlow Semi Condensed",Barlow,Arial,sans-serif';q.fillText('Pro',1170-546,665-505,300)}
 const t=new k.T.CanvasTexture(c);t.encoding=k.T.sRGBEncoding;t.anisotropy=8;const m=new k.T.Mesh(new k.T.PlaneGeometry(P.u(h*W/140),P.u(h*H/140)),new k.T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));P.flat(m);return m};
