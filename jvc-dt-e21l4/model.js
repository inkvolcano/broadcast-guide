/* 3D model of the JVC DT-E21L4 and DT-E17L4G. Sizes in mm, measured from the front, side and rear drawings on page 28 of JVC's instructions
   LCT2673-001A. The front panel follows page 10 and the terminals page 8. Colours and the front corners of the stand plate come from the photo on JVC's product page. */
const U=1/40;
const SIZE={
 21:{W:515,H:347,d1:53,d2:99.8,dcp:76.4,scr:[257.3,160,477,268.4],open:[257.3,160,493,274.8],tally:[256.9,10.2],strip:16.2,band:[302.9,313.1],bar:313.1,gr:[[17.5,100.1],[414.9,498]],pan:[103.5,411.5],hook:[[5,15.3],[499.7,510]],
  kn:[138.5,155.9,173.4,191.3],ky:327.6,ar:[[215.1,327.2],[227.5,322.5],[227.5,333.1],[239.8,327.2]],menu:[251.3,333.1],a:[265.8,277.8,289.7,301.6],ay:[322.5,333.1],b:[328.9,340.8,352.7,364.7,376.6],led:[387.6,320.4],dc:[387.6,333.4],pw:[400,327.6,11,8.5],f0:-20.2,f1:160.8,holes:[[6,49.8],[6,269.7]],lbl:.84,dx:0},
 17:{W:430,H:309,d1:56,d2:102,dcp:78.8,scr:[215.2,139.9,381.3,214.8],open:[215.2,139.9,405.5,230.7],tally:[215.2,10.7],strip:18.3,band:[261.1,275],bar:275,gr:[[16.9,58],[372.7,413.8]],pan:[61.5,368.9],hook:[[3.8,14.2],[415.8,426.2]],
  kn:[95.7,113.6,131.6,149.6],ky:290.1,ar:[[173,289.8],[185.1,284.6],[185.1,295.3],[196.9,289.8]],menu:[209,295.3],a:[223.5,235.6,247.3,259.4],ay:[284.6,295.3],b:[286.3,298.4,310.5,322.3,334.3],led:[344,285],dc:[344,296],pw:[357.8,289.8,10.7,8.6],f0:-18,f1:163,holes:[[6.2,56.3],[6.2,232]],lbl:.84,dx:-3}};
