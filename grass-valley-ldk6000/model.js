/* 3D model of the Grass Valley LDK 6000 camera head with the TriaxHD, HD Fibre or HD-SDI adapter and the 2-inch viewfinder LDK 5302/60, and the break-out box LDK 8275.
   Source: LDK 6000 user's guide 2005. Head: side view page 40, front and left side page 62, right side pages 29 and 41. The head is the same housing as that of the LDK 100 and 200 (line by line the same side view),
   so this model shares its code with grass-valley-ldk200. Triax and fibre adapter: straight views pages 44 and 50, height 205 mm (page 19). HD-SDI adapter: side view page 40, rear view page 52, 225 mm high (page 20).
   Break-out box: page 56, which gives no sizes. The viewfinder shape comes from grass-valley-ldk8000 (same LDK 5302/60).
   All positions here are in mm: X from the front plate to the rear, Y from the base up, Z from the lens axis to the camera's left. 1 unit = 30 mm. */
function LDK6000Model(k,ver){
if(ver=="box")return LDK8275Model(k);
const T=k.T,S=k.scene,B='#2b2f33',B2='#212529',D='#151719',BK='#090a0b',G='#a9b0b2',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3});
const X=x=>(x-150)/30,Y=y=>(y-121)/30,Z=z=>z/30,put=k.put,lab=(f,s,x,y,h=.09,o={})=>put(f,k.text(s,{h,...o}),x/30,y/30,o.z??.012);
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
/* points read from the side view, in pixels of that copy */
const px=x=>(x-800)/2.6,py=y=>(1342-y)/2.6,PX=a=>a.map(p=>p.length==4?[px(p[0]),py(p[1]),px(p[2]),py(p[3])]:[px(p[0]),py(p[1])]);
const SM=131;                                                                            // seam between head and adapter

/* ===== camera head ===== */
const top=x=>163+22.5*x/SM;
const hp=(b,t,x0=1,x1=SM)=>[[x0,b],[x1,b],[x1,top(x1)-t],[x0,top(x0)-t]];
solid([[-52,hp(46,0)],[50,hp(46,0)],[58,hp(54,1.5)],[61,hp(56,5,2)]],B);
ext([[-8,0],[13,0],[21,3],[38,28,62,35],[92,38,SM-.6,38],[SM-.6,57],[-1,57],[-11,28],[-11.5,6]],-50,60,B2);
ext([[-3,50],[1,50],[1,162],[-3,160]],-52,60,B,.03);                                     // front plate
{const L=face('left',150,121,61.2),P=(x,y)=>[x-150,y-121],at=(o,x,y,z=0)=>put(L,o,(x-150)/30,(y-121)/30,z);
 plate(L,[P(1.5,157),P(1.5,141),P(27,141),P(26,150,22,161,18,162)].map((p,i)=>i==3?[26-150,150-121]:p).concat([P(18,161)]),.02,'#30353a');
 /* front half of the large panel that runs on over the seam */
 plate(L,[P(40,161),P(61,76),P(66,72),P(SM-1,82.5),P(SM-1,178)],.03,D);
 /* filter list: letters for the effect filter, numbers for the ND filter, page 22 */
 [['A','1','Clear','Clear'],['B','2','Star 4P','ND1/4'],['C','3','Star 6P','ND1/16'],['D','4','Soft Focus','ND1/64']].forEach(([a,n,l,r],i)=>{const y=[126,117,107,97][i];for(const [c,x] of [[a,26.2],[n,32]]){at(k.box(.15,.27,.012,W),x,y,.008);const t=k.text(c,{h:.11,color:'#101214',w:700});at(t,x,y,.022)}const p=k.text(l,{h:.08}),q=k.text(r,{h:.08});at(p,21.4-l.length*.66,y,.016);at(q,35.8+r.length*.72,y,.034)});
 scr(L,8-150,154-121,.02);scr(L,122-150,167-121,.03);scr(L,124-150,50-121,0);
 k.part('l-card',at(k.rbox(.2,1.84,.03,.06,BK),113.5,112,.03),{zoom:7});
 {const g=new T.Group;g.add(k.frame(.32,.19,.012,.02,.03,W));put(g,k.box(.09,.014,.006,W),-.2,0,.004);at(g,124.6,112.5,.045);const t=k.text('Smart\ncard',{h:.085});at(t,123.6,103,.045)}
 for(const [id,x,n] of [['l-vtr',22.7,'SW1'],['l-ext',38,'SW2'],['l-std',53.5,'Std.\nFile']]){k.part(id,at(btn(.1,.12,id=='l-std'?k.mat('#2f9d4f'):'#d5dadb'),x,67.7,.01),{press:1});at(k.text(n,{h:.085}),x,79.5,.014)}
 /* slanted strip with four switches */
 const s=k.group(null,X(35),Y(52),Z(62.5));s.rotation.x=-.42;const f=k.face(s,'left',0,0,0);
 plate(f,[[-35,6],[28,6],[32,4],[29,-2],[20,-6],[-30,-6]],.14,B2,-.1);
 [['l-gain',8.5],['l-bars',23],['l-ct',38],['l-bstr',53.5]].forEach(([id,x],i)=>k.part(id,put(f,tog({w:i%2?.17:.13,h:.24,y:i%2?-.04:0,t:i%2?.35:0}),(x-35)/30,.5/30,.055),{press:1,el:.1}));
 /* power switch: a lever in a tilted recess, at the lower end when on (page 62) */
 const g=k.group(null,X(17),Y(25),Z(60.3)),q=k.face(g,'left',0,0,0);q.rotation.z=.6;q.add(k.rbox(.8,.46,.03,.05,'#50575c'));put(q,k.rbox(.7,.36,.02,.04,BK,0),0,0,.03);
 {const l=put(q,k.cyl(.05,.3,CH,{top:.075,seg:18}),-.24,0,.03);l.rotation.y=-.5;const t=k.text('Power\non',{h:.085}),u=k.text('Power\noff',{h:.085});t.rotation.z=u.rotation.z=.35;put(q,t,-.6,-.02,.012);put(q,u,.6,.02,.012)}k.part('l-power',q,{zoom:6});scr(face('left',150,121,60.2),-2-150,7-121,.01)}
