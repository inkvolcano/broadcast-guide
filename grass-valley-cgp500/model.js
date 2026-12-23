/* 3D model of the CGP 500. Scale: 1 unit = 30 mm. 84 x 354 mm, 105.8 mm deep without the stick (manual p. 57).
   Built lying on the desk. mm(X,Y): X from the centre line, Y from the top edge, measured from the maker's straight-on picture (data sheet p. 5).
   Heights come from fitting a camera to the maker's three-quarter picture: display hood 42.5 mm above the desk, body 63.3 mm below it. */
function CGP500Model(k){
const T=k.T,S=k.scene,u=v=>v/30,put=k.put,BODY=k.mat('#0b0c0d',{roughness:.58}),SIDE=k.mat('#070808',{roughness:.7}),BK='#0a0b0c',KEY=k.mat('#08090a',{roughness:.5}),W='#eceff0',CH=k.mat('#c9cfd0',{metalness:.6,roughness:.35});
const top=k.face(null,'top'),at=(o,X,Y,z)=>put(top,o,u(X),u(177-Y),u(z)),lit=(c,e=.9)=>k.mat('#050505',{emissive:c,emissiveIntensity:e,roughness:.35});
const pl=(pts,d,m,b=.03)=>k.plate(pts.map(([x,y])=>[u(x),u(177-y)]).reverse(),u(d),m,b),add=(o,z)=>put(top,o,0,0,u(z));
/* corner rounding for outlines */
const round=(P,rs)=>P.flatMap((p,i)=>{const r=rs[i];if(!r)return [p];const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],un=(q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/d,(q[1]-p[1])/d]},A=un(a),B=un(b),o=[];for(let t=0;t<=6;t++){const s=t/6,q1=[p[0]+A[0]*r*(1-s),p[1]+A[1]*r*(1-s)],q2=[p[0]+B[0]*r*s,p[1]+B[1]*r*s];o.push([q1[0]*(1-s)+q2[0]*s,q1[1]*(1-s)+q2[1]*s])}return o});
/* rounded box without the doubled closing point that makes the kit's bevel spike on large corners */
const rbox=(w,h,d,r,m,b=.03)=>{const x=w/2,y=h/2;r=Math.min(r,x-.001,y-.001);const P=[];[[x-r,y-r,0],[-x+r,y-r,1],[-x+r,-y+r,2],[x-r,-y+r,3]].forEach(([cx,cy,q])=>{for(let i=0;i<=8;i++){const t=(q+i/8)*Math.PI/2;P.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}});return k.plate(P,d,m,Math.min(b,r*.6))};
/* prism across the width: profile [[Y,z],...] */
const prism=(P,w,m,x0=-w/2,b=.03)=>{const o=k.plate(P.map(([Y,z])=>[u(Y-177),u(z)]),u(w),m,b);o.rotation.y=Math.PI/2;o.rotation.order='YXZ';const g=new T.Group;g.add(o);g.rotation.y=0;/* shape x -> world z, y -> world y, depth -> world x */
 o.rotation.set(0,0,0);o.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(0,1,0),new T.Vector3(-1,0,0)));g.position.x=u(x0+w);S.add(g);return g};

