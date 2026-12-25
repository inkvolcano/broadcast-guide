/* 3D model of the Panasonic AW-360B10. Scale: 1 unit = 30 mm, built in millimetres.
   Sizes: 210 x 55 x 200 mm, from the drawing on page 61 of the manual. Positions between those sizes are measured from the same drawing and from the maker's photos of the front and rear. */
window.B10_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,SIL,NI,GOLD,rb,rect,G,tx,screw,rj}=t;
 const M=new T.Group;M.scale.setScalar(1/30);k.scene.add(M);
 const W=210,H=55,D=200,BODY=rough('#1b1c1f','body',{roughness:.6,metalness:.12}),PAN=rough('#17181a','panel',{roughness:.6,metalness:.12}),INK='#e6e8e8';
 /* sleeve: rounded tube, open at both ends; the front and rear plates sit a little inside it */
 const s=k.frame(W,H,D,1.4,6,BODY);k.put(M,s,0,0,-D/2);
 const F=k.face(M,'left',0,0,D/2),R=k.face(M,'right',0,0,-D/2),at=(f,o,x,y,z=0)=>k.put(f,o,x,y,z);
 const scr=(f,x,y,z=0)=>at(f,G([k.cyl(2.7,.9,BLK,{top:2.2})],[k.box(2.1,.5,.1,'#55595c'),0,0,.92],[k.box(.5,2.1,.1,'#55595c'),0,0,.92]),x,y,z);
 const lab=(f,s,x,y,h=2.1,o={})=>at(f,tx(s,h,{color:INK,weight:500,...o}),x,y,.06);
 /* front plate with the real air holes */
 {const sh=new T.Shape,w=W/2-1.5,h=H/2-1.5,r=4.6;sh.moveTo(-w+r,-h);sh.lineTo(w-r,-h);sh.absarc(w-r,-h+r,r,-Math.PI/2,0);sh.lineTo(w,h-r);sh.absarc(w-r,h-r,r,0,Math.PI/2);sh.lineTo(-w+r,h);sh.absarc(-w+r,h-r,r,Math.PI/2,Math.PI);sh.lineTo(-w,-h+r);sh.absarc(-w+r,-h+r,r,Math.PI,Math.PI*1.5);
  const rs=sh.clone();for(let i=0;i<24;i++)for(let j=0;j<3;j++){const x=-57.5+i*5,y=17.4-j*5,a=1.25,p=new T.Path;p.moveTo(x-a,y-a);p.lineTo(x-a,y+a);p.lineTo(x+a,y+a);p.lineTo(x+a,y-a);p.closePath();sh.holes.push(p)}
  at(F,k.ext(sh,2,PAN,0),0,0,-2);at(F,rect(122,16,.2,DEEP),0,12.4,-5);
  const v=G([rect(120,14,.2,mt('#000',{transparent:true,opacity:0,depthWrite:false}))]);k.part('outlet',at(F,v,0,12.4,.05),{zoom:5});
  at(R,k.ext(rs,2,PAN,0),0,0,-2)}
 for(const[x,y]of[[-99.6,22.3],[99.6,22.3],[-99.6,-21.8],[99.6,-21.8],[0,22.6],[-11.6,-21.4],[-49,-1.4],[-24,-1.4],[1,-1.4],[26,-1.4],[45.7,-1.2],[61.8,-16.9]])scr(F,x,y);
 /* power button under its clear cover */
 {const g=G([k.frame(21.5,20.6,2.4,1.6,.8,GLOSS)],[rect(19,18,.4,'#08090a')],[k.frame(12.6,13.8,3,1,.8,BLK)],[rb(10.8,12,3.6,.6,mt('#f3f5f7',{roughness:.3,emissive:'#5b6166'}),.4)]);
  const C=mt('#dfe7ea',{transparent:true,opacity:.2,roughness:.05,metalness:.1,depthWrite:false});g.add(k.put(new T.Group,k.box(20.6,18.6,.5,C),0,-.9,6.1));for(const e of[-1,1])k.put(g,k.box(.5,18.6,3.6,C),e*10.2,-.9,4.4);k.put(g,k.box(20.6,.5,3.6,C),0,-10,4.4);const h=k.cyl(1.1,20.6,GLOSS);h.rotation.y=Math.PI/2;k.put(g,h,-10.3,9,4.6);k.put(g,k.box(12,2.2,.8,GLOSS),0,8.2,6);
  k.part('power',at(F,g,-77.9,6.3),{zoom:5,at:[0,0,5]});
  const p=G([k.ring(1.5,1.15,.1,INK),-1.7,0],[k.box(.9,1.1,.14,'#1d1e21'),-1.7,1.4],[k.box(.35,1.7,.16,INK),-1.7,1],[tx('/',3,{weight:400}),.5,0,.1],[k.box(.35,3,.1,INK),2,0]);at(F,p,-94.3,7.2,.05)}
 const hd=(w=14.6,h=5.4)=>{const o=[[-w/2,h/2],[w/2,h/2],[w/2,-h*.12],[w*.36,-h/2],[-w*.36,-h/2],[-w/2,-h*.12]],sc=(q,r)=>k.shape(o.map(([x,y])=>[x*q,y*r])),a=sc(1,1),b=sc(.92,.8);a.holes.push(new T.Path(b.getPoints(2)));return G([k.ext(a,.9,SIL,0)],[k.ext(b,.1,DEEP,0)],[k.box(9.6,1.1,1,'#2c2f31'),0,.35,.5],[k.box(9,.2,1.02,GOLD),0,-.25,.5])};
 [[-49,1],[-24,2],[1,3],[26,4]].forEach(([x,n])=>{lab(F,`CAM ${n} IN`,x,3.3);k.part('in'+n,at(F,hd(),x,-10.3),{zoom:4.6})});
 lab(F,'CAMERA',53.8,3.6);
 {/* 20-pin round connector with an outside thread */const g=G([k.cyl(7.2,1.2,NI)],[k.ring(6.6,5.2,5.2,NI)],[k.cyl(5.2,2.6,'#17181a')]);for(let i=0;i<7;i++)k.put(g,k.ring(6.85,6.4,.28,NI),0,0,1.5+i*.55);const P=[[0,0],...Array.from({length:7},(_,i)=>[1.75,i/7]),...Array.from({length:12},(_,i)=>[3.5,(i+.5)/12])];for(const[r,a]of P){const c=k.cyl(.36,.12,DEEP,{seg:12}),q=k.ring(.55,.36,.08,'#5a5d60');k.put(g,c,Math.cos(a*6.283)*r,Math.sin(a*6.283)*r,2.6);k.put(g,q,Math.cos(a*6.283)*r,Math.sin(a*6.283)*r,2.6)}k.put(g,k.box(1.2,1.2,2.6,NI),0,4.7,3.9);k.part('camera',at(F,g,53.8,-9.4),{zoom:4.8})}
 {const g=G([k.ring(12,8.6,1.6,BLK)],[k.cyl(8.6,.4,GLOSS)],[k.ring(7.4,6.6,2.2,mt('#9fc4d8',{roughness:.3,emissive:'#33505f'}))],[k.cyl(6.6,2.6,mt('#1b1d20',{roughness:.4}),{top:6.3})],[tx('FUNC',2.2,{color:'#b4bcc0',weight:500}),0,0,2.66]);k.part('func',at(F,g,78.2,7.2),{zoom:5})}
 at(F,tx('360-DEGREE LIVE CAMERA BASE UNIT',2.2,{color:INK,weight:500}),50,-22.1,.06);at(F,tx('AW-360B10',2.3,{color:INK,weight:500}),85.6,-22.1,.06);
 /* rear */
 for(const[x,y]of[[-99.6,22.3],[99.6,22.3],[-99.6,-21.8],[99.6,-21.8],[0,22],[11.3,-21.5],[53.5,-1.8]])scr(R,x,y);
 {const g=G([k.cyl(19.4,.2,GLOSS,{seg:64})],[k.ring(19.4,18.4,.5,BLK)],[k.cyl(8.6,.8,mt('#131517',{roughness:.5})),0,0,.1]);for(let i=0;i<7;i++){const a=i/7*6.283,b=k.shape([[8,-3.4],[17.6,-5.2],[17.9,2.4],[8.2,3.2]]),o=k.ext(b,.4,mt('#1c1f21',{roughness:.45}),.1);o.rotation.z=a;o.position.z=.15;g.add(o)}
  const wr=mt('#d5d9da',{metalness:.85,roughness:.25}),tor=(r)=>{const q=new T.Mesh(new T.TorusGeometry(r,.6,10,72),wr);q.castShadow=true;return q};k.put(g,tor(15.3),0,0,3.2);k.put(g,tor(8.3),0,0,3.2);
  const S=[[-16,16],[16,16],[16,-16],[-16,-16]];for(const[a,b]of[[0,1],[2,3]]){const[p,q]=[S[a],S[b]],c=Math.sign(p[1]);g.add(t.tube([[p[0]*.9,p[1]*.9,1.8],[p[0]*.72,p[1]*.72,3.4],[Math.sign(p[0])*2.4,c*3,3.8],[0,c*1.7,3.8],[Math.sign(q[0])*2.4,c*3,3.8],[q[0]*.72,q[1]*.72,3.4],[q[0]*.9,q[1]*.9,1.8]],.6,wr,.35,60))}
  for(const[x,y]of S)k.put(g,G([k.ring(3.5,2.2,1.9,wr)],[screw(3,mt('#8f9394',{metalness:.8,roughness:.35}),2.2),0,0,.8]),x,y);k.part('inlet',at(R,g,-75,-1),{zoom:5.4})}
 lab(R,'MAINTENANCE',-27.8,-8.3,2.3);k.part('maint',at(R,G([rb(25,3.6,.3,.4,BLK,.1)],[rect(23.4,2.4,.4,DEEP),0,0],[k.box(4,1,.5,'#b5aa88'),-1,.6,.3]),-27.8,-12.8),{zoom:4.8});
 {const g=G([k.box(1.9,2.6,.05,INK)],[k.box(1.4,2.1,.07,'#1d1e21')],[k.plate([[1.7,-.9],[3.2,-.9],[2.45,1]],.05,INK,0)]);at(R,g,-22,-18,.03)}
 {/* cable clamp */const g=G([rb(13,13,1.6,.8,GLOSS,.3),0,-3],[k.box(13,1.6,10,GLOSS),0,3.6,5],[k.box(13,5.4,1.6,GLOSS),0,6,9.6],[k.box(13,1.4,3,GLOSS),0,8.6,8.4],[k.ring(3.6,2.4,.9,BLK),0,-3.2,1.6],[screw(2.2,BLK,1),0,-3.2,1.5]);k.part('clamp',at(R,g,-3.7,1.8),{zoom:5,n:[.35,.35,1]})}
 {const L=(x,y,w,h)=>at(R,rect(w,h,.05,INK),x,y,.02);L(24.2,11.7,30.3,3.6);L(53.4,11.7,28,3.6);for(const x of[9.2,39.3,67.3])L(x,-1.7,.4,26);lab(R,'LAN',24.2,11.7,2.4,{color:'#1d1e21'});lab(R,'VIDEO OUT',53.4,11.7,2.4,{color:'#1d1e21'});lab(R,'LINK',18.6,5.8,2.2);lab(R,'ACT',30.2,5.8,2.2)}
 k.part('lan',at(R,rj(16,14.6,1),24.3,-6.2),{zoom:4.8});k.part('out',at(R,hd(15.2,5.8),53.4,-10.6),{zoom:4.8});
 lab(R,'DC IN 12 V',84.5,11.9,2.3);
 {const pm=mt('#d8d3c6',{metalness:.35,roughness:.55}),g=G([rb(22.4,24.2,2,1.4,pm,.3)],[k.ring(9.2,8.1,.8,pm),0,0,2],[k.cyl(8.1,.1,DEEP),0,0,2]);for(const[a,b]of[[-4.3,-.2],[-1.9,-3.9],[1.9,-2.9],[3.8,1]])k.put(g,k.cyl(.85,.9,mt('#e4e7e8',{metalness:.8,roughness:.2}),{top:.6}),a,b,2.1);k.put(g,k.box(3,.8,.3,'#c9cdce'),-.8,4.4,2.2);k.put(g,k.box(2.4,2,.6,DEEP),5.8,5.8,2);for(const[a,b]of[[7.9,8.8],[-8,-9.4]])k.put(g,screw(2.3,NI,.9),a,b,1.9);k.part('dc',at(R,g,84.5,-2.4),{zoom:4.8})}
 /* sides, top holes and feet */
 for(const[f,q]of[['rear',1],['front',-1]]){const S=k.face(M,f,q*W/2,0,0);for(const z of[-48,58])scr(S,-q*z,-10)}
 {const U=k.face(M,'top',0,H/2,0),g=G();for(const x of[-97,97])for(const z of[89,0,-89])k.put(g,G([k.ring(1.7,1.4,.06,'#4a4e51')],[k.cyl(1.4,.05,DEEP)]),x,-z,.02);U.add(g);k.part('m3',g,{at:[-97,-89,0],zoom:6,n:[-.3,-.5,1]});
  const B=k.face(M,'bottom',0,-H/2,0),ft=G();for(const x of[-89,89])for(const z of[78,-78])k.put(ft,k.cyl(3.7,1.4,mt('#17181a',{roughness:.9}),{top:2.6}),x,z);B.add(ft);k.part('feet',ft,{at:[-89,78,0],zoom:8,n:[.2,.3,1]})}
};
