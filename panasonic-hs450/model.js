/* Panasonic AV-HS450, 3D model: the control panel and the mainframe, side by side.
   Scale: 1 unit = 45 mm. Built in millimetres.
   Shapes and places are measured on the drawings of the operating instructions (3TR006328GAB): pages 20, 30, 31, 32 and 187.
   Colours come from the maker's Switcher and AV Mixer Catalog (April 2012) and from a photo of a used panel. x to the right as you sit at the panel, y up, z towards you. */
window.HS450_L=["KEY    1|Type   |LumKey |Fill   |PVW    ","KEY     | Linear|ChrmOff|    Bus|   Auto"];
window.HS450_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,WH,skin,rc,plate,rb,rect,holed,G,tx,screw,rj,bnc,lz}=t,PI=Math.PI;
 const TOP=rough('#0b0c0e','top',{roughness:.6,metalness:.05,envMapIntensity:.35}),BOX=rough('#0a0b0c','box',{roughness:.65,metalness:.1,envMapIntensity:.35}),HOOD=mt('#5f6264',{roughness:.5,metalness:.5,envMapIntensity:.4}),KN=mt('#070708',{roughness:.7,metalness:0,envMapIntensity:.3}),RIM=mt('#020203',{roughness:.8,metalness:0,envMapIntensity:.15}),BLK=mt('#08090a',{roughness:.7,metalness:0,envMapIntensity:.25}),WHT=mt('#e9eceb',{roughness:.6}),INK=mt('#0c0d0e',{roughness:.7}),W='#e9eceb',D='#101214',
  FRONT=rough('#46413f','front',{roughness:.5,metalness:.35,envMapIntensity:.6}),EAR=mt('#4b4745',{roughness:.5,metalness:.35,envMapIntensity:.6}),CASE=mt('#83878a',{roughness:.5,metalness:.5,envMapIntensity:.55}),BACK=mt('#92969a',{roughness:.55,metalness:.4,envMapIntensity:.55}),HOLE=mt('#030303',{roughness:1,envMapIntensity:0}),
  CLEAR=mt('#d6dcdd',{roughness:.12,metalness:0,transparent:true,opacity:.42,envMapIntensity:1.1}),MILK=()=>{const m=mt('#8f9493',{roughness:.45,metalness:0,envMapIntensity:.3,emissive:'#000000'});m.name='cap';return m},LED=()=>{const m=mt('#15181a',{roughness:.4,metalness:0,envMapIntensity:.4,emissive:'#000000'});m.name='cap';return m};
 const im=(geo,m,L,z)=>{const I=new T.InstancedMesh(geo,m,L.length),q=new T.Matrix4;L.forEach(([x,y],i)=>{q.makeTranslation(x,y,z);I.setMatrixAt(i,q)});return I};
 const M=new T.Group;M.scale.setScalar(1/45);M.position.set(0,-1.2,0);k.scene.add(M);
 /* lamps follow the practice panel; without it they stand as in the brochure: 6 on air, 3 next */
 const LAMP={a:['#c25c08','#ff6a00',.28],r:['#b40f26','#ff0c28',.28],g:['#109058','#00b060',.22]},NONE={PGM6:'r',PST3:'g',BKGD:'a',MIX:'a',power:'g',up:'g',mi0:'g',mi1:'g'},lit={},reg=(name,o)=>{o.traverse(m=>{if(m.isMesh&&m.material.name=='cap')(lit[name]??=[]).push([m.material,m.material.color.clone()])})};
 const show=l=>{for(const n in lit)for(const [m,c] of lit[n]){const q=LAMP[l[n]];if(q){m.color.set(q[0]).convertSRGBToLinear();m.emissive.set(q[1]).convertSRGBToLinear();m.emissiveIntensity=q[2]}else{m.color.copy(c);m.emissive.set('#000000');m.emissiveIntensity=1}}};
 const PG=['WIPE','SQ1','SL1','3D1','SQ2','SL2','3D2'],fromSim=st=>{const L=st.LT||{},l={...L};if(st.on===false)return {};l.power='g';if(!Object.keys(L).length)return {...NONE};if(L.pg>=0)l['pg'+L.pg]='g';l[L.air=='PST'?'dn':'up']='g';if(L.both)l.up=l.dn='g';if(L.ky)l.kon='r';l[(L.mb=='WIPE'?'wi':'mi')+'0']='g';l[(L.mk=='WIPE'?'wi':'mi')+'1']='g';return l};

 /* ================= control panel ================= */
 const A=4.8*PI/180,XP=-271,P=new T.Group;P.position.set(XP,54.4,-150);P.rotation.x=-(PI/2-A);M.add(P);
 const X=u=>(u-652.5)/1.769,V=v=>(v-165)/1.771,put=(o,u,v,z=.05,g=P)=>k.put(g,o,X(u),-V(v),z),part=(id,o,p={})=>k.part(id,o,{n:[0,-.36,.93],...p});
 const PR=[[0,15.6],[14.9,21],[41,0],[242,0],[256,-.35],[270,-1.3],[284,-3.1],[293,-4.8],[298.4,-6]],LO=[[0,14.8],[6,6],[44.8,-12.5],[298.4,-12.5]],hh=(L,s)=>{let i=1;while(i<L.length-1&&s>L[i][0])i++;const [a,x]=L[i-1],[b,y]=L[i];return x+(y-x)*Math.max(0,Math.min(1,(s-a)/(b-a)))};
 const wid=s=>{const r=9,q=s<r?r-s:s>298.4-r?s-298.4+r:0;return 279.9-(r-Math.sqrt(Math.max(0,r*r-q*q)))};
 {const S=[];for(let s=0;s<=298.4;s+=2.984/2)S.push(s);for(const [s] of [...PR,...LO])S.push(s);S.sort((a,b)=>a-b);const U=S.filter((s,i)=>!i||s-S[i-1]>.01);
  const ring=(d,f)=>[...U.map(s=>[wid(s)-d,s]),...U.slice().reverse().map(s=>[-wid(s)+d,s])].map(([x,s])=>[x,-(s+(149.2-s)/149.2*d),f(s)]);
  P.add(skin([ring(1.2,s=>hh(LO,s)),ring(0,s=>Math.min(hh(LO,s)+1.2,hh(PR,s)-.4)),ring(0,s=>hh(PR,s)-1.6),ring(.5,s=>hh(PR,s)-.5),ring(1.6,s=>hh(PR,s))].map(r=>r.slice().reverse()),TOP,{ring:true,lim:.75}));
  const cap=(f,d,up)=>{const r=U.map(s=>[-1,-.33,.33,1].map(q=>[q*(wid(s)-d),-(s+(149.2-s)/149.2*d),f(s)]));P.add(skin(up?r:r.slice().reverse(),up?TOP:BOX,{lim:.9}))};cap(s=>hh(PR,s),1.6,1);cap(s=>hh(LO,s),1.2,0)}
 /* box below the shell */
 {const b=k.ext(k.shape([[18.3,.4],[18.3,-49.7],[279,-27.7],[286,-12],[44,-12]].map(([s,h])=>[-s,h])),538,BOX,.3);const g=new T.Group;b.rotation.set(PI/2,PI/2,0);k.put(g,b,-269,0,0);P.add(g);
  for(const x of [-249.6,0,249.6])for(const s of [38.3,262.5]){const h=-49.7+(s-18.3)*.0844,f=G([lz([[6.2,0],[5.8,3],[5,3.4],[.001,3.4]],mt('#101112',{roughness:.95}))]);f.rotation.x=PI-A;k.put(P,f,x,-s,h)}
  const n=k.text('Not confirmed: the manual does not show the underside',{h:7,color:W});n.rotation.x=PI-A;k.put(P,n,0,-150,-39)}

 /* ---- print ---- */
 const lab=(s,u,v,h=2.1,o={})=>put(tx(s,h*1.33,{color:W,...o}),u,v,.14),hl=(u0,u1,v,w=.35)=>put(rect((u1-u0)/1.769,w,.05,WHT),(u0+u1)/2,v,.08),vl=(u,v0,v1)=>put(rect(.35,(v1-v0)/1.771,.05,WHT),u,(v0+v1)/2,.08);
 {const N=new T.Group;N.position.set(X(1030),-34.4,hh(PR,34.4)+1.25);N.rotation.x=Math.atan2(21,26.1);P.add(N);N.add(tx('Multi-format Live Switcher  AV-HS450',4.2,{color:W}))}
 lab('POWER',239,323);lab('ALARM',239,337);for(let i=0;i<5;i++)lab('F'+(i+1),[298,351,404,458,511][i],349);
 ['KEY','PinP 1/2','DSK 1/2','AUX 1','AUX 2','AUX 3','AUX 4'].forEach((s,i)=>lab(s,219+i*37.2,394.5,2));lab('AMBER 1 / GREEN 2',275,401,1.4);hl(249,253,401,.25);hl(297,301,401,.25);vl(249,396,401);vl(301,396,401);
 lab('MENU FUNCTION / AUX BUS DELEGATION',405,405,2.3);hl(206,327,405);hl(484,603,405);lab('AUX',188,414,2.3);for(const v of [394.5,432.5])hl(187,205,v,.25);vl(187,394.5,409);vl(187,419.5,432.5);
 lab('PGM/A',187,484,2.3);lab('PST/B',187,540,2.3);for(let i=0;i<16;i++)lab(`${i+1} / ${i+17}`,219+i*37.2,511.5,2);
 for(let i=0;i<6;i++)lab(String(i+1),647+(i%3)*37,i<3?357.5:393,2);lab('USER',683,405,2.3);hl(633,668,405);hl(698,734,405);
 for(let i=0;i<10;i++)lab(String(i+1),864+(i%3)*37+(0),[287,322,358,393][i/3|0],2);lab('XPT DSBL',901,393,2);lab('EFF DSLV',938,393,2);lab('MEMORY / PATTERN',884,405,2.3);
 lab('PAGE',989,262,2.1);[['WIPE',980,279.5],['SQ1',980,293.7],['SL1',980,307.8],['3D1',980,322],['SQ2',998,293.7],['SL2',998,307.8],['3D2',998,322]].forEach(([s,u,v])=>lab(s,u,v,1.45));
 lab('Z',1086,290,2.1);lab('POSITIONER',1063,350,2.2);lab('WIPE DIRECTION',1064,396,2.2);lab('MIX',854.5,420,2);lab('WIPE',854.5,434,2);lab('ON',896,467,1.8);
 put(rb((1130-175)/1.769,1.3,.35,.6,mt('#1b2f9e',{roughness:.4,emissive:'#1430ff',emissiveIntensity:.12}),.05),652.5,588,.02);
 /* raised frame round the memory keys */
 put(rb(260/1.769,160/1.771,.35,2,mt('#0f1113',{roughness:.7,envMapIntensity:.3}),.05),884,332,-.28);put(k.frame(33/1.769,69/1.771,.12,.35,1.5,mt('#8d9292')),989.5,290.5,.08);
 {const L=[];[[614,820,14],[631,831,13],[648,842,12],[665,852.5,11]].forEach(([v,u,n])=>{for(let i=0;i<n;i++)L.push([X(u+i*21.3),-V(v),hh(PR,V(v))])});for(const [x,y,z] of L)k.put(P,k.cyl(1.25,.7,TOP,{top:.7,seg:16}),x,y,z-.1)}

 /* ---- lamps ---- */
 const lamp=(id,u,v,name)=>{const g=G([k.frame(4,4,.35,.4,.7,RIM)],[rb(3.1,3.1,.25,.5,LED(),.08)]);part(id,put(g,u,v,.05),{zoom:5});reg(name,g)};
 lamp('power',219,323,'power');lamp('alarm',219,337,'alarm');lamp('sdled',655,270,'sd');lamp('keytally',896,459,'kon');lamp('busled',908,484,'up');lamp('busled',908,540,'dn');
 [['mi0',836,420],['mi1',873,420],['wi0',836,434],['wi1',873,434]].forEach(([n,u,v])=>lamp('mwled',u,v,n));
 [[980,272],[980,286],[980,300],[980,315],[998,286],[998,300],[998,315]].forEach(([u,v],i)=>lamp('pageled',u,v,'pg'+i));

 /* ---- buttons: clear housing with a milky cap that lights ---- */
 const cut=(w,h,r)=>[[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]];
 const kS=(id,name,u,v,s,pic)=>{const g=G([k.frame(14.2,14.2,.5,.6,.9,RIM)],[holed(cut(13,13,1.4),[cut(10.7,10.7,.8)],5.3,CLEAR)],[rb(10.7,10.7,4.9,.7,MILK(),.25)]),z=5.2;
  if(pic)k.put(g,pic(),0,0,z-.02);
  else if(s&&s.includes('^')){const [a,b]=s.split('^');k.put(g,tx(a,(a.length>5?2:2.6),{color:D}),0,2.4,z);k.put(g,tx(b,(b.length>5?2:2.6),{color:D}),0,-2.4,z);k.put(g,rect(9.6,.25,.03,INK),0,0,z-.02)}
  else if(s)k.put(g,tx(s,s.split('\n').length>2?2.7:3,{color:D}),0,0,z);
  part(id,put(g,u,v),{press:1,zoom:6});reg(name,g)};
 const kL=(id,name,u,v,s)=>{const m=MILK(),q=k.shape(rc(cut(14.6,14.6,1.6))),o=new T.Path;o.absarc(0,0,6.6,0,2*PI);q.holes.push(o);
  const g=G([k.frame(18.8,18.8,.5,.6,1.2,RIM)],[holed(cut(17.6,17.6,2.2),[cut(14.6,14.6,1.4)],5.2,CLEAR)],[k.mesh(new T.ExtrudeGeometry(q,{depth:4.7,bevelEnabled:true,bevelSize:.3,bevelThickness:.4,bevelOffset:-.3,curveSegments:36,bevelSegments:3}),m)],[lz([[6.9,5.05],[6.3,4.75],[5,4.45],[2.5,4.25],[.001,4.2]],m,.8)]);
  if(s)k.put(g,tx(s,3.7,{color:D}),0,0,4.95);part(id,put(g,u,v),{press:1,zoom:7});reg(name,g)};
 const U=i=>219+i*37.2;
 ['KEY^CKEY','PinP1^PinP2','DSK1^DSK2','TIME^CBGD','BKGD','IMAGE A^IMAGE B','FMEM^SDCard','CTL^CAM','XPT^MV','IN^OUT','CONFIG^SYS'].forEach((s,i)=>kS('m'+i,'m'+i,U(i),377,s));kS('hold','hold',591,341,'HOLD');
 for(let i=0;i<16;i++){const id=i<15?0:'shift',s=i<15?'':'SHIFT';kS(id||'auxrow','AUX'+(i+1),U(i),432,s);kL(id||'pgmrow','PGM'+(i+1),U(i),484,s);kL(id||'pstrow','PST'+(i+1),U(i),540,s)}
 for(let i=0;i<6;i++)kS('user','u'+(i+1),647+(i%3)*37,i<3?341:377);
 [['shotmem','SHOT','SHOT\nMEM'],['wipemem','WMEM','BKGD\nWIPE\nMEM'],['pinpmem','PMEM','PinP\nMEM'],['cammem','CMEM','CAM\nMEM']].forEach(([a,b,s],i)=>kS(a,b,777,[270,306,341,377][i],s));
 [['stor','STOR','STOR'],['recall','RECALL','RE\nCALL'],['del','DEL','DEL'],['undo','UNDO','UNDO']].forEach(([a,b,s],i)=>kS(a,b,814,[270,306,341,377][i],s));
 /* small pictures of wipe patterns 1 to 12: black = the new picture */
 const pat=n=>()=>{const g=new T.Group,q=6.8,bx=(w,h,x,y)=>k.put(g,rect(w,h,.04,INK),x,y,.02);k.put(g,k.frame(q,q,.04,.22,.01,INK),0,0,.02);let at=[0,0];const h=q/2,c=q/4;
  if([1,3,7,9].includes(n)){at=[n==1||n==7?-c:c,n<4?c:-c];bx(h,h,...at)}else if(n==2||n==8){at=[0,n==2?c:-c];bx(q,h,...at)}else if(n==4||n==6){at=[n==4?-c:c,0];bx(h,q,...at)}else if(n==5)bx(2.4,2.4,0,0);else if(n==10)bx(2.4,q,0,0);else if(n==11)k.put(g,k.cyl(2.2,.04,INK),0,0,.02);else bx(q,2.6,0,0);
  k.put(g,tx(String(n),2,{color:W}),at[0],at[1],.08);return g};
 for(let i=0;i<12;i++)kS(i<10?'num':i==10?'xptdsbl':'effdslv','n'+(i+1),864+(i%3)*37,[270,306,341,377][i/3|0],'',pat(i+1));
 kS('bkgdpatt','PBKGD',988,341,'BKGD\nPATT');kS('keypatt','PKEY',988,377,'KEY\nPATT');kS('nr','NR',1045,377,'N/R');kS('rdir','R',1082,377,'R');
 kS('bkgd','BKGD',836,459,'BKGD');kS('tkey','KEY',873,459,'KEY');kS('mix','MIX',836,494,'MIX');kS('wipe','WIPE',873,494,'WIPE');kL('cut','CUT',831,540,'CUT');kL('auto','AUTO',877,540,'AUTO');
 [['keyon','LKEY',1040,427,'KEY\nON'],['ftb','LFTB',1086,427,'FTB\nON'],['pinpon','LPinP1',1040,484,'PinP1\nON'],['pinpon','LPinP2',1086,484,'PinP2\nON'],['dskon','LDSK1',1040,540,'DSK1\nON'],['dskon','LDSK2',1086,540,'DSK2\nON']].forEach(a=>kL(...a));

 /* ---- dials ---- */
 const sp=(r,d,n)=>{const s=new T.Shape,c=n*8;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=r-d*Math.pow(.5+.5*Math.cos(a*n),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}return s},
  dial=()=>G([lz([[7.6,0],[7.6,1],[7,1.6],[.001,1.7]],KN)],[k.ext(sp(6.9,.45,20),9.6,KN,.25),0,0,1.8],[lz([[6.6,11.5],[6.2,13.2],[5.4,14],[.001,14]],KN)]);
 [298,351,404,458,511].forEach((u,i)=>part(i?'f2':'f1',put(dial(),u,330),{turn:1,zoom:6}));part('zdial',put(dial(),1086,270),{turn:1,zoom:6});
 {const g=G([k.ring(14.5,11,.25,mt('#15171a',{roughness:.6}))],[lz([[11,0],[10,2.6],[7.6,4.6],[4,5.6],[3,5.8],[3,12],[6.6,20],[6.8,21],[6.8,36.4],[6.2,37.8],[.001,38]],KN)]);for(const z of [24,26,28.5,31])k.put(g,k.ring(6.95,6.6,.5,RIM),0,0,z);part('joy',put(g,1063,324),{turn:1,zoom:7})}

 /* ---- fader lever ---- */
 {const x0=X(922),x1=X(1004),a=164,b=227,N=20,hp=s=>7.8*Math.pow(Math.sin(PI*(s-a+3)/(b-a+6)),.6),seg=(xa,xb,s0,s1,d,m)=>{const p=[[0,-s0]];for(let i=0;i<=N;i++){const s=s0+(s1-s0)*i/N;p.push([Math.max(.1,hp(s)-d),-s])}p.push([0,-s1]);const o=k.ext(k.shape(p),xb-xa,m,0);o.rotation.y=-PI/2;return G([o,xb,0,.05])},c0=X(956),c1=X(970.5);
  const g=G([seg(x0,c0,a,b,0,BLK)],[seg(c1,x1,a,b,0,BLK)],[seg(c0,c1,a,b,1.8,RIM)]),s=196.5,x=(x0+x1)/2,gm=mt('#5d5a63',{metalness:.7,roughness:.38}),h=k.cyl(8.5,45,gm,{seg:48});h.rotation.y=PI/2;
  k.put(g,rb(6.4,11,44,1.2,BLK,.3),x,-s,1);k.put(g,h,x-22.5,-s,45.3);for(const q of [-1,1]){const e=k.cyl(7.6,.3,BLK);e.rotation.y=q*PI/2;k.put(g,e,x+q*22.5,-s,45.3)}
  P.add(g);part('fader',g,{at:[x,-s,40],zoom:8})}

 /* ---- hood with the LCD ---- */
 {const xa=X(202),xb=X(607),g=new T.Group,b=k.ext(k.shape(rc([[-15,15],[-15.5,21.5],[-24.8,32.8,1],[-27.7,34.5,1.5],[-72.2,3.4,1.2],[-72.6,-.5],[-42,-.5]])),xb-xa,HOOD,.6);b.rotation.set(PI/2,PI/2,0);k.put(g,b,xa,0,0);
  const q=Math.atan2(31.1,44.5),F=new T.Group;F.position.set((xa+xb)/2,-49.95,18.95);F.rotation.x=q;g.add(F);const yf=v=>(49.95-V(v))/Math.cos(q),mid=yf(254);
  k.put(F,k.frame(198,(278-230)/1.771/Math.cos(q)+4,.5,2,1.5,mt('#7f8386',{roughness:.4,metalness:.7})),0,mid,.55);
  const sc=k.screen(152.6,18,1600,(c,w,h,st)=>HS450_LCD.draw(c,w,h,st.l1!=null?st:{l1:HS450_L[0],l2:HS450_L[1],light:true}));
  k.put(F,rb(194,(278-230)/1.771/Math.cos(q),.3,1,mt('#050607',{roughness:.12,metalness:.1,envMapIntensity:.6}),.05),0,mid,.6);
  P.add(g);const L=G([rect(153.6,19,.05,RIM)],[sc,0,0,.12]);k.part('lcd',k.put(F,L,0,yf(251),1),{n:[0,0,1],zoom:9})}

 /* ---- memory card slot ---- */
 {const g=G([lz([[13.4,.12],[13.2,.2],[11.5,-.0],[11.4,.05]],TOP)]);const fl=(q)=>{const s=new T.Shape;s.absarc(0,0,12.6,q>0?.32:PI+.32,q>0?PI-.32:2*PI-.32);return k.ext(s,.12,mt('#020202',{roughness:.8,envMapIntensity:.1}),0)};k.put(g,fl(1),0,0,.05);k.put(g,fl(-1),0,0,.05);k.put(g,k.frame(28,4.4,.9,.7,1,BLK),0,0,.05);k.put(g,rect(26.6,3,.2,HOLE),0,0,.1);
  const c=G([k.frame(4.2,5,.08,.3,.4,WHT)],[k.ext(k.shape([[-1,.8],[1,.8],[0,-.9]]),.08,WHT,0)]);k.put(g,c,11,-10.2,.05);part('sdslot',put(g,691,271),{zoom:6})}

 /* ---- rear of the panel ---- */
 const N={n:[0,0,1],zoom:6};
 {const R=new T.Group;R.matrixAutoUpdate=true;R.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));R.position.set(0,-18.3,0);P.add(R);
  const ad=(o,px,py,z=.3)=>k.put(R,o,-(px-839.5)/2.955,21-(238-py)/2.955,z),rp=(id,o,p={})=>k.part(id,o,{...N,...p}),s=(x,px,py,h=2.4)=>ad(tx(x,h*1.33,{color:W}),px,py,.35);
  const L=[],row=(a,b,y)=>{for(let u=a;u<=b;u+=16.2)L.push([-(u-839.5)/2.955,21-(238-y)/2.955])};row(109,243,147);row(288,340,147);row(450,1055,147);row(1164,1395,147);row(109,243,169.5);row(288,1575,169.5);R.add(im(new T.PlaneGeometry(2.5,5.6),mt('#4b4e50'),L,.32));R.add(im(new T.PlaneGeometry(1.9,5),HOLE,L,.36));
  for(const [u,v] of [[113,84],[391,139]])if(v==84)ad(screw(2.4,STEEL,1.2),u,v);
  for(const u of [64,1615])ad(G([k.ring(3.2,1,.5,STEEL)],[k.cyl(1,.2,DEEP)]),u,133);
  {const g=G([rb(22,16,1.6,1,BLK,.2)],[k.frame(19,13,.6,.7,.5,RIM),0,0,1.6]),r=k.ext(k.shape([[-8.6,0],[8.6,0],[8.6,1.3],[0,2],[-8.6,4]]),10.6,mt('#17181a',{roughness:.45}),.15);r.rotation.x=PI/2;k.put(g,r,0,5.3,1.6);rp('psw',ad(g,160,84))}
  s('POWER',160,128.5);s('ON',183,116,2.1);
  const dc=()=>G([rb(12.6,12.6,1.4,.5,BLK,.15)],[k.ring(5,3.3,.4,mt('#1a1c1e')),0,0,1.4],[k.cyl(3.3,.1,HOLE),0,0,1.42],[k.cyl(1.05,1.5,NI),0,0,1.4]);
  rp('dcin',ad(dc(),243,101));rp('dcin',ad(dc(),294,101));s('12V⎓IN 2',241,128.5,2);s('12V⎓IN 1',299,128.5,2);
  {const g=new T.Group;for(const [x,r,m] of [[6.4,1.3,0],[-6.4,1.3,0]])k.put(g,k.ring(r,r-.3,.05,WHT),x,0);k.put(g,k.ring(2,1.6,.05,WHT));k.put(g,k.cyl(.7,.05,WHT));for(const q of [-1,1])k.put(g,rect(3,.25,.05,WHT),q*3.5,0);k.put(g,tx('+',2.6,{color:W}),6.4,0,.1);k.put(g,tx('−',2.6,{color:W}),-6.4,0,.1);ad(g,340,117)}
  rp('pgnd',ad(G([k.cyl(4.4,.5,SIL)],[screw(3.6,STEEL,2.4),0,0,.5]),243,54));s('SIGNAL',283,53,2);s('GND',283,43,2);
  /* cable clamps */
  for(const [u,v] of [[353,60],[397,104]]){const g=G([rb(12.6,13,1.2,.6,BLK,.2)],[screw(2.3,STEEL,1),0,3.6,1.2],[rect(12.6,.4,.06,RIM),0,-4.2,1.2]);ad(g,u,v)}
  {const g=G([k.cyl(5,4,BLK)],[rb(4.6,24,2.2,2,BLK,.4),0,-10.6,3.4]);g.rotation.z=.35;const h=rb(5,14,2.2,2.2,BLK,.4);k.put(g,h,-1.5,6,3.4);ad(g,243,101,2)}
  rp('contrast',ad(screw(2.6,STEEL,1),391,139),{zoom:4});s('LCD CONTRAST',391,154,2.1);
  rp('pmf',ad(rj(16.6,14,0),515,102));s('MAINFRAME',516,128.5);
  rp('service',ad(G([k.frame(6.4,3.8,.5,.4,.4,STEEL)],[rect(5.6,3,.1,HOLE)],[k.box(2.4,2.6,1.2,WHT),1.4,0,.5]),1108,134),{zoom:4});s('NORMAL',1078,134.5,2.1);s('SERVICE',1140,134.5,2.1);
  rp('pgpi',ad(dsub(25,19.5,23.5),1254,102));s('TALLY/GPI',1254,128.5)}

 function dsub(n,hw,sx){const q=s=>[[-hw*s+.9,-4],[hw*s-.9,-4],[hw*s,4],[-hw*s,4]].map(p=>[...p,1.8]),x=G([rb(hw*2+4,11.6,.7,.8,SIL,.1)]);k.put(x,holed(q(1),[q(.95).map(([a,b,r])=>[a,b*.86,r])],4.6,SIL),0,0,.6);k.put(x,plate(q(.94).map(([a,b,r])=>[a,b*.84,r]),4,mt('#0d0e0f',{roughness:.6}),.05),0,0,.6);
  const R=n==50?[17,16,17]:[Math.ceil(n/2),n>>1],pt=[];R.forEach((c,r)=>{for(let i=0;i<c;i++)pt.push([-(i-(c-1)/2)*2.76,n==50?2.3-r*2.3:r?-1.42:1.42])});k.put(x,im(new T.CircleGeometry(.72,12),NI,pt,0),0,0,4.67);k.put(x,im(new T.CircleGeometry(.55,12),HOLE,pt,0),0,0,4.7);
  for(const s of [1,-1])k.put(x,G([k.cyl(3,4.4,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,4.42]),s*sx,0,.3);return x}

 /* ================= mainframe ================= */
 const F=new T.Group;F.position.set(310,3,0);M.add(F);const Z1=226,H=86;
 {const b=k.ext(k.shape([[-210,0],[210,0],[210,H],[-210,H]]),453,CASE,.4);k.put(F,b,0,0,-453+Z1);
  /* top cover with its screws and the seam near the rear */
  const top=rb(419,420,.9,1,CASE,.15);top.rotation.x=-PI/2;k.put(F,top,0,H,Z1-453+29+210);for(const x of [-198,198])for(const d of [49,250,430]){const s=G([k.ring(6,4,.2,STEEL)],[screw(3.6,STEEL,1.2)]);s.rotation.x=-PI/2;k.put(F,s,x,H+.95,Z1-453+d)}
  for(const s of [-1,1]){const g=new T.Group;g.rotation.y=s*PI/2;k.put(F,g,s*210,0,Z1);k.put(g,rb(40,84,1.8,.6,EAR,.2),s*20,43,0);for(const [d,y] of [[12,72],[12,14],[32,43]])k.put(g,screw(4,STEEL,2.4),s*d,y,1.8);
   k.put(F,holed([[0,-1,1],[31,-1,1],[31,87,1],[0,87,1]].map(([x,y,r])=>[s*x,y,r]),[8.8+0,85-8.8+.0].map(y=>{const c=[s*23.2,y];return [[c[0]-5,c[1]-3,3],[c[0]+5,c[1]-3,3],[c[0]+5,c[1]+3,3],[c[0]-5,c[1]+3,3]]}),2,EAR),s*210,0,Z1-2)}
  const n=k.text('Not confirmed: the manual does not show the underside',{h:9,color:D});n.rotation.x=PI/2;k.put(F,n,0,-.45,0)}
 /* front */
 {const g=new T.Group;g.position.set(0,0,Z1);F.add(g);const x=u=>(u-728.5)/2.952+0,y=v=>(575-v)/2.95-1,ad=(o,u,v,z=18.1)=>k.put(g,o,x(u),y(v),z),L=[];
  k.put(g,rb(420,86,18,.8,FRONT,.4),0,43,0);
  for(let r=0;r<14;r++)for(const [a,n] of [[502,4],[950,25]])for(let i=0;i<n;i++)L.push([x(a+i*13.63),y(354+r*13.55)]);
  const vent=im(new T.PlaneGeometry(2.6,2.6),HOLE,L,18.1);k.part('grille',(g.add(vent),vent),{...N,zoom:9,at:[130,40,18]});
  const tl=(s,u,v,h=2.3)=>ad(tx(s,h*1.33,{color:'#d9d6d2'}),u,v,18.12);
  for(const [u,n] of [[219,1],[814,2]]){tl('POWER'+n,u,365,2.5);tl('OFF',u-26,375,2);tl('ON',u+30,375,2);const w=G([rb(27,12.6,1,.8,BLK,.15)]),r=k.ext(k.shape([[-12.4,0],[12.4,0],[12.4,4.4],[0,1.6],[-12.4,1.2]]),10.4,mt('#111214',{roughness:.4}),.15);r.rotation.x=PI/2;k.put(w,r,0,5.2,1);k.put(w,tx('O',5,{color:W}),-6.4,0,2.75);const I=tx('I',5,{color:W});I.rotation.y=-.22;k.put(w,I,5.5,0,4.1);k.part('mpsw',ad(w,u,400,18),{...N});
   for(const [v,id,nm] of [[387,'mpled','power'],[414,'maled','alarm']]){const l=G([k.frame(4.4,4.4,.35,.4,.8,RIM)],[rb(3.5,3.5,.25,.5,LED(),.08)]);k.part(id,ad(l,u+81,v),{...N,zoom:5});reg(nm,l);ad(tx((id=='mpled'?'POWER':'ALARM')+n,3,{color:'#d9d6d2',align:'left'}),u+113,v,18.12)}}
  for(const u of [132,1321])ad(G([lz([[5.2,0],[5.2,2.4],[4,4],[.001,4.4]],BLK)],[rect(5,.9,.1,DEEP),0,0,4.4],[rect(.9,5,.1,DEEP),0,0,4.4]),u,437);
  tl('Multi-format Live Switcher  AV-HS450',1179,555,3.4)}
 /* rear */
 {const R=new T.Group;R.rotation.y=PI;R.position.set(0,0,Z1-453);F.add(R);const xx=u=>(u-728.5)/2.952,yy=v=>(276-v)/2.95-1,ad=(o,u,v,z=.5)=>k.put(R,o,xx(u),yy(v),z),rp=(id,o,p={})=>k.part(id,o,{...N,...p}),s=(x,u,v,h=2.3)=>ad(tx(x,h*1.33,{color:D}),u,v,.55),li=(a,b,v,w=.3)=>ad(rect((b-a)/2.952,w,.04,INK),(a+b)/2,v,.5),ve=(u,a,b)=>ad(rect(.3,(b-a)/2.95,.04,INK),u,(a+b)/2,.5),sc=(u,v,r=2.6)=>ad(screw(r,STEEL,1.2),u,v,.5);
  k.put(R,rb(416,84,.5,.5,BACK,.1),0,43,0);
  const head=(t,u,v,a,b)=>{const w=t.length*2.05*1.3+2;s(t,u,v,2.5);li(a,u-w,v);li(u+w,b,v)};
  head('SLOT A',165,28,133,499);head('SLOT B',590,28,558,905);head('SDI INPUTS',180,138,133,927);head('SDI OUTPUTS',180,197,133,362);head('DVI-D OUTPUTS',433,197,377,604);
  const brk=(a,b,t)=>{const m=(a+b)/2;s(t,m,37,2);const w=t.length*3+3;li(a,m-w,37);li(m+w,b,37);ve(a,37,42);ve(b,37,42)};brk(198,293,'IN/OUT A1');brk(340,435,'IN/OUT A2');brk(623,718,'IN/OUT B1');brk(765,860,'IN/OUT B2');
  const b=(id,u,v)=>rp(id,ad(G([k.cyl(6.6,.5,NI,{seg:6})],[bnc(false,13.3)]),u,v));
  [175,222,269,316,364,411,457,504,552,600,646,693,741,788,836,882].forEach((u,i)=>{b(i<8?'sdiin1':i<12?'sdiin9':'sdiin13',u,169);s(String(i+1),u,149,1.9)});for(const u of [198,293,387,482,576,670,765,859])sc(u,157,2.2);
  ad(k.frame((928-529)/2.952,(192-141)/2.95,.05,.3,1.6,INK),728.5,166.5,.5);ad(k.frame((928-717)/2.952,(189-144)/2.95,.05,.3,1.6,INK),822.5,166.5,.5);s('C/C',913,149,1.9);s('U/C',913,180,1.9);
  [151,199].forEach(u=>b('sdiout1',u,229));[245,292,339].forEach((u,i)=>{b('sdiout2',u,229);s(String(i+2),u,206,1.9)});li(151,199,206);ve(151,206,211);ve(199,206,211);s('1',166,205.5,1.9);for(const [u,v] of [[175,216],[270,216],[361,215],[498,207],[136,160]])sc(u,v,2.2);
  /* DVI-D: 24 contacts and the flat blade */
  const dvi=()=>{const o=[[-13.4,-4.2,1.6],[13.4,-4.2,1.6],[13.4,4.2,1.6],[-13.4,4.2,1.6]],g=G([rb(28.8,9.8,.6,.8,SIL,.1)],[holed(o,[o.map(([x,y,r])=>[x*.965,y*.87,r])],3.6,SIL),0,0,.4],[plate(o.map(([x,y,r])=>[x*.955,y*.84,r]),2.6,WH,.05),0,0,.4]),p=[];for(let r=0;r<3;r++)for(let c=0;c<8;c++)p.push([-10.6+c*1.95,(1-r)*1.95]);k.put(g,im(new T.PlaneGeometry(1.15,1.15),HOLE,p,0),0,0,3.2);k.put(g,rect(4.4,.6,.05,DEEP),8.6,0,3.1);for(const q of [-1,1])k.put(g,G([k.cyl(2.9,3.6,SIL,{seg:6})],[k.cyl(1.4,.06,DEEP),0,0,3.6]),q*16.4,0,0);return g};
  rp('dviout',ad(dvi(),434,229));rp('dviout',ad(dvi(),554,229));s('5',434,207,1.9);s('6',562,207,1.9);rp('lan',ad(rj(16.6,14,0),655,220));rp('panelsock',ad(rj(16.6,14,0),715,220));s('LAN',655,250);s('PANEL',714,250);
  rp('mgpi',ad(dsub(50,27.4,30.6),855,219));s('TALLY/GPI',854,249);rp('editor',ad(dsub(9,8.6,12.8),1021,167));s('EDITOR',1021,191);rp('com',ad(dsub(9,8.6,12.8),1021,223));s('COM',1021,247);
  b('ref',1107,168);b('ref',1107,220);ad(k.frame(16.6,34,.05,.3,8,INK),1107,194,.5);sc(1129,192,2.8);s('REF',1066,194,2.3);{const a=G([rect(.35,5.4,.04,INK),0,.6],[k.ext(k.shape([[0,-3.4],[-1,-1],[1,-1]]),.04,INK,0)]);ad(a,1080,194,.5)}
  rp('mgnd',ad(G([k.cyl(4.4,.5,SIL)],[screw(3.6,STEEL,2.4),0,0,.5]),1197,209));s('SIGNAL',1163,203,2.2);s('GND',1154,215,2.2);{const g=G([rect(.35,2,.04,INK),0,1.6],[rect(5,.35,.04,INK),0,.5]);for(const x of [-2.2,-.2,1.8]){const q=rect(.35,2.2,.04,INK);q.rotation.z=-.4;k.put(g,q,x-.2,-.5)}ad(g,1177,216,.5)}
  for(const [u,v] of [[921,30],[954,161],[954,181],[1171,161],[1171,184],[1235,30]])sc(u,v,3);
  /* fans: black openings round the hub, with four bars */
  for(const [u,q] of [[1006,1],[1143,-1]]){const g=new T.Group,o=16.6,c=5.6,i=11.9,arc=(a0,a1)=>{const p=[],oct=a=>{const x=Math.cos(a),y=Math.sin(a),m=Math.max(Math.abs(x),Math.abs(y),(Math.abs(x)+Math.abs(y))*o/(2*o-c));return [x*o/m,y*o/m]};for(let j=0;j<=14;j++)p.push(oct(a0+(a1-a0)*j/14));for(let j=14;j>=0;j--){const a=a0+(a1-a0)*j/14;p.push([Math.cos(a)*i,Math.sin(a)*i])}return k.ext(k.shape(p),.06,HOLE,0)};
   const e=.09,D=q>0?[[.14,2.1-e],[2.1+e,4.18-e],[4.18+e,2*PI-.14]]:[[PI+.14,PI+2.1-e],[PI+2.1+e,PI+4.18-e],[PI+4.18+e,3*PI-.14]];for(const [a,z] of D)k.put(g,arc(a,z),0,0,.02);for(const x of [-1,1])for(const y of [-1,1])k.put(g,screw(3.2,STEEL,1.6),x*15.9,y*15.9);rp('fan',ad(g,u,82,.5),{zoom:7})}
  {li(937,1080,171);ve(937,46,171);ve(1208,52,142);li(1134,1208,142)}
  /* mains sockets with a wire that holds the plug */
  for(const [v,n] of [[95,1],[203,2]]){const o=[[-3.4,22.3,3],[3.4,22.3,3],[13.4,12,3],[13.4,-12,3],[3.4,-22.3,3],[-3.4,-22.3,3],[-13.4,-12,3],[-13.4,12,3]],i=[[-11,8,1],[11,8,1],[11,-4.6,3.4],[7,-8.4,1.6],[-7,-8.4,1.6],[-11,-4.6,3.4]],g=G([holed(o,[],2,BLK)],[holed([[-13.6,10.6,3],[13.6,10.6,3],[13.6,-10.6,3],[-13.6,-10.6,3]],[i],5.5,BLK)],[plate(i,2.2,DEEP,0)]);
   for(const [x,y] of [[-7,-2],[0,3],[7,-2]])k.put(g,rect(2,4.6,4.6,STEEL),x,y);for(const y of [-18.6,18.6])k.put(g,screw(3.4,STEEL,1.2),0,y,2);
   const w=mt('#b4b8b8',{metalness:.8,roughness:.35}),L=[[-15.6,-5,1],[-15.6,-5,7],[-15,-3,20],[-14.4,-1,34],[-14.2,9,36],[-11,11.6,36],[11,11.6,36],[14.2,9,36],[14.4,-1,34],[15,-3,20],[15.6,-5,7],[15.6,-5,1]];k.put(g,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(L.map(p=>new T.Vector3(...p)),false,'catmullrom',.15),120,.9,10),w));
   g.rotation.z=-.62;rp('acin',ad(g,1278,v),{zoom:7,at:[0,0,10]});s('～ IN'+n,1230,v-35,2.4)}
  /* option slots: blank panels, and the boards as extras */
  const slot={A:316,B:741},sy=86,blank=n=>{const g=G([rb(130,27.4,1.4,1.2,BACK,.25)]);for(const q of [-1,1])k.put(g,screw(3,STEEL,1.4),q*60,0,1.5);return rp('slot'+n.toLowerCase(),ad(g,slot[n],sy),{zoom:9})},bA=blank('A'),bB=blank('B');
  const pw=x=>(x-784)*.6065-65,dv=an=>{const g=dvi();if(an)for(const x of [6.9,10.3])for(const y of [-1.5,1.5])k.put(g,rect(1,1,.05,DEEP),x,y,3.2);return g},board=(n,sl,hd,bs,ds)=>{const g=G([rb(129.6,27.4,1.4,.8,BLK,.2),0,0,.2]);for(const q of [-1,1])k.put(g,G([rb(5.6,27.4,9,1,BLK,.4)],[screw(2.4,STEEL,.8),0,9.6,9.2],[screw(2.4,STEEL,.8),0,-9.6,9.2]),q*61.8,0,.2);
   k.put(g,tx(hd,2.7,{color:W}),0,10.2,1.9);const hw=hd.length*1.02;for(const q of [-1,1])k.put(g,rect(44-hw,.3,.04,WHT),q*(hw+2+(44-hw)/2),10.2,1.85);k.put(g,rect(.3,15,.04,WHT),0,-1,1.85);
   for(const [x,l] of bs){k.put(g,G([k.cyl(6.3,.5,BLK)],[bnc(false,13.3)]),pw(x),-.9,1.8);if(l)k.put(g,tx(l,2.7,{color:W}),pw(x),7.2,1.9)}for(const [x,l] of ds){k.put(g,dv(l=='DVI-I'),pw(x),-1,1.8);k.put(g,tx(l,2.7,{color:W}),pw(x),6.2,1.9)}
   if(n=='bm7')for(const [p,q] of [[834,860],[924,949]]){const m=(pw(p)+pw(q))/2;k.put(g,tx('OUT',2.5,{color:W}),m,7.4,1.9)}
   rp(n,ad(g,slot[sl],sy),{zoom:9});k.extra(n,g);k.extra(n,sl=='A'?bA:bB,true)};
  const Y6=[[825,'Y'],[852,'Pb'],[878,'Pr'],[904,'Y'],[930,'Pb'],[956,'Pr']],B4=[[834,'OUT'],[859,'IN'],[924,'OUT'],[949,'IN']];
  board('bm1','A','SDI INPUTS',B4,[]);board('bm2','A','ANALOG INPUTS',Y6,[]);board('bm3','A','DVI INPUTS',[],[[852,'DVI-I'],[932,'DVI-I']]);board('bm6','A','COMPOSITE INPUTS',B4,[]);board('bm4','B','ANALOG OUTPUTS',Y6,[]);board('bm5','B','DVI / ANALOG OUTPUTS',Y6.slice(0,3),[[932,'DVI-I']]);board('bm7','B','SDI OUTPUTS',B4.map(([x])=>[x]),[]);board('bm8','B','DVI INPUTS',[],[[852,'DVI-D'],[932,'DVI-D']])}
 k.screens.push(st=>show(st.LT?fromSim(st):NONE));show(NONE);
};
