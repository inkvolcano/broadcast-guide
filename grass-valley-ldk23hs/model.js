/* 3D model of the Thomson LDK 23HS mkII high-speed camera with the optional 1.5-inch viewfinder.
   Source: operator's manual 3922 496 49011. Right side and rear from the straight views on pages 35 and 42, front from pages 11, 12 and 36, left side from pages 18, 20 and 21, viewfinder from pages 12 to 14, 17, 38 and 39.
   The manual gives no sizes. The scale comes from the BNC and XLR connectors in the rear view: about 155 mm wide and 226 mm high.
   All positions are in mm: X from the front plate to the rear, Y from the base up, Z from the middle to the camera's left. 1 unit = 30 mm. */
function LDK23Model(k){
const T=k.T,S=k.scene,B='#2b2f33',B2='#212529',D='#151719',BK='#090a0b',G='#a9b0b2',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3});
const X=x=>(x-205)/30,Y=y=>(y-135)/30,Z=z=>z/30,put=k.put,lab=(f,s,x,y,h=.09,o={})=>put(f,k.text(s,{h,...o}),x/30,y/30,o.z??.012);
const at=(o,x,y,z)=>put(S,o,X(x),Y(y),Z(z));
/* convex solid from outlines [[X,Y],...] at several Z */
const solid=(R,m,P=(x,y,z)=>[X(x),Y(y),Z(z)])=>{const v=[],n=R[0][1].length,p=(r,i)=>{const [a,b]=R[r][1][(i+n)%n];return P(a,b,R[r][0])},q=(...a)=>a.forEach(p=>v.push(...p));
 for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=p(r,i),b=p(r,i+1),c=p(r+1,i),d=p(r+1,i+1);q(a,b,c);q(b,d,c)}
 for(let i=1;i<n-1;i++){q(p(0,0),p(0,i+1),p(0,i));q(p(R.length-1,0),p(R.length-1,i),p(R.length-1,i+1))}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;S.add(o);return o};
const same=(o,...zs)=>zs.map(z=>[z,o]);
/* shape in the X-Y plane, given in mm, pushed out over a range of Z. c = [cx,cy,x,y] entries are curves */
const shp=(p,fx=X,fy=Y)=>{const s=new T.Shape;p.forEach((a,i)=>a.length==4?s.quadraticCurveTo(fx(a[0]),fy(a[1]),fx(a[2]),fy(a[3])):i?s.lineTo(fx(a[0]),fy(a[1])):s.moveTo(fx(a[0]),fy(a[1])));s.closePath();return s};
const ext=(p,z0,z1,m,bev=.06)=>put(S,k.ext(shp(p),(z1-z0)/30-2*bev,m,bev),0,0,z0/30+bev);
const plate=(f,p,d,m,z=0,bev=.02)=>put(f,k.ext(shp(p,x=>x/30,y=>y/30),d,m,bev),0,0,z);
const face=(s,x,y,z)=>k.face(null,s,X(x),Y(y),Z(z));
const scr=(f,x,y,z=0,r=.1)=>{put(f,k.cyl(r*1.35,.02,D),x/30,y/30,z);put(f,k.screw(r),x/30,y/30,z+.01)};
const btn=(r,h,m,ring=1)=>{const g=new T.Group;if(ring)g.add(k.ring(r*1.35,r,.05,BK));g.add(k.cyl(r,h,m,{top:r*.85}));return g};
/* small lever switch in a dark slot */
const tog=(o={})=>{const g=new T.Group;g.add(k.rbox(o.w||.17,o.h||.3,.02,.06,BK,0));const s=put(g,k.cyl(.045,.2,CH,{top:.06,seg:18}),0,o.y||0,.01);s.rotation.x=o.t||0;return g};
/* slide switch: slot with a light knob */
const slide=(w,h,at,rib)=>{const g=new T.Group,H=h>w;g.add(k.rbox(w,h,.03,rib?.02:Math.min(w,h)/2-.005,'#6d7376',0));const c=rib?k.box(w*.5,h*.86,.06,'#30353a'):k.cyl(Math.min(w,h)*.4,.05,W,{seg:20});put(g,c,H?0:at*(w/2-(rib?w*.25:h*.5)),H?at*(h/2-w*.5):0,.03);if(rib)for(let i=0;i<4;i++)put(g,k.box(.012,h*.8,.012,G),at*(w*.25)-w*.17+i*w*.11,0,.095);return g};
const xl=(n,r,male)=>{const g=new T.Group;g.add(k.ring(r*1.14,r,.05,'#3a3f42'));g.add(k.ring(r,r*.86,.1,CH));put(g,k.cyl(r*.86,.03,BK),0,0,0);if(!male)g.add(k.cyl(r*.76,.07,'#1f2224'));
 const A={3:[1.57,0,-1.57],4:[2.36,.79,-.79,-2.36],5:[2.1,.95,0,-.95,-2.1]}[n];A.forEach(a=>put(g,k.cyl(male?.05:.045,male?.16:.012,male?GO:'#000000',{seg:16}),Math.cos(a)*r*.44,Math.sin(a)*r*.44,male?.03:.066));
 if(!male){const l=k.rbox(r*.42,r*1.05,.1,r*.2,CH);put(g,l,-r*1.0,0,.02)}return g};
