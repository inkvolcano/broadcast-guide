/* 3D model of the LDX 150, 135 and 110 (one body; the 110 has no BNC C, BNC E and HDMI, guide page 156). Scale: 1 unit = 30 mm. Body 380 x 167 x 253 mm (L x W x H, data sheet) = 12.67 x 5.57 x 8.43 units.
   Positions are measured from Grass Valley's pictures: back panel (data sheet p. 10), both sides, front three-quarter view, viewfinder front and back.
   x: front -6.33 to rear +6.33. y: base -4.2 to handle top +4.23. z: camera left +2.25, camera right -3.32. */
function LDX150Model(k,model){
const L110=model=='ldx110',NAME='LDX '+(model||'ldx150').slice(3);
const T=k.T,S=k.scene,B='#26292d',B2='#1f2226',D='#121315',BK='#090a0b',G='#a9b0b2',W='#e9eceb',GR='#7fd18a',LED='#49c763',Y='#e8b52c',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25});
const put=k.put,lab=(f,s,x,y,h=.09,o={})=>put(f,k.text(s,{h,...o}),x,y,o.z??.012);
/* convex solid from outlines at several depths: [[z,[[x,y],...]],...] */
const solid=(R,m)=>{const v=[],n=R[0][1].length,P=(r,i)=>[R[r][1][(i+n)%n][0],R[r][1][(i+n)%n][1],R[r][0]],q=(...a)=>a.forEach(p=>v.push(...p));
 for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=P(r,i),b=P(r,i+1),c=P(r+1,i),d=P(r+1,i+1);q(a,b,c);q(b,d,c)}
 for(let i=1;i<n-1;i++){q(P(0,0),P(0,i+1),P(0,i));q(P(R.length-1,0),P(R.length-1,i),P(R.length-1,i+1))}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;S.add(o);return o};
const icon=(size,draw,c=W)=>{const v=document.createElement('canvas');v.width=v.height=128;const g=v.getContext('2d');g.strokeStyle=g.fillStyle=c;g.lineWidth=8;g.lineJoin=g.lineCap='round';g.textAlign='center';g.textBaseline='middle';draw(g);const t=new T.CanvasTexture(v);t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.userData.ink=1;return m};
const path=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))};
const ret=s=>g=>{path(g,[[100,22],[100,106],[16,64]]);g.closePath();g.stroke();g.font='700 46px Barlow,Arial';g.fillText(s,74,66)};
const pick=g=>{g.beginPath();g.arc(74,34,20,0,7);g.fill();g.beginPath();g.moveTo(26,22);g.lineTo(44,22);g.lineTo(48,62);g.lineTo(104,62);g.lineTo(104,112);g.lineTo(34,112);g.closePath();g.fill()};
const bell=g=>{g.beginPath();g.moveTo(24,96);g.lineTo(104,96);g.quadraticCurveTo(88,84,88,56);g.arc(64,50,24,.2,Math.PI-.2,true);g.quadraticCurveTo(40,84,24,96);g.stroke();g.beginPath();g.arc(64,108,8,0,7);g.fill()};
const info=g=>{g.beginPath();g.arc(64,24,10,0,7);g.stroke();g.beginPath();g.roundRect(53,48,22,64,11);g.stroke()};
const sun=g=>{g.beginPath();g.arc(64,64,31,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;path(g,[[64+42*Math.cos(a),64+42*Math.sin(a)],[64+56*Math.cos(a),64+56*Math.sin(a)]]);g.stroke()}g.font='700 28px Barlow,Arial';g.fillText('WB',64,66)};
const std=g=>{path(g,[[20,34],[84,34]]);g.stroke();g.beginPath();g.arc(84,66,32,-Math.PI/2,Math.PI/2);g.stroke();path(g,[[84,98],[36,98]]);g.stroke();path(g,[[36,18],[18,34],[36,50]]);g.stroke();g.font='700 34px Barlow,Arial';g.fillText('Std',66,68)};
/* rubber button in a raised rim, as on the real panels */
const key=(w,h,face,o={})=>{const g=new T.Group;g.add(k.rbox(w+.09,h+.09,.05,.09,BK));put(g,k.rbox(w,h,.11,.07,'#24272a'),0,0,0);if(face)put(g,typeof face=='string'?k.text(face,{h:o.h||.12,color:o.c}):face,0,0,.115);return g};
const poly=(pts,d,m,face)=>{const g=new T.Group;g.add(k.plate(pts,d,m,.03));if(face)put(g,k.text(face[0],{h:.13}),face[1],face[2],d+.005);return g};
const scr=(f,x,y,z=0)=>put(f,k.screw(.12),x,y,z);

