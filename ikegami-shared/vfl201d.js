/* Ikegami VFL201D viewfinder, in mm from its own exterior drawing and front and back views (VFL201D manual, pages E-2, E-3 and E-28).
   The parent group sits on the axis of the picture tube: x 0 = tube axis, + to the rear; y 0 = tube axis; z towards the operator, 0 = same as on the camera drawings.
   opt.cable: draw the short piece of cable with its strain relief. opt.full: whole cable with plug, badge, name and marks, for the viewfinder's own guide. opt.a: VFL201A (its manual, page JE-30): same body, other badge, plug and print. */
window.VFL201D=(k,q,W,opt={})=>{
 const b=BodyKit(k,q,0,0,W),{T,add,v3,sh,ex,slab,rod,pipe,lathe,inst,R,F,Rr,Tp,at,poly,tx,cy,bx,rb,ring,screw,kn,S}=b;
 const B=k.mat('#0d0f10',{roughness:.55,metalness:.2}),B1=k.mat('#0a0c0d',{roughness:.65}),B2=k.mat('#060708',{roughness:.75}),DK=k.mat('#1a1d1f',{metalness:.4,roughness:.5}),RB=k.mat('#050606',{roughness:.92,metalness:0}),E0=132.5;
 // housing with the electronics, sloped at the front top edge
 slab([[-35,17,5],[-24,29,4],[36.5,29,3],[36.5,-18,2],[-35.5,-18,3]],-55.4,44.4,B,3,3);
 /* outlet of the cable on the far end */
 {const o=ex([[33,-52],[33,-56],[18.6,-64.3,2],[13.5,-62.6,3],[12,-52]].map(([x,z])=>[x,-z]),20.6,B1,1,1);o.rotation.x=-Math.PI/2;add(k.put(W,o,0,-16*q,0))}
 // skin through a row of cross sections: pt(section, angle) gives [x, y, z] in mm
 const loft=(M,N,pt,m)=>{const v=[],ix=[];for(let j=0;j<=M;j++)for(let i=0;i<=N;i++)v.push(...pt(j/M,i/N*Math.PI*2).map(a=>a*q));for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g=g.toNonIndexed();g.computeVertexNormals();return add(k.mesh(g,m))};
 const mix=(t,l)=>{let i=1;while(i<l.length-1&&t>l[i][0])i++;const [a,b]=[l[i-1],l[i]],f=(t-a[0])/(b[0]-a[0]);return a.slice(1).map((v,n)=>v+(b[n+1]-v)*f)};
 // flare from the housing to the picture tube: outline above and below the housing as in the front view
 loft(14,72,(t,a)=>{const z=5+39.4*t,[u,d]=mix(z,[[5,27.5,18],[17,29.7,18.8],[25,31.3,20.5],[33,32.8,23],[41,34.4,29.7],[44.4,35,33.5]]),c=Math.cos(a),n=Math.sin(a),e=n>0?2:4-2*t,R=1/Math.pow(Math.pow(Math.abs(c)/(n>0?u:34),e)+Math.pow(Math.abs(n)/(n>0?u:d),e),1/e);return [c*R,n*R,z]},B);
 const zr=(a,c,r,m,r2)=>add(rod(v3(0,0,a),v3(0,0,c),r,m,r2,48)),xr=(a,c,r,m,r2)=>add(rod(v3(a,0,E0),v3(c,0,E0),r,m,r2,48));
 zr(44,46,35,B1);zr(45.5,55,36.5,B);zr(55,69,35.7,B1);zr(69,76.6,36.5,B);zr(77.4,85,38,B);zr(89.8,91,37.6,B,36);
 // shoulder between the round flange and the 50 mm wide mirror housing: the circle, cut off by slanted planes
 loft(40,360,(t,a)=>{const z=85+19.4*t,[f,r,h]=mix(z,[[85,38,38,38],[89.7,33.7,32.5,38],[91.8,33.7,32.5,38],[104.4,33.7,32.5,25]]),c=Math.cos(a),n=Math.sin(a),R=Math.min(38,h/Math.max(1e-6,Math.abs(n)),(c<0?f:r)/Math.max(1e-6,Math.abs(c)));return [c*R,n*R,z]},B);
 // plate on the top of the tube
 {const o=k.mesh(new T.CylinderGeometry(36*q,36*q,11*q,24,1,true,-.56,1.12),k.mat('#050607',{roughness:.5}));o.rotation.x=-Math.PI/2;o.material.side=T.DoubleSide;add(k.put(W,o,0,0,62.3*q))}
 // mirror housing: 50 mm wide, cut off at 45 degrees
 {const o=ex([[36,80],[-34,80],[-34,107,4],[27,168.4,4],[36,168.4]].map(([x,z])=>[x,-z]),50,B,2,4);o.rotation.x=-Math.PI/2;add(k.put(W,o,0,-25*q,0))}
 xr(18.3,28.4,25,B,36);xr(28.4,33.6,36,B);xr(33.5,36.4,36.2,B);xr(36.8,51,35.5,B1);
 {const n=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2;if(Math.cos(a)<-.86&&Math.sin(a)<.5&&Math.sin(a)>-.5)continue;n.push({p:[44.5*q,Math.cos(a)*35.5*q,(E0+Math.sin(a)*35.5)*q],r:[a,0,0]})}add(inst(new T.BoxGeometry(12.5*q,1.2*q,1.6*q),B,n))}
 {const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#444';x.fillRect(0,0,32,32);x.strokeStyle='#000';x.lineWidth=5;for(const d of [-32,0,32]){x.beginPath();x.moveTo(d,0);x.lineTo(d+32,32);x.moveTo(d+32,0);x.lineTo(d,32);x.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(76,14);k.part('eyering',xr(53,92.3,33.8,new T.MeshStandardMaterial({color:'#2a2d2f',roughness:.85,bumpMap:t,bumpScale:.02,map:t})),{zoom:9})}
 // eye cup: rings, bellows and the slanted rubber
 {const cup=lathe([[92.3,33],[98,33],[99.7,27.8],[103.6,32.4],[107.6,27.8],[109.5,29.4],[110.8,30.5],[111.5,30.6],[111.5,29.4],[109.8,28],[107.8,26]],RB),p=cup.geometry.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i)/q;if(x>107.7){const s=Math.max(-1,Math.min(1,-p.getZ(i)/q/30.6)),f=Math.min(1,(x-107.7)/3.8);p.setX(i,(x+f*Math.pow((1+s)/2,2.6)*27.1)*q);p.setZ(i,p.getZ(i)-f*Math.max(0,s)*9.5*q)}}
  cup.geometry.computeVertexNormals();k.part('eyecup',add(k.put(W,cup,0,0,E0*q)),{zoom:9});xr(97,98,30.2,k.mat('#1d3038',{metalness:.7,roughness:.08}))}
 // front panel: knobs, switches, menu knob, guard bar
 {const p=F(-46.6);slab([[-46.6,18],[-30,18],[-30,-13],[-46.6,-13]],-44.8,45.7,B1,1.5,.8);at(p,k.frame(90*q,31*q,2.4*q,1.6*q,4*q,B1),[.4,2.5],-1.4);at(p,rb(86,27,.6,3,B2),[.4,2.5],-.1);
  for(const [id,z,s] of [['peak',-31.4,'PEAKING'],['contr',-11.6,'CONTRAST'],['bri',3.2,'BRIGHT']]){at(p,cy(5.4,1.8,DK,{seg:6}),[z,8],.3);k.part(id,at(p,kn(4,opt.full?4.4:9.5,{n:12}),[z,8],2),{turn:1,zoom:5});tx(p,s,[z,14.2],1.6,.7)}
  for(const z of [-21.4,-4])at(p,rb(2.6,8,3.5,1.2,DK),[z,11.6],.3);
  [-18.4,-8.2,1.7].forEach((z,i)=>{const g=new T.Group;g.add(cy(2,1,S));g.add(rod(new T.Vector3(0,0,0),new T.Vector3(0,-2.6*q,6*q),1,S,1.5,12));k.part('vf'+(i+1),at(p,g,[z,-6.5],.5),{zoom:5});if(!opt.a){tx(p,'F'+(i+1),[z,-.2],1.7,.7);tx(p,'OFF',[z,-10.6],1.4,.7)}});
  {const g=new T.Group;g.add(ring(10,8.6,1,DK));g.add(kn(7.2,2.4,{n:24}));at(g,cy(3.6,.4,DK),[0,0],2.4);k.part('vfmenu',at(p,g,[23,-2.3],.5),{turn:1,zoom:5});if(opt.a||!opt.full)tx(p,'MENU',[23,9.4],1.5,.7)}
  const y=-3;k.part('guard',add(pipe([[-45,y,-39.7],[-58,y,-39.7],[-62.5,y,-37.5],[-64,y,-33],[-64,y,31.5],[-62.5,y,36.4],[-58,y,38.4],[-45,y,38.4]],1.9,B1,60)),{zoom:8})}
 // front tally lamp on the top edge, tally with cover at the back
 k.part('ftally',slab([[-30,21],[-30,32,3],[-25,38.5,4],[-11,38.5,5],[-3,32,4],[0,27]],28.2,39.2,k.mat('#e9ebe9',{roughness:.35}),2,2.4),{zoom:7,n:[-1,.6,0]});
 {const p=Rr(36.4);at(p,rb(31,12.5,.8,1.5,B2),[23,-13]);const g=new T.Group;g.add(rb(24,11,2.4,1.5,DK));for(let i=0;i<9;i++)at(g,bx(.7,7,.7,B2),[-8.4+i*2.1,0],2.4);k.part('vrtally',at(p,g,[25.7,-13.2],.8),{zoom:6})}
 // slide rail for the camera's lock mount
 {const g=new T.Group,p=Rr(36.4);W.add(g);slab([[36,35],[36,5],[41,5],[41,35]],-45.7,43.3,B1,.5,.5,g);for(const [a,c] of [[29,35],[5,11.3]])slab([[36,a],[36,c],[46.7,c],[46.7,a]],-45.7,43.3,B,1,.6,g);const f=Rr(41);for(const z of [25,-27.3])for(const y of [24.8,14.9])at(f,screw(2.8),[z,y]);k.part('rail',g,{n:[1,0,0],zoom:9});
  for(const z of [18.8,-14.5]){at(p,rb(11,11,1.6,4,B1),[z,-.5]);at(p,cy(2.4,2.2,DK),[z,-2.5])}
  if(!opt.a){const l=new T.Group;l.add(cy(2.8,3,DK));k.part('hole14',at(Tp(29),l,[31,-1],-1.5),{zoom:6})}}
 // microphone holder plate on the far end
 {const p=R(55.4),g=new T.Group;poly(p,[[-19,28],[11,28],[11,5],[-19,5]],8.2,B1,1,.6);const f=R(63.6);for(const x of [-13,5])at(f,cy(2.2,.4,DK),[x,22.5]);poly(f,[[-16,20],[-8.5,20],[-8.5,24],[0,24],[0,20],[8,20],[8,6],[-16,6]],1,DK,.8,.2);k.part('mich',at(f,rb(29,22,.3,1,DK),[-4,16.5],-.2),{zoom:7,n:[0,0,-1]})}
 // focus lever under the eyepiece, eyepiece release lever on top, seam and marks
 {const d=new T.Group;d.add(rb(16.5,17,1.4,1,B2));for(let i=0;i<8;i++)at(d,bx(.4,i%4?2:3.4,.2,'#d7dad8'),[-5+0,-6+i*1.6],1.4);W.add(k.put(W,d,44*q,-36*q,E0*q));d.rotation.x=Math.PI/2;const l=rb(3.4,12,3,1,DK);l.rotation.x=Math.PI/2;k.part('diop',k.put(W,l,40.4*q,-35.5*q,E0*q),{zoom:8,el:-.5})}
 {const h=k.group(W,33*q,31*q,115*q);h.rotation.x=-.52;const g=new T.Group;h.add(g);const o=rb(9,11,4,1.5,DK);o.rotation.x=-Math.PI/2;g.add(o);for(let i=0;i<4;i++){const z=bx(.7,9,.5,B2);z.rotation.x=-Math.PI/2;g.add(k.put(g,z,(-2.6+i*1.7)*q,4*q,0))}k.part('eyerel',g,{zoom:7,el:.7})}
 const relief=g=>{const P=t=>v3(25.3+.555*t,-.4,-62.5-.832*t);g.add(rod(P(-4),P(1),8,B1));g.add(rod(P(0),P(11.4),4.4,RB));for(let i=0;i<6;i++)g.add(rod(P(1.8+i*1.75),P(2.8+i*1.75),5.5,RB))};
 if(opt.cable!==0){const g=new T.Group;W.add(g);relief(g);g.add(pipe([[30.3,-.4,-71],[34,-.4,-76.5],[38,-.4,-81]],3.6,RB,16));k.part('vfcable',g,{n:[0,0,-1],zoom:7})}
 if(opt.full){
  /* badge on the slanted face of the mirror housing, maker name on the top front edge, marks */
  const h=k.group(W,-3.6*q,0,137.5*q);h.rotation.y=-Math.atan2(61,61.4);/* +z out of the slanted face */const n=k.group(h,0,0,0);n.rotation.z=0;const b=rb(22,17.5,.7,.5,opt.a?'#c9cccd':B1);k.put(n,b,0,0,.1*q);if(opt.a){k.put(n,rb(20.4,15.9,.1,.3,'#0a0b0c'),0,0,.8*q);k.put(n,k.text('HD',{h:9*q,w:800,color:'#e8eaea'}),0,0,.95*q)}
  {const f=k.group(W,-29.5*q,23*q,0),o=k.text('Ikegami',{h:8*q,w:800,color:'#d9dcdc'});f.rotation.set(0,-Math.PI/2,0);const i=k.group(f,0,0,0);i.rotation.x=-Math.atan2(11,12);k.put(i,rb(37,12,.6,.5,B1),0,0,.1*q);k.put(i,o,0,0,.8*q)}
  {const u=Tp(36.2),m=k.plate([[-2.2,0],[1.6,2.2],[1.6,-2.2]].map(p=>p.map(v=>v*q)),.2*q,'#d7dad8',0);at(u,m,[31,132.5],0);const e=Tp(33.9),w=k.plate([[-2,0],[1.4,2],[1.4,-2]].map(p=>p.map(v=>v*q)),.2*q,'#d7dad8',0);w.rotation.z=Math.PI;at(e,cy(1.2,.5,DK),[42,132.5],2.4)}
  /* cable: strain relief, bend, plug towards the eyepiece side. The drawing leaves out a piece of the cable. */
  const y=-.4,g=new T.Group;W.add(g);relief(g);g.add(pipe([[30.3,y,-71],[34,y,-76.5],[39,y,-82],[45.5,y,-86.8],[53,y,-89.7],[62,y,-90.3],[75,y,-90.3],[opt.a?107:116,y,-90.3]],3.7,RB,60));k.part('vfcable',g,{n:[0,.4,-1],zoom:8,at:[70*q,y*q,-86*q]});
  const P=new T.Group;W.add(P);if(opt.a){P.add(rod(v3(106,y,-90.3),v3(126,y,-90),5,B2,6.8));P.add(rod(v3(126,y,-90),v3(139,y,-90),6.8,B1));P.add(rod(v3(147,y,-97.5),v3(147,y,-78),8.2,B1));P.add(rod(v3(147,y,-78),v3(147,y,-67.9),6.3,S));P.add(rod(v3(147,y,-68.2),v3(147,y,-67.8),5.3,k.mat('#050505')))}
  else{for(const x of [115.5,118.7,121.9])P.add(k.put(P,bx(2.6,8.5,11,B2),x*q,y*q,-90.3*q));P.add(k.put(P,bx(14.2,12.5,25.8,B1),141.6*q,y*q,-90.1*q));P.add(k.put(P,bx(11,12.5,21.4,B1),129.3*q,y*q,-90.1*q));P.add(k.put(P,bx(3.4,7.2,13.6,S),150*q,y*q,-90.2*q));P.add(k.put(P,bx(.2,4.6,11.4,'#050505'),151.8*q,y*q,-90.2*q));for(const s of [-1,1])P.add(k.put(P,bx(8,6,2,DK),130*q,y*q,(-90.1+s*11.6)*q));P.add(k.put(P,bx(12,.6,12,DK),130*q,(y+6.4)*q,-90.2*q))}
  k.part('vfplug',P,{n:[.3,.8,-.6],zoom:7,at:[(opt.a?146:136)*q,(y+7)*q,-90*q]})}
 return b};