const round=(r,n,m)=>{const g=new T.Group;g.add(k.ring(r,r*.78,.14,CH));put(g,k.cyl(r*.78,.04,BK),0,0,.02);for(let i=0;i<n;i++){const o=n<=5||i<n*.62,N=n<=5?n:Math.ceil(n*.62),a=(o?i/N:(i-N)/(n-N))*Math.PI*2+.8,q=r*(n<=5?.38:o?.55:.25);put(g,k.cyl(r*(n>10?.06:.09),m?.1:.012,m?GO:'#d9b45a',{seg:10}),Math.cos(a)*q,Math.sin(a)*q,.06)}return g};

/* px = pixels of the 600 dpi copy of the side view on page 35: 2.85 pixels = 1 mm */
const Q=a=>a.map(p=>p.length==4?[(1890-p[0])/2.85,(1075-p[1])/2.85,(1890-p[2])/2.85,(1075-p[3])/2.85]:[(1890-p[0])/2.85,(1075-p[1])/2.85]),qx=x=>(1890-x)/2.85,qy=y=>(1075-y)/2.85;

/* ===== body ===== */
ext(Q([[769,362],[1000,368],[1080,384],[1190,412],[1300,440],[1430,478],[1570,508],[1850,540],[1850,945],[1690,950],[1460,950],[1395,914],[1290,955],[1200,985],[1121,1048],[767,1018]]),-68,68,B2,.12);     // inner body
ext(Q([[690,357],[800,352],[742,1003],[628,976]]),-77,77,B,.2);                                              // rear frame
ext(Q([[806,362],[900,367],[1000,375],[1080,390],[1180,416],[1300,452],[1430,490],[1567,516],[1549,866],[1500,857],[1385,851],[1280,858],[1190,872],[1080,882],[960,881],[860,874],[800,868],[775,876],[768,1000],[752,1003]]),-76,76,B,.2);   // side covers
const FS=x=>[[1579,518],[x,545],[x,918],[1760,907],[1650,884],[1560,868]];
ext(Q(FS(1846)),-74,36,B,.16);ext(Q(FS(1790)),30,76,B,.16);                                                      // front section
ext(Q([[1856,536],[1890,540],[1890,945],[1856,945]]),-58,38,B,.03);                                              // front plate
ext(Q([[1848,540],[1878,545],[1874,930],[1848,930]]),-75,-58,B,.12);                                            // edge with the cable clips
/* housing of the filter wheel: a disc that sticks out at the camera's left */
{const c=face('front',8,142,26);put(c,k.cyl(1.68,.9,B,{top:1.5}),0,0,-1.1);
 const s=put(c,k.cyl(.27,.03,BK),1.2,-.12,-.22);s.scale.y=1.2;put(c,k.box(.07,.44,.03,CH),1.2,-.12,-.19)}
/* sides: number, name plates, type plate and screws */
for(const [s,z] of [[1,76.3],[-1,-76.3]]){const n=s>0?'left':'right',F=face(n,205,135,z),at=(o,x,y,h=.0)=>put(F,o,s*(qx(x)-205)/30,(qy(y)-135)/30,h);
 const g=at(new T.Group,991,742);g.rotation.z=s*.066;g.add(k.rbox(4.65,.88,.03,.03,CH));put(g,k.text('THOMSON',{h:.62,color:'#101214',w:800}),0,0,.035);
 for(const [x,y] of [[833,436],[796,818],[1492,782]])at(k.screw(.15),x,y,.01);
 if(s<0){const d=at(new T.Group,972,530);d.rotation.z=-.06;const t=k.text('6',{h:1.85,w:900});d.add(t);
  const l=at(new T.Group,1721,724,-.045);l.add(k.rbox(2.24,1.26,.03,.03,CH));const q=(x,h,y,o)=>put(l,k.text(x,{h,color:'#101214',w:700,...o}),0,y,.035);q('HIGH SPEED',.25,.32);q('LDK23HS   mk II',.2,-.06);put(l,k.box(2.0,.012,.006,BK),0,-.28,.033);q('SUPER SLOW MOTION',.14,-.42);k.part('r-type',l,{zoom:9});
  const w=k.text('VF',{h:.14});at(w,1470,835,.012);
  /* three round parts low on the side, without a name in the manual */
  const E=face('right',205,135,-68.4);for(const [x,y] of [[899,961],[977,968],[1055,974]]){const r=new T.Group;r.add(k.cyl(.43,.1,'#50575c',{top:.4}));put(r,k.cyl(.27,.16,D,{top:.25}),0,0,.06);put(E,r,-(qx(x)-205)/30,(qy(y)-135)/30,0)}}}
/* connector for the viewfinder, and lens connector */
{ext(Q([[1395,880],[1420,875],[1548,877],[1540,935],[1396,922]]),-96,-66,B,.14);
 const f=face('front',qx(1545),qy(906),-83),g=new T.Group;g.add(k.ring(.33,.26,.26,CH));put(g,k.cyl(.26,.04,BK),0,0,.02);for(let i=0;i<19;i++){const o=i<12,a=(o?i/12:(i-12)/7)*Math.PI*2;put(g,k.cyl(.018,.03,GO,{seg:8}),Math.cos(a)*(o?.19:.1),Math.sin(a)*(o?.19:.1),.05)}k.part('r-vf',put(f,g,0,0,0),{az:-.55,el:0,zoom:7});
 solid([[-81,Q([[1455,942],[1690,951],[1690,1050],[1625,1046]])],[-44,Q([[1455,942],[1690,951],[1690,1050],[1625,1046]])]],B);
 const h=face('front',qx(1690),qy(1000),-69.5),l=new T.Group;l.add(k.ring(.34,.27,.2,CH));put(l,k.cyl(.27,.04,BK),0,0,.02);for(let i=0;i<12;i++){const o=i<8,a=(o?i/8:(i-8)/4)*Math.PI*2;put(l,k.cyl(.022,.03,GO,{seg:8}),Math.cos(a)*(o?.18:.08),Math.sin(a)*(o?.18:.08),.05)}k.part('r-lens',put(h,l,0,0,0),{az:-.6,el:0,zoom:7})}