/* front plate: lens mount, one filter switch, holes */
{const F=face('front',-3,103,0);
 plate(F,[[-46,-46],[54,-46],[54,56],[-46,54]],.05,B,-.02);
 put(F,k.cyl(1.56,.12,B2),0,0,0);const r=new T.Group;r.add(k.ring(1.5,1.06,.34,'#4a5055'));for(let i=0;i<60;i++){const a=i/30*Math.PI,q=k.box(.05,.04,.28,'#7a8285');q.rotation.z=a;put(r,q,Math.cos(a)*1.5,Math.sin(a)*1.5,.17)}const kn=k.knob(.13,.42,{n:16,mark:0,m:'#50575c'});kn.rotation.y=Math.PI/2;put(r,kn,1.42,-.5,.2);k.part('f-lock',put(F,r,0,0,.1),{turn:1,az:-.3});
 const m=new T.Group;m.add(k.ring(1.24,.98,.06,CH));put(m,k.cyl(1.0,.02,BK),0,0,-.2);put(m,k.cyl(.6,.02,k.mat('#3b4a5a',{metalness:.6,roughness:.15})),0,0,-.17);k.part('f-mount',put(F,m,0,0,.34),{zoom:6});
 for(const [x,y] of [[-34,32],[38,34],[38,-34]])put(F,k.cyl(.12,.02,BK),x/30,y/30,.04);
 /* two filter switches on one axis, pages 22 and 26 */
 {const f=k.group(F,46/30,43.5/30,.05),nk=(r,h,n,c)=>{const g=new T.Group;g.add(k.cyl(r,h,c,{seg:40}));for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=k.rbox(r*.42,r*.45,h*.9,.03,'#30353a');q.rotation.z=a;put(g,q,Math.cos(a)*r*1.04,Math.sin(a)*r*1.04,.01)}return g};
  k.part('f-nd',put(f,nk(.4,.22,8,'#1c1f22'),0,0,0),{turn:1,az:.55,el:-.25,zoom:9});const g=nk(.3,.22,8,'#23272a');put(g,k.cyl(.16,.05,'#3a4045'),0,0,.22);k.part('f-fx',put(f,g,0,0,.24),{turn:1,az:.55,el:-.25,zoom:9})}
 /* cable clips along the camera's right edge */
 k.part('f-clip',put(face('front',0,121,-57),k.rbox(.3,.36,.24,.05,BK),0,0,0),{zoom:8});k.part('f-clip',put(face('front',0,73,-57),k.rbox(.3,.36,.24,.05,BK),0,0,0))}
/* control panel below the lens, leaning back. Order and places: pages 28 and 13 */
{const g=k.group(null,X(-6.3),Y(42.5),0);g.rotation.z=-.355;const F=k.face(g,'front',0,0,0),at=(id,o,x,y,opt)=>k.part(id,put(F,o,x/30,y/30,.05),{press:1,el:-.05,...opt});
 plate(F,[[-41,-15],[54,-15],[54,13],[-41,13]],.03,D);
 at('f-vtr',btn(.115,.12,'#d5dadb'),-25,4);at('f-vs',tog({w:.17,h:.2}),-14,4);at('f-exp',tog({w:.17,h:.2}),-3,4);at('f-wb',tog({w:.17,h:.2}),8,4);at('f-cs',btn(.1,.1,'#d5dadb'),18.5,4);
 at('f-aud',k.knob(.24,.24,{n:24,mark:1,m:'#50575c'}),-19,-9,{turn:1,press:0});at('f-sel',btn(.12,.14,'#d5dadb'),15.5,-8);
 {const q=new T.Group;q.add(k.rbox(.24,.56,.02,.03,BK));put(q,k.wheel(.26,.15,{m:'#33383c'}),0,0,0);at('f-rot',q,26,-5,{turn:1,press:0})}
 {const t=(s,x,y,h=.075)=>put(F,k.text(s,{h}),x/30,y/30,.045);t('Start',-25,9.6);t('V\nshift',-14,10.3,.065);t('Exp.\nTime',-3,10.3,.065);t('White\nBal',8,10.3,.065);t('Clean\nscan',18.5,9.8,.065);t('Nom. level',-31,-13.2,.065)}
 scr(F,42,9,.03,.09);
 /* shoe for the tripod plate at the bottom edge */
 const b=face('front',-8,0,0);for(const s of [-1,1])plate(b,s<0?[[-34,-1],[-14,-1],[-20,-7],[-34,-7]]:[[14,-1],[34,-1],[34,-7],[20,-7]],.4,B2,-.4)}
/* right side: housing with two connectors below it */
{const o=(x0,x1,b,t)=>[[x0,b+8],[x0+8,b],[x1-6,b],[x1,b+6],[x1,t-6],[x1-8,t],[x0+10,t],[x0,t-10]];
 solid([[-100,o(16,112,72,148)],[-94,o(10,119,67,157)],[-74,o(4,124,64,165)],[-50,o(1,SM+1,64,166)]],B);
 solid([[-97,[[14,40],[22,38],[30,46],[31,80],[14,80]]],[-90,[[6,36],[24,34],[33,44],[34,80],[6,80]]],[-52,[[1,34],[24,32],[36,42],[38,80],[1,80]]]],B);   // the housing comes down at the front
 ext([[-1,4],[8,0],[44,2],[52,24,66,33],[92,38,SM-1,38],[SM-1,66],[-1,66]],-60,-48,B2);
 const b=face('bottom',64,64,-76);
 for(const [id,x] of [['s-lens',80],['s-mic',52]]){const g=new T.Group;if(id=='s-mic')g.add(xl(3,.28));else g.add(round(.25,12,1));k.part(id,put(b,g,(x-64)/30,0,0),{n:[0,-1,.1],az:0,el:-.55,zoom:8})}
 {const t=face('top',52,163,-72);put(t,k.cyl(.44,.09,D),0,0,-.03);k.part('s-vf',put(t,round(.3,20),0,0,.05),{n:[0,1,-.35],zoom:8})}
 /* clip that holds the cables low at the front */
 {const f=face('right',4,30,-90);const c=new T.Group;c.add(k.ring(.34,.2,.34,BK));k.part('s-clip',put(f,c,0,0,0),{zoom:8})}
 {const r=face('right',33,14,-60.3),g=new T.Group;g.rotation.z=.5;g.add(k.rbox(1.0,.46,.05,.08,CH));put(g,k.dsub?k.dsub(.62,.24,9):k.box(.6,.2,.05,BK),0,0,.04);k.part('s-232',put(r,g,0,0,0),{zoom:7})}
 const R=face('right',150,121,-60);scr(R,150-124,50-121,.03);scr(face('right',150,121,-52),150-126,170-121,.02);
 /* lever of the shoulder pad, page 20 */
 {const f=face('right',126,31,-47),g=new T.Group;g.add(k.rbox(.55,.3,.2,.05,D));put(g,k.rbox(.4,.16,.12,.04,'#50575c'),-.04,.02,.16);k.part('s-pad',put(f,g,0,0,0),{press:1,zoom:7})}}
