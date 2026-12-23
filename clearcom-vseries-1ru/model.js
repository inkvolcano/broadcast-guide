/* First V-Series 1RU panels and their expansion panels, 3D model. Sizes in mm, 1 unit = 20 mm. 483 x 44 x 172 mm (datasheets): the case is 89 mm deep, the power supply bracket makes it 172 mm (user guide page 187).
   Front measured from Clear-Com's square-on photos, rear from the line drawing on the product page (main panel) and the rear photo of the V12LDE (expansion panel).
   lx, rx, mx + y: left end, right end and keys (enlarged copies of a photo). sx, sy: speaker part. qx, qy: rear drawing. */
function buildVS1(k,model){
 const T=k.T,U=.05,m=v=>v*U,EX=/e$/.test(model),RX=model=='v12rde',TY=({r:'R',l:'L',p:'P'})[(model||'')[3]]||'R',ZF=12,ZK=8.6,ZR=ZF-89,W=482.6,H=43.6;
 const lx=p=>(p-3043)/12.51,rx=p=>(p+1517)/12.51,mx=p=>(p-2063)/12.51,y=p=>(289-p)/12.51,sx=p=>(818.5+p/2.885)/6.255,sy=p=>(129.5-p/2.885)/6.255,qx=p=>(p-550.5)/2.0745,qy=p=>(506-p)/2.11;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.7,metalness:.05,side:T.DoubleSide,...o});
 const alu=(o={})=>mat('#9da1a8',{metalness:.35,roughness:.62,envMapIntensity:.3,...o}),nick=()=>mat('#cfccc4',{metalness:.85,roughness:.3}),blk=(o={})=>mat('#0f1113',{roughness:.6,envMapIntensity:.07,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),BLUE=EX?'#27404b':'#2d3761',CASE='#aeb2b8',INK='#eef2f4';
 const F=k.group(null,0,0,0),R=k.group(null,0,0,m(ZR));R.rotation.y=Math.PI;
 const at=(g,o,x,yy,z=0)=>k.put(g,o,m(x),m(yy),m(z)),pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const poly=a=>k.shape(pts(a)),rnd=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=v=>{const l=Math.min(r,d(p,v)*.45)/d(p,v);return [p[0]+(v[0]-p[0])*l,p[1]+(v[1]-p[1])*l]},A=f(q),B=f(e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0],p[1],...B)});s.closePath();return s};
 const hole=(s,x,yy,r)=>{const c=new T.Path;c.absarc(m(x),m(yy),m(r),0,Math.PI*2);s.holes.push(c)},rect=(s,x,yy,w,h)=>{const c=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](m(x+a),m(yy+b)));c.closePath();s.holes.push(c)};
 const lathe=(p,mt,seg=36)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const txt=(g,t,x,yy,h,z,o={})=>at(g,k.text(t,{h:m(h),w:700,color:INK,...o}),x,yy,z);
 const box=(g,w,h,d,mt,x,yy,z)=>at(g,k.box(m(w),m(h),m(d),mt),x,yy,z);
 const flat=(sh,mt)=>{const o=k.mesh(new T.ShapeGeometry(sh,20),mt);o.castShadow=false;return o};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 /* a light that follows the working copy */
 const glow=(o,f,base)=>{k.screens.push(s=>{const q=o.material,c=f(s);q.color.copy(lin(c||base)).multiplyScalar(c?.22:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.72:0});return o};

 /* ---- case: the body behind the front, with the lid folded over the rear ---- */
 {const L=ZF-ZR-13,w=436;box(k.scene,w,H-1.4,L-9,alu(),0,0,ZR+L/2+4.9);box(k.scene,w,1,L,alu(),0,-H/2+1.2,ZR+L/2+.4);for(const e of [-1,1])box(k.scene,1,H-1.4,L,alu(),e*(w/2-.5),0,ZR+L/2+.4);
  box(k.scene,w+1.4,1,L+2.6,alu(),0,H/2-.5,ZR+L/2);box(R,w+1.4,6.6,1,alu(),0,H/2-3.6,.7);for(let i=0;i<(RX?0:5);i++){const q=at(k.scene,lathe([[2.6,0],[2.3,.6],[1.4,.9],[0,.9]],nick(),20),-151+i*75.5,H/2,ZF-19);q.rotation.x=-Math.PI/2;box(k.scene,11,.12,4.6,mat('#8f949b',{metalness:.35}),-151+i*75.5,H/2+.02,ZF-14.6)}
  for(const p of [277,767]){const q=at(R,k.ext(rnd([[-11.5,4],[11.5,4],[8.6,-3.4],[-8.6,-3.4]],1),m(1),alu(),0),qx(p),qy(470.5),.2);q.position.z=m(.2);const g=k.group(R,m(qx(p)),m(qy(470.5)),m(1.2));g.add(lathe([[2.6,0],[2.4,.7],[1.5,1.1],[0,1.1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(2.5),m(.5),m(.05),dark());c.position.z=m(1.14);c.rotation.z=a;g.add(c)}}
  /* silver rear plate */
  const s=poly([[-w/2+1,-H/2+1.2],[w/2-1,-H/2+1.2],[w/2-1,H/2-5],[-w/2+1,H/2-5]]);hole(s,qx(540.5),qy(511),7.2);if(!EX)hole(s,qx(906),qy(500),8.2);const o=k.ext(s,m(.4),mat('#b9bdc3',{metalness:.3,roughness:.7,envMapIntensity:.25}),0);R.add(o);
  /* rack ears with slots and a screw, behind the end caps */
  for(const e of [-1,1]){const h=poly([[e*217,-H/2+.4],[e*241,-H/2+.4],[e*241,H/2-.4],[e*217,H/2-.4]]);for(const yy of [16,-16]){const c=new T.Path,X=m(e*232.4),Y=m(yy),r=m(3.7),l=m(2.6);c.absarc(X+l,Y,r,-Math.PI/2,Math.PI/2);c.absarc(X-l,Y,r,Math.PI/2,Math.PI*1.5);c.closePath();h.holes.push(c)}const q=k.ext(h,m(2.4),mat('#1c2028',{roughness:.7}),0);q.position.z=-m(2.4);F.add(q);
   const n=k.group(F,m(e*225),0,-m(2.4));n.rotation.y=Math.PI;n.add(lathe([[2.4,0],[2.2,.6],[0,.9]],nick(),20))}}

 /* ---- front: black key field ---- */
 const X0=lx(965),X1=rx(188);
 {const s=poly([[X0,-H/2],[X1,-H/2],[X1,H/2],[X0,H/2]]);if(TY=='L')for(let i=0;i<12;i++)rect(s,mx(128)+(i%6)*47.55+5.5,18.7-9.3-(i>5?19.8:0),13.2,13.4);const o=k.ext(s,m(ZK),mat('#0b0c0f',{roughness:.35,envMapIntensity:.22}),m(.4));F.add(o);
  if(TY=='L')box(F,X1-X0-2,H-2,.5,dark(),(X0+X1)/2,0,.6)}
 /* ---- end caps with ribs ---- */
 for(const e of [-1,1]){const X=p=>e*-lx(p),s=rnd([[X(22),H/2-.6],[X(262),H/2-.6],[X(262),y(140)],[X(360),y(185)],[X(360),y(410)],[X(262),y(447)],[X(262),-H/2+.6],[X(22),-H/2+.6]],.9);F.add(k.ext(s,m(10.6),mat(BLUE),m(.7)));
  for(let i=0;i<10;i++){const yy=y(166+i*28.2),a=X(24),b=X(i<1||i>8?325:348);const q=k.cyl(m(.62),m(Math.abs(a-b)),mat(BLUE),{seg:10});q.rotation.y=Math.PI/2;q.position.set(m(Math.min(a,b)),m(yy),m(10.7));F.add(q)}
  for(const yy of [H/2-9.6,-H/2+9.6]){const q=k.box(m(Math.abs(X(22)-X(350))),m(.5),m(.12),dark());at(F,q,(X(22)+X(350))/2,yy-.4*Math.sign(yy),10.62)}}

 /* ---- left module ---- */
 const LM=rnd([[lx(272),H/2-.2],[lx(975),H/2-.2],[lx(1035),y(88)],[lx(1035),y(488)],[lx(975),-H/2+.2],[lx(272),-H/2+.2],[lx(272),y(450)],[lx(370),y(414)],[lx(370),y(181)],[lx(272),y(136)]],1.2);
 const MIC=[lx(545),y(162)],HS=[lx(530),y(418)],RS=[lx(859.6),y(454)];if(!EX){hole(LM,...MIC,9.4);hole(LM,...HS,9.4);}
 F.add(k.ext(LM,m(ZF),mat(BLUE),m(.9)));at(F,k.box(m(60),m(H-3),m(.4),dark()),lx(660),0,.4);
 if(!EX){
 /* microphone socket: metal ring, black insert with five contacts and a key slot, as in the photos */
 {const g=k.group(F,m(MIC[0]),m(MIC[1]),m(ZF));g.add(lathe([[9.4,-10],[9.4,.8],[9,1.5],[8,1.5],[7,.2],[6.7,-8]],nick(),56));const c=k.cyl(m(6.8),m(4.4),blk());c.position.z=-m(6.4);g.add(c);for(const [a,b] of [[0,3.6],[-2.6,2.5],[2.6,2.5],[-3.7,-.4],[3.7,-.4]]){const h=k.cyl(m(.8),m(.05),dark());h.position.set(m(a),m(b),-m(1.97));g.add(h);const r=k.ring(m(1.15),m(.85),m(.08),mat('#2c2f33'));r.position.set(m(a),m(b),-m(2));g.add(r)}const q=k.box(m(2.6),m(1.9),m(.06),dark());q.position.set(0,-m(4.7),-m(1.96));g.add(q);P('panelmic',g)}
 /* headset: 4-pin male, key on the left (pin drawing on page 48) */
 {const g=k.group(F,m(HS[0]),m(HS[1]),m(ZF));g.add(lathe([[9.4,-10],[9.4,.8],[9.2,1.6],[8.5,1.6],[8.3,.6],[8.2,-10]],nick(),56));const c=k.cyl(m(8.3),m(.4),mat('#587a6c'));c.position.z=-m(10);g.add(c);for(const [a,b] of [[-.5,4.7],[4.2,3.2],[4.7,-3.2],[0,-4.8]]){const q=lathe([[1.1,-9.7],[1.1,-2.4],[.6,-1.4],[0,-1.3]],nick(),18);q.position.x=m(a);q.position.y=m(b);g.add(q)}const kw=k.box(m(3.2),m(4.2),m(8.6),blk());kw.position.set(-m(6.6),0,-m(5.4));g.add(kw);P('headset',g)}
 /* four blue buttons, each with a light */
 for(const [id,bx,by,LX,ly,t,tx,ty,f] of [['micon',777,217,777,130,'MIC ON',780,285,s=>s.mic&&'#ff2b20'],['shiftkey',933,217,934,130,'SHIFT',927,285,s=>s.shift&&'#ff2b20'],['hsel',777,409,777,324,'H/S',783,475,s=>s.hs&&'#ff2b20'],['menukey',933,409,934,324,'MENU',931,475,s=>s.menu&&'#3f8dff']]){
  const g=k.group(F,m(lx(bx)),m(y(by)),m(ZF));g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#2b3644'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],mat('#4a6cbd',{roughness:.45}),36));P(id,g,4.5,{press:1});
  const l=k.group(F,m(lx(LX)),m(y(ly)),m(ZF));l.add(lathe([[2.05,0],[1.95,.25],[1.6,.25]],mat('#2b3644'),24));l.add(glow(lathe([[1.6,0],[1.5,.5],[.9,.85],[0,.95]],mat('#7f8b95',{roughness:.35}),24),f,'#a7b2ba'));P(id+'led',l,4.5);txt(F,t,lx(tx),y(ty),1.75,ZF+.06)}
 {const g=k.group(F,m(RS[0]),m(RS[1]),m(ZF));const r=k.ring(m(1.1),m(.75),m(.34),mat('#2b3644'));g.add(r);const h=k.cyl(m(.75),m(.05),dark());h.position.z=m(.32);g.add(h);P('reset',g,3)}
 }

 /* ---- right module: loudspeaker openings follow the photo ---- */
 const RM=rnd([[rx(1250),H/2-.2],[rx(178),H/2-.2],[rx(119),y(88)],[rx(119),y(488)],[rx(178),-H/2+.2],[rx(1250),-H/2+.2],[rx(1250),y(445)],[rx(1148),y(412)],[rx(1148),y(172)],[rx(1250),y(140)]],1.2);
 const CX=713,CY=380,arc=(a,b,t0,t1,th)=>{const n=26,p=new T.Path,o=[],i=[],e=th/2;for(let j=0;j<=n;j++){const t=t0+(t1-t0)*j/n,c=Math.cos(t),s=Math.sin(t);o.push([CX+(a+e)*c,CY-(b+e)*s]);i.push([CX+(a-e)*c,CY-(b-e)*s])}
   /* round ends */
   const cap=(u,v,sg)=>{const q=[],mxx=(u[0]+v[0])/2,my=(u[1]+v[1])/2,r=Math.hypot(u[0]-v[0],u[1]-v[1])/2,A=Math.atan2(u[1]-my,u[0]-mxx);for(let j=1;j<6;j++)q.push([mxx+r*Math.cos(A+sg*j*Math.PI/6),my+r*Math.sin(A+sg*j*Math.PI/6)]);return q};
   const L=[...o,...cap(o[n],i[n],-1),...i.reverse(),...cap(i[n],o[0],-1)];L.forEach(([x,yy],j)=>p[j?'lineTo':'moveTo'](m(sx(x)),m(sy(yy))));p.closePath();RM.holes.push(p)};
 if(!EX){const D=Math.PI/180;[[273,130,40],[323,183,37],[375,235,35],[426,290,25.5],[481,342,10]].forEach(([a,b,l])=>{const g=Math.asin(Math.min(.3,26/a));arc(a,b,Math.PI/2+g,Math.PI+l*D,33);arc(a,b,-l*D,Math.PI/2-g,33)});
 arc(530,395,Math.PI-50.5*D,Math.PI-11*D,31);arc(530,395,11*D,50.5*D,31);arc(590,445,Math.PI-36.5*D,Math.PI-9.7*D,31);arc(590,445,9.7*D,36.5*D,31);
 [[273,107,172],[323,155,232],[375,205,290],[426,262,280],[481,325,172]].forEach(([a,b,w])=>{const t=Math.acos(w/a);arc(a,b,-Math.PI+t,-t,29)});
 for(const p of [362,1055]){const c=new T.Path;c.absellipse(m(sx(p)),m(sy(638)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}}
 F.add(k.ext(RM,m(ZF),mat(BLUE),m(.3)));at(F,k.box(m(80),m(H-3),m(.4),dark()),rx(620),0,.4);
 {const g=k.group(F,m(sx(CX)),m(sy(CY)),m(ZF));if(!EX){const cone=lathe([[17,-7],[8,-9.4],[0,-9.6]],new T.MeshBasicMaterial({color:lin('#15181b'),side:T.DoubleSide}),48);g.add(cone);
  for(const [x0,y0,x1,y1] of [[150,-88,420,-262],[-150,-88,-420,-262],[0,95,0,340]]){const a=x0/18.05,b=-y0/18.05,c=x1/18.05,d=-y1/18.05,l=Math.hypot(c-a,d-b),q=k.box(m(l),m(1),m(1.6),mat('#33414f'));q.position.set(m((a+c)/2),m((b+d)/2),-m(3));q.rotation.z=Math.atan2(d-b,c-a);g.add(q)}}
  /* plain oval badge: the logo is left out */
  const oval=(a,b)=>k.shape([...Array(72)].map((_,i)=>[m(a*Math.cos(i*Math.PI/36)),m(b*Math.sin(i*Math.PI/36))])),e=oval(13.6,5.8);g.add(k.ext(e,m(.9),mat('#2f3b48'),m(.2)));const f=oval(12.8,5.05);const b=k.ext(f,m(.5),mat('#dfe5ee',{roughness:.35}),m(.2));b.position.z=m(.75);g.add(b);if(!EX)P('speaker',g,8)}
 /* translucent knobs with five finger hollows */
 const knob=(R0,h,c,o={})=>{const g=new T.Group,n=100,v=[],ix=[],pr=[[1,0],[1,h*.35],[.99,h*.62],[.9,h*.9],[.8,h]];pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+1.57,f=((i+n/10)%(n/5))/(n/5)-.5,d=j>1?Math.max(0,1-(f/.34)**2)*[0,0,.1,.26,.3][j]:0;v.push(Math.cos(a)*m(R0*(r-d)),Math.sin(a)*m(R0*(r-d)),m(z))}});for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const b=v.length/3;v.push(0,0,m(h));for(let i=0;i<n;i++)ix.push(4*(n+1)+i,4*(n+1)+i+1,b);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat(c,o)));return g};
 if(!EX){
 for(const [id,p,q,f] of [['mainvol',170,362,s=>s.ml],['auxvol',1275,1055,s=>s.al]]){const w=k.group(F,m(sx(p)),m(sy(590)),m(ZF));w.add(lathe([[7.3,.05],[7,.5],[6.7,.1]],mat('#3a4a5b'),40));const g=new T.Group;w.add(g);g.add(knob(6.5,8,'#4a555f',{roughness:.32,envMapIntensity:.22}));P(id,g,5,{turn:1,press:1});
  const l=k.group(F,m(sx(q)),m(sy(638)),m(ZF-1.2)),e=k.shape([...Array(48)].map((_,i)=>[m(1.8*Math.cos(i*Math.PI/24)),m(4.7*Math.sin(i*Math.PI/24))]));l.add(glow(k.ext(e,m(1.6),mat('#4a5058',{roughness:.35}),m(.5)),f,'#4a5058'));P(id+'led',l,4)}
 {const g=k.group(F,m(sx(160)),m(sy(388)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(glow(lathe([[1.6,0],[1.4,.4],[0,.6]],mat('#39434d'),24),s=>s.cut&&'#ff2b20','#39434d'));P('lscut',g,4)}
 {const g=k.group(F,m(sx(1260)),m(sy(383)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(lathe([[1.6,0],[1.5,.6],[0,.75]],mat('#39434d'),24));P('info',g,4,{press:1})}
 txt(F,'LS CUT',sx(125),sy(335),1.7,ZF+.06);txt(F,'INFO',sx(1275),sy(330),1.7,ZF+.06);txt(F,'MAIN',sx(457),sy(725),1.75,ZF+.06);txt(F,'AUX',sx(963),sy(725),1.75,ZF+.06);
 for(const p of [460,958])at(F,flat(poly([[-2.8,-.65],[2.8,-.65],[2.8,.65]]),new T.MeshBasicMaterial({color:lin(INK)})),sx(p),sy(690),ZF+.04);
 if(TY=='L'){txt(F,'LISTEN',sx(168),sy(60),1.6,ZF+.06);txt(F,'TALK',sx(150),sy(215),1.6,ZF+.06);for(const e of [-1,1]){const p=[],n=10;for(let i=0;i<=n;i++){const a=(90+i*7)*Math.PI/180;p.push([3.4*Math.cos(a),3.2*Math.sin(a)*1.15])}const q=[...p,...p.slice().reverse().map(([u,v])=>[u*.62,v*.8])].map(([u,v])=>[u,e*v]);at(F,flat(poly(q),new T.MeshBasicMaterial({color:lin(INK)})),sx(160),sy(137),ZF+.04)}}
 }

 /* ---- twelve keysets ---- */
 const GR=()=>new T.MeshBasicMaterial({color:lin('#8d9092')}),COL={r:'#ff3a2c',g:'#46e05a',a:'#ffa52a',dr:'#7a201c',dg:'#1f6e30',da:'#7d5418',b:'#4b86ff'},YL='#f4e63a';
 /* names and lights on the expansion panels: from Clear-Com's front photos of the V12LDE and V12PDE */
 const XN=(EX&&{L:[['Producer','FG','da'],['Director','FG','r'],['PL001','PL','g'],['主任','PL','da'],['導演','PL','r'],['Директор','PL','r'],['Graphix','FG','r'],['Elvis Op','PL','r'],['Prompter','FG','r'],['Elvis Op','PL','g'],['ディレクタ','PL','r'],['22 松田','PL','r']],P:[['ディレクタ','PL','r'],['Директор','PL','g'],['22 松田','PL','g'],['Director','FG','r'],['Producer','FG','r'],['Tape Room','FG','a'],['Elvis Op','FG','a'],['Graphix','FG','r'],['Prompter','FG','r'],['導演','PL','g'],['Audio Op','FG','r'],['GFX Coord','FG','r']]}[TY]||[]).map(([n,ty,lc])=>({n,ty,lc,v:7}));
 for(let i=0;i<12;i++){const x=mx(128)+(i%6)*47.55,t=18.7-(i>5?19.8:0),first=i==6&&!EX?'reply':null,p1=i==0,on=s=>EX?XN[i]:s.keys?.[i],reg=(id,o,z,e={})=>P(first||id,o,z,p1||first?e:{});
  /* printed frame line */
  const ln=(a,b,c,d)=>{if(RX)return;const q=box(F,Math.abs(c-a)+.62,Math.abs(d-b)+.62,.05,GR(),x+(a+c)/2,t+(b+d)/2,ZK+.04);q.castShadow=false};
  ln(.6,0,43.8,0);ln(0,-.5,0,-1.5);ln(44.3,-.5,44.3,TY=='R'?-15.4:-14.8);
  if(TY=='R'&&!RX){ln(31.4,-16,43.8,-16);const q=box(F,2.2,.62,.05,GR(),x+12.5,t-15.4,ZK+.04);q.rotation.z=-.6;q.castShadow=false}else if(TY!='R'){ln(11.9,-15.9,25.6,-15.9);ln(33.6,-15.9,37.2,-15.9)}
  /* display */
  {const c=document.createElement('canvas');c.width=312;c.height=100;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.encoding=T.sRGBEncoding;const d=k.mesh(new T.PlaneGeometry(m(26),m(8.33)),new T.MeshBasicMaterial({map:tx}));d.castShadow=false;const dg=k.group(F,m(x+30.2),m(t-5.1),m(ZK+.05));dg.add(d);let was;
   const f=s=>{const q=on(s)||XN[i]||{},sig=JSON.stringify([q.n,q.v,q.ty,q.lt,q.ll,q.inv,q.two,q.pg,q.ul,q.ic]);if(sig==was)return;was=sig;const bg=q.inv?YL:'#14160c',fg=q.inv?'#14160c':YL;g.fillStyle=bg;g.fillRect(0,0,312,100);g.fillStyle=fg;g.font='700 47px "Courier New",Courier,"Liberation Mono",monospace';g.textBaseline='alphabetic';
     const w1=(t,x)=>{g.save();g.translate(x,48);g.scale(1.05,1.25);g.fillText(t,0,0);g.restore()};
     if(q.two){w1(q.two[0],30);w1(q.two[1],180)}else w1(q.n||'',8);
     if(q.ul)g.fillRect(8,60,296,5);
     if(q.pg!=null){g.font='700 20px Arial,sans-serif';g.fillText(q.pg,34,74)}
     if(q.v!=null){if(q.v)g.fillRect(24,60,q.v*7.7,14);g.fillRect(180,60,4,14);g.font='700 17px Arial,sans-serif';g.fillText(q.ty||'',232,74);if(q.ll){g.beginPath();g.moveTo(4,66);g.lineTo(18,66);g.lineTo(11,57);g.fill()}if(q.lt){g.beginPath();g.moveTo(4,69);g.lineTo(18,69);g.lineTo(11,78);g.fill()}}tx.needsUpdate=true};
   f({});k.screens.push(f);reg('disp',dg,4)}
  if(TY=='R'){const w=k.group(F,m(x+5),m(t-8.95),m(ZK)),g=new T.Group;w.add(g);g.add(knob(5.85,9.5,'#2a3350',{roughness:.3,envMapIntensity:.25}));const l=k.cyl(m(1.75),m(.35),mat('#1d5e35',{roughness:.4}));l.position.z=m(9.4);g.add(l);glow(l,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#1d5e35');reg('knob',g,4,{turn:1,press:1});
   const b=k.group(F,m(x+22.6),m(t-15.5),m(ZK));b.add(k.rbox(m(18),m(5.4),m(.3),m(2.6),blk(),0));const q=k.rbox(m(17.2),m(4.6),m(2),m(2.28),mat('#9dc2b2',{roughness:.4,envMapIntensity:.2}),m(.6));b.add(q);const z=k.rbox(m(4.6),m(3.2),m(.2),m(1.55),mat('#d98088',{roughness:.35}),m(.05));k.put(b,z,m(5.6),0,m(1.95));glow(z,s=>{const q=on(s);return q&&(q.tc=='dr'?'#d9656b':COL[q.tc]||null)},'#d98088');reg('talk',b,4,{press:1})}
  if(TY=='L'){const g=k.group(F,m(x+5.5),m(t-9.3),m(ZK-1.6)),a=new T.Group;g.add(a);const s1=poly([[-5.2,5.4],[5.2,5.4],[5.2,-6.2],[-5.2,-6.2]]);
    /* rocker with a ridge across the middle */
    const pr=new T.Shape;[[6.2,-3],[6.2,.6],[4.2,2.2],[1.9,3],[1.6,4.3],[1.2,8.4],[.4,9],[-.9,8.6],[-1.5,3.6],[-3.8,2.2],[-6.2,-.4],[-6.2,-3]].forEach(([u,v],j)=>pr[j?'lineTo':'moveTo'](m(v),m(u)));pr.closePath();const e=new T.ExtrudeGeometry(pr,{depth:m(11.6),bevelEnabled:true,bevelSize:m(.2),bevelThickness:m(.2),bevelSegments:2});e.rotateY(-Math.PI/2);e.translate(m(5.8),0,0);a.add(k.mesh(e,mat('#15171a',{roughness:.8,envMapIntensity:.08})));
    k.screens.push(s=>{const q=on(s);a.rotation.x=q?.pos=='t'?.2:q?.pos=='l'?-.2:0});reg('lever',g,4,{});
    const l=k.group(F,m(x+18.4),m(t-14.8),m(ZK));const b=k.ext(rnd([[-6.6,1],[4.2,1],[6.9,-1.4],[-6,-1.4]],.4),m(.5),mat('#a9b6b8',{roughness:.4}),m(.12));l.add(glow(b,s=>{const q=on(s);return q&&(q.lc=='da'?'#d9a878':COL[q.lc]||null)},'#a9b6b8'));reg('status',l,3.4)}
  if(TY=='P'){const g=k.group(F,m(x+5),m(t-9.2),m(ZK));g.add(k.rbox(m(13.4),m(14.4),m(.5),m(1.6),blk(),m(.1)));const b=new T.Group;g.add(b);const c=k.rbox(m(12),m(13),m(4.6),m(1.8),mat('#3a3d41',{roughness:.3,envMapIntensity:.35}),m(.9));b.add(c);const d=k.cyl(m(1.15),m(.25),mat('#6d7276',{roughness:.3}));d.position.set(m(3.6),-m(4.2),m(4.5));b.add(d);glow(c,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#3a3d41');glow(d,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#6d7276');reg('push',b,4,{press:1})}
  if(TY!='R')for(const [d,a] of [['dn',-1],['up',1]]){const g=k.group(F,m(x+(a<0?29.4:41.2)),m(t-15.7),m(ZK));g.add(k.ext(poly([[-3,-a*-1.35*-1],[3,-a*-1.35*-1],[0,a*1.35]]),m(1.1),mat('#4a66bd',{roughness:.45}),m(.3)));reg('updn',g,3.4,{press:1})}}

 /* ---- rear: connectors ---- */
 const IK='#23272b',rt=(s,a,b,h=1.9,o={})=>RX||txt(R,s,qx(a),qy(b),h,.46,{color:IK,w:500,...o}),fr=(a,b,c,d,G=R)=>{if(RX)return;const w=(c-a)/2.0745,h=(d-b)/2.11,q=k.frame(m(w),m(h),m(.22),m(.3),m(.03),new T.MeshBasicMaterial({color:lin(IK)}));at(G,q,qx((a+c)/2),qy((b+d)/2),.44);q.traverse?.(o=>o.castShadow=false)};
 const tab=(x0,y0,rows,cw=10,ch=8)=>rows.forEach((t,i)=>{for(const j of [0,1])fr(x0+j*cw,y0+i*ch,x0+(j+1)*cw,y0+(i+1)*ch);if(t)rt(t,x0+cw/2,y0+(i+.5)*ch,2)});
 rt('WWW.CLEARCOM.COM',185,487.5,1.7);
 if(EX){rt('V Series Expansion Panel',132,494,2.1);rt('V',116,504,2.2);tab(122,500,['12']);tab(145,500,['L','P']);rt('E',170,504,2.2)}
 else{rt('V-Series Panel',129,487.5,2.3);rt('V',104,495.5,2.2);tab(109,491,['12','24']);tab(131,491,['L','P']);tab(153,491,['4','5','7']);tab(175,491,['D']);tab(197,491,['AES',''])}
 rt('COMMERCIAL AUDIO PRODUCT',131,543,1.2);
 if(EX){rt('24V      2.0A MAX',540.5,486,1.9)}else rt('24V      2.0A MAX',541,540,1.9);
 if(!RX){const Y=qy(EX?486:540),X=qx(EX?532:532.5);const q=box(R,3.2,.3,.03,new T.MeshBasicMaterial({color:lin(IK)}),X,Y+.45,.45);q.castShadow=false;for(let i=0;i<3;i++)box(R,.8,.3,.03,new T.MeshBasicMaterial({color:lin(IK)}),X-1.2+i*1.2,Y-.35,.45).castShadow=false}
 /* power: 4-pin locking DIN */
 {const g=k.group(R,m(qx(540.5)),m(qy(511)),m(.4));g.add(lathe([[8.7,0],[8.7,.7],[8.1,1.3],[7.5,1.3],[7.2,-9]],nick(),44));const c=k.cyl(m(7.2),m(.4),blk());c.position.z=-m(6);g.add(c);const kw=k.box(m(2.6),m(1.3),m(5),blk());kw.position.set(0,m(6.3),-m(3.4));g.add(kw);for(const [a,b] of [[-3.7,1.2],[3.7,1.2],[-1.9,-2.9],[1.9,-2.9]]){const q=lathe([[.75,-5.7],[.75,-1.8],[0,-1.3]],nick(),14);q.position.x=m(a);q.position.y=m(b);g.add(q)}P('dc',g,4)}
 const rj=(id,a,b,w,h,led)=>{const g=k.group(R,m(qx(a)),m(qy(b)),m(.4));g.add(k.frame(m(w),m(h),m(1.4),m(1.2),m(.3),nick()));g.add(k.box(m(w-2),m(h-2),m(.3),dark()));g.add(k.frame(m(w-2.2),m(h-2.2),m(1.1),m(.5),m(.2),blk()));
  if(led)for(const e of [-1,1]){const n=k.box(m(3),m(1.8),m(1.3),mat(e<0?'#c9a02a':'#2c9a4c',{roughness:.35}));n.position.set(m(e*(w/2-3.4)),m(h/2-2.4),m(.45));g.add(n)}else for(const e of [-1,1]){const n=k.box(m(3),m(2.2),m(1.1),blk());n.position.set(m(e*(w/2-2.8)),-m(h/2-2.4),m(.45));g.add(n)}
  const u=led?-1:1;for(let i=0;i<8;i++){const q=k.box(m(.45),m(3),m(.5),mat('#cda54c',{metalness:.8,roughness:.3}));q.position.set(m((i-3.5)*1.02),m(u*(h/2-3.4)),m(.35));g.add(q)}P(id,g,4)};
 const lab=(a,b,c,d,t)=>{if(RX)return;fr(a,b,c,d);const g=k.group(R,m(qx((a+c)/2)),m(qy((b+d)/2)),m(.42)),w=(c-a)/2.0745,h=(d-b)/2.11;g.add(k.rbox(m(w-2),m(h-2),m(.08),m(1),mat('#d5d9dc'),0));t.split('\n').forEach((s,i,l)=>k.put(g,k.text(s,{h:m(1.6),w:600,color:IK}),0,m((l.length/2-.5-i)*2.3),m(.12)))};
 lab(748.5,483.5,785,505.5,'DATE');lab(793.5,476.5,856,496,'SERIAL NUMBER');rt('MADE IN CHINA',964.5,EX?486:492.5,2.2);
 if(EX){rj('expin',723,519,18.4,15.2,1);rt('Expansion In',723,498,2.2);rj('expout',959.5,520.5,17.2,12.6,0);rt('Expansion Out',959.5,500,2.2)}
 else{rj('lan',723,519,18.4,15.2,1);rt('Ethernet',723,539.5,2.2,{w:700});rj('expansion',959.5,520.5,17.2,12.6,0);rt('Expansion',959.5,539.5,2.2,{w:700});
  rt('Matrix (Digital)',635.5,506.5,2.2,{w:700});rt('Control',635.5,539.5,2.2,{w:700});rt('Aux Audio',811,539.5,2.2,{w:700});rt('Matrix (Analogue)',906,539.5,2.2,{w:700});
  /* etherCON with latch and two screws */
  {const g=k.group(R,m(qx(906)),m(qy(500)),m(.4));g.add(lathe([[10.6,0],[10.6,1],[10,1.7],[8.6,1.7],[8.2,-9]],nick(),56));const c=k.cyl(m(8.2),m(.4),blk());c.position.z=-m(1);g.add(c);const f=k.frame(m(12.6),m(11.6),m(1),m(1),m(.3),blk());f.position.z=-m(.4);g.add(f);const d=k.box(m(10.8),m(8),m(.1),dark());d.position.set(0,-m(.6),-m(.55));g.add(d);const e=k.box(m(5.6),m(3),m(.1),dark());e.position.set(0,m(4.4),-m(.55));g.add(e);for(let i=0;i<8;i++){const q=k.box(m(.45),m(2.6),m(.3),mat('#cda54c',{metalness:.8,roughness:.3}));q.position.set(m((i-3.5)*1.02),-m(3),-m(.35));g.add(q)}
   const l=k.rbox(m(8),m(4.6),m(2.6),m(2.2),blk(),m(.4));l.position.set(0,-m(12.6),m(.2));g.add(l);for(const [a,b] of [[-10,9.4],[9.5,-9.7]]){const n=k.group(g,m(a),m(b),0);n.add(lathe([[2.4,0],[2.2,.7],[1.3,1],[0,1]],blk({roughness:.4}),22));for(const t of [0,1.571]){const x=k.box(m(2.2),m(.45),m(.05),nick());x.position.z=m(1.03);x.rotation.z=t;n.add(x)}}P('matrix',g,5)}
  for(const [id,a,fe] of [['control',635.5,1],['auxaudio',811,0]]){const g=k.group(R,m(qx(a)),m(qy(523)),m(.4));const w=fe?38.8:38.3,o=[[-w/2,4.4],[w/2,4.4],[w/2-1.5,-4.4],[-w/2+1.5,-4.4]];const s=rnd(o,1.6);const h=new T.Path(rnd(o.map(([u,v])=>[u*.955,v*.8]),1.3).getPoints(8));s.holes.push(h);g.add(k.ext(rnd([[-26.5,6.2],[26.5,6.2],[26.5,-6.2],[-26.5,-6.2]],1),m(.8),nick(),m(.15)));g.add(k.ext(s,m(5.6),nick(),m(.2)));g.add(k.ext(rnd(o.map(([u,v])=>[u*.95,v*.79]),1.2),m(fe?5.2:1.6),blk(),0));
   for(let i=0;i<25;i++){const r=i<13?0:1,u=(r?i-13-5.5:i-6)*2.76,v=r?-1.42:1.42;const z=fe?k.cyl(m(.62),m(.04),dark()):lathe([[.5,1.6],[.5,4.6],[0,5]],mat('#d9b75c',{metalness:.8,roughness:.3}),12);z.position.set(m(fe?u:-u),m(v),fe?m(5.22):0);g.add(z);if(fe){const y1=k.ring(m(.85),m(.6),m(.03),mat('#cda54c',{metalness:.7}));y1.position.set(m(u),m(v),m(5.2));g.add(y1)}}
   for(const e of [-1,1]){const n=k.cyl(m(2.6),m(4.6),nick(),{seg:6});n.position.set(m(e*23.6),0,m(.6));g.add(n);const i=k.cyl(m(1.4),m(.05),dark());i.position.set(m(e*23.6),0,m(5.22));g.add(i)}P(id,g,5)}}
 /* bracket for the power supply, with the clip on top. */
 if(!RX){const D=72,g=k.group(R,m(qx(341.5)),m(qy(508.5)),m(.4)),bk=()=>mat('#17191c',{roughness:.85,envMapIntensity:.08}),bx=(a,b)=>(a-341.5)/2.0745,by=b=>(508.5-b)/2.11;
  g.add(k.ext(rnd([[bx(222),by(536)],[bx(222),by(481)],[bx(461),by(481)],[bx(461),by(536)]],3),m(1.2),bk(),m(.1)));
  for(const [a,b] of [[206,278],[405,478]]){box(g,bx(b)-bx(a),1.2,D,bk(),(bx(a)+bx(b))/2,by(541),D/2);box(g,bx(b)-bx(a),5,1.2,bk(),(bx(a)+bx(b))/2,by(541)+2,D)}
  for(const a of [208,476])box(g,1.2,12,D,bk(),bx(a),by(541)+5.6,D/2);
  box(g,bx(380)-bx(303),by(452)-by(481),1.2,bk(),bx(341.5),(by(452)+by(481))/2,.6);box(g,bx(380)-bx(303),1.2,D+3,bk(),bx(341.5),by(452),(D+3)/2);const lip=box(g,bx(380)-bx(303),6,1.2,bk(),bx(341.5),by(452)-2.4,D+4);lip.rotation.x=.35;
  for(const p of [268.5,414]){const n=k.group(g,m(bx(p)),m(by(513.5)),m(1.3));n.add(lathe([[2.9,0],[2.6,.6],[1.5,1],[0,1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(2.6),m(.5),m(.05),dark());c.position.z=m(1.03);c.rotation.z=a;n.add(c)}}
  P('bracket',g,9);k.extra('bracket',g)}
 /* V12RDE: no picture shows its bracket or rear printing. The guide's drawing (Figure 4-9) shows four holes there instead. */
 else for(const [a,b] of [[266.4,512.5],[412,512.5],[126.7,531.5],[252.5,531.5]]){const g=k.group(R,m(qx(a)),m(qy(b)),m(.42));g.add(k.ring(m(b>520?3:2.4),m(1.5),m(.2),nick()));g.add(k.cyl(m(1.5),m(.05),dark()))}
 setTimeout(()=>{const x=document.querySelector('[data-x="bracket"]')?.closest('.xs');if(x)x.style.display=RX?'none':''});
 if(EX)setTimeout(()=>k.screens.forEach(f=>f({})));
}