function buildMon(k,model){
 const T=k.T,PI=Math.PI,S=SIZE[model],W=S.W,H=S.H,DC=true,wide=true,Y0=-H/2;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#3d3f41',.62),bez=DK('#36383a',.6),pan=DK('#333537',.62),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),stand=DK('#1a1b1d',.55),key=DK('#8f9394',.45),keyD=DK('#26282a',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0);
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z),R=(o,x,y,z=0)=>put(RE,o,x,Y0+y,z>S.d2-.01&&x<-111.5&&x>-199?z-S.d2+S.dcp:z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),FT=(s,x,y,h=1.9,o)=>F(txt(s,h*S.lbl*1.08,o),x,y,.95),RT=(s,x,y,h=2.6,z,o)=>R(txt(s,h,o),x,y,(z??Z2)+.25);
 const P=(id,o,q)=>k.part(id,o,q),Z1=S.d1,Z2=S.d2,ZC=S.dcp; /* dcp: the connector panel lies deeper in than the rear cover, side view */

 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=10)=>new T.CircleGeometry(r*U,s);

 /* ---------- body: frame with a recess for the panel ---------- */
 const [ox,oy,ow,oh]=S.open,[sx,sy,sw,sh]=S.scr;
 F(rb(W,H,Z1-14,3,body,.8),W/2,H/2,-Z1);
 {const s=new T.Shape,a=W/2*U,b=H/2*U,r=3*U;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,PI/2,PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,PI,PI*1.5);
  const h=new T.Path,cx=(ox-W/2)*U,cy=(H/2-oy)*U,w=ow/2*U,q=oh/2*U;h.moveTo(cx-w,cy-q);h.lineTo(cx-w,cy+q);h.lineTo(cx+w,cy+q);h.lineTo(cx+w,cy-q);h.closePath();s.holes.push(h);const e=k.ext(s,14*U,body,.5*U);F(e,W/2,H/2,-14)}
 /* sloping edge between the frame and the panel */
 {const zf=-1,zb=-9,o=[[ox-ow/2,oy-oh/2],[ox+ow/2,oy-oh/2],[ox+ow/2,oy+oh/2],[ox-ow/2,oy+oh/2]],i=[[sx-sw/2,sy-sh/2],[sx+sw/2,sy-sh/2],[sx+sw/2,sy+sh/2],[sx-sw/2,sy+sh/2]],v=[];const q=(a,za)=>[(a[0]-W/2)*U,(H/2-a[1])*U,za*U];for(let n=0;n<4;n++){const m=(n+1)%4,A=q(o[n],zf),B=q(o[m],zf),C=q(i[n],zb),D=q(i[m],zb);v.push(...A,...C,...B,...B,...C,...D)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,blk);e.material=e.material.clone();e.material.side=T.DoubleSide;FR.add(e)}
 F(box(ow,oh,1,blk),ox,oy,-13);
 {const s=k.screen(sw*U,sh*U,1536,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{off:false,sync:true}));F(s,sx,sy,-9);P('screen',s,{zoom:W*U*1.05,n:[0,0,1]})}
 /* bezel lines: top strip, band under the panel */
 const line=(x,y,w,h=.5)=>F(box(w,h,.1,blk),x,y,.01);line(W/2,S.band[0],W-4);line(W/2,S.band[1],W-4,1.1);line(W/2,S.strip,W-4);
 for(const [x,y] of S.holes)for(const q of [x,W-x]){F(ring(1.7,.8,.25,metD),q,y,0)}
 /* tally lamp, 1.3 mm proud */
 {const g=new T.Group;g.add(rb(60.5,5.5,1.3,2.7,DK('#d5dad6',.3),.3));const q=k.screen(57*U,3.6*U,128,(c,w,h,st)=>{const t=st.tally;c.fillStyle='#c9cfca';c.fillRect(0,0,w,h);if(t=='half'){c.fillStyle='#e23b3b';c.fillRect(0,0,w/2,h);c.fillStyle='#38b24a';c.fillRect(w/2,0,w/2,h)}else if(t){c.fillStyle=t;c.fillRect(0,0,w,h)}});put(g,q,0,0,1.35);F(g,S.tally[0],S.tally[1],0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 10 ---------- */
 const barH=H-S.bar,barY=(H+S.bar)/2;F(rb(S.pan[1]-S.pan[0],barH-3,.9,1,pan,.2),(S.pan[0]+S.pan[1])/2,barY+.4,0);
 S.gr.forEach(([a,b],i)=>{const pts=[],st=2.45,n=Math.floor((b-a)/st),rows=Math.floor((barH-8)/st);for(let c=0;c<=n;c++)for(let r=0;r<=rows;r++)pts.push([a+c*st-(a+b)/2,(r-rows/2)*st,.32]);const g=new T.Group;g.add(rb(b-a+3,barH-4,.25,1,pan,.05));g.add(many(pts,disc(.62,8),'#08090a'));F(g,(a+b)/2,barY+.4,0);P('speaker',g,{zoom:6})});
 for(const [a,b] of S.hook){F(rb(b-a,barH-6,.4,1.4,dark,.1),(a+b)/2,barY,0);F(rb((b-a)*.5,barH-10,.5,1.2,blk,.1),(a+b)/2+(a<W/2?-1:1),barY,.1)}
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
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');if(S.dc){led('dclamp',...S.dc,()=>'#3a3d3e');FT('DC',S.dc[0],S.dc[1]-3.4,1.6)}
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-7,.95)}

 /* ---------- rear box, page 8 and page 28. It is the same on all sizes ---------- */
 const top=305.5,wB=423,full=model.startsWith('17');
 R(rb(full?W-8:wB,full?H-6:top,1.6,2,body),0,full?H/2:top/2,Z1);
 put(RE,rb(398,276,ZC-Z1-1.4,4,DK('#303234',.62),.4),0,Y0+151,Z1+1.4);put(RE,rb(310,276,Z2-ZC,4,DK('#303234',.62),1),44,Y0+151,ZC);
 
 const hole=[],h2=[];const hex=(l,a,b,c,d,s=7.85)=>{const dy=s*.52,n=Math.round((d-b)/dy);for(let r=0;r<=n;r++)for(let x=a+(r%2?s/2:0);x<=c+.1;x+=s)l.push([x,Y0+b+r*(d-b)/n])};
 const DX=S.dx,XE=p=>(p-1302)*.4506,BE=p=>(849-p)*.4506,X21=p=>(p-1441)*.6006,B21=p=>(807-p)*.6006;
 if(model=='21'){for(const [a,b] of [[1055,1293],[1322,1558],[1589,1826]])hex(hole,X21(a),B21(290),X21(b),B21(256));for(const [a,b] of [[1050,1078],[1799,1830]])hex(hole,X21(a),B21(780),X21(b),B21(666))}
 if(model=='24')for(const a of [880,1070,1260,1450,1640])hex(hole,(a-1329)*.554,(1012-430)*.554,(a+139-1329)*.554,(1012-308)*.554);
 if(hole.length)put(RE,many(hole,disc(2.2),'#050506'),0,0,Z1+.12);
 /* fan grille and vents */
 {const x=X21(1694),y=B21(394);R(rb(66,62,3.4,7,DK('#2b2d2f',.6),1),x,y,Z2);R(rb(57,53,.3,4,dark,.05),x,y,Z2+3.4);const l=[];hex(l,x-23,y-23,x+23,y+23,6.7);put(RE,many(l,disc(2.4,12),'#030304'),0,0,Z2+3.8);for(const a of [1648,1714]){hex(h2,X21(a),B21(539),X21(a+36),B21(486),4.2)}put(RE,many(h2,disc(1.4,8),'#050506'),0,0,Z2+.15)}
 /* side vents: three groups on both sides, side view page 26 */
 for(const s of ['front','rear']){for(const z of [66,92]){const f=k.face(root,s,s=='front'?-199*U:(z>80?111:199)*U,0,0),l=[];const dir=s=='front'?1:-1;for(const [y0,y1] of [[B21(470)+3,B21(354)+3],[B21(616)+3,B21(503)+3],[B21(763)+3,B21(650)+3]])for(let r=0;r<17;r++)for(const e of r%2?[0]:[-4.1,4.1])l.push([-dir*(z+e)*1,Y0+y0+r*(y1-y0)/16]);const o=many(l.map(([z,y])=>[z*-1*-1,y]),disc(1.9),'#050506');put(f,o,0,0,.15)}}
 const screw=(x,y,z,r=2.4)=>R(k.screw(r*U),x,y,z);
 for(const x of [-205,205])for(const y of [297,206,155,105,55,11])if(!(full&&y>H-12))screw(x,y,Z1+1.6,2.2);
 if(!full)for(const x of [-W/2+14.5,W/2-14.5])for(const q of [.975,.84,.8,.6,.5,.4,.12,.03])screw(x,H*q,Z1,2.4);
 for(const [x,y] of [[-80.5,259.7],[60,259.7],[-80.5,165],[60,165]])R(cyl(1.1,.2,blk,10),x,y,Z2);