/* grooves on the top */
for(const s of [1,-1])put(face('top',76,178,s*44),k.box(2.0,.09,.02,BK),0,0,0);
/* shoulder pad: outline from the side view */
ext([[22,5],[41,5],[60,27,90,27],[122,27,149,4],[161,4],[153,20],[133,40],[90,41],[56,37],[36,24]],-46,46,BK,.12);

/* ===== handle ===== */
ext(PX([[800,935],[800,765],[822,722],[905,722],[1000,717],[1170,714],[1345,722],[1350,760],[1372,815],[1372,840],[1290,840],[1284,790],[1270,771],[910,825],[905,850],[861,860],[861,935]]),-14,14,B2,.13);
ext(PX([[800,925],[800,900],[950,888],[948,905]]),-24,24,B2,.06);
{const t=face('top',52,240,0);put(t,k.ring(.3,.17,.1,CH),0,0,0);put(t,k.cyl(.17,.02,BK),0,0,.04);k.part('h-light',put(t,k.cyl(.17,.03,'#50575c'),0,0,.05),{zoom:8});
 {const f=face('rear',211,232,0);k.part('h-tally',put(f,k.rbox(.62,.4,.08,.08,k.mat('#8f3438',{roughness:.25})),0,0,0),{zoom:8})}
 /* two knobs at the front, page 24; page 15 names the lower one as the lever that holds the round bar */
 const f=face('left',28,220,14);put(f,k.cyl(.23,.16,CH),0,0,0);put(f,k.cyl(.09,.06,BK),0,0,.16);
 {const q=face('left',32,196,14),g=new T.Group;g.add(k.cyl(.2,.2,CH));const l=k.rbox(.2,.5,.14,.09,CH);put(g,l,-.03,.15,.14);put(g,k.cyl(.06,.02,BK),0,0,.28);k.part('h-lever',put(q,g,0,0,0),{turn:1})}
 /* round bar, locking ring and bracket plate */
 put(face('front',12,213,0),k.cyl(.36,.7,CH),0,0,0);{const r=k.knob(.56,.3,{n:40,m:'#50575c',mark:0});k.part('v-lock',put(face('front',-50,213,0),r,0,0,0),{turn:1,n:[.3,.4,-.5],zoom:8})}put(face('front',-8,213,0),k.cyl(.36,1.75,CH),0,0,0);put(face('front',-59.5,213,0),k.rbox(1.05,.6,.06,.03,CH),0,0,0)}

