/* 3D model of the Thomson LDK 4482 SuperXpander, the adapter for large lenses.
   Source: user's guide 3922 496 48661. Overall size on page 1-9: 600 x 350 x 390 mm. Shape: side and front view on page 1-7 (1.34 pixels of the copy = 1 mm).
   Electronic unit: drawing on page 1-8. Panels: pages 1-2, 1-5 and 1-6. Colors: photo on the cover.
   Positions in mm: X from the front of the frame to the rear, Y from the bottom up, Z to the camera's left. 1 unit = 30 mm. */
function SuperXModel(k){
const T=k.T,S=k.scene,put=k.put,B='#26292c',B2='#1b1d1f',D='#121315',AL='#565c5f',BK='#090a0b',W='#e9eceb',CH=k.mat('#b9bfc0',{metalness:.75,roughness:.3}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3});
const X=x=>(x-185)/30,Y=y=>(y-200)/30,Z=z=>z/30;
/* box between two corners */
const box=(x0,x1,y0,y1,z0,z1,m,r=.05,p=S)=>{const g=k.group(p,X((x0+x1)/2),Y((y0+y1)/2),Z(z0));g.add(k.rbox((x1-x0)/30,(y1-y0)/30,(z1-z0)/30,r,m));return g};
const face=(s,x,y,z,p=null)=>k.face(p,s,X(x),Y(y),Z(z));
const tube=(pts,r,m,p=S)=>{const c=new T.CatmullRomCurve3(pts.map(([x,y,z])=>new T.Vector3(X(x),Y(y),Z(z))),false,'centripetal');const o=k.mesh(new T.TubeGeometry(c,90,r,16),m);p.add(o);return o};
const rod=(a,b,r,m,p=S)=>{const c=new T.LineCurve3(new T.Vector3(X(a[0]),Y(a[1]),Z(a[2])),new T.Vector3(X(b[0]),Y(b[1]),Z(b[2])));const o=k.mesh(new T.TubeGeometry(c,2,r,20),m);p.add(o);return o};
const scr=(f,x,y,z=0,r=.09)=>{put(f,k.cyl(r*1.35,.02,D),x/30,y/30,z);put(f,k.screw(r),x/30,y/30,z+.01)};
const star=(r,h,m)=>{const g=new T.Group;g.add(k.cyl(r*.72,h,m));for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/2;put(g,k.cyl(r*.36,h,m),Math.cos(a)*r*.68,Math.sin(a)*r*.68,0)}put(g,k.cyl(r*.25,.03,CH),0,0,h);return g};

/* ===== footbed: two rails and cross pieces ===== */
for(const s of [-1,1])box(-109,383,0,37,s>0?91:-125,s>0?125:-91,B2);
box(-60,-30,10,29,-92,92,B);box(200,240,10,29,-92,92,B);
for(const s of [-1,1])box(2,76,37,72,s>0?42:-125,s>0?125:-42,B);                         // L pieces left and right of the locking handle, front view
{const f=face('left',152,18,125);k.part('b-bal',put(f,star(.52,.5,B2),0,0,0),{turn:1,zoom:7})}
put(face('left',287,18,125),k.ring(.42,.2,.12,CH),0,0,0);put(face('left',287,18,125),k.cyl(.2,.05,BK),0,0,0);
/* cable clamp on the right of the footbed: named on page 1-9, not drawn, so it is not on the model */