/* The frame around the screen inside the eyepiece, read from a manual drawing. c: x0,x1,y0,y1 outline, cx,cy size of the cut corners, s:[x0,x1,y0,y1] screen, w: width of the screen in mm, l: lights [id,x,y,color,print,x of the print], h: screws [x,y], r: radius of a screw in drawing units */
window.VF_BEZEL=(k,c)=>{const T=k.T,q=1/6,s=c.w/(c.s[1]-c.s[0]),F=k.face(null,'left'),mx=(c.s[0]+c.s[1])/2,my=(c.s[2]+c.s[3])/2,X=x=>(x-mx)*s*q,Y=y=>(my-y)*s*q,at=(o,x,y,z=0)=>k.put(F,o,X(x),Y(y),z);
 const P=[[c.x0+c.cx,c.y0],[c.x1-c.cx,c.y0],[c.x1,c.y0+c.cy],[c.x1,c.y1-c.cy],[c.x1-c.cx,c.y1],[c.x0+c.cx,c.y1],[c.x0,c.y1-c.cy],[c.x0,c.y0+c.cy]].map(([x,y])=>[X(x),Y(y)]).reverse(),sh=k.shape(P),h=new T.Path;
 [[c.s[0],c.s[2]],[c.s[1],c.s[2]],[c.s[1],c.s[3]],[c.s[0],c.s[3]]].forEach(([x,y],i)=>h[i?'lineTo':'moveTo'](X(x),Y(y)));h.closePath();sh.holes.push(h);const o=k.ext(sh,2*q,k.mat('#101112',{roughness:.8,metalness:.1}),.03);o.position.z=-2*q;F.add(o);
 {const g=new T.Group;g.add(k.screen(c.w*q,(c.s[3]-c.s[2])*s*q,1120,(x,w,h,st)=>VF_DRAW(x,w,h,st.m)));at(g,mx,my,-1.1*q);k.part('lcd',g,{zoom:9})}
 for(const [x,y] of c.h){const r=c.r*s*q;at(k.ring(r,r*.78,.2*q,'#2b2d2e'),x,y);at(new T.Mesh(new T.CircleGeometry(r*.78,24),new T.MeshBasicMaterial({color:'#000',toneMapped:false})),x,y,.01)}
 for(const [id,x,y,m,t,tx] of c.l){const g=new T.Group;g.add(k.cyl(1*q,.5*q,k.mat(m,{roughness:.35}),{top:.8*q}));at(g,x,y);k.part(id,g,{zoom:4});if(t)at(k.text(t,{h:1.9*q,w:600,color:'#d9dcdc'}),tx,y,.02)}
};
