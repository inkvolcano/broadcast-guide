/* Roland P-20HD in 3D. All numbers are millimetres. Scale: 1/30 unit per mm, so 264.4 x 207.8 mm, 87 mm high with feet and knobs.
   Positions were measured in the scale drawing on page 82 of the Reference Manual; labels, finish and what the drawing leaves out from Roland's product photos.
   X = from the left edge (0 to 264.4), Y = from the rear edge towards you (0 to 207.8), H = height above the bottom plate. */
function buildP20(k){
 const s=1/30,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-1,0);let cur={};
 const MX=132.2,MY=103.9;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191a',.78,.1),BODY2=dk('#0f0f10',.6,.13),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI,SCR=dk('#1c1c1d',.35,.3);
 const on=[];k.screens.push(S=>{cur=S;if(!S.cells)S=P20.start();const L=P20.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c||P20.C.off;
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};
 /* ---------- case: outline seen from the side ---------- */
 prof([[190.7,0],[190.7,3],[195,24],[205,23.5],[207.4,39.8],[14.9,70],[0,62.5],[-.3,61.7],[1,59],[1,0]],0,264.4,BODY,.35);
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 const black=r=>{const g=new T.Group;g.add(cy(r,.5,SCR));put(g,cy(r,1.2,SCR,{top:r*.55}),0,0,.5);put(g,bx(r*1.05,.7,.1,HOLE),0,0,1.68);put(g,bx(.7,r*1.05,.1,HOLE),0,0,1.68);return g};
 /* both sides: air slots, screws and open holes */
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),X=y=>r?MY-y:y-MY,v=new T.Group;for(let i=0;i<15;i++)for(const h of [33.3,15.3])slot(v,X(35+4.5*i),h,2.5,15);put(f,v,0,0,0);k.part('vents',v);
  for(const [y,h] of [[28,60.3],[109.1,47.8],[190.1,35.4]])put(f,black(3.2),X(y),h,.02);for(const [y,h] of [[20.9,53.4],[107.4,40],[183,28.4]])put(f,cy(2,.1,HOLE),X(y),h,0)}
 const bf=k.face(root,'bottom',0,0,0);for(const x of [20.1,244.1])for(const y of [19,173]){const g=new T.Group;g.add(cy(11,4.4,RUB,{top:10.4}));put(g,cy(8.5,2.9,RUB),0,0,4.4);put(bf,g,x-MX,y-MY,0)}

 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);
 const TIL=(y,h,a)=>{const g=k.group(root,0,u(h),u(y-MY));g.rotation.x=a;return g};
 /* ---------- top panel ---------- */
 const fa=Math.atan2(30.2,192.5),fc=1/Math.cos(fa),YC=111.15,fg=TIL(YC,54.95,fa),ff=k.face(fg,'top'),fp=(o,x,y,z=0)=>put(ff,o,x-MX,(YC-y)*fc,z);
 const Xp=p=>29.1+(p-147)/5.026,Yp=p=>39.6+(p-195)*.1958;
 sheet(ff,256,190*fc,.1,g=>{g.scale(1,fc);g.translate(-4.2,-16.15);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,Xp(x),Yp(y),h,o),L=(a,b,y,w=.4)=>ln(g,Xp(a),Xp(b),Yp(y),w),dot=(x,y)=>{g.beginPath();g.arc(Xp(x),Yp(y),.5,0,7);g.fill()},OR='#ee8a2a';
  t('INPUT',242,147,2.3);L(119,365,157.5);t('AUDIO OUT',433.5,147,2.3,{c:OR,w:18});g.save();g.fillStyle=OR;L(388,479,157.5);g.restore();
  t('REC',147,236);t('(+EXIT) STOP',147,251,2.05,{w:16});['LIVE IN 1','LIVE IN 2','PinP','SPLIT'].forEach((n,i)=>t(n,235,179+21.5*i,1.9,{a:'left'}));t('SELECT',338,236);for(const [x,y] of [[413,236],[454,236],[472.5,190]])dot(x,y);
  [['STILL',147],['AUDIO',242],['CLIP LIST',338],['PALETTE',433.5]].forEach(([n,x])=>t(n,x,342));
  g.save();g.strokeStyle='#dfe1e0';g.lineWidth=.42;for(const [x,d] of [[337,1],[434,-1]]){g.beginPath();g.moveTo(Xp(x+6*d),Yp(629));g.lineTo(Xp(x-6*d),Yp(635.5));g.lineTo(Xp(x+6*d),Yp(642));g.stroke()}g.restore();
  L(248,266,675,.35);L(248,266,902,.35);t('SPEED',194,992);t('SPEED RANGE',338,804);t('OUTPUT',386,867,2.3);L(314,457,878);t('LIVE IN',338,952);t('REPLAY',433.5,952);
  t('MARKER',638,505,2.3);L(566,709,516);t('AUTO PLAY',638,867,2.3);L(566,709,878);for(const [n,x,y] of [['LIVE IN',590,590],['DELETE',685,590],['IN',590,695.5],['OUT',685,695.5],['BOOKMARK',590,801],['MAKE CLIP',685,801],['CLIP',590,952],['PLAYLIST',685,952],['JOG',808,695.5],['SHUTTLE',810,801],['MENU',1173,232],['EXIT',1173,338],['VALUE',1173,454],['(PUSH) ENTER',1173,470]])t(n,x,y);
  t('VIDEO INSTANT REPLAYER',1159,112,2.9,{a:'right',w:53});t('P-20HD',1169,108,4.4,{a:'left',w:22})
 },(YC-111.15)*fc);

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
 /* solid grey cap (REC, SELECT, the pad section, < >, SPEED RANGE) and the large pads */
 const sm=(id,key,x,y,w=8,f=10.9,r=1.3)=>{const g=new T.Group;fp(rb(f,f*fc,.35,2,BODY2,.12),x,y);fp(rb(w+.9,w+.9,.08,r+.3,HOLE),x,y,.36);const cap=k.ext(P.shape(P.rr(w,w,r)),u(2.4),k.mat('#a6a9aa',{roughness:.45,metalness:0}),u(.45));g.add(cap);const fc_=face(w-1,w-1,r-.2);if(w<9)fc_.material.map=null;put(g,fc_,0,0,2.43);fp(g,x,y,.4);k.part(id,g,{press:1});on.push((L,S)=>{const v=lit(L[key],S),c=v==P20.C.off?col(w>9?'#d4d6d7':'#a9abac'):col(v);fc_.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(v==P20.C.off?.6:.4)})};
 /* key with a clear crystal cap: black frame, clear cap with sloping facets, lit field below it */
 const big=(id,key,x,y,W,H,fw,fh,sign)=>{const g=new T.Group;fp(rb(fw,fh,.5,1.6,BODY2,.12),x,y);fp(rb(W+.9,H+.9,.08,1,HOLE),x,y,.52);const e=Math.min(3.4,W*.3),m=new T.MeshPhysicalMaterial({map:cryst,roughness:.12,metalness:0,clearcoat:.5,envMapIntensity:.6,emissiveMap:cryst,emissive:new T.Color(0,0,0)}),c=new T.Mesh(frus(W-e,H-e,W,H,sign?2.6:2.2,sign?4.2:3.6),m);c.castShadow=true;g.add(c);
  if(sign){const q=new T.Shape,V=a=>a.forEach(([x,y],i)=>i?q.lineTo(u(x),u(y)):q.moveTo(u(x),u(y))),bar=x=>put(g,flat(new T.PlaneGeometry(u(.55),u(2.4)),ink('#101213')),x,0,4.24),tri=(a,b)=>{V([[a,1.2],[b,0],[a,-1.2]]);put(g,flat(new T.ShapeGeometry(q),ink('#101213')),0,0,4.24)};if(sign=='prev'){bar(-1.9);tri(1.9,-1.3)}if(sign=='next'){bar(1.9);tri(-1.9,1.3)}if(sign=='play')tri(-1.5,1.6);if(sign=='pause')for(const x of [-.85,.85])put(g,flat(new T.PlaneGeometry(u(.95),u(2.5)),ink('#101213')),x,0,4.24)}
  fp(g,x,y,.5);k.part(id,g,{press:1});on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==P20.C.off||v==P20.C.dark;c.material.color.copy(q).multiplyScalar(o?.24:.4);c.material.emissive.copy(q).multiplyScalar(o?0:.5)})};
 sm('rec','rec',29.1,39.6);sm('sel','sel',67.1,39.6);[['still',29.1],['audio',48.1],['clip',67.1],['pal',86.1]].forEach(([n,x])=>sm('tabs','t:'+n,x,60.3));
 for(let i=0;i<8;i++)sm('pads','p'+i,[29.1,48.1,67.1,86.1][i%4],i>3?99.8:81.1,14.8,17.6,1.6);sm('pgs','pg:-1',67.1,117.6);sm('pgs','pg:1',86.1,117.6);sm('srange','sr',67.1,151.2);
 for(const [id,key,x,y] of [['menu','menu',233.1,39.6],['exit','exit',233.1,60.3],['mklive','ml',117.1,109.7],['mkdel','del',136.1,109.7],['inout','in',117.1,130.5],['inout','out',136.1,130.5],['bmk','bm',117.1,151.2],['mclip','mc',136.1,151.2],['js','jog',160.6,130.5],['js','shu',160.6,151.2],['outsel','oL',67.1,180.9],['outsel','oR',86.1,180.9],['autop','ac',117.1,180.9],['autop','al',136.1,180.9]])big(id,key,x,y,7.3,7.3,9.5,9.5);
 [['jumps','prev',164.1],['pp','pause',187.1],['pp','play',210.1],['jumps','next',233.1]].forEach(([id,key,x])=>big(id,key,x,109.7,14.1,9,16.7,11.4,key));
 for(let i=0;i<4;i++){const g=new T.Group;g.add(cy(1.4,.08,HOLE));const o=flat(new T.CircleGeometry(u(1.05),20),ink('#7d8082'));put(g,o,0,0,.22);fp(g,44.1,36.3+4.2*i,.02);k.part('inled',g);on.push((L,S)=>{const v=lit(L['in'+i],S);o.material.color.copy(col(v==P20.C.off||v==P20.C.dark?'#7d8082':v))})}

 /* ---------- display ---------- */
 {const g=new T.Group;g.add(rb(104,59.5*fc,.25,.8,GLOSS,.1));put(g,k.screen(u(95.8),u(53.9),1059,(q,w,h,S)=>P20.draw(q,w,h,S)),0,.1,.3);fp(g,165.1,59.7,.02);k.part('lcd',g)}

 /* ---------- knobs ---------- */
 const knob=(id,x,y,h,R,i)=>{const g=new T.Group,q=R/6.9,p=[[0,.8],[6*q,.8],[5.9*q,2],[5.6*q,h*.5],[5.2*q,h-1.2],[4.9*q,h-.35],[4.3*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);fp(rg(R,R-1.1,.7,i==null?dk('#1d1e20',.22,.5):RUB),x,y,.02);
  if(i!=null){const w=ink('#e6e8e7'),m=new T.Group,t=flat(new T.PlaneGeometry(u(.9),u(4.6)),w);put(m,t,0,2.2,h+.03);const pts=[[6,2],[5.72,h*.5],[5.32,h-1.2],[5.02,h-.3],[4.3,h+.03]];for(let j=0;j<4;j++){const [a,z]=pts[j],[c,e]=pts[j+1],o=flat(new T.PlaneGeometry(u(.9),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(m,o,0,(a+c)/2+.06,(z+e)/2)}g.add(m);
   /* printed: two dots at the ends and one near the top right */
   on.push((L,S)=>{const f=S.ao||0;m.rotation.z=2.55-f*5.1})}
  fp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]})};
 knob('ao',86.1,40.5,12.4,6.9,0);knob('value',233.1,80.9,12,6.9);
 /* JOG/SHUTTLE dial: bronze ring at the foot, black body with a raised rim and a sunken top */
 {const g=new T.Group,la=(p,m)=>{const b=k.mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(u(a[0]),u(a[1]))),96),m);b.rotation.x=Math.PI/2;return b},BR=k.mat('#96683a',{roughness:.42,metalness:.35});fp(cy(26.5,.9,HOLE),206.9,167);g.add(la([[0,.7],[27.6,.7],[28,1.1],[28,5.6],[27.7,6],[26,6]],BR));g.add(la([[26,6],[27.3,6],[27.3,6.6],[26.9,9.5],[25.9,14],[24.8,18],[23.9,19.9],[23,20.5],[22,20.5],[21.1,20.1],[20.4,19.5],[19.6,19.2],[18.8,19.3],[18.6,19.5],[0,19.5]],dk('#0f0f10',.5,.16)));fp(g,206.9,167,.05);k.part('dial',g,{turn:1,at:[0,0,u(20)]});on.push((L,S)=>g.rotation.z=-(S.dl||0))}

 /* ---------- SPEED lever ---------- */
 {fp(rb(19.4,74.2*fc,.45,.6,BODY2,.12),38.6,156);fp(rb(5.2,53.4*fc,.1,.3,HOLE),38.6,156.3,.46);const g=new T.Group,ALU=k.mat('#c9cccd',{roughness:.3,metalness:.85}),half=d=>{const b=k.mesh(new T.LatheGeometry([[0,2],[5.9,2],[6.2,2.2],[6,8],[5.6,14.4],[5.3,15],[4.6,15.1],[4.4,14.7],[0,14.7]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),56),ALU);b.rotation.z=-d*Math.PI/2;b.position.z=u(11);g.add(b)};half(1);half(-1);
  const c=k.mesh(new T.CylinderGeometry(u(5.9),u(5.9),u(4.2),48),dk('#0a0a0b',.25,.3));c.rotation.z=Math.PI/2;c.position.z=u(11);g.add(c);put(g,rb(3.6,3.6,8,.5,BODY2),0,0,-1);const w=flat(new T.BoxGeometry(u(1.1),u(.35),u(.35)),ink('#e6e8e7'));put(g,w,15.3,0,11);fp(g,38.6,156,.3);k.part('lever',g,{at:[0,0,u(17)]});on.push((L,S)=>{g.position.y=u((YC-(177.9-(S.lev??1)*44.4))*fc)})}

 /* ---------- hood at the back ---------- */
 {const a=Math.atan2(7.5,14.9),hf=k.face(TIL(7.45,66.25,-a),'top'),v=new T.Group;for(const x of [22.1,37.1,52.1,67.1,82.1,182.1,197.1,212.1,227.1,242.1])slot(v,x-MX,2.75/Math.cos(a),10,1.9/Math.cos(a));put(hf,v,0,0,0);k.part('vents',v)}

 /* ---------- front ---------- */
 {const lip=k.face(TIL(206.2,31.65,Math.atan2(2.4,16.3)),'left'),pX=p=>p/6.354;
  sheet(lip,256,15.4,.1,g=>{g.translate(-4.2,0);const y=6.9,t=(s,x,o)=>tx(g,s,pX(x),y,1.95,o);t('PHONES',257.5);ln(g,pX(302),pX(358),y,.3);g.beginPath();g.moveTo(pX(365),y+.9);g.lineTo(pX(403),y+.9);g.lineTo(pX(403),y-.9);g.fill();t('SD CARD',903);
   g.lineWidth=.4;const x=pX(847);g.beginPath();g.moveTo(x-1.2,y-1.6);g.lineTo(x+.5,y-1.6);g.lineTo(x+1.2,y-.9);g.lineTo(x+1.2,y+1.6);g.lineTo(x-1.2,y+1.6);g.closePath();g.stroke()});
  const lo=k.face(TIL(192.85,13.5,Math.atan2(4.3,21)),'left'),lp=(o,x,h,z=0)=>put(lo,o,x-MX,h-13.5,z);
  {const g=new T.Group;g.add(rg(5.9,4.9,.8,RUB));put(g,rg(4.7,3.5,1.3,CHR),0,0,.1);put(g,cy(3.5,.1,HOLE),0,0,.1);lp(g,41.5,12.8,.02);k.part('phones',g)}
  {const g=new T.Group;g.add(rg(4,3.5,.5,RUB));g.add(cy(3.3,4.5,RUB,{top:3}));put(g,bx(.5,2.2,.1,HOLE),0,1.5,4.5);lp(g,61.2,12.6,.02);k.part('phk',g,{turn:1})}
  {const g=new T.Group;g.add(rb(25.6,4.1,.4,.3,GLOSS,.1));put(g,rb(24.3,2.4,.1,.2,HOLE),0,.2,.42);put(g,bx(23,.4,.1,BODY2),0,.8,.5);lp(g,141.1,10.9,.02);k.part('sd',g)}}

 /* ---------- rear. a() and b() turn places in two close-up photos of Roland into millimetres from the middle, seen from behind ---------- */
 const rf=k.face(root,'right',0,0,u(1-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z);
 sheet(rf,258,57.4,.12,g=>{g.translate(129,57.6);const a=p=>MX-199.1+(p-829)/12.65,b=p=>MX-69.1+(p-819)/12.68,y=q=>-(37.8-(q-268)/12.58),D={c:'#1b1c1e'},t=(A,s,p,q,h=1.95,o)=>tx(g,s,A(p),y(q),h,o);g.fillStyle=g.strokeStyle='#cbccd0';g.lineWidth=.3;
  const box=(x0,x1,q,q2,f)=>f?g.fillRect(x0,y(q),x1-x0,y(q2)-y(q)):g.strokeRect(x0,y(q),x1-x0,y(q2)-y(q));
  t(a,'CAN ICES-3(B)/NMB-3(B)',425,152,1.9,{w:29.6});t(a,'CTL/EXP',1210,97);ln(g,a(1016),a(1403),y(119),.3);t(a,'2',1082,166);t(a,'1',1337,166);t(a,'DC IN',615,402);t(a,'12-17V',591,439);for(const d of [-3.5,3.5])ln(g,a(656),a(692),y(439+d),.22);t(a,'POWER',829,430);t(a,'(PSB-7U)',615,691);t(a,'USB 3.0',1070,534);t(a,'HOST',1070,692);t(a,'LAN',1350,430);t(a,'CONTROL',1350,692);
  {const Y=y(484);g.lineWidth=.25;for(const x of [562,668]){g.beginPath();g.moveTo(a(x-18),Y);g.lineTo(a(x),Y-1.4);g.lineTo(a(x+18),Y);g.lineTo(a(x),Y+1.4);g.closePath();g.stroke();ln(g,a(x-8),a(x+8),Y,.25)}ln(g,a(668)-.12,a(668)+.12,Y,1.2);ln(g,a(580),a(650),Y,.25);g.beginPath();g.arc(a(615),Y,.9,0,7);g.fill();g.lineWidth=.3}
  {const x=a(259);g.beginPath();g.moveTo(x,y(645));g.lineTo(x,y(680));g.moveTo(x-1.9,y(680));g.lineTo(x+1.9,y(680));for(const d of [-1.6,0,1.6]){g.moveTo(x+d+.4,y(680));g.lineTo(x+d-.5,y(697))}g.stroke()}
  box(a(1540),b(362),73,119);t(b,'AUDIO OUT',122,97);box(b(439),b(922),72,121,1);t(b,'AUDIO IN',680,97,1.95,D);box(a(1540),b(362),400,446);t(b,'OUTPUT',122,423);box(b(439),b(922),398,446,1);t(b,'INPUT',680,423,1.95,D);
  for(const o of [-558,0])for(const [n,x] of [['R',592],['L',770]])t(b,n,x+o,166);for(const o of [-558,0])g.fillRect(b(655+o),y(268)-1,b(705+o)-b(655+o),2);
  t(b,'MAIN',58,536);t(b,'PREVIEW',363,536);t(b,'MENU',261,692);for(const [n,x] of [['2',606],['1',885]]){box(b(x-22),b(x+22),515,555,1);t(b,n,x,535,2,D)}t(b,'SCALER',540,692);t(b,'SCALER',819,692);
  t(b,'Patent: roland.cm/patents',1303,64,1.7,{w:27.8});ln(g,b(1230),b(1479),y(86),.18);t(b,'RS-232',1232,166);t(b,'MODEL : P-20HD',1046,457,1.8,{a:'left',w:20});t(b,'MADE IN JAPAN',1046,492,1.8,{a:'left',w:19.4});t(b,'SER. NO.',1046,555,1.8,{a:'left'})
 },28.9);
 for(const [id,x] of [['hin',69.1],['hin',91.1],['hpvw',113.1],['hmain',135.1]]){const g=new T.Group;put(g,P.hdmi(),0,0,-.25);rp(g,x,10.8,.1);k.part(id,g)}
 {const w=new T.Group;w.add(P.rj45(false));rp(w,158.1,14.5);k.part('lan',w)}
 const usb=c=>{const g=new T.Group;g.add(rb(14.9,6.8,.1,.6,HOLE));g.add(P.fr(14.5,6.4,1,.4,.5,CHR));put(g,rb(11.8,2.3,.8,.2,k.mat(c,{roughness:.4}),0),0,1,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.25,.1);for(const x of [-3.4,3.4])put(g,bx(2.2,.5,.9,NI),x,-2.6,.1);return g}; {const g=usb('#123f9e');rp(g,180.1,11.3,.1);k.part('usb',g)}
 for(const x of [159.1,179.1]){const g=new T.Group;g.add(rg(5.7,4.6,1.2,RUB));put(g,rg(4.6,3.5,1.6,CHR),0,0,.1);put(g,cy(3.5,.1,HOLE),0,0,.1);rp(g,x,37.8,.02);k.part('ctl',g)}
 for(const [id,xs] of [['ain',[73.1,87.1]],['aout',[117.1,131.1]]])xs.forEach((x,i)=>{const c=i?'#a5160f':'#a9a9a4',g=new T.Group;g.add(cy(5.7,.5,GLOSS));put(g,rg(5.4,4.4,1.1,CHR),0,0,.4);put(g,rg(4.2,3.45,8,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,7,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,6.4,NI),0,0,.6);rp(g,x,37.8);k.part(id,g)});
 /* RS-232: nine pins in a metal shell, wide side up */
 {const g=new T.Group,tr=(w,h,d,r)=>{const a=w/2,b=a-d,c=h/2,p=[[-a,c],[a,c],[b,-c],[-b,-c]],q=new T.Shape,at=(m,n,t)=>{const L=Math.hypot(n[0]-m[0],n[1]-m[1]);return [m[0]+(n[0]-m[0])*t/L,m[1]+(n[1]-m[1])*t/L]};p.forEach((v,i)=>{const s0=at(v,p[(i+3)%4],r),e=at(v,p[(i+1)%4],r);i?q.lineTo(u(s0[0]),u(s0[1])):q.moveTo(u(s0[0]),u(s0[1]));q.quadraticCurveTo(u(v[0]),u(v[1]),u(e[0]),u(e[1]))});return q},cut=(o,i)=>{const h=new T.Path(i.getPoints(8).reverse());o.holes.push(h);return o};
  g.add(rb(29,12.6,.1,1,GLOSS));g.add(k.ext(cut(tr(20.6,11.9,1.9,2),tr(18.6,9.9,1.7,1.6)),u(.8),NI,u(.1)));g.add(k.ext(cut(tr(17.7,9.2,1.6,1.7),tr(16.7,8.2,1.5,1.4)),u(5.5),CHR,u(.05)));put(g,k.ext(tr(16.6,8.1,1.5,1.4),u(.3),HOLE,0),0,0,.1);for(let i=0;i<9;i++){const x=i<5?(i-2)*2.77:(i-6.5)*2.77,h=i<5?1.42:-1.42;put(g,cy(.5,4,P.GOLD),x,h,.3)}for(const x of [-12.5,12.5]){put(g,rg(2.4,1.4,4,NI),x,0,0);put(g,cy(1.4,.1,HOLE),x,0,.1)}rp(g,37,37.6,.05);k.part('rs',g)}
 {const g=new T.Group;g.add(rb(8.8,13.7,1,.6,GLOSS,.2));put(g,rb(6.7,11.7,1.6,.6,RUB,.3),0,0,.8);rp(g,199.1,12.8);k.part('power',g)}
 {const g=new T.Group;g.add(rb(9.9,11.5,1,.5,GLOSS,.2));put(g,cy(3.5,.1,HOLE),0,.9,1);put(g,cy(1.1,1,CHR),.2,.9,1.05);put(g,cy(.55,.1,HOLE),.2,.9,2.05);rp(g,216.1,12.8);k.part('dc',g)}
 {const g=new T.Group;put(g,rb(3,5,.3,1.3,GLOSS),0,-6.6,0);const h=new T.Group;h.add(rb(24,9.6,3.2,.6,BODY2,.3));put(h,cy(3.5,.4,GLOSS),0,0,3.2);put(h,black(2.7),0,0,3.4);put(g,h,0,0,.8);rp(g,233.1,35.8,.02);k.part('hook',g)}
 {const g=new T.Group;g.add(rg(4,2,.3,CHR));put(g,cy(2.9,1.4,CHR,{top:2.4}),0,0,.3);put(g,bx(3,.7,.1,HOLE),0,0,1.7);put(g,bx(.7,3,.1,HOLE),0,0,1.7);rp(g,244.1,11.8,.1);k.part('gnd',g)}
 for(const [x,h,r] of [[195.1,35.8],[104.1,41.2],[145.1,41.2],[230.1,11.8],[69.1,19.7],[91.1,19.7],[113.1,19.7],[135.1,19.7],[80.1,44.8,3.1],[124.1,44.8,3.1],[4.6,41.7,3.1],[259.6,41.7,3.1],[12.1,54,3.1],[135.6,54,3.1],[252.1,54,3.1]])rp(black(r||2.6),x,h,.02);
 P.backlight(root);P.finish(root);
}
