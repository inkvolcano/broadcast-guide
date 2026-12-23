/* 3D model of the JVC DT-3D24G1. Scale: 1 unit = 40 mm.
   Sizes and positions are measured from the drawings of JVC's instructions LCT2655-001A-H: front, side and rear on page 34, front panel on page 8, rear terminals on page 7, stand on page 6.
   The case and the stand have the same sizes as those of JVC's DT-V24G1, so that model is the base. Colours follow JVC's photos of that monitor.
   F: millimetres from the left and top of the front. G: millimetres from the left and top of the rear, as you look at the rear.
   d1 depth of the frame, dc depth of the connector panel, d2 depth of the rear cover. */
const U=1/40;
const S={W:564,H:408,d1:51.9,dc:75,d2:98.7,scr:[282,192.5,518.4,324],open:[282,192.5,534,327],topL:21,tally:[281.6,11.2],band:[364.4,372.7],bar:372.7,gr:[[16,98],[466,548]],pan:[99.9,463.5],hook:[[3,13],[551,561]],
  kn:[125.7,143.5,161.3,179.4,197.4],ky:388.2,ar:[[222.2,388.4],[237.7,383.5],[237.7,393.4],[253.2,388.4]],menu:[270.7,393.6],a:[285.6,300.5,315.7,330.4],ay:[383.5,393.6],b:[345.2,360.3,375.5,390.2,405.4,420.1],by:388.4,led:[440.3,388.6],pw:[452.2,388.6,10.2,8.4],foot:300,sw:131,br:180,f0:-51.3,f1:191.7,holes:[[5,31],[5,192],[5,355]],lbl:1,
  fl:[47,58,516,405],box:[59,71,503,392],cov:163,rj:[99.5,98.1,116.8,136.5],sdi:[129.4,92.6,109.1,125.6],d9:[99.3,170.1],dvi:[129.4,165.1,28.3,51.3],cap:[108.4,211.4],bx:[104.5,126],by2:[250.3,268.2,286.4,304.3,322.4,340.4],rx:[104.1,118.1,132],ry:[357.6,371.8],
  plate:[391,207.5,493,297],pwr:[414,360.1],ac:[452.9,360.3],sec:[480.2,381.4],boss:[[210.2,173.9],[353.5,173.9]],
  scO:[102,98,1.321],sc:[[120,112],[353,112],[595,112],[828,112],[120,367],[828,367],[120,623],[828,623],[252,183],[364,183],[583,183],[748,183],[252,625],[748,625],[173,207],[307,207],[774,207],[173,441],[307,399],[173,599],[307,606],[294,225],[294,242],[700,597]],sh:[[120,146],[120,162],[120,275],[120,287],[120,445],[120,460],[120,574],[120,586],[828,150],[828,162],[828,275],[828,291],[828,449],[828,460],[828,574],[828,586]]};
