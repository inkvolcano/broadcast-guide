/* 3D model of the JVC DT-V17L3D. Scale: 1 unit = 40 mm.
   Sizes and positions are measured in millimetres from the front, side and rear drawings on page 22 of JVC's instructions LCT2457-001A.
   The front panel follows page 6, the terminals page 8 and the foot plate pages 4 and 5. The colours follow photos of the DT-V9L3D from the same series.
   F: millimetres from the left and top of the front. G: millimetres from the left and top of the rear, as you look at the rear.
   d1 depth of the frame, dc depth of the connector panel, d2 depth of the rear cover. */
const U=1/40;
const S={W:395,H:304,d1:40,dc:66.5,d2:86,scr:[197.5,139.3,367.2,229.5],open:[197.5,139.4,377,231.8],tally:[197.6,10.6],bar:270.5,gr:[[16,41],[353.9,378.9]],pan:[44.4,350],hook:[[3.7,13.7],[381.3,391.3]],lbl:.86,
 kn:[60.5,78.3,96,113.9,131.8],ky:284.9,ar:[[155.8,284.6],[168.6,279.4],[168.6,290.2],[181.5,284.6]],menu:[194.3,290.2],a:[209.6,222.4,235.6,248.3],ay:[279,290.1],b:[263.3,276.1,288.2,302.5,315.4],by:284.5,led:[328.1,279.9],dc2:[328.1,290.5],pw:[340.2,284.3,10.8,8.8],holes:[[5.5,43],[5.5,235.3]],
 box:[19,19.8,377,290.4],cov:96.4,rj:[42.8,49.3,67.5,86.8],sdi:[71.3,43.8,59.2,75.1],d9:[42,119],dvi:[71.1,114.6,19.6,42.2],cap:[51.2,160.2],bx:[39.8,61.6],by2:[201.4,219,236.6,254.2],rx:[39.8,53.8,69.4,82.9],ry:275.8,
 sv:[[32.6,100],[120.4,187.8],[208.2,275.6]],
 sc:[[11.8,15],[383.5,15],[11.8,293.2],[383.5,293.2],[88.5,46.5],[88.5,59.2],[86,245.5],[301,141.2],[332.5,229.3],[122,294.8],[249.7,294.8]],
 sh:[[74.8,15],[320.5,15],[11.8,283.5],[383.5,283.5],[119.3,47.7],[276.6,47.7],[291.6,259.9],[340.9,259.9],...[42.9,91.9,141.2,190.5,239.7].flatMap(y=>[[13.8,y],[381.7,y]])]};
