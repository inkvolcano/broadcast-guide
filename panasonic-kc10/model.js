/* Panasonic KAIROS control panels AT-KC10C1 and AT-KC10C2, 3D model. Scale: 1 unit = 72 mm (C1) or 46 mm (C2), built in millimetres.
   Every place is measured in the maker's own drawings (AT-KC10C1_cad.pdf and AT-KC10C2_cad.pdf): x from the left edge, y from the rear edge, seen from above.
   Colours follow the maker's product photos. In the group P: x to the right, y to the rear, z away from the plate. */
window.KC_BUILD=(k,model)=>{
 const c2=model=='c2',t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,NI,STEEL,GOLD,rc,plate,rb,rect,holed,G,screw,lz,skin}=t,PI=Math.PI,U=c2?46:72;
 const dull=(c,o)=>mt(c,{roughness:.85,metalness:0,envMapIntensity:.25,...o});
 const TOP=rough('#040506','kctop',{roughness:.7,metalness:.7,envMapIntensity:.2}),BODY=c2?mt('#0d0f12',{roughness:.6,metalness:.3,envMapIntensity:.4}):mt('#3f454a',{roughness:.5,metalness:.45,envMapIntensity:.6}),RIM=dull('#040405',{envMapIntensity:.12}),KN=dull('#0a0b0c'),EDGE=dull('#121416'),CHR=mt('#c9cdce',{metalness:.9,roughness:.25}),HOLE=mt('#000000',{roughness:1}),WHT=mt('#e6e9e8',{roughness:.6}),PLT=c2?mt('#848b90',{roughness:.6,metalness:.2,envMapIntensity:.5}):mt('#596067',{roughness:.55,metalness:.35,envMapIntensity:.5}),W=c2?'#101315':'#f0f3f3';
 TOP.bumpScale=.0012;
 const PW=c2?600:1140,PD=420,A=5*PI/180,M=new T.Group;M.scale.setScalar(1/U);k.scene.add(M);
 const P=new T.Group;P.rotation.x=-(PI/2-A);M.add(P);const put=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const ink={},tx=(s,h,o={})=>{const q=s+'|'+h+'|'+(o.color||'')+(o.align||'');const m=(ink[q]??=k.text(s,{h,color:'#e4e7e7',...o})).clone();m.userData={ink:1};return m};
 const geo={},same=(q,f,m)=>k.mesh((geo[q]??=f().geometry),m),sq=(w,h,r)=>k.shape(rc([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]],3));
 const slots=(g,l,w,h,z=.12)=>{const I=new T.InstancedMesh(new T.PlaneGeometry(w,h),HOLE,l.length),q=new T.Matrix4;l.forEach(([x,y],i)=>{q.makeTranslation(x,y,z);I.setMatrixAt(i,q)});g.add(I)};
 const on=(o,x,y,z=0)=>put(P,o,x-PW/2,PD/2-y,z),part=(id,o,p={})=>k.part(id,o,{n:[0,-.24,.97],...p});
 const line=(g,x0,y0,x1,y1,w=.35,m=HOLE,z=.03)=>on(rect(Math.max(w,Math.abs(x1-x0)),Math.max(w,Math.abs(y1-y0)),.04,m),(x0+x1)/2,(y0+y1)/2,z);

 /* ---- plate, 10 mm thick, with the bright line round its top edge ---- */
 const out=(e,r)=>k.shape(rc([[-PW/2+e,-PD/2+e,r],[PW/2-e,-PD/2+e,r],[PW/2-e,PD/2-e,r],[-PW/2+e,PD/2-e,r]],10));
 put(P,k.ext(out(0,17),8.4,KN,.4),0,0,-10);put(P,k.ext(out(.2,16.8),.9,CHR,.3),0,0,-1.7);put(P,k.ext(out(1.4,15.6),.9,TOP,.3),0,0,-.9);
 if(!c2)line(P,628.5,3.6,628.5,416.4,.4);
 on(tx('KAIROS',4.4,{color:'#c5cbcb',w:600}),c2?41.5:53.9,13.8,.05);

 /* ---- body: a wedge under the plate ---- */
 const inX=c2?10:15.7,BW=PW-2*inX,pr=c2?[[8.15,0],[8.15,72.2],[411.85,37.3],[411.85,0]]:[[6.25,0],[6.25,11.5],[18,23],[18,73],[411.5,39],[411.5,0]];
 {const b=k.ext(k.shape(pr.map(([y,z])=>[PD/2-y,-10-z])),BW,BODY,.5);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));put(P,b,-BW/2,0,0)}
 const slope=c2?(72.2-37.3)/403.7:(73-39)/393.5,under=y=>c2?-10-72.2+(y-8.15)*slope:-10-73+(y-18)*slope;
 for(const [x,y] of c2?[[27.3,55],[572.7,55],[27.3,353.6],[572.7,353.6]]:[[70,72],[670,72],[1070,72],[70,365],[570,365],[1070,365]]){const f=G([k.cyl(9.6,7.4,dull('#050606'),{top:11}),0,0,0],[k.cyl(8.2,1.4,dull('#111314')),0,0,-1.3]);f.rotation.x=A;on(f,x,y,under(y)-6.9)}
 /* faces: x to the right as you look at them, y = height below the plate top, z outwards */
 const face=(X,Y,Z,x,y)=>{const g=new T.Group;g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(...X),new T.Vector3(...Y),new T.Vector3(...Z)));g.position.set(x,y,0);P.add(g);return g};
 const REAR=y=>face([-1,0,0],[0,0,1],[0,1,0],0,PD/2-y),FRONT=y=>face([1,0,0],[0,0,1],[0,-1,0],0,PD/2-y),R=REAR(c2?8.15:18),RP=REAR(0),FP=FRONT(420),FB=FRONT(c2?411.85:411.5);
 const sc=r=>screw(r,STEEL,.7),ex=c2?[27,70,185,300,415,530,573]:[27,70,195,320,445,570,695,820,945,1070,1113];
 for(const x of ex){put(RP,sc(2.1),PW/2-x,-5.6,.3);put(FP,sc(2.1),x-PW/2,-5.6,.3)}
 if(c2){for(const u of [62,503,857,1212,1567,1888])put(R,sc(3),u/3.226-302.4,-14.3,.5);for(const u of [567,1035,1502])put(R,sc(3),u/3.226-302.4,-66.8,.5);for(const u of [79,440,808,1176,1544,1905])put(FB,sc(3),u/3.226-307.6,-14.6,.5)}
 else{const R0=REAR(6.25);for(const x of [89.4,209.5,328,447.6,570.1,692.6,812.8,930.6,1050.8])put(R0,sc(3),PW/2-x,-14.9,.5);for(const x of [118.9,243.7,356.7,469.6,570,669.7,783,896,1021])put(FB,sc(3),x-PW/2,-14.9,.5)}
 {const v=[];if(c2){for(let i=0;i<18;i++)for(let j=0;j<3;j++)v.push([(868+14.6*i)/3.226-307.6,-(23.6+4.6*j)]);slots(FB,v,3.1,3.1,.55)}else{for(const a of [251.4,591.2])for(let i=0;i<60;i++)for(let j=0;j<3;j++)v.push([a+5*i+1.3-PW/2,-(23+7.4*j)]);slots(FB,v,2.6,5.2,.55)}}
 for(const s of [-1,1]){const S=face([0,s,0],[0,0,1],[s,0,0],s*BW/2,0),E=face([0,s,0],[0,0,1],[s,0,0],s*PW/2,0),X=y=>s*(PD/2-y);
  for(const y of [27,70,163.2,256.5,349.8,393])put(E,sc(2.1),X(y),-5.6,.3);for(const y of [60,210,360]){put(S,sc(3),X(y),-15,.5);put(S,G([k.ring(1.9,1.3,.2,STEEL)],[k.cyl(1.3,.05,HOLE)]),X(y),c2?-30:-33,.5)}
  for(const [y,z] of c2?[[14.9,73]]:[[25.8,41.8],[25.8,72],[403,39.8]])put(S,G([k.ring(3.1,2.3,.3,STEEL)],[k.cyl(1.4,.3,STEEL)]),X(y),-z,.5)}

 /* ---- buttons: clear caps with a round dish, lit from below ---- */
 const COL={off:'#3a3d45',white:'#a6a9b5',lilac:'#7c6ca8',blue:'#1d49a8',cyan:'#1f8199',green:'#157a42',yellow:'#988f22',red:'#a5152a',mag:'#86369a',violet:'#5440a6',lit:'#eef0f7'},CM={};for(const i in COL)CM[i]=mt(COL[i],{roughness:.35,metalness:0,envMapIntensity:.4});
 const RING=mt('#5d606b',{roughness:.3,metalness:0,envMapIntensity:.5});
 const key=(id,s,x,y,{w=16,c='white',th=2.6}={})=>{const g=new T.Group,m=CM[c],f=w+(w>15?3.4:2.2),d=w/2-1.1;
  g.add(same('f'+w,()=>rb(f,f,.8,1.6,RIM,.2),RIM));put(g,same('r'+w,()=>k.ext(sq(w,w,1.4),3.6,RING,.8),RING),0,0,.5);
  put(g,same('d'+w,()=>lz([[d+.5,-.2],[d+.3,.25],[d*.85,.12],[d*.5,-.05],[.001,-.1]],m),m),0,0,4.95);
  if(s){const l=s.split('|');l.forEach((q,i)=>put(g,tx(q,th,{color:'#0e1013',w:700}),0,((l.length-1)/2-i)*th*1.15,5.26))}
  return part(id,on(g,x,y),{press:1})};
 const F9=20.95;/* distance of the small buttons */
 /* names over the crosspoints: one screen for four columns */
 const oled=(id,x,y,cells)=>{const s=k.screen(90.5,23.5,540,(g,Wd,H)=>{g.fillStyle='#030405';g.fillRect(0,0,Wd,H);const w=Wd/4;cells.forEach((c,i)=>{if(!c)return;const box=(y0,h,f,s,b)=>{g.strokeStyle='#c9d2d6';g.lineWidth=2;g.beginPath();g.roundRect(i*w+4,y0+3,w-8,h-6,8);if(f){g.fillStyle='#d6e2e8';g.fill()}g.stroke();if(!s)return;g.fillStyle=f?'#0b0d0e':'#eef3f5';g.textAlign='center';g.textBaseline='middle';const l=s.split('#');l.forEach((q,j)=>{g.font=`500 ${b}px Barlow,Arial,sans-serif`;g.fillText(q,i*w+w/2,y0+h/2+(j-(l.length-1)/2)*b*1.05,w-16)})};
   if(Array.isArray(c)){box(0,H/2,0,c[0],26);box(H/2,H/2,0,c[1],26)}else box(0,H,c[0]=='^',c.replace('^',''),46)})});
  return part(id,on(G([rb(92.5,25.5,.7,1.4,RIM,.15)],[s,0,0,.8]),x,y),{zoom:c2?4:3.4})};
 const nm=c2?['Black','IP1','IP2','IP3','IP4','IP5','IP6','IP7','IP8','IP9']:['Black','White','ColA','ColB','ColC',...Array.from({length:17},(_,i)=>'IN'+(i+1))];
 const X0=c2?35:48,XP=(i)=>X0+Math.floor(i/4)*(c2?97.7:97.95)+(i%4)*23.03,N=c2?12:24;
 const rows=c2?[[68.6,'lilac'],[94.1,'white'],[161.6,'green'],[187,'cyan'],[268.6,'violet'],[294.2,'yellow'],[361.6,'red'],[387,'white']]:[[68,'blue'],[93.7,'cyan'],[160.7,'green'],[186.3,'white'],[267.9,'blue'],[293.6,'yellow'],[360.6,'red'],[386.3,'white']];
 rows.forEach(([y,c],r)=>{for(let i=0;i<N;i++)key(i==N-2?'shift':i==N-1?'deleg':'xpt','',XP(i),y,{c:i==N-2?'white':i==N-1?'red':i==(r*5+3)%N?'lit':c})});
 const SC=[['Kairos#Layer-1','Kairos#Layer-2'],['Kairos#BGD-A','Kairos#BGD-B'],['Main#Layer-1','Main#Layer-2'],['Main#BGD-A','Main#BGD-B']];
 (c2?[37.6,130.2,238.1,330.7]:[36.8,129.4,236.9,329.6]).forEach((y,r)=>{for(let q=0;q<N/4;q++)oled('oled',XP(q*4)+34.55,y,[0,1,2,3].map(j=>{const i=q*4+j;return i==N-2?'^1st':i==N-1?SC[r]:nm[i]}))});

 /* ---- transition sections: the upper one has its lever on the right, the lower one on the left ---- */
 const fader=(x,y)=>{const F=new T.Group,H=91,n=22,hh=q=>1.2+4.2*Math.cos(Math.min(1,Math.abs(q)/28)*PI/2);F.add(rb(50,H,1.1,3,KN,.3));
  const rw=(x0,x1)=>{const r=[];for(let i=0;i<=n;i++){const q=-28+56*i/n;r.push([[x0,q,hh(q)],[x1,q,hh(q)]])}return r};
  F.add(skin(rw(-4.9,-3.6),EDGE,{lim:.9}),skin(rw(3.6,4.9),EDGE,{lim:.9}),skin(rw(-3.6,3.6).map(r=>r.map(([a,b,z])=>[a,b,z-.8])),DEEP,{lim:.9}));
  for(const [q,f] of [[-4.9,0],[4.9,1]]){const r=[];for(let i=0;i<=n;i++){const v=-28+56*i/n;r.push([[q,v,1],[q,v,hh(v)]])}F.add(skin(r,EDGE,{flip:!!f}))}
  const AL=mt('#a9aeb1',{metalness:.8,roughness:.4,envMapIntensity:.7}),arm=k.ext(k.shape([[1,-5.9],[43.4,-5.9],[43.4,5.9],[1,5.9]]),6,AL,.4);arm.rotation.y=-PI/2;put(F,arm,3,0,0);
  const bar=k.cyl(7.5,48,mt('#b9bdbf',{metalness:.8,roughness:.38,envMapIntensity:.7}));bar.rotation.y=PI/2;put(F,bar,-24,0,43.4);
  for(const e of [-1,1]){const c=G([k.ring(7.5,5.6,1,KN)],[k.cyl(5.6,.5,KN)],[screw(3,STEEL,.6),0,0,.4]);c.rotation.y=e*PI/2;put(F,c,e*23.9,0,43.4)}
  part('fader',on(F,x,y,.02),{at:[0,0,43.4]});
  const S=G([rb(6,85,.4,.5,DEEP,.05)]);for(let i=0;i<26;i++)put(S,rect(3.4,2.3,.12,mt(i<17?'#2438c8':'#1d2127')),0,-40.6+3.25*i,.42);part('fstrip',on(S,x-19.2,y,1.15))};
 const tlcd=(id,x,y)=>{const s=k.screen(165,28.4,1160,(g,Wd,H,st)=>KC_TDRAW(g,Wd,H,id=='tlcd'?st&&st.td:null));part(id,on(G([rb(167.5,30,.7,1.2,RIM,.15)],[s,0,0,.8]),x,y),{zoom:c2?4.6:3.6})};
 const trans=(x0,y0,right)=>{const fx=x0+(right?0:c2?77.4:77.4),X=i=>fx+F9*i*1.0135,Q=y=>y0+y;
  for(let i=0;i<8;i++){key('fkeys','F'+(i+1),X(i),Q(40.3),{w:12,c:c2&&right&&i<3?'green':'off',th:3});key('owr','',X(i),Q(63.6),{w:12});key('next',String(i+1),X(i),Q(140.5),{w:12,c:i?'white':'lit',th:3.2});key('tcut','CUT',X(i),Q(163.6),{w:12,c:'white',th:2.7});key('tauto','AUTO',X(i),Q(186.7),{w:14.6,c:'white',th:2.9})}
  tlcd(right?'tlcd':'tlcd2',(X(0)+X(7))/2+.4,Q(100.9));
  const bx=right?x0+(c2?182.9:183):x0;(c2?[['tdur','T-DUR'],['ab','A/B'],['inout','IN/OUT']]:[['tdur','T-DUR'],['limset','LIMIT|SET'],['limon','LIMIT|ON']]).forEach(([id,s],i)=>key(id,s,bx+21.15*i,Q(40.4),{w:12,c:i?'off':'white',th:2.3}));
  const m=bx+21.5;fader(m,Q(110.8));on(rb(65,27,5.2,3.4,KN,1),m,Q(186.6));
  key('mcut','CUT',m-18.9,Q(186.7),{w:16.4,c:right?'green':'red',th:3.6}).position.z=2.4;key('mauto','AUTO',m+18.9,Q(186.7),{w:16.4,c:right?'green':'red',th:3.6}).position.z=2.4};
 if(c2){trans(337.1,0,1);trans(337.1,200.1,0)}else{trans(645.2,-.4,1);trans(645.2,199.6,0)}

 /* ---- only on the large panel ---- */
 if(!c2){
  const dial=(id,x,y)=>{const s=new T.Shape,c=160;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=5.9-.3*Math.pow(.5+.5*Math.cos(a*24),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}
   return part(id,on(G([k.cyl(6.4,.6,RIM)],[k.ext(s,12.2,KN,.3),0,0,.5],[k.cyl(5.5,.5,EDGE),0,0,12.9]),x,y),{turn:1})};
  [0,200].forEach((o,r)=>{
   const F=G([rb(68,110,2.4,2.6,KN,.5)],[rb(62.6,104.6,.5,1.6,RIM,.1),0,0,2.1]);on(F,935.1,125.6+o);
   const s=k.screen(58,100,580,(g,Wd,H,st)=>KC_KDRAW(g,Wd,H,r?null:st&&st.pad));on(s,935.1,125.6+o,2.75);
   /* bars between the picture keys */
   part('khead',on(G([k.frame(60.6,18,1.4,1.3,1,KN)]),935.1,83.7+o,2.7));
   for(let i=0;i<12;i++)part('kpad',on(G([k.frame(19.6,18.6,1.4,1.5,1,KN)]),914.9+20.2*(i%3),105.1+20.95*Math.floor(i/3)+o,2.7),{press:.3});
   dial('dig1',987.4,47.1+o);dial('dig2',987.4,80+o);
   [['kmac','MACRO',117.3],['kvtr','VTR',140.4],['ktl','TL',163.6],['kmenu','MENU',186.7]].forEach(([id,q,y])=>key(id,q,987.4,y+o,{w:12,c:id=='kmenu'?'lit':'white',th:q.length>3?2.5:3}))});
  /* USB socket with its cover */
  part('usbt',on(G([k.ext(sq(20,9,1.4),1.8,KN,.5)],[rect(.5,8.4,.06,HOLE),5.9,0,2.32],[tx('USB',2.6,{color:'#8b9196'}),-1.6,0,2.35],[screw(2.9,mt('#26292b'),1.2),-1.8,7.1]),925.6,40.6),{zoom:1.6});
  part('usbled',on(k.ext(sq(2.8,2.8,.2),.4,dull('#7fb53a'),.1),943.9,42),{zoom:1.6});
  /* joystick block */
  const J=(id,did,y,cells,c)=>{oled(did,1057.5,y,cells);[31.2,56.8].forEach((d,r)=>{for(let i=0;i<4;i++)key(id,'',1023+23.03*i,y+d,{c:c[r*4+i]||'off'})})};
  J('jkeys','jdisp',36.8,['CROP#Position','TRANS2D#Rotation','TRANS2D#Position',''],['white','white','lit']);
  J('skeys','sdisp',236.9,[['BGD','Layer-4'],['Layer-1','Layer-5'],['Layer-2',''],['Layer-3','']],['yellow','blue','mag','cyan','mag','green']);
  J('ikeys','idisp',329.6,[['FxInputs','Demo-2'],['PTZ','Webinar'],['Kairos',''],['Demo-1','']],['white','white','yellow','red','green','mag']);
  const RB=dull('#0b0c0d',{roughness:.7}),jy=G([k.cyl(20.6,.6,RIM)],[lz([[20.5,.4],[20.6,2.4],[18.6,3.2],[15.4,3.7],[15.4,5],[18.6,6.4],[18.4,8.6],[15,9.4],[14.6,10.8],[16.8,12],[16.8,14.6],[14.2,15.6],[13.4,17.4],[13.4,31.5]],RB,.8)],[lz([[13.3,31.4],[13.5,32],[13.5,35.6],[14.6,36.6],[14.6,38.5]],mt('#1a1c1e',{roughness:.5}),.85)]);
  {const s=new T.Shape,c=240;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=17-1.1*Math.pow(.5+.5*Math.cos(a*14),6);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}put(jy,k.ext(s,20,KN,.8),0,0,38.4);put(jy,lz([[16.4,59],[15.4,61.6],[13.6,63.4],[11.8,63.9],[.001,63.7]],KN,.9),0,0,0)}
  const j0=on(jy,1057.3,159.3);part('joy',j0,{at:[0,0,50],zoom:2.2});
  put(jy,k.ext(sq(2.6,17,1.2),2,EDGE,.5),0,0,63.7);
  for(const s of [-1,1]){const h=new T.Shape;h.absellipse(0,0,3.6,6.6,-PI/2,PI/2,false);const b=k.ext(h,1.8,dull('#1b1e20'),.4);if(s<0)b.rotation.z=PI;part(s<0?'joyl':'joyr',put(jy,b,s*3.2,0,63.7),{press:1,zoom:1.4})}
 }

 /* ================= rear ================= */
 const N2={n:[0,0,1]},xlr=()=>{const g=G([rb(21.8,24.4,1.2,2,NI,.3)],[k.ring(9,8.2,1.2,NI),0,0,1.2],[k.cyl(8.2,.2,DEEP),0,0,1.25]);[[-4.1,-.2],[-1.9,-3.9],[2.4,-3.1],[4.3,1]].forEach(([x,y])=>put(g,k.cyl(1,3.4,GOLD),x,y,1.4));put(g,screw(2.2,STEEL,.6),7.8,9.2,1.2);put(g,screw(2.2,STEEL,.6),-7.8,-9.2,1.2);return g};
 const sw=()=>{const g=G([k.frame(20.4,24,1.6,2.4,.8,KN)],[rect(16,19.4,.2,DEEP)]);const r=k.ext(k.shape([[-8,0],[8,0],[8,3],[-3,1.8],[-8,4.2]]),11.4,mt('#141517',{roughness:.7}),.2);r.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));put(g,r,-5.7,0,.5);put(g,tx('I',2.6,{color:'#e6e9e8'}),0,4.6,3.4);put(g,tx('O',2.6,{color:'#e6e9e8'}),0,-5,4.3);return g};
 const usb=()=>G([k.frame(14.2,6.6,1.4,.7,.5,NI)],[rect(12.6,5,.2,DEEP)],[k.box(10.6,1.9,1.1,WHT),0,1.1,.6]),gnd=()=>G([k.cyl(4.2,.5,NI)],[screw(3.6,NI,2.4),0,0,.5]);
 const dcs=()=>G([rect(3.4,.4,.05,mt(W)),0,.6],...[-1.2,0,1.2].map(x=>[rect(.8,.4,.05,mt(W)),x,-.6]));
 const hd=(at,s,x0,x1,y)=>{at(rect((x1-x0),3.5,.05,mt(c2?'#14171a':'#e8ecec')),(x0+x1)/2,y,.06);at(tx(s,2.5,{color:c2?'#f0f3f3':'#14171a',w:600}),(x0+x1)/2,y,.14)};
 if(c2){const S=3.226,at=(o,u,v,z=0)=>put(R,o,u/S-302.4+(0),-(v-187)/S,z+.55),X=u=>u;
  at(plate([[-159,-25.9,3.4],[159,-25.9,3.4],[159,25.9],[-159,25.9]],.3,PLT,.05),1035,302.5,-.1);
  {const v=[];for(let i=0;i<78;i++)for(let j=0;j<13;j++){const x=-156+4*i+(j%2)*2,y=-24+4*j,u=1035+x*S,q=302.5-y*S;if((u>550&&u<975&&q>258&&q<383)||(u>1035&&u<1520&&q>284&&q<374))continue;v.push([u/S-302.4,-(q-187)/S])}slots(R,v,.9,.9,.9)}
  const H=(s,a,b,y)=>{const w=(b-a)/S;at(rect(w,3.4,.05,mt('#14171a')),(a+b)/2,y,.3);at(tx(s,2.4,{color:'#f0f3f3',w:600}),(a+b)/2,y,.38)};
  H('POWER 2',555,712,270);H('POWER 1',734,890,270);H('SIGNAL GND',891,971,270);H('LAN',1254,1345,294);H('RESET',1346,1382,294);H('BOOT',1384,1427,294);H('USB',1429,1514,294);
  for(const [x,s] of [[593,675],[772,855]]){part('dcin',at(xlr(),x,338,.3),N2);part('power',at(sw(),s,338,.3),N2);at(tx('12 V      IN',2.4,{color:W}),x,287,.35);at(dcs(),x+1,287,.35);at(tx('ON',2.4,{color:W}),s,287,.35)}
  part('gnd',at(gnd(),930,335,.3),N2);at(G([rect(.4,3,.05,mt(W)),0,1.4],[rect(5,.4,.05,mt(W)),0,0]),930,287,.35);at(screw(2.6,STEEL,.7),900,309,.3);
  at(rb(63,25,.25,1,mt('#c5cacc',{roughness:.7}),.05),1144,328.5,.2);
  part('lan',at(t.rj(16.6,13.6),1300,341,.3),N2);part('reset',at(G([k.ring(2.5,1.5,.5,NI)],[k.cyl(1.5,.1,DEEP)]),1364,329,.3),N2);part('boot',at(G([rb(6.6,4.2,.5,.3,DEEP,.05)],[k.box(2.2,2.4,1.4,WHT),1.6,0,.9]),1406,332,.3),N2);at(tx('NM  SV',2.2,{color:W}),1403,315,.35);part('usbr',at(usb(),1470,332,.3),N2);at(screw(3,NI,1),1470,350,.3);
  const v=[];for(let i=0;i<18;i++)for(let j=0;j<3;j++)v.push([(1604+14.6*i)/S-302.4,-(341.5-187+14.6*j)/S]);slots(R,v,3.1,3.1,.55)}
 else{const S=3.125,PX=u=>-(900-u/S-266.2-PW/2),at=(o,u,v,z=0)=>put(R,o,PX(u),-(v-220)/S,z+.55);
  const pl=(a,b,v0,v1)=>at(rb((b-a)/S,(v1-v0)/S,.6,.6,PLT,.1),(a+b)/2,(v0+v1)/2,0);pl(381,615,324,404);pl(1100,1256,324,429);pl(1299,1534,324,429);
  const H=(s,a,b,y=328)=>hd((o,u,v,z)=>put(R,o,u,v,z+1.2),s,PX(a)+.3,PX(b)-.3,-(y-219)/S);
  H('LAN',382,462);H('RESET',463,500);H('BOOT',502,545);H('USB',547,614);H('POWER 2',1101,1255);H('POWER 1',1300,1456);H('SIGNAL GND',1458,1533);
  part('lan',at(t.rj(16.8,13.6),420,370,.6),N2);part('reset',at(G([k.ring(2.1,1.3,.5,NI)],[k.cyl(1.3,.1,DEEP)]),482,357,.6),N2);part('boot',at(G([rb(5.6,3.8,.5,.3,DEEP,.05)],[k.box(2,2.2,1.4,WHT),-1.3,0,.9]),523,360,.6),N2);at(tx('NM  SV',2.1,{color:W}),523,341,.75);part('usbr',at(usb(),585,360,.6),N2);at(screw(3,NI,1),585,378.5,.6);
  for(const [x,s] of [[1141,1220],[1340,1419]]){part('dcin',at(xlr(),x,386,.6),N2);part('power',at(sw(),s,386,.6),N2);at(tx('12 V      IN',2.3,{color:W}),x,340.5,.75);at(dcs(),x+1,340.5,.75);at(tx('ON',2.3,{color:W}),s,340.5,.75)}
  part('gnd',at(gnd(),1499,399,.6),N2);at(G([rect(.4,3,.05,mt(W)),0,1.4],[rect(5,.4,.05,mt(W)),0,0]),1495,349,.75);
  for(const [u,v] of [[359,404],[637,404],[1078,336],[1078,429],[1278,336],[1278,429],[1556,336],[1556,429]])at(sc(3),u,v);
  const v=[];for(const a of [-15+4,655+4])for(let i=0;i<23;i++)for(let j=0;j<5;j++)v.push([PX(a+15.64*i),-(362+23.4*j-220)/S]);slots(R,v,2.5,5.8,.55)}
 /* lowest foot on the ground */
 M.position.set(0,c2?-.35:-.5,0);
};
/* ===== drawings on the screens: they follow the practice screens ===== */
{const HEX=(g,W,H,s)=>{g.fillStyle='#0d1215';g.fillRect(0,0,W,H);g.strokeStyle='#15506d';g.lineWidth=1.5;const h=s*Math.sqrt(3);g.beginPath();for(let i=0;i*1.5*s<W+s;i++)for(let j=-1;j*h<H+h;j++){const x=i*1.5*s,y=j*h+(i%2?h/2:0);for(let a=0;a<=3;a++){const q=a*Math.PI/3;g[a?'lineTo':'moveTo'](x+s*Math.cos(q),y+s*Math.sin(q))}}g.stroke()};
 const TX=(g,s,x,y,z,c='#eef2f3',mw)=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font=`500 ${z}px Barlow,Arial,sans-serif`;String(s).split('\n').forEach((q,i,l)=>g.fillText(q,x,y+(i-(l.length-1)/2)*z*1.15,mw))};
 const T8=['Mix','MixViaBlack','MixViaWhite','WipeLeft','WipeCircle','Scale','Zoom','PushLeft'];
 window.KC_TDRAW=(g,W,H,st)=>{HEX(g,W,H,34);const w=W/12,r=H/3;
  if(st&&st.cal){g.fillStyle='#141519';g.fillRect(0,0,W,H);TX(g,{f:'1. MOVE ALL FADERS TO MIN/DOWN POSITION',f2:'2. MOVE ALL FADERS TO MAX/UP POSITION',j:'1. Rotate Z axis in Clockwise and counter clockwise direction to Max Limits\n2. Rotate the Joystick Clockwise OR Counter Clockwise in a full circle, 2-3 times',restart:'The Device is going to restart the application now.\nDo you really want to proceed?',reboot:'The Device is going to reboot now.\nDo you really want to proceed?'}[st.cal],W/2,H*.32,22,'#eef2f3',W-40);g.fillStyle='#000';g.fillRect(W/2-45,H*.72,90,38);TX(g,'Ok',W/2,H*.72+20,20);return}
  if(!st||st.pg==1){for(let i=0;i<8;i++){const x=i*W/8,q=W/8;if(i<5){g.fillStyle='#15181a';g.fillRect(x,0,q-2,H)}g.fillStyle='#0b0d0e';g.fillRect(x,0,q-2,H*.2);TX(g,T8[i],x+q/2,H*.11,20,'#eef2f3',q-10);if(i<5){TX(g,(i?'Layer-'+i:'Background')+'\nBlack',x+q/2,H*.48,20);const y=H*.74,h=H*.12;g.fillStyle='#000';g.fillRect(x+5,y,q-12,h);if(!i){g.fillStyle='#8c1414';g.beginPath();g.moveTo(x+5,y);g.lineTo(x+q-7,y+h);g.lineTo(x+5,y+h);g.fill()}g.fillStyle='#8d8a14';g.beginPath();g.moveTo(x+q-7,y);g.lineTo(x+q-7,y+h);g.lineTo(x+5,y+h);if(i)g.fill();else{g.lineTo(x+q/2,y+h/2);g.fill()}TX(g,'Mix',x+q/2,y+h/2+1,18);TX(g,i?'L'+i:'BgdMix',x+q/2,H*.93,19)}}return}
  const B=(c,ro,wd,s,on)=>{g.fillStyle=on?'#14435c':'#050607';g.fillRect(c*w+2,ro*r+2,wd*w-4,r-5);TX(g,s,(c+wd/2)*w,(ro+.5)*r,20,'#eef2f3',wd*w-10)};
  for(const [ro,c,wd,s,on] of st.f)B(c,ro,wd,s,on);if(st.ed){(st.o||[]).forEach((o,i)=>B(i,2,1,o));[['×',10,0],['✓',11,0],['▲',10,1],['▼',11,1],['◀',10,2],['▶',11,2]].forEach(([s,c,ro])=>B(c,ro,1,s))}else{B(0,1,.55,'‹');if(st.pg<4)B(11.4,1,.6,'›')}};
 const HOME={t:['Connected to','192.168.40.50'],k:{0:['Connect',1],1:['Config',1],2:['Extens.',1],3:['Discon.',1],9:['Setup',1],11:['Lock',1]}},MAC={t:['Panel Macros','1-10'],k:{0:['Rec-1',1],1:['M-1',1],9:['Delete',1],11:['Record',1]}};
 window.KC_KDRAW=(g,W,H,st)=>{HEX(g,W,H,40);const S=st||HOME;g.fillStyle='#0a0c0ddd';g.fillRect(0,0,W,H*.16);TX(g,S.t.join('\n').replace(/&[a-z]+;/g,''),W/2,H*.08,S.t.length>2?38:44,'#eef2f3',W*.72);if(S.x)TX(g,'×',44,H*.08,60,'#ff7d87');if(S.b)TX(g,'⌫',W-44,H*.08,44);if(S.a){TX(g,'◀',34,H*.08,36);TX(g,'▶',W-34,H*.08,36)}
  for(const i in S.k){const [n,ic,on]=S.k[i],x=(.152+.348*(i%3))*W,y=(.295+.2095*Math.floor(i/3))*H,w=W*.26,h=H*.135;g.fillStyle=on?'#17506e':'#050607';g.fillRect(x-w/2,y-h/2,w,h);if(ic){g.strokeStyle='#eef2f3';g.lineWidth=4;g.beginPath();g.arc(x,y-20,18,0,7);if(/OK|Unlock/.test(n)){g.fillStyle='#46c95a';g.fill()}else g.stroke();TX(g,n,x,y+34,36,'#eef2f3',w-6)}else TX(g,n,x,y,62)}}}
window.KC_VIEWS=c2=>c2?{hero:{n:'Overview',az:-24,el:34,d:25,t:[0,-.2,0]},top:{n:'From above',az:0,el:80,d:23,t:[0,0,0]},left:{n:'Crossbar',az:0,el:62,d:14,t:[-3,0,0]},right:{n:'Transitions',az:0,el:62,d:14,t:[3.2,0,0]},rear:{n:'Rear',az:180,el:14,d:20,t:[0,-.3,-3]},rearl:{n:'Rear connections',az:180,el:8,d:10.5,t:[1.6,-.2,-4.4]}}
 :{hero:{n:'Overview',az:-20,el:36,d:29,t:[0,-.3,0]},top:{n:'From above',az:0,el:80,d:27,t:[0,0,0]},left:{n:'Crossbar',az:0,el:62,d:15,t:[-3.6,0,0]},right:{n:'Transitions',az:0,el:62,d:9.5,t:[2.7,0,0]},pad:{n:'Keypad and joystick',az:0,el:56,d:9,t:[5.8,.1,0]},rear:{n:'Rear',az:180,el:14,d:26,t:[0,-.3,-2]},rearl:{n:'Rear connections',az:180,el:8,d:10.5,t:[-2.2,-.45,-2.8]}};