/* cable clips: three on the top edge, three on the front edge */
const clip=()=>{const g=new T.Group;g.add(k.rbox(.34,.4,.03,.03,CH));const a=put(g,k.ring(.13,.095,.34,CH),0,.05,.13);a.rotation.y=Math.PI/2;a.position.x=-.17;return g};
for(const [x,y,r] of [[845,347,.03],[1337,443,-.27],[1822,528,-.09]]){const g=k.group(null,X(qx(x)),Y(qy(y)+1),Z(-64));g.rotation.z=-r;const c=clip();c.rotation.z=Math.PI/2;k.part('r-clip',put(k.face(g,'top',0,0,0),c,0,0,0),{zoom:8})}
for(const y of [580,745,890]){const c=clip();c.rotation.z=Math.PI/2;put(face('front',4,qy(y),-67),c,0,0,.02);k.part('r-fclip',c,{az:-.5,zoom:8})}
/* bump with holes on the top, at the left edge */
{const m=k.mesh(new T.SphereGeometry(1,40,20,0,Math.PI*2,0,Math.PI/2),B);m.scale.set(1.0,.42,.75);put(S,m,X(qx(1470)),Y(qy(500)),Z(52));for(let i=0;i<5;i++)put(face('left',qx(1470)-(i-2)*9,qy(500)+[2,5,7,5,2][i],74),k.cyl([.05,.07,.09,.07,.05][i],.02,BK),0,0,0)}

/* ===== shoulder pad ===== */
ext(Q([[1123,1049],[1160,1060],[1320,1046],[1610,1056],[1628,1073],[1688,1074],[1690,1048],[1625,1045],[1450,960],[1395,950],[1290,955],[1200,990]]),-50,50,BK,.1);

/* ===== handle ===== */
ext(Q([[1082,384],[1085,360],[1230,318],[1400,296],[1550,292],[1750,308],[1888,333],[1888,532],[1846,532],[1846,356],[1700,340],[1500,336],[1270,354],[1122,394]]),-15,15,B,.1);
ext(Q([[1262,357],[1400,350],[1700,355],[1846,372],[1846,515],[1832,515],[1832,486],[1785,486],[1782,458],[1600,430],[1420,390]]),-17,17,B2,.12);
ext(Q([[1265,358],[1290,362],[1300,430],[1282,434]]),-14,14,B2,.04);
{const g=k.group(null,X(qx(1790)),Y(qy(309)),0);g.rotation.z=-.1;const t=k.face(g,'top',0,0,0),p=k.rbox(1.4,.82,.09,.06,B2);const u=new T.Group;u.add(p);put(u,k.ring(.17,.1,.03,CH),-.3,0,.09);put(u,k.cyl(.1,.02,BK),-.3,0,.09);k.part('h-brk',put(t,u,0,0,0),{zoom:8});
 const s=k.group(null,X(qx(1690)),Y(qy(301)),0);s.rotation.z=-.07;k.part('h-scr',put(k.face(s,'top',0,0,0),k.screw(.17),0,0,.0),{turn:1});
 for(const [x,y,z] of [[1190,329,7],[1155,340,-7]]){const w=k.group(null,X(qx(x)),Y(qy(y)+1),Z(z));w.rotation.z=.25;put(k.face(w,'top',0,0,0),k.screw(.12),0,0,0)}}
{const f=face('left',qx(1866),qy(372),15),g=new T.Group;g.add(k.cyl(.3,.24,CH));put(g,k.rbox(.24,.62,.16,.1,CH),0,-.32,.05);k.part('h-lev',put(f,g,0,0,0),{turn:1,zoom:8});
 const r=face('right',qx(1228),qy(333),-15);r.add(k.cyl(.17,.1,B2));put(r,k.cyl(.12,.24,CH),0,0,0);put(r,k.cyl(.05,.02,BK),0,0,.24);
 const w=face('left',qx(1866),qy(490),15);w.add(k.cyl(.2,.2,B2));put(w,k.cyl(.14,.36,CH),0,0,0);put(w,k.cyl(.06,.02,BK),0,0,.36);
 const p=face('front',0.5,qy(470),0);for(const [x,y,q] of [[-.26,0,.12],[.26,0,.12],[0,.2,.06],[0,-.2,.06]])put(p,k.cyl(q,.02,BK),x,y,0);for(const x of [-.24,.24])put(p,k.screw(.09),x,-1.35,0)}
/* support of the viewfinder: round bar, locking ring and bracket */
{const f=face('front',0,qy(395),0);put(f,k.cyl(.42,.55,CH),0,0,0);k.part('v-ring',put(f,k.cyl(.66,.36,'#50575c'),0,0,.45),{turn:1,az:-.35,zoom:8});const b=new T.Group;b.add(k.box(1.0,1.0,.12,CH));for(const s of [1,-1])put(b,k.box(1.0,.14,.1,CH),0,s*.48,.1);for(const x of [-.25,0,.25])put(b,k.cyl(x?.07:.13,.02,BK),x,0,.12);k.part('v-brk',put(f,b,0,0,.84),{az:-.35,zoom:8})}

