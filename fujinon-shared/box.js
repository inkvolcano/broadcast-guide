/* 3D model of the large Fujinon box lenses: UA125x8, UA107x8.4 (AF), UA107x8.4, UA80x9, UA70x8.7, UA27x6.5, XA99x8.4.
   Sizes in mm, measured in the outline drawings (Fig. 1) of the operation manuals. The body is the same on all seven, only the length and a few parts differ.
   s = distance in front of the mounting face (z), h = height above the lens axis (y), u = distance to the right, seen from behind (x = -u). Building blocks: lens3d.js. */
window.FUJI_BOX=(k,id)=>{
const S=.025,H=FUJI3D(k,S),{T,PI,deg,ink,nik,dk,G,put,box,cyl,ring,frame,plate,txt,line,dot,F,loft,at,tube,scr,turn,knurl,hr10,fit}=H;
/* rounded box around its own middle */
const rb=(w,h,d,r,m,b)=>{const g=new T.Group;put(g,H.rb(w,h,d,r,m,b),0,0,-d/2);return g};
/* what differs: length, printed figures, glass radius, shift of handle, foot and module opening, kind of rear plate */
const Z={ua125:{L:635,z:['8','11','16','30','56','105','198','372','633','1000'],num:['125',149.6,87],t:['UA125x8  1:1.7/8-1000',286,157]},
 ua107af:{L:670,z:['8.4','11','16','30','55','100','175','310','520','832'],num:['107',151.5,85.8],t:['UA107x8.4  1:1.7/8.4-900',309,156],dx:61,rib:1,cut:1},
 ua107:{L:610,z:['8.4','11','16','30','56','103','190','343','575','900'],num:['107',151.5,85.8],t:['UA107x8.4  1:1.7/8.4-900',309,156],rib:1,cut:1},
 ua80:{L:610,z:['9','11','15','25','45','75','135','235','410','720'],num:['80',149,95],t:['UA80x9  1:1.7/9-720',283,157],x12:1},
 ua70:{L:610,z:['8.7','10','15','24','44','78','142','244','392','610'],num:['70',139,91],t:['UA70x8.7  1:1.7/8.7-610',273,146]},
 ua27:{L:537.6,z:['6.5','9.8','14','20','29','42','60','86','125','180'],num:['27',137.5,92.9],t:['UA27x6.5  1:1.5/6.5-180',273.6,146.4],f0:'1.5',dh:-5,foot:358.5,rail:[84.6,244.6],mod:[95.4,231.8],nost:1,cut:1,glass:88},
 hzk:{L:670.2,z:['25','32','45','70','120','200','300','470','700','1000'],irs:['2.8','4','5.6','8','11','16','C'],en:['x1','x1.5'],glass:106.25,rail:[238.5,416],mod:[256,392],foot:492,cut:1,hz:1,lcd:1},
 xa99:{L:610,z:['8.4','11','18','30','60','100','160','260','470','832'],num:['99',145,94],t:['XA99x8.4  1:1.7/8.4-832',312,160],rib:1,cut:1,hd:1}}[id];
const V={dx:0,dh:0,f0:'1.7',glass:107,...Z},L=V.L,dx=V.dx,dh=V.dh,rail=V.rail||[178+dx,356+dx],mod=V.mod||[223+dx,359+dx],foot=V.foot||432+dx,irs=V.irs||[V.f0,'2','2.8','4','5.6','8','11','16','C'],LC=id=='ua125'||V.lcd,H27=id=='ua27'||V.hz;
/* k.part copies materials, so a lamp is found again by its tag: tag(m) marks it, each(m,f) runs f on every copy in the parts */
const lin=c=>new T.Color(c).convertSRGBToLinear();let tagN=0;const tag=m=>{m.userData.lamp=++tagN;return m},copies={},each=(m,f)=>{const id=m.userData.lamp,l=copies[id]??[];if(!l.length){for(const p of Object.values(k.parts))for(const q of p)q.obj.traverse(o=>{if(o.isMesh)for(const c of [].concat(o.material))if(c.userData.lamp===id&&!l.includes(c))l.push(c)});if(built)copies[id]=l}f(m);l.forEach(f)};let built=false;
const grey=k.mat('#2d2f32',{roughness:.62,metalness:.22}),blk=k.mat('#191a1c',{roughness:.62,metalness:.2}),blk2=k.mat('#101113',{roughness:.7}),pan=k.mat('#0c0d0e',{roughness:.45}),rub=k.mat('#1b1c1e',{roughness:.85}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),gld=k.mat('#c9a44c',{metalness:.85,roughness:.3}),hole=k.mat('#030303',{roughness:1}),lampm=()=>new T.MeshStandardMaterial({color:'#5b6060',roughness:.35}),green='#22b573';
const cam=G(k.scene,0,0,-L/2),bar=G(cam),pt=(i,o,x)=>k.part(i,o,x);
/* ================= cross-section ================= */
/* closed outline: flat curve on top, rounded corners, bulging sides. Every outline has the same number of points, so they can be joined. */
const sec=({T:t,tc,ut,us,hs,w,uB,hB,ub,bc,B},n=10)=>{const q=[],bz=(a,b,c,i)=>{const x=i/n;return [0,1].map(d=>(1-x)*(1-x)*a[d]+2*x*(1-x)*b[d]+x*x*c[d])};
 for(let i=0;i<n;i++){const u=ut*i/n;q.push([u,t-tc*(u/ut)**2])}
 const a=[ut,t-tc],c=[us,hs];for(let i=0;i<n;i++)q.push(bz(a,[us-1.5,t-tc-3],c,i));
 for(let i=0;i<24;i++)q.push(sideAt({us,hs,w,uB,hB},hs+(hB-hs)*i/24));
 for(let i=0;i<n;i++)q.push(bz([uB,hB],[uB-1.5,B+bc+3],[ub,B+bc],i));for(let i=0;i<=n;i++){const u=ub*(1-i/n);q.push([u,B+bc*(u/ub)**2])}
 return [...q,...q.slice(1,-1).reverse().map(([u,h])=>[-u,h])]};
const sideAt=({us,hs,w,uB,hB},h)=>{const c=-4,f=h>c?us+(w-us)*(1-((h-c)/(hs-c))**2):uB+(w-uB)*(1-((h-c)/(hB-c))**2);return [f,h]};
const O={T:132,tc:6,ut:110,us:127.5,hs:109,w:134.6,uB:129.6,hB:-101,ub:110,bc:6,B:-132},Bd={T:129.3,tc:5.8,ut:108.5,us:125,hs:105.4,w:132,uB:127,hB:-105.7,ub:108.5,bc:5.8,B:-129.3},In={T:103,tc:.5,ut:104,us:115,hs:88,w:122.6,uB:117.6,hB:-100,ub:104,bc:.6,B:-118.6};
const bU=h=>h>Bd.hs||h<Bd.hB?125:sideAt(Bd,h)[0];
/* skin made of rows: each row is an outline plus a distance s that may change with u and h */
const skin=(p,rows,m)=>{const v=[],ix=[],n=rows[0].length;for(const r of rows)for(let j=0;j<=n;j++){const [u,h,s]=r[j%n];v.push(-u*S,h*S,s*S)}for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;ix.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;p.add(o);return o};
const on=(q,f)=>q.map(([u,h])=>[u,h,typeof f=='function'?f(u,h):f]);
/* pieces of the side wall between two heights: iv(h) gives [s0,s1], U(h) the distance from the middle */
const strips=(p,hs,iv,U,m)=>{const v=[],n=[];for(const g of [1,-1])for(let i=0;i<hs.length-1;i++){const [a,b]=[hs[i],hs[i+1]],A=iv(a+1e-6),B=iv(b-1e-6);if(!A||!B)continue;const ua=U(a+1e-6),ub=U(b-1e-6),l=Math.hypot(b-a,ub-ua)||1,N=[g*(b-a)/l,-(ub-ua)/l,0],P=[[g*ua,a,A[0]],[g*ua,a,A[1]],[g*ub,b,B[0]],[g*ub,b,B[1]]];for(const j of g>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]){v.push(P[j][0]*S,P[j][1]*S,P[j][2]*S);n.push(...N)}}
 const o=new T.BufferGeometry;o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.setAttribute('normal',new T.Float32BufferAttribute(n,3));const q=k.mesh(o,m);q.material=q.material.clone();q.material.side=T.DoubleSide;p.add(q);return q};
