/* CellCom / FreeSpeak base station, 3D model. Sizes in mm, 1 unit = 20 mm. 483 x 44 x 312 mm (CellCom manual, page 192).
   Same housing as the first FreeSpeak II base station: Fig. 3-1, the colour photo on page 27 and a dealer's photo of the rear were laid over that model and agree.
   All positions are measured from the square-on front and rear photos of the FSII-BASE datasheet, enlarged three times:
   fx, fy = front (3528 px = 483 mm), rx, ry = rear (XLR plates 26 x 31 mm give the scale). Colours from page 27. */
function buildCCB(k){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),Q=.1369,R0=.12315,fx=x=>(x-1886)*Q,fy=y=>(298.5-y)*Q,rx=x=>(x-1874.5)*R0,ry=y=>(1122-y)*R0,HX=1863;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.42),envMapIntensity:o.metalness>.5?.85:.25,roughness:.65,metalness:.05,side:T.DoubleSide,shadowSide:T.BackSide,...o});
 const steel=(c='#c9c8c2')=>mat(c,{metalness:.85,roughness:.32}),blk=()=>mat('#07080a'),BL='#1a1f26',ink='#eef1f4',dk='#23272b';
 const F=k.group(null,0,0,m(156)),B=k.group(null,0,0,-m(156));B.rotation.y=Math.PI;
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(p,mt,n=40)=>k.mesh(b.lathe(p,n),mt),flatc=c=>new T.MeshBasicMaterial({color:lin(c)});
 const ft=(t,x,y,h=2.7,o={})=>at(F,k.text(t,{h:m(h),color:ink,w:600,...o}),fx(x),fy(y),-2.85),rt=(t,x,y,h=3.1,o={})=>at(B,k.text(t,{h:m(h),color:dk,w:500,...o}),rx(x),ry(y),.12);
 const seg=(g,X,Y,p,c,z,t=.3)=>{for(let i=1;i<p.length;i++){const [a,d]=[X(p[i-1][0]),Y(p[i-1][1])],[e,f]=[X(p[i][0]),Y(p[i][1])],q=k.box(m(Math.abs(a-e)+t),m(Math.abs(d-f)+t),m(.04),flatc(c));q.castShadow=false;at(g,q,(a+e)/2,(d+f)/2,z)}},fl=(...p)=>seg(F,fx,fy,p,ink,-2.9),rl=(...p)=>seg(B,rx,ry,p,dk,.05,.25);
 const ccw=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)<0?p.slice().reverse():p,shp=(p,hs=[])=>{const s=k.shape(ccw(p).map(q=>q.map(m)));hs.forEach(h=>{const q=new T.Path;ccw(h).slice().reverse().forEach(([x,y],i)=>i?q.lineTo(m(x),m(y)):q.moveTo(m(x),m(y)));q.closePath();s.holes.push(q)});return s},ext=(p,d,mt,bv=0,hs)=>k.ext(shp(p,hs),m(d),mt,m(bv));
 const rr=(w,h,r,x=0,y=0)=>{const o=[];[[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]].forEach(([a,c,n])=>{for(let i=0;i<=8;i++){const t=(n+i/8)*Math.PI/2;o.push([x+a+r*Math.cos(t),y+c+r*Math.sin(t)])}});return o},circ=(r,x=0,y=0,n=48)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*6.28318),y+r*Math.sin(i/n*6.28318)]);
 const lamp=(o,f,on,off)=>{const q=o.material;q.color.copy(lin(off).multiplyScalar(.5));k.screens.push(s=>{const v=f(s);o.material.color.copy(lin(v?on:off).multiplyScalar(v?.7:.5));o.material.emissive.copy(lin(v?on:'#000000'));o.material.emissiveIntensity=v?.9:0})};
 const part=(id,g,o={})=>k.part(id,g,{zoom:7,...o});

 /* ==== front: moulded frame, two end pieces with grooves, black panel ==== */
 const PX=[(378+HX+1533)/2,(175+411)/2],pw=(HX+1533-378)*Q,ph=236*Q,sym=p=>p.map(([x,y])=>[3772-x,y]),pt=p=>p.map(([x,y])=>[fx(x),fy(y)]);
 {const L=[[276,138],[276,203],[366,234],[366,364],[276,394],[276,459]],hole=rr(pw,ph,2,fx(PX[0]),fy(PX[1]));at(F,ext(pt([...L,...sym(L).reverse()]),13,mat(BL),.6,[hole]),0,0,-13);
  at(F,k.box(m(400),m(42),m(6),mat('#1b2026')),0,0,-16);
  /* inner edge slopes down to the panel */
  at(F,ext(rr(pw+.2,ph+.2,2,fx(PX[0]),fy(PX[1])),1,mat('#12161b'),0,[rr(pw-1.6,ph-1.6,1.6,fx(PX[0]),fy(PX[1]))]),0,0,-2.9);
  const o=[[122,138],[272,138],[272,206],[362,236],[362,362],[272,391],[272,459],[122,459]];
  for(const s of [0,1]){const g=k.group(F,0,0,0),p=s?sym(o):o;g.add(k.put(g,ext(pt(p),11,mat('#20262d'),.7),0,0,-m(12.6)));
   for(let i=0;i<12;i++){const y=209+i*14.4,e=y<236?272+(y-206)*3:y>362?362-(y-362)*3.1:358,x0=124,x1=Math.max(290,Math.min(354,e-6)),a=fx(x0),c=fx(x1),q=k.rbox(m(c-a),m(1.15),m(1.4),m(.4),mat('#272e36'),m(.3));at(g,q,(s?-1:1)*(a+c)/2,fy(y),-1.4)}part('ends',g,{zoom:10})}}
 /* panel with real openings */
 const HS=[535,283],LED=[['tA',712],['tB',1038],['eA',1321],['eB',1422],['eP',1523]],SW=[HX+1458,295];
 at(F,ext(rr(pw,ph,1.9,fx(PX[0]),fy(PX[1])),2,mat('#07090d',{roughness:.45}),0,[circ(11.4,fx(HS[0]),fy(HS[1])),rr(12.6,23.2,.8,fx(SW[0]),fy(SW[1]))]),0,0,-5);at(F,k.box(m(26),m(26),m(12),blk()),fx(HS[0]),fy(HS[1]),-21);
 /* headset socket: 4 pins */
 {const g=k.group(F,m(fx(HS[0])),m(fy(HS[1])),-m(3));g.add(turn([[9.4,-13],[9.4,.4],[9.9,1.3],[11.4,1.3],[12.1,.7],[12.2,0]],steel('#d2ccbd'),64));const f=k.cyl(m(9.4),m(.4),blk());f.position.z=-m(11);g.add(f);g.add(turn([[9.3,.1],[8.7,-.6],[8.6,-11]],blk(),56));
  for(const [x,y] of [[-3.9,-.2],[4.1,.3],[-1.8,-3.9],[2.2,-3.6]]){const q=turn([[1.05,-10.8],[1.05,-3.4],[.65,-2.5],[0,-2.4]],mat('#dcb65e',{metalness:.8,roughness:.3}),18);q.position.x=m(x);q.position.y=m(y);g.add(q)}
  const key=k.box(m(2.6),m(2.2),m(9),blk());key.position.set(m(2.4),m(7.4),-m(6));key.rotation.z=-.3;g.add(key);const n=k.rbox(m(5),m(2.4),m(1.2),m(.5),steel(),m(.2));n.position.set(0,m(10),m(.6));g.add(n);const n2=k.rbox(m(6.4),m(2),m(1),m(.4),steel('#8d887c'),m(.2));n2.position.set(0,-m(10.2),m(.7));g.add(n2);part('headset',g);ft('Headset',431,382)}
 /* lamps */
 LED.forEach(([id,x])=>{const g=k.group(F,m(fx(x)),m(fy(236)),-m(3)),e=turn([[2.9,0],[2.8,.5],[1.8,1],[0,1.2]],mat('#1a1c1e',{roughness:.35}),32);g.add(e);g.add(turn([[3.1,0],[3.05,.15],[2.9,.15]],blk(),32));const c=id[1];lamp(e,s=>id[0]=='t'?s.talk?.[c]:s.en?.[c],'#ff2a22','#1a1c1e');part(id[0]=='t'?'talk'+c:'en'+c,g,{zoom:6})});
 /* blue push buttons */
 const btn=(id,x)=>{const g=k.group(F,m(fx(x)),m(fy(367.5)),-m(3));g.add(turn([[4.3,2.6],[4.1,3.6],[3.3,4.1],[0,4.2]].concat([]),mat('#5668a8',{roughness:.45}),40));g.add(turn([[4.3,2.7],[4.3,0]],mat('#5668a8',{roughness:.45}),40));part(id,g,{press:1,zoom:6})};
 btn('talkA',711);btn('callreply',929);btn('talkB',1037);btn('enA',1319);btn('enB',1421);btn('enP',1523);
 /* soft blue-grey knobs with five hollows */
 const knob=(id,x,y,vol)=>{const g=k.group(F,m(fx(x)),m(fy(y)),-m(3)),q=new T.Group,p=Array.from({length:120},(_,i)=>{const a=i/120*Math.PI*2,d=((a*5/(Math.PI*2)+.25)%1)-.5,c=Math.max(0,1-(d/.24)**2);return [(6.1-1.15*c)*Math.cos(a),(6.1-1.15*c)*Math.sin(a)]}),mt=mat('#3b434c',{roughness:.5,envMapIntensity:.3});g.add(k.cyl(m(6.3),m(.3),blk()));g.add(q);q.add(k.put(q,ext(p,11,mt,1.1),0,0,m(.5)));part(id,g,{turn:1,zoom:6,...(vol?{}:{press:1})});if(vol)k.screens.push(s=>{q.rotation.z=-((s.vol?.[vol]??5)-5)*.3})};
 knob('listenA',816,350,'A');knob('listenB',1145,350,'B');knob('setup',HX+1312,354);
 for(const [c,x] of [['A',711],['B',1037]]){ft('Channel '+c,x,199);ft('Talk',x,301);fl([x,268],[x,284]);fl([x,317],[x,331]);fl([x+37,236],[x+109,236],[x+109,281]);ft('Listen',x+108,301)}
 ft('Ch. A',1320,199);ft('Ch. B',1421,199);ft('PRGM',1523,199);ft('Enable',1421,302);fl([1319,334],[1319,302],[1386,302]);fl([1456,302],[1523,302],[1523,334]);
 ft('Antennas',1770,302);fl([1638,326],[1638,302],[1706,302]);fl([1834,302],[1900,302],[1900,326]);
 {const g=new T.Group;F.add(g);for(let i=0;i<10;i++){const x=1638+(i%5)*65.5,y=i<5?344:380,e=turn([[1.5,0],[1.4,.35],[.8,.7],[0,.8]],mat('#26322a'),24);at(g,e,fx(x),fy(y),-3);lamp(e,s=>s.pwr&&[1,2,3,6,7].includes(i+1),'#43e05c','#26322a');ft(String(i+1),x+(i==9?32:28),y,2.6)}part('antleds',g,{zoom:8})}
 /* display */
 {const g=k.group(F,m(fx(HX+676)),m(fy(285.5)),-m(3)),bg=k.box(m(119.4),m(18),m(.3),flatc('#05070b'));bg.position.z=m(.1);bg.castShadow=false;g.add(bg);const sc=k.screen(m(116.8),m(116.8*32/254),1524,(c,w,h,s)=>fsScreen(c,w,h,s.scr===undefined?{t:'MAIN MENU',h:0,it:[{a:'BELTPACKS'},{a:'PORTS'},{a:'GROUPS'},{a:'SYSTEM'}]}:s.scr));sc.position.z=m(.42);g.add(sc);part('display',g,{zoom:9});k.screens.push(s=>bg.material.color.copy(lin(s.scr===null?'#07090d':'#05070b')))}
 at(F,k.text('Digital Wireless',{h:m(3),color:ink,w:600}),fx(HX+1293),fy(265),-2.85);ft('Set up / Enter',HX+1201,375,2.35);ft('On',SW[0],193);
 /* rocker switch */
 {const g=k.group(F,m(fx(SW[0])),m(fy(SW[1])),-m(3));g.add(k.frame(m(13.4),m(24),m(1.4),m(1.1),m(1),mat('#14171b')));const r=new T.Group;r.position.z=-m(.4);g.add(r);const c=k.rbox(m(10.6),m(21.4),m(5),m(1),mat('#dcd6c6',{roughness:.5}),m(.7));c.position.z=-m(1.6);r.add(c);const a=k.box(m(.55),m(3.2),m(.05),flatc('#33363a'));a.position.set(0,m(5.6),m(3.45));r.add(a);const o=k.ring(m(1.75),m(1.25),m(.05),flatc('#33363a'));o.position.set(0,-m(6),m(3.45));r.add(o);k.screens.push(s=>{r.rotation.x=(s.pwr===0?1:-1)*.17});part('power',g)}

 /* metal rack ears, seen from behind (photo of the rear) */
 for(const e of [-1,1]){const o=rr(22,43,1),sl=y=>rr(10,6.4,3.1,0,y);at(F,ext(o,2,steel('#c2c4c0'),0,[sl(15.9),sl(-15.9)]),e*230.5,0,-15.2)}
 /* ==== case ==== */
 const W=440,D=296,cz=-6;at(k.scene,k.box(m(W),m(42.6),m(D),mat('#333537',{metalness:.7,roughness:.55})),0,0,cz);
 {const top=21.35,l=[],h=k.group(k.scene,0,m(top),0);h.rotation.x=-Math.PI/2;for(const s of [-1,1]){for(let i=0;i<6;i++)for(let j=0;j<5;j++){const z=156-(52+i*34+j*5.6),q=k.box(m(14),m(1.3),m(.08),flatc('#33383a'));q.castShadow=false;q.position.set(m(s*(W/2-7.4)),-m(z),m(.05));h.add(q);const v=k.box(m(.08),m(9),m(1.3),flatc('#33383a'));v.castShadow=false;at(k.scene,v,s*(W/2+.03),16.6,z)}}
  for(const [x,z] of [[-196,130],[0,130],[196,130],[-196,-148],[0,-148],[196,-148]]){const g=new T.Group;g.position.set(m(x),-m(z),0);g.add(turn([[2.7,0],[2.5,.5],[1.4,.8],[0,.8]],steel('#dcdcd6'),24));for(const r of [0,Math.PI/2]){const q=k.box(m(2.6),m(.5),m(.06),flatc('#33383a'));q.rotation.z=r;q.position.z=m(.82);q.castShadow=false;g.add(q)}h.add(g)}}
 /* rear panel, set in the bent edge of the lid */
 at(B,k.rbox(m(W-1),m(42.4),m(2.2),m(.5),mat('#9b9d9a',{metalness:.7,roughness:.45}),0),0,0,-2.2);at(B,k.frame(m(W),m(43.4),m(1.4),m(.9),m(.6),steel('#c2c4c0')),0,0,-.6);
 rt('Power',240,993);rt('100-240V, 50/60Hz\n110 Watts',150,1240,2.5,{align:'left'});
 {const g=k.group(B,m(rx(237)),m(ry(1102)),0);g.add(ext(rr(30.8,22.2,1),2.2,mat('#16181b',{roughness:.5}),.4,[[[-11.4,-8],[11.4,-8],[11.4,4.4],[8,8],[-8,8],[-11.4,4.4]]]));const f=k.box(m(24),m(17),m(.2),blk());f.position.z=m(.2);g.add(f);for(const [x,y] of [[-6.8,-2.4],[0,1.8],[6.8,-2.4]]){const q=k.box(m(1.6),m(4.4),m(1.6),steel());q.position.set(m(x),m(y),m(1));g.add(q)}part('ac',g)}
 /* XLR sockets on metal plates */
 const scr=(g,x,y)=>{const q=k.group(g,m(x),m(y),m(1.2));q.add(turn([[2.6,0],[2.5,.5],[1.8,1],[0,1.1]],steel('#d6d4cc'),24));for(const r of [.6,.6+Math.PI/2]){const z=k.box(m(2.6),m(.5),m(.06),flatc('#2b3033'));z.rotation.z=r;z.position.z=m(1.12);z.castShadow=false;q.add(z)}};
 const xlr=(id,x,fem)=>{const g=k.group(B,m(rx(x)),m(ry(1134)),0);g.add(k.rbox(m(25.6),m(30.4),m(1.2),m(1.4),steel('#d0cec5'),m(.25)));scr(g,-9.4,12);scr(g,9.6,-12);
  if(fem){g.add(turn([[11,1.2],[11,2],[10.2,2.4],[9.8,2],[9.8,1]],steel('#a7a59c'),56));g.add(turn([[9.7,1.2],[9.4,2.1],[0,2.1]],mat('#1c1f22'),48));for(const [a,c] of [[-4.1,-.2],[4.1,-.2],[0,-4.3]]){const r=k.ring(m(1.9),m(1.3),m(.3),steel('#d9d7ce'));r.position.set(m(a),m(c),m(2.1));g.add(r);const h=k.cyl(m(1.3),m(.05),flatc('#000000'));h.position.set(m(a),m(c),m(2.13));g.add(h)}const kh=k.cyl(m(1.5),m(.05),flatc('#000000'));kh.position.set(0,m(2),m(2.12));g.add(kh);const t=k.rbox(m(9.6),m(5.4),m(2),m(2.4),steel('#bdbbb2'),m(.5));t.position.set(0,m(14.2),m(1.2));g.add(t);const w=k.text('PUSH',{h:m(2.4),color:'#3a4044',w:700});w.position.set(0,m(13.7),m(3.24));g.add(w)}
  else{g.add(turn([[11,1.2],[11,2],[10.2,2.4],[9.7,2],[9.6,1.3]],steel('#a7a59c'),56));const f=k.cyl(m(9.6),m(.2),mat('#0b0c0e'));f.position.z=m(1.2);g.add(f);g.add(turn([[9.6,2],[8.9,1.9],[8.8,1.3]],blk(),48));for(const [a,c] of [[-4,0],[4,0],[0,-4]]){const q=turn([[1.15,0],[1.15,.9],[.7,1.5],[0,1.6]],mat('#d9a679',{metalness:.8,roughness:.3}),18);q.position.set(m(a),m(c),m(1.3));g.add(q)}const h=k.cyl(m(1.4),m(.05),flatc('#000000'));h.position.set(m(1.6),m(2.6),m(1.34));g.add(h);const n=k.rbox(m(4.2),m(3),m(1),m(.3),steel('#b7b5ac'),m(.2));n.position.set(0,m(9.4),m(1.3));g.add(n)}part(id,g,{zoom:id[0]=='p'&&id!='progin'?9:6})};
 xlr('plA',486,1);xlr('plA',715,0);xlr('plB',981,1);xlr('plB',1211,0);xlr('progin',1480,1);xlr('saout',1706,0);
 const br=(t,x,y,a,b1,b2,c,h)=>{rt(t,x,y,h);rl([a,1008],[a,993],[b1,993]);rl([b2,993],[c,993],[c,1008])};br('PL CH-A',608,990,378,510,703,833);br('PL CH-B',1098,986,877,1010,1182,1326);br('PRGM',1484,984,1377,1436,1534,1585);br('SA Out',1708,985,1607,1660,1760,1811);
 /* right half of the rear: y in the photo copy is 432 lower */
 const Y=y=>y-432,r2=(t,x,y,h=2.75,o)=>rt(t,HX+x,Y(y),h,o),b2=(a,p,q,c,y=1498)=>{rl([HX+a,Y(y+18)],[HX+a,Y(y)],[HX+p,Y(y)]);rl([HX+q,Y(y)],[HX+c,Y(y)],[HX+c,Y(y+18)])};
 r2('SA Relay',92,1510);b2(-14,30,152,190,1512);r2('SERIAL\nNUMBER',276,1450,2.8);{const [a,c,d,e]=[154,398,1408,1491];rl([HX+a,Y(d)],[HX+c,Y(d)],[HX+c,Y(e)],[HX+a,Y(e)],[HX+a,Y(d)])}
 /* boxes that say which system this is: positions from the dealer's photo of the rear */
 r2('FreeSpeak',527,1446,3.3);r2('CellCom',781,1446,3.3);for(const [x,w] of [[648,62],[881,60]])rl([HX+x-w/2,Y(1422)],[HX+x+w/2,Y(1422)],[HX+x+w/2,Y(1469)],[HX+x-w/2,Y(1469)],[HX+x-w/2,Y(1422)]);r2('Clear-Com Communication Systems',1503,1420,3.1);r2('www.clearcom.com',1650,1446,2.2);
 r2('4-Wire/Eclipse Ports',558,1500);b2(310,402,717,806,1503);[377,498,622,748].forEach((x,i)=>r2(String(i+1),x,1528,2.9));r2('Base\nLoop',915,1509);b2(848,880,953,973);r2('LAN',1047,1496);b2(987,1014,1086,1111);r2('PC Program',1252,1496);b2(1153,1178,1331,1358);r2('Transceiver',1537,1494);b2(1406,1440,1633,1662);r2('1',1485,1527,2.9);r2('2',1587,1527,2.9);
 const jack=(id,x,lan,zm=6)=>{const g=k.group(B,m(rx(HX+x)),m(ry(Y(1612))),0),f=lan?1:-1,h=[[-5.9,-4],[5.9,-4],[5.9,1.9],[3.7,1.9],[3.7,3.3],[2.2,3.3],[2.2,4.3],[-2.2,4.3],[-2.2,3.3],[-3.7,3.3],[-3.7,1.9],[-5.9,1.9]].map(([x,y])=>[x,f*y]);g.add(ext(rr(15.2,12.6,.4),2,steel(lan?'#8f918c':'#cfcdc4'),.25,[h]));const bk=k.box(m(13),m(10),m(.2),blk());bk.position.z=m(.2);g.add(bk);g.add(b.merge([...Array(8)].map((_,i)=>[b.bx(.45,2.4,.5),m((i-3.5)*1.05),-m(f*2.5),m(.4)]),mat('#d9b45a',{metalness:.8,roughness:.3})));if(lan)for(const [x,c] of [[-5.2,'#c79a22'],[5.2,'#2f9c55']]){const l=k.box(m(2.7),m(1.5),m(.5),mat(c));l.position.set(m(x),m(4.9),m(2.1));g.add(l)}part(id,g,{zoom:zm})};
 [370,495,621,747].forEach(x=>jack('fourwire',x,0,9));jack('loop',906);jack('lan',1041,1);jack('trx',1468,0,7);jack('trx',1595,0,7);
 /* 9-way D-sub: pins (relay) or holes (PC) */
 for(const [id,x,x1,x2,fem] of [['relay',90,-15,190,0],['pc',1254,1153,1356,1]]){const g=k.group(B,m(rx(HX+x)),m(ry(Y(1605))),0),d=(w,h,c)=>[[-w/2,h/2],[w/2,h/2],[w/2-c,-h/2],[-w/2+c,-h/2]];g.add(ext(d(19.6,11.8,2.2),1.2,steel('#8d8f8b'),.2));const sh=ext(d(17.4,9.6,1.9),4.6,steel('#d6d4cb'),.3,fem?undefined:[d(16.2,8.4,1.8)]);sh.position.z=m(1);g.add(sh);const f=ext(d(15.6,7.8,1.7),.2,fem?mat('#17191c'):blk());f.position.z=m(fem?5.7:1.6);g.add(f);
  for(let i=0;i<9;i++){const X=i<5?(i-2)*2.77:(i-6.5)*2.77,Z=i<5?1.42:-1.42,q=fem?k.cyl(m(.65),m(.06),flatc('#000000')):turn([[.5,0],[.5,3],[.3,3.6],[0,3.7]],mat('#dcb65e',{metalness:.8,roughness:.3}),12);q.position.set(m(X),m(Z),m(fem?5.95:1.7));g.add(q)}
  for(const e of [x1,x2]){const X=rx(HX+e)-rx(HX+x),n=k.cyl(m(2.5),m(4.4),steel('#a19f97'),{seg:6});n.position.x=m(X);g.add(n);const h=k.cyl(m(1),m(.05),flatc('#101214'));h.position.set(m(X),0,m(4.44));g.add(h)}part(id,g)}
}
