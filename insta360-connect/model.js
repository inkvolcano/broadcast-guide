/* Insta360 Connect, 3D model. Published size: 685 x 77 x 86.1 mm without the desk stand.
   Places are measured in the drawings on pages 6 to 8 of the QuickStart Guide; colors, lenses, fabric and the closed lens from Insta360's product photos.
   All numbers are millimetres. y = 0 is the underside of the bar, z = 0 the back of the bar, +z is the front with the cameras. */
const CN={door:{open:'Privacy Mode on',close:'Privacy Mode off',set(){}}};
CN.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,40.2*.05,-1.6);root.scale.setScalar(.05);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.15,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const DARK=mk('#16181a',{roughness:.55}),BLACK=mk('#0a0b0c',{roughness:.35}),CASE=mk('#54575c',{roughness:.38,metalness:.65}),SEAM=mk('#050506',{roughness:.9}),PIT=mk('#020203',{roughness:1}),METAL=mk('#6c7076',{roughness:.3,metalness:.8}),RING=mk('#d9dcdf',{roughness:.18,metalness:.85}),STAND=mk('#2b2d31',{roughness:.4,metalness:.6}),GLASS=mk('#06120f',{roughness:.05,metalness:.5}),GOLD=mk('#c9a869',{metalness:.9,roughness:.3});
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(p,r=.2,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),!!closed,'catmullrom',.02),Math.max(40,p.length*3),r,5,!!closed),m);
 const rr=(w,h,r,x=0,y=0,n=10)=>{const o=[];r=Math.max(r,.01);for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([x+a*(w/2-r)+r*Math.cos(t),y+b*(h/2-r)+r*Math.sin(t)])}return o};
 const circ=(r,x=0,y=0,n=96)=>[...Array(n)].map((_,i)=>[x+r*Math.cos(i*2*PI/n),y+r*Math.sin(i*2*PI/n)]),ell=(a,b,x=0,y=0,n=64)=>[...Array(n)].map((_,i)=>[x+a*Math.cos(i*2*PI/n),y+b*Math.sin(i*2*PI/n)]);
 const flat=(p,m,z=0,holes=[],uv)=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ShapeGeometry(s,24),a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++){if(uv)u.setXY(i,a.getX(i)/uv,a.getY(i)/uv);a.setZ(i,z)}g.computeVertexNormals();return k.mesh(g,m)};
 /* stack of outlines [z, outline] */
 const skin=(rows,m,uv)=>{let L=[0];const c=rows[0][1],n=c.length;for(let i=0;i<n;i++)L.push(L[i]+Math.hypot(c[(i+1)%n][0]-c[i][0],c[(i+1)%n][1]-c[i][1]));let s=0;const U=rows.map(([z],j)=>{if(j)s+=Math.hypot(z-rows[j-1][0],rows[j-1][2]!=null?rows[j][2]-rows[j-1][2]:0);return L.map(l=>[l/(uv||1),s/(uv||1)])});return grid(rows.map(([z,p])=>[...p,p[0]].map(q=>[q[0],q[1],z])),m,U)};
 /* solid of revolution around z: [[radius, z], ...] */
 const lathe=(p,m,n=96)=>grid(p.map(([r,z])=>[...Array(n+1)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n),z])),m);
 /* profile [z, y] pulled along x */
 const bar=(p,x0,x1,m)=>{const g=new T.ExtrudeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q))),{depth:x1-x0,bevelEnabled:false,curveSegments:16}),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setXYZ(i,x0+a.getZ(i),a.getY(i),a.getX(i));g.deleteAttribute('normal');g.computeVertexNormals();return k.mesh(g,m)};
 const block=(w,h,z0,z1,r,m,e=.8)=>{const o=new T.Group;o.add(skin([[z0,rr(w-2*e,h-2*e,r-e)],[z0+e*.3,rr(w-e*.6,h-e*.6,r-e*.3)],[z0+e,rr(w,h,r)],[z1-e,rr(w,h,r)],[z1-e*.3,rr(w-e*.6,h-e*.6,r-e*.3)],[z1,rr(w-2*e,h-2*e,r-e)]],m),flat(rr(w-2*e,h-2*e,r-e),m,z1),flat(rr(w-2*e,h-2*e,r-e),m,z0));return o};
 const icon=(n,s,c)=>{const e=document.createElement('canvas');e.width=e.height=160;CNS.I[n](e.getContext('2d'),80,80,128,c);const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(s*1.25,s*1.25),new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;return m};

 /* ---------------- fabric body ---------------- */
 const W=685,H=65,Y=H/2,F=70.1,R=13,Z1=15.8;
 const wv=document.createElement('canvas');wv.width=wv.height=256;{const c=wv.getContext('2d');let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;c.fillStyle='#101114';c.fillRect(0,0,256,256);for(let y=0;y<32;y++)for(let x=0;x<32;x++){const v=rnd(),l=v>.72?62+v*38:v>.35?36:22;c.fillStyle=`rgb(${l},${l+2},${l+7})`;c.beginPath();c.ellipse(x*8+(y%2?6:2),y*8+4,2.7,3.6,(x+y)%2?.7:-.7,0,7);c.fill()}}
 const wt=new T.CanvasTexture(wv);wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.encoding=T.sRGBEncoding;wt.anisotropy=16;const CLOTH=new T.MeshStandardMaterial({map:wt,roughness:.95,metalness:0,side:T.DoubleSide,shadowSide:T.BackSide});
 /* no fabric inside the camera housing */
 CLOTH.onBeforeCompile=q=>{q.vertexShader='varying vec3 vP;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');q.fragmentShader='varying vec3 vP;\n'+q.fragmentShader.replace('#include <clipping_planes_fragment>','if(vP.z>55.&&length(vec2(max(abs(vP.x)-35.,0.),vP.y-45.))<30.5)discard;\n#include <clipping_planes_fragment>')};
 const body=new T.Group;root.add(body);
 {const rows=[[Z1,rr(W,H,14,0,Y),0],[F-R,rr(W,H,14,0,Y),0]];for(let i=1;i<=10;i++){const a=i/10*PI/2,o=R*(1-Math.cos(a));rows.push([F-R+R*Math.sin(a),rr(W-2*o,H-2*o,14-o,0,Y),o])}for(const m of [skin(rows,CLOTH,15),flat(rows.at(-1)[1],CLOTH,F,[],15)]){m.receiveShadow=false;body.add(m)}}
 /* height of the front skin at a point of the front view */
 const sz=(x,y)=>{const qx=Math.abs(x)-(W/2-14),qy=Math.abs(y-Y)-(Y-14),d=Math.min(Math.max(qx,qy),0)+Math.hypot(Math.max(qx,0),Math.max(qy,0))-14,i=Math.max(0,-d);return i>=R?F:F-R+Math.sqrt(Math.max(0,R*R-(R-i)**2))};
 const decal=(x,y,w,h,r,off,m,n=120,uv)=>{const rows=[],U=[];for(let j=0;j<=12;j++){const t=-Math.cos(PI*j/12)*h/2,ins=Math.max(0,Math.abs(t)-(h/2-r)),x0=w/2-r+Math.sqrt(Math.max(0,r*r-ins*ins)),row=[],u=[];for(let i=0;i<=n;i++){const q=(2*i/n-1)*x0;row.push([x+q,y+t,sz(x+q,y+t)+off]);u.push([q/w+.5,t/h+.5])}rows.push(row);U.push(u)}return grid(rows,m,uv?U:null)};
 body.add(decal(0,6.6,666,6.6,3.28,.12,mk('#050607',{roughness:.22}),400));
 /* light: thin line in the black strip, pointed at both ends */
 {const o=new T.Group,g=new T.Group,L=mk('#19cfe6',{name:'LIGHT',emissive:'#19cfe6',emissiveIntensity:.8}),n=80,rows=[-1,1].map(s=>[...Array(n+1)].map((_,i)=>{const x=(2*i/n-1)*82,y=6.5+s*.75*Math.sqrt(Math.max(0,1-(x/82)**2));return [x,y,sz(x,y)+.3]}));g.add(grid(rows,L));o.add(g);const h=decal(0,6.5,170,6,2.9,.2,mk('#060708',{roughness:.22}),100);o.add(h);body.add(o);k.part('indicator-light',o,{n:[0,-.05,1],at:[0,6.5,F-3],zoom:12})}
 /* name badge, plain letters */
 {const t=k.text('Insta360 Connect',{h:3.1,color:'#c9ccd0'});body.add(decal(304,46,41,6.5,.6,.25,mk('#17181a',{roughness:.4}),20));const q=t.geometry.parameters;put(body,t,304,46,F+.4)}

 /* ---------------- back ---------------- */
 body.add(block(W,H,0,Z1,14,DARK).translateY(Y),line([...rr(W+.1,H+.1,14,0,Y)].map(p=>[...p,Z1]),.3,SEAM,1));
 const rear=new T.Group;body.add(rear);rear.position.set(0,32.55,0);rear.rotation.y=PI; /* x now runs to the right as seen from behind */
 {const w=208,h=60.5,e=2.5,o=[[w/2,-h/2],[w/2,h/2-5],...[...Array(9)].map((_,i)=>{const a=i/8*PI/2;return [w/2-5+5*Math.cos(a),h/2-5+5*Math.sin(a)]}),...[...Array(9)].map((_,i)=>{const a=PI/2+i/8*PI/2;return [-w/2+5+5*Math.cos(a),h/2-5+5*Math.sin(a)]}),[-w/2,-h/2]],sc=q=>o.map(([x,y])=>[x*(1-q/w*2),y*(1-q/h*2)]);
  const B=new T.Group;B.add(skin([[-.5,o],[9-e,o],[9-e*.6,sc(e*.12)],[9-e*.2,sc(e*.5)],[9,sc(e)]],DARK),flat(sc(e),DARK,9),line([[-w/2+.2,9.05,0],[w/2-.2,9.05,0]].map(([x,z])=>[x,9.05,z]),.18));rear.add(B)}
 const hd=()=>{const o=new T.Group,P=(a,b)=>[[-a,b],[a,b],[a,-b*.25],[a*.8,-b],[-a*.8,-b],[-a,-b*.25]];o.add(flat(P(7.7,3.2),METAL,.1,[P(6.9,2.5).reverse()]),flat(P(6.9,2.5),PIT,.05),flat(rr(10.6,1.3,.2,0,.5),mk('#2b2d30'),.12));return o};
 const ua=()=>{const o=new T.Group;o.add(flat(rr(15,6.7,.6),METAL,.1,[rr(13.4,5.3,.4).reverse()]),flat(rr(13.4,5.3,.4),PIT,.05),flat(rr(11.6,1.9,.2,0,1),mk('#2b2d30'),.12));for(const x of [-3.6,-1.2,1.2,3.6])o.add(flat(rr(1.2,.9,.1,x,.55),GOLD,.16));return o};
 const uc=()=>{const o=new T.Group;o.add(flat(rr(10.2,4.2,2.1),METAL,.1,[rr(8.9,2.9,1.44).reverse()]),flat(rr(8.9,2.9,1.44),PIT,.05),flat(rr(6.4,.8,.2),mk('#3c3f43'),.12));return o};
 const et=()=>{const P=q=>[[-4.9+q,-4+q],[4.9-q,-4+q],[4.9-q,3-q],[2.9-q,3-q],[2.9-q,4.4-q],[-2.9+q,4.4-q],[-2.9+q,3-q],[-4.9+q,3-q]],o=new T.Group;o.add(flat(P(0),METAL,.1,[P(.7).reverse()]),flat(P(.7),PIT,.05));for(let i=0;i<8;i++)o.add(flat(rr(.35,2,.05,-2.8+i*.8,-2),GOLD,.12));return o};
 const pw=()=>{const o=new T.Group;o.add(k.ring(3.4,2.5,.6,METAL),k.cyl(2.5,.1,PIT),k.cyl(.8,.5,METAL));return o};
 for(const [id,x,f] of [['usb-c',-86.6,uc],['usb-2',-62.6,ua],['usb-3',-35.2,ua],['hdmi-in',-9.7,hd],['hdmi-2',16.6,hd],['hdmi-1',44.3,hd],['ethernet',68.8,et],['power-in',89.9,pw]]){const o=f();put(rear,o,x,18.8,9.05);k.part(id,o,{n:[-.15,.12,1],at:[0,0,0],zoom:7})}

 /* buttons on the right end, seen from the front */
 {const e=new T.Group;e.rotation.y=PI/2;put(body,e,W/2,0,8.1);for(const [id,y,h,s] of [['bluetooth-button',46.4,12.8,1],['power-button',25,22,0]]){const o=new T.Group;o.add(flat(rr(9.4,h+.8,4.7),PIT,.08),block(8.6,h,-.6,.9,4.3,mk('#1d1f22',{roughness:.5}),.35));
   const c=s?mk('#c9ccd0'):mk('#b5161b');if(s)o.add(line([[-1.4,-1.5,1],[1.4,1.3,1],[0,2.9,1],[0,-2.9,1],[1.4,-1.5,1],[-1.4,1.3,1]],.14,c));else o.add(line([...Array(25)].map((_,i)=>{const a=PI/2+.55+i/24*(2*PI-1.1);return [2*Math.cos(a),2*Math.sin(a),1]}),.16,c),line([[0,.5,1],[0,2.6,1]],.16,c));
   put(e,o,0,y,0);k.part(id,o,{press:1,n:[.2,.1,1],at:[0,0,0],zoom:7})}}

 /* ---------------- camera housing ---------------- */
 const cam=new T.Group;root.add(cam);const CX=34.2,CY=45,BF=77.1;
 {const st=q=>rr(134-2*q,64-2*q,32-q,0,CY,24),rows=[[42.5,st(13)]];for(let i=1;i<=8;i++){const a=i/8*PI/2;rows.push([54-11.5*Math.cos(a),st(13*(1-Math.sin(a)))])}rows.push([BF-1.4,st(0)],[BF-.6,st(.4)],[BF-.2,st(1.1)],[BF,st(1.8)]);
  cam.add(skin(rows,CASE),flat(st(1.8),mk('#0c0d0f',{roughness:.3,metalness:.3}),BF,[circ(28.2,-CX,CY).reverse(),circ(28.2,CX,CY).reverse()]))}
 /* wide-angle camera */
 {const o=new T.Group;put(cam,o,-CX,CY,BF);o.add(lathe([[28.2,0],[28.1,.25],[27.5,.25],[27.4,-.1]],RING),lathe([[27.4,-.1],[26,-.8],[23.2,-2.6]],METAL),lathe([[23.2,-2.6],[17.5,-2.7]],mk('#17181b',{roughness:.5})));
  const rd=[];for(let i=0;i<=7;i++){rd.push([17.5-i*.78,-2.7-i*.55],[17.5-i*.78-.45,-2.7-i*.55-.05])}o.add(lathe(rd,mk('#3a3d42',{roughness:.35,metalness:.6})),lathe([[11.6,-6.6],[11.3,-7.4],[8.6,-7.9]],BLACK),lathe([[8.6,-7.9],[7.5,-6.6],[5.5,-5.6],[3,-5],[0,-4.8]],GLASS),lathe([[5.2,-5.35],[4.7,-5.2]],mk('#174a3f',{roughness:.1})),lathe([[2.4,-4.8],[0,-4.7]],mk('#081c2a',{roughness:.05})));
  const arc=(s,up)=>{const A=[...s],w=c=>/[ .:/1"]/.test(c)?.062:/[mMOWCS]/.test(c)?.13:.098;let t=A.reduce((a,c)=>a+w(c),0),a=-t/2;for(const c of A){a+=w(c)/2;if(c!=' '){const m=k.text(c,{h:1.9,color:'#cfd2d5'}),q=up?PI/2-a:-PI/2+a;m.position.set(20.4*Math.cos(q),20.4*Math.sin(q),-2.5);m.rotation.z=up?q-PI/2:q+PI/2;o.add(m)}a+=w(c)/2}};arc('Insta360 1/1.3" CMOS',1);arc('4K 30fps F2.4 16mm',0);
  /* cover that closes the lens in Privacy Mode */
  const s=new T.Group;s.add(flat(circ(11.4),mk('#26282b',{roughness:.5}),-3.9),lathe([[11.4,-3.9],[11.4,-6.4]],DARK),line([...Array(41)].map((_,i)=>{const a=.42+i/40*(2*PI-.84);return [8.6*Math.cos(a),8.6*Math.sin(a),-3.85]}),.32,PIT),flat(rr(9,6.6,.4,14.2,0),mk('#26282b',{roughness:.5}),-3.9),flat(circ(3.3),mk('#a50f14',{roughness:.5}),-3.8));o.add(s);CN.shut=s;
  k.part('wide-camera',o,{n:[-.12,.08,1],at:[0,0,0],zoom:11})}
 /* telephoto camera on a gimbal */
 {const o=new T.Group;put(cam,o,CX,CY,BF);o.add(lathe([[28.2,0],[28.1,.25],[27.5,.25],[27.4,-.1]],RING));const rd=[];for(let i=0;i<=5;i++)rd.push([27.4-i*.75,-.1-i*.7],[27.4-i*.75-.4,-.1-i*.7-.05]);rd.push([23.5,-4.2]);o.add(lathe(rd,mk('#3a3d42',{roughness:.35,metalness:.6})),lathe([[23.5,-4.2],[23.5,-22],[0,-22]],PIT));
  const G=mk('#474b51',{roughness:.35,metalness:.55}),b=new T.Group;b.add(skin([[-26,rr(26,1,.5)],[-8,rr(26,1,.5)]],G));
  o.add(put(new T.Group,block(4.7,28,-23,-9,2,G,.7),12.45,-5,0).parent,put(new T.Group,block(27.2,6.2,-24,-8,1.5,G,.7),1.1,-19.2,0).parent);
  const h=new T.Group;put(o,h,-1.2,-1.4,-15);h.add(block(22.6,21,-9,9,4.5,G,1.2),flat(rr(18.6,12.6,3,0,2.2),BLACK,9.1));const l=new T.Group;put(h,l,.4,2.9,9.1);l.add(lathe([[4.2,.05],[4.1,.7],[3.3,.8],[3.1,.3]],METAL),lathe([[3.1,.3],[1.6,.55],[0,.65]],GLASS));const t=k.text('4K 30fps F2.0',{h:1.05,color:'#a9adb2'});put(h,t,.4,-2.9,9.2);
  for(let i=0;i<9;i++){const q=k.box(1.1,1,3.4,mk('#33363a'));put(h,q,-7.6+i*1.9,10.6,-7.2)}CN.head=h;
  k.part('gimbal-camera',o,{n:[-.1,.08,1],at:[0,0,0],zoom:11})}
 /* privacy switch */
 {const o=new T.Group;put(cam,o,0,77.02,65.8);const f=new T.Group;f.rotation.x=-PI/2;o.add(f);f.add(flat(rr(14.6,4.9,2.44),PIT,.06),line(rr(14.6,4.9,2.44).map(p=>[...p,.05]),.12,SEAM,1),flat(circ(1.1,-4.35,0),mk('#a50f14',{roughness:.5}),.1));const s=new T.Group;f.add(s);s.add(block(8.6,4,-.3,.7,1.98,mk('#3a3d41',{roughness:.4,metalness:.5}),.3),put(new T.Group,k.box(.9,3.9,1.3,CASE),0,0,.65).parent);CN.knob=s;k.part('privacy-switch',o,{n:[0,1,.75],at:[0,0,0],zoom:6})}
 CN.door.set=q=>{CN.knob.position.x=-2.85+5.7*q;CN.shut.visible=q>.5;CN.head.rotation.x=q*PI/2;root.traverse(m=>{if(m.material?.name=='LIGHT'){m.material.color.set(q>.5?'#f0322d':'#19cfe6').convertSRGBToLinear();m.material.emissive.set(q>.5?'#f0322d':'#19cfe6').convertSRGBToLinear()}})};

 /* ---------------- behind the fabric ---------------- */
 {const o=new T.Group;const C=mk('#26c6a6',{emissive:'#26c6a6',emissiveIntensity:.45});for(const x of [-230,-190,-150,-112,105,142,169,186,195,204,212,231,256,290]){o.add(flat(circ(2.1,x,19,24),C,F+.25),flat(circ(3.4,x,19,24),C,F+.2,[circ(2.9,x,19,24).reverse()]))}body.add(o);k.part('microphones',o,{n:[.1,.15,1],at:[190,19,F],zoom:17});k.extra('inside',o);
  const s=new T.Group,G=mk('#c9ab72',{metalness:.5});s.add(line([...rr(66,46,3,-268,35)].map(p=>[...p,F+.1]),.4,G,1),line(ell(23,20.5,-268,35).map(p=>[...p,F+.1]),.4,G,1),line(ell(8,8,-268,35).map(p=>[...p,F+.1]),.3,G,1));body.add(s);k.part('speaker',s,{n:[-.1,.15,1],at:[-268,35,F],zoom:13});k.extra('inside',s)}

 /* ---------------- desk stand ---------------- */
 {const o=new T.Group;root.add(o);const HZ=21.7,HY=-6.3;
  const q=[[15.4,-.1],[56.5,-.1],[56.1,-2.4],[54.6,-4.4],[52.4,-5.8],[49.6,-6.3],[27,-6.3],[15.4,-6.3]];o.add(bar(q,-99.5,99.5,STAND));
  const c=k.cyl(6.8,195,STAND);c.rotation.y=PI/2;put(o,c,-97.5,HY,HZ);for(const s of [-1,1]){const d=new T.Group;d.rotation.y=s*PI/2;put(d,k.ring(5.4,4.9,.2,SEAM),0,0,.02);d.add(flat(rr(.9,6,.2),SEAM,.1));put(o,d,s*97.6,HY,HZ);for(const x of [82.5]){const r=k.cyl(6.86,.5,SEAM);r.rotation.y=PI/2;put(o,r,s*x-.25,HY,HZ)}}
  o.add(bar([[15.1,-5.5],[-.45,-30.4],[-2.2,-32.6],[-4.8,-34.2],[-8.5,-35.2],[-12.9,-35.5],[-12.9,-36.4],[8,-36.4],[7,-35.5],[5.2,-34],[4.1,-32.2],[4.3,-30.2],[16.9,-10.6]],-82.5,82.5,STAND));
  o.add(bar([[64,-35.9],[63.6,-35.5],[-13.2,-35.5],[-13.6,-35.9],[-13.6,-39.8],[-13.2,-40.2],[63.6,-40.2],[64,-39.8]],-132,132,STAND));
  k.part('desk-stand',o,{n:[.25,.2,1],at:[0,-20,45],zoom:20});k.extra('stand',o);
  const s=new T.Group;o.add(s);for(const x of [-77,77]){const f=new T.Group;f.rotation.x=PI/2;put(s,f,x,-6.35,43);f.add(flat(ell(11,4.9),PIT,.03),k.ring(4.4,3.9,.5,METAL),k.cyl(3.9,.4,METAL),flat(rr(7.6,1,.1),PIT,.48))}k.part('stand-screws',s,{n:[.1,-.8,1],at:[77,-6.3,43],zoom:9})}

 /* ---------------- remote control: drawn from the front, lying on the table ---------------- */
 {const r=new T.Group;r.scale.setScalar(.05);r.rotation.x=-PI/2;const base=k.group(null,0,0,0);put(base,r,11.5,.02,12);k.extra('remote',base);
  const s=.10256,X=px=>(px-476)*s,Yp=py=>81.9-(py-94)*s,B=mk('#1a1c1f',{roughness:.6}),PN=mk('#0c0d0f',{roughness:.35}),INK='#d5d8db',LN=mk('#3a3d42',{roughness:.7}),Z=12.02;
  r.add(block(40,163.8,0,12,9.2,B,1.6));r.add(line(rr(34.5,67.8,6.2,X(476),(Yp(121)+Yp(782))/2).map(p=>[...p,12.05]),.16,LN,1));
  const key=(id,x0,y0,x1,y1,ic,ix,iy,sz=4.4)=>{const o=new T.Group,w=Math.abs(X(x1)-X(x0))-.5,h=Math.abs(Yp(y1)-Yp(y0))-.5;o.add(flat(rr(w,h,1.2,(X(x0)+X(x1))/2,(Yp(y0)+Yp(y1))/2),PN,Z+.05));if(ic)put(o,icon(ic,sz,INK),X(ix),Yp(iy),Z+.12);r.add(o);k.part(id,o,{press:1,n:[0,-.35,1],at:[X(ix),Yp(iy),12],zoom:7});return o};
  key('r-menu',311,124,476,224,'menu',394,173);key('r-whiteboard',476,124,641,224,'board',556,177,4.9);
  {const o=key('r-navigation',311,224,641,571,null,349,397);for(const [x,y] of [[476,270],[349,397],[603,397],[476,524]])o.add(flat(circ(.5,X(x),Yp(y),16),mk(INK),Z+.12))}
  {const o=new T.Group;o.add(put(new T.Group,block(16.3,16.3,0,.6,5.2,PN,.3),X(476),Yp(397),Z).parent,line(rr(16.4,16.4,5.2,X(476),Yp(397)).map(p=>[...p,Z+.12]),.14,LN,1));r.add(o);k.part('r-ok',o,{press:1,n:[0,-.35,1],at:[X(476),Yp(397),12],zoom:7})}
  key('r-back',311,571,465,679,'back',394,622);key('r-mute',311,679,465,779,'mute',393,730,5);key('r-zoom-in',487,571,641,679,'plus',562,622,4.9);key('r-zoom-out',487,679,641,779,'minus',562,728,4.9);
  r.add(put(new T.Group,block(2.2,17.7,0,.7,1.1,mk('#2a2d31'),.25),X(476),Yp(679),Z).parent);
  for(const [id,x,i] of [['r-group',356,'group'],['r-speaker',476,'speaker'],['r-gallery',595,'gallery']]){const o=new T.Group;o.add(k.cyl(5,.6,PN),k.ring(5.15,4.95,.3,LN));put(o,icon(i,5.6,INK),0,0,.66);put(r,o,X(x),Yp(902),Z-.05);k.part(id,o,{press:1,n:[0,-.35,1],at:[0,0,0],zoom:6})}
  put(r,k.text('Insta360',{h:3.2,color:INK}),X(476),Yp(1560),Z+.05);
  for(const [id,y] of [['r-volume-up',437],['r-volume-down',516]]){const o=new T.Group;o.rotation.y=PI/2;put(r,o,20,Yp(y),6);o.add(flat(rr(3,6.4,1.45),mk('#34373c'),.1),line(rr(3,6.4,1.45).map(p=>[...p,.1]),.1,SEAM,1));k.part(id,o,{press:1,n:[.5,.3,1],at:[0,0,0],zoom:6})}
  {const o=uc();o.scale.setScalar(.95);o.rotation.x=PI/2;put(r,o,0,-81.95,6);k.part('r-usb-c',o,{n:[.2,.35,1],at:[0,0,0],zoom:6})}}
 CN.door.set(0);
};
