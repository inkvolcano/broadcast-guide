/* 3D model of the Grass Valley DigiLink system: LDK 4700 base unit (/00, /10, /20) and LDK 5481 camera adapter (/00, /20). 1 unit = 30 mm.
   Page numbers are PDF pages of the user's guide v4.0.
   Base unit: sizes page 37 (483 mm over the ears, 438 mm body, 44 mm high, 255 mm deep), front page 38 (3.358 drawing pixels per mm), back page 42 (3.226).
   Adapter: sizes pages 15 and 16, back and connector panels page 20 (4.36 and 7.05 pixels per mm), shape also pages 1 and 19. */
function DigiSeg(c,w,h,t){const G={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',C:'afed',A:'abcefg',S:'afgcd',H:'fbgec',P:'abfge',T:'fged',O:'abcdef',F:'afge',I:'bc','-':'g'};c.fillStyle='#0b0c0d';c.fillRect(0,0,w,h);
 [...String(t).padStart(2,' ')].slice(-2).forEach((q,i)=>{const x0=w*(i?.57:.13),y0=h*.13,sw=w*.27,sh=h*.74,on=G[q]||'',S={a:[0,0,1,0],b:[1,0,1,.5],c:[1,.5,1,1],d:[0,1,1,1],e:[0,.5,0,1],f:[0,0,0,.5],g:[0,.5,1,.5]};
  for(const k in S){const [a,b,e,f]=S[k],v=a==e,m=w*.03,X=(p,r)=>x0+p*sw+(.5-r)*w*.05,Y=p=>y0+p*sh;c.strokeStyle=on.includes(k)?'#ff5a3c':'#292d30';c.lineWidth=w*.045;c.lineCap='round';c.beginPath();c.moveTo(X(a,b)+(v?0:m),Y(b)+(v?m:0));c.lineTo(X(e,f)-(v?0:m),Y(f)-(v?m:0));c.stroke()}})}
function DigiLinkModel(k,id){
const T=k.T,S=k.scene,put=k.put,mm=v=>v/30,BK='#090a0b',WH='#e2e5e4',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3});
const pin=(g,a,b,r,h,z,m)=>put(g,k.cyl(r,h,m,{seg:14}),a,b,z);
/* ----- connectors both units use ----- */
/* 26-pin multicore, 0 = panel plate. Contacts: drawings on pages 20, 22 and 48 */
const multi=(r,male)=>{const g=new T.Group;g.add(k.ring(r,r*.86,.34,CH));g.add(k.cyl(r*.86,.05,BK));put(g,k.cyl(r*.78,.12,'#16181a'),0,0,.02);for(const a of [90,162,234,306,18])put(g,k.box(.12*r/.6,.08,.02,BK),Math.cos(a*Math.PI/180)*r*.93,Math.sin(a*Math.PI/180)*r*.93,.335);
 const c=[[-8,76],[-52,56],[49,62],[23,50],[-3,38],[-29,26],[-54,15],[47,30],[21,18],[-5,8],[-31,-4],[-81,3],[-55,-18],[72,10],[46,-2],[20,-13],[-6,-25],[-32,-36],[-58,-48],[70,-21],[44,-33],[18,-44],[-8,-55],[-33,-67],[43,-64],[17,-76]];
 c.forEach(([a,b],i)=>pin(g,a/126*r,b/126*r,(i<2?.09:.055)*r,male?.16:.01,.14,male?GO:'#000000'));return g};
/* hybrid fiber (Neutrik OpticalCON): pages 20, 23, 42, 48 */
const opti=()=>{const g=new T.Group,w=mm(26),h=mm(31);g.add(k.rbox(w,h,.08,.07,'#1b1e20'));g.add(k.ring(mm(11.5),mm(9.8),.2,CH));put(g,k.cyl(mm(9.8),.02,BK),0,0,.08);put(g,k.rbox(mm(11),mm(8.5),.09,.02,'#3a4045',.01),0,mm(1.5),.08);for(const s of [-1,1]){put(g,k.rbox(mm(2),mm(5.5),.02,.03,BK,0),s*mm(2.9),mm(1.5),.165);pin(g,s*mm(1.1),mm(-6.5),mm(.8),.06,.09,GO);pin(g,s*mm(3.3),mm(-5.7),mm(.8),.06,.09,GO)}
 put(g,k.text('B  A',{h:.07,color:WH}),0,mm(7.3),.105);for(const [a,b] of [[-9.5,12],[9.5,-12]])put(g,k.screw(.085),mm(a),mm(b),.07);return g};
