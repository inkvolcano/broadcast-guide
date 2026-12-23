/* 3D model of the JVC DT-E15L4. Sizes in mm, measured from the front, side, top and rear drawings on page 46 of JVC's instructions
   LCT2710-001A-H. The front panel follows page 28 and the terminals page 26. Colours come from the photo on JVC's product page. */
const U=1/40;
const S15={W:373,H:265,d1:45.3,d2:98,zc:74,zb:-9,zs:-3.5,scr:[186.2,117.3,344.2,193.5],open:[186.2,117.4,352.8,198.1],tally:[186.2,10.2],strip:16,band:218.4,bar:230.9,gr:[11.1,49],pan:[52.6,360.2],
 kn:[87,105,123,141],ky:246.1,ar:[[164.5,245.8],[176.4,240.7],[176.4,251],[188.5,245.8]],menu:[200.5,251],a:[215,227,238.9,250.9],ay:[240.7,251],b:[277.8,289.8,301.9,313.8,325.9],led:[335.4,240.8],pw:[349.3,245.8,10.8,8.7],f0:-22,f1:159,holes:[[6,26.6],[6,207.9]],lbl:.84};
function buildMon(k,model){
 const T=k.T,PI=Math.PI,S=S15,W=S.W,H=S.H,Y0=-H/2;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#3d3f41',.62),bez=DK('#36383a',.6),pan=DK('#333537',.62),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),stand=DK('#1a1b1d',.55),key=DK('#8f9394',.45),keyD=DK('#26282a',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0);
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z+(y>S.bar?S.zb:0)),R=(o,x,y,z=0)=>put(RE,o,x,Y0+y,z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),FT=(s,x,y,h=1.9,o)=>F(txt(s,h*S.lbl*1.08,o),x,y,.95),RT=(s,x,y,h=2.6,z,o)=>R(txt(s,h,o),x,y,(z??Z2)+.25);
 const P=(id,o,q)=>k.part(id,o,q),Z1=S.d1,Z2=S.d2,ZC=S.zc;
 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=10)=>new T.CircleGeometry(r*U,s);

 /* ---------- body: frame with a recess for the panel ---------- */
 const [ox,oy,ow,oh]=S.open,[sx,sy,sw,sh]=S.scr;
 F(rb(W,H,Z1-14,3,body,.8),W/2,H/2,-Z1);
 {const h0=S.bar,s=new T.Shape,a=W/2*U,r=3*U,t=H/2*U,lo=(H/2-h0)*U;s.moveTo(-a,lo);s.lineTo(a,lo);s.lineTo(a,t-r);s.absarc(a-r,t-r,r,0,PI/2);s.lineTo(-a+r,t);s.absarc(-a+r,t-r,r,PI/2,PI);s.lineTo(-a,lo);
  const h=new T.Path,cx=(ox-W/2)*U,cy=(H/2-oy)*U,w=ow/2*U,q=oh/2*U;h.moveTo(cx-w,cy-q);h.lineTo(cx-w,cy+q);h.lineTo(cx+w,cy+q);h.lineTo(cx+w,cy-q);h.closePath();s.holes.push(h);F(k.ext(s,(14+S.zs)*U,body,.3*U),W/2,H/2,-14)}
 /* the strip above and the band under the panel stand 3.5 mm proud, the control panel lies 9 mm deep (side drawing) */
 F(rb(W,S.strip,14,2.2,body,.6),W/2,S.strip/2,-14);F(rb(W,S.bar-S.band,14,1.6,body,.6),W/2,(S.bar+S.band)/2,-14);
 F(rb(W,H-S.bar,5,2,body,.4),W/2,(H+S.bar)/2,-5);
 /* sloping edge between the frame and the panel */
 {const zf=S.zs-.4,zb=-10,o=[[ox-ow/2,oy-oh/2],[ox+ow/2,oy-oh/2],[ox+ow/2,oy+oh/2],[ox-ow/2,oy+oh/2]],i=[[sx-sw/2,sy-sh/2],[sx+sw/2,sy-sh/2],[sx+sw/2,sy+sh/2],[sx-sw/2,sy+sh/2]],v=[];const q=(a,za)=>[(a[0]-W/2)*U,(H/2-a[1])*U,za*U];for(let n=0;n<4;n++){const m=(n+1)%4,A=q(o[n],zf),B=q(o[m],zf),C=q(i[n],zb),D=q(i[m],zb);v.push(...A,...C,...B,...B,...C,...D)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,blk);e.material=e.material.clone();e.material.side=T.DoubleSide;FR.add(e)}
 F(box(ow,oh,1,blk),ox,oy,-13);
 {const s=k.screen(sw*U,sh*U,1536,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{off:false,sync:true}));F(s,sx,sy,-10);P('screen',s,{zoom:W*U*1.05,n:[0,0,1]})}
 for(const x of [2,W-2])F(box(.4,S.band-S.strip,.1,blk),x,(S.band+S.strip)/2,S.zs);
 for(const [x,y] of S.holes)for(const q of [x,W-x]){F(ring(1.4,.6,.25,metD),q,y,S.zs)}
 /* tally lamp, 1.3 mm proud */
 {const g=new T.Group;g.add(rb(60.5,5.5,1.3,2.7,DK('#d5dad6',.3),.3));const q=k.screen(57*U,3.6*U,128,(c,w,h,st)=>{const t=st.tally;c.fillStyle='#c9cfca';c.fillRect(0,0,w,h);if(t=='half'){c.fillStyle='#e23b3b';c.fillRect(0,0,w/2,h);c.fillStyle='#38b24a';c.fillRect(w/2,0,w/2,h)}else if(t){c.fillStyle=t;c.fillRect(0,0,w,h)}});put(g,q,0,0,1.35);F(g,S.tally[0],S.tally[1],0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 10 ---------- */
 const barH=H-S.bar,barY=(H+S.bar)/2;F(rb(S.pan[1]-S.pan[0],barH-3,.9,1,pan,.2),(S.pan[0]+S.pan[1])/2,barY+.4,0);
 {const [a,b]=S.gr,pts=[];for(let c=0;c<20;c++)for(let r=0;r<13;r++)pts.push([-19+c*2,(r-6)*2.1,.3]);const g=new T.Group;g.add(rb(42,29,.25,1,pan,.05));g.add(many(pts,disc(.68,8),'#08090a'));F(g,(a+b)/2,247,0);P('speaker',g,{zoom:5})}
 /* the two upright guards beside the control panel */
 for(const s of [-1,1]){const g=new T.Group;put(g,rb(7.9,27.2,8.8,1.2,DK('#2b2d2f',.55),.8),0,0,0);put(g,rb(4,22,.3,1,blk,.1),s*.8,0,8.7);F(g,s<0?5.5:W-5.6,247.7,0)}
 for(const [x,y] of [[56.4,258.5],[356.4,237.4]])F(cyl(.7,.1,blk,12),x,y,.92);
 /* knobs */
 [['phase','PHASE'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST']].forEach(([id,l],i)=>{const x=S.kn[i],y=S.ky,g=new T.Group;g.add(k.tube(5.6*U,4.7*U,0,7.4*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,6.4,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.2,Math.sin(a)*5.2,3.4)}put(g,cyl(4.5,.4,DK('#2c2e30',.4)),0,0,7.3);put(g,box(.8,2.2,.2,ink),0,3,7.8);F(ring(6,5.7,.12,DK('#1c1d1f',.6)),x,y,.9);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,.9)}FT(l,x,y-9.9);const G=k.screen(3.4*U,3.4*U,48,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==2?8:15,0,7);c.stroke();if(i==3){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==2)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==1)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x,y+10,.95)});
 /* buttons; the lamp behind a button lights yellow-green on the photos */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||7,h=o.h||5.2;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,2.2,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#d6ff62':'#9da2a3';c2.fillRect(0,0,a,b)});put(c,q,0,0,2.25)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,2.26)}F(g,x,y,.9);P(id,c,{press:1,zoom:3.6})};
 const [aL,aU,aD,aR]=S.ar;btn('left',...aL,null,{m:keyD,tri:PI});btn('up',...aU,null,{m:keyD,tri:PI/2});btn('down',...aD,null,{m:keyD,tri:-PI/2});btn('right',...aR,null,{m:keyD,tri:0});
 {const x0=aL[0]-6,x1=aR[0]+6.4,y0=aU[1]-8,y1=aD[1]+7.4;for(const [x,y,w,h] of [[(x0+x1)/2,y0,x1-x0,.35],[(x0+x1)/2,y1,x1-x0,.35],[x0,(y0+y1)/2,.35,y1-y0],[x1,(y0+y1)/2,.35,y1-y0]])F(box(w,h,.06,ink),x,y,.92)}
 FT('MUTING',aU[0],aU[1]-5,1.7);FT('FUNCTION',aD[0],aD[1]+4.9,1.7);FT('VOL.-',aL[0]+.4,aL[1]+5.2,1.5);FT('VOL.+',aR[0]-.4,aR[1]+5.2,1.5);
 btn('menu',...S.menu,null,{m:keyD});FT('MENU',S.menu[0],S.menu[1]-4.5,1.7);
 [['color','COLOR\nOFF'],['one','1:1'],['area','AREA\nMARKER'],['safe','SAFETY\nMARKER']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[0],id);FT(l,S.a[i],S.ay[0]-(l.includes('\n')?5.4:4.5),1.55)});
 [['check','SCREENS\nCHECK',0],['tc','T.C.',3]].forEach(([id,l,i])=>{btn(id,S.a[i],S.ay[1],id);FT(l,S.a[i],S.ay[1]+(l.includes('\n')?5.4:4.6),1.55)});
 [['f1','F1'],['f2','F2']].forEach(([id,l],i)=>{btn(id,S.b[i],S.ay[1],'none');FT(l,S.b[i],S.ay[1]+4.6,1.6)});
 [['sdi1','1','inSDI1'],['sdi2','2','inSDI2'],['hdmi','HDMI','inHDMI'],['compo','COMPO.\n/RGB','inCOMPO'],['video','VIDEO','inVIDEO']].forEach(([id,l,q],i)=>{btn(id,S.b[i],S.ay[0],q);FT(l,S.b[i],S.ay[0]-(i==3?5.4:4.6),1.6)});
 FT('SDI',(S.b[0]+S.b[1])/2,S.ay[0]-6.8,1.6);
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.5,1,.4,dark));const q=k.screen(1.9*U,1.9*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,.9);P(id,g,{zoom:3})};
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-7,.95)}

 /* ---------- rear: a deep box with the power parts and a shallower box with the terminals, pages 26 and 46 ---------- */
 const X=p=>(p-720)/3.71,Y=p=>(1031-p)/3.71,yA=15.6,yB=245.3,yM=(yA+yB)/2,hB=yB-yA;/* pixels of the rear drawing to mm */
 R(rb(W-8,H-7,1,2,DK('#303234',.62),.2),0,H/2,Z1);
 R(rb(284.1,hB,Z2-Z1,3,DK('#303234',.62),.8),41.25,yM,Z1);R(rb(82.5,hB,ZC-Z1,2.4,DK('#303234',.62),.8),-142.05,yM,Z1);
 R(box(284,.5,.1,blk),41.25,Y(139),Z2);
 const screw=(px,py,z,r=2.4)=>R(k.screw(r*U),X(px),Y(py),z);
 for(const [x,y] of [[152,78],[497,78],[905,78],[1287,78],[57,997],[1381,997]])screw(x,y,Z1+1,4);R(cyl(2.2,.1,blk,14),0,Y(78),Z1+1.05);
 /* blank area, threaded holes and small holes */
 {const g=new T.Group,w=100,h=87.9;R(k.frame(w*U,h*U,2*U,.3*U,.25*U,blk),X(539.5),Y(414),Z2);for(const y of [177,288,400,510]){const o=new T.Group;o.add(ring(2.7,1.9,.3,metD));put(o,cyl(1.9,.1,blk,14),0,0,.05);R(o,X(744),Y(y),Z2)}for(const [x,y] of [[744,310],[744,562],[892,310],[892,562]])R(ring(2,1.2,.25,metD),X(x),Y(y),Z2);for(const [x,y] of [[460,234],[942,534]])R(cyl(1.2,.1,blk,10),X(x),Y(y),Z2);for(const y of [703,888])R(ring(2.8,1.6,.3,metD),X(1298),Y(y),Z2)}
 /* vent holes on the rear: ten rows */
 {const l=[];for(let r=0;r<10;r++){const n=[8,9,8,9,8,9,8,9,8,7][r],c=1181,y=Y(227+r*20.1);for(let i=0;i<n;i++)l.push([X(c)+(i-(n-1)/2)*6.2,Y0+y])}put(RE,many(l,disc(2.55,14),'#050506'),0,0,Z2+.12)}
 /* side with the terminals: vents in the case and in the step behind it. Page 46 draws this side only */
 {const l=[],l2=[];for(const y0 of [164,30.5])for(let r=0;r<12;r++)for(let c=0;c<3;c++){l.push([51.7+c*6,Y0+y0+r*6]);l2.push([80.4+c*6,Y0+y0+r*6])}SIDE(l,l2)}
 function SIDE(l,l2){const f=k.face(root,'rear',183.3*U,0,0),q=k.face(root,'rear',100.8*U,0,0);put(f,many(l.map(([z,y])=>[z,y]),disc(2.1),'#050506'),0,0,.12);put(q,many(l2.map(([z,y])=>[z,y]),disc(2.1),'#050506'),0,0,.12);put(f,ring(7.8,5.2,1,metD),55,Y0+132.4,0);const s=k.face(root,'rear',W/2*U,0,0);for(const y of [222.5,42.6])put(s,k.screw(3*U),35,Y0+y,0)}
 /* top: vents, two slotted brackets */
 {const t=k.face(root,'top',0,(Y0+yB)*U,0),l=[];for(let i=0;i<24;i++)l.push([-71+i*5.87,-58.5]);for(let i=0;i<28;i++)l.push([-71+i*5.87,-52.5]);for(let i=0;i<10;i++)for(const z of [64.6,58.5,52.5])l.push([118+i*6,-z]);TOP(t,l)}
 function TOP(t,l){put(t,many(l.map(([x,z])=>[x,-z]),disc(2.1),'#050506'),0,0,.12);for(const x of [-66,56]){const g=new T.Group;g.add(k.frame(8.3*U,20.5*U,1.6*U,2*U,2.7*U,dark));put(t,g,x,72.8,0)}for(const x of [-86.7,76.5])put(t,ring(2.3,1.5,.3,metD),x,72.6,0)}

 /* ---------- terminals, page 26 ---------- */
 const RC=(s,px,py,h=2.4)=>RT(s,X(px),Y(py),h,ZC);
 [[226.5,'remote'],[295,'rs485'],[368,'rs485']].forEach(([y,id])=>{const g=new T.Group;g.add(rb(16.4,16.6,.6,.6,metD,.1));put(g,box(11,11,.3,blk),0,0,.5);put(g,box(6,1.8,.2,blk),0,6.3,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.4,.75);g.rotation.z=PI/2;R(g,X(127),Y(y),ZC);P(id,g,{zoom:4.5})});
 const ds=(id,x,y,n,w,h)=>{const g=new T.Group;g.add(rb(w,h,1,3,n==9?metD:dark,.2));let d;if(n==9){d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1)}else{const q=k.plate([[-3.6,8],[3.2,6.6],[3.2,-6.6],[-3.6,-8]].map(p=>p.map(v=>v*U)),1.6*U,met,.4*U);put(g,q,0,0,.8);const f=k.plate([[-3,7.2],[2.6,6],[2.6,-6],[-3,-7.2]].map(p=>p.map(v=>v*U)),.1*U,DK('#23408c',.5),0);put(g,f,0,0,2.45);for(let c=0;c<3;c++)for(let q=0;q<5;q++)put(g,cyl(.42,.1,blk,8),-2.2+c*2,-4.4+q*2.2+(c==1?.6:0),2.6)}for(const Y of [-(h/2-3.6),h/2-3.6])put(g,k.cyl(2.2*U,2.6*U,met,{seg:6}),0,Y,.8);R(g,x,y,ZC);P(id,g,{zoom:4.5})};
 ds('rs232',X(122),Y(490),9,15.6,32.2);ds('comp15',X(202),Y(490),15,14,39);
 const bnc=(id,px,py,z=ZC)=>{const x=X(px),y=Y(py),g=new T.Group;g.add(ring(6.7,4.7,.8,metD));put(g,cyl(4.7,9,met),0,0,0);put(g,cyl(3.7,.2,blk),0,0,8.9);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,9);put(g,cyl(.6,.9,gold,12),0,0,8.9);const p=cyl(1,11.6,met,12);p.rotation.x=PI/2;put(g,p,0,5.8,6);R(g,x,y,z);P(id,g,{zoom:4.5})};
 R(rb(23,21.6,1,2.4,dark,.2),X(235.5),Y(338),ZC);bnc('sdiin1',231,208);bnc('sdiin2',231,268);bnc('sdiout',233,329,ZC+1);screw(259,359,ZC+1,2.6);R(cyl(1.1,.1,blk,12),X(207),Y(353),ZC+1.05);
 {const g=new T.Group;g.add(rb(25.6,43.7,1,1.6,dark,.2));const p=(l,t,m,z)=>{const q=k.plate(l.map(a=>a.map(v=>v*U)),t*U,m,.1*U);q.rotation.z=-PI/2;put(g,q,-4,0,z)};p([[-7.4,2.6],[7.4,2.6],[7.4,-.4],[5.4,-2.6],[-5.4,-2.6],[-7.4,-.4]],.7,met,1);p([[-6.5,1.8],[6.5,1.8],[6.5,-.2],[4.9,-1.8],[-4.9,-1.8],[-6.5,-.2]],.1,blk,1.75);put(g,box(.7,10,.3,'#3a3d3e'),-4,0,1.9);for(const s2 of [-1,1]){put(g,k.screw(2.9*U),-2.6,s2*13.7,1);for(const x of [-7.6,2.7])put(g,rb(1,8,2.6,.4,metD,.1),x,s2*14.4,1);put(g,rb(11.3,1,2.6,.4,metD,.1),-2.5,s2*18.4,1)}put(g,cyl(1.5,.1,blk,14),6.6,0,1.05);R(g,X(289.5),Y(489),ZC);P('hdmiin',g,{zoom:4.5})}
 for(const [x,y] of [[297,217],[297,266],[223,402],[77,490],[314,586],[94,612],[314,845],[153,845],[227,786],[227,852]])screw(x,y,ZC,3.4);
 R(k.frame(41.2*U,26.7*U,2.4*U,.25*U,.4*U,blk),X(156.5),Y(646.5),ZC);{const g=new T.Group;g.add(rb(19.6,5.7,9,.6,dark,.3));put(g,rb(3,5.9,9.4,.6,blk,.2),8.2,0,0);R(g,X(279.5),Y(692),ZC)}
 bnc('vidin',134,812);bnc('vidout',134,878);
 const rca=(id,px,py)=>{const g=new T.Group;g.add(cyl(6.2,.8,metD));put(g,cyl(4.2,7,met),0,0,0);put(g,cyl(3.3,.3,k.mat('#e8ebea')),0,0,6.9);put(g,cyl(1.5,.2,blk,16),0,0,7.2);R(g,X(px),Y(py),ZC);P(id,g,{zoom:4.5})};
 rca('audioin1',202,812);rca('audioin1',253,812);rca('monout',202,879);rca('monout',253,879);
 /* lettering beside the terminals, page 26 */
 RC('REMOTE',127,176,2.9);RC('MAKE/TRIGGER',127,190,1.9);RC('IN',89,295,1.9);RC('OUT',88,368,1.9);RC('RS-485',127,411,2);RC('RS-232C',122,560,2);RC('E. AUDIO\nHD/SD SDI',246,160,2.4);RC('IN 1',190,208,1.9);RC('IN 2',190,268,1.9);RC('SWITCHED\nOUT',268,388,1.6);RC('COMPO.\n/RGB',202,578,1.9);RC('HDMI',262,583,2.4);
 RC('VIDEO',134,757,2.4);RC('IN',92,812,1.9);RC('OUT',90,878,1.9);RC('AUDIO',228,757,2.4);RC('IN 2(R)',191,776,1.5);RC('IN 1(L)',266,776,1.5);RC('OUT 2(R)   OUT 1(L)',228,913,1.6);RC('MONITOR OUT',228,926,1.6);

 /* ---------- POWER switch, AC inlet, security slot, VESA holes ---------- */
 {const s=new T.Group;s.add(rb(16.4,22.6,1.2,1,dark,.3));const n=rb(10.4,16,3.6,1,blk,.4);n.rotation.x=-.14;put(s,n,0,0,.8);put(s,ring(1.6,1.3,.1,k.mat(ink)),0,-5,4.6);put(s,box(.5,3,.1,ink),0,5,3.9);R(s,X(1275.5),Y(643),Z2);P('mains',s,{zoom:4.5});screw(1338,679,Z2,3.6);
  const g=new T.Group;g.add(rb(24.5,33.4,1.6,1.4,dark,.3));put(g,k.plate([[-8,11.8],[4.6,11.8],[8.2,8.2],[8.2,-8.2],[4.6,-11.8],[-8,-11.8]].map(p=>p.map(v=>v*U)).reverse(),.3*U,blk,0),0,0,1.6);for(const [x,y] of [[-2.2,7],[2,0],[-2.2,-6.8]])put(g,box(5,1.8,5,met),x,y,1);R(g,X(1297.5),Y(796),Z2);P('acin',g,{zoom:5});
  const l=new T.Group;l.add(rb(3.4,7,.3,1.6,metD,.05));put(l,rb(2.2,5.8,.1,1,blk,0),0,0,.3);R(l,X(1367),Y(929),Z2);P('security',l,{zoom:3.5});
  const v=new T.Group;for(const x of [-50,50])for(const y of [115,215]){const h=new T.Group;h.add(ring(2.9,2,.4,met));put(h,cyl(2,.1,blk,16),0,0,.05);put(v,h,x,Y0+y,Z2)}RE.add(v);P('vesa',v,{zoom:10,at:[0,(Y0+165)*U,Z2*U]})}

 /* ---------- stand, pages 24 and 46: a bent arm on the rear, two upright sides and a flat plate ---------- */
 {const g=k.group(root,0,0,0),st=DK('#141517',.5),side=(pts,t)=>{const e=k.plate(pts.map(([a,b])=>[a*U,(Y0+b)*U]),t*U,st,.3*U),h=new T.Group;h.rotation.y=PI/2;h.add(e);return h},z2=Z2,d=S.f1-1.5;
  /* depth is drawn on the plate's x; the turn puts it on -z, the rear */
  for(const s of [-1,1]){const w=[[90,111],[40.5,111],[40.5,92],[60,92],[60,17.6],[90,17.6]].map(([x,y])=>[x*s*U,y*U]);const e=k.plate(s>0?w:w.slice().reverse(),2.4*U,st,.4*U);R(e,0,0,Z2);screw2(s*50,106);screw2(s*80.5,41)}
  function screw2(x,y){R(k.screw(3.4*U),x,y,Z2+2.4)}
  const arc=(cx,cy,r)=>{const o=[];for(let i=0;i<=8;i++){const a=PI/2-i/8*PI/2;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}return o};
  const strip=[[z2,89],...arc(d-21,68,21),[d,9]],inn=[[d-2,9],...arc(d-21,68,19).reverse(),[z2,87]],cover=side([...strip,...inn],118);put(g,cover,-59,0,0);
  const arm=[[z2,87],...arc(d-21,68,19),[d-2,17],[z2,17]];for(const s of [-1,1])put(g,side(arm,2),s*58-1,0,0);
  const up=[[58,-1],[60,6],[64.5,10],[73,11.4],[100,11.4],[100,49.5],[104,50.5],[104,54],[104.8,57.6],[d-2.4,57.6],[d-2.4,-1]];for(const s of [-1,1]){put(g,side(up,2),s*62.4-1,0,0);const f=k.face(g,s<0?'front':'rear',s*63.6*U,0,0),q=(o,z,y)=>put(f,o,s<0?-z:z,Y0+y,0);for(const [z,y] of [[112.6,52.3],[147.7,52.3],[130,17.3]])q(k.screw(3*U),z,y);for(const [z,y] of [[130,52.3],[112.6,34.7],[125,30.8],[130,34.7],[144.2,29],[112.6,17.3],[120.4,13.8],[141,11.6]])q(cyl(1.7,.2,blk,14),z,y)}
  for(const [x,y] of [[-50,58],[50,58],[-50,28],[50,28]]){R(cyl(1.7,.2,blk,14),x,y,d+.1)}
  /* flat plate: 300 mm wide, round at the front, ten 8 mm holes */
  const w=150,L0=d+20.2+(S.f0+20.2)*-1,r=24,pts=[];for(let i=0;i<=8;i++){const a=PI+i/8*PI/2;pts.push([-w+r+Math.cos(a)*r,-L0/2+r+Math.sin(a)*r])}for(let i=0;i<=8;i++){const a=PI*1.5+i/8*PI/2;pts.push([w-r+Math.cos(a)*r,-L0/2+r+Math.sin(a)*r])}pts.push([w,L0/2],[-w,L0/2]);
  const h=k.face(g,'top',0,(Y0-3.2)*U,-(S.f0+d)/2*U);h.add(k.plate(pts.map(q=>q.map(v=>v*U)),2*U,st,.4*U));for(const [x,e] of [[135,15],[80,15],[105,45.3],[135,82],[80,82]])for(const s of [-1,1])put(h,cyl(4,.1,blk,20),s*x,-L0/2+e,2.02);
  for(const x of [-135,-80,80,135])for(const y of [-L0/2+17,L0/2-22])put(h,rb(19,14,2.6,3,DK('#0a0a0b',.9),.4),x,y,-2.6);
  P('stand',g,{zoom:15,n:[.7,.3,-1],at:[0,(Y0+45)*U,-130*U]});k.extra('stand',g)}
}
