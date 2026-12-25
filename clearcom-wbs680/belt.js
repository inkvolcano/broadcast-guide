/* 3D model of the Clear-Com beltpacks WTR-680 (t8), WTR-682 (t25) and WTR-670 (t7). They have the case of the RTS TR-800, TR-825 and TR-700, whose guide this was adapted from.
   Print, colours and labels after Clear-Com's photos (WTR-680, WTR-670) and the top panel figures of the manuals (WTR-682).
   Scale: S = 0.05 units per mm, 95.25 mm wide. Button end toward +z, antennas toward -z, y up = side away from the body, -y = side with display, battery and clip.
   Measured from: the maker's square-on photos of the TR-80N and TR-82N button end, the photos from the corner, the top panel figures of both manuals,
   the rear view (figure 33 of the TR-800 manual, seen 34 degrees from below, so lengths on it are divided by cos 34) and the side view of the TR-82N (figure 8).
   Needs HDParts and TRLCD. */
function WTRModel(k,id){
const T=k.T,S=.05,P=HDParts(k,S),{cy,bx,rb,rg,put,pl}=P,two=id=='t25'||id=='n82',N=id[0]=='n';
const mt=(c,o={})=>new T.MeshPhysicalMaterial({color:P.C(c).convertSRGBToLinear(),reflectivity:.3,metalness:0,...o});
const BLUE=new T.MeshPhysicalMaterial({color:P.C(two?'#5a5d61':'#2c4a94').convertSRGBToLinear(),reflectivity:.2,metalness:0,roughness:.65});
const CASE=mt('#2f3235',{roughness:.78}),IN=mt('#33363a',{roughness:.85}),PACK=mt('#383b3e',{roughness:.8,reflectivity:.15}),GREY=mt('#85888a',{roughness:.6}),GREY2=mt('#8b8e90',{roughness:.6}),LENS=mt('#d9dcdc',{roughness:.5}),BLK=mt('#1a1b1d',{roughness:.2,reflectivity:.6}),RUB=mt('#2b2d2f',{roughness:.8}),
 HOLE=new T.MeshBasicMaterial({color:'#050505'}),LINE=new T.MeshBasicMaterial({color:'#0a0b0c'}),STEEL=k.mat('#c5c8ca',{metalness:.9,roughness:.28}),GOLDP='#eceeee',GI=P.ink(P.C(GOLDP));
const C=k.group(),W=47.6,H=two?51:41.9,F=66,L=125.5,Z=F-L,yT=x=>H/2-2.1*(x/46.6)**2,D1=two?32.2:23.5;
const loft=(R,mat)=>{const g=new T.Group,n=R[0].length;let a=0;for(let e=1;e<=R.length;e++)if(e==R.length||R[e]===R[e-1]){if(e-a>1){const Q=R.slice(a,e),v=[],ix=[];Q.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));for(let q=0;q<Q.length-1;q++)for(let i=0;i<n;i++){const j=(i+1)%n,b=q*n;ix.push(b+i,b+j,b+n+i,b+n+i,b+j,b+n+j)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();const m=k.mesh(ge,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;g.add(m)}a=e}return g};
/* cross section, counterclockwise from the lower right: slightly bulging sides, curved top */
const sec=(xl,yb,z,d=0,r=2)=>{const o=[],X=W-d,l=xl+d,b=yb+d,sx=(s,y)=>{const t=(y+H/2)/H;return s*(W-d)-s*1.1*(2*t-1)**2},c=(cx,cy,a0,a1)=>{for(let i=0;i<=5;i++){const a=a0+(a1-a0)*i/5;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}},q=Math.PI/2,xr=sx(1,b),xt=W-d-1.1,yl=yT(xl)-d,full=xl<-W+.1;
 c(xr-r,b+r,-q,0);for(let i=1;i<5;i++){const y=b+(yT(W)-b)*i/5;o.push([sx(1,y),y])}c(xt-r,yT(xt)-d-r,0,q);const x1=full?-W+d+1.1:l;for(let i=1;i<16;i++){const x=xt-r-(xt-x1-2*r)*i/16;o.push([x,yT(x)-d])}c(x1+r,yT(x1)-d-r,q,2*q);for(let i=1;i<5;i++){const y=yT(-W)-(yT(-W)-b)*i/5;o.push([full?sx(-1,y):l,y])}const x2=full?sx(-1,b):l;c(x2+r,b+r,2*q,3*q);return o.map(([x,y])=>[x,y,z])};
const capz=(r,z,mat)=>{const m=k.mesh(new T.ShapeGeometry(new T.Shape(r.map(([x,y])=>new T.Vector2(x*S,y*S)))),mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.position.z=z*S;return m};
const FB=-H/2,YB=H/2-D1;/* back face; underside of the slim part that carries the battery */
/* ---------- button end ---------- */
const DP=5.2;/* depth of the hollows for the volume knobs */
const PX=px=>(px-908.5)/19.07,PY=two?py=>H/2-(py-62)/19.1:py=>H/2-(py-183)/19.1;
const KN=two?[[PX(333),PY(375)],[PX(1480),PY(375)]]:[[PX(342),PY(502)]],UR=two?12.7:13.4;
{const g=new T.Group;g.add(loft([sec(-W,FB,F-6.7),sec(-W,FB,F-DP)],CASE));g.add(capz(sec(-W,FB,0),F-DP,CASE));
 g.add(loft([sec(-W,FB,F-7,.35),sec(-W,FB,F-6.6,.35)],LINE));
 /* raised face with one or two hollows that are open at the top */
 const s=sec(-W,FB,0).map(p=>[p[0],p[1]]),out=[];const U=KN.map(([x,y])=>{const a=[];for(let i=0;i<=28;i++){const t=Math.PI*i/28;a.push([x+Math.cos(t)*UR,y-Math.sin(t)*UR])}return {x0:x-UR,x1:x+UR,a}});
 s.forEach((p,i)=>{const top=p[1]>H/2-4&&p[1]>yT(p[0])-1.2,u=top&&U.find(u=>p[0]>u.x0-.4&&p[0]<u.x1+.4);if(!u){out.push(p);return}if(!u.done){u.done=1;out.push([u.x1,yT(u.x1)],...u.a,[u.x0,yT(u.x0)])}});
 put(g,pl(out,DP,CASE,.7),0,0,F-DP);C.add(k.part('case',g,{zoom:18}))}
/* printed field: a thin line in the face, following the knob hollow */
{const g=new T.Group,r=UR+2.15,b=two?PY(965):PY(930),bl=two?PX(80):PX(66),br=two?PX(1745):PX(1748),pts=[];
 const arc=(c,a0,a1,n=30)=>{for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;pts.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r])}};
 pts.push([bl,b]);pts.push([two?PX(55):PX(56),two?PY(520):PY(645)]);pts.push([two?PX(62):PX(66),two?PY(500):PY(628)],[two?PX(85):PX(84),two?PY(500):PY(628)]);arc(KN[0],two?207:208,358);
 if(two){pts.push([PX(630),PY(180)],[PX(636),PY(113)],[PX(1186),PY(113)],[PX(1195),PY(180)]);arc(KN[1],182,333);pts.push([PX(1730),PY(492)],[PX(1755),PY(495)],[PX(1766),PY(520)])}else pts.push([PX(630),PY(300)],[PX(642),PY(246)],[PX(1100),PY(240)],[PX(1757),PY(288)],[PX(1764),PY(600)]);
 pts.push([br,b]);{const f=P.flat(k.mesh(new T.ShapeGeometry(k.shape(pts.map(p=>p.map(q=>q*S)))),BLUE));put(C,f,0,0,F+.02)}const v=[],w=.2,n=pts.length;for(let i=0;i<n;i++){const [a,c]=[pts[i],pts[(i+1)%n]],dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2,e=.06;for(const q of [[a[0]+nx,a[1]+ny],[a[0]-nx,a[1]-ny],[c[0]+nx,c[1]+ny],[c[0]+nx,c[1]+ny],[a[0]-nx,a[1]-ny],[c[0]-nx,c[1]-ny]])v.push(q[0]*S,q[1]*S,0)}
 const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));const m=P.flat(new T.Mesh(ge,LINE.clone()));m.material.side=T.DoubleSide;put(C,m,0,0,F+.03);}