/* ===== front frame ===== */
{const sh=(w,y0,y1,r)=>{const s=new T.Shape,a=-w/30,b=w/30,c=Y(y0),d=Y(y1),q=r/30;s.moveTo(a,c);s.lineTo(b,c);s.lineTo(b,d-q);s.quadraticCurveTo(b,d,b-q,d);s.lineTo(a+q,d);s.quadraticCurveTo(a,d,a,d-q);s.closePath();return s};
 const s=sh(125,71,344,20),h=new T.Path;h.absarc(0,Y(188),52/30,0,Math.PI*2,true);s.holes.push(h);
 const f=k.face(null,'front',X(0),0,0);put(f,k.ext(s,43/30,B,.05),0,0,-43/30);
 /* raised plate around the opening */
 k.part('l-open',put(f,k.ring(62/30,52/30,.16,'#3a3f42'),0,Y(188),0),{zoom:8});
 /* lens support rail with its slot */
 {const r=k.group(f,-21/30,Y(314.5),0);const p=new T.Group;p.add(k.rbox(190/30,.36,.12,.02,CH,0));put(p,k.rbox(190/30,.66,.05,.02,CH,0),0,0,0);put(p,k.box(190/30,.12,.3,CH),0,.3,0);for(const x of [-70,-18,34,85])put(p,k.cyl(.12,.03,BK),x/30-.0,0,.12);k.part('l-rail',put(r,p,0,0,0),{zoom:8});
  const q=new T.Group;put(q,k.cyl(.17,.05,BK),0,.16,.12);put(q,k.box(.17,.4,.05,BK),0,-.05,.12);k.part('l-slot',put(r,q,21/30,.1,.03),{zoom:6})}
 /* hole for the lower lens pin and the 36-pin lens connector */
 {const g=new T.Group;g.add(k.cyl(17/30,.06,'#3a3f42'));put(g,k.ring(.27,.2,.06,CH),0,0,.05);put(g,k.cyl(.2,.02,BK),0,0,.06);for(const a of [.7,2.44,-1.57])put(g,k.cyl(.05,.02,BK),Math.cos(a)*.42,Math.sin(a)*.42,.06);k.part('l-pin',put(f,g,0,Y(109),0),{zoom:7});
  const c=new T.Group;c.add(k.rbox(74/30,.66,.05,.08,CH));put(c,k.rbox(1.75,.44,.16,.1,'#1d1f21'),0,0,.05);for(const r of [-1,1])for(let i=0;i<18;i++)put(c,k.box(.045,.09,.02,GO),(i-8.5)*.09,r*.09,.21);for(const e of [-1,1])put(c,k.screw(.08),e*1.05,0,.05);k.part('l-con',put(f,c,-83/30,Y(117),0),{zoom:7})}
 /* sloping top of the frame that carries the viewfinder support */
 {const t=new T.Shape;t.moveTo(-122/30,Y(340));t.lineTo(122/30,Y(340));t.lineTo(113/30,Y(386));t.lineTo(-113/30,Y(386));t.closePath();put(k.face(null,'front',X(19),0,0),k.ext(t,.95,B,.05),0,0,-.95)}
 /* lens locking handle */
 {const q=k.face(null,'front',X(0),Y(47),0),g=new T.Group;g.add(k.cyl(.17,1.35,CH));put(g,k.box(.16,.5,.12,CH),0,.12,.42);put(g,k.knob(.33,1.5,{n:26,mark:0,m:B2}),0,0,1.35);k.part('l-lock',put(q,g,0,0,0),{turn:1,zoom:7,az:-.5});box(-20,2,30,68,-18,18,B2)}}

