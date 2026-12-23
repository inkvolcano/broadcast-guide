/* OCP-300 in millimetres from the external views (manual PDF pages 19 and 20): 102 wide, 354 high with the mounting plates, 64.2 behind the back of the plates, 18 (VR) or 65 (joystick) in front.
   Scale: 1 unit = 30 mm. x from the left edge, y downward from the top of the body (310 high), z from the back of the mounting plates. */
window.OCP_BODY=(k,v)=>{
 const T=k.T,q=1/30,J=v=='joy',G=()=>new T.Group,F=k.face(null,'left');
 const at=(f,o,x,y,z=0)=>k.put(f,o,(x-51)*q,(155-y)*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.004)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m);
 const TOPC=k.mat('#2b2b28',{roughness:.62}),BLK=k.mat('#121312',{roughness:.6}),ZONE='#45494a',FR=k.mat('#1f201d',{roughness:.6}),ALU=k.mat('#b3b6b6',{metalness:.55,roughness:.42}),CAP=k.mat('#d9d5d2',{roughness:.5}),KN=k.mat('#1b1c1c',{roughness:.7}),W='#e6e9e7',GLASS='#26301f',NI=k.mat('#a5a9a8',{metalness:.75,roughness:.32}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3});
 const S=2.4,U=10.6;/* height of the lower and upper part of the front */
 const tx=(f,s,x,y,h=1.75,z=S+.12,o={})=>at(f,k.text(s,{h:h*q,...o}),x,y,z);
 const prof=(p,w,m,x0)=>{const o=k.ext(k.shape(p.map(([z,y])=>[-z*q,(155-y)*q])),w*q,m,.008);o.rotation.y=Math.PI/2;o.position.x=(x0-51)*q;F.add(o);return o};
 /* front housing: high part, slope with the screen, low part */
 const mid=[[-13,0],[U,0],[U,48.4],[-2.4,48.4],[-2.4,130.4],[S,130.4],[S,310],[-13,310]];prof(mid,102,BLK,0);
 for(const x of [0,100.6])prof([[-13,48.4],[U,48.4],[S,130.4],[-13,130.4]],1.4,BLK,x);
 at(F,rb(100.6,47.4,.12,1,TOPC,.001),51,24.2,U-.02);
 const a=Math.atan2(U-S,82),L=G();L.rotation.x=a;at(F,L,51,48.4,U);const sl=(o,x,y,z=0)=>k.put(L,o,(x-51)*q,-(y-48.4)/Math.cos(a)*q,z*q);
 {const s=new T.Shape,r=(p,l)=>{l.forEach(([x,y],i)=>p[i?'lineTo':'moveTo']((x-51)*q,-(y-48.4)/Math.cos(a)*q));p.closePath()};r(s,[[0,48.4],[0,130.4],[102,130.4],[102,48.4]]);const h=new T.Path;r(h,[[4.8,49.5],[97.2,49.5],[97.2,112.7],[4.8,112.7]]);s.holes.push(h);const p=k.ext(s,1.2*q,BLK,.003);p.position.z=-1.2*q;L.add(p);
  /* sunken frame around the screen */
  const O=[[4.8,49.5],[97.2,49.5],[97.2,112.7],[4.8,112.7]],I=[[15.6,51],[87.2,51],[87.2,104],[15.6,104]],P=([x,y],z)=>[(x-51)*q,-(y-48.4)/Math.cos(a)*q,z*q],V=[];for(let i=0;i<4;i++){const n=(i+1)%4,A=P(O[i],-.1),B=P(O[n],-.1),C=P(I[n],-4),D=P(I[i],-4);V.push(...A,...D,...B,...B,...D,...C)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const m=k.mesh(g,FR);m.material=m.material.clone();m.material.side=T.DoubleSide;L.add(m);
  const g2=G();sl(g2,51.4,77.5,-4);g2.add(k.box(72*q,53.4*q,.01,'#050606'));k.put(g2,k.screen(71.6*q,53*q,1280,(c,w,h,st)=>LCD.draw(c,w,h,st.els)),0,0,.012);k.part('lcd',g2,{zoom:5.6,el:0});L.updateMatrixWorld()}
 /* mounting plates, bent and screwed to the body */
 for(const s of [0,1]){const y0=s?310:-22,sh=new T.Shape;[[0,y0],[102,y0],[102,y0+22],[0,y0+22]].forEach(([x,y],i)=>sh[i?'lineTo':'moveTo']((x-51)*q,(155-y)*q));sh.closePath();const h=new T.Path;h.absarc(0,(155-(s?321:-11))*q,2.5*q,0,Math.PI*2);sh.holes.push(h);const g=G(),p=k.ext(sh,2*q,BLK,.006);g.add(p);at(g,ring(5,2.5,.12,'#1f201f'),51,s?321:-11,2);
  const lip=bx(102,1.4,15,BLK);at(g,lip,51,s?310.7:-.7,-5.5);F.add(g);k.part('mount',g,{at:[0,(155-(s?321:-11))*q,2*q],zoom:9});
  const E=k.face(null,s?'bottom':'top',0,(155-(s?311.4:-1.4))*q,0);for(const x of [15,89.5,27.7,77.5]){const c=G();c.add(cy(2.9,1.1,'#8d9191',{top:2.5}));for(const r of [0,1]){const b=bx(3.2,.8,.2,'#1a1b1b');b.rotation.z=r*Math.PI/2;b.position.z=1.1*q;c.add(b)}k.put(E,c,(x-51)*q,(s?-9.2:9.2)*q,0)}}
 /* rear boxes */
 prof([[-26.6,2],[-13,2],[-13,81.5],[-26.6,81.5]],100.6,ALU,.7);prof([[-61.6,80.7],[-13,80.7],[-13,308.6],[-54,308.6],[-64.2,297],[-64.2,87.5],[-61.6,87.5]],100.6,ALU,.7);
 for(const [side,x] of [['front',.6],['rear',101.4]]){const f=k.face(null,side,(x-51)*q,0,0),d=side=='front'?1:-1;for(const [y,z] of [[6.6,-17.3],[87.3,-43.4],[302,-30.9]]){const c=G();c.add(cy(3,.8,NI,{top:2.7}));for(const r of [0,1]){const b=bx(3.6,.8,.15,'#26292a');b.rotation.z=r*Math.PI/2;b.position.z=.8*q;c.add(b)}k.put(f,c,d*z*q,(155-y)*q,0)}k.put(f,cy(3,.1,'#1a1b1c'),d*-36*q,(155-268.5)*q,0)}

 /* controls */
 const btn=(f,id,x,y,z,label,o={})=>{const g=G();g.add(rb(8.4,8.4,.25,.5,'#080909',.001));const c=rb(6.9,6.9,2.1,.7,o.m||CAP,.012);c.position.z=.1*q;g.add(c);if(o.ridge)k.put(g,rb(8.4,1.5,1.7,.3,'#0c0d0d'),0,4.9*q,0);at(f,g,x,y,z);if(label&&o.box){at(f,rb(8.6,2.8,.05,.2,'#c9cccb',.001),x,y+5.9,z+.02);tx(f,label,x,y+5.9,1.8,z+.14,{color:'#1b1d1d'})}else if(label)tx(f,label,x,y+(o.dy||5.9),o.h||1.75,z+.12,{color:o.ink||W});k.part(id,g,{press:1,zoom:o.zoom||5.5});return g};
 const X=[8.7,22.8,36.8,50.9,64.9,78.9,93];
 tx(F,'Ikegami',17.4,6,5.4,U+.14,{w:600});tx(F,'OCP-300',87.6,6.6,2.4,U+.14,{color:'#8cc8f5'});{const g=cy(.75,.5,'#dfe4e2');at(F,g,97.6,6.7,U);k.part('access',g,{zoom:4})}
 btn(F,'campwr',X[0],14,U,'CAM PWR');btn(F,'vfpwr',X[1],14,U,'VF PWR');btn(F,'pmind',X[5],14,U,'PM IND');btn(F,'enable',X[6],14,U,'ENABLE');
 {const g=G();at(g,rb(36.8,7,1.2,.6,FR),51.8,11.9,U);at(g,rb(5.4,2.6,1.2,.8,FR),37,8.9,U+1);for(const x of [64.2,65.1,66])at(g,bx(.35,6.4,.15,'#0b0c0c'),x,11.9,U+1.25);F.add(g);k.part('card',g,{at:[0,(155-11.9)*q,(U+1)*q],zoom:5})}
 [['info','INFO'],['std','STD'],['cap','CAP'],['bars','BARS'],['cal','CAL'],['awb','AWB'],['abb','ABB']].forEach(([id,n],i)=>btn(F,id,X[i],25.9,U,n,{box:i>4}));
 [['ope','OPE'],['user','USER'],['setup','SETUP'],['ocpset','OCP SET'],['fsw','F1'],['fsw','F2'],['fsw','F3']].forEach(([id,n],i)=>btn(F,id,X[i],39.7,U,n,{ridge:1}));
 [17,39.5,62.3,84.8].forEach((x,i)=>{const g=G();g.add(cy(8.7,1,'#0a0b0b'));const c=k.knob(7.3*q,13*q,{n:22,m:KN,mark:0});k.put(c,cy(5.2,.15,'#2f312f'),0,0,13*q);g.add(c);at(F,g,x,121.2,U-(121.2-48.4)*.1);k.part('enc',g,{turn:1,zoom:7})});
 /* printed zones and outlines */
 const zone=(p,c=ZONE,z=S+.02)=>{const o=k.ext(k.shape(p.map(([x,y])=>[(x-51)*q,(155-y)*q])),.05*q,c,0);o.position.z=z*q;F.add(o)},box=(x0,x1,y0,y1,c='#9da2a2')=>at(F,k.frame((x1-x0)*q,(y1-y0)*q,.06*q,.3*q,1*q,c),(x0+x1)/2,(y0+y1)/2,S+.03),fill=(x0,x1,y0,y1,c)=>at(F,rb(x1-x0,y1-y0,.05,1,c,.0005),(x0+x1)/2,(y0+y1)/2,S+.02);
 zone([[3.4,132.5],[98.7,132.5],[98.7,174.5],[87.4,174.5],[87.4,155.4],[3.4,155.4]]);
 const disp=(x,y,w,h)=>{const g=G();g.add(rb(w,h,.4,.3,'#161a14',.001));k.put(g,rb(w-1,h-1,.06,.2,GLASS,.0005),0,0,.4*q);return at(F,g,x,y,S)};
 const tri=(x,y,d,c=W,s=1.7)=>{const o=k.ext(k.shape(d=='u'?[[-s*q,0],[s*q,0],[0,s*q]]:d=='d'?[[-s*q,0],[0,-s*q],[s*q,0]]:[[0,.9*q],[0,-.9*q],[-1.9*q,0]]),.05*q,c,0);at(F,o,x,y,S+.08)};
 [28.3,60.7,93].forEach((x,i)=>{for(const y of [138.4,148.9]){k.part('sel',disp([13.4,45.4,77.6][i],y,17.8,8.2),{zoom:8});btn(F,'sel',x,y,S,'',{zoom:8})}tri(x,133.9,'u');tri(x,153.5,'d')});
 btn(F,'page',93,165.9,S,'PAGE');
 box(3.4,71,157.7,174.5);[0,1,2,3].forEach(i=>{btn(F,'scene',X[i],165.9,S,'',{zoom:7});tx(F,''+(i+1),X[i]-4,160.4,1.6);tx(F,''+(i+5),X[i]-4,171.6,1.6)});btn(F,'scene',X[4],165.9,S,'SHIFT',{zoom:7});tri(59.6,160.3,'l');tri(59.6,172,'l');at(F,bx(13,2,.05,BLK),36.8,174.5,S+.08);tx(F,'SCENE FILE',36.8,174.4);
 box(73.1,85,157.7,174.5);btn(F,'store',X[5],165.9,S,'STORE');
 const dial=(id,x,y,col,o={})=>{const g=G(),r=o.r||6.4,R=o.R||9.5;g.add(ring(R,r+.5,.12,col));for(let i=0;i<11;i++){const b=(i-5)*Math.PI/6;k.put(g,cy(.42,.05,o.dot||'#f2f4f2',{seg:10}),Math.sin(b)*(R-1.4)*q,Math.cos(b)*(R-1.4)*q,.13*q)}const c=k.knob(r*q,(o.h||14)*q,{n:20,m:KN,mark:0}),h=(o.h||14)*q;k.put(c,k.plate([[-.95,-3.4],[.95,-3.4],[1.05,-2.4],[0,3.6],[-1.05,-2.4]].map(p=>p.map(n=>n*q*(r/6.4))),.012,'#eef0ee',0),0,0,h);k.put(c,k.plate([[-.45,-2.7],[.45,-2.7],[.5,-2],[0,1.6],[-.5,-2]].map(p=>p.map(n=>n*q*(r/6.4))),.004,KN,0),0,0,h+.012);g.add(c);at(F,g,x,y,S);k.part(id,g,{turn:1,zoom:7,...o.p})};
 const RED='#d8352b',GRN='#2f8a4a',BLU='#3f86cf',WHT='#d5d8d2',led=(id,x,y,w=5,h=2)=>{const g=rb(w,h,.5,.2,'#e8ebe9',.002);at(F,g,x,y,S);k.part(id,g,{zoom:4.5});return g},gap=(x,y,w)=>at(F,bx(w,2.2,.05,BLK),x,y,S+.09);
 box(3.4,74.4,175.9,198.1);box(75.5,98.7,175.9,198.1);box(3.4,74.4,199.2,221.4);box(75.5,98.7,199.2,221.4);
 [[14.8,RED],[38.9,GRN],[63,BLU]].forEach(([x,c])=>{dial('gain',x,186.2,c);dial('ped',x,209.3,c)});dial('fvr',87.2,186.2,WHT,{dot:'#50554f'});dial('fvr',87.2,209.3,WHT,{dot:'#50554f'});
 for(const [y,id,t] of [[193.1,'master','MASTER'],[216.1,'mflare','M.FLARE']]){led(id,28.3,y);at(F,bx(.25,y-(y<200?186.2:209.3)-1,.05,W),28.3,(y+(y<200?186.2:209.3)-1)/2,S+.05);at(F,bx(1.2,.25,.05,W),28.9,y<200?186.2:209.3,S+.05);tx(F,t,27.4,y+2.7,1.6)}
 gap(38.9,198.1,8);tx(F,'GAIN',38.9,198);gap(87.2,198.1,9);tx(F,'F.VR1',87.2,198);gap(46,221.4,24);tx(F,'PED/FLARE',42.8,221.3);led('pedled',53.2,220.9);gap(87.2,221.4,9);tx(F,'F.VR2',87.2,221.3);at(F,cy(.6,.1,W),5,201.4,S);
 /* status part */
 {const g=G();g.add(rb(25.6,18.4,.4,.4,'#22251f',.001));for(let b=0;b<2;b++)for(let c=0;c<5;c++)for(let r=0;r<7;r++)k.put(g,rb(1.5,1.5,.12,.2,'#b9b7a6',.0005),((b?1.75:-11.4)+c*2.4)*q,(7.7-r*2.55)*q,.4*q);at(F,g,16,231.3,S);k.part('camno',g,{zoom:5.5})}
 tx(F,'MASTER PED',16.1,243.6);k.part('mpd',disp(16.1,249.9,17.5,8.6),{zoom:5});
 fill(3.4,28.4,255.6,267,'#d9dcda');tx(F,'KNOB\nFREE',7.6,261.2,1.6,S+.14,{color:'#1b1d1d'});btn(F,'free',15.9,261.2,S,'');
 for(const [y0,y1,id,l,r,m] of [[268.4,275.6,'ext','LENS','DGTL','EXT'],[277.2,284.3,'pwr','HEAD PWR','CABLE',''],[285.8,293,'opt','HEAD','CCU','OPT']]){box(3.4,28.4,y0,y1);const y=y0+2.5;led(id,9.4,y,4.6,1.9);led(id,22.6,y,4.6,1.9);tx(F,l,9.4,y+2.9,1.6);tx(F,r,22.6,y+2.9,1.6);if(m)tx(F,m,16,y,2.1)}
 btn(F,'alarm',X[0],299.9,S,'ALARM');btn(F,'prev',X[1],299.9,S,'PREVIEW');
 const seg=(x,y)=>{const g=G();g.add(rb(22,11.6,.4,.4,'#12160f',.001));const s=k.screen(20.4*q,10*q,320,(c,w,h)=>{c.fillStyle='#1d2618';c.fillRect(0,0,w,h);c.strokeStyle='#2c3826';c.lineWidth=h*.085;c.lineCap='round';for(let n=0;n<3;n++){const X0=w*(.1+n*.31),Y=h*.17,a=w*.16,b=h*.32;for(const [p,r,s2,t] of [[0,0,1,0],[1,0,1,1],[1,1,1,2],[0,2,1,2],[0,1,0,2],[0,0,0,1],[0,1,1,1]]){const f=(m,n2)=>[X0+m*a+(2-n2)*w*.014,Y+n2*b],A=f(p,r),B=f(s2,t);c.beginPath();c.moveTo(A[0]+(B[0]-A[0])*.12,A[1]+(B[1]-A[1])*.12);c.lineTo(B[0]-(B[0]-A[0])*.12,B[1]-(B[1]-A[1])*.12);c.stroke()}c.beginPath();c.arc(X0+a+w*.045,Y+2*b,h*.045,0,7);c.fillStyle='#2c3826';c.fill()}});k.put(g,s,0,0,.45*q);return g};
 const small=(id,x,y,l,r,n)=>{const g=G();g.add(ring(4.5,4.1,.1,W));k.put(g,bx(5,3,.12,ZONE),0,-4*q,0);g.add(cy(2.7,4.5,KN,{top:2.5}));k.put(g,bx(.5,1.8,.1,W),0,1.4*q,4.5*q);at(F,g,x,y,S+.04);k.part(id,g,{turn:1,zoom:4.5});tx(F,l,x-3.6,y+5,1.25);tx(F,r,x+3.6,y+5,1.25);tx(F,n,x,y+7.6)};
 if(!J){
  zone([[57.5,223.5],[98.7,223.5],[98.7,308],[57.5,308],[57.5,257.4],[30.5,257.4],[30.5,241.8],[57.5,241.8]]);
  btn(F,'flarec',X[2],232.8,S,'FLARE CONT');btn(F,'fsw',X[3],232.8,S,'F4');btn(F,'full',X[4],232.8,S,'FULL');btn(F,'rel',X[5],232.8,S,'RELATIVE');btn(F,'irisen',X[6],232.8,S,'IRIS/M.PED\nENABLE',{dy:7});btn(F,'auto',X[6],249.5,S,'AUTO');
  {const g=seg();at(F,g,44.1,249.8,S);k.part('irisd',g,{zoom:4.5})}small('range',63.8,249.5,'CLS','OPEN','RANGE');small('sens',77.9,249.5,'±1','±2','SENS');
  dial('mped',41.1,271.2,WHT,{dot:'#50554f',h:10,p:{zoom:5}});tx(F,'MASTER PED',41.1,282.6);
  {const g=G();g.add(k.tube(20.9*q,20.5*q,0,5.3*q,KN));k.put(g,bx(1.6,3.6,.12,W),0,18.6*q,5.3*q);const c=k.tube(17*q,16.6*q,13.6*q,15.4*q,KN);g.add(c);k.put(g,cy(13.6,.2,'#262827'),0,0,14.2*q);k.put(g,cy(.8,.12,W),0,15.1*q,15.4*q);at(F,g,78.1,286.8,S);k.part('iris',g,{turn:1,zoom:6})}tx(F,'IRIS',62,305.2);
  box(30.4,43.2,291.6,307.4);btn(F,'call',X[2],299.7,S,'CALL');
 }else{
  zone([[44.5,223.5],[98.6,223.5],[98.6,307.5],[58.1,307.5],[58.1,292.5],[30.3,292.5],[30.3,242.6],[44.5,242.6]]);
  box(30.2,43.3,223.2,241.6);btn(F,'vrlock',37,232.6,S,'VR LOCK');btn(F,'irisen',50.9,232.6,S,'IRIS/M.PED\nENABLE',{dy:7});btn(F,'auto',93.4,230.5,S,'AUTO');
  {const g=seg();at(F,g,44,249.7,S);k.part('irisd',g,{zoom:4.5})}btn(F,'full',37,261.2,S,'FULL');btn(F,'rel',50.9,261.2,S,'RELATIVE');small('range',37,279.8,'CLS','OPEN','RANGE');small('sens',50.9,279.8,'±1','±2','SENS');
  fill(30.4,43.4,293.4,307.5,'#d9dcda');btn(F,'call',37,299.7,S,'CALL',{ink:'#1b1d1d'});btn(F,'fsw',50.9,299.7,S,'F4');
  for(const s of [1,-1]){const o=k.ext(k.shape([[-.6,0],[.6,0],[.6,13],[2,12.6],[0,18],[-2,12.6],[-.6,13]].map(p=>[p[0]*q,p[1]*q*s])),.05*q,W,0);at(F,o,93.4,268.7-s*12.6,S+.08)}
  at(F,ring(3.6,3.3,.06,W),93.4,303.4,S+.06);tx(F,'PED',93.4,303.6,1.8);tx(F,'IRIS',77.5,302.2);
  const g=G();at(F,g,77.5,268.7,S);
  /* curved plate with the slot, and the stick */
  g.add(k.plate([[-12.2,-30.5],[12.2,-30.5],[12.2,-12.7],[17.8,-4.8],[17.8,4.8],[12.2,12.7],[12.2,30.5],[-12.2,30.5],[-12.2,12.7],[-17.8,4.8],[-17.8,-4.8],[-12.2,-12.7]].map(p=>p.map(n=>n*q)),1.6*q,KN,.01));
  const R=43.9,zc=12.2-R,arc=(w,t0,t1,r,m,x)=>{const p=[],n=24;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;p.push([Math.cos(t)*r+zc,Math.sin(t)*r])}p.push([.6,Math.sin(t1)*r],[.6,Math.sin(t0)*r]);const o=k.ext(k.shape(p.map(([z,y])=>[-z*q,y*q])),w*q,m,.004);o.rotation.y=Math.PI/2;o.position.x=(x-w/2)*q;return o},H=Math.asin(30.3/R);
  g.add(arc(24.2,-H,H,R,k.mat('#26282a',{roughness:.6}),0));g.add(arc(8.2,-.62,.62,R+.12,'#050505',0));
  for(const y of [20.9,17,-17,-20.9])for(const x of [-6.5,6.5]){const t=Math.asin(y/R),l=bx(5,.4,.2,W);l.rotation.x=-t;k.put(g,l,x*q,y*q,(Math.cos(t)*R+zc+.1)*q)}
  const s=G();s.add(cy(2.2,6,NI));k.put(s,cy(6,3.6,KN),0,0,5*q);k.put(s,k.knob(15*q,9.7*q,{n:60,m:KN,mark:0}),0,0,8.6*q);k.put(s,cy(11.5,5,KN),0,0,18.2*q);
  const hd=k.mesh(new T.LatheGeometry([[0,0],[15,0],[16.9,24.6],[17,28],[15.4,29.6],[13,29.6],[13,29],[10,29],[10,29.4],[0,29.4]].map(p=>new T.Vector2(p[0]*q,p[1]*q)),56),KN);hd.geometry.rotateX(Math.PI/2);hd.material=hd.material.clone();hd.material.side=T.DoubleSide;k.put(s,hd,0,0,23*q);k.put(s,ring(17.12,16.6,.4,'#0a0b0b'),0,0,46.6*q);
  for(let i=0;i<7;i++){const b=i/7*Math.PI*2;k.put(s,cy(.65,.1,W,{seg:12}),Math.sin(b)*11.5*q,Math.cos(b)*11.5*q,52.05*q)}k.put(s,cy(6.3,.08,'#2a2c2c'),0,0,52.4*q);k.put(g,s,0,0,10*q);k.part('joy',g,{zoom:7,at:[0,0,60*q]})}
 /* connectors on the step at the back; seen from behind, LAN is on the left */
 {const top=k.face(null,'top',0,(155-80.6)*q,0),C=G();C.rotation.z=Math.PI;top.add(C);const c=(o,x,z,h=0)=>k.put(C,o,-(x-51)*q,z*q,h*q),t=(s,x,z,h=1.7,o={})=>c(k.text(s,{h:h*q,color:'#24292b',...o}),x,z,.12),scr=(x,z,m)=>{const g=G();g.add(cy(2.7,1,m,{top:2.4}));for(const r of [0,1]){const b=bx(3.2,.7,.12,'#111');b.rotation.z=r*Math.PI/2;b.position.z=q;g.add(b)}c(g,x,z)};
  const g=G();g.add(k.tube(11.2*q,10.8*q,8.6*q,1.6*q,BLK));g.add(cy(8.6,.3,'#050606'));const j=k.rj45();j.scale.setScalar(.92);k.put(g,j,0,0,.3*q);const tab=k.ext((()=>{const s=new T.Shape;s.absellipse(0,0,4.8*q,2.6*q,0,Math.PI*2);return s})(),2.6*q,NI,.01);k.put(g,tab,0,-12.4*q,1.2*q);k.put(g,k.text('PUSH',{h:1.6*q,color:'#5d6466'}),0,-12.4*q,3.9*q);c(g,82.4,-46.4);k.part('lan',g,{zoom:5});scr(92.6,-37,BLK);scr(72.6,-56,BLK);
  for(const [x,z] of [[0,1.6],[-2,-1.4],[2,-1.4]])c(k.frame(1.9*q,1.5*q,.05*q,.3*q,.1*q,'#24292b'),94.5+x,-58.5+z,.05);c(bx(4,.25,.05,'#24292b'),94.5,-58.4,.05);c(bx(.25,1.4,.05,'#24292b'),94.5,-58,.05);
  const m=G();m.add(rb(17.6,17.6,1.4,1,NI));for(const x of [-1,1])for(const y of [-1,1])k.put(m,cy(1.5,.8,'#c5c9c8'),x*6.6*q,y*6.6*q,1.4*q);m.add(k.tube(7.4*q,7.3*q,6*q,10*q,NI));k.put(m,cy(6,.3,BLK),0,0,3*q);k.put(m,bx(1.6,.9,6,NI),0,5.8*q,6*q);for(let i=0;i<8;i++){const b=i/7*Math.PI*2;k.put(m,cy(.45,3.4,GOLD,{seg:10}),i<7?Math.sin(b)*3.7*q:0,i<7?Math.cos(b)*3.7*q:0,3*q)}c(m,58.5,-48.7);k.part('cmd',m,{zoom:4.6});t('COMMAND',60.5,-59.6);
  const s=G();s.add(k.frame(8.4*q,4*q,.4*q,.5*q,.2*q,NI));s.add(bx(7.4,3,.2,'#1d2022'));k.put(s,bx(3,2.6,1.2,'#e4e5e0'),0,0,.6*q);c(s,58.5,-34.3);k.part('net',s,{zoom:4});t('ICCP',63.7,-37.6);t('ARC',58.5,-37.6);t('ETHER',52.6,-37.6);
  for(const [id,z,male] of [['ext1',-38,1],['ext2',-52.6,0]]){const e=G();e.add(rb(28.4,12.4,1,.6,NI));const p=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2-1.8,-h/2],[-w/2+1.8,-h/2]].map(a=>a.map(n=>n*q));e.add(k.plate(p(25.4,8.8),5*q,NI,.02));const inn=k.plate(p(23.6,7.4),.3*q,male?'#20231f':'#0d0e0e',.002);k.put(e,inn,0,0,5*q);for(let i=0;i<15;i++){const u=i<8,x=((u?i:i-8)-(u?3.5:3))*2.75;k.put(e,cy(u||1?.5:.5,male?.9:.12,male?GOLD:'#000000',{seg:10}),x*q,(u?1.5:-1.4)*q,5.3*q);if(!male)k.put(e,ring(.75,.5,.1,'#54585a'),x*q,(u?1.5:-1.4)*q,5.3*q)}for(const x of [-1,1]){k.put(e,cy(2.5,3.4,'#c3c7c6',{seg:6}),x*16.8*q,0,0);k.put(e,cy(1.4,.1,'#2a2e2f'),x*16.8*q,0,3.4*q)}c(e,26,z);k.part(id,e,{zoom:4.6})}
  t('EXT-1',45.4,-42.6);t('EXT-2',45.4,-56.9);t('(PREVIEW)',45.4,-59.4,1.6)}
};
