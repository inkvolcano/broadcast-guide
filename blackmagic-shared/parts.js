/* Shared detailed parts for the Blackmagic router, converter and monitoring guides. Use inside build(k).
   BM(k, s): s = units per pixel of the maker's drawing. All sizes below are in those pixels, so numbers can be read straight off the drawing.
   Rack drawings are 1324 px for 19 in (482.6 mm). */
/* The kit waits for the 600 weight. The names here also use 400, 500 and 700, so wait for those too (at most 2.5 s). */
if(window.Guide&&!Guide.waits){const G=window.Guide,W=D=>{const f=document.fonts;return Promise.race([f?.load?Promise.all(['400','500','700'].map(w=>f.load(w+' 44px "Barlow Semi Condensed"'))).catch(()=>0):0,new Promise(r=>setTimeout(r,2500))]).then(()=>G(D))};W.waits=1;window.Guide=W}
window.BM=(k,s)=>{
 const T=THREE,b={s},L=(x,y)=>new T.Vector2(x*s,y*s);
 /* the kit's bright studio light turns dark paint grey through its reflections, so matt paint is drawn without them, with a little own light instead */
 const dk=c=>'#'+c.slice(1).match(/../g).map(h=>Math.round(parseInt(h,16)*.85).toString(16).padStart(2,'0')).join('');
 const mats={},body=b.body=(c='#1b1e20',o={})=>(mats[c+JSON.stringify(o)]??=(()=>{const m=o.roughness<.7?new T.MeshPhysicalMaterial({color:dk(c),metalness:0,envMapIntensity:.3,reflectivity:.24,...o}):new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();if(m.isMeshLambertMaterial){const a=(m.color.r+m.color.g+m.color.b)/3;m.color.lerp(new T.Color(a,a,a),.6);m.emissive.copy(m.color).multiplyScalar(1.4);m.color.multiplyScalar(.45)}return m})());
 const nickel=()=>k.mat('#b09c8f',{metalness:1,roughness:.22,envMapIntensity:.62}),gold=()=>k.mat('#e3b34a',{metalness:.8,roughness:.3}),black=()=>body('#040505');
 /* soft fill from the right and from behind, so the sides and the rear are readable */
 for(const [x,y,z,i] of [[12,5,4,.8],[4,7,-12,2]]){const l=new T.DirectionalLight('#ffffff',i);l.position.set(x,y,z);k.scene.add(l)}
 b.nickel=nickel;b.black=black;
 /* Point on a face from drawing pixels. x0,y0 = top left of that side in the drawing, w,h = its size. */
 b.map=(x0,y0,w,h)=>(x,y)=>[(x-x0-w/2)*s,(y0+h/2-y)*s];
 b.merge=(list,m)=>{const pos=[],nor=[];for(const [g,x=0,y=0,z=0] of list){const q=g.index?g.toNonIndexed():g,p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i)+x,p.getY(i)+y,p.getZ(i)+z);nor.push(n.getX(i),n.getY(i),n.getZ(i))}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));return k.mesh(g,m)};
 /* Turned part: profile is [radius, height] from the panel outwards. */
 const lathe=b.lathe=(pts,seg=28)=>{const g=new T.LatheGeometry(pts.map(p=>L(...p)),seg);g.rotateX(Math.PI/2);return g};
 const cyl=(r,h,seg,z=0)=>{const g=new T.CylinderGeometry(r*s,r*s,h*s,seg);g.rotateX(Math.PI/2);g.translate(0,0,(h/2+z)*s);return g};
 const bx=(w,h,d,x=0,y=0,z=0)=>{const g=new T.BoxGeometry(w*s,h*s,d*s);g.translate(x*s,y*s,(z+d/2)*s);return g};b.bx=bx;
 b.put=(f,o,p,z=0)=>k.put(f,o,p[0],p[1],z*s);
 b.text=(f,t,p,h,o={})=>b.put(f,k.text(t,{h:h*s,color:o.c||'#e4e8e8',align:o.align,w:o.w||600}),p,o.z??.6);
 b.line=(f,P,pts,c='#c9cdcd',t=1.2)=>{const l=[];for(let i=0;i<pts.length-1;i++){const [x1,y1]=P(...pts[i]),[x2,y2]=P(...pts[i+1]),g=new T.PlaneGeometry(Math.abs(x2-x1)+t*s,Math.abs(y2-y1)+t*s);l.push([g,(x1+x2)/2,(y1+y2)/2,.5*s])}const m=b.merge(l,new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear()}));m.castShadow=false;m.userData.ink=1;f.add(m)};
 /* Bracket with a name in the middle, as printed around groups of connectors. up: the ends point up. */
 b.bracket=(f,P,x1,x2,y,t,o={})=>{const h=o.h||7,w=o.tw||t.length*h*.62+10,m=o.at??(x1+x2)/2,e=o.up===false?y+(o.end||8):y-(o.end||8);b.line(f,P,[[x1,e],[x1,y],[m-w/2,y]],o.c);b.line(f,P,[[m+w/2,y],[x2,y],[x2,e]],o.c);b.text(f,t,P(m,y),h)};
 /* BNC sockets as one part. r = 1 matches 14 mm nuts on the rack drawings; n = depth in px. */
 b.bncs=(pts,q=1)=>{const g=new T.Group,S=(p)=>p.map(([r,z])=>[r*q,z*q]);
  const nut=new T.CylinderGeometry(21*q*s,21*q*s,4*q*s,6);nut.rotateX(Math.PI/2);nut.rotateZ(.22);nut.translate(0,0,3.6*q*s);
  /* toothed lock washer under the nut */
  const wsh=k.shape([...Array(64)].map((_,i)=>{const a=i/64*Math.PI*2,r=(i%4<2?21.6:20.6)*q*s;return[Math.cos(a)*r,Math.sin(a)*r]})),washer=new T.ExtrudeGeometry(wsh,{depth:1.6*q*s,bevelEnabled:false});
  const th=[[18.5,5],[18.5,7]];for(let z=7;z<18;z+=2.2)th.push([16.6,z+.6],[15.6,z+1.7]);
  const shell=lathe(S([...th,[16.8,18.5],[16.8,20],[13.2,20.5],[13.2,44],[14.3,45],[14.3,47.5],[13.4,48.5],[12.2,48.5],[11.7,47],[11.7,30]]),26);
  const lug=[-1,1].map(d=>{const c=new T.CylinderGeometry(1.9*q*s,1.9*q*s,3.2*q*s,10);c.translate(0,d*14.4*q*s,39*q*s);return c});
  const seat=cyl(11.7*q,1,24,31*q),ring=[...Array(10)].map((_,i)=>{const a=i/10*Math.PI*2,c=bx(1.6*q,2.2*q,6*q,0,10.2*q,31*q);c.rotateZ(a);return c}),pinB=lathe(S([[4.2,32],[4.2,36],[2.2,37],[2.2,33]]),14),pin=lathe(S([[1.6,32],[1.6,43],[.9,45],[0,45.4]]),10);
  const each=l=>pts.flatMap(([x,y])=>l.map(c=>[c,x,y,0]));
  const mt=nickel();mt.side=T.DoubleSide;
  g.add(b.merge(each([washer]),k.mat('#5d544d',{metalness:1,roughness:.4,envMapIntensity:.6})));g.add(b.merge(each([nut,shell,...lug]),mt));g.add(b.merge(each([seat]),k.mat('#55585a',{roughness:.7,envMapIntensity:.3})));g.add(b.merge(each(ring),k.mat('#8f8d86',{metalness:.5,roughness:.4,envMapIntensity:.45})));g.add(b.merge(each([pinB,pin]),gold()));return g};
 /* Mains inlet. w,h = outer flange. */
 b.iec=(w,h,lt)=>{const g=new T.Group,o=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*s))),iw=w*.33,ih=h*.39,c=w*.13,p=new T.Path;
  [[-iw,-ih],[iw-c,-ih],[iw,-ih+c*1.1],[iw,ih-c*1.1],[iw-c,ih],[-iw,ih]].forEach(([x,y],i)=>i?p.lineTo(x*s,y*s):p.moveTo(x*s,y*s));p.closePath();o.holes.push(p);
  g.add(k.ext(o,9*s,body(lt?'#181b1d':'#121415'),1.2*s));k.put(g,k.box(w*.7*s,h*.82*s,.5*s,lt?body('#0a0c0d'):black()),0,0,.6*s);
  g.add(b.merge([[-.13,.25],[.13,0],[-.13,-.25]].map(([x,y])=>[bx(w*.17,h*.045,7),x*w*s,y*h*s,.8*s]),nickel()));return g};
 b.rj45=(w,h,o0={})=>{const g=new T.Group,o=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*s))),p=new T.Path;
  [[-.38,-.36],[.38,-.36],[.38,.1],[.27,.1],[.27,.36],[-.27,.36],[-.27,.1],[-.38,.1]].forEach(([x,y],i)=>i?p.lineTo(x*w*s,y*h*s):p.moveTo(x*w*s,y*h*s));p.closePath();o.holes.push(p);
  g.add(k.ext(o,6*s,k.mat('#a39b94',{metalness:.9,roughness:.35,envMapIntensity:.6}),.6*s));k.put(g,k.box(w*.9*s,h*.9*s,.4*s,black()),0,0,.5*s);
  g.add(b.merge([...Array(8)].map((_,i)=>[bx(w*.028,h*.24,1.2),(i-3.5)*w*.062*s,-h*.22*s,1.2*s]),gold()));
  if(o0.led!==false)for(const [x,c,e] of o0.leds||(o0.dark?[[.37,'#021a08','#000000'],[-.37,'#2a2a02','#000000']]:[[-.37,'#0c5c2c','#052a13'],[.37,'#7d6a0c','#2c2503']]))k.put(g,k.box(w*.19*s,h*.15*s,1.4*s,k.mat(c,{emissive:e,emissiveIntensity:.5})),x*w*s,h*.38*s,6*s);return g};
 b.usb=(w=25,h=10)=>{const g=new T.Group;g.add(k.frame(w*s,h*s,3*s,1.3*s,h/2*s,k.mat('#9b9fa0',{metalness:.8,roughness:.35})));g.add(k.rbox((w-2)*s,(h-2)*s,.6*s,h*.4*s,black(),0));k.put(g,k.box(w*.62*s,h*.2*s,2*s,'#25282a'),0,0,1.2*s);return g};
 /* Locking 12 V socket. */
 b.dc=r=>{const g=new T.Group,n=nickel();n.side=T.DoubleSide;g.add(k.mesh(lathe([[r,0],[r,r*.28],[r*.94,r*.34],[r*.78,r*.34],[r*.78,r*.7],[r*.7,r*.78],[r*.6,r*.78],[r*.56,r*.7],[r*.56,1]]),n));g.add(k.mesh(cyl(r*.56,1,24,.6),black()));g.add(k.mesh(lathe([[r*.2,1],[r*.2,r*.6],[r*.1,r*.62],[r*.1,r*.4]]),n));k.put(g,k.box(r*.32*s,r*.2*s,r*.5*s,'#1b1e20'),0,r*.32*s,r*.3*s);return g};
 /* Clear square key with a printed insert. g.lit(colour or null) lights it. */
 b.key=(z,t,o={})=>{const g=new T.Group,h=o.d||14,base=o.c||'#5d6267';g.add(k.rbox(z*.99*s,z*.99*s,3*s,2*s,black(),.4*s));
  const cap=k.rbox(z*.95*s,z*.95*s,h*s,4*s,k.mat(base,{roughness:.3,metalness:.05,envMapIntensity:.35}),1.8*s);k.put(g,cap,0,0,2*s);
  const pad=k.rbox(z*.68*s,z*.68*s,1*s,12*s*z/43,k.mat('#8f9599',{roughness:.45,envMapIntensity:.35}),.4*s);k.put(g,pad,0,0,(h+1.6)*s);
  if(t!=null&&t!==''){const q=k.text(t,{h:(o.h||z*.15)*s,color:'#15181a',w:700}),w=q.geometry.parameters.width;if(w>z*.8*s)q.scale.setScalar(z*.8*s/w);k.put(g,q,0,0,(h+3)*s)}
  g.userData.lit=c=>{cap.material.color.set(c||base).convertSRGBToLinear();pad.material.color.set(c?({'#ff3a30':'#f4453a','#1d74cc':'#5fb0f5','#dfe6ea':'#ffffff','#a86a00':'#c98210'}[c]||'#f7b53a'):'#8f9599').convertSRGBToLinear()};return g};
 /* Small black menu button in its frame. */
 b.small=(z,t)=>{const g=new T.Group;g.add(k.rbox(z*1.08*s,z*1.08*s,2*s,3*s,black(),.3*s));k.put(g,k.rbox(z*.9*s,z*.9*s,7*s,2.4*s,body('#17191b',{roughness:.6}),1*s),0,0,1.5*s);const q=k.text(t,{h:z*.235*s,w:700,color:'#ffffff'});q.material=q.material.clone();g.userData.lit=c=>q.material.color.set(c||'#f2f4f4').convertSRGBToLinear();g.userData.lit();k.put(g,q,0,0,10.4*s);return g};
 /* Rubber edged knob with a dished cap. r = outer trim ring, q = height. */
 b.knob=(r,q=40)=>{const g=new T.Group,turn=new T.Group,D=body('#101214',{roughness:.5});g.add(k.mesh(lathe([[r,0],[r,3],[r*.985,4],[r*.9,4],[r*.88,1]],60),body('#0b0c0d',{roughness:.45})));g.add(turn);
  turn.add(k.mesh(lathe([[r*.86,1],[r*.86,q*.12],[r*.89,q*.16],[r*.885,q*.3],[r*.85,q*.78],[r*.83,q*.88],[r*.8,q*.95],[r*.76,q],[r*.73,q*.99],[r*.7,q*.95],[r*.55,q*.89],[r*.3,q*.85],[0,q*.84]],72),D));
  const n=96,rib=[];for(let i=0;i<n;i++){const c=bx(r*.022,r*.028,q*.5,0,r*.868,q*.28);c.rotateZ(i/n*Math.PI*2);rib.push([c])}turn.add(b.merge(rib,body('#0a0b0c',{roughness:.9})));return g};
 /* Smooth turned knob in a dark well: r = radius, q = height above the panel. */
 b.spin=(r,q)=>{const g=new T.Group,turn=new T.Group;g.add(k.mesh(lathe([[r*1.12,0],[r*1.12,1.5],[r*1.06,2],[r*1.03,.6],[0,.6]],60),body('#08090a')));turn.add(k.mesh(lathe([[r,.8],[r,q-6],[r*.97,q-2.4],[r*.91,q],[r*.8,q],[r*.6,q-1],[0,q-2]],72),k.mat('#1d2023',{metalness:.35,roughness:.42})));g.add(turn);return g};
 b.screw=(r,cross,c)=>{const g=new T.Group;g.add(k.mesh(lathe([[r,0],[r,.8],[r*.86,1.2],[0,1.2]],24),body(c||'#0f1112',{roughness:.5})));if(cross)for(const a of [0,1])k.put(g,k.box((a?r*.3:r*1.1)*s,(a?r*1.1:r*.3)*s,.3*s,black()),0,0,1.25*s);else k.put(g,k.mesh(cyl(r*.36,.3,6),black()),0,0,1.2*s);return g};
 b.hole=r=>{const m=k.mesh(new T.CircleGeometry(r*s,18),black());m.castShadow=false;return m};
 /* Hexagon vent field drawn as a texture. w,h in px, pitch = distance between holes. */
 b.vent=(w,h,pitch,o={})=>{const full=o.full,cols=Math.round((full?w-pitch/2:w)/pitch),ry=pitch*.866,rows=Math.round((h-pitch)/ry)+1;w=(cols+(full?.5:0))*pitch;h=(rows-1)*ry+pitch*1.1;
  const cv=document.createElement('canvas');cv.width=Math.min(4096,Math.round(w*6));cv.height=Math.round(cv.width*h/w);const z=cv.width/w,g=cv.getContext('2d');
  for(let r=0;r<rows;r++){const sh=(r+1)%2;for(let i=0;i<cols-(full?0:sh);i++){const x=(pitch/2+sh*pitch/2+i*pitch)*z,y=(pitch*.55+r*ry)*z,R=pitch*(o.r||.47)*z;g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;g.lineTo(x+R*Math.cos(t),y+R*Math.sin(t))}g.closePath();g.fillStyle='#010202';g.fill();g.strokeStyle='#33383b';g.lineWidth=z*.3;g.stroke()}}
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w*s,h*s),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));return m};
 /* Flush glass display. */
 b.display=(w,h,draw,px=880)=>{const g=new T.Group;g.add(k.rbox(w*s,h*s,2.2*s,4*s,k.mat('#030404',{roughness:.15,metalness:.2}),.4*s));k.put(g,k.screen((w-5)*s,(h-5)*s,px,draw),0,0,2.6*s);return g};
 /* Rack front: rounded sheet with oval holes. W,H in px, holes = y of the holes. o.cut = openings [x1,y1,x2,y2]. */
 b.rack=(F,P,W,H,holes,c='#1a1d1f',o={})=>{const sh=new T.Shape,a=W/2*s,h=H/2*s,r=17*s;sh.moveTo(-a+r,-h);sh.lineTo(a-r,-h);sh.absarc(a-r,-h+r,r,-Math.PI/2,0);sh.lineTo(a,h-r);sh.absarc(a-r,h-r,r,0,Math.PI/2);sh.lineTo(-a+r,h);sh.absarc(-a+r,h-r,r,Math.PI/2,Math.PI);sh.lineTo(-a,-h+r);sh.absarc(-a+r,-h+r,r,Math.PI,Math.PI*1.5);
  for(const x of [24.5,W-24.5])for(const y of holes){const [cx,cy]=P(x,y),p=new T.Path,w=4.2*s,q=9.5*s;p.moveTo(cx-w,cy-q);p.lineTo(cx+w,cy-q);p.absarc(cx+w,cy,q,-Math.PI/2,Math.PI/2);p.lineTo(cx-w,cy+q);p.absarc(cx-w,cy,q,Math.PI/2,Math.PI*1.5);sh.holes.push(p)}
  for(const [x1,y1,x2,y2] of o.cut||[]){const p=new T.Path;[[x1,y1],[x2,y1],[x2,y2],[x1,y2]].forEach((q,i)=>i?p.lineTo(...P(...q)):p.moveTo(...P(...q)));p.closePath();sh.holes.push(p)}
  k.put(F,k.ext(sh,(o.d||9)*s,body(c),1.2*s),0,0,(o.z??-13)*s)};
 /* Front panel with a gently domed profile between x0 and x1. bulge = how far the middle stands out, d = thickness behind it. */
 b.dome=(F,P,x0,x1,H,bulge,d,c)=>{const n=14,h=H/2,pt=[[-d,h],[-d,-h]].reverse();for(let i=0;i<=n;i++){const y=h-H*i/n,q=Math.abs(y/h);pt.push([-bulge*q**2.4,y])}const g=new T.ExtrudeGeometry(k.shape(pt.map(q=>q.map(v=>v*s))),{depth:(x1-x0)*s,bevelEnabled:false});g.rotateY(-Math.PI/2);g.translate(P(x1,0)[0],0,0);const m=k.mesh(g,body(c));F.add(m);return m};
 /* Flat translucent key with a printed name, w x h px. g.lit(colour) lights it. */
 b.tile=(w,h,t,o={})=>{const g=new T.Group,base=o.c||'#5f686b';g.add(k.rbox((w+3)*s,(h+3)*s,1.4*s,4*s,body('#2a2f30'),.2*s));const m=k.rbox(w*s,h*s,(o.d||6)*s,3.4*s,k.mat(base,{roughness:.4,envMapIntensity:.35}),1.2*s);g.add(m);const q=k.text(t,{h:(o.h||7)*s,color:o.tc?'#ffffff':'#15181a',w:o.tc?600:700});if(o.tc){q.material=q.material.clone();q.material.color.set(o.tc)}g.userData.ink=c=>q.material.color.set(c||o.tc);if(q.geometry.parameters.width>w*.86*s)q.scale.setScalar(w*.86*s/q.geometry.parameters.width);k.put(g,q,0,0,((o.d||6)+1.6)*s);g.userData.lit=c=>m.material.color.set(c||base).convertSRGBToLinear();return g};
 /* Mains inlet with fuse holder under it. */
 b.iecf=(w,h,lt)=>{const g=new T.Group;g.add(k.rbox(w*s,h*s,5*s,4*s,body(lt?'#181b1d':'#121415'),1*s));const sh=k.shape([[-.36,.36],[.36,.36],[.36,-.02],[.24,-.1],[-.24,-.1],[-.36,-.02]].reverse().map(([x,y])=>[x*w*s,y*h*s]));k.put(g,k.ext(sh,.6*s,lt?body('#0a0c0d'):black(),0),0,h*.03*s,6*s);
  g.add(b.merge([[-.2,.1],[0,.24],[.2,.1]].map(([x,y])=>[bx(w*.05,h*.11,5),x*w*s,y*h*s,6.6*s]),nickel()));k.put(g,k.rbox(w*.76*s,h*.27*s,3*s,2*s,body(lt?'#23282b':'#17191a'),.6*s),0,-h*.29*s,5.6*s);k.put(g,k.frame(w*.4*s,h*.1*s,.6*s,.9*s,.6*s,body('#050606')),0,-h*.29*s,9.4*s);return g};
 /* Nine pin D connector (female), w = distance over the shell. */
 b.db9=(w=54)=>{const g=new T.Group,h=w*.5,D=(q,d,m,z)=>{const sh=k.shape([[-w/2*q,h*.42*q],[w/2*q,h*.42*q],[w*.43*q,-h*.42*q],[-w*.43*q,-h*.42*q]].reverse().map(p=>p.map(v=>v*s)));k.put(g,k.ext(sh,d*s,m,1.4*s),0,0,z*s)};D(1.08,2.4,nickel(),0);D(1,8,nickel(),2.4);D(.88,1,black(),10.2);
  const pin=[];for(let i=0;i<9;i++){const r=i<5?0:1,x=r?(i-5-1.5):(i-2);pin.push([cyl(w*.028,.5,10),x*w*.135*s,(r?-1:1)*h*.14*s,13.6*s])}g.add(b.merge(pin,body('#4a4234')));
  for(const x of [-1,1]){const n=new T.CylinderGeometry(w*.105*s,w*.105*s,7*s,6);n.rotateX(Math.PI/2);k.put(g,k.mesh(n,nickel()),x*w*.66*s,0,5*s);k.put(g,k.mesh(cyl(w*.05,.4,14),black()),x*w*.66*s,0,8.6*s)}return g};
 /* Flat control disc with a finger dimple. */
 b.dial=(r,q)=>{const g=new T.Group;g.add(k.mesh(lathe([[r*1.02,0],[r*1.02,1.4],[r,1.6]],64),black()));g.add(k.mesh(lathe([[r,0],[r,q*.55],[r*.985,q*.85],[r*.95,q],[r*.93,q*.97],[r*.9,q*.95],[0,q*.95]],72),body('#141618')));const d=k.mesh(new T.SphereGeometry(r*.37*s,28,14,0,Math.PI*2,0,Math.PI/2),body('#0c0e0f',{roughness:.5}));d.rotation.x=-Math.PI/2;d.scale.set(1,.3,1);k.put(g,d,r*.42*s,r*.34*s,q*.952*s);k.put(g,k.mesh(lathe([[r*.39,0],[r*.39,.8],[r*.36,.8]],36),body('#25282b')),r*.42*s,r*.34*s,q*.95*s);return g};
 /* Curved front skin, drawn in thin strips so that it can have real openings. Outline and holes: {y1,y2,L(y),R(y)} in px, y down from the top of the panel, x from its left edge.
    W,H = panel, bulge = how far the middle stands out, d = depth of the walls, off = shift of the surface. Middle of the panel sits at z = 0. */
 b.rr=(x1,y1,x2,y2,r)=>{const e=y=>{const q=y<y1+r?y1+r-y:y>y2-r?y-y2+r:0;return r-Math.sqrt(Math.max(0,r*r-q*q))};return{y1,y2,r,L:y=>x1+e(y),R:y=>x2-e(y)}};
 b.domeZ=(H,bulge)=>y=>-bulge*Math.pow(Math.abs(y-H/2)/(H/2),2.4);
 b.skin=(o)=>{const {W,H,bulge,d,out,holes=[],off=0}=o,Z=b.domeZ(H,bulge),pos=[],nor=[],X=x=>(x-W/2)*s,Y=y=>(H/2-y)*s,z=y=>(Z(y)+off)*s,ys=new Set;
  const add=(a,c,n)=>{const m=Math.max(1,Math.ceil((c-a)/n));for(let i=0;i<=m;i++)ys.add(+(a+(c-a)*i/m).toFixed(3))};add(out.y1,out.y2,6);for(const h of [out,...holes]){const r=h.r||0;if(r){add(h.y1,h.y1+r,r/9);add(h.y2-r,h.y2,r/9)}add(h.y1,h.y2,h.n||6)}
  const S=[...ys].filter(y=>y>=out.y1-.01&&y<=out.y2+.01).sort((a,c)=>a-c).filter((y,i,l)=>!i||y-l[i-1]>.02);
  const N=y=>{const e=.5,a=(Z(y+e)-Z(y-e))/(2*e),l=Math.hypot(1,a);return[0,a/l,1/l]};
  const quad=(p,n)=>{for(const i of [0,1,2,0,2,3]){pos.push(...p[i]);nor.push(...n[i])}};
  const face=(ya,yb,la,ra,lb,rb)=>quad([[X(lb),Y(yb),z(yb)],[X(rb),Y(yb),z(yb)],[X(ra),Y(ya),z(ya)],[X(la),Y(ya),z(ya)]],[N(yb),N(yb),N(ya),N(ya)]);
  const wall=(xa,ya,xb,yb,dd,flip)=>{const dx=(xb-xa),dy=(yb-ya),l=Math.hypot(dx,dy)||1,n=[dy/l,dx/l,0].map(v=>flip?-v:v);const q=[[X(xa),Y(ya),z(ya)],[X(xb),Y(yb),z(yb)],[X(xb),Y(yb),-dd*s],[X(xa),Y(ya),-dd*s]];if(!flip)q.reverse();quad(q,[n,n,n,n])};
  for(let i=0;i<S.length-1;i++){const a=S[i],c=S[i+1],m=(a+c)/2,A=a+.001,C=c-.001,cut=holes.filter(h=>m>h.y1&&m<h.y2).sort((p,q)=>p.L(m)-q.L(m));let la=out.L(A),lb=out.L(C);for(const h of cut){face(a,c,la,h.L(A),lb,h.L(C));wall(h.L(A),a,h.L(C),c,d,false);wall(h.R(A),a,h.R(C),c,d,true);la=h.R(A);lb=h.R(C)}face(a,c,la,out.R(A),lb,out.R(C));wall(out.L(A),a,out.L(C),c,d,true);wall(out.R(A),a,out.R(C),c,d,false)}
  for(const [h,f] of [[out,0],...holes.map(h=>[h,1])]){wall(h.L(h.y1+.001),h.y1,h.R(h.y1+.001),h.y1,d,!!f);wall(h.L(h.y2-.001),h.y2,h.R(h.y2-.001),h.y2,d,!f)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const m=(o.m||body(o.c)).clone();m.side=T.DoubleSide;return k.mesh(g,m)};
 /* D connector in drawing pixels: w = shell width, kind = f9, f15, f25, v15 (three rows of five) or p3 (three power pins), hx = distance of the locking screws */
 b.dsub=(w,kind,hx,h0)=>{const T=THREE,g=new T.Group,pw=kind[0]=='p',h=h0||(pw?w*.31:Math.min(26,w*.5)),a=w/2,c=h/2,e=h*(pw?.12:.2),D=q=>[[-a*q,c*.86*q],[a*q,c*.86*q],[(a-e)*q,-c*.86*q],[-(a-e)*q,-c*.86*q]].reverse(),A=[],B=[],C=[],cyl=(r,d,n,z)=>{const m=new T.CylinderGeometry(r*s,r*s,d*s,n);m.rotateX(Math.PI/2);m.translate(0,0,(d/2+z)*s);return m};
  const ex=(p,d,z,o)=>{const sh=k.shape(p.map(q=>q.map(v=>v*s)));if(o){const m=new T.Path;o.forEach(([x,y],i)=>i?m.lineTo(x*s,y*s):m.moveTo(x*s,y*s));m.closePath();sh.holes.push(m)}const m=new T.ExtrudeGeometry(sh,{depth:d*s,bevelEnabled:false});m.translate(0,0,z*s);return m};
  const inn=D(w>90?.94:.88),n=+kind.slice(1);A.push(ex(D(w>90?1.07:1.16),2.2,0),ex(D(1),8,2.2,inn));B.push(ex(inn,.8,pw?3:8));
  if(pw)for(let i=0;i<n;i++){const m=cyl(w*.058,6,14,3.4);m.translate((i-(n-1)/2)*w*.25*s,0,0);C.push(m)}else if(kind[0]=='v')for(let i=0;i<n;i++){/* three rows of five */const r=i/5|0,m=cyl(w*.024,.4,8,8.8);m.translate(((i%5)-2+(r-1)*-.25)*w*.145*s,(1-r)*h*.24*s,0);C.push(m)}else{const u=Math.ceil(n/2),p=w*(w>90?.86:.72)/u;for(let i=0;i<n;i++){const m=cyl(Math.min(1.9,p*.26),.4,8,8.8);m.translate((i<u?i-(u-1)/2:i-u-(u-2)/2)*p*s,(i<u?1:-1)*h*.16*s,0);C.push(m)}}
  for(const d of [-1,1]){const m=cyl(6.4,6,6,0);m.translate(d*hx*s,0,0);A.push(m);const i=cyl(3,.4,10,6.1);i.translate(d*hx*s,0,0);B.push(i)}
  const N=nickel().clone();N.side=T.DoubleSide;g.add(b.merge(A.map(v=>[v,0,0,0]),N),b.merge(B.map(v=>[v,0,0,0]),black()),b.merge(C.map(v=>[v,0,0,0]),pw?k.mat('#e3b34a',{metalness:.8,roughness:.3}):body('#5b523f')));return g};
 /* BNC without a nut, as used for analog video and reference */
 b.bncp=pts=>{const T=THREE,g=new T.Group,n=nickel().clone();n.side=T.DoubleSide;const A=[],B=[],C=[];for(const [x,y] of pts){const P=m=>{m.translate(x,y,0);return m},cy=(r,d,z,q)=>{const m=new T.CylinderGeometry(r*s,r*s,d*s,q);m.rotateX(Math.PI/2);m.translate(0,0,(d/2+z)*s);return m};const bx1=new T.BoxGeometry(28*s,28*s,4*s);bx1.translate(0,0,2*s);A.push(P(bx1),P(lathe([[13.2,4],[13.2,29],[14.2,30],[14.2,32.5],[13.2,33.5],[12,33.5],[11.6,32],[11.6,14]],24)));for(const d of [-1,1]){const m=new T.CylinderGeometry(1.9*s,1.9*s,3*s,8);m.rotateZ(Math.PI/2);m.translate(d*14.2*s,0,25*s);A.push(P(m))}B.push(P(cy(11.6,.8,14,22)));C.push(P(cy(1.6,9,14.8,8)))}
  g.add(b.merge(A.map(v=>[v,0,0,0]),n),b.merge(B.map(v=>[v,0,0,0]),k.mat('#3b3e40',{roughness:.7,envMapIntensity:.3})),b.merge(C.map(v=>[v,0,0,0]),k.mat('#e3b34a',{metalness:.8,roughness:.3})));return g};
 /* Mini DisplayPort shape of a Thunderbolt 1 or 2 port */
 b.tbolt=()=>{const g=new THREE.Group,o=q=>[[-12.6*q,8*q],[12.6*q,8*q],[12.6*q,-3.6*q],[8.6*q,-8*q],[-8.6*q,-8*q],[-12.6*q,-3.6*q]].map(p=>p.map(v=>v*s)).reverse(),sh=k.shape(o(1)),h=new THREE.Path;o(.8).forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));h.closePath();sh.holes.push(h);g.add(k.ext(sh,3*s,nickel(),0));k.put(g,k.ext(k.shape(o(.8)),.4*s,black(),0),0,0,.3*s);k.put(g,k.box(15*s,3.6*s,2*s,body('#d9dcdb')),0,.6*s,1.4*s);return g};
 /* Connectors in millimetres. u = drawing pixels per millimetre. */
 b.io=u=>{const S=s*u,q=n=>n/s*S,mm=l=>l.map(p=>p.map(v=>v*u)),P2=(o,i,d,m)=>{const g=k.shape(o.slice().reverse().map(p=>p.map(v=>v*S))),p=new T.Path;i.forEach(([a,c],n)=>n?p.lineTo(a*S,c*S):p.moveTo(a*S,c*S));p.closePath();g.holes.push(p);return k.ext(g,d*S,m,0)};
  const bx2=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),br=()=>k.mat('#e3b34a',{metalness:.8,roughness:.3}),disc=(r,m)=>k.mesh(new T.CircleGeometry(r*S,32),m),turn=(l,m,n=40)=>{const c=m.clone();c.side=T.DoubleSide;return k.mesh(lathe(mm(l),n),c)},H=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h*.08],[w*.375,-h/2],[-w*.375,-h/2],[-w/2,-h*.08]],R=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2],[-w/2,-h/2]];
  const I={u};
  I.hdmi=()=>{const g=new T.Group;g.add(k.rbox(16.4*S,7.4*S,.3*S,.4*S,black(),0));g.add(P2(H(15.2,6),H(14.1,4.9),1.1,nickel()));k.put(g,bx2(14.2,5,.3,black()),0,0,.35*S);k.put(g,bx2(11.6,1.4,.6,body('#15181a')),0,.35*S,.6*S);g.add(b.merge([...Array(10)].map((_,i)=>[bx(.42*u,.16*u,.5*u),(i-4.5)*S,-.48*S,.45*S]),br()));for(const x of [-2.4,2.4])k.put(g,bx2(1.6,.5,.4,nickel()),x*S,2.2*S,.6*S);return g};
  I.dp=()=>{const g=new T.Group,o=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2],[-w/2+h*.32,-h/2],[-w/2,-h*.18]];g.add(k.rbox(18.6*S,6.8*S,.3*S,.4*S,black(),0));g.add(P2(o(17.9,6.1),o(16.7,4.9),1.1,nickel()));k.put(g,bx2(16.6,4.8,.3,black()),0,0,.35*S);k.put(g,bx2(13,1.5,.6,body('#15181a')),0,.4*S,.6*S);g.add(b.merge([...Array(10)].map((_,i)=>[bx(.4*u,.16*u,.5*u),(i-4.5)*1.15*S,-.5*S,.45*S]),br()));return g};
  I.usbm=()=>{const g=new T.Group,o=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h*.1],[w*.4,-h/2],[-w*.4,-h/2],[-w/2,-h*.1]];g.add(k.rbox(8.6*S,4.8*S,.2*S,.5*S,black(),0));g.add(P2(o(7.6,3.8),o(6.9,3.1),1.6,nickel()));k.put(g,bx2(6.9,3.1,.3,black()),0,0,.3*S);k.put(g,bx2(4.8,.9,1.2,body('#15181a')),0,.3*S,.8*S);return g};
  I.usbc=()=>{const g=new T.Group;g.add(k.rbox(9.8*S,4.1*S,.2*S,1.8*S,black(),0));g.add(k.frame(8.9*S,3.3*S,1.2*S,.4*S,1.65*S,nickel()));k.put(g,k.rbox(8.1*S,2.5*S,.2*S,1.2*S,black(),0),0,0,.2*S);k.put(g,k.rbox(5.6*S,.75*S,.8*S,.2*S,body('#15181a'),0),0,0,.4*S);return g};
  /* empty cage for an optical module */
  I.sfp=()=>{const g=new T.Group,al=k.mat('#a8a4a0',{metalness:.9,roughness:.35,envMapIntensity:.6});g.add(P2(R(14.8,10.6),R(13.8,9.4),1,al));k.put(g,bx2(13.9,9.5,.2,black()),0,0,.15*S);k.put(g,bx2(13.6,2.6,.3,k.mat('#8d8a88',{metalness:.8,roughness:.4,envMapIntensity:.5})),0,3.3*S,.35*S);k.put(g,bx2(4.6,1.4,.4,black()),0,2.6*S,.45*S);k.put(g,bx2(11,3.6,.5,body('#191c1e')),0,-1.6*S,.4*S);for(const y of [-.5,-2.8])g.add(b.merge([...Array(10)].map((_,i)=>[bx(.55*u,1.3*u,.3*u),(i-4.5)*1.02*S,y*S,.65*S]),br()));for(const x of [-5.4,5.4])k.put(g,bx2(1.6,.8,.7,al),x*S,-5.5*S,.4*S);return g};
  const xs=(g)=>{for(const [x,y] of [[-10.2,9.9],[9.7,-9.9]]){const z=turn([[2.9,0],[2.9,.7],[2.5,1],[0,1]],body('#2f3539'),24);k.put(g,z,x*S,y*S,0);const st=k.shape([...Array(12)].map((_,i)=>{const a=i*Math.PI/6,r=(i%2?1.05:1.6)*S;return[Math.cos(a)*r,Math.sin(a)*r]}));k.put(g,k.ext(st,.05*S,black(),0),x*S,y*S,1.02*S)}};
  /* XLR sockets: m = male (output), f = female (input) with latch */
  I.xlrm=(n=3)=>{const g=new T.Group,c=body('#2f3539');g.add(turn([[10.8,0],[10.8,1.1],[10.4,1.5],[8.9,1.5],[8.5,1.2],[8.5,-7]],c,48));k.put(g,disc(8.5,body('#23282b')),0,0,-6*S);k.put(g,k.mesh(new T.RingGeometry(8.2*S,8.5*S,20,1,Math.PI*.31,Math.PI*.38),nickel()),0,0,1.1*S);k.put(g,bx2(1.7,1.7,1,black()),0,-7.2*S,-.2*S);for(const x of [-7.9,7.9])k.put(g,bx2(1.2,4.2,.6,black()),x*S,0,.9*S);
   for(const [x,y] of n==4?[[-3.8,-.2],[-2.1,-4],[2.3,-3.1],[4.4,.8]]:[[-3.75,0],[3.75,0],[0,-4.1]]){k.put(g,turn([[1.2,0],[1.2,5.4],[.9,6.2],[.4,6.6],[0,6.7]],br(),18),x*S,y*S,-6*S)}xs(g);return g};
  I.xlrf=(n=3,bare)=>{const g=new T.Group,c=body(n==5?'#33383b':'#1f2427');g.add(turn([[10.8,0],[10.8,1.4],[10.2,2],[9.4,2],[9.2,1.4]],c,48));g.add(turn([[8.6,1],[8.2,1.4],[7.7,1.5],[0,1.5]],c,44));k.put(g,k.mesh(new T.RingGeometry(8.6*S,9.3*S,44),black()),0,0,.8*S);for(const [x,y] of n==5?[[4.2,1],[3.4,-2.5],[0,-4.1],[-3.4,-2.5],[-4.1,1.5]]:[[-3.75,0],[3.75,0],[0,-3.9]])k.put(g,disc(n==5?.8:1.3,black()),x*S,y*S,1.56*S);if(n==5)[[5.7,1.5],[5,-2],[1.3,-5.9],[-5,-2],[-5.7,1.8]].forEach(([x,y],i)=>k.put(g,k.text(''+(i+1),{h:1.1*S,color:'#6b7276',w:600}),x*S,y*S,1.58*S));
   k.put(g,bx2(5.6,3.4,1.6,body('#1b1e20')),0,9*S,1.2*S);k.put(g,bx2(3.6,2,.8,nickel()),0,9.4*S,2*S);const t=k.rbox((n==5?11:9.8)*S,(n==5?5.2:4.9)*S,1.6*S,(n==5?2.55:1.1)*S,k.mat(n==5?'#9da1a0':'#c9ccca',{metalness:.5,roughness:.35,envMapIntensity:.5}),.3*S);k.put(g,t,0,14.7*S,1.2*S);k.put(g,k.text('PUSH',{h:2.6*S,color:'#6b7072',w:600}),0,14.7*S,3.2*S);if(!bare)xs(g);return g};
  I.rca=c=>{const g=new T.Group,n=nickel();g.add(turn([[5,0],[5,.7],[4.7,1.1],[4.3,1.1]],n));g.add(turn([[4.2,0],[4.2,8.3],[3.9,8.6],[3.5,8.6]],n));g.add(turn([[3.5,0],[3.5,8.3],[1.7,8.3],[1.7,3]],k.mat(c,{roughness:.45,envMapIntensity:.4})));k.put(g,disc(1.75,black()),0,0,3.2*S);return g};
  I.toslink=()=>{const g=new T.Group,c=body('#1c2022');g.add(k.ext(k.shape([[-5.2,-4.7],[5.2,-4.7],[5.2,4.7],[-5.2,4.7]].map(p=>p.map(v=>v*S))),.9*S,c,.2*S));k.put(g,k.ext(k.shape([[-3.9,3.4],[-3.9,-1.6],[-2.6,-3.6],[2.6,-3.6],[3.9,-1.6],[3.9,3.4]].map(p=>p.map(v=>v*S))),.1*S,black(),0),0,0,1.1*S);k.put(g,k.ext(k.shape([[-2.7,3.2],[-2.7,-1],[-1.8,-2.6],[1.8,-2.6],[2.7,-1],[2.7,3.2]].map(p=>p.map(v=>v*S))),.4*S,body('#23282a'),.1*S),0,0,1.15*S);return g};
  I.led=()=>{const g=new T.Group;g.add(b.hole(1.05*u));k.put(g,k.mesh(new T.CircleGeometry(.7*S,16),body('#2a2f31')),0,0,.04*S);return g};
  /* eight way switch block. pitch 2.54, OFF is up. returns the group and a function that moves the levers */
  I.dip=()=>{const g=new T.Group,bl=k.mat('#05286e',{roughness:.6,envMapIntensity:.3}),dk=k.mat('#020d28',{roughness:.7,envMapIntensity:.2}),lv=[];g.add(bx2(21,9.6,3,bl));for(let i=1;i<=8;i++){const x=(i-4.5)*2.54;k.put(g,bx2(1.5,4,.1,dk),x*S,2*S,1.52*S);lv.push(k.put(g,bx2(1.35,1.7,1.5,k.mat('#dfe3e2',{roughness:.5,envMapIntensity:.4})),x*S,3*S,2.1*S));k.put(g,k.text(''+i,{h:2.1*S,color:'#e8ebea',w:600}),x*S,-1.9*S,1.56*S)}k.put(g,k.text('ON',{h:1.7*S,color:'#e8ebea',w:600}),-8.9*S,-3.9*S,1.56*S);return{g,set:a=>lv.forEach((l,i)=>l.position.y=(a?.[i]?.95:3)*S)}};
  return I};
 return b};
