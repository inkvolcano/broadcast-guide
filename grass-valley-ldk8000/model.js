/* 3D model of the LDK 8000 camera head with the LDK 5860 TriaxHD adapter and the 2-inch viewfinder.
   Source: user's guide v3.0. Sizes: page 107 and page 106 (adapter 220 x 120 x 205 mm). Controls: pages 35 to 40. Connectors: pages 95 to 103.
   The dimensions are the same as those of the LDK 8000 Elite, so this model shares its shape; prints, triax connector and right side follow the 2007 drawings.
   All positions here are in mm: X from the front plate to the rear, Y from the base up, Z from the lens axis to the camera's left. 1 unit = 30 mm. */
function LDK8000v3Model(k,sport){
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

/* ===== camera head ===== */
const top=x=>172+9.5*x/147.5;
const hp=(b,t,x0=3,x1=147)=>[[x0,b],[x1,b],[x1,top(x1)-t],[x0,top(x0)-t]];
solid([[-52,hp(46,0)],[50,hp(46,0)],[58,hp(56,1.5)],[61,hp(58,5,4)]],B);
ext([[0,0],[50,0],[62,9,72,24],[90,44,147,48],[147,60],[0,60]],-50,60,B2);          // lower part with the arch
ext([[-1,44],[3,44],[3,170],[-1,166]],-52,60,B,.03);                                  // front plate
/* left side: large darker panel, light strip with three buttons, slanted strip with four switches */
{const L=face('left',150,121,61.2),P=(x,y)=>[x-150,y-121];
 plate(L,[P(7,81),P(126,84),P(122,163),P(7,157)],.035,D);
 plate(L,[P(4,60),P(84,62),P(80,78),P(4,78)],.02,'#3a4045');
 /* filter table on the panel (pages 36, 37 and 53). Its place is read from the drawing in perspective */
 [['A','Clear','1','Clear'],['B','Star 4P','2','ND1/4'],['C','Star 6P','3','ND1/16'],['D','Soft Focus','4','ND1/64']].forEach(([a,s,b,n],i)=>{const y=142-11.3*i-121;for(const [c,q] of [[a,35.5],[b,41]]){put(L,k.frame(.125,.33,.012,.02,.012,W),(q-150)/30,y/30,.04);lab(L,c,q-150,y-1.5,.08,{z:.045})}const u=lab(L,s,0,y,.075,{z:.045}),v=lab(L,n,0,y+1.5,.075,{z:.045});u.position.x=(33-150)/30-s.length*.021-.05;v.position.x=(44-150)/30+n.length*.021+.05});
 scr(L,10-150,164-121,.0);scr(L,141-150,172-121);scr(L,141-150,60-121);
 k.part('l-card',put(L,k.rbox(.13,1.9,.03,.06,BK),(131-150)/30,(124-121)/30,.01),{zoom:7});
 for(const [id,x,n] of [['l-sw1',37,'SW1'],['l-sw2',50,'SW 2'],['l-std',64,'Std.\nFile']]){k.part(id,put(L,btn(.1,.12,id=='l-std'?k.mat('#2f9d4f'):'#d5dadb'),(x-150)/30,(67-121)/30,.03),{press:1});lab(L,n,x-150,(id=='l-std'?75.4:74)-121,id=='l-std'?.055:.065,{z:.035})}
 /* slanted strip */
 const s=k.group(null,X(45),Y(52),Z(64));s.rotation.x=-.42;const f=k.face(s,'left',0,0,0);
 plate(f,[[-43,6],[36,6],[44,4,43,0],[42,-5,32,-6],[-36,-6]],.12,B2,-.1);
 [['l-gain',24,'Gain','+','-'],['l-bars',40,'Bars','','Off'],['l-ct',54,'Col. Temp.','+','-'],['l-bstr',68,'Black Str.','','Off']].forEach(([id,x,n,a,b])=>{k.part(id,put(f,tog({w:.13,h:.22,y:b=='Off'?-.04:0,t:b=='Off'?.35:0}),(x-45)/30,0,.05),{press:1,el:.1});
  const t=lab(f,n,x-45+4.6,0,.05,{z:.055});t.rotation.z=Math.PI/2;for(const [q,y] of [[a,3],[b,-3]])if(q){const t=lab(f,q,x-45-4,y,.05,{z:.055});t.rotation.z=Math.PI/2}});
 for(const x of [32,61])put(f,k.box(.03,.3,.02,G),(x-45)/30,0,.045);
 /* lower part: power switch, screw */
 const q=face('left',28,22,60.2),g=new T.Group;g.rotation.z=.65;g.add(k.rbox(.62,.38,.03,.05,D));put(g,k.rbox(.36,.13,.02,.06,BK,0),0,0,.03);const kn=put(g,k.cyl(.06,.22,CH,{top:.075}),.1,0,.03);kn.rotation.y=.3;lab(g,'Power',0,8,.075,{z:.02});lab(g,'I',-12,0,.08,{z:.02});
 {const c=put(g,k.ring(.05,.037,.004,W),.4,0,.012);put(g,k.box(.014,.05,.006,W),.4,.045,.014)}k.part('l-power',put(q,g,0,0,.01),{zoom:6});scr(q,-19,-14)}
/* front: lens mount, filter knobs, lower control panel */
{const F=face('front',-2,99.2,0);
 plate(F,[[-46,-52],[54,-52],[54,64],[30,70],[-46,66]],.05,B,-.02);
 put(F,k.cyl(1.56,.16,B2),0,0,0);const r=put(F,k.ring(1.42,1.02,.3,'#4a5055'),0,0,.1);put(F,k.ring(1.2,.98,.06,CH),0,0,.38);put(F,k.cyl(1.02,.02,BK),0,0,.16);put(F,k.cyl(.6,.02,k.mat('#3b4a5a',{metalness:.6,roughness:.15})),0,0,.18);
 {const l=k.rbox(.24,.6,.18,.1,D);l.rotation.z=-1.15;put(F,l,1.36,-.42,.2);const h=k.cyl(.09,.26,D);put(F,h,1.18,1.12,.1)}
 for(const [x,y] of [[-40,-44],[47,-44],[-40,50],[48,24]])scr(F,x,y,.03,.08);
 /* two filter switches on one axis: the large one below, the small one on top (page 61) */
 {const f=k.group(F,49/30,45/30,.05);k.part('f-nd',put(f,k.knob(.36,.22,{n:28,mark:0,m:'#1c1f22'}),0,0,0),{turn:1,az:.35});k.part('f-fx',put(f,k.knob(.23,.2,{n:20,mark:0,m:'#30353a'}),0,0,.24),{turn:1,az:.35})}
 /* cable clips along the right edge */
 for(const y of [12,-28])put(face('front',2,99.2+y,-56),k.rbox(.3,.36,.24,.05,BK),0,0,0)}
{const F=face('front',-2,0,0),px=(x,y)=>[(x-391)/5.2,(1662-y)/5.2],p=(id,o,x,y,opt)=>{const [a,b]=px(x,y);return k.part(id,put(F,o,a/30,b/30,.1),{press:1,el:-.12,...opt})},t=(s,x,y,h=.058)=>{const [a,b]=px(x,y);lab(F,s,a,b,h,{z:.108})};
 plate(F,[[-41,1],[-29,1],[-29,5],[34,5],[34,0],[50,0],[54,14],[54,30],[40,43],[8,43],[-12,38],[-41,41]],.08,D);
 plate(F,[px(348,1532),px(458,1532),px(458,1586),px(348,1586)],.012,'#3a4045',.08,.004);
 p('f-vtr',btn(.115,.12,'#d5dadb'),261,1546);p('f-vs',tog({w:.1,h:.2}),318,1546);p('f-exp',tog({w:.17,h:.24}),375,1550);p('f-wb',tog({w:.17,h:.24}),432,1550);p('f-cs',btn(.08,.1,'#d5dadb'),484,1546);
 p('f-aud',k.knob(.17,.24,{n:20,mark:1,m:'#50575c'}),306,1590,{turn:1,press:0});p('f-sel',btn(.09,.12,'#d5dadb'),486,1594);
 {const g=new T.Group;g.add(k.rbox(.18,.42,.02,.03,BK));const w=k.wheel(.19,.12,{m:'#33383c'});put(g,w,0,0,.0);p('f-rot',g,519,1580,{turn:1,press:0})}
 t('VTR start',262,1512);t('V\nshift',318,1507,.05);t('Exp.\nTime',375,1507,.05);t('White\nBal.',432,1507,.05);t('Clean\nscan',484,1507,.05);t('Audio Level',292,1627);t('Select',498,1624);
 scr(F,-36,33,.09,.08);scr(F,48,33,.09,.08)}
/* right side: housing with the connectors below it */
{const o=(x0,x1,b,t)=>[[x0,b+8],[x0+8,b],[x1-6,b],[x1,b+6],[x1,t-6],[x1-8,t],[x0+10,t],[x0,t-10]];
 solid([[-100,o(16,126,70,152)],[-94,o(10,134,65,160)],[-74,o(4,140,63,168)],[-50,o(3,146,63,172)]],B);
 ext([[3,10],[14,3],[52,3],[62,10,72,26],[90,45,146,49],[146,64],[3,64]],-62,-48,D);
 const R=face('right',150,121,-99.6),q=x=>150-x;put(R,k.rbox(2.35,1.25,.04,.14,B2),q(74)/30,(108-121)/30,0);put(R,k.rbox(1.95,.9,.02,.08,D),q(74)/30,(108-121)/30,.04);scr(R,q(118),141-121,-.02);scr(R,q(26),82-121,-.02);
 const b=face('bottom',80,63,-80),L=[['s-lens',108,'12-pin'],['s-mon',82],['s-mic',56]];
 L.forEach(([id,x])=>{const g=new T.Group;if(id=='s-mic')g.add(xl(3,.28));else if(id=='s-mon'){g.add(k.port(.5,.18,CH))}else g.add(round(.24,12,1));k.part(id,put(b,g,(x-80)/30,0,.0),{n:[0,-1,.1],az:0,el:-.55,zoom:8})});
 /* viewfinder socket in a dip on top */
 {const t=face('top',58,168,-72);put(t,k.cyl(.42,.05,D),0,0,-.02);k.part('s-vf',put(t,round(.3,20),0,0,.03),{n:[0,1,-.35],zoom:8})}
 {const r=face('right',33,17,-62),g=new T.Group;g.add(k.rbox(1.0,.42,.05,.08,CH));put(g,k.rbox(.62,.26,.06,.07,BK),0,0,.03);for(let i=0;i<9;i++)put(g,k.cyl(.02,.06,GO,{seg:8}),i<5?-.2+i*.1:-.15+(i-5)*.1,i<5?.05:-.05,.09);for(const s of [-1,1])put(g,k.cyl(.05,.08,CH,{seg:6}),s*.41,0,.05);k.part('s-232',put(r,g,0,0,0),{zoom:7})}}
/* grooves on the top */
for(const s of [1,-1]){const t=face('top',88,178,s*44);t.rotation.z;put(t,k.box(2.1,.09,.02,BK),0,0,.0)}
/* shoulder pad */
ext([[60,6],[78,2],[92,30,128,32],[160,30,184,4],[202,-2],[206,6],[186,36,160,46],[100,44],[74,28]],-46,46,BK,.12);

/* ===== handle ===== */
ext([[8,168],[34,172],[36,202],[60,206],[120,216,200,218],[206,205.8],[240,205.8],[242,216],[240,238],[228,242],[120,236,30,224],[10,224],[6,214]],-14,14,B2,.13);
ext([[4,165],[44,168],[40,186],[8,184]],-22,22,B2,.1);
{for(const [x,y] of [[52,229]]){const t=face('top',x,y-.6,0);put(t,k.ring(.3,.17,.1,CH),0,0,0);put(t,k.cyl(.17,.02,BK),0,0,.04)}
 {const t=face('top',222,240.4,0);put(t,k.cyl(.2,.05,CH),0,0,0);put(t,k.box(.24,.04,.02,BK),0,0,.045)}
 const g=k.group(null,X(238),Y(234),0);g.rotation.z=.5;const f=k.face(g,'rear',0,0,0);k.part('h-tally',put(f,k.rbox(.62,.4,.1,.08,k.mat('#8f3438',{roughness:.25})),0,0,0),{zoom:8});
 /* zoom control: rocker on top at the front */
 {const g=new T.Group;put(g,k.rbox(.5,1.1,.12,.08,D),0,0,0);const a=put(g,k.rbox(.36,.42,.34,.12,'#3a4045'),0,.3,.08);a.rotation.x=.35;const b=put(g,k.rbox(.36,.42,.34,.12,'#3a4045'),0,-.3,.08);b.rotation.x=-.35;if(!sport)k.part('h-zoom',put(face('top',18,223,0),g,0,0,0),{press:1,zoom:7})}
 /* lever that holds the round bar */
 {const f=face('left',34,206,14);put(f,k.cyl(.2,.22,D),0,0,0);k.part('h-lever',put(f,k.knob(.13,.26,{n:12,m:'#50575c',mark:0}),0,0,.2),{turn:1})}
 for(const [s,id] of [['left','h-left'],['right','h-right']]){const e=s=='left'?1:-1,f=face(s,34,190,13*e);const o=put(f,btn(.15,.14,'#50575c'),0,0,.06);if(s=='left')k.part(id,o,{press:1})}
 /* round bar and mounting plate for the viewfinder */
 const b=k.cyl(.37,2.6,CH);put(face('front',8,213,0),b,0,0,0);put(face('front',-49,213,0),k.ring(.54,.37,.37,'#50575c'),0,0,0);put(face('front',-59.5,213,0),k.rbox(1.05,.6,.06,.03,CH),0,0,0)}

/* ===== adaptor ===== */
const AP=(i=0)=>[[147.6,48.6+i],[174,44+i*.4],[203,15+i],[309.5-i*.6,15+i],[315-i,20+i],[316-i,48],[333-i,57.5+i*.5],[301-i,202.5-i],[284,204-i],[238,201-i],[199,193-i],[147.6,181-i]];
/* the outline is hollow at the bottom, so it is built from an upper and a lower part */
const up=i=>[[147.6,49+i*0],[330,50],[333-i,57.5],[301-i,202.5-i],[284,204-i],[238,201-i],[199,193-i],[147.6,181-i]];
solid([[-66,up(7)],[-62,up(1.5)],[-48,up(0)],[48,up(0)],[56,up(1.5)],[58.5,up(6)]],B);
ext([[150,47],[166,46],[178,42,188,30],[196,18,206,15],[309,15],[316,21],[316,58],[150,58]],-52,52,B2,.05);
{/* darker lower band and curved front panel on the left, dark band on the right */
 const L=face('left',150,121,58.6),P=(x,y)=>[x-150,y-121];plate(L,[P(149,51),P(329,51),P(326,88),P(240,78),P(149,73)],.03,D);
 plate(L,[P(149,86),P(168,86),P(180,90),P(186,104),P(196,180),P(149,170)],.03,D);
 for(const [x,y] of [[289,190],[156,170],[324,62],[156,58]])scr(L,x-150,y-121,.02);
 const R=face('right',150,121,-66.2),Q=(x,y)=>[150-x,y-121];plate(R,[Q(149,51),Q(149,73),Q(240,78),Q(326,88),Q(329,51)].reverse(),.03,D);for(const [x,y] of [[289,190],[156,170],[324,62],[156,58]])scr(R,150-x,y-121,.02);
 put(R,k.cyl(.68,.05,B2),(150-244)/30,(106-121)/30,0);for(const [x,y] of [[-3,12],[4,-12]])put(R,k.cyl(.08,.02,D),(150-244+x)/30,(106-121+y)/30,.045);
 
 /* sockets low on both sides */
 const l=face('left',150,121,52),r=face('right',150,121,-52);for(const [id,x,s] of [['a-aux',272,'AUX'],['a-trk',293,'TRACK']]){put(l,k.ring(.34,.27,.1,D),(x-150)/30,(27-121)/30,0);k.part(id,put(l,round(.24,11),(x-150)/30,(27-121)/30,0),{zoom:8});}
 put(r,k.ring(.34,.27,.1,D),(150-280)/30,(28-121)/30,0);{const b=k.bnc();b.scale.setScalar(.75);k.part('a-tp',put(r,b,(150-280)/30,(28-121)/30,0),{zoom:8})}
 for(const [f,s] of [[l,1],[r,-1]])scr(f,(224-150)*s,24-121)}
/* accessory mount and raised handle foot on the top */
{ext([[206,192],[240,200],[238,206],[208,205]],-20,20,B2,.08);
 for(const s of [1,-1]){solid([[s*3.5+s*2.5,[[246,200],[287,203],[287,206],[246,206]]],[s*20,[[246,200],[287,203],[287,206],[246,206]]]],B2);solid([[s*8.5,[[246,205],[287,205],[287,206],[246,206]]],[s*4,[[246,210.5],[287,210.5],[287,211],[246,211]]],[s*20,[[246,205],[287,205],[287,211],[246,211]]]],B2)}
 for(const s of [1,-1])put(face('top',292,203.6,s*35),k.cyl(.12,.03,CH),0,0,0)}
/* back panel. px = pixels in the drawing on page 106 */
{const tilt=k.group(null,X(317),Y(130),0);tilt.rotation.z=.2177;const R=k.face(tilt,'rear',0,0,.005),x=p=>(p-873)/4.685/30,y=p=>(15+(1143-p)/4.685-130)/.9763/30,F=(o,a,b,z=.05)=>put(R,o,x(a),y(b),z),p=(id,o,a,b,opt)=>k.part(id,F(o,a,b),opt),t=(s,a,b,h=.07,o={})=>{const q=k.text(s,{h,...o});return F(q,a,b,o.z||.058)};
 const w=(1097-649)/4.685/30,Hh=y(258)-y(985);put(R,k.rbox(w,Hh,.05,.05,D),0,(y(258)+y(985))/2,0);
 for(const a of [706,1040])F(k.cyl(.12,.04,'#50575c'),a,275);
 const line=(q,z=.055)=>{for(let i=0;i<q.length-1;i++){const [a,b]=q[i],[c,d]=q[i+1],l=Math.hypot(x(c)-x(a),y(d)-y(b)),m=k.box(l,.014,.008,G);m.rotation.z=Math.atan2(y(d)-y(b),x(c)-x(a));put(R,m,(x(a)+x(c))/2,(y(b)+y(d))/2,z)}};
 const box=(a,b,c,d)=>line([[a,b],[c,b],[c,d],[a,d],[a,b]]);box(905,312,1027,462);box(822,516,922,652);line([[804,505],[929,512],[929,922],[656,922],[656,742]]);
 /* cable elbow: the block and the connector that hangs down */
 {const e=k.group(R,x(724),0,0),H=(y(300)-y(545));put(e,k.rbox(1.12,H,.75,.14,B2),0,(y(300)+y(545))/2,.03);const c=k.cyl(.56,1.12,B2);c.rotation.y=Math.PI/2;put(e,c,-.56,y(300)-.62,.62);put(e,k.rbox(1.12,H-.62,.5,.1,B2),0,(y(300)+y(545))/2-.31,.68);
  const h=k.group(e,-.08,y(540)+.1,.72);h.rotation.x=Math.PI/2+.32;const g=new T.Group;g.add(k.cyl(.47,.24,CH,{seg:6}));put(g,k.cyl(.47,.5,B2,{top:.56}),0,0,.22);for(const z of [.5,.68])put(g,k.ring(.61,.5,.12,'#50575c'),0,0,z);put(g,k.cyl(.6,.12,B2),0,0,.8);put(g,k.ring(.4,.34,.4,CH),0,0,.9);put(g,k.cyl(.34,.2,BK),0,0,.92);put(g,k.ring(.24,.2,.3,CH),0,0,.95);put(g,k.cyl(.05,.3,GO),0,0,.95);h.add(g);k.part('a-cable',g,{n:[.35,1,.25],az:0,el:0,zoom:9})}
 /* intercom and viewfinder switches */
 p('a-route',slide(.157,.385,0),947,351);p('a-pvol',slide(.157,.385,-.9),1001,351);p('a-ext',slide(.157,.385,.9),947,419);p('a-disp',slide(.157,.385,0),1001,419);
 for(const [s,a,b] of [['Eng',922,333],['Off',922,351],['Prod',921,369],['Front',976,333],['Rear',976,369],['VF',973,387],['Ext1',923,403],['Ext2',923,437],['Loc',977,404],['Mix',977,420],['Ext',977,437]])t(s,a,b,.055);
 for(const [id,b,s] of [['a-prod',346,'Prod'],['a-prog',416,'Progr'],['a-eng',487,'Eng']]){F(k.ring(.27,.22,.03,BK),1064,b);p(id,k.knob(.21,.26,{n:18,m:'#33383c'}),1064,b,{turn:1})}
 /* the names stand on the right edge of the housing */
 {const f=face('right',150,130,-66.3);const L=[['Prod',346],['Progr',416],['Eng',487]];L.forEach(([s,b])=>{const yy=15+(1143-b)/4.685,q=k.text(s,{h:.1});q.rotation.z=Math.PI/2;put(f,q,-(317+(130-yy)*.2207-150-9)/30,(yy-130)/30,.02)})}
 p('a-call',btn(.12,.1,'#d5dadb'),978,497,{press:1});t('Call',937,484,.075);
 for(const [id,b,l,r] of [['a-fr',528,'Front','Rear'],['a-ml1',565,'Mic.','Line'],['a-ml2',601,'Mic.','Line']]){p(id,slide(.214,.1,-1,1),871,b);t(l,840,b,.055);t(r,904,b,.055)}
 p('a-vfs',slide(.29,.1,-1,1),871,637);t('VF',838,637,.05);t('Ext. SD',871,619,.045);t('Ext.\nHD',906,637,.05);line([[880,537],[880,547],[864,547],[864,557]]);
 for(const [id,b,s,a] of [['a-vf',698,'VF',811],['a-sdib',784,'HD-SDI (B)/VF',774],['a-sdia',870,'HD-SDI (A)',784]]){const g=k.bnc();g.scale.setScalar(.95);p(id,g,873,b,{zoom:7});t(s,a,b,.075)}
 p('a-m1',xl(3,.34),1004,580);t('Mic 1',951,533,.08);p('a-m2',xl(3,.34),1004,717);t('Mic 2',951,667,.08);
 for(const [id,b] of [['a-48a',648],['a-48b',785]]){p(id,slide(.385,.157,.9),1002,b);t('+48V',1053,b,.075)}
 p('a-head',xl(5,.34),1000,858);{const g=new T.Group;g.add(k.ring(.07,.055,.01,W));put(g,k.box(.16,.08,.02,D),0,-.05,0);for(const s of [-1,1])put(g,k.rbox(.04,.08,.012,.015,W),s*.065,-.03,0);F(g,948,816,.052)}
 p('a-pon',k.cyl(.075,.05,'#49c763'),877,940);t('Power on',824,945,.08)}
/* lower part of the back */
{const R=face('rear',316.2,15,0),x=p=>(p-873)/4.685/30,y=p=>(1143-p)/4.685/30,F=(o,a,b,z=.03)=>put(R,o,x(a),y(b),z),p=(id,o,a,b,q)=>k.part(id,F(o,a,b),q),t=(s,a,b)=>F(k.text(s,{h:.065}),a,b,.035);
 put(R,k.rbox(2.95,1.0,.03,.05,D),0,.56,0);p('a-out',round(.21,4),748,1057);t('12V  1.5A max.',752,1003);p('a-scr',round(.22,3),845,1057);t('Script Light',845,1003);p('a-in',xl(4,.33,1),965,1065);t('11-17V  5A',978,1003);p('a-brk',btn(.07,.1,'#d5dadb'),1052,1040,{press:1});t('Breaker',1059,1013)}

/* ===== 2-inch viewfinder LDK 5302/60. Shape from the LDK 5302/60 guide, pages 1-3, 1-4 and 1-6; no sizes given ===== */
{const box=(i,t)=>[[-122+i,182+i],[-112+i,165+i],[-66-i,165+i],[-62-i,169+i],[-62-i,222-i-t],[-76-i,226-i-t],[-114+i,220-i-t],[-122+i,212-i-t]];
 solid([[-66,box(3,0)],[-60,box(0,0)],[40,box(0,0)],[46,box(3,0)]],B);
 const E=[-92,198];                                                                    // axis of the turning eyepiece
 put(face('left',...E,40),k.cyl(.92,.42,B2),0,0,0);
 const v=k.group(null,X(E[0]),Y(E[1]),Z(78));v.rotation.z=.82;                           // tube tilts up and to the rear
 /* elbow with the slanted mirror side, a release button above and below the tube: LDK 5302/60 guide, page 1-3 */
 {const s=new T.Shape;s.moveTo(1.05,.86);s.lineTo(1.05,-.72);s.lineTo(.82,-.98);s.lineTo(.42,-.98);s.lineTo(-.92,.3);s.lineTo(-.92,.86);s.closePath();const f=k.face(v,'top',0,-.82,0);put(f,k.ext(s,1.64,B,.1),0,0,0);
  const m=k.group(v,-.32,0,.41);m.rotation.y=Math.atan2(-1.34,1.28);put(m,k.rbox(1.62,1.5,.05,.12,B2),0,0,.03);
  for(const a of [-Math.PI/2,Math.PI/2]){const g=k.group(v,.28,a<0?.83:-.83,0);g.rotation.x=a;const o=k.cyl(.15,.05,'#50575c');o.scale.set(1.35,1,1);put(g,o,0,0,.09);put(g,k.rbox(.3,.62,.04,.1,B2),.72,0,.08)}}
 const t=k.face(v,'rear',.7,0,0);put(t,k.cyl(.8,2.4,B),0,0,0);put(t,k.rbox(.5,.3,.06,.05,D),0,.72,.5);
 {const g=new T.Group;g.add(k.cyl(.94,.5,B2));for(let i=0;i<30;i++){const a=i/15*Math.PI,q=k.box(.06,.1,.42,'#50575c');q.rotation.z=a;put(g,q,Math.cos(a)*.95,Math.sin(a)*.95,.25)}k.part('v-diop',put(t,g,0,0,2.3),{turn:1,n:[.2,.3,1],az:0,el:0,zoom:8})}
 /* rubber eyepiece: bellows, then a cup with soft corners that is higher on one side (drawn after pages 1-3 and 1-6) */
 for(let i=0;i<4;i++){put(t,k.cyl(.8,.09,BK,{top:.9}),0,0,2.8+i*.17);put(t,k.cyl(.9,.08,BK,{top:.8}),0,0,2.89+i*.17)}
 {const N=64,M=[],ix=[],bump=a=>{const d=Math.atan2(Math.sin(a-.9),Math.cos(a-.9));return Math.exp(-d*d/.7)},R=a=>1.1*(1-.055*Math.cos(4*a))+.26*bump(a),st=[[0,0,.82],[.18,.35,.86],[.42,.8,.95],[.6,1,1],[.66,.97,1],[.62,.72,.9],[.5,.25,.72],[.2,0,.64],[-.05,0,.6]];
  for(const [z,w,q] of st)for(let i=0;i<N;i++){const a=i/N*Math.PI*2,rr=q*(1-w)+R(a)*w,h=z>0?z+.42*bump(a)*w:z;M.push(Math.cos(a)*rr,Math.sin(a)*rr,h)}
  for(let j=0;j<st.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;ix.push(a,b,a+N,b,b+N,a+N)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(M,3));g.setIndex(ix);g.computeVertexNormals();const c=k.mesh(g,k.mat('#101214',{roughness:.9}));c.material.side=T.DoubleSide;put(t,c,0,0,3.42)}
 put(t,k.cyl(.62,.02,k.mat('#4b5a6d',{metalness:.7,roughness:.1})),0,0,3.49);
 k.part('v-tally',put(face('front',-121,213,14),k.rbox(.62,.34,.12,.07,k.mat('#a3282d',{roughness:.25})),0,0,0),{zoom:8});put(face('front',-121.6,197,0),k.rbox(1.3,.42,.02,.03,D),0,0,0);
 /* rail at the back of the box: the viewfinder slides along it (page 1-3) */
 {const f=face('rear',-61.9,213,-10);put(f,k.box(3.5,.62,.01,BK),0,0,0);for(const [a,h] of [[.38,.16],[-.38,.14]])put(f,k.box(3.5,h,.09,B),0,a,.03);for(const e of [-1,1])put(f,k.box(.06,.6,.07,B),e*1.72,0,.03);put(f,k.cyl(.06,.05,CH,{seg:12}),1.5,0,.01)}
 /* back of the box: three switches above three thumbwheels, as in the panel drawing on page 40 */
 const q=face('rear',-61.8,181,-10),c=(px,py)=>[(px-633)*.0179,(211-py)*.0179],o={zoom:4.5,n:[1,.05,.35],az:0,el:0};put(q,k.rbox(3.6,.98,.03,.05,'#3a4045'),0,0,0);
 [['v-tal',552,'Tally'],['v-zeb',590,'Zebra'],['v-opt',628,'Option']].forEach(([id,x,n])=>{const [a,b]=c(x,204),g=new T.Group;g.add(k.ring(.13,.09,.03,BK));const s=put(g,k.cyl(.05,.2,CH,{top:.07}),0,0,0);s.rotation.x=.45;k.part(id,put(q,g,a,b,.03),{...o,press:1});lab(q,n,a*30-(n=='Tally'?1:0),c(0,186)[1]*30,.1,{z:.036})});
 [['v-crisp',566,'Crisp'],['v-con',602,'Contr.'],['v-bri',639,'Bright.']].forEach(([id,x,n])=>{const [a,b]=c(x,240);put(q,k.box(.5,.05,.04,BK),a,b+.18,.03);const w=k.knob(.22,.13,{n:20,m:'#1c1f22',mark:0});const h=k.group(q,a,b,.12);h.rotation.x=Math.PI/2;k.part(id,put(h,w,0,0,-.06),{...o,turn:1});lab(q,n,a*30,c(0,221)[1]*30,.09,{z:.036})});
 /* microphone holder on the camera's right, open and empty: the microphone is an option */
 {const m=face('front',-122,206,-86);put(m,k.ring(.5,.4,1.7,B2),0,0,-1.6);for(const z of [-1.55,-.1])put(m,k.ring(.6,.5,.16,BK),0,0,z);ext([[-116,196],[-74,196],[-74,222],[-116,222]],-74,-62,B2,.05);put(face('top',-96,221,-84),k.knob(.13,.3,{n:12,m:CH,mark:0}),0,0,0)}
 /* cable from the viewfinder to its socket */
 const pts=[[-70,176,-40],[-40,168,-66],[0,186,-84],[34,196,-80],[58,186,-73],[58,170,-72]].map(p=>new T.Vector3(X(p[0]),Y(p[1]),Z(p[2])));S.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),50,.075,10),BK))}
/* the guide does not show the underside */
k.put(k.face(null,'bottom'),k.text('Not confirmed: the guide has\nno drawing of this side',{h:.26,color:'#a8b0b2'}),0,0,4.15);
}
