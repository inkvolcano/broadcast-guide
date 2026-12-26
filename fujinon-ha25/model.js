/* Fujinon HA25x11.5BERD-S18D and HA25x16.5BERD-S18D. Measured in the outline drawings of their manuals (PDF p. 41), sizes in mm.
   s = in front of the mount face, r = from the lens axis, u = from the axis towards the grip, h = height. The HA25x16.5 has the same body 13 mm further from the mount. */
window.HA25_MODEL=(k,id)=>{
const L16=id=='ha25-165',D=L16?13:0,H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,frame,plate,txt,line,dot,F,loft,rr,at,tube,scr,C,turn,relief,gear,smooth,slab,plan,knurl,ribs,hr10,fit,figs,fine,layOn}=H;
const blk=k.mat('#1a1b1d',{roughness:.5,metalness:.25}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),rub=k.mat('#1c1d1f',{roughness:.82}),btn=k.mat('#1f2123',{roughness:.6}),ebm=k.mat('#1b1c1e',{roughness:.62,metalness:.15}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),gold=k.mat('#b4793c',{metalness:.5,roughness:.4}),hole=k.mat('#030303',{roughness:1}),org='#f07a3c',grn='#59b45a',gd='#cfa23c';
const cam=G(k.scene,0,-1,-(144+D/2)),pt=(n,ob,x)=>k.part(n,ob,x),fx=G(cam),bar=G(cam,0,0,D),mv={dip:{}};
/* ================= mount ================= */
turn(fx,[[-10,14.8],[-10,17.1],[-9.6,17.5],[-3,17.5]],blk2);turn(fx,[[-6,0],[-6,14],[-10,14.8]],dk);
{const g=new T.SphereGeometry(26*S,40,16,0,2*PI,0,Math.asin(14/26));g.rotateX(-PI/2);put(fx,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,-7+21.9)}
const flan=G(fx);turn(flan,[[-3,17.4],[-3,20.6],[-2.6,21],[0,21]],sil);turn(flan,[[0,20.8],[0,26.4],[.3,26.7],[1.7,26.7],[2,26.4],[2,24.4]],sil);turn(flan,[[2,24],[2,25],[2.3,25.3],[5.6,25.3],[5.8,25],[6,25.3],[8.4+D,25.3]],blk);
if(L16)for(const s of [18])turn(flan,[[s,25.3],[s+.2,25.36],[s+.4,25.3]],hole);
for(const a of [90,-15,195])turn(flan,[[-3,20.8],[-3,25],[-2.6,25.4],[-1.4,25.4],[-1.2,25],[-1.2,20.8]],sil,24,(a-28)*deg,(a+28)*deg);
{const p=F(flan,0,23,0,[-1,0,0],[0,1,0]);p.add(cyl(1.5,3,sil,{top:1.3}));pt('pin',p,{zoom:3.4})}
{const f=F(flan,0,0,-3,[-1,0,0],[0,1,0]);for(const [x,y] of [[-8.3,20.1],[8.4,20.1],[20.1,8.3],[20.1,-8.4],[-8.3,-20.1],[-20.1,-8.4],[-20.1,8.3]])scr(f,x*.94,y*.94,.02,2.3)}
{const f=F(fx,0,0,-9.98,[-1,0,0],[0,1,0]);for(const [x,y] of [[13.2,13.2],[13.2,-13.2],[-13.2,13.2],[-13.2,-13.2]])scr(f,x*.86,y*.86,-6.9,1.4)}
pt('mount',flan,{zoom:6,n:[.35,.1,-1],at:[1.2,.6,0]});
/* ================= ribbed ring, macro ring, F.f ring ================= */
turn(bar,[[8.4,25],[8.4,27.1],[8.6,27.4],[9.1,27.4],[9.3,27.1],[9.3,26]],blk);turn(bar,[[9.3,26.4],[9.6,27],[16,27],[16.2,26]],blk);ribs(bar,[[0,26.9],[99,26.9]],9.8,15.8,30,1.9,blk,{d:.7,gw:.5,ns:22});
const ff=G(bar),mr=G(bar);turn(ff,[[16.4,29.8],[16.6,30.6],[24.4,30.6],[24.4,29.8]],blk2);
{const ar=(s0,s1,a0,a1)=>{turn(mr,[[s0,30.3],[s0,31.5],[s0+.3,31.8],[s1-.3,31.8],[s1,31.5],[s1,30.3]],blk,Math.max(8,Math.round((a1-a0)/2)),a0*deg,a1*deg);for(const a of [a0,a1]){const t=a*deg,f=F(mr,31*Math.cos(t),31*Math.sin(t),(s0+s1)/2,[Math.cos(t),Math.sin(t),0],[0,0,1]);f.add(box(1.6,s1-s0-.2,.08,blk))}};ar(16.4,24.5,-125,47);ar(16.4,22.2,47,115);ar(18.8,24.5,115,192)}
{const l=C(mr,20,29.5,31.4);l.add(cyl(3.6,3.4,blk2,{top:3.2}));put(l,cyl(2.9,6.6,blk2,{top:2.4}),0,0,3);const b=G(l,0,0,8.8);b.add(cyl(4.4,2.4,btn));put(b,cyl(4.4,.8,btn,{top:3.8}),0,0,2.4);[...'MACRO'].forEach((c,i)=>{const a=(150-i*30)*deg,t=txt(c,1.5);t.rotation.z=a-PI/2;put(b,t,2.5*Math.cos(a),2.5*Math.sin(a),3.26)});pt('macrolever',l,{zoom:4.4,at:[0,0,.6]})}
{const w=C(mr,17.6,82,31.8),t=txt('MACRO',2);put(w,t,0,0,.12);layOn(bar,t);const a=C(mr,20,80,31.8);line(a,[[-3.4,1.6],[-3.4,0],[2.4,0]],.3,.12);line(a,[[2,.9],[3.8,0],[2,-.9],[2,.9]],.3,.13)}
pt('macroring',mr,{zoom:5,n:[1,0,-.3],at:[31.5*S,-3*S,20*S]});pt('ffring',ff,{zoom:4.6,n:[-.6,1,-.3],at:[-20*S,24*S,20*S]});
{const c=C(bar,20.6,168,30);c.add(cyl(1.7,2,blk2));const kn=G(c,0,0,.8);kn.add(knurl(3.5,6.8,28,blk2,.45));put(kn,cyl(3.5,.7,blk2,{top:2.9}),0,0,6.8);pt('fflock',kn,{zoom:4,n:[-1,.4,-.7]})}
/* ================= box with the extender ================= */
const ex=G(bar);turn(ex,[[24.4,31],[24.5,32.9],[24.8,33.3],[67.5,33.3]],ebm);
const O=[[-17,29],[-21,28],[-26,25.8],[-31,22.8],[-36,19.2],[-42,14.4],[-47,10.6],[-51,7],[-54.4,3],[-56.2,-1],[-56.7,-6],[-56.7,-16],[-56.6,-24],[-55.4,-29.6],[-51.6,-33.8],[-45,-38.2],[-38,-42.8],[-32,-45.6],[-27,-46.4],[-14,-46.4],[12,-46.4],[16,-45.4],[18.4,-42.4],[18.4,-28],[14,0]];
slab(ex,O,[[24.3,1.2],[25.4,.2],[26,0],[67.2,0],[68.6,1]],ebm,{crease:28});
{const f=F(ex,56.75,-15,46,[0,0,-1],[0,1,0]);line(f,rr(15.8,5,.9).concat([rr(15.8,5,.9)[0]]),.18,.05,'#8b9092');put(f,txt('HD',4,{color:gd}),0,1.6,.1);put(f,txt('HIGH-DEFINITION',1.6,{color:gd}),0,-2.7,.1);
 tube(ex,[[56.78,-29.6,66],[56.78,-29.6,26]].map(q=>[55.5,q[1]-.2,q[2]]),.15,hole)}
{const rf=F(ex,0,0,24.3,[-1,0,0],[0,1,0]),pl=q=>tube(ex,q.map(([u,h])=>[-u,h,24.28]),.17,hole,true);pl([[18.2,-28],[18.2,-41],[16,-44.4],[-28,-44.4],[-36,-41.4],[-53,-30.4],[-55,-26],[-55,-20],[-52,-4],[-34,-4],[-31,-14],[-22,-25],[-10,-31],[6,-31]]);pl([[14,-30],[16,-32],[16,-42],[13.6,-44.2],[-10,-44.2],[-10,-31]]);scr(rf,-51.8,-26,.05,2);scr(rf,-8,-41.4,.05,2);scr(rf,26.7,-27.6,-.2,2);
 dot(rf,-28.8,-26.2,.8,.08);for(const [x,y] of [[-4,38.2],[13,36],[-24.5,29.6]])scr(rf,x,y,43.4*0-43.6,2);pt('index2',F(ex,28.8,-26.2,24.2,[-1,0,0],[0,1,0]),{zoom:3})}
