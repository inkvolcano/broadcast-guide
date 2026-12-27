/* Panasonic AV-HS400A, 3D model. Scale: 1 unit = 36 mm, built in millimetres.
   Shapes and places are measured on the drawings on page 116 of the operating instructions: the view from above, both sides and the rear.
   Colours and the look of the lit buttons come from the photos in the maker's Switcher and AV Mixer Catalog (page 11).
   x to the right as you sit at the switcher, y up, z towards you. The panel slopes 13 degrees. */
window.HS400_L=['KEY     |Type   |LumKey |Fill   |PVW    ','  1/9   | Linear|ChrmOff|    Bus|   Auto'];
window.HS400_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,WH,skin,rc,plate,rb,rect,holed,G,tx,screw,rj,bnc,lz}=t,PI=Math.PI;
 const TOP=rough('#0d0e12','top',{roughness:.6,metalness:.05,envMapIntensity:.35}),COV=mt('#101114',{roughness:.5,metalness:.3,envMapIntensity:.45}),BOX=rough('#0a0b0c','box',{roughness:.65,metalness:.1,envMapIntensity:.35}),KN=mt('#070708',{roughness:.7,metalness:0,envMapIntensity:.3}),RIM=mt('#020203',{roughness:.8,metalness:0,envMapIntensity:.15}),BLK=mt('#08090a',{roughness:.7,metalness:0,envMapIntensity:.25}),WHT=mt('#e9eceb',{roughness:.6}),INK=mt('#0c0d0e',{roughness:.7}),W='#e9eceb',D='#101214',
  SILV=mt('#4c4f51',{roughness:.38,metalness:.7,envMapIntensity:.6}),EDGE=mt('#c3c6c7',{roughness:.25,metalness:.8,envMapIntensity:.9}),PLT=mt('#a9aaa5',{roughness:.6,metalness:.2,envMapIntensity:.4}),HOLE=mt('#030303',{roughness:1,envMapIntensity:0}),BM=mt('#8a867a',{metalness:.7,roughness:.35}),
  CLEAR=mt('#aeb3b8',{roughness:.15,metalness:0,transparent:true,opacity:.4,envMapIntensity:.9}),MILK=()=>{const m=mt('#4a4e54',{roughness:.45,metalness:0,envMapIntensity:.3,emissive:'#000000'});m.name='cap';return m},LED=()=>{const m=mt('#15181a',{roughness:.4,metalness:0,envMapIntensity:.4,emissive:'#000000'});m.name='cap';return m};
 const im=(geo,m,L,z)=>{const I=new T.InstancedMesh(geo,m,L.length),q=new T.Matrix4;L.forEach(([x,y],i)=>{q.makeTranslation(x,y,z);I.setMatrixAt(i,q)});return I};
 const M=new T.Group;M.scale.setScalar(1/36);M.position.set(0,-2,0);k.scene.add(M);
 /* lamps follow the practice panel; without it they stand as the panel shows them in the catalogue */
 const LAMP={a:['#a84a04','#ff5a00',.16],r:['#98080e','#ff0810',.2],g:['#3a7a08','#50b400',.16]},START={PGM7:'r',PST4:'g',AUX5:'a',DDSK:'a',PKEY:'a',n5:'a',NR:'a',u1:'a',u2:'a',KEY:'a',MIX:'a',LPinP:'r',kon:'r',up:'g',mi1:'g',wi0:'g',pg2:'g',power:'g'},lit={},reg=(name,o)=>{o.traverse(m=>{if(m.isMesh&&m.material.name=='cap')(lit[name]??=[]).push([m.material,m.material.color.clone()])})};
 const show=l=>{for(const n in lit)for(const [m,c] of lit[n]){const q=LAMP[l[n]];if(q){m.color.set(q[0]).convertSRGBToLinear();m.emissive.set(q[1]).convertSRGBToLinear();m.emissiveIntensity=q[2]}else{m.color.copy(c);m.emissive.set('#000000');m.emissiveIntensity=1}}};
 const fromSim=st=>{const L=st.LT||{},l={...L};if(st.on===false)return {};if(!Object.keys(L).length)return START;l.power='g';if(L.pg>=0)l['pg'+L.pg]='g';l[L.air=='PST'?'dn':'up']='g';if(L.both)l.up=l.dn='g';if(L.ky)l.kon='r';if(L.fz)l.fon='r';l[(L.mb=='WIPE'?'wi':'mi')+'0']='g';l[(L.mk=='WIPE'?'wi':'mi')+'1']='g';l.sd='';return l};

 /* panel plane: x right, y away from you, z out of the panel; s = distance down the slope from the rear edge */
 const A=Math.atan(.2318),TY=132,P=new T.Group;P.position.set(0,TY,-190);P.rotation.x=-(PI/2-A);M.add(P);
 const X=u=>(u-646.5)/2.993,V=v=>(v-35)/2.993,put=(o,u,v,z=.05,g=P)=>k.put(g,o,X(u),-V(v),z),part=(id,o,p={})=>k.part(id,o,{n:[0,-.24,.97],...p});
 const wz=(s,n)=>[s*Math.cos(A)+n*Math.sin(A),TY-s*Math.sin(A)+n*Math.cos(A)];

 /* ================= panel shell: a bent plate 12 mm thick ================= */
 const PR=[[105.5,23.8],[120.2,27.2],[143.5,9.5],[150.2,5.4],[156.3,2.3],[162.3,.5],[170.5,0],[359,0],[376,-.7],[392.4,-2.4],[408.9,-4.7],[418.9,-6.8]],LO=[[105.5,23.4],[143.6,-3.5],[150,-7.3],[156.7,-9.7],[163.6,-11.3],[170.3,-12],[359,-12],[375.7,-12.4],[392.4,-14],[408.9,-16.6],[418.9,-18.7]],hh=(L,s)=>{let i=1;while(i<L.length-1&&s>L[i][0])i++;const [a,x]=L[i-1],[b,y]=L[i];return x+(y-x)*Math.max(0,Math.min(1,(s-a)/(b-a)))};
 const S0=105.5,S1=418.9,wid=s=>{const r=9.4,a=S0+r,b=S1-r,q=s<a?a-s:s>b?s-b:0;return 210-(r-Math.sqrt(Math.max(0,r*r-q*q)))};
 {const S=[];for(let i=0;i<=120;i++)S.push(S0+(S1-S0)*i/120);for(const [s] of [...PR,...LO])S.push(s);for(const e of [.15,.6,1.4,2.6,4.2,6.2])S.push(S0+e,S1-e);S.sort((a,b)=>a-b);const U=S.filter((s,i)=>!i||s-S[i-1]>.01),mid=(S0+S1)/2;
  const ring=(d,f)=>[...U.map(s=>[wid(s)-d,s]),...U.slice().reverse().map(s=>[-wid(s)+d,s])].map(([x,s])=>[x,-(s+(mid-s)/mid*d*1.2),f(s)]);
  P.add(skin([ring(.8,s=>hh(LO,s)),ring(0,s=>Math.min(hh(LO,s)+.8,hh(PR,s)-.3)),ring(0,s=>hh(PR,s)-1.2),ring(.4,s=>hh(PR,s)-.35),ring(1.2,s=>hh(PR,s))].map(r=>r.slice().reverse()),TOP,{ring:true,lim:.75}));
  const cap=(f,d,up)=>{const r=U.map(s=>[-1,-.33,.33,1].map(q=>[q*(wid(s)-d),-(s+(mid-s)/mid*d*1.2),f(s)]));P.add(skin(up?r:r.slice().reverse(),up?TOP:BOX,{lim:.9}))};cap(s=>hh(PR,s),1.2,1);cap(s=>hh(LO,s),.8,0)}

 /* ================= box and cover ================= */
 const B=new T.Group;B.position.z=-190;M.add(B);
 {const b=k.ext(k.shape([[0,5.3],[368.8,5.3],[383.6,27.6],wz(359,-12.3),wz(171,-12.3),wz(157,-10),wz(143.6,-4),[116.6,121.6],[0,121.6]].map(([z,y])=>[-z,y])),410,BOX,.3);b.rotation.y=PI/2;k.put(B,b,-205,0,0);
  /* cover with its four round grooves */
  const c=[[-.8,121.8],[-.8,126.4,1],[0,127.4]];const g=k.shape((()=>{const p=[[-.8,121.6],[-.8,126.6],[0,127.4]];for(const z of [19.4,42.3,65.2,88.1]){p.push([z-3.1,127.4]);for(let i=1;i<9;i++){const a=PI*i/9;p.push([z-3.1*Math.cos(a),127.4-3.3*Math.sin(a)])}p.push([z+3.1,127.4])}p.push([112.4,127.4],[116.6,121.6]);return p.map(([z,y])=>[-z,y])})());
  const o=k.ext(g,401,COV,0);o.rotation.y=PI/2;k.put(B,o,-200.5,0,0);
  /* rounded long edges, up to the outer width of 410 mm; the ends of the grooves are closed there */
  for(const q of [-1,1]){const e=[];for(let i=0;i<=8;i++){const a=PI/2*i/8;e.push([200.4+4.6*Math.sin(a),121.6+5.8*Math.cos(a)])}e.push([200.4,121.6]);const s=k.ext(k.shape(e.map(([x,y])=>[q*x,y])),112.5,COV,0);k.put(B,s,0,0,-.8)}
  for(const x of [-173,172.6])for(const z of [29.8,349.9]){const f=lz([[6.3,0],[6,4.6],[5.2,5.4],[.001,5.4]],mt('#101112',{roughness:.95}));f.rotation.x=PI/2;k.put(B,f,x,5.4,z)}
  const n=k.text('Not confirmed: the manual\ndoes not show the underside',{h:7,color:W});n.rotation.x=PI/2;k.put(B,n,0,5.1,185);
  /* air holes: 28 rows of three on each side, at the rear on the right and at the front on the left */
  const slots=(id,q,z0,ys)=>{const R=new T.Group;R.rotation.y=q*PI/2;R.position.set(q*205.35,0,0);B.add(R);const L=[];for(let i=0;i<28;i++)for(const y of ys)L.push([-q*(z0+i*5),y]);const v=im(new T.PlaneGeometry(2.6,5.8),mt('#3a3c3f'),L,.05),h=im(new T.PlaneGeometry(2,5.2),HOLE,L,.1);R.add(v,h);k.part(id,v,{n:[0,0,1],zoom:9,at:[-q*(z0+67),ys[1],0]})};slots('vent',1,33.7,[15,22.4,29.8]);slots('vent',-1,204,[14.2,22,29.8])}

 /* ================= print ================= */
 const lab=(s,u,v,h=2.1,o={})=>put(tx(s,h*1.33,{color:W,...o}),u,v,.14),hl=(u0,u1,v,w=.4)=>put(rect((u1-u0)/2.993,w,.05,WHT),(u0+u1)/2,v,.06),vl=(u,v0,v1)=>put(rect(.35,(v1-v0)/2.993,.05,WHT),u,(v0+v1)/2,.06);
 const Q=Math.atan2(27.2-5.4,150.2-120.2),SL=new T.Group;SL.position.set(0,-120.2,27.2);SL.rotation.x=Q;P.add(SL);const onSl=(o,u,v,z=.05)=>k.put(SL,o,X(u),-(V(v)-120.2)/Math.cos(Q),z);
 onSl(tx('Multi-format Live Switcher  AV-HS400A',3.7,{color:W}),1040,460,.12);
 lab('POWER',135,664.5);lab('ALARM',134,688.5);lab('✽',104.5,718,2.4);lab('AMB:FILL / GRN:SOURCE',165,718,1.75);vl(132,723,730);vl(195,723,730);
 [203,293,383,473,562].forEach((u,i)=>lab('F'+(i+1),u,706));['KEY','DSK','PinP','AUX','CLN','PVW','PGM'].forEach((s,i)=>lab(s,132+i*62.8,781.5));lab('1',634,781.5);lab('2',697,781.5);lab('N/R',1069,781.5);lab('R',1132,781.5);lab('FUNC',987,781.5);
 lab('AUX BUS DELEGATION',222,794.5);hl(110,161,794.5);hl(289,343,794.5);lab('AUX SOURCE',444,794.5);hl(361,408,794.5);hl(483,532,794.5);lab('USER',665,794.5);hl(612,648,794.5);hl(682,720,794.5);lab('WIPE PATTERN / FUNCTION',882,794.5);hl(757,809,794.5);hl(958,1010,794.5);lab('WIPE DIRECTION',1101,794.5);hl(1047,1056,794.5);hl(1146,1155,794.5);
 ['TIME','WIPE','COLOR','KEY','CHR KEY','FREEZE','DSK','PinP','IN/OUT','MEMORY','XPT','SYSTEM'].forEach((s,i)=>lab(s,779+(i%3)*63,[601.5,661.5,721.5,781.5][i/3|0]));
 for(const [s,v] of [['BKGD PATT',661.5],['KEY PATT',721.5]]){lab(s,987,v);put(k.frame(66/2.993,11.5/2.993,.06,.25,1.2,WHT),987,v,.04)}
 lab('PAGE',986,551.5,1.7);[['WIPE',971,571.5],['SQ',1002,571.5],['SL',971,594.5],['3D',1002,594.5]].forEach(([s,u,v])=>lab(s,u,v,1.6));put(k.frame(66/2.993,54/2.993,.08,.45,1,mt('#8d9292')),987,573,.04);lab('ON',942,643,1.6);lab('ON',908,902,1.6);
 lab('Z',1131.5,604);lab('POSITIONER',1069,677);lab('MIX',838,826);lab('WIPE',838,850);lab('BKGD',807,921);lab('KEY',871,921);lab('MIX',807,980.5);lab('WIPE',869,980.5);lab('CUT',800,1067,2.4);lab('AUTO',877,1067,2.4);lab('FTB',1160,876,2.4);lab('PinP',1160,971.5,2.4);lab('DSK',1160,1067,2.4);
 lab('AUX',77,847,2.7);lab('PGM/A',68,934,2.7);lab('PST/B',70,1029,2.7);for(let i=0;i<10;i++)lab(String(i+1),132+i*62.8,982,2.4);
 put(rb((1242-51)/2.993,1.9,.4,.9,mt('#0c1a6a',{roughness:.35,metalness:.2}),.05),646.5,1110,.02);
 {const L=[];[[1158,760,12],[1185,779,11],[1211.5,797.5,10],[1238,816,9]].forEach(([v,u,n])=>{for(let i=0;i<n;i++)L.push([u+i*37.4,v])});for(const [u,v] of L){const g=k.cyl(1.3,.8,TOP,{top:.8,seg:16});put(g,u,v,hh(PR,V(v))-.1)}}

 /* ================= lamps ================= */
 const lamp=(id,u,v,name,f=put,z=.05)=>{const g=G([k.frame(6.4,3.2,.35,.35,.7,RIM)],[rb(5.6,2.4,.25,.6,LED(),.08)]);part(id,f(g,u,v,z),{zoom:5});reg(name,g)},dot=(id,u,v,name)=>{const g=G([k.ring(2,1.6,.3,RIM)],[k.cyl(1.6,.35,LED(),{top:1.2})]);part(id,put(g,u,v),{zoom:5});reg(name,g)};
 dot('power',108,664.5,'power');dot('alarm',108,688.5,'alarm');lamp('sdled',782,453,'sd',onSl);
 [[972,561],[1002,561],[972,585],[1002,585]].forEach(([u,v],i)=>lamp('pageled',u,v,'pg'+i));lamp('frzled',942,632.5,'fon');lamp('keytally',908,891,'kon');lamp('busled',948,933,'up');lamp('busled',948,1029,'dn');[['mi0',808,825.5],['mi1',871,825.5],['wi0',808,849.5],['wi1',871,849.5]].forEach(([n,u,v])=>lamp('mwled',u,v,n));

 /* ================= buttons: clear housing with a milky cap that lights ================= */
 const cut=(w,h,r)=>[[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]];
 const kS=(id,name,u,v,pic)=>{const g=G([k.frame(14.7,14.7,.4,.5,.9,RIM)],[holed(cut(13.4,13.4,1.2),[cut(11.2,11.2,.8)],5.7,CLEAR)],[rb(11.2,11.2,5.6,.8,MILK(),.35)]);if(pic)k.put(g,pic(),0,0,5.98);part(id,put(g,u,v),{press:1,zoom:6});reg(name,g)};
 const kL=(id,name,u,v)=>{const m=MILK(),q=k.shape(rc(cut(16.2,16.2,1.4))),o=new T.Path;o.absarc(0,0,7.9,0,2*PI);q.holes.push(o);
  const g=G([k.frame(19.7,19.7,.4,.5,1.1,RIM)],[holed(cut(18.4,18.4,1.6),[cut(16.2,16.2,1.2)],5.7,CLEAR)],[k.mesh(new T.ExtrudeGeometry(q,{depth:5.5,bevelEnabled:true,bevelSize:.3,bevelThickness:.4,bevelOffset:-.3,curveSegments:36,bevelSegments:3}),m)],[lz([[8.1,5.85],[7.5,5.4],[6,4.9],[3,4.55],[.001,4.45]],m,.8)]);part(id,put(g,u,v),{press:1,zoom:7});reg(name,g)};
 /* pictures of patterns 1 to 12: black = the new picture */
 const pat=n=>()=>{const g=new T.Group,q=8,bx=(w,h,x,y)=>k.put(g,rect(w,h,.04,INK),x,y,.02);k.put(g,k.frame(q,q,.04,.25,.01,INK),0,0,.02);let at=[0,0];const h=q/2,c=q/4;
  if([1,3,7,9].includes(n)){at=[n==1||n==7?-c:c,n<4?c:-c];bx(h,h,...at)}else if(n==2||n==8){at=[0,n==2?c:-c];bx(q,h,...at)}else if(n==4||n==6){at=[n==4?-c:c,0];bx(h,q,...at)}else if(n==5)bx(4,4,0,0);else if(n==10)bx(3,q,0,0);else if(n==11){const w=2.9,d=(q-w)/2;for(const x of [-d,d])for(const y of [-d,d])bx(w,w,x,y);at=[2.5,-2.5]}else bx(q,2.9,0,0);
  k.put(g,tx(String(n),n>9?2.3:2.6,{color:W}),at[0],at[1],.08);return g};
 const U=i=>132+i*62.8;[['dkey','DKEY'],['ddsk','DDSK'],['dpinp','DPinP'],['daux','DAUX'],['scln','SCLN'],['spvw','SPVW'],['spgm','SPGM'],0,['user','u1'],['user','u2']].forEach((a,i)=>a&&kS(...a,U(i),752));
 for(let i=0;i<10;i++){kS('auxrow','AUX'+(i+1),U(i),847);kL('pgmrow','PGM'+(i+1),U(i),933.5);kL('pstrow','PST'+(i+1),U(i),1029)}
 for(let i=0;i<12;i++)kS('n'+(i+1),'n'+(i+1),779+(i%3)*63,[573,633,692.5,752][i/3|0],pat(i+1));
 kS('bkgdpatt','PBKGD',987,633);kS('keypatt','PKEY',987,692.5);kS('func','FUNC',987,752);kS('nr','NR',1069,752);kS('rdir','R',1132,752);kS('bkgd','BKGD',808,891.5);kS('tkey','KEY',871,891.5);kS('mix','MIX',808,951);kS('wipe','WIPE',871,951);
 kL('cut','CUT',800,1029);kL('auto','AUTO',878,1029);kL('ftb','LFTB',1160,837.5);kL('pinpon','LPinP',1160,933.5);kL('dskon','LDSK',1160,1029);

 /* ================= dials ================= */
 const sp=(r,d,n)=>{const s=new T.Shape,c=n*8;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=r-d*Math.pow(.5+.5*Math.cos(a*n),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}return s},
  dial=()=>G([lz([[6.8,0],[6.8,1],[6.3,1.5],[.001,1.6]],KN)],[k.ext(sp(6.5,.45,16),9.4,KN,.25),0,0,1.6],[lz([[6.1,11.1],[5.7,12.6],[4.9,13.3],[4.4,13.2],[.001,13.2]],KN)]);
 [203,293,383,473,562].forEach((u,i)=>part(i?'f2':'f1',put(dial(),u,676.5),{turn:1,zoom:6}));part('zdial',put(dial(),1131.5,573),{turn:1,zoom:6});
 {const g=G([k.ring(11,8.7,.5,mt('#121417',{roughness:.6}))],[k.cyl(8.7,.1,HOLE)],[lz([[8.4,0],[8,1.6],[6,2.6],[2.2,3],[2.2,4],[5.2,9.6],[5.2,22.6],[4.4,24.2],[4,24.1],[.001,23.9]],KN)]);part('joy',put(g,1069,632.5),{turn:1,zoom:7})}

 /* ================= fader lever ================= */
 {const x0=X(986),x1=X(1090),c0=X(1026),c1=X(1050),HP=[[284.8,.4],[285.6,2.2],[288.7,6],[295,10.3],[300.7,13.1],[306.6,15],[313,15.7],[320,15.7],[326,15],[331.7,13.1],[337.4,10.3],[343.7,6],[347.2,2.2],[348,.4]],seg=(xa,xb,d,m)=>{const p=[[0,-HP[0][0]],...HP.map(([s,n])=>[Math.max(.1,n-d),-s]),[0,-HP.at(-1)[0]]],o=k.ext(k.shape(p),xb-xa,m,0);o.rotation.y=-PI/2;return G([o,xb,0,.05])};
  const lid=mt('#0b0c0e',{roughness:.45,metalness:.1,envMapIntensity:.4}),g=G([seg(x0,c0,0,lid)],[seg(c1,x1,0,lid)],[seg(c0,c1,2.4,RIM)]),s=316.3,x=(x0+x1)/2,H=mt('#0a0a0b',{metalness:.1,roughness:.4,envMapIntensity:.5});
  k.put(g,rb((c1-c0)-1,12,38,1.2,KN,.3),x,-s,3);const h=lz([[.001,-24],[8.6,-24],[9.4,-22],[10,-15],[10.1,0],[10,15],[9.4,22],[8.6,24],[.001,24]],H);h.rotation.y=PI/2;k.put(g,h,x,-s,41.7);
  for(const q of [-1,1]){const e=G([k.ring(4.8,3.6,.2,RIM)],[screw(2.3,BLK,.4)]);e.rotation.y=q*PI/2;k.put(g,e,x+q*24,-s,41.7)}
  P.add(g);part('fader',g,{at:[x,-s,38],zoom:8})}

 /* ================= hood with the LCD ================= */
 {const xa=X(39),xb=X(728),g=new T.Group,q=Math.atan2(34.4-5.4,193-151.2),LQ=Math.hypot(29,41.8);
  const b=k.ext(k.shape(rc([[-122,20],[-124.6,24.5,.5],[-136.2,29.1,8],[-150.4,34.6,1],[-193.6,4.4,.6],[-194.2,-1],[-160,-1],[-140,8]])),xb-xa-1,TOP,.5);b.rotation.set(PI/2,PI/2,0);k.put(g,b,xa+.5,0,0);
  const F=new T.Group;F.position.set((xa+xb)/2,-151.2,34.4);F.rotation.x=q;g.add(F);const d=v=>-(V(v)-151.2)/Math.cos(q),xm=X(382)-(xa+xb)/2;
  /* silver front with a bright upper edge, and the dark window */
  const wy=(d(510)+d(593))/2,wh=d(510)-d(593),fw=xb-xa-1.5;k.put(F,holed(cut(fw,LQ-1.5,2.4),[cut(189.8,wh,1.4).map(([x,y,r])=>[x+xm,y+wy+LQ/2,r])],1.4,SILV),0,-LQ/2,.15);k.put(F,rb(fw-1,2.6,1,.9,EDGE,.4),0,-1.7,1.2);
  k.put(F,rect(189.6,wh-.2,.25,mt('#050607',{roughness:.15,metalness:.1,envMapIntensity:.6})),xm,wy,.2);k.put(F,rb(186,1,.6,.4,EDGE,.2),xm,d(589),1);
  const sc=k.screen(151.3,15.6,1600,(c,w,h,st)=>HS400_LCD.draw(c,w,h,st.l1!=null||st.on===false?st:{l1:HS400_L[0],l2:HS400_L[1],light:true}));
  P.add(g);k.part('lcd',k.put(F,G([sc,0,0,.12]),xm,(d(529)+d(567))/2,.45),{n:[0,0,1],zoom:9})}

 /* ================= memory card slot ================= */
 {const g=G([k.frame(26,3.7,.5,.5,1.2,BLK)],[rect(25,2.8,.1,HOLE)]),a=new T.Shape;a.moveTo(-9.4,-1.9);a.quadraticCurveTo(-5,-7.8,0,-7.8);a.quadraticCurveTo(5,-7.8,9.4,-1.9);k.put(g,k.ext(a,.1,mt('#020202',{roughness:.7,envMapIntensity:.15}),0),0,0,.05);part('sdslot',onSl(g,843.5,453),{zoom:6})}
 {const c=G([k.frame(4,4.8,.08,.3,.5,WHT)],[k.ext(k.shape([[-.7,.5],[.7,.5],[0,-.7]]),.08,WHT,0),0,.4]);onSl(c,865.5,436)}

 /* ================= rear ================= */
 const N={n:[0,0,1],zoom:6};
 {const R=new T.Group;R.rotation.y=PI;R.position.set(0,0,-.35);B.add(R);const xx=u=>-(u-641.5)/2.993,yy=v=>(v-22)/2.993,ad=(o,u,v,z=.5)=>k.put(R,o,xx(u),yy(v),z),rp=(id,o,p={})=>k.part(id,o,{...N,...p}),s=(x,u,v,h=2.1)=>ad(tx(x,h*1.33,{color:W}),u,v,.62),li=(a,b,v,w=.35)=>ad(rect((b-a)/2.993,w,.04,WHT),(a+b)/2,v,.5),ve=(u,a,b)=>ad(rect(.35,(b-a)/2.993,.04,WHT),u,(a+b)/2,.5),sc=(u,v,r=2.8)=>ad(screw(r,mt('#4a4c4e',{metalness:.7,roughness:.45}),1.2),u,v,.5);
  k.put(R,rb(407.6,116,.5,1,BOX,.1),0,63.4,0);
  /* light plates round the sockets */
  ad(rb((1206-620)/2.993,(104-61)/2.993,.6,1.4,PLT,.1),913,82.5,.5);
  {const p=[[145,64,4],[594,64,4],[594,108,6],[512,108,0],[512,108,0],[407,108,2],[407,169,4],[347,169,4],[347,108,2],[145,108,4]].filter((q,i)=>i!=3&&i!=4).map(([u,v,r])=>[xx(u),yy(v),r/2.993]);k.put(R,plate(p,.6,PLT,.1),0,0,.5)}
  for(const [u,v] of [[129,85],[610,126],[1008,126],[68,372],[1213,372],[469,335],[768,335],[872,335],[1171,335]])sc(u,v);for(const [u,v] of [[45,98],[45,307],[1237,98],[1237,308]])ad(G([k.cyl(3.2,1,BLK)],[k.cyl(1.2,.05,HOLE),0,0,1]),u,v);
  const b=(id,u,v)=>rp(id,ad(G([k.cyl(6.4,.5,BM,{seg:6})],[bnc(false,13.3)]),u,v,1.1));
  /* sockets have a darker metal than the standard one */
  const dk=o=>{o.traverse(m=>{if(m.isMesh&&m.material==NI)m.material=BM});return o},bb=(id,u,v)=>{const o=G([k.cyl(6.4,.5,BM,{seg:6})],[dk(bnc(false,13.3))]);return rp(id,ad(o,u,v,1.1))};
  [644,692,739.5,787,835,883,931,979].forEach((u,i)=>{bb(i%2?'sdithru':'sdiin',u,82.5);s(i%2?'OUT':'IN',u,107.5,1.9)});for(let i=0;i<4;i++){const u=644+i*95.7;s(String(i+1),u+24,121.5,1.9);li(u,u+17,121.5,.3);li(u+31,u+48,121.5,.3);ve(u,115,121.5);ve(u+48,115,121.5)}
  s('SDI INPUTS',813,132,2.1);li(632,780,132);li(846,990,132);s('SDI OUTPUTS',1112,132,2.1);li(1026,1071,132);li(1150,1200,132);
  bb('pgmout',1038,82.5);bb('pgmout',1086,82.5);s('PGM',1061,121.5,1.9);li(1026,1046,121.5,.3);li(1078,1098,121.5,.3);ve(1026,113,121.5);ve(1098,113,121.5);bb('sdiout',1134,82.5);bb('sdiout',1182,82.5);s('1',1134,107.5,1.9);s('2',1182,107.5,1.9);
  for(const u of [668,763.5,859,954.5,1062,1158])ad(screw(2.2,STEEL,1),u,94,1.1);
  bb('ref',378,92);bb('ref',378,143);s('REF',377,174.5,2.1);ad(screw(2.6,mt('#4a4c4e',{metalness:.7,roughness:.45}),1),358,118,1.1);ad(k.cyl(1,.05,HOLE),396,118,1.12);
  rp('lan',ad(rj(16.8,14,0),566.5,89.5,1.1));s('LAN',564,123.5);
  const dsub=(n,male)=>{const w=n==9?8.6:13.6,q=(e,h)=>[[-w+1.1-e,-h,1.6],[w-1.1+e,-h,1.6],[w+e,h,1.6],[-w-e,h,1.6]],g=G([rb(w*2+3.6,12,.6,1.2,SIL,.1)],[holed(q(.5,4.7),[q(0,4.2)],5,SIL),0,0,.5],[plate(q(-.1,4.1),male?1:4.6,mt(male?'#0d0e0f':'#24304e',{roughness:.6}),.05),0,0,.5]),a=n==9?5:8;for(let i=0;i<n;i++){const top=i<a,x=(top?i-(a-1)/2:i-a-(a-2)/2)*(male?1:-1);male?k.put(g,k.cyl(.5,3.4,NI,{seg:12}),x*2.76,top?1.42:-1.42,1.4):k.put(g,k.cyl(.62,.05,HOLE,{seg:12}),x*2.76,top?1.42:-1.42,5.16)}
   for(const c of [-1,1])k.put(g,G([k.cyl(3,4.8,SIL,{seg:6})],[k.cyl(1.4,.06,DEEP),0,0,4.8]),c*(n==9?12.8:16.7),0,.3);return g};
  rp('rs422',ad(dsub(9),479,87,1.1));s('RS-422',478,123.5);rp('tally',ad(dsub(15,1),273,87,1.1));s('TALLY',273,123.5);
  rp('gpi',ad(G([k.cyl(4,.8,BLK)],[k.ring(3.6,1.85,1.8,BLK)],[k.cyl(1.85,.1,HOLE),0,0,1.82]),174,87.5,1.1),{zoom:4});s('GPI',174,123.5);
  rp('gnd',ad(G([k.cyl(3.9,.5,SIL)],[screw(3.4,STEEL,2.4),0,0,.5]),90,85),{zoom:4});s('SIGNAL',96,123.5,2);s('GND',91,112.5,2);{const g=G([rect(.35,2.4,.04,WHT),0,1.9],[rect(5,.35,.04,WHT),0,.7]);for(const x of [-2,0,2]){const q=rect(.35,2.2,.04,WHT);q.rotation.z=-.4;k.put(g,q,x-.2,-.4)}ad(g,90,59)}
  /* mains socket with the wire that holds the plug */
  {const o=[[-23.6,0,3],[-17,-10.6,3],[17,-10.6,3],[23.6,0,3],[17,10.6,3],[-17,10.6,3]],i=[[-11,8,1],[11,8,1],[11,-4.6,3.4],[7,-8.4,1.6],[-7,-8.4,1.6],[-11,-4.6,3.4]].map(([x,y,r])=>[x,-y,r]),g=G([holed(o,[],2.2,BLK)],[holed([[-14,10.6,3],[14,10.6,3],[14,-10.6,3],[-14,-10.6,3]],[i],5.5,BLK)],[plate(i,2.2,DEEP,0)]);for(const [x,y] of [[-6.8,2],[0,-3],[6.8,2]])k.put(g,rect(2,4.6,4.6,STEEL),x,y);for(const q of [-1,1])k.put(g,G([k.cyl(3.8,2,SIL,{seg:6})],[screw(2.4,STEEL,1),0,0,2]),q*19.4,0,2);
   const w=mt('#b4b8b8',{metalness:.8,roughness:.35}),L=[[-19.4,1,4],[-18.6,5,10],[-17,13,24],[-16.6,17,32],[-14,19.5,34],[-7,19.5,34],[-5,23,34],[5,23,34],[7,19.5,34],[14,19.5,34],[16.6,17,32],[17,13,24],[18.6,5,10],[19.4,1,4]];k.put(g,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(L.map(p=>new T.Vector3(...p)),false,'catmullrom',.15),140,1,10),w));rp('acin',ad(g,131,185),{zoom:7,at:[0,0,10]});s('～IN',131,226,2.4)}
  {const g=G([rb(34.6,39,1.2,.6,BLK,.2)],[k.frame(13.4,28,.8,.7,.6,RIM),0,0,1.2]),r=k.ext(k.shape([[-13,0],[13,0],[13,4.6],[0,1.8],[-13,1.2]]),12,mt('#111214',{roughness:.4}),.2);r.rotation.set(PI/2,PI/2,0);k.put(g,r,-6,0,1.2);k.put(g,tx('I',3.6,{color:W}),0,5.6,4.6);k.put(g,tx('O',3.6,{color:W}),0,-6,3.4);rp('psw',ad(g,134.5,311),{zoom:6});s('POWER',134.5,376,2.2);s('ON',68,342.5,2.1);s('OFF',67,276.5,2.1)}
  /* fans: openings round the hub, with four screws */
  for(const v of [197.5,322]){const g=new T.Group,o=19.3,c=7,i=11.2,arc=(a0,a1)=>{const p=[],oct=a=>{const x=Math.cos(a),y=Math.sin(a),m=Math.max(Math.abs(x),Math.abs(y),(Math.abs(x)+Math.abs(y))*o/(2*o-c));return [x*o/m,y*o/m]};for(let j=0;j<=16;j++)p.push(oct(a0+(a1-a0)*j/16));for(let j=16;j>=0;j--){const a=a0+(a1-a0)*j/16;p.push([Math.cos(a)*i,Math.sin(a)*i])}return k.ext(k.shape(p),.06,HOLE,0)},e=.08;
   for(const [a,z] of [[-PI+.2,-PI/3-e],[-PI/3+e,PI/3-e],[PI/3+e,PI-.2]])k.put(g,arc(a,z),0,0,.02);for(const x of [-16.2,16.2])for(const y of [-16.2,16.2])k.put(g,screw(3.2,STEEL,1.6),x,y);rp('fan',ad(g,270,v),{zoom:7})}
  /* which board makes which input or output */
  for(const [n,u0,u1,m,tab,a,z] of [['INPUTS',432,804,618,617.5,[[5,6],[7,8]],[546,691]],['OUTPUTS',836,1208,1022,1021.5,[[3,4],[5,6]],[950,1094]]]){s(n,m,360,2.1);li(u0,m-26,360);li(m+28,u1,360);li(z[0],m-14,318,.3);li(m+14,z[1],318,.3);ve(z[0],318,325);ve(z[1],318,325);ve(m-14,318,326);ve(m+14,318,326);
   ad(k.frame(60/2.993,24/2.993,.05,.3,.01,WHT),tab,338,.5);li(tab-30,tab+30,338,.3);ve(tab,326,350);a.forEach((r,j)=>r.forEach((x,i)=>s(String(x),tab+(i?14:-14),332+j*12,1.8)));const q=n=='INPUTS'?570:1070;s('SLOT1',q,332,1.8);s('SLOT2',q,344,1.8)}
  for(const [u,n] of [[407,1],[1233,1]])for(const [v,j] of [[186,1],[270,2]]){s('SLOT',u,v+5,2);s(String(j),u,v-6,2)}
  /* option slots: blank panels, and the boards as extras, each in one of the places where it fits */
  const slot={I1:[619,186.5],I2:[619,270],O1:[1022,186.5],O2:[1022,270]},blank=(n,id)=>{const g=G([rb(128.5,27.4,1.4,1,mt('#040405',{roughness:.5,envMapIntensity:.3}),.25)]);for(const q of [-1,1])k.put(g,screw(3,mt('#4a4c4e',{metalness:.7,roughness:.45}),1.4),q*60,0,1.5);return rp(id,ad(g,...slot[n]),{zoom:9})},BL={I1:blank('I1','inslot'),I2:blank('I2','inslot'),O1:blank('O1','outslot'),O2:blank('O2','outslot')};
  const dvi=an=>{const o=[[-13.4,-4.2,1.6],[13.4,-4.2,1.6],[13.4,4.2,1.6],[-13.4,4.2,1.6]],g=G([rb(28.8,9.8,.6,.8,SIL,.1)],[holed(o,[o.map(([x,y,r])=>[x*.965,y*.87,r])],3.6,SIL),0,0,.4],[plate(o.map(([x,y,r])=>[x*.955,y*.84,r]),2.6,WH,.05),0,0,.4]),p=[];for(let r=0;r<3;r++)for(let c=0;c<8;c++)p.push([-10.6+c*1.95,(1-r)*1.95]);k.put(g,im(new T.PlaneGeometry(1.15,1.15),HOLE,p,0),0,0,3.2);k.put(g,rect(4.4,.6,.05,DEEP),8.6,0,3.1);if(an)for(const x of [6.9,10.3])for(const y of [-1.5,1.5])k.put(g,rect(1,1,.05,DEEP),x,y,3.2);for(const q of [-1,1])k.put(g,G([k.cyl(2.9,3.6,SIL,{seg:6})],[k.cyl(1.4,.06,DEEP),0,0,3.6]),q*16.4,0,0);return g};
  const pw=x=>(x-784)*.6065-65,done={},board=(n,sl,hd,bs,ds)=>{const g=G([rb(128.5,27.4,1.4,.8,BLK,.2),0,0,.2]);for(const q of [-1,1])k.put(g,G([rb(5.6,27.4,9,1,BLK,.4)],[screw(2.4,STEEL,.8),0,9.6,9.2],[screw(2.4,STEEL,.8),0,-9.6,9.2]),q*61.3,0,.2);
   k.put(g,tx(hd,2.7,{color:W}),0,10.2,1.9);const hw=hd.length*1.02;for(const q of [-1,1])k.put(g,rect(44-hw,.3,.04,WHT),q*(hw+2+(44-hw)/2),10.2,1.85);k.put(g,rect(.3,15,.04,WHT),0,-1,1.85);
   for(const [x,l] of bs){k.put(g,G([k.cyl(6.3,.5,BLK)],[dk(bnc(false,13.3))]),pw(x),-.9,1.8);if(l)k.put(g,tx(l,2.7,{color:W}),pw(x),7.2,1.9)}for(const [x,l] of ds){k.put(g,dvi(l=='DVI-I'),pw(x),-1,1.8);k.put(g,tx(l,2.7,{color:W}),pw(x),6.2,1.9)}
   if(n=='bm7')for(const [p,q] of [[834,860],[924,949]])k.put(g,tx('OUT',2.5,{color:W}),(pw(p)+pw(q))/2,7.4,1.9);rp(n,ad(g,...slot[sl]),{zoom:9});k.extra(n,g);k.extra(n,BL[sl],true)};
  const Y6=[[825,'Y'],[852,'Pb'],[878,'Pr'],[904,'Y'],[930,'Pb'],[956,'Pr']],B4=[[834,'OUT'],[859,'IN'],[924,'OUT'],[949,'IN']];
  board('bm1','I1','SDI INPUTS',B4,[]);board('bm2','I1','ANALOG INPUTS',Y6,[]);board('bm3','I2','DVI INPUTS',[],[[852,'DVI-I'],[932,'DVI-I']]);board('bm6','I2','COMPOSITE INPUTS',B4,[]);board('bm4','O1','ANALOG OUTPUTS',Y6,[]);board('bm7','O1','SDI OUTPUTS',B4.map(([x])=>[x]),[]);board('bm5','O2','DVI / ANALOG OUTPUTS',Y6.slice(0,3),[[932,'DVI-I']])}

 k.screens.push(st=>show(st.LT||st.on===false?fromSim(st):START));show(START);
};