/* knobs, scale and print */
const tt=(t,x,y,h,o={})=>{const q=P.text(t,h,{color:GOLDP,w:700,...o});q.geometry=q.geometry.clone();q.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));if(o.wd){q.geometry.computeBoundingBox();const b=q.geometry.boundingBox;q.scale.x*=o.wd*S/(b.max.x-b.min.x)}put(C,q,x,y,F+.06)},tx=(t,px,py,h,o)=>tt(t,PX(px),PY(py),h,o);
KN.forEach(([x,y],i)=>{put(C,cy(11,.08,HOLE),x,y,F-DP+.75-.7);const g=new T.Group;g.add(cy(10.6,7.4,GREY,{top:10.35}));put(g,cy(10.35,.5,GREY,{top:9.9}),0,0,7.4);const m=rb(3.2,12.2,1.8,1.55,GREY,.35),a=i?0:two?.45:0;m.rotation.z=a;put(g,m,-Math.sin(a)*4.2,Math.cos(a)*4.2,7.5);put(C,g,x,y,F-DP);k.part(two?(i?'volb':'vola'):'vol',g,{turn:1,zoom:8});
 /* wedge from OFF (thin) to VOL (wide), below the knob */
 const o=[],n=[],a0=i?-140:-118.5+0,A=i?[-133,-55]:[-120,-32],r0=UR+2.9,wd=t=>.25+3*t**1.15;for(let j=0;j<=26;j++){const t=j/26,a=(A[1]+(A[0]-A[1])*t)*Math.PI/180;o.push([x+Math.cos(a)*r0,y+Math.sin(a)*r0]);n.push([x+Math.cos(a)*(r0+wd(t)),y+Math.sin(a)*(r0+wd(t))])}
 if(two)put(C,P.flat(k.mesh(new T.ShapeGeometry(k.shape([...o,...n.reverse()].map(p=>p.map(q=>q*S)))),GI)),0,0,F+.05);
 /* one-knob packs: a row of blocks that get thinner, as in the photos */
 else{let a=-117;for(let q=0;q<11;q++){const w=8.4-q*.42,d=3.1*(1-q/12)**1.25+.3,e=[a+.9,a+w-.9].map(v=>v*Math.PI/180),r1=UR+3;put(C,P.flat(k.mesh(new T.ShapeGeometry(k.shape([[r1,e[0]],[r1,e[1]],[r1+d,e[1]],[r1+d,e[0]]].map(([r,g])=>[(x+Math.cos(g)*r)*S,(y+Math.sin(g)*r)*S]).reverse())),GI)),0,0,F+.05);a+=w}}});