/* ===== rear housing: the back leans forward at the top and is cut away below y=-2.1 ===== */
const rx=y=>y>=-2.1?5.5+(2.75-y)*.1443:6.2-(-2.1-y)*.55, top=x=>2.25+.13*x;
const prof=(t,b,x0=2.35)=>[[x0,b],[rx(b),b],[rx(-2.1),-2.1],[rx(t),t],[x0+.25,t]];
solid([[1.68,prof(2.72,-3.95)],[1.95,prof(2.45,-3.95)],[2.25,prof(2.1,-3.2)]],B2);            // left cheek
solid([[-1.68,[[2.35,.2],[rx(.2)-.02,.2],[rx(1)-.02,1],[rx(2.85)-.02,2.85],[2.6,2.72]]],[1.68,[[2.35,.2],[rx(.2)-.02,.2],[rx(1)-.02,1],[rx(2.85)-.02,2.85],[2.6,2.72]]]],D); // centre, upper
solid([[-1.68,[[2.35,-3.95],[5.05,-3.95],[5.45,-3.4],[rx(.2)-.6,.2],[2.35,.2]]],[1.68,[[2.35,-3.95],[5.05,-3.95],[5.45,-3.4],[rx(.2)-.6,.2],[2.35,.2]]]],D); // centre, lower: set back
solid([[-1.45,[[2.5,2.6],[5.5,2.7],[5.4,3.0],[2.5,2.78]]],[1.45,[[2.5,2.6],[5.5,2.7],[5.4,3.0],[2.5,2.78]]]],B);  // top cap
for(const e of [1,-1])solid(e>0?[[1.45,[[2.5,2.55],[5.45,2.6],[5.4,3.0],[2.5,2.78]]],[2.27,[[2.5,1.75],[5.62,1.8],[5.55,2.12],[2.5,2.1]]]]:[[-2.27,[[2.5,1.75],[5.62,1.8],[5.55,2.12],[2.5,2.1]]],[-1.45,[[2.5,2.55],[5.45,2.6],[5.4,3.0],[2.5,2.78]]]],B);
/* right cheek is a frame around the connector bay */
solid([[-2.27,[[4.75,-2.2],[6.2,-2.1],[rx(2.1),2.1],[4.55,2.1]]],[-1.68,[[4.75,-2.2],[6.2,-2.1],[rx(2.5),2.5],[4.55,2.5]]]],B2);
solid([[-2.27,[[2.35,-3.3],[5.6,-3.3],[6.2,-2.1],[4.75,-2.2],[4.2,-2.85],[2.35,-2.85]]],[-1.95,[[2.35,-3.95],[5.18,-3.95],[6.2,-2.1],[4.75,-2.2],[4.2,-2.85],[2.35,-2.85]]],[-1.6,[[2.35,-3.95],[5.18,-3.95],[6.2,-2.1],[4.75,-2.2],[4.2,-2.85],[2.35,-2.85]]]],B2);
put(S,k.box(2.4,4.9,.06,BK),3.6,-.4,-1.66);
{const L=k.face(null,'left',0,0,2.26);
 k.put(L,k.plate([[2.95,1.75],[4.15,1.95],[4.75,-2.0],[4.35,-2.5],[3.35,-2.5]],.06,BK,.02),0,0,0);
 const gr=k.screen(1,3.7,256,(g,w,h)=>{g.fillStyle='#24272a';g.fillRect(0,0,w,h);g.fillStyle='#050506';for(let r=0;r<34;r++)for(let c=0;c<9;c++){g.beginPath();g.arc(14+c*28+(r%2)*14,14+r*28,9,0,7);g.fill()}});gr.rotation.z=.09;put(L,gr,3.68,-.2,.065);
 scr(L,2.7,1.75);scr(L,3.0,-3.0)}
