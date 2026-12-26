/* Bodies of the TriCaster 8000, 860, 855, 850 (tcOld4) and 460, 455, 450, 410 (tcOld2). A = 8000 or 460. Options: sub = name on the front, ital = older logo,
   psu:'old' = supplies of the 850, name = name on the front (3Play), pc:'old' = computer panel of the 455 and 450, inside:2 = only what the manual of the 850 pictures behind the door. */
function tcOld4(k,A,q0={}){
 const OS=q0.psu=='old';
 const B=ob4(k,{front:A?'bar':'arcs',name:q0.name||'TriCaster',sub:A?q0.sub||'':q0.sub||'TCXD860',ital:q0.ital,inside:q0.inside||1,stick:q0.stick}),L=B.L,{T,P,Wt,MET}=L,F=L.side(B.b,964,A?397:1240,81,A?84:82.3),{c,pr,tx,scr,line,hatch}=F;
 const X=(a,b)=>A?a:b,Y=X;
 /* sound */
 const xi=A?[671,755,839,923,1007,1091,1175,1259]:[680,762,846,930,1012,1095,1178,1262],xo=A?[1344,1429,1513,1597]:[1342,1426,1508,1591],y1=X(208,1055),y2=X(309,1155);
 xi.forEach((x,i)=>{[[y1,'a'],[y2,'b']].forEach(([y,l])=>{pr('u-xin',L.xf(),c(x,y));tx(i+1+l,c(x-29,y+36),.15);scr(c(x+34,y+34),.05);scr(c(x-33,y-32),.05)})});
 xo.forEach((x,i)=>{[[y1,1],[y2,2]].forEach(([y,l])=>{pr(l==1?'u-xout1':'u-xout2',L.xm(),c(x,y));tx(l+'abcd'[i],c(x-29,y+36),.15);scr(c(x+34,y+34),.05);scr(c(x-33,y-32),.05)})});
 const q=X(0,846),e=X(0,-5);/* the 860 photo sits 846 dots lower */
 line([624+X(0,7),162+q],[1644+e,162+q],[1644+e,673+q-8],[1590,673+q-8]);line([624+X(0,7),162+q],[624+X(0,7),360+q],[1644+e,360+q]);line([1302,162+q],[1302,360+q]);line([866+X(0,8),362+q],[866+X(0,8),673+q-8],[910,673+q-8]);line([866+X(0,8),431+q],[1644+e,431+q]);line([866+X(0,8),491+q],[1644+e,491+q]);line([1424+X(0,-3),362+q],[1424+X(0,-3),658+q]);
 const pt=(s,x,y,h,o)=>{const p=c(x,y);k.put(B.b,k.box(s.length*h*.56+.12,h*1.3,.006,P('#121415')),p[0],p[1],.01);tx(s,p,h,o)};
 pt('AUDIO IN',930,360+q,.15);pt('AUDIO OUT',1472,360+q,.15);
 const vt=(s,x,y,h,l)=>{const p=c(x,y);k.put(B.b,k.box(h*1.3,l,.006,P('#121415')),p[0],p[1],.01);tx(s,p,h,{r:Math.PI/2})};
 vt('AUDIO IN',624+X(0,7),261+q,.15,1.0);vt('VIDEO IN',866+X(0,8),555+q,.15,.9);vt('VIDEO OUT',1644+e,553+q,.15,1.05);
 vt(X('1','PGM'),1644+e,212+q,.15,.45);vt('- OUT -',1644+e,264+q,.13,.6);vt(X('2','AUX'),1644+e,313+q,.15,.45);
 const vi=A?[919,987,1053,1121,1190,1257,1325,1392]:[924,991,1057,1124,1190,1257,1323,1390],vo=A?[1459,1527,1595]:[1456,1523,1589],r=A?[401,461,520,580,638]:[1246,1305,1363,1421,1478];
 hatch(X(1556,1551),365+q,1642+e,429+q,[[vo[2],r[0],27]]);
 r.forEach((y,j)=>{vi.forEach((x,i)=>{pr(j==0?'u-aesin':j==1?'u-sdiin':'u-anin',L.bnc(),c(x,y));if(j<3)tx(i+1+'',c(x+24,y+17),.15)});
  vo.forEach((x,i)=>{pr(j==0?(i==2?'u-gen':'u-aesout'):j==1?'u-sdiout':'u-anout',L.bnc(),c(x,y));if(j&&j<3)tx(A?i+1+'':['1','2','AUX'][i],c(x+24,y+17),.15);if(!j&&i<2)tx(['1ab','1cd'][i],c(x+30,y+18),.14)});
  tx(['AES','SDI','Y','Pb','Pr'][j],c(vi[0]-37,y+1),.14)});
 vt('GEN',1623+e,r[0],.11,.4);vt('LOCK',1636+e,r[0],.11,.4);
 for(const x of OS?[vi[0]]:[vi[0],vo[0]]){const a=x+33;line([a-9,r[3]-2],[a,r[3]-2],[a,r[3]+16]);line([a,r[4]-16],[a,r[4]],[a-9,r[4]]);tx('Y/C',c(a+2,(r[3]+r[4])/2+2),.14)}
 /* computer and monitors */
 const s2=(x,y,d=43)=>{scr(c(x-d,y),.07);scr(c(x+d,y),.07)};
 if(A){pr('u-phones',L.jk(),c(671,404));tx('PHONES',c(671,376),.15);tx('USB',c(664,433),.13);for(const x of [634,695])for(const y of [457,484])pr('u-usb',L.usb(),c(x,y));
  tx('ETHERNET',c(664,504),.13);{const u=L.rj();u.scale.set(1.05,1,1);pr('u-net',u,c(666,540))}
  tx('(6) DISPLAY',c(662,576),.13);pr('u-disp6',L.d15('#2458a8'),c(665,607));pr('u-esata',L.esata(),c(666,651));s2(666,651,49);tx('eSATA',c(662,670),.13);
  tx('TALLY',c(785,427),.13);pr('u-tally',L.d15(),c(785,456));tx('(4) HDMI',c(792,485),.15);pr('u-hdmi',L.hdmi(),c(792,510));s2(792,510,49);tx('(5) DISPLAY',c(790,528),.13);pr('u-disp5',L.hdmi(),c(792,551));s2(792,551,49);
  tx('MULTIVIEW',c(797,575),.13);pr('u-mv',L.dvi(1),c(797,600));tx('INTERFACE',c(797,627),.13);pr('u-ui',L.dvi(1),c(797,654))}
 else{pr('u-phones',L.jk(),c(679,1248));tx('PHONES',c(677,1215),.15);tx('TALLY',c(789,1268),.13);pr('u-tally',L.d15(),c(790,1296));tx('ETHERNET',c(680,1326),.13);{const u=L.rj();u.scale.set(1.05,1,1);pr('u-net',u,c(679,1366))}
  tx('USB',c(779,1329),.13);for(const x of [749,811])for(const y of [1352,1378])pr('u-usb',L.usb(),c(x,y));tx('HDMI',c(676,1406),.15);pr('u-hdmi',L.hdmi(),c(673,1431));s2(673,1431,49);tx('eSATA',c(673,1457),.13);pr('u-esata',L.esata(),c(673,1482));s2(673,1482,49);
  tx('MULTIVIEW',c(801,1404),.13);pr('u-mv',L.dvi(1),c(804,1433));tx('INTERFACE',c(800,1456),.13);pr('u-ui',L.dvi(1),c(804,1483))}
 /* power */
 const g=new T.Group,py=c(0,X(187,1030))[1],x1=c(X(371,380),0)[0],x2=c(X(510,517),0)[0];for(const x of [x1,x2])(OS?obPSUo:obPSU)(k,L,g,x,py,1.62,X(4.8,4.82),A&&!q0.name?'#1f7a3a':'#111315');B.b.add(g);k.part('u-psu',g,{at:[(x1+x2)/2,py-2.6,.6],n:[0,0,1],zoom:8});
 {const y=c(0,X(631,1470))[1];if(OS){/* TriCaster 850: mains connectors, green button and light (photo on page 24) */const e=(u,v)=>[(u-995)/112,(412-v)/112];k.put(B.b,k.box(3.36,1.2,.02,L.STL),...e(275,711),.004);for(const u of [160,311])pr('u-ac',L.iec(),e(u,711),.02);const g=new T.Group;g.add(k.rbox(.5,.52,.03,.03,P('#1b1d1f'),.01));k.put(g,k.rbox(.38,.4,.07,.03,k.mat('#17917a',{emissive:'#0a5a48',emissiveIntensity:.3}),.02),0,0,.03);pr('u-beep',g,e(415,689),.02);pr('u-psuled',L.led('#1d7a3a'),e(422,746),.02)}
 else{k.put(B.b,k.box(3.4,.95,.02,A&&!q0.name?P('#26282a'):L.STL),(x1+x2)/2,y,.004);for(const x of [X(383,387),510])pr('u-ac',L.iec(),c(x,X(631,1470)),.02);for(const x of [X(318,328),X(438,449),X(562,569)])k.put(B.b,k.cyl(.08,.03,'#050505'),...c(x,X(648,1482)),.02)}}
 for(const [x,y] of [[334,163],[541,163],[282,245],[596,245],[284,607],[596,609],[595,134],[1322,128]])scr(c(x+X(0,8),y+q),.1);
 /* slots along the lower edge and at the top */
 {const h=[];for(const x of [952,1020,1090,1160,1226,1296,1364,1440,1512])h.push([...c(x,672+q),0]);for(const x of [712,797,880,964,1048,1132,1218])h.push([...c(x,159+q),0]);const m=obMany(k,new T.BoxGeometry(.48,.13,.012),h,L.BL);const w=new T.Group;w.add(m);k.put(B.b,w,0,0,.006);k.part('u-slots',w,{at:[...c(1160,672+q),.02],n:[0,0,1],zoom:8})}
 return {door:B.door}}