/* ---- body ---- */
prism([[119,-63.3],[332.3,-63.3],[332.3,0],[119,0]],82.6,SIDE);
prism([[29,-18],[119,-18],[119,1],[29,1]],82.6,SIDE);
add(pl(round([[-42,0],[42,0],[42,29.4],[-42,29.4]],[5,5,1.5,1.5]),3,BODY),0);                         // top flange
const slope=(37.6-1.6)/(51-122),zs=Y=>1.6+(Y-122)*slope;
prism([[31,0],[31,3],[35,12],[43.5,37],[45.5,40.2],[47.5,41.4],[50.2,41.2],[51.4,zs(51)+1.6],[118,zs(118)+1.6],[124,2.6],[130,2],[130,0]],84,BODY);
prism([[45.4,40.6],[46.4,42.5],[50.6,42.5],[52,40.4],[51.4,38.6]],27,BK,-36.5);                       // block on the hood
const deckTop=[[-42,128],[42,128],[42,246],[30,250],[-30,250],[-42,246]];add(pl(deckTop,2.2,BODY),0);
/* recess around the stick, and the raised bottom plate */
add(pl([[-41.3,243],[41.3,243],[41.3,318],[-41.3,318]],2,'#121416'),-9);
add(pl(round([[-42,314],[-27,304],[-24,300],[24,300],[27,304],[42,314],[42,354],[-42,354]],[2,3,2,2,3,2,6,6]),3,BODY,.05),0);
prism([[300,-8],[316,-8],[316,1],[304,1]],56,BODY);
/* side seams and screws */
for(const [f,s] of [['rear',1]]){const g=k.face(null,f,s*u(41.35));for(const Y of [52,212])put(g,k.cyl(u(2.6),u(1),CH),-s*u(Y-177),u(-12),0).add(put(new T.Group,k.cyl(u(1.3),u(1.1),BK,{seg:6})))}
const big=(X,Y)=>{const g=new T.Group;g.add(k.ring(u(5.7),u(4.8),u(.5),BK));g.add(k.cyl(u(4.8),u(1),CH));put(g,k.box(u(9.4),u(1.3),u(.3),'#33373a'),0,0,u(1)).rotation.z=.3;at(g,X,Y,3)};
big(0,8.6);big(0,347);

/* ---- display ---- */
const sl=new T.Group,ang=Math.atan(-slope);sl.position.set(0,u(zs(87)+.9),u(87-177));sl.rotation.x=-Math.PI/2+ang;S.add(sl);
const L=Y=>-u((Y-87)/Math.cos(ang)),glass=rbox(u(74.5),u(77),u(.9),u(2),k.mat('#08090a',{roughness:.18}));put(sl,glass,0,L(86.4),u(.1));
const scr=new T.Group;scr.add(k.screen(u(72),u(55),1080,drawCGP));put(sl,scr,0,L(86.6),u(1.12));k.part('display',scr,{zoom:7.5,az:0,el:60});
for(const X of [-27,-9,8.6,27])put(sl,k.box(u(.35),u(6),u(.1),'#5d6468'),u(X),L(116.4),u(1.05));                 // lines from the display to the controls
const hot=(id,x,y,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));m.userData.ink=1;const g=new T.Group;g.add(m);put(scr,g,u(x),u(y),u(.3));k.part(id,g,{zoom:6,az:0,el:60})};
hot('d-tally',0,26.4,52,2.4);hot('d-cam',-25.8,16.2,20,17);hot('d-rgb',0,16.2,30,17);hot('d-lens',25.8,16.2,20,17);hot('d-assign',0,-11,72,33);
/* knob bay below the display */
add(pl(round([[-37,120],[37,120],[37,145.6],[-37,145.6]],[0,0,3,3]),.7,k.mat('#191b1d',{roughness:.3})),1.9);

