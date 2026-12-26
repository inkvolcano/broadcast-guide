/* Fujinon LA16x8BRM-XB1A: 3D model. Sizes in mm, measured in the outline drawing of the manual (PDF p. 41). s = distance in front of the mount face.
   Building blocks: ../fujinon-shared/lens3d.js. Grip: ../fujinon-shared/k3.js with o.la, 6.5 mm farther from the lens axis than on the XA20s. Hood: ../fujinon-shared/hood.js. 1 unit = 20 mm. */
window.LA16_MODEL=k=>{
const H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,plate,txt,line,dot,F,rr,at,scr,C,turn,gear,ribs,relief,smooth,fit,figs,layOn}=H,pt=(n,ob,x)=>k.part(n,ob,x);
const blk=k.mat('#1a1b1d',{roughness:.5,metalness:.25}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),rub=k.mat('#1c1d1f',{roughness:.82}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),grn=k.mat('#4a9a3c',{roughness:.45}),hole=k.mat('#030303',{roughness:1}),lime='#8fd45a',L=163.8;
const cam=G(k.scene,0,-2,-98),bar=G(cam);
/* mount */
const flan=G(bar);turn(flan,[[-10,0],[-10,13.4]],dk);turn(flan,[[-10,13.2],[-10,17.2],[-9.6,17.5],[-3,17.5],[-3,20.6],[-2.6,21],[0,21]],blk2);turn(flan,[[0,20.8],[0,27.2],[.3,27.5],[1.7,27.5],[2,27.2],[2,25]],sil);turn(flan,[[2,25.8],[8.6,25.9]],sil);for(const a of [90,-30,210])turn(flan,[[-3,20.8],[-3,25],[-2.6,25.4],[-1.6,25.4],[-1.5,20.8]],sil,20,(a-18)*deg,(a+18)*deg);
{const r=13.2,g=new T.SphereGeometry(r*2.2*S,40,16,0,2*PI,0,Math.asin(1/2.2));g.rotateX(-PI/2);put(flan,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,-10.1+r*2.2*Math.cos(Math.asin(1/2.2)))}
{const p=F(flan,0,23,0,[-1,0,0],[0,1,0]);put(p,cyl(1.5,2.2,sil,{top:1.3}));pt('pin',p,{zoom:3.4,at:[0,0,2*S]})}
turn(bar,[[8.6,25.9],[8.6,33.4],[8.9,36],[9.3,36.8]],blk,144);
{const f=F(bar,0,0,8.65,[-1,0,0],[0,1,0]);for(const [x,y] of [[-.6,32.4],[26.4,19],[26.4,-19],[-.6,-32.4],[-24.2,-21.6],[-26.6,18.6]]){put(f,cyl(2.9,.15,hole),x,y,0);put(f,cyl(2.3,.45,nik),x,y,.05);put(f,cyl(1.05,.05,hole,{seg:6}),x,y,.5)}}
pt('mount',flan,{zoom:6,n:[.35,.1,-1],at:[1.2,.6,0]});
/* rear housing with the motor for the flange focal length */
turn(bar,[[9.3,36.8],[10.5,37],[10.6,36.6],[10.7,37.1],[40,37.1],[42.2,39.2],[42.4,39.4],[46.7,39.4],[46.9,38.8]],blk,160);
{const g=G(bar);turn(g,[[15.7,37],[15.8,37.5],[16.2,37.7],[38,37.7],[38.4,37.5],[38.5,37]],blk2,60,-40.5*deg,67*deg);for(const a of [-40.5,67]){const t=a*deg,q=F(g,37.35*Math.cos(t),37.35*Math.sin(t),27.1,[Math.cos(t),Math.sin(t),0],[0,0,1]);put(q,box(.7,22.6,.1,blk2))}for(const s of [19.4,34.9])for(const a of [-34.5,61])scr(C(g,s,a,37.7),0,0,0,1.9);pt('cover',g,{zoom:5,n:[1,.3,-.1],at:[37*S,8*S,27*S]})}
turn(bar,[[15.6,37],[15.7,37.6],[36,37.6],[36.2,37]],blk2,30,117*deg,150*deg);scr(C(bar,17.8,118.5+5,37.6),0,0,0,1.5);
/* iris ring */
const irr=G(bar);turn(irr,[[46.9,39],[47,39.6],[50.2,40.1],[50.3,40.4]],blk,144);gear(irr,50.4,54.7,39.9,41.1,160,blk2,.2);turn(irr,[[50.4,39.4],[50.4,40.4]],blk2);turn(irr,[[54.7,40.4],[54.8,39.4]],blk2);figs(irr,[['1.9',30],['2.8',20.5],['4',11.8],['5.6',2.4],['8',-6.6],['11',-15.5],['16',-25],['C',-38]],48.6,39.85,2.4);pt('iris',irr,{zoom:5,n:[1,.35,0],at:[40*S,2*S,51*S]});
/* fixed bands */
turn(bar,[[54.8,39.6],[55,40],[66.4,40],[66.6,39.6]],blk,144);turn(bar,[[87,39.6],[87.2,40],[96.6,40],[96.8,39.6]],blk,144);
{const c=G(bar);line(C(c,60.7,30,40),[[0,-5.6],[0,5.6]],.6,.1);line(C(c,92,30,40),[[0,-4.6],[0,4.6]],.6,.1);pt('index',c,{zoom:4.4,n:[1,.6,0],at:[34.6*S,20*S,60.7*S]})}
{const c=G(bar);{const g=C(c,92.4,0,40);g.add(ring(3.1,2.3,.4,blk));put(g,cyl(2.3,.08,hole),0,0,.03);put(g,ring(1.9,1.6,.14,nik),0,0,.05)}for(const a of [-35,-70]){const g=C(c,92.4,a,40);g.add(ring(1.8,1.5,.06,blk2));put(g,cyl(1.5,.05,hole),0,0,.02)}pt('modhole',c,{zoom:4.4,n:[1,-.4,0],at:[40*S,0,92.4*S]})}
/* zoom ring */
const zr=G(bar);turn(zr,[[66.7,39.6],[66.9,40.2],[82.7,40.3],[82.8,41]],blk,144);gear(zr,82.9,86.9,41.5,42.8,168,blk2,.2);turn(zr,[[82.9,40],[82.9,41.8]],blk2);turn(zr,[[86.9,41.8],[87,39.6]],blk2);figs(zr,[['8',30],['15',54],['30',75.5],['60',95],['85',105.2],['128',120.6]],69.6,40.2,2.6);
relief(zr,[[72.6,40.2],[82.8,40.3]],72.6,82.7,24,1100,(s,t)=>{const a=((t/deg)%360+360)%360,q=Math.min(Math.abs(a-30),360-Math.abs(a-30)),b=Math.min(Math.abs(a-345),360-Math.abs(a-345));if(b<7||q<6)return 0;let x=(a/6.92)%1;x=Math.min(x,1-x)*6.92*deg*40.2;const y=Math.max(0,74.2-s),d=Math.hypot(x,y)-1.35;return .8*(1-smooth(-.25,.35,d))},rub);
{const q=C(zr,77.2,-15,40);q.add(plate(rr(4.8,6.2,4.7),.7,blk,.2));put(q,plate(rr(3.4,5.4,3.3),.15,hole,.03),0,0,.68);pt('zoomhole',q,{zoom:3.6});
 const v=C(zr,78.5,30,39.9);v.add(cyl(4.4,1.2,blk));put(v,cyl(2.6,4.4,blk2),0,0,1);put(v,cyl(3.4,7,rub),0,0,5);put(v,cyl(3.4,1.4,rub,{top:2.2}),0,0,12);pt('zoomlever',v,{zoom:4.4,at:[0,0,.5]})}
