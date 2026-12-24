/* Panasonic AV-HS6000, 3D model: main frame AV-HS60U2, menu panel AV-HS60C3 and control panel AV-HS60C2 or AV-HS60C4.
   Scale: 1 unit = 72 mm. Built in millimetres inside one group that is scaled by 1/72.
   Shape and places are measured on the maker's dimension drawing (hs6000_dimension.pdf) and on the vector drawings of the manual, pages 20 to 31.
   A place on a control panel is given as x from its left edge and y from its rear edge, seen from above, as in those drawings.
   Colours come from the photos in the maker's brochure. x to the right, y up, z towards you when you sit at the control panel. */
window.HS_BUILD=(k,model)=>{
 const c4=model=='c4',t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,GOLD,WH,skin,rc,plate,rb,rect,holed,G,screw,bnc,lz,tube}=t,PI=Math.PI;
 const dull=(c,o)=>mt(c,{roughness:.85,metalness:0,envMapIntensity:.25,...o});
 const SHELL=rough('#050506','shell',{roughness:.8,metalness:0,envMapIntensity:.3}),EDGE=dull('#101214'),UNDER=mt('#0c0d0f',{roughness:.65,metalness:.2,envMapIntensity:.4}),BOX=mt('#0f1012',{roughness:.65,metalness:.2,envMapIntensity:.4}),RIM=dull('#040405',{envMapIntensity:.12}),KN=dull('#08090a'),GLASS=mt('#050506',{roughness:.55,metalness:0,envMapIntensity:.3}),CHR=mt('#c9cdce',{metalness:.9,roughness:.25}),HOLE=mt('#000000',{roughness:1}),WHT=mt('#e6e9e8',{roughness:.6}),W='#e4e7e7';
 SHELL.bumpScale=.0012;
 const M=new T.Group;M.scale.setScalar(1/72);k.scene.add(M);
 const put=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* prints and key caps are used many times, so each is made once */
 const ink={},tx=(s,h,o={})=>{const q=s+'|'+h+'|'+(o.color||'')+(o.align||'');const m=(ink[q]??=k.text(s,{h,color:W,...o})).clone();m.userData={ink:1};return m};
 const geo={},same=(q,f,m)=>{const g=(geo[q]??=f().geometry);return k.mesh(g,m)};
 const sq=(w,h,r)=>k.shape(rc([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]],3));
 const slots=(g,l,w,h,m=HOLE,z=.12)=>{const s=k.shape(rc([[-w/2,-h/2,Math.min(w,h)/2],[w/2,-h/2,Math.min(w,h)/2],[w/2,h/2,Math.min(w,h)/2],[-w/2,h/2,Math.min(w,h)/2]],3)),I=new T.InstancedMesh(new T.ShapeGeometry(s),m,l.length),q=new T.Matrix4;l.forEach(([x,y],i)=>{q.makeTranslation(x,y,z);I.setMatrixAt(i,q)});g.add(I);return I};
 const C={lilac:'#8576a8',amber:'#b98a3c',cyan:'#0f6f9c',blue:'#27358c',purple:'#5e2384',orange:'#a8402f',green:'#22713a',red:'#a80f3c',off:'#333c45'},CM={};for(const i in C)CM[i]=dull(C[i],{roughness:.6});
 const lines=(g,s,h,z,o={})=>{const l=s.split('|'),d=h*1.1;l.forEach((q,i)=>put(g,tx(q,h,o),0,((l.length-1)/2-i)*d,z))};

 /* ================= a control panel band: a tilted plate with everything that sits on it ================= */
 const A0=new T.Group;M.add(A0);
 const PW=c4?656:980,PD=c4?400:267;
 const band=(zF,hF,zR,hR)=>{const a=Math.atan2(hR-hF,zF-zR),L=Math.hypot(hR-hF,zF-zR),P=new T.Group;P.position.set(0,hR,zR);P.rotation.x=-(PI/2-a);A0.add(P);
  /* plate with rounded end caps, 18 mm thick */
  const pl=k.ext(k.shape(rc([[-PW/2,-L,5],[PW/2,-L,5],[PW/2,0,2],[-PW/2,0,2]])),18,SHELL,2);put(P,pl,0,0,-18);
  for(const s of [-1,1])put(P,rect(.35,L-2,.04,HOLE),s*(PW/2-5.5),-L/2,.01);
  put(P,rect(PW-12,.4,.04,mt('#2a3138')),0,-5.6,.01);put(P,rect(PW-12,.35,.04,HOLE),0,-L+5,.01);
  /* window in the end caps */
  for(const s of [-1,1]){const q=new T.Group;q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,s,0),new T.Vector3(0,0,1),new T.Vector3(s,0,0)));q.position.set(s*(PW/2+.05),0,0);P.add(q);/* here x runs along the depth of the cap and y is up */
   const f=k.frame(69.5,12.6,.6,1,.8,EDGE);put(q,f,-s*L*.52,-10.2);put(q,rect(67.5,10.6,.2,DEEP),-s*L*.52,-10.2);
   if(s>0&&zR<20){const r=G([rb(5.4,3.4,1,.6,EDGE,.1)],[k.box(2,1.6,1.2,WHT),0,0,1]);part('reset',put(q,r,-88,-13.2,.4),{n:[0,0,1]});const v=G([rb(7.6,3.6,1,.6,EDGE,.1)],[k.box(3,2.2,1.6,WHT),-1.6,0,1]);part('service',put(q,v,-76,-13.2,.4),{n:[0,0,1]})}}
  return {P,zR,c:Math.cos(a),L}};
 const part=(id,o,p={})=>k.part(id,o,{n:[0,-.36,.93],...p});
 const on=(B,o,x,y,z=0)=>put(B.P,o,x-PW/2,-(y-B.zR)/B.c,z);

 /* ================= buttons ================= */
 /* flat key, 13 mm; dish = the round field in the large crosspoint and transition keys */
 const key=(id,B,s,x,y,{c='lilac',w=13,h=12,dish,th}={})=>{const g=new T.Group,m=c?CM[c]:RIM;
  g.add(same(`r${w}`,()=>rb(w+2.2,h+2.6,.9,.9,RIM,.2),RIM));put(g,same(`c${w}|${h}`,()=>k.ext(sq(w,h,.9),4.3,m,.7),m),0,0,.8);let z=5.15;
  if(dish){put(g,same('d'+dish,()=>lz([[dish,-.1],[dish-.25,.25],[dish-.9,.32],[dish*.5,.16],[.001,.1]],m),m),0,0,5.05);z=5.42}
  if(s)lines(g,s,th||(/[^|]{5}/.test(s)?2.5:s.includes('|')?2.9:3.1),z+.06,{color:c=='red'?'#fff3f6':'#141019',w:700});
  return id?part(id,on(B,g,x,y),{press:1}):on(B,g,x,y)};
 const label=(g,s,h,x,y,z=.9,o={})=>put(g,tx(s,h,{color:'#cfd8d8',...o}),x,y,z);
 /* black display window in the panel */
 const win=(id,B,x0,x1,y0,y1,f)=>{const w=x1-x0,h=y1-y0,g=G([k.frame(w,h,1.1,.7,1.4,KN)],[rb(w-1.2,h-1.2,.7,.9,GLASS,.05)]);f(g,w,h);return part(id,on(B,g,(x0+x1)/2,(y0+y1)/2,.01))};
 const NAME=['Black',...Array.from({length:12},(_,i)=>'SDI|IN'+(i+1)),'Still|1V','Still|2V','Still|3V','Still|4V','Clip|1V','Clip|2V','Clip|3V','Clip|4V','CBGD|1','ME1|PGM','ME2|PGM'];
 const col=i=>i<4?'cyan':i<8?'blue':i<10?'purple':i<18?'orange':i<22?'green':'lilac';

 /* ================= crosspoint rows ================= */
 const cross=(B,oy,n,x0,top,sel)=>{const P=19.17,X=i=>x0+P*i;
  for(const [i,s,id] of top)key(id,B,s,X(i),oy+20,{c:id?i==sel[0]?'amber':'lilac':'off',w:12,h:11});
  for(let i=0;i<n;i++){key('keyrow',B,'',X(i),oy+39.7,{c:i==sel[1]?'red':col(i),w:12,h:11,dish:5.6});key('pgmrow',B,'',X(i),oy+88.7,{c:i==sel[2]?'red':col(i),w:14.4,h:13.4,dish:6.6});key('pstrow',B,'',X(i),oy+113.7,{c:i==sel[3]?'red':col(i),w:14.4,h:13.4,dish:6.6})}
  for(let q=0;q<n/4;q++)win('names',B,X(q*4)-7.4,X(q*4+3)+7.4,oy+52,oy+71,g=>{for(let j=0;j<4;j++){const i=q*4+j,x=(j-1.5)*P*.96;label(g,String(i+1),2.7,x,6.1);put(g,rect(9.5,.22,.02,mt('#cfd8d8')),x,3.6,.9);NAME[i].split('|').forEach((s,a)=>label(g,s,2.9,x,.6-a*3.6))}});
  const u=X(n-1)+19.4,v=u+19.5;
  key('utilsel',B,'UTIL|1/2',u,oy+20,{w:12,h:11});key('mcrosel',B,'MCRO',v,oy+20,{w:12,h:11});key('busshft',B,'BUS|SHFT',v,oy+39.7,{w:12,h:11});key('page2',B,'2nd|PAGE',u,oy+61.5,{w:12,h:11});key('page2',B,'3rd|PAGE',v,oy+61.5,{w:12,h:11});key('imag',B,'IMAG',v,oy+88.7,{w:12,h:11});key('imag',B,'IMAG',v,oy+113.7,{w:12,h:11});
  for(const y of [39.5,88.7,113.7])part('tally',on(B,G([rb(9.2,9.2,.6,.8,RIM,.1)],[k.ext(sq(7.4,7.4,.5),1,CM.red,.15),0,0,.5]),u,oy+y))};

 /* ================= multi-selection panel ================= */
 const multi=(B,x,oy,xm,kind,sel)=>{const f=G([rb(68,109.5,2.2,2.6,KN,.5)],[rb(65.6,107,.5,2,dull('#020203'),0),0,0,1.9]);on(B,f,x,oy+68.2);
  /* picture keys: dark glass with a blue glow, as in the brochure */
  const cv=document.createElement('canvas');cv.width=128;cv.height=96;const c=cv.getContext('2d'),gr=c.createRadialGradient(64,48,4,64,48,70);gr.addColorStop(0,'#22356e');gr.addColorStop(1,'#05070f');c.fillStyle=gr;c.fillRect(0,0,128,96);const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;const LC=new T.MeshBasicMaterial({map:tex,toneMapped:false});
  const pic=(w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),LC);m.userData.ink=1;return m};
  const pk=(id,px,y,s,w=18.2,h=17.6)=>{const g=G([k.ext(sq(w,h,1.2),2.6,KN,.6)],[pic(w-4.6,h-5),0,0,2.65]);
   if(s){const [a,b]=s;if(a==='#'){for(let i=0;i<3;i++)label(g,b[i],2.7,0,(1-i)*3.3,2.72,i?{}:{color:'#6fd68a'})}else if(b){label(g,a,2.6,0,3,2.72);put(g,rect(10,.2,.02,mt('#cfd8d8')),0,.6,2.7);label(g,b,3,0,-2.6,2.72)}else a.split('|').forEach((q,i,l)=>label(g,q,3,0,((l.length-1)/2-i)*3.5,2.72))}
   return part(id,on(B,g,px,oy+y,2.1),{press:1})};
  const X=[x-20.3,x,x+20.3],shot=kind=='shot';
  /* status row */
  part('mstat',on(B,G([rb(62,15,1.4,1,KN,.2)],[pic(60,13),0,0,1.45]),x,oy+25.2,2));
  const st=(s,px,arrow)=>{const g=new T.Group;label(g,s,3,0,arrow?2:0,0);if(arrow)label(g,'▼',2.6,0,-2.8,0);put(g,k.frame(14,10.6,.1,.3,.6,mt('#aab6bd')),0,0,-.04);on(B,g,px,oy+25.2,3.62)};
  if(shot){['ME1','ME2'].forEach((s,i)=>on(B,G([tx(s,2.7,{color:'#cfd8d8'})]),x-25+i*9.6,oy+22.4,3.6));['XPT','DSK','AUX','CBGD'].forEach((s,i)=>on(B,G([tx(s,2.6,{color:'#cfd8d8'})]),x-25+i*9.6,oy+28.3,3.6));st('SEL',X[2]+.6,1)}else{st('STILL1',X[0]-.6,1);st('OP',X[2]+.6,1)}
  for(let i=0;i<9;i++)pk('mkeys',X[i%3],46.5+21.3*Math.floor(i/3),shot?[i<4?'SHOT00'+i:' ','1-'+(i+1)]:['4-'+(i+1)]);
  pk('mrsd',X[0],110,['#',['RECALL','STORE','DEL']]);pk('mpage',X[1],110,['PAGE|SEL']);pk('mplay',X[2],110,shot?['PLAY']:0);
  [['bwipe','BKGD|WIPE',20],['shot','SHOT|MEM',43.5],['evt','EVT|MEM',67],['vmem','VMEM',90],['plug','PLUG|IN',113.5]].forEach(([id,s,y],i)=>key(id,B,s,xm,oy+y,{w:12,h:11,c:i==sel?'amber':'lilac'}))};

 /* ================= transition area ================= */
 const trans=(B,dx,oy,right,me)=>{const o=right?{col:639,key:[662,681,700,719],sx:[654.5,727.5],auto:671,cut:710,n:[742.4,761.5,781],f:761.8}:{col:700.5,key:[723,742,762,781],sx:[715.8,788.6],auto:733,cut:771,n:[639,658,677.5],f:658};
  const K=(id,s,x,y,p={})=>key(id,B,s,x+dx,oy+y,{w:12,h:11,...p});
  K('mcatch','MCRO|ATCH',o.col,20);K('patl','PATT|LIMIT',o.col,43.5);K('nam','NAM',o.col,67);K('mechg','ME|CHG',o.col,90);K(null,'',o.col,113.5,{c:'off'});
  o.key.forEach((x,i)=>K('ttarget','KEY|'+(i+1),x,20,{dish:5.6}));
  K('ttarget','BKGD',o.key[0],67,{dish:5.6,c:'amber',th:2.5});K('mix','MIX',o.key[1],67,{c:'amber'});K('wipe','WIPE',o.key[2],67);K('emlink','EMEM|LINK',o.key[3],67);
  const [a,b]=o.sx,ST=right?['CHR|MIX|02s01f','LIN|MIX|01s00f','LUM|MIX|01s00f','FULL|WIPE|01s00f']:['CHR|WIPE|01s00f','LIN|MIX|01s00f','FULL|MIX|01s00f','FULL|MIX|01s00f'];
  win('tstat',B,a+dx,b+dx,oy+30.5,oy+50,g=>ST.forEach((s,i)=>s.split('|').forEach((q,j)=>label(g,q,2.8,(i-1.5)*16.4,5-j*(j?4:4.4)-(j?.6:0)))));
  win('mestat',B,a+dx,b+dx,oy+77,oy+97,g=>{label(g,'MIX',2.8,-25,2);label(g,'01s00f',2.8,-25,-2.4);put(g,rect(.25,13,.02,mt('#59646b')),-16.5,0,.9);label(g,me,7,9,0)});
  for(const [id,s,x] of [['auto','AUTO',o.auto],['cut','CUT',o.cut]]){K(id,s,x,113.7,{w:14.4,h:13.4,dish:6.6});for(const q of [-1,1])on(B,k.ext(sq(3,18,1.2),6.4,KN,.8),x+dx+q*10.4,oy+113.7)}
  [['dirn','N'],['dirnr','N/R'],['dirr','R']].forEach(([id,s],i)=>K(id,s,o.n[i],20,{c:i?'amber':'lilac'}));
  /* fader */
  const F=new T.Group,H=90,n=22,hh=y=>1.2+4*Math.cos(Math.min(1,Math.abs(y)/27)*PI/2);F.add(rb(49.6,H,1.1,3,KN,.3));
  const rows=(x0,x1)=>{const r=[];for(let i=0;i<=n;i++){const y=-27+54*i/n;r.push([[x0,y,hh(y)],[x1,y,hh(y)]])}return r};
  F.add(skin(rows(-4.6,-3.9),EDGE,{lim:.9}),skin(rows(3.9,4.6),EDGE,{lim:.9}));for(const [q,f] of [[-4.6,0],[-3.9,1],[3.9,0],[4.6,1]]){const r=[];for(let i=0;i<=n;i++){const y=-27+54*i/n;r.push([[q,y,1],[q,y,hh(y)]])}F.add(skin(r,EDGE,{flip:!!f}))}
  F.add(skin(rows(-3.9,3.9).map(r=>r.map(([x,y,z])=>[x,y,z-.7])),DEEP,{lim:.9}));
  const arm=k.ext(k.shape([[1,-6],[43.5,-6],[43.5,6],[1,6]]),7.4,KN,.4);arm.rotation.y=-PI/2;put(F,arm,3.7,0,0);
  const bar=k.cyl(7.7,47,mt('#aeb2b4',{metalness:.8,roughness:.4,envMapIntensity:.7}));bar.rotation.y=PI/2;put(F,bar,-23.5,0,43.5);
  for(const e of [-1,1]){const c=G([k.ring(7.7,5.7,1.1,KN)],[k.cyl(5.7,.6,KN)],[screw(3,STEEL,.6),0,0,.5]);c.rotation.y=e*PI/2;put(F,c,e*23.4,0,43.5)}
  part('fader',on(B,F,o.f+dx,oy+76,.02),{at:[0,0,43.5]});
  const S=G([rb(6,84,.5,.6,DEEP,.05)]);for(let i=0;i<23;i++)put(S,rect(3,2.3,.15,mt(i<11?'#2f6fb8':'#2a3036')),0,-38.5+3.5*i,.5);part('strip',on(B,S,o.f+dx-19.3,oy+76,1.15))};

 /* ================= KEY and DSK areas ================= */
 const keys=(B,xs,oy,dsk)=>{const D=dsk?'DSK':'KEY',q=dsk?'d':'k',nm=dsk?['CG1V','CG2V','CG3V','CG4V']:['CG5V','CG6V','CAM1','CAM2'];
  xs.forEach((x,i)=>{key(q+'target',B,D+'|'+(i+1),x,oy+20,{w:12,h:11,c:i?'lilac':'amber'});key(q+'preset',B,String(i+1),x,oy+43.5,{w:12,h:11});key(q+'on',B,D+(i+1)+'|ON',x,oy+67,{w:12,h:11});key(q+'trns',B,D+(i+1)+'|TRNS',x,oy+113.7,{w:14.4,h:13.4,dish:6.6,th:2.9})});
  win(q+'names',B,xs[0]-7.5,xs[3]+7,oy+83.5,oy+103,g=>nm.forEach((s,i)=>{const x=(i-1.5)*17;label(g,s,3,x,0);if(i)put(g,rect(.2,12,.02,mt('#59646b')),x-8.5,0,.9)}))};

 /* ================= positioner area ================= */
 const pos=(B,x,oy)=>{const X=q=>q+x;
  {const g=G([rb(33.6,18.4,.8,1.6,KN,.2)],[plate([[-15.6,-8,2],[15.6,-8,2],[15.6,8,2],[-15.6,8,2]],.3,DEEP,0),0,0,.7]);const door=rb(32.4,12,2.4,1.2,EDGE,.5);put(g,door,0,3,1);label(g,'△',3,0,4.6,3.5);on(B,g,X(921),oy+21.6);
   part('sd',on(B,G([rect(24.5,1.7,.3,mt('#3c4246'))],[rect(20.6,.7,.35,DEEP)]),X(921),oy+27.6,1));part('sdled',on(B,k.ext(sq(5.2,.9,.2),.4,dull('#7d8b84'),.05),X(921),oy+21.2,3.35))}
  const s=new T.Shape,c=160;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=6-.3*Math.pow(.5+.5*Math.cos(a*24),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}
  part('zdial',on(B,G([k.cyl(6.6,.7,RIM)],[k.ext(s,10.6,KN,.3),0,0,.6],[lz([[5.7,11],[5.4,11.7],[4.8,12.1],[.001,12.2]],KN)]),X(950),oy+44.5),{turn:1});
  const p=[[4.4,3],[4.6,10],[5.6,20],[6.9,30.4],[7,30.9]];
  part('xy',on(B,G([k.cyl(20.4,.4,RIM)],[lz([[20.2,0],[20.2,1],[19.4,1.7],[17.6,1.9],[13,1.8],[12.4,.8]],KN)],[lz([[12.4,.6],[11.4,2.2],[8.6,4.2],[6,5],[4.4,5.2]],dull('#0c0d0e'),.95)],[lz(p,KN,.95)],[lz([[7.1,30.9],[7.7,31.2],[7.7,38.4],[7.2,39.2],[6.2,39.5],[.001,39.4]],mt('#b4b8ba',{metalness:.85,roughness:.32}),.85)]),X(921),oy+67),{at:[0,0,36]});
  [['xyx','X',892],['xyx','Y',911.5],['fine','FINE',931],['enbl','ENBL',950]].forEach(([id,q,u])=>key(id,B,q,X(u),oy+113.7,{w:12,h:11}))};

 /* ================= the control panel itself ================= */
 const F4=n=>['KEY1|F/S','KEY2|F/S','KEY3|F/S','KEY4|F/S'].map((s,i)=>[n+i,s,'keysel']),D4=n=>['DSK1|F/S','DSK2|F/S','DSK3|F/S','DSK4|F/S'].map((s,i)=>[n+i,s,'dsksel']),AX=n=>Array.from({length:8},(_,i)=>[n+i,`AUX|${2*i+1}/${2*i+2}`,'auxsel']);
 if(!c4){const B1=band(131.2,97.5,2.9,109),B2=band(267,97.5,135,97.5);
  cross(B1,0,24,30.2,[...AX(8),...F4(16),[20,'VMEM|F/S','vmemsel'],[21,'',null],[22,'',null],[23,'DISP','dispsel']],[16,16,2,3]);cross(B2,131.6,24,30.2,[...F4(16),...D4(20)],[17,14,22,1]);
  multi(B1,564,0,612,'shot',1);multi(B2,564,131.6,612,'still',3);trans(B1,0,0,1,'ME1');trans(B2,0,131.6,0,'ME2');keys(B1,[808,827.4,846.6,866],0);keys(B2,[808,827.4,846.6,866],131.6);keys(B2,[892,911.5,931,950],131.6,1);pos(B1,0,0)}
 else{const B1=band(134.4,109.1,6.3,131.5),B2=band(265.6,97.4,136.6,109.1),B3=band(400,97.4,268,97.4);
  cross(B2,134.5,16,38.4,[...AX(0),...F4(8),[12,'VMEM|F/S','vmemsel'],[13,'',null],[14,'',null],[15,'DISP','dispsel']],[8,6,2,3]);cross(B3,266,16,38.4,[...F4(8),...D4(12)],[9,14,12,1]);
  multi(B1,297,3,346,'shot',1);multi(B1,401,3,448.6,'still',3);trans(B2,-248,134.5,1,'ME1');trans(B3,-248,266,0,'ME2');keys(B2,[560,579.4,598.6,618],134.5);keys(B3,[560,579.4,598.6,618],266);keys(B1,[560,579.4,598.6,618],3,1);pos(B1,-416.5,3)}
 /* rail under the plates */
 {const pr=c4?[[3.2,112.9],[0,99],[0,80.3],[17.7,80.3],[17.7,60],[395,60],[400,64],[400,79.4],[268,79.4],[135,90.4]]:[[0,79.9],[0,64],[4.8,59.9],[263,59.9],[267,64],[267,79.9],[133.8,79.9],[2.9,90.9]],w=c4?622:951,b=k.ext(k.shape(pr.map(([z,h])=>[-z,h])),w,UNDER,.4);b.rotation.y=PI/2;put(A0,b,-w/2);
  const zF=PD+.1;for(const h of [61.8,65,67.2,71])put(A0,rect(w-4,.35,.05,HOLE),0,h,zF);if(!c4)for(const x of [30,214,398,582,766,950])put(A0,screw(2,STEEL,.6),x-PW/2,69,zF-.2);
  for(const s of [-1,1]){const S=new T.Group;S.rotation.y=s*PI/2;S.position.x=s*w/2;A0.add(S);const at=(o,z,h)=>put(S,o,-s*z,h,.05);
   for(const [z,h] of c4?[[5.7,98],[124,77.3],[139,75.3],[258.7,64.7],[274,64],[394,64]]:[[2.8,75.8],[125,65.2],[140,64.3],[260.6,64.3]])at(screw(2.6,STEEL,1),z,h);
   for(const [z,h] of c4?[[29,90],[100,77.5],[163,69.5],[234,63],[297,62.5],[369,62.5]]:[[29.8,70],[101.5,64.5],[164.8,62.6],[236.9,62.6]])at(G([k.frame(11,6.6,.8,.7,.4,UNDER)],[rect(6.4,4,.5,DEEP)]),z,h)}}
 /* box with the power supplies */
 const bx0=c4?27:139,bw=702-(c4?100:0),bz0=c4?7:8.2,bz1=c4?391.5:258.2,wx=x=>x-PW/2;
 {const b=k.ext(k.shape([[-bz1,10],[-bz0,10],[-bz0,60],[-bz1,60]]),bw,BOX,.6);b.rotation.y=PI/2;put(A0,b,wx(bx0));if(c4)put(A0,k.box(bw,21,10.6,BOX),wx(bx0+bw/2),70,12.5);
  for(const x of c4?[41.4,315,335,616]:[152.6,525,546.5,827])for(const z of c4?[32.3,367]:[33.3,233]){const f=k.cyl(9,10.2,dull('#0a0b0b'),{top:10.8});f.rotation.x=-PI/2;put(A0,f,wx(x),0,z)}
  const fz=bz1+.05,at=(o,x,h,z=0)=>put(A0,o,wx(x),h,fz+z);
  for(const [x0,n] of (c4?[[48,1],[195.5,2]]:[[214,1],[406.6,2]])){const g=plate([[0,2,.5],[130,2,.5],[130,35.6,1],[117,43,1],[13,43,1],[0,35.6,1]],1.4,EDGE,.2);at(g,x0,10);const q=(o,x,h,z=1.4)=>at(o,x0+x,10+h,z);
   for(const [x,h] of [[4,24],[126,24]])q(screw(2.8,STEEL,1),x,h);const vs=[];for(let c=0;c<6;c++)for(let r=0;r<(c<2?2:c<5?3:4);r++)vs.push([22+15*c,34.4-6.1*r]);const v=slots(A0,vs,10,3.8,HOLE,0);v.position.set(wx(x0),10,fz+1.5);
   /* rocker switch in its guard */
   {const g=new T.Group,P=(o,x,h,z=0)=>put(g,o,x-40.8,h-17,z);P(k.box(20.2,20.2,1.2,KN),10.7,18.1,.6);P(k.box(9.8,22.7,8.4,KN),26.4,16.9,4.2);P(rb(19.4,20.4,2,.6,KN,.2),40.8,17,1);P(k.box(1.4,18,5.6,KN),49.4,17,2.8);
    const r=k.ext(k.shape([[-6.4,0],[6.4,0],[6.4,3],[.6,1.6],[-6.4,1.5]]),13.8,mt('#1a1c1e',{roughness:.6}),.2);r.rotation.x=PI/2;put(g,r,-2.9,6.8,2);put(g,tx('I',2.6,{color:W}),1.2,-.4,4.4);put(g,tx('O',2.6,{color:W}),-6.4,-.4,3.75);part('cpower',q(g,40.8,17),{n:[0,0,1]})}
   q(k.box(33,3,3,EDGE),42,44,-1);q(k.box(23.3,4.6,.2,DEEP),69.5,40.8,.1);q(rect(10,5,.06,HOLE),80.3,14.7,1.42);for(const x of [78,82.6])q(k.cyl(1.3,.3,NI),x,14.7,1.45);
   part('cpowled',q(k.cyl(1.7,.9,dull('#4fae3a')),62,16.7),{n:[0,0,1]});part('calarm',q(k.cyl(1.7,.9,dull('#6b2a2a')),71,16.7),{n:[0,0,1]});
   q(tx('POWER',2.4,{color:W}),58.7,9.8,1.46);q(tx('ALARM',2.4,{color:W}),72.6,9.8,1.46);q(tx('ON',2.4,{color:W}),54.7,6.3,1.46);q(tx('OFF',2.4,{color:W}),16.2,6.2,1.46);at(tx(String(n),3,{color:W}),n==1?x0+134:x0-3,13,.1)}
  const vs=[],[a,b2]=c4?[334.6,613]:[545,825];for(let x=a+1.2;x<b2;x+=4.03)vs.push([wx(x),c4?22.6:22.8]);slots(A0,vs,2,14.6).position.z=fz}

 /* ================= connectors that several units share ================= */
 const shell=(w,h,e=1.4)=>s=>[[-w/2*s,-h/2],[w/2*s,-h/2],[(w/2+e)*s,h/2],[-(w/2+e)*s,h/2]].map(p=>[...p,1.8]);
 const dsub=(n,male)=>{const w={9:15.6,25:37.6}[n],fw={9:31,25:53}[n],q=shell(w,8.8),g=G([rb(fw,12.4,.7,2,SIL,.1)],[holed(q(1),[q(.94).map(([x,y,r])=>[x,y*.88,r])],5.4,SIL),0,0,.6],[plate(q(.93).map(([x,y,r])=>[x,y*.86,r]),male?.8:4.9,mt('#0d0e0f',{roughness:.6}),.05),0,0,.6]),a=Math.ceil(n/2);
  for(let i=0;i<n;i++){const u=i<a,j=u?i-(a-1)/2:i-a-(n-a-1)/2,x=j*2.76,y=u?1.42:-1.42;male?put(g,k.cyl(.5,3.6,GOLD,{seg:8}),x,y,1.4):(put(g,same('ph',()=>k.cyl(.6,.05,HOLE,{seg:10}),HOLE),x,y,5.52),put(g,same('pg',()=>k.ring(.75,.58,.04,GOLD),GOLD),x,y,5.53))}
  for(const s of [1,-1])put(g,G([k.cyl(2.8,5,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,5.02]),s*(fw/2-3.2),0,.6);return g};
 const dvi=()=>{const g=G([rb(38,12,.7,1.6,SIL,.1)],[k.frame(26.4,9.8,5,.7,1.4,SIL),0,0,.6],[rb(25,8.4,4.6,1,WH,.05),0,0,.6]);for(let r=0;r<3;r++)for(let c=0;c<8;c++)put(g,rect(1,1,.05,HOLE),-10+c*1.92,(1-r)*2.1,5.2);put(g,rect(4.6,.6,.05,HOLE),9,0,5.2);for(const s of [1,-1])put(g,G([k.cyl(2.8,5,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,5.02]),s*16.4,0,.6);return g};
 const usb=()=>G([k.frame(14.4,7,1.2,.6,.6,SIL)],[rect(13.2,5.8,.1,DEEP),0,0,.02],[rect(11.4,1.9,.9,WH),0,1.1]);
 const ac=()=>{const q=e=>[[-13.4+e,-9+e,2],[13.4-e,-9+e,2],[13.4-e,4,1],[8.4,9.4-e,1],[-8.4,9.4-e,1],[-13.4+e,4,1]],g=G([plate([[-16,-11.6,3.6],[16,-11.6,3.6],[16,11.6,3.6],[-16,11.6,3.6]],1.6,KN,.3)]);for(const s of [-1,1])put(g,G([k.cyl(4,1.2,KN)],[screw(3,STEEL,1.4),0,0,1.2]),s*19,0);put(g,holed(q(0),[q(1.6)],3.4,KN),0,0,1.4);put(g,plate(q(1.5),.2,DEEP,0),0,0,1.5);for(const [x,y] of [[0,2.4],[-7,-1.6],[7,-1.6]])put(g,k.box(2,4,3.6,STEEL),x,y,3);return g};
 const gnd=()=>G([k.cyl(4,.6,NI)],[screw(3.4,NI,2.4),0,0,.6]);
 const N={n:[0,0,1]},sm=(g,s,h,x,y,z=.12)=>put(g,tx(s,h,{color:W}),x,y,z);

 /* ================= rear of the control panel ================= */
 {const R=new T.Group;R.rotation.y=PI;R.position.set(0,0,bz0-.05);A0.add(R);const at=(o,x,h,z=0)=>put(R,o,-wx(x),h,z);
  const f=c4?.5273:.5338,u0=c4?390:82,v0=c4?1595:990,X=u=>PW-(u-u0)*f,V=v=>10+(v0-v)*f,U=c4?[500,562,609.5,656,718,774,846,940,1570,1544,1508]:[402,463,510,556,616,672,744,836,963,940,908];
  const [rj,d1,sw,d2,us,m1,m2,gp,vy,ly,sy]=U;
  part('cmain',at(t.rj(15.4,14.6),X(rj),V(vy)),N);part('cmenu',at(dvi(),X(d1),V(vy)),N);part('cdvi',at(dvi(),X(d2),V(vy)),N);part('csel',at(G([k.frame(6.6,4,.8,.5,.3,STEEL)],[rect(5.6,3,.1,DEEP)],[k.box(2.4,2.6,1.6,WHT),-1.2,0,.8]),X(sw),V(vy+3)),N);part('cusb',at(usb(),X(us),V(vy+2)),N);part('ccom1',at(dsub(9),X(m1),V(vy-3)),N);part('ccom2',at(dsub(9,1),X(m2),V(vy-3)),N);part('cgpi',at(dsub(25),X(gp),V(vy-3)),N);
  const L=[['MAIN FRAME',rj],['MENU PANEL',d1-10],['DVI-D',d2],['USB',us],['COM1 (M)',m1],['COM2 (RS-232)',m2],['GPI I/O',gp]];for(const [s,u] of L)at(tx(s,2.5,{color:W}),X(u),V(ly)+1.1,.12);
  const wl=(a,b,v)=>at(rect(Math.abs(a-b)*f,.3,.04,WHT),X((a+b)/2),V(v),.06);wl(d1+17,sw-1,ly);wl(sw+3,d2-14,ly);
  /* box round the names */
  {const a=c4?476:375,b=c4?994:894,y1=c4?1530:924,y2=c4?1551:943;wl(a,b,y1);wl(a,b,y2);for(const u of [a,b])at(rect(.3,(y2-y1)*f,.04,WHT),X(u),V((y1+y2)/2),.06)}
  const vs=[],p=c4?7.64:7.55,s0=c4?474:377,s1=c4?1001:896;for(let u=s0;u<s1;u+=p)vs.push([-wx(X(u)),V(sy)]);slots(R,vs,2.1,13.6);
  const w2=[];for(const [a,n] of c4?[[1035,12],[1314,12]]:[[929,16],[1289,16]])for(let i=0;i<n;i++)for(const v of c4?[1533,1572]:[928,966])w2.push([-wx(X(a+i*7.6)),V(v)]);slots(R,w2,2,13.4);
  const [a2,a1,av]=c4?[1226,1505,1540]:[1221,1581,936];for(const [u,n] of [[a2,2],[a1,1]]){part('cac',at(ac(),X(u),V(av)),N);const fu=u-31,fv=c4?1581:974;part('cfuse',at(G([k.cyl(5.6,1,KN)],[k.cyl(4.9,3.4,KN),0,0,.8],[rect(6,1,.1,HOLE),0,0,4.2]),X(fu),V(fv)),N);
   const lv=c4?1571:965;at(tx('~ AC IN '+n,2.6,{color:W}),X(u+4),V(lv),.12);at(tx('F'+n,2.4,{color:W}),X(fu+17),V(lv+9),.12);at(tx('T3.15AH 250V',2.4,{color:W}),X(fu+36),V(lv+17),.12)}
  {const [u,v]=c4?[1556,1581]:[1630,974];part('cgnd',at(gnd(),X(u),V(v)),N);at(tx('SIGNAL\nGND',2,{color:W}),X(u+13),V(v-10),.12)}
  for(const [u,v] of c4?[[455,1502],[1018,1502],[1298,1502],[1569,1502]]:[[356,934],[912,934],[1273,934],[1644,934],[1083,898],[1443,898]])at(screw(2.8,STEEL,.8),X(u),V(v),.05);
  /* cable clamps */
  for(const x of c4?[66.7,213.5]:[179.6,371.5]){const g=new T.Group;g.position.set(-wx(x),0,0);R.add(g);for(const s of [-1,1]){const e=k.box(1.6,9,7,STEEL);put(g,e,s*17.4,39,3.4)}const h=39.6;
   g.add(tube([[-16.4,h,3.6],[-16.4,h-5,28.8],[-15.6,h-6,31],[-15,h+1,32.2],[-14,h+8.6,32.4],[-11,h+9.4,32.4],[11,h+9.4,32.4],[14,h+8.6,32.4],[15,h+1,32.2],[15.6,h-6,31],[16.4,h-5,28.8],[16.4,h,3.6]],1.1,CHR,.15,160))}}

 /* ================= menu panel AV-HS60C3 ================= */
 {const Q=new T.Group,MX=c4?PW/2+20:PW/2-10,MZ=-250;Q.position.set(MX,1.5,MZ);Q.rotation.x=-.21;A0.add(Q);
  const r=(l)=>l,w=145,f1=[[-w,2,-3.2],[w,2,-3.2],[w,22.4,0],[w,177,0],[-w,177,0],[-w,22.4,0]],f2=[[-w,0,-6],[w,0,-6],[w,22.4,-6],[w,177,-6],[-w,177,-6],[-w,22.4,-6]],f3=f2.map(([x,y])=>[x,y,-22]),f4=f2.map(([x,y])=>[x*(1-4/145),y==0?4:y==177?173:y,-26.3]);
  Q.add(skin([f4,f3,f2,f1],SHELL,{ring:true,lim:.8}));Q.add(skin([[f1[5],f1[2]],[f1[4],f1[3]]],SHELL),skin([[f1[0],f1[1]],[f1[5],f1[2]]],SHELL),skin([[f4[0],f4[1]],[f4[4],f4[3]]],SHELL,{flip:true}));
  const at=(o,x,y,z=.03)=>put(Q,o,x-145,177-y,z),lean=Math.atan(3.2/20.4);
  put(Q,rect(289,.35,.04,HOLE),0,22.6,.01);
  const scr=k.screen(220,138.7,1100,(g,W,H,st)=>HS_DRAW(g,W,H,st&&st.pg));part('mscreen',at(G([rect(223,141.6,.1,DEEP)],[scr,0,0,.25]),167,82.65,.05),{...N,zoom:5.6,el:.55});
  const mk=(id,s,x,y,on,low)=>{const g=new T.Group,m=CM[on?'amber':'lilac'];g.add(same('r12m',()=>rb(14.4,14.4,.7,.8,RIM,.15),RIM));put(g,same('cm',()=>k.ext(sq(12.6,12.6,.8),4.4,m,.6),m),0,0,.5);lines(g,s,s.length>5&&s.includes('|')?3:3.3,5,{color:'#141019',w:700});if(low)g.rotation.x=lean;part(id,at(g,x,y,low?-1.1:.03),{...N,press:1,el:.6})};
  [['ME1','IN|OUT'],['ME2','MV'],['','PLUG|IN'],['','MEM'],['DSK|MISC','PRJ'],['SYS','CONF']].forEach((r,i)=>r.forEach((s,j)=>mk(i<4&&!j?(i<2?'mme':'mblank'):'m'+s.replace('|','').toLowerCase(),s,j?39:19.7,[28.5,50,71.7,93.2,115,136.7][i],!i&&!j)));
  mk('mmode','MENU|MODE',19.7,161.5,0,1);mk('mwfm','WFM|VECT',39,161.5,0,1);
  const s=new T.Shape,c=176;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=6-.32*Math.pow(.5+.5*Math.cos(a*22),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}
  for(const x of [131,159.7,188.4,217,245.6]){const g=G([k.cyl(6.4,.6,RIM)],[k.ext(s,10.4,KN,.3),0,0,.6],[lz([[5.7,10.8],[5.4,11.5],[4.8,11.8],[.001,11.9]],KN)]);g.rotation.x=lean;part('menc',at(g,x,161.5,-1),{...N,turn:1,el:.6})}
  /* rear: four screws, four fixing holes, cover with the DVI connector */
  const R=new T.Group;R.rotation.y=PI;R.position.z=-26.35;Q.add(R);const ra=(o,x,y,z=0)=>put(R,o,x-145,177-y,z);
  for(const [x,y] of [[51.6,33.4],[237.8,33.4],[51.6,143.6],[237.8,143.6]])ra(G([k.ring(6.2,4.6,.3,EDGE)],[screw(4.2,STEEL,.8)]),x,y);for(const x of [107.5,182.5])for(const y of [18,93])ra(G([k.ring(2.5,2,.25,STEEL)],[k.cyl(2,.1,HOLE)]),x,y);
  const cov=k.ext(k.shape([[0,0],[122,0],[122,4],[13,4],[0,.5]]),50.4,UNDER,.4);cov.rotation.x=PI/2;ra(cov,77.2,105,0);
  {const g=new T.Group;const h=G([rb(12.4,39.6,1.2,1,SIL,.1)],[k.frame(11,38,3,1.4,1,KN)],[tx('CONTROL PANEL',2.4,{color:W}),0,0,3.1]);h.children[2].rotation.z=-PI/2;g.add(h);const d=G([k.box(6,24,3,WH),-8,0,2.4],[k.box(7,4.4,3,NI),-7,16,2.4],[k.box(7,4.4,3,NI),-7,-16,2.4]);g.add(d);part('mdvi',ra(g,206,130.6,.6),N)}
  const hs=k.box(180,3,30,UNDER);void hs}

 /* ================= main frame AV-HS60U2 ================= */
 {const F=new T.Group;F.position.set(PW/2+(c4?205:180)+241,0,-300);A0.add(F);/* x from the middle, z = 0 at the rear plate and 404.5 at the front; at(): x from the left end of the ears and y from the top, in mm */
  const BODY=mt('#6a737a',{roughness:.5,metalness:.45,envMapIntensity:.45}),FR=rough('#0c0d0f','front',{roughness:.75,metalness:0,envMapIntensity:.35}),EAR=mt('#08090b',{roughness:.7,metalness:.1,envMapIntensity:.35}),K1='#15181b',at=(o,x,y,z=0)=>put(F,o,x-241,132-y,z);FR.bumpScale=.0012;
  put(F,k.box(423.4,129.6,394,BODY),0,67.2,197);
  put(F,k.box(423.4,.5,392,mt('#717a81',{roughness:.5,metalness:.45,envMapIntensity:.45})),0,131.9,197);
  /* front cover */
  const f=.4374,fx=u=>(u-220)*f,fy=v=>(v-86)*f,fz=404.55;put(F,rb(425.6,130.6,9.6,1,FR,.6),0,66.4,394.4);
  for(const u of [302,1240])for(const v of [105,365])at(G([k.cyl(4.9,2.6,NI)],[rect(1.4,9,.1,DEEP),0,0,2.6]),fx(u),fy(v),fz-.1);
  {const vh=[];const grid=(u0,v0,c,r,pu)=>{for(let i=0;i<c;i++)for(let j=0;j<r;j++)vh.push([fx(u0+pu*i)-241,132-fy(v0+13.78*j)])};grid(332.5,140,7,5,13.35);grid(435.5,140,7,5,13.35);grid(704.5,140,39,15,13.34);
   const I=new T.InstancedMesh(new T.PlaneGeometry(2.6,2.6),HOLE,vh.length),q=new T.Matrix4;vh.forEach(([x,y],i)=>{q.makeTranslation(x,y,fz+.05);I.setMatrixAt(i,q)});F.add(I)}
  for(const u of [424,526])at(rect(.5,88.3,.05,mt('#2c3135')),fx(u),fy(236),fz+.03);
  for(const [u,n] of [[372,1],[475,2]]){const x=fx(u);
   part('falarm',at(k.ext(sq(4,4,.3),.5,dull('#6b2a2a'),.1),x,fy(222),fz),N);part('fpowled',at(k.ext(sq(4,4,.3),.5,dull('#4fae3a'),.1),x,fy(242),fz),N);
   for(const [s,v] of [['ALARM',212.5],['POWER',252.5],['ON',262],['OFF',343.5],[String(n),359]])at(tx(s,2.7,{color:W}),x,fy(v),fz+.08);
   const g=G([k.frame(22.8,31,1.6,2.2,.8,KN)],[rect(18.4,26.6,.2,DEEP)]);const r=k.ext(k.shape([[-9.3,0],[9.3,0],[9.3,3],[-.6,2],[-9.3,4.4]]),13.6,mt('#141517',{roughness:.75}),.2);r.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));put(g,r,-6.8,0,.4);put(g,tx('I',3,{color:W}),0,5.4,3.6);put(g,tx('O',3,{color:W}),0,-5.4,4.5);part('fpower',at(g,x,fy(302),fz),N)}
  at(tx('LIVE SWITCHER  AV-HS6000',2.9,{color:W}),fx(1145),fy(358),fz+.08);
  /* rack ears with their side plates */
  const right=q=>q>0;
  for(const s of [-1,1]){const o=(x,y,r)=>[s*x,132-y,r],p=[o(212.4,.2,.4),o(241,.2,3),o(241,132,3),o(212.4,132,.4)],hl=y=>[[-5.2,-3.1,3],[5.2,-3.1,3],[5.2,3.1,3],[-5.2,3.1,3]].map(([a,b,r])=>[s*232.5+a,132-y+b,r]);
   put(F,holed(s>0?p:p.slice().reverse(),[37.4,94.6].map(hl),2.4,EAR),0,0,401);
   const S=new T.Group;S.rotation.y=s*PI/2;S.position.x=s*211.8;F.add(S);const sa=(o,Z,Y,z=0)=>put(S,o,-s*Z,132-Y,z);
   put(S,k.ext(k.shape([[0,352.4],[9.8,342.4],[122,342.4],[132,352.4],[132,403.2],[0,403.2]].map(([Y,Z])=>[-s*Z,132-Y])),1.4,EAR,.15));
   for(const [Z,Y,d] of [[357.4,65.5,7.2],[387.5,20.6,0],[387.5,110.5,0]]){const w=29,h=13.5,q=(e)=>k.shape(rc([[-w/2+e,-h/2+e,h/2-e],[w/2-e,-h/2+e,h/2-e],[w/2-e,h/2-e,h/2-e],[-w/2+e,h/2-e,h/2-e]]));const g=G([k.ext(q(0),.5,EAR,.2)],[k.ext(q(2.4),.12,dull('#020203'),0),0,0,.75]);g.rotation.z=PI/2;sa(g,Z,Y,1.5);sa(screw(3.6,STEEL,1.2),Z,Y+d,2.3)}
   if(s>0){const v=[];[[23.6,13],[51.7,18],[79.8,18],[108,13],[135.2,9],[163.4,9],[191.5,9],[219.6,9],[247.7,9],[275.9,9],[304,9]].forEach(([Z,n])=>{for(let i=0;i<n;i++)v.push([-Z,132-(15.8+6*i)])});slots(S,v,15.6,2.3);
    for(const [Y,Z] of [[12.4,6.5],[90.4,6.5],[12.4,65.3],[90.4,65.3]])sa(screw(1.9,STEEL,.5),Z,Y,.05);for(const Y of [98.6,118.4])for(const Z of [20.2,65.3,110.8])sa(screw(2.3,STEEL,.7),Z,Y,.05)}
   else{sa(tx('Not confirmed:\nno official source shows this side',7,{color:'#3c4449'}),190,62,.1)}}
  void right;
  /* top: ten countersunk screws; underside: two low feet */
  for(const [x,z] of [[54,16],[369,16],[10,85.5],[413.5,85.5],[117,109],[10,315],[413.5,315],[117,323.5],[54,383],[369,383]]){const q=G([k.ring(5.6,4,.2,NI)],[screw(4,STEEL,.6)]);q.rotation.x=-PI/2;put(F,q,x-211.7,132.1,z)}
  for(const s of [-1,1]){const q=rb(12.4,16,2.1,2,EAR,.6);q.rotation.x=PI/2;put(F,q,s*90.2,2.4,40.6)}
  {const q=tx('Not confirmed: no official source shows this side',9,{color:'#3c4449'});q.rotation.x=PI/2;put(F,q,0,2.2,210)}
  /* rear, seen from behind; numbers are places in the picture on manual page 20 at 300 dpi */
  const R=new T.Group;R.rotation.y=PI;R.position.z=-.05;F.add(R);const e=.2912,ra=(o,u,v,z=0)=>put(R,o,(u-860.5)*e,132-(v-22)*e,z),rs=(s,h,u,v,o={})=>ra(tx(s,h,{color:K1,...o}),u,v,1.06),PL=mt('#a3adb3',{roughness:.45,metalness:.45,envMapIntensity:.55}),LN=mt(K1),PZ=.9;
  const line=(u0,u1,v)=>ra(rect((u1-u0)*e,.22,.04,LN),(u0+u1)/2,v,1.02),ver=(u,v0,v1)=>ra(rect(.22,(v1-v0)*e,.04,LN),u,(v0+v1)/2,1.02),box=(u0,u1,v0,v1)=>{const g=k.frame((u1-u0)*e,(v1-v0)*e,.04,.22,.8,LN);ra(g,(u0+u1)/2,(v0+v1)/2,1.02)};
  const sc=(u,v,r=3)=>ra(screw(r,NI,1),u,v,PZ),jack=(id,u,v)=>part(id,ra(G([k.cyl(6.1,.8,NI,{seg:6})],[bnc(true,12.6)]),u,v,PZ),N);
  /* five cards, each with a turned-up end */
  [[47,127],[130,210],[213,292],[295,375],[378,461]].forEach(([v0,v1])=>{const h=(v1-v0)*e-.3,v=(v0+v1)/2;ra(plate([[-174.4,-h/2,.3],[174.4,-h/2,.3],[174.4,h/2,.3],[-174.4,h/2,.3]],.8,PL,.12),751.5,v);
   for(const s of [-1,1]){ra(k.box(1.1,h,11.6,PL),751.5+s*598,v,5.8);ra(k.box(4.6,h,1.1,PL),751.5+s*591,v,11.4)}
   sc(177,v+ (v0<370?1:2),3.1);sc(1322,v+(v0<370?1:2),3.1)});
  const X=i=>239+54.93*i;
  [[82,114,103,121],[165,196,186,205]].forEach(([v,w,b0,b1],r)=>{for(let i=0;i<16;i++){const n=r*16+i+1;jack('sdiin',X(i),v);rs(String(n),2.9,X(i),w);if(n>24)rs(n==27||n==28||n>30?'CC\nUC':'CC',2.2,X(i)+(n==27||n==28||n>30?20:23),n==27||n==28||n>30?195:190);if(i%2)sc(X(i)-27,v-14,2.4)}rs('SDI IN',2.9,191,w);box(166,1258,b0,b1);part('dvi',ra(dvi(),1188,v,PZ),N);rs('DVI-D IN'+(r+1),2.9,1187,w)});
  [[261,229,220,238],[343,311,302,320]].forEach(([v,w,b0,b1],r)=>{for(let i=0;i<16;i++)jack('sdiout',X(i),v);for(let i=0;i<8;i++){const n=r*8+i+1,u=X(2*i)+27.5;rs(String(n),2.9,u,w);for(const s of [-1,1]){line(...(s<0?[u-28,u-12]:[u+12,u+28]),w);ver(u+s*28,w,w+5)}if(n>12)rs(n%2?'CC':'CC\nDC',2.2,u+40,n%2?306:310);sc(u,v-14,2.4)}rs('SDI OUT',2.9,195,w);box(166,1258,b0,b1);part('fgpo',ra(dsub(25),1188,v-5,PZ),N);rs('GPI OUT'+(r+1),2.9,1188,w)});
  part('flan',ra(t.rj(16,14.8),252,417,PZ),N);part('fpanel',ra(t.rj(16,14.8),331,417,PZ),N);rs('LAN',2.9,251,450);rs('PANEL',2.9,331,450);rs('GPIO',2.9,188,450);box(166,372,443,457);
  jack('fref',407,426);jack('fref',461,426);jack('fltc',516,426);sc(434,412,2.4);sc(540,412,2.4);rs('REF',2.9,434,393);line(406,418,393);line(450,462,393);ver(406,393,398);ver(462,393,398);rs('LTC IN',2.9,515,393);
  [[623,'COM1 (M)'],[755,'COM2 (M)'],[884,'COM3 (M)'],[1015,'COM4 (M/S)']].forEach(([u,s],i)=>{part(i<3?'fcom':'fcom4',ra(dsub(9),u,420,PZ),N);rs(s,2.9,u,393)});part('fgpi',ra(dsub(25),1188,420,PZ),N);rs('GPI IN',2.9,1187,393);box(385,1258,384,402);
  /* mains side */
  ra(plate([[-32.6,-61.8,.4],[32.6,-61.8,.4],[32.6,61.8,.4],[-32.6,61.8,.4]],.8,PL,.12),1471.5,252);
  for(const [v,n,b0,b1] of [[174,1,138,226],[362,2,328,414]]){box(1364,1469,b0,b1);rs(`F${n} T3.15AH 250V`,2.7,1416,b0+9.5);rs('~ AC IN '+n,2.9,1436,b1-9);
   part('ffuse',ra(G([k.cyl(5.5,1.2,KN)],[k.cyl(4.8,3.4,KN),0,0,1],[rect(6,1,.1,HOLE),0,0,4.45]),1441,v-55.5,PZ),N);
   const g=ac();g.rotation.z=-PI/2;const h=G([g]);h.add(tube([[0,-19,3.6],[-1,-17.2,6],[-6,-16.8,29],[-4,-16.4,32],[0,-16,32.6],[7,-15,32.6],[8.4,-13,32.6],[8.4,13,32.6],[7,15,32.6],[0,16,32.6],[-4,16.4,32],[-6,16.8,29],[-1,17.2,6],[0,19,3.6]],.9,CHR,.12,150));part('fac',ra(h,1512,v,PZ),N)}
  part('fgnd',ra(gnd(),1408,363,PZ),N);rs('SIGNAL\nGND',2.5,1391,402)}

 M.position.set(-(c4?300:255)/72,-1.6,-(c4?120:60)/72);
};
/* The touch screen as the practice panel shows it now; pg = {title,fns,f,tabs,t,rows,ln} from sim.js */
window.HS_DRAW=(g,W,H,pg)=>{pg=pg||HS_FIRST;const r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},t=(s,x,y,z,c='#f2f4f4',a='center',b=500,mw)=>{g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.font=`${b} ${z}px Barlow,Arial,sans-serif`;g.fillText(s,x,y,mw)};
 r('#0c1016',0,0,W,H);r('#2b4152',0,0,W,62);t('ALARM',52,30,19);t('MACRO',150,30,19);r('#0b1118',14,48,76,5);r('#0b1118',112,48,76,5);t(pg.title,206,31,27,'#fff','left',500,W-430);t('←',W-190,30,30);t('→',W-122,30,30);t('Default',W-48,21,17);t('Setting',W-48,41,17);
 r('#223442',0,62,132,H-62);pg.fns.forEach((n,i)=>{const y=62+i*70;if(y>H)return;if(i==pg.f)r('#a9def0',0,y,132,70);t(n,66,y+35,17,i==pg.f?'#0d1a24':'#e8eef0','center',i==pg.f?600:500,122)});
 let x=146;const n=pg.tabs.length,tw=Math.min(150,(W-160)/n-5);pg.tabs.forEach((s,i)=>{r(i==pg.t?'#9fdcf0':'#1c3a66',x,74,tw,48);t(s,x+tw/2,99,17,i==pg.t?'#0d1a24':'#f2f4f4','center',i==pg.t?600:500,tw-10);x+=tw+5});r('#d3b6b6',142,122,W-150,3);
 pg.rows.slice(0,7).forEach(([l,c],i)=>{const y=134+i*78;if(i==pg.ln)r('#9db478',142,y-4,W-150,74);r(i==pg.ln?'#a9def0':'#3a68ab',148,y,112,66);t(l,204,y+33,17,i==pg.ln?'#0d1a24':'#fff','center',500,106);c.forEach((q,j)=>{const cx=264+j*165;if(!q)return;r('#25488a',cx,y,161,66);t(q[0],cx+80,y+19,17,'#fff','center',500,152);if(q[1]!=='')r('#0b1220',cx+10,y+34,141,26);t(q[1],cx+80,y+48,18,'#fff','center',500,136)})})};