/* ---- icons ---- */
const icon=(mm,draw,c=W)=>{const v=document.createElement('canvas');v.width=v.height=128;const g=v.getContext('2d');g.strokeStyle=g.fillStyle=c;g.lineWidth=7;g.lineJoin=g.lineCap='round';g.textAlign='center';g.textBaseline='middle';draw(g);const t=new T.CanvasTexture(v);t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(u(mm),u(mm)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.userData.ink=1;return m};
const pa=(g,p,cl)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(cl)g.closePath();g.stroke()},ci=(g,x,y,r,f,a=0,b=7)=>{g.beginPath();g.arc(x,y,r,a,b);f?g.fill():g.stroke()};
const I={
 light:g=>{ci(g,64,64,17);for(let i=0;i<8;i++){const a=i*Math.PI/4;pa(g,[[64+29*Math.cos(a),64+29*Math.sin(a)],[64+43*Math.cos(a),64+43*Math.sin(a)]])}},
 home:g=>{pa(g,[[22,66],[64,24],[106,66]]);pa(g,[[34,58],[34,104],[54,104],[54,76],[74,76],[74,104],[94,104],[94,58]])},
 diag:g=>{pa(g,[[14,66],[42,66],[58,26],[74,102],[86,66],[114,66]])},
 tool:g=>{pa(g,[[30,98],[68,60]]);ci(g,80,46,20,0,-.2,4.9);pa(g,[[30,98],[42,110]]);pa(g,[[42,110],[80,72]])},
 test:g=>{g.strokeRect(18,34,92,60);pa(g,[[30,80],[56,58],[56,78],[82,52],[98,48]])},
 std:g=>{pa(g,[[44,16],[24,32],[44,48]]);pa(g,[[24,32],[88,32]]);ci(g,88,64,32,0,-Math.PI/2,Math.PI/2);pa(g,[[88,96],[36,96]]);g.font='700 34px Barlow,Arial';g.fillText('STD',64,66)},
 lock:g=>{g.strokeRect(34,58,60,46);ci(g,64,58,21,0,Math.PI,0);ci(g,64,80,6,1)},
 call:g=>{ci(g,64,68,38,0,Math.PI,0);g.beginPath();g.roundRect(20,68,18,34,6);g.stroke();g.beginPath();g.roundRect(90,68,18,34,6);g.stroke()},
 third:g=>{pa(g,[[44,34],[44,20],[110,20],[110,78],[96,78]]);g.strokeRect(18,40,72,62);pa(g,[[36,71],[72,71]]);pa(g,[[58,56],[72,71],[58,86]])},
 contrast:g=>{ci(g,64,64,42);g.beginPath();g.arc(64,64,42,-Math.PI/2,Math.PI/2);g.closePath();g.stroke();for(let y=32;y<100;y+=13)pa(g,[[66,y],[64+Math.sqrt(1764-(y-64)**2),y]])},
 color:g=>{g.beginPath();g.moveTo(62,106);g.bezierCurveTo(6,100,10,24,66,22);g.bezierCurveTo(124,24,124,80,86,76);g.bezierCurveTo(62,74,80,104,62,106);g.stroke();for(const [x,y] of [[40,62],[54,42],[78,40],[94,54]])ci(g,x,y,5)},
 enhance:g=>{pa(g,[[56,40],[20,40],[20,104],[108,104],[108,40],[96,40]]);pa(g,[[22,98],[48,68],[66,88],[82,74],[106,98]]);for(const [x,y,r] of [[74,30,10],[92,16,6]]){pa(g,[[x-r,y],[x+r,y]]);pa(g,[[x,y-r],[x,y+r]])}},
 auto:g=>{ci(g,64,64,42,0,-2.7,-.5);ci(g,64,64,42,0,.45,2.65);pa(g,[[86,40],[102,46],[108,28]]);pa(g,[[42,88],[26,82],[20,100]]);g.font='700 44px Barlow,Arial';g.fillText('A',64,67)},
 folder:g=>{pa(g,[[22,100],[22,32],[50,32],[60,44],[96,44],[96,58]]);pa(g,[[22,100],[40,58],[114,58],[98,100]],1)},
 cam:g=>{pa(g,[[16,38],[42,38],[50,24],[78,24],[86,38],[112,38],[112,100],[16,100]],1);ci(g,64,68,20);ci(g,64,68,6)}};
