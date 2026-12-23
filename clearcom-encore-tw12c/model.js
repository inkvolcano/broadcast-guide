/* Clear-Com Encore TW-12C system interface, 3D model. 1 unit = 20 mm.
   Measured from Clear-Com's square-on photos: front 0.1565 mm per pixel (panel 482.6 mm wide), rear 0.1455 mm per pixel (from the 19 x 24 mm screws of the XLR connectors).
   The screws on the lid come from an angled photo, so their places are approximate. */
function buildTW12(k){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,four=true,W=414,H=43,D=185;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.42),envMapIntensity:o.metalness>.5?.8:.14,roughness:.75,metalness:.05,shadowSide:T.BackSide,...o});
 const nick=()=>mat('#a29b8c',{metalness:.85,roughness:.34,side:T.DoubleSide}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide});
 /* speckled paint: small darker and lighter spots */
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){x.fillStyle=R()<.55?'rgba(135,145,158,.34)':'rgba(255,255,255,.4)';x.beginPath();x.ellipse(R()*256,R()*256,1+R()*2,.8+R()*1.3,R()*3,0,7);x.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})();
 const PC='#374656',paint=()=>mat(PC,{roughness:.95,envMapIntensity:.05,map:tex,side:T.DoubleSide});
 /* even spots on every face: texture from position */
 const uv=o=>{o.traverse(q=>{if(!q.isMesh)return;const g=q.geometry,p=g.attributes.position,n=g.attributes.normal,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i)),s=1.15;const u=ax>ay&&ax>az?p.getZ(i):p.getX(i),v=ay>=ax&&ay>=az?p.getZ(i):p.getY(i);a[i*2]=u*s;a[i*2+1]=v*s}g.setAttribute('uv',new T.Float32BufferAttribute(a,2))});return o};
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(PI/2);return k.mesh(g,mt)};
 const satin=()=>mat('#c9c6bd',{metalness:.75,roughness:.42,side:T.DoubleSide}),gold=()=>mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide});
 const F=k.group(null,0,0,0),R=k.group(null,0,0,m(-D));R.rotation.y=PI;
 const WH='#f1f4f4',BK='#17191b';
 /* front pixels: s is 0 for System 1, 1 for System 2 (1052 pixels further) */
 const fp=(x,y)=>[(x-1549.5)*.15653,(148-y)*.15653],rp=(x,y)=>[(x-1431)*.1455,(836-y)*.1455];
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=4,x={})=>k.part(i,o,{zoom:z,...x});
 const txt=(p,q,s,x,y,h,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:WH,...o}),.07);
 /* text as wide as in the photo: a and b are the left and right pixel */
 const fit=(p,q,s,a,b,y,h,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,o),w=new T.Box3().setFromObject(e.children.length?e:e).getSize(new T.Vector3).x,to=m(Math.abs(q(b,0)[0]-q(a,0)[0]));if(w>0)e.scale.x*=to/w;return e};
 const seg=(p,q,x1,y1,x2,y2,t=.35,c=WH)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2),o=k.box(m(Math.hypot(a-d,b-e)+t*.6),m(t),m(.04),new T.MeshBasicMaterial({color:lin(c)}));o.castShadow=false;o.rotation.z=Math.atan2(e-b,d-a);return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.04))};
 const poly=(w,h)=>k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};
 /* ---- connectors; x and y in mm on the panel ---- */
 const flange=()=>lathe([[12.15,0],[12.15,1.5],[11.8,2.1],[9.9,2.1],[9.7,1.6]],blk({color:lin('#1d2022').multiplyScalar(.5)}),64);
 const body=g=>{const o=lathe([[12,-1.5],[12,-17],[11.4,-18],[0,-18]],blk({color:lin('#1b1d1f').multiplyScalar(.6)}),48);g.add(o);for(const x of [-3.2,3.2,0]){const p=k.cyl(m(.55),m(5),gold());p.position.set(m(x),x?m(2):-m(3),-m(23));g.add(p)}};
 const slits=g=>{const a=(w,h,x,y,r)=>{const e=k.box(m(w),m(h),m(.5),satin());e.position.set(m(x),m(y),m(1.95));e.rotation.z=r;g.add(e)};a(3.9,.95,0,-9.75,0);a(.8,3.1,-8.3,5,-.45);a(.8,3.1,8.3,5,.45)};
 const wall=(g,d)=>{const wl=lathe([[9.75,1.7],[9.5,-d],[0,-d]],new T.MeshBasicMaterial({color:lin('#141618'),side:T.DoubleSide}),56);wl.castShadow=false;g.add(wl)};
 const rivet=(P0,x,y,z,r=3.15)=>{const q=new T.Group;k.put(P0,q,m(x),m(y),m(z));q.add(lathe([[r,0],[r,.35],[r-.45,.6],[1.75,.6]],mat('#dcdedc',{metalness:.35,roughness:.4,side:T.DoubleSide}),32));q.add(lathe([[1.8,.55],[1.7,1.1],[1.25,1.15],[1.05,.8],[1.05,-.5]],nick(),24));const d=k.cyl(m(1.05),m(.05),mat('#6d7072'));d.position.z=m(.2);q.add(d)};
 const notch=g=>{for(const [y,w,h] of [[10.4,5,2.4],[-10.5,2,2]]){const n=k.box(m(w),m(h),m(.3),blk({color:lin('#0b0c0d')}));n.position.set(0,m(y),m(2.05));g.add(n)}};
 const male=(P0,id,x,y,fl)=>{const g=new T.Group;k.put(P0,g,m(x),m(y),0);g.add(fl());body(g);wall(g,13);if(!four)slits(g);else notch(g);const cup=lathe([[8.1,-1],[8.1,-12],[0,-12]],new T.MeshBasicMaterial({color:lin('#0b0c0d'),side:T.DoubleSide}),48);cup.castShadow=false;g.add(cup);g.add(lathe([[9.6,-1],[8.1,-1]],blk(),48));
  for(const [a,b] of [[-4,.1],[4,.1],[0,-3.7]]){const p=lathe([[1.2,-12],[1.2,-1.6],[.8,-.7],[0,-.5]],(four?mat('#a3a199',{metalness:.75,roughness:.35}):gold()),20);p.position.set(m(a),m(b),0);g.add(p)}
  const h=k.cyl(m(1.2),m(.05),dark());h.position.set(m(1.2),m(3.4),-m(11.9));g.add(h);if(!four){const la=k.box(m(3.1),m(2.8),m(.6),satin());la.position.set(0,m(9.6),m(1.7));la.rotation.x=.25;g.add(la)}P(id,g,5)};
 const female=(P0,id,x,y,fl)=>{const g=new T.Group;k.put(P0,g,m(x),m(y),0);g.add(fl());body(g);wall(g,13);if(!four)slits(g);else notch(g);
  const s=k.shape(Array.from({length:49},(_,i)=>{const a=(140+i/48*260)*PI/180;return [m(7.9*Math.cos(a)),m(Math.min(5.6,7.9*Math.sin(a)))]})),e=k.ext(s,m(12.4),blk({color:lin('#24282b').multiplyScalar(.6)}),m(.3));e.position.z=-m(12);g.add(e);
  for(const [a,b,n] of [[-4.15,-.5,'2'],[4.15,-.5,'1'],[0,-4.2,'3']]){const c=lathe([[1.9,.5],[1.8,.95],[1.45,.95],[1.4,-2]],gold(),24);c.position.set(m(a),m(b),0);g.add(c);const h=k.cyl(m(1.45),m(.05),dark());h.position.set(m(a),m(b),m(.85));g.add(h);const t=k.text(n,{h:m(1.7),w:500,color:'#4a4f53'});t.position.set(m(a?a*1.32:0),m(b+(a?2.6:3.1)),m(.8));g.add(t)}
  const kk=k.cyl(m(1.5),m(.05),dark());kk.position.set(0,m(1.6),m(.72));g.add(kk);if(!four){const sl=k.box(m(3.9),m(4),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));sl.position.set(0,m(7.9),m(.4));g.add(sl);
  const st=k.box(m(5.8),m(1.5),m(1.2),satin());st.position.set(0,m(11.3),m(2.6));g.add(st);const n2=k.box(m(4),m(2),m(.7),satin());n2.position.set(0,m(12.2),m(3.4));n2.rotation.x=.4;g.add(n2);
  const oval=(a,b)=>k.shape(Array.from({length:48},(_,i)=>{const t=i/48*PI*2,c=Math.cos(t),s=Math.sin(t);return [m(a*Math.sign(c)*Math.abs(c)**.75),m(b*Math.sign(s)*Math.abs(s)**.75)]})),tb=k.ext(oval(5.15,2.85),m(.9),satin(),m(.2));tb.position.set(0,m(14.7),m(3.7));g.add(tb);const fc=k.ext(oval(4.65,2.4),m(.05),mat('#77766f',{metalness:.6,roughness:.45}),0);fc.position.set(0,m(14.7),m(4.78));g.add(fc);const t=k.text('PUSH',{h:m(1.95),w:500,color:'#f4f2ec'});t.position.set(0,m(14),m(4.88));g.add(t)}else{const sl=k.box(m(2.9),m(4.4),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));sl.position.set(0,m(7.6),m(.2));g.add(sl)}P(id,g,5)};
 /* brushed steel */
 const brush=(()=>{const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');x.fillStyle='#d9dcdc';x.fillRect(0,0,256,256);let r=11;const Q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<900;i++){x.fillStyle=Q()<.5?'rgba(110,116,120,.16)':'rgba(255,255,255,.22)';const X=Q()*256,Y=Q()*256,w=60+Q()*150,h=.7+Q();x.fillRect(X,Y,w,h);x.fillRect(X-256,Y,w,h)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})();
 const steel=()=>mat('#b9bdbd',{metalness:.45,roughness:.55,envMapIntensity:.4,map:brush,side:T.DoubleSide}),zinc=()=>mat('#7f868d',{metalness:.3,roughness:.7,envMapIntensity:.2,side:T.DoubleSide});
 /* ---- front panel, 3 mm ---- */
 const X1=[665,774,866,946,1027,1107,1219,1328],SH=1052,oval=(sh,a,b,w,h)=>{const p=new T.Path,r=h/2,q=w/2-r;p.absarc(m(a+q),m(b),m(r),-PI/2,PI/2);p.absarc(m(a-q),m(b),m(r),PI/2,PI*1.5);sh.holes.push(p)};
 {const sh=poly(482.6,44);for(const s of [0,1]){const d=s*SH;for(const [x,y,r] of [[665,183,2.6],[774,200,4.6],[866,182,2.85],[946,182,2.85],[1027,182,2.85],[1107,182,2.85]]){const [a,b]=fp(x+d,y);hole(sh,a,b,r)}for(const x of [1219,1328]){const [a,b]=fp(x+d,184);oval(sh,a,b,8.4,4.9)}}
  for(const s of [-1,1])for(const y of [15.9,-15.6])oval(sh,s*233.2,y,9.6,6.6);{const [a,b]=fp(2566,208);hole(sh,a,b,3.1)}{const [a,b]=fp(2718,148);hole(sh,a,b,10.6)}
  const o=uv(k.ext(sh,m(3),paint(),0));o.position.z=-m(3);F.add(o)}
 const FT=(...a)=>{const e=fit(F,fp,...a);e.castShadow=false},FL=(...a)=>seg(F,fp,...a);
 for(const s of [0,1]){const d=s*SH,N=s+1,x=X1.map(v=>v+d);
  FT('System '+N,939+d,1059+d,72,2,{w:800});FL(643+d,73,936+d,73,1.1);FL(1062+d,73,1357+d,73,1.1);FL(645.5+d,73,645.5+d,107,1.1);FL(1354.5+d,73,1354.5+d,107,1.1);
  FT('Power',578+d,635+d,185,2.1);FT('Null',755+d,791+d,247,2.1);FT('Test',758+d,794+d,267,2.1);FT('Gain',845+d,887+d,142,2.1);FT('Null',1009+d,1045+d,142,2.1);FL(929+d,146,1006+d,146,.4);FL(1048+d,146,1126+d,146,.4);FL(929+d,146,929+d,154,.4);FL(1126+d,146,1126+d,154,.4);
  FT('R',940+d,953+d,219,2.1);FT('L',1022+d,1033+d,219,2.1);FT('C',1101+d,1114+d,219,2.1);FT('Intercom',1232+d,1312+d,143,2.1);FL(1191+d,146,1229+d,146,.4);FL(1315+d,146,1353+d,146,.4);FL(1191+d,146,1191+d,155,.4);FL(1353+d,146,1353+d,155,.4);
  FT('C-C/RTS',1179+d,1257+d,219,2.1);FT('Type',1201+d,1236+d,245,1.7);FT('3 C-C/2',1293+d,1360+d,219,2.1);FT('Pin',1314+d,1338+d,244,1.7);
  /* power light */
  {const g=new T.Group;at(F,fp,x[0],183,g);const o=lathe([[2.5,-4],[2.5,.1],[2.2,.8],[1.2,1.4],[0,1.6]],mat('#55534f',{roughness:.7,envMapIntensity:.06}),32);g.add(o);P('power',g,3.8);const q=o.material;k.screens.push(v=>{const on=v['p'+N]??0;q.color.copy(lin(on?'#12c768':'#55534f')).multiplyScalar(on?.3:.42);q.emissive.copy(lin(on?'#12c768':'#000000'));q.emissiveIntensity=on?.5:0})}
  /* null test push button */
  {const g=new T.Group;at(F,fp,x[1],200,g);g.add(lathe([[3.95,-5],[3.95,2.8],[3.6,3.3],[2.9,3.3],[2.7,3.05],[0,3.05]],blk({color:lin('#1c1e20').multiplyScalar(.6)}),44));const b=k.cyl(m(5.6),m(.1),dark());b.position.z=-m(3.15);g.add(b);P('nulltest',g,4.2,{press:1})}
  /* trimmers: gain is cream and slotted, the null trimmers are grey with an arrow */
  const trim=(id,X,a0,cream,key)=>{const g=new T.Group;at(F,fp,X,182,g);const n=new T.Group,w=k.ext(k.shape(Array.from({length:60},(_,j)=>{const a=j/60*PI*2,r=j%4<2?2.6:2.3;return [m(r*Math.cos(a)),m(r*Math.sin(a))]})),m(3),mat(cream?'#f3e6d2':'#8c9aa6',{roughness:.5}),m(.1));w.position.z=-m(3);n.add(w);
   if(cream){const e=k.box(m(.7),m(3.7),m(.06),mat('#b08a5c'));e.position.z=m(.14);n.add(e)}else{const a=k.plate([[-.5,-1.5],[.5,-1.5],[.5,.15],[1.3,.15],[0,1.75],[-1.3,.15],[-.5,.15]].map(p=>p.map(m)),m(.06),mat('#26323c',{roughness:.8}),0);a.position.z=m(.12);n.add(a)}
   g.add(n);const b=k.cyl(m(3.4),m(.1),dark());b.position.z=-m(3.15);g.add(b);const u=v=>n.rotation.z=-(v[key+N]??a0)*PI/180;u({});k.screens.push(u);P(id,g,3.6,{turn:1})};
  trim('gain',x[2],0,1,'g');trim('nullr',x[3],s?-8:0,0,'r');trim('nulll',x[4],s?48:-52,0,'l');trim('nullc',x[5],s?-90:-48,0,'c');
  /* slide switches with a round metal knob */
  const slide=(id,X,key)=>{const g=new T.Group;at(F,fp,X,184,g);const n=new T.Group;n.add(lathe([[2.45,-5],[2.45,5.2],[2.2,5.5],[1.95,5.5],[1.95,5.1],[0,5.1]],nick(),32));const c=k.cyl(m(1.95),m(.05),dark());c.position.z=m(5.12);n.add(c);for(let j=-2;j<3;j++){const e=k.box(m(.3),m(2*Math.sqrt(3.6-(j*.72)**2)),m(.25),mat('#5a5f63'));e.position.set(m(j*.72),0,m(5.25));n.add(e)}g.add(n);const b=k.box(m(12),m(8),m(.2),dark());b.position.z=-m(5);g.add(b);const u=v=>n.position.x=m(v[key+N]?1.75:-1.75);u({});k.screens.push(u);P(id,g,3.8,{az:.3,el:.2})};
  slide('type',x[6],'t');slide('pin',x[7],'q')}
 /* null monitor: 3.5 mm jack and 4-pin connector */
 {const g=new T.Group;at(F,fp,2566,208,g);g.add(lathe([[2.95,-4],[2.95,.5],[2.6,.9],[1.95,.9],[1.8,.4],[1.8,-4]],nick(),36));const c=k.cyl(m(1.9),m(.08),dark());c.position.z=-m(1.6);g.add(c);P('jack',g,3.8)}
 {const g=new T.Group;at(F,fp,2718,148,g);g.add(lathe([[11.4,0],[11.4,1],[10.9,1.7],[9,1.7],[8.6,1]],blk({color:lin('#1c1f22').multiplyScalar(.6)}),56));const wl=lathe([[8.6,1],[8.4,-10.8],[0,-10.8]],new T.MeshBasicMaterial({color:lin('#121315'),side:T.DoubleSide}),56);wl.castShadow=false;g.add(wl);const back=lathe([[10.4,-3],[10.4,-16],[0,-16]],blk(),40);g.add(back);
  for(const [x,y] of [[-4.3,.4],[4.3,.4],[-2.1,-3.6],[2.1,-3.6]]){const q=lathe([[1.05,-10.6],[1.05,-3],[.6,-2],[0,-1.9]],gold(),18);q.position.set(m(x),m(y),0);g.add(q)}
  for(const [x,y] of [[-9.3,10.1],[10,-9.9]]){const e=new T.Group;e.position.set(m(x),m(y),m(.05));e.add(lathe([[2.7,0],[2.5,.7],[1.6,1.2],[0,1.2]],blk({color:lin('#25292c').multiplyScalar(.6)}),28));for(const [a,b] of [[2.6,.55],[.55,2.6]]){const h=k.box(m(a),m(b),m(.06),dark());h.position.z=m(1.22);e.add(h)}g.add(e)}P('xlr4',g,5.5)}
 FT('Null Monitor',2582,2697,262,2.1);FL(2567,263,2580,263,.4);FL(2700,263,2718,263,.4);FL(2567,263,2567,247,.4);FL(2718,263,2718,233,.4);FT('System Interface',2799,2994,223,2.6,{w:'italic 700'});FT('TW-12C',2901,2994,256,2.6,{w:'italic 700'});
 /* ---- box: lid, bottom, sides, back ---- */
 {const c=new T.Group;k.scene.add(c);const L=D-3,mid=-(3+L/2),pt=(o,x,y,z)=>{o.position.set(m(x),m(y),m(z));c.add(o)};
  pt(uv(k.box(m(W),m(1.2),m(L),zinc())),0,H/2-.6,mid);pt(uv(k.box(m(W),m(1.2),m(L),steel())),0,-H/2+.6,mid);
  for(const s of [-1,1]){const q=poly(L,H-2.5);for(const z of [33.5,124])hole(q,s*(L/2-z),-.6,3.1);const g=new T.Group;g.rotation.y=s*PI/2;const e=uv(k.ext(q,m(1.2),steel(),0));e.position.z=-m(1.2);g.add(e);const d=k.box(m(L-6),m(H-6),m(.1),dark());d.position.z=-m(4);g.add(d);pt(g,s*W/2,0,mid);
   /* flange behind the front panel, with two nuts */
   pt(uv(k.box(m(13),m(H-1),m(1.5),steel())),s*(W/2+6),0,-3.8);for(const y of [16.1,-15.7]){const n=k.cyl(m(3.9),m(2.8),nick(),{seg:6});const r=new T.Group;r.rotation.y=PI;r.add(n);const t=k.cyl(m(1.9),m(5),nick());r.add(t);const w=k.cyl(m(4.4),m(.6),nick());r.add(w);pt(r,s*(W/2+7),y,-4.6)}}
  for(const [x,z] of [[-163,-181],[0,-181],[163,-181],[-202,-163],[202,-163],[-202,-32],[202,-32],[-140,-9],[119,-9]]){const g=new T.Group;g.rotation.x=-PI/2;g.add(lathe([[2.9,0],[2.7,.25],[0,.3]],nick(),26));for(const [a,b] of [[2.6,.5],[.5,2.6]]){const h=k.box(m(a),m(b),m(.05),dark());h.position.z=m(.33);g.add(h)}pt(g,x,H/2,z)}
  P('case',c,30,{az:-.5,el:.45})}
 {const sh=poly(W-2,H-2.4);for(const x of [667,928,1790,2048]){const [a]=rp(x,836);hole(sh,a,0,11.6)}const o=uv(k.ext(sh,m(1.2),steel(),0));o.position.z=-m(1.2);R.add(o)}
 [[667,928,'sys2'],[1790,2048,'sys1']].forEach(([a,b,id])=>{for(const [x,f] of [[a,1],[b,0]]){const [X]=rp(x,836);f?female(R,id,X,0,flange):male(R,id,X,0,flange);for(const s of [-1,1])rivet(R,X+s*9.5,-s*12,.05,3.05)}});
 {const RT=(s,a,b,y,h,o)=>{const e=fit(R,rp,s,a,b,y,h,{color:BK,...o});e.castShadow=false},RL=(...a)=>seg(R,rp,...a,BK),br=(x0,x1,t0,t1,y,y2)=>{RL(x0,y,t0,y,.55);RL(t1,y,x1,y,.55);RL(x0,y,x0,y2,.55);RL(x1,y,x1,y2,.55)};
  RT('System 2',732,863,729,2,{w:800});br(563,1027,718,875,731,766);RT('System 1',1855,1982,729,2,{w:800});br(1691,2146,1845,1993,731,766);RT('Party Line',747,850,953,2.1);RT('Party Line',1867,1968,951,2.1);
  /* the printed table */
  const c=document.createElement('canvas'),q=4;c.width=440*q;c.height=241*q;const x=c.getContext('2d');x.scale(q,q);x.strokeStyle=x.fillStyle=BK;x.lineWidth=1.6;const ln=(a,b,d,e)=>{x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.stroke()};x.strokeRect(1,1,438,239);for(const y of [31,67,95,128,163,192])ln(y==67?0:0,y,y==67?169:440,y);ln(169,31,169,240);ln(84,67,84,240);
  const tx=(s,X,Y,h,al='center',mw)=>{x.font=`500 ${h}px Arial,sans-serif`;x.textAlign=al;x.fillText(s,X,Y,mw)};tx('System Information',231,24,20);tx('Front Panel',80,46,13.5);tx('Switch Settings',80,62,13.5);tx('Connector Pin-Outs',295,54,13.5);tx('(Note: Pin 1 is Always Common)',295,77,13.5,'center',262);tx('C-C/RTS',43,85,13.5);tx('3 C-C/2',127,85,13.5);
  [[104,0,0,'Pin 2 : 30VDC Input','Pin 3 : Intercom + C-C Call'],[138,0,1,'Pin 2 : 30VDC Input + Intercom','Pin 3 : (No Connection)'],[172,1,0,'Pin 2 : DC Power Input','Pin 3 : Channel B Intercom + RTS Call'],[215,1,1,'Pin 2 : DC Power Input + Channel A','Pin 3 : (No Connection)']].forEach(([y,a,b,s,t],i)=>{for(const [X,v] of [[12,a],[100,b]]){x.lineWidth=1.2;x.strokeRect(X,y-6,57,17);x.fillRect(X+(v?28:0),y-6,29,17)}const l=i==3;tx(s,179,l?207:y+3,12.6,'left',256);if(l)tx('Intercom + RTS Call',224,219.5,12.6,'left');tx(t,179,l?235:y+16.5,12.6,'left',256)});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const p=k.mesh(new T.PlaneGeometry(m(440*.1455),m(241*.1455)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));p.castShadow=false;const g=new T.Group;at(R,rp,1357,840,g,.1);g.add(p);P('table',g,7)}
}