const pv=F(bar,25.5,-33.5,24.2,[-1,0,0],[0,1,0]);pv.add(cyl(6.2,2,blk2));const lv=G(pv,0,0,2);lv.add(cyl(6,5,blk2));put(lv,cyl(6,.6,blk2,{top:5.4}),0,0,5);
lv.add(loft([[1,.3],[1.4,0],[4,0],[4.4,.4]].map(([z,e])=>[[-5.4+e,-2],[-4.2+e,-9],[-3.8+e,-14],[3.8-e,-14],[4.2-e,-9],[5.4-e,-2]].map(([x,y])=>[x,y,z])),blk2,{crease:34}));
{const gp=[];for(let i=0;i<=12;i++){const y=-12.8-i*.82,w=i==12?3:i==0?3.4:4.1+(i%2?.4:0);gp.push([w,y])}const gq=[...gp,...gp.slice().reverse().map(([w,y])=>[-w,y])];put(lv,k.ext(k.shape(gq.map(([x,y])=>[x*S,y*S]).reverse()),8*S,btn,.6*S),0,0,-.6);
 const E=[-116,-13];for(const [t,q] of [['×1',E[0]],['×2',E[1]]]){const ia=Math.atan2(7.3,-3.3)-q*deg,x=txt(t,1.8);x.rotation.z=ia-PI/2;put(lv,x,3.7*Math.cos(ia),3.7*Math.sin(ia),5.64)}pt('extender',lv,{zoom:5,n:[-.1,-.2,1],at:[0,-14*S,4*S]})}