/* ===== top at the rear: slot for a 5-inch viewfinder and two plates for the scriptboard ===== */
{const q=(a,b,c,d)=>Q([[a,b],[c,b+(c-a)*.03],[c,d+(c-a)*.03],[a,d]]);ext(q(880,372,1055,352),-26,26,B2,.03);
 for(const s of [1,-1])solid(s>0?[[9,q(893,351,1055,350)],[13,q(893,351,1055,341)],[26,q(893,351,1055,341)]]:[[-26,q(893,351,1055,341)],[-13,q(893,351,1055,341)],[-9,q(893,351,1055,350)]],B2)
 const f=face('top',qx(965),qy(352)+.4,0),h=new T.Group;h.add(k.box(1.8,.5,.02,CH));for(const x of [-.45,.1])put(h,k.cyl(.09,.02,BK),x,0,.02);k.part('t-slot',put(f,h,0,0,0),{zoom:8});
 for(const s of [1,-1]){ext(Q([[688,366],[688,350],[798,346],[798,362]]),s>0?23:-57,s>0?57:-23,B2,.03);k.part('t-script',put(face('top',qx(745),qy(347)+1.6,s*40),k.cyl(.12,.02,BK),0,0,0),{zoom:8})}}

/* ===== lens mount: page 11 ===== */
{const F=face('front',-.6,144,-12);
 const r=new T.Group;r.add(k.ring(1.28,1.0,.52,'#3a4045'));for(let i=0;i<90;i++){const a=i/45*Math.PI,q=k.box(.03,.05,.46,'#6d7376');q.rotation.z=a;put(r,q,Math.cos(a)*1.28,Math.sin(a)*1.28,.26)}
 {const h=k.group(r,Math.cos(.95)*1.28,Math.sin(.95)*1.28,.28);h.rotation.z=.95-Math.PI/2;const kn=k.knob(.17,.46,{n:18,mark:0,m:'#6d7376'});kn.rotation.x=-Math.PI/2;h.add(kn)}
 k.part('f-ring',put(F,r,0,0,0),{turn:1,az:-.3});
 const m=new T.Group;m.add(k.ring(1.0,.76,.3,CH));put(m,k.cyl(.78,.02,BK),0,0,-.12);put(m,k.cyl(.5,.02,k.mat('#3b4a5a',{metalness:.6,roughness:.15})),0,0,-.1);for(const a of [.5,2.6,4.7]){const q=k.box(.5,.09,.06,CH);q.rotation.z=a+Math.PI/2;put(m,q,Math.cos(a)*.8,Math.sin(a)*.8,.28)}k.part('f-mount',put(F,m,0,0,.1),{zoom:6});
 const P=(o,x,y,z=0)=>put(F,o,(x+12)/30,(y-144)/30,z);
 for(let i=0;i<7;i++){P(k.box(.03,.95,.02,BK),-53+i*2,167,0);P(k.box(.03,.95,.02,BK),-53+i*2,115,0)}for(let i=0;i<4;i++)P(k.box(.03,.8,.02,BK),-53+i*2,141,0);
 for(const [x,y] of [[-49,186],[28,186],[-49,60],[28,60]]){P(k.cyl(.16,.05,CH),x,y);P(k.cyl(.07,.02,BK,{seg:6}),x,y,.05)}
 for(const y of [186,60])for(const [x,r] of [[-3,.055],[7,.08]])P(k.cyl(r,.02,BK),x,y);
 P(k.text('Unlock',{h:.17}),24,177,.01);const a=k.text('\u2196',{h:.2});P(a,20,171,.01)}

/* ===== front and left control panel: pages 36 and 41 ===== */
ext(Q([[1690,946],[1893,946],[1906,1000],[1893,1042],[1690,1042]]),-58,70,B,.08);
ext(Q([[1560,930],[1893,946],[1906,1000],[1890,1040],[1740,1040],[1670,1010],[1560,950]]),60,77,B,.1);
const rock=(h=.72)=>{const g=new T.Group;const c=k.cyl(.26,.04,BK);c.scale.y=1.3;g.add(c);const b=k.rbox(.24,h,.12,.12,'#50575c');put(g,b,0,0,.03);for(const s of [1,-1])put(g,k.cyl(.12,.06,'#6d7376',{top:.09}),0,s*(h/2-.13),.13);return g};
{const F=face('front',-6.4,27,0),at=(id,o,x,y,q)=>k.part(id,put(F,o,x/30,(y-27)/30,.02),q),t=(s,x,y,h=.1)=>put(F,k.text(s,{h}),x/30,(y-27)/30,.03);
 put(F,k.rbox(3.9,1.02,.02,.08,D),4/30,0,0);
 at('f-vtr',btn(.15,.14,'#d5dadb'),-46,33,{press:1});t('VTR',-46,41);at('f-vs',rock(.74),-28,26,{press:1});t('V-Shift',-28,41);
 at('f-vol',k.knob(.2,.4,{n:28,mark:1,m:'#50575c'}),-48,17,{turn:1});
 {const g=put(F,k.rbox(1.55,.94,.05,.08,'#30353a'),10/30,0,.01)}
 at('f-cls',btn(.11,.12,'#d5dadb'),-3,34,{press:1});t('CLS',8,34,.1).position.z=.07;at('f-sel',btn(.11,.12,'#d5dadb'),-3,19,{press:1});t('Select',9,19,.1).position.z=.07;put(F,k.rbox(.55,.09,.05,.04,'#50575c'),1/30,-.02,.06);
 {const q=new T.Group;q.add(k.rbox(.24,.8,.03,.03,BK));put(q,k.wheel(.34,.17,{m:'#50575c'}),0,0,0);at('f-rot',q,27,27,{turn:1})}}
{const F=face('left',205,135,77.4),at=(id,o,x,y,q)=>k.part(id,put(F,o,(x-205)/30,(y-135)/30,.02),q),t=(s,x,y,h=.1)=>{const e=k.text(s,{h});put(F,e,(x-205)/30,(y-135)/30,.03);return e};
 at('l-awb',btn(.12,.12,'#d5dadb'),12,35.5,{press:1});t('AWB',15,41.5);at('l-bars',btn(.13,.12,'#d5dadb'),41,36,{press:1});t('Bars',42,42);at('l-std',btn(.13,.12,k.mat('#2f9d4f')),59,36.5,{press:1});t('STD file',61,42.5);
 for(const [id,x,y] of [['l-ct',14,21.5],['l-gain',33,22],['l-filt',51,22.5]]){const r=rock(.56);r.rotation.z=-.3;r.children[0].scale.set(.72,1.12,1);at(id,r,x,y,{press:1})}
 t('Col\ntemp',24,28.5,.085);t('Gain',42.5,28.5,.095);t('Filter',61.5,28.5,.095)}