/* ===== electronic unit ===== */
const eu=(a,b)=>[76+325*b,-125+250*a];                                                    // a: right to left, b: front to rear, page 1-8
box(76,390,37,75,-125,125,AL,.04);box(90,390,19,40,-89,89,AL,.04);box(385,401,19,75.5,-125,125,B,.12);
{const top=face('top',0,75,0),p=(o,a,b,z=0)=>{const f=face('top',eu(a,b)[0],75+z*30,eu(a,b)[1]);f.add(o);return o};
 box(82,330,75,77.5,-45,40,'#858c8f',.02);
 for(const [a,b] of [[.03,.12],[.03,.42],[.03,.72],[.2,.6],[.79,.62],[.97,.15],[.97,.45],[.97,.75],[.8,.3]])p(k.screw(.09),a,b);
 const [bx0]=eu(0,.79),[bx1]=eu(0,.94),blk=box(bx0,bx1,75,87,-45,40,CH,.03);k.part('e-block',blk,{zoom:7,n:[0,1,0]});
 {const g=new T.Group;put(g,k.rbox(.55,.42,.02,.2,BK,0),0,0,0);g.add(k.cyl(.2,.1,CH));put(g,k.cyl(.13,.08,CH),0,0,.1);put(g,k.cyl(.22,.1,CH),0,0,.17);k.part('e-stud',p(g,.49,.862,.4),{zoom:8,el:.6})}
 for(const s of [-1,1]){const f=face('top',360,87,s*28);f.add(k.cyl(.1,.02,BK))}
 for(const [a,b] of [[.21,.863],[.79,.84]])k.part('e-adj',p(k.knob(.3,.28,{n:30,mark:0,m:CH}),a,b),{turn:1,zoom:7});
 /* two wedge pieces that take the front of the camera */
 for(const s of [-1,1]){const g=new T.Shape,m=s;g.moveTo(-.65,0);g.lineTo(.4,0);g.lineTo(.65,.18*m);g.lineTo(.65,.42*m);g.lineTo(-.65,.42*m);g.closePath();const f=face('top',106,75,s*38);const o=k.ext(g,.34,CH,.02);o.rotation.z=0;put(f,o,0,-0,0);if(s<0)o.scale.y=1;k.part('e-wedge',o,{zoom:7})}}
/* left panel, page 1-5. l(x,y) = pixels in that drawing */
{const F=face('left',238.5,56,125),q=.2411,l=(o,x,y,z=.012)=>put(F,o,(x-924)*q/30,-(y-1013)*q/30,z),t=(s,x,y,h=.1,o={})=>l(k.text(s,{h,color:'#101214',...o}),x,y);
 {const g=new T.Group;g.add(k.rbox(1.82,1.06,.12,.04,'#5c6366'));const d=k.cyl(.52,1.1,'#5c6366');d.rotation.x=0;const a=k.group(g,-.1,0,.1);a.rotation.y=-.95;const e=k.group(a,0,0,.1);e.add(k.cyl(.52,.55,'#5c6366',{top:.5}));put(e,k.ring(.5,.36,.06,CH),0,0,.55);for(const i of [.8,2.9,5])put(e,k.screw(.05),Math.cos(i)*.43,Math.sin(i)*.43,.6);put(e,k.ring(.26,.2,.42,CH),0,0,.5);put(e,k.cyl(.2,.03,BK),0,0,.55);put(e,k.ring(.1,.07,.3,CH),0,0,.55);put(e,k.cyl(.04,.34,GO),0,0,.55);k.part('p-triax',l(g,505,1011,0),{az:-.7,zoom:7})}
 k.part('p-out',l((()=>{const g=new T.Group;g.add(k.rbox(.74,.56,.16,.04,D));put(g,k.rbox(.24,.05,.04,.01,AL,0),0,0,.16);return g})(),908,1000,0),{zoom:6});t('70 VA max',907,953,.09);
 l(k.screw(.06),835,990);{const pts=[[835,990],[838,1022],[870,1043],[910,1042],[948,1034]].map(([x,y])=>new T.Vector3((x-924)*q/30,-(y-1013)*q/30,.08));F.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.012,6),'#202224'))}
 k.part('p-fuse',l((()=>{const g=new T.Group;g.add(k.cyl(.11,.14,D));put(g,k.box(.14,.03,.01,AL),0,0,.14);return g})(),876,1056,0),{zoom:5});k.part('p-ind',l((()=>{const g=new T.Group;g.add(k.ring(.075,.05,.05,CH));g.add(k.cyl(.05,.06,'#d5452f'));return g})(),944,1053,0),{zoom:5});
 k.part('p-script',l((()=>{const g=new T.Group;g.add(k.ring(.2,.15,.14,CH));put(g,k.cyl(.15,.03,BK),0,0,.02);for(const a of [2.2,.9,-1.57])put(g,k.cyl(.022,.03,GO,{seg:10}),Math.cos(a)*.075,Math.sin(a)*.075,.05);return g})(),1365,978,0),{zoom:5});
 t('THOMSON',1525,966,.17,{w:800});
 {const g=new T.Group,c=k.cyl(.3,1.72,B2,{top:.19});c.rotation.y=Math.PI/2;put(g,c,(1131-924)*q/30,-(1042-1013)*q/30,.3);put(g,k.rbox(1.0,.5,.25,.1,B2),(1200-924)*q/30,-(1042-1013)*q/30,0);F.add(g);
  const w=tube([[238.5+(1347-924)*q,49,134],[362,49,134],[392,52,140],[420,80,130],[432,130,90],[430,190,20],[424,215,-10]],.085,'#a3262b');const e=k.group(null,X(424),Y(215),Z(-10));e.rotation.z=.3;const f=k.face(e,'top');f.add(k.cyl(.3,.5,B2));put(f,k.cyl(.36,.7,CH),0,0,.5);k.part('p-lead',g,{zoom:7});k.part('p-lead',w);k.part('p-lead',e)}}
