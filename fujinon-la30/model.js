/* Fujinon LA30x7.8BRM-XB2: 3D model. Sizes in mm, measured in the outline drawing of the manual (PDF p. 45). s = distance in front of the mount face.
   Building blocks: ../fujinon-shared/lens3d.js. Drive unit: ../fujinon-shared/drive.js with o.la (no focus knob, no speed knob, F.f switch and lamp). 1 unit = 20 mm. */
window.LA30_MODEL=k=>{
const H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,plate,txt,line,dot,F,loft,rr,at,scr,C,turn,gear,knurl,ribs,relief,smooth,fit,figs,layOn}=H,pt=(n,ob,x)=>k.part(n,ob,x);
const blk=k.mat('#1a1b1d',{roughness:.5,metalness:.25}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),rub=k.mat('#1c1d1f',{roughness:.82}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),grn=k.mat('#4a9a3c',{roughness:.45}),hole=k.mat('#030303',{roughness:1}),lime='#8fd45a',L=190;
const cam=G(k.scene,0,-2,-103),bar=G(cam);
/* mount */
turn(bar,[[-10,14.8],[-10,17.1],[-9.6,17.5],[-3,17.5]],blk2);turn(bar,[[-6,0],[-6,14],[-10,14.8]],dk);
{const g=new T.SphereGeometry(26*S,40,16,0,2*PI,0,Math.asin(14/26));g.rotateX(-PI/2);put(bar,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,14.9)}
const flan=G(bar);turn(flan,[[-3,17.4],[-3,20.6],[-2.6,21],[0,21]],sil);turn(flan,[[0,20.8],[0,26.8],[.3,27.1],[1.7,27.1],[2,26.8],[2,25.4]],sil);turn(flan,[[2,25],[2,25.6],[8.4,25.7],[8.4,35.4],[8.8,36],[9.6,36.8]],blk);
for(const a of [90,-30,210])turn(flan,[[-3,20.8],[-3,25],[-2.6,25.4],[-1.6,25.4],[-1.5,20.8]],sil,20,(a-18)*deg,(a+18)*deg);
{const p=F(flan,0,23,0,[-1,0,0],[0,1,0]);put(p,cyl(1.5,2.4,sil,{top:1.3}),0,0,0);pt('pin',p,{zoom:3.4,at:[0,0,2*S]})}
{const f=F(flan,0,0,8.4,[-1,0,0],[0,1,0]);for(const [x,y] of [[-.3,31.6],[26,18.4],[26,-19],[-.4,-32],[-24,-21.6],[-26.2,18]]){put(f,cyl(2.7,.15,hole),x,y,0);put(f,cyl(2.2,.4,nik),x,y,.05);put(f,cyl(1,.05,hole,{seg:6}),x,y,.45)}}
pt('mount',flan,{zoom:6,n:[.35,.1,-1],at:[1.2,.6,0]});
/* rear barrel */
turn(bar,[[9.6,36.6],[10.2,37],[10.3,36.2],[10.7,37.2],[13,37.3],[14.4,38.5],[50.3,38.5],[50.4,38],[50.5,39.1],[55.6,39.1],[55.7,38.6]],blk,144);
{const c=F(bar,38.5,0,32.5,[0,0,-1],[0,1,0]);fit(c,.12,'30',-11.6,-4.8,0,5.4);fit(c,.12,'x7.8',-4.2,3.6,-1.3,3.2);fit(c,.12,'4K',6.6,11.2,-1.3,3.2);for(const t of c.children.slice())layOn(bar,t)}
/* iris ring */
const irr=G(bar);turn(irr,[[55.7,38.6],[55.8,39.3],[58.8,39.4],[58.9,39.1],[59.1,40.4],[59.4,40.7],[63,40.7],[63.3,40.4],[63.4,39.4]],blk,144);figs(irr,[['1.9',19.4],['2.8',8.8],['4',0],['5.6',-9],['8',-17.8],['11',-27],['16',-36],['C',-49]],57.3,39.4,2.5);pt('iris',irr,{zoom:5,n:[1,.35,0],at:[39.4*S,2*S,59*S]});
/* fixed bands with the index line and the holes */
const fx=G(bar);turn(fx,[[63.4,39.4],[63.6,39.8],[74.8,39.8],[75,39.3]],blk,144);turn(fx,[[95.5,39.3],[95.7,39.7],[104.9,39.7],[105.1,39.2]],blk,144);
{const c=G(bar);line(C(c,69.3,30,39.8),[[0,-5.4],[0,5.4]],.6,.1);line(C(c,100.3,30,39.7),[[0,-4.5],[0,4.5]],.6,.1);pt('index',c,{zoom:4.4,n:[1,.6,0],at:[34.4*S,19.9*S,69*S]})}
{const c=G(bar);{const g=C(c,101,0,39.7);g.add(ring(3.2,2.3,.4,blk));put(g,cyl(2.3,.08,hole),0,0,.03);put(g,ring(1.7,1.3,.14,nik),0,0,.05)}for(const a of [-35.5,-70]){const g=C(c,101,a,39.7);g.add(ring(1.7,1.4,.06,hole));put(g,cyl(1.4,.05,hole),0,0,.02)}{const g=C(c,109,92,40);g.add(cyl(2.8,.1,blk2))}pt('modhole',c,{zoom:4.4,n:[1,-.4,0],at:[39.7*S,0,101*S]})}
/* zoom ring */
const zr=G(bar);turn(zr,[[75,39.2],[75.2,40],[80.6,40.2],[80.7,39.6],[91.3,39.6],[91.4,41.4],[91.7,42.7],[95.1,42.7],[95.4,42.3],[95.5,39.3]],blk,144);figs(zr,[['7.8',30],['15',60],['30',77],['60',90.5],['120',104.5],['234',120]],78.4,40.2,2.6);
relief(zr,[[80.6,40],[91.4,40.3]],80.6,91.4,22,1000,(s,t)=>{let d=((t/deg+15.5)%360+360)%360;d=Math.min(d,360-d);if(d<6.6)return 0;if(Math.abs(((t/deg-30)%360+540)%360-180)<4.6)return 0;let x=((t/deg)/7.2)%1;if(x<0)x+=1;x=Math.min(x,1-x)*7.2*deg*40;const y=Math.max(0,82.9-s),D=Math.hypot(x,y)-1.25;return .8*(1-smooth(-.25,.35,D))},rub);
{const q=C(zr,85.8,-15.5,39.9);q.add(plate(rr(4.9,6.1,4.8),.7,blk,.2));put(q,plate(rr(3.4,5.6,3.3),.15,hole,.03),0,-.2,.68);pt('zoomhole',q,{zoom:3.6});
 const v=C(zr,86.8,30,39.6);v.add(cyl(4.6,1,blk));put(v,cyl(2.5,5,blk2),0,0,1);put(v,cyl(3.3,8.6,rub),0,0,5);put(v,cyl(3.3,1,rub,{top:2.6}),0,0,13.6);pt('zoomlever',v,{zoom:4.4,at:[0,0,.5]})}