if(two){tx('Vol',122,655,2);tx('Off',655,510,2);tx('Vol',1180,510,2);tx('Off',1697,628,2)}else{tt('Vol',-41.2,-11.4,2.5);tt('Off',-12.7,-2.6,2.5)}
/* round lights: an unlit lens with a coloured disc that shows when the practice beltpack switches it on */
const light=(pid,key,px,py)=>{const g=new T.Group;put(g,cy(1.55,.3,LENS,{top:1.3}));const s=k.screen(3.4*S,3.4*S,48,(c,w,h,st)=>{c.clearRect(0,0,w,h);const v=st.leds&&st.leds[key];if(!v)return;const q=c.createRadialGradient(w/2,h/2,1,w/2,h/2,w/2);q.addColorStop(0,'#ffd9de');q.addColorStop(.35,v);q.addColorStop(1,v);c.fillStyle=q;c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.fill()});s.material.transparent=true;put(g,s,0,0,.33);put(C,k.part(pid,g,{zoom:7}),PX(px),PY(py),F)};
const ell=(rx,ry,h,m)=>{const o=(q,z)=>Array.from({length:44},(_,i)=>{const a=i/44*6.28318;return [Math.cos(a)*(rx-q),Math.sin(a)*(ry-q),z]}),g=new T.Group;g.add(loft([o(0,0),o(0,h-.7),o(.35,h-.2),o(1,h)],m));put(g,pl(o(1,0).map(p=>[p[0],p[1]]),.05,m),0,0,h-.05);return g};
const btn=(pid,o,px,py)=>{put(C,o,PX(px),PY(py),F);k.part(pid,o,{press:1,zoom:7})};
const nm=N?['1','2']:['A','B'];
if(two){tx('WTA',910,182,2.3);light('wtaled','wta',1028,200);btn('wta',ell(5.65,3.15,1.7,GREY2),913,288);tx('SA',915,420,2.3);light('saled','sa',1027,443);btn('sa',ell(5.65,3.15,1.7,GREY2),913,531);tx('Bat/',910,662,1.9);tx('OM',910,712,1.9);light('batled','bat',910,769);light('taled','ta',520,769);light('tbled','tb',1303,769);tx('TALK',520,857,2.15);tx('TALK',1307,857,2.15);
 [['talka',730,0],['talkb',1098,1]].forEach(([pid,x,i])=>{const g=new T.Group;if(N){const m=mt(i?'#1c93d8':'#3fa560',{roughness:.5});put(g,cy(6.45,.1,HOLE));put(g,cy(6.3,2.2,m,{top:6.1}));put(g,cy(6.1,.5,m,{top:5.6}),0,0,2.2);i?put(g,cy(2.4,.8,m,{top:1.9}),0,0,2.65):put(g,rb(7.8,1.3,.6,.4,m,.2),0,0,2.6)}else{put(g,rb(12.2,12.2,.1,1.8,HOLE));put(g,rb(11.8,11.8,2.6,1.7,GREY2,.7))}btn(pid,g,x,771)});
 if(N){tx('1',725,610,2.4);tx('2',1095,610,2.4)}else{tx('A',730,925,1.9);tx('B',1098,925,1.9)}
 tt('Clear-Com',PX(270),PY(897),4,{w:900,wd:17})}