const key=(w,h,f,o={})=>{const g=new T.Group;g.add(rbox(u(w+3),u(h+3),u(.5),u((o.r||4)+1.5),BK,.01));g.add(rbox(u(w),u(h),u(o.d||2.2),u(o.r||4),KEY,.03));if(f)put(g,typeof f=='string'?k.text(f,{h:u(o.h||2.1),color:W}):icon(o.i||8,I[f.i]),0,0,u((o.d||2.2)+.15));return g};
const btn=(id,X,Y,w,h,f,o={})=>{const g=key(w,h,f,o);if(o.rot)g.rotation.z=o.rot;at(g,X,Y,o.z??2.2);k.part(id,g,{press:1,zoom:o.zoom||6,az:0,el:62});return g};
/* ---- assignable controls ---- */
btn('a-btn',-9,126.6,14.5,8,'–',{h:3,z:2.6});btn('a-btn',8.6,126.6,14.5,8,'–',{h:3,z:2.6});
btn('a-page',-9,139.4,14.5,8,'◂PREV',{h:2.5,z:2.6});btn('a-page',8.6,139.4,14.5,8,'NEXT▸',{h:2.5,z:2.6});
/* stacked rotary: lower ring, upper ring, push cap */
const lathe=(P,m,seg=40,a=0,l=Math.PI*2)=>{const g=new T.LatheGeometry(P.map(([r,z])=>new T.Vector2(u(r),u(z))),seg,a,l);g.rotateX(Math.PI/2);return k.mesh(g,m)};
const rib=(g,r,z0,z1,n,m,w=1.1,lim)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(lim&&Math.abs(Math.cos(a))<lim)continue;const q=k.box(u(.5),u(w),u(z1-z0),m);q.position.set(u(r)*Math.cos(a),u(r)*Math.sin(a),u((z0+z1)/2));q.rotation.z=a;g.add(q)}};
const RUB=k.mat('#060707',{roughness:.7});
const stack=(X,Y,ids,ring)=>{const b=new T.Group,a=new T.Group;at(b,X,Y,2.6);at(a,X,Y,2.6);
 if(ring){b.add(k.ring(u(9.2),u(6.8),u(.7),BK));b.add(k.ring(u(8.7),u(6.9),u(1.5),lit(ring,.75)))}else b.add(k.cyl(u(8),u(.8),BK));
 b.add(lathe([[0,1],[6.4,1],[7,2],[7.2,3],[7.2,8.4],[6.4,10],[4.4,11],[0,11]],RUB));rib(b,7.2,3,8.4,12,RUB,2.3);
 a.add(lathe([[0,11],[3.7,11],[4.2,11.8],[4.7,15],[4.1,18],[3.5,21],[3.2,22.3],[2.6,22.9],[0,22.9]],RUB,12));
 k.part(ids[0],b,{zoom:6,az:0,el:40});k.part(ids[1],a,{zoom:6,az:0,el:40,at:[0,0,u(18)]})};
stack(-27,136,['a-low','a-up']);stack(27,136,['a-low','a-up']);
[['#e01b22',-27],['#25c435',0],['#1f55f2',26.8]].forEach(([c,X])=>stack(X,200,['rgb-low','rgb-up'],c));
/* ---- left and right function buttons ---- */
btn('settings',-28.8,155.3,14,9,{i:'tool'},{i:7});btn('test',-28.8,169.2,14,9,{i:'test'},{i:7});btn('std',-28.8,182.4,14,9,{i:'std'},{i:7});
btn('lock',28.5,155.3,14,9,{i:'lock'},{i:7});btn('call',28.5,169.2,14,9,{i:'call'},{i:7});btn('third',28.5,182.4,14,9,{i:'third'},{i:7});
/* ---- navigation: large rotary with Back and Forward in an arc below it ---- */
{const g=new T.Group;at(g,0,161,2.2);g.add(k.ring(u(10.6),u(9.2),u(.9),BK));g.add(lathe([[9.4,0],[9.4,1.2],[8.8,1.6],[8.6,1.6]],BODY));g.add(lathe([[0,1],[8,1],[8.3,2],[8.3,11.5],[7.6,14.6],[6.2,16.2],[0,16.6]],RUB,48));rib(g,8.3,3,11.5,14,RUB,2.4);k.part('nav',g,{zoom:6,az:0,el:45})}
for(const [id,s] of [['nav-back',-1],['nav-fwd',1]]){const g=btn(id,s*7.8,176.8,12.5,7.4,s<0?'‹':'›',{h:5,rot:s*.32,r:3})}
{const c=new T.EllipseCurve(0,0,u(25),u(25),Math.PI*1.27,Math.PI*1.73),o=k.cable(c.getPoints(24).map(p=>[p.x,p.y,0]),u(.45),'#4a4f53');at(o,0,161.5,2.2)}
/* ---- app shortcut buttons ---- */
['contrast','color','enhance','auto'].forEach((n,i)=>btn('m-'+n,-15.6+15.6*i,220.1,12.4,11,{i:n},{r:5,i:8}));
/* order and symbols: application note AN-001, page 5 */
btn('m-light',-31.2,220.1,12.4,11,{i:'light'},{r:5,i:8});btn('m-home',-31.2,236.6,12.4,10.4,{i:'home'},{r:5,i:7.4});btn('m-diag',-15.6,236.6,12.4,10.4,{i:'diag'},{r:5,i:7.4});btn('free',0,236.6,12.8,10.4,'FREE',{r:5,h:2.4});btn('files',15.6,236.6,12.4,10.4,{i:'folder'},{r:5,i:7.4});btn('snap',31.2,236.6,12.4,10.4,{i:'cam'},{r:5,i:7.4});

