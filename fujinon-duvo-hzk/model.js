/* Fujinon Duvo HZK24-300mm and HZK14-100mm: 3D model. Sizes in mm, measured in the outline drawings of the manual (BB00058108-301, p. 101 and 102). 1 unit = 20 mm (S = 0.05).
   Building blocks: ../fujinon-shared/lens3d.js. Drive unit: ../fujinon-shared/drive.js (both lenses have the same one; on the HZK14 it sits 8.1 mm further back). */
window.DUVO_BUILD=(k,model='hzk24')=>{
const H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,plate,txt,line,dot,F,loft,rr,at,tube,scr,C,turn,relief,gear,smooth,slab,knurl,ribs,hr10,fit,figs}=H,X=model=='hzk14';
/* everything that differs between the two lenses */
const V=X?{L:266.9,tail:-12.7,rt:26.8,mac:[21,31],gro:[8.6,19.5],lev:26.8,box:34.7,iris:[75,79,84],bd:91.5,zs:95,pads:[95.4,102],zg:[109.5,114],hole:117.5,holes:[[117.5,-35],[117.5,-59]],b2:122.4,fs:134.8,fg:139.5,r1:[140.6,160.2],gap:[161.5,167],r2:[168.4,182.2],gear:[183.7,190,48.6,50],
   prof:[[139.5,34.2],[141,35.6],[158,35.8],[162,37],[166,38.8],[170,41.4],[174,44],[179,46.6],[183.7,47.8]],barrel:[[190.2,48.4],[190.8,49.8],[191.4,50.2],[234,50.2],[236.5,50.6],[239,51.6],[241.5,53.4],[246.6,57.6],[247.2,59],[256.5,63],[257.2,63]],col:259.4,hk:254.9,hood:296.5,hw:82.95,hh:70.45,foot:[228,240,-47.8],off:-8.1,
   zf:[['14',30],['24',53],['35',70.5],['50',90],['75',107],['100',120]],ft:[['ft',42],['∞',30],['15',20],['6',1.7],['4',-17],['3',-40.5],['2.5',-62.5],['2',-110]],m:[['m',42],['5',21],['2',3.4],['1.5',-6],['1',-32],['0.8',-56],['0.6',-114.5]],zl:['14','100'],fl:['∞','0.6'],nm:'14-100',plate:['HZK14-100mm','T2.9/14-100mm'],nz:36,g:[42,253,1.15]}
 :{L:270.5,tail:-9.1,rt:27,mac:[29,39.5],gro:[8.6,28],lev:34.8,box:42.7,iris:[83,87,91.5],bd:99.6,zs:103.6,pads:[103.9,110.2],zg:[117.7,121.8],hole:114,holes:[[126.5,-38],[126.5,-67]],b2:130.3,fs:143.7,fg:147.5,r1:[149,170.5],gap:[171.4,176.6],r2:[177.5,202],gear:[203.3,210.3,57.4,59],
   prof:[[147.5,34.6],[149,35.5],[166,35.6],[170,36.8],[174,38.8],[177,41],[180,43.6],[185,49],[190,53],[195,55.8],[200,57],[203.3,57.2]],barrel:[[210.4,57],[211,58.2],[211.6,58.6],[253.5,58.6],[253.9,59.2],[262.4,63],[263.8,63]],col:265.4,hk:260.4,hood:313.5,hw:83.7,hh:70.85,foot:[241.5,253.5,-56.7],off:0,
   zf:[['24',30],['35',41.7],['50',54.4],['75',71],['100',81],['135',92.5],['200',106],['300',120]],ft:[['ft',42],['∞',30],['50',21.7],['20',8.5],['10',-15.5],['7',-38.5],['6',-53],['5',-71],['4.5',-89]],m:[['m',42],['15',21.7],['7',11],['5',3.4],['3',-16],['2',-43],['1.8',-53],['1.5',-74],['1.2',-114.5]],zl:['24','300'],fl:['∞','1.2'],nm:'24-300',plate:['HZK24-300mm','T2.9/24-300mm'],nz:40,g:[47.4,251,1.9]};