/* the first page, before the practice panel has reported */
window.HS_FIRST=(()=>{const f=HS_M[0][1],t=f[0][2],v=x=>/[xzwpd]/.test(x[1])||x[3]===''?'':x[1]=='n'?(+x[3]).toFixed(x[2][2]).replace('-','−')+x[2][3]:x[1]=='s'?String(x[3]).toUpperCase():String(x[3]);return {title:'ME1 / '+f[0][0]+' / '+t[0][0],fns:f.map(q=>q[0]),f:0,tabs:t.map(q=>q[0]),t:0,ln:-1,rows:t[0][2].slice(0,7).map(n=>[HS_L[n][0],HS_L[n][1].map(i=>i?[HS_I[i][0],v(HS_I[i])]:0)])}})();
window.HS_VIEWS=c4=>{const P=c4?-4.17:-3.54,z=c4?1.1:1,F=c4?6.6:9.1,G=c4?-2.9:-2.1,Q=c4?[.67,-5.1]:[3.1,-4.3];return {hero:{n:'Overview',az:-16,el:34,d:c4?32:35,t:c4?[.9,.2,-1.4]:[1.2,.2,-1.6]},panel:{n:'Control panel',az:0,el:62,d:c4?17:20,t:[P,-.3,z]},left:{n:'Crosspoints',az:0,el:62,d:c4?10:12,t:c4?[-6,-.3,1.8]:[-6.6,-.3,1]},right:{n:'Transitions and keys',az:0,el:62,d:c4?11:12,t:c4?[-1.6,-.3,1.4]:[.6,-.3,1]},menu:{n:'Menu panel',az:0,el:34,d:9.5,t:[Q[0],-.4,Q[1]]},cprear:{n:'Control panel, rear',az:180,el:28,d:c4?16:21,t:[P,-.9,z-1]},frame:{n:'Main frame',az:-20,el:10,d:15,t:[F,-.5,G]},mfrear:{n:'Main frame, rear',az:180,el:6,d:11.5,t:[F,-.6,G-3]}}};
