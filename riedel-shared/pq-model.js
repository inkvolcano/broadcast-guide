/* punQtum Q110 beltpack and Q210 P / Q210 PW speaker stations in millimeters, 1 unit = 40 mm (S).
   Q110: no size is published. The scale comes from the etherCON sockets in figure 2 of the manual (26 mm from centre to centre = 118 px), the shape from figures 1 to 3 and from Riedel's product photo.
   Q210: 19 inch, 1 RU, 433 x 44 x 100 mm (data sheet). Front and rear: the line drawings on page 6 of the manual, F() and B() turn their pixels into mm. Colors: product photos and data sheet. */
window.PQ_PARTS=k=>{const R=RIEDEL(k),{T,S,b,put,body,glow,blk,steel,gold,rb,cyl,ring,text,flat,lathe,ext,poly,rrs}=R,hole=body('#040506'),TE='#7ff0ea';
 const PIN=[[-4.05,0],[4.05,0],[0,-4]],P4=[[-4.95,-.65],[-2.25,-4.7],[3,-3.6],[4.8,.3]];
 const scr=(g,m)=>{for(const [x,y] of [[-11,11],[11,-11]]){const c=R.scw(1.7);k.put(g,c,x*S,y*S,.1*S)}};
 const latch=(g,m)=>{k.put(g,k.rbox(10.5*S,6*S,2.4*S,2.6*S,m,.4*S),0,14.2*S,1.6*S);k.put(g,k.box(4.6*S,4*S,2*S,m),0,10.9*S,1.4*S)};
 const xf=(m,lm)=>{const g=new T.Group;g.add(lathe([[10.9,0],[10.9,1.6],[10.2,2],[9.2,2],[9.1,.4],[8,.4],[8,1.8],[0,1.8]],m,40));for(const [x,y] of PIN)k.put(g,flat(cyl(1.2,.12,hole)),x*S,y*S,1.82*S);latch(g,lm);scr(g);return g};
 const xm=(m,pins)=>{const g=new T.Group;g.add(lathe([[10.9,0],[10.9,1.4],[10.4,1.8],[8.3,1.8],[8.1,.3]],m,40));g.add(flat(cyl(8.2,.15,hole)));for(const [x,y] of pins)k.put(g,cyl(1.1,1.7,gold),x*S,y*S,0);const q=k.box(1.3*S,1.4*S,1*S,m);q.rotation.z=Math.PI/4;k.put(g,q,5.5*S,5.5*S,.1*S);scr(g);return g};
 const ec=(m,lm)=>{const g=new T.Group;g.add(lathe([[10.9,0],[10.9,1.6],[10.2,2],[9.4,2],[9.2,.5],[8.5,.5],[8.5,1.8]],m,40));const s=new T.Shape;s.absarc(0,0,8.5*S,0,Math.PI*2);const p=new T.Path;[[-5.9,3.6],[5.9,3.6],[5.9,-2.7],[3.6,-2.7],[3.6,-4],[2,-4],[2,-5.4],[-2,-5.4],[-2,-4],[-3.6,-4],[-3.6,-2.7],[-5.9,-2.7]].forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*S,y*S));p.closePath();s.holes.push(p);g.add(ext(s,1.7,m,.1));g.add(flat(k.box(12.4*S,9.6*S,.1*S,hole)));for(let i=0;i<8;i++)k.put(g,k.box(.45*S,3*S,.3*S,gold),(i-3.5)*1.02*S,1.9*S,.3*S);latch(g,lm);scr(g);return g};
 const ICO={vol:x=>{x.beginPath();x.moveTo(.4,1.5);x.lineTo(1.1,1.5);x.lineTo(2.1,.6);x.lineTo(2.1,3.2);x.lineTo(1.1,2.3);x.lineTo(.4,2.3);x.fill();for(const r of [.8,1.5]){x.beginPath();x.arc(2.3,1.9,r,-.8,.8);x.stroke()}for(const i of [0,1,2])x.fillRect(1+i*.8,3.6,.4,.4)},back:x=>{x.lineWidth=.55;x.beginPath();x.moveTo(2.9,.8);x.lineTo(1.3,2.2);x.lineTo(2.9,3.6);x.stroke()},
  rep:x=>{x.lineWidth=.45;x.beginPath();x.arc(2.1,2.3,1.4,-.7,Math.PI*1.35);x.stroke();x.beginPath();x.moveTo(1.8,.1);x.lineTo(3.3,.9);x.lineTo(1.9,1.8);x.fill()},rb:x=>{ICO.rep(x);x.fillRect(1.4,1.7,.35,1.3);x.beginPath();x.moveTo(2.9,1.7);x.lineTo(1.8,2.35);x.lineTo(2.9,3);x.fill()},rf:x=>{ICO.rep(x);x.fillRect(2.5,1.7,.35,1.3);x.beginPath();x.moveTo(1.3,1.7);x.lineTo(2.4,2.35);x.lineTo(1.3,3);x.fill()},
  menu:x=>{x.lineWidth=.45;for(const y of [.9,1.8,2.7]){x.beginPath();x.moveTo(.4,y);x.lineTo(y>2?2:3,y);x.stroke()}x.beginPath();x.moveTo(2.1,2.9);x.lineTo(2.7,3.6);x.lineTo(3.9,2.2);x.stroke()},
  mic:x=>{x.beginPath();x.moveTo(1.6,1.2);x.arc(2.1,1.2,.6,Math.PI,0);x.lineTo(2.7,2.2);x.arc(2.1,2.2,.6,0,Math.PI);x.fill();x.lineWidth=.28;x.beginPath();x.arc(2.1,2.1,1.1,0,Math.PI);x.moveTo(2.1,3.2);x.lineTo(2.1,3.9);x.moveTo(1.4,3.9);x.lineTo(2.8,3.9);x.stroke()},mute:x=>{ICO.mic(x);x.lineWidth=.35;x.beginPath();x.moveTo(3.4,.4);x.lineTo(.8,3.9);x.stroke()},
  hs:x=>{x.lineWidth=.45;x.beginPath();x.arc(2.1,2.1,1.4,Math.PI,0);x.stroke();x.fillRect(.4,2,.8,1.3);x.fillRect(3,2,.8,1.3);x.beginPath();x.moveTo(3.4,3.2);x.quadraticCurveTo(3.4,4,2.3,4);x.stroke()},spk:x=>{x.beginPath();x.moveTo(2,1.5);x.lineTo(2.7,1.5);x.lineTo(3.8,.6);x.lineTo(3.8,3.2);x.lineTo(2.7,2.3);x.lineTo(2,2.3);x.fill();x.lineWidth=.4;x.beginPath();x.moveTo(.2,1.4);x.lineTo(1.2,2.4);x.moveTo(1.2,1.4);x.lineTo(.2,2.4);x.stroke()}};
 const ic=n=>R.glyph(4.2,4.2,ICO[n]);
 return{R,hole,PIN,P4,xf,xm,ec,ic,TE}};