/* ===== rear: straight views on pages 35 and 42. a, b = pixels of that view; 7.05 across and 7.68 down = 1 mm ===== */
{const g=k.group(null,X(qx(657)),Y(qy(666)),0);g.rotation.z=.106;const R=k.face(g,'rear',0,0,.05),x=a=>(a-791)/7.05/30,y=b=>(1425-b)/7.68/30,
 F=(o,a,b,z=.05)=>put(R,o,x(a),y(b),z),p=(id,o,a,b,q)=>k.part(id,F(o,a,b),q),t=(s,a,b,h=.1)=>F(k.text(s,{h}),a,b,.062),sc=(a,b)=>F(k.screw(.12),a,b,.03),
 bx=(a,b,c,d,m,z=0,h=.05,r=.06)=>put(R,k.rbox(x(c)-x(a),y(b)-y(d),h,r,m),(x(a)+x(c))/2,(y(b)+y(d))/2,z),
 ln=(...q)=>{for(let i=0;i<q.length-1;i++){const [a,b]=q[i],[c,d]=q[i+1],l=Math.hypot(x(c)-x(a),y(d)-y(b)),m=k.box(l,.012,.006,G);m.rotation.z=Math.atan2(y(d)-y(b),x(c)-x(a));put(R,m,(x(a)+x(c))/2,(y(b)+y(d))/2,.06)}},
 A=a=>245+(a-27)*1.4018,C=b=>1735+(b-61)*1.396;
 /* right strip: sound */
 bx(912,656,1282,1683,D,0);for(const [a,b] of [[1221,684],[1221,1637]]){F(k.cyl(.2,.06,B),a,b,0);sc(a,b)}
 ln([900,640],[1230,640],[1258,680],[1266,776]);
 const kn=()=>{const n=new T.Group;n.add(k.ring(.2,.17,.03,BK));put(n,k.knob(.165,.36,{n:16,m:'#33383c'}),0,0,0);return n};
 p('b-prog',kn(),985,714,{turn:1});p('b-eng',kn(),1147,714,{turn:1});p('b-prod',kn(),1147,868,{turn:1});t('Progr',1077,677);ln([1015,692],[1105,692]);t('Eng',1073,734);ln([1053,749],[1130,749]);
 const sw=(at,h=.34)=>{const e=new T.Group;e.add(k.rbox(.12,h,.02,.055,BK));const s=put(e,k.cyl(.045,.24,CH,{top:.06,seg:18}),0,at*(h/2-.07),.01);s.rotation.x=-at*.3;return e};
 p('b-route',sw(1),985,866,{press:1});t('Eng',990,804);t('Off',951,864);t('Prod',993,931);p('b-front',sw(1),1046,866,{press:1});t('Prod',1166,798);ln([1046,816],[1046,798],[1130,798]);t('Fcont',1121,931);ln([1046,912],[1046,932],[1085,932]);
 {const e=new T.Group;e.add(k.ring(.46,.36,.08,B));e.add(k.ring(.42,.2,.12,CH));put(e,k.cyl(.36,.05,BK),0,0,.1);put(e,k.ring(.2,.16,.1,CH),0,0,.1);p('b-head',e,1052,1056,{zoom:6})}
 {const h=new T.Group;for(const s of [1,-1])put(h,k.rbox(.035,.11,.01,.015,W),s*.05,-.01,0);const r=put(h,k.ring(.06,.047,.01,W),0,.05,0);F(h,1208,1064,.055)}
 for(const [id,b,n] of [['b-a1',1304,'\u03b1 1'],['b-a2',1550,'\u03b1 2']]){p(id,xl(3,.36),1052,b,{zoom:7});F(k.ring(.46,.42,.03,B),1052,b,.03);t(n,1223,b,.14)}
 /* left block: triax connector */
 bx(302,985,858,1682,B2,-.02);bx(302,1470,858,1682,B,.02);for(const a of [358,820])F(k.screw(.12),a,1540,.075);
 {const l=bx(326,1352,845,1457,CH,.03,.03,.05);F(k.text('THOMSON',{h:.12,color:'#101214',w:800}),408,1373,.07);ln([326,1391],[845,1391])}
 {const h=bx(297,628,888,915,B,.0,.62,.14);bx(300,915,884,990,B2,0,.4,.05);const w=F(k.rbox((858-690)/7.05/30,.17,.04,.02,k.mat('#8f3438',{roughness:.25})),774,723,.61);k.part('b-tally',w,{zoom:7});
  const c=k.group(R,x(465),y(975),.42);c.rotation.x=1.05;const o=new T.Group;o.add(k.cyl(.56,.62,CH));put(o,k.ring(.56,.47,.3,CH),0,0,.6);put(o,k.cyl(.47,.02,BK),0,0,.62);put(o,k.ring(.26,.2,.16,CH),0,0,.62);put(o,k.cyl(.06,.18,GO),0,0,.62);k.part('b-triax',put(c,o,0,0,0),{az:0,el:-.5,zoom:7});
  const u=new T.Group;put(u,k.cyl(.45,1.1,CH),0,0,.66);put(u,k.cyl(.24,3.4,BK),0,0,1.7);k.extra('cable',put(c,u,0,0,0))}
 /* lower panel */
 bx(A(71),C(61),A(762),C(390),D,0);for(const [a,b] of [[110,367],[724,367]]){F(k.cyl(.2,.06,B),A(a),C(b),0);sc(A(a),C(b))}sc(A(222),C(432));sc(A(611),C(432));for(const a of [517,1064])sc(a,592);
 const q=(id,o,a,b,z)=>p(id,o,A(a),C(b),z),T2=(s,a,b,h=.1)=>t(s,A(a),C(b),h);
 q('b-brk',btn(.09,.1,'#d5dadb'),152,103,{press:1});T2('Breaker',153,78);ln([A(124),C(123)],[A(194),C(123)]);T2('Power',150,136);T2('Local',200,157);T2('Off',206,214);T2('Remote',171,257);
 {const e=new T.Group;e.add(k.ring(.2,.13,.05,CH));put(e,k.cyl(.13,.03,BK),0,0,0);const s=put(e,k.cyl(.05,.34,CH,{top:.075}),0,0,.02);s.rotation.x=.28;q('b-pwr',e,157,210,{press:1})}q('b-lamp',(()=>{const e=new T.Group;e.add(k.ring(.1,.075,.05,CH));put(e,k.cyl(.075,.05,'#3b4a40'),0,0,.02);return e})(),110,210);
 ln([A(126),C(269)],[A(194),C(269)]);T2('Call',139,281);q('b-call',sw(1,.3),153,313,{press:1});
 {const e=new T.Group;e.add(k.ring(.27,.24,.1,CH));put(e,k.cyl(.24,.04,BK),0,0,.02);for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]])put(e,k.cyl(.03,.02,GO,{seg:12}),a*.06,b*.06,.06);q('b-data',e,285,148,{zoom:7})}T2('Data',285,78);
 for(const [id,a,n] of [['b-tp',417,'TP'],['b-ext',548,'Ext.video']]){const e=k.bnc();e.scale.setScalar(.95);q(id,e,a,148,{zoom:7});T2(n,a+(n=='TP'?0:3),78)}
 const rn=(r,n)=>{const e=new T.Group;for(let i=0;i<5;i++){const a=i/5*Math.PI*2+Math.PI/2+.63,b=k.rbox(r*.85,r*.22,.14,.02,CH);b.rotation.z=a+Math.PI/2;put(e,b,Math.cos(a)*r*.93,Math.sin(a)*r*.93,0)}e.add(k.ring(r*.9,r*.68,.12,CH));put(e,k.cyl(r*.68,.05,BK),0,0,.02);const P=n==3?[[-.3,.15],[.3,.15],[0,-.3]]:[[0,.45],[-.27,.36],[.27,.36],[-.15,.02],[.15,.02],[-.44,-.12],[0,-.12],[.44,-.12],[-.27,-.4],[.27,-.4],[0,-.5]];P.forEach(([a,b])=>put(e,k.cyl(n==3?.035:.03,.02,'#d9b45a',{seg:12}),a*r*.9,b*r*.9,.06));return e};
 q('b-scr',rn(.27,3),281,313,{zoom:7});T2('Scriptlight',278,230);q('b-aux',rn(.38,11),417,318,{zoom:7});T2('Aux',417,230);q('b-trk',rn(.38,11),548,318,{zoom:7});T2('Tracker',551,230);
 q('b-loc',sw(1),653,120,{press:1});T2('Local',695,92);T2('Ext',687,142);ln([A(717),C(143)],[A(729),C(143)],[A(729),C(222)]);ln([A(577),C(185)],[A(729),C(185)]);
 q('b-sel',(()=>{const e=new T.Group;put(e,k.knob(.19,.3,{n:18,m:'#33383c',mark:1}),0,0,0);return e})(),641,282,{turn:1});for(const [s,a,b,c,d] of [['Ext 1',714,244,663,262],['Ext 2',719,271,668,276],['Mix 1',718,299,668,293],['Mix 2',712,327,663,304]]){T2(s,a,b);ln([A(c),C(d)],[A(691),C(b)])}}