pt('zoomring',zr,{zoom:5.5,n:[1,.2,0],at:[40.4*S,-1*S,84*S]});
/* focus ring with the scales; it carries a narrow toothed band */
const fr=G(bar);turn(fr,[[105.1,39.2],[105.3,39.8],[113.3,40.3],[113.5,40]],blk,144);const m=[['m',35],['∞',27],['10',13.7],['5',0],['3',-14.5],['2',-31.6],['1.5',-46.5],['1.2',-59],['1',-71]];figs(fr,m,107.3,39.9,2.7);figs(fr,[['ft',35],['∞',27],['30',12],['15',-1.5],['10',-14],['7',-28.7],['5',-46],['4',-59],['3.3',-73]],110.5,40.1,2.7,lime);
gear(fr,113.5,117.5,41.2,42.3,150,blk2,.2);turn(fr,[[113.5,39.8],[113.5,41.4]],blk2);turn(fr,[[117.5,41.4],[117.5,39.8]],blk2);
pt('focus',fr,{zoom:5.5,n:[1,.2,0],at:[40.2*S,-3*S,110*S]});
/* focus ring A: finger ribs and a toothed band; it slides 3 mm forward for macro */
turn(bar,[[117.4,39.8],[143,40.2]],hole,96);turn(bar,[[141.4,42.4],[141.4,43.2],[144.3,43.2]],grn,144);
const fa=G(bar);gear(fa,118.2,124,42.7,43.9,170,blk2,.2);turn(fa,[[118.2,40.4],[118.2,42.9]],blk2);turn(fa,[[124,42.9],[124.1,42.4],[126.4,42.5],[126.5,43.4],[128,43.5]],blk,144);ribs(fa,[[127,43.4],[143,43.4]],129.2,142.1,34,4.6,rub,{d:.75,gw:.55,ns:34});turn(fa,[[143.2,43.4],[143.2,40.6]],blk2);
pt('ringa',fa,{zoom:5.5,n:[1,.2,0],at:[43.6*S,-3*S,133*S]});{const g=G(bar);g.add(new T.Group);put(g,ring(43.32,43.2,1.05,grn),0,0,143.25);pt('green',g,{zoom:4.6,n:[1,.35,0],at:[43.4*S,6*S,143.8*S]})}
/* front barrel */
turn(bar,[[144.3,41],[144.3,46],[144.6,46.3],[153,46.4],[155,47],[160.9,51.7],[161.3,51.9],[161.4,51.4],[161.6,51.9],[168.4,51.9],[169,50.5],[172,49.4],[172.1,49],[L-.4,49],[L,48.6],[L,47.4]],blk,160);
{const c=G(bar);const t=txt('PROFESSIONAL LENS 4K',2);t.scale.x*=1;const g=C(c,165.6,-3,51.95);fit(g,.12,'PROFESSIONAL LENS 4K',-14,14,0,2.1);layOn(bar,g.children[0]);const d=C(bar,166,90,51.95);d.add(ring(.95,.7,.1,k.mat(ink)));pt('hoodidx',d,{zoom:3.4});
 const w=C(bar,165.6,58,51.95);fit(w,.12,'MACRO/SERVO',-8.6,8.6,0,2);layOn(bar,w.children[0]);const a=C(bar,165,45.5,51.95);line(a,[[0,-2],[0,2.6]],.25,.12);line(a,[[0,2.6],[-1.4,1.2],[0,1.2]],.25,.12);pt('mark',w,{zoom:4})}