const blk=k.mat('#1a1b1d',{roughness:.52,metalness:.25}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),rub=k.mat('#1c1d1f',{roughness:.82}),btn=k.mat('#1f2123',{roughness:.6}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),grn=k.mat('#138a35',{roughness:.45}),hole=k.mat('#030303',{roughness:1}),gld=k.mat('#c9a44c',{metalness:.85,roughness:.3});
const cam=G(k.scene,0,-2,-(V.L/2+8)),pt=(id,ob,x)=>k.part(id,ob,x),bar=G(cam);
/* ================= mount and rear barrel ================= */
const R=33.8,b0=V.box;
turn(bar,[[V.tail,20],[V.tail,V.rt-.8],[V.tail+.8,V.rt],[1.2,V.rt]],blk2);turn(bar,[[V.tail+5,0],[V.tail+5,18.6],[V.tail+3.4,19.4],[V.tail,20]],dk);
{const g=new T.SphereGeometry(30*S,40,16,0,2*PI,0,Math.asin(18.4/30));g.rotateX(-PI/2);put(bar,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,V.tail+4.2+23.7)}
const flan=G(bar);turn(flan,[[0,V.rt-.2],[0,30.2],[.4,30.6],[2,30.6],[2,33.2]],sil);turn(flan,[[2,30],[2,33.1],[2.5,33.6],[4.6,33.6],[4.9,33.2],[4.9,30]],blk);
for(let q=0;q<4;q++){const a=45+90*q;turn(flan,[[-.05,30],[-.05,33],[.3,33.4],[2,33.4],[2.05,30]],sil,24,(a-21)*deg,(a+21)*deg);put(C(flan,-.1,a,32.6),box(.1,.1,.1,sil));
 const n=F(flan,-32.4*Math.cos((180-a)*deg)*1,32.4*Math.sin((180-a)*deg),-.12,[-1,0,0],[0,1,0]);put(n,cyl(2,.12,hole),0,0,-.02);
 for(const e of [-15,15]){const t=(a+e)*deg,f=F(flan,28.6*Math.cos(t),28.6*Math.sin(t),-.1,[-1,0,0],[0,1,0]);f.add(cyl(2.4,.25,nik));put(f,cyl(1.35,.05,hole,{seg:6}),0,0,.25)}}