/* ===== back panel. px = pixels in the data sheet picture ===== */
{const tilt=k.group(null,rx(0),0,0);tilt.rotation.z=.1433;const R=k.face(tilt,'rear',0,0,0),x=p=>(p-345)*.0093,y=p=>((893-p)*.00927-3.95)/Math.cos(.1433),z=.01;
 const LO=k.group(R,0,0,-.62);                                                                  // lower panel, set back
 put(R,k.rbox(3.7,2.62,.03,.2,'#202326'),0,y(325),-.015);
 const line=(f,p,z0)=>{for(let i=0;i<p.length-1;i++){const [a,b]=[p[i],p[i+1]],w=Math.hypot(b[0]-a[0],b[1]-a[1]),q=k.box(w,.014,.006,'#aeb5b7');q.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(f,q,(a[0]+b[0])/2,(a[1]+b[1])/2,z0)}};
 line(R,[[x(272),y(245)],[x(342),y(245)],[x(342),y(260)]],.02);line(R,[[x(300),y(272)],[x(300),y(261)],[x(383),y(261)],[x(383),y(272)]],.02);
 const b=(id,X,Y,f,o)=>k.part(id,put(R,key(.44,.34,f,o),x(X),y(Y),z),{press:1});
 b('b-info',237,248,icon(.3,info));b('b-reta',232,300,icon(.28,ret('A')));b('b-retb',227,352,icon(.28,ret('B')));b('b-pick',224,404,icon(.3,pick,Y));
 b('b-prod',450,249,'PROD');b('b-eng',460,354,'ENG');b('b-call',464,405,icon(.3,bell));
 lab(R,'PROG',x(457),y(298),.12,{z:.02});put(R,k.plate([[-.09,0],[.09,0],[.09,.055]],.008,W,0),x(457),y(314),.012);
 for(const Y of [247,300,353])put(R,k.rbox(.11,.05,.02,.02,BK),x(489),y(Y),.012);
 /* volume wheels on the right-hand edge */
 {const E=k.face(tilt,'right',0,0,-2.29);put(E,k.rbox(.42,1.75,.03,.08,BK),.32,y(300),0);[['b-prodv',247],['b-progv',300],['b-engv',353]].forEach(([id,p])=>{const w=k.wheel(.25,.26,{m:'#2a2d30'});w.rotation.z=0;k.part(id,put(E,w,.32,y(p),-.02))})}
 /* hybrid fibre block: the connector hangs down */
 put(R,k.frame(1.2,1.78,.06,.07,.1,'#2a2d30'),0,y(362),-.01);put(R,k.rbox(1.04,1.6,.3,.08,BK),0,y(362),-.02);put(R,k.cyl(.29,.03,'#5d6365'),0,y(362),.28);
 put(R,k.rbox(1.08,.09,.5,.02,G),0,y(446),-.12);for(const s of [-1,1]){const q=k.cyl(.075,.12,CH);q.rotation.x=Math.PI/2;put(R,q,s*.42,y(451),.14)}
 {const g=new T.Group;g.add(k.cyl(.33,.62,CH));put(g,k.ring(.37,.3,.08,CH),0,0,.5);put(g,k.cyl(.24,.02,BK),0,0,.61);put(g,k.cyl(.1,.03,'#d9b45a',{seg:20}),0,0,.61);for(const s of [-1,1]){put(g,k.cyl(.045,.04,W),s*.14,0,.61)}put(g,k.cyl(.03,.02,'#e0101c'),0,.33,.4).rotation.x=-Math.PI/2;const h=put(R,g,0,y(449),.1);h.rotation.x=Math.PI/2;k.part('c-fiber',h,{el:-.15})}
 /* lower panel */
 const F=(o,X,Y,zz=0)=>put(LO,o,x(X),y(Y),zz),p=(id,o,X,Y,opt)=>k.part(id,F(o,X,Y),opt);
 put(LO,k.rbox(.92,2.35,.03,.05,'#24272a'),x(236),y(608),-.02);put(LO,k.rbox(.95,2.0,.03,.05,'#24272a'),0,y(600),-.02);line(LO,[[x(303),y(555)],[x(303),y(700)],[x(384),y(700)],[x(384),y(555)]],.014);line(LO,[[x(303),y(760)],[x(303),y(709)],[x(384),y(709)],[x(384),y(760)]],.014);
 lab(LO,'SERVICE ONLY',x(236),y(486),.05,{color:'#7d8487'});F(k.port(.24,.08),236,498);
 for(const X of [235,455])p('b-light',k.cyl(.04,.03,'#ffffff'),X,472);
 {const j=k.port(.56,.52,CH);put(j,k.box(.3,.34,.01,BK),.02,-.04,.02);put(j,k.box(.12,.07,.02,'#e0c23c'),-.17,.19,.04);put(j,k.box(.12,.07,.02,LED),.17,.19,.04);p('c-c2ip',j,232,548)}{const t=lab(LO,'C2 IP',x(272),y(550),.06);t.rotation.z=Math.PI/2}
 const hr=(r,n)=>{const g=new T.Group;g.add(k.cyl(r*1.12,.05,CH,{seg:6}));g.add(k.ring(r,r*.78,.16,CH));put(g,k.cyl(r*.78,.03,BK),0,0,.03);const rings=n>10?[[r*.6,12],[r*.3,8]]:[[r*.45,n]];rings.forEach(([q,c])=>{for(let i=0;i<c;i++){const a=i/c*Math.PI*2;put(g,k.cyl(r*(n>10?.06:.09),.02,'#d9b45a',{seg:10}),Math.cos(a)*q,Math.sin(a)*q,.06)}});return g};
 p('c-rs232',hr(.18,6),236,630);lab(LO,'RS-232',x(264),y(605),.06);p('c-aux',hr(.3,20),236,690);lab(LO,'AUX',x(263),y(656),.06);
 /* XLR with ring, polarising slot and push latch */
 const xl=(n,male,latch)=>{const g=new T.Group,r=.385;g.add(k.ring(r,r*.86,.09,CH));put(g,k.cyl(r*.86,.03,BK),0,0,0);if(!male){put(g,k.cyl(r*.78,.07,'#1f2224'),0,0,0)}
  const a0={3:[.52,2.62,-1.57],4:[.8,2.37,3.94,5.5],5:[.5,1.57,2.64,3.6,5.8]}[n];a0.forEach(a=>put(g,k.cyl(male?.045:.05,male?.16:.012,male?k.mat('#d9b45a',{metalness:.8,roughness:.3}):'#000000',{seg:16}),Math.cos(a)*r*.46,Math.sin(a)*r*.46,male?.03:.066));put(g,k.box(.09,.07,.02,BK),0,male?-r*.76:r*.7,.07);
  if(latch){put(g,k.rbox(.19,.36,.09,.07,CH),latch*.47,0,.01)}return g};
 {const u=new T.Group;u.add(k.port(.44,.19));for(let i=0;i<4;i++)put(u,k.box(.05,.06,.02,'#d9b45a'),-.13+i*.087,.02,.02);p('c-usb',u,457,497)}
 {const g=icon(.24,g=>{path(g,[[14,64],[108,64]]);g.stroke();g.beginPath();g.arc(20,64,10,0,7);g.fill();path(g,[[36,64],[58,36],[78,36]]);g.stroke();path(g,[[50,64],[70,92],[88,92]]);g.stroke();path(g,[[104,52],[122,64],[104,76]]);g.closePath();g.fill()});F(g,459,514,.012)}
 F(icon(.17,g=>{g.beginPath();g.arc(64,66,40,Math.PI,0);g.stroke();g.fillRect(14,62,20,40);g.fillRect(94,62,20,40)}),414,543,.012);
 p('c-head',xl(5,false,-1),455,580);p('c-a2',xl(3,false,-1),455,686);p('c-a1',xl(3,false,-1),455,791);
 lab(LO,'AUDIO 2',x(419),y(636),.082);lab(LO,'AUDIO 1',x(419),y(741),.082);p('b-a2',k.cyl(.05,.02,LED),456,636);p('b-a1',k.cyl(.05,.02,LED),456,741);
 p('c-in',xl(4,true),345,791);p('c-out',xl(4,false,1),235,791);lab(LO,'DC IN',0,y(729),.09);lab(LO,'12-17V',0,y(739),.055);lab(LO,'DC OUT',x(236),y(840),.085);lab(LO,'12V 4A',x(236),y(850),.055);
 p('b-local',k.cyl(.055,.02,LED),345,717);p('b-pout',k.cyl(.05,.02,LED),272,826);
 ['CABLE','IP','RX','TX','LOCK','CTRL'].forEach((s,i)=>{const Y=562+i*19.3;p('b-diag',k.cyl(.055,.02,LED),345,Y);lab(LO,s,x(355),y(Y),.062,{align:'left'})});
 {const g=new T.Group;g.add(k.rbox(.62,.32,.03,.06,BK));const s=new T.Group;s.add(k.rbox(.28,.13,.02,.05,'#000000',0));put(s,k.rbox(.11,.09,.09,.03,G,.01),-.06,0,.01);put(g,s,0,.05,.03);p('b-power',g,345,862);lab(LO,'I',x(357),y(873),.09,{z:.05});F(icon(.12,g=>{g.beginPath();g.arc(64,68,38,-1,Math.PI+1);g.stroke();path(g,[[64,20],[64,64]]);g.stroke()}),338,873,.05)}
 for(const X of [272,415]){F(k.screw(.13),X,862);}
 const C=k.group(null,5.44,2.86,0);C.rotation.z=.6;const c=k.face(C,'rear',0,0,0);for(const X of [276,413])put(c,k.screw(.12),x(X),-.06,.0)}
