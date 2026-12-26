/* Profile Wireless charging bar. Sizes in mm from the drawing in Sennheiser's product specification v1.3, p. 4. x along the bar, z = 0 in the middle, front with the receiver at +z, the logo face up. */
function buildPWCB(k){const S=.05,K=pwKit(k,S),{T,N}=K,g=k.group(null,0,0,0),L=152,H=40.7,D=55,X=x=>x-L/2,Y=y=>H/2-y;g.scale.setScalar(S);
 const P=(id,o,q)=>k.part(id,o,q),rr=(w,h,r)=>{const p=[];for(const [sx,sy] of [[1,1],[-1,1],[-1,-1],[1,-1]]){const q=[];for(let i=0;i<=7;i++){const a=i/7*Math.PI/2;q.push([sx*(w/2-r+r*Math.sin(a)),sy*(h/2-r+r*Math.cos(a))])}p.push(...(sx*sy>0?q.reverse():q))}return p};
 const hole=(s,p)=>{s.holes.push(new T.Path(p.map(a=>new T.Vector2(a[0],a[1]))));return s};
 /* shell: outline in z (width) and y, along x; built from four walls so that the slots stay open */
 const tube=new T.Group;tube.rotation.y=Math.PI/2;g.add(tube);
 {
  const seg=(a,b)=>{const s=k.ext(hole(k.shape(rr(D,H,9)),rr(D-5,H-5,7).reverse()),b-a,K.blk,.05);s.position.z=X(a);tube.add(s)};
  seg(0,3.2);seg(46.9,L);
  /* section without the front wall between y = 10.4 and 30.2 */
  const zf=-D/2,ya=Y(10.2),yb=Y(30.4);const sec=[[zf,ya],[zf,H/2-9]];for(let i=0;i<=7;i++){const a=i/7*Math.PI/2;sec.push([-(D/2-9+9*Math.cos(a)),H/2-9+9*Math.sin(a)])}for(let i=0;i<=7;i++){const a=i/7*Math.PI/2;sec.push([D/2-9+9*Math.sin(a),H/2-9+9*Math.cos(a)])}for(let i=0;i<=7;i++){const a=i/7*Math.PI/2;sec.push([D/2-9+9*Math.cos(a),-(H/2-9+9*Math.sin(a))])}for(let i=0;i<=7;i++){const a=i/7*Math.PI/2;sec.push([-(D/2-9+9*Math.sin(a)),-(H/2-9+9*Math.cos(a))])}sec.push([zf,yb],[zf+47,yb],[zf+47,ya]);
  const mid=k.ext(k.shape(sec),43.7,K.blk,.05);mid.position.z=X(3.2);tube.add(mid)}
 /* tube faces +x: its local x is -z of the model, so the front (+z) lies at local -x */
 k.put(g,k.box(56,H-6,D-6,K.in_),X(76),0,0);
 /* fine ribs on the front and back */
 const ribs=(sg,y0,y1,xs,m)=>{const z=y=>{const d=Math.abs(y)-(H/2-9);return d<=0?D/2:D/2-9+Math.sqrt(81-d*d)},o=[],q=[];for(let i=0;i<=24;i++){const y=y0+(y1-y0)*i/24;o.push([z(y)+.14,y]);q.unshift([z(y)-.4,y])}const geo=new T.ExtrudeGeometry(k.shape([...o,...q]),{depth:.55,bevelEnabled:false});geo.rotateY(-Math.PI/2);if(sg<0)geo.rotateY(Math.PI);const M=new T.InstancedMesh(geo,m,xs.length),t=new T.Matrix4;xs.forEach((x,i)=>{t.setPosition(X(x)+sg*.27,0,0);M.setMatrixAt(i,t)});M.instanceMatrix.needsUpdate=true;return M};
 const xs=[];for(let x=1.4;x<150.8;x+=1.1)xs.push(x);const rel0=x=>x>108.4&&x<123.8;g.add(ribs(1,-17.6,17.6,xs.filter(x=>x>68&&!rel0(x)),K.dk));g.add(ribs(-1,-17.6,17.6,xs.filter(x=>!(x>49.8&&x<100.2)&&!rel0(x)),K.dk));
 /* lining of the receiver slot */
 k.put(g,k.box(1,24,47,K.in_),X(47.6),0,3.5);for(const s of [1,-1])k.put(g,k.box(44,1,47,K.in_),X(25),s*10.9,3.5);
 const f=k.group(g,0,0,D/2),b=k.group(g,0,0,-D/2),bot=k.group(g,0,-H/2,0),e0=k.group(g,-L/2,0,0),e1=k.group(g,L/2,0,0);b.rotation.y=Math.PI;bot.rotation.x=Math.PI/2;e0.rotation.y=-Math.PI/2;e1.rotation.y=Math.PI/2;
 /* front: panel with the receiver, lights and button */
 {const s=k.shape(rr(65.8,23.2,7.5));s.holes.push(new T.Path(rr(43.6,20.2,6.4).map(([x,y])=>new T.Vector2(x-9.7+.0,y)).reverse()));const q=k.ext(s,1,K.dk,.15);k.put(f,q,X(34.7),Y(20.4),-.45);
  const on=k.put(f,K.btn('pw'),X(53.6),Y(26.1),.5);P('on',on,{zoom:3,n:[0,0,1],press:1});const l=new T.Group;for(let i=0;i<4;i++)k.put(l,k.cyl(.55,.15,K.m('#c4cac9')),X(50+i*2.6),Y(14.2),.5);f.add(l);P('leds',l,{zoom:3,n:[0,0,1]});
  const w=k.group(g,X(25),Y(20.3),D/2-46.6);w.add(k.rbox(43,19.8,.4,6,K.dk,.1));const pn=k.put(w,K.pins(),0,3.2,.4);pn.userData.a=1;for(const s of [-1,1])k.put(w,k.ring(3.8,3,.3,K.in_),s*7.2,0,.4);k.put(w,k.rbox(9,5,7,1.2,K.blk,.3),0,-6.6,.4);P('rxslot',w,{zoom:6,n:[0,0,1],az:.25,el:.15})}
 const rel=()=>{const q=new T.Group;q.add(k.rbox(14.8,17.2,.9,3,K.blk,.25));for(let i=0;i<9;i++)k.put(q,k.box(.5,15.6,.35,K.dk),-5.6+i*1.4,0,1);return q};
 {const q=k.put(f,rel(),X(116.1),Y(20.3),0);P('txrel',q,{zoom:4,n:[0,0,1],press:1});const q2=k.put(b,rel(),-X(116.1),Y(20.3),0);P('txrel',q2,{zoom:4,n:[0,0,1],press:1})}
 /* back: hatch with the USB socket above it */
 {const cl=new T.Group;{const r=ribs(-1,-17.6,9.2,xs.filter(x=>x>50.4&&x<99.6),K.dk);r.rotation.y=-Math.PI;r.position.set(X(75),0,-D/2+.2);cl.add(r)}for(const s of [-1,1])k.put(cl,k.box(.3,20,.3,'#050506'),s*25.1,-.6,.2);k.put(cl,k.box(50.4,.3,.3,'#050506'),0,9.5,.2);k.put(cl,k.rbox(12.8,6,.5,1.2,K.blk,.15),0,7.6,.75);k.put(b,cl,-X(75),0,-.2);P('hatch',cl,{zoom:5,n:[0,0,1]});k.extra('hatch',cl,true);
  const op=new T.Group;k.put(op,k.box(49,27.4,.4,'#060707'),0,-4.8,.1);k.put(op,k.frame(50,28,1,1,1,K.dk),0,-4.8,.1);const h=k.group(op,0,-18.6,.6);h.rotation.x=1.75;k.put(h,k.rbox(50,28,1,1.2,K.blk,.2),0,14,0);
  const w='#e4e7e6',ad=(x,t)=>{const a=k.group(op,x,-5,.6);k.put(a,k.rbox(13,12,5,1.6,K.blk,.4),0,-2,0);k.put(a,k.rbox(11,4,6,.8,K.m('#26282a'),.2),0,5.4,0);N.t(a,t,0,-3,5.1,1.5,{w:600});return a};
  const u=ad(-16,'USB-C'),c=ad(0,'Shoe'),l=ad(16,'Lightning');k.put(u,k.rbox(8.3,2.5,6,1.2,N.met('#b9bec0',.6,.35),.3),0,2.6,5);k.put(l,k.rbox(6.7,1.5,6,.6,N.met('#d5d9da',.6,.35),.2),0,2.6,5);k.put(c,k.ring(3.2,2.4,.5,N.met('#a7acae')),0,2.4,5);for(const [i,o] of [['ausb',u],['ashoe',c],['alight',l]])P(i,o,{zoom:3.6,n:[0,0,1],el:.2});k.put(b,op,-X(75),0,0);P('hatch',op,{zoom:6,n:[0,0,1],el:.25});k.extra('hatch',op);
  const s=k.put(b,K.usb(),-X(75),Y(11),1);P('usb',s,{zoom:2.8,n:[0,0,1]})}
 /* underside: receiver release, two magnets and the thread */
 {const q=k.put(bot,rel(),X(24.9),0,0);P('rxrel',q,{zoom:4,n:[0,.55,.85],press:1});for(const x of [54.5,95]){const m=k.put(bot,k.rbox(18,18,.5,3,K.dk,.15),X(x),0,-.1);P('mag',m,{zoom:4.4,n:[0,.55,.85]})}const t=new T.Group;t.add(k.ring(3.8,2.9,.4,N.met('#8b9092')));for(let i=0;i<4;i++)k.put(t,k.ring(2.95,2.6,.2,N.met('#6e7375')),0,0,-.2-i*.6);t.add(k.cyl(2.7,.05,'#050505'));k.put(bot,t,X(74.8),0,0);P('thread',t,{zoom:3,n:[0,.55,.85]})}
 /* end with the opening for the sockets of the receiver */
 {const q=k.put(e0,k.frame(39.4,13.4,.6,.5,2.6,K.blk),4,0,-1.4);P('port',q,{zoom:5,n:[0,0,1]});const s=k.shape(rr(D-4.6,H-4.6,7));s.holes.push(new T.Path(rr(39,13,2.4).map(([x,y])=>new T.Vector2(x+4,y)).reverse()));k.put(e0,k.ext(s,1,K.dk,.1),0,0,-2.2)}
 /* end with the two transmitter slots: tubes sunk 42 mm deep */
 {const s=k.shape(rr(D-4.6,H-4.6,7));for(const y of [-9,9])s.holes.push(new T.Path(rr(17.4,33.6,5.4).map(([x,q])=>new T.Vector2(x+y,q)).reverse()));k.put(e1,k.ext(s,1,K.dk,.1),0,0,-2.4);const w=new T.Group;for(const y of [-9,9]){k.put(w,k.rbox(17.2,33.4,.4,5,K.in_,.1),y,0,-43);const p=k.put(w,K.pins(),y-Math.sign(y)*3.4,0,-42.5);p.rotation.z=Math.PI/2;for(const q of [-7.2,7.2])k.put(w,k.ring(4,3,.3,K.blk),y,q,-42.6)}e1.add(w);P('txslot',w,{zoom:5.5,n:[0,0,1],az:.2})}
 /* the devices in their slots */
 {const r=pwRX(k,S,false);r.position.set(X(25),Y(20.3),D/2-22.3);g.add(r);P('rx',r,{zoom:5,n:[0,0,1]});k.extra('rx',r);
  const tw=k.group(g,0,0,0);for(const s of [1,-1]){const t=pwTX(k,S,false);t.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,s,0),new T.Vector3(1,0,0),new T.Vector3(0,0,-s)));t.position.set(L/2-21.6,0,s*9);tw.add(t)}P('tx',tw,{zoom:6,n:[1,.15,.3]});k.extra('tx',tw)}
 return g}
