/* Fujinon XA20sx8.5BERM-K3, XA20sx8.5BRM-K3, XT17sx4.5BRM-K3 and XT20sx4.7BRM-K3: 3D model. Sizes in mm, measured in the outline drawings of the manuals (PDF p. 29). s = distance in front of the mount face.
   Building blocks: ../fujinon-shared/lens3d.js. Grip: ../fujinon-shared/k3.js. 1 unit = 20 mm. The four lenses share the barrel from the iris ring to the focus ring; b counts from the mount face of the XT17sx4.5. */
window.XA20_MODEL=(k,id)=>{
const H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,plate,txt,line,dot,F,loft,rr,at,scr,C,turn,gear,ribs,relief,smooth,fit,figs,layOn,slab}=H,pt=(n,ob,x)=>k.part(n,ob,x);
const D={xa20e:{L:200.8,g:39.4,n:['XA20sx8.5BERM-K3','1:1.8/8.5-170mm'],ap:76,ir:[['1.8',29],['2.8',18],['4',10],['5.6',0],['8',-7],['11',-16],['16',-26],['C',-39]],zf:[['8.5',30],['20',60],['40',79.5],['80',97],['170',119.5]]},
 xa20:{L:180.8,g:19.4,n:['XA20sx8.5BRM-K3','1:1.8/8.5-170mm'],ap:76,ir:[['1.8',29],['2.8',18],['4',10],['5.6',0],['8',-7],['11',-16],['16',-26],['C',-39]],zf:[['8.5',30],['20',60],['40',79.5],['80',97],['170',119.5]]},
 xt17:{L:175.6,g:24.5,n:['XT17sx4.5BRM-K3','1:1.6/4.5-77mm'],ap:70.5,ir:[['1.6',42.5],['2',30],['2.8',18],['4',8],['5.6',.5],['8',-9],['11',-19],['16',-28.5],['C',-39]],zf:[['4.5',30],['10',68],['20',90],['40',110.7],['77',121]],fm:[['m',38.5],['10',17.9],['5',1.7],['3',-15.3],['2',-32.8],['1.5',-56]],ff:[['ft',38.5],['30',16],['15',-1.5],['10',-14],['7',-28.5],['5',-50]],third:1},
 xt20:{L:189.8,g:28.4,n:['XT20sx4.7BRM-K3','1:1.4/4.7-94mm'],ap:76,ir:[['1.4',30],['2',19.5],['2.8',11.7],['4',2.7],['5.6',-7],['8',-16],['11',-23],['16',-34],['C',-46]],zf:[['4.7',30],['10',57.5],['20',76],['45',97.7],['94',120]],third:1}}[id];