/* ===== connector bay on the right: the connectors face backwards ===== */
{put(S,k.box(.25,5.0,1.04,B),2.72,-.4,-2.26);const R=k.face(null,'rear',2.85,0,-2.14);put(R,k.rbox(.95,4.9,.03,.05,BK),0,-.42,0);const o={az:.45,el:.1,zoom:8};
 {const j=k.port(.5,.46,CH);put(j,k.box(.12,.07,.02,'#e0c23c'),-.14,.17,.04);put(j,k.box(.12,.07,.02,LED),.14,.17,.04);k.part('s-eth',put(R,j,0,1.4,.03),o)}
 ['s-ref','s-bnc','s-bnc','s-bnc','s-bnc','s-bnc'].forEach((id,i)=>{if(L110&&(i==3||i==5))return;const g=k.bnc();g.scale.setScalar(.82);k.part(id,put(R,g,0,.8-i*.52,.03),o)});
 if(!L110)k.part('s-hdmi',put(R,k.port(.27,.12),0,-2.42,.03),o);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)put(R,k.cyl(.035,.01,'#3f4649',{seg:10}),-.4+c*.09,1.0-r*.09,.03);
 const E=k.face(null,'right',0,0,-2.79);const t=(s,y)=>lab(E,s,-2.7,y,.075,{z:.01});['ETHERNET','REF/\nAES','A','B','C','D','E','HDMI'].forEach((s,i)=>L110||t(s,[1.4,.8,.28,-.24,-.76,-1.28,-1.8,-2.42][i]))}
