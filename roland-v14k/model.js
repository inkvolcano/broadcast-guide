/* Roland V-1-4K in 3D. All numbers are millimetres. Scale: 1/32 unit per mm, so 325 x 157 mm without the cable holder, 77.5 mm high with feet.
   Shape and positions were measured in the scale drawing on page 67 of the Reference Manual; labels and finish from Roland's product photos.
   x = from the middle, seen from the front; y = from the back plate towards you; h = height above the table. */
function buildV14(k){
 const s=1/32,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-1.05,0);let cur={};
 P.torx=r=>P.cross((r||2.5)+.6);
 const MY=75.7,A=25*Math.PI/180;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#1a1a1b',.78,.1),SIDE=dk('#141415',.6,.14),BODY2=dk('#111113',.62,.13),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#1c1c1d',.6,.16),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI;
 const on=[];k.screens.push(S=>{cur=S;const L=V14.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0);root.add(o);return o};

 /* ---------- case ---------- */
 const crest=[];for(let i=0;i<=16;i++){const a=(20-45*i/16)*Math.PI/180,R=26.2,cx=25.6+R*Math.sin(20*Math.PI/180),ch=73.5-R*Math.cos(20*Math.PI/180);crest.push([cx-R*Math.sin(a),ch+R*Math.cos(a)])}
 prof([[0,2],[0,63.3],[1.2,64.6],...crest,[148.6,24.7],[149.7,24],[151.2,22.4],[141,2]],-155.2,310.4,BODY,.15);
 /* side plates, corners rounded */
 const rnd=(p,n=6)=>p.flatMap(([x,y,r],i)=>{if(!r)return [[x,y]];const q=(o)=>{const d=Math.hypot(o[0]-x,o[1]-y),t=Math.min(r,d/2);return [x+(o[0]-x)/d*t,y+(o[1]-y)/d*t]},a=q(p[(i+p.length-1)%p.length]),b=q(p[(i+1)%p.length]),o=[];for(let j=0;j<=n;j++){const t=j/n;o.push([(1-t)**2*a[0]+2*t*(1-t)*x+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*y+t*t*b[1]])}return o});
 const plate=rnd([[-2.5,57.4,3],[-2.5,67.2,5],[33.6,81.6,22],[151.3,25.6,6],[155.2,20.6,5],[144.2,-.4,7],[121.8,9.2,4],[119.9,17.6,3],[42.6,54,6],[21.8,45.9,2.5]]);
 for(const q of [-1,1]){prof(plate,q<0?-162.7:152.2,10.5,SIDE,2.6);
  const f=k.face(root,q<0?'front':'rear',u(q*162.7),0,0),X=y=>q>0?MY-y:y-MY;for(const [y,h] of [[11.8,61.3],[34.3,66.5],[141.8,16.2]]){put(f,rg(3.9,3.1,.12,HOLE),X(y),h,0);put(f,cy(3.1,.25,BODY2),X(y),h,0);put(f,cy(1.5,.1,HOLE,{seg:6}),X(y),h,.25)}
  const c=k.face(root,q<0?'front':'rear',u(q*155.2),0,0),v=new T.Group,sl=(y,h)=>put(v,rb(2,7,.12,.99,HOLE),X(y),h,0);
  for(let y=16.5;y<52;y+=5)sl(y,34.7);for(const y of [16.5,21.5,36.5,41.5,46.5,51.5,56.5,61.5,66.5,71.6])if(q<0?y<72:y<72)sl(y,25.4);for(const y of q<0?[16.5,21.5,36.5,41.5,46.5,51.5,56.5,61.5,66.5,71.6,76.6,81.6,86.6,91.5]:[16.5,21.5,36.5,41.5,76.6,81.6,86.6,91.5])sl(y,16);
  put(c,v,0,0,0);k.part('vside',v,{at:[u(X(51.5)),u(25.4),u(.12)]});
  const b=new T.Group;for(const [y,h] of [[29,23.5],[103.1,16]]){const w=P.cross(3.8);w.scale.z=3;w.traverse(o=>{if(o.isMesh&&o.material!==HOLE)o.material=RUB});put(b,cy(4.1,.3,HOLE),X(y),h,0);put(b,w,X(y),h,.2)}put(c,b,0,0,0);k.part('brkt',b,{at:[u(X(29)),u(23.5),u(.4)]});
  if(q>0){const j=new T.Group;j.add(rg(3.7,2.1,2.2,RUB));put(j,cy(2.1,.1,HOLE),0,0,.2);put(c,j,X(68.1),15.9,0);k.part('phones',j);
   const n=new T.Group;n.add(cy(3.9,.3,HOLE));put(n,cy(3.4,3.2,RUB,{top:3.1}),0,0,.2);for(let i=0;i<24;i++){const a=i/24*6.2832,r=bx(.3,.45,2.6,BODY2);r.rotation.z=a;put(n,r,Math.cos(a)*3.35,Math.sin(a)*3.35,1.7)}put(n,flat(new T.PlaneGeometry(u(.5),u(1.9)),ink('#0a0a0a')),0,1.8,3.45);put(c,n,X(50),15.9,0);k.part('phk',n,{turn:1,at:[0,0,u(3.4)]});c.userData.txt=1}}
 {const bf=k.face(root,'bottom',0,u(2),0);for(const x of [-132.1,132.1])for(const y of [20,116.6])put(bf,cy(10,2,dk('#0d0d0e',.9,.05),{top:9.4}),x,y-MY,0)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cx0=0,cy0=0)=>{const q=10,c=document.createElement('canvas');c.width=Math.round(w*q);c.height=Math.round(h*q);const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,cx0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#e8eae9';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#e8eae9';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);
 {const c=k.face(root,'rear',u(155.2),0,0);sheet(c,50,16,.1,g=>{const X=p=>(p-975)*.0971+25,Y=p=>(p-660)*.0971+6;ln(g,X(932),X(1020),Y(631));for(const x of [1042,1096]){g.beginPath();g.arc(X(x),Y(678),.5,0,7);g.fill()}tx(g,'PHONES',X(976),Y(711),2.1);g.lineWidth=.35;g.beginPath();g.arc(X(883),Y(695),1.35,Math.PI,0);g.stroke();for(const a of [-1,1])g.fillRect(X(883)+a*1.35-.35,Y(695),.7,2)},MY-59.2,11.2)}

 /* ---------- top: the sloped slots ---------- */
 {const rs=k.group(root,0,u(69.0),u(13.6-MY));rs.rotation.x=-20*Math.PI/180;const f=k.face(rs,'top'),v=new T.Group;for(let i=0;i<60;i++)put(v,rb(2,20,.14,.95,HOLE),-147.6+5.003*i,0,0);put(f,v,0,0,.05);k.part('vtop',v,{at:[u(2.49),0,u(.12)]})}

 /* ---------- top: the panel. Positions are pixels of Roland's top photo, which looks square onto the panel ---------- */
 const q=.1936,top=k.group(root,0,u(72.65),u(45.6-MY));top.rotation.x=A;const tf=k.face(top,'top'),X=p=>(p-840)*q,Y=p=>65.5+(p-539)*q,tp=(o,x,y,z=0)=>put(tf,o,X(x),-Y(y),z);
 {const W=304,H=112,y0=Y(205)-1;sheet(tf,W,H,.09,g=>{g.translate(W/2,-y0);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,X(x),Y(y),h,o),L=(a,b,y,w)=>ln(g,X(a),X(b),Y(y),w),dot=(x,y)=>{g.beginPath();g.arc(X(x),Y(y),.5,0,7);g.fill()};
  g.fillStyle='#0b0b0c';g.beginPath();g.roundRect(X(105),Y(211),X(467)-X(105),Y(361)-Y(211),.6);g.fill();g.fillStyle='#e8eae9';
  t('AUDIO',286.5,224,2.3);L(115,457,235.5);g.fillRect(X(230.5)-.17,Y(244),.34,Y(357)-Y(244));for(const [x,n,d] of [[173,'AUDIO IN',0],[287,'USB OUT',0],[400,'MAIN',0]]){t('SIG/PEAK',x+5,255,1.9);t(n,x,351);t('0dB',x+44,280,1.6);dot(x+41,290);dot(x-21,338);dot(x+21,338)}
  t('CAPTURE',514,224);t('IMAGE',514,240.5);t('DSK',793,224,2.3);L(583,1003,235.5);for(const x of [628,741]){dot(x-22,338);dot(x+22,338)}t('LEVEL',628,351);t('GAIN',741,351);t('PVW',855,346);t('PGM',969,346);
  t('SETUP',1144.5,224,2.3);L(1049,1240,235.5);t('MENU',1083,346);t('(EXIT)',1083,360,1.8);t('VALUE',1197,346);t('(PUSH) ENTER',1197,360,1.8);
  g.lineWidth=.4;g.beginPath();g.roundRect(X(1276),Y(254),X(1387)-X(1276),Y(364)-Y(254),1);g.stroke();t('OUTPUT FADE',1331.5,352,1.95);
  t('SELECT',180,376);L(84,276,387.5);['A','B','C','D'].forEach((b,i)=>t('BANK '+b,137,400.5+23.3*i,1.85));t('ASSIGNABLE PADS',799,376);L(374,1223,387.5);
  L(281,370,435.5);for(let i=0;i<7;i++)L(431+113.8*i,484+113.8*i,435.5);
  t('MIX',1307,381,1.9);t('WIPE',1372,381,1.9);t('TRANSITION',1331.5,399);
  t('PGM',313,531,2.8);t('A',313,551);t('PST',313,645,2.8);t('B',313,664.5);t('CONTROL 1',136.5,587);t('CONTROL 2',136.5,700.5);t('PinP & KEY',250,587);t('SPLIT',250,700.5);L(177,219,539);L(177,219,653);
  g.lineWidth=.34;g.beginPath();g.moveTo(X(97),Y(539));g.arcTo(X(86),Y(539),X(86),Y(560),1.4);g.lineTo(X(86),Y(640));g.arcTo(X(86),Y(653),X(97),Y(653),1.4);g.lineTo(X(97),Y(653));g.stroke();
  t('VIDEO SWITCHER',1477,765,3,{a:'right',w:35});t('V-1-4K',1485,760,4.6,{a:'left',w:21.3})},0,-(y0+H/2))}

 /* lit keys: a clear cap with rounded corners over a lit field */
 const ring=(w,h,r,n=5)=>P.rr(w,h,r,0,0,n),loft=(L,W,H)=>{const v=[],uv=[],n=L[0][0].length,p=(a,z)=>{v.push(u(a[0]),u(a[1]),u(z));uv.push(a[0]/W+.5,a[1]/H+.5)};for(let i=0;i<L.length-1;i++){const [a,z0]=L[i],[b,z1]=L[i+1];for(let j=0;j<n;j++){const m=(j+1)%n;p(a[j],z0);p(a[m],z0);p(b[m],z1);p(a[j],z0);p(b[m],z1);p(b[j],z1)}}const [t,z]=L.at(-1);for(let j=0;j<n;j++){p([0,0],z);p(t[j],z);p(t[(j+1)%n],z)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
 const cap=(W,H,rim,txt,th)=>{const n=16,c=document.createElement('canvas'),K=n;c.width=Math.round(W*K);c.height=Math.round(H*K);const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const d=()=>{g.setTransform(K,0,0,K,W/2*K,H/2*K);g.fillStyle='#8e9193';g.fillRect(-W/2,-H/2,W,H);const w=W-2*rim,h=H-2*rim,rr=(a,b,r)=>{g.beginPath();g.roundRect(-a/2,-b/2,a,b,r)};
   for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);const a=(i%2?H:W)/2,b=(i%2?W:H)/2;g.fillStyle=['#c5c8c9','#a3a6a8','#dfe1e1','#b4b7b8'][i];g.beginPath();g.moveTo(-a,-b);g.lineTo(a,-b);g.lineTo(a-rim,-b+rim);g.lineTo(-a+rim,-b+rim);g.fill();g.strokeStyle='#5f6264';g.lineWidth=.12;g.strokeRect(-a+rim*1.5,-b+rim*.25,2*a-3*rim,rim*.4);g.restore()}
   const q=g.createRadialGradient(0,0,0,0,0,Math.hypot(w,h)/2);q.addColorStop(0,'#fff');q.addColorStop(.6,'#f4f5f5');q.addColorStop(1,'#c9cccd');g.fillStyle=q;rr(w,h,rim*.8);g.fill();g.strokeStyle='rgba(60,64,66,.5)';g.lineWidth=.16;g.stroke();if(txt){g.fillStyle='#1c1d1e';g.font=`600 ${th/.7}px Barlow,Arial,sans-serif`;g.textAlign='center';g.fillText(txt,0,th/2)}t.needsUpdate=true};d();document.fonts?.load?.('600 44px Barlow').then(d);return t};
 const key=(id,ky,x,y,W,H,fw,fh,Z,rim,txt,th,r)=>{const g=new T.Group;tp(rb(fw,fh,.45,r+1,BODY2,.15),x,y);tp(rb(W+.7,H+.7,.1,r+.3,HOLE),x,y,.45);const map=cap(W,H,rim,txt,th),m=new T.MeshPhysicalMaterial({map,roughness:.32,metalness:0,clearcoat:.25,clearcoatRoughness:.2,envMapIntensity:.28,emissiveMap:map,emissive:new T.Color(0,0,0)}),c=new T.Mesh(loft([[ring(W,H,r),0],[ring(W,H,r),Z*.62],[ring(W-.9,H-.9,r*.8),Z*.9],[ring(W-2,H-2,r*.6),Z]],W,H),m);c.castShadow=true;g.add(c);tp(g,x,y,.45);k.part(id,g,{press:1});
  on.push((L,S)=>{const v=lit(L[ky],S),p=col(v),o=v==V14.C.off||v==V14.C.dark;c.material.color.copy(p).multiplyScalar(o?.3:.4);c.material.emissive.copy(p).multiplyScalar(o?.05:v==V14.C.white?.3:.45)})};
 for(let i=0;i<8;i++){const x=400+113.7*i,n=String(i+1);key('pgm','a'+n,x,539,16.3,13.2,18.2,15.2,2.9,1.5,n,2.2,1.9);key('pst','b'+n,x,652.5,16.3,13.2,18.2,15.2,2.9,1.5,n,2.2,1.9);key('pads','p'+n,x,435.5,7.8,7.8,9.6,9.6,2.2,.9,n,2.2,1.2)}
 key('cut','cut',1330.5,539,16.3,13.2,18.2,15.2,2.9,1.5,'CUT',2.3,1.9);key('auto','auto',1330.5,652.5,16.3,13.2,18.2,15.2,2.9,1.5,'AUTO',2.3,1.9);
 for(const [id,x,y] of [['cap',514,301],['dpvw',855,301],['dpgm',969,301],['menu',1083,301],['sel',250,435.5],['trans',1331.5,435.5],['pip',250,539],['split',250,653]])key(id,id,x,y,7.8,7.8,9.6,9.6,2.2,.9,'',2,1.2);
 /* OUTPUT FADE lies in a square well */
 tp(rb(18.2,17,.35,.8,BODY2,.1),1332,301);tp(rb(16.6,15.4,.1,.5,HOLE),1332,301,.35);key('fade','fade',1332.5,301,13.2,11.6,14.2,12.6,2.6,1.2,'',2,1.2);
 /* two thin ridges beside CUT and AUTO */
 for(const y of [540,653.5])tp(rb(1.6,12.9,1.4,.5,GLOSS,.2),1265,y);
 const led=(id,ky,x,y)=>{const g=new T.Group;g.add(rb(4.3,2.1,.05,.1,HOLE));const o=flat(new T.BoxGeometry(u(4),u(1.8),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.1);tp(g,x,y,.12);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(L[ky])))};
 for(const x of [131,245,358.5])led('sig','sig',x,254.5);'ABCD'.split('').forEach((b,i)=>led('bank','b'+b,95,400.5+23.3*i));led('tled','mix',1279.5,381);led('tled','wipe',1341.5,381);
 /* knobs: black, tapered to a flat top */
 const knob=(id,x,y,mark)=>{const g=new T.Group,h=13.3,p=[[0,.2],[6.7,.2],[6.65,1.2],[6.2,h*.45],[5.4,h-1.3],[5.1,h-.35],[4.6,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);tp(rg(7.2,6.5,.4,BODY2),x,y,0);
  if(mark){const w=ink('#eef0ef'),t=flat(new T.PlaneGeometry(u(.75),u(2.6)),w);put(g,t,0,3.4,h+.03);const pts=[[6.69,1.2],[6.24,h*.45],[5.44,h-1.3],[5.14,h-.33],[4.6,h+.02]];for(let i=0;i<4;i++){const [a,z]=pts[i],[c,e]=pts[i+1],o=flat(new T.PlaneGeometry(u(.75),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(g,o,0,(a+c)/2+.03,(z+e)/2)}}
  tp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]})};
 knob('kin',173,301,1);knob('kusb',286.5,301,1);knob('kmain',400,301,1);knob('dlev',628,301,1);knob('dgain',741.5,301,1);knob('value',1197,301);knob('ctl1',134.5,541.5);knob('ctl2',134.5,655);

 /* ---------- video fader ---------- */
 {const bz=dk('#1d1d1e',.7,.12);tp(rb(32.3,77.3,.9,2,bz,.35),1483.5,503.5);tp(rb(11,74.4,1.5,.3,GLOSS,.1),1436,503.5);tp(rb(19.5,74.4,.35,1.2,BODY,.1),1517,503.5,.9);tp(rb(5.4,46.6,.1,.3,HOLE),1513.5,524.5,1.27);
  const bar=new T.Group;put(bar,rb(2.6,55,.06,.3,HOLE),0,0,0);const n=28,seg=[];for(let i=0;i<n;i++){const o=flat(new T.BoxGeometry(u(2),u(54.2/n),u(.1)),ink('#555'));put(bar,o,0,27.1-54.2*(i+.5)/n,.08);seg.push(o)}tp(bar,1434.5,504,1.52);k.part('fled',bar);
  on.push((L,S)=>{const f=S.f||0;seg.forEach((o,i)=>o.material.color.copy(col(S.pw!==0&&Math.abs(i-f*(n-1))<.5?L.strip:'#2a3134')))});
  const w=new T.Group,lt=(p,m)=>{const o=k.mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(u(a[0]),u(a[1]))),56),m);o.rotation.z=-Math.PI/2;return o};
  w.add(lt([[3.4,-14.2],[4.3,-14.5],[5,-14.3],[5.2,-13.4],[5.6,-4.2],[5.9,-3.4],[5.9,2],[5.5,2.8],[5.3,12],[4.9,14.2],[4.2,14.5],[3.4,14.3]],RUB));for(const a of [-1,1]){const c=lt([[0,a*13.4],[3.5,a*13.4]].sort((p,q)=>p[0]-q[0]),BODY2);c.material.side=T.DoubleSide;w.add(c)}
  put(w,bx(4.2,7.4,9.6,RUB),-1.6,0,-10.4);tp(w,1521,524,10.6);k.part('fader',w,{at:[0,0,u(5.9)]});on.push((L,S)=>w.position.y=-u(Y(524)+(-24+48*(S.f||0))))}

 /* ---------- back. x as seen from the front, so the labels run the other way ---------- */
 const rf=k.face(root,'right',0,0,u(-MY)),rp=(o,x,h,z=0)=>put(rf,o,-x,h,z);
 sheet(rf,310,62,.05,g=>{const X=p=>(p-855)*.196+155,y=p=>62-(18.5+(291-p)*.196-1.5),t=(s,x,p,h=2.1,o)=>tx(g,s,X(x),y(p),h,o),D={c:'#141415'},L=(a,b,p)=>ln(g,X(a),X(b),y(p));
  const box=(s,a,b,p,f,h=3.1)=>{g.lineWidth=.32;f?g.fillRect(X(a),y(p)-h/2,X(b)-X(a),h):g.strokeRect(X(a)+.16,y(p)-h/2+.16,X(b)-X(a)-.32,h-.32);t(s,(a+b)/2,p,2.1,f?D:{})},num=(n,x,f)=>{const X0=X(x)-1.75,Y0=y(199.5)-1.75;g.lineWidth=.32;g.beginPath();g.roundRect(X0,Y0,3.5,3.5,.4);f?g.fill():g.stroke();t(n,x,199.5,2,f?D:{})};
  box('AUDIO OUT',209,336,128.5);t('R',237,153);t('L',309,153);box('AUDIO IN',428,688,86,1);t('R',534,107);t('L',667,107);
  t('1080p60',855,181,1.75);[5,4,3,2,1].forEach((n,i)=>{num(String(n),855+76.5*i);num(String(n),1237+76.3*i,1)});t('Roland FILL+KEY',1201,170.5,1.75,{a:'left'});t('Supported',1201,181,1.75,{a:'left'});
  g.lineWidth=.32;g.beginPath();g.moveTo(X(1204.5),y(188));g.lineTo(X(1204.5),y(289));g.lineTo(X(1214),y(293));g.stroke();g.beginPath();g.roundRect(X(1215),y(249),X(1256)-X(1215),y(337)-y(249),[3.4,1.8,1.8,3.4]);g.stroke();
  t('MULTI-VIEW',855,343.5,1.95);L(908,936,343);t('SCALER',967.5,343.5,1.95);L(999,1027,343);t('PREVIEW',1084,343.5,1.95);t('PROGRAM',1160.5,343.5,1.95);L(1211,1356,343);t('SCALER',1390,343.5,1.95);L(1424,1567,343);
  box('OUTPUT',822,1194,360);box('INPUT',1211,1568,360,1);
  t('POWER',390,360);t('LAN CONTROL',492,360);t('USB HOST',614,360);t('USB STREAM',746,360);t('DC IN',293,341);t('13V',207,286,1.75,{a:'left'});L(229,245,284,.25);for(const a of [229,235.5,242])L(a,a+3.5,288,.25);
  g.lineWidth=.28;for(const [x,c] of [[214,0],[256,1]]){g.beginPath();g.moveTo(X(x-7),y(301));g.lineTo(X(x),y(294));g.lineTo(X(x+7),y(301));g.lineTo(X(x),y(308));g.closePath();g.stroke();L(x-3,x+3,301,.28);if(c)g.fillRect(X(x)-.14,y(298),.28,y(304)-y(298))}L(221,228,301,.28);g.beginPath();g.arc(X(235),y(301),1.15,-2.2,2.2);g.stroke();g.beginPath();g.arc(X(235),y(301),.5,0,7);g.fill();L(235,249,301,.28);
  t('(PSB-12U)',208,316,1.75,{a:'left'});['USE Roland','PSB-12U','ADAPTOR','ONLY'].forEach((s,i)=>t(s,208,330.5+10*i,1.75,{a:'left'}));
  t('10 mm',99,294.5,1.75);t('Max.',99,305,1.75);const tri=(x,p,d)=>{g.beginPath();g.moveTo(X(x),y(p));g.lineTo(X(x+7*d),y(p-4.5));g.lineTo(X(x+7*d),y(p+4.5));g.fill()};tri(69,268,1);tri(69,306,1);tri(1638,268,-1);tri(1638,306,-1);
  g.beginPath();g.arc(X(89),y(269),1.05,Math.PI/2,-Math.PI/2);g.fill();for(let i=0;i<7;i++)g.fillRect(X(91+3*i),y(265),.32,y(274)-y(265));L(84,112,282,.25);for(const a of [84,112])g.fillRect(X(a)-.12,y(278),.25,1.5);
  g.lineWidth=.3;g.beginPath();g.moveTo(X(145),y(228));g.lineTo(X(145),y(241));g.moveTo(X(135),y(241));g.lineTo(X(156),y(241));for(const a of [137,145,154]){g.moveTo(X(a),y(241));g.lineTo(X(a-4),y(249))}g.stroke();g.beginPath();g.arc(X(145),y(210.5),4,0,7);g.fill()
 },0,32.5);
 /* HDMI sockets stand upright, the slanted side to the left */
 const hdmi=(id,x)=>{const g=new T.Group,i=P.hdmi();i.rotation.z=-Math.PI/2;g.add(i);put(rf,P.cross(2.9),-x,31.4,0);rp(g,x,18.5,.05);k.part(id,g)};
 for(let i=0;i<5;i++){hdmi(i==4?'in5':'in',-135+15*i);hdmi('o'+(i+1),-60+15*i)}
 for(const [x,h] of [[-129.6,58],[0.2,58],[130.3,58],[-151.2,49],[151.2,49],[34.8,34],[55,53.9],[61,34],[81,53.9],[114.1,44.6]])rp(P.cross(3),x,h);
 {const v=new T.Group;for(let i=0;i<30;i++)put(v,rb(2,7,.12,.99,HOLE),-(-140.1+5.003*i),49.4,0);put(rf,v,0,0,0);k.part('vrear',v)}
 {const g=P.usbc();const w=new T.Group;w.add(g);rp(P.cross(1.9),21,17.5);rp(w,21,13);k.part('usbs',w)}
 {const g=new T.Group;g.add(rb(16,9,.15,.6,HOLE));put(g,P.fr(15.2,8,1.6,.55,.8,CHR),0,0,.05);put(g,rb(12.6,5.2,.15,.3,HOLE),0,0,.1);put(g,bx(11.2,2,1.4,k.mat('#17181a',{roughness:.5})),0,1.1,.2);rp(g,47,13.7);k.part('usbh',g)}
 {const g=P.rj45(false),w=new T.Group,n=g.children.length;g.children[n-1].visible=g.children[n-2].visible=false;w.add(g);g.scale.set(.93,1.26,1);rp(w,71.1,16.9);k.part('lan',w)}
 {const g=new T.Group;g.add(rb(9.4,14.4,.5,.8,HOLE));const r=pl([[-6.4,0],[6.4,0],[6.4,2.4],[0,1.5],[-6.4,3.6]],7.2,RUB,.25),w=new T.Group;r.rotation.set(Math.PI/2,Math.PI/2,0);const a=new T.Group;a.add(r);a.rotation.z=0;put(w,a,-3.6,0,.4);g.add(rb(7.4,12.6,2.4,.6,RUB,.6));rp(g,91.1,15.1);k.part('power',g)}
 {const g=new T.Group;g.add(rg(4.8,2.9,1.3,BODY2));g.add(cy(2.9,.12,HOLE));put(g,cy(1,1.1,RUB),0,0,.1);put(g,cy(.5,.1,NI),0,0,1.2);rp(g,110.1,16.4);k.part('dc',g)}
 /* 3-hole XLR sockets with a push latch on top */
 for(const x of [45,71]){const g=new T.Group;g.add(rg(11,9.4,2.2,BODY2));put(g,rg(10.3,9.6,.5,k.mat('#26282a',{roughness:.4})),0,0,2.2);g.add(cy(9.4,.6,GLOSS));put(g,cy(8.7,1,BODY2),0,0,.6);for(const [a,b] of [[-4,.2],[4,.2],[0,-3.8]])put(g,cy(1.4,.12,HOLE),a,b,1.58);
  const L=k.mat('#c3c6c7',{metalness:.6,roughness:.38});put(g,pl([[-3,8.8],[3,8.8],[3.3,10.8],[5.2,12],[5.2,14.4],[3.9,15.8],[-3.9,15.8],[-5.2,14.4],[-5.2,12],[-3.3,10.8]],3.2,L,.4),0,0,.6);put(g,P.text('PUSH',2.1,{color:'#8b8f91'}),0,13.8,3.85);rp(g,x,43.8);k.part('ain',g)}
 for(const [x,c] of [[121.2,'#8a0400'],[107,'#e6e6e1']]){const g=new T.Group;g.add(cy(5.4,.7,GLOSS));put(g,rg(4.4,3.7,1.2,NI),0,0,.7);put(g,rg(4.15,3.45,6.4,CHR),0,0,.5);put(g,cy(3.45,.2,HOLE),0,0,.5);put(g,rg(3.4,1.75,5.6,k.mat(c,{roughness:.85,metalness:0})),0,0,.6);put(g,cy(1.75,.3,HOLE),0,0,.7);put(g,rg(1.7,1.35,4.8,NI),0,0,.7);rp(g,x,37.8);k.part('aout',g)}
 {const g=new T.Group,w=P.cross(2.9);w.traverse(o=>{if(o.isMesh&&o.material!==HOLE)o.material=NI});put(g,w,0,0,.5);rp(g,139.2,35.6);k.part('gnd',g)}
 /* cable holder: a clear strap bent into a loop, held by a knurled screw */
 {const g=new T.Group,CL=new T.MeshPhysicalMaterial({color:'#eef1f2',transparent:true,opacity:.42,roughness:.18,metalness:0,side:T.DoubleSide,depthWrite:false}),pts=[];for(let i=0;i<=22;i++){const a=(-205+250*i/22)*Math.PI/180;pts.push([14.6+3.7*Math.cos(a),6.2+3.7*Math.sin(a)])}
  put(g,rb(15.2,9.4,1.2,.8,CL,.2),2.2,0,0);const st=[];[[9.4,1.2],...pts].forEach(p=>st.push(p));const v=[];for(let i=0;i<st.length-1;i++){const [a,b]=st[i],[c,d]=st[i+1];for(const [x,y,z] of [[a,-4.7,b],[c,-4.7,d],[c,4.7,d],[a,-4.7,b],[c,4.7,d],[a,4.7,b]])v.push(u(x),u(y),u(z))}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();g.add(new T.Mesh(ge,CL));
  put(g,cy(1.9,1.4,NI),0,0,1.2);put(g,cy(5,6,NI,{seg:48}),0,0,2.4);for(let i=0;i<40;i++){const a=i/40*6.2832,r=bx(.32,.32,5.6,k.mat('#8f9192',{metalness:.9,roughness:.4}));put(g,r,Math.cos(a)*5,Math.sin(a)*5,2.6)}put(g,rg(4.4,3.9,.15,k.mat('#8f9192',{metalness:.8,roughness:.4})),0,0,8.4);
  g.scale.x=-1;rp(g,151.3,39.3);k.part('hook',g)}
 P.backlight(root);P.finish(root);
}
