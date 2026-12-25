/* 3D models of the Fujinon digital demands for ENG lenses: zoom rate demand ERD-40A-D01 and focus demand EPD-41A-D01/D02.
   Sizes in mm, measured in the drawings of the operation manuals (ERD-40A: PDF p. 1, EPD-41A: PDF p. 1). Building blocks: ../fujinon-shared/lens3d.js.
   ERD-40A: p = distance from the front cap, z = 107 - p, x = towards the joint, y = up. The operator stands at -z.
   EPD-41A: f = distance from the front of the knob, z = 46.5 - f, y = up. The operator stands at +z. */
window.FUJI_DEMAND=(k,id)=>{
const S=id=='erd40'?.05:.08,H=FUJI3D(k,S),{T,PI,deg,G,put,box,cyl,ring,plate,txt,line,F,loft,rr,at,tube,scr,turn,relief,smooth,knurl,hr10}=H,pt=(i,o,x)=>k.part(i,o,x);
const M=(c,r=.55,m=.15)=>k.mat(c,{roughness:r,metalness:m}),blk=M('#1b1d1f',.42),mt=M('#17181a',.6),rub=M('#202224',.88,0),dark=M('#08090a',.9,0),grn=k.mat('#3fd23a',{emissive:'#2aa52a',emissiveIntensity:.35,roughness:.5}),wht='#eef0f0',brs=k.mat('#b99a4e',{metalness:.8,roughness:.3}),nk=k.mat('#8b9193',{metalness:.8,roughness:.35});
const root=G(null),mv={},st=f=>k.screens.push(s=>f((s&&s.x)||{}));
/* turned part from [s,r] pairs in any order */
const tu=(p,q,m,seg=96)=>turn(p,q[0][0]<=q.at(-1)[0]?q:[...q].reverse(),m,seg);
/* lamp: k.part copies materials, so a lamp is found again by its tag */
const lamp=(r,off,on,tag)=>{const o=cyl(r,.7,k.mat(off,{roughness:.3}),{seg:24,top:r*.7});o.userData.lamp=tag;o.userData.col=[off,on];return o};
const light=(tag,v)=>root.traverse(o=>{if(o.userData.lamp==tag){const [a,b]=o.userData.col;o.material.color.set(v?b:a).convertSRGBToLinear();o.material.emissive.set(v?b:'#000').convertSRGBToLinear();o.material.emissiveIntensity=v?1.5:0}});
/* the round joint with its teeth: axis along z, n teeth between ri and ro */
const joint=(ro,ri,h,n=60)=>{const g=new T.Group;put(g,cyl(ro,h-1.2,mt,{seg:72}),0,0,0);const v=[],P=(r,a,z)=>[r*Math.cos(a)*S,r*Math.sin(a)*S,z*S];for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+.5)/n*2*PI,c=(i+1)/n*2*PI,A=[P(ri,a,h-1.2),P(ro,a,h-1.2)],B=[P(ri,b,h),P(ro,b,h)],C=[P(ri,c,h-1.2),P(ro,c,h-1.2)];v.push(...A[0],...A[1],...B[1],...A[0],...B[1],...B[0],...B[0],...B[1],...C[1],...B[0],...C[1],...C[0],...A[1],...C[1],...B[1],...A[0],...B[0],...C[0])}
 const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.computeVertexNormals();g.add(k.mesh(q,mt));put(g,cyl(ri-.1,.5,mt,{seg:48}),0,0,h-1.2);put(g,ring(4.1,3,.25,nk),0,0,h-.7);put(g,cyl(3,.1,dark),0,0,h-.68);return g};