/* sloping walls between two outlines [s,h,u], on both sides */
const walls=(p,a,b,m)=>{const v=[];for(const g of [1,-1])for(let i=0;i<a.length-1;i++){const w=([s,h,u])=>[g*u*S,h*S,s*S],q=[a[i],a[i+1],b[i],b[i+1]].map(w);v.push(...q[0],...q[1],...q[2],...q[1],...q[3],...q[2])}const o=new T.BufferGeometry;o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.computeVertexNormals();const q=k.mesh(o,m);q.material=q.material.clone();q.material.side=T.DoubleSide;p.add(q);return q};
/* frame on a side: g = 1 the side with the indicator (left, seen from behind), -1 the other. Local x runs to the right for someone who looks at that side, y up, z outwards */
const side=(p,g,s,h0,h1,d=0)=>{const a=bU(h0),b=bU(h1),f=F(p,g*(a+b)/2,(h0+h1)/2,s,[0,0,-g],[g*(b-a),h1-h0,0]);const z=G(f,0,0,d);return z};
/* ================= shroud ================= */
const shroud=G(bar),sh=G(shroud),hR=(h,o=0)=>L-79.4-8.4*(132-h)/264+o;
const HL=[[48.6,388],[50,398],[53,404.5],[56,410],[60,414.5],[65,419],[105,442.5],[107.5,443.8],[110,443],[112,440],[113,436]].map(([h,s])=>[h+dh,s+dx]),h0=48.6+dh,h1=113+dh,sL=h=>at(HL,h),d1=4.5,gr=h=>h<-44&&h>-49.2?1.3:0;
if(!V.hz){/* top and bottom */
 const q=sec(Bd),n=q.length/2,top=q.filter(([,h])=>h>=Bd.hs-.01),bot=q.filter(([,h])=>h<=Bd.hB+.01),arc=(l,s1)=>{l=[...l].sort((a,b)=>a[0]-b[0]);const v=[],nr=[],ix=[];l.forEach(([u,h],i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],e=Math.hypot(b[0]-a[0],b[1]-a[1]),sg=h>0?1:-1;for(const s of [75.6,s1(h)]){v.push(-u*S,h*S,s*S);nr.push((b[1]-a[1])/e*sg,(b[0]-a[0])/e*sg,0)}});const up=l[0][1]>0;for(let i=0;i<l.length-1;i++){const a=2*i;up?ix.push(a,a+2,a+1,a+1,a+2,a+3):ix.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(nr,3));g.setIndex(ix);const o=k.mesh(g,grey);o.material=o.material.clone();o.material.side=T.DoubleSide;sh.add(o)};
 arc(top,h=>hR(h,6));/* the bottom is open where the servo modules sit */
 const low=[...bot].sort((a,b)=>a[0]-b[0]),f=(a,b)=>low.filter(([u])=>u>=a&&u<=b);arc(f(-200,-91),h=>hR(h,6));arc(f(91,200),h=>hR(h,6));
 const mid=low.filter(([u])=>Math.abs(u)<=98);for(const [a,b] of [[75.6,rail[0]+4],[rail[1]-4,L-86]]){const v=[],ix=[];mid.forEach(([u,h])=>v.push(-u*S,h*S,a*S,-u*S,h*S,b*S));for(let i=0;i<mid.length-1;i++){const c=2*i;ix.push(c,c+1,c+2,c+1,c+3,c+2)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,grey);o.material=o.material.clone();o.material.side=T.DoubleSide;sh.add(o)}
 /* sides with the recess of the handle */
 const hs=[];for(let h=Bd.hB;h<Bd.hs;h+=5)hs.push(h);hs.push(Bd.hs,-44,-49.2);const lo=hs.filter(h=>h<h0).concat(h0).sort((a,b)=>a-b);
 strips(sh,lo,h=>[75.6,hR(h,6)],h=>bU(h)-gr(h),grey);
 /* dark strips behind the groove and the rear edge, so that no light comes through */
 strips(sh,[-53,-40],h=>[73,hR(h,6)],h=>bU(h)-1.9,blk);strips(sh,lo.filter(h=>h<h0-2),h=>[70,90],h=>bU(h)-2.2,blk);
 const hi=[...HL.map(q=>q[0]),...hs.filter(h=>h>h0&&h<h1)].sort((a,b)=>a-b),bw=h=>h>Bd.hs?bw0(h):bU(h);function bw0(h){const t=sec(Bd,40).filter(([u,y])=>u>0&&y>=Bd.hs-1).sort((a,b)=>a[1]-b[1]);return at(t.map(([u,y])=>[y,u]),h)}
 strips(sh,hi.filter(h=>h<=Bd.hs),h=>[sL(h),hR(h,6)],bw,grey);
 if(h1>Bd.hs)strips(sh,hi.filter(h=>h>=Bd.hs),h=>[sL(h),hR(h,6)],h=>bw(h)-.6,grey);
 const fl=h=>bw(Math.min(h,Bd.hs))-d1,in0=[[65,387,192.5],[67,393,188],[69.3,398,183.6],[92,409.6,170.4],[95,409.5,171.5],[96.8,405.7,175.7]].map(([h,a,b])=>[h+dh,a+dx,b+dx]),iL=h=>at(in0.map(q=>[q[0],q[1]]),h),iR=h=>at(in0.map(q=>[q[0],q[2]]),h),a0=in0[0][0],a1=in0.at(-1)[0],e0=h0+2,e1=h1-2,fh=[e0,...in0.map(q=>q[0]),...HL.map(q=>q[0]).filter(h=>h>e0&&h<e1),e1].sort((a,b)=>a-b);
 const s2=h=>sL(h)-3;strips(sh,fh.filter(h=>h<=a0),h=>[75.6,s2(h)],fl,blk);strips(sh,fh.filter(h=>h>=a1),h=>[75.6,s2(h)],fl,blk);const mh=fh.filter(h=>h>=a0&&h<=a1);strips(sh,mh,h=>[75.6,iR(h)],fl,blk);strips(sh,mh,h=>[iL(h),s2(h)],fl,blk);
 const cl=HL.map(([h,s])=>[s,h,bw(h)-(h>Bd.hs?.6:0)]),ci=HL.map(([h])=>{const y=Math.max(e0,Math.min(e1,h));return [s2(y),y,fl(y)]});walls(sh,[[75.6,h0,bU(h0)],...cl,[75.6,h1,bw(h1)-.6]],[[75.6,e0,fl(e0)],...ci,[75.6,e1,fl(e1)]],blk);
 /* grip: slot with sloping ends; the hand goes up behind the upper edge */
 const lp=in0.map(q=>[q[1],q[0],fl(q[0])]).concat([...in0].reverse().map(q=>[q[2],q[0],fl(q[0])])),W=[[72.3,385,195],[73,386,194],[75,387.5,192.5],[90.7,395.4,184.3],[91.4,395.4,184.3],[92,395,184.7]].map(([h,a,b])=>[h+dh,a+dx,b+dx]),dp=104,ip=W.map(q=>[q[1],q[0],dp]).concat([...W].reverse().map(q=>[q[2],q[0],dp]));walls(sh,[...lp,lp[0]],[...ip,ip[0]],blk2);
 strips(sh,W.map(q=>q[0]),h=>[at(W.map(q=>[q[0],q[2]]),h),at(W.map(q=>[q[0],q[1]]),h)],()=>dp,hole);
 for(const g of [1,-1]){const b=G(sh,g*(fl(a1)-3),94.6+dh,290+dx);b.add(rb(7,4,204,1.6,grey,.6));if(g>0)pt('handle',b,{zoom:12,n:[1,.15,0],at:[.1,-.2,0]})}
 pt('shroud',sh,{zoom:16,n:[1,.15,.1],at:[bU(20)*S,20*S,330*S]})}
