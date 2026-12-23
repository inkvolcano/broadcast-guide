/* 3D model of the JVC DT-R24L41D and DT-R17L4D. Scale: 1 unit = 40 mm.
   Sizes and positions are measured in millimetres from the front, side and rear drawings on page 25 of JVC's instructions LCT2647-002C-H.
   The front panel follows page 10 and the terminals page 8.
   F: millimetres from the left and top of the front. G: millimetres from the left and top of the rear, as you look at the rear.
   d1 depth of the frame, dc depth of the connector panel, d2 depth of the rear cover. */
const U=1/40;
const SIZE={
 24:{W:564,H:408,d1:51.9,dc:75,d2:99,scr:[282,192.5,518.4,324],open:[282,192.5,534,327],topL:21,tally:[281.6,10.5],band:[364.4,372.7],bar:372.7,gr:[[15,97],[467,549]],pan:[98.7,464],hook:[[2.5,12],[552,561.5]],
  kn:[124.2,142.4,160.3,178.5,196.7],ky:388.6,ar:[[222.3,388.6],[237.3,383.5],[237.3,393.8],[252.9,388.6]],menu:[270.3,393.8],a:[285.7,300.6,315.7,331],ay:[383.6,393.7],b:[361,376.1,391.1,406.3,421.3],by:388.7,led:[441.3,388.7],pw:[453.4,388.7,10.4,8.6],sq:[108.6,383.9,12.8,13.8],f0:-21,f1:160,holes:[[5,31],[5,192],[5,355]],lbl:1,
  fl:[[62,58,503,405],[47,71,519,393]],box:[59.5,70.5,506,393],cov:164,rj:[99.3,98,117.4,136.7],sdi:[128.6,92.9,109.2,125.3],d9:[98,169.7],dvi:[128.6,165.7,28,50.5],cap:[107.7,212.3],bx:[103.2,125.2],by2:[251.6,269.7],rx:[103.2,117.4,131.3],ry:[359.8,373.9],
  pwr:[416.6,361.9],ac:[455.3,362.2],sec:[483,383.6],boss:[[210.2,174.2],[355.2,174.2]],slots:[[398.4,128],[490.3,128]],
  vents:[[33.4,109.8,17,53],[138.9,215.6,17,53],[244.3,320.8,17,53],[350,426.5,17,53],[455.3,531.7,17,53],[170,182.2,88,148.5],[170,182.2,164,224.6],[170,182.2,240.4,301],[170,182.2,317,377.5],[209.3,269.7,88,148.5],[304.5,365.3,88,148.5],[386,414.5,343,387.3],[68.7,72.8,79,123],[68.7,72.8,135,195],[68.7,72.8,240,301],[68.7,72.8,321,381.6],[139.5,147.6,200,236.8]],vs:8.04,
  sv:[[80,143],[160,226],[238,304],[314,385]],svz:[[58.5,68.5],[82.5,93.5]],
  sc:[[13.4,10.4],[190.8,10.1],[374.6,10.1],[552,10.4],[13.4,205],[552,205],[13.4,399.4],[552,399.4],[113.8,64],[199,64],[366,64],[491.5,64],[113.8,401],[193.3,401],[350.4,401],[491.5,401],[53.6,83],[53.6,261.3],[53.6,381.6],[511.8,83],[511.8,203],[511.8,381.6],[156,83],[156,229],[156,386.6],[146,96],[146,109.3],[98,260.6],[120.4,260.6],[110,366.4],[124.3,366.4],[455.3,380]],
  sh:[[13.4,36],[13.4,48],[13.4,134.6],[13.4,143.7],[13.4,263],[13.4,275.4],[13.4,361.6],[13.4,370.6],[552,39],[552,48],[552,134.6],[552,146.4],[552,266],[552,275.4],[552,361.6],[552,374],[53.6,99.6],[53.6,364.9],[511.8,99.6],[511.8,364.9],[430.2,362.2],[480.7,362.2],[156,401],[168.8,401],[204.3,192]]},
 17:{W:430,H:309,d1:56,dc:79,d2:102,scr:[215,143.3,372.9,209.7],open:[217.6,143.3,388,212.5],topL:27.6,tally:[214.6,10.5],band:[260,274],bar:274,gr:[[16.9,58.2],[373,414.4]],pan:[61.7,369.5],hook:[[4,14],[416,426]],
  kn:[77.7,95.9,114,131.8,150],ky:289.7,ar:[[173.4,289.6],[186.5,284.1],[186.5,294.8],[199.6,289.6]],menu:[212.5,294.8],a:[227.5,240.5,253.6,266.6],ay:[284.2,294.8],b:[294.6,307.6,320.6,333.7],by:289.6,led:[346.6,284.6],pw:[358.7,289.4,10.6,8.8],sq:[66.9,284.8,6.2,6.2],f0:-18,f1:163,holes:[[6.2,55],[6.2,231]],lbl:.86,
  fl:[[3,3,427,306]],box:[16,20.5,414,295],cov:104,rj:[40.2,49.5,68.7,88.2],sdi:[69.4,44.4,60.6,76.6],d9:[39.3,120.8],dvi:[69.4,117,22,44],cap:[48.5,163],bx:[37.2,59.2],by2:[205],rx:[37.2,51.1,67.1,81.2],ry:[280.5],
  pwr:[395,254],ac:[389.7,213],sec:[379.7,272.9],boss:[[304.6,110]],fan:[366.7,60.4],v2:[[335.5,362.5],[375.5,402.3],113.3,149.5],sv:[[34,89],[121,190],[211,278]],svz:[[62,70],[88,97]],
  sc:[[10.3,10.8],[154.4,9.8],[264.7,9.8],[419,9.8],[10.3,298],[419,298],[137.8,299.7],[267.5,300],[86.8,47.6],[86.8,60.6],[27.2,120.8],[86,117],[42.3,214],[64.5,214],[32.3,271.5],[74.3,272.6],[371.8,212.4],[378,254]],
  sh:[[44.6,9.8],[384.6,9.8],[44.6,300.5],[384.6,300.5],[10.3,18],[10.3,288],[419,288],...[54.3,104.4,154.2,204.2,254.1].flatMap(y=>[[9.6,y],[419.6,y]]),[134.5,48.8],[274.7,48.8],[274.7,143.8],[214.7,37.9],[214.7,67.8],[214.7,97.9],[214.7,127.8],[226.5,157.7],[220.7,100.9],[260.6,100.9],[220.7,169],[260.6,169],[389.7,187.3],[389.7,237.4]]}};