pt('box',ex,{zoom:9,n:[.9,.1,-.35],at:[56*S,-14*S,46*S]});
{const c=C(bar,26.6,76,33.35);line(c,[[-5.4,-1.7],[5.4,-1.7],[5.4,1.7],[-5.4,1.7],[-5.4,-1.7]],.2,.1);put(c,txt('F.f',2.1),1.4,0,.12);line(c,[[-4.2,.9],[-2.2,.9],[-3.2,-.9],[-4.2,.9]],.22,.12);dot(C(bar,23.4,75,31.8),0,0,.5,.12);pt('ffmark',c,{zoom:3.4,n:[0,0,1]})}
/* ================= rings ================= */
const irr=G(bar);turn(irr,[[68.2,33],[68.4,43.6],[68.8,44.1],[83.6,44.1],[84,43.7],[84,42]],blk);{const c=G(irr);turn(c,[[68.3,36],[68.3,43.4],[68.5,43.7]],hole)}
const I=L16?[['2.8',19.6],['4',9.6],['5.6',.6],['8',-7],['11',-14.6],['16',-22.4],['C',-31]]:[['2',31],['4',21.4],['5.6',11.8],['8',3.2],['11',-5.2],['16',-14.4],['C',-25.6]];figs(irr,I,81.2,44.15,3.4);dot(C(irr,81.2,52,44.15),0,0,.5,.13);
gear(irr,69.4,73.4,44,45.3,150,blk2,.2);pt('iris',irr,{zoom:5,n:[1,.35,0],at:[44*S,4*S,78*S]});
turn(bar,[[84.2,43],[84.4,44.4],[84.8,44.8],[94.2,44.8],[94.5,44.4],[94.5,43]],blk);
{const c=G(bar);line(C(c,89.4,30,44.8),[[0,-4.4],[0,4.4]],.7,.1);line(C(c,132,30,46.7),[[0,-3.9],[0,3.9]],.7,.1);pt('index',c,{zoom:4.4,n:[1,.6,0],at:[39*S,22.5*S,89.4*S]})}
const zr=G(bar);turn(zr,[[94.7,43.6],[94.9,45.4],[95.3,45.7],[115.2,45.9],[115.4,47.4],[115.7,47.7],[124.6,47.7],[125,47.3],[125.1,46.1],[127.3,46.1],[127.5,44]],blk);
const zf=L16?[['16.5',29.6],['30',52],['50',84],['100',112.5],['240',141]]:[['11.5',30],['20',59],['40',88],['80',115.5],['160',137]];figs(zr,zf,97.6,45.75,3.4);
ribs(zr,[[0,45.7],[999,45.8]],101,109,60,2.9,rub,{d:1,gw:.5,ns:30});
{const t=txt(L16?'1:2.8/16.5-413':'1:2/11.5-288',3);put(C(zr,112.6,-2,45.9),t,0,0,.12);layOn(bar,t);const mk=(a,lev)=>{const q=C(zr,113,a,45.9);if(!lev){q.add(ring(3,2.1,.6,blk));put(q,cyl(2.1,.1,hole),0,0,.03);put(q,ring(1.8,1.4,.14,nik),0,0,.05);pt('zoomhole',q,{zoom:3.6})}else{q.add(cyl(3.2,1.4,sil));put(q,cyl(2.1,4.6,blk2,{top:2.7}),0,0,1.4);const h=G(q,0,0,6);h.add(cyl(2.9,9,blk2,{seg:24}));put(h,cyl(2.9,.6,blk2,{top:2.4}),0,0,9);pt('zoomlever',q,{zoom:4.4,at:[0,0,.45]})}};mk(32,0);mk(56,1)}
pt('zoomring',zr,{zoom:5.5,n:[1,.2,0],at:[46*S,-3*S,103*S]});
turn(bar,[[127.6,44.6],[127.8,46.3],[128.2,46.7],[135.8,46.7],[136.1,46.3],[136.2,45]],blk);
{const c=G(bar),hol=(s,h,r,rim)=>{const g=C(c,s,Math.asin(h/46.7)/deg,46.7);if(rim){g.add(ring(r,r*.72,.3,blk));put(g,cyl(r*.72,.06,hole),0,0,.03);put(g,ring(r*.6,r*.46,.12,nik),0,0,.08)}else put(g,cyl(r,.05,hole),0,0,.02)};hol(132,-10,3.1,1);hol(132,-33.8,1.5);pt('modhole',c,{zoom:4.4,n:[1,-.4,0],at:[45*S,-12*S,132*S]})}
/* ================= focus ring ================= */
const fr=G(bar);turn(fr,[[136.4,45],[136.6,47.4],[136.9,47.6],[153,48.2]],blk);
const hs=l=>l.map(([t,h])=>[t,Math.asin(h/48)/deg]),ft=hs([['ft',31.6],['∞',24],['50',14.8],['30',7],['20',-5],['15',-18.6],['12',-28],['10',-36],['8',-42],['7',-46.4]]),mt=hs([['m',31.6],['∞',24],['20',15.6],['10',8.2],['7',-7],['5',-15],['4',-24.6],['3',-37.6],['2.5',-45]]);
figs(fr,ft.filter(a=>a[0]!='∞'),146.6,47.95,3.5,org);figs(fr,mt.filter(a=>a[0]!='∞'),140.4,47.75,3.5);figs(fr,[['∞',ft[1][1]]],143.6,47.85,4);
gear(fr,153.4,162.8,48.2,49.8,150,blk2,.25);turn(fr,[[153,47],[153,49],[153.4,49.2]],blk2);turn(fr,[[162.8,49.2],[163.2,49],[163.2,47]],blk2);
{const P=[[163,47.2],[163.6,48.5],[186,48.7],[187.4,49.4],[191,52.6],[196,55.2],[202,56.7],[213.4,57.2]],rib=(s,t,[a,b,n,w],end)=>{const r=at(P,s);let x=(t/deg/(360/n))%1;if(x<0)x+=1;x=Math.min(x,1-x)*360/n*deg*r;const hw=w/2,dy=end>0?Math.max(0,s-(b-hw)):Math.max(0,(a+hw)-s);if(end>0?s<a:s>b)return 0;const D=Math.hypot(x,dy)-hw;return 1.5*(1-smooth(-.6,.3,D))-(D<-.3?.6*(1-smooth(.3,.7,Math.abs(D+hw*.45))):0)};
 relief(fr,P,163,213.4,190,28*34,(s,t)=>{let v=0;if(s>=164&&s<=187)v=rib(s,t,[164.6,185.6,28,7],-1);if(s>=191)v=Math.max(v,rib(s,t,[191.2,212,28,7.6],1));if(s>=187.6&&s<=190.4){let u=((t/deg+6.2)/(360/28*3));u-=Math.round(u);v=Math.max(v,.8*(1-smooth(-.3,.15,Math.abs(u)*3*360/28*deg*51-1.4)))}return Math.max(0,v)},rub)}
