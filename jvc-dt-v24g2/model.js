/* 3D model of the JVC DT-V24G2, DT-V21G2, DT-V17G2 and DT-V17G25. Scale: 1 unit = 40 mm.
   Sizes and positions are measured from the vector drawings of B5A-1245-00: front, side and rear views on page 26, the front panel on page 6,
   the rear terminals on page 5 and the stand on page 4. Colours and the outline of the foot come from the photos on JVC's product pages.
   F: millimetres from the left and top of the front. R: millimetres from the centre line and the bottom of the rear. */
const U=1/40;
const SIZE={
 24:{W:564,H:408,d1:51.9,d2:98.7,dcp:74.3,scr:[282,192.5,518.4,324],open:[282,192.5,530,329],tally:[280.5,10.5],band:[363.4,372.7],bar:372.7,gr:[[16,99],[465,546]],pan:[99,463],hook:[[3,13],[551,561]],
  kn:[124.3,142.6,160.4,178.2,196],ky:388.2,ar:[[222,388.2],[237.4,383.1],[237.4,393.6],[252.6,388.2]],menu:[269.6,392.8],a:[285.1,299.9,315,329.7],ay:[382.7,392.8],b:[345.2,360.3,375,390.1,404.8,420.3],by:388.2,led:[440.1,389],pw:[452.5,388.6,11.2,8.4],foot:300,f0:-51.3,f1:191.7,holes:[[8,188],[8,350]],lbl:1},
 21:{W:515,H:347,d1:53,d2:99.8,dcp:75.5,scr:[257.5,159.5,476.1,267.8],open:[257.5,159.5,483.1,272.7],tally:[257.9,8.4],band:[303,312.5],bar:312.5,gr:[[17,100.8],[415,498]],pan:[103.7,411.4],hook:[[4,14],[501,511]],
  kn:[118.9,137.1,155.2,173.3,191.5],ky:329.3,ar:[[215.3,329.2],[227.5,324],[227.5,334.6],[239.8,329.2]],menu:[251.6,334.4],a:[266.5,278.5,290.4,302.3],ay:[324.2,334.4],b:[318.3,330.3,342.2,354.1,366.4,378.3],by:324.2,led:[388.2,324.2],dc:[388.2,335.2],pw:[402.1,329.2,10.9,8.3],foot:240,f0:-20.2,f1:192.7,holes:[[7,50],[7,270]],lbl:.86},
 17:{W:430,H:309,d1:56,d2:102,dcp:78.1,scr:[215,138,365.8,205.7],open:[215,137.8,404.6,229.7],tally:[215.3,10.4],band:[258.7,271.9],bar:271.9,gr:[[17.4,58.1],[371.5,412.2]],pan:[62.4,367.9],hook:[[4,14],[416,426]],
  kn:[78.9,96.6,114.4,132.4,150.1],ky:287.1,ar:[[173.7,287.1],[185.6,282],[185.6,292.3],[197.9,287.1]],menu:[209.2,292],a:[223.8,235.5,247.4,259],ay:[282,292],b:[274.6,286.5,298.1,309.8,321.7,333.6],by:282,led:[343.4,282],dc:[343.4,293],pw:[357.2,287.1,10,7.8],foot:240,f0:-18,f1:194.9,holes:[[6.5,56],[6.5,230]],lbl:.84}};