/* ===== adapters ===== */
const plq=(f,x,y,r)=>{const g=k.group(f,x/30,y/30,.02);g.rotation.z=r;g.add(k.rbox(1.9,.36,.03,.03,'#101214'));put(g,k.text('grass valley',{h:.2,color:'#c9cfd0'}),.1,0,.035);return g};
if(ver=='sdi'){
/* LDK 5490: side view page 40 (3.55 pixels of a 900 dpi copy = 1 mm), rear view page 52 (6.3 pixels of a 500 dpi copy = 1 mm) */
const P=p=>p.map(([x,y])=>[SM+(x-757)/3.55,(1019-y)/3.55]),cut=(o,i)=>{const c=[o.reduce((s,p)=>s+p[0],0)/o.length,o.reduce((s,p)=>s+p[1],0)/o.length];return o.map(([x,y])=>[x<SM+1?x:x+(x>c[0]?-i:0),y+(y>c[1]?-i:i)])};
/* side covers: one shell on each side, the panel lies between them */
const cov=P([[757,890],[962,890],[972,880],[976,740],[977,600],[960,450],[947,380],[905,332],[757,367]]),low=P([[757,890],[962,890],[972,880],[975,775],[757,790]]);
for(const s of [1,-1]){solid((s>0?[[46,cov],[54,cov],[60,cut(cov,1.5)],[62.5,cut(cov,7)]]:[[-62.5,cut(cov,7)],[-60,cut(cov,1.5)],[-54,cov],[-46,cov]]),B)}
ext([[SM,36.3],[186,36.3],[190,40],[191.5,69],[181,79],[193.5,90.5],[187.5,161],[178,182],[SM,184]],-47,47,B2,.03);
/* hood */
const hood=P([[757,370],[826,250],[862,247],[1060,283],[1085,290],[1106,380],[1106,408],[1097,416],[958,447],[905,385]]);
solid([[-55,cut(hood,4)],[-51,hood],[51,hood],[55,cut(hood,4)]],B);
/* slide mount on top */
ext(P([[863,262],[863,232],[1060,232],[1060,285]]),-24,24,B2,.03);for(const s of [1,-1])solid([[s*(s>0?9:21),P([[863,232],[1033,232],[1033,216],[863,216]])],[s*(s>0?21:9),P([[863,232],[1033,232],[1033,216],[863,216]])]],B2);
k.part('d-mount',put(face('top',188,221.8,0),k.box(1.55,.5,.02,CH),0,0,0),{zoom:8});
/* four round lamps or keys at the back of the hood */
{const g=k.group(null,X(226.5),Y(200),0);g.rotation.z=.23;const f=k.face(g,'rear',0,0,0);put(f,k.rbox(1.28,.27,.02,.13,D),.03,0,0);[521,582,648,712].forEach((p,i)=>k.part(i?'d-dots':'d-lamp',put(f,k.cyl(.095,.04,i?'#7a8285':'#49c763'),(p-610)/6.3/30,0,.02),{zoom:7}))}
/* underside of the hood: panel leaning, connectors hang down */
{const g=k.group(null,X(207),Y(164.9),0);g.rotation.z=.22;const f=k.face(g,'bottom',0,0,0);
 /* face bottom: x runs to the rear, y runs across. The test below keeps it right for this kit */
 const o0=new T.Vector3(1,0,0),at=(id,o,px,x,opt)=>{const h=k.group(g,(x-207)/30,-.02,-(px-610)/6.3/30);const q=k.face(h,'bottom',0,0,0);q.add(o);return k.part(id,h,{n:[.55,-.75,0],zoom:7,az:0,el:0,...opt})};
 const bn=()=>{const b=k.bnc();b.scale.setScalar(.85);return b};
 at('d-sdi',bn(),386,217);at('d-sdi',bn(),861,217);at('d-sdi',bn(),863,199);
 {const q=new T.Group;q.add(k.rbox(.84,.84,.05,.05,'#33383c'));q.add(xl(4,.33,1));at('d-in',q,382,197)}
 {const q=new T.Group;q.add(k.ring(.26,.2,.14,CH));q.add(k.cyl(.2,.06,D));const l=put(q,k.cyl(.05,.26,CH,{top:.065}),0,0,.05);l.rotation.x=.4;at('d-sel',q,547,213)}
 at('d-brk',btn(.05,.12,'#d5dadb'),482,205);
 {const q=new T.Group;q.add(k.ring(.44,.36,.55,CH));put(q,k.cyl(.36,.04,BK),0,0,.05);const M=[[0,.02,1],[-.09,-.1,1],[.09,-.1,1]];for(const [x,y] of M)put(q,k.cyl(.045,.3,GO,{seg:14}),x,y,.08);for(let i=0;i<23;i++){const r=i<14?.28:.19,n=i<14?14:9,A=(i<14?i:i-14)/n*Math.PI*2;put(q,k.cyl(.014,.26,GO,{seg:8}),Math.cos(A)*r,Math.sin(A)*r,.08)}at('d-multi',q,705,204)}
 /* multicore cable */
 {const h=k.group(g,(204-207)/30,-.55,-(705-610)/6.3/30);h.rotation.z=.12;const f=k.face(h,'bottom',0,0,0),c=new T.Group;c.add(k.cyl(.4,.5,D));put(c,k.cyl(.22,3.2,BK),0,0,.5);k.extra('cable',k.part('d-cable',put(f,c,0,0,0),{zoom:7}))}}
/* row of four connectors on the ledge lower down */
{const g=k.group(null,X(187.5),Y(84.4),0);g.rotation.z=.92;const at=(id,o,px)=>{const h=k.group(g,.05,-.0,-(px-610)/6.3/30);k.face(h,'bottom',0,0,0).add(o);return k.part(id,h,{n:[.6,-.6,0],az:0,el:0,zoom:7})};
 const bn=()=>{const b=k.bnc();b.scale.setScalar(.75);return b};at('d-out',round(.24,4),383);at('d-lcp',round(.21,12,1),557);at('d-cvbs',bn(),702);at('d-vf',bn(),855);
 const r=k.group(null,X(192.6),Y(99),0);r.rotation.z=.08;const f=k.face(r,'rear',0,0,.05);for(const [s,p] of [['DC out',383],['LCP',554],['CVBS',698],['VF',854]])put(f,k.text(s,{h:.11}),(p-610)/6.3/30,0,0)}
{const f=face('right',150,121,-62.6),L=face('left',150,121,62.6);for(const [F,s] of [[f,-1],[L,1]]){put(F,k.ring(.11,.05,.03,CH),s*(160.5-150)/30,(43-121)/30,-.02)}}
/* foot */
ext(P([[850,890],[978,890],[1049,955],[1049,1012],[1112,1012],[1112,1023],[1040,1023],[1037,1018],[1037,961],[972,902],[850,902]]),-15.5,15.5,CH,.02);k.part('d-foot',put(face('rear',214,12,0),k.box(1.0,.5,.02,CH),0,0,-.05),{zoom:8});
}else{
/* LDK 5460 and LDK 5476: side view page 44, 1.6 pixels = 1 mm (height 205 mm). Rear view: 2.4 pixels = 1 mm */
const P=p=>p.map(a=>a.length==4?[SM+(a[0]-815)/1.6,(1513-a[1])/1.6,SM+(a[2]-815)/1.6,(1513-a[3])/1.6]:[SM+(a[0]-815)/1.6,(1513-a[1])/1.6]);
const cv=i=>P([[815,1440],[880,1440],[1010,1488],[1137,1441],[1141,1435],[1083,1186],[1000,1188],[905,1196],[815,1215]]).map(([x,y],j)=>[x-(j>2&&j<7?i*.7:0),y-(j>4?i:0)+(j<4?i*.6:0)]);
solid([[-60,cv(8)],[-57,cv(2)],[-47,cv(0)],[47,cv(0)],[57,cv(2)],[60,cv(8)]],B);
ext(P([[816,1405],[816,1453],[900,1455,943,1512],[1110,1512],[1110,1440],[1010,1475]]),-48,48,B2,.05);
for(const s of [1,-1]){const F=face(s>0?'left':'right',150,121,s*60.2);for(const [x,y] of [[826,1241],[829,1433],[1069,1203],[1119,1428]]){const [[a,b]]=P([[x,y]]);scr(F,s*(a-150),b-121,-.12)}scr(face(s>0?'left':'right',150,121,s*48.2),s*(P([[952,1493]])[0][0]-150),12.5-121,0)}
{const L=face('left',150,121,60.1),Q=(x,y)=>{const [[a,b]]=P([[x,y]]);return [a-150,b-121]};plate(L,[Q(816,1385),Q(870,1378),Q(885,1366),Q(925,1220),Q(925,1203),Q(816,1222)],.03,D);
 k.part('a-name',plq(L,243-150,176-121,.05),{zoom:9});k.part('a-name',plq(face('right',150,121,-60.1),150-243,176-121,-.05),{zoom:9})}
/* top: foot of the handle and slide mount */
ext(P([[897,1198],[897,1190],[957,1190],[957,1194]]),-16,16,B2,.03);
{const q=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];ext(q(229,201,275,205),-22,22,B2,.05);for(const s of [1,-1]){solid([[s*8.5,q(229,205,275,206)],[s*4,q(229,209,275,210)],[s*20,q(229,205,275,210)]],B2)}k.part('a-mount',put(face('top',252,205.5,0),k.box(1.5,.24,.02,CH),0,0,-.02),{zoom:8})}
/* sockets low on the sides */
{const l=face('left',292.5,12.5,48);for(const [id,x,n] of [['a-aux',0,'Aux'],['a-trk',23.5,'Tracker']]){k.part(id,put(l,round(.3,11),x/30,0,0),{zoom:7});put(l,k.text(n,{h:.1}),(x-(x?0:13))/30,x?13.4/30:-2/30,.014)}
 const r=face('right',277,12,-48);{const b=k.bnc();b.scale.setScalar(.9);k.part('a-ref',put(r,b,0,0,0),{zoom:7})}const g=k.group(r,.72,0,0);g.add(k.frame(.72,.32,.012,.05,.012,G));put(g,k.text('REF\nIN',{h:.09}),-.17,0,.012);put(g,k.box(.2,.012,.01,W),.18,0,.01);put(g,k.ring(.045,.033,.01,W),.24,0,.01)}