/* right panel, page 1-6 */
{const F=face('right',238.5,56,-125),q=.2415,l=(o,x,y,z=.012)=>put(F,o,(x-779)*q/30,-(y-1679.5)*q/30,z),t=(s,x,y,h=.075,o={})=>l(k.text(s,{h,color:'#101214',...o}),x,y);
 const v=new T.Group;v.add(k.ring(.22,.18,.16,CH));put(v,k.cyl(.18,.04,BK),0,0,0);for(let i=0;i<9;i++){const a=-Math.PI/2-(i-4)*.66;put(v,k.cyl(.016,.07,GO,{seg:8}),Math.cos(a)*.13,Math.sin(a)*.13,.04)}for(let i=0;i<3;i++){const a=Math.PI/2+i*2.09;put(v,k.cyl(.016,.07,GO,{seg:8}),Math.cos(a)*.055,Math.sin(a)*.055,.04)}
 k.part('r-vf2',l(v,163,1667,0),{zoom:5.5});for(const [id,x] of [['r-vf1',252],['r-ext',334]]){const b=k.bnc();b.scale.setScalar(.62);k.part(id,l(b,x,1667,0),{zoom:5.5})}
 t('VF.2>',160,1710);t('>VF.1',249,1710);t('>External',342,1710);t('THOMSON',210,1621,.15,{w:800});t('WARNING\nTHIS APPARATUS\nMUST BE EARTHED',624,1684,.075);
 {const g=new T.Group;g.add(k.rbox(.92,.8,.06,.02,D,0));put(g,k.rbox(.6,.36,.02,.08,'#000000',0),0,.16,.06);for(const [x,y] of [[-.16,.12],[0,.22],[.16,.12]])put(g,k.box(.05,.1,.12,CH),x,y,.05);put(g,k.rbox(.6,.3,.04,.02,'#2a2d30',0),0,-.22,.06);put(g,k.box(.2,.03,.01,AL),0,-.18,.1);for(const s of [-1,1])put(g,k.screw(.04),s*.39,0,.06);k.part('r-mains',l(g,748,1673,0),{zoom:6})}
 t('230V AC T1.6A\n115V AC T4A',751,1738,.06);t('50-60 Hz',823,1738,.06);
 {const g=new T.Group;g.add(k.ring(.12,.075,.04,CH));const s=put(g,k.cyl(.04,.22,CH,{top:.055}),0,0,.02);s.rotation.x=-.4;k.part('r-pow',l(g,854,1674,0),{press:1,zoom:5.5})}t('POWER',857,1648,.075);t('OFF',857,1698,.075);
 {const g=new T.Group;g.add(k.rbox(.64,.21,.03,.09,'#1d1f21'));put(g,k.rbox(.22,.15,.09,.04,W),-.18,0,.02);k.part('r-loc',l(g,1069,1667,0),{zoom:5.5})}t('REMOTE',1013,1700,.075);t('LOCAL',1123,1700,.075);{l(k.box(.6,.012,.004,'#101214'),1070,1714);for(const s of [-1,1]){const c=k.cyl(.035,.004,'#101214',{seg:3});c.rotation.z=s>0?0:Math.PI;l(c,1070+s*40,1714)}}
 for(const [id,x,n,X1] of [['r-vfc',1303,'VF (cam)',0],['r-lens',1371,'LENS (cam)',1]]){const g=new T.Group;g.add(k.rbox(.3,.56,.26,.08,B2));l(g,x,1687,0);const x0=238.5-(x-779)*q;const c=tube([[x0,58,-129],[x0,80,-130],[x0-4,120,-134],[x0+(X1?-6:4),165,-128]],.07,BK);const e=k.group(null,X(x0+(X1?-6:4)),Y(165),Z(-128)),f=k.face(e,'top');f.add(k.cyl(.17,.55,B2));put(f,k.cyl(.2,.35,CH),0,0,.5);put(f,k.cyl(.15,.02,BK),0,0,.85);for(const o of [g,c,e])k.part(id,o,{zoom:7});t(n,x+(X1?6:-1),1742,.07)}}