/* bottom rim around the module opening, foot */
{const [a,b]=rail,c=(a+b)/2,w=b-a;for(const u of [-93,93])put(shroud,rb(5,5.6,w,1,blk,.4),-u,-127.4,c);for(const s of [a+2.5,b-2.5])put(shroud,rb(186,5.6,5,1,blk,.4),0,-128.4,s)}
{const f=G(bar,0,-128,foot);f.add(rb(110,11,30,5,blk,1));put(f,rb(110,11,29,5,rub,2),0,-9.6,0);pt('foot',f,{zoom:9,n:[.4,-1,.2],at:[0,-.3,0]})}
{/* knobs that hold the shroud */
 for(const g of [1,-1]){const f=side(shroud,g,95,66+dh,98+dh,-.5),y0=f.position.y;const sp=[];for(let i=0;i<=24;i++){const a=PI/2+i/24*PI;sp.push([23.5*Math.cos(a),23.5*Math.sin(a)])}sp.push([19,-23.5],[19,23.5]);put(f,plate(sp,6,blk,.8),0,0,-4);
  const kn=G(f,0,0,2);kn.add(cyl(13,4,blk2));const c=G(kn,0,0,3);c.add(cyl(15,8.6,rub,{seg:48}));for(let i=0;i<26;i++){const a=i/26*2*PI,b=rb(2.1,1.6,7.4,.4,rub,.2);b.rotation.z=a;put(c,b,15.3*Math.cos(a),15.3*Math.sin(a),4.2)}put(c,cyl(13.6,.8,rub,{top:12.6,seg:48}),0,0,8.6);pt('knob',c,{zoom:6,n:[.05,.1,1]})}}
/* print on the shroud */
if(!V.hz){const y=V.hd?[-24,-63.6]:[-74.5,-84.4],pr=(t,a,b,h,z,c)=>{const f=side(shroud,1,(a+b)/2,h-3,h+3,.12);const o=fit(f,0,t,-Math.abs(a-b)/2,Math.abs(a-b)/2,0,z,{color:c||ink});return f};pr(V.num[0],V.num[1],V.num[2],y[0],20.5,V.hd?ink:green);const f=pr(V.t[0],V.t[1],V.t[2],y[1],5.9);pt('model',f,{zoom:9,n:[0,0,1]})}
/* ================= hood ================= */
if(V.hz)window.FUJI_HZK({k,H,bar,shroud,sh,pt,lampm,tag,blk,blk2,hole,at,V,rail});else{const hood=G(shroud),n=sec(O),i=sec(In),sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},sc=(u,h)=>Math.abs(h+8)<93?8.4*(1-((h+8)/93)**2)*sm(112,121,Math.abs(u)):0,fr=(o=0)=>(u,h)=>L-o-9.4*(132-h)/264-sc(u,h),off=(q,d)=>q.map(([u,h])=>{const l=Math.hypot(u,h);return [u-u/l*d,h-h/l*d]}),re=o=>(u,h)=>hR(h,o),mix=(a,b,t)=>a.map((p,j)=>p.map((v,z)=>v+(b[j][z]-v)*t));
 const rows=[on(off(n,3.2),re(0)),on(off(n,.8),re(.2)),on(n,re(1.2))],b=on(n,fr(1.6));for(let j=1;j<=8;j++)rows.push(mix(rows[2],b,j/8));skin(hood,rows,blk);
 skin(hood,[b,on(off(n,.6),fr(.4)),on(off(n,1.8),fr(0)),on(mix(n,i,.55),fr(.3)),on(off(i,-1.6),fr(.8))],blk);
 const bk=L-52;skin(hood,[on(off(i,-1.6),fr(.8)),on(i,fr(2.4)),on(off(i,1.2),()=>bk+8),on(off(i,2),()=>bk)],blk2);
 pt('hood',hood,{zoom:16,n:[.6,.2,1],at:[132*S,-20*S,(L-40)*S]});
 /* front panel with the round opening */
 {const g=new T.Shape(off(i,1.4).map(([u,h])=>new T.Vector2(-u*S,h*S))),c=new T.Path;c.absarc(0,0,(V.glass<100?103:112)*S,0,2*PI);g.holes.push(c);const o=k.mesh(new T.ShapeGeometry(g,60),blk2);put(hood,o,0,0,bk)}
 /* tally lamps: two on the front, two on the sides */
 const lamps=[],lm=(p,x,y,z)=>{const m=tag(lampm()),q=[];for(const [cx,a0] of [[3.2,-PI/2],[-3.2,PI/2]])for(let j=0;j<=10;j++)q.push([cx+3.9*Math.cos(a0+j/10*PI),3.9*Math.sin(a0+j/10*PI)]);const o=plate(q,1,m,.3);put(p,o,x,y,z);lamps.push(m);return o};
 const t0=G(hood);for(const u of [-111,111])lm(t0,-u*.965,85.5,bk+.2);pt('tallyf',t0,{zoom:9,n:[.2,.15,1],at:[107*S,85.5*S,bk*S]});
 for(const g of [1,-1]){const a=sideAt(O,75)[0],e=sideAt(O,96)[0],f=F(hood,g*(a+e)/2,85.5,L-53.8,[0,0,-g],[g*(e-a),21,0]),q=[];for(const [cx,a0] of [[9.4,-PI/2],[-9.4,PI/2]])for(let j=0;j<=10;j++)q.push([cx+4*Math.cos(a0+j/10*PI),4*Math.sin(a0+j/10*PI)]);const m=tag(lampm());put(f,plate(q.map(([x,y])=>[x*1.05,y*1.1]),.5,blk2,.1),0,0,0);put(f,plate(q,1.1,m,.3),0,0,.1);lamps.push(m);pt('tally',f,{zoom:8,n:[0,.1,1]})}
 bar.userData.lamps=lamps}