/* plug HR10A-10P-12P, pointing along +z, 47 mm long */
const plug=()=>{const g=new T.Group;put(g,cyl(4.1,14,rub,{top:4.6}),0,0,-14);for(let i=0;i<4;i++)put(g,ring(4.9,3.6,1.6,rub),0,0,-12.6+i*3.1);g.add(cyl(5.9,12,nk));for(let i=0;i<3;i++)put(g,ring(6.2,5.6,.9,nk),0,0,6+i*1.8);put(g,cyl(5.3,3,nk),0,0,12);put(g,knurl(6.2,9,34,nk,.45),0,0,14.4);put(g,cyl(5.4,3,nk),0,0,23);put(g,hr10(5.3,6.6,{pins:12,male:1,m:nk}),0,0,25);return g};
const btn=(r,m=blk,h=1.5)=>{const g=new T.Group;const o=k.mesh(new T.SphereGeometry(r*S,32,10,0,2*PI,0,PI/2),m);o.rotation.x=PI/2;o.scale.y=h/r;g.add(o);return g};
/* slide switch block: rows of small switches. dir 1: ON is up */
const dips=(n,dir,store)=>{const g=new T.Group;put(g,box(n*2.54+1,5.6,2,M('#141618',.7)),0,0,-1);for(let i=0;i<n;i++){put(g,box(1.5,3.9,.12,'#5b6062'),(i-(n-1)/2)*2.54,0,.05);const o=box(1.3,1.8,.9,'#eceeee');put(g,o,(i-(n-1)/2)*2.54,-dir*.95,.4);store.push([o,dir])}return g};
const setDip=(l,v)=>l.forEach(([o,d],i)=>{o.position.y=(v&&v[i]?d:-d)*.95*S});

if(id=='erd40'){
const Z=p=>107-p,seq=(a,n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));
/* ---- front cap with the green line ---- */
const body=G(root);
{const c=G(body);tu(c,[[Z(.6),17.6],[Z(.1),17.8],[Z(0),22.6],[Z(1.2),24.4],[Z(5.3),25],[Z(5.3),24]],blk);put(c,cyl(17.3,.5,M('#26292b',.75)),0,0,Z(.75));tu(c,[[Z(5.35),25.08],[Z(5.95),25.08],[Z(5.95),24]],grn);for(const a of [-1,1])for(const b of [-1,1])put(c,scr(G(c),0,0,0,2.4,dark),a*15.1,b*15.1,Z(-.02))}
/* ---- housing ---- */
{const D=[[12,25],[16,27],[20,29.3],[26,33.2],[34.2,40.2],[40,42.2],[48.8,43.2],[54,42.2],[57,40.8],[59.5,37],[61.5,31],[62.5,27]];
 const low=[[0,25],[-5,24.8],[-10,24.1],[-17.8,22.3],[-43.2,10.8]],L=[];for(let i=0;i<=16;i++){const h=-43.2*i/16;L.push([at([...low].reverse(),h),h])}L.push([8.6,-43.2],[8.2,-43.2],[8.2,-40.2],[4,-40.2],[0,-40.2]);
 const n=L.length-1,sec=p=>{const w=(at(D,p)-25)/18.2,q=[];for(let i=0;i<=n;i++){const a=i/n*PI/2,c=[25*Math.cos(a),-25*Math.sin(a)];q.push([0,1].map(d=>c[d]+(L[i][d]-c[d])*w))}const up=[];for(let i=1;i<24;i++){const a=PI*i/24;up.push([-25*Math.cos(a),25*Math.sin(a)])}/* right low side, then left side up, then over the top */
  return [...q,...q.slice(0,-1).reverse().map(([x,y])=>[-x,y]),...up].map(([x,y])=>[x,y,Z(p)])};
 body.add(loft([5.95,8,12,14,16,18,20,23,26,29,32,34.2,37,40,44,48.8,52,54,57,58.4,59.5,60.6,61.5,62.5].map(sec),blk,{crease:38}));
 /* the raised housing of the AUX2 button */
 const pk=[41.5,41.4],nn=[.791,.611],e=[.611,-.791],half=[];for(let i=0;i<=12;i++){const f=i/12*80*deg;half.push([10.9*Math.sin(f),10.9-10.9*Math.cos(f)])}half.push([12.3,14],[15.2,20],[17.4,26],[19,33.6]);const out=[...half,...half.slice(1).reverse().map(([u,t])=>[-u,t])],pl=(u,t,l)=>[u,pk[1]+t*e[1]-l*nn[1],Z(pk[0]+t*e[0]-l*nn[0])];
 body.add(loft([[0,.9],[.35,.25],[1,0],[34,0]].map(([l,d])=>out.map(([u,t])=>{const a=Math.hypot(u,t-15)||1;return pl(u-u/a*d,t-(t-15)/a*d,l)})),blk,{crease:40}));
 const f=F(root,...pl(0,12.4,0),[-1,0,0],[0,-e[1],e[0]]);put(f,ring(10.2,7.4,.35,mt),0,0,0);put(f,ring(7.4,6.6,.7,blk),0,0,0);const b=G(f,0,0,.1);b.add(btn(6.5,rub,2.6));mv.b2=b;pt('aux2',b,{zoom:4.5,press:.03});scr(f,0,-17.5,-.1,1.3,dark)}
