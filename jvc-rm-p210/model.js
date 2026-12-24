/* 3D model of the JVC RM-P210. Scale: 1 unit = 30 mm. Sizes from the outline drawing on page 31: 483 x 44 mm, 272 mm deep, feet 8 mm. */
const U=1/30;
function buildHp(k,id){
 const T=k.T,PI=Math.PI,M=(c,r=.5,e=.5,m=0)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:m});
 const sil=M('#8d8e90',.45,.55,.15),body=M('#0b0c0d',.88,.14),pan=M('#8d8e90',.5,.5),blk=M('#050606',.6,.3),dark=M('#1a1c1e',.55,.4),gr=M('#2a2d30',.55,.4),met=M('#b9bfc0',.32,1,.8),W='#dfe4e6';
 const root=k.group(null,0,0,136*U),put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),frame=(w,h,d,t,r,m)=>k.frame(w*U,h*U,d*U,t*U,r*U,m);
 const F=new T.Group;root.add(F);F.position.y=-22*U;const on=(o,x,y,z=0)=>put(F,o,x,y,z);          /* front: x, y as in panel.js */
 const B=new T.Group;root.add(B);B.position.set(0,-22*U,-272*U);B.rotation.y=PI;const bk=(o,x,y,z=0)=>put(B,o,x,y,z);
 const screw=(r=2.4,m=met)=>{const g=new T.Group;g.add(cyl(r,1,m,{top:r*.75}));for(const a of [0,PI/2]){const b=box(r*1.15,r*.3,.1,blk);b.rotation.z=a;put(g,b,0,0,1)}return g};
 const lits=[],glow=c=>k.mat(c,{roughness:.45,envMapIntensity:.4,emissive:'#000000'}),shine=(o,c,e,f)=>o.traverse(q=>{if(q.isMesh&&!q.userData.fix){q.material.color.set(c).convertSRGBToLinear();q.material.emissive.set(e).convertSRGBToLinear();q.material.emissiveIntensity=f}});
 const plate=(w,h,holes)=>{const s=new T.Shape([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]].map(([a,b])=>new T.Vector2(a*U,b*U)));for(const f of holes)s.holes.push(f);return s};

 /* ---------- case ---------- */
 {const g=new T.Group;put(g,box(415,43,268,body),0,22,-137.5);on(g,0,0,0);P('case',g,{at:[-120*U,43.6*U,-130*U],n:[0,1,0],zoom:16});
  for(const s of [-1,1])for(const z of [-55,-246]){const q=new T.Group;q.add(cyl(6.6,.4,dark));q.add(put(new T.Group,screw(4),0,0,.3));q.rotation.y=s*PI/2;const h=new T.Group;put(h,q,s*207.5,16.8,z);on(h,0,0,0);P('case',h)}}
 for(const x of [-184.5,184.5])for(const z of [-31,-240]){const g=new T.Group,q=new T.Group;q.add(cyl(10,7.2,M('#131516',.8,.2),{top:9.4}));put(q,cyl(8.8,.9,blk),0,0,7.1);put(q,screw(2.2),0,0,7.4);q.rotation.x=PI/2;g.add(q);on(g,x,.6,z);P('feet',g,{at:[0,-5*U,9*U],n:[0,-.4,1],zoom:6})}

 /* ---------- front plate with print ---------- */
 {const g=new T.Group;put(g,box(416.4,44,3,pan),0,22,-1.5);const c=document.createElement('canvas'),px=8.4;c.width=Math.round(416.4*px);c.height=44*px;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=16;const dr=()=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle='#a3a4a5';x.fillRect(0,0,c.width,c.height);x.setTransform(px,0,0,px,-33.3*px,0);hpPrint(x);t.needsUpdate=true};dr();document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(dr);
  put(g,k.mesh(new T.PlaneGeometry(416.4*U,44*U),k.mat('#cfcfd0',{map:t,roughness:.6,envMapIntensity:.3})),0,22,.03);on(g,0,0,0);P('front',g,{at:[70*U,42*U,0],n:[0,0,1],zoom:15})}

 /* ---------- rack brackets and handles ---------- */
 for(const s of [-1,1]){const g=new T.Group,hole=y=>{const p=new T.Path,r=3.55*U,a=1.55*U,x=s*(232.5-224.8)*U;p.absarc(x+a,y*U,r,-PI/2,PI/2,false);p.absarc(x-a,y*U,r,PI/2,PI*1.5,false);return p},pl=k.mesh(new T.ExtrudeGeometry(plate(33.4,44,[hole(6.1),hole(38.1)]),{depth:2.4*U,bevelEnabled:false,curveSegments:16}),sil);
  put(g,pl,s*224.8,0,-2.4);put(g,box(1.6,43.6,17,sil),s*208.4,22,-10.9);for(const y of [34.8,8.8]){const q=screw(3);q.rotation.y=s*PI/2;put(g,q,s*209.1,y,-11.4)}for(const y of [37.4,6.4])put(g,box(.3,1,3,blk),s*209.2,y,-18);
  on(g,0,0,0);P('bracket',g,{at:[s*232.5*U,22*U,0],n:[s*.4,0,1],zoom:7});
  const h=new T.Group,pts=[],R=8,z1=20.4;for(let i=0;i<=4;i++)pts.push([39.6,z1*0+(z1-R)*i/4]);for(let i=1;i<=8;i++){const a=i/8*PI/2;pts.push([39.6-R+R*Math.cos(a),z1-R+R*Math.sin(a)])}for(let i=1;i<=6;i++)pts.push([39.6-R-(39.6-4.4-2*R)*i/6,z1]);for(let i=1;i<=8;i++){const a=i/8*PI/2;pts.push([4.4+R-R*Math.sin(a),z1-R+R*Math.cos(a)])}for(let i=1;i<=4;i++)pts.push([4.4,(z1-R)*(1-i/4)]);
  h.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([y,z])=>new T.Vector3(0,y*U,z*U))),90,2.55*U,20,false),met));for(const y of [39.6,4.4])put(h,cyl(4.2,1.6,sil,{top:3.8}),0,y,0);on(h,s*222.5,0,0);P('handles',h,{at:[0,22*U,23*U],n:[0,0,1],zoom:6})}

 /* ---------- buttons, tally, lamps ---------- */
 const key=(w,m)=>{const g=new T.Group,f=frame(w+.7,w+.7,.6,.55,.5,blk);f.traverse(q=>q.userData.fix=1);g.add(f);const c=rbox(w-.6,w-.6,2.6,.5,m,.45);g.add(c);return [g,c]};
 const bid={call:'call',fas:'fas',bars:'bars',f1:'fkeys',f2:'fkeys',f3:'fkeys',f4:'fkeys',menu:'menu',paint:'paint',awb:'awb',iris:'irisbtn'};
 for(const n in HP.btn){const [x,y]=HP.btn[n],[g,c]=key(7.8,glow('#9aa5b0'));on(g,x,y,0);P(bid[n],g,{press:1,zoom:5});lits.push(s=>lit(s,n)?(n=='call'?shine(c,'#ff7a88','#ff2038',.6):shine(c,'#d8f2ff','#58c8ff',.55)):shine(c,'#dfe2e2','#000000',0))}
 {const [x,y,w]=HP.tally,[g,c]=key(w,glow('#9aa5b0'));on(g,x,y,0);P('tally',g,{zoom:5});lits.push(s=>!s.pw||!s.tally?shine(c,'#ececea','#000000',0):shine(c,s.tally!=2?'#ff2436':'#2fdd55',s.tally!=2?'#ff1028':'#18c040',.7))}
 for(const n in HP.lamp){const [x,y]=HP.lamp[n],g=new T.Group;g.add(ring(2.8,1.8,.7,blk));const c=k.mesh(new T.SphereGeometry(1.8*U,20,14),glow('#26352a'));c.scale.z=.6;put(g,c,0,0,.3);on(g,x,y,0);P(n=='sh'?'shlamp':'gainlamp',g,{zoom:4.5});lits.push(s=>lit(s,n)?shine(c,'#6cff86','#22ff50',.9):shine(c,'#26352a','#000000',0))}

 /* ---------- knobs ---------- */
 const knob=(r,h,ptr)=>{const g=new T.Group,q=new T.Group;g.add(q);q.add(cyl(r,1.4,blk));put(q,cyl(r*.95,h-1.4,gr,{top:r*.86}),0,0,1.4);const n=r>8?28:18;for(let i=0;i<n;i++){const t=i/n*2*PI,a=new T.Group,b=box(r*.13,r*.12,h-3,gr);b.rotation.x=0;put(a,b,0,r*.93,h/2);a.rotation.z=t;q.add(a)}put(q,cyl(r*.74,.5,dark,{top:r*.7}),0,0,h);if(ptr)put(q,box(r>8?1:.8,r*.82,.14,M(W,.6,.3)),0,r*.45,h+.5);return [g,q]};
 const kid={icom:'icom',kR:'wknobs',kB:'wknobs',mblack:'mblack',kiris:'iris'};
 for(const n in HP.kn){const [x,y,r]=HP.kn[n],h=n=='kiris'?12.2:10,[g,q]=knob(r,h,1);on(g,x,y,0);P(kid[n],g,{turn:1,zoom:5,at:[0,0,(h+1)*U],n:[0,.1,1]});lits.push(s=>{q.rotation.z=-(s.rot[n]||0)*.5})}
 for(const n in HP.enc){const [x,y,r]=HP.enc[n],[g,q]=knob(r,10,0);on(g,x,y,0);P(n,g,{turn:1,zoom:5,at:[0,0,11*U],n:[0,.1,1]});lits.push(s=>{q.rotation.z=-(s.rot[n]||0)*.35})}
 /* slide switches */
 for(const n in HP.sw){const [x,y]=HP.sw[n],g=new T.Group;g.add(frame(5.4,6.5,.5,.4,.3,dark));put(g,box(4.6,5.7,.1,blk),0,0,.06);const q=new T.Group;q.add(cyl(1.15,3.6,M('#e2e6e8',.5,.4),{top:1}));g.add(q);on(g,x,y,0);P(n,g,{zoom:4.5});lits.push(s=>{q.position.y=(n=='step'?s.gs-1:1-s.wb)*1.7*U})}
 /* power switch */
 {const [x,y,w,h]=HP.pw,[,,a,b]=HP.rock,g=new T.Group;g.add(frame(w,h,1.2,1.3,.6,blk));put(g,box(w-1.6,h-1.6,.2,blk),0,0,.2);const q=new T.Group;for(const s of [-1,1]){const e=rbox(a,b/2,3,.4,gr,.2);e.rotation.x=-s*.12;put(q,e,0,s*b/4,.3)}put(q,ring(1.7,1.25,.15,M(W,.6,.3)),0,7,3.6);put(g,q,0,0,.5);on(g,x,y,0);P('power',g,{zoom:5});lits.push(s=>{q.rotation.x=s.pw?-.1:.1})}

 /* ---------- LCD ---------- */
 {const [x,y,w,h]=HP.lcd,g=new T.Group;on(g,x,y,0);g.add(frame(72.4,24.9,1.8,1.4,1.2,M('#0a0b0c',.4,.5)));put(g,box(70,22.4,.4,blk),0,0,.2);const c=document.createElement('canvas');c.width=1310;c.height=440;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const dr=()=>{const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.fillStyle='#0b0c0d';q.fillRect(0,0,1310,440);q.setTransform(20,0,0,20,-(241.5+x-32.75)*20,-(44-y-11)*20);hpFrame(q);t.needsUpdate=true};dr();document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(dr);
  put(g,k.mesh(new T.PlaneGeometry(65.5*U,22*U),k.mat('#c0c0c0',{map:t,roughness:.4,envMapIntensity:.3})),0,0,.5);put(g,frame(w+1.2,h+1.2,.5,.6,.8,blk),0,0,.5);put(g,k.screen(w*U,h*U,1000,(q,a,b,s)=>hpLcd(q,0,0,a,b,s.hp||hpStart())),0,0,.75);P('lcd',g,{zoom:6,at:[0,8*U,U],n:[0,0,1]})}
 /* ---------- headset connector ---------- */
 {const [x,y,w,h]=HP.xlr,g=new T.Group,s=M('#c3c9cb',.35,.9,.6);on(g,x,y,0);g.add(rbox(w,h,1.4,1.2,s,.3));put(g,ring(8.6,7.1,1.2,s),0,0,1.4);put(g,cyl(7.1,.3,blk),0,0,1.35);put(g,cyl(5.9,1,M('#17191b',.6,.3)),0,0,1.4);put(g,box(8.6,.7,.3,blk),0,3.3,2.35);
  for(const [a,b] of [[-3.8,0],[3.8,0],[-2.7,-2.8],[2.7,-2.8],[0,-3.9]]){put(g,ring(.95,.6,.2,met),a,b,2.4);put(g,cyl(.6,.08,'#000000'),a,b,2.42)}
  put(g,rbox(8.6,4.8,3.4,.8,dark,.4),0,15.1,.4);put(g,rbox(4.8,5,2.4,.4,dark,.2),0,10.6,.8);for(const [a,b] of [[-7.9,10],[7.9,-10]])put(g,screw(2.1),a,b,1.3);P('headset',g,{zoom:5,at:[0,0,3*U]})}

 /* ---------- rear, x and y read from the drawing on page 31 (4.523 px per mm) ---------- */
 const S=4.523,C=(x,y)=>[(x-978.5)/S,(231-y)/S];
 const ink=(s,x,y,h=2)=>{const t=k.text(s,{h:h*1.35*U,color:W});bk(t,...C(x,y),.12)},wl=M(W,.7,.2),seg=(a,b,z=.05)=>{const w=Math.abs(a[0]-b[0]),h=Math.abs(a[1]-b[1]);bk(box(w+.35,h+.35,.06,wl),(a[0]+b[0])/2,(a[1]+b[1])/2,z)},ln=(...p)=>{for(let i=2;i<p.length;i+=2)seg(C(p[i-2],p[i-1]),C(p[i],p[i+1]))};
 {const g=new T.Group;put(g,box(398.4,35.2,.6,M('#101213',.65,.3)),0,17.8,-.25);put(g,box(415,8.2,1,body),0,39.4,0);for(const s of [-1,1])put(g,box(8.4,42.4,1,body),s*203.3,22.2,0);bk(g,0,0,-.55);P('rear',g,{at:[60*U,4*U,1*U],n:[0,0,1],zoom:15});
  const c2=C(1740.5,59.5);bk(box(40,5.2,1,M('#101213',.65,.3)),c2[0],c2[1],0);
  for(const [x,y,x1] of [[98,89],[98,175],[1858,89],[1858,175],[378,167],[730,121],[848,110],[1028,110],[1208,110],[1452,110],[1605,115],[978,58],[978,211]])bk(screw(2.7),...C(x,y),y==58?.5:0);
  for(const [x,y] of [[848,174],[1028,174],[1136,106],[1524,106]]){const h=ring(1.2,.8,.12,wl);bk(h,...C(x,y),.05);bk(cyl(.8,.06,'#000000'),...C(x,y),.05)}}
 /* printed frames around the connector groups, open at the top for the words */
 for(const [a,b,l,r] of [[758,937,776,920],[938,1117,960,1096],[1119,1534,1268,1392],[1536,1631,1549,1615]]){ln(l,87,a,87,a,210,b,210,b,87,r,87)}
 ink('AUX VIDEO INPUT',848,89,2.1);ink('GENLOCK INPUT',1027,89,2.1);ink('VIDEO OUTPUT',1330,89,2.1);ink('Y/C OUT',1582,89,2);
 /* mains inlet */
 {const g=new T.Group;bk(g,...C(229.5,137),0);const V=p=>p.map(([a,b])=>new T.Vector2(a*U,b*U)),fl=(d)=>{const p=[];for(const [sx,sy] of [[1,1],[1,-1],[-1,-1],[-1,1]]){const q=[[10.1,13],[13,12.3],[14.8,11.4],[21.6,7.1],[24,5],[25.6,2.4],[26,0]].map(([a,b])=>[sx*a*d,sy*b*d]);p.push(...(sx*sy>0?q:q.reverse()))}return new T.Shape(V(p))};
  const f=fl(1);g.add(k.ext(f,1.6*U,blk,.3*U));const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2*U,y=-h/2*U,a=w*U,b=h*U,q=r*U;s.moveTo(x+q,y);s.lineTo(x+a-q,y);s.quadraticCurveTo(x+a,y,x+a,y+q);s.lineTo(x+a,y+b-q);s.quadraticCurveTo(x+a,y+b,x+a-q,y+b);s.lineTo(x+q,y+b);s.quadraticCurveTo(x,y+b,x,y+b-q);s.lineTo(x,y+q);s.quadraticCurveTo(x,y,x+q,y);return s};
  const o=rr(30,22.4,4.6),i=new T.Shape(V([[-12,-7],[-10.8,-8.2],[10.8,-8.2],[12,-7],[12,3.4],[7,8.2],[-7,8.2],[-12,3.4]]));o.holes.push(new T.Path(i.getPoints()));const b=k.ext(o,4.6*U,blk,.3*U);put(g,b,0,0,.4);put(g,k.mesh(new T.ShapeGeometry(i),k.mat('#030404',{roughness:.9})),0,0,2.1);
  for(const [x,y] of [[0,2],[-7,-2],[7,-2]])put(g,box(2,4,2.6,met),x,y,3.2);for(const x of [-20,20])put(g,screw(2.7),x,0,1.9);P('acin',g,{zoom:5,at:[0,0,5*U]})}
 /* terminals */
 {const x0=C(554,144),g=new T.Group;bk(g,x0[0],x0[1],0);g.add(rbox(66.8,13.3,2,.8,M('#090a0b',.6,.3),.2));P('tallyterm',g,{at:[-17*U,0,2*U]});
  [430,480,529,579,628,678].forEach((px,i)=>{const [x]=C(px,0),q=new T.Group;put(q,rbox(8,6.3,5,.4,gr,.2),0,-1.9,1.6);put(q,box(10,1,4.6,dark),0,1.9,3.9);put(q,rbox(8.2,4.4,7.4,1.2,M('#3a3e41',.5,.4),.4),0,3.6,3.3);put(q,cyl(1.6,.1,'#000000'),0,-2.2,6.6);bk(q,x,x0[1],0);P(i<3?'tallyterm':'icomterm',q,{zoom:5,at:[0,0,7*U]});ink(['PGM','PVW','C','H','C','G'][i],px,104.5,1.9)});
  ln(431,96,431,89,455,89);ln(505,89,528,89,528,96);ink('TALLY',480,89,2.2);ln(581,96,581,89,587,89);ln(672,89,678,89,678,96);ink('INTERCOM',629.5,89,1.95);ln(580,183,580,208,687,208);ln(677,183,677,208);ink('RTS',704,208,1.8)}
 /* BNC connectors */
 const gold=k.mat('#d9b45a',{metalness:.85,roughness:.3}),bnc=(r)=>{const g=new T.Group;g.add(cyl(r,.7,met));put(g,cyl(4.75,10.3,met),0,0,.7);for(const s of [-1,1])put(g,box(1.4,2,1.6,met),s*5.2,0,6.5);put(g,cyl(4.1,.1,blk),0,0,11);put(g,ring(2.6,1.7,.5,M('#e8eaea',.6,.3)),0,0,10.9);put(g,cyl(.8,.6,gold),0,0,10.9);return g};
 const bn=(i,x)=>{const g=bnc(7.3);bk(g,...C(x,146),0);P(i,g,{zoom:5,at:[0,0,11*U]})};
 for(const x of [807,888])bn('aux',x);for(const x of [987,1069])bn('genlock',x);ln(840,146,856,146);ln(1020,146,1036,146);for(const x of [1167,1249,1330])bn('component',x);for(const x of [1411,1492])bn('composite',x);
 ink('R/R-Y',1168,103.5,2);ink('G/Y',1249,103.5,2);ink('B/B-Y',1329,103.5,2);ink('COMPOSITE VIDEO',1334,200,1.8);ln(1398,201,1493,201,1493,187);ln(1411,201,1411,187);
 /* Y/C, 4 contacts */
 {const g=new T.Group;bk(g,...C(1573.5,146),0);g.add(ring(6.7,5.7,2.4,met));g.add(cyl(5.7,.5,'#050606'));for(const [x,y] of [[139,357],[211,357],[130,393],[220,393]])put(g,box(2.1,1.1,.3,M('#5c6266',.5,.4)),(x-174)/18.09,(386-y)/18.09,.55);P('yc',g,{zoom:4.5})}
 /* 26-pin camera connector */
 {const g=new T.Group;bk(g,...C(1736,131.5),0);for(const x of [-1,1])for(const y of [-1,1])put(g,screw(2.8),x*12.96,y*12.96,0);
  put(g,ring(14,12.9,10.4,met),0,0,.6);put(g,cyl(12.9,3,blk),0,0,.6);
  const pin=(x,y,r)=>put(g,cyl(r,3.4,gold),(x-824)/18.09,(328-y)/18.09,3.6);
  for(const [x,y] of [[718,243],[764,256],[815,275],[865,293],[916,312],[959,331],[722,291],[773,310],[824,328],[875,347],[926,365],[689,325],[732,345],[783,363],[834,381],[884,400],[930,413],[691,376],[741,398],[792,417],[843,435],[895,450],[753,444],[804,463]])pin(x,y,.6);for(const [x,y] of [[810,208],[912,245]])pin(x,y,1.1);
  P('camcable',g,{zoom:6,at:[0,0,11*U]});ink('CAMERA CABLE',1737,215,2.3)}

 k.screens.push(q=>q&&q.hp&&lits.forEach(f=>f(q.hp)));{const s=hpStart();lits.forEach(f=>f(s))}
}