/* ================= front of the lens ================= */
{const g=G(bar),z=L-57,R=V.glass,o=R<100?106.5:121.4;turn(g,[[z-60,o-1],[z+2,o-1],[z+6,o-1.6],[z+6,o-4],[z+3,o-4.4],[z+3,R+5.5],[z+5,R+5],[z+5,R+2.6],[z+1,R+2],[z-4,R],[z-60,R]],blk2);if(R<100)for(const r of [96,100])turn(g,[[z+3,r],[z+3.6,r+.4],[z+3.6,r+1.4],[z+3,r+1.8]],blk);
 const f=R*1.42,th=Math.asin((R-.5)/f),sp=new T.SphereGeometry(f*S,60,24,0,2*PI,0,th);sp.rotateX(PI/2);const gl=k.mesh(sp,new T.MeshPhysicalMaterial({color:V.hz?'#101a14':'#1c1013',roughness:.04,metalness:.2,transparent:true,opacity:.5,clearcoat:1}));gl.castShadow=false;put(g,gl,0,0,z-4-f*Math.cos(th));
 const e=(r,q,c,a)=>{const w=Math.asin(r/q),m=new T.SphereGeometry(q*S,48,20,0,2*PI,0,w);m.rotateX(PI/2);const x=k.mesh(m,new T.MeshPhysicalMaterial({color:c,roughness:.1,metalness:.25,transparent:true,opacity:a}));x.castShadow=false;return [x,q*Math.cos(w)]};
 for(const [r,q,c,a,d] of [[R*.72,R*1.3,V.hz?'#17231b':'#2a1f18',.45,34],[R*.5,R*.9,'#1a2520',.5,62],[R*.3,R*.6,'#12222a',.8,92]]){const [x,y]=e(r,q,c,a);put(g,x,0,0,z-d-y);turn(g,[[z-d,r],[z-d+16,r+R*.2]],dk,48)}turn(g,[[z-130,.1],[z-130,R*.4]],dk,48);turn(g,[[z-60,R],[z-130,R*.35]],dk,60);
 pt('front',g,{zoom:15,n:[.3,.1,1],at:[0,0,(z+4)*S]})}
/* ================= inside, visible without the shroud ================= */
const inn=G(bar);{const m1=k.mat('#2a2c2f',{roughness:.55,metalness:.4}),m2=k.mat('#1d1f21',{roughness:.6,metalness:.3}),q0=mod[1]+53;/* taken from the underside sketch of the UA125 manual, p. 43 */
 turn(inn,[[q0,70],[q0,122],[q0+4,124],[L-100,124],[L-99,121],[L-50,121],[L-50,118]],m1,96);turn(inn,[[75,60],[q0,70]],m2,60);
 const cx=(mod[0]+mod[1])/2-4;put(inn,box(185,20,190,m2),0,-66,cx);for(const u of [-92,92])put(inn,box(4,76,190,m2),-u,-20,cx);for(const u of [-74,74])for(const h of [30,64])put(inn,rb(12,8,q0-75,2,m1,.6),-u,h,(q0+75)/2);
 /* servo modules: outline measured (dash-dot lines in Fig. 1), focus on the indicator side */
 for(const [u,t] of [[-53,'FOCUS'],[53,'ZOOM']]){const b=G(bar,-u,-98,(mod[0]+mod[1])/2);b.add(rb(62,44,mod[1]-mod[0],2,blk,.6));const f=F(b,0,-22.1,0,[0,0,-1],[-1,0,0]);if(new T.Vector3(0,0,1).applyQuaternion(f.quaternion).y>0)f.rotateX(PI);put(f,txt(t,7),34,0,.1);f.children.at(-1).scale.x*=1;put(f,ring(13,11,.4,nik),-8,0,0);put(f,cyl(10.6,.3,blk2),-8,0,0);put(f,box(2.4,14,.3,nik),-8,0,.3);pt(t=='FOCUS'?'mfocus':'mzoom',b,{zoom:9,n:[.2,-1,.1],at:[0,-22*S,0]})}
 /* control board on the indicator side; the layout follows the board drawing */
 const w=134,hh=57.6,b=F(bar,101,14,mod[0]+(mod[1]-mod[0])/2+(id=='ua27'?0:-22),[0,0,-1],[0,1,0]),pcb=k.mat('#0f5a3c',{roughness:.6});put(b,box(w,hh,1.6,pcb),0,0,0);const X=x=>(x-.5)*w,Y=y=>(.5-y)*hh;for(const [x,y] of [[.02,.05],[.985,.05],[.02,.95],[.985,.95]])put(b,cyl(1.6,1,nik),X(x),Y(y),.8);
 const dip=(x,y,n)=>{const g=G(b,X(x),Y(y),.8);g.add(box(6,n*1.5+2,2.6,k.mat('#b8321f')));put(g,box(6,n*1.5+2,2.4,k.mat('#b8321f')),0,0,1.2);for(let i=0;i<n;i++)put(g,box(2.6,.9,.4,k.mat('#eee')),.6,(i-(n-1)/2)*1.5,2.5);return g},sq=(x,y,a,c)=>{const g=G(b,X(x),Y(y),.8);put(g,box(a,a,2.6,blk),0,0,1.2);put(g,cyl(a*.32,1.4,k.mat(c)),0,0,2.5);return g};
 if(LC){const D=[dip(.622,.37,8),dip(.622,.68,8)];const l=G(b,X(.765),Y(.36),.8);put(l,box(24,24,3,blk),0,0,1.4);put(l,box(21,21,.2,k.mat('#a9b6a4',{roughness:.4})),0,0,3);pt('lcd',l,{zoom:5,n:[0,0,1]});const s1=sq(.62,.86,5,'#e8e8e8'),s2=sq(.675,.86,5,'#e8e8e8'),r=sq(.815,.08,5,'#e8e8e8');pt('selset',s2,{zoom:3,n:[0,0,1]});pt('reset',r,{zoom:3,n:[0,0,1]});pt('sw3151',D[0],{zoom:3,n:[0,0,1]});pt('sw3150',D[1],{zoom:3,n:[0,0,1]});pt('gain',sq(.41,.47,5,'#3a6ea5'),{zoom:3,n:[0,0,1]});if(V.hz){const g=G(b,X(.67),Y(.18),.8);put(g,box(6,3,2.4,nik),0,0,1);put(g,box(1.6,1.6,1.4,blk),-1,0,2.4);pt('sw2305',g,{zoom:3,n:[0,0,1]})}}
 else{const ys=[.5,.6,.7,.8],D=[dip(.79,.505,4),dip(.79,.6,4),dip(.79,.7,4),dip(.79,.8,4),dip(.845,.55,6),dip(.845,.73,6)];pt('s708',D[0],{zoom:4,n:[0,0,1]});pt('s710',D[4],{zoom:4,n:[0,0,1]});put(b,box(16,16,2.4,blk),X(.615),Y(.47),1.8);const sl=(x,y)=>{const g=G(b,X(x),Y(y),.8);put(g,box(6,3,2.4,nik),0,0,1);put(g,box(1.6,1.6,1.4,blk),-1,0,2.4);return g};pt('s704',sl(.875,.32),{zoom:3,n:[0,0,1]});pt('s703',sl(.94,.13),{zoom:3,n:[0,0,1]});for(const [x,y] of [[.34,.17],[.41,.17],[.54,.16]])sl(x,y);pt('gain',sq(.4,.49,5,'#3a6ea5'),{zoom:3,n:[0,0,1]})}
 pt('board',b,{zoom:8,n:[0,0,1]})}