/* ===== 1.5-inch viewfinder, option: pages 12 to 14, 17, 38 and 39 ===== */
{const V=k.group(null,0,0,0),E=[-78,qy(395)-6],s=1.2;V.position.set(X(E[0]),Y(E[1]),Z(36));V.scale.setScalar(s);
 const sol=(R,m)=>{const v=[],n=R[0][1].length,p=(r,i)=>{const [a,b]=R[r][1][(i+n)%n];return [a/30,b/30,R[r][0]/30]},q=(...a)=>a.forEach(p=>v.push(...p));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=p(r,i),b=p(r,i+1),c=p(r+1,i),d=p(r+1,i+1);q(a,b,c);q(b,d,c)}for(let i=1;i<n-1;i++){q(p(0,0),p(0,i+1),p(0,i));q(p(R.length-1,0),p(R.length-1,i),p(R.length-1,i+1))}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;V.add(o);return o};
 const F=(s,x,y,z)=>k.face(V,s,x/30,y/30,z/30);
 /* two-part box: upper and lower half with a seam */
 const up=i=>[[-30+i,1],[40-i*.3,1],[40-i,16-i],[34-i,22-i],[-18+i,24-i],[-30+i,17-i]],lo=i=>[[-30+i,0],[-24+i,-16+i],[-16+i,-22+i],[26-i,-22+i],[40-i*.3,-12+i*.4],[40-i*.3,0]];
 sol([[-62,up(7)],[-54,up(0)],[34,up(0)],[40,up(4)]],B);sol([[-60,lo(7)],[-53,lo(0)],[34,lo(0)],[40,lo(4)]],B2);
 {const f=F('front',-30,9,14),g=new T.Group;g.add(k.rbox(1.35,.3,.04,.02,CH));put(g,k.text('THOMSON',{h:.2,color:'#101214',w:800}),0,0,.045);put(f,g,0,0,0)}
 /* on-air lamps and their switch, in a recess of the front */
 {const f=F('front',-29.5,-7,-8);put(f,k.rbox(1.75,.42,.05,.03,BK),0,0,-.02);const l=new T.Group;for(const x of [-.6,-.25,.1])put(l,k.cyl(.075,.09,k.mat('#a3282d',{roughness:.25})),x,.02,.03);k.part('v-air',l,{zoom:7});f.add(l);const w=k.group(f,.55,.02,.03);w.add(k.ring(.09,.06,.03,CH));const t=put(w,k.cyl(.04,.24,CH,{top:.05}),0,0,0);t.rotation.z=0;t.rotation.y=.5;k.part('v-airs',w,{press:1,zoom:7});put(f,k.text('OFF',{h:.09}),1.05,-.05,.0)}
 put(F('front',-26,-1,-50),k.rbox(.28,1.0,.24,.1,BK),0,0,0);
 /* right half towards the handle: slide for the bracket, three switches below it */
 {const r=F('rear',40,9,-23);put(r,k.box(2.2,.62,.01,BK),0,0,0);for(const a of [.38,-.34])put(r,k.box(2.2,.14,.16,CH),0,a,0);k.part('v-slide',put(r,k.cyl(.07,.1,CH),-.8,.0,.01),{press:1,az:-.5,zoom:8});
  const f=F('rear',40.2,-10.5,-8);[['v-cr',-.4,'CRISP'],['v-zeb',0,'ZEBRA'],['v-txt',.4,'TEXT']].forEach(([id,x,n])=>{const g=new T.Group;g.add(k.cyl(.1,.04,CH,{seg:6}));const s=put(g,k.cyl(.035,.26,CH,{top:.045}),0,0,.02);s.rotation.x=.35;k.part(id,put(f,g,x,-.03,0),{press:1,zoom:7,az:-.4});put(f,k.text(n,{h:.085}),x,.16,.01)});put(f,k.text('OFF',{h:.07}),-.66,-.12,.01)}
 /* wheels for brightness and contrast, behind a wire guard */
 {const f=F('rear',40.2,-9,25);[['v-br',-.25,'BRIGHTN.'],['v-co',.27,'CONTR.']].forEach(([id,x,n])=>{const w=new T.Group;w.add(k.cyl(.24,.16,'#50575c',{top:.22}));put(w,k.box(.03,.3,.01,W),0,0,.16);k.part(id,put(f,w,x,-.12,0),{turn:1,zoom:7,az:-.3});put(f,k.text(n,{h:.075}),x,.22,.01)});
  const wire=[[-.5,.75,0],[-.5,.75,.32],[-.5,-.45,.32],[.5,-.45,.32],[.5,.75,.32],[.5,.75,0]].map(a=>new T.Vector3(...a)),c=new T.CurvePath();for(let i=0;i<5;i++)c.add(new T.LineCurve3(wire[i],wire[i+1]));f.add(k.mesh(new T.TubeGeometry(c,80,.045,10),CH))}
 /* tilting eyepiece: mirror housing, release plate, dioptre ring, tube and bellows */
 const v=k.group(V,4/30,0,68/30);v.rotation.z=.55;
 {const h=new T.Shape;h.moveTo(1.0,.9);h.lineTo(1.0,-.75);h.lineTo(.8,-1);h.lineTo(.42,-1);h.lineTo(-1.15,.55);h.lineTo(-1.15,.9);h.closePath();put(k.face(v,'top',0,-.86,0),k.ext(h,1.72,B,.1),0,0,0);
  const c=k.face(v,'top',.42,.93,0);const pl=new T.Group;pl.add(k.rbox(1.0,1.0,.08,.06,B2));const o=k.cyl(.17,.06,'#50575c');o.scale.set(1.25,1,1);put(pl,o,.05,0,.08);k.part('v-rel',put(c,pl,0,0,0),{press:1,zoom:8});put(k.face(v,'top',.98,.94,0),k.box(.12,.9,.14,CH),0,0,0);
  const c2=k.face(v,'bottom',.42,-.93,0);const p2=new T.Group;p2.add(k.rbox(1.0,1.0,.08,.06,B2));const o2=k.cyl(.17,.06,'#50575c');put(p2,o2,.05,0,.08);k.part('v-rel',put(c2,p2,0,0,0),{press:1})}
 const t=k.face(v,'rear',1.0,0,0);put(t,k.cyl(.92,.3,B),0,0,0);for(let i=0;i<20;i++){const a=i/10*Math.PI,q=k.box(.02,.02,.18,W);put(t,q,Math.cos(a)*.92,Math.sin(a)*.92,.2)}
 {const g=new T.Group;g.add(k.cyl(.97,.44,B2));for(let i=0;i<30;i++){const a=i/15*Math.PI,q=k.box(.06,.1,.42,'#50575c');q.rotation.z=a;put(g,q,Math.cos(a)*.98,Math.sin(a)*.98,.22)}k.part('v-dio',put(t,g,0,0,.32),{turn:1,az:.3,el:.1,zoom:8})}
 put(t,k.cyl(.78,.3,B),0,0,.7);k.part('v-tube',put(t,k.cyl(.86,.85,B),0,0,.92),{turn:1,az:.4,zoom:8});
 {const f=k.group(t,.86,0,1.4);f.rotation.y=Math.PI/2;put(f,k.box(.62,.05,.015,BK),0,0,0);const g=new T.Group;g.add(k.cyl(.15,.26,CH));put(g,k.rbox(.12,.4,.08,.05,CH),0,.24,.14);k.part('v-tl',put(f,g,-.12,0,0),{turn:1,az:.6,zoom:8})}
 {const pr=[[.8,0],[.86,.05],[1.04,.2]];for(let i=0;i<4;i++)pr.push([1.04,.24+i*.3],[1.05,.28+i*.3],[.84,.42+i*.3],[.84,.44+i*.3]);pr.splice(-2,2,[.9,1.36],[1.07,1.5],[1.03,1.51],[.84,1.36],[.7,1.1],[.7,.1]);const g=new T.LatheGeometry(pr.map(a=>new T.Vector2(a[0],a[1])),64),m=k.mesh(g,k.mat('#101214',{roughness:.9}));m.material.side=T.DoubleSide;m.rotation.x=Math.PI/2;k.part('v-eye',put(t,(()=>{const o=new T.Group;o.add(m);return o})(),0,0,1.77),{az:.5,zoom:8});put(t,k.cyl(.68,.02,k.mat('#4b5a6d',{metalness:.7,roughness:.1})),0,0,2.0)}
 /* tube for a microphone at the camera's right */
 {sol([[-69,[[10,14],[36,14],[36,22],[10,22]]],[-20,[[10,14],[36,14],[36,22],[10,22]]]],B2);const m=F('front',8,18,-84),g=new T.Group;g.add(put(new T.Group,k.ring(.46,.38,1.1,B),0,0,-1.0));k.part('v-mic',put(m,g,0,0,0),{zoom:7});k.part('v-mics',put(F('right',26,18,-97),k.knob(.12,.3,{n:14,m:CH,mark:0}),0,0,0),{turn:1,zoom:8});
  const M=new T.Group,w=k.mat('#17191b',{roughness:1});put(M,k.cyl(.36,3.4,B2),0,0,-2.6);put(M,k.cyl(.36,.7,B2,{top:.36}),0,0,-3.2);put(M,k.cyl(.62,1.4,w,{top:.78}),0,0,.6);put(M,k.cyl(.78,2.4,w,{top:.42}),0,0,1.95);k.extra('mic',put(m,M,0,0,0))}
 k.extra('vf',V);
 const pts=[[-108,210,-24],[-70,188,-38],[-20,186,-62],[-9,172,-67],[-9,130,-67],[-9,68,-67],[0,48,-80],[40,40,-92],[70,52,-90],[92,qy(906),-83],[112,qy(906),-83]].map(p=>new T.Vector3(X(p[0]),Y(p[1]),Z(p[2])));k.extra('vf',S.add&&(()=>{const o=new T.Group;o.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),90,.09,10),BK));put(o,k.face(null,'front',X(105),Y(qy(906)),Z(-83)),X(105),Y(qy(906)),Z(-83)).add(k.cyl(.31,1.0,CH,{top:.2}));S.add(o);return o})())}