else if(id=='t7'){/* figure 4 of the BTR-700 manual, carried over to the coordinates of the TR-800 face */
 tt('Clear-Com',-4.1,14.1,4.6,{w:900,wd:15.2});const LP=x=>x*19.07+908.5,LY=y=>183+(H/2-y)*19.1;light('batled','bat',LP(26.4),LY(12));light('talkled','talk',LP(34.2),LY(12));tt('Bat/OM',26.2,8.3,2.6);tt('Talk',34.6,8.3,2.6);tt('TALK',30.6,-12.6,3.2);
 const g=new T.Group,q=(r,z)=>Array.from({length:44},(_,i)=>[Math.cos(i/44*6.28318)*r,Math.sin(i/44*6.28318)*r,z]);put(g,rg(7.9,6.3,2.2,RUB));put(g,cy(6.3,.1,HOLE));g.add(loft([q(6.1,0),q(6.1,1.8),q(5.6,2.9),q(4.4,3.8),q(2.4,4.4),q(.05,4.6)],BLK));btn('talk',g,LP(30.4),LY(-2))}
else{tt('Clear-Com',-3.7,14.1,4.6,{w:900,wd:15.2});tx('WTA',797,405,2.4);light('wtaled','wta',915,422);btn('wta',ell(5.95,3.5,1.7,GREY2),795,512);tx('SA',795,657,2.4);light('saled','sa',914,668);btn('sa',ell(5.95,3.5,1.7,GREY2),795,765);
 tx(nm[0],1064,390,2.4);tx(nm[1],1216,390,2.4);light('aled','a',1066,462);light('bled','b',1214,462);{const g=new T.Group;put(g,rb(13.6,13.8,.1,1.9,HOLE));put(g,rb(13.2,13.4,2.6,1.8,GREY2,.7));btn('chan',g,1138,636)}tx('CHANNEL',1137,812,2.6);
 tt('Bat/OM',26.8,8.3,2.4);tt('Talk',35.4,8.3,2.4);light('batled','bat',1430,353);light('talkled','talk',1576,353);tx('TALK',1502,835,2.8);
 {const g=new T.Group;if(N){const m=mt('#1c93d8',{roughness:.5});put(g,cy(7.1,.1,HOLE));put(g,cy(6.9,2,m,{top:6.7}));put(g,cy(6.7,.6,m,{top:6}),0,0,2)}else{const q=(r,z)=>Array.from({length:44},(_,i)=>[Math.cos(i/44*6.28318)*r,Math.sin(i/44*6.28318)*r,z]);put(g,rg(7.9,6.3,2.2,RUB));put(g,cy(6.3,.1,HOLE));g.add(loft([q(6.1,0),q(6.1,1.8),q(5.6,2.9),q(4.4,3.8),q(2.4,4.4),q(.05,4.6)],BLK))}btn('talk',g,1502,638)}}