/* back panel. a, b = pixels of the rear view on page 44 (1414 pixels = page width) */
{const g=k.group(null,X(SM+(1112-815)/1.6),Y((1513-1310)/1.6),0);g.rotation.z=.229;const R=k.face(g,'rear',0,0,.01),x=p=>(p-776)/2.4/30,yy=p=>(1047-p)/2.46,y=p=>(yy(p)-126.9)/.974/30,F=(o,a,b,z=.05)=>put(R,o,x(a),y(b),z),p=(id,o,a,b,opt)=>k.part(id,F(o,a,b),opt),t=(s,a,b,h=.08)=>F(k.text(s,{h}),a,b,.058);
 const bx=(a,b,c,d,m,z=0,h=.04)=>put(R,k.rbox(x(c)-x(a),y(b)-y(d),h,.04,m),(x(a)+x(c))/2,(y(b)+y(d))/2,z);
 bx(657,548,893,965,D);for(const a of [674,868])scr(R,x(a)*30,y(555)*30,.04,.09);
 const line=q=>{for(let i=0;i<q.length-1;i++){const [a,b]=q[i],[c,d]=q[i+1],l=Math.hypot(x(c)-x(a),y(d)-y(b)),m=k.box(l,.012,.006,G);m.rotation.z=Math.atan2(y(d)-y(b),x(c)-x(a));put(R,m,(x(a)+x(c))/2,(y(b)+y(d))/2,.052)}},box=(a,b,c,d)=>line([[a,b],[c,b],[c,d],[a,d],[a,b]]);
 box(673,585,882,924);line([[657,683],[882,683]]);line([[727,683],[727,924]]);for(const a of [683,719])line([[a,712],[a,914]]);box(775,648,849,681);box(755,813,802,854);box(807,708,882,772);
 line([[846,634],[849,634],[849,613],[853,613]]);line([[809,661],[819,661],[819,674],[830,674]]);line([[748,783],[748,828],[755,828]]);
 const sl=(w,h,at)=>slide(w,h,at);
 p('a-route',sl(.12,.36,0),803,626);p('a-pvol',sl(.12,.36,.9),838,626);p('a-ext',sl(.12,.36,.9),803,665);p('a-loc',sl(.12,.36,.9),838,665);
 for(const [s,a,b] of [['Eng',784,614],['Off',782,623],['Prod',786,633],['Front',820,614],['Rear',821,633],['Ext',787,657],['Mix',787,669],['Loc',820,657]])t(s,a,b,.075);
 for(const [id,b] of [['a-prod',613],['a-prog',651],['a-eng',688]]){const h=new T.Group;h.add(k.ring(.27,.22,.03,BK));const n=put(h,k.knob(.2,.24,{n:18,m:'#33383c'}),0,0,0);p(id,h,876,b,{turn:1})}
 {const f=k.face(g,'right',-(0)/30,0,-47.6/30);[['Prod',613],['Progr',651],['Eng',688]].forEach(([s,b])=>{const q=k.text(s,{h:.1});q.rotation.z=Math.PI/2;put(R,q,x(895.5),y(b),.056)})}
 p('a-call',btn(.1,.1,'#d5dadb'),809,695,{press:1});t('Call',829,695);
 t('CVBS (option)',772,706);for(const [id,b] of [['a-cvbs',732],['a-vf',783]]){const q=k.bnc();q.scale.setScalar(.92);p(id,q,778,b,{zoom:7});F(k.ring(.05,.037,.01,W),749.5,b,.052);line([[742,b],[747,b]])}
 t('Mic',815,785);t('VF',764,822);t('Ext',793,822);p('a-vfs',sl(.18,.1,-.9),778,822);t('Front Rear 48V',778,836,.055);p('a-m1s',sl(.27,.11,0),778,846);
 p('a-head',xl(5,.36),845,740);p('a-m1',xl(3,.36),848,817);{const q=xl(4,.36,1);p('a-in',q,848,887)}t('DC in',817,917);
 p('a-scr',round(.24,3),778,887);t('Script\nLight',743,886);p('a-brk',btn(.055,.08,'#d5dadb'),777,918,{press:1});t('Breaker',748,917);p('a-pon',k.cyl(.07,.04,'#49c763'),778,936);t('Power on',750,936);
 for(const [a,b] of [[874,715],[815,765],[875,790],[821,844],[821,860],[875,914]])put(R,k.screw(.055),x(a),y(b),.05);
 for(const a of [670,881])put(R,k.cyl(.12,.05,'#50575c'),x(a),y(961),.03);}
/* lower box */
{const R=face('rear',SM+(1110-815)/1.6+.1,0,0),x=p=>(p-776)/2.4/30,y=p=>(1047-p)/2.46/30,F=(o,a,b,z=.01)=>put(R,o,x(a),y(b),z),p=(id,o,a,b,q)=>k.part(id,F(o,a,b),q),t=(s,a,b,h=.08)=>F(k.text(s,{h}),a,b,.014);
 const line=q=>{for(let i=0;i<q.length-1;i++){const [a,b]=q[i],[c,d]=q[i+1],l=Math.hypot(x(c)-x(a),y(d)-y(b)),m=k.box(l,.012,.006,G);m.rotation.z=Math.atan2(y(d)-y(b),x(c)-x(a));put(R,m,(x(a)+x(c))/2,(y(b)+y(d))/2,.012)}};line([[672,974],[672,1036],[801,1036],[801,974]]);
 {const q=k.bnc();q.scale.setScalar(.92);p('a-tp',q,772,993,{zoom:7})}t('TP',729,979);line([[738,979],[744,979]]);F(k.ring(.055,.042,.01,W),747,979,.012);
 p('a-exs',slide(.12,.32,.9),746,1006);t('Ext 1',728,1000);t('Ext 2',728,1012);p('a-out',round(.2,4),772,1028);t('12V 1.5A DC Out',707,1029,.075);
 p('a-m2s',slide(.24,.1,-.9),818,977);t('48V On',817,986);p('a-m2',xl(3,.36),858,1007);t('Mic 2',877,1041)}
