/* 3D model of the JVC DT-V1710CG. Scale: 1 unit = 40 mm.
   Sizes and positions are measured in millimetres from the drawings on page 27 (front, side, wide mask), page 6 (rear, side), page 4 (front panel)
   and pages 7 and 9 (input cards) of JVC's instructions LCT2014-001A. The colours come from a dealer's photo.
   F: millimetres from the left and top of the front. G: millimetres from the left and top of the rear, as you look at the rear. z counts away from the face. */
const U=1/40;
function buildMon(k){
 const T=k.T,PI=Math.PI,W=395,H=334;
 const root=k.group(null,0,0,228*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#232426',.6),pan=DK('#1d1e20',.62),shell=DK('#5e5a54',.7),dark=DK('#141516',.6),blk=DK('#0b0c0d',.7),key=DK('#8b8c86',.45),keyD=DK('#2f3032',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#8b9092',{metalness:.7,roughness:.4}),plate=k.mat('#a9acab',{metalness:.55,roughness:.45}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb',ld='#17191a';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0),Z1=415,Z2=454;
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z),G=(o,x,y,z=Z2)=>put(RE,o,x-W/2,H/2-y,z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),FT=(s,x,y,h=1.9)=>F(txt(s,h),x,y,.5),P=(id,o,q)=>k.part(id,o,q);
 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=12)=>new T.CircleGeometry(r*U,s);
 const holed=(w,h,hx,hy,hw,hh,d,m,r=2,hr=2,b=.4)=>{const R=(p,x,y,a,c,q)=>{p.moveTo((x-a/2+q)*U,(y-c/2)*U);p.lineTo((x+a/2-q)*U,(y-c/2)*U);p.absarc((x+a/2-q)*U,(y-c/2+q)*U,q*U,-PI/2,0);p.lineTo((x+a/2)*U,(y+c/2-q)*U);p.absarc((x+a/2-q)*U,(y+c/2-q)*U,q*U,0,PI/2);p.lineTo((x-a/2+q)*U,(y+c/2)*U);p.absarc((x-a/2+q)*U,(y+c/2-q)*U,q*U,PI/2,PI);p.lineTo((x-a/2)*U,(y-c/2+q)*U);p.absarc((x-a/2+q)*U,(y-c/2+q)*U,q*U,PI,PI*1.5)};const s=new T.Shape,p=new T.Path;R(s,0,0,w,h,r);R(p,hx,hy,hw,hh,hr);s.holes.push(p);return k.ext(s,d*U,m,b*U)};
 const funnel=(o,zo,i,zi,m)=>{const v=[],q=(a,z)=>[a[0]*U,a[1]*U,z*U],c=([x,y,w,h])=>[[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2],[x-w/2,y-h/2]],A=c(o),B=c(i);for(let n=0;n<4;n++){const j=(n+1)%4,a=q(A[n],zo),b=q(A[j],zo),d=q(B[n],zi),e=q(B[j],zi);v.push(...a,...d,...b,...b,...d,...e)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,m);e.material=e.material.clone();e.material.side=T.DoubleSide;return e};

 /* ---------- case ---------- */
 F(rb(393.6,320.4,Z1-48,2,shell,.6),W/2,161.4,-Z1);G(rb(371.4,304,Z2-Z1,1.4,shell,.4),197.3,165.2,Z1);
 F(rb(354,9.6,Z2-48-1,1,metD,.2),196,325.6,-Z2);
 for(const [x,z] of [[53.8,68.3],[341.6,68.3],[53.8,353.3],[341.6,353.3]]){const f=k.face(root,'bottom',(x-W/2)*U,(H/2-330.4)*U,-z*U);put(f,cyl(10,3.6,blk),0,0,0)}
 /* front frame: strip above, bar below, and between them the frame around the tube, 4 mm deeper and with a groove at the sides */
 F(rb(W,332,25.1,4,body,.6),W/2,166,-48);F(rb(W,26.3,23.4,4,body,.8),W/2,13.15,-23.4);F(rb(W,39.1,23.4,4,body,.8),W/2,312.45,-23.4);
 const OX=1,OY=6.5+.45;/* centre of the opening, from the centre of the frame */
 F(holed(392,266.4,.95,.55,369.1,259.5,18,body,3,3,.6),W/2,159.6,-22.4);
 F(box(369,259.4,1,blk),198.4,159.05,-15);F(rb(338,256,3.2,9,DK('#101113',.25),.8),198.5,159,-14);
 {const s=k.screen(330*U,248*U,1536,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{off:false,sync:true}));F(s,198.5,159,-10.7);P('screen',s,{zoom:W*U*1.05,n:[0,0,1]})}
 /* tally lamp: stands 1.5 mm proud, as in the side view */
 {const g=new T.Group;g.add(rb(34.5,10.8,1.5,1.4,DK('#d5dad6',.3),.3));const q=k.screen(31.6*U,8*U,128,(c,w,h,st)=>{c.fillStyle=st.tally||'#c9cfca';c.fillRect(0,0,w,h)});put(g,q,0,0,1.55);F(g,198,14.9);P('tally',g,{zoom:5})}

 /* ---------- front panel: tray with the four knobs, and the button panel ---------- */
 F(rb(97.4,36,.5,1.6,dark,.1),68.8,313.6);F(rb(94,33,.6,1.4,body,.1),69,314,.1);F(rb(88.8,27.6,.4,1.4,pan,.05),69.4,314.1,.5);
 F(rb(255.4,35.2,.5,1.6,dark,.1),247.8,312.8);F(rb(252.6,31,.5,1.6,pan,.1),246.3,312);
 const ZP=.55,L=(x0,y0,x1,y1)=>F(box(Math.abs(x1-x0)+.35,Math.abs(y1-y0)+.35,.06,ink),(x0+x1)/2,(y0+y1)/2,ZP),PT=(s,x,y,h)=>F(txt(s,h),x,y,ZP+.05);
 [['phase','PHASE',42.8],['chroma','CHROMA',60.7],['bright','BRIGHT',78.6],['contrast','CONTRAST',96.4]].forEach(([id,l,x],i)=>{const y=316.2,g=new T.Group;g.add(cyl(6.2,1,dark));g.add(k.tube(5.5*U,4.9*U,0,10*U,keyD));for(let q=0;q<24;q++){const a=q/24*2*PI,t=box(.5,.5,8,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.25,Math.sin(a)*5.25,1)}put(g,cyl(4.7,.5,DK('#3a3b3d',.4)),0,0,9.7);put(g,cyl(.75,.12,ink,16),0,2.7,10.22);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.32,.08,ink,8),x+Math.sin(a)*7,y-Math.cos(a)*7,.95)}F(txt(l,2.4),x,y-9.9,1);
  const s=k.screen(3.6*U,3.6*U,48,(c,w,h)=>{c.fillStyle='#2a2b2d';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==2?8:15,0,7);c.stroke();if(i==3){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==2)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==1)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(s,x,y+8.6,.98)});
 /* the lamps behind the buttons are green on the photo */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||6.9,h=o.h||5.1;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,1.5,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#a5f06a':'#8f908a';c2.fillRect(0,0,a,b)});put(c,q,0,0,1.55)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.4*U,3),new T.MeshBasicMaterial({color:'#c9cccb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,1.56)}F(g,x,y,ZP-.05);P(id,c,{press:1,zoom:3.6})};
 L(125.6,301,171.8,301);L(125.6,325.3,171.8,325.3);L(125.6,301,125.6,325.3);L(171.8,301,171.8,325.3);
 btn('left',133.8,312,null,{m:keyD,tri:PI});btn('up',148.8,307.7,null,{m:keyD,tri:PI/2});btn('down',148.8,317.6,null,{m:keyD,tri:-PI/2});btn('right',163.6,312,null,{m:keyD,tri:0});
 PT('MUTING',149,303.3,1.9);PT('-',133.8,307.6,2.6);PT('+',163.6,307.6,2.6);PT('VOLUME',151,322.8,1.9);for(const [x,y] of [[138.6,310.8],[138.6,313.2],[148.8,313.8]])F(cyl(.35,.06,ink,10),x,y,ZP);
 L(133.8,315.4,133.8,322.8);L(133.8,322.8,140.2,322.8);L(163.6,315.4,163.6,322.8);L(157,322.8,163.6,322.8);{const t=k.plate([[-2.4,-1.1],[2.4,-1.1],[2.4,1.2]].map(p=>p.map(v=>v*U)),.05*U,k.mat(ink),0);F(t,142.8,322.7,ZP)}
 L(172,317.1,177.4,317.1);btn('menu',181.7,317.1,null,{m:keyD});PT('MENU',181.7,321.9,1.9);
 [['degauss','DEGAUSS',181.7,0],['under','UNDER\nSCAN',196.8,0],['cross','PULSE\nCROSS',211.8,0],['color','COLOR\nOFF',226.8,0],['check','SCREENS\nCHECK',196.8,1],['aspect','ASPECT',211.8,1],['area','AREA\nMARKER',226.8,1]].forEach(([id,l,x,d])=>{const y=d?317:306.9,n=l.includes('\n');btn(id,x,y,id);PT(l,x,y+(d?1:-1)*(n?5.7:4.6),1.6)});
 [246.3,261.7,276.6,291.9,306.8,322].forEach((x,i)=>{const l='ABCDEF'[i];btn('in'+l.toLowerCase(),x,312,'in'+l);PT(l,x,317.6,1.9);if(i%2==0){const x2=[261.7,291.9,322][i/2];PT('SLOT '+(i/2+1),(x+x2)/2,305,2.1);L(x,306.9,x2,306.9);L(x,306.9,x,308.6);L(x2,306.9,x2,308.6)}});
 L(246.3,319.9,246.3,322);L(322,319.9,322,322);L(246.3,322,271.6,322);L(296.4,322,322,322);PT('INPUT SELECT',284,322,2.1);
 {const g=new T.Group;g.add(ring(1.7,1.2,.4,dark));const q=k.screen(2.3*U,2.3*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=st.on===false?'#ff9d2e':'#46d95c';c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,341.6,311.7,ZP);P('powerlamp',g,{zoom:3})}
 btn('power',354.8,312,null,{w:10.6,h:8.6,m:keyD});L(341.6,304,341.6,309.4);L(341.6,304,345.4,304);PT('POWER',357.2,304.2,2.4);
 {const q=k.screen(3.8*U,3.8*U,64,(c,w,h)=>{c.fillStyle='#2a2b2d';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.arc(32,34,20,-PI/2+.55,PI*1.5-.55);c.moveTo(32,4);c.lineTo(32,30);c.stroke()});F(q,349.1,304.2,ZP+.03)}

 /* ---------- both sides: screws for the rack, vents and the recessed grip, page 27. The speaker sits behind the lower vents of the left side ---------- */
 for(const s of [-1,1]){const f=k.face(root,s<0?'front':'rear',s*196.8*U,0,0),S=(o,z,y,d=0)=>put(f,o,s<0?-z:z,H/2-y,d),v=[];
  for(const [z0,y0,y1] of [[133.9,17.5,71.4],[132.7,251.7,305.4]])for(let r=0;r<13;r++)for(let c=0;c<(r%2?28:29);c++)v.push([(s<0?-1:1)*(z0+(r%2?4.5:0)+c*9.02),H/2-(y0+r*(y1-y0)/12)]);put(f,many(v,disc(2.1),'#101112'),0,0,.12);
  for(const y of [41.3,281.8]){S(cyl(9.7,1.6,shell),67.8,y);S(ring(9.7,9,.2,dark),67.8,y,1.5);S(k.screw(6.3*U),67.8,y,1.6)}for(const [z,y] of [[107.6,41.3],[106,281.8],[392,281.8]])S(cyl(2.2,.12,blk,16),z,y);
  const g=new T.Group;g.add(k.frame(114.3*U,55.8*U,5*U,3*U,3*U,dark));put(g,box(104,46,.3,blk),0,0,.1);put(g,rb(93.5,33,.5,1.4,DK('#050506',.9),.1),0,-.4,.2);for(const q of [-1,1])put(g,rb(5.2,45,1.2,.6,dark,.2),q*49.4,0,.2);S(g,188.4,109.1);P('handle',g,{zoom:9});
  if(s<0){const p=new T.Group,q=[];for(const [x,y] of v)if(Math.hypot(x+185,H/2-y-279)<40)q.push([x+185,y-(H/2-279)]);p.add(many(q,disc(2.15),'#0a0b0c'));S(p,185,279,.16);P('speaker',p,{zoom:8})}}
 for(const s of [-1,1]){const f=k.face(root,s<0?'front':'rear',s*196*U,0,0);for(const y of [70.7,250.7])put(f,cyl(1.4,.2,blk,12),(s<0?-1:1)*17,H/2-y,0)}

 /* ---------- rear, page 6 ---------- */
 const GT=(s,x,y,h=2.4,o={})=>G(txt(s,h,{color:ld,...o}),x,y,Z2+.3),scr=(x,y,z=Z2,r=4)=>G(k.screw(r*U),x,y,z);
 for(const [x,y] of [[97,184.5],[97,274.7],[350,260],[350,282],[365.2,324],[30.6,324]])scr(x,y);for(const [x,y] of [[78,7],[316.7,7.3],[6.4,278.8],[387.9,278.8]])scr(x,y,Z1);G(cyl(2.4,.2,blk,16),197.3,7.5,Z1);
 {const v=[],add=(x0,x1,y,i)=>{for(let x=x0+(i%2?4.9:0);x<=x1;x+=9.98)v.push([x-W/2,H/2-y])};for(let i=0;i<20;i++)add(i<10?236.8:286.7,372,30+i*4.98,i);for(let i=0;i<10;i++){const y=246+i*4.96;add(126.6,292.4,y,i);add(326,342,y,i);v.push([(i%2?370.4:365.8)-W/2,H/2-y])}for(const y of [262,279,301])v.push([305.6-W/2,H/2-y]);put(RE,many(v,disc(2.5),'#101112'),0,0,Z2+.12);
  const l=[[278.8,20.5],[147,109.5],[346,160.5],[345.8,235],[146.6,234.3],[126.3,304],[196,304],[265.5,304.7]].map(([x,y])=>[x-W/2,H/2-y]);put(RE,many(l,disc(1.7),'#101112'),0,0,Z2+.12)}
 G(k.frame(103*U,92.4*U,.4*U,2.4*U,.4*U,ld),216.3,174.5);
 /* the small plan beside the slots */
 {const O=(p)=>{for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i];G(box(Math.abs(c-a)+.5,Math.abs(d-b)+.5,.08,k.mat(ld)),(a+c)/2,(b+d)/2,Z2+.05)}};O([[117,103.6],[121.6,103.6],[121.6,105.8],[126.6,105.8],[126.6,139],[121.6,139],[121.6,137],[117,137],[117,103.6]]);O([[127.4,103.6],[132,103.6],[132,105.8],[136.8,105.8],[136.8,139.2],[132,139.2],[132,137],[127.4,137],[127.4,103.6]]);O([[117,138],[121.6,138],[121.6,140.2],[126.6,140.2],[126.6,173.6],[121.6,173.6],[121.6,171.4],[117,171.4],[117,138]]);
  [['SLOT1',122,121.5],['SLOT2',132.2,124.5],['SLOT3',122,156]].forEach(([s,x,y])=>{const t=txt(s,2.8,{color:ld});t.rotation.z=PI/2;G(t,x,y,Z2+.3)})}
 /* REMOTE: 15 pins in three rows and two with 9 pins */
 {G(k.frame(47.4*U,59*U,.5*U,1*U,.4*U,ld),149,61);G(rb(47,3.8,.3,.6,k.mat(ld),0),149,33.5);GT('REMOTE',149,33.5,2.8,{color:'#eef0ef'});G(txt('MAKE/TRIGGER',2.4,{color:ld}),149,38.2,Z2+.3);
  const ds=(id,y,n)=>{const g=new T.Group;g.add(rb(28.6,12.4,1,.8,metD,.2));const d=k.dsub(19*U,11*U,n==15?0:9);put(g,d,0,0,.9);if(n==15)for(const [c,r,o] of [[5,1.9,0],[5,0,1.1],[5,-1.9,0]])for(let i=0;i<5;i++)put(g,cyl(.5,.5,gold,8),(i-2)*2.3+o-.4,r,4.75);for(const q of [-11.6,11.6]){put(g,k.cyl(2.4*U,4*U,met,{seg:6}),q,0,.8);put(g,cyl(1.3,.2,blk,16),q,0,4.7)}G(g,148.8,y);P(id,g,{zoom:4.5})};ds('trigger',46.4,15);ds('rs485in',65.2,9);ds('rs485out',81.6,9);
  scr(166.6,56,Z2,3.6);GT('RS-485',149,56.6);GT('IN',129.2,64.8);GT('OUT',129,81.6);const b=(x0,y0,x1,y1)=>G(box(Math.abs(x1-x0)+.4,Math.abs(y1-y0)+.4,.08,k.mat(ld)),(x0+x1)/2,(y0+y1)/2,Z2+.05);b(129.2,56.5,143.8,56.5);b(154.8,56.5,161.6,56.5);b(129.2,56.5,129.2,62.6);b(129.2,67,129.2,79.4);b(129.2,84,129.2,88);b(129.2,88,133.6,88);b(166.8,61,166.8,88);b(164,88,166.8,88)}
 /* main power switch and AC inlet */
 {G(k.frame(30*U,43.4*U,.5*U,1.2*U,.4*U,ld),97,211.7);G(rb(30,4.6,.3,.8,k.mat(ld),0),97,231.6);GT('MAIN POWER',97,231.6,2.8,{color:'#eef0ef'});
  const s=new T.Group;s.add(rb(18.2,34.4,1.6,1.4,blk,.4));const a=rb(10.4,14,3,.8,keyD,.4),b=rb(10.4,14,3,.8,keyD,.4);a.rotation.x=.2;b.rotation.x=.2;put(s,a,0,6.4,.6);put(s,b,0,-6.4,2.6);const i1=box(1.1,4.4,.1,ink),i2=ring(2,1.6,.1,k.mat(ink));i1.rotation.x=i2.rotation.x=.2;put(s,i1,0,6.4,3.75);put(s,i2,0,-6.4,5.7);G(s,97,210.2);P('mains',s,{zoom:4.5});
  const g=new T.Group;g.add(rb(38.8,27.2,1,4,dark,.3));const sh=(w,h,c)=>[[-w/2,-h/2+1.5],[-w/2+1.5,-h/2],[w/2-1.5,-h/2],[w/2,-h/2+1.5],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c]].map(p=>p.map(v=>v*U));put(g,k.plate(sh(35.4,23.8,6.4),2.6*U,dark,.3*U),0,0,.8);put(g,k.plate(sh(24.6,16.2,5.4),.3*U,blk,0),0,0,3.3);for(const [x,y] of [[-7,-1.8],[0,2.2],[7,-1.8]])put(g,box(2,4.4,3,met),x,y,3.2);G(g,97,252.6);P('acin',g,{zoom:5})}

 /* ---------- input card slots. A plate has a screw tab at the top left and at the bottom right, and a bent edge beside each tab. x and y from the corner of the plate ---------- */
 const outline=[[0,12.5],[2.2,12.5],[2.2,.8],[3,0],[20.4,0],[21.2,.8],[21.2,11.4],[22.2,12.4],[23.2,11.4],[23.2,9.6],[42,9.6],[42,12.5],[43,12.5],[43,139.8],[41.2,139.8],[41.2,151.4],[40.4,152.2],[23,152.2],[22.2,151.4],[22.2,141],[21.2,140],[20.2,141],[20.2,142.7],[1.3,142.7],[1.3,139.8],[0,139.8]];
 const SL=[[21.6,15.3],[65.3,15.3],[21.6,160.2]],mk=(m,c)=>{const g=new T.Group;g.add(k.plate(outline.map(([x,y])=>[(x-21.5)*U,(76.1-y)*U]).reverse(),1.2*U,m,.15*U));for(const [x,y] of [[32.6,10.3],[10.8,142]])put(g,rb(18.4,1.4,11,.3,m,.1),x-21.5,76.1-y,0);for(const [x,y] of [[14.5,4.3],[28.5,148.4]])put(g,k.screw(3.9*U),x-21.5,76.1-y,1.2);return g};
 SL.forEach(([x,y])=>{G(box(43.6,128,.2,blk),x+21.5,y+76.1,Z2+.05);const g=mk(plate);G(g,x+21.5,y+76.1,Z2+.1);P('slots',g,{zoom:9});k.extra('cards',g,true)});
 const card=(id,i)=>{const [x,y]=SL[i],g=new T.Group,p=mk(plate);g.add(p);G(g,x+21.5,y+76.1,Z2+.1);P(id,p,{zoom:8});k.extra('cards',g);
  const C=(o,x,y,z=1.2)=>put(g,o,x-21.5,76.1-y,z),t=(s,x,y,h=2.1,bg)=>{if(bg!==0)C(box(s.split('\n').reduce((a,b)=>Math.max(a,b.length),0)*h*.66+1,h*1.25*s.split('\n').length,.06,plate),x,y,1.27);C(txt(s,h,{color:ld}),x,y,1.4)},ln=(x0,y0,x1,y1)=>C(box(Math.abs(x1-x0)+.45,Math.abs(y1-y0)+.45,.06,k.mat(ld)),(x0+x1)/2,(y0+y1)/2,1.21),fr=(x0,y0,x1,y1)=>{ln(x0,y0,x1,y0);ln(x0,y1,x1,y1);ln(x0,y0,x0,y1);ln(x1,y0,x1,y1)};
  const bnc=(pid,x,y)=>{const b=new T.Group;b.add(ring(6.6,4.9,.8,metD));put(b,cyl(4.8,11,met),0,0,0);put(b,cyl(3.9,.2,blk),0,0,10.95);put(b,ring(2.1,1.5,.5,k.mat('#e8ebea')),0,0,11);put(b,cyl(.7,.9,gold,12),0,0,11);const q=cyl(1,11.8,met,12);q.rotation.x=-PI/2;put(b,q,0,-5.9,7.6);C(b,x,y);P(pid,b,{zoom:4.5})};
  const rca=(pid,x,y)=>{const b=new T.Group;b.add(cyl(5.4,1.2,metD));put(b,cyl(4.1,8,met),0,0,0);put(b,cyl(3.4,.3,k.mat('#e8ebea')),0,0,7.9);put(b,cyl(1.6,.2,blk,16),0,0,8.2);C(b,x,y);P(pid,b,{zoom:4})},sc=(x,y)=>C(k.screw(3*U),x,y),ho=(x,y)=>C(cyl(1.1,.1,blk,12),x,y);
  return {C,t,ln,fr,bnc,rca,sc,ho}};
 /* video input card IF-C01PNG in SLOT 1, page 7 */
 {const c=card('cardvideo',0),A=15.6,B=32.4;c.fr(6.5,18,40.4,35.5);c.fr(6.5,38.5,40.4,77.4);c.fr(6.5,79.7,40.4,97.5);c.fr(6.5,103,35.6,132.6);
  for(const [id,y,l,o] of [['video1',26.6,'VIDEO 1',9.1],['video2',47.5,'VIDEO 2',9],['vsync',88.7,'EXT.SYNC',9]]){c.bnc(id,A,y);c.bnc(id,B,y);c.t(l,24,y-8.8,2.2);c.t('IN',A,y+9,1.9);c.t('OUT',B,y+9,1.9);c.ho(24,y-5.6);c.sc(24,y+7)}
  {const g=new T.Group;g.add(ring(5.9,4.6,1.6,met));put(g,cyl(4.6,.4,blk),0,0,.4);for(const [x,y] of [[-1.6,1.9],[1.6,1.9],[-2.2,-1],[2.2,-1]])put(g,cyl(.5,.3,'#000',8),x,y,.75);put(g,box(1.6,2.6,.8,dark),-2.6,0,.7);c.C(g,14,68);P('yc',g,{zoom:4});c.sc(23,68);c.t('Y/C IN',32.4,68,1.9)}
  for(const [id,y] of [['vaudio',111],['vaudio',125]]){c.rca(id,14.3,y);c.rca(id,27.9,y)}c.sc(21,117.7);c.t('IN',14,117.7,1.9);c.t('OUT',28,117.7,1.9);c.t('AUDIO 1',21,103,2.2);c.t('AUDIO 2',21,132.6,2.2)}
 /* component and RGB card IF-C01COMG in SLOT 2, page 7 */
 {const c=card('cardcomp',1),A=15.8,B=32.6;[['comp',26.5,'G/Y'],['comp',47.3,'B/PB/B-Y'],['comp',67.8,'R/PR/R-Y'],['csync',88.3,'HD/CS'],['csync',108.8,'VD']].forEach(([id,y,l])=>{c.fr(6.5,y-8.6,40.8,y+8.8);c.bnc(id,A,y);c.bnc(id,B,y);c.t(l,24.4,y-8.6,2.2);c.t('IN',A,y+8.8,1.9);c.t('OUT',B,y+8.8,1.9);c.ho(24.4,y-5.4);c.sc(24.4,y+6.8)});
  c.fr(6.5,120.4,36,135.4);c.rca('caudio',14.4,127.5);c.rca('caudio',28.1,127.5);c.t('AUDIO',21,120.4,2.2);c.t('IN',14.2,135.4,1.9);c.t('OUT',28.2,135.4,1.9);c.sc(21.2,134.4)}
 /* HD SDI card IF-C51HSDG in SLOT 3, page 9 */
 {const c=card('cardhd',2);c.C(k.frame(31.4*U,6.8*U,.3*U,.6*U,.3*U,ld),21.4,18.2);c.fr(7,26.5,36.6,67.2);c.t('E.AUDIO\nHD SDI 1',21.5,26.8,2.2);c.bnc('hdin',21.2,38.3);c.bnc('hdout',21.2,58.2);c.t('IN',7,38.6,1.9);c.t('OUT',7,59,1.9);c.ln(10.6,38.4,13.4,38.4);c.ln(10.6,38.4,10.6,57.8);c.ln(10.6,57.8,13.4,57.8);{const t=k.plate([[-1.7,1.6],[0,-1.7],[1.7,1.6]].map(p=>p.map(v=>v*U)).reverse(),.06*U,k.mat(ld),0);c.C(t,10.6,48,1.24)}c.sc(29.7,48.2);
  c.fr(6.4,116.8,25.6,132);c.rca('haudio',13.9,124.6);c.t('AUDIO',14,116.8,2.2);c.t('MONITOR\nOUT',25.8,124.4,1.9);c.sc(21,131.6)}

 /* ---------- wide mask, pages 10 and 27: covers the tube down to a 331 x 183 mm window, held by two screws on each side ---------- */
 {const g=new T.Group,m=DK('#26272a',.65);g.add(holed(393,266,0,.6,363,197.4,1.8,m,3,2,.3));put(g,k.frame(372*U,234.6*U,.4*U,2*U,.3*U,blk),.2,.4,1.8);const fu=funnel([0,.6,363,197.4],1.8,[0,.6,331,183],-8.6,DK('#1b1c1e',.7));g.add(fu);for(const s of [-1,1]){put(g,rb(1.2,264,17,.2,m,.05),s*197,0,-15.4);const f=k.face(g,s<0?'front':'rear',s*197.6*U,0,0);for(const y of [70.7,250.7])put(f,k.screw(3*U),(s<0?-1:1)*13,159.6-y,0)}
  F(g,W/2,159.6,-3.4);P('mask',g,{zoom:13,n:[0,0,1]});k.extra('mask',g)}
}