/* ---------- long slim part with the antennas ---------- */
const step=F-72;
{const g=new T.Group,XL=-29.8,rf=7.5,R=[];const a=sec(-W,YB,F-6.7),b=sec(-W,YB,step+.8),c=sec(-W,YB,step);R.push(a,b,c,c);const f=[];for(let i=0;i<=8;i++){const t=i/8*Math.PI/2;f.push([XL-rf*(1-Math.sin(t)),step-rf*(1-Math.cos(t))])}
 const d=sec(f[0][0],YB,step);R.push(d,d);f.slice(1).forEach(([x,z])=>R.push(sec(x,YB,z)));R.push(sec(XL,YB,Z+1.2));const e=sec(XL,YB,Z,1);R.push(e);g.add(loft(R,CASE));g.add(capz(sec(XL,YB,0,1),Z,CASE));
 /* side joints: fine lines along the right side */
 for(const y of [H/2-(two?18.8:13.5),YB+3.4])put(g,bx(.12,.22,L-7.5,LINE),47.58-1.1*(2*(y+H/2)/H-1)**2,y,F-6.9-(L-7.5)/2);
 C.add(k.part('case',g,{zoom:18}))}
/* ---------- thick front part and the column with the display ---------- */
const flat=(pts,y0,y1,m,b=.6)=>{/* plan outline [x,z] between two heights */const q=pl(pts.map(([x,z])=>[x,-z]),y1-y0,m,b);const g=new T.Group;q.rotation.x=-Math.PI/2;q.position.y=y0*S;g.add(q);return g};
const zp=F-22.8,xp=-18.6;
{const g=new T.Group,e=.35;g.add(flat([[W-1,F-6.7],[W-1,zp+.3],[xp-.3,zp+.3],[xp-.3,step],[-W+2.2,step],[-W+1,step+6],[-W+1,F-6.7]],FB,YB+.6,CASE,.9));C.add(k.part('case',g,{zoom:18}))}
/* ---------- battery pack ---------- */
{const g=new T.Group,ze=Z+2.7;g.add(flat([[W-1.2,zp-.3],[W-1.2,ze],[xp+.3,ze],[xp+.3,zp-.3]],FB,YB-.55,PACK,1.1));g.add(flat([[W-1.05,zp-.15],[W-1.05,ze-.15],[xp+.15,ze-.15],[xp+.15,zp-.15]],YB-4,YB-3.8,LINE,0));C.add(k.part('batt',g,{zoom:15}))}
/* ---------- headset connector in the end of the display column ---------- */
{const hx=-37.2,hy=H/2-9.3,g=new T.Group,n=40,ci=(r,z,sl=0)=>Array.from({length:n},(_,i)=>{const a=i/n*6.28318;return [hx+Math.cos(a)*r,hy+Math.sin(a)*r,z-sl*Math.max(0,Math.sin(a))]});
 g.add(loft([ci(8.6,step+21),ci(9.6,step+19.5,3),ci(10.4,step+16.5,3.5),ci(10.4,step-.9),ci(9.9,step-1.4),ci(9.9,step-1.4),ci(8.6,step-1.4)],CASE));C.add(k.part('case',g,{zoom:18}));
 const G=k.group(C,hx*S,hy*S,(step-1.4)*S);G.rotation.y=Math.PI;const h=new T.Group;put(h,rg(8.7,8.2,.25,RUB));put(h,rg(8.2,8,8,HOLE),0,0,-7.95);put(h,cy(8.1,.1,HOLE),0,0,-.02-.0);put(h,cy(7.9,.08,RUB),0,0,.09);
 /* pins as in the pin-out figure: 1 left, 4 right, seen from outside */
 for(const [x,y] of [[-4.6,.4],[-2.1,-3.6],[2.1,-3],[4.6,1.2]])put(h,cy(1.05,1.4,STEEL,{top:.7}),x,y,.1);const kx=bx(1.8,1.6,.12,HOLE);kx.rotation.z=.75;put(h,kx,5.3,5.6,.12);put(G,k.part('headset',h,{zoom:8}),0,0,0)}
