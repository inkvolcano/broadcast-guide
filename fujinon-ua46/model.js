/* Fujinon UA46x9.5BERD and UA46x13.5BERD, versions U1 and G1: 3D model. Sizes in mm, measured in the outline drawings of the manuals (UA46x9.5: PDF p. 113, 114; UA46x13.5: p. 79, 80).
   Building blocks: ../fujinon-shared/lens3d.js. 1 unit = 20 mm. s = distance in front of the mount face of the UA46x9.5; the UA46x13.5 is the same lens on an 18.2 mm longer rear barrel.
   u = distance from the axis towards the drive unit (x = -u), h = height. */
window.UA46_MODEL=(k,id)=>{
const H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,plate,txt,line,dot,F,loft,rr,tube,scr,C,turn,gear,knurl,ribs,relief,smooth,hr10,fit,figs,layOn,at}=H,pt=(n,ob,x)=>k.part(n,ob,x),X=/^u135/.test(id),g1=/g$/.test(id);
const blk=k.mat('#1a1b1d',{roughness:.5,metalness:.25}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),dr=k.mat('#1e1f21',{roughness:.72,metalness:.1}),rub=k.mat('#1c1d1f',{roughness:.82}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),hole=k.mat('#030303',{roughness:1}),grey=k.mat('#8b9194',{metalness:.5,roughness:.45}),wht='#eceeec',lime='#8fd45a',L=345.8;
let mvx=null;
const all=G(k.scene,14,2,X?-192:-184),rear=G(all),bar=G(all,0,0,X?18.2:0);
/* ---- mount, on the camera side ---- */
turn(rear,[[-9.6,14.4],[-9.6,17],[-9.2,17.4],[-3,17.4]],blk2);turn(rear,[[-6,0],[-6,14],[-9.6,14.6]],dk);
{const g=new T.SphereGeometry(26*S,40,16,0,2*PI,0,Math.asin(13.6/26));g.rotateX(-PI/2);put(rear,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,15.2)}
const flan=G(rear);turn(flan,[[-3,17.4],[-3,18.2],[0,18.4]],sil);turn(flan,[[0,20.8],[0,26.6],[.3,27],[1.7,27],[2,26.6],[2,25]],sil);turn(flan,X?[[2,25],[2,25.6],[8,25.6],[8,27.2],[25.6,27.4],[25.8,28],[27.4,28],[27.6,30.8]]:[[2,25],[7.6,25],[7.8,24.4],[8.4,24.4],[8.6,25.2],[9.4,25.2],[9.4,30.8]],blk);
for(const [a,w] of [[90,13],[36,18],[144,18],[-24,18],[204,18],[-90,22]])turn(flan,[[-3,18],[-3,20.6],[-2.7,20.9],[0,20.9]],sil,20,(a-w)*deg,(a+w)*deg);
for(const [x,y] of [[-8.7,19.6],[8.7,19.6],[21.3,2.2],[-21.3,2.2],[12.6,-17.3],[-12.6,-17.3]]){const f=F(flan,-x,y,0,[-1,0,0],[0,1,0]);f.add(cyl(2.8,1.6,nik));put(f,cyl(1.4,.08,hole,{seg:6}),0,0,1.6)}
{const p=F(flan,0,23,0,[-1,0,0],[0,1,0]);put(p,cyl(1.5,2.4,sil,{top:1.3}),0,0,0);pt('pin',p,{zoom:3.4,at:[0,0,2*S]})}
pt('mount',flan,{zoom:6,n:[.35,.1,-1],at:[1.2,.6,0]});
/* ---- F.f ring, macro ring with teeth, lever and arrow ---- */
turn(bar,[[9.4,30.8],[9.4,31],[11.5,31],[11.6,33]],blk,144);
const mr=G(bar);turn(mr,[[11.6,30],[11.6,33.4],[15.5,33.4],[15.5,33]],blk,144);gear(mr,15.5,18.5,32.8,33.9,150,blk2,.2);turn(mr,[[18.5,33],[18.5,33.4],[20.4,33.4]],blk,144);
{const t=fit(C(mr,13.5,94.5,33.4),.12,'MACRO',-6,6,0,2);layOn(mr,t);const ar=C(mr,13.5,78,33.4);const g=G(ar);line(g,[[4,0],[-3.4,0]],.35,.16);line(g,[[-3.4,0],[-2,.75]],.35,.16);line(g,[[-3.4,0],[-2,-.75]],.35,.16)}
{const v=C(mr,16.6,26.6,33.2);v.add(cyl(3.2,5,blk2,{top:2.4}));put(v,cyl(2.4,1.6,blk2),0,0,4.6);put(v,cyl(4.6,3,blk2,{top:4.2}),0,0,6);put(v,ring(3.2,3.05,.05,k.mat(ink)),0,0,9);const t=txt('MACRO',1.2);put(v,t,0,0,9.08);pt('macrolever',v,{zoom:4.2,at:[0,0,.4]})}
pt('macroring',mr,{zoom:5,n:[1,.5,-.2],at:[33.6*S,3*S,16*S]});
const fr0=G(bar);turn(fr0,[[20.4,33],[20.5,33.4],[22.8,33.4],[23,33.2],[23.4,33.8],[24.2,33.8]],blk,144);pt('ffring',fr0,{zoom:4.6,n:[.6,.9,-.3],at:[20*S,27*S,22*S]});
{const v=C(fr0,18.4,144.6,33);v.add(cyl(1.6,4.6,blk2));put(v,knurl(3.5,5.6,26,blk2,.4),0,0,4.4);pt('fflock',v,{zoom:4,at:[0,0,.45]})}
/* ---- housing of the macro and extender, with the F.f mark ---- */
const hs=G(bar);turn(hs,[[24,33],[24,34.4],[34,34.6],[35.4,35.4],[36.4,37],[64.4,37.5]],blk,144);
{const c=C(hs,26.5,79.7,34.5);c.add(ring(.95,.6,.12,k.mat(ink)));put(c,cyl(.3,.12,k.mat(ink)),0,0,0);const d=C(hs,26.5,10,34.5);d.add(ring(.95,.6,.12,k.mat(ink)));put(d,cyl(.3,.12,k.mat(ink)),0,0,0);pt('ffmark',c,{zoom:3.6,n:[.1,1,-.3]})}
{/* outline seen from the rear, x to the right = u */
 const q=[...Array.from({length:18},(_,i)=>[37.4*Math.cos(i*8*deg),37.4*Math.sin(i*8*deg)]),[-33.5,18.6],[-46,18.5],[-55,14],[-62,7],[-66.2,-1],[-66.7,-4],[-66.7,-19],[-65,-25],[-60,-31.5],[-53,-37.4],[-32,-50.6],[-25,-53],[8,-53.3],[15,-49],[25,-36],[33,-17]],sec=(o,s,d=0)=>o.map(([u,h])=>{const l=Math.hypot(u,h);return [-(u-u/l*d),h-h/l*d,s]});
 hs.add(loft([sec(q,29,.9),sec(q,29.9),sec(q,78.5)],blk,{crease:38}));
 /* the part behind it, below and beside the macro ring */
 const lo=[],up=[];for(const [u,h] of [[37.4,13.5],[37.4,0],[33,-17],[25,-36],[15,-48],[8,-50.6],[-5.4,-50.6],[-5.6,-42]])lo.push([u,h]);for(let a=-99;a<=22;a+=8)up.push([34.9*Math.cos(a*deg),34.9*Math.sin(a*deg)]);const z=[...lo,...up],sc=(s,d)=>z.map(([u,h],i)=>{const l=Math.hypot(u,h),w=i<lo.length?d:0;return [-(u-u/l*w),h-h/l*w,s]});hs.add(loft([sc(13,1.2),sc(14.2,0),sc(29.2,0)],blk,{crease:38}));
 /* raised cover plate and its screws */
 const e=F(hs,0,0,29,[-1,0,0],[0,1,0]),cv=[[-35.7,14.6],[-36.4,17.8],[-45.6,17.9],[-54,14],[-61,6],[-63.6,-2],[-63.6,-18],[-61.5,-26],[-56,-32.5],[-31.5,-49.5],[-28,-50.3],[-12.6,-50.3],[-10.4,-48.4],[-10.4,-41.5],[-12.4,-36.6],[-19,-31.4],[-28,-24],[-33.8,-13],[-35.8,0]];put(e,plate(cv,.9,blk,.25),0,0,0);scr(e,-39.3,15,.9,1.8);scr(e,-57.3,-31.4,.9,1.8);scr(e,-13.2,-47.4,.9,1.8);
 /* badge on the flat side */
 const b=F(hs,66.75,-12,51,[0,0,-1],[0,1,0]);b.add(plate(rr(15.5,5.2,.9),.5,k.mat('#0c0d0e',{roughness:.4}),.12));const fr=k.mat('#b9bec0',{metalness:.7,roughness:.35});for(const y of [-5,5])put(b,box(30.4,.25,.1,fr),0,y,.55);for(const x of [-15.3,15.3])put(b,box(.25,9.6,.1,fr),x,0,.55);fit(b,.62,'4K',3,12,1.1,3.8);fit(b,.62,'ULTRA HD',.4,14.6,-3.1,1.5);pt('badge',b,{zoom:4.6});
 const p=C(hs,52.6,100.3,37.35);p.add(cyl(3.5,.15,blk2));const w=C(hs,55.5,143,37.3);w.add(plate(rr(7,7.5,2.6),.5,blk,.2));
 /* extender lever of the U1 */
 if(!g1){const x=F(e,-24,-37,.9,[1,0,0],[0,1,0]),v=G(x);v.add(cyl(5.8,7,blk2,{seg:48}));put(v,plate([[-2,4.4],[-9,1.6],[-13.5,1.6],[-16,3.4],[-19.5,4.2],[-22,1],[-22,-1.6],[-17,-3.8],[-12.5,-4],[-8,-3.6],[-2,-5]],5,blk2,.4),0,0,1.2);for(let i=0;i<7;i++)put(v,box(.5,1,5,blk2),-21.6+i*1.5,i<3?1.5+i:4.4-(i-3)*.1,3.8);const a=txt('X1',1.7);a.rotation.z=30*deg;put(v,a,-2,3.2,7.1);const c=txt('X2',1.7);c.rotation.z=-55*deg;put(v,c,3.4,.6,7.1);pt('extender',x,{zoom:4.6,at:[0,0,.35]});mvx=v;const i=F(e,-27.4,-29.6,1,[1,0,0],[0,1,0]);i.add(cyl(1,.12,k.mat(ink)));pt('index2',i,{zoom:3.4})}
 pt('housing',hs,{zoom:7,n:[1,-.1,-.5],at:[60*S,-12*S,45*S]})}