/* ================= rear housing ================= */
const hs=G(bar);{const q=sec(Bd),of=d=>q.map(([u,h])=>{const l=Math.hypot(u,h);return [u-u/l*d,h-h/l*d]});/* flat areas in the bulging sides, for the panels */
 const A=[[1,-12.4,101.8,23.6,64.6],[1,-99.4,-79.01,23.6,64.6],[1,-79,-16.6,23.6,64.6,13.6],[-1,-90.4,62.8,10,55.8]],ex=[-99.41,-99.4,-79.01,-79,-90.41,-90.4,-16.6,-16.59,-12.41,-12.4,62.8,62.81,101.8,101.81],base=(()=>{const h=q.slice(0,q.length/2+1).filter(([u])=>u>0),o=[];q.forEach(([u,y],i)=>{const n=q[(i+1)%q.length],l=[];if(Math.abs(u)>120&&Math.abs(n[0])>120)for(const e of ex)if((e-y)*(e-n[1])<0)l.push(e);l.sort((a,b)=>(a-b)*(n[1]>y?1:-1));o.push([u,y],...l.map(e=>[Math.sign(u)*(u+(n[0]-u)*(e-y)/(n[1]-y))*Math.sign(u),e]))});return o})(),cut=s=>base.map(([u,h])=>{for(const [g,a,b,s0,s1,d=.8] of A)if(Math.sign(u)==-g&&h>=a&&h<=b&&s>s0&&s<s1){const x=bU(a)+(bU(b)-bU(a))*(h-a)/(b-a);return [-g*(x-d),h,s]}return [u,h,s]});
 const bo=d=>base.map(([u,h])=>{const l=Math.hypot(u,h);return [u-u/l*d,h-h/l*d]});
 skin(hs,[on(bo(30),18.2),on(bo(1.2),18.2),on(bo(.3),18.5),cut(19.4),cut(23.6),cut(23.61),cut(55.79),cut(55.8),cut(64.59),cut(64.6),cut(74.4),on(bo(.6),75.2),on(bo(24),75.2)],blk);
 for(const g of [1,-1])put(hs,rb(10,181,8,2,blk,.6),g*122,-14,15.2)}
const PL=(q,r,b=.3)=>{/* rounded polygon */const o=[];q.forEach((p,i)=>{const a=q[(i+q.length-1)%q.length],c=q[(i+1)%q.length],R=p[2]??r,e=(x)=>{const l=Math.hypot(x[0]-p[0],x[1]-p[1]);return [p[0]+(x[0]-p[0])/l*Math.min(R,l/2),p[1]+(x[1]-p[1])/l*Math.min(R,l/2)]},A=e(a),C=e(c);for(let j=0;j<=5;j++){const t=j/5;o.push([0,1].map(d=>(1-t)*(1-t)*A[d]+2*t*(1-t)*p[d]+t*t*C[d]))}});return o},rc=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
/* rear plate. rp: local x = u, y = h, z points backwards */
const rp=F(bar,0,0,0,[-1,0,0],[0,1,0]),pl=(q,r,z0,z1,m=blk)=>put(rp,plate(PL(q,r),z1-z0,m,.4),0,0,z0);
{pl(rc(-120.5,-135.5,120.5,123.5),14,-19,-9,blk);
 /* frame and ribs */
 const b=(u0,h0,u1,h1)=>put(rp,rb(Math.abs(u1-u0),Math.abs(h1-h0),8,1,blk,.4),(u0+u1)/2,(h0+h1)/2,-4.6);
 {const g=k.shape(PL(rc(-120.5,-135.5,120.5,123.5),14).map(([x,y])=>[x*S,y*S])),a=new T.Path(PL(rc(-114,81,114,117.3),13).map(([x,y])=>new T.Vector2(x*S,y*S))),c=new T.Path(PL(rc(-111.5,-125.5,111.5,72.5),6).map(([x,y])=>new T.Vector2(x*S,y*S)));g.holes.push(a,c);put(rp,k.ext(g,8*S,blk,.4*S),0,0,-9)}
 const R=V.rib,rw=R?1.8:2.2;b(-111,-rw,-46,rw);b(46,-rw,111,rw);b(-rw,46,rw,73);b(-rw,-88,rw,-46);b(-rw,-126,rw,-118);for(const u of [-62,62]){b(u-rw,-60,u+rw,-46);b(u-rw,-31,u+rw,56);if(u<0)b(u-rw,-126,u+rw,-70);else b(u-rw,-79,u+rw,-70)}
 put(rp,ring(47,36,8.4,blk),0,0,-9);
 for(const [u,h,r] of [[-62,65,9.6],[62,65,9.6],[-62,-63,9.6],[62,-63,9.6],[-63,-38,7],[63,-38,7]]){const c=G(rp,u,h,-9);c.add(cyl(r,8.2,blk));put(c,cyl(r>8?5:4,.5,nik),0,0,8);put(c,cyl(r>8?2.8:2,.1,hole,{seg:r>8?6:20}),0,0,8.5)}
 {const c=G(rp,30,95,-9);c.add(cyl(4,6,blk2));put(c,cyl(2,.1,hole),0,0,6)}
 for(const h of [0,1,2,3,4,5]){const a=PI/2+h*PI/3;const s=scr(rp,42*Math.cos(a),42*Math.sin(a),-.6,2.7);if(R&&!h){s.visible=false;put(rp,cyl(1.3,.2,hole),0,39,-.6)}}
 /* covers in the pockets */
 pl(rc(-111,-79.5,-94,-17),4,-9,-6,blk2);pl([[80.5,-78],[111,-78],[111,-2],[80.5,-2]],6,-9,-6,blk2);if(R)pl(rc(-94,-23.5,-68.5,33),2,-9,-7,blk2);else{pl(rc(-94,-14,-64,41),2,-9,-7.4,blk2);put(rp,ring(10,9.4,.4,nik),-80,24,-7.4)}put(rp,cyl(6,1.4,blk2),-80,50,-9);put(rp,cyl(1,.2,hole),-80,50,-7.6);
 {const l=Math.hypot(17,56),a=Math.atan2(-56,17),o=rb(l,3,7.6,1,blk,.3);o.rotation.z=a;put(rp,o,-102.5,-97,-4.8)}
 /* foot of the plate */
 {const g=k.shape(PL([[-27,-133,.5],[-24,-144],[-19,-150],[19,-150],[24,-144],[27,-133,.5]],4).map(([x,y])=>[x*S,y*S]));for(const q of [[[-21,-136],[-3,-136],[-3,-146.5],[-17,-146.5]],[[3,-136],[21,-136],[17,-146.5],[3,-146.5]]])g.holes.push(new T.Path(PL(q,3).map(([x,y])=>new T.Vector2(x*S,y*S))));put(rp,k.ext(g,8*S,blk,.4*S),0,0,-9)}
 /* hook */
 const hk=G(rp,0,0,-1);put(hk,plate([[-71,117.2],[-71,101],[-35,101],[-35,108],[35,108],[35,101],[71,101],[71,117.2]],3,nik,.4),0,0,-3);for(const u of [-63,-39,0,39,63]){put(hk,cyl(3.3,1.2,blk2),u,113,0);put(hk,cyl(1.7,.1,hole,{seg:6}),u,113,1.2)}pt('hook',hk,{zoom:8,n:[0,.25,1],at:[0,112*S,0]});
 const pn=G(rp,0,103,-9);pn.add(cyl(3,9.4,sil));const ph=new T.SphereGeometry(3*S,20,10,0,2*PI,0,PI/2);ph.rotateX(PI/2);put(pn,k.mesh(ph,sil),0,0,9.4);pt('pin1',pn,{zoom:4,n:[.2,.2,1]});
 /* spring pin */
 const sp=G(rp,0,-102,-9);sp.add(cyl(17,8.2,blk));put(sp,cyl(14,.6,blk2),0,0,8.2);for(let i=0;i<4;i++)scr(sp,11*Math.cos(i*PI/2),11*Math.sin(i*PI/2),8.8,2);put(sp,cyl(8,1,nik),0,0,8.8);put(sp,cyl(6.9,7,sil),0,0,9);const e=new T.SphereGeometry(6.9*S,28,14,0,2*PI,0,PI/2);e.rotateX(PI/2);e.scale(1,1,.6);put(sp,k.mesh(e,sil),0,0,16);pt('spring',sp,{zoom:4.6,n:[.25,.1,1]});
 /* camera connector */
 const cc=G(rp,80,-94.7,-9);{const g=k.shape(PL(rc(-39,-17,37,17.5),6).map(([x,y])=>[x*S,y*S]));g.holes.push(new T.Path(PL(rc(-36,-14,34,14.5),5).map(([x,y])=>new T.Vector2(x*S,y*S))));cc.add(k.ext(g,8*S,blk,.4*S))}put(cc,plate(PL([[-33,0],[-28,7.6],[28,7.6],[33.5,0],[28,-7.6],[-28,-7.6]],1),3,nik,.3),0,0,6);for(const u of [-29.6,30])scr(cc,u,0,9,2.4);put(cc,plate(PL([[-25,6.6],[25,6.6],[21.5,-6.6],[-21.5,-6.6]],2),7,blk2,.5),0,0,9);for(const h of [3.2,-3.2])for(let i=0;i<18;i++)put(cc,box(.9,2.2,.3,gld),(i-8.5)*2.3,h,16.1);pt('camconn',cc,{zoom:6,n:[-.1,.15,1],at:[0,0,.3]});pt('plate',G(rp,-85,-105,-1),{zoom:14,n:[-.2,.15,1]})}