{const g=k.group(null,X(120),Y(-17),0),m='#50575c',b=(x0,x1,y0,y1,z,c)=>{const o=k.rbox((x1-x0)/30,(y1-y0)/30,z/15,.03,c||m);return put(g,o,((x0+x1)/2-110)/30,(y0+y1)/60,-z/30)};
 b(-12,105,-4,8,26);b(100,240,-8,2,26);b(192,240,2,17,26);for(const s of [-1,1]){const r=b(-6,45,8,13,5,CH);r.position.z+=s*17/30}
 put(k.face(g,'top',(216-110)/30,17/30,0),k.cyl(.2,.22,CH),0,0,0);
 {const f=k.face(g,'left',(108-110)/30,0,27/30),l=new T.Group;l.add(k.cyl(.16,.28,k.mat('#b3262b')));put(l,k.rbox(.5,.16,.14,.06,k.mat('#b3262b')),.2,0,.1);k.part('t-lock',put(f,l,-.1,.05,0),{press:1});const h=new T.Group;h.add(k.rbox(.22,.6,.3,.05,CH));k.part('t-rel',put(f,h,.6,.05,0),{press:1})}
 {const f=k.face(g,'rear',(240-110)/30,5/30,0),l=new T.Group;l.add(k.cyl(.14,.2,CH));put(l,k.rbox(.62,.17,.12,.06,CH),.22,0,.12);k.part('t-rear',put(f,l,-.4,0,0),{turn:1})}
 k.extra('plate',k.part('t-plate',g,{zoom:12}))}
}