pt('zoomring',zr,{zoom:5.5,n:[1,.2,0],at:[41*S,-4*S,76*S]});
/* focus ring with the scales */
const fr=G(bar);turn(fr,[[96.8,39.8],[97,40.3],[104.6,40.9],[104.8,41.4]],blk,144);const fa0=[['m',36.5],['∞',28.5],['10',13.6],['5',2.6],['3',-15],['2',-31.3],['1.5',-48],['1.2',-60],['1',-72]];figs(fr,fa0,99,40.5,2.25);figs(fr,[['ft',36.5],['∞',28.5],['30',12.9],['15',-1.7],['10',-14.3],['7',-29.7],['5',-46],['4',-58.6],['3.3',-72]],102.4,40.7,2.25,lime);
gear(fr,104.9,108.8,41.4,42.5,160,blk2,.2);turn(fr,[[104.9,41],[104.9,41.8]],blk2);turn(fr,[[108.8,41.8],[108.8,40.6]],blk2);pt('focus',fr,{zoom:5.5,n:[1,.2,0],at:[41*S,-3*S,101*S]});
turn(bar,[[108.7,40.6],[134.6,40.8]],hole,96);turn(bar,[[132.8,43.6],[132.8,44.3],[135.3,44.3]],grn,144);
const fa=G(bar);gear(fa,109,114.6,43,44.2,176,blk2,.2);turn(fa,[[109,41],[109,43.4]],blk2);turn(fa,[[114.6,43.4],[114.8,43.2],[117.4,43.4],[117.7,43.9],[119,44.2]],blk,144);ribs(fa,[[118,44.1],[134.5,44.1]],119.5,134,36,5.2,rub,{d:.7,gw:.5,ns:34});turn(fa,[[134.6,44.1],[134.6,41.5]],blk2);
pt('ringa',fa,{zoom:5.5,n:[1,.2,0],at:[44.4*S,-3*S,126*S]});{const g=G(bar);put(g,ring(44.42,44.3,.6,grn),0,0,134.65);pt('green',g,{zoom:4.6,n:[1,.35,0],at:[44.5*S,6*S,135*S]})}
/* front barrel */
turn(bar,[[135.3,42],[135.3,45.8],[135.7,46.2],[142.2,46.3],[142.6,46],[142.7,45]],blk,160);
{const g=C(bar,138.9,2,46.35);fit(g,.12,'PROFESSIONAL LENS 4K',-19,19,0,2.1);layOn(bar,g.children[0]);const d=C(bar,140.4,90,46.3);d.add(ring(.95,.7,.1,k.mat(ink)));pt('hoodidx',d,{zoom:3.4,n:[0,1,-.4]});
 const w=C(bar,140.4,48.5,46.35);fit(w,.12,'MACRO',-3.8,3.8,0,2);layOn(bar,w.children[0]);const a=C(bar,138.6,45,46.35);line(a,[[-1.4,-1.6],[-1.4,2.6]],.25,.12);line(a,[[-1.4,2.6],[0,1.2],[-1.4,1.2]],.25,.12);pt('mark',w,{zoom:4})}
