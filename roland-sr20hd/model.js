/* Roland SR-20HD in 3D. All numbers are millimetres. Scale: 1/30 unit per mm, so 300 x 208 mm, 86 mm high with feet and knobs.
   Positions were measured in the scale drawing on page 76 of the Reference Manual; labels, finish and what the drawing leaves out from Roland's product photos.
   X = from the left edge (0 to 300), Y = from the rear edge towards you (0 to 208), H = height above the bottom plate. */
function buildSR20(k){
 const s=1/30,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-1,0);let cur={};
 const MX=150,MY=104;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191a',.78,.1),BODY2=dk('#0f0f10',.6,.13),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI,SCR=dk('#1c1c1d',.35,.3);
 const on=[];k.screens.push(S=>{cur=S;if(!S.sc)return;const L=SR20.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};
 /* ---------- case: outline seen from the side ---------- */
 prof([[191.2,0],[194.6,23.9],[204.8,22.4],[207.7,39.9],[15.5,69.4],[.3,61.6],[.3,58.6],[1.6,58],[1,56.6],[1,0]],0,300,BODY,.35);
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 const black=r=>{const g=new T.Group;g.add(cy(r,.5,SCR));put(g,cy(r,1.2,SCR,{top:r*.55}),0,0,.5);put(g,bx(r*1.05,.7,.1,HOLE),0,0,1.68);put(g,bx(.7,r*1.05,.1,HOLE),0,0,1.68);return g};
 /* both sides: air slots, screws and open holes */
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),X=y=>r?MY-y:y-MY,v=new T.Group;for(let i=0;i<15;i++)for(const h of [32.9,15])slot(v,X(35.9+4.48*i),h,2.5,15);put(f,v,0,0,0);k.part('vents',v);
  for(const [y,h] of [[28.9,59.9],[109.6,47.5],[190.3,35]])put(f,black(3.1),X(y),h,.02);for(const [y,h] of [[21.8,52.9],[107.9,39.4],[183.2,28]])put(f,cy(2.1,.1,HOLE),X(y),h,0)}
 const bf=k.face(root,'bottom',0,0,0);for(const x of [22.3,277])for(const y of [19.8,172.8]){const g=new T.Group;g.add(cy(11,4.6,RUB,{top:10.4}));put(g,cy(8.5,2.9,RUB),0,0,4.6);put(bf,g,x-MX,y-MY,0)}

 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);
 const TIL=(y,h,a)=>{const g=k.group(root,0,u(h),u(y-MY));g.rotation.x=a;return g};
 /* ---------- top panel ---------- */
 const fa=Math.atan2(29.5,192.2),fc=1/Math.cos(fa),YC=111.6,fg=TIL(YC,54.65,fa),ff=k.face(fg,'top'),fp=(o,x,y,z=0)=>put(ff,o,x-MX,(YC-y)*fc,z);
 const Xp=p=>25.2+(p-125)/4.982,Yp=p=>42.3+(p-218)/5.026;
 sheet(ff,290,190*fc,.1,g=>{g.scale(1,fc);g.translate(-5,-16.6);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,Xp(x),Yp(y),h,o),L=(a,b,y,w)=>ln(g,Xp(a),Xp(b),Yp(y),w),V=(x,a,b,w=.36)=>g.fillRect(Xp(x)-w/2,Yp(a),w,Yp(b)-Yp(a)),dot=(x,y,c)=>{g.save();if(c)g.fillStyle=c;g.beginPath();g.arc(Xp(x),Yp(y),.5,0,7);g.fill();g.restore()};
  const neg=(s,x0,x1,y,bg='#c3c5c5')=>{g.fillStyle=bg;g.fillRect(Xp(x0),Yp(y-8),Xp(x1)-Xp(x0),16/5.026);tx(g,s,(Xp(x0)+Xp(x1))/2,Yp(y),2.05,{c:'#17181a'});g.fillStyle='#dfe1e0'},ar=(pts,c,w)=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>p.length>2?g.arcTo(Xp(p[0]),Yp(p[1]),Xp(p[2]),Yp(p[3]),p[4]):i?g.lineTo(Xp(p[0]),Yp(p[1])):g.moveTo(Xp(p[0]),Yp(p[1])));g.stroke();g.restore()};
  ar([[70,145],[726,145,726,170,3.2],[726,992]],'#ee7a33',.45);
  t('AUDIO FUNCTION',70,161,2.25,{a:'left',w:27.4});ar([[211,166],[617,166,617,180,2],[617,276,600,276,2],[70,276]],'#dfe1e0',.36);[125,234,343,452,562].forEach((x,i)=>t(String(i+1),x,184));
  for(const [x,n] of [[639,'L'],[703.5,'R']]){ar([[x-7,178],[x+7,178],[x+7,192],[x-7,192],[x-7,178]],'#dfe1e0',.25);t(n,x,185,1.7)}[['OVER',223.5],['–6',251],['–20',278],['–30',305.5],['–50',333]].forEach(([s,y])=>t(s,671,y,1.8));
  for(const [x,n] of [[234,'LINE IN'],[343,'USB AUDIO'],[453,'PLAYER'],[562,'MAIN']]){dot(x-20,361);dot(x+20,361);dot(x+39,317,'#ee7a33');t(n,x,373)}neg('SETUP',99,152,373);V(507.5,281,385);L(70,719,392,.4);
  for(let i=0;i<6;i++){const x=125.5+109.2*i;t('SIG/PEAK',x,432,2.05,{w:13.6});neg('SETUP',x-26,x+26,524);t('MUTE',x,621);if(i<5)V(180.5+109.2*i,398,992);t(['1','2','3','4','HDMI IN 1','HDMI IN 2'][i],x,987,2.2);
   for(const [q,k] of [[102,2],[130,0],[157,1],[172,0],[184,0],[198,0],[209,2],[222,0],[235,0],[247,0],[263,1],[290,0],[317,1],[344,0],[370,1],[397,0],[424,1],[451,0],[478,1],[505,1],[526,1],[549,2]]){const y=126.26+q*.0995,X=Xp(x),a=k?7:7,b=k?2.2:4.4,w=k==2?.55:.28;ln(g,X-a,X-b,y,w);ln(g,X+b,X+a,y,w)}}
  t('DIRECT STREAMING AV MIXER',1286,127,2.9,{a:'right',w:61.2});t('SR-20HD',1295,124,4.4,{a:'left',w:25.4});neg('MENU',1341,1393,251);t('EXIT',1367,338);t('VALUE/CURSOR',1366,470,2.1,{w:22});t('(PUSH) ENTER',1366,484,2.1,{w:18.8});
  [855,974,1093,1212].forEach((x,i)=>{t('F'+(i+1),x,478);neg(['AUDIO REC','VIDEO REC','STREAM','REC/ON AIR'][i],x-(i>2?45:42),x+(i>2?45:42),608.5,i<3?'#e87733':'#c3c5c5');t(['HDMI IN 1','HDMI IN 2','STILL 1','STILL 2'][i],x,957,2.2)});
  t('SCENE/VIDEO FUNCTION',1033,696,2.2);L(806,1261,707.5,.4);[855,944,1033,1122,1212].forEach((x,i)=>t('ABCDE'[i],x,720));t('INPUT',1033,819,2.2);L(806,1261,830,.4);t('KEY',1366,790);t('AUTO SW/',1366,928);t('TAKE',1366,942);L(1323,1343,892,.3)
 },(YC-111.6)*fc);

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
 const sm=(id,key,x,y,o={})=>{const w=7.1,g=new T.Group;fp(rb(8.6,8.5,.12,1.4,HOLE),x,y);const cap=k.ext(P.shape(P.rr(w,w,1.1)),u(2.2),k.mat('#a6a9aa',{roughness:.35,metalness:0}),u(.4));g.add(cap);const fc=face(w-1.1,w-1.1,.8);put(g,fc,0,0,2.23);fp(g,x,y,.1);k.part(id,g,{press:1,...o});on.push((L,S)=>{const c=col(lit(L[key],S));fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.35)})};
 const big=(id,key,x,y,W,H,fw,fh)=>{const g=new T.Group;fp(rb(fw,fh,.7,.5,BODY2,.15),x,y);fp(rb(W+.8,H+.8,.1,.8,HOLE),x,y,.7);const m=new T.MeshPhysicalMaterial({map:cryst,roughness:.12,metalness:0,clearcoat:.5,envMapIntensity:.6,emissiveMap:cryst,emissive:new T.Color(0,0,0)}),c=new T.Mesh(frus(W-3.8,H-3.8,W,H,3.4,5.4),m);c.castShadow=true;g.add(c);fp(g,x,y,.7);k.part(id,g,{press:1});
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==SR20.C.off||v==SR20.C.dark;c.material.color.copy(q).multiplyScalar(o?.13:.4);c.material.emissive.copy(q).multiplyScalar(o?.0:.5)})};
 for(let i=0;i<5;i++){sm('afn','f'+(i+1),25.2+21.92*i,42.3);sm('scenes','s'+'ABCDE'[i],171.7+17.93*i,148.7)}
 for(let i=0;i<6;i++){const x=25.2+21.92*i;sm('setups','st'+i,x,97.5);sm('mutes','mu'+i,x,115.2)}
 [['setupx','setup',25.2,64],['menu','menu',274.3,41.4],['exit','exit',274.3,59.1],['arec','arec',171.7,127],['vrec','vrec',195.6,127],['strm','strm',219.5,127],['air','air',243.4,127],['key','key',274.3,148.7],['auto','auto',274.3,176.2]].forEach(a=>sm(...a));
 for(let i=0;i<4;i++)big('inputs','i'+(i+1),171.7+23.9*i,176.2,17.2,17.2,19.5,19.5);
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.4,h+.4,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.22);fp(g,x,y,.02);k.part(id,g);if(key)on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 for(let i=0;i<6;i++)led('sig',0,25.2+21.92*i,81.7);led('autoled','al',263.3,176.2);
 for(const x of [128.4,141.3]){const g=new T.Group;g.add(rb(4.4,30,.08,.2,dk('#0e0f10',.5,.15)));for(let i=0;i<5;i++)put(g,flat(new T.BoxGeometry(u(2.4),u(4),u(.1)),ink('#5f6365')),0,(54.2-Yp(223.5+27.4*i))*fc,.24);fp(g,x,54.2,.02);k.part('meter',g)}

 /* ---------- display ---------- */
 {const g=new T.Group;g.add(rb(103.6,59.3*fc,.25,.8,GLOSS,.1));put(g,k.screen(u(95.6),u(53.8),1059,(q,w,h,S)=>SR20.draw(q,w,h,S)),0,.3,.3);fp(g,207.5,59.5,.02);k.part('lcd',g)}

 /* ---------- knobs ---------- */
 const knob=(id,x,y,h,R,i)=>{const g=new T.Group,q=R/6.5,p=[[0,.8],[6*q,.8],[5.9*q,2],[5.6*q,h*.5],[5.2*q,h-1.2],[4.9*q,h-.35],[4.3*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);fp(rg(R,R-1.1,.7,i==null?dk('#1d1e20',.22,.5):RUB),x,y,.02);
  if(i!=null){const w=ink('#e6e8e7'),m=new T.Group,t=flat(new T.PlaneGeometry(u(.9),u(4.6)),w);put(m,t,0,2.2,h+.03);const pts=[[6,2],[5.72,h*.5],[5.32,h-1.2],[5.02,h-.3],[4.3,h+.03]];for(let j=0;j<4;j++){const [a,z]=pts[j],[c,e]=pts[j+1],o=flat(new T.PlaneGeometry(u(.9),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(m,o,0,(a+c)/2+.06,(z+e)/2)}g.add(m);
   /* printed: two white dots at the ends, an orange dot at 0 dB */
   on.push((L,S)=>{const f=S.kn?S.kn[i]:0;m.rotation.z=2.62-f*5.24})}
  fp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]})};
 ['LINE','USB','PLAY','MAIN'].forEach((n,i)=>knob(['kline','kusb','kplay','kmain'][i],47.2+21.92*i,63.5,16.2,6.5,i));for(let i=0;i<4;i++)knob('fk',171.6+23.9*i,105,16.2,8.9);knob('value',274.2,80.6,16.2,8.9);

 /* ---------- faders ---------- */
 const cap=(red)=>{const g=new T.Group,W=10.8,D=22.4,m=red?dk('#38040b',.5,.1):dk('#080809',.6,.1);
  /* seen from the side: high at both ends, a dip with a white line in the middle */
  const pts=[[-11,1.6],[-11,7.2],[-9.6,10.2],[-7.6,10.8],[-4,9.4],[-1.2,8.5],[1.2,8.5],[4,9.4],[7.6,10.8],[9.6,10.2],[11,7.2],[11,1.6]],sh=new T.Shape(pts.map(([a,b])=>new T.Vector2(u(a),u(b)))),b=k.ext(sh,u(W),m,u(.7));b.rotation.set(Math.PI/2,Math.PI/2,0);const w=new T.Group;w.add(b);b.position.x=u(-W/2);g.add(w);
  put(g,flat(new T.BoxGeometry(u(W+.15),u(1),u(.25)),ink('#f4f4f4')),0,0,8.55);for(const q of [-1,1])put(g,flat(new T.BoxGeometry(u(.15),u(1),u(5)),ink('#f4f4f4')),q*(W/2+.03),0,6);put(g,rb(4,3,4,.4,HOLE),0,0,-1.5);return g};
 for(let i=0;i<6;i++){const x=25.2+21.92*i;fp(rb(4,53.8*fc,.14,.2,HOLE),x,158.7,.02);const g=cap();fp(g,x,158,.2);on.push((L,S)=>{const f=S.fl?S.fl[i]:0;g.position.y=u((YC-(180.7-f*44.3))*fc)});k.part('faders',g,{at:[0,0,u(10)]})}

 /* ---------- hood at the back ---------- */
 {const a=Math.atan2(7.8,15.2),hf=k.face(TIL(7.9,65.5,-a),'top'),v=new T.Group;for(const x of [25.2,40.2,55,70,85,100,199.4,214.5,229.6,244.3,259.3,274.4])slot(v,x-MX,2.2/Math.cos(a),9.2,1.8/Math.cos(a));put(hf,v,0,0,0);k.part('vents',v)}

 /* ---------- front ---------- */
 {const lip=k.face(TIL(206.25,31.15,Math.atan2(2.9,17.5)),'left'),pX=p=>p/5.6;
  sheet(lip,290,16,.1,g=>{g.translate(-5,0);const t=(s,x,y,h=1.95,o)=>tx(g,s,pX(x),y,h,o);t('HEADSET',242,13);t('PHONES',331,13);ln(g,pX(368),pX(421),13,.3);g.beginPath();g.moveTo(pX(427),14);g.lineTo(pX(460),14);g.lineTo(pX(460),12);g.fill();
   g.lineWidth=.35;const x=pX(955),y=12.4;g.beginPath();g.moveTo(x-1.3,y-1.6);g.lineTo(x+.6,y-1.6);g.lineTo(x+1.3,y-.9);g.lineTo(x+1.3,y+1.6);g.lineTo(x-1.3,y+1.6);g.closePath();g.stroke()});
  const lo=k.face(TIL(192.9,11.95,Math.atan2(3.4,23.9)),'left'),lp=(o,x,h,z=0)=>put(lo,o,x-MX,h-11.95,z);
  for(const [id,x] of [['headset',42.8],['phones',58.9]]){const g=new T.Group;g.add(rg(3.5,2.3,.7,RUB));put(g,cy(2.3,.1,HOLE),0,0,.05);put(g,rg(2.3,1.95,.5,P.GOLD),0,0,.1);put(g,bx(1,1.4,.2,P.GOLD),-2.2,0,.45);lp(g,x,8.1,.02);k.part(id,g)}
  {const g=new T.Group;g.add(rg(4,3.4,.6,RUB));g.add(cy(3.3,5.5,RUB,{top:3}));put(g,bx(.5,2.2,.1,HOLE),0,1.6,5.5);lp(g,78.8,12.7,.02);k.part('phk',g,{turn:1})}
  {const g=new T.Group;g.add(rb(25.7,4,.4,.3,GLOSS,.1));put(g,rb(24.2,2.3,.1,.2,HOLE),0,0,.42);put(g,bx(23,.4,.1,BODY2),0,.5,.5);lp(g,179,10.7,.02);k.part('sd',g)}}

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(1-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z),RX=p=>29.2+(1517-p)/5.618,RH=q=>40.9-(q-222)/5.55;
 sheet(rf,292,57.4,.12,g=>{g.translate(146,57.6);const A=p=>150-RX(p),y=q=>-RH(q),t=(s,x,q,h=1.95,o)=>tx(g,s,A(x),y(q),h,o),D={c:'#1b1c1e'};g.fillStyle=g.strokeStyle='#cbccd0';g.lineWidth=.3;
  const box=(a,b,q,q2,f)=>f?g.fillRect(A(a),y(q),A(b)-A(a),y(q2)-y(q)):g.strokeRect(A(a),y(q),A(b)-A(a),y(q2)-y(q));
  t('DC IN',253,295);t('12-17V',242,311);for(const d of [-1,1])ln(g,A(270),A(287),y(311+d*2),.25);t('(PSB-7U)',253,424);t('POWER',348,311);t('USB CONTROL',456,311);t('USB VIDEO IN',455,424);t('LAN',577,311);t('DIRECT STREAM',577,424);
  {const Y=y(329);g.lineWidth=.25;for(const x of [231,274]){g.beginPath();g.moveTo(A(x-7),Y);g.lineTo(A(x),Y-1.3);g.lineTo(A(x+7),Y);g.lineTo(A(x),Y+1.3);g.closePath();g.stroke();ln(g,A(x-3),A(x+3),Y,.25)}ln(g,A(274)-.12,A(274)+.12,Y,1.1);ln(g,A(238),A(267),Y,.25);g.beginPath();g.arc(A(253),Y,.9,0,7);g.fill();g.lineWidth=.3}
  box(642,730,134,150);t('AUDIO OUT',686,142);box(737,808,134,150,1);box(849,972,134,150,1);box(1012,1129,134,150,1);box(1169,1286,134,150,1);box(1325,1442,134,150,1);box(1482,1575,134,150,1);t('AUDIO IN',908,142,1.95,D);t('L',651,189);t('R',651,267);t('5/L',824,189);t('6/R',825,267);t('LINE OUT',663,311);t('LINE IN',773,311);
  t('4',1111,175,2.1);t('3',1268,175,2.1);t('2',1425,175,2.1);t('1',1582,175,2.1);ln(g,A(885),A(1584),y(310),.3);t('PHANTOM [+48V/10mA]',1584,321,2,{a:'right'});
  t('MAIN',742,354);t('PVW',868,354);box(662,872,412,429);t('HDMI OUT',767,420.5);box(908,1119,412,429,1);t('HDMI IN',1013,420.5,1.95,D);for(const [n,x] of [['2',998],['1',1122]]){box(x-8,x+8,342,359,1);t(n,x,350.5,1.9,D)}
  /* pin drawings beside AUDIO IN: XLR and jack plug */
  t('(PHANTOM)',933,193,1.75);t('HOT',893,226,1.75);t('GND',965,251,1.75);t('COLD',933,260,1.75);g.lineWidth=.3;g.beginPath();g.arc(A(933),y(226),4.1,0,7);g.stroke();for(const [x,q,n] of [[923,226,'2'],[942,226,'1'],[933,237,'3']]){g.beginPath();g.arc(A(x),y(q),.6,0,7);g.stroke();t(n,x,q-7,1.2)}
  ln(g,A(907),A(919),y(226),.25);g.beginPath();g.moveTo(A(946),y(226));g.lineTo(A(965),y(226));g.lineTo(A(965),y(243));g.moveTo(A(933),y(240));g.lineTo(A(933),y(252));g.stroke();
  t('HOT',974,279,1.75);t('GND',915,300,1.75);t('COLD',949,300,1.75);box(894,914,270,287);box(914,932,274,283);box(934,940,273,284);g.beginPath();g.moveTo(A(942),y(273));g.lineTo(A(946),y(273));g.lineTo(A(953),y(278.5));g.lineTo(A(946),y(284));g.lineTo(A(942),y(284));g.closePath();g.moveTo(A(954),y(279));g.lineTo(A(961),y(279));g.moveTo(A(923),y(284));g.lineTo(A(923),y(293));g.moveTo(A(937),y(285));g.lineTo(A(937),y(293));g.stroke();
  ['THIS DEVICE COMPLIES WITH PART 15 OF THE FCC RULES.','OPERATION IS SUBJECT TO THE FOLLOWING TWO','CONDITIONS: (1) THIS DEVICE MAY NOT CAUSE','HARMFUL INTERFERENCE, AND (2) THIS DEVICE MUST','ACCEPT ANY INTERFERENCE RECEIVED, INCLUDING','INTERFERENCE THAT MAY CAUSE UNDESIRED','OPERATION.'].forEach((s,i)=>t(s,269,135.5+12.85*i,1.5,{a:'left',w:[59.4,51.5,48.7,55.8,53,47.2,12.9][i]}));
  t('SER. NO.',1208,358,1.8,{a:'left'});t('MODEL : SR-20HD',1358,381,1.8,{a:'left'});t('MADE IN JAPAN',1358,395,1.8,{a:'left'});
  /* earth sign */
  {const x=A(91);g.beginPath();g.moveTo(x,y(394));g.lineTo(x,y(418));g.moveTo(x-1.9,y(418));g.lineTo(x+1.9,y(418));for(const d of [-1.5,0,1.5]){g.moveTo(x+d+.4,y(418));g.lineTo(x+d-.4,y(425))}g.stroke()}
 },28.9);
 for(const [id,x] of [['hin',107.9],['hin',129.8],['hpvw',151.8],['hmain',173.7]]){const g=new T.Group;put(g,P.hdmi(),0,0,-.25);rp(g,x,11.8,.1);k.part(id,g)}
 {const g=P.rj45(false),n=g.children.length,c=k.mat('#1b1c1d',{roughness:.45});for(const j of [1,2])g.children[n-j].traverse(o=>o.isMesh&&(o.material=c));const w=new T.Group;w.add(g);rp(w,196.6,14.5);k.part('lan',w)}
 const usb=c=>{const g=new T.Group;g.add(rb(14.9,6.8,.1,.6,HOLE));g.add(P.fr(14.5,6.4,1,.4,.5,CHR));put(g,rb(11.8,2.3,.8,.2,k.mat(c,{roughness:.4}),0),0,1,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.25,.1);for(const x of [-3.4,3.4])put(g,bx(2.2,.5,.9,NI),x,-2.6,.1);return g};{let g=usb('#123f9e');rp(g,218.5,12,.1);k.part('usbv',g);g=usb('#0c0d0e');rp(g,218.5,30.1,.1);k.part('usbc',g)}
 for(let i=0;i<4;i++){const g=new T.Group;g.add(rg(12,9.9,2.4,BODY2));put(g,rg(11,10,.6,k.mat('#26282a',{roughness:.4})),0,0,2.4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.4,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);put(g,bx(4,1.2,1.2,BODY2),0,8.2,.6);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}rp(g,29.2+27.9*i,40.9,.02);k.part('mics',g)}
 for(const [x,id] of [[161.7,'linein'],[175.6,'lineout']])for(const [h,c] of [[46.4,'#a9a9a4'],[32.4,'#a5160f']]){const g=new T.Group;g.add(cy(5.7,.5,GLOSS));put(g,rg(5.4,4.4,1.1,CHR),0,0,.4);put(g,rg(4.2,3.45,8,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,7,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,6.4,NI),0,0,.6);rp(g,x,h);k.part(id,g)}
 {const g=new T.Group;g.add(rb(8.8,13.9,1,.6,GLOSS,.2));put(g,rb(6.7,11.7,1.6,.6,RUB,.3),0,0,.8);rp(g,236.9,13.5);k.part('power',g)}
 {const g=new T.Group;g.add(rb(9.9,11.5,1,.5,GLOSS,.2));put(g,cy(3.5,.1,HOLE),0,.7,1);put(g,cy(1.1,1,CHR),.2,.7,1.05);put(g,cy(.55,.1,HOLE),.2,.7,2.05);rp(g,254.2,14);k.part('dc',g)}
 {const g=new T.Group;g.add(rg(6.2,5.8,.2,GLOSS));put(g,bx(2.2,4.6,.12,HOLE),0,-5.6,0);const h=new T.Group;h.add(rb(24.3,9.4,3.2,.6,BODY2,.3));put(h,cy(3.6,.4,GLOSS),0,0,3.2);put(h,black(2.8),0,0,3.4);put(g,h,0,0,1.2);rp(g,268.5,45.3,.02);k.part('hook',g)}
 {const g=new T.Group;g.add(rg(3.3,2,.3,CHR));put(g,cy(2.9,1.4,CHR,{top:2.4}),0,0,.3);put(g,bx(3,.7,.1,HOLE),0,0,1.7);put(g,bx(.7,3,.1,HOLE),0,0,1.7);rp(g,283.2,12.5,.1);k.part('gnd',g)}
 for(const [x,h] of [[268.3,12.5],[268.3,30.6],[19.3,29.4],[47.2,29.4],[75.1,29.4],[102.9,29.4],[39.2,52.4],[67.1,52.4],[95,52.4],[122.9,52.4],[5,42.3],[294.5,42.4],[15.3,54.6],[151.7,54.6],[284.2,54.6],[143.8,47.5],[191.6,47.5],[168.7,39.4],[107.9,20.3],[129.8,20.3],[151.8,20.3],[173.7,20.3],[218.5,35.6]])rp(black(2.8),x,h,.02);
 P.backlight(root);P.finish(root);
}