const fm=D.fm||[['m',40],['10',19],['5',5.5],['3',-9.5],['2',-30],['1.5',-51]],ff=D.ff||[['ft',40],['30',17],['15',4],['10',-8.5],['7',-27],['5',-48.5],['4',-67]];
const blk=k.mat('#1a1b1d',{roughness:.5,metalness:.25}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),rub=k.mat('#1c1d1f',{roughness:.82}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),hole=k.mat('#030303',{roughness:1}),org='#ff6a33',grnT='#46c79a',L=D.L,ext=id=='xa20e',g0=D.g-24.5;
const cam=G(k.scene,0,-2,-103),bar=G(cam),b=G(bar,0,0,g0);
/* ---- mount ---- */
const flan=G(bar),r3=D.third;
if(r3){turn(flan,[[-5.5,0],[-5.5,10.6],[-5.7,11],[-5.7,15.2],[-5.4,15.5],[-.1,15.5],[0,16],[0,23.7],[.3,24],[1.8,24],[2,23.6],[2,21.8]],sil)}
else {turn(flan,[[-10,0],[-10,13.4]],dk);turn(flan,[[-10,13.2],[-10,17.2],[-9.6,17.5],[-3,17.5],[-3,20.6],[-2.6,21],[0,21]],blk2);turn(flan,[[0,20.8],[0,26.7],[.3,27],[1.7,27],[2,26.6],[2,24]],sil);for(const a of [90,-30,210])turn(flan,[[-3,20.8],[-3,25],[-2.6,25.4],[-1.6,25.4],[-1.5,20.8]],sil,20,(a-18)*deg,(a+18)*deg)}
{const z=r3?-5.6:-9.9,r=r3?10:13.2;const g=new T.SphereGeometry(r*2.2*S,40,16,0,2*PI,0,Math.asin(1/2.2));g.rotateX(-PI/2);put(flan,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,z+r*2.2*Math.cos(Math.asin(1/2.2))-.2)}
{const p=F(flan,0,r3?19:23,0,[-1,0,0],[0,1,0]);put(p,cyl(1.5,2.4,sil,{top:1.3}));pt('pin',p,{zoom:3.4,at:[0,0,2*S]})}
{const f=F(flan,0,0,r3?.05:2,[-1,0,0],[0,1,0]);if(r3)for(const [x,y] of [[-13.4,13.4],[13.4,13.4],[-19,0],[19,0],[-13.4,-13.4],[13.4,-13.4],[0,-19]])scr(f,x,y,0,1.9)}
if(!r3){const f=F(flan,0,0,0,[-1,0,0],[0,1,0]);for(const [x,y] of ext?[[-10.4,18.4],[10.6,18.4],[-20.2,5.5],[20.2,5.5],[-19,-8.8],[19,-8.8]]:[[-20,8],[20,8],[-14,-17],[14,-17]])if(ext)scr(f,x,y,2.95,2.2)}
pt('mount',flan,{zoom:6,n:[.35,.1,-1],at:[1.2,.6,0]});
/* ---- rear part: F.f ring and macro ring ---- */
const leverTxt=(p,s,a,r)=>{};
const ffp=()=>{const g=new T.Group;g.add(plate([[-5.2,-1.9],[5.2,-1.9],[5.2,1.9],[-5.2,1.9]],.12,k.mat('#101112',{roughness:.4}),.02));line(g,[[-4.4,1],[-3.2,-1.2],[-2,1],[-4.4,1]],.3,.16);const t=txt('F.f',2.2);put(g,t,1.6,0,.16);return g};
if(!ext){
 turn(b,[[r3?2:2-g0-0,r3?21.8:25],[r3?7:3,r3?22:25.1],[7.1,r3?22:25.1],[7.2,25.2],[12.6,25.3],[12.7,24.8]],blk,120);if(!r3)turn(bar,[[2,24.9],[8.4,25.1],[9,25.1]],blk,120);
 turn(b,[[12.7,24.8],[12.8,25.4],[14.3,25.6]],blk2,120);turn(b,[[14.3,25.3],[15.6,28.1]],blk,120);
 /* macro ring */const mr=G(b);turn(mr,[[15.5,27.6],[15.7,28.1],[28.2,28.25],[28.3,27.8]],blk,144);
 relief(mr,[[15.6,28.2],[25.4,28.25]],15.7,25.4,24,1000,(s,t)=>{const a=((t/deg)%360+360)%360;if(a>10&&a<52)return .05;let x=(a/9.2)%1;x=Math.min(x,1-x)*9.2*deg*28.2;const y=Math.max(0,s-23.6),d=Math.hypot(x,y)-1.35;return .75*(1-smooth(-.25,.35,d))},rub);
 {const f=C(mr,17.7,24.5,28.35);const t=txt('MACRO',2.3);put(f,t,3.4,0,.1);line(f,[[-10,0],[-4.6,0]],.3,.1);line(f,[[-6,-.9],[-4.4,0],[-6,.9]],.3,.1);line(f,[[-10,0],[-10,10.4]],.3,.1);layOn(b,t)}
 pt('macroring',mr,{zoom:5,n:[1,.2,0],at:[28.6*S,-3*S,20*S]});
 {const f=C(mr,24.6,31.5,28.2);f.add(rb(8.4,8.6,1.4,1,blk2,.4));const c=G(f,0,.6,1);put(c,rb(6.6,6.4,2.6,1,rub,.5),0,0,.8);for(const y of [-1.4,0,1.4])put(c,box(5,.5,.4,blk2),0,y,2.1);pt('macrolever',c,{zoom:3.6})}
 /* F.f ring with its locking knob */const fr=G(b);turn(fr,[[28.4,27.6],[28.6,28.2],[38.2,28.3],[38.4,27.8]],blk,144);{const f=C(fr,33.4,24.5,28.35);line(f,[[-10,-4.6],[-10,4.7]],.3,.1)}pt('ffring',fr,{zoom:5,n:[1,-.3,0],at:[28.4*S,-3*S,33.5*S]});
 {const f=C(fr,33.4,-59,28);f.add(rb(9,8,1.8,1,blk2,.4));put(f,cyl(2.4,2,nik),0,0,.8);const kn=H.knurl(3.3,6.6,26,btnM(),.4);put(f,kn,0,0,2.2);pt('fflock',kn,{zoom:3.6})}
 turn(b,[[38.4,27.8],[38.6,28.2],[46.6,28.3],[46.9,28.9]],blk,144);{const f=C(b,40.7,19.5,28.32);f.add(ffp());pt('ffmark',f,{zoom:3.6})}
}else{
 turn(bar,[[2,24.4],[6.2,24.6],[6.3,25.1],[7.2,25.1],[7.3,25.6]],blk,120);
 const e=G(bar);turn(e,[[7.3,25.6],[14.4,25.8]],blk,144);
 const mr=G(bar);turn(mr,[[14.4,28.2],[14.6,28.8],[21.8,28.8],[21.9,28.4]],blk,144);
 relief(mr,[[7.2,25.4],[14.5,25.6]],7.2,14.5,18,1000,(s,t)=>{const a=((t/deg)%360+360)%360;let x=(a/13.8)%1;x=Math.min(x,1-x)*13.8*deg*25.5;const y=Math.max(0,9-s),d=Math.hypot(x,y)-1.2;return .8*(1-smooth(-.25,.35,d))},rub);
 {const f=C(mr,16,76,28.85);const t=txt('MACRO',2.3);put(f,t,.4,0,.1);layOn(bar,t);line(f,[[-3.2,4.4],[-3.2,2.2],[2.6,2.2]],.3,.1);line(f,[[2.4,1.4],[5,2.2],[2.4,3],[2.4,1.4]],.25,.1)}
 pt('macroring',mr,{zoom:5,n:[1,.1,0],at:[29*S,2*S,18*S]});
 {const f=C(mr,18.2,25,28.6),c=G(f);c.add(rb(8.4,6.8,1.6,1,blk2,.4));put(c,cyl(3.4,8,rub,{top:2.7}),0,0,.6);put(c,cyl(2.5,1.2,sil),0,0,8.4);put(c,cyl(4.5,2.4,rub,{top:4.2}),0,0,9.5);const t=txt('MACRO',1.5);put(c,t,0,0,11.95);pt('macrolever',c,{zoom:4,at:[0,0,9*S]})}
 const fr=G(bar);turn(fr,[[19.8,28.75],[19.9,29],[21.8,29],[21.9,28.4]],blk2,90,38*deg,250*deg);turn(fr,[[16.2,28.75],[16.3,29],[21.8,29],[21.9,28.4]],blk2,80,115*deg,236*deg);pt('ffring',fr,{zoom:4.6,n:[-.5,1,-.4],at:[-14*S,25*S,18.6*S]});
 {const f=C(fr,18.9,170,28.9);put(f,cyl(2.4,2,nik),0,0,-.5);const kn=H.knurl(3.4,6.4,26,btnM(),.4);put(f,kn,0,0,1.2);pt('fflock',kn,{zoom:3.6,n:[0,.4,.7]})}
 /* housing of the 2x extender */
 const hb=G(bar),arc=[];for(let i=0;i<=16;i++){const t=(46+(131-46)*i/16)*deg;arc.push([-28.7*Math.cos(t),28.7*Math.sin(t)])}const O=[[20.5,-38],[20.5,20],...arc.slice(0).reverse(),[-24,18.6],[-34,13.6],[-44.6,5.6],[-48.4,1.4],[-50,-3.4],[-50,-17],[-48.6,-22.4],[-42.6,-30],[-35.4,-36.2],[-31,-38]];
 slab(hb,O,[[24.7,.9],[25.4,0],[58.6,0],[62,.9]],blk,{crease:40});pt('box',hb,{zoom:7,n:[1,.3,-.2],at:[48*S,-8*S,43*S]});
 {/* cover on the slope */const P=[[-20.6,21.6],[-26,18.4],[-34,14.3],[-44.8,6.2],[-48.9,1.7],[-50.3,-1.2]],m=[],n=P.length;for(const [s,d] of [[26.8,.1],[27.4,.6],[58.6,.6],[59.2,.1]])m.push([...P.map(([u,h],i)=>{const a=P[Math.max(0,i-1)],c=P[Math.min(n-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1]),nx=(c[1]-a[1])/l,ny=-(c[0]-a[0])/l;return [-(u+nx*d*1),h-ny*d*-1,s]}),...P.slice().reverse().map(([u,h])=>[-(u+.8),h-.8,s])]);const c=loft(m,blk2,{crease:35});hb.add(c);
  const f=F(hb,28.4,17.6,45,[0,0,-1],[-.88,.48,0]);root0(f);scr(f,0,0,0,2);const f2=F(hb,49.7,1.2,45,[0,0,-1],[-.6,.8,0]);scr(f2,0,0,.4,2)}
 {const f=F(hb,50.1,-11.8,42.2,[0,0,-1],[0,1,0]);f.add(plate(rr(15.6,5.2,1),.2,k.mat('#101112',{roughness:.4}),.04));fit(f,.24,'HD',-13,-4,0,4,{color:'#d8b84a'});fit(f,.24,'HIGH-DEFINITION',-2,13,0,2)}
 {const f=F(hb,0,0,24.7,[-1,0,0],[0,1,0]);for(const [x,y] of [[-39,.5],[-26.5,-31.5],[-6,-31.5],[15.3,-34.3]])scr(f,x,y,.1,1.7);
  {const d=G(f,-21.6,-22.8,.1);d.add(ring(.9,.55,.1,k.mat(ink)));put(d,cyl(.4,.1,k.mat(ink)));pt('index2',d,{zoom:3})}
  const p=G(f,-18.2,-30.3,0);p.add(cyl(7.4,1.4,blk2,{seg:40}));const v=G(p,0,0,1.4);v.add(cyl(6,3.4,blk2,{seg:40}));{const w=G(v);w.rotation.z=-.2;put(w,rb(6.4,13,3,1,blk2,.5),0,-7.5,1.9);const h=G(w,0,-17.6,-.4);h.add(rb(8.6,9.6,7.4,1.6,rub,.7));for(let i=0;i<5;i++){put(h,box(8.9,.5,.4,blk2),0,-3+i*1.5,3.75);put(h,box(.4,.5,6.6,blk2),-4.45,-3+i*1.5,0);put(h,box(.4,.5,6.6,blk2),4.45,-3+i*1.5,0)}}
  const a=txt('×2',2.4),c=txt('×1',2.4);a.rotation.z=.42;c.rotation.z=.42+100*deg;put(v,a,-1.4,2.6,3.46);put(v,c,-2.6,-2.6,3.46);v.userData.ext=1;pt('extender',v,{zoom:4.4,n:[0,0,1]})}
 turn(bar,[[21.9,27.6],[22,28.2],[25,28.3]],blk,144);{const f=C(bar,23.5,103,28.34);const g=ffp();g.scale.set(.86,.62,1);f.add(g);pt('ffmark',f,{zoom:3.6})}
 turn(bar,[[61.4,28.4],[61.6,29],[62.6,29]],blk2,144);
}
function btnM(){return k.mat('#26282a',{roughness:.6})}function root0(){}
/* ---- iris ring ---- */
const irr=G(b);turn(irr,[[46.9,28.6],[47.1,29.7],[50,33.4],[50.1,33.8]],blk,144);gear(irr,50.2,54.6,33.4,34.5,136,blk2,.2);turn(irr,[[54.6,33.8],[54.8,33.4],[55,33]],blk,144);turn(irr,[[50.2,33],[50.2,33.9]],blk2);{const A={};for(const [t,a] of D.ir){const g=C(irr,48.55,a,31.65);const w=G(g);w.rotation.x=.9;const x=txt(t,2.3);x.scale.y*=1.35;put(w,x,0,0,.14)}}
pt('iris',irr,{zoom:5,n:[1,.35,0],at:[33.4*S,2*S,51*S]});
/* ---- fixed bands ---- */
turn(b,[[55,33.2],[55.1,33.6],[64,33.6],[64.2,33.2]],blk,144);turn(b,[[86.1,33.3],[86.2,33.6],[93.8,33.6],[94,33.3]],blk,144);
{const c=G(b);line(C(c,59.5,30,33.6),[[0,-4.3],[0,4.3]],.7,.1);line(C(c,90,30,33.6),[[0,-3.6],[0,3.6]],.7,.1);pt('index',c,{zoom:4.4,n:[1,.6,0],at:[29.1*S,16.8*S,59.5*S]})}
{const c=G(b);{const g=C(c,90,0,33.6);g.add(ring(2.1,1.7,.25,blk2));put(g,cyl(1.7,.08,hole),0,0,.03);put(g,ring(1.35,1.1,.12,nik),0,0,.05)}for(const a of [-34.8,-60]){const g=C(c,90,a,33.6);g.add(ring(1.7,1.4,.06,blk2));put(g,cyl(1.4,.05,hole),0,0,.02)}pt('modhole',c,{zoom:4.4,n:[1,-.3,0],at:[33.6*S,0,90*S]})}
/* ---- zoom ring ---- */
const zr=G(b);turn(zr,[[64.2,33],[64.4,33.6],[71,33.75],[82,33.8],[82.1,35]],blk,144);gear(zr,82.1,86,35,36.1,142,blk2,.2);turn(zr,[[86,35.4],[86,33.2]],blk2);turn(zr,[[82.1,33.6],[82.1,35.4]],blk2);figs(zr,D.zf,67.4,33.75,2.6);
relief(zr,[[71,33.75],[82.1,33.85]],70.9,82,24,1100,(s,t)=>{const a=((t/deg)%360+360)%360,q=Math.min(Math.abs(a-30),360-Math.abs(a-30));if(q<8)return q<6.4?.5*(1-smooth(5.6,6.3,q))*(s>72.6?1:0):0;let x=(a/7.8)%1;x=Math.min(x,1-x)*7.8*deg*33.8;const y=Math.max(0,72.9-s),d=Math.hypot(x,y)-1.35;return .8*(1-smooth(-.25,.35,d))},rub);
{const v=C(zr,76,30,33.7),sm=k.mat('#aeb2b4',{metalness:.8,roughness:.32});v.add(cyl(3,2.6,blk2));const h=H.knurl(3.4,10.4,14,sm,.8);put(v,h,0,0,2.4);put(v,cyl(3.4,.8,sm,{top:2.7}),0,0,12.8);pt('zoomlever',v,{zoom:4.4,at:[0,0,.45]})}
pt('zoomring',zr,{zoom:5.5,n:[1,.2,0],at:[34.4*S,-4*S,77*S]});
/* ---- focus ring ---- */
const fr=G(b),FP=[[112,35.4],[130.5,35.7],[133,36.3],[137,38.2],[141,40.2],[145,41.6],[148,42.1],[150,42.1]];turn(fr,[[94,33.2],[94.2,33.8],[106.3,35.1],[106.4,35.4]],blk,144);gear(fr,106.5,111.9,35.3,36.3,146,blk2,.2);turn(fr,[[106.5,35],[106.5,35.6]],blk2);turn(fr,[[111.9,35.6],[111.9,35.2]],blk2);
figs(fr,fm,96.6,34.1,2.6);figs(fr,ff,101.8,34.65,2.6,org);figs(fr,[['∞',29]],99.4,34.4,2.6);
{const wav=s=>s<130.5?1.75:1.75-.35*Math.sin((s-130.5)/20*PI);relief(fr,FP,111.9,150,76,1200,(s,t)=>{const r=at(FP,s),st=18*deg;let x=(t/st)%1;x=Math.min(x,1-x)*st*r;const y=Math.max(0,115.6-s,s-148.6),d=Math.hypot(x,y)-wav(s);let q=.8*(1-smooth(-.3,.4,d))+.0;
 let z=((t/st)%1-.5)*st*r;const y1=Math.max(0,116.3-s,s-128.6);for(const o of [-1.15,1.15])q=Math.max(q,.6*(1-smooth(-.2,.3,Math.hypot(z-o,y1)-.55)));const y2=Math.max(0,137.8-s,s-147.6);q=Math.max(q,.7*(1-smooth(-.25,.35,Math.hypot(z,y2)-1)));return q*(s<112.2||s>149.7?.2:1)},rub)}