/* rounded hood with the cable connector, side view page 44 and rear views pages 44 and 50 */
{const hp=P([[1085,1198],[1118,1199],[1132,1204],[1139,1214],[1143,1238],[1139,1264],[1100,1256]]),sh=(z0,z1,o,m)=>solid(z0<z1?[[z0,o],[z1,o]]:[[z1,o],[z0,o]],m);
 solid([[16,cutH(hp,2)],[19,hp],[45,hp],[48,cutH(hp,2)]],B2);
 ext(P([[1086,1205],[1110,1206],[1124,1262],[1100,1262]]),2,14,B2,.03);
 const h=k.group(null,X(SM+(1121-815)/1.6),Y((1513-1258)/1.6),Z(32.5)),f=(h.rotation.z=.23,k.face(h,'bottom',0,0,0)),c=new T.Group;
 if(ver=='fibre'){c.add(k.cyl(.5,.42,CH,{seg:6}));put(c,k.cyl(.36,1.05,CH),0,0,.4);put(c,k.cyl(.33,.03,BK),0,0,1.44);put(c,k.ring(.36,.32,.08,CH),0,0,1.42);for(const s of [-1,1])put(c,k.cyl(.06,.06,W),s*.12,0,1.45);for(const s of [-1,1])put(c,k.cyl(.035,.06,GO),0,s*.15,1.45)}
 else{c.add(k.cyl(.44,.12,CH));put(c,k.cyl(.52,.14,'#50575c'),0,0,.1);put(c,k.cyl(.44,.08,CH),0,0,.24);put(c,k.cyl(.5,.12,'#50575c'),0,0,.32);put(c,k.ring(.42,.34,.22,CH),0,0,.44);put(c,k.cyl(.34,.02,BK),0,0,.5);put(c,k.ring(.2,.15,.14,CH),0,0,.5);put(c,k.cyl(.05,.16,GO),0,0,.5)}
 k.part('a-cable',put(f,c,0,0,0),{n:[.55,.35,0],az:0,el:0,zoom:7});
 {const w=new T.Group,z=ver=='fibre'?1.4:.6;put(w,k.cyl(ver=='fibre'?.3:.4,.9,CH),0,0,z);put(w,k.cyl(ver=='fibre'?.16:.22,3,BK),0,0,z+.9);k.extra('cable',put(f,w,0,0,0))}}
}
function cutH(o,i){const cx=o.reduce((s,p)=>s+p[0],0)/o.length,cy=o.reduce((s,p)=>s+p[1],0)/o.length;return o.map(([x,y])=>[x+(x>cx?-i:i),y+(y>cy?-i:i)])}

/* ===== 2-inch viewfinder LDK 5302/60. Shape from the LDK 5302/60 guide, pages 1-3, 1-4 and 1-6; no sizes given ===== */
{const box=(i,t)=>[[-122+i,182+i],[-112+i,165+i],[-66-i,165+i],[-62-i,169+i],[-62-i,222-i-t],[-76-i,226-i-t],[-114+i,220-i-t],[-122+i,212-i-t]];
 solid([[-66,box(3,0)],[-60,box(0,0)],[40,box(0,0)],[46,box(3,0)]],B);
 const E=[-92,198];                                                                    // axis of the turning eyepiece
 put(face('left',...E,40),k.cyl(.92,.42,B2),0,0,0);
 const v=k.group(null,X(E[0]),Y(E[1]),Z(78));v.rotation.z=.82;                           // tube tilts up and to the rear
 /* elbow with the slanted mirror side, a release button above and below the tube: LDK 5302/60 guide, page 1-3 */
 {const s=new T.Shape;s.moveTo(1.05,.86);s.lineTo(1.05,-.72);s.lineTo(.82,-.98);s.lineTo(.42,-.98);s.lineTo(-.92,.3);s.lineTo(-.92,.86);s.closePath();const f=k.face(v,'top',0,-.82,0);put(f,k.ext(s,1.64,B,.1),0,0,0);
  const m=k.group(v,-.32,0,.41);m.rotation.y=Math.atan2(-1.34,1.28);put(m,k.rbox(1.62,1.5,.05,.12,B2),0,0,.03);
  for(const a of [-Math.PI/2,Math.PI/2]){const g=k.group(v,.28,a<0?.83:-.83,0);g.rotation.x=a;const o=k.cyl(.15,.07,'#50575c');o.scale.set(1.35,1,1);k.part('v-rel',put(g,o,0,0,.09),{press:1});put(g,k.rbox(.3,.62,.04,.1,B2),.72,0,.08)}}
 const t=k.face(v,'rear',.7,0,0);put(t,k.cyl(.8,2.4,B),0,0,0);put(t,k.rbox(.5,.3,.06,.05,D),0,.72,.5);
 {const g=new T.Group;g.add(k.cyl(.94,.5,B2));for(let i=0;i<30;i++){const a=i/15*Math.PI,q=k.box(.06,.1,.42,'#50575c');q.rotation.z=a;put(g,q,Math.cos(a)*.95,Math.sin(a)*.95,.25)}k.part('v-diop',put(t,g,0,0,2.3),{turn:1,n:[.2,.3,1],az:0,el:0,zoom:8})}
 /* rubber eyepiece: bellows, then a cup with soft corners that is higher on one side (drawn after pages 1-3 and 1-6) */
 for(let i=0;i<4;i++){put(t,k.cyl(.8,.09,BK,{top:.9}),0,0,2.8+i*.17);put(t,k.cyl(.9,.08,BK,{top:.8}),0,0,2.89+i*.17)}
 {const N=64,M=[],ix=[],bump=a=>{const d=Math.atan2(Math.sin(a-.9),Math.cos(a-.9));return Math.exp(-d*d/.7)},R=a=>1.1*(1-.055*Math.cos(4*a))+.26*bump(a),st=[[0,0,.82],[.18,.35,.86],[.42,.8,.95],[.6,1,1],[.66,.97,1],[.62,.72,.9],[.5,.25,.72],[.2,0,.64],[-.05,0,.6]];
  for(const [z,w,q] of st)for(let i=0;i<N;i++){const a=i/N*Math.PI*2,rr=q*(1-w)+R(a)*w,h=z>0?z+.42*bump(a)*w:z;M.push(Math.cos(a)*rr,Math.sin(a)*rr,h)}
  for(let j=0;j<st.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;ix.push(a,b,a+N,b,b+N,a+N)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(M,3));g.setIndex(ix);g.computeVertexNormals();const c=k.mesh(g,k.mat('#101214',{roughness:.9}));c.material.side=T.DoubleSide;k.part('v-eye',put(t,c,0,0,3.42),{zoom:8})}
 put(t,k.cyl(.62,.02,k.mat('#4b5a6d',{metalness:.7,roughness:.1})),0,0,3.49);
 k.part('v-tally',put(face('front',-121,213,14),k.rbox(.62,.34,.12,.07,k.mat('#a3282d',{roughness:.25})),0,0,0),{zoom:8});put(face('front',-121.6,197,0),k.rbox(1.3,.42,.02,.03,D),0,0,0);
 /* rail at the back of the box: the viewfinder slides along it (page 1-3) */
 {const f=face('rear',-61.9,213,-10);put(f,k.box(3.5,.62,.01,BK),0,0,0);for(const [a,h] of [[.38,.16],[-.38,.14]])put(f,k.box(3.5,h,.09,B),0,a,.03);for(const e of [-1,1])put(f,k.box(.06,.6,.07,B),e*1.72,0,.03);put(f,k.cyl(.06,.05,CH,{seg:12}),1.5,0,.01)}
 /* back of the box: three switches above three thumbwheels, as in the panel drawing on page 40 */
 const q=face('rear',-61.8,181,-10),c=(px,py)=>[(px-633)*.0179,(211-py)*.0179],o={zoom:4.5,n:[1,.05,.35],az:0,el:0};put(q,k.rbox(3.6,.98,.03,.05,'#3a4045'),0,0,0);
 [['v-tal',552,'Tally'],['v-zeb',590,'Zebra'],['v-opt',628,'Option']].forEach(([id,x,n])=>{const [a,b]=c(x,204),g=new T.Group;g.add(k.ring(.13,.09,.03,BK));const s=put(g,k.cyl(.05,.2,CH,{top:.07}),0,0,0);s.rotation.x=.45;k.part(id,put(q,g,a,b,.03),{...o,press:1});lab(q,n,a*30-(n=='Tally'?1:0),c(0,186)[1]*30,.1,{z:.036})});
 [['v-crisp',566,'Crisp'],['v-con',602,'Contr.'],['v-bri',639,'Bright.']].forEach(([id,x,n])=>{const [a,b]=c(x,240);put(q,k.box(.5,.05,.04,BK),a,b+.18,.03);const w=k.knob(.22,.13,{n:20,m:'#1c1f22',mark:0});const h=k.group(q,a,b,.12);h.rotation.x=Math.PI/2;k.part(id,put(h,w,0,0,-.06),{...o,turn:1});lab(q,n,a*30,c(0,221)[1]*30,.09,{z:.036})});
 /* microphone holder on the camera's right, open and empty: the microphone is an option */
 {const m=face('front',-122,206,-86),g=new T.Group;put(g,k.ring(.5,.4,1.7,B2),0,0,-1.6);for(const z of [-1.55,-.1])put(g,k.ring(.6,.5,.16,BK),0,0,z);k.part('v-mic',put(m,g,0,0,0),{zoom:7});ext([[-116,196],[-74,196],[-74,222],[-116,222]],-74,-62,B2,.05);k.part('v-screw',put(face('top',-96,221,-84),k.knob(.13,.3,{n:12,m:CH,mark:0}),0,0,0),{turn:1});
  /* optional microphone AJ MC700 with its wind hood, page 29 */
  const M=new T.Group;put(M,k.cyl(.36,2.0,B2),0,0,-1.7);const u=k.mat('#17191b',{roughness:1});put(M,k.cyl(.62,1.7,u,{top:.7}),0,0,.35);put(M,k.cyl(.7,.35,u,{top:.45}),0,0,2.05);put(M,k.cyl(.45,.12,u,{top:.25}),0,0,2.4);k.extra('mic',put(m,M,0,0,0))}
}
/* cable from the viewfinder to its socket */
{const pts=[[-70,178,-50],[-30,170,-66],[10,186,-82],[40,192,-80],[52,184,-73],[52,166,-72]].map(p=>new T.Vector3(X(p[0]),Y(p[1]),Z(p[2])));S.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),50,.085,10),BK))}