pt('mount',flan,{zoom:6,n:[.35,.1,-1],at:[1.3,1,0]});
/* contacts at the top of the mount */
{const c=G(flan);turn(c,[[-.35,28.2],[-.35,32],[0,32]],k.mat('#1d2022',{roughness:.7}),30,68*deg,112*deg);for(const u of [-4.2,-1.6,1.6,4.2]){const f=F(c,-u,Math.sqrt(29.9*29.9-u*u),-.4,[-1,0,0],[0,1,0]);f.add(cyl(1.05,.35,gld))}for(const u of [-8.6,8.6])scr(F(c,-u,28.6,-.4,[-1,0,0],[0,1,0]),0,0,0,1.7);pt('contacts',c,{zoom:4,n:[-.1,.3,-1],at:[0,29.9*S,0]})}
turn(bar,[[4.8,30],[4.8,33.2],[5.3,R],[8.3,R],[8.4,33.1]],blk);turn(bar,[[8.35,32.6],[8.4,33.45],[9.1,33.45],[9.2,32.6]],grn);turn(bar,[[9.1,33.1],[9.2,R],[V.gro[1],R],[V.gro[1]+.1,33],[V.mac[0]-.1,33]],blk);
/* macro ring: finger knurl below, lever at the scale side, word and arrow on top */
const mr=G(bar),[m0,m1]=V.mac;turn(mr,[[m0,32.5],[m0,33.4],[m0+.4,R],[m1-.4,R],[m1,33.4],[m1,32.5]],blk);
for(let a=-64;a<=-30;a+=1.9)put(C(mr,(m0+m1)/2+.2,a,R),rb(.75,m1-m0-1.2,.8,.2,blk2,.1),0,0,-.2);
/* F.f ring: seen through the slot in the macro ring, from the top to the drive side */
const fr0=(V.lev-3.1),fr1=(V.lev+3.9),ff=G(bar);turn(ff,[[fr0,33.7],[fr0,34.15],[fr1,34.15],[fr1,33.7]],hole,40,84*deg,172*deg);turn(ff,[[fr0+.5,34.1],[fr0+.5,34.3],[fr1-.5,34.3],[fr1-.5,34.1]],blk2,40,86*deg,171*deg);
for(const [s,m] of [[V.lev+2.2,1],[V.lev+.3,0]]){const c=C(ff,s,90,34.3);dot(c,0,0,.75,.08);dot(c,0,0,.4,.1,'#101112')}
pt('ffring',ff,{zoom:4.6,n:[-.2,1,-.35],at:[-8*S,34*S,V.lev*S]});
{const c=C(bar,V.lev,152,33.6);c.add(cyl(1.7,3,sil));const kn=G(c,0,0,1.6);kn.add(cyl(3.5,7.4,blk2));put(kn,cyl(3.5,.7,blk2,{top:2.9}),0,0,7.4);for(let i=0;i<26;i++){const a=i/26*2*PI,b=box(.4,.4,6,blk2);b.rotation.z=a;put(kn,b,3.5*Math.cos(a),3.5*Math.sin(a),3.6)}pt('fflock',kn,{zoom:4})}
{const w=C(mr,m0+1.5,68,R+.05);put(w,txt('MACRO',2),0,0,.12);const a=C(mr,m0+1.6,99,R+.05);line(a,[[-9,0],[5.6,0]],.5,.1);line(a,[[4.2,1],[6.8,0],[4.2,-1],[4.2,1]],.4,.11)}
{const l=C(mr,V.lev,30,33.6);l.add(cyl(3.4,3,blk2,{top:2.7}));put(l,cyl(2.4,7,sil),0,0,2);const b=G(l,0,0,9);b.add(cyl(4.3,3.6,btn));put(b,cyl(4.3,.7,btn,{top:3.7}),0,0,3.6);[...'MACRO'].forEach((c,i)=>{const a=(-150+i*30)*deg,t=txt(c,1.25);t.rotation.z=a+PI/2;put(b,t,2.7*Math.cos(a),2.7*Math.sin(a),4.36)});pt('macrolever',l,{zoom:4.4,at:[0,0,.6]})}
pt('macroring',mr,{zoom:5,n:[.9,.1,-.35],at:[R*S,-4*S,(m0+m1)/2*S]});
/* ================= extender box ================= */
const ex=G(bar),b1=b0+39.7,ebm=k.mat('#1c1d1f',{roughness:.7,metalness:.15});turn(ex,[[m1,33],[m1+.1,R],[b0+.6,R],[b0+.8,33.4]],blk);
dot(C(ex,b0-1.6,14,R),0,0,.8,.08,'#060607');dot(C(ex,b0-1.6,104.5,R),0,0,.9,.08,'#060607');
{/* rounded barrel part, cut away on the drive side to make room for the drive unit */
 const cut=[[b0,33.8],[b0+10.8,33.6],[b0+12.6,28],[b0+16,22.4],[b0+20.4,19.6],[b1,18.8]],n=64,cir=(s,d=0)=>{const c=at(cut,s)-d,q=[];for(let i=0;i<n;i++){const a=i/n*2*PI;q.push([-Math.min((R+.15-d)*Math.cos(a),c),(R+.15-d)*Math.sin(a),s])}return q};
 ex.add(loft([cir(b0,.7),cir(b0+.7),cir(b0+6),cir(b0+10.6),cir(b0+11.6),cir(b0+12.6),cir(b0+14.2),cir(b0+16),cir(b0+18),cir(b0+20.4),cir(b1-.8),cir(b1,.7)],ebm,{crease:26}));
 const O=[[-15,30.6],[-37.6,24.2],[-44,22.4],[-50,19],[-54,15.8],[-57.4,11.6],[-60.4,6.6],[-62.6,.6],[-63.8,-6],[-64,-12],[-64,-33],[-64,-46],[-62.6,-51],[-59.6,-55.4],[-55.6,-58.8],[-44.6,-66.6],[-40.6,-68.8],[-36,-70],[-2,-70],[3,-69],[7,-66],[9,-61.4],[9.8,-56],[10.6,-45],[14,-30],[0,-20]];
 const up=O.map(([u,h])=>[u,h]);slab(ex,up,[[b0,1.2],[b0+1.2,0],[b1-1.2,0],[b1,1.2]],ebm,{crease:28});
 /* flat top that runs into the barrel */
 slab(ex,[[-34,24],[-15,30.4],[-6,33.9],[0,34.1],[6,33.4],[6,10],[-34,10]],[[b0,1],[b0+1,0],[b1-1,0],[b1,1]],ebm);
 /* seam of the lower cover */
 const q=[[-64.1,-33.6],[-56.6,-33.6],[-53,-35],[-40,-45],[-37,-46.2],[-18,-46.2]];tube(ex,q.map(([u,h])=>[-u,h,b0-.02]),.28,hole);tube(ex,[[64.05,-33.6,b0+.8],[64.05,-33.6,b1-.8]],.3,hole);
 /* plate with rounded corners on the scale side, screws */
 {const f=F(ex,60.4,14,(b0+b1)/2,[0,0,-1],[0,1,0]);/* follows the bulge of the case */const sd=[[4,61.6],[7,60.2],[11.6,57.4],[15.8,54],[19,50],[22.4,44],[24.2,37.6],[30.4,16]],cen=(b0+b1)/2;
  const lin=(w,ha,hb,off)=>{const p=[];for(const [h,u] of sd)if(h>=ha&&h<=hb)p.push([u+off,h]);return p},nr=2,pts=[];for(const [h,u] of [[4.6,61.4],...sd.slice(1,7),[29.6,19]])pts.push([u,h]);
  const v=[];pts.forEach(([u,h],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;v.push([u+nx*.25,h+ny*.25,i])});
  const N=v.length-1,w=17.6,edge=e=>v.map(([u,h,i])=>[u,h,cen+e*(w-(i==0||i==N?2.6:0))]);tube(ex,[...edge(1),...edge(-1).reverse()],.24,hole,true);
  scr(F(ex,61,5.4,cen,[0,0,-1],[-.45,.9,0]),0,0,.1,1.5);scr(F(ex,22.4,28.9,cen,[0,0,-1],[-.96,.27,0]),0,0,.1,1.5)}
 for(const s of [b0+9.6,b0+34.6])scr(F(ex,0,34,s,[-1,0,0],[0,0,1]),0,0,.15,2);
 /* rear face: screws, plate, names of the two positions */
 const rf=F(ex,0,0,b0,[-1,0,0],[0,1,0]);for(const [u,h] of X?[[-39,7],[-58,-26.4],[-57,-37]]:[[-39,7],[-58,-26.4],[-57,-37]])scr(rf,u,h,.05,1.6);
 const pl=[[-31.6,-15],[-31.6,-43],[-33.4,-45.4],[-38,-45.4],[-40.4,-44.2],[-60,-30.6],[-62,-27],[-62.4,-20],[-62.4,-6],[-61.4,0],[-59,5],[-55.6,8.8],[-51,11],[-38.4,11],[-35.4,9.4],[-34.6,6],[-34.4,0],[-33.4,-8]];if(X)tube(ex,pl.map(([u,h])=>[-u,h,b0-.02]),.2,hole,true);
 put(rf,txt('x1',2.6),-50.6,-24,.1);put(rf,txt('x1.5',2.6),-39.4,-39.2,.1);line(rf,[[-49.8,-27.6],[-49.4,-30.6],[-47.8,-33.4],[-45,-36.2]],.35,.08);line(rf,[[-50.6,-28.8],[-49.8,-26.8],[-49,-28.8]],.35,.08);line(rf,[[-46.4,-36.4],[-43.8,-37],[-45,-34.8]],.35,.08);
 pt('box',ex,{zoom:9,n:[.8,.1,-.55],at:[62*S,-30*S,(b0+b1)/2*S]});
 /* motor cover behind the box */
 slab(bar,[[-17.4,-26],[-17,-39],[-14.4,-45],[-8.4,-49.4],[0,-50],[3.4,-49.4],[13,-44.4],[20,-38.4],[26,-30],[27,-22],[0,-18]],[[b0-24,2.4],[b0-21.6,0],[b0+.4,0]],ebm,{crease:34});
 /* extender lever */
 const pv=F(bar,24.3,-31.6,b0-3,[-1,0,0],[0,1,0]);put(pv,cyl(6.1,8.6,blk2),0,0,-5.4);put(pv,ring(6.1,5.2,.5,blk),0,0,3.2);put(pv,cyl(5.2,.3,blk2),0,0,3.1);const lv=G(pv,0,0,-1.2);lv.add(loft([[0,0],[4.4,0],[5,.7]].map(([z,e])=>[[-4.6+e,0],[-3.6+e,-7],[-3.4+e,-11.4],[3.4-e,-11.4],[4.2-e,-7],[5.4-e,0]].map(([x,y])=>[x,y,z])),blk2,{crease:34}));
 const gp=[];for(let i=0;i<=12;i++){const y=-10.6-i*.92,w=i==12?3:4+(i%2?.35:0);gp.push([w,y])}const gq=[...gp.map(([w,y])=>[w,y]),...gp.slice().reverse().map(([w,y])=>[-w,y])];const gg=k.ext(k.shape(gq.map(([x,y])=>[x*S,y*S]).reverse()),6.4*S,btn,.6*S);put(lv,gg,0,0,-.9);
 lv.userData.x1=-114*deg+0;pt('extender',lv,{zoom:5,n:[-.1,-.2,1],at:[0,-16*S,3*S]});bar.userData.lv=lv;
 /* connector for the cable, at the front of the box */
 const cf=F(bar,-1,-58,b1,[1,0,0],[0,1,0]);put(cf,rb(16,16,1,1.4,blk2,.2),0,0,0);put(cf,hr10(6.2,5.3,{pins:12,m:blk2,sil}),0,0,1);pt('lensconn',cf,{zoom:4.6,at:[0,0,.25]});
}
/* ================= rings ================= */
const rS=33.5,irr=G(bar),[i0,i1,i2]=V.iris;turn(irr,[[i0,32.6],[i0,33.2],[i0+.3,rS],[i1,rS],[i1,32.8]],blk);gear(irr,i1,i2,33,34.7,170,blk2,.12);
const iA=figs(irr,[['T',41],['2.9',30],['4',20.8],['5.6',12],['8',3.4],['11',-5.1],['16',-14.3],['22',-23.3],['C',-35.2]],i0+2.1,rS,2.5);pt('iris',irr,{zoom:5,n:[1,.35,0],at:[33*S,4*S,(i0+i2)/2*S]});
/* fixed band with the index line */
turn(bar,[[i2,32.6],[i2+.1,33.6],[V.bd,33.6],[V.bd+.1,32.8]],blk);{const c=G(bar);line(C(c,(i2+V.bd)/2,30,33.6),[[0,-(V.bd-i2)/2+.4],[0,(V.bd-i2)/2-.4]],.45,.1);line(C(c,(V.zg[1]+V.b2)/2,30,33.6),[[0,-(V.b2-V.zg[1])/2+.4],[0,(V.b2-V.zg[1])/2-.4]],.45,.1);pt('index',c,{zoom:4.4,n:[1,.6,0],at:[29.2*S,17*S,(i2+V.bd)/2*S]})}
/* zoom */
const zr=G(bar),[p0,p1]=V.pads;turn(zr,[[V.bd+.1,32.8],[V.bd+.2,33.4],[V.zs,33.4]],blk);const zA=figs(zr,V.zf,(V.bd+V.zs)/2+.1,33.4,2.9);
turn(zr,[[V.zs,33.4],[V.zs+.1,33],[p1+.7,33],[p1+.8,33.6],[V.zg[0]-.1,33.6],[V.zg[0],33]],blk);
ribs(zr,[[0,33.05],[999,33.05]],p0,p1,V.nz,2.5,rub,{d:.75,gw:.5,ns:26});gear(zr,V.zg[0],V.zg[1],33.8,35.8,117,blk2,.12);
{const c=C(zr,V.hole,X?3:24,33.6);if(!X){put(c,ring(3,2.1,.25,blk),0,0,0);put(c,cyl(2.1,.1,hole),0,0,.02);put(c,ring(1.7,1.3,.12,nik),0,0,.05)}else{const c2=C(zr,V.hole-V.hole+106,24,33.6);put(c2,ring(3,2.1,.25,blk),0,0,0);put(c2,cyl(2.1,.1,hole),0,0,.02)}
 const s=X?106:114,v=C(zr,s,54,33.6);v.add(cyl(3.4,1.4,blk2));put(v,cyl(2.7,4,blk2,{top:2.4}),0,0,1.4);const h=G(v,0,0,4.6);h.add(cyl(3.5,8.4,btn));put(h,cyl(3.5,1,btn,{top:2.5}),0,0,8.4);pt('zoomlever',v,{zoom:4.4,at:[0,0,.6]})}