/* ===== main body ===== */
const M=(z,x0,x1,b,t=0)=>[[x0,b],[x1,b],[x1,top(x1)-t],[x0,top(x0)-t]];
solid([[-2.0,M(0,-5.3,2.62,-3.5)],[1.75,M(0,-5.3,2.62,-3.5)],[2.2,M(0,-3.05,2.62,-3.1,.45)]],B);
{const L=k.face(null,'left',0,0,2.2);put(L,k.plate([[-2.8,-2.85],[.95,-2.85],[.42,1.75],[-2.8,1.35]],.09,'#17191b',.04),0,0,0);
 put(L,k.plate([[1.12,-2.85],[1.4,-2.85],[.86,1.85],[.55,1.8]],.12,BK,.03),0,0,0);
 put(L,k.plate([[1.5,-3.85],[3.0,-3.85],[2.45,2.05],[.98,1.95]],.1,B,.05),0,0,0);scr(L,1.35,1.6,.1);scr(L,2.55,-3.55,.1)}
/* right side: raised panel, slanted name facet, front block */
const Rz=(x0,x1,b,t,zi,zo,bev=.35)=>solid([[zo,[[x0+bev,b+.25],[x1-.12,b+.25],[x1-.12,t-.4],[x0+bev,t-.4]]],[zi,[[x0,b],[x1,b],[x1,t],[x0,t]]]],B);
Rz(-.75,2.58,-3.95,2.45,-1.95,-2.98,.6);
solid([[-2.72,[[-1.9,-3.9],[-.3,-3.9],[.35,1.75],[-1.3,1.6]]],[-1.95,[[-2.2,-3.95],[.3,-3.95],[.6,2.1],[-1.6,2.0]]]],B);
{const r=k.face(null,'right',0,0,-2.99);put(r,k.box(2.5,.025,.01,BK),-1.3,-1.45,0);for(const p of [[-2.2,1.55],[-.35,1.55],[-2.2,-1.1],[-2.35,-3.4]])scr(r,p[0],p[1],-.02);
 const f=k.face(null,'right',0,0,-2.73),t=k.text(NAME,{h:.42});t.rotation.z=Math.PI/2-.1;put(f,t,.95,-.55,.012);scr(f,.85,1.25);scr(f,.62,-1.55)}
solid([[-2.66,[[-5.35,-.23],[-1.55,-.23],[-1.35,1.1],[-5.2,.95]]],[-1.95,[[-5.7,-.23],[-1.5,-.23],[-1.3,1.95],[-5.6,1.5]]]],B);
put(S,k.box(3.95,3.5,.12,D),-3.6,-1.9,-2.0);
solid([[-2.72,[[-4.95,-3.95],[-1.75,-3.95],[-1.75,-2.75],[-5.2,-2.75]]],[-2.6,[[-5.3,-4.1],[-1.75,-4.1],[-1.75,-2.6],[-5.5,-2.6]]]],D);put(S,k.box(3.6,.14,.7,D),-3.55,-4.05,-2.3);
{const f=k.face(null,'right',0,0,-2.67);scr(f,2.0,.85,-.05);scr(f,5.0,.75,-.05);put(f,k.cyl(.3,.04,'#5d6365'),3.15,.55,-.06);
 const b=k.face(null,'bottom',0,-.23,-2.34);[['s-lens',-2.75,'LENS'],['s-vf',-3.55,'VF'],['s-mic',-4.35,'MIC']].forEach(([id,X,s])=>{const g=new T.Group;if(id=='s-mic')g.add(k.xlr(3,{r:.3}));else{const r=id=='s-lens'?.25:.22,n=id=='s-lens'?12:9;g.add(k.cyl(r*1.15,.06,CH,{seg:6}));g.add(k.ring(r,r*.76,.24,CH));put(g,k.cyl(r*.76,.05,BK),0,0,.02);for(let i=0;i<n;i++){const o=i<8,a=(o?i/8:(i-8)/(n-8))*Math.PI*2;put(g,k.cyl(.02,.1,'#d9b45a',{seg:8}),Math.cos(a)*r*(o?.55:.22),Math.sin(a)*r*(o?.55:.22),.05)}}
  k.part(id,put(b,g,X,0,0),{zoom:8,n:[0,-1,.3],az:.2,el:0});lab(f,s,-X,-.08,.1,{z:.0})})}
