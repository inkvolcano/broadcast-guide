/* Copy of case.js in datavideo-se2850: the two parts that the Datavideo SE-2800, SE-2850 and SE-3200 share: a keyboard and a main unit of two rack units. Millimetres, scale 1/40 unit per mm.
   Sizes: dimension drawings (SE-2850 page 71, SE-3200 page 101): keyboard 432.6 x 313.3 x 71.4 mm, main unit 432.4 x 250.7 x 88 mm, feet 5 mm.
   Keyboard: X = from the middle, d = distance from the front edge along the panel, n = height above the panel, measured in the side view.
   The main unit stands behind the keyboard so that both show; in use you can put it anywhere. */
function SECase(k,o={}){
 const s=1/40,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,0,0);
 const HOLE=new T.MeshBasicMaterial({color:'#020203',toneMapped:false}),dk=(c,r=.78,f=.12)=>{const m=P.dark(c,r,{reflectivity:f,envMapIntensity:.45});m.color.convertSRGBToLinear();return m};
 const BODY=dk('#1f2127'),BASE=dk('#1a1b20',.82),UNIT=dk('#24252d',.72),BLK=dk('#101114',.7),RUB=dk('#17181b',.9,.05),SEAM=k.mat('#0c0d11',{roughness:1,metalness:0}),STEEL=k.mat('#c9ccce',{metalness:.85,roughness:.34}),CHR=k.mat('#e6e8ea',{metalness:.95,roughness:.12});
 const col=c=>new T.Color(c).convertSRGBToLinear(),on=[];k.screens.push(S=>on.forEach(f=>f(S||{})));

 /* ---------- keyboard ---------- */
 const A=4.43*Math.PI/180,D0=155,H0=43.1,FRONT=330,kb=k.group(root,0,u(H0+D0*Math.sin(A)),u(FRONT-D0*Math.cos(A)));kb.rotation.x=-Math.PI/2+A;
 const tp=(q,x,d,z=0)=>put(kb,q,x,d-D0,z),B=new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0));
 /* a side outline [d,n] pulled out over the width, from x */
 const side=(pts,x,w,m,f=kb,b=.5)=>{const e=k.ext(k.shape(pts.map(p=>[u(p[0]),u(p[1])])),u(w),m,u(b));e.quaternion.setFromRotationMatrix(B);e.position.set(u(x),u(-D0),0);f.add(e);return e};
 const topL=[[0,-9],[0,-3.4],[.8,-1.2],[3.4,0],[256,0]];for(let i=1;i<=6;i++){const a=i/6*Math.PI/2;topL.push([256+5*Math.sin(a),5-5*Math.cos(a)])}for(let i=1;i<=6;i++){const a=i/6*Math.PI/2;topL.push([261+5*(1-Math.cos(a)),5+5*Math.sin(a)])}topL.push([300,10],[303,8.6],[310.4,.8]);
 side(topL.concat([[310.4,-8.4],[0,-12.8]]),-202,404,BODY);
 for(const q of [-1,1]){side(topL.concat([[311.4,0],[311.4,-36],[0,-12.8]]),q<0?-216.3:202.2,14.1,BODY);
  const g=topL.slice(1).concat([[311.4,0],[311.4,-36]]).map(p=>[u(q*202.1),u(p[0]-D0),u(p[1]+.05)]),c=k.cable(g,u(.35),SEAM);c.castShadow=false;kb.add(c)}
 side([[18,-12.8],[33,-40.8],[300,-60.8],[306,-60],[310.8,-55],[311.2,-8.4]],-200.2,400.4,BASE);
 for(const x of [-164,171])for(const d of [45,268]){const f=cy(12.5,5,RUB,{top:11.5});f.rotation.x=-Math.PI/2;const g=new T.Group;g.add(f);g.rotation.x=Math.PI/2-A;/* upright */const h=-40.8-(d-33)*.0749;tp(g,x,d,h-4.9)}
 for(const q of [-1,1])for(const d of [68,168,268]){const c=P.cross(2.4);c.rotation.y=q*Math.PI/2;tp(c,q*200.4,d,-28-(d-68)*.07)}
 const line=(x0,d0,x1,d1,n=0)=>{const e=bx(Math.abs(x1-x0)+.5,Math.abs(d1-d0)+.5,.08,SEAM);e.castShadow=false;tp(e,(x0+x1)/2,(d0+d1)/2,n+.02)};
 (o.lines||[]).forEach(l=>line(...l));line(-202,2.7,202,2.7,-.02);
 /* T-bar: arched cover with a slot, turning arm, handle */
 {const c=125,hc=-23.4,R=37.8,mid=97.7,arch=[];for(let i=0;i<=24;i++){const a=(i/24-.5)*2*.995;arch.push([c+R*Math.sin(a),hc+R*Math.cos(a)])}const CV=dk('#17191f',.7),q=p=>p.concat([[p[p.length-1][0],-4],[p[0][0],-4]]);
  side(q(arch),mid-16.9,14.7,CV);side(q(arch),mid+2.2,14.7,CV);side(q(arch.slice(0,4)),mid-2.3,4.6,CV);side(q(arch.slice(-4)),mid-2.3,4.6,CV);const pit=bx(4.6,58,.1,HOLE);tp(pit,mid,c,.05);
  for(const w of [-1,1]){const e=cy(12.2,3.8,CV);e.rotation.y=w*Math.PI/2;const cl=new T.Group;cl.add(e);tp(cl,mid+w*17,c,.4)}
  const bar=k.group(kb,u(mid),u(c-D0),u(hc)),AL=k.mat('#c4c7cb',{metalness:.8,roughness:.34,side:T.DoubleSide}),g=new T.Group,lt=(pts,m)=>{const e=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);e.rotation.z=-Math.PI/2;return e};
  for(const w of [-1,1])g.add(lt([[0,1.6],[9.1,1.6],[9.3,2.2],[9.3,15.8],[8.8,16.2],[8.8,16.8],[7.4,23.6],[6.4,24.5],[0,24.5]].map(([r,x])=>[r,w*x]),AL));g.add(lt([[0,-1.8],[9,-1.8],[9,1.8],[0,1.8]],k.mat('#8d9197',{metalness:.8,roughness:.3})));g.position.z=u(57.5);bar.add(g);
  const arm=k.ext(k.shape([[-3,20],[3,20],[4.4,54],[-4.4,54]].map(p=>p.map(u))),u(2.6),STEEL,u(.2));arm.quaternion.setFromRotationMatrix(B);arm.position.x=u(-1.3);bar.add(arm);k.part('tbar',bar,{at:[0,0,u(64)]});on.push(S=>bar.rotation.x=.59*(1-2*(S.bar||0)))}
 /* rear of the keyboard: position in the drawing of the SE-3200 on page 13, 4.56 px per mm */
 const kr=k.group(kb,0,u(311.2-D0),0);kr.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));
 const kx=p=>(p-991)/4.56,ky=p=>10-(p-49)/4.56,krp=(q,a,b,z=0)=>put(kr,q,kx(a),ky(b),z);

 /* ---------- main unit ---------- */
 const W=432.4,HT=88,DP=250.7,ZF=-95,mu=k.group(root,0,u(5),u(ZF));/* z = 0 is the front, -DP the rear */
 {const a=k.box(u(W-1.2),u(HT-1.2),u(DP-6),UNIT);a.position.set(0,u(HT/2),u(-DP/2-2));mu.add(a);
  /* cover: top and the upper 13 mm of the sides; front plate */
  const cv=k.box(u(W),u(1.2),u(239),UNIT);cv.position.set(0,u(HT-.6),u(-DP+119.5));mu.add(cv);for(const q of [-1,1]){const e=k.box(u(1),u(13),u(239),UNIT);e.position.set(u(q*(W/2-.5)),u(HT-6.5),u(-DP+119.5));mu.add(e);const f=k.box(u(.8),u(HT-13.6),u(DP-1),UNIT);f.position.set(u(q*(W/2-.6)),u((HT-13.6)/2),u(-DP/2));mu.add(f);
   const S=(h,r,open)=>{const g=new T.Group;if(open)g.add(cy(2,.08,HOLE));else g.add(P.cross(2.3));g.rotation.y=q*Math.PI/2;g.position.set(u(q*(W/2-(open?.15:.3))),u(h),u(-DP+r));mu.add(g)};
   [[1207,446],[1207,676],[1227,417],[1309,417],[1243,604],[1308,604],[1230,670],[1299,670],[1212,753],[1318,753]].forEach(([a,b])=>S(HT-(a-1197)/1.534,(b-378)/1.54));for(const b of [433,479,525,647,694,740])for(const a of [1230,1299])S(HT-(a-1197)/1.534,(b-378)/1.54,1)}
  for(const x of [-204.4,1,205.6])for(const r of [6.3,232.9]){const c=P.cross(2.6);c.rotation.x=-Math.PI/2;c.position.set(u(x),u(HT),u(-DP+r));mu.add(c)}
  for(const x of [-184,184])for(const r of [31,221]){const f=cy(12.4,5,RUB,{top:12.4});const g=cy(11.4,5,RUB,{top:12.4});g.rotation.x=-Math.PI/2;g.position.set(u(x),u(-5),u(-DP+r));mu.add(g)}}
 /* front: position in the photo of the front, 4.135 px per mm */
 const fg=k.group(mu,0,0,0),fx=p=>(p-1000)/4.135,fy=p=>(366-p)/4.125,fp=(q,a,b,z=0)=>put(fg,q,fx(a),fy(b),z);
 {const hole=P.rr(174.6,58.2,8.6,fx(1383),fy(183)).reverse(),m=P.holed(P.shape([[-W/2,0],[W/2,0],[W/2,HT],[-W/2,HT]]),[hole],4,UNIT,.3);m.position.z=u(-4);fg.add(m);
  const g=new T.Group;g.add(rb(178,61,.2,8.6,BLK));
  for(const x of [-47,47]){const f=new T.Group;f.add(rg(27,25.4,.5,dk('#17181c',.7)));f.add(cy(11,.8,dk('#141519',.7)));for(let i=0;i<7;i++){const b=bx(5.4,15,.3,dk('#121317',.8)),a=i/7*Math.PI*2;b.position.set(u(Math.cos(a)*18),u(Math.sin(a)*18),u(.3));b.rotation.z=a+Math.PI/2+.5;f.add(b)}put(g,f,x,0,.2)}
  /* perforated plate, seen as a light mesh in front of the fans */
  const c=document.createElement('canvas');c.width=1540;c.height=516;const q=c.getContext('2d');q.fillStyle='#24262e';q.fillRect(0,0,1540,516);q.globalCompositeOperation='destination-out';const p=17,dy=p*.866;for(let r=0;r*dy<530;r++)for(let i=0;i*p<1560;i++){q.beginPath();q.arc(i*p+(r%2?p/2:0),r*dy,6.4,0,7);q.fill()}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const mesh=new T.Mesh(new T.PlaneGeometry(u(175.6),u(59)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));put(g,P.flat(mesh),0,0,2.6);g.position.set(u(fx(1383)),u(fy(183)),u(-4));fg.add(g);k.part('grille',g)}
 {/* power button with a clear cover that flips up */const g=new T.Group,cap=new T.MeshPhysicalMaterial({color:col('#e6e8ec'),roughness:.4,metalness:0}),cl=new T.MeshPhysicalMaterial({color:col('#dfe6ee'),roughness:.08,metalness:0,transparent:true,opacity:.24,depthWrite:false});g.add(rb(21,24,.8,.6,BLK,.2));const b=new T.Group;const cm=rb(15,15.4,5,1,cap,.5);b.add(cm);put(g,b,0,-.6,.4);put(g,rb(19,20,8.6,1,cl,.4),0,-1,.6);
  const hinge=cy(1.2,17,BLK);hinge.rotation.y=Math.PI/2;put(g,hinge,-8.5,10.6,1.6);fp(g,290,133);k.part('mpower',g,{at:[0,0,u(6)]});on.push(S=>{const v=S.on??1,cap=cm.material;cap.emissive.copy(col(v?'#ff7a00':'#000'));cap.emissiveIntensity=v?.35:0;cap.color.copy(col(v?'#f07c08':'#e6e8ec'))})}
 /* rear: 4.63 px per mm in the drawing on page 10 */
 const re=k.group(mu,0,0,u(-DP));re.rotation.y=Math.PI;const rx=p=>(p-1002)/4.63,ry=p=>(407-p)/4.63,rp=(q,a,b,z=0)=>put(re,q,rx(a),ry(b),z);

 /* ---------- printing ---------- */
 const INK='#d9dbdd',tx=(g,t,x,y,h,q={})=>{g.save();g.fillStyle=q.c||INK;g.font=`${q.b||700} ${h/.72}px "Barlow",Arial,sans-serif`;g.textAlign=q.a||'center';g.textBaseline='alphabetic';g.translate(x,y);if(q.r)g.rotate(q.r);g.translate(0,h/2);const m=g.measureText(t).width;g.scale(q.w?q.w/m:1.3,1);g.fillText(t,0,0);g.restore()};
 const sheet=(f,w,h,z,cx,cy_,draw,q=7)=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const e=P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2})));e.raycast=()=>{};put(f,e,cx,cy_,z);let cur;k.screens.push(S=>cur=S||cur);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.strokeStyle=g.fillStyle=INK;g.lineWidth=.32;draw(g);t.needsUpdate=true;k.screens.forEach(n=>n(cur))};go();document.fonts?.load?.('700 44px Barlow').then(go)};
 /* rounded box with a name in its top (or bottom) line */
 const group=(g,x,y,w,h,name,nw,o={})=>{const r=2.6,c=x+w/2+(o.dx||0),yy=o.low?y+h:y;g.beginPath();g.roundRect(x,y,w,h,r);g.stroke();if(name){g.clearRect(c-nw/2-1.4,yy-1.4,nw+2.8,2.8);tx(g,name,c,yy,1.75,{w:nw})}};

 /* ---------- lit push buttons ---------- */
 /* n = lit, but the colour of the light is not documented: plain grey */
 const LIT={y:['#ffd257','#c98a08','#2a1c02'],n:['#7b808a','#000','#000'],r:['#e4313c','#c0101c','#2a0406'],g:['#2fc95a','#0b9a34','#03230c'],b:['#5f7df0','#2a49d0','#0a1030'],o:['#f0a04a','#c56a10','#2a1402']};
 const icon=n=>{const g=new T.Group,K=(w,h,x,y,z=.02,c='#0c0c0e')=>{const e=P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({color:col(c),toneMapped:false})));put(g,e,x,y,z)};K(6.8,6.8,0,0);const w=(a,b,x,y)=>K(a,b,x,y,.05,'#f2f3f5');
  if(n=='h1')w(3.6,5.6,1,0);if(n=='v1')w(5.6,3.2,0,-1.2);if(n=='c2'){w(1.8,5.6,-1.9,0);w(1.8,5.6,1.9,0)}if(n=='m2'){w(5.6,1.8,0,1.9);w(5.6,1.8,0,-1.9)}
  if(n=='heart'||n=='circle'||n=='diamond'){w(5.8,5.8,0,0);const sh=new T.Shape;if(n=='heart'){sh.moveTo(0,u(-2.3));sh.bezierCurveTo(u(-3.6),u(.4),u(-2),u(2.7),0,u(1.2));sh.bezierCurveTo(u(2),u(2.7),u(3.6),u(.4),0,u(-2.3))}else if(n=='circle')sh.absarc(0,0,u(2),0,Math.PI*2);else{sh.moveTo(0,u(2.5));sh.lineTo(u(2.5),0);sh.lineTo(0,u(-2.5));sh.lineTo(u(-2.5),0)}const e=P.flat(new T.Mesh(new T.ShapeGeometry(sh,20),new T.MeshBasicMaterial({color:col('#0c0c0e'),toneMapped:false,side:T.DoubleSide})));put(g,e,0,0,.08)}
  if(/^a/.test(n)){g.clear();const e=P.flat(new T.Mesh(new T.ShapeGeometry(k.shape([[-2,-1.6],[2,-1.6],[0,1.8]].map(p=>p.map(u)))),new T.MeshBasicMaterial({color:col('#0c0c0e'),toneMapped:false})));e.rotation.z=-'urdl'.indexOf(n[1])*Math.PI/2;g.add(e)}return g};
 const button=(place,id,part,t,x,d,w,h,f=()=>0,q={})=>{const g=new T.Group,H=q.H||5.6,cm=k.rbox(u(w),u(h),u(H),u(1.6),new T.MeshPhysicalMaterial({color:col(q.cap||'#b9bdc6'),roughness:.22,metalness:0,reflectivity:.5,envMapIntensity:.6}),u(.9)),face=new T.MeshBasicMaterial({color:col(q.face||'#eceef2'),toneMapped:false});g.add(rb(w+(q.well??3.2),h+(q.well??3.2),.1,.6,HOLE));g.add(cm);const fc=P.flat(new T.Mesh(new T.PlaneGeometry(u(w*.8),u(h*.8)),face));put(g,fc,0,0,H+.03);
  if(t){const e=q.icon?icon(t):P.text(t,q.hs||1.9,{color:'#0c0c0e'});if(!q.icon)e.scale.x=Math.min(1.25,w*.78/Math.max(1,(q.hs||1.9)*.62*Math.max(...String(t).split('\n').map(z=>z.length))));put(g,e,0,0,H+.07)}
  place(g,x,d,q.z||0);k.part(part,g,{press:1,...(q.at?{at:q.at}:{})});const cap=cm.material;/* k.part makes a copy of the material */on.push(S=>{const c=LIT[f(S)];face.color.copy(col(c?c[0]:q.face||'#eceef2'));cap.color.copy(col(c?c[0]:q.cap||'#b9bdc6'));cap.emissive.copy(col(c?c[1]:'#000'));cap.emissiveIntensity=c?.55:0});return g};

 /* fan behind a perforated plate, as in the photos */
 const fan=()=>{const g=new T.Group,c=document.createElement('canvas');c.width=c.height=700;const q=c.getContext('2d'),M=f=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};q.fillStyle='#17181d';q.beginPath();q.arc(350,350,350,0,7);q.fill();q.globalCompositeOperation='destination-out';const p=28,dy=p*.866;for(let r=0;r*dy<700;r++)for(let i=0;i*p<720;i++){const x=i*p+(r%2?p/2:0),y=r*dy;if(Math.hypot(x-350,y-350)<332){q.beginPath();q.arc(x,y,11.6,0,7);q.fill()}}
  g.add(cy(28,.2,HOLE));put(g,cy(12.4,.6,k.mat('#8d9196',{roughness:.5})),0,0,.2);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=pl([[12,-3],[26.5,-7.5],[27,1],[12.4,4]],.3,dk('#33363d',.7),0);b.rotation.z=a;put(g,b,0,0,.2)}const e=P.flat(new T.Mesh(new T.PlaneGeometry(u(57),u(57)),new T.MeshBasicMaterial({map:M(),transparent:true,toneMapped:false})));put(g,e,0,0,1);return g};
 /* silver screw */
 const screw=(r=2.5)=>{const g=new T.Group;g.add(cy(r,.6,STEEL,{top:r*.8}));for(const a of [0,1]){const b=bx(r*1.2,r*.28,.1,HOLE);b.rotation.z=a*Math.PI/2+.3;put(g,b,0,0,.6)}return g};
 /* rack ears with handles: photo of the front */
 for(const q of [-1,1]){const g=new T.Group;const o=P.holed(P.shape(P.rr(25.4,88,3)),[25,341].map(y=>P.rr(9,4.8,2.4,q*3.8,fy(y)-HT/2).reverse()),2.6,UNIT,.2);g.add(o);const f=k.box(u(2.6),u(88),u(28),UNIT);put(g,f,-q*11.4,0,-14);
  const x=q*2.6,bar=k.cable([[x,-22,2],[x,-22,18],[x,-19,23],[x,19,23],[x,22,18],[x,22,2]].map(p=>p.map(u)),u(2.8),CHR);g.add(bar);g.position.set(u(q*(W/2+12.7)),u(HT/2),u(-3));mu.add(g);k.part('ears',g);k.extra('ears',g)}
 return Object.assign(P,{fan,screw,T,s,u,root,kb,kr,mu,fg,re,tp,side,line,kx,ky,krp,fx,fy,fp,rx,ry,rp,on,col,dk,D0,W,HT,DP,HOLE,BODY,BASE,UNIT,BLK,RUB,SEAM,STEEL,CHR,INK,tx,sheet,group,button})}