function buildMon(k){
 const T=k.T,PI=Math.PI,W=S.W,H=S.H,Y0=-H/2;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#2a2b2f',.6),pan=DK('#1b1c1e',.62),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),key=DK('#7f837f',.45),keyD=DK('#222427',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0);
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z+(y>S.bar?ZF:0)),R=(o,x,y,z=0)=>put(RE,o,x,Y0+y,z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),ZF=-4.2,FT=(s,x,y,h=1.9,o)=>F(txt(s,h*S.lbl*1.08,o),x,y,.06),RT=(s,x,y,h=2.6,z,o)=>R(txt(s,h,o),x,y,(z??Z2)+.25);
 const P=(id,o,q)=>k.part(id,o,q),Z1=S.d1,Z2=S.d2,ZC=S.dc,G=(o,x,y,z)=>put(RE,o,x-W/2,H/2-y,z),GT=(s,x,y,h=2.6,z,o)=>G(txt(s,h,o),x,y,(z??ZC)+.25);
 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=10)=>new T.CircleGeometry(r*U,s);

 /* ---------- body: frame with a recess for the panel ---------- */
 const [ox,oy,ow,oh]=S.open,[sx,sy,sw,sh]=S.scr;
 F(rb(W,H,Z1-14,3,body,.8),W/2,H/2,-Z1);
 {const s=new T.Shape,a=W/2*U,b=H/2*U,r=3*U;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,PI/2,PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,PI,PI*1.5);
  const h=new T.Path,cx=(ox-W/2)*U,cy=(H/2-oy)*U,w=ow/2*U,q=oh/2*U;h.moveTo(cx-w,cy-q);h.lineTo(cx-w,cy+q);h.lineTo(cx+w,cy+q);h.lineTo(cx+w,cy-q);h.closePath();s.holes.push(h);put(FR,k.ext(s,9.5*U,body,.4*U),0,0,-15)}
 /* the strip above the panel and the bar under it stand 5 mm proud of the frame, as in the side view */
 F(rb(W,17.5,7,2.4,body,.7),W/2,8.75,-7);F(rb(W,6.5,7,1.6,body,.6),W/2,267.2,-7);
 {const zf=-5.4,zb=-11,o=[[ox-ow/2,oy-oh/2],[ox+ow/2,oy-oh/2],[ox+ow/2,oy+oh/2],[ox-ow/2,oy+oh/2]],i=[[sx-sw/2,sy-sh/2],[sx+sw/2,sy-sh/2],[sx+sw/2,sy+sh/2],[sx-sw/2,sy+sh/2]],v=[];const q=(a,za)=>[(a[0]-W/2)*U,(H/2-a[1])*U,za*U];for(let n=0;n<4;n++){const m=(n+1)%4,A=q(o[n],zf),B=q(o[m],zf),C=q(i[n],zb),D=q(i[m],zb);v.push(...A,...C,...B,...B,...C,...D)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,blk);e.material=e.material.clone();e.material.side=T.DoubleSide;FR.add(e)}
 F(box(ow,oh,1,blk),ox,oy,-14);
 {const s=k.screen(sw*U,sh*U,1536,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{off:false,sync:true}));F(s,sx,sy,-11);P('screen',s,{zoom:W*U*1.05,n:[0,0,1]})}
 for(const [x,y] of S.holes)for(const q of [x,W-x]){F(ring(1.1,.5,.2,metD),q,y,-5)}
 for(const [x,w] of [[77.8,11.5],[317,11]])F(box(w,.9,.3,dark),x,271.6,.1);for(const x of [105.3,197.4])F(cyl(.8,.3,dark,16),x,271.6,.1);
 /* tally lamp, 1.5 mm proud */
 {const g=new T.Group;g.add(rb(60.5,5.5,1.5,2.7,DK('#d5dad6',.3),.3));const q=k.screen(57*U,3.6*U,128,(c,w,h,st)=>{const t=st.tally;c.fillStyle='#c9cfca';c.fillRect(0,0,w,h);if(t=='half'){c.fillStyle='#e23b3b';c.fillRect(0,0,w/2,h);c.fillStyle='#38b24a';c.fillRect(w/2,0,w/2,h)}else if(t){c.fillStyle=t;c.fillRect(0,0,w,h)}});put(g,q,0,0,1.55);F(g,S.tally[0],S.tally[1],0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 6 ---------- */
 const barY=286.2;F(rb(S.pan[1]-S.pan[0],30,.5,1,pan,.1),(S.pan[0]+S.pan[1])/2,barY,-.5);
 S.gr.forEach(([a,b])=>{const pts=[];for(let c=0;c<13;c++)for(let q=0;q<13;q++)pts.push([(c-6)*2.06,(q-6)*2.03,.12]);const g=new T.Group;g.add(rb(29,29.5,.1,1,body,.02));g.add(many(pts,disc(.8),'#08090a'));F(g,(a+b)/2,286,0);P('speaker',g,{zoom:6})});
 for(const [a,b] of S.hook){const g=new T.Group;put(g,rb(b-a,28.4,4.2,1.8,body,.8),0,0,0);put(g,rb(4.4,24.8,.25,1.4,blk,.1),a<W/2?-1.8:1.8,0,4.1);F(g,(a+b)/2,286.7,0)}
 /* knobs */
 [['volume','VOLUME'],['phase','PHASE'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST']].forEach(([id,l],i)=>{const x=S.kn[i],y=S.ky,g=new T.Group;g.add(k.tube(5.4*U,4.7*U,0,4.2*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,3.6,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.2,Math.sin(a)*5.2,.3)}put(g,cyl(4.5,.4,DK('#25272a',.4)),0,0,4);put(g,cyl(.8,.12,ink,16),0,2.2,4.42);F(ring(6.2,5.8,.12,dark),x,y,0);F(g,x,y,0);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,0)}FT(l,x,y-9.9);const G=k.screen(3.4*U,3.4*U,48,(c,w,h)=>{c.fillStyle='#1b1c1e';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){c.moveTo(6,38);c.lineTo(42,38);c.lineTo(42,14);c.closePath();c.stroke()}else if(i==1){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==3?8:15,0,7);c.stroke();if(i==4){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==3)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==2)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x,y+10,.06)});
 /* buttons; the lamp behind a button lights green, as on the photos of the DT-V9L3D */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||7,h=o.h||5.2;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,1.4,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#7dff6a':'#838883';c2.fillRect(0,0,a,b)});put(c,q,0,0,1.45)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,1.46)}F(g,x,y,0);P(id,c,{press:1,zoom:3.6})};
 const [aL,aU,aD,aR]=S.ar;btn('left',...aL,null,{m:keyD,tri:PI});btn('up',...aU,null,{m:keyD,tri:PI/2});btn('down',...aD,null,{m:keyD,tri:-PI/2});btn('right',...aR,null,{m:keyD,tri:0});
 {const x0=aL[0]-6,x1=aR[0]+6.4,y0=aU[1]-8,y1=aD[1]+7.4;for(const [x,y,w,h] of [[(x0+x1)/2,y0,x1-x0,.35],[(x0+x1)/2,y1,x1-x0,.35],[x0,(y0+y1)/2,.35,y1-y0],[x1,(y0+y1)/2,.35,y1-y0]])F(box(w,h,.06,ink),x,y,.02)}
 FT('MUTING',aU[0]+1.6,aU[1]-4.7,1.7);
 btn('menu',...S.menu,null,{m:keyD});FT('MENU',S.menu[0],S.menu[1]-4.5,1.7);
 [['color','COLOR\nOFF'],['one','1:1'],['area','AREA\nMARKER'],['safe','SAFETY\nMARKER']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[0],id);FT(l,S.a[i],S.ay[0]-(l.includes('\n')?5.4:4.5),1.5)});
 [['check','SCREENS\nCHECK',0],['aspect','ASPECT',1],['wfm','WAVE\nFORM',2],['tc','T.C.',3]].forEach(([id,l,i])=>{btn(id,S.a[i],S.ay[1],id);FT(l,S.a[i],S.ay[1]+(l.includes('\n')?5.4:4.6),1.5)});
 const IN=[['sdi1','1','inSDI1'],['sdi2','2','inSDI2'],['dvi','DVI','inDVI'],['compo','COMPO.','inCOMPO'],['video','VIDEO','inVIDEO']];
 IN.forEach(([id,l,q],i)=>{btn(id,S.b[i],S.by,q);FT(l,S.b[i],S.by-(l.includes('\n')?5.6:4.6),1.6)});
 const bracket=(t,x0,x1,y)=>{const c=(x0+x1)/2,w=t.length*1.1+2;FT(t,c,y,1.6);for(const s of [-1,1]){const e=s<0?x0:x1;F(box(Math.abs(e-c)-w/2,.25,.05,ink),(e+c+s*w/2)/2,y,.02);F(box(.25,1.6,.05,ink),e,y+.8,.02)}};
 bracket('SDI',S.b[0],S.b[1],S.by-7);{const y=S.by+4.6,a=S.b[0]-3.4,b=S.b[4]+3.4;F(box(b-a,.25,.05,ink),(a+b)/2,y,.02);FT('INPUT SELECT',(a+b)/2,y+2.2,1.7)}
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.5,1,.4,dark));const q=k.screen(1.9*U,1.9*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,0);P(id,g,{zoom:3})};
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');
 led('dclamp',...S.dc2,()=>'#3a3d3e');FT('DC',S.dc2[0],S.dc2[1]-3.2,1.8);F(box(5.4,.25,.05,ink),S.led[0]+3.6,S.pw[1]-6.8,.02);F(box(.25,2.4,.05,ink),S.led[0]+.9,S.pw[1]-5.7,.02);
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#1b1c1e';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-6.8,.06)}

 /* ---------- rear: thin flange, box with the connector panel, and the deeper cover beside it ---------- */
 const slab=([x0,y0,x1,y1],z0,z1,m,q=2)=>G(rb(x1-x0,y1-y0,z1-z0,q,m,.6),(x0+x1)/2,(y0+y1)/2,z0),BX=S.box,CV=[S.cov,BX[1],BX[2],BX[3]],bodyR=DK('#212226',.6),wL='#eceeed';
 G(rb(377,295,1.2,5,body,.4),197.5,153,Z1-.4);slab(BX,Z1,ZC,bodyR);slab(CV,ZC,Z2,bodyR,4);
 const inR=(r,x,y)=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3],zAt=(x,y)=>inR(CV,x,y)?Z2:inR(BX,x,y)?ZC:Z1+.8;
 const hexG=(l,x0,x1,y0,y1,s=7.85)=>{const dy=s*.52,n=Math.max(1,Math.round((y1-y0)/dy));for(let r=0;r<=n;r++)for(let x=x0+(r%2?s/2:0);x<=x1+.1;x+=s)l.push([x-W/2,H/2-(y0+r*(y1-y0)/n)])};
 /* holes beside the connector panel */
 {const l=[];for(let i=0;i<26;i++){l.push([104-W/2,H/2-(32-0+i*6.93)]);l.push([100.4-W/2,H/2-(35.5+i*6.93)])}put(RE,many(l.filter(p=>p[1]>H/2-209),disc(1.4),'#050506'),0,0,Z2+.15)}
 /* side vents. Page 22 draws the side with the connectors; the step beside the connector panel follows page 5 and the side with POWER page 8 */
 {const grp=(f,x,cols,n)=>{const l=[];for(const [a,b] of S.sv.slice(n))for(let i=0;i<9;i++)cols.forEach((z,c)=>l.push([x*z,H/2-(a+i*(b-a-3.8)/8+(c%2)*3.8)]));put(f,many(l,disc(2),'#050506'),0,0,.12)};
  grp(k.face(root,'rear',(W/2-BX[0])*U,0,0),1,[45.6,49.8,53.6],0);grp(k.face(root,'rear',(W/2-S.cov)*U,0,0),1,[71.4,75.6,79.4],0);grp(k.face(root,'front',-(BX[2]-W/2)*U,0,0),-1,[48,52,56,60,64,68,72],0)}
 const screw=(x,y,r=4.1)=>G(k.screw(r*U),x,y,zAt(x,y));for(const [x,y] of S.sc)screw(x,y);for(const [a,b] of S.sh){G(cyl(1.5,.15,blk,12),a,b,zAt(a,b))}
 const hl=(x0,x1,y,z=ZC)=>G(box(Math.abs(x1-x0),.3,.08,wL),(x0+x1)/2,y,z+.05),vl=(x,y0,y1,z=ZC)=>G(box(.3,Math.abs(y1-y0),.08,wL),x,(y0+y1)/2,z+.05),bxl=(x0,y0,x1,y1,z=ZC)=>{hl(x0,x1,y0,z);hl(x0,x1,y1,z);vl(x0,y0,y1,z);vl(x1,y0,y1,z)};
 /* REMOTE: three RJ-45 and one D-sub */
 const [xR,...yR]=S.rj;yR.forEach((y,i)=>{const g=new T.Group;g.add(rb(15.6,15.6,.6,.6,metD,.1));put(g,box(12.4,8,.3,blk),0,-1.5,.5);put(g,box(4.6,3.4,.2,blk),0,4.2,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.4,.75);g.rotation.z=PI/2;const id=i?'rs485':'remote';G(g,xR,y,ZC);P(id,g,{zoom:4.5})});
 {const g=new T.Group,[x,y]=S.d9;g.add(rb(16,34,1,4,metD,.2));const d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1);for(const q of [-12.4,12.4])put(g,k.cyl(2.4*U,3*U,met,{seg:6}),0,q,.8);G(g,x,y,ZC);P('rs232',g,{zoom:4.5})}
 GT('REMOTE',xR+2,34.4,2.8);GT('MAKE/TRIGGER',xR+1,38.4,1.9);GT('IN',xR-11.6,yR[1],2.1);GT('OUT',xR-12,yR[2],2.1);GT('RS-485',xR,97.4,2.1);GT('RS-232C',S.d9[0],138.6,2.1);vl(28,60,65);vl(28,70,84.6);vl(28,89,97.4);hl(28,37,97.4);hl(28,52,58.4);hl(26,37,34.4);
 const bnc=(id,x,y,m=met,z=ZC)=>{const g=new T.Group;g.add(ring(6,4.7,.8,metD));put(g,cyl(4.7,10.8,m),0,0,0);put(g,cyl(3.7,.2,blk),0,0,10.3);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,10.4);put(g,cyl(.6,.9,gold,12),0,0,10.3);const p=cyl(1,11.6,m,12);p.rotation.x=-PI/2;put(g,p,0,-5.8,7);G(g,x,y,z);P(id,g,{zoom:4.5})};
 {const [x,a,b,c]=S.sdi;bnc('sdiin1',x,a,gold);bnc('sdiin2',x,b,gold);bnc('sdiout',x,c,gold);G(rb(26,3.4,.15,.4,wL,.02),x-4,26.2,ZC);GT('with LEVEL METER',x-4,26.2,1.7,ZC+.1,{color:'#1b1d1e'});GT('E. AUDIO\nHD/SD SDI',x-5,31.8,1.9);GT('IN 1',x-11,a,1.8);GT('IN 2',x-11,b,1.8);vl(x-10.6,a+2.6,b-2.6);hl(x-14,x-10.6,(a+b)/2);vl(x-14,(a+b)/2,c-6.6);GT('SWITCHED\nOUT',x-11.6,c-3.4,1.5);vl(x+8,32,83.6);hl(x-16,x+8,83.6);hl(x+3.6,x+8,32)}
 /* DVI-D: 24 pins in three rows and the flat blade */
 {const [x,y,w,h]=S.dvi,g=new T.Group;g.add(rb(w,h,.8,1.6,dark,.2));const oX=0;put(g,rb(9.4,25.5,4.6,2.4,met,.3),oX,0,.8);put(g,rb(7.8,23.8,.3,1.8,k.mat('#dfe2e2'),.02),oX,0,5.4);for(let c=0;c<3;c++)for(let q=0;q<8;q++)put(g,box(1.2,1.2,.12,blk),oX-1.95+c*1.95,4.6-q*1.95,5.85);put(g,box(.5,3.6,.12,blk),oX,8.8,5.85);for(const q of [-16.2,16.2])put(g,k.cyl(2.5*U,4*U,met,{seg:6}),oX,q,.7);G(g,x,y,ZC);P('dviin',g,{zoom:4.5});GT('DVI-D\n(HDCP)',x,y-h/2-4,2)}
 {const [x,y]=S.cap;G(k.frame(41*U,26.2*U,.25*U,.3*U,2*U,blk),x,y,ZC);screw(x-16.4,y-9.2,4.1)}
 /* composite and component */
 {const [a,b]=S.bx,Y=S.by2;bnc('vidin',a,Y[0]);bnc('vidout',b,Y[0]);for(const y of Y.slice(1)){bnc('compin',a,y);bnc('compout',b,y)}const x=a-10.6;GT('IN',a,Y[0]-10.6,2.1);GT('OUT',b,Y[0]-10.6,2.1);GT('VIDEO',x+1,Y[0]-7,2.2);GT('Y',x,Y[1],2.1);GT('COMPO.',x+.6,(Y[1]+Y[2])/2,2.1);GT('PB/\nB-Y',x,Y[2],1.9);GT('PR/\nR-Y',x,Y[3],1.9);
  hl(a+3,b-4.4,Y[0]-10.6);hl(25,a-2.6,Y[0]-10.6);hl(b+4.4,76,Y[0]-10.6);vl(76,Y[0]-10.6,Y[3]+7);vl(25,Y[0]-4,Y[1]+6);vl(25,Y[2]-6.6,Y[3]+7);hl(25,76,Y[3]+7)}
 /* analogue sound */
 {const rca=(id,x,y,c)=>{const g=new T.Group;g.add(cyl(4.3,.8,metD));put(g,cyl(4,6.4,met),0,0,0);put(g,cyl(3.3,.3,k.mat(c)),0,0,6.3);put(g,cyl(1.5,.2,blk,16),0,0,6.6);G(g,x,y,ZC);P(id,g,{zoom:4.5})},X=S.rx,y=S.ry;
  rca('audioin',X[0],y,'#e8ebea');rca('audioin',X[1],y,'#e8ebea');rca('monout',X[2],y,'#2a2c2d');rca('monout',X[3],y,'#2a2c2d');GT('R',X[0],y+6.4,1.7);GT('L/\nMONO',X[1],y+7.4,1.6);GT('OUT 2\n(R)',X[2]-3.6,y+7.4,1.5);GT('OUT 1\n(L)',X[3]-2.6,y+7.4,1.5);GT('IN',(X[0]+X[1])/2,y-8.8,1.8);GT('MONITOR\nOUT',(X[2]+X[3])/2,y-8.8,1.7);GT('AUDIO',X[0]-10,y-3,2.1)}
 /* AC inlet, POWER switch, DC switch, DC input, security slot: page 8 */
 {const T2=(s,x,y,h)=>GT(s,x,y,h,Z2),g=new T.Group;g.add(rb(23.4,15.8,.9,1.4,dark,.2));const sh=[[-10.6,-7],[10.6,-7],[10.6,2.6],[6,7],[-6,7],[-10.6,2.6]].map(p=>p.map(v=>v*U));put(g,k.plate(sh,.3*U,DK('#2a2c2e',.5),0),0,0,.9);for(const [x,y] of [[-6.6,-1.5],[0,2.3],[6.6,-1.5]])put(g,box(1.9,4,3,met),x,y,.6);G(g,316.5,260,Z2);P('acin',g,{zoom:5});T2('AC IN',316.5,277,2.4);
  const s=new T.Group;s.add(rb(20.5,29.2,1.2,1,dark,.3));const n=rb(13.4,19,3.2,.8,blk,.4);n.rotation.x=-.12;put(s,n,0,-.2,.8);put(s,ring(1.9,1.6,.1,k.mat(ink)),0,-6.4,4.9);put(s,box(3,.45,.1,ink),0,7,3.4);G(s,354.8,255.4,Z2);P('mains',s,{zoom:4.5});T2('POWER',354.8,273.4,2.4);
  const c=new T.Group;c.add(rb(10,8,.8,.8,dark,.2));put(c,rb(7.6,5.8,2.6,.8,keyD,.3),0,0,.6);G(c,308,229,Z2);P('dcswitch',c,{zoom:3.8});T2('DC',308,221.4,2.4);T2('ON',298,225.4,1.9);T2('OFF',298,230.4,1.9);bxl(288.6,217.6,317,235,Z2);
  const d=new T.Group;d.add(rb(23.3,25.4,1.2,1.2,dark,.2));put(d,k.xlr(4,{r:8*U,male:1,a:PI/4}),0,0,1.1);put(d,k.screw(2.6*U),7.8,8.7,1.2);put(d,k.screw(2.6*U),-7.9,-8.9,1.2);G(d,279.6,141.1,Z2);P('dcin',d,{zoom:4.4});T2('DC IN',279.6,125,2.4);bxl(265.2,120.4,294,177,Z2);G(ring(4.6,4.3,.08,wL),279.6,166,Z2);for(const [x,y] of [[-2.2,0],[-1,2],[1.2,1.4],[2.6,-.8]])G(cyl(.45,.08,wL,10),279.6+x,166+y,Z2);T2('-',270.4,166,3.4);T2('+',288.8,165.2,3.4);hl(272.4,277.4,166,Z2);hl(282.2,286.8,165.2,Z2);
  const l=new T.Group;l.add(rb(3.9,6.5,.3,.8,metD,.05));put(l,rb(2.6,5.2,.1,.6,blk,0),0,0,.3);G(l,357,282.3,Z2);P('security',l,{zoom:3.5})}
 /* battery holes with their numbers, page 8 */
 {const g=new T.Group;for(const [x,y,a,b] of [[198,36.8,'3',''],[198,66.6,'1','2'],[198,96,'3','4'],[198,125.7,'1','2'],[209.7,155,'4','']]){put(g,ring(3,2,.4,metD),x-W/2,H/2-y,Z2);put(g,cyl(2,.1,blk,16),x-W/2,H/2-y,Z2+.05);if(a)put(g,txt(a,4),x-W/2-7,H/2-y,Z2+.25);if(b)put(g,txt(b,4),x-W/2+7,H/2-y,Z2+.25)}RE.add(g);P('batholes',g,{zoom:9,at:[.5*U,56*U,Z2*U]})}
 /* carry handle, 9.5 mm high and 23 mm deep */
 {const g=new T.Group,prof=[[-11.7,0],[11.7,0],[10.2,8.2],[9,9.5],[-9,9.5],[-10.2,8.2]].map(p=>p.map(v=>v*U)),e=(w,x)=>{const q=k.plate(prof,w*U,dark,.6*U),h=new T.Group;h.rotation.y=PI/2;h.add(q);put(g,h,x-w/2,0,0)};e(31.4,-83.6);e(31.4,88.8);put(g,rb(140.8,5,17,1,dark,.4),2.6,3.8,-8.5);for(const y of [3,5])put(g,box(140,.35,.2,blk),2.6,y,8.55);for(const x of [-78,82]){const c=cyl(3.2,.8,metD);c.rotation.x=-PI/2;put(g,c,x,9.3,0)}G(g,197.5,20,66.5);P('handle',g,{zoom:8,n:[0,.6,1]})}
 /* VESA holes: 100 mm apart, the lower two 115 mm from the bottom */
 {const g=new T.Group;for(const x of [-50,50])for(const y of [115,215]){const h=new T.Group;h.add(ring(3,2,.4,met));put(h,cyl(2,.1,blk,16),0,0,.05);put(g,h,x+.5,Y0+y,Z2)}RE.add(g);P('vesa',g,{zoom:10,at:[0,(Y0+165)*U,Z2*U]})}

 /* ---------- stand, pages 4, 5 and 22: a plate on the rear, a hinge and a hollow foot of bent sheet on a flat plate ---------- */
 {const g=k.group(root,0,0,0),st=DK('#151617',.95),side=(pts,t)=>{const e=k.plate(pts.map(([a,b])=>[a*U,(H/2-b)*U]),t*U,st,.3*U),h=new T.Group;h.rotation.y=PI/2;h.add(e);return h},sr=(o,x,y,z)=>{const q=new T.Group;q.rotation.y=PI;q.add(o);put(g,q,-(x-W/2),H/2-y,-z)},cx=.4;
  sr(rb(177,93.8,2.8,10.8,st,.3),198,240.6,Z2);for(const x of [127,269])sr(rb(6,5,3.4,.6,st,.3),x,194.6,Z2);for(const [x,y] of [[148.6,199.3],[247,199.3],[119.3,263],[276.5,263]])sr(k.screw(4.1*U),x,y,Z2+2.8);for(const [x,y] of [[153.8,225.7],[242.3,225.7],[163.5,235.6],[198,235.6],[232.5,235.6],[153.8,245.7],[242.3,245.7]])sr(cyl(2,.1,blk,14),x,y,Z2+2.81);
  /* depth is drawn on the plate's x; the turn puts it on -z, the rear */
  const arc=(r,a0,a1,n=12)=>{const o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*PI/180;o.push([110.5+Math.cos(a)*r,273+Math.sin(a)*r])}return o};
  const hub=[[88.8,256],...arc(17,-90,90),[97.4,290],[94.4,288.2],[88.8,288.2]];for(const s of [-1,1]){put(g,side(hub,2.6),s*53.4-1.3+cx,0,0);const f=k.face(g,s<0?'front':'rear',(s*54.7+cx)*U,0,0);put(f,cyl(5.9,3,st),s*110.5,H/2-273,0);put(f,box(1,3.4,.1,ink),s*113,H/2-259.8,.05);const t=box(1,3.6,.1,ink);t.rotation.z=s*.46;put(f,t,s*118.2,H/2-287,.05)}
  const bk=[...arc(18,-108,-27),[164,338.4],[164,340.2],[162.2,340.2],[162.2,338.8],...arc(16.4,-108,-27).reverse()],fr=[[97.8,290.2],[99.6,290.2],[116.8,340.2],[115,340.2]];put(g,side(bk,102.4),-51.2+cx,0,0);put(g,side(fr,102.4),-51.2+cx,0,0);for(const s of [-1,1])put(g,side([[112,288.6],[126.4,266.4],[163,339.6],[116.6,339.6],[99.4,290.2]],1.8),s*50.2-.9+cx,0,0);
  {const n=new T.Vector3(0,36.5,-72.5*1).normalize(),dir=new T.Vector3(0,.451,-.893);for(const x of [-44.7,45])for(const y of [282.4,323.3]){const z=126.6+(y-265)*.507,c=k.screw(3*U);put(g,c,x,H/2-y,-z-.2);c.lookAt(c.position.clone().add(dir))}}
  /* foot plate: 240 x 199 mm, bevelled at the rear, eight feet */
  const zc=65.5,L=99.5,rr=14,pts=[];for(let i=0;i<=8;i++){const a=PI+i/8*PI/2;pts.push([-120+rr+Math.cos(a)*rr,-L+rr+Math.sin(a)*rr])}for(let i=0;i<=8;i++){const a=PI*1.5+i/8*PI/2;pts.push([120-rr+Math.cos(a)*rr,-L+rr+Math.sin(a)*rr])}pts.push([120,14],[117,24],[111,32],[51.5,L],[-51.5,L],[-111,32],[-117,24],[-120,14]);
  const h=k.face(g,'top',cx*U,(H/2-343.4)*U,-zc*U);h.add(k.plate(pts.map(q=>[q[0]*U,q[1]*U]),3.4*U,st,.4*U));h.rotation.z=0;for(const [x,z] of [[104,-18.6],[104,80.8],[69.5,101.2],[42,156]])for(const s of [-1,1]){put(h,cyl(7.4,2.3,DK('#0a0a0b',.9)),s*x,z-zc,-2.3);if(z<150)put(h,ring(2.6,1.6,.1,metD),s*x,z-zc,3.45)}
  P('stand',g,{zoom:13,n:[.7,.3,-1],at:[0,(H/2-290)*U,-150*U]});k.extra('stand',g)}
}