/* ===== smart card half in its slot, and the tripod plate LDK 5030/00 ===== */
{const c=k.group(null,X(113.5),Y(112),Z(82));const f=k.face(c,'front',0,0,0);const p=k.rbox(2.8,1.78,.03,.1,'#33383c');put(f,p,0,0,-.015);k.extra('card',k.part('x-card',c,{zoom:7}))}
{const g=k.group(null,X(110),Y(-22),0),m='#50575c',b=(x0,x1,y0,y1,z,c)=>{const o=k.rbox((x1-x0)/30,(y1-y0)/30,z/15,.03,c||m);return put(g,o,((x0+x1)/2-110)/30,(y0+y1)/60,-z/30)};
 b(-12,105,-4,8,26);b(100,240,-8,2,26);b(192,240,2,17,26);for(const s of [-1,1]){const r=b(-6,45,8,13,5,CH);r.position.z+=s*17/30}
 put(k.face(g,'top',(216-110)/30,17/30,0),k.cyl(.2,.22,CH),0,0,0);
 {const f=k.face(g,'left',(108-110)/30,0,27/30),l=new T.Group;l.add(k.cyl(.16,.28,k.mat('#b3262b')));put(l,k.rbox(.5,.16,.14,.06,k.mat('#b3262b')),.2,0,.1);k.part('t-lock',put(f,l,-.1,.05,0),{press:1});const h=new T.Group;h.add(k.rbox(.22,.6,.3,.05,CH));k.part('t-rel',put(f,h,.6,.05,0),{press:1})}
 {const f=k.face(g,'rear',(240-110)/30,5/30,0),l=new T.Group;l.add(k.cyl(.14,.2,CH));put(l,k.rbox(.62,.17,.12,.06,CH),.22,0,.12);k.part('t-rear',put(f,l,-.4,0,0),{turn:1})}
 k.extra('plate',k.part('t-plate',g,{zoom:12}))}
k.put(k.face(null,'bottom'),k.text('Not confirmed: the manual has\nno drawing of this side',{h:.26,color:'#a8b0b2'}),0,0,4.15);
}