pt('focus',fr,{zoom:5.5,n:[1,.2,0],at:[37*S,-3*S,122*S]});
/* ---- front of the barrel ---- */
const front=id=='xt17'?42.6:42.8,big=id!='xt17';
turn(b,[[149.9,42],[150.1,40.6],[150.9,40.6]],blk2,144);const s1=L-21-g0;/* start of the hood */
if(big){turn(b,[[149.8,40],[149.9,43.4],[150.3,43.8],[152.6,43.8],[153,43.3],[153.3,43]],blk,160);turn(b,[[153.3,43],[153.5,44.8],[153.9,45.1],[164.6,45.4],[165.2,45.2],[165.3,44]],blk,160);{const t=C(b,159.6,66,45.32),x=fit(t,.12,'TV·ZOOM LENS',-14,14,0,2.8,{color:grnT});layOn(b,x)}{const d=C(b,163.6,90,45.4);d.add(ring(.95,.7,.1,k.mat(ink)));pt('hoodidx',d,{zoom:3.4,n:[0,1,-.4]})}}
else{turn(b,[[150.9,40.6],[151,45.1],[151.3,45.4],[154.2,45.5],[154.5,45]],blk,160);{const t=C(b,152.4,66,45.5),x=fit(t,.12,'TV-ZOOM LENS',-10,10,0,1.5,{color:grnT});layOn(b,x)}{const d=C(b,152.2,90,45.5);d.add(ring(.95,.7,.1,k.mat(ink)));pt('hoodidx',d,{zoom:3.4,n:[0,1,-.4]})}}
turn(bar,[[L-21.2,45],[L-20,44.6],[L-12,44.6],[L-11.8,44],[L-.4,44],[L,43.6],[L,front-.6]],blk,160);
{const g=D.ap/2,Rg=g*2,Hh=Rg-Math.sqrt(Rg*Rg-g*g),z0=L-7,fz=front-.6,q=[[L,fz]];for(let i=0;i<=4;i++)q.push([L-.8-i,fz-.8-(i%2?.5:0)]);q.push([z0+1,g+2.4],[z0+.4,g+1],[z0-.6,g+.2],[z0-3-Hh,g-.1]);turn(bar,q,blk2,120);
 const gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const fg=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#03060a',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.6})),top=L-1;put(bar,fg,0,0,top-Rg);
 const zq=top-Hh-.4;for(let i=0;i<8;i++){const r=g*(1-.08*i),z=zq-i*6;turn(bar,[[z,r],[z-6,r-.4],[z-6,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(bar,k.mesh(g2,k.mat('#3a2018',{roughness:.12,metalness:.35})),0,0,zq-52-g*.9);turn(bar,[[zq-52,.1],[zq-52,g*.6]],dk,48);pt('front',fg,{zoom:10,n:[.35,.12,1]})}
FUJI_HOOD(k,H,bar,{L,pt});
/* ---- grip ---- */
const K=FUJI_K3(k,H,G(bar,0,0,g0),{name:D.n,pt}),mv=K.mv;
{const zs=90*deg,ii=D.ir,a0=ii[0][1],a1=ii.at(-1)[1],bt={};for(const i of ['ret','irisb','vtr']){const o=k.parts[i][0].obj;bt[i]=[o,o.position.clone(),new T.Vector3(0,0,1).applyQuaternion(o.quaternion)]}const ex=ext&&k.parts.extender[0].obj,ml=k.parts.macrolever[0].obj,ml0=ml.position.clone(),ro=mv.rocker;
 k.screens.push(s=>{const x=(s&&s.x)||{},mac=+(x.mac||0);zr.rotation.z=-(x.zoom??0)*zs;fr.rotation.z=(1-(x.foc??1))*144.5*deg;irr.rotation.z=(30-a0+(1-(x.iris??1))*(a0-a1))*deg;
  k.parts.macroring[0].obj.rotation.z=(ext?1:1)*mac*(ext?48:42)*deg;
  mv.am.position.y=(x.am=='M'?-1.9:2)*S;mv.zsm.rotation.z=x.zsm=='S'?-.42:.42;mv.ig.rotation.z=.3;if(ex)ex.rotation.z=+(x.ext||0)?0:-100*deg;
  mv.dip.forEach((w,i)=>w.position.x=(+(x['a'+(i+1)]??(i==3?1:0))?.2:1.2)*S);
  for(const i in bt){const [o,p,n]=bt[i];o.position.copy(p).addScaledVector(n,x.press==i?-.7*S:0)}ro.rotation.x=x.rk=='T'?.07:x.rk=='W'?-.07:0});k.screens.at(-1)({})}
H.facing({irisb:[-.3,.9,.4],am:[-.3,.9,.4],zsm:[.5,-.9,.1],focc:[.1,-.9,-.45],zoomc:[.1,-.9,-.4],mount:[-.25,.1,-1],pin:[-.2,.2,-1],hoodlock:[.1,1,-.7],hoodidx:[.1,1,-.6],sw:[-.1,.05,1],ig:[-.1,.05,1],capk:[-.1,.05,1]});
};
