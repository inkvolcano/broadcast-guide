/* Roland VR-400UHD in 3D. All numbers are millimetres. Scale: 1/42 unit per mm, so 436 x 279 mm, 149 mm high with feet and knobs.
   Positions were measured in the scale drawing on page 50 of the Reference Manual; labels, finish and what the drawing leaves out from Roland's product photos.
   X = from the left edge (0 to 436), Y = from the rear edge towards you (0 to 279), H = height above the bottom plate. */
function buildVR400(k){
 const s=1/42,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-1.1,0);let cur={};
 P.torx=r=>P.cross((r||2.5)+.5);
 const MX=218,MY=139.5;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191a',.78,.1),BODY2=dk('#0f0f10',.6,.13),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI,SCR=dk('#1c1c1d',.35,.3);
 const on=[];k.screens.push(S=>{cur=S;if(!S.lcd)return;const L=VR400.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};
 /* ---------- case ---------- */
 prof([[14,.2],[14,83.5],[1.1,118.7],[1.7,120],[37.9,136.9],[38.9,136.8],[146.4,69.6],[278,55.8],[278.9,54.7],[276.6,33],[275,32],[265,32],[262.1,3.6],[259.8,.2]],0,436,BODY,.35);
 /* seam of the cover above the front, and of the hood at the back */
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 const black=r=>{const g=new T.Group;g.add(cy(r,.5,SCR));put(g,cy(r,1.2,SCR,{top:r*.55}),0,0,.5);put(g,bx(r*1.05,.7,.1,HOLE),0,0,1.68);put(g,bx(.7,r*1.05,.1,HOLE),0,0,1.68);return g};
 const SC=[[[48.4,124],[27,95],[87,100],[126,75],[154,62],[174,61],[234,53],[248,53],[21,81],[93,81],[21,9],[93,9]],[[248,51],[234,51],[174,58],[155,59],[126,73],[88,97],[49.5,121],[110,79],[39,79],[26,72],[111,7],[39,7]]];
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),X=y=>r?MY-y:y-MY,fy=r?75:57,fh=r?43:45.6;
  for(const [y,h] of SC[r])put(f,black(4.3),X(y),h,.05);
  /* fan grille: four rings of slots, each cut into four */
  const v=new T.Group,op=[],bl=dk('#101012',.6,.15),gb=dk('#161617',.7,.12);for(let i=0;i<72;i++){const a=i/72*6.2832,c=41*Math.cos(a),d=41*Math.sin(a);op.push([Math.max(-38.5,Math.min(38.5,c)),Math.max(-38.5,Math.min(38.5,d))])}
  v.add(pl(op,.1,HOLE,0));for(let i=0;i<7;i++){const a=i/7*6.283,q=new T.Group,b=pl([[-3,13],[5,13],[12,24],[13,35],[7,36.5],[2,30],[-1,22]],.1,bl,0);put(q,b,0,0,.12);q.rotation.z=a;v.add(q)}
  put(v,cy(15,.6,gb),0,0,.24);for(const [a,b] of [[22.2,20.4],[28.6,26.8],[35,33.2]])put(v,rg(a,b,.6,gb),0,0,.24);for(let i=0;i<4;i++){const g=new T.Group;put(g,bx(3.2,25.5,.58,gb),0,26.5,.24);g.rotation.z=Math.PI/4+i*Math.PI/2;v.add(g)}
  put(f,v,X(fy),fh,.02);k.part('fans',v);
  if(r){const w=new T.Group;for(let i=0;i<16;i++)for(const h of [32,17])slot(w,X(180+5*i),h,2.5,12.5);put(f,w,0,0,0);k.part('fans',w)}}
 const bf=k.face(root,'bottom',0,u(.2),0);for(const x of [30.5,405.5])for(const y of [44,232]){const o=pl([[-15,-15],[15,-15],[15,15],[-15,15]],6.4,RUB,.5);put(bf,o,x-MX,y-MY,0)}

 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);
 const TIL=(y,h,a)=>{const g=k.group(root,0,u(h),u(y-MY));g.rotation.x=a;return g};
 /* ---------- lower panel ---------- */
 const fa=Math.atan2(13.8,131.6),fc=1/Math.cos(fa),fg=TIL(212.2,62.75,fa),ff=k.face(fg,'top'),fp=(o,x,y,z=0)=>put(ff,o,x-MX,(212.2-y)*fc,z);
 const Xp=p=>(p-14.2)/3.663,Yp=p=>166.9+(p-638)/3.67;
 fp(rb((680-593)/3.663,(980-618)/3.67*fc,.06,.1,GLOSS,.01),Xp(636),Yp(799));fp(rb((764-681)/3.663,(980-618)/3.67*fc,.06,.1,GLOSS,.01),Xp(722.5),Yp(799));for(const x of [452,543])fp(rb(84/3.663,82/3.67,.05,.1,GLOSS,.01),Xp(x),Yp(798));
 sheet(ff,424,126*fc,.14,g=>{g.scale(1,fc);g.translate(-6,-149.2);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,Xp(x),Yp(y),h,o),L=(a,b,y,w)=>ln(g,Xp(a),Xp(b),Yp(y),w),V=(x,a,b,w=.3)=>g.fillRect(Xp(x)-w/2,Yp(a),w,Yp(b)-Yp(a)),dot=(x,y)=>{g.beginPath();g.arc(Xp(x),Yp(y),.5,0,7);g.fill()};
  const neg=(s,x0,x1,y,h=2.1,H=13)=>{g.fillStyle='#b9bbbb';g.fillRect(Xp(x0),Yp(y-H/2),Xp(x1)-Xp(x0),H/3.67);tx(g,s,(Xp(x0)+Xp(x1))/2,Yp(y),h,{c:'#17181a'});g.fillStyle='#dfe1e0'};
  g.fillStyle='#f2921a';t('AUDIO',89,603.5,2.7,{a:'left',c:'#f2921a'});L(89,766,612.5,.5);V(590,618,985,.45);g.fillStyle='#1f8fe8';t('VIDEO',807,603.5,2.7,{a:'left',c:'#1f8fe8'});L(807,1557,612.5,.5);g.fillStyle='#c9cccb';
  for(const x of [165.5,246,326.5,407,498.5])V(x,635,980);V(764.5,618,985);
  for(const [x,n] of [[137,'MIC 1'],[217.5,'MIC 2'],[298,'MIC 3'],[378.5,'MIC 4']])t('SIG/PEAK',x-22,637.5,1.9,{a:'left',w:12.2});[[88,162,'MIC 1'],[168,242,'MIC 2'],[249,323,'MIC 3'],[330,403,'MIC 4'],[411,494,'5'],[502,586,'6'],[597,674,'AUX'],[682,759,'MAIN']].forEach(([a,b,n])=>neg(n,a,b,973));
  g.fillStyle='#c9cccb';for(const x of [124.5,205,285.5,366,721]){const m=(y,l,w)=>{L(x-28,x-28+l,y,w);L(x+29-l,x+29,y,w)};for(let j=0;j<=18;j++){const y=695.5+j*12.28,big=j==0||j==5||j==18;m(y,big?18:j%2?10:14,big?.5:.3);if(j>2&&j<10)m(y+6.1,9,.26)}t('0',x-33,757.5,1.8)}
  t('PHONES',453,720.5,2.1,{c:'#17181a'});neg('PHONES',411,494,720.5);dot(439,698);dot(470,698);t('FOLLOW',542,637.5,2.1);t('VIDEO',542,699,1.9,{c:'#1f8fe8'});t('AUDIO',542,710,1.9,{c:'#f2921a'});g.fillStyle='#c9cccb';L(411,494,751);L(502,586,751);
  for(const [x,a] of [[454,['MIC 5','LINE 1','HDMI']],[542,['MIC 6','LINE 2','USB']]]){t('INPUT',x,765.5,2.1);a.forEach((n,i)=>t(n,x-10,788+18.4*i,1.9,{a:'left'}));t('SIG/PEAK',x-11,880,1.9,{a:'left',w:11.2});dot(x-15,950);dot(x+15,950);dot(x+30,916)}
  for(const [y,n] of [[764.5,'USB'],[880,'AUX']]){t('SIG/PEAK',622,y,1.9,{a:'left',w:11.2});dot(618,y+68);dot(648,y+68);dot(663,y+35)}neg('USB',597,674,856);
  g.strokeStyle='#c9cccb';g.lineWidth=.32;g.beginPath();g.moveTo(Xp(597),Yp(751));g.lineTo(Xp(673),Yp(751));g.quadraticCurveTo(Xp(677.5),Yp(751),Xp(677.5),Yp(756));g.lineTo(Xp(677.5),Yp(980));g.stroke();
  [['0V',636.5],['-6',657],['-18',677],['-30',697],['-42',717]].forEach(([a,y])=>t(a,634,y,1.75));t('L',610,741,1.75);t('R',657,741,1.75);
  t('SCENE/BANK',963,706,2.3);L(810,1116,714.5);t('TRANSITION',1248,705.5,2.3);L(1160,1342,714.5);for(let i=0;i<8;i++){const x=842.5+80.6*(i%4);neg(String(i+1),x-32.5,x+32.5,i<4?812.5:929.5,2.2)}
  t('MIX',1175,734,2.05);t('WIPE',1248,734,2.05);t('TIME',1322,726,2.05);dot(1307,789);dot(1337,789);t('0s',1300,795,1.8);t('2.0s',1350,795,1.8);t('BANK',1175,851.5,2.05);t('AUTO',1249,842,2.05);t('TRANSITION',1249,851.5,2.05);
  neg('LOGO',1403,1467,637.5);neg('OUTPUT FADE',1483,1547,637.5,1.95);neg('DSK',1484,1548,812.5);neg('CUT',1404,1468,929.5);neg('AUTO',1484,1548,929.5);
  t('4K STREAMING AV MIXER',1404,997.5,2.75,{a:'right',w:47.6});t('VR-400UHD',1409,993,5.2,{a:'left',w:40.5})
 },0);

 /* ---------- buttons ---------- */
 const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const gt=tex(64,g=>{const q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
 /* large key with a clear crystal cap: black frame, clear cap with sloping facets, lit field below it */
 const cryst=tex(256,(g,n)=>{const a=30;g.fillStyle='#d9dbdc';g.fillRect(0,0,n,n);const tri=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*n/256,y*n/256):g.moveTo(x*n/256,y*n/256));g.fill()};
  tri([[0,0],[256,0],[226,a],[a,a]],'#9b9ea0');tri([[0,256],[256,256],[226,226],[a,226]],'#b4b7b8');tri([[0,0],[a,a],[a,226],[0,256]],'#c3c6c7');tri([[256,0],[226,a],[226,226],[256,256]],'#a7aaac');
  tri([[0,0],[44,6],[a+4,a+4],[8,44]],'#e9ebeb');tri([[256,0],[212,6],[222,34],[248,44]],'#5d6062');tri([[0,256],[44,250],[34,222],[8,212]],'#6a6d6f');tri([[256,256],[212,250],[222,222],[248,212]],'#eceeee');
  for(const [x,y,w,h] of [[94,8,68,12],[94,236,68,12],[8,94,12,68],[236,94,12,68]]){g.fillStyle='#eef0f0';g.fillRect(x,y,w,h);g.strokeStyle='#707375';g.lineWidth=2;g.strokeRect(x,y,w,h)}
  const q=g.createRadialGradient(128,128,20,128,128,130);q.addColorStop(0,'#fff');q.addColorStop(.7,'#f1f2f2');q.addColorStop(1,'#c4c7c8');g.fillStyle=q;g.fillRect(a,a,256-2*a,256-2*a);g.strokeStyle='rgba(70,74,76,.55)';g.lineWidth=2.5;g.strokeRect(a,a,256-2*a,256-2*a)});
 const frus=(w,h,W,H,z0,z1)=>{const g=new T.BufferGeometry,v=[],uv=[],q=(p)=>{for(const i of [0,1,2,0,2,3]){const [x,y,z]=p[i];v.push(u(x),u(y),u(z));uv.push(x/W+.5,y/H+.5)}},a=W/2,b=H/2,c=w/2,d=h/2;
  q([[-c,-d,z1],[c,-d,z1],[c,d,z1],[-c,d,z1]]);const S=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const m=S[i],n=S[(i+1)%4];q([[m[0]*a,m[1]*b,z0],[n[0]*a,n[1]*b,z0],[n[0]*c,n[1]*d,z1],[m[0]*c,m[1]*d,z1]]);q([[m[0]*a,m[1]*b,0],[n[0]*a,n[1]*b,0],[n[0]*a,n[1]*b,z0],[m[0]*a,m[1]*b,z0]])}
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
 const sm=(P_,id,key,x,y)=>{const w=7.4,g=new T.Group;P_(rb(9.4,9.4,.35,1.9,BODY2,.12),x,y);P_(rb(8.4,8.4,.1,1.5,HOLE),x,y,.35);const cap=rb(w,w,1.9,1.5,k.mat('#a6a9aa',{roughness:.35,metalness:0}),.5);g.add(cap);const fc=face(w-1.1,w-1.1,1);put(g,fc,0,0,1.93);P_(g,x,y,.45);k.part(id,g,{press:1});on.push((L,S)=>{const c=col(lit(L[key],S));fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.35)})};
 const big=(id,key,x,y,W,H,fw,fh)=>{const g=new T.Group;fp(rb(fw,fh,.7,.5,BODY2,.15),x,y);fp(rb(W+.8,H+.8,.1,.8,HOLE),x,y,.7);const m=new T.MeshPhysicalMaterial({map:cryst,roughness:.12,metalness:0,clearcoat:.5,envMapIntensity:.6,emissiveMap:cryst,emissive:new T.Color(0,0,0)}),c=new T.Mesh(frus(W-3.8,H-3.8,W,H,3.4,5.4),m);c.castShadow=true;g.add(c);fp(g,x,y,.7);k.part(id,g,{press:1});
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==VR400.C.off||v==VR400.C.dark;c.material.color.copy(q).multiplyScalar(o?.13:.4);c.material.emissive.copy(q).multiplyScalar(o?.0:.5)})};
 for(let i=0;i<8;i++)big('scene','s'+(i+1),226+22*(i%4),i<4?200.7:232.5,17.2,17.2,19.6,19.5);big('dsk','dsk',410,200.7,17.2,17.2,19.6,19.5);big('cut','cut',388,232.5,17.2,17.2,19.6,19.5);big('auto','auto',410,232.5,17.2,17.2,19.6,19.5);
 [['follow','follow',144,175.8],['logo','logo',388,175.8],['fade','fade',410,175.8],['mix','mix',317,200.7],['wipe','wipe',337,200.7],['bank','bank',317,232.5],['autot','autot',337,232.5]].forEach(a=>sm(fp,...a));
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.5,h+.5,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.1);fp(g,x,y,.1);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 for(let i=0;i<4;i++)led('micled','sg'+(i+1),24+22*i,166.9);for(let i=0;i<3;i++){led('srcled','i5'+i,114,207.6+5*i);led('srcled','i6'+i,138,207.6+5*i)}led('insig','sg5',114,232.5);led('insig','sg6',138,232.5);led('outsig','sgu',163,201.2);led('outsig','sga',163,232.5);
 for(const x of [162.5,175.5]){const g=new T.Group;g.add(rb(4,29.8*fc,.08,.2,k.mat('#26282a',{roughness:.5})));for(let i=0;i<5;i++){const o=flat(new T.BoxGeometry(u(2.2),u(3.9),u(.1)),ink('#444'));put(g,o,0,(177.3-Yp(636.5+20.2*i))*fc,.1);on.push((L,S)=>o.material.color.copy(col(L['m'+i])))}fp(g,x,177.3,.06);k.part('meter',g)}
 const knob=(P_,id,x,y,h,mark,R=6.9)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);P_(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(4.6)),w);put(g,t,0,2.4,h+.03);const pts=[[6.24,1.4],[5.79,h*.5],[5.34,h-1.2],[5.04,h-.33],[4.5,h+.02]];for(let i=0;i<4;i++){const [a,z]=pts[i],[c,e]=pts[i+1],o=flat(new T.PlaneGeometry(u(.8),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(g,o,0,(a+c)/2+.03,(z+e)/2)}}
  P_(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 for(const [id,x,y] of [['phones',120.4,175.6],['in5',120.4,244.2],['in6',144.4,244.2],['usbk',169.4,212.4],['auxk',169.4,244.2],['time',357.4,200.5]])knob(fp,id,x,y,15.2,1,6.6);

 /* ---------- faders ---------- */
 const cap=(red)=>{const g=new T.Group,W=10.8,D=22.4,m=red?dk('#38040b',.5,.1):dk('#080809',.6,.1);
  /* seen from the side: high at both ends, a dip with a white line in the middle */
  const pts=[[-11,1.6],[-11,7.2],[-9.6,10.2],[-7.6,10.8],[-4,9.4],[-1.2,8.5],[1.2,8.5],[4,9.4],[7.6,10.8],[9.6,10.2],[11,7.2],[11,1.6]],sh=new T.Shape(pts.map(([a,b])=>new T.Vector2(u(a),u(b)))),b=k.ext(sh,u(W),m,u(.7));b.rotation.set(Math.PI/2,Math.PI/2,0);const w=new T.Group;w.add(b);b.position.x=u(-W/2);g.add(w);
  put(g,flat(new T.BoxGeometry(u(W+.15),u(1),u(.25)),ink('#f4f4f4')),0,0,8.55);for(const q of [-1,1])put(g,flat(new T.BoxGeometry(u(.15),u(1),u(5)),ink('#f4f4f4')),q*(W/2+.03),0,6);put(g,rb(4,3,4,.4,HOLE),0,0,-1.5);return g};
 for(let i=0;i<5;i++){const x=i<4?30+22*i:193;fp(rb(4,72.6*fc,.14,.2,HOLE),x,212.6,.02);const g=cap(i==4);fp(g,x,212,.2);on.push((L,S)=>{const f=S.fd?S.fd[i]:0,z=.764;g.position.y=u((212.2-(f>z?199.3-(f-z)/(1-z)*16.9:242.7-f/z*43.4))*fc)});k.part(i<4?'micf':'mainf',g,{at:[0,0,u(10)]})}

 /* ---------- sloping panel ---------- */
 const sa=Math.atan2(67.2,107.5),sc=1/Math.cos(sa),sg=TIL(92.65,103.2,sa),sf=k.face(sg,'top'),sp=(o,x,y,z=0)=>put(sf,o,x-MX,(92.65-y)*sc,z);
 [[98,0],[279,1]].forEach(([x,i])=>{const g=new T.Group;g.add(rb(165.9,83.6*sc,.5,1.4,GLOSS,.35));put(g,rb(159.6,77.2*sc,.12,.6,HOLE),0,(92.1-89.9)*sc,.5);put(g,k.screen(u(148.4),u(89),1200,(q,w,h,S)=>VR400.draw(q,w,h,S,i)),0,(92.1-89.9)*sc,.66);sp(g,x,92.1,.02);k.part(i?'lcdr':'lcdl',g)});
 const Xs=p=>15+(p-62)/3.69,Ys=p=>50.3+(p-180)/4.03;sp(rb((1549-1404)/3.69,65/4.03*sc,.06,.3,GLOSS,.01),Xs(1476.5),Ys(495.5));
 sheet(sf,424,100*sc,.14,g=>{g.scale(1,sc);g.translate(-6,-42.65);const t=(s,x,y,h=1.95,o)=>tx(g,s,Xs(x),Ys(y),h/1.12,o);
  t('CTRL',1433,168);t('SIZE',1556,168);t('WINDOW',1405,188,1.95,{a:'right'});t('VIEW',1405,201,1.95,{a:'right'});g.lineWidth=.3;g.strokeRect(Xs(1409),Ys(184),2,1.8);g.beginPath();g.arc(Xs(1413),Ys(201),.55,0,7);g.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Xs(1413)+.9*Math.cos(a),Ys(201)+.9*Math.sin(a));g.lineTo(Xs(1413)+1.45*Math.cos(a),Ys(201)+1.45*Math.sin(a));g.stroke()}
  t('(PUSH) SELECT',1522,228);t('POSITIONER',1424,237);t('VALUE',1518,374);t('EXIT/ALT',1433,411);t('(PUSH) ENTER',1516,455);t('MONITOR',1477,469);t('HOME',1433,523);t('SETUP',1514,523);
  g.lineWidth=.32;g.beginPath();g.moveTo(Xs(1553),Ys(195));g.lineTo(Xs(1563),Ys(195));g.quadraticCurveTo(Xs(1566),Ys(195),Xs(1566),Ys(198));g.lineTo(Xs(1566),Ys(299));g.quadraticCurveTo(Xs(1566),Ys(302),Xs(1563),Ys(302));g.lineTo(Xs(1548),Ys(302));g.stroke()},0);
 [['ctrl','ctrl',388,54.3],['exit','exit',388,114.5],['home','home',388,130.6],['setup','setup',410,130.6]].forEach(a=>sm(sp,...a));
 knob(sp,'size',410,54.5,14.5,0,6.75);knob(sp,'value',410,109.4,16,0,8.45);
 /* the small joystick: a collar, a rubber boot and a mushroom cap */
 {const g=new T.Group,lath=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(a=>new T.Vector2(u(a[0]),u(a[1]))),64),m);o.rotation.x=Math.PI/2;return o};g.add(lath([[17.5,0],[17.5,1.2],[15.6,3.4],[12.7,4.6],[12.2,4.2],[11.2,2],[0,1.4]],RUB));g.add(lath([[11,1.6],[10.2,4.6],[7,7.4],[4,9.4],[3.6,13.2]],dk('#0c0c0d',.8,.06)));g.add(lath([[3.6,12],[7.6,12.6],[8.3,13.4],[8.3,14.6],[7.6,15.6],[4,15.2],[0,14.9]],RUB));for(let i=0;i<4;i++){const a=flat(new T.CircleGeometry(u(.65),3),ink('#5c5f60')),q=new T.Group;put(q,a,0,5.6,15.5);a.rotation.z=Math.PI/2;q.rotation.z=i*Math.PI/2;g.add(q)}sp(g,399,80.7,.02);k.part('posi',g,{at:[0,0,u(15)]})}

 /* ---------- rear, lower wall ---------- */
 const rf=k.face(root,'right',0,0,u(14-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z),RX=p=>436-(p-10)/3.807,RH=p=>(540-p)/3.86;
 sheet(rf,430,82,.12,g=>{g.translate(215,82.5);const A=p=>218-RX(p),y=p=>-RH(p),t=(s,x,q,h=2,o)=>tx(g,s,A(x),y(q),h,o),D={c:'#1b1c1e'};g.fillStyle=g.strokeStyle='#c9cbcb';g.lineWidth=.3;
  const box=(a,b,q,H,f)=>{const h=H/3.86;f?g.fillRect(A(a),y(q)-h/2,A(b)-A(a),h):g.strokeRect(A(a),y(q)-h/2,A(b)-A(a),h)};
  t('RS-232',123,356);t('TALLY',268,356);t('PHONES',369,356);box(443,693,268,12);t('AUDIO OUT',585,268,2.1);box(702,1380,268,12,1);t('AUDIO IN',892,268,2.1,D);
  [['R',488],['MAIN',535],['L',583],['AUX',667],['LINE 2',728],['LINE 1',789],['MIC 6',858],['MIC 5',926],['MIC 4',1018],['MIC 3',1125],['MIC 2',1231],['MIC 1',1338]].forEach(([n,x])=>t(n,x,381));for(const x of [638,759]){t('L',x,293,1.9);t('R',x,346,1.9)}
  t('ON',1424,381);t('POWER',1472,381);t('AC IN',1471,417);box(219,296,400,12);t('4K STREAMING',257,400,1.85,{w:18.4});t('USB3.2',257,446);t('GEN2',257,457);box(138,214,446,12);t('HDMI HD OUT',176,446,1.85,{w:18});t('USB HOST 2',339,446);t('LAN',427,446);t('USB HOST 1',183,523);
  box(262,425,523,13);t('HDMI 4K OUT',343,523);box(535,1234,523,13,1);t('HDMI 4K IN',884,523,2.1,D);const num=(n,x,o)=>{const w=n.length>1?22:13;g.beginPath();g.roundRect(A(x-w/2),y(477)-1.6,w/3.807,3.2,.4);o?g.stroke():g.fill();t(n,x,477,1.85,o?{}:D)};num('2',310.5,1);num('1',417.5,1);[['4-4',588],['4-3',695],['4-2',802],['4-1',908],['3',1011],['2',1118],['1',1225]].forEach(([n,x])=>num(n,x));
  for(const x of [607,714,821])ln(g,A(x-10),A(x+34),y(496.5),.3);{const x=A(1588),q=y(511);g.beginPath();g.moveTo(x,q);g.lineTo(x,q+2);g.moveTo(x-2,q+2);g.lineTo(x+2,q+2);for(const d of [-1.6,0,1.6]){g.moveTo(x+d+.4,q+2);g.lineTo(x+d-.5,q+3.4)}g.stroke()}},41.5);
 for(const [i,x] of [122,150,178,206,234,262,290,334,362].entries()){const g=new T.Group;put(g,P.hdmi(),0,0,-.25);rp(g,x,11,.1);k.part(i<3?'hin':i<7?'hin4':'hout',g)}
 {const g=new T.Group;put(g,P.hdmi(),0,0,-.25);rp(g,392,32.4,.1);k.part('hdout',g)}
 const usb=()=>{const g=new T.Group;g.add(rb(14.9,6.8,.1,.6,HOLE));g.add(P.fr(14.5,6.4,1,.4,.5,CHR));put(g,rb(11.1,2,.8,.2,dk('#0b0b0c',.4,.3)),0,1,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.05,.1);for(const x of [-3.4,3.4])put(g,bx(2.2,.5,.9,NI),x,-2.6,.1);return g};{let g=usb();rp(g,390,11.7,.1);k.part('usb1',g);g=usb();rp(g,349,33.1,.1);k.part('usb2',g)}
 {const g=P.rj45(false),n=g.children.length,c=k.mat('#7e847f',{roughness:.45});g.children[n-1].traverse(o=>o.isMesh&&(o.material=c));g.children[n-2].traverse(o=>o.isMesh&&(o.material=c));const w=new T.Group;w.add(g);rp(w,326,35.2);k.part('lan',w);for(const q of [-9.8,9.8])rp(cy(.8,.1,HOLE),326+q,30)}
 {const g=new T.Group;g.add(rb(13.9,7.5,.12,.8,GLOSS));put(g,P.usbc(),0,0,.08);rp(g,370.5,30.5);k.part('usbc',g)}
 for(let i=0;i<4;i++){const g=new T.Group;g.add(rg(12,9.9,2.4,BODY2));put(g,rg(11,10,.6,k.mat('#26282a',{roughness:.4})),0,0,2.4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.9,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}
  const L=k.mat('#b4b7b9',{metalness:.75,roughness:.38});put(g,pl([[-3,9],[3,9],[3.2,11],[5.1,12.4],[5.1,15.2],[4,16.6],[-4,16.6],[-5.1,15.2],[-5.1,12.4],[-3.2,11]],2.2,L,.35),0,0,.8);put(g,P.text('PUSH',2.1,{color:'#6b7074'}),0,14.1,3.05);rp(g,87+28*i,59.6);k.part('mic14',g);rp(black(3),77+28*i,71.1);rp(black(3),97+28*i,48.1)}
 for(const [x,id] of [[195,'mic56'],[213,'mic56'],[341,'phout']]){const g=new T.Group;g.add(rg(7.4,4.6,.6,CHR));put(g,cy(6.8,2.2,CHR,{seg:6}),0,0,.6);put(g,rg(5.6,4.4,.2,NI),0,0,2.8);for(let i=0;i<7;i++)put(g,rg(4.9,3.4,.6,i%2?NI:CHR),0,0,2.8+i*.8);put(g,cy(3.35,.2,HOLE),0,0,2.9);rp(g,x,x>300?57.7:51.1);k.part(id,g)}
 for(const [x,id] of [[231,'line'],[247,'line'],[263,'auxo']])for(const [h,c] of [[65.1,'#d9d9d2'],[51.1,'#b5231d']]){const g=new T.Group;g.add(cy(5.5,.5,GLOSS));put(g,rg(4.2,3.45,6.3,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,5.4,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,4.8,NI),0,0,.6);rp(g,x,h);k.part(id,g)}for(const x of [223.5,239,255])rp(black(2.6),x,58);
 for(const x of [285,310]){const g=P.xlr('m3');rp(g,x,57.2);k.part('maino',g);rp(black(3),x-9.9,47);rp(black(3),x+9.9,67.1)}
 const ds=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 const dsub=(w,n1,n2,male,px)=>{const g=new T.Group,W=k.mat('#b9bbbd',{metalness:.85,roughness:.32});g.add(P.holed(P.shape(ds(w,11.6,2,2.4)),[ds(w-2.4,9.2,1.8,1.8).reverse()],5,W,.35));g.add(pl(ds(w-2.2,9.4,1.8,1.8),male?.6:3.9,k.mat('#101112',{roughness:.6})));
  for(const [n,y] of [[n1,1.4],[n2,-1.4]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.77;if(male)put(g,cy(.5,3.2,k.mat('#d8dadb',{metalness:.8,roughness:.3}),{seg:12}),x,y,.6);else put(g,cy(.75,.08,HOLE,{seg:14}),x,y,3.9)}
  for(const a of [-1,1]){put(g,cy(3.1,4.6,NI,{seg:6}),a*px,0,0);put(g,cy(1.5,.1,HOLE),a*px,0,4.6)}return g};
 {const g=dsub(20.4,5,4,1,12.6),h=dsub(20.4,5,4,0,12.6);rp(g,405.4,57.5);rp(h,367.4,57.5);k.part('rs232',g);k.part('tally',h)}
 {const g=new T.Group;g.add(rb(32,23,1.2,1,GLOSS,.3));const pts=[[-10.5,-7.5],[10.5,-7.5],[10.5,3],[6.5,7.5],[-6.5,7.5],[-10.5,3]];put(g,pl(pts,.4,HOLE),0,0,1.2);for(const [x,y] of [[-6.8,-1.3],[0,1.4],[6.8,-1.3]])put(g,bx(1.8,4.2,.6,NI),x,y,1.5);rp(g,52,18);k.part('ac',g)}
 {const g=new T.Group;g.add(rb(35,27,1,.6,GLOSS,.3));put(g,bx(35,1.8,2.6,GLOSS),0,12.6,0);put(g,bx(35,1.8,2.6,GLOSS),0,-12.6,0);put(g,rb(22.1,17.5,3.4,.5,RUB,.4),1.4,0,.9);rp(g,52,59.6);k.part('power',g)}
 {const g=new T.Group,w=k.mat('#c9ccce',{metalness:.35,roughness:.35});put(g,rb(15,9.5,2.4,.6,w,.3),-2.5,0,0);const loop=k.mesh(new T.TorusGeometry(u(3.6),u(1.1),10,30),w);loop.scale.z=4;loop.rotation.y=0;put(g,loop,7,0,3.6);put(g,cy(5,2,NI),-7.2,0,2.4);put(g,bx(.9,6,.1,HOLE),-7.2,0,4.4);rp(g,27,37.6);k.part('holder',g)}
 {const g=new T.Group;g.add(rg(4.4,2.4,.3,CHR));put(g,cy(3.2,1.4,CHR,{top:2.6}),0,0,.3);put(g,bx(3.4,.8,.1,HOLE),0,0,1.7);put(g,bx(.8,3.4,.1,HOLE),0,0,1.7);rp(g,RX(1588),RH(495),.1);k.part('gnd',g)}
 for(const [x,y] of [[174,384],[106,411],[416,327],[461,484],[289,465],[397,465],[339,392],[38,328],[28,264],[183,475],[563,465],[670,465],[778,465],[883,465],[991,465],[1098,465],[1205,465],[670,425],[883,425],[1098,425],[1358,425],[1590,297]])rp(black(3),RX(x),RH(y));
 /* ---------- rear, hood that leans back ---------- */
 {const a=Math.atan2(12.9,35.2),hg=k.group(root,0,u(101.1),u(7.55-MY));hg.rotation.x=-a;const hf=k.face(hg,'right'),v=new T.Group;for(let i=0;i<19;i++)for(const x of [15.5,330.5])slot(v,MX-(x+5*i),0,2,9.5/Math.cos(a));put(hf,v,0,0,0);k.part('fans',v);for(const [x,h] of [[30,14],[447,14],[840,14],[1233,14],[1650,14],[36,-13],[437,-13],[840,-13],[1241,-13],[1643,-13]])put(hf,black(3),MX-RX(x),h,0)}
 P.backlight(root);P.finish(root);
}