/* Break-out box LDK 8275, drawings on page 56. No sizes in the guide: 0.22 mm per pixel follows from the XLR and D-sub connectors */
function LDK8275Model(k){
const T=k.T,S=k.scene,B='#2b2f33',D='#151719',BK='#090a0b',G='#a9b0b2',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3}),put=k.put;
const s=.0165,L=864*s,H=277*s,Q=374*s;
put(S,k.rbox(L-.04,H-.04,Q-.04,.04,'#3a4045'),0,0,-Q/2+.02);
put(S,k.box(L+.005,.02,Q+.005,BK),0,H/2-64*s,0);
for(const x of [-1,1]){put(S,k.box(.012,H,Q+.006,'#101214'),x*(L/2-14*s),0,0);put(S,k.box(L+.006,.012,Q+.006,'#101214'),0,x*(H/2-10*s),0)}
const F=k.face(null,'left',0,0,Q/2),n=(f,t,x,y,h=.17)=>put(f,k.text(t,{h}),x,y,.02),u=(px,py)=>[(px-619)*s,(735.5-py)*s];
const xl=(n,r,male)=>{const g=new T.Group;g.add(k.ring(r*1.12,r,.05,'#3a3f42'));g.add(k.ring(r,r*.8,.14,CH));g.add(k.cyl(r*.8,.03,BK));const A={3:[-2.6,-.55,-1.57],4:[-2.75,-.4,-2.05,-1.1]}[n];A.forEach(a=>put(g,k.cyl(.05,.18,GO,{seg:16}),Math.cos(a)*r*.45,Math.sin(a)*r*.45,.03));return g};
const bn=()=>{const b=k.bnc();b.scale.setScalar(1.05);return b},pr=(f,id,o,x,y,q)=>k.part(id,put(f,o,x,y,0),{zoom:9,...q});
const tri=(f,x,y)=>{const m=new T.Shape;m.moveTo(-.06,-.08);m.lineTo(.08,0);m.lineTo(-.06,.08);m.closePath();const g=k.mesh(new T.ShapeGeometry(m),W);put(f,g,x,y,.02)};
const ln=(f,a,b,c,d)=>{const m=k.box(Math.abs(c-a)+.014,Math.abs(d-b)+.014,.006,W);put(f,m,(a+c)/2,(b+d)/2,.01)};
[['x-a',331,'A',363],['x-b',445.5,'B',476],['x-c',560.5,'HDSDI',607]].forEach(([id,px,t,tx])=>{for(const py of [713,809])pr(F,id,bn(),...u(px,py));const [a,b]=u(px,748),[c,d]=u(px,773),[e,f]=u(px+21,760);ln(F,a,b,a,d);ln(F,a,f,e,f);n(F,t,...u(tx-(t.length>1?2:4),760));tri(F,...u(t.length>1?636:tx+7,760))});
n(F,'HDSDI',...u(272,707));n(F,'VIEWING',...u(632,707));
pr(F,'x-cvbs',bn(),...u(702,810));n(F,'CVBS',...u(701,768));tri(F,...u(726,768));pr(F,'x-sync',bn(),...u(811,810));n(F,'SYNC',...u(814,767));tri(F,...u(787,767));pr(F,'x-play',bn(),...u(908,810));n(F,'PLAYBACK',...u(931,767));tri(F,...u(885,767));
{const g=new T.Group;g.add(k.rbox(168*s,59*s,.05,.1,CH));put(g,k.rbox(108*s,42*s,.12,.1,'#50575c'),0,0,.04);put(g,k.rbox(96*s,32*s,.02,.08,BK),0,0,.16);for(let i=0;i<9;i++)put(g,k.cyl(.035,.12,GO,{seg:10}),(i<5?-36+i*18:-27+(i-5)*18)*s,(i<5?4:-9)*s,.16);for(const x of [-1,1])put(g,k.cyl(.14,.1,CH,{seg:6}),x*70*s,0,.05);pr(F,'x-ctrl',g,...u(853,717))}n(F,'CONTROL',...u(985,708));
/* back: fan grille and multicore connector */
{const R=k.face(null,'right',0,0,-Q/2),v=(px,py)=>[(px-619)*s,(417-py)*s];const g=new T.Group;g.add(k.rbox(150*s,150*s,.03,.08,D));for(const r of [68,59,48,38,27])put(g,k.ring(r*s,r*s-.03,.02,G),0,0,.03);for(const a of [Math.PI/4,-Math.PI/4]){const m=k.box(200*s,.03,.02,G);m.rotation.z=a;put(g,m,0,0,.045)}pr(R,'x-fan',g,...v(342,441));
 const m=new T.Group;m.add(k.rbox(236*s,198*s,.08,.06,'#33383c'));put(m,k.ring(97*s,87*s,.5,CH),0,0,.06);put(m,k.cyl(87*s,.03,D),0,0,.06);put(m,k.ring(69*s,64*s,.4,CH),0,0,.06);put(m,k.cyl(64*s,.3,BK),0,0,.06);
 [[602,397],[636,397],[619,409],[575,417],[598,414],[641,414],[663,416],[569,430],[594,433],[646,433],[670,430],[578,444],[662,444],[567,457],[673,456],[577,472],[598,472],[620,472],[641,472],[662,472],[600,491],[620,495],[639,491]].forEach(([x,y])=>put(m,k.cyl(.06,.012,GO,{seg:12}),(x-619.5)*s,(445-y)*s,.36));[[619,431,'A'],[637,453,'B'],[603,453,'C']].forEach(([x,y,t])=>{put(m,k.cyl(.17,.02,GO,{seg:20}),(x-619.5)*s,(445-y)*s,.36);put(m,k.text(t,{h:.13,color:'#101214'}),(x-619.5)*s,(445-y)*s,.39)});pr(R,'x-multi',m,...v(619.5,445))}
/* sides, seen from the connector side: audio left, power right (page 40) */
{const f=k.face(null,'front',-L/2,0,0),q=(px,py)=>[(px-376)*s,(1049.5-py)*s];const g=xl(3,50*s,1);put(g,k.rbox(34*s,22*s,.16,.03,CH),0,41*s,.02);pr(f,'x-audio',g,...q(378,1075));n(f,'AUDIO',...q(465,1075));tri(f,...q(489,1075))}
{const f=k.face(null,'rear',L/2,0,0),q=(px,py)=>[(px-866)*s,(1051.5-py)*s];pr(f,'x-12',xl(4,50*s,1),...q(790,1045));n(f,'12 VDC',...q(779,1119));tri(f,...q(745,1119));
 {const g=new T.Group;g.add(k.ring(43*s,33*s,.3,CH));g.add(k.cyl(33*s,.03,BK));for(const y of [9,-9])put(g,k.cyl(.06,.2,GO,{seg:14}),3*s,y*s,.03);const a=k.mesh(new T.TorusGeometry(26*s,.04,8,24,Math.PI),CH);a.rotation.z=-Math.PI/2;put(g,a,0,0,.12);pr(f,'x-24',g,...q(932,1045))}n(f,'POWER',...q(1007,1039));n(f,'24 VDC',...q(953,1119));tri(f,...q(919,1119));
 {const g=new T.Group;g.add(k.ring(17*s,13*s,.08,CH));g.add(k.cyl(13*s,.04,BK));const l=put(g,k.cyl(.09,.4,CH,{top:.12}),0,0,.03);l.rotation.y=.4;pr(f,'x-sel',g,...q(869,1125),{press:1})}n(f,'SELECT',...q(871,1160))}
k.put(k.face(null,'bottom',0,-H/2,0),k.text('Not confirmed: the guide has\nno drawing of this side',{h:.22,color:'#a8b0b2'}),0,0,.02);
}