pt('zoomring',zr,{zoom:5.5,n:[1,.2,0],at:[33.6*S,-3*S,(p0+p1)/2*S]});
/* fixed band in front of the zoom ring, with holes for a motor module */
turn(bar,[[V.zg[1],32.8],[V.zg[1]+.1,33.6],[V.b2-.1,33.6],[V.b2,33]],blk);{const c=G(bar);for(const [s,a] of V.holes){const g=C(c,s,a,33.6);g.add(ring(2,1.45,.15,blk));put(g,cyl(1.45,.06,hole),0,0,.03)}if(X){const q=C(c,117.5,0,33.6);put(q,ring(3.1,2.4,.2,blk),0,0,0);put(q,cyl(2.4,.06,hole),0,0,.03)}pt('modhole',c,{zoom:4,n:[1,-.4,0],at:[33.6*Math.cos(V.holes[0][1]*deg)*S,33.6*Math.sin(V.holes[0][1]*deg)*S,V.holes[0][0]*S]})}
/* focus */
const fr=G(bar);turn(fr,[[V.b2,33],[V.b2+.1,33.8],[V.fs,34.5],[V.fs+.1,33.6]],blk);figs(fr,V.ft,V.fs-4.4,34.25,2.8);figs(fr,V.m,V.b2+3.6,34,2.8);const fA=Object.fromEntries(V.m);fA['∞']=30;
gear(fr,V.fs,V.fg,33.8,35.8,117,blk2,.12);
{const P=V.prof,n1=X?34:34;/* rubber grip: two rows of ribs with a row of short bridges between */
 const L=[V.r1,V.r2],N=36,h=(s,t)=>{const r=at(P,s);let x=(t/(2*PI)*N)%1;if(x<0)x+=1;const xx=Math.min(x,1-x)*2*PI*r/N,W=j=>j?Math.min(5,2*PI*r/N*.66):4.7;let v=0;L.forEach(([a,b],j)=>{const w=W(j),y=Math.max(0,Math.abs(s-(a+b)/2)-((b-a)/2-w/2)),D=Math.hypot(xx,y)-w/2;if(D<.6)v=.95*(1-smooth(-.35,.35,D))-(D<-.2?.5*(1-smooth(.35,.75,Math.abs(D+1.35))):0)});
  const y=Math.abs(s-(V.gap[0]+V.gap[1])/2),D=Math.max(xx-1.5,y-(V.gap[1]-V.gap[0])/2);if(D<.4)v=Math.max(v,.7*(1-smooth(-.3,.3,D)));return v};
 relief(fr,P,P[0][0],P.at(-1)[0],150,N*24,h,rub)}