SIZE[175]={...SIZE[17],dc:null};
function buildMon(k,model){
 const T=k.T,PI=Math.PI,S=SIZE[model],W=S.W,H=S.H,DC=model=='21'||model=='17',wide=model!='24',Y0=-H/2;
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
 const line=(x,y,w,h=.5)=>F(box(w,h,.1,blk),x,y,.01);line(W/2,S.band[0],W-4);line(W/2,S.band[1],W-4,1.1);line(W/2,oy-oh/2-(model=='24'?8:4.6),W-4);
 for(const [x,y] of S.holes)for(const q of [x,W-x]){F(ring(1.7,.8,.25,metD),q,y,0)}
 /* tally lamp, 1.3 mm proud */
 {const g=new T.Group;g.add(rb(60.5,5.5,1.3,2.7,DK('#d5dad6',.3),.3));const q=k.screen(57*U,3.6*U,128,(c,w,h,st)=>{const t=st.tally;c.fillStyle='#c9cfca';c.fillRect(0,0,w,h);if(t=='half'){c.fillStyle='#e23b3b';c.fillRect(0,0,w/2,h);c.fillStyle='#38b24a';c.fillRect(w/2,0,w/2,h)}else if(t){c.fillStyle=t;c.fillRect(0,0,w,h)}});put(g,q,0,0,1.35);F(g,S.tally[0],S.tally[1],0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 6 ---------- */
 const barH=H-S.bar,barY=(H+S.bar)/2;F(rb(S.pan[1]-S.pan[0],barH-3,.9,1,pan,.2),(S.pan[0]+S.pan[1])/2,barY+.4,0);
 S.gr.forEach(([a,b],i)=>{const pts=[],st=2.45,n=Math.floor((b-a)/st),rows=Math.floor((barH-8)/st);for(let c=0;c<=n;c++)for(let r=0;r<=rows;r++)pts.push([a+c*st-(a+b)/2,(r-rows/2)*st,.32]);const g=new T.Group;g.add(rb(b-a+3,barH-4,.25,1,pan,.05));g.add(many(pts,disc(.62,8),'#08090a'));F(g,(a+b)/2,barY+.4,0);P('speaker',g,{zoom:6})});
 for(const [a,b] of S.hook){F(rb(b-a,barH-6,.4,1.4,dark,.1),(a+b)/2,barY,0);F(rb((b-a)*.5,barH-10,.5,1.2,blk,.1),(a+b)/2+(a<W/2?-1:1),barY,.1)}
 /* knobs */
 [['volume','VOLUME'],['phase','PHASE'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST']].forEach(([id,l],i)=>{const x=S.kn[i],y=S.ky,g=new T.Group;g.add(k.tube(5.6*U,4.7*U,0,7.4*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,6.4,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.2,Math.sin(a)*5.2,3.4)}put(g,cyl(4.5,.4,DK('#2c2e30',.4)),0,0,7.3);put(g,box(.8,2.2,.2,ink),0,3,7.8);F(ring(6,5.7,.12,DK('#1c1d1f',.6)),x,y,.9);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,.9)}FT(l,x,y-9.9);const G=k.screen(3.4*U,3.4*U,48,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){c.moveTo(6,38);c.lineTo(42,38);c.lineTo(42,14);c.closePath();c.stroke()}else if(i==1){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==3?8:15,0,7);c.stroke();if(i==4){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==3)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==2)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x,y+10,.95)});
 /* buttons; the lamp behind a button lights yellow-green on the photos */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||7,h=o.h||5.2;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,2.2,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#d6ff62':'#9da2a3';c2.fillRect(0,0,a,b)});put(c,q,0,0,2.25)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,2.26)}F(g,x,y,.9);P(id,c,{press:1,zoom:3.6})};
 const [aL,aU,aD,aR]=S.ar;btn('left',...aL,null,{m:keyD,tri:PI});btn('up',...aU,null,{m:keyD,tri:PI/2});btn('down',...aD,null,{m:keyD,tri:-PI/2});btn('right',...aR,null,{m:keyD,tri:0});
 {const x0=aL[0]-6,x1=aR[0]+6.4,y0=aU[1]-8,y1=aD[1]+7.4;for(const [x,y,w,h] of [[(x0+x1)/2,y0,x1-x0,.35],[(x0+x1)/2,y1,x1-x0,.35],[x0,(y0+y1)/2,.35,y1-y0],[x1,(y0+y1)/2,.35,y1-y0]])F(box(w,h,.06,ink),x,y,.92)}
 FT('MUTING',aU[0],aU[1]-5,1.7);FT('FUNCTION',aD[0],aD[1]+4.9,1.7);FT('E.AUDIO',aR[0]-.6,aR[1]+5.2,1.5);
 btn('menu',...S.menu,null,{m:keyD});FT('MENU',S.menu[0],S.menu[1]-4.5,1.7);
 [['color','COLOR\nOFF'],['scope','SCOPE'],['area','AREA\nMARKER'],['safe','SAFETY\nMARKER']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[0],id);FT(l,S.a[i],S.ay[0]-(l.includes('\n')?5.4:4.5),1.55)});
 [['check','SCREENS\nCHECK'],['tc','T.C.'],['f1','F1'],['f2','F2']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[1],i<2?id:'none');FT(l,S.a[i],S.ay[1]+(l.includes('\n')?5.4:4.6),1.55)});
 [['one','1:1','one'],['sdi1','1','inSDI1'],['sdi2','2','inSDI2'],['hdmi','HDMI','inHDMI'],['compo','COMPO.','inCOMPO'],['video','VIDEO','inVIDEO']].forEach(([id,l,q],i)=>{btn(id,S.b[i],S.by,q);FT(l,S.b[i],S.by-4.6,1.65)});
 FT('SDI',(S.b[1]+S.b[2])/2,S.by-7,1.65);F(box(S.b[2]-S.b[1]+7,.25,.05,ink),(S.b[1]+S.b[2])/2,S.by+4.6,.92);FT('DUAL LINK',(S.b[1]+S.b[2])/2,S.by+6.8,1.6);
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.5,1,.4,dark));const q=k.screen(1.9*U,1.9*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,.9);P(id,g,{zoom:3})};
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');if(S.dc){led('dclamp',...S.dc,()=>'#3a3d3e');FT('DC',S.dc[0],S.dc[1]-3.4,1.6)}
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-7,.95)}
 if(wide){for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x=S.kn[0]-10.6+a*3,y=S.ky-5.6+b*3;F(box(2,.3,.05,ink),x-a*.8,y,.92);F(box(.3,2,.05,ink),x,y-b*.8,.92)}F(ring(.9,.5,.1,dark),S.kn[0]-12,S.ky+4.6,.9)}

 /* ---------- rear box, page 5 and page 26. It is the same on all sizes ---------- */
 const top=305.5,wB=423,full=model.startsWith('17');
 R(rb(full?W-8:wB,full?H-6:top,1.6,2,body),0,full?H/2:top/2,Z1);
 put(RE,rb(398,276,ZC-Z1-1.4,4,DK('#303234',.62),.4),0,Y0+151,Z1+1.4);put(RE,rb(310,276,Z2-ZC,4,DK('#303234',.62),1),44,Y0+151,ZC);
 
 const hole=[],h2=[];const hex=(l,a,b,c,d,s=7.85)=>{const dy=s*.52,n=Math.round((d-b)/dy);for(let r=0;r<=n;r++)for(let x=a+(r%2?s/2:0);x<=c+.1;x+=s)l.push([x,Y0+b+r*(d-b)/n])};
 const X21=p=>(p-1441)*.6006,B21=p=>(807-p)*.6006;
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
 screw(X21(1590),B21(476),Z2,5);
 /* REMOTE: three RJ-45 and one D-sub */
 const xR=X21(1149);[[375,'remote'],[407,'rs485'],[439,'rs485']].forEach(([y,id],i)=>{const g=new T.Group;g.add(rb(15.6,15.6,.6,.6,metD,.1));put(g,box(11,11,.3,blk),0,0,.5);put(g,box(6,1.8,.2,blk),0,6.3,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.4,.75);g.rotation.z=PI/2;R(g,xR,B21(y),Z2);P(id,g,{zoom:4.5})});
 {const g=new T.Group;g.add(rb(16,32,1,3,metD,.2));const d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1);for(const y of [-12.4,12.4])put(g,k.cyl(2.4*U,3*U,met,{seg:6}),0,y,.8);R(g,xR,B21(493),Z2);P('rs232',g,{zoom:4.5})}
 RT('REMOTE',xR,B21(375)+13.8,3);RT('MAKE/TRIGGER',xR,B21(375)+10,2);RT('IN',xR-10.5,B21(407),2.2);RT('OUT',xR-11,B21(439),2.2);RT('RS-485',xR,B21(439)-10,2.2);RT('RS-232C',xR,B21(493)-18.2,2.2);
 const bnc=(id,x,y,z=Z2)=>{const g=new T.Group;g.add(ring(7,4.7,.8,metD));put(g,cyl(4.7,9,met),0,0,0);put(g,cyl(3.7,.2,blk),0,0,8.9);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,9);put(g,cyl(.6,.9,gold,12),0,0,8.9);const p=cyl(1,11.6,met,12);p.rotation.y=PI/2;put(g,p,-5.8,0,6);R(g,x,y,z);P(id,g,{zoom:4.5})};
 {R(rb(43,40,1,1.5,metD,.2),X21(1206),B21(401),Z2);const a=X21(1187),b=X21(1224),u=B21(386),v=B21(417);bnc('sdiin1',a,u,Z2+1);bnc('sdiin2',a,v,Z2+1);bnc('sdiout1',b,u,Z2+1);bnc('sdiout2',b,v,Z2+1);RT('3G/HD/SD SDI',X21(1206),B21(401)+33.6,3);RT('(DUAL LINK)',X21(1206),B21(401)+29.8,2);R(rb(36,5.4,.15,.5,ink,.02),X21(1206),B21(401)+24.4,Z2);RT('EMBEDDED AUDIO\nwith LEVEL METER',X21(1206),B21(401)+24.4,1.6,Z2+.1,{color:'#1b1d1e'});
  for(const [t,x,y] of [['IN 1',a,u],['OUT 1',b,u],['IN 2',a,v],['OUT 2',b,v]])RT(t,x,y+8,2,Z2+1,{color:'#1b1d1e'});RT('SWITCHED\nOUT',b+1,v-14.6,1.9)}
 {const g=new T.Group;g.add(rb(26,44,1,1.6,dark,.2));const q=k.plate([[-7.4,2.6],[7.4,2.6],[7.4,-.4],[5.4,-2.6],[-5.4,-2.6],[-7.4,-.4]].map(p=>p.map(v=>v*U)),.7*U,met,.1*U);q.rotation.z=-PI/2;put(g,q,-2.4,0,1);const q2=k.plate([[-6.5,1.8],[6.5,1.8],[6.5,-.2],[4.9,-1.8],[-4.9,-1.8],[-6.5,-.2]].map(p=>p.map(v=>v*U)),.1*U,blk,0);q2.rotation.z=-PI/2;put(g,q2,-2.4,0,1.75);const q3=box(.7,10,.3,'#3a3d3e');put(g,q3,-2.4,0,1.9);put(g,k.screw(1.7*U),-1,15,1);R(g,X21(1223),B21(493),Z2);P('hdmiin',g,{zoom:4.5});R(txt('HDMI',2.8),X21(1212),B21(493)-26,Z2+.25)}
 R(k.frame(41.4*U,26.4*U,.2*U,.3*U,2*U,blk),X21(1163),B21(565),Z2);
 /* composite, component, audio */
 {const a=X21(1144),b=X21(1181);bnc('vidin',a,B21(661));bnc('vidout',a,B21(691));bnc('compy',b,B21(630));bnc('comppb',b,B21(661));bnc('comppr',b,B21(691));RT('VIDEO',a,B21(630)+8.4,2.7);RT('COMPO.',b,B21(630)+11,2.7);RT('IN',a-6.6,B21(661)+8.2,2);RT('OUT',a-7.4,B21(691)+8.6,2);RT('Y',b+10,B21(630),2.1);RT('PB\n/B-Y',b+11,B21(661),2);RT('PR\n/R-Y',b+11,B21(691),2);
  const rca=(x,y,c)=>{const g=new T.Group;g.add(cyl(4.3,.8,metD));put(g,cyl(3.6,7,met),0,0,0);put(g,cyl(2.9,.3,k.mat(c||'#e8ebea')),0,0,6.9);put(g,cyl(1.3,.2,blk,16),0,0,7.2);R(g,x,y,Z2);return g};
  const y1=B21(726),y2=B21(759),p=X21(1167);{const g=new T.Group;R(g,0,0,0);R(rb(26.5,12.6,.5,6.2,dark,.1),(a+p)/2,y1,Z2);P('audioin1',rca(a,y1),{zoom:4.5});P('audioin1',rca(p,y1),{zoom:4.5});P('monout',rca(a,y2),{zoom:4.5});P('monout',rca(p,y2),{zoom:4.5});const j=new T.Group;j.add(ring(5.6,3.4,1,metD));put(j,ring(3.4,1.75,2.4,met),0,0,0);put(j,cyl(1.75,.3,blk,16),0,0,2);R(j,X21(1206),y1,Z2);P('audioin2',j,{zoom:4.5})}
  RT('AUDIO ASSIGN',X21(1175),y1+9.4,2.7);RT('IN 1',p+9.8,y1,2.2);RT('IN 2',X21(1206)+10,y1,2.2);RT('MONITOR OUT',p+16,y2+1.4,2.2);RT('OUT 2(R)  OUT 1(L)',(a+p)/2,y2-7.2,2)}
 /* DC switch and DC IN: DT-V21G2 and DT-V17G2 only */
 if(DC){if(model=='21')R(k.frame(29*U,115*U,.15*U,.25*U,.6*U,blk),X21(1579),B21(491),Z2);const g=new T.Group;g.add(rb(8.6,10.2,.8,1.4,dark,.2));const n=rb(6,8,2,.8,blk,.3);n.rotation.x=.18;put(g,n,0,0,.6);R(g,X21(1580),B21(415),Z2);P('dcswitch',g,{zoom:4});
  const x=new T.Group;x.add(rb(23,24,1.4,1.4,dark,.2));const q=k.xlr(4,{r:8.4*U,male:1,a:PI/4});put(x,q,0,0,1.4);for(const s of [-1,1])put(x,k.screw(1.8*U),s*8.6,s*9,1.4);R(x,X21(1579),B21(532),Z2);P('dcin',x,{zoom:4.5});if(model=='21')R(txt('−  ⊙  +',2.6),X21(1579),B21(570),Z2+.25);
  /* threaded holes for a battery plate, page 5 */
  const g2=new T.Group;for(const [x,y,l] of [[0,271,'2'],[0,241,'1'],[0,211,'2'],[6,208,'3'],[0,181,'1'],[12,151,'3']]){const h=new T.Group;h.add(ring(2.3,1.5,.3,metD));put(h,cyl(1.5,.1,blk,14),0,0,.05);put(g2,h,x,Y0+y,Z2);const t=txt(l,4);put(g2,t,x+(l=='2'&&y<220?-5:6.6),Y0+y+1,Z2+.25)}RE.add(g2);P('batholes',g2,{zoom:9,at:[0,(Y0+215)*U,Z2*U]})}
 /* AC inlet, POWER switch, security slot */
 {if(model=='21')R(k.frame(42*U,103*U,.15*U,.25*U,.6*U,blk),X21(1732),B21(671),Z2);const g=new T.Group;g.add(rb(24,33,1.6,1.4,dark,.3));const sh=[[-7.5,11.5],[4.5,11.5],[8,8],[8,-8],[4.5,-11.5],[-7.5,-11.5]].map(p=>p.map(v=>v*U));put(g,k.plate(sh,.3*U,blk,0),0,0,1.6);for(const [x,y] of [[3.4,6.2],[-2.4,0],[3.4,-6.2]])put(g,box(5,1.8,5,met),x-1,y,1);R(g,X21(1732),B21(646),Z2);P('acin',g,{zoom:5});
  const s=new T.Group;s.add(rb(16,23,1.2,1,dark,.3));const n=rb(10.4,15.6,3,1,blk,.4);n.rotation.x=-.12;put(s,n,0,0,.8);put(s,txt('I',3),0,4,4.6);put(s,txt('O',3),0,-4,3.7);R(s,X21(1740),B21(716),Z2);P('mains',s,{zoom:4.5});
  const l=new T.Group;l.add(rb(3.4,8,.3,.8,metD,.05));put(l,rb(2.4,7,.1,.6,blk,0),0,0,.3);R(l,X21(1716),B21(747),Z2);P('security',l,{zoom:3.5})}
 /* VESA holes */
 {const g=new T.Group;for(const x of [-50,50])for(const y of [115,215]){const h=new T.Group;h.add(ring(2.9,2,.4,met));put(h,cyl(2,.1,blk,16),0,0,.05);put(g,h,x,Y0+y,Z2)}RE.add(g);P('vesa',g,{zoom:10,at:[0,(Y0+165)*U,Z2*U]})}
 /* carry handle */
 if(wide){const yh=B21(331)+4,g=new T.Group;for(const s of [-1,1]){const e=k.plate([[-16,0],[16,0],[13,9],[-10,9]].map(([x,y])=>[x*s*-1*U,y*U]),22*U,dark,1.2*U);put(g,e,s*87,0,Z1+17)}put(g,rb(150,4.2,9,1.6,dark,.6),0,4.4,Z1+24);R(g,0,yh-1.4,0);P('handle',g,{zoom:9,n:[0,.6,1]})}else for(const x of [-60,60])R(rb(20,3.4,22,1,dark,.4),x,290,Z1+17);

 /* ---------- stand, page 4 and page 26 ---------- */
 {const g=k.group(root,0,0,0),z=-140.5,yp=Y0+42;const side=(pts,t,m)=>{const e=k.plate(pts.map(([a,b])=>[a*U,b*U]),t*U,m,.3*U);const h=new T.Group;h.rotation.y=PI/2;h.add(e);return h};
  R(rb(180,95,2,9,dark,.4),0,63.5,Z2);
  /* bracket on the case: four marked screws and the free holes, rear view */
  for(const [x,y] of [[-50,106],[50,106],[-80,42],[80,42]])R(k.screw(2.6*U),x,y,Z2+2);
  for(const q of [-1,1]){const a=[[0,0],[4,3.4],[4,1.5],[7,1.5],[7,-1.5],[4,-1.5],[4,-3.4]].map(p=>p.map(v=>v*U)),h=k.plate(a,.12*U,ink,0);h.rotation.z=q<0?PI:0;R(h,q*54.5,106,Z2+2);const v=k.plate(a,.12*U,ink,0);v.rotation.z=-PI/2;R(v,q*80,37.5,Z2+2)}
  for(const [x,y] of [[-58.5,93],[58.5,93],[-18.5,75.5],[0,75.5],[-85,53],[85,53]])R(cyl(1.7,.15,blk,12),x,y,Z2+2);
  const cap=[];for(let i=0;i<=18;i++){const a=-PI/2+i/18*PI;cap.push([140.5+Math.cos(a)*25,Y0+42+Math.sin(a)*25.5])}cap.push([102,Y0+67.5],[102,Y0+16.5]);
  const up=[[123,Y0+20],[138.5,Y0-35],[193,Y0-35],[168.6,Y0+46],[150,Y0+60],[132,Y0+50]];
  for(const s of [-1,1]){const a=side(cap,3,stand);put(g,a,s*68-1.5,0,0);const b=side(up,2.4,stand);put(g,b,s*63-1.2,0,0);const f=k.face(g,s<0?'front':'rear',s*69.6*U,0,0),q=(o,zz,y)=>put(f,o,s<0?-zz:zz,y,0);q(ring(7.2,3,.6,metD),140.5*(1),yp);q(cyl(3,.8,met),140.5,yp);q(k.screw(2.8*U),120,yp-1);q(cyl(2.4,.3,blk,16),114,yp+19);q(cyl(1.6,.3,blk,12),115,yp-19);const f2=k.face(g,s<0?'front':'rear',s*64.4*U,0,0),q2=(o,zz,y)=>put(f2,o,s<0?-zz:zz,y,0);for(const [zz,y] of [[156,4],[151,-26],[175.6,-26]])q2(cyl(3.6,.3,blk,18),zz,Y0+y)}
  /* the sides are drawn with the depth on +x of the plate; turn them so that depth runs to the rear */
  R(rb(131,17,2.4,1,stand,.4),0,B21(709.5),162);
  {const p=k.plate([[-64,-34],[64,-34],[64,48],[-64,48]].map(q=>q.map(v=>v*U)),2.4*U,stand,.3*U),h=new T.Group;h.rotation.x=-.292;h.add(p);R(h,0,0,181.6);for(const [x,y] of [[-56,32],[56,32],[-56,-27],[56,-27]])put(h,k.screw(2.4*U),x,y,2.4)}
  R(rb(126,82,2,1,stand,.4),0,7,126);
  const w=S.foot,L=S.f1-S.f0,c=w>280?26:18,ft=k.plate([[-w/2+c,-L/2],[w/2-c,-L/2],[w/2,-L/2+c*1.5],[w/2,L/2],[-w/2,L/2],[-w/2,-L/2+c*1.5]].map(q=>q.map(v=>v*U)),3*U,stand,.6*U),h=k.face(g,'top',0,(Y0-38.6)*U,-(S.f0+S.f1)/2*U);h.add(ft);
  for(const x of [-w/2+20,-w/2+48,-w/2+80,w/2-80,w/2-48,w/2-20])for(const y of [-L/2+18,L/2-16])put(h,rb(18,12,2,3,rubber(),.4),x,y,-2);function rubber(){return DK('#0a0a0b',.9)}
  P('stand',g,{zoom:15,n:[.7,.3,-1],at:[0,(Y0+5)*U,-140*U]});k.extra('stand',g)}
}
