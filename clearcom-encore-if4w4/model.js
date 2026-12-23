/* Clear-Com Encore IF4W4 four-channel four-wire interface, 3D model. 1 unit = 20 mm. 483 x 44.5 x 197 mm (manual, PDF page 16).
   Front: Clear-Com's square-on photo, 0.1231 mm per unit used here. Rear: the same, 0.1072 (scale from the 5 mm pitch of the terminals), which makes the case 420 mm wide.
   Depth, side holes and screws on top: side photo and the photos at an angle, corrected for perspective. */
function buildIF4(k){
 const T=k.T,U=.05,m=v=>v*U,PI=Math.PI,D=190,FT=4.8,CW=420,HH=42;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.42),envMapIntensity:o.metalness>.5?.8:.14,roughness:.75,metalness:.05,shadowSide:T.BackSide,...o});
 const flat=c=>new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide}),nick=()=>mat('#d3cec3',{metalness:.85,roughness:.3,side:T.DoubleSide}),zinc=(c='#8b9091')=>mat(c,{metalness:.72,roughness:.55,envMapIntensity:.5}),blk=(o={})=>mat('#101214',{roughness:.6,envMapIntensity:.06,side:T.DoubleSide,...o}),dark=()=>flat('#050607'),gold=()=>mat('#e4cf96',{metalness:.8,roughness:.3,side:T.DoubleSide}),paint=()=>mat('#364250',{roughness:.7,envMapIntensity:.2});
 const lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(PI/2);return k.mesh(g,mt)};
 const F=k.group(null,0,0,0),R=k.group(null,0,0,-m(D));R.rotation.y=PI;
 const fp=(x,y)=>[(x-1960)*.1231,(182-y)*.1245],rp=(x,y)=>[(x-1960)*.1072,(203-y)*.1072],W='#f1f4f4',INK='#17191b';
 const at=(p,q,x,y,o,z=0)=>{const [a,b]=q(x,y);return k.put(p,o,m(a),m(b),m(z))},P=(i,o,z=5,x={})=>k.part(i,o,{zoom:z,...x}),box=(g,w,h,d,x,y,z,mt)=>{const o=k.box(m(w),m(h),m(d),mt);o.position.set(m(x),m(y),m(z));g.add(o);return o};
 const txt=(p,q,s,x,y,h,c,o={})=>at(p,q,x,y,k.text(s,{h:m(h*1.12),w:700,color:c,...o}),.07);
 /* text as wide as in the photo, from pixel a to pixel b */
 const fit=(p,q,s,a,b,y,h,c,o)=>{const e=txt(p,q,s,(a+b)/2,y,h,c,o);p.updateMatrixWorld(true);const w=new T.Box3().setFromObject(e).getSize(new T.Vector3).x;e.scale.x*=m(Math.abs(q(b,0)[0]-q(a,0)[0]))/w;return e};
 const line=(p,q,x1,y1,x2,y2,c,t=.45)=>{const [a,b]=q(x1,y1),[d,e]=q(x2,y2),o=k.box(m(Math.abs(a-d)+t),m(Math.abs(b-e)+t),m(.04),flat(c));o.castShadow=false;return k.put(p,o,m((a+d)/2),m((b+e)/2),m(.04))};
 const poly=(w,h)=>k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(m))),slot=(sh,a,b,w,h)=>{const r=m(h/2),p=new T.Path,X=m(a),Y=m(b),l=m((w-h)/2);p.absarc(X+l,Y,r,-PI/2,PI/2);p.absarc(X-l,Y,r,PI/2,PI*1.5);p.closePath();sh.holes.push(p)},hole=(sh,a,b,r)=>{const p=new T.Path;p.absarc(m(a),m(b),m(r),0,PI*2);sh.holes.push(p)},rect=(sh,a,b,w,h)=>{const p=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([x,y],i)=>i?p.lineTo(m(a+x),m(b+y)):p.moveTo(m(a+x),m(b+y)));p.closePath();sh.holes.push(p)};
 const CH=['A','B','C','D'],X0=[404,1125,1847,2570],LY=[119,160,201,242],TR=[[89,'in',0],[162,'nullr',50],[233,'nulll',0],[304,'nullc',50],[375,'out',0]],Y=229,JX=[3257,255],XL=[3441,178];
 /* front plate */
 {const sh=poly(483,44.5);for(const x of [71,3849])for(const y of [55,311])slot(sh,...fp(x,y),10.2,7.2);X0.forEach((x,i)=>{LY.forEach(y=>hole(sh,...fp(x-70,y),2.05));hole(sh,...fp(x,250),4.75);TR.forEach(t=>hole(sh,...fp(x+t[0],Y),2.95));if(i)slot(sh,...fp(x+502,232),9.6,6)});hole(sh,...fp(...JX),3.5);hole(sh,...fp(...XL),10.6);const o=k.ext(sh,m(FT),paint(),m(.25));o.position.z=-m(FT);F.add(o)}
 /* lights: dark behind their holes, as in every photo */
 const lens=(id,x,y)=>{const g=new T.Group;at(F,fp,x,y,g);g.add(lathe([[1.95,-4],[1.95,-.6],[1.7,-.1],[1,.2],[0,.3]],mat('#2b3036',{roughness:.3,envMapIntensity:.3}),26));P(id,g,4)};
 /* screwdriver controls: notched wheel with a slot; the L control has an arrow */
 const trim=(id,x,a0,cream,key)=>{const g=new T.Group;at(F,fp,x,Y,g);const n=new T.Group,sh=k.shape(Array.from({length:68},(_,j)=>{const a=j/68*PI*2,r=j%4<2?2.65:2.35;return [m(r*Math.cos(a)),m(r*Math.sin(a))]})),w=k.ext(sh,m(3),mat(cream?'#f3e9d8':'#9fb0bf',{roughness:.5}),m(.1));w.position.z=-m(2.8);n.add(w);const c=cream?'#b9a98f':'#3d4a56';
  if(id=='nulll'){const a=k.plate([[-.4,-1.6],[.4,-1.6],[.4,.1],[1.15,.1],[0,1.75],[-1.15,.1],[-.4,.1]].map(v=>v.map(m)),m(.06),flat(c),0);a.position.z=m(.32);n.add(a)}else box(n,.75,3.9,.06,0,0,.34,flat(c));g.add(n);const b=k.cyl(m(2.95),m(.3),dark());b.position.z=-m(3.6);g.add(b);const u=s=>{n.rotation.z=-(s[key]??a0)*PI/180};u({});k.screens.push(u);P(id,g,3.8,{turn:1})};
 /* slide switch: round metal knob in a slot */
 const slide=(p,q,i,x,y,key,pos,wd)=>{const g=new T.Group;at(p,q,x,y,g);const n=new T.Group;n.add(lathe([[2.75,-4],[2.75,3.4],[2.5,3.7],[2.1,3.7],[2.1,3.2],[0,3.2]],nick(),30));n.add(lathe([[2.1,3.22],[0,3.22]],dark(),24));for(let j=-2;j<3;j++)box(n,.35,3.3,.35,j*.8,0,3.3,mat('#4a5054'));g.add(n);box(g,wd,7.4,.4,0,0,p==R?-1.6:-4.9,dark());const u=s=>{n.position.x=m(pos(s[key]))};u({});k.screens.push(u);P(i,g,4.6)};
 X0.forEach((x,i)=>{const c=CH[i];['power','linkled','level','level'].forEach((id,j)=>lens(id,x-70,LY[j]));
  {const g=new T.Group;at(F,fp,x,250,g);g.add(lathe([[4.3,-4],[4.3,2.6],[4,3],[0,3]],blk({color:lin('#1f2326').multiplyScalar(.6)}),40));const b=k.cyl(m(4.75),m(.3),dark());b.position.z=-m(4.2);g.add(b);P('nulltest',g,4.5,{press:1})}
  TR.forEach(([d,id,a])=>trim(id,x+d,a,/in|out/.test(id),id+c));if(i)slide(F,fp,'link',x+502,232,'l'+c,v=>v?1.7:-1.7,12)});
 {const g=new T.Group;at(F,fp,...JX,g);g.add(lathe([[3.4,-3],[3.4,.3],[3,.6],[1.95,.6],[1.85,.2],[1.85,-3]],mat('#a29b8c',{metalness:.85,roughness:.34,side:T.DoubleSide}),36));const c=k.cyl(m(1.9),m(.08),dark());c.position.z=-m(1.6);g.add(c);P('monjack',g,4)}
 /* 4-pin headset connector, black shell, two black screws */
 {const g=new T.Group;at(F,fp,...XL,g);g.add(lathe([[11.1,0],[11.1,.9],[10.6,1.6],[9,1.6],[8.6,1]],blk({color:lin('#1c1f22').multiplyScalar(.6)}),56));const wl=lathe([[8.6,1],[8.4,-10.8],[0,-10.8]],flat('#121315'),56);wl.castShadow=false;g.add(wl);
  /* pins on the photo: two above, two below */
  for(const [x,y] of [[-4.3,.4],[4.3,.4],[-2.1,-3.6],[2.1,-3.6]]){const q=lathe([[1.05,-10.6],[1.05,-3],[.6,-2],[0,-1.9]],gold(),18);q.position.set(m(x),m(y),0);g.add(q)}
  for(const s of [-1,1]){const e=new T.Group;e.position.set(m(s*9.7),-m(s*9.9),m(.05));e.add(lathe([[2.8,0],[2.6,.7],[1.7,1.2],[0,1.2]],blk({color:lin('#25292c').multiplyScalar(.6)}),28));const h=k.cyl(m(1.1),m(.06),dark(),{seg:6});h.position.z=m(1.2);e.add(h);g.add(e)}P('monxlr',g,5.5)}
 /* front printing */
 {const t=(s,x,y,h=2,o)=>txt(F,fp,s,x,y,h,W,o),f=(s,a,b,y,h=2,o)=>fit(F,fp,s,a,b,y,h,W,o),l=(...a)=>line(F,fp,...a,W);
  X0.forEach((x,i)=>{f('Power',x-165,x-105,119);f('Link',x-146,x-105,160);f('Level',x-168,x-117,220);l(x-105,201,x-93,201);l(x-105,201,x-105,242);l(x-105,242,x-93,242);f('Null',x-24,x+24,311,2.1);f('Test',x-24,x+24,333,2.1);
   f('In',x+73,x+95,171,2.2);f('Out',x+351,x+394,171,2.2);f('Null',x+206,x+252,171,2.2);l(x+157,171,x+198,171);l(x+157,171,x+157,184);l(x+260,171,x+301,171);l(x+301,171,x+301,184);t('R',x+157,268,2.2);t('L',x+229,268,2.2);t('C',x+301,268,2.2);
   const a=x-90,b=x+(i?538:396),c=i?x+223:x+147;f('Channel '+CH[i],c-87,c+87,42,2.2);l(a,42,c-94,42);l(c+94,42,b,42);l(a,42,a,85);l(b,42,b,85);
   if(i){f('Link',x+474,x+525,185,2.2);f('Off',x+438,x+466,268,2);f('On',x+531,x+558,268,2);f('A + '+CH[i],x+468,x+531,305,2.3)}});
  f('Null Monitor',3276,3420,315,2.2);l(3257,291,3257,315);l(3257,315,3271,315);l(3440,276,3440,315);l(3425,315,3440,315);f('IF4W4',3705,3797,271,3,{w:'italic 700'});f('Clear-Com Encore',3516,3786,309,3)}
 /* ---- rear ---- */
 const RX={D:[242,525,836],C:[1184,1469,1782],B:[2136,2422,2736],A:[3091,3381,3697]};
 {const sh=poly(CW,HH);for(const [a,b,c] of Object.values(RX)){hole(sh,...rp(a,202),11);slot(sh,...rp(b,259),13.5,5.7);rect(sh,...rp(c,247),26,12)}const o=k.ext(sh,m(1.2),zinc(),0);o.position.z=-m(1.2);R.add(o)}
 /* 3-pin XLR, female */
 const xlr=(i,x,y)=>{const g=new T.Group;at(R,rp,x,y,g);g.add(lathe([[12.1,0],[12.1,.7],[11.6,1.3],[10,1.3],[9.6,.8]],blk(),56));const c=lathe([[9.6,.8],[9.4,-10.6],[0,-10.6]],flat('#141618'),56);c.castShadow=false;g.add(c);
  const e=k.cyl(m(7.8),m(10.6),blk({color:lin('#24282b').multiplyScalar(.6)}));e.position.z=-m(10.8);g.add(e);for(const [a,b] of [[-4,-.5],[4,-.5],[0,-4.5]]){const r=lathe([[1.9,-.15],[1.75,.05],[1.35,.05],[1.3,-3]],mat('#d8b15a',{metalness:.8,roughness:.3,side:T.DoubleSide}),22);r.position.set(m(a),m(b),0);g.add(r);const h=k.cyl(m(1.35),m(.05),dark());h.position.set(m(a),m(b),-m(.17));g.add(h)}const kk=k.cyl(m(1.5),m(.06),dark());kk.position.set(0,m(1.6),-m(.18));g.add(kk);box(g,4.6,3.4,2,0,8.9,-.6,blk({color:lin('#2b3033').multiplyScalar(.6)}));
  for(const s of [-1,1]){const q=new T.Group;q.position.set(m(s*9.5),-m(s*12),m(.1));q.add(lathe([[3.2,0],[3.2,.5],[2.1,.7],[0,.7]],mat('#e2e4e2',{roughness:.4}),28));q.add(lathe([[2,.6],[1.8,1.7],[1,1.8],[.9,1],[0,1]],nick(),22));g.add(q)}P(i,g,6.5)};
 /* five-way plug in its socket: wires go in at the back, screws on top */
 const GN='#78bf68',GM=mat(GN,{roughness:.6,envMapIntensity:.12});
 const term=(i,x,y)=>{const g=new T.Group;at(R,rp,x,y,g);const w=26.4,h=16,sh=poly(w,h);for(let j=-2;j<3;j++)rect(sh,j*5.06,-2.7,2.9,3.6);box(g,w+1,11.6,8,0,-2,-4,mat('#3f9a5e',{roughness:.6}));const b=k.ext(sh,m(3.4),GM,m(.2));b.position.z=m(3.6);g.add(b);box(g,w,h,3.4,0,0,1.8,GM);box(g,w,5,1.2,0,5.4,6.2,GM);
  for(let j=-2;j<3;j++){const X=j*5.06;box(g,2.9,3.6,.1,X,-2.7,3.7,flat('#0b120b'));box(g,2.6,2.2,1,X,-2.2,4,mat('#7d7a70',{metalness:.7,roughness:.4}));const c=k.cyl(m(1.5),m(.1),flat('#1a3518'));c.rotation.x=-PI/2;c.position.set(m(X),m(h/2+.03),m(4.6));g.add(c);const n=k.cyl(m(1.25),m(.12),nick());n.rotation.x=-PI/2;n.position.set(m(X),m(h/2+.06),m(4.6));g.add(n);if(j<2)box(g,.4,2.4,.1,X+2.53,-6.6,7.05,flat('#2f6b2c'))}P(i,g,6)};
 for(const c of CH){const [a,b,d]=RX[c];xlr('intercom',a,202);slide(R,rp,'txlevel',b,259,'tx'+c,v=>((v??0)==0?1:v==-20?0:-1)*3.7,15);term('fourwire',d,247);
  const f=(s,p,q,y,h=2.2)=>fit(R,rp,s,p,q,y,h,INK),t=(s,x,y,h=2.2)=>txt(R,rp,s,x,y,h,INK);f('Channel '+c,a-98,a+98,362,2.5);f('4-Wire Transmit Level',b-127,b+127,205);f('-40dB',b-114,b-47,312);f('-20dB',b-33,b+35,312);f('0dB',b+61,b+106,312);for(const [n,o] of [[5,-95],[4,-48],[2,47],[1,94]])t(''+n,d+o,341);f('Transmit',d-117,d-16,366);f('Receive',d+24,d+115,366)}
 /* ==== case: tray with bent flanges at the front, lid with nine screws ==== */
 {const C=new T.Group;k.scene.add(C);const L=D-FT-1.5,mz=-FT-1.5-L/2+.6;box(C,CW,1.2,L-1.2,0,-HH/2+.6,mz+.6,zinc());box(C,CW+.4,1.2,L+.6,0,HH/2+.2,mz-.3,mat('#7c8586',{metalness:.72,roughness:.55,envMapIntensity:.42}));
  for(const s of [-1,1]){const sh=poly(L,HH-.6);for(const z of [62,156])hole(sh,mz+z,-.6,3.4);const g=new T.Group,o=k.ext(sh,m(1.2),zinc(),0);o.rotation.y=PI/2;o.scale.x=-1;o.material.side=T.DoubleSide;g.add(o);g.position.set(m(s*CW/2-(s>0?1.2:0)),-m(.3),m(mz));C.add(g);for(const z of [62,156]){const c=k.cyl(m(3.4),m(.2),dark());c.rotation.y=PI/2;c.position.set(m(s*(CW/2-1.6)),-m(.9),-m(z));C.add(c)}
   box(C,12.5,HH-1.5,1.4,s*(CW/2+5.6),-.4,-FT-.7,zinc());for(const y of [16,-16]){const X=s*(CW/2+5.6),n=k.cyl(m(4.4),m(3.4),nick(),{seg:6});n.position.set(m(X),m(y),-m(FT+4.9));C.add(n);const w=k.cyl(m(5),m(.6),nick());w.position.set(m(X),m(y),-m(FT+2));C.add(w);const q=k.cyl(m(2.1),m(3.6),nick());q.position.set(m(X),m(y),-m(FT+8.2));C.add(q)}}
  for(const [x,z] of [[-127,-12],[127,-12],[-204,-32],[204,-32],[-204,-165],[204,-165],[-165,-184],[0,-184],[165,-184]]){const g=new T.Group;g.rotation.x=-PI/2;g.position.set(m(x),m(HH/2+.8),m(z));g.add(lathe([[2.8,0],[2.6,.5],[1.6,.9],[0,.95]],nick(),22));for(const a of [0,PI/2]){const c=box(g,2.4,.45,.08,0,0,.95,dark());c.rotation.z=a}C.add(g)}P('case',C,24,{el:.5})}
}