/* ---- main barrel behind the iris ---- */
turn(bar,[[64,34],[64,55],[64.4,55.6],[68.7,55.8],[68.9,55.2],[69.1,55.2],[69.3,55.5],[85.4,55.6],[85.6,54.8],[86,54.8]],blk,160);
{const f=F(bar,0,0,64,[-1,0,0],[0,1,0]);scr(f,12.6,49.5,0,3);scr(f,-43,26.8,0,3);scr(f,45,24,0,3);scr(f,24,-45,0,3);scr(f,43,-15.8,0,2.2)}
/* ---- iris ring ---- */
const irr=G(bar);turn(irr,[[86,55],[86.1,56.4],[86.5,56.8],[92.6,56.8],[93,56.4],[93,54.7],[98.3,54.7],[98.4,54]],blk,160);
relief(irr,[[86.4,56.8],[92.7,56.8]],86.6,92.5,3,900,(s,t)=>{const x=((t/deg)/2+360)%1;return x<.3?-.35:.02},blk2);
{const f=[['2.8',21],['4',12],['5.6',3],['8',-6.4],['11',-15],['16',-24],['C',-37]];figs(irr,X?f:[['2',30],...f],95.8,54.7,2.5);const d=C(irr,95.8,X?30:39,54.7);d.add(ring(.55,.3,.1,k.mat(ink)));pt('iris',irr,{zoom:5,n:[1,.35,0],at:[55*S,3*S,90*S]})}
/* ---- fixed band with the index line ---- */
turn(bar,[[98.4,54],[98.6,54.7],[103.6,54.7],[103.8,54]],blk,160);const ix=G(bar);line(C(ix,101.2,30,54.7),[[0,-2.5],[0,2.5]],.7,.12);
/* ---- zoom ring ---- */
const zr=G(bar);turn(zr,[[103.8,54],[104,54.7],[115.6,54.7],[115.8,54.9],[117,54.9]],blk,160);turn(zr,[[127.2,54.9],[128.4,55],[128.7,54.6],[139.8,54.6],[139.9,56.2],[140.2,56.4],[151,56.4],[151.3,56]],blk,160);
ribs(zr,[[116,54.9],[128.4,54.9]],117.2,127.1,47,4.2,rub,{d:.75,gw:.6,ns:30});
figs(zr,X?[['13.5',30],['20',48.8],['30',67],['50',86],['100',100.6],['300',115.6],['621',130.5]]:[['9.5',30],['15',49],['25',67],['50',86.4],['100',101],['200',115.5],['437',130.6]],109.9,54.7,2.9);
{const s=X?'TV ZOOM LENS 1:2.8/13.5-621':'TV ZOOM LENS 1:2/9.5-437',n=s.length,a0=-29,a1=22;[...s].forEach((c,i)=>{if(c!=' ')put(C(zr,134,a0+(a1-a0)*(i+.5)/n,54.6),txt(c,2.6),0,0,.12)})
 const hl=(p,s,a,r)=>{const q=C(p,s,a,r);q.add(ring(3,2.3,.5,blk2));put(q,cyl(2.3,.12,hole),0,0,.05);put(q,ring(1.9,1.4,.2,nik),0,0,.08);return q};
 pt('zoomhole',hl(zr,132,95.2,54.6),{zoom:3.6});const v=C(zr,132,80,54.6);v.add(cyl(3.2,1,blk));put(v,cyl(2.55,4.6,blk2),0,0,1);put(v,cyl(3.55,6.8,rub),0,0,5.4);put(v,cyl(3.55,.9,rub,{top:2.8}),0,0,12.2);pt('zoomlever',v,{zoom:4.6,at:[0,0,.5]});
 /* ---- fixed band with the index line and the module holes ---- */
 turn(bar,[[151.3,55],[151.5,57.8],[151.8,58],[166.2,58],[166.5,57.6]],blk,160);line(C(ix,159,30,58),[[0,-7],[0,7]],.7,.12);pt('index',ix,{zoom:4.6,n:[1,.6,0],at:[50*S,29*S,159*S]});
 const mh=G(bar);hl(mh,161,-12,58);const o=C(mh,161,-38.7,58);o.add(ring(1.6,1.4,.06,nik));put(o,cyl(1.4,.05,hole),0,0,.02);pt('modhole',mh,{zoom:4.6,n:[1,-.3,0],at:[57*S,-12*S,161*S]});
 hl(bar,161,80.1,58);hl(bar,161,99.9,58);const w=C(bar,161,92,58);w.add(cyl(1.3,.08,hole))}