/* rear panel with the touch switches, page 1-2 */
{const F=face('rear',401.6,47,0),q=.186,l=(o,x,y,z=.02)=>put(F,o,(x-772)*q/30,-(y-388)*q/30,z),t=(s,x,y,h=.1,o={})=>l(k.text(s,{h,color:'#101214',...o}),x,y,.024);
 put(F,k.rbox(8.28,1.8,.02,.04,AL),0,0,0);const gb=(x0,x1,n)=>{l(k.frame((x1-x0)*q/30,287*q/30,.006,.012,.01,'#101214'),(x0+x1)/2,388);t(n,n=='SIGN'?1284:x0+4+n.length*9.4,257,.11)};gb(204,411,'FILTER');gb(485,585,'MSC.');gb(745,1167,'VIEWFINDER');gb(1232,1332,'SIGN');
 SXK.forEach(([id,x,y,n])=>{const g=new T.Group;g.add(k.rbox(.45,.45,.045,.05,'#d5dadb'));put(g,k.cyl(.02,.01,'#7a1f1a',{seg:14}),-.155,.17,.045);const a=n=='\u25b3'||n=='\u25bd';if(a){const s=new T.Shape;s.moveTo(-.06,-.08);s.lineTo(.06,-.08);s.lineTo(0,.09);s.closePath();const m=k.ext(s,.006,'#101214',.001);if(n=='\u25bd')m.rotation.z=Math.PI;put(g,m,0,0,.045)}else put(g,k.text(n,{h:.085,color:'#101214'}),0,-.03,.05);k.part(id,l(g,x,y,.02),{press:1,zoom:5})});
 SXL.forEach(([id,y,c,n])=>k.part(id,l((()=>{const g=new T.Group;g.add(k.ring(.065,.045,.03,D));g.add(k.cyl(.045,.035,c));return g})(),613,y,.02),{zoom:5}));t('Camera on',678,284,.095);t('Remote',664,313,.095);t('Heater',660,342,.095);t('On air',657,387,.095);l(k.box(.01,.2,.005,'#101214'),626,387)}