/* round Hirose or Fischer socket with contacts [x,y] in parts of the radius */
const round=(r,c,m,male)=>{const g=new T.Group;g.add(k.ring(r,r*.74,.22,CH));g.add(k.cyl(r*.74,.05,BK));put(g,k.cyl(r*.7,.1,'#16181a'),0,0,.02);for(const [a,b] of c)pin(g,a*r,b*r,r*.1,male?.14:.012,.115,male?GO:k.mat('#d9b45a'));return g};
const H12=[[-.2,.52],[.2,.52],[-.5,.22],[0,.22],[.5,.22],[-.55,-.14],[-.18,-.14],[.19,-.14],[.55,-.14],[-.33,-.44],[.33,-.44],[0,-.56]];
const H4=[[-.28,.25],[.28,.25],[-.28,-.25],[.28,-.25]];
/* XLR in a plate: pins [x,y] in mm */
const xlr=(c,male,o={})=>{const g=new T.Group;if(o.plate!==0)g.add(k.rbox(mm(26),mm(31),.06,.06,'#1b1e20'));const z=o.plate===0?0:.05;put(g,k.ring(mm(11.8),mm(10),.13,CH),0,0,z);put(g,k.cyl(mm(10),.02,BK),0,0,z+.01);if(!male)put(g,k.cyl(mm(8.6),.1,'#24282a'),0,0,z);for(const [a,b] of c)pin(g,mm(a),mm(b),mm(1.15),male?.14:.012,z+(male?.02:.1),male?CH:'#000000');if(!male)put(g,k.rbox(mm(7),mm(3),.1,.03,'#5d6365'),0,mm(12),z);if(o.plate!==0)for(const [a,b] of [[-10,12.4],[10,-12.4]])put(g,k.screw(.075),mm(a),mm(b),.05);return g};
const bnc=()=>{const g=k.bnc();g.scale.setScalar(.8);return g};
/* arrow with ring: out of or into the unit, as printed next to the sockets */
const arrow=(p,x,y,z,out,rot=0,c=WH)=>{const g=k.group(p,x,y,z);g.rotation.z=rot;const r=new T.Mesh(new T.RingGeometry(.038,.05,20),k.mat(c));put(g,r,0,0,0);put(g,k.box(.13,.012,.002,c),out?.075:-.075,0,0);const t=k.ext(k.shape([[0,.025],[.06,0],[0,-.025]]),.003,c,0);put(g,t,out?.12:-.02,0,0);return g};