/* ---------- back: display and its buttons. u = across, v = distance from the button end; seen from the back ---------- */
const BK=k.group(C,0,FB*S,F*S);BK.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,-1,0)));
const X=px=>(px-627)/6.404,V=py=>-(py-2)*.1881,bk=(o,px,py,h=0)=>put(BK,o,X(px),V(py),h);
{const g=new T.Group,w=19.4,h=Math.abs(V(370)-V(84));put(g,rb(w,h,.1,1,HOLE));put(g,P.holed(P.shape(P.rr(w+.9,h+.9,1.4)),[P.rr(w-.3,h-.3,.9)],.55,RUB,.15));put(g,rb(w-.6,h-.6,.12,.8,IN));put(g,rb(10,4.4,.35,.5,RUB,.1),X(411)-X(414),h/2+2.6);bk(k.part('panel',g,{zoom:9}),414,227,.02)}
{const s=k.screen(18.8*S,9.5*S,400,(c,w,h,st)=>TRLCD.draw(c,w,h,st.lcd||{t:'03A  01',w:['GP','CH']})),g=new T.Group;s.rotation.z=-Math.PI/2;put(g,rb(10.6,19.9,.3,.5,BLK,.1));put(g,s,0,0,.34);bk(k.part('lcd',g,{zoom:6}),413.5,206,.15)}
const RW='#e4e6e6',rt=(t,px,py,h,r=0)=>{const m=P.text(t,h,{color:RW,w:700});m.rotation.z=r;bk(m,px,py,.18)};
for(const [pid,x,y] of [['set',389,118],['menu',438,118],['down',389,295],['up',438,295]]){const g=new T.Group;put(g,cy(2.6,.06,HOLE));put(g,cy(2.35,1.3,GREY2,{top:2.2}));bk(g,x,y,.14);k.part(pid,g,{press:1,zoom:6})}
rt('SET',364,118,1.35,-Math.PI/2);rt('MENU',461,118,1.35,-Math.PI/2);
{const tri=(px,py,d,q)=>bk(P.flat(k.mesh(new T.ShapeGeometry(k.shape([[d*q*S,0],[-d*q*S,q*S],[-d*q*S,-q*S]])),P.ink(P.C(RW)))),px,py,.17);tri(369,267,-1,1.5);tri(458,267,1,1.5);
 if(!N){tri(401,341,-1,.85);tri(427,341,1,.85);rt('MIC',374,317,1.15);rt('PT',402,313,.95);rt('TX',402,325,.95);rt('PT',433,313,.95);rt('TALK',433,325,.95);
  const g=new T.Group;put(g,rg(1.95,1.6,.1,STEEL));put(g,cy(1.6,.35,k.mat('#d9dbdc',{metalness:0,roughness:.5})));put(g,bx(2.4,.45,.1,HOLE),0,0,.33);bk(g,372,337,.15);k.part('mic',g,{turn:1,zoom:5});
  const s=new T.Group;put(s,rb(8.7,3.4,.1,.3,HOLE));put(s,rb(3.6,2.7,1,.3,GREY2,.15),1.9,0,.05);bk(k.part('mode',s,{zoom:5}),414,360,.14)}
 else{const g=new T.Group;put(g,rb(9,2.6,.3,.3,RUB,.1));put(g,rb(7.6,1.2,.1,.2,HOLE),0,0,.28);for(let i=0;i<6;i++)put(g,bx(.5,.7,.08,P.GOLD),-2.75+i*1.1,0,.36);bk(k.part('prog',g,{zoom:5}),414,358,.14)}}
