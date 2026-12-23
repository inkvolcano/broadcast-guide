/* 3D model of the JVC DT-V9L5 and DT-F9L5. Sizes in mm, measured from the front, side and rear drawings on page 48 of JVC's instructions
   LCT2707-001A-H. The front panel follows page 27, the rear pages 28 and 29, the foot plate of the stand page 24. Colours come from the photos on JVC's product pages. */
const U=1/28;
const S9={W:217,H:176,d1:26.3,d2:98.9,zc:98.9,zb:-9.1,zs:-1.5,scr:[108.4,79.8,177,110.8],open:[108.5,79.8,196.9,120],tally:[108.5,9],strip:14.7,band:144.6,bar:148.8,pan:[7.4,209.5],
 kn:[25.4,41.9,58.3,74.9],ky:160.6,ar:[[93.9,161],[105.9,155.6],[105.9,166.3],[117.9,161]],menu:[130,166.3],b:[145.3,157.4,169.2,181.2],by:[155.6,166.3],led:[191.8,155.6],dc:[191.8,166.5],pw:[201.7,161.1,10.3,7.6],holes:[[7,18.7],[7,140.4]],lbl:.9};
function buildMon(k,model){
 const T=k.T,PI=Math.PI,V=model!='F',S=S9,W=S.W,H=S.H,Y0=-H/2;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#2b2d2f',.62),bez=DK('#26282a',.6),pan=DK('#232527',.62),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),stand=DK('#1a1b1d',.55),key=DK('#8f9394',.45),keyD=DK('#26282a',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb';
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
 /* the strip above and the band under the panel stand 1.5 mm proud, the control panel lies 9 mm deep (side drawing) */
 F(rb(W,S.strip,14,2.2,body,.6),W/2,S.strip/2,-14);F(rb(W,S.bar-S.band,14,1.6,body,.6),W/2,(S.bar+S.band)/2,-14);
 F(rb(W,H-S.bar,5,2,body,.4),W/2,(H+S.bar)/2,-5);
 /* sloping edge between the frame and the panel */
 {const zf=S.zs-.4,zb=-10,o=[[ox-ow/2,oy-oh/2],[ox+ow/2,oy-oh/2],[ox+ow/2,oy+oh/2],[ox-ow/2,oy+oh/2]],i=[[sx-sw/2,sy-sh/2],[sx+sw/2,sy-sh/2],[sx+sw/2,sy+sh/2],[sx-sw/2,sy+sh/2]],v=[];const q=(a,za)=>[(a[0]-W/2)*U,(H/2-a[1])*U,za*U];for(let n=0;n<4;n++){const m=(n+1)%4,A=q(o[n],zf),B=q(o[m],zf),C=q(i[n],zb),D=q(i[m],zb);v.push(...A,...C,...B,...B,...C,...D)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,blk);e.material=e.material.clone();e.material.side=T.DoubleSide;FR.add(e)}
 F(box(ow,oh,1,blk),ox,oy,-13);
 {const s=k.screen(sw*U,sh*U,1280,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{off:false,sync:true}));F(s,sx,sy,-10);P('screen',s,{zoom:W*U*1.05,n:[0,0,1]})}
 for(const x of [2,W-2])F(box(.4,S.band-S.strip,.1,blk),x,(S.band+S.strip)/2,S.zs);
 {const g=new T.Group;FR.add(g);for(const [x,y] of S.holes)for(const u of [x,W-x]){put(g,ring(2.6,1.8,.4,metD),u-W/2,H/2-y,S.zs);put(g,cyl(1.8,.1,blk,16),u-W/2,H/2-y,S.zs+.03)}P('filter',g,{zoom:9,n:[0,0,1]})}
 /* tally lamp, 1.3 mm proud */
 {const g=new T.Group;g.add(rb(60.4,5.9,1.3,2.9,DK('#d5dad6',.3),.3));const q=k.screen(57*U,4*U,128,(c,w,h,st)=>{const t=st.tally;c.fillStyle='#c9cfca';c.fillRect(0,0,w,h);if(t=='half'){c.fillStyle='#e23b3b';c.fillRect(0,0,w/2,h);c.fillStyle='#38b24a';c.fillRect(w/2,0,w/2,h)}else if(t){c.fillStyle=t;c.fillRect(0,0,w,h)}});put(g,q,0,0,1.35);F(g,S.tally[0],S.tally[1],0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 27 ---------- */
 const barH=H-S.bar,barY=(H+S.bar)/2;F(rb(S.pan[1]-S.pan[0],barH-3,.9,1,pan,.2),(S.pan[0]+S.pan[1])/2,barY+.4,0);
 /* the two upright guards beside the control panel */
 for(const s of [-1,1]){const g=new T.Group;put(g,rb(5.7,24,8.8,1.2,DK('#2b2d2f',.55),.8),0,0,0);put(g,rb(3.4,20.4,.3,1,blk,.1),0,0,8.7);F(g,s<0?3.9:W-4.1,162.2,0)}
 {const g=new T.Group;g.add(ring(3.8,2.9,.9,metD));put(g,ring(2.9,1.7,1.5,DK('#3a3d3f',.4)),0,0,0);put(g,cyl(1.7,.2,blk,20),0,0,.4);F(g,12.8,S.ky,.9);P('phones',g,{zoom:3.4});const h=k.screen(4.4*U,4*U,64,(c,w,h)=>{c.fillStyle='#232527';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=4;c.beginPath();c.arc(w/2,28,18,Math.PI,0);c.stroke();c.fillRect(w/2-22,28,8,18);c.fillRect(w/2+14,28,8,18)});F(h,12.8,S.ky+8,.95)}
 for(const [x,w] of [[37,11.4],[200.7,11.4]])F(box(w,1.4,.3,dark),x,149.8,.9);
 /* knobs */
 [['phase','PHASE'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST']].forEach(([id,l],i)=>{const x=S.kn[i],y=S.ky,g=new T.Group;g.add(k.tube(5.6*U,4.7*U,0,7.4*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,6.4,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.2,Math.sin(a)*5.2,3.4)}put(g,cyl(4.5,.4,DK('#2c2e30',.4)),0,0,7.3);put(g,box(.8,2.2,.2,ink),0,3,7.8);F(ring(6,5.7,.12,DK('#1c1d1f',.6)),x,y,.9);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,.9)}FT(l,x+2,y+9.4,1.7);const G=k.screen(2.8*U,2.8*U,48,(c,w,h)=>{c.fillStyle='#232527';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==2?8:15,0,7);c.stroke();if(i==3){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==2)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==1)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x-5.6,y+9.4,.95)});
 /* buttons; the lamp behind a button lights yellow-green on the photos */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||6.6,h=o.h||4.5;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,2.2,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#d6ff62':'#9da2a3';c2.fillRect(0,0,a,b)});put(c,q,0,0,2.25)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,2.26)}F(g,x,y,.9);P(id,c,{press:1,zoom:3.6})};
 const [aL,aU,aD,aR]=S.ar;btn('left',...aL,null,{m:keyD,tri:PI});btn('up',...aU,null,{m:keyD,tri:PI/2});btn('down',...aD,null,{m:keyD,tri:-PI/2});btn('right',...aR,null,{m:keyD,tri:0});

 {const l=aL[0]-5.6,r=aR[0]+5.4,t=aU[1]-4.6,b=aD[1]+7;for(const [x,y,w,h] of [[(l+r)/2,t,r-l,.3],[(l+r)/2,b,r-l,.3],[l,(t+b)/2,.3,b-t],[r,(t+b)/2,.3,b-t]])F(box(w,h,.06,ink),x,y,.92)}
 FT('MUTING',aU[0]+1,aU[1]+4.5,1.5);FT('FUNCTION',aD[0],aD[1]+4.3,1.5);FT('VOL.-',aL[0]+1,aL[1]+4.3,1.5);FT('VOL.+',aR[0]-1,aR[1]+4.3,1.5);
 btn('menu',...S.menu,null,{m:keyD});FT('MENU',S.menu[0],S.menu[1]+4.3,1.5);
 [['check','SCR.CHK.','check',0,0],['marker','MARKER','marker',1,0],['sdi1','SDI 1','inSDI1',2,0],['sdi2','SDI 2','inSDI2',3,0],['f1','F1','none',0,1],['scope','SCOPE','scope',1,1],['video','VIDEO/COMPO.','inVIDEO',2,1],['hdmi','HDMI','inHDMI',3,1]].forEach(([id,l,q,i,r])=>{btn(id,S.b[i],S.by[r],q);FT(l,S.b[i]-(id=='video'?.8:0),S.by[r]+4.3,id=='video'?1.25:1.45)});
 FT('INPUT',(S.b[2]+S.b[3])/2,S.by[0]-4,1.4);
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.5,1,.4,dark));const q=k.screen(1.9*U,1.9*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,.9);P(id,g,{zoom:3})};
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');led('dclamp',...S.dc,()=>'#3a3d3e');FT(V?'DC':'BATT.',S.dc[0],S.dc[1]-3.6,1.5);
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#232527';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-7,.95)}

 /* ---------- rear boxes. X and Y turn the pixels of the rear drawing on page 48 into mm ---------- */
 const X=p=>(p-603)/5.24,Y=p=>(958-p)/5.24,z1=S.d1,ZA=61.5,ZT=V?98.9:ZA,box2=DK('#2a2c2e',.62),screw=(px,py,z,r=2.4)=>R(k.screw(r*U),X(px),Y(py),z);
 R(rb(208,164.4,ZA-z1,1.6,box2,.6),0,82.8,z1);if(V)R(rb(208,164.4,98.9-ZA-.6,1.6,box2,.6),0,82.8,ZA+.6);
 /* carry handle, side drawing: 9.5 mm high, 24.6 mm deep */
 {const g=new T.Group,prof=[[-12.3,0],[12.3,0],[10.9,8.6],[9.6,9.5],[-9.6,9.5],[-10.9,8.6]].map(p=>p.map(v=>v*U)),e=(w,x)=>{const q=k.plate(prof,w*U,dark,.6*U),h=new T.Group;h.rotation.y=PI/2;h.add(q);put(g,h,x-w/2,0,0);};e(31.5,-87.5);e(31.5,87.5);put(g,rb(143.6,5.6,18,1,dark,.4),0,5.4,-9);for(const y of [-1.7,0,1.7])put(g,box(143,.35,.2,blk),0,5.4+y,9.05);for(const x of [-81,81]){const c=cyl(3.4,.8,metD);c.rotation.x=-PI/2;put(g,c,x,9.4,0)}R(g,0,165,47.7);P('handle',g,{zoom:7,n:[0,.6,1]})}
 /* side with the sockets, drawn on page 48 */
 {const f=k.face(root,'rear',104*U,0,0),q=k.face(root,'rear',W/2*U,0,0),G=(z0,y0,skip)=>{const l=[];for(let r=0;r<5;r++)for(let c=0;c<6;c++)if(!(skip&&r==0&&c==3))l.push([z0+c*4.5,Y0+y0-r*4.5,.05]);return l};
  if(V){const s=new T.Group,l=G(32.6,154.9);s.add(rb(27,22.5,.12,1,box2,0));s.children[0].position.set(43.85*U,(Y0+145.9)*U,0);s.add(many(l.map(p=>[p[0],p[1],.16]),disc(1.5,12),'#030304'));f.add(s);P('speaker',s,{zoom:4,at:[43.85*U,(Y0+145.9)*U,0]});put(f,many([...G(32.6,125.5,1),...G(32.6,28.6),...G(69.5,28.6)],disc(1.5,12),'#030304'),0,0,.05)}
  for(const z of [33,40,47])put(f,rb(3.2,38.6,.15,1.5,blk,0),z,Y0+82.7,0);put(f,ring(6.9,5,.5,metD),37,Y0+54.3,0);put(f,k.screw(4.6*U),37,Y0+54.3,0);const a=k.plate([[0,0],[2.2,2.6],[2.2,1.2],[3.8,1.2],[3.8,-1.2],[2.2,-1.2],[2.2,-2.6]].map(p=>p.map(v=>v*U)).reverse(),.06*U,k.mat(ink),0);put(f,a,46,Y0+54.3,0);
  for(const y of [148.6,29])put(q,ring(2,1,.3,metD),17.4,Y0+y,0)}

 /* ---------- sockets that both models have, pages 28 and 29 ---------- */
 const bnc=(id,px,py,z=ZT)=>{const x=X(px),y=Y(py),g=new T.Group;g.add(ring(7.2,4.7,.8,metD));put(g,cyl(4.7,9,met),0,0,0);put(g,cyl(3.7,.2,blk),0,0,8.9);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,9);put(g,cyl(.6,.9,gold,12),0,0,8.9);const p=cyl(1,11.6,met,12);p.rotation.x=PI/2;put(g,p,0,5.8,6);R(g,x,y,z);P(id,g,{zoom:4.5})};
 const rca=(id,px,py)=>{const g=new T.Group;g.add(cyl(5.7,.8,metD));put(g,cyl(4.2,7,met),0,0,0);put(g,cyl(3.3,.3,k.mat('#e8ebea')),0,0,6.9);put(g,cyl(1.5,.2,blk,16),0,0,7.2);R(g,X(px),Y(py),ZT);P(id,g,{zoom:4.5})};
 for(const [id,x,y] of [['vidin',968,208],['vidout',1077,208],['compin',968,302],['compin',1077,302],['sdiin1',1078,491],['sdiin2',1078,585],['sdiout',1078,680]])bnc(id,x,y);
 rca('audioin',948,392);rca('monout',1021,392);rca('monout',1095,392);
 for(const [x,y] of [[1023,184],[941,255],[1051,255],[986,430],[1059,430],[1043,538],[1115,722]])screw(x,y,ZT,3.2);
 {const g=new T.Group;if(V)put(g,rb(25.2,38,1,2.4,dark,.2),-3.4,0,0);const z0=V?1:0,p=(l,t,m,z)=>{const q=k.plate(l.map(a=>a.map(v=>v*U)),t*U,m,.1*U);q.rotation.z=PI/2;put(g,q,0,0,z)};p([[-7.8,2.8],[7.8,2.8],[7.8,-.6],[5.8,-2.8],[-5.8,-2.8],[-7.8,-.6]],.8,met,z0);p([[-6.8,1.9],[6.8,1.9],[6.8,-.3],[5.2,-1.9],[-5.2,-1.9],[-6.8,-.3]],.1,blk,z0+.85);put(g,box(.7,10,.3,'#3a3d3e'),-.3,0,z0+1);for(const y of [13.9,-13.8])put(g,k.screw(3.1*U),-.6,y,z0);put(g,cyl(1.5,.1,blk,14),-9.9,0,z0+.02);R(g,X(977),Y(575),ZT);P('hdmiin',g,{zoom:4.2})}
 {const g=new T.Group;g.add(rb(17.2,36.8,1,2.6,dark,.2));const d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1);for(const y of [-12.4,12.4])put(g,k.cyl(2.5*U,2.6*U,met,{seg:6}),0,y,.8);R(g,X(968),Y(811.5),ZT);P('rs232',g,{zoom:4.2})}
 {const g=new T.Group;g.add(rb(15.8,15.5,.6,.6,metD,.1));put(g,box(11,10.6,.3,blk),0,0,.5);put(g,box(6,1.8,.2,blk),0,6.1,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.2,.75);g.rotation.z=PI/2;R(g,X(1078),Y(838),ZT);P('remote',g,{zoom:4.2})}
 /* lettering and lines, page 28 */
 const RC=(s,px,py,h=2)=>RT(s,X(px),Y(py),h,ZT),ln=(x0,y0,x1,y1)=>R(box(Math.max(.3,Math.abs(X(x1)-X(x0))),Math.max(.3,Math.abs(Y(y1)-Y(y0))),.05,ink),X((x0+x1)/2),Y((y0+y1)/2),ZT+.05),fr=(a,b,c,d)=>{ln(a,b,c,b);ln(a,d,c,d);ln(a,b,a,d);ln(c,b,c,d)};
 RC('VIDEO/COMPONENT',1026,139,2.2);RC('IN  -  Y/VBS  -  OUT',1026,157,1.8);RC('PB\nIN',1013,267,1.5);RC('PR\nIN',1118,262,1.4);RC('IN',948,432,1.4);RC('OUT2',1021,432,1.4);RC('OUT1',1096,432,1.4);RC('AUDIO',966,452,2);RC('IN 1',1118,526,1.6);RC('IN 2',1118,622,1.6);RC('SWITCHED OUT',1066,733,1.4);RC('E. AUDIO HD/SD SDI',1080,750,1.5);RC('with LEVEL METER',1080,768,1.4);RC('HDMI',962,697,2.2);RC('RS-232C',966,918,1.7);RC('MAKE/TRIGGER',1080,888,1.6);RC('REMOTE',1090,928,2);
 ln(922,127,922,347);ln(1131,127,1131,347);ln(922,347,1131,347);ln(1131,352,1131,458);

 if(V){/* ---------- DT-V9L5 ---------- */
  fr(80,195,244,614);fr(80,672,248,936);RC('POWER',138,218,2);RC('AC IN',150,414,1.7);RC('DC',178,684,1.8);RC('ON',190,703,1.5);RC('OFF',191,722,1.5);RC('DC IN',178,790,1.7);
  {const s=new T.Group;s.add(rb(16.8,22.7,1.2,.8,dark,.3));const n=rb(10.2,16,3.6,.8,blk,.4);n.rotation.x=-.14;put(s,n,0,0,.8);put(s,ring(1.7,1.4,.1,k.mat(ink)),0,-5,4.6);put(s,box(.5,3,.1,ink),0,5,3.9);R(s,X(138),Y(300),ZT);P('mains',s,{zoom:4});
   const g=new T.Group;g.add(rb(24,33,1.6,1.4,dark,.3));put(g,k.plate([[-7.8,11.8],[2.8,11.8],[8,7.4],[8,-7.4],[2.8,-11.8],[-7.8,-11.8]].map(p=>p.map(v=>v*U)).reverse(),.3*U,DK('#6e7376',.5),0),0,0,1.6);for(const [x,y] of [[-2,7],[2.2,0],[-2,-7]])put(g,box(4.4,2,5,met),x,y,1);R(g,X(167.5),Y(517),ZT);P('acin',g,{zoom:4.4});
   for(const y of [386,648])R(ring(2.9,1.7,.8,metD),X(168),Y(y),ZT);screw(225,352,ZT,4);screw(121,777,ZT,4);for(const y of [148,770]){R(rb(9.2,13,.6,1,box2,.1),X(291),Y(y),ZT);screw(288,y-(y<500?2:9),ZT+.6,3.8)}}
  /* raised plate with vents, VESA and battery holes */
  R(rb(110.2,132.4,17.1,1,box2,.4),0,95.7,98.9);const Z3=116;
  {const st=(px,a,b)=>R(rb(4,(b-a)/5.24,.1,2,'#050506',0),X(px),Y((a+b)/2),Z3);for(const x of [379,429,478,528,677,727,777,827]){const o=x==379||x==827;st(x,107,337);st(x,450,o?615:701);if(o)st(x,657,701)}
   const H1=(x,y,r=2)=>{const o=new T.Group;o.add(ring(r+.7,r,.25,metD));put(o,cyl(r,.1,blk,14),0,0,.05);R(o,X(x),Y(y),Z3);return o};
   const v=new T.Group;RE.add(v);for(const [x,y] of [[341,145],[865,145],[342,670],[864,670],[405,368],[800,368],[405,761],[800,761]])v.add(H1(x,y));P('vesa',v,{zoom:8,at:[0,(Y0+96)*U,Z3*U]});
   const b=new T.Group;RE.add(b);for(const [x,y,l,s] of [[582,129,'3',-1],[582,198,'2',-1],[601,369,'1',1],[671,418,'4',1],[582,444,'3',-1],[582,512,'2',-1],[601,684,'1',1],[671,732,'4',1]]){b.add(H1(x,y));put(b,txt(l,3.2),X(x)+s*5,Y0+Y(y),Z3+.2)}P('batholes',b,{zoom:8,at:[0,(Y0+100)*U,Z3*U]});
   for(const [x,y] of [[367,635],[839,635],[367,725],[839,725]])H1(x,y);
   const l=new T.Group;l.add(rb(2.9,6.9,.3,1.4,metD,.05));put(l,rb(1.9,5.8,.1,.9,blk,0),0,0,.3);R(l,X(603),Y(302),Z3);P('security',l,{zoom:3.2});
   for(const s of ['front','rear']){const f=k.face(root,s,(s=='rear'?1:-1)*55.1*U,0,0),l=[];for(const y0 of [150.4,86.9])for(let i=0;i<5;i++){l.push([(s=='rear'?1:-1)*104.8,Y0+y0-i*10]);l.push([(s=='rear'?1:-1)*109.9,Y0+y0-5-i*10])}put(f,many(l,disc(2,12),'#050506'),0,0,.06)}}
  dc(162,864,136.5,706);

  /* ---------- stand in the higher position: comb plate, two hinges, cover and foot plate ---------- */
  {const g=k.group(root,0,0,0),st=DK('#17181a',.5),yb=Y0,bx=(o,x,y,z)=>put(g,o,x,Y0+y,-z);
   const sr=(o,x,y,z)=>{const q=new T.Group;q.rotation.y=PI;q.add(o);put(g,q,-x,Y0+y,-z)};
   sr(rb(108.8,32.6,2,2,st,.4),0,13.4,99);for(let i=0;i<8;i++)sr(rb(5.2,29,.1,2.4,blk,0),X(428+i*49.7),12,101);for(const [x,y] of [[367,829],[839,829],[367,918],[839,918]])sr(k.screw(3.9*U),X(x),Y(y),101);
   const arm=[[98.9,2],[103.3,2],[125,-4.4],[130.3,-9.5],[152.8,-34],[152.8,-36.6],[110.7,-36.6],[105.5,-22],[103,-16.2],[98.9,-16.2]],side=(pts,t)=>{const e=k.plate(pts.map(([a,b])=>[a*U,(yb+b)*U]),t*U,st,.3*U),h=new T.Group;h.rotation.y=PI/2;h.add(e);return h};
   for(const s of [-1,1]){put(g,side(arm,3.2),s*54.2-1.6,0,0);const f=k.face(g,s<0?'front':'rear',s*55.8*U,0,0),z=117.8,q=(o,z,y,d=0)=>put(f,o,s<0?-z:z,Y0+y,d);q(ring(13,12.4,.15,metD),z,-16.2);q(cyl(5.8,2.2,dark),z,-16.2);const t=box(4,.35,.1,ink);t.rotation.z=(s<0?1:-1)*PI/4;q(t,z+9,-25.2,.15)}
   put(g,side([[104.5,-14],[124,-8],[129,-11],[151,-34.5],[151,-36.4],[111.8,-36.4],[107,-22]],102.6),-51.3,0,0);
   {const h=new T.Group,n=new T.Vector3(0,.735,-.678);for(const x of [-44.2,44.2]){const c=cyl(3,.8,metD);put(h,c,x,0,0);c.lookAt(c.position.clone().add(n))}put(g,h,0,Y0-24.6,-145.2)}
   /* foot plate: 186 x 172 mm, both ends cut in as in the drawings on page 24 */
   const w=93,a=86,c=5,pts=[[-w+c,-a],[-70,-a],[-56,-a+7],[56,-a+7],[70,-a],[w-c,-a],[w,-a+c],[w,a-c],[w-c,a],[82,a],[50,a-20],[-50,a-20],[-82,a],[-w+c,a],[-w,a-c]],p=k.face(g,'top',0,(Y0-40.4)*U,-99*U);const shp=new T.Shape;pts.forEach((q,i)=>shp[i?'lineTo':'moveTo'](q[0]*U,q[1]*U));shp.closePath();
   for(const s of [-1,1]){const h=new T.Path,cx=s*27,cy=-44;h.absarc((cx+13)*U,cy*U,4*U,-PI/2,PI/2);h.absarc((cx-13)*U,cy*U,4*U,PI/2,PI*1.5);h.closePath();shp.holes.push(h)}
   p.add(k.ext(shp,3.8*U,st,.4*U));for(const x of [-41,41])for(const y of [a-32,a-60])put(p,cyl(2.6,.1,blk,16),x,y,3.85);
   for(const x of [-84,84])for(const z of [21.7,110.2,175.4])put(p,cyl(7.4,2.1,DK('#0a0a0b',.9)),x,z-99,-2.1);
   P('stand',g,{zoom:11,n:[.7,.3,-1],at:[0,(Y0-25)*U,-110*U]});k.extra('stand',g)}
 }else{/* ---------- DT-F9L5: X6 and Y6 turn the pixels of the rear drawing on page 28 into mm ---------- */
  const X6=p=>(p-676)/6.1,Y6=p=>(1100-p)/6.1,R6=(o,x,y,z)=>R(o,X6(x),Y6(y),z);
  {const g=new T.Group;g.add(rb(60.5,5.4,1,2.6,DK('#d5dad6',.3),.2));const q=k.screen(57*U,3.4*U,128,(c,w,h,st)=>{c.fillStyle=st.back?'#e23b3b':'#c9cfca';c.fillRect(0,0,w,h)});put(g,q,0,0,1.05);R6(g,342.5,145.5,ZA);P('backtally',g,{zoom:4.6})}
  dc(119.6,863.5,155.6,723.3);R6(k.screw(4*U),220,891,ZA);RT('POWER',X6(154),Y6(778),1.9,ZA);RT('ON',X6(205),Y6(812),1.5,ZA);RT('OFF',X6(207),Y6(838),1.5,ZA);RT('DC IN',X6(150),Y6(908),1.6,ZA);
  /* bar beside the switch */
  {const c=new T.CatmullRomCurve3([[0,24,-1],[0,24,15],[0,22,20],[0,18,22],[0,6,22],[0,2,20],[0,0,15],[0,0,-1]].map(p=>new T.Vector3(...p.map(v=>v*U))),false,'catmullrom',.2),b=k.mesh(new T.TubeGeometry(c,48,2.1*U,14),dark);R(b,-96.7,37,ZA)}
  /* V-mount plate */
  {const g=new T.Group,zp=11.6,mt=DK('#1c1d1f',.55);g.add(rb(82,143,zp,6,mt,1));const q=(o,x,y,z=zp)=>put(g,o,(x-675)/6.1,(653-y)/6.1,z);
   put(g,rb(74,10.4,4.8,3,mt,1),0,64.6,zp-.4);for(const [x,y] of [[544,343],[811,344],[874,256],[874,320],[480,427],[480,490],[543,739],[811,739],[479,772],[873,913],[873,977],[479,987]]){const z=y<322?zp+4.4:zp;q(ring(4.7,3.9,.3,metD),x,y,z);q(cyl(3.9,.1,blk,20),x,y,z)}
   for(const [x,y,h] of [[828,260,12.5],[444,761,20.3],[908,853,12.6]])q(rb(4.1,h,.1,2,blk,0),x,y,y<300?zp+4.4:zp);
   const vb=[[-20.2,21.9],[20.2,21.9],[20.2,-12.6],[14.8,-20],[12.6,-21.9],[-12.6,-21.9],[-14.8,-20],[-20.2,-12.6]].map(p=>p.map(v=>v*U)).reverse();{const s=new T.Shape;vb.forEach((p,i)=>s[i?'lineTo':'moveTo'](p[0],p[1]));s.closePath();const h=new T.Path;[[-13.5,21],[13.5,21],[4.7,-16.6],[-4.7,-16.6]].forEach((p,i)=>h[i?'lineTo':'moveTo'](p[0]*U,p[1]*U));h.closePath();s.holes.push(h);q(k.ext(s,5*U,mt,.3*U),676.5,618)}
   for(const [x,y] of [[676,508],[579,680],[774,679]])q(k.screw(2.6*U),x,y,x==676?zp:zp+5);
   q(rb(43.3,25,9.6,1.4,mt,.6),677,998);q(box(37.6,7.4,.1,blk),677,995,zp+9.65);q(cyl(3.4,.1,blk,20),706,1362-717-9,zp+5.02);for(const [x,y] of [[571,947],[781,947],[530,1028],[823,1028]])q(k.screw(2.6*U),x,y,Math.abs(x-677)>140?zp:zp+9.6);
   const e=new T.Group;put(e,cyl(3,9,metD),0,0,0);put(e,cyl(5,3.4,dark),0,0,8);e.rotation.y=-PI/2;put(g,e,-40.5,(653-594)/6.1,5.6);
   R(g,0,73.3,ZA);P('batmount',g,{zoom:7})}
 }
 function dc(px,py,sx,sy){const n=new T.Group;n.add(rb(8.2,10,.9,.8,dark,.2));put(n,rb(5.4,7.4,2.4,.6,DK('#8f9394',.45),.3),0,0,.6);R(n,X(sx),Y(sy),ZT);P('dcswitch',n,{zoom:3.6});
  const g=new T.Group;g.add(rb(25,23.4,1,1.2,dark,.2));put(g,k.xlr(4,{r:8.1*U,male:1,a:PI/4}),0,0,1);put(g,k.screw(2.4*U),-9.1,8.2,1);put(g,k.screw(2.4*U),9,-8.1,1);R(g,X(px),Y(py),ZT);P('dcin',g,{zoom:4.2})}
}
