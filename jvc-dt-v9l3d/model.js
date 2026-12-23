/* 3D model of the JVC DT-V9L3D. Sizes in mm, measured from the front, side, rear and bottom drawings on page 22 of JVC's instructions
   LCT2529-001A-H. The front panel and the speaker side follow page 6, the rear page 8, the foot plate page 5. Colours come from product photos. */
const U=1/28;
function buildMon(k){
 const T=k.T,PI=Math.PI,W=222.4,H=176,Y0=-H/2,BAR=149.8,ZB=-9.1;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#2a2b2f',.6),pan=DK('#1b1c1e',.62),dark=DK('#131415',.6),blk=DK('#0a0b0c',.75),stand=DK('#151617',.95),key=DK('#7f837f',.45),keyD=DK('#222427',.5),box2=DK('#1a1b1d',.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#777d7f',{metalness:.7,roughness:.4}),scr=k.mat('#2b2d2f',{metalness:.5,roughness:.45}),gold=k.mat('#d9b45a',{metalness:.85,roughness:.3}),ink='#e1e4e3';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0);
 /* F: x and y from the left top of the front view. R: x and y from the left top of the rear view. z: depth from the front */
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z+(y>BAR?ZB:0)),R=(o,x,y,z)=>put(RE,o,x-110.7,H/2-y,z);
 const txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),FT=(s,x,y,h=1.9,o)=>F(txt(s,h*1.08,o),x,y,.95),Z1=28,Z2=98.9,Z3=116.2,P=(id,o,q)=>k.part(id,o,q),RT=(s,x,y,h=2,z=Z2)=>R(txt(s,h),x,y,z+.25);
 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=12)=>new T.CircleGeometry(r*U,s),HOLE='#030304';
 const holes=(pts,r,z)=>RE.add(many(pts.map(([x,y])=>[x-110.7,H/2-y,z+.06]),disc(r),HOLE));

 /* ---------- body: frame with a recess for the panel ---------- */
 const ox=111.25,oy=80.05,ow=201.9,oh=118.5,sx=113.2,sy=80.05,sw=195,sh=117,STR=15,BAND=145;
 F(rb(W,H,Z1-14,3,body,.8),W/2,H/2,-Z1);
 {const s=new T.Shape,a=W/2*U,r=2.4*U,t=H/2*U,lo=(H/2-BAR)*U;s.moveTo(-a,lo);s.lineTo(a,lo);s.lineTo(a,t-r);s.absarc(a-r,t-r,r,0,PI/2);s.lineTo(-a+r,t);s.absarc(-a+r,t-r,r,PI/2,PI);s.lineTo(-a,lo);
  const h=new T.Path,cx=(ox-W/2)*U,cy=(H/2-oy)*U,w=ow/2*U,q=oh/2*U;h.moveTo(cx-w,cy-q);h.lineTo(cx-w,cy+q);h.lineTo(cx+w,cy+q);h.lineTo(cx+w,cy-q);h.closePath();s.holes.push(h);F(k.ext(s,12.8*U,body,.3*U),W/2,H/2,-14)}
 /* the strip above and the band under the panel stand 1 mm proud, the control panel lies 9 mm deep (side view) */
 F(rb(W,STR,14,2.2,body,.6),W/2,STR/2,-14);F(rb(W,BAR-BAND,14,1.4,body,.6),W/2,(BAR+BAND)/2,-14);F(rb(W,H-BAR,5,2,body,.4),W/2,(H+BAR)/2,-5);
 {const zf=-1.6,zb=-10,o=[[ox-ow/2,oy-oh/2],[ox+ow/2,oy-oh/2],[ox+ow/2,oy+oh/2],[ox-ow/2,oy+oh/2]],i=[[sx-sw/2,sy-sh/2],[sx+sw/2,sy-sh/2],[sx+sw/2,sy+sh/2],[sx-sw/2,sy+sh/2]],v=[];const q=(a,z)=>[(a[0]-W/2)*U,(H/2-a[1])*U,z*U];for(let n=0;n<4;n++){const m=(n+1)%4,A=q(o[n],zf),B=q(o[m],zf),C=q(i[n],zb),D=q(i[m],zb);v.push(...A,...C,...B,...B,...C,...D)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,blk);e.material=e.material.clone();e.material.side=T.DoubleSide;FR.add(e)}
 F(box(ow,oh,1,blk),ox,oy,-13);
 {const s=k.screen(sw*U,sh*U,1280,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{off:false,sync:true}));F(s,sx,sy,-10);P('screen',s,{zoom:W*U*1.05,n:[0,0,1]})}
 {const g=new T.Group;FR.add(g);for(const x of [6,W-5.4])for(const y of [19,141]){put(g,ring(2,1.4,.4,metD),x-W/2,H/2-y,-1.2);put(g,cyl(1.4,.1,blk,16),x-W/2,H/2-y,-1.17)}P('filter',g,{zoom:9,n:[0,0,1]})}
 {const g=new T.Group;g.add(rb(45.4,4.3,1.4,2.1,DK('#c9cfca',.35),.3));const q=k.screen(43.4*U,2.9*U,128,(c,w,h,st)=>{c.fillStyle=st.tally||'#b9c0ba';c.fillRect(0,0,w,h)});put(g,q,0,0,1.45);F(g,114.1,7,0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 6 ---------- */
 const barY=(H+BAR)/2;F(rb(203.3,24,.9,1,pan,.2),111.1,162,0);
 for(const s of [-1,1]){const g=new T.Group;put(g,rb(8,22.8,8.8,1.4,body,.8),0,0,0);put(g,rb(5.6,19.4,.3,1,blk,.1),s<0?-.2:.2,0,8.7);F(g,s<0?5.3:217.3,162.7,0)}
 for(const x of [46.6,176])F(box(11,.9,.3,dark),x,150.3,.9);for(const x of [28.7,193.9])F(cyl(.75,.3,dark,16),x,150.3,.9);
 /* knobs */
 [['phase','PHASE'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST']].forEach(([id,l],i)=>{const x=19.6+i*18,y=161.6,g=new T.Group;g.add(k.tube(5.6*U,4.4*U,0,7.6*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,6.4,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.1,Math.sin(a)*5.1,3.4)}put(g,cyl(4.1,.4,DK('#25272a',.4)),0,0,7.5);put(g,cyl(.75,.2,ink,16),0,2.3,7.95);F(ring(6.1,5.7,.12,dark),x,y,.9);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-135+q*27)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,.9)}FT(l,x+2,y+9.6,1.8);
  const G=k.screen(2.8*U,2.8*U,48,(c,w,h)=>{c.fillStyle='#1b1c1e';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==2?8:15,0,7);c.stroke();if(i==3){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==2)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==1)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x-5.8,y+9.6,.95)});
 /* buttons 7.2 x 5.6 mm; the lamp behind a button lights green on the photos */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||6.4,h=o.h||4.8;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.6*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,1.3,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#7dff6a':'#838883';c2.fillRect(0,0,a,b)});put(c,q,0,0,1.35)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,1.36)}F(g,x,y,.9);P(id,c,{press:1,zoom:3.6})};
 btn('left',90.1,161.6,null,{m:keyD,tri:PI});btn('up',103.2,156.1,null,{m:keyD,tri:PI/2});btn('down',103.2,167,null,{m:keyD,tri:-PI/2});btn('right',116.2,161.6,null,{m:keyD,tri:0});
 FT('MUTING',104.6,160.9,1.7);FT('VOL. -',89.8,166.2,1.7);FT('VOL. +',116.8,166.2,1.7);F(cyl(.3,.1,ink,8),98.2,167,.9);for(const y of [160.6,162.6])F(cyl(.3,.1,ink,8),85,y,.9);
 {const q=k.screen(2.6*U,2.4*U,48,(c,w,h)=>{c.fillStyle='#1b1c1e';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(4,16);c.lineTo(12,16);c.lineTo(24,6);c.lineTo(24,38);c.lineTo(12,28);c.lineTo(4,28);c.closePath();c.moveTo(4,4);c.lineTo(44,40);c.moveTo(44,4);c.lineTo(4,40);c.stroke()});F(q,98.3,160.9,.95)}
 const LN=(x0,y0,x1,y1,w=.35)=>F(box(Math.max(w,Math.abs(x1-x0)),Math.max(w,Math.abs(y1-y0)),.06,ink),(x0+x1)/2,(y0+y1)/2,.92);
 LN(84.5,151.6,121,151.6);LN(84.5,172,121,172);LN(84.5,151.6,84.5,172);LN(121,151.6,121,172);LN(121,167,126.4,167);
 [['check','SCR.CHK.','check',0,0],['dynamic','DYNAMIC','dynamic',1,0],['marker','MARKER','marker',2,0],['menu','MENU',null,0,1],['wfm','W. F. M.','wfm',1,1],['video','','inVIDEO',2,1]].forEach(([id,l,q,i,r])=>{const x=130.2+i*13,y=r?167:156.1;btn(id,x,y,q,id=='menu'?{m:keyD}:{});if(l)FT(l,x,y+4.6,1.6)});FT('VIDEO/COMPO.',169.3,168.4,1.6);
 btn('sdi1',169.4,161.6,'inSDI1');btn('sdi2',182.4,161.6,'inSDI2');FT('SDI 1',169.4,157,1.6);FT('SDI 2',182.4,157,1.6);
 /* frame around the input buttons */
 LN(163.4,154.3,187.8,154.3);LN(163.4,154.3,163.4,162.9);LN(150.2,162.9,163.4,162.9);LN(150.2,162.9,150.2,171.7);LN(150.2,171.7,178,171.7);LN(187.8,154.3,187.8,166.4);LN(180.5,166.4,187.8,166.4);{const b=box(6,.35,.06,ink);b.rotation.z=1.13;F(b,179.2,169.1,.92)}
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.4,.9,.4,dark));const q=k.screen(1.8*U,1.8*U,24,(c,w,h,st)=>{c.fillStyle='#131415';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,.9);P(id,g,{zoom:3})};
 led('powerlamp',196.2,156.3,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');led('dclamp',196.2,167.3,()=>'#3a3d3e');FT('DC',196,163.8,1.9);LN(198.4,155,201.4,155,.25);
 btn('power',205.9,161.7,null,{w:9.4,h:6.8,m:keyD});
 {const q=k.screen(6*U,2.3*U,96,(c,w,h)=>{c.fillStyle='#1b1c1e';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(20,20,11,-PI/2+.6,PI*1.5-.6);c.moveTo(20,4);c.lineTo(20,18);c.moveTo(48,33);c.lineTo(58,5);c.moveTo(78,6);c.lineTo(78,32);c.stroke()});F(q,206.2,155,.95)}

 /* ---------- rear box ---------- */
 R(rb(219,164,Z2-Z1,1.8,box2,.6),110.7,93.2,Z1);
 /* carry handle: 9 mm high and 25 mm deep, z 50.8 to 75.8 in the side view */
 {const g=new T.Group,prof=[[-12.5,0],[12.5,0],[11,8],[9.6,9],[-9.6,9],[-11,8]].map(p=>p.map(v=>v*U)),e=(w,x)=>{const q=k.plate(prof,w*U,dark,.6*U),h=new T.Group;h.rotation.y=PI/2;h.add(q);put(g,h,x-w/2,0,0)};e(31.3,-87);e(31.3,87.3);put(g,rb(143.4,6.4,18,1,dark,.4),.3,4.6,-9);for(const y of [1.8,4.4,5.9])put(g,box(143,.35,.2,blk),.3,y,9.05);for(const x of [-52,52]){const c=cyl(3.4,.4,scr);c.rotation.x=-PI/2;put(g,c,x,7.8,0)}R(g,110.7,11.2,63.3);P('handle',g,{zoom:7,n:[0,.6,1]})}
 /* side with POWER, drawn on page 22: two groups of holes, a ring and a screw */
 {const f=k.face(root,'rear',109.5*U,0,0),l=[];for(const y0 of [23.7,146.4])for(let r=0;r<6;r++)for(let c=0;c<7;c++)l.push([43.6+c*7+(r%2)*3.5,H/2-y0-r*3.47,.06]);put(f,many(l,disc(1.7),HOLE),0,0,0);
  put(f,ring(7.3,7,.12,metD),42.9,H/2-53.2,0);put(f,cyl(5,.3,dark),42.9,H/2-53.2,0);put(f,ring(7.3,7,.12,metD),42.9,H/2-133.7,0);put(f,k.screw(4.6*U,scr),42.9,H/2-133.7,0);for(const [z,y] of [[33.9,23.1],[38.1,29],[38.1,148.3],[33.8,164.1]])put(f,ring(1.4,.8,.2,metD),z,H/2-y,0);
  /* side with the speaker, page 6: measured against the screw, which has the same size on both sides */
  const q=k.face(root,'front',-109.5*U,0,0),s=new T.Group,sp=[];for(let c=0;c<8;c++)for(let r=0;r<5;r++)sp.push([-41-c*3.5,H/2-77-r*7-(c%2)*3.6,.1]);s.add(rb(29,36,.05,1,box2,0));s.children[0].position.set(-53.2*U,(H/2-92.8)*U,0);s.add(many(sp,disc(1.6),HOLE));q.add(s);P('speaker',s,{zoom:4.5,at:[-53.2*U,(H/2-92.8)*U,0]});
  const v=[];for(let r=0;r<6;r++)for(let c=0;c<7;c++){const z=43.6+c*7+(r%2)*3.5;if(z>60&&z<79)v.push([-z,H/2-146.4-r*3.47,.06])}put(q,many(v,disc(1.7),HOLE),0,0,0);
  put(q,ring(7.3,7,.12,metD),-42.7,H/2-133.7,0);put(q,k.screw(4.6*U,scr),-42.7,H/2-133.7,0);put(q,ring(1.4,.8,.2,metD),-38.1,H/2-148.6,0);
  const e=new T.Group;e.add(ring(6.2,4.3,1,met));put(e,ring(4.3,1.9,.8,dark),0,0,0);put(e,cyl(1.9,.1,blk,20),0,0,.05);put(q,e,-51.5,H/2-152,0);P('phones',e,{zoom:3.6});put(q,txt('EARPHONE',1.9),-51.5,H/2-144.1,.2)}
 /* underside, page 22: tripod holes, rubber-foot circles, two recesses */
 {const b=k.face(root,'bottom',0,-H/2*U+.8*U,0),B=(o,x,z)=>put(b,o,x-110.4,z-0,0);b.rotation.x;const g=new T.Group;for(const [x,z,r] of [[81.2,65,5],[97.3,65,3.7]]){const h=new T.Group;h.add(ring(r+.4,r,.4,metD));put(h,cyl(r,.1,blk,24),0,0,.05);put(g,h,x-110.4,-z,0)}b.add(g);P('tripod',g,{zoom:7,at:[-21*U,-65*U,0]});
  const q=(o,x,z)=>put(b,o,x-110.4,-z,0);for(const x of [13.7,206.8])for(const z of [39.9,86.6]){q(ring(5.7,5.3,.15,metD),x,z);q(cyl(1.6,.1,blk,16),x,z)}q(ring(8.5,8.1,.15,metD),96.3,39.4);q(k.screw(4.4*U,scr),96.3,39.4);for(const [a,c] of [[21.4,71.3],[108,197.5]])q(k.frame((c-a)*U,63.8*U,3*U,.4*U,.1*U,metD),(a+c)/2,62.8)}
 /* fan holes */
 {const c=[31.1,29.9],a=[],b=[];for(let i=0;i<14;i++){const t=i*2*PI/14,u=t+PI/14;a.push([c[0]+Math.sin(t)*11.5,c[1]-Math.cos(t)*11.5]);b.push([c[0]+Math.sin(u)*7.8,c[1]-Math.cos(u)*7.8])}holes(a,2.05,Z2);holes(b,1.3,Z2)}
 {const l=[];for(let r=0;r<4;r++)for(let i=0;i<5;i++)l.push([(r%2?178.2:174.7)+i*7,155+r*3.5]);holes(l,1.8,Z2)}
 const screw=(x,y,r=4,z=Z2)=>R(k.screw(r*U,scr),x,y,z);for(const [x,y] of [[9.7,20.9],[38,58.7],[38.9,127.5],[9.7,162.5],[192.3,30.4],[192.3,57.3],[189.2,99.6],[189.2,117.4]])screw(x,y);
 for(const [x,y] of [[26,75.3],[26,125.3],[19.1,17.9],[43,41.8]]){R(ring(x==26?2.8:2.1,1.6,.7,metD),x,y,Z2);R(cyl(1.6,.1,blk,16),x,y,Z2+.02)}
 R(k.frame(10.1*U,69.8*U,1.4*U,.35*U,.15*U,DK('#33363a',.6)),49.6,88.1,Z2);
 for(const [x,y,s] of [[51.6,21.6,1],[170,21.6,-1],[51.6,139.6,1],[170,139.6,-1]]){R(rb(9.4,13,.7,1.2,box2,.15),x,y,Z2);screw(x-s*.6,y+(y<50?-.7:-1.7),4,Z2+.7)}
 /* sockets, page 8 */
 const bnc=(id,x,y,m=met)=>{const g=new T.Group;g.add(ring(7,4.7,.8,metD));put(g,cyl(4.7,10.4,m),0,0,0);put(g,cyl(3.7,.2,blk),0,0,10.3);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,10.4);put(g,cyl(.6,.9,gold,12),0,0,10.3);const p=cyl(1,11.6,m,12);p.rotation.x=PI/2;put(g,p,0,5.8,6.4);R(g,x,y,Z2);P(id,g,{zoom:4.5})};
 for(const [x,w] of [[181.9,1],[202.8,1]])R(rb(14,32,.8,6.8,metD,.1),x,43.85,Z2);
 bnc('vidin',181.9,34.9);bnc('vidout',202.8,34.9);bnc('compin',181.9,52.8);bnc('compin',202.8,52.8);bnc('sdiout',181.9,90.7,gold);bnc('sdiin1',181.9,108.6,gold);bnc('sdiin2',181.9,126.7,gold);for(const [x,y] of [[176.7,43.8],[197.7,43.8],[185.1,77],[199.1,77]])screw(x,y,3.5,Z2+.8);
 R(rb(39.4,11.6,.8,5.6,metD,.1),192.1,70,Z2);const rca=(id,x)=>{const g=new T.Group;g.add(cyl(5.8,1,metD));put(g,cyl(4.2,6.4,met),0,0,0);put(g,cyl(3.4,.3,blk),0,0,6.3);put(g,cyl(1.6,.2,k.mat('#111'),16),0,0,6.7);R(g,x,70,Z2);P(id,g,{zoom:4.5})};rca('audioin',178.1);rca('monout',192.1);rca('monout',206.1);
 {const g=new T.Group;g.add(rb(11.2,32,1,1.8,metD,.2));const d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1);for(const y of [-12.4,12.4])put(g,k.cyl(2.5*U,2.6*U,met,{seg:6}),0,y,.8);R(g,202.8,99.7,Z2);P('rs232',g,{zoom:4.2})}
 {const g=new T.Group;g.add(rb(16.2,15.6,.9,.6,metD,.1));put(g,box(10.6,8.6,.3,blk),.6,0,.8);put(g,box(1.8,6,.2,blk),-5.4,0,.8);for(let q=0;q<8;q++)put(g,box(3.6,.45,.2,gold),2.2,-3.6+q*1.03,1.05);R(g,202.8,132.9,Z2);P('remote',g,{zoom:4.2})}
 /* POWER side, page 8 */
 {const s=new T.Group;s.add(rb(16.7,22.9,1.2,.8,dark,.3));const n=rb(9.8,14.2,3.4,.8,blk,.4);n.rotation.x=-.14;put(s,n,.1,.7,.8);put(s,ring(1.6,1.3,.1,k.mat(ink)),.1,-3.2,4.45);put(s,box(3,.5,.1,ink),.1,5,3.7);R(s,21.5,58.8,Z2);P('mains',s,{zoom:4});
  const g=new T.Group;g.add(rb(23.8,33.2,1.6,1.4,dark,.3));put(g,k.plate([[-7.9,12],[2.8,12],[7.9,7.4],[7.9,-7.4],[2.8,-12],[-7.9,-12]].map(p=>p.map(v=>v*U)).reverse(),.3*U,DK('#2a2c2e',.5),0),0,0,1.6);for(const [x,y] of [[-2,7],[2,0],[-2,-7]])put(g,box(4,1.9,4,met),x,y,1);R(g,26,100.3,Z2);P('acin',g,{zoom:4.4});
  const n2=new T.Group;n2.add(rb(8.5,9.8,.9,.8,dark,.2));put(n2,rb(6,7.8,2.4,.6,keyD,.3),0,0,.6);R(n2,20.6,136.2,Z2);P('dcswitch',n2,{zoom:3.6});
  const d=new T.Group;d.add(rb(25.3,23.5,1.2,1.2,met,.2));put(d,k.xlr(4,{r:8.1*U,male:1,a:PI/4}),0,0,1.1);put(d,k.screw(2.6*U,scr),-9.4,7.9,1.2);put(d,k.screw(2.6*U,scr),8.6,-8.4,1.2);R(d,27.1,157.5,Z2);P('dcin',d,{zoom:4.2})}
 /* lettering and lines, page 8 */
 const ln=(x0,y0,x1,y1)=>R(box(Math.max(.35,Math.abs(x1-x0)),Math.max(.35,Math.abs(y1-y0)),.05,ink),(x0+x1)/2,(y0+y1)/2,Z2+.06);
 RT('POWER',22,43.6,2.6);RT('AC IN',9,101.6,2.2);RT('DC',8.4,133.9,2.6);RT('ON',12.6,137.4,1.8);RT('OFF',13,140.8,1.8);RT('DC IN',26.6,143.5,2);
 ln(4.8,41,20,41);ln(4.8,41,4.8,129.6);ln(4.8,129.6,33,129.6);ln(41.4,47,41.4,119);ln(4.8,131.2,33,131.2);ln(4.8,131.2,4.8,172.3);ln(4.8,172.3,43,172.3);ln(43,134.5,43,172.3);
 RT('VIDEO/COMPONENT',193,20.8,2.7);RT('IN',185.6,24.8,2);RT('OUT',207,24.8,2);RT('Y/',171,32.4,2);RT('VBS',171,35.6,2);RT('PB',171,51,2);RT('IN',171,54.4,2);RT('PR',213.6,51,2);RT('IN',213.6,54.4,2);
 ln(168.4,29.8,168.4,61);ln(217.2,20.8,217.2,61);ln(211,20.8,217.2,20.8);RT('MONITOR OUT',199,63.2,1.7);RT('IN',174,79,1.9);RT('OUT2',192,81.6,1.8);RT('OUT1',206.6,81.6,1.8);RT('AUDIO',215,80,2.3);
 RT('SWITCHED',170.8,84.4,1.4);RT('OUT',171,87,1.9);RT('IN 1',172.6,102.4,2);RT('IN 2',172.6,120.4,2);ln(168.9,89,168.9,109.6);ln(172.6,104.4,172.6,118.4);ln(168.9,109.6,172.6,109.6);RT('E. AUDIO',185.6,140.6,2);RT('HD/SD SDI',185.6,144.4,2);
 {const q=k.screen(21*U,3.6*U,256,(c,w,h)=>{c.fillStyle='#e9eceb';c.fillRect(0,0,w,h);c.fillStyle='#141516';c.font='700 '+h*.56+'px Barlow,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('with LEVEL METER',w/2,h*.54)});R(q,181.6,149.6,Z2+.1)}
 RT('RS-232C',202.8,118.6,2);RT('MAKE/TRIGGER',205.8,144,1.9);RT('REMOTE',206.6,149.6,2.6);ln(195,83,195,149.6);ln(216.8,83,216.8,149.6);ln(195,83,216.8,83);ln(195,149.6,198,149.6);ln(215.2,149.6,216.8,149.6);

 /* ---------- raised plate with vents, VESA holes and battery holes ---------- */
 R(rb(109.7,132.6,Z3-Z2,1,box2,.4),110.85,79.7,Z2);
 {const st=(x,a,b)=>R(rb(4,b-a,.1,1.9,'#050506',0),x,(a+b)/2,Z3);[68.2,77.7,87.2,96.7,125,134.5,144,153.4].forEach((x,i)=>{const o=i==0||i==7;st(x,13.8,57.3);st(x,78.7,o?110:126.5);if(o)st(x,118,126.5)});
  const hs=(g,l)=>l.forEach(([x,y])=>{const o=new T.Group;o.add(ring(2.4,1.9,.2,metD));put(o,cyl(1.9,.1,blk,14),0,0,.05);put(g,o,x-110.7,H/2-y,Z3)});
  const v=new T.Group;RE.add(v);hs(v,[[61,20.9],[160.6,20.9],[61,120.6],[160.6,120.6],[73.4,63.3],[148.7,63.3],[73.6,137.4],[148.7,137.4]]);P('vesa',v,{zoom:8,at:[0,9*U,Z3*U]});
  const b=new T.Group;RE.add(b);for(const [x,y,l,s] of [[106.9,17.9,'3',-1],[106.9,30.8,'2',-1],[110.5,63.5,'1',1],[123.8,72.7,'4',1],[106.9,77.7,'3',-1],[106.9,90.7,'2',-1],[110.5,123.3,'1',1],[123.8,132.5,'4',1]]){hs(b,[[x,y]]);put(b,txt(l,3),x-110.7+s*5,H/2-y,Z3+.2)}P('batholes',b,{zoom:8,at:[0,13*U,Z3*U]});
  const lo=new T.Group;RE.add(lo);hs(lo,[[65.9,114.1],[155.7,114.1],[65.9,131],[155.7,131]]);
  const l=new T.Group;l.add(rb(3.1,7,.3,.6,metD,.05));put(l,rb(2.2,6,.1,.4,blk,0),0,0,.3);R(l,110,48.2,Z3);P('security',l,{zoom:3.2});
  for(const s of ['front','rear']){const x=(s=='rear'?1:-1),f=k.face(root,s,x*55.05*U,0,0),l=[];for(const y0 of [26.6,89.4])for(let i=0;i<5;i++){l.push([x*105.4,H/2-y0-i*10]);l.push([x*110.3,H/2-y0-5-i*10])}put(f,many(l,disc(2.1),HOLE),0,0,.06)}}

 /* ---------- stand in the higher position, pages 5 and 22 ---------- */
 {const g=k.group(root,0,0,0),sr=(o,x,y,z)=>{const q=new T.Group;q.rotation.y=PI;q.add(o);put(g,q,-(x-110.7),H/2-y,-z)};
  sr(rb(109.6,25,2.6,2,stand,.4),110.7,158.8,99);sr(rb(105.6,34,2.4,1,stand,.3),110.7,162.5,99);for(let i=0;i<8;i++)sr(rb(5.3,28,.1,2.6,blk,0),77.4+9.5*i,163.2,101.62);for(const x of [65.8,155.8])for(const y of [151.3,168.2]){sr(ring(5,4.4,.3,metD),x,y,101.6);sr(k.screw(4*U,scr),x,y,101.6)}for(const x of [60.6,160.8])sr(cyl(1.2,.1,blk,12),x,158,101.63);
  const side=(pts,t,m=stand)=>{const e=k.plate(pts.map(([a,b])=>[a*U,(H/2-b)*U]),t*U,m,.3*U),h=new T.Group;h.rotation.y=PI/2;h.add(e);return h},arm=[[99,174],[103.6,174]];for(let i=0;i<=22;i++){const a=(-75+i*11)*PI/180;arm.push([118.2+Math.cos(a)*13,192+Math.sin(a)*13])}arm.push([103.3,191.8],[99,191.8]);
  for(const s of [-1,1]){put(g,side(arm,3.4),s*54.2-1.7,0,0);const f=k.face(g,s<0?'front':'rear',s*55.95*U,0,0),q=(o,z,y,d=0)=>put(f,o,s*z,H/2-y,d);q(cyl(5.9,1.8,metD),118.2,192);const t=box(5,.4,.1,ink);t.rotation.z=(s<0?1:-1)*PI/4;q(t,127.5,201.2,.15)}
  put(g,side([[106.9,199],[121,180],[126.5,182],[131,186.5],[152.8,209.6],[152.8,212.6],[111,212.6]],104.6),-52.3,0,0);
  {const n=new T.Vector3(0,.7,-.71);for(const x of [-44.5,44.5]){const c=cyl(2,.8,metD);put(g,c,x,H/2-201,-144.8);c.lookAt(c.position.clone().add(n))}}
  /* foot plate: 186 x 172 mm; the outline follows the sketch on page 5 */
  const w=93,a=86,c=5,pts=[[-w+c,-a],[-70,-a],[-56,-a+7],[56,-a+7],[70,-a],[w-c,-a],[w,-a+c],[w,a-c],[w-c,a],[82,a],[50,a-20],[-50,a-20],[-82,a],[-w+c,a],[-w,a-c]],p=k.face(g,'top',0,(H/2-216)*U,-99*U),shp=new T.Shape;pts.forEach((q,i)=>shp[i?'lineTo':'moveTo'](q[0]*U,q[1]*U));shp.closePath();
  for(const s of [-1,1]){const h=new T.Path,cx=s*27,cy=-44;h.absarc((cx+13)*U,cy*U,4*U,-PI/2,PI/2);h.absarc((cx-13)*U,cy*U,4*U,PI/2,PI*1.5);h.closePath();shp.holes.push(h)}
  p.add(k.ext(shp,3.6*U,stand,.4*U));for(const x of [-41,41])for(const y of [a-32,a-60])put(p,cyl(2.6,.1,blk,16),x,y,3.65);for(const x of [-84,84])for(const z of [23.4,110.4,176])put(p,cyl(7.6,2.1,DK('#0a0a0b',.9)),x,z-99,-2.1);
  P('stand',g,{zoom:11,n:[.7,.3,-1],at:[0,(Y0-20)*U,-110*U]});k.extra('stand',g)}
}