if(id=='n82'){const G=k.group(C,0,0,0);G.rotation.y=-Math.PI/2;const g=new T.Group,a=(o,v,d,h=0)=>put(g,o,F-v,H/2-d,h);a(cy(3.1,.1,HOLE),40.4,7.4);a(rg(3,1.9,.25,STEEL),40.4,7.4);a(cy(1.8,.12,HOLE),40.4,7.4,.05);const s=rb(2,7.6,.9,.4,RUB,.2);a(s,41,14.6,.1);a(cy(2.7,1.7,RUB,{top:2.4}),40.6,10.9,.1);put(G,k.part('aux',g,{zoom:6}),0,0,47.35)}
if(id!='t25'){const g=new T.Group;put(g,rb(24,12,.12,1.2,mt('#eceded',{roughness:.6})));const q=P.flat(P.text(id=='t8'?'WTR-680':'WTR-670',4.4,{color:'#101112',w:800}));put(g,q,0,1,.15);put(BK,g,30.2,-13.4,.05);k.part('case',g,{zoom:18})}
/* ---------- clip ---------- */
if(!N){const g=new T.Group,r=1.55,path=[[-14.4,-13],[-14.4,-92.5],[-13,-97.5],[-9,-99],[9.4,-99],[13.4,-97.5],[14.8,-92.5],[14.8,-13]].map(([x,v])=>[x,v]),bar=(a,b,za,zb)=>{const p=new T.Vector3(a[0]*S,a[1]*S,za*S),q=new T.Vector3(b[0]*S,b[1]*S,zb*S),d=q.clone().sub(p),m=k.mesh(new T.CylinderGeometry(r*S,r*S,d.length(),14),STEEL);m.position.copy(p).add(q).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());g.add(m);const s=k.mesh(new T.SphereGeometry(r*S,14,10),STEEL);s.position.copy(q);g.add(s)};
 const hz=v=>v>-20?2.4:v>-90?2.4+(-20-v)/70*2.2:3.4;for(let i=0;i<path.length-1;i++){const [a,b]=[path[i],path[i+1]],n=Math.abs(b[1]-a[1])>30?4:1;for(let j=0;j<n;j++){const l=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],p=l(j/n),q=l((j+1)/n);bar(p,q,hz(p[1]),hz(q[1]))}}
 for(const x of [-12.5,13]){const s=new T.Group;put(s,cy(3.6,1.2,RUB));put(s,cy(3.5,1.6,STEEL,{top:2.4}),0,0,3.4);put(s,cy(1.6,3.2,RUB),0,0,.6);for(const a of [.4,.4+Math.PI/2]){const b=bx(3,.6,.08,LINE);b.rotation.z=a;put(s,b,0,0,4.98)}put(g,s,x,-13.2,0)}BK.add(k.part('clip',g,{zoom:15}))}
else TRClipN(k,P,BK,{RUB,STEEL,HOLE});
/* ---------- end with the latch and the two antennas ---------- */
const EN=k.group(C,0,0,Z*S);EN.rotation.y=Math.PI;/* x mirrored: seen from the antenna end */
{const g=new T.Group;put(g,rb(14.6,9.6,.1,.6,HOLE));put(g,rb(13.8,8.8,1.5,.5,RUB,.3));for(const y of [-2.2,.4,3])put(g,bx(13.2,.8,.5,RUB),0,y,1.5);put(EN,k.part('latch',g,{zoom:8}),-11.9,YB+7.6,0);k.parts.latch.forEach(p=>p.press=1)}
for(const [pid,x,len] of [['antrx',-13.7,108],['anttx',37.6,88.5]]){const g=new T.Group,q=(r,z)=>Array.from({length:28},(_,i)=>[Math.cos(i/28*6.28318)*r,Math.sin(i/28*6.28318)*r,z]);put(g,cy(5.4,.06,HOLE));g.add(loft([q(2.5,0),q(4.4,.6),q(5,2),q(4.9,3.6),q(4,8),q(2.9,13),q(1.8,16.5),q(1.7,17),q(1.7,len-6),q(1.75,len-6)],RUB));for(let i=0;i<8;i++){const b=bx(.35,.35,9,CASE);b.position.set(Math.cos(i*.7854)*4.0*S,Math.sin(i*.7854)*4.0*S,8.5*S);b.rotation.order='ZYX';b.rotation.z=i*.7854;b.rotation.y=-.19;g.add(b)}
 put(g,cy(2.4,6,RUB,{top:2.3}),0,0,len-6);put(EN,k.part(pid,g,{zoom:15}),-x,H/2-(two?11.3:10.2),0)}