/* zoom speed knob */
{const f=F(root,0,24.2,Z(18.8),[-1,0,0],[0,0,1]),g=G(f);g.add(cyl(6.3,.8,dark));put(g,knurl(6.6,5.3,44,mt,.35),0,0,.7);put(g,ring(6.4,5.6,.3,blk),0,0,5.9);const a=G(g,0,0,6.05);put(a,txt('ZOOM',1.7),0,-.7,.06);line(a,[[-3.2,2],[0,3.1],[3.2,2]],.35,.07);line(a,[[2.2,3],[3.2,2],[2,1.5]],.35,.07);mv.sp=g;pt('speed',g,{zoom:4.5,turn:1});const h=F(g,0,-6.65,3.3,[1,0,0],[0,0,1]);put(h,cyl(.9,.1,dark),0,0,.35)}
/* indicators */
for(const [i,x,o,c] of [['lamp1',9.2,'#2c3a18','#7dff2e'],['lamp2',-9.2,'#4a3208','#ffa51e']]){const h=Math.sqrt(625-x*x),f=F(root,x,h-.2,Z(11.5),[-h,x,0],[0,0,1]);f.add(ring(2.3,1.7,.45,dark));f.add(lamp(1.75,o,c,i));pt(i,f,{zoom:4})}
/* joint */
{const f=F(root,18,0,Z(24.4),[0,0,-1],[0,1,0]);const j=joint(17.25,12,14.2);f.add(j);pt('joint',j,{zoom:6})}
/* AUX1 buttons, one on each side */
for(const q of [1,-1]){const f=F(root,q*16.5,-30.5,Z(48),[0,0,-q],[q*.4125,.911,0]),Y=h=>(h+30.5)/.911,X=p=>q*(p-48);
 const o=[[33.2,-17.2],[60.2,-17.2],[61,-19],[61.2,-31],[59.5,-37],[55,-41.6],[49.5,-43],[43.5,-41],[39.6,-36],[37,-28]].map(([p,h])=>[X(p),Y(h)]);put(f,plate(q>0?o:[...o].reverse(),3,mt,.4),0,0,-2.1);for(const [p,h] of [[36.8,-20],[57.4,-20],[49.4,-39.7]])scr(f,X(p),Y(h),.85,1.7,dark);put(f,ring(6.1,4.9,.9,blk),X(49.1),Y(-32),.6);const b=G(f,X(49.1),Y(-32),.8);b.add(btn(4.9,rub,1.7));(mv.b1=mv.b1||[]).push(b);pt('aux1',b,{zoom:4.5,press:.03})}