/* ===== front: plate, lens mount, control panel ===== */
solid([[-2.05,[[-6.05,-3.3],[-5.2,-3.9],[-5.2,2.0],[-5.75,1.75]]],[-1.6,[[-6.05,-3.95],[-5.2,-3.95],[-5.2,2.3],[-5.9,2.1]]],[1.3,[[-6.05,-3.95],[-5.2,-3.95],[-5.2,2.3],[-5.9,2.1]]],[1.5,[[-5.9,-3.95],[-5.2,-3.95],[-5.2,2.2],[-5.8,2.0]]]],B);
const F=k.face(null,'front',-6.05,0,-.2);
put(F,k.cyl(1.42,.2,B2),0,-.62,-.02);put(F,k.ring(1.28,.92,.28,'#3a3f42'),0,-.62,.05);{const l=k.rbox(.26,.62,.16,.1,D);l.rotation.z=-1.1;put(F,l,1.38,-.32,.16)}
put(F,k.cyl(.92,.03,BK),0,-.62,.19);   /* the camera comes without a lens, so the mount is empty */
{const P=k.group(F,0,-2.95,0),o={press:1,az:.5,el:-.12},z=.03;put(P,k.rbox(2.95,1.72,.04,.12,BK),0,0,0);
 put(P,k.frame(1.25,.75,.05,.04,.08,'#33383b'),0,.42,z);put(P,k.rbox(1.15,.65,.02,.05,'#141617'),0,.42,z);for(const s of [-1,1])scr(P,s*.46,.2,z);
 const b=(id,w,h,f,x,y,q)=>k.part(id,put(P,key(w,h,f,q),x,y,z),o);
 b('f-reta',.4,.38,icon(.28,ret('')),-1.12,.03);b('f-wb',.44,.42,icon(.36,sun),1.1,.53);
 k.part('f-back',put(P,poly([[-.22,.3],[.22,.3],[.22,-.3],[-.05,-.3],[-.22,-.1]],.11,'#24272a'),1.1,-.08,z),o);{const g=k.parts['f-back'][0].obj;put(g,k.text('<',{h:.16}),.02,.17,.116);put(g,k.box(.3,.012,.004,W),.02,.05,.114);put(g,icon(.2,info),.03,-.12,.116)}
 k.part('f-eng',put(P,poly([[-.42,-.24],[.3,-.24],[.3,.06],[.14,.24],[-.2,.24],[-.42,.02]],.11,'#24272a',['ENG',-.06,-.02]),-.78,-.52,z),o);
 k.part('f-prod',put(P,poly([[.42,-.24],[-.3,-.24],[-.3,.06],[-.14,.24],[.2,.24],[.42,.02]],.11,'#24272a',['PROD',.06,-.02]),.78,-.52,z),o);
 k.part('f-vol',put(P,k.knob(.23,.28,{m:'#25282a',n:20,mark:0}),0,-.38,z),{turn:1,az:.5,el:-.12})}
/* ===== left column with controls and the wedge below it ===== */
solid([[1.3,[[-5.9,-2.6],[-3.0,-2.6],[-3.0,1.85],[-5.8,1.9]]],[1.98,[[-5.45,-2.6],[-3.0,-2.6],[-3.0,1.6],[-5.35,1.6]]],[2.2,[[-5.2,-2.6],[-3.05,-2.6],[-3.05,1.2],[-5.15,1.2]]]],B);
solid([[1.2,[[-6.05,-3.95],[-3.6,-3.95],[-3.05,-3.0],[-3.05,-2.35],[-5.95,-2.35]]],[1.55,[[-5.95,-3.95],[-3.6,-3.95],[-3.05,-3.0],[-3.05,-2.35],[-5.85,-2.35]]],[2.58,[[-4.75,-3.6],[-3.65,-3.6],[-3.15,-3.0],[-3.15,-2.62],[-4.75,-2.62]]]],B);
{const c=k.group(null,-5.38,-3.12,2.08);c.rotation.y=-.71;put(c,k.cyl(.46,.03,BK),0,0,-.01);k.part('f-menu',put(c,k.knob(.36,.42,{n:26,m:'#25282a',mark:0}),0,0,.02),{turn:1,az:.1})}
{const L=k.face(null,'left',-4.12,0,2.21);put(L,k.rbox(1.72,2.75,.03,.1,BK),0,-.98,0);lab(L,'LDX',0,.68,.2);
 const X=[-.53,0,.53],b=(id,f,x,y,q)=>k.part(id,put(L,key(.4,.42,f,q),x,y,.02),{press:1});
 b('l-filter','FILTER',X[0],.05,{h:.085});b('l-bars','BARS',X[1],.05,{h:.1});b('l-std',icon(.32,std,GR),X[2],.05);
 for(const y of [-.34,-1.34])put(L,k.box(1.25,.014,.006,'#c9cfd0'),-.12,y,.035);for(const y of [-.51,-1.17])put(L,k.box(.014,.34,.006,'#c9cfd0'),.505,y,.035);put(L,icon(.2,g=>{g.beginPath();g.arc(64,64,26,0,7);g.stroke();path(g,[[64,18],[64,110]]);g.stroke()}),.505,-.84,.036);
 const sw=n=>{const g=new T.Group;put(g,k.text('SW',{h:.075}),-.1,-.06,0);put(g,k.text(n,{h:.2}),.08,0,0);return g};
 b('l-sw1',sw('1'),X[0],-1.7);b('l-sw2',sw('2'),X[1],-1.7);b('l-pick',icon(.32,pick,Y),X[2],-1.7);
 lab(L,'GAIN',X[0],-2.12,.07,{z:.035});lab(L,'COLOR\nTEMP',X[1],-2.12,.06,{z:.035});lab(L,'EXP.\nTIME',X[2],-2.12,.06,{z:.035});
 const g=k.group(L,0,-2.45,.1);g.rotation.x=-1.15;put(g,k.rbox(1.74,.66,.06,.08,BK),0,0,-.06);
 [['l-gain',X[0]],['l-ct',X[1]],['l-exp',X[2]]].forEach(([id,x])=>{const q=key(.42,.5);put(q,k.text('−',{h:.17}),-.02,.12,.116);put(q,k.box(.3,.012,.004,W),0,0,.112);put(q,k.text('+',{h:.17}),.02,-.13,.116);k.part(id,put(g,q,x,0,0),{press:1,el:-.1})});
 const w=k.face(null,'left',-4.2,-3.28,2.5);scr(w,-.3,-.05,-.1)}