/* ===== handles: tubes left and right, side view on page 1-7 ===== */
for(const s of [-1,1]){const z=s*162,H=k.group(null,0,0,0);
 const pts=[[20,335,z],[200,335,z],[380,335,z],[412,335,z],[446,322,z],[467,296,z],[472,262,z],[472,180,z],[472,105,z],[466,78,z],[446,56,z],[415,49,z],[395,49,z]];tube(pts,13/30,B2,H);if(s>0)k.part('h-grip',H,{zoom:26,at:[X(300),Y(335),Z(162)],n:[-.4,.25,1]});else k.part('h-grip',H,{zoom:26});
 box(22,43,322,344,s>0?120:-165,s>0?165:-120,B);box(393,401,0,s>0?62:46,s>0?120:-178,s>0?178:-120,B2);
 /* clamp of the viewfinder support around the tube */
 box(107,135,318,352,z-19,z+19,B);
 box(107,135,340,400,s>0?100:-152,s>0?152:-100,B)}
{const f=face('left',120,384,152);k.part('v-knob',put(f,star(.42,.4,B2),0,0,0),{turn:1,zoom:7})}
/* clamp for the scriptboard on the left tube, and its quick mounting pin, page 1-9 */
{const g=k.group(null,X(372),Y(335),Z(162));const a=box(357,388,320,350,142,182,'#3a3f42');const b=box(357,412,350,372,152,172,'#3a3f42');for(const o of [a,b])k.part('h-script',o,{zoom:8});put(face('top',404,372,162),k.cyl(.1,.02,BK),0,0,0);
 const p=face('top',404,372,162),q=new T.Group;q.add(k.rbox(.95,.62,.12,.2,CH));put(q,k.cyl(.33,.5,CH),0,0,.12);put(q,k.cyl(.27,.14,CH),0,0,.62);put(q,k.cyl(.33,.2,CH),0,0,.76);put(q,k.cyl(.18,.02,BK),0,0,.96);k.part('h-pin',put(p,q,0,0,0),{zoom:7})}
/* clamp low on the left tube, drawn on page 1-7 without a name */
{const g=box(450,488,121,153,140,184,'#3a3f42');const f=face('left',441,137,162+19);put(face('left',432,137,140),k.rbox(1.1,1.05,.9,.4,'#3a3f42'),0,0,0);put(face('left',432,137,167),k.ring(.24,.12,.06,CH),0,0,0);k.part('h-clamp',g,{zoom:8})}

/* ===== viewfinder support on top ===== */
{const V=k.group(null,0,0,0);const a=(...q)=>{const o=box(...q);V.add(o);return o};a(19,337,399,416,-60,60,AL,.04);for(const s of [-1,1]){a(19,26,387,400,s>0?62:-78,s>0?78:-62,B2);a(330,337,387,400,s>0?62:-78,s>0?78:-62,B2);a(19,337,398,404,s>0?56:-80,s>0?80:-56,AL,.03);V.add(rod([22,392,s*70],[334,392,s*70],.12,CH))
  a(24,300,416,420,s>0?38:-46,s>0?46:-38,CH,.01)}
 k.part('v-rails',V,{zoom:10});for(const s of [-1,1])box(68,78,386,400,s*70-8,s*70+8,B2);
 box(18,60,416,434,-24,24,B);
 {const f=face('rear',60,426,0),c=new T.Group;c.add(k.rbox(1.3,.4,.05,.03,CH));put(c,k.rbox(.95,.26,.12,.09,'#1d1f21'),0,0,.05);for(const r of [0,1])for(let i=0;i<8-r;i++)put(c,k.cyl(.02,.01,GO,{seg:8}),(i-(7-r)/2)*.1,r?-.05:.05,.17);for(const e of [-1,1])put(c,k.screw(.05),e*.57,0,.05);k.part('v-con',put(f,c,0,0,0),{zoom:6})}}