function tcOld2(k,A,q0={}){
 const OC=q0.pc=='old';
 const L=obLib(k),{T,P,K,Wt,MET,BL,STL}=L,R=new T.Group;R.scale.setScalar(.25);k.scene.add(R);
 const W=16.81,H=3.5,D=20.2,zb=-10.75,zf=zb+D,SH=P('#141618'),DK=P('#0a0b0c');
 {const g=new T.Group;k.put(g,k.box(W,H,D,SH),0,0,zb+D/2);R.add(g);k.part('u-case',g,{at:[3,H/2,1],n:[0,1,.2],zoom:19,el:.8})}
 {const pp=[];for(let r=0;r<4;r++)for(let i=0;i<68;i++)pp.push([-W/2+1.3+i*.21,r*.32,0]);const t=k.put(R,new T.Group,0,H/2+.004,zb+1.6);t.rotation.x=-Math.PI/2;t.add(obMany(k,new T.BoxGeometry(.11,.2,.012),pp,BL));k.part('u-topvent',t,{at:[0,.2,0],n:[0,0,1],zoom:8})}
 /* front, measured in the photo of the TriCaster 460 (Markertek), 58.5 dots per inch */
 const f=k.put(R,new T.Group,0,0,zf),fx=x=>(x-622)/58.5,fy=y=>(257-y)/58.5;
 for(const s of [-1,1]){const g=new T.Group;k.put(g,k.rbox(.74,3.6,1.15,.14,DK,.06),s*fx(1120),0,-.1);const x=new T.Shape;x.moveTo(-.45,-1.5);x.lineTo(.3,-1.5);x.lineTo(.3,1.5);x.lineTo(-.45,1.5);x.closePath();for(const y of [-.9,.9]){const h=new T.Path;h.absarc(.05,y,.13,-Math.PI/2,Math.PI/2,false);h.absarc(-.09,y,.13,Math.PI/2,Math.PI*1.5,false);x.holes.push(h)}const e=k.ext(x,.12,DK,.01);if(s<0)e.rotation.z=Math.PI;k.put(g,e,s*9.17,0,.1);f.add(g);k.part('u-ears',g,{at:[s*9,.2,.4],n:[0,0,1],zoom:7})}
 if(!q0.bar)for(const y of [fy(165),fy(354)]){k.put(f,k.rbox(16.4,.46,.95,.06,DK,.04),0,y+(y<0?-.02:0),0)}
 k.put(f,k.box(16.3,3,.04,P('#08090a')),0,0,0);
 const pan=(x0,x1,txt)=>{const w=fx(x1)-fx(x0);const g=new T.Group;g.add(k.box(w,2.78,.5,P('#17191b')));k.put(g,k.screen(w-.05,2.7,420,(c,a,b)=>{c.fillStyle='#1a1c1f';c.fillRect(0,0,a,b);if(txt=='logo')L.logo(c,a*.14,b*.79,a*.145);else{c.fillStyle='#e8eaea';c.font=`600 ${a*.14}px Barlow,Arial`;c.textAlign='right';c.fillText(txt,a*.84,b*.86)}}),0,0,.255);k.put(f,g,(fx(x0)+fx(x1))/2,fy(263),.28);k.part(txt=='logo'?'u-door':'u-model',g,{at:[0,0,.3],n:[0,0,1],zoom:8})};
 if(!q0.bar){pan(148,275,'logo');pan(990,1097,q0.sub||(A?'TCXD460':'TCXD410'))}
 const door=(s)=>{const w=s<0?fx(587)-fx(275):fx(990)-fx(657),g=new T.Group,m=v=>s<0?v:-v;
  k.put(g,k.rbox(w-.03,2.78,.42,.12,P('#191b1d'),.05),w/2,0,0);k.put(g,k.screen(w-.2,2.6,1100,(c,a,b)=>{const X=x=>(s<0?(x-275)/312:(x-657)/333)*a,Y=y=>(y-180)/165*b;c.fillStyle='#1a1c1f';c.fillRect(0,0,a,b);const hx=L.mesh(c,a,b,b*.028);
   for(const [y0,y1] of [[202,238],[279,314]])for(let i=0;i<7;i++){const x=s<0?312+i*31.5:935-i*31.5-22,t=s<0?1:-1,w2=6.5+i*.9,mid=(s<0?x+11:x+11),sl=(y0<250?1:-1)*t*(7-i)*1.2;c.fillStyle='#050607';const p=[[mid-w2,y0],[mid+w2,y0],[mid+w2+sl,y1],[mid-w2+sl,y1]];c.beginPath();p.forEach(([u,v])=>c.lineTo(X(u),Y(v)));c.fill();c.fillStyle=hx;c.beginPath();p.forEach(([u,v])=>c.lineTo(X(u),Y(v)));c.fill()}
   c.fillStyle='#060708';const u=s<0?[540,566]:[678,704];c.beginPath();if(s<0){c.moveTo(X(528),Y(202));c.quadraticCurveTo(X(556),Y(258),X(528),Y(316));c.lineTo(X(556),Y(316));c.quadraticCurveTo(X(582),Y(258),X(556),Y(202))}else{c.moveTo(X(716),Y(202));c.quadraticCurveTo(X(688),Y(258),X(716),Y(316));c.lineTo(X(688),Y(316));c.quadraticCurveTo(X(662),Y(258),X(688),Y(202))}c.fill();
   if(s<0){c.fillStyle='#f2f4f4';c.font=`${q0.ital?'italic ':''}600 ${b*.235}px Barlow,Arial`;c.textAlign='right';c.textBaseline='middle';c.fillText('TriCaster',X(527),Y(259))}}),w/2,0,.425);return g};
 if(!q0.bar){const g=door(-1);k.put(f,g,fx(275),fy(263),.16);k.part('u-door',g,{at:[1.8,.6,.45],n:[0,0,1],zoom:9})}
 const rd=k.put(f,new T.Group,q0.bar?8.1:fx(990),q0.bar?0:fy(263),q0.bar?.3:.16);
 if(q0.bar){/* one plate with a light strip: 3Play 440, measured in NewTek's photo (Markertek) */
  const w=16.24,h=3.46,g=new T.Group;k.put(g,k.rbox(w,h,.3,.08,P('#0d0e11'),.04),0,0,0);k.put(g,k.screen(w-.1,h-.1,2200,(c,a,b)=>{c.fillStyle='#0b0c0f';c.fillRect(0,0,a,b);const y=b*.54,q=b*.16,x=a*.042,l=a*.912;c.save();c.shadowColor='rgba(30,70,255,.95)';c.shadowBlur=b*.16;c.fillStyle='#4a8dff';c.beginPath();c.arc(x+q/2,y+q/2,q/2,Math.PI/2,Math.PI*1.5);c.arc(x+l-q/2,y+q/2,q/2,-Math.PI/2,Math.PI/2);c.fill();c.restore();
   c.fillStyle='#d8dcde';c.textBaseline='alphabetic';c.textAlign='left';c.font=`500 ${b*.265}px Barlow,Arial`;c.fillText('3Play',x,b*.385);const e=x+c.measureText('3Play').width;c.textAlign='right';c.font=`600 ${b*.05}px Barlow,Arial`;c.fillText(q0.sub,e-a*.004,b*.49);L.logo(c,a*.86,b*.845,b*.1,'#f4f6f6')}),0,0,.305);g.position.x=-w/2;rd.add(g);k.part('u-door',g,{at:[-3,1.2,.32],n:[0,0,1],zoom:13,open:0});
  const s=new T.Group,m=k.mat('#eaf3ff',{emissive:'#7fb2ff',emissiveIntensity:.75}),bw=w*.912-.55;k.put(s,k.box(bw,.55,.015,m),0,0,0);for(const e of [-1,1])k.put(s,k.cyl(.275,.015,m),e*bw/2,0,0);k.put(g,s,w*(.042+.456-.5),h*(.5-.62),.31);k.part('u-bar',s,{at:[2,0,.02],n:[0,0,1],zoom:12,open:0});
  const t=new T.Group;t.add(k.rbox(3.4,.62,.02,.08,P('#3a3423'),0));k.put(t,k.text('No photo of this part',{h:.24,color:'#f0d890'}),0,0,.03);k.put(f,t,-4,0,.03)}
 else{const g=door(1);g.position.x=-(fx(990)-fx(657));rd.add(g);k.part('u-door',g,{at:[1.8,.6,.45],n:[0,0,1],zoom:9,...(OC?{}:{open:0})})}
 /* block with the lock and light signs, and what is behind the right door (quick start guide p. 8) */
 if(!q0.bar){const g=new T.Group;g.add(k.rbox(1.12,2.6,.55,.04,P('#0b0c0d'),.02));k.put(g,k.screen(1.02,2.5,320,(c,a,b)=>{c.fillStyle='#0a0b0d';c.fillRect(0,0,a,b);c.strokeStyle=c.fillStyle='#e8eaea';c.lineWidth=5;c.textAlign='center';
   const L1=a*.27,R1=a*.6,y1=b*.08,y2=b*.2,y3=b*.32;c.beginPath();c.arc(L1,y1-4,15,Math.PI*.8,Math.PI*2.2);c.lineTo(L1+7,y1+20);c.lineTo(L1-7,y1+20);c.closePath();c.stroke();for(const [x,y] of [[-28,-4],[28,-4],[-20,-26],[20,-26],[0,-32]])c.fillRect(L1+x-3,y1+y-3,6,6);
   c.beginPath();c.arc(R1,y1,20,0,7);c.stroke();c.beginPath();c.moveTo(R1,y1-10);c.lineTo(R1+10,y1+8);c.lineTo(R1-10,y1+8);c.closePath();c.stroke();
   for(let i=0;i<3;i++){c.beginPath();c.ellipse(L1,y2-14+i*13,17,7,0,0,i?Math.PI:7);c.stroke()}for(let i=0;i<6;i++){c.save();c.translate(R1,y2);c.rotate(i*Math.PI/3);c.beginPath();c.ellipse(0,-13,6,10,.4,0,7);c.stroke();c.restore()}
   c.font='600 34px Barlow,Arial';c.fillText('S1',L1,y3+10);c.fillText('S2',R1,y3+10);c.fillStyle='#15181a';c.beginPath();c.arc(a*.82,y1,15,0,7);c.fill()}),0,0,.555);const l=L.lock();l.children[2].rotation.z=.1;k.put(g,l,0,-.05,.56);k.put(g,k.box(.95,.55,.01,P('#050607')),0,-.9,.556);k.put(f,g,0,fy(258),.1);k.part('u-lock',g,{at:[0,0,.8],n:[0,0,1],zoom:5})}
 if(!OC){const g=k.put(f,new T.Group,.57,.02,.05),id=(n,q,p,z=5)=>k.part(n,q,{at:p,n:[0,0,1],zoom:z,open:1});g.add(k.put(new T.Group,k.box(7.2,2.7,.02,P('#0f1112')),3.6,0,-.02).parent);
  {const pp=[];for(let r=0;r<5;r++)for(let i=0;i<2;i++)pp.push([.24+i*.42,1.0-r*.3,.0]);const q=new T.Group;q.add(obMany(k,new T.BoxGeometry(.3,.17,.02),pp,BL));g.add(q);id('u-frontvent',q,[.4,.6,.02])}
  {const q=new T.Group;q.add(k.box(.5,.52,.05,MET));for(const x of [-.13,.13]){const u=k.box(.16,.44,.03,K);k.put(q,u,x,0,.03);k.put(q,k.box(.05,.38,.03,P('#1c1e20')),x+.03,0,.05)}k.put(g,q,.52,-.71,.02);id('u-fusb',q,[0,0,.1])}
  for(const y of [-.4,-1.06])k.put(g,k.screw(.08),.62,y,.02);
  {const q=new T.Group;q.add(k.rbox(.56,.56,.04,.03,'#d9d9d4',.01));k.put(q,k.screen(.46,.27,160,(c,a,b)=>{c.fillStyle='#e2502c';c.fillRect(0,0,a,b);c.fillStyle='#fff';c.font='600 34px Barlow,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('RESET',a/2,b/2+3)}),0,0,.06);k.put(g,q,1.3,-.72,.02);id('u-reset',q,[0,0,.1])}
  {const q=new T.Group;q.add(k.rbox(.68,.52,.06,.04,P('#17191b'),.01));const r=k.rbox(.52,.38,.08,.03,P('#1f2224'),.02);r.rotation.y=.12;k.put(q,r,0,0,.05);k.put(q,k.cyl(.04,.01,'#c9d2d6'),.12,0,.12);k.put(g,q,2.18,-.72,.02);id('u-power',q,[0,0,.2])}
  {const q=new T.Group,w=5.9;q.add(k.box(w,1.6,.2,P('#111314')));const pp=[];for(let r=0;r<4;r++)for(let i=0;i<8;i++)pp.push([-w/2+.46+i*.72,.5-r*.29,.101]);q.add(obMany(k,new T.BoxGeometry(.5,.12,.012),pp,BL));k.put(g,q,1.05+w/2,.5,.1);id('u-cage',q,[0,.2,.12],7)}
  {const w=4.2,q=new T.Group;q.add(k.box(w,.72,.1,P('#141617')));const pp=[];for(let r=0;r<2;r++)for(let i=0;i<5;i++)pp.push([-w/2+.42+i*.74,.15-r*.29,.051]);q.add(obMany(k,new T.BoxGeometry(.48,.12,.012),pp,BL));k.put(g,q,2.8+w/2,-.72,.05)}
  {const q=new T.Group;q.add(k.screen(4.1,.32,900,(c,a,b)=>{c.fillStyle='#c4c6c4';c.fillRect(0,0,a,b);c.fillStyle='#17191a';c.font='700 26px Barlow,Arial';c.textBaseline='middle';c.fillText('NewTek',14,20);c.font='600 34px Barlow,Arial';c.fillText(q0.stick||'TriCaster',40,50);c.fillRect(250,6,2,b-12);c.font='700 18px Barlow,Arial';c.fillText('REGISTRATION CODE:',262,50)}));q.rotation.x=-.9;k.put(g,q,2.4,-1.18,.26);id('u-label',q,[0,0,.1])}}
 /* back */
 const b=k.put(R,new T.Group,0,0,zb);b.rotation.y=Math.PI;const dy=A?0:556,dx=A?0:-4,F=L.side(b,842+dx,295+dy,90.5,88.6),{pr,tx,scr}=F,c=(x,y)=>F.c(x+dx,y+dy),ln=(...a)=>F.line(...a.map(([x,y])=>[x+dx,y+dy]));
 {const p=c(190,203);k.put(b,k.rbox(2.35,1.0,.05,.06,P('#0f1113'),.01),p[0],p[1],0);pr('u-ac',L.iec(),c(190,197),.04);scr(c(118,197),.11,.05);scr(c(262,197),.11,.05)}
 {const pp=[],q=new T.Group;for(const [y,x0] of [[189,330],[236,325]])for(let i=0;i<7;i++){const s=k.box(.13,.36,.012,BL);s.rotation.z=-.45;k.put(q,s,...c(x0+i*19.5,y),0)}k.put(b,q,0,0,.006);k.part('u-slots',q,{at:[...c(385,212),.02],n:[0,0,1],zoom:5})}
 if(A){F.hatch(503,173,641,243,[[534,215,24],[606,215,24]]);for(const [x,t,i] of [[534,'IN','u-gen'],[606,'THRU','u-genthru']]){k.put(b,k.box(.36,.13,.004,P('#0b0c0d')),...c(x,181),.018);tx(t,c(x,181),.11,{z:.025});pr(i,L.bnc(),c(x,215),.012)}}
 /* panel of the computer inside */
 F.rec(112+dx,266+dy,662+dx,415+dy,k.mat('#64686c',{metalness:.55,roughness:.42}),.004,.02);

 if(OC){/* TriCaster 455 and 450: photo in the manual (855/455 page 23), 2000 dots wide */
  const o=(x,y)=>c(x*.7646+72.7,(y-938)*.757+215),PNK=k.mat('#b0368a'),ps=(id,g,x,y,z=.016)=>pr(id,g,o(x,y),z);
  {const g=L.ps2();const h=k.mesh(new T.CircleGeometry(.2,30,Math.PI/2,Math.PI),'#3f8f63');k.put(g,h,0,0,.032);ps('u-ps2',g,101,1078)}
  ps('u-net',L.rj(),192,1080);for(const [x,y] of [[100,1133],[100,1172],[192,1133],[192,1172],[648,1133],[648,1172]])ps('u-usb2',L.usb('#101112'),x,y);
  {const g=new T.Group,d=[[-.86,.2],[.86,.2],[.79,-.2],[-.79,-.2]].reverse();g.add(k.plate(d,.12,MET,.02));k.put(g,k.plate(d.map(([x,y])=>[x*.93,y*.78]),.012,PNK,0),0,0,.12);for(let i=0;i<25;i++)k.put(g,k.cyl(.022,.01,'#000000',{seg:8}),i<13?-.66+i*.11:-.605+(i-13)*.11,i<13?.06:-.06,.133);for(const x of [-1,1])k.put(g,k.cyl(.09,.14,MET,{seg:6}),x*1.0,0,0);ps('u-par',g,405,1077)}
  const cap=(w,m)=>{const g=new T.Group,d=[[-w/2,.2],[w/2,.2],[w/2-.07,-.2],[-w/2+.07,-.2]].reverse();g.add(k.plate(d,.12,MET,.02));k.put(g,k.plate(d.map(([x,y])=>[x*.9,y*.82]),.05,k.mat(m),.02),0,0,.12);for(const x of [-1,1])k.put(g,k.cyl(.09,.14,MET,{seg:6}),x*(w/2+.15),0,0);return g};
  ps('u-capped',cap(.78,'#8fa9bb'),318,1163);ps('u-capped',cap(1.1,'#b4bcbf'),515,1168);
  [['#3f86c0',1058],['#4e9a5a',1108],['#b5487c',1160]].forEach(([m,y])=>ps('u-mbaudio',L.mj(m),724,y));
 }else{
 for(const y of [315,344])pr('u-usb2',L.usb('#101112'),c(160,y),.016);pr('u-ps2',L.ps2(),c(158,383),.016);
 if(A){pr('u-dvga',L.d15('#d2d4d2'),c(270,335),.016);{const g=L.dvi(0,.62);pr('u-ddvi',g,c(262,391),.016)}pr('u-dhdmi',L.hdmi(),c(372,395),.016)}
 else{const g=new T.Group;k.put(g,k.rbox(2.35,1.0,.22,.03,P('#141618'),.02),0,0,0);for(const [x,y] of [[-.98,.37],[.98,.37],[-.98,-.37],[.98,-.37]])k.put(g,k.screw(.08),x,y,.22);k.put(g,k.box(.07,.3,.01,BL),-.02,0,.222);k.put(b,g,...c(305,363),.016);k.part('u-cover',g,{at:[0,.2,.24],n:[0,0,1],zoom:4})}
 if(q0.play){pr('u-usb2',L.usb('#101112'),c(454,322),.016);pr('u-usb2',L.usb('#101112'),c(454,349),.016);pr('u-esata',L.usb('#b3202a'),c(454,385),.016);for(const y of [359,388])pr('u-usb3',L.usb('#2b62c4'),c(531,y),.016)}else for(const [x,y] of [[454,362],[454,389],[531,362],[531,389]])pr('u-usb3',L.usb('#2b62c4'),c(x,y),.016);pr('u-net',L.rj(),c(531,322),.016);
 for(const [x,y,m] of [[599,307,'#d9864a'],[641,307,'#5a8fd0'],[599,345,'#17191a'],[641,345,'#66b04a'],[639,383,'#e07aa8']])pr('u-mbaudio',L.mj(m),c(x,y),.016);pr('u-spdif',L.spdif(),c(597,386),.016);
 }
 /* graphics card */
 F.rec(684+dx,172+dy,741+dx,392+dy,k.mat('#7d7a70',{metalness:.5,roughness:.45}),.004,.03);{const h=L.hdmi();h.rotation.z=-Math.PI/2;pr('u-mv',h,c(700,201),.02);const d=L.dvi(0,0);d.rotation.z=-Math.PI/2;pr('u-ui',d,c(704,306),.02);for(const y of [249,363])k.put(b,k.cyl(.09,.12,MET,{seg:6}),...c(703,y),.02)}
 /* video */
 const V=[793,866,939,1013],O=[1087,1160],yy=A?[215,278,343,408]:[215];
 yy.forEach((y,j)=>{V.forEach((x,i)=>{pr(j?'u-anin':'u-sdiin',L.bnc(),c(x,y));if(j<2)tx(i+1+'',c(x+27,y+14),.14)});O.forEach((x,i)=>{pr(j?'u-anout':'u-sdiout',L.bnc(),c(x,y));if(j<2)tx(i+1+'',c(x+26,y+14),.14)})});
 for(const x of [793,1085]){tx('SDI',c(x,184),.13);if(A){tx('Y',c(x,246+1),.12,{z:.03});tx('Pb',c(x+2,309),.12);tx('Pr',c(x+2,372),.12);const a=x+38;ln([a-10,343],[a,343],[a,362]);ln([a,389],[a,408],[a-10,408]);tx('Y/C',c(a,376),.13)}}
 ln([1196,158],[1585,158],[1585,434],[758,434],[758,178],[1196,178]);ln([1196,158],[1196,434]);ln([1048,178],[1048,A?434:247]);ln([758,247],[1196,247]);ln([1399,158],[1399,434]);ln([1196,223],[1585,223]);ln([1196,323],[1399,323]);ln([1399,350],[1585,350]);
 const pt=(s,x,y,h,r)=>{const p=c(x,y),w=s.length*h*.56+.12;k.put(b,r?k.box(h*1.3,w,.006,SH):k.box(w,h*1.3,.006,SH),p[0],p[1],.012);tx(s,p,h,r?{r:Math.PI/2,z:.024}:{z:.024})};
 pt('VIDEO IN',905,178,.14);pt('VIDEO OUT',1252,158,.14);
 k.put(b,k.cyl(.2,.12,MET),...c(1163,159),.01);k.put(b,k.screw(.12),...c(1163,159),.13);
 pr('u-hdmi',L.hdmi(),c(1301,196));tx('HDMI',c(1301,216),.13);
 for(const [x,l] of [[1250,'a'],[1350,'b']]){pr('u-xin',L.xf(),c(x,269));pr('u-xout',L.xm(),c(x,380));tx('1'+l,c(x-41,304),.14);tx('1'+l,c(x-41,412),.14);scr(c(x+37,303),.06);scr(c(x+37,413),.06);scr(c(x-33,342),.06)}
 pr('u-tally',L.d15(),c(1501,186));tx('TALLY',c(1499,213),.12);
 if(A){for(const [x,n] of [[1443,2],[1502,3],[1558,4]])for(const [y,l] of [[256,'a'],[313,'b']]){pr('u-jin',L.jk(),c(x,y));tx(n+l,c(x-26,y+28),.13)}pt('AUDIO IN',1585,283,.12,1);pt('AUDIO OUT',1585,386,.12,1)}
 else{for(const [y,l] of [[256,'a'],[315,'b']]){pr('u-jin',L.jk(),c(1443,y));tx('2'+l,c(1417,y+28),.13)}tx('AUDIO IN',c(1503,238),.13);tx('AUDIO OUT',c(1503,363),.13)}
 pr('u-jout',L.jk(),c(1443,394));pr('u-jout',L.jk(),c(1500,394));pr('u-phones',L.jk(),c(1556,394));tx('2a',c(1417,423),.13);tx('2b',c(1474,423),.13);tx('PHONES',c(1553,427),.11);
 return {door:{set(v){if(q0.bar){rd.rotation.y=v*1.75;rd.position.z=.3+v*.3;return}rd.rotation.y=v*2.0;rd.position.z=.16+v*.35}}}}