/* ---------- screws on the right side, name on the outer side ---------- */
{const G=k.group(C,0,0,0);G.rotation.y=Math.PI/2;for(const f of [.2,.77]){const y=H/2-f*H,g=new T.Group;put(g,cy(2.5,.05,HOLE));put(g,cy(2.1,.12,STEEL));for(const a of [.3,.3+Math.PI/2]){const b=bx(2.6,.55,.05,LINE);b.rotation.z=a;put(g,b,0,0,.12)}put(G,g,-(F-10.6),y,47.55-1.1*(1-2*f)**2);k.part('case',g,{zoom:18})}}
if(id!='t25'){const G=k.group(C,0,(H/2+.02)*S,0);G.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));
 const wv=.35,pw=61,x0=-9.5;/* plate, bent with the curve of the case */
 const cv=k.screen(pw*S,15.5*S,900,(c,w,h)=>{c.fillStyle='#1f3f9c';c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';c.save();c.transform(1,0,-.2,1,h*.1,0);c.fillStyle='#f2f4f4';c.font=`900 ${h*.52}px 'Barlow Condensed','Barlow Semi Condensed',Arial Narrow,sans-serif`;c.fillText('Clear-Com',w*.56,h*.42);c.font=`700 ${h*.24}px Barlow,Arial,sans-serif`;c.fillText(id=='t8'?'WTR-680':'WTR-670',w*.56,h*.8);c.restore()});
 cv.geometry=new T.PlaneGeometry(pw*S,15.5*S,30,1);const p=cv.geometry.attributes.position;for(let i=0;i<p.count;i++){const X0=p.getX(i)/S+x0;p.setZ(i,(yT(X0)-H/2)*S)}p.needsUpdate=true;put(G,k.part('case',cv,{zoom:18}),x0,Z+13.5,0)}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}

/* Spring clip of the TR-80N and TR-82N: base plate with two screws, holder, hinged lever with two coil springs. Side outline from figure 8, front from the maker's photos. b = back group: x across, y = minus the distance from the button end, z = off the back. */
function TRClipN(k,P,BK,{RUB,STEEL,HOLE}){const {cy,bx,rb,put,pl}=P,g=new k.T.Group,T=k.T,S=.05,at=(o,x,v,h)=>put(g,o,x,-v,h);
 const side=(pts,w,m,x=0,b=.7)=>{const q=pl(pts.map(([v,h])=>[-v,h]),w,m,b);q.rotation.set(Math.PI/2,Math.PI/2,0);const o=new T.Group;o.add(q);put(g,o,x-w/2,0,0);return o};
 at(rb(31,21,3.4,.8,RUB,.3),0,15.5,0);for(const x of [-16.2,16.2]){at(cy(3,3.2,RUB),x,13.2,0);at(cy(4.4,1.3,STEEL,{top:2.6}),x,13.2,3.2);at(cy(1.5,.05,HOLE),x,13.2,4.5)}
 at(rb(23,21,2,.7,RUB,.2),0,15.5,3.4);for(const s of [-1,1])at(rb(4,19.5,6.6,.6,RUB,.3),s*8,15.5,4.4);at(rb(14,14,2,.6,RUB,.2),0,17,5);at(rb(8,1.4,1.6,.5,STEEL,.2),0,6.4,5);
 /* lever: cheeks around the springs, thumb pad and blade that touches the battery at its end */
 const L=side([[2.3,18],[3.5,21],[16,20.4],[26.5,16.9],[86.3,12.1],[86.9,6.5],[84.8,-.6],[82.3,-.6],[83.8,1.7],[85,6.9],[25.8,12.1],[17,8.5],[12.9,8.5],[2.5,15.4]],25.4,RUB);
 for(const v of [4.6,7.4,10.2])at(rb(18,1.1,.5,.5,RUB,.2),0,v,20.7-(v-3.5)*.05);
 {const a=cy(.9,26.6,STEEL),o=new T.Group;a.rotation.y=Math.PI/2;o.add(a);put(g,o,-13.3,-14.6,10.6)}for(const s of [-1,1])for(let i=0;i<4;i++){const r=k.mesh(new T.TorusGeometry(2.2*S,.42*S,8,20),STEEL);r.rotation.y=Math.PI/2;put(g,r,s*(3+i*.86),-14.6,10.6)}
 BK.add(k.part('clip',g,{zoom:15}))}