pt('zoomring',zr,{zoom:6,n:[1,.2,0],at:[55*S,-2*S,122*S]});
/* ---- focus ring: scales, plain band, two rows of ribs ---- */
const fr=G(bar);turn(fr,[[166.6,57.6],[166.8,59.4],[178.8,59.4],[179,59.2],[179.1,60.8],[179.6,61.2],[199.2,61.2],[199.5,60.7],[205.4,60.7]],blk,160);
figs(fr,[['m',42.5],['30',15.6],['15',1.5],['10',-13.6],['7',-32.9],['5',-61]],170.6,59.4,2.9);figs(fr,[['∞',30.3]],173,59.4,2.8);figs(fr,[['ft',42.5],['100',16],['50',1.5],['30',-17.6],['20',-42.9],['15',-67.6]],175.2,59.4,2.9,lime);
ribs(fr,[[205,60.8],[232.6,60.8]],205.6,232,36,5.7,rub,{d:.9,gw:.7,ns:40});
{const g=[[232.8,60.8],[234,61.6],[239,64.6],[240.6,65.4]];turn(fr,g,rub,160);for(let i=0;i<36;i++){const a=(i+.5)*10,c=C(fr,236.2,a,63);const b=box(1.2,5,.7,blk2);b.rotation.x=-31*deg*-1;put(c,b,0,0,.2)}}
ribs(fr,[[240.6,65.6],[246,67.4],[251,67.8],[283,67.8]],240.8,281.8,36,6.7,rub,{d:.9,gw:.75,ns:60});
turn(fr,[[283,67.8],[286,68.8],[288.6,70.6],[290.2,72.8],[297.2,72.8]],blk,160);pt('focus',fr,{zoom:7,n:[1,.2,0],at:[68*S,0,262*S]});
/* ---- front barrel ---- */
turn(bar,[[297.2,72.8],[297.3,71.2],[297.8,71.2],[297.9,73.2],[304.4,73.2],[304.5,72.9],[305.2,72.9],[305.3,73.2],[312,73.2],[315.7,69.6],[315.8,66],[L-.4,65],[L,64.6],[L,63.4]],blk,160);
{const g=58,Rg=g*2,Hh=Rg-Math.sqrt(Rg*Rg-g*g),z0=L-9,q=[[L,63.4]];for(let i=0;i<=5;i++)q.push([L-.8-i,62.4-(i%2?.5:0)]);q.push([z0+1,g+3],[z0+.4,g+1],[z0-.6,g+.2],[z0-3-Hh,g-.1]);turn(bar,q,blk2,120);
 const gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const fg=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#03060a',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.6})),top=L-2;put(bar,fg,0,0,top-Rg);
 const zq=top-Hh-.4;for(let i=0;i<8;i++){const r=g*(1-.08*i),z=zq-i*8;turn(bar,[[z,r],[z-8,r-.4],[z-8,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(bar,k.mesh(g2,k.mat('#1c3a2c',{roughness:.12,metalness:.35})),0,0,zq-68-g*.9);turn(bar,[[zq-68,.1],[zq-68,g*.6]],dk,48);pt('front',fg,{zoom:13,n:[.35,.12,1]});
 const sl=G(bar);line(C(sl,316.8,90,66.3),[[0,-1],[0,1]],.6,.1);pt('hoodidx',sl,{zoom:4,n:[0,1,-.4],at:[0,66*S,316.8*S]})}
/* ---- hood: clamp ring with knob, opens into an eight-sided shade ---- */
const hood=G(bar);{const hm=k.mat('#1a1b1d',{roughness:.78,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.9}),h={hw:88.4,hh:75,ch:[67.5,73.4,87.4,48.5],cone:[[329,72.4],[349,86.8],[370,104],[380,130]]},N=360,e=402.7,s0=329,[cx,ch,cw,cy]=h.ch,nl=Math.hypot(ch-cy,cw-cx),nx=(ch-cy)/nl,ny=(cw-cx)/nl,dd=cx*nx+ch*ny,sm=(a,b,w)=>{const x=Math.max(0,w-Math.abs(a-b))/w;return Math.min(a,b)-x*x*w*.25};
 const R=(t,s,d=0)=>{const c=Math.abs(Math.cos(t)),q=Math.abs(Math.sin(t)),f=1-.028*(e-s)/(e-s0),bow=.025;return sm(sm((h.hw*f-d)/Math.max(c+bow*q*q,1e-4),(h.hh*f-d)/Math.max(q+bow*c*c,1e-4),.1),(dd*f-d)/(nx*c+ny*q),2.4)};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[r,s]=f(t);v.push(r*Math.cos(t)*S,r*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();hood.add(k.mesh(g,m))};
 const inv=r=>{const c=h.cone;for(let i=1;i<c.length;i++)if(r<=c[i][1])return Math.max(s0,c[i-1][0]+(c[i][0]-c[i-1][0])*(r-c[i-1][1])/(c[i][1]-c[i-1][1]));return c.at(-1)[0]},Xs=t=>inv(R(t,inv(h.hh))),rows=[],r2=[t=>{const s=Xs(t);return [R(t,s),s]}];for(let i=0;i<=22;i++)rows.push(t=>{const s=s0+(Xs(t)-s0)*i/22;return [Math.min(at(h.cone,s),R(t,s)),s]});for(let i=1;i<=10;i++)r2.push(t=>{const a=Xs(t),s=a+(e-.8-a)*i/10;return [R(t,s),s]});
 turn(hood,[[317.6,65.2],[317.6,66.6],[320.6,69.4],[327,69.6],[327.1,68.6],[328,68.6],[328.1,72.2],[329,72.4]],hm,160);grid(rows,hm);grid(r2,hm);grid([t=>[R(t,e-.8),e-.8],t=>[R(t,e,.3),e-.2],t=>[R(t,e,.9),e],t=>[R(t,e,1.9),e],t=>[R(t,e,2.4),e-.6]],hm);
 {const q=[],n=40,sb=L+1;for(let i=0;i<=n;i++){const s=e-.6+(sb-e+.6)*i/n;q.push(t=>[Math.min(R(t,s,2.4),Math.max(67.5,at(h.cone,s+3)-2.6))+(i%2?.28:0),s])}q.push(()=>[66.6,sb-1.4],()=>[65.1,sb-1.5]);grid(q,hi)}
 /* knob on the side of the drive unit, with the boss it screws into */
 const b=C(hood,323.2,180,68.6);b.add(plate(rr(5,3.8,2.4),4.6,hm,.6));const v=G(b,0,0,4.6);v.add(cyl(2,2.2,nik));put(v,knurl(3.9,8,26,blk2,.45),0,0,2);pt('hoodknob',b,{zoom:4.6,at:[0,0,.5]});
 const gu=C(hood,319.6,90,68.4);line(gu,[[0,-1.2],[0,1.6]],.6,.4);pt('hood',hood,{zoom:15,n:[.5,.2,1],at:[84*S,0,390*S]});k.extra('hood',hood,true)}
/* ---- lens supporter foot ---- */
{const f=G(bar,0,0,161);put(f,rb(42,20,9.6,.6,blk,.35),0,-63,-4.8);const b=F(f,0,-73.02,0,[0,0,-1],[1,0,0]);put(b,ring(6,3.1,.12,nik),0,0,0);b.add(cyl(3.1,.08,hole));pt('foot',f,{zoom:6,n:[.4,-.8,.3],at:[14*S,-68*S,0]})}
/* ================= drive unit: a flat box beside the lens ================= */
const du=G(bar),mv={dip:{sw1:[],sw2:[]}},s0=64.05,s1=215.15,top=45.2,bot=-58.8;
{const arc=(r,a0,a1,n=18)=>{const o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*deg;o.push([r*Math.cos(a),r*Math.sin(a)])}return o},cor=(cx,cy,r,a0,a1)=>arc(r,a0,a1,6).map(([x,y])=>[x+cx,y+cy]);
 const out=[...cor(95.4,36.4,8.8,90,20),[103.9,30],[104.1,8],[104.1,-12],[103.6,-34],[102.6,-45],...cor(92.8,-48.8,9.8,-5,-90)],A=[[47,43.2],[47,top],...out,[32,bot],[31.6,-55.2],...arc(63.2,-60,43)],B=[[43.6,38],[50.4,top],...out,[40.6,bot],[33.8,-46.5],...arc(57.6,-53,41)];
 const sec=(q,s,d=0)=>q.map(([u,h],i)=>[-(u>90&&d?u-d:u),h>top-9&&u>46?h-d:h<bot+9?h+d:h,s]);
 du.add(loft([sec(A,179),sec(A,s1-.9),sec(A,s1,.9)],dr,{crease:34}));du.add(loft([sec(B,s0,.9),sec(B,s0+.9),sec(B,179.2)],dr,{crease:34}));
 /* the two arms that hold it on the barrel */
 for(const [a,b,r] of [[157,165,58],[71.5,87.5,56]]){du.add(loft([a,b].map(s=>[[-50,44.8,s],[-46,45.1,s],[-38,45.1,s],[-36.6,43.4,s],[-37.5,40,s],[-50,28,s]]),dr,{crease:30}))}
 for(const s of [161,77.6]){const p=F(du,-44.6,45,s,[-1,0,0],[0,0,1]);p.add(cyl(3.6,1.2,nik));put(p,cyl(1.8,.1,hole,{seg:6}),0,0,1.2)}}
pt('drive',du,{zoom:11,n:[-1,.35,.2],at:[-104*S,0,140*S]});
const TF=(s,u)=>F(du,-u,top,s,[-1,0,0],[0,0,1]);/* local x = away from the lens, y = to the front */
/* seams on the top */
{const p=TF(139.6,54);line(p,[[0,-75.4],[0,75.4]],.22,.05,'#060707');line(p,[[-4,-75.4],[-4,-12]],.18,.05,'#060707');line(p,[[-4,28],[-4,75.4]],.18,.05,'#060707');scr(TF(143.3,57.5),0,0,0,2.8)}
const btn=(id,s,u,small,o={})=>{const p=TF(s,u);p.add(ring(6,5,1.1,blk2));put(p,cyl(5,.4,hole),0,0,0);const q=G(p);q.add(cyl(4.4,2.2,blk2));if(small){put(q,cyl(4.2,.9,blk2,{top:2.6}),0,0,2.2);put(q,cyl(1.1,.1,k.mat('#3b3f42')),0,0,3.1)}else put(q,cyl(4.4,.6,blk2,{top:3.7}),0,0,2.2);pt(id,q,{zoom:4.4,n:[-.25,1,-.3],at:[0,0,.12],...o});return q};
const bt={irisb:btn('irisb',202,89.6),qz:btn('qz',202,72.3,1),ret:btn('ret',96,90),vtr:btn('vtr',96,72.3,1),ois:btn('ois',78.5,72.3)};
{const t=(s,u,x,h,w)=>{const p=TF(s,u);const o=txt(x,h);if(w)o.scale.x*=w*S/(o.geometry.parameters.width*o.scale.x);put(p,o,0,0,.1)};t(105.4,89.6,'RET',2.4,7.4);t(105.4,72.2,'VTR',2.4,7.4);t(210,72.4,'QZ./CZ.',2.4,15.2);t(191,79.4,'M',2.4,2.8);t(191,86,'A',2.4,2.8);t(69,72.4,'ON/OFF',2.4,15);t(87.5,81,'OIS',2.4,6.8);
 const p=TF(0,0);line(p,[[80,193],[80,202],[83.4,202]],.35,.1);line(p,[[80,187.6],[80,189]],.35,.1);line(p,[[83.2,189.6],[83.2,187.6]],.35,.1);line(p,[[85.4,87.4],[89.6,87.4],[89.6,81.4]],.35,.1);line(p,[[76.6,87.4],[72.2,87.4],[72.2,85]],.35,.1)}
{const p=TF(78.5,89.6);p.add(ring(2.1,1.6,.5,nik));const l=cyl(1.6,.7,k.mat('#4a4f50',{roughness:.3}));p.add(l);pt('oisled',p,{zoom:3.6,n:[-.2,1,-.3]});}
/* iris mode switch, zoom lever */
{const p=TF(182.4,80.4);p.add(plate(rr(11.7,5,.8),.3,hole,.05));const v=G(p);v.add(rb(11,9.4,3.6,.6,blk2,.4));for(let i=0;i<9;i++)put(v,box(.5,9,.5,blk2),-4.6+i*1.15,0,3.7);put(v,box(.7,9.2,.12,k.mat(wht)),0,0,3.98);mv.am=v;pt('am',p,{zoom:4.6,n:[-.25,1,-.2],at:[0,0,.2]})}
{const p=TF(139.6,82.6);p.add(plate(rr(9.4,29.6,1.8),1.5,blk2,.4));put(p,plate(rr(8.2,28.4,1),.1,hole,.02),0,0,1.5);const R=G(p,0,0,1.6),z=t=>{const a=Math.abs(t);return a>21?8.4-(a-21)*.32:3.2+5.2*smooth(6,21,a)},n=40,sec=[];for(let i=0;i<=n;i++){const y=-25.6+51.2*i/n,h=z(y);sec.push([[-6,y,0],[6.2,y,0],[6.2,y,h-.7],[5.5,y,h],[-5.3,y,h],[-6,y,h-.7]])}R.add(loft(sec,blk2,{crease:40}));
 for(const q of [-1,1])for(let i=0;i<4;i++){const y=q*(16.6+i*1.3);put(R,box(11,.55,.6,blk2),0,y,z(y))}
 for(const [t,y] of [['T',10.6],['W',-9.2]]){const f=F(R,.4,y,z(y)+.25,[0,1,(z(y+1)-z(y-1))/2],[-1,0,0]);f.add(txt(t,3.8))}
 mv.rocker=R;pt('rocker',R,{zoom:6,n:[-.3,1,-.2],at:[0,0,.4]})}
/* ---- rear: speed knob, stabilizer switches, cable ---- */
const RF=(u,h)=>F(du,-u,h,s0,[-1,0,0],[0,1,0]);
{const p=RF(76.3,-16.6);p.add(cyl(6.6,.3,blk2));const v=G(p,0,0,.3);v.add(knurl(5.9,8,34,blk2,.5));put(v,cyl(5.2,.12,blk2),0,0,8);line(v,[[0,2.4],[0,5]],.5,8.2);mv.speed=v;pt('speed',p,{zoom:4.6});const t=RF(73,-6.7);fit(t,.1,'Z.SPEED',-8.4,8.4,0,2.6);const o=RF(76.3,-9.1);o.add(ring(.6,.35,.08,k.mat(ink)));
 for(const [id,u] of [['stabh',66.6],['stabv',80.6]]){const q=RF(u,20.1);q.add(plate(rr(2.45,4.6,.2),.25,hole,.04));const v=G(q);v.add(rb(4.4,5,1.8,.3,blk2,.2));for(let i=0;i<5;i++)put(v,box(4,.45,.4,nik),0,-1.8+i*.9,1.85);mv[id]=v;const l=RF(u,26.6);put(l,txt(id=='stabh'?'H':'V',2.6),0,0,.1);pt(id,q,{zoom:4})}
 for(const [t,h] of [['HIGH',23.6],['STD',19.8],['OFF',16.4]]){const q=RF(73.6,h);fit(q,.1,t,-2.4,2.4,0,1.5);line(q,[[-4.4,0],[-3,0]],.25,.1);line(q,[[3,0],[4.4,0]],.25,.1)}
 scr(RF(87,-36.4),0,0,0,2.7);const w=RF(96.7,-7.1);w.add(plate(rr(4.4,35.7,4.4,10),1.5,rub,.5));
 const c=RF(78,-49);put(c,plate([[-5,5.8],[5,5.8],[5,-5.6],[-1,-5.6],[-4.2,-3.4],[-5.6,0]],.6,blk2,.1),0,0,0);const gl=G(c,-1.2,0,.4);gl.add(cyl(5.4,1,blk2));put(gl,knurl(5.6,6.2,22,rub,.7),0,0,1);put(gl,cyl(4.8,1.2,rub,{top:2.8}),0,0,7.2);
 const cb=G(du),q=[[-76.8,-49,57],[-76.8,-49.4,48],[-77,-53,34],[-78,-66,14],[-79,-86,0],[-80,-106,-8]];tube(cb,q,2.5,rub);const e=F(cb,-80,-106,-8,[1,0,0],[0,.37,-.93]);put(e,cyl(2.5,8,rub,{top:4}),0,0,-2);put(e,cyl(5,9,blk2),0,0,6);put(e,knurl(5.9,8,24,nik,.5),0,0,14);put(e,ring(5.2,4.3,3,sil),0,0,21.6);put(e,cyl(4.2,1.4,dk),0,0,21.4);cb.add(c);c.position.set(-78*S,-49*S,s0*S);pt('cable',cb,{zoom:6,n:[-.4,.1,-1],at:[-77*S,-50*S,50*S]})}
/* ---- front: rubber cap over the switches, label ---- */
const FF=(u,h)=>F(du,-u,h,s1,[1,0,0],[0,1,0]);
{const W=rr(4.4,35.7,4.4,10),c=FF(96.8,-7.1);c.add(plate(W,1.6,rub,.5));k.extra('cap',c,true);pt('capk',c,{zoom:5.4});
 const op=FF(96.8,-7.1);op.add(plate(W,.2,hole,.03));k.extra('cap',op);const h0=7.1,pcb=k.mat('#20342a',{roughness:.7}),hx=(id,n,h,h1)=>{const t=G(op,.6,(h+h1)/2+h0,.2),H2=h-h1;put(t,rb(3.7,H2+3.4,1.1,.2,k.mat('#1a1c1e'),.1),0,-1,0);for(let i=0;i<8;i++){const y=-H2/2+.6+(H2-1.2)*i/7;put(t,box(2.2,.95,.1,'#050506'),-.5,y,1.12);const w=box(.95,.78,.6,wht);put(t,w,-.5,y,1.3);mv.dip[id].push(w);const f=txt(String(i+1),.95);f.rotation.z=PI/2;put(t,f,1.2,y,1.16)}const o=txt('ON',.8);put(t,o,-.8,-H2/2-1.1,1.16);line(t,[[1.4,-H2/2-1.1],[.3,-H2/2-1.1]],.15,1.16);line(t,[[.3,-H2/2-1.1],[.7,-H2/2-.8]],.15,1.16);line(t,[[.3,-H2/2-1.1],[.7,-H2/2-1.4]],.15,1.16);pt(id,t,{zoom:3.8})};
 hx('sw1',8,15.1,4.9);hx('sw2',8,-18.3,-28.5);
 {const t=G(op,-.3,-1.8+h0,.2);put(t,rb(7,4.2,.8,.2,pcb,.1),0,0,0);const v=G(t,0,0,.8);v.add(cyl(1.55,.5,wht));put(v,box(2.3,.4,.1,'#22272a'),0,0,.55);put(v,box(.4,2.3,.1,'#22272a'),0,0,.55);mv.ig=v;pt('ig',t,{zoom:3.4})}
 {const t=G(op,-.3,-11+h0,.2);put(t,rb(7,7,.8,.2,pcb,.1),0,0,0);for(let i=0;i<10;i++){const a=(180-36*i)*deg;put(t,txt(String(i),.95),2.85*Math.cos(a),2.85*Math.sin(a),.9)}const r=G(t,0,0,.8);r.add(cyl(1.7,.5,wht));line(r,[[-1.2,0],[1.2,0]],.4,.56,'#22272a');line(r,[[.4,.8],[1.3,0],[.4,-.8]],.35,.56,'#22272a');mv.zmode=r;pt('zmode',t,{zoom:3.4})}
 const l=FF(73.2,-2.3);l.add(plate(rr(8.1,25.7,.9),.2,k.mat('#0c0d0e',{roughness:.5}),.04));const L1=['8.Z·LIMIT ON','7.I·A-M CHG','6.I·COMP ON','5.C·Z ON','4.AUX','3.RET→Q·Z','2.VTR→Q·Z','1.Q·Z ON',0,'IRIS SENS',0,'0-9.Z.MODE SEL.SW',0,'8.AUX','7.F.DROP.CURV SEL','6.F.DROP.CURV SEL','5.F.DROP.CURV ON','4.P/T MODE SEL','3.Z.MODE ON','2.Z.MODE ON','1.C.COM ON'];let y=23.8;for(const x of L1){if(!x){y-=1.1;continue}const t=txt(x,1.25),w=Math.min(14.6,x.length*.92)*S;t.scale.x*=w/(t.geometry.parameters.width*t.scale.x);put(l,t,-7.2+w/S/2,y,.26);y-=2.05}pt('label',l,{zoom:4.6});
 scr(FF(87.6,-30.2),0,0,0,2.7);const n=FF(96.8,-48.6);n.add(cyl(1.6,.15,nik));put(n,cyl(.6,.05,hole),0,0,.15)}
/* ---- underside: knobs and connectors ---- */
const BF=(s,u)=>F(du,-u,bot,s,[0,0,-1],[1,0,0]);
{const p=BF(139.6,88.7);line(p,[[-75,0],[75,0]],.22,.05,'#060707');const q=BF(0,0);line(q,[[-129.8,-44],[-129.8,-67.8],[-196,-67.8]],.22,.05,'#060707');for(const [s,u] of [[133.4,46.6],[124,46.7],[141.7,71],[196.7,91.7],[74.2,91.7]])scr(BF(s,u),0,0,0,2.7);const w=BF(150.2,81.6);w.add(ring(2.2,1.3,.3,nik));put(w,cyl(1.3,.1,hole),0,0,0);
 for(const [id,s,z,t] of [['zsm',163.9,0,'ZOOM'],['fsm',194.9,1,'FOCUS']]){const p=G(BF(s,51),0,0,z),pl=[[-5.6,7.2],[9.2,7.2],[9.2,-15.4],[8,-16.7],[-10.6,-16.7],[-12.4,-15],[-12.4,-12.4],[-7.4,5.2]];if(z)put(p,plate(pl,1.2,dr,.1),0,0,-1.1);p.add(plate(pl,1,blk2,.2));const o=G(p,0,0,.9);o.add(cyl(6.9,5.6,blk2));const v=G(o,0,0,5.6);v.add(plate([[-2.6,-5.6],[2.6,-5.6],[3.4,3.6],[1.8,5.4],[-1.8,5.4],[-3.4,3.6]],2.6,rub,.4));put(v,plate([[-2.2,-5.4],[2.2,-5.4],[2.4,-11.4],[1.4,-12.4],[-1.4,-12.4],[-2.4,-11.4]],2.4,rub,.4),0,0,0);put(v,box(.7,5,.1,k.mat(wht)),0,-9,2.45);mv[id]=v;put(p,txt('S',2),-6,-11.2,1.1);put(p,txt('M',2),6,-11.2,1.1);fit(p,1.1,t,-3.4,3.4,-14.4,1.8);scr(p,7.4,5.4,1,1.6);scr(p,-8.2,-4.2,1,1.6);scr(p,6.4,-14.2,1,1.6);pt(id,p,{zoom:4.8})}
 const con=(id,s,u,r,pins,o={})=>{const p=BF(s,u);p.add(cyl(r,1.6,blk2));const c=hr10(r*.86,8.6,{pins});put(p,c,0,0,1.4);pt(id,p,{zoom:4.6,...o});return p};
 con('focc',129.4,79.6,6.95,12);con('zoomc',110.4,79.6,6.95,12);con('expc',90.4,78.5,7.5,20);const st=con('stabc',90.4,55.5,9.9,8);put(st,box(1.4,1.6,4,blk2),0,7.2,6);if(g1)con('extc',110.2,55.5,5.5,5);
 const pw=BF(182.3,79.6);pw.add(rb(13,11.9,1.2,.3,blk2,.15));put(pw,ring(3.5,2.9,1.4,nik),0,0,.4);put(pw,cyl(2.9,.1,hole),0,0,1.2);put(pw,cyl(.95,1.2,sil),0,0,.6);const dl=BF(182.2,92.2);dl.add(plate(rr(10.1,3.5,.2),.15,k.mat('#0c0d0e'),.03));const d=G(dl);d.rotation.z=PI;fit(d,.22,'D.C. 12V',-7.4,7.4,1.7,2);line(d,[[-6,-1.6],[-1.3,-1.6]],.3,.22);line(d,[[0,-1.6],[6,-1.6]],.3,.22);{const q=[];for(let i=0;i<=20;i++){const t=(40+280*i/20)*deg;q.push([1.35*Math.cos(t),-1.6+1.35*Math.sin(t)])}line(d,q,.45,.24)}dot(d,0,-1.6,.6,.27);for(const q of [-7,7]){const c=ring(1.4,1.15,.24,k.mat(ink));c.position.set(q*S,-1.6*S,0);d.add(c);line(d,[[q-.8,-1.6],[q+.8,-1.6]],.25,.28)}line(d,[[-7,-2.4],[-7,-.8]],.25,.28);pt('pwr',pw,{zoom:4.4})}
/* ---- movement ---- */
{const zs=100*deg,rest={};for(const n in bt)rest[n]=bt[n].position.clone();const on=k.mat('#ffffff',{emissive:'#f4f1dc',emissiveIntensity:1}),off=k.parts.oisled[0].obj;let lm=null;off.traverse(o=>{if(o.isMesh)lm=o});const lo=lm.material,sy={HIGH:2,STD:0,OFF:-2};
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=-(x.zoom??0)*zs;fr.rotation.z=(1-(x.foc??1))*180*deg;irr.rotation.z=(1-(x.iris??1))*67*deg;mr.rotation.z=+(x.mac||0)*50*deg;
  if(mvx)mvx.rotation.z=+(x.ext||0)*55*deg;mv.am.position.x=(x.am=='M'?-.6:.6)*S;mv.speed.rotation.z=(4-(x.spd??4))*40*deg;const a=v=>v=='M'?.58:-.75;mv.zsm.rotation.z=a(x.zsm??'S');mv.fsm.rotation.z=a(x.fsm??'S');mv.stabh.position.y=(sy[x.sh??'STD']-.2)*S;mv.stabv.position.y=(sy[x.sv??'STD']-.2)*S;lm.material=x.ois?on:lo;mv.zmode.rotation.z=(180-36*(x.zm??4))*deg;
  const D=[[1,0,0,1,1,0,0,0],[1,1,0,0,0,0,0,0]];mv.dip.sw1.forEach((w,i)=>w.position.x=(+(x['a'+(i+1)]??D[0][i])?-1.05:.05)*S);mv.dip.sw2.forEach((w,i)=>w.position.x=(+(x['b'+(i+1)]??D[1][i])?-1.05:.05)*S);
  for(const n in bt)bt[n].position.z=rest[n].z-(x.press==n?1*S:0);mv.rocker.rotation.x=x.rk=='T'?-.05:x.rk=='W'?.05:0});k.screens.at(-1)({})}
H.facing({mount:[-.25,.1,-1],pin:[-.2,.2,-1],speed:[-.3,.2,-1],stabh:[-.3,.2,-1],stabv:[-.3,.2,-1],zsm:[.4,-1,.2],fsm:[.4,-1,.2],focc:[-.3,-1,-.2],zoomc:[-.3,-1,-.2],expc:[-.3,-1,-.2],stabc:[-.3,-1,-.2],pwr:[-.3,-1,.2],capk:[-.3,.2,1],label:[-.3,.2,1],...(g1?{extc:[-.3,-1,-.2]}:{extender:[.5,-.1,-1],index2:[.5,-.1,-1]})});
};
