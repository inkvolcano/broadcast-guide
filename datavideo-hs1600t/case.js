/* HS-1600T copy, shared with the HS-1500T. Same case as the HS-2850 and HS-3200 (measures on page 91 agree), but with a flat console, other controls and the T-bar in the middle.
   The carrying case that the Datavideo HS-2850 and HS-3200 share: shell, lid with screen, console, T-bar. Millimetres, scale 1/40 unit per mm.
   Outside: 455 x 338 mm, lid open 440 mm high, feet 10.7 mm (dimension drawings in both manuals). Heights in the HS-3200 side view are drawn 8% too low against its own 440 mm, so they are multiplied by HF.
   X = from the middle, D = distance from the front edge, H = height above the bottom. */
function HSCase(k,o={}){
 const s=1/40,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,Z=d=>170-d,HF=1.091,root=k.group(null,0,u(-150),0);
 const HOLE=new T.MeshBasicMaterial({color:'#020203',toneMapped:false}),dk=(c,r=.78,f=.12)=>{const m=P.dark(c,r,{reflectivity:f,envMapIntensity:.45});m.color.convertSRGBToLinear();return m};
 const BODY=dk('#1d1e23'),LID=dk('#1d1e23'),PANEL=dk('#18191e'),REAR=dk('#25282d',.8,.1),BLK=dk('#101114',.7),RUB=dk('#17181b',.9,.05),SEAM=k.mat('#101116',{roughness:1,metalness:0}),STEEL=k.mat('#c9ccce',{metalness:.85,roughness:.34}),CHR=k.mat('#e6e8ea',{metalness:.95,roughness:.12}),SCREW=k.mat('#b9bcc0',{metalness:.85,roughness:.35});
 const col=c=>new T.Color(c).convertSRGBToLinear(),on=[];k.screens.push(S=>on.forEach(f=>f(S||{})));
 const lerp=(L,d)=>{for(let i=1;i<L.length;i++)if(d<=L[i][0]){const [a,b]=L[i-1],[c,e]=L[i];return b+(e-b)*(d-a)/(c-a)}return L[L.length-1][1]};
 /* faceted surface from quads of [x,y,z] in mm */
 const facets=(Q,m,par=root)=>{const v=[];for(const [a,b,c,d] of Q)for(const p of [a,b,c,a,c,d])v.push(...p.map(u));const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;par.add(o);return o};

 /* ---------- shell and console: seven outlines on top of each other ---------- */
 const SF=[[7.7,53.5],[15.5,58.5],[242.7,92.05],[248.7,86.7],[288.7,107.2],[294,123.5],[327.5,123.5]].map(([d,h])=>[d,h*HF]),surf=d=>lerp(SF,d);
 const L1=[[0,39.3],[275,79.3],[282,87],[288.7,107.2],[294,123.5],[327.5,123.5]],side=[327.5,294,288.7,282,275,248.7,242.7];
 const lev=[
  {w:()=>225,f:2.5,h:()=>0},{w:()=>227.5,f:.7,h:d=>(10+d*.0823)*HF},{w:()=>225.7,f:.7,h:d=>(26.6+d*.148)*HF},
  {w:d=>d>280?222:222.5,f:2,h:d=>Math.min(114,lerp(L1,d))*HF},
  {w:d=>d>290?213.6:d>280?217:217.5,f:6.5,h:d=>d>290?123.5*HF:Math.min(lerp(L1,d)*HF+.6,surf(d))},
  {w:d=>d>290?213.6:217.3,f:7.7,h:d=>d<15?53.5*HF:surf(d)-1},{w:d=>d>290?213:216.2,f:15.5,h:surf}];
 const ring=lev.map(l=>{const c=12.5,L=side.map(d=>[-l.w(d),l.h(d),Z(d)]);L.push([-l.w(20),l.h(l.f+c),Z(l.f+c)],[-l.w(20)+c,l.h(l.f),Z(l.f)]);return L.concat(L.slice().reverse().map(p=>[-p[0],p[1],p[2]]))});
 {const Q=[],n=ring[0].length;for(let j=0;j<ring.length-1;j++)for(let i=0;i<n-1;i++)Q.push([ring[j][i],ring[j][i+1],ring[j+1][i+1],ring[j+1][i]]);for(const j of [0,ring.length-1])for(let i=0;i<n/2-1;i++)Q.push([ring[j][i],ring[j][i+1],ring[j][n-2-i],ring[j][n-1-i]]);facets(Q,BODY)}
 const tube=(pts,r=.3,m=SEAM)=>{const t=k.cable(pts.map(p=>p.map(u)),u(r),m);t.castShadow=false;root.add(t)};
 for(const j of [1,2])for(const q of [0,1]){const L=ring[j];tube(q?[L[0],L[6],L[7]]:[L[L.length-1],L[L.length-7],L[L.length-8]],.22)}
 {const bf=k.face(root,'bottom');for(const x of [-185,185])for(const d of [36.5,310]){put(bf,cy(14.4,10.7,RUB,{top:13}),x,-Z(d),0)}}

 /* ---------- carrying handle in the front edge ---------- */
 {const g=new T.Group,a=78,pts=[];for(let i=0;i<=16;i++){const x=-a+i*a/8;pts.push([x,2.4*Math.sqrt(Math.max(0,1-(x/a)**4))])}const sh=pts.concat([[a,-9],[-a,-9]]),b=k.ext(new T.Shape(sh.map(p=>new T.Vector2(u(p[0]),u(-p[1])))),u(24),RUB,u(1.4));b.rotation.x=Math.PI/2;b.position.y=u(33);g.add(b);
  put(g,bx(a*2+6,31,1,HOLE),0,16.5,-.2);put(g,bx(a*2+2,8,2.4,HOLE),0,4,.1);g.position.z=u(Z(.6));root.add(g);k.part('handle',g,{at:[0,u(20),u(6)]})}

 /* ---------- console surface, raised part, sloping strip ---------- */
 const A=Math.atan((92.05-58.5)*HF/(242.7-15.5)),cA=Math.cos(A),top=k.group(root,0,u(surf(100)),u(Z(100)));top.rotation.x=-Math.PI/2+A;const RZ=6.4,tp=(q,x,d,z=0)=>put(top,q,x,(d-100)/cA,z);
 const B=Math.atan(20.5*HF/40),cB=Math.cos(B),st=k.group(root,0,u(surf(248.7)),u(Z(248.7)));st.rotation.x=-Math.PI/2+B;const sp=(q,x,d,z=0)=>put(st,q,x,(d-248.7)/cB,z);
 if(!o.flat){const y=d=>(d-100)/cA,xl=-181,xr=198.4,r=3.6,a=[[xl,136],[xr,136],[xr,241.5],[xl,241.5]],b=[[xl+r,141.3],[xr-r,141.3],[xr-r,235],[xl+r,235]],q=(p,z)=>[p[0],y(p[1]),z],Q=[];a.forEach((p,i)=>{const j=(i+1)%4;Q.push([q(p,-.2),q(a[j],-.2),q(b[j],RZ),q(b[i],RZ)])});Q.push(b.map(p=>q(p,RZ)));facets(Q,BODY,top)}
 const line=(f,x0,y0,x1,y1,z,w=.5)=>{const e=bx(Math.abs(x1-x0)+w,Math.abs(y1-y0)+w,.08,SEAM);e.castShadow=false;put(f,e,(x0+x1)/2,(y0+y1)/2,z)};if(!o.flat)line(top,100.7,(143-100)/cA,100.7,(233-100)/cA,RZ+.03);
 if(!o.flat){/* thin groove around the upper part of the console */const c=k.cable(P.rr(421.6,95.5/cA,7,.1,(175.7-100)/cA,5).concat([P.rr(421.6,95.5/cA,7,.1,(175.7-100)/cA,5)[0]]).map(p=>[u(p[0]),u(p[1]),u(.02)]),u(.35),SEAM);c.castShadow=false;top.add(c)}
 for(const x of [-203.3,0,203])for(const d of [236,19.3]){const g=new T.Group;g.add(rg(5.1,4,.5,BODY));g.add(cy(4,.12,HOLE));put(g,cy(3.2,.5,SCREW));put(g,cy(1.7,.1,HOLE,{seg:6}),0,0,.5);tp(g,x,d,.02)}
 for(const x of [-211.6,211.8]){tp(rb(6.6,27,.08,3.3,HOLE),x,49.2,.03);tp(rb(4.4,24.5,.12,2.2,RUB),x,49.2,.05)}
 for(const x of [-169,169.6]){const g=bx(15.5,5.4,2.4,HOLE);g.position.set(u(x),u(56.6*HF),u(Z(11.4)));g.rotation.x=-.6;root.add(g)}
 /* loudspeaker slots */
 for(const x of [-198.5,199])for(let i=0;i<3;i++){const g=rb(20,2,.1,1,HOLE);sp(g,x,268.6+i*4.8,.05);k.part('speaker',g)}
 /* volume knob and the recess with one or two small buttons */
 if(!o.novol){const g=new T.Group,m=dk('#131416',.55);g.add(cy(7.6,10.5,m,{top:7}));for(let i=0;i<14;i++){const a=i/14*Math.PI*2;put(g,bx(1,1.2,9,BLK),Math.cos(a)*7.3,Math.sin(a)*7.3,4.8)}const l=bx(.9,4.4,.1,new T.MeshBasicMaterial({color:'#d9dbdd'}));put(g,l,0,4.2,10.55);tp(g,-194.2,209.4);k.part('vol',g,{turn:1,at:[0,0,u(10)]});on.push(S=>g.rotation.z=-((S.hp??.5)-.5)*4.7)}
 if(!o.novol){const f=k.frame(u(24.4),u(43.6),u(1.1),u(5),u(5),BODY);tp(f,-196.2,152.5,-.3);tp(rb(16,34,.1,2.4,HOLE),-196.2,152.5,.06)}

 /* ---------- T-bar: arched cover with a slot, turning arm, handle ---------- */
 {const c=o.tc||77.5,hc=surf(c)+12.5-37.8,arch=[],R=37.8,mid=o.tx||105.7,a0=c-28.8;for(let i=0;i<=24;i++){const d=a0+i/24*57.6;arch.push([d,hc+Math.sqrt(R*R-(d-c)**2)])}arch.push([a0+57.6,surf(a0+57.6)-16.5],[a0,surf(a0)-13]);
  const CV=dk('#17191f',.7),strip=(x,w,pts)=>{const e=k.ext(new T.Shape(pts.map(p=>new T.Vector2(u(p[0]-170),u(p[1])))),u(w),CV,u(.25));e.rotation.y=Math.PI/2;e.position.x=u(x);root.add(e)},end=(a,b)=>arch.slice(0,25).filter(p=>p[0]>=a&&p[0]<=b).concat([[b,surf(b)-16],[a,surf(a)-13]]);strip(mid-16.8,14.1,arch);strip(mid+2.7,14.1,arch);strip(mid-2.9,5.8,end(a0,a0+5.3));strip(mid-2.9,5.8,end(a0+52.3,a0+57.7));
  const bar=k.group(root,u(mid),u(hc),u(Z(c))),g=new T.Group,AL=k.mat('#c4c7cb',{metalness:.8,roughness:.34,side:T.DoubleSide}),lt=(pts,m)=>{const e=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);e.rotation.z=-Math.PI/2;return e};
  for(const q of [-1,1])g.add(lt([[0,1.4],[9,1.4],[9.2,2],[9.2,15.6],[8.7,16],[8.7,16.6],[7.4,23.4],[6.4,24.3],[0,24.3]].map(([r,x])=>[r,q*x]),AL));g.add(lt([[0,-1.6],[8.9,-1.6],[8.9,1.6],[0,1.6]],k.mat('#8d9197',{metalness:.8,roughness:.3})));g.position.y=u(57.5);bar.add(g);const arm=pl([[-3,20],[3,20],[4.4,54],[-4.4,54]],2.6,STEEL,.2);arm.rotation.y=Math.PI/2;arm.position.set(u(-1.3),0,0);bar.add(arm);k.part('tbar',bar,{at:[0,u(64),0]});on.push(S=>bar.rotation.x=-.035+.59*(1-2*(S.bar||0)))}

 /* ---------- lid ---------- */
 const HE=124.5*HF,phi=Math.atan((19-125.5)/((36.5-217.5)*HF)),lid=k.group(root,0,u(HE),u(Z(321)));lid.rotation.x=-phi;
 {const nR=v=>45.6+(v-21.3)*(85.4-45.6)/278,out=(w,v0,v1,c,n)=>{const L=[[-w,v0],[-w,v0+18],[-w,v1-c],[-w+c,v1]];return L.concat(L.slice().reverse().map(p=>[-p[0],p[1]])).map(p=>[p[0],p[1],n(p[1])])};
  const R=[out(213,0,268.4,9,()=>1.5),out(222.5,5,291.6,11,v=>v<270?15:22),out(225,20,299.3,9,nR),out(210,20,290,5,v=>nR(v)-.4),out(196,22,272,2,()=>22)],n=8,Q=[];for(let j=0;j<4;j++)for(let i=0;i<n-1;i++)Q.push([R[j][i],R[j][i+1],R[j+1][i+1],R[j+1][i]]);
  for(const i of [0,n-1]){Q.push([R[0][i],R[1][i],R[2][i],R[3][i]],[R[0][i],R[3][i],R[4][i],[R[4][i][0],0,1.5]])}Q.push([R[0][0],R[0][7],R[0][4+0],R[0][3]].map((p,i)=>i==0?R[0][0]:i==1?R[0][7]:i==2?R[0][4]:R[0][3]),[R[0][0],R[0][3],R[0][2],R[0][1]],[R[0][7],R[0][4],R[0][5],R[0][6]]);facets(Q,LID,lid);
  /* raised middle of the back */
  const b=[[41,0,150,154],[268.4,-6,111.5,118],[294,14.5,111.5,118],[300.6,84.6,111.5,118]],base=[[41,1.5],[268.4,1.5],[291.6,22],[299.3,85]],W=[];for(let i=0;i<3;i++){const [v,m,h,g]=b[i],[v2,m2,h2,g2]=b[i+1];W.push([[-h,v,m],[h,v,m],[h2,v2,m2],[-h2,v2,m2]]);for(const q of [-1,1])W.push([[q*h,v,m],[q*g,base[i][0],base[i][1]],[q*g2,base[i+1][0],base[i+1][1]],[q*h2,v2,m2]])}facets(W,LID,lid);
  const crease=bx(425,.5,.4,SEAM);crease.castShadow=false;put(lid,crease,0,40.4,1.4);
  /* front plate around the screen */
  put(lid,rb(391,271,1.2,1,LID,.2),0,135.8,21);put(lid,bx(372,4,19,LID),0,2.2,12);
  const fr=k.frame(u(387.4),u(220.4),u(1.6),u(2.4),u(1),BLK);put(lid,fr,0,161,21.6);
  /* rubber dots, latch hooks, slots, screws */
  const lip=v=>nR(v)-.3,dot=(x,v,n,r=4.4)=>put(lid,cy(r,1.2,RUB),x,v,n);for(const q of [-1,1]){for(const v of [116,228])dot(q*217,v,lip(v));dot(q*216,285,lip(285));dot(q*99,294,lip(294));const sl=rb(6,24,.6,3,RUB,.1);put(lid,sl,q*217,254,lip(254));put(lid,bx(30,4.6,.5,HOLE),q*125,294.5,lip(294));put(lid,bx(11,4,6,BLK),q*176,294.5,lip(294));for(const [x,v] of [[190,34],[174,34],[174,8]]){const c=P.cross(2.9);put(lid,c,q*x,v,22)}dot(q*89.4,6,22,4.8)}dot(0,294,lip(294));dot(0,6,22,4.8);
  /* two latch sliders on the upper edge */
  for(const q of [-1,1]){const g=new T.Group,f=k.group(lid,u(q*168),u(295.6),u(53));f.rotation.x=-Math.PI/2+Math.atan(7.7/63);g.add(rb(92,5.6,.2,.6,HOLE));const sld=new T.Group;sld.add(bx(25,4.4,1.8,BLK));for(let i=0;i<9;i++)put(sld,bx(1,4.4,.7,BLK),-9.5+i*2.4,0,1.8);put(g,sld,q*4.5,0,.1);f.add(g);k.part('latch',g)}
  /* hinges */
  for(const x of [-131.5,131.5]){const f=bx(53,10,1.6,CHR),v=bx(53,17,1.6,CHR),g=new T.Group;g.add(f);f.rotation.x=-Math.PI/2;f.position.set(0,u(.2),u(4));v.position.set(0,u(9),u(-1.5));v.rotation.x=-phi;g.add(v);for(const q of [-20,20]){const c=P.cross(2.3);c.rotation.x=-Math.PI/2;c.position.set(u(q),u(2),u(5));g.add(c)}g.position.set(u(x),u(HE),u(Z(300)));root.add(g)}}
 /* screen */
 const cv=document.createElement('canvas');cv.width=1280;cv.height=720;const g2=cv.getContext('2d'),tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;const scr=P.flat(new T.Mesh(new T.PlaneGeometry(u(382),u(215)),new T.MeshBasicMaterial({map:tex,toneMapped:false})));put(lid,scr,0,161,22.5);k.part('screen',scr);
 const screen=f=>{let last='';on.push(S=>{const j=JSON.stringify([S.pgm,S.pst,S.mv,S.lcd,S.menu]);if(j==last)return;last=j;g2.setTransform(1,0,0,1,0,0);g2.fillStyle='#000';g2.fillRect(0,0,1280,720);f(g2,S);tex.needsUpdate=true})};

 /* ---------- printing ---------- */
 const INK='#d9dbdd',tx=(g,t,x,y,h,q={})=>{g.save();g.fillStyle=q.c||INK;g.font=`${q.b||700} ${h/.72}px "Barlow",Arial,sans-serif`;g.textAlign=q.a||'center';g.textBaseline='alphabetic';g.translate(x,y);if(q.r)g.rotate(q.r);g.translate(0,h/2);const m=g.measureText(t).width;g.scale(q.w?q.w/m:1.3,1);g.fillText(t,0,0);g.restore()};
 const sheet=(f,w,h,z,cx,cy_,draw,q=7)=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const e=P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2})));e.raycast=()=>{};put(f,e,cx,cy_,z);let cur;k.screens.push(S=>cur=S||cur);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.strokeStyle=g.fillStyle=INK;g.lineWidth=.32;draw(g);t.needsUpdate=true;k.screens.forEach(n=>n(cur))};go();document.fonts?.load?.('700 44px Barlow').then(go)};
 /* rounded box with a name in its top (or bottom) line */
 const group=(g,x,y,w,h,name,nw,o={})=>{const r=2.6,c=x+w/2+(o.dx||0),yy=o.low?y+h:y;g.beginPath();g.roundRect(x,y,w,h,r);g.stroke();if(name){g.clearRect(c-nw/2-1.4,yy-1.4,nw+2.8,2.8);tx(g,name,c,yy,1.75,{w:nw})}};

 /* ---------- lit push buttons ---------- */
 /* n = lit, but the colour of the light is not documented: plain grey */
 const LIT={n:['#7b808a','#000','#000'],r:['#e4313c','#c0101c','#2a0406'],g:['#2fc95a','#0b9a34','#03230c'],b:['#5f7df0','#2a49d0','#0a1030'],o:['#f0a04a','#c56a10','#2a1402']};
 const icon=n=>{const g=new T.Group,K=(w,h,x,y,z=.02,c='#0c0c0e')=>{const e=P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({color:col(c),toneMapped:false})));put(g,e,x,y,z)};K(6.8,6.8,0,0);const w=(a,b,x,y)=>K(a,b,x,y,.05,'#f2f3f5');
  if(n=='h1')w(3.6,5.6,1,0);if(n=='v1')w(5.6,3.2,0,-1.2);if(n=='c2'){w(1.8,5.6,-1.9,0);w(1.8,5.6,1.9,0)}if(n=='m2'){w(5.6,1.8,0,1.9);w(5.6,1.8,0,-1.9)}
  if(n=='heart'||n=='circle'||n=='diamond'){w(5.8,5.8,0,0);const sh=new T.Shape;if(n=='heart'){sh.moveTo(0,u(-2.3));sh.bezierCurveTo(u(-3.6),u(.4),u(-2),u(2.7),0,u(1.2));sh.bezierCurveTo(u(2),u(2.7),u(3.6),u(.4),0,u(-2.3))}else if(n=='circle')sh.absarc(0,0,u(2),0,Math.PI*2);else{sh.moveTo(0,u(2.5));sh.lineTo(u(2.5),0);sh.lineTo(0,u(-2.5));sh.lineTo(u(-2.5),0)}const e=P.flat(new T.Mesh(new T.ShapeGeometry(sh,20),new T.MeshBasicMaterial({color:col('#0c0c0e'),toneMapped:false,side:T.DoubleSide})));put(g,e,0,0,.08)}
  if(/^a/.test(n)){g.clear();const e=P.flat(new T.Mesh(new T.ShapeGeometry(k.shape([[-2,-1.6],[2,-1.6],[0,1.8]].map(p=>p.map(u)))),new T.MeshBasicMaterial({color:col('#0c0c0e'),toneMapped:false})));e.rotation.z=-'urdl'.indexOf(n[1])*Math.PI/2;g.add(e)}return g};
 const button=(place,id,part,t,x,d,w,h,f=()=>0,q={})=>{const g=new T.Group,H=q.H||6,cm=k.rbox(u(w),u(h),u(H),u(1.6),new T.MeshPhysicalMaterial({color:col(q.cap||'#b9bdc6'),roughness:.22,metalness:0,reflectivity:.5,envMapIntensity:.6}),u(.9)),face=new T.MeshBasicMaterial({color:col(q.face||'#eceef2'),toneMapped:false});g.add(rb(w+1.4,h+1.4,.1,1,HOLE));g.add(cm);const fc=P.flat(new T.Mesh(new T.PlaneGeometry(u(w*.8),u(h*.8)),face));put(g,fc,0,0,H+.03);
  if(t){const e=q.icon?icon(t):P.text(t,q.hs||1.9,{color:'#0c0c0e'});if(!q.icon)e.scale.x=Math.min(1.25,w*.78/Math.max(1,(q.hs||1.9)*.62*Math.max(...String(t).split('\n').map(z=>z.length))));put(g,e,0,0,H+.07)}
  place(g,x,d,q.z||0);k.part(part,g,{press:1,...(q.at?{at:q.at}:{})});const cap=cm.material;/* k.part makes a copy of the material */on.push(S=>{const c=LIT[f(S)];face.color.copy(col(c?c[0]:q.face||'#eceef2'));cap.color.copy(col(c?c[0]:q.cap||'#b9bdc6'));cap.emissive.copy(col(c?c[1]:'#000'));cap.emissiveIntensity=c?.55:0});return g};
 /* buttons of the monitor, the same on both switchers */
 const MON=[['HDMI',51.7],['BLUE',67.5],['PTN',87.4],['UP\n\u25b2',103.4],['MENU',119.2],['ASPECT',135.4],['MUTE',155.1],['MV',51.7],['PGM',67.5],['ZOOM',87.4],['DOWN\n\u25bc',103.4],['ENTER',119.2],['VOL -',135.4],['VOL +',155.1]],mid=['mhdmi','mblue','mptn','mup','mmenu','maspect','mmute','mmv','mpgm','mzoom','mdown','menter','mvd','mvu'];
 const monitor=(f,part=i=>i)=>{MON.forEach(([t,x],i)=>!/^m(hdmi|mv|pgm)$/.test(mid[i])&&button(sp,mid[i],part(mid[i]),t,x,i<7?273.4:258.8,11.6,11.6,f(mid[i]),{H:4.4,hs:1.55,cap:'#8d9097',face:'#a9acb3'}));button(sp,'mpwr',part('mpwr'),'PWR',175,266.4,11.6,11.6,f('mpwr'),{H:4.4,hs:1.7,cap:'#8d9097',face:'#a9acb3'})};
 /* sockets in the left side of the console */
 const jack=(id,d,r)=>{const g=new T.Group;g.add(rg(r+1.6,r,.8,BLK));g.add(cy(r,.1,HOLE));g.rotation.y=-Math.PI/2;g.position.set(u(-217.5),u((surf(d)+(39.3+d*.1455)*HF)/2),u(Z(d)));root.add(g);k.part(id,g)};

 /* ---------- rear. rp(px,py) = position in the HS-3200 drawing on page 12, 4.39 px per mm ---------- */
 const re=k.group(root,0,0,u(Z(327.5)));re.rotation.y=Math.PI;const RD=13.5,rx=p=>(p-1000)/4.39,ry=p=>(588-p)/4.39,rp=(q,a,b,z=0)=>put(re,q,rx(a),ry(b),RD+z);
 return Object.assign(P,{line,T,s,u,Z,root,top,st,tp,sp,RZ,cA,cB,surf,on,col,dk,HOLE,BODY,PANEL,REAR,BLK,RUB,SEAM,STEEL,CHR,SCREW,INK,tx,sheet,group,button,monitor,jack,re,rx,ry,rp,RD,screen,facets,HF,
  /* the rear plate; holes = list of outlines that stay open */
  rear(holes=[]){const o=[[-223,1],[-224.5,46],[-216,122],[-208,130.4],[0,132.8],[208,130.4],[216,122],[224.5,46],[223,1]].reverse();const m=P.holed(P.shape(o),holes.map(h=>h.slice()),RD-.6,REAR,.3);re.add(m)}})}
