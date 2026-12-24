/* 3D model of the JVC RM-HP250. Scale: 1 unit = 30 mm. Sizes from the outline drawing on page 33: 483 x 44 mm, 272 mm deep, feet 8 mm. */
const U=1/30;
function buildHp(k,id){
 const T=k.T,PI=Math.PI,M=(c,r=.5,e=.5,m=0)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:m});
 const body=M('#0d0e0f',.62,.35),pan=M('#121415',.6,.35),blk=M('#050606',.6,.3),dark=M('#1a1c1e',.55,.4),gr=M('#2a2d30',.55,.4),met=M('#b9bfc0',.32,1,.8),W='#dfe4e6';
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
 {const g=new T.Group;put(g,box(416.4,44,3,pan),0,22,-1.5);const c=document.createElement('canvas'),px=8.4;c.width=Math.round(416.4*px);c.height=44*px;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=16;const dr=()=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle='#1b1d1f';x.fillRect(0,0,c.width,c.height);x.setTransform(px,0,0,px,-33.3*px,0);hpPrint(x);t.needsUpdate=true};dr();document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(dr);
  put(g,k.mesh(new T.PlaneGeometry(416.4*U,44*U),k.mat('#b4b4b4',{map:t,roughness:.7,envMapIntensity:.2})),0,22,.03);on(g,0,0,0);P('front',g,{at:[70*U,42*U,0],n:[0,0,1],zoom:15})}

 /* ---------- rack brackets and handles ---------- */
 for(const s of [-1,1]){const g=new T.Group,hole=y=>{const p=new T.Path,r=3.55*U,a=1.55*U,x=s*(232.5-224.8)*U;p.absarc(x+a,y*U,r,-PI/2,PI/2,false);p.absarc(x-a,y*U,r,PI/2,PI*1.5,false);return p},pl=k.mesh(new T.ExtrudeGeometry(plate(33.4,44,[hole(6.1),hole(38.1)]),{depth:2.4*U,bevelEnabled:false,curveSegments:16}),body);
  put(g,pl,s*224.8,0,-2.4);put(g,box(1.6,43.6,17,body),s*208.4,22,-10.9);for(const y of [34.8,8.8]){const q=screw(3);q.rotation.y=s*PI/2;put(g,q,s*209.1,y,-11.4)}for(const y of [37.4,6.4])put(g,box(.3,1,3,blk),s*209.2,y,-18);
  on(g,0,0,0);P('bracket',g,{at:[s*232.5*U,22*U,0],n:[s*.4,0,1],zoom:7});
  const h=new T.Group,pts=[],R=8,z1=20.4;for(let i=0;i<=4;i++)pts.push([39.6,z1*0+(z1-R)*i/4]);for(let i=1;i<=8;i++){const a=i/8*PI/2;pts.push([39.6-R+R*Math.cos(a),z1-R+R*Math.sin(a)])}for(let i=1;i<=6;i++)pts.push([39.6-R-(39.6-4.4-2*R)*i/6,z1]);for(let i=1;i<=8;i++){const a=i/8*PI/2;pts.push([4.4+R-R*Math.sin(a),z1-R+R*Math.cos(a)])}for(let i=1;i<=4;i++)pts.push([4.4,(z1-R)*(1-i/4)]);
  h.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([y,z])=>new T.Vector3(0,y*U,z*U))),90,2.55*U,20,false),M('#141617',.35,.7)));for(const y of [39.6,4.4])put(h,cyl(4.2,1.6,dark,{top:3.8}),0,y,0);on(h,s*222.5,0,0);P('handles',h,{at:[0,22*U,23*U],n:[0,0,1],zoom:6})}

 /* ---------- buttons, tally, lamps ---------- */
 const key=(w,m)=>{const g=new T.Group,f=frame(w+.7,w+.7,.6,.55,.5,blk);f.traverse(q=>q.userData.fix=1);g.add(f);const c=rbox(w-.6,w-.6,2.6,.5,m,.45);g.add(c);return [g,c]};
 const bid={call:'call',fas:'fas',bars:'bars',f1:'fkeys',f2:'fkeys',f3:'fkeys',f4:'fkeys',menu:'menu',paint:'paint',awb:'awb',iris:'irisbtn'};
 for(const n in HP.btn){const [x,y]=HP.btn[n],[g,c]=key(7.8,glow('#9aa5b0'));on(g,x,y,0);P(bid[n],g,{press:1,zoom:5});lits.push(s=>lit(s,n)?shine(c,'#ffffff','#ffffff',.75):shine(c,'#98a3af','#000000',0))}
 {const [x,y,w]=HP.tally,[g,c]=key(w,glow('#9aa5b0'));on(g,x,y,0);P('tally',g,{zoom:5});lits.push(s=>!s.pw||!s.tally?shine(c,'#aab3bb','#000000',0):shine(c,s.tally==1?'#ff2436':'#2fdd55',s.tally==1?'#ff1028':'#18c040',.7))}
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

 /* ---------- rear ---------- */
 const S=8.45,R1=(x,y)=>[(x-1771.5)/S,(415-y)/S],R2=(x,y)=>[(x-18.5)/S,(952-y)/S];
 const ink=(s,[x,y],h=2)=>{const t=k.text(s,{h:h*1.35*U,color:W});bk(t,x,y,.12)},wl=M(W,.7,.2),seg=(a,b,z=.05)=>{const w=Math.abs(a[0]-b[0]),h=Math.abs(a[1]-b[1]);bk(box(w+.35,h+.35,.06,wl),(a[0]+b[0])/2,(a[1]+b[1])/2,z)};
 const br=(q,l,r,yt,yb,xa,xb)=>{seg(q(l,yb),q(l,yt));seg(q(r,yb),q(r,yt));seg(q(l,yt),q(xa,yt));seg(q(xb,yt),q(r,yt))};
 {const g=new T.Group;put(g,box(398.4,34.6,.6,M('#101213',.65,.3)),0,18.3,-.25);const top=box(415,8.2,1,body);put(g,top,0,39.4,0);for(const s of [-1,1])put(g,box(8.2,43,1,body),s*203.4,22,0);bk(g,0,0,-.55);P('rear',g,{at:[60*U,4*U,1*U],n:[0,0,1],zoom:15});
  for(const p of [R1(129,148),R1(129,309),R1(424,297),R1(1085,212),R1(1273,216),R1(1587,216),R2(25,629),R2(25,914),R2(143,755),R2(445,755),R2(1661,688),R2(1661,847)]){const s=screw(p[0]&&[1273,1587].some(v=>Math.abs(R1(v,0)[0]-p[0])<.1)||[143,445].some(v=>Math.abs(R2(v,0)[0]-p[0])<.1)?2.2:2.8);bk(s,p[0],p[1],p[1]>36?.5:0)}}
 /* mains inlet */
 {const [x,y]=R1(286,230),g=new T.Group,oct=(w,h,c)=>k.shape([[-w/2+c,h/2],[w/2-2,h/2],[w/2,h/2-2],[w/2,-h/2+2],[w/2-2,-h/2],[-w/2+c,-h/2],[-w/2,-h/2+c],[-w/2,h/2-c]].map(p=>p.map(v=>v*U)));bk(g,x,y,0);const o=oct(24,36,6),i=oct(16,24.1,5);o.holes.push(new T.Path(i.getPoints()));g.add(k.ext(o,3*U,blk,.4*U));put(g,k.mesh(new T.ShapeGeometry(i),k.mat('#030404',{roughness:.9})),0,0,.3);
  for(const [a,b] of [[303,171],[269,230],[303,289]])put(g,box(4,2,2.4,met),(a-286)/S,(230-b)/S,1.3);P('acin',g,{zoom:5});
  const l=R1(562,373),de=id=='de';bk(frame(38,5,.08,.3,.6,wl),l[0],l[1],0);ink(de?'AC ~ IN   230V~ 50Hz':'AC ~ IN   AC120V 60Hz',l,1.9)}
 /* terminals */
 {const x0=R1(755,254),g=new T.Group;bk(g,x0[0],x0[1],0);g.add(rbox(67.6,13.4,2,.8,M('#090a0b',.6,.3),.2));P('tallyterm',g,{at:[-17*U,0,2*U]});
  [521,615,708,801,894,988].forEach((px,i)=>{const [x]=R1(px,0),q=new T.Group;put(q,rbox(8,6.3,5,.4,gr,.2),0,-1.9,1.6);put(q,box(10,1,4.6,dark),0,1.9,3.9);put(q,rbox(8.2,4.4,7,1.2,M('#3a3e41',.5,.4),.4),0,3.6,1.6);put(q,cyl(1.6,.1,'#000000'),0,-2.2,6.6);bk(q,x,x0[1],0);P(i<3?'tallyterm':'icomterm',q,{zoom:5,at:[0,0,7*U]});ink(['PGM','PVW','C','H','C','G'][i],R1(px,181),1.9)});
  br(R1,521,708,147,164,567,663);ink('TALLY',R1(616,147),2.2);br(R1,801,988,147,164,814,975);ink('INTERCOM',R1(895,147),2.2);
  if(id!='de'){seg(R1(801,320),R1(801,356));seg(R1(988,320),R1(988,356));seg(R1(801,356),R1(1004,356));ink('RTS',R1(1031,356),2)}}
 /* BNC connectors */
 const gold=k.mat('#d9b45a',{metalness:.85,roughness:.3}),bnc=(r)=>{const g=new T.Group;g.add(cyl(r,.7,met));put(g,cyl(4.75,10.3,met),0,0,.7);for(const s of [-1,1])put(g,box(1.4,2,1.6,met),s*5.2,0,6.5);put(g,cyl(4.1,.1,blk),0,0,11);put(g,ring(2.6,1.7,.5,M('#e8eaea',.6,.3)),0,0,10.9);put(g,cyl(.8,.6,gold),0,0,10.9);return g};
 const bn=(i,q,x,y,r=7.2)=>{const g=bnc(r);bk(g,...q(x,y),0);P(i,g,{zoom:5,at:[0,0,11*U]})};
 for(const x of [1197,1350])bn('aux',R1,x,259);for(const x of [1511,1664])bn('genlock',R1,x,259);seg(R1(1259,259),R1(1289,259),.15);seg(R1(1573,259),R1(1602,259),.15);ink('AUX VIDEO INPUT',R1(1273,166),2.3);ink('GENLOCK INPUT',R1(1588,166),2.3);
 for(const x of [68,219,370])bn('component',R2,x,797);bn('composite',R2,521,797);br(R2,68,521,676,697,181,420);ink('VIDEO OUTPUT',R2(299,678),2.3);ink('Y/G',R2(69,717),2);ink('PB/B',R2(219,717),2);ink('PR/R',R2(370,717),2);ink('COMPOSITE VIDEO',R2(379,890),1.9);seg(R2(498,890),R2(521,890));seg(R2(521,890),R2(521,860));
 {const c=R2(940,777),g=new T.Group;g.add(rbox(75.2,28.6,1,.8,M('#15181a',.6,.35),.2));bk(g,c[0],c[1],-.1);P('rear',g);for(const p of [R2(1228,685),R2(651,869)])bk(screw(2.8),...p,.9);for(const p of [R2(755,722),R2(889,722)])bk(screw(2.2),...p,.9);const z=.85,tx=(s,p,h)=>{const t=k.text(s,{h:h*1.35*U,color:W});bk(t,p[0],p[1],1)};
  if(id=='de'){tx('INPUT',R2(689,675),2.3);tx('OUTPUT',R2(892,675),2.3);tx('HD/SD SDI',R2(823,838),2.3)}else{tx('HD/SD SDI',R2(823,844),2.3);tx('OUTPUT',R2(823,873),2.3)}tx('REMOTE',R2(1133,850),2.3);const sg=(a,b)=>seg(a,b,.95);if(id=='de'){sg(R2(689,690),R2(689,704));sg(R2(823,680),R2(823,704));sg(R2(957,680),R2(957,704));sg(R2(689,812),R2(689,843));sg(R2(957,812),R2(957,843));sg(R2(689,843),R2(745,843));sg(R2(900,843),R2(957,843));}else{sg(R2(689,819),R2(689,844));sg(R2(957,819),R2(957,844));sg(R2(689,844),R2(717,844));sg(R2(928,844),R2(957,844))}
  for(const [x,i] of [[689,id=='de'?'sdiin':'sdiout'],[823,'sdiout'],[957,'sdiout']]){const q=bnc(5.8);const s=k.mesh(new T.CylinderGeometry(6*U,6*U,.9*U,6),met);s.rotation.x=PI/2;put(q,s,0,0,.5);bk(q,...R2(x,756),.9);P(i,q,{zoom:5,at:[0,0,11*U]})}
  const r=new T.Group;r.add(ring(8.1,5.5,3.4,M('#23272a',.4,.6)));r.add(cyl(5.5,.4,'#030404'));bk(r,...R2(1133,756),.9);P('remote',r,{zoom:5})}
 /* 26-pin camera connector */
 {const c=R2(1435,756),g=new T.Group;bk(g,c[0],c[1],0);put(g,box(39.7,5,1,M('#101213',.65,.3)),0,14.5,0);for(const [x,y] of [[1326,647],[1544,647],[1326,865],[1544,865]])put(g,screw(2.8),(x-1435)/S,(756-y)/S,0);
  put(g,ring(12.8,10.4,10.3,met),0,0,.7);put(g,cyl(10.4,3,blk),0,0,.7);for(const a of [90,210,330]){const t=a*PI/180,b=box(2.4,1.6,2.2,met);b.rotation.z=t-PI/2;put(g,b,13.2*Math.cos(t),13.2*Math.sin(t),8)}
  for(const [x,y] of [[1386,716],[1407,722],[1431,731],[1388,739],[1411,747],[1454,739],[1478,748],[1372,755],[1435,756],[1498,757],[1392,763],[1416,772],[1458,764],[1483,772],[1373,778],[1440,780],[1397,788],[1463,789],[1421,797],[1484,795],[1402,810],[1444,805],[1468,812],[1426,818]])put(g,cyl(.55,3.4,gold),(x-1435)/S,(756-y)/S,3.6);for(const [x,y] of [[1429,700],[1476,717]])put(g,cyl(1,3.4,gold),(x-1435)/S,(756-y)/S,3.6);
  P('camcable',g,{zoom:6,at:[0,0,11*U]});ink('CAMERA CABLE',R2(1436,917),2.3)}

 k.screens.push(q=>q&&q.hp&&lits.forEach(f=>f(q.hp)));{const s=hpStart();lits.forEach(f=>f(s))}
}
