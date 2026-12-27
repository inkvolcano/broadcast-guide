/* Panasonic BT-LH1710 and BT-LH1760 (same housing), 3D model. Scale: 1 unit = 45 mm. Built in millimetres.
   Shapes and places are measured on the drawings of the operating instructions (VQT1Z04-1): pages 7, 8, 10 and 11.
   Colours, print and surfaces come from the photos in the maker's brochure. x to the right as you look at the screen, y up from the bottom of the body, z towards you, 0 at the front. */
window.LH17_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,GOLD,WH,skin,rc,plate,rb,rect,holed,G,tx,screw,bnc,lz}=t,PI=Math.PI;
 const BODY=rough('#0d0f10','body',{roughness:.6,metalness:.15,envMapIntensity:.4}),STRIP=rough('#08090a','plate',{roughness:.6,metalness:.1,envMapIntensity:.3}),STAND=rough('#0b0c0d','stand',{roughness:.85,metalness:.05,envMapIntensity:.15}),BLK=mt('#070708',{roughness:.6,metalness:.05,envMapIntensity:.3}),KN=mt('#0b0b0c',{roughness:.7,metalness:0,envMapIntensity:.3}),KEY=mt('#454d53',{roughness:.6,metalness:.05,envMapIntensity:.35}),SEAM=mt('#020203',{roughness:1,envMapIntensity:0}),SCR=mt('#2b2d31',{roughness:.4,metalness:.75}),W='#e9eceb',NI2=mt('#8a867a',{metalness:.75,roughness:.35,envMapIntensity:.8}),INS=mt('#a9aaa5',{roughness:.6,envMapIntensity:.3}),WHT=mt('#dfe3e4',{roughness:.6}),RUB=mt('#050506',{roughness:.95,envMapIntensity:.1}),PL=mt('#7c7a74',{roughness:.45,metalness:.7,envMapIntensity:.8});
 const led=c=>{const m=mt(c||'#2a2e31',{roughness:.35,metalness:0,envMapIntensity:.4,emissive:'#000000'});m.name='cap';return m};
 const M=new T.Group;M.scale.setScalar(1/45);M.position.set(0,-3.2,.9);k.scene.add(M);
 const lit={},reg=(n,o)=>o.traverse(m=>{if(m.isMesh&&m.material.name=='cap')(lit[n]??=[]).push([m.material,m.material.color.clone()])}),glow=(n,c,e,i)=>{for(const [m,b] of lit[n]||[]){if(c){m.color.set(c).convertSRGBToLinear();m.emissive.set(e).convertSRGBToLinear();m.emissiveIntensity=i}else{m.color.copy(b);m.emissive.set('#000000');m.emissiveIntensity=1}}};
 const X=u=>(u-850.5)/3.505,Y=v=>(1178-v)/3.5,part=(id,o,p={})=>k.part(id,o,p),put=(o,u,v,z,g=M)=>k.put(g,o,X(u),Y(v),z);
 const rr=(a,b,c,d,r)=>[[a,b,r],[c,b,r],[c,d,r],[a,d,r]];

 /* ================= front ================= */
 /* front frame down to the step above the controls, with the bevelled window */
 {const o=[[-215.1,36,1],[215.1,36,1],[215.1,309.1,13],[-215.1,309.1,13]],i=rr(X(177),Y(998),X(1517),Y(187),4),j=rr(X(191),Y(986),X(1502),Y(200),.6),s=k.shape(rc(o,10));s.holes.push(new T.Path(rc(i,6).map(p=>new T.Vector2(...p))));
  k.put(M,k.ext(s,15,BODY,2),0,0,-15.2);const r=(L,z)=>rc(L,6).map(([x,y])=>[x,y,z]);M.add(skin([r(i,-.2),r(j,-5.4)].map(q=>[...q].reverse()),mt('#101214',{roughness:.5,metalness:.1,envMapIntensity:.45}),{ring:true,lim:.6}))}
 {const g=k.ext(k.shape(rc([[-215,0,13],[215,0,13],[215,309,13],[-215,309,13]],10)),19.6,BODY,1);k.put(M,g,0,0,-30.2);k.put(M,k.ext(k.shape(rc([[-212.6,2.4,11],[212.6,2.4,11],[212.6,38,1],[-212.6,38,1]],8)),.9,STRIP,.3),0,0,-10.9)}
 const scr=k.screen(373.6,224.4,1280,(c,w,h,st)=>LH17_DRAW(c,w,h,st&&'D'in st?st.D:{on:true,inp:'SDI1',fmt:'1080/59.94I',stat:true}));part('screen',k.put(M,G([scr]),0,166.5,-5.2),{zoom:22});
 {const g=G([k.frame(30.4,5.4,.5,.6,2.6,SEAM)],[rb(29,4.2,1,2,led('#8fa3ad'),.3),0,0,-.2]);part('tally',put(g,848,123,-.05),{zoom:9});reg('tally',g)}
 {const c=k.cyl(2.5,1,SEAM);put(c,924,1057,-1.1)}

 /* control strip */
 const Z=-9.75,lab=(s,u,v,h=1.9,o)=>put(tx(s,h*1.3,{color:W,...o}),u,v,Z+.05),hl=(u0,u1,v)=>put(rect(Math.abs(u1-u0)/3.505,.3,.04,WHT),(u0+u1)/2,v,Z+.02),vl=(u,v0,v1)=>put(rect(.3,Math.abs(v1-v0)/3.5,.04,WHT),u,(v0+v1)/2,Z+.02),lamp=(n,id,u,v)=>{const l=G([k.ring(1.35,1.05,.3,SEAM)],[k.cyl(1.05,.4,led())]);part(id,put(l,u,v,Z),{zoom:7});reg(n,l)};
 for(const u0 of [133,1500]){const g=new T.Group;for(let i=0;i<7;i++)for(let j=0;j<7;j++)k.put(g,k.cyl(.95,.05,SEAM,{seg:14}),(i-3)*2.9,(j-3)*2.9,.04);k.put(g,rb(21,21,.03,.5,mt('#0b0c0d',{roughness:.8,envMapIntensity:.25}),0),0,0,0);part('speaker',put(g,u0+30.5,1112.5,Z),{zoom:9})}
 {const g=G([k.frame(15.6,15.6,1.4,1.1,2.6,BLK)],[rb(12.2,12.2,4.6,1.8,KN,.6)]);part('power',put(g,302,1114,Z),{press:1.4,zoom:8});lamp('power','pled',262,1076);lab('POWER',303,1076);
  const sw=(v,h,s)=>{lab(s,241,v,2);put(rect(3.6,.45,.04,WHT),257,v+3,Z+.02);put(rect(1.8,h,.04,WHT),257,v+3-h*1.9,Z+.02)};sw(1101,.6,'I');sw(1128,1.6,'O')}
 const key=(id,u,p={})=>part(id,put(G([k.frame(10.8,10.8,.5,.7,1.6,SEAM)],[rb(8.9,8.9,3.6,1,KEY,.35)]),u,1114,Z),{press:1.2,zoom:7,...p});
 [['in1',445,433,'VIDEO'],['in2',494.5,482,'SDI 1'],['in3',544,531,'SDI 2'],['in4',594,580,''],['in5',643.5,628,'DVI-D']].forEach(([id,u,l,s],i)=>{key(id,u);lamp('in'+i,'inled',l,1076);if(s)lab(s,l+25,1076,1.75);else{lab('YPʙPʀ/',l+25,1071,1.55);lab('RGB',l+19,1080.5,1.55)}});
 lab('INPUT SELECT',544,1151);for(const s of [-1,1]){hl(544+s*41,544+s*99,1151);vl(544+s*99,1151,1138)}
 [['menu',729,'MENU'],['f1',778,'∨'],['f2',828,'∧'],['f3',878,'ENTER'],['f4',969],['f5',1019]].forEach(([id,u,s])=>{key(id,u);if(s)lab(s,u,1076,s.length<2?2.2:1.9)});
 for(const [s,u] of [['1',778],['2',828],['3',878],['4',969],['5',1019]])lab(s,u,1151);lab('FUNCTION',923.5,1151);hl(784,822,1151);hl(834,872,1151);hl(884,892,1151);hl(955,963,1151);hl(975,1013,1151);
 const knob=(id,u)=>{const g=new T.Group,n=28;g.add(k.ring(6.2,5.4,.5,SEAM));g.add(lz([[5.2,0],[5.2,5],[4.7,5.8],[.001,5.8]],KN,.8));for(let q=0;q<n;q++){const b=k.box(.35,.42,4.2,KN),a=q/n*2*PI;b.rotation.z=a;k.put(g,b,Math.cos(a)*5.2,Math.sin(a)*5.2,2.8)}k.put(g,rect(.6,2.6,.06,WHT),0,3.2,5.78);part(id,put(g,u,1112,Z),{press:id=='volume'?0:.7,zoom:7})};
 [['k1',1111,1099,'PHASE'],['k2',1184,1171,'CHROMA'],['k3',1256,1244,'BRIGHT'],['k4',1328,1316,'']].forEach(([id,u,l,s],i)=>{knob(id,u);lamp('l'+i,'kled',l,1076);if(s)lab(s,u,1150)});lab('CONT/',1328,1146,1.7);lab('B. LIGHT',1328,1155.5,1.7);knob('volume',1401);lab('VOLUME',1401,1150);
 for(let i=0;i<9;i++){const a=(-90-150+i*300/8+0)*PI/180+PI*0;const b=PI*1.5-(30+i*37.5)*PI/180;put(k.cyl(.45,.05,WHT,{seg:12}),1401+Math.cos(b)*31.5,1112-Math.sin(b)*31.5,Z+.02)}
 {const g=G([tx('BT-LH1710',2.3,{color:W})]);k.put(M,g,X(1455),Y(1150),Z+.05)}

 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;M.add(R);const rx=u=>(u-950.5)/4.165,ry=v=>(1328-v)/4.158,ad=(o,u,v,z)=>k.put(R,o,rx(u),ry(v),z),rp=(id,o,p={})=>k.part(id,o,{n:[0,0,1],zoom:9,...p}),B=30.2,F=70,P=52,Q=L=>L.map(([u,v,r])=>[rx(u),ry(v),r]).reverse();
 const box=(a,b,c,d,r)=>rc([[rx(a),ry(d),r],[rx(c),ry(d),r],[rx(c),ry(b),r],[rx(a),ry(b),r]],10),at=(L,z)=>L.map(([x,y])=>[x,y,z]);
 k.put(R,k.ext(k.shape(rc([[-212,3,11],[212,3,11],[212,306,11],[-212,306,11]],8)),.7,BODY,.2),0,0,B-.4);
 /* housing: a flange, a slope and the flat back with the bay for the sockets */
 const f0=box(128,90,1765,1293,14),f1=box(145,104,1749,1285,13),f2=box(163,140,1730,1284,11),f3=box(218,181,1676,1245,5);
 R.add(skin([at(f0,B),at(f0,B+1.2),at(f1,B+2.4),at(f2,63),at(f3.map(([x,y],i)=>[x*.35+f2[i][0]*.65,y*.35+f2[i][1]*.65]),67.6),at(f3,F)],BODY,{ring:true,lim:.86}));
 const bay=box(393,808,1500,1238,9),bay1=box(433,832,1460,1236,6);
 {const s=k.shape(f3);s.holes.push(new T.Path(bay.map(p=>new T.Vector2(...p))));k.put(R,k.mesh(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),BODY),0,0,F-.05);R.add(skin([at(bay,F),at(bay1,F-4),at(bay1,P-.5)],BODY,{ring:true,lim:.7,flip:true}));const w=box(420,820,1475,1242,5);k.put(R,k.ext(k.shape(w),1,BODY,0),0,0,P-1.5)}
 k.put(R,k.ext(k.shape(rc(Q([[471,872,2],[1421,872,2],[1421,1160,2],[471,1160,2]]))),.9,mt('#050506',{roughness:.5,metalness:.1,envMapIntensity:.35}),.2),0,0,P-.6);const C=P+.35;
 for(const u of [488,1405])ad(G([k.cyl(4.4,.5,BODY)],[screw(2.6,SCR,1.3),0,0,.4]),u,886,C);
 /* plate for a wall mount */
 k.put(R,k.ext(k.shape(rc(Q([[702,183,5],[1676,183,5],[1676,655,5],[1500,655,5],[1500,800,5],[702,800,5]]),8)),2.1,BODY,.4),0,0,F-.1);
 for(const [u,v] of [[741,297],[1152,297],[741,712],[1152,712],[793,346],[1100,346],[793,658],[1100,658]])rp('vesa',ad(G([k.ring(2.9,2,.3,SCR)],[k.cyl(2,.08,DEEP)]),u,v,F+2),{zoom:13});for(const [u,v] of [[741,240],[1152,240],[741,765],[1152,765]])ad(screw(2.5,SCR,.9),u,v,F+2);
 for(const [u,v] of [[99,118],[99,630],[99,1144],[99,1183],[1799,118],[1799,630],[1799,1144],[1799,1183],[537,73],[1365,73]])ad(screw(2.5,SCR,1),u,v,B+.2);
 for(const u of [700,1127])ad(G([k.ring(7,4.6,.5,BODY)],[screw(2.6,SCR,1.3)]),u,1291,B+1);

 /* labels: black print on white, or white print */
 const lr=(s,u,v,h=2.6)=>ad(tx(s,h*1.3,{color:W}),u,v,C+.06),wl=(s,u,v,w=20.5,h=4.2,q)=>{const g=G([rect(w,h,.05,WHT)]);[].concat(s).forEach((x,i,a)=>k.put(g,tx(x,(q||3)*1.3,{color:'#0a0b0c'}),0,(a.length-1)*1.5-i*3,.07));ad(g,u,v,C+.02)},ln=(u0,v0,u1,v1)=>ad(rect(Math.max(.3,Math.abs(u1-u0)/4.165),Math.max(.3,Math.abs(v1-v0)/4.158),.04,WHT),(u0+u1)/2,(v0+v1)/2,C+.03);
 wl('SDI',581,890);wl('VIDEO',678,890);wl('DVI-D',808,890);wl('Y/G',1066,888);wl('PB/B',1161,888);wl('PR/R',1256,888);wl(['SYNC','/HD'],1352,887,12.6,6.6,2.4);wl('VD',1352,1138);wl('AUDIO',800,1148,13.8,4);
 lr('1',537,945);lr('2',537,1022);lr('IN',508,984);ln(522,945,522,1022);ln(522,945,529,945);ln(522,1022,529,1022);ln(516,984,522,984);lr('IN',636,946);lr('OUT',637,1034,2.2);ln(636,957,636,1022);lr('SWITCHED',514,1122,2.5);lr('OUT',514,1136,2.5);lr('HEADPHONES',905,1022);lr('R',684,1153);lr('L',742,1153);lr('IN',792,1108);lr('GPI',1061,1070);lr('RS-232C',1236,1070);lr('IN',1405,943,2.3);lr('OUT',1405,1016,2);ln(1405,955,1405,1005);lr('IN',1405,1092,2.3);
 const sock=(id,u,v,d)=>{const o=bnc(d,12.6);o.traverse(m=>{if(m.material===NI)m.material=NI2;if(m.material===WH)m.material=INS});return rp(id,ad(o,u,v,C+.4),{zoom:7})},lug=(u,v,a,b)=>{ad(rect(a,b,.8,PL),u-14,v,C);ad(G([k.cyl(3.3,.8,PL)],[screw(2.2,SCR,1.2),0,0,.8]),u,v,C)};
 lug(621,977,8,7);lug(621,1052,8,7);lug(716,977,8,7);for(const u of [1097,1193,1291,1389])lug(u,978,8,6);for(const [u,v] of [[590,940],[590,1014],[590,1090],[683,940],[683,1014],...[1067,1163,1261,1359].flatMap(u=>[[u,944],[u,1007]]),[1359,1089]])ad(k.cyl(7.2,.8,PL),u,v,C);
 sock('sdi1',590,940,1);sock('sdi2',590,1014,1);sock('sdiout',590,1090,1);sock('vin',683,940);sock('vout',683,1014);[['yg',1067],['pbb',1163],['prr',1261],['sync',1359]].forEach(([n,u])=>{sock(n+'in',u,944);sock(n+'out',u,1007)});sock('vd',1359,1089);
 {const g=G([plate([[-20,-8,2],[20,-8,2],[20,8,2],[-20,8,2]],.8,PL,.2)],[holed(rc(rr(-13.6,-4.6,13.6,4.6,1.4)),[rr(-12.6,-3.7,12.6,3.7,1.2)],3.6,PL),0,0,.8],[rb(24.8,7,2.8,1,mt('#c9c9c4',{roughness:.6}),.1),0,0,.8]);for(let i=0;i<8;i++)for(let j=0;j<3;j++)k.put(g,k.box(1,1,.1,'#0a0a0b'),-10.2+i*1.9,(j-1)*1.9,3.66);k.put(g,k.box(3.4,.5,.1,'#0a0a0b'),8.8,0,3.66);for(const s of [-1,1])k.put(g,G([k.cyl(2.7,3.4,STEEL,{seg:6})],[k.cyl(1.4,.08,DEEP),0,0,3.4]),s*16.4,0,.8);rp('dvi',ad(g,818,940,C),{zoom:8})}
 {const g=G([lz([[7.4,0],[7.4,.8],[6.4,1.6],[3.3,1.9]],PL)],[k.ring(3.3,1.8,1.9,BLK)],[k.cyl(1.8,.1,DEEP)]);rp('phones',ad(g,819,1014,C),{zoom:7})}
 {const rca=c=>G([k.cyl(7.4,.8,PL)],[k.ring(5.6,4.2,1.6,PL),0,0,.8],[k.ring(4.15,3.1,8.4,NI),0,0,.8],[k.cyl(3.1,7,mt(c,{roughness:.5})),0,0,.8],[k.cyl(1.6,.08,DEEP),0,0,7.8]);ad(rect(9,6,.8,PL),715,1099,C);ad(G([k.cyl(3.2,.8,PL)],[screw(2.2,SCR,1.2),0,0,.8]),713,1124,C);rp('audior',ad(rca('#a5231c'),684,1095,C),{zoom:7});rp('audiol',ad(rca('#e6e6e0'),747,1095,C),{zoom:7})}
 const dsub=()=>{const w=17,g=G([plate([[-15.6,-3,2.8],[-10.4,-4,1],[-10.4,-8,1],[10.4,-8,1],[10.4,-4,1],[15.6,-3,2.8],[15.6,3,2.8],[10.4,4,1],[10.4,8,1],[-10.4,8,1],[-10.4,4,1],[-15.6,3,2.8]],.8,PL,.2)]),o=[[-w/2,4.3,1.6],[w/2,4.3,1.6],[w/2-1.6,-4.3,1.6],[-w/2+1.6,-4.3,1.6]],i=o.map(([x,y,r])=>[x*.93,y*.86,r]);k.put(g,holed(o,[i],4.6,PL),0,0,.7);k.put(g,k.ext(k.shape(rc(i)),3.9,BLK,.05),0,0,.7);
  [[5,1.4],[4,-1.4]].forEach(([n,y])=>{for(let j=0;j<n;j++)k.put(g,k.cyl(.6,.06,SEAM,{seg:14}),((n-1)/2-j)*2.77,y,4.66)});for(const s of [-1,1])k.put(g,G([k.cyl(2.5,4.4,STEEL,{seg:6})],[k.cyl(1.2,.08,DEEP),0,0,4.4]),s*12.6,0,.8);return g};
 rp('gpi',ad(dsub(),1063,1109,C),{zoom:8});rp('rs232',ad(dsub(),1240,1109,C),{zoom:8});

 /* power: recess with the module, and the guard below it */
 const D=F+.02;k.put(R,k.ext(k.shape(rc(Q([[1518,685,2],[1660,685,2],[1660,1000,1],[1600,1041,1],[1518,1041,2]]))),.4,STRIP,.1),0,0,F-.1);ad(rb(24.8,66.4,2.6,1.6,BLK,.4),1583.5,852.5,D);const mod=D+2.6;
 const CV=mt('#1b1d1f',{roughness:.5,metalness:.1,envMapIntensity:.6}),cover=()=>{const g=G([rb(16.2,17,3,1.4,CV,.5)]);for(const y of [4.4,-4.4])k.put(g,rb(12.4,6.4,.3,1,BLK,.08),0,y,3);k.put(g,rect(16.2,1.6,1,CV),0,0,2.8);return g},acin=G([k.frame(21,31,1.2,1.3,2,BLK)],[plate([[-7.2,12,1],[4.4,12,1],[7.4,8.6,1],[7.4,-8.6,1],[4.4,-12,1],[-7.2,-12,1]],.3,SEAM,.02)]);for(const [x,y] of [[-2.4,7],[1.4,0],[-2.4,-7]])k.put(acin,k.box(4.6,1.7,5,STEEL),x,y,.4);
 {const g=new T.Group;R.add(g);const c=ad(cover(),1580.5,770,mod);g.add(c);k.part('cover',c,{n:[0,0,1],zoom:8});ad(acin,1581.5,924,mod);g.add(acin);k.part('acin',acin,{n:[0,0,1],zoom:8});const s=ad(screw(1.8,SCR,.8),1579,842,mod);g.add(s);k.extra('dc',g,true);
  const h=new T.Group;R.add(h);const x=G([rb(23.6,24,.8,2,BLK,.2)],[k.ring(9.4,8.4,2.4,SIL),0,0,.6],[k.cyl(8.4,.15,DEEP),0,0,.8]);for(const [a,b] of [[-5,-1.6],[-2.4,-4.8],[2.4,-4.8],[5,-1.6]])k.put(x,k.cyl(1,2,STEEL,{seg:18}),a,b,.8);k.put(x,rect(2.6,1.4,1.2,SIL),6.2,5.6,.8);ad(x,1581,768,mod);h.add(x);k.part('dcin',x,{n:[0,0,1],zoom:8});const c2=ad(cover(),1581.5,924,mod);h.add(c2);k.part('cover',c2,{n:[0,0,1],zoom:8});const s2=ad(screw(1.8,SCR,.8),1579,842,mod);h.add(s2);k.extra('dc',h)}
 rp('hook',ad(G([k.ring(4,1.6,3,BLK)],[k.cyl(1.6,.3,DEEP)]),1579,1012,D),{zoom:8});ad(screw(2.5,SCR,1),1639,1034,D);
 {const b0=box(1461,1087,1729,1284,8),b1=box(1482,1106,1712,1275,7),b2=box(1512,1140,1674,1255,4);const at2=(L,z)=>at(L,z);R.add(skin([at2(b0,62),at2(b0.map(([x,y],i)=>[(x+b1[i][0])/2,(y+b1[i][1])/2]),72),at2(b1,76.5),at2(b2,80.6)],BODY,{ring:true,lim:.86}));k.put(R,k.ext(k.shape(b2),.1,BODY,0),0,0,80.5);k.put(R,k.ext(k.shape(box(1518,1146,1666,1249,3)),.5,BODY,.2),0,0,80.5)}

 /* threads at the sides and in the bottom */
 for(const s of [-1,1])for(const y of [75,265]){const g=G([k.ring(3.2,2,.3,SCR)],[k.cyl(2,.1,DEEP)]);g.rotation.y=s*PI/2;part('m4side',k.put(M,g,s*214.95,y,-16),{n:[s,0,0],zoom:10})}

 /* ================= stand ================= */
 const S=new T.Group;M.add(S);
 {const pl=(z0,z1,y)=>{const e=k.ext(k.shape(rc([[-140,z0,z0==-158?7:.5],[140,z0,z0==-158?7:.5],[140,z1,z1==40?7:.5],[-140,z1,z1==40?7:.5]].map(([x,z,r])=>[x,-z,r]).reverse(),8)),2.2,STAND,.3);e.rotation.x=-PI/2;k.put(S,e,0,y,0)};
  pl(-12,40,-14.6);pl(-158,-61.5,-14.6);pl(-63.5,-10.5,-2.4);k.put(S,k.box(280,12.6,2.2,STAND),0,-7.2,-11.6);k.put(S,k.box(280,12.6,2.2,STAND),0,-7.2,-62.4);
  for(const x of [-99,99])for(const z of [31,-149]){const r=k.ext(k.shape(rc(rr(-41,-9,41,9,8.8),10)),1.2,RUB,.2);r.rotation.x=PI/2;k.put(S,r,x,-14.5,z)}
  for(const x of [-130,130])for(const z of [30,-148])for(const s of [1,-1]){const c=k.cyl(2.2,.1,DEEP);c.rotation.x=-s*PI/2;k.put(S,c,x,s>0?-12.3:-15.8,z)}
  for(const x of [-128,105]){const c=screw(3,SCR,1);c.rotation.x=PI/2;k.put(S,c,x,-2.5,-20.5)}
  /* support that runs from the socket panel to the foot */
  const prof=[[52.9,63],[52.9,40],[70.8,21],[74.5,14],[106,-12.6]],bar=(w,pts,x=0)=>{const L=pts.map(([z,y])=>[z,y]),o=[];for(let i=0;i<L.length-1;i++){const [a,b]=L[i],[c,d]=L[i+1],l=Math.hypot(c-a,d-b),m=k.box(w,l+1.2,2,STAND);m.rotation.x=Math.atan2(a-c,b-d);m.position.set(x,(b+d)/2,(a+c)/2);S0.add(m)}},S0=new T.Group;S0.rotation.y=PI;S.add(S0);
  bar(36.5,prof.slice(0,2),-8.8);bar(82.6,prof.slice(1),-8.8);for(const s of [-1,1]){const w=k.ext(k.shape([[73,16],[108,-13],[73,-13]]),2,STAND,.1);w.rotation.y=-PI/2;w.position.set(s*42.5-7.8,0,0);S0.add(w)}
  k.put(S0,G([k.cyl(4,.4,STAND)],[screw(2.8,SCR,1.4),0,0,.3]),-4.7,50.5,54);
  part('stand',S,{zoom:24,n:[0,.3,1],at:[0,-12,5]});k.extra('nostand',S,true)}
 const RED=['#d21d16','#ff1a10',.6],GRN=['#0f9d45','#00d050',.45],AMB=['#cf7a08','#ff8a00',.55];
 const show=st=>{const on=st?.on!==false;glow('power',...(on?GRN:[]));glow('tally',...(st?.ta?{r:RED,g:GRN,a:AMB}[st.ta]:[]));for(let i=0;i<4;i++)glow('l'+i,...(on&&st?.L?.[i]?AMB:[]));for(let i=0;i<5;i++)glow('in'+i,...(on&&(st?.inp??1)==i?GRN:[]))};
 k.screens.push(show);show({on:true});
};