pt('focus',fr,{zoom:10,n:[1,.25,.05],at:[54*S,-4*S,176*S]});
/* ================= front barrel ================= */
turn(bar,[[213.4,56],[213.5,57],[216,57.2],[217,56.6],[219.4,55.4],[222,54.4],[224.6,54.2],[226,55.4],[228.4,57.6],[229,58.8],[229.4,59.1],[235,59.1]],blk,144);turn(bar,[[235,59],[235.2,59.4],[235.8,59.4],[236,59]],gold,144);turn(bar,[[236,58.4],[236.4,58.2],[237,59],[238.2,57.4],[239,57.4],[249,57.4],[249,56],[264.6,56],[265,55.6],[265,54]],blk,144);
for(const [t,a] of [['ZOOM LENS',-2],['MADE IN JAPAN',50],['HD',-46]]){const x=txt(t,2.9,{color:grn});put(C(bar,232.2,a,59.15),x,0,0,.12);layOn(bar,x)}
dot(C(bar,237.6,90,58.4),0,0,.6,.2);
{const g=50.3,z0=256,Rg=g*2,Hh=Rg-Math.sqrt(Rg*Rg-g*g),q=[[265,54]];for(let i=0;i<=5;i++)q.push([264.2-i*1.1,53.6-(i%2?.5:0)]);q.push([z0+1,53],[z0+.4,g+.8],[z0-.6,g+.2],[z0-8,g-.1]);turn(bar,q,blk2,120);
 const top=z0+Hh>264?264:z0+Hh,gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const fg=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#03060a',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.6}));put(bar,fg,0,0,top-Rg);
 const inn=G(bar),zq=top-Hh-.4;for(let i=0;i<8;i++){const r=g*(1-.08*i),z=zq-i*7;turn(inn,[[z,r],[z-7,r-.4],[z-7,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}
 const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(inn,k.mesh(g2,k.mat('#1c3a2c',{roughness:.12,metalness:.35})),0,0,zq-60-g*.9);turn(inn,[[zq-60,.1],[zq-60,g*.6]],dk,48);pt('front',fg,{zoom:10,n:[.35,.12,1]})}
/* ================= hood ================= */
const hood=G(bar);{const hm=k.mat('#1a1b1d',{roughness:.78,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.9}),h={hw:83,hh:70.6,e:303,cone:[[249,60],[260.6,68.4],[262,70.4],[273,82.6],[284,97],[290,115]]},N=360,e=h.e,s0=249,[cx,ch,cw,cy]=[64.5,66.8,81.4,48.5],nl=Math.hypot(ch-cy,cw-cx),nx=(ch-cy)/nl,ny=(cw-cx)/nl,dd=cx*nx+ch*ny;
 const grow=s=>1-.022*(e-s)/(e-284),sm=(a,b,w)=>{const x=Math.max(0,w-Math.abs(a-b))/w;return Math.min(a,b)-x*x*w*.25};
 const R=(t,s,d=0)=>{const c=Math.abs(Math.cos(t)),q=Math.abs(Math.sin(t)),f=grow(s),bow=.04;let W=(h.hw*f-d)/Math.max(c+.02*q*q,1e-4),Q=(h.hh*f-d)/Math.max(q+bow*c*c,1e-4),Z=(dd*f-d)/(nx*c+ny*q);return sm(sm(W,Q,.1),Z,4)};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[r,s]=f(t);v.push(r*Math.cos(t)*S,r*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();hood.add(k.mesh(g,m))};
 const inv=r=>{const c=h.cone;for(let i=1;i<c.length;i++)if(r<=c[i][1])return c[i-1][0]+(c[i][0]-c[i-1][0])*(r-c[i-1][1])/(c[i][1]-c[i-1][1]);return c.at(-1)[0]},rows=[],n1=22,X=t=>inv(R(t,inv(h.hh)));for(let i=0;i<=n1;i++)rows.push(t=>{const s=s0+(X(t)-s0)*i/n1;return [Math.min(at(h.cone,s),R(t,s)),s]});const r2=[t=>{const s=X(t);return [R(t,s),s]}];for(let i=1;i<=10;i++)r2.push(t=>{const a=X(t),s=a+(e-.8-a)*i/10;return [R(t,s),s]});
 turn(hood,[[238,57.6],[238.2,58.4],[247,60.4],[247.2,60.8],[249,60.6],[249,60]],hm,144);turn(hood,[[249,57.5],[249,60]],hm,144);grid(rows,hm);grid(r2,hm);grid([t=>[R(t,e-.8),e-.8],t=>[R(t,e,.3),e-.2],t=>[R(t,e,.9),e],t=>[R(t,e,1.9),e],t=>[R(t,e,2.4),e-.6]],hm);
 {const q=[],n=44,sb=266;for(let i=0;i<=n;i++){const s=e-.6+(sb-e+.6)*i/n;q.push(t=>[Math.min(R(t,s,2.4),Math.max(63,at(h.cone,s+3)-2.6))+(i%2?.28:0),s])}q.push(()=>[60,264.6],()=>[56.2,264.4]);grid(q,hi)}
 {const g=C(hood,244.4,180,57.4);g.add(rb(11,8.6,6,1.6,hm,.6));const kn=G(g,0,0,6);kn.add(cyl(2.2,1.6,sil));put(kn,knurl(4,7.2,30,blk2,.45),0,0,1.2);put(kn,cyl(4,.6,blk2,{top:3.4}),0,0,8.4);pt('hoodknob',kn,{zoom:4.4,n:[-.4,.3,.6],at:[0,0,.4]})}
 dot(C(hood,241,90,59.1),0,0,.6,.1);pt('hood',hood,{zoom:15,n:[.5,.2,1],at:[80*S,0,291*S]});k.extra('hood',hood,true)}
/* ================= S18D drive unit ================= */
{const dru=k.mat('#1b1c1e',{roughness:.93,metalness:0}),dr2=k.mat('#131416',{roughness:.94,metalness:0}),dz=k.mat('#0c0d0e',{roughness:.8}),drv=G(bar),RF=(u,h,s)=>F(drv,-u,h,s,[-1,0,0],[0,1,0]),FF=(u,h,s)=>F(drv,-u,h,s,[1,0,0],[0,1,0]),TF=(s,u)=>F(drv,-u,43.2,s,[0,0,1],[1,0,0]),BF=(s,u)=>F(drv,-u,-43.2,s,[0,0,-1],[1,0,0]),fr_=(p,w,h,r,z=.1)=>{const q=rr(w/2,h/2,r,4);line(p,q.concat([q[0]]),.22,z)};
 /* case: section seen from behind [u, h]; the hand side gets smaller towards both ends */
 const sec=[[41.5,43.2],[36,33.6],[30,24],[30,8],[30,-8],[30,-24],[36,-33.6],[40.6,-41.4],[43,-43.2],[60,-43.2],[76,-43.2],[86,-43.2],[91,-42.4],[95.4,-40],[98.8,-36],[101.4,-30],[103.4,-23],[104.6,-15],[105,-6],[105,4],[104.6,14],[103.6,23],[101.8,31],[99.4,37],[96.4,41],[92.6,43],[88,43.2],[66,43.2]];
 const body=loft([[51.5,1.4,2.4],[51.9,.6,1.6],[52.6,0,1],[56,0,.2],[70,0,0],[90,0,-.4],[112,0,-.8],[134,0,-.6],[150,0,.4],[160,0,1.6],[165,0,2.6],[167.4,0,3.4],[168,.5,4],[168.4,1.4,5]].map(([s,d,o])=>sec.map(([u,h])=>[-(u>85?u-o*(u-85)/20:u+d*(u<44?1:0)),h-Math.sign(h)*(Math.abs(h)>42?d:0),s])),dru,{crease:30});drv.add(body);
 /* horn behind the hand with the slot for the band */
 drv.add(loft(fine([[98,51.6,100,32,-32],[103,51.4,90,26,-23.4],[108,51.2,81.4,18.6,-21.6],[113,50.9,76.4,12.6,-25],[118,50.6,73.4,8.2,-30.4],[122,50.4,72,5.2,-34],[125,50.3,71.2,3.4,-34.4],[127.4,50.3,70.6,2.2,-25],[129.8,50.6,70,1,-12],[131.6,51.4,69,-.2,-4]].map(([u,a,b,t,o])=>{const e=Math.min(3,(t-o)/4);return [[a+e*.5,o],[a,o+e],[a,(t+o)/2],[a,t-e],[a+e*.5,t],[(a+b)/2,t],[b-4,t-.4],[b-1,t-e*1.4],[b,(t+o)/2],[b-1,o+e*1.4],[b-4,o+.4],[(a+b)/2,o]].map(([s,h])=>[-u,h,s])}),3),dru,{crease:36}));
 {const g=RF(121.6,-12.2,50.35);g.rotation.z=-9*deg;g.rotation.z*=-1;g.rotation.set(0,0,0);const q=F(drv,-121.6,-12.4,50.4,[-1,0,0],[0,1,0]),z=G(q);z.rotation.z=-8.5*deg;put(z,plate(rr(2.2,8.4,2.1),.4,dr2,.1),0,0,-.05);put(z,plate(rr(1.5,7.7,1.4),.1,hole,.02),0,0,.4)}
 /* finger grooves on the lower edge of the grip */
 for(const [u,h,a,b] of [[97.4,-38.4,92,139],[102.2,-28.4,94,139.6],[104.7,-15.6,96,139]])tube(drv,[[a,0],[a+4,.4],[(a+b)/2,.7],[b-4,.4],[b,0]].map(([s,e])=>[-(u+e+.1),h,s]),1,hole);
 /* foot with the front slot for the band */
 drv.add(loft([[163,0,0],[168,0,0],[173,.12,.4],[177.6,.3,1],[180.4,.5,2],[181.4,.66,3]].map(([s,f,e])=>[[88,-41],[94,-39.6],[98.6,-35.4],[101.4,-29],[102.8,-21],[101.8,-14],[98.4,-13.4],[95.8,-20],[92.6,-28],[87.4,-34]].map(([u,h])=>[-(u+(96.8-u)*f*.5),h+(-28-h)*f*.4,s])),dru,{crease:34}));{const g=F(drv,-101.4,-25,174,[0,0,1],[.2,1,0]);put(g,plate(rr(1.7,5,1.5),.2,hole,.04),0,0,.2)}
 pt('drive',body,{zoom:9,n:[-1,.35,-.1],at:[-104*S,8*S,120*S]});
 /* feet on the lens, above and below */
 for(const [c,sc,u0] of [[131.7,132,25],[89,89,24]]){const q=[[9.6,40],[7.2,38.6],[5,33],[4.4,u0],[-4.6,u0],[-5.4,33],[-7.6,38.6],[-10,40],[-10,47],[9.6,47]].map(([s,u])=>[s+c,u]);plan(drv,q,37.6,41.6,dru,.6);plan(drv,q,-41.6,-37.4,dru,.6);const g=F(drv,-34.8,41.6,sc,[0,0,1],[1,0,0]);put(g,cyl(3.2,.1,dz),0,0,-.02);scr(g,0,0,.04,2.6);const b=F(drv,-34.8,-41.6,sc,[0,0,-1],[1,0,0]);scr(b,0,0,.04,2.6)}
 {const g=TF(126.2,46.8);put(g,cyl(3.7,.3,dz),0,0,-.1);scr(g,0,0,.2,2.4)}
 /* ---- top ---- */
 const round=(id,g,r,R)=>{put(g,cyl(R,1.4,dr2,{top:R-.7}),0,0,-.1);g.add(ring(r+.7,r+.1,1.5,hole));const b=G(g);b.add(cyl(r,2.4,btn,{top:r-.5}));pt(id,b,{zoom:3.6});return b};
 round('irisb',TF(150,79.6),4.5,6);round('ret',TF(65.6,79.6),4.5,6);round('vtr2',TF(65.6,62.2),4.5,6);
 for(const [t,u,w] of [['RET',71,9.2],['VTR',53.6,9.2]]){const q=TF(65.6,u);fr_(q,w,4,.8);put(q,txt(t,2.5),0,0,.12)}
 {const q=TF(145.4,70.2);fr_(q,8,7,.9);put(q,txt('A',2.4),-.4,-1.6,.12);put(q,txt('M',2.4),-.4,1.5,.12);line(q,[[-3.8,-1.6],[-2,-1.6]],.25,.12);line(q,[[-3.8,1.5],[-2.2,1.5]],.25,.12)}
 {const g=TF(135.3,69.1);put(g,plate(rr(5,11.6,.5),.3,dz,.05),0,0,-.15);mv.am=G(g);mv.am.add(put(g,rb(9.6,12,10.2,.7,btn,.5),0,0,0));g.remove(mv.am.children[0]);mv.am.clear();put(mv.am,rb(9.6,12,10.2,.7,btn,.5),0,0,0);for(let i=0;i<5;i++)put(mv.am,box(9,.5,.4,dr2),0,-4+i*2,10.1);pt('am',mv.am,{zoom:4})}
 {const g=TF(101,71.8),R=G(g);put(g,plate(rr(29,9.4,1.6),.3,dr2,.08),0,0,-.15);put(g,plate(rr(28.2,8.7,1.2),.1,dz,.03),0,0,.16);const pf=[[-25.8,.2],[-25.8,2.6],[-24.8,4.6],[-21.6,8.4],[-19.6,10],[-15,10.2],[-13.4,9.6],[-9,7],[-4,6],[4,6],[9,7],[13.4,9.6],[15,10.2],[19.6,10],[21.6,8.4],[24.8,4.6],[25.8,2.6],[25.8,.2]],sh=(w,d,e)=>pf.map(([x,z])=>[x*(1-d/45),w,Math.max(.2,z-(z>1?e:0))]).reverse();
  R.add(loft([sh(-6.4,1,1.2),sh(-6,.4,.4),sh(-5.2,0,0),sh(5.2,0,0),sh(6,.4,.4),sh(6.4,1,1.2)],rub,{crease:36}));for(const e of [-1,1])for(let i=0;i<3;i++)put(R,box(.8,10.6,.7,dk),e*(16.2+i*1.5),0,9.9);for(const [t,x] of [['W',-9.6],['T',10]]){const q=txt(t,4);put(R,q,x,0,at(pf,x)+.25);layOn(drv,q)}
  pt('rocker',R,{zoom:5.4,n:[-.25,1,-.25],at:[0,0,.45]});mv.rocker=R}
 {const g=TF(93.6,55.6);put(g,plate(rr(21,4.6,.9),.3,dr2,.06),0,0,-.05);fr_(g,42,9.2,.9,.3);const m=(L16?'HA25x16.5':'HA25x11.5')+'BERD-S18D';fit(g,.32,m,-20,12,1.4,2.6);fit(g,.32,L16?'1:2.8/16.5-413mm':'1:2/11.5-288mm',-20,-2,-1.4,1.7);fit(g,.32,'MADE IN JAPAN',4,18,-1.4,1.5);pt('model',g,{zoom:6,n:[-.3,1,-.1]})}
 /* ---- rear ---- */
 {const q=k.ext(k.shape([[44,-11.6],[56,-11.6],[54.8,-20],[52,-23],[49,-23.8],[44,-23.8]].map(([u,h])=>[u*S,h*S])),1*S,dru,.3*S);put(RF(0,0,51.6),q,0,0,0);put(RF(41,-5.6,51.6),plate(rr(9.6,7.2,.6),.8,dru,.2),0,0,0);
  for(const u of [36,41])scr(RF(u,-9.2,50.8),0,0,0,1.9);scr(RF(42,37,51.4),0,0,0,2.4);scr(RF(47,-30,51.4),0,0,0,2.4);put(RF(45.4,-4,50.7),cyl(.7,.05,hole),0,0,0);
  const z=RF(54,-4.2,51.4);put(z,cyl(6.4,1.2,dr2,{top:6}),0,0,0);mv.speed=G(z,0,0,1.2);mv.speed.add(knurl(5,5,36,blk2,.45));put(mv.speed,cyl(4.6,.5,blk2,{top:4.2}),0,0,5);put(mv.speed,box(.6,3.4,.6,dz),0,-3.4,5.1);const f=G(mv.speed,0,0,5.55);[...'ZOOM'].forEach((c,i)=>{const a=(132-i*28)*deg,t=txt(c,1.5);t.rotation.z=a-PI/2;put(f,t,2.7*Math.cos(a),2.7*Math.sin(a),0)});for(const [c,a] of [['F',222],['S',-42]]){const t=txt(c,1.7);t.rotation.z=(a==222?-60:60)*deg;put(f,t,3*Math.cos(a*deg),3*Math.sin(a*deg),0)}pt('speed',mv.speed,{zoom:3.6})}
 {const v=RF(78.2,5.3,51.5);put(v,cyl(9,1,dru,{top:8.4}),0,0,-.1);v.add(ring(7,6.4,1.4,blk2));const b=G(v,0,0,.6);b.add(cyl(6.2,1.6,btn,{top:5.6}));put(b,ring(3.6,3.3,.12,blk2),0,0,1.6);pt('vtr',b,{zoom:3.8});const l=RF(78.3,18.2,51.5);fr_(l,8.8,4,.8,.1);put(l,txt('VTR',2.6),0,0,.12)}
 /* ---- cable to the camera ---- */
 {const e=RF(50,-17,51.2);put(e,rb(11.6,12.4,8,.8,dru,.4),0,0,-.4);put(e,ring(4.2,3.4,2,blk2),-.9,.4,7.4);const c=G(drv);put(c,new T.Group);tube(c,[[-49,-16.6,44],[-49,-17,34],[-48.4,-19,25],[-47,-26,18],[-46.4,-38,13],[-48,-52,7],[-52,-63,-2]],3.2,rub);
  const pl=F(c,-52,-63,-2,[1,0,0],[0,.63,-.77]);if(new T.Vector3(0,0,1).applyQuaternion(pl.quaternion).y>0)pl.rotateX(PI);put(pl,cyl(3.6,9,rub,{top:4.6}),0,0,-2);put(pl,cyl(6,11,blk2),0,0,7);for(let i=0;i<20;i++){const t=i/20*2*PI,q=box(.8,.8,8,blk2);q.rotation.z=t;put(pl,q,6*Math.cos(t),6*Math.sin(t),12.6)}put(pl,ring(5.2,4.5,4,sil),0,0,18);put(pl,cyl(4.5,.3,dz),0,0,18.2);pt('cable',c,{zoom:9,n:[-.5,-.2,-1],at:[-47*S,-34*S,15*S]})}
 /* ---- underside: cover plate, two knobs, three connectors ---- */
 {const q=[[166.4,44],[166.4,76.6],[60.6,76.6],[52.2,65],[52.2,44]].map(([s,u])=>[(-s)*S,(-u)*S]).reverse(),g=k.ext(k.shape(q),.7*S,dru,.2*S);put(BF(0,0),g,0,0,-.2);
  for(const [s,u] of [[162.6,62.4],[160.4,79.8],[72.2,47],[68.2,79.8]])scr(BF(s,u),0,0,.55-(u>78?.5:0),2.1);
  for(const [t,s,u,w] of [['FOCUS',97.8,54.8,9.4],['EXP',72,55.2,6.4],['ZOOM',85.2,69,9.4]]){const l=BF(s,u);fr_(l,2.6,w,.5,.6);const x=txt(t,1.9);x.rotation.z=PI/2;put(l,x,0,0,.62)}
  for(const [id,s,u,r,l,p] of [['focc',87.2,55,7.3,8.6,12],['expc',62.2,55,7.3,8.6,20],['zoomc',74.8,68,7.3,8.6,12]]){const c=BF(s,u);c.add(hr10(r,l,{pins:p,m:blk2,sil}));pt(id,c,{zoom:4.4,at:[0,0,l*S]})}
  for(const [id,s] of [['fsm',153.5],['zsm',126]]){const c=BF(s,52.4);put(c,cyl(7.2,1.6,dr2),0,0,.2);dot(c,0,9.7,.7,.6);line(c,[[-1.6,7.6],[-1.6,8.6],[1.6,8.6],[1.6,7.6]],.25,.6);const kb=G(c,0,0,1.7);kb.add(cyl(6.9,4.6,blk2,{top:6.5}));const w=G(kb);w.rotation.z=49*deg;put(w,rb(5.2,7,3.6,1,blk2,.4),0,7.4,.3);put(kb,ring(6.2,5.9,.1,dz),0,0,4.6);for(const [t,x,y] of [['S',0,4.2],['M',-4.4,0]]){const q=txt(t,2.4);q.rotation.z=PI/2;put(kb,q,x,y,4.72)}mv[id]=kb;pt(id,kb,{zoom:4.6})}}
 /* ---- front: rubber cap over the switches, list of the switches ---- */
 {const sf=168.45,l=FF(78.5,-8,sf);put(l,plate(rr(6.6,19.6,.9),.2,dr2,.04),0,0,-.1);fr_(l,13.2,39.2,.9,.14);[['IRIS SENS',17.9,0],['8.FUNC SW',15,1],['7.I·A-M CHG',12.6,1],['6.I·COMP ON',10.2,1],['5.C·Z ON',7.9,1],['4.PRE ON',5.6,1],['3.RET>Q·Z',3.2,1],['2.VTR>Q·Z',.8,1],['1.Q·Z ON',-1.6,1],['4.AUX.',-4.7,1],['3.Z.MODE ON',-7.1,1],['2.Q·F ON',-9.5,1],['1.C.COM. ON',-11.9,1],['Z.MODE',-15.6,0],['SEL.SW',-18,0]].forEach(([t,y,a])=>{const q=txt(t,1.5);q.scale.x*=.76;put(l,q,a?-5.7+q.geometry.parameters.width*q.scale.x/S/2:0,y,.14)});
  const g=FF(91.9,-8.7,sf);g.rotation.z+=0;const w=G(g);w.rotation.z=5.2*deg;put(w,plate(rr(4,20,3.9),.5,dr2,.1),0,0,-.3);const c=G(w,0,0,.1);c.add(plate(rr(3.6,19.6,3.5),1.5,rub,.45));k.extra('cap',c,true);pt('capk',c,{zoom:4.4});
  const op=G(w,0,0,.12);op.add(plate(rr(3.4,19.4,3.3),.15,hole,.03));k.extra('cap',op);const wht=k.mat('#e4e6e4',{roughness:.5}),dkk=k.mat('#33383a'),pcb=k.mat('#26292b',{roughness:.7});
  {const t=G(op,0,15.6,.2);t.add(cyl(2.9,.6,pcb));for(let i=0;i<13;i++){const a=(55+i*21)*deg;line(t,[[1.75*Math.cos(a),1.75*Math.sin(a)],[2.7*Math.cos(a),2.7*Math.sin(a)]],.18,.62)}const r=G(t,0,0,.6);r.add(cyl(1.5,.7,wht));put(r,box(2.1,.45,.15,dkk),0,0,.7);put(r,box(.45,2.1,.15,dkk),0,0,.7);pt('ig',t,{zoom:3.2});mv.ig=r}
  {const t=G(op,0,-15.8,.2);t.add(cyl(3.1,.6,pcb));for(let i=0;i<10;i++){const a=(186-36*i)*deg;put(t,txt(String(i),1.1),2.45*Math.cos(a),2.45*Math.sin(a),.66)}const r=G(t,0,0,.6);r.add(cyl(1.5,.4,wht));line(r,[[-1.1,0],[1.1,0]],.4,.46,'#22272a');line(r,[[.2,.7],[1.1,0],[.2,-.7]],.35,.46,'#22272a');mv.zmode=r;pt('zmode',t,{zoom:3.2})}
  for(const [id,n,y,h] of [['sw1',8,5.2,12],['sw2',4,-6.4,7]]){const t=G(op,.4,y,.2);put(t,rb(4,h,.8,.2,k.mat('#1a1c1e'),.08),0,0,0);const st=(h-1.6)/n,y0=-(h-1.6)/2+st/2+.6;mv.dip[id]=[];for(let i=0;i<n;i++){const yy=y0+i*st;put(t,box(2,st*.72,.08,'#050506'),-.7,yy,.82);const q=box(.95,st*.58,.5,'#eceeec');put(t,q,-1.2,yy,.95);mv.dip[id].push(q);put(t,txt(String(i+1),1),1.2,yy,.86)}put(t,txt('ON',.85),-1.1,-h/2+.6,.86);pt(id,t,{zoom:3.4})}}
 /* ---- hand band ---- */
 {const st=G(drv),web=k.mat('#141516',{roughness:.95}),lea=k.mat('#1a1b1d',{roughness:.75});for(const m of [web,lea]){m.side=T.DoubleSide;m.shadowSide=T.BackSide}
  const band=(q,w,th,m)=>{const P=new T.CatmullRomCurve3(q.map(([s,u,y])=>new T.Vector3(-u*S,y*S,s*S)),false,'catmullrom',.4).getPoints(q.length*8),v=[],ix=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=b.clone().sub(a).normalize(),n=new T.Vector3(0,1,0).cross(t).normalize().multiplyScalar(th*S/2),h=new T.Vector3().crossVectors(t,n).normalize().multiplyScalar(w*S/2);if(h.y<0)h.negate();[[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].forEach(([c,d])=>{const r=p.clone().addScaledVector(n,d*(n.x>0?-1:1)).addScaledVector(h,c);v.push(r.x,r.y,r.z)});if(i){const o=(i-1)*5;for(let j=0;j<4;j++)ix.push(o+j,o+j+5,o+j+1,o+j+1,o+j+5,o+j+6)}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();st.add(k.mesh(g,m))};
  const Us=[[55,138],[66,139.6],[80,138.6],[100,136.4],[120,134],[140,131.4],[152,128.8],[162,125],[169,119]],Uo=[[55,0],[62,6],[74,10],[100,11],[130,7],[150,0],[162,-7],[169,-12]],Lo=[[55,-24],[62,-31],[74,-38],[100,-42],[130,-42],[150,-38],[162,-32],[169,-27]],n=60,mm=18,v=[],ix=[],s0=55,s1=169;
  const uP=(s,y)=>at(Us,s)-.007*Math.max(0,-22-y)**2-.008*Math.max(0,y+10)**2;for(const d of [0,3.4])for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n,a=at(Lo,s),b=at(Uo,s);for(let j=0;j<=mm;j++){const y=a+(b-a)*j/mm,e=Math.min(1,Math.min(j,mm-j)/2,Math.min(i,n-i)/1.5);v.push(-(uP(s,y)-1.8+(d-1.7)*(.35+.65*Math.sqrt(e)))*S,y*S,s*S)}}
  const w=mm+1,N0=(n+1)*w;for(let f=0;f<2;f++)for(let i=0;i<n;i++)for(let j=0;j<mm;j++){const a=f*N0+i*w+j,b=a+w;f?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,b,a+1,b+1)}const rim=[];for(let i=0;i<=n;i++)rim.push(i*w);for(let j=1;j<=mm;j++)rim.push(n*w+j);for(let i=n-1;i>=0;i--)rim.push(i*w+mm);for(let j=mm-1;j>0;j--)rim.push(j);rim.forEach((a,i)=>{const b=rim[(i+1)%rim.length];ix.push(a,b,a+N0,a+N0,b,b+N0)});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();st.add(k.mesh(g,lea));
  band([[52,121.6,-12.4],[47.6,122.4,-12.4],[45,126,-12.6],[45,132,-13],[48.4,137.4,-13.4],[56,140.6,-14],[70,141.8,-15],[92,140.4,-16]],14,1.3,web);band([[96,140.2,-16],[120,136.8,-18],[140,134,-20],[156,130,-22],[168,124,-24],[176,116,-25],[181,107,-25.4],[180.6,102.6,-25.4],[175,101.6,-25.2]],13,1.3,web);
  const Bk=F(st,-140.6,-16,96,[.1,0,1],[0,1,0]);if(new T.Vector3(0,0,1).applyQuaternion(Bk.quaternion).x>0)Bk.rotateY(PI);put(Bk,frame(20,20,3.4,3,2,blk2),0,0,.4);put(Bk,box(2.6,17,3,blk2),0,0,1);
  pt('strap',st,{zoom:9,n:[-1,.1,.1],at:[-136*S,-16*S,110*S]});k.extra('strap',st,true)}
}
/* ================= movement ================= */
{const zs=90*deg,fs=144.5*deg,is=(I[0][1]-I.at(-1)[1])*deg,bt={};for(const id of ['ret','irisb','vtr','vtr2']){const o=k.parts[id][0].obj;bt[id]=[o,o.position.clone(),new T.Vector3(0,0,1).applyQuaternion(o.quaternion)]}const f1=HA25.sw1,f2=HA25.sw2;
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=-(x.zoom??0)*zs;fr.rotation.z=(1-(x.foc??1))*fs;irr.rotation.z=(1-(x.iris??1))*is;mr.rotation.z=(x.mac||0)*40*deg;lv.rotation.z=((x.ext??0)?-13:-116)*deg;
  mv.am.position.y=(x.am=='M'?5.4:-4.4)*S;for(const q of ['fsm','zsm'])mv[q].rotation.z=x[q]=='M'?-PI/2:0;mv.speed.rotation.z=-((x.spd??4)-4)*38*deg;mv.ig.rotation.z=.3;mv.zmode.rotation.z=(186-36*(x.zm??4))*deg;
  mv.dip.sw1.forEach((w,i)=>w.position.x=(+(x['a'+(i+1)]??f1[i])?-1.2:-.2)*S);mv.dip.sw2.forEach((w,i)=>w.position.x=(+(x['b'+(i+1)]??f2[i])?-1.2:-.2)*S);
  for(const id in bt){const [o,p,n]=bt[id];o.position.copy(p).addScaledVector(n,x.press==id?-.8*S:0)}mv.rocker.rotation.y=x.rk=='T'?.08:x.rk=='W'?-.08:0});k.screens.at(-1)({})}
H.facing({irisb:[-.3,1,-.3],ret:[-.3,1,-.3],vtr2:[-.3,1,-.3],am:[-.3,1,-.35],rocker:[-.3,1,-.35],fsm:[-.3,-1,.1],zsm:[-.3,-1,.1],expc:[-.3,-1,-.2],zoomc:[-.3,-1,-.1],focc:[-.3,-1,.1],hoodknob:[-.8,.5,.4],mount:[-.25,.1,-1],pin:[-.2,.2,-1],speed:[-.1,.2,-1]});
};
window.HA25={sw1:[1,0,0,1,1,0,0,0],sw2:[1,1,0,0]};
