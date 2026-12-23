/* Roland VR-1HD in 3D. All numbers are millimetres. Scale: 1/35 unit per mm, so 314 x 169 mm, 66 mm high with feet and knobs.
   The case was measured in Roland's scale drawing (dimensions.pdf: 314 wide, 48.3 high at the back, 34.7 at the front, feet 7.5), the top panel in the product photo from above (4.6146 px per mm), the rear and the left side in the photos of those sides.
   X = from the left edge (0 to 314), Y = from the rear edge towards you (0 to 164), H = height above the bottom plate. */
function buildVR1HD(k){
 const s=1/35,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.55,0),MX=157,MY=82;let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#111112',.7,.1),WHITE=k.mat('#cfcfcd',{roughness:.55,metalness:0}),SIL=k.mat('#929394',{roughness:.62,metalness:.25}),STR=k.mat('#2f2d34',{roughness:.7,metalness:.12}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#121213',.55,.16),GLOSS=dk('#08090a',.3,.2),PLB=dk('#17181a',.6,.13),GRY=k.mat('#4c4c4b',{roughness:.6,metalness:.05}),SCR=k.mat('#9a938a',{metalness:.7,roughness:.42}),CHR=P.CHR,NI=P.NI,INK='#38383a';
 const on=[];k.screens.push(S=>{cur=S;const L=VR1.lights(S);on.forEach(f=>f(L,S))});const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 const prof=(pts,x0,w,m,b=.3)=>{const o=k.ext(new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};
 const arc=(cy_,ch,r,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cy_+r*Math.sin(t),ch+r*Math.cos(t)]});
 /* ---------- case ---------- */
 const A0=.0866,Ht=y=>48.3-.0866*(y-4),front=h=>155+(h-1.9)*.306;
 /* corners: rear top, front top, front bottom, rear bottom */
 const RT=(r,d=0)=>arc(.35+r+d,47.9-r-d,r,-1.6,A0),FT=(r,d=0)=>arc(163.9-r-d,Ht(163.9-r)-r/Math.cos(A0)-d,r,A0,1.87);
 const OUT=[[4,0],...arc(4.6,2.8,2.8,Math.PI,Math.PI*1.5,5),...RT(3.6),...FT(3.6),[front(3),3],[154.2,.6],[152.8,0]];
 prof([[2.4,.4],[1.6,1.2],[1.3,40],[6,46.4],[160,33],[162,30],[front(17)-.9,17],[front(1.4)-.9,1.4],[153,.4]],7.2,299.6,BODY,.2);
 prof([[1.3,34.4],[.45,34.4],...RT(3.6),...FT(3.6),[front(17),17],[front(17)-1.6,17.4],[161.2,30.4],[159.5,33.2],[5,46.4],[1.7,43]],7.4,299.2,WHITE,.12);
 /* side cheeks. Upper part flush, lower part set back 4 mm, with a sloping band between them. Points: photo of the left side (8.88 px per mm), drawing for the right side (8.49 px per mm) */
 const L2=a=>a.map(([x,y])=>[(x-25)/8.88,(485-y)/8.88]),R2=a=>a.map(([x,y])=>[(x-283)/8.49,(y-224)/8.49]);
 const lu=L2([[30,347],[180,345],[197,340],[210,328],[322,172],[345,147],[372,136],[402,133],[760,159],[1120,185],[1150,195],[1175,216],[1262,360],[1424,360]]),ll=L2([[32,390],[208,390],[224,387],[236,376],[338,212],[356,192],[376,183],[402,180],[740,204],[1090,228],[1118,238],[1140,254],[1236,404],[1411,403]]);
 const ru=R2([[293,355],[452,353],[462,362],[552,500],[580,528],[612,549],[652,558],[980,528],[1310,500],[1362,480],[1394,448],[1455,352],[1464,341],[1630,339]]),rl=R2([[295,315],[452,325],[470,338],[534,430],[592,492],[616,509],[652,516],[980,487],[1310,458],[1345,444],[1364,420],[1418,361],[1450,320],[1617,297]]);
 const cheek=(X,dir,up,lo)=>{const d=t=>X+dir*t,sl=(pts,a,w,m,b)=>prof(pts,Math.min(d(a),d(a+w)),w,m,b);
  sl(OUT,4,3.4,SIL,.25);sl([...up.slice().reverse(),...RT(3.6),...FT(3.6)],0,4.4,SIL,.25);
  const v=[],q=(a,b,c,e)=>{for(const p of [a,b,c,a,c,e])v.push(u(p[2]-MX),u(p[1]),u(p[0]-MY))};for(let i=0;i<up.length-1;i++){const a=[...up[i],d(.15)],b=[...up[i+1],d(.15)],c=[...lo[i+1],d(3.95)],e=[...lo[i],d(3.95)];q(a,b,c,e)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=(dir>0?STR:SIL).clone();m.side=T.DoubleSide;const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;root.add(o)};
 cheek(0,1,lu,ll);cheek(314,-1,ru,rl);
 const F=k.face(root,'left'),L=k.face(root,'front',u(4-MX),0,0),Lo=k.face(root,'front',u(-MX),0,0),Ro=k.face(root,'rear',u(MX),0,0),R=k.face(root,'rear',u(310-MX),0,0);
 const hex=(r=2.7,h=1.4)=>{const g=new T.Group;g.add(cy(r,h,SCR,{top:r*.9}));put(g,cy(r*.45,.05,HOLE,{seg:6}),0,0,h);return g};
 const csk=()=>{const g=new T.Group;g.add(rg(3.2,2.7,.1,k.mat('#6e6d6c')));g.add(cy(2.7,.35,k.mat('#c3c2c0',{metalness:.5,roughness:.4})));put(g,cy(1.2,.05,HOLE,{seg:6}),0,0,.35);return g};
 for(const [x,y] of L2([[102,110],[1420,228]]))put(Lo,csk(),x-MY,y,0);for(const [x,y] of L2([[133,438],[1301,440]]))put(L,csk(),x-MY,y,0);
 for(const [y,h] of R2([[358,580],[1614,470]]))put(Ro,csk(),MY-y,h,0);for(const [y,h] of R2([[386,267],[1504,267]]))put(R,csk(),MY-y,h,0);
 /* the hollow on the right side with 15 slots */
 {const g=new T.Group,q=pl(R2([[548,386],[540,398],[592,490],[616,508],[652,515],[1310,457],[1345,443],[1382,392],[1376,375]]).map(([y,h])=>[MY-y,h]),.1,k.mat('#2a2a2c',{roughness:.8}));g.add(q);for(let i=0;i<15;i++){const o=rb(1.9,7.4,.1,.94,HOLE);o.rotation.z=.07;const [y,h]=R2([[667.5+42.6*i,449-2.15*i]])[0];put(g,o,MY-y,h,.1)}put(R,g,0,0,.03);k.part('vents',g)}
 /* front: 50 slots and three screws; rear: 35 slots */
 {const gf=k.group(root,0,u(8.5),u(front(8.5)-MY-.8));gf.rotation.x=Math.atan(.306);const f=k.face(gf,'left'),v=new T.Group;for(let i=0;i<50;i++)put(v,rb(2.2,6.2,.12,1.05,HOLE),-122.5+5*i,3.6,.05);put(f,v,0,0,0);k.part('vents',v);const gw=k.group(root,0,u(20.7),u(front(20.7)-MY));gw.rotation.x=Math.atan(.306);const w=k.face(gw,'left');for(const x of [16.4,157,297.6])put(w,hex(),x-MX,0,0)}
 const bf=k.face(root,'bottom');for(const x of [28.9,282.8])for(const y of [24.7,134.4]){const g=new T.Group;g.add(cy(11,4.7,RUB,{top:9.9}));put(g,cy(9,2.8,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.7);put(bf,g,x-MX,y-MY,0)}

 /* ---------- printing ---------- */
 const sheet=(f,w,h,z,c0,q,x0,y0,draw)=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,x0,y0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle=c0;draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 /* s, middle x, middle y, capital height, width: all in the units of the sheet */
 const tx=(g,s,x,y,h,w,o={})=>{g.save();if(o.c)g.fillStyle=o.c;g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(w)g.scale(w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};

 /* ---------- top panel. px = position in the photo from above ---------- */
 const CO=Math.cos(A0),K=4.6146,top=k.group(root,0,u(Ht(MY)+.02),0);top.rotation.x=A0;const tf=k.face(top,'top'),X=p=>(p-31)/K,Y=p=>(p-25)/K+.2,tp=(o,x,y,z=0)=>put(tf,o,X(x)-MX,(MY-Y(y))/CO,z);
 sheet(tf,298,158/CO,.1,INK,7,0,(MY-82)/CO,g=>{g.scale(1/K,1/K/CO);g.translate(-(8*K+31),-(3-.2)*K-25);
  const t=(s,x,y,h=10,w,o)=>tx(g,s,x,y,h,w,o),l=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()};g.lineWidth=1.6;
  t('AV STREAMING MIXER',1128,99,13,217);t('VR-1HD',1306,95,21,121);t('MIC 1',200,237,13,47);t('AUDIO EFFECTS',505,168,13,133);l([336,180.5],[676,180.5]);
  [[1,367],[2,459],[3,551],[4,644]].forEach(([n,x])=>t(n,x,199,10));t('VOICE',367,273,9.5,38);t('CHANGER',367,285.5,9.5,62);t('BGM',459.5,273,9.5,30);t('SE',552,273,9.5,14);t('REVERB',644,273,9.5,49);
  t('SETUP',889,168,13,53);g.beginPath();g.roundRect(762,181,255,123,5);g.stroke();t('MENU',824,273,9.5,39);t('VALUE/(PUSH)ENTER',940,293,9.5,125);t('KEY',1092,196,13,34);
  t('AUDIO MIXER',446,330,13,119);l([169,344],[725,344]);for(const [x,a] of [[202,1],[317,1],[432.5,1],[557.5,1]])t('SIG/PEAK',x,362,8,57);for(const x of [272,388,503])l([x,356],[x,704]);
  for(const [x,n] of [[214.5,'MIC 1'],[330,'MIC 2'],[446,'LINE']]){t(n,x,698.5,9.5,n=='LINE'?28:36);const all=[428,441,454,460.7,467,473,478.3,483.6,490,496,503,515,528,540.7,553.5,565.7,578,590,603,615,626.5,636.6];all.forEach(y=>{const b=[428,478.3,636.6].includes(y),sh=y==565.7||y==590;g.fillRect(x-32.5,y-(b?1.1:.6),sh?11.5:23.5,b?2.2:1.2);g.fillRect(sh?x+21:x+9,y-(b?1.1:.6),sh?11.5:23.5,b?2.2:1.2)})}
  t('USB STREAM',570,456.5,10,82);t('PHONES',681,456.5,10,52);t('LEVEL SETUP',570,560,9.5,81);t('MAIN',681,683,10,37);const dot=(x,y)=>{g.beginPath();g.arc(x,y,2,0,7);g.fill()};for(const [x,y,b] of [[570.5,412,1],[681,412,0],[681.5,639,1]]){dot(x-19,y+31.5);dot(x+19,y+31.5);if(b)dot(x+34.5,y-9)}
  t('L',660.5,470,7.5);t('R',702.5,470,7.5);[['0',486.5],['-6',512],['-20',537.5],['-30',563],['-50',588.5]].forEach(([n,y])=>t(n,681,y,8));
  t('SCENE',1075,330,13,54);g.beginPath();g.moveTo(763,481);g.lineTo(763,348);g.quadraticCurveTo(763,344,767,344);g.lineTo(1336,344);g.stroke();t('SCENE EDIT',824,449,9.5,73);'ABCDE'.split('').forEach((c,i)=>t(c,940+90*i,370,10));['PinP 1','PinP 2','SPLIT 1','SPLIT 2','SPLIT 3'].forEach((c,i)=>{const x=940+90*i;t(c,x,478,8.5,i<2?33:39);g.strokeRect(x-15.5,451.5,31,17);if(i==0)g.fillRect(x-1,458,13,8);if(i==1)g.fillRect(x-12,454,13,8);if(i==2)g.fillRect(x-15,452,15,16);if(i==3)g.fillRect(x-15,452,30,8);if(i==4)g.fillRect(x,452,15,16)});
  t('AUTO SW',824,518,13,83);l([763,687],[763,531],[874,531]);t('INPUT',1119,518,13,52);l([886,687],[886,531],[1336,531]);[1,2,3].forEach((n,i)=>t(n,967+152.5*i,551,10));
  /* two overlapping frames with an arrow round them */
  g.strokeRect(813.5,645,24,14.5);g.save();g.fillStyle='#d9d9d8';g.fillRect(822,649,23.5,14);g.restore();g.strokeRect(822,649,23.5,14);g.beginPath();g.moveTo(820,662);g.bezierCurveTo(800,663,794,656,804,653);g.stroke();g.beginPath();g.moveTo(803,649.5);g.lineTo(812,652);g.lineTo(804,656);g.fill()});

 /* a lit key in a grey frame: x0..y1 = outer edge of the frame, border = width of the frame, in photo pixels */
 const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,4,32,32,46);q.addColorStop(0,'#fff');q.addColorStop(.55,'#f0f0f0');q.addColorStop(1,'#bdbdbd');g.fillStyle=q;g.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:glow,toneMapped:false}))};
 const btn=(id,key,x0,y0,x1,y1,H=2.5,bd=1.45)=>{const w=(x1-x0)/K,h=(y1-y0)/K/CO,cx=(x0+x1)/2,cy_=(y0+y1)/2;tp(P.holed(P.shape(P.rr(w,h,1.6)),[P.rr(w-2*bd+.3,h-2*bd+.3,.9).reverse()],.9,GRY,.18),cx,cy_);tp(rb(w-2*bd+.4,h-2*bd+.4,.08,.6,HOLE),cx,cy_);
  const g=new T.Group,W=w-2*bd,Q=h-2*bd,cap=rb(W,Q,H,.9,k.mat('#a6a6a6',{roughness:.4,metalness:0}),.45);g.add(cap);const f=face(W-.9,Q-.9,.55);put(g,f,0,0,H+.02);tp(g,cx,cy_,.05);k.part(id,g,{press:1});on.push((L,S)=>{const c=col(lit(L[key],S));f.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.42)});return g};
 for(let i=0;i<4;i++)btn('fxb','fx'+(i+1),336+92.3*i,213,399+92.3*i,260);btn('menub','menu',793,213,856,260);btn('keyb','key',1061,213,1124,260);btn('sedit','sedit',793,389,856,436);btn('lset','lset',539,500,602,546);btn('auto','auto',793,587,856,634);
 for(let i=0;i<5;i++)btn('scene','s'+'ABCDE'[i],904+90*i,384,977+90*i,440);for(let i=0;i<3;i++)btn('input','i'+(i+1),905+152.6*i,565,1029+152.6*i,656,2.8,1.35);
 /* ON AIR: key between two raised metal guards */
 {const g=new T.Group,W=32.1,H=20.7/CO,G=k.mat('#6f6e6c',{roughness:.5,metalness:.5});tp(rb(W,H,.9,.5,G,.2),1254,236.5);for(const q of [-1,1]){const pts=[[-H/2+.3,.8],[-H/2+2.3,3.6],[H/2-2.3,3.6],[H/2-.3,.8]],o=k.ext(new T.Shape(pts.map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(2.2),G,u(.25));o.rotation.set(Math.PI/2,Math.PI/2,0);const w=new T.Group;w.add(o);o.position.x=u(-1.1);tp(w,1254+q*62.5,236.5)}
  tp(rb(25,17.4/CO,.1,.5,HOLE),1254,236.5,.85);const cap=rb(24.4,16.9/CO,2.6,.8,k.mat('#a6a6a6',{roughness:.35,metalness:0}),.45);g.add(cap);const f=face(23.6,16.1/CO,.6);put(g,f,0,0,2.62);const c=document.createElement('canvas');c.width=460;c.height=120;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const dr=()=>{q.clearRect(0,0,460,120);q.fillStyle='#160606';q.textAlign='center';q.textBaseline='middle';q.font='700 96px Barlow,Arial,sans-serif';q.save();q.translate(230,64);q.scale(430/q.measureText('ON AIR').width,1);q.fillText('ON AIR',0,0);q.restore();t.needsUpdate=true};dr();document.fonts?.load?.('700 44px Barlow').then(()=>{dr();k.screens.forEach(f=>f(cur))});
  const tt=flat(new T.PlaneGeometry(u(19.2),u(5)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));tt.raycast=()=>{};put(g,tt,0,0,2.7);tp(g,1254,236.5,.9);k.part('onair',g,{press:1});on.push((L,S)=>{const c=col(lit(L.onair,S));f.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.42)})}
 /* lights */
 const led=(id,x,y,w,h,fn)=>{const g=new T.Group;g.add(rb(w+.4,h+.4,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w),u(h),u(.12)),ink('#3d3f42'));put(g,o,0,0,.08);tp(g,x,y,.06);k.part(id,g);if(fn)on.push((L,S)=>o.material.color.copy(col(fn(L,S))))};
 for(const x of [245,360.5,476,600.5])led('sig',x,361.5,3.7,1.9);led('aind',824.5,552.5,3.9,1.9,L=>L.aind);for(const x of [660.5,702.5])for(const y of [486,511.5,537,562.5,588])led('meter',x,y,2.1,3.6);
 /* knobs */
 const knob=(id,x,y,h,R,tb,tt,mark,ix)=>{const g=new T.Group,p=[[0,.2],[R,.2],[R,1],[R-.7,1.7],[tb,2.2],[(tb+tt)/2,h*.55],[tt,h-1],[tt-.25,h-.3],[tt-.9,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);
  if(mark){const w=ink('#ececec');put(g,flat(new T.PlaneGeometry(u(.75),u(tt-.8)),w),0,(tt-.8)/2+.6,h+.04);const o=flat(new T.PlaneGeometry(u(.75),u(h-3.4)),w.clone());o.material.side=T.DoubleSide;o.rotation.x=Math.PI/2-Math.atan2(tb-tt,h-3);put(g,o,0,(tb+tt)/2+.12,h/2+.7)}
  tp(g,x,y,.03);k.part(id,g,{turn:1,at:[0,0,u(h)]});if(ix!=null)on.push((L,S)=>{g.rotation.z=(150-300*((S.kn||[])[ix]||0))*Math.PI/180})};
 knob('value',940,236.5,12.9,8.6,7.3,6.6);knob('usbk',570.5,412,14,6.4,5.6,4.9,1,0);knob('phk',681,412,14,6.4,5.6,4.9,1,1);knob('maink',681.5,639,14,6.4,5.6,4.9,1,2);
 /* faders */
 const cap=()=>{const g=new T.Group,W=10.6,pts=[[-11.6,1],[-11.6,3.4],[-10,7.2],[-8,7.6],[-4,6],[-1.2,5.2],[1.2,5.2],[4,6],[8,7.6],[10,7.2],[11.6,3.4],[11.6,1]],b=k.ext(new T.Shape(pts.map(([a,c])=>new T.Vector2(u(a),u(c)))),u(W),RUB,u(.6));b.rotation.set(Math.PI/2,Math.PI/2,0);b.position.x=u(-W/2);const w=new T.Group;w.add(b);g.add(w);
  put(g,flat(new T.BoxGeometry(u(W+.15),u(1),u(.2)),ink('#f2f2f0')),0,0,5.25);for(const q of [-1,1])put(g,flat(new T.BoxGeometry(u(.12),u(1),u(4)),ink('#f2f2f0')),q*(W/2+.03),0,3.2);put(g,rb(3,3,4,.4,HOLE),0,0,-2.8);return g};
 [214.5,330,446].forEach((x,i)=>{tp(rb(3.7,54/CO,.12,.1,HOLE),x,532);const g=cap();tp(g,x,478,.15);on.push((L,S)=>{const f=S.fd?S.fd[i]:0;g.position.y=u((MY-Y(636.6-208.6*f))/CO)});k.part('fader',g,{at:[0,0,u(7)]})});
 /* combo jack: takes an XLR and a 6.3 mm plug. The pin holes: 1 and 2 at the sides, 3 at the bottom */
 const combo=(plate)=>{const g=new T.Group,q=new T.Group;if(plate){g.add(rb(30.2,32.9,1.4,3,PLB,.3));put(q,rg(12.2,10.6,1.2,PLB),0,0,0);put(g,q,-.1,0,1.4)}else{g.add(rg(12.4,11.2,1.6,PLB));for(const [x,y] of [[-9.9,11.1],[9.9,-11.5]])put(g,cy(4,1.5,PLB),x,y,0);g.add(q)}
  const z=plate?0:.3;put(q,cy(10.7,.25,HOLE),0,0,z);put(q,rg(10.7,8.7,.7,GLOSS),0,0,z);put(q,cy(7.6,1.3,PLB),0,0,z+.1);put(q,cy(3.3,.06,HOLE),0,0,z+1.4);const sg=plate?-1:1;for(const [x,y] of [[-4.6,.2],[4.6,.2],[0,-4.6]]){const w=new T.Group;w.add(cy(1.35,.06,HOLE));const b=bx(x?3:1.9,x?1.9:3,.06,HOLE);put(w,b,-Math.sign(x)*1.5,y<-1?1.5:0,0);put(q,w,x*sg,y*sg,z+1.41)}put(q,bx(4.4,1.3,.5,plate?PLB:P.GOLD),0,-9*sg,z+.2);return g};
 {const g=combo(1);tp(g,201.5,143);k.part('mic1',g);tp(P.cross(2.8),158,90,1.4);tp(P.cross(2.8),248,197,1.4)}

 /* ---------- left side ---------- */
 const lp=(o,x,y,z=0)=>{const [a,h]=L2([[x,y]])[0];put(L,o,a-MY,h,z)};
 sheet(L,164,50,.32,'#3f3f3f',9,0,25,g=>{g.scale(1/8.88,1/8.88);g.translate(-25+(164.2-164)/2*8.88,-(485-50*8.88));const t=(...a)=>tx(g,...a);t('MIC 1/2',365,314,16,94);t('OFF',341,340,12,30);t('ON',387,340,12,24);t('PHANTOM +48V',368,445,17,188);t('MIC 2',538,445,17,66);t('LINE IN',744,445,17,84);t('LINE OUT',868,445,17,113);t('PHONES',1081,443,17,103);t('L',678,244,15);t('L',935,244,15);t('R',679,369,15);t('R',937,369,15)});
 {const g=combo(0);lp(g,539,294);k.part('mic2',g);lp(P.cross(2.9),451,193,1.5);lp(P.cross(2.9),628,396,1.5)}
 {const g=new T.Group;g.add(rb(11.7,5.6,.5,.4,SIL,.2));put(g,rb(6.4,4.9,.1,.2,HOLE),0,0,.48);const q=new T.Group;q.add(bx(3,4.6,1.7,RUB));for(let i=0;i<4;i++)put(q,bx(.3,4.6,.3,k.mat('#4a4b4d')),-1.1+.7*i,0,1.7);put(g,q,-1.5,0,.4);on.push((L,S)=>{q.position.x=u(S.ph?1.5:-1.5)});lp(g,367,381);k.part('phantom',g,{at:[0,0,u(2)]})}
 const rca=(c,x,y,id)=>{const g=new T.Group;g.add(rg(5.9,4.9,1,GLOSS));put(g,cy(5,.1,HOLE),0,0,.1);put(g,rg(4.2,3.6,6.3,CHR),0,0,.2);put(g,rg(3.55,1.9,5.6,dk(c,.45,.15)),0,0,.3);put(g,cy(1.9,.2,HOLE),0,0,.4);put(g,rg(1.75,1.35,5.2,NI),0,0,.4);lp(g,x,y);k.part(id,g)};
 rca('#d6d6d0',745,242,'linein');rca('#8a0f0a',744,366,'linein');rca('#d6d6d0',869,242,'lineout');rca('#8a0f0a',869,366,'lineout');for(const x of [807,931])lp(P.cross(3.1),x,305);
 {const g=new T.Group;g.add(rg(5.6,3.2,.35,GLOSS));put(g,rg(3.2,1.85,1.6,CHR),0,0,0);put(g,cy(1.85,.1,HOLE),0,0,.2);lp(g,1080,366);k.part('phones',g)}

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(1.2-MY)),KR=4.684,rx=p=>(p-14)/KR-MX,rh=p=>(294-p)/KR,rp=(o,x,y,z=0)=>put(rf,o,rx(x),rh(y),z),rw=k.face(root,'right',0,0,u(.4-MY));
 {const v=new T.Group;for(let i=0;i<35;i++)put(v,rb(2.1,6.8,.12,1,HOLE),rx(326.5+23.47*i),rh(159.5),.03);put(rf,v,0,0,0);k.part('vents',v)}
 for(const x of [90.5,745.5,1405])put(rw,hex(2.6,1.3),rx(x),rh(114),0);
 sheet(rf,298,33.6,.14,'#c9cbcb',9,0,16.8,g=>{g.scale(1/KR,1/KR);g.translate(-14-8*KR,-(294-33.6*KR));const t=(...a)=>tx(g,...a),l=(a,b,y)=>g.fillRect(a,y-.7,b-a,1.4);t('(PSB-7U)',178,197.5,7.5,46);t('DC IN',180,268,9,35);t('ON',239,216.5,8,15);t('OFF',265.5,216.5,8,22);t('POWER',254,268,9,47);t('USB STREAM',337,268,9,83);t('MAIN',431,268,9,35);t('(MENU)',538,220,7,37);t('MONITOR',539,268,9,64);t('THRU',659,268,9,36);t('3',789,216,9.5);t('2',897,216,9.5);t('1',1003,216,9.5);t('VIDEO INPUT',874,268,9,80);l(730,829,268.5);l(918,1018,268.5);t('USB MEMORY',1084,268,9,90);t('SER. NO.',1227,147,7.5,50);
  t('MODEL: VR-1HD',1303,187,7.8,92);l(1257,1424,174.5);t('MADE IN JAPAN',1303,198,7.8,92);l(1257,1424,216.5);
  g.beginPath();g.moveTo(708,239);g.lineTo(717,234.5);g.lineTo(717,243.5);g.fill();g.lineWidth=1.3;g.strokeStyle='#c9cbcb';g.beginPath();g.moveTo(108,249);g.lineTo(108,259);g.moveTo(98,259);g.lineTo(119,259);for(const x of [99,108,117]){g.moveTo(x,259);g.lineTo(x-5,268)}g.stroke()});
 {const g=new T.Group;g.add(cy(2.6,.9,CHR,{top:2.3}));put(g,bx(2.9,.6,.1,HOLE),0,0,.9);put(g,bx(.6,2.9,.1,HOLE),0,0,.9);rp(g,110,238,.1);k.part('gnd',g)}
 {const g=new T.Group;g.add(rb(9.2,11.2,.5,.4,GLOSS,.15));put(g,rg(4.4,3,.4,PLB),0,.6,.5);put(g,cy(3,.1,HOLE),0,.6,.5);put(g,cy(.9,2,CHR),0,.6,.2);rp(g,179.5,234);k.part('dc',g)}
 {const g=new T.Group;g.add(rb(6.4,3.8,.1,.2,HOLE));const q=new T.Group;q.add(bx(2.9,3.3,1.7,RUB));for(let i=0;i<4;i++)put(q,bx(.3,3.3,.25,k.mat('#4a4b4d')),-1.05+.7*i,0,1.7);put(g,q,-1.5,0,.1);on.push((L,S)=>{q.position.x=u(S.pw===0?1.5:-1.5)});rp(g,252,235.5);k.part('power',g,{at:[0,0,u(2)]})}
 {const g=new T.Group,B=dk('#0b3f96',.45,.15),W=k.mat('#b9bbbd',{metalness:.8,roughness:.35});g.add(rb(11.4,12.6,.15,.3,HOLE));g.add(P.holed(P.shape(P.rr(11,12.2,.4)),[[[-4.4,-5],[4.4,-5],[4.4,2.6],[2.6,5],[-2.6,5],[-4.4,2.6]].reverse()],1,W,.1));g.add(pl([[-4.4,-5],[4.4,-5],[4.4,2.6],[2.6,5],[-2.6,5],[-4.4,2.6]],.2,k.mat('#0c2347')));put(g,rb(5.6,3.2,.9,.2,B),0,-1.9,.1);put(g,rb(4.4,1.7,.9,.2,B),0,2.6,.1);for(const x of [-1.3,1.3])put(g,bx(.9,.2,.75,P.GOLD),x,-3.6,.1);rp(g,337.5,228.5);k.part('usbs',g)}
 for(const [id,x] of [['main',431],['monitor',539],['thru',659],['vin',767],['vin',874],['vin',982]]){const h=P.hdmi();rp(h,x,241);k.part(id,h);rp(P.cross(2.5),x-1,202)}
 {const g=new T.Group;g.add(rb(14.6,6.6,.1,.6,HOLE));g.add(P.fr(14.2,6.2,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.9,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.25,.1);for(const x of [-3.4,3.4])put(g,bx(2.2,.5,.9,NI),x,-2.5,.1);rp(g,1084,239);k.part('usbm',g);rp(P.cross(2.7),1085,213)}
 {const g=new T.Group;g.add(rb(24.6,9.6,5.4,.6,PLB,.3));put(g,P.cross(3.2),0,-.4,5.4);put(g,rb(3,7,3,1.3,PLB,.2),.4,-5.6,.2);rp(g,237,172);k.part('hook',g)}
 for(const [x,y] of [[75,179],[1212,176],[1401,175],[1423,235]])rp(P.cross(2.9),x,y);
 P.backlight(root);P.finish(root);
}