/* front glass */
{const g=38.25,V={L},front=47.4,Rg=g*2,Hh=Rg-Math.sqrt(Rg*Rg-g*g),z0=L-7,q=[[L,front]];for(let i=0;i<=4;i++)q.push([L-.8-i,front-.9-(i%2?.5:0)]);q.push([z0+1,g+3],[z0+.4,g+1],[z0-.6,g+.2],[z0-3-Hh,g-.1]);turn(bar,q,blk2,120);
 const gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const fg=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#03060a',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.6})),top=L-1;put(bar,fg,0,0,top-Rg);
 const zq=top-Hh-.4;for(let i=0;i<8;i++){const r=g*(1-.08*i),z=zq-i*6;turn(bar,[[z,r],[z-6,r-.4],[z-6,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(bar,k.mesh(g2,k.mat('#1c3a2c',{roughness:.12,metalness:.35})),0,0,zq-52-g*.9);turn(bar,[[zq-52,.1],[zq-52,g*.6]],dk,48);pt('front',fg,{zoom:10,n:[.35,.12,1]})}
/* hood: bayonet ring that opens into an eight-sided shade */
const hood=G(bar);{const hm=k.mat('#1a1b1d',{roughness:.78,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.9}),h={hw:67,hh:56.3,ch:[52,55.8,66.6,38],cone:[[181,55.4],[191.5,66.6],[195,71],[206,95]]},N=360,e=222.5,s0=181,[cx,ch,cw,cy]=h.ch,nl=Math.hypot(ch-cy,cw-cx),nx=(ch-cy)/nl,ny=(cw-cx)/nl,dd=cx*nx+ch*ny,sm=(a,b,w)=>{const x=Math.max(0,w-Math.abs(a-b))/w;return Math.min(a,b)-x*x*w*.25};
 const R=(t,s,d=0)=>{const c=Math.abs(Math.cos(t)),q=Math.abs(Math.sin(t)),f=1-.02*(e-s)/(e-s0),bow=.025;return sm(sm((h.hw*f-d)/Math.max(c+bow*q*q,1e-4),(h.hh*f-d)/Math.max(q+bow*c*c,1e-4),.1),(dd*f-d)/(nx*c+ny*q),2.2)};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[r,s]=f(t);v.push(r*Math.cos(t)*S,r*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();hood.add(k.mesh(g,m))};
 const inv=r=>{const c=h.cone;for(let i=1;i<c.length;i++)if(r<=c[i][1])return Math.max(s0,c[i-1][0]+(c[i][0]-c[i-1][0])*(r-c[i-1][1])/(c[i][1]-c[i-1][1]));return c.at(-1)[0]},X=t=>inv(R(t,inv(h.hh))),rows=[],r2=[t=>{const s=X(t);return [R(t,s),s]}];for(let i=0;i<=22;i++)rows.push(t=>{const s=s0+(X(t)-s0)*i/22;return [Math.min(at(h.cone,s),R(t,s)),s]});for(let i=1;i<=10;i++)r2.push(t=>{const a=X(t),s=a+(e-.8-a)*i/10;return [R(t,s),s]});
 turn(hood,[[168.7,50.4],[168.7,51.9],[172,54.8],[181,55.4]],hm,160);grid(rows,hm);grid(r2,hm);grid([t=>[R(t,e-.8),e-.8],t=>[R(t,e,.3),e-.2],t=>[R(t,e,.9),e],t=>[R(t,e,1.9),e],t=>[R(t,e,2.4),e-.6]],hm);
 {const q=[],n=40,sb=L+1;for(let i=0;i<=n;i++){const s=e-.6+(sb-e+.6)*i/n;q.push(t=>[Math.min(R(t,s,2.4),Math.max(53,at(h.cone,s+3)-2.6))+(i%2?.28:0),s])}q.push(()=>[51,sb-1.4],()=>[49.2,sb-1.5]);grid(q,hi)}
 /* print on the slope: LOCK and FREE */
 const g=a=>{const t=a*deg;return F(hood,53.5*Math.cos(t),53.5*Math.sin(t),170.4,[-Math.sin(t),Math.cos(t),0],[.65*Math.cos(t),.65*Math.sin(t),.76])};
 {const l=g(98.5);put(l,txt('LOCK',2),0,0,.12);const o=g(90);o.add(ring(.8,.55,.1,k.mat(ink)));const q=g(68);q.add(ring(.8,.55,.1,k.mat(ink)));for(let a=72;a<86;a+=2)line(g(a),[[-.95,0],[.95,0]],.3,.1);const w=g(59.5);put(w,txt('FREE',2),0,0,.12);pt('hoodlock',l,{zoom:4.4,n:[-.1,1,-.6]})}
 pt('hood',hood,{zoom:13,n:[.5,.2,1],at:[64*S,0,212*S]});k.extra('hood',hood,true)}
/* saddle between the lens and the drive unit */
{const sec=(s,r,a0,a1,out)=>{const p=[];for(let i=0;i<=16;i++){const t=(a0+(a1-a0)*i/16)*deg;p.push([r*Math.cos(t),r*Math.sin(t),s])}const y0=r*Math.sin(a0*deg),y1=r*Math.sin(a1*deg);p.push([-out,Math.min(y1,-20),s],[-out,Math.max(y0,20),s]);return p},m=k.mat('#1b1c1e',{roughness:.93,metalness:0}),sd=[];
 for(const [s,a0,a1,out] of [[33.6,146,205,46],[36,143,212,48],[44,141,218,50],[50,139,222,50],[63,138,224,50]])sd.push(sec(s,s<50?38.4:39.4,a0,a1,out));bar.add(loft(sd,m,{crease:30}));
 bar.add(loft([[63.5,39.7],[74.8,39.7]].map(([s,r])=>sec(s,r,141,224,50)),m,{crease:30}));bar.add(loft([[95.6,39.6],[104.8,39.6]].map(([s,r])=>sec(s,r,141,224,50)),m,{crease:30}));
 /* skirt in front of the saddle, between the focus rings and the grip */
 bar.add(loft([[118,45.5,8,-30,50],[127,45.6,12,-38,52],[136,46,16,-42,54],[145,47.4,19,-44,58],[154,52,22,-44,63],[160,58,22,-44,68],[163,64,20,-42,70]].map(([s,u,t,b,o])=>[[-u,t-4,s],[-u,b+6,s],[-u-3,b,s],[-o-4,b-3,s],[-o-6,b+4,s],[-o-6,t-2,s],[-o-3,t+4,s],[-u-3,t,s]]),m,{crease:40}))}
/* drive unit */
const du=G(bar,0,0,-27),D=FUJI_DRIVE(k,H,du,{name:['LA30x7.8BRM-XB2'],pt,la:1}),mv=D.mv;
{const zs=90*deg,bt={},on=k.mat('#ff6a4c',{emissive:'#ff4a2c',emissiveIntensity:1}),off=mv.lamp.material;for(const id of ['ret','irisb','vtr','aux','ffsw']){const o=k.parts[id][0].obj;bt[id]=[o,o.position.clone(),new T.Vector3(0,0,1).applyQuaternion(o.quaternion)]}
 k.screens.push(s=>{const x=(s&&s.x)||{},mac=+(x.mac||0),F0=x.foc??1;zr.rotation.z=-(x.zoom??0)*zs;fr.rotation.z=(1-F0)*117*deg;fa.position.z=mac*3.2*S;fa.rotation.z=mac?(x.fa||0)*30*deg:(1-F0)*117*deg;irr.rotation.z=(10.6+(1-(x.iris??1))*68.4)*deg;
  mv.am.position.x=(x.am=='M'?-1.6:1.6)*S;mv.zsm.rotation.z=x.zsm=='S'?PI/2+.35:PI+.62;mv.ig.rotation.z=.3;mv.zmode.rotation.z=mv.zmA(0);mv.lamp.material=x.ff&&(x.blink??1)?on:off;
  mv.dip.sw1.forEach((w,i)=>w.position.x=(+(x['a'+(i+1)]??0)?1.1:-.4)*S);mv.dip.sw2.forEach((w,i)=>w.position.x=(+(x['b'+(i+1)]??(i==0?1:0))?1.1:-.4)*S);
  for(const id in bt){const [o,p,n]=bt[id];o.position.copy(p).addScaledVector(n,x.press==id?-.8*S:0)}mv.rocker.rotation.x=x.rk=='T'?-.08:x.rk=='W'?.08:0});k.screens.at(-1)({})}
H.facing({irisb:[-.3,.9,-.3],am:[-.3,.9,-.35],zsm:[.7,-.6,.1],ffsw:[.7,-.6,.1],expc:[.35,-.7,-.7],zoomc:[.35,-.8,-.5],mount:[-.25,.1,-1],pin:[-.2,.2,-1],hoodlock:[.1,1,-.7],hoodidx:[.1,1,-.6]});
};