window.PQ110=k=>{
 const Z=PQ_PARTS(k),{R,hole,ic,TE}=Z,{T,S,put,body,glow,blk,steel,rb,cyl,ring,text,flat,lathe,ext,poly,rrs,holeR}=R;
 const M=c=>{const m=body(c);m.side=T.DoubleSide;return m},M2=(c,o={})=>k.mat(c,{roughness:.6,metalness:.05,envMapIntensity:.6,...o}),black=M('#0b0c0d',{envMapIntensity:.25}),grey=M('#27313a',{envMapIntensity:.3}),key=M('#141619',{envMapIntensity:.25}),root=new T.Group;k.scene.add(root);root.scale.setScalar(2.2);
 /* the painted parts take no light from the surroundings: two soft lights for the rear and the underside */
 for(const [x,y,z,i] of [[0,2,-8,.4],[1,-8,1,.4]]){const l=new T.DirectionalLight('#ffffff',i);l.position.set(x,y,z);k.scene.add(l)}
 const f=k.face(root,'left',0,0,0),r=k.face(root,'right',0,0,0),top=new T.Group,bot=new T.Group;top.rotation.x=-Math.PI/2;bot.rotation.x=Math.PI/2;f.add(top,bot);
 /* outline: a rounded bar, half width w, half height h, ends with radius h. u runs around it */
 const N=72,out=(w,h)=>[...Array(N)].map((_,i)=>{const L=2*(w-h),P=4*L/2+2*Math.PI*h,q=L*2+2*Math.PI*h;let d=i/N*q;if(d<L)return[L/2-d,h];d-=L;if(d<Math.PI*h){const a=Math.PI/2+d/h;return[-L/2+Math.cos(a)*h,Math.sin(a)*h]}d-=Math.PI*h;if(d<L)return[-L/2+d,-h];d-=L;const a=-Math.PI/2+d/h;return[L/2+Math.cos(a)*h,Math.sin(a)*h]});
 const loft=(rs,m)=>{const v=[],ix=[];rs.forEach(([w,h,z])=>out(w,h).forEach(([x,y])=>v.push(x*S,y*S,(typeof z=='function'?z(x/w,y/h,x):z)*S)));for(let i=0;i<rs.length-1;i++)for(let j=0;j<N;j++){const a=i*N+j,c=i*N+(j+1)%N;ix.push(a,a+N,c,c,a+N,c+N)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
 const bar=(w,h,d,m,bv=.1)=>k.rbox(2*w*S,2*h*S,d*S,h*S*.999,m,bv*S);
 /* seams: the grey front cap is deeper below than on top; the grey rear cap comes forward at the sides */
 const s1=(x,y)=>45.5+6.5*y,mix=(a,b,t)=>a+(b-a)*t,s2=(x,y)=>{const e=Math.min(1,Math.max(0,(Math.abs(x)-.62)/.38));return y>0?mix(-46,-31,e*e):mix(-38,-31,e*e)};
 const hs=new T.Group;f.add(hs);
 hs.add(loft([[57,22.7,s1],[57,22.7,s2]],black));
 hs.add(loft([[53.6,19.4,55.6],[53.8,19.6,57.6],[54.8,20.6,58],[56.4,22.2,57.4],[57.6,23.3,55.6],[57.8,23.5,53.5],[57.7,23.4,s1],[56.6,22.3,s1]],grey));
 hs.add(loft([[56.6,22.3,s2],[57.7,23.4,s2],[57.7,23.4,-52],[56.8,22.5,-56],[54.6,20.3,-58.6],[52.5,18.2,-59],[50.8,16.6,-58.6],[49.2,15,-53]],grey));
 put(hs,bar(53.7,19.5,1.2,M('#202830',{envMapIntensity:.3})),[0,0],54.6);put(hs,bar(51,16.8,1.2,M('#191d21')),[0,0],-53.2);
 k.part('body',hs,{zoom:15});
 /* front */
 const FZ=55.8,rl=glow('#1d4d50','#5fd9d6');
 for(const [d,i] of [[-1,0],[1,1]]){const g=new T.Group;g.add(cyl(9.4,1.6,M('#1d242b')));const l=ring(9,7.3,.25,rl);l.castShadow=false;k.put(g,l,0,0,1.5*S);k.put(g,cyl(7.1,1.9,M('#20282f')),0,0,0);k.part('talk',put(f,g,[d*37,3.7],FZ),{zoom:4,press:1});
  const c=new T.Group;c.add(lathe([[5.8,0],[5.6,1.4],[5,1.9],[0,1.7]],M('#2b343c',{envMapIntensity:.3}),36));text(c,'C',[0,0],4,{c:'#f0f4f4',z:1.95,w:700});k.part('call',put(f,c,[d*27.4,-10],FZ),{zoom:3.4,press:1})}
 R.display(f,'disp',[-19.6,19.6,-15.4,14],[-17.5,17.5,-14.7,13.3],960,(c,W,H,s)=>PQ.draw(c,W,H,s,0),FZ,{zoom:4.6});
 /* top. local y points to the rear */
 const pad=new T.Group;pad.add(ext(rrs(60,62,8),1,black,.6));put(top,pad,[0,-19],22.2);put(top,rb(51,47,.3,4,M('#070808',{envMapIntensity:.2}),.1),[0,-21.6],23.3);const TZ=23.5;
 const tb=(id,x,y,w,h,q,g0)=>{const g=new T.Group;g.add(k.rbox(w*S,h*S,1.9*S,Math.min(w,h)/2.05*S,key,.5*S));const n=q=='P'?null:ic(q);if(n)k.put(g,n,0,g0||0,1.96*S);else text(g,'P',[0,0],3.6,{c:'#f0f4f4',z:1.96,w:700});k.part(id,put(top,g,[x,y],TZ),{zoom:3.4,press:1})};
 tb('vol',-17.1,-6,8.8,7.4,'vol');tb('page',17.1,-6,8.8,7.4,'P');tb('back',-18.9,-32,5.4,10.5,'back');tb('rep',-6.3,-32,5.4,10.5,'rb');tb('rep',6.3,-32,5.4,10.5,'rf');tb('menu',18.9,-32,5.4,10.5,'menu');
 {const g=lathe([[1.6,0],[1.3,1.1],[0,1.4]],key,20);k.part('mark',put(top,g,[0,-17.6],TZ),{zoom:3})}
 /* knobs: ribbed rollers around the rounded sides, right behind the front cap */
 for(const d of [-1,1]){const g=new T.Group,kn=M('#0f1012',{roughness:.85}),mk=(r0,r1,a0,a1,z0,z1,m)=>{const s=new T.Shape;s.absarc(0,0,r1*S,a0,a1,false);s.absarc(0,0,r0*S,a1,a0,true);const e=new T.ExtrudeGeometry(s,{depth:(z1-z0)*S,bevelEnabled:false,curveSegments:24});const o=k.mesh(e,m);o.position.z=z0*S;return o};
  const A=d>0?[-.35,1.75]:[Math.PI-1.75,Math.PI+.35];g.add(mk(20,22.95,A[0]-.03,A[1]+.03,34,49.4,M('#050506')));const n=17;for(let i=0;i<n;i++){const a=A[0]+.08+(A[1]-A[0]-.16)*i/(n-1);g.add(mk(21,24.3,a-.036,a+.036,35.2,48.6,kn))}g.add(mk(20.5,23.7,A[0]+.04,A[1]-.04,35.2,48.6,kn));
  /* raised lip behind the roller */
  const lip=mk(21,24.6,A[0]-.06,A[1]+.1,31.6,34.2,black);g.add(lip);g.add(mk(21,24.6,d>0?A[1]+.02:A[0]-.12,d>0?A[1]+.12:A[0]-.02,31.6,49,black));
  k.part('knob',put(f,g,[d*34.2,0],0),{zoom:5,at:[d*20*S,14*S,42*S],n:[d*.6,.6,.5]})}
 /* eyelets */
 for(const d of [-1,1]){const s=poly([[0,5.6],[3.4,3.2],[5.8,1.9],[5.8,-1.9],[3.4,-3.2],[0,-5.6]].map(([x,y])=>[x*d,y]).sort((a,c)=>0));const p=new T.Path;p.absarc(d*3*S,0,1.5*S,0,Math.PI*2,true);s.holes.push(p);const o=ext(s,3,black,.4);const g=new T.Group;g.add(o);g.rotation.x=-Math.PI/2;const w=new T.Group;w.add(g);k.part('loop',put(f,w,[d*56.6,-3.5],32.6),{zoom:4})}
 /* rear */
 const RZ=53.85,sh=M2('#2a2c2f',{metalness:.3,roughness:.45}),lm=M2('#33363a',{metalness:.3,roughness:.45});
 k.part('hs',put(r,Z.xm(sh,Z.P4),[-27,-1.2],RZ),{zoom:4});k.part('netin',put(r,Z.ec(sh,lm),[0,-1.2],RZ),{zoom:4});k.part('netout',put(r,Z.ec(sh,lm),[26.5,-1.2],RZ),{zoom:4});
 put(r,ic('hs'),[-14.6,8.6],RZ+.1);text(r,'IN',[11.3,8.6],2.4,{z:RZ+.12});text(r,'OUT',[38.4,8.6],2.4,{z:RZ+.12});
 /* underside. local y points to the front */
 const C=(x,y)=>[(x-300)/3.94,58-y/3.94],BZ=22.6;put(bot,rb(69.8,47.5,.25,1,M('#202225'),.05),C(299.5,226.5),BZ);{const q=R.scw(3);put(bot,ring(3.4,2.2,.4,steel),C(147,242),BZ);put(bot,cyl(1.8,.1,hole),C(147,242),BZ)}
 {const L=[[205,58],[389,58],[410,66],[421,85],[420,115],[408,142],[384,186],[371,215],[367,240],[367,392],[360,404],[348,410],[248,410],[236,404],[228,392],[228,240],[224,215],[211,186],[186,142],[174,115],[173,85],[184,66]].map(([x,y])=>C(x,y)),s=poly(L.reverse()),h=(x,y,q)=>{const p=new T.Path;p.absarc(C(x,y)[0]*S,C(x,y)[1]*S,q*S,0,Math.PI*2,true);s.holes.push(p)};
  {const p=new T.Path,[cx,cy]=C(297,190),a0=Math.asin(3.3/5.8);p.moveTo((cx-3.3)*S,(cy+Math.cos(a0)*5.8)*S);for(let i=0;i<=30;i++){const a=Math.PI/2+a0+i/30*(Math.PI*2-2*a0);p.lineTo((cx+Math.cos(a)*5.8)*S,(cy+Math.sin(a)*5.8)*S)}for(let i=0;i<=12;i++){const a=i/12*Math.PI;p.lineTo((cx+Math.cos(a)*3.3)*S,(cy+7.8+Math.sin(a)*3.3)*S)}p.closePath();s.holes.push(p)}
  const g=new T.Group;put(g,ext(s,2,M('#16181a'),.4),[0,0],3.4);for(const [x,y] of [[219,103],[376,103]]){put(g,cyl(5,3.4,black),C(x,y),0);put(g,R.scw(3.4),C(x,y),5.5)}put(g,cyl(4,3.4,black),C(298,377),0);put(g,R.scw(3.4),C(298,377),5.5);k.part('clip',put(bot,g,[0,0],BZ),{zoom:9})}
 /* in this three.js version a shadow on such paint also blocks the other lights */
 root.traverse(o=>{if(o.isMesh&&o.material.isMeshLambertMaterial)o.receiveShadow=false});
};

window.PQ210=pw=>k=>{
 const Z=PQ_PARTS(k),{R,hole,ic,TE}=Z,{T,S,b,put,body,glow,blk,steel,gold,rb,cyl,ring,text,flat,lathe,ext,poly,rrs,holeR}=R,q=.27832,F=(x,y)=>[(x-975.5)*q,(291.5-y)*.27],B=(x,y)=>[(x-961)*.23155,(168.5-y)*.23155],W='#e9eded';
 const face=body('#17191d'),lid=glow('#26282c','#101113'),btn=body('#3c4149'),kn=body('#28303f'),D=100;
 const box=new T.Group;k.scene.add(box);k.put(box,k.rbox(433*S,(D-4)*S,43.4*S,.8*S,lid,.3*S),0,-21.7*S,(-D/2-1)*S).rotation.x=-Math.PI/2;k.part('body',box,{zoom:15});
 const f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-D*S);
 {const s=rrs(482.6,44,1.4);for(const x of [142,1809])for(const y of [229,353]){const [a,c]=F(x,y);holeR(s,a,c,12,6.5,3.2)}const p=ext(s,3,face,.2);put(f,p,[0,0],-3)}
 for(const x of [178,1776])put(f,flat(k.box(.35*S,43.4*S,.06*S,blk)),[F(x,0)[0],0],0);
 for(const x of [363.5,761,1164.5,1244.5,1530.5]){const m=k.box(.55*S,36*S,.08*S,new T.MeshBasicMaterial({color:'#4fb3ae',toneMapped:false}));m.material.color.convertSRGBToLinear();m.userData.ink=1;m.castShadow=false;put(f,m,F(x,292),.02)}
 const pill=(id,x,y,w,lab,c,o={})=>{const g=new T.Group;g.add(k.rbox(w*S,5.6*S,1.6*S,2.7*S,btn,.4*S));if(lab)c?text(g,lab,[o.dx||0,0],2.9,{c:W,z:1.66,w:700}):k.put(g,ic(lab),(o.dx||0)*S,0,1.66*S);if(o.t)text(g,o.t,[2.2,0],1.9,{c:W,z:1.66,w:700});k.part(id,put(f,g,F(x,y),0),{zoom:3.4,press:1})};
 const knob=(id,x,y,rr,h,n,z)=>{const g=new T.Group;g.add(lathe([[rr*.93,0],[rr*.93,h-1],[rr*.86,h-.2],[0,h]],kn,40));const l=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=new T.CylinderGeometry(rr*.105*S,rr*.115*S,(h-1.4)*S,8);c.rotateX(Math.PI/2);l.push([c,Math.cos(a)*rr*.9*S,Math.sin(a)*rr*.9*S,(h-1.4)/2*S])}g.add(b.merge(l,kn));k.put(g,flat(cyl(rr*1.05,.1,blk)),0,0,0);k.part(id,put(f,g,F(x,y),0),{zoom:z||3.4,press:1})};
 /* light of its own, bright when on(state) */
 const lamps=[],lamp=(id,n,x,y,on)=>{const m=ic(n);put(f,m,F(x,y),.12);m.scale.setScalar(.8);m.material.transparent=true;lamps.push([m.material,on]);k.part(id,m,{zoom:3})};
 k.screens.push(s=>lamps.forEach(([m,on])=>m.opacity=on(s)?1:.22));
 /* microphones, headset, USB */
 k.part('goosein',put(f,(()=>{const g=R.micJack();g.scale.set(.9,.9,1);return g})(),F(247,245),0),{zoom:3.4});
 k.part('hs',put(f,(()=>{const g=Z.xm(body('#1c1d1f'),Z.P4);g.children.slice(-2).forEach(o=>g.remove(o));k.put(g,R.scw(1.9),9.2*S,10.5*S,.1*S);k.put(g,R.scw(1.9),-10.6*S,-9.2*S,.1*S);return g})(),F(247,320),0),{zoom:3.6});
 pill('sel',317,248,11.7);lamp('selled','mic',350,229,s=>!s.hs);lamp('selled','hs',351,268,s=>s.hs);{const g=R.glyph(4,7,x=>{x.lineWidth=.3;x.beginPath();x.moveTo(.6,1.9);x.lineTo(1.6,1.9);x.quadraticCurveTo(2.6,1.9,2.6,.9);x.moveTo(.6,3.6);x.lineTo(1.6,3.6);x.quadraticCurveTo(2.6,3.6,2.6,4.8);x.stroke()});put(f,g,F(345,253),.1)}
 k.part('usb',put(f,(()=>{const g=R.usbA(),o=new T.Group;g.rotation.z=Math.PI/2;g.scale.set(.95,.8,1);o.add(g);return o})(),F(319,326),0),{zoom:3.2});put(f,cyl(1.1,.2,new T.MeshBasicMaterial({color:'#ffffff'})),F(319,290),.02);
 /* four channels */
 const rl=glow('#1d4d50','#5fd9d6'),chan=(e,p,t,c,i)=>{knob('enc',e,248,5.4,11,16);pill('rep',p,248,11.7,'rep');const g=new T.Group;g.add(cyl(9.2,1.4,body('#23272c')));const l=ring(9,7.1,.3,rl);l.castShadow=false;k.put(g,l,0,0,1.3*S);k.put(g,cyl(6.9,1.8,body('#30353c')),0,0,0);k.part('talk',put(f,g,F(t,313),0),{zoom:3.8,press:1});const o=new T.Group;o.add(lathe([[5.8,0],[5.6,1.4],[5.1,1.8],[0,1.6]],btn,32));text(o,'C',[0,0],3.2,{c:W,z:1.85,w:700});k.part('call',put(f,o,F(c,335),0),{zoom:3.2,press:1})};
 chan(389,450.5,448,389,0);chan(726,665,667,726,1);chan(795,856.5,854,795,2);chan(1132,1071,1074,1132,3);
 const disp=(id,x0,x1,d)=>{const [a,t]=F(x0,239),[c,u]=F(x1,344);R.display(f,id,[a,c,u,t],[a+.5,c-.5,u+.4,t-.4],800,(g,w,h,s)=>PQ.draw(g,w,h,{...PQ.def(pw?'pw':'p'),...s},d),0,{zoom:4})};
 disp('disp',494,621,0);disp('disp',900,1027,1);disp('disp2',1325,1452,2);
 pill('mute',1205,247,14.2,'mute');pill('kill',1205,336,14.2,'mic',0,{dx:-3.2,t:'KILL'});for(const [t,x,y] of [['A',1285,258],['C',1285,303],['B',1493,258],['D',1493,303]])pill('abcd',x,y,14.2,t,1);
 pill('volk',1569,247,14.2,'vol');pill('page',1569,291,14.2,'P',1);pill('back',1569,336,14.2,'back');knob('main',1650,310,10.6,14,30,4);{const m=ic('menu');m.scale.setScalar(.85);put(f,m,F(1612,353),.1)}lamp('spmute','spk',1676,354,s=>s.hs||s.fn?.silent);
 {const g=new T.Group,l=[];for(let i=0;i<6;i++)for(let j=0;j<12;j++){const c=new T.CircleGeometry(.95*S,14),[x,y]=F(1693+i*11.1,224+j*12);l.push([c,x*S,y*S,.05*S])}const m=b.merge(l,hole);m.castShadow=false;g.add(m);const h=new T.Mesh(new T.PlaneGeometry(18*S,37*S),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.userData.ink=1;put(g,h,F(1721,290),.06);f.add(g);k.part('speaker',g,{zoom:4,at:[F(1721,0)[0]*S,0,0]})}
 R.goose(f,F(247,245),1.4);
 /* rear */
 const pl=k.mat('#b9c9cc',{roughness:.6,metalness:.05,envMapIntensity:.45}),K='#111416',sh=k.mat('#26282b',{roughness:.45,metalness:.3,envMapIntensity:.5}),lm=k.mat('#a8a39d',{roughness:.4,metalness:.4,envMapIntensity:.6});put(r,rb(432.6,43.2,1.4,.4,pl,.1),[0,0],-1.2);const z=.25,rt=(t,x,y,h=2.4,o={})=>text(r,t,B(x,y),h,{c:K,z:z+.05,...o}),ln=(x0,y0,x1,y1,w=.4)=>{const [a,c]=B(x0,y0),[d,e]=B(x1,y1);put(r,flat(k.box(Math.max(w,Math.abs(d-a))*S,Math.max(w,Math.abs(c-e))*S,.05*S,K)),[(a+d)/2,(c+e)/2],z)},bx=(t,x,y,w=4.6)=>{const m=flat(k.rbox(w*S,5.4*S,.06*S,.2*S,K,0));m.userData.ink=1;put(r,m,B(x,y),z);text(r,t,B(x,y),2.6,{c:'#ffffff',z:z+.1})};
 for(const x of [377,845,1074,1297,1518,1663])ln(x,74,x,263);
 rt('Q210 '+(pw?'PW':'P'),79,172,3.2,{a:'left',w:700});rt('Speaker Station',79,199,3.2,{a:'left',w:700});rt('Made in EU',79,240,2,{a:'left'});rt('POWER',290,108,2.6,{w:700});rt('50..54Vdc',290,130,1.9);
 k.part('dc',put(r,(()=>{const g=new T.Group;g.add(k.cyl(5.6*S,1.2*S,steel,{seg:6}));g.add(ring(4.6,3,3.4,steel));k.put(g,flat(cyl(3,.1,hole)),0,0,1.3*S);k.put(g,cyl(.9,2.6,steel),0,0,.6*S);return g})(),B(290,194),z),{zoom:3});
 [[444,'netp'],[551,'netp'],[673,'net'],[780,'net']].forEach(([x,id])=>k.part(id,put(r,Z.ec(sh,lm),B(x,177),z),{zoom:3.8}));ln(377,109,470,109);ln(520,109,612,109);rt('PoE+',492,108,2.6,{w:700});ln(377,241,578,241);ln(646,241,845,241);rt('NETWORK',612,241,2.5,{w:700});
 [[1134,1],[1238,2]].forEach(([x])=>k.part('ain',put(r,Z.xf(sh,lm),B(x,177),z),{zoom:3.8}));[[1356,1],[1460,2]].forEach(([x])=>k.part('aout',put(r,Z.xm(sh,Z.PIN),B(x,177),z),{zoom:3.8}));
 bx('1',1092,96);bx('2',1279,96);rt('ANALOG IN',1186,95,2.6,{w:700});bx('1',1316,96);bx('2',1492,96);rt('ANALOG OUT',1408,95,2.6,{w:700});
 const ds=m=>{const g=R.dsub(m);if(!m){k.put(g,flat(ext(poly([[-7.7,3.6],[7.7,3.6],[6.3,-3.6],[-6.3,-3.6]].reverse()),.05,k.mat('#55575b',{roughness:.6,metalness:0,envMapIntensity:.4}),0)),0,0,6.2*S);for(let i=0;i<9;i++){const t=i<5;k.put(g,flat(cyl(.6,.05,hole)),(t?i-2:i-6.5)*2.76*S,(t?1.42:-1.42)*S,6.28*S)}}g.scale.set(.96,.95,.62);return g};
 for(const y of [121,204])k.part('itf',put(r,ds(false),B(1589,y),z),{zoom:3.4});k.part('gpi',put(r,ds(false),B(1757,121),z),{zoom:3.4});k.part('gpo',put(r,ds(true),B(1757,204),z),{zoom:3.4});
 rt('INTERFACE',1586,162,2.5,{w:700});bx('1',1643,146);bx('2',1643,177);rt('GPIO',1757,162,2.5,{w:700});bx('IN',1825,146,7);bx('OUT',1825,177,7);
 k.part('gnd',put(r,(()=>{const g=new T.Group;g.add(cyl(5.2,1.8,steel));k.put(g,k.box(9.6*S,1*S,.1*S,hole),0,0,1.82*S).rotation.z=.8;return g})(),B(1867,161),z),{zoom:3.2});put(r,(()=>{const g=R.glyph(4.2,4,x=>{x.strokeStyle='#111416';x.lineWidth=.35;x.beginPath();x.moveTo(2.1,.1);x.lineTo(2.1,1.5);x.moveTo(.6,1.5);x.lineTo(3.6,1.5);x.moveTo(1.2,2.3);x.lineTo(3,2.3);x.moveTo(1.7,3.1);x.lineTo(2.5,3.1);x.stroke()});return g})(),B(1867,196),z+.05);
 if(pw){put(r,rb(43,14.5,.12,1,k.mat('#1c1e21',{roughness:.5}),.02),B(960,146),z);text(r,'punQtum\nQ210 PW',[B(960,0)[0]-19,B(0,137)[1]],2.4,{c:'#fff',a:'left',z:z+.2})}
};