if(id[0]=='b'){
/* ================= LDK 4700 base unit ================= */
const W=mm(438),H=mm(43.4),ZF=mm(127.5),FC='#80878a',BD='#5d6467',v=id.slice(1);
put(S,k.box(W,H-.03,mm(252),BD),0,0,0);
put(S,k.box(W-.1,.012,mm(246),'#697073'),0,H/2-.012,0);for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1],[0,1],[0,-1]])put(k.face(S,'top',a*W*.46,H/2-.006,-b*mm(112)),k.screw(.06),0,0,0);
{const F=k.group(S,0,0,ZF),X=p=>mm((p-968)/3.358),Y=p=>mm((838.5-p)/3.358),P=(o,a,b,z=.09)=>put(F,o,X(a),Y(b),z);
 put(F,k.rbox(W+.02,H,.09,.015,FC,.008),0,0,0);
 for(const s of [-1,1]){const e=new T.Shape,w=mm(22);e.moveTo(-w/2,-H/2);e.lineTo(w/2,-H/2);e.lineTo(w/2,H/2);e.lineTo(-w/2,H/2);e.closePath();for(const y of [Y(797),Y(865.5)]){const q=new T.Path;q.absarc(0,y,mm(3.8),0,Math.PI*2);e.holes.push(q)}put(F,k.ext(e,.09,FC,.008),s*(W/2+w/2+.02),0,0)}
 /* logo in the colors of the drawing */
 {const g=k.text('GV',{h:.33,color:'#4fa08a'}),t=k.text('grass valley',{h:.24,color:'#c3c9cf',w:400});P(g,349,797,.095);P(t,463,799,.095)}
 {const w=X(653.5)-X(585),h=Y(814)-Y(862),g=new T.Group;g.add(k.frame(w,h,.03,.02,.015,'#1a1c1e'));put(g,k.screen(w-.03,h-.03,280,(c,a,b,s)=>DigiSeg(c,a,b,s.d??' 6')),0,0,.012);P(g,619,838);k.part('f-disp',g,{zoom:6,n:[0,0,1]})}
 for(const [i,a,b,r] of [['f-up',695,808,1],['f-down',695,868,-1],['f-sel',745.5,837,0]]){const g=new T.Group;g.add(k.cyl(mm(3.6),.05,'#aab0b2'));if(r)put(g,k.ext(k.shape([[-.045,-.075*r],[.045,-.075*r],[0,.08*r]]),.004,'#0c0d0e',0),0,0,.05);P(g,a,b);k.part(i,g,{press:.025,zoom:5,n:[0,0,1]})}
 for(const [i,a,c,t] of [['f-ready',835.5,'#17843a','Ready'],['f-air',931,'#7d1a1f','On-air']]){const g=new T.Group;g.add(k.ring(mm(3.6),mm(2.9),.03,'#22262a'));g.add(k.cyl(mm(2.9),.05,c,{top:mm(2.4)}));P(g,a,837);k.part(i,g,{zoom:5,n:[0,0,1]});P(k.text(t,{h:.1,color:'#101214'}),a,863.5,.095)}
 P(k.text('DigiLinK - BASE UNIT',{h:.11,color:'#101214',w:500}),1410,797,.095);P(k.text('LDK 4700',{h:.18,color:'#101214'}),1567,794,.095);
 {const g=new T.Group,w=X(1630)-X(1529),h=Y(816)-Y(875);g.add(k.rbox(w,h,.05,.06,BK));for(const s of [-1,1]){const q=k.rbox(w/2-.05,h-.1,.08,.01,s<0?'#5b6266':'#15181a',.01);q.rotation.y=-s*-.09;put(g,q,s*(w/4-.02),0,.03)}put(g,k.ring(.075,.052,.006,WH),-w/4+.02,0,.122);put(g,k.box(.022,.15,.006,WH),w/4-.02,0,.122);P(g,1579.5,845.5);k.part('f-main',g,{zoom:6,n:[0,0,1]});P(k.text('Mains',{h:.1,color:'#101214'}),1582,892,.095)}}
{const F=k.face(S,'right',0,0,-mm(126)),X=p=>mm((p-966)/3.226),Y=p=>mm((932-p)/3.226),P=(o,a,b,z=.02)=>put(F,o,X(a),Y(b),z),t=(s,a,b,h=.085)=>P(k.text(s,{h,color:'#101214'}),a,b,.024),add=(i,o,a,b)=>k.part(i,P(o,a,b),{zoom:5.5,n:[0,0,1]});
 put(F,k.rbox(W-.02,H-.04,.02,.01,FC,0),0,0,0);
 {/* mains: page 46. Neutral left, phase right, earth below */
  const g=new T.Group,u=1/96.78,pl=k.shape([[-71,0],[-42,47],[42,47],[71,0],[42,-47],[-42,-47]].map(([a,b])=>[a*u,b*u]));g.add(k.ext(pl,.05,'#1b1e20',.015));put(g,k.rbox(88*u,94*u,.05,.05,'#24282b'),0,0,.03);put(g,k.rbox(77*u,26*u,.03,.02,'#3a4045'),0,26*u,.07);put(g,k.ext(k.shape([[-38,1],[38,1],[38,-27],[14,-43],[-13,-43],[-38,-27]].map(([a,b])=>[a*u,b*u])),.012,'#000000',0),0,0,.075);for(const [a,b] of [[-19,-11],[19,-11],[1,-27]])put(g,k.box(.05,.13,.11,CH),a*u,b*u,.07);for(const s of [-1,1])put(g,k.screw(.08),s*58*u,0,.05);add('r-ac',g,334.5,932.5)}
 add('r-aud',xlr([[-4,0],[4,0],[0,-4]],1),495.5,921);t('Audio',478,985);arrow(F,X(521),Y(985),.024,1,0,'#101214');
 add('r-aux',k.dsub(mm(26),mm(10),15),627.5,889);t('Auxiliary',630,917);add('r-422',k.dsub(mm(18),mm(10),9),614,954.5);t('RS422',615,986);
 for(const [a,b,w] of [[627.5,889,17],[614,954.5,12.6]])for(const s of [-1,1])put(F,k.cyl(.075,.12,CH,{seg:6}),X(a)+s*mm(w),Y(b),.02);
 {const g=new T.Group,u=1/96.78;g.add(k.rbox(67*u,37*u,.05,.01,'#e2e5e4',.005));for(let i=0;i<6;i++){const x=(i-2.5)*10*u;put(g,k.box(7.5*u,31*u,.01,'#16181a'),x,0,.05);put(g,k.box(6*u,13*u,.04,WH),x,8*u,.05)}add('r-dip',g,707.5,954.5);t('1 . . . 6',710,986)}
 for(const [i,a,n] of [['ext',774.5,'Ext'],['ref',851,'Ref'],['tp',931,'TP']]){add('r-'+i+'i',bnc(),a,895);add('r-'+i+'o',bnc(),a,958.5);t(n,a,994);arrow(F,X(a+33),Y(915),.024,0,0,'#101214');arrow(F,X(a+28),Y(939),.024,1,0,'#101214')}
 for(const [i,a,n] of [['y',1028,'Y'],['pb',1099,'Pb'],['pr',1170,'Pr']]){add('r-'+i,bnc(),a,895);t(n,a+1,934.5);arrow(F,X(a+19),Y(934.5),.024,1,0,'#101214')}
 for(const [i,a,n] of [['sdi',1249,'SDI'],['cv',1318,'CVBS']]){add('r-'+i,bnc(),a,895);add('r-'+i,bnc(),a,959.5);t(n,a-4,994);arrow(F,X(a+21),Y(994),.024,1,0,'#101214')}
 if(v=='00'){const g=new T.Group;g.add(k.rbox(mm(40),mm(35),.06,.05,'#6b7275'));put(g,multi(mm(15.8),0),0,0,.04);for(const s of [-1,1])put(g,k.cyl(.04,.02,'#33393c'),s*mm(12.6),mm(11),.06);add('r-mc',g,1602,928);t('Camera',1602,994)}
 if(v=='10'){add('r-hir',round(mm(7.8),H12),1419,893);t('Fiber aux',1417,930);add('r-sdii',bnc(),1526,894.5);add('r-sdio',bnc(),1526,959.5);t('SDI Camera',1523,994);arrow(F,X(1494),Y(915),.024,0,0,'#101214');arrow(F,X(1488),Y(939),.024,1,0,'#101214');
  add('r-dc',xlr([[-4,-3.4],[-3.6,3.4],[3.6,3.4],[4,-3.4]].map(([a,b])=>[a,b]),0),1623,929);t('DC out',1626,994)}
 if(v=='20'){add('r-fib',opti(),1570,923);t('Camera',1568,870,.065);t('DC Out 11-24 V',1568,980,.062);t('Max 120 W',1568,993,.062)}
}
}else{
/* ================= LDK 5481 camera adapter. The back faces you: +z = away from the camera, y=0 = bottom ================= */
const R=k.group(S,0,-mm(107),-mm(55)),C='#33393d',C2='#2a2f33',C3='#444b4f',v=id.slice(1);
/* side profile [z,y] in mm pulled out along x between x0 and x1 */
const prof=(p,x0,x1,m,b=.02)=>{const o=k.ext(k.shape(p.map(([z,y])=>[mm(z),mm(y)])),mm(x1-x0),m,b);o.rotation.y=-Math.PI/2;put(R,o,mm(x1),0,0);return o};
/* middle part, 120 mm wide */
prof([[0,0],[0,186],[6,198],[20,208],[45,214],[95,212],[106,206],[110,161],[56,150],[77,72],[37,59],[37,45],[77,38],[74,7],[55,0]],-60,60,C);
/* front plate toward the camera */
put(R,k.box(mm(120),mm(184),mm(4),'#2a2e31'),0,mm(93),mm(-1.5));
/* hood ends */
for(const s of [-1,1]){const h=[[0,145],[0,186],[6,199],[20,209],[45,215.5],[95,213.5],[108,207],[111.5,150],[61,135],[47,157]];prof(h,s<0?-68:60,s<0?-60:68,C2,.05);const f=k.face(R,s<0?'front':'rear',s*mm(68),0,0);put(f,k.screw(.08),-s*mm(20),mm(194),0);put(f,k.screw(.08),-s*mm(98),mm(162),0)
 /* side body with the belly of the back view */
 const pt=(d,q)=>[[2,0],[186-q,0],[176-q,52-d],[120,74-d],[73,78-d],[37,77-d],[6+q/3,72-d],[2,55-d]].map(([y,z])=>[mm(y),mm(z)]);
 const r=[{x:s*mm(59),pts:pt(0,0)},{x:s*mm(72),pts:pt(2,8)},{x:s*mm(78),pts:pt(14,22)}];put(R,k.loft(s<0?r.reverse():r,C),0,0,0);
 const g=k.box(mm(3),mm(2.2),mm(60),BK);put(R,g,s*mm(77),mm(42),mm(33));for(const [y,z] of [[8,50],[50,16]])put(k.face(R,s<0?'front':'rear',s*mm(77.6),0,0),k.screw(.07),-s*mm(z),mm(y),0)}
/* connection to the camera, front (page 16) */
{const f=k.face(R,'right',0,0,-mm(3.4)),g=new T.Group;g.add(k.rbox(mm(74),mm(18),.05,.06,'#5d6365'));put(g,k.rbox(mm(58),mm(7),.16,.04,BK),0,0,.04);for(const s of [-1,1])put(g,k.cyl(.1,.09,CH,{seg:6}),s*mm(33),0,.04);k.part('a-cam',put(f,g,0,mm(16),0),{zoom:8,n:[0,0,1]});for(const [a,b] of [[-54,180],[54,180],[-54,8],[54,8]])put(f,k.screw(.1),mm(a),mm(b),0)
 const t=k.rbox(mm(26),mm(8),mm(22),.05,C2);put(R,t,0,mm(207),mm(-2));put(k.face(R,'top',0,mm(211),mm(9)),k.rbox(mm(16),mm(9),.07,.05,BK),0,0,0)}
/* viewfinder holder: V-shaped dovetail on a plate (pages 16, 19, 20) */
{const g=new T.Group,w=(p,y,h)=>{const o=k.ext(k.shape(p.map(([x,z])=>[mm(x),-mm(z)])),mm(h),C3,.01);o.rotation.x=-Math.PI/2;put(g,o,0,mm(y),0)};w([[-27,42],[27,42],[27,100],[-27,100]],210,7);for(const s of [-1,1]){w([[s*27,42],[s*9,42],[s*22,100],[s*27,100]],217,5);w([[s*27,42],[s*5.5,42],[s*18,100],[s*27,100]],221.5,3.5)}
 for(const [a,b] of [[-7,55],[7,55],[-7,72],[7,72]])put(k.face(g,'top',mm(a),mm(217),mm(b)),k.screw(.07),0,0,0);put(g,k.rbox(mm(9),mm(5),mm(9),.03,'#22262a'),mm(-31),mm(216),mm(86));k.part('a-vf',put(R,g,0,0,0),{zoom:9,n:[0,.7,.7],at:[0,mm(217),mm(80)]})}
/* foot with hook */
{const g=new T.Group;g.add(k.rbox(mm(38),mm(40),mm(4),.03,C3));put(g,k.rbox(mm(38),mm(4),mm(16),.02,C3),0,mm(-18),mm(-12));put(g,k.box(mm(17),mm(3),.02,BK),0,mm(-13),mm(4));put(g,k.box(mm(37),.012,.01,BK),0,mm(-2),mm(4));put(R,g,mm(1.6),mm(-17),mm(54))}
/* lamps */
{const g=k.group(R,0,mm(191.5),mm(108.2));g.rotation.x=-.08;put(g,k.rbox(mm(47),mm(9.4),.04,mm(4.6),'#1b1e20',.01),mm(1.4),0,-.01);[[-17.8,'a-pow','#17843a'],[-5.6,'a-tal','#8d1a20'],[7.2,'a-tal','#8d1a20'],[19.8,'a-tal','#8d1a20']].forEach(([a,i,c])=>{const o=new T.Group;o.add(k.cyl(mm(3.6),.07,c,{top:mm(2.8)}));k.part(i,put(g,o,mm(a),0,.03),{zoom:6,n:[0,0,1]})})}
/* ----- upper connector panel, looking down and back ----- */
{const F=k.group(R,0,mm(155.5),mm(83));F.rotation.x=1.369;const L=v=='20',cx=L?1517.5:456.5,X=p=>mm((p-cx)/7.05),Y=p=>mm((236-p)/7.05),P=(o,a,b,z=.03)=>put(F,o,X(a),Y(b),z),t=(s,a,b,h=.062)=>P(k.text(s,{h,color:WH}),a,b,.034),add=(i,o,a,b)=>k.part(i,P(o,a,b),{zoom:6,n:[0,0,1]});
 put(F,k.rbox(mm(119),mm(53),.03,.02,'#2a2e31',.005),0,0,0);
 const sl=()=>round(mm(7.2),[[-.24,.13],[.2,.17],[-.08,-.24]]),dc=()=>{const g=xlr([[0,4.1],[3.6,2.4],[3.6,-2.2],[0,-4.1]],1,{plate:0});g.scale.setScalar(.92);return g},sw=()=>{const g=new T.Group;g.add(k.ring(mm(4),mm(2.9),.05,CH));const s=k.cyl(mm(1.5),.26,CH,{top:mm(2.1)});s.rotation.y=-.4;g.add(s);return g},fu=()=>{const g=new T.Group;g.add(k.ring(mm(3.4),mm(2.7),.05,CH));g.add(k.cyl(mm(2.6),.1,BK));return g};
 if(L){add('a-fib',opti(),1241,240);add('a-sw',sw(),1453,147);add('a-sl',sl(),1625,148);add('a-dc',dc(),1627,323);add('a-fu',fu(),1453,310);t('POWER\nLOC/REM',1449,86);t('SCRIPTLIGHT',1637,72);t('DC IN',1461,223);t('FUSE',1457,356);t('SDI',1898,227);P(k.box(mm(12),.008,.004,WH),1479,244,.032);for(const [a,b] of [[1548,248],[1703,381]])P(k.screw(.04),a,b);P(k.box(mm(14),.008,.004,WH),1822,230,.032)}
 else{add('a-sl',sl(),118,147);add('a-sw',sw(),278,153);add('a-dc',dc(),152,317);add('a-fu',fu(),288,311);const m=new T.Group;m.add(multi(mm(17.8),1));for(const [a,b] of [[-112,109],[111,109],[-112,-108],[111,-108]]){put(m,k.ring(mm(3.8),mm(2),.08,CH),mm(a/7.05),mm(b/7.05),0);put(m,k.cyl(mm(2),.05,BK),mm(a/7.05),mm(b/7.05),0)}add('a-mc',m,522,236);t('SCRIPTLIGHT',132,70);t('POWER\nLOC/REM',284,86);t('DC IN',296,208);t('FUSE',292,356);t('SDI',837,227);P(k.box(mm(18),.008,.004,WH),252,231,.032);for(const [a,b] of [[75,248],[230,381]])P(k.screw(.04),a,b);P(k.box(mm(13),.008,.004,WH),762,230,.032)}
 const bx=L?1840:779;add('a-so',bnc(),bx,L?149:143);add('a-si',bnc(),bx,L?315:309);arrow(F,X(bx-57),Y(215),.034,1,Math.PI).scale.setScalar(.7);arrow(F,X(bx-57),Y(246),.034,0).scale.setScalar(.7)}
/* ----- lower connector panel ----- */
{const F=k.group(R,0,mm(65.5),mm(57));F.rotation.x=Math.PI/2-.314;const X=p=>mm((p-1508.5)/7.05),P=(o,a)=>put(F,o,X(a),0,.03),add=(i,o,a)=>k.part(i,P(o,a),{zoom:6,n:[0,0,1]});
 put(F,k.rbox(mm(119),mm(40),.03,.02,'#2a2e31',.005),0,0,0);add('a-do',round(mm(10),H4),1182);add('a-lcp',round(mm(9),H12),1394);add('a-cv',bnc(),1645);add('a-vfo',bnc(),1813);
 const G=k.group(R,0,mm(77.5),mm(75.9));G.rotation.x=-.263;for(const [s,u] of [['DC out',260],['LCP',406],['CVBS',528],['VF',662]])put(G,k.text(s,{h:.1,color:'#0c0d0e'}),mm((u-448.5)/4.36),0,.03)}
/* headset connector in its own bulge, right of the back (page 20) */
{const s=new T.Shape,q=(u,y)=>[mm((u-448.5)/4.36),mm((1533-y)/4.36)];s.moveTo(...q(735,1255));s.lineTo(...q(790,1255));s.bezierCurveTo(...q(850,1310),...q(912,1370),...q(914,1450));s.bezierCurveTo(...q(914,1515),...q(860,1525),...q(735,1530));s.closePath();put(R,k.ext(s,mm(40),C,.06),0,0,mm(22));
 const g=xlr([[-6.6,0],[-4.1,-5.2],[0,-7.4],[4.1,-5.2],[6.6,0]],0);k.part('a-hs',put(R,g,mm((835-448.5)/4.36),mm((1533-1438)/4.36),mm(62)),{zoom:6,n:[0,0,1]})}
}
}