/* ---- stick ---- */
const podZ=Y=>{const t=Math.min(1,Math.max(0,(Y-250)/62.4));return 3.2+14*Math.pow(Math.sin(Math.PI*t),.42)};
const PUR=k.mat('#260536',{roughness:.25}),PR=k.mat('#3a0d50',{roughness:.3}),GRY=k.mat('#39424c',{roughness:.45}),Yc=281;
{const g=new T.Group;at(g,0,Yc,-7);g.add(k.ring(u(36.4),u(30),u(4),lit('#2f7df0',.8)));k.part('ring',g,{zoom:8,az:35,el:35,at:[u(33),u(-14),u(4)]})}
{const g=new T.Group;at(g,0,Yc,-3);for(const sd of [-1,1]){const v=[],n=22,P=t=>{const c=Math.cos(t),q=Math.sin(t),h=Math.max(6,podZ(Yc-35*q)+1.6);return [[34.6,0],[35,1.5],[35,h*.5],[33.8,h*.82],[31.8,h],[26,h]].map(([r,z])=>[u(sd*r*c),u(r*q),u(z)])};
 for(let i=0;i<n;i++){const A=P(-.82+1.64*i/n),B=P(-.82+1.64*(i+1)/n);for(let j=0;j<5;j++)v.push(...A[j],...B[j],...A[j+1],...B[j],...B[j+1],...A[j+1])}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const w=k.mesh(G,PUR.clone());w.material.side=T.DoubleSide;w.material.shadowSide=T.BackSide;g.add(w)}
rib(g,34.6,1,9,28,PR,1,.8);k.part('s-low',g,{zoom:8,az:40,el:32,at:[u(32),u(-10),u(8)]})}
/* pod over the wheel: barrel outline, arched from top to bottom */
{const half=Y=>{const t=(Y-250)/62.4;return 23+7.2*Math.sin(Math.PI*Math.min(1,Math.max(0,t)))},zz=podZ;
 const v=[],n=30,Q=(a,b,c,d)=>v.push(...a,...b,...c,...b,...d,...c),pt=(i,x,z)=>{const Y=250+62.4*i/n;return [u(x*half(Y)),u(177-Y),u(z==null?zz(Y)-(Math.abs(x)>.93?1.2:0):z)]};
 const xs=[-1,-.93,-.5,0,.5,.93,1];for(let i=0;i<n;i++){for(let j=0;j<6;j++)Q(pt(i,xs[j]),pt(i+1,xs[j]),pt(i,xs[j+1]),pt(i+1,xs[j+1]));Q(pt(i,-1,-8),pt(i+1,-1,-8),pt(i,-1),pt(i+1,-1));Q(pt(i,1),pt(i+1,1),pt(i,1,-8),pt(i+1,1,-8))}
 for(const i of [0,n])Q(...(i?[pt(i,-1,-8),pt(i,1,-8),pt(i,-1),pt(i,1)]:[pt(i,1,-8),pt(i,-1,-8),pt(i,1),pt(i,-1)]));
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,BODY.clone());o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;top.add(o)}
for(const x of [-19.6,19.6])for(const Y of [272.5,288.5])at(k.cyl(u(1.5),u(.8),CH),x,Y,16.6);
at(k.box(u(6),u(1.1),u(.6),lit('#e0332b',.5)),0,261.5,14.6);                                               // red mark at the top of the slot
at(rbox(u(13),u(35),u(.5),u(2),BK),0,Yc+1,17);
{const g=new T.Group;at(g,0,Yc,12);g.add(rbox(u(10.5),u(15),u(16),u(1.5),'#17191b'));put(g,rbox(u(7),u(18),u(13),u(1.5),'#101112'),0,0,0);k.part('s-iris',g,{zoom:7,az:35,el:25,at:[0,u(-9),u(10)]})}
{const g=new T.Group;at(g,0,Yc,26);g.add(lathe([[0,0],[13.5,0],[15.6,1.6],[17.2,8.4],[17,9.6],[0,9.6]],GRY,36));rib(g,16.5,1.8,8.6,20,k.mat('#262d34'),.9);k.part('s-mid',g,{zoom:7,az:35,el:25,at:[u(12),u(-11),u(5)]})}
{const g=new T.Group;at(g,0,Yc,36.4);g.add(lathe([[0,0],[15.4,0],[16.2,1],[16.2,9.5],[15.4,10.6],[0,10.6]],PUR,30));rib(g,16,1,9.6,22,PR,1);k.part('s-up',g,{zoom:7,az:75,el:20,at:[u(16),0,u(5)]})}
/* head: solid at the front and back, open at both sides so the upper ring can be turned */
{const g=new T.Group,H=k.mat('#0f1011',{roughness:.6});at(g,0,Yc,35.8);
 g.add(rbox(u(33.6),u(34.6),u(1.4),u(13),H));put(g,rbox(u(33.8),u(34.8),u(8),u(12),H,.1),0,0,u(10.6));
 for(const s of [-1,1]){const w=k.plate([[-12.2,s*8.5],[12.2,s*8.5],[14.6,s*11],[10,s*16.4],[6,s*17.4],[-6,s*17.4],[-10,s*16.4],[-14.6,s*11]].map(p=>p.map(u)),u(12),H,.02);w.material=w.material.clone();w.material.side=T.DoubleSide;g.add(w)}
 const c=new T.Group;put(g,c,0,0,u(18.2));c.add(k.cyl(u(10),u(.9),H,{top:u(9)}));put(c,k.ring(u(5),u(4),u(.5),'#1d2022'),0,0,u(.8));
 k.part('s-prev',c,{press:1,zoom:6,az:20,el:55});}