/* bayonet mount */
/* outside of a turned part, given from front to back */
const turnb=(p,q,...a)=>turn(p,[...q].reverse(),...a);
if(V.hz){/* PL mount, 54 mm */const m=G(bar);turnb(m,[[-.4,38],[-17.2,38],[-21.2,31.6],[-21.2,29]],blk,72);turnb(m,[[-21.2,30],[-22,30.4],[-26.2,30.4],[-26.2,26]],sil,72);
 for(const a of [45,135,225,315])for(const [p,q] of [[-19,-2.6],[2.6,19]])turnb(m,[[-21.6,26],[-21.6,34],[-26.2,34],[-26.2,26]],sil,16,(a+p)*deg,(a+q)*deg);
 turnb(m,[[-26.2,26.9],[-29.4,26.9],[-29.6,26.4],[-30,26.4],[-30.2,26.9],[-35,26.9],[-35.2,26.4],[-35.6,26.4],[-35.8,26.9],[-37.3,26.9],[-42.6,21.6],[-42.6,18.9]],blk,72);turnb(m,[[-42.6,18.9],[-39,18.8],[-20,16],[-20,.1]].map(q=>q),dk,60);
 const g=new T.SphereGeometry(40*S,40,14,0,2*PI,0,Math.asin(18.8/40));g.rotateX(-PI/2);put(m,k.mesh(g,k.mat('#1c2730',{roughness:.07,metalness:.5})),0,0,-41+40*Math.cos(Math.asin(18.8/40)));pt('mount',m,{zoom:6,n:[.4,.2,-1],at:[0,0,-26*S]});
 const b1=G(rp,40,-47,-9);b1.add(cyl(10,3,blk));const b2=G(rp,50,-64,-9);b2.add(cyl(6.6,8,blk));put(b2,cyl(4,.4,nik),0,0,8)}
else{const m=G(bar),B=id=='ua27';if(B)turnb(m,[[-1,36],[-1,37.4],[-12.6,37.4],[-12.6,25]],blk);else turnb(m,[[1,35],[-3.6,35],[-4.6,34.4],[-4.6,32],[-11.4,32],[-12.1,31.4],[-12.1,25]],blk);
 turnb(m,[[-12,25.4],[-20,25.4],[-20,24]],sil);turnb(m,[[-20,21],[-20,24.8],[-22.2,24.8],[-22.2,21]],sil);for(const a of [90,210,330])turnb(m,[[-20,24],[-20,27.4],[-22.2,27.4],[-22.2,24]],sil,30,(a-31)*deg,(a+31)*deg);turnb(m,[[-22.2,21.4],[-28.8,19.2],[-28.8,17.6],[-27,17.6]],blk2);
 const g=new T.SphereGeometry(32*S,40,14,0,2*PI,0,Math.asin(17.6/32));g.rotateX(-PI/2);put(m,k.mesh(g,k.mat('#1c2730',{roughness:.07,metalness:.5})),0,0,-28+32*Math.cos(Math.asin(17.6/32)));turnb(m,[[-20,17.6],[-20,.1]],dk,40);
 const p=F(m,0,23,-22,[-1,0,0],[0,1,0]);p.add(cyl(1.4,2.2,sil));pt('pin2',p,{zoom:3,n:[.2,.4,1]});pt('mount',m,{zoom:6,n:[.4,.2,-1],at:[0,0,-22*S]})}