/* shoulder pad arch and base */
{const a=new T.Shape;a.moveTo(-3.0,-2.95);a.lineTo(1.3,-2.95);a.lineTo(1.2,-4.0);a.lineTo(.7,-4.0);a.quadraticCurveTo(-.7,-2.75,-2.1,-3.95);a.lineTo(-3.4,-3.95);a.closePath();put(S,k.ext(a,3.6,BK,.1),0,0,-1.75);put(S,k.box(2.3,.25,2,D),-4.6,-4.07,-.2);put(S,k.box(1.6,.22,2.4,D),2.8,-4.05,-.1);for(const s of [-1,1])put(S,k.box(2.1,.1,.14,CH),-4.6,-4.13,-.2+s*.7)}
/* top: handle rail, handle, accessory shoe, threaded holes */
solid([[-.95,[[-5.7,1.45],[-.7,1.95],[-.7,2.4],[-5.6,2.15]]],[.95,[[-5.7,1.45],[-.7,1.95],[-.7,2.4],[-5.6,2.15]]]],D);
{const f=k.group(null,-2.0,2.38,0);f.rotation.z=.055;const t=k.face(f,'top',0,0,0);put(t,k.rbox(1.5,.8,.12,.1,B2),0,0,-.02);put(t,k.cyl(.3,.1,BK,{top:.26}),-.2,0,.08);for(let i=0;i<3;i++)put(t,k.box(.03,.5,.02,G),.35+i*.12,0,.1)}
{const h=new T.Shape;[[-5.75,1.75],[-5.3,1.75],[-5.3,3.1],[-3.7,3.18],[-3.5,3.42],[.55,3.62],[.75,3.5],[1.1,2.85],[1.05,2.3],[2.05,2.45],[1.75,3.35],[1.2,4.15],[.95,4.23],[-5.35,4.1],[-5.75,3.85]].forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));h.closePath();put(S,k.ext(h,1.1,B2,.14),0,0,-.55);
 for(const s of ['left','right']){const e=s=='left'?1:-1,g=k.face(null,s,0,0,.555*e);put(g,k.box(.02,.75,.01,BK),-3.45*e,3.75,0);put(g,k.ring(.36,.3,.02,BK),-4.75*e,3.62,-.005);put(g,k.cyl(.29,.05,'#3f4649',{top:.25}),-4.75*e,3.62,-.01)}
 const tl=k.group(null,1.52,3.74,0);tl.rotation.z=.6;const f=k.face(tl,'rear',0,0,0);put(f,k.rbox(.82,.62,.05,.1,BK),0,0,-.02);k.part('h-tally',put(f,k.rbox(.7,.48,.09,.08,k.mat('#8f3438',{roughness:.25})),0,0,.01))}
{const f=k.group(null,3.0,2.68,0);f.rotation.z=.1;const t=k.face(f,'top',0,0,0);put(t,k.rbox(1.7,1.2,.18,.08,BK),-.45,0,0);for(const s of [-1,1])put(t,k.box(1.7,.2,.2,'#24272a'),-.45,s*.5,.18);for(const s of [-1,1])scr(t,-1.1,s*.2,.18);for(const x of [.75,1.15,1.55]){const g=new T.Group;g.add(k.ring(x==1.15?.15:.11,x==1.15?.1:.07,.03,CH));g.add(k.cyl(x==1.15?.1:.07,.012,'#000000'));put(t,g,x,-.95,.06)}}
/* ===== viewfinder EC 2-100, ahead of the handle; the arm runs across the camera ===== */
{const V=k.group(null,-7.9,2.95,0),add=(o,x,y,z)=>put(V,o,x,y,z);
 add(k.box(1.5,.5,.7,D),1.45,.75,-.1);
 const arm=new T.Shape;arm.moveTo(-.2,1.0);arm.absarc(-.2,0,1.0,Math.PI/2,Math.PI*1.25);arm.lineTo(.2,-1.0);arm.lineTo(1.05,-1.0);arm.lineTo(1.05,-.35);arm.lineTo(1.3,-.2);arm.lineTo(1.3,.75);arm.lineTo(1.1,1.0);arm.closePath();add(k.ext(arm,2.85,B,.08),0,0,-1.3);
 const pod=(s,d,m,z)=>{const p=new T.Shape,r=1.12*s;p.moveTo(-.1,r);p.absarc(-.1,0,r,Math.PI/2,Math.PI*1.5);p.lineTo(2.55,-.98*s);p.lineTo(2.55,.95*s);p.lineTo(1.6,1.12*s);p.closePath();return add(k.ext(p,d,m,.14),0,0,z)};
 pod(1.12,.55,B,1.55);pod(1.06,2.0,B,2.0);pod(.8,.06,'#212529',3.98);{const c=k.face(V,'left',.75,0,4.03);put(c,k.cyl(.3,.03,'#5d6365'),0,0,0)}
 const e=k.face(V,'rear',2.4,0,3.05);put(e,k.cyl(1.0,1.5,B,{top:.9}),0,0,0);{const g=new T.Group;g.add(k.cyl(1.0,.75,D));for(let i=0;i<24;i++){const a=i/12*Math.PI,q=k.box(.07,.14,.7,'#33383b');q.rotation.z=a;put(g,q,Math.cos(a)*1.02,Math.sin(a)*1.02,.38)}k.part('v-diop',put(e,g,0,0,1.5),{turn:1,az:-.6,zoom:11})}
 for(let i=0;i<3;i++)put(e,k.cyl(.9,.16,BK,{top:.98}),0,0,2.25+i*.16);put(e,k.cyl(.95,.55,BK,{top:1.24,open:1}),0,0,2.73).material.side=T.DoubleSide;put(e,k.ring(.92,.58,.03,'#33383b'),0,0,2.76);put(e,k.cyl(.58,.02,k.mat('#4b5a6d',{metalness:.7,roughness:.1})),0,0,2.76);
 k.part('v-tally',put(k.face(V,'front',-.92,.6,-.6),k.rbox(.75,.42,.12,.08,k.mat('#a3282d',{roughness:.25})),0,0,0),{az:.35});for(const z of [.15,.7])put(k.face(V,'front',-.55,.86,z),k.cyl(.08,.1,CH),0,0,0);
 const t0=k.face(V,'top',1.95,1.03,2.95),t=k.group(t0,0,0,0);t.rotation.z=Math.PI/2;put(t,k.rbox(1.25,1.15,.16,.1,B2),0,0,-.02);k.part('v-ab',put(t,k.rbox(1.0,.85,.11,.08,'#24272a'),0,0,.14),{press:1});add(k.box(.9,.25,.8,D),1.5,-1.2,2.95);
 /* controls on the back of the arm: three switches above three rotaries */
 const q=k.face(V,'rear',1.06,-.68,.15),o={zoom:5.5,az:1.12,el:.02};put(q,k.rbox(1.6,.62,.03,.05,'#212529'),-.48,0,-.02);
 [['v-mode',-.98,'Mode','Menu','Peak'],['v-tsw',-.47,'Tally','Off','Hi'],['v-c',.04,'SW C','On','Off']].forEach(([id,x,n,a,b])=>{const s=new T.Group;s.add(k.rbox(.24,.11,.02,.05,BK,0));put(s,k.cyl(.04,.1,CH,{seg:18}),-.055,0,.01);k.part(id,put(q,s,x,.14,.01),o);lab(q,n,x,.26,.055,{z:.02});lab(q,a,x-.15,.04,.04,{z:.02});lab(q,b,x+.15,.04,.04,{z:.02})});
 const y0=-.19;[['v-peak',-.98],['v-con',-.47],['v-bri',.04]].forEach(([id,x])=>{put(q,k.ring(.21,.18,.02,BK),x,y0,.0);k.part(id,put(q,k.knob(.16,.2,{m:'#2a2d30',n:14,mark:0}),x,y0,.01),{...o,turn:1})});
 put(q,icon(.1,g=>{g.beginPath();g.arc(64,64,40,0,7);g.stroke();g.beginPath();g.arc(64,64,40,-1.57,1.57);g.fill()}),-.23,y0-.1,.02);put(q,icon(.1,sun),.28,y0-.1,.02);
 /* microphone holder on the camera's right */
 {const m=k.face(V,'front',-.5,1.0,-1.95);put(m,k.ring(.5,.4,1.9,D),0,0,-1.9);for(const z of [-1.75,-.25])put(m,k.ring(.58,.5,.12,BK),0,0,z);for(let i=0;i<3;i++){const a=i*2.1+.4;put(m,k.box(.14,.14,1.5,'#33383b'),Math.cos(a)*.42,Math.sin(a)*.42,-.95)}add(k.box(1.6,.18,.9,D),.3,1.3,-1.3);for(const x of [-.2,.7])put(k.face(V,'top',x,1.38,-1.15),k.cyl(.1,.32,CH),0,0,0)}
 /* cables: viewfinder and lens to the connectors on the right side */
 const cab=(pts,r)=>S.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),48,r,10),BK));
 cab([[-7.6,2.6,-1.35],[-7.0,2.3,-1.9],[-6.3,2.6,-1.7],[-5.95,1.4,-2.3],[-5.95,-1.5,-2.45],[-5.7,-3.1,-2.4]],.09);}
/* no official picture of the underside was found */
k.put(k.face(null,'bottom'),k.text('Not confirmed: no official\npicture of this side was found',{h:.3,color:'#a8b0b2'}),2.2,0,4.26);
}
