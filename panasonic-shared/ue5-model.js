/* 3D model of the Panasonic AW-UE5 and AW-UE4. Both have the same body.
   Measured in the maker's 1:1 drawings AW-UE5_cad.pdf and AW-UE4_cad.pdf. Millimetres; the zero point is where the lens axis crosses the pan axis, +z is the front. */
window.UE5_BUILD=(k,{white=false,ue4=false}={})=>{
 const P=PAN_TOOLS(k,white),{T,mt,G,tx,skin,fan,lz,lerp,rb,rect,holed,plate,rc,BODY,DEEP,GLOSS,SIL,STEEL,INK,RUB}=P,S=1/22,g=new T.Group;g.scale.setScalar(S);g.position.y=35.4*S;k.scene.add(g);
 const TXT='#c9cccd',DARK=mt('#1f2123',{roughness:.7}),part=(id,o,x=0,y=0,z=0,opt={})=>k.part(id,k.put(g,o,x,y,z),opt);
 const sup=(a,hx,hf,hb,nn)=>{const c=Math.sin(a),d=Math.cos(a),n=d<0&&nn>3?lerp(nn,[[3,3],[4,5.2],[4.3,5.7],[5.1,6]]):nn,f=v=>Math.sign(v)*Math.abs(v)**(2/n);return [hx*f(c),(d>0?hf:hb)*f(d)]};
 const N=144,ring=(y,hx,hf,hb,n,fx)=>Array.from({length:N},(_,i)=>{let [x,z]=sup(i/N*2*Math.PI,hx,hf,hb,n);if(fx)[x,z]=fx(x,z,y);return [x,y,z]});

 /* ---- foot: rounded square that slopes in, with a softer slope above the shoulder ---- */
 const lev=[[-50.1,23.75,23.9,23.5,3],[-52.4,27.8,27.9,33,3.3],[-56.25,34.4,34.6,43.6,4],[-60.4,41.6,41.8,52,4.7],[-63.3,46.7,46.9,56.8,5.1],[-64.4,47.7,47.8,57.5,5.1],[-68,49.7,49.9,57.6,4.9],[-71.25,51.6,51.75,57.7,4.8],[-76.5,54.2,54.3,57.9,4.6],[-81.9,56.4,56.4,58.5,4.5],[-88.7,58.9,58.9,59.4,4.4],[-95.4,61.15,61.1,60.9,4.3]];
 const foot=new T.Group;foot.add(skin(lev.map(l=>ring(...l)),BODY,{ring:true,lim:.96}),skin([ring(-95.4,61.15,61.1,60.9,4.3),ring(-95.7,60.3,60.2,60.2,4.3),ring(-97.75,60.2,60.1,60.1,4.3)],BODY,{ring:true}));
 const topr=ring(-50.1,23.75,23.9,23.5,3),hole=Array.from({length:N},(_,i)=>{const a=i/N*2*Math.PI;return [Math.sin(a)*23.2,-50.1,Math.cos(a)*23.2]});foot.add(skin([hole,topr],BODY,{ring:true}),skin([hole.map(([x,,z])=>[x,-53,z]),hole],DEEP,{ring:true}));
 {const r=ring(-52.8,23.2,23.2,23.2,2);foot.add(fan([...r,r[0]],[0,-52.8,0],DEEP))}
 part('foot',foot,0,0,0,{n:[.35,.35,1],zoom:12});
 {const r=ring(-97.7,60.2,60.1,60.1,4.3),b=fan([...r,r[0]],[0,-97.7,0],BODY);part('under',b,0,0,0,{n:[0,-1,0]});
  for(const x of [-42,42])for(const z of [-42,42]){const f=G([k.cyl(6.8,.5,RUB)],[k.cyl(6,2.6,RUB),0,0,.4]);f.rotation.x=Math.PI/2;part('feet',f,x,-97.75,z,{n:[0,0,1]})}
  const t=G([k.ring(4.9,3.2,.35,SIL)],[k.cyl(3.2,.12,DEEP)],[k.ring(3.15,2.7,.25,STEEL)]);t.rotation.x=Math.PI/2;part('tripod',t,0,-97.75,0,{n:[0,0,1]});
  const l=G([rb(30.4,8.6,.12,.2,white?'#cfd4d4':'#2b2d2f',0)]);l.rotation.x=Math.PI/2;part('label',l,0,-97.75,12.2,{n:[0,0,1]})}

 /* depth of the front at a height, and the slope there */
 const zf=y=>lerp(-y,lev.map(l=>[-l[0],l[2]])),zb=y=>-lerp(-y,lev.map(l=>[-l[0],l[3]])),onF=(o,x,y,up=.05)=>{const a=Math.atan2(zf(y-1)-zf(y+1),2),h=new T.Group;h.rotation.x=-a;k.put(h,o,0,0,up);const d=lerp(Math.abs(x),[[0,0],[18,.02],[28,.35],[34,.9]]);return [h,x,y,zf(y)-d]};
 const F=(id,o,x,y,up,opt)=>{const [h,a,b,c]=onF(o,x,y,up);return id?part(id,h,a,b,c,{n:[0,0,1],...opt}):k.put(g,h,a,b,c)};
 for(const x of [-26.75,26.75])F('mic',G([k.ring(1.35,1.05,.12,white?'#b9bfbf':'#0c0c0d')],[k.cyl(1.05,.1,DEEP)]),x,-76.9);
 F('irwin',G([(()=>{const s=k.shape(rc([[-17.9,-6.95],[17.9,-6.95],[15.4,6.8,3.6],[-15.4,6.8,3.6]]));return k.ext(s,.5,GLOSS,.12)})()]),0,-88.6,-.05);
 const led=(c,e)=>G([k.ring(2.75,2.3,.25,white?'#c3c8c8':'#101112')],[k.cyl(2.3,.7,mt(c,{roughness:.25,emissive:e,emissiveIntensity:.55}),{top:1.7})]);
 F('power',led('#4fc414','#1c5c00'),-25,-91.9);F('tally',led('#e0303f','#7a0a14'),25,-91.9);
 F(0,tx('POWER/',1.75,{color:INK}),-25,-84.7);F(0,tx('STANDBY',1.75,{color:INK}),-25,-87.4);F(0,tx('TALLY',1.75,{color:INK}),25,-87.4);F(0,tx('4K',4,{color:INK}),0,-78.4);

 /* ---- neck: column with a pocket on each side for the head ---- */
 const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
 const nf=y=>lerp(-y,[[2.4,27],[12,28],[20.2,28.4],[23,26.4],[26,24.7],[29,23.4],[32.2,22.75],[42,22.4],[53,22.1]]),nb=y=>lerp(-y,[[2.4,26.9],[6,26.1],[11,24.5],[14,23.7],[16.75,23.4],[53,22.2]]),nw=y=>lerp(-y,[[2.4,20],[42,20],[44.6,20.5],[46.6,21.3],[48.4,22.2],[53,22.2]]);
 /* front and back edge of the pocket at a height */
 const uf=y=>lerp(-y,[[2.4,26],[20.2,20.3],[23,17.3],[26,14],[29,12],[32.2,10.9],[42,10.1]]),ub=y=>lerp(-y,[[2.4,-13],[16.75,-11.9],[42,-10.2]]);
 const pocket=(x,z,y)=>{let a=uf(y),b=ub(y);if(y<-42){const q=1-((-42-y)/6.3)**2;if(q<=0)return [x,z];a*=Math.sqrt(q);b*=Math.sqrt(q)}const s=smooth(-.3,1.5,a-z)*smooth(-.3,1.5,z-b);return [Math.sign(x)*(Math.abs(x)-Math.max(0,Math.abs(x)-17.6)*s),z]};
 {const ys=[];for(let y=-2.4;y>=-52.9;y-=.55)ys.push(y);const NN=420,rows=ys.map(y=>Array.from({length:NN},(_,i)=>{const [x,z]=sup(i/NN*2*Math.PI,nw(y),nf(y),nb(y),y<-42?2.5-.4*smooth(42,49,-y):2.5);const [a,b]=pocket(x,z,y);return [a,y,b]})),n=new T.Group;n.add(skin(rows,BODY,{ring:true,lim:.8}));part('neck',n,0,0,0,{n:[1,.05,.35],zoom:9})}

 /* ---- head: tube of 60 mm with a ball at the back; the lower half has a slot for the neck ---- */
 const R=30,Rz=(z,r=R)=>z>=0?r:Math.sqrt(Math.max(0,r*r-z*z)),zs=[];for(let i=0;i<=26;i++)zs.push(-R*Math.cos(i/26*Math.PI/2));for(let i=1;i<=52;i++)zs.push(i*76.8/52);
 const edge=z=>lerp(z,[[-30,2.4],[-24.9,2.4],[-23.5,2.8],[-22,3.8],[-20.6,5.4],[-19.4,7.2],[-17.5,11],[-15,14.3],[-12.5,16.5],[-10,18.1],[-5,20.1],[0,20.4],[30,20.4],[31.6,20.6],[33,21.2],[34.6,22.6],[41.4,30.01],[77,30.01]]);
 const sheet=(r,a0,a1f,m,lim=.95)=>{const M=40,rows=zs.map(z=>{const q=Rz(z,r)*(z<0?1:1),zz=z<0?z*r/R:z,rr=z<0?Math.sqrt(Math.max(0,r*r-zz*zz)):r,a1=a1f(z,rr);return Array.from({length:M+1},(_,i)=>{const a=a0+(a1-a0)*i/M;return [Math.cos(a)*rr,Math.sin(a)*rr,zz]})});return skin(rows,m,{lim})};
 const head=new T.Group,gap=.012,low=(s)=>(z,rr)=>{const e=Math.min(1,edge(z)/Math.max(.01,rr));return s>0?-Math.asin(e):-Math.PI+Math.asin(e)};
 head.add(sheet(R,gap,()=>Math.PI-gap,BODY));
 for(const s of [1,-1]){head.add(sheet(R,s>0?-gap:-Math.PI+gap,low(s),BODY),sheet(28,s>0?-gap:-Math.PI+gap,low(s),DARK));
  /* wall thickness along the slot */
  head.add(skin(zs.filter(z=>z<=41.4).map(z=>[R,28].map(r=>{const zz=z<0?z*r/R:z,rr=z<0?Math.sqrt(Math.max(0,r*r-zz*zz)):r,a=low(s)(z,rr);return [Math.cos(a)*rr,Math.sin(a)*rr,zz]})),BODY))}
 head.add(sheet(29.4,-.05,()=>Math.PI+.05,DARK));
 /* two screw holes under the front and two at the back, as in the drawing */
 for(const s of [-1,1])for(const [y,z,r] of [[-19,65,2.2],[-14.6,-8.2,2.3]]){const o=k.cyl(r,.25,DEEP),v=new T.Vector3(s*Math.sqrt(R*R-y*y-(z<0?z*z:0)),y,z<0?z:0);o.scale.y=1.2;o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),v.clone().normalize());k.put(head,o,v.x*.997,v.y*.997,z)}
 part('head',head,0,0,0,{n:[.8,.25,1],zoom:12});
 /* lip and the dark face with its rings. The depth of the rings is not in the drawing. */
 {const lip=lz([[30,76.7],[29.5,77],[27.5,77],[27.2,76.6],[26.6,74.4]],BODY);part('head',lip);
  const f=lz([[27,74.6],[26,74.4],[19.7,73.6],[19.6,73],[19,73],[18.9,73.5],[17.2,73.2],[17.1,72.6],[16.5,72.6],[16.4,73.1],[14.7,72.8],[14.6,72.2],[14,72.2],[13.9,72.7],[10.6,72.2],[10.4,71.6],[9,71.4],[8.9,72.2],[7.7,72.2],[7.6,70.5]],mt('#141517',{roughness:.7}));part('front',f,0,0,0,{n:[0,0,1]});
  const dome=lz([[7.6,70.6],[7,71.6],[5.6,72.6],[3.6,73.3],[1.6,73.6],[0,73.65]],mt('#1b1420',{roughness:.04,metalness:.35,transparent:true,opacity:.42}));dome.castShadow=false;
  const deep=G([k.cyl(7.6,.1,DEEP),0,0,69.4],[k.ring(5.6,4.4,.5,'#0c0d10'),0,0,69.6],[k.cyl(3.2,.3,mt('#2a1836',{roughness:.05,metalness:.5})),0,0,69.7],[k.cyl(1.1,.3,mt('#d99be8',{roughness:.1,emissive:'#7a3f8c',emissiveIntensity:.4})),0,0,70]);
  part('lens',G([deep],[dome]),0,0,0,{n:[0,0,1]})}
 const scr=()=>G([k.ring(4.6,3.75,.2,mt(white?'#c9cece':'#0b0b0c'))],[k.cyl(3.75,.1,DEEP)],[P.screw(3.2,mt('#6d7275',{metalness:.7,roughness:.4}),.9),0,0,.05]),seat=(id,x,y,z,nx,ny,nz)=>{const h=new T.Group,o=scr();h.add(o);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(nx,ny,nz).normalize());part(id,h,x,y,z,{n:[0,0,1]})};
 seat('tiltlock',0,27,-13.1,0,27,-13.1);seat('panlock',0,-52.25,-33.2,0,.94,-.34);

 /* ---- rear: dark panel with the connectors ---- */
 {const pn=new T.Group,a=Math.atan2(zb(-68)-zb(-90),22);pn.position.set(0,-79,(zb(-68)+zb(-90))/2-.35);pn.rotation.set(0,Math.PI,0);const tilt=new T.Group;tilt.rotation.x=-a;pn.add(tilt);g.add(pn);
  const Q=(id,o,x,y,z=.3,opt)=>{k.put(tilt,o,x,y+79,z);return id?k.part(id,o,{n:[0,0,1],...opt}):o};
  const face=k.ext(k.shape(rc([[-38.1,-11.1,1],[38.1,-11.1,1],[38.1,11.1,13],[-38.1,11.1,13]],12)),1.6,mt('#2a2c2e',{roughness:.7}),.15);k.put(tilt,face,0,0,-1.3);k.part('rearp',face,{n:[0,0,1]});
  const t=(s,h,x,y,o)=>Q(0,tx(s,h,{color:TXT,...o}),x,y,.35);
  if(!ue4){const sw=G([rb(6.6,9.6,.35,.2,'#121314',0)],[rb(4.4,5.6,.25,.15,'#2c2e30',0),0,-.8,.3]);for(const [x,n] of [[-1.15,1],[1.15,2]]){k.put(sw,rb(1.5,4.4,.2,.1,DEEP,0),x,-.7,.5);k.put(sw,rb(1.4,1.7,1,.15,'#8d9294',.1),x,-1.9,.5)}k.put(sw,rb(4.4,1.3,.5,.2,'#0b0b0c',0),0,4.1,.3);Q('service',sw,-30.1,-78.2);t('SW1/2',1.3,-30.1,-71.6);t('ON',1.25,-35.2,-76.9);t('OFF',1.25,-35.4,-81);t('SERVICE',2,-30.2,-87.4)}
  const lan=P.rj(17.4,14.1,true);Q('lan',lan,-14,-78.7);const lk=G([rect(3.4,1.9,1,'#c8a020'),-6.4,4.65,.2],[rect(3.4,1.9,1,'#3f8a52'),6.4,4.65,.2]);Q('lanled',lk,-14,-78.7,.4);
  t('LINK',2.1,-19,-69.8);t('ACT',2.1,-8.7,-69.8);t('LAN',2.1,-14,-87.5);
  Q('hdmi',P.hdmi(15.9,6.4),6.9,-81.9);t('HDMI',2.1,6.9,-87.5);
  const usb=G([k.frame(9.9,4.2,1.1,.45,2.05,SIL)],[rb(9,3.3,.15,1.6,DEEP,0)],[rb(6.6,.75,.8,.3,'#3a3d40',0)],[rb(5.6,.3,.86,.1,'#b9a25a',0),0,.1]);Q('usb',usb,26.9,-83.6);
  {const u=new T.Group,m=mt(TXT),bar=(w,h,x,y,r=0)=>{const b=k.box(w,h,.05,m);b.rotation.z=r;k.put(u,b,x,y,0)};bar(5.6,.25,0,0);k.put(u,k.cyl(.62,.05,m),-2.9,0,0);const tr=k.ext(k.shape([[2.4,.55],[3.5,0],[2.4,-.55]]),.05,m,0);u.add(tr);bar(1.3,.22,-1.1,.5,.85);bar(1.3,.22,.35,.98);k.put(u,k.cyl(.42,.05,m),1.2,.98,0);bar(1.3,.22,.1,-.5,-.85);bar(.9,.22,.95,-.98);bar(.75,.75,1.6,-.98);Q(0,u,26.9,-87.6,.35)}
  Q('usbscrew',G([k.ring(2.45,1.35,.35,'#17181a')],[k.cyl(1.35,.15,DEEP)]),26.9,-74.25);
  /* tab for the drop-prevention wire: starts under the shoulder and sticks out */
  const tab=k.mesh((()=>{const s=k.shape(rc([[-7,-14],[7,-14],[7,3,1.6],[-7,3,1.6]]));s.holes.push(new T.Path(rc([[-5,-4,.8],[5,-4,.8],[5,1,.8],[-5,1,.8]]).map(p=>new T.Vector2(...p))));const e=new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false});e.rotateX(-Math.PI/2);return e})(),SIL);const w=k.put(g,tab,-8,-69.35,-71.3);k.part('wire',w,{n:[0,.35,-1]});
  if(ue4)Q(0,k.box(0.01,0.01,0.01,DEEP),0,-79)}

 /* ---- base plate for the ceiling, from the same drawing ---- */
 {const pl=new T.Group,hs=(x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,Math.PI*2,true);return p},sh=k.shape(rc([[-72,-61],[72,-61],[72,61,5],[50,61,2],[50,75,5],[-50,75,5],[-50,61,2],[-72,61,5]]));
  for(const [x,y] of [[-44.5,69.5],[44.5,69.5]])sh.holes.push(hs(x,y,3.25));for(const s of [-1,1]){sh.holes.push(new T.Path(rc([[s*45.5,-22.4,1],[s*62.5,-22.4,1],[s*62.5,22.5,1],[s*45.5,22.5,1]].map(p=>p)).map(p=>new T.Vector2(...p))));sh.holes.push(new T.Path(rc([[s*50,-38,1.5],[s*60,-38,1.5],[s*60,-28.5,1],[s*50,-28.5,1]]).map(p=>new T.Vector2(...p))))}
  for(const x of [-23,23])for(const y of [-41.75,41.75])sh.holes.push(hs(x,y,11.4));sh.holes.push(hs(0,0,10.6));
  const flat=o=>{o.rotation.x=-Math.PI/2;return o},up=(gm)=>k.mesh(gm,STEEL),base=up(new T.ExtrudeGeometry(sh,{depth:1.5,bevelEnabled:false,curveSegments:32}));
  /* front of the plate points to the front of the camera */
  const g2=new T.Group;g2.add(base);const tail=k.shape(rc([[-50,-75,5],[50,-75,5],[50,-61.2],[-50,-61.2]]));for(const x of [-44.5,44.5])tail.holes.push(hs(x,-69.5,3.25));g2.add(up(new T.ExtrudeGeometry(tail,{depth:1.5,bevelEnabled:false,curveSegments:32})));
  for(const x of [-23,23])for(const y of [-41.75,41.75]){const c=lz([[13.4,1.5],[11.6,1.3],[11.2,-1.6],[10.8,-2],[2.25,-2],[2.25,-3.5],[11.4,-3.5],[12.4,-2.6],[13.4,0]],STEEL);k.put(g2,c,x,y,0)}
  k.put(g2,lz([[13.4,1.5],[11.6,2.6],[10.6,2.6],[10.6,1.4],[13.4,0]],STEEL),0,0,0);
  for(const s of [-1,1])k.put(g2,k.box(8,41,1.5,STEEL),s*58.2,0,5.5),k.put(g2,k.box(1.5,41,5.5,STEEL),s*61.7,0,3.3);
  flat(g2);g2.position.y=-109;pl.add(g2);
  /* upright wall with a window for the connectors; outline from the rear drawing */
  const o=[[-72,-109],[72,-109],[46,-63.5],[41,-57.5],[35,-52.5,3],[27.5,-51.5,4],[-27.5,-51.5,4],[-35,-52.5,3],[-41,-57.5],[-46,-63.5]],win=[[-52,-97,1],[-37.5,-71.5],[-33.5,-66.8,2],[-28,-65.6,2],[-5.2,-65.6,2],[-4,-72,1.5],[-4,-73.2,1],[20,-73.2,1],[20,-72,1.5],[21,-65.6,2],[28,-65.6,2],[33.5,-66.8,2],[37.5,-71.5],[52,-97,1],[52,-107,.5],[-52,-107,.5]].map(([x,y,r])=>[-x,y,r]);
  const wall=holed(o,[win],1.5,STEEL);k.put(pl,wall,0,0,-62.6);k.put(g,pl,0,0,0);k.part('plate',pl,{at:[0,-85,-40],zoom:15,n:[.5,.45,-1]});k.extra('plate',pl)}
 };
