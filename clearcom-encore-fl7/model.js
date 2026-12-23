/* Clear-Com Encore FL-7 call signal flasher, 3D model. 1 unit = 20 mm.
   Measured from Clear-Com's front and rear line drawing (0.0873 mm per pixel, from the 2.5 inch lens; the XLR screws at 19 x 24 mm agree) and from its square-on photos of the front, back, side and top. */
function buildFL(k){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,four=true,W=98.7,H=40,ZR=-127,ZP=-12,ZQ=-125.7;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.42),envMapIntensity:o.metalness>.5?.8:.14,roughness:.75,metalness:.05,shadowSide:T.BackSide,...o});
 const nick=()=>mat('#a29b8c',{metalness:.85,roughness:.34,side:T.DoubleSide}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide});
 /* fine paint: small darker and lighter spots */
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){x.fillStyle=R()<.55?'rgba(150,160,172,.2)':'rgba(255,255,255,.3)';x.beginPath();x.ellipse(R()*256,R()*256,1+R()*1.4,.8+R(),R()*3,0,7);x.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})();
 const PC='#394b5c',paint=()=>mat(PC,{roughness:.95,envMapIntensity:.05,map:tex,side:T.DoubleSide});
 /* even spots on every face: texture from position */
 const uv=o=>{o.traverse(q=>{if(!q.isMesh)return;const g=q.geometry,p=g.attributes.position,n=g.attributes.normal,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i)),s=1.15;const u=ax>ay&&ax>az?p.getZ(i):p.getX(i),v=ay>=ax&&ay>=az?p.getZ(i):p.getY(i);a[i*2]=u*s;a[i*2+1]=v*s}g.setAttribute('uv',new T.Float32BufferAttribute(a,2))});return o};
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(PI/2);return k.mesh(g,mt)};
 const satin=()=>mat('#c9c6bd',{metalness:.75,roughness:.42,side:T.DoubleSide}),gold=()=>mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide});
 const F=k.group(null,0,0,m(ZP)),R=k.group(null,0,0,m(ZQ));R.rotation.y=PI;
 const WH='#f1f4f4';
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=4,x={})=>k.part(i,o,{zoom:z,...x});
 const txt=(p,q,s,x,y,h,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:WH,...o}),.07);
 /* text as wide as in the photo: a and b are the left and right pixel */
 const fit=(p,q,s,a,b,y,h,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,o),w=new T.Box3().setFromObject(e.children.length?e:e).getSize(new T.Vector3).x,to=m(Math.abs(q(b,0)[0]-q(a,0)[0]));if(w>0)e.scale.x*=to/w;return e};
 const poly=(w,h)=>k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};
 /* ---- connectors; x and y in mm on the panel. On this unit they sit upside down ---- */
 const flange=()=>lathe([[12.15,0],[12.15,1.5],[11.8,2.1],[9.9,2.1],[9.7,1.6]],blk({color:lin('#1d2022').multiplyScalar(.5)}),64);
 const body=g=>{const o=lathe([[12,-1.5],[12,-17],[11.4,-18],[0,-18]],blk({color:lin('#1b1d1f').multiplyScalar(.6)}),48);g.add(o);for(const x of [-3.2,3.2,0]){const p=k.cyl(m(.55),m(5),gold());p.position.set(m(x),x?m(2):-m(3),-m(23));g.add(p)}};
 const slits=g=>{const a=(w,h,x,y,r)=>{const e=k.box(m(w),m(h),m(.5),satin());e.position.set(m(x),m(y),m(1.95));e.rotation.z=r;g.add(e)};a(3.9,.95,0,-9.75,0);a(.8,3.1,-8.3,5,-.45);a(.8,3.1,8.3,5,.45)};
 const wall=(g,d)=>{const wl=lathe([[9.75,1.7],[9.5,-d],[0,-d]],new T.MeshBasicMaterial({color:lin('#141618'),side:T.DoubleSide}),56);wl.castShadow=false;g.add(wl)};
 const rivet=(P0,x,y,z,r=3.15)=>{const q=new T.Group;k.put(P0,q,m(x),m(y),m(z));q.add(lathe([[r,0],[r,.35],[r-.45,.6],[1.75,.6]],mat('#dcdedc',{metalness:.35,roughness:.4,side:T.DoubleSide}),32));q.add(lathe([[1.8,.55],[1.7,1.1],[1.25,1.15],[1.05,.8],[1.05,-.5]],nick(),24));const d=k.cyl(m(1.05),m(.05),mat('#6d7072'));d.position.z=m(.2);q.add(d)};
 const notch=g=>{for(const [y,w,h] of [[10.4,5,2.4],[-10.5,2,2]]){const n=k.box(m(w),m(h),m(.3),blk({color:lin('#0b0c0d')}));n.position.set(0,m(y),m(2.05));g.add(n)}};
 const male=(P0,x,y,fl)=>{const g=new T.Group;k.put(P0,g,m(x),m(y),0);g.add(fl());body(g);wall(g,13);if(!four)slits(g);else notch(g);const cup=lathe([[8.1,-1],[8.1,-12],[0,-12]],new T.MeshBasicMaterial({color:lin('#0b0c0d'),side:T.DoubleSide}),48);cup.castShadow=false;g.add(cup);g.add(lathe([[9.6,-1],[8.1,-1]],blk(),48));
  for(const [a,b] of [[-4,.1],[4,.1],[0,-3.7]]){const p=lathe([[1.2,-12],[1.2,-1.6],[.8,-.7],[0,-.5]],(four?mat('#a3a199',{metalness:.75,roughness:.35}):gold()),20);p.position.set(m(a),m(b),0);g.add(p)}
  const h=k.cyl(m(1.2),m(.05),dark());h.position.set(m(1.2),m(3.4),-m(11.9));g.add(h);if(!four){const la=k.box(m(3.1),m(2.8),m(.6),satin());la.position.set(0,m(9.6),m(1.7));la.rotation.x=.25;g.add(la)}g.rotation.z=PI;P('out',g,5)};
 const female=(P0,id,x,y,fl)=>{const g=new T.Group;k.put(P0,g,m(x),m(y),0);g.add(fl());body(g);wall(g,13);if(!four)slits(g);else notch(g);
  const s=k.shape(Array.from({length:49},(_,i)=>{const a=(140+i/48*260)*PI/180;return [m(7.9*Math.cos(a)),m(Math.min(5.6,7.9*Math.sin(a)))]})),e=k.ext(s,m(12.4),blk({color:lin('#24282b').multiplyScalar(.6)}),m(.3));e.position.z=-m(12);g.add(e);
  for(const [a,b,n] of [[-4.15,-.5,'2'],[4.15,-.5,'1'],[0,-4.2,'3']]){const c=lathe([[1.9,.5],[1.8,.95],[1.45,.95],[1.4,-2]],gold(),24);c.position.set(m(a),m(b),0);g.add(c);const h=k.cyl(m(1.45),m(.05),dark());h.position.set(m(a),m(b),m(.85));g.add(h);const t=k.text(n,{h:m(1.7),w:500,color:'#4a4f53'});t.position.set(m(a?a*1.32:0),m(b+(a?2.6:3.1)),m(.8));g.add(t)}
  const kk=k.cyl(m(1.5),m(.05),dark());kk.position.set(0,m(1.6),m(.72));g.add(kk);if(!four){const sl=k.box(m(3.9),m(4),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));sl.position.set(0,m(7.9),m(.4));g.add(sl);
  const st=k.box(m(5.8),m(1.5),m(1.2),satin());st.position.set(0,m(11.3),m(2.6));g.add(st);const n2=k.box(m(4),m(2),m(.7),satin());n2.position.set(0,m(12.2),m(3.4));n2.rotation.x=.4;g.add(n2);
  const oval=(a,b)=>k.shape(Array.from({length:48},(_,i)=>{const t=i/48*PI*2,c=Math.cos(t),s=Math.sin(t);return [m(a*Math.sign(c)*Math.abs(c)**.75),m(b*Math.sign(s)*Math.abs(s)**.75)]})),tb=k.ext(oval(5.15,2.85),m(.9),satin(),m(.2));tb.position.set(0,m(14.7),m(3.7));g.add(tb);const fc=k.ext(oval(4.65,2.4),m(.05),mat('#77766f',{metalness:.6,roughness:.45}),0);fc.position.set(0,m(14.7),m(4.78));g.add(fc);const t=k.text('PUSH',{h:m(1.95),w:500,color:'#f4f2ec'});t.position.set(0,m(14),m(4.88));g.add(t)}else{const sl=k.box(m(2.9),m(4.4),m(1),blk({color:lin('#2b3033').multiplyScalar(.6)}));sl.position.set(0,m(7.6),m(.2));g.add(sl)}g.rotation.z=PI;P(id,g,5)};
 /* ---- cover: roof and two sides. The front edge of the sides leans back 11.5 mm ---- */
 const cs=new T.Group;k.scene.add(cs);
 {const t=1.2,r=2,w=W/2,h=H/2,out=[],inn=[];for(let i=0;i<=8;i++){const a=i/8*PI/2;out.push([w-r+r*Math.sin(a),h-r+r*Math.cos(a)]);inn.push([w-r+(r-t)*Math.sin(a),h-r+(r-t)*Math.cos(a)])}
  const low=[0,.12,.3,.6,1,1.6,2.4].map(v=>-h+v),half=(p,q)=>[...low.map(y=>[q,y]),...p.slice().reverse()],a=half(out,w),b=half(inn,w-t),lo=[...a.map(([x,y])=>[-x,y]),...a.slice().reverse()],li=[...b.map(([x,y])=>[-x,y]),...b.slice().reverse()];
  const rb=y=>{const d=y+h;return d>=2.4?0:2.4-Math.sqrt(Math.max(0,2.4*2.4-(2.4-d)**2))},zf=y=>-(h-y)/H*11.5-rb(y),zb=y=>ZR+rb(y),v=[],ix=[],add=(a,b,c,d)=>{const n=v.length/3;for(const q of [a,b,c,d])v.push(m(q[0]),m(q[1]),m(q[2]));ix.push(n,n+1,n+2,n,n+2,n+3)};
  for(let i=0;i<lo.length-1;i++){const a=lo[i],b=lo[i+1],d=li[i],e=li[i+1];add([...a,zf(a[1])],[...b,zf(b[1])],[...b,zb(b[1])],[...a,zb(a[1])]);add([...e,zf(e[1])],[...d,zf(d[1])],[...d,zb(d[1])],[...e,zb(e[1])]);add([...d,zf(d[1])],[...e,zf(e[1])],[...b,zf(b[1])],[...a,zf(a[1])]);add([...a,zb(a[1])],[...b,zb(b[1])],[...e,zb(e[1])],[...d,zb(d[1])])}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=uv(k.mesh(g,paint()));o.castShadow=false;cs.add(o)}
 /* thin outline of a tab behind the paint: on both sides and on the back */
 const tab=(p,x,y,w,h,z=.03)=>{for(const [a,b,c,d] of [[0,h/2,w,.12],[0,-h/2,w,.12],[-w/2,0,.12,h],[w/2,0,.12,h]]){const e=k.box(m(c),m(d),m(.03),new T.MeshBasicMaterial({color:lin('#22303d')}));e.castShadow=false;k.put(p,e,m(x+a),m(y+b),m(z))}};
 for(const s of [-1,1]){const g=new T.Group;g.rotation.y=s*PI/2;g.position.set(s*m(W/2),0,0);cs.add(g);tab(g,s*70.2,-16.6,9.6,4.8)}
 /* ---- inner box: front, bottom, back ---- */
 const PW=95.8,PH=38.3,cy=-.85;
 {const sh=poly(PW,PH);hole(sh,-34.6,2.8-cy,2.8);hole(sh,3.3,2.8-cy,2.8);const sl=new T.Path;sl.absarc(m(-15.4+4.8),m(3.7-cy),m(3.05),-PI/2,PI/2);sl.absarc(m(-15.4-4.8),m(3.7-cy),m(3.05),PI/2,PI*1.5);sh.holes.push(sl);
  const o=uv(k.ext(sh,m(1.2),paint(),0));o.position.set(0,m(cy),-m(1.2));F.add(o);
  const back=poly(PW,PH);hole(back,-6.2,-.95-cy,11.6);hole(back,32.9,-.95-cy,11.6);const q=uv(k.ext(back,m(1.2),paint(),0));q.position.set(0,m(cy),-m(1.2));R.add(q);tab(R,13.6,7.8,8.8,5);
  const d=k.box(m(PW-3),m(PH-4),m(.1),dark());k.put(F,d,0,m(cy),-m(16));}
 /* speaker openings are drawn as dark bars with the brass disc of the speaker showing through */
 {const g=new T.Group;k.put(F,g,m(28.4),m(-1.3),0);for(const x of [-3.05,0,3.05]){const e=k.box(m(1.45),m(7.7),m(.05),dark());e.castShadow=false;e.position.set(m(x),0,m(.03));g.add(e);
   const lim=y=>4.3*4.3-y*y,x0=Math.max(x-.6,-4.2),x1=Math.min(x+.6,4.2),ex=x<-1?x-.1:x-.6,ez=x>1?x+.1:x+.6,hh=Math.sqrt(4.3*4.3-Math.max(ex*ex,ez*ez)*.86);const b=k.box(m(ez-ex),m(Math.min(7.5,hh*2)),m(.03),mat('#4a4530',{metalness:.3,roughness:.6,envMapIntensity:.1}));b.castShadow=false;b.position.set(m((ex+ez)/2),0,m(.07));g.add(b)}P('spk',g,3.6)}
 /* ---- bottom with two wall holes and four feet; seen from below ---- */
 {const B=new T.Group;B.rotation.x=PI/2;B.position.set(0,-m(H/2),0);k.scene.add(B);/* here x is x, y is z (front is up), +z is down */
  const D=ZP-ZQ,sh=poly(PW-1,D),hz=-50.5,mid=(ZP+ZQ)/2;for(const x of [-36.65,33.2]){const p=new T.Path;const X=m(x),Y=m(hz-mid),r=m(3.6),n=m(1.9),L=m(6.5),a=Math.asin(n/r);p.moveTo(X+n,Y+r*Math.cos(a));p.lineTo(X+n,Y+L);p.absarc(X,Y+L,n,0,PI);p.lineTo(X-n,Y+r*Math.cos(a));p.absarc(X,Y,r,PI/2+a,PI*2.5-a);sh.holes.push(p)}
  const pl=uv(k.ext(sh,m(1.2),paint(),0));pl.position.set(0,m(mid),-m(1.2));B.add(pl);
  for(const x of [-36.65,33.2]){const g=new T.Group;k.put(B,g,m(x),m(hz),0);const d=k.box(m(8),m(16),m(.05),dark());d.castShadow=false;d.position.set(0,m(3),-m(1.6));g.add(d);const e=lathe([[3.6,-.02],[3.75,.05],[3.9,-.02]],mat('#2b3947'),30);g.add(e);P('wall',g,6,{el:-.5})}
  for(const x of [-35,35])for(const z of [-23.6,-117]){const s=new T.CylinderGeometry(m(6.4)*Math.SQRT2,m(4.9)*Math.SQRT2,m(3.1),4,1);s.rotateY(PI/4);const g=s.toNonIndexed();g.computeVertexNormals();k.put(k.scene,k.mesh(g,blk()),m(x),-m(H/2+1.55),m(z))}
  for(const x of [-42,42]){const g=lathe([[2.8,0],[2.75,.9],[2,1.8],[1,2.2],[0,2.3]],mat('#c9c7c0',{metalness:.8,roughness:.32}),28);k.put(B,g,m(x),-m(70.2),0);const c=k.box(m(2.6),m(.5),m(.1),mat('#55534f'));k.put(B,c,m(x),-m(70.2),m(2.32));const d=k.box(m(.5),m(2.6),m(.1),mat('#55534f'));k.put(B,d,m(x),-m(70.2),m(2.32))}}
 P('case',cs,13,{az:-.5,el:.4});
 /* ---- front controls; pixels of the enlarged front photo ---- */
 const fp=(x,y)=>[(x-496)*.1085,(517-y)*.1085-20],FT=(...a)=>{const e=fit(F,fp,...a);e.castShadow=false;return e};
 FT('Flash',272,349,247,2.4);FT('Tone',365,430,247,2.4);FT('Both',320,388,345,2.4);FT('Brightness',110,268,356,2.4);FT('Tone Level',459,612,356,2.4);FT('FL-7',833,907,446,2.8,{w:'italic 700'});FT('Clear-Com Encore',621,893,478,2.5);
 const knob=(id,x,ang)=>{const g=new T.Group;k.put(F,g,m(x),m(2.8),0);const n=54,s=k.shape(Array.from({length:n},(_,i)=>{const a=i/n*PI*2,q=i%3==0?1.95:2.2;return [m(q*Math.cos(a)),m(q*Math.sin(a))]}));const b=k.ext(s,m(9),blk({color:lin('#1d1f21').multiplyScalar(.7)}),0);b.position.z=-m(3);g.add(b);const e=k.box(m(.75),m(3.9),m(.04),dark());e.castShadow=false;e.position.z=m(6.03);e.rotation.z=ang;g.add(e);P(id,g,3.4,{az:.35,el:.25})};
 knob('bright',-34.6,-1.1);knob('tone',3.3,-.5);
 {const w=k.box(m(13),m(5.4),m(.6),blk({color:lin('#15171a').multiplyScalar(.6)}));k.put(F,w,m(-15.4),m(3.7),-m(6));const g=new T.Group;k.put(F,g,m(-15.4),m(3.7),-m(5.6));
  g.add(lathe([[2.1,0],[2.1,1],[2.3,1.4],[2.3,14.6],[2,15],[0,15]],mat('#c3c4c4',{metalness:.85,roughness:.28,side:T.DoubleSide}),36));for(let i=0;i<14;i++){const r=lathe([[2.31,0],[2.36,.2],[2.31,.4]],mat('#8f9192',{metalness:.8,roughness:.4}),30);r.position.z=m(3+i*.75);g.add(r)}
  for(let i=-3;i<=3;i++){const e=k.box(m(.22),m(2*Math.sqrt(4-(i*.52)**2)*.96),m(.03),mat('#4c4e50',{metalness:.5}));e.castShadow=false;e.position.set(m(i*.52),0,m(15.03));g.add(e)}
  P('mode',g,3.6,{az:.35,el:.25});k.screens.push(s=>{g.rotation.y=((s.mode??1)-1)*.33})}
 /* ---- red lens on the roof ---- */
 {const g=new T.Group;g.rotation.x=-PI/2;g.position.set(0,m(H/2),-m(69.2));k.scene.add(g);
  const RED='#b80812',cv=document.createElement('canvas');cv.width=cv.height=1024;const x=cv.getContext('2d');x.fillStyle='#e01822';x.fillRect(0,0,1024,1024);const S=512/29.95;
  x.translate(512,512);const cg=x.createRadialGradient(0,0,0,0,0,11*S);cg.addColorStop(0,'#5a0408');cg.addColorStop(1,'#a80c14');x.fillStyle=cg;x.beginPath();x.arc(0,0,11*S,0,7);x.fill();x.fillStyle='#ee3a34';for(let i=0;i<6;i++){x.save();x.rotate(i*PI/3);x.beginPath();x.moveTo(-1*S,-4*S);x.lineTo(-3*S,-10.4*S);x.arc(0,0,10.8*S,-PI/2-.28,-PI/2+.28);x.lineTo(1*S,-4*S);x.fill();x.restore()}
  for(let r=11;r<21;r+=.95){x.lineWidth=.42*S;x.strokeStyle='#8c0810';x.beginPath();x.arc(0,0,r*S,0,7);x.stroke();x.lineWidth=.2*S;x.strokeStyle='#ff5a50';x.beginPath();x.arc(0,0,(r+.4)*S,0,7);x.stroke()}
  for(const r of [21.6,23,24.4]){x.lineWidth=.3*S;x.strokeStyle='#ff6a5e';x.beginPath();x.arc(0,0,r*S,0,7);x.stroke()}
  x.strokeStyle='#ff9a94';x.lineWidth=3;x.textAlign='center';x.textBaseline='middle';x.font=`600 ${4.6*S}px Barlow,Arial,sans-serif`;
  const arc=(s,R0,mid,st,top)=>[...s].forEach((c,i)=>{const a=mid+(i-(s.length-1)/2)*st*(top?1:-1);x.save();x.rotate(a);x.translate(0,top?-R0*S:-R0*S);if(!top)x.rotate(PI);x.strokeText(c,0,0);x.restore()});
  arc('DOT P2 PC 85',21.5,-.12,.152,1);arc('PM 100-15',22.5,PI-.23,.15,0);
  const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=4;
  const gl=o=>new T.MeshStandardMaterial({color:lin(RED).multiplyScalar(.62),roughness:.42,metalness:0,envMapIntensity:.1,shadowSide:T.BackSide,side:T.DoubleSide,...o});
  const prof=[[31.75,0],[31.75,.8],[31.6,.85],[29.95,9.25],[29.4,11.1],[28.2,12.5],[26,13.2]],side=lathe(prof,gl({}),96);g.add(side);
  /* the shallow top: 26 mm radius, 3 mm high */
  const n=16,tp=Array.from({length:n+1},(_,i)=>{const r=26*(1-i/n);return [r,16.2-3*(r/26)**2]}),top=lathe(tp,gl({color:new T.Color(.5,.5,.5),roughness:.72,map:tx}),96);{const p=top.geometry.attributes.position,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){a[i*2]=.5+p.getX(i)/m(29.95*2);a[i*2+1]=.5+p.getY(i)/m(29.95*2)}top.geometry.setAttribute('uv',new T.Float32BufferAttribute(a,2))}g.add(top);
  /* upright ribs inside the wall, seen through the red */
  const rg=[];for(let i=0;i<72;i++){const a=i/72*PI*2,e=k.box(m(.5),m(.16),m(7.4),mat('#9c0a12',{roughness:.5}));e.castShadow=false;const q=new T.Group;q.rotation.z=a;e.position.set(0,-m(30.86),m(4.6));e.rotation.x=-.195;q.add(e);g.add(q)}
  P('lens',g,8,{n:[0,1,0],el:-.75});
  const ms=[];g.traverse(q=>{if(q.isMesh)ms.push(q.material)});k.screens.push(s=>{const v=s.flash?(.25+.75*(s.b??1)):0;for(const q of ms){q.emissive.copy(lin('#ff2018'));q.emissiveIntensity=v*(q.map?.75:.85)}})}
 /* ---- back ---- */
 male(R,-6.2,-.95,flange);female(R,'in',32.9,-.95,flange);
 for(const x of [-6.2,32.9])for(const s of [-1,1])rivet(R,x+s*9.5,-.95-s*12,0,3.2);
}
