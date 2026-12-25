/* Joystick panels for Ross SmartShell, in millimetres, scaled by SS_S. Panels lie flat: x to the right, y away from you, z up.
   CX-3R: places from the coloured drawing (SmartShell User Guide p. 90), rear and heights from the CX hardware guide p. 22, underside from the control room sheet p. 10.
   Scale: the desk cutout of 444.5 x 133 mm (17.5 x 5.25 in). Legacy panel (p. 87) and local control box (p. 144): the joystick base is drawn as large as on the CX-3R. */
const SS_S=.0345;
function SS_BUILD(k,id){
 const T=k.T,PI=Math.PI,root=new T.Group,g=new T.Group;root.rotation.x=-PI/2;root.scale.setScalar(id=='box'?SS_S*2:SS_S);k.scene.add(root);root.add(g);
 const M={blk:k.mat('#121314',{roughness:.75}),face:k.mat('#0d0e0f',{roughness:.6}),bez:k.mat('#54554f',{metalness:.45,roughness:.45}),body:k.mat('#2b2c2d',{metalness:.35,roughness:.6}),rub:k.mat('#191a1b',{roughness:.85}),grip:k.mat('#232425',{roughness:.55}),lit:k.mat('#d9dad2',{roughness:.5}),met:k.mat('#c3c8ca',{metalness:.8,roughness:.3}),gold:k.mat('#d9b45a',{metalness:.8,roughness:.3}),hole:k.mat('#050607'),cap:k.mat('#26282b',{roughness:.35}),wht:k.mat('#e9ebea'),grey:k.mat('#c9ccc9',{metalness:.2,roughness:.6}),blk2:k.mat('#1b1c1e',{roughness:.5})};
 const put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x,y,z),G=(p,x=0,y=0,z=0)=>put(p,new T.Group,x,y,z);
 const lathe=(pts,m,n=48)=>{const q=new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n),m);q.geometry.rotateX(PI/2);q.castShadow=q.receiveShadow=true;return q};
 /* one see-through sheet for all printing, drawn in mm from the middle */
 const ink=(w,h,draw,ppm=8)=>{const c=document.createElement('canvas');c.width=Math.round(w*ppm);c.height=Math.round(h*ppm);const q=c.getContext('2d');q.scale(ppm,ppm);q.translate(w/2,h/2);q.textBaseline='middle';
  const t=(s,x,y,z,col='#eef0f0',o={})=>{q.save();q.translate(x,-y);if(o.r)q.rotate(o.r);if(o.sk)q.transform(1,0,-.2,1,0,0);q.scale(z/29,z/29);q.font=(o.w||600)+' 40px "Barlow Semi Condensed",Barlow,Arial,sans-serif';q.textAlign=o.al||'center';q.fillStyle=col;if(o.st){q.strokeStyle=col;q.lineWidth=2;q.strokeText(s,0,0)}else q.fillText(s,0,0);q.restore()};
  draw(q,t);const x=new T.CanvasTexture(c);x.encoding=T.sRGBEncoding;x.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:x,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;return m};
 const arrow=(q,x0,y0,x1,y1,s,c)=>{const a=Math.atan2(y1-y0,x1-x0);q.strokeStyle=q.fillStyle=c;q.lineWidth=.35*s;q.beginPath();q.moveTo(x0,-y0);q.lineTo(x1,-y1);q.stroke();for(const [x,y,b] of [[x0,y0,a+PI],[x1,y1,a]]){q.beginPath();q.moveTo(x,-y);for(const d of [-.33,.33])q.lineTo(x-Math.cos(b+d)*2.6*s,-(y-Math.sin(b+d)*2.6*s));q.fill()}};
 const bow=(q,x,y,w,s,c)=>{const r=w*1.3,a=Math.asin(w/2/r),Y=y-Math.cos(a)*r;q.strokeStyle=q.fillStyle=c;q.lineWidth=.35*s;q.beginPath();q.arc(x,-Y,r,-PI/2-a*.9,-PI/2+a*.9);q.stroke();for(const d of [-1,1]){const X=x+d*w/2,b=-d*a;q.beginPath();q.moveTo(X,-y);for(const e of [-.33,.33]){const n=b+e+(d<0?PI:0);q.lineTo(X-Math.cos(n)*2.6*s,-(y-Math.sin(n)*2.6*s))}q.fill()}};
 const ross=(q,t,x,y,h,c,st)=>{t('ROSS',x,y,h,c,{w:900,sk:1,st});q.strokeStyle=c;q.lineWidth=h*.1;q.beginPath();q.moveTo(x-h*1.75,-(y-h*.86));q.quadraticCurveTo(x-h*.2,-(y-h*.6),x+h*1.3,-(y-h*.66));q.stroke()};
 /* joystick: base, three rubber folds, stem and grip. Heights read from the rear view of the CX-3R */
 const stick=(p,i,x,y,z,o={})=>{const s=G(p,x,y,z),bs=G(s);put(bs,k.rbox(49,49,7.2,5,o.base||M.blk2,.5));for(const a of [-1,1])for(const b of [-1,1]){put(bs,k.cyl(2.5,.5,M.met,{seg:20}),a*18.8,b*18.8,7.4);for(const r of [0,PI/2]){const h=k.box(2.8,.6,.1,M.hole);h.rotation.z=r;put(bs,h,a*18.8,b*18.8,7.9)}}
  bs.add(lathe([[22,7.2],[25,11],[25,12.4],[18.5,14.2],[17,14.6],[20.8,17.4],[20.8,18.8],[15,20.4],[14,20.8],[17.4,23.4],[17.4,24.6],[9,27.6],[0,27.6]],M.rub));
  const gr=G(s);gr.add(lathe([[0,27],[3.6,27],[3.6,32],[7.1,32],[9.2,39.2],[15.4,39.2],[17.6,53.6],[17,70.8],[16.3,71.8],[16.3,79],[15,80.6],[12.4,81],[11.2,82.4],[7.2,82.9],[0,82.9]],M.grip,56));
  for(const q of [[17.72,53.6],[16.9,71]])put(gr,k.ring(q[0],q[0]-1,.35,M.blk),0,0,q[1]);
  k.part(i,s,{zoom:id=='box'?9:8,at:[0,0,60],el:.35,press:.001});return s};
 const cap=(txt,w,h,o={})=>{const b=new T.Group;b.add(k.rbox(w+2.6,h+2.6,.5,3.4,M.hole,.1));put(b,k.rbox(w,h,o.d||3.6,2.6,M.cap,.6));
  const s=k.screen(w-3.2,h-3.2,160,(q,W,H)=>{q.fillStyle='#0f1114';q.fillRect(0,0,W,H);if(!txt&&!o.edge)return;q.strokeStyle=o.edge||'#7b8083';q.lineWidth=W*.05;q.beginPath();const r=W*.13,m=W*.04;q.moveTo(m+r,m);q.arcTo(W-m,m,W-m,H-m,r);q.arcTo(W-m,H-m,m,H-m,r);q.arcTo(m,H-m,m,m,r);q.arcTo(m,m,W-m,m,r);q.stroke();q.fillStyle=q.strokeStyle='#f2f4f4';q.textAlign='center';q.textBaseline='middle';const L=txt.split('\n'),z=o.z||26;q.font='500 '+z+'px Barlow,Arial,sans-serif';const y0=o.icon?H*.74:H/2;L.forEach((l,j)=>q.fillText(l,W/2,y0+(j-(L.length-1)/2)*z*1.1));if(o.icon){q.save();q.translate(W/2,H*.38);q.scale(W/160,W/160);o.icon(q);q.restore()}});put(b,s,0,0,(o.d||3.6)+.62);return b};
 const tri=(q,x,s)=>{q.beginPath();q.moveTo(x,-s);q.lineTo(x+s*1.5,0);q.lineTo(x,s);q.fill()},line=(q,w)=>{q.lineWidth=w;q.stroke()};
 const IC={op:q=>{for(let i=0;i<4;i++){q.save();q.rotate(i*PI/2);q.beginPath();q.moveTo(-8,-14);q.lineTo(0,-27);q.lineTo(8,-14);q.fill();q.restore()}q.beginPath();q.arc(0,0,7,0,7);q.fill()},
  cut:q=>{tri(q,-24,17);tri(q,-1,17)},slow:q=>{for(const x of [-26,-15,-4,7])tri(q,x,15)},
  cue:q=>{q.beginPath();q.arc(0,0,19,-2.2,3.2);line(q,6);q.save();q.translate(-20,-6);q.rotate(-.5);q.beginPath();q.moveTo(-9,6);q.lineTo(1,-9);q.lineTo(10,7);q.fill();q.restore()},
  scue:q=>{q.setLineDash([8,6]);IC.cue(q);q.setLineDash([])},foc:q=>{q.beginPath();q.arc(0,0,18,0,7);line(q,6);q.beginPath();for(const a of [0,1,2,3]){const c=Math.cos(a*PI/2),s=Math.sin(a*PI/2);q.moveTo(c*10,s*10);q.lineTo(c*27,s*27)}line(q,6);q.beginPath();q.arc(0,0,4,0,7);q.fill()},
  halt:q=>{q.beginPath();q.arc(0,0,22,0,7);q.fill();q.fillStyle='#0f1114';q.beginPath();q.arc(0,0,8,0,7);q.fill()},ai:q=>{q.beginPath();for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){q.moveTo(a*25,b*11);q.lineTo(a*25,b*25);q.lineTo(a*11,b*25)}line(q,4);q.font='500 30px Barlow,Arial';q.fillText('Ai',0,2)},run:q=>tri(q,-15,23)};
 const knob=(p,i,x,y,z,r,h,m,o={})=>{const b=G(p,x,y,z);put(b,k.cyl(r*1.12,.5,M.hole),0,0,0);put(b,k.cyl(r*.5,3,M.met),0,0,0);const n=k.knob(r,h-3,{m:M.blk2,mark:0,n:30});put(b,n,0,0,3);if(m)put(b,k.cyl(r*.84,.5,m),0,0,h-.2);if(o.dot)put(b,k.cyl(o.dot[2],.2,o.dc||M.hole,{seg:18}),o.dot[0],o.dot[1],h);k.part(i,b,{zoom:o.zoom||4,at:[0,0,h]});return b};

 if(id=='cx'){
  const f=.254,X=x=>(x-970.5)*f,Y=y=>-(y-271)*f,HB=69,D=130; /* depth of the body: it has to fit the 133 mm cutout */
  root.position.y=(HB+6.6)*SS_S;
  /* body */
  const b=G(g);const shell=k.rbox(444,D,HB,2,M.body,.3);put(b,shell,0,0,-HB);k.part('cx-body',b,{n:[.2,-1,.2],at:[0,-65,-30],zoom:15});
  const z=G(g);put(z,k.rbox(487,135,2,5,M.bez,.6),0,0,0);const face=k.rbox(481,122,.5,2.5,M.face,.05);put(z,face,0,2.8,2.5);k.part('cx-bezel',z,{at:[-195,55,3],zoom:9});
  const A='#f0f2f2';put(g,ink(481,122,(q,t)=>{q.translate(0,2.8);
   q.save();q.lineWidth=1;q.strokeStyle=A;q.beginPath();const lx=X(38),ly=-Y(43);q.moveTo(lx+5,ly-1.9);q.lineTo(lx+.5,ly-1.9);q.lineTo(lx+.5,ly+1.9);q.lineTo(lx+5,ly+1.9);q.moveTo(lx+7,ly-2.1);q.lineTo(lx+12.6,ly+2.1);q.moveTo(lx+12.6,ly-2.1);q.lineTo(lx+7,ly+2.1);q.stroke();q.restore();t('-3R',X(40)+18.2,Y(43),4.3,A,{w:400});
   ross(q,t,X(1856),Y(41),6,A);
   for(const [c,s,yy] of [[246,-1,222],[1694,1,220]]){bow(q,X(c),Y(yy-122),24,1.15,A);arrow(q,X(c-48),Y(yy+122),X(c+48),Y(yy+122),1.15,A);const vx=X(c+s*124);arrow(q,vx,Y(yy-48),vx,Y(yy+48),1.15,A)}
   arrow(q,X(425),Y(335),X(447),Y(428),1.15,A);arrow(q,X(1516),Y(333),X(1494),Y(426),1.15,A);
   for(const [x,n,x1] of [[512,'1',734],[1054,'2',1429]]){q.fillStyle=A;for(let r=0;r<3;r++)for(let c=0;c<5;c++)q.fillRect(X(x+c*8),-Y(470+r*7.6),1.5,1.4);t(n,X(x+51),Y(479),3.4,A);q.fillRect(X(x+64),-Y(480)-.4,X(x1)-X(x+64),.8)}
   q.fillStyle=A;q.beginPath();const hx=X(1515),hy=-Y(163);q.moveTo(hx-3.6,hy);q.lineTo(hx,hy-3.4);q.lineTo(hx+3.6,hy);q.lineTo(hx+2.5,hy);q.lineTo(hx+2.5,hy+3);q.lineTo(hx+.8,hy+3);q.lineTo(hx+.8,hy+.8);q.lineTo(hx-.8,hy+.8);q.lineTo(hx-.8,hy+3);q.lineTo(hx-2.5,hy+3);q.lineTo(hx-2.5,hy);q.fill()}),0,2.8,3.12);
  const Z=3;
  stick(g,'cx-joyl',X(246),Y(222),Z-.4);stick(g,'cx-joyr',X(1694),Y(220),Z-.4);
  for(const [i,x,y,s] of [['cx-rolf',378,398,1],['cx-rold',1563,396,-1]]){const r=G(g,X(x),Y(y),Z);r.rotation.z=s*15*PI/180;put(r,k.frame(14.4,35.6,1.6,2,6.6,M.bez),0,0,0);put(r,k.rbox(10.6,31.6,.2,4.6,M.hole,.02),0,0,0);const w=G(r,0,0,-7);const c=k.cyl(13.4,8.6,M.blk2,{seg:40});c.rotation.y=PI/2;put(w,c,-4.3,0,0);for(let n=0;n<16;n++){const a=n/16*2*PI,q=k.box(8.6,2.2,1.2,M.rub);put(w,q,0,Math.cos(a)*13.6,Math.sin(a)*13.6);q.rotation.x=a-PI/2}k.part(i,r,{zoom:5,at:[0,0,6]})}
  const CX=[547,623,700],CY=[118,196,272,348,426],cn=['Camera1','Camera2','BackCam','FrontCam'],cg=G(g,0,0,Z);
  CY.forEach((y,r)=>CX.forEach((x,c)=>{const n=cn[r*3+c]||'';put(cg,cap(n,15.7,15.7,{z:28,edge:n?(r+c?'#8b9093':'#3d9bff'):null}),X(x),Y(y),0)}));k.part('cx-cams',cg,{zoom:7,at:[X(623),Y(272),4],press:.001});
  const B=(i,t,x,y,ic,o={})=>{const b=cap(t,15.7,15.7,{z:27,edge:'#76bdf0',icon:IC[ic],...o});put(g,b,X(x),Y(y),Z);k.part(i,b,{zoom:4.4,at:[0,0,4]})},K=[1088,1165,1241,1318,1396],R=[271,348,425];
  B('cx-oper','Operate',K[0],R[0],'op');B('cx-force','Force\nOperate\nOFF',K[1],R[0],null,{edge:'#74787b'});B('cx-scut','SlowCut',K[3],R[0],'slow');B('cx-cut','Cut',K[4],R[0],'cut');B('cx-focus','Focus',K[1],R[1],'foc');B('cx-scue','SlowCue',K[3],R[1],'scue');B('cx-cue','Cue',K[4],R[1],'cue');B('cx-halt','Halt',K[0],R[2],'halt',{edge:'#f3c13a'});B('cx-ai','On',K[3],R[2],'ai');B('cx-run','Run',K[4],R[2],'run');
  const bl=G(g,0,0,Z);for(const [x,y] of [[2,0],[0,1],[2,1],[1,2],[2,2]])put(bl,cap('',15.7,15.7),X(K[x]),Y(R[y]),0);k.part('cx-blank',bl,{zoom:7,at:[X(K[2]),Y(R[1]),4]});
  knob(g,'cx-iris',X(789),Y(89),Z,6.3,18,M.lit);const kr=G(g);for(const y of [209,328]){const b=G(kr,X(789),Y(y),Z);put(b,k.cyl(7,.5,M.hole));put(b,k.knob(6.3,15,{m:M.blk2,mark:0,n:30}),0,0,3);put(b,k.cyl(3,3,M.met));put(b,k.cyl(5.3,.5,M.lit),0,0,17.8)}k.part('cx-kres',kr,{zoom:5,at:[X(789),Y(268),12]});knob(g,'cx-dur',X(789),Y(447),Z,6.3,18,M.lit);knob(g,'cx-home',X(1515),Y(104),Z,6.3,18,M.lit);
  const dis=(i,x0,y0,x1,y1,px,draw,zoom)=>{const w=(x1-x0)*f,h=(y1-y0)*f,o=G(g,X((x0+x1)/2),Y((y0+y1)/2),Z);put(o,k.frame(w,h,1.8,2.2,5,M.bez));const s=k.screen(w-4.2,h-4.2,px,draw);put(o,s,0,0,.5);k.part(i,o,{zoom,at:[0,0,1]});return o};
  dis('cx-kdisp',834,66,967,475,300,(q,W,H)=>{q.fillStyle='#000';q.fillRect(0,0,W,H);q.fillStyle='#3fd146';q.fillRect(0,0,W,H*.265);q.fillStyle='#5fd4fb';q.fillRect(0,H*.727,W,H);q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';q.font='400 '+W*.18+'px Barlow,Arial';q.fillText('Iris',W/2,H*.125);q.fillText('Duration',W/2,H*.865)},8);
  dis('cx-touch',1037,66,1445,198,900,(q,W,H)=>{q.fillStyle='#000';q.fillRect(0,0,W,H);q.fillStyle='#3fd146';q.fillRect(0,0,W,H*.3);q.fillStyle='#fff';q.fillRect(0,H*.3,W,H*.055);q.textBaseline='middle';q.font='400 '+H*.125+'px Barlow,Arial';q.fillText('Connected to SmartShell:',W*.025,H*.155);q.fillText('5',W*.93,H*.155)},8);
  /* rear: seen from behind, x runs the other way */
  const rr=G(g,0,D/2,0);rr.rotation.set(PI/2,PI,0,'YXZ');rr.rotation.set(-PI/2,0,PI);{/* local x = right as seen from behind, local y = up, z = out */}
  const e=.3203,U=x=>(x-788.5)*e,V=y=>-(y-377)*e;
  const pl=k.rbox(409*e,104*e,.8,.6,M.body,.1);put(rr,pl,U(828.5),V(540),0);
  const v=G(rr);for(let r=0;r<7;r++)for(let c=0;c<7;c++){const h=k.cyl(4.3*1.04,.2,M.hole,{seg:6});h.rotation.z=0;put(v,h,U(381+c*34.2-(r%2?17:0)),V(456+r*17),.1);h.scale.set(.78,.6,1)}k.part('cx-vent',v,{zoom:6,at:[U(468),V(505),0]});
  const jack=()=>{const j=new T.Group;put(j,k.cyl(5.2,1.6,M.met,{seg:6}));put(j,k.ring(4.2,3.2,4.6,M.met));put(j,k.cyl(3.2,.6,M.hole),0,0,1.4);put(j,k.cyl(.9,4,M.gold,{seg:12}),0,0,.6);return j};
  const P=(i,o,x,y,zo=3.6)=>{put(rr,o,U(x),V(y),.8);k.part(i,o,{zoom:zo})};
  P('cx-pwr1',jack(),649,545);P('cx-pwr2',jack(),695,545);
  {const u=new T.Group;for(const s of [-1,1]){put(u,k.frame(12.6,6.4,3,.5,.3,M.met),0,s*3.6,0);put(u,k.box(11.6,5.4,.3,M.hole),0,s*3.6,0);put(u,k.box(9.6,1.4,2,M.wht),0,s*3.6+1,.4)}P('cx-usb',u,749,544)}
  {const j=k.rj45();j.scale.set(29*e*3.2/1,20*e*2.6/1,20);j.scale.set(17.6/.6,11.8/.56,20);P('cx-eth',j,816,553)}
  {const d=new T.Group;put(d,k.plate([[-8.6,3],[8.6,3],[8.6,-3],[-5.8,-3],[-8.6,-.4]],1.4,M.met,.1));put(d,k.plate([[-7.8,2.3],[7.8,2.3],[7.8,-2.3],[-5.4,-2.3],[-7.8,-.2]],.2,M.hole,.02),0,0,1.45);put(d,k.box(11,.9,.4,k.mat('#55585a')),0,.4,1.6);P('cx-dp',d,886,560)}
  {const d=new T.Group;put(d,k.rbox(13,8,2,.5,M.blk2,.2));for(let n=0;n<4;n++){put(d,k.box(1.7,4.6,.2,M.hole),-4.6+n*3.07,.6,2.2);put(d,k.box(1.5,1.7,1.4,M.wht),-4.6+n*3.07,-.6,2.2)}P('cx-dip',d,944,559)}
  {const d=new T.Group;put(d,k.plate([[-3.8,1.4],[3.8,1.4],[3.8,0],[2.9,-1.4],[-2.9,-1.4],[-3.8,0]],1.2,M.met,.1));put(d,k.plate([[-3.2,.95],[3.2,.95],[3.2,.1],[2.6,-.9],[-2.6,-.9],[-3.2,.1]],.2,M.hole,.02),0,0,1.25);put(d,k.box(4,.5,.4,k.mat('#55585a')),0,.1,1.4);P('cx-dbg',d,981,567)}
  for(const [x,y] of [[366,402],[1224,402],[632,468],[844,468],[1025,468]]){const s=G(rr,U(x),V(y),0);put(s,k.cyl(3,1.6,M.blk2));for(const r of [0,PI/2]){const h=k.box(3.4,.7,.1,M.hole);h.rotation.z=r;put(s,h,0,0,1.6)}}
  put(rr,ink(140,14,(q,t)=>{const c=x=>U(x)-U(828.5);t('PWR 1',c(656),3,3.4,A);t('PWR 2',c(700),3,3.4,A);t('DP OUT',c(892),3,3.4,A);t('CONFIG',c(950),3,3.4,A);t('1234',c(950),-2.2,3,A);t('DEBUG',c(1000),3,3.4,A);
   q.strokeStyle=q.fillStyle=A;q.lineWidth=.35;const x=c(754);q.beginPath();q.moveTo(x-3.4,-2);q.lineTo(x+3.4,-2);q.moveTo(x-1.6,-2);q.lineTo(x-.2,-3.6);q.lineTo(x+1.4,-3.6);q.moveTo(x-.6,-2);q.lineTo(x+.6,-.6);q.lineTo(x+2,-.6);q.stroke();q.beginPath();q.arc(x-3.6,-2,.75,0,7);q.fill();q.fillRect(x+1.4,-4.1,1,1);q.beginPath();q.arc(x+2.3,-.6,.55,0,7);q.fill();q.beginPath();q.moveTo(x+4.4,-2);q.lineTo(x+3,-2.7);q.lineTo(x+3,-1.3);q.fill();
   const n=c(819);for(const [a,b] of [[0,-4.4],[-2.8,0],[2.8,0]])q.strokeRect(n+a-1.3,b-1,2.6,2.2);q.beginPath();q.moveTo(n,-3.2);q.lineTo(n,-2.2);q.moveTo(n-2.8,-1);q.lineTo(n-2.8,-2.2);q.lineTo(n+2.8,-2.2);q.lineTo(n+2.8,-1);q.stroke()}),U(828.5),V(462),.4);
  /* underside: rotate so that z points down */
  const un=G(g,0,0,-HB);un.rotation.x=PI; /* local x = right, local y = towards you */
  const ft=G(un);for(const x of [-205,205])for(const y of [-46,40]){put(ft,k.cyl(9.6,5.6,M.rub),x,y,0);put(ft,k.cyl(9,1,M.rub),x,y,5.6);put(ft,k.cyl(2.4,.2,M.met),x,y,6.5)}k.part('cx-feet',ft,{zoom:17,at:[0,0,0]});
  const br=G(un);for(const x of [-151,151]){put(br,k.ring(3.6,2.2,.4,M.met),x,0,.1);put(br,k.cyl(2.2,.1,M.hole),x,0,.1)}k.part('cx-brk',br,{zoom:15,at:[0,0,0]});
  const uv=G(un);for(let r=0;r<11;r++)for(let c=0;c<4;c++)put(uv,k.cyl(2.3,.15,M.hole,{seg:6}),-184+c*6+(r%2?3:0),-46+r*7,.05);k.part('cx-uvent',uv,{zoom:7,at:[-173,-10,0]});
  const lb=G(un,2,-28,0);put(lb,k.rbox(38,14,.2,.5,M.wht,.02));k.part('cx-label',lb,{zoom:5});
 }
 if(id=='leg'){
  const f=.368,X=x=>(x-787)*f,Y=y=>-(y-735)*f,p=(x,y)=>[X(x),Y(y)];
  const out=(d)=>{const s=new T.Shape,m=(x,y)=>{const [a,b]=p(x,y);return [a*(1-d/221),b*(1-d/81)]};s.moveTo(...m(1353,514));s.quadraticCurveTo(...m(1365,514),...m(1368,528));s.quadraticCurveTo(...m(1408,742),...m(1374,900));s.quadraticCurveTo(...m(1373,908),...m(1366,914));s.lineTo(...m(1320,950));s.quadraticCurveTo(...m(1313,956),...m(1305,956));s.lineTo(...m(222,956));s.quadraticCurveTo(...m(208,956),...m(206,942));s.quadraticCurveTo(...m(165,742),...m(199,570));s.quadraticCurveTo(...m(200,562),...m(207,557));s.lineTo(...m(253,519));s.quadraticCurveTo(...m(259,514),...m(268,514));s.closePath();return s};
  root.position.y=.02;const pl=G(g);put(pl,k.ext(out(0),2.4,k.mat('#c9ccc9',{roughness:.6}),.5),0,0,0);put(pl,k.ext(out(6.3),.5,k.mat('#e6e8e6',{roughness:.7}),.05),0,0,2.9);k.part('lg-top',pl,{zoom:14,at:[0,60,3]});
  const Z=3.5,I='#17191a',P='#17191a';
  put(g,ink(440,160,(q,t)=>{for(const [c,a,b,d,vx,s] of [[345,'LIFT','X-AXIS','Y-AXIS',243,-1],[1228,'ZOOM','PAN','TILT',1332,1]]){bow(q,X(c),Y(648),27,1.2,P);t(a,X(c+(s>0?2:0)),Y(658),5.2,I,{w:700});t(b,X(c+3),Y(845),5.2,I,{w:700});arrow(q,X(c-22),Y(826),X(c+25),Y(826),1.2,P);arrow(q,X(vx-s*-0+(s<0?18:-21)),Y(720),X(vx+(s<0?18:-21)),Y(767),1.2,P);t(d,X(vx),Y(742),5.2,I,{w:700,r:-s*PI/2})}
   t('IRIS',X(500),Y(686),5.2,I,{w:700});t('TIME',X(586),Y(686),5.2,I,{w:700});t('FOCUS',X(502),Y(883),5.2,I,{w:700});ross(q,t,X(1236),Y(578),12,I,1)}),0,0,Z+.1);
  stick(g,'lg-joyl',X(345),Y(742),Z);stick(g,'lg-joyr',X(1228),Y(742),Z);
  knob(g,'lg-iris',X(500),Y(649),Z,9,16,null,{dot:[-5.2,4,1.5],dc:M.wht});knob(g,'lg-time',X(583),Y(649),Z,9,16,null,{dot:[4.6,5,1.5],dc:M.wht});knob(g,'lg-focus',X(500),Y(825),Z,15.4,18,null,{dot:[-10.6,-7,2.2],dc:M.wht,zoom:5});
  const key=(t,lit)=>{const b=new T.Group;put(b,k.rbox(17.2,17.2,3.4,1,lit||M.wht,.4));put(b,k.ring(7.8,7.5,.05,k.mat('#8c8f8f')),0,0,3.85);put(b,ink(16,16,(q,w)=>w(t,0,0,5.6,I,{w:500}),14),0,0,3.95);return b},fr=(x0,y0,x1,y1)=>put(g,k.rbox((x1-x0)*f,(y1-y0)*f,.8,1,M.blk2,.1),X((x0+x1)/2),Y((y0+y1)/2),Z);
  fr(732,705,784,855);fr(807,705,1104,758);fr(807,802,1104,855);
  [['lg-cut','CUT',733],['lg-cue','CUE',780],['lg-run','RUN',829]].forEach(([i,t,y])=>{const b=key(t);put(g,b,X(758),Y(y),Z+.8);k.part(i,b,{zoom:4})});
  const cs=G(g);for(let n=1;n<12;n++)put(cs,key(n+''),X([834,882,931,979,1028,1076][(n-1)%6]),Y(n<7?733:829),Z+.8);k.part('lg-cams',cs,{zoom:8,at:[X(955),Y(780),5]});
  const al=key('ALT',k.mat('#e9c33a',{roughness:.5}));put(g,al,X(1076),Y(829),Z+.8);k.part('lg-alt',al,{zoom:4});
 }
 if(id=='box'){
  const f=.394,X=x=>(x-300.65)*f,Y=y=>-(y-559)*f,W=162+8.5,L=281.5+13.5,H=34;root.position.y=.02;
  const bx=G(g);put(bx,k.rbox(W*f,L*f,H-2,1.6,k.mat('#c3c6c5',{metalness:.4,roughness:.5}),.3),0,0,0);put(bx,k.rbox(162*f,281.5*f,1.6,5,k.mat('#e4e6e5',{roughness:.6}),.3),0,0,H-1.8);
  for(const [x,y] of [[231.75,430.3],[369.4,430.3],[231.75,688.2],[369.4,688.2]]){put(bx,k.cyl(2.7,.5,M.met),X(x),Y(y),H);put(bx,k.cyl(1.05,.1,M.hole,{seg:6}),X(x),Y(y),H+.5)}k.part('bx-case',bx,{zoom:9,at:[X(231),Y(560),H]});
  const co=G(g,0,Y(411.5),H/2);co.rotation.x=-PI/2;put(co,k.rbox(74*f,74*f,2,2,M.met,.2));for(const a of [-1,1])for(const b of [-1,1])put(co,k.cyl(2.4,1.3,M.met),a*11.6,b*11.6,2);put(co,k.ring(28*f,24.5*f,11.6,M.met),0,0,2);put(co,k.cyl(24.6*f,1,M.hole),0,0,2);k.part('bx-conn',co,{n:[0,1,.35],zoom:5});
  const Z=H+.2,I='#17191a';put(g,ink(66,114,(q,t)=>{const o=(s,x,y,h=2.75)=>t(s,X(x),Y(y),h,I,{w:700});o('LOCAL',252.5,435.5);o('TILT',296.5,435.5);o('PAN',346.5,435.5);o('DRAG',321.5,477);o('LOCK',296,484.7);o('LOCK',346.5,484.7);o('REMOTE',252.5,508.6);o('RECORD',252.5,556);o('ROTATE',346,556);
   t('CamBot',X(312),Y(523),5.4,I,{w:800,sk:1,st:1});q.strokeStyle=I;q.lineWidth=.35;q.beginPath();q.moveTo(X(304.6),-Y(516));q.quadraticCurveTo(X(348),-Y(507),X(337),-Y(518));q.moveTo(X(308),-Y(530));q.quadraticCurveTo(X(262),-Y(537),X(281),-Y(524));q.stroke();ross(q,t,X(303),Y(546),5.4,I,1)},14),0,0,Z+.06);
  const led=(i,x,y,c)=>{const l=k.cyl(1.6,1,k.mat(c,{emissive:c,emissiveIntensity:.25}));put(g,l,X(x),Y(y),Z);k.part(i,l,{zoom:3.4})};led('bx-ledl',251.9,446.2,'#0d5a1c');led('bx-ledr',251.6,494.5,'#f4e52a');led('bx-ledrec',271.5,538.4,'#d5221f');
  const tog=(x,y)=>{const o=G(g,X(x),Y(y),Z);put(o,k.cyl(3.1,1.4,M.met,{seg:6}));put(o,k.cyl(2.2,3,M.met));const l=G(o,0,0,2);l.rotation.x=.55;put(l,k.cyl(.95,8.6,M.met,{top:1.5}),0,0,0);return o};
  k.part('bx-sw',tog(252.1,470),{zoom:3.6});k.part('bx-lockt',tog(295.2,502.5),{zoom:3.6});k.part('bx-lockp',tog(346.1,502.5),{zoom:3.6});
  knob(g,'bx-tilt',X(295.7),Y(455),Z,6.4,11,null,{dot:[-5,0,.6],dc:M.wht,zoom:3.6});knob(g,'bx-pan',X(345.8),Y(455),Z,6.4,11,null,{dot:[-5,0,.6],dc:M.wht,zoom:3.6});
  const pb=(i,x,y)=>{const o=G(g,X(x),Y(y),Z);put(o,k.ring(3.2,2.6,1.6,M.met));put(o,k.cyl(2.5,2.2,M.blk2));k.part(i,o,{zoom:3.6})};pb('bx-rec',252,538.3);pb('bx-rot',345.9,538.2);
  stick(g,'bx-joy',X(300.6),Y(628.9),Z);
 }
}