/* ================= indicator panel ================= */
const mv={};{const sx=s=>44.1-s,p=side(bar,1,44.1,-12,101.4,-.7),y0=44.7;p.add(put(p,plate(PL(rc(-20.1,-56.7,20.1,56.7),5),1.1,pan,.2)));const P=G(p,0,-y0,1.15),t=(s,x,y,h,o)=>{const q=txt(s,h,o);put(P,q,x,y,.06);return q};
 const led=(x,y)=>{const m=tag(new T.MeshStandardMaterial({color:lin('#5d5654'),roughness:.4})),o=k.mesh(new T.BoxGeometry(4.7*S,1.7*S,.3*S),m);put(P,o,x,y,.1);return m};
 for(const [s,h] of [[59.8,97.3],[28.3,97.3],[59.8,-7.9],[28.3,-7.9]])scr(P,sx(s),h,0,1.6);t('ZOOM',sx(52.8),91.7,3);t('IRIS',sx(35.9),91.7,3);
 mv.z=V.z.map((q,i)=>{t(q,sx(50.4),86.4-5.5*i,2.7);return led(sx(58),86.4-5.5*i)});mv.i=irs.map((q,i)=>{t(q,sx(31.8),86.4-5.5*i,2.7);return led(sx(39.6),86.4-5.5*i)});
 mv.e=(V.en||(V.x12?['x1','x2','x1.2']:['x1','x2'])).map((q,i)=>{t(q,sx(56.6-8.15*i),25.8,2.6);return led(sx(56.4-8.15*i),22.5)});
 t('EXT.',sx(52.8),11.6,3);t('IND.',sx(35.7),11.6,3);if(V.x12){t('MANU',sx(49.8),7.6,2.2);t('REMOx1',sx(49.1),4.2,2);t('REMOx1.2',sx(47.8),.8,2)}else{t('MANU',sx(48.6),6.6,2.6);t('REMO',sx(48.6),1.4,2.6)}t('ON',sx(33.8),6.6,2.6);t('OFF',sx(32.7),1.4,2.6);
 const sw=(s,h)=>{const g=G(P,sx(s),h,0),q=[];for(let j=0;j<=20;j++){const a=j/20*2*PI;q.push([1.55*Math.cos(a),1.55*Math.sin(a)+(Math.sin(a)>=0?1.6:-1.6)])}g.add(plate(q,.25,hole,.05));const l=G(g,0,0,0);l.add(cyl(.95,3.4,nik));put(l,cyl(1.25,1,nik),0,0,2.8);return [g,l]};mv.sw=sw;
 const [a,b]=sw(56.8,4.1),[c,d]=sw(39.2,4.1);mv.ext=b;mv.ind=d;pt('extsw',a,{zoom:3.4,n:[0,.1,1]});pt('indsw',c,{zoom:3.4,n:[0,.1,1]});pt('indicator',p,{zoom:7,n:[.1,.05,1],at:[0,.3,0]})}
/* ================= lower panel: extender knob, F.f knobs, macro connector ================= */
{const p=side(bar,1,44.1,-99,-17,-13),pf=G(p,0,0,12.6),c=-58,Y=h=>h-c;const wall=(x0,y0,x1,y1,z,d,m=pan)=>put(p,rb(Math.abs(x1-x0),Math.abs(y1-y0),d,.6,m,.2),(x0+x1)/2,(y0+y1)/2,z);
 /* the pocket is drawn as a dark, sunk panel */put(pf,plate(PL(rc(-20.1,-41,20.1,-21.4),5),.7,blk2,.2),0,0,-.35);put(p,plate(PL(rc(-19.6,Y(-77.6),19.6,40.4),5),.2,hole,.05),0,0,.25);
 const k0=G(p,44.1-58,Y(-35),0),kn=G(k0,0,0,.6);/* axis runs front to rear */const ax=F(kn,-4.7,0,0,[0,1,0],[0,0,1]);if(H27){ax.add(cyl(8,9,rub));put(ax,box(17,1,9.1,blk2),0,0,4.5)}else{ax.add(cyl(7.6,9.1,rub,{seg:40}));for(let i=0;i<26;i++){const a=i/26*2*PI,b=box(.9,.8,9,rub);b.rotation.z=a;put(ax,b,7.7*Math.cos(a),7.7*Math.sin(a),4.5)}}put(kn,box(1.6,11.4,8,blk),-5.4,0,0);mv.kn=ax;pt('extknob',kn,{zoom:4,n:[-.15,.25,1]});
 put(p,plate(PL(rc(-15.9,Y(-78),15.9,Y(-46)),4.4),1.6,blk,.4),0,0,.3);
 const f=G(p,.4,Y(-62.5),1.9);if(H27)for(const [x,y] of [[-10.6,10.6],[10.6,10.6],[-10.6,-10.6],[10.6,-10.6]])scr(f,x,y,0,2.5);
 const lk=G(f);lk.add(cyl(12,5,rub,{seg:48}));put(lk,cyl(12,.7,rub,{top:11.3,seg:48}),0,0,5);if(!H27){[...'LOCK'].forEach((q,i)=>{const a=(128-i*25)*deg,o=txt(q,2.6);o.rotation.z=a-PI/2;put(lk,o,9.2*Math.cos(a),9.2*Math.sin(a),5.76)});const ar=[];for(let i=0;i<=12;i++){const a=(-45-i*7)*deg;ar.push([9.2*Math.cos(a),9.2*Math.sin(a)])}line(lk,ar,.7,5.76);const e=ar.at(-1);line(lk,[[e[0]-.8,e[1]+1.2],[e[0]+2.6,e[1]+.6],[e[0]+.6,e[1]-1.6],[e[0]-.8,e[1]+1.2]],.5,5.77)}
 const fk=G(f,0,0,5.2);fk.add(knurl(6.5,7,30,rub,.45));put(fk,cyl(6.5,.7,rub,{top:5.8}),0,0,7);if(H27)line(fk,[[0,-2.2],[0,-5.4]],.6,7.75);mv.ff=fk;pt('fflock',lk,{zoom:4,at:[.2,-.15,.1]});pt('ffknob',fk,{zoom:4,at:[0,0,.2]});
 put(pf,rb(39,2.4,1.6,1,blk,.4),0,Y(-80.4),0);
 if(id!='ua27'){const m=G(pf,.4,Y(-91.6),.2),h=hr10(6.4,3.4,{pins:20,m:blk2});m.add(h);for(const x of [-11,11])scr(pf,.4+x,Y(-91.6),.3,1.7);pt('macroc',m,{zoom:4,n:[0,-.15,1]})}}