gear(fr,V.gear[0],V.gear[1],V.gear[2],V.gear[3],X?122:144,blk2,.2);
pt('focus',fr,{zoom:10,n:[1,.25,.05],at:[40*S,-4*S,(V.r1[1])*S]});
/* ================= front barrel ================= */
turn(bar,V.barrel,blk,144);{const s=V.barrel.at(-1)[0];turn(bar,[[s,63],[s+.3,61.8],[V.col-1.5,61.8],[V.col-1.3,57.4],[V.L-.6,57.4],[V.L,56.8],[V.L,55.6]],blk,144)}
/* name on the barrel, scale side */
{const s=X?216:236,q=F(bar,(X?50.25:58.65)*Math.cos(3*deg),-(X?50.25:58.65)*Math.sin(3*deg),s,[0,0,-1],[Math.sin(3*deg),Math.cos(3*deg),0]);put(q,txt(V.nm,4.2),0,2.8,.35);put(q,txt('Duvo',3.6,{color:'#d3bd6b'}),0,-4.4,.35);const o=C(bar,X?232.6:251.6,102,X?50.3:58.7),r=txt(V.nm+'mm T'+(X?'2.9-3.9':'2.9-4.2'),2.4);r.scale.x*=1.1;put(o,r,0,0,.6);H.layOn(bar,r)}
/* inside of the front, and the glass */
{const [g,z0,cv]=V.g,Rg=g*cv*1.25,Hh=Rg-Math.sqrt(Rg*Rg-g*g),e=V.L;const q=[[e,55.6]];for(let i=0;i<=4;i++)q.push([e-.8-i*1.1,i%2?55.2:55.6]);q.push([e-6,54.6],[e-6.2,51.8],[z0+1.5,49],[z0+.4,g+1],[z0-Hh*.12,g]);turn(bar,q,blk2,120);
 const gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const front=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#030208',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.6}));put(bar,front,0,0,z0-Rg+Hh*.88);
 const inn=G(bar),zq=z0-Hh*.12;for(let i=0;i<8;i++){const r=g*(1-.08*i),q=zq-i*6;turn(inn,[[q,r],[q-6,r-.4],[q-6,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}
 const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(inn,k.mesh(g2,k.mat('#1b2a3a',{roughness:.12,metalness:.35})),0,0,zq-52-g*.9);turn(inn,[[zq-48,g*.42],[zq-52,g*.42]],dk,48);turn(inn,[[zq-52,.1],[zq-52,g*.6]],dk,48);
 pt('front',front,{zoom:10,n:[.35,.12,1]})}
/* ================= hood ================= */
const hood=G(bar);{const hm=k.mat('#1a1b1d',{roughness:.8,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.9}),N=288,s0=V.col-2.4,e=V.hood,d=V.L-270.5+(X?0:0),z=s=>s+d;
 const Hw=X?[[s0,61.8],[z(265.6),67],[z(266.4),68],[z(268),68.4],[z(273.6),79.4],[z(275.6),81.4],[z(278),81.9],[e,V.hw]]:[[s0,61.8],[z(267),66.4],[z(268.7),68],[z(271),69.6],[z(278),79.6],[z(280.6),81.4],[z(284),82],[e,V.hw]],Hh=[[s0,61.8],[z(267),66.4],[z(268.7),68],[z(273),68.8],[z(280),69.4],[e,V.hh]],rc=s=>61.8+(19-61.8)*Math.pow(smooth(z(267),z(279),s),.7);
 const bx=(t,s,d=0)=>{const f=smooth(z(268),z(279),s),W=at(Hw,s)-d,Q=at(Hh,s)-d,r=Math.max(4,Math.min(rc(s)+(s<z(269)?8:0),Q,W)-d*.5),c=Math.abs(Math.cos(t)),q=Math.abs(Math.sin(t));let R=Math.min(W/Math.max(c,1e-6),Q/Math.max(q,1e-6));const x=R*c,y=R*q,a=W-r,b=Q-r;if(x>a&&y>b){const m=a*c+b*q;R=m+Math.sqrt(Math.max(0,m*m-(a*a+b*b-r*r)))}return R};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[R,s]=f(t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);hood.add(o);return o};
 turn(hood,[[s0,58],[s0,61.2],[s0+.6,61.8]],hm,144);const rows=[];for(let i=0;i<=44;i++){const s=s0+.6+(e-1-s0-.6)*Math.pow(i/44,1.3);rows.push(t=>[bx(t,s),s])}grid(rows,hm);
 grid([t=>[bx(t,e-1),e-1],t=>[bx(t,e,.3),e-.3],t=>[bx(t,e,.9),e],t=>[bx(t,e,2),e],t=>[bx(t,e,2.6),e-.6]],hm);
 {const q=[],n=40,sb=z(279);for(let i=0;i<=n;i++){const s=e-.6+(sb-e+.6)*i/n;q.push(t=>[bx(t,s,2.6)+(i%2?.3:0),s])}grid(q,hi);grid([q[n],t=>[Math.max(66,Math.min(68,bx(t,sb,8))),sb-2],t=>[63.6,z(272)],t=>[58,V.L-1]],hi)}
 put(C(hood,s0+2.6,30,61.9),box(.5,3.4,.12,ink),0,0,.04);put(C(bar,V.barrel.at(-1)[0]-3,30,62.2),box(.5,3,.12,ink),0,0,.02);
 /* lug with the knob, on the drive unit side */
 const g=C(hood,V.hk,180,60);g.add(rb(12,9,4.6,2.4,hm,.6));const kn=G(g,0,0,4.6);kn.add(cyl(2,3,sil));put(kn,knurl(3.9,7.4,30,blk2,.45),0,0,2.6);put(kn,cyl(3.9,.8,blk2,{top:3.1}),0,0,10);
 pt('hood',hood,{zoom:15,n:[.5,.2,1],at:[79*S,0,(e-12)*S]});pt('hoodknob',kn,{zoom:4.4,n:[-.4,.3,.6],at:[0,0,.5]});k.extra('hood',hood,true)}
/* ================= support frame under the front ================= */
{const [s0,s1,h]=V.foot,g=G(bar),y=h+4;slab(g,[[-16,y],[-16,h-4],[-15.4,h-4.8],[-8,h-6.4],[-6.2,h-7.6],[-5.9,h-9],[-5.9,-71.2],[-5.5,-71.6],[5.5,-71.6],[5.9,-71.2],[5.9,h-9],[6.2,h-7.6],[8,h-6.4],[15.4,h-4.8],[16,h-4],[16,y]],[[s0,.5],[s0+.5,0],[s1-.5,0],[s1,.5]],blk2,{crease:30});
 for(const u of [-11.4,11.4]){const f=F(g,-u,h-5.9,(s0+s1)/2,[1,0,0],[0,Math.sign(-u)*0,1]);if(new T.Vector3(0,0,1).applyQuaternion(f.quaternion).y>0)f.rotateX(PI);f.add(cyl(2.6,1.5,nik));put(f,cyl(1.4,.05,hole,{seg:6}),0,0,1.5)}
 const f=F(g,0,-71.6,(s0+s1)/2,[1,0,0],[0,0,1]);if(new T.Vector3(0,0,1).applyQuaternion(f.quaternion).y>0)f.rotateX(PI);f.add(ring(3.4,2.6,.15,blk));f.add(cyl(2.6,.08,hole));pt('support',g,{zoom:5,n:[.6,-.6,.5],at:[0,(h-8)*S,s1*S]})}
/* ================= drive unit ================= */
const du=G(bar,0,0,V.off),D=FUJI_DRIVE(k,H,du,{name:V.plate,pt,volt:'10-17V'}),mv=D.mv;
/* ================= movement: rings, switches and buttons follow the practice page ================= */
{const zs=(zA[V.zl[1]]-zA[V.zl[0]])*deg,fs=(fA['∞']-fA[V.fl[1]])*deg,is=(iA['2.9']-iA.C)*deg,lv=bar.userData.lv,bt={};
 for(const id of ['ret','irisb','vtr','qz'])if(k.parts[id]){const o=k.parts[id][0].obj;bt[id]=[o,o.position.clone(),new T.Vector3(0,0,1).applyQuaternion(o.quaternion)]}
 const f1=[1,0,0,1,1,0,0,0],f2=[1,1,0,0];
 k.screens.push(s=>{const x=(s&&s.x)||{};/* rest position as in the drawings: wide, far, open */zr.rotation.z=-(x.zoom??0)*zs;fr.rotation.z=(1-(x.foc??1))*fs;irr.rotation.z=(1-(x.iris??1))*is;mr.rotation.z=(x.mac||0)*40*deg;
  lv.rotation.z=(x.ext??0)?-8*deg:-112*deg;mv.am.position.x=(x.am=='M'?-1.6:1.6)*S;mv.fsm.rotation.z=x.fsm=='S'?PI/2+.35:PI+.62;mv.zsm.rotation.z=x.zsm=='S'?PI/2+.35:PI+.62;mv.speed.rotation.z=-((x.spd??4)-4)*38*deg;mv.ig.rotation.z=.3;mv.zmode.rotation.z=mv.zmA(x.zm??4);
  mv.dip.sw1.forEach((w,i)=>w.position.x=(+(x['a'+(i+1)]??f1[i])?1.1:-.4)*S);mv.dip.sw2.forEach((w,i)=>w.position.x=(+(x['b'+(i+1)]??f2[i])?1.1:-.4)*S);
  for(const id in bt){const [o,p,n]=bt[id];o.position.copy(p).addScaledVector(n,x.press==id?-.8*S:0)}mv.rocker.rotation.x=x.rk=='T'?-.08:x.rk=='W'?.08:0});k.screens.at(-1)({})}
H.facing({irisb:[-.3,.9,-.3],am:[-.3,.9,-.35],fsm:[.7,-.6,.1],zsm:[.7,-.6,.1],expc:[.35,-.7,-.7],zoomc:[.35,-.8,-.5],focc:[.4,-1,.1],hoodknob:[-.8,.5,.4],mount:[-.25,.1,-1],speed:[-.1,.45,-1]});
};