/* rubber cap and the switches behind it: both follow the round housing */
{const bend=(p,o,r,m,n=14)=>{const [h0,h1,pe,p0]=o,v=[],ix=[],c=(h0+h1)/2,w=(h1-h0)/2;for(let i=0;i<=n;i++){const h=c+w*Math.sin((i/n-.5)*PI),e=pe-w+Math.sqrt(Math.max(0,w*w-(h-c)**2)),x=-Math.sqrt(r*r-h*h);for(let j=0;j<=6;j++){v.push(x*S,h*S,Z(p0+(e-p0)*j/6)*S)}}for(let i=0;i<n;i++)for(let j=0;j<6;j++){const a=i*7+j,b=a+7;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const q=k.mesh(g,m.clone());q.material.side=T.DoubleSide;p.add(q);return q};
 bend(root,[-6.6,5.8,40.5,6.6],25.06,dark);const c=G(root);for(const [t,R] of [[0,25.2],[0,25.4],[0,25.6],[.1,25.8],[.3,25.95]])bend(c,[-6.1+t,5.3-t,40-t,8.4+t],R,rub);for(let i=0;i<4;i++){const f=F(c,-25.5,-3.4+i*2,Z(7.6),[0,0,1],[0,1,0]);f.add(box(1.4,.8,.6,rub))}pt('rcap',c,{zoom:5,n:[-1,0,0],at:[-25.5*S,0,Z(24)*S]});k.extra('rcap',c,true);
 const f=F(root,-24.98,-.4,Z(24.5),[0,0,1],[0,1,0]);const a=[],b=[],g=G(f,0,-2.95,.1),u=G(f,0,2.95,.1);const l=dips(8,1,a),r=dips(8,-1,b);l.scale.z=r.scale.z=.2;g.add(l);u.add(r);b.reverse();mv.d1=a;mv.d2=b;put(f,box(21.6,.2,.2,'#5b6062'),0,0,.25);pt('sw1',g,{zoom:3});pt('sw2',u,{zoom:3})}
/* underside: reverse switch, cable */
{const f=F(root,0,-40.2,Z(45),[1,0,0],[0,0,1]),X=p=>45-p;put(f,H.plate(rr(6.9,11.9,2).map(([x,y])=>[x,y]),1.4,mt,.3),0,0,-.9);for(const [p,u] of [[37.3,0],[53.2,0],[54.3,4.4],[54.3,-4.4]])scr(f,u,X(p),.5,1.4,dark);const s=G(f,0,0,.5);s.add(plate(rr(2.5,5.6,2.4),.5,dark,.1));const n=G(s,0,0,.3);n.add(box(2.6,3.4,1.6,M('#2c3032')));put(n,box(2.6,.4,.3,'#0c0d0e'),0,0,.8);mv.rev=n;pt('reverse',s,{zoom:4,n:[0,.35,1]});
 for(const y of [3.6,-3.2]){const g=G(f,4.7,y,.55);line(g,[[-.5,-1.5],[.6,-.9],[.9,.3],[.4,1.4]],.3,.05);line(g,[[-.4,.8],[.4,1.4],[1.2,.8]],.3,.05)}
 const c=G(root);tube(c,[[0,-29,Z(27)],[0,-32,Z(21)],[0,-41,Z(5)],[0,-52,Z(-12)],[0,-66,Z(-22)],[0,-80,Z(-16)],[0,-88,Z(4)],[0,-90,Z(30)],[0,-90,Z(62)]],3,rub);const q=F(c,0,-90,Z(75),[-1,0,0],[0,1,0]);q.add(plug());pt('cable',c,{zoom:9,n:[1,0,-.6],at:[0,-90*S,Z(85)*S]})}
/* ---- thumb ring: turns round the grip ---- */
const tr=G(root);tu(root,[[Z(65),21],[Z(65),23],[Z(62.4),23],[Z(62.4),20]],dark);
{const top=[[64.8,24.3],[65.6,28.5],[66.6,30.8],[68.4,33.8],[70.5,34.9],[75,35.2],[79,34.9],[83,33.8],[86.3,31.8],[90,28.4],[92.3,25.6],[94,19.5]],hr=[[25.1,0],[24.8,6],[24.2,11],[23.2,17],[21.8,23],[20.2,29],[18.6,33.4],[16.8,35.2],[14.6,34.8],[13,32.4],[12,29],[10.8,26],[8.4,23.8],[5,22.4],[0,21.6]];
 const HR=new T.SplineCurve(hr.map(q=>new T.Vector2(...q))).getPoints(56).map(v=>[Math.max(0,v.x),v.y]);const ps=[64.8,65.2,65.8,66.6,68.4,70.5,73,76,79,81.5,83.5,85.5,87.5,89.5,91,92.3,93.3,94],bev=[[64.8,.9],[65.4,.25],[66.4,0],[92.6,0],[93.6,.5],[94,1.1]];
 tr.add(loft(ps.map(p=>{const T0=at(top,p),b=at(bev,p),q=[];for(let i=0;i<=16;i++){const a=-PI/2+i/16*PI/2;q.push([25.2*Math.cos(a),25.2*Math.sin(a)])}const f=(T0-14)/21.2,sd=Math.min(1,(T0-14)/7.6);for(const [u,h] of HR.slice(1))q.push([u+(p-79)*.16*Math.min(1,u/12)*(1-smooth(14,20,u)),h>14?14+(h-14)*(f+(sd-f)*(1-smooth(7,15,u))):h]);
  const r=q.map(([u,h])=>{/* hollows for thumb and finger on the outside, open to the grip */const d=5.6*smooth(71.5,88,p)*Math.exp(-(((h-15.5)/(4+5*smooth(72,94,p)))**2))*(u>17?1:0);const l=Math.hypot(u,h)||1;return [u-d-u/l*b,h-h/l*b]});return [...r,...r.slice(1,-1).reverse().map(([u,h])=>[-u,h])].map(([x,y])=>[x,y,Z(p)])}),blk,{crease:60}));
 const f=F(tr,0,-25.1,Z(84.3),[1,0,0],[0,0,1]);f.add(cyl(3.6,.35,rub));mv.tr=tr;pt('ring',tr,{zoom:7,n:[-.4,.6,-1],at:[0,30*S,Z(82)*S]})}
/* ---- grip ---- */
{const g=G(root),r=[[Z(209.8),18],[Z(102),18]];tu(g,[[Z(94),19.6],[Z(94.4),20],[Z(96.6),20],[Z(101.6),18.05],[Z(103),18.05]],mt);
 const pq=(s,t)=>{const p=107-s;let i=Math.round((t/deg-9)/18),c=9+18*i,x=Math.abs((t/deg-c)*deg*18),a=((c%360)+360)%360,p0=a==261||a==279?141:105,y=Math.max(0,p0+.85-p,p-206.95),d=Math.hypot(x,y)-.85;return -.55*(1-smooth(-.35,.25,d))};relief(g,[[Z(210),18],[Z(103),18]],Z(209.8),Z(103),84,480,pq,rub);
 tu(g,[[Z(214.9),14.2],[Z(214.9),17.2],[Z(214.3),18],[Z(210.2),18],[Z(209.9),17.7]],mt);const s=F(g,0,-18,Z(199.6),[1,0,0],[0,0,1]);scr(s,0,0,-.2,1.2,dark);pt('grip',g,{zoom:11,n:[1,.3,-.5]});
 for(const [i,p,t] of [['ret1',111.5,'1'],['ret2',131.4,'2']]){const f=F(root,0,-17.7,Z(p),[1,0,0],[0,0,1]);f.add(ring(5.6,4.3,.9,mt));const b=G(f,0,0,.2);b.add(btn(4.2,blk,1.4));put(b,txt(t,3,{color:'#c9cdce'}),0,0,1.5);mv[i]=b;pt(i,b,{zoom:4,press:.03,n:[0,.2,1]})}
 const e=F(root,0,0,Z(214.6),[-1,0,0],[0,1,0]);put(e,ring(14.4,12.4,.4,mt),0,0,0);const t=G(e,0,0,-4.2);t.add(cyl(12.3,.6,dark));t.add(ring(12.2,10.8,4.4,mt));const q=[];for(let i=0;i<=16;i++){const y=(i/16-.5)*2*10.9;q.push(y)}t.add(k.ext(k.shape([[-3.9,-10.2],[3.9,-10.2],[3.9,10.2],[-3.9,10.2]].map(a=>a.map(v=>v*S))),4*S,mt,.3*S));for(const u of [-2.5,2.5])put(t,box(.25,20,.1,'#0c0d0e'),u,0,4.02);mv.tq=t;pt('torque',t,{zoom:5,turn:1})}
st(x=>{setDip(mv.d1,x.d1);setDip(mv.d2,x.d2||[0,1,1,0,0,0,0,0]);light('lamp1',x.l1);light('lamp2',x.l2);tr.rotation.z=(x.ring||0)*18*deg;mv.rev.position.y=(x.rev?-1.6:1.6)*S;mv.sp.rotation.z=-((x.speed??5)-5)*26*deg;mv.tq.rotation.z=-(x.torque||0)*24*deg});
}else{
/* ================= EPD-41A focus demand ================= */
const Z=f=>46.5-f,rear=G(root),kn=G(root);
/* fixed housing */
tu(rear,[[Z(84.5),0],[Z(84.5),33.6],[Z(84.1),34],[Z(81.1),34],[Z(81.05),33.7],[Z(80.95),33.7],[Z(80.9),34],[Z(54.2),33.6],[Z(52.2),31.8],[Z(52.2),25.6],[Z(44.6),25.5],[Z(44.6),20]],mt);
pt('body',G(rear,0,-34,Z(60)),{zoom:9});
put(rear,cyl(24,8,dark),0,0,Z(48));
/* buttons, lamp and print on top */
const on=(x,f,up=1)=>{const r=33.85,h=Math.sqrt(r*r-x*x);return F(root,x,h,Z(f),[up*h,-up*x,0],[0,0,-up])};
for(const [i,x] of [['aux1',11.2],['aux2',-11.4]]){const f=on(x,62.9);f.add(ring(5.7,4.7,.8,blk));const b=G(f,0,0,.2);b.add(btn(4.7,blk,1.7));mv[i]=b;pt(i,b,{zoom:4.5,press:.05})}
{const f=on(0,76.5);f.add(ring(3,1.6,.35,blk));f.add(lamp(1.6,'#55585a','#f6f6ee','ind'));pt('indicator',f,{zoom:4});const t=on(0,69.3,-1);put(t,txt('AUX1',1.75),-2,1.35,.4);put(t,txt('AUX2',1.75),2,-1.35,.4);put(t,plate(rr(5,3.1,.7),.3,mt,.05),0,0,.02)}
/* index line on the housing */
{const f=F(root,0,25.5,Z(48),[1,0,0],[0,0,-1]);const g=G(f,0,0,-.35);g.add(plate([[-1.9,-3.4],[1.9,-3.4],[1.9,1.6],[1.3,2.8],[0,3.3],[-1.3,2.8],[-1.9,1.6]],.5,dark,.1));put(g,box(.45,4.6,.12,wht),0,-1,.55);pt('index',g,{zoom:4})}
/* rear plate: X to the right as seen from behind */
const R=F(root,0,0,Z(84.5),[-1,0,0],[0,1,0]),sl=-59.3;
{const j=G(R,2.8,9.2,0);j.add(joint(17.25,12,8.5));pt('joint',j,{zoom:6});for(const [x,y] of [[-17.7,23.4],[17.8,23.4],[-15.2,-25.5],[14.6,-25.5]]){put(R,cyl(2.95,.1,dark),x,y,0);scr(R,x,y,.05,2.5,nk)}
 const sw=(i,x,y)=>{const g=G(R,x,y,0);g.rotation.z=sl*deg;g.add(plate(rr(5.6,3.2,1.6),.9,blk,.25));put(g,plate(rr(4.1,1.75,1.7),.12,dark,.02),0,0,.86);const n=G(g,0,0,.9);n.add(cyl(1.35,2,M('#33373a'),{seg:28,top:1.2}));mv['n'+i]=n;pt(i,g,{zoom:4});return g};sw('reverse',-26.1,-6.2);sw('mode',-19.7,-17.2);
 /* rubber cap, and the switches under it */
 const cap=G(R),c0=[-19,1],c1=[-8.9,-16.8],d=Math.hypot(c1[0]-c0[0],c1[1]-c0[1]),g=G(cap,c0[0],c0[1],0);g.rotation.z=Math.atan2(c1[1]-c0[1],c1[0]-c0[0]);const o=[];for(let i=0;i<=16;i++){const a=PI/2+i/16*PI;o.push([5.5*Math.cos(a),5.5*Math.sin(a)])}o.push([d*.3,-5.3],[d*.42,-4.4],[d*.58,-4.4],[d*.72,-5.3]);for(let i=0;i<=16;i++){const a=-PI/2+i/16*PI;o.push([d+5.5*Math.cos(a),5.5*Math.sin(a)])}o.push([d*.72,5.3],[d*.3,5.3]);g.add(plate(o,1.6,rub,.45));cap.add(plate([[-11.8,-23.3],[-3.2,-17.2],[1.1,-24],[-2.5,-27.6],[-8.6,-29.4]],1.5,rub,.4));pt('rcap',cap,{zoom:4.5,n:[0,0,1],at:[-14*S,-8*S,1.6*S]});k.extra('rcap',cap,true);
 const w=G(R,-14.6,-7.6,0);w.rotation.z=sl*deg;w.add(plate(rr(11.4,4.1,4),.12,dark,.03));const l=[],q=G(w,0,0,.1);q.add(dips(8,1,l));for(let i=0;i<8;i++){const t=txt(String(i+1),1.3);put(q,t,(i-3.5)*2.54,-3.35,.1)}put(q,txt('ON',1.3),-9.2,3.3,.1);mv.d=l;pt('dip',q,{zoom:3});
 /* printed plate */
 const pr=G(R),tt=(s,x,y,h,a)=>{const t=txt(s,h);t.rotation.z=a*deg;put(pr,t,x,y,.12)};tt('EPD-41A-D01',26.4,12.4,1.7,-64);const u=[Math.cos(30.7*deg),Math.sin(30.7*deg)],L=(i,a)=>[4+i*3.05*u[0]+a*.51,-14+i*3.05*u[1]*.98-a*.86];
 ['MODE','Spare','PRESET','OIS','RET2','AUX1 / AUX2','RET1'].forEach((s,i)=>{const [x,y]=L(i,6);tt(s,x+(i==5?.7:0),y-(i==5?1.2:0),1.35,sl)});tt('N  S  F',4.7,-21.3,1.25,sl);pt('plate',pr,{zoom:4,at:[16*S,-12*S,0]})}
/* cable */
{const c=G(root);const b=F(c,0,-33.6,Z(64.3),[1,0,0],[0,0,1]);b.add(cyl(5.4,1,blk));tube(c,[[0,-34,Z(64.3)],[0,-46,Z(64.3)],[0,-57,Z(66)],[0,-62.5,Z(73)],[0,-63,Z(84)],[0,-63,Z(104)]],2.6,rub);const q=F(c,0,-63,Z(117),[-1,0,0],[0,1,0]);q.add(plug());pt('cable',c,{zoom:8,n:[1,.2,-.5],at:[0,-63*S,Z(126)*S]})}
/* ---- focus knob ---- */
{const q=[[Z(36.4),25.5],[Z(33),29.7],[Z(20),31.6],[Z(9.4),32.8],[Z(8),32.6],[Z(4),29.6],[Z(1),26.5],[Z(.2),25.6]],body=G(kn);relief(body,q,Z(36.4),Z(.2),56,432,(s,t)=>{const f=46.5-s,r=at(q,s),x=Math.abs((((t/deg-30)%40)+60)%40-20)*deg*30,fl=26.8-Math.max(0,5-f)*.4;return -Math.max(0,r-fl)*(1-smooth(2.6,5.9,x))*smooth(1.2,4.2,f)},rub);
 tu(kn,[[Z(44.2),20],[Z(44.2),25.5],[Z(36.3),25.5]],blk);for(let i=0;i<10;i++){const t=PI/2+i*36*deg,f=F(kn,25.52*Math.cos(t),25.52*Math.sin(t),Z(42.9),[-Math.sin(t),Math.cos(t),0],[0,0,1]);put(f,box(.55,2.6,.08,wht),0,0,.04)}
 for(const a of [270,30,150]){const t=a*deg,f=F(kn,25*Math.cos(t),25*Math.sin(t),Z(18),[-Math.sin(t),Math.cos(t),0],[0,0,1]);f.add(cyl(3.25,30.8,blk,{top:3.65}));const c=k.mesh(new T.SphereGeometry(3.65*S,28,14),blk);put(f,c,0,0,30.7);pt('rods',f,{zoom:7,n:[0,1,.2]})}
 tu(kn,[[Z(.2),25.6],[Z(0),24.9],[Z(.5),24.7]],blk);pt('knob',body,{zoom:8,n:[.35,.2,1],at:[14*S,27*S,Z(18)*S]});
 /* torque knob: disc with two hollows */
 put(kn,ring(25.6,23.6,.6,blk),0,0,Z(.75));const g=G(kn);tu(g,[[Z(.8),23.9],[Z(-.15),23.95],[Z(-.15),24.55],[Z(.8),24.6]],grn);const v=[],ix=[],nr=44,na=144;for(let i=0;i<=nr;i++)for(let j=0;j<=na;j++){const r=23.9*i/nr,a=j/na*2*PI,x=r*Math.cos(a),y=r*Math.sin(a),X=Math.abs(x)-2.8,d=X<=0?0:Math.min(X,15.3*(1-Math.hypot(X/15.3,y/15.9)));v.push(x*S,y*S,(Z(.15)-6.5*smooth(0,6,d))*S)}for(let i=0;i<nr;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,b,a+1,b,b+1,a+1)}const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(ix);e.computeVertexNormals();g.add(k.mesh(e,mt));mv.tq=g;pt('torque',g,{zoom:6,n:[0,0,1],at:[0,0,Z(0)*S]})}
st(x=>{setDip(mv.d,x.d);light('ind',x.l);kn.rotation.z=-(x.foc??0)*deg;mv.nreverse.position.x=(x.rev?2.1:-2.1)*S;mv.nmode.position.x=[-2.2,0,2.2][x.mode??1]*S;mv.tq.rotation.z=-(x.torque||0)*24*deg});
}
H.facing({});
};
