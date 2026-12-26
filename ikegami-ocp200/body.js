/* OCP-200 in millimetres from the external views (manual pages 6 and 7): 102 wide, 354 high with the mounting plates, 64.2 behind the back of the plates, 18.4 (VR) or 65 (joystick) in front.
   Colors: photo of the joystick type in the HDK-79EC catalogue (page 6) and in the manual (page 24).
   Scale: 1 unit = 30 mm. x from the left edge, y downward from the top of the body (310 high), z from the back of the mounting plates. */
window.OCP_BODY=(k,v)=>{
 const T=k.T,q=1/30,J=v=='joy',G=()=>new T.Group,F=k.face(null,'left');
 const at=(f,o,x,y,z=0)=>k.put(f,o,(x-51)*q,(155-y)*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.004)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m);
 const TOPC=k.mat('#1c1e1f',{roughness:.62}),BLK=k.mat('#121312',{roughness:.6}),ZONE='#2f3132',DK='#151718',SKY='#3f8cc4',TQ='#33a08f',PLATE=k.mat('#1f2122',{roughness:.62}),FR=k.mat('#1f201d',{roughness:.6}),ALU=k.mat('#b3b6b6',{metalness:.55,roughness:.42}),CAP=k.mat('#e3e0dd',{roughness:.5}),KN=k.mat('#1b1c1c',{roughness:.7}),W='#e6e9e7',GLASS='#26301f',NI=k.mat('#a5a9a8',{metalness:.75,roughness:.32}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3});
 const S=2.4,U=9.8;/* height of the lower and upper part of the front */
 const tx=(f,s,x,y,h=1.75,z=S+.12,o={})=>at(f,k.text(s,{h:h*q,...o}),x,y,z);
 const prof=(p,w,m,x0)=>{const o=k.ext(k.shape(p.map(([z,y])=>[-z*q,(155-y)*q])),w*q,m,.008);o.rotation.y=Math.PI/2;o.position.x=(x0-51)*q;F.add(o);return o};
 /* front housing: high part, slope with the screen, low part */
 const mid=[[-13,0],[U,0],[U,45.7],[-2.4,45.7],[-2.4,128.7],[S,128.7],[S,310],[-13,310]];prof(mid,102,BLK,0);
 for(const x of [0,100.6])prof([[-13,45.7],[U,45.7],[S,128.7],[-13,128.7]],1.4,BLK,x);
 at(F,rb(98.8,45.2,.12,.6,TOPC,.001),52.4,22.9,U-.02);
 const a=Math.atan2(U-S,83),L=G();L.rotation.x=a;at(F,L,51,45.7,U);const sl=(o,x,y,z=0)=>k.put(L,o,(x-51)*q,-(y-45.7)/Math.cos(a)*q,z*q);
 {const s=new T.Shape,r=(p,l)=>{l.forEach(([x,y],i)=>p[i?'lineTo':'moveTo']((x-51)*q,-(y-45.7)/Math.cos(a)*q));p.closePath()};r(s,[[0,45.7],[0,128.7],[102,128.7],[102,45.7]]);const h=new T.Path;r(h,[[6.2,49],[95,49],[95,110.4],[6.2,110.4]]);s.holes.push(h);const p=k.ext(s,1.2*q,BLK,.003);p.position.z=-1.2*q;L.add(p);
  /* sunken frame around the screen */
  const O=[[6.2,49],[95,49],[95,110.4],[6.2,110.4]],I=[[14.2,51.9],[87.6,51.9],[87.6,107.2],[14.2,107.2]],P=([x,y],z)=>[(x-51)*q,-(y-45.7)/Math.cos(a)*q,z*q],V=[];for(let i=0;i<4;i++){const n=(i+1)%4,A=P(O[i],-.1),B=P(O[n],-.1),C=P(I[n],-4),D=P(I[i],-4);V.push(...A,...D,...B,...B,...D,...C)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const m=k.mesh(g,FR);m.material=m.material.clone();m.material.side=T.DoubleSide;L.add(m);
  const g2=G();sl(g2,50.9,79.5,-4);g2.add(k.box(73.8*q,55.8*q,.01,'#050606'));k.put(g2,k.screen(72.6*q,54.5*q,1280,(c,w,h,st)=>LCD.draw(c,w,h,st.els)),0,0,.012);k.part('lcd',g2,{zoom:5.6,el:0});L.updateMatrixWorld()}
 /* mounting plates, bent and screwed to the body */
 for(const s of [0,1]){const y0=s?310:-22,sh=new T.Shape;[[0,y0],[102,y0],[102,y0+22],[0,y0+22]].forEach(([x,y],i)=>sh[i?'lineTo':'moveTo']((x-51)*q,(155-y)*q));sh.closePath();const h=new T.Path;h.absarc(0,(155-(s?321:-11))*q,2.5*q,0,Math.PI*2);sh.holes.push(h);const g=G(),p=k.ext(sh,2*q,PLATE,.006);g.add(p);at(g,ring(5,2.5,.12,'#1f201f'),51,s?321:-11,2);
  const lip=bx(102,1.4,15,PLATE);at(g,lip,51,s?310.7:-.7,-5.5);F.add(g);k.part('mount',g,{at:[0,(155-(s?321:-11))*q,2*q],zoom:9});
  const E=k.face(null,s?'bottom':'top',0,(155-(s?311.4:-1.4))*q,0);for(const x of [15,89.5,27.7,77.5]){const c=G();c.add(cy(2.9,1.1,'#8d9191',{top:2.5}));for(const r of [0,1]){const b=bx(3.2,.8,.2,'#1a1b1b');b.rotation.z=r*Math.PI/2;b.position.z=1.1*q;c.add(b)}k.put(E,c,(x-51)*q,(s?-9.2:9.2)*q,0)}}
 /* rear boxes */
 prof([[-26.6,2],[-13,2],[-13,81.5],[-26.6,81.5]],100.6,ALU,.7);prof([[-61.6,80.7],[-13,80.7],[-13,308.6],[-54,308.6],[-64.2,297],[-64.2,87.5],[-61.6,87.5]],100.6,ALU,.7);
 for(const [side,x] of [['front',.6],['rear',101.4]]){const f=k.face(null,side,(x-51)*q,0,0),d=side=='front'?1:-1;for(const [y,z] of [[6.6,-17.3],[87.3,-43.4],[302,-30.9]]){const c=G();c.add(cy(3,.8,NI,{top:2.7}));for(const r of [0,1]){const b=bx(3.6,.8,.15,'#26292a');b.rotation.z=r*Math.PI/2;b.position.z=.8*q;c.add(b)}k.put(f,c,d*z*q,(155-y)*q,0)}for(const y of [3.1,146.6,307]){const c=G();c.add(cy(1.9,.7,NI,{top:1.7}));for(const r of [0,1]){const b=bx(2.2,.55,.12,'#26292a');b.rotation.z=r*Math.PI/2;b.position.z=.7*q;c.add(b)}k.put(f,c,d*-1.9*q,(155-y)*q,side=='front'?-.6*q*0:0)}}

 /* blue strip along the left edge */
 for(const [y0,y1,z] of [[0,45.7,U],[128.7,310,S]])at(F,rb(2.7,y1-y0,.12,.2,SKY,.0005),1.45,(y0+y1)/2,z-.02);
 sl(rb(2.7,Math.hypot(83,U-S),.12,.2,SKY,.0005),1.45,87.2,.02);
 /* controls */
 const btn=(f,id,x,y,z,label,o={})=>{const g=G();g.add(rb(8.4,8.4,.5,.5,'#080909',.001));const c=rb(6.9,6.9,1.7,.7,o.m||CAP,.012);c.position.z=.1*q;g.add(c);if(o.in)k.put(g,k.text(o.in,{h:2.1*q,color:'#33373a',w:400}),0,0,1.82*q);if(o.tri)k.put(g,o.tri(),0,0,1.82*q);at(f,g,x,y,z);if(label)tx(f,label,x,y+(o.dy||-5.6),o.h||1.75,z+.3,{color:o.ink||W});k.part(id,g,{press:1,zoom:o.zoom||5.5});return g};
 const area=(x0,x1,y0,y1,c,z=S)=>at(F,rb(x1-x0,y1-y0,.05,.15,c,.0005),(x0+x1)/2,(y0+y1)/2,z+.02),ln=(x0,y0,x1,y1,w=.3,c=W,z=S+.26)=>{const L2=Math.hypot(x1-x0,y1-y0),o=bx(L2,w,.05,c);o.rotation.z=-Math.atan2(y1-y0,x1-x0);at(F,o,(x0+x1)/2,(y0+y1)/2,z)};
 const TX=[13.8,26.1,38.4,51,63.3,75.8,88.4];
 /* upper part */
 area(3,69.9,.4,5.9,SKY,U+.1);tx(F,'Ikegami',15.7,2.9,4.6,U+.3,{w:600,color:'#16191b'});tx(F,'O C P - 2 0 0',57.8,3,2.6,U+.3,{color:'#16191b'});
 area(82,94.8,.4,18.2,TQ,U+.1);area(69.7,101.6,18.4,30.4,'#2c2f30',U+.1);
 btn(F,'campwr',TX[0],13.7,U,'CAM PWR',{dy:-5.9});btn(F,'vfpwr',TX[1],13.7,U,'VF PWR',{in:'OFF',dy:-5.9});btn(F,'pmind',TX[5],13.7,U,'PM IND\n/PAGE',{dy:-7.3});btn(F,'enable',TX[6],13.7,U,'PANEL\nENABLE',{dy:-7.3,ink:'#16191b'});
 {const g=G();at(g,rb(36.5,7.2,1.2,.6,FR),51.9,11.6,U);at(g,rb(6.2,3,1.2,.8,FR),38.6,8.4,U+1);for(const x of [64.4,65.4,66.4])at(g,bx(.35,3.4,.15,'#0b0c0c'),x,11.5,U+1.25);F.add(g);k.part('card',g,{at:[0,(155-11.6)*q,(U+1)*q],zoom:5})}
 [['std','STANDARD'],['cap','CAP'],['bars','BARS'],['cal','CAL'],['awb','AWB','AWB'],['abb','ABB','ABB']].forEach(([id,n,i],j)=>btn(F,id,TX[j+1],25.9,U,n,{in:i}));
 [['info','INFO','I'],['ope','OPE','O'],['setup','SETUP','S'],['mainte','MAINTE','M'],['user','USER','U'],['wfm','WFM/PM','W']].forEach(([id,n,i],j)=>btn(F,id,TX[j+1],37.9,U,n,{in:i}));
 {const g=G();for(let i=0;i<3;i++)at(g,rb(5.4,3,.6,.2,['#d9cfcc','#dcd8c4','#e4e2dc'][i],.003),13.6,30.1+i*3.4,U);at(g,rb(6.2,10.8,.2,.2,'#0c0d0d',.0005),13.6,33.5,U-.02);F.add(g);k.part('tally',g,{at:[(13.6-51)*q,(155-33.5)*q,U*q],zoom:5})}tx(F,'TALLY',13.6,26,1.75,U+.3);
 [17,39.7,62.2,85].forEach((x,i)=>{const g=G();g.add(cy(7.4,1,'#0a0b0b'));const c=k.knob(6.7*q,12.6*q,{n:22,m:KN,mark:0});k.put(c,cy(4.6,.15,'#6c6e70'),0,0,12.6*q);k.put(c,bx(1.2,1.2,.1,W),0,5.7*q,12.6*q);g.add(c);at(F,g,x,119.2,U-(119.2-45.7)/83*(U-S)-.6);k.part('enc',g,{turn:1,zoom:7})});
 /* printed fields: gray, black behind the paint knobs, dark at the lower left */
 const LX=J?32.1:29.8;area(3,101.6,131,174,ZONE);area(70.5,83.1,154,174,'#0a0b0b',S+.09);area(3,101.6,174.2,222.1,'#0a0b0b');area(3,101.6,222.4,309.6,DK);
 if(J)area(32.2,101.6,222.4,309.6,ZONE,S+.09);else{area(33.3,101.6,222.4,240.3,ZONE,S+.09);area(56.1,101.6,240.3,309.6,ZONE,S+.09)}
 const box=(x0,x1,y0,y1,c='#9da2a2')=>at(F,k.frame((x1-x0)*q,(y1-y0)*q,.06*q,.2*q,.4*q,c),(x0+x1)/2,(y0+y1)/2,S+.26);
 const disp=(x,y,w,h,n)=>{const g=G();g.add(rb(w,h,.4,.3,'#161a14',.001));k.put(g,rb(w-.8,h-.8,.06,.2,GLASS,.0005),0,0,.4*q);if(n)for(let i=0;i<4;i++)k.put(g,rb(2.4,3.8,.05,.1,'#38422c',.0005),(-6.7+i*4.5)*q,.7*q,.47*q);return at(F,g,x,y,S)};
 const tri=(d,c='#24282b')=>()=>k.ext(k.shape((d=='u'?[[-1.6,-2],[1.6,-2],[0,2]]:d=='d'?[[-1.6,2],[0,-2],[1.6,2]]:[[2,1.5],[-2,0],[2,-1.5]]).map(p=>p.map(n=>n*q))),.05*q,c,0);
 for(const [xd,xb] of [[16.4,30],[47.3,61.1],[78.4,92]])for(const [y,d] of [[137.9,'u'],[148.3,'d']]){k.part('sel',disp(xd,y,17.4,8.6,1),{zoom:8});btn(F,'sel',xb,y,S,'',{zoom:8,tri:tri(d)})}
 box(3.2,70.4,155,174);[12,25.1,38.1,50.9].forEach((x,i)=>{btn(F,'scene',x,165.9,S,'',{zoom:7});tx(F,''+(i+1),x,159.7,2.1);tx(F,''+(i+5),x,172.1,2.1)});btn(F,'scene',64,165.9,S,'SHIFT',{zoom:7,tri:tri('l'),dy:-6.2});tx(F,'SCENE FILE',38.1,156.9);
 for(const y of [159.3,172.3]){const o=k.ext(k.shape([[1.7,1.1],[-1.7,0],[1.7,-1.1]].map(p=>p.map(n=>n*q))),.05*q,W,0);at(F,o,57.9,y,S+.26)}
 btn(F,J?'plock':'flarec',76.9,165.9,S,J?'PAINT\nLOCK':'FLARE\nCONT',{dy:-7.7,h:1.7});btn(F,'next',90,165.9,S,'NEXT',{tri:tri('u'),dy:-6.2});
 /* knobs with eleven printed lines */
 const ticks=(x,y,r0,r1,w=.4,c=W,deg=30)=>{for(let i=-5;i<=5;i++){const a=i*deg*Math.PI/180;ln(x+Math.sin(a)*r0,y-Math.cos(a)*r0,x+Math.sin(a)*r1,y-Math.cos(a)*r1,w,c)}};
 const arrow=(m,r,z,c,l)=>{const o=k.plate([[-l*.21,-l*.42],[l*.21,-l*.42],[0,l*.58]].map(p=>p.map(n=>n*q)),.01,c,0);k.put(m,o,0,0,z)};
 const dial=(id,x,y,col,o={})=>{const g=G(),h=13.6*q,c=k.knob(7*q,h,{n:22,m:KN,mark:0});ticks(x,y,7.4,8.7);k.put(c,cy(5,.25,col||'#1f2020'),0,0,h);arrow(c,0,h+.25*q,'#f1f2f0',7.2);g.add(c);at(F,g,x,y,S);k.part(id,g,{turn:1,zoom:7,...o});return g};
 const RED=k.mat('#a01c14',{roughness:.5}),GRN=k.mat('#2a6b5a',{roughness:.5}),BLU=k.mat('#1d4596',{roughness:.5});
 const led=(id,x,y,w=4.9,h=2.2)=>{const g=rb(w,h,.5,.2,'#e8ebe9',.002);at(F,g,x,y,S);k.part(id,g,{zoom:4.5});return g};
 [[15,RED],[39,GRN],[63,BLU]].forEach(([x,c])=>{dial('gain',x,186.5,c);dial('ped',x,209.5,c)});
 for(const [id,y,a,b] of [['knee',186.5,'KNEE PT','SLOPE'],['dtl',209.5,'DTL','GAMMA']]){const g=G(),x=87;ticks(x,y,8.2,9.6);g.add(k.knob(7.8*q,6*q,{n:26,m:KN,mark:0}));k.put(g,cy(6.5,.1,'#2c2e2f'),0,0,6*q);const c=k.knob(4.9*q,7.6*q,{n:18,m:BLK,mark:0});k.put(g,c,0,0,6*q);k.put(g,cy(3.2,.15,'#6c6e70'),0,0,13.6*q);arrow(g,0,13.76*q,'#f1f2f0',3.6);k.put(g,bx(.4,3,.1,W),0,5.9*q,6.1*q);at(F,g,x,y,S);k.part(id,g,{turn:1,zoom:7});const yt=y-11.2;tx(F,a,x-(a.length>4?10.6:7),yt,1.7);tx(F,b,x+8.4,yt,1.7);ln(x-3.2,yt,x-1.3,yt);ln(x+1.3,yt,x+3.2,yt);at(F,ring(1.3,1,.06,W),x,yt,S+.26);ln(x,yt+1,x,yt+3)}
 ln(10.6,176.4,34,176.4,.5);tx(F,'GAIN',39,176.4,1.9);ln(43.2,176.4,67,176.4,.5);
 ln(10.6,199.3,30.5,199.3,.5);tx(F,'PED / FLARE',40.8,199.3,1.9);led('pedled',53.9,199.4);ln(57.2,199.3,67,199.3,.5);
 ln(38.8,217.2,38.8,219.2,.5);ln(38.8,219.9,42.2,219.9,.5);led('mflare',45.3,220);tx(F,'M.FLARE',55.4,220,1.9);
 /* status part */
 {const g=G();g.add(rb(25.8,17.9,.4,.4,'#8d8984',.001));for(let b=0;b<2;b++)for(let c=0;c<5;c++)for(let r=0;r<7;r++)k.put(g,cy(1.05,.1,'#c3bdb4',{seg:14}),((b?1.9:-11.2)+c*2.45)*q,(7.1-r*2.36)*q,.4*q);k.put(g,bx(.25,17.9,.1,'#5d5a56'),0,0,.42*q);at(F,g,19.4,231.4,S);k.part('camno',g,{zoom:5.5})}
 if(J)tx(F,'MASTER PED',19.5,243.2,1.9);k.part('mpd',disp(19.5,250.4,17.7,8.7),{zoom:5});
 area(3,LX,J?256.5:257.2,268.5,TQ,S+.18);tx(F,'KNOB\nFREE',10.4,262.7,1.9,S+.32,{color:'#16191b'});btn(F,'free',19.5,262.8,S,'');
 tx(F,'HEAD POWER',19.5,270.5,1.8);led('pwr',19.5,273.6);for(const [y,t] of [[276.6,'OPT'],[285.4,'CABLE']]){ln(9.4,y,t=='OPT'?15.6:14.6,y,.4);tx(F,t,19.5,y,1.8);ln(t=='OPT'?23.4:24.4,y,29.6,y,.4)}
 tx(F,'HEAD',13.4,279.5,1.6);tx(F,'CCU',25.4,279.5,1.6);led('opt',13.4,282.5);led('opt',25.4,282.5);tx(F,'OPEN',13.4,288.5,1.6);tx(F,'SHORT',25.4,288.5,1.6);led('cable',13.4,291.4);led('cable',25.4,291.4);
 btn(F,'alarm',19.5,301.5,S,'ALARM');
 const seg=(x,y)=>{const g=G();g.add(rb(21.2,11.2,.4,.4,'#12160f',.001));const s=k.screen(20.4*q,10.4*q,320,(c,w,h)=>{c.fillStyle='#1d2618';c.fillRect(0,0,w,h);c.strokeStyle='#33422c';c.lineWidth=h*.085;c.lineCap='round';for(let n=0;n<3;n++){const X0=w*(.08+n*.335),Y=h*.14,a=w*.16,b=h*.35;for(const [p,r,s2,t] of [[0,0,1,0],[1,0,1,1],[1,1,1,2],[0,2,1,2],[0,1,0,2],[0,0,0,1],[0,1,1,1]]){const f=(m,n2)=>[X0+m*a+(2-n2)*w*.018,Y+n2*b],A=f(p,r),B=f(s2,t);c.beginPath();c.moveTo(A[0]+(B[0]-A[0])*.12,A[1]+(B[1]-A[1])*.12);c.lineTo(B[0]-(B[0]-A[0])*.12,B[1]-(B[1]-A[1])*.12);c.stroke()}c.beginPath();c.arc(X0+a+w*.045,Y+2*b,h*.045,0,7);c.fillStyle='#33422c';c.fill()}});k.put(g,s,0,0,.45*q);return at(F,g,x,y,S)};
 const small=(id,x,y,l,r,n)=>{const g=G(),A=Math.PI*.78;const o=k.ext((()=>{const s=new T.Shape;s.absarc(0,0,5.1*q,Math.PI/2+A,Math.PI/2-A,true);s.absarc(0,0,4.7*q,Math.PI/2-A,Math.PI/2+A,false);return s})(),.06*q,W,0);g.add(o);for(const d of [1,-1]){const h=k.ext(k.shape([[0,1],[0,-1],[2.2*d,-.1]].map(p=>p.map(n=>n*q))),.06*q,W,0);h.rotation.z=d*-.9;k.put(g,h,d*4*q,-3.4*q,0)}g.add(cy(3.5,4,KN,{top:3.3}));k.put(g,bx(.5,2,.1,W),0,1.6*q,4*q);at(F,g,x,y,S+.26);k.part(id,g,{turn:1,zoom:4.5});tx(F,l,x-3,y+5.8,1.25);tx(F,r,x+3.7,y+5.8,1.25);tx(F,n,x,y-7.2,1.8)};
 k.part('irisd',seg(45.9,J?231.3:231.6),{zoom:4.5});
 if(!J){
  btn(F,'full',65.5,231.5,S,'FULL');btn(F,'rel',78.5,231.5,S,'RELATIVE');tx(F,'LENS EXT',93.4,228.6,1.75);led('ext',93.3,231.6);
  small('range',65.5,247.4,'CLS','OPEN','RANGE');small('sens',78.4,247.4,'±1','±2','SENS');btn(F,'auto',93.4,247.4,S,'AUTO');
  tx(F,'MASTER PED',41.5,250.6,1.9);dial('mped',41.5,262.9,null,{zoom:5});btn(F,'prev',41.6,282.4,S,'PREVIEW');
  area(33.5,49.5,290.3,309.6,TQ,S+.18);btn(F,'call',41.6,301.5,S,'CALL',{ink:'#16191b'});
  tx(F,'IRIS',77.7,265.3,1.9);const X=78,Y=288;ticks(X,Y,18.2,20.8,.6,W,32);ln(X,266.8,X,270,.6);
  const g=G();g.add(cy(18,2.4,KN,{top:17}));k.put(g,bx(.6,2.8,.1,W),0,16.2*q,2.4*q);const c=k.knob(15.2*q,13.4*q,{n:54,m:KN,mark:0});k.put(g,c,0,0,2.4*q);k.put(g,cy(12,.2,'#2b2d2e'),0,0,15.8*q);k.put(g,bx(.6,12.3,.12,W),0,5.9*q,16*q);at(F,g,X,Y,S);k.part('iris',g,{turn:1,zoom:6});
 }else{
  tx(F,'LENS EXT',44,243.2,1.75);led('ext',44,246.4);btn(F,'auto',93.6,230.4,S,'AUTO');btn(F,'full',38.1,259.2,S,'FULL');btn(F,'rel',50.5,259.2,S,'RELATIVE');
  small('range',38.2,278.1,'CLS','OPEN','RANGE');small('sens',50.3,278.1,'±1','±2','SENS');
  area(32.3,45.3,286.7,309.6,TQ,S+.18);btn(F,'call',38.1,301.2,S,'CALL',{ink:'#16191b'});area(45.5,59.2,286.7,309.6,DK,S+.18);btn(F,'prev',52.3,301.2,S,'PREVIEW');
  for(const s of [1,-1]){const o=k.ext(k.shape([[-1,0],[1,0],[1,10.6],[2.1,10.6],[0,17.7],[-2.1,10.6],[-1,10.6]].map(p=>[p[0]*q,p[1]*q*s])),.05*q,W,0);at(F,o,93.4,268.3-s*12.6,S+.26)}
  tx(F,'PED',93.4,304.3,1.9);{const A=Math.PI*.62,o=k.ext((()=>{const s=new T.Shape;s.absarc(0,0,4.6*q,Math.PI/2+A,Math.PI/2-A,true);s.absarc(0,0,4.2*q,Math.PI/2-A,Math.PI/2+A,false);return s})(),.06*q,W,0);at(F,o,93.4,304.7,S+.26)}tx(F,'IRIS',98.2,268.2,1.7);
  const g=G();at(F,g,77.3,268.2,S);
  /* curved plate with the slot, and the stick */
  g.add(k.plate([[-12.2,-30.5],[12.2,-30.5],[12.2,-12.7],[17.8,-4.8],[17.8,4.8],[12.2,12.7],[12.2,30.5],[-12.2,30.5],[-12.2,12.7],[-17.8,4.8],[-17.8,-4.8],[-12.2,-12.7]].map(p=>p.map(n=>n*q)),1.6*q,KN,.01));
  const R=43.9,zc=12.2-R,arc=(w,t0,t1,r,m,x)=>{const p=[],n=24;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;p.push([Math.cos(t)*r+zc,Math.sin(t)*r])}p.push([.6,Math.sin(t1)*r],[.6,Math.sin(t0)*r]);const o=k.ext(k.shape(p.map(([z,y])=>[-z*q,y*q])),w*q,m,.004);o.rotation.y=Math.PI/2;o.position.x=(x-w/2)*q;return o},H=Math.asin(30.3/R);
  g.add(arc(24.2,-H,H,R,k.mat('#26282a',{roughness:.6}),0));g.add(arc(8.2,-.62,.62,R+.12,'#050505',0));
  for(const y of [21,17.1,-17.1,-21])for(const x of [-6.5,6.5]){const t=Math.asin(y/R),l=bx(5,.4,.2,W);l.rotation.x=-t;k.put(g,l,x*q,y*q,(Math.cos(t)*R+zc+.1)*q)}
  const s=G();s.add(cy(2.2,6,NI));k.put(s,cy(6,3.6,KN),0,0,5*q);k.put(s,k.knob(15*q,9.7*q,{n:60,m:KN,mark:0}),0,0,8.6*q);k.put(s,cy(11.5,5,KN),0,0,18.2*q);
  const hd=k.mesh(new T.LatheGeometry([[0,0],[15,0],[16.9,24.6],[17,28],[15.4,29.6],[13,29.6],[13,29],[10,29],[10,29.4],[0,29.4]].map(p=>new T.Vector2(p[0]*q,p[1]*q)),56),KN);hd.geometry.rotateX(Math.PI/2);hd.material=hd.material.clone();hd.material.side=T.DoubleSide;k.put(s,hd,0,0,23*q);k.put(s,ring(17.12,16.6,.4,'#0a0b0b'),0,0,46.6*q);
  for(let i=0;i<7;i++){const b=i/7*Math.PI*2;k.put(s,cy(.65,.1,W,{seg:12}),Math.sin(b)*11.5*q,Math.cos(b)*11.5*q,52.05*q)}k.put(s,cy(6.3,.08,'#2a2c2c'),0,0,52.4*q);k.put(g,s,0,0,10*q);k.part('joy',g,{zoom:7,at:[0,0,60*q]})}
 /* connectors on the step at the back. Seen from behind the panel, the EXT connectors are on the left (page 21) */
 {const top=k.face(null,'top',0,(155-80.6)*q,0),C=G();C.rotation.z=Math.PI;top.add(C);const c=(o,x,z,h=0)=>k.put(C,o,-(x-51)*q,z*q,h*q),INK='#24292b',t=(s,x,z,h=1.9)=>c(k.text(s,{h:h*q,color:INK,w:600}),x,z,.12);
  for(const x of [94.6,7])for(const z of [-56.8,-33.2]){const g=G();g.add(cy(2.9,1,NI,{top:2.6}));for(const r of [0,1]){const b=bx(3.4,.7,.12,'#26292a');b.rotation.z=r*Math.PI/2;b.position.z=q;g.add(b)}c(g,x,z)}
  /* D-sub sockets: 9 pins and 15 pins */
  const dsub=(id,x,z,w,h,n1,W1,H1,sx)=>{const e=G();e.add(rb(w,h,1,.5,NI));const p=(a,b)=>[[-a/2,b/2],[a/2,b/2],[a/2-1.6,-b/2],[-a/2+1.6,-b/2]].map(v=>v.map(n=>n*q));e.add(k.plate(p(W1,H1),5*q,NI,.02));k.put(e,k.plate(p(W1-1.8,H1-1.5),.3*q,'#0d0e0e',.002),0,0,5*q);for(let i=0;i<n1*2-1;i++){const u=i<n1,xx=((u?i:i-n1)-(u?(n1-1)/2:(n1-2)/2))*2.75,yy=u?1.4:-1.4;k.put(e,ring(.75,.5,.1,'#7a7e80'),xx*q,yy*q,5.3*q);k.put(e,cy(.5,.06,'#000000',{seg:10}),xx*q,yy*q,5.3*q)}for(const s of [-1,1]){k.put(e,cy(2.4,3.4,'#c3c7c6',{seg:6}),s*sx*q,0,0);k.put(e,cy(1.3,.1,'#2a2e2f'),s*sx*q,0,3.4*q)}c(e,x,z);k.part(id,e,{zoom:4.6})};
  dsub('ext1',70.7,-38.2,21,13.2,5,17,8.4,12.7);dsub('ext2',70.7,-53,29.3,13.6,8,25,8.8,17.5);t('EXT-1',92.4,-43.4);t('EXT-2 (PREVIEW)',70.7,-61.4);
  {const g=G();for(const x of [48.8,40.4]){const r=G();r.add(cy(3.6,.7,NI));r.add(cy(2.9,1.5,'#d8dad6'));k.put(r,ring(2,1.7,.1,'#33383a'),0,0,1.5*q);const a=k.ext(k.shape([[-1,-1],[1,-1],[0,1.5]].map(p=>p.map(n=>n*q))),.12*q,'#33383a',0);k.put(r,a,0,0,1.5*q);k.put(g,r,-(x-44.6)*q,0,0)}c(g,44.6,-37.9);k.part('id',g,{zoom:4})}t('ID',44.6,-43.4);
  {const s=G();s.add(k.frame(4.6*q,7*q,.3*q,.4*q,.2*q,NI));s.add(bx(4,6.4,.2,'#1d2022'));k.put(s,bx(2.8,2.6,1.1,'#e4e5e0'),0,1.5*q,.2*q);c(s,42.6,-54.2);k.part('net',s,{zoom:4});t('NET',42.6,-49);t('ICCP',42.6,-59.6)}
  {const m=G();m.add(rb(18.8,18.8,1.4,1.4,NI));for(const x of [-1,1])for(const y of [-1,1])k.put(m,cy(1.9,.8,'#c5c9c8'),x*7*q,y*7*q,1.4*q);m.add(k.tube(7.2*q,6.6*q,0,11.5*q,NI));k.put(m,cy(6.4,.3,BLK),0,0,3*q);k.put(m,bx(1.5,.9,7,NI),0,6*q,6.5*q);for(let i=0;i<8;i++){const b=i/7*Math.PI*2;k.put(m,cy(.45,3.4,GOLD,{seg:10}),i<7?Math.sin(b)*3.7*q:0,i<7?Math.cos(b)*3.7*q:0,3*q)}c(m,25.6,-43.1);k.part('cmd',m,{zoom:4.6});t('COMMAND',25,-56.4)}}
};
