/* Clear-Com i-Series panels, 3D models. 1 unit = 20 mm. 482.6 x 45 x 210 mm (user guide page 68, datasheet page 2).
   Front measured on Clear-Com's square-on photo of the i-1430E (0.4195 mm for each pixel), rear on the photo of the i-1470E (0.3788 mm).
   The i-1200E and i-1400E are the same case with paper label modules, checked on Clear-Com's photos.
   I-1410E and E-1410E: arrangement from the figures on page 15 of the user guide; rear of the E-1410E from the drawing on page 55. */
function buildIS(k,id){
 const T=k.T,S=.05,m=v=>v*S,A=k.scene,EX=id=='e1410',PAD=/^i14[37]0$/.test(id),AUX=id=='i1470',PAPER=/^i1(110|200|400)$/.test(id),NM={i1210:2,i1200:2,i1110:1}[id]||4,H=43,D=210,FZ=D/2,TH=11;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.5),envMapIntensity:o.metalness>.5?.85:.22,roughness:.65,metalness:.05,side:T.DoubleSide,...o});
 const BLUE='#363f5e',RB='#28365e',blue=(o={})=>mat(BLUE,{roughness:.72,...o}),steel=(c='#d6d4cd')=>mat(c,{metalness:.88,roughness:.28}),blk=(o={})=>mat('#15171a',{envMapIntensity:.12,...o}),flat=c=>new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide}),INK='#eef1f6';
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(p,mt,n=40)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),n);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const ccw=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)<0?p.slice().reverse():p,shp=(p,hs=[])=>{const s=k.shape(ccw(p).map(q=>q.map(m)));hs.forEach(h=>{const a=new T.Path;ccw(h).slice().reverse().forEach((q,i)=>i?a.lineTo(m(q[0]),m(q[1])):a.moveTo(m(q[0]),m(q[1])));a.closePath();s.holes.push(a)});return s};
 const rr=(x,y,w,h,r)=>{const o=[];for(const [cx,cy,a] of [[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]])for(let i=0;i<=6;i++){const t=(a+i/6)*Math.PI/2;o.push([x+cx+r*Math.cos(t),y+cy+r*Math.sin(t)])}return o},circ=(x,y,r,n=40)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*6.28318),y+r*Math.sin(i/n*6.28318)]);
 const glow=(mt,c,off,p=.75)=>{mt.color.copy(lin(c||off)).multiplyScalar(c?.35:.5);mt.emissive.copy(lin(c||'#000000'));mt.emissiveIntensity=c?p:0};
 const ink=(g,p,z=.06,c=INK,hs)=>{const o=k.mesh(new T.ShapeGeometry(shp(p,hs)),flat(c));o.castShadow=false;o.userData.ink=1;return at(g,o,0,0,z)};
 const line=(g,x0,y0,x1,y1,w=.35,z=.06,c=INK)=>{const l=Math.hypot(x1-x0,y1-y0)||1,a=-(y1-y0)/l*w/2,b=(x1-x0)/l*w/2;return ink(g,[[x0+a,y0+b],[x1+a,y1+b],[x1-a,y1-b],[x0-a,y0-b]],z,c)};
 const txt=(g,t,x,y,h,o={})=>{const q=k.text(t,{h:m(h*1.27),color:INK,w:600,...o});{const w=q.geometry.parameters.width/S-1.2;if(o.mw&&w>o.mw)q.scale.x=o.mw/w}return at(g,q,x,y,o.z??.09)};
 const F=k.group(null,0,0,m(FZ)),B=k.group(null,0,0,-m(FZ));B.rotation.y=Math.PI;const P=(i,o,z=5,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x});
 const screw=(g,x,y,r=2.5,a=.4)=>{const o=new T.Group;o.add(turn([[r,0],[r*.95,.5],[r*.65,.95],[0,1.05]],steel('#e2dfd8'),26));for(const e of [a,a+1.571]){const c=k.box(m(r*1.1),m(r*.24),m(.1),flat('#27282a'));c.rotation.z=e;c.position.z=m(1.03);o.add(c)}return at(g,o,x,y)};

 /* ---- case: base with a lid that folds over the sides and the rear ---- */
 {const L=D-TH,W=436,z=-TH/2,top=k.group(null,0,0,0);const slab=(g,w,h,d,x,y,zz,mt=mat(RB,{roughness:.85}))=>at(g,k.box(m(w),m(h),m(d),mt),x,y,zz);
  slab(A,W,1.2,L,0,-H/2+.4,z);slab(A,W-3,H-3,1,0,0,FZ-TH);
  slab(top,W+1,1.2,L+1,0,H/2+.1,z-.5);for(const s of [-1,1])slab(top,1.2,7.4,L+1,s*(W/2-.1),H/2-3.1,z-.5);
  /* side plates with three rows of eight slots near the rear (left side: photo of the i-1430E; the right side is not pictured) */
  for(const s of [-1,1]){const hs=[];if(s<0)for(let r=0;r<3;r++)for(let c=0;c<8;c++)hs.push(rr(-L/2+12+c*6.6,9.3-r*8,2.2,5.4,1.05));const g=k.group(A,m(s*(W/2-1.6)),0,m(z));g.rotation.y=-Math.PI/2;g.scale.x=1;const o=k.ext(shp([[-L/2,-H/2],[L/2,-H/2],[L/2,H/2-3],[-L/2,H/2-3]],hs),m(1.2),mat(RB,{roughness:.85}),0);g.add(o);if(s<0){at(g,k.box(m(62),m(26),m(.2),flat('#0a0d16')),-L/2+36,1.3,-3)}}
  /* plain light label where the photos show a printed one */
  const l=k.box(m(62),m(.1),m(30),mat('#c3c7cc'));at(top,l,-20,H/2+.76,-FZ+18);k.part('cover',top,{n:[0,.9,.45],zoom:30})}

 /* ---- rack ears: cast, with a step around each slot ---- */
 for(const s of [-1,1]){const x0=s*218.6,x1=s*241.3,c=(x0+x1)/2,g=k.group(F,0,0,0),sl=[15.88,-15.88].map(y=>rr(s*231,y,11.8,6.9,3.4));
  g.add(at(g,k.ext(shp(rr(c,0,22.7,H,1.2),sl),m(3.4),blue(),m(.4)),0,0,-8.4));
  const y0=8.8,q=[[s*218.6,H/2],[s*221.4,H/2],[s*221.4,y0+2.2],[s*222.6,y0+.6],[s*224.6,y0],[s*241.3,y0],[s*241.3,-y0],[s*224.6,-y0],[s*222.6,-y0-.6],[s*221.4,-y0-2.2],[s*221.4,-H/2],[s*218.6,-H/2]];g.add(at(g,k.ext(shp(q),m(4.6),blue(),m(.5)),0,0,-5.4));k.part('rack',g,{n:[0,0,1],zoom:7})}

 /* ---- front modules: cast plates with a row of notches in the upper and lower edge ---- */
 const MX=[-127.45,-52.3,22.85,98],MW=74.4,plate=(x0,x1,n0,n1,holes=[])=>{/* outline with notches of 2.6 mm, 4.8 mm apart */const c=(x0+x1)/2,w=x1-x0,up=[],lo=[],h=H/2;const N=Math.floor((n1-n0)/4.82),st=(n0+n1)/2-(N-1)*2.41;for(let i=0;i<N;i++){const a=st+i*4.82-1.3;up.push([a,h],[a,h-2.4],[a+2.6,h-2.4],[a+2.6,h]);lo.push([a,-h],[a,-h+2.4],[a+2.6,-h+2.4],[a+2.6,-h])}
  const o=k.ext(shp([[x0,-h],...lo,[x1,-h],[x1,h],...up.reverse(),[x0,h]],holes),m(TH-.6),blue(),m(.35));at(F,o,0,0,-TH+.6);{const f=k.mesh(new T.ShapeGeometry(shp([[x0+.5,-h+2.9],[x1-.5,-h+2.9],[x1-.5,h-2.9],[x0+.5,h-2.9]],holes)),blue());f.castShadow=false;f.position.z=m(TH-.6+.03);o.add(f)}at(F,k.box(m(w-1),m(H-1),m(.4),flat('#10131c')),c,0,-TH+.5);return o};
 const MC=-191.9;
 /* microphone and headset module */
 {const J=[MC-13.4,-3.9],X=[MC+11.2,-1.1],o=plate(-218,-165.4,-203.6,-166.6,EX?[]:[circ(...J,7.4,48),circ(...X,11.5,60)]);
  if(!EX){P('speaker',o,12);
   const g=k.group(F,m(J[0]),m(J[1]),0);g.add(turn([[7.4,.1],[7,-.6],[6.2,-1],[6.2,-7]],blue({roughness:.6}),48));
   /* the photos show a rough black cap in this opening */
   g.add(turn([[6.1,-6],[5.95,-2.2],[5,-.9],[3,-.2],[0,0]],mat('#26282a',{roughness:1,envMapIntensity:.05}),44));P('panelmic',g,4.6);
   const q=k.group(F,m(X[0]),m(X[1]),0);q.add(turn([[11.5,-1],[11.5,.5],[11,1.2],[10.2,1.2],[9.6,.4],[9.4,-9]],steel('#e5e2da'),64));q.add(turn([[9.4,-1.2],[8.9,-.6],[8.5,-1.2],[8.4,-9]],blk(),56));at(q,k.cyl(m(8.9),m(.3),flat('#07080a')),0,0,-9);at(q,k.rbox(m(6),m(3.2),m(1.6),m(.4),blk({roughness:.4}),m(.2)),0,9.4,-.1);at(q,k.box(m(3.2),m(2),m(8),blk()),0,7.6,-8.6);
   for(const [x,y] of [[-4.6,1],[4.6,1],[-2.5,-3.9],[2.5,-3.9]])at(q,turn([[1.05,-9],[1.05,-3],[.6,-2],[0,-1.9]],steel('#efece4'),16),x,y);P('headset',q,5)}}
 /* key modules */
 const CR={R:'#ff2b22',r:'#a83a3c',G:'#5cf02a',g:'#4f8f2e',w:null},KX=i=>(i-1.5)*15.35;
 const key=(g,x,y,w,h,fn,label,o={})=>{const q=k.group(g,m(x),m(y),0);q.add(k.rbox(m(w+1),m(h+1),m(.12),m(2.9),flat('#0b0e16'),0));const b=k.ext(shp(rr(0,0,w,h,2.5)),m(2.1),mat('#d9dad8',{roughness:.45,envMapIntensity:.3}),m(.6));q.add(b);if(label)label(q);k.screens.push(s=>glow(b.material,CR[fn(s)]||null,'#d9dad8',/[RG]/.test(fn(s))?.8:.38));return q};
 for(let M=0;M<4;M++){const x=MX[M],on=M<NM;plate(x-MW/2,x+MW/2,x-MW/2+2,x+MW/2-2,on?[rr(x,-.6,65.4,14.2,.6)]:[]);if(!on)continue;const g=k.group(F,m(x),0,0);
  for(const u of [1,-1])for(let i=0;i<4;i++){const cx=KX(i),e=[cx-7.2,cx+7.2],y1=u*18.6,y0=u>0?7:-8.2,r=1,f=u;/* printed outline, open towards the display */line(g,e[0],y0,e[0],y1-f*r,.32);line(g,e[1],y0,e[1],y1-f*r,.32);line(g,e[0]+r,y1,e[1]-r,y1,.32);line(g,e[0],y1-f*r,e[0]+r,y1,.32);line(g,e[1],y1-f*r,e[1]-r,y1,.32);
   const n=(u>0?0:4)+i,sp=M==0&&i==0,q=key(g,cx,u*13.7,11.9,6.3,sp?(s=>u>0?s.clr:s.ans):(s=>s.pw===0?null:s.key?.[M]?.[n]),sp&&(q=>txt(q,u>0?'CLEAR':'ANSWR',0,0,2.3,{color:'#24262a',w:500,z:2.16,mw:9.6})));P(sp?(u>0?'clear':'answr'):'key',q,4.2,{press:1})}
  /* display: bezel and window with two lines of 24 characters */
  const d=k.group(g,0,m(-.6),0);
  if(!PAPER){d.add(k.frame(m(66.6),m(15.4),m(1.5),m(1.1),m(.8),blk({roughness:.35})));at(d,k.box(m(65.4),m(14.2),m(.2),blk()),0,0,-1.4);const w=at(d,k.screen(m(64.4),m(13.2),1030,(c,W,HH,s)=>isLCD(c,W,HH,s.pw===0?null:s.d?.[M])),0,0,-.6);P('disp',d,5)}
  else{/* holder for paper labels: two strips between metal grooves */at(d,k.box(m(65.4),m(14.2),m(.3),blk()),0,0,-1.6);for(const y of [7,-7])at(d,k.box(m(65.4),m(.8),m(2.2),blue()),0,y,-.7);const w=at(d,k.screen(m(62.4),m(12.8),1000,(c,W,HH,s)=>isPaper(c,W,HH,IS_PAP[M])),.4,0,-1.2);P('paper',d,5)}}
 /* function key module */
 {const x0=135.5,x1=218,C=176.8;plate(x0,x1,EX?x0+2:x0+4,EX?x1-2:x1-3);if(!EX){const g=k.group(F,m(C),0,0),X=[-31.3,-17.05,-2.75,11.4],Y=i=>13.6-9.05*i,TX=(q,t,x,h,o={})=>txt(q,t,x,0,h,{color:'#22252a',w:500,z:2.16,...o});
  ['GN MIC','HS MIC','SPKR ON','LISTEN'].forEach((t,i)=>{const n=['gn','hs','sp','li'][i];P(['gnmic','hsmic','spkr','listen'][i],key(g,X[0],Y(i),11.5,6.3,s=>s.pw===0?null:s[n],q=>TX(q,t,0,2.05,{mw:9.4})),4,{press:1})});
  if(PAD)[['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['*','RED'],['0','CLR'],['#','GRN']].forEach(([a,t],i)=>{const n=a=='*'?'star':a=='#'?'hash':a;P('k'+n,key(g,X[1+i%3],Y(Math.floor(i/3)),11.5,6.3,s=>s.pw===0?null:s.num?.[n],q=>{TX(q,a,-3.6,a=='*'?5:3.4,a=='*'?{}:{});if(a=='*')q.children[q.children.length-1].position.y=-m(1);if(t)TX(q,t,1.75,2,{mw:6})}),4,{press:1})});
  /* six lights in one bar */
  {const q=k.group(g,m(20.7),m(4.2),0);q.add(k.rbox(m(3.8),m(25.4),m(.1),m(1.8),flat('#0b0e16'),0));for(let i=0;i<6;i++){const y=-10.1+i*4.04,b=k.ext(shp(rr(0,0,3.1,3.8,i==0||i==5?1.1:.5)),m(1),mat('#7f8794',{roughness:.35}),m(.2));at(q,b,0,y,.05);k.screens.push(s=>glow(b.material,s.pw!==0&&i<(s.led??4)?'#6bff2e':null,'#7f8794'))}P('leds',q,4.4)}
  {const q=k.group(g,m(20.2),m(-12.6),0);q.add(turn([[1.75,.05],[1.65,.12],[1.5,.05],[1.4,-4]],blue(),26));at(q,k.cyl(m(1.5),m(.05),flat('#05060a')),0,0,.03);P('reset',q,3)}
  for(const [i,t,y,ty,a,f] of [['mainvol','MAIN',8.5,17.5,-.7,s=>s.main],['prog','VOL / PROG',-9.8,-.55,-.7,s=>s.prog]]){const q=k.group(g,m(31.2),m(y),0);txt(g,t,31.4,ty,1.95,{w:500,mw:14});for(let j=0;j<11;j++){const e=(232-j*28.4)*Math.PI/180;line(q,6.6*Math.cos(e),6.6*Math.sin(e),7.6*Math.cos(e),7.6*Math.sin(e),.3)}{const p=[];for(let j=0;j<=40;j++){const e=(232-j*7.1)*Math.PI/180;p.push([6.72*Math.cos(e),6.72*Math.sin(e)])}for(let j=40;j>=0;j--){const e=(232-j*7.1)*Math.PI/180;p.push([6.48*Math.cos(e),6.48*Math.sin(e)])}ink(q,p,.07)}
   q.add(k.cyl(m(5.5),m(.12),flat('#0b0e16')));const w=new T.Group;q.add(w);w.add(turn([[5.3,.3],[5.3,2.6],[4.9,3.2],[4.2,11.2],[3.8,11.8],[0,11.9]],mat('#22262e',{roughness:.35,envMapIntensity:.3}),48));const n=k.box(m(1.1),m(4.4),m(3.2),mat('#2c313b',{roughness:.35}));at(w,n,0,3,9);k.screens.push(s=>w.rotation.z=-(f(s)??0)*.5);P(i,q,4.6,i=='prog'?{turn:1,press:1}:{turn:1})}}
 }

 /* ---- rear ---- */
 const bx=(c,o=0)=>(o+c/3.571-597.85)*.3788,by=c=>(191-c)*.1061,W3=(s,x,y,h,o)=>txt(B,s,x,y,h,{z:.75,...o}),HL=(c,o)=>flat(c);
 {at(B,k.box(m(434),m(H-2),m(.8),mat(RB,{roughness:.8})),0,0,-.5);
  /* lid flap at the top with a lower part at each end */
  const h=H/2,p=[[-218.4,h],[218.4,h],[218.4,by(75)],[bx(1395,770),by(75)],[bx(1370,770),by(75)]],q=[[-218.4,h],[218.4,h],[218.4,by(80)],[bx(1310,770),by(80)],[bx(1258,770),by(38)],[bx(270),by(38)],[bx(215),by(80)],[-218.4,by(80)]];at(B,k.ext(shp(q),m(1.1),mat(RB,{roughness:.85}),m(.15)),0,0,-.2);
  for(const [a,b,o] of [[82,178,0],[1342,1438,770]])at(B,k.ext(shp(rr((bx(a,o)+bx(b,o))/2,(by(98)+by(378))/2,Math.abs(bx(b,o)-bx(a,o)),29.7,.5)),m(.9),mat(RB,{roughness:.85}),m(.15)),0,0,0);
  screw(B,bx(172),by(53));screw(B,bx(1342,770),by(50));
  /* module plates */
  const pl=(a,b)=>at(B,k.ext(shp(rr((a+b)/2,(by(42)+by(371))/2,b-a,34.9,.8)),m(.55),mat('#23325f',{roughness:.75}),m(.1)),0,0,0);pl(bx(705),bx(1358,390));pl(bx(1372,390),bx(1328,770));
  for(const [c,o,y] of [[740,0,83],[740,0,322],[322,390,81],[1320,390,81],[1320,390,320],[1408,390,81],[1408,390,320],[1020,770,80],[1282,770,320]]){const g=k.group(B,0,0,m(.5));screw(g,bx(c,o),by(y))}}
 const R=(i,o,c,y,z=5,off=0)=>{const g=k.group(B,m(bx(c,off)),m(by(y)),m(.5));g.add(o);P(i,g,z);return g};
 /* mains inlet */
 {const g=new T.Group,ch=[[-13.4,10.4],[13.4,10.4],[13.4,-9.4],[11.2,-11],[-11.2,-11],[-13.4,-9.4]],oct=[[-8.6,7.6],[8.6,7.6],[11.6,4.4],[11.6,-8.4],[-11.6,-8.4],[-11.6,4.4]];
  const wing=[];for(let i=0;i<=12;i++){const a=(-62+i*124/12)*Math.PI/180;wing.push([20+3.9*Math.cos(a),4*Math.sin(a)])}wing.push([12,10.6],[-12,10.6]);for(let i=0;i<=12;i++){const a=(118+i*124/12)*Math.PI/180;wing.push([-20+3.9*Math.cos(a),4*Math.sin(a)])}wing.push([-12,-10.8],[12,-10.8]);
  g.add(k.ext(shp(wing,[oct]),m(2.6),blk({roughness:.5}),m(.4)));at(g,k.ext(shp(ch,[oct]),m(1.6),blk({roughness:.5}),m(.4)),0,0,2);at(g,k.box(m(23.4),m(16.4),m(.2),flat('#060708')),0,-.4,.1);for(const [x,y] of [[-6,-1.4],[0,2.4],[6,-1.4]])at(g,k.box(m(1.4),m(4),m(3),steel()),x,y,.2);for(const s of [-1,1])at(g,screw(new T.Group,0,0,2.5),s*20,0,2.6);
  R('ac',g,427,232,5.5);W3('~100-250VAC 50-60Hz\n52VA',bx(427),by(90),1.75)}
 W3('COMMERCIAL\nAUDIO\nEQUIPMENT',bx(828),by(112),1.45);W3('CE',bx(824),by(279),3.6,{w:500});
 const sub=(n1,male)=>{const n=n1*2-1,w=n1*2.76+3.2,g=new T.Group,o=(d,h)=>[[-w/2-d,h],[w/2+d,h],[w/2+d-1.6,-h],[-w/2-d+1.6,-h]],sm=p=>{const q=[];p.forEach((c,i)=>{const a=p[(i+3)%4],e=p[(i+1)%4],u=v=>{const l=Math.hypot(v[0]-c[0],v[1]-c[1]);return[c[0]+(v[0]-c[0])/l*1.8,c[1]+(v[1]-c[1])/l*1.8]},s=u(a),t=u(e);for(let j=0;j<=5;j++){const f=j/5,v=1-f;q.push([v*v*s[0]+2*v*f*c[0]+f*f*t[0],v*v*s[1]+2*v*f*c[1]+f*f*t[1]])}});return q};
  g.add(k.ext(shp(sm(o(1.6,5.9))),m(1),steel(),m(.3)));at(g,k.ext(shp(sm(o(.1,4.5)),[sm(o(-.7,3.8))]),m(5),steel(),m(.3)),0,0,.6);at(g,k.ext(shp(sm(o(-.6,3.85))),m(male?.8:4.6),blk(),0),0,0,.6);
  for(let i=0;i<n;i++){const r=i<n1?0:1,x=(r?i-n1-(n1-2)/2:i-(n1-1)/2)*2.76;at(g,male?turn([[.5,0],[.5,3.4],[0,4]],steel('#e6c25a'),12):k.cyl(m(.62),m(.05),flat('#000000')),x,r?-1.42:1.42,male?1.4:5.22)}
  const j=n1==13?23.5:16.7;for(const s of [-1,1]){at(g,k.cyl(m(2.9),m(4.8),steel(),{seg:6}),s*j,0,.3);at(g,k.cyl(m(1.4),m(.06),flat('#101112')),s*j,0,5.1)}return g};
 const xlr=male=>{const g=new T.Group;g.add(turn([[12,0],[12,2],[11.4,2.8],[10.3,2.8],[9.8,1.6],[9.6,-6]],blk({roughness:.45}),64));at(g,k.cyl(m(9.6),m(.2),flat('#07080a')),0,0,-6);if(male){at(g,k.box(m(4.4),m(2.2),m(7),blk()),0,8.6,-5.6);for(const [x,y] of [[-3.7,0],[3.7,0],[0,-3.7]])at(g,turn([[1.15,-6],[1.15,.4],[.6,1.2],[0,1.3]],steel(),16),x,y)}else{at(g,turn([[8.1,-6],[8.1,1.4],[7.7,1.8],[0,1.8]],mat('#2a2d31',{roughness:.7}),52),0,0,0);for(const [x,y] of [[-3.9,.1],[3.9,.1],[0,-3.8]]){at(g,k.ring(m(1.9),m(1.35),m(.1),steel('#cfa052')),x,y,1.8);at(g,k.cyl(m(1.35),m(.05),flat('#000000')),x,y,1.8)}at(g,k.cyl(m(1.3),m(.05),flat('#000000')),0,2.2,1.82);at(g,k.box(m(5.2),m(2.4),m(2.4),steel('#5a5d60')),0,9,.2)}
  for(const [x,y] of [[-9.4,12.2],[9.7,-12]]){at(g,turn([[2.7,0],[2.6,.5],[1.3,.8],[1.2,.3],[0,.3]],steel('#c9d2de'),24),x,y)}return g};
 const jack=()=>{const g=new T.Group;g.add(turn([[3.5,0],[3.5,1.3],[3,1.7],[1.9,1.7],[1.8,-3]],steel('#c9c3b6'),32));at(g,k.cyl(m(1.85),m(.05),flat('#050506')),0,0,.4);return g};
 const rj=up=>{const g=new T.Group,f=[[-6,4.9],[6,4.9],[6,-2.6],[3.4,-2.6],[3.4,-4.2],[1.8,-4.2],[1.8,-5.6],[-1.8,-5.6],[-1.8,-4.2],[-3.4,-4.2],[-3.4,-2.6],[-6,-2.6]];g.add(k.ext(shp(rr(0,0,16.2,14.4,.6),[f]),m(1.6),steel('#cfccc0'),m(.3)));at(g,k.box(m(14),m(12),m(.1),flat('#050607')),0,0,.05);for(let i=0;i<8;i++)at(g,k.box(m(.42),m(3.6),m(.4),mat('#caa14a',{metalness:.8,roughness:.3})),(i-3.5)*1.03,2.8,.2);return g};
 if(AUX){R('gpi',sub(13),1197,113,5.5);W3('GPI',bx(107,390),by(100),2.3);W3('J 5 A',bx(107,390),by(131),2);R('relay',sub(13),1197,266,5.5);W3('RELAY',bx(110,390),by(248),2.3,{mw:8.6});W3('J 5 B',bx(107,390),by(279),2);
  at(B,k.rbox(m(16),m(4.6),m(.08),m(1),mat('#eceef0'),0),bx(122,390),by(320),.55);
  R('spkout',jack(),268,295,4,390);W3('SPKR',bx(268,390),by(232),2.1);W3('J 6',bx(268,390),by(351),2.1);R('lineout',jack(),388,295,4,390);W3('LINE\nOUT',bx(388,390),by(220),2.1);W3('J 7',bx(388,390),by(351),2.1);
  R('hotmic',xlr(1),601,207,5,390);R('program',xlr(0),877,207,5,390);R('auxmic',xlr(0),1150,207,5,390);W3('HOT MIC',bx(624,390),by(71),2.4);W3('J 8',bx(707,390),by(103),2);W3('PROGRAM',bx(914,390),by(71),2.4);W3('J 9',bx(982,390),by(103),2);W3('AUX MIC',bx(1172,390),by(71),2.4);W3('J 10',bx(1266,390),by(103),2)}
 else{const g=k.group(B,m(-43),0,m(.56)),o=k.box(m(200),m(30),m(.05),mat('#23325f',{roughness:.75}));g.add(o);if(!EX)P('auxslot',g,12)}
 if(!EX){R('expout',rj(),175,272,4.4,770);W3('EXPANSION\nOUT',bx(172,770),by(138),2.4);W3('J1',bx(290,770),by(330),2.1);R('m2w',sub(8,1),508,144,4.6,770);W3('J2',bx(502,770),by(231),2.1);R('m4w',rj(),837,137,4.4,770);W3('J3',bx(835,770),by(231),2.1);
  W3('TO MATRIX',bx(647,770),by(265),2.5);const b=(a,y,c,z)=>line(B,bx(a,770),by(y),bx(c,770),by(z),.55,.72);b(325,208,325,279);b(325,277,548,277);b(972,208,972,279);b(972,277,746,277);
  {const g=new T.Group;g.add(turn([[2.6,0],[2.5,.3],[2.1,.3],[2,-1.5]],blk(),28));g.add(turn([[1.8,-1.5],[1.8,.6],[1.5,.9],[0,.9]],blk({roughness:.4}),28));R('rbtn',g,1064,303,3,770)}}
 else{const X=p=>(p-1)*.446;/* drawing on page 55: jacks 38.6 mm apart */R('expin',rj(),175,272,4.4,770);W3('EXPANSION\nIN',bx(172,770),by(138),2.4);W3('J1',bx(290,770),by(330),2.1);const g=k.group(B,m(bx(175,770)+47),m(by(272)),m(.5));g.add(rj());P('expout',g,4.4);W3('EXPANSION\nOUT',bx(175,770)+47,by(138),2.4)}
}