function buildMon(k,model){
 const T=k.T,PI=Math.PI,S=SIZE[model],W=S.W,H=S.H,big=model=='24',Y0=-H/2;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#26282e',.6),bez=DK('#24262b',.6),pan=DK('#111213',.6),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),stand=DK('#1a1b1d',.55),key=DK('#8f9394',.45),keyD=DK('#26282a',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0);
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z),R=(o,x,y,z=0)=>put(RE,o,x,Y0+y,z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),FT=(s,x,y,h=1.9,o)=>F(txt(s,h*S.lbl*1.08,o),x,y,.95),RT=(s,x,y,h=2.6,z,o)=>R(txt(s,h,o),x,y,(z??Z2)+.25);
 const P=(id,o,q)=>k.part(id,o,q),Z1=S.d1,Z2=S.d2,ZC=S.dc,G=(o,x,y,z)=>put(RE,o,x-W/2,H/2-y,z),GT=(s,x,y,h=2.6,z,o)=>G(txt(s,h,o),x,y,(z??ZC)+.25);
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
 const line=(x,y,w,h=.5)=>F(box(w,h,.1,blk),x,y,.01);line(W/2,S.band[0],W-4);line(W/2,S.band[1],W-4,1.1);line(W/2,S.topL,W-4);
 for(const [x,y] of S.holes)for(const q of [x,W-x]){F(ring(1.7,.8,.25,metD),q,y,0)}
 /* tally lamp, 1.3 mm proud */
 {const g=new T.Group;g.add(rb(60.5,5.5,1.3,2.7,DK('#d5dad6',.3),.3));const q=k.screen(57*U,3.6*U,128,(c,w,h,st)=>{const t=st.tally;c.fillStyle='#c9cfca';c.fillRect(0,0,w,h);if(t=='half'){c.fillStyle='#e23b3b';c.fillRect(0,0,w/2,h);c.fillStyle='#38b24a';c.fillRect(w/2,0,w/2,h)}else if(t){c.fillStyle=t;c.fillRect(0,0,w,h)}});put(g,q,0,0,1.35);F(g,S.tally[0],S.tally[1],0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 10 ---------- */
 const barH=H-S.bar,barY=(H+S.bar)/2;F(rb(S.pan[1]-S.pan[0],barH-3,.9,1,pan,.2),(S.pan[0]+S.pan[1])/2,barY+.4,0);
 S.gr.forEach(([a,b],i)=>{const pts=[],st=2.45,n=Math.floor((b-a)/st),rows=Math.floor((barH-8)/st);for(let c=0;c<=n;c++)for(let r=0;r<=rows;r++)pts.push([a+c*st-(a+b)/2,(r-rows/2)*st,.32]);const g=new T.Group;g.add(rb(b-a+3,barH-4,.25,1,body,.05));g.add(many(pts,disc(.62,8),'#08090a'));F(g,(a+b)/2,barY+.4,0);P('speaker',g,{zoom:6})});
 for(const [a,b] of S.hook){F(rb(b-a,barH-6,.4,1.4,dark,.1),(a+b)/2,barY,0);F(rb((b-a)*.5,barH-10,.5,1.2,blk,.1),(a+b)/2+(a<W/2?-1:1),barY,.1)}
 /* knobs */
 [['volume','VOLUME'],['phase','PHASE'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST']].forEach(([id,l],i)=>{const x=S.kn[i],y=S.ky,g=new T.Group;g.add(k.tube(5.6*U,4.7*U,0,7.4*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,6.4,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.2,Math.sin(a)*5.2,3.4)}put(g,cyl(4.5,.4,DK('#2c2e30',.4)),0,0,7.3);put(g,box(.8,2.2,.2,ink),0,3,7.8);F(ring(6,5.7,.12,DK('#1c1d1f',.6)),x,y,.9);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,.9)}FT(l,x,y-9.9);const G=k.screen(3.4*U,3.4*U,48,(c,w,h)=>{c.fillStyle='#111213';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){c.moveTo(6,38);c.lineTo(42,38);c.lineTo(42,14);c.closePath();c.stroke()}else if(i==1){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==3?8:15,0,7);c.stroke();if(i==4){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==3)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==2)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x,y+10,.95)});
 /* buttons; the lamp behind a button lights yellow-green on the photos */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||7,h=o.h||5.2;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,2.2,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#d6ff62':'#9da2a3';c2.fillRect(0,0,a,b)});put(c,q,0,0,2.25)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,2.26)}F(g,x,y,.9);P(id,c,{press:1,zoom:3.6})};
 const [aL,aU,aD,aR]=S.ar;btn('left',...aL,null,{m:keyD,tri:PI});btn('up',...aU,null,{m:keyD,tri:PI/2});btn('down',...aD,null,{m:keyD,tri:-PI/2});btn('right',...aR,null,{m:keyD,tri:0});
 {const x0=aL[0]-6,x1=aR[0]+6.4,y0=aU[1]-8,y1=aD[1]+7.4;for(const [x,y,w,h] of [[(x0+x1)/2,y0,x1-x0,.35],[(x0+x1)/2,y1,x1-x0,.35],[x0,(y0+y1)/2,.35,y1-y0],[x1,(y0+y1)/2,.35,y1-y0]])F(box(w,h,.06,ink),x,y,.92)}
 F(box(S.sq[2],S.sq[3],.1,dark),S.sq[0],S.sq[1],.92);
 FT('MUTING',aU[0]+1.6,aU[1]-4.9,1.7);
 btn('menu',...S.menu,null,{m:keyD});FT('MENU',S.menu[0],S.menu[1]-4.5,1.7);
 [['color','COLOR OFF'],['one','1:1'],['area','AREA\nMARKER'],['safe','SAFETY\nMARKER']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[0],id);FT(l,S.a[i],S.ay[0]-(l.includes('\n')?5.4:4.5),1.5)});
 [['check','SCREENS\nCHECK',0],['tc','T.C.',3]].forEach(([id,l,i])=>{btn(id,S.a[i],S.ay[1],id);FT(l,S.a[i],S.ay[1]+(l.includes('\n')?5.4:4.6),1.5)});
 const IN=[['sdi1','1','inSDI1'],['sdi2','2','inSDI2'],['dvi','DVI','inDVI'],['video',big?'1':'VIDEO','inVIDEO'],...(big?[['video2','2','inVIDEO2']]:[])];
 IN.forEach(([id,l,q],i)=>{btn(id,S.b[i],S.by,q);FT(l,S.b[i],S.by-(l.includes('\n')?5.6:4.6),1.6)});
 const bracket=(t,x0,x1,y)=>{const c=(x0+x1)/2,w=t.length*1.1+2;FT(t,c,y,1.6);for(const s of [-1,1]){const e=s<0?x0:x1;F(box(Math.abs(e-c)-w/2,.25,.05,ink),(e+c+s*w/2)/2,y,.92);F(box(.25,1.6,.05,ink),e,y+.8,.92)}};
 bracket('SDI',S.b[0],S.b[1],S.by-7);if(big)bracket('VIDEO',S.b[3],S.b[4],S.by-7);
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.5,1,.4,dark));const q=k.screen(1.9*U,1.9*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,.9);P(id,g,{zoom:3})};
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');
 F(box(.25,5.6,.05,ink),S.led[0],S.pw[1]-(S.pw[1]-S.led[1])/2-4.6+(S.led[1]-S.pw[1])*.25,.92);F(box(S.pw[0]-4.6-S.led[0],.25,.05,ink),(S.pw[0]-4.6+S.led[0])/2,S.pw[1]-7,.92);
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#111213';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-7,.95)}
 for(const x of [S.pan[0]+3.5,S.pan[1]-3.5])if(!big)F(ring(.9,.5,.1,dark),x,x<W/2?H-7:S.bar+7,.9);

 /* ---------- rear: thin flange, box with the connector panel, and the deeper cover beside it ---------- */
 const slab=([x0,y0,x1,y1],z0,z1,m,q=2)=>G(rb(x1-x0,y1-y0,z1-z0,q,m,.6),(x0+x1)/2,(y0+y1)/2,z0),BX=S.box,CV=[S.cov,BX[1],BX[2],BX[3]],bodyR=DK('#212226',.6),wL='#eceeed';
 S.fl.forEach((q,i)=>slab(q,Z1,Z1+1.6-i*.02,body));slab(BX,Z1+1.6,ZC,bodyR);slab(CV,ZC,Z2,bodyR,4);
 const inR=(r,x,y)=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3],zAt=(x,y)=>inR(CV,x,y)?Z2:inR(BX,x,y)?ZC:S.fl.some(q=>inR(q,x,y))?Z1+1.6:Z1;
 const hexG=(l,x0,x1,y0,y1,s=7.85)=>{const dy=s*.52,n=Math.max(1,Math.round((y1-y0)/dy));for(let r=0;r<=n;r++)for(let x=x0+(r%2?s/2:0);x<=x1+.1;x+=s)l.push([x-W/2,H/2-(y0+r*(y1-y0)/n)])};
 if(S.vents){const by=new Map;for(const [a,b,c,d] of S.vents){const z=zAt((a+b)/2,(c+d)/2),l=by.get(z)||[];hexG(l,a,b,c,d,S.vs);by.set(z,l)}for(const [z,l] of by)put(RE,many(l,disc(2),'#050506'),0,0,z+.14)}
 for(const [x,y] of S.slots||[])G(rb(5.6,2.8,.15,.5,blk,.02),x,y,Z2);
 if(S.fan){const [x,y]=S.fan;G(rb(65,65,3,7,DK('#2b2d2f',.6),1),x,y,Z2);G(rb(57,55,.3,4,dark,.05),x,y,Z2+3);const l=[];hexG(l,x-23,x+23,y-23,y+23,6.7);put(RE,many(l,disc(2.4,12),'#030304'),0,0,Z2+3.4);
  const v=[],[a,b,c,d]=S.v2;for(const q of [a,b])hexG(v,q[0]+1.5,q[1]-1.5,c+1.5,d-1.5,4.2);put(RE,many(v,disc(1.4,8),'#050506'),0,0,Z2+.15)}
 /* side vents, side view. Only the side with the connectors is drawn */
 if(S.sv)S.svz.forEach(([z0,z1],i)=>{const f=k.face(root,'rear',(W/2-(i?S.cov:BX[0]))*U,0,0),l=[];for(const [a,b] of S.sv)for(let r=0;r<17;r++){const y=H/2-(a+2+r*(b-a-4)/16);for(const z of r%2?[(z0+z1)/2]:[z0+1.6,z1-1.6])l.push([z,y])}put(f,many(l,disc(1.8),'#050506'),0,0,.15)});
 const screw=(x,y,r=2.4)=>G(k.screw(r*U),x,y,zAt(x,y));for(const [x,y] of S.sc)screw(x,y);for(const [a,b] of S.sh){G(cyl(1.5,.15,blk,12),a,b,zAt(a,b))}
 for(const [x,y] of S.boss){G(cyl(9.5,1.4,dark),x,y,Z2);G(k.screw(4.4*U),x,y,Z2+1.4)}
 const hl=(x0,x1,y,z=ZC)=>G(box(Math.abs(x1-x0),.3,.08,wL),(x0+x1)/2,y,z+.05),vl=(x,y0,y1,z=ZC)=>G(box(.3,Math.abs(y1-y0),.08,wL),x,(y0+y1)/2,z+.05),bxl=(x0,y0,x1,y1,z=ZC)=>{hl(x0,x1,y0,z);hl(x0,x1,y1,z);vl(x0,y0,y1,z);vl(x1,y0,y1,z)};
 /* REMOTE: three RJ-45 and one D-sub */
 const [xR,...yR]=S.rj;yR.forEach((y,i)=>{const g=new T.Group;g.add(rb(15.6,15.6,.6,.6,metD,.1));put(g,box(11,11,.3,blk),0,0,.5);put(g,box(6,1.8,.2,blk),0,6.3,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.4,.75);g.rotation.z=PI/2;const id=i?'rs485':'remote';G(g,xR,y,ZC);P(id,g,{zoom:4.5})});
 {const g=new T.Group,[x,y]=S.d9;if(big)g.add(rb(19,37,.6,4,dark,.2));g.add(rb(15,32.5,1,4,big?dark:metD,.2));const d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1);for(const q of [-12.4,12.4])put(g,k.cyl(2.4*U,3*U,met,{seg:6}),0,q,.8);G(g,x,y,ZC);P('rs232',g,{zoom:4.5})}
 GT('REMOTE',xR,yR[0]-15.4,2.8);GT('MAKE/TRIGGER',xR,yR[0]-10.6,1.9);GT('IN',xR-10.4,yR[1],2.1);GT('OUT',xR-11,yR[2],2.1);if(1)GT('RS-485',xR-16.5,(yR[1]+yR[2])/2,2.1);GT('RS-232C',S.d9[0],S.d9[1]+(big?21.6:19),2.1);
 const xS=-13;bxl(xR+xS-1,yR[1]-9,xR+9,yR[2]+(big?9:9));
 const bnc=(id,x,y,z=ZC)=>{const g=new T.Group;g.add(ring(7,4.7,.8,metD));put(g,cyl(4.7,10.4,met),0,0,0);put(g,cyl(3.7,.2,blk),0,0,10.3);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,10.4);put(g,cyl(.6,.9,gold,12),0,0,10.3);const p=cyl(1,11.6,met,12);p.rotation.x=-PI/2;put(g,p,0,-5.8,7);G(g,x,y,z);P(id,g,{zoom:4.5})};
 {const [x,a,b,c]=S.sdi;bnc('sdiin1',x,a);bnc('sdiin2',x,b);bnc('sdiout',x,c);G(rb(25,3.6,.15,.4,wL,.02),x+1,a-16,ZC);GT('with LEVEL METER',x+1,a-16,1.7,ZC+.1,{color:'#1b1d1e'});GT('E. AUDIO\nHD/SD SDI',x+1,a-11.2,1.9);
  for(const [t,y] of [['IN\n1',a],['IN\n2',b]])GT(t,x+8.6,y,1.7);GT('SWITCHED\nOUT',x+11.4,c+.6,1.4)}
 /* DVI-D: 24 pins in three rows and the flat blade */
 {const [x,y,w,h]=S.dvi,g=new T.Group;g.add(rb(w,h,.8,1.6,dark,.2));const oX=big?-0.0:0;put(g,rb(9.4,25.5,4.6,2.4,met,.3),oX,0,.8);put(g,rb(7.8,23.8,.3,1.8,k.mat('#dfe2e2'),.02),oX,0,5.4);for(let c=0;c<3;c++)for(let q=0;q<8;q++)put(g,box(1.2,1.2,.12,blk),oX-1.95+c*1.95,4.6-q*1.95,5.85);put(g,box(.5,3.6,.12,blk),oX,8.8,5.85);for(const q of [-16.2,16.2])put(g,k.cyl(2.5*U,4*U,met,{seg:6}),oX,q,.7);G(g,x,y,ZC);P('dviin',g,{zoom:4.5});GT('DVI-D (HDCP)',x,y+h/2+3.6,2.2)}
 {const [x,y]=S.cap;G(k.frame(41*U,26.2*U,.25*U,.3*U,2*U,blk),x,y,ZC);screw(x-16.6,y-9.2,1.8)}
 /* composite */
 {const [a,b]=S.bx,Y=S.by2;Y.forEach((y,i)=>{bnc('vid'+(i+1)+'in',a,y);bnc('vid'+(i+1)+'out',b,y);if(big)GT('INPUT '+(i+1),b+13.4,y,2)});GT('IN',a,Y[0]-10.4,2.1);GT('OUT',b,Y[0]-10.4,2.1);
  if(big){bxl(a-16,Y[0]-8.6,b+21,Y[1]+8.6);GT('VIDEO',a-16.4,(Y[0]+Y[1])/2,2.4)}else{bxl(a-10.6,Y[0]-8.2,b+15,Y[0]+13);GT('VIDEO',b+15,Y[0]+.6,2.2)}}
 /* analogue sound */
 {const rca=(id,x,y,c)=>{const g=new T.Group;g.add(cyl(5,.8,metD));put(g,cyl(4.2,7,met),0,0,0);put(g,cyl(3.4,.3,k.mat(c)),0,0,6.9);put(g,cyl(1.5,.2,blk,16),0,0,7.2);G(g,x,y,ZC);P(id,g,{zoom:4.5})},X=S.rx,Y=S.ry,wh='#e8ebea',bk='#2a2c2d';
  if(big){for(const y of Y){rca('audioin1',X[0],y,wh);rca('audioin2',X[1],y,wh);rca('monout',X[2],y,wh)}GT('AUDIO\nASSIGN',X[0]-16.4,(Y[0]+Y[1])/2,2.1);GT('L\n/MONO',X[0]-8.4,Y[0],1.4);GT('R',X[0]-8,Y[1],1.6);GT('OUT 1\n(L)',X[2]+9.4,Y[0],1.6);GT('OUT 2\n(R)',X[2]+9.4,Y[1],1.6);GT('IN 1',X[0],Y[1]+7.6,1.7);GT('IN 2',X[1],Y[1]+7.6,1.7);GT('MONITOR\nOUT',X[2],Y[1]+8.4,1.6)}
  else{rca('audioin1',X[0],Y[0],wh);rca('audioin1',X[1],Y[0],wh);rca('monout',X[2],Y[0],bk);rca('monout',X[3],Y[0],bk);const y=Y[0]-6.9;GT('R',X[0]+1.4,y,1.4);GT('L/\nMONO',X[1],y-1,1.2);GT('OUT 2\n(R)',X[2]-.6,y-1,1.2);GT('OUT 1\n(L)',X[3]+.6,y-1,1.2);GT('IN',(X[0]+X[1])/2,Y[0]+8.2,1.5);GT('AUDIO',X[1]+7.4,Y[0]+9,1.6);GT('MONITOR OUT',(X[2]+X[3])/2+1,Y[0]+8.2,1.4)}}
 /* AC inlet, POWER switch, security slot. On the DT-R24L41D the inlet lies on its side beside the switch */
 {const g=new T.Group;g.add(rb(24,33.3,1.6,1.4,dark,.3));const sh=[[-7.5,11.5],[4.5,11.5],[8,8],[8,-8],[4.5,-11.5],[-7.5,-11.5]].map(p=>p.map(v=>v*U));put(g,k.plate(sh,.3*U,blk,0),0,0,1.6);for(const [x,y] of [[3.4,6.2],[-2.4,0],[3.4,-6.2]])put(g,box(5,1.8,5,met),x-1,y,1);if(big)g.rotation.z=PI/2;else g.rotation.z=PI;G(g,...S.ac,Z2);P('acin',g,{zoom:5});
  const s=new T.Group,w=big?19:14.4,h=big?28:20.9;s.add(rb(w,h,1.2,1,dark,.3));const n=rb(w-5,h-7,3,1,blk,.4);n.rotation.x=-.12;put(s,n,0,0,.8);G(s,...S.pwr,Z2);P('mains',s,{zoom:4.5});
  const l=new T.Group;l.add(rb(big?5.4:3.6,8,.3,.8,metD,.05));put(l,rb(big?4.2:2.6,7,.1,.6,blk,0),0,0,.3);G(l,...S.sec,Z2);P('security',l,{zoom:3.5})}
 /* VESA holes: 115 mm from the bottom, 117 mm on the DT-R24L41D */
 {const g=new T.Group,y0=big?117:115;for(const x of [-50,50])for(const y of [y0,y0+100]){const h=new T.Group;h.add(ring(2.9,2,.4,met));put(h,cyl(2,.1,blk,16),0,0,.05);put(g,h,x,Y0+y,Z2)}RE.add(g);P('vesa',g,{zoom:10,at:[0,(Y0+165)*U,Z2*U]})}

 /* ---------- stand, pages 6 and 25: a bent arm on the rear, two upright sides and a flat plate ---------- */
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
  const w=150,L0=d-S.f0,r=24,pts=[];for(let i=0;i<=8;i++){const a=PI+i/8*PI/2;pts.push([-w+r+Math.cos(a)*r,-L0/2+r+Math.sin(a)*r])}for(let i=0;i<=8;i++){const a=PI*1.5+i/8*PI/2;pts.push([w-r+Math.cos(a)*r,-L0/2+r+Math.sin(a)*r])}pts.push([w,L0/2],[-w,L0/2]);
  const h=k.face(g,'top',0,(Y0-3.2)*U,-(S.f0+d)/2*U);h.add(k.plate(pts.map(q=>q.map(v=>v*U)),2*U,st,.4*U));for(const [x,e] of [[135,15],[80,15],[105,45.3],[135,82],[80,82]])for(const s of [-1,1])put(h,cyl(4,.1,blk,20),s*x,-L0/2+e,2.02);
  for(const x of [-135,-80,80,135])for(const y of [-L0/2+17,L0/2-22])put(h,rb(19,14,2.6,3,DK('#0a0a0b',.9),.4),x,y,-2.6);
  P('stand',g,{zoom:15,n:[.7,.3,-1],at:[0,(Y0+45)*U,-130*U]});k.extra('stand',g)}
}
