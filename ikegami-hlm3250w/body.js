/* HLM-3250W in millimetres, from the outside drawing (PDF page 57), the front strip (page 11) and the rear (pages 14 and 15). Colors follow the maker's product photos. */
window.HLM_BODY=k=>{const t=HLM_KIT(k,{W:776,H:498,q:1/50}),O=HLM_OLD(t),{M,F,R,box,phil,part,put,G,q,X,Y,cy,rb,bx}=t,S0=462,D=110,C=388;
 t.frame(0,0,776,S0,[21,18,755,448],-8,0);t.frame(0,0,776,498,[21,18,755,448],-49.4,-6);box(F,1,775,1,497,-50,-49.4,M.BK2);box(F,0,776,0,498,-67.6,-50,M.BLK,1);
 t.screen([21,18,755,448],[37.7,35.2,738.3,430.8],10);t.tx(F,'Ikegami',38,9.5,8,.08);t.tally('tally',C,7,49,6.4);t.tx(F,'HLM-3250W',753,457,3.2,.08);
 HLM_STRIP_24(t,O,265,S0,-6);{const S=t.strip(-6);S.jack('phones',526,482,5.2);t.phoneSign(F,-5.95,526,473);S.usb('usb',552,472,{flat:1,w:7.6,h:16});t.usbSign(F,-5.95,552,479.6,.9)}
 {const l=t.grid(13.5,92,S0+7.5,S0+30.5,4,3.02,(x,y)=>x<74.5+(y-S0-8)*.68),g=G(),a=t.holes([...l,...l.map(([x,y])=>[776-x,y])],1.15);a.position.z=.04*q;g.add(a);g.position.z=-6*q;F.add(g);part('speaker',g,520,{at:[X(38),Y(S0+18),0]})}
 {const s=t.path(new t.T.Shape,[[112,97],[116,93],[661,93],[665,97],[665,487],[661,491],[116,491],[112,487]]),o=k.ext(s,1.2*q,M.CH,.004);o.position.z=67.6*q;R.add(o)}
 box(R,124.5,653.5,105,479.7,68,D,M.CH,1);
 for(const y of [23.8,174.3,324.5,474.4])for(const x of [24,754])t.r(phil(4.4,M.SCB,2.2),x,y,67.6);for(const x of [164,314,464,614])t.r(phil(4.4,M.SCB,2.2),x,23.8,67.6);for(const x of [164,614])t.r(phil(3.6,M.SCB,2.2),x,484,68.8);
 for(const x of [46,146,632,732])t.r(cy(3,.1,M.HOLE),x,49.4,67.6);
 {const l=[];for(const [a,b] of [[48,146],[192,290],[343,439],[493,589],[634,731]])l.push(...t.grid(a+1.6,b-1.6,19.8,42,6,3.15));t.hrow(R,l,1.55,67.65)}
 t.fan('fan',229.5,150.6,D,[62,62],{s:25});
 t.acin(246.5,371.5,D,[0,-23],[24,29,22],-Math.PI/2);t.r(phil(2.6,M.SC,1),224,362.5,D);t.mark(219,357.5,D+.05,1,-.8);O.mainsw(288.5,378.5,D);t.r(phil(2.6,M.SC,1),305.5,378.8,D);t.mark(313,378.8,D+.05,-1);
 for(const [x,s] of [[150,1],[225,-1]]){t.ln(R,D+.05,x,287.5,x+5*s,287.5,.8);t.ln(R,D+.05,x,287.5,x,293.5,.8)}
 for(const x of [219,559])for(const y of [438,464.8])t.r(cy(2.2,.1,M.HOLE),x,y,D);
 /* VESA adapter */
 {const g=G(),m='#17191c';g.add(rb(222,171.5,1.6,5,m,.006));g.add(rb(222.6,139,13,1.2,m,.01));for(const x of [-102.5,.5,102.5])for(const y of [-80.8,80.8])put(g,phil(4.4,M.SCB,2),x,y,1.6);t.r(g,388.5,249.3,D);const h=t.thread([[289,198.8],[339,198.8],[439,198.8],[489,198.8],[289,298.8],[339,298.8],[439,298.8],[489,298.8]],D+13.02,1.9,null);h.updateMatrix();part('vesa',g,480,{at:[-49.5*q,50.5*q,13*q]})}
 /* cover of the option slot */
 {const g=G();g.add(rb(127,106,1.5,3,'#15171a',.006));for(const x of [-58.5,59.5])for(const y of [-48.2,47.8])put(g,phil(2.8,M.SC,1),x,y,1.5);t.r(g,571.5,216.5,D);part('option',g,330,{at:[0,0,1.6*q]})}t.r(phil(2.8,M.SC,1),505,203,D);
 O.field(543.5,270,D);for(const [x,a,b] of [[189,340,415.5],[640,170,247],[640,340,415.5]])t.bar(x,a,b,D-1,125);
 for(const [s,g] of [['front',-1],['rear',1]]){const f=k.face(null,s,g*388*q,0,0),z=d=>g*d*q,c=k.face(null,s,g*264.5*q,0,0),pl=(o,d,y,z0=0)=>k.put(f,o,z(d),Y(y),z0*q),pc=(o,d,y,z0=0)=>k.put(c,o,z(d),Y(y),z0*q);
  for(const y of [44.8,186,326.5,466.5])pl(cy(1.4,.1,M.HOLE),57,y);for(const y of [207.5,406.5])pc(phil(4,M.SCB,1.6),80,y);for(const y of [237.5,436.5]){const o=G();o.add(t.ring(4,2,.2,'#2b2e31'));o.add(cy(2,.1,M.HOLE));pc(o,80,y);if(y<300)part('side',o,420)}
  for(const [a,b,d0,e] of [[118,188,74,103],[250,320,78,98.5],[354,402,78,98.5],[445,468,74,103]])for(let j=0,y=a;y<=b;y+=3.05,j++)for(let d=d0+(j%2?1.8:0);d<e;d+=3.6)pc(cy(1.3,.05,M.HOLE,{seg:8}),d,y,.02)}
 {const c=k.face(null,'top',0,Y(105),0);for(const s of [-115.5,115.5])k.put(c,phil(4,M.SCB,1.6),s*q,80*q)}
 /* fixed stand: feet, raised middle, sloped plate with a grip, plate on the case. Depth d counts from the front of the monitor to the rear */
 {const g=G(),b=G(),SH=k.mat('#0a0b0c',{roughness:.7,metalness:.1}),pl=(pts,y0,h,holes=[])=>{const s=k.shape(pts.map(([x,d])=>[(x-C)*q,d*q]));for(const p of holes){const c=new t.T.Path;p.forEach(([x,d],i)=>c[i?'lineTo':'moveTo']((x-C)*q,d*q));c.closePath();s.holes.push(c)}const f=k.face(null,'top',0,Y(y0+h),0);f.add(k.ext(s,h*q,SH,.004));g.add(f)},mir=p=>[...p,...p.map(([x,d])=>[776-x,d]).reverse()],slot=(a,b,c=0)=>[[a+6,25],[b-6,25],[b,31],[b,73],[b-6,79],[a+6,79],[a,73],[a,31]],bk=(x0,x1,y0,y1,d0,d1)=>{const o=bx(x1-x0,y1-y0,d1-d0,SH);o.position.set(((x0+x1)/2-C)*q,Y((y0+y1)/2),-(d0+d1)/2*q);g.add(o)},hole=(x,d)=>Array.from({length:14},(_,i)=>[x+3*Math.cos(i/7*Math.PI),d+3*Math.sin(i/7*Math.PI)]);
  pl(mir([[158,6],[158,-50],[164,-57],[212,-57],[220,-52],[238,-24],[247,-20]]),514,2,[hole(188,-37),hole(588,-37)]);pl(mir([[158,116],[158,220],[165,227],[205,227],[214,222],[236,186],[246,179]]),514,2,[hole(188,203),hole(588,203)]);
  pl([[158,6],[618,6],[618,117],[158,117]],499,2,[slot(183,275),slot(307,469),slot(501,593)]);bk(158,618,499,516,6,8);bk(158,618,499,516,115,117);
  for(const s of [-1,1]){const f=k.face(null,s<0?'front':'rear',s*230*q,0,0),z=d=>s*d*q,h=t.T,sh=k.shape([[117,500],[171,500],[171,516],[117,516]].map(([d,y])=>[z(d),Y(y)])),c=new h.Path;[[121,508],[124,505.5],[162,505.5],[165,508],[162,510.8],[124,510.8]].forEach(([d,y],i)=>c[i?'lineTo':'moveTo'](z(d),Y(y)));c.closePath();sh.holes.push(c);const o=k.ext(sh,1.6*q,SH,.002);o.position.z=-1.6*q;f.add(o);g.add(f)}
  for(const [x,d] of [[168,-45],[608,-45],[388,-10],[168,217],[608,217],[388,163]]){const f=k.face(null,'top',0,Y(516.8),0);if(d==163)continue;k.put(f,cy(8,.8,'#1b1c1d'),(x-C)*q,d*q);g.add(f)}
  {const a=[115,474.5],e=[178,515],L=Math.hypot(e[0]-a[0],e[1]-a[1]),s=k.shape([[-139,L/2],[139,L/2],[139,-L/2],[-139,-L/2]].map(p=>p.map(v=>v*q))),c=new t.T.Path,o=G();[[-79,2],[-73,8],[73,8],[79,2],[79,-10],[73,-16],[-73,-16],[-79,-10]].forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x*q,y*q));c.closePath();s.holes.push(c);const m=k.ext(s,2*q,SH,.004);m.position.z=-q;o.add(m);o.position.set(0,Y((a[1]+e[1])/2),-(a[0]+e[0])/2*q);o.rotation.x=Math.atan2(e[0]-a[0],e[1]-a[1]);g.add(o)}
  b.add(rb(278,46,3.6,4,SH,.004));t.r(b,389,452.5,D);for(const [x,y] of [[278.5,439],[498.5,439],[263.5,451.8],[514,451.8],[278.5,465.5],[498.5,465.5]])t.r(phil(5,M.SC,2.6),x,y,D+3.6);
  k.scene.add(g);part('stand',g,1100,{n:[-.35,.5,1],at:[(185-C)*q,Y(515),45*q]});part('stand',b,1100)}};