screw(XE(1501),BE(407),Z2,3.4);
 /* ---------- terminals, page 8. L is a column on the left plate; that plate's parts sit 3 mm further out on the DT-E17L4G ---------- */
 const L=p=>XE(p)+DX,xR=L(913);
 [[273,'remote'],[317,'rs485'],[359,'rs485']].forEach(([y,id])=>{const g=new T.Group;g.add(rb(16,16,.6,.6,metD,.1));put(g,box(11,11,.3,blk),0,0,.5);put(g,box(6,1.8,.2,blk),0,6.3,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.4,.75);g.rotation.z=PI/2;R(g,xR,BE(y),Z2);P(id,g,{zoom:4.5})});
 const ds=(id,x,y,n,w,h)=>{const g=new T.Group;g.add(rb(w,h,1,3,n==9?metD:dark,.2));let d;if(n==9){d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1)}else{const q=k.plate([[-3.6,8],[3.2,6.6],[3.2,-6.6],[-3.6,-8]].map(p=>p.map(v=>v*U)),1.6*U,met,.4*U);put(g,q,0,0,.8);const f=k.plate([[-3,7.2],[2.6,6],[2.6,-6],[-3,-7.2]].map(p=>p.map(v=>v*U)),.1*U,DK('#23408c',.5),0);put(g,f,0,0,2.45);for(let c=0;c<3;c++)for(let q=0;q<5;q++)put(g,cyl(.42,.1,blk,8),-2.2+c*2,-4.4+q*2.2+(c==1?.6:0),2.6)}for(const Y of [-(h/2-3.6),h/2-3.6])put(g,k.cyl(2.2*U,2.6*U,met,{seg:6}),0,Y,.8);R(g,x,y,Z2);P(id,g,{zoom:4.5})};
 ds('rs232',L(911),BE(432),9,16,32);ds('comp15',L(959),BE(432),15,14.4,38);
 RT('REMOTE',xR,BE(273)+14.4,3);RT('MAKE/TRIGGER',xR,BE(273)+10.4,2);RT('IN',xR-10.6,BE(317),2);RT('OUT',xR-11,BE(359),2);RT('RS-485',xR,BE(359)-10,2.1);RT('RS-232C',L(911),BE(432)-18.2,2.1);RT('COMPO.\n/RGB',L(959),BE(432)-23,2);
 const bnc=(id,x,y,z=Z2)=>{const g=new T.Group;g.add(ring(7,4.7,.8,metD));put(g,cyl(4.7,9,met),0,0,0);put(g,cyl(3.7,.2,blk),0,0,8.9);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,9);put(g,cyl(.6,.9,gold,12),0,0,8.9);const p=cyl(1,11.6,met,12);p.rotation.x=PI/2;put(g,p,0,5.8,6);R(g,x,y,z);P(id,g,{zoom:4.5})};
 {const a=L(978);R(rb(22,20,1,2.4,dark,.2),L(979.5),BE(342.5),Z2);bnc('sdiin1',a,BE(264));bnc('sdiin2',a,BE(298));bnc('sdiout',a,BE(337),Z2+1);screw(L(993),BE(354),Z2+1,2);screw(L(1016),BE(270),Z2,2.4);screw(L(1016),BE(299),Z2,2.4);screw(L(972),BE(380),Z2,2.4);RT('E. AUDIO\nHD/SD SDI',a+3,BE(264)+13.6,2.4);RT('IN 1',a-11,BE(264),1.9);RT('IN 2',a-11,BE(298),1.9);RT('SWITCHED\nOUT',L(1003),BE(337)-14.4,1.7)}
 {const g=new T.Group;g.add(rb(25,44,1,1.6,dark,.2));const p=(l,t,m,z)=>{const q=k.plate(l.map(a=>a.map(v=>v*U)),t*U,m,.1*U);q.rotation.z=-PI/2;put(g,q,-4,0,z)};p([[-7.4,2.6],[7.4,2.6],[7.4,-.4],[5.4,-2.6],[-5.4,-2.6],[-7.4,-.4]],.7,met,1);p([[-6.5,1.8],[6.5,1.8],[6.5,-.2],[4.9,-1.8],[-4.9,-1.8],[-6.5,-.2]],.1,blk,1.75);put(g,box(.7,10,.3,'#3a3d3e'),-4,0,1.9);for(const s2 of [-1,1]){put(g,k.screw(2.6*U),-3,s2*14,1);for(const x of [-7.4,1.4])put(g,rb(1,8,2.6,.4,metD,.1),x,s2*14.5,1);put(g,rb(9.8,1,2.6,.4,metD,.1),-3,s2*18.6,1)}put(g,cyl(1.5,.1,blk,14),6.4,0,1.05);R(g,L(1012),BE(432),Z2);P('hdmiin',g,{zoom:4.5});RT('HDMI',L(1003),BE(496),2.6)}
 R(k.frame(41*U,27*U,.8*U,.25*U,.4*U,blk),L(931.5),BE(527),Z2);screw(L(895),BE(506),Z2,2.2);{const g=new T.Group;g.add(rb(20,5.8,9,.6,dark,.3));put(g,rb(4,6,9.4,.6,blk,.2),8,0,0);R(g,L(1006),BE(553),Z2)}
 {const a=L(907);bnc('vidin',a,BE(655));bnc('vidout',a,BE(694));RT('VIDEO',a,BE(655)+9.6,2.4);RT('IN',a+11,BE(655),2);RT('OUT',a+12,BE(694),2);screw(L(918),BE(675),Z2,2);
  const rca=(x,y,c)=>{const g=new T.Group;g.add(cyl(4.3,.8,metD));put(g,cyl(3.6,7,met),0,0,0);put(g,cyl(2.9,.3,k.mat(c)),0,0,6.9);put(g,cyl(1.3,.2,blk,16),0,0,7.2);R(g,x,y,Z2);return g};
  const p=L(937),y1=BE(743),y2=BE(787),W1='#e8ebea';R(rb(26.5,12.6,.5,6.2,dark,.1),(a+p)/2,y1,Z2);P('audioin1',rca(a,y1,W1),{zoom:4.5});P('audioin1',rca(p,y1,W1),{zoom:4.5});P('monout',rca(a,y2,W1),{zoom:4.5});P('monout',rca(p,y2,W1),{zoom:4.5});const j=new T.Group;j.add(ring(5.6,3.4,1,metD));put(j,ring(3.4,1.75,2.4,met),0,0,0);put(j,cyl(1.75,.3,blk,16),0,0,2);R(j,L(989),y1,Z2);P('audioin2',j,{zoom:4.5});
  RT('AUDIO ASSIGN',L(948),y1+9.4,2.4);RT('IN 1',L(960),y1,1.9);RT('IN 2',L(989)+10,y1,1.9);RT('R        L/MONO',(a+p)/2+2,y1-8.2,1.6);RT('MONITOR OUT',p+16,y2,1.9);RT('OUT 2(R)  OUT 1(L)',(a+p)/2,y2-7,1.8);screw(L(1011),BE(719),Z2,2.4);screw(L(896),BE(722),Z2,2)}
 /* DC switch, DC IN and the threaded holes for a battery plate */
 {const g=new T.Group;g.add(rb(8.6,11,.8,1.4,dark,.2));const n=rb(6,8.4,2,.8,blk,.3);n.rotation.x=.18;put(g,n,0,0,.6);R(g,XE(1491),BE(344),Z2);P('dcswitch',g,{zoom:4});
  const x=new T.Group;x.add(rb(25,27,1,1.4,dark,.2));put(x,k.xlr(4,{r:8.4*U,male:1,a:PI/4}),0,0,1);R(x,XE(1490),BE(474),Z2);P('dcin',x,{zoom:4.5});
  const g2=new T.Group;for(const [x,y,l] of [[0,248,'2'],[0,315,'1'],[0,382,'2'],[1315,388,'3'],[0,448,'1'],[1328,515,'3']]){const X=x?XE(x):0,Y=BE(y),h=new T.Group;h.add(ring(2.3,1.5,.3,metD));put(h,cyl(1.5,.1,blk,14),0,0,.05);put(g2,h,X,Y0+Y,Z2);put(g2,txt(l,4),X+(y==382?-6:6.6),Y0+Y,Z2+.25)}RE.add(g2);P('batholes',g2,{zoom:9,at:[0,(Y0+210)*U,Z2*U]});for(const [x,y] of [[1404,388],[1315,539],[1404,539]])R(ring(2,1.3,.2,metD),XE(x),BE(y),Z2)}
 /* AC inlet, POWER switch, security slot */
 {const g=new T.Group;g.add(rb(25,33,1.6,1.4,dark,.3));const sh=[[-7.5,11.5],[4.5,11.5],[8,8],[8,-8],[4.5,-11.5],[-7.5,-11.5]].map(p=>p.map(v=>-v*U)).map(p=>[-p[0],p[1]]);put(g,k.plate(sh,.3*U,blk,0),0,0,1.6);for(const [x,y] of [[3.4,6.2],[-2.4,0],[3.4,-6.2]])put(g,box(5,1.8,5,met),x-1,y,1);R(g,XE(1690.5),BE(636),Z2);P('acin',g,{zoom:5});for(const y of [581,692])R(ring(2.4,1.4,.4,metD),XE(1690.5),BE(y),Z2);screw(XE(1650),BE(636),Z2,2.4);screw(XE(1665),BE(728),Z2,2.4);
  const s=new T.Group;s.add(rb(16,22,1.2,1,dark,.3));const n=rb(10.4,15,3,1,blk,.4);n.rotation.x=-.12;put(s,n,0,0,.8);R(s,XE(1701),BE(728),Z2);P('mains',s,{zoom:4.5});
  const l=new T.Group;l.add(rb(3.4,8,.3,1.6,metD,.05));put(l,rb(2.2,6.8,.1,1,blk,0),0,0,.3);R(l,XE(1668),BE(771),Z2);P('security',l,{zoom:3.5})}
 /* VESA holes */
 {const g=new T.Group;for(const x of [-50,50])for(const y of [115,215]){const h=new T.Group;h.add(ring(2.9,2,.4,met));put(h,cyl(2,.1,blk,16),0,0,.05);put(g,h,x,Y0+y,Z2)}RE.add(g);P('vesa',g,{zoom:10,at:[0,(Y0+165)*U,Z2*U]})}
 /* carry handle */
 {const yh=299,g=new T.Group;for(const s of [-1,1]){const e=k.plate([[-16,0],[16,0],[13,9],[-10,9]].map(([x,y])=>[x*s*-1*U,y*U]),22*U,dark,1.2*U);if(s>0){}put(g,e,s*88,0,Z1+(Z2-Z1)/2-11)}put(g,rb(146,3.4,14,1.4,dark,.4),0,4,Z1+(Z2-Z1)/2-7);R(g,0,Math.min(yh-10,289),0);P('handle',g,{zoom:9,n:[0,.6,1]})}

 /* ---------- stand, page 6 and page 28: a bent arm on the rear, two upright sides and a flat plate ---------- */
 {const g=k.group(root,0,0,0),st=DK('#141517',.95),side=(pts,t)=>{const e=k.plate(pts.map(([a,b])=>[a*U,(Y0+b)*U]),t*U,st,.3*U),h=new T.Group;h.rotation.y=PI/2;h.add(e);return h},z2=Z2,d=S.f1-1.5;
  /* depth is drawn on the plate's x; the turn puts it on -z, the rear */
  for(const s of [-1,1]){const w=[[90,111],[40.5,111],[40.5,92],[60,92],[60,17.6],[90,17.6]].map(([x,y])=>[x*s*U,y*U]);const e=k.plate(s>0?w:w.slice().reverse(),2.4*U,st,.4*U);R(e,0,0,Z2);screw2(s*50,106);screw2(s*80.5,41)}
  function screw2(x,y){R(k.screw(3.4*U),x,y,Z2+2.4)}
  const arc=(cx,cy,r)=>{const o=[];for(let i=0;i<=8;i++){const a=PI/2-i/8*PI/2;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}return o};
  const strip=[[z2,89],...arc(d-21,68,21),[d,9]],inn=[[d-2,9],...arc(d-21,68,19).reverse(),[z2,87]],cover=side([...strip,...inn],118);put(g,cover,-59,0,0);
  const arm=[[z2,87],...arc(d-21,68,19),[d-2,17],[z2,17]];for(const s of [-1,1])put(g,side(arm,2),s*58-1,0,0);
  const up=[[60,-1],[62,6],[67,11],[76,12.6],[104,12.6],[104,57.6],[d-2.4,57.6],[d-2.4,-1]];for(const s of [-1,1]){put(g,side(up,2),s*62.4-1,0,0);const f=k.face(g,s<0?'front':'rear',s*63.6*U,0,0),q=(o,z,y)=>put(f,o,s<0?-z:z,Y0+y,0);for(const [z,y] of [[114,52.5],[150,52.5],[132,17]])q(k.screw(3*U),z,y);for(const [z,y] of [[132,52.5],[114,34.5],[127,31],[132,34.5],[147,29],[114,17],[122,13.6]])q(cyl(1.7,.2,blk,14),z,y)}
  for(const [x,y] of [[-50,58],[50,58],[-50,28],[50,28]]){R(cyl(1.7,.2,blk,14),x,y,d+.1)}
  /* flat plate: 300 mm wide, round at the front, ten 8 mm holes */
  const w=150,L0=d+20.2+(S.f0+20.2)*-1,r=24,pts=[];for(let i=0;i<=8;i++){const a=PI+i/8*PI/2;pts.push([-w+r+Math.cos(a)*r,-L0/2+r+Math.sin(a)*r])}for(let i=0;i<=8;i++){const a=PI*1.5+i/8*PI/2;pts.push([w-r+Math.cos(a)*r,-L0/2+r+Math.sin(a)*r])}pts.push([w,L0/2],[-w,L0/2]);
  const h=k.face(g,'top',0,(Y0-3.2)*U,-(S.f0+d)/2*U);h.add(k.plate(pts.map(q=>q.map(v=>v*U)),2*U,st,.4*U));for(const [x,e] of [[135,15],[80,15],[105,45.3],[135,82],[80,82]])for(const s of [-1,1])put(h,cyl(4,.1,blk,20),s*x,-L0/2+e,2.02);
  for(const x of [-135,-80,80,135])for(const y of [-L0/2+17,L0/2-22])put(h,rb(19,14,2.6,3,DK('#0a0a0b',.9),.4),x,y,-2.6);
  P('stand',g,{zoom:15,n:[.7,.3,-1],at:[0,(Y0+45)*U,-130*U]});k.extra('stand',g)}
}