/* ===== parts that are not of the adapter itself ===== */
/* lever for the bayonet ring: goes on the front of the camera */
{const G=k.group(null,0,0,0);const f=k.face(G,'front',X(52),Y(188),0);const g=new T.Group;g.add(k.ring(60/30,53/30,.2,'#5c6366'));const l=k.rbox(4.6,.72,.16,.1,'#5c6366');l.position.set(Math.cos(.54)*4.15,Math.sin(.54)*4.15,.02);l.rotation.z=.54;g.add(l);f.add(g);k.part('c-lever',G,{zoom:11});k.extra('cam',G)}
{const G=k.group(null,X(70)-(0-150)/30,Y(85)-(0-121)/30,0),K=Object.create(k);K.scene=G;K.face=(p,...a)=>k.face(p||G,...a);K.group=(p,...a)=>k.group(p||G,...a);K.part=(i,o)=>o;K.extra=(i,o)=>{o.parent?.remove(o);return o};LDK100Body(K);k.part('c-cam',G,{zoom:26});k.extra('cam',G)}
/* 7-inch viewfinder, from the side view on page 1-7 and the photo on the cover */
{const G=k.group(null,0,0,0),z=78,a=(...q)=>{const o=box(...q);G.add(o);return o};a(78,293,427,533,-z,z,'#5f6669',.06);a(52,78,422,537,-z-2,z+2,B2,.05);for(const s of [-1,1])a(43,77,424,535,s>0?48:-z-4,s>0?z+4:-48,k.mat('#8f1f1c',{roughness:.3}),.1);a(293,313,427,533,-z,z,B,.04);a(70,330,416.5,424,-50,50,B2);
 for(const s of ['left','right']){const e=s=='left'?1:-1,f=k.face(G,s,X(187),Y(488),Z(e*z));f.add(k.cyl(.82,.14,B2));put(f,k.cyl(.7,.62,'#3a3f42'),0,0,.1)}
 {const f=k.face(G,'left',X(303),Y(478),Z(z));for(let i=0;i<5;i++)put(f,k.cyl(.14,.3,CH),0,(2-i)*17/30,0)}
 {const h=(x0,x1,y0,y1,x2,x3)=>{const s=new T.Shape;s.moveTo(X(x0),Y(y0));s.lineTo(X(x2),Y(y0));s.lineTo(X(x3),Y(y1));s.lineTo(X(x1),Y(y1));s.closePath();return s};for(const s of [-1,1])put(G,k.ext(h(313,313,429,533,370,403),.1,B2,.02),0,0,s>0?Z(z)-.1:-Z(z));const t=k.group(G,X(358),Y(532),0),o=k.rbox(5.1,.1,3.0,.03,B2);t.add(o);o.rotation.set(0,Math.PI/2,0);o.position.set(-1.5,0,0);const u=k.rbox(5.1,.1,1.9,.03,B2);u.rotation.set(0,Math.PI/2,0);u.position.set(-1.5,-3.4,0);t.add(u);
  const sc=k.face(G,'rear',X(314),Y(481),0);sc.add(k.rbox(4.7,3.3,.03,.05,D));put(sc,k.rbox(4.3,2.9,.02,.12,k.mat('#0d1512',{roughness:.2})),0,0,.03)}
 k.part('c-vf',G,{zoom:26,az:-.4,el:.2});k.extra('vf',G)}
/* large lens, simplified from the side view on page 1-7 */
{const G=k.group(null,0,0,0),a=(...q)=>{const o=box(...q);G.add(o);return o};a(-12,-2,70,330,-95,95,CH,.04);a(-92,-10,92,332,-100,100,B,.08);a(-460,-90,90,335,-110,110,'#2f3336',.12);a(-470,-458,86,339,-114,114,B2,.12);const f=k.face(G,'front',X(-470),Y(212),0);f.add(k.rbox(6.6,7.2,.02,.5,BK));put(f,k.cyl(2.9,.02,k.mat('#3b3f5a',{metalness:.6,roughness:.12})),0,0,.02);
 const l=k.face(G,'left',X(-240),Y(212),Z(110));put(l,k.rbox(6.2,1.0,.06,.2,B2),3.1/2-.2,2.9,0);put(l,k.rbox(1.1,1.0,.03,.05,'#8f1f1c'),-3.4,2.9,0);k.part('c-lens',G,{zoom:42,az:-.5,el:.2});k.extra('lens',G)}
k.put(k.face(null,'bottom'),k.text('Not confirmed: the guide has\nno drawing of this side',{h:.32,color:'#a8b0b2'}),0,0,6.72);
}