turn(bar,[[L-21.2,45],[L-20,44.6],[L-12,44.6],[L-11.8,44],[L-.4,44],[L,43.6],[L,42.2]],blk,160);
{const g=36.5,Rg=g*2,Hh=Rg-Math.sqrt(Rg*Rg-g*g),z0=L-7,fz=42.2,q=[[L,fz]];for(let i=0;i<=4;i++)q.push([L-.8-i,fz-.8-(i%2?.5:0)]);q.push([z0+1,g+3],[z0+.4,g+1],[z0-.6,g+.2],[z0-3-Hh,g-.1]);turn(bar,q,blk2,120);
 const gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const fg=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#03060a',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.6})),top=L-1;put(bar,fg,0,0,top-Rg);
 const zq=top-Hh-.4;for(let i=0;i<8;i++){const r=g*(1-.08*i),z=zq-i*6;turn(bar,[[z,r],[z-6,r-.4],[z-6,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(bar,k.mesh(g2,k.mat('#1c3a2c',{roughness:.12,metalness:.35})),0,0,zq-52-g*.9);turn(bar,[[zq-52,.1],[zq-52,g*.6]],dk,48);pt('front',fg,{zoom:10,n:[.35,.12,1]})}
FUJI_HOOD(k,H,bar,{L,pt});
/* grip */
const K=FUJI_K3(k,H,G(bar,-6.5,0,4.9),{la:1,cx:6.5,name:['LA16x8BRM-XB1A','1:1.9/8-128mm'],pt,feet:[54,87.5],hf:[38.8,36.6],zu:37,bu:16,lr:s=>s<37?37.8:s<49.5?39.8:s<61.7||s>82&&s<92?40.1:43.4,zc:[42.2,31.6,-36.4],zk:[86.6,27.5,-43.4],
 k0:35.2,k1:38.6,k2:38.6,k3:39,k4:40.4,k5:43,k6:44,rear:[[38,50],[40,45],[43,38],[46,27],[47.5,20],[49.7,11]],skirt:[[92,9.5],[95,13],[97.5,22],[99.6,31.5],[105,39.5],[115,46.5],[130,49.5],[145,51.5],[150,54]]}),mv=K.mv;
{const zs=90*deg,bt={},on=k.mat('#ff6a4c',{emissive:'#ff4a2c',emissiveIntensity:1}),off=mv.lamp.material;for(const i of ['ret','irisb','vtr','ffsw']){const o=k.parts[i][0].obj;bt[i]=[o,o.position.clone(),new T.Vector3(0,0,1).applyQuaternion(o.quaternion)]}
 k.screens.push(s=>{const x=(s&&s.x)||{},mac=+(x.mac||0),F0=x.foc??1;zr.rotation.z=-(x.zoom??0)*zs;fr.rotation.z=(1-F0)*120*deg;fa.position.z=mac*3*S;fa.rotation.z=mac?(x.fa||0)*30*deg:(1-F0)*120*deg;irr.rotation.z=(1-(x.iris??1))*68*deg;
  mv.am.position.y=(x.am=='M'?-1.9:2)*S;mv.zsm.rotation.z=x.zsm=='S'?-.42:.42;mv.ig.rotation.z=.3;mv.lamp.material=x.ff&&(x.blink??1)?on:off;mv.dip.forEach(w=>w.position.x=1.2*S);
  for(const i in bt){const [o,p,n]=bt[i];o.position.copy(p).addScaledVector(n,x.press==i?-.7*S:0)}mv.rocker.rotation.x=x.rk=='T'?.07:x.rk=='W'?-.07:0});k.screens.at(-1)({})}
H.facing({irisb:[-.3,.9,.4],am:[-.3,.9,.4],zsm:[.5,-.9,.1],ffsw:[.5,-.9,.1],zoomc:[.1,-.9,-.5],mount:[-.25,.1,-1],pin:[-.2,.2,-1],hoodlock:[.1,1,-.7],hoodidx:[.1,1,-.6],sw:[-.1,.05,1],ig:[-.1,.05,1],capk:[-.1,.05,1]});
};