/* ================= connector boxes, both sides, facing down and outwards ================= */
const cf=g=>F(bar,g*105.5,-125.5,49.7,[0,0,-g],[g*51,47,0]),wed=g=>{const o=loft([28,71.7].map(s=>[[131*g,-99.5,s],[79.5*g,-149.6,s],[70*g,-149.6,s],[62*g,-140,s],[62*g,-100,s]]),blk);hs.add(o)};wed(1);wed(-1);
const cap=(r,h)=>{const g=new T.Group;g.add(cyl(r,h,blk2));return g};
{const c=cf(1);put(c,plate(PL(rc(-14.8,-33.5,14.8,29),1),1.2,blk2,.2),0,0,.2);for(const x of [-11.6,11.6]){for(const y of [22.8,-29.3])scr(c,x,y,1.4,2.8);for(const y of [16,-2.4,-20.7])scr(c,x*.95,y,1.4,1.7)}
 const con=(y,r,h,pins,i)=>{const g=G(c,0,y,1.4);g.add(cyl(8,.9,nik));put(g,hr10(r,h,{pins,m:blk2}),0,0,.6);pt(i,g,{zoom:4,n:[0,.1,1]})};if(V.hz){con(16,6.9,6.5,8,'stabc');con(-2.4,6,9,12,'range');con(-20.7,6.6,4,20,'enc');for(const [q,y] of [['STABI.',25.6],['EXT.',-10.2],['VIRTUAL',-31.4]])put(c,txt(q,2.2),q=='EXT.'?-10.5:0,y,1.46)}else if(id=='ua27'){con(16,6.6,4,20,'macroc');con(-2.4,6.2,9,12,'range');con(-20.7,6.6,4,20,'enc')}else{con(16,6.9,8.5,8,'stabc');con(-2.4,6,7,12,'range');con(-20.7,6.6,4,20,'enc')}}
{const c=cf(-1);put(c,plate(PL(rc(-15.5,-28,17.3,39),1),1.2,blk2,.2),0,-5,.2);for(const [x,y] of [[-13,28],[14,28],[-13,-30],[14,-30],[-12,20],[13,20],[-13,2],[14,2]])scr(c,x,y,1.4,2.2);
 const b=G(c,.6,15,1.4);b.add(cyl(14,1.4,nik));put(b,cyl(12.6,6,blk2,{seg:40}),0,0,1);put(b,ring(12.6,11,4,nik),0,0,6);put(b,cyl(11,.4,dk),0,0,6.6);for(const [n,r] of [[1,0],[5,3.4],[9,6.2],[11,9]])for(let i=0;i<n;i++){const a=i/n*2*PI+n;put(b,cyl(.75,.3,gld,{seg:10}),r*Math.cos(a),r*Math.sin(a),7)}for(const a of [90,210,330]){const q=F(b,12.6*Math.cos(a*deg),12.6*Math.sin(a*deg),8,[-Math.sin(a*deg),Math.cos(a*deg),0],[0,0,-1]);q.add(cyl(.9,1.4,nik))}pt('fz',b,{zoom:5,n:[0,.1,1],at:[0,0,.35]});
 const x=G(c,1,-17,1.4);x.add(rb(24,24,3,1.5,blk2,.4));put(x,cyl(9.6,.4,nik),0,0,2.8);put(x,ring(9.2,8,1.4,nik),0,0,2.8);put(x,cyl(8,.5,dk),0,0,2.8);for(const [q,w] of [[-3.2,2.6],[3.2,2.6],[3.2,-2.6],[-3.2,-2.6]])put(x,cyl(1.1,2,sil,{seg:14}),q,w,2.8);for(const [q,w] of [[-9,9.4],[9,-9.4]])scr(x,q,w,3,1.6);pt('power',x,{zoom:4,n:[0,.1,1]})}
/* ================= switches on the other side ================= */
{const p=side(bar,-1,35.7,-90,62,0),c=-14,P=G(p,0,0,0),X=s=>s-35.7,Y=h=>h-c;put(p,plate(PL(rc(X(16),Y(-90),X(55.4),Y(62.4)),3),.6,blk2,.2),0,0,-.35);
 const pl=G(p,0,Y(36.4),.3);pl.add(plate(PL(rc(-17.6,-20.3,17.6,20.3),3),1,pan,.2));for(const x of [-14.8,14.8])for(const y of [-17.6,17.6])scr(pl,x,y,1,1.6);
 const t=(s,q,h,z,o)=>put(pl,txt(s,z,o),X(q),h-36.4,1.06),sw=(q,h,i,o)=>{const g=G(pl,X(q),h-36.4,1.05),z=[];for(let j=0;j<=20;j++){const a=j/20*2*PI;z.push([1.5*Math.cos(a),1.5*Math.sin(a)+(Math.sin(a)>=0?1.5:-1.5)])}g.add(plate(z,.25,hole,.05));const l=G(g);l.add(cyl(.9,3.4,nik));put(l,cyl(1.2,1,nik),0,0,2.8);mv[i]=l;pt(i,g,{zoom:3.4,n:[0,.1,1],...o})};
 if(!V.nost){t('STABI.',35.4,51.6,2.7);t('HIGH',30.3,46.6,2.3);t('STD.',29.9,40.2,2.3);t('H+V',44.3,46.6,2.3);t('OFF',44.3,43.4,2.3);t('V',44.3,40.2,2.3);sw(24.4,43.4,'stmode');sw(39.4,43.4,'stdir')}
 t('TALLY',26.8,33,2.9);t('MACRO',44.4,33,2.9);t('HIGH',30.4,28.6,2.3);t('LOW',30,25.4,2.3);t('OFF',30,22.2,2.3);t('ON',43.6,28.6,2.3);t('OFF',44.4,22.2,2.3);sw(24.4,25.4,'tallysw');sw(39.4,25.4,'macrosw');
 pt('swplate',pl,{zoom:6,n:[0,.05,1]});
 const q=V.cut?[[16,-89],[55.4,-89],[55.4,-17.6],[47.6,-17.6],[47.6,12],[16,12]]:[[18.4,-87.6],[53.6,-87.6],[53.6,10],[18.4,10]];put(p,plate(PL(q.map(([s,h])=>[X(s),Y(h)]),3),.3,hole,.05),0,0,.2)}
/* ================= movement ================= */
{const set=(a,v,c='#fff1dc')=>each(a,m=>{m.color.copy(lin(v?c:'#5d5654'));m.emissive.set(v?c:'#000');m.emissiveIntensity=v?.9:0}),lev=(l,v)=>{l.rotation.x=v*-.33;l.position.y=v*1.35*S};
 k.screens.push(s=>{const x=(s&&s.x)||{};if(s&&s.x)built=true;const i=(x.ind??1)!=0,z=Math.round(x.zoom??0),q=x.iris??0,e=x.ext??0;mv.z.forEach((m,j)=>set(m,i&&j==z));mv.i.forEach((m,j)=>set(m,i&&j==q));mv.e.forEach((m,j)=>set(m,i&&j==e));
  lev(mv.ext,V.x12?1-(x.esw??0):(x.esw??0)?-1:1);lev(mv.ind,i?1:-1);mv.kn.rotation.z=(e==1?1:e==2?.5:0)*50*deg;mv.ff.rotation.z=-(x.ff??0)*20*deg;
  if(mv.stmode){lev(mv.stmode,(x.stm??1)?-1:1);lev(mv.stdir,1-(x.std??1))}lev(mv.tallysw,1-(x.tsw??0));lev(mv.macrosw,(x.mac??0)?1:-1);
  const on=x.tally&&(x.tsw??0)<2,b=(x.tsw??0)==0?1.5:.5;for(const a of bar.userData.lamps)each(a,m=>{m.color.set(on?'#200':'#5b6060');m.emissive.copy(lin(on?'#ff3020':'#000'));m.emissiveIntensity=on?b*.75:0})});k.screens.at(-1)({})}
k.extra('shroud',shroud,true);for(const i of ['mfocus','mzoom'])k.extra('modules',k.parts[i][0].obj,true);
H.facing({camconn:[0,.1,-1],plate:[.1,.1,-1]});
};