/* ---- bottom plate ---- */
btn('single',-21.5,325.5,14.5,9.6,'SINGLE',{z:3,h:2.3});btn('multi',21.3,325.5,14.5,9.6,'MULTI',{z:3,h:2.3});
{const g=new T.Group;g.add(rbox(u(20.6),u(20.6),u(.5),u(8),BK,.01));put(g,k.frame(u(19.4),u(19.4),u(1.1),u(1.9),u(7.4),lit('#3b8cff',.9)),0,0,u(.2));k.part('ring',at(g,0,325.5,3),{zoom:6,az:0,el:60,at:[u(9),0,u(1)]});
 const b=new T.Group;b.add(rbox(u(14.6),u(14.6),u(2.6),u(5),KEY,.03));put(b,k.text('PREVIEW',{h:u(2.3),color:W}),0,0,u(2.75));k.part('preview',at(b,0,325.5,3),{press:1,zoom:6,az:0,el:60})}

/* No official picture shows the left side or the underside, so they are plain and marked. */
{const t=(s,h)=>k.text(s,{h:u(h),color:'#8d9699'}),b=t('Not confirmed: no official picture\nof this side was found',9);put(k.face(null,'bottom'),b,0,u(0),u(63.8));const l=t('Not confirmed: no official picture of this side was found',4.4);put(k.face(null,'front'),l,u(48),u(-32),u(41.5))}
}