function buildMon(k){
 const T=k.T,PI=Math.PI,W=S.W,H=S.H,big=S.fl[0]>=0&&!S.fan,Y0=-H/2;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#3d3f41',.62),bez=DK('#36383a',.6),pan=DK('#333537',.62),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),stand=DK('#1a1b1d',.55),key=DK('#8f9394',.45),keyD=DK('#26282a',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb';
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

 /* ---------- front panel, page 6 ---------- */
 const barH=H-S.bar,barY=(H+S.bar)/2;F(rb(S.pan[1]-S.pan[0],barH-3,.9,1,pan,.2),(S.pan[0]+S.pan[1])/2,barY+.4,0);
 S.gr.forEach(([a,b],i)=>{const pts=[],st=2.45,n=Math.floor((b-a)/st),rows=Math.floor((barH-8)/st);for(let c=0;c<=n;c++)for(let r=0;r<=rows;r++)pts.push([a+c*st-(a+b)/2,(r-rows/2)*st,.32]);const g=new T.Group;g.add(rb(b-a+3,barH-4,.25,1,pan,.05));g.add(many(pts,disc(.62,8),'#08090a'));F(g,(a+b)/2,barY+.4,0);P('speaker',g,{zoom:6})});
 for(const [a,b] of S.hook){F(rb(b-a,barH-6,.4,1.4,dark,.1),(a+b)/2,barY,0);F(rb((b-a)*.5,barH-10,.5,1.2,blk,.1),(a+b)/2+(a<W/2?-1:1),barY,.1)}
 /* knobs */
 [['volume','VOLUME'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST'],['position','POSITION']].forEach(([id,l],i)=>{const x=S.kn[i],y=S.ky,g=new T.Group;g.add(k.tube(5.6*U,4.7*U,0,7.4*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,6.4,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.2,Math.sin(a)*5.2,3.4)}put(g,cyl(4.5,.4,DK('#2c2e30',.4)),0,0,7.3);put(g,box(.8,2.2,.2,ink),0,3,7.8);F(ring(6,5.7,.12,DK('#1c1d1f',.6)),x,y,.9);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,.9)}FT(l,x,y-9.9);const G=k.screen(3.4*U,3.4*U,48,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==4)return;if(i==0){c.moveTo(6,38);c.lineTo(42,38);c.lineTo(42,14);c.closePath();c.stroke()}else{c.arc(m,m,i==2?8:15,0,7);c.stroke();if(i==3){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==2)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==1)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x,y+10,.95)});
 FT('PUSH SEL.',206.4,S.ky+9.9,1.7);F(box(.3,3.6,.05,ink),205.8,S.ky+6.4,.92);{const l=box(3.2,.3,.05,ink);l.rotation.z=-.55;F(l,204.5,S.ky+3.9,.92)}
 /* the lighter square beside VOLUME. The manual draws it and does not name it */
 F(rb(7.2,7.2,.3,.3,DK('#5d6164',.35),.05),110,381.5,.8);
 /* buttons; the lamp behind a button lights yellow-green on the photos */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||7,h=o.h||5.2;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,2.2,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#d6ff62':'#9da2a3';c2.fillRect(0,0,a,b)});put(c,q,0,0,2.25)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,2.26)}F(g,x,y,.9);P(id,c,{press:1,zoom:3.6})};
 const [aL,aU,aD,aR]=S.ar;btn('left',...aL,null,{m:keyD,tri:PI});btn('up',...aU,null,{m:keyD,tri:PI/2});btn('down',...aD,null,{m:keyD,tri:-PI/2});btn('right',...aR,null,{m:keyD,tri:0});
 const rect=(x0,y0,x1,y1)=>{for(const [x,y,w,h] of [[(x0+x1)/2,y0,x1-x0,.35],[(x0+x1)/2,y1,x1-x0,.35],[x0,(y0+y1)/2,.35,y1-y0],[x1,(y0+y1)/2,.35,y1-y0]])F(box(w,h,.06,ink),x,y,.92)};rect(215.8,376.2,259.9,400.8);F(box(6.6,.35,.06,ink),263.4,S.menu[1],.92);
 for(const [x,y] of [[227.4,387.5],[227.4,389.3],[242.4,393.4]])F(cyl(.35,.06,ink,10),x,y,.92);
 FT('MUTING',aU[0]+1.6,aU[1]-4.9,1.7);
 btn('menu',...S.menu,null,{m:keyD});FT('MENU',S.menu[0],S.menu[1]-4.5,1.7);
 [['color','COLOR OFF'],['one','1:1'],['mark','MARKER'],['cursor','3D\nCURSOR']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[0],id);FT(l,S.a[i],S.ay[0]-(l.includes('\n')?5.4:4.5),1.5)});
 [['check','SCREENS\nCHECK'],['scope','SCOPE'],['tc','T.C.'],['select','SELECT']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[1],id);FT(l,S.a[i],S.ay[1]+(l.includes('\n')?5.4:4.6),1.5)});
 [['d3','3D'],['assist','CAMERA\nASSIST'],['mix','MIX']].forEach(([id,l],i)=>{btn(id,S.b[i],S.by,id);FT(l,S.b[i],S.by-(l.includes('\n')?5.6:4.3),1.6)});
 [['sdi1','1 / L','inSDI1'],['sdi2','2 / R','inSDI2'],['dvi','DVI','inDVI']].forEach(([id,l,q],i)=>{btn(id,S.b[i+3],S.by,q);FT(l,S.b[i+3],S.by-4.1,1.6)});
 {const y=S.by,L=(x0,y0,x1,y1)=>F(box(Math.abs(x1-x0)+.3,Math.abs(y1-y0)+.3,.05,ink),(x0+x1)/2,(y0+y1)/2,.92),[a,b]=[S.b[3],S.b[4]];L(383.6,y-10.1,383.6,y+6.7);L(426.6,y-10.1,426.6,y+6.7);L(383.6,y+6.7,426.6,y+6.7);L(383.6,y-10.1,395.4,y-10.1);L(415.6,y-10.1,426.6,y-10.1);FT('INPUT SELECT',405.5,y-10.1,1.6);
  FT('SDI',398,y-6.7,1.6);L(a,y-6.7,a+3.6,y-6.7);L(b-3.6,y-6.7,b,y-6.7);L(a,y-6.7,a,y-5.5);L(b,y-6.7,b,y-5.5);FT('DUAL LINK',398,y+4.6,1.5);L(a-3.5,y+4.6,a-.6,y+4.6);L(b+.6,y+4.6,b+3.5,y+4.6)}
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.5,1,.4,dark));const q=k.screen(1.9*U,1.9*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,.9);P(id,g,{zoom:3})};
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');
 F(box(.25,5.6,.05,ink),S.led[0],S.pw[1]-(S.pw[1]-S.led[1])/2-4.6+(S.led[1]-S.pw[1])*.25,.92);F(box(S.pw[0]-4.6-S.led[0],.25,.05,ink),(S.pw[0]-4.6+S.led[0])/2,S.pw[1]-7,.92);
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-7,.95)}
 for(const x of [S.pan[0]+3.5,S.pan[1]-3.5])if(!big)F(ring(.9,.5,.1,dark),x,x<W/2?H-5:S.bar+4.4,.9);

 /* ---------- rear: thin flange, box with the connector panel, and the deeper cover beside it ---------- */
 const top=305.5,slab=([x0,y0,x1,y1],z0,z1,m,q=2)=>G(rb(x1-x0,y1-y0,z1-z0,q,m,.6),(x0+x1)/2,(y0+y1)/2,z0),BX=S.box,CV=[S.cov,BX[1],BX[2],BX[3]],bodyR=DK('#303234',.62),wL='#eceeed';
 slab(S.fl,Z1,Z1+1.6,body);slab(BX,Z1+1.6,ZC,bodyR);slab(CV,ZC,Z2,bodyR,4);
 const inR=(r,x,y)=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3],zAt=(x,y)=>inR(CV,x,y)?Z2:inR(BX,x,y)?ZC:inR(S.fl,x,y)?Z1+1.6:Z1;
 const hexG=(l,x0,x1,y0,y1,s=7.85)=>{const dy=s*.52,n=Math.max(1,Math.round((y1-y0)/dy));for(let r=0;r<=n;r++)for(let x=x0+(r%2?s/2:0);x<=x1+.1;x+=s)l.push([x-W/2,H/2-(y0+r*(y1-y0)/n)])};
 if(S.hc){const l=[];for(const [a,b,c,d] of S.hc)hexG(l,a+2,b-2,c+2,d-2);put(RE,many(l,disc(2.2),'#050506'),0,0,Z1+.12)}
 if(S.fan){const [x,y]=S.fan;G(rb(65,65,3,7,DK('#2b2d2f',.6),1),x,y,Z2);G(rb(57,55,.3,4,dark,.05),x,y,Z2+3);const l=[];hexG(l,x-23,x+23,y-23,y+23,6.7);put(RE,many(l,disc(2.4,12),'#030304'),0,0,Z2+3.4);
  const v=[],[a,b,c,d]=S.v2;for(const q of [a,b])hexG(v,q[0]+1.5,q[1]-1.5,c+1.5,d-1.5,4.2);put(RE,many(v,disc(1.4,8),'#050506'),0,0,Z2+.15)}
 /* side vents, side view. Only the side with the connectors is drawn */
 if(S.sv)S.svz.forEach(([z0,z1],i)=>{const f=k.face(root,'rear',(W/2-(i?S.cov:BX[0]))*U,0,0),l=[];for(const [a,b] of S.sv)for(let r=0;r<15;r++){const y=H/2-(a+2+r*(b-a-4)/14);for(const z of r%2?[(z0+z1)/2]:[z0+1.6,z1-1.6])l.push([z,y])}put(f,many(l,disc(1.8),'#050506'),0,0,.15)});
 const screw=(x,y,r=2.4)=>G(k.screw(r*U),x,y,zAt(x,y)),[sX,sY,sS]=S.scO;for(const [x,y] of S.sc)screw((x-sX)/sS,(y-sY)/sS);for(const [x,y] of S.sh){const a=(x-sX)/sS,b=(y-sY)/sS;G(cyl(1.5,.15,blk,12),a,b,zAt(a,b))}
 for(const [x,y] of S.boss){G(cyl(9.5,1.4,dark),x,y,Z2);G(k.screw(4.4*U),x,y,Z2+1.4)}
 if(S.plate)G(k.frame((S.plate[2]-S.plate[0])*U,(S.plate[3]-S.plate[1])*U,.25*U,.3*U,3*U,blk),(S.plate[0]+S.plate[2])/2,(S.plate[1]+S.plate[3])/2,Z2);
 const hl=(x0,x1,y,z=ZC)=>G(box(Math.abs(x1-x0),.3,.08,wL),(x0+x1)/2,y,z+.05),vl=(x,y0,y1,z=ZC)=>G(box(.3,Math.abs(y1-y0),.08,wL),x,(y0+y1)/2,z+.05),bxl=(x0,y0,x1,y1,z=ZC)=>{hl(x0,x1,y0,z);hl(x0,x1,y1,z);vl(x0,y0,y1,z);vl(x1,y0,y1,z)};
 /* REMOTE: three RJ-45 and one D-sub */
 const [xR,...yR]=S.rj;yR.forEach((y,i)=>{const g=new T.Group;g.add(rb(15.6,15.6,.6,.6,metD,.1));put(g,box(11,11,.3,blk),0,0,.5);put(g,box(6,1.8,.2,blk),0,6.3,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.4,.75);g.rotation.z=PI/2;const id=i?'rs485in':'remote';G(g,xR,y,ZC);P(id,g,{zoom:4.5})});
 {const g=new T.Group,[x,y]=S.d9;if(big)g.add(rb(19,37,.6,4,dark,.2));g.add(rb(15,32.5,1,4,big?dark:metD,.2));const d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1);for(const q of [-12.4,12.4])put(g,k.cyl(2.4*U,3*U,met,{seg:6}),0,q,.8);G(g,x,y,ZC);P('rs232',g,{zoom:4.5})}
 const fr=(x0,y0,x1,y1,g0,g1)=>{vl(x0,y0,y1);vl(x1,y0,y1);hl(x0,x1,y1);if(g0==null)hl(x0,x1,y0);else{hl(x0,g0,y0);hl(g1,x1,y0)}};
 fr(77.6,78,111.3,193.8,87.6,103);GT('REMOTE',95.3,78,2.4);GT('MAKE/TRIGGER',97.3,86.6,2.1);fr(80.1,107.4,110.3,145.4);GT('IN',88,117.1,1.8);GT('OUT',87,135.7,1.8);G(box(10.6,2.6,.06,bodyR),84.4,126.8,ZC+.06);GT('RS-485',84.4,126.8,2);GT('RS-232C',98.6,191.2,2);
 const bnc=(id,x,y,z=ZC)=>{const g=new T.Group;g.add(ring(7,4.7,.8,metD));put(g,cyl(4.7,10.4,met),0,0,0);put(g,cyl(3.7,.2,blk),0,0,10.3);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,10.4);put(g,cyl(.6,.9,gold,12),0,0,10.3);const p=cyl(1,11.6,met,12);p.rotation.x=-PI/2;put(g,p,0,-5.8,7);G(g,x,y,z);P(id,g,{zoom:4.5})};
 {const Y=[286.4,304.3,322.4,340.4],x=88;bnc('sdiin1',x,Y[0]);bnc('sdiout',x,Y[1]);bnc('sdiin2',x,Y[2]);bnc('sdiout',x,Y[3]);G(rb(34,3.6,.15,.4,wL,.02),115.6,270.1,ZC);GT('with LEVEL METER',115.6,270.1,2.1,ZC+.1,{color:'#1b1d1e'});GT('E. AUDIO',115.6,274.6,2);
  fr(77.6,278.4,149,344.4,95,135.4);GT('3G SDI / HD SDI / SD SDI',115.2,278.4,2);for(const [i,t] of [[0,'IN 1/L'],[2,'IN 2/R']]){const y=Y[i];GT(t,100.8,y,1.9);vl(99.1,y+3.6,y+14);const q=k.plate([[-1,1.2],[0,-1.5],[1,1.2]].map(p=>p.map(v=>v*U)).reverse(),.06*U,k.mat(wL),0);G(q,99.1,y+12,ZC+.06);hl(96.6,99.1,y+17.4);vl(99.1,y+14,y+17.4);GT('ACTIVE\nOUT',107.2,y+10,1.8)}
  hl(107.6,117.8,Y[0]);hl(107.6,117.8,Y[2]);vl(117.8,Y[0],302.4);vl(117.8,306.8,Y[2]);GT('DUAL LINK',117.8,304.6,1.9);screw(87.5,273.8,1.8);screw(87.5,354.6,1.8)}
 /* DVI-D: 24 pins in three rows and the flat blade */
 {const [x,y,w,h]=S.dvi,g=new T.Group;g.add(rb(w,h,.8,1.6,dark,.2));const oX=big?-0.0:0;put(g,rb(9.4,25.5,4.6,2.4,met,.3),oX,0,.8);put(g,rb(7.8,23.8,.3,1.8,k.mat('#dfe2e2'),.02),oX,0,5.4);for(let c=0;c<3;c++)for(let q=0;q<8;q++)put(g,box(1.2,1.2,.12,blk),oX-1.95+c*1.95,4.6-q*1.95,5.85);put(g,box(.5,3.6,.12,blk),oX,8.8,5.85);for(const q of [-16.2,16.2])put(g,k.cyl(2.5*U,4*U,met,{seg:6}),oX,q,.7);G(g,x,y,ZC);P('dviin',g,{zoom:4.5});fr(112.2,133.2,149,193.8,121,145);GT('DVI-D (HDCP)',133,133.2,2.2);for(const q of [136.4,192.6])G(cyl(1.2,.12,blk,12),121,q,ZC)}
 for(const [x,y] of [[109.9,214],[127.6,251.5]]){G(k.frame(41.4*U,26.8*U,.25*U,.3*U,3*U,blk),x,y,ZC);screw(x-16.6,y-9.4,2.4)}
 /* analogue sound */
 {const rca=(id,x,y)=>{const g=new T.Group;g.add(cyl(5,.8,metD));put(g,cyl(4.2,7,met),0,0,0);put(g,cyl(3.4,.3,k.mat('#e8ebea')),0,0,6.9);put(g,cyl(1.5,.2,blk,16),0,0,7.2);G(g,x,y,ZC);P(id,g,{zoom:4.5})},[,a,b]=S.rx,Y=S.ry;
  for(const y of Y){rca('audioin',a,y);rca('monout',b,y)}screw((a+b)/2,(Y[0]+Y[1])/2,1.8);fr(97,346.1,149,382.7);G(box(12,3,.06,bodyR),96.7,365,ZC+.06);GT('AUDIO',96.7,365,2.2);GT('IN',a,349,1.8);GT('MONITOR OUT',136.6,349,1.8);GT('L\n/MONO',107.2,Y[0],1.7);GT('R',109.4,Y[1],1.8);GT('OUT 1\n(L)',143,Y[0],1.8);GT('OUT 2\n(R)',143,Y[1],1.8)}
 /* DC IN: 4-pin XLR, page 7 */
 {const [x,y]=[364.1,219.7],g=new T.Group;g.add(rb(22.6,24,1.4,1.4,dark,.2));put(g,k.xlr(4,{r:8.4*U,male:1,a:PI/4}),0,0,1.4);for(const s of [-1,1])put(g,k.screw(1.8*U),s*8.6,s*9.4,1.4);G(g,x,y,Z2);P('dcin',g,{zoom:4.5})}
 /* AC inlet, POWER switch, security slot. On the 24 and 20 the inlet lies on its side beside the switch */
 {const g=new T.Group;g.add(rb(24,33.3,1.6,1.4,dark,.3));const sh=[[-7.5,11.5],[4.5,11.5],[8,8],[8,-8],[4.5,-11.5],[-7.5,-11.5]].map(p=>p.map(v=>v*U));put(g,k.plate(sh,.3*U,blk,0),0,0,1.6);for(const [x,y] of [[3.4,6.2],[-2.4,0],[3.4,-6.2]])put(g,box(5,1.8,5,met),x-1,y,1);if(big)g.rotation.z=PI/2;else g.rotation.z=PI;G(g,...S.ac,Z2);P('acin',g,{zoom:5});
  const s=new T.Group,w=big?19:14.4,h=big?28:20.9;s.add(rb(w,h,1.2,1,dark,.3));const n=rb(w-5,h-7,3,1,blk,.4);n.rotation.x=-.12;put(s,n,0,0,.8);G(s,...S.pwr,Z2);P('mains',s,{zoom:4.5});
  const l=new T.Group;l.add(rb(big?5.4:3.6,8,.3,.8,metD,.05));put(l,rb(big?4.2:2.6,7,.1,.6,blk,0),0,0,.3);G(l,...S.sec,Z2);P('security',l,{zoom:3.5})}
 /* VESA holes: 115 mm from the bottom, 117 mm on the 24 and 20 */
 {const g=new T.Group,y0=big?117:115;for(const x of [-50,50])for(const y of [y0,y0+100]){const h=new T.Group;h.add(ring(2.9,2,.4,met));put(h,cyl(2,.1,blk,16),0,0,.05);put(g,h,x,Y0+y,Z2)}RE.add(g);P('vesa',g,{zoom:10,at:[0,(Y0+165)*U,Z2*U]})}

 /* ---------- stand, page 4 and page 26 ---------- */
 {const g=k.group(root,0,0,0),SM=!big,pz=SM?126:140.5,py=SM?33:42,pr=SM?17:25.5,yp=Y0+py;const side=(pts,t,m)=>{const e=k.plate(pts.map(([a,b])=>[a*U,b*U]),t*U,m,.3*U);const h=new T.Group;h.rotation.y=PI/2;h.add(e);return h};
  R(rb(S.br,95,2,9,dark,.4),0,63.5,Z2);const hs=S.sw/2;
  /* bracket on the case: four marked screws and the free holes, rear drawing */
  for(const [x,y] of [[-51,105],[50,105],[-80,40.5],[80,40.5]])R(k.screw(2.6*U),x,y,Z2+2);
  for(const q of [-1,1]){const a=[[0,0],[4,3.4],[4,1.5],[7,1.5],[7,-1.5],[4,-1.5],[4,-3.4]].map(p=>p.map(v=>v*U)),h=k.plate(a,.12*U,ink,0);h.rotation.z=q<0?PI:0;R(h,q*55,105,Z2+2);const v=k.plate(a,.12*U,ink,0);v.rotation.z=-PI/2;R(v,q*80,36.6,Z2+2)}
  for(const [x,y] of [[-59,93],[57,93],[-20.5,76],[-1.5,76],[-86,52.5],[83.5,52.5]])R(cyl(1.7,.15,blk,12),x,y,Z2+2);
  const cap=[];for(let i=0;i<=18;i++){const a=-PI/2+i/18*PI;cap.push([pz+Math.cos(a)*pr,yp+Math.sin(a)*pr])}cap.push([102,yp+pr],[102,yp-pr]);
  const up=SM?[[112,Y0+16],[132,Y0-35],[180,Y0-35],[144,Y0+36],[126,Y0+48],[110,Y0+40]]:[[123,Y0+20],[138.5,Y0-35],[193,Y0-35],[168.6,Y0+46],[150,Y0+60],[132,Y0+50]];
  for(const s of [-1,1]){const a=side(cap,3,stand);put(g,a,s*(hs+2.5)-1.5,0,0);const b=side(up,2.4,stand);put(g,b,s*(hs-2.5)-1.2,0,0);const f=k.face(g,s<0?'front':'rear',s*(hs+4.1)*U,0,0),q=(o,zz,y)=>put(f,o,s<0?-zz:zz,y,0);if(SM)q(k.cyl(4.6*U,2*U,met,{seg:6}),pz,yp);else{q(ring(7.2,3,.6,metD),pz,yp);q(cyl(3,.8,met),140.5,yp);q(k.screw(2.8*U),120,yp-1);q(cyl(2.4,.3,blk,16),114,yp+19);q(cyl(1.6,.3,blk,12),115,yp-19)}const f2=k.face(g,s<0?'front':'rear',s*(hs-1.1)*U,0,0),q2=(o,zz,y)=>put(f2,o,s<0?-zz:zz,y,0);for(const [zz,y] of SM?[]:[[156,4],[151,-26],[175.6,-26]])q2(cyl(3.6,.3,blk,18),zz,Y0+y)}
  /* the sides are drawn with the depth on +x of the plate; turn them so that depth runs to the rear */
  R(rb(S.sw,17,2.4,1,stand,.4),0,SM?48:58.5,SM?128:162);
  {const p=k.plate([[-hs+1.5,-34],[hs-1.5,-34],[hs-1.5,SM?40:48],[-hs+1.5,SM?40:48]].map(q=>q.map(v=>v*U)),2.4*U,stand,.3*U),h=new T.Group;h.rotation.x=SM?-.487:-.292;h.add(p);R(h,0,0,SM?160:181.6);for(const [x,y] of [[-hs+9,SM?28:32],[hs-9,SM?28:32],[-hs+9,-27],[hs-9,-27]])put(h,k.screw(2.4*U),x,y,2.4)}
  R(rb(S.sw-5,SM?62:82,2,1,stand,.4),0,SM?-3:7,SM?117:126);
  const w=S.foot,L=S.f1-S.f0,c=w>280?26:18,ft=k.plate([[-w/2+c,-L/2],[w/2-c,-L/2],[w/2,-L/2+c*1.5],[w/2,L/2],[-w/2,L/2],[-w/2,-L/2+c*1.5]].map(q=>q.map(v=>v*U)),3*U,stand,.6*U),h=k.face(g,'top',0,(Y0-38.6)*U,-(S.f0+S.f1)/2*U);h.add(ft);
  for(const x of [-w/2+20,-w/2+48,-w/2+80,w/2-80,w/2-48,w/2-20])for(const y of [-L/2+18,L/2-16])put(h,rb(18,12,2,3,rubber(),.4),x,y,-2);function rubber(){return DK('#0a0a0b',.9)}
  P('stand',g,{zoom:15,n:[.7,.3,-1],at:[0,(Y0+5)*U,-140*U]});k.extra('stand',g)}
}
