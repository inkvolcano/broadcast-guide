/* Panasonic BT-LH2550 with its AC adapter, 3D model. Scale: 1 unit = 62 mm. Built in millimetres.
   Shapes and places are measured on the drawings of the operating instructions (VQT2A05-2): pages 9 to 14.
   Colours, print and surfaces of the front come from the photos in the maker's catalogue. x to the right as you look at the screen, y up from the bottom of the body, z towards you, 0 at the front. */
window.LH25_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,WH,skin,rc,plate,rb,rect,holed,G,tx,screw,bnc,lz}=t,PI=Math.PI;
 const BODY=rough('#0d0f10','body',{roughness:.6,metalness:.15,envMapIntensity:.4}),STRIP=rough('#0a0c0d','plate',{roughness:.5,metalness:.15,envMapIntensity:.35}),STAND=rough('#08090a','stand',{roughness:.7,metalness:.1,envMapIntensity:.2}),BLK=mt('#070708',{roughness:.6,metalness:.05,envMapIntensity:.3}),KEY=mt('#121416',{roughness:.38,metalness:.1,envMapIntensity:.6}),SEAM=mt('#020203',{roughness:1,envMapIntensity:0}),SCR=mt('#2b2d31',{roughness:.4,metalness:.75}),W='#e9eceb',NI2=mt('#8a867a',{metalness:.75,roughness:.35,envMapIntensity:.8}),INS=mt('#a9aaa5',{roughness:.6,envMapIntensity:.3}),WHT=mt('#dfe3e4',{roughness:.6}),RUB=mt('#050506',{roughness:.95,envMapIntensity:.1}),PL=mt('#7c7a74',{roughness:.45,metalness:.7,envMapIntensity:.8});
 const led=c=>{const m=mt(c||'#2a2e31',{roughness:.35,metalness:0,envMapIntensity:.4,emissive:'#000000'});m.name='cap';return m};
 const M=new T.Group;M.scale.setScalar(1/62);M.position.set(0,-3.31,.6);k.scene.add(M);
 const lit={},reg=(n,o)=>o.traverse(m=>{if(m.isMesh&&m.material.name=='cap')(lit[n]??=[]).push([m.material,m.material.color.clone()])}),glow=(n,c,e,i)=>{for(const [m,b] of lit[n]||[]){if(c){m.color.set(c).convertSRGBToLinear();m.emissive.set(e).convertSRGBToLinear();m.emissiveIntensity=i}else{m.color.copy(b);m.emissive.set('#000000');m.emissiveIntensity=1}}};
 const X=u=>(u-810.5)/1.611,Y=v=>(856-v)/1.611,part=(id,o,p={})=>k.part(id,o,p),put=(o,u,v,z,g=M)=>k.put(g,o,X(u),Y(v),z);
 const rr=(a,b,c,d,r)=>[[a,b,r],[c,b,r],[c,d,r],[a,d,r]],at=(L,z)=>L.map(([x,y])=>[x,y,z]),ext=(pts,d,m,b=0,n=8)=>k.ext(k.shape(rc(pts,n)),d,m,b);

 /* ================= front ================= */
 {const win=rr(X(359),Y(809),X(1262),Y(243),3),inn=rr(X(365),Y(804),X(1256),Y(247),1),s=k.shape(rc(rr(-295.7,3.7,295.7,406.3,10),10));s.holes.push(new T.Path(rc(win,6).map(p=>new T.Vector2(...p))));k.put(M,k.ext(s,9,BODY,1),0,0,-9.8);
  const r=(L,z)=>at(rc(L,6),z);M.add(skin([r(win,-.1),r(inn,-5)].map(q=>[...q].reverse()),mt('#0b0d0e',{roughness:.4,metalness:.15,envMapIntensity:.5}),{ring:true,lim:.6}));
  const a=rc(rr(-295.7,3.7,295.7,406.3,10),10),b=rc(rr(-299.5,0,299.5,410,13),10),c=rc(rr(-297,1.6,297,408.4,12),10);M.add(skin([at(a,-1),at(c,-3.4),at(b,-10),at(b,-55),at(c,-59.6)],BODY,{ring:true,lim:.9,flip:true}));k.put(M,ext(rr(-297,1.6,297,408.4,12),.8,BODY),0,0,-60)}
 const scr=k.screen(552.6,345.4,1280,(c,w,h,st)=>LH25_DRAW(c,w,h,st&&'D'in st?st.D:{on:true,rows:[{m:'M',t:'SDI1',f:'1080/59.94i',w:1}],stat:true}));part('screen',k.put(M,G([scr]),0,Y(525.5),-4.9),{zoom:22});
 {const g=G([k.frame(32.4,6,.6,.8,2.2,SEAM)],[rb(30.8,4.4,1,1.8,led('#8fa3ad'),.3),0,0,-.4]);part('tally',put(g,810.5,211,0),{zoom:9});reg('tally',g)}
 /* strip with the film buttons */
 k.put(M,ext(rr(X(359),Y(846),X(1262),Y(813),1.5),.5,STRIP,.12),0,0,-.25);const Z=.3,KY=831,KX=[1044.5,1071.4,1098.3,1125.2,1152.1,1179,1205.9,1232.8];
 const tri=(d,s=2.6)=>{const p={l:[[s*.55,s*.62],[-s*.75,0],[s*.55,-s*.62]],r:[[-s*.55,s*.62],[s*.75,0],[-s*.55,-s*.62]],d:[[-s*.62,s*.55],[0,-s*.75],[s*.62,s*.55]],u:[[-s*.62,-s*.55],[0,s*.75],[s*.62,-s*.55]]}[d];return ext(d=='l'||d=='d'?p:[...p].reverse(),.05,WHT)};
 [['input','INPUT'],['menu','MENU'],['adjust','ADJUST'],['f1','l'],['f2','r'],['f3','d'],['f4','u'],['f5','ENTER']].forEach(([id,s],i)=>{const g=G([rb(10,10,.12,.7,KEY,.04)],[k.frame(10.5,10.5,.14,.32,.8,WHT)],[lz([[4.6,.1],[3.8,.38],[2.4,.62],[.001,.72]],KEY,.7)]);k.put(g,s.length<2?tri(s,3):tx(s,s=='ADJUST'?1.75:2,{color:W}),0,0,.78);part(id,put(g,KX[i],KY,Z),{press:.25,zoom:7});if(i>2)put(tx('F'+(i-2),1.75,{color:W}),KX[i],KY-12,Z+.05)});
 put(tx('BT-LH2550',1.9,{color:W}),1246,KY+12,Z+.05);
 {const l=G([k.ring(1.1,.8,.2,SEAM)],[k.cyl(.8,.3,led())]);part('pled',put(l,404,824,Z),{zoom:6});reg('power',l);put(rect(.3,5.4,.04,WHT),404,834,Z);put(rect(26,.3,.04,WHT),404+13*1.611,838.3,Z);put(tx('POWER',1.8,{color:W}),404+31*1.611,838.3,Z+.05)}

 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;M.add(R);const rx=u=>(u-819)/2.0935,ry=v=>(952-v)/2.0935,ad=(o,u,v,z,g=R)=>k.put(g,o,rx(u),ry(v),z),rp=(id,o,p={})=>k.part(id,o,{n:[0,0,1],zoom:9,...p}),B=60,F=95;
 const q=(a,b,c,d,r)=>rr(rx(a),ry(d),rx(c),ry(b),r);
 {const s=k.shape(rc(q(244,147,1393,900,2))),H=q(505,653,1132,881,17);s.holes.push(new T.Path(rc(H,10).map(p=>new T.Vector2(...p))));k.put(R,k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false,curveSegments:24}),BODY),0,0,F-1.2);R.add(skin([at(rc(q(224,127,1413,920,4)),B-.3),at(rc(q(224,127,1413,920,4)),B+30),at(rc(q(244,147,1393,900,2)),F)],BODY,{ring:true,lim:.8}));
  /* bay with the socket panel */
  R.add(skin([at(rc(H,10),F),at(rc(q(512,660,1125,874,14),10),F-3),at(rc(q(520,667,1118,867,10),10),F-12)],BODY,{ring:true,lim:.7,flip:true}));k.put(R,ext(q(500,650,1137,884,8),1,BODY),0,0,F-13)}
 const C=F-11.2;{const n=(a,b)=>[rx(a),ry(b),2.4];k.put(R,ext([n(549,860),n(1089,860),n(1089,837),n(1112,837),n(1112,697),n(1089,697),n(1089,674),n(549,674),n(549,697),n(526,697),n(526,837),n(549,837)],.9,mt('#050506',{roughness:.5,metalness:.1,envMapIntensity:.35}),.15),0,0,F-12.1);for(const u of [537,1099.5])for(const v of [686,848.5])ad(screw(2.7,SCR,1),u,v,F-12)}
 ad(G([k.ring(2,1.3,.3,SCR)],[k.cyl(1.3,.06,DEEP)]),818.5,768,C);
 for(const [u,v] of [...[290,484,693,944,1153,1347].map(u=>[u,116]),...[290,693,944,1347].map(u=>[u,931]),...[209,418,628,837].flatMap(v=>[[209.5,v],[1427.5,v]])])ad(screw(3,SCR,1),u,v,B);
 for(const [u,v,r] of [[477,160,3],[1187,160,3],[477,191,1.8],[1187,191,1.8],[698,175,1.8],[939,175,1.8],[698,358.5,3.2],[939,358.5,3.2],[477,411,2.8],[1187,411,2.8],[696,557,2.8],[941,557,2.8],[477,809,2.8],[1187,809,2.8]])ad(screw(r,SCR,.8),u,v,F);
 for(const v of [419,628])for(const u of [609,713.7,818.5,923,1027.8])rp('vesa',ad(G([k.ring(2.9,2,.35,SCR)],[k.cyl(2,.08,DEEP)]),u,v,F),{zoom:15});
 /* slots, row by row as drawn */
 {const slot=k.shape(rc(rr(-1.35,-7.2,1.35,7.2,1.34),6)),g=new T.Group,go=(u0,a,b,rows)=>{for(const v of rows)for(let i=a;i<=b;i++){const e=k.ext(slot,.12,SEAM,0);k.put(g,e,rx(u0+i*16.75),ry(v),F)}};
  go(282.5,1,10,[168]);go(282.5,-1,10,[210]);go(282.5,0,10,[252,461,503,545,587,797,838]);go(282.5,5,10,[294,336,378,420,629,671,713,755]);
  go(518,1,7,[189,357]);go(518,0,8,[231,273,315]);go(743,0,9,[231,273,315]);go(751.5,0,7,[189]);go(760,0,7,[357]);go(972,0,10,[189]);go(989,0,8,[231,273,315]);go(1006,0,7,[357]);
  go(1220.5,0,7,[168]);go(1220.5,0,9,[210]);go(1220.5,0,8,[252,294,336,671,713,755,797,838]);R.add(g);
  for(const u0 of [300,1204])for(let i=0;i<8;i++)ad(rb(3.2,4.6,.12,.6,SEAM,0),u0+i*18.9,912.5,F-9)}
 /* corner feet: a bracket on the frame and a rounded bumper */
 for(const sx of [-1,1])for(const sy of [-1,1]){const g=new T.Group,cy=205,p=(x,y,r)=>[x,y,r],f=L=>{const a=L.map(([x,y,r])=>[sx*x,sy*y,r]);return sx*sy<0?a.reverse():a};
  k.put(g,ext(f([p(258,163,1),p(296,163,1),p(296,201,8),p(258,201,1),p(258,188,2),p(283,188,3)]),7,RUB,.6),0,0,0);k.put(g,ext(f([p(289,166,3),p(289,190,8),p(284,195,8),p(264,195,4),p(253,183,8),p(251,168,8),p(260,160,9),p(272,166,8),p(279,166,3)]),39.4,RUB,1.6),0,0,0);k.put(R,g,0,cy,B)}
 /* labels */
 const lx=u=>rx(575)+(u-417)/6.3,ly=v=>ry(749)-(v-443)/6.3,la=(o,u,v,z=C)=>k.put(R,o,lx(u),ly(v),z),lr=(s,u,v,h=3.1)=>la(tx(s,h*1.2,{color:W}),u,v,C+.06),wl=(s,u0,u1,v,h=2.9)=>{const g=G([rect((u1-u0)/6.3,4,.05,WHT)]);k.put(g,tx(s,h*1.25,{color:'#0a0b0c'}),0,0,.07);la(g,(u0+u1)/2,v,C+.02)},ln=(u0,v0,u1,v1)=>la(rect(Math.max(.3,Math.abs(u1-u0)/6.3),Math.max(.3,Math.abs(v1-v0)/6.3),.04,WHT),(u0+u1)/2,(v0+v1)/2,C+.03);
 wl('DVI-D',362,620,234);wl('SDI',359,586,379);wl('VIDEO',596,740,379);wl('AUDIO IN',840,1005,378);wl('Y/G',1368,1477,368);wl('PB/B',1483,1592,368);wl('PR/R',1598,1707,368);wl('SYNC/HD',1712,1822,368,2.5);wl('VD',1827,1936,368);wl('GPI',398,554,648);wl('RS-232C',649,809,648);wl('HEADPHONES',842,1011,648,2.6);
 lr('1',363,410,2.6);lr('2',480,408,2.6);lr('IN',346,442);lr('SWITCHED',526,546,2.7);lr('OUT',519,569,2.7);lr('IN',723,444);lr('OUT',724,558,2.7);ln(723,462,723,540);lr('L',866,456);lr('R',866,546);ln(866,480,866,524);lr('IN',1343,444);lr('OUT',1343,558,2.7);ln(1343,462,1343,540);
 const sock=(id,u,v,d)=>{const o=bnc(d,12.6);o.traverse(m=>{if(m.material===NI)m.material=NI2;if(m.material===WH)m.material=INS});return rp(id,ad(o,u,v,C+.4),{zoom:7})};
 for(const [u,v] of [[575,749],[613.5,749],[575,787],[651.5,749],[651.5,787],...[909,947,985,1023,1061].flatMap(u=>[[u,749],[u,787]])])ad(k.cyl(7.6,.8,PL),u,v,C);for(const [u,w] of [[586.5,575],[624.5,613.5],[662.5,651.5],[920.5,909],[958.5,947],[996.5,985],[1034.5,1023],[1072.5,1061]]){ad(G([k.cyl(3.4,.8,PL)],[screw(2.1,SCR,1.2),0,0,.8]),u,768,C)}
 sock('sdi1',575,749,1);sock('sdi2',613.5,749,1);sock('sdiout',575,787,1);sock('vin',651.5,749);sock('vout',651.5,787);[['yg',909],['pbb',947],['prr',985],['sync',1023],['vd',1061]].forEach(([n,u])=>{sock(n+'in',u,749);sock(n+'out',u,787)});
 {const g=G([plate([[-21,-7.4,1.6],[21,-7.4,1.6],[21,7.4,1.6],[-21,7.4,1.6]],.8,PL,.2)],[holed(rc([[-12.6,-4.6,2],[12.6,-4.6,2],[12.6,4.6,2],[-12.6,4.6,2]]),[[[-11.8,-3.9,1.7],[11.8,-3.9,1.7],[11.8,3.9,1.7],[-11.8,3.9,1.7]]],3.6,PL),0,0,.8],[rb(23.4,7.6,2.8,1,mt('#c9c9c4',{roughness:.6}),.1),0,0,.8]);for(let i=0;i<8;i++)for(let j=0;j<3;j++)k.put(g,k.box(1,1,.1,'#0a0a0b'),-9.8+i*1.9,(j-1)*1.95,3.66);k.put(g,k.box(3.4,.6,.1,'#0a0a0b'),8.4,0,3.66);for(const s of [-1,1])k.put(g,G([k.cyl(2.7,3.4,STEEL,{seg:6})],[k.cyl(1.4,.08,DEEP),0,0,3.4]),s*16.6,0,.8);rp('dvi',ad(g,600,702.5,C),{zoom:8})}
 {const rca=c=>G([k.cyl(7,.8,PL)],[k.ring(5.4,4.1,1.6,PL),0,0,.8],[k.ring(4.1,3.1,8.4,NI),0,0,.8],[k.cyl(3.1,7,mt(c,{roughness:.5})),0,0,.8],[k.cyl(1.6,.08,DEEP),0,0,7.8]);ad(G([k.cyl(3.6,.8,PL)],[screw(2.2,SCR,1.2),0,0,.8]),760.5,768,C);rp('audiol',ad(rca('#e6e6e0'),744.5,753,C),{zoom:7});rp('audior',ad(rca('#a5231c'),744.5,783,C),{zoom:7})}
 {const g=G([lz([[4.2,0],[4.2,.8],[3.6,1.5],[2.6,1.8]],PL)],[k.ring(2.6,1.8,1.8,BLK)],[k.cyl(1.8,.1,DEEP)]);rp('phones',ad(g,744.5,838,C),{zoom:7})}
 const dsub=()=>{const w=17,g=new T.Group,o=[[-w/2,4.3,1.6],[w/2,4.3,1.6],[w/2-1.6,-4.3,1.6],[-w/2+1.6,-4.3,1.6]].reverse(),i=o.map(([x,y,r])=>[x*.93,y*.86,r]);k.put(g,plate([[-15.6,-3,2.8],[-10.4,-4,1],[-9.4,-6.6,1.4],[9.4,-6.6,1.4],[10.4,-4,1],[15.6,-3,2.8],[15.6,3,2.8],[10.4,4,1],[9.4,6.6,1.4],[-9.4,6.6,1.4],[-10.4,4,1],[-15.6,3,2.8]],.8,PL,.2),0,0,0);k.put(g,holed(o,[i],4.6,PL),0,0,.7);k.put(g,k.ext(k.shape(rc(i)),3.9,BLK,.05),0,0,.7);
  [[5,1.4],[4,-1.4]].forEach(([n,y])=>{for(let j=0;j<n;j++)k.put(g,k.cyl(.6,.06,SEAM,{seg:14}),((n-1)/2-j)*2.77,y,4.66)});for(const s of [-1,1])k.put(g,G([k.cyl(2.5,4.4,STEEL,{seg:6})],[k.cyl(1.2,.08,DEEP),0,0,4.4]),s*12.6,0,.8);return g};
 rp('gpi',ad(dsub(),595,838,C),{zoom:8});rp('rs232',ad(dsub(),679.5,838,C),{zoom:8});
 /* four-pin XLR: male on the monitor (page 14), and on the adapter */
 const xlr=(m,key)=>{const g=G([rb(22.6,24.6,1.6,1.6,m,.2)],[k.ring(9.6,8.4,1.2,m),0,0,1.6],[k.cyl(8.4,.1,DEEP),0,0,1.6]);if(key)k.put(g,k.cyl(7.8,1.2,BLK),0,0,1.7);for(const [a,b] of [[-5.2,-1.4],[-2.5,-4.8],[2.5,-4.8],[5.2,-1.4]])k.put(g,key?k.cyl(1.4,.1,DEEP,{seg:18}):k.cyl(1,1.2,STEEL,{seg:18}),a,b,key?2.9:1.65);for(const [a,b] of [[8,9],[-8,-9]])k.put(g,screw(2,SCR,.7),a,b,1.6);if(key)k.put(g,rb(5,8.6,3,1,SIL,.3),13,2.6,1.4);return g};
 {const g=G([xlr(BLK),0,-4.4,0],[rb(22.6,8.6,1,.5,STRIP,.1),0,12.4,0]);rp('dcin',ad(g,1175,754.5,F),{zoom:8})}

 /* ================= underneath: power switch and slots ================= */
 const U=new T.Group;U.rotation.x=PI/2;M.add(U);const un=(o,x,z,d=0)=>k.put(U,o,x,z,d);
 {const g=G([rb(50,26,.5,2,STRIP,.1)],[k.frame(35,18.6,.6,1,3,SEAM),0,0,.5],[rb(33,16.6,.15,2.4,SEAM,0),0,0,.45]);const s=k.ext(k.shape([[-12.4,0],[12.4,0],[12.4,4.4],[8,4],[2,2.6],[-6.6,1.2],[-12.4,2.4]]),11.6,KEY,.3);s.rotation.x=PI/2;k.put(g,s,-1,5.8,.5);const c=(x,dot)=>{k.put(g,k.ring(1.7,1.2,.1,WHT),x,0,.5);k.put(g,k.cyl(.6,.1,WHT),x,dot,.5)};c(-21,3);c(21,0);k.part('power',un(g,-215.5,-46,-.3),{n:[0,0,1],zoom:8,press:1})}
 for(const z of [-68,-83])for(const s of [-1,1])for(let i=0;i<9;i++)un(rb(2.6,z<-80?11:9,.15,1.2,SEAM,0),s*(170+i*9.8),z,-15.35);
 /* ================= stand ================= */
 const S=new T.Group;M.add(S);
 {const pl=(pts,h,y)=>{const a=pts.map(([x,z,r])=>[x,-z,r]).reverse();const e=ext(a,h,STAND,.3);e.rotation.x=-PI/2;k.put(S,e,0,y,0)},T0=2.2;
  pl([[-185,-6,.5],[185,-6,.5],[185,30,9],[-185,30,9]],T0,-29);pl([[-185,-6,.5],[-185,-34,8],[-150,-62,10],[-140,-62,1],[140,-62,1],[150,-62,10],[185,-34,8],[185,-6,.5]].reverse(),T0,-2.4);
  pl([[-137,-66,.5],[137,-66,.5],[137,-141,1],[185,-141,1],[185,-190,9],[-185,-190,9],[-185,-141,1],[-137,-141,1]].reverse(),T0,-29);
  {const a=k.box(370,27.6,T0,STAND);k.put(S,a,0,-14.6,-7);const b=k.box(274,27.8,T0,STAND);b.rotation.x=.16;k.put(S,b,0,-14.6,-64)}
  for(const x of [-184,0,184].map(x=>x*.95)){const c=screw(3,SCR,1);c.rotation.x=PI/2;k.put(S,c,x,-2.6,-29)}
  for(const s of [-1,1])for(const z of [18,-178]){const e=ext(z>0?rr(s*121-41,-31,s*121+41,1,7).map(([x,y,r])=>[x,y+15,r]):rr(s*121-41,-15,s*121+41,15,7),1.4,RUB,.2);e.rotation.x=PI/2;k.put(S,e,0,-29,z-(z>0?1:-1));for(const d of [1,-1]){const c=k.cyl(2.3,.12,DEEP);c.rotation.x=-d*PI/2;k.put(S,c,s*173,d>0?-26.6:-30.5,z)}
   }
  /* arms: from the rear floor plate up to the screws in the housing */
  for(const s of [-1,1]){const a=Math.atan2(43,83),L=Math.hypot(43,83),sh=s>0?[[-23.5,0,0],[23.5,0,0],[23.5,L,.5],[-10.5,L,.5],[-10.5,L*.8,6],[-23.5,L*.62,8]]:[[-23.5,0,0],[23.5,0,0],[23.5,L*.62,8],[10.5,L*.8,6],[10.5,L,.5],[-23.5,L,.5]],e=ext(sh,2.2,STAND,.25);const g=new T.Group;g.add(e);g.rotation.x=a;k.put(S,g,s*161.5,-28,-141);
   const h=k.put(new T.Group,ext(rr(-17,0,17,22,5),2.2,STAND,.25),0,0,0);k.put(h,screw(3.2,SCR,1.2).rotateY(PI),0,12,-.2);k.put(S,h,s*168,54,-98.4)}
  part('stand',S,{zoom:26,n:[0,.3,1],at:[0,-20,10]});k.extra('nostand',S,true)}

 /* ================= AC adapter ================= */
 const A=new T.Group;k.put(M,A,520,-24.5,40);const CASE=rough('#101214','body',{roughness:.6,metalness:.25,envMapIntensity:.4});
 {const c=ext(rr(-86,0,86,46,5),232,CASE,.3);c.rotation.y=PI/2;k.put(A,c,-116,0,-88.5);const ap=(o,x,y,z=0)=>k.put(A,o,x-116,y,z+.2),f=rb(228,43,.4,2,CASE,.05);ap(f,116,23);
  const pan=rc([[24,2,1],[193,2,1],[193,8,1],[193,24,1],[170,24,1],[150,24.4,2],[148,34,3],[104,34,3],[102,24.4,2],[74,24.4,2],[64,32,3],[62,34,3],[34,34,3],[30,25,3],[24,22,2]].map(p=>p));ap(k.ext(k.shape(pan),.6,mt('#0a0b0c',{roughness:.55,metalness:.3}),.1),0,0,.2);const P=.9;
  const g=G([k.frame(30,23,1.6,1.4,3,BLK)],[plate([[-11.6,8.4,1],[11.6,8.4,1],[11.6,-1.6,1],[7,-7.6,1],[-7,-7.6,1],[-11.6,-1.6,1]].reverse(),.3,SEAM,.02)]);for(const [x,y] of [[-6.8,3],[0,-.8],[6.8,3]])k.put(g,k.box(1.7,4,5,STEEL),x,y,-1.6);A.add(g);k.part('acin',ap(g,48.5,22,P),{n:[0,0,1],zoom:8});for(const x of [28.6,68.4])ap(screw(3,SIL,.8),x,22,P);
  k.part('hook',ap(G([k.ring(3,1.6,3,STEEL)],[k.cyl(1.6,.3,DEEP)]),22,7,.3),{n:[0,0,1],zoom:8});
  const sw=G([k.frame(20.6,14.6,1.4,1,1.4,BLK)],[rb(18.2,12.2,.3,.8,SEAM,0)]),ro=k.ext(k.shape([[-8.6,0],[8.6,0],[8.6,1.2],[0,1.8],[-8.6,4]]),11.4,KEY,.2);ro.rotation.x=PI/2;k.put(sw,ro,0,5.7,.2);k.put(sw,k.ring(1.6,1.2,.1,WHT),-5,0,3.8);k.put(sw,rect(.5,3.4,.1,WHT),4.6,0,1.75);A.add(sw);k.part('acsw',ap(sw,122,21.5,P),{n:[0,0,1],zoom:8,press:.4});
  const l=G([k.cyl(1.3,.7,led())]);A.add(l);k.part('aclamp',ap(l,140,26.5,P),{n:[0,0,1],zoom:7});reg('ac',l);for(const x of [100,148])ap(screw(2.3,SIL,.8),x,21.6,P);
  const lab=(s,x,y,h=2.2)=>ap(tx(s,h*1.2,{color:W}),x,y,P+.1);lab('AC IN',49.5,5.4);lab('OFF',115.6,10.2);lab('ON',127.4,10.2);lab('POWER',121.5,5.4);ap(rect(11,.3,.05,WHT),134.6,5.4,P);ap(rect(.3,17,.05,WHT),140,13.8,P);lab('DC OUT',184,5.2);
  const d=xlr(BLK,1);A.add(d);k.part('dcout',ap(d,186,22,.3),{n:[0,0,1],zoom:8});for(const x of [13,219])for(const y of [14.4,33])ap(screw(3,SIL,1),x,y,.3);
  for(const s of [-1,1])for(let i=0;i<6;i++)for(let j=0;j<4;j++){const v=ext([[-9,1.9,.5],[9,1.9,.5],[9,-.5,.5],[7,-2,1],[-7,-2,1],[-9,-.5,.5]].reverse(),.5,SEAM,.05);v.rotation.y=s*PI/2;k.put(A,v,s*116.1,37-j*7,-34-i*24)}
  for(const x of [-100,100])for(const z of [-13,-163]){const c=k.cyl(5.4,4.6,RUB,{top:4.4});c.rotation.x=PI/2;k.put(A,c,x,.1,z)}k.extra('adapter',A)}

 const RED=['#d21d16','#ff1a10',.6],GRN=['#0f9d45','#00d050',.45],AMB=['#cf7a08','#ff8a00',.55];
 const show=st=>{const on=st?.on!==false;glow('power',...(on?GRN:[]));glow('ac',...GRN);glow('tally',...(st?.ta?{r:RED,g:GRN,a:AMB}[st.ta]:[]))};
 k.screens.push(show);show({on:true});
};
